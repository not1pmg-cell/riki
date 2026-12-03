"""RIKI Maker — bot fabrikasi.

Foydalanuvchi o'z bot tokenini yuboradi -> RIKI nusxasi alohida systemd servis bo'lib ishga tushadi.
  * kod umumiy: /opt/riki (bot.py, games.py ...), har bot ma'lumoti: /opt/riki-bots/<id>/ (.env, riki_data.json, riki.db)
  * bitta cloudflared tunnel -> maker proksi (8090) -> /t/<id>/... -> 127.0.0.1:<bot porti>
  * bot.py maker rejimi: API_URL_FILE + API_PREFIX (/t/<id>)
Ishga tushirish: deploy/install_maker.sh
"""
from __future__ import annotations

import asyncio
import json
import logging
import os
import re
import shutil
import time

import aiohttp
from aiohttp import web
from aiogram import Bot, Dispatcher, F
from aiogram.filters import Command, CommandStart
from aiogram.types import CallbackQuery, InlineKeyboardButton, InlineKeyboardMarkup, Message


def load_env(path: str) -> None:
    if not os.path.exists(path):
        return
    for line in open(path, encoding="utf-8"):
        line = line.strip()
        if line and not line.startswith("#") and "=" in line:
            k, v = line.split("=", 1)
            os.environ.setdefault(k.strip(), v.strip().strip('"').strip("'"))


load_env(os.path.join(os.path.dirname(os.path.abspath(__file__)), ".env"))

MAKER_TOKEN = os.getenv("MAKER_TOKEN", "")
SUPER = {int(x) for x in os.getenv("SUPER_ADMINS", "").replace(" ", "").split(",") if x.isdigit()}
BASE = os.getenv("BOTS_DIR", "/opt/riki-bots")
CODE = os.getenv("CODE_DIR", "/opt/riki")
PROXY_PORT = int(os.getenv("PROXY_PORT", "8190"))
CF_METRICS = os.getenv("CF_METRICS", "127.0.0.1:45679")
PORT_START = int(os.getenv("PORT_START", "8201"))
MAX_PER_USER = int(os.getenv("MAX_PER_USER", "3"))
RUN_USER = os.getenv("RUN_USER", "riki")
PUBLIC_URL = os.getenv("PUBLIC_URL", "").strip().rstrip("/")   # doimiy domen bo'lsa (tunnel o'rniga)
# asosiy /opt/riki/.env dan nusxa olinadigan umumiy kalitlar (token/hamyon EMAS)
COPY_KEYS = ["WEBAPP_URL", "TON_RATE", "STARS_RATE", "CUR_NAME", "TONCENTER_URL", "BRAND"]

DB_PATH = os.path.join(BASE, "bots.json")
URL_FILE = os.path.join(BASE, "api_url.txt")
TOKEN_RE = re.compile(r"^\d{6,12}:[A-Za-z0-9_-]{30,}$")
TON_RE = re.compile(r"^(EQ|UQ|kQ|0Q)[A-Za-z0-9_-]{46}$")

logging.basicConfig(level=logging.INFO, format="%(asctime)s %(levelname)s %(message)s")
log = logging.getLogger("maker")


def busy(port: int) -> bool:
    import socket
    with socket.socket() as s:
        return s.connect_ex(("127.0.0.1", port)) == 0


# ================================================================ baza
class DB:
    def __init__(self) -> None:
        os.makedirs(BASE, exist_ok=True)
        try:
            self.d = json.load(open(DB_PATH, encoding="utf-8"))
        except Exception:  # noqa: BLE001
            self.d = {"bots": {}, "limits": {}}

    def save(self) -> None:
        tmp = DB_PATH + ".tmp"
        json.dump(self.d, open(tmp, "w", encoding="utf-8"), ensure_ascii=False, indent=1)
        os.replace(tmp, DB_PATH)
        os.chmod(DB_PATH, 0o600)

    @property
    def bots(self) -> dict:
        return self.d["bots"]

    def free_port(self) -> int:
        used = {b["port"] for b in self.bots.values()}
        p = PORT_START
        while p in used or busy(p):
            p += 1
        return p

    def of(self, uid: int) -> list[tuple[str, dict]]:
        return [(k, b) for k, b in self.bots.items() if b["owner"] == uid]

    def limit(self, uid: int) -> int:
        return int(self.d["limits"].get(str(uid), MAX_PER_USER))


