# RIKI reference module audit

Generated: 2026-12-09 20:19 UTC

## Summary

- Supplied modules: **52** (50 JavaScript, 2 CSS).
- Byte-identical copies in `assets/`: **52/52**.
- Unique direct relative JavaScript references present in `assets/`: **108/108** (58 are outside the supplied bundle).
- Recursive literal JavaScript references present: **169/170**; missing: `engine-BbJ1_0HW.js`.
- Supplied JavaScript modules whose dependency closure reaches a missing chunk: **13/50** (`classic-route-DYu8dEB1.js`, `deps-BMO43k9-.js`, `epic-backpack-C9QCE_Zn.js`, `epic-invite-CJop0GuI.js`, `epic-leaderboard-BZj2EGgj.js`, `epic-plinko-B-WcxpJS.js`, `epic-upgrade-CT4_XlrI.js`, `index-F4DsjwiX.js`, `index-pm9Wy-5z.js`, `main-C7ry6fwC.js`, `player-avatar-D9ES2lxc.js`, `production-DhiPPGEw.js`, `profile-BWJypYu8.js`).
- All non-local HTTP requests and browser WebSockets were blocked. HTTP hosts observed: `cdn.jsdelivr.net`, `fonts.googleapis.com`, `fragment.com`, `raw.githubusercontent.com`, `telegram.org`.

Browser status means isolated module import or CSS load/parse only; it is **not** proof that a screen's interactions, backend, wallet, or payment flow works.

## Per-module results

