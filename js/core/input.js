/**
 * Unified Pointer & Touch Input Manager
 * Supports pan, zoom, tap selection, drag/swipe batch planting/harvesting/feeding, and placement preview.
 */
import { worldToGrid } from '../world/world.js';

export class InputManager {
  constructor(canvas, camera, renderer, callbacks) {
    this.canvas = canvas;
    this.camera = camera;
    this.renderer = renderer;
    this.cb = callbacks;
    this.pointers = new Map();
    this.dragging = false;
    this.swipeToolActive = false;
    this.lastX = 0;
    this.lastY = 0;
    this.downX = 0;
    this.downY = 0;
    this.pinchDist = 0;
    this.hadPinch = false;
    this.hoverGrid = { gx: -1, gy: -1 };
    this.bind();
  }

  bind() {
    const c = this.canvas;
    c.addEventListener('pointerdown', (e) => this.onDown(e));
    window.addEventListener('pointermove', (e) => this.onMove(e));
    window.addEventListener('pointerup', (e) => this.onUp(e));
    window.addEventListener('pointercancel', (e) => this.onUp(e));
    c.addEventListener('wheel', (e) => {
      e.preventDefault();
      const factor = e.deltaY < 0 ? 1.1 : 0.91;
      this.camera.zoomAt(factor, e.clientX, e.clientY);
    }, { passive: false });
  }

  onDown(e) {
    if (this.cb.isBubbleDragActive?.()) return;
    this.pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (this.pointers.size === 2) {
      this.hadPinch = true;
      const pts = [...this.pointers.values()];
      this.pinchDist = Math.hypot(pts[0].x - pts[1].x, pts[0].y - pts[1].y);
      this.dragging = false;
      return;
    }
    this.hadPinch = false;
    this.downX = this.lastX = e.clientX;
    this.downY = this.lastY = e.clientY;
    this.dragging = true;
    this.swipeToolActive = this.cb.isSwipeToolActive?.() || false;
    if (this.swipeToolActive) {
      this.cb.onSwipeAt?.(e.clientX, e.clientY);
    }
  }

  onMove(e) {
    const world = this.camera.screenToWorld(e.clientX, e.clientY);
    const g = worldToGrid(world.x, world.y);
    this.hoverGrid = { gx: Math.floor(g.gx), gy: Math.floor(g.gy) };
    this.cb.onHoverGrid?.(this.hoverGrid);

    if (!this.pointers.has(e.pointerId)) return;
    this.pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });

    if (this.pointers.size === 2) {
      const pts = [...this.pointers.values()];
      const dist = Math.hypot(pts[0].x - pts[1].x, pts[0].y - pts[1].y);
      if (this.pinchDist > 0) {
        const cx = (pts[0].x + pts[1].x) / 2;
        const cy = (pts[0].y + pts[1].y) / 2;
        this.camera.zoomAt(dist / this.pinchDist, cx, cy);
      }
      this.pinchDist = dist;
      return;
    }

    if (!this.dragging) return;
    const dx = e.clientX - this.lastX;
    const dy = e.clientY - this.lastY;
    this.lastX = e.clientX;
    this.lastY = e.clientY;

    if (this.swipeToolActive) {
      this.cb.onSwipeAt?.(e.clientX, e.clientY);
    } else {
      this.camera.panBy(dx, dy);
    }
  }

  onUp(e) {
    if (!this.pointers.has(e.pointerId)) return;
    this.pointers.delete(e.pointerId);
    const moved = Math.hypot(e.clientX - this.downX, e.clientY - this.downY);
    if (!this.hadPinch && e.type !== 'pointercancel' && this.dragging && moved < 10 && !this.swipeToolActive) {
      const world = this.camera.screenToWorld(e.clientX, e.clientY);
      const g = worldToGrid(world.x, world.y);
      this.cb.onTap?.(e.clientX, e.clientY, Math.floor(g.gx), Math.floor(g.gy));
    }
    this.dragging = false;
    this.swipeToolActive = false;
    this.pinchDist = 0;
  }
}