db = DB()
pend: dict[int, tuple[str, str]] = {}   # uid -> (amal, bot_id) — keyingi matn kutilmoqda


# ================================================================ systemd
async def sh(*args: str) -> tuple[int, str]:
    p = await asyncio.create_subprocess_exec(*args, stdout=asyncio.subprocess.PIPE, stderr=asyncio.subprocess.STDOUT)
    out, _ = await p.communicate()
    return p.returncode or 0, out.decode(errors="replace").strip()


def unit(bid: str) -> str:
    return f"riki@{bid}.service"


async def status(bid: str) -> str:
    _, out = await sh("systemctl", "is-active", unit(bid))
    return out or "unknown"


def main_env() -> dict:
    env = {}
    p = os.path.join(CODE, ".env")
    if os.path.exists(p):
        for line in open(p, encoding="utf-8"):
            if "=" in line and not line.strip().startswith("#"):
                k, v = line.strip().split("=", 1)
                env[k.strip()] = v.strip()
    return env


def write_env(bid: str) -> None:
    b = db.bots[bid]
    d = os.path.join(BASE, bid)
    os.makedirs(d, exist_ok=True)
    m = main_env()
    lines = [f"{k}={m[k]}" for k in COPY_KEYS if k in m and k != "BRAND"]
    lines += [
        f"BOT_TOKEN={b['token']}",
        f"ADMIN_IDS={','.join(str(x) for x in [b['owner'], *b.get('admins', [])])}",
        f"BRAND={b.get('brand') or m.get('BRAND', 'RIKI')}",
        "API_HOST=127.0.0.1",
        f"API_PORT={b['port']}",
        f"API_URL_FILE={URL_FILE}",
        f"API_PREFIX=/t/{bid}",
        f"DEPOSIT_ADDRESS={b.get('ton', '')}",
        f"TONCENTER_KEY={b.get('tckey', '')}",
        "PYTHONUNBUFFERED=1",
    ]
    if PUBLIC_URL:
        lines.append(f"PUBLIC_API_URL={PUBLIC_URL}/t/{bid}")
    p = os.path.join(d, ".env")
    open(p, "w", encoding="utf-8").write("\n".join(lines) + "\n")
    os.chmod(p, 0o600)
    shutil.chown(d, RUN_USER, RUN_USER)
    shutil.chown(p, RUN_USER, RUN_USER)


# ================================================================ proksi + tunnel
HOP = {"connection", "keep-alive", "transfer-encoding", "upgrade", "host", "content-length", "content-encoding"}
_sess: dict = {}


async def proxy(req: web.Request) -> web.StreamResponse:
    b = db.bots.get(req.match_info["bid"])
    if not b:
        return web.json_response({"ok": False, "error": "no bot"}, status=404)
    url = f"http://127.0.0.1:{b['port']}/{req.match_info['tail']}"
    if req.query_string:
        url += "?" + req.query_string
    hdr = {k: v for k, v in req.headers.items() if k.lower() not in HOP}
    hdr["X-Forwarded-For"] = req.headers.get("CF-Connecting-IP", req.remote or "")
    s = _sess.get("s")
    if s is None or s.closed:
        s = _sess["s"] = aiohttp.ClientSession(timeout=aiohttp.ClientTimeout(total=60), auto_decompress=True)
    try:
        async with s.request(req.method, url, headers=hdr, data=await req.read(), allow_redirects=False) as r:
            body = await r.read()
            out = {k: v for k, v in r.headers.items() if k.lower() not in HOP}
            return web.Response(status=r.status, body=body, headers=out)
    except aiohttp.ClientError:
        return web.json_response({"ok": False, "error": "bot offline"}, status=502)


async def tunnel_loop() -> None:
    if PUBLIC_URL:
        open(URL_FILE, "w").write(PUBLIC_URL)
        return
    last = ""
    while True:
        try:
            async with aiohttp.ClientSession(timeout=aiohttp.ClientTimeout(total=4)) as s:
                async with s.get(f"http://{CF_METRICS}/quicktunnel") as r:
                    host = (await r.json(content_type=None)).get("hostname", "")
            if host and f"https://{host}" != last:
                last = f"https://{host}"
                open(URL_FILE, "w").write(last)
                os.chmod(URL_FILE, 0o644)
                log.info("tunnel: %s", last)
        except Exception as e:  # noqa: BLE001
            log.debug("tunnel: %s", e)
        await asyncio.sleep(10)


