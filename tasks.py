"""
RIKI — Earn vazifalari va ticketlar (SERVERDA).

Ticketlar — giveaway'larga qatnashish uchun. Hammasi riki.db da:
  users.tix          — joriy ticketlar soni (manfiy bo'lmaydi)
  tclaims            — kim qaysi vazifani qaysi davrda olgan (kunlik: sana, bir martalik: 'once')
  tlog               — ticket harakatlari (+/−, sabab)

Progress telefondan emas, serverdagi o'yin yozuvlaridan hisoblanadi (plays, tx, users.turnover),
shuning uchun localStorage'ni o'zgartirib ticket olib bo'lmaydi.
"""
from __future__ import annotations

import time

TZ_OFF = 5 * 3600   # Toshkent — kunlik vazifalar 00:00 da yangilanadi

# Original (2026-12-04 skrinshotlari) bo'yicha: LIMITED / DAILY / EXTRA (depozit) / ONE-TIME
# id, nomi (en / uz / ru), mukofot (ticket), kerak, manba, o'tish (go)
LIMITED = [   # davr: har kuni 21:00 (Toshkent) da yangilanadi — original taymer 14:16 da "6h 44m" ko'rsatdi
    {"id": "lf50", "n": ("Open 3 Farm Boxes with a x50 boost",) * 3, "r": 400, "need": 3, "src": "farm:50", "go": "farm", "ic": "box"},
    {"id": "lf10", "n": ("Open 5 Farm Boxes with a x10 boost",) * 3, "r": 150, "need": 5, "src": "farm:10", "go": "farm", "ic": "box"},
    {"id": "lf2", "n": ("Open 25 Farm Boxes with a x2 boost",) * 3, "r": 100, "need": 25, "src": "farm:2", "go": "farm", "ic": "box"},
    {"id": "lf100", "n": ("Open 100 Farm Boxes",) * 3, "r": 200, "need": 100, "src": "farm:1", "go": "farm", "ic": "box"},
]
DAILY = [
    {"id": "ref3", "n": ("Send your refferal link to 3 friends",) * 3, "r": 5, "need": 3, "src": "ref", "ic": "share"},
    {"id": "story", "n": ("Share a Story",) * 3, "r": 5, "need": 0, "src": "none", "ic": "story", "act": "story"},
    {"id": "open", "n": ("Open the app",) * 3, "r": 1, "need": 0, "src": "none", "ic": "cal"},
]
ONCE = [
    {"id": "chan", "n": ("Join our channel",) * 3, "r": 100, "need": 0, "src": "chan", "ic": "chat"},
    {"id": "lim25", "n": ("Complete 25 limited tasks",) * 3, "r": 100, "need": 25, "src": "cnt:lim", "ic": "clock"},
]
# VIP darajalari (aylanma, ilova birligida) — ilovadagi VIPS bilan bir xil; ro'yxatda faqat navbatdagi daraja ko'rinadi
VIP = [("Iron", 1000, 1000), ("Bronze", 5000, 2500), ("Silver", 10000, 5000), ("Gold", 25000, 10000),
       ("Platinum", 50000, 25000), ("Diamond", 250000, 100000), ("Obsidian", 1000000, 500000)]
for _i, (_n, _need, _r) in enumerate(VIP):
    ONCE.append({"id": "vip_" + _n.lower(), "n": (f"Reach VIP Level {_n}",) * 3, "r": _r, "need": _i + 1, "src": "vip", "vneed": _need, "ic": "star"})
ONCE.append({"id": "day100", "n": ("Complete 100 daily tasks",) * 3, "r": 250, "need": 100, "src": "cnt:day", "ic": "cal"})
LIM_OFF = 16 * 3600   # 21:00 Toshkent = 16:00 UTC
ALL = {t["id"]: t for t in LIMITED + DAILY + ONCE}


