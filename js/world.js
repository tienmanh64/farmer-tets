import { Prop, Animal, Mover } from './entities.js?v=5';

// mulberry32: RNG có seed để bố cục decor ổn định giữa các lần chạy
const rng = (s) => () => { s |= 0; s = (s + 0x6D2B79F5) | 0; let t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
const BLOCKING = ['water', 'road', 'soil'];

export class World {
  constructor(data) {
    this.data = data; this.w = data.w; this.h = data.h; this.land = data.land;
    this.terrain = Array.from({ length: this.h }, () => Array(this.w).fill('water'));
    this.shore = Array.from({ length: this.h }, () => Array(this.w).fill(0));   // mặt nạ bờ biển 0..15
    this.occ = Array.from({ length: this.h }, () => Array(this.w).fill(null));
    this.occEnt = Array.from({ length: this.h }, () => Array(this.w).fill(null));
    this.entities = []; this.warnings = [];
    this.buildTerrain(); this.buildObjects(); this.validate();
  }
  inside(i, j) { return i >= 0 && j >= 0 && i < this.w && j < this.h; }
  onLand(i, j) { const L = this.land; return i >= L.i0 && i <= L.i1 && j >= L.j0 && j <= L.j1; }
  isFree(i, j, fx = 1, fy = 1) {
    for (let a = 0; a < fx; a++) for (let b = 0; b < fy; b++) {
      const x = i + a, y = j + b;
      if (!this.inside(x, y) || this.occ[y][x] || this.shore[y][x] || this.terrain[y][x] !== 'grass') return false;
    }
    return true;
  }
  occupy(i, j, fx, fy, tag, ent = null) {
    for (let a = 0; a < fx; a++) for (let b = 0; b < fy; b++) if (this.inside(i + a, j + b)) { this.occ[j + b][i + a] = tag; this.occEnt[j + b][i + a] = ent; }
  }
  entAt(i, j) { return this.inside(i, j) ? this.occEnt[j][i] : null; }
  buildTerrain() {
    const d = this.data, L = this.land;
    for (let j = L.j0; j <= L.j1; j++) for (let i = L.i0; i <= L.i1; i++) this.terrain[j][i] = 'grass';
    // Bờ: ô đất có láng giềng 4 hướng là biển. bit1: j-1, bit2: i-1, bit4: j+1, bit8: i+1
    for (let j = L.j0; j <= L.j1; j++) for (let i = L.i0; i <= L.i1; i++) {
      const wat = (a, b) => !this.onLand(a, b);
      this.shore[j][i] = (wat(i, j - 1) ? 1 : 0) | (wat(i - 1, j) ? 2 : 0) | (wat(i, j + 1) ? 4 : 0) | (wat(i + 1, j) ? 8 : 0);
    }
    for (const r of d.roads) {
      if (r.j !== undefined) for (let i = r.i0; i <= r.i1; i++) this.setRoad(i, r.j);
      else for (let j = r.j0; j <= r.j1; j++) this.setRoad(r.i, j);
    }
    for (const f of d.fields || []) for (let r = 0; r < f.rows; r++) for (let c = 0; c < f.cols; c++)
      if (this.terrain[f.j + r]?.[f.i + c] === 'grass') this.terrain[f.j + r][f.i + c] = 'soil';
  }
  setRoad(i, j) { if (this.inside(i, j) && this.terrain[j][i] === 'grass' && !this.shore[j][i]) this.terrain[j][i] = 'road'; }
  roadMask(i, j) {
    const r = (a, b) => this.inside(a, b) && this.terrain[b][a] === 'road';
    return (r(i + 1, j) ? 1 : 0) | (r(i - 1, j) ? 2 : 0) | (r(i, j + 1) ? 4 : 0) | (r(i, j - 1) ? 8 : 0);
  }
  add(e) { this.entities.push(e); return e; }
  addScenic(item) {
    const fx = item.fx || 1, fy = item.fy || 1;
    if (!this.isFree(item.i, item.j, fx, fy)) { this.warnings.push(`scenic ${item.key} (${item.i},${item.j}) không đặt được`); return; }
    const e = this.add(new Prop(item)); this.occupy(item.i, item.j, fx, fy, 'decor', e);
  }
  buildObjects() {
    const d = this.data;
    for (const b of d.buildings) { const e = this.add(new Prop(b)); this.occupy(b.i, b.j, b.fx, b.fy, b.key, e); }
    for (const p of d.pens) {
      const back = this.add(new Prop({ key: p.back, i: p.i, j: p.j, fx: p.fx, fy: p.fy, depthBias: -p.fx - p.fy + 0.1 }));
      const front = this.add(new Prop({ key: p.front, i: p.i, j: p.j, fx: p.fx, fy: p.fy, depthBias: 0.1 }));
      front.twin = back; this.occupy(p.i, p.j, p.fx, p.fy, 'pen:' + p.name, front);
      const m = 0.7, bounds = [p.i + m, p.j + m, p.i + p.fx - m, p.j + p.fy - m];
      for (let n = 0; n < p.count; n++) this.add(new Animal({ key: p.animal, anims: p.anims, walkAnim: p.walkAnim, bounds, walk: p.walk }));
    }
    for (const f of d.fields || []) for (let r = 0; r < f.rows; r++) for (let c = 0; c < f.cols; c++) {
      const crop = f.crops[(r * f.cols + c) % f.crops.length], stage = f.stages[r % f.stages.length];
      const e = this.add(new Prop({ key: `crops/${crop}_${stage}`, i: f.i + c, j: f.j + r }));
      this.occupy(f.i + c, f.j + r, 1, 1, 'plot', e);
    }
    for (const p of d.props || []) { const e = this.add(new Prop(p)); this.occupy(p.i, p.j, 1, 1, p.key, e); }
    for (const r of d.roaming) for (let n = 0; n < r.n; n++) this.add(new Animal({ key: r.key, bounds: r.bounds, speed: 0.35 }));
    for (const m of d.movers) this.add(new Mover(m));
    for (const n of d.npcs) this.add(new Prop({ key: n.key, i: n.i, j: n.j, depthBias: 0, exact: true }));
    (d.scenic || []).forEach((s) => this.addScenic(s));
    this.reserve();
    this.placeForest();
    this.placeDecor();
  }
  // Vùng cấm trồng cây: sát công trình, sát đường, hành lang ra bến tàu
  reserve() {
    this.res = Array.from({ length: this.h }, () => Array(this.w).fill(false));
    const mark = (i, j, fx, fy, m) => { for (let a = -m; a < fx + m; a++) for (let b = -m; b < fy + m; b++) if (this.inside(i + a, j + b)) this.res[j + b][i + a] = true; };
    for (const b of this.data.buildings) mark(b.i, b.j, b.fx, b.fy, 1);
    for (const p of this.data.pens) mark(p.i, p.j, p.fx, p.fy, 1);
    for (const f of this.data.fields || []) mark(f.i, f.j, f.cols, f.rows, 1);
    for (const p of this.data.props || []) mark(p.i, p.j, 1, 1, 1);
    for (let j = 0; j < this.h; j++) for (let i = 0; i < this.w; i++) if (this.terrain[j][i] === 'road') mark(i, j, 1, 1, 1);
    mark(24, 3, 6, 3, 0);   // hành lang bến tàu
  }
  edgeDist(i, j) { const L = this.land; return Math.min(i - L.i0, j - L.j0, L.i1 - i, L.j1 - j); }
  // Rừng viền dày dần về phía rìa đảo, thưa ở phía bến tàu — không có hàng cây thẳng tắp
  placeForest() {
    const c = this.data.decor, R = rng(c.seed + 99), L = this.land;
    const dens = [0, 0.5, 0.4, 0.26, 0.13];
    for (let j = L.j0; j <= L.j1; j++) for (let i = L.i0; i <= L.i1; i++) {
      const dd = this.edgeDist(i, j); if (dd < 1 || dd > 4) continue;
      if (!this.isFree(i, j) || this.res[j][i]) continue;
      let p = dens[dd]; if (j - L.j0 < 4 && i > 22) p *= 0.3;           // phía bến tàu thoáng
      if (R() > p) continue;
      const pool = (i - L.i0 < 3 || L.j1 - j < 3) ? ['decor/tree_pine', 'decor/tree_leafy', 'decor/tree_pine'] : c.trees;
      const e = this.add(new Prop({ key: pool[Math.floor(R() * pool.length)], i, j }));
      this.occupy(i, j, 1, 1, 'decor', e);
    }
  }
  placeDecor() {
    const c = this.data.decor, R = rng(c.seed), L = this.land;
    const put = (key, n) => {
      for (let t = 0, k = 0; k < n && t < 900; t++) {
        const i = L.i0 + 2 + Math.floor(R() * (L.i1 - L.i0 - 3)), j = L.j0 + 2 + Math.floor(R() * (L.j1 - L.j0 - 3));
        if (!this.isFree(i, j) || this.res[j][i]) continue;
        const e = this.add(new Prop({ key: typeof key === 'function' ? key() : key, i, j })); this.occupy(i, j, 1, 1, 'decor', e); k++;
      }
    };
    put(() => c.trees[Math.floor(R() * c.trees.length)], c.nTrees);
    put(c.rocks, c.nRocks);
  }
  // Kiểm tra bố cục: công trình trên đường/biển, đè nhau, thú/xe đi xuyên vật cản
  validate() {
    const W = this.warnings, d = this.data, seen = {};
    const chk = (name, i, j, fx, fy) => {
      for (let a = 0; a < fx; a++) for (let b = 0; b < fy; b++) {
        const x = i + a, y = j + b, k = x + ',' + y;
        if (!this.inside(x, y) || this.terrain[y][x] === 'water') { W.push(`${name} nằm trên biển/ngoài bản đồ tại ${k}`); return; }
        if (this.shore[y][x] && !name.includes('dock')) { W.push(`${name} chạm bờ biển tại ${k}`); return; }
        if (this.terrain[y][x] === 'road') { W.push(`${name} đè lên đường tại ${k}`); return; }
        if (seen[k]) { W.push(`${name} chồng ${seen[k]} tại ${k}`); return; }
        seen[k] = name;
      }
    };
    d.buildings.forEach((b) => b.key.includes('dock') ? 0 : chk(b.key, b.i, b.j, b.fx, b.fy));
    d.pens.forEach((p) => chk('pen:' + p.name, p.i, p.j, p.fx, p.fy));
    (d.fields || []).forEach((f, n) => { for (let r = 0; r < f.rows; r++) for (let c = 0; c < f.cols; c++) {
      const x = f.i + c, y = f.j + r, k = x + ',' + y;
      if (this.terrain[y]?.[x] !== 'soil') W.push(`ruộng #${n} không nằm trên đất tại ${k}`);
      if (seen[k]) W.push(`ruộng #${n} chồng ${seen[k]} tại ${k}`); seen[k] = 'field#' + n;
    } });
    (d.props || []).forEach((p) => chk(p.key, p.i, p.j, 1, 1));
    const hit = (u, v) => { const i = Math.floor(u), j = Math.floor(v); if (!this.inside(i, j)) return 'ngoài map'; const o = this.occ[j][i]; if (o && o !== 'decor') return o; if (this.terrain[j][i] === 'water' || this.shore[j][i]) return 'biển/bờ'; return null; };
    d.roaming.forEach((r) => { const [u0, v0, u1, v1] = r.bounds; for (let u = u0; u <= u1; u += 0.25) for (let v = v0; v <= v1; v += 0.25) { const h = hit(u, v); if (h) { W.push(`${r.key} thả rông vào ${h} tại (${u.toFixed(1)},${v.toFixed(1)})`); return; } } });
    d.movers.forEach((m) => { if (m.key.includes('boat')) return; for (let n = 0; n < m.path.length - 1; n++) { const [a, b] = m.path[n], [c, e] = m.path[n + 1]; for (let t = 0; t <= 1; t += 0.02) { const h = hit(a + (c - a) * t, b + (e - b) * t); if (h && h !== 'plot') { W.push(`${m.key} đi vào ${h}`); return; } } } });
  }
  neededKeys() {
    const k = new Set([
      ...Array.from({ length: 6 }, (_, n) => 'terrain/grass_v' + n),
      ...Array.from({ length: 15 }, (_, n) => 'terrain/shore_' + (n + 1)),
      ...Array.from({ length: 16 }, (_, n) => 'terrain/road_' + n),
      ...Array.from({ length: 8 }, (_, n) => 'terrain/water_pure_' + n),
      'terrain/soil', 'ui/coin', 'ui/diamond', 'ui/xp', 'ui/shop', 'ui/hammer', 'ui/notebook', 'ui/settings', 'ui/add',
    ]);
    for (const e of this.entities) { if (e.key) k.add(e.key); if (e.anims) e.anims.forEach((a) => k.add(a)); if (e.walkAnim) k.add(e.walkAnim); }
    return [...k];
  }
  update(dt, t) { for (const e of this.entities) e.update(dt, t); }
}
