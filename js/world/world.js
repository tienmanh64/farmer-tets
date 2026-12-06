/**
 * World Manager — Isometric 2:1 Projection (128x64 tile step),
 * Expandable Terrain Grid, Footprint Collision Detection, and Road/River Waypoints.
 */
export const TILE_W = 128;
export const TILE_H = 64;
export const MAP_COLS = 20;
export const MAP_ROWS = 20;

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

export class WorldManager {
  constructor() {
    this.cols = MAP_COLS;
    this.rows = MAP_ROWS;
    this.tiles = [];
    this.buildBaseTerrain();
  }

  buildBaseTerrain() {
    // Tile types: 'grass', 'grass_flowers', 'dirt_path', 'path_corner', 'path_cross', 'water_edge', 'riverbank', 'pond', 'rocks_grass', 'locked'
    this.tiles = [];
    for (let gy = 0; gy < this.rows; gy++) {
      const row = [];
      for (let gx = 0; gx < this.cols; gx++) {
        if (gy <= 2) {
          row.push('water_edge');
        } else if (gy === 3) {
          row.push('riverbank');
        } else if (gy === 14 && gx >= 1 && gx <= 18) {
          row.push(gx === 6 ? 'path_cross' : 'dirt_path');
        } else if (gx === 6 && gy >= 14 && gy <= 17) {
          row.push(gy === 14 ? 'path_cross' : 'dirt_path');
        } else if (gx >= 15 && gy >= 5 && gy <= 12) {
          row.push('locked');
        } else if (gx === 2 && gy === 11) {
          row.push('pond');
        } else if ((gx + gy * 3) % 7 === 0 && gy >= 4 && gy <= 18) {
          row.push('grass_flowers');
        } else if ((gx === 1 && gy === 6) || (gx === 14 && gy === 16)) {
          row.push('rocks_grass');
        } else {
          row.push('grass');
        }
      }
      this.tiles.push(row);
    }
  }

  applyStateOverrides(state) {
    this.buildBaseTerrain();
    if (state.unlockedExpansion) {
      for (let gy = 5; gy <= 12; gy++) {
        for (let gx = 15; gx <= 19; gx++) {
          if (this.tiles[gy]?.[gx] === 'locked') this.tiles[gy][gx] = 'grass';
        }
      }
    }
    for (const r of (state.roads || [])) {
      if (this.inBounds(r.gx, r.gy) && this.tiles[r.gy][r.gx] !== 'water_edge' && this.tiles[r.gy][r.gx] !== 'riverbank') {
        this.tiles[r.gy][r.gx] = r.tile || 'dirt_path';
      }
    }
  }

  inBounds(gx, gy) {
    return gx >= 0 && gy >= 0 && gx < this.cols && gy < this.rows;
  }

  isTileBuildable(gx, gy, state, ignoreId = null) {
    if (!this.inBounds(gx, gy)) return false;
    const t = this.tiles[gy][gx];
    if (t === 'water_edge' || t === 'riverbank' || t === 'pond' || t === 'locked' || t === 'dirt_path' || t === 'path_cross' || t === 'path_corner') {
      return false;
    }
    // Check collision against all placed entities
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
