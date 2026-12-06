/**
 * Farmers 3.0 — Tactile Commercial Farm Game UI (Sections 08, 09, 10, 12, 16)
 * - Floating circular contextual bubble trays anchored near selected plot/pen/beehive
 * - Direct press-and-drag from seed/harvest/feed bubbles across multiple plots or animals
 * - Live floating drag-ghost cursor + flying item-to-storage feedback + tactile audio
 */
import { CROPS, ANIMALS, MACHINES, DECOR_CATALOG, BEEKEEPING_CONFIG, ALL_ITEMS, CROP_MAP, ANIMAL_MAP, MACHINE_MAP } from '../config/content.js';
import { getLevelInfo } from '../config/progression.js';
import { gridToWorld, worldToGrid } from '../world/world.js';

const iconHtml = (path, alt = '', cls = 'ui-ico') =>
  `<img src="./assets/${path}.png" alt="${alt}" class="${cls}" draggable="false" />`;

export class UIManager {
  constructor(engine, renderer, anim, sound, camera) {
    this.engine = engine;
    this.renderer = renderer;
    this.anim = anim;
    this.sound = sound;
    this.camera = camera;
    this.activeTool = null;
    this.liveDrag = null; // Active press-and-drag from a contextual bubble
    this.bindHud();
    this.bindBus();
    this.bindGlobalDrag();
    this.renderHud();
  }

  bindHud() {
    document.getElementById('btn-storage')?.addEventListener('click', () => { this.sound?.playTap(); this.showStorageModal('silo'); });
    document.getElementById('btn-orders')?.addEventListener('click', () => { this.sound?.playTap(); this.showOrdersModal(); });
    document.getElementById('btn-boat')?.addEventListener('click', () => { this.sound?.playTap(); this.showBoatModal(); });
    document.getElementById('btn-shop')?.addEventListener('click', () => { this.sound?.playTap(); this.showShopModal(); });
    document.getElementById('btn-build')?.addEventListener('click', () => { this.sound?.playTap(); this.showBuildModal('machines'); });
    document.getElementById('btn-settings')?.addEventListener('click', () => { this.sound?.playTap(); this.showSettingsModal(); });
    document.getElementById('btn-reset-cam')?.addEventListener('click', () => { this.sound?.playTap(); this.camera?.reset(); });
    document.getElementById('modal-close')?.addEventListener('click', () => this.closeModal());
    document.getElementById('modal-backdrop')?.addEventListener('click', (e) => {
      if (e.target.id === 'modal-backdrop') this.closeModal();
    });
    document.getElementById('btn-cancel-tool')?.addEventListener('click', () => this.clearTool());
  }

  bindBus() {
    const refresh = () => this.renderHud();
    ['economy:changed', 'inventory:changed', 'progression:xp', 'progression:levelup', 'orders:truckReturned', 'boat:rewardReady'].forEach(ev => {
      this.engine.bus.on(ev, refresh);
    });
    this.engine.bus.on('progression:levelup', (info) => {
      this.sound?.playLevelUp();
      this.toast(`Lên Cấp ${info.level}! +${info.coinReward} xu, +${info.diamondReward} kim cương. Mở khóa: ${info.unlocks.join(', ')}`);
    });
  }

  bindGlobalDrag() {
    const ghost = document.getElementById('drag-ghost');
    const move = (e) => {
      const drag = this.liveDrag;
      if (!drag || e.pointerId !== drag.pointerId) return;
      if (ghost) {
        ghost.style.left = `${e.clientX}px`;
        ghost.style.top = `${e.clientY}px`;
      }
      this.traceDrag(e.clientX, e.clientY, drag);
    };
    window.addEventListener('pointermove', move);
    const end = (e) => {
      const drag = this.liveDrag;
      if (!drag || e.pointerId !== drag.pointerId) return;
      if (e.type === 'pointerup') this.traceDrag(e.clientX, e.clientY, drag);
      this.endBubbleDrag();
    };
    window.addEventListener('pointerup', end);
    window.addEventListener('pointercancel', end);
    window.addEventListener('blur', () => this.endBubbleDrag());
  }

  endBubbleDrag() {
    if (!this.liveDrag) return;
    this.liveDrag = null;
    document.getElementById('drag-ghost')?.classList.remove('show');
    this.renderer.selectedEntity = null;
    this.engine.saveNow();
  }

  traceDrag(x, y, drag) {
    const distance = Math.hypot(x - drag.lastX, y - drag.lastY);
    if (!drag.moved && Math.hypot(x - drag.startX, y - drag.startY) < 5) return;
    drag.moved = true;
    // Sample the entire segment, including fast swipes between pointer events.
    const steps = Math.max(1, Math.ceil(distance / Math.max(2, 8 * this.camera.zoom)));
    for (let i = 1; i <= steps; i++) {
      if (drag.blocked) break;
      this.applyDragActionAt(drag.lastX + (x - drag.lastX) * i / steps,
        drag.lastY + (y - drag.lastY) * i / steps, drag);
    }
    drag.lastX = x; drag.lastY = y;
  }

  startBubbleDrag(e, spec) {
    if (this.liveDrag || e.button > 0) return;
    e.preventDefault();
    e.stopPropagation();
    this.camera.target = null;
    this.liveDrag = { ...spec, pointerId: e.pointerId, startX: e.clientX, startY: e.clientY,
      lastX: e.clientX, lastY: e.clientY, visited: new Set(), moved: false, blocked: false };
    const ghost = document.getElementById('drag-ghost');
    if (ghost) {
      ghost.innerHTML = iconHtml(spec.icon, '', 'ghost-ico');
      ghost.style.left = `${e.clientX}px`;
      ghost.style.top = `${e.clientY}px`;
      ghost.classList.add('show');
    }
    this.hideContextTray();
  }

  getStorageTargetScreen() {
    const btn = document.getElementById('btn-storage');
    if (!btn) return { x: window.innerWidth - 180, y: window.innerHeight - 40 };
    const r = btn.getBoundingClientRect();
    return { x: r.left + r.width / 2, y: r.top + r.height / 2 };
  }

