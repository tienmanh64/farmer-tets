/**
 * World Manager — Isometric 2:1 Projection (128x64 reference tile),
 * Terrain Grid (Grass, Dirt Road, River, Riverbank, Locked Expansion),
 * Collision Footprint Check, and Valid Road/River Waypoints.
 */
export const TILE_W = 128;
export const TILE_H = 64;
export const MAP_COLS = 22;
export const MAP_ROWS = 22;

export function gridToWorld(gx, gy) {
  return {
    x: (gx - gy) * (TILE_W / 2),
    y: (gx + gy) * (TILE_H / 2),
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
    this.scenery = [];
    this.buildTerrain();
  }

  buildTerrain() {
    // 0: grass, 1: dirt_road, 2: river, 3: riverbank, 4: locked_expansion
    for (let gy = 0; gy < this.rows; gy++) {
      const row = [];
      for (let gx = 0; gx < this.cols; gx++) {
        if (gy <= 2) row.push(2); // River along north edge
        else if (gy === 3) row.push(3); // Sandy riverbank
        else if (gy === 15 && gx >= 1 && gx <= 20) row.push(1); // Main delivery dirt road
        else if (gx === 6 && gy >= 15 && gy <= 19) row.push(1); // Path to roadside stall
        else if (gx >= 16 && gy >= 5 && gy <= 14) row.push(4); // Locked expansion zone
        else row.push(0); // Lush meadow grass
      }
      this.tiles.push(row);
    }

    // Natural perimeter forest, bushes & rocks (Layer 0 / Layer 4, never colliding with core farm!)
    const trees = [
      [1, 4], [2, 5], [1, 8], [2, 11], [1, 13], [2, 17], [4, 18],
      [17, 5], [19, 6], [18, 9], [20, 11], [17, 13], [19, 17], [15, 18], [11, 18],
      [4, 4], [14, 4], [19, 4],
    ];
    trees.forEach(([gx, gy], i) => this.scenery.push({ id: `tree_${i}`, sprite: 'tree_oak', gx, gy, scale: 0.72 + (i % 3) * 0.08 }));

    const bushes = [[3, 6], [3, 12], [16, 7], [16, 11], [9, 17], [13, 17]];
    bushes.forEach(([gx, gy], i) => this.scenery.push({ id: `bush_${i}`, sprite: 'bush_flower', gx, gy, scale: 0.44 }));

    const rocks = [[2, 7], [18, 8], [17, 12], [14, 17]];
    rocks.forEach(([gx, gy], i) => this.scenery.push({ id: `rock_${i}`, sprite: 'rock_moss', gx, gy, scale: 0.42 }));
  }

  getTile(gx, gy) {
    const ix = Math.floor(gx);
    const iy = Math.floor(gy);
    if (ix < 0 || iy < 0 || ix >= this.cols || iy >= this.rows) return 0;
    return this.tiles[iy][ix];
  }

  isRoad(gx, gy) {
    return this.getTile(gx, gy) === 1;
  }

  isWater(gx, gy) {
    return this.getTile(gx, gy) === 2;
  }

  isLockedExpansion(gx, gy) {
    return this.getTile(gx, gy) === 4;
  }

  // Truck route strictly along the dirt delivery road (gy = 15) — never clips buildings!
  getTruckPosition(progress01) {
    // 0 -> 0.5: parked at (10, 15) drives east to (20.5, 15); 0.5 -> 1: returns to (10, 15)
    const gx = progress01 <= 0.5
      ? 10.0 + (progress01 / 0.5) * 10.5
      : 20.5 - ((progress01 - 0.5) / 0.5) * 10.5;
    return { gx, gy: 15.0, facing: progress01 <= 0.5 ? 'SE' : 'NW' };
  }

  // Boat route strictly inside the river (gy = 1.6)
  getBoatPosition(status, t01) {
    if (status === 'docked') return { gx: 8.5, gy: 1.6 };
    if (status === 'departing') return { gx: 8.5 + t01 * 13.0, gy: 1.6 };
    if (status === 'arriving') return { gx: 21.5 - t01 * 13.0, gy: 1.6 };
    return { gx: 24, gy: 1.6 };
  }
}
