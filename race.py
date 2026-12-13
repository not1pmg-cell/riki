"""Shared Gift Race rounds. The wallet and bet records commit together."""
import hashlib
import hmac
import json
import secrets
import time
import uuid
from datetime import datetime, timezone

from wallet import WalletError, to_t, to_u

RACERS = ("pepe", "dog", "cat", "frog", "chimp", "snoop")
CONFIG = dict(minBet=.1, maxBet=100, maxUserStake=200, maxUserPayout=3000,
              bettingMs=15000, raceMs=10000, resultMs=5000, coefficients=[5.7] * 6)
CONFIG_TEXT = json.dumps(CONFIG, separators=(",", ":"))
PERIOD = 30000
FINISH = 25000


def iso(ms):
    return datetime.fromtimestamp(ms / 1000, tz=timezone.utc).isoformat()


def digest(text):
    return hashlib.sha256(text.encode()).hexdigest()


def finish_order(start, seed, config_hash):
    """Same integer weights and rejection sampling as the UI's verifyRace."""
    weights = [(key, 10**9 // 6 + (i < 10**9 % 6)) for i, key in enumerate(RACERS)]
    order = []
    counter = 0
    while weights:
        total = sum(w for _, w in weights)
        while True:
            msg = f"race:v1:{start}:{config_hash}:{counter}".encode()
            counter += 1
            value = int.from_bytes(hmac.digest(seed.encode(), msg, "sha256")[:4], "big")
            if value < (2**32 // total) * total:
                break
        value %= total
        for i, (name, weight) in enumerate(weights):
            if value < weight:
                order.append(name)
                weights.pop(i)
                break
            value -= weight
    return order


class Race:
    def __init__(self, games, clock=lambda: int(time.time() * 1000)):
        self.games = games
        self.wallet = games.W
        self.db = self.wallet.db
        self.clock = clock
        self.db.executescript("""
            CREATE TABLE IF NOT EXISTS race_rounds (
                start INTEGER PRIMARY KEY, seed TEXT NOT NULL, config TEXT NOT NULL);
            CREATE TABLE IF NOT EXISTS race_bets (
                id INTEGER PRIMARY KEY, start INTEGER NOT NULL, uid INTEGER NOT NULL, command TEXT NOT NULL,
                racer TEXT NOT NULL, stake INTEGER NOT NULL, potential INTEGER NOT NULL, payout INTEGER, ts INTEGER);
            CREATE INDEX IF NOT EXISTS race_commands ON race_bets(uid, command);
            CREATE INDEX IF NOT EXISTS race_round ON race_bets(start);
            CREATE INDEX IF NOT EXISTS race_pending ON race_bets(start) WHERE payout IS NULL;
        """)

    def _round(self, start, now):
        row = self.db.execute("SELECT * FROM race_rounds WHERE start=?", (start,)).fetchone()
        if not row:
            if start != now // PERIOD * PERIOD:
                raise WalletError("ROUND_CLOSED")
            self.db.execute("INSERT INTO race_rounds VALUES (?,?,?)", (start, secrets.token_hex(32), CONFIG_TEXT))
            return self._round(start, now)
        age = now - start
        seed, text = row["seed"], row["config"]
        return dict(id=str(start), number=start // PERIOD, config=json.loads(text), configVersion=1,
                    status="OPEN" if age < 15000 else "RACING" if age < FINISH else "FINISHED",
                    opensAt=iso(start), closesAt=iso(start+15000), finishesAt=iso(start+FINISH), endsAt=iso(start+PERIOD),
                    serverSeedHash=digest(seed), configHash=digest(text), configText=text,
                    economy={"probabilities": [1 / 6] * 6}, serverSeed=seed if age >= FINISH else None,
                    finishOrder=finish_order(start, seed, digest(text)) if age >= 15000 else None)

    @staticmethod
    def _view(r):
        return dict(id=str(r["id"]), roundId=str(r["start"]), racerId=r["racer"], stake=to_t(r["stake"]),
                    potentialPayout=to_t(r["potential"]), coefficient=5.7, settled=r["payout"] is not None,
                    payout=to_t(r["payout"] or 0), createdAt=iso(r["ts"]))

    def bet(self, uid, body):
        self.games._check_on("race")
        command = str(uuid.UUID(str(body.get("clientCommandId"))))
        lines = body.get("bets")
        if not isinstance(lines, list) or not 1 <= len(lines) <= 10:
            raise WalletError("INVALID_BET")

        def place():
            existing = self.db.execute("SELECT * FROM race_bets WHERE uid=? AND command=?", (uid, command)).fetchall()
            if existing:
                return {"bets": [self._view(r) for r in existing], "replayed": True}
            now = self.clock()
            start = now // PERIOD * PERIOD
            if str(start) != body.get("roundId") or now - start >= 15000:
                raise WalletError("ROUND_CLOSED")
            if body.get("configVersion") != 1:
                raise WalletError("CONFIG_CHANGED")
            self._round(start, now)
            totals = dict(self.db.execute("SELECT racer,SUM(stake) FROM race_bets WHERE start=? AND uid=? GROUP BY racer",
                                          (start, uid)).fetchall())
            bets, used = [], []
            for line in lines:
                if not isinstance(line, dict) or line.get("racerId") not in RACERS:
                    raise WalletError("INVALID_RACER")
                racer = line["racerId"]
                gift = line.get("gift")
                ids = [str(gift["id"])] if isinstance(gift, dict) else []
                amount = float(line.get("amount") or 0)
                if not 0 <= amount <= CONFIG["maxBet"]:
                    raise WalletError("INVALID_BET")
                stake, items = self.games._stake(uid, amount, ids, "race")
                if ids and to_u(float(gift["expectedPrice"])) != stake:
                    raise WalletError("PRICE_CHANGED")
                used.extend(items)
                totals[racer] = totals.get(racer, 0) + stake
                if stake < to_u(CONFIG["minBet"]) or totals[racer] > to_u(CONFIG["maxBet"]) or sum(totals.values()) > to_u(CONFIG["maxUserStake"]):
                    raise WalletError("BET_LIMIT")
                cur = self.db.execute("""INSERT INTO race_bets(start,uid,command,racer,stake,potential,ts)
                                         VALUES (?,?,?,?,?,?,?)""", (start, uid, command, racer, stake, stake * 57 // 10, now))
                bets.append(self._view(self.db.execute("SELECT * FROM race_bets WHERE id=?", (cur.lastrowid,)).fetchone()))
            return {"bets": bets, "used": used}
        return self.games._run(uid, place)

    def settle(self):
        now = self.clock()
        with self.wallet.lock:
            rows = self.db.execute("SELECT * FROM race_bets WHERE payout IS NULL AND start<=?", (now-FINISH,)).fetchall()
            if not rows:
                return
            self.wallet._begin()
            try:
                for r in rows:
                    result = self._round(r["start"], now)
                    payout = r["potential"] if r["racer"] == result["finishOrder"][0] else 0
                    if payout:
                        self.wallet._apply(r["uid"], payout, "win", "Gift Race", "race", "game", idem=f"race:{r['id']}")
                    self.db.execute("UPDATE race_bets SET payout=? WHERE id=?", (payout, r["id"]))
                    self.games._log(r["uid"], "race", r["stake"], payout, 5.7 if payout else 0,
                                    {"round": r["start"], "racer": r["racer"]})
                self.db.execute("COMMIT")
            except Exception:
                self.db.execute("ROLLBACK")
                raise

    def snapshot(self, uid, round_id=None):
        self.settle()
        with self.wallet.lock:
            now = self.clock()
            start = int(round_id) if round_id else now // PERIOD * PERIOD
            current = self._round(start, now)
            rows = self.db.execute("SELECT * FROM race_bets WHERE start=? ORDER BY id", (start,)).fetchall()
            totals = []
            for key in RACERS:
                group = [r for r in rows if r["racer"] == key]
                if group:
                    totals.append(dict(roundId=str(start), racerId=key, stake=to_t(sum(r["stake"] for r in group)),
                                       bets=len(group), players=len({r["uid"] for r in group})))
            mine = [self._view(r) for r in rows if r["uid"] == uid]
            current["mine"] = mine
            current["summary"] = dict(pot=to_t(sum(r["stake"] for r in rows)), players=len({r["uid"] for r in rows}),
                                      winners=len({r["uid"] for r in rows if r["payout"]}),
                                      paidOut=to_t(sum(r["payout"] or 0 for r in rows)), bets=len(rows))
            history = [self._round(r[0], now) for r in self.db.execute(
                "SELECT start FROM race_rounds WHERE start<=? ORDER BY start DESC LIMIT 12", (now-FINISH,))]
            for race in history:
                race["mine"] = [self._view(r) for r in self.db.execute(
                    "SELECT * FROM race_bets WHERE uid=? AND start=?", (uid, int(race["id"])))]
            audience = [dict(self._view(r), isMine=r["uid"] == uid, firstName="You" if r["uid"] == uid else "Player",
                             player={"playerId": str(r["id"]), "firstName": "You" if r["uid"] == uid else "Player",
                                     "photoUrl": "", "isBot": False}, gifts=[]) for r in rows]
            return dict(ok=True, current=current, history=history, audience=audience, totals=totals, mine=mine,
                        viewerId=str(uid), serverTime=now, balance=self.wallet.balance(uid),
                        targetRoundId=str(start) if current["status"] == "OPEN" else None,
                        enabled="race" not in self.games.off_fn())
