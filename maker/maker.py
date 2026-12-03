"""RIKI Bot Factory (maker).

Foydalanuvchi ball (point) sotib oladi -> o'z bot tokenini yuboradi -> RIKI nusxasi alohida systemd servis bo'lib ishga tushadi.
  * 1 ball = 1 kun (har bir yoqilgan bot uchun kuniga 1 ball yechiladi; ball tugasa bot to'xtaydi)
  * kod umumiy: /opt/riki, har bot ma'lumoti: /opt/riki-bots/<id>/ (.env, riki_data.json, riki.db)
  * bitta cloudflared tunnel -> maker proksi -> /t/<id>/... -> 127.0.0.1:<bot porti>
  * superadmin paneli: /admin
"""
from __future__ import annotations

import asyncio
import json
import logging
import os
import re
import shutil
import socket
import time

import aiohttp
from aiohttp import web
from aiogram import Bot, Dispatcher, F
from aiogram.client.default import DefaultBotProperties
from aiogram.filters import Command, CommandStart
from aiogram.types import (CallbackQuery, FSInputFile, InlineKeyboardButton, InlineKeyboardMarkup,
                           LabeledPrice, Message, PreCheckoutQuery)


def load_env(path: str) -> None:
    if not os.path.exists(path):
        return
    for line in open(path, encoding="utf-8"):
        line = line.strip()
        if line and not line.startswith("#") and "=" in line:
            k, v = line.split("=", 1)
            os.environ.setdefault(k.strip(), v.strip().strip('"').strip("'"))


HERE = os.path.dirname(os.path.abspath(__file__))
load_env(os.path.join(HERE, ".env"))

MAKER_TOKEN = os.getenv("MAKER_TOKEN", "")
SUPER = {int(x) for x in os.getenv("SUPER_ADMINS", "").replace(" ", "").split(",") if x.isdigit()}
BASE = os.getenv("BOTS_DIR", "/opt/riki-bots")
CODE = os.getenv("CODE_DIR", "/opt/riki")
PROXY_PORT = int(os.getenv("PROXY_PORT", "8190"))
CF_METRICS = os.getenv("CF_METRICS", "127.0.0.1:45679")
PORT_START = int(os.getenv("PORT_START", "8201"))
RUN_USER = os.getenv("RUN_USER", "riki")
PUBLIC_URL = os.getenv("PUBLIC_URL", "").strip().rstrip("/")
FACTORY = os.getenv("FACTORY_NAME", "Gift Bot Factory")
COPY_KEYS = ["WEBAPP_URL", "TON_RATE", "STARS_RATE", "CUR_NAME", "TONCENTER_URL"]

DB_PATH = os.path.join(BASE, "bots.json")
URL_FILE = os.path.join(BASE, "api_url.txt")
BANNER = os.path.join(HERE, "banner.jpg")
TOKEN_RE = re.compile(r"^\d{6,12}:[A-Za-z0-9_-]{30,}$")
TON_RE = re.compile(r"^(EQ|UQ|kQ|0Q)[A-Za-z0-9_-]{46}$")
DAY = 86400

logging.basicConfig(level=logging.INFO, format="%(asctime)s %(levelname)s %(message)s")
log = logging.getLogger("maker")


def busy(port: int) -> bool:
    with socket.socket() as s:
        return s.connect_ex(("127.0.0.1", port)) == 0


# ================================================================ baza
DEF_CFG = {
    "packs": [[7, 50], [30, 150], [90, 400], [365, 1400]],   # [ball, Stars]
    "trial": 1,          # yangi foydalanuvchiga bepul ball (1 bot × 1 kun sinov)
    "min_create": 1,     # bot yaratish uchun kamida shuncha ball
    "max_bots": 3,       # bir foydalanuvchiga maks. bot
    "support": "",       # support username
    "text": {},          # {lang: maxsus bosh matn}
}


class DB:
    def __init__(self) -> None:
        os.makedirs(BASE, exist_ok=True)
        try:
            self.d = json.load(open(DB_PATH, encoding="utf-8"))
        except Exception:  # noqa: BLE001
            self.d = {}
        for k, v in {"bots": {}, "users": {}, "pays": [], "cfg": {}}.items():
            self.d.setdefault(k, v)
        for k, v in DEF_CFG.items():
            self.d["cfg"].setdefault(k, v)
        if not self.d["cfg"].get("trial_set"):   # admin o'zgartirmagan bo'lsa — sinov 1 ball
            self.d["cfg"]["trial"] = DEF_CFG["trial"]
        for b in self.bots.values():   # eski yozuvlar
            b.setdefault("paid_until", int(time.time()) + DAY)

    def save(self) -> None:
        tmp = DB_PATH + ".tmp"
        json.dump(self.d, open(tmp, "w", encoding="utf-8"), ensure_ascii=False, indent=1)
        os.replace(tmp, DB_PATH)
        os.chmod(DB_PATH, 0o600)

    @property
    def bots(self) -> dict:
        return self.d["bots"]

    @property
    def cfg(self) -> dict:
        return self.d["cfg"]

    def user(self, u) -> dict:
        """u — aiogram User yoki int."""
        uid = str(u if isinstance(u, int) else u.id)
        x = self.d["users"].get(uid)
        if x is None:
            x = self.d["users"][uid] = {"points": int(self.cfg["trial"]), "joined": int(time.time()), "lang": ""}
        if not isinstance(u, int):
            x["uname"] = u.username or ""
            x["name"] = (u.full_name or "")[:40]
            if not x.get("lang"):
                lc = (u.language_code or "en")[:2]
                x["lang"] = lc if lc in ("uz", "ru") else "en"
        return x

    def free_port(self) -> int:
        used = {b["port"] for b in self.bots.values()}
        p = PORT_START
        while p in used or busy(p):
            p += 1
        return p

    def of(self, uid: int) -> list[tuple[str, dict]]:
        return [(k, b) for k, b in self.bots.items() if b["owner"] == uid]


db = DB()
pend: dict[int, tuple[str, str]] = {}   # uid -> (amal, arg)