  applyDragActionAt(sx, sy, spec) {
    if (spec.blocked || document.getElementById('modal-backdrop')?.classList.contains('show')) return;
    let hit;
    if (spec.mode === 'plant' || spec.mode === 'harvest') {
      const world = this.camera.screenToWorld(sx, sy);
      const g = worldToGrid(world.x, world.y);
      const plot = this.engine.state.plots.find(p => p.gx === Math.floor(g.gx) && p.gy === Math.floor(g.gy));
      if (!plot) return;
      const status = this.engine.farming.getPlotStatus(plot).state;
      if (status !== (spec.mode === 'plant' ? 'empty' : 'ready')) return;
      const wp = gridToWorld(plot.gx + .5, plot.gy + .5);
      hit = { kind: 'plot', id: plot.id, wx: wp.x, wy: wp.y };
    } else hit = this.renderer.hitTest(sx, sy);
    if (!hit) return;
    if (spec.visited?.has(hit.id)) return;
    spec.visited?.add(hit.id);
    if (spec.mode === 'plant' && hit.kind === 'plot') {
      const res = this.engine.farming.plant(hit.id, spec.cropId);
      if (res.ok) {
        this.sound?.playPlant();
        this.anim.spawnFloater(hit.wx, hit.wy - 20, `Gieo ${CROP_MAP[spec.cropId].name}`, '#d8ff9a');
        this.renderHud();
        if (this.engine.inventory.getCount(spec.cropId) === 0) {
          spec.blocked = true;
          this.toast('Đã gieo hết giống. Thu hoạch hoặc bổ sung giống trong Silo.');
        }
      } else { spec.blocked = true; this.toast(res.reason); }
    } else if (spec.mode === 'harvest' && hit.kind === 'plot') {
      const res = this.engine.farming.harvest(hit.id);
      if (res.ok) {
        this.sound?.playHarvest();
        const tgt = this.getStorageTargetScreen();
        this.anim.spawnFlyingItem(sx, sy, tgt.x, tgt.y, res.crop.icon);
        this.anim.spawnFloater(hit.wx, hit.wy - 24, `+${res.qty} ${res.crop.name} (+${res.xp} XP)`, '#ffe978');
        this.renderHud();
      } else if (res.reason?.includes('đầy')) {
        spec.blocked = true;
        this.toast(res.reason);
      }
    } else if (spec.mode === 'feed' && hit.kind === 'animal') {
      const res = this.engine.animals.feedAnimal(hit.penId, hit.id);
      if (res.ok) {
        this.sound?.playFeed();
        this.anim.spawnFloater(hit.wx, hit.wy - 24, 'Đã cho ăn!', '#a8ff98');
        this.renderHud();
      }
    } else if (spec.mode === 'collect_animal' && hit.kind === 'animal') {
      const res = this.engine.animals.collectAnimal(hit.penId, hit.id);
      if (res.ok) {
        this.sound?.playHarvest();
        const tgt = this.getStorageTargetScreen();
        this.anim.spawnFlyingItem(sx, sy, tgt.x, tgt.y, ALL_ITEMS[res.productId]?.icon || 'ui/basket');
        this.anim.spawnFloater(hit.wx, hit.wy - 24, `+1 ${ALL_ITEMS[res.productId]?.name || ''} (+${res.xp} XP)`, '#ffe978');
        this.renderHud();
      }
    }
  }

  toast(msg) {
    const el = document.getElementById('toast-box');
    if (!el) return;
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(this._toastTimer);
    this._toastTimer = setTimeout(() => el.classList.remove('show'), 2800);
  }

  renderHud() {
    const st = this.engine.state;
    const setText = (id, v) => { const el = document.getElementById(id); if (el) el.textContent = v; };
    setText('hud-level', st.level);
    setText('hud-coins', st.coins);
    setText('hud-diamonds', st.diamonds);
    setText('hud-xp-text', `${st.xp}/${this.engine.progression.getNextLevelReq()}`);
    const fill = document.getElementById('hud-xp-fill');
    if (fill) fill.style.width = `${Math.round(this.engine.progression.getProgressRatio() * 100)}%`;

    const badgeTruck = document.getElementById('badge-orders');
    if (badgeTruck) badgeTruck.style.display = st.truck.status === 'reward_ready' ? 'block' : 'none';
    const badgeBoat = document.getElementById('badge-boat');
    if (badgeBoat) badgeBoat.style.display = st.boat.status === 'reward_ready' ? 'block' : 'none';
  }

  setTool(tool) {
    this.activeTool = tool;
    const bar = document.getElementById('tool-banner');
    const txt = document.getElementById('tool-banner-text');
    if (!tool) {
      bar?.classList.remove('show');
      this.renderer.placementPreview = null;
      return;
    }
    if (txt) txt.textContent = tool.label || 'Chế độ tương tác';
    bar?.classList.add('show');
    this.hideContextTray();
  }

  clearTool() {
    this.setTool(null);
    this.renderer.selectedEntity = null;
  }

  isSwipeToolActive() {
    return this.activeTool && (this.activeTool.mode === 'plant' || this.activeTool.mode === 'harvest' || this.activeTool.mode === 'feed');
  }

  onHoverGrid(grid) {
    if (!this.activeTool) return;
    if (this.activeTool.mode === 'place' || this.activeTool.mode === 'move') {
      const fw = this.activeTool.fw || 1;
      const fh = this.activeTool.fh || 1;
      const valid = this.engine.world.canPlaceFootprint(grid.gx, grid.gy, fw, fh, this.engine.state, this.activeTool.ignoreId || null);
      this.renderer.placementPreview = { ...this.activeTool, gx: grid.gx, gy: grid.gy, valid };
    }
  }

  onSwipeAt(sx, sy) {
    if (!this.activeTool) return;
    this.applyDragActionAt(sx, sy, this.activeTool);
  }

