/**
 * Save Manager — Dual-layer IndexedDB + LocalStorage with FNV-1a checksum & schema versioning.
 */
const SAVE_KEY = 'farmers_foundation_v1_save';
const DB_NAME = 'FarmersFoundationDB';
const STORE = 'saves';
const SCHEMA = 1;

let dbP = null;
function openDB() {
  if (dbP) return dbP;
  if (typeof indexedDB === 'undefined') return Promise.resolve(null);
  dbP = new Promise((resolve) => {
    try {
      const req = indexedDB.open(DB_NAME, 1);
      req.onupgradeneeded = (e) => {
        const db = e.target.result;
        if (!db.objectStoreNames.contains(STORE)) db.createObjectStore(STORE, { keyPath: 'slot' });
      };
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => resolve(null);
    } catch { resolve(null); }
  });
  return dbP;
}

export function checksum(str) {
  let h = 0x811c9dc5;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 0x01000193);
  }
  return (h >>> 0).toString(16).padStart(8, '0');
}

function isValid(o) {
  return !!(o && typeof o === 'object' && typeof o.level === 'number' && Array.isArray(o.plots) && o.inv);
}

export class SaveManager {
  save(state) {
    state._savedAt = Date.now();
    state._schema = SCHEMA;
    const raw = JSON.stringify(state);
    const sum = checksum(raw);
    try {
      localStorage.setItem(SAVE_KEY, raw);
      localStorage.setItem(SAVE_KEY + '_bak', raw);
      localStorage.setItem(SAVE_KEY + '_meta', JSON.stringify({ sum, at: state._savedAt, schema: SCHEMA }));
    } catch {}
    openDB().then((db) => {
      if (!db) return;
      try {
        const tx = db.transaction(STORE, 'readwrite');
        tx.objectStore(STORE).put({ slot: 'primary', raw, sum, at: state._savedAt });
      } catch {}
    });
  }

  loadLocal() {
    let expected = null;
    try { expected = JSON.parse(localStorage.getItem(SAVE_KEY + '_meta') || 'null')?.sum || null; } catch {}
    for (const [k, verify] of [[SAVE_KEY, true], [SAVE_KEY + '_bak', false]]) {
      try {
        const raw = localStorage.getItem(k);
        if (!raw) continue;
        if (verify && expected && checksum(raw) !== expected) continue;
        const parsed = JSON.parse(raw);
        if (isValid(parsed)) return parsed;
      } catch {}
    }
    return null;
  }

  async recoverIDB() {
    const db = await openDB();
    if (!db) return null;
    return new Promise((resolve) => {
      try {
        const tx = db.transaction(STORE, 'readonly');
        const req = tx.objectStore(STORE).get('primary');
        req.onsuccess = () => {
          const rec = req.result;
          if (rec && rec.raw && (!rec.sum || checksum(rec.raw) === rec.sum)) {
            try {
              const p = JSON.parse(rec.raw);
              if (isValid(p)) return resolve(p);
            } catch {}
          }
          resolve(null);
        };
        req.onerror = () => resolve(null);
      } catch { resolve(null); }
    });
  }

  clear() {
    try {
      localStorage.removeItem(SAVE_KEY);
      localStorage.removeItem(SAVE_KEY + '_bak');
      localStorage.removeItem(SAVE_KEY + '_meta');
    } catch {}
  }
}
