/* Tester at innholdet virker: alle faser for alle innganger, Mitt kart (legg til, varsler, slett alt),
   søk, piltaster i fanene, møtemanus og at skriftene lastes fra egen server. */
const { startServer, startNettleser } = require('./felles');
(async () => {
  const { server, url } = await startServer(); const b = await startNettleser(); const p = await b.newPage();
  const js = []; p.on('pageerror', e => js.push(e.message)); const eksterne = [];
  p.on('request', r => { if (!r.url().startsWith(url)) eksterne.push(r.url()); });
  await p.goto(url); await p.waitForLoadState('networkidle');
  const res = []; const ok = (navn, betingelse) => res.push([navn, !!betingelse]);
  let rester = [];
  for (const dor of ['forelder', 'ung', 'voksen']) {
    await p.click('.door[data-pick="' + dor + '"]');
    for (const fase of ['diagnose', 'barnehage', 'vgs', '18', 'arbeid', 'voksen']) {
      await p.click('.stop[data-phase="' + fase + '"]');
      if (/[{}]/.test(await p.textContent('#phase'))) rester.push(dor + '/' + fase);
      if (!(await p.$$('#phase .area')).length) rester.push('mangler områder ' + fase);
    }
    await p.click('.tab[data-tab="moter"]');
    const antall = (await p.$$('#mchips .chip')).length;
    for (let i = 0; i < antall; i++) { await p.click('#mchips .chip >> nth=' + i); if (/[{}]/.test(await p.textContent('#meeting'))) rester.push(dor + '/møte'); }
    await p.click('.tab[data-tab="livslop"]');
  }
  ok('Alle faser og møter vises riktig for alle tre innganger', !rester.length);
  await p.fill('#q', 'avlastning'); ok('Søk gir treff', (await p.$$('#hits button')).length > 0);
  await p.fill('#q', 'pleiepenger');
  const forste = await p.textContent('#hits li:first-child button');
  ok('Søk på pleiepenger viser ordningen først, med hvem som har ansvaret', forste.startsWith('Pleiepenger') && forste.includes('Ansvar: Nav'));
  await p.fill('#q', 'barnekoordinator');
  ok('Søk viser ansvar også for ordninger beskrevet i livsløpet', (await p.textContent('#hits li:first-child button')).includes('Ansvar:'));
  await p.fill('#q', '');
  ok('Ingressen viser tall fra innholdet', /^\d+ ordninger, \d+ møter/.test(await p.textContent('#ov-tall')));
  await p.click('[data-sit="rettighet"]');
  ok('Situasjonen «bestemt rettighet» åpner Ordninger A–Å', !(await p.evaluate(() => document.getElementById('tab-ordninger').hidden)));
  await p.click('[data-sit="sak"]');
  ok('Situasjonen «sak i gang» viser tre veier videre', !(await p.evaluate(() => document.getElementById('sit-sak').hidden)) && (await p.$$('#sit-sak button')).length === 3);
  await p.evaluate(() => { document.getElementById('o-pleiepenger').open = true; });
  await p.click('#o-pleiepenger [data-tilkart]');
  ok('«Legg i Mitt kart» fyller inn navn og ansvar', !(await p.evaluate(() => document.getElementById('tab-mittkart').hidden)) && (await p.inputValue('#mk-name')) === 'Pleiepenger' && (await p.inputValue('#mk-who')) === 'Nav');
  const instans = async (t) => { await p.fill('#mk-name', t); await p.click('#mk-treff li:first-child button'); return p.inputValue('#mk-who'); };
  ok('Mitt kart foreslår riktig instans (BPA, habilitering, pleiepenger, AAP)', (await instans('BPA')) === 'Kommunen' && (await instans('habilitering')) === 'Helseforetaket' && (await instans('pleiepenger')) === 'Nav' && (await instans('aap')) === 'Nav');
  await p.fill('#mk-name', 'BP');
  ok('Mitt kart viser gardin med forslag, og valget fyller inn navn og ansvar og hopper til dato', (await p.textContent('#mk-treff li:first-child button')).startsWith('Brukerstyrt') && (await (async () => { await p.click('#mk-treff li:first-child button'); return (await p.inputValue('#mk-name')).includes('BPA') && (await p.inputValue('#mk-who')) === 'Kommunen' && (await p.evaluate(() => document.activeElement.id)) === 'mk-date' && (await p.evaluate(() => document.getElementById('mk-treff').hidden)); })()));
  await p.fill('#mk-name', ''); await p.click('[data-tab="livslop"]');
  await p.focus('.tab[data-tab="livslop"]'); await p.keyboard.press('ArrowRight');
  ok('Piltast flytter mellom faner', (await p.evaluate(() => document.activeElement.dataset.tab)) === 'ordninger');
  await p.click('.tab[data-tab="mittkart"]');
  ok('Mitt kart viser eksempler', (await p.$$('#mkitems .item')).length === 2);
  ok('Mitt kart varsler om frister', (await p.$$('#mkitems .alert')).length >= 2);
  await p.fill('#mk-name', 'Testordning'); await p.click('#mkform button[type=submit]');
  ok('Ny ordning erstatter eksemplene', (await p.$$('#mkitems .item')).length === 1);
  await p.click('#mk-clear'); await p.click('#mk-yes');
  ok('Slett alt virker', (await p.textContent('#mkitems')).includes('Ingen ordninger'));
  ok('Skriftene lastes fra egen server', await p.evaluate(() => document.fonts.check('16px "Atkinson Hyperlegible"')));
  ok('Ingen forespørsler til andre nettsteder', !eksterne.length);
  // Frister hentes fra ett sted
  await p.click('.tab[data-tab="livslop"]');
  let rest = false;
  for (const fase of ['diagnose', 'barnehage', 'vgs', '18', 'arbeid', 'voksen']) { await p.click('.stop[data-phase="' + fase + '"]'); if ((await p.textContent('#phase')).includes('[[')) rest = true; }
  ok('Alle frister vises som tekst, ingen koder synlige', !rest);
  await p.click('.tab[data-tab="klage"]');
  ok('Fristtabellen bygges fra samme sted (5 rader, Nav 6 uker, helse 4 uker)', (await p.$$('#klageveier tr')).length === 5 && (await p.textContent('#klageveier')).includes('6 uker') && (await p.textContent('#klageveier')).includes('4 uker'));
  // Alle ordninger A–Å
  await p.click('.tab[data-tab="ordninger"]');
  const ant = await p.evaluate(() => ({ alle: RK.ORDNINGER.length, klar: RK.ORDNINGER.filter(o => o.status === 'klar').length, vist: document.querySelectorAll('#olist .ord').length }));
  ok('A–Å viser alle ordninger (' + ant.alle + ', ' + ant.klar + ' ferdige)', ant.alle >= 55 && ant.klar >= 11 && ant.vist === ant.alle);
  await p.evaluate(() => document.querySelectorAll('#olist details').forEach(d => d.open = true));
  const otekst = await p.textContent('#olist');
  ok('A–Å: ingen koder eller stemmemerker synlige', !otekst.includes('[[') && !/[{}]/.test(otekst));
  const feilLenker = await p.evaluate(() => { const f = []; RK.ORDNINGER.forEach(o => { (o.relatert || []).forEach(r => { if (!RK.ORDNINGER.some(x => x.id === r)) f.push(o.id + '→' + r); }); if (o.se && o.se[0] !== '#' && !RK.finnOmrade(o.se)) f.push(o.id + ' se:' + o.se); if (o.status === 'klar' && !(o.kilder && o.kilder.length && o.hjemmel)) f.push(o.id + ' mangler kilde'); }); return f; });
  ok('A–Å: alle koblinger, henvisninger og kilder finnes' + (feilLenker.length ? ' ' + feilLenker.join(', ') : ''), !feilLenker.length);
  await p.check('#oklar'); ok('A–Å: filter «bare ferdige» virker', (await p.$$('#olist .ord')).length === ant.klar); await p.uncheck('#oklar');
  await p.selectOption('#oomr', 'Transport'); ok('A–Å: filter på område virker', (await p.$$('#olist .ord')).length >= 4 && !(await p.textContent('#olist')).includes('Pleiepenger')); await p.selectOption('#oomr', '');
  await p.click('#o-pleiepenger summary'); await p.click('#o-pleiepenger [data-ord="avlastning"]');
  ok('A–Å: «Dette kan også være aktuelt» åpner riktig ordning', await p.evaluate(() => document.getElementById('o-avlastning').open));
  await p.click('#o-klage-vedtak summary'); await p.click('#o-klage-vedtak [data-gotab="klage"]');
  ok('A–Å: «Klage på vedtak» går til Avslag og klage', (await p.evaluate(() => RK.state.tab)) === 'klage');
  await p.click('[data-tab="ordninger"]');
  await p.fill('#q', 'tannhelse'); await p.click('#hits button >> nth=0');
  ok('Søket finner ordninger i A–Å', (await p.evaluate(() => RK.state.tab)) === 'ordninger' && await p.evaluate(() => document.getElementById('o-tannhelse').open));
  await p.click('.tab[data-tab="livslop"]'); await p.click('.stop[data-phase="18"]');
  const f18 = await p.textContent('#phase .when');
  ok('Helsenorge: 12 år står riktig i fasen Fylt 18 år', f18.includes('12 år') && !f18.includes('mister automatisk tilgang'));
  ok('Teksten om hva kartet dekker finnes, med videre hjelp', (await p.$$('.dekning a[href*="pasientogbrukerombudet"]')).length === 2);
  // Anførselstegn i brukerens tekst ødelegger ikke visningen
  await p.click('.tab[data-tab="mittkart"]');
  await p.fill('#mk-name', 'Avlastning "helg" \'ekstra\''); await p.click('#mkform button[type=submit]');
  ok('Anførselstegn i navn vises riktig', (await p.getAttribute('#mkitems .btn.danger', 'aria-label')) === 'Fjern Avlastning "helg" \'ekstra\'');
  // Gamle avhukinger (lagret etter plassering) flyttes til fast nøkkel
  await p.evaluate(() => { localStorage.clear(); localStorage.setItem('rk-ck-diagnose-0', '1'); localStorage.setItem('rk-phase', 'diagnose'); });
  await p.reload(); await p.waitForLoadState('networkidle');
  ok('Gamle avhukinger overføres til ny lagring', await p.isChecked('#phase .check input >> nth=0') && (await p.evaluate(() => localStorage.getItem('rk-ck-diagnose-0'))) === null && (await p.evaluate(() => localStorage.getItem('rk-v'))) === '2');
  // Personvernerklæringen finnes og er lenket
  ok('Personvernerklæringen er lenket fra siden', (await p.$$('a[href="personvern.html"]')).length >= 2);
  const pv = await p.context().request.get(url + 'personvern.html'); ok('Personvernerklæringen kan åpnes', pv.ok());
  // Lys eller mørk: valget virker og huskes
  await p.goto(url); await p.waitForLoadState('networkidle');
  await p.click('[data-tema="dark"]'); await p.reload(); await p.waitForLoadState('networkidle');
  const morkt = await p.evaluate(() => [document.documentElement.getAttribute('data-theme'), getComputedStyle(document.body).backgroundColor, document.querySelector('[data-tema="dark"]').getAttribute('aria-pressed')]);
  await p.click('[data-tema="light"]');
  const lyst = await p.evaluate(() => getComputedStyle(document.body).backgroundColor);
  await p.click('[data-tema="auto"]');
  const auto = await p.evaluate(() => [document.documentElement.hasAttribute('data-theme'), localStorage.getItem('rk-tema')]);
  ok('Knappen for lys og mørk virker og huskes', morkt[0] === 'dark' && morkt[1] === 'rgb(15, 26, 26)' && morkt[2] === 'true' && lyst === 'rgb(238, 242, 243)' && !auto[0] && auto[1] === null);
  ok('Ingen JavaScript-feil', !js.length);
  res.forEach(([n, v]) => console.log(v ? '✓' : '✗', n)); if (eksterne.length) console.log('Eksterne:', eksterne);
  await b.close(); server.close(); process.exit(res.every(r => r[1]) ? 0 : 1);
})();
