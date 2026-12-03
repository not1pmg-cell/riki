# RIKI ↔ Epic Gift — ekranma-ekran solishtirish

Asos: telefon kadrlari `frames2/*` (588×1280 → 390 css, Telegram sarlavhasi src 0–122 kesilgan). Desktop kadrlari `frames/*` faqat telefonda yo'q holatlar uchun (desktop UI ~1.176× kichikroq — o'lchovlar telefon masshtabiga o'tkaziladi).
Vosita: `python3 tools/compare.py <ekran>` → `compare/<ekran>.png` (original | RIKI | diff heatmap). Diff = blur 1.2 px dan keyin piksel farqi > 60 bo'lgan ulush (header avatar/balans kabi dinamik joylar maskalangan).
Davom ettirish: shu jadvaldagi ⚠️/❌ qatorlardan boshlanadi.

## Statik holatlar

| Ekran | Original kadr | Diff % | Holat | Qolgan farq |
|---|---|---|---|---|
| home | frames2/01_home.png | 19.2% | ⚠️ | Free24 cooldown holati mock qilinmagan; Live lenta mock TON plitkalari |
| upgrade | frames2/26_upgrade_select_target.png | 9.2% | ⚠️ | kadrda sovg'a tanlangan (Mousse Cake), bizda bo'sh; dial ±3 px |
| mines | frames2/31_mines_cashout.png | 14.6% | ⚠️ | kadr o'yin holatida (Cash Out, ochilgan plitka); ochilgan plitka/bomba san'ati PNG emas |
| pvp | frames2/18_pvp_place_bet_empty.png | 9.2% | ⚠️ | kafel matni RIKI GIFT; o'yinchilar bilan holat (frames/19) qilinmagan |
| tvt | frames/06_tvt_countdown.png | 28.6% | ⚠️ | desktop kadr (scrollbar 380px); halqa sariq (ko'rsatmangiz) |
| playhub | frames2/30_playhub.png (eski joylashuv — yangi videoda Race kartasi qo'shilgan, diff shuning uchun oshgan) | 17.2% | ⚠️ | Crafts kartasi desktopdan; Live lenta mock |
| rocket_wait | frames2/13_rocket_waiting_5.png | 35.3% | ⚠️ | kadrda bet oynasi ochiq; Rocket sahifasi alohida o'lchanadi |
| spins | frames2/34_spins.png | 37.8% | ⚠️ | plitkalar ochilgan holatda; Buy Features/Double Chance kartalari |
| plinko | frames2/37_plinko.png | 33.1% | ⚠️ | piramida o'lchami, Easy/Medium/Hard tugmalari |
| dice | frames2/39_dice.png | 25.1% | ⚠️ | slayder, maydonlar o'lchami |
| crafts | frames2/43_crafts_mode.png | 18.4% | ⚠️ | slotlar, rejim kartalari |
| profile | frames2/48_profile.png | 34.6% | ⚠️ | VIP kartasi, Guest/anonim holat |
| leader | frames2/54_earn.png (kadr nomi xato — aslida Leaderboard) | 9.5% | ⚠️ | qator o'lchamlari, top-3 |
| earn | frames2/55_earn_daily_tasks.png | 21.2% | ⚠️ | vazifalar ro'yxati |
| invite | frames2/60_my_invites.png | 7.7% | ⚠️ | taklif kartasi |
| backpack | frames2/62_backpack_items.png | 22.6% | ⚠️ | bo'sh/to'la holat |
| topup | frames2/65_topup_transfer.png | 12.9% | ⚠️ | TON/Stars tablari |
| pvphub | frames2/14b_pvphub_loaded.png | 29.4% | ⚠️ | kartalar, leaderboard (1d948fe) |
| Boxes (02–09), PvP tarix/g'olib/detallar (16,17,19,20), TvT tarix/fair (23,24), Upgrade natija (28,29), Spins/Plinko/Dice/Crafts qo'shimcha holatlari, VIP/til (49–52), Earn tablar (55–58), My invites (60), Backpack items/withdraw (62,70), Top Up Stars/Transfer (64–69), VIP box (71) | frames2 | — | ❌ | navbatda |

## Harakatlar (motion)

| Ekran | Harakat | Vaqt farqi | Pozitsiya farqi | Holat |
|---|---|---|---|---|
| Rocket | countdown, uchish, iz, portlash | ±1 kadr (oldingi o'lchov, 409.mp4) | ±2 px | ✅ (compare/rocket_strip.png) |
| Upgrade | igna aylanishi → natija | o'lchanmagan | — | ❌ |
| PvP | g'ildirak idle aylanishi (4.8°/s), strip sekinlashuvi | idle ✅, strip ❌ | — | ⚠️ |
| TvT | countdown halqasi, to'p, natija | o'lchanmagan | — | ❌ |
| Qolganlari | — | — | — | ❌ |

## UNCLEAR (videoda ko'rinmaydi — taxmin qilinmadi)
1. Mines oltin chip qiymati: n=3 → 560.62x (k=21), n=1 → 24.37x (k=24). Qoida aniq emas; hozir n>1 da safe−1 ishlatilgan.
2. Pastki menyu faol tugmasi: telefon kadrlarida o'yin ekranlarida binafsha (frames2/18, 31). Siz kulrang dedingiz — kulrang qilindi.
3. TvT countdown halqasi rangi: desktop kadrda binafsha #9573e0; siz sariq dedingiz — sariq #f9bd23.
4. TvT tugmalari (hech kimga qo'shilmagan holat) — kadr yo'q; ko'rsatmangiz bo'yicha Join Ice ko'k-feruza, Join Fire olovrang.
5. TvT ice > 20% bo'lgandagi muz san'ati — kadrlar faqat 6–20% ni ko'rsatadi.
6. PvP qo'lqoplar harakati (bo'sh holatda) — statik kadr.
7. Earn qizil badge — kadrlarda ko'rinmadi.

## Eslatma: kadr nomlari
frames2/53 = Profile, 54 = Leaderboard (qatorlar), 55 = Earn daily, 59 = Wealth ro'yxati, 60 = Invite + "How referral works", 62 = Backpack (sovg'alar), 65 = Top Up Transfer.

## Savol (pul mantiqi)
Backpack: originalda "Sell for 95.29" = sovg'a narxi (100%). Bizda server 95% to'laydi (wallet.py SELL_RATE = 0.95) va "Sell for 90.53" ko'rinadi. 1:1 uchun SELL_RATE = 1.0 kerak — tasdiqlang.

## RACE (yangi o'yin — Screen_Recording_2026-11-27_145037.mp4)
compare/race.png — Betting | Live | Result | History (original vs RIKI)

| Qism | Holat | Izoh |
|---|---|---|
| Config / koeffitsiyent / vaqtlar | ✅ | Fairness oynasidagi Config bilan bir xil. **Config hash biznikida ham `85ab5034d7…` — originalnikiga bayt-ma-bayt mos** |
| Provably fair | ✅ | SHA-256(serverSeed:roundId:configHash) majburiyat; HMAC-SHA256(serverSeed, roundId:configHash:counter), 48-bit, rejection sampling, og'irlik 1e6/k. Brauzerda tekshiriladi (sinov: to'g'ri → ✓, buzilgan tartib → ✕) |
| Trek, banner (o'rmon/shahar), yo'laklar, iz, toj, marra, GO! | ⚠️ | PNG kadrlardan. Sprite'lar — sovg'a rasmlari (CDN), offline'da kadr kesimi |
| Countdown halqa 12→4, katta 3-2-1 | ⚠️ | vaqt o'lchangan (1.0 s/raqam, 0.7 s ko'rinadi, 1.0→0.75 masshtab) |
| GO! | ⚠️ | 24.10–24.50 s: masshtab 0.72→1.0, cho'qqi 24.27 |
| Poyga harakati | ⚠️ | Lider progressi o'lchangan jadval (g'olib 7.75 s da marrada); quvib o'tishlar deterministik (round ID dan) |
| Kartalar, o'rinlar (1st–6th), tanlangan yo'lak rangi | ⚠️ | |
| Natija oynasi, tarix, tafsilotlar, Fairness, How it works, All bets, Bet gifts | ⚠️ | |
| Play Hub kartasi | ⚠️ | statik kadr; kartadagi mini-poyga animatsiyasi UNCLEAR |

UNCLEAR (Race): banner mavzusi qoidasi (o'rmon/shahar — raundga qarab tasodifiy qilindi); Play Hub kartasidagi animatsiya to'liq sikli (videoda kursor bilan yopilgan); "All bets" oynasi videoda ko'rinmadi; "Leaderboard multiplier" ma'nosi.

## MINES — qayta qurildi (409.mp4 62–89 s)
Har bir element kadrlardan: 62.5 (bo'sh), 68.0 (miqdor, fokus), 69.6 (raund boshlandi), 70.2 / 72.0 / 75.6 (Cash Out), 75.8–77.6 har kadr (mina), 81.0 (minalar soni), frames/55 (yutuq, desktop).

| Holat | Kadr | Diff | Holat |
|---|---|---|---|
| Bo'sh | 62.5 | 3.3% | ✅ (farq: header — avatar/balans, nav Home rangi*) |
| Miqdor kiritilgan (fokus) | 68.0 | 4.0% | ✅ |
| Cash Out | 72.0 | 4.7% | ✅ |
| Mina (qizil) | 76.3 | 6.4% | ✅ |
| Yutuq | frames/55 (desktop masshtab) | — | ⚠️ konfetti va davomiylik UNCLEAR |

| Harakat | Vaqt farqi | Pozitsiya | Holat |
|---|---|---|---|
| Kristal ochilishi | 1 kadr (≤50 ms) | — | ✅ |
| Mina: qizil katak → nur → chaqnash → 2 to'lqin → 0.92 s da tiklanish | ±1 kadr (compare/mines_boom_strip.png) | ±2 px | ✅ |
| Chiplar siljishi (joriy chip 3-o'ringa) | o'lchanmagan | — | ⚠️ |

\* Nav: videoda o'yin ekranlarida Home binafsha; siz kulrang dedingiz — kulrang qoldirildi.

UNCLEAR (Mines): oltin chip qiymati qoidasi; yutuq holati qancha turadi va konfetti; Cash Out tugmasidagi sovg'a rasmi qaysi sovg'a (eng yaqin narx olindi); History va How it works oynalari hali kadr bilan solishtirilmagan.

## ROCKET — qayta qurildi (408.mp4 4:42–5:05, 409.mp4 10:22–10:56)
| Ekran | Kadr | Diff | Holat |
|---|---|---|---|
| Kutish (sanoq, BET chip, bo'sh ro'yxat PNG ikonka) | frames5/r_280.0 | 6.4% | ✅ |
| Uchish, tikishsiz (Stellar Rocket, iz egri chizig'i) | frames5/r_282.0 | 13.0% | ⚠️ sovg'a rasmi CDN (sinovda internet yo'q) |
| Uchish, tikish bilan (Cash Out, qatorlar) | frames5/r_299.0 | 12.4% | ⚠️ avatar fotolari / sovg'a rasmlari |
| Portlash (2.21x yashil, qizil/yashil qatorlar) | frames5/r_302.0 | 12.0% | ⚠️ shu sabab |
| Place bet — Gifts (tanlovsiz) | frames6/t_647.6 | 8.3% | ✅ |
| Place bet — Gifts (tanlangan) | frames6/t_648.0 | 9.3% | ✅ |
| Place bet — TON | frames6/t_648.4 | 5.0% | ✅ (kadrda tab 1 kadr kech yangilangan) |

| Harakat | Original | RIKI |
|---|---|---|
| Sanoq raqami | har 1000 ms, rang 5→1 ko'k/yashil/to'q sariq/qizil | bir xil |
| Portlash → matn | portlash sprite ~0.6 s, bo'sh ~0.5 s, matn ≈1.17 s da | bir xil (crashAt dan hisoblanadi) |
| Iz uchi x(t) | 1.60x → 75 px, 6.81x → 251 px | 21.6 + 18.3·(t−1.38)^1.042 (xato ≤2 px) |
| Tab almashishi | 1 kadr (≈45 ms), slayd yo'q | darhol |
| Cash Out dan keyin | tugma darhol "Place bet" ko'k | bir xil |

UNCLEAR (Rocket): portlash matni rangi 5–10x oralig'ida (faqat 1.20/1.48 ko'k, 2.21 yashil, 80.03 to'q sariq ko'rilgan);
TON tabida bo'sh miqdor bilan tugma matni ("Place 0.00 TON Bet" qilindi); Auto cashout yoqilganda chiqadigan maydon ko'rinishi;
"Rocket Reward!" oynasi — 409.mp4 da Cash Out dan keyin ko'rinmaydi, oldingi manbadan qoldirildi; qatorlar tartibi (kadrda summa bo'yicha emas).

## CASES — qayta qurildi (408.mp4 4:19–4:36, jonli skrinshot Farm Box)
| Ekran | Kadr | Diff | Holat |
|---|---|---|---|
| Black Box sahifasi | frames7/p_259.4 | 20.8% | ⚠️ sovg'a rasmlari CDN (sinovda yo'q), narxlar katalogdan |
| Balance Increased! | frames7/c_262 | 17.6% | ✅ (farq — konfetti) |
| Congratulations! | frames7/c_265.5 | 17.4% | ✅ (farq — konfetti, rasm) |
| Not This Time | frames2/05 | 19.6% | ✅ |
| Uy — qutilar to'ri | frames7/c_272 | — | ✅ tartib/narx |

| Harakat | Original | RIKI |
|---|---|---|
| Ochish → Processing | ≈0.5 s (server) | server javobigacha "Processing..." |
| Lenta aylanishi | ≈750 ms (4:20.67–4:21.41) | 760 ms |
| To'xtash → oyna | +80 ms | +80 ms |

UNCLEAR (Cases): balans plitkasining lentadagi ko'rinishi; "Sell for" — 95% (orqa xalta bilan bir xil) yoki to'liq qiymat; daily box aylanish vaqti; Farm sahifasi originalda aylantirilgan holatda.

## PvP — 409.mp4 9:36–10:18
| Ekran | Kadr | Diff | Holat |
|---|---|---|---|
| Kutish, 1 bot | frames8/v_576 | see compare/pv_wait1.png | ✅ |
| Sanoq 00:19, 2 o'yinchi | frames8/v_582 | compare/pv_cd.png | ✅ |
| LIVE tasma | frames8/v_604 | compare/pv_spin.png | ⚠️ g'ildirak LIVE da aylanadi (bizda turg'un) |
| Winner oynasi | frames8/v_614 | compare/pv_win.png | ✅ |
| Bo'sh | frames8/v_618 | compare/pv_empty.png | ⚠️ originalda qo'lqoplar yo'q (oldingi desktop kadrida bor) |

| Harakat | Original | RIKI |
|---|---|---|
| Tasma aylanishi | 10:03.2–10:12.0 = 8.8 s, tezlik 52→8 | 8.8 s cubic-bezier(.109,.141,.47,.875) (≤0.7%) |
| G'olib oltin ramka | 10:12.44 (+9.2 s) | +9.2 s |
| Winner oynasi | 10:13.37 (+10.1 s) | +10.1 s |

UNCLEAR (PvP): 3+ o'yinchi ranglari (faqat #83ca12, #4f42e2 ko'rilgan); g'ildirakning LIVE dagi aylanish tezligi; "Increase Your Bet" bosilganda oyna ochiladimi yoki darhol qo'shadimi; bo'sh holatdagi qo'lqoplar.

## TvT — 409.mp4 9:19–9:32
| Ekran | Kadr | Diff | Holat |
|---|---|---|---|
| O'yin (to'p), 3 o'yinchi | frames8/t_559 | 18.0% | ✅ |
| "Ice wins!" natija varag'i | frames8/t_569 | 27.5% | ⚠️ orqa fon holati (arena "Next round in 3s") bir xil emas |

