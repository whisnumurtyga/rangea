import json
import lzma
import os
import tempfile
import unittest
from datetime import UTC, date, datetime
from decimal import Decimal
from unittest.mock import patch
from urllib.error import HTTPError
from zoneinfo import ZoneInfo

from backend.alerts import evaluate
from backend.candles import HOUR, Hour, aggregate, expected_hours, gaps, session_bounds, trading_date, utc
from backend.models import Drawing, Mapping, Point, Workspace
from backend.provider import RECORD, ArchiveError, archive_url, decode_archive, download, fetch_archive, parse_csv, refresh_recent_history
from backend.storage import db, hour_rows, initialize, normalized_opens, save_hours, save_workspace


def stamp(value):
    return int(datetime.fromisoformat(value).replace(tzinfo=UTC).timestamp())


def bar(ts, o="100", h="110", l="90", c="105", complete=True):
    return Hour(ts, Decimal(o), Decimal(h), Decimal(l), Decimal(c), 5, complete)


def session(day, o="100", h="110", l="90", c="105"):
    return [bar(ts, o, h, l, c) for ts in range(*session_bounds(day), HOUR)]


class CandleTests(unittest.TestCase):
    def test_h4_ohlc_until_exclusive_end(self):
        start = stamp("2026-12-03T19:00")
        rows = [bar(start, "100", "111", "99", "110"), bar(start + HOUR, "110", "112", "97", "101"),
                bar(start + 2 * HOUR, "101", "130", "95", "129"), bar(start + 3 * HOUR, "129", "131", "120", "123"),
                bar(start + 4 * HOUR, "100", "900", "1", "200")]
        result = list(aggregate(rows, "4h", True, start + 8 * HOUR))
        first = result[0]
        self.assertEqual((first["time"], first["nominal_end"]), (start, start + 4 * HOUR))
        self.assertEqual(first["end"], start + 3 * HOUR)
        self.assertEqual(tuple(first[k] for k in ("open", "high", "low", "close")), (100, 130, 95, 129))
        self.assertEqual(first["missing_hours"], 0)
        self.assertEqual(utc(start).astimezone(ZoneInfo("Asia/Jakarta")).hour, 2)

    def test_dst_and_three_hour_final_block(self):
        jakarta = ZoneInfo("Asia/Jakarta")
        for day, expected in [(date(2026, 3, 6), [6, 10, 14, 18, 22, 2]),
                              (date(2026, 3, 9), [5, 9, 13, 17, 21, 1]),
                              (date(2026, 11, 2), [6, 10, 14, 18, 22, 2])]:
            with self.subTest(day=day):
                start, end = session_bounds(day)
                results = list(aggregate(session(day), "4h", False, end))
                self.assertEqual([utc(b["time"]).astimezone(jakarta).hour for b in results], expected)
                self.assertEqual(results[-1]["end"] - results[-1]["time"], 3 * HOUR)
                self.assertEqual(results[-1]["missing_hours"], 0)
                self.assertEqual(end - start, 23 * HOUR)

    def test_breaks_and_weekend_are_not_missing(self):
        friday, monday = date(2025, 9, 5), date(2025, 9, 8)
        a, end = session_bounds(friday)
        restart, b = session_bounds(monday)
        for ts in range(end, restart, HOUR):
            self.assertIsNone(trading_date(ts))
        self.assertEqual(trading_date(restart), monday)
        self.assertEqual(len(list(expected_hours(a, b))), 46)
        hours = [row for row in session(friday) + session(monday) if row.ts != restart + HOUR]
        hours.append(bar(end))  # Provider bar during the configured closure.
        self.assertEqual(gaps(hours, a, b), [[restart + HOUR, restart + 2 * HOUR]])
        result = list(aggregate(hours, "4h", False, b))
        self.assertEqual(result[6]["status"], "incomplete")
        self.assertFalse(any(row["time"] == end for row in result))
        thursday_end = session_bounds(date(2025, 9, 4))[1]
        self.assertIsNone(trading_date(thursday_end))
        self.assertEqual(trading_date(thursday_end + HOUR), friday)

    def test_normalizes_monday_from_friday_and_expands_bounds(self):
        days = session(date(2025, 9, 5), "115", "130", "110", "126") + session(date(2025, 9, 8))
        now = session_bounds(date(2025, 9, 8))[1]
        adjusted = list(aggregate(days, "1d", True, now))[-1]
        untouched = list(aggregate(days, "1d", False, now))[-1]
        self.assertEqual((adjusted["raw_open"], adjusted["open"], adjusted["high"], adjusted["close"]), (100, 126, 126, 105))
        self.assertEqual((untouched["raw_open"], untouched["open"], untouched["high"]), (100, 100, 110))
        self.assertTrue(adjusted["adjusted"])
        days = session(date(2025, 9, 5), "85", "88", "77", "80") + session(date(2025, 9, 8))
        self.assertEqual(list(aggregate(days, "1d", True, now))[-1]["low"], 80)

    def test_prior_close_missing_never_looks_ahead_or_skips_a_session(self):
        tuesday, wednesday, thursday = date(2025, 9, 9), date(2025, 9, 10), date(2025, 9, 11)
        rows = session(tuesday) + session(wednesday)[:-1] + session(thursday)
        now = session_bounds(thursday)[1]
        result = list(aggregate(rows, "1d", True, now))
        self.assertTrue(result[0]["normalization_pending"])
        self.assertFalse(result[1]["normalization_pending"])
        self.assertTrue(result[2]["normalization_pending"])
        self.assertEqual(result[2]["open"], result[2]["raw_open"])

    def test_week_and_month_use_trading_date_for_sunday_open(self):
        prev, monday, tuesday = date(2025, 8, 29), date(2025, 9, 1), date(2025, 9, 2)
        rows = session(prev, "100", "120", "90", "118") + session(monday) + session(tuesday, "106", "114", "102", "112")
        now = session_bounds(date(2025, 10, 1))[1]
        for frame in ("1w", "1mo"):
            with self.subTest(frame=frame):
                results = list(aggregate(rows, frame, True, now))
                self.assertEqual(len(results), 2)
                september = results[-1]
                self.assertEqual(utc(september["time"]).month, 8)
                self.assertEqual(september["trade_date"], "2025-09-01")
                self.assertEqual(tuple(september[k] for k in ("open", "high", "low", "close")), (118, 118, 90, 112))
                self.assertEqual(september["status"], "incomplete")

    def test_marks_running_and_incomplete_bars_separately(self):
        begin, _ = session_bounds(date(2025, 9, 8))
        now = begin + HOUR + 50
        b = bar(begin + HOUR, complete=False)
        self.assertEqual(list(aggregate([bar(begin), b], "4h", False, now))[0]["status"], "running")
        self.assertEqual(list(aggregate([b], "4h", False, now))[0]["status"], "incomplete")


