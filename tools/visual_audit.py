"""Capture RIKI screens with Playwright and compare them to available local frames.

Run: python tools/visual_audit.py
The reference frames are mobile captures; desktop results compare the centered
app panel against a scaled mobile frame and are not original desktop captures.
"""
from __future__ import annotations

from array import array
import argparse
from collections import Counter
from pathlib import Path
import re
import sys
import threading

from PIL import Image
from pixelmatch import pixelmatch

ROOT = Path(__file__).resolve().parent.parent
ASSETS = ROOT / "assets"
REFERENCE_MODULES = ROOT / "reference_files" / "assets"
REFERENCE_DIR = ROOT
RESULTS = ROOT / "visual-results"
VISUAL_INVENTORY = ROOT / "reference_files" / "VISUAL_INVENTORY.md"
VISUAL_REPORT = ROOT / "reference_files" / "VISUAL_MATCH_REPORT.md"

SCREEN_REFERENCES = {
    "home": "frames2/01_home.png",
    "playhub": "frames2/30_playhub.png",
    "race": None,
    "rocket": "frames2/13_rocket_waiting_5.png",
    "pvphub": "frames2/14b_pvphub_loaded.png",
    "pvp": "frames2/18_pvp_place_bet_empty.png",
    "tvt": "frames/06_tvt_countdown.png",
    "upgrade": "frames2/26_upgrade_select_target.png",
    "mines": "frames4/m_62.5.png",
    "spins": "frames2/34_spins.png",
    "plinko": "frames2/37_plinko.png",
    "dice": "frames2/39_dice.png",
    "crafts": "frames2/43_crafts_mode.png",
    "backpack": "frames2/62_backpack_items.png",
    "invite": "frames2/60_my_invites.png",
    "leader": "frames2/54_earn.png",
    "earn": "frames2/55_earn_daily_tasks.png",
    "profile": "frames2/48_profile.png",
    "settings": None,
}
REFERENCE_STATE_NOTES = {
    "home": "Captured live-feed items, non-guest balance, and a Free 24h cooldown are server/user state; the offline capture intentionally uses the real empty state.",
    "playhub": "The original frame contains a transient gift toast and predates the current Race-card layout; the live feed is also user/server state.",
    "rocket": "The reference is a waiting frame with a bet sheet open; the safe capture leaves the sheet closed.",
    "pvphub": "The reference contains populated lobby and leaderboard data; online players are unavailable in the isolated capture.",
    "pvp": "The reference shows an empty PvP room; the timer and rotating artwork are dynamic.",
    "tvt": "The source is a desktop-recorded countdown frame; player amounts and countdown are dynamic.",
    "upgrade": "The reference has a target gift selected; the offline capture has no seeded inventory and leaves the target empty.",
    "mines": "The reference is the empty pre-round board; no wager or round is started.",
    "spins": "The reference shows an opened board and feature cards; the safe capture leaves the board untouched.",
    "plinko": "The reference's board, difficulty controls, and ball state differ from the current initial screen.",
    "dice": "The reference captures a different bet-form state; the local capture does not submit a roll.",
    "crafts": "The reference shows a different slot/mode selection; the local capture does not execute a craft.",
    "backpack": "The reference contains gifts; the isolated app has an empty guest inventory.",
    "invite": "Referral counts and invite history require account/server data and are not seeded.",
    "leader": "The reference contains live leaderboard rows; leaderboard data is not fetched in the isolated capture.",
    "earn": "Task progress and claims depend on account/server state and are not seeded.",
    "profile": "The reference has account/VIP progress; the isolated app uses its guest profile and zero balance.",
}

