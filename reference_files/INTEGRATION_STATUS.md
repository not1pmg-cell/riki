# Reference ZIP integration status

- 52 reference assets are already in `reference_files/assets/` and match the supplied readable-text ZIP byte for byte (Git blob SHA-1 verification).
- Static inspection finds 58 distinct direct relative JS references absent from the ZIP. All 58 already exist as nonempty files in the repository's `assets/` directory. All 52 reference copies also have identical Git blob SHAs in `assets/`. The direct references are present; transitive dependency closure and runtime integration remain unverified.
- Reference code remains separate from the active application. No production bundle is executed or substituted for RIKI's HTML/JS, and no account, wallet or payment isolation is changed.
- The local collection animation adapter uses the reference canvas renderer, disabled subframes, pause/visibility lifecycle and static image fallback. This change applies only to the isolated non-monetary collection.
- Run `python3 tools/audit_reference_imports.py` for a repeatable, read-only dependency and byte-equality check.
- Full visual parity and browser regression tests have not been established.