| Harakat | Original | RIKI |
|---|---|---|
| Arena "Ice wins" → natija varag'i | +1.57 s, bir kadrda (slayd yo'q) | +1.57 s |

UNCLEAR (TvT): originalda yutuq = mag'lub jamoa ulushi × 0.95 (5% komissiya) va botlar ham ulush oladi (You 30.28, Ice bot 34.66 dan 68.36 → 64.94);
serverimiz (sizning 1-dekabr o'zgarishingiz) komissiyasiz va faqat odamlarga beradi — o'zgartirmadim, qaror sizda.
"Your result" (Bet/Won GRAM kartalari, 9:32) oynasi — "You" kartasidagi › bosilganda ochilishi taxmin; qurilmadi.
Varaq faqat ishtirokchilarga ochiladi (tomoshabinlar uchun noma'lum).

## PvP / TvT — 2026-12-03 desktop yozuvi (Screen_Recording_2026-12-03_104249.mp4) bo'yicha
| Harakat | Original (o'lchov) | RIKI |
|---|---|---|
| PvP g'ildiragi kutishda | soat yo'nalishida 16.7°/s, LIVE boshlanganda ≈0.5 s da to'xtaydi; 11 katak, o'yinchilar navbat bilan, naqsh max(6,N) katakda takrorlanadi | JS bilan bir xil (oldin CSS 14 s/aylanish, statik joylashuv) |
| To'la katak | tashqi yoyda o'yinchi rangidagi chiziq; ranglar #159881 #44c6f8 #8949ef #a37df5 #7a30b6 #e0631a | bir xil |
| Taymer / LIVE pill | #4e4e4e chegara #707070 / #22332b chegara #406b5a | bir xil |
| Tasma | 90.13→102.8 = 12.67 s, yo'l jadvali (har 0.2 s) o'lchandi, ≈4122 css px; oltin +13.17 s; Winner oynasi +14.07 s | jadval bo'yicha rAF (oldingi CSS qatorida xato bor edi — tasma umuman qimirlamasdi) |
| Hub PvP kartasi LIVE | plitkalar 265 css px/s chapga oqadi, oxirgi 1.6 s sekinlashib g'olib markazda; keyin qolganlari 0.3 xira, "🏆 X won" | bir xil |
| TvT sanoq halqasi | binafsha #9372d9, ≤5 s sariq #ddb127 (raqam ham) | bir xil (oldin doim sariq) |
| TvT o'yin | 183.4→194.6 = 11.2 s; to'p ≈600 css px/s, oxirgi 3.3 s sekinlashadi; +0.4 s "Fire wins" pill (qora shaffof, #f0b070) | bir xil (oldin 7 s); server play 7.5→11.7 s |
| TvT / PvP tikish paneli | nav ustida yopishgan, kenglik ekran bo'yicha | bir xil |
UNCLEAR: 409.mp4 (telefon) da PvP tasmasi 8.8 s edi, yangi yozuvda 12.67 s — yangisi olindi. Desktop oynada g'ildirak radiusi telefondagidan boshqa — telefon o'lchovi saqlandi.