  onTap(sx, sy, gx, gy) {
    if (this.activeTool?.mode === 'place') {
      let res = { ok: false, reason: 'Không hợp lệ.' };
      if (this.activeTool.placeKind === 'plot') res = this.engine.farming.buyPlot(gx, gy);
      else if (this.activeTool.placeKind === 'machine') res = this.engine.building.placeMachine(this.activeTool.itemId, gx, gy);
      else if (this.activeTool.placeKind === 'pen') res = this.engine.building.placePen(this.activeTool.itemId, gx, gy);
      else if (this.activeTool.placeKind === 'beehive') res = this.engine.beekeeping.buildBeehive(gx, gy);
      else if (this.activeTool.placeKind === 'decor') res = this.engine.building.placeDecorOrRoad(this.activeTool.itemId, gx, gy);
      if (res.ok) {
        this.sound?.playCoin();
        this.toast('Đã xây dựng thành công!');
        if (this.activeTool.placeKind !== 'decor' && this.activeTool.placeKind !== 'plot') this.clearTool();
        this.engine.saveNow();
        this.renderHud();
      } else {
        this.toast(res.reason);
      }
      return;
    }

    if (this.activeTool?.mode === 'move') {
      const res = this.engine.building.moveEntity(this.activeTool.entityKind, this.activeTool.entityId, gx, gy);
      if (res.ok) {
        this.sound?.playTap();
        this.toast('Đã di chuyển công trình (giữ nguyên hàng đợi)!');
        this.clearTool();
        this.engine.saveNow();
      } else {
        this.toast(res.reason);
      }
      return;
    }

    if (this.isSwipeToolActive()) {
      this.onSwipeAt(sx, sy);
      return;
    }

    const hit = this.renderer.hitTest(sx, sy);
    if (!hit) {
      this.renderer.selectedEntity = null;
      this.hideContextTray();
      return;
    }

    this.sound?.playTap();
    this.renderer.selectedEntity = hit;

    if (hit.kind === 'plot') {
      this.showPlotBubble(hit.id, sx, sy);
    } else if (hit.kind === 'animal') {
      // Direct tap on ready animal collects immediately!
      const pen = this.engine.state.pens.find(p => p.id === hit.penId);
      const ani = pen?.animals.find(a => a.id === hit.id);
      if (ani?.state === 'ready') {
        const res = this.engine.animals.collectAnimal(hit.penId, hit.id);
        if (res.ok) {
          this.sound?.playHarvest();
          const tgt = this.getStorageTargetScreen();
          this.anim.spawnFlyingItem(sx, sy, tgt.x, tgt.y, ALL_ITEMS[res.productId]?.icon || 'ui/basket');
          this.anim.spawnFloater(hit.wx, hit.wy - 24, `+1 ${ALL_ITEMS[res.productId]?.name || ''} (+${res.xp} XP)`, '#ffe978');
          this.renderHud();
          return;
        }
      }
      this.engine.animals.triggerGoofy(hit.id);
      this.showPenBubble(hit.penId, sx, sy);
    } else if (hit.kind === 'pen') {
      this.showPenBubble(hit.id, sx, sy);
    } else if (hit.kind === 'machine') {
      this.showMachineModal(hit.id);
    } else if (hit.kind === 'beehive') {
      this.showBeehiveBubble(sx, sy);
    } else if (hit.kind === 'truck') {
      if (this.engine.state.truck.status === 'reward_ready') {
        const res = this.engine.orders.claimTruckReward();
        if (res.ok) {
          this.sound?.playCoin();
          this.anim.spawnFloater(hit.wx, hit.wy - 30, `+${res.coins} xu  +${res.xp} XP`, '#ffe978');
          this.toast(`Nhận thưởng xe tải: +${res.coins} xu, +${res.xp} XP`);
          this.renderHud();
        }
      } else {
        this.showOrdersModal();
      }
    } else if (hit.kind === 'boat') {
      if (this.engine.state.boat.status === 'reward_ready') {
        const res = this.engine.boats.claimReward();
        if (res.ok) {
          this.sound?.playCoin();
          this.anim.spawnFloater(hit.wx, hit.wy - 30, `+${res.coins} xu  +${res.xp} XP`, '#ffe978');
          this.toast(`Nhận thưởng thuyền: +${res.coins} xu, +${res.xp} XP`);
          this.renderHud();
        }
      } else {
        this.showBoatModal();
      }
    } else if (hit.kind === 'building') {
      if (hit.buildingType === 'order_board') this.showOrdersModal();
      else if (hit.buildingType === 'market') this.showShopModal();
      else if (hit.buildingType === 'dock') this.showBoatModal();
      else if (hit.buildingType === 'silo') this.showStorageModal('silo');
      else if (hit.buildingType === 'barn') this.showStorageModal('barn');
      else this.toast('Nhà nông trại Farmers — Kéo hạt giống lên ruộng hoặc chạm chuồng/nhà máy để thao tác.');
    } else if (hit.kind === 'expansion') {
      const res = this.engine.building.unlockExpansion();
      if (res.ok) this.sound?.playLevelUp();
      this.toast(res.ok ? 'Đã mở rộng khu đất phía Đông!' : res.reason);
      this.renderHud();
    }
  }

  showContextBubble(html, sx, sy) {
    const tray = document.getElementById('context-tray');
    if (!tray) return;
    tray.innerHTML = html;
    tray.classList.add('show');
    // Anchor smartly near tapped world entity without overflowing screen
    const cx = Math.max(180, Math.min(window.innerWidth - 180, sx));
    const cy = Math.max(115, Math.min(window.innerHeight - 135, sy - 65));
    tray.style.left = `${cx}px`;
    tray.style.top = `${cy}px`;
  }

  hideContextTray() {
    document.getElementById('context-tray')?.classList.remove('show');
  }

  showPlotBubble(plotId, sx, sy) {
    const plot = this.engine.state.plots.find(p => p.id === plotId);
    if (!plot) return;
    const status = this.engine.farming.getPlotStatus(plot);

    if (status.state === 'ready') {
      const crop = CROP_MAP[plot.cropId];
      this.showContextBubble(`
        <div class="tray-title">${crop.name} đã chín — Kéo liềm qua ruộng</div>
        <div class="bubble-row">
          <button class="bubble-btn accent" id="drag-harvest-bubble" title="Giữ và kéo qua nhiều ô để thu hoạch">
            ${iconHtml('ui/sickle', 'Liềm thu hoạch')}
            <span>Liềm</span>
          </button>
        </div>
      `, sx, sy);
      const btn = document.getElementById('drag-harvest-bubble');
      btn?.addEventListener('pointerdown', (e) => {
        this.startBubbleDrag(e, { mode: 'harvest', icon: 'ui/sickle' });
      });
      return;
    }

    if (status.state === 'growing') {
      const crop = CROP_MAP[plot.cropId];
      this.showContextBubble(`
        <div class="tray-title">${crop.name} đang lớn • Còn ${status.remainingSec}s</div>
        <div class="bubble-row">
          <button class="bubble-btn" id="act-move-plot">${iconHtml('ui/move')}<span>Di chuyển</span></button>
        </div>
      `, sx, sy);
      document.getElementById('act-move-plot')?.addEventListener('click', () => {
        this.setTool({ mode: 'move', entityKind: 'plot', entityId: plot.id, fw: 1, fh: 1, ignoreId: plot.id, sprite: 'crops/plot_empty', label: 'Chạm ô cỏ trống để di chuyển ô đất' });
      });
      return;
    }

    const unlockedCrops = CROPS.filter(c => c.unlockLevel <= this.engine.state.level);
    const btns = unlockedCrops.map(c => {
      const qty = this.engine.inventory.getCount(c.id);
      return `<button class="bubble-btn seed-bubble" data-crop="${c.id}" title="Giữ và kéo qua nhiều ô đất để gieo">
        ${iconHtml(c.icon, c.name)}
        <span>${c.name}</span>
        <em class="qty-pill">${qty}</em>
      </button>`;
    }).join('');
    const missing = unlockedCrops.filter(c => !this.engine.inventory.has(c.id, 1));
    this.showContextBubble(`
      <div class="tray-title">Kéo giống vào ruộng</div>
      <div class="bubble-row">${btns}</div>
      ${missing.length ? `<div class="seed-restock">${missing.map(c => `<button data-restock="${c.id}">Mua 1 ${c.name} · ${c.seedCost} xu</button>`).join('')}</div>` : ''}
    `, sx, sy);

    document.querySelectorAll('[data-restock]').forEach(btn => btn.addEventListener('click', () => {
      const c = CROP_MAP[btn.dataset.restock];
      if (!c || this.engine.inventory.has(c.id, 1)) return;
      if (!this.engine.inventory.canAdd(c.id, 1)) return this.toast('Silo đã đầy.');
      if (!this.engine.economy.spendCoins(c.seedCost)) return this.toast('Không đủ xu.');
      this.engine.inventory.add(c.id, 1);
      this.engine.saveNow();
      this.showPlotBubble(plotId, sx, sy);
    }));
    document.querySelectorAll('.seed-bubble').forEach(btn => {
      btn.addEventListener('pointerdown', (e) => {
        const cropId = btn.dataset.crop;
        const c = CROP_MAP[cropId];
        if (!this.engine.inventory.has(cropId, 1)) {
          this.toast(`Hết giống ${c.name}. Bổ sung giống trước khi gieo.`);
          return;
        }
        if (this.engine.inventory.getCount(cropId) === 1) this.toast(`Đây là giống ${c.name} cuối cùng.`);
        this.startBubbleDrag(e, { mode: 'plant', cropId, icon: c.icon });

      });
    });
  }

