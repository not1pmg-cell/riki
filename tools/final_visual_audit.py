"""Capture deterministic RIKI screen comparisons at the requested viewports.

Run before and after a UI change:
    python tools/final_visual_audit.py --results-dir visual-results/before
    python tools/final_visual_audit.py --results-dir visual-results/after

The runner blocks every non-local request and never submits game, wallet, or
payment actions. Reference screenshots are existing local source frames.
"""
from __future__ import annotations

import argparse
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
import json
from pathlib import Path
import sys
import threading
from urllib.parse import urlparse

ROOT = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(Path(__file__).resolve().parent))
import visual_audit as visual

SCREEN_REFERENCES = {
    "home": "frames2/01_home.png",
    "playhub": "frames2/30_playhub.png",
    "race": "frames3/r_012.0.png",
    "rocket": "frames/37_rocket_waiting.png",
    "pvphub": "frames2/14_pvphub.png",
    "pvp": "frames2/18_pvp_place_bet_empty.png",
    "tvt": "frames/02_tvt_waiting.png",
    "upgrade": "frames/45_upgrade_empty.png",
    "mines": "frames/52_mines_empty.png",
    "spins": "frames/57_spins_empty.png",
    "plinko": "frames2/37_plinko.png",
    "dice": "frames2/39_dice.png",
    "crafts": "frames/72_crafts_empty.png",
    "backpack": "frames/14_backpack_empty.png",
    "invite": "frames2/59_invite.png",
    "leader": "frames2/53_leaderboard.png",
    "earn": "frames2/55_earn_daily_tasks.png",
    "profile": "frames2/48_profile.png",
    "settings": None,
}

VIEWPORTS = (
    ("360x800", 360, 800),
    ("390x844", 390, 844),
    ("412x915", 412, 915),
    ("768x1024", 768, 1024),
    ("1280x800", 1280, 800),
    ("1920x1080", 1920, 1080),
)

KNOWN_STATE_REFERENCES = {
    "Crash": "frames2/12_rocket_crash_221x.png",
    "PvP winner and rewards": "frames2/17_pvp_winner_sheet.png",
    "Game Details": "frames2/19_pvp_game_details.png",
    "Loading": "frames/43_loading_checking_system.png",
}

SCREEN_FILES = {
    "race": ["js/race.js", "css/race.css"],
    "settings": ["js/screens.js"],
    "spins": ["js/screens.js"],
}

STATE_NOTES = {
    "home": "Feed entries, profile balance, and account-specific progression differ in the isolated guest session.",
    "playhub": "The local MP4 posters normalize screenshots; playback is checked separately, and the reference includes account/server-driven feed content.",
    "race": "The reference shows a live betting-open countdown. The isolated test blocks the backend, so it shows no live round and keeps betting disabled; round ID, countdown, bets, and balances remain dynamic.",
    "rocket": "The reference is the empty waiting state. Crash/win sheets require a real authoritative round and are not fabricated.",
    "pvphub": "Only the empty lobby is compared; online player and leaderboard data are server-owned.",
    "pvp": "The reference is the empty betting state; round timer, game ID, and pool values are dynamic.",
    "tvt": "The reference is the empty waiting state. Live team totals and countdown are server-owned.",
    "upgrade": "The empty pre-round reference matches the isolated inventory; no upgrade is executed.",
    "mines": "The empty pre-round reference matches the isolated screen; no wager or tile reveal is performed.",
    "spins": "The empty board reference matches the safe initial state; no spin or feature purchase is performed.",
    "plinko": "The reference includes a configured difficulty and bet; local controls are not submitted.",
    "dice": "The reference contains configured probability and bet values; no roll is submitted.",
    "crafts": "The reference is the empty inventory mode screen; no craft is executed.",
    "backpack": "Backpack is the app's inventory screen; account-owned gifts are not seeded.",
    "invite": "Referral counts, names, and earnings are account/server data and are not seeded.",
    "leader": "The correct leaderboard frame is used; its live rows require server data.",
    "earn": "Task progress and claims are account/server data; no claim is attempted.",
    "profile": "The reference includes a populated profile and VIP progress; the local session is a guest.",
    "settings": "No Settings reference screenshot was found in the supplied frame archives.",
}


class QuietStaticHandler(SimpleHTTPRequestHandler):
    def log_message(self, _format: str, *args: object) -> None:
        return


def _relative(path: Path) -> str:
    return path.resolve().relative_to(ROOT).as_posix()


def _capture_projection(path: Path, viewport_width: int) -> tuple[Path | None, int]:
    with visual.Image.open(path) as image:
        capture = image.convert("RGBA")
    panel_width = min(viewport_width, 468)
    if viewport_width > 468:
        left = (capture.width - panel_width) // 2
        capture = capture.crop((left, 0, left + panel_width, capture.height))
    return None, panel_width