# ================================================================ bot
dp = Dispatcher()


def kb(rows: list[list[tuple[str, str]]]) -> InlineKeyboardMarkup:
    return InlineKeyboardMarkup(inline_keyboard=[[InlineKeyboardButton(text=t, callback_data=c) for t, c in r] for r in rows])


def can(uid: int, bid: str) -> bool:
    b = db.bots.get(bid)
    return bool(b) and (b["owner"] == uid or uid in SUPER)


MENU = kb([[("➕ Yangi bot", "new"), ("🤖 Botlarim", "my")]])


@dp.message(CommandStart())
async def start(m: Message) -> None:
    pend.pop(m.from_user.id, None)
    await m.answer(
        "<b>RIKI Maker</b>\n\nO'z RIKI botingizni 1 daqiqada yarating:\n"
        "1) @BotFather → /newbot → token oling\n2) Tokenni shu yerga yuboring\n\n"
        f"Limit: {db.limit(m.from_user.id)} ta bot.", reply_markup=MENU)


@dp.callback_query(F.data == "new")
async def cb_new(c: CallbackQuery) -> None:
    await c.message.answer("@BotFather dan olingan tokenni yuboring (masalan <code>123456:ABC...</code>).")
    await c.answer()


async def bot_card(bid: str) -> tuple[str, InlineKeyboardMarkup]:
    b = db.bots[bid]
    st = await status(bid)
    icon = {"active": "🟢", "activating": "🟡"}.get(st, "🔴")
    txt = (f"{icon} <b>@{b['uname']}</b>  ·  {st}\n"
           f"Port: {b['port']} · ID: <code>{bid}</code>\n"
           f"TON hamyon: <code>{b.get('ton') or '— (depozit o‘chiq)'}</code>\n"
           f"Adminlar: {', '.join(str(x) for x in [b['owner'], *b.get('admins', [])])}")
    return txt, kb([
        [("▶️ Yoqish", f"on:{bid}"), ("⏸ To'xtatish", f"off:{bid}"), ("🔄 Restart", f"rs:{bid}")],
        [("💎 TON hamyon", f"ton:{bid}"), ("🔑 Toncenter key", f"tck:{bid}")],
        [("👤 Admin qo'shish", f"adm:{bid}"), ("🏷 Nomi", f"brand:{bid}")],
        [("📜 Log", f"log:{bid}"), ("🗑 O'chirish", f"del:{bid}")],
        [("⬅️ Ortga", "my")],
    ])


@dp.callback_query(F.data == "my")
@dp.message(Command("mybots"))
async def my(ev) -> None:
    uid = ev.from_user.id
    msg = ev.message if isinstance(ev, CallbackQuery) else ev
    lst = db.of(uid)
    if not lst:
        await msg.answer("Sizda hali bot yo'q. Token yuboring.", reply_markup=MENU)
    else:
        rows = [[(f"{'🟢' if await status(k) == 'active' else '🔴'} @{b['uname']}", f"b:{k}")] for k, b in lst]
        await msg.answer("Botlaringiz:", reply_markup=kb(rows + [[("➕ Yangi bot", "new")]]))
    if isinstance(ev, CallbackQuery):
        await ev.answer()


@dp.callback_query(F.data.startswith("b:"))
async def cb_bot(c: CallbackQuery) -> None:
    bid = c.data[2:]
    if not can(c.from_user.id, bid):
        return await c.answer("Ruxsat yo'q", show_alert=True)
    txt, k = await bot_card(bid)
    await c.message.answer(txt, reply_markup=k)
    await c.answer()


