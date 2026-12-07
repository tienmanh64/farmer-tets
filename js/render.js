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
  // Nền ruộng kiểu Hay Day: một khối đất cày liền, luống chạy dọc, mép bo tròn, viền cỏ lấn vào. Vẽ sẵn 1 lần/khối.
  field(c, f) {
    const key = f.i + ',' + f.j; this._f ||= {};
    if (!this._f[key]) {
      const W = (f.cols + f.rows) * TW / 2 + 60, H = (f.cols + f.rows) * TH / 2 + 60, ox = f.rows * TW / 2 + 30, oy = 30, sc = 2;
      const cv = document.createElement('canvas'); cv.width = W * sc; cv.height = H * sc; const x = cv.getContext('2d'); x.scale(sc, sc);
      let sd = f.i * 131 + f.j * 17; const R = () => ((sd = (sd * 16807) % 2147483647) / 2147483647);
      const P = (u, v) => [ox + (u - v) * TW / 2, oy + (u + v) * TH / 2], m = 0.07, C = f.cols, Rw = f.rows;
      const poly = () => { x.beginPath(); [[m, m], [C - m, m], [C - m, Rw - m], [m, Rw - m]].forEach(([u, v], n) => x[n ? 'lineTo' : 'moveTo'](...P(u, v))); x.closePath(); };
      x.lineJoin = 'round'; poly(); x.lineWidth = 16; x.strokeStyle = 'rgba(40,24,10,.28)'; x.stroke();       // bóng rìa
      poly(); x.fillStyle = '#6a3c1f'; x.strokeStyle = '#6a3c1f'; x.lineWidth = 12; x.fill(); x.stroke();
      x.save(); poly(); x.clip();
      for (let k = 0; k < Rw * 4; k++) {                                                  // luống dọc theo trục i
        const v = k / 4 + 0.125; x.lineCap = 'round';
        x.beginPath(); x.moveTo(...P(0, v)); x.lineTo(...P(C, v)); x.strokeStyle = '#43240f'; x.lineWidth = 5; x.stroke();
        x.beginPath(); x.moveTo(...P(0, v + 0.1)); x.lineTo(...P(C, v + 0.1)); x.strokeStyle = '#94592f'; x.lineWidth = 4; x.stroke();
      }
      for (let n = 0; n < C * Rw * 7; n++) { const [px, py] = P(R() * C, R() * Rw); x.fillStyle = R() < 0.5 ? '#b89c78' : '#3a200e'; x.beginPath(); x.arc(px, py, 1 + R() * 1.4, 0, 7); x.fill(); }
      x.restore();
      x.strokeStyle = '#2f9a1c'; x.lineWidth = 2; x.lineCap = 'round';                   // cỏ lấn ở mép
      [[0, 0, C, 0], [C, 0, C, Rw], [C, Rw, 0, Rw], [0, Rw, 0, 0]].forEach(([u0, v0, u1, v1], e) => {
        for (let n = 0; n < (e % 2 ? Rw : C) * 5; n++) {
          const t = R(), [px, py] = P(u0 + (u1 - u0) * t, v0 + (v1 - v0) * t), a = -Math.PI / 2 + (R() - 0.5) * 1.2, l = 3 + R() * 5;
          x.beginPath(); x.moveTo(px, py + 1); x.lineTo(px + Math.cos(a) * l, py + Math.sin(a) * l); x.stroke();
        }
      });
      this._f[key] = { cv, ox, oy, W, H };
    }
    const g = this._f[key], p = toScreen(f.i, f.j); c.drawImage(g.cv, p.x - g.ox, p.y - g.oy, g.W, g.H);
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
      if (sm) { const a = fr('terrain/shore_' + sm); if (a) this.tile(a, p, k, 1.2); }
    }
    for (const f of world.data.fields || []) this.field(c, f);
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