class Tasks:
    def __init__(self, W, cfg):
        """W — Wallet, cfg — sozlama o'qish funksiyasi (bot.py)."""
        self.W, self.cfg = W, cfg
        with W.lock:
            cols = {r[1] for r in W.db.execute("PRAGMA table_info(users)").fetchall()}
            if "tix" not in cols:
                W.db.execute("ALTER TABLE users ADD COLUMN tix INTEGER NOT NULL DEFAULT 0")
            W.db.executescript("""
                CREATE TABLE IF NOT EXISTS tclaims (uid INTEGER NOT NULL, tid TEXT NOT NULL, period TEXT NOT NULL, tix INTEGER NOT NULL, ts INTEGER NOT NULL,
                                                    PRIMARY KEY(uid, tid, period));
                CREATE TABLE IF NOT EXISTS tlog (id INTEGER PRIMARY KEY AUTOINCREMENT, uid INTEGER NOT NULL, delta INTEGER NOT NULL, new INTEGER NOT NULL,
                                                 reason TEXT DEFAULT '', ts INTEGER NOT NULL, idem TEXT UNIQUE);
                CREATE INDEX IF NOT EXISTS ix_tlog_uid ON tlog(uid, ts DESC);
            """)

    # ------------------------------------------------------------ vaqt
    @staticmethod
    def day_key(ts: float | None = None) -> str:
        return time.strftime("%Y-%m-%d", time.gmtime((ts or time.time()) + TZ_OFF))

    @staticmethod
    def day_start(ts: float | None = None) -> int:
        t = (ts or time.time()) + TZ_OFF
        return int(t - t % 86400 - TZ_OFF)

    @staticmethod
    def lim_key(ts: float | None = None) -> str:
        return "L" + time.strftime("%Y-%m-%d", time.gmtime((ts or time.time()) - LIM_OFF))

    @staticmethod
    def lim_start(ts: float | None = None) -> int:
        t = (ts or time.time()) - LIM_OFF
        return int(t - t % 86400 + LIM_OFF)

    # ------------------------------------------------------------ ticketlar
    def tix(self, uid: int) -> int:
        r = self.W.db.execute("SELECT tix FROM users WHERE id=?", (int(uid),)).fetchone()
        return int(r[0]) if r else 0

    def _tix_apply(self, uid: int, delta: int, reason: str, idem: str | None) -> int | None:
        """Tranzaksiya ichida chaqiriladi. None — yetarli emas yoki takroriy."""
        if idem and self.W.db.execute("SELECT 1 FROM tlog WHERE idem=?", (idem,)).fetchone():
            return None
        cur = self.tix(uid)
        if cur + delta < 0:
            return None
        self.W.db.execute("UPDATE users SET tix=? WHERE id=?", (cur + delta, int(uid)))
        self.W.db.execute("INSERT INTO tlog(uid, delta, new, reason, ts, idem) VALUES (?,?,?,?,?,?)",
                          (int(uid), delta, cur + delta, reason[:80], int(time.time()), idem))
        return cur + delta

    def tix_add(self, uid: int, n: int, reason: str, idem: str | None = None) -> int | None:
        with self.W.lock:
            self.W.ensure_user(uid) if not self.W._user(uid) else None
            self.W._begin()
            try:
                r = self._tix_apply(uid, int(n), reason, idem)
                self.W.db.execute("COMMIT")
                return r
            except Exception:
                self.W.db.execute("ROLLBACK")
                raise

    def tix_spend(self, uid: int, n: int, reason: str) -> int | None:
        """Ticket sarflash (giveaway). Yetmasa None."""
        if n <= 0:
            return None
        return self.tix_add(uid, -int(n), reason)

    def tix_today(self, uid: int, reason_prefix: str) -> int:
        r = self.W.db.execute("SELECT COALESCE(SUM(delta),0) FROM tlog WHERE uid=? AND reason LIKE ? AND ts>=? AND delta>0",
                              (int(uid), reason_prefix + "%", self.day_start())).fetchone()
        return int(r[0])

    # ------------------------------------------------------------ progress (serverdagi yozuvlardan)
    def _counts(self, uid: int) -> dict:
        db, uid, ds = self.W.db, int(uid), self.day_start() * 1000   # plays/tx.ts — millisekund
        c = {"play": {}, "live": {}, "farm": {}}
        for g, n in db.execute("SELECT game, COUNT(*) FROM plays WHERE uid=? AND ts>=? GROUP BY game", (uid, ds)).fetchall():
            c["play"][g] = n
        for g, n in db.execute("SELECT game, COUNT(*) FROM tx WHERE uid=? AND type='bet' AND ts>=? AND status='ok' GROUP BY game", (uid, ds)).fetchall():
            c["live"][g] = n
        for bst, n in db.execute("SELECT CAST(json_extract(detail,'$.boost') AS INTEGER), COUNT(*) FROM plays WHERE uid=? AND game='cases' AND ts>=? "
                                 "AND json_extract(detail,'$.box')='farm' GROUP BY 1", (uid, self.lim_start() * 1000)).fetchall():
            c["farm"][int(bst or 1)] = n
        c["n_lim"] = db.execute("SELECT COUNT(*) FROM tclaims WHERE uid=? AND period LIKE 'L%'", (uid,)).fetchone()[0]
        c["n_day"] = db.execute("SELECT COUNT(*) FROM tclaims WHERE uid=? AND tid IN (%s) AND period NOT LIKE 'L%%' AND period!='once'"
                                % ",".join("?" * len(DAILY)), (uid, *[t["id"] for t in DAILY])).fetchone()[0]
        c["dep_u"] = db.execute("SELECT COALESCE(SUM(delta),0) FROM tx WHERE uid=? AND type='deposit'", (uid,)).fetchone()[0]
        c["rkwin"] = bool(db.execute("SELECT 1 FROM tx WHERE uid=? AND type='win' AND game='rocket' LIMIT 1", (uid,)).fetchone())
        c["upever"] = bool(db.execute("SELECT 1 FROM plays WHERE uid=? AND game='upgrade' LIMIT 1", (uid,)).fetchone())
        r = db.execute("SELECT turnover FROM users WHERE id=?", (uid,)).fetchone()
        c["turn"] = (r[0] if r else 0) / 1e6
        c["claims"] = {(t, p) for t, p in db.execute("SELECT tid, period FROM tclaims WHERE uid=?", (uid,)).fetchall()}
        c["dep_tix"] = db.execute("SELECT COALESCE(SUM(tix),0) FROM tclaims WHERE uid=? AND tid='deposit'", (uid,)).fetchone()[0]
        return c

    def dep_ton(self, c: dict) -> float:
        """Jami depozit — haqiqiy TON'da (ilova balansi / kurs)."""
        rate = float(self.cfg("ton_rate") or 1) or 1
        return round(c["dep_u"] / 1e6 / rate, 4)

    def _prog(self, t: dict, c: dict, refs_today: int, chan_ok: bool | None) -> tuple[float, float]:
        s = t["src"]
        if s == "none":
            return 0, 0
        if s == "ref":
            return min(refs_today, t["need"]), t["need"]
        if s.startswith("farm:"):
            k = int(s[5:]); n = sum(v for b, v in c["farm"].items() if b >= k)
            return min(n, t["need"]), t["need"]
        if s == "cnt:lim":
            return min(c["n_lim"], t["need"]), t["need"]
        if s == "cnt:day":
            return min(c["n_day"], t["need"]), t["need"]
        if s.startswith("play:"):
            n = sum(c["play"].get(g, 0) for g in s[5:].split(","))
            return min(n, t["need"]), t["need"]
        if s.startswith("live:"):
            return min(c["live"].get(s[5:], 0), t["need"]), t["need"]
        if s == "dep":
            return min(self.dep_ton(c), t["need"]), t["need"]
        if s == "win:rocket":
            return (1 if c["rkwin"] else 0), 1
        if s == "ever:upgrade":
            return (1 if c["upever"] else 0), 1
        if s == "vip":
            lvl = sum(1 for _, need, _ in VIP if c["turn"] >= need)
            return min(lvl, t["need"]), t["need"]
        if s == "chan":
            return (1 if chan_ok else 0), 0
        return 0, 0

    def state(self, uid: int, lang: int = 0, refs_today: int = 0, chan_ok: bool | None = None, chan_url: str = "") -> dict:
        c = self._counts(uid)
        dk = self.day_key()
        rate = float(self.cfg("tix_per_ton") or 0)

        def row(t, period):
            prog, need = self._prog(t, c, refs_today, chan_ok)
            done = (t["id"], period) in c["claims"]
            ready = (not done) and (prog >= need if need else (t["src"] != "chan" or bool(chan_ok)))
            if t["src"] == "chan" and not chan_url:
                return None
            r = {"id": t["id"], "n": t["n"][lang] if lang < len(t["n"]) else t["n"][0], "r": t["r"], "ic": t["ic"],
                 "st": "done" if done else ("claim" if ready else "go"), "go": t.get("go", "")}
            if need and t["src"] not in ("chan",):
                r["prog"], r["need"] = round(prog, 2), need
            if t["src"] == "chan":
                r["url"] = chan_url
            if t["src"] == "ref":
                r["act"] = "invite"
            if t.get("act"):
                r["act"] = t["act"]
            if period.startswith("L"):
                r["end"] = self.lim_start() + 86400
            if t["src"] == "dep":
                r["act"] = "dep"
            if t["src"] == "vip":
                r["act"] = "vip"
            return r

        lk = self.lim_key()
        lim = [x for x in (row(t, lk) for t in LIMITED) if x]
        daily = [x for x in (row(t, dk) for t in DAILY) if x]
        once = [x for x in (row(t, "once") for t in ONCE) if x]
        # VIP: faqat birinchi olinmagan daraja (original: "Reach VIP Level Iron")
        vf = next((x for x in once if x["id"].startswith("vip_") and x["st"] != "done"), None)
        once = [x for x in once if not x["id"].startswith("vip_") or x is vf]
        owed = int(self.dep_ton(c) * rate) - int(c["dep_tix"]) if rate > 0 else 0
        return {"tix": self.tix(uid), "lim": lim, "daily": daily, "once": once, "reset": self.day_start() + 86400,
                "dep": {"rate": rate, "owed": max(0, owed), "total": self.dep_ton(c)}}

    def claim(self, uid: int, tid: str, refs_today: int = 0, chan_ok: bool | None = None, chan_url: str = "") -> dict:
        """Vazifa mukofotini beradi — faqat server hisoblagan progress yetarli bo'lsa. Bir davrda bir marta."""
        uid = int(uid)
        with self.W.lock:
            if not self.W._user(uid):
                self.W.ensure_user(uid)
            if tid == "deposit":
                rate = float(self.cfg("tix_per_ton") or 0)
                if rate <= 0:
                    raise ValueError("disabled")
                self.W._begin()
                try:
                    c = self._counts(uid)
                    owed = int(self.dep_ton(c) * rate) - int(c["dep_tix"])
                    if owed <= 0:
                        raise ValueError("nothing to claim")
                    period = "d" + str(time.time_ns())
                    self.W.db.execute("INSERT INTO tclaims(uid, tid, period, tix, ts) VALUES (?,?,?,?,?)", (uid, "deposit", period, owed, int(time.time())))
                    new = self._tix_apply(uid, owed, "task:deposit", None)
                    self.W.db.execute("COMMIT")
                except Exception:
                    self.W.db.execute("ROLLBACK")
                    raise
                return {"tix": new, "got": owed}
            t = ALL.get(tid)
            if not t:
                raise ValueError("unknown task")
            period = self.lim_key() if t in LIMITED else self.day_key() if t in DAILY else "once"
            self.W._begin()
            try:
                c = self._counts(uid)
                if (tid, period) in c["claims"]:
                    raise ValueError("already claimed")
                prog, need = self._prog(t, c, refs_today, chan_ok)
                if t["src"] == "chan":
                    if not chan_ok:
                        raise ValueError("subscribe first")
                elif need and prog < need:
                    raise ValueError("not completed yet")
                self.W.db.execute("INSERT INTO tclaims(uid, tid, period, tix, ts) VALUES (?,?,?,?,?)", (uid, tid, period, t["r"], int(time.time())))
                new = self._tix_apply(uid, t["r"], "task:" + tid, None)
                self.W.db.execute("COMMIT")
            except Exception:
                self.W.db.execute("ROLLBACK")
                raise
            return {"tix": new, "got": t["r"]}