# ================================================================ matnlar
T = {
    "en": {
        "intro": "Your own independent copy of the gift games bot, under your bot's name:\n"
                 "• Every game: Rocket, PvP, TvT, Play Hub, cases\n• Your own database and TON wallet\n"
                 "• You are the developer, the admin panel is yours\n\nSubscription in points: 1 point = 1 day.",
        "buy": "🛒 Buy a bot", "my": "🤖 My bots", "pts": "💎 My points", "how": "❓ How it works?", "lang": "🌐 Language",
        "back": "⬅️ Back", "pick_lang": "Choose a language:",
        "howtxt": "<b>How it works</b>\n\n1. Buy points (1 point = 1 day of one bot).\n2. Press «Buy a bot».\n"
                  "3. Open @BotFather → /newbot → choose a name and username.\n4. Copy the token and send it here.\n"
                  "5. Your bot starts in ~10 seconds. Open it and send /admin — the admin panel is yours.\n"
                  "6. Add your TON wallet in «My bots» so deposits go to you.\n\n"
                  "Every running bot uses 1 point per day. When points run out the bot is paused; top up and press ▶️.",
        "need_pts": "You need at least {n} point(s) to create a bot. You have {p}.",
        "token_steps": "<b>Create your bot</b>\n\n1. Open @BotFather\n2. Send /newbot\n3. Choose a name and a username ending in «bot»\n"
                       "4. BotFather gives you a <b>token</b> like <code>123456:ABC-DEF…</code>\n5. Send that token here 👇",
        "limit": "Bot limit reached ({n}).", "bad_token": "❌ Invalid or revoked token.",
        "dup": "This bot is already connected.", "no_bots": "You have no bots yet.",
        "created": "{ok} @{u} — {st}\n\nOpen your bot and press /start. Admin panel: /admin in your bot.\nAdd your TON wallet so deposits go to you 👇",
        "settings": "⚙️ Settings", "your_bots": "Your bots:",
        "pts_txt": "💎 Points: <b>{p}</b>\nRunning bots: {n}\nEnough for: <b>{d}</b> day(s)\n\nBuy points:",
        "pack": "{p} points — {s} ⭐", "paid": "✅ +{p} points. Balance: {b}",
        "stopped_nopts": "⏸ @{u} was paused: points ran out. Top up in «My points» and press ▶️.",
        "xfer": "🔁 Send points", "xfer_ask": "Send: <code>ID AMOUNT</code>\nExample: <code>7691140042 5</code>", "xfer_ok": "✅ Sent {n} points to {to}. Your balance: {b}", "xfer_bad": "❌ Wrong ID or not enough points.", "xfer_in": "💎 +{n} points from {fr}",
        "send_token": "Send the bot token or press /start", "no_access": "No access",
        "saved": "✅ Saved, bot restarted.", "cancel": "Cancel: /start", "banned": "Access blocked.",
    },
    "uz": {
        "intro": "Sovg'a o'yinlari botining o'zingizga tegishli mustaqil nusxasi, sizning bot nomingiz bilan:\n"
                 "• Barcha o'yinlar: Rocket, PvP, TvT, Play Hub, qutilar\n• O'z bazangiz va TON hamyoningiz\n"
                 "• Dasturchi — siz, admin panel sizniki\n\nObuna ballarda: 1 ball = 1 kun.",
        "buy": "🛒 Bot sotib olish", "my": "🤖 Botlarim", "pts": "💎 Ballarim", "how": "❓ Qanday ishlaydi?", "lang": "🌐 Til",
        "back": "⬅️ Ortga", "pick_lang": "Tilni tanlang:",
        "howtxt": "<b>Qanday ishlaydi</b>\n\n1. Ball sotib oling (1 ball = bitta botning 1 kuni).\n2. «Bot sotib olish» ni bosing.\n"
                  "3. @BotFather → /newbot → nom va username tanlang.\n4. Tokenni nusxalab shu yerga yuboring.\n"
                  "5. Botingiz ~10 soniyada ishga tushadi. Unda /admin yozing — admin panel sizniki.\n"
                  "6. «Botlarim» da TON hamyoningizni qo'shing — depozitlar sizga tushadi.\n\n"
                  "Har bir yoqilgan bot kuniga 1 ball sarflaydi. Ball tugasa bot to'xtaydi; to'ldirib ▶️ ni bosing.",
        "need_pts": "Bot yaratish uchun kamida {n} ball kerak. Sizda {p} ball bor.",
        "token_steps": "<b>Botingizni yarating</b>\n\n1. @BotFather ga kiring\n2. /newbot yuboring\n3. Nom va «bot» bilan tugaydigan username tanlang\n"
                       "4. BotFather <b>token</b> beradi: <code>123456:ABC-DEF…</code>\n5. Shu tokenni bu yerga yuboring 👇",
        "limit": "Bot limiti tugadi ({n}).", "bad_token": "❌ Token noto'g'ri yoki bekor qilingan.",
        "dup": "Bu bot allaqachon ulangan.", "no_bots": "Sizda hali bot yo'q.",
        "created": "{ok} @{u} — {st}\n\nBotingizni oching va /start bosing. Admin panel: botingizda /admin.\nDepozitlar sizga tushishi uchun TON hamyon qo'shing 👇",
        "settings": "⚙️ Sozlash", "your_bots": "Botlaringiz:",
        "pts_txt": "💎 Ballar: <b>{p}</b>\nYoqilgan botlar: {n}\nYetadi: <b>{d}</b> kun\n\nBall sotib olish:",
        "pack": "{p} ball — {s} ⭐", "paid": "✅ +{p} ball. Balans: {b}",
        "stopped_nopts": "⏸ @{u} to'xtatildi: ball tugadi. «Ballarim» da to'ldiring va ▶️ ni bosing.",
        "xfer": "🔁 Ball o'tkazish", "xfer_ask": "Yuboring: <code>ID SON</code>\nMasalan: <code>7691140042 5</code>", "xfer_ok": "✅ {to} ga {n} ball o'tkazildi. Balansingiz: {b}", "xfer_bad": "❌ ID noto'g'ri yoki ball yetarli emas.", "xfer_in": "💎 +{n} points from {fr}",
        "send_token": "Bot tokenini yuboring yoki /start", "no_access": "Ruxsat yo'q",
        "saved": "✅ Saqlandi, bot qayta ishga tushdi.", "cancel": "Bekor qilish: /start", "banned": "Kirish bloklangan.",
    },
    "ru": {
        "intro": "Ваша собственная независимая копия бота подарочных игр под именем вашего бота:\n"
                 "• Все игры: Rocket, PvP, TvT, Play Hub, кейсы\n• Своя база данных и TON-кошелёк\n"
                 "• Разработчик — вы, админ-панель ваша\n\nПодписка в баллах: 1 балл = 1 день.",
        "buy": "🛒 Купить бота", "my": "🤖 Мои боты", "pts": "💎 Мои баллы", "how": "❓ Как это работает?", "lang": "🌐 Язык",
        "back": "⬅️ Назад", "pick_lang": "Выберите язык:",
        "howtxt": "<b>Как это работает</b>\n\n1. Купите баллы (1 балл = 1 день одного бота).\n2. Нажмите «Купить бота».\n"
                  "3. Откройте @BotFather → /newbot → выберите имя и username.\n4. Скопируйте токен и отправьте сюда.\n"
                  "5. Бот запустится за ~10 секунд. Напишите в нём /admin — админ-панель ваша.\n"
                  "6. Добавьте TON-кошелёк в «Мои боты», чтобы депозиты шли вам.\n\n"
                  "Каждый запущенный бот тратит 1 балл в день. Когда баллы кончаются, бот ставится на паузу; пополните и нажмите ▶️.",
        "need_pts": "Для создания бота нужно минимум {n} балл(ов). У вас {p}.",
        "token_steps": "<b>Создайте бота</b>\n\n1. Откройте @BotFather\n2. Отправьте /newbot\n3. Выберите имя и username, оканчивающийся на «bot»\n"
                       "4. BotFather выдаст <b>токен</b> вида <code>123456:ABC-DEF…</code>\n5. Отправьте этот токен сюда 👇",
        "limit": "Лимит ботов исчерпан ({n}).", "bad_token": "❌ Неверный или отозванный токен.",
        "dup": "Этот бот уже подключён.", "no_bots": "У вас пока нет ботов.",
        "created": "{ok} @{u} — {st}\n\nОткройте бота и нажмите /start. Админ-панель: /admin в вашем боте.\nДобавьте TON-кошелёк, чтобы депозиты шли вам 👇",
        "settings": "⚙️ Настройки", "your_bots": "Ваши боты:",
        "pts_txt": "💎 Баллы: <b>{p}</b>\nЗапущено ботов: {n}\nХватит на: <b>{d}</b> дн.\n\nКупить баллы:",
        "pack": "{p} баллов — {s} ⭐", "paid": "✅ +{p} баллов. Баланс: {b}",
        "stopped_nopts": "⏸ @{u} приостановлен: закончились баллы. Пополните в «Мои баллы» и нажмите ▶️.",
        "xfer": "🔁 Перевести баллы", "xfer_ask": "Отправьте: <code>ID КОЛ-ВО</code>\nПример: <code>7691140042 5</code>", "xfer_ok": "✅ {to} получил {n} баллов. Ваш баланс: {b}", "xfer_bad": "❌ Неверный ID или недостаточно баллов.", "xfer_in": "💎 +{n} points from {fr}",
        "send_token": "Отправьте токен бота или /start", "no_access": "Нет доступа",
        "saved": "✅ Сохранено, бот перезапущен.", "cancel": "Отмена: /start", "banned": "Доступ заблокирован.",
    },
}


