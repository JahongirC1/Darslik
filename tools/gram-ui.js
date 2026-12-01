/* «Grammatika o'yinlari» — bosh sahifadagi tugma grammatikoyin.pages.dev ni
   ilova ichida (iframe) ochadi. Tashqi sayt o'rniga soxta sahifa beriladi.
   Ishlatish: node tools/gram-ui.js [rasmlar-papkasi]                       */
const path = require('path'), { execSync } = require('child_process');
const { chromium } = require(path.join(execSync('npm root -g').toString().trim(), 'playwright'));
const { ishgaTushir, sqliteD1 } = require('./emul.js');
const OUT = process.argv[2];
let xato = 0;
const ok = (n, v) => { if (!v) xato++; console.log((v ? '  ✓ ' : '  ✗ ') + n); };
const rasm = async (p, n) => { if (OUT) { await p.waitForTimeout(350); await p.screenshot({ path: path.join(OUT, n) }); } };
(async () => {
  const s = await ishgaTushir({ env: { BAZA: sqliteD1(), KABINET_PAROL: 'Bosh-Parol-2026' } });
  const b = await chromium.launch();
  const jx = [];
  const ctx = await b.newContext({ viewport: { width: 390, height: 844 } });
  await ctx.route('https://grammatikoyin.pages.dev/**', r => r.fulfill({ contentType: 'text/html; charset=utf-8',
    body: '<h1 id="g">Grammatika o\'yinlari</h1><button id="kir">Kirish</button>' }));
  const p = await ctx.newPage();
  p.on('pageerror', e => jx.push(e.message));
  await p.addInitScript(() => {
    localStorage.setItem('au_user_v1', JSON.stringify({ ism: 'Ali', familiya: 'Valiyev', tel: '+998901000001', sana: '2026-09-01' }));
    localStorage.setItem('au_ruxsat_v1', JSON.stringify({ tel: '+998901000001', ruxsat: true, tur: 'tolov' }));
    localStorage.setItem('au_yangilik_v1', '9999-99-99');
  });
  await p.goto(s.url + 'index.html'); await p.waitForTimeout(1500);
  console.log('Grammatika o‘yinlari:');
  ok('bosh sahifada tugma bor', await p.isVisible('#gramKarta') && /Grammatika o‘yinlari/.test(await p.textContent('#gramKarta')));
  ok('oldindan yuklanmaydi (iframe yo‘q)', !(await p.$('#gramOyna iframe')));
  await rasm(p, 'g1-bosh.png');
  await p.click('#gramKarta');
  await p.waitForSelector('#gramOyna.och iframe');
  const f = p.frameLocator('#gramOyna iframe');
  ok('sayt ilova ichida ochildi', await f.locator('#g').isVisible({ timeout: 5000 }).catch(() => false));
  ok('manzil to‘g‘ri', (await p.getAttribute('#gramOyna iframe', 'src')) === 'https://grammatikoyin.pages.dev/');
  ok('ichidagi tugmalar ishlaydi', await f.locator('#kir').click().then(() => true, () => false));
  ok('to‘liq ekran', await p.evaluate(() => { const r = document.getElementById('gramOyna').getBoundingClientRect(); return r.width === innerWidth && r.height === innerHeight; }));
  await rasm(p, 'g2-ochiq.png');
  await p.click('.gram-bosh button'); await p.waitForTimeout(300);
  ok('«‹ Orqaga» yopadi, bosh sahifada qoladi', !(await p.isVisible('#gramOyna')) && await p.isVisible('#home.active') && /index\.html/.test(p.url()));
  await p.evaluate(() => { document.querySelector('#gramOyna iframe').dataset.belgi = '1'; });
  await p.click('#gramKarta'); await p.waitForTimeout(300);
  ok('qayta ochilganda o‘yin saqlanadi (qayta yuklanmaydi)', (await p.getAttribute('#gramOyna iframe', 'data-belgi')) === '1');
  await p.goBack(); await p.waitForTimeout(400);
  ok('telefonning «orqaga» tugmasi oynani yopadi', !(await p.isVisible('#gramOyna')) && await p.isVisible('#home.active'));
  ok('sahifada JS xatosi yo‘q', jx.length === 0 || (console.log(jx), false));
  await b.close(); s.close();
  console.log(xato ? `\n${xato} ta xato` : '\nhammasi joyida');
  process.exit(xato ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1); });
