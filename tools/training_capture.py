"""Capture and smoke-test the 23 training screens (23 x 4 = 92 checks).

Runs the same screens, fixtures and isolation checks as the CI job, but with a
navigation timeout per page so a slow asset can never stall the run. The 390
capture uses 390x766: the reference frames are 588x1280 minus Telegram's
header, which is exactly 390x766 at the reference scale, so the pixel diff
compares like with like.

Read-only: no round, balance, wallet or API is touched.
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

VIEWPORTS = ((360, 800), (390, 844), (430, 932), (1280, 800))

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


def check(page, screen, modal):
    """Interaction checks that mirror the CI harness per screen."""
    if screen in ("backpack", "invite", "profile", "earn", "daily", "home", "playhub", "pvphub"):
        if not page.locator(f"#{screen}[data-react-mounted='1']").count():
            raise RuntimeError("Expected React-owned route")
    if screen == "home":
        if page.locator("#home .epic-ban video.bv").count() != 3:
            raise RuntimeError("Home banners not rendered by React")
        page.locator("#home .epic-ban[data-go=playhub]").click()
        page.wait_for_selector("#playhub.on", state="visible", timeout=5000)
        page.locator("nav [data-go=home]").click()
        page.wait_for_selector("#home.on", state="visible", timeout=5000)
    if screen == "pvphub":
        if page.locator("#pvphub .e-pv .slots .slot").count() < 6:
            raise RuntimeError("PvP hub slots not rendered by React")
        page.locator("#pvphub .e-pv").click()
        page.wait_for_selector("#pvp.on", state="visible", timeout=5000)
        page.locator("nav [data-go=home]").click()
        page.locator("#home [data-go=pvphub]").click()
        page.wait_for_selector("#pvphub.on", state="visible", timeout=5000)
    if screen == "playhub":
        if page.locator("#playhub .hubimg").count() != 7:
            raise RuntimeError("Play hub cards not rendered by React")
        page.locator("#playhub [data-go=dice]").click()
        page.wait_for_selector("#dice.on", state="visible", timeout=5000)
        page.locator("nav [data-go=home]").click()
        page.locator("#home [data-go=playhub]").click()
        page.wait_for_selector("#playhub.on", state="visible", timeout=5000)
    if screen == "earn":
        page.locator("#earn .etabs button[data-e=ga]").click()
        page.locator("#earn .gtabs").wait_for(state="visible", timeout=5000)
        page.locator("#earn .etabs button[data-e=earn]").click()
        page.locator("#earn .tk").first.wait_for(state="visible", timeout=5000)
    if screen == "daily":
        if page.locator("#daily .reel2 .tl").count() < 14:
            raise RuntimeError("Daily reel not rendered by React")
        page.locator("#dbGo, #dbCd").first.wait_for(state="visible", timeout=5000)
    if screen == "backpack":
        page.locator("#backpack [data-go=home]").wait_for(state="visible", timeout=5000)
    if screen == "invite":
        page.locator("#invite .q").click()
        page.locator("#invite [role=dialog]").wait_for(state="visible", timeout=5000)
        page.locator("#invite .ivok").click()
        page.locator("#invite [role=dialog]").wait_for(state="hidden", timeout=5000)
    if screen == "profile":
        button = page.locator("#profile .pfc.l")
        previous = button.get_attribute("aria-pressed")
        button.click()
        page.wait_for_selector(f"#profile .pfc.l[aria-pressed='{'false' if previous == 'true' else 'true'}']", timeout=5000)
        button.click()
        page.wait_for_selector(f"#profile .pfc.l[aria-pressed='{previous}']", timeout=5000)
        page.locator("#profile [data-go=settings]").click()
        page.wait_for_selector("#settings.on", state="visible", timeout=5000)
        page.locator("#settings [data-go=profile]").click()
        page.wait_for_selector("#profile.on", state="visible", timeout=5000)
    if screen == "settings":
        page.locator("#settings [data-build]").wait_for(state="visible", timeout=5000)
        for _ in range(60):
            build = page.get_attribute("#settings [data-build]", "data-build") or ""
            if len(build) == 40 and all(c in "0123456789abcdef" for c in build):
                break
            page.wait_for_timeout(100)
        else:
            raise RuntimeError("Build SHA unavailable")
        page.locator("#settings input[type=checkbox]").check()
        if not page.evaluate("document.documentElement.classList.contains('riki-training-reduced')"):
            raise RuntimeError("Reduced motion toggle did not apply")
        page.locator("#settings input[type=checkbox]").uncheck()
    if screen == "home":
        page.locator("nav [data-go=backpack]").click()
        page.wait_for_selector("#backpack.on", state="visible", timeout=5000)
        page.locator("nav [data-go=home]").click()
        page.wait_for_selector("#home.on", state="visible", timeout=5000)
    if modal == "rwM":
        if "GRAM" not in page.locator("#rwB").inner_text():
            raise RuntimeError("Reward label is not GRAM")
    if modal == "gdM":
        if "Rewards" not in page.locator("#gdB").inner_text():
            raise RuntimeError("Reward list not rendered")


def run(output, viewports, shots_only, screens=None):
    selected = tuple(screens) if screens else SCREENS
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
                for width, height in viewports:
                    for screen in selected:
                        context = browser.new_context(viewport={"width": width, "height": height},
                                                      is_mobile=width < 700, has_touch=width < 700,
                                                      reduced_motion="reduce")
                        context.route("**/*", lambda route: route.continue_()
                                      if route.request.url.startswith(origin + "/") else route.abort())
                        page = context.new_page()
                        page.set_default_timeout(15000)
                        page.set_default_navigation_timeout(20000)
                        errors, missing = [], []
                        page.on("pageerror", lambda exc: errors.append(str(exc)))
                        page.on("response", lambda r: missing.append(f"{r.url} {r.status}")
                                if r.url.startswith(origin + "/") and r.status >= 400
                                and not r.url.endswith("/favicon.ico") else None)
                        row = {"width": width, "height": height, "screen": screen}
                        try:
                            page.goto(origin + "/index.html?practice=1", wait_until="domcontentloaded")
                            for _ in range(120):
                                if page.evaluate("typeof window.go === 'function' && window.__rikiTrainingReact === true"):
                                    break
                                page.wait_for_timeout(250)
                            else:
                                raise RuntimeError("Training React mount timed out")
                            if not page.evaluate("LOCAL_POINTS_PREVIEW && document.documentElement.dataset.rikiTraining==='isolated' && tg===null && !NET.on && CFG.CUR==='GRAM'"):
                                raise RuntimeError("Training isolation failed")
                            modal = "gdM" if screen in ("winner", "game-details") else "rwM" if screen == "rewards" else None
                            page.evaluate(GO, screen)
                            target = modal or screen
                            page.wait_for_selector(f"#{target}.on", state="visible", timeout=8000)
                            # The transition overlay ("Checking system status...") fades out;
                            # screenshots must not catch it half-visible.
                            for _ in range(40):
                                if page.evaluate("() => !document.querySelector('#offLv.on, #splash.on')"):
                                    break
                                page.wait_for_timeout(100)
                            page.wait_for_timeout(600)
                            # Offscreen lazy images may never start loading, so the wait is
                            # capped: the screenshot must not depend on unrelated lazy art.
                            page.evaluate("(sel)=>Promise.race([Promise.all([...document.querySelectorAll(sel+' img')].filter(i=>!i.complete && i.loading!=='lazy').map(i=>new Promise(r=>{i.onload=i.onerror=r}))), new Promise(r=>setTimeout(r,2500))])", f"#{target}")
                            page.wait_for_timeout(150)
                            if not shots_only:
                                check(page, screen, modal)
                            row["overflow"] = page.evaluate(
                                "Math.max(document.body.scrollWidth, document.documentElement.scrollWidth) > innerWidth + 1")
                            # An image is broken only when it finished loading
                            # but decoded to nothing; lazy/hidden images are skipped.
                            row["broken_images"] = page.evaluate(
                                "(sel)=>Promise.all([...document.querySelectorAll(sel+' img')].filter(i=>i.currentSrc&&i.complete&&!i.naturalWidth).map(i=>fetch(i.getAttribute('src')).then(r=>r.ok?null:i.getAttribute('src'))))",
                                f"#{target}")
                            page.screenshot(path=output / f"{width}-{screen}.png", animations="disabled")
                            row["captured"] = True
                        except Exception as exc:
                            row["captured"] = False
                            row["error"] = str(exc)
                        finally:
                            row["errors"] = errors
                            row["missing"] = sorted(set(missing))
                            results.append(row)
                            context.close()
                browser.close()
        finally:
            server.shutdown()
            worker.join()

    clean = [r for r in results if r.get("captured") and not r["errors"] and not r["missing"]
             and not r.get("overflow") and not r.get("broken_images")]
    report = {"checks": len(results), "clean": len(clean), "results": results}
    (output / "capture-results.json").write_text(json.dumps(report, indent=2), encoding="utf-8")
    print(f"captured {sum(1 for r in results if r.get('captured'))}/{len(results)}; clean {len(clean)}/{len(results)}")
    for r in results:
        if r not in clean:
            print(json.dumps({k: r.get(k) for k in ("width", "screen", "error", "errors", "missing", "overflow", "broken_images") if r.get(k)}))
    return 0 if len(clean) == len(results) else 1


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--out", type=Path, default=Path("visual-audit"))
    parser.add_argument("--viewports", default="390x766",
                        help="e.g. 390x766 or 360x800,390x844,430x932,1280x800")
    parser.add_argument("--shots-only", action="store_true", help="skip interaction checks")
    parser.add_argument("--screens", default="", help="comma-separated subset of screens, e.g. pvphub,pvp")
    args = parser.parse_args()
    pairs = tuple(tuple(int(n) for n in part.lower().split("x")) for part in args.viewports.split(","))
    subset = [s.strip() for s in args.screens.split(",") if s.strip()]
    raise SystemExit(run(args.out, pairs, args.shots_only, subset))
