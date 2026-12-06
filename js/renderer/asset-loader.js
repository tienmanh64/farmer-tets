/**
 * Asset Loader — Loads all PNG sprites and animation sheets from Farmers Asset Pack.
 */
import { ASSET_BASE, STATIC_SPRITES, ANIMATION_SHEETS } from '../config/assets-config.js';

export class AssetLoader {
  constructor() {
    this.images = new Map();
    this.sheets = new Map();
    this.manifest = {};
    this.loadedCount = 0;
    this.failed = [];
    this.totalCount = STATIC_SPRITES.length + Object.keys(ANIMATION_SHEETS).length;
  }

  async loadAll(onProgress) {
    try {
      const res = await fetch(`${ASSET_BASE}/manifest.json`);
      if (res.ok) this.manifest = await res.json();
    } catch {}

    const tasks = [];
    for (const key of STATIC_SPRITES) {
      tasks.push(this.loadImage(`${ASSET_BASE}/${key}.png`).then(img => {
        if (img) this.images.set(key, img); else this.failed.push(`${ASSET_BASE}/${key}.png`);
        this.loadedCount++;
        onProgress?.(this.loadedCount / Math.max(1, this.totalCount));
      }));
    }
    for (const [key, def] of Object.entries(ANIMATION_SHEETS)) {
      tasks.push(this.loadImage(`${ASSET_BASE}/${def.file}`).then(img => {
        if (img) this.sheets.set(key, img); else this.failed.push(`${ASSET_BASE}/${def.file}`);
        this.loadedCount++;
        onProgress?.(this.loadedCount / Math.max(1, this.totalCount));
      }));
    }
    await Promise.all(tasks);
    if (this.failed.length) console.warn('Farmers: missing assets', this.failed);
  }

  loadImage(src) {
    return new Promise((resolve) => {
      let done = false;
      const finish = (val) => { if (!done) { done = true; clearTimeout(timer); resolve(val); } };
      const timer = setTimeout(() => finish(null), 10000);
      const img = new Image();
      img.onload = () => finish(img);
      img.onerror = () => finish(null);
      img.src = src;
    });
  }

  get(key) {
    return this.images.get(key) || null;
  }

  getSheet(key) {
    return this.sheets.get(key) || null;
  }
}
