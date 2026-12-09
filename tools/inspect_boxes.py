#!/usr/bin/env python3
"""Read-only box/computed-style probe for specific selectors.

usage: inspect_boxes.py dice|plinko
Serves the working tree on 127.0.0.1 and dumps geometry + border/background of
the probed elements so CSS changes can be measured before and after.
"""
import sys
import threading
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
VIEWPORT = {"width": 390, "height": 844}

SEL = {
    "dice": ["#dice .dc3-f", "#dice .dc3-row", "#dice .dc3-in", "#dice .dc3-in input",
             "#dice .dc3-chc", "#dice .dc3-ch .dc3-in", "#dice .dc3-sl"],
    "plinko": ["#plinko .plboard", "#plinko .plboard canvas", "#plinko .dock",
               "#plinko .plboard .plb", "#plinko .plrow"],
    "tvt": ["#tvt", "#tvt #tvArena", "#tvt .dock", "#tvt .jb"],
}


def main():
    screen = sys.argv[1]
    handler = lambda *a, **k: SimpleHTTPRequestHandler(*a, directory=str(ROOT), **k)
    with ThreadingHTTPServer(("127.0.0.1", 0), handler) as server:
        threading.Thread(target=server.serve_forever, daemon=True).start()
        origin = "http://127.0.0.1:%d" % server.server_port
        from playwright.sync_api import sync_playwright

        with sync_playwright() as p:
            browser = p.chromium.launch()
            page = browser.new_context(viewport=VIEWPORT, is_mobile=True, has_touch=True,
                                       reduced_motion="reduce").new_page()
            page.goto(origin + "/index.html", wait_until="domcontentloaded")
            page.wait_for_function("() => typeof window.go === 'function'")
            page.evaluate("() => { const s = document.getElementById('splash'); if (s) s.remove(); go('%s') }" % screen)
            page.wait_for_selector("#%s.on" % screen, state="visible")
            page.wait_for_timeout(700)
            for sel in SEL[screen]:
                print(sel, page.evaluate(
                    """(sel) => { const e = document.querySelector(sel); if (!e) return 'missing';
                       const r = e.getBoundingClientRect(), c = getComputedStyle(e);
                       return {x: Math.round(r.x), y: Math.round(r.y), w: Math.round(r.width),
                               h: Math.round(r.height), bg: c.backgroundColor, border: c.borderTopWidth + ' ' + c.borderTopColor,
                               radius: c.borderTopLeftRadius, pad: c.padding}; }""", sel))
            browser.close()
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
