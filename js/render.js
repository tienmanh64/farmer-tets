import { TW, TH } from './config.js?v=5';
import { toScreen, toGrid, diamond } from './iso.js?v=5';
import { mip, view } from './assets.js?v=5';

const SEA = '#1fa6d8';   // trùng màu trung bình của ô nước, phòng khi ô nước chưa tải
const EXT = 16;          // số ô biển vẽ thêm ngoài bản đồ để không bao giờ lộ nền trống

export class Renderer {
  constructor(canvas, assets) {
    this.canvas = canvas; this.ctx = canvas.getContext('2d'); this.assets = assets;
    this.debug = { grid: false, anchors: false }; this.vw = 0; this.vh = 0; this.dpr = 1;
    this.resize(); addEventListener('resize', () => this.resize());
  }
  resize() {
    this.dpr = Math.min(devicePixelRatio || 1, 2); this.vw = innerWidth; this.vh = innerHeight;
    this.canvas.width = Math.round(this.vw * this.dpr); this.canvas.height = Math.round(this.vh * this.dpr);
    this.canvas.style.width = this.vw + 'px'; this.canvas.style.height = this.vh + 'px';
  }
  markAnchor(x, y, fp) {
    const c = this.ctx; c.save(); c.fillStyle = '#f0f'; c.beginPath(); c.arc(x, y, 3, 0, 7); c.fill();
    if (fp) { c.strokeStyle = 'rgba(255,0,255,.8)'; c.lineWidth = 1.5; diamond(c, fp[0], fp[1], fp[2], fp[3]); c.stroke(); }
    c.restore();
  }
  tile(a, p, k, over = 1) {
    // Ô iso 2:1 vẽ chồng 1px để không lộ khe
    const c = this.ctx, w = TW + over, h = TH + over / 2;
    c.drawImage(mip(a.img, w / a.img.width * k).src, p.x - w / 2, p.y - h / 2, w, h);
  }
  draw(world, cam, t, ui) {
    const c = this.ctx, k = this.dpr * cam.zoom; view.k = k;
    c.setTransform(1, 0, 0, 1, 0, 0);
    c.fillStyle = SEA; c.fillRect(0, 0, this.canvas.width, this.canvas.height);
    c.setTransform(k, 0, 0, k, (this.vw / 2 - cam.x * cam.zoom) * this.dpr, (this.vh / 2 - cam.y * cam.zoom) * this.dpr);
    c.imageSmoothingEnabled = true; c.imageSmoothingQuality = 'high';

    // Phạm vi ô nhìn thấy: đổi 4 góc màn hình sang lưới
    const hw = this.vw / 2 / cam.zoom + TW, hh = this.vh / 2 / cam.zoom + TH * 4;
    const cs = [[-hw, -hh], [hw, -hh], [hw, hh], [-hw, hh]].map(([x, y]) => toGrid(cam.x + x, cam.y + y));
    const i0 = Math.max(-EXT, Math.floor(Math.min(...cs.map((g) => g.u))) - 1), i1 = Math.min(world.w + EXT, Math.ceil(Math.max(...cs.map((g) => g.u))) + 1);
    const j0 = Math.max(-EXT, Math.floor(Math.min(...cs.map((g) => g.v))) - 1), j1 = Math.min(world.h + EXT, Math.ceil(Math.max(...cs.map((g) => g.v))) + 1);
    const water = this.assets.get('terrain/water_pure_' + (Math.floor(t * 2.5) % 8));
    const fr = (key) => this.assets.get(key);

    for (let j = j0; j <= j1; j++) for (let i = i0; i <= i1; i++) {
      const p = toScreen(i + 0.5, j + 0.5), ter = world.inside(i, j) ? world.terrain[j][i] : 'water';
      if (ter === 'water') { if (water) this.tile(water, p, k, 1.5); continue; }
      const sm = world.shore[j][i];
      if (sm && water) this.tile(water, p, k, 1.5);                       // nước chạy bên dưới lớp bờ
      const h = (((i * 73856093) ^ (j * 19349663)) >>> 0) % 10;           // 0..9: nửa số ô cỏ trơn, còn lại có mảng sáng/tối nhẹ
      const g = fr('terrain/grass_v' + (h < 5 ? 0 : h - 4));
      if (g) this.tile(g, p, k);
      if (ter === 'road') { const a = fr('terrain/road_' + world.roadMask(i, j)); if (a) this.tile(a, p, k); }
      else if (ter === 'soil') { const a = fr('terrain/soil'); if (a) this.tile(a, p, k); }
      if (sm) { const a = fr('terrain/shore_' + sm); if (a) this.tile(a, p, k, 1.2); }
    }
    if (this.debug.grid) {
      c.strokeStyle = 'rgba(0,0,0,.22)'; c.lineWidth = 1 / cam.zoom;
      for (let j = 0; j < world.h; j++) for (let i = 0; i < world.w; i++) { diamond(c, i, j); c.stroke(); }
    }
    const mark = (cell, col) => { if (!cell) return; c.fillStyle = col; diamond(c, cell.i, cell.j); c.fill(); c.strokeStyle = '#fff'; c.lineWidth = 2 / cam.zoom; c.stroke(); };
    mark(ui.hover, 'rgba(255,255,255,.15)'); mark(ui.selected, 'rgba(255,230,80,.28)');

    const list = world.entities.slice().sort((a, b) => a.depth - b.depth);
    for (const e of list) e.shadow(c, this);           // bóng đổ trước, sprite sau
    for (const e of list) e.draw(c, this, t);
  }
}
