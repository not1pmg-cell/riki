"""Safely audit the supplied RIKI bundles and the active local app.

Browser checks use fresh contexts and block all non-local requests. They test
module loading, not payment, wallet, backend, or complete screen behavior.
Run: python tools/audit_reference_modules.py --browser --app
"""
from __future__ import annotations

import argparse
from datetime import datetime, timezone
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
import hashlib
from pathlib import Path
import re
import sys
import threading
from urllib.parse import urlparse

ROOT = Path(__file__).resolve().parent.parent
REFERENCE = ROOT / "reference_files" / "assets"
ASSETS = ROOT / "assets"
REPORT = ROOT / "reference_files" / "MODULE_AUDIT.md"
RELATIVE_JS = re.compile(r"""["']\./([^"'\s]+\.js)["']""")
SCREEN_IDS = re.compile(r'<section\b[^>]*\bclass="[^"]*\bscreen\b[^"]*"[^>]*\bid="([^"]+)"')


class Handler(SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=str(ROOT), **kwargs)

    def do_GET(self):
        if urlparse(self.path).path == "/__module_probe__":
            body = b"<!doctype html><meta charset=utf-8><div id=root></div>"
            self.send_response(200)
            self.send_header("Content-Type", "text/html; charset=utf-8")
            self.send_header("Content-Length", str(len(body)))
            self.end_headers()
            self.wfile.write(body)
            return
        super().do_GET()

    def log_message(self, _format, *_args):
        pass

    def copyfile(self, source, outputfile):
        try:
            super().copyfile(source, outputfile)
        except OSError as error:
            if getattr(error, "winerror", None) not in (10053, 10054) and not isinstance(
                error, (BrokenPipeError, ConnectionAbortedError, ConnectionResetError)
            ):
                raise

    def handle_error(self, request, client_address):
        error = sys.exc_info()[1]
        if isinstance(error, (BrokenPipeError, ConnectionAbortedError, ConnectionResetError)):
            return
        super().handle_error(request, client_address)


def static_audit():
    files = sorted(path for path in REFERENCE.iterdir() if path.is_file())
    names = {path.name for path in files}
    checksums = {}
    dependencies = {}
    for path in files:
        deployed = ASSETS / path.name
        checksums[path.name] = (
            deployed.is_file()
            and hashlib.sha256(path.read_bytes()).digest()
            == hashlib.sha256(deployed.read_bytes()).digest()
        )
        if path.suffix == ".js":
            dependencies[path.name] = sorted(
                set(RELATIVE_JS.findall(path.read_text(encoding="utf-8-sig", errors="replace")))
            )

    pending = [path.name for path in files if path.suffix == ".js"]
    visited = set()
    missing = set()
    graph = {}
    while pending:
        name = pending.pop()
        if name in visited:
            continue
        visited.add(name)
        path = ASSETS / name
        if not path.is_file() or path.stat().st_size == 0:
            missing.add(name)
            continue
        children = sorted(
            set(RELATIVE_JS.findall(path.read_text(encoding="utf-8-sig", errors="replace")))
        )
        graph[name] = children
        pending.extend(dependency for dependency in children if dependency not in visited)
    module_missing = {}
    for path in files:
        if path.suffix != ".js":
            continue
        reached = set()
        pending = list(graph.get(path.name, []))
        checked = set()
        while pending:
            dependency = pending.pop()
            if dependency in checked:
                continue
            checked.add(dependency)
            if dependency in missing:
                reached.add(dependency)
            else:
                pending.extend(graph.get(dependency, []))
        module_missing[path.name] = sorted(reached)
    return files, dependencies, checksums, visited, missing, names, module_missing