@dp.callback_query(F.data.regexp(r"^(on|off|rs|log|del|delok|ton|tck|adm|brand):"))
async def cb_act(c: CallbackQuery) -> None:
    act, bid = c.data.split(":", 1)
    uid = c.from_user.id
    if not can(uid, bid):
        return await c.answer("Ruxsat yo'q", show_alert=True)
    b = db.bots[bid]
    if act in ("on", "rs"):
        write_env(bid)
        await sh("systemctl", "enable", unit(bid))
        await sh("systemctl", "restart", unit(bid))
        b["enabled"] = True
        db.save()
        await asyncio.sleep(3)
        await c.message.answer(f"@{b['uname']}: {await status(bid)}")
    elif act == "off":
        await sh("systemctl", "disable", "--now", unit(bid))
        b["enabled"] = False
        db.save()
        await c.message.answer(f"@{b['uname']} to'xtatildi.")
    elif act == "log":
        _, out = await sh("journalctl", "-u", unit(bid), "-n", "25", "--no-pager", "-o", "cat")
        out = out.replace(b["token"], "***")[-3500:]
        await c.message.answer(f"<pre>{out.replace('<', '&lt;') or '(bo‘sh)'}</pre>")
    elif act == "del":
        await c.message.answer(f"@{b['uname']} o'chirilsinmi? Ma'lumotlar zaxiraga olinadi.",
                               reply_markup=kb([[("✅ Ha, o'chir", f"delok:{bid}"), ("❌ Yo'q", f"b:{bid}")]]))
    elif act == "delok":
        await sh("systemctl", "disable", "--now", unit(bid))
        d = os.path.join(BASE, bid)
        if os.path.isdir(d):
            os.makedirs(os.path.join(BASE, "_deleted"), exist_ok=True)
            shutil.move(d, os.path.join(BASE, "_deleted", f"{bid}-{int(time.time())}"))
        db.bots.pop(bid, None)
        db.save()
        await c.message.answer("O'chirildi.", reply_markup=MENU)
    else:
        pend[uid] = (act, bid)
        ask = {"ton": "TON hamyon manzilini yuboring (EQ.../UQ...). Depozitlar shu manzilga tushadi.",
               "tck": "toncenter.com API kalitini yuboring (@tonapibot dan bepul).",
               "adm": "Yangi admin Telegram ID raqamini yuboring.",
               "brand": "Bot nomini yuboring (ilova va xabarlarda ko'rinadi)."}[act]
        await c.message.answer(ask + "\nBekor qilish: /start")
    await c.answer()


async def create_bot(m: Message, token: str) -> None:
    uid = m.from_user.id
    try:
        await m.delete()   # token chatda qolmasin
    except Exception:  # noqa: BLE001
        pass
    if uid not in SUPER and len(db.of(uid)) >= db.limit(uid):
        return await m.answer(f"Limit tugadi ({db.limit(uid)} ta bot).")
    try:
        tb = Bot(token)
        me = await tb.get_me()
        await tb.session.close()
    except Exception:  # noqa: BLE001
        return await m.answer("❌ Token noto'g'ri yoki bekor qilingan.")
    bid = str(me.id)
    if bid in db.bots:
        return await m.answer("Bu bot allaqachon ulangan.")
    if token == MAKER_TOKEN or any(b["token"] == token for b in db.bots.values()):
        return await m.answer("Bu tokenni ishlatib bo'lmaydi.")
    db.bots[bid] = {"token": token, "owner": uid, "uname": me.username, "port": db.free_port(),
                    "created": int(time.time()), "enabled": True, "admins": []}
    db.save()
    write_env(bid)
    await sh("systemctl", "enable", "--now", unit(bid))
    await asyncio.sleep(4)
    st = await status(bid)
    await m.answer(
        f"{'✅' if st == 'active' else '⚠️'} @{me.username} — {st}\n\n"
        "Botingizga /start yozing, ilova menyu tugmasida.\nAdmin panel: botda /admin\n"
        "Depozit uchun TON hamyon qo'shing 👇",
        reply_markup=kb([[("⚙️ Sozlash", f"b:{bid}")]]))
    for s in SUPER:
        if s != uid:
            try:
                await m.bot.send_message(s, f"🆕 @{me.username} yaratildi — egasi {uid} (@{m.from_user.username})")
            except Exception:  # noqa: BLE001
                pass