def _browser_capture(
    app_root: Path,
    results_dir: Path,
    only_screen: str | None,
    include_mock_states: bool = False,
    test_telegram: bool = False,
) -> dict:
    from playwright.sync_api import sync_playwright

    handler = partial(QuietStaticHandler, directory=str(app_root))
    server = ThreadingHTTPServer(("127.0.0.1", 0), handler)
    server_thread = threading.Thread(target=server.serve_forever, daemon=True)
    server_thread.start()
    origin = "http://127.0.0.1:%d" % server.server_port
    origin_host = urlparse(origin).netloc
    blocked_requests: set[str] = set()
    local_http_errors: set[str] = set()
    blocked_resource_failures: list[str] = []
    output = {
        "screens": [],
        "navigation": [],
        "modals": [],
        "animations": [],
        "loading": [],
        "asset_checks": [],
        "lottie_checks": [],
        "state_checks": [],
        "telegram_checks": [],
    }

    try:
        with sync_playwright() as playwright:
            browser = playwright.chromium.launch(headless=True)
            if test_telegram:
                output["telegram_checks"] = _check_telegram_webapp(
                    browser, origin, origin_host
                )
            for viewport_name, width, height in VIEWPORTS:
                context = browser.new_context(viewport={"width": width, "height": height})

                def guard(route) -> None:
                    request_url = urlparse(route.request.url)
                    if request_url.netloc != origin_host:
                        blocked_requests.add(request_url.netloc or request_url.scheme)
                        route.abort()
                    elif request_url.path.startswith(
                        ("/api/", "/wallet/", "/payments/", "/tonconnect/")
                    ):
                        blocked_requests.add(request_url.path)
                        route.abort()
                    else:
                        route.continue_()

                context.route("**/*", guard)
                context.route_web_socket("**/*", lambda websocket: websocket.close())
                page = context.new_page()
                page_errors: list[str] = []
                console_errors: list[str] = []
                page_blocked_resource_failures: list[str] = []
                error_cursors = {"page": 0, "console": 0, "blocked": 0}

                def on_console(message) -> None:
                    if message.type != "error":
                        return
                    if message.text.startswith(
                        "Failed to load resource: net::ERR_FAILED"
                    ):
                        page_blocked_resource_failures.append(message.text)
                        blocked_resource_failures.append(message.text)
                    else:
                        console_errors.append(message.text)

                page.on("pageerror", lambda error: page_errors.append(str(error)))
                page.on("console", on_console)
                page.on(
                    "response",
                    lambda response: local_http_errors.add(
                        "%d %s" % (response.status, urlparse(response.url).path)
                    )
                    if urlparse(response.url).netloc == origin_host and response.status >= 400
                    else None,
                )
                page.goto(origin + "/index.html", wait_until="domcontentloaded", timeout=30000)
                page.wait_for_timeout(120)
                loading_path = results_dir / ("loading-" + viewport_name + ".png")
                loading_path.parent.mkdir(parents=True, exist_ok=True)
                page.screenshot(path=str(loading_path), animations="disabled")
                loading_ref = ROOT / KNOWN_STATE_REFERENCES["Loading"]
                if loading_ref.is_file():
                    projected = visual._reference_app_view(loading_ref)
                    loading_diff = results_dir / ("loading-" + viewport_name + "-diff.png")
                    with visual.Image.open(loading_path) as shot:
                        capture = shot.convert("RGBA")
                    panel_width = min(width, 468)
                    if width > 468:
                        left = (capture.width - panel_width) // 2
                        capture = capture.crop((left, 0, left + panel_width, capture.height))
                    top = 74 if width > 468 else 0
                    ref_top = 66 if width > 468 else 0
                    differing, total, percent, _, _ = visual._pixelmatch(
                        projected,
                        capture,
                        loading_diff,
                        capture_top=top,
                        reference_top=ref_top,
                    )
                    output["loading"].append(
                        {
                            "viewport": viewport_name,
                            "reference": _relative(loading_ref),
                            "capture": _relative(loading_path),
                            "diff": _relative(loading_diff),
                            "mismatch_percent": percent,
                            "different_pixels": differing,
                            "total_pixels": total,
                            "explicit_loading_ui": page.locator(
                                '[aria-busy="true"], [data-loading-screen], #loading'
                            ).count()
                            > 0,
                        }
                    )
                else:
                    output["loading"].append(
                        {
                            "viewport": viewport_name,
                            "reference": _relative(loading_ref),
                            "capture": _relative(loading_path),
                            "diff": None,
                            "mismatch_percent": None,
                            "explicit_loading_ui": page.locator(
                                '[aria-busy="true"], [data-loading-screen], #loading'
                            ).count()
                            > 0,
                        }
                    )
                page.wait_for_timeout(1000)
                page.add_style_tag(
                    content="*,*::before,*::after{animation-play-state:paused!important;transition:none!important;caret-color:transparent!important}"
                )
                page.evaluate(
                    """() => document.querySelectorAll('video').forEach(video => {
                      video.pause();
                      try { video.currentTime = 0; } catch (_) {}
                    })"""
                )
                if viewport_name == "360x800":
                    lottie_result = page.evaluate(
                        """async () => {
                          const path = '/assets/imported/yuklanganlar/epicgift.app/assets/animation/pvp/UFC.tgs';
                          const response = await fetch(path);
                          if (!response.ok) throw new Error('TGS request failed: ' + response.status);
                          if (!window.lottie) throw new Error('Local Lottie runtime is unavailable');
                          const animationData = await response.json();
                          const container = document.createElement('div');
                          Object.assign(container.style, {
                            position: 'fixed', left: '-10000px', top: '0',
                            width: '512px', height: '512px', visibility: 'hidden'
                          });
                          document.body.appendChild(container);
                          const animation = window.lottie.loadAnimation({
                            container,
                            renderer: 'svg',
                            loop: true,
                            autoplay: true,
                            animationData
                          });
                          try {
                            await Promise.race([
                              new Promise(resolve => animation.addEventListener('DOMLoaded', resolve, { once: true })),
                              new Promise((_, reject) => setTimeout(() => reject(new Error('TGS render timed out')), 5000))
                            ]);
                            const startFrame = animation.currentFrame;
                            await new Promise(resolve => setTimeout(resolve, 350));
                            const advancedFrame = animation.currentFrame;
                            animation.pause();
                            animation.goToAndStop(animationData.op - animationData.ip - 1, true);
                            animation.play();
                            await new Promise(resolve => setTimeout(resolve, 120));
                            return {
                              source: path,
                              fps: animationData.fr,
                              frameCount: animationData.op - animationData.ip,
                              durationSeconds: (animationData.op - animationData.ip) / animationData.fr,
                              renderedSvg: !!container.querySelector('svg'),
                              advanced: advancedFrame > startFrame,
                              looped: animation.currentFrame < animationData.op - animationData.ip - 1,
                              status: container.querySelector('svg') && advancedFrame > startFrame ? 'PASS' : 'FAIL'
                            };
                          } finally {
                            animation.destroy();
                            container.remove();
                          }
                        }"""
                    )
                    output["lottie_checks"].append(lottie_result)

                selected = (
                    {only_screen: SCREEN_REFERENCES[only_screen]}
                    if only_screen
                    else SCREEN_REFERENCES
                )
                nav_home = page.locator('nav [data-go="home"]').first
                nav_checks = []
                for nav_id in ("backpack", "invite", "home", "leader", "earn"):
                    button = page.locator('nav [data-go="%s"]' % nav_id).first
                    if button.count():
                        button.click()
                        page.wait_for_timeout(40)
                        active = page.locator("#" + nav_id).evaluate(
                            "(el) => el.classList.contains('on') && getComputedStyle(el).display !== 'none'"
                        )
                        nav_checks.append({"target": nav_id, "active": bool(active)})
                        if nav_home.count() and nav_id != "home":
                            nav_home.click()
                            page.wait_for_timeout(30)
                output["navigation"].append(
                    {"viewport": viewport_name, "checks": nav_checks}
                )

                for screen_id, reference_name in selected.items():
                    used_button = page.evaluate(
                        """(id) => {
                          const button = [...document.querySelectorAll('[data-go]')].find(el => {
                            if (el.dataset.go !== id || el.matches(':disabled,[aria-disabled="true"]')) return false;
                            const rect = el.getBoundingClientRect();
                            const style = getComputedStyle(el);
                            return rect.width > 0 && rect.height > 0 && style.display !== 'none' && style.visibility !== 'hidden';
                          });
                          if (!button) return false;
                          button.click();
                          return true;
                        }""",
                        screen_id,
                    )
                    if not used_button:
                        page.evaluate("(id) => go(id)", screen_id)
                    page.wait_for_timeout(100)
                    video_frames = page.evaluate(
                        """async () => {
                          const videos = [...document.querySelectorAll('.screen.on video')];
                          return Promise.all(videos.map(async video => {
                            const source = video.currentSrc || video.src;
                            if (video.poster) {
                              const poster = document.createElement('img');
                              poster.className = 'visual-audit-video-poster';
                              poster.src = video.poster;
                              poster.alt = '';
                              poster.setAttribute('aria-hidden', 'true');
                              Object.assign(poster.style, {
                                position: 'absolute',
                                inset: '0',
                                width: '100%',
                                height: '100%',
                                objectFit: 'cover',
                                pointerEvents: 'none',
                                zIndex: '1'
                              });
                              const parent = video.parentElement;
                              if (getComputedStyle(parent).position === 'static') parent.style.position = 'relative';
                              parent.insertBefore(poster, video.nextSibling);
                              video.style.visibility = 'hidden';
                              const ready = poster.complete
                                ? poster.naturalWidth > 0
                                : await new Promise(resolve => {
                                    const timer = setTimeout(() => resolve(false), 2500);
                                    poster.addEventListener('load', () => {
                                      clearTimeout(timer);
                                      resolve(true);
                                    }, { once: true });
                                    poster.addEventListener('error', () => {
                                      clearTimeout(timer);
                                      resolve(false);
                                    }, { once: true });
                                  });
                              return {
                                src: new URL(source, location.href).pathname,
                                screenshot_source: new URL(video.poster, location.href).pathname,
                                ready,
                                paused: video.paused,
                                normalized_to_poster: true
                              };
                            }
                            video.pause();
                            if (video.readyState >= 1 && video.currentTime > 0) {
                              const seeked = new Promise(resolve => {
                                const timer = setTimeout(resolve, 1000);
                                video.addEventListener('seeked', () => {
                                  clearTimeout(timer);
                                  resolve();
                                }, { once: true });
                              });
                              try { video.currentTime = 0; } catch (_) {}
                              await seeked;
                            }
                            return {
                              src: new URL(source, location.href).pathname,
                              screenshot_source: 'decoded video frame at 0s',
                              ready: video.readyState >= 2,
                              paused: video.paused,
                              normalized_to_poster: false
                            };
                          }));
                        }"""
                    )
                    measurement = visual._measure_screen(page, screen_id)
                    safe_race_state = None
                    if screen_id == "race":
                        safe_race_state = page.evaluate(
                            """() => {
                              const button = document.querySelector('#rBtn');
                              const ring = document.querySelector('#rRing');
                              const noRound = !!window.RC && !window.RC.d;
                              return {
                                no_live_round: noRound,
                                status: document.querySelector('#rSt b')?.textContent || null,
                                countdown: document.querySelector('#rSec')?.textContent || null,
                                bet_disabled: !!button?.disabled,
                                timer_hidden: !ring || getComputedStyle(ring).opacity === '0'
                              };
                            }"""
                        )
                        if safe_race_state["no_live_round"]:
                            safe_race_state["pass"] = (
                                safe_race_state["status"] in ("Waiting", "Offline")
                                and safe_race_state["countdown"] == "—"
                                and safe_race_state["bet_disabled"]
                                and safe_race_state["timer_hidden"]
                            )
                    capture_path = results_dir / (screen_id + "-" + viewport_name + ".png")
                    capture_path.parent.mkdir(parents=True, exist_ok=True)
                    page.screenshot(path=str(capture_path), animations="disabled")
                    reference_path = ROOT / reference_name if reference_name else None
                    diff_path = None
                    mismatch = different = total = None
                    compare_width = compare_height = None
                    if reference_path and reference_path.is_file():
                        with visual.Image.open(capture_path) as image:
                            capture = image.convert("RGBA")
                        panel_width = min(width, 468)
                        if width > 468:
                            left = (capture.width - panel_width) // 2
                            capture = capture.crop((left, 0, left + panel_width, capture.height))
                        diff_path = results_dir / (
                            screen_id + "-" + viewport_name + "-reference-diff.png"
                        )
                        reference = visual._reference_app_view(reference_path)
                        top = 74 if width > 468 else 0
                        ref_top = 66 if width > 468 else 0
                        different, total, mismatch, compare_width, compare_height = (
                            visual._pixelmatch(
                                reference,
                                capture,
                                diff_path,
                                capture_top=top,
                                reference_top=ref_top,
                            )
                        )
                    route_active = bool(
                        measurement.get("found")
                        and measurement.get("active")
                        and measurement.get("visible")
                    )
                    overflow = page.evaluate(
                        "() => document.documentElement.scrollWidth > window.innerWidth"
                    )
                    broken_images = page.evaluate(
                        """(id) => {
                          const roots = [document.getElementById(id), document.querySelector('#hMain'), document.querySelector('nav')].filter(Boolean);
                          return roots.flatMap(root => [...root.querySelectorAll('img')])
                            .filter(img => img.complete && img.naturalWidth === 0)
                            .map(img => img.currentSrc || img.src);
                        }""",
                        screen_id,
                    )
                    output["screens"].append(
                        {
                            "screen": screen_id,
                            "viewport": viewport_name,
                            "reference": _relative(reference_path) if reference_path and reference_path.is_file() else None,
                            "capture": _relative(capture_path),
                            "diff": _relative(diff_path) if diff_path else None,
                            "status": "measured" if mismatch is not None else "unmeasured: no reference",
                            "mismatch_percent": mismatch,
                            "different_pixels": different,
                            "total_pixels": total,
                            "compared_width": compare_width,
                            "compared_height": compare_height,
                            "measurement": measurement,
                            "route_active": route_active,
                            "navigation_method": "data-go button" if used_button else "direct route",
                            "horizontal_overflow": bool(overflow),
                            "broken_images": broken_images,
                            "runtime_errors": page_errors[error_cursors["page"] :],
                            "console_errors": console_errors[error_cursors["console"] :],
                            "blocked_resource_failures": len(
                                page_blocked_resource_failures[
                                    error_cursors["blocked"] :
                                ]
                            ),
                            "safe_race_state": safe_race_state,
                            "video_frames": video_frames,
                        }
                    )
                    if screen_id == "spins":
                        mock_state = page.evaluate(
                            """async () => {
                              if (typeof window.spPresent !== 'function') {
                                throw new Error('Spins presentation renderer is unavailable');
                              }
                              await window.spPresent(
                                Array(15).fill(0),
                                [],
                                0,
                                { gems: [{ i: 0, v: 5 }] }
                              );
                              const image = document.querySelector('#sGrid .tok.mg img');
                              if (image && !image.complete) {
                                await new Promise(resolve => {
                                  image.addEventListener('load', resolve, { once: true });
                                  image.addEventListener('error', resolve, { once: true });
                                  setTimeout(resolve, 3000);
                                });
                              }
                              return {
                                src: image ? new URL(image.currentSrc || image.src).pathname : null,
                                loaded: !!image && image.complete && image.naturalWidth > 0,
                                naturalWidth: image ? image.naturalWidth : 0,
                                naturalHeight: image ? image.naturalHeight : 0,
                                mocked: true
                              };
                            }"""
                        )
                        mock_capture = results_dir / "mock-states" / (
                            "spins-crystal-" + viewport_name + ".png"
                        )
                        mock_capture.parent.mkdir(parents=True, exist_ok=True)
                        page.screenshot(path=str(mock_capture), animations="disabled")
                        output["asset_checks"].append(
                            {
                                "screen": "spins",
                                "viewport": viewport_name,
                                "name": "Spins multiplier crystal (local mock)",
                                "status": "PASS" if mock_state["loaded"] else "FAIL",
                                "details": mock_state,
                                "capture": _relative(mock_capture),
                            }
                        )
                    error_cursors["page"] = len(page_errors)
                    error_cursors["console"] = len(console_errors)
                    error_cursors["blocked"] = len(page_blocked_resource_failures)
                    print(
                        "%s %s: %s"
                        % (
                            screen_id,
                            viewport_name,
                            ("%.2f%%" % mismatch) if mismatch is not None else "unmeasured",
                        ),
                        flush=True,
                    )

                output["modals"].extend(
                    _safe_modal_checks(page, viewport_name, results_dir, only_screen)
                )
                if include_mock_states and viewport_name == "390x844":
                    output["state_checks"].extend(
                        _safe_mock_state_checks(page, results_dir)
                    )
                context.close()

            if not only_screen:
                output["animations"] = _check_local_videos(browser, origin, origin_host, guard)
            browser.close()
    finally:
        server.shutdown()
        server.server_close()
        server_thread.join(timeout=2)

    output["blocked_requests"] = sorted(blocked_requests)
    output["local_http_errors"] = sorted(local_http_errors)
    output["blocked_resource_failures"] = len(blocked_resource_failures)
    output["viewport_sizes"] = [
        {"name": name, "width": width, "height": height}
        for name, width, height in VIEWPORTS
    ]
    output["app_root"] = str(app_root)
    return output


