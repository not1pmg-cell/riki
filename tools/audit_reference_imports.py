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
    # Recursively inspect literal relative JS references without loading any bundle.
    pending = sorted(p.name for p in files if p.suffix == '.js')
    visited = set()
    transitive_missing = set()
    while pending:
        name = pending.pop()
        if name in visited:
            continue
        visited.add(name)
        p = ASSETS / name
        if not p.is_file() or p.stat().st_size == 0:
            transitive_missing.add(name)
            continue
        for child in RELATIVE_JS.findall(p.read_text(encoding='utf-8-sig')):
            if child not in visited:
                pending.append(child)
    print(f'Transitive literal JS references present: {len(visited)-len(transitive_missing)}/{len(visited)}')
    for name in sorted(transitive_missing):
        print(f'MISSING TRANSITIVE REFERENCE: {name}')
    print('Static check only: not proof of runtime integration or dynamically computed import closure.')
    return int(bool(mismatches or unresolved or transitive_missing))


if __name__ == "__main__":
    raise SystemExit(main())
