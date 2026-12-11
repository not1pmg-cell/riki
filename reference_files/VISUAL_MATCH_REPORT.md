# RIKI visual integration comparison

Baseline UI commit: `dec024e4b95c3b8eedc8067f9a9f25a7040aad3a`.
Generated from `tools/final_visual_audit.py` with Playwright and Pixelmatch (`threshold=0.1`, anti-aliasing exclusion). All source screenshots are local captures. Full-size screenshots and difference images are saved under ignored `visual-results/`.

Application HTML/CSS/JavaScript was unchanged during this continuation; this update adds isolated QA and reporting only. Before/after application captures therefore measure the same UI revision and do not imply visual corrections.

Reference-comparison screenshots use deterministic local states: CSS transitions are paused, video elements with posters use those static posters, API/wallet/payment/remote HTTP and WebSocket requests are blocked, and account-owned data is not seeded. Optional mock-state checks use an isolated Playwright context and temporary in-memory guest values only; no live balance, wallet, wager, or backend is changed. A percentage is a raw pixel difference on the shared, top-aligned app viewport, not a fidelity score.

Exact pixel-for-pixel adaptation of another service's proprietary interface is not part of this RIKI work. No comparison areas were masked, no threshold was lowered, and the remaining mismatch values are not described as dynamic-only or as below the requested 1% threshold.

## Screens ranked by average reference difference

| Rank | Screen | Before mean | Final mean | Final max |
|---:|---|---:|---:|---:|
| 1 | `playhub` | 58.74% | 58.74% | 63.03% |
| 2 | `home` | 53.75% | 53.75% | 61.72% |
| 3 | `spins` | 31.91% | 31.91% | 35.29% |
| 4 | `pvphub` | 30.90% | 30.90% | 38.24% |
| 5 | `leader` | 27.86% | 27.86% | 30.53% |
| 6 | `plinko` | 25.99% | 25.99% | 27.57% |
| 7 | `race` | 25.69% | 25.69% | 30.64% |
| 8 | `profile` | 21.33% | 21.33% | 24.92% |
| 9 | `backpack` | 18.79% | 18.79% | 26.48% |
| 10 | `tvt` | 16.82% | 16.82% | 17.42% |
| 11 | `dice` | 16.51% | 16.51% | 18.07% |
| 12 | `invite` | 14.88% | 14.88% | 16.12% |
| 13 | `earn` | 13.99% | 13.99% | 15.80% |
| 14 | `crafts` | 12.66% | 12.66% | 13.88% |
| 15 | `pvp` | 11.99% | 11.99% | 12.40% |
| 16 | `rocket` | 10.94% | 10.94% | 12.18% |
| 17 | `upgrade` | 9.67% | 9.67% | 14.58% |
| 18 | `mines` | 9.12% | 9.12% | 12.34% |

`settings` has no supplied reference and is therefore not ranked or assigned a pixel percentage; it remains built from RIKI's shared `.box`, `.mrow`, `.seg`, `.sw`, typography, and spacing styles.

## Per-screen and viewport results

### `home`

- **Reference:** `frames2/01_home.png`.
- **State note:** Feed entries, profile balance, and account-specific progression differ in the isolated guest session.
- **Screen-specific source changes:** none in this integration.

| Viewport | Before mismatch | Final mismatch | Before screenshot | After screenshot | Final reference diff | Before→after diff | Route / assets / errors |
|---|---:|---:|---|---|---|---|---|
| 360x800 | 46.39% | 46.39% | `visual-results/after/home-360x800.png` | `visual-results/after/home-360x800.png` | `visual-results/after/home-360x800-reference-diff.png` | `visual-results/after/changes/home-360x800-before-after-diff.png` (0.00%) | 13 blocked resource-load failures |
| 390x844 | 46.93% | 46.93% | `visual-results/after/home-390x844.png` | `visual-results/after/home-390x844.png` | `visual-results/after/home-390x844-reference-diff.png` | `visual-results/after/changes/home-390x844-before-after-diff.png` (0.00%) | 13 blocked resource-load failures |
| 412x915 | 50.51% | 50.51% | `visual-results/after/home-412x915.png` | `visual-results/after/home-412x915.png` | `visual-results/after/home-412x915-reference-diff.png` | `visual-results/after/changes/home-412x915-before-after-diff.png` (0.00%) | 13 blocked resource-load failures |
| 768x1024 | 58.48% | 58.48% | `visual-results/after/home-768x1024.png` | `visual-results/after/home-768x1024.png` | `visual-results/after/home-768x1024-reference-diff.png` | `visual-results/after/changes/home-768x1024-before-after-diff.png` (0.00%) | 15 blocked resource-load failures |
| 1280x800 | 61.72% | 61.72% | `visual-results/after/home-1280x800.png` | `visual-results/after/home-1280x800.png` | `visual-results/after/home-1280x800-reference-diff.png` | `visual-results/after/changes/home-1280x800-before-after-diff.png` (0.00%) | 13 blocked resource-load failures |
| 1920x1080 | 58.48% | 58.48% | `visual-results/after/home-1920x1080.png` | `visual-results/after/home-1920x1080.png` | `visual-results/after/home-1920x1080-reference-diff.png` | `visual-results/after/changes/home-1920x1080-before-after-diff.png` (0.00%) | 13 blocked resource-load failures |


### `playhub`

- **Reference:** `frames2/30_playhub.png`.
- **State note:** The local MP4 posters normalize screenshots; playback is checked separately, and the reference includes account/server-driven feed content.
- **Screen-specific source changes:** none in this integration.

| Viewport | Before mismatch | Final mismatch | Before screenshot | After screenshot | Final reference diff | Before→after diff | Route / assets / errors |
|---|---:|---:|---|---|---|---|---|
| 360x800 | 59.14% | 59.14% | `visual-results/after/playhub-360x800.png` | `visual-results/after/playhub-360x800.png` | `visual-results/after/playhub-360x800-reference-diff.png` | `visual-results/after/changes/playhub-360x800-before-after-diff.png` (0.00%) | route active; no local image/runtime failure |
| 390x844 | 51.30% | 51.30% | `visual-results/after/playhub-390x844.png` | `visual-results/after/playhub-390x844.png` | `visual-results/after/playhub-390x844-reference-diff.png` | `visual-results/after/changes/playhub-390x844-before-after-diff.png` (0.00%) | 2 blocked resource-load failures |
| 412x915 | 55.55% | 55.55% | `visual-results/after/playhub-412x915.png` | `visual-results/after/playhub-412x915.png` | `visual-results/after/playhub-412x915-reference-diff.png` | `visual-results/after/changes/playhub-412x915-before-after-diff.png` (0.00%) | route active; no local image/runtime failure |
| 768x1024 | 61.72% | 61.72% | `visual-results/after/playhub-768x1024.png` | `visual-results/after/playhub-768x1024.png` | `visual-results/after/playhub-768x1024-reference-diff.png` | `visual-results/after/changes/playhub-768x1024-before-after-diff.png` (0.00%) | 4 blocked resource-load failures |
| 1280x800 | 63.03% | 63.03% | `visual-results/after/playhub-1280x800.png` | `visual-results/after/playhub-1280x800.png` | `visual-results/after/playhub-1280x800-reference-diff.png` | `visual-results/after/changes/playhub-1280x800-before-after-diff.png` (0.00%) | route active; no local image/runtime failure |
| 1920x1080 | 61.72% | 61.72% | `visual-results/after/playhub-1920x1080.png` | `visual-results/after/playhub-1920x1080.png` | `visual-results/after/playhub-1920x1080-reference-diff.png` | `visual-results/after/changes/playhub-1920x1080-before-after-diff.png` (0.00%) | 2 blocked resource-load failures |


### `race`

- **Reference:** `frames3/r_012.0.png`.
- **State note:** The reference shows a live betting-open countdown. The isolated test blocks the backend, so it shows no live round and keeps betting disabled; round ID, countdown, bets, and balances remain dynamic.
- **Screen-specific source changes:** `js/race.js`, `css/race.css`.

| Viewport | Before mismatch | Final mismatch | Before screenshot | After screenshot | Final reference diff | Before→after diff | Route / assets / errors |
|---|---:|---:|---|---|---|---|---|
| 360x800 | 30.64% | 30.64% | `visual-results/continuation-race/race-360x800.png` | `visual-results/continuation-race/race-360x800.png` | `visual-results/continuation-race/race-360x800-reference-diff.png` | `visual-results/continuation-race/changes/race-360x800-before-after-diff.png` (0.00%) | 27 blocked resource-load failures |
| 390x844 | 29.03% | 29.03% | `visual-results/continuation-race/race-390x844.png` | `visual-results/continuation-race/race-390x844.png` | `visual-results/continuation-race/race-390x844-reference-diff.png` | `visual-results/continuation-race/changes/race-390x844-before-after-diff.png` (0.00%) | 22 blocked resource-load failures |
| 412x915 | 27.47% | 27.47% | `visual-results/continuation-race/race-412x915.png` | `visual-results/continuation-race/race-412x915.png` | `visual-results/continuation-race/race-412x915-reference-diff.png` | `visual-results/continuation-race/changes/race-412x915-before-after-diff.png` (0.00%) | 27 blocked resource-load failures |
| 768x1024 | 22.33% | 22.33% | `visual-results/continuation-race/race-768x1024.png` | `visual-results/continuation-race/race-768x1024.png` | `visual-results/continuation-race/race-768x1024-reference-diff.png` | `visual-results/continuation-race/changes/race-768x1024-before-after-diff.png` (0.00%) | 27 blocked resource-load failures |
| 1280x800 | 22.34% | 22.34% | `visual-results/continuation-race/race-1280x800.png` | `visual-results/continuation-race/race-1280x800.png` | `visual-results/continuation-race/race-1280x800-reference-diff.png` | `visual-results/continuation-race/changes/race-1280x800-before-after-diff.png` (0.00%) | 27 blocked resource-load failures |
| 1920x1080 | 22.33% | 22.33% | `visual-results/continuation-race/race-1920x1080.png` | `visual-results/continuation-race/race-1920x1080.png` | `visual-results/continuation-race/race-1920x1080-reference-diff.png` | `visual-results/continuation-race/changes/race-1920x1080-before-after-diff.png` (0.00%) | 25 blocked resource-load failures |


### `rocket`

- **Reference:** `frames/37_rocket_waiting.png`.
- **State note:** The reference is the empty waiting state. Crash/win sheets require a real authoritative round and are not fabricated.
- **Screen-specific source changes:** none in this integration.

| Viewport | Before mismatch | Final mismatch | Before screenshot | After screenshot | Final reference diff | Before→after diff | Route / assets / errors |
|---|---:|---:|---|---|---|---|---|
| 360x800 | 10.96% | 10.96% | `visual-results/after/rocket-360x800.png` | `visual-results/after/rocket-360x800.png` | `visual-results/after/rocket-360x800-reference-diff.png` | `visual-results/after/changes/rocket-360x800-before-after-diff.png` (0.00%) | 6 blocked resource-load failures |
| 390x844 | 10.16% | 10.16% | `visual-results/after/rocket-390x844.png` | `visual-results/after/rocket-390x844.png` | `visual-results/after/rocket-390x844-reference-diff.png` | `visual-results/after/changes/rocket-390x844-before-after-diff.png` (0.00%) | route active; no local image/runtime failure |
| 412x915 | 11.22% | 11.22% | `visual-results/after/rocket-412x915.png` | `visual-results/after/rocket-412x915.png` | `visual-results/after/rocket-412x915-reference-diff.png` | `visual-results/after/changes/rocket-412x915-before-after-diff.png` (0.00%) | 4 blocked resource-load failures |
| 768x1024 | 10.55% | 10.55% | `visual-results/after/rocket-768x1024.png` | `visual-results/after/rocket-768x1024.png` | `visual-results/after/rocket-768x1024-reference-diff.png` | `visual-results/after/changes/rocket-768x1024-before-after-diff.png` (0.00%) | 3 blocked resource-load failures |
| 1280x800 | 12.18% | 12.18% | `visual-results/after/rocket-1280x800.png` | `visual-results/after/rocket-1280x800.png` | `visual-results/after/rocket-1280x800-reference-diff.png` | `visual-results/after/changes/rocket-1280x800-before-after-diff.png` (0.00%) | 3 blocked resource-load failures |
| 1920x1080 | 10.56% | 10.56% | `visual-results/after/rocket-1920x1080.png` | `visual-results/after/rocket-1920x1080.png` | `visual-results/after/rocket-1920x1080-reference-diff.png` | `visual-results/after/changes/rocket-1920x1080-before-after-diff.png` (0.00%) | 3 blocked resource-load failures |


### `pvphub`

- **Reference:** `frames2/14_pvphub.png`.
- **State note:** Only the empty lobby is compared; online player and leaderboard data are server-owned.
- **Screen-specific source changes:** none in this integration.

| Viewport | Before mismatch | Final mismatch | Before screenshot | After screenshot | Final reference diff | Before→after diff | Route / assets / errors |
|---|---:|---:|---|---|---|---|---|
| 360x800 | 35.74% | 35.74% | `visual-results/after/pvphub-360x800.png` | `visual-results/after/pvphub-360x800.png` | `visual-results/after/pvphub-360x800-reference-diff.png` | `visual-results/after/changes/pvphub-360x800-before-after-diff.png` (0.00%) | 9 blocked resource-load failures |
| 390x844 | 25.06% | 25.06% | `visual-results/after/pvphub-390x844.png` | `visual-results/after/pvphub-390x844.png` | `visual-results/after/pvphub-390x844-reference-diff.png` | `visual-results/after/changes/pvphub-390x844-before-after-diff.png` (0.00%) | 9 blocked resource-load failures |
| 412x915 | 19.45% | 19.45% | `visual-results/after/pvphub-412x915.png` | `visual-results/after/pvphub-412x915.png` | `visual-results/after/pvphub-412x915-reference-diff.png` | `visual-results/after/changes/pvphub-412x915-before-after-diff.png` (0.00%) | 9 blocked resource-load failures |
| 768x1024 | 33.45% | 33.45% | `visual-results/after/pvphub-768x1024.png` | `visual-results/after/pvphub-768x1024.png` | `visual-results/after/pvphub-768x1024-reference-diff.png` | `visual-results/after/changes/pvphub-768x1024-before-after-diff.png` (0.00%) | 9 blocked resource-load failures |
| 1280x800 | 38.24% | 38.24% | `visual-results/after/pvphub-1280x800.png` | `visual-results/after/pvphub-1280x800.png` | `visual-results/after/pvphub-1280x800-reference-diff.png` | `visual-results/after/changes/pvphub-1280x800-before-after-diff.png` (0.00%) | 9 blocked resource-load failures |
| 1920x1080 | 33.44% | 33.44% | `visual-results/after/pvphub-1920x1080.png` | `visual-results/after/pvphub-1920x1080.png` | `visual-results/after/pvphub-1920x1080-reference-diff.png` | `visual-results/after/changes/pvphub-1920x1080-before-after-diff.png` (0.00%) | 11 blocked resource-load failures |