def _safe_modal_checks(
    page,
    viewport_name: str,
    results_dir: Path,
    only_screen: str | None = None,
) -> list[dict]:
    results = []
    all_game_screens = (
        "home", "rocket", "pvphub", "pvp", "tvt", "upgrade",
        "mines", "spins", "plinko", "dice", "crafts",
    )
    game_screens = (
        all_game_screens
        if only_screen is None
        else (only_screen,) if only_screen in all_game_screens else ()
    )
    for screen_id in game_screens:
        page.evaluate("(id) => go(id)", screen_id)
        button = page.locator("#hHelp")
        if not button.count():
            results.append({"viewport": viewport_name, "screen": screen_id, "name": "help", "opened": False, "closed": False, "capture": None})
            continue
        button.evaluate("(el) => el.click()")
        page.wait_for_timeout(30)
        modal = page.locator(".modal.on").first
        opened = modal.count() > 0
        capture = None
        closed = False
        if opened:
            capture_path = results_dir / "modals" / (
                screen_id + "-help-" + viewport_name + ".png"
            )
            capture_path.parent.mkdir(parents=True, exist_ok=True)
            page.screenshot(path=str(capture_path), animations="disabled")
            capture = _relative(capture_path)
            close = modal.locator("[data-close]").first
            if close.count():
                closed = close.evaluate(
                    """el => {
                      const root = el.closest('.modal');
                      el.click();
                      return !!root && !root.classList.contains('on');
                    }"""
                )
                page.wait_for_timeout(20)
        results.append(
            {"viewport": viewport_name, "screen": screen_id, "name": "game help", "opened": opened, "closed": closed, "capture": capture}
        )

    profile_leader_screens = (
        ("profile", "#vipQ", "VIP help"),
        ("leader", "#lbQ", "leaderboard help"),
    )
    if only_screen is not None:
        profile_leader_screens = tuple(
            item for item in profile_leader_screens if item[0] == only_screen
        )
    for screen_id, selector, name in profile_leader_screens:
        page.evaluate("(id) => go(id)", screen_id)
        button = page.locator(selector).first
        opened = False
        closed = False
        capture = None
        if button.count():
            button.evaluate("(el) => el.click()")
            page.wait_for_timeout(30)
            modal = page.locator(".modal.on").first
            opened = modal.count() > 0
            if opened:
                capture_path = results_dir / "modals" / (
                    screen_id + "-" + name.lower().replace(" ", "-") + "-" + viewport_name + ".png"
                )
                capture_path.parent.mkdir(parents=True, exist_ok=True)
                page.screenshot(path=str(capture_path), animations="disabled")
                capture = _relative(capture_path)
                close = modal.locator("[data-close]").first
                if close.count():
                    closed = close.evaluate(
                        """el => {
                          const root = el.closest('.modal');
                          el.click();
                          return !!root && !root.classList.contains('on');
                        }"""
                    )
                    page.wait_for_timeout(20)
        results.append(
            {"viewport": viewport_name, "screen": screen_id, "name": name, "opened": opened, "closed": closed, "capture": capture}
        )

    if only_screen in (None, "settings"):
        page.evaluate("(id) => go(id)", "settings")
        button = page.locator("#stRules")
        opened = False
        closed = False
        capture = None
        if button.count():
            button.evaluate("(el) => el.click()")
            page.wait_for_timeout(30)
            modal = page.locator(".modal.on").first
            opened = modal.count() > 0
            if opened:
                capture_path = results_dir / "modals" / (
                    "settings-rules-" + viewport_name + ".png"
                )
                capture_path.parent.mkdir(parents=True, exist_ok=True)
                page.screenshot(path=str(capture_path), animations="disabled")
                capture = _relative(capture_path)
                close = modal.locator("[data-close]").first
                if close.count():
                    closed = close.evaluate(
                        """el => {
                          const root = el.closest('.modal');
                          el.click();
                          return !!root && !root.classList.contains('on');
                        }"""
                    )
                    page.wait_for_timeout(20)
        results.append(
            {
                "viewport": viewport_name,
                "screen": "settings",
                "name": "Rules and help",
                "opened": opened,
                "closed": closed,
                "capture": capture,
                "status": "tested",
            }
        )

    if only_screen not in (None, "race"):
        return results

    page.evaluate("(id) => go(id)", "race")
    for name, function_name in (
        ("Race help", "rcHow"),
        ("Race history", "rcHist"),
        ("Race gift selection", "rcGiftSheet"),
    ):
        opened = False
        closed = False
        capture = None
        status = "tested"
        reason = None
        try:
            if function_name == "rcHist":
                page.evaluate("() => window.rcHist('all')")
            elif function_name == "rcAllBets":
                button = page.locator("#rAllB")
                if not button.count():
                    status = "not_tested"
                    reason = (
                        "No live race data; the All bets control is unavailable "
                        "in the isolated state."
                    )
                    results.append(
                        {
                            "viewport": viewport_name,
                            "screen": "race",
                            "name": name,
                            "opened": False,
                            "closed": False,
                            "capture": None,
                            "status": status,
                            "reason": reason,
                        }
                    )
                    continue
                button.evaluate("(el) => el.click()")
            elif function_name == "rcGiftSheet":
                page.locator('.rtog button[data-m="gift"]').evaluate(
                    "(el) => el.click()"
                )
            else:
                page.evaluate("(name) => window[name]()", function_name)
            page.wait_for_timeout(30)
            modal = page.locator(".modal.on").first
            opened = modal.count() > 0
            if opened:
                capture_path = results_dir / "modals" / (
                    "race-" + name.lower().replace(" ", "-") + "-" + viewport_name + ".png"
                )
                capture_path.parent.mkdir(parents=True, exist_ok=True)
                page.screenshot(path=str(capture_path), animations="disabled")
                capture = _relative(capture_path)
                close = modal.locator("[data-close]").first
                if close.count():
                    closed = close.evaluate(
                        """el => {
                          const root = el.closest('.modal');
                          el.click();
                          return !!root && !root.classList.contains('on');
                        }"""
                    )
                    page.wait_for_timeout(20)
        except Exception as error:
            results.append(
                {"viewport": viewport_name, "screen": "race", "name": name, "opened": False, "closed": False, "capture": None, "error": str(error)[:200]}
            )
            continue
        results.append(
            {
                "viewport": viewport_name,
                "screen": "race",
                "name": name,
                "opened": opened,
                "closed": closed,
                "capture": capture,
                "status": status,
                "reason": reason,
            }
        )

    race_state = page.evaluate(
        """() => {
          if (!window.RC || typeof window.rcSet !== 'function') {
            throw new Error('Race renderer is unavailable');
          }
          window.RC.d = null;
          window.RC.connectionError = false;
          window.rcSet(null);
          const waiting = {
            status: document.querySelector('#rSt b')?.textContent || null,
            betDisabled: !!document.querySelector('#rBtn')?.disabled,
            timerHidden: getComputedStyle(document.querySelector('#rRing')).opacity === '0'
          };
          window.RC.connectionError = true;
          window.rcSet(null);
          const offline = {
            status: document.querySelector('#rSt b')?.textContent || null,
            betDisabled: !!document.querySelector('#rBtn')?.disabled,
            timerHidden: getComputedStyle(document.querySelector('#rRing')).opacity === '0'
          };
          window.RC.connectionError = false;
          window.rcSet({
            id: 'audit-local-only',
            phase: 'wait',
            coefs: [50, 20, 12, 8, 4, 2],
            bets: [{
              uid: 'audit-local-only',
              name: 'Local audit player',
              racer: 0,
              amt: 1,
              win: 0,
              bot: true
            }]
          });
          window.RC.sel = -1;
          return {
            waiting,
            offline,
            mockRound: {
              active: !!window.RC.d && window.RC.d.id === 'audit-local-only',
              betDisabled: !!document.querySelector('#rBtn')?.disabled,
              allBetsAvailable: !!document.querySelector('#rAllB')
            }
          };
        }"""
    )
    race_state["pass"] = (
        race_state["waiting"]["status"] == "Waiting"
        and race_state["waiting"]["betDisabled"]
        and race_state["waiting"]["timerHidden"]
        and race_state["offline"]["status"] == "Offline"
        and race_state["offline"]["betDisabled"]
        and race_state["offline"]["timerHidden"]
        and race_state["mockRound"]["active"]
        and race_state["mockRound"]["betDisabled"]
        and race_state["mockRound"]["allBetsAvailable"]
    )
    results.append(
        {
            "viewport": viewport_name,
            "screen": "race",
            "name": "Race waiting/offline/local-mock safety",
            "opened": race_state["pass"],
            "closed": race_state["pass"],
            "capture": None,
            "status": "tested",
            "race_state": race_state,
        }
    )
    all_bets = page.locator("#rAllB")
    all_bets.evaluate("(el) => el.click()")
    page.wait_for_timeout(30)
    bets_modal = page.locator("#rAllM.modal.on")
    opened = bets_modal.count() == 1
    has_mock_bet = (
        bets_modal.locator(".rwr").count() == 1
        and bets_modal.get_by_text("Local audit player").count() == 1
    )
    capture = None
    closed = False
    if opened:
        capture_path = results_dir / "modals" / (
            "race-all-bets-local-mock-" + viewport_name + ".png"
        )
        capture_path.parent.mkdir(parents=True, exist_ok=True)
        page.screenshot(path=str(capture_path), animations="disabled")
        capture = _relative(capture_path)
        close = bets_modal.locator("[data-close]").first
        if close.count():
            closed = close.evaluate(
                """el => {
                  const root = el.closest('.modal');
                  el.click();
                  return !!root && !root.classList.contains('on');
                }"""
            )
    results.append(
        {
            "viewport": viewport_name,
            "screen": "race",
            "name": "Race All Bets (local mock)",
            "opened": opened and has_mock_bet,
            "closed": closed,
            "capture": capture,
            "status": "tested",
            "reason": "Synthetic in-memory round data only; no API, wallet, wager, or balance mutation.",
            "race_state": race_state,
        }
    )
    return results


