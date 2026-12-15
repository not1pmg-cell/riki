import json
from pathlib import Path
import unittest
import uuid

from games import BOXES, BOOSTS, Catalog, Games, tvt_result
from race import Race, RACERS
from wallet import Wallet, WalletError

ROOT = Path(__file__).resolve().parents[1]


class MiniAppTests(unittest.TestCase):
    def setUp(self):
        self.wallet = Wallet(":memory:")
        self.wallet.ensure_user(1, "Tester")
        self.wallet.credit(1, 1000000, "admin")
        self.catalog = Catalog(ROOT / "catalog.json")
        self.games = Games(self.wallet, self.catalog)
        self.addCleanup(self.wallet.db.close)

    def test_all_boxes_have_art_and_reward_sources(self):
        boxes = json.loads((ROOT / "boxes.json").read_text(encoding="utf-8"))
        self.assertEqual(len(boxes), 28)
        self.assertEqual(len({b["id"] for b in boxes}), len(BOXES))
        for b in boxes:
            with self.subTest(box=b["title"]):
                self.assertTrue((ROOT / "assets/images" / b["imageUrl"]).is_file())
                names = [v["name"] for v in b["collections"] if v["type"] != "balance"]
                self.assertEqual(len(self.games.box_pool(b["key"])), len(names))

    def test_open_cost_matches_every_displayed_price(self):
        for key, box in BOXES.items():
            if not box["price"]:
                continue
            for boost in (BOOSTS if key == "farm" else [1]):
                with self.subTest(box=key, boost=boost):
                    old = self.wallet.balance(1)
                    result = self.games.box(1, key, boost)
                    self.assertAlmostEqual(old - result["bal0"], box["price"] * boost)
                    self.assertAlmostEqual(result["bal0"] + result["cash"], result["bal"])
                    self.assertAlmostEqual(sum(x["v"] for x in result["items"]) + result["cash"], result["o"]["v"])

    def test_invalid_requests_leave_balance_unchanged(self):
        old = self.wallet.state(1)
        for key, boost in [("unknown", 1), ("daily", 1), ("heart", 2), ("farm", 101), ("free", 1)]:
            with self.assertRaises(WalletError):
                self.games.box(1, key, boost)
        self.assertEqual(self.wallet.state(1), old)

    def test_free_and_daily_cannot_be_replayed(self):
        self.games.grant_freebox(1)
        self.games.box(1, "free")
        with self.assertRaises(WalletError):
            self.games.box(1, "free")
        self.games.daily(1)
        old = self.wallet.state(1)
        with self.assertRaises(WalletError):
            self.games.daily(1)
        self.assertEqual(old, self.wallet.state(1))

    def test_mines_refund_once_in_original_currency(self):
        gift = self.wallet.give_items(1, [{"nm": "Ice Cream", "sh": "ice_cream", "v": 5}], "gift_in")[0]
        old = self.wallet.state(1)
        for amount, ids in [(1, []), (0, [gift["id"]])]:
            self.games.mines_start(1, amount, ids, 3)
            self.games.mines_cancel(1)
            self.assertEqual(old, self.wallet.state(1))
            with self.assertRaises(WalletError):
                self.games.mines_cancel(1)
        self.games.mines_start(1, 1, [], 3)
        self.games.mines_pick(1, 1)
        with self.assertRaises(WalletError):
            self.games.mines_cancel(1)

    def test_plinko_board_matches_client(self):
        for mode, size in (("easy", 8), ("med", 12), ("hard", 16)):
            drop = self.games.plinko(1, 1, mode)
            self.assertEqual(len(drop["bits"]), size)
            self.assertEqual(drop["slot"], sum(drop["bits"]))

    def test_race_commitment_replay_and_recovery(self):
        now = [30001]
        race = Race(self.games, lambda: now[0])
        first = race.snapshot(1)["current"]
        self.assertIsNone(first["serverSeed"])
        self.assertIsNone(first["finishOrder"])
        body = {"clientCommandId": str(uuid.uuid4()), "configVersion": 1, "roundId": first["id"],
                "bets": [{"racerId": name, "amount": 1} for name in RACERS]}
        old = self.wallet.balance(1)
        race.bet(1, body)
        self.assertTrue(race.bet(1, body)["replayed"])
        self.assertEqual(self.wallet.balance(1), old - 6)
        now[0] += 15000
        order = race.snapshot(1)["current"]["finishOrder"]
        self.assertEqual(set(order), set(RACERS))
        with self.assertRaises(WalletError):
            race.bet(1, dict(body, clientCommandId=str(uuid.uuid4())))
        now[0] += 10000
        restarted = Race(self.games, lambda: now[0])
        restarted.settle()
        restarted.settle()
        last = restarted.snapshot(1)["current"]
        self.assertEqual(first["serverSeedHash"], last["serverSeedHash"])
        self.assertEqual(order, last["finishOrder"])
        self.assertEqual(last["summary"]["winners"], 1)
        self.assertAlmostEqual(self.wallet.balance(1), old - 6 + 5.7)

    def test_race_large_bets_summary_and_history(self):
        now = [30001]
        race = Race(self.games, lambda: now[0])
        body = {"clientCommandId": str(uuid.uuid4()), "configVersion": 1, "roundId": "30000",
                "bets": [{"racerId": name, "amount": 100_000} for name in RACERS]}
        race.bet(1, body)
        self.assertTrue(race.bet(1, body)["replayed"])
        self.assertEqual(self.wallet.balance(1), 400_000)
        state = race.snapshot(1)
        self.assertEqual(len(state["audience"]), 6)
        self.assertEqual(sum(t["stake"] for t in state["totals"]), 600_000)
        self.assertEqual(state["current"]["summary"]["players"], 1)
        now[0] += 30000
        record = race.snapshot(1)["history"][0]
        self.assertEqual(record["summary"], dict(pot=600_000, players=1, bets=6, winners=1, paidOut=570_000))
        self.assertEqual(record["summary"], race.snapshot(1, "30000")["current"]["summary"])
        self.assertEqual(self.wallet.balance(1), 970_000)

    def test_spins_large_bet_still_requires_balance(self):
        for amount in (float("nan"), float("inf"), -1, 1_000_001):
            with self.assertRaises(WalletError):
                self.games.spins(1, amount, False)
        self.assertEqual(self.wallet.balance(1), 1_000_000)
        result = self.games.spins(1, 100_000, False)
        self.assertEqual(result["bal0"], 900_000)

    def test_bot_profiles_are_unique_and_local(self):
        players = json.loads((ROOT / "bots.json").read_text(encoding="utf-8"))
        self.assertEqual(len(players), 16)
        for field in ("uid", "name", "photo"):
            self.assertEqual(len({p[field] for p in players}), len(players))
        for player in players:
            self.assertLess(player["uid"], 0)
            self.assertTrue((ROOT / player["photo"]).is_file())

    def test_race_rejects_invalid_batch_atomically(self):
        race = Race(self.games, lambda: 30001)
        old = self.wallet.state(1)
        with self.assertRaises(WalletError):
            race.bet(1, {"clientCommandId": str(uuid.uuid4()), "configVersion": 1, "roundId": "30000",
                         "bets": [{"racerId": "pepe", "amount": 2}, {"racerId": "dog", "amount": -1}]})
        self.assertEqual(old, self.wallet.state(1))

    def test_tvt_locked_pools_match_client(self):
        self.assertEqual(tvt_result("fixture", 41, 1.25, 2.5), ("65d3a0ceebc57", "fire"))
        self.assertNotEqual(tvt_result("fixture", 42, 1.25, 2.5)[0], "65d3a0ceebc57")
        self.assertNotEqual(tvt_result("fixture", 41, 1.25, 2.51)[0], "65d3a0ceebc57")

    def test_promo_prize_is_paid_once(self):
        before = self.wallet.balance(1)
        self.games.grant_freebox(1, 2.75)
        reward = self.games.box(1, "free")
        self.assertEqual(reward["cash"], 2.75)
        with self.assertRaises(WalletError):
            self.games.box(1, "free")
        self.assertEqual(self.wallet.balance(1), before + 2.75)


class SellZeroPriceTest(unittest.TestCase):
    def test_unpriced_prize_is_repriced_and_sold_at_server_value(self):
        wallet = Wallet(":memory:")
        catalog = Catalog(str(Path(__file__).resolve().parents[1] / "catalog.json"))
        uid = 7
        wallet.ensure_user(uid, "Tester", "tester", "")
        [item] = wallet.give_items(uid, [{"nm": "Precious Peach", "v": 0}], "gift_in")
        with self.assertRaises(WalletError):
            wallet.client_op(uid, {"id": uuid.uuid4().hex, "game": "sell", "del": [item["id"]], "delta": 0})

        def price(row):
            g = catalog.name(row["nm"])
            return g["p"] if g else 0

        self.assertEqual(wallet.reprice_items(uid, price), 1)
        result = wallet.client_op(uid, {"id": uuid.uuid4().hex, "game": "sell", "del": [item["id"]], "delta": 0})
        self.assertEqual(result["kind"], "sell")
        self.assertAlmostEqual(result["bal"], catalog.name("Precious Peach")["p"], places=2)
        self.assertEqual(wallet.items(uid), [])
