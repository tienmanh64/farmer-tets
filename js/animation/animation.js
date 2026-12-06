/**
 * Animation Manager — Real Sprite Sheet Playback + Subtle Procedural Motion & FX
 * Plays 8-frame sprite sheets from Farmers Asset Pack (chicken_walk, chicken_actions,
 * cow_goofy_actions, pig_walk) plus water ripples, bee wing flutter, chimney smoke, and floating FX.
 */
import { ANIMATION_SHEETS } from '../config/assets-config.js';

export class AnimationManager {
  constructor() {
    this.time = 0;
    this.floaters = [];
    this.smoke = [];
  }

  update(dt) {
    this.time += dt;
    for (let i = this.floaters.length - 1; i >= 0; i--) {
      const f = this.floaters[i];
      f.age += dt;
      f.wy -= dt * 36;
      if (f.age >= f.life) this.floaters.splice(i, 1);
    }
    for (let i = this.smoke.length - 1; i >= 0; i--) {
      const s = this.smoke[i];
      s.age += dt;
      s.wy -= dt * 22;
      s.wx += Math.sin(this.time * 2 + s.seed) * dt * 8;
      if (s.age >= s.life) this.smoke.splice(i, 1);
    }
  }

  spawnFloater(wx, wy, text, icon = null, color = '#fff7d6') {
    this.floaters.push({ wx, wy, text, icon, color, age: 0, life: 1.35 });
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