def run_browser(files, test_modules, test_app):
    from playwright.sync_api import sync_playwright

    server = ThreadingHTTPServer(("127.0.0.1", 0), Handler)
    thread = threading.Thread(target=server.serve_forever, daemon=True)
    thread.start()
    origin = "http://127.0.0.1:%d" % server.server_port
    results = {}
    blocked = set()
    app_results = {}
    try:
        with sync_playwright() as playwright:
            browser = playwright.chromium.launch(headless=True)

            for path in files if test_modules else ():
                context = browser.new_context(viewport={"width": 1280, "height": 800})

                def guard(route):
                    request_url = urlparse(route.request.url)
                    if request_url.netloc != urlparse(origin).netloc:
                        blocked.add(request_url.netloc)
                        route.abort()
                    elif request_url.path.startswith(("/api/", "/wallet/", "/payments/")):
                        route.abort()
                    else:
                        route.continue_()

                context.route("**/*", guard)
                context.route_web_socket("**/*", lambda websocket: websocket.close())
                page = context.new_page()
                errors = []
                page.on("pageerror", lambda error: errors.append(str(error).splitlines()[0]))
                page.goto(origin + "/__module_probe__", wait_until="domcontentloaded")
                if path.suffix == ".js":
                    outcome = page.evaluate(
                        """async (url) => {
                          try {
                            const module = await import(url);
                            return {ok: true, exports: Object.keys(module).sort(),
                              rootChildren: document.getElementById('root')?.childElementCount || 0};
                          } catch (error) {
                            return {ok: false, error: String(error?.stack || error)};
                          }
                        }""",
                        "/assets/" + path.name,
                    )
                else:
                    outcome = page.evaluate(
                        """(url) => new Promise(resolve => {
                          const link = document.createElement('link');
                          link.rel = 'stylesheet';
                          link.href = url;
                          link.onload = () => {
                            let rules = null;
                            try { rules = link.sheet?.cssRules?.length ?? null; } catch (_) {}
                            resolve({ok: !!link.sheet, rules});
                          };
                          link.onerror = () => resolve({ok: false, error: 'stylesheet load failed'});
                          document.head.appendChild(link);
                          setTimeout(() => resolve({ok: false, error: 'stylesheet load timeout'}), 8000);
                        })""",
                        "/assets/" + path.name,
                    )
                page.wait_for_timeout(100)
                if path.name == "main-C7ry6fwC.js":
                    outcome["rootChildren"] = page.locator("#root").evaluate("el => el.childElementCount")
                outcome["pageErrors"] = errors[:4]
                results[path.name] = outcome
                context.close()

            if test_app:
                for width, height in ((390, 844), (1280, 800)):
                    context = browser.new_context(viewport={"width": width, "height": height})

                    def app_guard(route):
                        request_url = urlparse(route.request.url)
                        if request_url.netloc != urlparse(origin).netloc:
                            blocked.add(request_url.netloc)
                            route.abort()
                        elif request_url.path.startswith(("/api/", "/wallet/", "/payments/")):
                            route.abort()
                        else:
                            route.continue_()

                    context.route("**/*", app_guard)
                    context.route_web_socket("**/*", lambda websocket: websocket.close())
                    page = context.new_page()
                    errors = []
                    page.on("pageerror", lambda error: errors.append(str(error).splitlines()[0]))
                    page.goto(origin + "/index.html", wait_until="domcontentloaded", timeout=30000)
                    page.wait_for_timeout(1600)
                    screen_ids = SCREEN_IDS.findall((ROOT / "index.html").read_text(encoding="utf-8"))
                    route_results = {}
                    overflow_screens = []
                    for screen_id in screen_ids:
                        try:
                            outcome = page.evaluate(
                                """id => {
                                  if (typeof go !== 'function') return {mounted: false, overflow: false};
                                  go(id);
                                  return {
                                    mounted: !!document.querySelector('.screen.on#' + CSS.escape(id)),
                                    overflow: Math.max(document.documentElement.scrollWidth,
                                      document.body.scrollWidth) > innerWidth + 1
                                  };
                                }""",
                                screen_id,
                            )
                            route_results[screen_id] = bool(outcome["mounted"])
                            if outcome["overflow"]:
                                overflow_screens.append(screen_id)
                        except Exception as error:
                            route_results[screen_id] = "ERROR: " + str(error).splitlines()[0]
                    overflow = bool(overflow_screens)
                    page.evaluate("go('settings')")
                    mode_labels = page.evaluate(
                        """() => {
                          const text = document.body.innerText.toLowerCase();
                          return {previewTextAbsent: !text.includes('preview'),
                            simulationTextAbsent: !text.includes('simulation')};
                        }"""
                    )
                    nav = {}
                    for screen_id in ("backpack", "invite", "home", "leader", "earn"):
                        locator = page.locator('nav [data-go="' + screen_id + '"]')
                        if locator.count():
                            try:
                                locator.click(timeout=2000)
                                nav[screen_id] = page.locator(".screen.on").get_attribute("id") == screen_id
                            except Exception as error:
                                nav[screen_id] = "ERROR: " + str(error).splitlines()[0]
                    route_errors = list(errors)
                    context.close()
                    context = browser.new_context(viewport={"width": width, "height": height})
                    context.route("**/*", app_guard)
                    context.route_web_socket("**/*", lambda websocket: websocket.close())
                    page = context.new_page()
                    menu_errors = []
                    page.on("pageerror", lambda error: menu_errors.append(str(error).splitlines()[0]))
                    page.goto(origin + "/index.html", wait_until="domcontentloaded", timeout=30000)
                    page.wait_for_timeout(1600)
                    menus = {}
                    page.evaluate("go('mines')")
                    try:
                        page.locator("#hTop").click(timeout=2000)
                        nav["headerLeaderboard"] = page.locator(".screen.on").get_attribute("id") == "leader"
                    except Exception as error:
                        nav["headerLeaderboard"] = "ERROR: " + str(error).splitlines()[0]
                    page.evaluate("go('mines')")
                    for button_id, modal_id in (("hHelp", "howM"), ("hHist", "pfM")):
                        try:
                            page.locator("#" + button_id).click(timeout=2000)
                            menus[button_id] = page.locator("#" + modal_id).evaluate(
                                "el => el.classList.contains('on')"
                            )
                            page.locator("#" + modal_id + " [data-close]").click(timeout=2000)
                        except Exception as error:
                            menus[button_id] = "ERROR: " + str(error).splitlines()[0]
                    try:
                        page.wait_for_timeout(250)
                        page.locator("#m2Sel").select_option("4", timeout=2000)
                        menus["minesDifficulty"] = page.locator("#m2DdN").inner_text() == "4"
                    except Exception as error:
                        menus["minesDifficulty"] = "ERROR: " + str(error).splitlines()[0]
                    try:
                        page.evaluate("go('crafts')")
                        page.wait_for_timeout(250)
                        page.locator("#how_crafts [data-tg]").click(timeout=2000)
                        menus["craftsHowTo"] = page.locator("#how_crafts .hb").evaluate(
                            "el => getComputedStyle(el).display === 'none'"
                        )
                    except Exception as error:
                        menus["craftsHowTo"] = "ERROR: " + str(error).splitlines()[0]
                    try:
                        animation_started = page.evaluate(
                            """() => {
                              if (!window.refMountLottie || !window.lottie || !window.RIKI_ANIMATIONS?.gift) return false;
                              const wrap = document.createElement('div');
                              wrap.style.cssText = 'position:fixed;left:1px;top:1px;width:80px;height:80px;z-index:99999';
                              const node = document.createElement('span');
                              node.dataset.rlottie = 'gift';
                              wrap.appendChild(node);
                              document.body.appendChild(wrap);
                              window.refMountLottie(wrap);
                              return true;
                            }"""
                        )
                        page.wait_for_timeout(350)
                        menus["giftAnimation"] = bool(
                            animation_started and page.locator('[data-rlottie-played="1"] svg').count()
                        )
                    except Exception as error:
                        menus["giftAnimation"] = "ERROR: " + str(error).splitlines()[0]
                    app_results[str(width)] = {
                        "viewport": "%dx%d" % (width, height),
                        "routeCount": len(route_results),
                        "routesPassed": sum(value is True for value in route_results.values()),
                        "routeFailures": {key: value for key, value in route_results.items() if value is not True},
                        "horizontalOverflow": bool(overflow),
                        "overflowScreens": overflow_screens,
                        "modeLabels": mode_labels,
                        "nav": nav,
                        "menus": menus,
                        "pageErrors": (route_errors + menu_errors)[:8],
                    }
                    context.close()
            browser.close()
    finally:
        server.shutdown()
        server.server_close()
        thread.join(timeout=2)
    return results, app_results, sorted(blocked)


