# `yuklanganlar` integratsiyasi

Manba papkasi rekursiv tekshirildi; har bir fayl bo'yicha asl yo'l, turi,
hajmi, RIKI'dagi manzili, integratsiya holati, dependency tekshiruvi yoki
aniq chiqarib tashlash sababi
[`yuklanganlar_manifest.json`](yuklanganlar_manifest.json) faylida bor.
Manifestni qayta yaratish:

```powershell
python tools\integrate_uploaded_assets.py "C:\Users\Flex 5\Downloads\yuklanganlar"
```

## Natija

| Ko'rsatkich | Natija |
|---|---:|
| Rekursiv topilgan fayl | 170 |
| Vizual fayl | 136 (111 raster, 24 SVG, 1 TGS) |
| Import qilingan yangi vizual fayl | 101 |
| RIKI ichida SHA-256 bo'yicha aynan bir xil bo'lgani uchun qayta ishlatilgan | 35 |
| Faol RIKI ekranlariga ulangan source vizual qatorlari | 54 |
| Hozircha ulanmagan source vizual qatorlari | 82 |
| Xavfsiz integratsiya uchun chiqarib tashlangan | 34 |
| Manbada mahalliy shrift / audio / video | 0 / 0 / 0 |

Yangi assetlar `assets/imported/yuklanganlar/epicgift.app/assets/` ostida
saqlanadi; shu sababli ular manbaning nisbiy katalog tuzilishini saqlaydi va
RIKI'ning mavjud fayllarini ustidan yozmaydi. Uploaderdagi uchta tegishli
home-card rasmi Play Hub videolarining poster fallback'i bo'ldi; MP4 animatsiya
manbalari o'zgartirilmadi. Manbada mos art mavjud bo'lgan home qutilari va Free
kartalari shu artga o'tkazildi. VIP ekranida yetti darajaning yuqori
aniqlikdagi diamond rasmlari ishlatiladi. Mos keluvchi `Epic` quti rasmi
bo'lmagani uchun u RIKI'ning avvalgi assetidan foydalanishda davom etadi.

Race ekranida barcha 11 tasdiqlangan mavzu SVG banneri theme allowlist orqali
ulanadi (`city` eski qiymati `day-city` ga moslanadi). Manbadagi Plush Pepe,
Resistance Dog va Jolly Chimp WEBP rasmlari mavjud runner tasvirlari yuklanmasa
fallback sifatida ishlatiladi; Race yordam oynasida esa `how-to/pepe.png`
mos art sifatida ko'rsatiladi. API javobisiz timer va tikish tugmasi faol
ko'rinmaydi: ulanish holati aniq ko'rsatiladi va tikish o'chiriladi.

Spins multiplikator tokenlari manbadagi `crystal1.png` kristall ikonkasidan
foydalanadi. Play Hub'dagi byte-identical uchta hashed home-card nusxasi ham
faol canonical poster assetlari orqali xizmat ko'rsatadi.

TGS fayli mahalliy asset sifatida saqlandi; u 512×512, 60 FPS, 3 soniya va
10 qatlamli, tashqi rasm dependency'si yo'q. Unga mos, tasdiqlangan animatsion
joy RIKI ekranlarida aniqlanmagani sababli o'yin oqimiga ulanmagan.

## Manba dependency va xavfsizlik

Manbadagi 20 JS/MJS faylning 40 ta nisbiy importi statik tekshiruvda
40/40 topildi; bitta production CSS faylining 1 ta nisbiy `url()` manzili
1/1 topildi. Ikki production HTML snapshotidagi mahalliy `src`/`href`/`poster`
havolalarining 114/123 tasi topildi; shu sahifalar hamda ularning 9 ta
topilmagan havolasi ilovaga ko'chirilmadi. Bular statik fayl-mavjudlik
hisoblari, React bundle'ining ishga tushirilgani yoki uning barcha runtime
xatti-harakatlari ishlashiga dalil emas.

Production API/user/wallet snapshotlari va konfiguratsiya, rendered DOM,
credential o'z ichiga olgan production HTML, production bundle'lar/debug
kodi, ularga bog'liq minified CSS, uchinchi tomon DotLottie runtime va ZIP
nusxasi chiqarib tashlandi. Shu bois RIKI'ning mavjud vanilla app-shell'i,
local/demo holati va mavjud moliyaviy cheklovlari asosiy bo'lib qoladi; tashqi
backend, wallet yoki production React runtime yangi dependency sifatida
qo'shilmadi.

## Vizual tekshiruv chegarasi

Screenshot va Pixelmatch natijalari
[`VISUAL_MATCH_REPORT.md`](VISUAL_MATCH_REPORT.md) da. O'lchangan farqlar
pixel darajasidagi farqlardir, fidelity balli yoki 100% moslik da'vosi emas.
Serverga bog'liq holatlar va JavaScript animatsiyalarining vaqti screenshot
taqqoslashda tasdiqlanmagan.

Olti talab qilingan viewportda 19 marshrut Playwright bilan tekshiriladi;
Settings uchun source screenshot topilmagan, qolgan marshrutlarning source
frame taqqoslashlari alohida hisobotda. Race disconnected holatida countdown
yo'qligi va tikish tugmasi o'chganligi ham avtomatik tekshiriladi. Barcha
xavfsiz yordam oynalari screenshot qilinadi, ochish/yopish tekshiriladi.
Tashqi, API, wallet va payment so'rovlari bloklanadi; live round, tikish,
to'lov yoki hisobga kirish amali bajarilmaydi.
