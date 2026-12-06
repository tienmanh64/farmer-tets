/**
 * Farmers PWA Service Worker
 * - Relative paths compatible with GitHub Pages project subpaths (e.g. /farm-game/).
 * - Versioned cache cleanup so players never get stuck on an old version.
 * - Precaches core UI, scripts, styles, icons, and 2D sprites for fast reload & offline play
 *   of locally cached features.
 * - Caches 3D .glb models on demand; skips cross-origin cloud/Supabase API calls.
 */
const CACHE_VERSION = 'farmers-pwa-v2.0.1';
const MODEL_CACHE = 'farmers-models-v1.0.0';

const CORE_ASSETS = [
  "./",
  "./index.html",
  "./manifest.json",
  "./css/game.css",
  "./css/web-pwa.css",
  "./js/storage.js",
  "./js/cloud-adapter.js",
  "./js/pwa-mobile.js",
  "./js/game.js",
  "./assets/icons/icon-192.png",
  "./assets/icons/icon-512.png",
  "./assets/icons/icon-maskable-512.png",
  "./assets/icons/apple-touch-icon.png",
  "./assets/models/models-catalog.json",
  "./assets/images/ui/guide-avatar.webp",
  "./assets/images/ui/hud-coin.webp",
  "./assets/images/ui/hud-daily.webp",
  "./assets/images/ui/hud-diamond.webp",
  "./assets/images/ui/hud-edit.webp",
  "./assets/images/ui/hud-harbor.webp",
  "./assets/images/ui/hud-harvest.webp",
  "./assets/images/ui/hud-level-star.webp",
  "./assets/images/ui/hud-quests.webp",
  "./assets/images/ui/hud-shop.webp",
  "./assets/images/ui/hud-storage.webp",
  "./assets/images/ui/hud-store.webp",
  "./assets/images/ui/hud-tools.webp",
  "./assets/images/ui/hud-truck.webp",
  "./assets/images/ui/splash-logo.webp",
  "./assets/images/sprites/aq_crab.webp",
  "./assets/images/sprites/aq_fish.webp",
  "./assets/images/sprites/aq_shrimp.webp",
  "./assets/images/sprites/aux_milktank.webp",
  "./assets/images/sprites/baby_chicken.webp",
  "./assets/images/sprites/baby_cow.webp",
  "./assets/images/sprites/baby_duck.webp",
  "./assets/images/sprites/baby_goat.webp",
  "./assets/images/sprites/baby_pig.webp",
  "./assets/images/sprites/baby_sheep.webp",
  "./assets/images/sprites/bakery.webp",
  "./assets/images/sprites/barn.webp",
  "./assets/images/sprites/bee_extractor.webp",
  "./assets/images/sprites/bee_hive.webp",
  "./assets/images/sprites/bee_shelf.webp",
  "./assets/images/sprites/boat.webp",
  "./assets/images/sprites/bridge_wood.webp",
  "./assets/images/sprites/bush_flower.webp",
  "./assets/images/sprites/char_delivery.webp",
  "./assets/images/sprites/char_female.webp",
  "./assets/images/sprites/char_male.webp",
  "./assets/images/sprites/char_shop.webp",
  "./assets/images/sprites/crop_apple.webp",
  "./assets/images/sprites/crop_asparagus.webp",
  "./assets/images/sprites/crop_banana.webp",
  "./assets/images/sprites/crop_barley.webp",
  "./assets/images/sprites/crop_beetroot.webp",
  "./assets/images/sprites/crop_bellpepper.webp",
  "./assets/images/sprites/crop_broccoli.webp",
  "./assets/images/sprites/crop_cabbage.webp",
  "./assets/images/sprites/crop_cacao.webp",
  "./assets/images/sprites/crop_carrot.webp",
  "./assets/images/sprites/crop_chili.webp",
  "./assets/images/sprites/crop_coffee.webp",
  "./assets/images/sprites/crop_corn.webp",
  "./assets/images/sprites/crop_cotton.webp",
  "./assets/images/sprites/crop_cucumber.webp",
  "./assets/images/sprites/crop_eggplant.webp",
  "./assets/images/sprites/crop_empty.webp",
  "./assets/images/sprites/crop_garlic.webp",
  "./assets/images/sprites/crop_ginger.webp",
  "./assets/images/sprites/crop_grape.webp",
  "./assets/images/sprites/crop_lettuce.webp",
  "./assets/images/sprites/crop_mango.webp",
  "./assets/images/sprites/crop_okra.webp",
  "./assets/images/sprites/crop_onion.webp",
  "./assets/images/sprites/crop_orange.webp",
  "./assets/images/sprites/crop_peach.webp",
  "./assets/images/sprites/crop_peanut.webp",
  "./assets/images/sprites/crop_pear.webp",
  "./assets/images/sprites/crop_pineapple.webp",
  "./assets/images/sprites/crop_potato.webp",
  "./assets/images/sprites/crop_pumpkin.webp",
  "./assets/images/sprites/crop_radish.webp",
  "./assets/images/sprites/crop_rice.webp",
  "./assets/images/sprites/crop_rice_water.webp",
  "./assets/images/sprites/crop_seeded.webp",
  "./assets/images/sprites/crop_soybean.webp",
  "./assets/images/sprites/crop_sprout.webp",
  "./assets/images/sprites/crop_strawberry.webp",
  "./assets/images/sprites/crop_sugarcane.webp",
  "./assets/images/sprites/crop_sweetpotato.webp",
  "./assets/images/sprites/crop_tomato.webp",
  "./assets/images/sprites/crop_watermelon.webp",
  "./assets/images/sprites/crop_wheat.webp",
  "./assets/images/sprites/dec_bridge.webp",
  "./assets/images/sprites/dec_cart.webp",
  "./assets/images/sprites/dec_flowers.webp",
  "./assets/images/sprites/dec_fountain.webp",
  "./assets/images/sprites/dec_gate.webp",
  "./assets/images/sprites/dec_hay.webp",
  "./assets/images/sprites/dec_lamp.webp",
  "./assets/images/sprites/dec_sign.webp",
  "./assets/images/sprites/dec_table.webp",
  "./assets/images/sprites/dec_waterfall.webp",
  "./assets/images/sprites/dec_well.webp",
  "./assets/images/sprites/dec_wood.webp",
  "./assets/images/sprites/feedmill.webp",
  "./assets/images/sprites/fence_wood.webp",
  "./assets/images/sprites/flower_cluster.webp",
  "./assets/images/sprites/fountain.webp",
  "./assets/images/sprites/gate.webp",
  "./assets/images/sprites/house.webp",
  "./assets/images/sprites/item_apple.webp",
  "./assets/images/sprites/item_bread.webp",
  "./assets/images/sprites/item_carrot.webp",
  "./assets/images/sprites/item_cheese.webp",
  "./assets/images/sprites/item_corn.webp",
  "./assets/images/sprites/item_cotton.webp",
  "./assets/images/sprites/item_egg.webp",
  "./assets/images/sprites/item_feed_livestock.webp",
  "./assets/images/sprites/item_feed_poultry.webp",
  "./assets/images/sprites/item_honey.webp",
  "./assets/images/sprites/item_juice_orange.webp",
  "./assets/images/sprites/item_milk.webp",
  "./assets/images/sprites/item_orange.webp",
  "./assets/images/sprites/item_soybean.webp",
  "./assets/images/sprites/item_strawberry.webp",
  "./assets/images/sprites/item_sugar.webp",
  "./assets/images/sprites/item_sugarcane.webp",
  "./assets/images/sprites/item_tomato.webp",
  "./assets/images/sprites/item_wheat.webp",
  "./assets/images/sprites/item_wool.webp",
  "./assets/images/sprites/juv_chicken.webp",
  "./assets/images/sprites/juv_cow.webp",
  "./assets/images/sprites/juv_duck.webp",
  "./assets/images/sprites/juv_goat.webp",
  "./assets/images/sprites/juv_pig.webp",
  "./assets/images/sprites/juv_sheep.webp",
  "./assets/images/sprites/m_coffee.webp",
  "./assets/images/sprites/m_dairy.webp",
  "./assets/images/sprites/m_juice.webp",
  "./assets/images/sprites/m_kitchen.webp",
  "./assets/images/sprites/m_loom.webp",
  "./assets/images/sprites/m_sugar.webp",
  "./assets/images/sprites/pen_chicken.webp",
  "./assets/images/sprites/pen_cow.webp",
  "./assets/images/sprites/pen_duck.webp",
  "./assets/images/sprites/pen_goat.webp",
  "./assets/images/sprites/pen_pig.webp",
  "./assets/images/sprites/pen_sheep.webp",
  "./assets/images/sprites/pet_cat.webp",
  "./assets/images/sprites/pet_dog.webp",
  "./assets/images/sprites/pier_wood.webp",
  "./assets/images/sprites/rock_cluster.webp",
  "./assets/images/sprites/shop.webp",
  "./assets/images/sprites/silo.webp",
  "./assets/images/sprites/statue.webp",
  "./assets/images/sprites/statue_cow.webp",
  "./assets/images/sprites/statue_farmer.webp",
  "./assets/images/sprites/statue_windmill.webp",
  "./assets/images/sprites/tree.webp",
  "./assets/images/sprites/tree_maple.webp",
  "./assets/images/sprites/tree_oak.webp",
  "./assets/images/sprites/tree_pine.webp",
  "./assets/images/sprites/truck.webp",
  "./assets/animations/animals.webp",
  "./assets/animations/farmer.webp",
  "./assets/animations/machines.webp",
  "./assets/animations/pets.webp"
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_VERSION).then(async (cache) => {
      // Cache in batches so one slow asset never breaks installation
      const batchSize = 20;
      for (let i = 0; i < CORE_ASSETS.length; i += batchSize) {
        const slice = CORE_ASSETS.slice(i, i + batchSize);
        await Promise.allSettled(slice.map((url) => cache.add(url)));
      }
    })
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
  // Skip cross-origin requests (e.g. future Supabase Auth/DB or external CDNs)
  if (url.origin !== self.location.origin) return;

  // Navigation requests (HTML): Network-first so GitHub Pages updates appear immediately
  if (req.mode === 'navigate' || url.pathname.endsWith('/index.html') || url.pathname.endsWith('/')) {
    event.respondWith(
      fetch(req)
        .then((res) => {
          if (res && res.status === 200) {
            const clone = res.clone();
            caches.open(CACHE_VERSION).then((c) => c.put(req, clone));
          }
          return res;
        })
        .catch(() => caches.match(req).then((r) => r || caches.match('./index.html')))
    );
    return;
  }

  // 3D GLB models: Cache-first on demand
  if (url.pathname.endsWith('.glb')) {
    event.respondWith(
      caches.open(MODEL_CACHE).then((cache) =>
        cache.match(req).then((cached) => {
          if (cached) return cached;
          return fetch(req).then((res) => {
            if (res && res.status === 200) cache.put(req, res.clone());
            return res;
          });
        })
      )
    );
    return;
  }

  // Core static assets (CSS, JS, WebP, PNG, JSON): Cache-first with background refresh
  event.respondWith(
    caches.match(req).then((cached) => {
      const networkFetch = fetch(req)
        .then((res) => {
          if (res && res.status === 200) {
            const clone = res.clone();
            caches.open(CACHE_VERSION).then((c) => c.put(req, clone));
          }
          return res;
        })
        .catch(() => cached);
      return cached || networkFetch;
    })
  );
});
