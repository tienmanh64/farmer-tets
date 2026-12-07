import { TW, TH } from './config.js?v=5';
import { toGrid } from './iso.js?v=5';
// Camera iso cố định kiểu Hay Day: chỉ kéo + zoom, tâm camera bị giữ trong vùng đảo (tính theo lưới, không phải hộp chữ nhật).
export class Camera {
  constructor(land, margin = 3) {
    this.x = 0; this.y = 0; this.zoom = 1; this.minZoom = 0.45; this.maxZoom = 1.8;
    this.b = { u0: land.i0 - margin, u1: land.i1 + 1 + margin, v0: land.j0 - margin, v1: land.j1 + 1 + margin };
  }
  clamp() {
    const g = toGrid(this.x, this.y), b = this.b;
    const u = Math.min(b.u1, Math.max(b.u0, g.u)), v = Math.min(b.v1, Math.max(b.v0, g.v));
    if (u !== g.u || v !== g.v) { this.x = (u - v) * TW / 2; this.y = (u + v) * TH / 2; }
  }
  setZoom(z) { this.zoom = Math.min(this.maxZoom, Math.max(this.minZoom, z)); }
  toWorld(sx, sy, vw, vh) { return { x: (sx - vw / 2) / this.zoom + this.x, y: (sy - vh / 2) / this.zoom + this.y }; }
  zoomAt(factor, sx, sy, vw, vh) {
    const before = this.toWorld(sx, sy, vw, vh); this.setZoom(this.zoom * factor);
    const after = this.toWorld(sx, sy, vw, vh);
    this.x += before.x - after.x; this.y += before.y - after.y; this.clamp();
  }
  pan(dxScreen, dyScreen) { this.x -= dxScreen / this.zoom; this.y -= dyScreen / this.zoom; this.clamp(); }
}
