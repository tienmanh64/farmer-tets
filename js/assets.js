import { ASSET_BASE } from './config.js?v=5';
// Nạp manifest + ảnh. Ảnh lỗi không làm sập game: get() trả null và renderer bỏ qua.
export class Assets {
  constructor() { this.manifest = {}; this.images = new Map(); this.failed = []; }
  async init() { this.manifest = await (await fetch(ASSET_BASE + 'manifest.json')).json(); }
  async load(keys, onProgress = () => {}) {
    const files = [...new Set(keys.map((k) => this.manifest[k]?.file).filter(Boolean))];
    keys.filter((k) => !this.manifest[k]).forEach((k) => console.warn('[assets] thiếu key trong manifest:', k));
    let done = 0;
    await Promise.all(files.map((f) => new Promise((res) => {
      const img = new Image();
      img.onload = () => { this.images.set(f, img); onProgress(++done / files.length); res(); };
      img.onerror = () => { this.failed.push(f); console.warn('[assets] lỗi tải', f); onProgress(++done / files.length); res(); };
      img.src = ASSET_BASE + f;
    })));
  }
  get(key) {
    const meta = this.manifest[key]; if (!meta) return null;
    const img = this.images.get(meta.file); return img ? { img, meta } : null;
  }
}

// Chất lượng khi thu nhỏ: tạo bản thu nhỏ từng bậc 1/2 (mipmap) để không bị răng cưa/nhiễu chấm.
export const view = { k: 1 };   // = zoom * dpr, renderer cập nhật mỗi khung
export function mip(img, eff) {
  const lvl = Math.min(5, Math.max(0, Math.floor(Math.log2(1 / Math.max(eff, 0.02)))));
  if (!lvl) return { src: img, rx: 1, ry: 1 };
  const c = img._m || (img._m = [img]);
  for (let l = 1; l <= lvl; l++) if (!c[l]) {
    const p = c[l - 1], n = document.createElement('canvas');
    n.width = Math.max(1, Math.ceil(p.width / 2)); n.height = Math.max(1, Math.ceil(p.height / 2));
    const x = n.getContext('2d'); x.imageSmoothingQuality = 'high'; x.drawImage(p, 0, 0, n.width, n.height); c[l] = n;
  }
  const m = c[lvl]; return { src: m, rx: m.width / img.width, ry: m.height / img.height };
}
