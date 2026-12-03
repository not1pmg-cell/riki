# BUGS — Playwright o'yin testlari (tools/test_*.py)

## Mines (tools/test_mines.py) — 2026-11-27
| # | Test | Natija |
|---|---|---|
| 1 | Miqdorsiz katakka bosish | ✅ raund boshlanmaydi, maydonga fokus |
| 2 | Miqdor + katak → raund boshlanadi va katak ochiladi | ✅ |
| 3 | Raund paytida minalar sonini o'zgartirish | ✅ bloklangan |
| 4 | 5 raund ketma-ket: katak + Cash Out (ikki marta bosish) | ✅ balans to'g'ri (bitta to'lov) |
| 5 | Minaga bosish → animatsiya paytida Cash Out / yangi raund | ✅ bloklangan, 0.92 s dan keyin tiklanadi |
| 6 | Juda katta tikish (999999) | ✅ raund boshlanmaydi → Top Up ochiladi |
| 7 | Raund paytida boshqa ekranga o'tib qaytish | ✅ raund saqlanadi |
| — | Konsol xatolari | faqat sovg'a rasmlari CDN (sinov muhitida internet yo'q) |

Tuzatilgan: splash ikki marta o'chirilganda xato (screens.js) — himoya qo'shildi.

## Rocket (tools/test_rocket.py) — 2026-11-27
| # | Test | Natija |
|---|---|---|
| 1 | Kutish: tugma "Place bet" | ✅ |
| 2 | Ro'yxat 1 s davomida bir xil (ikki renderer almashib miltillamaydi) | ✅ (tuzatildi: screens.js va epic-rocket.js ikkalasi #rkPl ni chizardi) |
| 3 | TON tikish: tugma "Place 5.00 TON Bet", balansdan yechiladi, tugma "Waiting" | ✅ |
| 4 | Uchish: "Cash Out" → to'lov, keyin tugma "Place bet" (409.mp4 10:44) | ✅ (tuzatildi: "✓ Won …" va "Cashed out ✓" matnlari o'chirildi) |
| 5 | Cash Out ikki marta bosish | ✅ bitta to'lov |
| 6 | Portlash: "2.21x" #21c35c, yutqazgan qator qizil, qiymat amt×crash | ✅ (tuzatildi: rang ko'k edi, qiymat amt edi) |
| 7 | Gifts tabi: tanlovsiz "Choose a gift", karta bosilganda yuqori karta + "Choose a different gift:" | ✅ |
| 8 | Sovg'a tikish va uni bekor qilib bo'lmasligi | ✅ |
| — | Konsol xatolari | 0 |

Tuzatilgan: tugma klassini app.js va epic-rocket.js navbatma-navbat o'zgartirardi (Cash Out ko'k bo'lib qolardi) — endi faqat epic-rocket.js.

## Cases / Box (tools/test_cases.py) — 2026-12-03
| # | Test | Natija |
|---|---|---|
| 1 | Uy sahifasi: qutilar tartibi va narxlari 408.mp4 4:29–4:36 dagidek | ✅ (tuzatildi: Snoop 9.99→7.77, Gem 8→9, tartib) |
| 2 | Balans yetmaydi → "Top Up Balance" | ✅ |
| 3 | Ochish: "Open for 20 TON", aylanishda "Skip", natija ≤1.6 s | ✅ (tuzatildi: aylanish 5.2 s edi → 0.76 s) |
| 4 | Ikki marta bosish — bitta ochilish | ✅ |
| 5 | Keep Gift / Sell (yozuvdagi summa = to'lov) | ✅ |
| 6 | Not This Time → Try Again yopiladi va qayta ochadi | ✅ (tuzatildi: oyna o'rtada karta edi → pastki varaq) |
| 7 | Farm BOOST x3 → "Open for 0.3 TON" | ✅ |
| 8 | Server: games.py BOXES ilovadagi qutilar bilan bir xil | ✅ (tuzatildi: heaven/hell/arm/heart/snoop/peach/vip serverda yo'q edi → ochishda xato) |
| — | Konsol xatolari | 0 |

## PvP (tools/test_pvp.py) — 2026-12-03
| # | Test | Natija |
|---|---|---|
| 1 | Bo'sh: "Join the Battle", ro'yxatda "Place Bet", taymer WAITING | ✅ (tuzatildi: "Be the first to join!" / "Waiting for other players…" matnlari originalda yo'q) |
| 2 | Tikish paneli nav ustida yopishgan, ro'yxat ostidan o'tadi | ✅ (tuzatildi: panel ro'yxat ostida qolib, ekrandan chiqib ketardi) |
| 3 | Qo'shilish: balansdan yechiladi, tugma "Increase Your Bet", 00:20 pill | ✅ (tuzatildi: "Increase") |
| 4 | Aylanish: tugma o'chirilgan (matn o'zgarmaydi), LIVE, 8.8 s egri | ✅ (tuzatildi: "Spinning…", 7 s) |
| 5 | Winner oynasi +10.1 s da, ertaroq emas; o'zi yutsa "You", summa = sovrin | ✅ (tuzatildi: mahalliy rejimda oyna umuman chiqmasdi — #pvWM CSS da yashirilgan edi) |
| 6 | To'lov (yutganda pot) | ✅ |
| 7 | To'la plitka: fon PNG + rang chizig'i (oldin rang chizig'i havoda suzib yurardi) | ✅ |
| — | Konsol xatolari | 0 |
Server: PvP aylanish fazasi 8 s → 10.1 s (bot.py PVP_SPIN_TIME), aks holda keyingi raund animatsiya tugamasdan boshlanardi.

## TvT (tools/test_tvt.py) — 2026-12-03
| # | Test | Natija |
|---|---|---|
| 1 | Bo'sh: "Join Ice" / "Join Fire" | ✅ |
| 2 | Qo'shilish: balansdan yechiladi, "Add to Ice" | ✅ |
| 3 | O'z qatori ro'yxatda birinchi, ajratilgan (409.mp4 9:19) | ✅ (tuzatildi: summa bo'yicha saralanardi) |
| 4 | Raund oxirida overlay/toast yo'q | ✅ (tuzatildi: "Your team won! 🏆" overlay va "Your team lost" toast originalda yo'q) |
| 5 | Natija varag'i arenadagi "… wins" dan +1.57 s keyin (409.mp4 9:25.42 → 9:26.99) | ✅ (tuzatildi: umuman ochilmasdi) |
| 6 | Varaq: "Ice/Fire wins!", "You" kartasi (+/−), Payouts / Losses | ✅ |
| 7 | To'lov (yutsa ikki baravar, yutqazsa 0) | ✅ (ikkala natija sinaldi) |
| — | Konsol xatolari | 0 |
