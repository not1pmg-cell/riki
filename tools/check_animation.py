#!/usr/bin/env python3
"""Read-only animation check: do the authorized animations and banners play?

Opens the app without reduced motion, waits for boot, then for each screen
reports (a) how many elements have a CSS animation running, (b) whether the
banner videos advance, and (c) the screenshot pixel delta over 700 ms.
"""
import hashlib
import threading
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SCREENS = ["home", "dice", "plinko", "spins", "rocket"]


def main():
    handler = lambda *a, **k: SimpleHTTPRequestHandler(*a, directory=str(ROOT), **k)
    with ThreadingHTTPServer(("127.0.0.1", 0), handler) as server:
        threading.Thread(target=server.serve_forever, daemon=True).start()
        origin = "http://127.0.0.1:%d" % server.server_port
        from playwright.sync_api import sync_playwright

        with sync_playwright() as p:
            browser = p.chromium.launch()
            page = browser.new_context(viewport={"width": 390, "height": 844},
                                       is_mobile=True, has_touch=True).new_page()
            page.goto(origin + "/index.html", wait_until="domcontentloaded")
            page.wait_for_function("() => typeof window.go === 'function'")
            page.wait_for_timeout(1500)
            for screen in SCREENS:
                page.evaluate("(s) => go(s)", screen)
                page.wait_for_timeout(700)
                anims = page.evaluate("""() => [...document.querySelectorAll('*')]
                    .filter(e => { const a = getComputedStyle(e).animationName;
                                   return a && a !== 'none' && e.getBoundingClientRect().height > 0 }).length""")
                vids = page.evaluate("""() => [...document.querySelectorAll('video')]
                    .filter(v => v.getBoundingClientRect().height > 0)
                    .map(v => ({paused: v.paused, t: +v.currentTime.toFixed(2)}))""")
                a = hashlib.md5(page.screenshot()).hexdigest()
                page.wait_for_timeout(700)
                b = hashlib.md5(page.screenshot()).hexdigest()
                vids2 = page.evaluate("""() => [...document.querySelectorAll('video')]
                    .filter(v => v.getBoundingClientRect().height > 0)
                    .map(v => ({paused: v.paused, t: +v.currentTime.toFixed(2)}))""")
                print("%-7s animating=%d frame_changed=%s videos=%s -> %s"
                      % (screen, anims, a != b, vids, vids2))
            browser.close()
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
