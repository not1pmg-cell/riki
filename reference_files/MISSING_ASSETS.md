# Missing reference assets

These files are referenced by the gift catalog but do not exist in the repository,
in any backup branch, or in `reference_files/`. The app falls back to a generic
gift tile for them. No substitute artwork was invented.

| Gift | Catalog key | Missing file | Checked |
| --- | --- | --- | --- |
| Intelligence Cup | `intelligence_cup` | `assets/box/i/intelligence_cup.webp` | worktree, `git log --all`, `reference_files/` |
| Algorithm Cup | `algorithm_cup` | `assets/box/i/algorithm_cup.webp` | worktree, `git log --all`, `reference_files/` |

Cause: `js/boxdata.js` has no image hash for these two species, so
`GII()` / `BDIMG` cannot resolve a hashed `.webp` name either.

All other seeded gifts (Heart Locket, Plush Pepe, and 800+ others) resolve to an
existing `assets/box/i/<hash>.webp` file and load with `naturalWidth > 0`.
