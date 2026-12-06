/**
 * Farmers Foundation 1.0 — Main Entry
 */
import { GameEngine } from './core/engine.js';
import { WorldManager } from './core/world.js';
import { Camera } from './core/camera.js';
import { AssetManager } from './core/assets.js';
import { AnimationManager } from './core/animation.js';
import { Renderer } from './core/renderer.js';
import { InputManager } from './core/input.js';
import { UIManager } from './ui.js';

function initMobileLandscape(onResize) {
  const check = () => {
    const portrait = window.innerHeight > window.innerWidth;
    const touch = ('ontouchstart' in window) || navigator.maxTouchPoints > 0;
    const show = portrait && (touch || window.innerWidth < 768);
    document.body.classList.toggle('is-mobile-portrait', show);
    if (!show) setTimeout(onResize, 100);
  };
  document.getElementById('btn-lock-landscape')?.addEventListener('click', async () => {
    try {
      if (!document.fullscreenElement && document.documentElement.requestFullscreen) await document.documentElement.requestFullscreen();
      if (screen.orientation?.lock) await screen.orientation.lock('landscape');
      check();
    } catch {}
  });
  window.addEventListener('resize', () => { check(); onResize(); });
  window.addEventListener('orientationchange', () => setTimeout(() => { check(); onResize(); }, 140));
  check();
}

async function boot() {
  const engine = new GameEngine();
  engine.init();

  const assets = new AssetManager();
  const bar = document.getElementById('splash-fill');
  await assets.loadAll((done, total) => {
    if (bar) bar.style.width = `${Math.round((done / Math.max(1, total)) * 100)}%`;
  });

  const canvas = document.getElementById('farm-canvas');
  const world = new WorldManager();
  const camera = new Camera({ minX: -980, maxX: 980, minY: 110, maxY: 1020 });
  const anim = new AnimationManager(engine);
  const renderer = new Renderer(canvas, engine, world, camera, assets, anim);
  renderer.resize();

  const ui = new UIManager(engine, assets, anim);

  new InputManager(canvas, camera, renderer, {
    canSweep: (hit) => ui.canSweep(hit),
    onSweep: (hit) => ui.handleSweep(hit),
    onTap: (hit) => ui.handleTap(hit),
  });

  engine.onChange((state, ev) => {
    ui.renderHUD();
    if (!ev) return;
    if (ev.type === 'toast') ui.showToast(ev.text, ev.kind);
    else if (ev.type === 'level_up') ui.showLevelUp(ev);
    else if (ev.type === 'harvested') {
      anim.spawnFloat(ev.plot.gx, ev.plot.gy, `+${ev.qty} ${ev.crop.name}`, ev.crop.icon, '#fef08a');
      anim.spawnFloat(ev.plot.gx, ev.plot.gy - 0.5, `+${ev.crop.xp} XP`, 'icon_star', '#60a5fa');
    } else if (ev.type === 'animal_collected') {
      anim.spawnFloat(ev.pen.gx, ev.pen.gy, `+${ev.count} ${ev.meta.productName}`, ev.meta.productIcon, '#fef08a');
    } else if (ev.type === 'tick') ui.refreshLive();
  });

  initMobileLandscape(() => renderer.resize());

  // 1 Hz logic tick + 60 FPS render loop
  setInterval(() => { engine.tick(Date.now()); ui.refreshLive(); }, 1000);

  let lastTs = performance.now();
  function loop(ts) {
    const dt = Math.min(0.05, (ts - lastTs) / 1000);
    lastTs = ts;
    camera.update(dt);
    anim.update(dt, Date.now());
    renderer.render(Date.now());
    requestAnimationFrame(loop);
  }
  requestAnimationFrame(loop);

  document.addEventListener('visibilitychange', () => {
    if (document.hidden) engine.save();
    else engine.tick(Date.now());
  });
  window.addEventListener('pagehide', () => engine.save());

  const splash = document.getElementById('loading-splash');
  if (splash) { splash.classList.add('hide'); setTimeout(() => splash.remove(), 380); }

  if ('serviceWorker' in navigator && /^https?:$/.test(location.protocol)) {
    navigator.serviceWorker.register('./service-worker.js', { scope: './' }).catch(() => {});
  }
}

boot();
