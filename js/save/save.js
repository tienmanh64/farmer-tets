/**
 * Local Save, Schema Versioning, Backup Export/Import & Offline Catch-up (Section 17)
 */
export const SAVE_KEY = 'farmers_core_save_v2';
export const SAVE_VERSION = 2;

export class SaveManager {
  constructor() {
    this.hasStorage = typeof localStorage !== 'undefined';
  }

  save(state) {
    if (!this.hasStorage) return false;
    try {
      const payload = {
        version: SAVE_VERSION,
        savedAt: Date.now(),
        state
      };
      localStorage.setItem(SAVE_KEY, JSON.stringify(payload));
      return true;
    } catch {
      return false;
    }
  }

  load() {
    if (!this.hasStorage) return null;
    try {
      const raw = localStorage.getItem(SAVE_KEY);
      if (!raw) return null;
      const parsed = JSON.parse(raw);
      if (!parsed || !parsed.state) return null;
      return {
        version: parsed.version || 1,
        savedAt: parsed.savedAt || Date.now(),
        state: parsed.state
      };
    } catch {
      return null;
    }
  }

  exportBackup(state) {
    return JSON.stringify({ version: SAVE_VERSION, exportedAt: Date.now(), state }, null, 2);
  }

  importBackup(jsonStr) {
    const parsed = JSON.parse(jsonStr);
    if (!parsed || !parsed.state || !Array.isArray(parsed.state.plots)) {
      throw new Error('File sao lưu không hợp lệ.');
    }
    return parsed.state;
  }

  reset() {
    if (this.hasStorage) localStorage.removeItem(SAVE_KEY);
  }
}
