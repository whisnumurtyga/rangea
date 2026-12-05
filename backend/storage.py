import json
import os
import sqlite3
from contextlib import contextmanager
from datetime import timedelta
from decimal import Decimal
from pathlib import Path
from time import time

from .candles import HOUR, Hour, previous_day, session_bounds, trading_date

ROOT = Path(__file__).resolve().parents[1]
FRAMES = ("1h", "4h", "1d", "1w", "1mo")
SOURCES = ("dukascopy", "csv", "demo")

SCHEMA = """
CREATE TABLE IF NOT EXISTS hours (
    symbol TEXT NOT NULL, provider TEXT NOT NULL, side TEXT NOT NULL, timeframe TEXT NOT NULL,
    ts INTEGER NOT NULL, o TEXT NOT NULL, h TEXT NOT NULL, l TEXT NOT NULL, c TEXT NOT NULL,
    volume REAL NOT NULL, complete INTEGER NOT NULL,
    PRIMARY KEY (symbol, provider, side, timeframe, ts)
);
CREATE TABLE IF NOT EXISTS archives (
    month INTEGER PRIMARY KEY, state TEXT NOT NULL, checked INTEGER NOT NULL,
    next_attempt INTEGER NOT NULL, message TEXT NOT NULL, rows INTEGER NOT NULL
);
CREATE TABLE IF NOT EXISTS daily_opens (
    provider TEXT NOT NULL, session_start INTEGER NOT NULL, raw_open TEXT NOT NULL,
    effective_open TEXT NOT NULL, adjusted INTEGER NOT NULL, pending INTEGER NOT NULL,
    PRIMARY KEY (provider, session_start)
);
CREATE TABLE IF NOT EXISTS downloads (
    id INTEGER PRIMARY KEY CHECK(id=1), start INTEGER NOT NULL, end INTEGER NOT NULL,
    cursor INTEGER NOT NULL, state TEXT NOT NULL, message TEXT NOT NULL, updated INTEGER NOT NULL
);
CREATE TABLE IF NOT EXISTS workspaces (
    id TEXT PRIMARY KEY, data TEXT NOT NULL, updated INTEGER NOT NULL
);
CREATE TABLE IF NOT EXISTS templates (
    id TEXT PRIMARY KEY, name TEXT NOT NULL, style TEXT NOT NULL
);
CREATE TABLE IF NOT EXISTS alerts (
    id TEXT PRIMARY KEY, label TEXT NOT NULL, level REAL NOT NULL, condition TEXT NOT NULL,
    repeat INTEGER NOT NULL, state TEXT NOT NULL, last_side INTEGER, created INTEGER NOT NULL
);
CREATE TABLE IF NOT EXISTS alert_events (
    id INTEGER PRIMARY KEY, alert_id TEXT NOT NULL, label TEXT NOT NULL, price REAL NOT NULL,
    tick REAL NOT NULL, telegram TEXT NOT NULL, UNIQUE(alert_id,tick)
);
CREATE TABLE IF NOT EXISTS live_feed (
    id INTEGER PRIMARY KEY CHECK(id=1), last_tick REAL NOT NULL, price REAL NOT NULL
);
"""


@contextmanager
def db():
    configured = Path(os.getenv("TRADE_DB_PATH", "data/trade-mastery.sqlite3"))
    path = ROOT / configured
    path.parent.mkdir(parents=True, exist_ok=True)
    connection = sqlite3.connect(path, timeout=10)
    connection.row_factory = sqlite3.Row
    try:
        with connection:
            yield connection
    finally:
        connection.close()


def initialize():
    with db() as cx:
        cx.execute("PRAGMA journal_mode=WAL")
        cx.executescript(SCHEMA)
        cx.execute(
            "UPDATE downloads SET state='paused', message='Unduhan terjeda. Lanjutkan dari progres tersimpan.' "
            "WHERE state='running'"
        )


def save_hours(cx, provider, hours):
    hours = list(hours)
    cx.executemany(
        """INSERT INTO hours VALUES ('XAUUSD', ?, 'BID', 'H1', ?, ?, ?, ?, ?, ?, ?)
        ON CONFLICT DO UPDATE SET o=excluded.o,h=excluded.h,l=excluded.l,c=excluded.c,
        volume=excluded.volume,complete=excluded.complete
        WHERE hours.complete=0 OR excluded.complete=1""",
        ((provider, h.ts, str(h.open), str(h.high), str(h.low), str(h.close), h.volume, h.complete)
         for h in hours),
    )
    affected = {day for h in hours if (day := trading_date(h.ts)) is not None}
    for day in affected | {day + timedelta(days=3 if day.weekday() == 4 else 1) for day in affected}:
        start, end = session_bounds(day)
        opening = cx.execute(
            "SELECT o FROM hours WHERE symbol='XAUUSD' AND provider=? AND side='BID' AND timeframe='H1' "
            "AND ts>=? AND ts<? ORDER BY ts LIMIT 1", (provider, start, end),
        ).fetchone()
        if opening is None:
            continue
        _, previous_end = session_bounds(previous_day(day))
        previous = cx.execute(
            "SELECT c FROM hours WHERE symbol='XAUUSD' AND provider=? AND side='BID' AND timeframe='H1' "
            "AND ts=? AND complete=1", (provider, previous_end - HOUR),
        ).fetchone()
        raw = opening["o"]
        effective = raw if previous is None else previous["c"]
        cx.execute("INSERT OR REPLACE INTO daily_opens VALUES (?,?,?,?,?,?)",
                   (provider, start, raw, effective, Decimal(raw) != Decimal(effective), previous is None))


def normalized_opens(cx, provider, start, end):
    rows = cx.execute("SELECT * FROM daily_opens WHERE provider=? AND session_start>=? AND session_start<?",
                      (provider, start, end))
    return {row["session_start"]: (Decimal(row["raw_open"]), Decimal(row["effective_open"]), bool(row["pending"]))
            for row in rows}


def hour_rows(cx, provider, start, end):
    rows = cx.execute(
        """SELECT ts,o,h,l,c,volume,complete FROM hours
        WHERE symbol='XAUUSD' AND provider=? AND side='BID' AND timeframe='H1'
        AND ts>=? AND ts<? ORDER BY ts""", (provider, start, end),
    )
    return [Hour(r["ts"], *(Decimal(r[k]) for k in "ohlc"), r["volume"], bool(r["complete"])) for r in rows]


def coverage(cx, provider):
    row = cx.execute(
        "SELECT min(ts), max(ts) FROM hours WHERE symbol='XAUUSD' AND provider=? AND side='BID' AND timeframe='H1'",
        (provider,),
    ).fetchone()
    return tuple(row)


def save_workspace(cx, data):
    cx.execute(
        "INSERT INTO workspaces VALUES (?,?,?) ON CONFLICT(id) DO UPDATE SET data=excluded.data,updated=excluded.updated",
        (data["id"], json.dumps(data), int(time())),
    )
    return data
