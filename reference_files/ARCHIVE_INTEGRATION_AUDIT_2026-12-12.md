# Reference archive integration audit — 2026-12-12

Scope: uploaded epicgift.app(1).zip and RIKI ui-from-video at f621ae64f9d7a7a03337a9943cea3128c91c21b2.
This is a static inventory and dependency audit, not a browser pixel comparison or a production deployment.

## Archive integrity
- 169 files; 18,205,795 uncompressed bytes; ZIP CRC check passed.
- 111 raster images decoded, 24 SVG documents parsed, 9 JSON files parsed, 24 UTF-8 text files decoded.
- All 20 JS/MJS files passed Node.js 22.16.0 syntax checking as modules. This does not establish runtime correctness.
- UFC.tgs is plain Lottie JSON, not gzip-compressed TGS; 512 × 512, 60 fps, frames 0–180.
- Both main-B2YQLeP9 JavaScript copies are byte-identical (4,017,090 bytes each).

## Import inventory
| Format | Archive | Newly imported |
| --- | ---: | ---: |
| WEBP | 64 | 64 |
| PNG | 47 | 47 |
| SVG | 24 | 24 |
| TGS | 1 | 1 |
| JS | 6 | 0 |
| MJS | 14 | 2 |
| CSS | 1 | 0 |
| HTML | 2 | 0 |
| JSON | 9 | 1 |
| TXT | 1 | 0 |
| Total | 169 | 139 |

The import commit added 139 paths under reference_files/epicgift.app/. Ten archive files containing captured API responses/configuration or rendered session material were excluded from the prepared reference archive; another 20 prepared files were not imported. The counts describe the new import directory, not equivalent assets potentially present elsewhere.

## Runtime dependency findings
The archived index contains an empty root container and loads a compiled module and stylesheet; it is not a complete static UI. The rendered DOM is a single capture with 870 elements, 10 buttons and 99 images. The reference stylesheet has 147 keyframe declarations and 64 media declarations. The main module contains external Epic API, Telegram, TON Connect, WebSocket and fetch references. Directly replacing the application entry would not preserve RIKI's own application boundaries.

All 25 local script/stylesheet paths linked from RIKI index.html (including the inline module import) were fetched for static inspection:
- JS (13): app, screens, epic-rocket, race, pvptvt2, ref-visuals, capture-playhub, local-gift-lottie, i18n, vendor/lottie.min, avatars2, boxdata, ios-video.
- CSS (12): style, epic-rocket, epic-pvp, epic-upgrade, epic-transfer, epic-topup, epic-hub, epic-1to1, race, mines, pvptvt2, ref-visuals.

None contained a direct literal reference to reference_files/epicgift.app/. app.js, screens.js and capture-playhub.js refer to other assets/imported/ paths. This is a static literal-path check, not proof that every image is unused or that dynamic paths are absent. Existing asset copies may be equivalent.

## Acceptance status
- Archive integrity: passed.
- Archive JS syntax: passed.
- Static import inventory: complete.
- RIKI entry dependency retrieval: 25/25.
- Full visual parity: NOT VERIFIED. One captured DOM does not establish every screen, viewport, modal, or animation state.
- Browser interaction, screenshots, animation timing, backend compatibility, and deployed VPS: NOT TESTED.
- No production code, payment, balance, authentication, or deployment changes are made by this audit.

A valid visual acceptance run requires authorized reference screenshots for each screen and UI state, matching viewports and animation frames, and a local isolated RIKI test environment. Record per-screen differences rather than claiming 1:1 from file counts.
