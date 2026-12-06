/**
 * Farmers 2.5D — Main Bootstrap
 */
import { FarmGameEngine } from './engine/game-state.js';
import { FarmScene3D } from './engine/scene3d.js';
import { FarmUI } from './engine/ui.js';
import { initPWAMobile } from './engine/pwa-mobile.js';

const engine = new FarmGameEngine();
engine.init();

const canvas = document.getElementById('farm-canvas');
const badgeLayer = document.getElementById('world-badges');

let ui = null;
const scene3d = new FarmScene3D(canvas, badgeLayer, engine, {
  onInteract: (hit, sx, sy) => ui?.handleWorldInteract(hit, sx, sy),
  onPlaceConfirm: (spec, gx, gz) => ui?.handlePlaceConfirm(spec, gx, gz),
  isSwipeToolActive: () => ui?.isSwipeToolActive(),
  onPlotSwipe: (plotId) => ui?.handlePlotSwipe(plotId),
});

ui = new FarmUI(engine, scene3d);

engine.onChange((state, ev) => {
  ui.renderHUD();
  if (!ev) return;
  if (ev.type === 'toast') ui.showToast(ev.text, ev.kind);
  else if (ev.type === 'level_up') ui.showLevelUp(ev);
  else if (ev.type === 'reload_scene') scene3d.syncAllEntities();
  else if (ev.type === 'truck_depart') scene3d.triggerTruckDeparture();
  else if (ev.type === 'boat_depart') scene3d.triggerBoatDeparture();
  else if (ev.type === 'boat_arrive') scene3d.triggerBoatArrival();
  else if (ev.type === 'mystery_updated') scene3d.updateMysteryBoxVisual();
  else if (ev.type === 'tick_update') ui.refreshLiveViews();
});

initPWAMobile(() => scene3d.resize());

setInterval(() => {
  engine.tick(Date.now());
  ui.refreshLiveViews();
}, 1000);

function animate() {
  requestAnimationFrame(animate);
  scene3d.renderFrame();
}
animate();

document.addEventListener('visibilitychange', () => {
  if (document.hidden) engine.save();
  else engine.tick(Date.now());
});
window.addEventListener('pagehide', () => engine.save());

requestAnimationFrame(() => {
  const splash = document.getElementById('loading-splash');
  if (splash) {
    splash.classList.add('hide');
    setTimeout(() => splash.remove(), 420);
  }
});
