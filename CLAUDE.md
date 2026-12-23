# Arab tili — Ibrohimov lug'ati (Akbarali Umar Til Markazi)

Arab tili lug'ati va mashqlari sayti. Egasi bilan muloqot **o'zbek tilida**.

## Tuzilishi

- `deploy/` — saytning o'zi (Cloudflare Pages). **Manba kod yo'qolgan, build yo'q:** tayyor fayllar to'g'ridan-to'g'ri tahrirlanadi.
  - `index.html` — bosh sahifa: lug'at (VOCAB), qidiruv, mashqlar (MANBA/MTUR), guruh, «Mening lug'atim», «Do'stlar bilan o'yin» formasi
  - `fel.html` — fe'l tuslash
  - `jonli.html` — jonli test (talaba tomoni), xona egasi paneli
  - `ustoz.html` — ustoz / admin kabineti
  - `_worker.js` — server (ES module, `export default {fetch}`)
  - `versiya.json`, `sw.js`, `manifest.json`, rasmlar
- `tools/` — testlar (Node). `emul.js` — worker'ni Node'da ishga tushiradi (D1 → node:sqlite, KV → xotira, Telegram → `s.telegram` ga yoziladi).

## Server

- KV `env.DB` (natijalar, to'lov ruxsati `pay:+998…`, lug'at yamog'i `lugat:yamoq`), D1 `env.BAZA` (guruhlar, o'yinlar, sozlama va h.k.).
- Sxema o'zi yaratiladi: `baza(env)` ichida `SXEMA` (CREATE TABLE IF NOT EXISTS) va `USTUNLAR` (ALTER, takror ustun xatosi yutiladi).
- Yo'llar: `/api/g/*` guruh va kabinet (`guruhApi`), `/api/o/*` jonli o'yin (`oyinApi`), `/api/c/*` chat, `/api/lugat` lug'at yamog'i, `/api/natija` natija/hodisa qabul qilish.
- Admin kirishi: login `admin`, parol — Cloudflare'dagi `KABINET_PAROL`. Admin endpointlari `if (!admin) return faqatAdmin();` dan keyin.
- Sozlamalar `sozlama` jadvalida (kalit, qiymat): `xona_ruxsat`, `xona_kun`, `xona_sig`, `xona_soat`, `xona_reyting`.

## Asosiy bo'limlar