### `pvp`

- **Reference:** `frames2/18_pvp_place_bet_empty.png`.
- **State note:** The reference is the empty betting state; round timer, game ID, and pool values are dynamic.
- **Screen-specific source changes:** none in this integration.

| Viewport | Before mismatch | Final mismatch | Before screenshot | After screenshot | Final reference diff | Before→after diff | Route / assets / errors |
|---|---:|---:|---|---|---|---|---|
| 360x800 | 12.30% | 12.30% | `visual-results/after/pvp-360x800.png` | `visual-results/after/pvp-360x800.png` | `visual-results/after/pvp-360x800-reference-diff.png` | `visual-results/after/changes/pvp-360x800-before-after-diff.png` (0.00%) | route active; no local image/runtime failure |
| 390x844 | 12.00% | 12.00% | `visual-results/after/pvp-390x844.png` | `visual-results/after/pvp-390x844.png` | `visual-results/after/pvp-390x844-reference-diff.png` | `visual-results/after/changes/pvp-390x844-before-after-diff.png` (0.00%) | route active; no local image/runtime failure |
| 412x915 | 12.12% | 12.12% | `visual-results/after/pvp-412x915.png` | `visual-results/after/pvp-412x915.png` | `visual-results/after/pvp-412x915-reference-diff.png` | `visual-results/after/changes/pvp-412x915-before-after-diff.png` (0.00%) | route active; no local image/runtime failure |
| 768x1024 | 12.38% | 12.38% | `visual-results/after/pvp-768x1024.png` | `visual-results/after/pvp-768x1024.png` | `visual-results/after/pvp-768x1024-reference-diff.png` | `visual-results/after/changes/pvp-768x1024-before-after-diff.png` (0.00%) | route active; no local image/runtime failure |
| 1280x800 | 10.75% | 10.75% | `visual-results/after/pvp-1280x800.png` | `visual-results/after/pvp-1280x800.png` | `visual-results/after/pvp-1280x800-reference-diff.png` | `visual-results/after/changes/pvp-1280x800-before-after-diff.png` (0.00%) | route active; no local image/runtime failure |
| 1920x1080 | 12.40% | 12.40% | `visual-results/after/pvp-1920x1080.png` | `visual-results/after/pvp-1920x1080.png` | `visual-results/after/pvp-1920x1080-reference-diff.png` | `visual-results/after/changes/pvp-1920x1080-before-after-diff.png` (0.00%) | 4 blocked resource-load failures |


### `tvt`

- **Reference:** `frames/02_tvt_waiting.png`.
- **State note:** The reference is the empty waiting state. Live team totals and countdown are server-owned.
- **Screen-specific source changes:** none in this integration.

| Viewport | Before mismatch | Final mismatch | Before screenshot | After screenshot | Final reference diff | Before→after diff | Route / assets / errors |
|---|---:|---:|---|---|---|---|---|
| 360x800 | 17.26% | 17.26% | `visual-results/after/tvt-360x800.png` | `visual-results/after/tvt-360x800.png` | `visual-results/after/tvt-360x800-reference-diff.png` | `visual-results/after/changes/tvt-360x800-before-after-diff.png` (0.00%) | route active; no local image/runtime failure |
| 390x844 | 16.79% | 16.79% | `visual-results/after/tvt-390x844.png` | `visual-results/after/tvt-390x844.png` | `visual-results/after/tvt-390x844-reference-diff.png` | `visual-results/after/changes/tvt-390x844-before-after-diff.png` (0.00%) | 4 blocked resource-load failures |
| 412x915 | 17.19% | 17.19% | `visual-results/after/tvt-412x915.png` | `visual-results/after/tvt-412x915.png` | `visual-results/after/tvt-412x915-reference-diff.png` | `visual-results/after/changes/tvt-412x915-before-after-diff.png` (0.00%) | route active; no local image/runtime failure |
| 768x1024 | 17.42% | 17.42% | `visual-results/after/tvt-768x1024.png` | `visual-results/after/tvt-768x1024.png` | `visual-results/after/tvt-768x1024-reference-diff.png` | `visual-results/after/changes/tvt-768x1024-before-after-diff.png` (0.00%) | route active; no local image/runtime failure |
| 1280x800 | 14.85% | 14.85% | `visual-results/after/tvt-1280x800.png` | `visual-results/after/tvt-1280x800.png` | `visual-results/after/tvt-1280x800-reference-diff.png` | `visual-results/after/changes/tvt-1280x800-before-after-diff.png` (0.00%) | route active; no local image/runtime failure |
| 1920x1080 | 17.42% | 17.42% | `visual-results/after/tvt-1920x1080.png` | `visual-results/after/tvt-1920x1080.png` | `visual-results/after/tvt-1920x1080-reference-diff.png` | `visual-results/after/changes/tvt-1920x1080-before-after-diff.png` (0.00%) | route active; no local image/runtime failure |


### `upgrade`

- **Reference:** `frames/45_upgrade_empty.png`.
- **State note:** The empty pre-round reference matches the isolated inventory; no upgrade is executed.
- **Screen-specific source changes:** none in this integration.

| Viewport | Before mismatch | Final mismatch | Before screenshot | After screenshot | Final reference diff | Before→after diff | Route / assets / errors |
|---|---:|---:|---|---|---|---|---|
| 360x800 | 14.58% | 14.58% | `visual-results/after/upgrade-360x800.png` | `visual-results/after/upgrade-360x800.png` | `visual-results/after/upgrade-360x800-reference-diff.png` | `visual-results/after/changes/upgrade-360x800-before-after-diff.png` (0.00%) | route active; no local image/runtime failure |
| 390x844 | 13.53% | 13.53% | `visual-results/after/upgrade-390x844.png` | `visual-results/after/upgrade-390x844.png` | `visual-results/after/upgrade-390x844-reference-diff.png` | `visual-results/after/changes/upgrade-390x844-before-after-diff.png` (0.00%) | 2 blocked resource-load failures |
| 412x915 | 12.04% | 12.04% | `visual-results/after/upgrade-412x915.png` | `visual-results/after/upgrade-412x915.png` | `visual-results/after/upgrade-412x915-reference-diff.png` | `visual-results/after/changes/upgrade-412x915-before-after-diff.png` (0.00%) | route active; no local image/runtime failure |
| 768x1024 | 5.85% | 5.85% | `visual-results/after/upgrade-768x1024.png` | `visual-results/after/upgrade-768x1024.png` | `visual-results/after/upgrade-768x1024-reference-diff.png` | `visual-results/after/changes/upgrade-768x1024-before-after-diff.png` (0.00%) | route active; no local image/runtime failure |
| 1280x800 | 6.19% | 6.19% | `visual-results/after/upgrade-1280x800.png` | `visual-results/after/upgrade-1280x800.png` | `visual-results/after/upgrade-1280x800-reference-diff.png` | `visual-results/after/changes/upgrade-1280x800-before-after-diff.png` (0.00%) | route active; no local image/runtime failure |
| 1920x1080 | 5.83% | 5.83% | `visual-results/after/upgrade-1920x1080.png` | `visual-results/after/upgrade-1920x1080.png` | `visual-results/after/upgrade-1920x1080-reference-diff.png` | `visual-results/after/changes/upgrade-1920x1080-before-after-diff.png` (0.00%) | route active; no local image/runtime failure |


### `mines`

- **Reference:** `frames/52_mines_empty.png`.
- **State note:** The empty pre-round reference matches the isolated screen; no wager or tile reveal is performed.
- **Screen-specific source changes:** none in this integration.

| Viewport | Before mismatch | Final mismatch | Before screenshot | After screenshot | Final reference diff | Before→after diff | Route / assets / errors |
|---|---:|---:|---|---|---|---|---|
| 360x800 | 7.81% | 7.81% | `visual-results/after/mines-360x800.png` | `visual-results/after/mines-360x800.png` | `visual-results/after/mines-360x800-reference-diff.png` | `visual-results/after/changes/mines-360x800-before-after-diff.png` (0.00%) | route active; no local image/runtime failure |
| 390x844 | 5.52% | 5.52% | `visual-results/after/mines-390x844.png` | `visual-results/after/mines-390x844.png` | `visual-results/after/mines-390x844-reference-diff.png` | `visual-results/after/changes/mines-390x844-before-after-diff.png` (0.00%) | route active; no local image/runtime failure |
| 412x915 | 6.42% | 6.42% | `visual-results/after/mines-412x915.png` | `visual-results/after/mines-412x915.png` | `visual-results/after/mines-412x915-reference-diff.png` | `visual-results/after/changes/mines-412x915-before-after-diff.png` (0.00%) | route active; no local image/runtime failure |
| 768x1024 | 11.48% | 11.48% | `visual-results/after/mines-768x1024.png` | `visual-results/after/mines-768x1024.png` | `visual-results/after/mines-768x1024-reference-diff.png` | `visual-results/after/changes/mines-768x1024-before-after-diff.png` (0.00%) | 2 blocked resource-load failures |
| 1280x800 | 12.34% | 12.34% | `visual-results/after/mines-1280x800.png` | `visual-results/after/mines-1280x800.png` | `visual-results/after/mines-1280x800-reference-diff.png` | `visual-results/after/changes/mines-1280x800-before-after-diff.png` (0.00%) | route active; no local image/runtime failure |
| 1920x1080 | 11.17% | 11.17% | `visual-results/after/mines-1920x1080.png` | `visual-results/after/mines-1920x1080.png` | `visual-results/after/mines-1920x1080-reference-diff.png` | `visual-results/after/changes/mines-1920x1080-before-after-diff.png` (0.00%) | route active; no local image/runtime failure |


### `spins`

- **Reference:** `frames/57_spins_empty.png`.
- **State note:** The empty board reference matches the safe initial state; no spin or feature purchase is performed.
- **Screen-specific source changes:** `js/screens.js`.

| Viewport | Before mismatch | Final mismatch | Before screenshot | After screenshot | Final reference diff | Before→after diff | Route / assets / errors |
|---|---:|---:|---|---|---|---|---|
| 360x800 | 35.29% | 35.29% | `visual-results/continuation-spins/spins-360x800.png` | `visual-results/continuation-spins/spins-360x800.png` | `visual-results/continuation-spins/spins-360x800-reference-diff.png` | `visual-results/continuation-spins/changes/spins-360x800-before-after-diff.png` (0.00%) | 46 blocked resource-load failures |
| 390x844 | 32.54% | 32.54% | `visual-results/continuation-spins/spins-390x844.png` | `visual-results/continuation-spins/spins-390x844.png` | `visual-results/continuation-spins/spins-390x844-reference-diff.png` | `visual-results/continuation-spins/changes/spins-390x844-before-after-diff.png` (0.00%) | 31 blocked resource-load failures |
| 412x915 | 31.05% | 31.05% | `visual-results/continuation-spins/spins-412x915.png` | `visual-results/continuation-spins/spins-412x915.png` | `visual-results/continuation-spins/spins-412x915-reference-diff.png` | `visual-results/continuation-spins/changes/spins-412x915-before-after-diff.png` (0.00%) | 41 blocked resource-load failures |
| 768x1024 | 28.99% | 28.99% | `visual-results/continuation-spins/spins-768x1024.png` | `visual-results/continuation-spins/spins-768x1024.png` | `visual-results/continuation-spins/spins-768x1024-reference-diff.png` | `visual-results/continuation-spins/changes/spins-768x1024-before-after-diff.png` (0.00%) | 46 blocked resource-load failures |
| 1280x800 | 34.62% | 34.62% | `visual-results/continuation-spins/spins-1280x800.png` | `visual-results/continuation-spins/spins-1280x800.png` | `visual-results/continuation-spins/spins-1280x800-reference-diff.png` | `visual-results/continuation-spins/changes/spins-1280x800-before-after-diff.png` (0.00%) | 44 blocked resource-load failures |
| 1920x1080 | 28.99% | 28.99% | `visual-results/continuation-spins/spins-1920x1080.png` | `visual-results/continuation-spins/spins-1920x1080.png` | `visual-results/continuation-spins/spins-1920x1080-reference-diff.png` | `visual-results/continuation-spins/changes/spins-1920x1080-before-after-diff.png` (0.00%) | 42 blocked resource-load failures |


### `plinko`

- **Reference:** `frames2/37_plinko.png`.
- **State note:** The reference includes a configured difficulty and bet; local controls are not submitted.
- **Screen-specific source changes:** none in this integration.

| Viewport | Before mismatch | Final mismatch | Before screenshot | After screenshot | Final reference diff | Before→after diff | Route / assets / errors |
|---|---:|---:|---|---|---|---|---|
| 360x800 | 27.57% | 27.57% | `visual-results/after/plinko-360x800.png` | `visual-results/after/plinko-360x800.png` | `visual-results/after/plinko-360x800-reference-diff.png` | `visual-results/after/changes/plinko-360x800-before-after-diff.png` (0.00%) | route active; no local image/runtime failure |
| 390x844 | 25.97% | 25.97% | `visual-results/after/plinko-390x844.png` | `visual-results/after/plinko-390x844.png` | `visual-results/after/plinko-390x844-reference-diff.png` | `visual-results/after/changes/plinko-390x844-before-after-diff.png` (0.00%) | route active; no local image/runtime failure |
| 412x915 | 26.45% | 26.45% | `visual-results/after/plinko-412x915.png` | `visual-results/after/plinko-412x915.png` | `visual-results/after/plinko-412x915-reference-diff.png` | `visual-results/after/changes/plinko-412x915-before-after-diff.png` (0.00%) | route active; no local image/runtime failure |
| 768x1024 | 25.59% | 25.59% | `visual-results/after/plinko-768x1024.png` | `visual-results/after/plinko-768x1024.png` | `visual-results/after/plinko-768x1024-reference-diff.png` | `visual-results/after/changes/plinko-768x1024-before-after-diff.png` (0.00%) | route active; no local image/runtime failure |
| 1280x800 | 25.39% | 25.39% | `visual-results/after/plinko-1280x800.png` | `visual-results/after/plinko-1280x800.png` | `visual-results/after/plinko-1280x800-reference-diff.png` | `visual-results/after/changes/plinko-1280x800-before-after-diff.png` (0.00%) | 4 blocked resource-load failures |
| 1920x1080 | 24.99% | 24.99% | `visual-results/after/plinko-1920x1080.png` | `visual-results/after/plinko-1920x1080.png` | `visual-results/after/plinko-1920x1080-reference-diff.png` | `visual-results/after/changes/plinko-1920x1080-before-after-diff.png` (0.00%) | route active; no local image/runtime failure |


