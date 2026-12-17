/* Ustoz kabinetiga kirishda telefon raqami so'raladi va bazada (ustozlar.tel) saqlanadi.
   Ishlatish: node tools/ustoz-tel-ui.js [rasmlar-papkasi]                                 */
const path = require('path'), { execSync } = require('child_process');
const { chromium } = require(path.join(execSync('npm root -g').toString().trim(), 'playwright'));
const { ishgaTushir, sqliteD1 } = require('./emul.js');
const OUT = process.argv[2];
let xato = 0;
const ok = (n, v) => { if (!v) xato++; console.log((v ? '  ✓ ' : '  ✗ ') + n); };
const rasm = async (p, n) => { if (OUT) { await p.waitForTimeout(300); await p.screenshot({ path: path.join(OUT, n), fullPage: false }); } };
const post = (U, yol, tana, H) => fetch(U + 'api/g/' + yol, { method: 'POST', headers: Object.assign({ 'Content-Type': 'application/json' }, H || {}), body: JSON.stringify(tana) }).then(r => r.json());
(async () => {
  const BAZA = sqliteD1();
  const s = await ishgaTushir({ env: { BAZA, KABINET_PAROL: 'Bosh-Parol-2026' } });
  const U = s.url, db = BAZA._db;
  const A0 = await post(U, 'kirish', { login: 'admin', parol: 'Bosh-Parol-2026' });
  ok('admin telefonsiz kiradi', A0.ok);
  const AH = { Authorization: 'Bearer ' + A0.token };
  await post(U, 'ustoz-saqla', { login: 'karim', nom: 'Karim Aliyev', parol: 'parol-1234' }, AH);
  await post(U, 'ustoz-saqla', { login: 'eski', nom: 'Eski Ustoz', parol: 'parol-1234' }, AH);

  console.log('Server:');
  const k1 = await post(U, 'kirish', { login: 'karim', parol: 'parol-1234' });
  ok('telefonsiz ustoz kira olmaydi (telKerak)', !k1.ok && k1.telKerak && !k1.token);
  const k2 = await post(U, 'kirish', { login: 'karim', parol: 'parol-1234', tel: '12345' });
  ok('noto‘g‘ri raqam bilan ham kira olmaydi', !k2.ok && k2.telKerak);
  const k3 = await post(U, 'kirish', { login: 'karim', parol: 'yomon', tel: '901234567' });
  ok('parol xato bo‘lsa — avval parol xatosi', !k3.ok && !k3.telKerak);
  ok('sessiya ochilmadi', db.prepare('SELECT COUNT(*) AS n FROM sessiyalar').get().n === 1);
  // eski sessiya (telefon so'ralishidan oldin kirgan ustoz)
  db.prepare(`INSERT INTO sessiyalar (token, login, rol, tugash) VALUES ('abababababababababababababababababababababababab', 'eski', 'ustoz', '2099-01-01T00:00:00Z')`).run();
  const ek = await (await fetch(U + 'api/g/kabinet', { headers: { Authorization: 'Bearer abababababababababababababababababababababababab' } })).json();
  ok('telefoni yo‘q eski sessiya: kabinet telKerak deydi', ek.ok && ek.telKerak);
  const sm = await post(U, 'mening-tel', { tel: '+998 93 555 44 33' }, AH);
  ok('admin «mening-tel» ishlata olmaydi', !sm.ok);

  const b = await chromium.launch(), jx = [];
  const sahifa = async () => { const p = await (await b.newContext({ viewport: { width: 390, height: 844 } })).newPage();
    p.on('pageerror', e => jx.push(e.message)); p.on('dialog', d => d.accept()); return p; };

  console.log('Ustoz kirishi:');
  const P = await sahifa();
  await P.goto(U + 'ustoz.html');
  ok('telefon maydoni ko‘rinadi', await P.isVisible('#kTel'));
  await P.fill('#kLogin', 'admin');
  ok('admin yozilsa telefon maydoni yashirinadi', !(await P.isVisible('#kTel')));
  await P.fill('#kLogin', '+998901234567');
  ok('sardor (telefon login) uchun ham yashirinadi', !(await P.isVisible('#kTel')));
  await P.fill('#kLogin', 'karim'); await P.fill('#kParol', 'parol-1234'); await P.click('#kBtn'); await P.waitForTimeout(600);
  ok('telefonsiz «Kirish» — xabar, kabinet ochilmadi', /Telefon raqamingizni kiriting/.test(await P.textContent('#kXabar')) && await P.isVisible('#eKirish'));
  await rasm(P, 't1-kirish.png');
  await P.fill('#kTel', '90 123 45 67'); await P.click('#kBtn'); await P.waitForTimeout(1500);
  ok('telefon bilan kabinetga kirdi', await P.isVisible('#eAsosiy'));
  const u = db.prepare(`SELECT tel, tel_vaqt FROM ustozlar WHERE login = 'karim'`).get();
  ok('bazada: ustozlar.tel = +998901234567', u.tel === '+998901234567' && !!u.tel_vaqt);
  ok('raqam qurilmada eslab qolindi', await P.evaluate(() => localStorage.getItem('au_kabinet_tel')) === '90 123 45 67');

  console.log('Eski sessiyali ustoz:');
  const E = await sahifa();
  await E.addInitScript(() => localStorage.setItem('au_kabinet_v1', 'abababababababababababababababababababababababab'));
  await E.goto(U + 'ustoz.html'); await E.waitForTimeout(1200);
  ok('telefon so‘raladigan ekran chiqdi', await E.isVisible('#eTel') && !(await E.isVisible('#eAsosiy')));
  await rasm(E, 't2-eski.png');
  await E.fill('#tTel', '1'); await E.click('#tBtn'); await E.waitForTimeout(400);
  ok('noto‘g‘ri raqam — xato', /noto‘g‘ri/.test(await E.textContent('#tXabar')));
  await E.fill('#tTel', '+998 93 555 44 33'); await E.click('#tBtn'); await E.waitForTimeout(1500);
  ok('saqlagach kabinet ochildi', await E.isVisible('#eAsosiy'));
  ok('bazada: eski.tel saqlandi', db.prepare(`SELECT tel FROM ustozlar WHERE login = 'eski'`).get().tel === '+998935554433');

  console.log('Admin ko‘radi:');
  const A = await sahifa();
  await A.goto(U + 'ustoz.html'); await A.fill('#kLogin', 'admin'); await A.fill('#kParol', 'Bosh-Parol-2026'); await A.click('#kBtn');
  await A.waitForTimeout(1500);
  await A.click('.tab:has-text("Ustozlar")'); await A.waitForTimeout(800);
  const t = await A.textContent('body');
  ok('Ustozlar ro‘yxatida telefonlar', /\+998901234567/.test(t) && /\+998935554433/.test(t));
  await rasm(A, 't3-admin.png');

  ok('sahifada JS xatosi yo‘q', !jx.length); if (jx.length) console.log(jx);
  await b.close(); s.yop && s.yop();
  console.log(xato ? `\n${xato} ta xato` : '\nhammasi joyida');
  process.exit(xato ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1); });
