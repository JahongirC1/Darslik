/* «💬 Gaplar» — kitobdagi gaplar bo'yicha mashqlar, brauzerda boshidan oxirigacha.
   Ishlatish: node tools/gaplar-ui.js [rasmlar-papkasi]                       */
const path = require('path'), { execSync } = require('child_process');
const { chromium } = require(path.join(execSync('npm root -g').toString().trim(), 'playwright'));
const { ishgaTushir, sqliteD1 } = require('./emul.js');
const OUT = process.argv[2];
let xato = 0;
const ok = (n, v) => { if (!v) xato++; console.log((v ? '  ✓ ' : '  ✗ ') + n); };
const rasm = async (p, n) => { if (OUT) { await p.waitForTimeout(300); await p.screenshot({ path: path.join(OUT, n) }); } };
(async () => {
  const s = await ishgaTushir({ env: { BAZA: sqliteD1(), KABINET_PAROL: 'Bosh-Parol-2026' } });
  const b = await chromium.launch();
  const jx = [];
  const p = await (await b.newContext({ viewport: { width: 390, height: 844 } })).newPage();
  p.on('pageerror', e => jx.push(e.message)); p.on('dialog', d => d.accept());
  await p.addInitScript(() => {
    localStorage.setItem('au_user_v1', JSON.stringify({ ism: 'Ali', familiya: 'Valiyev', tel: '+998901000001', sana: '2026-09-01' }));
    localStorage.setItem('au_ruxsat_v1', JSON.stringify({ tel: '+998901000001', ruxsat: true, tur: 'tolov' }));
    localStorage.setItem('au_yangilik_v1', '9999-99-99');
  });
  await p.goto(s.url + 'index.html');
  await p.waitForFunction(() => window.GAPLAR && window.auGaplarIch);

  console.log('Ma’lumot va variantlar:');
  const m = await p.evaluate(() => {
    const I = window.auGaplarIch, r = GAPLAR[20];
    const nlar = r.map(g => g.n);
    const bj = I.savollar(20, 'boshjoy', 0);
    const yomon = bj.filter(q => new Set(q.var.map(I.norm)).size !== 4 || !q.var.includes(q.javob));
    const tz = I.savollar(20, 'tuzish', 0);
    const joy = ['529-1', 'd531-3b', 'd545-20', 'm20-2', '557-12', '555', '552-15'].map(n => I.joyi(r.find(g => g.n === n)));
    return { joy, uzsiz: r.filter(g => !g.uz).length, son: r.length, takror: nlar.length - new Set(nlar).size, bj: bj.length, yomon: yomon.length,
      tzOk: tz.every(q => q.tok.length >= 3 && q.tok.length <= 10), tz: tz.length,
      // o'xshashlik: variantlar javob bilan bir xil boshlanadi yoki tugaydi
      oxsh: bj.filter(q => q.var.filter(v => v !== q.javob).some(v => I.oxshash(q.javob, v) > 2)).length / bj.length };
  });
  ok(`20-qism: ${m.son} ta gap, raqamlari takrorlanmaydi`, m.son > 100 && m.takror === 0);
  ok('har gapning o‘zbekcha tarjimasi bor', m.uzsiz === 0);
  ok('kitobdagi joyi: ' + m.joy.join(' | '), JSON.stringify(m.joy) === JSON.stringify(['529-mashq, 1-gap', '531-mashq (suhbat), 3-gap · Salim',
    '545-mashq (suhbat), 20-gap · Farid va Kamil', 'Yigirmanchi matn, 2-gap', '557-mashq, 12-gap', '555-mashq', '552-mashq, 15-gap (o‘zbekchadan arabchaga)']));
  ok(`bo‘sh joy: ${m.bj} ta savol, har birida 4 xil variant`, m.bj > 100 && m.yomon === 0);
  ok(`variantlar javobga o‘xshash (${Math.round(m.oxsh * 100)}%)`, m.oxsh > .8);
  ok(`gap tuzish: ${m.tz} ta bo‘lak, har biri 3–10 so‘z`, m.tz > 50 && m.tzOk);

  const m21 = await p.evaluate(() => {
    const I = window.auGaplarIch, r = GAPLAR[21] || [];
    const nlar = r.map(g => g.n);
    const bj = I.savollar(21, 'boshjoy', 0), tz = I.savollar(21, 'tuzish', 0);
    const joy = ['564-1', 'd567-2', 'd571-1', 'm21-3', '581-15'].map(n => I.joyi(r.find(g => g.n === n)));
    return { joy, son: r.length, uzsiz: r.filter(g => !g.uz).length, takror: nlar.length - new Set(nlar).size,
      bj: bj.length, yomon: bj.filter(q => new Set(q.var.map(I.norm)).size !== 4 || !q.var.includes(q.javob)).length,
      tz: tz.length, tzOk: tz.every(q => q.tok.length >= 3 && q.tok.length <= 10), vocab: VOCAB.some(q => q.qism === 21) };
  });
  ok(`21-qism: ${m21.son} ta gap, hammasi tarjimali, raqamlari takrorlanmaydi`, m21.son > 100 && m21.uzsiz === 0 && m21.takror === 0);
  ok('21-qism joylari: ' + m21.joy.join(' | '), JSON.stringify(m21.joy) === JSON.stringify(['564-mashq, 1-gap', '567-mashq (suhbat), 2-gap · Sabri',
    '571-mashq (suhbat), 1-gap · Nabila', 'Yigirma birinchi matn, 3-gap', '581-mashq, 15-gap']));
  ok(`21-qism bo‘sh joy: ${m21.bj} ta, 4 xil variant; tuzish: ${m21.tz} ta bo‘lak`, m21.bj > 100 && m21.yomon === 0 && m21.tz > 50 && m21.tzOk);
  const m22 = await p.evaluate(() => {
    const I = window.auGaplarIch, r = GAPLAR[22] || [];
    const nlar = r.map(g => g.n);
    const bj = I.savollar(22, 'boshjoy', 0), tz = I.savollar(22, 'tuzish', 0);
    const joy = ['587-1', 'd592-2', 'm22-1', '602-10'].map(n => I.joyi(r.find(g => g.n === n)));
    return { joy, son: r.length, uzsiz: r.filter(g => !g.uz).length, takror: nlar.length - new Set(nlar).size,
      bj: bj.length, yomon: bj.filter(q => new Set(q.var.map(I.norm)).size !== 4 || !q.var.includes(q.javob)).length,
      tz: tz.length, tzOk: tz.every(q => q.tok.length >= 3 && q.tok.length <= 10), vocab: VOCAB.some(q => q.qism === 22) };
  });
  ok(`22-qism: ${m22.son} ta gap, hammasi tarjimali, raqamlari takrorlanmaydi`, m22.son > 150 && m22.uzsiz === 0 && m22.takror === 0);
  ok('22-qism joylari: ' + m22.joy.join(' | '), JSON.stringify(m22.joy) === JSON.stringify(['587-mashq, 1-gap', '592-mashq (suhbat), 2-gap · Otabek',
    'Yigirma ikkinchi matn, 1-gap', '602-mashq, 10-gap']));
  ok(`22-qism bo‘sh joy: ${m22.bj} ta, 4 xil variant; tuzish: ${m22.tz} ta bo‘lak`, m22.bj > 150 && m22.yomon === 0 && m22.tz > 50 && m22.tzOk);
  const m23 = await p.evaluate(() => {
    const I = window.auGaplarIch, r = GAPLAR[23] || [];
    const nlar = r.map(g => g.n);
    const bj = I.savollar(23, 'boshjoy', 0), tz = I.savollar(23, 'tuzish', 0), tr = I.savollar(23, 'tarjima', 0);
    const joy = ['617-1', 'd627-2', 'd638-1', 'm23-1', '619-1'].map(n => I.joyi(r.find(g => g.n === n)));
    return { joy, son: r.length, uzsiz: r.filter(g => !g.uz).length, takror: nlar.length - new Set(nlar).size,
      bj: bj.length, yomon: bj.filter(q => new Set(q.var.map(I.norm)).size !== 4 || !q.var.includes(q.javob)).length,
      tr: tr.length, trYomon: tr.filter(q => new Set(q.var.map(I.norm)).size !== 4 || !q.var.includes(q.javob)).length,
      tz: tz.length, tzOk: tz.every(q => q.tok.length >= 3 && q.tok.length <= 10), vocab: VOCAB.some(q => q.qism === 23) };
  });
  ok(`23-qism: ${m23.son} ta gap, hammasi tarjimali, raqamlari takrorlanmaydi`, m23.son > 150 && m23.uzsiz === 0 && m23.takror === 0);
  ok('23-qism joylari: ' + m23.joy.join(' | '), JSON.stringify(m23.joy) === JSON.stringify(['617-mashq, 1-gap', '627-mashq (suhbat), 2-gap · Najib',
    '638-mashq (suhbat), 1-gap · Husniy', 'Yigirma uchinchi matn, 1-gap', '619-mashq, 1-gap (o‘zbekchadan arabchaga)']));
  ok(`23-qism bo‘sh joy: ${m23.bj} ta (yomon ${m23.yomon}), 4 xil variant; tarjima: ${m23.tr} ta (yomon ${m23.trYomon}); tuzish: ${m23.tz} ta bo‘lak`,
    m23.bj > 150 && m23.yomon === 0 && m23.tr > 100 && m23.trYomon === 0 && m23.tz > 50 && m23.tzOk);
  if (m23.vocab) {
    await p.evaluate(() => openQism(VOCAB.findIndex(q => q.qism === 23)));
    await p.waitForSelector('#qism.active');
    ok('23-qismda «💬 Gaplar» tugmasi bor', await p.isVisible('#qGapBtn'));
  } else ok('VOCAB da 23-qism bor', false);
  if (m22.vocab) {
    await p.evaluate(() => openQism(VOCAB.findIndex(q => q.qism === 22)));
    await p.waitForSelector('#qism.active');
    ok('22-qismda «💬 Gaplar» tugmasi bor', await p.isVisible('#qGapBtn'));
  } else ok('VOCAB da 22-qism bor', false);
  if (m21.vocab) {
    await p.evaluate(() => openQism(VOCAB.findIndex(q => q.qism === 21)));
    await p.waitForSelector('#qism.active');
    ok('21-qismda «💬 Gaplar» tugmasi bor', await p.isVisible('#qGapBtn'));
  } else ok('VOCAB da 21-qism bor', false);

  console.log('Qism ekrani:');
  await p.evaluate(() => openQism(VOCAB.findIndex(q => q.qism === 20)));
  await p.waitForSelector('#qism.active');
  ok('20-qismda «💬 Gaplar» tugmasi bor', await p.isVisible('#qGapBtn') && /148|1\d\d ta gap/.test(await p.textContent('#qGapIz')));
  await p.evaluate(() => openQism(0)); await p.waitForTimeout(100);
  ok('gapi yo‘q qismda tugma ko‘rinmaydi', !(await p.isVisible('#qGapBtn')));
  await p.evaluate(() => openQism(VOCAB.findIndex(q => q.qism === 20)));
  await rasm(p, 'gp1-qism.png');
  await p.click('#qGapBtn'); await p.waitForSelector('#gaplar.active');
  const yopiq = await p.$$eval('.gp-turlar .mt-top', bs => bs.map(b => b.disabled));
  ok('to‘rttala mashq turi ochiq', JSON.stringify(yopiq) === '[false,false,false,false]');
  await rasm(p, 'gp2-turlar.png');

  console.log('Gap tuzish:');
  await p.click('.gp-turlar .mt-top >> nth=0'); await p.waitForSelector('#gpTanla .gp-chip');
  ok('10 ta savol', /1 \/ 10/.test(await p.textContent('.quiz-count')));
  ok('kamida 3 ta so‘z beriladi', (await p.$$('#gpTanla .gp-chip')).length >= 3);
  ok('savolda kitobdagi joyi va tarjimasi bor', /📖 \d+-mashq|📖 Yigirmanchi matn/.test(await p.textContent('.gp-joy')) && (await p.textContent('.gp-tr')).length > 5);
  // to'g'ri tartibda bosamiz
  const tok = await p.evaluate(() => [...document.querySelectorAll('#gpTanla .gp-chip')].map(c => c.textContent));
  await rasm(p, 'gp3-tuzish.png');
  for (let i = tok.length - 1; i >= 0; i--) await p.click(`#gpTanla .gp-chip >> nth=${i}`);
  ok('hamma so‘z qo‘yilgach «Tekshirish» ochiladi', !(await p.isDisabled('#gpTekshir')));
  await p.click('#gpJavob .gp-chip >> nth=0');
  ok('qo‘yilgan so‘zni bosib qaytarsa bo‘ladi', await p.isDisabled('#gpTekshir'));
  await p.click('#gpTanla .gp-chip:not(.bosh)');
  await p.click('#gpTekshir');
  const fb1 = await p.textContent('#gpFb');
  ok('javob tekshiriladi (to‘g‘ri tartib ko‘rsatiladi yoki «To‘g‘ri»)', /To‘g‘ri/.test(fb1));
  await rasm(p, 'gp4-tuzish-javob.png');
  // keyingi savolni aniq to'g'ri yechamiz: to'g'ri tartibni oldindan bilib olamiz
  await p.click('#gpKeyingi');
  const tokB = await p.evaluate(() => [...document.querySelectorAll('#gpTanla .gp-chip')].map(c => c.textContent));
  const tartib = await p.evaluate(t => {
    const I = window.auGaplarIch;
    const bolak = I.savollar(20, 'tuzish', 0).find(q => q.tok.length === t.length && [...q.tok].sort().join() === [...t].sort().join());
    return bolak ? bolak.tok : null;
  }, tokB);
  if (tartib) {
    const ishl = tokB.map(() => false);
    for (const w of tartib) { const k = tokB.findIndex((x, i) => x === w && !ishl[i]); ishl[k] = true; await p.click(`#gpTanla .gp-chip >> nth=${k}`); }
    await p.click('#gpTekshir');
    ok('to‘g‘ri tartib — «To‘g‘ri!»', /✓ To‘g‘ri/.test(await p.textContent('#gpFb')) && await p.isVisible('#gpJavob.ok'));
  } else ok('to‘g‘ri tartib topildi', false);

  console.log('Bo‘sh joy:');
  await p.click('#gpIchi .back'); await p.waitForSelector('.gp-turlar');
  await p.click('.gp-turlar .mt-top >> nth=1'); await p.waitForSelector('.gp-ar .bo');
  ok('gapda bo‘sh joy va 4 variant', (await p.$$('#gpIchi .choice')).length === 4);
  ok('bo‘sh joyda ham joyi va tarjimasi bor', await p.isVisible('.gp-joy') && await p.isVisible('.gp-tr'));
  await rasm(p, 'gp5-boshjoy.png');
  await p.click('#gpIchi .choice >> nth=0');
  ok('javobdan keyin to‘g‘risi yashil', (await p.$$('#gpIchi .choice.correct')).length === 1 && await p.isVisible('#gpKeyingi.show'));
  for (let i = 1; i < 10; i++) { await p.click('#gpKeyingi'); await p.click('#gpIchi .choice >> nth=0'); }
  await p.click('#gpKeyingi');
  ok('natija ekrani: foiz va xato gaplar ro‘yxati', /\d+%/.test(await p.textContent('#gpIchi .res-card')));
  ok('xato gaplar ro‘yxatida kitobdagi joyi yozilgan', !(await p.$('.gp-xato')) || /📖 .+(gap|mashq)/.test(await p.textContent('.gp-xato small')));
  await rasm(p, 'gp6-natija.png');
  await p.click('#gpIchi .res-btn.ghost'); await p.waitForSelector('.gp-turlar');
  ok('eng yaxshi natija mashq turi yonida ko‘rinadi', await p.isVisible('.gp-turlar .ball'));

  console.log('Tarjima va to‘g‘ri/noto‘g‘ri:');
  await p.click('.gp-turlar .mt-top >> nth=2'); await p.waitForSelector('.gp-ch .choice');
  const tv = await p.$$eval('.gp-ch .choice', bs => bs.map(b => b.textContent.trim()));
  const farq = await p.evaluate(v => {
    const I = window.auGaplarIch, w = v.map(I.sozlar);
    // har ikki variant orasida farq — bir-ikki so'z (juda o'xshash)
    let max = 0; for (let a = 0; a < 4; a++) for (let c = a + 1; c < 4; c++) max = Math.max(max, w[a].filter((x, i) => x !== w[c][i]).length);
    return { max, xil: new Set(v).size, uzun: w.every(x => x.length === w[0].length) };
  }, tv);
  ok(`tarjima: 4 xil variant, bir-biridan 1–2 so‘z bilan farq qiladi (eng ko‘pi ${farq.max})`, farq.xil === 4 && farq.max <= 2 && farq.uzun);
  await rasm(p, 'gp7-tarjima.png');
  await p.click('.gp-ch .choice >> nth=0');
  ok('tarjima: javobdan keyin to‘g‘risi belgilanadi', (await p.$$('.gp-ch .choice.correct')).length === 1);
  await p.click('#gpIchi .back'); await p.waitForSelector('.gp-turlar');
  await p.click('.gp-turlar .mt-top >> nth=3'); await p.waitForSelector('#gpTfAr');
  let noto = false;
  for (let i = 0; i < 10; i++) {
    await p.click('#gpIchi .choice >> nth=1');                          // «Noto'g'ri»
    if (await p.$('#gpTfAr mark')) noto = true;
    await rasm(p, i === 0 ? 'gp8-tf.png' : 'x.png');
    if (i < 9) await p.click('#gpKeyingi');
  }
  ok('to‘g‘ri/noto‘g‘ri: almashtirilgan so‘z qizil bilan ko‘rsatiladi', noto);
  ok('sahifada JS xatosi yo‘q', jx.length === 0 || (console.log(jx), false));
  await b.close(); s.close();
  if (OUT) try { require('fs').unlinkSync(path.join(OUT, 'x.png')); } catch (e) {}
  console.log(xato ? `\n${xato} ta xato` : '\nhammasi joyida');
  process.exit(xato ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1); });