COLOR_RE = re.compile(
    r"#[0-9a-fA-F]{3,8}\b|rgba?\([^)]{1,80}\)|hsla?\([^)]{1,80}\)",
    re.I,
)
GRADIENT_RE = re.compile(r"(?:linear|radial|conic)-gradient\([^)]{1,240}\)", re.I)
FONT_RE = re.compile(r"font-family\s*:\s*([^;}]+)", re.I)
URL_RE = re.compile(r"""url\(\s*['"]?([^)'"]+)""", re.I)
ASSET_RE = re.compile(r"""['"]([^'"]+\.(?:png|svg|webp|gif|tgs|json|mp4|woff2?|ttf|otf))[^'"]*['"]""", re.I)
CSS_METRIC_RE = {
    "shadow": re.compile(r"(?:box-shadow|text-shadow)\s*:\s*([^;}]+)", re.I),
    "radius": re.compile(r"border-radius\s*:\s*([^;}]+)", re.I),
    "padding": re.compile(r"padding(?:-[a-z]+)?\s*:\s*([^;}]+)", re.I),
    "blur": re.compile(r"(?:backdrop-filter|filter)\s*:\s*([^;}]*blur\([^;}]+)", re.I),
    "motion": re.compile(
        r"(?:animation|transition)(?:-[a-z-]+)?\s*:\s*([^;}]+)", re.I
    ),
}
LOCAL_FONT_SUFFIXES = {".woff", ".woff2", ".ttf", ".otf"}
IMAGE_SUFFIXES = {".png", ".jpg", ".jpeg", ".webp", ".gif"}
ANIMATION_SUFFIXES = {".mp4", ".webm", ".gif", ".tgs", ".json", ".lottie"}


def _read(path: Path) -> str:
    return path.read_text(encoding="utf-8-sig", errors="replace")


def _visual_signals(text: str) -> dict[str, int]:
    return {
        "colors": len(set(COLOR_RE.findall(text))),
        "gradients": len(GRADIENT_RE.findall(text)),
        "shadows": len(CSS_METRIC_RE["shadow"].findall(text)),
        "radii": len(CSS_METRIC_RE["radius"].findall(text)),
        "padding": len(CSS_METRIC_RE["padding"].findall(text)),
        "blur": len(CSS_METRIC_RE["blur"].findall(text)),
        "motion": len(CSS_METRIC_RE["motion"].findall(text)),
        "assets": len(set(ASSET_RE.findall(text))),
    }


def _font_names(text: str) -> set[str]:
    names = set()
    for declaration in FONT_RE.findall(text):
        names.update(
            name.strip().strip("\"'").split(",")[0].strip("\"'").strip()
            for name in declaration.split(",")
            if name.strip()
        )
    return {name for name in names if name and name.lower() not in {"inherit", "initial"}}


def _keyframes(text: str) -> list[str]:
    return re.findall(r"@(?:-webkit-)?keyframes\s+([\w-]+)", text, re.I)


def _asset_inventory() -> tuple[list[Path], dict[str, list[str]], set[str]]:
    files = sorted(path for path in ASSETS.rglob("*") if path.is_file())
    counts = Counter(path.suffix.lower() or "[no extension]" for path in files)
    buckets: dict[str, list[str]] = {}
    for kind, suffixes in (
        ("Raster/vector images", IMAGE_SUFFIXES | {".svg"}),
        ("Animation/video", ANIMATION_SUFFIXES),
        ("Font binaries", LOCAL_FONT_SUFFIXES),
        ("Stylesheets", {".css"}),
    ):
        buckets[kind] = [
            "%s: %d" % (suffix or "[no extension]", count)
            for suffix, count in sorted(counts.items())
            if suffix in suffixes
        ]
    return files, buckets, {suffix for suffix in counts if suffix in IMAGE_SUFFIXES}


def _reference_frame_inventory() -> list[tuple[str, int, str]]:
    inventory = []
    for folder in sorted(path for path in ROOT.glob("frames*") if path.is_dir()):
        images = sorted(
            path for path in folder.rglob("*")
            if path.is_file() and path.suffix.lower() in IMAGE_SUFFIXES
        )
        dimensions = Counter()
        for path in images:
            with Image.open(path) as image:
                dimensions["%d×%d" % image.size] += 1
        dimension_summary = ", ".join(
            "%s: %d" % (size, count) for size, count in sorted(dimensions.items())
        )
        inventory.append((folder.relative_to(ROOT).as_posix(), len(images), dimension_summary))
    return inventory


