import { TW, TH } from './config.js?v=5';
// Tọa độ lưới float (u,v): ô (i,j) chiếm [i,i+1) x [j,j+1). i tăng → xuống-phải, j tăng → xuống-trái.
export const toScreen = (u, v) => ({ x: (u - v) * TW / 2, y: (u + v) * TH / 2 });
export const toGrid = (x, y) => ({
  u: (x / (TW / 2) + y / (TH / 2)) / 2,
  v: (y / (TH / 2) - x / (TW / 2)) / 2,
});
export function diamond(ctx, u, v, w = 1, h = 1) {
  const a = toScreen(u, v), b = toScreen(u + w, v), c = toScreen(u + w, v + h), d = toScreen(u, v + h);
  ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.lineTo(c.x, c.y); ctx.lineTo(d.x, d.y); ctx.closePath();
}
