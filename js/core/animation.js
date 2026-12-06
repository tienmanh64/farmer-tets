/**
 * Animation Manager — Independent Animal AI inside pens, Farmer patrol walk,
 * Smoke particles, Water ripples, and Floating harvest feedback (Layer 5 & 6).
 */
export class AnimationManager {
  constructor(engine) {
    this.engine = engine;
    this.time = 0;
    this.farmer = { gx: 8.6, gy: 7.5, tx: 8.6, ty: 7.5, facing: 1, state: 'idle', nextAt: 2.5 };
    this.smoke = [];
    this.floats = [];
  }

  spawnFloat(gx, gy, text, iconId = null, color = '#fef08a') {
    this.floats.push({ gx, gy, text, iconId, color, age: 0, dur: 1.05 });
  }

  update(dt, now) {
    this.time += dt;

    // 1. Independent animal movement inside each pen (never walks outside pen!)
    for (const pen of this.engine.state.pens) {
      for (const a of pen.animals) {
        if (a.status === 'eating') {
          a.vx = 0; a.vy = 0;
          continue;
        }
        if (now >= (a.nextMoveAt || 0)) {
          if (Math.random() < 0.65) {
            const tx = (Math.random() - 0.5) * 1.45;
            const ty = (Math.random() - 0.5) * 1.1;
            const dx = tx - a.ox;
            const dy = ty - a.oy;
            const len = Math.max(0.01, Math.hypot(dx, dy));
            a.vx = (dx / len) * 0.35;
            a.vy = (dy / len) * 0.35;
            a.facing = dx >= 0 ? 1 : -1;
            a.nextMoveAt = now + 1400 + Math.random() * 1800;
          } else {
            a.vx = 0; a.vy = 0;
            a.nextMoveAt = now + 1500 + Math.random() * 2000;
          }
        }
        a.ox = Math.max(-0.8, Math.min(0.8, a.ox + (a.vx || 0) * dt));
        a.oy = Math.max(-0.55, Math.min(0.55, a.oy + (a.vy || 0) * dt));
      }
    }

    // 2. Farmer character patrol on clear farm courtyard (never clips buildings!)
    const f = this.farmer;
    if (this.time >= f.nextAt) {
      const spots = [[8.6, 7.5], [9.4, 9.2], [8.5, 10.2], [7.8, 8.6]];
      const [nx, ny] = spots[Math.floor(Math.random() * spots.length)];
      f.tx = nx; f.ty = ny;
      f.nextAt = this.time + 4.5 + Math.random() * 3.5;
    }
    const fdx = f.tx - f.gx;
    const fdy = f.ty - f.gy;
    const fdist = Math.hypot(fdx, fdy);
    if (fdist > 0.08) {
      f.state = 'walk';
      f.facing = (fdx - fdy) >= 0 ? 1 : -1;
      f.gx += (fdx / fdist) * dt * 0.9;
      f.gy += (fdy / fdist) * dt * 0.9;
    } else {
      f.state = 'idle';
    }

    // 3. Chimney smoke from active machines
    for (const m of this.engine.state.machines) {
      if (m.queue.length > 0 && Math.random() < dt * 2.4) {
        this.smoke.push({ gx: m.gx, gy: m.gy, ox: (Math.random() - 0.5) * 10, oy: -75, age: 0, dur: 1.8 });
      }
    }
    for (let i = this.smoke.length - 1; i >= 0; i--) {
      this.smoke[i].age += dt;
      this.smoke[i].oy -= dt * 26;
      this.smoke[i].ox += Math.sin(this.time * 2 + i) * dt * 8;
      if (this.smoke[i].age >= this.smoke[i].dur) this.smoke.splice(i, 1);
    }

    // 4. Floating harvest/XP popups
    for (let i = this.floats.length - 1; i >= 0; i--) {
      this.floats[i].age += dt;
      if (this.floats[i].age >= this.floats[i].dur) this.floats.splice(i, 1);
    }
  }
}
