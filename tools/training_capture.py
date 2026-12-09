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

SEED = """
() => {
  try {
    if (typeof addItem !== 'function' || typeof GIFTS === 'undefined' || !Array.isArray(GIFTS)) return 0;
    if (S.inv.length >= 4) return S.inv.length;
    GIFTS.filter(g => g && g.i != null).slice(0, 4).forEach(g => addItem(g, g.p || 10));
    return S.inv.length;
  } catch (e) { return -1; }
}
"""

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
    container = modal or screen
    if not page.locator(f"#{container}").count():
        raise RuntimeError("Screen container missing")
    if screen == "home":
        if page.locator("#home .epic-ban").count() < 2:
            raise RuntimeError("Home banners missing")
        # Exercise only a fresh isolated browser; never a server account.
        before = page.evaluate("JSON.stringify(S)")
        saved_before = page.evaluate("localStorage.getItem(CFG.STORAGE_KEY)")
        try:
            page.locator("#hMain [data-dep]").click()
            page.wait_for_selector("#infoM.on", state="visible", timeout=5000)
            if "no payment" not in page.locator("#infoB").inner_text():
                raise RuntimeError("Free bonus payment separation missing")
            page.locator("#rikiFreeWelcome").click()
            award = page.evaluate("S.rikiFreeWelcome")
            if not 10000 <= award <= 100000000:
                raise RuntimeError("Free bonus outside range")
            if not page.evaluate("JSON.parse(localStorage.getItem(CFG.STORAGE_KEY)).rikiFreeWelcome === S.rikiFreeWelcome"):
                raise RuntimeError("Free bonus was not persisted")
            if not page.locator("#rikiFreeWelcome").is_disabled():
                raise RuntimeError("Repeat free bonus enabled")
            page.keyboard.press("Escape")
            page.locator("#hMain [data-dep]").click()
            if not page.locator("#rikiFreeWelcome").is_disabled():
                raise RuntimeError("Bonus became claimable again")
            page.keyboard.press("Escape")
        finally:
            page.evaluate("""([state, stored]) => {
                clearTimeout(saveT); S = JSON.parse(state); renderBal();
                if (stored === null) localStorage.removeItem(CFG.STORAGE_KEY);
                else localStorage.setItem(CFG.STORAGE_KEY, stored);
            }""", [before, saved_before])
        page.wait_for_selector("#infoM.on", state="hidden", timeout=5000)
        page.locator("#home .epic-ban").first.click()
        page.wait_for_timeout(400)
        page.locator("nav [data-go=home]").click()
        page.wait_for_selector("#home.on", state="visible", timeout=5000)
    if screen == "pvphub":
        slots = page.locator("#pvphub .e-pv .slots .slot")
        if slots.count() and slots.count() < 6:
            raise RuntimeError("PvP hub slots incomplete")
        page.locator("nav [data-go=home]").click()
        page.wait_for_selector("#home.on", state="visible", timeout=5000)
        page.locator("#home [data-go=pvphub]").click()
        page.wait_for_selector("#pvphub.on", state="visible", timeout=5000)
    if screen == "playhub":
        cards = page.locator("#playhub .hubimg, #playhub .hubg .hub, #playhub [data-go=dice]")
        if cards.count() < 1:
            raise RuntimeError("Play hub cards missing")
        page.locator("#playhub [data-go=dice]").first.click()
        page.wait_for_selector("#dice.on", state="visible", timeout=5000)
        page.locator("nav [data-go=home]").click()
        page.wait_for_selector("#home.on", state="visible", timeout=5000)
    if screen == "earn":
        tab = page.locator("#earn .etabs button[data-e=ga]")
        if tab.count():
            tab.click()
            page.wait_for_timeout(300)
            page.locator("#earn .etabs button[data-e=earn]").click()
        page.locator("#earn .tk, #earn .gtabs, #earn .etabs").first.wait_for(state="visible", timeout=5000)
    if screen == "daily":
        if not page.locator("#daily .reel2 .tl").count() and not page.locator("#daily").inner_text().strip():
            raise RuntimeError("Daily content missing")
        page.locator("#dbGo, #dbCd").first.wait_for(state="visible", timeout=5000)
    if screen == "backpack":
        page.locator("#backpack .bpc").first.wait_for(state="visible", timeout=5000)
        if page.locator("#backpack .bpc .rp-anim").count() < 1:
            raise RuntimeError("Backpack gift animation layer missing")
    if screen == "invite":
        page.locator("#ivQ, #invite .q").first.click()
        page.wait_for_selector("#ivHow.on, #invite [role=dialog]", state="visible", timeout=5000)
        page.locator("#ivHow [data-close], #invite .ivok").first.click()
        page.wait_for_selector("#ivHow.on", state="hidden", timeout=5000)
    if screen == "profile":
        page.locator("#pfLang").click()
        page.wait_for_selector("#profile .lgdd.on", state="visible", timeout=5000)
        page.locator("#pfLang").click()
        page.wait_for_selector("#profile .lgdd.on", state="hidden", timeout=5000)
        # Restored reference layout: hero, VIP status, PLAYBONUS, VIP levels.
        # The custom stat cards were removed, so they must not come back.
        for sel in ("#profile .pfhero", "#profile .vipc", "#profile .pbc", "#profile .vipl"):
            if not page.locator(sel).count():
                raise RuntimeError(f"Profile block missing: {sel}")
        if page.locator("#profile .ref-stats").count():
            raise RuntimeError("Custom profile stat cards are present again")
    if screen == "leader":
        if "Server rankings are not connected" not in page.locator("#leader .lbc p").inner_text():
            raise RuntimeError("Virtual leaderboard must disclose its local data source")
        if page.locator("#leader #lbRows .lr").count() or page.locator("#leader .lbme").is_visible():
            raise RuntimeError("Virtual Guest must not appear as a public ranking")
        if not page.locator("#leader .riki-ranking-unavailable").is_visible():
            raise RuntimeError("Unavailable server ranking notice missing")
        page.locator("#lbQ").click()
        page.wait_for_selector("#infoM.on", state="visible", timeout=5000)
        if "server leaderboard" not in page.locator("#infoB").inner_text():
            raise RuntimeError("Virtual leaderboard help is misleading")
        page.keyboard.press("Escape")
        page.wait_for_selector("#infoM.on", state="hidden", timeout=5000)
    if screen == "settings":
        if not page.locator("#settings").inner_text().strip():
            raise RuntimeError("Settings content missing")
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
                                if page.evaluate("typeof window.go === 'function' && typeof LOCAL_POINTS_PREVIEW !== 'undefined' && document.querySelectorAll('.screen').length > 0"):
                                    break
                                page.wait_for_timeout(250)
                            else:
                                raise RuntimeError("Training frontend did not become ready")
                            if not page.evaluate("LOCAL_POINTS_PREVIEW && document.documentElement.dataset.rikiTraining==='isolated' && tg===null && !NET.on && CFG.CUR==='GRAM'"):
                                raise RuntimeError("Training isolation failed")
                            modal = "gdM" if screen in ("winner", "game-details") else "rwM" if screen == "rewards" else None
                            # Populated virtual inventory fixture: backpack, upgrade and
                            # game screens need items so animation layers can be checked.
                            if screen not in ("home", "settings", "daily", "earn", "invite", "leader"):
                                page.evaluate(SEED)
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
                                # Some checks navigate away (Play Hub opens Dice, then Home).
                                # Return to the captured screen so the shot is not misleading.
                                if not modal and screen in ("home", "playhub", "pvphub"):
                                    page.evaluate(GO, screen)
                                    page.wait_for_selector(f"#{screen}.on", state="visible", timeout=8000)
                                    page.wait_for_timeout(450)
                            row["overflow"] = page.evaluate(
                                "Math.max(document.body.scrollWidth, document.documentElement.scrollWidth) > innerWidth + 1")
                            # Diagnose the actual overflow elements, rather than only reporting a boolean.
                            if row["overflow"]:
                                row["overflow_elements"] = page.evaluate("""() => {
                                  const limit = document.documentElement.clientWidth;
                                  return Array.from(document.querySelectorAll('body *')).map(el => {
                                    const r = el.getBoundingClientRect();
                                    return {tag:el.tagName,id:el.id,cls:typeof el.className==='string'?el.className:'',left:Math.round(r.left),right:Math.round(r.right),width:Math.round(r.width),position:getComputedStyle(el).position};
                                  }).filter(r => r.width > 0 && (r.right > limit + 1 || r.left < -1))
                                  .sort((a,b) => Math.max(b.right-limit,-b.left)-Math.max(a.right-limit,-a.left)).slice(0,20);
                                }""")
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
            print(json.dumps({k: r.get(k) for k in ("width", "screen", "error", "errors", "missing", "overflow", "overflow_elements", "broken_images") if r.get(k)}))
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
