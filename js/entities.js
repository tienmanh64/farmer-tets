import { TW, TH, SCALE, OFFSET, SHADOW, CROP_MAX_H, faceOf, heightFor } from './config.js?v=5';
import { toScreen } from './iso.js?v=5';
import { mip, view } from './assets.js?v=5';

export function spriteScale(key, meta, fp) {
  if (SCALE[key]) return SCALE[key];
  if (meta.soilWidth) {                                              // cây/ô đất: chuẩn hóa theo bề rộng đất, có trần chiều cao
    const s = TW * 0.86 / meta.soilWidth;
    return key.startsWith('crops/') ? Math.min(s, CROP_MAX_H / meta.size[1]) : s;
  }
  const f = fp || meta.footprint_tiles;
  if (f) return ((f[0] + f[1]) / 2) * TW * 0.9 / meta.size[0];     // công trình: theo footprint
  return heightFor(key) / meta.size[1];                             // vật/nhân vật: theo chiều cao mục tiêu
}
const anchorOf = (meta) => meta.anchor || [meta.size[0] / 2, meta.size[1] - 1];

export function drawStatic(ctx, a, key, x, y, s, flip = false) {
  const [ax, ay] = anchorOf(a.meta), o = OFFSET[key] || [0, 0];
  ctx.save(); ctx.translate(x + o[0], y + o[1]); if (flip) ctx.scale(-1, 1);
  const m = mip(a.img, s * view.k);
  ctx.drawImage(m.src, -ax * s, -ay * s, a.img.width * s, a.img.height * s); ctx.restore();
}
export function drawSheetFrame(ctx, a, frame, x, y, s, flip = false) {
  const m = a.meta, [fw, fh] = m.frame, [ax, ay] = m.anchor;
  ctx.save(); ctx.translate(x, y); if (flip) ctx.scale(-1, 1);
  const q = mip(a.img, s * view.k);
  ctx.drawImage(q.src, (frame % m.cols) * fw * q.rx, Math.floor(frame / m.cols) * fh * q.ry, fw * q.rx, fh * q.ry, -ax * s, -ay * s, fw * s, fh * s);
  ctx.restore();
}
// Bóng đổ mềm: elip tối mờ dưới chân (vẽ ở lượt riêng trước mọi sprite)
export function drawShadow(ctx, x, y, rx, ry, a) {
  ctx.save(); ctx.translate(x, y); ctx.scale(1, ry / rx);
  const g = ctx.createRadialGradient(0, 0, rx * 0.15, 0, 0, rx);
  g.addColorStop(0, `rgba(30,50,10,${a})`); g.addColorStop(1, 'rgba(30,50,10,0)');
  ctx.fillStyle = g; ctx.beginPath(); ctx.arc(0, 0, rx, 0, 7); ctx.fill(); ctx.restore();
}
const rnd = (a, b) => a + Math.random() * (b - a);
const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];

export class Entity {
  constructor() { this.depth = 0; }
  update() {} draw() {} shadow() {}
}

// Vật đứng yên trên lưới: công trình, máy, cây, ô đất, NPC.
// Có footprint → neo ở đỉnh trước của footprint. Không có → neo ở tâm ô (hoặc đúng toạ độ nếu exact).
export class Prop extends Entity {
  constructor({ key, i, j, fx = 0, fy = 0, depthBias = 0, exact = false }) {
    super(); Object.assign(this, { key, i, j, fx, fy, exact });
    this.hasFp = fx > 0; this.pop = -9;
    this.depth = this.hasFp ? i + fx + j + fy + depthBias : (exact ? i + j : Math.floor(i) + Math.floor(j) + 1) + depthBias;
  }
  poke(t) { this.pop = t; if (this.twin) this.twin.pop = t; }
  pos() {
    if (this.hasFp) return toScreen(this.i + this.fx, this.j + this.fy);
    return this.exact ? toScreen(this.i, this.j) : toScreen(this.i + 0.5, this.j + 0.5);
  }
  shadow(ctx, r) {
    const k = this.key, g = k.split('/')[0]; let sh = null, p;
    if (this.hasFp && (g === 'buildings' || g === 'machines' || g === 'aquaculture') && !k.includes('pen_') && !k.includes('dock')) {
      p = toScreen(this.i + this.fx / 2, this.j + this.fy / 2); const rx = (this.fx + this.fy) * TW * 0.26; sh = [rx, rx * 0.5, 0.16];
    } else if (k.startsWith('decor/tree')) { p = this.pos(); sh = SHADOW.tree; }
    else if (k === 'decor/rocks') { p = this.pos(); sh = SHADOW.rocks; }
    else if (g === 'characters') { p = this.pos(); sh = SHADOW.person; }
    else if (g === 'machines') { p = this.pos(); sh = [40, 14, 0.18]; }
    if (sh) drawShadow(ctx, p.x, p.y - 2, sh[0], sh[1], sh[2]);
  }
  draw(ctx, r, t) {
    const a = r.assets.get(this.key); if (!a) return;
    const fp = this.hasFp ? [this.fx, this.fy] : null, s = spriteScale(this.key, a.meta, fp);
    const p = this.pos(), soil = a.meta.soilWidth ? 0.46 * TH : 0;   // đáy ô đất, không phải tâm ô
    if (this.key.startsWith('cc/')) {                                 // cây trồng: 4 khóm/ô, vẽ từ sau ra trước, mọc từ luống
      const s2 = s * 0.62; for (const [ox, oy] of [[0, -14], [-28, 0], [28, 0], [0, 14]]) drawStatic(ctx, a, this.key, p.x + ox, p.y + soil + oy, s2); return;
    }
    const dt = t - this.pop;
    if (dt >= 0 && dt < 0.4) {                                        // chạm vào: nhún như Hay Day
      const z = Math.sin(dt / 0.4 * Math.PI * 2) * (1 - dt / 0.4);
      ctx.save(); ctx.translate(p.x, p.y + soil); ctx.scale(1 - 0.035 * z, 1 + 0.06 * z);
      drawStatic(ctx, a, this.key, 0, 0, s); ctx.restore();
    } else drawStatic(ctx, a, this.key, p.x, p.y + soil, s);
    if (r.debug.anchors) r.markAnchor(p.x, p.y + soil, this.hasFp ? [this.i, this.j, this.fx, this.fy] : null);
  }
}

