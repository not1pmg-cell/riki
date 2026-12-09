# reference_files — 52 fayl: tekshiruv va integratsiya natijasi

> **Holat eslatmasi (2026-12-10):** Quyidagi jadval tarixiy port/adaptatsiya qaydidir, 52 ta original bundle faol ishlayotganini anglatmaydi. Hozirgi `index.html` vanilla RIKI ilovasini yuklaydi; original Epic React entry bundle'lari ulanmagan. Joriy holat va runtime/API talablari `INTEGRATION_STATUS.md` da; 52 faylning alohida import/load natijalari `MODULE_AUDIT.md` da.

Manba: `RIKI_52_original_codes(2).zip` (50 JS + 2 CSS, Vite production bundle).
Papka faqat mos yozuvlar uchun ochilgan; mavjud fayllar ustidan yozilmagan.

| # | Fayl | Import | Eksport | Ruxsat | Natija |
|---|---|---|---|---|---|
| 1 | `main-B0n9evPi.css` | 0 | — | Ha | index.html da faol (<link>) |
| 2 | `production-D5sIX2pN.css` | 0 | — | Ha | index.html da faol (<link>) |
| 3 | `LeagueRoomPills-DaSnOKdd.js` | 3 | L, t, u | Ha (qayta yozildi) | LeaguePill — Leaderboard ligalar qatori va profil belgisi |
| 4 | `TonIcon-C-A2sgnX.js` | 1 | T | Ha (qayta yozildi) | GramIcon — profil balansi yonida (GRAM belgisi) |
| 5 | `animated-gift-yIYwdcBz.js` | 3 | A | Qisman | Bundle ishga tushirilmagan — Lottie/three + cdn.changes.tg talab qiladi |
| 6 | `arrow-right-DMaRL19g.js` | 1 | A | Ha | Icon to'plamiga qo'shildi (gift Backpack/Profile da ishlaydi) |
| 7 | `arrow-up-BJhHvOYS.js` | 1 | A, a, b | Ha | Icon to'plamiga qo'shildi (gift Backpack/Profile da ishlaydi) |
| 8 | `bet-defaults-CVtDQcaU.js` | 1 | M, c, d | Ha (qayta yozildi) | BET_STEPS/halfStep/normaliseBetAmount tayyor; hali UI da ishlatilmagan |
| 9 | `bot-DKx380Wi.js` | 1 | B | Ha | Icon to'plamiga qo'shildi (gift Backpack/Profile da ishlaydi) |
| 10 | `check-DKzRAZYT.js` | 1 | C | Ha | Icon to'plamiga qo'shildi (gift Backpack/Profile da ishlaydi) |
| 11 | `chevron-down-G1y69x3v.js` | 1 | C | Ha | Icon to'plamiga qo'shildi (gift Backpack/Profile da ishlaydi) |
| 12 | `chevron-right-BGoIGvRY.js` | 1 | C | Ha | Icon to'plamiga qo'shildi (gift Backpack/Profile da ishlaydi) |
| 13 | `chevron-up-Cmo65wuM.js` | 1 | C | Ha | Icon to'plamiga qo'shildi (gift Backpack/Profile da ishlaydi) |
| 14 | `classic-route-DYu8dEB1.js` | 15 | default | Yo'q | Integratsiya qilinmadi — Router; app shell siz ishlamaydi |
| 15 | `denomination-B3KUcwAM.js` | 0 | D, n | Ha (qayta yozildi) | DENOMINATION/units tayyor; hali UI da ishlatilmagan |
| 16 | `deps-BMO43k9-.js` | 6 | G, M, P, S …(+16) | Yo'q | Integratsiya qilinmadi — Ilova qobig'i, router, query client, /api — ruxsat etilmagan |
| 17 | `download-CJzkF-Xz.js` | 1 | D | Ha | Icon to'plamiga qo'shildi (gift Backpack/Profile da ishlaydi) |
| 18 | `epic-backpack-C9QCE_Zn.js` | 4 | BackpackGrid, default | Qisman | Bundle ishga tushirilmagan — API/app shell talab qiladi; RIKI da lokal ekran bor |
| 19 | `epic-invite-CJop0GuI.js` | 8 | default | Qisman | Bundle ishga tushirilmagan — API/app shell talab qiladi; RIKI da lokal ekran bor |
| 20 | `epic-leaderboard-BZj2EGgj.js` | 8 | default | Qisman | Bundle ishga tushirilmagan — API/app shell talab qiladi; RIKI da lokal ekran bor |
| 21 | `epic-plinko-B-WcxpJS.js` | 6 | default | Qisman | Bundle ishga tushirilmagan — API/app shell talab qiladi; RIKI da lokal ekran bor |
| 22 | `epic-upgrade-CT4_XlrI.js` | 8 | default | Qisman | Bundle ishga tushirilmagan — API/app shell talab qiladi; RIKI da lokal ekran bor |
| 23 | `features-CYXk0TeH.js` | 0 | D, L, M, R …(+4) | Yo'q | Integratsiya qilinmadi — Build vaqti bayroqlari |
| 24 | `flame-BBgLkiXt.js` | 1 | F | Ha | Icon to'plamiga qo'shildi (gift Backpack/Profile da ishlaydi) |
| 25 | `gift-backdrop-chip-C0QwNkSv.js` | 2 | G | Ha (qayta yozildi) | GiftChip — Backpack detal oynasidagi model chipi |
| 26 | `gift-lottie-CWMW07M3.js` | 0 | g | Ha (qayta yozildi) | giftLottieUrl — Backpack detalida data-lottie manbasi |
| 27 | `index-Cm4ZVu8n.js` | 2 | $, A, B, C …(+111) | Yo'q | Integratsiya qilinmadi — Ilova qobig'i, router, query client, /api — ruxsat etilmagan |
| 28 | `index-F4DsjwiX.js` | 4 | default | Yo'q | Integratsiya qilinmadi — Router; app shell siz ishlamaydi |
| 29 | `index-pm9Wy-5z.js` | 11 | default | Yo'q | Integratsiya qilinmadi — Router; app shell siz ishlamaydi |
| 30 | `info-0-KhYCAq.js` | 1 | I | Ha | Icon to'plamiga qo'shildi (gift Backpack/Profile da ishlaydi) |
| 31 | `lock-Crn1aMTY.js` | 1 | L | Ha | Icon to'plamiga qo'shildi (gift Backpack/Profile da ishlaydi) |
| 32 | `lottie-url-Iaxm-0Au.js` | 2 | L, l | Ha (qayta yozildi) | giftLottieUrl — Backpack detalida data-lottie manbasi |
| 33 | `main-C7ry6fwC.js` | 5 | $, A, B, C …(+123) | Yo'q | Integratsiya qilinmadi — Ilova qobig'i, router, query client, /api — ruxsat etilmagan |
| 34 | `player-avatar-D9ES2lxc.js` | 2 | P | Ha (qayta yozildi) | PlayerAvatar — Backpack buyum san'ati va profil avatarı (23/23 capture) |
| 35 | `production-DhiPPGEw.js` | 15 | B, G, P, S …(+5) | Yo'q | Integratsiya qilinmadi — Ilova qobig'i, router, query client, /api — ruxsat etilmagan |
| 36 | `profile-BWJypYu8.js` | 6 | default | Qisman | Bundle ishga tushirilmagan — API/app shell talab qiladi; RIKI da lokal ekran bor |
| 37 | `search-VSjV_yR7.js` | 1 | S | Ha | Icon to'plamiga qo'shildi (gift Backpack/Profile da ishlaydi) |
| 38 | `shield-BBwUmK-w.js` | 1 | S | Ha | Icon to'plamiga qo'shildi (gift Backpack/Profile da ishlaydi) |
| 39 | `shield-check-X8UPNRSx.js` | 1 | S | Ha | Icon to'plamiga qo'shildi (gift Backpack/Profile da ishlaydi) |
| 40 | `snowflake-DlHMO2HP.js` | 1 | B, S | Ha | Icon to'plamiga qo'shildi (gift Backpack/Profile da ishlaydi) |
| 41 | `swords-BxOEcGVf.js` | 1 | S | Ha | Icon to'plamiga qo'shildi (gift Backpack/Profile da ishlaydi) |
| 42 | `target-CM5JQHvC.js` | 1 | S, T | Ha | Icon to'plamiga qo'shildi (gift Backpack/Profile da ishlaydi) |
| 43 | `timer-Bb2uLVjl.js` | 1 | T | Ha | Icon to'plamiga qo'shildi (gift Backpack/Profile da ishlaydi) |
| 44 | `trophy-CDFcQP0N.js` | 1 | T | Ha | Icon to'plamiga qo'shildi (gift Backpack/Profile da ishlaydi) |
| 45 | `use-anonymous-mode-D-WtRAVx.js` | 2 | A, a, b, u | Ha (qayta yozildi) | useAnonymousMode — profil Anonymous tugmasi (localStorage) |
| 46 | `use-telegram-back-DcztL9Hg.js` | 2 | u | Ha (qayta yozildi) | useTelegramBack — Settings sahifasida (Telegramda ishlaydi) |
| 47 | `useInfiniteQuery-Bm886EoK.js` | 1 | u | Yo'q | Integratsiya qilinmadi — Faqat /api uchun React Query hooki |
| 48 | `useMutation-BYebK0yY.js` | 2 | u | Yo'q | Integratsiya qilinmadi — Faqat /api uchun React Query hooki |
| 49 | `users-DX-tSdRh.js` | 1 | U | Ha | Icon to'plamiga qo'shildi (gift Backpack/Profile da ishlaydi) |
| 50 | `vendor-motion-CBFLkJfo.js` | 1 | A, M, a, b …(+7) | Yo'q | Integratsiya qilinmadi — React/Three/Motion siqilgan nusxalari; React 19.2.8 ochiq runtime bilan almashtirilgan |
| 51 | `vendor-react-CveKqH3L.js` | 0 | R, a, b, c …(+10) | Yo'q | Integratsiya qilinmadi — React/Three/Motion siqilgan nusxalari; React 19.2.8 ochiq runtime bilan almashtirilgan |
| 52 | `vendor-three-D2Sh4oaB.js` | 1 | $, A, B, C …(+74) | Yo'q | Integratsiya qilinmadi — React/Three/Motion siqilgan nusxalari; React 19.2.8 ochiq runtime bilan almashtirilgan |