### `dice`

- **Reference:** `frames2/39_dice.png`.
- **State note:** The reference contains configured probability and bet values; no roll is submitted.
- **Screen-specific source changes:** none in this integration.

| Viewport | Before mismatch | Final mismatch | Before screenshot | After screenshot | Final reference diff | Before→after diff | Route / assets / errors |
|---|---:|---:|---|---|---|---|---|
| 360x800 | 17.80% | 17.80% | `visual-results/after/dice-360x800.png` | `visual-results/after/dice-360x800.png` | `visual-results/after/dice-360x800-reference-diff.png` | `visual-results/after/changes/dice-360x800-before-after-diff.png` (0.00%) | route active; no local image/runtime failure |
| 390x844 | 16.74% | 16.74% | `visual-results/after/dice-390x844.png` | `visual-results/after/dice-390x844.png` | `visual-results/after/dice-390x844-reference-diff.png` | `visual-results/after/changes/dice-390x844-before-after-diff.png` (0.00%) | route active; no local image/runtime failure |
| 412x915 | 18.07% | 18.07% | `visual-results/after/dice-412x915.png` | `visual-results/after/dice-412x915.png` | `visual-results/after/dice-412x915-reference-diff.png` | `visual-results/after/changes/dice-412x915-before-after-diff.png` (0.00%) | route active; no local image/runtime failure |
| 768x1024 | 15.25% | 15.25% | `visual-results/after/dice-768x1024.png` | `visual-results/after/dice-768x1024.png` | `visual-results/after/dice-768x1024-reference-diff.png` | `visual-results/after/changes/dice-768x1024-before-after-diff.png` (0.00%) | route active; no local image/runtime failure |
| 1280x800 | 15.79% | 15.79% | `visual-results/after/dice-1280x800.png` | `visual-results/after/dice-1280x800.png` | `visual-results/after/dice-1280x800-reference-diff.png` | `visual-results/after/changes/dice-1280x800-before-after-diff.png` (0.00%) | route active; no local image/runtime failure |
| 1920x1080 | 15.40% | 15.40% | `visual-results/after/dice-1920x1080.png` | `visual-results/after/dice-1920x1080.png` | `visual-results/after/dice-1920x1080-reference-diff.png` | `visual-results/after/changes/dice-1920x1080-before-after-diff.png` (0.00%) | route active; no local image/runtime failure |


### `crafts`

- **Reference:** `frames/72_crafts_empty.png`.
- **State note:** The reference is the empty inventory mode screen; no craft is executed.
- **Screen-specific source changes:** none in this integration.

| Viewport | Before mismatch | Final mismatch | Before screenshot | After screenshot | Final reference diff | Before→after diff | Route / assets / errors |
|---|---:|---:|---|---|---|---|---|
| 360x800 | 12.53% | 12.53% | `visual-results/after/crafts-360x800.png` | `visual-results/after/crafts-360x800.png` | `visual-results/after/crafts-360x800-reference-diff.png` | `visual-results/after/changes/crafts-360x800-before-after-diff.png` (0.00%) | route active; no local image/runtime failure |
| 390x844 | 11.39% | 11.39% | `visual-results/after/crafts-390x844.png` | `visual-results/after/crafts-390x844.png` | `visual-results/after/crafts-390x844-reference-diff.png` | `visual-results/after/changes/crafts-390x844-before-after-diff.png` (0.00%) | route active; no local image/runtime failure |
| 412x915 | 10.71% | 10.71% | `visual-results/after/crafts-412x915.png` | `visual-results/after/crafts-412x915.png` | `visual-results/after/crafts-412x915-reference-diff.png` | `visual-results/after/changes/crafts-412x915-before-after-diff.png` (0.00%) | route active; no local image/runtime failure |
| 768x1024 | 13.75% | 13.75% | `visual-results/after/crafts-768x1024.png` | `visual-results/after/crafts-768x1024.png` | `visual-results/after/crafts-768x1024-reference-diff.png` | `visual-results/after/changes/crafts-768x1024-before-after-diff.png` (0.00%) | route active; no local image/runtime failure |
| 1280x800 | 13.88% | 13.88% | `visual-results/after/crafts-1280x800.png` | `visual-results/after/crafts-1280x800.png` | `visual-results/after/crafts-1280x800-reference-diff.png` | `visual-results/after/changes/crafts-1280x800-before-after-diff.png` (0.00%) | route active; no local image/runtime failure |
| 1920x1080 | 13.73% | 13.73% | `visual-results/after/crafts-1920x1080.png` | `visual-results/after/crafts-1920x1080.png` | `visual-results/after/crafts-1920x1080-reference-diff.png` | `visual-results/after/changes/crafts-1920x1080-before-after-diff.png` (0.00%) | 2 blocked resource-load failures |


### `backpack`

- **Reference:** `frames/14_backpack_empty.png`.
- **State note:** Backpack is the app's inventory screen; account-owned gifts are not seeded.
- **Screen-specific source changes:** none in this integration.

| Viewport | Before mismatch | Final mismatch | Before screenshot | After screenshot | Final reference diff | Before→after diff | Route / assets / errors |
|---|---:|---:|---|---|---|---|---|
| 360x800 | 20.39% | 20.39% | `visual-results/after/backpack-360x800.png` | `visual-results/after/backpack-360x800.png` | `visual-results/after/backpack-360x800-reference-diff.png` | `visual-results/after/changes/backpack-360x800-before-after-diff.png` (0.00%) | route active; no local image/runtime failure |
| 390x844 | 10.58% | 10.58% | `visual-results/after/backpack-390x844.png` | `visual-results/after/backpack-390x844.png` | `visual-results/after/backpack-390x844-reference-diff.png` | `visual-results/after/changes/backpack-390x844-before-after-diff.png` (0.00%) | route active; no local image/runtime failure |
| 412x915 | 13.10% | 13.10% | `visual-results/after/backpack-412x915.png` | `visual-results/after/backpack-412x915.png` | `visual-results/after/backpack-412x915-reference-diff.png` | `visual-results/after/changes/backpack-412x915-before-after-diff.png` (0.00%) | route active; no local image/runtime failure |
| 768x1024 | 21.10% | 21.10% | `visual-results/after/backpack-768x1024.png` | `visual-results/after/backpack-768x1024.png` | `visual-results/after/backpack-768x1024-reference-diff.png` | `visual-results/after/changes/backpack-768x1024-before-after-diff.png` (0.00%) | route active; no local image/runtime failure |
| 1280x800 | 26.48% | 26.48% | `visual-results/after/backpack-1280x800.png` | `visual-results/after/backpack-1280x800.png` | `visual-results/after/backpack-1280x800-reference-diff.png` | `visual-results/after/changes/backpack-1280x800-before-after-diff.png` (0.00%) | route active; no local image/runtime failure |
| 1920x1080 | 21.08% | 21.08% | `visual-results/after/backpack-1920x1080.png` | `visual-results/after/backpack-1920x1080.png` | `visual-results/after/backpack-1920x1080-reference-diff.png` | `visual-results/after/changes/backpack-1920x1080-before-after-diff.png` (0.00%) | 4 blocked resource-load failures |


### `invite`

- **Reference:** `frames2/59_invite.png`.
- **State note:** Referral counts, names, and earnings are account/server data and are not seeded.
- **Screen-specific source changes:** none in this integration.

| Viewport | Before mismatch | Final mismatch | Before screenshot | After screenshot | Final reference diff | Before→after diff | Route / assets / errors |
|---|---:|---:|---|---|---|---|---|
| 360x800 | 16.12% | 16.12% | `visual-results/after/invite-360x800.png` | `visual-results/after/invite-360x800.png` | `visual-results/after/invite-360x800-reference-diff.png` | `visual-results/after/changes/invite-360x800-before-after-diff.png` (0.00%) | route active; no local image/runtime failure |
| 390x844 | 14.54% | 14.54% | `visual-results/after/invite-390x844.png` | `visual-results/after/invite-390x844.png` | `visual-results/after/invite-390x844-reference-diff.png` | `visual-results/after/changes/invite-390x844-before-after-diff.png` (0.00%) | route active; no local image/runtime failure |
| 412x915 | 15.00% | 15.00% | `visual-results/after/invite-412x915.png` | `visual-results/after/invite-412x915.png` | `visual-results/after/invite-412x915-reference-diff.png` | `visual-results/after/changes/invite-412x915-before-after-diff.png` (0.00%) | route active; no local image/runtime failure |
| 768x1024 | 14.05% | 14.05% | `visual-results/after/invite-768x1024.png` | `visual-results/after/invite-768x1024.png` | `visual-results/after/invite-768x1024-reference-diff.png` | `visual-results/after/changes/invite-768x1024-before-after-diff.png` (0.00%) | route active; no local image/runtime failure |
| 1280x800 | 15.51% | 15.51% | `visual-results/after/invite-1280x800.png` | `visual-results/after/invite-1280x800.png` | `visual-results/after/invite-1280x800-reference-diff.png` | `visual-results/after/changes/invite-1280x800-before-after-diff.png` (0.00%) | route active; no local image/runtime failure |
| 1920x1080 | 14.03% | 14.03% | `visual-results/after/invite-1920x1080.png` | `visual-results/after/invite-1920x1080.png` | `visual-results/after/invite-1920x1080-reference-diff.png` | `visual-results/after/changes/invite-1920x1080-before-after-diff.png` (0.00%) | route active; no local image/runtime failure |


### `leader`

- **Reference:** `frames2/53_leaderboard.png`.
- **State note:** The correct leaderboard frame is used; its live rows require server data.
- **Screen-specific source changes:** none in this integration.

| Viewport | Before mismatch | Final mismatch | Before screenshot | After screenshot | Final reference diff | Before→after diff | Route / assets / errors |
|---|---:|---:|---|---|---|---|---|
| 360x800 | 28.50% | 28.50% | `visual-results/after/leader-360x800.png` | `visual-results/after/leader-360x800.png` | `visual-results/after/leader-360x800-reference-diff.png` | `visual-results/after/changes/leader-360x800-before-after-diff.png` (0.00%) | 2 blocked resource-load failures |
| 390x844 | 25.63% | 25.63% | `visual-results/after/leader-390x844.png` | `visual-results/after/leader-390x844.png` | `visual-results/after/leader-390x844-reference-diff.png` | `visual-results/after/changes/leader-390x844-before-after-diff.png` (0.00%) | 6 blocked resource-load failures |
| 412x915 | 25.04% | 25.04% | `visual-results/after/leader-412x915.png` | `visual-results/after/leader-412x915.png` | `visual-results/after/leader-412x915-reference-diff.png` | `visual-results/after/changes/leader-412x915-before-after-diff.png` (0.00%) | route active; no local image/runtime failure |
| 768x1024 | 29.27% | 29.27% | `visual-results/after/leader-768x1024.png` | `visual-results/after/leader-768x1024.png` | `visual-results/after/leader-768x1024-reference-diff.png` | `visual-results/after/changes/leader-768x1024-before-after-diff.png` (0.00%) | route active; no local image/runtime failure |
| 1280x800 | 30.53% | 30.53% | `visual-results/after/leader-1280x800.png` | `visual-results/after/leader-1280x800.png` | `visual-results/after/leader-1280x800-reference-diff.png` | `visual-results/after/changes/leader-1280x800-before-after-diff.png` (0.00%) | route active; no local image/runtime failure |
| 1920x1080 | 28.20% | 28.20% | `visual-results/after/leader-1920x1080.png` | `visual-results/after/leader-1920x1080.png` | `visual-results/after/leader-1920x1080-reference-diff.png` | `visual-results/after/changes/leader-1920x1080-before-after-diff.png` (0.00%) | route active; no local image/runtime failure |


### `earn`

- **Reference:** `frames2/55_earn_daily_tasks.png`.
- **State note:** Task progress and claims are account/server data; no claim is attempted.
- **Screen-specific source changes:** none in this integration.

| Viewport | Before mismatch | Final mismatch | Before screenshot | After screenshot | Final reference diff | Before→after diff | Route / assets / errors |
|---|---:|---:|---|---|---|---|---|
| 360x800 | 15.80% | 15.80% | `visual-results/after/earn-360x800.png` | `visual-results/after/earn-360x800.png` | `visual-results/after/earn-360x800-reference-diff.png` | `visual-results/after/changes/earn-360x800-before-after-diff.png` (0.00%) | 4 blocked resource-load failures |
| 390x844 | 14.76% | 14.76% | `visual-results/after/earn-390x844.png` | `visual-results/after/earn-390x844.png` | `visual-results/after/earn-390x844-reference-diff.png` | `visual-results/after/changes/earn-390x844-before-after-diff.png` (0.00%) | route active; no local image/runtime failure |
| 412x915 | 15.39% | 15.39% | `visual-results/after/earn-412x915.png` | `visual-results/after/earn-412x915.png` | `visual-results/after/earn-412x915-reference-diff.png` | `visual-results/after/changes/earn-412x915-before-after-diff.png` (0.00%) | route active; no local image/runtime failure |
| 768x1024 | 12.49% | 12.49% | `visual-results/after/earn-768x1024.png` | `visual-results/after/earn-768x1024.png` | `visual-results/after/earn-768x1024-reference-diff.png` | `visual-results/after/changes/earn-768x1024-before-after-diff.png` (0.00%) | route active; no local image/runtime failure |
| 1280x800 | 13.03% | 13.03% | `visual-results/after/earn-1280x800.png` | `visual-results/after/earn-1280x800.png` | `visual-results/after/earn-1280x800-reference-diff.png` | `visual-results/after/changes/earn-1280x800-before-after-diff.png` (0.00%) | route active; no local image/runtime failure |
| 1920x1080 | 12.49% | 12.49% | `visual-results/after/earn-1920x1080.png` | `visual-results/after/earn-1920x1080.png` | `visual-results/after/earn-1920x1080-reference-diff.png` | `visual-results/after/changes/earn-1920x1080-before-after-diff.png` (0.00%) | route active; no local image/runtime failure |


