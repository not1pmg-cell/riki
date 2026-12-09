#!/usr/bin/env python3
"""Read-only check of the deployed virtual Mini App."""
import sys

from playwright.sync_api import sync_playwright

URL = "https://riki-simulation-i836gd-preview.freebuff.site/?practice=1"


def main():
    with sync_playwright() as p:
        browser = p.chromium.launch()
        page = browser.new_context(viewport={"width": 390, "height": 844}, is_mobile=True,
                                   has_touch=True, reduced_motion="reduce").new_page()
        errors = []
        page.on("pageerror", lambda exc: errors.append(str(exc)))
        page.goto(URL, wait_until="domcontentloaded")
        page.wait_for_function("() => typeof window.go === 'function' && LOCAL_POINTS_PREVIEW")
        print("training flag", page.evaluate("document.documentElement.dataset.rikiTraining"))
        css = page.evaluate("() => [...document.styleSheets].map(s => { try { return [...s.cssRules].map(r => r.cssText).join('') } catch (e) { return '' } }).join('')")
        flat = css.replace(" ", "").replace("\n", "")
        for probe in (".t2c{", "height:53px", "#dice.dc3-chc",
                      "#dice.on", "margin-top:50px", "#tvt#tvArena",
                      "margin-left:-9px"):
            print(note := ("css has " + probe), probe in flat)
        build = page.evaluate("() => fetch('build.json').then(r => r.ok ? r.json() : null).catch(() => null)")
        print("build.json", build)
        page.evaluate("() => { const s = document.getElementById('splash'); if (s) s.remove(); go('dice') }")
        page.wait_for_selector("#dice.on", state="visible")
        page.wait_for_timeout(800)
        box = page.evaluate("() => { const r = document.querySelector('#dice .dc3-chc').getBoundingClientRect(); return [Math.round(r.x), Math.round(r.y), Math.round(r.width), Math.round(r.height)] }")
        print("chance card", box)
        print("profile stats", page.evaluate("document.querySelectorAll('#profile .ref-stats').length"))
        page.evaluate("() => go('plinko')")
        page.wait_for_selector("#plinko.on", state="visible")
        page.wait_for_timeout(500)
        print("plinko board", page.evaluate("() => { const r = document.querySelector('#plinko .plboard').getBoundingClientRect(); return [Math.round(r.x), Math.round(r.y), Math.round(r.width)] }"))
        page.evaluate("() => go('tvt')")
        page.wait_for_selector("#tvt.on", state="visible")
        page.wait_for_timeout(500)
        print("tvt arena", page.evaluate("() => { const r = document.querySelector('#tvt #tvArena').getBoundingClientRect(); return [Math.round(r.x), Math.round(r.width)] }"))
        page.evaluate("() => go('home')")
        page.wait_for_selector("#home.on", state="visible")
        page.wait_for_timeout(600)
        page.screenshot(path=sys.argv[1] if len(sys.argv) > 1 else "visual-audit/deployed-home.png")
        print("errors", errors)
        browser.close()
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