  showPenBubble(penId, sx, sy) {
    const pen = this.engine.state.pens.find(p => p.id === penId);
    if (!pen) return;
    const def = ANIMAL_MAP[pen.animalType];
    const feedQty = this.engine.inventory.getCount(def.feedId);
    const readyCount = pen.animals.filter(a => a.state === 'ready').length;
    const feedIcon = ALL_ITEMS[def.feedId]?.icon || 'ui/grain';
    const prodIcon = ALL_ITEMS[def.productId]?.icon || 'ui/basket';

    this.showContextBubble(`
      <div class="tray-title">${def.aquatic ? 'Ao' : 'Chuồng'} ${def.name} (${pen.animals.length}/${def.maxPerPen}) — Giữ & kéo thức ăn qua vật nuôi</div>
      <div class="bubble-row">
        <button class="bubble-btn primary" id="drag-feed-bubble">${iconHtml(feedIcon)}<span>Kéo cho ăn</span><em class="qty-pill">${feedQty}</em></button>
        ${readyCount > 0 ? `<button class="bubble-btn accent" id="act-collect-pen">${iconHtml(prodIcon)}<span>Thu (${readyCount})</span></button>` : ''}
        <button class="bubble-btn" id="act-buy-animal">${iconHtml('ui/add')}<span>+${def.animalCost} xu</span></button>
        <button class="bubble-btn" id="act-move-pen">${iconHtml('ui/move')}<span>Di chuyển</span></button>
      </div>
    `, sx, sy);

    document.getElementById('drag-feed-bubble')?.addEventListener('pointerdown', (e) => {
      this.startBubbleDrag(e, { mode: 'feed', icon: feedIcon });
      // Also feed one hungry animal in this pen on direct tap
      const res = this.engine.animals.feedPenAll(penId);
      if (res.ok) {
        this.sound?.playFeed();
        this.toast(`Đã cho ${res.fed} con ${def.name} ăn!`);
        this.renderHud();
      } else {
        this.toast(res.reason);
      }
    });
    document.getElementById('act-collect-pen')?.addEventListener('click', () => {
      const res = this.engine.animals.collectPenAll(penId);
      if (res.ok) {
        this.sound?.playHarvest();
        const tgt = this.getStorageTargetScreen();
        this.anim.spawnFlyingItem(sx, sy, tgt.x, tgt.y, prodIcon);
      }
      this.toast(res.ok ? `Thu được ${res.collected} ${def.productName}!` : res.reason);
      this.hideContextTray();
      this.renderHud();
    });
    document.getElementById('act-buy-animal')?.addEventListener('click', () => {
      const res = this.engine.animals.buyAnimal(penId);
      if (res.ok) this.sound?.playCoin();
      this.toast(res.ok ? `Đã mua thêm 1 ${def.name}!` : res.reason);
      this.showPenBubble(penId, sx, sy);
      this.renderHud();
    });
    document.getElementById('act-move-pen')?.addEventListener('click', () => {
      this.setTool({ mode: 'move', entityKind: 'pen', entityId: pen.id, fw: 2, fh: 2, ignoreId: pen.id, sprite: def.penSprite, label: 'Chạm ô trống để di chuyển chuồng' });
    });
  }

  showBeehiveBubble(sx, sy) {
    const hive = this.engine.state.beehive;
    if (!hive) return;
    this.showContextBubble(`
      <div class="tray-title">Tổ ong • Mật: ${hive.storedHoney}/${BEEKEEPING_CONFIG.maxStoredHoney} • Sáp: ${hive.storedWax || 0}</div>
      <div class="bubble-row">
        <button class="bubble-btn primary" id="act-harvest-honey">${iconHtml('items/honey_and_comb')}<span>Thu mật</span></button>
        <button class="bubble-btn" id="act-move-hive">${iconHtml('ui/move')}<span>Di chuyển</span></button>
      </div>
    `, sx, sy);
    document.getElementById('act-harvest-honey')?.addEventListener('click', () => {
      const res = this.engine.beekeeping.harvest();
      if (res.ok) {
        this.sound?.playHarvest();
        const tgt = this.getStorageTargetScreen();
        this.anim.spawnFlyingItem(sx, sy, tgt.x, tgt.y, 'items/honey_and_comb');
      }
      this.toast(res.ok ? `Thu được ${res.honeyGot} Mật ong${res.waxGot ? ` và ${res.waxGot} Sáp ong` : ''}!` : res.reason);
      this.hideContextTray();
      this.renderHud();
    });
    document.getElementById('act-move-hive')?.addEventListener('click', () => {
      this.setTool({ mode: 'move', entityKind: 'beehive', entityId: hive.id, fw: 2, fh: 2, ignoreId: hive.id, sprite: 'buildings/beehive', label: 'Chạm ô trống để di chuyển tổ ong' });
    });
  }

