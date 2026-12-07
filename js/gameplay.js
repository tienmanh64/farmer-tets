// Cơ chế kiểu Hay Day: gieo/thu hoạch, kho (silo/barn), chuồng cho ăn, máy chế biến có hàng đợi, đơn hàng, bán hàng, XP/cấp, lưu tự động.
// Chỉnh cân bằng ở 4 bảng dưới (thời gian tính bằng giây, giá bằng xu).
import { toScreen } from './iso.js?v=5';
const SAVE = 'farmers_hd_v1';
const CROPS = {
  wheat: { n: 'Lúa mì', lv: 1, t: 120, seed: 1, p: 3, xp: 1 }, corn: { n: 'Ngô', lv: 2, t: 300, seed: 2, p: 5, xp: 2 },
  carrot: { n: 'Cà rốt', lv: 3, t: 600, seed: 2, p: 6, xp: 2 }, soybean: { n: 'Đậu nành', lv: 5, t: 1200, seed: 3, p: 8, xp: 3 },
  sugarcane: { n: 'Mía', lv: 7, t: 1800, seed: 4, p: 10, xp: 3 },
};
const ITEMS = {
  ...Object.fromEntries(Object.entries(CROPS).map(([k, c]) => [k, { n: c.n, p: c.p, ic: `crops/${k}_ripe` }])),
  chickenfeed: { n: 'Thức ăn gà', p: 6 }, cowfeed: { n: 'Thức ăn bò', p: 8 }, egg: { n: 'Trứng', p: 8 }, milk: { n: 'Sữa', p: 14 },
  bread: { n: 'Bánh mì', p: 30, ic: 'items/bread' }, cream: { n: 'Kem', p: 20, ic: 'items/cream' },
  butter: { n: 'Bơ', p: 38, ic: 'items/butter' }, cheese: { n: 'Phô mai', p: 55, ic: 'items/cheese' }, sugar: { n: 'Đường trắng', p: 28, ic: 'items/white_sugar' },
};
const MACH = {
  'machines/feed_mill': { n: 'Máy thức ăn', lv: 1, r: { chickenfeed: { in: { wheat: 2 }, t: 60, lv: 1 }, cowfeed: { in: { wheat: 1, corn: 1 }, t: 120, lv: 2 } } },
  'machines/bakery': { n: 'Lò bánh', lv: 3, r: { bread: { in: { wheat: 2, egg: 1 }, t: 180, lv: 3 } } },
  'machines/dairy': { n: 'Nhà máy sữa', lv: 4, r: { cream: { in: { milk: 1 }, t: 120, lv: 4 }, butter: { in: { milk: 2 }, t: 240, lv: 5 }, cheese: { in: { milk: 3 }, t: 360, lv: 6 } } },
  'machines/sugar_mill': { n: 'Máy đường', lv: 7, r: { sugar: { in: { sugarcane: 1 }, t: 180, lv: 7 } } },
};
const PENS = { chicken: { n: 'Chuồng gà', lv: 1, feed: 'chickenfeed', out: 'egg', qty: 4, t: 120 }, cow: { n: 'Chuồng bò', lv: 4, feed: 'cowfeed', out: 'milk', qty: 2, t: 240 } };
const QUEUE = 3, STAGES = ['sprout', 'young', 'growing'];
const isCrop = (id) => id in CROPS;
const fmt = (s) => { s = Math.max(0, Math.ceil(s)); return s >= 3600 ? `${Math.floor(s / 3600)}g${Math.floor(s % 3600 / 60)}p` : s >= 60 ? `${Math.floor(s / 60)}p${s % 60}s` : s + 's'; };
const rnd = (n) => Math.floor(Math.random() * n);

