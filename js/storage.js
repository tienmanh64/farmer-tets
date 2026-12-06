/**
 * FarmersStorage — Dual-Layer Persistence (IndexedDB + LocalStorage)
 * - Preserves existing SAVE_KEY ('nong_trai_ban_be_v8_masterplan') without wiping old data.
 * - Adds lightweight integrity checksum & schema version tracking for safe upgrades.
 * - Writes synchronously to LocalStorage (safe on pagehide/tab close) and mirrors
 *   asynchronously to IndexedDB (resilient against mobile storage eviction).
 */
(function (global) {
  'use strict';

  const DB_NAME = 'FarmersGameDB';
  const DB_VERSION = 1;
  const STORE_NAME = 'saves';
  const SCHEMA_VERSION = 2;

  let dbPromise = null;

  function openDB() {
    if (dbPromise) return dbPromise;
    if (typeof indexedDB === 'undefined') {
      return Promise.resolve(null);
    }
    dbPromise = new Promise((resolve) => {
      try {
        const req = indexedDB.open(DB_NAME, DB_VERSION);
        req.onupgradeneeded = (e) => {
          const db = e.target.result;
          if (!db.objectStoreNames.contains(STORE_NAME)) {
            db.createObjectStore(STORE_NAME, { keyPath: 'slot' });
          }
        };
        req.onsuccess = () => resolve(req.result);
        req.onerror = () => resolve(null);
      } catch (e) {
        resolve(null);
      }
    });
    return dbPromise;
  }

  // Fast deterministic FNV-1a 32-bit checksum for save corruption detection
  function computeChecksum(str) {
    let h = 0x811c9dc5;
    for (let i = 0; i < str.length; i++) {
      h ^= str.charCodeAt(i);
      h = Math.imul(h, 0x01000193);
    }
    return (h >>> 0).toString(16).padStart(8, '0');
  }

  function validateParsedState(obj) {
    if (!obj || typeof obj !== 'object') return false;
    if (typeof obj.level !== 'number' || !isFinite(obj.level) || obj.level < 1) return false;
    if (typeof obj.coins !== 'number' || !isFinite(obj.coins) || obj.coins < 0) return false;
    if (!Array.isArray(obj.plots)) return false;
    if (!obj.inv || typeof obj.inv !== 'object') return false;
    return true;
  }

  function migrateStateIfNeeded(obj) {
    if (!obj || typeof obj !== 'object') return obj;
    // Preserve all existing fields; stamp non-destructive schema metadata
    if (!obj._storageSchema || obj._storageSchema < SCHEMA_VERSION) {
      obj._storageSchema = SCHEMA_VERSION;
    }
    return obj;
  }

  function wrapEnvelope(serializedPayload, saveVersion) {
    return {
      schemaVersion: SCHEMA_VERSION,
      saveVersion: saveVersion || 9,
      updatedAt: Date.now(),
      checksum: computeChecksum(serializedPayload),
      payload: serializedPayload,
    };
  }

  function unwrapEnvelope(raw) {
    if (!raw || typeof raw !== 'string') return null;
    try {
      const parsed = JSON.parse(raw);
      // Support legacy raw state directly stored in LocalStorage (backwards compatible)
      if (parsed && typeof parsed.payload === 'string' && parsed.checksum) {
        const expected = computeChecksum(parsed.payload);
        if (expected !== parsed.checksum) {
          console.warn('[FarmersStorage] Checksum mismatch detected, falling back to backup.');
          return null;
        }
        const inner = JSON.parse(parsed.payload);
        return validateParsedState(inner) ? migrateStateIfNeeded(inner) : null;
      }
      return validateParsedState(parsed) ? migrateStateIfNeeded(parsed) : null;
    } catch (e) {
      return null;
    }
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
      } catch (e) {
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
      } catch (e) {
        resolve(null);
      }
    });
  }

  function saveSyncAndAsync(saveKey, stateObj, serialized) {
    const payload = serialized || JSON.stringify(stateObj);
    const saveVer = (stateObj && stateObj.saveVersion) || 9;
    const envelope = wrapEnvelope(payload, saveVer);
    const metaKey = saveKey + '_meta';

    // 1. Synchronous LocalStorage write (exact legacy format for 100% compatibility + checksum meta)
    try {
      localStorage.setItem(saveKey, payload);
      localStorage.setItem(saveKey + '_backup', payload);
      localStorage.setItem(metaKey, JSON.stringify({
        schemaVersion: envelope.schemaVersion,
        saveVersion: envelope.saveVersion,
        updatedAt: envelope.updatedAt,
        checksum: envelope.checksum,
      }));
    } catch (e) {
      console.warn('[FarmersStorage] LocalStorage quota/write warning:', e);
    }

    // 2. Asynchronous IndexedDB mirror (primary + backup)
    idbPut(saveKey, envelope).then(() => idbPut(saveKey + '_backup', envelope)).catch(() => {});
  }

  function loadBestLocal(saveKey) {
    const metaKey = saveKey + '_meta';
    let expectedChecksum = null;
    try {
      const metaRaw = localStorage.getItem(metaKey);
      if (metaRaw) {
        const meta = JSON.parse(metaRaw);
        if (meta && typeof meta.checksum === 'string') expectedChecksum = meta.checksum;
      }
    } catch (e) {}

    // Try primary
    try {
      const raw = localStorage.getItem(saveKey);
      if (raw) {
        if (!expectedChecksum || computeChecksum(raw) === expectedChecksum) {
          const valid = unwrapEnvelope(raw);
          if (valid) return valid;
        }
      }
    } catch (e) {}

    // Fallback to backup
    try {
      const bak = localStorage.getItem(saveKey + '_backup');
      if (bak) {
        const valid = unwrapEnvelope(bak);
        if (valid) return valid;
      }
    } catch (e) {}

    return null;
  }

  async function recoverFromIndexedDB(saveKey) {
    for (const slot of [saveKey, saveKey + '_backup']) {
      const rec = await idbGet(slot);
      if (rec && typeof rec.payload === 'string') {
        if (!rec.checksum || computeChecksum(rec.payload) === rec.checksum) {
          const valid = unwrapEnvelope(rec.payload);
          if (valid) {
            // Re-hydrate LocalStorage so next load is instant
            try {
              localStorage.setItem(saveKey, rec.payload);
              localStorage.setItem(saveKey + '_backup', rec.payload);
            } catch (e) {}
            return valid;
          }
        }
      }
    }
    return null;
  }

  global.FarmersStorage = {
    SCHEMA_VERSION,
    DB_NAME,
    computeChecksum,
    validateParsedState,
    migrateStateIfNeeded,
    saveSyncAndAsync,
    loadBestLocal,
    recoverFromIndexedDB,
  };
})(window);
