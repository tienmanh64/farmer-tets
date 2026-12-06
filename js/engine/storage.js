/**
 * Dual-Layer Persistence (IndexedDB + LocalStorage) with integrity checksum & schema versioning.
 */
const SAVE_KEY = 'farmers_3d_save_v3';
const DB_NAME = 'Farmers3DGameDB';
const STORE_NAME = 'saves';
const SCHEMA_VERSION = 3;

let dbPromise = null;

function openDB() {
  if (dbPromise) return dbPromise;
  if (typeof indexedDB === 'undefined') return Promise.resolve(null);
  dbPromise = new Promise((resolve) => {
    try {
      const req = indexedDB.open(DB_NAME, 1);
      req.onupgradeneeded = (e) => {
        const db = e.target.result;
        if (!db.objectStoreNames.contains(STORE_NAME)) {
          db.createObjectStore(STORE_NAME, { keyPath: 'slot' });
        }
      };
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => resolve(null);
    } catch {
      resolve(null);
    }
  });
  return dbPromise;
}

export function computeChecksum(str) {
  let h = 0x811c9dc5;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 0x01000193);
  }
  return (h >>> 0).toString(16).padStart(8, '0');
}

function validateState(obj) {
  return !!(
    obj &&
    typeof obj === 'object' &&
    typeof obj.level === 'number' &&
    isFinite(obj.level) &&
    obj.level >= 1 &&
    typeof obj.coins === 'number' &&
    isFinite(obj.coins) &&
    Array.isArray(obj.plots) &&
    obj.inv &&
    typeof obj.inv === 'object'
  );
}

async function idbPut(slot, envelope) {
  const db = await openDB();
  if (!db) return false;
  return new Promise((resolve) => {
    try {
      const tx = db.transaction(STORE_NAME, 'readwrite');
      tx.objectStore(STORE_NAME).put({ slot, ...envelope });
      tx.oncomplete = () => resolve(true);
      tx.onerror = () => resolve(false);
    } catch {
      resolve(false);
    }
  });
}

async function idbGet(slot) {
  const db = await openDB();
  if (!db) return null;
  return new Promise((resolve) => {
    try {
      const tx = db.transaction(STORE_NAME, 'readonly');
      const req = tx.objectStore(STORE_NAME).get(slot);
      req.onsuccess = () => resolve(req.result || null);
      req.onerror = () => resolve(null);
    } catch {
      resolve(null);
    }
  });
}

export function saveGameState(state) {
  state._savedAt = Date.now();
  state._schemaVersion = SCHEMA_VERSION;
  const payload = JSON.stringify(state);
  const checksum = computeChecksum(payload);
  const envelope = { schemaVersion: SCHEMA_VERSION, updatedAt: state._savedAt, checksum, payload };

  try {
    localStorage.setItem(SAVE_KEY, payload);
    localStorage.setItem(SAVE_KEY + '_backup', payload);
    localStorage.setItem(SAVE_KEY + '_meta', JSON.stringify({ schemaVersion: SCHEMA_VERSION, updatedAt: state._savedAt, checksum }));
  } catch (e) {
    console.warn('[Storage] LocalStorage warning:', e);
  }
  idbPut(SAVE_KEY, envelope).then(() => idbPut(SAVE_KEY + '_backup', envelope)).catch(() => {});
}

export function loadLocalGameState() {
  let expectedChecksum = null;
  try {
    const meta = JSON.parse(localStorage.getItem(SAVE_KEY + '_meta') || 'null');
    if (meta && meta.checksum) expectedChecksum = meta.checksum;
  } catch {}

  for (const [key, check] of [[SAVE_KEY, true], [SAVE_KEY + '_backup', false]]) {
    try {
      const raw = localStorage.getItem(key);
      if (!raw) continue;
      if (check && expectedChecksum && computeChecksum(raw) !== expectedChecksum) continue;
      const parsed = JSON.parse(raw);
      if (validateState(parsed)) return parsed;
    } catch {}
  }
  return null;
}

export async function recoverFromIndexedDB() {
  for (const slot of [SAVE_KEY, SAVE_KEY + '_backup']) {
    const rec = await idbGet(slot);
    if (rec && typeof rec.payload === 'string') {
      if (!rec.checksum || computeChecksum(rec.payload) === rec.checksum) {
        try {
          const parsed = JSON.parse(rec.payload);
          if (validateState(parsed)) {
            try {
              localStorage.setItem(SAVE_KEY, rec.payload);
              localStorage.setItem(SAVE_KEY + '_backup', rec.payload);
            } catch {}
            return parsed;
          }
        } catch {}
      }
    }
  }
  return null;
}

export function clearAllSaves() {
  try {
    localStorage.removeItem(SAVE_KEY);
    localStorage.removeItem(SAVE_KEY + '_backup');
    localStorage.removeItem(SAVE_KEY + '_meta');
  } catch {}
  openDB().then((db) => {
    if (!db) return;
    try {
      const tx = db.transaction(STORE_NAME, 'readwrite');
      tx.objectStore(STORE_NAME).clear();
    } catch {}
  });
}