class StorageTests(unittest.TestCase):
    def setUp(self):
        self.temp = tempfile.TemporaryDirectory()
        self.addCleanup(self.temp.cleanup)
        patcher = patch.dict(os.environ, {"TRADE_DB_PATH": os.path.join(self.temp.name, "test.sqlite"),
                                          "TELEGRAM_BOT_TOKEN": "", "TELEGRAM_CHAT_ID": ""})
        patcher.start()
        self.addCleanup(patcher.stop)
        initialize()

    def test_workspace_drawing_round_trip_across_connections(self):
        drawing = Drawing(name="Zona", type="rectangle", points=[Point(time=1760000000, price=3010.435), Point(time=1760003600, price=3090.071)], locked=True)
        mapping = Mapping(name="Analisis", drawings=[drawing])
        workspace = Workspace(name="XAU", frame="4h", mappings=[mapping], activeMapping=mapping.id)
        with db() as cx:
            save_workspace(cx, workspace.model_dump())
        with db() as cx:
            stored = json.loads(cx.execute("SELECT data FROM workspaces").fetchone()[0])
        self.assertEqual(Workspace.model_validate(stored), workspace)

    def test_dedupe_and_source_isolation_preserve_precision(self):
        ts = stamp("2026-12-02T03:00")
        with db() as cx:
            save_hours(cx, "dukascopy", [bar(ts, "105.00512")])
            save_hours(cx, "dukascopy", [bar(ts, "106.12345", complete=False)])
            save_hours(cx, "csv", [bar(ts, "104.99999")])
        with db() as cx:
            self.assertEqual([item.open for item in hour_rows(cx, "dukascopy", ts, ts + HOUR)], [Decimal("105.00512")])
            self.assertEqual([item.open for item in hour_rows(cx, "csv", ts, ts + HOUR)], [Decimal("104.99999")])

    def test_failed_archive_keeps_cache_and_resume_cursor(self):
        first = stamp("2025-09-01T00:00")
        limit = stamp("2025-10-01T00:00")
        with db() as cx:
            save_hours(cx, "dukascopy", [bar(first)])
            cx.execute("INSERT INTO downloads VALUES (1,?,?,?,'running','',0)", (first, limit, first))
        with patch("backend.provider.fetch_archive", side_effect=ArchiveError("HTTP 429", 180)):
            download(limit, first)
        with db() as cx:
            job = cx.execute("SELECT * FROM downloads").fetchone()
            self.assertEqual((job["cursor"], job["state"], job["message"]), (first, "paused", "HTTP 429"))
            self.assertEqual(len(hour_rows(cx, "dukascopy", first, limit)), 1)
        with patch("backend.provider.fetch_archive") as fetch:
            download(limit, first)
        fetch.assert_not_called()

    def test_automatic_history_keeps_verified_data_and_honors_retry(self):
        now = stamp("2026-12-06T10:00")
        previous = stamp("2026-11-01T00:00")
        current = stamp("2026-12-01T00:00")
        row = bar(current - HOUR)
        with patch("backend.provider.time", return_value=now), patch(
            "backend.provider.fetch_archive", side_effect=[[row], ArchiveError("HTTP 404", 86400)]
        ) as fetch:
            refresh_recent_history()
            refresh_recent_history()
        self.assertEqual([call.args[0] for call in fetch.call_args_list], [previous, current])
        with db() as cx:
            self.assertEqual(hour_rows(cx, "dukascopy", previous, current), [row])
            self.assertIsNone(cx.execute("SELECT * FROM downloads").fetchone())
            self.assertEqual(cx.execute("SELECT next_attempt FROM archives WHERE month=?", (current,)).fetchone()[0], now + 86400)

    def test_saved_open_is_updated_when_previous_session_arrives(self):
        monday = date(2025, 9, 8)
        start, end = session_bounds(monday)
        friday = date(2025, 9, 5)
        with db() as cx:
            save_hours(cx, "csv", session(monday))
            self.assertEqual(normalized_opens(cx, "csv", start, end)[start], (100, 100, True))
            save_hours(cx, "csv", session(friday, "120", "130", "110", "123"))
        with db() as cx:
            opens = normalized_opens(cx, "csv", start, end)
            self.assertEqual(opens[start], (100, 123, False))
            result = list(aggregate(hour_rows(cx, "csv", start, end), "1d", True, end, opens))
            self.assertEqual((result[0]["raw_open"], result[0]["open"], result[0]["adjusted"]), (100, 123, True))

    def test_alert_once_repeating_touch_duplicate_and_feed_gap(self):
        cases = [("once", "up", 0), ("repeat", "up", 1), ("touch", "touch", 1), ("down", "down", 1)]
        with db() as cx:
            for uid, condition, repeat in cases:
                cx.execute("INSERT INTO alerts VALUES (?,?,100,?,?,'active',NULL,0)", (uid, uid, condition, repeat))
        def tick(ts, price):
            with db() as cx:
                return evaluate(cx, ts, price)
        self.assertEqual(tick(100, 99), 0)
        self.assertEqual(tick(101, 101), 3)
        self.assertEqual(tick(101, 101), 0)
        self.assertEqual(tick(102, 102), 0)
        self.assertEqual(tick(103, 99), 2)
        self.assertEqual(tick(104, 100), 2)
        self.assertEqual(tick(105, 100), 0)
        self.assertEqual(tick(1000, 98), 0)
        with db() as cx:
            self.assertEqual(cx.execute("SELECT state FROM alerts WHERE id='once'").fetchone()[0], "triggered")
            self.assertEqual(cx.execute("SELECT count(*) FROM alert_events").fetchone()[0], 7)