## Hisob

- Tekshirilgan: **52/52**.
- Ruxsat etilgan / lokal ekvivalent yozilgan: Ha: 22, Ha (qayta yozildi): 10.
- Ruxsat etilmagan yoki ishga tushirilmagan: Qisman: 7, Yo'q: 13.

## Haqiqiy UI integratsiyasi

- `PlayerAvatar` — Backpack buyum rasmi (830 ta lokal `assets/box/i/*.webp` dan) va profil avatarı.
- `GiftChip` — Backpack buyum detali oynasidagi model chipi.
- `GramIcon` — profil balansi yonidagi GRAM belgisi.
- `Icon` (gift) — Backpack bo'sh holati va profil statistikasi.
- `artFor()` — sovg'a kaliti/slug/nom bo'yicha haqiqiy rasmni topadi; topilmasa ikonka.

## Hali ulanmagan (halol holat)

- `DENOMINATION`/`units`, `BET_STEPS`/`halfStep` — matematika moduli tayyor, lekin practice rejimida
  pul tikish oqimi yo'q, shuning uchun hali ekranga ulanmagan.
- Ekran bundle'lari (`epic-*`, `profile`, `classic-route`, app shell): API/to'lov qatlamisiz ishlamaydi.
  Lokal ekvivalentlari mavjud: epic-backpack→Backpack, epic-invite→Invite,
  epic-leaderboard→Leaderboard (ligalar strip'i), epic-plinko→Plinko,
  epic-upgrade→Upgrade, profile→React Profile; barchasida `js/reference-components.js`
  bilan ishlaydi. `animated-gift` (5) — Backpack detalida `data-lottie`
  atributi, lekin gift model JSON'lar remote (cdn.changes.tg) va CSP orqali
  yuklanmaydi, shuning uchun animatsiya manbasi hali remote.
- 13 olib tashlangan (yo'q): router (`classic-route`, index-3), query
  client (`deps`, `useMutation`, `useInfiniteQuery`), build vaqti bayroqlari
  (`features`), vendor lib (`vendor-motion`, `vendor-react`, `vendor-three`).

## Migratsiya — 2026-12-08 (`ui-from-video`)

Naviqatsiya va ma'lumot qatlami endi RIKI ichida:

- `js/router.js` — 22 ta ekran uchun route reyestri, `#/route` deep-link,
  `history.pushState`/`popstate`, Telegram BackButton va pul route'lari uchun
  guard. `js/app.js` dagi xususiy `stack` o'rnini egalladi; `go()`/`back()` endi
  routerni chaqiradi.
- `js/query-client.js` — lokal `QueryClient`: kalit keshi, `staleTime`, bir xil
  so'rovni dedupe qilish, `invalidate` (prefiks bo'yicha), `setQueryData`,
  `subscribe`; `useQuery`, `useMutation`, `useInfiniteQuery` hooklari.
- `js/features/inventory.js` — Backpack ma'lumoti bitta keshlangan snapshot
  orqali; har qanday `invDel`dan keyin `invalidateInventory()`.
- `js/features/leaderboard.js` — Leaderboard ekrani React komponenti sifatida
  (PvP/Boylar/NFT tablari, ligalar strip'i, 60 s refetch, qo'lda refresh).
- `js/local-gift-lottie.js` — bitta umumiy animatsiya o'rniga 5 ta lokal variant
  (`gift`, `rocket`, `dice`, `star`, `coin`); variant buyum nomi/modeli hashidan
  barqaror tanlanadi va Backpack detalida hamda plitka hover'ida ishlaydi.

O'chirilgan eski konfliktli qismlar:

- `index.html` dagi statik `#leader` markup va `#lbTabs`/`#lbList` (ularni
  `screens.js` baribir qayta yozardi) — endi React ekrani egasi.
- `js/app.js` dagi eski `ENTER.leader` va `#lbTabs` klik bog'lanishlari.
- `js/app.js` dagi `!important` bilan bostirilgan nav CSS avvalgi commitda
  manbadan tuzatilgan; bu commitda qo'shimcha override qo'shilmadi.

Hali qilinmagan (halol holat):

- `epic-plinko` va `epic-upgrade` o'yin oqimlari yangi bet/state qatlamiga
  ko'chirilmagan; ular uchun faqat matematika primitivlari mavjud.
- 23 ekranning piksel-diffi qayta yuritilmagan; bu commit faqat router,
  leaderboard, backpack/inventory va animatsiya qatlamini qamraydi.
- Legacy gift art hali `cdn.jsdelivr.net`/`raw.githubusercontent.com`dan
  yuklanadi va CSP tomonidan bloklanadi (31 ta konsol xabari sahifa
  yuklanishida, o'zgarishdan oldin ham mavjud edi).

## Migratsiya 2 — 2026-12-08 (app shell, lokal assetlar, 11 animatsiya)

- `js/app-shell.js` — route→React komponent reyestri: har bir ekran uchun bitta
  root, `ENTER[id]` avtomatik bog'lanadi, `refresh/update/mountAll` API.
  `js/training-react.js` endi backpack/invite/profile/leaderboard'ni shu shell
  orqali mount qiladi (ad-hoc `createRoot` chaqiriqlari olib tashlandi).
- `js/app.js` — training rejimida barcha sovg'a rasmlari `assets/box/i/*.webp`
  dan olinadi (830 lokal fayl). `thumbURL/thumbRAW/modelURL/nftURL` endi CDN,
  GitHub raw yoki fragment.com manzillarini qaytarmaydi; topilmasa chizilgan
  sovg'a belgisi ishlatiladi. Natijada CSP siyosatini o'zgartirmasdan remote
  so'rovlar va 31 ta CSP ogohlantirishi yo'q qilindi.
- `js/screens.js` — training rejimida `.tgs` remote fetch butunlay o'chirildi
  (lokal `lottie` + `LocalGift` ishlatiladi).
- `js/local-gift-lottie.js` — hash bilan tasodifiy tanlash olib tashlandi.
  11 semantik variant: gift, rocket, dice, star, coin, plush, flame, hat, food,
  flower, vehicle. Har bir buyum nomi/materiali bo'yicha aniq qoidaga yoki
  `VARIANT_OVERRIDES` jadvaliga bog'lanadi (126 katalog buyumi, 0 noma'lum).
- `tools/training_capture.py` — offscreen `loading="lazy"` rasmlar uchun kutish
  2.5 s bilan cheklandi (capture osilib qolmaydi).
- `tools/training_visual_compare.py` — 20 reference kadr va 390px capture'ni
  yonma-yon `visual-audit/compare/*.png` ga yig'adi.

Tekshiruv (2026-12-08): `training_capture.py` 390x766 + 1280x800 =
**46/46 clean**; konsol xatolari **0**, tashqi so'rovlar **0**, sahifada
`pageerror` **0**; 11 animatsiya SVG shakllari bilan render bo'ldi; 126 sovg'a
0 noma'lum variant. `training_pixel_diff.py` reference bilan farqni baribir
yuqori ko'rsatadi (home 95.9%, backpack 62.1%) — sabab reference Telegram
chrome'i, boshqa ekran holati va boshqa header; bu vizual moslik sertifikati
emas.

## Migratsiya 3 — 2026-12-08 (modul integratsiyasi + Telegram deploy)

- `bet-defaults` + `denomination` endi UI da ishlaydi: `reference-components.js`
  dagi `halfStep`/`normaliseBetAmount`/`BET_STEPS`/`MIN_BET`/`DENOMINATION`
  `window.RIKI_BET` orqali tikish panellariga ulandi. Minimaldan kichik summa
  (masalan `0.03`) blur'da standart qadamga (`0.10`) yaxlitlanadi; ½/2× tugmalari
  ham shu qadamlar bilan ishlaydi. Tekshiruv: mines/dice `0.03 → 0.10`.
- `useMutation` (`query-client.js`) endi Backpack'da ishlaydi: buyumni olib
  tashlash mutation + `invalidateInventory()` orqali; tekshiruv 2 → 1 element,
  kesh 1, xato 0.
- Telegram nosozligining sababi aniqlandi: `.env.example` va README
  `WEBAPP_URL=https://not1pmg-cell.github.io/riki/` ga ishora qiladi, GitHub
  Pages esa **main** branchdan deploy qilinadi, barcha ish esa `ui-from-video`
  da. Shuning uchun Telegram eski `main` interfeysini ochadi.
- `.github/workflows/deploy-pages.yml` (yangi, faqat qo'lda ishga tushadi):
  `ui-from-video` dan izolyatsiyalangan build yig'adi — `index.html` ga
  `data-riki-training="isolated"` va CSP meta qo'shadi, `build.json` (commit SHA)
  yozadi, `assets/css/js` bilan Pages'ga yuklaydi. Rollback: oldingi commitdan
  qayta run yoki Pages sozlamasini avvalgi branchga qaytarish.
- `js/app.js` — izolyatsiyalangan build `?practice=1` bo'lmasa ham virtual GRAM
  simulyatsiyasida ishlaydi (Telegram menyu URL'ida query qolib ketmasligi uchun).
