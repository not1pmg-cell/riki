#!/usr/bin/env python3
"""Shot and box sizes for screens that need the non-practice entry (deposit).

usage: capture_screen.py topup [outdir]
Serves the working tree on 127.0.0.1 and opens index.html without ?practice=1,
so go('topup') is not intercepted by the training preview.
Read-only: the deposit screen is rendered, no network call is made.
"""
import sys
import threading
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
VIEWPORT = {"width": 390, "height": 844}


def main():
    screen = sys.argv[1] if len(sys.argv) > 1 else "topup"
    out = Path(sys.argv[2] if len(sys.argv) > 2 else ROOT / "visual-audit" / "single")
    out.mkdir(parents=True, exist_ok=True)
    handler = lambda *a, **k: SimpleHTTPRequestHandler(*a, directory=str(ROOT), **k)
    with ThreadingHTTPServer(("127.0.0.1", 0), handler) as server:
        threading.Thread(target=server.serve_forever, daemon=True).start()
        origin = "http://127.0.0.1:%d" % server.server_port
        from playwright.sync_api import sync_playwright

        with sync_playwright() as p:
            browser = p.chromium.launch()
            page = browser.new_context(viewport=VIEWPORT, is_mobile=True, has_touch=True,
                                       reduced_motion="reduce").new_page()
            errors = []
            page.on("pageerror", lambda exc: errors.append(str(exc)))
            page.set_default_timeout(15000)
            page.goto(origin + "/index.html", wait_until="domcontentloaded")
            page.wait_for_function("() => typeof window.go === 'function' && document.querySelectorAll('.screen').length > 0")
            page.evaluate("() => { const s = document.getElementById('splash'); if (s) s.remove(); go('%s') }" % screen)
            page.evaluate("() => { const o = document.getElementById('offLv'); if (o) o.remove(); }")
            page.wait_for_selector("#%s.on" % screen, state="visible", timeout=8000)
            page.wait_for_timeout(900)
            boxes = page.evaluate(
                """(id) => [...document.querySelectorAll('#' + id + ' *')]
                     .filter(e => e.getBoundingClientRect().height > 0)
                     .slice(0, 60)
                     .map(e => { const r = e.getBoundingClientRect();
                        return [e.tagName.toLowerCase() + (e.id ? '#' + e.id : '') + (e.className && typeof e.className === 'string' ? '.' + e.className.trim().split(/\\s+/).join('.') : ''),
                                Math.round(r.x), Math.round(r.y), Math.round(r.width), Math.round(r.height)] })""",
                screen)
            for b in boxes:
                if b[0].startswith(("div.dc3", "button", "label", "input")):
                    print(b)
            path = out / ("%s-390x844.png" % screen)
            page.screenshot(path=str(path))
            print("shot", path)
            print("errors", errors)
            browser.close()
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
