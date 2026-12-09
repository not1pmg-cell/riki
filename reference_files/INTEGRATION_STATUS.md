# Reference ZIP integration status

- 52 reference assets are already in `reference_files/assets/` and match the supplied readable-text ZIP byte for byte (Git blob SHA-1 verification).
- Static inspection of relative `.js` references finds 58 distinct referenced JS filenames absent from that ZIP. The ZIP is not a standalone frontend build.
- Reference code remains separate from the active application. No production bundle is executed or substituted for RIKI's HTML/JS, and no account, wallet or payment isolation is changed.
- The local collection animation adapter uses the reference canvas renderer, disabled subframes, pause/visibility lifecycle and static image fallback. This change applies only to the isolated non-monetary collection.
- Full visual parity and browser regression tests have not been established.