### `profile`

- **Reference:** `frames2/48_profile.png`.
- **State note:** The reference includes a populated profile and VIP progress; the local session is a guest.
- **Screen-specific source changes:** none in this integration.

| Viewport | Before mismatch | Final mismatch | Before screenshot | After screenshot | Final reference diff | Before→after diff | Route / assets / errors |
|---|---:|---:|---|---|---|---|---|
| 360x800 | 19.55% | 19.55% | `visual-results/after/profile-360x800.png` | `visual-results/after/profile-360x800.png` | `visual-results/after/profile-360x800-reference-diff.png` | `visual-results/after/changes/profile-360x800-before-after-diff.png` (0.00%) | route active; no local image/runtime failure |
| 390x844 | 18.64% | 18.64% | `visual-results/after/profile-390x844.png` | `visual-results/after/profile-390x844.png` | `visual-results/after/profile-390x844-reference-diff.png` | `visual-results/after/changes/profile-390x844-before-after-diff.png` (0.00%) | route active; no local image/runtime failure |
| 412x915 | 20.33% | 20.33% | `visual-results/after/profile-412x915.png` | `visual-results/after/profile-412x915.png` | `visual-results/after/profile-412x915-reference-diff.png` | `visual-results/after/changes/profile-412x915-before-after-diff.png` (0.00%) | 2 blocked resource-load failures |
| 768x1024 | 22.27% | 22.27% | `visual-results/after/profile-768x1024.png` | `visual-results/after/profile-768x1024.png` | `visual-results/after/profile-768x1024-reference-diff.png` | `visual-results/after/changes/profile-768x1024-before-after-diff.png` (0.00%) | route active; no local image/runtime failure |
| 1280x800 | 24.92% | 24.92% | `visual-results/after/profile-1280x800.png` | `visual-results/after/profile-1280x800.png` | `visual-results/after/profile-1280x800-reference-diff.png` | `visual-results/after/changes/profile-1280x800-before-after-diff.png` (0.00%) | route active; no local image/runtime failure |
| 1920x1080 | 22.27% | 22.27% | `visual-results/after/profile-1920x1080.png` | `visual-results/after/profile-1920x1080.png` | `visual-results/after/profile-1920x1080-reference-diff.png` | `visual-results/after/changes/profile-1920x1080-before-after-diff.png` (0.00%) | route active; no local image/runtime failure |


### `settings`

- **Reference:** none found in the supplied archives; unmeasured.
- **State note:** No Settings reference screenshot was found in the supplied frame archives.
- **Screen-specific source changes:** `js/screens.js`.

| Viewport | Before mismatch | Final mismatch | Before screenshot | After screenshot | Final reference diff | Before→after diff | Route / assets / errors |
|---|---:|---:|---|---|---|---|---|
| 360x800 | Not measured | Not measured | `visual-results/continuation-settings/settings-360x800.png` | `visual-results/continuation-settings/settings-360x800.png` | — | `visual-results/continuation-settings/changes/settings-360x800-before-after-diff.png` (0.00%) | 19 blocked resource-load failures |
| 390x844 | Not measured | Not measured | `visual-results/continuation-settings/settings-390x844.png` | `visual-results/continuation-settings/settings-390x844.png` | — | `visual-results/continuation-settings/changes/settings-390x844-before-after-diff.png` (0.00%) | 13 blocked resource-load failures |
| 412x915 | Not measured | Not measured | `visual-results/continuation-settings/settings-412x915.png` | `visual-results/continuation-settings/settings-412x915.png` | — | `visual-results/continuation-settings/changes/settings-412x915-before-after-diff.png` (0.00%) | 19 blocked resource-load failures |
| 768x1024 | Not measured | Not measured | `visual-results/continuation-settings/settings-768x1024.png` | `visual-results/continuation-settings/settings-768x1024.png` | — | `visual-results/continuation-settings/changes/settings-768x1024-before-after-diff.png` (0.00%) | 19 blocked resource-load failures |
| 1280x800 | Not measured | Not measured | `visual-results/continuation-settings/settings-1280x800.png` | `visual-results/continuation-settings/settings-1280x800.png` | — | `visual-results/continuation-settings/changes/settings-1280x800-before-after-diff.png` (0.00%) | 19 blocked resource-load failures |
| 1920x1080 | Not measured | Not measured | `visual-results/continuation-settings/settings-1920x1080.png` | `visual-results/continuation-settings/settings-1920x1080.png` | — | `visual-results/continuation-settings/changes/settings-1920x1080-before-after-diff.png` (0.00%) | 19 blocked resource-load failures |


## Navigation checks

| Viewport | Target route | Active after click |
|---|---|---:|
| 360x800 | `backpack` | True |
| 360x800 | `invite` | True |
| 360x800 | `home` | True |
| 360x800 | `leader` | True |
| 360x800 | `earn` | True |
| 390x844 | `backpack` | True |
| 390x844 | `invite` | True |
| 390x844 | `home` | True |
| 390x844 | `leader` | True |
| 390x844 | `earn` | True |
| 412x915 | `backpack` | True |
| 412x915 | `invite` | True |
| 412x915 | `home` | True |
| 412x915 | `leader` | True |
| 412x915 | `earn` | True |
| 768x1024 | `backpack` | True |
| 768x1024 | `invite` | True |
| 768x1024 | `home` | True |
| 768x1024 | `leader` | True |
| 768x1024 | `earn` | True |
| 1280x800 | `backpack` | True |
| 1280x800 | `invite` | True |
| 1280x800 | `home` | True |
| 1280x800 | `leader` | True |
| 1280x800 | `earn` | True |
| 1920x1080 | `backpack` | True |
| 1920x1080 | `invite` | True |
| 1920x1080 | `home` | True |
| 1920x1080 | `leader` | True |
| 1920x1080 | `earn` | True |

## Loading-state startup capture

The archive contains a loading reference, but RIKI has no dedicated loading-screen node. These are startup captures after DOM content is available; their measured differences are not evidence that RIKI implements the source loader.

| Viewport | Before mismatch | Final mismatch | Before screenshot | After screenshot | Final reference diff | Before→after diff | Explicit loading UI |
|---|---:|---:|---|---|---|---|---:|
| 360x800 | 0.54% | 0.54% | `visual-results/after/loading-360x800.png` | `visual-results/after/loading-360x800.png` | `visual-results/after/loading-360x800-diff.png` | `visual-results/after/changes/loading-360x800-before-after-diff.png` (0.00%) | False |
| 390x844 | 0.52% | 0.52% | `visual-results/after/loading-390x844.png` | `visual-results/after/loading-390x844.png` | `visual-results/after/loading-390x844-diff.png` | `visual-results/after/changes/loading-390x844-before-after-diff.png` (0.00%) | False |
| 412x915 | 0.49% | 0.49% | `visual-results/after/loading-412x915.png` | `visual-results/after/loading-412x915.png` | `visual-results/after/loading-412x915-diff.png` | `visual-results/after/changes/loading-412x915-before-after-diff.png` (0.00%) | False |
| 768x1024 | 0.49% | 0.49% | `visual-results/after/loading-768x1024.png` | `visual-results/after/loading-768x1024.png` | `visual-results/after/loading-768x1024-diff.png` | `visual-results/after/changes/loading-768x1024-before-after-diff.png` (0.00%) | False |
| 1280x800 | 0.73% | 0.73% | `visual-results/after/loading-1280x800.png` | `visual-results/after/loading-1280x800.png` | `visual-results/after/loading-1280x800-diff.png` | `visual-results/after/changes/loading-1280x800-before-after-diff.png` (0.00%) | False |
| 1920x1080 | 0.47% | 0.47% | `visual-results/after/loading-1920x1080.png` | `visual-results/after/loading-1920x1080.png` | `visual-results/after/loading-1920x1080-diff.png` | `visual-results/after/changes/loading-1920x1080-before-after-diff.png` (0.00%) | False |

## Discrete states and reference coverage

- **Race:** measured against `frames3/r_012.0.png`; the previously reported “no Race reference” was incorrect.
- **Leaderboard:** corrected to `frames2/53_leaderboard.png`; the previous mapping incorrectly pointed to an Earn screenshot.
- **Inventory:** represented by the existing `backpack` route; there is no separate Inventory route in the active app.
- **Market:** no mounted Market screen or `ENTER.market` route exists in the frontend; the only current mention is the P2P link in the empty-inventory message. It is not reported as tested.
- **Settings:** route captured at all six sizes, but no matching Settings reference was found in the supplied frame archives.
- **Crash, PvP Winner/Rewards, and Game Details:** reference screenshots exist, but opening live outcomes requires authoritative server state. Race win/loss and Spins result fixtures are tested only as isolated functional mocks; they are not pixel-compared to those references.
- **Loading:** the supplied `frames/43_loading_checking_system.png` was located. Startup captures record whether RIKI exposes an explicit loading-screen node; a visual comparison to the reference is not treated as an implemented RIKI loading screen.

## Interactions, assets, and animation

- Navigation tabs are clicked and their target route state verified at each viewport.
- Safe game-help, VIP-help, leaderboard-help, and Race help/history/gift-selection sheets are opened and closed without submitting game actions. Race All Bets is opened with an in-memory synthetic round and verified to display its mock row and close; no API, wallet, wager, or balance mutation is used.
- Local Home and Play Hub videos are played briefly in a separate context and checked for decode readiness, finite duration, and advancing frames; screenshots use the authored poster stills when available so they do not depend on video decode timing.
- Test-only in-memory fixtures verify Race finish, win/loss results, modal close, balance display delta, insufficient-balance rejection, waiting/offline states, and Spins multiplier-win/bonus presentation. The win presentation took 3,876 ms in this run; no live API POST occurred. These are functional state checks, not reference pixel comparisons.
- Live Race/Crash/PvP/TvT outcomes and server-driven animations are not played because they require private backend state. The reference archives contain still frames but no usable frame-timed game footage; animated visual parity is therefore unverified.
- Settings has no source screenshot; dynamic account values, Game Details, Crash, Winner/Rewards, and server-owned rows are not assigned invented pixel-match results.
- Optional test-only state fixtures run with `python tools/final_visual_audit.py --results-dir visual-results/state-checks --mock-states --telegram-checks`. They exercise only existing RIKI renderers in a fresh Playwright context; there is no production `?mock=` switch and all API/wallet routes remain blocked.

