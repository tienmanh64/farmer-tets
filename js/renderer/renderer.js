/**
 * 8-Layer Isometric 2:1 Renderer (100% Farmers Asset Pack PNGs & Sprite Sheets)
 * Zero primitive placeholder geometry; all buildings, crops, animals, NPCs, vehicles,
 * terrain tiles, and icons come directly from Farmers_Asset_Pack.zip.
 */
import { TILE_W, TILE_H, gridToWorld } from '../world/world.js';
import { ANIMAL_MAP, MACHINE_MAP, DECOR_MAP } from '../config/content.js';

export class Renderer {
  constructor(canvas, engine, world, camera, assets, anim) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
    this.engine = engine;
    this.world = world;
    this.camera = camera;
    this.assets = assets;
    this.anim = anim;
    this.hitBoxes = [];
    this.placementPreview = null; // { kind, id, fw, fh, gx, gy, valid, sprite }
    this.selectedEntity = null;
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

  drawShadow(wx, wy, rx, ry) {
    const ctx = this.ctx;
    ctx.save();
    ctx.fillStyle = 'rgba(22, 46, 18, 0.24)';
    ctx.beginPath();
    ctx.ellipse(wx, wy, rx, ry, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  drawSprite(key, wx, wy, drawW, opts = {}) {
    const img = this.assets.get(key);
    if (!img) return null;
    const scale = drawW / img.width;
    const drawH = img.height * scale;
    const anchorY = opts.anchorY ?? 0.92;
    const dx = -drawW / 2;
    const dy = -drawH * anchorY;

    const ctx = this.ctx;
    ctx.save();
    ctx.translate(wx, wy);
    if (opts.alpha !== undefined) ctx.globalAlpha = opts.alpha;
    if (opts.flipX) ctx.scale(-1, 1);
    if (opts.bobY) ctx.translate(0, opts.bobY);
    if (opts.scaleX || opts.scaleY) ctx.scale(opts.scaleX || 1, opts.scaleY || 1);
    ctx.drawImage(img, dx, dy, drawW, drawH);
    ctx.restore();

    return { wx, wy: wy - drawH * anchorY * 0.5, w: drawW, h: drawH };
  }

  drawSheetFrame(sheetKey, wx, wy, drawW, opts = {}) {
    const img = this.assets.getSheet(sheetKey);
    const frame = this.anim.getSheetFrame(sheetKey, opts.offsetSec || 0);
    if (!img || !frame) return false;
    const fw = img.width / frame.cols;
    const fh = img.height / frame.rows;
    const drawH = (fh / fw) * drawW;
    const anchorY = opts.anchorY ?? 0.88;

    const ctx = this.ctx;
    ctx.save();
    ctx.translate(wx, wy);
    if (opts.flipX) ctx.scale(-1, 1);
    if (opts.bobY) ctx.translate(0, opts.bobY);
    ctx.drawImage(
      img,
      frame.col * fw, frame.row * fh, fw, fh,
      -drawW / 2, -drawH * anchorY, drawW, drawH
    );
    ctx.restore();
    return true;
  }

  registerHitBox(kind, id, wx, wy, radiusW, radiusH, extra = {}) {
    const p = this.camera.worldToScreen(wx, wy);
    const rw = radiusW * this.camera.zoom;
    const rh = radiusH * this.camera.zoom;
    this.hitBoxes.push({ kind, id, x: p.x - rw / 2, y: p.y - rh / 2, w: rw, h: rh, wx, wy, ...extra });
  }

  hitTest(sx, sy) {
    // Test top-most (last drawn) first
    for (let i = this.hitBoxes.length - 1; i >= 0; i--) {
      const b = this.hitBoxes[i];
      if (sx >= b.x && sx <= b.x + b.w && sy >= b.y && sy <= b.y + b.h) {
        return b;
      }
    }
    return null;
  }

  drawIsoDiamondOutline(gx, gy, fw, fh, strokeColor, fillColor) {
    const ctx = this.ctx;
    const p0 = gridToWorld(gx, gy);
    const p1 = gridToWorld(gx + fw, gy);
    const p2 = gridToWorld(gx + fw, gy + fh);
    const p3 = gridToWorld(gx, gy + fh);
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(p0.x, p0.y);
    ctx.lineTo(p1.x, p1.y);
    ctx.lineTo(p2.x, p2.y);
    ctx.lineTo(p3.x, p3.y);
    ctx.closePath();
    if (fillColor) { ctx.fillStyle = fillColor; ctx.fill(); }
    if (strokeColor) { ctx.strokeStyle = strokeColor; ctx.lineWidth = 3; ctx.stroke(); }
    ctx.restore();
  }

  render() {
    const ctx = this.ctx;
    const state = this.engine.state;
    const now = Date.now();
    this.hitBoxes = [];

    // Layer 0: Warm meadow horizon backdrop
    const grad = ctx.createLinearGradient(0, 0, 0, this.camera.height);
    grad.addColorStop(0, '#62b6d9');
    grad.addColorStop(0.25, '#68b244');
    grad.addColorStop(1, '#4c8e2f');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, this.camera.width, this.camera.height);

    ctx.save();
    ctx.translate(this.camera.width / 2, this.camera.height / 2);
    ctx.scale(this.camera.zoom, this.camera.zoom);
    ctx.translate(-this.camera.x, -this.camera.y);

    // Layer 1 & 2: Isometric Terrain Tiles from Farmers_Asset_Pack/terrain/*.png
    for (let gy = 0; gy < this.world.rows; gy++) {
      for (let gx = 0; gx < this.world.cols; gx++) {
        const t = this.world.tiles[gy][gx];
        const pos = gridToWorld(gx + 0.5, gy + 0.5);
        const spriteKey = t === 'locked' ? 'terrain/grass' : `terrain/${t}`;
        this.drawSprite(spriteKey, pos.x, pos.y + 10, TILE_W + 4, {
          anchorY: 0.55,
          alpha: t === 'locked' ? 0.68 : 1
        });
      }
    }

    // Subtle river wave shimmer on water rows
    ctx.save();
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.38)';
    ctx.lineWidth = 2;
    for (let i = 0; i < 14; i++) {
      const gx = 1 + ((i * 1.45 + this.anim.time * 0.35) % 18);
      const gy = 0.7 + (i % 3) * 0.65;
      const wp = gridToWorld(gx, gy);
      ctx.beginPath();
      ctx.moveTo(wp.x - 16, wp.y);
      ctx.quadraticCurveTo(wp.x, wp.y - 4, wp.x + 16, wp.y);
      ctx.stroke();
    }
    ctx.restore();

    // Locked expansion zone hint badge
    if (!state.unlockedExpansion) {
      const ep = gridToWorld(17, 8.5);
      this.drawIsoDiamondOutline(15, 5, 5, 8, 'rgba(255, 235, 160, 0.55)', 'rgba(25, 55, 20, 0.14)');
      this.drawSprite('ui/shovel', ep.x, ep.y, 44, { anchorY: 0.5 });
      this.registerHitBox('expansion', 'east_zone', ep.x, ep.y, 180, 120);
    }

    // Layer 2.5: Farm Plots (soil + crop stage sprites)
    for (const plot of state.plots) {
      const p = gridToWorld(plot.gx + 0.5, plot.gy + 0.5);
      const status = this.engine.farming.getPlotStatus(plot, now);
      // Base tilled soil sprite
      this.drawSprite('crops/wheat_seeded', p.x, p.y + 6, 98, { anchorY: 0.65 });
      if (status.sprite) {
        const readyBob = status.state === 'ready' ? Math.sin(this.anim.time * 5 + plot.gx) * 2.5 : 0;
        const size = status.stageIndex >= 3 ? 108 : 96;
        this.drawSprite(status.sprite, p.x, p.y + 6, size, { anchorY: 0.68, bobY: readyBob });
      }
      if (this.selectedEntity?.kind === 'plot' && this.selectedEntity?.id === plot.id) {
        this.drawIsoDiamondOutline(plot.gx, plot.gy, 1, 1, '#ffe45e', 'rgba(255, 228, 94, 0.18)');
      }
      this.registerHitBox('plot', plot.id, p.x, p.y - 6, 86, 56);
    }

    // Collect Layer 4 depth-sorted drawables
    const drawList = [];

    // Perimeter & placed decorations
    for (const dec of (state.decorations || [])) {
      const def = DECOR_MAP[dec.type];
      const sprite = def?.sprite || `decor/${dec.type}`;
      const size = dec.type.startsWith('tree') ? 148 : dec.type === 'rocks' ? 84 : 88;
      drawList.push({
        depth: dec.gx + dec.gy + 0.5,
        draw: () => {
          const p = gridToWorld(dec.gx + 0.5, dec.gy + 0.5);
          this.drawShadow(p.x, p.y + 4, size * 0.34, size * 0.14);
          this.drawSprite(sprite, p.x, p.y + 8, size, { anchorY: 0.88 });
        }
      });
    }

    // Static core buildings (farmhouse, barn, silo, order_board, market, dock)
    for (const b of state.buildings) {
      const [fw, fh] = b.footprint || [2, 2];
      drawList.push({
        depth: b.gx + b.gy + (fw + fh) * 0.5,
        draw: () => {
          const p = gridToWorld(b.gx + fw / 2, b.gy + fh / 2);
          const drawW = b.drawW || (fw === 3 ? 255 : fw === 1 ? 128 : 195);
          this.drawShadow(p.x, p.y + 8, drawW * 0.42, drawW * 0.16);
          this.drawSprite(b.sprite, p.x, p.y + 14, drawW, { anchorY: 0.88 });
          this.registerHitBox('building', b.id, p.x, p.y - drawW * 0.25, drawW * 0.8, drawW * 0.75, { buildingType: b.type });
        }
      });
    }

    // Production Machines (bakery, feed_mill, dairy, sugar_mill)
    for (const m of state.machines) {
      const def = MACHINE_MAP[m.type];
      const [fw, fh] = m.footprint || [2, 2];
      const activeProg = this.engine.production.getActiveProgress(m, now);
      drawList.push({
        depth: m.gx + m.gy + 2.0,
        draw: () => {
          const p = gridToWorld(m.gx + fw / 2, m.gy + fh / 2);
          this.drawShadow(p.x, p.y + 8, 86, 34);
          const pulse = activeProg.active ? 1 + Math.sin(this.anim.time * 9) * 0.025 : 1;
          this.drawSprite(def.sprite, p.x, p.y + 12, 195, { anchorY: 0.88, scaleX: pulse, scaleY: 2 - pulse });
          if (activeProg.active && Math.random() < 0.06) {
            this.anim.spawnSmoke(p.x + 12, p.y - 120);
          }
          // Ready output badge
          if (m.readyOutputs.length > 0) {
            this.drawSprite('ui/crate', p.x + 32, p.y - 115 + Math.sin(this.anim.time * 5) * 4, 42, { anchorY: 0.5 });
          }
          if (this.selectedEntity?.kind === 'machine' && this.selectedEntity?.id === m.id) {
            this.drawIsoDiamondOutline(m.gx, m.gy, fw, fh, '#ffe45e', 'rgba(255, 228, 94, 0.14)');
          }
          this.registerHitBox('machine', m.id, p.x, p.y - 45, 165, 145);
        }
      });
    }

    // Animal Pens + Animated Goofy Animals
    for (const pen of state.pens) {
      const def = ANIMAL_MAP[pen.animalType];
      drawList.push({
        depth: pen.gx + pen.gy + 1.8,
        draw: () => {
          const p = gridToWorld(pen.gx + 1, pen.gy + 1);
          this.drawShadow(p.x, p.y + 8, 96, 40);
          this.drawSprite(def.penSprite, p.x, p.y + 18, 220, { anchorY: 0.82 });
          this.registerHitBox('pen', pen.id, p.x, p.y - 25, 185, 130);
        }
      });
      for (let i = 0; i < pen.animals.length; i++) {
        const a = pen.animals[i];
        const agx = pen.gx + 1 + (a.ox || 0);
        const agy = pen.gy + 1 + (a.oy || 0);
        drawList.push({
          depth: agx + agy + 0.35,
          draw: () => {
            const p = gridToWorld(agx, agy);
            this.drawShadow(p.x, p.y + 4, 24, 10);
            const size = pen.animalType === 'chicken' ? 68 : 88;
            let drewSheet = false;
            if (pen.animalType === 'chicken') {
              const sheet = (a.visualSubState === 'walking') ? 'chicken_walk' : 'chicken_actions';
              drewSheet = this.drawSheetFrame(sheet, p.x, p.y + 6, size, { flipX: a.flipX, offsetSec: i * 0.4 });
            } else if (pen.animalType === 'cow' && (a.visualSubState === 'goofy' || a.state === 'eating' || a.state === 'ready')) {
              drewSheet = this.drawSheetFrame('cow_goofy_actions', p.x, p.y + 8, size + 8, { flipX: a.flipX, offsetSec: i * 0.5 });
            } else if (pen.animalType === 'pig' && a.visualSubState === 'walking') {
              drewSheet = this.drawSheetFrame('pig_walk', p.x, p.y + 8, size, { flipX: a.flipX, offsetSec: i * 0.3 });
            }
            if (!drewSheet) {
              const bob = a.visualSubState === 'goofy' ? Math.abs(Math.sin(this.anim.time * 7 + i)) * -8 : Math.sin(this.anim.time * 3 + i) * 2;
              this.drawSprite(def.sprite, p.x, p.y + 6, size, { flipX: a.flipX, bobY: bob, anchorY: 0.88 });
            }
            if (a.state === 'ready') {
              this.drawSprite('ui/basket', p.x, p.y - size * 0.8 + Math.sin(this.anim.time * 6) * 3, 30, { anchorY: 0.5 });
            }
            this.registerHitBox('animal', a.id, p.x, p.y - 22, 62, 56, { penId: pen.id });
          }
        });
      }
    }

    // Beehive + Animated Bees
    if (state.beehive) {
      const h = state.beehive;
      drawList.push({
        depth: h.gx + h.gy + 1.9,
        draw: () => {
          const p = gridToWorld(h.gx + 1, h.gy + 1);
          this.drawShadow(p.x, p.y + 8, 62, 26);
          this.drawSprite('buildings/beehive', p.x, p.y + 12, 140, { anchorY: 0.88 });
          if (h.storedHoney > 0) {
            this.drawSprite('items/honey_and_comb', p.x + 28, p.y - 88 + Math.sin(this.anim.time * 5) * 4, 42, { anchorY: 0.5 });
          }
          this.registerHitBox('beehive', h.id, p.x, p.y - 36, 128, 118);
        }
      });
      for (let i = 0; i < (h.bees || []).length; i++) {
        const bee = h.bees[i];
        drawList.push({
          depth: bee.gx + bee.gy + 2.5,
          draw: () => {
            const p = gridToWorld(bee.gx, bee.gy);
            const bob = Math.sin(this.anim.time * 16 + i * 2) * 5 - 32;
            const spr = bee.carryingPollen ? 'animals/bee_pollen' : 'animals/bee';
            this.drawSprite(spr, p.x, p.y, 44, { bobY: bob, anchorY: 0.5 });
          }
        });
      }
    }

    // Friendly Farm Pets (dog, cat, duck near pond)
    const pets = [
      { sprite: 'animals/dog', gx: 6.4, gy: 7.4, size: 64 },
      { sprite: 'animals/cat', gx: 5.3, gy: 6.8, size: 58 },
      { sprite: 'animals/duck', gx: 2.5, gy: 11.4, size: 58 }
    ];
    for (let i = 0; i < pets.length; i++) {
      const pt = pets[i];
      drawList.push({
        depth: pt.gx + pt.gy + 0.3,
        draw: () => {
          const p = gridToWorld(pt.gx, pt.gy);
          this.drawShadow(p.x, p.y + 4, 20, 8);
          this.drawSprite(pt.sprite, p.x, p.y + 6, pt.size, { bobY: Math.sin(this.anim.time * 3.5 + i) * 2, anchorY: 0.88 });
        }
      });
    }

    // All 9 Living World NPCs
    for (let i = 0; i < (state.npcs || []).length; i++) {
      const npc = state.npcs[i];
      drawList.push({
        depth: npc.gx + npc.gy + 0.4,
        draw: () => {
          const p = gridToWorld(npc.gx, npc.gy);
          this.drawShadow(p.x, p.y + 4, 22, 9);
          const bob = npc.state === 'walking' ? Math.abs(Math.sin(this.anim.time * 8 + i)) * -4 : Math.sin(this.anim.time * 2.5 + i) * 1.5;
          const wSize = npc.sprite.includes('vendor') ? 105 : 78;
          this.drawSprite(npc.sprite, p.x, p.y + 8, wSize, { flipX: npc.flipX, bobY: bob, anchorY: 0.9 });
        }
      });
    }

    // Delivery Truck (moves smoothly along main dirt road gy=14)
    const truck = state.truck;
    const truckGx = 9.5 + (truck.progress || 0) * 11.5;
    drawList.push({
      depth: truckGx + 14.4,
      draw: () => {
        const p = gridToWorld(truckGx, 14.45);
        this.drawShadow(p.x, p.y + 8, 76, 30);
        const bounce = truck.status !== 'idle' ? Math.sin(this.anim.time * 20) * 2 : 0;
        this.drawSprite('vehicles/truck', p.x, p.y + 12, 165, {
          flipX: truck.status === 'returning',
          bobY: bounce,
          anchorY: 0.85
        });
        if (truck.status === 'reward_ready') {
          this.drawSprite('ui/coin', p.x, p.y - 105 + Math.sin(this.anim.time * 6) * 5, 42, { anchorY: 0.5 });
        }
        this.registerHitBox('truck', 'truck_main', p.x, p.y - 34, 150, 105);
      }
    });

    // River Boat (docked at gx=10.5, gy=2.2; sails along river when departing)
    const boat = state.boat;
    const boatGx = 10.5 + (boat.riverX || 0) * 10.5;
    drawList.push({
      depth: boatGx + 2.2,
      draw: () => {
        const p = gridToWorld(boatGx, 2.1);
        const wave = Math.sin(this.anim.time * 3.2) * 4;
        this.drawSprite('vehicles/boat', p.x, p.y + 16, 190, { bobY: wave, anchorY: 0.78 });
        if (boat.status === 'reward_ready') {
          this.drawSprite('ui/gift', p.x, p.y - 105 + Math.sin(this.anim.time * 6) * 5, 44, { anchorY: 0.5 });
        }
        this.registerHitBox('boat', 'boat_main', p.x, p.y - 25, 175, 115);
      }
    });

    // Painter's Algorithm Depth Sort
    drawList.sort((a, b) => a.depth - b.depth);
    for (const item of drawList) item.draw();

    // Placement / Move Ghost Preview
    if (this.placementPreview && this.placementPreview.gx >= 0) {
      const pv = this.placementPreview;
      const color = pv.valid ? 'rgba(72, 224, 96, 0.35)' : 'rgba(235, 68, 68, 0.38)';
      const stroke = pv.valid ? '#2ecc71' : '#e74c3c';
      this.drawIsoDiamondOutline(pv.gx, pv.gy, pv.fw, pv.fh, stroke, color);
      if (pv.sprite) {
        const wp = gridToWorld(pv.gx + pv.fw / 2, pv.gy + pv.fh / 2);
        this.drawSprite(pv.sprite, wp.x, wp.y + 10, pv.fw === 1 ? 105 : 185, { alpha: 0.75, anchorY: 0.85 });
      }
    }

    // Layer 5: Chimney smoke particles
    for (const s of this.anim.smoke) {
      const ratio = s.age / s.life;
      ctx.save();
      ctx.globalAlpha = (1 - ratio) * 0.45;
      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.arc(s.wx, s.wy, 8 + ratio * 16, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    // Layer 6: Floating feedback (+2, +XP, coins)
    for (const f of this.anim.floaters) {
      const alpha = Math.max(0, 1 - f.age / f.life);
      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.font = '800 20px "Nunito", "Segoe UI", sans-serif';
      ctx.textAlign = 'center';
      ctx.lineWidth = 4;
      ctx.strokeStyle = 'rgba(42, 24, 10, 0.85)';
      ctx.strokeText(f.text, f.wx, f.wy);
      ctx.fillStyle = f.color;
      ctx.fillText(f.text, f.wx, f.wy);
      ctx.restore();
    }

    ctx.restore();
  }
}
