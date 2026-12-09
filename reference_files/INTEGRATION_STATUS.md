# Reference ZIP integration status

- 52 reference assets are already in `reference_files/assets/` and match the supplied readable-text ZIP byte for byte (Git blob SHA-1 verification).
- Static inspection finds 58 distinct direct relative JS references absent from the ZIP. All 58 already exist as nonempty files in the repository's `assets/` directory. All 52 reference copies also have identical Git blob SHAs in `assets/`. The direct references are present; transitive dependency closure and runtime integration remain unverified.
- Reference code remains separate from the active application. No production bundle is executed or substituted for RIKI's HTML/JS, and no account, wallet or payment isolation is changed.
- The canvas renderer experiment caused a regression: workflow run 48348076573 captured and passed 88/92 checks; the four populated Backpack screens timed out. Restore the previously passing SVG renderer and retain local-only isolation. The new result requires a fresh browser run.
- Run `python3 tools/audit_reference_imports.py` for a repeatable, read-only dependency and byte-equality check.
- Previous pixel audit compared 19/20 reference pairs; screen states were not verified as identical. The audit must not be treated as a parity certification.
- Full visual parity and runtime integration have not been established.