class ProviderTests(unittest.TestCase):
    def test_archive_layout_and_scale_from_synthetic_record(self):
        month = stamp("2026-12-01T00:00")
        self.assertTrue(archive_url(month).endswith("/2026/11/BID_candles_hour_1.bi5"))
        record = RECORD.pack(3600, 3500023, 3510456, 3490101, 3512100, 7.5)
        rows = decode_archive(lzma.compress(record, format=lzma.FORMAT_ALONE), month, month + 2 * HOUR)
        self.assertEqual(rows, [Hour(month + HOUR, Decimal("3500.023"), Decimal("3512.1"),
                                     Decimal("3490.101"), Decimal("3510.456"), 7.5, True)])

    def test_retry_after_is_preserved_across_requests(self):
        month = stamp("2026-12-01T00:00")
        response = HTTPError(archive_url(month), 429, "Too Many Requests", {"Retry-After": "300"}, None)
        with patch("backend.provider.urlopen", side_effect=response) as fetch, self.assertRaises(ArchiveError) as error:
            fetch_archive(month)
        self.assertEqual(error.exception.delay, 300)
        fetch.assert_called_once()

    def test_import_timezone_precision_and_invalid_row(self):
        header = b"timestamp,open,high,low,close,volume\n"
        row = b"2025-09-08T10:00:00+07:00,100.000031,110.000004,90.1,105.771123,4\n"
        result = parse_csv(header + row, stamp("2025-09-09T00:00"))
        self.assertEqual(result[0].ts, stamp("2025-09-08T03:00"))
        self.assertEqual(result[0].open, Decimal("100.000031"))
        with self.assertRaisesRegex(ValueError, "Baris 2"):
            parse_csv(header + row.replace(b"+07:00", b""), stamp("2025-09-09T00:00"))


if __name__ == "__main__":
    unittest.main()