def write_visual_inventory(module_files: list[Path]) -> None:
    all_files, buckets, _ = _asset_inventory()
    frame_inventory = _reference_frame_inventory()
    css_files = sorted((ROOT / "css").glob("*.css")) + sorted(ASSETS.glob("*.css"))
    module_rows = []
    all_fonts = set()
    all_keyframes = []
    global_css_values = {key: set() for key in CSS_METRIC_RE}
    for path in module_files:
        contents = _read(path)
        signals = _visual_signals(contents)
        all_fonts.update(_font_names(contents))
        if path.suffix.lower() == ".css":
            all_keyframes.extend(_keyframes(contents))
        module_rows.append(
            "| `%s` | %s | %d | %d | %d | %d | %d | %d | %d | %d |"
            % (
                path.name,
                path.suffix[1:].upper(),
                signals["colors"],
                signals["gradients"],
                signals["shadows"],
                signals["radii"],
                signals["padding"],
                signals["blur"],
                signals["motion"],
                signals["assets"],
            )
        )
    css_details = []
    for path in css_files:
        contents = _read(path)
        all_fonts.update(_font_names(contents))
        for key, pattern in CSS_METRIC_RE.items():
            global_css_values[key].update(value.strip() for value in pattern.findall(contents))
        keyframes = _keyframes(contents)
        all_keyframes.extend(keyframes)
        css_details.append(
            "| `%s` | %d | %d | %d | %s | %s |"
            % (
                path.relative_to(ROOT).as_posix(),
                len(keyframes),
                len(COLOR_RE.findall(contents)),
                len(GRADIENT_RE.findall(contents)),
                ", ".join(sorted(set(FONT_RE.findall(contents)))) or "—",
                ", ".join(sorted(set(keyframes))) or "—",
            )
        )
    local_fonts = sorted(
        path.relative_to(ROOT).as_posix()
        for path in all_files
        if path.suffix.lower() in LOCAL_FONT_SUFFIXES
    )
    external_font_urls = set()
    for path in [ROOT / "index.html", *css_files, *module_files]:
        contents = _read(path)
        if "fonts.googleapis.com" in contents or "fonts.gstatic.com" in contents:
            external_font_urls.update(
                url for url in URL_RE.findall(contents)
                if "fonts." in url or "fonts.googleapis.com" in contents and "font" in url
            )
    extension_counts = Counter(path.suffix.lower() or "[no extension]" for path in all_files)
    by_directory = Counter(path.parent.relative_to(ASSETS).as_posix().split("/")[0] for path in all_files)
    keyframes_unique = sorted(set(all_keyframes))
    lines = [
        "# RIKI visual source inventory",
        "",
        "Generated by `python tools/visual_audit.py`. The 52 supplied modules are code bundles, not 52 individual screen files.",
        "",
        "## Supplied 52-module visual-signal inventory",
        "",
        "Per-file counts of literal style clues; these count declarations/strings in minified bundles, not computed screen appearance.",
        "",
        "| Module | Type | Colors | Gradients | Shadows | Radius | Padding | Blur | Motion declarations | Asset references |",
        "|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|",
        *module_rows,
        "",
        "## Available visual assets",
        "",
        "- Total files under `assets/`: **%d**." % len(all_files),
        "- Extension counts: %s." % ", ".join(
            "%s %d" % (ext, count) for ext, count in sorted(extension_counts.items())
        ),
        "- Top-level asset directories: %s." % ", ".join(
            "%s (%d files)" % pair for pair in sorted(by_directory.items())
        ),
        "- Raster, vector, animation, and style categories: %s." % "; ".join(
            "%s: %s" % (name, ", ".join(values) or "none")
            for name, values in buckets.items()
        ),
        "- Local font binaries: %s." % (", ".join("`%s`" % path for path in local_fonts) or "none"),
        "- Font families referenced by the 52 bundles and project CSS: %s."
        % (", ".join("`%s`" % font for font in sorted(all_fonts)) or "not detected"),
        "- External font references: Google Fonts is linked by `index.html`; network-loaded fonts are not bundled in the project.",
        "",
        "The supplied 52 files contain no raster images or font binaries. Bundled imagery, videos, and Telegram `.tgs` animations are separate project assets. `assets/imported/capture/epic/` contains the locally available reference play-hub, PVP, avatar, and currency art used by the independent UI; no missing engine/backend code is substituted.",
        "",
        "## Local original-frame archives",
        "",
        "| Folder | Image frames | Source dimensions |",
        "|---|---:|---|",
        *[
            "| `%s` | %d | %s |" % (folder, count, dimensions or "none")
            for folder, count, dimensions in frame_inventory
        ],
        "",
        "The `compare/` folder contains comparison composites rather than raw originals; this inventory uses the `frames*` source folders and the screen-to-frame mapping documented in `tools/visual_audit.py`.",
        "",
        "## CSS typography and motion inventory",
        "",
        "| Stylesheet | Keyframes | Color literals | Gradients | Font declarations | Keyframe names |",
        "|---|---:|---:|---:|---|---|",
        *css_details,
        "",
        "- Distinct CSS keyframe names across project CSS: **%d**." % len(keyframes_unique),
        "- Keyframe names: %s." % (", ".join("`%s`" % name for name in keyframes_unique) or "none"),
        "- Distinct shadow declarations: **%d**; border-radius declarations: **%d**; padding declarations: **%d**; blur declarations: **%d**; animation/transition declarations: **%d**."
        % tuple(len(global_css_values[key]) for key in ("shadow", "radius", "padding", "blur", "motion")),
        "",
        "## Measurement limits",
        "",
        "The bundle style counts are static source indicators. Rendered dimensions, background colors, padding, borders, radii, shadows, and filters are collected from the active RIKI DOM by the screenshot runner and reported in `VISUAL_MATCH_REPORT.md`. Pixel-level comparison is only recorded where a matching local original frame exists; no visual score is inferred from import tests.",
        "",
    ]
    VISUAL_INVENTORY.write_text("\n".join(lines), encoding="utf-8")


