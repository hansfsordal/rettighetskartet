/* Felles hjelpere: liten webserver for src-mappen og oppstart av nettleser. */
const http = require('http'), fs = require('fs'), path = require('path');
let pw; try { pw = require('playwright'); } catch (e) { pw = require('playwright-core'); }
const ROT = path.join(__dirname, '..', 'src');
const TYPER = { '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.woff2': 'font/woff2', '.png': 'image/png', '.svg': 'image/svg+xml', '.webmanifest': 'application/manifest+json' };
function startServer() {
  return new Promise(res => {
    const s = http.createServer((req, rsp) => {
      let f = decodeURIComponent(req.url.split('?')[0]); if (f.endsWith('/')) f += 'index.html';
      const fil = path.join(ROT, path.normalize(f));
      if (!fil.startsWith(ROT) || !fs.existsSync(fil)) { rsp.writeHead(404); return rsp.end(); }
      rsp.writeHead(200, { 'Content-Type': TYPER[path.extname(fil)] || 'application/octet-stream' }); fs.createReadStream(fil).pipe(rsp);
    }).listen(0, () => res({ server: s, url: 'http://localhost:' + s.address().port + '/' }));
  });
}
function startNettleser() {
  const opt = process.env.CHROMIUM_PATH ? { executablePath: process.env.CHROMIUM_PATH } : {};
  return pw.chromium.launch(opt);
}
module.exports = { startServer, startNettleser };
