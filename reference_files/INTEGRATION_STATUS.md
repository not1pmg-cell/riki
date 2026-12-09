# Reference ZIP integration status

## Verified

- The 52 supplied files (50 JavaScript chunks and 2 CSS bundles) are present in `reference_files/assets/` and byte-identical copies are present in `assets/`.
- All 58 distinct direct relative JavaScript dependencies exist in `assets/`.
- A static recursive scan found one missing transitive chunk: `assets/engine-BbJ1_0HW.js` (169/170 checked references present).
- `main-C7ry6fwC.js` contains a React app entry that mounts into `#root`; its bundled React/React DOM, query provider, Three, Motion, Lottie, and TON Connect runtime dependencies are present among the supplied/deployed chunks.
- `index.html` still boots the existing vanilla RIKI app, not that React entry. The supplied screen chunks are not standalone RIKI screens and are not loaded by the active page.
- `js/app.js` and `js/ref-visuals.js` contain selected dependency-free adaptations of reference math, icons, presentation helpers, and animations. These are adapters, not execution of every supplied bundle.
- The isolated browser audit imported all 50 JavaScript bundles and loaded both CSS bundles while blocking non-local requests. Importing the React entry in a probe root produced one rendered root child, but did not exercise its routes or APIs. The active app mounted all 18 declared screens at 390×844 and 1280×800 with no horizontal overflow or uncaught page errors; navigation, help/history, Mines difficulty selection, Crafts instructions, and a local gift animation were exercised.

## Not integrated

- The original React app-shell code is present as a production chunk, but its matching HTML/build setup, configured backend/API, and external services are not part of this runnable RIKI page. Several controls/screens depend on those contracts.
- The missing `engine-BbJ1_0HW.js` was not present in the supplied archive, local refs/reflog/unreachable commits, any of the 17 GitHub branches, or GitHub path history. This entry is lazy-loaded, so the 52 isolated imports passing does not prove that route works.
- The original CSS bundles are retained as source assets; the active RIKI stylesheet stack is separate.
- Therefore, presence of all 52 files does not mean all 52 execute or that the app has full 1:1 runtime parity. Do not claim full integration until the missing chunk and compatible backend/app shell are available.

The isolated Points-preview mode, sample feed, practice controls, and dedicated visual-test workflow have been removed. The legacy RIKI screens still contain offline/demo game logic when no API is configured; this has not been replaced by the original Epic runtime.

See [`MODULE_AUDIT.md`](MODULE_AUDIT.md) for all 52 per-file paths, literal dependencies, browser import/load status, viewport checks, and test limitations. Re-run with `python tools/audit_reference_modules.py --browser --app`. The command exits nonzero while the missing transitive chunk remains unresolved.
