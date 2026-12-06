import calendar
import csv
import io
import lzma
import math
import random
import struct
from datetime import UTC, datetime
from decimal import Decimal, InvalidOperation
from email.utils import parsedate_to_datetime
from functools import lru_cache
from threading import Lock
from time import sleep, time
from urllib.error import HTTPError, URLError
from urllib.request import Request, urlopen

from .candles import DAY, HOUR, Hour, expected_hours, gaps, month_start, next_month, utc
from .storage import coverage, db, hour_rows, save_hours

BASE = "https://datafeed.dukascopy.com/datafeed/XAUUSD"
RECORD = struct.Struct(">5If")
_archive_lock = Lock()


def archive_url(month):
    d = utc(month)
    return f"{BASE}/{d.year:04}/{d.month - 1:02}/BID_candles_hour_1.bi5"


def valid_hour(ts, o, h, l, c, volume=0, complete=True):
    if ts < 0 or ts % HOUR:
        raise ValueError("Timestamp H1 harus berada tepat di awal jam UTC.")
    if not all(p.is_finite() and 0 < p < 1_000_000 for p in (o, h, l, c)):
        raise ValueError("Harga harus berupa angka positif yang valid.")
    if not l <= min(o, c) <= max(o, c) <= h or not math.isfinite(volume) or volume < 0:
        raise ValueError("OHLC atau volume tidak valid.")
    return Hour(ts, o, h, l, c, volume, complete)


def decode_archive(payload, month, received_at):
    if not payload:
        return []
    decoder = lzma.LZMADecompressor(memlimit=64 * 1024 * 1024)
    raw = decoder.decompress(payload, max_length=RECORD.size * 31 * 24 + 1)
    if not decoder.eof or decoder.unused_data:
        raise ValueError("Arsip BI5 melebihi kapasitas satu bulan atau stream terpotong.")
    if len(raw) % RECORD.size:
        raise ValueError("Panjang arsip BI5 tidak cocok dengan rekaman candle 24 byte.")
    hours = {}
    for offset, o, c, l, h, volume in RECORD.iter_unpack(raw):
        ts = month + offset
        if not month <= ts < next_month(month):
            raise ValueError("Offset BI5 berada di luar bulan arsip.")
        if ts > received_at:
            continue
        scale = Decimal(1000)
        row = valid_hour(ts, Decimal(o) / scale, Decimal(h) / scale, Decimal(l) / scale,
                         Decimal(c) / scale, volume, ts + HOUR <= received_at)
        hours[ts] = row
    return sorted(hours.values(), key=lambda h: h.ts)


class ArchiveError(Exception):
    def __init__(self, message, delay):
        super().__init__(message)
        self.delay = delay


def retry_after(value):
    if value:
        try:
            return max(0, int(value))
        except ValueError:
            try:
                return max(0, int(parsedate_to_datetime(value).timestamp() - time()) + 1)
            except (ValueError, TypeError, OverflowError):
                pass
    return 0


def fetch_archive(month):
    for attempt in range(3):
        delay = 2 ** (attempt + 1)
        try:
            req = Request(archive_url(month), headers={"User-Agent": "Rangea/0.1 (personal history)"})
            with urlopen(req, timeout=15) as response:
                payload = response.read(2_000_001)
                if len(payload) > 2_000_000:
                    raise ArchiveError("Arsip Dukascopy melebihi batas ukuran.", DAY)
                rows = decode_archive(payload, month, int(time()))
                if not rows:
                    raise ArchiveError("Arsip Dukascopy kosong. Cache dipertahankan.", 3600)
                return rows
        except HTTPError as err:
            delay = max(delay, retry_after(err.headers.get("Retry-After")))
            message = f"Dukascopy HTTP {err.code} untuk {utc(month):%Y-%m}."
            if err.code not in (429, 500, 502, 503, 504):
                raise ArchiveError(message, DAY) from err
        except (URLError, TimeoutError, OSError) as err:
            message = f"Koneksi Dukascopy gagal untuk {utc(month):%Y-%m}. {err.reason if isinstance(err, URLError) else err}"
        except (ValueError, lzma.LZMAError) as err:
            raise ArchiveError(f"Format arsip tidak valid: {err}", 3600) from err
        if attempt == 2 or delay > 10:
            raise ArchiveError(message, max(60, delay))
        sleep(delay)


def set_job(cx, state, cursor, message):
    cx.execute(
        "UPDATE downloads SET state=?,cursor=?,message=?,updated=? WHERE id=1",
        (state, cursor, message, int(time())),
    )