| Viewport | Safe modal | Open | Close | Status / reason | Screenshot |
|---|---|---:|---:|---|---|
| 360x800 | home / `game help` | PASS | PASS | tested | `visual-results/after/modals/home-help-360x800.png` |
| 360x800 | rocket / `game help` | PASS | PASS | tested | `visual-results/after/modals/rocket-help-360x800.png` |
| 360x800 | pvphub / `game help` | PASS | PASS | tested | `visual-results/after/modals/pvphub-help-360x800.png` |
| 360x800 | pvp / `game help` | PASS | PASS | tested | `visual-results/after/modals/pvp-help-360x800.png` |
| 360x800 | tvt / `game help` | PASS | PASS | tested | `visual-results/after/modals/tvt-help-360x800.png` |
| 360x800 | upgrade / `game help` | PASS | PASS | tested | `visual-results/after/modals/upgrade-help-360x800.png` |
| 360x800 | mines / `game help` | PASS | PASS | tested | `visual-results/after/modals/mines-help-360x800.png` |
| 360x800 | plinko / `game help` | PASS | PASS | tested | `visual-results/after/modals/plinko-help-360x800.png` |
| 360x800 | dice / `game help` | PASS | PASS | tested | `visual-results/after/modals/dice-help-360x800.png` |
| 360x800 | crafts / `game help` | PASS | PASS | tested | `visual-results/after/modals/crafts-help-360x800.png` |
| 360x800 | profile / `VIP help` | PASS | PASS | tested | `visual-results/after/modals/profile-vip-help-360x800.png` |
| 360x800 | leader / `leaderboard help` | PASS | PASS | tested | `visual-results/after/modals/leader-leaderboard-help-360x800.png` |
| 390x844 | home / `game help` | PASS | PASS | tested | `visual-results/after/modals/home-help-390x844.png` |
| 390x844 | rocket / `game help` | PASS | PASS | tested | `visual-results/after/modals/rocket-help-390x844.png` |
| 390x844 | pvphub / `game help` | PASS | PASS | tested | `visual-results/after/modals/pvphub-help-390x844.png` |
| 390x844 | pvp / `game help` | PASS | PASS | tested | `visual-results/after/modals/pvp-help-390x844.png` |
| 390x844 | tvt / `game help` | PASS | PASS | tested | `visual-results/after/modals/tvt-help-390x844.png` |
| 390x844 | upgrade / `game help` | PASS | PASS | tested | `visual-results/after/modals/upgrade-help-390x844.png` |
| 390x844 | mines / `game help` | PASS | PASS | tested | `visual-results/after/modals/mines-help-390x844.png` |
| 390x844 | plinko / `game help` | PASS | PASS | tested | `visual-results/after/modals/plinko-help-390x844.png` |
| 390x844 | dice / `game help` | PASS | PASS | tested | `visual-results/after/modals/dice-help-390x844.png` |
| 390x844 | crafts / `game help` | PASS | PASS | tested | `visual-results/after/modals/crafts-help-390x844.png` |
| 390x844 | profile / `VIP help` | PASS | PASS | tested | `visual-results/after/modals/profile-vip-help-390x844.png` |
| 390x844 | leader / `leaderboard help` | PASS | PASS | tested | `visual-results/after/modals/leader-leaderboard-help-390x844.png` |
| 412x915 | home / `game help` | PASS | PASS | tested | `visual-results/after/modals/home-help-412x915.png` |
| 412x915 | rocket / `game help` | PASS | PASS | tested | `visual-results/after/modals/rocket-help-412x915.png` |
| 412x915 | pvphub / `game help` | PASS | PASS | tested | `visual-results/after/modals/pvphub-help-412x915.png` |
| 412x915 | pvp / `game help` | PASS | PASS | tested | `visual-results/after/modals/pvp-help-412x915.png` |
| 412x915 | tvt / `game help` | PASS | PASS | tested | `visual-results/after/modals/tvt-help-412x915.png` |
| 412x915 | upgrade / `game help` | PASS | PASS | tested | `visual-results/after/modals/upgrade-help-412x915.png` |
| 412x915 | mines / `game help` | PASS | PASS | tested | `visual-results/after/modals/mines-help-412x915.png` |
| 412x915 | plinko / `game help` | PASS | PASS | tested | `visual-results/after/modals/plinko-help-412x915.png` |
| 412x915 | dice / `game help` | PASS | PASS | tested | `visual-results/after/modals/dice-help-412x915.png` |
| 412x915 | crafts / `game help` | PASS | PASS | tested | `visual-results/after/modals/crafts-help-412x915.png` |
| 412x915 | profile / `VIP help` | PASS | PASS | tested | `visual-results/after/modals/profile-vip-help-412x915.png` |
| 412x915 | leader / `leaderboard help` | PASS | PASS | tested | `visual-results/after/modals/leader-leaderboard-help-412x915.png` |
| 768x1024 | home / `game help` | PASS | PASS | tested | `visual-results/after/modals/home-help-768x1024.png` |
| 768x1024 | rocket / `game help` | PASS | PASS | tested | `visual-results/after/modals/rocket-help-768x1024.png` |
| 768x1024 | pvphub / `game help` | PASS | PASS | tested | `visual-results/after/modals/pvphub-help-768x1024.png` |
| 768x1024 | pvp / `game help` | PASS | PASS | tested | `visual-results/after/modals/pvp-help-768x1024.png` |
| 768x1024 | tvt / `game help` | PASS | PASS | tested | `visual-results/after/modals/tvt-help-768x1024.png` |
| 768x1024 | upgrade / `game help` | PASS | PASS | tested | `visual-results/after/modals/upgrade-help-768x1024.png` |
| 768x1024 | mines / `game help` | PASS | PASS | tested | `visual-results/after/modals/mines-help-768x1024.png` |
| 768x1024 | plinko / `game help` | PASS | PASS | tested | `visual-results/after/modals/plinko-help-768x1024.png` |
| 768x1024 | dice / `game help` | PASS | PASS | tested | `visual-results/after/modals/dice-help-768x1024.png` |
| 768x1024 | crafts / `game help` | PASS | PASS | tested | `visual-results/after/modals/crafts-help-768x1024.png` |
| 768x1024 | profile / `VIP help` | PASS | PASS | tested | `visual-results/after/modals/profile-vip-help-768x1024.png` |
| 768x1024 | leader / `leaderboard help` | PASS | PASS | tested | `visual-results/after/modals/leader-leaderboard-help-768x1024.png` |
| 1280x800 | home / `game help` | PASS | PASS | tested | `visual-results/after/modals/home-help-1280x800.png` |
| 1280x800 | rocket / `game help` | PASS | PASS | tested | `visual-results/after/modals/rocket-help-1280x800.png` |
| 1280x800 | pvphub / `game help` | PASS | PASS | tested | `visual-results/after/modals/pvphub-help-1280x800.png` |
| 1280x800 | pvp / `game help` | PASS | PASS | tested | `visual-results/after/modals/pvp-help-1280x800.png` |
| 1280x800 | tvt / `game help` | PASS | PASS | tested | `visual-results/after/modals/tvt-help-1280x800.png` |
| 1280x800 | upgrade / `game help` | PASS | PASS | tested | `visual-results/after/modals/upgrade-help-1280x800.png` |
| 1280x800 | mines / `game help` | PASS | PASS | tested | `visual-results/after/modals/mines-help-1280x800.png` |
| 1280x800 | plinko / `game help` | PASS | PASS | tested | `visual-results/after/modals/plinko-help-1280x800.png` |
| 1280x800 | dice / `game help` | PASS | PASS | tested | `visual-results/after/modals/dice-help-1280x800.png` |
| 1280x800 | crafts / `game help` | PASS | PASS | tested | `visual-results/after/modals/crafts-help-1280x800.png` |
| 1280x800 | profile / `VIP help` | PASS | PASS | tested | `visual-results/after/modals/profile-vip-help-1280x800.png` |
| 1280x800 | leader / `leaderboard help` | PASS | PASS | tested | `visual-results/after/modals/leader-leaderboard-help-1280x800.png` |
| 1920x1080 | home / `game help` | PASS | PASS | tested | `visual-results/after/modals/home-help-1920x1080.png` |
| 1920x1080 | rocket / `game help` | PASS | PASS | tested | `visual-results/after/modals/rocket-help-1920x1080.png` |
| 1920x1080 | pvphub / `game help` | PASS | PASS | tested | `visual-results/after/modals/pvphub-help-1920x1080.png` |
| 1920x1080 | pvp / `game help` | PASS | PASS | tested | `visual-results/after/modals/pvp-help-1920x1080.png` |
| 1920x1080 | tvt / `game help` | PASS | PASS | tested | `visual-results/after/modals/tvt-help-1920x1080.png` |
| 1920x1080 | upgrade / `game help` | PASS | PASS | tested | `visual-results/after/modals/upgrade-help-1920x1080.png` |
| 1920x1080 | mines / `game help` | PASS | PASS | tested | `visual-results/after/modals/mines-help-1920x1080.png` |
| 1920x1080 | plinko / `game help` | PASS | PASS | tested | `visual-results/after/modals/plinko-help-1920x1080.png` |
| 1920x1080 | dice / `game help` | PASS | PASS | tested | `visual-results/after/modals/dice-help-1920x1080.png` |
| 1920x1080 | crafts / `game help` | PASS | PASS | tested | `visual-results/after/modals/crafts-help-1920x1080.png` |
| 1920x1080 | profile / `VIP help` | PASS | PASS | tested | `visual-results/after/modals/profile-vip-help-1920x1080.png` |
| 1920x1080 | leader / `leaderboard help` | PASS | PASS | tested | `visual-results/after/modals/leader-leaderboard-help-1920x1080.png` |
| 360x800 | race / `Race help` | PASS | PASS | tested | `visual-results/continuation-race/modals/race-race-help-360x800.png` |
| 360x800 | race / `Race history` | PASS | PASS | tested | `visual-results/continuation-race/modals/race-race-history-360x800.png` |
| 360x800 | race / `Race gift selection` | PASS | PASS | tested | `visual-results/continuation-race/modals/race-race-gift-selection-360x800.png` |
| 360x800 | race / `Race waiting/offline/local-mock safety` | PASS | PASS | tested | not captured |
| 360x800 | race / `Race All Bets (local mock)` | PASS | PASS | Synthetic in-memory round data only; no API, wallet, wager, or balance mutation. | `visual-results/continuation-race/modals/race-all-bets-local-mock-360x800.png` |
| 390x844 | race / `Race help` | PASS | PASS | tested | `visual-results/continuation-race/modals/race-race-help-390x844.png` |
| 390x844 | race / `Race history` | PASS | PASS | tested | `visual-results/continuation-race/modals/race-race-history-390x844.png` |
| 390x844 | race / `Race gift selection` | PASS | PASS | tested | `visual-results/continuation-race/modals/race-race-gift-selection-390x844.png` |
| 390x844 | race / `Race waiting/offline/local-mock safety` | PASS | PASS | tested | not captured |
| 390x844 | race / `Race All Bets (local mock)` | PASS | PASS | Synthetic in-memory round data only; no API, wallet, wager, or balance mutation. | `visual-results/continuation-race/modals/race-all-bets-local-mock-390x844.png` |
| 412x915 | race / `Race help` | PASS | PASS | tested | `visual-results/continuation-race/modals/race-race-help-412x915.png` |
| 412x915 | race / `Race history` | PASS | PASS | tested | `visual-results/continuation-race/modals/race-race-history-412x915.png` |
| 412x915 | race / `Race gift selection` | PASS | PASS | tested | `visual-results/continuation-race/modals/race-race-gift-selection-412x915.png` |
| 412x915 | race / `Race waiting/offline/local-mock safety` | PASS | PASS | tested | not captured |
| 412x915 | race / `Race All Bets (local mock)` | PASS | PASS | Synthetic in-memory round data only; no API, wallet, wager, or balance mutation. | `visual-results/continuation-race/modals/race-all-bets-local-mock-412x915.png` |
| 768x1024 | race / `Race help` | PASS | PASS | tested | `visual-results/continuation-race/modals/race-race-help-768x1024.png` |
| 768x1024 | race / `Race history` | PASS | PASS | tested | `visual-results/continuation-race/modals/race-race-history-768x1024.png` |
| 768x1024 | race / `Race gift selection` | PASS | PASS | tested | `visual-results/continuation-race/modals/race-race-gift-selection-768x1024.png` |
| 768x1024 | race / `Race waiting/offline/local-mock safety` | PASS | PASS | tested | not captured |
| 768x1024 | race / `Race All Bets (local mock)` | PASS | PASS | Synthetic in-memory round data only; no API, wallet, wager, or balance mutation. | `visual-results/continuation-race/modals/race-all-bets-local-mock-768x1024.png` |
| 1280x800 | race / `Race help` | PASS | PASS | tested | `visual-results/continuation-race/modals/race-race-help-1280x800.png` |
| 1280x800 | race / `Race history` | PASS | PASS | tested | `visual-results/continuation-race/modals/race-race-history-1280x800.png` |
| 1280x800 | race / `Race gift selection` | PASS | PASS | tested | `visual-results/continuation-race/modals/race-race-gift-selection-1280x800.png` |
| 1280x800 | race / `Race waiting/offline/local-mock safety` | PASS | PASS | tested | not captured |
| 1280x800 | race / `Race All Bets (local mock)` | PASS | PASS | Synthetic in-memory round data only; no API, wallet, wager, or balance mutation. | `visual-results/continuation-race/modals/race-all-bets-local-mock-1280x800.png` |
| 1920x1080 | race / `Race help` | PASS | PASS | tested | `visual-results/continuation-race/modals/race-race-help-1920x1080.png` |
| 1920x1080 | race / `Race history` | PASS | PASS | tested | `visual-results/continuation-race/modals/race-race-history-1920x1080.png` |
| 1920x1080 | race / `Race gift selection` | PASS | PASS | tested | `visual-results/continuation-race/modals/race-race-gift-selection-1920x1080.png` |
| 1920x1080 | race / `Race waiting/offline/local-mock safety` | PASS | PASS | tested | not captured |
| 1920x1080 | race / `Race All Bets (local mock)` | PASS | PASS | Synthetic in-memory round data only; no API, wallet, wager, or balance mutation. | `visual-results/continuation-race/modals/race-all-bets-local-mock-1920x1080.png` |
| 360x800 | spins / `game help` | PASS | PASS | tested | `visual-results/continuation-spins/modals/spins-help-360x800.png` |
| 390x844 | spins / `game help` | PASS | PASS | tested | `visual-results/continuation-spins/modals/spins-help-390x844.png` |
| 412x915 | spins / `game help` | PASS | PASS | tested | `visual-results/continuation-spins/modals/spins-help-412x915.png` |
| 768x1024 | spins / `game help` | PASS | PASS | tested | `visual-results/continuation-spins/modals/spins-help-768x1024.png` |
| 1280x800 | spins / `game help` | PASS | PASS | tested | `visual-results/continuation-spins/modals/spins-help-1280x800.png` |
| 1920x1080 | spins / `game help` | PASS | PASS | tested | `visual-results/continuation-spins/modals/spins-help-1920x1080.png` |
| 360x800 | settings / `Rules and help` | PASS | PASS | tested | `visual-results/continuation-settings/modals/settings-rules-360x800.png` |
| 390x844 | settings / `Rules and help` | PASS | PASS | tested | `visual-results/continuation-settings/modals/settings-rules-390x844.png` |
| 412x915 | settings / `Rules and help` | PASS | PASS | tested | `visual-results/continuation-settings/modals/settings-rules-412x915.png` |
| 768x1024 | settings / `Rules and help` | PASS | PASS | tested | `visual-results/continuation-settings/modals/settings-rules-768x1024.png` |
| 1280x800 | settings / `Rules and help` | PASS | PASS | tested | `visual-results/continuation-settings/modals/settings-rules-1280x800.png` |
| 1920x1080 | settings / `Rules and help` | PASS | PASS | tested | `visual-results/continuation-settings/modals/settings-rules-1920x1080.png` |

### Race disconnected-state check

| Viewport | No live round | Status | Countdown | Bet disabled | Timer hidden | Result |
|---|---:|---|---|---:|---:|---|
| 1280x800 | True | Offline | — | True | True | PASS |
| 1920x1080 | True | Offline | — | True | True | PASS |
| 360x800 | True | Offline | — | True | True | PASS |
| 390x844 | True | Offline | — | True | True | PASS |
| 412x915 | True | Offline | — | True | True | PASS |
| 768x1024 | True | Offline | — | True | True | PASS |

### Screenshot video normalization

