/**
 * Farmers 2.5D — Clean 4-Corner HUD + Left Slide-Out Shop Drawer + On-Map Contextual Popups
 * Matches the smooth direct-on-map Hay Day UX flow while keeping every single button 100% functional.
 */
import {
  CROPS, FRUIT_TREES, BUSHES, ANIMALS, MACHINES, RECIPES, DECORATIONS,
  LAND_ZONES, LOGIN_REWARDS, ACHIEVEMENTS, PETS_CATALOG, ALL_ITEMS,
  CROP_BY_ID, ANIMAL_BY_ID, MACHINE_BY_ID, TREE_BY_ID, BUSH_BY_ID, RECIPE_BY_ID,
} from '../data/catalog.js';
import { xpRequiredForLevel } from './game-state.js';
import { setSoundEnabled, isSoundEnabled, SFX } from './audio.js';
import { CloudAdapter } from './cloud-adapter.js';

function esc(s) {
  return String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

export class FarmUI {
  constructor(engine, scene3d) {
    this.engine = engine;
    this.scene3d = scene3d;
    this.activeModal = null;
    this.activeCtx = null; // { kind, uid, screenX, screenY }
    this.shopTab = 'animals';
    this.selectedTruckOrderId = null;

    this.elModalBg = document.getElementById('modal-backdrop');
    this.elModalTitle = document.getElementById('modal-title');
    this.elModalBody = document.getElementById('modal-body');
    this.elCtx = document.getElementById('ctx-popover');
    this.elShopDrawer = document.getElementById('shop-drawer');
    this.elMenuPop = document.getElementById('menu-popover');
    this.elToasts = document.getElementById('toast-stack');

    this.bindStaticButtons();
    this.renderHUD();
  }

  isSwipeToolActive() {
    return !!(this.activeCtx && this.activeCtx.kind === 'plot' && this.activeCtx.swipeMode);
  }

  handlePlotSwipe(plotId) {
    if (!this.activeCtx || !this.activeCtx.swipeMode) return;
    const plot = this.engine.state.plots.find((p) => p.id === plotId);
    if (!plot) return;
    if (this.activeCtx.swipeMode === 'harvest') {
      const crop = CROP_BY_ID[plot.cropId];
      if (this.engine.harvestPlot(plotId) && crop) {
        this.scene3d.spawnFloatingText(plot.gx, 1.4, plot.gz, `+2 ${crop.name}`, '#fef08a');
        this.scene3d.spawnFloatingText(plot.gx, 1.8, plot.gz, `+${crop.xp} XP`, '#60a5fa');
      }
    } else if (this.activeCtx.swipeMode.startsWith('plant:')) {
      const cid = this.activeCtx.swipeMode.slice(6);
      if (this.engine.plantPlot(plotId, cid)) {
        this.scene3d.spawnFloatingText(plot.gx, 1.2, plot.gz, '🌱', '#86efac');
      }
    }
    this.renderCtxPopover();
  }

  bindStaticButtons() {
    document.getElementById('modal-close')?.addEventListener('click', () => this.closeModal());
    this.elModalBg?.addEventListener('click', (e) => { if (e.target === this.elModalBg) this.closeModal(); });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        this.closeModal();
        this.closeCtx();
        this.closeShopDrawer();
        this.scene3d.cancelPlacement();
        document.getElementById('place-banner')?.classList.remove('visible');
      }
    });

    // Top-left menu popover (Edit mode, Scenic mode, Settings)
    document.getElementById('btn-menu')?.addEventListener('click', (e) => {
      e.stopPropagation();
      SFX.tap();
      this.elMenuPop?.classList.toggle('open');
    });
    document.getElementById('m-edit')?.addEventListener('click', () => {
      this.elMenuPop?.classList.remove('open');
      this.engine.state.editMode = !this.engine.state.editMode;
      document.body.classList.toggle('edit-mode', this.engine.state.editMode);
      this.closeCtx();
      this.showToast(this.engine.state.editMode ? 'Chế độ chỉnh sửa: Kéo để di chuyển, chạm nhanh để xoay.' : 'Đã lưu bố cục!', 'info');
    });
    document.getElementById('btn-edit-done')?.addEventListener('click', () => {
      this.engine.state.editMode = false;
      document.body.classList.remove('edit-mode');
      this.showToast('Đã lưu bố cục nông trại!', 'good');
    });
    document.getElementById('m-scenic')?.addEventListener('click', () => {
      this.elMenuPop?.classList.remove('open');
      document.body.classList.add('scenic-mode');
      this.closeCtx();
      this.closeShopDrawer();
    });
    document.getElementById('btn-exit-scenic')?.addEventListener('click', () => {
      document.body.classList.remove('scenic-mode');
    });
    document.getElementById('m-settings')?.addEventListener('click', () => {
      this.elMenuPop?.classList.remove('open');
      this.openModal('settings');
    });

    // Top-left Activities & Achievements
    document.getElementById('btn-activities')?.addEventListener('click', () => this.openModal('activities', null, 'quests'));
    document.getElementById('btn-level-star')?.addEventListener('click', () => this.openModal('activities', null, 'ach'));

    // Top-right Storage pills
    document.getElementById('pill-silo')?.addEventListener('click', () => this.openModal('storage', null, 'silo'));
    document.getElementById('pill-barn')?.addEventListener('click', () => this.openModal('storage', null, 'barn'));

    // Bottom-left Golden Shop Drawer
    document.getElementById('btn-open-shop-drawer')?.addEventListener('click', () => {
      SFX.tap();
      this.closeCtx();
      this.elShopDrawer?.classList.toggle('open');
      if (this.elShopDrawer?.classList.contains('open')) this.renderShopDrawer(this.shopTab);
    });
    document.getElementById('btn-close-drawer')?.addEventListener('click', () => this.closeShopDrawer());

    // Bottom-right Orders & Roadside Shop
    document.getElementById('btn-open-orders')?.addEventListener('click', () => this.openModal('orders', null, 'truck'));
    document.getElementById('btn-open-market')?.addEventListener('click', () => this.openModal('orders', null, 'shop'));

    // Cancel placement button
    document.getElementById('btn-cancel-place')?.addEventListener('click', () => {
      this.scene3d.cancelPlacement();
      document.getElementById('place-banner')?.classList.remove('visible');
    });
  }

  closeShopDrawer() {
    this.elShopDrawer?.classList.remove('open');
  }

  closeCtx() {
    this.activeCtx = null;
    this.elCtx?.classList.remove('open');
  }

  // ==================== DIRECT ON-MAP INTERACTION ====================
  handleWorldInteract(hit, sx, sy) {
    this.elMenuPop?.classList.remove('open');
    if (!hit) {
      this.closeCtx();
      return;
    }
    SFX.tap();
    this.closeShopDrawer();

    if (hit.interactType === 'plot') {
      const plot = this.engine.state.plots.find((p) => p.id === hit.uid);
      if (!plot) return;
      const prog = this.engine.getCropProgress(plot);
      // Instant harvest if already in harvest swipe mode or show contextual sickle/seed popover
      this.activeCtx = {
        kind: 'plot',
        uid: hit.uid,
        x: sx,
        y: sy,
        swipeMode: plot.cropId && prog.ready ? 'harvest' : null,
      };
      this.renderCtxPopover();
      return;
    }
    if (hit.interactType === 'machine') {
      const m = this.engine.state.machines.find((x) => x.uid === hit.uid);
      if (m && m.built === false && Date.now() >= (m.buildFinishAt || 0)) {
        this.engine.unwrapMachine(m.uid);
        this.scene3d.spawnFloatingText(m.gx, 2.2, m.gz, '🎉 +15 XP', '#60a5fa');
        return;
      }
      this.activeCtx = { kind: 'machine', uid: hit.uid, x: sx, y: sy };
      this.renderCtxPopover();
      return;
    }
    if (hit.interactType === 'pen') {
      this.activeCtx = { kind: 'pen', uid: hit.uid, x: sx, y: sy };
      this.renderCtxPopover();
      return;
    }
    if (hit.interactType === 'orchard') {
      this.activeCtx = { kind: 'orchard', uid: hit.uid, x: sx, y: sy };
      this.renderCtxPopover();
      return;
    }

    this.closeCtx();
    if (hit.interactType === 'truck_board') this.openModal('orders', null, 'truck');
    else if (hit.interactType === 'boat_dock') this.openModal('orders', null, 'boat');
    else if (hit.interactType === 'roadside_shop') this.openModal('orders', null, 'shop');
    else if (hit.interactType === 'storage_silo') this.openModal('storage', null, 'silo');
    else if (hit.interactType === 'storage_barn') this.openModal('storage', null, 'barn');
    else if (hit.interactType === 'fishing_pond') this.openModal('activities', null, 'fishing');
    else if (hit.interactType === 'achievements') this.openModal('activities', null, 'ach');
    else if (hit.interactType === 'mystery_box') this.engine.openMysteryBox();
  }

  handlePlaceConfirm(spec, gx, gz) {
    document.getElementById('place-banner')?.classList.remove('visible');
    if (spec.kind === 'plot') this.engine.buyNewPlot(gx, gz);
    else if (spec.kind === 'pen') this.engine.buyPen(spec.id, gx, gz);
    else if (spec.kind === 'machine') this.engine.buyMachine(spec.id, gx, gz);
    else if (spec.kind === 'tree' || spec.kind === 'bush') this.engine.buyOrchard(spec.kind, spec.id, gx, gz);
    else if (spec.kind === 'decor') this.engine.buyDecoration(spec.id, gx, gz);
  }

  // ==================== ON-MAP CONTEXTUAL POPOVER (HAY DAY STYLE!) ====================
  renderCtxPopover() {
    if (!this.activeCtx || !this.elCtx) return;
    const { kind, uid } = this.activeCtx;
    const st = this.engine.state;
    const now = Date.now();
    let html = '';

    if (kind === 'plot') {
      const plot = st.plots.find((p) => p.id === uid);
      if (!plot) return this.closeCtx();
      if (!plot.cropId) {
        const unlocked = CROPS.filter((c) => c.unlockLevel <= st.level);
        html = `
          <div class="ctx-head"><strong>🌱 Gieo hạt (chọn rồi chạm/vuốt qua các ô đất)</strong><button class="ctx-x" id="ctx-close">✕</button></div>
          <div class="ctx-scroll">
            ${unlocked.map((c) => {
              const qty = st.inv[c.id] || 0;
              const active = this.activeCtx.swipeMode === `plant:${c.id}`;
              return `<button class="ctx-chip ${active ? 'active' : ''}" data-pickseed="${c.id}">
                <span class="dot" style="background:${c.color}"></span>
                <span>${esc(c.name)}</span>
                <span class="q">${qty}</span>
              </button>`;
            }).join('')}
          </div>
        `;
      } else {
        const crop = CROP_BY_ID[plot.cropId];
        const prog = this.engine.getCropProgress(plot, now);
        if (prog.ready) {
          html = `
            <div class="ctx-head"><strong>🌾 ${esc(crop.name)} đã chín!</strong><button class="ctx-x" id="ctx-close">✕</button></div>
            <div class="ctx-row">
              <button class="hd-btn green" id="ctx-harvest-one">🔪 Thu hoạch (+2)</button>
              <span class="ctx-hint">Hoặc vuốt qua các ô chín để gặt hàng loạt</span>
            </div>
          `;
        } else {
          html = `
            <div class="ctx-head"><strong>🌱 ${esc(crop.name)}</strong><button class="ctx-x" id="ctx-close">✕</button></div>
            <div class="ctx-row">
              <div class="hd-prog"><div class="hd-prog-fill" style="width:${Math.round(prog.pct * 100)}%"></div><span>${prog.remainSec}s</span></div>
              <button class="hd-btn gold sm" id="ctx-speed-plot">⚡ 1 💎</button>
            </div>
          `;
        }
      }
    } else if (kind === 'machine') {
      const m = st.machines.find((x) => x.uid === uid);
      if (!m) return this.closeCtx();
      const meta = MACHINE_BY_ID[m.machineId];
      if (m.built === false) {
        const rem = Math.max(0, Math.ceil(((m.buildFinishAt || 0) - now) / 1000));
        html = `
          <div class="ctx-head"><strong>🔨 Đang xây ${esc(meta.name)}</strong><button class="ctx-x" id="ctx-close">✕</button></div>
          <div class="ctx-row">
            ${rem > 0
              ? `<div class="hd-prog"><div class="hd-prog-fill" style="width:${Math.max(5, 100 - rem * 4)}%"></div><span>${rem}s</span></div>
                 <button class="hd-btn gold sm" id="ctx-speed-build">⚡ 1 💎</button>`
              : `<button class="hd-btn green" id="ctx-unwrap">🎁 Mở hộp hoàn thành!</button>`}
          </div>
        `;
      } else {
        const recipes = RECIPES.filter((r) => r.machineId === m.machineId && r.unlockLevel <= st.level);
        const queueSlots = [];
        for (let i = 0; i < m.slots; i++) {
          const q = m.queue[i];
          if (q) {
            const rem = Math.max(0, Math.ceil((q.finishAt - now) / 1000));
            queueSlots.push(`<div class="q-slot busy" title="${esc(RECIPE_BY_ID[q.recipeId]?.name)}">${i === 0 ? `${rem}s` : '⏳'}</div>`);
          } else {
            queueSlots.push('<div class="q-slot">Trống</div>');
          }
        }
        html = `
          <div class="ctx-head">
            <strong>🏭 ${esc(meta.name)}</strong>
            <div class="ctx-head-acts">
              ${m.ready.length ? `<button class="hd-btn green sm" id="ctx-m-collect">Thu x${m.ready.length}</button>` : ''}
              ${m.queue.length ? `<button class="hd-btn gold sm" id="ctx-m-speed">⚡ 1 💎</button>` : ''}
              ${m.slots < meta.maxSlots ? `<button class="hd-btn sm" id="ctx-m-slot">+Ô (${meta.slotUpgradeDiamonds}💎)</button>` : ''}
              <button class="ctx-x" id="ctx-close">✕</button>
            </div>
          </div>
          <div class="q-row">${queueSlots.join('')}</div>
          <div class="ctx-scroll">
            ${recipes.map((r) => {
              const ing = Object.entries(r.ingredients).map(([id, n]) => `${ALL_ITEMS[id]?.name}:${st.inv[id] || 0}/${n}`).join(', ');
              return `<button class="ctx-chip" data-mcraft="${r.id}" title="${esc(ing)}">
                <span>${esc(r.name)}</span><span class="q">${r.timeSec}s</span>
              </button>`;
            }).join('')}
          </div>
        `;
      }
    } else if (kind === 'pen') {
      const pen = st.pens.find((p) => p.uid === uid);
      if (!pen) return this.closeCtx();
      const meta = ANIMAL_BY_ID[pen.animalId];
      const feedHave = st.inv[meta.feedId] || 0;
      const hungry = pen.animals.filter((a) => a.status === 'hungry').length;
      const ready = pen.animals.filter((a) => a.status === 'ready').length;
      const working = pen.animals.filter((a) => a.status === 'eating' || a.status === 'producing').length;
      html = `
        <div class="ctx-head"><strong>🐾 ${esc(meta.name)} (${pen.animals.length}/4)</strong><button class="ctx-x" id="ctx-close">✕</button></div>
        <div class="ctx-row">
          ${ready > 0 ? `<button class="hd-btn green sm" id="ctx-p-harv">🧺 Thu ${esc(meta.productName)} (${ready})</button>` : ''}
          ${hungry > 0 ? `<button class="hd-btn gold sm" id="ctx-p-feed">🌾 Cho ăn (${feedHave} túi)</button>` : ''}
          ${working > 0 ? `<button class="hd-btn sm" id="ctx-p-speed">⚡ 1 💎</button>` : ''}
          ${pen.animals.length < 4 ? `<button class="hd-btn sm" id="ctx-p-buy">+ Mua (${meta.animalCost}🪙)</button>` : ''}
        </div>
      `;
    } else if (kind === 'orchard') {
      const orch = st.orchards.find((o) => o.uid === uid);
      if (!orch) return this.closeCtx();
      const meta = orch.kind === 'tree' ? TREE_BY_ID[orch.speciesId] : BUSH_BY_ID[orch.speciesId];
      const prog = this.engine.getOrchardProgress(orch, now);
      html = `
        <div class="ctx-head"><strong>🌳 ${esc(meta.name)} (${orch.harvestsDone}/${meta.maxHarvests})</strong><button class="ctx-x" id="ctx-close">✕</button></div>
        <div class="ctx-row">
          ${!orch.withered && prog.ready ? `<button class="hd-btn green sm" id="ctx-o-harv">🍎 Thu +2 ${esc(meta.productName)}</button>` : ''}
          ${!orch.withered && !prog.ready ? `<span class="ctx-hint">⏳ Còn ${prog.remainSec}s nữa có quả</span>` : ''}
          ${orch.withered && !orch.revived ? '<button class="hd-btn green sm" id="ctx-o-rev">💚 Hồi sinh</button>' : ''}
          ${orch.withered ? `<button class="hd-btn red sm" id="ctx-o-chop">🪓 Chặt (${ALL_ITEMS[meta.chopTool].name})</button>` : ''}
        </div>
      `;
    }

    this.elCtx.innerHTML = html;
    this.elCtx.classList.add('open');

    // Bind popover actions
    document.getElementById('ctx-close')?.addEventListener('click', () => this.closeCtx());
    this.elCtx.querySelectorAll('[data-pickseed]').forEach((b) => {
      b.addEventListener('click', () => {
        const cid = b.dataset.pickseed;
        this.activeCtx.swipeMode = `plant:${cid}`;
        const plot = st.plots.find((p) => p.id === uid);
        if (plot && !plot.cropId && this.engine.plantPlot(uid, cid)) {
          this.scene3d.spawnFloatingText(plot.gx, 1.2, plot.gz, '🌱', '#86efac');
        }
        this.renderCtxPopover();
      });
    });
    document.getElementById('ctx-harvest-one')?.addEventListener('click', () => {
      const plot = st.plots.find((p) => p.id === uid);
      const crop = plot && CROP_BY_ID[plot.cropId];
      if (this.engine.harvestPlot(uid) && crop) {
        this.scene3d.spawnFloatingText(plot.gx, 1.4, plot.gz, `+2 ${crop.name}`, '#fef08a');
        this.scene3d.spawnFloatingText(plot.gx, 1.8, plot.gz, `+${crop.xp} XP`, '#60a5fa');
      }
      this.renderCtxPopover();
    });
    document.getElementById('ctx-speed-plot')?.addEventListener('click', () => { this.engine.speedUpWithDiamond('plot', uid); this.renderCtxPopover(); });
    document.getElementById('ctx-speed-build')?.addEventListener('click', () => { this.engine.speedUpWithDiamond('machine_build', uid); this.closeCtx(); });
    document.getElementById('ctx-unwrap')?.addEventListener('click', () => { this.engine.unwrapMachine(uid); this.closeCtx(); });
    document.getElementById('ctx-m-collect')?.addEventListener('click', () => { this.engine.collectMachine(uid); this.renderCtxPopover(); });
    document.getElementById('ctx-m-speed')?.addEventListener('click', () => { this.engine.speedUpWithDiamond('machine_queue', uid); this.renderCtxPopover(); });
    document.getElementById('ctx-m-slot')?.addEventListener('click', () => { this.engine.upgradeMachineSlot(uid); this.renderCtxPopover(); });
    this.elCtx.querySelectorAll('[data-mcraft]').forEach((b) => {
      b.addEventListener('click', () => { this.engine.startProduction(uid, b.dataset.mcraft); this.renderCtxPopover(); });
    });
    document.getElementById('ctx-p-harv')?.addEventListener('click', () => { this.engine.harvestPen(uid); this.renderCtxPopover(); });
    document.getElementById('ctx-p-feed')?.addEventListener('click', () => { this.engine.feedAnimal(uid); this.renderCtxPopover(); });
    document.getElementById('ctx-p-speed')?.addEventListener('click', () => { this.engine.speedUpWithDiamond('pen', uid); this.renderCtxPopover(); });
    document.getElementById('ctx-p-buy')?.addEventListener('click', () => { this.engine.buyAnimal(uid); this.renderCtxPopover(); });
    document.getElementById('ctx-o-harv')?.addEventListener('click', () => { this.engine.harvestOrchard(uid); this.renderCtxPopover(); });
    document.getElementById('ctx-o-rev')?.addEventListener('click', () => { this.engine.reviveOrchard(uid); this.renderCtxPopover(); });
    document.getElementById('ctx-o-chop')?.addEventListener('click', () => { if (this.engine.chopOrchard(uid)) this.closeCtx(); });
  }

  // ==================== LEFT SLIDE-OUT GOLDEN SHOP DRAWER (EXACT HAY DAY FEEL!) ====================
  renderShopDrawer(tab) {
    this.shopTab = tab;
    const st = this.engine.state;
    const titleMap = {
      animals: 'Chuồng & Vật Nuôi',
      machines: 'Công Trình Sản Xuất',
      trees: 'Cây Ăn Quả & Bụi',
      decors: 'Đồ Trang Trí 3D',
      land: 'Ô Đất & Mở Rộng',
    };
    document.getElementById('drawer-title').textContent = titleMap[tab] || 'Cửa Hàng';
    this.elShopDrawer.querySelectorAll('.drawer-tab').forEach((b) => {
      b.classList.toggle('active', b.dataset.dtab === tab);
      b.onclick = () => this.renderShopDrawer(b.dataset.dtab);
    });

    const listEl = document.getElementById('drawer-list');
    let itemsHtml = '';
    if (tab === 'land') {
      const plotCost = 35 + st.plots.length * 10;
      itemsHtml += `<button class="shop-card" data-place="plot:plot">
        <div class="sc-ico">🟫</div><div class="sc-name">Ô Đất Mới</div><div class="sc-price">🪙 ${plotCost}</div>
      </button>`;
      for (const z of LAND_ZONES) {
        const owned = st.unlockedZones.includes(z.id);
        itemsHtml += `<button class="shop-card ${owned ? 'owned' : ''}" data-zone="${z.id}" ${owned ? 'disabled' : ''}>
          <div class="sc-ico">🗺️</div><div class="sc-name">${esc(z.name)}</div>
          <div class="sc-price">${owned ? 'Đã mở' : `Lv.${z.unlockLevel} · 🪙 ${z.costCoins}`}</div>
        </button>`;
      }
    } else if (tab === 'animals') {
      itemsHtml = ANIMALS.map((a) => {
        const locked = a.unlockLevel > st.level;
        return `<button class="shop-card ${locked ? 'locked' : ''}" data-place="pen:${a.id}" ${locked ? 'disabled' : ''}>
          <div class="sc-ico">🐾</div><div class="sc-name">Chuồng ${esc(a.name)}</div>
          <div class="sc-price">${locked ? `🔒 Cấp ${a.unlockLevel}` : `🪙 ${a.penCost}`}</div>
        </button>`;
      }).join('');
    } else if (tab === 'machines') {
      itemsHtml = MACHINES.map((m) => {
        const owned = st.machines.some((x) => x.machineId === m.id);
        const locked = m.unlockLevel > st.level;
        return `<button class="shop-card ${owned || locked ? 'locked' : ''}" data-place="machine:${m.id}" ${owned || locked ? 'disabled' : ''}>
          <div class="sc-ico">🏭</div><div class="sc-name">${esc(m.name)}</div>
          <div class="sc-price">${owned ? '✓ Đã có' : locked ? `🔒 Cấp ${m.unlockLevel}` : `🪙 ${m.cost}`}</div>
        </button>`;
      }).join('');
    } else if (tab === 'trees') {
      const all = [...FRUIT_TREES.map((t) => ({ ...t, k: 'tree', ico: '🌳' })), ...BUSHES.map((b) => ({ ...b, k: 'bush', ico: '🫐' }))];
      itemsHtml = all.map((x) => {
        const locked = x.unlockLevel > st.level;
        return `<button class="shop-card ${locked ? 'locked' : ''}" data-place="${x.k}:${x.id}" ${locked ? 'disabled' : ''}>
          <div class="sc-ico">${x.ico}</div><div class="sc-name">${esc(x.name)}</div>
          <div class="sc-price">${locked ? `🔒 Cấp ${x.unlockLevel}` : `🪙 ${x.buyCost}`}</div>
        </button>`;
      }).join('');
    } else if (tab === 'decors') {
      itemsHtml = DECORATIONS.map((d) => {
        const locked = d.unlockLevel > st.level;
        return `<button class="shop-card ${locked ? 'locked' : ''}" data-place="decor:${d.id}" ${locked ? 'disabled' : ''}>
          <div class="sc-ico">🌿</div><div class="sc-name">${esc(d.name)}</div>
          <div class="sc-price">${locked ? `🔒 Cấp ${d.unlockLevel}` : `🪙 ${d.cost}`}</div>
        </button>`;
      }).join('');
    }

    listEl.innerHTML = itemsHtml;
    listEl.querySelectorAll('[data-place]').forEach((b) => {
      b.addEventListener('click', () => {
        const [kind, id] = b.dataset.place.split(':');
        this.closeShopDrawer();
        this.scene3d.startPlacement({ kind, id });
        document.getElementById('place-banner')?.classList.add('visible');
      });
    });
    listEl.querySelectorAll('[data-zone]').forEach((b) => {
      b.addEventListener('click', () => { this.engine.unlockLandZone(b.dataset.zone); this.renderShopDrawer('land'); });
    });
  }

  // ==================== HUD & MODALS ====================
  renderHUD() {
    const st = this.engine.state;
    const xpNeed = xpRequiredForLevel(st.level);
    document.getElementById('hud-level-num').textContent = st.level;
    document.getElementById('hud-xp-fill').style.width = `${Math.min(100, (st.xp / xpNeed) * 100)}%`;
    document.getElementById('hud-coins').textContent = st.coins.toLocaleString('vi-VN');
    document.getElementById('hud-diamonds').textContent = st.diamonds.toLocaleString('vi-VN');
    document.getElementById('hud-silo').textContent = `${this.engine.getUsedStorage('silo')}/${st.siloCap}`;
    document.getElementById('hud-barn').textContent = `${this.engine.getUsedStorage('barn')}/${st.barnCap}`;
  }

  showToast(text, kind = 'info') {
    if (!this.elToasts) return;
    const div = document.createElement('div');
    div.className = `toast ${kind}`;
    div.textContent = text;
    this.elToasts.appendChild(div);
    setTimeout(() => { div.classList.add('fade-out'); setTimeout(() => div.remove(), 260); }, 2600);
  }

  showLevelUp(ev) {
    this.closeCtx();
    this.activeModal = { type: 'levelup' };
    this.elModalTitle.textContent = `🎉 Lên Cấp ${ev.level}!`;
    const unlockedHtml = ev.unlocked.length
      ? `<div class="unlock-list">${ev.unlocked.map((u) => `<span class="chip">${esc(u)}</span>`).join('')}</div>`
      : '<p class="muted">Tiếp tục phát triển nông trại để mở thêm nhiều công trình mới!</p>';
    this.elModalBody.innerHTML = `
      <div class="levelup-hero"><div class="levelup-num">CẤP ${ev.level}</div><div>+${ev.bonusCoins} Xu · +${ev.bonusDiamonds} 💎</div></div>
      <h4>Vừa mở khóa</h4>${unlockedHtml}
      <div class="modal-footer"><button class="hd-btn green" id="btn-lu-ok">Tiếp tục</button></div>
    `;
    this.elModalBg.classList.add('open');
    document.getElementById('btn-lu-ok')?.addEventListener('click', () => this.closeModal());
  }

  openModal(type, id = null, tab = null) {
    this.closeCtx();
    this.closeShopDrawer();
    this.activeModal = { type, id, tab };
    this.renderActiveModal();
    this.elModalBg.classList.add('open');
  }

  closeModal() {
    this.activeModal = null;
    this.elModalBg.classList.remove('open');
  }

  refreshLiveViews() {
    if (this.activeCtx) this.renderCtxPopover();
    if (this.activeModal && this.activeModal.type !== 'levelup') this.renderActiveModal();
  }

  renderActiveModal() {
    if (!this.activeModal) return;
    const { type, tab } = this.activeModal;
    if (type === 'orders') return this.renderOrdersModal(tab || 'truck');
    if (type === 'storage') return this.renderStorageModal(tab || 'silo');
    if (type === 'activities') return this.renderActivitiesModal(tab || 'quests');
    if (type === 'settings') return this.renderSettingsModal();
  }

  renderOrdersModal(tab) {
    this.activeModal.tab = tab;
    const st = this.engine.state;
    this.elModalTitle.textContent = tab === 'truck' ? '📋 Đơn Hàng Xe Tải' : tab === 'boat' ? '🚢 Bến Tàu Thủy' : tab === 'shop' ? '🏪 Cửa Hàng Ven Đường' : '🧑‍🌾 Khách Ghé Thăm';
    const tabs = [['truck', '🚚 Xe Tải'], ['boat', '🚢 Tàu Thủy'], ['shop', '🏪 Cửa Hàng'], ['visitor', '🧑‍🌾 Khách']];
    let content = '';

    if (tab === 'truck') {
      if (!this.selectedTruckOrderId || !st.truckOrders.some((o) => o.id === this.selectedTruckOrderId)) {
        this.selectedTruckOrderId = st.truckOrders[0]?.id || null;
      }
      const sel = st.truckOrders.find((o) => o.id === this.selectedTruckOrderId) || st.truckOrders[0];
      const canSel = sel && Object.entries(sel.req).every(([id, q]) => (st.inv[id] || 0) >= q);
      content = `<div class="cork-layout">
        <div class="cork-notes">
          ${st.truckOrders.map((o) => {
            const ok = Object.entries(o.req).every(([id, q]) => (st.inv[id] || 0) >= q);
            return `<button class="note-card ${o.id === sel?.id ? 'active' : ''} ${ok ? 'ready' : ''}" data-selo="${o.id}">
              <div class="pin">📌</div>
              <div class="note-val">🪙 ${o.rewardCoins}</div>
              <div class="note-xp">⭐ ${o.rewardXp}</div>
            </button>`;
          }).join('')}
        </div>
        <div class="cork-detail">
          ${sel ? `
            <h4>${esc(sel.customer)}</h4>
            <div class="sub">🪙 ${sel.rewardCoins} Xu · ⭐ ${sel.rewardXp} XP</div>
            <div class="stack" style="margin:10px 0">
              ${Object.entries(sel.req).map(([id, q]) => {
                const h = st.inv[id] || 0;
                return `<div class="row-between"><span>${esc(ALL_ITEMS[id]?.name || id)}</span><strong class="${h >= q ? 'ok-txt' : 'err-txt'}">${h}/${q}</strong></div>`;
              }).join('')}
            </div>
            <div class="btn-group">
              <button class="hd-btn sm" data-trash="${sel.id}">🗑️ Xóa</button>
              <button class="hd-btn ${canSel ? 'green' : 'disabled'}" data-send="${sel.id}">🚚 Gửi</button>
            </div>
          ` : ''}
        </div>
      </div>`;
    } else if (tab === 'boat') {
      if (st.boat.status === 'departed') {
        const rem = Math.max(1, Math.ceil((st.boat.departedUntil - Date.now()) / 1000));
        content = `<div class="panel-box">🚢 Tàu đang giao hàng. Tàu mới cập bến sau <strong>${rem} giây</strong>.</div>`;
      } else {
        const allF = st.boat.crates.every((c) => c.filled);
        content = `${st.boat.crates.map((c, i) => `
          <div class="card-row">
            <div><strong>Thùng #${i + 1}: ${esc(ALL_ITEMS[c.itemId]?.name)} x${c.qty}</strong><div class="sub">Có: ${st.inv[c.itemId] || 0} · +${c.rewardCoins} Xu, +${c.rewardXp} XP</div></div>
            <button class="hd-btn ${c.filled ? 'disabled' : 'green'} sm" data-crate="${c.id}" ${c.filled ? 'disabled' : ''}>${c.filled ? '✓ Đã chất' : 'Chất hàng'}</button>
          </div>`).join('')}
          <div class="modal-footer"><button class="hd-btn ${allF ? 'gold' : 'disabled'}" id="btn-boat-go" ${allF ? '' : 'disabled'}>🚢 Cho Tàu Rời Bến (+180 Xu)</button></div>`;
      }
    } else if (tab === 'shop') {
      const sellable = Object.entries(st.inv).filter(([id, q]) => q > 0 && ALL_ITEMS[id]);
      const opts = sellable.map(([id, q]) => `<option value="${id}">${esc(ALL_ITEMS[id].name)} (có ${q})</option>`).join('');
      content = `
        <div class="panel-box row-between"><select id="shop-item-sel" class="inp">${opts || '<option value="">Kho trống</option>'}</select><input id="shop-qty-inp" class="inp sm" type="number" min="1" value="1" /></div>
        ${st.roadsideShop.map((sl, i) => !sl
          ? `<div class="card-row"><div><strong>Quầy #${i + 1}</strong><div class="sub">Trống</div></div><button class="hd-btn green sm" data-sell="${i}">Bày bán</button></div>`
          : `<div class="card-row"><div><strong>${esc(ALL_ITEMS[sl.itemId]?.name)} x${sl.qty}</strong><div class="sub">${sl.price} Xu · ${sl.sold ? '✅ Đã bán' : '⏳ Chờ khách'}</div></div>${sl.sold ? `<button class="hd-btn gold sm" data-claim="${i}">Thu ${sl.price}🪙</button>` : '<span class="tag">Đang bán</span>'}</div>`
        ).join('')}
        <h4>Chợ hàng xóm</h4>
        ${st.neighborShop.map((n) => `<div class="card-row"><div><strong>${esc(n.seller)}: ${esc(ALL_ITEMS[n.itemId]?.name)} x${n.qty}</strong><div class="sub">${n.price} Xu</div></div><button class="hd-btn ${n.bought ? 'disabled' : 'green'} sm" data-nb="${n.id}" ${n.bought ? 'disabled' : ''}>${n.bought ? 'Đã mua' : 'Mua'}</button></div>`).join('')}
      `;
    } else if (tab === 'visitor') {
      const v = st.visitor;
      if (v) {
        content = `<div class="panel-box">
          <div><strong>${esc(v.name)}</strong> hỏi mua <strong>${v.qty} ${esc(ALL_ITEMS[v.itemId]?.name)}</strong> (bạn có ${st.inv[v.itemId] || 0})</div>
          <div class="sub">Trả: 🪙 ${v.offerCoins} Xu · ⭐ ${v.offerXp} XP</div>
          <div class="btn-group" style="margin-top:10px"><button class="hd-btn green" id="btn-vy">Bán ngay</button><button class="hd-btn" id="btn-vn">Từ chối</button></div>
        </div>`;
      }
    }

    this.elModalBody.innerHTML = `<div class="tabs">${tabs.map(([k, l]) => `<button class="tab-btn ${tab === k ? 'active' : ''}" data-tab="${k}">${l}</button>`).join('')}</div><div class="stack">${content}</div>`;
    this.elModalBody.querySelectorAll('[data-tab]').forEach((b) => b.addEventListener('click', () => this.renderOrdersModal(b.dataset.tab)));
    this.elModalBody.querySelectorAll('[data-selo]').forEach((b) => b.addEventListener('click', () => { this.selectedTruckOrderId = b.dataset.selo; this.renderOrdersModal('truck'); }));
    this.elModalBody.querySelectorAll('[data-send]').forEach((b) => b.addEventListener('click', () => { this.engine.fulfillTruckOrder(b.dataset.send); this.renderOrdersModal('truck'); }));
    this.elModalBody.querySelectorAll('[data-trash]').forEach((b) => b.addEventListener('click', () => { this.engine.trashTruckOrder(b.dataset.trash); this.renderOrdersModal('truck'); }));
    this.elModalBody.querySelectorAll('[data-crate]').forEach((b) => b.addEventListener('click', () => { this.engine.fillBoatCrate(b.dataset.crate); this.renderOrdersModal('boat'); }));
    document.getElementById('btn-boat-go')?.addEventListener('click', () => { this.engine.dispatchBoat(); this.renderOrdersModal('boat'); });
    this.elModalBody.querySelectorAll('[data-sell]').forEach((b) => b.addEventListener('click', () => {
      const id = document.getElementById('shop-item-sel')?.value;
      const q = Math.max(1, parseInt(document.getElementById('shop-qty-inp')?.value || '1', 10));
      if (!id) return;
      this.engine.listRoadsideItem(Number(b.dataset.sell), id, q, Math.round((ALL_ITEMS[id]?.sellPrice || 10) * q * 1.15));
      this.renderOrdersModal('shop');
    }));
    this.elModalBody.querySelectorAll('[data-claim]').forEach((b) => b.addEventListener('click', () => { this.engine.claimRoadsideSlot(Number(b.dataset.claim)); this.renderOrdersModal('shop'); }));
    this.elModalBody.querySelectorAll('[data-nb]').forEach((b) => b.addEventListener('click', () => { this.engine.buyNeighborItem(b.dataset.nb); this.renderOrdersModal('shop'); }));
    document.getElementById('btn-vy')?.addEventListener('click', () => { this.engine.respondVisitor(true); this.renderOrdersModal('visitor'); });
    document.getElementById('btn-vn')?.addEventListener('click', () => { this.engine.respondVisitor(false); this.renderOrdersModal('visitor'); });
  }

  renderStorageModal(tab) {
    this.activeModal.tab = tab;
    const used = this.engine.getUsedStorage(tab);
    const cap = this.engine.getCapacity(tab);
    const req = this.engine.getStorageUpgradeReq(tab);
    this.elModalTitle.textContent = tab === 'silo' ? `Sức chứa Tháp nông sản: ${used}/${cap}` : `Sức chứa Kho vật phẩm: ${used}/${cap}`;
    const items = Object.entries(this.engine.state.inv).filter(([id, q]) => q > 0 && ALL_ITEMS[id]?.storage === tab).sort((a, b) => b[1] - a[1]);

    this.elModalBody.innerHTML = `
      <div class="tabs">
        <button class="tab-btn ${tab === 'silo' ? 'active' : ''}" data-tab="silo">🌾 Tháp Nông Sản (Silo)</button>
        <button class="tab-btn ${tab === 'barn' ? 'active' : ''}" data-tab="barn">📦 Kho Vật Phẩm (Barn)</button>
      </div>
      <div class="grid-items">
        ${items.map(([id, q]) => `<div class="inv-tile"><strong>${esc(ALL_ITEMS[id].name)}</strong><span class="q">${q}</span></div>`).join('') || '<div class="muted">Kho trống.</div>'}
      </div>
      <div class="upgrade-box">
        <div class="sub">Tăng sức chứa lên <strong>${cap + req.addCap}</strong> (${req.coins} Xu):</div>
        <div class="up-mats">
          ${Object.entries(req.items).map(([id, q]) => {
            const h = this.engine.state.inv[id] || 0;
            return `<div class="up-mat"><span>${esc(ALL_ITEMS[id].name)}</span><strong>${h}/${q}</strong><span>${h >= q ? '✅' : '❌'}</span></div>`;
          }).join('')}
        </div>
        <button class="hd-btn gold" id="btn-up-store">Tăng sức chứa</button>
      </div>
    `;
    this.elModalBody.querySelectorAll('[data-tab]').forEach((b) => b.addEventListener('click', () => this.renderStorageModal(b.dataset.tab)));
    document.getElementById('btn-up-store')?.addEventListener('click', () => { this.engine.upgradeStorage(tab); this.renderStorageModal(tab); });
  }

  renderActivitiesModal(tab) {
    this.activeModal.tab = tab;
    const st = this.engine.state;
    this.elModalTitle.textContent = '🏆 Hoạt Động & Thành Tích';
    const tabs = [['quests', 'Nhiệm Vụ'], ['ach', 'Thành Tích'], ['login', 'Điểm Danh'], ['wheel', 'Vòng Quay'], ['fishing', 'Câu Cá'], ['pets', 'Thú Cưng']];
    let content = '';
    if (tab === 'quests') {
      content = st.quests.map((q) => {
        const cur = st.stats[q.stat] || 0;
        const ready = cur >= q.target && !q.claimed;
        return `<div class="card-row"><div><strong>${esc(q.title)}</strong><div class="sub">${Math.min(cur, q.target)}/${q.target} · +${q.rewardCoins}🪙 +${q.rewardXp}⭐</div></div><button class="hd-btn ${ready ? 'green' : 'disabled'} sm" data-q="${q.id}" ${ready ? '' : 'disabled'}>${q.claimed ? 'Đã nhận' : 'Nhận'}</button></div>`;
      }).join('');
    } else if (tab === 'ach') {
      content = ACHIEVEMENTS.map((a) => {
        const cur = st.stats[a.stat] || 0;
        const claimed = st.claimedAchievements.includes(a.id);
        const ready = cur >= a.target && !claimed;
        return `<div class="card-row"><div><strong>🏆 ${esc(a.title)}</strong><div class="sub">${esc(a.desc)} (${Math.min(cur, a.target)}/${a.target}) · ${a.rewardCoins}🪙 ${a.rewardDiamonds}💎</div></div><button class="hd-btn ${ready ? 'gold' : 'disabled'} sm" data-a="${a.id}" ${ready ? '' : 'disabled'}>${claimed ? '✓' : 'Nhận'}</button></div>`;
      }).join('');
    } else if (tab === 'login') {
      const today = new Date().toISOString().slice(0, 10);
      const can = st.lastLoginDay !== today;
      content = `<div class="panel-box row-between"><strong>Chuỗi Ngày ${st.loginStreak}/7</strong><button class="hd-btn ${can ? 'green' : 'disabled'} sm" id="btn-dl" ${can ? '' : 'disabled'}>${can ? 'Nhận quà' : 'Đã nhận'}</button></div>`
        + LOGIN_REWARDS.map((r) => `<div class="card-row"><strong>Ngày ${r.day}</strong><span>${esc(r.label)}</span></div>`).join('');
    } else if (tab === 'wheel') {
      const today = new Date().toISOString().slice(0, 10);
      content = `<div class="panel-box" style="text-align:center"><div style="font-size:36px">🎡</div><p class="sub" style="margin:6px 0 10px">Quay nhận Xu, Kim Cương và Vật phẩm nâng cấp!</p><button class="hd-btn gold" id="btn-wh">${st.lastFreeWheelDay !== today ? 'Quay miễn phí hôm nay' : 'Quay thêm (2 💎)'}</button></div>`;
    } else if (tab === 'fishing') {
      content = `<div class="panel-box"><strong>🎣 Hồ Câu Cá</strong> · Đã câu: ${st.stats.fishCount} · Mồi: ${st.inv.red_lure || 0}<div style="margin-top:10px"><button class="hd-btn green" id="btn-fi">Thả cần câu cá</button></div></div>`;
    } else if (tab === 'pets') {
      content = PETS_CATALOG.map((p) => {
        const owned = st.pets.some((x) => x.id === p.id);
        return `<div class="card-row"><div><strong>🐾 ${esc(p.name)}</strong><div class="sub">${esc(p.desc)}</div></div>${owned ? `<button class="hd-btn green sm" data-fp="${p.id}">Cho ăn (${ALL_ITEMS[p.feedItem].name})</button>` : `<button class="hd-btn gold sm" data-bp="${p.id}">Nuôi (${p.costCoins}🪙)</button>`}</div>`;
      }).join('');
    }
    this.elModalBody.innerHTML = `<div class="tabs">${tabs.map(([k, l]) => `<button class="tab-btn ${tab === k ? 'active' : ''}" data-tab="${k}">${l}</button>`).join('')}</div><div class="stack">${content}</div>`;
    this.elModalBody.querySelectorAll('[data-tab]').forEach((b) => b.addEventListener('click', () => this.renderActivitiesModal(b.dataset.tab)));
    this.elModalBody.querySelectorAll('[data-q]').forEach((b) => b.addEventListener('click', () => { this.engine.claimQuest(b.dataset.q); this.renderActivitiesModal('quests'); }));
    this.elModalBody.querySelectorAll('[data-a]').forEach((b) => b.addEventListener('click', () => { this.engine.claimAchievement(b.dataset.a); this.renderActivitiesModal('ach'); }));
    document.getElementById('btn-dl')?.addEventListener('click', () => { this.engine.claimDailyLogin(); this.renderActivitiesModal('login'); });
    document.getElementById('btn-wh')?.addEventListener('click', () => { this.engine.spinWheel(); this.renderActivitiesModal('wheel'); });
    document.getElementById('btn-fi')?.addEventListener('click', () => { this.engine.goFishing(); this.renderActivitiesModal('fishing'); });
    this.elModalBody.querySelectorAll('[data-bp]').forEach((b) => b.addEventListener('click', () => { this.engine.buyPet(b.dataset.bp); this.renderActivitiesModal('pets'); }));
    this.elModalBody.querySelectorAll('[data-fp]').forEach((b) => b.addEventListener('click', () => { this.engine.feedPet(b.dataset.fp); this.renderActivitiesModal('pets'); }));
  }

  renderSettingsModal() {
    const st = this.engine.state;
    const plat = CloudAdapter.getPlatformInfo();
    this.elModalTitle.textContent = '⚙️ Cài Đặt';
    this.elModalBody.innerHTML = `
      <div class="panel-box row-between">
        <strong>Âm thanh hiệu ứng</strong>
        <button class="hd-btn sm" id="btn-set-sfx">${isSoundEnabled() ? '🔊 Đang BẬT' : '🔇 Đang TẮT'}</button>
      </div>
      <div class="panel-box">
        <div class="sub">Đổi tên trang trại</div>
        <div class="row-between" style="margin-top:6px"><input id="inp-fn" class="inp" maxlength="24" value="${esc(st.farmName)}" /><button class="hd-btn green sm" id="btn-sfn">Lưu</button></div>
      </div>
      <div class="panel-box sub">Lưu trữ 2 lớp IndexedDB + LocalStorage · Nền tảng: ${plat.runtime.toUpperCase()}</div>
      <div class="modal-footer"><button class="hd-btn red" id="btn-rst">🔄 Chơi lại từ đầu</button></div>
    `;
    document.getElementById('btn-set-sfx')?.addEventListener('click', () => { setSoundEnabled(!isSoundEnabled()); this.renderSettingsModal(); });
    document.getElementById('btn-sfn')?.addEventListener('click', () => {
      const v = (document.getElementById('inp-fn')?.value || '').trim();
      if (v) { st.farmName = v; this.engine.save(); this.showToast('Đã đổi tên trang trại!', 'good'); }
    });
    document.getElementById('btn-rst')?.addEventListener('click', () => { if (confirm('Tạo lại nông trại mới từ đầu?')) { this.engine.resetFarm(); this.closeModal(); } });
  }
}
