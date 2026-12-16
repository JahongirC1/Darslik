/* Admin: istalgan foydalanuvchini guruhga biriktirish + chat tugmasi pastki havolalarni yopmasligi.
   Ishlatish: node tools/biriktir-ui.js [rasmlar-papkasi]                                        */
const path = require('path'), { execSync } = require('child_process');
const { chromium } = require(path.join(execSync('npm root -g').toString().trim(), 'playwright'));
const { ishgaTushir, sqliteD1 } = require('./emul.js');
const OUT = process.argv[2];
let xato = 0;
const ok = (n, v) => { if (!v) xato++; console.log((v ? '  ✓ ' : '  ✗ ') + n); };
const rasm = async (p, n) => { if (OUT) { await p.waitForTimeout(300); await p.screenshot({ path: path.join(OUT, n), fullPage: false }); } };
(async () => {
  const BAZA = sqliteD1();
  const s = await ishgaTushir({ env: { BAZA, KABINET_PAROL: 'Bosh-Parol-2026' } });
  const U = s.url, db = BAZA._db;
  await fetch(U + 'api/g/guruhlar');
  // ikkita guruh; talaba hech qaysiga so'rov yubormagan, faqat natija topshirgan
  db.prepare(`INSERT INTO guruhlar (nom, kurs, univ) VALUES ('2428', 3, 'jtu'), ('2520', 2, 'jtu')`).run();
  db.prepare(`INSERT INTO natijalar (tel, ism, familiya, vaqt, bolim, mashq, togri, jami) VALUES ('+998901234567', 'Bekzod', 'Rahimov', '2026-12-01', '1-qism', 'test', 8, 10)`).run();
  const g2520 = db.prepare(`SELECT id FROM guruhlar WHERE nom = '2520'`).get().id;

  console.log('Server:');
  const kir = await (await fetch(U + 'api/g/kirish', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ login: 'admin', parol: 'Bosh-Parol-2026' }) })).json();
  const H = { Authorization: 'Bearer ' + kir.token, 'Content-Type': 'application/json' };
  const q1 = await (await fetch(U + 'api/g/foydalanuvchi-qidir?q=rahim', { headers: H })).json();
  ok('ism bo‘yicha topildi (natijalardan), guruhi yo‘q', q1.ok && q1.topildi.length === 1 && q1.topildi[0].tel === '+998901234567' && !q1.topildi[0].guruh);
  const q2 = await (await fetch(U + 'api/g/foydalanuvchi-qidir?q=' + encodeURIComponent('90 123 45'), { headers: H })).json();
  ok('telefon raqamining bir qismi bo‘yicha ham topiladi', q2.ok && q2.topildi.length === 1);
  const yoq = await (await fetch(U + 'api/g/azo-biriktir', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ tel: '+998901234567', guruh_id: g2520 }) })).json();
  ok('admin bo‘lmasa biriktirib bo‘lmaydi', !yoq.ok && db.prepare('SELECT COUNT(*) AS n FROM azolar').get().n === 0);

  const b = await chromium.launch(), jx = [];
  const sahifa = async () => { const p = await (await b.newContext({ viewport: { width: 390, height: 844 } })).newPage();
    p.on('pageerror', e => jx.push(e.message)); p.on('dialog', d => d.accept()); return p; };

  console.log('Admin kabineti:');
  const A = await sahifa();
  await A.goto(U + 'ustoz.html'); await A.fill('#kLogin', 'admin'); await A.fill('#kParol', 'Bosh-Parol-2026'); await A.click('#kBtn');
  await A.waitForTimeout(1500);
  ok('«➕ Talabani guruhga» tabi bor', await A.isVisible('.tab:has-text("Talabani guruhga")'));
  await A.click('.tab:has-text("Talabani guruhga")'); await A.waitForSelector('#birQ');
  await A.fill('#birQ', 'Bekzod'); await A.waitForSelector('#birG0', { timeout: 5000 });
  ok('topilgan foydalanuvchi: «guruhi yo‘q»', /Bekzod Rahimov/.test(await A.textContent('#birNat')) && /guruhi yo‘q/.test(await A.textContent('#birNat')));
  await A.click("#birNat .amal button");
  ok('guruh tanlanmasa ogohlantiradi', /Guruhni tanlang/.test(await A.textContent('#birX0')));
  await A.selectOption('#birG0', String(g2520)); await rasm(A, 'b1-qidiruv.png');
  await A.click("#birNat .amal button"); await A.waitForTimeout(1200);
  const az = db.prepare('SELECT * FROM azolar WHERE tel = ?').get('+998901234567');
  ok('bazada: 2520-guruh, tasdiqlangan, ismi bilan', az && az.guruh_id === g2520 && az.holat === 'tasdiqlangan' && az.ism === 'Bekzod' && az.tasdiqlagan === 'Admin');
  ok('jadvalda yangi guruhi va «qo‘shildi» xabari', /2520/.test(await A.textContent('#birNat')) && /qo‘shildi/.test(await A.textContent('#birNat')));
  await rasm(A, 'b2-biriktirildi.png');
  // boshqa guruhga ko'chirish ham shu yerda
  await A.selectOption('#birG0', String(db.prepare(`SELECT id FROM guruhlar WHERE nom = '2428'`).get().id));
  await A.click("#birNat .amal button"); await A.waitForTimeout(1000);
  ok('boshqa guruhga ko‘chirsa ham bo‘ladi', db.prepare('SELECT g.nom FROM azolar a JOIN guruhlar g ON g.id = a.guruh_id WHERE a.tel = ?').get('+998901234567').nom === '2428');

  console.log('Talaba sahifasi:');
  const T = await sahifa();
  await T.addInitScript(() => {
    localStorage.setItem('au_user_v1', JSON.stringify({ ism: 'Bekzod', familiya: 'Rahimov', tel: '+998901234567', sana: '2026-09-01' }));
    localStorage.setItem('au_ruxsat_v1', JSON.stringify({ tel: '+998901234567', ruxsat: true, tur: 'tolov' }));
    localStorage.setItem('au_yangilik_v1', '9999-99-99');
  });
  await T.goto(U + 'index.html'); await T.waitForTimeout(1500);
  const men = await (await fetch(U + 'api/g/men?tel=%2B998901234567')).json();
  ok('talabaning «guruhim»i: 2428, tasdiqlangan', men.azo && men.azo.guruh === '2428' && men.azo.holat === 'tasdiqlangan');
  // chat tugmasi pastki havolalarni yopmasin: sahifa oxirigacha tushganda «guruhim» tugmaning ostida qolmaydi
  await T.evaluate(() => window.scrollTo(0, document.body.scrollHeight)); await T.waitForTimeout(400);
  const ust = await T.evaluate(() => {
    const c = document.getElementById('chatBtn'), havola = [...document.querySelectorAll('span')].filter(x => /^(guruhim|chiqish|yangiliklar)$/.test(x.textContent.trim()) && x.offsetParent);
    if (!c || !havola.length) return null;
    const r = c.getBoundingClientRect();
    return havola.every(h => { const q = h.getBoundingClientRect(); return q.bottom <= r.top || q.top >= r.bottom || q.right <= r.left || q.left >= r.right; });
  });
  ok('pastdagi havolalar (guruhim, chiqish…) chat tugmasi ostida qolmaydi', ust === true);
  await rasm(T, 'b3-pastki.png');

  ok('sahifalarda JS xatosi yo‘q', !jx.length); if (jx.length) console.log(jx);
  await b.close(); s.yop && s.yop();
  console.log(xato ? `\n${xato} ta xato` : '\nhammasi joyida');
  process.exit(xato ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1); });
