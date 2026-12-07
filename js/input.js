import { toGrid } from './iso.js?v=5';
// Kéo = di chuyển camera, lăn chuột / chụm 2 ngón = zoom, chạm nhẹ = chọn ô.
export function bindInput(canvas, cam, renderer, ui, world, onTap) {
  const ptrs = new Map(); let moved = 0, pinch = 0;
  const cell = (sx, sy) => {
    const w = cam.toWorld(sx, sy, renderer.vw, renderer.vh), g = toGrid(w.x, w.y), i = Math.floor(g.u), j = Math.floor(g.v);
    return world.inside(i, j) ? { i, j } : null;
  };
  canvas.addEventListener('pointerdown', (e) => { canvas.setPointerCapture(e.pointerId); ptrs.set(e.pointerId, { x: e.clientX, y: e.clientY }); moved = 0; pinch = 0; });
  canvas.addEventListener('pointermove', (e) => {
    const p = ptrs.get(e.pointerId);
    if (!p) { ui.hover = cell(e.clientX, e.clientY); return; }
    if (ptrs.size === 2) {
      const [a, b] = [...ptrs.values()], d = Math.hypot(a.x - b.x, a.y - b.y); p.x = e.clientX; p.y = e.clientY;
      const [a2, b2] = [...ptrs.values()], d2 = Math.hypot(a2.x - b2.x, a2.y - b2.y);
      if (pinch) cam.zoomAt(d2 / pinch, (a2.x + b2.x) / 2, (a2.y + b2.y) / 2, renderer.vw, renderer.vh);
      pinch = d2; moved = 99; return;
    }
    const dx = e.clientX - p.x, dy = e.clientY - p.y; p.x = e.clientX; p.y = e.clientY; moved += Math.abs(dx) + Math.abs(dy);
    if (moved > 6) cam.pan(dx, dy);
  });
  const up = (e) => {
    if (ptrs.has(e.pointerId) && ptrs.size === 1 && moved <= 6) onTap(cell(e.clientX, e.clientY));
    ptrs.delete(e.pointerId); pinch = 0;
  };
  canvas.addEventListener('pointerup', up);
  canvas.addEventListener('pointercancel', (e) => { ptrs.delete(e.pointerId); pinch = 0; moved = 99; });
  canvas.addEventListener('pointerleave', () => { ui.hover = null; });
  canvas.addEventListener('wheel', (e) => { e.preventDefault(); cam.zoomAt(Math.exp(-Math.sign(e.deltaY) * Math.min(Math.abs(e.deltaY), 120) * 0.0035), e.clientX, e.clientY, renderer.vw, renderer.vh); }, { passive: false });
  addEventListener('keydown', (e) => {
    if (e.key === 'g' || e.key === 'G') renderer.debug.grid = !renderer.debug.grid;
    if (e.key === 'f' || e.key === 'F') renderer.debug.anchors = !renderer.debug.anchors;
  });
}