export class Game {
  static keys() {
    const k = ['crops/plot_empty', 'buildings/dock', 'ui/crate', 'ui/shop'];
    for (const c in CROPS) for (const s of ['seeded', ...STAGES, 'ripe']) k.push(`crops/${c}_${s}`);
    for (const i of Object.values(ITEMS)) if (i.ic) k.push(i.ic);
    return k;
  }
  constructor({ world, assets, state, emit, toast }) {
    Object.assign(this, { world, assets, state, emit, toast, seed: null, view: null, pending: null, plots: new Map(), badges: [] });
    this.G = { inv: {}, cap: { silo: 50, barn: 50 }, plots: {}, mach: {}, pens: {}, orders: [] };
    try { const s = JSON.parse(localStorage.getItem(SAVE) || 'null'); if (s) { Object.assign(state, s.state); Object.assign(this.G, s.G); } } catch { /* save hỏng: bỏ qua */ }
    this.cleanSprites();
    for (const e of world.entities) {
      const m = e.key?.startsWith('crops/') && e.key.split('/')[1].split('_')[0];
      if (m && CROPS[m]) this.plots.set(`${e.i},${e.j}`, e);
    }
    this.fillOrders(); this.dom(); this.makeBadges(); this.sync(); this.saveT = 0;
    addEventListener('pagehide', () => this.save()); document.addEventListener('visibilitychange', () => document.hidden && this.save());
  }
  // Cắt phần đất nâu dính trong sprite cây (nền ruộng sẽ vẽ riêng theo từng khối) → cây mọc thẳng từ luống như Hay Day
  cleanSprites() {
    const A = this.assets; A.manifest['cc/none'] = { file: 'cc/none', size: [1, 1], type: 'static' };
    for (const c in CROPS) for (const st of [...STAGES, 'ripe']) {
      const a = A.get(`crops/${c}_${st}`); if (!a) continue;
      const cv = document.createElement('canvas'), w = cv.width = a.img.width, h = cv.height = a.img.height, x = cv.getContext('2d');
      x.drawImage(a.img, 0, 0); const d = x.getImageData(0, 0, w, h), p = d.data;
      for (let i = 0; i < p.length; i += 4) {
        const r = p[i], g = p[i + 1], b = p[i + 2], y = Math.floor(i / 4 / w);
        if (p[i + 3] && y > h * 0.5 && r > g * 1.3 && r < 180 && b > r * 0.27) p[i + 3] = 0;
      }
      x.putImageData(d, 0, 0); A.manifest[`cc/${c}_${st}`] = { ...a.meta, file: `cc/${c}_${st}` }; A.images.set(`cc/${c}_${st}`, cv);
    }
  }
  now() { return Date.now() / 1000; }
  have(id) { return this.G.inv[id] || 0; }
  used(cat) { return Object.entries(this.G.inv).reduce((a, [id, n]) => a + ((isCrop(id) ? 'silo' : 'barn') === cat ? n : 0), 0); }
  room(id) { const c = isCrop(id) ? 'silo' : 'barn'; return this.G.cap[c] - this.used(c); }
  add(id, n) { const ok = Math.min(n, this.room(id)); if (ok > 0) this.G.inv[id] = this.have(id) + ok; return ok; }
  take(id, n) { this.G.inv[id] = this.have(id) - n; if (this.G.inv[id] <= 0) delete this.G.inv[id]; }
  pay(c) { if (this.state.coins < c) { this.toast('Không đủ xu'); return false; } this.state.coins -= c; return true; }
  gainXp(x) {
    const s = this.state; s.xp += x;
    while (s.xp >= s.xpNext) {
      s.xp -= s.xpNext; s.level++; s.xpNext = 30 * s.level; s.gems += 1;
      const un = [...Object.entries(CROPS).filter(([, c]) => c.lv === s.level).map(([, c]) => c.n), ...Object.values(MACH).filter((m) => m.lv === s.level).map((m) => m.n), ...Object.values(PENS).filter((p) => p.lv === s.level).map((p) => p.n)];
      this.toast(`Lên cấp ${s.level}! +1 kim cương` + (un.length ? ' · Mở khóa: ' + un.join(', ') : ''));
    }
  }
  sync() { this.emit('state'); clearTimeout(this._s); this._s = setTimeout(() => this.save(), 800); }
  save() { try { localStorage.setItem(SAVE, JSON.stringify({ state: this.state, G: this.G })); } catch { /* đầy bộ nhớ */ } }
  unlockedItems() {
    const L = this.state.level, o = Object.keys(CROPS).filter((c) => CROPS[c].lv <= L);
    for (const m of Object.values(MACH)) for (const [id, r] of Object.entries(m.r)) if (r.lv <= L) o.push(id);
    for (const p of Object.values(PENS)) if (p.lv <= L) o.push(p.out);
    return o;
  }
  fillOrders() {
    const o = this.G.orders; while (o.length < 6) o.push(this.makeOrder());
  }
  makeOrder() {
    const pool = this.unlockedItems(), n = 1 + rnd(Math.min(3, 1 + Math.floor(this.state.level / 3))), want = {};
    for (let i = 0; i < n; i++) { const id = pool[rnd(pool.length)]; want[id] = (want[id] || 0) + (isCrop(id) ? 1 + rnd(4) : 1 + rnd(2)); }
    const val = Object.entries(want).reduce((a, [id, q]) => a + ITEMS[id].p * q, 0), q = Object.values(want).reduce((a, b) => a + b, 0);
    return { want, coins: Math.round(val * 1.35) + 5, xp: Math.max(2, Math.round(q * 1.5)) };
  }
  // ---- vòng lặp ----
  update() {
    const now = this.now();
    for (const [k, ent] of this.plots) {
      const d = this.G.plots[k]; if (!d) { ent.key = 'cc/none'; continue; }
      const f = (now - d.t0) / CROPS[d.c].t, st = STAGES.filter((s) => this.assets.manifest[`cc/${d.c}_${s}`]);
      ent.key = f >= 1 ? `cc/${d.c}_ripe` : `cc/${d.c}_${st[Math.min(st.length - 1, Math.floor(f * st.length))]}`;
    }
    for (const m of Object.values(this.G.mach)) for (let g = 0; m.q.length && g < 20; g++) {
      const h = m.q[0]; h.s ??= now; if (now < h.s + h.t) break;
      m.out.push(h.id); m.q.shift(); if (m.q[0]) m.q[0].s = h.s + h.t;
    }
    if (this.view && now - (this.vt || 0) > 0.5) { this.vt = now; this.render(); }
  }
  // ---- chạm ----
  entOf(name) { return name.startsWith('pen:') ? this.world.entAt(...this.penCell(name.slice(4))) : this.world.entities.find((e) => e.key === name); }
  penCell(n) { const p = this.world.data.pens.find((x) => x.name === n); return [p.i, p.j]; }
  tap(c) {
    if (!c) { this.seed = null; this.close(); return; }
    const tag = this.world.occ[c.j][c.i];
    if (tag === 'plot') return this.tapPlot(c);
    this.seed = null; this.close();
    if (tag?.startsWith('pen:')) return this.lockedOr(PENS[tag.slice(4)], () => this.open('pen:' + tag.slice(4)));
    if (MACH[tag]) return this.lockedOr(MACH[tag], () => this.open('mach:' + tag));
    if (tag === 'buildings/order_board') this.open('orders');
    else if (tag === 'buildings/barn' || tag === 'buildings/silo') this.open('storage');
    else if (tag === 'buildings/market') this.open('shop');
    else if (tag === 'buildings/dock') this.toast('Cảng: sắp có');
  }
  lockedOr(def, fn) { if (def && this.state.level < def.lv) this.toast(`${def.n} mở khóa ở cấp ${def.lv}`); else fn(); }
  tapPlot(c) {
    const k = `${c.i},${c.j}`, d = this.G.plots[k], ent = this.plots.get(k), now = this.now();
    if (!ent) return this.toast('Khu vườn mở rộng: sắp có');
    if (d) {
      const left = d.t0 + CROPS[d.c].t - now;
      if (left > 0) return this.toast(`${CROPS[d.c].n}: còn ${fmt(left)}`);
      if (!this.add(d.c, 1)) return this.toast('Silo đầy! Nâng cấp ở mục Kho');
      delete this.G.plots[k]; this.gainXp(CROPS[d.c].xp); this.toast(`+1 ${CROPS[d.c].n} · +${CROPS[d.c].xp} XP`); return this.sync();
    }
    if (this.seed) return this.plant(k, this.seed);
    this.pending = k; this.open('seed');
  }
  plant(k, c) {
    const def = CROPS[c]; if (!this.pay(def.seed)) { this.seed = null; return; }
    this.G.plots[k] = { c, t0: this.now() }; this.sync();
  }
  // ---- giao diện ----
  dom() {
    const d = document.createElement('div'); d.id = 'gp';
    d.innerHTML = '<div class="gh"><b></b><button data-a="close">✕</button></div><div class="gb"></div>'; document.body.appendChild(d);
    this.el = d; this.title = d.querySelector('b'); this.body = d.querySelector('.gb');
    d.addEventListener('click', (e) => { const a = e.target.closest('[data-a]')?.dataset.a; if (a) this.act(a); });
  }
  close() { this.view = null; this.el.style.display = 'none'; }
  open(name) {
    if (['build', 'port', 'buycoin', 'buygem'].includes(name)) return this.toast('Tính năng này sẽ làm sau');
    this.view = name; this.el.style.display = 'flex'; this.render();
  }
  ic(id) { const a = id && this.assets.get(ITEMS[id]?.ic); return a ? `<img src="${a.img.src}">` : '<i class="ph"></i>'; }
  chip(id, n, ok = true) { return `<span class="chip ${ok ? '' : 'bad'}">${this.ic(id)}${ITEMS[id].n} ×${n}</span>`; }
  render() {
    const v = this.view, now = this.now(), L = this.state.level; if (!v) return;
    let t = '', h = '';
    if (v === 'seed') {
      t = 'Chọn hạt giống'; h = Object.entries(CROPS).map(([id, c]) => c.lv > L
        ? `<div class="row lock"><span>${this.ic(id)}${c.n}</span><small>Cấp ${c.lv}</small></div>`
        : `<div class="row"><span>${this.ic(id)}${c.n}<small>${fmt(c.t)} · bán ${c.p}</small></span><button data-a="seed:${id}">${c.seed} xu</button></div>`).join('');
    } else if (v === 'storage') {
      t = 'Kho'; h = ['silo', 'barn'].map((c) => `<div class="sec"><b>${c === 'silo' ? 'Silo (nông sản)' : 'Barn (sản phẩm)'}</b> ${this.used(c)}/${this.G.cap[c]}
        <button data-a="up:${c}">Nâng cấp +10 · ${this.G.cap[c] * 3} xu</button></div>
        <div class="chips">${Object.entries(this.G.inv).filter(([id]) => (isCrop(id) ? 'silo' : 'barn') === c).map(([id, n]) => this.chip(id, n)).join('') || '<small>Trống</small>'}</div>`).join('');
    } else if (v === 'shop') {
      t = 'Quầy ven đường — bán hàng'; const e = Object.entries(this.G.inv);
      h = e.map(([id, n]) => `<div class="row"><span>${this.ic(id)}${ITEMS[id].n} ×${n}<small>${ITEMS[id].p} xu/cái</small></span><span><button data-a="sell:${id}:1">Bán 1</button> <button data-a="sell:${id}:all">Bán hết</button></span></div>`).join('') || '<small>Kho đang trống.</small>';
    } else if (v === 'orders') {
      t = 'Đơn hàng'; h = this.G.orders.map((o, i) => {
        const ok = Object.entries(o.want).every(([id, q]) => this.have(id) >= q);
        return `<div class="sec"><div class="chips">${Object.entries(o.want).map(([id, q]) => this.chip(id, `${Math.min(this.have(id), q)}/${q}`, this.have(id) >= q)).join('')}</div>
          <div class="row"><small>Thưởng: ${o.coins} xu · ${o.xp} XP</small><span><button data-a="deliver:${i}" ${ok ? '' : 'disabled'}>Giao</button> <button data-a="skip:${i}">Bỏ</button></span></div></div>`;
      }).join('');
    } else if (v.startsWith('pen:')) {
      const id = v.slice(4), P = PENS[id], s = this.G.pens[id], left = s ? s.t0 + P.t - now : 0;
      t = P.n; h = !s ? `<div class="row"><span>Cho ăn: ${this.chip(P.feed, 1, this.have(P.feed) >= 1)}</span><button data-a="feed:${id}" ${this.have(P.feed) ? '' : 'disabled'}>Cho ăn</button></div><small>Hết thức ăn? Làm ở Máy thức ăn.</small>`
        : left > 0 ? `<div class="row"><span>Đang tạo ${ITEMS[P.out].n}…</span><b>${fmt(left)}</b></div>`
          : `<div class="row"><span>${this.chip(P.out, P.qty)}</span><button data-a="coll:${id}">Thu hoạch</button></div>`;
    } else if (v.startsWith('mach:')) {
      const k = v.slice(5), M = MACH[k], m = this.G.mach[k] ||= { q: [], out: [] };
      t = M.n; h = `<div class="sec"><b>Hàng đợi ${m.q.length}/${QUEUE}</b> ${m.q.map((q, i) => `<span class="chip">${ITEMS[q.id].n}${i === 0 && q.s ? ' · ' + fmt(q.s + q.t - now) : ''}</span>`).join('') || '<small>Trống</small>'}</div>
        ${m.out.length ? `<div class="row"><span class="chips">${m.out.map((id) => this.chip(id, 1)).join('')}</span><button data-a="out:${k}">Lấy hết</button></div>` : ''}`
        + Object.entries(M.r).map(([id, r]) => r.lv > L ? `<div class="row lock"><span>${ITEMS[id].n}</span><small>Cấp ${r.lv}</small></div>`
          : `<div class="row"><span>${ITEMS[id].n} <small>${fmt(r.t)}</small><span class="chips">${Object.entries(r.in).map(([i, q]) => this.chip(i, q, this.have(i) >= q)).join('')}</span></span>
            <button data-a="make:${k}:${id}" ${Object.entries(r.in).every(([i, q]) => this.have(i) >= q) && m.q.length < QUEUE ? '' : 'disabled'}>Làm</button></div>`).join('');
    } else if (v === 'settings') { t = 'Cài đặt'; h = '<div class="row"><span>Xóa toàn bộ tiến trình</span><button data-a="reset">Xóa</button></div>'; }
    this.title.textContent = t; this.body.innerHTML = h;
  }
  act(a) {
    const [c, x, y] = a.split(':'), G = this.G, now = this.now();
    if (c === 'close') { this.seed = null; return this.close(); }
    if (c === 'seed') { this.seed = x; const k = this.pending; this.close(); this.toast(`Đã chọn ${CROPS[x].n}: chạm các ô trống để gieo`); if (k) this.plant(k, x); return; }
    if (c === 'up') { const cost = G.cap[x] * 3; if (this.pay(cost)) { G.cap[x] += 10; this.sync(); } }
    else if (c === 'sell') { const n = y === 'all' ? this.have(x) : Math.min(1, this.have(x)); this.take(x, n); this.state.coins += n * ITEMS[x].p; this.sync(); }
    else if (c === 'deliver') {
      const o = G.orders[+x]; if (!Object.entries(o.want).every(([id, q]) => this.have(id) >= q)) return;
      for (const [id, q] of Object.entries(o.want)) this.take(id, q);
      this.state.coins += o.coins; this.gainXp(o.xp); G.orders[+x] = this.makeOrder(); this.toast(`+${o.coins} xu · +${o.xp} XP`); this.sync();
    } else if (c === 'skip') { G.orders[+x] = this.makeOrder(); this.save(); }
    else if (c === 'feed') { const P = PENS[x]; if (this.have(P.feed)) { this.take(P.feed, 1); G.pens[x] = { t0: now }; this.sync(); } }
    else if (c === 'coll') { const P = PENS[x], n = this.add(P.out, P.qty); if (!n) return this.toast('Barn đầy! Nâng cấp ở mục Kho'); delete G.pens[x]; this.gainXp(2); this.toast(`+${n} ${ITEMS[P.out].n}`); this.sync(); }
    else if (c === 'make') {
      const r = MACH[x].r[y], m = G.mach[x]; if (m.q.length >= QUEUE || !Object.entries(r.in).every(([i, q]) => this.have(i) >= q)) return;
      for (const [i, q] of Object.entries(r.in)) this.take(i, q); m.q.push({ id: y, t: r.t, s: m.q.length ? null : now }); this.sync();
    } else if (c === 'out') {
      const m = G.mach[x]; let full = false; m.out = m.out.filter((id) => { if (this.add(id, 1)) { this.gainXp(3); return false; } full = true; return true; });
      if (full) this.toast('Barn đầy! Nâng cấp ở mục Kho'); this.sync();
    } else if (c === 'reset') { localStorage.removeItem(SAVE); location.reload(); }
    this.render();
  }
  // ---- huy hiệu "sẵn sàng" trên công trình ----
  makeBadges() {
    const defs = [...Object.keys(MACH).map((k) => ({ k: 'mach:' + k, e: this.entOf(k), get: () => { const m = this.G.mach[k]; return m?.out.length && '✔'; } })),
      ...Object.keys(PENS).map((id) => ({ k: 'pen:' + id, e: this.entOf('pen:' + id), get: () => { const s = this.G.pens[id], P = PENS[id];
        if (this.state.level < P.lv) return ''; if (!s) return this.have(P.feed) ? '🍽' : '!'; return this.now() >= s.t0 + P.t && '✔'; } }))].filter((d) => d.e);
    this.badges = defs.map((d) => { const el = document.createElement('div'); el.className = 'badge'; document.body.appendChild(el); return { ...d, el }; });
  }
  placeBadges(cam, vw, vh) {
    for (const b of this.badges) {
      const v = b.get(), e = b.e; if (!v) { b.el.style.display = 'none'; continue; }
      const p = toScreen(e.i + e.fx / 2, e.j + e.fy / 2);
      Object.assign(b.el.style, { display: 'flex', left: (p.x - cam.x) * cam.zoom + vw / 2 + 'px', top: (p.y - cam.y) * cam.zoom + vh / 2 - (60 + (e.fx + e.fy) * 12) * cam.zoom + 'px' }); b.el.textContent = v;
    }
  }
}
