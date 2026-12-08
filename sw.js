// Service worker: rende l'app utilizzabile offline.
// Per pubblicare un aggiornamento cambia il numero di versione.
const VERSION = 'canti-v11';
const RUNTIME = 'canti-runtime-v1';
const CORE = ['./', './index.html', './canti.json', './manifest.webmanifest', './icon-192.png', './icon-512.png', './icon-maskable-512.png', './apple-touch-icon.png', './favicon-32.png'];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(VERSION).then((c) => c.addAll(CORE)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== VERSION && k !== RUNTIME).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);

  // Archivio comune: prima la rete (per avere i canti nuovi), la copia salvata se offline.
  if (url.origin === self.location.origin && url.pathname.endsWith('/canti.json')) {
    e.respondWith(
      caches.open(VERSION).then((cache) =>
        fetch(req, { cache: 'no-store' })
          .then((res) => { if (res.ok) cache.put('./canti.json', res.clone()); return res; })
          .catch(() => cache.match('./canti.json'))
      )
    );
    return;
  }

  if (url.origin === self.location.origin) {
    // Stale-while-revalidate: risponde subito dalla cache e aggiorna in background.
    e.respondWith(
      caches.open(VERSION).then(async (cache) => {
        const cached = await cache.match(req, { ignoreSearch: true });
        const fresh = fetch(req)
          .then((res) => { if (res.ok) cache.put(req, res.clone()); return res; })
          .catch(() => cached);
        return cached || fresh;
      })
    );
    return;
  }

  // Librerie OCR (Tesseract.js) e dati della lingua: cache-first.
  if (url.hostname === 'cdn.jsdelivr.net' || url.hostname === 'tessdata.projectnaptha.com') {
    e.respondWith(
      caches.open(RUNTIME).then(async (cache) => {
        const cached = await cache.match(req);
        if (cached) return cached;
        const res = await fetch(req);
        if (res.ok || res.type === 'opaque') cache.put(req, res.clone());
        return res;
      })
    );
  }
});
