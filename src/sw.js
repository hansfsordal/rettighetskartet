/* Tjenestearbeider for Rettighetskartet.
   Lagrer sidens filer på enheten, så kartet virker uten nett (for eksempel i et møte uten dekning).
   Endre VERSJON hver gang innholdet oppdateres, ellers kan brukere se gammel versjon. */
const VERSJON = 'rk-2026-12-09i';
const FILER = [
  './', './index.html', './personvern.html', './manifest.webmanifest', './fonts/fonts.css',
  './fonts/atkinson-hyperlegible-latin-400-normal.woff2', './fonts/atkinson-hyperlegible-latin-400-italic.woff2',
  './fonts/atkinson-hyperlegible-latin-700-normal.woff2', './fonts/familjen-grotesk-latin-500-normal.woff2',
  './fonts/familjen-grotesk-latin-600-normal.woff2', './fonts/familjen-grotesk-latin-700-normal.woff2',
  './icons/ikon.svg', './icons/ikon-192.png', './icons/ikon-512.png'
];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSJON).then(c => c.addAll(FILER)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== VERSJON).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
/* Nett først for selve siden, så nytt innhold vises når det finnes. Lagret kopi når nettet mangler. */
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return;
  if (req.mode === 'navigate') {
    e.respondWith(fetch(req).then(r => { const k = r.clone(); caches.open(VERSJON).then(c => c.put('./index.html', k)); return r; })
      .catch(() => caches.match('./index.html')));
    return;
  }
  e.respondWith(caches.match(req).then(hit => hit || fetch(req)));
});