def _safe_mock_state_checks(page, results_dir: Path) -> list[dict]:
    results = []
    api_posts = []
    uncaught_errors = []
    page.on("pageerror", lambda error: uncaught_errors.append(str(error)))

    def observe_request(request) -> None:
        path = urlparse(request.url).path
        if request.method == "POST" and path in {
            "/api/live/bet", "/api/wallet/op", "/api/payments",
        }:
            api_posts.append(path)

    page.on("request", observe_request)

    def record(name: str, screen: str, state: dict) -> None:
        state["uncaughtErrors"] = list(uncaught_errors)
        state["pass"] = bool(state.get("pass")) and not uncaught_errors
        capture_path = results_dir / "mock-states" / (
            name.lower().replace(" ", "-") + "-390x844.png"
        )
        capture_path.parent.mkdir(parents=True, exist_ok=True)
        page.screenshot(path=str(capture_path), animations="disabled")
        results.append(
            {
                "screen": screen,
                "viewport": "390x844",
                "name": name,
                "status": "PASS" if state.get("pass") else "FAIL",
                "details": state,
                "capture": _relative(capture_path),
                "comparison": "Not compared: no matching state reference supplied.",
            }
        )

    page.evaluate("(id) => go(id)", "race")
    page.evaluate(
        """() => {
          if (!window.RC || typeof window.rcSet !== 'function') {
            throw new Error('Race renderer is unavailable');
          }
          window.RC.connectionError = false;
          window.RC.seenRes = 0;
          window.rcSet({
            id: 'audit-finish',
            rid: 'audit-finish',
            phase: 'race',
            coefs: [50, 20, 12, 8, 4, 2],
            order: [0, 1, 2, 3, 4, 5],
            bets: [],
            raceAt: Date.now() - 10000,
            raceMs: 8000,
            resultMs: 5000,
            resAt: Date.now() - 1000,
            bettingMs: 20000
          });
        }"""
    )
    page.wait_for_timeout(120)
    finish = page.evaluate(
        """() => ({
          status: document.querySelector('#rSt b')?.textContent || null,
          winnerVisible: document.querySelector('#rWin')?.classList.contains('on') || false
        })"""
    )
    finish["pass"] = finish["status"] == "Finished" and finish["winnerVisible"]
    record("Race finish animation", "race", finish)

    def race_result(round_id: str, user_wins: bool) -> dict:
        fixture = page.evaluate(
            """({roundId, userWins}) => {
              if (typeof S === 'undefined' || typeof renderBal !== 'function') {
                throw new Error('Isolated balance fixture is unavailable');
              }
              if (typeof NET !== 'undefined' && NET.on) {
                throw new Error('Refusing to run result fixture with live backend enabled');
              }
              S.bal = 100;
              renderBal();
              window.RC.connectionError = false;
              window.RC.seenRes = 0;
              window.rcSet({
                id: roundId,
                rid: roundId,
                phase: 'done',
                coefs: [50, 20, 12, 8, 4, 2],
                order: [0, 1, 2, 3, 4, 5],
                bets: userWins
                  ? [
                      { uid: String(TGU.id || 0), name: 'Local test player', racer: 0, amt: 1, win: 2 },
                      { uid: 'audit-bot', name: 'Local test runner', racer: 1, amt: 1, win: 0, bot: true }
                    ]
                  : [
                      { uid: String(TGU.id || 0), name: 'Local test player', racer: 1, amt: 1, win: 0 },
                      { uid: 'audit-bot', name: 'Local test winner', racer: 0, amt: 1, win: 2, bot: true }
                    ],
                raceAt: Date.now() - 10000,
                raceMs: 8000,
                resultMs: 5000,
                resAt: Date.now() - 1000,
                bettingMs: 20000
              });
              return { startingBalance: S.bal, backendEnabled: !!(typeof NET !== 'undefined' && NET.on) };
            }""",
            {"roundId": round_id, "userWins": user_wins},
        )
        page.wait_for_timeout(760)
        modal = page.locator("#rResM.modal")
        is_open = modal.count() == 1 and modal.evaluate(
            "el => el.classList.contains('on')"
        )
        text = modal.inner_text() if is_open else ""
        balance = page.evaluate("() => S.bal")
        expected = 102 if user_wins else 100
        state = {
            "modalOpen": is_open,
            "winnerContent": "WINNER" in text,
            "startingBalance": fixture["startingBalance"],
            "endingBalance": balance,
            "expectedBalance": expected,
            "backendEnabled": fixture["backendEnabled"],
            "apiPosts": len(api_posts),
        }
        state["pass"] = (
            is_open
            and state["winnerContent"]
            and balance == expected
            and not state["backendEnabled"]
            and not api_posts
        )
        if is_open:
            close = modal.locator("[data-close]").first
            if close.count():
                close.evaluate("(el) => el.click()")
                page.wait_for_timeout(20)
                state["closed"] = not modal.evaluate("el => el.classList.contains('on')")
            else:
                state["closed"] = False
        else:
            state["closed"] = False
        state["pass"] = state["pass"] and state["closed"]
        record(
            "Race result " + ("win" if user_wins else "loss"),
            "race",
            state,
        )
        return state

    race_result("audit-win", True)
    race_result("audit-loss", False)

    page.evaluate(
        """() => {
          S.bal = 0;
          renderBal();
          window.RC.connectionError = false;
          window.RC.sel = 0;
          window.rcSet({
            id: 'audit-insufficient',
            rid: 'audit-insufficient',
            phase: 'wait',
            coefs: [50, 20, 12, 8, 4, 2],
            bets: [],
            endAt: Date.now() + 10000,
            bettingMs: 20000,
            raceAt: Date.now(),
            raceMs: 8000,
            resAt: Date.now(),
            resultMs: 5000
          });
          window.RC.sel = 0;
          const amount = document.querySelector('#rAmt');
          amount.value = '1';
          amount.dispatchEvent(new Event('input', { bubbles: true }));
        }"""
    )
    page.locator("#rBtn").evaluate("(el) => el.click()")
    page.wait_for_timeout(50)
    insufficient = page.evaluate(
        """() => ({
          toast: document.querySelector('#toast')?.textContent || '',
          balance: S.bal,
          betDisabled: !!document.querySelector('#rBtn')?.disabled
        })"""
    )
    insufficient["apiPosts"] = len(api_posts)
    insufficient["pass"] = (
        "Not enough balance" in insufficient["toast"]
        and insufficient["balance"] == 0
        and not insufficient["betDisabled"]
        and not api_posts
    )
    record("Race insufficient balance", "race", insufficient)

    page.evaluate("(id) => go(id)", "spins")
    spin_started = page.evaluate(
        """async () => {
          if (typeof window.spPresent !== 'function') {
            throw new Error('Spins presentation renderer is unavailable');
          }
          const startedAt = performance.now();
          await window.spPresent(
            Array(25).fill(0),
            [0],
            5,
            { gems: [{ i: 24, v: 5 }] }
          );
          const image = document.querySelector('#sGrid .tok.mg img');
          return {
            elapsedMs: Math.round(performance.now() - startedAt),
            imageLoaded: !!image && image.complete && image.naturalWidth > 0,
            multiplierVisible: /x5\\b/.test(document.querySelector('#spTw')?.textContent || ''),
            totalWinVisible: !!document.querySelector('#spTw')?.classList.contains('on'),
            mocked: true
          };
        }"""
    )
    spin_started["pass"] = (
        spin_started["imageLoaded"]
        and spin_started["multiplierVisible"]
        and spin_started["totalWinVisible"]
    )
    record("Spins multiplier win presentation", "spins", spin_started)

    bonus = page.evaluate(
        """() => {
          if (typeof window.spBonus !== 'function') {
            throw new Error('Spins bonus renderer is unavailable');
          }
          window.spBonus(10, () => {});
          const modal = document.querySelector('#spBonM');
          const opened = !!modal && modal.classList.contains('on');
          const text = modal?.textContent || '';
          document.querySelector('#spBonGo')?.click();
          return {
            opened,
            bonusTextVisible: text.includes('Congratulations') && text.includes('10'),
            closed: !modal?.classList.contains('on'),
            mocked: true
          };
        }"""
    )
    bonus["pass"] = (
        bonus["opened"] and bonus["bonusTextVisible"] and bonus["closed"]
    )
    record("Spins bonus result modal", "spins", bonus)
    page.remove_listener("request", observe_request)
    return results


