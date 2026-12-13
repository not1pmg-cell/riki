# EpicGift integration

The active entry point is `assets/riki.js`. It uses the supplied EpicGift web client, RIKI's bot and a local browser demo. The second archive supplies gift animations, avatar and icon components and responsive styles. The two entry points use different dependencies and services. Loading the second application as well would start a second set of account and wallet clients.

All 52 files from the second archive are preserved byte for byte in `reference_files/assets` and `assets`. Run `python3 tools/audit_reference_imports.py` to check those copies and their 58 direct dependencies. The secondary bundle references a nested chunk called `engine-BbJ1_0HW.js` absent from both archives. The active client does not import that chunk.

Run `python3 tools/training_capture.py --viewports 360x800,390x844,430x932,1280x800` with Playwright and Chromium installed to exercise the application in an isolated local browser. Inventory and game history fixtures exist only on the test server. Screenshots include time-dependent animation and user-specific content, so a successful run does not certify pixel equality.
