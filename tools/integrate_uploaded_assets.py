"""Safely inventory the yuklanganlar dump and import its visual assets only.

The uploaded site is a production web-app dump, not a standalone RIKI source
tree. This tool keeps endpoint snapshots, pages, and third-party bundles out of
the app while preserving the original relative paths of usable visual assets.

Example:
    python tools/integrate_uploaded_assets.py "C:\\Users\\...\\Downloads\\yuklanganlar"
"""
from __future__ import annotations

import argparse
import hashlib
import json
from pathlib import Path, PurePosixPath
import re
import shutil
from collections import Counter


ROOT = Path(__file__).resolve().parent.parent
MANIFEST = ROOT / "reference_files" / "yuklanganlar_manifest.json"
DESTINATION_PREFIX = Path("assets/imported/yuklanganlar")
VISUAL_EXTENSIONS = {
    ".png", ".jpg", ".jpeg", ".webp", ".gif", ".avif", ".svg", ".tgs",
}
RASTER_EXTENSIONS = {".png", ".jpg", ".jpeg", ".webp", ".gif", ".avif"}
STYLE_EXTENSIONS = {".css", ".scss"}
SCRIPT_EXTENSIONS = {".js", ".mjs", ".ts"}
FONT_EXTENSIONS = {".woff", ".woff2", ".ttf", ".otf"}
MEDIA_EXTENSIONS = {".mp4", ".webm", ".mp3", ".wav", ".ogg", ".m4a"}
IMPORT_STATEMENT_RE = re.compile(
    r"""(?:\bimport\s+(?:[^"']*?\s+from\s+)?|\bexport\s+[^"']*?\s+from\s+|\bimport\s*\()\s*["']([^"']+)["']""",
)
CSS_URL_RE = re.compile(r"""url\(\s*["']?([^)"']+)["']?\s*\)""", re.I)
HTML_REF_RE = re.compile(r"""\b(?:src|href|poster)\s*=\s*["']([^"']+)["']""", re.I)
BOX_ART = {
    "adult": "images/18.png",
    "arm": "images/arm.png",
    "black": "images/black_v2.png",
    "cap": "images/cap_v2.png",
    "elite": "images/elite.png",
    "farm": "images/farm2.png",
    "gem": "images/gem_v2.png",
    "heart": "images/heart.png",
    "heaven": "images/heaven.png",
    "hell": "images/hell.png",
    "kitty": "images/kitty_v2.png",
    "money": "images/money.png",
    "movie": "images/movie.png",
    "onyx": "images/onyx_black_v3.png",
    "oscar": "images/oscar_v2.png",
    "perfume": "images/parfume_v2.png",
    "peach": "images/peach_v2.png",
    "pepe": "images/pepe_v2.png",
    "ring": "images/rings.png",
    "space": "images/space.png",
    "telegram": "images/telegram.png",
    "winter": "images/winter2027.png",
}
REFERENCED_UPLOADS = {
    "epicgift.app/assets/play-hub/home-card-upgrade.webp",
    "epicgift.app/assets/play-hub/home-card-mines.webp",
    "epicgift.app/assets/play-hub/home-card-plinko.webp",
    "epicgift.app/assets/images/free24.png",
    "epicgift.app/assets/images/free2.png",
    *(f"epicgift.app/assets/{path}" for path in BOX_ART.values()),
    *(
        f"epicgift.app/assets/images/vip/{name}.png"
        for name in ("iron", "bronze", "silver", "gold", "platinum", "diamond", "obsidian")
    ),
    "epicgift.app/assets/images/spins/symbols/crystal1.png",
    *(
        f"epicgift.app/assets/race/{name}.svg"
        for name in (
            "candy-night", "coast", "day-city", "desert", "forest",
            "mountains", "sakura", "shanghai", "skyline", "space", "tokyo",
        )
    ),
    "epicgift.app/assets/race/gram.svg",
    "epicgift.app/assets/race/how-to/pepe.png",
    *(
        f"epicgift.app/assets/race/racers/{name}.webp"
        for name in ("jollychimp", "plushpepe", "resistancedog")
    ),
}


def _sha256(path: Path) -> str:
    digest = hashlib.sha256()
    with path.open("rb") as stream:
        for block in iter(lambda: stream.read(1024 * 1024), b""):
            digest.update(block)
    return digest.hexdigest()


def _relative(path: Path, root: Path) -> str:
    return path.relative_to(root).as_posix()


