"""Capture the 23 training screens at 390px for pixel comparison.

Local mirror of the CI capture job (same screens, same fixtures, same
isolation checks). Saves visual-audit/390-<screen>.png for
tools/training_pixel_diff.py. Read-only: no round, balance or API is touched.
"""
import argparse
import json
import threading
from http.server import ThreadingHTTPServer
from pathlib import Path

from local_points_preview import Handler

SCREENS = ("home", "playhub", "race", "rocket", "pvphub", "pvp", "tvt", "upgrade",
           "mines", "spins", "plinko", "dice", "crafts", "backpack", "invite",
           "leader", "earn", "profile", "daily", "settings", "winner", "rewards",
           "game-details")

GO = """
(id) => {
  if (id === 'winner' || id === 'game-details') {
    window.go('pvp');
    window.pvGameSheet({ id:'TRAINING-FIXTURE', tot:10, ton:10, wuid:'fixture-a', ch:50,
      pl:[{uid:'fixture-a',name:'Example player A',amt:5,ton:5,gifts:[]},
          {uid:'fixture-b',name:'Example player B',amt:5,ton:5,gifts:[]}] },
      id === 'winner' ? 'Winner' : 'Game details');
  } else if (id === 'rewards') { window.go('daily'); window.RIKI_RW('box', null, 5); }
  else if (id !== 'home') window.go(id);
}
"""


def run(output, width, height):
    from playwright.sync_api import sync_playwright

    output.mkdir(parents=True, exist_ok=True)
    results = []
    with ThreadingHTTPServer(("127.0.0.1", 0), Handler) as server:
        worker = threading.Thread(target=server.serve_forever, daemon=True)
        worker.start()
        origin = f"http://127.0.0.1:{server.server_port}"
        try:
            with sync_playwright() as p:
                browser = p.chromium.launch()
                context = browser.new_context(viewport={"width": width, "height": height},
                                              is_mobile=width < 700, has_touch=width < 700,
                                              reduced_motion="reduce")
                context.route("**/*", lambda route: route.continue_()
                              if route.request.url.startswith(origin + "/") else route.abort())
                page = context.new_page()
                errors = []
                page.on("pageerror", lambda exc: errors.append(str(exc)))
                page.goto(origin + "/index.html?practice=1", wait_until="domcontentloaded", timeout=30000)
                # CSP forbids eval, so poll the flag instead of wait_for_function.\n                for _ in range(60):\n                    if page.evaluate("typeof window.go === 'function' && window.__rikiTrainingReact === true"):\n                        break\n                    page.wait_for_timeout(250)\n                else:\n                    raise RuntimeError("Training React mount timed out")
                isolated = page.evaluate("LOCAL_POINTS_PREVIEW && document.documentElement.dataset.rikiTraining==='isolated' && tg===null && !NET.on && CFG.CUR==='GRAM'")
                if not isolated:
                    raise RuntimeError("Training isolation failed")
                for screen in SCREENS:
                    page.evaluate(GO, screen)
                    target = "gdM" if screen in ("winner", "game-details") else "rwM" if screen == "rewards" else screen
                    page.wait_for_selector("#" + target + ".on", state="visible", timeout=8000)
                    page.wait_for_timeout(700)
                    overflow = page.evaluate("Math.max(document.body.scrollWidth, document.documentElement.scrollWidth) > innerWidth + 1")
                    page.screenshot(path=output / f"{width}-{screen}.png", animations="disabled", timeout=20000)
                    results.append({"screen": screen, "captured": True, "overflow": overflow})
                    if target != screen:
                        page.locator("#" + target + " [data-close]").first.click()
                        page.wait_for_selector("#" + target + ".on", state="hidden", timeout=5000)
                results.append({"page_errors": errors})
                browser.close()
        finally:
            server.shutdown()
            worker.join()
    report = {"width": width, "height": height, "screens": len(SCREENS), "results": results}
    (output / "capture-results.json").write_text(json.dumps(report, indent=2), encoding="utf-8")
    captured = sum(1 for r in results if r.get("captured"))
    print(f"captured {captured}/{len(SCREENS)}; overflow {sum(1 for r in results if r.get('overflow'))}; errors {len(results[-1]['page_errors'])}")
    for r in results:
        if r.get("overflow"):
            print("overflow:", r["screen"])
    return 0 if captured == len(SCREENS) else 1


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--out", type=Path, default=Path("visual-audit"))
    parser.add_argument("--width", type=int, default=390)
    parser.add_argument("--height", type=int, default=844)
    args = parser.parse_args()
    raise SystemExit(run(args.out, args.width, args.height))
