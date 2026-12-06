/**
 * 8-Layer Isometric 2:1 Renderer (100% Farmers Asset Pack PNGs & Sprite Sheets)
 * Zero primitive placeholder geometry; all buildings, crops, animals, NPCs, vehicles,
 * terrain tiles, and icons come directly from Farmers_Asset_Pack.zip.
 */
import { TILE_W, TILE_H, gridToWorld } from '../world/world.js';
import { ANIMAL_MAP, MACHINE_MAP, DECOR_MAP, ALL_ITEMS } from '../config/content.js';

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

    // Flat textured 2:1 terrain: use a distinct water-only tile and road connectors based on neighboring tiles.
    const isRoad = (x,y) => ['dirt_path','path_cross','path_corner'].includes(this.world.tiles[y]?.[x]);
    const waterFrame = Math.floor(this.anim.time * 4) % 8;
    for (let gy = 0; gy < this.world.rows; gy++) {
      for (let gx = 0; gx < this.world.cols; gx++) {
        const t = this.world.tiles[gy][gx];
        const pos = gridToWorld(gx + .5, gy + .5);
        let key = 'terrain/grass_flat';
        const variant = (gx * 31 + gy * 17) % 4;
        if (variant) key += '_' + variant;
        if (t === 'water_edge') key = 'terrain/water_pure_' + waterFrame;
        else if (t === 'riverbank') key = 'terrain/riverbank_flat';
        else if (isRoad(gx,gy)) {
          const mask = (isRoad(gx+1,gy)?1:0) | (isRoad(gx-1,gy)?2:0) | (isRoad(gx,gy+1)?4:0) | (isRoad(gx,gy-1)?8:0);
          key = 'terrain/road_' + mask;
        }
        this.drawSprite(key, pos.x, pos.y, TILE_W + 1.5, { anchorY: 0.5 });
      }
    }
    // Small existing scene details are placed on top of continuous grass, never used as a second terrain grid.
    for (let gy = 0; gy < this.world.rows; gy++) for (let gx = 0; gx < this.world.cols; gx++) {
      const t = this.world.tiles[gy][gx];
      if (t === 'pond' || t === 'rocks_grass') {
        const p = gridToWorld(gx+.5,gy+.5);
        this.drawSprite('terrain/'+t,p.x,p.y+15,t==='pond'?110:85,{anchorY:.68});
      }
    }

    // Locked expansion zone hint badge
    if (!state.unlockedExpansion) {
      const ep = gridToWorld(17, 8.5);
      // Expansion stays visually integrated with the terrain; only a small contextual marker is shown.
      this.drawSprite('ui/shovel', ep.x, ep.y, 44, { anchorY: 0.5 });
      this.registerHitBox('expansion', 'east_zone', ep.x, ep.y, 180, 120);
    }

    // Each crop sprite already contains soil: render exactly ONE composite per plot, at a consistent ground footprint.
    const drawList = [];
    for (const plot of state.plots) {
      const p = gridToWorld(plot.gx + .5, plot.gy + .5);
      const status = this.engine.farming.getPlotStatus(plot, now);
      drawList.push({depth:plot.gx+plot.gy+1.75, draw:()=>{
        const key = status.sprite || 'crops/plot_empty';
        const img = this.assets.get(key);
        const meta = this.assets.manifest[key];
        if (img) {
          const soilW = meta?.soilWidth || img.width;
          const sc = 100 / Math.max(1,soilW);
          const anchor = meta?.anchor || [img.width/2,img.height];
          ctx.drawImage(img,p.x-anchor[0]*sc,p.y+27-anchor[1]*sc,img.width*sc,img.height*sc);
        }
        if (this.selectedEntity?.kind === 'plot' && this.selectedEntity?.id === plot.id)
          this.drawIsoDiamondOutline(plot.gx,plot.gy,1,1,'#ffe45e',null);
        this.registerHitBox('plot',plot.id,p.x,p.y-5,100,64);
      }});
    }

    // Perimeter & placed decorations
    for (const dec of (state.decorations || [])) {
      const def = DECOR_MAP[dec.type];
      const sprite = def?.sprite || `decor/${dec.type}`;
      const size = dec.type.startsWith('tree') ? 148 : dec.type === 'rocks' ? 84 : 88;
      drawList.push({
        depth: dec.gx + dec.gy + 0.5,
        draw: () => {
          const p = gridToWorld(dec.gx + 0.5, dec.gy + 0.5);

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

          this.drawSprite(def.sprite, p.x, p.y + 12, 195, { anchorY: 0.88 });
          if (activeProg.active && Math.random() < 0.06) {
            this.anim.spawnSmoke(p.x + 12, p.y - 120);
          }
          // Ready output badge
          if (m.readyOutputs.length > 0) {
            this.drawSprite(ALL_ITEMS[m.readyOutputs[0].recipeId]?.icon || 'ui/crate', p.x + 32, p.y - 115, 42, { anchorY: 0.5 });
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
        depth: pen.gx + pen.gy + 0.01,
        draw: () => {
          const p = gridToWorld(pen.gx + 1, pen.gy + 1);

          const back = this.assets.get(def.penSprite+'_back') ? def.penSprite+'_back' : def.penSprite;
          this.drawSprite(back, p.x, p.y + 18, 220, { anchorY: 0.82 });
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

            const size = def.aquatic ? 58 : pen.animalType === 'chicken' ? 60 : 82;
            let drewSheet = false;
            if (pen.animalType === 'chicken') {
              const sheet = a.state === 'eating' ? 'chicken_peck' : a.visualSubState === 'walking' ? 'chicken_walk' : a.visualSubState === 'goofy' ? 'chicken_goofy' : 'chicken_idle';
              drewSheet = this.drawSheetFrame(sheet, p.x, p.y + 6, size, { flipX: a.flipX, offsetSec: i * 0.4 });
            } else if (pen.animalType === 'cow' && (a.visualSubState === 'goofy' || a.state === 'eating' || a.state === 'ready')) {
              drewSheet = this.drawSheetFrame('cow_chew', p.x, p.y + 8, size + 8, { flipX: a.flipX, offsetSec: i * 0.5 });
            } else if (pen.animalType === 'pig' && a.visualSubState === 'walking') {
              drewSheet = this.drawSheetFrame('pig_walk', p.x, p.y + 8, size, { flipX: a.flipX, offsetSec: i * 0.3 });
            }
            if (!drewSheet) {
              this.drawSprite(def.sprite, p.x, p.y + (def.aquatic ? 8 : 6), size, { flipX: a.flipX, alpha: def.aquatic ? .92 : 1, anchorY: def.aquatic ? .5 : .88 });
            }
            if (a.state === 'ready') {
              this.drawSprite(ALL_ITEMS[def.productId]?.icon || 'ui/basket', p.x, p.y - size * 0.8, 30, { anchorY: 0.5 });
            }
            this.registerHitBox('animal', a.id, p.x, p.y - 22, 62, 56, { penId: pen.id });
          }
        });
      }
      if (this.assets.get(def.penSprite+'_front')) drawList.push({depth:pen.gx+pen.gy+3.99,draw:()=>{
        const p=gridToWorld(pen.gx+1,pen.gy+1);
        this.drawSprite(def.penSprite+'_front',p.x,p.y+18,220,{anchorY:.82});
      }});
    }

    // Beehive + Animated Bees
    if (state.beehive) {
      const h = state.beehive;
      drawList.push({
        depth: h.gx + h.gy + 1.9,
        draw: () => {
          const p = gridToWorld(h.gx + 1, h.gy + 1);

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

          this.drawSprite(pt.sprite, p.x, p.y + 6, pt.size, { anchorY: 0.88 });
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

          const key = npc.role==='vendor' ? 'characters/vendor' : npc.sprite;
          const img = this.assets.get(key);
          const wSize = img ? 112 * img.width / img.height : 70;
          this.drawSprite(key, p.x, p.y + 8, wSize, { flipX: npc.flipX, anchorY: 0.96 });
        }
      });
    }

    // Delivery Truck (moves smoothly along main dirt road gy=14)
    const truck = state.truck;
    const truckGx = 9.5 + Math.max(0, Math.min(1,truck.progress || 0)) * 8.25;
    drawList.push({
      depth: truckGx + 14.4,
      draw: () => {
        const p = gridToWorld(truckGx, 14.45);

        const bounce = 0; // wheel/driver frame art is not yet available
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
    const boatGx = 10.5 + Math.max(0,Math.min(1,boat.riverX || 0)) * 7.4;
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
