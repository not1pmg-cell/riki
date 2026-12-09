"""Independent free-points Telegram account service. Never imports the legacy wallet or games."""
import hashlib
import hmac
import json
import os
import secrets
import sqlite3
import time
from contextlib import closing
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from urllib.parse import parse_qsl, urlsplit

APP_ID = 0x52464E31
MIN_AWARD, MAX_AWARD = 10_000, 100_000_000
ASSETS = Path(__file__).with_name("free_account_ui")
CSP = ("default-src 'none'; script-src 'self' https://telegram.org; "
       "style-src 'self'; connect-src 'self'; img-src 'self' data:; "
       "base-uri 'none'; form-action 'none'; object-src 'none'")

def telegram_user(raw, token, now=None):
    """Only signed, recent Telegram initData is accepted."""
    if not isinstance(raw, str) or not 1 <= len(raw) <= 16000:
        raise ValueError("Missing Telegram session")
    pairs = parse_qsl(raw, keep_blank_values=True, strict_parsing=True, max_num_fields=40)
    fields = dict(pairs)
    if len(fields) != len(pairs):
        raise ValueError("Duplicate Telegram fields")
    signature = fields.pop("hash", "")
    if len(signature) != 64 or any(c not in "0123456789abcdef" for c in signature):
        raise ValueError("Invalid signature")
    check = "\n".join(f"{k}={v}" for k, v in sorted(fields.items()))
    key = hmac.new(b"WebAppData", token.encode(), hashlib.sha256).digest()
    expected = hmac.new(key, check.encode(), hashlib.sha256).hexdigest()
    if not hmac.compare_digest(signature, expected):
        raise ValueError("Invalid Telegram signature")
    now = int(time.time()) if now is None else now
    issued = int(fields["auth_date"])
    if issued < now - 3600 or issued > now + 30:
        raise ValueError("Expired Telegram session")
    user = json.loads(fields["user"])
    if not isinstance(user, dict):
        raise ValueError("Invalid Telegram user")
    uid = user.get("id")
    if type(uid) is not int or not 0 < uid < 2**52:
        raise ValueError("Invalid Telegram ID")
    name = " ".join(str(user.get(k) or "").strip() for k in ("first_name", "last_name")).strip()[:128]
    if not name:
        raise ValueError("Missing profile name")
    return uid, name

class FreeAccounts:
    def __init__(self, directory):
        root = Path(directory).resolve()
        root.mkdir(mode=0o700, parents=True, exist_ok=True)
        self.path = root / "riki-free-accounts.sqlite3"
        if self.path.is_symlink():
            raise ValueError("Account database must not be a symlink")
        with closing(self.connect()) as db, db:
            db.execute("BEGIN IMMEDIATE")
            app_id = db.execute("PRAGMA application_id").fetchone()[0]
            tables = db.execute("SELECT name FROM sqlite_master WHERE type='table'").fetchall()
            if app_id != APP_ID and (app_id != 0 or tables):
                raise ValueError("Refusing to open unrelated database")
            db.execute(f"PRAGMA application_id = {APP_ID}")
            db.execute("""CREATE TABLE IF NOT EXISTS free_accounts(
                uid INTEGER PRIMARY KEY, name TEXT NOT NULL,
                points INTEGER NOT NULL DEFAULT 0 CHECK(points BETWEEN 0 AND 100000000),
                welcome INTEGER NOT NULL DEFAULT 0 CHECK(welcome BETWEEN 0 AND 100000000)
            )""")
        self.path.chmod(0o600)

    def connect(self):
        return sqlite3.connect(self.path, timeout=10)

    def account(self, uid, name, claim=False):
        with closing(self.connect()) as db, db:
            db.execute("BEGIN IMMEDIATE")
            db.execute("""INSERT INTO free_accounts(uid,name) VALUES(?,?)
                ON CONFLICT(uid) DO UPDATE SET name=excluded.name""", (uid, name))
            points, welcome = db.execute(
                "SELECT points,welcome FROM free_accounts WHERE uid=?", (uid,)).fetchone()
            if claim and not welcome:
                welcome = MIN_AWARD + secrets.randbelow(MAX_AWARD - MIN_AWARD + 1)
                points += welcome
                db.execute("UPDATE free_accounts SET points=?,welcome=? WHERE uid=?",
                           (points, welcome, uid))
            return {"name": name, "points": points, "welcome": welcome, "claimed": bool(welcome)}

def validate_origin(origin):
    u = urlsplit(origin)
    if u.scheme != "https" or not u.hostname or u.username or u.password or u.path or u.query or u.fragment:
        raise ValueError("RIKI_FREE_ORIGIN must be a dedicated HTTPS origin without path")
    return origin

class Handler(BaseHTTPRequestHandler):
    def log_message(self, fmt, *args):
        # Avoid logging request URLs, Telegram initData or headers.
        pass

    def send_payload(self, status, payload, kind):
        self.send_response(status)
        self.send_header("Content-Type", kind)
        self.send_header("Content-Length", str(len(payload)))
        self.send_header("Cache-Control", "no-store")
        self.send_header("Content-Security-Policy", CSP)
        self.send_header("X-Content-Type-Options", "nosniff")
        self.send_header("Referrer-Policy", "no-referrer")
        self.end_headers()
        self.wfile.write(payload)

    def json(self, status, obj):
        self.send_payload(status, json.dumps(obj).encode(), "application/json; charset=utf-8")

    def do_GET(self):
        routes = {"/": ("index.html", "text/html"), "/free-account.js": ("app.js", "application/javascript"),
                  "/free-account.css": ("style.css", "text/css")}
        route = routes.get(urlsplit(self.path).path)
        if not route:
            return self.json(404, {"error": "Not found"})
        name, kind = route
        self.send_payload(200, (ASSETS / name).read_bytes(), kind + "; charset=utf-8")

    def do_POST(self):
        routes = {"/free-api/account": False, "/free-api/claim": True}
        if self.path not in routes:
            return self.json(404, {"error": "Not found"})
        if self.headers.get("Origin") != self.server.origin:
            return self.json(403, {"error": "Origin rejected"})
        if self.headers.get("Content-Length", "0") != "0" or self.headers.get("Transfer-Encoding"):
            return self.json(400, {"error": "Unexpected request body"})
        auth = self.headers.get("Authorization", "")
        if not auth.startswith("tma "):
            return self.json(401, {"error": "Open this Mini App in Telegram"})
        try:
            uid, name = telegram_user(auth[4:], self.server.token)
        except (ValueError, KeyError, TypeError):
            return self.json(401, {"error": "Invalid or expired Telegram session; reopen the Mini App"})
        try:
            return self.json(200, self.server.accounts.account(uid, name, routes[self.path]))
        except sqlite3.Error:
            return self.json(503, {"error": "Account database unavailable"})

def make_server(port, token, origin, directory):
    if not token:
        raise ValueError("Set RIKI_FREE_BOT_TOKEN on the server")
    origin = validate_origin(origin)
    accounts = FreeAccounts(directory)
    server = ThreadingHTTPServer(("127.0.0.1", port), Handler)
    server.token, server.origin, server.accounts = token, origin, accounts
    return server

if __name__ == "__main__":
    os.umask(0o077)
    with make_server(int(os.environ.get("RIKI_FREE_PORT", "8766")),
                     os.environ["RIKI_FREE_BOT_TOKEN"], os.environ["RIKI_FREE_ORIGIN"],
                     os.environ["RIKI_FREE_DATA_DIR"]) as server:
        print("Free account service ready on loopback", flush=True)
        server.serve_forever()