// Vật nuôi đi lang thang trong bounds. idle = anim sheet ngẫu nhiên; walk = sheet đi bộ nếu có, không thì sprite tĩnh trượt + nảy nhẹ.
export class Animal extends Entity {
  constructor({ key, anims = [], walkAnim = null, bounds, speed = 0.4, walk = true, h }) {
    super(); Object.assign(this, { key, anims, walkAnim, bounds, speed, canWalk: walk, h: h ?? heightFor(key) });
    this.u = rnd(bounds[0], bounds[2]); this.v = rnd(bounds[1], bounds[3]);
    this.flip = Math.random() < 0.5; this.setIdle(0); this.timer = rnd(0.2, 3);
  }
  setIdle(t) {
    this.state = 'idle'; this.anim = this.anims.length ? pick(this.anims) : null;
    this.t0 = t; this.timer = rnd(2.5, 5.5);
  }
  update(dt, t) {
    this.depth = this.u + this.v;
    if (this.state === 'idle') {
      this.timer -= dt;
      if (this.timer <= 0) {
        if (this.canWalk && Math.random() < 0.65) {
          this.state = 'walk'; this.t0 = t; this.tu = rnd(this.bounds[0], this.bounds[2]); this.tv = rnd(this.bounds[1], this.bounds[3]);
        } else this.setIdle(t);
      }
    } else {
      const du = this.tu - this.u, dv = this.tv - this.v, d = Math.hypot(du, dv);
      if (d < 0.05) return this.setIdle(t);
      const step = Math.min(d, this.speed * dt); this.u += du / d * step; this.v += dv / d * step;
      const dx = du - dv; if (Math.abs(dx) > 0.01) this.flip = (dx > 0) === (faceOf(this.key) === 'left');
    }
  }
  shadow(ctx) {
    const p = toScreen(this.u, this.v), [a, b, al] = SHADOW.animal; drawShadow(ctx, p.x, p.y - 1, this.h * a * 1.15, this.h * b * 1.15, al);
  }
  draw(ctx, r, t) {
    const p = toScreen(this.u, this.v);
    const walking = this.state === 'walk', key = walking ? this.walkAnim : this.anim;
    const sheet = key && r.assets.get(key);
    if (sheet) {
      const m = sheet.meta, f = Math.floor((t - this.t0) * m.fps) % m.frames;
      drawSheetFrame(ctx, sheet, f, p.x, p.y, this.h / m.contentH, this.flip);
    } else {
      const a = r.assets.get(this.key); if (!a) return;
      const bob = walking ? Math.abs(Math.sin(t * 9)) * 2.2 : 0;     // sprite tĩnh đi bộ: nảy nhẹ cho đỡ trượt
      drawStatic(ctx, a, this.key, p.x, p.y - bob, this.h / a.meta.size[1], this.flip);
    }
    if (r.debug.anchors) r.markAnchor(p.x, p.y);
  }
}

// Di chuyển theo đường waypoint (u,v). mode: 'loop' | 'pingpong'.
export class Mover extends Entity {
  constructor({ key, path, speed = 0.8, mode = 'pingpong', fp = null }) {
    super(); Object.assign(this, { key, path, speed, mode, fp });
    this.idx = 1 % path.length; this.dir = 1; this.u = path[0][0]; this.v = path[0][1]; this.flip = false;
    this.person = key.startsWith('characters/');
  }
  update(dt) {
    const [tu, tv] = this.path[this.idx], du = tu - this.u, dv = tv - this.v, d = Math.hypot(du, dv);
    if (d < 0.03) {
      if (this.mode === 'loop') this.idx = (this.idx + 1) % this.path.length;
      else { if (this.idx + this.dir < 0 || this.idx + this.dir >= this.path.length) this.dir *= -1; this.idx += this.dir; }
    } else {
      const st = Math.min(d, this.speed * dt); this.u += du / d * st; this.v += dv / d * st;
      const dx = du - dv; if (Math.abs(dx) > 0.01) this.flip = (dx > 0) === (faceOf(this.key) === 'left');
    }
    this.depth = this.u + this.v;
  }
  shadow(ctx, r) {
    const a = r.assets.get(this.key); if (!a) return; const p = toScreen(this.u, this.v);
    if (this.key.includes('boat')) return;
    if (this.person) drawShadow(ctx, p.x, p.y - 2, SHADOW.person[0], SHADOW.person[1], SHADOW.person[2]);
    else { const w = a.meta.size[0] * spriteScale(this.key, a.meta, this.fp); drawShadow(ctx, p.x, p.y - 3, w * 0.42, w * 0.13, 0.2); }
  }
  draw(ctx, r, t) {
    const a = r.assets.get(this.key); if (!a) return;
    const p = toScreen(this.u, this.v), bob = this.key.includes('boat') ? Math.sin(t * 1.8 + this.u) * 1.6 : 0;   // thuyền lắc nhẹ theo sóng
    drawStatic(ctx, a, this.key, p.x, p.y + bob, spriteScale(this.key, a.meta, this.fp), this.flip);
    if (r.debug.anchors) r.markAnchor(p.x, p.y);
  }
}