def _file_type(path: Path) -> str:
    suffix = path.suffix.lower()
    if suffix in RASTER_EXTENSIONS:
        return "raster image"
    if suffix == ".svg":
        return "SVG/vector icon"
    if suffix in SCRIPT_EXTENSIONS:
        return "JavaScript/TypeScript"
    if suffix in STYLE_EXTENSIONS:
        return "stylesheet"
    if suffix == ".html":
        return "HTML"
    if suffix == ".json":
        return "JSON"
    if suffix == ".tgs":
        return "Lottie animation"
    if suffix in FONT_EXTENSIONS:
        return "font"
    if suffix in MEDIA_EXTENSIONS:
        return "audio/video"
    if suffix == ".zip":
        return "archive"
    return suffix.lstrip(".").upper() or "extensionless"


def _relative_dependency_counts(path: Path, source_root: Path) -> str:
    suffix = path.suffix.lower()
    if suffix in SCRIPT_EXTENSIONS:
        text = path.read_text(encoding="utf-8-sig", errors="replace")
        specs = set(IMPORT_STATEMENT_RE.findall(text))
        local_specs = [
            spec for spec in specs
            if not spec.startswith(("http:", "https:", "//", "data:", "node:"))
            and spec.startswith((".", "/"))
        ]
        resolved = 0
        for spec in local_specs:
            target = (
                (path.parent / spec).resolve()
                if spec.startswith(".")
                else (source_root / spec.lstrip("/")).resolve()
            )
            try:
                target.relative_to(source_root.resolve())
            except ValueError:
                continue
            if target.is_file():
                resolved += 1
        return "static local imports: %d found, %d resolved" % (
            len(local_specs), resolved
        )
    if suffix in STYLE_EXTENSIONS:
        text = path.read_text(encoding="utf-8-sig", errors="replace")
        refs = [
            ref.strip() for ref in CSS_URL_RE.findall(text)
            if not ref.strip().startswith(("data:", "http:", "https:", "//", "#"))
        ]
        resolved = 0
        for ref in refs:
            target = (
                (source_root / ref.lstrip("/")).resolve()
                if ref.startswith("/")
                else (path.parent / ref.split("?", 1)[0]).resolve()
            )
            try:
                target.relative_to(source_root.resolve())
            except ValueError:
                continue
            if target.is_file():
                resolved += 1
        return "local CSS url() references: %d found, %d resolved" % (
            len(refs), resolved
        )
    if suffix == ".html":
        text = path.read_text(encoding="utf-8-sig", errors="replace")
        refs = [
            ref.strip() for ref in HTML_REF_RE.findall(text)
            if not ref.strip().startswith(("data:", "http:", "https:", "//", "#", "javascript:"))
        ]
        resolved = 0
        for ref in refs:
            target = (
                (source_root / ref.lstrip("/")).resolve()
                if ref.startswith("/")
                else (path.parent / ref.split("?", 1)[0]).resolve()
            )
            try:
                target.relative_to(source_root.resolve())
            except ValueError:
                continue
            if target.is_file():
                resolved += 1
        return "local HTML src/href/poster refs: %d found, %d resolved" % (
            len(refs), resolved
        )
    if suffix == ".tgs":
        return "self-contained compressed animation; no imported runtime copied"
    if suffix == ".svg":
        return "self-contained vector image; external references not fetched"
    if suffix in RASTER_EXTENSIONS:
        return "standalone raster image"
    return "not linked into the active RIKI frontend"