  openModalWith(title, bodyHtml) {
    this.endBubbleDrag();
    this.hideContextTray();
    document.getElementById('modal-title').textContent = title;
    document.getElementById('modal-body').innerHTML = bodyHtml;
    document.getElementById('modal-backdrop').classList.add('show');
  }

  closeModal() {
    document.getElementById('modal-backdrop')?.classList.remove('show');
  }

  showMachineModal(machineId) {
    const m = this.engine.state.machines.find(x => x.id === machineId);
    if (!m) return;
    const def = MACHINE_MAP[m.type];
    const active = this.engine.production.getActiveProgress(m);

    const queueSlots = Array.from({ length: def.maxQueue }).map((_, i) => {
      const job = m.queue[i];
      if (!job) return `<div class="q-slot empty">Ô chờ ${i + 1}</div>`;
      const rec = def.recipes.find(r => r.id === job.recipeId);
      return `<div class="q-slot filled">${iconHtml(rec?.icon || 'ui/crate')}<span>${rec?.name || job.recipeId}${i === 0 ? ` (${active.remainingSec}s)` : ''}</span></div>`;
    }).join('');

    const recipeCards = def.recipes.map(r => {
      const locked = r.unlockLevel > this.engine.state.level;
      const ingHtml = Object.entries(r.ingredients).map(([k, v]) => {
        const have = this.engine.inventory.getCount(k);
        return `<span class="ing ${have >= v ? 'ok' : 'low'}">${iconHtml(ALL_ITEMS[k]?.icon || 'ui/crate', '', 'mini-ico')} ${ALL_ITEMS[k]?.name || k}: ${have}/${v}</span>`;
      }).join('');
      return `<div class="card-row ${locked ? 'locked' : ''}" draggable="${!locked}" data-drag-rec="${r.id}">
        <div class="card-left">
          ${iconHtml(r.icon, r.name, 'item-ico')}
          <div>
            <strong>${r.name}</strong> <small>(+${r.outQty} • ${r.timeSec}s • +${r.xp} XP)</small>
            <div class="ing-list">${ingHtml}</div>
          </div>
        </div>
        <button class="btn-sm primary btn-queue-recipe" data-rec="${r.id}" ${locked ? 'disabled' : ''}>
          ${locked ? `Cấp ${r.unlockLevel}` : 'Chế biến'}
        </button>
      </div>`;
    }).join('');

    this.openModalWith(def.name, `
      <div class="modal-subbar">
        <span>Kéo công thức vào hàng đợi hoặc bấm Chế biến • Sẵn sàng: <strong>${m.readyOutputs.length}</strong></span>
        <div>
          <button class="btn-sm accent" id="btn-collect-machine" ${m.readyOutputs.length ? '' : 'disabled'}>Thu thành phẩm</button>
          <button class="btn-sm" id="btn-move-machine">Di chuyển máy</button>
        </div>
      </div>
      <div class="queue-strip" id="machine-queue-dropzone">${queueSlots}</div>
      <div class="card-list">${recipeCards}</div>
    `);

    const enqueue = (recId) => {
      const res = this.engine.production.enqueue(machineId, recId);
      if (res.ok) this.sound?.playPlant();
      this.toast(res.ok ? 'Đã đưa vào hàng đợi sản xuất!' : res.reason);
      this.showMachineModal(machineId);
      this.renderHud();
    };

    document.querySelectorAll('.btn-queue-recipe').forEach(b => b.addEventListener('click', () => enqueue(b.dataset.rec)));
    // HTML5 drag-to-queue support
    document.querySelectorAll('[data-drag-rec]').forEach(el => {
      el.addEventListener('dragstart', (e) => e.dataTransfer?.setData('text/plain', el.dataset.dragRec));
    });
    const dz = document.getElementById('machine-queue-dropzone');
    dz?.addEventListener('dragover', (e) => { e.preventDefault(); dz.classList.add('drop-hover'); });
    dz?.addEventListener('dragleave', () => dz.classList.remove('drop-hover'));
    dz?.addEventListener('drop', (e) => {
      e.preventDefault();
      dz.classList.remove('drop-hover');
      const recId = e.dataTransfer?.getData('text/plain');
      if (recId) enqueue(recId);
    });

    document.getElementById('btn-collect-machine')?.addEventListener('click', () => {
      const res = this.engine.production.collectOutput(machineId);
      if (res.ok) this.sound?.playHarvest();
      this.toast(res.ok ? `Đã thu ${res.collected} thành phẩm vào Nhà kho!` : res.reason);
      this.showMachineModal(machineId);
      this.renderHud();
    });
    document.getElementById('btn-move-machine')?.addEventListener('click', () => {
      this.closeModal();
      this.setTool({ mode: 'move', entityKind: 'machine', entityId: m.id, fw: 2, fh: 2, ignoreId: m.id, sprite: def.sprite, label: `Chạm ô trống để di chuyển ${def.name}` });
    });
  }

  showStorageModal(tab = 'silo') {
    const inv = this.engine.inventory;
    const used = inv.getUsed(tab);
    const cap = inv.getCapacity(tab);
    const upg = inv.getUpgradeCost(tab);
    const entries = Object.entries(this.engine.state.inventory)
      .filter(([id, qty]) => qty > 0 && inv.getStorageType(id) === tab);

    const rows = entries.length ? entries.map(([id, qty]) => {
      const item = ALL_ITEMS[id] || { name: id, icon: 'ui/crate' };
      return `<div class="inv-cell">${iconHtml(item.icon, item.name, 'item-ico')}<div><strong>${item.name}</strong><span>Số lượng: ${qty}</span></div></div>`;
    }).join('') : `<p class="empty-note">Chưa có vật phẩm nào trong ${tab === 'silo' ? 'Silo' : 'Nhà kho'}.</p>`;

    this.openModalWith(tab === 'silo' ? 'Silo (Nông sản)' : 'Nhà kho (Sản phẩm & Vật liệu)', `
      <div class="tab-bar">
        <button class="tab-btn ${tab === 'silo' ? 'active' : ''}" id="tab-silo">Silo (${inv.getUsed('silo')}/${inv.getCapacity('silo')})</button>
        <button class="tab-btn ${tab === 'barn' ? 'active' : ''}" id="tab-barn">Nhà kho (${inv.getUsed('barn')}/${inv.getCapacity('barn')})</button>
      </div>
      <div class="modal-subbar">
        <span>Sức chứa: <strong>${used}/${cap}</strong></span>
        <button class="btn-sm primary" id="btn-upgrade-storage">Nâng cấp +${upg.bonus} (${upg.coins} xu, ${upg.nail} Đinh, ${upg.plank} Ván)</button>
      </div>
      <div class="inv-grid">${rows}</div>
    `);
    document.getElementById('tab-silo')?.addEventListener('click', () => this.showStorageModal('silo'));
    document.getElementById('tab-barn')?.addEventListener('click', () => this.showStorageModal('barn'));
    document.getElementById('btn-upgrade-storage')?.addEventListener('click', () => {
      const res = inv.upgrade(tab, this.engine.economy);
      if (res.ok) this.sound?.playLevelUp();
      this.toast(res.ok ? `Đã nâng cấp sức chứa lên ${res.newCapacity}!` : res.reason);
      this.showStorageModal(tab);
      this.renderHud();
    });
  }