def tr(uid: int, key: str, **kw) -> str:
    lang = db.user(uid).get("lang") or "en"
    if key == "intro" and db.cfg["text"].get(lang):
        return db.cfg["text"][lang]
    s = T.get(lang, T["en"]).get(key) or T["en"][key]
    return s.format(**kw) if kw else s


def kb(rows) -> InlineKeyboardMarkup:
    return InlineKeyboardMarkup(inline_keyboard=[[InlineKeyboardButton(text=t, callback_data=c) for t, c in r] for r in rows])


def ukb(uid: int, rows) -> InlineKeyboardMarkup:
    return kb([[(tr(uid, t) if t in T["en"] else t, c) for t, c in r] for r in rows])


def is_super(uid: int) -> bool:
    return uid in SUPER


def can(uid: int, bid: str) -> bool:
    b = db.bots.get(bid)
    return bool(b) and (b["owner"] == uid or is_super(uid))


def ago(ts: int) -> str:
    return time.strftime("%Y-%m-%d %H:%M", time.gmtime(ts + 5 * 3600))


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
    lines = [f"{k}={m[k]}" for k in COPY_KEYS if k in m]
    lines += [
        f"BOT_TOKEN={b['token']}",
        f"ADMIN_IDS={','.join(str(x) for x in [b['owner'], *b.get('admins', [])])}",
        f"BRAND={b.get('brand') or ''}",   # bo'sh — bot o'z nomini ishlatadi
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


async def bot_on(bid: str) -> str:
    write_env(bid)
    await sh("systemctl", "enable", unit(bid))
    await sh("systemctl", "restart", unit(bid))
    db.bots[bid]["enabled"] = True
    db.save()
    await asyncio.sleep(3)
    return await status(bid)


async def bot_off(bid: str) -> None:
    await sh("systemctl", "disable", "--now", unit(bid))
    db.bots[bid]["enabled"] = False
    db.save()


def charge_start(bid: str) -> bool:
    """Bot yoqilayotganda: muddati o'tgan bo'lsa 1 ball yechadi. False — ball yetmaydi."""
    b = db.bots[bid]
    now = int(time.time())
    if is_super(b["owner"]) or b.get("paid_until", 0) > now:
        return True
    u = db.user(b["owner"])
    if u["points"] < 1:
        return False
    u["points"] -= 1
    b["paid_until"] = now + DAY
    db.save()
    return True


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
        s = _sess["s"] = aiohttp.ClientSession(timeout=aiohttp.ClientTimeout(total=60))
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


async def billing_loop(bot: Bot) -> None:
    """Har 5 daqiqada: muddati tugagan yoqilgan botlar uchun 1 ball yechadi, ball yo'q bo'lsa to'xtatadi."""
    while True:
        try:
            now = int(time.time())
            for bid, b in list(db.bots.items()):
                if not b.get("enabled") or is_super(b["owner"]):
                    continue
                while b.get("paid_until", 0) <= now:
                    u = db.user(b["owner"])
                    if u["points"] >= 1:
                        u["points"] -= 1
                        b["paid_until"] = max(b.get("paid_until", 0), now - DAY) + DAY
                    else:
                        await bot_off(bid)
                        try:
                            await bot.send_message(b["owner"], tr(b["owner"], "stopped_nopts", u=b["uname"]),
                                                   reply_markup=ukb(b["owner"], [[("pts", "pts")]]))
                        except Exception:  # noqa: BLE001
                            pass
                        break
                db.save()
        except Exception as e:  # noqa: BLE001
            log.warning("billing: %s", e)
        await asyncio.sleep(300)


# ================================================================ foydalanuvchi qismi
dp = Dispatcher()


def home_kb(uid: int) -> InlineKeyboardMarkup:
    return ukb(uid, [[("buy", "buy")], [("my", "my"), ("pts", "pts")], [("how", "how"), ("lang", "lang")]])


async def send_home(bot: Bot, uid: int) -> None:
    cap = f"<b>{FACTORY}</b>\n━━━━━━━━━━━━\n\n" + tr(uid, "intro")
    fid = db.cfg.get("banner_id")
    try:
        if fid:
            await bot.send_photo(uid, fid, caption=cap, reply_markup=home_kb(uid))
            return
        if os.path.exists(BANNER):
            m = await bot.send_photo(uid, FSInputFile(BANNER), caption=cap, reply_markup=home_kb(uid))
            db.cfg["banner_id"] = m.photo[-1].file_id
            db.save()
            return
    except Exception as e:  # noqa: BLE001
        log.warning("banner: %s", e)
    await bot.send_message(uid, cap, reply_markup=home_kb(uid))


def banned(uid: int) -> bool:
    return bool(db.user(uid).get("ban")) and not is_super(uid)


@dp.message(CommandStart())
async def start(m: Message) -> None:
    db.user(m.from_user)
    db.save()
    pend.pop(m.from_user.id, None)
    if banned(m.from_user.id):
        return await m.answer(tr(m.from_user.id, "banned"))
    await send_home(m.bot, m.from_user.id)


@dp.callback_query(F.data == "home")
async def cb_home(c: CallbackQuery) -> None:
    pend.pop(c.from_user.id, None)
    await send_home(c.bot, c.from_user.id)
    await c.answer()


@dp.callback_query(F.data == "how")
async def cb_how(c: CallbackQuery) -> None:
    uid = c.from_user.id
    sup = db.cfg.get("support")
    await c.message.answer(tr(uid, "howtxt") + (f"\n\nSupport: @{sup}" if sup else ""),
                           reply_markup=ukb(uid, [[("buy", "buy")], [("back", "home")]]))
    await c.answer()


@dp.callback_query(F.data == "lang")
async def cb_lang(c: CallbackQuery) -> None:
    await c.message.answer(tr(c.from_user.id, "pick_lang"),
                           reply_markup=kb([[("🇺🇿 O'zbek", "lg:uz"), ("🇷🇺 Русский", "lg:ru"), ("🇬🇧 English", "lg:en")]]))
    await c.answer()


@dp.callback_query(F.data.startswith("lg:"))
async def cb_lg(c: CallbackQuery) -> None:
    db.user(c.from_user)["lang"] = c.data[3:]
    db.save()
    await send_home(c.bot, c.from_user.id)
    await c.answer()


@dp.callback_query(F.data == "buy")
async def cb_buy(c: CallbackQuery) -> None:
    uid = c.from_user.id
    u = db.user(c.from_user)
    if banned(uid):
        return await c.answer(tr(uid, "banned"), show_alert=True)
    if not is_super(uid):
        lim = int(u.get("max_bots", db.cfg["max_bots"]))
        if len(db.of(uid)) >= lim:
            return await c.answer(tr(uid, "limit", n=lim), show_alert=True)
        if u["points"] < int(db.cfg["min_create"]):
            await c.message.answer(tr(uid, "need_pts", n=db.cfg["min_create"], p=u["points"]),
                                   reply_markup=ukb(uid, [[("pts", "pts")], [("back", "home")]]))
            return await c.answer()
    pend[uid] = ("token", "")
    await c.message.answer(tr(uid, "token_steps") + "\n\n" + tr(uid, "cancel"),
                           reply_markup=InlineKeyboardMarkup(inline_keyboard=[
                               [InlineKeyboardButton(text="🤖 @BotFather", url="https://t.me/BotFather")],
                               [InlineKeyboardButton(text=tr(uid, "back"), callback_data="home")]]))
    await c.answer()


@dp.callback_query(F.data == "pts")
async def cb_pts(c: CallbackQuery) -> None:
    uid = c.from_user.id
    u = db.user(c.from_user)
    n = sum(1 for _, b in db.of(uid) if b.get("enabled"))
    days = u["points"] // n if n else u["points"]
    rows = [[(tr(uid, "pack", p=p, s=s), f"pk:{i}")] for i, (p, s) in enumerate(db.cfg["packs"])]
    await c.message.answer(tr(uid, "pts_txt", p=u["points"], n=n, d=days), reply_markup=ukb(uid, rows + [[("xfer", "xfer")], [("back", "home")]]))
    await c.answer()


@dp.callback_query(F.data == "xfer")
async def cb_xfer(c: CallbackQuery) -> None:
    pend[c.from_user.id] = ("xfer", "")
    await c.message.answer(tr(c.from_user.id, "xfer_ask") + "\n" + tr(c.from_user.id, "cancel"))
    await c.answer()


@dp.callback_query(F.data.startswith("pk:"))
async def cb_pack(c: CallbackQuery) -> None:
    i = int(c.data[3:])
    packs = db.cfg["packs"]
    if i >= len(packs):
        return await c.answer()
    p, s = packs[i]
    await c.message.answer_invoice(title=f"{p} points", description=f"{FACTORY}: {p} points (1 point = 1 day)",
                                   payload=f"pts:{p}:{s}", currency="XTR", prices=[LabeledPrice(label=f"{p} points", amount=int(s))])
    await c.answer()


@dp.pre_checkout_query()
async def pre_checkout(q: PreCheckoutQuery) -> None:
    await q.answer(ok=q.invoice_payload.startswith("pts:"))


@dp.message(F.successful_payment)
async def paid(m: Message) -> None:
    sp = m.successful_payment
    _, p, s = sp.invoice_payload.split(":")
    u = db.user(m.from_user)
    u["points"] += int(p)
    u["spent"] = u.get("spent", 0) + int(s)
    db.d["pays"].append({"uid": m.from_user.id, "p": int(p), "s": int(s), "t": int(time.time()),
                         "ch": sp.telegram_payment_charge_id})
    db.d["pays"] = db.d["pays"][-2000:]
    db.save()
    await m.answer(tr(m.from_user.id, "paid", p=p, b=u["points"]), reply_markup=ukb(m.from_user.id, [[("buy", "buy")], [("back", "home")]]))
    for a in SUPER:
        try:
            await m.bot.send_message(a, f"💰 {m.from_user.full_name} (<code>{m.from_user.id}</code>) {p} ball sotib oldi — {s} ⭐")
        except Exception:  # noqa: BLE001
            pass


async def bot_card(bid: str, viewer: int) -> tuple[str, InlineKeyboardMarkup]:
    b = db.bots[bid]
    st = await status(bid)
    icon = {"active": "🟢", "activating": "🟡"}.get(st, "🔴")
    left = max(0, b.get("paid_until", 0) - int(time.time()))
    txt = (f"{icon} <b>@{b['uname']}</b> · {st}\n"
           f"⏳ {left // 3600} h · 💎 {db.user(b['owner'])['points']}\n"
           f"TON: <code>{b.get('ton') or '—'}</code>\n"
           f"Admin: {', '.join(str(x) for x in [b['owner'], *b.get('admins', [])])}")
    if is_super(viewer):
        u = db.user(b["owner"])
        txt += (f"\n\n👤 Egasi: <a href='tg://user?id={b['owner']}'>{u.get('name') or b['owner']}</a> "
                f"@{u.get('uname') or '—'} · <code>{b['owner']}</code>\nYaratilgan: {ago(b['created'])} · port {b['port']}")
    rows = [
        [("▶️", f"on:{bid}"), ("⏸", f"off:{bid}"), ("🔄", f"rs:{bid}")],
        [("💎 TON", f"ton:{bid}"), ("🔑 Toncenter", f"tck:{bid}")],
        [("👤 +Admin", f"adm:{bid}"), ("🏷 Name", f"brand:{bid}")],
        [("📜 Log", f"log:{bid}"), ("🗑", f"del:{bid}")],
    ]
    if is_super(viewer):
        rows.append([("👤 Egasi", f"au:{b['owner']}"), ("⬅️ Botlar", "ab:0")])
    else:
        rows.append([(tr(viewer, "back"), "my")])
    return txt, kb(rows)


@dp.callback_query(F.data == "my")
@dp.message(Command("mybots"))
async def my(ev) -> None:
    uid = ev.from_user.id
    msg = ev.message if isinstance(ev, CallbackQuery) else ev
    lst = db.of(uid)
    if not lst:
        await msg.answer(tr(uid, "no_bots"), reply_markup=ukb(uid, [[("buy", "buy")], [("back", "home")]]))
    else:
        rows = [[(f"{'🟢' if await status(k) == 'active' else '🔴'} @{b['uname']}", f"b:{k}")] for k, b in lst]
        await msg.answer(tr(uid, "your_bots"), reply_markup=ukb(uid, rows + [[("buy", "buy")], [("back", "home")]]))
    if isinstance(ev, CallbackQuery):
        await ev.answer()


@dp.callback_query(F.data.startswith("b:"))
async def cb_bot(c: CallbackQuery) -> None:
    bid = c.data[2:]
    if not can(c.from_user.id, bid):
        return await c.answer(tr(c.from_user.id, "no_access"), show_alert=True)
    txt, k = await bot_card(bid, c.from_user.id)
    await c.message.answer(txt, reply_markup=k)
    await c.answer()


@dp.callback_query(F.data.regexp(r"^(on|off|rs|log|del|delok|ton|tck|adm|brand):"))
async def cb_act(c: CallbackQuery) -> None:
    act, bid = c.data.split(":", 1)
    uid = c.from_user.id
    if not can(uid, bid):
        return await c.answer(tr(uid, "no_access"), show_alert=True)
    b = db.bots[bid]
    if act in ("on", "rs"):
        if not is_super(uid) and banned(b["owner"]):
            return await c.answer(tr(uid, "banned"), show_alert=True)
        if not charge_start(bid):
            await c.message.answer(tr(uid, "need_pts", n=1, p=db.user(b["owner"])["points"]),
                                   reply_markup=ukb(uid, [[("pts", "pts")]]))
            return await c.answer()
        await c.answer("…")
        st = await bot_on(bid)
        await c.message.answer(f"@{b['uname']}: {st}")
        return
    if act == "off":
        await bot_off(bid)
        await c.message.answer(f"⏸ @{b['uname']}")
    elif act == "log":
        _, out = await sh("journalctl", "-u", unit(bid), "-n", "25", "--no-pager", "-o", "cat")
        out = out.replace(b["token"], "***")[-3500:]
        await c.message.answer(f"<pre>{out.replace('&', '&amp;').replace('<', '&lt;') or '(empty)'}</pre>")
    elif act == "del":
        await c.message.answer(f"🗑 @{b['uname']}?", reply_markup=kb([[("✅ Yes / Ha", f"delok:{bid}"), ("❌", f"b:{bid}")]]))
    elif act == "delok":
        await sh("systemctl", "disable", "--now", unit(bid))
        d = os.path.join(BASE, bid)
        if os.path.isdir(d):
            os.makedirs(os.path.join(BASE, "_deleted"), exist_ok=True)
            shutil.move(d, os.path.join(BASE, "_deleted", f"{bid}-{int(time.time())}"))
        db.bots.pop(bid, None)
        db.save()
        await c.message.answer("🗑 ✅", reply_markup=home_kb(uid))
    else:
        pend[uid] = (act, bid)
        ask = {"ton": "TON wallet (EQ…/UQ…):", "tck": "toncenter.com API key (@tonapibot):",
               "adm": "Telegram ID:", "brand": "Name (≤32):"}[act]
        await c.message.answer(ask + "\n" + tr(uid, "cancel"))
    await c.answer()


async def create_bot(m: Message, token: str) -> None:
    uid = m.from_user.id
    u = db.user(m.from_user)
    try:
        await m.delete()   # token chatda qolmasin
    except Exception:  # noqa: BLE001
        pass
    if not is_super(uid):
        lim = int(u.get("max_bots", db.cfg["max_bots"]))
        if len(db.of(uid)) >= lim:
            return await m.answer(tr(uid, "limit", n=lim))
        if u["points"] < max(1, int(db.cfg["min_create"])):
            return await m.answer(tr(uid, "need_pts", n=max(1, int(db.cfg["min_create"])), p=u["points"]),
                                  reply_markup=ukb(uid, [[("pts", "pts")]]))
    try:
        tb = Bot(token)
        me = await tb.get_me()
        await tb.session.close()
    except Exception:  # noqa: BLE001
        return await m.answer(tr(uid, "bad_token"))
    bid = str(me.id)
    if bid in db.bots or token == MAKER_TOKEN:
        return await m.answer(tr(uid, "dup"))
    db.bots[bid] = {"token": token, "owner": uid, "uname": me.username, "port": db.free_port(),
                    "created": int(time.time()), "enabled": True, "admins": [], "paid_until": 0}
    charge_start(bid)
    db.save()
    st = await bot_on(bid)
    await m.answer(tr(uid, "created", ok="✅" if st == "active" else "⚠️", u=me.username, st=st),
                   reply_markup=ukb(uid, [[("settings", f"b:{bid}")]]))
    for a in SUPER:
        if a != uid:
            try:
                await m.bot.send_message(a, f"🆕 @{me.username} — {m.from_user.full_name} (<code>{uid}</code>)")
            except Exception:  # noqa: BLE001
                pass


# ================================================================ superadmin paneli
ADM = kb([
    [("📊 Statistika", "a:stat"), ("💳 Sotuvlar", "a:pays")],
    [("🤖 Barcha botlar", "ab:0"), ("👥 Foydalanuvchilar", "aus:0")],
    [("🔎 Qidirish", "a:find"), ("💎 Ball berish", "a:give")],
    [("💰 Narxlar", "a:packs"), ("⚙️ Sozlamalar", "a:cfg")],
    [("🖼 Banner", "a:banner"), ("📝 Bosh matn", "a:text")],
    [("📢 Hammaga xabar", "a:bc"), ("🔄 Hammasini restart", "a:rsall")],
])


@dp.message(Command("admin"))
async def admin(m: Message) -> None:
    if is_super(m.from_user.id):
        pend.pop(m.from_user.id, None)
        await m.answer(f"<b>{FACTORY} — admin panel</b>", reply_markup=ADM)


def cfg_kb() -> tuple[str, InlineKeyboardMarkup]:
    c = db.cfg
    txt = (f"<b>⚙️ Sozlamalar</b>\n\nBepul ball (yangi foydalanuvchiga): <b>{c['trial']}</b>\n"
           f"Bot yaratish uchun min. ball: <b>{c['min_create']}</b>\nBir kishiga maks. bot: <b>{c['max_bots']}</b>\n"
           f"Support: @{c.get('support') or '—'}")
    return txt, kb([[("🎁 Bepul ball", "ac:trial"), ("🔐 Min. ball", "ac:min_create")],
                    [("🤖 Maks. bot", "ac:max_bots"), ("💬 Support", "ac:support")],
                    [("⬅️ Panel", "a:home")]])


async def user_card(uid: int) -> tuple[str, InlineKeyboardMarkup]:
    u = db.user(uid)
    bots = db.of(uid)
    lines = []
    for k, b in bots:
        lines.append(f"{'🟢' if await status(k) == 'active' else '🔴'} @{b['uname']}")
    txt = (f"👤 <a href='tg://user?id={uid}'>{u.get('name') or uid}</a> @{u.get('uname') or '—'}\n"
           f"ID: <code>{uid}</code> · til: {u.get('lang')}\nQo'shilgan: {ago(u['joined'])}\n"
           f"💎 Ball: <b>{u['points']}</b> · to'lagan: {u.get('spent', 0)} ⭐\n"
           f"Bot limiti: {u.get('max_bots', db.cfg['max_bots'])}\n"
           f"{'🚫 BLOKLANGAN' if u.get('ban') else ''}\n\nBotlari ({len(bots)}):\n" + ("\n".join(lines) or "—"))
    rows = [[(f"@{b['uname']}", f"b:{k}")] for k, b in bots]
    rows += [[("➕/➖ Ball", f"ag:{uid}"), ("🤖 Limit", f"al:{uid}")],
             [("✅ Blokdan chiqarish" if u.get("ban") else "🚫 Bloklash", f"aban:{uid}")],
             [("⬅️ Foydalanuvchilar", "aus:0")]]
    return txt, kb(rows)


def pager(prefix: str, pg: int, total: int) -> list:
    nav = []
    if pg > 0:
        nav.append(("◀️", f"{prefix}{pg - 1}"))
    if (pg + 1) * 10 < total:
        nav.append(("▶️", f"{prefix}{pg + 1}"))
    return [nav] if nav else []


@dp.callback_query(F.data.regexp(r"^(a:|ab:|aus:|au:|ag:|al:|aban:|ac:|apk$)"))
async def cb_admin(c: CallbackQuery) -> None:
    uid = c.from_user.id
    if not is_super(uid):
        return await c.answer("—")
    d = c.data
    ans = c.message.answer
    back = [[("⬅️ Panel", "a:home")]]
    if d == "a:home":
        await ans(f"<b>{FACTORY} — admin panel</b>", reply_markup=ADM)
    elif d == "a:stat":
        now = int(time.time())
        users = db.d["users"]
        act = 0
        for k in db.bots:
            act += await status(k) == "active"
        pays = db.d["pays"]
        s_all = sum(p["s"] for p in pays)
        s_30 = sum(p["s"] for p in pays if p["t"] > now - 30 * DAY)
        s_1 = sum(p["s"] for p in pays if p["t"] > now - DAY)
        await ans(f"<b>📊 Statistika</b>\n\n👥 Foydalanuvchilar: <b>{len(users)}</b> "
                  f"(bugun +{sum(1 for u in users.values() if u['joined'] > now - DAY)})\n"
                  f"🤖 Botlar: <b>{len(db.bots)}</b> · ishlayapti: <b>{act}</b>\n"
                  f"💎 Foydalanuvchilardagi ballar: {sum(u['points'] for u in users.values())}\n\n"
                  f"💰 Daromad: bugun {s_1} ⭐ · 30 kun {s_30} ⭐ · jami <b>{s_all}</b> ⭐ ({len(pays)} to'lov)",
                  reply_markup=kb(back))
    elif d == "a:pays":
        pays = db.d["pays"][-20:][::-1]
        lines = [f"{ago(p['t'])} · <code>{p['uid']}</code> @{db.user(p['uid']).get('uname') or '—'} · {p['p']} ball · {p['s']} ⭐" for p in pays]
        await ans("<b>💳 Oxirgi sotuvlar</b>\n\n" + ("\n".join(lines) or "Hali yo'q"), reply_markup=kb(back))
    elif d.startswith("ab:"):
        pg = int(d[3:])
        items = sorted(db.bots.items(), key=lambda kv: -kv[1]["created"])
        rows = []
        for k, b in items[pg * 10:(pg + 1) * 10]:
            st = await status(k)
            rows.append([(f"{'🟢' if st == 'active' else '🔴'} @{b['uname']} · {db.user(b['owner']).get('uname') or b['owner']}", f"b:{k}")])
        await ans(f"<b>🤖 Botlar</b> ({len(items)}) · sahifa {pg + 1}", reply_markup=kb(rows + pager("ab:", pg, len(items)) + back))
    elif d.startswith("aus:"):
        pg = int(d[4:])
        items = sorted(db.d["users"].items(), key=lambda kv: -kv[1]["joined"])
        rows = [[(f"{'🚫 ' if u.get('ban') else ''}{u.get('name') or k} @{u.get('uname') or '—'} · 💎{u['points']} · 🤖{len(db.of(int(k)))}", f"au:{k}")]
                for k, u in items[pg * 10:(pg + 1) * 10]]
        await ans(f"<b>👥 Foydalanuvchilar</b> ({len(items)}) · sahifa {pg + 1}", reply_markup=kb(rows + pager("aus:", pg, len(items)) + back))
    elif d.startswith("au:"):
        txt, k = await user_card(int(d[3:]))
        await ans(txt, reply_markup=k)
    elif d.startswith("aban:"):
        t = int(d[5:])
        u = db.user(t)
        u["ban"] = not u.get("ban")
        if u["ban"]:
            for k, b in db.of(t):
                if b.get("enabled"):
                    await bot_off(k)
        db.save()
        txt, k = await user_card(t)
        await ans(txt, reply_markup=k)
    elif d.startswith("ag:"):
        pend[uid] = ("give", d[3:])
        await ans("Ball soni (masalan <code>30</code>, ayirish uchun <code>-10</code>):")
    elif d.startswith("al:"):
        pend[uid] = ("ulimit", d[3:])
        await ans("Shu foydalanuvchi uchun bot limiti (son):")
    elif d == "a:give":
        pend[uid] = ("give2", "")
        await ans("<code>ID BALL</code> yuboring, masalan <code>7691140042 30</code>")
    elif d == "a:find":
        pend[uid] = ("find", "")
        await ans("Foydalanuvchi ID, @username yoki bot @username / bot ID yuboring:")
    elif d == "a:packs":
        pk = "\n".join(f"{p} ball — {s} ⭐" for p, s in db.cfg["packs"])
        await ans(f"<b>💰 Narxlar (Telegram Stars)</b>\n\n{pk}", reply_markup=kb([[("✏️ Tahrirlash", "apk")]] + back))
    elif d == "apk":
        pend[uid] = ("packs", "")
        await ans("Har qatorda <code>BALL STARS</code>:\n<code>7 50\n30 150\n90 400\n365 1400</code>")
    elif d == "a:cfg":
        txt, k = cfg_kb()
        await ans(txt, reply_markup=k)
    elif d.startswith("ac:"):
        pend[uid] = ("cfg", d[3:])
        await ans({"trial": "Yangi foydalanuvchiga beriladigan bepul ball (0 = yo'q):",
                   "min_create": "Bot yaratish uchun minimal ball:",
                   "max_bots": "Bir foydalanuvchiga maksimal bot soni:",
                   "support": "Support username (o'chirish uchun -):"}[d[3:]])
    elif d == "a:banner":
        pend[uid] = ("banner", "")
        await ans("Yangi banner rasmini yuboring (16:9). Standartga qaytarish: <code>reset</code>")
    elif d == "a:text":
        pend[uid] = ("text", "")
        await ans("Birinchi qatorda til (<code>uz</code>/<code>ru</code>/<code>en</code>), keyingi qatorlarda matn.\n"
                  "Standartga qaytarish: <code>uz reset</code>")
    elif d == "a:bc":
        pend[uid] = ("bc", "")
        await ans("Hammaga yuboriladigan xabarni yuboring (matn, rasm, video):")
    elif d == "a:rsall":
        n = 0
        for k, b in db.bots.items():
            if b.get("enabled"):
                write_env(k)
                await sh("systemctl", "restart", unit(k))
                n += 1
        await ans(f"🔄 {n} ta bot qayta ishga tushirildi (kod: {CODE}).")
    await c.answer()


async def admin_input(m: Message, act: str, arg: str) -> bool:
    """Superadmin kutilayotgan qiymatni yubordi. False — noto'g'ri qiymat."""
    txt = (m.text or m.caption or "").strip()
    if act in ("give", "give2"):
        if act == "give2":
            p = txt.split()
            if len(p) != 2:
                return False
            arg, txt = p
        try:
            n, t = int(txt), int(arg)
        except ValueError:
            return False
        u = db.user(t)
        u["points"] = max(0, u["points"] + n)
        db.save()
        await m.answer(f"✅ {t}: {n:+} ball → {u['points']}")
        if n > 0:
            try:
                await m.bot.send_message(t, tr(t, "paid", p=n, b=u["points"]))
            except Exception:  # noqa: BLE001
                pass
        t2, k = await user_card(t)
        await m.answer(t2, reply_markup=k)
    elif act == "ulimit":
        if not txt.isdigit():
            return False
        db.user(int(arg))["max_bots"] = int(txt)
        db.save()
        t2, k = await user_card(int(arg))
        await m.answer(t2, reply_markup=k)
    elif act == "find":
        q = txt.lstrip("@").lower()
        t2 = k = None
        if q in db.bots:
            t2, k = await bot_card(q, m.from_user.id)
        elif q.isdigit():
            t2, k = await user_card(int(q))
        else:
            for k2, b in db.bots.items():
                if (b["uname"] or "").lower() == q:
                    t2, k = await bot_card(k2, m.from_user.id)
                    break
            else:
                for k2, u in db.d["users"].items():
                    if (u.get("uname") or "").lower() == q:
                        t2, k = await user_card(int(k2))
                        break
        if t2:
            await m.answer(t2, reply_markup=k)
        else:
            await m.answer("Topilmadi.", reply_markup=ADM)
    elif act == "packs":
        packs = []
        for line in txt.splitlines():
            p = line.split()
            if len(p) == 2 and p[0].isdigit() and p[1].isdigit() and int(p[0]) > 0 and int(p[1]) > 0:
                packs.append([int(p[0]), int(p[1])])
        if not packs:
            return False
        db.cfg["packs"] = packs
        db.save()
        await m.answer("✅ Narxlar saqlandi:\n" + "\n".join(f"{p} ball — {s} ⭐" for p, s in packs), reply_markup=ADM)
    elif act == "cfg":
        if arg == "support":
            db.cfg["support"] = "" if txt == "-" else txt.lstrip("@")[:32]
        elif txt.isdigit():
            db.cfg[arg] = int(txt)
            if arg == "trial":
                db.cfg["trial_set"] = True
        else:
            return False
        db.save()
        t2, k = cfg_kb()
        await m.answer(t2, reply_markup=k)
    elif act == "banner":
        if m.photo:
            db.cfg["banner_id"] = m.photo[-1].file_id
        elif txt.lower() == "reset":
            db.cfg.pop("banner_id", None)
        else:
            return False
        db.save()
        await m.answer("✅ Banner yangilandi.")
        await send_home(m.bot, m.from_user.id)
    elif act == "text":
        head, _, body = txt.partition("\n")
        parts = head.split()
        lang = parts[0].lower() if parts else ""
        if lang not in ("uz", "ru", "en"):
            return False
        if len(parts) > 1 and parts[1].lower() == "reset":
            db.cfg["text"].pop(lang, None)
        elif body.strip():
            db.cfg["text"][lang] = body.strip()[:900]
        else:
            return False
        db.save()
        await m.answer("✅ Saqlandi.")
        await send_home(m.bot, m.from_user.id)
    elif act == "bc":
        ok = bad = 0
        await m.answer(f"📢 Yuborilmoqda: {len(db.d['users'])} ta…")
        for k in list(db.d["users"]):
            try:
                await m.bot.copy_message(int(k), m.chat.id, m.message_id)
                ok += 1
            except Exception:  # noqa: BLE001
                bad += 1
            await asyncio.sleep(0.05)
        await m.answer(f"✅ Yuborildi: {ok} · ❌ {bad}", reply_markup=ADM)
    else:
        return False
    return True


USER_ACTS = ("token", "ton", "tck", "adm", "brand", "xfer")


# ---------------- matn / rasm: token yoki kutilayotgan qiymat
@dp.message(F.text | F.photo | F.video | F.document | F.animation)
async def on_text(m: Message) -> None:
    uid, txt = m.from_user.id, (m.text or "").strip()
    db.user(m.from_user)
    if banned(uid):
        return await m.answer(tr(uid, "banned"))
    st = pend.get(uid)
    if is_super(uid) and st and st[0] not in USER_ACTS:
        pend.pop(uid, None)
        if not await admin_input(m, *st):
            pend[uid] = st
            await m.answer("Noto'g'ri qiymat. Qaytadan yuboring yoki /admin")
        return
    if TOKEN_RE.match(txt):
        pend.pop(uid, None)
        return await create_bot(m, txt)
    if not st or st[0] == "token":
        return await m.answer(tr(uid, "send_token"), reply_markup=home_kb(uid))
    if st[0] == "xfer":   # foydalanuvchi ballni boshqaga o'tkazadi
        pend.pop(uid, None)
        p = txt.split()
        me = db.user(m.from_user)
        if len(p) != 2 or not p[0].isdigit() or not p[1].isdigit() or int(p[1]) <= 0 or int(p[0]) == uid or me["points"] < int(p[1]) or p[0] not in db.d["users"]:
            return await m.answer(tr(uid, "xfer_bad"), reply_markup=ukb(uid, [[("pts", "pts")]]))
        n, to = int(p[1]), int(p[0])
        me["points"] -= n
        db.user(to)["points"] += n
        db.d.setdefault("xfers", []).append({"fr": uid, "to": to, "n": n, "t": int(time.time())})
        db.save()
        await m.answer(tr(uid, "xfer_ok", n=n, to=to, b=me["points"]), reply_markup=home_kb(uid))
        try:
            await m.bot.send_message(to, tr(to, "xfer_in", n=n, fr=m.from_user.full_name))
        except Exception:  # noqa: BLE001
            pass
        return
    act, bid = pend.pop(uid)
    if not can(uid, bid):
        return
    b = db.bots[bid]
    if act == "ton":
        if not TON_RE.match(txt):
            pend[uid] = (act, bid)
            return await m.answer("❌ EQ…/UQ…\n" + tr(uid, "cancel"))
        b["ton"] = txt
    elif act == "tck":
        b["tckey"] = re.sub(r"[^A-Za-z0-9_-]", "", txt)[:100]
        try:
            await m.delete()
        except Exception:  # noqa: BLE001
            pass
    elif act == "adm":
        if not txt.isdigit():
            pend[uid] = (act, bid)
            return await m.answer("ID: 123456789")
        b.setdefault("admins", [])
        if int(txt) not in b["admins"]:
            b["admins"].append(int(txt))
    elif act == "brand":
        b["brand"] = re.sub(r"[\r\n=]", " ", txt)[:32]
    db.save()
    write_env(bid)
    if b.get("enabled"):
        await sh("systemctl", "restart", unit(bid))
    await m.answer(tr(uid, "saved"), reply_markup=kb([[("⚙️ @" + b["uname"], f"b:{bid}")]]))


# ================================================================ main
async def main() -> None:
    if not MAKER_TOKEN:
        raise SystemExit("MAKER_TOKEN yo'q: /opt/riki-maker/.env")
    app = web.Application(client_max_size=20 * 1024 * 1024)
    app.router.add_route("*", "/t/{bid}/{tail:.*}", proxy)
    async def ok(_r: web.Request) -> web.Response:
        return web.Response(text="riki maker ok")
    app.router.add_get("/", ok)
    runner = web.AppRunner(app)
    await runner.setup()
    await web.TCPSite(runner, "127.0.0.1", PROXY_PORT).start()
    log.info("proksi :%s", PROXY_PORT)
    bot = Bot(MAKER_TOKEN, default=DefaultBotProperties(parse_mode="HTML"))
    asyncio.create_task(tunnel_loop())
    asyncio.create_task(billing_loop(bot))
    for k, b in db.bots.items():
        if b.get("enabled") and await status(k) != "active":
            write_env(k)
            await sh("systemctl", "enable", "--now", unit(k))
    await dp.start_polling(bot)


if __name__ == "__main__":
    asyncio.run(main())
