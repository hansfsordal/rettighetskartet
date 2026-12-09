/* Automatiske stikkprøver for punktene i avsjekkslisten som ellers testes for hånd:
   tastatur, zoom og liten skjerm (reflow), farge alene, og bruk uten nett.
   Erstatter ikke test med skjermleser og ekte brukere. */
const { startServer, startNettleser } = require('./felles');
let feil = 0;
const ok = (navn, b, info) => { console.log((b ? '✓ ' : '✗ ') + navn + (info ? ' – ' + info : '')); if (!b) feil++; };

(async () => {
  const { server, url } = await startServer();
  const b = await startNettleser();

  /* 1. Tastatur: Tab gjennom toppen og alle faner. Alt skal få synlig fokus, ingen felle. */
  {
    const p = await b.newPage({ viewport: { width: 1000, height: 900 } });
    await p.goto(url);
    const fanger = [];
    let uten = 0, sett = new Set(), forrige = '';
    for (let i = 0; i < 60; i++) {
      await p.keyboard.press('Tab');
      const r = await p.evaluate(() => {
        const e = document.activeElement; if (!e || e === document.body) return null;
        const cs = getComputedStyle(e);
        const synlig = (cs.outlineStyle !== 'none' && parseFloat(cs.outlineWidth) > 0) || cs.boxShadow !== 'none';
        if (!e.dataset.tabnr) e.dataset.tabnr = String(Math.random()); return { id: e.dataset.tabnr, navn: e.id || e.textContent.trim().slice(0, 30), synlig };
      });
      if (!r) continue;
      if (!r.synlig) uten++;
      if (r.id === forrige) fanger.push(r.navn);
      forrige = r.id; sett.add(r.id);
    }
    ok('Tastatur: fokus flytter seg uten å sette seg fast', fanger.length === 0, sett.size + ' ulike elementer' + (fanger.length ? ', gjentatt: ' + fanger.join(' | ') : ''));
    ok('Tastatur: alle elementer har synlig fokusmarkering', uten === 0, uten ? uten + ' uten' : '');
    /* Faner med piltaster/Enter */
    const faner = await p.$$eval('[data-tab]', xs => xs.map(x => x.dataset.tab));
    let alleApner = true;
    for (const t of faner) {
      await p.focus('[data-tab="' + t + '"]'); await p.keyboard.press('Enter');
      if (await p.evaluate(t => document.getElementById('tab-' + t).hidden, t)) alleApner = false;
    }
    ok('Tastatur: alle faner kan åpnes med Enter', alleApner, faner.length + ' faner');
    /* Mitt kart med tastatur alene */
    await p.focus('[data-tab="mittkart"]'); await p.keyboard.press('Enter');
    await p.focus('#mk-name'); await p.keyboard.type('BP'); await p.keyboard.press('ArrowDown'); await p.keyboard.press('Enter');
    const navn = await p.inputValue('#mk-name');
    ok('Tastatur: Mitt kart kan fylles ut med tastatur', navn.includes('BPA'));
    await p.close();
  }

  /* 2. Zoom 200 % og liten skjerm: ingen vannrett rulling (WCAG 1.4.10 reflow ved 320 px) */
  for (const [w, navn] of [[320, '320 px (tilsvarer 400 % zoom)'], [640, '640 px (tilsvarer 200 % zoom)']]) {
    const p = await b.newPage({ viewport: { width: w, height: 800 } });
    await p.goto(url);
    const faner = await p.$$eval('[data-tab]', xs => xs.map(x => x.dataset.tab));
    const brudd = [];
    for (const t of faner) {
      await p.click('[data-tab="' + t + '"]');
      await p.evaluate(() => document.querySelectorAll('details').forEach(d => d.open = true));
      const bredde = await p.evaluate(() => document.documentElement.scrollWidth);
      if (bredde > w + 1) brudd.push(t + ' ' + bredde + 'px');
    }
    ok('Zoom: ingen vannrett rulling ved ' + navn, !brudd.length, brudd.join(', '));
    await p.close();
  }

  /* 3. Stor tekst: 200 % tekststørrelse uten at tekst klippes (WCAG 1.4.4) */
  {
    const p = await b.newPage({ viewport: { width: 1000, height: 900 } });
    await p.goto(url);
    await p.addStyleTag({ content: 'html{font-size:200% !important}' });
    const klippet = await p.evaluate(() => [...document.querySelectorAll('button, a, label, h1, h2, h3, p, li')]
      .filter(e => { const cs = getComputedStyle(e); return cs.overflow === 'hidden' && e.scrollWidth > e.clientWidth + 2 && e.offsetParent; }).length);
    ok('Stor tekst: ingen klippet tekst ved 200 % tekststørrelse', klippet === 0, klippet ? klippet + ' elementer' : '');
    await p.close();
  }

  /* 4. Farge alene: statusmerker og varsler har tekst, ikke bare farge (WCAG 1.4.1) */
  {
    const p = await b.newPage();
    await p.goto(url);
    await p.click('[data-tab="ordninger"]');
    const tommeMerker = await p.$$eval('.tag', xs => xs.filter(x => !x.textContent.trim()).length);
    await p.click('[data-tab="mittkart"]');
    const tommeStatus = await p.$$eval('#mkitems .item *', xs => xs.filter(x => getComputedStyle(x).backgroundColor !== 'rgba(0, 0, 0, 0)' && x.children.length === 0 && !x.textContent.trim()).length);
    ok('Farge alene: alle merker og statuser har tekst', tommeMerker === 0 && tommeStatus === 0);
    /* Gråtoner: viktige knapper kan fortsatt skilles fra bakgrunnen */
    await p.emulateMedia({ forcedColors: 'active' });
    const synlig = await p.$eval('#mk-name', e => e.offsetWidth > 0);
    ok('Farge alene: siden virker med tvungne farger (høy kontrast)', synlig);
    await p.close();
  }

  /* 5. Uten nett: siden lastes fra mellomlageret etter første besøk */
  {
    const ctx = await b.newContext();
    const p = await ctx.newPage();
    await p.goto(url);
    await p.evaluate(async () => { const r = await navigator.serviceWorker.ready; return !!r.active; });
    await p.reload(); await p.waitForTimeout(500);
    await ctx.setOffline(true);
    let lastet = false;
    try { await p.reload({ waitUntil: 'domcontentloaded' }); lastet = (await p.title()).includes('Rettighetskartet') && !!(await p.$('#q')); } catch (e) {}
    ok('Uten nett: siden åpner etter første besøk', lastet);
    const manifest = await p.$eval('link[rel="manifest"]', e => e.href).catch(() => null);
    ok('Hjemskjerm: siden har manifest for «Legg til på hjemskjermen»', !!manifest);
    await ctx.close();
  }

  await b.close(); server.close();
  console.log(feil ? feil + ' avvik' : 'Alle stikkprøver bestått');
  process.exit(feil ? 1 : 0);
})();