def _exclusion_reason(path: Path, relative: str) -> str:
    suffix = path.suffix.lower()
    if suffix == ".zip":
        return "Duplicate package of the extracted tree; retaining it would duplicate content and endpoint snapshots."
    if relative.startswith("api.epicgift.app/"):
        return "Captured production API/config data is not frontend source and may contain private account, wallet, or server data."
    if relative.startswith("epicgift.app/api/"):
        return "Captured production API response; data is mutable/account-specific and must not be committed."
    if relative == "epicgift.app/_rendered_dom.html":
        return "Production rendered-DOM snapshot includes third-party scripts and potentially user/session state."
    if relative == "epicgift.app/index.html":
        return "Production shell includes third-party analytics/beacon credentials and remote runtime wiring."
    if relative == "epicgift.app/tonconnect-manifest.json":
        return "Production wallet manifest points to an external application/domain; do not replace RIKI wallet configuration."
    if suffix in SCRIPT_EXTENSIONS and relative.startswith("epicgift.app/assets/"):
        return "Opaque production bundle/debug/runtime code is not executed or wired into RIKI; existing vanilla frontend and financial safeguards remain authoritative."
    if relative.startswith("epicgift.app/vendor/"):
        return "Bundled third-party dotLottie runtime is not imported; runtime license/compatibility and its dependency closure are not part of RIKI."
    if suffix in STYLE_EXTENSIONS:
        return "Bundled production stylesheet is coupled to the excluded runtime and external asset/font assumptions; not applied wholesale."
    if suffix in {".txt", ".log", ".env", ".pem", ".key"}:
        return "Configuration or capture metadata is excluded to avoid importing private server settings or credentials."
    if suffix in {".json"}:
        return "Captured production metadata/data is not needed by the RIKI UI and is excluded to avoid copying account or endpoint state."
    return "Not a compatible visual asset or RIKI frontend dependency; kept out of the active application."


def _existing_visual_hashes() -> dict[str, list[str]]:
    result: dict[str, list[str]] = {}
    for path in (ROOT / "assets").rglob("*"):
        if path.is_file() and path.suffix.lower() in VISUAL_EXTENSIONS:
            result.setdefault(_sha256(path), []).append(_relative(path, ROOT))
    for paths in result.values():
        paths.sort()
    return result


def _active_frontend_use(original: str) -> str:
    if original.endswith(("/images/free2.png", "/images/free24.png")):
        return "Home free-reward card artwork"
    if "/assets/images/vip/" in original:
        return "Profile VIP tier badge artwork"
    if original in {
        "epicgift.app/assets/play-hub/home-card-upgrade.webp",
        "epicgift.app/assets/play-hub/home-card-mines.webp",
        "epicgift.app/assets/play-hub/home-card-plinko.webp",
    }:
        return "Play Hub video poster fallback"
    if original.startswith("epicgift.app/assets/race/"):
        if original.endswith(".svg") and "/racers/" not in original:
            return "Race theme banner or currency icon"
        if "/racers/" in original:
            return "Race runner image fallback"
        if "/how-to/" in original:
            return "Race help-sheet illustration"
    if original == "epicgift.app/assets/images/spins/symbols/crystal1.png":
        return "Spins multiplier-crystal symbol"
    if original.startswith("epicgift.app/assets/images/"):
        return "Home mystery-box tile artwork"
    return "Referenced by active RIKI screen code or media fallback"