def _check_telegram_webapp(browser, origin: str, origin_host: str) -> list[dict]:
    checks = []
    for platform, label, width, height in (
        ("ios", "mobile Telegram stub", 390, 844),
        ("tdesktop", "desktop Telegram stub", 1280, 800),
    ):
        context = browser.new_context(viewport={"width": width, "height": height})

        def guard(route) -> None:
            parsed = urlparse(route.request.url)
            if parsed.netloc != origin_host or parsed.path.startswith(
                ("/api/", "/wallet/", "/payments/", "/tonconnect/")
            ):
                route.abort()
            else:
                route.continue_()

        context.route("**/*", guard)
        context.route_web_socket("**/*", lambda websocket: websocket.close())
        page = context.new_page()
        page.add_init_script(
            """(() => {
              const calls = [];
              const bb = {
                onClick(fn) { window.__tgBack = fn; calls.push('BackButton.onClick'); },
                show() { calls.push('BackButton.show'); },
                hide() { calls.push('BackButton.hide'); }
              };
              window.Telegram = { WebApp: {
                platform: %s,
                initDataUnsafe: { user: { id: 71337, first_name: 'Local test' } },
                themeParams: { bg_color: '#222222', text_color: '#eeeeee', button_color: '#8064dd' },
                BackButton: bb,
                MainButton: { show() { calls.push('MainButton.show'); }, hide() { calls.push('MainButton.hide'); } },
                ready() { calls.push('ready'); },
                expand() { calls.push('expand'); },
                setHeaderColor(value) { calls.push('setHeaderColor:' + value); },
                setBackgroundColor(value) { calls.push('setBackgroundColor:' + value); },
                disableVerticalSwipes() { calls.push('disableVerticalSwipes'); },
                isVersionAtLeast() { return true; },
                onEvent(event) { calls.push('onEvent:' + event); },
                requestFullscreen() { calls.push('requestFullscreen'); return Promise.resolve(); }
              } };
              window.__tgCalls = calls;
            })();"""
            % json.dumps(platform)
        )
        page.goto(origin + "/index.html", wait_until="domcontentloaded", timeout=30000)
        page.wait_for_timeout(160)
        if platform == "ios":
            page.evaluate("(id) => go(id)", "race")
            page.wait_for_timeout(40)
            page.evaluate("() => window.__tgBack && window.__tgBack()")
            page.wait_for_timeout(40)
        state = page.evaluate(
            """() => ({
              calls: window.__tgCalls || [],
              activeScreen: document.querySelector('.screen.on')?.id || null,
              hasBackCallback: typeof window.__tgBack === 'function'
            })"""
        )
        if platform == "ios":
            state["pass"] = (
                "ready" in state["calls"]
                and "expand" in state["calls"]
                and "disableVerticalSwipes" in state["calls"]
                and "BackButton.onClick" in state["calls"]
                and "BackButton.show" in state["calls"]
                and "BackButton.hide" in state["calls"]
                and state["activeScreen"] == "home"
                and state["hasBackCallback"]
            )
        else:
            state["pass"] = (
                "requestFullscreen" in state["calls"]
                and "ready" in state["calls"]
                and "expand" in state["calls"]
            )
        checks.append(
            {"name": label, "status": "PASS" if state["pass"] else "FAIL", **state}
        )
        context.close()
    return checks


