/* Tester universell utforming med axe-core (WCAG 2.0/2.1 A og AA + beste praksis)
   på mobil og PC, i lys og mørk modus, i alle faner. Sjekker også sidelengs rulling,
   og kontrast på kanten av skjemafelt og knapper (WCAG 1.4.11), som axe ikke sjekker. */
const fs = require('fs');
const { startServer, startNettleser } = require('./felles');
const axe = fs.readFileSync(require.resolve('axe-core/axe.min.js'), 'utf8');
(async () => {
  const { server, url } = await startServer(); const b = await startNettleser(); let feil = 0;
  for (const [navn, vp, tema] of [['mobil lys', { width: 375, height: 800 }, 'light'], ['mobil mørk', { width: 375, height: 800 }, 'dark'], ['pc lys', { width: 1280, height: 900 }, 'light'], ['pc mørk', { width: 1280, height: 900 }, 'dark']]) {
    const ctx = await b.newContext({ viewport: vp, colorScheme: tema }); const p = await ctx.newPage();
    const js = []; p.on('pageerror', e => js.push(e.message));
    await p.goto(url); await p.waitForLoadState('networkidle');
    for (const fane of ['livslop', 'ordninger', 'moter', 'mittkart', 'klage', 'ord', 'om']) {
      await p.click('.tab[data-tab="' + fane + '"]');
      if (fane === 'ordninger') await p.$$eval('#olist details', d => d.forEach(x => x.open = true));
      if (fane === 'livslop') { await p.click('.stop[data-phase="18"]'); await p.$$eval('details', d => d.forEach(x => x.open = true)); }
      const over = await p.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
      await p.addScriptTag({ content: axe });
      const brudd = await p.evaluate(async () => (await axe.run(document, { runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'best-practice'] } })).violations.map(v => v.id + ' (' + v.nodes.length + '): ' + v.help));
      // WCAG 1.4.11: kanten på skjemafelt og knapper må ha minst 3:1 kontrast mot bakgrunnen
      const svakeKanter = await p.evaluate(() => {
        const rgb = c => (c.match(/[\d.]+/g) || []).map(Number);
        const lum = ([r, g, b]) => { const f = v => { v /= 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); }; return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b); };
        const kontrast = (a, b) => { const x = lum(a), y = lum(b); return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05); };
        const bakgrunn = el => { for (let e = el.parentElement; e; e = e.parentElement) { const c = rgb(getComputedStyle(e).backgroundColor); if (c.length === 3 || (c.length === 4 && c[3] > 0)) return c.slice(0, 3); } return [255, 255, 255]; };
        const ut = [];
        document.querySelectorAll('input[type=search], input[type=text], input[type=date], select, textarea, .door, .chip, .hits button, .btn.ghost').forEach(el => {
          if (!el.offsetParent) return; const cs = getComputedStyle(el); if (parseFloat(cs.borderTopWidth) === 0) return;
          const k = kontrast(rgb(cs.borderTopColor).slice(0, 3), bakgrunn(el)); if (k < 3) ut.push((el.id || el.className || el.tagName) + ' ' + k.toFixed(2));
        });
        return ut;
      });
      svakeKanter.forEach(x => { feil++; console.log('✗', navn, fane, 'svak kant (1.4.11):', x); });
      if (over > 0) { feil++; console.log('✗', navn, fane, 'sidelengs rulling', over, 'px'); }
      brudd.forEach(x => { feil++; console.log('✗', navn, fane, x); });
    }
    await p.goto(url + 'personvern.html'); await p.waitForLoadState('networkidle');
    await p.addScriptTag({ content: axe });
    const pvBrudd = await p.evaluate(async () => (await axe.run(document, { runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'best-practice'] } })).violations.map(v => v.id + ': ' + v.help));
    pvBrudd.forEach(x => { feil++; console.log('✗', navn, 'personvern', x); });
    if (await p.evaluate(() => document.documentElement.scrollWidth - window.innerWidth) > 0) { feil++; console.log('✗', navn, 'personvern sidelengs rulling'); }
    js.forEach(x => { feil++; console.log('✗', navn, 'JavaScript-feil:', x); });
    console.log(feil ? '' : '✓', navn, 'ferdig'); await ctx.close();
  }
  await b.close(); server.close();
  console.log(feil ? `\n${feil} brudd funnet.` : '\nIngen brudd funnet.'); process.exit(feil ? 1 : 0);
})();
