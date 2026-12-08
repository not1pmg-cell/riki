"""Assemble the isolated RIKI simulation artifact.

The output directory is a static site: the same UI as production, stamped with
data-riki-training="isolated" so app.js runs the virtual-GRAM simulation even
without ?practice=1, plus a strict same-origin CSP and build.json with the
git SHA. It is the artifact both the Pages workflow and the Sites deployment
upload.
"""
from __future__ import annotations

import argparse
import json
import shutil
import subprocess
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
CSP = (
    "default-src 'self'; script-src 'self' 'unsafe-inline'; "
    "style-src 'self' 'unsafe-inline'; img-src 'self' data: blob:; "
    "font-src 'self' data:; media-src 'self' blob:; worker-src 'self' blob:; "
    "connect-src 'self'; form-action 'none'; frame-src 'none'; "
    "object-src 'none'; base-uri 'self'"
)
COPY = ("assets", "css", "js")
EXTRA = ("icon.png", "catalog.json", "tonconnect-manifest.json")


def git_sha() -> str:
    try:
        return subprocess.check_output(["git", "rev-parse", "HEAD"], cwd=ROOT, text=True).strip()
    except Exception:
        return "0" * 40


def build(out: Path) -> Path:
    if out.exists():
        shutil.rmtree(out)
    out.mkdir(parents=True)
    for name in COPY:
        source = ROOT / name
        if source.is_dir():
            shutil.copytree(source, out / name)
    for name in EXTRA:
        source = ROOT / name
        if source.is_file():
            shutil.copy2(source, out / name)

    html = (ROOT / "index.html").read_text(encoding="utf-8")
    html = html.replace('<html lang="en">', '<html lang="en" data-riki-training="isolated">', 1)
    html = html.replace(
        '<meta charset="utf-8">',
        '<meta charset="utf-8">\n<meta http-equiv="Content-Security-Policy" content="' + CSP + '">',
        1,
    )
    if 'data-riki-training="isolated"' not in html:
        raise SystemExit("index.html is missing the isolated training marker")
    (out / "index.html").write_text(html, encoding="utf-8")
    (out / "build.json").write_text(json.dumps({"sha": git_sha()}), encoding="utf-8")
    return out


def main() -> int:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--out", type=Path, default=ROOT / "dist-sim")
    args = parser.parse_args()
    target = build(args.out.resolve())
    files = sum(1 for _ in target.rglob("*") if _.is_file())
    print(f"built {target} ({files} files)")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
