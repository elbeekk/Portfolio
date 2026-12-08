"""Turn the portfolio's nginx visit events into private Telegram messages."""

import json
import os
import re
import socket
import sqlite3
import threading
import time
from datetime import datetime
from http.client import HTTPException
from pathlib import Path
from urllib.error import HTTPError
from urllib.request import Request, urlopen
from zoneinfo import ZoneInfo


LANGUAGES = {"en": "English", "ru": "Russian", "uz": "Uzbek"}
PAGE_PATH = re.compile(r"/(?:(ru|uz)/)?(?:work/[a-z0-9-]+/)?")
TASHKENT = ZoneInfo("Asia/Tashkent")
BROWSERS = (
    ("Edge", r"Edg(?:e|A|iOS)?/(\d+)"),
    ("Opera", r"(?:OPR|OPiOS)/(\d+)"),
    ("Samsung Internet", r"SamsungBrowser/(\d+)"),
    ("Yandex Browser", r"YaBrowser/(\d+)"),
    ("Firefox", r"(?:Firefox|FxiOS)/(\d+)"),
    ("Chrome", r"(?:Chrome|CriOS)/(\d+)"),
    ("Safari", r"Version/(\d+).*Safari/"),
)


def device_info(agent):
    if "iPad" in agent or ("Macintosh" in agent and "Mobile/" in agent):
        device, system = "Tablet", "iPadOS"
    elif "iPhone" in agent or "iPod" in agent:
        device, system = "Phone", "iOS"
    elif "Android" in agent:
        device, system = ("Phone" if "Mobile" in agent else "Tablet"), "Android"
    elif "Windows" in agent:
        device, system = "Desktop", "Windows"
    elif "CrOS" in agent:
        device, system = "Desktop", "ChromeOS"
    elif "Macintosh" in agent:
        device, system = "Desktop", "macOS"
    elif "Linux" in agent or "X11" in agent:
        device, system = "Desktop", "Linux / Unix"
    else:
        device, system = ("Phone" if "Mobile" in agent else "Unknown device"), ""
    parts = [device, system]
    for name, pattern in BROWSERS:
        match = re.search(pattern, agent)
        if match:
            parts.append(f"{name} {match[1]}")
            break
    return " · ".join(filter(None, parts))


def format_visit(event):
    page = event["page"]
    path = PAGE_PATH.fullmatch(page)
    if not path:
        raise ValueError("Unrecognized portfolio page")
    page_language = LANGUAGES[path[1] or "en"]
    when = datetime.fromtimestamp(float(event["time"]), TASHKENT)
    location = []
    country = event.get("country")
    if country in ("", "-", None):
        country = event.get("code")
    for value in (event.get("city"), event.get("region"), country):
        if value and value != "-" and value not in location:
            location.append(value)
    source = event.get("source", "")
    if not re.fullmatch(r"[a-zA-Z0-9.-]{1,253}", source) or not re.search(r"[a-zA-Z]", source):
        source = "Direct or unavailable"
    language = event.get("language", "")
    if not re.fullmatch(r"[a-zA-Z]{2,3}(?:-[a-zA-Z0-9]{2,8}){0,4}", language):
        language = "Unknown"
    return "\n".join((
        "Portfolio visit",
        f"{when:%d %b %Y, %H:%M} · Tashkent",
        f"Approx. location: {', '.join(location) or 'Unavailable'}",
        f"Device: {device_info(event.get('agent', ''))}",
        f"Entry page: {page} ({page_language})",
        f"Browser language: {language}",
        f"Source: {source}",
    ))


def receive(sock, database, ready):
    with sqlite3.connect(database) as db:
        while True:
            packet = sock.recv(8192)
            try:
                # nginx prefixes its JSON with a syslog header.
                event = json.loads(packet[packet.index(b"{"):])
                request_id = event["id"]
                if not re.fullmatch(r"[a-f0-9]{32}", request_id):
                    continue
                message = format_visit(event)
            except (KeyError, TypeError, ValueError, OverflowError, OSError):
                continue
            with db:
                db.execute("INSERT OR IGNORE INTO outbox VALUES (?, ?)", (request_id, message))
            ready.set()


class DeliveryError(Exception):
    def __init__(self, code, retry_after=0):
        self.code = code
        self.retry_after = retry_after


def send_message(credentials, message):
    payload = {"chat_id": credentials["chat_id"], "text": message, "link_preview_options": {"is_disabled": True}}
    request = Request(
        f"https://api.telegram.org/bot{credentials['token']}/sendMessage",
        data=json.dumps(payload).encode(), headers={"Content-Type": "application/json"},
    )
    try:
        with urlopen(request, timeout=12) as response:
            result = json.load(response)
    except HTTPError as exc:
        with exc:
            try:
                result = json.load(exc)
            except (ValueError, TypeError):
                raise DeliveryError(exc.code) from None
    if not result.get("ok"):
        raise DeliveryError(result.get("error_code", "unknown"), result.get("parameters", {}).get("retry_after", 0))


def deliver(db, credentials, ready):
    backoff = 2
    while True:
        ready.clear()
        row = db.execute("SELECT id, message FROM outbox ORDER BY rowid LIMIT 1").fetchone()
        if row is None:
            ready.wait()
            continue
        try:
            send_message(credentials, row[1])
        except (DeliveryError, OSError, HTTPException, ValueError) as exc:
            # Exception URLs may contain the bot token. Only record the status and delay.
            delay = max(backoff, getattr(exc, "retry_after", 0))
            print(f"Telegram delivery deferred ({getattr(exc, 'code', 'network')}); retry in {delay}s", flush=True)
            time.sleep(delay)
            backoff = min(300, backoff * 2)
            continue
        with db:
            db.execute("DELETE FROM outbox WHERE id = ?", (row[0],))
        backoff = 2
        print("Telegram accepted a visit notification", flush=True)
        time.sleep(1)


def main():
    credentials = json.loads((Path(os.environ["CREDENTIALS_DIRECTORY"]) / "telegram.json").read_text())
    database = Path(os.environ["STATE_DIRECTORY"]) / "outbox.sqlite"
    if os.environ.get("LISTEN_PID") != str(os.getpid()) or os.environ.get("LISTEN_FDS") != "1":
        raise RuntimeError("The portfolio visit socket is required")
    ready = threading.Event()
    with socket.socket(fileno=3) as sock, sqlite3.connect(database) as db:
        db.execute("PRAGMA journal_mode=WAL")
        db.execute("CREATE TABLE IF NOT EXISTS outbox (id TEXT PRIMARY KEY, message TEXT NOT NULL)")

        def reader():
            try:
                receive(sock, database, ready)
            except Exception:
                print("Visit receiver stopped unexpectedly", flush=True)
                os._exit(1)  # Let systemd restart the reader and delivery loop together.

        threading.Thread(target=reader, daemon=True).start()
        deliver(db, credentials, ready)


if __name__ == "__main__":
    main()
