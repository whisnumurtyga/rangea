import json
import os
from time import time
from urllib.request import Request, urlopen

from .storage import db


def max_age():
    return max(5, int(os.getenv("TRADE_LIVE_MAX_AGE_SECONDS", "90")))


def feed_status(cx):
    row = cx.execute("SELECT * FROM live_feed WHERE id=1").fetchone()
    configured = bool(os.getenv("TRADE_LIVE_TOKEN"))
    if not configured:
        state = "unconfigured"
    elif row is None:
        state = "waiting"
    elif time() - row["last_tick"] > max_age():
        state = "stale"
    else:
        state = "active"
    return {"state": state, "last_tick": row["last_tick"] if row else None}


def zone(price, level, condition):
    if condition == "touch" and abs(price - level) <= 0.0005000001:
        return 0
    return (price > level) - (price < level)


def evaluate(cx, tick, price):
    # Serialize feed state and the trigger log in one transaction.
    cx.execute("BEGIN IMMEDIATE")
    feed = cx.execute("SELECT * FROM live_feed WHERE id=1").fetchone()
    if feed and tick <= feed["last_tick"]:
        return 0
    reset = feed is None or tick - feed["last_tick"] > max_age()
    cx.execute("INSERT OR REPLACE INTO live_feed VALUES (1,?,?)", (tick, price))
    events = 0
    for alert in cx.execute("SELECT * FROM alerts WHERE state='active'").fetchall():
        side = zone(price, alert["level"], alert["condition"])
        prior = None if reset else alert["last_side"]
        condition = alert["condition"]
        if condition == "touch":
            hit = prior is not None and prior != 0 and (side == 0 or side == -prior)
        elif condition == "up":
            hit = prior == -1 and side >= 0
        else:
            hit = prior == 1 and side <= 0
        if hit:
            delivery = "pending" if os.getenv("TELEGRAM_BOT_TOKEN") and os.getenv("TELEGRAM_CHAT_ID") else "off"
            events += cx.execute(
                "INSERT OR IGNORE INTO alert_events(alert_id,label,price,tick,telegram) VALUES (?,?,?,?,?)",
                (alert["id"], alert["label"], price, tick, delivery),
            ).rowcount
        next_state = "triggered" if hit and not alert["repeat"] else "active"
        cx.execute("UPDATE alerts SET state=?,last_side=? WHERE id=?", (next_state, side, alert["id"]))
    return events


def deliver_telegram():
    token, chat = os.getenv("TELEGRAM_BOT_TOKEN"), os.getenv("TELEGRAM_CHAT_ID")
    if not token or not chat:
        return
    with db() as cx:
        cx.execute("BEGIN IMMEDIATE")
        event = cx.execute("SELECT * FROM alert_events WHERE telegram='pending' ORDER BY id LIMIT 1").fetchone()
        if event is None:
            return
        cx.execute("UPDATE alert_events SET telegram='sending' WHERE id=?", (event["id"],))
    body = json.dumps({"chat_id": chat, "text": f"XAUUSD BID · {event['label']} · {event['price']:.3f}"}).encode()
    try:
        req = Request(f"https://api.telegram.org/bot{token}/sendMessage", body,
                      {"Content-Type": "application/json"}, method="POST")
        with urlopen(req, timeout=8) as response:
            state = "sent" if json.load(response).get("ok") else "failed"
    except (OSError, ValueError):
        state = "failed"
    with db() as cx:
        cx.execute("UPDATE alert_events SET telegram=? WHERE id=?", (state, event["id"]))