  showOrdersModal() {
    this.engine.orders.ensureOrders();
    const truck = this.engine.state.truck;
    const statusText = truck.status === 'idle' ? 'Xe tải sẵn sàng tại trang trại'
      : truck.status === 'reward_ready' ? 'Xe tải đã quay về — Bấm nhận thưởng!'
      : 'Xe tải đang trên đường giao hàng...';

    const cards = this.engine.state.orders.map(o => {
      const ok = this.engine.orders.canFulfill(o);
      const reqs = o.requirements.map(r => {
        const have = this.engine.inventory.getCount(r.itemId);
        const item = ALL_ITEMS[r.itemId];
        return `<span class="ing ${have >= r.qty ? 'ok' : 'low'}">${iconHtml(item?.icon || 'ui/crate', '', 'mini-ico')} ${item?.name || r.itemId}: ${have}/${r.qty}</span>`;
      }).join('');
      return `<div class="card-row">
        <div class="card-left">
          <div>
            <strong>${o.customer}</strong>
            <div class="ing-list">${reqs}</div>
            <div class="reward-line">${iconHtml('ui/coin', '', 'mini-ico')} ${o.coins} xu &nbsp; ${iconHtml('ui/xp', '', 'mini-ico')} ${o.xp} XP</div>
          </div>
        </div>
        <div class="btn-col">
          <button class="btn-sm primary btn-dispatch" data-id="${o.id}" ${ok && truck.status === 'idle' ? '' : 'disabled'}>Giao hàng</button>
          <button class="btn-sm btn-trash-order" data-id="${o.id}">Đổi đơn</button>
        </div>
      </div>`;
    }).join('');

    this.openModalWith('Bảng đơn hàng xe tải', `
      <div class="modal-subbar">
        <span>${statusText}</span>
        ${truck.status === 'reward_ready' ? `<button class="btn-sm accent" id="btn-claim-truck">Nhận +${truck.pendingCoins} xu, +${truck.pendingXp} XP</button>` : ''}
      </div>
      <div class="card-list">${cards}</div>
    `);
    document.getElementById('btn-claim-truck')?.addEventListener('click', () => {
      const res = this.engine.orders.claimTruckReward();
      if (res.ok) this.sound?.playCoin();
      this.toast(res.ok ? `Đã nhận +${res.coins} xu và +${res.xp} XP!` : res.reason);
      this.showOrdersModal();
      this.renderHud();
    });
    document.querySelectorAll('.btn-dispatch').forEach(b => b.addEventListener('click', () => {
      const res = this.engine.orders.dispatchOrder(b.dataset.id);
      if (res.ok) { this.sound?.playCoin(); this.camera?.focusOnGrid(21, 24); }
      this.toast(res.ok ? 'Xe tải đã xuất phát giao hàng!' : res.reason);
      if (res.ok) this.closeModal();
      this.renderHud();
    }));
    document.querySelectorAll('.btn-trash-order').forEach(b => b.addEventListener('click', () => {
      this.engine.orders.trashOrder(b.dataset.id);
      this.showOrdersModal();
    }));
  }

  showBoatModal() {
    const boat = this.engine.state.boat;
    if (!this.engine.boats.isUnlocked()) {
      this.openModalWith('Bến cảng giao hàng', `<p class="empty-note">Bến cảng mở khóa ở <strong>Cấp 4</strong>. Hiện tại bạn đang ở Cấp ${this.engine.state.level}.</p>`);
      return;
    }
    const prog = this.engine.boats.getFillProgress();
    const cratesHtml = (boat.crates || []).map(c => {
      const item = ALL_ITEMS[c.itemId];
      const have = this.engine.inventory.getCount(c.itemId);
      return `<div class="card-row">
        <div class="card-left">
          ${iconHtml(item?.icon || 'ui/crate', '', 'item-ico')}
          <div>
            <strong>${item?.name || c.itemId} × ${c.qty}</strong>
            <div class="ing-list"><span class="ing ${have >= c.qty ? 'ok' : 'low'}">Trong kho: ${have}/${c.qty}</span> • Thưởng: ${c.coins} xu, ${c.xp} XP</div>
          </div>
        </div>
        <button class="btn-sm primary btn-fill-crate" data-id="${c.id}" ${c.filled || boat.status !== 'docked' || have < c.qty ? 'disabled' : ''}>
          ${c.filled ? 'Đã nạp' : 'Nạp thùng'}
        </button>
      </div>`;
    }).join('');

    this.openModalWith('Bến cảng giao hàng', `
      <div class="modal-subbar">
        <span>Tiến trình: <strong>${prog.filled}/${prog.total} thùng</strong> (${boat.status === 'sailing' ? 'Đang vận chuyển...' : boat.status === 'reward_ready' ? 'Đã về bến!' : 'Đang cập cảng'})</span>
        ${boat.status === 'docked' ? `<button class="btn-sm accent" id="btn-depart-boat" ${prog.filled > 0 ? '' : 'disabled'}>Xác nhận khởi hành</button>` : ''}
        ${boat.status === 'reward_ready' ? `<button class="btn-sm accent" id="btn-claim-boat">Nhận thưởng +${boat.pendingBonusCoins} xu</button>` : ''}
      </div>
      <div class="card-list">${cratesHtml}</div>
    `);
    document.querySelectorAll('.btn-fill-crate').forEach(b => b.addEventListener('click', () => {
      const res = this.engine.boats.fillCrate(b.dataset.id);
      if (res.ok) this.sound?.playCoin();
      this.toast(res.ok ? 'Đã nạp thùng hàng lên thuyền!' : res.reason);
      this.showBoatModal();
      this.renderHud();
    }));
    document.getElementById('btn-depart-boat')?.addEventListener('click', () => {
      const res = this.engine.boats.depart();
      if (res.ok) { this.sound?.playCoin(); this.camera?.focusOnGrid(29, 10); }
      this.toast(res.ok ? 'Thuyền đã rời cảng!' : res.reason);
      if (res.ok) this.closeModal();
    });
    document.getElementById('btn-claim-boat')?.addEventListener('click', () => {
      const res = this.engine.boats.claimReward();
      if (res.ok) this.sound?.playCoin();
      this.toast(res.ok ? `Nhận thưởng chuyến thuyền: +${res.coins} xu, +${res.xp} XP!` : res.reason);
      this.showBoatModal();
      this.renderHud();
    });
  }

