/**
 * Farmers 3.0 — Continuous Isometric 2.5D World Renderer
 * - Frustum-culled 44x44 continuous meadow with natural hills & perimeter forest (zero void/gradient)
 * - Natural curving river with feathered sandy bank, gentle water flow & harbor cove
 * - Unified 1H human-height scale table (js/config/scale-table.js)
 * - Split front/back fences, single-sprite crops, context-aware NPCs, zero fake static hopping
 */
import { TILE_W, TILE_H, MAP_COLS, MAP_ROWS, gridToWorld, worldToGrid, getRiverCenterGy, getRiverHalfWidth } from '../world/world.js';
import { ANIMAL_MAP, MACHINE_MAP, DECOR_MAP, ALL_ITEMS } from '../config/content.js';
import { getScaleSpec } from '../config/scale-table.js';
import { isNpcActiveInWorld } from '../npc/npc.js';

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
    this.placementPreview = null;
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
    ctx.fillStyle = 'rgba(26, 52, 18, 0.22)';
    ctx.beginPath();
    ctx.ellipse(wx, wy, rx, ry, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  /**
   * Draw sprite using unified 1H scale table (height-based, preserving aspect ratio).
   */
  drawScaledSprite(key, wx, wy, opts = {}) {
    const img = this.assets.get(key);
    if (!img) return null;
    const spec = getScaleSpec(key, opts.scaleMult || 1);
    const drawH = opts.drawH || spec.drawH;
    const drawW = (img.width / Math.max(1, img.height)) * drawH;
    const anchorY = opts.anchorY ?? spec.anchorY;
    const ctx = this.ctx;
    ctx.save();
    ctx.translate(wx, wy);
    if (opts.alpha !== undefined) ctx.globalAlpha = opts.alpha;
    if (opts.flipX) ctx.scale(-1, 1);
    if (opts.bobY) ctx.translate(0, opts.bobY);
    ctx.drawImage(img, -drawW / 2, -drawH * anchorY, drawW, drawH);
    ctx.restore();
    return { drawW, drawH };
  }

  drawSpriteWidth(key, wx, wy, drawW, opts = {}) {
    const img = this.assets.get(key);
    if (!img) return null;
    const drawH = (img.height / Math.max(1, img.width)) * drawW;
    const anchorY = opts.anchorY ?? 0.88;
    const ctx = this.ctx;
    ctx.save();
    ctx.translate(wx, wy);
    if (opts.alpha !== undefined) ctx.globalAlpha = opts.alpha;
    if (opts.flipX) ctx.scale(-1, 1);
    if (opts.bobY) ctx.translate(0, opts.bobY);
    ctx.drawImage(img, -drawW / 2, -drawH * anchorY, drawW, drawH);
    ctx.restore();
    return { drawW, drawH };
  }

  drawSheetFrameHeight(sheetKey, wx, wy, drawH, opts = {}) {
    const img = this.assets.getSheet(sheetKey);
    const frame = this.anim.getSheetFrame(sheetKey, opts.offsetSec || 0);
    if (!img || !frame) return false;
    const fw = img.width / frame.cols;
    const fh = img.height / frame.rows;
    const drawW = (fw / Math.max(1, fh)) * drawH;
    const anchorY = opts.anchorY ?? 0.88;
    const ctx = this.ctx;
    ctx.save();
    ctx.translate(wx, wy);
    if (opts.flipX) ctx.scale(-1, 1);
    ctx.drawImage(img, frame.col * fw, frame.row * fh, fw, fh, -drawW / 2, -drawH * anchorY, drawW, drawH);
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
    for (let i = this.hitBoxes.length - 1; i >= 0; i--) {
      const b = this.hitBoxes[i];
      if (sx >= b.x && sx <= b.x + b.w && sy >= b.y && sy <= b.y + b.h) return b;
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

  drawCurvingRiver(ctx) {
    // Organic layered curving river channel (replaces flat blue squares!)
    const upperPts = [];
    const lowerPts = [];
    const bankUpper = [];
    const bankLower = [];
    for (let gx = -1; gx <= MAP_COLS + 1; gx += 0.5) {
      const rc = getRiverCenterGy(gx);
      const rw = getRiverHalfWidth(gx);
      upperPts.push(gridToWorld(gx, rc - rw));
      lowerPts.push(gridToWorld(gx, rc + rw));
      bankUpper.push(gridToWorld(gx, rc - rw - 0.65));
      bankLower.push(gridToWorld(gx, rc + rw + 0.72));
    }

    const traceBand = (topPts, botPts) => {
      ctx.beginPath();
      ctx.moveTo(topPts[0].x, topPts[0].y);
      for (let i = 1; i < topPts.length; i++) ctx.lineTo(topPts[i].x, topPts[i].y);
      for (let i = botPts.length - 1; i >= 0; i--) ctx.lineTo(botPts[i].x, botPts[i].y);
      ctx.closePath();
    };

    // 1. Soft grassy-sand outer shoreline transition
    ctx.save();
    traceBand(bankUpper, bankLower);
    ctx.fillStyle = '#c8a66a';
    ctx.fill();
    ctx.strokeStyle = 'rgba(118, 166, 62, 0.75)';
    ctx.lineWidth = 14;
    ctx.stroke();

    // 2. Main water channel clipped to smooth curving spline & filled with water_pure texture
    traceBand(upperPts, lowerPts);
    ctx.save();
    ctx.clip();
    ctx.fillStyle = '#29a8d8';
    ctx.fill();

    // Tile water_pure_0..7 inside the clipped natural river shape with gentle drift
    const drift = (this.anim.time * 10) % TILE_W;
    const wFrame = Math.floor(this.anim.time * 2) % 8;
    const wImg = this.assets.get(`terrain/water_pure_${wFrame}`) || this.assets.get('terrain/water_pure_0');
    if (wImg) {
      ctx.globalAlpha = 0.82;
      for (let gx = 0; gx < MAP_COLS; gx++) {
        const rc = Math.round(getRiverCenterGy(gx));
        for (let gy = Math.max(0, rc - 3); gy <= Math.min(MAP_ROWS - 1, rc + 3); gy++) {
          const wp = gridToWorld(gx + 0.5, gy + 0.5);
          ctx.drawImage(wImg, wp.x - TILE_W * 0.56 + drift * 0.12, wp.y - TILE_H * 0.65, TILE_W * 1.12, TILE_H * 1.3);
        }
      }
      ctx.globalAlpha = 1;
    }

    // Gentle animated river current highlights & shoreline foam
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.36)';
    ctx.lineWidth = 2.5;
    for (let i = 0; i < 24; i++) {
      const gx = ((i * 1.9 + this.anim.time * 0.45) % (MAP_COLS - 2)) + 1;
      const rc = getRiverCenterGy(gx) + ((i % 3) - 1) * 0.65;
      const wp = gridToWorld(gx, rc);
      ctx.beginPath();
      ctx.moveTo(wp.x - 18, wp.y - 6);
      ctx.quadraticCurveTo(wp.x, wp.y - 10, wp.x + 18, wp.y - 6);
      ctx.stroke();
    }
    ctx.restore();

    // Soft foam edge along water border
    traceBand(upperPts, lowerPts);
    ctx.strokeStyle = 'rgba(225, 248, 255, 0.55)';
    ctx.lineWidth = 4;
    ctx.stroke();
    ctx.restore();
  }

  drawContinuousDirtRoads(ctx) {
    // Draw smooth continuous country dirt roads (zero stepping-stone gaps!)
    ctx.save();
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';

    const strokeRoad = (pts, width, color) => {
      ctx.beginPath();
      ctx.moveTo(pts[0].x, pts[0].y);
      for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i].x, pts[i].y);
      ctx.strokeStyle = color;
      ctx.lineWidth = width;
      ctx.stroke();
    };

    const mainRoad = [gridToWorld(0, 24.5), gridToWorld(43, 24.5)];
    const farmLane = [gridToWorld(19.5, 24.5), gridToWorld(19.5, 18.2)];
    const stallLane = [gridToWorld(15.5, 24.5), gridToWorld(15.5, 26.2)];

    for (const seg of [mainRoad, farmLane, stallLane]) {
      strokeRoad(seg, 54, 'rgba(130, 158, 56, 0.42)'); // Soft grassy edge blend
      strokeRoad(seg, 44, '#cfa161');                  // Warm country dirt base
      strokeRoad(seg, 32, '#dfb679');                  // Sunlit center track
    }

    // Subtle wheel ruts along main delivery road
    ctx.setLineDash([14, 18]);
    strokeRoad([gridToWorld(0, 24.35), gridToWorld(43, 24.35)], 2.5, 'rgba(154, 108, 54, 0.35)');
    strokeRoad([gridToWorld(0, 24.65), gridToWorld(43, 24.65)], 2.5, 'rgba(154, 108, 54, 0.35)');
    ctx.setLineDash([]);
    ctx.restore();
  }

  render() {
    const ctx = this.ctx;
    const state = this.engine.state;
    const now = Date.now();
    this.hitBoxes = [];

    // Layer 0: Lush solid meadow base (never blue/green sky void!)
    ctx.fillStyle = '#6fb538';
    ctx.fillRect(0, 0, this.camera.width, this.camera.height);

    ctx.save();
    ctx.translate(this.camera.width / 2, this.camera.height / 2);
    ctx.scale(this.camera.zoom, this.camera.zoom);
    ctx.translate(-this.camera.x, -this.camera.y);

    // Compute visible grid bounds for fast frustum culling
    const c0 = worldToGrid(...Object.values(this.camera.screenToWorld(0, 0)));
    const c1 = worldToGrid(...Object.values(this.camera.screenToWorld(this.camera.width, 0)));
    const c2 = worldToGrid(...Object.values(this.camera.screenToWorld(0, this.camera.height)));
    const c3 = worldToGrid(...Object.values(this.camera.screenToWorld(this.camera.width, this.camera.height)));
    const minGx = Math.max(0, Math.floor(Math.min(c0.gx, c1.gx, c2.gx, c3.gx)) - 2);
    const maxGx = Math.min(MAP_COLS - 1, Math.ceil(Math.max(c0.gx, c1.gx, c2.gx, c3.gx)) + 2);
    const minGy = Math.max(0, Math.floor(Math.min(c0.gy, c1.gy, c2.gy, c3.gy)) - 2);
    const maxGy = Math.min(MAP_ROWS - 1, Math.ceil(Math.max(c0.gy, c1.gy, c2.gy, c3.gy)) + 2);

    // Layer 1: Continuous Seamless Grass Meadow Tiles (Frustum-Culled)
    for (let gy = minGy; gy <= maxGy; gy++) {
      for (let gx = minGx; gx <= maxGx; gx++) {
        const t = this.world.tiles[gy][gx];
        const pos = gridToWorld(gx + 0.5, gy + 0.5);
        const v = (gx * 7 + gy * 13) % 4;
        const gKey = v === 0 ? 'terrain/grass_flat' : `terrain/grass_flat_${v}`;
        this.drawSpriteWidth(gKey, pos.x, pos.y + 8, TILE_W + 4, { anchorY: 0.55 });
        if (t === 'pond') {
          this.drawSpriteWidth('terrain/pond', pos.x, pos.y + 8, TILE_W + 6, { anchorY: 0.55 });
        }
      }
    }

    // Subtle sunlit meadow hill shading patches (breaks up repetitive tile feel naturally!)
    ctx.save();
    for (const hill of [
      { gx: 14, gy: 15, rx: 280, ry: 120, col: 'rgba(255, 248, 170, 0.08)' },
      { gx: 22, gy: 21, rx: 320, ry: 140, col: 'rgba(255, 248, 170, 0.07)' },
      { gx: 30, gy: 18, rx: 290, ry: 130, col: 'rgba(38, 92, 24, 0.09)' },
      { gx: 11, gy: 28, rx: 340, ry: 150, col: 'rgba(38, 92, 24, 0.08)' }
    ]) {
      const hp = gridToWorld(hill.gx, hill.gy);
      ctx.fillStyle = hill.col;
      ctx.beginPath();
      ctx.ellipse(hp.x, hp.y, hill.rx, hill.ry, 0, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();

    // Layer 1.5: Natural Curving River + Continuous Country Roads
    this.drawCurvingRiver(ctx);
    this.drawContinuousDirtRoads(ctx);

    // Player-built custom dirt road tiles
    for (const r of (state.roads || [])) {
      const wp = gridToWorld(r.gx + 0.5, r.gy + 0.5);
      this.drawSpriteWidth('terrain/road_15', wp.x, wp.y + 8, TILE_W + 4, { anchorY: 0.55 });
    }

    // East locked expansion woodland hint (subtle & natural, not an ugly glowing box)
    if (!state.unlockedExpansion) {
      const ep = gridToWorld(30, 18);
      this.drawIsoDiamondOutline(27, 14, 7, 9, 'rgba(255, 242, 185, 0.45)', 'rgba(28, 66, 20, 0.12)');
      this.drawSpriteWidth('ui/shovel', ep.x, ep.y, 40, { anchorY: 0.5 });
      this.registerHitBox('expansion', 'east_zone', ep.x, ep.y, 200, 130);
    }

    // Layer 2: Depth-Sorted Entities (Painter's Algorithm)
    const drawList = [];

    // Ambient perimeter forest & riverbank rocks/bushes (frustum culled)
    for (const nat of this.world.ambientNature) {
      if (nat.gx < minGx - 2 || nat.gx > maxGx + 2 || nat.gy < minGy - 2 || nat.gy > maxGy + 2) continue;
      drawList.push({
        depth: nat.gx + nat.gy + 0.4,
        draw: () => {
          const p = gridToWorld(nat.gx, nat.gy);
          const isTree = nat.sprite.includes('tree');
          this.drawShadow(p.x, p.y + 4, isTree ? 48 * nat.scaleMult : 22, isTree ? 20 * nat.scaleMult : 9);
          this.drawScaledSprite(nat.sprite, p.x, p.y + 6, { scaleMult: nat.scaleMult });
        }
      });
    }

    // Farm Plots (single sprite per plot — ZERO extra soil drawn underneath!)
    for (const plot of state.plots) {
      const p = gridToWorld(plot.gx + 0.5, plot.gy + 0.5);
      const status = this.engine.farming.getPlotStatus(plot, now);
      drawList.push({
        depth: plot.gx + plot.gy + 1.2,
        draw: () => {
          const key = status.sprite || 'crops/plot_empty';
          const img = this.assets.get(key);
          const meta = this.assets.manifest[key];
          if (img) {
            const soilW = meta?.soilWidth || img.width;
            const sc = 104 / Math.max(1, soilW);
            const anchor = meta?.anchor || [img.width / 2, img.height];
            ctx.drawImage(img, p.x - anchor[0] * sc, p.y + 27 - anchor[1] * sc, img.width * sc, img.height * sc);
          }
          if (this.selectedEntity?.kind === 'plot' && this.selectedEntity?.id === plot.id) {
            this.drawIsoDiamondOutline(plot.gx, plot.gy, 1, 1, '#ffe45e', 'rgba(255, 228, 94, 0.12)');
          }
          this.registerHitBox('plot', plot.id, p.x, p.y - 4, 102, 66);
        }
      });
    }

    // Placed decorations
    for (const dec of (state.decorations || [])) {
      const def = DECOR_MAP[dec.type];
      const sprite = def?.sprite || `decor/${dec.type}`;
      drawList.push({
        depth: dec.gx + dec.gy + 0.5,
        draw: () => {
          const p = gridToWorld(dec.gx + 0.5, dec.gy + 0.5);
          this.drawShadow(p.x, p.y + 4, sprite.includes('tree') ? 46 : 24, sprite.includes('tree') ? 19 : 10);
          this.drawScaledSprite(sprite, p.x, p.y + 6);
        }
      });
    }

    // Core Buildings (using unified 1H scale table)
    for (const b of state.buildings) {
      const [fw, fh] = b.footprint || [2, 2];
      drawList.push({
        depth: b.gx + b.gy + (fw + fh) * 0.5,
        draw: () => {
          const p = gridToWorld(b.gx + fw / 2, b.gy + fh / 2);
          const sz = this.drawScaledSprite(b.sprite, p.x, p.y + 14) || { drawW: 160, drawH: 160 };
          this.registerHitBox('building', b.id, p.x, p.y - sz.drawH * 0.35, sz.drawW * 0.78, sz.drawH * 0.75, { buildingType: b.type });
        }
      });
    }

    // Production Machines (unified 1H scale)
    for (const m of state.machines) {
      const def = MACHINE_MAP[m.type];
      const [fw, fh] = m.footprint || [2, 2];
      const activeProg = this.engine.production.getActiveProgress(m, now);
      drawList.push({
        depth: m.gx + m.gy + 2.0,
        draw: () => {
          const p = gridToWorld(m.gx + fw / 2, m.gy + fh / 2);
          this.drawShadow(p.x, p.y + 8, 74, 30);
          const sz = this.drawScaledSprite(def.sprite, p.x, p.y + 12) || { drawW: 160, drawH: 185 };
          if (activeProg.active && Math.random() < 0.07) {
            this.anim.spawnSmoke(p.x + 10, p.y - sz.drawH * 0.78);
          }
          if (m.readyOutputs.length > 0) {
            this.drawSpriteWidth(ALL_ITEMS[m.readyOutputs[0].recipeId]?.icon || 'ui/crate', p.x + 30, p.y - sz.drawH * 0.72, 42, { anchorY: 0.5 });
          }
          if (this.selectedEntity?.kind === 'machine' && this.selectedEntity?.id === m.id) {
            this.drawIsoDiamondOutline(m.gx, m.gy, fw, fh, '#ffe45e', 'rgba(255, 228, 94, 0.14)');
          }
          this.registerHitBox('machine', m.id, p.x, p.y - sz.drawH * 0.35, sz.drawW * 0.85, sz.drawH * 0.8);
        }
      });
    }

    // Animal Pens + Split Back/Front Fences + Properly Scaled Goofy Animals (0.38H chicken, 0.88H cow, etc.)
    for (const pen of state.pens) {
      const def = ANIMAL_MAP[pen.animalType];
      const backKey = this.assets.get(`${def.penSprite}_back`) ? `${def.penSprite}_back` : def.penSprite;
      const frontKey = this.assets.get(`${def.penSprite}_front`) ? `${def.penSprite}_front` : null;

      drawList.push({
        depth: pen.gx + pen.gy + 0.01,
        draw: () => {
          const p = gridToWorld(pen.gx + 1, pen.gy + 1);
          this.drawScaledSprite(backKey, p.x, p.y + 16);
          this.registerHitBox('pen', pen.id, p.x, p.y - 24, 180, 124);
        }
      });

      for (let i = 0; i < pen.animals.length; i++) {
        const a = pen.animals[i];
        const agx = pen.gx + 1 + (a.ox || 0);
        const agy = pen.gy + 1 + (a.oy || 0);
        const spec = getScaleSpec(def.sprite);
        drawList.push({
          depth: agx + agy + 0.35,
          draw: () => {
            const p = gridToWorld(agx, agy);
            if (!def.aquatic) this.drawShadow(p.x, p.y + 3, spec.drawH * 0.42, spec.drawH * 0.18);
            let drewSheet = false;
            if (pen.animalType === 'chicken') {
              const sheet = a.state === 'eating' ? 'chicken_peck' : a.visualSubState === 'walking' ? 'chicken_walk' : a.visualSubState === 'goofy' ? 'chicken_goofy' : 'chicken_idle';
              drewSheet = this.drawSheetFrameHeight(sheet, p.x, p.y + 5, spec.drawH * 1.45, { flipX: a.flipX, offsetSec: i * 0.4 });
            } else if (pen.animalType === 'cow' && (a.visualSubState === 'goofy' || a.state === 'eating' || a.state === 'ready')) {
              drewSheet = this.drawSheetFrameHeight('cow_chew', p.x, p.y + 6, spec.drawH * 1.15, { flipX: a.flipX, offsetSec: i * 0.5 });
            } else if (pen.animalType === 'pig' && a.visualSubState === 'walking') {
              drewSheet = this.drawSheetFrameHeight('pig_walk', p.x, p.y + 6, spec.drawH * 1.25, { flipX: a.flipX, offsetSec: i * 0.3 });
            }
            if (!drewSheet) {
              this.drawScaledSprite(def.sprite, p.x, p.y + (def.aquatic ? 8 : 5), { flipX: a.flipX, alpha: def.aquatic ? 0.92 : 1 });
            }
            if (a.state === 'ready') {
              this.drawSpriteWidth(ALL_ITEMS[def.productId]?.icon || 'ui/basket', p.x, p.y - spec.drawH - 12, 28, { anchorY: 0.5 });
            }
            this.registerHitBox('animal', a.id, p.x, p.y - spec.drawH * 0.4, 52, 48, { penId: pen.id });
          }
        });
      }

      if (frontKey) {
        drawList.push({
          depth: pen.gx + pen.gy + 3.99,
          draw: () => {
            const p = gridToWorld(pen.gx + 1, pen.gy + 1);
            this.drawScaledSprite(frontKey, p.x, p.y + 16);
          }
        });
      }
    }

    // Beehive & Bees (appears ONLY when built at Lv3+)
    if (state.beehive) {
      const h = state.beehive;
      drawList.push({
        depth: h.gx + h.gy + 1.9,
        draw: () => {
          const p = gridToWorld(h.gx + 1, h.gy + 1);
          this.drawShadow(p.x, p.y + 6, 46, 18);
          this.drawScaledSprite('buildings/beehive', p.x, p.y + 10);
          if (h.storedHoney > 0) {
            this.drawSpriteWidth('items/honey_and_comb', p.x + 26, p.y - 84, 38, { anchorY: 0.5 });
          }
          this.registerHitBox('beehive', h.id, p.x, p.y - 34, 115, 110);
        }
      });
      for (let i = 0; i < (h.bees || []).length; i++) {
        const bee = h.bees[i];
        drawList.push({
          depth: bee.gx + bee.gy + 2.5,
          draw: () => {
            const p = gridToWorld(bee.gx, bee.gy);
            const spr = bee.carryingPollen ? 'animals/bee_pollen' : 'animals/bee';
            this.drawScaledSprite(spr, p.x, p.y - 28 + Math.sin(this.anim.time * 14 + i * 2) * 4);
          }
        });
      }
    }

    // Farm Pets (subtle, properly scaled 0.38–0.44H around farmhouse yard & pond)
    for (const pt of [
      { sprite: 'animals/dog', gx: 17.6, gy: 17.2 },
      { sprite: 'animals/cat', gx: 15.2, gy: 17.0 },
      { sprite: 'animals/duck', gx: 12.5, gy: 20.4 }
    ]) {
      drawList.push({
        depth: pt.gx + pt.gy + 0.3,
        draw: () => {
          const p = gridToWorld(pt.gx, pt.gy);
          this.drawShadow(p.x, p.y + 3, 14, 6);
          this.drawScaledSprite(pt.sprite, p.x, p.y + 4);
        }
      });
    }

    // Context-Aware NPCs (ONLY active roles appear; exact 1.0H scale; ZERO fake vertical hopping!)
    for (const npc of (state.npcs || [])) {
      if (!isNpcActiveInWorld(npc, state)) continue;
      drawList.push({
        depth: npc.gx + npc.gy + 0.4,
        draw: () => {
          const p = gridToWorld(npc.gx, npc.gy);
          const key = npc.role === 'vendor' ? 'characters/vendor' : npc.sprite;
          this.drawShadow(p.x, p.y + 3, 16, 7);
          this.drawScaledSprite(key, p.x, p.y + 5, { flipX: npc.flipX });
        }
      });
    }

    // Delivery Truck (1.32H, parked cleanly on the wide road shoulder gy=24.45, travels along main road)
    const truck = state.truck;
    const truckGx = 20.2 + (truck.progress || 0) * 16.0;
    drawList.push({
      depth: truckGx + 24.45,
      draw: () => {
        const p = gridToWorld(truckGx, 24.45);
        this.drawShadow(p.x, p.y + 6, 62, 24);
        this.drawScaledSprite('vehicles/truck', p.x, p.y + 10, { flipX: truck.status === 'returning' });
        if (truck.status === 'reward_ready') {
          this.drawSpriteWidth('ui/coin', p.x, p.y - 88, 38, { anchorY: 0.5 });
        }
        this.registerHitBox('truck', 'truck_main', p.x, p.y - 28, 130, 88);
      }
    });

    // River Boat (only appears in open harbor water when unlocked at Lv4+, docked cleanly beside pier at gx=28.8)
    const boat = state.boat;
    if (state.level >= 4 || boat.unlocked) {
      const boatGx = 29.0 + (boat.riverX || 0) * 11.0;
      const boatGy = getRiverCenterGy(boatGx) + 0.25;
      drawList.push({
        depth: boatGx + boatGy,
        draw: () => {
          const p = gridToWorld(boatGx, boatGy);
          this.drawScaledSprite('vehicles/boat', p.x, p.y + 12);
          if (boat.status === 'reward_ready') {
            this.drawSpriteWidth('ui/gift', p.x, p.y - 96, 40, { anchorY: 0.5 });
          }
          this.registerHitBox('boat', 'boat_main', p.x, p.y - 24, 155, 105);
        }
      });
    }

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
        this.drawScaledSprite(pv.sprite, wp.x, wp.y + 10, { alpha: 0.78 });
      }
    }

    // Chimney Smoke Particles
    for (const s of this.anim.smoke) {
      const ratio = s.age / s.life;
      ctx.save();
      ctx.globalAlpha = (1 - ratio) * 0.42;
      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.arc(s.wx, s.wy, 7 + ratio * 14, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    // Floating Feedback (+2, +XP)
    for (const f of this.anim.floaters) {
      const alpha = Math.max(0, 1 - f.age / f.life);
      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.font = '800 18px "Nunito", "Segoe UI", sans-serif';
      ctx.textAlign = 'center';
      ctx.lineWidth = 4;
      ctx.strokeStyle = 'rgba(42, 24, 10, 0.85)';
      ctx.strokeText(f.text, f.wx, f.wy);
      ctx.fillStyle = f.color;
      ctx.fillText(f.text, f.wx, f.wy);
      ctx.restore();
    }

    ctx.restore();

    // Screen-Space Flying Harvest/Collect Icons arcing to Storage HUD!
    for (const fl of this.anim.flyers) {
      const t = Math.min(1, fl.age / fl.life);
      const ease = 1 - Math.pow(1 - t, 3);
      const x = fl.sx + (fl.tx - fl.sx) * ease;
      const y = fl.sy + (fl.ty - fl.sy) * ease - Math.sin(t * Math.PI) * 75;
      const img = this.assets.get(fl.spriteKey);
      if (img) {
        const sz = 36 * (1 - t * 0.25);
        ctx.save();
        ctx.globalAlpha = 1 - t * 0.2;
        ctx.drawImage(img, x - sz / 2, y - sz / 2, sz, sz);
        ctx.restore();
      }
    }
  }
}
