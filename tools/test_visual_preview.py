"""Run on a local checkout: pip install playwright; playwright install chromium.
Then: python tools/test_visual_preview.py --out /tmp/riki-screenshots
Only the localhost static Points server is used. No bot/wallet/database access.
"""
from __future__ import annotations

import argparse
import json
import threading
from pathlib import Path
from http.server import ThreadingHTTPServer

from points_preview import PreviewHandler

WIDTHS = (320, 360, 375, 390, 412, 430, 768, 1024, 1440, 1920)
SCREENS = ("home", "pvphub", "pvp", "tvt", "rocket", "backpack")


def open_screen(page, screen):
    # Use the app's own navigation and enter handlers, not a separate mock page.
    page.evaluate("(id) => window.go(id)", screen)
    page.locator(f"#{screen}.on").wait_for(state="visible", timeout=5000)
    page.wait_for_timeout(250)


def run(out: Path):
    from playwright.sync_api import sync_playwright

    out.mkdir(parents=True, exist_ok=True)
    errors = []
    captures = []
    with ThreadingHTTPServer(("127.0.0.1", 0), PreviewHandler) as server:
        thread = threading.Thread(target=server.serve_forever, daemon=True)
        thread.start()
        origin = f"http://127.0.0.1:{server.server_port}"
        try:
            with sync_playwright() as p:
                browser = p.chromium.launch(headless=True)
                try:
                    for width in WIDTHS:
                        height = 844 if width < 700 else 900
                        context = browser.new_context(viewport={"width": width, "height": height}, reduced_motion="reduce")
                        page = context.new_page()
                        page.on("pageerror", lambda exc: errors.append({"width": width, "js_error": str(exc)}))
                        page.on("response", lambda r: errors.append({"width": width, "status": r.status, "url": r.url}) if r.url.startswith(origin + "/") and r.status >= 400 and not r.url.endswith("/favicon.ico") else None)
                        try:
                            page.goto(origin, wait_until="domcontentloaded", timeout=15000)
                            page.wait_for_function("typeof window.go === 'function' && document.documentElement.classList.contains('riki-practice')", timeout=10000)
                            for screen in SCREENS:
                                try:
                                    open_screen(page, screen)
                                    overflow = page.evaluate("Math.max(document.documentElement.scrollWidth, document.body.scrollWidth) > innerWidth + 1")
                                    if overflow:
                                        errors.append({"width": width, "screen": screen, "error": "horizontal overflow"})
                                    filename = f"{width}-{screen}.png"
                                    page.screenshot(path=out / filename, animations="disabled", timeout=10000)
                                    captures.append(filename)
                                except Exception as exc:
                                    errors.append({"width": width, "screen": screen, "error": str(exc)})
                        except Exception as exc:
                            errors.append({"width": width, "error": str(exc)})
                        finally:
                            context.close()
                finally:
                    browser.close()
        finally:
            server.shutdown()
            thread.join()
    result = {"screenshots": captures, "errors": errors, "expected_screenshots": len(WIDTHS) * len(SCREENS)}
    (out / "results.json").write_text(json.dumps(result, indent=2), encoding="utf-8")
    print(json.dumps(result, indent=2))
    return 1 if errors or len(captures) != result["expected_screenshots"] else 0


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--out", type=Path, default=Path("visual-results"))
    raise SystemExit(run(parser.parse_args().out))
