# RIKI Mini App

[Mini App’ni ochish](https://not1pmg-cell.github.io/riki/) · [O‘rnatish va yangilash](QOLLANMA.md)

Interfeys EpicGift arxividagi tayyor React ilovasidan moslashtirilgan. Telegram foydalanuvchisi, balans, inventar va o‘yin natijalarini RIKI serveri boshqaradi.

## Ishga tushirish

GitHub Pages uchun manba sifatida `ui-from-video` tarmog‘ining ildiz papkasini tanlang. Alohida frontend build bosqichi kerak emas. Brauzerda tekshirish uchun loyiha ildizida quyidagi buyruqni bajaring.

```sh
python3 -m http.server 3000 --bind 127.0.0.1
```

[Mahalliy demo](http://127.0.0.1:3000/) balans va inventarni brauzerda saqlaydi. Demo lentasida arxivdagi namunaviy sovg‘alar bor. Boshqa o‘yinchilar, to‘lovlar, topshiriqlar va doimiy balans uchun server kerak. Botdan Mini App ochilganda server manzili avtomatik qo‘shiladi.

## Server

Avvaldan o‘rnatilgan VPS uchun yangi kodni alohida papkaga oling va o‘sha papkadan yangilang.

```sh
sudo bash deploy/update.sh
```

Skript `/opt/riki/.env`, `riki_data.json` va balans bazasini saqlaydi. Bot o‘rnatilmagan bo‘lsa, [qo‘llanma](QOLLANMA.md) bo‘yicha `deploy/install.sh` dan foydalaning. Bot tokeni faqat serverdagi `.env` faylida turadi. Oshkor bo‘lgan tokenni BotFather orqali almashtiring.

Standart avtomatik ulanish Cloudflare Quick Tunnel bilan ishlaydi. Doimiy HTTPS domenida serverdagi `PUBLIC_API_URL` va `index.html` ichida `<meta name="riki-api" content="https://api.example.com">` qiymatlarini bir xil qilib sozlang. Ulanish manzili va TON hamyonini haqiqiy to‘lovdan oldin tekshiring. Telegram Stars va TON hisob-kitoblari serverdagi kurslardan foydalanadi. Sovg‘alarni Telegram’ga chiqarish avtomatlashtirilmagan.

## Fayllar

| Fayl | Vazifasi |
|---|---|
| `assets/riki.js` va `assets/main-*.css` | Birinchi arxivdagi sahifalar va uslublar |
| `js/epic-components.js` va `assets/epic-responsive.css` | Ikkinchi arxivdan moslashtirilgan sovg‘a animatsiyasi, avatar, belgi va moslashuvchan uslublar |
| `js/bridge.js` | RIKI API ulanishi, o‘yin holati va brauzer demosi |
| `assets/crashgame/` | RIKI-Epic.zip ichidagi Svelte Rocket sahifasi, uslublari va animatsiya kutubxonalari |
| `js/rocket.js`, `js/rocket-session.js` | Rocket sahifasini ulash, RIKI serveridan raundlar va balansni olish hamda mahalliy sinov |
| `boxes.json` | 28 ta qutining tartibi, narxlari va sovg‘alari |
| `catalog.json` | Sovg‘alarning boshlang‘ich narxlari. Server yangilangan narxlarni yuklaydi |
| `bot.py`, `wallet.py`, `games.py`, `race.py`, `tasks.py` | Telegram bot, hisob-kitoblar, raundlar va vazifalar |

Arxivlar tayyor mijoz kodini o‘z ichiga oladi. Raundlar, balans va sovg‘alarni RIKI boshqaradi. EpicGift serveri arxivda yo‘q. Rocket har raundda 41 ta animatsiyadan birini tasodifiy tanlaydi. [Shu havola](https://not1pmg-cell.github.io/riki/?rocket=original#/crash) orqali ochilganda har safar `original.json` ko‘rinadi. Raund oxirida `assets/animation/crash.lottie` ko‘rsatiladi. Fayl yoki pleyer yuklanmasa, `explosion.json` zaxira sifatida ishlatiladi. Ikkala arxivda uchraydigan sahifalar uchun asosiy EpicGift ilovasi ishlatiladi. Qo‘shimcha arxivdagi boshqa botlar, reklama va kuzatuv xizmatlari ulanmagan.

## Raundlar va tikishlar

`bots.json` faylida 16 ta profil bor. Ularning identifikatorlari manfiy, ilovada `BOT` belgisi bilan ko‘rsatiladi. Standart sozlamada Rocket’da barcha 16 ta bot har raundda turli summalarni tikadi. PvP va TvT’da har raund uchun 10–16 ta bot tanlanadi. Ular 100 000 dan 300 000 gacha tikadi. TvT’da umumiy summa ikkala jamoaning tikishlarini hisobga oladi. Botlar hamyonga pul olmaydi.

Rocket va Play Hub’da o‘yinchi mavjud balansigacha tikishi mumkin. O‘yinlarning minimal summalari saqlanadi. Race’da raund 30 soniya davom etadi. Tikish uchun 15 soniya, poygaga 10 soniya, natijaga 5 soniya ajratiladi. Brauzerdagi demo oxirgi 12 ta yakunlangan raundni saqlaydi.

## Sinov

```sh
python3 -m unittest discover -s tests
node --test tests/practice.test.mjs
```

Python sinovlari vaqtinchalik SQLite bazasida ishlaydi. Node.js 22.7+ sinovlari demo botlarini va Race hisob-kitobini tekshiradi. Ular quti narxlari va rasmlari, kunlik cheklov, promo, Mines qaytarimi, Plinko taxtasi, TvT tekshiruvi hamda Race natijalarining takror hisoblanmasligini tekshiradi.


### Interfeysni tekshirish

`python3 tools/training_capture.py --viewports 360x800,390x844,430x932,1280x800` buyrug‘i 23 ta ekranni to‘rt o‘lchamda tekshiradi. Playwright va Chromium kerak. Sinovda faqat vaqtinchalik brauzer balansi ishlatiladi.

`python3 tools/audit_reference_imports.py` ikkinchi arxivni ham tekshiradi. Arxivdagi barcha 52 ta fayl va ular bevosita chaqiradigan 58 ta modul mavjud. Alohida Rooms o‘yini chaqiradigan `engine-BbJ1_0HW.js` ZIP’da yo‘q. Shu fayl qo‘shilguncha arxiv tekshiruvi xato qaytaradi. Asosiy EpicGift interfeysi bu modulni yuklamaydi.
