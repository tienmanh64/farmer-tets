// Compatibility cleanup for any previously registered Farmers worker; network-first, no stale bundles.
const CACHE_NAME='farmers-core-v2.1.0';
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil((async()=>{for(const k of await caches.keys()) if(k.startsWith('farmers-core-')&&k!==CACHE_NAME) await caches.delete(k);await self.clients.claim();})()));
// No fetch handler: normal browser HTTP caching applies. Register a tested offline worker later.
