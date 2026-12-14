"""Capture and smoke-test the 23 training screens (23 x 4 = 92 checks).

Runs the same screens, fixtures and isolation checks as the CI job, but with a
navigation timeout per page so a slow asset can never stall the run. The 390
capture uses 390x766: the reference frames are 588x1280 minus Telegram's
header, which is exactly 390x766 at the reference scale, so the pixel diff
compares like with like.

All balances, gifts, history and daily rewards are isolated browser fixtures.
"""
import argparse
import json
import shutil
import threading
from http.server import ThreadingHTTPServer
from pathlib import Path

from local_points_preview import VisualTestHandler as Handler

SCREENS = ("home", "playhub", "race", "rocket", "pvphub", "pvp", "tvt", "upgrade",
           "mines", "spins", "plinko", "dice", "crafts", "backpack", "invite",
           "leader", "earn", "profile", "daily", "settings", "winner", "rewards",
           "game-details")

VIEWPORTS = ((360, 800), (390, 844), (430, 932), (1280, 800))

# Use the same hash router and controls as the deployed client.
SCENES = {
    "home": ("", "PLAY HUB"), "playhub": ("play-hub", "Choose a dream gift"),
    "race": ("race", "Gift Race"), "rocket": ("crash", "Place bet"),
    "pvphub": ("pvp", "Winner takes all"), "pvp": ("pvp/classic", "Join the Battle"),
    "tvt": ("pvp/tvt", "Join Ice"), "upgrade": ("upgrade", "Choose Target"),
    "mines": ("mines", "Enter a bet amount"), "spins": ("spins", "Buy Features"),
    "plinko": ("plinko", "Medium"), "dice": ("dice", "Chance Of Winning"),
    "crafts": ("contracts", "Craft Slots"), "backpack": ("backpack", "Your Gifts"),
    "invite": ("invite", "Invite Friends"), "leader": ("leaderboard", "Preparing New Cycle"),
    "earn": ("giveaway", "Giveaways"), "profile": ("user/settings", "VIP-STATUS"),
    "settings": ("user/settings", "VIP-STATUS"), "daily": ("open-daily/232", "Daily Rewards"),
    "winner": ("pvp/classic", "Join the Battle"), "rewards": ("open-daily/232", "Daily Rewards"),
    "game-details": ("pvp/classic", "Join the Battle"),
}