  showShopModal() {
    this.engine.shop.ensureSlots();
    const invEntries = Object.entries(this.engine.state.inventory).filter(([id, q]) => q > 0 && ALL_ITEMS[id]);
    const options = invEntries.map(([id, q]) => `<option value="${id}">${ALL_ITEMS[id].name} (Kho: ${q})</option>`).join('');

    const slotsHtml = this.engine.state.shopSlots.map((slot, idx) => {
      if (!slot) {
        return `<div class="shop-slot empty">
          <strong>Ô #${idx + 1} (Trống)</strong>
          <button class="btn-sm primary btn-list-slot" data-idx="${idx}" ${invEntries.length ? '' : 'disabled'}>Đăng bán</button>
        </div>`;
      }
      const item = ALL_ITEMS[slot.itemId];
      return `<div class="shop-slot ${slot.sold ? 'sold' : ''}">
        ${iconHtml(item?.icon || 'ui/crate', '', 'item-ico')}
        <strong>${item?.name || slot.itemId} × ${slot.qty}</strong>
        <span>${slot.totalPrice} xu</span>
        ${slot.sold
          ? `<button class="btn-sm accent btn-collect-slot" data-idx="${idx}">Thu ${slot.totalPrice} xu</button>`
          : `<small>Khách NPC đang ghé mua...</small>`}
      </div>`;
    }).join('');

    this.openModalWith('Cửa hàng ven đường', `
      <div class="shop-form">
        <select id="shop-item">${options || '<option value="">Kho trống</option>'}</select>
        <input id="shop-qty" type="number" min="1" max="10" value="2" />
        <input id="shop-price" type="number" min="1" max="200" value="10" />
        <span class="hint-txt">Khách NPC sẽ đi bộ trên đường đất tới quầy để xem và mua hàng.</span>
      </div>
      <div class="shop-grid">${slotsHtml}</div>
    `);

    const sel = document.getElementById('shop-item');
    const priceIn = document.getElementById('shop-price');
    const syncPrice = () => {
      const it = ALL_ITEMS[sel?.value];
      if (it && priceIn) priceIn.value = it.basePrice;
    };
    sel?.addEventListener('change', syncPrice);
    syncPrice();

    document.querySelectorAll('.btn-list-slot').forEach(b => b.addEventListener('click', () => {
      const idx = Number(b.dataset.idx);
      const res = this.engine.shop.listItem(idx, sel.value, Number(document.getElementById('shop-qty').value), Number(priceIn.value));
      if (res.ok) this.sound?.playTap();
      this.toast(res.ok ? 'Đã đăng bán tại quầy ven đường!' : res.reason);
      this.showShopModal();
      this.renderHud();
    }));
    document.querySelectorAll('.btn-collect-slot').forEach(b => b.addEventListener('click', () => {
      const res = this.engine.shop.collectSlot(Number(b.dataset.idx));
      if (res.ok) this.sound?.playCoin();
      this.toast(res.ok ? `Thu được +${res.coins} xu!` : res.reason);
      this.showShopModal();
      this.renderHud();
    }));
  }

