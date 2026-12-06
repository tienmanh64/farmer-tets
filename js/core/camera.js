/**
 * Isometric 2.5D Camera with smooth pan, pinch/wheel zoom, and world bounds clamping.
 */
export class Camera {
  constructor() {
    this.x = -60;
    this.y = 540;
    this.zoom = 0.88;
    this.minZoom = 0.45;
    this.maxZoom = 1.65;
    this.width = 1280;
    this.height = 720;
  }

  resize(w, h) {
    this.width = Math.max(1, w);
    this.height = Math.max(1, h);
  }

  panBy(dx, dy) {
    this.x -= dx / this.zoom;
    this.y -= dy / this.zoom;
    this.clamp();
  }

  zoomAt(factor, sx, sy) {
    const before = this.screenToWorld(sx, sy);
    this.zoom = Math.max(this.minZoom, Math.min(this.maxZoom, this.zoom * factor));
    const after = this.screenToWorld(sx, sy);
    this.x += (before.x - after.x);
    this.y += (before.y - after.y);
    this.clamp();
  }

  clamp() {
    this.x = Math.max(-1150, Math.min(1150, this.x));
    this.y = Math.max(80, Math.min(1250, this.y));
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
