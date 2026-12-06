/**
 * Farmers 3.0 — Animation & Feedback FX Manager
 */
import { ANIMATION_SHEETS } from '../config/assets-config.js';

export class AnimationManager {
  constructor() {
    this.time = 0;
    this.floaters = [];
    this.smoke = [];
    this.flyers = []; // Screen-space flying item icons arcing to HUD
  }

  update(dt) {
    this.time += dt;
    for (let i = this.floaters.length - 1; i >= 0; i--) {
      const f = this.floaters[i];
      f.age += dt;
      f.wy -= dt * 38;
      if (f.age >= f.life) this.floaters.splice(i, 1);
    }
    for (let i = this.smoke.length - 1; i >= 0; i--) {
      const s = this.smoke[i];
      s.age += dt;
      s.wy -= dt * 22;
      s.wx += Math.sin(this.time * 2 + s.seed) * dt * 8;
      if (s.age >= s.life) this.smoke.splice(i, 1);
    }
    for (let i = this.flyers.length - 1; i >= 0; i--) {
      const fl = this.flyers[i];
      fl.age += dt;
      if (fl.age >= fl.life) this.flyers.splice(i, 1);
    }
  }

  spawnFloater(wx, wy, text, color = '#fff7d6') {
    this.floaters.push({ wx, wy, text, color, age: 0, life: 1.35 });
  }

  spawnFlyingItem(sx, sy, targetX, targetY, spriteKey) {
    this.flyers.push({ sx, sy, tx: targetX, ty: targetY, spriteKey, age: 0, life: 0.65 });
  }

  spawnSmoke(wx, wy) {
    if (this.smoke.length > 40) return;
    this.smoke.push({ wx, wy, age: 0, life: 1.8, seed: Math.random() * 6.28 });
  }

  getSheetFrame(sheetKey, offsetSec = 0) {
    const def = ANIMATION_SHEETS[sheetKey];
    if (!def) return null;
    const idx = Math.floor((this.time + offsetSec) * def.fps) % def.frames;
    const col = idx % def.cols;
    const row = Math.floor(idx / def.cols);
    return { idx, col, row, cols: def.cols, rows: def.rows };
  }
}