| Screen | Viewport | MP4 | Screenshot still | Still ready | Poster normalized |
|---|---|---|---|---:|---:|
| `home` | 1280x800 | `/assets/home/v/ban_rocket.mp4` | `/assets/home/v/ban_rocket.jpg` | True | True |
| `home` | 1280x800 | `/assets/home/v/ban_pvp.mp4` | `/assets/home/v/ban_pvp.jpg` | True | True |
| `home` | 1280x800 | `/assets/home/v/ban_playhub.mp4` | `/assets/home/v/ban_playhub.jpg` | True | True |
| `home` | 1920x1080 | `/assets/home/v/ban_rocket.mp4` | `/assets/home/v/ban_rocket.jpg` | True | True |
| `home` | 1920x1080 | `/assets/home/v/ban_pvp.mp4` | `/assets/home/v/ban_pvp.jpg` | True | True |
| `home` | 1920x1080 | `/assets/home/v/ban_playhub.mp4` | `/assets/home/v/ban_playhub.jpg` | True | True |
| `home` | 360x800 | `/assets/home/v/ban_rocket.mp4` | `/assets/home/v/ban_rocket.jpg` | True | True |
| `home` | 360x800 | `/assets/home/v/ban_pvp.mp4` | `/assets/home/v/ban_pvp.jpg` | True | True |
| `home` | 360x800 | `/assets/home/v/ban_playhub.mp4` | `/assets/home/v/ban_playhub.jpg` | True | True |
| `home` | 390x844 | `/assets/home/v/ban_rocket.mp4` | `/assets/home/v/ban_rocket.jpg` | True | True |
| `home` | 390x844 | `/assets/home/v/ban_pvp.mp4` | `/assets/home/v/ban_pvp.jpg` | True | True |
| `home` | 390x844 | `/assets/home/v/ban_playhub.mp4` | `/assets/home/v/ban_playhub.jpg` | True | True |
| `home` | 412x915 | `/assets/home/v/ban_rocket.mp4` | `/assets/home/v/ban_rocket.jpg` | True | True |
| `home` | 412x915 | `/assets/home/v/ban_pvp.mp4` | `/assets/home/v/ban_pvp.jpg` | True | True |
| `home` | 412x915 | `/assets/home/v/ban_playhub.mp4` | `/assets/home/v/ban_playhub.jpg` | True | True |
| `home` | 768x1024 | `/assets/home/v/ban_rocket.mp4` | `/assets/home/v/ban_rocket.jpg` | True | True |
| `home` | 768x1024 | `/assets/home/v/ban_pvp.mp4` | `/assets/home/v/ban_pvp.jpg` | True | True |
| `home` | 768x1024 | `/assets/home/v/ban_playhub.mp4` | `/assets/home/v/ban_playhub.jpg` | True | True |
| `playhub` | 1280x800 | `/assets/playhub/v/upgrade.mp4` | `/assets/imported/yuklanganlar/epicgift.app/assets/play-hub/home-card-upgrade.webp` | True | True |
| `playhub` | 1280x800 | `/assets/playhub/v/mines.mp4` | `/assets/imported/yuklanganlar/epicgift.app/assets/play-hub/home-card-mines.webp` | True | True |
| `playhub` | 1280x800 | `/assets/playhub/v/spins.mp4` | `/assets/playhub/v/spins.jpg` | True | True |
| `playhub` | 1280x800 | `/assets/playhub/v/plinko.mp4` | `/assets/imported/yuklanganlar/epicgift.app/assets/play-hub/home-card-plinko.webp` | True | True |
| `playhub` | 1280x800 | `/assets/playhub/v/dice.mp4` | `/assets/playhub/v/dice.jpg` | True | True |
| `playhub` | 1280x800 | `/assets/playhub/v/crafts.mp4` | `/assets/playhub/v/crafts.jpg` | True | True |
| `playhub` | 1280x800 | `/assets/playhub/v/race.mp4` | `/assets/playhub/v/race.jpg` | True | True |
| `playhub` | 1920x1080 | `/assets/playhub/v/upgrade.mp4` | `/assets/imported/yuklanganlar/epicgift.app/assets/play-hub/home-card-upgrade.webp` | True | True |
| `playhub` | 1920x1080 | `/assets/playhub/v/mines.mp4` | `/assets/imported/yuklanganlar/epicgift.app/assets/play-hub/home-card-mines.webp` | True | True |
| `playhub` | 1920x1080 | `/assets/playhub/v/spins.mp4` | `/assets/playhub/v/spins.jpg` | True | True |
| `playhub` | 1920x1080 | `/assets/playhub/v/plinko.mp4` | `/assets/imported/yuklanganlar/epicgift.app/assets/play-hub/home-card-plinko.webp` | True | True |
| `playhub` | 1920x1080 | `/assets/playhub/v/dice.mp4` | `/assets/playhub/v/dice.jpg` | True | True |
| `playhub` | 1920x1080 | `/assets/playhub/v/crafts.mp4` | `/assets/playhub/v/crafts.jpg` | True | True |
| `playhub` | 1920x1080 | `/assets/playhub/v/race.mp4` | `/assets/playhub/v/race.jpg` | True | True |
| `playhub` | 360x800 | `/assets/playhub/v/upgrade.mp4` | `/assets/imported/yuklanganlar/epicgift.app/assets/play-hub/home-card-upgrade.webp` | True | True |
| `playhub` | 360x800 | `/assets/playhub/v/mines.mp4` | `/assets/imported/yuklanganlar/epicgift.app/assets/play-hub/home-card-mines.webp` | True | True |
| `playhub` | 360x800 | `/assets/playhub/v/spins.mp4` | `/assets/playhub/v/spins.jpg` | True | True |
| `playhub` | 360x800 | `/assets/playhub/v/plinko.mp4` | `/assets/imported/yuklanganlar/epicgift.app/assets/play-hub/home-card-plinko.webp` | True | True |
| `playhub` | 360x800 | `/assets/playhub/v/dice.mp4` | `/assets/playhub/v/dice.jpg` | True | True |
| `playhub` | 360x800 | `/assets/playhub/v/crafts.mp4` | `/assets/playhub/v/crafts.jpg` | True | True |
| `playhub` | 360x800 | `/assets/playhub/v/race.mp4` | `/assets/playhub/v/race.jpg` | True | True |
| `playhub` | 390x844 | `/assets/playhub/v/upgrade.mp4` | `/assets/imported/yuklanganlar/epicgift.app/assets/play-hub/home-card-upgrade.webp` | True | True |
| `playhub` | 390x844 | `/assets/playhub/v/mines.mp4` | `/assets/imported/yuklanganlar/epicgift.app/assets/play-hub/home-card-mines.webp` | True | True |
| `playhub` | 390x844 | `/assets/playhub/v/spins.mp4` | `/assets/playhub/v/spins.jpg` | True | True |
| `playhub` | 390x844 | `/assets/playhub/v/plinko.mp4` | `/assets/imported/yuklanganlar/epicgift.app/assets/play-hub/home-card-plinko.webp` | True | True |
| `playhub` | 390x844 | `/assets/playhub/v/dice.mp4` | `/assets/playhub/v/dice.jpg` | True | True |
| `playhub` | 390x844 | `/assets/playhub/v/crafts.mp4` | `/assets/playhub/v/crafts.jpg` | True | True |
| `playhub` | 390x844 | `/assets/playhub/v/race.mp4` | `/assets/playhub/v/race.jpg` | True | True |
| `playhub` | 412x915 | `/assets/playhub/v/upgrade.mp4` | `/assets/imported/yuklanganlar/epicgift.app/assets/play-hub/home-card-upgrade.webp` | True | True |
| `playhub` | 412x915 | `/assets/playhub/v/mines.mp4` | `/assets/imported/yuklanganlar/epicgift.app/assets/play-hub/home-card-mines.webp` | True | True |
| `playhub` | 412x915 | `/assets/playhub/v/spins.mp4` | `/assets/playhub/v/spins.jpg` | True | True |
| `playhub` | 412x915 | `/assets/playhub/v/plinko.mp4` | `/assets/imported/yuklanganlar/epicgift.app/assets/play-hub/home-card-plinko.webp` | True | True |
| `playhub` | 412x915 | `/assets/playhub/v/dice.mp4` | `/assets/playhub/v/dice.jpg` | True | True |
| `playhub` | 412x915 | `/assets/playhub/v/crafts.mp4` | `/assets/playhub/v/crafts.jpg` | True | True |
| `playhub` | 412x915 | `/assets/playhub/v/race.mp4` | `/assets/playhub/v/race.jpg` | True | True |
| `playhub` | 768x1024 | `/assets/playhub/v/upgrade.mp4` | `/assets/imported/yuklanganlar/epicgift.app/assets/play-hub/home-card-upgrade.webp` | True | True |
| `playhub` | 768x1024 | `/assets/playhub/v/mines.mp4` | `/assets/imported/yuklanganlar/epicgift.app/assets/play-hub/home-card-mines.webp` | True | True |
| `playhub` | 768x1024 | `/assets/playhub/v/spins.mp4` | `/assets/playhub/v/spins.jpg` | True | True |
| `playhub` | 768x1024 | `/assets/playhub/v/plinko.mp4` | `/assets/imported/yuklanganlar/epicgift.app/assets/play-hub/home-card-plinko.webp` | True | True |
| `playhub` | 768x1024 | `/assets/playhub/v/dice.mp4` | `/assets/playhub/v/dice.jpg` | True | True |
| `playhub` | 768x1024 | `/assets/playhub/v/crafts.mp4` | `/assets/playhub/v/crafts.jpg` | True | True |
| `playhub` | 768x1024 | `/assets/playhub/v/race.mp4` | `/assets/playhub/v/race.jpg` | True | True |

| Screen | Local video | Ready | Duration | Advanced | Decode error |
|---|---|---:|---:|---:|---:|
| `home` | `/assets/home/v/ban_rocket.mp4` | True | 18.033333 | True | none |
| `home` | `/assets/home/v/ban_pvp.mp4` | True | 10.4 | True | none |
| `home` | `/assets/home/v/ban_playhub.mp4` | True | 5.2 | True | none |
| `playhub` | `/assets/playhub/v/upgrade.mp4` | True | 6 | True | none |
| `playhub` | `/assets/playhub/v/mines.mp4` | True | 6 | True | none |
| `playhub` | `/assets/playhub/v/spins.mp4` | True | 6 | True | none |
| `playhub` | `/assets/playhub/v/plinko.mp4` | True | 6 | True | none |
| `playhub` | `/assets/playhub/v/dice.mp4` | True | 4.8 | True | none |
| `playhub` | `/assets/playhub/v/crafts.mp4` | True | 4.8 | True | none |
| `playhub` | `/assets/playhub/v/race.mp4` | True | 6 | True | none |

### Isolated asset rendering checks

| Screen | Viewport | Asset state | Result | Screenshot |
|---|---|---|---|---|
| `spins` | 360x800 | Spins multiplier crystal (local mock) | PASS | `visual-results/continuation-spins/mock-states/spins-crystal-360x800.png` |
| `spins` | 390x844 | Spins multiplier crystal (local mock) | PASS | `visual-results/continuation-spins/mock-states/spins-crystal-390x844.png` |
| `spins` | 412x915 | Spins multiplier crystal (local mock) | PASS | `visual-results/continuation-spins/mock-states/spins-crystal-412x915.png` |
| `spins` | 768x1024 | Spins multiplier crystal (local mock) | PASS | `visual-results/continuation-spins/mock-states/spins-crystal-768x1024.png` |
| `spins` | 1280x800 | Spins multiplier crystal (local mock) | PASS | `visual-results/continuation-spins/mock-states/spins-crystal-1280x800.png` |
| `spins` | 1920x1080 | Spins multiplier crystal (local mock) | PASS | `visual-results/continuation-spins/mock-states/spins-crystal-1920x1080.png` |

### Lottie/TGS animation validation

| Source | FPS | Frames | Duration (s) | SVG rendered | Advanced | Looped | Result |
|---|---:|---:|---:|---:|---:|---:|---|
| `/assets/imported/yuklanganlar/epicgift.app/assets/animation/pvp/UFC.tgs` | 60 | 180 | 3.00 | True | True | True | PASS |

### Local-only result/error state checks

| Screen | State | Viewport | Result | Pixel comparison | Screenshot |
|---|---|---|---|---|---|
| `race` | Race finish animation | 390x844 | PASS | Not compared: no matching state reference supplied. | `visual-results/continuation-focused-final/mock-states/race-finish-animation-390x844.png` |
| `race` | Race result win | 390x844 | PASS | Not compared: no matching state reference supplied. | `visual-results/continuation-focused-final/mock-states/race-result-win-390x844.png` |
| `race` | Race result loss | 390x844 | PASS | Not compared: no matching state reference supplied. | `visual-results/continuation-focused-final/mock-states/race-result-loss-390x844.png` |
| `race` | Race insufficient balance | 390x844 | PASS | Not compared: no matching state reference supplied. | `visual-results/continuation-focused-final/mock-states/race-insufficient-balance-390x844.png` |
| `spins` | Spins multiplier win presentation | 390x844 | PASS | Not compared: no matching state reference supplied. | `visual-results/continuation-focused-final/mock-states/spins-multiplier-win-presentation-390x844.png` |
| `spins` | Spins bonus result modal | 390x844 | PASS | Not compared: no matching state reference supplied. | `visual-results/continuation-focused-final/mock-states/spins-bonus-result-modal-390x844.png` |

### Telegram WebApp adapter checks

| Environment stub | Result | Tested behaviors |
|---|---|---|
| mobile Telegram stub | PASS | `ready, expand, setHeaderColor:#2a2a2d, setBackgroundColor:#1e1e20, disableVerticalSwipes, BackButton.onClick, BackButton.show, BackButton.hide` |
| desktop Telegram stub | PASS | `ready, expand, setHeaderColor:#2a2a2d, setBackgroundColor:#1e1e20, disableVerticalSwipes, BackButton.onClick, onEvent:fullscreenFailed, ready, expand, requestFullscreen` |

The stubs supply Telegram theme parameters and verify `ready`, `expand`, header/background setters, BackButton show/hide/callback behavior, and desktop fullscreen requests. The current app hardcodes header/background colors and does not consume `themeParams`, register viewport-change handlers, or use MainButton. CSS safe-area padding uses browser `env(safe-area-inset-*)`; Telegram runtime safe-area change handling remains unverified.

## Asset inventory and integration

The recursive source inventory contains 170 files (136 visual assets). Import status: 34 excluded, 101 integrated-and-present, 35 reused-identical-existing-asset. Previously connected source rows at the starting commit: 54; newly connected during this continuation: 0; currently 54 visual-source rows are linked to active RIKI UI and 82 remain unconnected. Excluded files: 34. Screenshots and Pixelmatch diffs are generated under ignored `visual-results/`.
Connected application use is identified from active HTML/CSS/JavaScript references and the per-file manifest. The source crystal1 symbol now renders in the Spins multiplier tokens. The TGS 'Fist Bump' animation remains unconnected: the available authorized PvP winner reference does not show that animation, so its placement cannot be matched without inventing a visual.
Exact per-file connection/exclusion reasons are listed in `reference_files/yuklanganlar_manifest.json` and `reference_files/YUKLANGANLAR_INTEGRATION.md`.

