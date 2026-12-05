from dataclasses import dataclass
from datetime import UTC, date, datetime, time, timedelta
from decimal import Decimal
from itertools import groupby
from zoneinfo import ZoneInfo

NY = ZoneInfo("America/New_York")
HOUR = 3600
DAY = 86400


@dataclass(frozen=True)
class Hour:
    ts: int
    open: Decimal
    high: Decimal
    low: Decimal
    close: Decimal
    volume: float = 0
    complete: bool = True


def utc(ts):
    return datetime.fromtimestamp(ts, UTC)


def session_bounds(trade_date):
    evening = trade_date - timedelta(days=1)
    start = datetime.combine(evening, time(18), NY)
    end = datetime.combine(trade_date, time(17), NY)
    return int(start.timestamp()), int(end.timestamp())


def trading_date(ts):
    local = utc(ts).astimezone(NY)
    if local.hour == 17:
        return None
    day = local.date() + timedelta(days=int(local.hour >= 18))
    return day if day.weekday() < 5 else None


def previous_day(day):
    return day - timedelta(days=3 if day.weekday() == 0 else 1)


def expected_hours(start, end):
    return (ts for ts in range(start, end, HOUR) if trading_date(ts) is not None)


def month_start(value):
    return int(datetime(value.year, value.month, 1, tzinfo=UTC).timestamp())


def next_month(ts):
    d = utc(ts).date().replace(day=28) + timedelta(days=4)
    return month_start(d)


def bucket(ts, day, frame):
    start, end = session_bounds(day)
    if frame == "1h":
        return ts, ts + HOUR
    if frame == "4h":
        opening = start + (ts - start) // (4 * HOUR) * 4 * HOUR
        return opening, min(opening + 4 * HOUR, end)
    if frame == "1w":
        monday = day - timedelta(days=day.weekday())
        return session_bounds(monday)[0], session_bounds(monday + timedelta(days=4))[1]
    if frame == "1mo":
        first = day.replace(day=1)
        next_first = (first.replace(day=28) + timedelta(days=4)).replace(day=1)
        last = next_first - timedelta(days=1)
        while first.weekday() >= 5:
            first += timedelta(days=1)
        while last.weekday() >= 5:
            last -= timedelta(days=1)
        return session_bounds(first)[0], session_bounds(last)[1]
    return start, end


def summarize(rows, start, end, now):
    observed = {h.ts for h in rows if h.complete}
    missing = sum(1 for ts in expected_hours(start, min(end, now // HOUR * HOUR)) if ts not in observed)
    return {
        "time": start, "end": end, "open": rows[0].open, "raw_open": rows[0].open,
        "high": max(h.high for h in rows), "low": min(h.low for h in rows),
        "close": rows[-1].close, "volume": sum(h.volume for h in rows),
        "adjusted": False, "normalization_pending": False,
        "closed": now >= end,
        "status": "incomplete" if missing else "running" if now < end else "complete",
        "missing_hours": missing,
    }


def aggregate(hours, frame, normalize, now, saved_opens=None):
    # The raw store preserves every valid provider bar, including those outside this session model.
    hours = sorted((h for h in hours if trading_date(h.ts) and h.ts <= now), key=lambda h: h.ts)
    if frame in ("1h", "4h"):
        for (start, end), group in groupby(hours, lambda h: bucket(h.ts, trading_date(h.ts), frame)):
            bar = summarize(list(group), start, end, now)
            bar["nominal_end"] = start + (4 * HOUR if frame == "4h" else HOUR)
            yield bar
        return

    closes = {}
    days = []
    for day, group in groupby(hours, lambda h: trading_date(h.ts)):
        rows = list(group)
        start, end = session_bounds(day)
        daily = summarize(rows, start, end, now)
        if normalize:
            prior_close = closes.get(previous_day(day))
            saved = (saved_opens or {}).get(start)
            if saved and saved[0] == daily["raw_open"] and not saved[2]:
                prior_close = saved[1]
            daily["normalization_pending"] = prior_close is None
            if prior_close is not None:
                daily["adjusted"] = prior_close != daily["raw_open"]
                daily["open"] = prior_close
                daily["high"] = max(daily["high"], prior_close)
                daily["low"] = min(daily["low"], prior_close)
        if rows[-1].ts == end - HOUR and rows[-1].complete and now >= end:
            closes[day] = rows[-1].close
        daily["trade_date"] = day.isoformat()
        days.append((day, daily, rows))

    if frame == "1d":
        yield from (daily for _, daily, _ in days)
        return
    for (start, end), group in groupby(days, lambda item: bucket(0, item[0], frame)):
        members = list(group)
        bars = [daily for _, daily, _ in members]
        combined = summarize([h for _, _, rows in members for h in rows], start, end, now)
        combined.update(
            open=bars[0]["open"], high=max(b["high"] for b in bars), low=min(b["low"] for b in bars),
            adjusted=any(b["adjusted"] for b in bars),
            normalization_pending=any(b["normalization_pending"] for b in bars),
            trade_date=bars[0]["trade_date"],
        )
        yield combined


def gaps(hours, start, end):
    available = {h.ts for h in hours if h.complete}
    ranges = []
    for ts in expected_hours(start, end):
        if ts in available:
            continue
        if ranges and ranges[-1][1] == ts:
            ranges[-1][1] += HOUR
        else:
            ranges.append([ts, ts + HOUR])
    return ranges
