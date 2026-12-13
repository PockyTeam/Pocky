/* Pocky offline support. Bump VERSION when you upload a new version of the app. */
const VERSION = 'pocky-v2';
const SHELL = [
  './', './index.html', './config.js', './manifest.webmanifest', './icon-180.png', './icon-192.png', './icon-512.png',
  './fonts/material-symbols-rounded.woff2', './fonts/space-grotesk-latin-wght-normal.woff2', './fonts/space-grotesk-latin-ext-wght-normal.woff2',
  './fonts/bricolage-grotesque-latin-opsz-normal.woff2', './fonts/bricolage-grotesque-latin-ext-opsz-normal.woff2',
  './fonts/space-mono-latin-400-normal.woff2', './fonts/space-mono-latin-700-normal.woff2',
];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(SHELL)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== VERSION).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return;
  const isPage = req.mode === 'navigate' || new URL(req.url).pathname.endsWith('/config.js');
  if (isPage) {
    // the app page: try the internet first (to get updates), fall back to the saved copy
    const key = req.mode === 'navigate' ? './index.html' : req;
    e.respondWith(fetch(req).then(res => { const cp = res.clone(); caches.open(VERSION).then(c => c.put(key, cp)); return res; })
      .catch(() => caches.match(key)));
    return;
  }
  // fonts, icons, photos: use the saved copy, fetch and save it the first time
  e.respondWith(caches.match(req).then(hit => hit || fetch(req).then(res => {
    if (res.ok) { const cp = res.clone(); caches.open(VERSION).then(c => c.put(req, cp)); }
    return res;
  })));
});