### Connected reference assets

- `epicgift.app/assets/images/18.png` → `assets/imported/yuklanganlar/epicgift.app/assets/images/18.png`
- `epicgift.app/assets/images/arm.png` → `assets/imported/yuklanganlar/epicgift.app/assets/images/arm.png`
- `epicgift.app/assets/images/black_v2.png` → `assets/imported/yuklanganlar/epicgift.app/assets/images/black_v2.png`
- `epicgift.app/assets/images/cap_v2.png` → `assets/imported/yuklanganlar/epicgift.app/assets/images/cap_v2.png`
- `epicgift.app/assets/images/elite.png` → `assets/imported/yuklanganlar/epicgift.app/assets/images/elite.png`
- `epicgift.app/assets/images/farm2.png` → `assets/imported/yuklanganlar/epicgift.app/assets/images/farm2.png`
- `epicgift.app/assets/images/free2.png` → `assets/imported/yuklanganlar/epicgift.app/assets/images/free2.png`
- `epicgift.app/assets/images/free24.png` → `assets/imported/yuklanganlar/epicgift.app/assets/images/free24.png`
- `epicgift.app/assets/images/gem_v2.png` → `assets/imported/yuklanganlar/epicgift.app/assets/images/gem_v2.png`
- `epicgift.app/assets/images/heart.png` → `assets/imported/yuklanganlar/epicgift.app/assets/images/heart.png`
- `epicgift.app/assets/images/heaven.png` → `assets/imported/yuklanganlar/epicgift.app/assets/images/heaven.png`
- `epicgift.app/assets/images/hell.png` → `assets/imported/yuklanganlar/epicgift.app/assets/images/hell.png`
- `epicgift.app/assets/images/kitty_v2.png` → `assets/imported/yuklanganlar/epicgift.app/assets/images/kitty_v2.png`
- `epicgift.app/assets/images/money.png` → `assets/imported/yuklanganlar/epicgift.app/assets/images/money.png`
- `epicgift.app/assets/images/movie.png` → `assets/imported/yuklanganlar/epicgift.app/assets/images/movie.png`
- `epicgift.app/assets/images/onyx_black_v3.png` → `assets/imported/yuklanganlar/epicgift.app/assets/images/onyx_black_v3.png`
- `epicgift.app/assets/images/oscar_v2.png` → `assets/imported/yuklanganlar/epicgift.app/assets/images/oscar_v2.png`
- `epicgift.app/assets/images/parfume_v2.png` → `assets/imported/yuklanganlar/epicgift.app/assets/images/parfume_v2.png`
- `epicgift.app/assets/images/peach_v2.png` → `assets/imported/yuklanganlar/epicgift.app/assets/images/peach_v2.png`
- `epicgift.app/assets/images/pepe_v2.png` → `assets/imported/yuklanganlar/epicgift.app/assets/images/pepe_v2.png`
- `epicgift.app/assets/images/rings.png` → `assets/imported/yuklanganlar/epicgift.app/assets/images/rings.png`
- `epicgift.app/assets/images/space.png` → `assets/imported/yuklanganlar/epicgift.app/assets/images/space.png`
- `epicgift.app/assets/images/spins/symbols/crystal1.png` → `assets/imported/yuklanganlar/epicgift.app/assets/images/spins/symbols/crystal1.png`
- `epicgift.app/assets/images/telegram.png` → `assets/imported/yuklanganlar/epicgift.app/assets/images/telegram.png`
- `epicgift.app/assets/images/vip/bronze.png` → `assets/imported/yuklanganlar/epicgift.app/assets/images/vip/bronze.png`
- `epicgift.app/assets/images/vip/diamond.png` → `assets/imported/yuklanganlar/epicgift.app/assets/images/vip/diamond.png`
- `epicgift.app/assets/images/vip/gold.png` → `assets/imported/yuklanganlar/epicgift.app/assets/images/vip/gold.png`
- `epicgift.app/assets/images/vip/iron.png` → `assets/imported/yuklanganlar/epicgift.app/assets/images/vip/iron.png`
- `epicgift.app/assets/images/vip/obsidian.png` → `assets/imported/yuklanganlar/epicgift.app/assets/images/vip/obsidian.png`
- `epicgift.app/assets/images/vip/platinum.png` → `assets/epic2/vip_platinum.png`
- `epicgift.app/assets/images/vip/silver.png` → `assets/imported/yuklanganlar/epicgift.app/assets/images/vip/silver.png`
- `epicgift.app/assets/images/winter2027.png` → `assets/imported/yuklanganlar/epicgift.app/assets/images/winter2027.png`
- `epicgift.app/assets/play-hub/home-card-mines.webp` → `assets/imported/yuklanganlar/epicgift.app/assets/play-hub/home-card-mines.webp`
- `epicgift.app/assets/play-hub/home-card-mines~55167423.webp` → `assets/imported/yuklanganlar/epicgift.app/assets/play-hub/home-card-mines.webp`
- `epicgift.app/assets/play-hub/home-card-plinko.webp` → `assets/imported/yuklanganlar/epicgift.app/assets/play-hub/home-card-plinko.webp`
- `epicgift.app/assets/play-hub/home-card-plinko~d534a415.webp` → `assets/imported/yuklanganlar/epicgift.app/assets/play-hub/home-card-plinko.webp`
- `epicgift.app/assets/play-hub/home-card-upgrade.webp` → `assets/imported/yuklanganlar/epicgift.app/assets/play-hub/home-card-upgrade.webp`
- `epicgift.app/assets/play-hub/home-card-upgrade~e000892f.webp` → `assets/imported/yuklanganlar/epicgift.app/assets/play-hub/home-card-upgrade.webp`
- `epicgift.app/assets/race/candy-night.svg` → `assets/imported/yuklanganlar/epicgift.app/assets/race/candy-night.svg`
- `epicgift.app/assets/race/coast.svg` → `assets/imported/yuklanganlar/epicgift.app/assets/race/coast.svg`
- `epicgift.app/assets/race/day-city.svg` → `assets/imported/yuklanganlar/epicgift.app/assets/race/day-city.svg`
- `epicgift.app/assets/race/desert.svg` → `assets/imported/yuklanganlar/epicgift.app/assets/race/desert.svg`
- `epicgift.app/assets/race/forest.svg` → `assets/imported/yuklanganlar/epicgift.app/assets/race/forest.svg`
- `epicgift.app/assets/race/gram.svg` → `assets/imported/yuklanganlar/epicgift.app/assets/race/gram.svg`
- `epicgift.app/assets/race/how-to/pepe.png` → `assets/imported/yuklanganlar/epicgift.app/assets/race/how-to/pepe.png`
- `epicgift.app/assets/race/mountains.svg` → `assets/imported/yuklanganlar/epicgift.app/assets/race/mountains.svg`
- `epicgift.app/assets/race/racers/jollychimp.webp` → `assets/imported/yuklanganlar/epicgift.app/assets/race/racers/jollychimp.webp`
- `epicgift.app/assets/race/racers/plushpepe.webp` → `assets/imported/yuklanganlar/epicgift.app/assets/race/racers/plushpepe.webp`
- `epicgift.app/assets/race/racers/resistancedog.webp` → `assets/imported/yuklanganlar/epicgift.app/assets/race/racers/resistancedog.webp`
- `epicgift.app/assets/race/sakura.svg` → `assets/imported/yuklanganlar/epicgift.app/assets/race/sakura.svg`
- `epicgift.app/assets/race/shanghai.svg` → `assets/imported/yuklanganlar/epicgift.app/assets/race/shanghai.svg`
- `epicgift.app/assets/race/skyline.svg` → `assets/imported/yuklanganlar/epicgift.app/assets/race/skyline.svg`
- `epicgift.app/assets/race/space.svg` → `assets/imported/yuklanganlar/epicgift.app/assets/race/space.svg`
- `epicgift.app/assets/race/tokyo.svg` → `assets/imported/yuklanganlar/epicgift.app/assets/race/tokyo.svg`

### Unconnected visual assets

