/**
 * Farmers 3D — Complete Original UI Controller (2/3 Creative Design)
 * Every button and modal connects to real logic in FarmGameEngine. Zero fake buttons.
 */
import {
  CROPS, FRUIT_TREES, BUSHES, ANIMALS, MACHINES, RECIPES, DECORATIONS,
  LAND_ZONES, LOGIN_REWARDS, ACHIEVEMENTS, PETS_CATALOG, ALL_ITEMS,
  ANIMAL_BY_ID, MACHINE_BY_ID, TREE_BY_ID, BUSH_BY_ID, RECIPE_BY_ID,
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
    this.activeModal = null; // { type, id, tab }
    this.elModalBg = document.getElementById('modal-backdrop');
    this.elModalTitle = document.getElementById('modal-title');
    this.elModalBody = document.getElementById('modal-body');
    this.elToasts = document.getElementById('toast-stack');

    this.bindStaticButtons();
    this.renderHUD();
    this.renderToolBar();
  }

  bindStaticButtons() {
    document.getElementById('modal-close')?.addEventListener('click', () => this.closeModal());
    this.elModalBg?.addEventListener('click', (e) => { if (e.target === this.elModalBg) this.closeModal(); });
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && this.activeModal) this.closeModal(); });

    document.getElementById('btn-open-build')?.addEventListener('click', () => this.openModal('build', null, 'plots'));
    document.getElementById('btn-open-orders')?.addEventListener('click', () => this.openModal('orders', null, 'truck'));
    document.getElementById('btn-open-storage')?.addEventListener('click', () => this.openModal('storage', null, 'silo'));
    document.getElementById('btn-open-activities')?.addEventListener('click', () => this.openModal('activities', null, 'quests'));
    document.getElementById('btn-open-settings')?.addEventListener('click', () => this.openModal('settings'));

    document.getElementById('pill-silo')?.addEventListener('click', () => this.openModal('storage', null, 'silo'));
    document.getElementById('pill-barn')?.addEventListener('click', () => this.openModal('storage', null, 'barn'));

    document.getElementById('btn-toggle-edit')?.addEventListener('click', () => {
      this.engine.state.editMode = !this.engine.state.editMode;
      document.body.classList.toggle('edit-mode', this.engine.state.editMode);
      this.renderHUD();
      this.showToast(
        this.engine.state.editMode
          ? 'Chế độ Bố Trí BẬT: Kéo công trình để di chuyển, chạm nhanh để xoay.'
          : 'Đã lưu bố cục nông trại!',
        'info'
      );
    });

    document.getElementById('btn-toggle-sound')?.addEventListener('click', (e) => {
      const next = !isSoundEnabled();
      setSoundEnabled(next);
      e.currentTarget.textContent = next ? '🔊' : '🔇';
      if (next) SFX.tap();
    });
  }

  handleWorldInteract(hit) {
    if (!hit) return;
    SFX.tap();
    switch (hit.interactType) {
      case 'machine':
        this.openModal('machine', hit.uid);
        break;
      case 'pen':
        this.openModal('pen', hit.uid);
        break;
      case 'orchard':
        this.openModal('orchard', hit.uid);
        break;
      case 'truck_board':
        this.openModal('orders', null, 'truck');
        break;
      case 'boat_dock':
        this.openModal('orders', null, 'boat');
        break;
      case 'storage_silo':
        this.openModal('storage', null, 'silo');
        break;
      case 'storage_barn':
        this.openModal('storage', null, 'barn');
        break;
      case 'fishing_pond':
        this.openModal('activities', null, 'fishing');
        break;
      case 'mystery_box':
        this.engine.openMysteryBox();
        break;
      default:
        break;
    }
  }

  showToast(text, kind = 'info') {
    if (!this.elToasts) return;
    const div = document.createElement('div');
    div.className = `toast ${kind}`;
    div.textContent = text;
    this.elToasts.appendChild(div);
    setTimeout(() => {
      div.classList.add('fade-out');
      setTimeout(() => div.remove(), 260);
    }, 2800);
  }

  showLevelUp(ev) {
    const unlockedHtml = ev.unlocked.length
      ? `<div class="unlock-list">${ev.unlocked.map((u) => `<span class="chip">${esc(u)}</span>`).join('')}</div>`
      : '<p class="muted">Tiếp tục trồng trọt và chế biến để mở thêm nhiều công trình mới!</p>';
    this.activeModal = { type: 'levelup' };
    this.elModalTitle.textContent = `🎉 Chúc mừng lên Cấp ${ev.level}!`;
    this.elModalBody.innerHTML = `
      <div class="levelup-hero">
        <div class="levelup-num">CẤP ${ev.level}</div>
        <div class="levelup-bonus">+${ev.bonusCoins} Xu · +${ev.bonusDiamonds} Kim Cương</div>
      </div>
      <h4>Nội dung vừa mở khóa</h4>
      ${unlockedHtml}
      <div class="modal-footer"><button class="btn primary" id="btn-lu-ok">Tuyệt vời!</button></div>
    `;
    this.elModalBg.classList.add('open');
    document.getElementById('btn-lu-ok')?.addEventListener('click', () => this.closeModal());
  }

  renderHUD() {
    const st = this.engine.state;
    const xpNeed = xpRequiredForLevel(st.level);
    document.getElementById('hud-farm-name').textContent = st.farmName;
    document.getElementById('hud-level').textContent = `Lv.${st.level}`;
    document.getElementById('hud-xp-fill').style.width = `${Math.min(100, (st.xp / xpNeed) * 100)}%`;
    document.getElementById('hud-xp-text').textContent = `${st.xp}/${xpNeed} XP`;
    document.getElementById('hud-coins').textContent = st.coins.toLocaleString('vi-VN');
    document.getElementById('hud-diamonds').textContent = st.diamonds.toLocaleString('vi-VN');
    document.getElementById('hud-silo').textContent = `${this.engine.getUsedStorage('silo')}/${st.siloCap}`;
    document.getElementById('hud-barn').textContent = `${this.engine.getUsedStorage('barn')}/${st.barnCap}`;

    const editBtn = document.getElementById('btn-toggle-edit');
    if (editBtn) editBtn.classList.toggle('active', !!st.editMode);
    document.body.classList.toggle('edit-mode', !!st.editMode);
  }

  renderToolBar() {
    const bar = document.getElementById('tool-strip');
    if (!bar) return;
    const st = this.engine.state;
    const unlockedCrops = CROPS.filter((c) => c.unlockLevel <= st.level);

    let html = `
      <button class="tool-pill ${st.selectedTool === 'harvest' ? 'active' : ''}" data-tool="harvest">
        <span>🌾</span><span>Thu hoạch</span>
      </button>
    `;
    for (const c of unlockedCrops) {
      const qty = st.inv[c.id] || 0;
      const active = st.selectedTool === `plant:${c.id}`;
      html += `
        <button class="tool-pill ${active ? 'active' : ''}" data-tool="plant:${c.id}" title="${esc(c.name)} (${c.growSec}s)">
          <span class="dot" style="background:${c.color}"></span>
          <span>${esc(c.name)}</span>
          <span class="badge-qty">${qty}</span>
        </button>
      `;
    }
    bar.innerHTML = html;
    bar.querySelectorAll('[data-tool]').forEach((btn) => {
      btn.addEventListener('click', () => {
        st.selectedTool = btn.dataset.tool;
        SFX.tap();
        this.renderToolBar();
      });
    });
  }

  openModal(type, id = null, tab = null) {
    this.activeModal = { type, id, tab };
    this.renderActiveModal();
    this.elModalBg.classList.add('open');
  }

  closeModal() {
    this.activeModal = null;
    this.elModalBg.classList.remove('open');
  }

  refreshModalIfOpen() {
    if (this.activeModal && this.activeModal.type !== 'levelup') {
      this.renderActiveModal();
    }
  }

  renderActiveModal() {
    if (!this.activeModal) return;
    const { type, id, tab } = this.activeModal;
    if (type === 'machine') return this.renderMachineModal(id);
    if (type === 'pen') return this.renderPenModal(id);
    if (type === 'orchard') return this.renderOrchardModal(id);
    if (type === 'build') return this.renderBuildModal(tab || 'plots');
    if (type === 'orders') return this.renderOrdersModal(tab || 'truck');
    if (type === 'storage') return this.renderStorageModal(tab || 'silo');
    if (type === 'activities') return this.renderActivitiesModal(tab || 'quests');
    if (type === 'settings') return this.renderSettingsModal();
  }

  // ==================== MACHINE MODAL ====================
  renderMachineModal(uid) {
    const m = this.engine.state.machines.find((x) => x.uid === uid);
    if (!m) return this.closeModal();
    const meta = MACHINE_BY_ID[m.machineId];
    const recipes = RECIPES.filter((r) => r.machineId === m.machineId);
    const now = Date.now();
    this.elModalTitle.textContent = `🏭 ${meta.name} (${m.queue.length}/${m.slots} ô)`;

    const readyHtml = m.ready.length
      ? `<div class="panel-box highlight">
          <div><strong>Thành phẩm sẵn sàng:</strong> ${m.ready.map((rid) => esc(RECIPE_BY_ID[rid]?.name || rid)).join(', ')}</div>
          <button class="btn primary" id="btn-m-collect">Thu hoạch tất cả (${m.ready.length})</button>
        </div>`
      : '';

    const queueHtml = m.queue.length
      ? m.queue.map((q, idx) => {
          const rec = RECIPE_BY_ID[q.recipeId];
          const rem = Math.max(0, Math.ceil((q.finishAt - now) / 1000));
          const pct = idx === 0 ? Math.min(100, Math.max(0, (1 - rem / q.timeSec) * 100)) : 0;
          return `<div class="queue-item">
            <div class="row-between"><span>${idx === 0 ? '⚙️ Đang làm' : '⏳ Chờ'}: <strong>${esc(rec.name)}</strong></span><span>${rem}s</span></div>
            <div class="prog-bar"><div class="prog-fill" style="width:${pct}%"></div></div>
          </div>`;
        }).join('')
      : '<div class="muted">Hàng đợi đang trống. Chọn sản phẩm bên dưới để bắt đầu chế biến.</div>';

    const recHtml = recipes.map((r) => {
      const locked = r.unlockLevel > this.engine.state.level;
      const ingParts = Object.entries(r.ingredients).map(([iid, need]) => {
        const have = this.engine.state.inv[iid] || 0;
        return `<span class="${have >= need ? 'ok-txt' : 'err-txt'}">${esc(ALL_ITEMS[iid]?.name || iid)} ${have}/${need}</span>`;
      }).join(' · ');
      return `<div class="card-row">
        <div>
          <strong>${esc(r.name)}</strong> ${r.yieldQty > 1 ? `<span class="tag">x${r.yieldQty}</span>` : ''}
          <div class="sub">${ingParts} · ⏱️ ${r.timeSec}s · +${r.xp} XP</div>
        </div>
        <button class="btn ${locked ? 'disabled' : 'primary'}" data-craft="${r.id}" ${locked ? 'disabled' : ''}>
          ${locked ? `Cấp ${r.unlockLevel}` : 'Sản xuất'}
        </button>
      </div>`;
    }).join('');

    this.elModalBody.innerHTML = `
      ${readyHtml}
      <div class="panel-box">
        <div class="row-between">
          <strong>Hàng đợi sản xuất (${m.queue.length}/${m.slots})</strong>
          ${m.slots < meta.maxSlots ? `<button class="btn sm accent" id="btn-m-slot">+1 Ô (${meta.slotUpgradeDiamonds} 💎)</button>` : '<span class="tag">Tối đa</span>'}
        </div>
        ${queueHtml}
      </div>
      <h4>Danh sách công thức</h4>
      <div class="stack">${recHtml}</div>
    `;

    document.getElementById('btn-m-collect')?.addEventListener('click', () => { this.engine.collectMachine(uid); this.renderMachineModal(uid); });
    document.getElementById('btn-m-slot')?.addEventListener('click', () => { this.engine.upgradeMachineSlot(uid); this.renderMachineModal(uid); });
    this.elModalBody.querySelectorAll('[data-craft]').forEach((b) => {
      b.addEventListener('click', () => { this.engine.startProduction(uid, b.dataset.craft); this.renderMachineModal(uid); });
    });
  }

  // ==================== ANIMAL PEN MODAL ====================
  renderPenModal(uid) {
    const pen = this.engine.state.pens.find((p) => p.uid === uid);
    if (!pen) return this.closeModal();
    const meta = ANIMAL_BY_ID[pen.animalId];
    const feedHave = this.engine.state.inv[meta.feedId] || 0;
    const prodHave = this.engine.state.inv[meta.productId] || 0;
    const now = Date.now();
    this.elModalTitle.textContent = `🐾 Chuồng ${meta.name} (${pen.animals.length}/4)`;

    const stageLabels = ['Con non', 'Đang lớn', 'Trưởng thành'];
    const listHtml = pen.animals.map((a, i) => {
      let stText = 'Đang đói — cần cho ăn';
      if (a.status === 'eating') stText = '🍽️ Đang ăn thức ăn...';
      else if (a.status === 'producing') {
        const rem = Math.max(1, Math.ceil((meta.prodSec * 1000 - (now - a.stateAt)) / 1000));
        stText = `⏳ Đang tạo ${meta.productName} (${rem}s)`;
      } else if (a.status === 'ready') stText = `✨ Đã có ${meta.productName} — bấm thu hoạch!`;
      return `<div class="card-row">
        <div>
          <strong>${esc(meta.name)} #${i + 1}</strong> <span class="tag">${stageLabels[a.stage] || 'Trưởng thành'}</span>
          <div class="sub">${stText}</div>
        </div>
        ${a.status === 'hungry' ? `<button class="btn primary sm" data-feed="${a.uid}">Cho ăn</button>` : ''}
        ${a.status === 'ready' ? `<button class="btn accent sm" data-harv="${a.uid}">Thu hoạch</button>` : ''}
      </div>`;
    }).join('') || '<div class="muted">Chuồng chưa có vật nuôi nào.</div>';

    this.elModalBody.innerHTML = `
      <div class="panel-box row-between">
        <div>
          <div><strong>Thức ăn (${esc(meta.feedName)}):</strong> ${feedHave} trong kho</div>
          <div><strong>Sản phẩm (${esc(meta.productName)}):</strong> ${prodHave} trong kho</div>
        </div>
        <div class="btn-group">
          <button class="btn primary sm" id="btn-p-feedall">Cho ăn tất cả</button>
          <button class="btn accent sm" id="btn-p-harvall">Thu tất cả</button>
        </div>
      </div>
      <div class="stack">${listHtml}</div>
      <div class="modal-footer">
        <button class="btn primary" id="btn-p-buy" ${pen.animals.length >= 4 ? 'disabled' : ''}>
          + Mua thêm ${esc(meta.name)} (${meta.animalCost} Xu)
        </button>
      </div>
    `;

    document.getElementById('btn-p-feedall')?.addEventListener('click', () => { this.engine.feedAnimal(uid); this.renderPenModal(uid); });
    document.getElementById('btn-p-harvall')?.addEventListener('click', () => { this.engine.harvestPen(uid); this.renderPenModal(uid); });
    document.getElementById('btn-p-buy')?.addEventListener('click', () => { this.engine.buyAnimal(uid); this.renderPenModal(uid); });
    this.elModalBody.querySelectorAll('[data-feed]').forEach((b) => b.addEventListener('click', () => { this.engine.feedAnimal(uid, b.dataset.feed); this.renderPenModal(uid); }));
    this.elModalBody.querySelectorAll('[data-harv]').forEach((b) => b.addEventListener('click', () => { this.engine.harvestPen(uid, b.dataset.harv); this.renderPenModal(uid); }));
  }

  // ==================== ORCHARD (TREE / BUSH) MODAL ====================
  renderOrchardModal(uid) {
    const orch = this.engine.state.orchards.find((o) => o.uid === uid);
    if (!orch) return this.closeModal();
    const meta = orch.kind === 'tree' ? TREE_BY_ID[orch.speciesId] : BUSH_BY_ID[orch.speciesId];
    const prog = this.engine.getOrchardProgress(orch);
    const toolName = ALL_ITEMS[meta.chopTool].name;
    const toolHave = this.engine.state.inv[meta.chopTool] || 0;
    this.elModalTitle.textContent = `🌳 ${meta.name}`;

    this.elModalBody.innerHTML = `
      <div class="panel-box">
        <div><strong>Sản phẩm:</strong> ${esc(meta.productName)} (+2 mỗi vụ)</div>
        <div><strong>Đã khai thác:</strong> ${orch.harvestsDone}/${meta.maxHarvests} vụ</div>
        <div><strong>Trạng thái:</strong> ${orch.withered ? '🍂 Cây đã héo' : prog.ready ? '✨ Sẵn sàng thu hoạch!' : `⏳ Còn ${prog.remainSec} giây`}</div>
      </div>
      <div class="btn-group">
        ${!orch.withered && prog.ready ? '<button class="btn primary" id="btn-o-harv">🍎 Thu hoạch ngay</button>' : ''}
        ${orch.withered && !orch.revived && meta.canRevive ? '<button class="btn accent" id="btn-o-revive">💚 Hồi sinh (thêm 1 vụ)</button>' : ''}
        ${orch.withered ? `<button class="btn danger" id="btn-o-chop">🪓 Chặt bỏ (cần 1 ${esc(toolName)}, đang có ${toolHave})</button>` : ''}
      </div>
    `;

    document.getElementById('btn-o-harv')?.addEventListener('click', () => { this.engine.harvestOrchard(uid); this.renderOrchardModal(uid); });
    document.getElementById('btn-o-revive')?.addEventListener('click', () => { this.engine.reviveOrchard(uid); this.renderOrchardModal(uid); });
    document.getElementById('btn-o-chop')?.addEventListener('click', () => { if (this.engine.chopOrchard(uid)) this.closeModal(); });
  }

  // ==================== BUILD / SHOP MODAL ====================
  renderBuildModal(tab) {
    this.activeModal.tab = tab;
    const st = this.engine.state;
    this.elModalTitle.textContent = '🏗️ Cửa Hàng Xây Dựng & Mở Rộng';
    const tabs = [
      ['plots', 'Đất & Mở Rộng'],
      ['trees', `Cây & Bụi (${FRUIT_TREES.length + BUSHES.length})`],
      ['animals', `Chuồng (${ANIMALS.length})`],
      ['machines', `Máy Móc (${MACHINES.length})`],
      ['decors', `Trang Trí (${DECORATIONS.length})`],
    ];
    let content = '';

    if (tab === 'plots') {
      const maxPlots = 12 + (st.level - 1) * 3 + st.unlockedZones.length * 4;
      const plotCost = 35 + st.plots.length * 10;
      content = `
        <div class="card-row">
          <div><strong>Ô đất canh tác mới</strong><div class="sub">Hiện có ${st.plots.length}/${maxPlots} ô đất</div></div>
          <button class="btn primary" id="btn-buy-plot">Mua (${plotCost} Xu)</button>
        </div>
        <h4>Mở rộng khu vực nông trại</h4>
        ${LAND_ZONES.map((z) => {
          const owned = st.unlockedZones.includes(z.id);
          return `<div class="card-row">
            <div><strong>🗺️ ${esc(z.name)}</strong><div class="sub">Cấp ${z.unlockLevel} · +${z.bonusPlots} giới hạn ô đất · Cần ${z.reqDeed} Sổ Đỏ, ${z.reqMallet} Vồ Gỗ</div></div>
            <button class="btn ${owned ? 'disabled' : 'primary'}" data-zone="${z.id}" ${owned ? 'disabled' : ''}>${owned ? 'Đã mở' : `${z.costCoins} Xu`}</button>
          </div>`;
        }).join('')}
      `;
    } else if (tab === 'trees') {
      content = [
        ...FRUIT_TREES.map((t) => ({ ...t, kind: 'tree' })),
        ...BUSHES.map((b) => ({ ...b, kind: 'bush' })),
      ].map((x) => {
        const locked = x.unlockLevel > st.level;
        return `<div class="card-row">
          <div><strong>${esc(x.name)}</strong><div class="sub">Thu ${esc(x.productName)} (${x.maxHarvests} vụ) · ${x.growSec}s</div></div>
          <button class="btn ${locked ? 'disabled' : 'primary'}" data-orch="${x.kind}:${x.id}" ${locked ? 'disabled' : ''}>${locked ? `Cấp ${x.unlockLevel}` : `${x.buyCost} Xu`}</button>
        </div>`;
      }).join('');
    } else if (tab === 'animals') {
      content = ANIMALS.map((a) => {
        const locked = a.unlockLevel > st.level;
        return `<div class="card-row">
          <div><strong>Chuồng ${esc(a.name)}</strong><div class="sub">Ăn ${esc(a.feedName)} → Tạo ${esc(a.productName)} (${a.prodSec}s)</div></div>
          <button class="btn ${locked ? 'disabled' : 'primary'}" data-pen="${a.id}" ${locked ? 'disabled' : ''}>${locked ? `Cấp ${a.unlockLevel}` : `${a.penCost} Xu`}</button>
        </div>`;
      }).join('');
    } else if (tab === 'machines') {
      content = MACHINES.map((m) => {
        const owned = st.machines.some((x) => x.machineId === m.id);
        const locked = m.unlockLevel > st.level;
        return `<div class="card-row">
          <div><strong>${esc(m.name)}</strong><div class="sub">Nhóm: ${esc(m.group)} · Mở ở Cấp ${m.unlockLevel}</div></div>
          <button class="btn ${owned || locked ? 'disabled' : 'primary'}" data-mach="${m.id}" ${owned || locked ? 'disabled' : ''}>${owned ? 'Đã sở hữu' : locked ? `Cấp ${m.unlockLevel}` : `${m.cost} Xu`}</button>
        </div>`;
      }).join('');
    } else if (tab === 'decors') {
      content = DECORATIONS.map((d) => {
        const locked = d.unlockLevel > st.level;
        return `<div class="card-row">
          <div><strong>${esc(d.name)}</strong><div class="sub">Nhóm: ${esc(d.group)} · 3D GLB</div></div>
          <button class="btn ${locked ? 'disabled' : 'primary'}" data-dec="${d.id}" ${locked ? 'disabled' : ''}>${locked ? `Cấp ${d.unlockLevel}` : `${d.cost} Xu`}</button>
        </div>`;
      }).join('');
    }

    this.elModalBody.innerHTML = `
      <div class="tabs">${tabs.map(([k, lbl]) => `<button class="tab-btn ${tab === k ? 'active' : ''}" data-tab="${k}">${lbl}</button>`).join('')}</div>
      <div class="stack">${content}</div>
    `;

    this.elModalBody.querySelectorAll('[data-tab]').forEach((b) => b.addEventListener('click', () => this.renderBuildModal(b.dataset.tab)));
    document.getElementById('btn-buy-plot')?.addEventListener('click', () => { this.engine.buyNewPlot(); this.renderBuildModal('plots'); });
    this.elModalBody.querySelectorAll('[data-zone]').forEach((b) => b.addEventListener('click', () => { this.engine.unlockLandZone(b.dataset.zone); this.renderBuildModal('plots'); }));
    this.elModalBody.querySelectorAll('[data-orch]').forEach((b) => b.addEventListener('click', () => { const [k, id] = b.dataset.orch.split(':'); this.engine.buyOrchard(k, id); this.renderBuildModal('trees'); }));
    this.elModalBody.querySelectorAll('[data-pen]').forEach((b) => b.addEventListener('click', () => { this.engine.buyPen(b.dataset.pen); this.renderBuildModal('animals'); }));
    this.elModalBody.querySelectorAll('[data-mach]').forEach((b) => b.addEventListener('click', () => { this.engine.buyMachine(b.dataset.mach); this.renderBuildModal('machines'); }));
    this.elModalBody.querySelectorAll('[data-dec]').forEach((b) => b.addEventListener('click', () => { this.engine.buyDecoration(b.dataset.dec); this.renderBuildModal('decors'); }));
  }

  // ==================== ORDERS & SALES MODAL ====================
  renderOrdersModal(tab) {
    this.activeModal.tab = tab;
    const st = this.engine.state;
    this.elModalTitle.textContent = '🚚 Đơn Hàng & Giao Thương';
    const tabs = [
      ['truck', '🚚 Xe Tải'],
      ['boat', '🚢 Tàu Thủy'],
      ['shop', '🏪 Cửa Hàng Ven Đường'],
      ['visitor', '🧑‍🌾 Khách Ghé Thăm'],
    ];
    let content = '';

    if (tab === 'truck') {
      content = st.truckOrders.map((o) => {
        const can = Object.entries(o.req).every(([id, q]) => (st.inv[id] || 0) >= q);
        const reqTxt = Object.entries(o.req).map(([id, q]) => {
          const have = st.inv[id] || 0;
          return `<span class="${have >= q ? 'ok-txt' : 'err-txt'}">${esc(ALL_ITEMS[id]?.name || id)} ${have}/${q}</span>`;
        }).join(' · ');
        return `<div class="card-row">
          <div><strong>${esc(o.customer)}</strong><div class="sub">${reqTxt}</div><div class="sub">Thưởng: 🪙 ${o.rewardCoins} Xu · ⭐ ${o.rewardXp} XP</div></div>
          <div class="btn-group">
            <button class="btn ${can ? 'primary' : 'disabled'} sm" data-truck="${o.id}">Giao hàng</button>
            <button class="btn sm" data-trash="${o.id}">Đổi đơn</button>
          </div>
        </div>`;
      }).join('');
    } else if (tab === 'boat') {
      if (st.boat.status === 'departed') {
        const rem = Math.max(1, Math.ceil((st.boat.departedUntil - Date.now()) / 1000));
        content = `<div class="panel-box">🚢 Tàu thủy đang trên đường chở hàng. Tàu mới cập bến sau <strong>${rem} giây</strong>.</div>`;
      } else {
        const allFilled = st.boat.crates.every((c) => c.filled);
        content = `
          ${st.boat.crates.map((c, idx) => {
            const have = st.inv[c.itemId] || 0;
            return `<div class="card-row">
              <div><strong>Thùng #${idx + 1}: ${esc(ALL_ITEMS[c.itemId]?.name)} x${c.qty}</strong><div class="sub">Trong kho: ${have} · Thưởng: ${c.rewardCoins} Xu + ${c.rewardXp} XP</div></div>
              <button class="btn ${c.filled ? 'disabled' : 'primary'} sm" data-crate="${c.id}" ${c.filled ? 'disabled' : ''}>${c.filled ? '✓ Đã chất' : 'Chất hàng'}</button>
            </div>`;
          }).join('')}
          <div class="modal-footer">
            <button class="btn ${allFilled ? 'accent' : 'disabled'}" id="btn-boat-go" ${allFilled ? '' : 'disabled'}>🚢 Cho Tàu Rời Bến (+180 Xu, +45 XP)</button>
          </div>
        `;
      }
    } else if (tab === 'shop') {
      const sellable = Object.entries(st.inv).filter(([id, q]) => q > 0 && ALL_ITEMS[id]);
      const opts = sellable.map(([id, q]) => `<option value="${id}">${esc(ALL_ITEMS[id].name)} (có ${q}) — ~${ALL_ITEMS[id].sellPrice} Xu/cái</option>`).join('');
      const stallsHtml = st.roadsideShop.map((sl, i) => {
        if (!sl) return `<div class="card-row"><div><strong>Quầy #${i + 1}</strong><div class="sub">Đang trống</div></div><button class="btn primary sm" data-sellslot="${i}">Bày bán</button></div>`;
        return `<div class="card-row">
          <div><strong>Quầy #${i + 1}: ${esc(ALL_ITEMS[sl.itemId]?.name)} x${sl.qty}</strong><div class="sub">Giá: ${sl.price} Xu · ${sl.sold ? '✅ Đã có khách mua!' : '⏳ Đang chờ khách...'}</div></div>
          ${sl.sold ? `<button class="btn accent sm" data-claimslot="${i}">Thu ${sl.price} Xu</button>` : '<span class="tag">Đang bán</span>'}
        </div>`;
      }).join('');
      const neighborHtml = st.neighborShop.map((n) => `
        <div class="card-row">
          <div><strong>${esc(n.seller)} bán ${esc(ALL_ITEMS[n.itemId]?.name)} x${n.qty}</strong><div class="sub">Giá: ${n.price} Xu</div></div>
          <button class="btn ${n.bought ? 'disabled' : 'primary'} sm" data-buy="${n.id}" ${n.bought ? 'disabled' : ''}>${n.bought ? 'Đã mua' : 'Mua ngay'}</button>
        </div>`).join('');

      content = `
        <div class="panel-box">
          <div class="row-between">
            <select id="shop-item-sel" class="inp">${opts || '<option value="">Kho trống</option>'}</select>
            <input id="shop-qty-inp" class="inp sm" type="number" min="1" value="1" />
          </div>
        </div>
        ${stallsHtml}
        <h4>Chợ hàng xóm</h4>
        ${neighborHtml}
      `;
    } else if (tab === 'visitor') {
      const v = st.visitor;
      if (v) {
        const have = st.inv[v.itemId] || 0;
        content = `<div class="panel-box">
          <div><strong>${esc(v.name)}</strong> muốn mua <strong>${v.qty} ${esc(ALL_ITEMS[v.itemId]?.name)}</strong> (bạn có ${have})</div>
          <div class="sub">Trả giá: 🪙 ${v.offerCoins} Xu · ⭐ ${v.offerXp} XP</div>
          <div class="btn-group" style="margin-top:10px">
            <button class="btn primary" id="btn-vis-yes">Đồng ý bán</button>
            <button class="btn" id="btn-vis-no">Từ chối</button>
          </div>
        </div>`;
      }
    }

    this.elModalBody.innerHTML = `
      <div class="tabs">${tabs.map(([k, lbl]) => `<button class="tab-btn ${tab === k ? 'active' : ''}" data-tab="${k}">${lbl}</button>`).join('')}</div>
      <div class="stack">${content}</div>
    `;

    this.elModalBody.querySelectorAll('[data-tab]').forEach((b) => b.addEventListener('click', () => this.renderOrdersModal(b.dataset.tab)));
    this.elModalBody.querySelectorAll('[data-truck]').forEach((b) => b.addEventListener('click', () => { this.engine.fulfillTruckOrder(b.dataset.truck); this.renderOrdersModal('truck'); }));
    this.elModalBody.querySelectorAll('[data-trash]').forEach((b) => b.addEventListener('click', () => { this.engine.trashTruckOrder(b.dataset.trash); this.renderOrdersModal('truck'); }));
    this.elModalBody.querySelectorAll('[data-crate]').forEach((b) => b.addEventListener('click', () => { this.engine.fillBoatCrate(b.dataset.crate); this.renderOrdersModal('boat'); }));
    document.getElementById('btn-boat-go')?.addEventListener('click', () => { this.engine.dispatchBoat(); this.renderOrdersModal('boat'); });
    this.elModalBody.querySelectorAll('[data-sellslot]').forEach((b) => b.addEventListener('click', () => {
      const itemId = document.getElementById('shop-item-sel')?.value;
      const qty = Math.max(1, parseInt(document.getElementById('shop-qty-inp')?.value || '1', 10));
      if (!itemId) return;
      const price = Math.round((ALL_ITEMS[itemId]?.sellPrice || 10) * qty * 1.15);
      this.engine.listRoadsideItem(Number(b.dataset.sellslot), itemId, qty, price);
      this.renderOrdersModal('shop');
    }));
    this.elModalBody.querySelectorAll('[data-claimslot]').forEach((b) => b.addEventListener('click', () => { this.engine.claimRoadsideSlot(Number(b.dataset.claimslot)); this.renderOrdersModal('shop'); }));
    this.elModalBody.querySelectorAll('[data-buy]').forEach((b) => b.addEventListener('click', () => { this.engine.buyNeighborItem(b.dataset.buy); this.renderOrdersModal('shop'); }));
    document.getElementById('btn-vis-yes')?.addEventListener('click', () => { this.engine.respondVisitor(true); this.renderOrdersModal('visitor'); });
    document.getElementById('btn-vis-no')?.addEventListener('click', () => { this.engine.respondVisitor(false); this.renderOrdersModal('visitor'); });
  }

  // ==================== STORAGE (SILO & BARN) MODAL ====================
  renderStorageModal(tab) {
    this.activeModal.tab = tab;
    const used = this.engine.getUsedStorage(tab);
    const cap = this.engine.getCapacity(tab);
    const req = this.engine.getStorageUpgradeReq(tab);
    this.elModalTitle.textContent = tab === 'silo' ? `🌾 Kho Silo (${used}/${cap})` : `📦 Kho Barn (${used}/${cap})`;

    const items = Object.entries(this.engine.state.inv)
      .filter(([id, q]) => q > 0 && ALL_ITEMS[id]?.storage === tab)
      .sort((a, b) => b[1] - a[1]);

    const reqTxt = Object.entries(req.items).map(([id, q]) => {
      const have = this.engine.state.inv[id] || 0;
      return `<span class="${have >= q ? 'ok-txt' : 'err-txt'}">${esc(ALL_ITEMS[id]?.name)} ${have}/${q}</span>`;
    }).join(' · ');

    this.elModalBody.innerHTML = `
      <div class="tabs">
        <button class="tab-btn ${tab === 'silo' ? 'active' : ''}" data-tab="silo">🌾 Kho Silo (Nông sản)</button>
        <button class="tab-btn ${tab === 'barn' ? 'active' : ''}" data-tab="barn">📦 Kho Barn (Hàng hóa)</button>
      </div>
      <div class="panel-box row-between">
        <div><strong>Nâng cấp +${req.addCap} sức chứa</strong><div class="sub">${reqTxt} · ${req.coins} Xu</div></div>
        <button class="btn primary sm" id="btn-up-store">Nâng cấp</button>
      </div>
      <div class="grid-items">
        ${items.map(([id, q]) => `<div class="inv-tile"><strong>${esc(ALL_ITEMS[id].name)}</strong><span class="badge-qty">x${q}</span></div>`).join('') || '<div class="muted">Kho đang trống.</div>'}
      </div>
    `;

    this.elModalBody.querySelectorAll('[data-tab]').forEach((b) => b.addEventListener('click', () => this.renderStorageModal(b.dataset.tab)));
    document.getElementById('btn-up-store')?.addEventListener('click', () => { this.engine.upgradeStorage(tab); this.renderStorageModal(tab); });
  }

  // ==================== ACTIVITIES (QUESTS, ACHIEVEMENTS, LOGIN, WHEEL, FISHING, PETS) ====================
  renderActivitiesModal(tab) {
    this.activeModal.tab = tab;
    const st = this.engine.state;
    this.elModalTitle.textContent = '⭐ Hoạt Động & Tiện Ích Nông Trại';
    const tabs = [
      ['quests', 'Nhiệm Vụ'],
      ['ach', 'Thành Tựu'],
      ['login', 'Điểm Danh'],
      ['wheel', 'Vòng Quay'],
      ['fishing', 'Câu Cá'],
      ['pets', 'Thú Cưng'],
    ];
    let content = '';

    if (tab === 'quests') {
      content = st.quests.map((q) => {
        const cur = st.stats[q.stat] || 0;
        const ready = cur >= q.target && !q.claimed;
        return `<div class="card-row">
          <div><strong>${esc(q.title)}</strong><div class="sub">Tiến độ: ${Math.min(cur, q.target)}/${q.target} · Thưởng: ${q.rewardCoins} Xu, ${q.rewardXp} XP</div></div>
          <button class="btn ${ready ? 'accent' : 'disabled'} sm" data-quest="${q.id}" ${ready ? '' : 'disabled'}>${q.claimed ? 'Đã nhận' : ready ? 'Nhận thưởng' : 'Đang làm'}</button>
        </div>`;
      }).join('');
    } else if (tab === 'ach') {
      content = ACHIEVEMENTS.map((a) => {
        const cur = st.stats[a.stat] || 0;
        const claimed = st.claimedAchievements.includes(a.id);
        const ready = cur >= a.target && !claimed;
        return `<div class="card-row">
          <div><strong>🏆 ${esc(a.title)}</strong><div class="sub">${esc(a.desc)} (${Math.min(cur, a.target)}/${a.target}) · ${a.rewardCoins} Xu + ${a.rewardDiamonds} 💎</div></div>
          <button class="btn ${ready ? 'accent' : 'disabled'} sm" data-ach="${a.id}" ${ready ? '' : 'disabled'}>${claimed ? 'Đã nhận' : ready ? 'Nhận' : 'Chưa đạt'}</button>
        </div>`;
      }).join('');
    } else if (tab === 'login') {
      const today = new Date().toISOString().slice(0, 10);
      const canClaim = st.lastLoginDay !== today;
      content = `
        <div class="panel-box row-between">
          <div><strong>Chuỗi đăng nhập hiện tại: Ngày ${st.loginStreak}/7</strong></div>
          <button class="btn ${canClaim ? 'primary' : 'disabled'}" id="btn-claim-login" ${canClaim ? '' : 'disabled'}>${canClaim ? 'Nhận quà hôm nay' : 'Đã nhận hôm nay'}</button>
        </div>
        ${LOGIN_REWARDS.map((r) => `<div class="card-row"><div><strong>Ngày ${r.day}</strong></div><span>${esc(r.label)}</span></div>`).join('')}
      `;
    } else if (tab === 'wheel') {
      const today = new Date().toISOString().slice(0, 10);
      const isFree = st.lastFreeWheelDay !== today;
      content = `<div class="panel-box" style="text-align:center">
        <div style="font-size:38px;margin-bottom:8px">🎡</div>
        <p>Quay nhận Xu, Kim Cương, Vật phẩm nâng cấp hoặc Nông sản!</p>
        <button class="btn accent" id="btn-spin-wheel">${isFree ? 'Quay miễn phí hôm nay' : 'Quay thêm (2 💎)'}</button>
      </div>`;
    } else if (tab === 'fishing') {
      const lures = st.inv.red_lure || 0;
      content = `<div class="panel-box">
        <div><strong>🎣 Khu Hồ Câu Cá</strong> · Đã câu: ${st.stats.fishCount} con · Mồi câu hiện có: ${lures}</div>
        <p class="sub" style="margin:6px 0 12px">Thả cần để câu Cá Chép, Cá Hồi Suối, Cá Hồi Vân, Cá Trê Đồng (có thể bán hoặc giao đơn hàng).</p>
        <button class="btn primary" id="btn-go-fish">🎣 Thả cần câu cá</button>
      </div>`;
    } else if (tab === 'pets') {
      content = PETS_CATALOG.map((p) => {
        const owned = st.pets.some((x) => x.id === p.id);
        return `<div class="card-row">
          <div><strong>🐾 ${esc(p.name)}</strong><div class="sub">${esc(p.desc)}</div></div>
          ${owned
            ? `<button class="btn primary sm" data-feedpet="${p.id}">Cho ăn (${esc(ALL_ITEMS[p.feedItem].name)})</button>`
            : `<button class="btn accent sm" data-buypet="${p.id}">Nhận nuôi (${p.costCoins} Xu)</button>`}
        </div>`;
      }).join('');
    }

    this.elModalBody.innerHTML = `
      <div class="tabs">${tabs.map(([k, lbl]) => `<button class="tab-btn ${tab === k ? 'active' : ''}" data-tab="${k}">${lbl}</button>`).join('')}</div>
      <div class="stack">${content}</div>
    `;

    this.elModalBody.querySelectorAll('[data-tab]').forEach((b) => b.addEventListener('click', () => this.renderActivitiesModal(b.dataset.tab)));
    this.elModalBody.querySelectorAll('[data-quest]').forEach((b) => b.addEventListener('click', () => { this.engine.claimQuest(b.dataset.quest); this.renderActivitiesModal('quests'); }));
    this.elModalBody.querySelectorAll('[data-ach]').forEach((b) => b.addEventListener('click', () => { this.engine.claimAchievement(b.dataset.ach); this.renderActivitiesModal('ach'); }));
    document.getElementById('btn-claim-login')?.addEventListener('click', () => { this.engine.claimDailyLogin(); this.renderActivitiesModal('login'); });
    document.getElementById('btn-spin-wheel')?.addEventListener('click', () => { this.engine.spinWheel(); this.renderActivitiesModal('wheel'); });
    document.getElementById('btn-go-fish')?.addEventListener('click', () => { this.engine.goFishing(); this.renderActivitiesModal('fishing'); });
    this.elModalBody.querySelectorAll('[data-buypet]').forEach((b) => b.addEventListener('click', () => { this.engine.buyPet(b.dataset.buypet); this.renderActivitiesModal('pets'); }));
    this.elModalBody.querySelectorAll('[data-feedpet]').forEach((b) => b.addEventListener('click', () => { this.engine.feedPet(b.dataset.feedpet); this.renderActivitiesModal('pets'); }));
  }

  // ==================== SETTINGS MODAL ====================
  renderSettingsModal() {
    const st = this.engine.state;
    const plat = CloudAdapter.getPlatformInfo();
    this.elModalTitle.textContent = '⚙️ Cài Đặt & Lưu Trữ';
    this.elModalBody.innerHTML = `
      <div class="panel-box">
        <label class="sub">Tên nông trại của bạn</label>
        <div class="row-between" style="margin-top:6px;gap:8px">
          <input id="inp-farm-name" class="inp" maxlength="24" value="${esc(st.farmName)}" />
          <button class="btn primary sm" id="btn-save-name">Lưu tên</button>
        </div>
      </div>
      <div class="panel-box">
        <div><strong>Trạng thái lưu trữ:</strong> Tự động lưu 2 lớp (IndexedDB + LocalStorage)</div>
        <div class="sub">Nền tảng: ${plat.runtime.toUpperCase()} · Đám mây (Google/OTP/Supabase): Sẵn sàng tích hợp sau</div>
      </div>
      <div class="modal-footer">
        <button class="btn danger" id="btn-reset-farm">🔄 Chơi lại từ đầu</button>
      </div>
    `;

    document.getElementById('btn-save-name')?.addEventListener('click', () => {
      const val = (document.getElementById('inp-farm-name')?.value || '').trim();
      if (val) {
        st.farmName = val;
        this.engine.save();
        this.renderHUD();
        this.showToast('Đã cập nhật tên nông trại!', 'good');
      }
    });
    document.getElementById('btn-reset-farm')?.addEventListener('click', () => {
      if (confirm('Xóa toàn bộ tiến trình hiện tại và tạo nông trại mới?')) {
        this.engine.resetFarm();
        this.closeModal();
      }
    });
  }
}