def _unused_visual_reason(original: str) -> str:
    name = PurePosixPath(original).name
    if original.endswith(".tgs"):
        return (
            "The self-contained 512x512, 60 FPS, 3-second 'Fist Bump' animation "
            "is tagged for PvP, but the supplied winner reference contains no "
            "fist-bump element or matching animation placement."
        )
    if re.fullmatch(r"[a-f0-9]{20,}-[^/]+\.svg", name, re.I):
        return (
            "Filename is a content hash with no screen/component identity; "
            "no matching SVG placement appears in the supplied references."
        )
    if "/avatars/bots/" in original:
        return (
            "Captured PvP bot avatar belongs to the source account/content set; "
            "RIKI keeps its existing app-owned bot/avatar treatment."
        )
    if "/images/" in original and "logo_clean_bg" in name:
        return "Epic Gift logo artwork is not substituted for RIKI branding."
    if "/images/" in original and "gram_symbol" in name:
        return (
            "This captured Gram symbol differs from RIKI's active currency icon; "
            "the existing RIKI currency mark is preserved."
        )
    if "/images/" in original and "telegram_star" in name:
        return (
            "Telegram Stars payment icon is not mapped to GRAM or a RIKI payment "
            "control; currency semantics are kept separate."
        )
    if "/images/" in original and name == "vip.png":
        return (
            "Single source VIP mascot is not a tier badge; the Profile uses the "
            "seven tier-specific badges instead."
        )
    if "/images/" in original:
        return (
            "Gift/mascot artwork has no verified matching RIKI catalog item or "
            "screen slot in the supplied references; no item identity is guessed."
        )
    if "/mines/" in original:
        if name == "chevron-down.svg":
            return (
                "The source select-chevron is not required by RIKI's existing "
                "mine-count control, which uses its app-owned icon."
            )
        if name.startswith("gift-tile-"):
            return (
                "Source gift-tile variant has no matching tile in the supplied "
                "Mines references; RIKI's existing Mines cell assets are retained."
            )
        if name == "bomb.png":
            return (
                "Source TNT-device illustration is not the mine artwork shown "
                "in the supplied RIKI Mines states."
            )
        return (
            "Source Mines effect artwork does not match the measured RIKI tile "
            "state; the existing Mines gem/reveal assets remain in use."
        )
    if "/placeholders/" in original:
        if "grambalance" in name:
            return (
                "Captured balance placeholder depicts a fixed balance value; "
                "RIKI does not replace live balance content with it."
            )
        if name == "nothing.png":
            return (
                "Decorative 'nothing' outcome icon is not shown in an authorized "
                "RIKI empty-state reference."
            )
        return (
            "Captured runner/outcome placeholder is server-state artwork; it is "
            "not used without the corresponding authoritative result."
        )
    if "/play-hub/" in original:
        if name.startswith("home-card-"):
            return (
                "This duplicate card poster is already served from the canonical "
                "asset path used by the Play Hub video."
            )
        if name.startswith("dice-"):
            return (
                "Dice prize illustration is source game content, not a RIKI "
                "catalog item; no matching prize is hard-coded."
            )
        if name.startswith("hub-"):
            return (
                "Still gameplay-board art duplicates a source promotional/game "
                "view; RIKI's active screen uses its measured board and video."
            )
        if name.startswith("upgrade-"):
            return (
                "Upgrade promo/item art has no equivalent static slot in the "
                "active RIKI Upgrade screen; the live gift catalog remains dynamic."
            )
        if name == "home-hub-bg.webp":
            return (
                "Captured Play Hub background belongs to a different source card "
                "composition than RIKI's current video-backed layout."
            )
        if name.startswith("crafts-decor"):
            return (
                "Source decorative SVG is not present in the RIKI Crafts reference "
                "composition; its game controls and assets remain app-owned."
            )
    if "/pvp/" in original:
        if "-ava-" in name:
            return (
                "Captured player avatar is account/server content, not a reusable "
                "RIKI screen asset; runtime player avatars remain data-driven."
            )
        if "champion" in name:
            return (
                "Captured champion portrait depicts a specific winner/person; "
                "RIKI does not hard-code it into winner or rewards states."
            )
        if "bg" in name:
            return (
                "PvP background is not the measured empty-hub/card background; "
                "the existing RIKI card art matches the reference."
            )
        if "bokeh" in name or "halo" in name or "burst" in name:
            return (
                "PvP glow/burst artwork is outcome or animation-specific and is "
                "not visible in the authorized empty-state reference."
            )
        if "bolt" in name:
            return (
                "PvP lightning decoration has no matching placement in the "
                "authorized empty lobby or winner screenshot."
            )
        if "chip" in name:
            return (
                "PvP chip artwork is tied to populated wager/result states; the "
                "empty lobby reference contains no chips."
            )
        if name in {"home-pvp-solo.webp", "home-pvp-team.webp", "home-pvp-vs.webp"}:
            return (
                "Mode badge art has no corresponding mode-selection control in "
                "the current RIKI PvP Hub."
            )
    if "/rocket-banner/" in original:
        return (
            "Rocket banner mascot is a static promotional image; the active "
            "Rocket screen uses its animated model and measured waiting state."
        )
    return (
        "No matching active RIKI component was verified for this individual "
        "asset; inserting it would create an unsupported or duplicate visual."
    )


