"""Read-only verification of the supplied reference modules and direct JS dependencies.

No JavaScript is executed; no network, wallet, game, or API is contacted.
Run from any working directory: python3 tools/audit_reference_imports.py
"""
from pathlib import Path
import hashlib
import re

ROOT = Path(__file__).resolve().parent.parent
REFERENCE = ROOT / "reference_files" / "assets"
ASSETS = ROOT / "assets"
RELATIVE_JS = re.compile(r"""["']\./([^"'\s]+\.js)["']""")


def main():
    files = sorted(p for p in REFERENCE.iterdir() if p.is_file())
    if not files:
        print("No reference files found")
        return 1
    names = {p.name for p in files}
    duplicates = []
    mismatches = []
    dependencies = {}
    for p in files:
        actual = ASSETS / p.name
        if actual.is_file() and hashlib.sha256(actual.read_bytes()).digest() == hashlib.sha256(p.read_bytes()).digest():
            duplicates.append(p.name)
        else:
            mismatches.append(p.name)
        if p.suffix == ".js":
            for name in RELATIVE_JS.findall(p.read_text(encoding="utf-8-sig")):
                if name not in names:
                    dependencies.setdefault(name, set()).add(p.name)
    unresolved = []
    print(f"Identical reference files in assets/: {len(duplicates)}/{len(files)}")
    print("Additional direct relative JS dependencies:")
    for name, parents in sorted(dependencies.items()):
        p = ASSETS / name
        exists = p.is_file() and p.stat().st_size > 0
        if not exists:
            unresolved.append(name)
        print(f"{'OK' if exists else 'MISSING'} {name} <- {', '.join(sorted(parents))}")
    print(f"Direct dependencies present: {len(dependencies)-len(unresolved)}/{len(dependencies)}")
    for name in mismatches:
        print(f"MISSING OR DIFFERENT REFERENCE COPY: {name}")
    print("Static check only: not proof of runtime integration or transitive dependency closure.")
    return int(bool(mismatches or unresolved))


if __name__ == "__main__":
    raise SystemExit(main())
