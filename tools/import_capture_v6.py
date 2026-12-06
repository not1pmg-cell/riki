"""Import authorized visual files from RIKI Sources V6, without running captured code.

Run from the repository root:
  python tools/import_capture_v6.py /path/to/riki.zip --include-reference
The reference flag is only for assets you have permission to redistribute.
Review the resulting files before committing. Existing live assets are not overwritten.
"""
import argparse
import hashlib
import json
from pathlib import Path, PurePosixPath
from collections import Counter
from zipfile import ZipFile

HOSTS = {"13.140.222.50.sslip.io": "riki", "epicgift.app": "epic", "cdn.changes.tg": "cdn"}
VISUAL = {".png", ".webp", ".jpg", ".jpeg", ".gif", ".avif", ".tgs", ".mp4", ".mp3"}
LIMIT = 50 * 1024 * 1024

def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("archive", type=Path)
    parser.add_argument("--include-reference", action="store_true")
    parser.add_argument("--dry-run", action="store_true")
    args = parser.parse_args()
    root = Path.cwd()
    if not (root / ".git").exists():
        parser.error("Run from the RIKI Git repository root")
    dest = root / "assets" / "capture-v6"
    if not dest.resolve().is_relative_to(root.resolve()):
        parser.error("Unsafe output directory")
    counts = Counter()
    records = []
    planned = {}
    with ZipFile(args.archive) as archive:
        for info in archive.infolist():
            if info.is_dir():
                continue
            parts = PurePosixPath(info.filename).parts
            counts["all_files"] += 1
            if len(parts) < 3 or any(x in ("..", ".") for x in parts) or "\\" in info.filename or ":" in info.filename:
                counts["metadata_or_unsafe"] += 1
                continue
            host = parts[1]
            if host not in HOSTS:
                counts["excluded_other_hosts"] += 1
                continue
            if host != "13.140.222.50.sslip.io" and not args.include_reference:
                counts["excluded_reference"] += 1
                continue
            if PurePosixPath(info.filename).suffix.lower() not in VISUAL:
                counts["excluded_non_visual"] += 1
                continue
            if info.file_size > LIMIT:
                counts["excluded_oversize"] += 1
                continue
            data = archive.read(info)
            digest = hashlib.sha256(data).hexdigest()
            relative = Path(HOSTS[host], *parts[2:])
            if relative in planned and planned[relative] != digest:
                relative = relative.with_name(relative.stem + "_" + digest[:12] + relative.suffix)
            if relative in planned:
                counts["duplicate"] += 1
                continue
            target = dest / relative
            if not target.resolve().is_relative_to(dest.resolve()):
                raise ValueError("Unsafe output path")
            if target.exists() and hashlib.sha256(target.read_bytes()).hexdigest() != digest:
                raise ValueError("Refusing to overwrite different content: " + str(target))
            planned[relative] = digest
            records.append({"source": info.filename, "target": relative.as_posix(), "bytes": len(data), "sha256": digest})
            counts["selected"] += 1
            if not args.dry_run:
                target.parent.mkdir(parents=True, exist_ok=True)
                if not target.exists():
                    target.write_bytes(data)
    report = {"counts": dict(counts), "assets": records}
    if not args.dry_run:
        dest.mkdir(parents=True, exist_ok=True)
        (dest / "inventory.json").write_text(json.dumps(report, indent=2), encoding="utf-8")
    print(json.dumps(report["counts"], indent=2))
    print("Reference assets are isolated. No live HTML, JS, CSS, backend or monetary behavior changed.")

if __name__ == "__main__":
    main()