- `epicgift.app/assets/2d82b92e720462f8dd3b-Bh4Fahcw.svg` — Filename is a content hash with no screen/component identity; no matching SVG placement appears in the supplied references.
- `epicgift.app/assets/animation/pvp/UFC.tgs` — The self-contained 512x512, 60 FPS, 3-second 'Fist Bump' animation is tagged for PvP, but the supplied winner reference contains no fist-bump element or matching animation placement.
- `epicgift.app/assets/avatars/bots/ember.webp` — Captured PvP bot avatar belongs to the source account/content set; RIKI keeps its existing app-owned bot/avatar treatment.
- `epicgift.app/assets/avatars/bots/ice.webp` — Captured PvP bot avatar belongs to the source account/content set; RIKI keeps its existing app-owned bot/avatar treatment.
- `epicgift.app/assets/avatars/bots/pvp.webp` — Captured PvP bot avatar belongs to the source account/content set; RIKI keeps its existing app-owned bot/avatar treatment.
- `epicgift.app/assets/images/gram_symbol.svg` — This captured Gram symbol differs from RIKI's active currency icon; the existing RIKI currency mark is preserved.
- `epicgift.app/assets/images/logo_clean_bg.svg` — Epic Gift logo artwork is not substituted for RIKI branding.
- `epicgift.app/assets/images/magic_v2.png` — Gift/mascot artwork has no verified matching RIKI catalog item or screen slot in the supplied references; no item identity is guessed.
- `epicgift.app/assets/images/pepe_model.png` — Gift/mascot artwork has no verified matching RIKI catalog item or screen slot in the supplied references; no item identity is guessed.
- `epicgift.app/assets/images/snoop.png` — Gift/mascot artwork has no verified matching RIKI catalog item or screen slot in the supplied references; no item identity is guessed.
- `epicgift.app/assets/images/telegram_star.svg` — Telegram Stars payment icon is not mapped to GRAM or a RIKI payment control; currency semantics are kept separate.
- `epicgift.app/assets/images/vip.png` — Single source VIP mascot is not a tier badge; the Profile uses the seven tier-specific badges instead.
- `epicgift.app/assets/mines/bomb.png` — Source TNT-device illustration is not the mine artwork shown in the supplied RIKI Mines states.
- `epicgift.app/assets/mines/chevron-down.svg` — The source select-chevron is not required by RIKI's existing mine-count control, which uses its app-owned icon.
- `epicgift.app/assets/mines/gem.png` — Source Mines effect artwork does not match the measured RIKI tile state; the existing Mines gem/reveal assets remain in use.
- `epicgift.app/assets/mines/gift-tile-1.svg` — Source gift-tile variant has no matching tile in the supplied Mines references; RIKI's existing Mines cell assets are retained.
- `epicgift.app/assets/mines/gift-tile-2.svg` — Source gift-tile variant has no matching tile in the supplied Mines references; RIKI's existing Mines cell assets are retained.
- `epicgift.app/assets/mines/gift-tile-3.svg` — Source gift-tile variant has no matching tile in the supplied Mines references; RIKI's existing Mines cell assets are retained.
- `epicgift.app/assets/placeholders/grambalance01.png` — Captured balance placeholder depicts a fixed balance value; RIKI does not replace live balance content with it.
- `epicgift.app/assets/placeholders/grambalance02.png` — Captured balance placeholder depicts a fixed balance value; RIKI does not replace live balance content with it.
- `epicgift.app/assets/placeholders/grambalance20.png` — Captured balance placeholder depicts a fixed balance value; RIKI does not replace live balance content with it.
- `epicgift.app/assets/placeholders/jollychimp.png` — Captured runner/outcome placeholder is server-state artwork; it is not used without the corresponding authoritative result.
- `epicgift.app/assets/placeholders/nothing.png` — Decorative 'nothing' outcome icon is not shown in an authorized RIKI empty-state reference.
- `epicgift.app/assets/placeholders/plushpepe.png` — Captured runner/outcome placeholder is server-state artwork; it is not used without the corresponding authoritative result.
- `epicgift.app/assets/placeholders/resistancedog.png` — Captured runner/outcome placeholder is server-state artwork; it is not used without the corresponding authoritative result.
- `epicgift.app/assets/play-hub/crafts-decor.svg` — Source decorative SVG is not present in the RIKI Crafts reference composition; its game controls and assets remain app-owned.
- `epicgift.app/assets/play-hub/crafts-decor~ecfdd415.svg` — Source decorative SVG is not present in the RIKI Crafts reference composition; its game controls and assets remain app-owned.
- `epicgift.app/assets/play-hub/dice-arm.webp` — Dice prize illustration is source game content, not a RIKI catalog item; no matching prize is hard-coded.
- `epicgift.app/assets/play-hub/dice-brick.webp` — Dice prize illustration is source game content, not a RIKI catalog item; no matching prize is hard-coded.
- `epicgift.app/assets/play-hub/dice-calendar.webp` — Dice prize illustration is source game content, not a RIKI catalog item; no matching prize is hard-coded.
- `epicgift.app/assets/play-hub/dice-peach.webp` — Dice prize illustration is source game content, not a RIKI catalog item; no matching prize is hard-coded.
- `epicgift.app/assets/play-hub/dice-pepe.webp` — Dice prize illustration is source game content, not a RIKI catalog item; no matching prize is hard-coded.
- `epicgift.app/assets/play-hub/home-hub-bg.webp` — Captured Play Hub background belongs to a different source card composition than RIKI's current video-backed layout.
- `epicgift.app/assets/play-hub/hub-crafts-board.webp` — Still gameplay-board art duplicates a source promotional/game view; RIKI's active screen uses its measured board and video.
- `epicgift.app/assets/play-hub/hub-crafts-board~082b58aa.webp` — Still gameplay-board art duplicates a source promotional/game view; RIKI's active screen uses its measured board and video.
- `epicgift.app/assets/play-hub/hub-crafts-cap.webp` — Still gameplay-board art duplicates a source promotional/game view; RIKI's active screen uses its measured board and video.
- `epicgift.app/assets/play-hub/hub-crafts-diamonds.webp` — Still gameplay-board art duplicates a source promotional/game view; RIKI's active screen uses its measured board and video.
- `epicgift.app/assets/play-hub/hub-crafts-frog.webp` — Still gameplay-board art duplicates a source promotional/game view; RIKI's active screen uses its measured board and video.
- `epicgift.app/assets/play-hub/hub-crafts-ringbox.webp` — Still gameplay-board art duplicates a source promotional/game view; RIKI's active screen uses its measured board and video.
- `epicgift.app/assets/play-hub/hub-dice-board.webp` — Still gameplay-board art duplicates a source promotional/game view; RIKI's active screen uses its measured board and video.
- `epicgift.app/assets/play-hub/hub-dice-board~8f80c096.webp` — Still gameplay-board art duplicates a source promotional/game view; RIKI's active screen uses its measured board and video.
- `epicgift.app/assets/play-hub/hub-mines-board.webp` — Still gameplay-board art duplicates a source promotional/game view; RIKI's active screen uses its measured board and video.
- `epicgift.app/assets/play-hub/hub-mines-board~a629411b.webp` — Still gameplay-board art duplicates a source promotional/game view; RIKI's active screen uses its measured board and video.
- `epicgift.app/assets/play-hub/hub-mines-gem.webp` — Still gameplay-board art duplicates a source promotional/game view; RIKI's active screen uses its measured board and video.
- `epicgift.app/assets/play-hub/hub-mines-tnt.webp` — Still gameplay-board art duplicates a source promotional/game view; RIKI's active screen uses its measured board and video.
- `epicgift.app/assets/play-hub/hub-plinko-board.webp` — Still gameplay-board art duplicates a source promotional/game view; RIKI's active screen uses its measured board and video.
- `epicgift.app/assets/play-hub/hub-plinko-board~dcdedbb7.webp` — Still gameplay-board art duplicates a source promotional/game view; RIKI's active screen uses its measured board and video.
- `epicgift.app/assets/play-hub/hub-race-board.webp` — Still gameplay-board art duplicates a source promotional/game view; RIKI's active screen uses its measured board and video.
- `epicgift.app/assets/play-hub/hub-spins-chimp.webp` — Still gameplay-board art duplicates a source promotional/game view; RIKI's active screen uses its measured board and video.
- `epicgift.app/assets/play-hub/hub-spins-heart.webp` — Still gameplay-board art duplicates a source promotional/game view; RIKI's active screen uses its measured board and video.
- `epicgift.app/assets/play-hub/hub-spins-lolli.webp` — Still gameplay-board art duplicates a source promotional/game view; RIKI's active screen uses its measured board and video.
- `epicgift.app/assets/play-hub/hub-spins-pepe.webp` — Still gameplay-board art duplicates a source promotional/game view; RIKI's active screen uses its measured board and video.
- `epicgift.app/assets/play-hub/hub-spins-rocket.webp` — Still gameplay-board art duplicates a source promotional/game view; RIKI's active screen uses its measured board and video.
- `epicgift.app/assets/play-hub/upgrade-bg.webp` — Upgrade promo/item art has no equivalent static slot in the active RIKI Upgrade screen; the live gift catalog remains dynamic.
- `epicgift.app/assets/play-hub/upgrade-decor.svg` — Upgrade promo/item art has no equivalent static slot in the active RIKI Upgrade screen; the live gift catalog remains dynamic.
- `epicgift.app/assets/play-hub/upgrade-decor~6ed1b27f.svg` — Upgrade promo/item art has no equivalent static slot in the active RIKI Upgrade screen; the live gift catalog remains dynamic.
- `epicgift.app/assets/play-hub/upgrade-heart.webp` — Upgrade promo/item art has no equivalent static slot in the active RIKI Upgrade screen; the live gift catalog remains dynamic.
- `epicgift.app/assets/play-hub/upgrade-helmet.webp` — Upgrade promo/item art has no equivalent static slot in the active RIKI Upgrade screen; the live gift catalog remains dynamic.
- `epicgift.app/assets/play-hub/upgrade-ringbox.webp` — Upgrade promo/item art has no equivalent static slot in the active RIKI Upgrade screen; the live gift catalog remains dynamic.
- `epicgift.app/assets/pvp/home-pvp-ava-f0.webp` — Captured player avatar is account/server content, not a reusable RIKI screen asset; runtime player avatars remain data-driven.
- `epicgift.app/assets/pvp/home-pvp-ava-f1.webp` — Captured player avatar is account/server content, not a reusable RIKI screen asset; runtime player avatars remain data-driven.
- `epicgift.app/assets/pvp/home-pvp-ava-f2.webp` — Captured player avatar is account/server content, not a reusable RIKI screen asset; runtime player avatars remain data-driven.
- `epicgift.app/assets/pvp/home-pvp-ava-f3.webp` — Captured player avatar is account/server content, not a reusable RIKI screen asset; runtime player avatars remain data-driven.
- `epicgift.app/assets/pvp/home-pvp-ava-i0.webp` — Captured player avatar is account/server content, not a reusable RIKI screen asset; runtime player avatars remain data-driven.
- `epicgift.app/assets/pvp/home-pvp-ava-i1.webp` — Captured player avatar is account/server content, not a reusable RIKI screen asset; runtime player avatars remain data-driven.
- `epicgift.app/assets/pvp/home-pvp-ava-i2.webp` — Captured player avatar is account/server content, not a reusable RIKI screen asset; runtime player avatars remain data-driven.
- `epicgift.app/assets/pvp/home-pvp-ava-i3.webp` — Captured player avatar is account/server content, not a reusable RIKI screen asset; runtime player avatars remain data-driven.
- `epicgift.app/assets/pvp/home-pvp-ava-l.webp` — Captured player avatar is account/server content, not a reusable RIKI screen asset; runtime player avatars remain data-driven.
- `epicgift.app/assets/pvp/home-pvp-ava-r.webp` — Captured player avatar is account/server content, not a reusable RIKI screen asset; runtime player avatars remain data-driven.
- `epicgift.app/assets/pvp/home-pvp-bg.webp` — PvP background is not the measured empty-hub/card background; the existing RIKI card art matches the reference.
- `epicgift.app/assets/pvp/home-pvp-bokeh.webp` — PvP glow/burst artwork is outcome or animation-specific and is not visible in the authorized empty-state reference.
- `epicgift.app/assets/pvp/home-pvp-bolt.webp` — PvP lightning decoration has no matching placement in the authorized empty lobby or winner screenshot.
- `epicgift.app/assets/pvp/home-pvp-burst.webp` — PvP glow/burst artwork is outcome or animation-specific and is not visible in the authorized empty-state reference.
- `epicgift.app/assets/pvp/home-pvp-champion.webp` — Captured champion portrait depicts a specific winner/person; RIKI does not hard-code it into winner or rewards states.
- `epicgift.app/assets/pvp/home-pvp-chip-big.webp` — PvP chip artwork is tied to populated wager/result states; the empty lobby reference contains no chips.
- `epicgift.app/assets/pvp/home-pvp-chip-l.webp` — PvP chip artwork is tied to populated wager/result states; the empty lobby reference contains no chips.
- `epicgift.app/assets/pvp/home-pvp-chip-r.webp` — PvP chip artwork is tied to populated wager/result states; the empty lobby reference contains no chips.
- `epicgift.app/assets/pvp/home-pvp-halo.webp` — PvP glow/burst artwork is outcome or animation-specific and is not visible in the authorized empty-state reference.
- `epicgift.app/assets/pvp/home-pvp-solo.webp` — Mode badge art has no corresponding mode-selection control in the current RIKI PvP Hub.
- `epicgift.app/assets/pvp/home-pvp-team.webp` — Mode badge art has no corresponding mode-selection control in the current RIKI PvP Hub.
- `epicgift.app/assets/pvp/home-pvp-vs.webp` — Mode badge art has no corresponding mode-selection control in the current RIKI PvP Hub.
- `epicgift.app/assets/rocket-banner/rocket.png` — Rocket banner mascot is a static promotional image; the active Rocket screen uses its animated model and measured waiting state.

### Excluded files

- `api.epicgift.app/config.txt` — Captured production API/config data is not frontend source and may contain private account, wallet, or server data.
- `api.epicgift.app/giftbox/available.json` — Captured production API/config data is not frontend source and may contain private account, wallet, or server data.
- `api.epicgift.app/health.json` — Captured production API/config data is not frontend source and may contain private account, wallet, or server data.
- `api.epicgift.app/ton/proof-payload.json` — Captured production API/config data is not frontend source and may contain private account, wallet, or server data.
- `api.epicgift.app/user.json` — Captured production API/config data is not frontend source and may contain private account, wallet, or server data.
- `epicgift.app/_rendered_dom.html` — Production rendered-DOM snapshot includes third-party scripts and potentially user/session state.
- `epicgift.app/api/gift/top-live-unboxed.json` — Captured production API response; data is mutable/account-specific and must not be committed.
- `epicgift.app/api/health.json` — Captured production API response; data is mutable/account-specific and must not be committed.
- `epicgift.app/api/task-v2/feed-status.json` — Captured production API response; data is mutable/account-specific and must not be committed.
- `epicgift.app/api/user/info.json` — Captured production API response; data is mutable/account-specific and must not be committed.
- `epicgift.app/assets/confetti.module-BVAT6wYb.js` — Opaque production bundle/debug/runtime code is not executed or wired into RIKI; existing vanilla frontend and financial safeguards remain authoritative.
- `epicgift.app/assets/eruda-DicBS9K9.js` — Opaque production bundle/debug/runtime code is not executed or wired into RIKI; existing vanilla frontend and financial safeguards remain authoritative.
- `epicgift.app/assets/index-DgOJ-6kF.js` — Opaque production bundle/debug/runtime code is not executed or wired into RIKI; existing vanilla frontend and financial safeguards remain authoritative.
- `epicgift.app/assets/lottie-DOyqLiUt.js` — Opaque production bundle/debug/runtime code is not executed or wired into RIKI; existing vanilla frontend and financial safeguards remain authoritative.
- `epicgift.app/assets/main-B2YQLeP9.js` — Opaque production bundle/debug/runtime code is not executed or wired into RIKI; existing vanilla frontend and financial safeguards remain authoritative.
- `epicgift.app/assets/main-B2YQLeP9~8dae1ceb.js` — Opaque production bundle/debug/runtime code is not executed or wired into RIKI; existing vanilla frontend and financial safeguards remain authoritative.
- `epicgift.app/assets/main-BGMrFd4c.css` — Bundled production stylesheet is coupled to the excluded runtime and external asset/font assumptions; not applied wholesale.
- `epicgift.app/index.html` — Production shell includes third-party analytics/beacon credentials and remote runtime wiring.
- `epicgift.app/tonconnect-manifest.json` — Production wallet manifest points to an external application/domain; do not replace RIKI wallet configuration.
- `epicgift.app/vendor/dotlottie/chunk-HDDX7F4A.mjs` — Bundled third-party dotLottie runtime is not imported; runtime license/compatibility and its dependency closure are not part of RIKI.
- `epicgift.app/vendor/dotlottie/chunk-ODPU3M3Z.mjs` — Bundled third-party dotLottie runtime is not imported; runtime license/compatibility and its dependency closure are not part of RIKI.
- `epicgift.app/vendor/dotlottie/chunk-TRZ6EGBZ.mjs` — Bundled third-party dotLottie runtime is not imported; runtime license/compatibility and its dependency closure are not part of RIKI.
- `epicgift.app/vendor/dotlottie/chunk-ZWH2ESXT.mjs` — Bundled third-party dotLottie runtime is not imported; runtime license/compatibility and its dependency closure are not part of RIKI.
- `epicgift.app/vendor/dotlottie/dotlottie-audio-75C54RUV.mjs` — Bundled third-party dotLottie runtime is not imported; runtime license/compatibility and its dependency closure are not part of RIKI.
- `epicgift.app/vendor/dotlottie/dotlottie-player.mjs` — Bundled third-party dotLottie runtime is not imported; runtime license/compatibility and its dependency closure are not part of RIKI.
- `epicgift.app/vendor/dotlottie/dotlottie-state-machine-manager-2E7RUGJG-NTQ25VSR.mjs` — Bundled third-party dotLottie runtime is not imported; runtime license/compatibility and its dependency closure are not part of RIKI.
- `epicgift.app/vendor/dotlottie/lottie_canvas-CDSUBMCL-MZNYH5VV.mjs` — Bundled third-party dotLottie runtime is not imported; runtime license/compatibility and its dependency closure are not part of RIKI.
- `epicgift.app/vendor/dotlottie/lottie_html-X3TYKVQI-L6774NQS.mjs` — Bundled third-party dotLottie runtime is not imported; runtime license/compatibility and its dependency closure are not part of RIKI.
- `epicgift.app/vendor/dotlottie/lottie_light-KMJEUZFY-TNG7ODX7.mjs` — Bundled third-party dotLottie runtime is not imported; runtime license/compatibility and its dependency closure are not part of RIKI.
- `epicgift.app/vendor/dotlottie/lottie_light_canvas-B5UTTNXA-PRI6IBWW.mjs` — Bundled third-party dotLottie runtime is not imported; runtime license/compatibility and its dependency closure are not part of RIKI.
- `epicgift.app/vendor/dotlottie/lottie_light_html-SLCECTRT-SYWXEBDN.mjs` — Bundled third-party dotLottie runtime is not imported; runtime license/compatibility and its dependency closure are not part of RIKI.
- `epicgift.app/vendor/dotlottie/lottie_svg-MJGYILXD-NRTSROOT.mjs` — Bundled third-party dotLottie runtime is not imported; runtime license/compatibility and its dependency closure are not part of RIKI.
- `epicgift.app/vendor/dotlottie/lottie_worker-Q23FJ6ZR-YP5OKMTN.mjs` — Bundled third-party dotLottie runtime is not imported; runtime license/compatibility and its dependency closure are not part of RIKI.
- `epicgift.app.zip` — Duplicate package of the extracted tree; retaining it would duplicate content and endpoint snapshots.

## Errors and blocked traffic

- `/build.json` originated from the Settings About panel's optional build-SHA display; the app has no local metadata endpoint and the value was nonessential, so that obsolete request/display was removed. The fresh Settings capture reports no local HTTP errors.
- Local HTTP errors: none.
- Blocked external/API requests: `cdn.jsdelivr.net`, `fonts.googleapis.com`, `fragment.com`, `raw.githubusercontent.com`, `telegram.org`.
- Uncaught browser exceptions: none.
- Browser console errors (excluding failed resource-load messages): none.
- Failed resource-load messages recorded separately: 525; the audit intentionally aborts external/API requests for isolation.
