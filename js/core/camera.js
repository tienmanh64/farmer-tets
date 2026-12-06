/**
 * Camera — Smooth Pan, Mouse Wheel Zoom, Pinch Zoom, Map Bounds, Exact World<->Screen Transform.
 */
export class Camera {
  constructor(worldBounds) {
    this.x = 0;
    this.y = 430;
    this.targetX = 0;
    this.targetY = 430;
    this.zoom = 0.92;
    this.targetZoom = 0.92;
    this.minZoom = 0.58;
    this.maxZoom = 1.75;
    this.viewportW = window.innerWidth;
    this.viewportH = window.innerHeight;
    this.bounds = worldBounds || { minX: -920, maxX: 920, minY: 120, maxY: 980 };
  }

  resize(w, h) {
    this.viewportW = Math.max(1, w);
    this.viewportH = Math.max(1, h);
    this.clamp();
  }

  panByScreen(dx, dy) {
    this.targetX -= dx / this.zoom;
    this.targetY -= dy / this.zoom;
    this.clamp();
  }

  zoomAtScreen(factor, sx, sy) {
    const before = this.screenToWorld(sx, sy);
    this.targetZoom = Math.max(this.minZoom, Math.min(this.maxZoom, this.targetZoom * factor));
    this.zoom = this.targetZoom;
    this.targetX = before.x - (sx - this.viewportW / 2) / this.zoom;
    this.targetY = before.y - (sy - this.viewportH / 2) / this.zoom;
    this.clamp();
    this.x = this.targetX;
    this.y = this.targetY;
  }

  clamp() {
    const halfW = (this.viewportW / 2) / this.zoom;
    const halfH = (this.viewportH / 2) / this.zoom;
    const minX = this.bounds.minX + Math.min(halfW * 0.55, 380);
    const maxX = this.bounds.maxX - Math.min(halfW * 0.55, 380);
    const minY = this.bounds.minY + Math.min(halfH * 0.45, 220);
    const maxY = this.bounds.maxY - Math.min(halfH * 0.45, 220);
    this.targetX = Math.max(minX, Math.min(maxX, this.targetX));
    this.targetY = Math.max(minY, Math.min(maxY, this.targetY));
  }

  update(dt) {
    const k = Math.min(1, dt * 14);
    this.x += (this.targetX - this.x) * k;
    this.y += (this.targetY - this.y) * k;
    this.zoom += (this.targetZoom - this.zoom) * k;
  }

  worldToScreen(wx, wy) {
    return {
      x: (wx - this.x) * this.zoom + this.viewportW / 2,
      y: (wy - this.y) * this.zoom + this.viewportH / 2,
    };
  }

  screenToWorld(sx, sy) {
    return {
      x: (sx - this.viewportW / 2) / this.zoom + this.x,
      y: (sy - this.viewportH / 2) / this.zoom + this.y,
    };
  }
}