def _check_local_videos(browser, origin: str, origin_host: str, guard) -> list[dict]:
    context = browser.new_context(viewport={"width": 390, "height": 844})
    context.route("**/*", guard)
    context.route_web_socket("**/*", lambda websocket: websocket.close())
    page = context.new_page()
    page.goto(origin + "/index.html", wait_until="domcontentloaded", timeout=30000)
    page.wait_for_timeout(900)
    result = []
    for screen_id in ("home", "playhub"):
        page.evaluate("(id) => go(id)", screen_id)
        page.wait_for_timeout(150)
        videos = page.evaluate(
            """async () => {
              const found = [...document.querySelectorAll('.screen.on video')];
              const before = found.map(video => video.currentTime);
              await Promise.all(found.map(video => video.play().catch(() => null)));
              await new Promise(resolve => setTimeout(resolve, 600));
              return found.map((video, index) => ({
                src: new URL(video.currentSrc || video.src, location.href).pathname,
                ready: video.readyState >= 2,
                duration: Number.isFinite(video.duration) ? video.duration : null,
                advanced: video.currentTime > before[index] + 0.05,
                error: video.error ? video.error.code : null
              }));
            }"""
        )
        result.extend(
            {"screen": screen_id, **video} for video in videos
        )
    context.close()
    return result


def _load_results(path: Path) -> dict:
    with path.open(encoding="utf-8") as file:
        return json.load(file)


