/**
 * Farmers 2.5D PWA Service Worker (v3.1.2)
 * - Network-First for HTML, CSS, and JS so GitHub Pages updates never mix old JS with new HTML.
 * - Instant skipWaiting() + clients.claim() to evict stale caches cleanly.
 * - Cache-First on demand for all 479 .glb 3D models & pinned Three.js CDN.
 */
const CACHE_VERSION = 'farmers-25d-pwa-v3.1.2';
const MODEL_CACHE = 'farmers-3d-models-v1.0.0';

const CORE_ASSETS = [
  './',
  './index.html',
  './manifest.json',
  './assets/icons/icon-192.png',
  './assets/icons/icon-512.png',
  './assets/icons/icon-maskable-512.png',
  './assets/icons/apple-touch-icon.png',
];

self.addEventListener('install', (event) => {
  self.skipWaiting();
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
  if (event.data && event.data.type === 'SKIP_WAITING') self.skipWaiting();
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);

  if (url.origin === 'https://cdn.jsdelivr.net' && url.pathname.includes('/three@')) {
    event.respondWith(
      caches.open(CACHE_VERSION).then((cache) =>
        cache.match(req).then((c) => c || fetch(req).then((r) => { if (r.ok) cache.put(req, r.clone()); return r; }))
      )
    );
    return;
  }

  if (url.origin !== self.location.origin) return;

  // 479 .glb 3D models: Cache-first on demand
  if (url.pathname.endsWith('.glb')) {
    event.respondWith(
      caches.open(MODEL_CACHE).then((cache) =>
        cache.match(req).then((c) => c || fetch(req).then((r) => { if (r.ok) cache.put(req, r.clone()); return r; }))
      )
    );
    return;
  }

  // HTML, CSS, JS, JSON: Network-first with offline cache fallback (prevents version mismatch!)
  event.respondWith(
    fetch(req)
      .then((res) => {
        if (res.ok) caches.open(CACHE_VERSION).then((c) => c.put(req, res.clone()));
        return res;
      })
      .catch(() => caches.match(req).then((r) => r || (req.mode === 'navigate' ? caches.match('./index.html') : undefined)))
  );
});
