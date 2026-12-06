/**
 * Input Manager — Smooth Pan, Mouse Wheel Zoom, Pinch Zoom, Tap Hit-Testing,
 * and Drag-Sweep Planting / Harvesting / Feeding across multiple targets.
 */
export class InputManager {
  constructor(canvas, camera, renderer, callbacks) {
    this.canvas = canvas;
    this.camera = camera;
    this.renderer = renderer;
    this.callbacks = callbacks || {};

    this.mode = 'none'; // none | pan | sweep | pinch
    this.lastX = 0;
    this.lastY = 0;
    this.moved = false;
    this.sweptIds = new Set();
    this.pinchDist = 0;
    this.bind();
  }

  bind() {
    const start = (x, y) => {
      this.lastX = x;
      this.lastY = y;
      this.moved = false;
      this.sweptIds.clear();
      const hit = this.renderer.hitTest(x, y);
      if (this.callbacks.canSweep?.(hit)) {
        this.mode = 'sweep';
        this.sweptIds.add(hit.id);
        this.callbacks.onSweep?.(hit);
        return;
      }
      this.mode = 'pan';
    };

    const move = (x, y) => {
      const dx = x - this.lastX;
      const dy = y - this.lastY;
      if (Math.hypot(dx, dy) > 5) this.moved = true;
      if (this.mode === 'sweep') {
        const hit = this.renderer.hitTest(x, y);
        if (hit && !this.sweptIds.has(hit.id) && this.callbacks.canSweep?.(hit)) {
          this.sweptIds.add(hit.id);
          this.callbacks.onSweep?.(hit);
        }
        return;
      }
      if (this.mode === 'pan') {
        this.camera.panByScreen(dx, dy);
        this.lastX = x;
        this.lastY = y;
      }
    };

    const end = (x, y) => {
      if (this.mode === 'pan' && !this.moved) {
        const hit = this.renderer.hitTest(x, y);
        this.callbacks.onTap?.(hit, x, y);
      }
      this.mode = 'none';
    };

    let mDown = false;
    this.canvas.addEventListener('mousedown', (e) => { if (e.button === 0) { mDown = true; start(e.clientX, e.clientY); } });
    window.addEventListener('mousemove', (e) => { if (mDown) move(e.clientX, e.clientY); });
    window.addEventListener('mouseup', (e) => { if (mDown) { mDown = false; end(e.clientX, e.clientY); } });
    this.canvas.addEventListener('wheel', (e) => {
      e.preventDefault();
      this.camera.zoomAtScreen(e.deltaY < 0 ? 1.1 : 0.91, e.clientX, e.clientY);
    }, { passive: false });

    this.canvas.addEventListener('touchstart', (e) => {
      e.preventDefault();
      if (e.touches.length >= 2) {
        this.mode = 'pinch';
        this.pinchDist = Math.max(10, Math.hypot(e.touches[0].clientX - e.touches[1].clientX, e.touches[0].clientY - e.touches[1].clientY));
        return;
      }
      if (e.touches.length === 1) start(e.touches[0].clientX, e.touches[0].clientY);
    }, { passive: false });

    this.canvas.addEventListener('touchmove', (e) => {
      e.preventDefault();
      if (e.touches.length >= 2 && this.mode === 'pinch') {
        const d = Math.max(10, Math.hypot(e.touches[0].clientX - e.touches[1].clientX, e.touches[0].clientY - e.touches[1].clientY));
        const mx = (e.touches[0].clientX + e.touches[1].clientX) / 2;
        const my = (e.touches[0].clientY + e.touches[1].clientY) / 2;
        this.camera.zoomAtScreen(d / this.pinchDist, mx, my);
        this.pinchDist = d;
        return;
      }
      if (e.touches.length === 1) move(e.touches[0].clientX, e.touches[0].clientY);
    }, { passive: false });

    this.canvas.addEventListener('touchend', (e) => {
      if (e.touches.length === 0 && e.changedTouches.length > 0) {
        if (this.mode !== 'pinch') end(e.changedTouches[0].clientX, e.changedTouches[0].clientY);
        this.mode = 'none';
      }
    });
  }
}