def cache_archive(month):
    now = int(time())
    end = next_month(month)
    closed_end = min(end, now // HOUR * HOUR)
    with db() as cx:
        cached = hour_rows(cx, "dukascopy", month, end)
        if not gaps(cached, month, closed_end):
            return "Bulan ini sudah tersedia di cache."
        archive = cx.execute("SELECT * FROM archives WHERE month=?", (month,)).fetchone()
        if archive and archive["next_attempt"] > now:
            if archive["state"] == "failed":
                raise ArchiveError(archive["message"], archive["next_attempt"] - now)
            return archive["message"]

    try:
        rows = fetch_archive(month)
    except ArchiveError as err:
        checked = int(time())
        with db() as cx:
            cx.execute("INSERT OR REPLACE INTO archives VALUES (?,?,?,?,?,0)",
                       (month, "failed", checked, checked + err.delay, str(err)))
        raise

    with db() as cx:
        save_hours(cx, "dukascopy", rows)
        remaining = gaps(hour_rows(cx, "dukascopy", month, end), month, closed_end)
        message = f"{utc(month):%Y-%m}: {len(rows)} candle tersimpan."
        if remaining:
            message += f" {len(remaining)} rentang belum lengkap."
        checked = int(time())
        cx.execute("INSERT OR REPLACE INTO archives VALUES (?,?,?,?,?,?)",
                   (month, "cached", checked, checked + (DAY if end <= now else 900), message, len(rows)))
    return message


def refresh_recent_history():
    closed_end = int(time()) // HOUR * HOUR
    latest = max(expected_hours(closed_end - 4 * DAY, closed_end))
    current = month_start(utc(latest))
    first = month_start(utc(latest - 20 * DAY))
    if not _archive_lock.acquire(blocking=False):
        return
    try:
        with db() as cx:
            job = cx.execute("SELECT 1 FROM downloads WHERE id=1 AND state='running'").fetchone()
            if job:
                return
            _, cached = coverage(cx, "dukascopy")
        if first < current and (cached is None or cached < first):
            cache_archive(first)
        cache_archive(current)
    except ArchiveError:
        # The archive entry records the upstream error and the next allowed attempt.
        pass
    finally:
        _archive_lock.release()


def download(end, cursor):
    try:
        with _archive_lock:
            while cursor < end:
                with db() as cx:
                    set_job(cx, "running", cursor, f"Mengunduh {utc(cursor):%Y-%m}…")
                message = cache_archive(cursor)
                cursor = next_month(cursor)
                with db() as cx:
                    set_job(cx, "running", cursor, message)
        with db() as cx:
            set_job(cx, "done", cursor, "Unduhan selesai. Periksa cakupan dan gap pada chart.")
    except ArchiveError as err:
        with db() as cx:
            set_job(cx, "paused", cursor, str(err))
    except Exception:
        with db() as cx:
            set_job(cx, "paused", cursor, "Unduhan terjeda karena kesalahan lokal. Progres tersimpan.")
        raise


def parse_csv(body, now):
    try:
        reader = csv.DictReader(io.StringIO(body.decode("utf-8-sig")))
        required = {"timestamp", "open", "high", "low", "close"}
        if not required.issubset(reader.fieldnames or []):
            raise ValueError("Kolom wajib: timestamp,open,high,low,close.")
        hours = {}
        for row in reader:
            try:
                stamp = (row["timestamp"] or "").strip()
                if stamp.isdigit():
                    ts = int(stamp)
                else:
                    d = datetime.fromisoformat(stamp)
                    if d.utcoffset() is None or d.microsecond:
                        raise ValueError("Timestamp ISO harus memuat offset dan berada di awal jam UTC.")
                    ts = int(d.timestamp())
                if ts > now:
                    raise ValueError("Timestamp berada di masa depan.")
                hours[ts] = valid_hour(ts, *(Decimal(row[k]) for k in ("open", "high", "low", "close")),
                                       float(row.get("volume") or 0), ts + HOUR <= now)
            except (TypeError, ValueError, InvalidOperation, OverflowError) as err:
                raise ValueError(f"Baris {reader.line_num}: {err}") from err
        if not hours:
            raise ValueError("CSV tidak berisi candle.")
        return list(hours.values())
    except UnicodeError as err:
        raise ValueError("Gunakan CSV berformat UTF-8.") from err


@lru_cache(maxsize=1)
def demo_hours():
    # Synthetic data is separate from the repository and from live alert inputs.
    start = calendar.timegm((2019, 1, 1, 0, 0, 0))
    end = calendar.timegm((2026, 12, 5, 0, 0, 0))
    rng = random.Random(84)
    output = []
    price = 1760
    for index, ts in enumerate(expected_hours(start, end)):
        if ts > end - 500 * HOUR:
            t = (ts - (end - 500 * HOUR)) / (500 * HOUR)
            pulse = 0.2 + 0.7 * math.sin(t * 15) + 0.38 * math.cos(t * 45)
        else:
            pulse = 0.047 + 0.24 * math.sin(index / 420)
        closing = max(900, price + rng.gauss(pulse, 1.55))
        prices = price, max(price, closing) + rng.random() * 1.65, min(price, closing) - rng.random() * 1.55, closing
        output.append(Hour(ts, *(Decimal(f"{p:.3f}") for p in prices), rng.uniform(30, 300)))
        price = closing
    return output
