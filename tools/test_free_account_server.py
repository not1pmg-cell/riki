import hashlib
import hmac
import http.client
import json
import tempfile
import threading
import time
import unittest
from concurrent.futures import ThreadPoolExecutor
from urllib.parse import urlencode
from free_account_server import FreeAccounts, telegram_user, make_server, MIN_AWARD, MAX_AWARD

TOKEN = "test-only:fake-token"
ORIGIN = "https://free.example.test"

def signed(uid=123, name="Tester", issued=None):
    fields = {"auth_date": str(int(time.time()) if issued is None else issued),
              "user": json.dumps({"id": uid, "first_name": name})}
    key = hmac.new(b"WebAppData", TOKEN.encode(), hashlib.sha256).digest()
    fields["hash"] = hmac.new(key, "\n".join(f"{k}={v}" for k,v in sorted(fields.items())).encode(),
                              hashlib.sha256).hexdigest()
    return urlencode(fields)

class Tests(unittest.TestCase):
    def test_signed_profile(self):
        self.assertEqual(telegram_user(signed(), TOKEN), (123, "Tester"))

    def test_tamper_and_expiry(self):
        for invalid in (signed().replace("Tester","Intruder"), signed(issued=int(time.time())-7200),
                        signed()+"&auth_date=1", signed(issued=int(time.time())+300)):
            with self.assertRaises(ValueError):
                telegram_user(invalid, TOKEN)

    def test_persistence_and_concurrent_claims(self):
        with tempfile.TemporaryDirectory() as folder:
            store = FreeAccounts(folder)
            self.assertEqual(store.account(123,"Tester")["points"],0)
            with ThreadPoolExecutor(max_workers=8) as pool:
                results = list(pool.map(lambda _:store.account(123,"Tester",True),range(16)))
            award = results[0]["points"]
            self.assertTrue(MIN_AWARD <= award <= MAX_AWARD)
            self.assertTrue(all(r["points"] == award for r in results))
            self.assertEqual(FreeAccounts(folder).account(123,"Tester")["points"],award)
            self.assertEqual(store.account(456,"Other")["points"],0)

    def test_http_boundaries(self):
        with tempfile.TemporaryDirectory() as folder:
            with make_server(0,TOKEN,ORIGIN,folder) as server:
                thread = threading.Thread(target=server.serve_forever,daemon=True)
                thread.start()
                try:
                    def request(path, auth=None, origin=ORIGIN):
                        conn = http.client.HTTPConnection("127.0.0.1",server.server_port,timeout=5)
                        headers={"Origin":origin}
                        if auth: headers["Authorization"]="tma "+auth
                        conn.request("POST",path,headers=headers)
                        response=conn.getresponse()
                        result=response.status,json.loads(response.read())
                        conn.close()
                        return result
                    self.assertEqual(request("/free-api/account")[0],401)
                    self.assertEqual(request("/free-api/claim",signed(),"https://evil.test")[0],403)
                    self.assertEqual(request("/api/game/rocket",signed())[0],404)
                    self.assertEqual(request("/api/withdraw",signed())[0],404)
                    self.assertEqual(request("/api/stars/invoice",signed())[0],404)
                    code, data = request("/free-api/account",signed())
                    self.assertEqual((code,data["points"]),(200,0))
                    code, data = request("/free-api/claim",signed())
                    self.assertEqual(code,200)
                    self.assertTrue(MIN_AWARD <= data["points"] <= MAX_AWARD)
                    self.assertEqual(request("/free-api/claim",signed())[1]["points"],data["points"])
                    self.assertEqual(request("/free-api/account",signed(456))[1]["points"],0)
                finally:
                    server.shutdown()
                    thread.join()

if __name__ == "__main__":
    unittest.main()
