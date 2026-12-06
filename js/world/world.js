/**
 * Farmers 3.0 — Continuous Expandable World Engine (44x44 Isometric 2:1)
 * - Playable Core Farm: gx 10..33, gy 10..33
 * - Outer Natural Landscape Perimeter: lush meadow, rolling hills, forest, curving river
 * - Zero floating diamond edges visible inside valid camera bounds!
 */
export const TILE_W = 128;
export const TILE_H = 64;
export const MAP_COLS = 44;
export const MAP_ROWS = 44;

export const PLAY_MIN = 10;
export const PLAY_MAX = 33;

export function gridToWorld(gx, gy) {
  return {
    x: (gx - gy) * (TILE_W / 2),
    y: (gx + gy) * (TILE_H / 2)
  };
}

export function worldToGrid(wx, wy) {
  const gx = (wx / (TILE_W / 2) + wy / (TILE_H / 2)) / 2;
  const gy = (wy / (TILE_H / 2) - wx / (TILE_W / 2)) / 2;
  return { gx, gy };
}

/**
 * Natural curving river centerline along the northeast flank of the world.
 * Returns continuous gy center of the river for any gx in [0..44].
 */
export function getRiverCenterGy(gx) {
  return 8.6 + Math.sin(gx * 0.22 - 0.6) * 1.45 + Math.cos(gx * 0.11) * 0.55;
}

export function getRiverHalfWidth(gx) {
  // Slightly wider at the harbor cove (gx 25..31)
  const cove = Math.exp(-Math.pow((gx - 28.5) / 3.8, 2)) * 0.65;
  return 1.75 + cove;
}

export class WorldManager {
  constructor() {
    this.cols = MAP_COLS;
    this.rows = MAP_ROWS;
    this.tiles = [];
    this.ambientNature = []; // Perimeter forest, river rocks, shoreline bushes (non-blocking scenic layer)
    this.buildBaseTerrain();
    this.buildAmbientNature();
  }

  buildBaseTerrain() {
    this.tiles = [];
    for (let gy = 0; gy < this.rows; gy++) {
      const row = [];
      for (let gx = 0; gx < this.cols; gx++) {
        const rc = getRiverCenterGy(gx);
        const rw = getRiverHalfWidth(gx);
        const distRiver = Math.abs(gy - rc);

        if (distRiver <= rw) {
          row.push('water_edge');
        } else if (distRiver <= rw + 1.05) {
          row.push('riverbank');
        } else if (gy === 24 && gx >= 0 && gx < this.cols) {
          // Continuous main rural delivery road spanning entire horizon
          row.push('dirt_path');
        } else if (gx === 19 && gy >= 18 && gy <= 24) {
          // Farm courtyard lane connecting farmhouse & order board to main road
          row.push('dirt_path');
        } else if (gx === 15 && gy >= 24 && gy <= 26) {
          // Roadside market lane
          row.push('dirt_path');
        } else if (gx >= 27 && gx <= 33 && gy >= 14 && gy <= 22) {
          // East locked expansion woodland
          row.push('locked');
        } else if (gx === 12 && gy === 20) {
          row.push('pond');
        } else {
          row.push('grass');
        }
      }
      this.tiles.push(row);
    }
  }

