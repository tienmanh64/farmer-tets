/**
 * Farmers 3.0 — Viewport-Independent Isometric Camera (Section 07)
 * Guarantees the 44x44 world ALWAYS fills 100% of the viewport at every valid camera position & zoom.
 * Zero floating diamond edges or empty background void.
 */
import { gridToWorld, MAP_COLS, MAP_ROWS } from '../world/world.js';

export class Camera {
  constructor() {
    this.width = 1280;
    this.height = 720;
    this.defaultGrid = { gx: 18.2, gy: 19.2 };
    const start = gridToWorld(this.defaultGrid.gx, this.defaultGrid.gy);
    this.x = start.x;
    this.y = start.y;
    this.zoom = 1.16;
    this.minZoom = 0.78;
    this.maxZoom = 1.85;
    this.target = null; // Smooth camera glide target { x, y, zoom }
  }

  resize(w, h) {
    this.width = Math.max(1, w);
    this.height = Math.max(1, h);
    // Ensure minZoom is high enough so viewport never exceeds inner inscribed rectangle of the 44x44 diamond
    const maxSafeWorldW = 2100;
    const maxSafeWorldH = 1050;
    this.minZoom = Math.max(0.75, this.width / maxSafeWorldW, this.height / maxSafeWorldH);
    if (this.zoom < this.minZoom) this.zoom = this.minZoom;
    this.clamp();
  }

  reset() {
    const p = gridToWorld(this.defaultGrid.gx, this.defaultGrid.gy);
    this.target = { x: p.x, y: p.y, zoom: Math.max(this.minZoom, 1.16) };
  }

  focusOnGrid(gx, gy, zoom = null) {
    const p = gridToWorld(gx, gy);
    this.target = { x: p.x, y: p.y, zoom: zoom ? Math.max(this.minZoom, Math.min(this.maxZoom, zoom)) : this.zoom };
  }

  update(dt) {
    if (!this.target) return;
    const k = Math.min(1, dt * 7);
    this.x += (this.target.x - this.x) * k;
    this.y += (this.target.y - this.y) * k;
    this.zoom += (this.target.zoom - this.zoom) * k;
    this.clamp();
    if (Math.hypot(this.target.x - this.x, this.target.y - this.y) < 1.5 && Math.abs(this.target.zoom - this.zoom) < 0.005) {
      this.target = null;
    }
  }

  panBy(dx, dy) {
    this.target = null;
    this.x -= dx / this.zoom;
    this.y -= dy / this.zoom;
    this.clamp();
  }

  zoomAt(factor, sx, sy) {
    this.target = null;
    const before = this.screenToWorld(sx, sy);
    this.zoom = Math.max(this.minZoom, Math.min(this.maxZoom, this.zoom * factor));
    const after = this.screenToWorld(sx, sy);
    this.x += (before.x - after.x);
    this.y += (before.y - after.y);
    this.clamp();
  }

  clamp() {
    // Inscribed safe diamond center is at grid (22, 22) -> world (0, 1408)
    const center = gridToWorld(MAP_COLS / 2, MAP_ROWS / 2);
    const halfW = (this.width / 2) / this.zoom;
    const halfH = (this.height / 2) / this.zoom;

    // For a 44x44 diamond centered at (0, 1408), safe inner box keeps all 4 viewport corners inside terrain:
    // |wx|/2816 + |wy - 1408|/1408 <= 0.92
    const maxDx = Math.max(0, 1180 - halfW);
    const maxDy = Math.max(0, 620 - halfH);
    this.x = Math.max(center.x - maxDx, Math.min(center.x + maxDx, this.x));
    this.y = Math.max(center.y - maxDy, Math.min(center.y + maxDy, this.y));
  }

  worldToScreen(wx, wy) {
    return {
      x: (wx - this.x) * this.zoom + this.width / 2,
      y: (wy - this.y) * this.zoom + this.height / 2
    };
  }

  screenToWorld(sx, sy) {
    return {
      x: (sx - this.width / 2) / this.zoom + this.x,
      y: (sy - this.height / 2) / this.zoom + this.y
    };
  }
}