def write_report(files, dependencies, checksums, visited, missing, names, module_missing, browser, app, blocked):
    direct = sorted({name for values in dependencies.values() for name in values})
    direct_missing = sorted(name for name in direct if not (ASSETS / name).is_file())
    additional_direct = sorted(name for name in direct if name not in names)
    impacted_modules = sorted(name for name, missing_deps in module_missing.items() if missing_deps)
    lines = [
        "# RIKI reference module audit",
        "",
        "Generated: %s" % datetime.now(timezone.utc).strftime("%Y-%m-%d %H:%M UTC"),
        "",
        "## Summary",
        "",
        "- Supplied modules: **%d** (%d JavaScript, %d CSS)." % (
            len(files),
            sum(path.suffix == ".js" for path in files),
            sum(path.suffix == ".css" for path in files),
        ),
        "- Byte-identical copies in `assets/`: **%d/%d**." % (sum(checksums.values()), len(files)),
        "- Unique direct relative JavaScript references present in `assets/`: **%d/%d** (%d are outside the supplied bundle)." % (
            len(direct) - len(direct_missing),
            len(direct),
            len(additional_direct),
        ),
        "- Recursive literal JavaScript references present: **%d/%d**; missing: %s." % (
            len(visited) - len(missing),
            len(visited),
            ", ".join("`%s`" % name for name in sorted(missing)) or "none",
        ),
        "- Supplied JavaScript modules whose dependency closure reaches a missing chunk: **%d/%d** (%s)." % (
            len(impacted_modules),
            sum(path.suffix == ".js" for path in files),
            ", ".join("`%s`" % name for name in impacted_modules) or "none",
        ),
        "- All non-local HTTP requests and browser WebSockets were blocked. HTTP hosts observed: %s." % (
            ", ".join("`%s`" % host for host in blocked) or "none",
        ),
        "",
        "Browser status means isolated module import or CSS load/parse only; it is **not** proof that a screen's interactions, backend, wallet, or payment flow works.",
        "",
        "## Per-module results",
        "",
        "| # | Module | Path | Literal relative JS references | Missing transitive deps | Copy | Isolated browser check |",
        "|---:|---|---|---|---|---|---|",
    ]
    for index, path in enumerate(files, 1):
        name = path.name
        deps = dependencies.get(name, [])
        dep_status = []
        for dependency in deps:
            present = (ASSETS / dependency).is_file()
            dep_status.append(("%s%s" % ("" if present else "**MISSING** ", dependency)))
        check = "Not run"
        if browser:
            result = browser.get(name, {"ok": False, "error": "No result"})
            if path.suffix == ".css":
                check = "PASS; %d CSS rules" % (result.get("rules") or 0) if result.get("ok") else "FAIL; " + result.get("error", "unknown")
            else:
                check = "PASS import" if result.get("ok") else "FAIL import; " + result.get("error", "unknown").splitlines()[0][:140]
                if path.name == "main-C7ry6fwC.js" and result.get("ok"):
                    check += "; root children after settle: %d" % result.get("rootChildren", 0)
            if result.get("pageErrors"):
                check += "; %d async page error(s)" % len(result["pageErrors"])
        lines.append(
            "| %d | `%s` | `reference_files/assets/%s` | %s | %s | %s | %s |"
            % (
                index,
                name,
                name,
                ", ".join("`%s`" % item for item in dep_status) or "—",
                ", ".join("`%s`" % item for item in module_missing.get(name, [])) or "—",
                "match" if checksums[name] else "**MISSING/DIFFERENT**",
                check.replace("|", "&#124;"),
            )
        )
    lines.extend(["", "## Active app shell: viewport and navigation checks", ""])
    if app is None:
        lines.append("Not run.")
    else:
        for width, result in app.items():
            lines.append(
                "- **%s:** %d/%d active screen routes mounted; horizontal overflow: %s; preview/simulation labels removed: %s; navigation checks: %s; menu/animation checks: %s; uncaught page errors: %d."
                % (
                    result["viewport"],
                    result["routesPassed"],
                    result["routeCount"],
                    "yes" if result["horizontalOverflow"] else "no",
                    "yes" if all(result["modeLabels"].values()) else "no",
                    ", ".join("%s=%s" % (key, value) for key, value in result["nav"].items()) or "not found",
                    ", ".join("%s=%s" % (key, value) for key, value in result["menus"].items()) or "not run",
                    len(result["pageErrors"]),
                )
            )
            if result["routeFailures"]:
                lines.append("  - Route failures: " + "; ".join("%s: %s" % item for item in result["routeFailures"].items()))
            if result["overflowScreens"]:
                lines.append("  - Overflowing routes: " + ", ".join(result["overflowScreens"]))
            if result["pageErrors"]:
                lines.append("  - Page errors: " + "; ".join(result["pageErrors"]))
    lines.extend(
        [
            "",
            "## App-shell and runtime findings",
            "",
            "- `index.html` boots the existing vanilla RIKI app; it does not load the supplied React/Vite entry.",
            "- `main-C7ry6fwC.js` is the supplied React app entry and calls `createRoot(document.getElementById(\"root\")).render(...)`; the source bundle is present but is not wired to the active page.",
            "- The entry's lazy chunk manifest references missing `engine-BbJ1_0HW.js`. The supplied archive, local refs/reflog/unreachable commits, all GitHub branches, and GitHub path history did not contain that file.",
            "- React screen modules can be import-tested, but their UI behavior is not verified without the matching full runtime, provider/API setup, and missing chunk. Backend, wallet, and payment actions were deliberately not exercised.",
            "- Any module with an import pass is only marked as importable; do not infer product functionality from it.",
            "",
            "## Test limitations",
            "",
            "- Non-local requests and local `/api/`, `/wallet/`, and `/payments/` requests were blocked; no credentials or user account data were used.",
            "- The checks do not claim correctness of remote services, authenticated flows, real-money actions, or every control within the React screens.",
            "- The active RIKI app's offline/demo gameplay remains separate from the supplied production bundles.",
            "",
        ]
    )
    REPORT.write_text("\n".join(lines), encoding="utf-8")
    print("Wrote %s" % REPORT.relative_to(ROOT))
    print("Direct dependencies: %d; missing recursive dependencies: %s" % (len(direct), ", ".join(sorted(missing)) or "none"))
    if browser:
        passed = sum(bool(result.get("ok")) for result in browser.values())
        print("Isolated browser checks: %d/%d passed" % (passed, len(browser)))
    if app is not None:
        for result in app.values():
            print(
                "%s routes: %d/%d; overflow=%s; page-errors=%d"
                % (
                    result["viewport"],
                    result["routesPassed"],
                    result["routeCount"],
                    result["horizontalOverflow"],
                    len(result["pageErrors"]),
                )
            )


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--browser", action="store_true", help="import each JS bundle or load each CSS bundle in a fresh browser context")
    parser.add_argument("--app", action="store_true", help="check the active vanilla app routes and navigation at mobile and desktop widths")
    args = parser.parse_args()
    files, dependencies, checksums, visited, missing, names, module_missing = static_audit()
    browser = app = blocked = None
    if args.browser or args.app:
        browser_result, app_result, blocked = run_browser(files, args.browser, args.app)
        browser = browser_result if args.browser else None
        app = app_result if args.app else None
    write_report(
        files,
        dependencies,
        checksums,
        visited,
        missing,
        names,
        module_missing,
        browser,
        app,
        blocked,
    )
    if len(files) != 52 or any(not value for value in checksums.values()):
        return 1
    if args.browser and any(not result.get("ok") for result in browser.values()):
        return 1
    if args.app and any(
        result["routeFailures"]
        or result["horizontalOverflow"]
        or not all(result["modeLabels"].values())
        or result["pageErrors"]
        or any(value is not True for value in result["nav"].values())
        or any(value is not True for value in result["menus"].values())
        for result in app.values()
    ):
        return 1
    direct_missing = any(
        not (ASSETS / dependency).is_file()
        for values in dependencies.values()
        for dependency in values
    )
    return int(bool(missing or direct_missing))


if __name__ == "__main__":
    raise SystemExit(main())