  buildAmbientNature() {
    // Deterministic rich perimeter woodland & river-edge scenery so the world feels vast & alive
    this.ambientNature = [];
    const treeTypes = ['decor/tree_leafy', 'decor/tree_pine', 'decor/tree_apple', 'decor/tree_flowering'];
    let seed = 1337;
    const rand = () => {
      seed = (seed * 16807) % 2147483647;
      return (seed - 1) / 2147483646;
    };

    for (let gy = 1; gy < this.rows - 1; gy++) {
      for (let gx = 1; gx < this.cols - 1; gx++) {
        const t = this.tiles[gy][gx];
        if (t === 'water_edge' || t === 'dirt_path' || t === 'pond') continue;

        const isOuter = gx < PLAY_MIN || gx > PLAY_MAX || gy < PLAY_MIN || gy > PLAY_MAX;
        const isRiverbank = t === 'riverbank';

        // Keep harbor cove clear for dock & boat
        if (gx >= 26 && gx <= 31 && gy >= 8 && gy <= 13) continue;

        if (isRiverbank) {
          const r = rand();
          if (r < 0.16) {
            this.ambientNature.push({ sprite: 'decor/rocks', gx: gx + 0.35 + rand() * 0.3, gy: gy + 0.35 + rand() * 0.3, scaleMult: 0.75 + rand() * 0.35 });
          } else if (r < 0.30) {
            this.ambientNature.push({ sprite: rand() < 0.5 ? 'decor/bush_white' : 'decor/bush_pink', gx: gx + 0.3 + rand() * 0.4, gy: gy + 0.3 + rand() * 0.4, scaleMult: 0.8 + rand() * 0.3 });
          }
          continue;
        }

        if (isOuter) {
          // Dense scenic forest around outer ring
          const r = rand();
          if (r < 0.24) {
            const spr = treeTypes[Math.floor(rand() * treeTypes.length)];
            this.ambientNature.push({ sprite: spr, gx: gx + 0.25 + rand() * 0.5, gy: gy + 0.25 + rand() * 0.5, scaleMult: 0.82 + rand() * 0.38 });
          } else if (r < 0.34) {
            this.ambientNature.push({ sprite: rand() < 0.5 ? 'decor/bush_pink' : 'decor/bush_white', gx: gx + 0.2 + rand() * 0.6, gy: gy + 0.2 + rand() * 0.6, scaleMult: 0.85 + rand() * 0.3 });
          } else if (r < 0.39) {
            this.ambientNature.push({ sprite: 'decor/rocks', gx: gx + 0.3 + rand() * 0.4, gy: gy + 0.3 + rand() * 0.4, scaleMult: 0.8 + rand() * 0.3 });
          }
        }
      }
    }
  }

  applyStateOverrides(state) {
    this.buildBaseTerrain();
    if (state.unlockedExpansion) {
      for (let gy = 14; gy <= 22; gy++) {
        for (let gx = 27; gx <= 33; gx++) {
          if (this.tiles[gy]?.[gx] === 'locked') this.tiles[gy][gx] = 'grass';
        }
      }
    }
    for (const r of (state.roads || [])) {
      if (this.inBounds(r.gx, r.gy) && this.tiles[r.gy][r.gx] !== 'water_edge' && this.tiles[r.gy][r.gx] !== 'riverbank') {
        this.tiles[r.gy][r.gx] = 'dirt_path';
      }
    }
  }

  inBounds(gx, gy) {
    return gx >= 0 && gy >= 0 && gx < this.cols && gy < this.rows;
  }

  isPlayableTile(gx, gy) {
    return gx >= PLAY_MIN && gx <= PLAY_MAX && gy >= PLAY_MIN && gy <= PLAY_MAX;
  }

  isTileBuildable(gx, gy, state, ignoreId = null) {
    if (!this.isPlayableTile(gx, gy)) return false;
    const t = this.tiles[gy][gx];
    if (t === 'water_edge' || t === 'riverbank' || t === 'pond' || t === 'locked' || t === 'dirt_path') {
      return false;
    }
    for (const p of state.plots) {
      if (p.id !== ignoreId && p.gx === gx && p.gy === gy) return false;
    }
    for (const b of state.buildings) {
      if (b.id === ignoreId) continue;
      const [fw, fh] = b.footprint || [2, 2];
      if (gx >= b.gx && gx < b.gx + fw && gy >= b.gy && gy < b.gy + fh) return false;
    }
    for (const m of state.machines) {
      if (m.id === ignoreId) continue;
      const [fw, fh] = m.footprint || [2, 2];
      if (gx >= m.gx && gx < m.gx + fw && gy >= m.gy && gy < m.gy + fh) return false;
    }
    for (const pen of state.pens) {
      if (pen.id === ignoreId) continue;
      if (gx >= pen.gx && gx < pen.gx + 2 && gy >= pen.gy && gy < pen.gy + 2) return false;
    }
    if (state.beehive && state.beehive.id !== ignoreId) {
      const h = state.beehive;
      if (gx >= h.gx && gx < h.gx + 2 && gy >= h.gy && gy < h.gy + 2) return false;
    }
    for (const d of (state.decorations || [])) {
      if (d.id !== ignoreId && d.gx === gx && d.gy === gy) return false;
    }
    return true;
  }

  canPlaceFootprint(gx, gy, fw, fh, state, ignoreId = null) {
    for (let dx = 0; dx < fw; dx++) {
      for (let dy = 0; dy < fh; dy++) {
        if (!this.isTileBuildable(gx + dx, gy + dy, state, ignoreId)) return false;
      }
    }
    return true;
  }
}