def show(page, screen, check):
    path, label = SCENES[screen]
    page.evaluate('route => location.hash = "#/" + route', path)
    page.get_by_text(label, exact=False).first.wait_for(timeout=6000)
    if screen in ("winner", "game-details"):
        page.get_by_label("History", exact=True).first.click()
        page.get_by_text("#12345", exact=True).last.click()
        page.get_by_text("Winner", exact=True).last.wait_for(timeout=5000)
        if screen == "game-details":
            page.get_by_text("Players (2)", exact=True).last.click()
    if screen == "settings":
        page.get_by_label("Language: EN").click()
    if screen == "rewards":
        page.get_by_role("button", name="Open Daily Box").first.click()
        page.get_by_text("Skip Animation", exact=True).first.click()
        page.get_by_role("button", name="Continue").first.wait_for(timeout=6500)
    if not check:
        return
    if screen == "rocket":
        rocket = page.locator(".rk")
        rocket.get_by_role("button", name="Place bet", exact=True).first.click(timeout=4000)
        rocket.get_by_role("button", name="GRAM", exact=True).first.click(timeout=3000)
        rocket.get_by_placeholder("GRAM amount").first.wait_for(timeout=2000)
        rocket.get_by_role("button", name="Gifts", exact=True).first.click()
        rocket.get_by_role("button", name="Close", exact=True).last.click(timeout=3000)
        rocket.get_by_text("Astro", exact=True).first.wait_for(timeout=2000)
        page.wait_for_function("""() => {
            const root = document.querySelector('.rk').shadowRoot;
            const avatars = root.querySelectorAll('img[src*="home-pvp-ava-"]');
            return avatars.length >= 3 && [...avatars].every(img => img.naturalWidth > 0);
        }""", timeout=4000)
    if screen in ("pvp", "tvt"):
        button = page.get_by_role("button", name="Gifts", exact=True).first
        if not button.is_enabled():
            raise RuntimeError("Gift selection unavailable")
    if screen == "backpack":
        page.get_by_text("Withdraw", exact=True).first.wait_for(timeout=4500)
        if page.get_by_text("Sell for", exact=False).count() != 4:
            raise RuntimeError("Backpack fixture incomplete")
    if screen == "earn":
        page.get_by_role("button", name="Giveaways", exact=True).first.click()
        page.get_by_role("button", name="Earn", exact=True).first.click()
        for title in ("Open 3 Farm Boxes with a x50 boost", "Open the app", "Complete 25 limited tasks"):
            page.get_by_text(title, exact=True).first.wait_for(timeout=4500)
        page.get_by_role("button", name="Go", exact=True).first.click(timeout=3500)
        page.get_by_text("Farm Box", exact=True).first.wait_for(timeout=4500)
        page.evaluate('location.hash = "#/giveaway"')
        page.get_by_text("Open the app", exact=True).first.wait_for(timeout=4500)

    if screen in ("playhub", "pvphub", "home"):
        label = {"playhub": "Dice", "pvphub": "PvP", "home": "PLAY HUB"}[screen]
        dest = {"playhub": "Chance Of Winning", "pvphub": "Join the Battle", "home": "Choose a dream gift"}[screen]
        page.get_by_text(label, exact=True).first.click(timeout=3800)
        page.get_by_text(dest, exact=False).first.wait_for(timeout=4500)
        page.evaluate('route => location.hash = "#/" + route', path)
        page.get_by_text(SCENES[screen][1], exact=False).first.wait_for(timeout=4500)
    if screen == "invite":
        page.get_by_label("How the referral program works").first.click()
        page.wait_for_timeout(250)
        if page.get_by_text("Got it", exact=True).count():
            page.get_by_text("Got it", exact=True).last.click()


def run(output, viewports, shots_only, screens=None, reference_states=False):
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
                browser = p.chromium.launch(executable_path=shutil.which("chromium"))
                for width, height in viewports:
                    for screen in selected:
                        context = browser.new_context(viewport={"width": width, "height": height},
                                                      is_mobile=width < 700, has_touch=width < 700,
                                                      reduced_motion="reduce")
                        def isolated(route):
                            url = route.request.url
                            if not url.startswith(origin + "/") or "/api/" in url:
                                return route.abort()
                            if screen in ("game-details", "winner") and url.endswith("/js/bridge.js"):
                                response = route.fetch()
                                body = response.text().replace("const records = (await liveRead('pvp')).hist || []",
                                                               "const records = window.historyFixture")
                                return route.fulfill(response=response, body=body)
                            return route.continue_()
                        context.route("**/*", isolated)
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
                            empty = reference_states and screen == "backpack"
                            url = origin + "/index.html?practice=1" + ("&inventory=empty" if empty else "")
                            page.goto(url, wait_until="domcontentloaded")
                            page.wait_for_selector("#root button", timeout=9000)
                            if not page.evaluate("""document.documentElement.dataset.rikiTraining==='isolated'
                                  && !window.Telegram?.WebApp && !new URLSearchParams(location.search).has('api')
                                  && !!window.historyFixture && !!localStorage.getItem('riki_v5')"""):
                                raise RuntimeError("Training isolation failed")
                            target = "root"
                            show(page, screen, not shots_only)
                            page.wait_for_timeout(550)
                            if empty:
                                page.get_by_text("Your backpack is empty").first.wait_for(timeout=4000)
                                row["fixture"] = "empty-backpack"
                            if "unhandled error" in page.locator("body").inner_text().lower():
                                raise RuntimeError("Application error boundary is visible")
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
    parser.add_argument("--reference-states", action="store_true", help="use known reference-compatible states for image capture")
    args = parser.parse_args()
    if args.reference_states and not args.shots_only:
        parser.error("--reference-states requires --shots-only")
    pairs = tuple(tuple(int(n) for n in part.lower().split("x")) for part in args.viewports.split(","))
    subset = [s.strip() for s in args.screens.split(",") if s.strip()]
    raise SystemExit(run(args.out, pairs, args.shots_only, subset, args.reference_states))
