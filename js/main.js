/**
 * Farmers 3.0 — World Engine Entry Point
 */
import { GameEngine } from './core/engine.js';
import { Camera } from './core/camera.js';
import { InputManager } from './core/input.js';
import { SoundManager } from './core/sound.js';
import { AssetLoader } from './renderer/asset-loader.js';
import { AnimationManager } from './animation/animation.js';
import { Renderer } from './renderer/renderer.js';
import { UIManager } from './ui/ui.js';

async function boot() {
  const engine = new GameEngine();
  const camera = new Camera();
  const sound = new SoundManager();
  const assets = new AssetLoader();
  const anim = new AnimationManager();
  const canvas = document.getElementById('farm-canvas');
  const renderer = new Renderer(canvas, engine, engine.world, camera, assets, anim);
  const ui = new UIManager(engine, renderer, anim, sound, camera);

  const splashFill = document.getElementById('splash-fill');
  await assets.loadAll((p) => {
    if (splashFill) splashFill.style.width = `${Math.round(p * 100)}%`;
  });

  renderer.resize();
  window.addEventListener('resize', () => renderer.resize());

  new InputManager(canvas, camera, renderer, {
    isBubbleDragActive: () => !!ui.liveDrag,
    isSwipeToolActive: () => ui.isSwipeToolActive(),
    onHoverGrid: (g) => ui.onHoverGrid(g),
    onSwipeAt: (sx, sy) => ui.onSwipeAt(sx, sy),
    onTap: (sx, sy, gx, gy) => ui.onTap(sx, sy, gx, gy)
  });

  window.__FARMERS__ = { engine, camera, renderer, ui, assets, sound };
  window.addEventListener('pagehide', () => engine.saveNow());
  document.addEventListener('visibilitychange', () => { if (document.hidden) engine.saveNow(); });

  const splash = document.getElementById('loading-splash');
  if (splash) {
    splash.classList.add('hidden');
    setTimeout(() => splash.remove(), 350);
  }

  let last = performance.now();
  function frame(nowMs) {
    const dt = Math.min(0.1, (nowMs - last) / 1000);
    last = nowMs;
    const wallNow = Date.now();
    camera.update(dt);
    engine.tick(dt, wallNow);
    anim.update(dt);
    renderer.render();
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
}

boot().catch((err) => {
  console.error('Farmers 3.0 boot error:', err);
  const sp = document.getElementById('loading-splash');
  if (sp) {
    const p = document.createElement('p');
    p.style.cssText = 'color:#fff;background:rgba(160,20,20,0.88);padding:10px 16px;border-radius:12px;max-width:90vw;font-size:13px;';
    p.textContent = 'Lỗi tải game: ' + (err?.message || err) + ' — Bấm Ctrl+Shift+R để tải lại sạch cache.';
    sp.appendChild(p);
  }
});