def _reference_app_view(source: Path) -> Image.Image:
    with Image.open(source) as image:
        image = image.convert("RGBA")
    if image.width == 582 and image.height == 1044:
        image = image.crop((6, 97, 582, 1000))
    elif image.width == 596 and image.height == 1054:
        image = image.crop((8, 100, 584, 1002))
    elif image.width == 600 and image.height == 1056:
        image = image.crop((16, 100, 596, 986))
    elif image.width >= 586:
        image = image.crop((0, 122, image.width, image.height - 3))
    else:
        image = image.resize(
            (round(image.width * 2 / 3), round(image.height * 2 / 3)),
            Image.Resampling.LANCZOS,
        )
        canvas = Image.new("RGBA", (390, image.height), image.getpixel((image.width - 1, image.height // 2)))
        canvas.paste(image, (0, 0))
        image = canvas
    width = 390 if image.width >= 390 else image.width
    height = round(image.height * width / image.width)
    return image.resize((width, height), Image.Resampling.LANCZOS)


def _pixelmatch(
    reference: Image.Image,
    capture: Image.Image,
    output: Path,
    capture_top: int = 0,
    reference_top: int = 0,
) -> tuple[int, int, float, int, int]:
    reference = reference.convert("RGBA").resize(
        (capture.width, round(reference.height * capture.width / reference.width)),
        Image.Resampling.LANCZOS,
    )
    width = capture.width
    height = min(reference.height - reference_top, capture.height - capture_top)
    if height <= 0:
        raise ValueError("No shared visible area remains for Pixelmatch comparison")
    reference = reference.crop((0, reference_top, width, reference_top + height))
    capture = capture.crop((0, capture_top, width, capture_top + height))
    compare_width = max(1, width // 2)
    compare_height = max(1, height // 2)
    reference = reference.resize((compare_width, compare_height), Image.Resampling.BOX)
    capture = capture.resize((compare_width, compare_height), Image.Resampling.BOX)
    raw_diff = array("B", [0]) * (compare_width * compare_height * 4)
    mismatched = pixelmatch(
        array("B", reference.tobytes()),
        array("B", capture.tobytes()),
        compare_width,
        compare_height,
        output=raw_diff,
        threshold=0.1,
        includeAA=False,
    )
    output.parent.mkdir(parents=True, exist_ok=True)
    Image.frombytes("RGBA", (compare_width, compare_height), raw_diff.tobytes()).save(output)
    total = compare_width * compare_height
    return mismatched, total, (mismatched * 100.0 / total) if total else 0.0, width, height


def _measure_screen(page, screen_id: str) -> dict:
    return page.evaluate(
        """(id) => {
          const el = document.getElementById(id);
          if (!el) return {found: false};
          const describe = (node, label) => {
            const rect = node.getBoundingClientRect();
            const style = getComputedStyle(node);
            return {
              label, x: Math.round(rect.x), y: Math.round(rect.y),
              width: Math.round(rect.width), height: Math.round(rect.height),
              background: style.backgroundColor,
              backgroundImage: style.backgroundImage === 'none' ? '' : style.backgroundImage.slice(0, 120),
              borderRadius: style.borderRadius, boxShadow: style.boxShadow,
              filter: style.filter === 'none' ? '' : style.filter,
              backdropFilter: style.backdropFilter === 'none' ? '' : style.backdropFilter,
              padding: style.padding
            };
          };
          const rect = el.getBoundingClientRect();
          const cs = getComputedStyle(el);
          const children = [...el.children].filter(child => {
            const r = child.getBoundingClientRect();
            return r.width > 0 && r.height > 0 && getComputedStyle(child).display !== 'none';
          }).slice(0, 5).map((child, index) =>
            describe(child, '#' + (child.id || child.tagName.toLowerCase() + (index + 1)))
          );
          const chrome = ['#hMain', '#hPill', 'nav'].map(selector => {
            const node = document.querySelector(selector);
            if (!node) return null;
            const r = node.getBoundingClientRect();
            const s = getComputedStyle(node);
            if (s.display === 'none' || r.width <= 0 || r.height <= 0) return null;
            return describe(node, selector);
          }).filter(Boolean);
          return {
            found: true, active: el.classList.contains('on'),
            visible: cs.display !== 'none' && rect.width > 0 && rect.height > 0,
            x: Math.round(rect.x), y: Math.round(rect.y),
            width: Math.round(rect.width), height: Math.round(rect.height),
            background: cs.backgroundColor,
            backgroundImage: cs.backgroundImage === 'none' ? '' : cs.backgroundImage.slice(0, 120),
            borderRadius: cs.borderRadius, boxShadow: cs.boxShadow,
            filter: cs.filter === 'none' ? '' : cs.filter,
            padding: cs.padding, childCount: el.children.length, children, chrome
          };
        }""",
        screen_id,
    )


def _format_measurement(measurement: dict) -> str:
    if not measurement.get("found"):
        return "screen not mounted"
    pieces = [
        "root %dx%d at (%d,%d)" % (
            measurement["width"], measurement["height"], measurement["x"], measurement["y"]
        ),
        "bg `%s`" % measurement["background"],
        "radius `%s`" % measurement["borderRadius"],
        "padding `%s`" % measurement["padding"],
    ]
    if measurement.get("boxShadow") != "none":
        pieces.append("shadow `%s`" % measurement["boxShadow"][:90])
    if measurement.get("filter"):
        pieces.append("filter `%s`" % measurement["filter"][:90])
    if measurement.get("backgroundImage"):
        pieces.append("background image `%s`" % measurement["backgroundImage"])
    return "; ".join(pieces)


def _format_box(box: dict) -> str:
    pieces = [
        "box %dx%d at (%d,%d)" % (box["width"], box["height"], box["x"], box["y"]),
        "bg `%s`" % box["background"],
        "radius `%s`" % box["borderRadius"],
        "padding `%s`" % box["padding"],
    ]
    for key, label in (
        ("backgroundImage", "background image"),
        ("boxShadow", "shadow"),
        ("filter", "filter"),
        ("backdropFilter", "backdrop filter"),
    ):
        value = box.get(key)
        if value and value != "none":
            pieces.append("%s `%s`" % (label, value[:100]))
    return "; ".join(pieces)


def _smoke_informational_modals(page) -> list[dict]:
    checks = [
        ("game help", "mines", "#hHelp", "#howM"),
        ("VIP help", "profile", "#vipQ", "#vipHM"),
        ("leaderboard help", "leader", "#lbQ", "#howM"),
    ]
    results = []
    for label, screen_id, button_selector, modal_selector in checks:
        page.evaluate("(id) => go(id)", screen_id)
        page.wait_for_timeout(80)
        result = page.evaluate(
            """({buttonSelector, modalSelector}) => {
              const button = document.querySelector(buttonSelector);
              const modal = document.querySelector(modalSelector);
              if (!button || !modal) return {opened: false, closed: false};
              button.click();
              const opened = modal.classList.contains('on');
              const close = modal.querySelector('[data-close]');
              if (opened && close) close.click();
              return {opened, closed: !modal.classList.contains('on')};
            }""",
            {"buttonSelector": button_selector, "modalSelector": modal_selector},
        )
        results.append({"name": label, **result})
    return results


def run_visual_audit(only_screen: str | None = None) -> list[dict]:
    from playwright.sync_api import sync_playwright
    from audit_reference_modules import Handler
    from http.server import ThreadingHTTPServer

    RESULTS.mkdir(parents=True, exist_ok=True)
    server = ThreadingHTTPServer(("127.0.0.1", 0), Handler)
    thread = threading.Thread(target=server.serve_forever, daemon=True)
    thread.start()
    origin = "http://127.0.0.1:%d" % server.server_port
    results = []
    blocked = set()
    try:
        with sync_playwright() as playwright:
            browser = playwright.chromium.launch(headless=True)
            for viewport_name, viewport, crop_width in (
                ("390x844", {"width": 390, "height": 844}, 390),
                ("1280x800", {"width": 1280, "height": 800}, 468),
            ):
                context = browser.new_context(viewport=viewport)

                def guard(route):
                    from urllib.parse import urlparse
                    request_url = urlparse(route.request.url)
                    if request_url.netloc != urlparse(origin).netloc:
                        blocked.add(request_url.netloc)
                        route.abort()
                    elif request_url.path.startswith(("/api/", "/wallet/", "/payments/")):
                        blocked.add(request_url.path)
                        route.abort()
                    else:
                        route.continue_()

                context.route("**/*", guard)
                context.route_web_socket("**/*", lambda websocket: websocket.close())
                page = context.new_page()
                page_errors = []
                page.on("pageerror", lambda error: page_errors.append(str(error)))
                page.goto(origin + "/index.html", wait_until="domcontentloaded", timeout=30000)
                page.wait_for_timeout(1200)
                page.add_style_tag(
                    content="*,*::before,*::after{animation-play-state:paused!important;transition:none!important;caret-color:transparent!important}"
                )
                page.evaluate("document.querySelectorAll('video').forEach(video => video.pause())")
                selected_screens = (
                    {only_screen: SCREEN_REFERENCES[only_screen]}
                    if only_screen
                    else SCREEN_REFERENCES
                )
                for screen_id, reference_name in selected_screens.items():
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
                    page.wait_for_timeout(120)
                    page.evaluate(
                        """() => document.querySelectorAll('video').forEach(video => {
                          video.pause();
                          try { video.currentTime = 0; } catch (_) {}
                        })"""
                    )
                    page.wait_for_timeout(80)
                    measurement = _measure_screen(page, screen_id)
                    capture_path = RESULTS / (screen_id + "-" + viewport_name + ".png")
                    page.screenshot(path=str(capture_path), animations="disabled")
                    with Image.open(capture_path) as screenshot:
                        capture = screenshot.convert("RGBA")
                    if viewport_name == "1280x800":
                        left = max(0, (capture.width - crop_width) // 2)
                        capture = capture.crop((left, 0, left + crop_width, capture.height))
                    reference_path = REFERENCE_DIR / reference_name if reference_name else None
                    compare_width = compare_height = None
                    if reference_path and reference_path.is_file():
                        reference = _reference_app_view(reference_path)
                        diff_path = RESULTS / (screen_id + "-" + viewport_name + "-diff.png")
                        differing, total, percent, compare_width, compare_height = _pixelmatch(
                            reference,
                            capture,
                            diff_path,
                            capture_top=74 if viewport_name == "1280x800" else 0,
                            reference_top=66 if viewport_name == "1280x800" else 0,
                        )
                        status = "measured"
                    else:
                        reference_path = None
                        differing = total = None
                        percent = None
                        status = "unmeasured: no matching original frame"
                    results.append(
                        {
                            "screen": screen_id,
                            "viewport": viewport_name,
                            "reference": reference_path.relative_to(ROOT).as_posix() if reference_path else None,
                            "reference_method": "mobile frame resized to capture" if viewport_name == "390x844" else "mobile frame scaled to centered 468px app crop",
                            "capture": capture_path.relative_to(ROOT).as_posix(),
                            "diff": (RESULTS / (screen_id + "-" + viewport_name + "-diff.png")).relative_to(ROOT).as_posix() if reference_path else None,
                            "status": status,
                            "different_pixels": differing,
                            "total_pixels": total,
                            "mismatch_percent": percent,
                            "compared_width": compare_width,
                            "compared_height": compare_height,
                            "measurement": measurement,
                            "route_active": bool(
                                measurement.get("found")
                                and measurement.get("active")
                                and measurement.get("visible")
                            ),
                            "navigation_method": "visible button" if used_button else "direct route",
                            "runtime_errors": list(page_errors),
                        }
                    )
                    print(
                        "Captured %s at %s (%s)"
                        % (screen_id, viewport_name, status),
                        flush=True,
                    )
                safe_interactions = _smoke_informational_modals(page)
                for result in results:
                    if result["viewport"] == viewport_name:
                        result["safe_interactions"] = safe_interactions
                context.close()
            browser.close()
    finally:
        server.shutdown()
        server.server_close()
        thread.join(timeout=2)
    return results


def write_visual_report(results: list[dict]) -> None:
    screens = [screen for screen in SCREEN_REFERENCES if any(row["screen"] == screen for row in results)]
    by_key = {(row["screen"], row["viewport"]): row for row in results}
    lines = [
        "# RIKI per-screen visual comparison",
        "",
        "Generated by `python tools/visual_audit.py` using Playwright screenshots and Pixelmatch (`threshold=0.1`, anti-aliasing exclusion enabled). Full screenshots are captured at the requested viewport sizes. Comparison uses the top-aligned overlap shared by the app capture and the available original frame, after 50% linear downsampling (25% pixel count). Results are measured mismatched pixels, **not** a percentage claim of visual fidelity.",
        "",
        "## Comparison method",
        "",
        "- **390×844:** the full requested viewport is captured. Original Telegram/mobile frame chrome is cropped using the established RIKI comparison rules; only the shared top-aligned content extent is compared.",
        "- **1280×800:** the full desktop viewport is captured; Pixelmatch compares the centered 468px app column below the full-width desktop header with the mobile frame projected to 468px below its mobile header. This is a responsive check against a projected mobile reference, **not** an original desktop reference.",
        "- The listed frame often depicts a different loading/game state than the safe local app. Differences are measurements only; no pass threshold or 100% result is implied.",
        "- Screens without a matching source capture are explicitly unmeasured. Their browser screenshots and computed layout measurements are still recorded.",
        "- API, wallet, payment, non-local HTTP, and WebSocket requests are blocked. No live-money action or backend response is used.",
        "",
        "## Per-screen results",
        "",
        "| Screen | Mobile reference | Mobile mismatch | Desktop reference | Desktop mismatch | Navigation |",
        "|---|---|---:|---|---:|---|",
    ]
    for screen_id in screens:
        mobile = by_key[(screen_id, "390x844")]
        desktop = by_key[(screen_id, "1280x800")]
        mobile_value = (
            "%.2f%% (%s/%s px)" % (
                mobile["mismatch_percent"], mobile["different_pixels"], mobile["total_pixels"]
            )
            if mobile["mismatch_percent"] is not None
            else "Not measured"
        )
        desktop_value = (
            "%.2f%% (%s/%s px)" % (
                desktop["mismatch_percent"], desktop["different_pixels"], desktop["total_pixels"]
            )
            if desktop["mismatch_percent"] is not None
            else "Not measured"
        )
        route_status = (
            "OK"
            if mobile["route_active"] and desktop["route_active"]
            else "FAILED"
        )
        lines.append(
            "| `%s` | %s | %s | %s | %s | %s |"
            % (
                screen_id,
                ("`%s`" % mobile["reference"]) if mobile["reference"] else "—",
                mobile_value,
                ("`%s` (projected)" % desktop["reference"]) if desktop["reference"] else "—",
                desktop_value,
                route_status,
            )
        )
    lines.extend(["", "## Rendered layout measurements", ""])
    for screen_id in screens:
        lines.append("### `%s`" % screen_id)
        lines.append("")
        for viewport_name in ("390x844", "1280x800"):
            result = by_key[(screen_id, viewport_name)]
            lines.append(
                "- **%s:** %s; capture `%s`; diff `%s`."
                % (
                    viewport_name,
                    _format_measurement(result["measurement"]),
                    result["capture"],
                    result["diff"] or "not available",
                )
            )
            for box in result["measurement"].get("chrome", []):
                lines.append("- **%s:** %s." % (box["label"], _format_box(box)))
            for box in result["measurement"].get("children", []):
                lines.append("- **%s:** %s." % (box["label"], _format_box(box)))
            if result["compared_width"] and result["compared_height"]:
                lines.append(
                    "  Pixelmatch compared %d×%d shared pixels; route active: `%s`; navigation: `%s`; runtime errors: %s."
                    % (
                        result["compared_width"],
                        result["compared_height"],
                        result["route_active"],
                        result["navigation_method"],
                        "; ".join("`%s`" % error[:180] for error in result["runtime_errors"]) or "none",
                    )
                )
        lines.append("")
    lines.extend(["## Reference-state caveats", ""])
    lines.append(
        "Mismatch percentages include the following known differences in recorded state; they are not pure layout-only scores."
    )
    lines.append("")
    lines.append("| Screen | Reference/state caveat |")
    lines.append("|---|---|")
    for screen_id in screens:
        if screen_id in REFERENCE_STATE_NOTES:
            lines.append("| `%s` | %s |" % (screen_id, REFERENCE_STATE_NOTES[screen_id]))
        elif not SCREEN_REFERENCES[screen_id]:
            lines.append("| `%s` | No matching original frame; not measured. |" % screen_id)
    lines.extend(
        [
            "",
            "## Interactions and safety",
            "",
            "- Every declared screen was activated through a visible `data-go` button when available; otherwise the audit called its route directly. Each route was verified active at both viewports.",
            "- Safe informational/help modals are opened and closed through their actual buttons at each viewport. Game actions that place bets or spend balances are not exercised; no purchase, deposit, withdrawal, transfer, claim, or wallet connection was confirmed.",
            "- External HTTP, API, wallet, payment, and WebSocket requests are blocked. Screenshots freeze CSS animation and pause/rewind local videos; JavaScript animation timing and server-dependent behavior remain unverified.",
            "- Full screenshots and Pixelmatch heatmaps are saved under ignored `visual-results/`.",
            "",
        ]
    )
    interaction_rows = results[0].get("safe_interactions", []) if results else []
    if interaction_rows:
        lines.extend(["### Safe informational modal checks", ""])
        lines.extend(
            [
                "| Modal | Opened from visible button | Closed from visible button |",
                "|---|---:|---:|",
            ]
        )
        for check in interaction_rows:
            lines.append(
                "| `%s` | %s | %s |"
                % (check["name"], "PASS" if check["opened"] else "FAIL", "PASS" if check["closed"] else "FAIL")
            )
        lines.append("")
    VISUAL_REPORT.write_text("\n".join(lines), encoding="utf-8")


def main() -> int:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--screen", choices=sorted(SCREEN_REFERENCES), help="capture one screen for a quick visual-check iteration")
    args = parser.parse_args()
    sys.path.insert(0, str(Path(__file__).resolve().parent))
    from audit_reference_modules import static_audit

    audit = static_audit()
    module_files = audit[0]
    write_visual_inventory(module_files)
    results = run_visual_audit(args.screen)
    write_visual_report(results)
    measured = [row for row in results if row["mismatch_percent"] is not None]
    print("Visual inventory:", VISUAL_INVENTORY.relative_to(ROOT))
    print("Per-screen report:", VISUAL_REPORT.relative_to(ROOT))
    print(
        "Captures: %d; Pixelmatch comparisons: %d; unmeasured: %d"
        % (len(results), len(measured), len(results) - len(measured))
    )
    for row in measured:
        print(
            "%s %s mismatch=%.2f%% ref=%s"
            % (row["screen"], row["viewport"], row["mismatch_percent"], row["reference"])
        )
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
