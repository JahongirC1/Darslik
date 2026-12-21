/* To'lov boti: kelgan chek/xabar qayd qilinadi (adminga yetmasa ham yo'qolmaydi),
   yetmasa murojaat boti orqali ogohlantiriladi, /api/bot-holat ro'yxatni ko'rsatadi.
   Ishlatish: node tools/tolov-bot.js                                                   */
const { ishgaTushir, sqliteD1 } = require('./emul.js');
let xato = 0;
const ok = (n, v) => { if (!v) xato++; console.log((v ? '  ✓ ' : '  ✗ ') + n); };
(async () => {
  const s = await ishgaTushir({ env: { BAZA: sqliteD1(), BOT_TOKEN: 'NAT', TOLOV_BOT_TOKEN: 'TOL', MUROJAAT_BOT_TOKEN: 'MUR', CHAT_ID: '111' } });
  const U = s.url, K = 'akbarali2026';
  const bot = (m) => fetch(U + 'api/bot', { method: 'POST', headers: { 'Content-Type': 'application/json', 'X-Telegram-Bot-Api-Secret-Token': K },
    body: JSON.stringify({ message: Object.assign({ message_id: 5, chat: { id: 777 }, from: { first_name: 'Ali', last_name: 'Valiyev', username: 'aliv' } }, m) }) });
  await bot({ text: '/start 901234567' });

  console.log('Chek adminga yetdi:');
  s.telegram.length = 0;
  await bot({ photo: [{ file_id: 'x' }], caption: 'tolov' });
  ok('asosiy adminga forward qilindi', s.telegram.some(t => /botTOL\/forwardMessage/.test(t._url) && t.chat_id === '111'));
  ok('murojaat botiga ogohlantirish yo‘q', !s.telegram.some(t => /botMUR\//.test(t._url)));

  console.log('Chek adminga yetmadi (CHAT_ID noto‘g‘ri):');
  globalThis.__tgXato = (b, u) => /botTOL\//.test(u) && b.chat_id === '111';
  s.telegram.length = 0;
  await bot({ message_id: 6, document: { file_id: 'y' } });
  globalThis.__tgXato = null;
  ok('o‘quvchi chek yubordi — server yiqilmadi, qayd qilindi', !s.telegram.some(t => /botTOL\/forwardMessage/.test(t._url) && t.chat_id !== '111'));
  const og = s.telegram.filter(t => /botMUR\/sendMessage/.test(t._url));
  ok('murojaat boti orqali adminga ogohlantirish', og.length >= 1 && /yetkazib bo‘lmadi/.test(og[0].text) && /\+998901234567/.test(og[0].text));

  console.log('/api/bot-holat:');
  const h = await (await fetch(U + 'api/bot-holat?key=' + K)).json();
  const k = h.tolov_kelganlar || [];
  ok('ikkala chek ro‘yxatda (eng yangisi birinchi)', k.length === 2 && k[0].yetdi === false && k[1].yetdi === true);
  ok('ism, telefon, turi, xato sababi', k[0].kim === 'Ali Valiyev' && k[0].tel === '+998901234567' && k[0].turi === 'chek' && /chat not found/.test(k[0].xato));
  const y = h.tolov_yetkazilganlar || [];
  ok('yetkazilganlar (javob xaritasidan) — vaqti va kimdan', y.length === 1 && y[0].admin === '111' && y[0].kim === 'Ali Valiyev' && /UTC/.test(y[0].vaqt));
  ok('oxirgi xabar ko‘rinadi', h.tolov_oxirgi_xabar && h.tolov_oxirgi_xabar.turi === 'fayl');
  console.log('/api/natija (sinov xabari):');
  s.telegram.length = 0;
  const g1 = await fetch(U + 'api/natija');
  ok('kalitsiz ochilsa — 403, botga xabar ketmaydi', g1.status === 403 && !s.telegram.some(t => /Ulanish tekshirildi/.test(t.text || '')));
  const g2 = await (await fetch(U + 'api/natija?key=' + K)).json();
  ok('kalit bilan — sinov xabari ketadi', g2.ok && s.telegram.some(t => /Ulanish tekshirildi/.test(t.text || '')));
  s.close();
  console.log(xato ? `\n${xato} ta xato` : '\nhammasi joyida');
  process.exit(xato ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1); });