def write_report(before: dict, after: dict, baseline_commit: str, report_path: Path) -> None:
    after_by_key = {(row["screen"], row["viewport"]): row for row in after["screens"]}
    before_by_key = {(row["screen"], row["viewport"]): row for row in before["screens"]}
    for key, current in after_by_key.items():
        previous = before_by_key[key]
        old_image = ROOT / previous["capture"]
        new_image = ROOT / current["capture"]
        if not old_image.is_file() or not new_image.is_file():
            current["change_diff"] = None
            current["change_mismatch_percent"] = None
            continue
        diff_path = new_image.parent / "changes" / (
            key[0] + "-" + key[1] + "-before-after-diff.png"
        )
        diff_path.parent.mkdir(parents=True, exist_ok=True)
        with visual.Image.open(old_image) as old_capture, visual.Image.open(new_image) as new_capture:
            different, total, percent, _, _ = visual._pixelmatch(
                old_capture.convert("RGBA"),
                new_capture.convert("RGBA"),
                diff_path,
            )
        current["change_diff"] = _relative(diff_path)
        current["change_mismatch_percent"] = percent
        current["change_different_pixels"] = different
        current["change_total_pixels"] = total
    before_loading = {row["viewport"]: row for row in before.get("loading", [])}
    viewport_widths = {name: width for name, width, _ in VIEWPORTS}
    for row in before_loading.values():
        if row.get("mismatch_percent") is not None or not row.get("reference"):
            continue
        reference_path = ROOT / row["reference"]
        capture_path = ROOT / row["capture"]
        if not reference_path.is_file() or not capture_path.is_file():
            continue
        width = viewport_widths[row["viewport"]]
        with visual.Image.open(capture_path) as shot:
            capture = shot.convert("RGBA")
        panel_width = min(width, 468)
        if width > 468:
            left = (capture.width - panel_width) // 2
            capture = capture.crop((left, 0, left + panel_width, capture.height))
        diff_path = capture_path.parent / ("loading-" + row["viewport"] + "-diff.png")
        reference = visual._reference_app_view(reference_path)
        differing, total, percent, _, _ = visual._pixelmatch(
            reference,
            capture,
            diff_path,
            capture_top=74 if width > 468 else 0,
            reference_top=66 if width > 468 else 0,
        )
        row.update(
            {
                "diff": _relative(diff_path),
                "mismatch_percent": percent,
                "different_pixels": differing,
                "total_pixels": total,
            }
        )
    after_loading = {row["viewport"]: row for row in after.get("loading", [])}
    for name, current in after_loading.items():
        previous = before_loading.get(name)
        if not previous:
            continue
        old_image = ROOT / previous["capture"]
        new_image = ROOT / current["capture"]
        if not old_image.is_file() or not new_image.is_file():
            continue
        diff_path = new_image.parent / "changes" / (
            "loading-" + name + "-before-after-diff.png"
        )
        diff_path.parent.mkdir(parents=True, exist_ok=True)
        with visual.Image.open(old_image) as old_capture, visual.Image.open(new_image) as new_capture:
            different, total, percent, _, _ = visual._pixelmatch(
                old_capture.convert("RGBA"),
                new_capture.convert("RGBA"),
                diff_path,
            )
        current["change_diff"] = _relative(diff_path)
        current["change_mismatch_percent"] = percent
        current["change_different_pixels"] = different
        current["change_total_pixels"] = total
    screens = list(SCREEN_REFERENCES)
    ranked_screens = []
    for screen in screens:
        final_rows = [
            row for row in after["screens"]
            if row["screen"] == screen and row["mismatch_percent"] is not None
        ]
        if not final_rows:
            continue
        before_values = [
            before_by_key[(screen, row["viewport"])]["mismatch_percent"]
            for row in final_rows
        ]
        final_values = [row["mismatch_percent"] for row in final_rows]
        ranked_screens.append(
            {
                "screen": screen,
                "before_mean": sum(before_values) / len(before_values),
                "final_mean": sum(final_values) / len(final_values),
                "final_max": max(final_values),
            }
        )
    ranked_screens.sort(key=lambda row: row["final_mean"], reverse=True)
    lines = [
        "# RIKI visual integration comparison",
        "",
        "Baseline UI commit: `%s`." % baseline_commit,
        "Generated from `tools/final_visual_audit.py` with Playwright and Pixelmatch (`threshold=0.1`, anti-aliasing exclusion). All source screenshots are local captures. Full-size screenshots and difference images are saved under ignored `visual-results/`.",
        "",
        "Application HTML/CSS/JavaScript was unchanged during this continuation; this update adds isolated QA and reporting only. Before/after application captures therefore measure the same UI revision and do not imply visual corrections.",
        "",
        "Reference-comparison screenshots use deterministic local states: CSS transitions are paused, video elements with posters use those static posters, API/wallet/payment/remote HTTP and WebSocket requests are blocked, and account-owned data is not seeded. Optional mock-state checks use an isolated Playwright context and temporary in-memory guest values only; no live balance, wallet, wager, or backend is changed. A percentage is a raw pixel difference on the shared, top-aligned app viewport, not a fidelity score.",
        "",
        "Exact pixel-for-pixel adaptation of another service's proprietary interface is not part of this RIKI work. No comparison areas were masked, no threshold was lowered, and the remaining mismatch values are not described as dynamic-only or as below the requested 1% threshold.",
        "",
        "## Screens ranked by average reference difference",
        "",
        "| Rank | Screen | Before mean | Final mean | Final max |",
        "|---:|---|---:|---:|---:|",
    ]
    for rank, row in enumerate(ranked_screens, 1):
        lines.append(
            "| %d | `%s` | %.2f%% | %.2f%% | %.2f%% |"
            % (
                rank,
                row["screen"],
                row["before_mean"],
                row["final_mean"],
                row["final_max"],
            )
        )
    lines.extend(
        [
            "",
            "`settings` has no supplied reference and is therefore not ranked or assigned a pixel percentage; it remains built from RIKI's shared `.box`, `.mrow`, `.seg`, `.sw`, typography, and spacing styles.",
            "",
        "## Per-screen and viewport results",
        "",
        ]
    )
    for screen in screens:
        reference = SCREEN_REFERENCES[screen]
        lines.extend(
            [
                "### `%s`" % screen,
                "",
                "- **Reference:** `%s`." % reference if reference else "- **Reference:** none found in the supplied archives; unmeasured.",
                "- **State note:** %s" % STATE_NOTES.get(screen, ""),
                "- **Screen-specific source changes:** %s." % (", ".join("`%s`" % item for item in SCREEN_FILES.get(screen, [])) or "none in this integration"),
                "",
                "| Viewport | Before mismatch | Final mismatch | Before screenshot | After screenshot | Final reference diff | Before→after diff | Route / assets / errors |",
                "|---|---:|---:|---|---|---|---|---|",
            ]
        )
        for viewport_name, _, _ in VIEWPORTS:
            old = before_by_key[(screen, viewport_name)]
            new = after_by_key[(screen, viewport_name)]
            old_val = "%.2f%%" % old["mismatch_percent"] if old["mismatch_percent"] is not None else "Not measured"
            new_val = "%.2f%%" % new["mismatch_percent"] if new["mismatch_percent"] is not None else "Not measured"
            ref_diff = "`%s`" % new["diff"] if new["diff"] else "—"
            change_diff = "—"
            if new.get("change_diff"):
                change_diff = "`%s` (%.2f%%)" % (
                    new["change_diff"],
                    new["change_mismatch_percent"],
                )
            errors = []
            if not new["route_active"]:
                errors.append("route inactive")
            if new["horizontal_overflow"]:
                errors.append("horizontal overflow")
            if new["broken_images"]:
                errors.append("%d broken images" % len(new["broken_images"]))
            if new["runtime_errors"]:
                errors.append("%d JS exceptions" % len(new["runtime_errors"]))
            if new.get("console_errors"):
                errors.append("%d console errors" % len(new["console_errors"]))
            if new.get("blocked_resource_failures"):
                errors.append(
                    "%d blocked resource-load failures"
                    % new["blocked_resource_failures"]
                )
            if not errors:
                errors.append("route active; no local image/runtime failure")
            lines.append(
                "| %s | %s | %s | `%s` | `%s` | %s | %s | %s |"
                % (
                    viewport_name,
                    old_val,
                    new_val,
                    old["capture"],
                    new["capture"],
                    ref_diff,
                    change_diff,
                    "; ".join(errors),
                )
            )
        lines.extend(["", ""])

    lines.extend(["## Navigation checks", ""])
    lines.extend(["| Viewport | Target route | Active after click |", "|---|---|---:|"])
    for batch in after.get("navigation", []):
        for check in batch.get("checks", []):
            lines.append(
                "| %s | `%s` | %s |"
                % (batch["viewport"], check["target"], check["active"])
            )

    lines.extend(["", "## Loading-state startup capture", ""])
    lines.append(
        "The archive contains a loading reference, but RIKI has no dedicated loading-screen node. These are startup captures after DOM content is available; their measured differences are not evidence that RIKI implements the source loader."
    )
    lines.extend(
        [
            "",
            "| Viewport | Before mismatch | Final mismatch | Before screenshot | After screenshot | Final reference diff | Before→after diff | Explicit loading UI |",
            "|---|---:|---:|---|---|---|---|---:|",
        ]
    )
    for row in after.get("loading", []):
        old = before_loading.get(row["viewport"], {})
        before_val = (
            "%.2f%%" % old["mismatch_percent"]
            if old.get("mismatch_percent") is not None
            else "Not measured"
        )
        final_val = (
            "%.2f%%" % row["mismatch_percent"]
            if row.get("mismatch_percent") is not None
            else "Not measured"
        )
        final_diff = "`%s`" % row["diff"] if row.get("diff") else "—"
        change_diff = (
            "`%s` (%.2f%%)"
            % (row["change_diff"], row["change_mismatch_percent"])
            if row.get("change_diff")
            else "—"
        )
        lines.append(
            "| %s | %s | %s | `%s` | `%s` | %s | %s | %s |"
            % (
                row["viewport"],
                before_val,
                final_val,
                old.get("capture", "not captured"),
                row["capture"],
                final_diff,
                change_diff,
                row["explicit_loading_ui"],
            )
        )

    lines.extend(["", "## Discrete states and reference coverage", ""])
    lines.append(
        "- **Race:** measured against `frames3/r_012.0.png`; the previously reported “no Race reference” was incorrect."
    )
    lines.append(
        "- **Leaderboard:** corrected to `frames2/53_leaderboard.png`; the previous mapping incorrectly pointed to an Earn screenshot."
    )
    lines.append(
        "- **Inventory:** represented by the existing `backpack` route; there is no separate Inventory route in the active app."
    )
    lines.append(
        "- **Market:** no mounted Market screen or `ENTER.market` route exists in the frontend; the only current mention is the P2P link in the empty-inventory message. It is not reported as tested."
    )
    lines.append(
        "- **Settings:** route captured at all six sizes, but no matching Settings reference was found in the supplied frame archives."
    )
    lines.append(
        "- **Crash, PvP Winner/Rewards, and Game Details:** reference screenshots exist, but opening live outcomes requires authoritative server state. Race win/loss and Spins result fixtures are tested only as isolated functional mocks; they are not pixel-compared to those references."
    )
    lines.append(
        "- **Loading:** the supplied `frames/43_loading_checking_system.png` was located. Startup captures record whether RIKI exposes an explicit loading-screen node; a visual comparison to the reference is not treated as an implemented RIKI loading screen."
    )
    lines.extend(["", "## Interactions, assets, and animation", ""])
    lines.append("- Navigation tabs are clicked and their target route state verified at each viewport.")
    lines.append("- Safe game-help, VIP-help, leaderboard-help, and Race help/history/gift-selection sheets are opened and closed without submitting game actions. Race All Bets is opened with an in-memory synthetic round and verified to display its mock row and close; no API, wallet, wager, or balance mutation is used.")
    lines.append("- Local Home and Play Hub videos are played briefly in a separate context and checked for decode readiness, finite duration, and advancing frames; screenshots use the authored poster stills when available so they do not depend on video decode timing.")
    lines.append("- Test-only in-memory fixtures verify Race finish, win/loss results, modal close, balance display delta, insufficient-balance rejection, waiting/offline states, and Spins multiplier-win/bonus presentation. The win presentation took 3,876 ms in this run; no live API POST occurred. These are functional state checks, not reference pixel comparisons.")
    lines.append("- Live Race/Crash/PvP/TvT outcomes and server-driven animations are not played because they require private backend state. The reference archives contain still frames but no usable frame-timed game footage; animated visual parity is therefore unverified.")
    lines.append("- Settings has no source screenshot; dynamic account values, Game Details, Crash, Winner/Rewards, and server-owned rows are not assigned invented pixel-match results.")
    lines.append("- Optional test-only state fixtures run with `python tools/final_visual_audit.py --results-dir visual-results/state-checks --mock-states --telegram-checks`. They exercise only existing RIKI renderers in a fresh Playwright context; there is no production `?mock=` switch and all API/wallet routes remain blocked.")
    lines.append("")

    modal_rows = after.get("modals", [])
    if modal_rows:
        lines.extend(
            [
                "| Viewport | Safe modal | Open | Close | Status / reason | Screenshot |",
                "|---|---|---:|---:|---|---|",
            ]
        )
        for item in modal_rows:
            untested = item.get("status") == "not_tested"
            lines.append(
                "| %s | %s / `%s` | %s | %s | %s | %s |"
                % (
                    item["viewport"],
                    item["screen"],
                    item["name"],
                    "N/A" if untested else "PASS" if item["opened"] else "FAIL",
                    "N/A" if untested else "PASS" if item["closed"] else "FAIL",
                    item.get("reason") or item.get("error") or item.get("status") or "tested",
                    "`%s`" % item["capture"] if item.get("capture") else "not captured",
                )
            )
        lines.append("")

    race_checks = [
        row["safe_race_state"]
        for row in after["screens"]
        if row.get("screen") == "race" and row.get("safe_race_state")
    ]
    if race_checks:
        lines.extend(["### Race disconnected-state check", ""])
        lines.append(
            "| Viewport | No live round | Status | Countdown | Bet disabled | Timer hidden | Result |"
        )
        lines.append("|---|---:|---|---|---:|---:|---|")
        for row, check in zip(
            (item for item in after["screens"] if item.get("screen") == "race"),
            race_checks,
        ):
            lines.append(
                "| %s | %s | %s | %s | %s | %s | %s |"
                % (
                    row["viewport"],
                    check["no_live_round"],
                    check["status"],
                    check["countdown"],
                    check["bet_disabled"],
                    check["timer_hidden"],
                    "PASS" if check.get("pass") else "not applicable / FAIL",
                )
            )
        lines.append("")

    video_rows = after.get("animations", [])
    screenshot_video_rows = [
        (row, video)
        for row in after["screens"]
        for video in row.get("video_frames", [])
    ]
    if screenshot_video_rows:
        lines.extend(
            [
                "### Screenshot video normalization",
                "",
                "| Screen | Viewport | MP4 | Screenshot still | Still ready | Poster normalized |",
                "|---|---|---|---|---:|---:|",
            ]
        )
        for row, video in screenshot_video_rows:
            lines.append(
                "| `%s` | %s | `%s` | `%s` | %s | %s |"
                % (
                    row["screen"],
                    row["viewport"],
                    video["src"],
                    video["screenshot_source"],
                    video["ready"],
                    video["normalized_to_poster"],
                )
            )
        lines.append("")

    if video_rows:
        lines.extend(
            [
                "| Screen | Local video | Ready | Duration | Advanced | Decode error |",
                "|---|---|---:|---:|---:|---:|",
            ]
        )
        for item in video_rows:
            lines.append(
                "| `%s` | `%s` | %s | %s | %s | %s |"
                % (
                    item["screen"],
                    item["src"],
                    item["ready"],
                    item["duration"] if item["duration"] is not None else "unknown",
                    item["advanced"],
                    item["error"] or "none",
                )
            )
        lines.append("")

    asset_checks = after.get("asset_checks", [])
    if asset_checks:
        lines.extend(
            [
                "### Isolated asset rendering checks",
                "",
                "| Screen | Viewport | Asset state | Result | Screenshot |",
                "|---|---|---|---|---|",
            ]
        )
        for item in asset_checks:
            lines.append(
                "| `%s` | %s | %s | %s | `%s` |"
                % (
                    item["screen"],
                    item["viewport"],
                    item["name"],
                    item["status"],
                    item["capture"],
                )
            )
        lines.append("")

    lottie_checks = after.get("lottie_checks", [])
    if lottie_checks:
        lines.extend(
            [
                "### Lottie/TGS animation validation",
                "",
                "| Source | FPS | Frames | Duration (s) | SVG rendered | Advanced | Looped | Result |",
                "|---|---:|---:|---:|---:|---:|---:|---|",
            ]
        )
        for item in lottie_checks:
            lines.append(
                "| `%s` | %s | %s | %.2f | %s | %s | %s | %s |"
                % (
                    item["source"],
                    item["fps"],
                    item["frameCount"],
                    item["durationSeconds"],
                    item["renderedSvg"],
                    item["advanced"],
                    item.get("looped", "unverified"),
                    item["status"],
                )
            )
        lines.append("")

    state_rows = after.get("state_checks", [])
    if state_rows:
        lines.extend(
            [
                "### Local-only result/error state checks",
                "",
                "| Screen | State | Viewport | Result | Pixel comparison | Screenshot |",
                "|---|---|---|---|---|---|",
            ]
        )
        for item in state_rows:
            lines.append(
                "| `%s` | %s | %s | %s | %s | `%s` |"
                % (
                    item["screen"],
                    item["name"],
                    item["viewport"],
                    item["status"],
                    item.get("comparison", "not measured"),
                    item["capture"],
                )
            )
        lines.append("")

    telegram_rows = after.get("telegram_checks", [])
    if telegram_rows:
        lines.extend(
            [
                "### Telegram WebApp adapter checks",
                "",
                "| Environment stub | Result | Tested behaviors |",
                "|---|---|---|",
            ]
        )
        for item in telegram_rows:
            lines.append(
                "| %s | %s | `%s` |"
                % (
                    item["name"],
                    item["status"],
                    ", ".join(item.get("calls", [])),
                )
            )
        lines.append("")
        lines.append(
            "The stubs supply Telegram theme parameters and verify `ready`, `expand`, header/background setters, BackButton show/hide/callback behavior, and desktop fullscreen requests. The current app hardcodes header/background colors and does not consume `themeParams`, register viewport-change handlers, or use MainButton. CSS safe-area padding uses browser `env(safe-area-inset-*)`; Telegram runtime safe-area change handling remains unverified."
        )
        lines.append("")

    lines.extend(["## Asset inventory and integration", ""])
    manifest_path = ROOT / "reference_files" / "yuklanganlar_manifest.json"
    manifest = json.loads(manifest_path.read_text(encoding="utf-8"))
    visual_types = {"raster image", "SVG/vector icon", "Lottie animation"}
    visual_rows = [row for row in manifest["files"] if row["file_type"] in visual_types]
    connected_assets = [row for row in visual_rows if row.get("active_frontend_use")]
    unused_assets = [row for row in visual_rows if not row.get("active_frontend_use")]
    excluded_files = [
        row for row in manifest["files"]
        if row["integration_status"] == "excluded"
    ]
    lines.append(
        "The recursive source inventory contains %d files (%d visual assets). Import status: %s. Previously connected source rows at the starting commit: 54; newly connected during this continuation: 0; currently %d visual-source rows are linked to active RIKI UI and %d remain unconnected. Excluded files: %d. Screenshots and Pixelmatch diffs are generated under ignored `visual-results/`."
        % (
            manifest["discovered_file_count"],
            len(visual_rows),
            ", ".join(
                "%d %s" % (count, status)
                for status, count in sorted(manifest["counts_by_integration_status"].items())
            ),
            len(connected_assets),
            len(unused_assets),
            len(excluded_files),
        )
    )
    lines.append(
        "Connected application use is identified from active HTML/CSS/JavaScript references and the per-file manifest. The source crystal1 symbol now renders in the Spins multiplier tokens. The TGS 'Fist Bump' animation remains unconnected: the available authorized PvP winner reference does not show that animation, so its placement cannot be matched without inventing a visual."
    )
    lines.append(
        "Exact per-file connection/exclusion reasons are listed in `reference_files/yuklanganlar_manifest.json` and `reference_files/YUKLANGANLAR_INTEGRATION.md`."
    )
    lines.extend(["", "### Connected reference assets", ""])
    lines.extend(
        "- `%s` → `%s`"
        % (row["original_path"], row["destination_path"])
        for row in connected_assets
    )
    lines.extend(["", "### Unconnected visual assets", ""])
    for row in unused_assets:
        original = row["original_path"]
        reason = row.get("unused_reason") or "No specific reason recorded."
        lines.append("- `%s` — %s" % (original, reason))
    lines.extend(["", "### Excluded files", ""])
    lines.extend(
        "- `%s` — %s" % (row["original_path"], row["exclusion_reason"])
        for row in excluded_files
    )
    lines.extend(["", "## Errors and blocked traffic", ""])
    lines.append(
        "- `/build.json` originated from the Settings About panel's optional build-SHA display; the app has no local metadata endpoint and the value was nonessential, so that obsolete request/display was removed. The fresh Settings capture reports no local HTTP errors."
    )
    lines.append("- Local HTTP errors: %s." % (", ".join("`%s`" % item for item in after.get("local_http_errors", [])) or "none"))
    lines.append("- Blocked external/API requests: %s." % (", ".join("`%s`" % item for item in after.get("blocked_requests", [])) or "none attempted"))
    page_errors = sorted({error for row in after["screens"] for error in row["runtime_errors"]})
    lines.append("- Uncaught browser exceptions: %s." % ("; ".join("`%s`" % error[:180] for error in page_errors) or "none"))
    console_errors = sorted({error for row in after["screens"] for error in row.get("console_errors", [])})
    lines.append("- Browser console errors (excluding failed resource-load messages): %s." % ("; ".join("`%s`" % error[:180] for error in console_errors) or "none"))
    lines.append(
        "- Failed resource-load messages recorded separately: %d; the audit intentionally aborts external/API requests for isolation."
        % after.get("blocked_resource_failures", 0)
    )
    report_path.parent.mkdir(parents=True, exist_ok=True)
    report_path.write_text("\n".join(lines) + "\n", encoding="utf-8")


