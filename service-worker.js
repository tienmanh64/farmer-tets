/**
 * Farmers 3D PWA Service Worker
 * - Relative paths compatible with GitHub Pages project subpaths.
 * - Precaches core app shell & JS modules; caches 479 .glb 3D models & Three.js CDN on demand.
 * - Versioned cache cleanup so players never get stuck on old versions.
 */
const CACHE_VERSION = 'farmers-25d-pwa-v3.1.0';
const MODEL_CACHE = 'farmers-3d-models-v1.0.0';

const CORE_ASSETS = [
  './',
  './index.html',
  './manifest.json',
  './css/main.css',
  './js/main.js',
  './js/data/catalog.js',
  './js/data/model-paths.js',
  './js/engine/storage.js',
  './js/engine/audio.js',
  './js/engine/cloud-adapter.js',
  './js/engine/pwa-mobile.js',
  './js/engine/game-state.js',
  './js/engine/textures.js',
  './js/engine/scene3d.js',
  './js/engine/ui.js',
  './assets/icons/icon-192.png',
  './assets/icons/icon-512.png',
  './assets/icons/icon-maskable-512.png',
  './assets/icons/apple-touch-icon.png',
  './assets/models/models-catalog.json',
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_VERSION).then((cache) =>
      Promise.allSettled(CORE_ASSETS.map((url) => cache.add(url)))
    )
  );
});

self.addEventListener('activate', (event) => {
  const keep = new Set([CACHE_VERSION, MODEL_CACHE]);
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => !keep.has(k)).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('message', (event) => {
  if (event.data && event.data.type === 'SKIP_WAITING') {
    self.skipWaiting();
  }
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);

  // Cache pinned Three.js CDN scripts on first fetch
  if (url.origin === 'https://cdn.jsdelivr.net' && url.pathname.includes('/three@')) {
    event.respondWith(
      caches.open(CACHE_VERSION).then((cache) =>
        cache.match(req).then((cached) =>
          cached || fetch(req).then((res) => { if (res.ok) cache.put(req, res.clone()); return res; })
        )
      )
    );
    return;
  }

  if (url.origin !== self.location.origin) return;

  // Network-first for HTML navigation so GitHub Pages updates appear immediately
  if (req.mode === 'navigate' || url.pathname.endsWith('/index.html') || url.pathname.endsWith('/')) {
    event.respondWith(
      fetch(req)
        .then((res) => {
          if (res.ok) caches.open(CACHE_VERSION).then((c) => c.put(req, res.clone()));
          return res;
        })
        .catch(() => caches.match(req).then((r) => r || caches.match('./index.html')))
    );
    return;
  }

  // Cache-first on demand for 479 .glb 3D models
  if (url.pathname.endsWith('.glb')) {
    event.respondWith(
      caches.open(MODEL_CACHE).then((cache) =>
        cache.match(req).then((cached) =>
          cached || fetch(req).then((res) => { if (res.ok) cache.put(req, res.clone()); return res; })
        )
      )
    );
    return;
  }

  // Stale-while-revalidate for JS/CSS/icons
  event.respondWith(
    caches.match(req).then((cached) => {
      const net = fetch(req)
        .then((res) => { if (res.ok) caches.open(CACHE_VERSION).then((c) => c.put(req, res.clone())); return res; })
        .catch(() => cached);
      return cached || net;
    })
  );
});
