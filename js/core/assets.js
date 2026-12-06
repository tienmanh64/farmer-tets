/**
 * Asset Manager — Loads assets-metadata.json and preloads all transparent WebP sprites.
 */
export class AssetManager {
  constructor() {
    this.meta = {};
    this.images = new Map();
    this.loadedCount = 0;
    this.totalCount = 0;
  }

  async loadAll(onProgress) {
    const res = await fetch('./assets/metadata/assets-metadata.json');
    this.meta = await res.json();
    const entries = Object.values(this.meta);
    this.totalCount = entries.length;
    this.loadedCount = 0;

    await Promise.all(
      entries.map((item) => new Promise((resolve) => {
        const img = new Image();
        img.onload = () => {
          this.images.set(item.id, img);
          this.loadedCount += 1;
          onProgress?.(this.loadedCount, this.totalCount);
          resolve();
        };
        img.onerror = () => {
          this.loadedCount += 1;
          onProgress?.(this.loadedCount, this.totalCount);
          resolve();
        };
        img.src = item.path;
      }))
    );
  }

  get(id) {
    return this.images.get(id) || null;
  }

  getMeta(id) {
    return this.meta[id] || { anchor: { x: 0.5, y: 0.8 }, width: 128, height: 128, shadow: 'soft_ellipse' };
  }
}