| # | Module | Path | Literal relative JS references | Missing transitive deps | Copy | Isolated browser check |
|---:|---|---|---|---|---|---|
| 1 | `animated-gift-yIYwdcBz.js` | `reference_files/assets/animated-gift-yIYwdcBz.js` | `gift-lottie-CWMW07M3.js`, `vendor-lottie-zFzcxRc5.js`, `vendor-react-CveKqH3L.js`, `vendor-three-D2Sh4oaB.js` | — | match | PASS import |
| 2 | `arrow-right-DMaRL19g.js` | `reference_files/assets/arrow-right-DMaRL19g.js` | `index-Cm4ZVu8n.js` | — | match | PASS import |
| 3 | `arrow-up-BJhHvOYS.js` | `reference_files/assets/arrow-up-BJhHvOYS.js` | `index-Cm4ZVu8n.js` | — | match | PASS import |
| 4 | `bet-defaults-CVtDQcaU.js` | `reference_files/assets/bet-defaults-CVtDQcaU.js` | `denomination-B3KUcwAM.js` | — | match | PASS import |
| 5 | `bot-DKx380Wi.js` | `reference_files/assets/bot-DKx380Wi.js` | `index-Cm4ZVu8n.js` | — | match | PASS import |
| 6 | `check-DKzRAZYT.js` | `reference_files/assets/check-DKzRAZYT.js` | `index-Cm4ZVu8n.js` | — | match | PASS import |
| 7 | `chevron-down-G1y69x3v.js` | `reference_files/assets/chevron-down-G1y69x3v.js` | `index-Cm4ZVu8n.js` | — | match | PASS import |
| 8 | `chevron-right-BGoIGvRY.js` | `reference_files/assets/chevron-right-BGoIGvRY.js` | `index-Cm4ZVu8n.js` | — | match | PASS import |
| 9 | `chevron-up-Cmo65wuM.js` | `reference_files/assets/chevron-up-Cmo65wuM.js` | `index-Cm4ZVu8n.js` | — | match | PASS import |
| 10 | `classic-route-DYu8dEB1.js` | `reference_files/assets/classic-route-DYu8dEB1.js` | `bot-DKx380Wi.js`, `check-DKzRAZYT.js`, `chevron-down-G1y69x3v.js`, `chevron-right-BGoIGvRY.js`, `chevron-up-Cmo65wuM.js`, `deps-BMO43k9-.js`, `download-CJzkF-Xz.js`, `features-CYXk0TeH.js`, `flame-BBgLkiXt.js`, `index-Cm4ZVu8n.js`, `lock-Crn1aMTY.js`, `lottie-url-Iaxm-0Au.js`, `main-C7ry6fwC.js`, `production-DhiPPGEw.js`, `shield-BBwUmK-w.js`, `shield-check-X8UPNRSx.js`, `snowflake-DlHMO2HP.js`, `swords-BxOEcGVf.js`, `timer-Bb2uLVjl.js`, `trophy-CDFcQP0N.js`, `use-anonymous-mode-D-WtRAVx.js`, `useMutation-BYebK0yY.js`, `users-DX-tSdRh.js`, `vendor-motion-CBFLkJfo.js`, `vendor-react-CveKqH3L.js`, `vendor-three-D2Sh4oaB.js` | `engine-BbJ1_0HW.js` | match | PASS import |
| 11 | `denomination-B3KUcwAM.js` | `reference_files/assets/denomination-B3KUcwAM.js` | — | — | match | PASS import |
| 12 | `deps-BMO43k9-.js` | `reference_files/assets/deps-BMO43k9-.js` | `check-DKzRAZYT.js`, `features-CYXk0TeH.js`, `index-Cm4ZVu8n.js`, `main-C7ry6fwC.js`, `use-anonymous-mode-D-WtRAVx.js`, `vendor-react-CveKqH3L.js` | `engine-BbJ1_0HW.js` | match | PASS import |
| 13 | `download-CJzkF-Xz.js` | `reference_files/assets/download-CJzkF-Xz.js` | `index-Cm4ZVu8n.js` | — | match | PASS import |
| 14 | `epic-backpack-C9QCE_Zn.js` | `reference_files/assets/epic-backpack-C9QCE_Zn.js` | `gift-backdrop-chip-C0QwNkSv.js`, `index-Cm4ZVu8n.js`, `main-C7ry6fwC.js`, `shield-BBwUmK-w.js`, `vendor-motion-CBFLkJfo.js`, `vendor-react-CveKqH3L.js`, `vendor-three-D2Sh4oaB.js` | `engine-BbJ1_0HW.js` | match | PASS import |
| 15 | `epic-invite-CJop0GuI.js` | `reference_files/assets/epic-invite-CJop0GuI.js` | `TonIcon-C-A2sgnX.js`, `animated-gift-yIYwdcBz.js`, `gift-lottie-CWMW07M3.js`, `giveaway-admin-BMhQvgM8.js`, `index-Cm4ZVu8n.js`, `main-C7ry6fwC.js`, `player-avatar-D9ES2lxc.js`, `shield-BBwUmK-w.js`, `useInfiniteQuery-Bm886EoK.js`, `users-DX-tSdRh.js`, `vendor-motion-CBFLkJfo.js`, `vendor-react-CveKqH3L.js`, `vendor-three-D2Sh4oaB.js` | `engine-BbJ1_0HW.js` | match | PASS import |
| 16 | `epic-leaderboard-BZj2EGgj.js` | `reference_files/assets/epic-leaderboard-BZj2EGgj.js` | `LeagueRoomPills-DaSnOKdd.js`, `animated-gift-yIYwdcBz.js`, `features-CYXk0TeH.js`, `gift-lottie-CWMW07M3.js`, `index-Cm4ZVu8n.js`, `main-C7ry6fwC.js`, `player-avatar-D9ES2lxc.js`, `shield-BBwUmK-w.js`, `use-anonymous-mode-D-WtRAVx.js`, `useMutation-BYebK0yY.js`, `vendor-motion-CBFLkJfo.js`, `vendor-react-CveKqH3L.js`, `vendor-three-D2Sh4oaB.js` | `engine-BbJ1_0HW.js` | match | PASS import |
| 17 | `epic-plinko-B-WcxpJS.js` | `reference_files/assets/epic-plinko-B-WcxpJS.js` | `bet-defaults-CVtDQcaU.js`, `denomination-B3KUcwAM.js`, `index-Cm4ZVu8n.js`, `main-C7ry6fwC.js`, `shield-BBwUmK-w.js`, `use-telegram-back-DcztL9Hg.js`, `vendor-motion-CBFLkJfo.js`, `vendor-react-CveKqH3L.js`, `vendor-three-D2Sh4oaB.js` | `engine-BbJ1_0HW.js` | match | PASS import |
| 18 | `epic-upgrade-CT4_XlrI.js` | `reference_files/assets/epic-upgrade-CT4_XlrI.js` | `arrow-up-BJhHvOYS.js`, `check-DKzRAZYT.js`, `index-Cm4ZVu8n.js`, `main-C7ry6fwC.js`, `search-VSjV_yR7.js`, `shield-BBwUmK-w.js`, `use-telegram-back-DcztL9Hg.js`, `vendor-motion-CBFLkJfo.js`, `vendor-react-CveKqH3L.js`, `vendor-three-D2Sh4oaB.js` | `engine-BbJ1_0HW.js` | match | PASS import |
| 19 | `features-CYXk0TeH.js` | `reference_files/assets/features-CYXk0TeH.js` | — | — | match | PASS import |
| 20 | `flame-BBgLkiXt.js` | `reference_files/assets/flame-BBgLkiXt.js` | `index-Cm4ZVu8n.js` | — | match | PASS import |
| 21 | `gift-backdrop-chip-C0QwNkSv.js` | `reference_files/assets/gift-backdrop-chip-C0QwNkSv.js` | `index-Cm4ZVu8n.js`, `vendor-react-CveKqH3L.js` | — | match | PASS import |
| 22 | `gift-lottie-CWMW07M3.js` | `reference_files/assets/gift-lottie-CWMW07M3.js` | — | — | match | PASS import |
| 23 | `index-Cm4ZVu8n.js` | `reference_files/assets/index-Cm4ZVu8n.js` | `vendor-react-CveKqH3L.js`, `vendor-three-D2Sh4oaB.js` | — | match | PASS import |
| 24 | `index-F4DsjwiX.js` | `reference_files/assets/index-F4DsjwiX.js` | `bot-DKx380Wi.js`, `check-DKzRAZYT.js`, `chevron-down-G1y69x3v.js`, `chevron-right-BGoIGvRY.js`, `deps-BMO43k9-.js`, `features-CYXk0TeH.js`, `flame-BBgLkiXt.js`, `index-Cm4ZVu8n.js`, `lock-Crn1aMTY.js`, `main-C7ry6fwC.js`, `production-DhiPPGEw.js`, `shield-BBwUmK-w.js`, `shield-check-X8UPNRSx.js`, `snowflake-DlHMO2HP.js`, `swords-BxOEcGVf.js`, `timer-Bb2uLVjl.js`, `trophy-CDFcQP0N.js`, `use-anonymous-mode-D-WtRAVx.js`, `useMutation-BYebK0yY.js`, `users-DX-tSdRh.js`, `vendor-motion-CBFLkJfo.js`, `vendor-react-CveKqH3L.js`, `vendor-three-D2Sh4oaB.js` | `engine-BbJ1_0HW.js` | match | PASS import |
| 25 | `index-pm9Wy-5z.js` | `reference_files/assets/index-pm9Wy-5z.js` | `arrow-right-DMaRL19g.js`, `arrow-up-BJhHvOYS.js`, `chevron-down-G1y69x3v.js`, `chevron-up-Cmo65wuM.js`, `flame-BBgLkiXt.js`, `index-Cm4ZVu8n.js`, `info-0-KhYCAq.js`, `main-C7ry6fwC.js`, `shield-BBwUmK-w.js`, `target-CM5JQHvC.js`, `vendor-motion-CBFLkJfo.js`, `vendor-react-CveKqH3L.js`, `vendor-three-D2Sh4oaB.js` | `engine-BbJ1_0HW.js` | match | PASS import |
| 26 | `info-0-KhYCAq.js` | `reference_files/assets/info-0-KhYCAq.js` | `index-Cm4ZVu8n.js` | — | match | PASS import |
| 27 | `LeagueRoomPills-DaSnOKdd.js` | `reference_files/assets/LeagueRoomPills-DaSnOKdd.js` | `features-CYXk0TeH.js`, `index-Cm4ZVu8n.js`, `vendor-react-CveKqH3L.js` | — | match | PASS import |
| 28 | `lock-Crn1aMTY.js` | `reference_files/assets/lock-Crn1aMTY.js` | `index-Cm4ZVu8n.js` | — | match | PASS import |
| 29 | `lottie-url-Iaxm-0Au.js` | `reference_files/assets/lottie-url-Iaxm-0Au.js` | `vendor-lottie-zFzcxRc5.js`, `vendor-react-CveKqH3L.js`, `vendor-three-D2Sh4oaB.js` | — | match | PASS import |
| 30 | `main-B0n9evPi.css` | `reference_files/assets/main-B0n9evPi.css` | — | — | match | PASS; 42 CSS rules |
| 31 | `main-C7ry6fwC.js` | `reference_files/assets/main-C7ry6fwC.js` | `app-CDANR2L2.js`, `arena-C5E9BxNz.js`, `arena-history-CLjbDHLr.js`, `arena-round-details-X8ISHq5s.js`, `balls-race-YDDMSxn0.js`, `buy-detail-BDMC8jVj.js`, `classic-route-DYu8dEB1.js`, `confetti.module-C94ZD2ww.js`, `developer-D-uRGGRB.js`, `epic-backpack-C9QCE_Zn.js`, `epic-dice-Dscx5N5s.js`, `epic-invite-CJop0GuI.js`, `epic-leaderboard-BZj2EGgj.js`, `epic-miner-Dm5vPSIb.js`, `epic-plinko-B-WcxpJS.js`, `epic-tg-upgrade-DNq6aIYH.js`, `epic-upgrade-CT4_XlrI.js`, `gift-box-daily-DmV8T0Zz.js`, `gift-box-detail-DNmV9-ZE.js`, `giveaway-BSMw2Nji.js`, `helper-account-setup-zLrZWCKf.js`, `index-AobHeWUN.js`, `index-B28ESo7S.js`, `index-Bp-k7mYk.js`, `index-Cc1cdcEP.js`, `index-Cm4ZVu8n.js`, `index-CotroOeE.js`, `index-DCjxmV25.js`, `index-F4DsjwiX.js`, `index-JjAg9Rbg.js`, `index-pm9Wy-5z.js`, `launch-entry-BH2cZwcg.js`, `lazy-lottie-vV0ZYZ3E.js`, `not-found-BBHn5p-6.js`, `p2p-market-BXj71H0s.js`, `play-hub-Bw45AWp5.js`, `profile-BWJypYu8.js`, `profile-switch-BHbesXK1.js`, `rolls-p2p-market-DOkP77FW.js`, `rooms-BlIj3PSW.js`, `roulette-DptaoTu7.js`, `roulette-history-Ry9Nx02J.js`, `shield-BBwUmK-w.js`, `shop-vucgWGAi.js`, `telegram-only-BDBrz3iA.js`, `topup-BcvdFKgy.js`, `tvt-B8M_beeN.js`, `vendor-motion-CBFLkJfo.js`, `vendor-react-CveKqH3L.js`, `vendor-three-D2Sh4oaB.js`, `virus-arena-bXLXTEYW.js`, `virus-black-roulette-SxOPL5qx.js`, `virus-cases-Cmgf2T4U.js`, `virus-giftcrash-CXaMVRZy.js`, `virus-giveaways-sCrTSVBQ.js`, `virus-history-CIOZQoqW.js`, `virus-home-C9XQLoOU.js`, `virus-inventory-SY4l8oag.js`, `virus-leaders-ymJy6A_a.js`, `virus-main-CiPZFZ3S.js`, `virus-minecraft-DTHIwFz-.js`, `virus-mines-Bkt_y-J7.js`, `virus-roulette-pjx_tK57.js`, `virus-russian-roulette-DxkbN20m.js`, `virus-store-C7bT1SbP.js`, `virus-tasks-D2oqCJrT.js`, `virus-topup-D44srCFt.js`, `virus-upgrade-DGUrroJx.js`, `virus-upgrades-D1CUDVqH.js`, `wallet-BKtAaruI.js` | `engine-BbJ1_0HW.js` | match | PASS import; root children after settle: 1 |
| 32 | `player-avatar-D9ES2lxc.js` | `reference_files/assets/player-avatar-D9ES2lxc.js` | `main-C7ry6fwC.js`, `vendor-react-CveKqH3L.js` | `engine-BbJ1_0HW.js` | match | PASS import |
| 33 | `production-D5sIX2pN.css` | `reference_files/assets/production-D5sIX2pN.css` | — | — | match | PASS; 2 CSS rules |
| 34 | `production-DhiPPGEw.js` | `reference_files/assets/production-DhiPPGEw.js` | `bot-DKx380Wi.js`, `check-DKzRAZYT.js`, `chevron-down-G1y69x3v.js`, `chevron-right-BGoIGvRY.js`, `deps-BMO43k9-.js`, `flame-BBgLkiXt.js`, `index-Cm4ZVu8n.js`, `lock-Crn1aMTY.js`, `main-C7ry6fwC.js`, `shield-check-X8UPNRSx.js`, `snowflake-DlHMO2HP.js`, `swords-BxOEcGVf.js`, `timer-Bb2uLVjl.js`, `trophy-CDFcQP0N.js`, `users-DX-tSdRh.js` | `engine-BbJ1_0HW.js` | match | PASS import |
| 35 | `profile-BWJypYu8.js` | `reference_files/assets/profile-BWJypYu8.js` | `check-DKzRAZYT.js`, `index-Cm4ZVu8n.js`, `main-C7ry6fwC.js`, `shield-BBwUmK-w.js`, `use-anonymous-mode-D-WtRAVx.js`, `use-telegram-back-DcztL9Hg.js`, `useMutation-BYebK0yY.js`, `vendor-motion-CBFLkJfo.js`, `vendor-react-CveKqH3L.js`, `vendor-three-D2Sh4oaB.js` | `engine-BbJ1_0HW.js` | match | PASS import |
| 36 | `search-VSjV_yR7.js` | `reference_files/assets/search-VSjV_yR7.js` | `index-Cm4ZVu8n.js` | — | match | PASS import |
| 37 | `shield-BBwUmK-w.js` | `reference_files/assets/shield-BBwUmK-w.js` | `index-Cm4ZVu8n.js` | — | match | PASS import |
| 38 | `shield-check-X8UPNRSx.js` | `reference_files/assets/shield-check-X8UPNRSx.js` | `index-Cm4ZVu8n.js` | — | match | PASS import |
| 39 | `snowflake-DlHMO2HP.js` | `reference_files/assets/snowflake-DlHMO2HP.js` | `index-Cm4ZVu8n.js` | — | match | PASS import |
| 40 | `swords-BxOEcGVf.js` | `reference_files/assets/swords-BxOEcGVf.js` | `index-Cm4ZVu8n.js` | — | match | PASS import |
| 41 | `target-CM5JQHvC.js` | `reference_files/assets/target-CM5JQHvC.js` | `index-Cm4ZVu8n.js` | — | match | PASS import |
| 42 | `timer-Bb2uLVjl.js` | `reference_files/assets/timer-Bb2uLVjl.js` | `index-Cm4ZVu8n.js` | — | match | PASS import |
| 43 | `TonIcon-C-A2sgnX.js` | `reference_files/assets/TonIcon-C-A2sgnX.js` | `vendor-react-CveKqH3L.js` | — | match | PASS import |
| 44 | `trophy-CDFcQP0N.js` | `reference_files/assets/trophy-CDFcQP0N.js` | `index-Cm4ZVu8n.js` | — | match | PASS import |
| 45 | `use-anonymous-mode-D-WtRAVx.js` | `reference_files/assets/use-anonymous-mode-D-WtRAVx.js` | `index-Cm4ZVu8n.js`, `useMutation-BYebK0yY.js` | — | match | PASS import |
| 46 | `use-telegram-back-DcztL9Hg.js` | `reference_files/assets/use-telegram-back-DcztL9Hg.js` | `index-Cm4ZVu8n.js`, `vendor-react-CveKqH3L.js` | — | match | PASS import |
| 47 | `useInfiniteQuery-Bm886EoK.js` | `reference_files/assets/useInfiniteQuery-Bm886EoK.js` | `index-Cm4ZVu8n.js` | — | match | PASS import |
| 48 | `useMutation-BYebK0yY.js` | `reference_files/assets/useMutation-BYebK0yY.js` | `index-Cm4ZVu8n.js`, `vendor-react-CveKqH3L.js` | — | match | PASS import |
| 49 | `users-DX-tSdRh.js` | `reference_files/assets/users-DX-tSdRh.js` | `index-Cm4ZVu8n.js` | — | match | PASS import |
| 50 | `vendor-motion-CBFLkJfo.js` | `reference_files/assets/vendor-motion-CBFLkJfo.js` | `vendor-react-CveKqH3L.js` | — | match | PASS import |
| 51 | `vendor-react-CveKqH3L.js` | `reference_files/assets/vendor-react-CveKqH3L.js` | — | — | match | PASS import |
| 52 | `vendor-three-D2Sh4oaB.js` | `reference_files/assets/vendor-three-D2Sh4oaB.js` | `vendor-react-CveKqH3L.js` | — | match | PASS import |

