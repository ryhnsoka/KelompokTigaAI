/* ============================================================
   RapiKan – Service Worker
   Strategi: Cache-First untuk aset statis, Network-First untuk font
   ============================================================ */

const CACHE = 'rapikan-v2';
const FONT_CACHE = 'rapikan-fonts-v1';

/* Aset yang langsung di-cache saat install (landing, aplikasi, pembelian) */
const STATIC = [
  './',
  './index.html',
  './app/index.html',
  './pembelian.html',
  './manifest.json',
  './icons/icon-192.png',
  './icons/icon-512.png'
];

/* Domain font Google – di-cache terpisah agar bisa diperbarui */
const FONT_ORIGINS = [
  'https://fonts.googleapis.com',
  'https://fonts.gstatic.com'
];

/* ---- Install: simpan aset utama ---- */
self.addEventListener('install', e => {
  e.waitUntil(
    caches.open(CACHE)
      .then(c => c.addAll(STATIC))
      .then(() => self.skipWaiting())
  );
});

/* ---- Activate: hapus cache lama ---- */
self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys().then(keys =>
      Promise.all(
        keys
          .filter(k => k !== CACHE && k !== FONT_CACHE)
          .map(k => caches.delete(k))
      )
    ).then(() => self.clients.claim())
  );
});

/* ---- Fetch: strategi hybrid ---- */
self.addEventListener('fetch', e => {
  const url = new URL(e.request.url);

  /* Font Google: Cache-First, simpan jika belum ada */
  if (FONT_ORIGINS.some(o => url.origin === new URL(o).origin)) {
    e.respondWith(
      caches.open(FONT_CACHE).then(c =>
        c.match(e.request).then(cached => {
          if (cached) return cached;
          return fetch(e.request).then(res => {
            c.put(e.request, res.clone());
            return res;
          });
        })
      )
    );
    return;
  }

  /* Aset lokal: Cache-First */
  if (url.origin === location.origin) {
    e.respondWith(
      caches.match(e.request).then(cached =>
        cached || fetch(e.request).then(res => {
          /* Simpan respons segar ke cache */
          if (res.status === 200) {
            caches.open(CACHE).then(c => c.put(e.request, res.clone()));
          }
          return res;
        })
      )
    );
    return;
  }

  /* Permintaan lain: langsung ke network */
  e.respondWith(fetch(e.request));
});
