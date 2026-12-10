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

Playwright tekshiruvi 390×844 va 1280×800 o'lchamlarda barcha 19 marshrutni
ochdi; 17 ekranda mavjud frame bilan Pixelmatch hisoblandi, Race va Settings
uchun taqqoslash frame'i yo'q. Ma'lumot beruvchi uchta yordam modalini ochib
yopish ham tekshirildi. Qo'shimcha local smoke test Home, Play Hub va Profile
bo'ylab yurib, yuklangan art'ning 83 DOM instansiyasi, to'qqiz VIP badge va
uchta poster fallback'ni tekshirdi; rasm decode xatolari, mahalliy HTTP xatolari
yoki JavaScript runtime xatolari kuzatilmadi. Tashqi, API, wallet va payment
so'rovlari bloklandi; tikish, to'lov yoki hisobga kirish amali bajarilmadi.