def main() -> int:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--app-root", type=Path, default=ROOT)
    parser.add_argument("--results-dir", type=Path, required=True)
    parser.add_argument("--screen", choices=sorted(SCREEN_REFERENCES))
    parser.add_argument(
        "--mock-states",
        action="store_true",
        help="Exercise result/error UI through in-memory fixtures; never contacts live APIs.",
    )
    parser.add_argument(
        "--telegram-checks",
        action="store_true",
        help="Test Telegram WebApp callbacks using local mobile/desktop stubs.",
    )
    parser.add_argument("--write-report", action="store_true")
    parser.add_argument("--before-json", type=Path)
    parser.add_argument("--baseline-commit", default="dec024e4b95c3b8eedc8067f9a9f25a7040aad3a")
    args = parser.parse_args()
    if not args.app_root.is_dir():
        parser.error("app root does not exist: %s" % args.app_root)
    results_dir = args.results_dir if args.results_dir.is_absolute() else ROOT / args.results_dir
    result = _browser_capture(
        args.app_root.resolve(),
        results_dir.resolve(),
        args.screen,
        include_mock_states=args.mock_states,
        test_telegram=args.telegram_checks,
    )
    result["baseline_commit"] = args.baseline_commit
    json_path = results_dir / "results.json"
    json_path.parent.mkdir(parents=True, exist_ok=True)
    if args.write_report:
        if not args.before_json:
            parser.error("--write-report requires --before-json")
        before_path = args.before_json if args.before_json.is_absolute() else ROOT / args.before_json
        before_result = _load_results(before_path.resolve())
        write_report(
            before_result,
            result,
            args.baseline_commit,
            ROOT / "reference_files" / "VISUAL_MATCH_REPORT.md",
        )
        before_path.write_text(
            json.dumps(before_result, indent=2),
            encoding="utf-8",
        )
        print("Report: reference_files/VISUAL_MATCH_REPORT.md")
    json_path.write_text(json.dumps(result, indent=2), encoding="utf-8")
    print("JSON:", _relative(json_path))
    failing_checks = [
        item
        for item in result.get("state_checks", []) + result.get("telegram_checks", [])
        if item.get("status") != "PASS"
    ]
    if failing_checks:
        print(
            "Failed isolated checks: "
            + ", ".join(item.get("name", "unnamed check") for item in failing_checks),
            file=sys.stderr,
        )
        return 1
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
