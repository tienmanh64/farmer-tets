/**
 * 8-Layer Isometric 2:1 Renderer (Section 06)
 * Layer 0: Outer scenery backdrop
 * Layer 1: Isometric Terrain Tiles (128x64)
 * Layer 2: Dirt Roads, Soil Plots, Empty Pens, Boat Pier
 * Layer 3: Separated Soft Ground Contact Shadows (zero double shadows)
 * Layer 4: Y-Sorted (gx + gy) Buildings, Crops, Animals, Farmer, Truck, Boat, Scenery
 * Layer 5: Environment FX (water ripples, chimney smoke)
 * Layer 6: Interactive Floating Feedback (+2, +XP, icons)
 * (Layer 7 is HTML/CSS HUD in ui.js)
 */
import { TILE_W, TILE_H, gridToWorld } from './world.js';
import { CROP_MAP, ANIMAL_MAP, MACHINE_MAP } from '../config/content.js';

export class Renderer {
  constructor(canvas, engine, world, camera, assets, anim) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
    this.engine = engine;
    this.world = world;
    this.camera = camera;
    this.assets = assets;
    this.anim = anim;
    this.hitBoxes = []; // Screen-space hit boxes computed cleanly during Layer 4 for exact zoom-aware interaction!
  }

  resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = window.innerWidth;
    const h = Math.max(1, window.innerHeight);
    this.canvas.width = Math.round(w * dpr);
    this.canvas.height = Math.round(h * dpr);
    this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    this.camera.resize(w, h);
  }

  drawSprite(id, wx, wy, drawW, flipX = false, alpha = 1) {
    const img = this.assets.get(id);
    if (!img) return null;
    const meta = this.assets.getMeta(id);
    const aspect = img.height / Math.max(1, img.width);
    const drawH = drawW * aspect;
    const ax = meta.anchor?.x ?? 0.5;
    const ay = meta.anchor?.y ?? 0.8;

    const ctx = this.ctx;
    ctx.save();
    if (alpha < 1) ctx.globalAlpha = alpha;
    ctx.translate(wx, wy);
    if (flipX) ctx.scale(-1, 1);
    ctx.drawImage(img, -drawW * ax, -drawH * ay, drawW, drawH);
    ctx.restore();
    return { x: wx - drawW * ax, y: wy - drawH * ay, w: drawW, h: drawH };
  }

  drawContactShadow(wx, wy, rx, ry) {
    const ctx = this.ctx;
    ctx.save();
    ctx.fillStyle = 'rgba(34, 54, 18, 0.24)';
    ctx.beginPath();
    ctx.ellipse(wx, wy, rx, ry, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  render(now) {
    const ctx = this.ctx;
    const W = this.camera.viewportW;
    const H = this.camera.viewportH;
    this.hitBoxes.length = 0;

    // LAYER 0: Clean sunlit meadow base (never shows black/blank void!)
    const bgGrad = ctx.createLinearGradient(0, 0, 0, H);
    bgGrad.addColorStop(0, '#5fb526');
    bgGrad.addColorStop(1, '#78c934');
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, W, H);

    ctx.save();
    ctx.translate(W / 2, H / 2);
    ctx.scale(this.camera.zoom, this.camera.zoom);
    ctx.translate(-this.camera.x, -this.camera.y);

    // LAYER 1: Seamless Sunlit Meadow Grass & Continuous River (zero diamond tile seams!)
    const drawIsoQuad = (gx0, gy0, gx1, gy1, fill) => {
      const p0 = gridToWorld(gx0, gy0);
      const p1 = gridToWorld(gx1, gy0);
      const p2 = gridToWorld(gx1, gy1);
      const p3 = gridToWorld(gx0, gy1);
      ctx.fillStyle = fill;
      ctx.beginPath();
      ctx.moveTo(p0.x, p0.y);
      ctx.lineTo(p1.x, p1.y);
      ctx.lineTo(p2.x, p2.y);
      ctx.lineTo(p3.x, p3.y);
      ctx.closePath();
      ctx.fill();
    };

    // Rich sunlit meadow base + soft dappled sunlight patches
    drawIsoQuad(-4, -4, 26, 26, '#71c229');
    drawIsoQuad(2, 4, 16, 16, '#79cb30');
    drawIsoQuad(16, 4, 23, 15, '#64ad24'); // Subtle locked expansion meadow tint

    // Continuous sandy riverbank & sparkling turquoise river along north edge (gy <= 3.3)
    drawIsoQuad(-4, 2.8, 26, 3.65, '#d8b778');
    drawIsoQuad(-4, -4, 26, 3.05, '#29b6d8');
    drawIsoQuad(-4, -4, 26, 1.8, '#1d9bc0');

    // LAYER 2: Continuous Warm Terracotta Dirt Road (zero seams)
    drawIsoQuad(-2, 14.35, 24, 15.65, '#9d5b24');
    drawIsoQuad(-2, 14.52, 24, 15.48, '#be7434');
    drawIsoQuad(5.45, 15.3, 6.55, 20.5, '#be7434');

    // Layer 2: Boat Pier + 6+ Tilled Soil Plots + Empty Fenced Pens
    const pierPos = gridToWorld(8.5, 3.2);
    const pierBox = this.drawSprite('boat_pier', pierPos.x, pierPos.y, 178);
    if (pierBox) this.pushHit('boat_pier', 'boat', pierBox, 10);

    for (const plot of this.engine.state.plots) {
      const p = gridToWorld(plot.gx, plot.gy);
      const box = this.drawSprite('soil_tilled', p.x, p.y, 128);
      if (box) this.pushHit('plot', plot.id, box, plot.gx + plot.gy);
    }

    for (const pen of this.engine.state.pens) {
      const p = gridToWorld(pen.gx, pen.gy);
      const box = this.drawSprite('pen_empty', p.x, p.y + 18, 255);
      if (box) this.pushHit('pen', pen.id, box, pen.gx + pen.gy);
    }

    // Build unified Y-Sorted render queue for LAYER 3 (Shadows) & LAYER 4 (Objects)
    const items = [];

    // Core Starter Landmarks (Section 04)
    items.push({ kind: 'farmhouse', id: 'farmhouse', sprite: 'farmhouse', gx: 7.0, gy: 5.2, w: 235, sr: [76, 36] });
    items.push({ kind: 'silo', id: 'silo', sprite: 'silo', gx: 10.3, gy: 5.6, w: 126, sr: [42, 20] });
    items.push({ kind: 'barn', id: 'barn', sprite: 'barn', gx: 12.6, gy: 6.3, w: 192, sr: [66, 32] });
    items.push({ kind: 'order_board', id: 'order_board', sprite: 'order_board', gx: 8.4, gy: 13.8, w: 96, sr: [26, 12] });
    items.push({ kind: 'roadside_stall', id: 'roadside_stall', sprite: 'roadside_stall', gx: 6.0, gy: 17.4, w: 178, sr: [58, 28] });

    // Production Machines
    for (const m of this.engine.state.machines) {
      const meta = MACHINE_MAP[m.machineId];
      items.push({
        kind: 'machine', id: m.id, sprite: meta.sprite, gx: m.gx, gy: m.gy, w: 174, sr: [56, 26],
        working: m.queue.length > 0, readyCount: m.ready.length,
      });
    }

    // Crops on Plots (5 distinct stages)
    for (const plot of this.engine.state.plots) {
      if (!plot.cropId) continue;
      const prog = this.engine.farming.getProgress(plot, now);
      const crop = CROP_MAP[plot.cropId];
      const sprite = prog.stage <= 1 ? 'sprout' : crop.sprite;
      const stageScale = [0.42, 0.62, 0.72, 0.88, 1.04][prog.stage] || 1;
      items.push({
        kind: 'crop', id: plot.id, sprite, gx: plot.gx, gy: plot.gy + 0.05,
        w: 124 * stageScale, sr: null, ready: prog.ready,
      });
    }

    // Independent Animals inside Pens
    for (const pen of this.engine.state.pens) {
      const meta = ANIMAL_MAP[pen.animalId];
      for (const a of pen.animals) {
        const agx = pen.gx + a.ox;
        const agy = pen.gy + a.oy;
        items.push({
          kind: 'animal', id: pen.id, sprite: meta.sprite, gx: agx, gy: agy,
          w: pen.animalId === 'chicken' ? 54 : 78, sr: [18, 9],
          flipX: a.facing < 0, status: a.status,
        });
      }
    }

    // Farmer Character
    const f = this.anim.farmer;
    items.push({ kind: 'farmer', id: 'farmer', sprite: 'farmer_male', gx: f.gx, gy: f.gy, w: 72, sr: [18, 8], flipX: f.facing < 0 });

    // Delivery Truck on Valid Road (gy = 15)
    const tr = this.engine.state.truck;
    const tProg = tr.active ? Math.min(1, (now - tr.startedAt) / tr.durationMs) : 0;
    const trPos = this.world.getTruckPosition(tProg);
    items.push({
      kind: 'truck', id: 'order_board', sprite: 'delivery_truck', gx: trPos.gx, gy: trPos.gy,
      w: 162, sr: [58, 22], flipX: trPos.facing === 'NW',
    });

    // River Boat on Water (when unlocked)
    if (this.engine.boat.isUnlocked()) {
      const b = this.engine.state.boat;
      const bT = b.status === 'departing' || b.status === 'arriving' ? Math.min(1, (now - b.stateAt) / 5000) : 0;
      const bp = this.world.getBoatPosition(b.status, bT);
      if (b.status !== 'away') {
        items.push({
          kind: 'boat', id: 'boat', sprite: 'river_boat', gx: bp.gx, gy: bp.gy,
          w: 205, sr: null, bobY: Math.sin(this.anim.time * 2.4) * 3,
        });
      }
    }

    // Natural Perimeter Scenery (Trees, Bushes, Rocks)
    for (const sc of this.world.scenery) {
      items.push({ kind: 'scenery', id: sc.id, sprite: sc.sprite, gx: sc.gx, gy: sc.gy, w: 220 * sc.scale, sr: [48 * sc.scale, 22 * sc.scale] });
    }

    // Sort by Isometric Depth (gx + gy)
    items.sort((a, b) => (a.gx + a.gy) - (b.gx + b.gy));

    // LAYER 3: Separated Soft Contact Shadows
    for (const it of items) {
      if (!it.sr) continue;
      const p = gridToWorld(it.gx, it.gy);
      this.drawContactShadow(p.x, p.y + 4, it.sr[0], it.sr[1]);
    }

    // LAYER 4: Y-Sorted Objects
    for (const it of items) {
      const p = gridToWorld(it.gx, it.gy);
      const yOff = it.bobY || 0;
      const box = this.drawSprite(it.sprite, p.x, p.y + yOff, it.w, !!it.flipX);
      if (box && it.kind !== 'scenery' && it.kind !== 'crop' && it.kind !== 'farmer') {
        this.pushHit(it.kind, it.id, box, it.gx + it.gy + 1);
      }
      // Subtle ready indicator badge (using real UI icon, zero emoji!)
      if (it.kind === 'machine' && it.readyCount > 0) {
        this.drawSprite('good_wheat_bread', p.x, p.y - 98, 42);
      } else if (it.kind === 'animal' && it.status === 'ready') {
        this.drawSprite('icon_egg_milk', p.x, p.y - 44, 30);
      }
    }

    // LAYER 5: Environment FX (Water ripples & Chimney smoke)
    ctx.strokeStyle = 'rgba(230, 248, 255, 0.42)';
    ctx.lineWidth = 2;
    for (let i = 0; i < 10; i++) {
      const rx = ((i * 210 + this.anim.time * 28) % 1800) - 900;
      const ry = 45 + (i % 3) * 34;
      ctx.beginPath();
      ctx.moveTo(rx, ry);
      ctx.quadraticCurveTo(rx + 22, ry - 5, rx + 44, ry);
      ctx.stroke();
    }

    for (const s of this.anim.smoke) {
      const p = gridToWorld(s.gx, s.gy);
      const t = s.age / s.dur;
      ctx.fillStyle = `rgba(255, 252, 244, ${(1 - t) * 0.55})`;
      ctx.beginPath();
      ctx.arc(p.x + s.ox, p.y + s.oy, 8 + t * 14, 0, Math.PI * 2);
      ctx.fill();
    }

    // LAYER 6: Floating Interactive Feedback
    for (const fl of this.anim.floats) {
      const p = gridToWorld(fl.gx, fl.gy);
      const t = fl.age / fl.dur;
      const fy = p.y - 36 - t * 54;
      ctx.save();
      ctx.globalAlpha = 1 - t;
      if (fl.iconId) this.drawSprite(fl.iconId, p.x - 24, fy, 30, false, 1 - t);
      ctx.font = '900 18px Nunito, Segoe UI, sans-serif';
      ctx.lineWidth = 4;
      ctx.strokeStyle = '#3d220a';
      ctx.strokeText(fl.text, p.x, fy + 6);
      ctx.fillStyle = fl.color;
      ctx.fillText(fl.text, p.x, fy + 6);
      ctx.restore();
    }

    ctx.restore();
  }

  pushHit(kind, id, worldBox, depth) {
    // Convert world bounding box to screen box for exact zoom-aware picking
    const tl = this.camera.worldToScreen(worldBox.x, worldBox.y);
    const br = this.camera.worldToScreen(worldBox.x + worldBox.w, worldBox.y + worldBox.h);
    this.hitBoxes.push({ kind, id, x: tl.x, y: tl.y, w: br.x - tl.x, h: br.y - tl.y, depth });
  }

  hitTest(sx, sy) {
    let best = null;
    for (const h of this.hitBoxes) {
      if (sx >= h.x && sx <= h.x + h.w && sy >= h.y && sy <= h.y + h.h) {
        if (!best || h.depth >= best.depth) best = h;
      }
    }
    return best;
  }
}