## Active app shell: viewport and navigation checks

- **390x844:** 18/18 active screen routes mounted; horizontal overflow: no; preview/simulation labels removed: yes; navigation checks: backpack=True, invite=True, home=True, leader=True, earn=True, headerLeaderboard=True; menu/animation checks: hHelp=True, hHist=True, minesDifficulty=True, craftsHowTo=True, giftAnimation=True; uncaught page errors: 0.
- **1280x800:** 18/18 active screen routes mounted; horizontal overflow: no; preview/simulation labels removed: yes; navigation checks: backpack=True, invite=True, home=True, leader=True, earn=True, headerLeaderboard=True; menu/animation checks: hHelp=True, hHist=True, minesDifficulty=True, craftsHowTo=True, giftAnimation=True; uncaught page errors: 0.

## App-shell and runtime findings

- `index.html` boots the existing vanilla RIKI app; it does not load the supplied React/Vite entry.
- `main-C7ry6fwC.js` is the supplied React app entry and calls `createRoot(document.getElementById("root")).render(...)`; the source bundle is present but is not wired to the active page.
- The entry's lazy chunk manifest references missing `engine-BbJ1_0HW.js`. The supplied archive, local refs/reflog/unreachable commits, all GitHub branches, and GitHub path history did not contain that file.
- React screen modules can be import-tested, but their UI behavior is not verified without the matching full runtime, provider/API setup, and missing chunk. Backend, wallet, and payment actions were deliberately not exercised.
- Any module with an import pass is only marked as importable; do not infer product functionality from it.

## Test limitations

- Non-local requests and local `/api/`, `/wallet/`, and `/payments/` requests were blocked; no credentials or user account data were used.
- The checks do not claim correctness of remote services, authenticated flows, real-money actions, or every control within the React screens.
- The active RIKI app's offline/demo gameplay remains separate from the supplied production bundles.