  showBuildModal(tab = 'machines') {
    const lv = this.engine.state.level;
    let itemsHtml = '';
    if (tab === 'machines') {
      itemsHtml = MACHINES.map(m => {
        const owned = this.engine.state.machines.some(x => x.type === m.id);
        const locked = m.unlockLevel > lv;
        return `<div class="card-row ${locked ? 'locked' : ''}">
          <div class="card-left">${iconHtml(m.sprite, m.name, 'item-ico')}<div><strong>${m.name}</strong><small>Giá: ${m.buildCost} xu • Mở Cấp ${m.unlockLevel}</small></div></div>
          <button class="btn-sm primary btn-place-item" data-kind="machine" data-id="${m.id}" data-fw="2" data-fh="2" data-spr="${m.sprite}" ${owned || locked ? 'disabled' : ''}>
            ${owned ? 'Đã xây' : locked ? `Cấp ${m.unlockLevel}` : 'Đặt xây'}
          </button>
        </div>`;
      }).join('') + `
        <div class="card-row ${BEEKEEPING_CONFIG.unlockLevel > lv ? 'locked' : ''}">
          <div class="card-left">${iconHtml(BEEKEEPING_CONFIG.sprite, 'Tổ ong', 'item-ico')}<div><strong>Tổ ong (Mật & Sáp ong)</strong><small>Giá: ${BEEKEEPING_CONFIG.buildCost} xu • Mở Cấp ${BEEKEEPING_CONFIG.unlockLevel}</small></div></div>
          <button class="btn-sm primary btn-place-item" data-kind="beehive" data-id="beehive" data-fw="2" data-fh="2" data-spr="${BEEKEEPING_CONFIG.sprite}" ${this.engine.state.beehive || BEEKEEPING_CONFIG.unlockLevel > lv ? 'disabled' : ''}>
            ${this.engine.state.beehive ? 'Đã xây' : BEEKEEPING_CONFIG.unlockLevel > lv ? `Cấp ${BEEKEEPING_CONFIG.unlockLevel}` : 'Đặt xây'}
          </button>
        </div>
      `;
    } else if (tab === 'animals') {
      itemsHtml = ANIMALS.map(a => {
        const owned = this.engine.state.pens.some(p => p.animalType === a.id);
        const locked = a.unlockLevel > lv;
        return `<div class="card-row ${locked ? 'locked' : ''}">
          <div class="card-left">${iconHtml(a.sprite, a.name, 'item-ico')}<div><strong>${a.aquatic ? 'Ao' : 'Chuồng'} ${a.name}</strong><small>Giá: ${a.penCost} xu • Sản phẩm: ${a.productName}</small></div></div>
          <button class="btn-sm primary btn-place-item" data-kind="pen" data-id="${a.id}" data-fw="2" data-fh="2" data-spr="${a.penSprite}" ${owned || locked ? 'disabled' : ''}>
            ${owned ? 'Đã xây' : locked ? `Cấp ${a.unlockLevel}` : 'Đặt xây'}
          </button>
        </div>`;
      }).join('');
    } else {
      const plotCost = this.engine.farming.getNextPlotCost();
      const maxPlots = getLevelInfo(lv).maxPlots;
      itemsHtml = `
        <div class="card-row">
          <div class="card-left">${iconHtml('crops/plot_empty', 'Ô đất', 'item-ico')}<div><strong>Mua thêm ô đất (${this.engine.state.plots.length}/${maxPlots})</strong><small>Giá: ${plotCost} xu</small></div></div>
          <button class="btn-sm primary btn-place-item" data-kind="plot" data-id="plot" data-fw="1" data-fh="1" data-spr="crops/plot_empty" ${this.engine.state.plots.length >= maxPlots ? 'disabled' : ''}>Đặt ô đất</button>
        </div>
        <div class="card-row ${lv < 5 ? 'locked' : ''}">
          <div class="card-left">${iconHtml('ui/shovel', 'Mở đất', 'item-ico')}<div><strong>Mở rộng khu đất phía Đông</strong><small>Giá: 300 xu • Mở Cấp 5</small></div></div>
          <button class="btn-sm accent" id="btn-expand-land" ${this.engine.state.unlockedExpansion || lv < 5 ? 'disabled' : ''}>${this.engine.state.unlockedExpansion ? 'Đã mở' : 'Mở đất'}</button>
        </div>
      ` + DECOR_CATALOG.map(d => {
        const locked = d.unlockLevel > lv;
        return `<div class="card-row ${locked ? 'locked' : ''}">
          <div class="card-left">${iconHtml(d.sprite, d.name, 'item-ico')}<div><strong>${d.name}</strong><small>Giá: ${d.cost} xu • Mở Cấp ${d.unlockLevel}</small></div></div>
          <button class="btn-sm primary btn-place-item" data-kind="decor" data-id="${d.id}" data-fw="1" data-fh="1" data-spr="${d.sprite}" ${locked ? 'disabled' : ''}>Đặt</button>
        </div>`;
      }).join('');
    }

    this.openModalWith('Cửa hàng xây dựng', `
      <div class="tab-bar">
        <button class="tab-btn ${tab === 'machines' ? 'active' : ''}" id="btab-machines">Nhà máy & Ong</button>
        <button class="tab-btn ${tab === 'animals' ? 'active' : ''}" id="btab-animals">Chuồng & Ao nuôi</button>
        <button class="tab-btn ${tab === 'decor' ? 'active' : ''}" id="btab-decor">Đất, Đường & Cây</button>
      </div>
      <div class="card-list">${itemsHtml}</div>
    `);
    document.getElementById('btab-machines')?.addEventListener('click', () => this.showBuildModal('machines'));
    document.getElementById('btab-animals')?.addEventListener('click', () => this.showBuildModal('animals'));
    document.getElementById('btab-decor')?.addEventListener('click', () => this.showBuildModal('decor'));
    document.getElementById('btn-expand-land')?.addEventListener('click', () => {
      const res = this.engine.building.unlockExpansion();
      if (res.ok) this.sound?.playLevelUp();
      this.toast(res.ok ? 'Đã mở rộng đất phía Đông!' : res.reason);
      this.showBuildModal('decor');
      this.renderHud();
    });
    document.querySelectorAll('.btn-place-item').forEach(b => b.addEventListener('click', () => {
      this.closeModal();
      this.setTool({
        mode: 'place',
        placeKind: b.dataset.kind,
        itemId: b.dataset.id,
        fw: Number(b.dataset.fw),
        fh: Number(b.dataset.fh),
        sprite: b.dataset.spr,
        label: 'Di chuyển tới ô cỏ trống (viền xanh) và chạm để xác nhận xây'
      });
    }));
  }

  showSettingsModal() {
    const sync = this.engine.cloudSync.getStatus();
    const muted = this.sound?.muted || false;
    this.openModalWith('Cài đặt & Lưu dữ liệu', `
      <div class="card-list">
        <div class="card-row">
          <div><strong>Âm thanh tương tác</strong><small>Phản hồi âm thanh nhẹ khi gieo, thu hoạch, nhận xu</small></div>
          <button class="btn-sm" id="btn-toggle-sound">${muted ? 'Đang tắt — Bật' : 'Đang bật — Tắt'}</button>
        </div>
        <div class="card-row">
          <div><strong>Lưu tiến trình Local</strong><small>Tự động lưu mỗi 5 giây & tính thời gian offline</small></div>
          <button class="btn-sm primary" id="btn-save-now">Lưu ngay</button>
        </div>
        <div class="card-row">
          <div><strong>Sao lưu JSON</strong><small>Xuất bản sao lưu dự phòng tiến trình trang trại</small></div>
          <button class="btn-sm" id="btn-export-save">Xuất sao lưu</button>
        </div>
        <div class="card-row">
          <div><strong>Đồng bộ trực tuyến (Google + Supabase)</strong><small>Trạng thái: ${sync.mode === 'local' ? 'Chế độ Local' : 'Đã kết nối Supabase'}</small></div>
          <button class="btn-sm" id="btn-google-login">Đăng nhập Google</button>
        </div>
        <div class="card-row">
          <div><strong>Khởi tạo lại nông trại</strong><small>Xóa dữ liệu local và chơi lại từ Cấp 1</small></div>
          <button class="btn-sm danger" id="btn-reset-save">Reset Local</button>
        </div>
      </div>
    `);
    document.getElementById('btn-toggle-sound')?.addEventListener('click', () => {
      if (this.sound) this.sound.muted = !this.sound.muted;
      this.showSettingsModal();
    });
    document.getElementById('btn-save-now')?.addEventListener('click', () => {
      this.engine.saveNow();
      this.toast('Đã lưu dữ liệu trang trại!');
    });
    document.getElementById('btn-export-save')?.addEventListener('click', () => {
      const json = this.engine.saveManager.exportBackup(this.engine.state);
      const blob = new Blob([json], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url; a.download = 'farmers-backup.json'; a.click();
      URL.revokeObjectURL(url);
      this.toast('Đã tải xuống file sao lưu!');
    });
    document.getElementById('btn-google-login')?.addEventListener('click', async () => {
      const res = await this.engine.cloudSync.signInWithGoogle();
      if (!res.ok) this.toast(res.reason);
    });
    document.getElementById('btn-reset-save')?.addEventListener('click', () => {
      this.engine.saveManager.reset();
      location.reload();
    });
  }
}