# ---------------- superadmin
@dp.message(Command("all"))
async def all_bots(m: Message) -> None:
    if m.from_user.id not in SUPER:
        return
    if not db.bots:
        return await m.answer("Bot yo'q.")
    lines = []
    for k, b in db.bots.items():
        st = await status(k)
        lines.append(f"{'🟢' if st == 'active' else '🔴'} @{b['uname']} · egasi {b['owner']} · :{b['port']}")
    rows = [[(f"@{b['uname']}", f"b:{k}")] for k, b in db.bots.items()]
    await m.answer(f"Jami {len(db.bots)} ta:\n" + "\n".join(lines), reply_markup=kb(rows))


@dp.message(Command("restartall"))
async def restart_all(m: Message) -> None:
    if m.from_user.id not in SUPER:
        return
    n = 0
    for k, b in db.bots.items():
        if b.get("enabled"):
            write_env(k)
            await sh("systemctl", "restart", unit(k))
            n += 1
    await m.answer(f"🔄 {n} ta bot qayta ishga tushirildi (yangi kod /opt/riki dan).")


@dp.message(Command("limit"))
async def set_limit(m: Message) -> None:
    if m.from_user.id not in SUPER:
        return
    p = (m.text or "").split()
    if len(p) != 3 or not p[1].isdigit() or not p[2].isdigit():
        return await m.answer(f"/limit USER_ID SON  (standart {MAX_PER_USER})")
    db.d["limits"][p[1]] = int(p[2])
    db.save()
    await m.answer(f"{p[1]} uchun limit: {p[2]}")


@dp.message(Command("url"))
async def show_url(m: Message) -> None:
    if m.from_user.id in SUPER:
        await m.answer(open(URL_FILE).read() if os.path.exists(URL_FILE) else "tunnel hali tayyor emas")


# ---------------- matn: token yoki kutilayotgan qiymat
@dp.message(F.text)
async def on_text(m: Message) -> None:
    uid, txt = m.from_user.id, (m.text or "").strip()
    if TOKEN_RE.match(txt):
        pend.pop(uid, None)
        return await create_bot(m, txt)
    if uid not in pend:
        return await m.answer("Bot tokenini yuboring yoki /start", reply_markup=MENU)
    act, bid = pend.pop(uid)
    if not can(uid, bid):
        return
    b = db.bots[bid]
    if act == "ton":
        if not TON_RE.match(txt):
            pend[uid] = (act, bid)
            return await m.answer("Noto'g'ri manzil. Qaytadan yuboring yoki /start")
        b["ton"] = txt
    elif act == "tck":
        b["tckey"] = txt[:100]
        try:
            await m.delete()
        except Exception:  # noqa: BLE001
            pass
    elif act == "adm":
        if not txt.isdigit():
            return await m.answer("Faqat raqam (Telegram ID).")
        b.setdefault("admins", [])
        if int(txt) not in b["admins"]:
            b["admins"].append(int(txt))
    elif act == "brand":
        b["brand"] = re.sub(r"[\r\n=]", " ", txt)[:32]
    db.save()
    write_env(bid)
    if b.get("enabled"):
        await sh("systemctl", "restart", unit(bid))
    await m.answer("✅ Saqlandi, bot qayta ishga tushdi.", reply_markup=kb([[("⚙️ Bot", f"b:{bid}")]]))


# ================================================================ main
async def main() -> None:
    if not MAKER_TOKEN:
        raise SystemExit("MAKER_TOKEN yo'q: /opt/riki-maker/.env")
    app = web.Application(client_max_size=20 * 1024 * 1024)
    app.router.add_route("*", "/t/{bid}/{tail:.*}", proxy)
    app.router.add_get("/", lambda r: web.Response(text="riki maker ok"))
    runner = web.AppRunner(app)
    await runner.setup()
    await web.TCPSite(runner, "127.0.0.1", PROXY_PORT).start()
    log.info("proksi :%s", PROXY_PORT)
    asyncio.create_task(tunnel_loop())
    bot = Bot(MAKER_TOKEN, default=__import__("aiogram.client.default", fromlist=["DefaultBotProperties"])
              .DefaultBotProperties(parse_mode="HTML"))
    # yoqilgan botlar ishlayotganini tekshirish
    for k, b in db.bots.items():
        if b.get("enabled") and await status(k) != "active":
            write_env(k)
            await sh("systemctl", "enable", "--now", unit(k))
    await dp.start_polling(bot)


if __name__ == "__main__":
    asyncio.run(main())