- **Jonli test:** vaqt jadvali `t0` dan hisoblanadi (`oyinFaza`); pauza — `o.pauza`, davom etganda `t0` suriladi; savollar orasidagi vaqt `soz.R`.
- **Do'stlar bilan o'yin (xona):** `soz.xona=1`, `soz.egasi` — egasining `oid` (boshqarish kaliti). Natija `natijalar` ga bo'lim «Do‘stlar bilan» bilan yoziladi va reytingga kirmaydi (admin yoqmasa); botga faqat 1–2–3-o'rin boradi.
- **Mening lug'atim:** so'zlar `localStorage` `au_lugatim_v1` + zaxira `shaxsiy_lugat` (tel bo'yicha). Mashqlar `MANBA.tur === 'shaxsiy'`; natijasi reytingga yuborilmaydi.
- **So'z taklifi:** `soz_taklif` jadvali → admin «So‘z takliflari» tabi → qabul qilinsa `lugat:yamoq.qosh` ga qo'shiladi.
- **Grammatika o'yinlari:** bosh sahifadagi `#gramKarta` → `auGramOch()` alohida saytni (`https://grammatikoyin.pages.dev`) to'liq ekranli iframe'da (`#gramOyna`) ochadi; yopilganda iframe saqlanadi, telefonning «orqaga» tugmasi yopadi (`history.pushState`). Test: `tools/gram-ui.js`.
- **Kitobdagi gaplar («💬 Gaplar»):** `deploy/gaplar.js` (alohida fayl, `index.html` uni `gaplar.js?v=<AU_VERSIYA>` qilib yuklaydi; zip ro'yxatida bor). `GAPLAR[qism] = [{n, ar, uz}]` — `ar` kitobdagidek harakatsiz, `k` — suhbatda kim gapiradi, `t:1` — o'zbekchadan arabchaga mashq (arabchasini dastur yozgan, `joyi()` da belgilanadi) (suhbat raqami = kitobdagi replika), `uz` — 20–23-qismlarniki dastur qilgan tarjima (ustoz tekshiradi). Har savolda kitobdagi joyi (`joyi()`: «529-mashq, 1-gap») va tarjimasi ko'rsatiladi. Mashqlar: `tuzish`, `boshjoy`, `tarjima`, `tf` (oxirgi ikkisi `uz` bo'lgan gaplar uchun). O'xshash variantlar avtomatik (`oxshash`, `variantlar`): so'z shakli bo'yicha, bir so'zning boshqa shakli va atoqli otlar (`NOMLAR`) va bir o'zakdagi so'zlar (`ozak`: olmosh/qo'shimcha olib tashlanadi) olinmaydi. Natija `localStorage` `au_gaplar_v1` da, reytingga yuborilmaydi. Hozircha 20–23-qismlar (yangi qism: `GAPLAR[N]`, `MATN[N]`, yangi atoqli otlarni `NOMLAR` ga). Test: `tools/gaplar-ui.js`.
- **Talabani guruhga biriktirish (admin):** kabinet tabi «➕ Talabani guruhga» → `foydalanuvchi-qidir?q=` (ism/familiya/telefon: `azolar`, `natijalar`, KV `user:<tel>`) va `azo-biriktir` ({tel, guruh_id}) — so'rovsiz, darhol `tasdiqlangan`. Test: `tools/biriktir-ui.js`.
- **Ustoz telefoni:** ustoz (admin va sardor emas) kabinetga faqat telefon raqami bilan kiradi: `kirish` `{login, parol, tel}` — tel bo'lmasa `telKerak`, sessiya ochilmaydi; raqam `ustozlar.tel` (`tel_vaqt`) ga yoziladi. Oldin kirib qolgan, raqami yo'q ustozga `kabinet` `telKerak` qaytaradi → `#eTel` ekrani → `mening-tel`. Admin «Ustozlar» tabida ko'radi. Test: `tools/ustoz-tel-ui.js`.
- **To'lov boti qaydi:** to'lov botiga kelgan har chek/xabar KV `chek:<vaqt>:<suhbat>` (90 kun, `yetdi` — asosiy adminga yetdimi) ga yoziladi; yetmasa murojaat boti orqali admin va yordamchilarga ogohlantirish ketadi. `/api/bot-holat?key=…` da `tolov_kelganlar` va eski `tolov_yetkazilganlar` (`jv:tolov:*` kalitlari, vaqti KV muddatidan). Test: `tools/tolov-bot.js`.
- **Universitet taklifi / ustozlik so'rovi:** `universitetlar`, `ustoz_sorov` jadvallari, admin tasdiqlaydi.

## Har o'zgarishdan keyin

1. Versiyani yangilash — **uchala joyda bir xil**: `window.AU_VERSIYA` (`index.html`, `fel.html`) va `versiya.json` dagi `v`.
2. Foydalanuvchiga ko'rinadigan yangilik bo'lsa — `YANGILIKLAR` massiviga yozuv (`index.html` va `fel.html` da bir xil).
3. Testlar: `node tools/<nom>.js` (UI testlari Playwright bilan, global `npm root -g` dan). Barchasi «hammasi joyida» deb tugashi kerak.
4. Saytga yuklash uchun zip: `node tools/zip.js` → `saytga-yuklash.zip` (har doim **to'liq**, qisman yuklash saytni buzadi). Skript versiyalar mosligini tekshiradi va bot tokenini `sirlar.json` dan qo'yadi.

## Xavfsizlik

- **Repo ochiq (public).** Natijalar botining tokeni va `CHAT_ID` kodda yo'q (`_worker.js` da `''`): ular `sirlar.json` da (gitignore'da, `{"BOT_TOKEN","CHAT_ID"}`) yoki Cloudflare muhit o'zgaruvchilarida turadi. **Hech qachon tokenni kodga, testga yoki commit'ga yozmang.**
- `sirlar.json` yo'q bo'lsa (yangi sessiya), `tools/zip.js` tokensiz zip yasaydi — egasidan so'rang: Cloudflare'da `BOT_TOKEN` va `CHAT_ID` berilganmi; berilmagan bo'lsa bot jim qoladi (sayt ishlayveradi).
- `ADMIN_KEY` sahifa kodida ham ko'rinadi (saytda hammaga ochiq) — muhim amallarni unga ishonib qilmaslik (admin sessiyasi orqali).
- `TOLOV_BOT_TOKEN`, `MUROJAAT_BOT_TOKEN`, `TASHRIF_BOT_TOKEN`, `KABINET_PAROL` — faqat Cloudflare Secrets'da, repoga yozilmaydi.
- Zip fayllar (`.gitignore` da) va APK imzo kaliti commit qilinmaydi.
- Saytda parol yo'q: talaba telefon raqami bilan taniladi.
- Mualliflik huquqi bor musiqa (masalan, Kahoot) qo'shilmaydi — kuylar kodda yaratiladi (`OyinOvoz`).
