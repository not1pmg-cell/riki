"""Local visual smoke test for RIKI; never contacts a production bot or wallet."""
import argparse
import json
import threading
from http.server import ThreadingHTTPServer
from pathlib import Path

from local_points_preview import VisualTestHandler as Handler

WIDTHS = (320, 360, 375, 390, 412, 430, 768, 1024, 1440, 1920)
SCREENS = ("home", "playhub", "pvphub", "pvp", "tvt", "rocket", "upgrade",
           "backpack", "profile", "leader", "invite", "earn", "daily")


def run(output):
    from playwright.sync_api import sync_playwright

    output.mkdir(parents=True, exist_ok=True)
    shots, errors = [], []
    with ThreadingHTTPServer(("127.0.0.1", 0), Handler) as server:
        worker = threading.Thread(target=server.serve_forever, daemon=True)
        worker.start()
        origin = f"http://127.0.0.1:{server.server_port}"
        try:
            with sync_playwright() as p:
                browser = p.chromium.launch()
                try:
                    for width in WIDTHS:
                        context = browser.new_context(
                            viewport={"width": width, "height": 844 if width < 700 else 900},
                            reduced_motion="reduce",
                        )
                        context.route("**/*", lambda route: route.continue_() if route.request.url.startswith(origin + "/") else route.abort())
                        page = context.new_page()
                        page.on("pageerror", lambda exc: errors.append({"width": width, "js": str(exc)}))
                        page.on("response", lambda r: errors.append({"width": width, "status": r.status, "url": r.url}) if r.url.startswith(origin + "/") and r.status >= 400 and not r.url.endswith("/favicon.ico") else None)
                        try:
                            page.goto(origin + "/?practice=1", wait_until="domcontentloaded")
                            page.wait_for_function("typeof window.go === 'function' && CFG.CUR === 'GRAM' && document.querySelector('#hMain .bal small')?.textContent.includes('balance')", timeout=10000)
                            for screen in SCREENS:
                                try:
                                    page.evaluate("(id) => window.go(id)", screen)
                                    page.locator(f"#{screen}.on").wait_for(state="visible", timeout=5000)
                                    page.wait_for_timeout(250)
                                    if page.evaluate("Math.max(document.body.scrollWidth, document.documentElement.scrollWidth) > innerWidth + 1"):
                                        errors.append({"width": width, "screen": screen, "error": "horizontal overflow"})
                                    file = f"{width}-{screen}.png"
                                    page.screenshot(path=output / file, animations="disabled")
                                    shots.append(file)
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
            worker.join()
    report = {"captures": shots, "expected": len(WIDTHS) * len(SCREENS), "errors": errors}
    (output / "results.json").write_text(json.dumps(report, indent=2), encoding="utf-8")
    print(json.dumps(report, indent=2))
    return int(bool(errors) or len(shots) != report["expected"])


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--out", type=Path, default=Path("visual-results"))
    raise SystemExit(run(parser.parse_args().out))
