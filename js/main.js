console.log('Farmers – map kiểu Hay Day đã nạp');
import { Assets } from './assets.js?v=5';
import { Camera } from './camera.js?v=5';
import { Renderer } from './render.js?v=5';
import { World } from './world.js?v=5';
import { bindInput } from './input.js?v=5';
import { FARM } from '../data/farm.js?v=5';
import { state, events, emit } from './state.js?v=5';
import { toScreen } from './iso.js?v=5';
import { Game } from './gameplay.js?v=5';

const $ = (id) => document.getElementById(id);
const assets = new Assets();
try { await assets.init(); } catch (err) {
  document.querySelector('#loading .ld').textContent = 'Không tải được assets/manifest.json — hãy chạy qua http (python3 -m http.server), không mở file://';
  throw err;
}
const world = new World(FARM);
const cam = new Camera(world.land);
const canvas = $('game'), renderer = new Renderer(canvas, assets);
const ui = { hover: null, selected: null };

await assets.load([...world.neededKeys(), ...Game.keys(), 'ui/crate'], (p) => { $('loadbar').style.width = (p * 100).toFixed(0) + '%'; });
$('loading').remove();

const icon = (id, key) => { const a = assets.get(key); if (a) $(id).src = a.img.src; };
['coin', 'diamond', 'xp'].forEach((n) => icon('i-' + n, 'ui/' + n));
document.querySelectorAll('[data-btn]').forEach((b) => {
  const img = document.getElementById('b-' + b.dataset.btn);
  if (img) icon('b-' + b.dataset.btn, b.dataset.icon.includes('/') ? b.dataset.icon : 'ui/' + b.dataset.icon);
});
const refreshHud = () => {
  $('v-coin').textContent = state.coins;
  $('v-gem').textContent = state.gems;
  $('v-lv').textContent = state.level;
  $('v-xp').textContent = state.xp + '/' + state.xpNext;
  $('xpfill').style.width = (state.xp / state.xpNext * 100) + '%';
};
const toast = (msg) => {
  const t = $('toast'); t.textContent = msg; t.classList.add('on');
  clearTimeout(toast.h); toast.h = setTimeout(() => t.classList.remove('on'), 2200);
};
const gp = new Game({ world, assets, state, emit, toast });
refreshHud(); events.addEventListener('state', refreshHud);

document.querySelectorAll('[data-btn]').forEach((b) => b.addEventListener('click', () => {
  emit('ui:' + b.dataset.btn); gp.seed = null; gp.open(b.dataset.btn);
}));

// Camera bắt đầu ở giữa nông trại, thấy nhà chính, nhà máy và ruộng cùng lúc (tương tự màn hình đầu của Hay Day).
const start = toScreen(19.5, 15);
cam.x = start.x; cam.y = start.y;
cam.setZoom(1);
cam.clamp();
if (world.warnings.length) console.warn('[layout] ' + world.warnings.length + ' cảnh báo bố cục:\n' + world.warnings.join('\n'));

const describe = (c) => {
  if (!c) return '';
  const ent = world.occ[c.j][c.i], ter = world.terrain[c.j][c.i];
  return `Ô (${c.i}, ${c.j}) · ${ter}${ent ? ' · ' + ent : ''}`;
};
const NAMES = {
  tractor: 'Máy kéo', aquaculture_filter: 'Bộ lọc ao', seed_planter: 'Máy gieo hạt', honey_extractor: 'Máy ép mật', forklift: 'Xe nâng', grain_mill: 'Máy xay ngũ cốc', plow: 'Máy cày', water_pump: 'Máy bơm nước',
  farmhouse: 'Nhà chính', barn: 'Kho chứa', silo: 'Silo', market: 'Quầy ven đường', order_board: 'Bảng đơn hàng', dock: 'Bến tàu',
  beehive: 'Tổ ong', bakery: 'Lò bánh', feed_mill: 'Máy thức ăn', dairy: 'Nhà máy sữa', sugar_mill: 'Máy đường', fish_pond: 'Ao nuôi'
};
const nameOf = (tag) => !tag ? null : tag === 'plot' ? 'Ô ruộng' : tag === 'decor' ? null : tag.startsWith('pen:') ? (tag === 'pen:cow' ? 'Chuồng bò' : 'Chuồng gà') : NAMES[tag.split('/')[1]];
const bubble = $('bubble');
const placeBubble = () => {
  const c = ui.selected, nm = c && nameOf(world.occ[c.j][c.i]); if (!nm) return bubble.classList.remove('on');
  const p = toScreen(c.i + 0.5, c.j + 0.5), x = (p.x - cam.x) * cam.zoom + renderer.vw / 2, y = (p.y - cam.y) * cam.zoom + renderer.vh / 2 - 30 * cam.zoom;
  bubble.textContent = nm; bubble.style.left = x + 'px'; bubble.style.top = y + 'px'; bubble.classList.add('on');
};

bindInput(canvas, cam, renderer, ui, world, (c) => {
  ui.selected = c; $('info').textContent = describe(c); emit('tile:tap', c); gp.tap(c);
  const e = c && world.entAt(c.i, c.j); if (e && e.poke) e.poke(performance.now() / 1000);
});

let last = performance.now();
function frame(now) {
  const dt = Math.min(0.1, (now - last) / 1000); last = now; const t = now / 1000;
  cam.vw = renderer.vw; cam.vh = renderer.vh; cam.clamp(); world.update(dt, t); gp.update(); renderer.draw(world, cam, t, ui); placeBubble(); gp.placeBadges(cam, renderer.vw, renderer.vh);
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
window.game = { gp, assets, world, cam, renderer, state, emit, events };