def integrate(source_root: Path) -> dict:
    if not source_root.is_dir():
        raise FileNotFoundError("Source directory does not exist: %s" % source_root)

    all_files = sorted(path for path in source_root.rglob("*") if path.is_file())
    existing_hashes = _existing_visual_hashes()
    source_destinations: dict[str, str] = {}
    rows = []

    for path in all_files:
        original = _relative(path, source_root)
        relative_posix = PurePosixPath(original)
        suffix = path.suffix.lower()
        row = {
            "original_path": original,
            "file_type": _file_type(path),
            "size_bytes": path.stat().st_size,
            "destination_path": None,
            "integration_status": "excluded",
            "dependency_status": _relative_dependency_counts(
                path, source_root / "epicgift.app"
            ) if original.startswith("epicgift.app/") else "outside the frontend asset tree",
            "exclusion_reason": _exclusion_reason(path, original),
        }

        visual_relative = (
            relative_posix.relative_to(PurePosixPath("epicgift.app/assets"))
            if original.startswith("epicgift.app/assets/")
            and suffix in VISUAL_EXTENSIONS
            else None
        )
        if visual_relative is not None:
            digest = _sha256(path)
            destination_path = ROOT / DESTINATION_PREFIX / Path(*relative_posix.parts)
            if destination_path.is_file() and _sha256(destination_path) == digest:
                destination = _relative(destination_path, ROOT)
                source_destinations[digest] = destination
                status = "integrated-and-present"
            elif digest in existing_hashes:
                destination = existing_hashes[digest][0]
                status = "reused-identical-existing-asset"
            elif digest in source_destinations:
                destination = source_destinations[digest]
                status = "deduplicated-identical-upload-asset"
            else:
                destination_path.parent.mkdir(parents=True, exist_ok=True)
                shutil.copy2(path, destination_path)
                destination = _relative(destination_path, ROOT)
                source_destinations[digest] = destination
                existing_hashes.setdefault(digest, []).append(destination)
                status = "integrated-and-copied"

            row["destination_path"] = destination
            row["integration_status"] = status
            row["dependency_status"] = _relative_dependency_counts(path, source_root / "epicgift.app")
            row["exclusion_reason"] = None
            if original in REFERENCED_UPLOADS:
                row["active_frontend_use"] = _active_frontend_use(original)
        rows.append(row)

    active_by_destination = {
        row["destination_path"]: row
        for row in rows
        if row.get("active_frontend_use") and row.get("destination_path")
    }
    for row in rows:
        if row["file_type"] not in {
            "raster image", "SVG/vector icon", "Lottie animation",
        } or row.get("active_frontend_use"):
            continue
        canonical = active_by_destination.get(row.get("destination_path"))
        if canonical and row["integration_status"] in {
            "reused-identical-existing-asset",
            "deduplicated-identical-upload-asset",
        }:
            row["active_frontend_use"] = (
                "Byte-identical source variant of %s; the canonical asset is "
                "already connected as %s."
                % (canonical["original_path"], canonical["active_frontend_use"])
            )
        else:
            row["unused_reason"] = _unused_visual_reason(row["original_path"])

    counts_by_type = Counter(row["file_type"] for row in rows)
    counts_by_status = Counter(row["integration_status"] for row in rows)
    counts_by_extension = Counter(
        path.suffix.lower() or "[no extension]" for path in all_files
    )
    manifest = {
        "title": "yuklanganlar recursive integration manifest",
        "generated_by": "tools/integrate_uploaded_assets.py",
        "source_directory_name": source_root.name,
        "discovered_file_count": len(rows),
        "discovered_bytes": sum(row["size_bytes"] for row in rows),
        "counts_by_file_type": dict(sorted(counts_by_type.items())),
        "counts_by_extension": dict(sorted(counts_by_extension.items())),
        "counts_by_integration_status": dict(sorted(counts_by_status.items())),
        "integrated_visual_assets": sum(
            row["integration_status"] in {
                "integrated-and-present", "integrated-and-copied",
            } for row in rows
        ),
        "newly_copied_visual_assets_this_run": sum(
            row["integration_status"] == "integrated-and-copied" for row in rows
        ),
        "visual_assets_reused_or_deduplicated": sum(
            row["integration_status"] in {
                "reused-identical-existing-asset",
                "deduplicated-identical-upload-asset",
            }
            for row in rows
        ),
        "files": rows,
    }
    MANIFEST.parent.mkdir(parents=True, exist_ok=True)
    MANIFEST.write_text(
        json.dumps(manifest, ensure_ascii=False, indent=2) + "\n",
        encoding="utf-8",
    )
    return manifest


def main() -> int:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("source", type=Path, help="recursive yuklanganlar source directory")
    args = parser.parse_args()
    manifest = integrate(args.source.expanduser().resolve())
    print("Manifest:", MANIFEST.relative_to(ROOT))
    print("Files discovered:", manifest["discovered_file_count"])
    print("Integrated visual assets:", manifest["integrated_visual_assets"])
    print("Newly copied this run:", manifest["newly_copied_visual_assets_this_run"])
    print("Existing/duplicate assets reused:", manifest["visual_assets_reused_or_deduplicated"])
    print("Excluded files:", manifest["counts_by_integration_status"].get("excluded", 0))
    print("Counts by type:", json.dumps(manifest["counts_by_file_type"], ensure_ascii=False))
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
