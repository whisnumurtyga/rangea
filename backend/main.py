import asyncio
import json
import logging
import os
import secrets
from bisect import bisect_left
from contextlib import asynccontextmanager, suppress
from datetime import date, timedelta
from time import time

from dotenv import load_dotenv
from fastapi import APIRouter, BackgroundTasks, FastAPI, Header, HTTPException, Query, Request

from .alerts import deliver_telegram, evaluate, feed_status, max_age
from .candles import DAY, HOUR, aggregate, bucket, expected_hours, gaps, month_start, next_month, trading_date, utc
from .models import AlertState, Frame, NewAlert, Source, Template, Tick, Workspace, new_id
from .provider import demo_hours, download, parse_csv, refresh_recent_history
from .storage import ROOT, coverage, db, hour_rows, initialize, normalized_opens, save_hours, save_workspace

load_dotenv(ROOT / ".env")
WINDOWS = {"1h": 12, "4h": 50, "1d": 275, "1w": 1100, "1mo": 3650}
logger = logging.getLogger(__name__)


async def notification_worker():
    while True:
        await asyncio.to_thread(deliver_telegram)
        await asyncio.sleep(5)


async def history_worker():
    while True:
        try:
            await asyncio.to_thread(refresh_recent_history)
        except Exception:
            logger.exception("Automatic Dukascopy refresh failed")
        await asyncio.sleep(900)


@asynccontextmanager
async def lifespan(_app):
    initialize()
    with db() as cx:
        cx.execute("BEGIN IMMEDIATE")
        cx.execute("UPDATE alert_events SET telegram='unknown' WHERE telegram='sending'")
        if not cx.execute("SELECT 1 FROM workspaces LIMIT 1").fetchone():
            workspace = Workspace(name="Analisis utama")
            workspace.activeMapping = workspace.mappings[0].id
            save_workspace(cx, workspace.model_dump())
    workers = [asyncio.create_task(notification_worker()), asyncio.create_task(history_worker())]
    try:
        yield
    finally:
        for worker in workers:
            worker.cancel()
        with suppress(asyncio.CancelledError):
            await asyncio.gather(*workers)


router = APIRouter()


@router.get("/candles")
def candles(source: Source = "demo", frame: Frame = "1h", normalize: bool = True,
            before: int | None = Query(default=None, ge=0, le=4102444800),
            anchor: int | None = Query(default=None, ge=0, le=4102444800)):
    now = int(time())
    demo = demo_hours() if source == "demo" else None
    with db() as cx:
        cx.execute("BEGIN")
        earliest, latest = (demo[0].ts, demo[-1].ts) if demo else coverage(cx, source)
        if earliest is None:
            return {"bars": [], "gaps": [], "older": None, "first": None, "last": None}
        # A saved viewport may be centered on history far from the latest month.
        end = before if before is not None else min(now + HOUR, latest + HOUR)
        if before is None and anchor is not None:
            end = min(end, anchor + WINDOWS[frame] * DAY // 3)
        approximate = (end - WINDOWS[frame] * DAY) // HOUR * HOUR
        first_hour = next(expected_hours(approximate, approximate + 4 * DAY))
        first, _ = bucket(first_hour, trading_date(first_hour), frame)
        warm = first - (4 * DAY if normalize and frame in ("1d", "1w", "1mo") else 0)
        opens = None
        if demo:
            rows = demo[bisect_left(demo, warm, key=lambda h: h.ts):bisect_left(demo, end, key=lambda h: h.ts)]
        else:
            rows = hour_rows(cx, source, warm, end)
            if normalize and frame in ("1d", "1w", "1mo"):
                opens = normalized_opens(cx, source, warm, end)
        bars = [bar for bar in aggregate(rows, frame, normalize, now, opens) if first <= bar["time"] < end]
        for bar in bars:
            bar["effective_open"] = bar["open"]
        return {
            "bars": bars,
            "gaps": gaps(rows, max(first, earliest), min(end, now // HOUR * HOUR)),
            "older": first if first > earliest else None, "first": earliest, "last": latest,
        }


@router.get("/status")
def status():
    with db() as cx:
        job = cx.execute("SELECT * FROM downloads WHERE id=1").fetchone()
        archive = cx.execute("SELECT next_attempt FROM archives WHERE month=?", (job["cursor"],)).fetchone() if job else None
        result = dict(job) if job else None
        if result:
            result["retry_at"] = archive["next_attempt"] if archive else None
        latest = cx.execute("SELECT state,message FROM archives ORDER BY month DESC LIMIT 1").fetchone()
        revision = cx.execute("SELECT max(checked) FROM archives").fetchone()[0]
        return {"download": result, "live": feed_status(cx), "history": {
            "last": coverage(cx, "dukascopy")[1], "revision": revision,
            "issue": latest["message"] if latest and latest["state"] == "failed" else None,
        }}


@router.post("/download")
def start_download(tasks: BackgroundTasks, start: date | None = None, end: date | None = None,
                   resume: bool = False):
    now = int(time())
    with db() as cx:
        cx.execute("BEGIN IMMEDIATE")
        job = cx.execute("SELECT * FROM downloads WHERE id=1").fetchone()
        if job and job["state"] == "running":
            raise HTTPException(409, "Unduhan sedang berjalan.")
        if resume:
            if job is None or job["state"] != "paused":
                raise HTTPException(409, "Tidak ada unduhan terjeda.")
            first, limit, cursor = job["start"], job["end"], job["cursor"]
        else:
            if start is None or end is None or start > end or end > utc(now).date() or start.year < 2000:
                raise HTTPException(422, "Pilih rentang tanggal historis yang valid.")
            # Include the previous session, which can open in the preceding UTC month.
            first = month_start(start - timedelta(days=4))
            limit = next_month(month_start(end))
            if limit > next_month(month_start(utc(first + 365 * DAY))):
                raise HTTPException(422, "Unduh maksimal sekitar 12 bulan per pekerjaan.")
            cursor = first
        cx.execute(
            "INSERT OR REPLACE INTO downloads VALUES (1,?,?,?,'running',?,?)",
            (first, limit, cursor, "Menyiapkan unduhan…", now),
        )
    tasks.add_task(download, limit, cursor)
    return {"state": "running"}


@router.post("/import")
async def import_csv(request: Request):
    chunks = bytearray()
    async for chunk in request.stream():
        chunks.extend(chunk)
        if len(chunks) > 8_000_000:
            raise HTTPException(413, "Ukuran CSV maksimal 8 MB.")
    try:
        rows = await asyncio.to_thread(parse_csv, chunks, int(time()))
    except ValueError as err:
        raise HTTPException(422, str(err)) from err
    await asyncio.to_thread(store_csv, rows)
    return {"count": len(rows)}


def store_csv(rows):
    with db() as cx:
        save_hours(cx, "csv", rows)


@router.get("/workspaces")
def workspaces():
    with db() as cx:
        return [json.loads(row["data"]) for row in cx.execute("SELECT data FROM workspaces ORDER BY rowid")]


@router.post("/workspaces", status_code=201)
def create_workspace(workspace: Workspace):
    with db() as cx:
        cx.execute("BEGIN IMMEDIATE")
        if cx.execute("SELECT 1 FROM workspaces WHERE id=?", (workspace.id,)).fetchone():
            raise HTTPException(409, "Workspace sudah ada.")
        return save_workspace(cx, workspace.model_dump())


@router.put("/workspaces/{workspace_id}")
def update_workspace(workspace_id: str, workspace: Workspace):
    if workspace_id != workspace.id:
        raise HTTPException(422, "ID workspace tidak cocok.")
    with db() as cx:
        cx.execute("BEGIN IMMEDIATE")
        if not cx.execute("SELECT 1 FROM workspaces WHERE id=?", (workspace_id,)).fetchone():
            raise HTTPException(404, "Workspace tidak ditemukan.")
        return save_workspace(cx, workspace.model_dump())


@router.delete("/workspaces/{workspace_id}", status_code=204)
def delete_workspace(workspace_id: str):
    with db() as cx:
        cx.execute("BEGIN IMMEDIATE")
        if cx.execute("SELECT count(*) FROM workspaces").fetchone()[0] <= 1:
            raise HTTPException(409, "Sisakan satu workspace.")
        cx.execute("DELETE FROM workspaces WHERE id=?", (workspace_id,))


@router.get("/templates")
def templates():
    with db() as cx:
        return [dict(id=row["id"], name=row["name"], style=json.loads(row["style"]))
                for row in cx.execute("SELECT * FROM templates ORDER BY rowid")]


@router.post("/templates", status_code=201)
def create_template(template: Template):
    uid = new_id()
    with db() as cx:
        cx.execute("INSERT INTO templates VALUES (?,?,?)", (uid, template.name, template.style.model_dump_json()))
    return {"id": uid, **template.model_dump()}


@router.delete("/templates/{uid}", status_code=204)
def delete_template(uid: str):
    with db() as cx:
        cx.execute("DELETE FROM templates WHERE id=?", (uid,))


@router.get("/alerts")
def alerts():
    with db() as cx:
        return {
            "alerts": [dict(row) for row in cx.execute("SELECT * FROM alerts ORDER BY created DESC, rowid DESC")],
            "events": [dict(row) for row in cx.execute("SELECT * FROM alert_events ORDER BY id DESC LIMIT 100")],
            "live": feed_status(cx),
        }


@router.post("/alerts", status_code=201)
def create_alert(alert: NewAlert):
    uid = new_id()
    with db() as cx:
        cx.execute("INSERT INTO alerts VALUES (?,?,?,?,?,'active',NULL,?)",
                   (uid, alert.label, alert.level, alert.condition, alert.repeat, int(time())))
    return {"id": uid}


@router.patch("/alerts/{uid}", status_code=204)
def change_alert(uid: str, update: AlertState):
    with db() as cx:
        changed = cx.execute("UPDATE alerts SET state=?,last_side=NULL WHERE id=?",
                             ("active" if update.active else "inactive", uid)).rowcount
        if not changed:
            raise HTTPException(404, "Alert tidak ditemukan.")


@router.delete("/alerts/{uid}", status_code=204)
def delete_alert(uid: str):
    with db() as cx:
        cx.execute("DELETE FROM alerts WHERE id=?", (uid,))


@router.post("/live/ticks")
def live_tick(tick: Tick, authorization: str = Header(default="")):
    token = os.getenv("TRADE_LIVE_TOKEN", "")
    if not token:
        raise HTTPException(503, "Feed live belum dikonfigurasi.")
    if not secrets.compare_digest(authorization.encode(), f"Bearer {token}".encode()):
        raise HTTPException(401, "Token feed tidak valid.")
    now = time()
    if not now - max_age() <= tick.timestamp <= now + 5:
        raise HTTPException(422, "Tick terlambat atau waktu tick berada di masa depan.")
    with db() as cx:
        return {"triggered": evaluate(cx, tick.timestamp, tick.price)}


app = FastAPI(title="Rangea", lifespan=lifespan)
app.include_router(router, prefix="/api")
