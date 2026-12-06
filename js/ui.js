/**
 * UI Manager — Commercial 2.5D HUD (80-85% open map), Zero Emojis (100% real WebP icons),
 * Left Slide-Out Shop Drawer, Contextual On-Map Popups, and Wooden Modals.
 */
import { CROPS, ANIMALS, MACHINES, RECIPES, ITEMS, CROP_MAP, ANIMAL_MAP, MACHINE_MAP, RECIPE_MAP } from './config/content.js';
import { BOAT_UNLOCK_LEVEL } from './systems/boat.js';

function esc(s) {
  return String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

export class UIManager {
  constructor(engine, assets, anim) {
    this.engine = engine;
    this.assets = assets;
    this.anim = anim;
    this.activeCtx = null; // { kind, id, sweepMode }
    this.activeModal = null; // { type, tab }
    this.selectedOrderId = null;
    this.shopTab = 'plots';

    this.elCtx = document.getElementById('ctx-popover');
    this.elDrawer = document.getElementById('shop-drawer');
    this.elModalBg = document.getElementById('modal-backdrop');
    this.elModalTitle = document.getElementById('modal-title');
    this.elModalBody = document.getElementById('modal-body');
    this.elToasts = document.getElementById('toast-stack');

    this.bindControls();
    this.renderHUD();
  }

  iconUrl(id) {
    return this.assets.getMeta(id)?.path || './assets/ui/good_wheat_bread.webp';
  }

  iconImg(id, cls = 'ui-ico') {
    return `<img class="${cls}" src="${this.iconUrl(id)}" alt="" />`;
  }

  canSweep(hit) {
    if (!hit || !this.activeCtx || !this.activeCtx.sweepMode) return false;
    return hit.kind === 'plot' && this.activeCtx.kind === 'plot';
  }

  handleSweep(hit) {
    if (!hit || hit.kind !== 'plot' || !this.activeCtx?.sweepMode) return;
    if (this.activeCtx.sweepMode === 'harvest') {
      this.engine.farming.harvest(hit.id);
    } else if (this.activeCtx.sweepMode.startsWith('plant:')) {
      this.engine.farming.plant(hit.id, this.activeCtx.sweepMode.slice(6));
    }
    this.renderCtx();
  }

  bindControls() {
    document.getElementById('modal-close')?.addEventListener('click', () => this.closeModal());
    this.elModalBg?.addEventListener('click', (e) => { if (e.target === this.elModalBg) this.closeModal(); });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') { this.closeModal(); this.closeCtx(); this.closeDrawer(); }
    });

    document.getElementById('btn-shop-drawer')?.addEventListener('click', () => {
      this.closeCtx();
      this.elDrawer?.classList.toggle('open');
      if (this.elDrawer?.classList.contains('open')) this.renderShopDrawer(this.shopTab);
    });
    document.getElementById('btn-close-drawer')?.addEventListener('click', () => this.closeDrawer());
    document.getElementById('btn-settings')?.addEventListener('click', () => this.openModal('settings'));
    document.getElementById('btn-silo')?.addEventListener('click', () => this.openModal('storage', 'silo'));
    document.getElementById('btn-barn')?.addEventListener('click', () => this.openModal('storage', 'barn'));
    document.getElementById('btn-orders')?.addEventListener('click', () => this.openModal('orders'));
    document.getElementById('btn-stall')?.addEventListener('click', () => this.openModal('shop'));
  }

  closeDrawer() { this.elDrawer?.classList.remove('open'); }
  closeCtx() { this.activeCtx = null; this.elCtx?.classList.remove('open'); }
  closeModal() { this.activeModal = null; this.elModalBg?.classList.remove('open'); }

  handleTap(hit) {
    this.closeDrawer();
    if (!hit) { this.closeCtx(); return; }
    if (hit.kind === 'plot') {
      const plot = this.engine.state.plots.find((p) => p.id === hit.id);
      if (!plot) return;
      const prog = this.engine.farming.getProgress(plot);
      this.activeCtx = { kind: 'plot', id: hit.id, sweepMode: plot.cropId && prog.ready ? 'harvest' : null };
      this.renderCtx();
      return;
    }
    if (hit.kind === 'pen' || hit.kind === 'animal') {
      this.activeCtx = { kind: 'pen', id: hit.id };
      this.renderCtx();
      return;
    }
    if (hit.kind === 'machine') {
      this.activeCtx = { kind: 'machine', id: hit.id };
      this.renderCtx();
      return;
    }

    this.closeCtx();
    if (hit.kind === 'silo') this.openModal('storage', 'silo');
    else if (hit.kind === 'barn') this.openModal('storage', 'barn');
    else if (hit.kind === 'order_board' || hit.kind === 'truck') this.openModal('orders');
    else if (hit.kind === 'roadside_stall') this.openModal('shop');
    else if (hit.kind === 'boat_pier' || hit.kind === 'boat') this.openModal('boat');
    else if (hit.kind === 'farmhouse') this.openModal('settings');
  }

  renderHUD() {
    const st = this.engine.state;
    const need = this.engine.progression.getXpNeeded();
    document.getElementById('hud-level-num').textContent = st.level;
    document.getElementById('hud-xp-fill').style.width = `${Math.min(100, (st.xp / need) * 100)}%`;
    document.getElementById('hud-coins').textContent = st.coins.toLocaleString('vi-VN');
    document.getElementById('hud-diamonds').textContent = st.diamonds.toLocaleString('vi-VN');
    document.getElementById('hud-silo').textContent = `${this.engine.inventory.getUsed('silo')}/${st.siloCap}`;
    document.getElementById('hud-barn').textContent = `${this.engine.inventory.getUsed('barn')}/${st.barnCap}`;
  }

  refreshLive() {
    if (this.activeCtx) this.renderCtx();
    if (this.activeModal && this.activeModal.type !== 'levelup') this.renderModal();
  }

  showToast(text, kind = 'info') {
    const div = document.createElement('div');
    div.className = `toast ${kind}`;
    div.textContent = text;
    this.elToasts.appendChild(div);
    setTimeout(() => { div.classList.add('fade-out'); setTimeout(() => div.remove(), 240); }, 2600);
  }

  showLevelUp(ev) {
    this.closeCtx();
    this.activeModal = { type: 'levelup' };
    this.elModalTitle.textContent = `Chúc mừng lên Cấp ${ev.level}`;
    this.elModalBody.innerHTML = `
      <div class="levelup-box">
        <div class="lu-big">CẤP ${ev.level}</div>
        <div>+${ev.bonusCoins} Xu · +${ev.bonusDiamonds} Kim Cương</div>
      </div>
      <div class="sub">Nội dung mới mở khóa:</div>
      <div class="chip-wrap">${ev.unlocked.length ? ev.unlocked.map((u) => `<span class="chip">${esc(u)}</span>`).join('') : '<span class="sub">Mở rộng giới hạn ô đất trồng</span>'}</div>
      <div class="modal-foot"><button class="hd-btn green" id="lu-ok">Tiếp tục</button></div>
    `;
    this.elModalBg.classList.add('open');
    document.getElementById('lu-ok')?.addEventListener('click', () => this.closeModal());
  }

  // ==================== CONTEXTUAL ON-MAP POPUP ====================
  renderCtx() {
    if (!this.activeCtx) return;
    const { kind, id } = this.activeCtx;
    const st = this.engine.state;
    const now = Date.now();
    let html = '';

    if (kind === 'plot') {
      const plot = st.plots.find((p) => p.id === id);
      if (!plot) return this.closeCtx();
      if (!plot.cropId) {
        const unlocked = CROPS.filter((c) => c.unlockLevel <= st.level);
        html = `
          <div class="ctx-head"><strong>Gieo hạt (chọn rồi kéo qua các ô đất trống)</strong><button class="ctx-x" id="ctx-close">X</button></div>
          <div class="ctx-scroll">
            ${unlocked.map((c) => {
              const qty = this.engine.inventory.count(c.id);
              const act = this.activeCtx.sweepMode === `plant:${c.id}`;
              return `<button class="ctx-chip ${act ? 'active' : ''}" data-seed="${c.id}">
                ${this.iconImg(c.icon, 'chip-ico')}<span>${esc(c.name)}</span><span class="qty">${qty}</span>
              </button>`;
            }).join('')}
          </div>
        `;
      } else {
        const crop = CROP_MAP[plot.cropId];
        const prog = this.engine.farming.getProgress(plot, now);
        if (prog.ready) {
          html = `
            <div class="ctx-head"><strong>${esc(crop.name)} đã trưởng thành</strong><button class="ctx-x" id="ctx-close">X</button></div>
            <div class="ctx-row">
              <button class="hd-btn green" id="ctx-harv">${this.iconImg('icon_sickle', 'btn-ico')} Thu hoạch (+2)</button>
              <span class="sub">Kéo qua các ô chín để thu hoạch hàng loạt</span>
            </div>
          `;
        } else {
          html = `
            <div class="ctx-head"><strong>${esc(crop.name)} đang phát triển</strong><button class="ctx-x" id="ctx-close">X</button></div>
            <div class="prog-wrap"><div class="prog-fill" style="width:${Math.round(prog.pct * 100)}%"></div><span>Còn ${prog.remainSec}s</span></div>
          `;
        }
      }
    } else if (kind === 'pen') {
      const pen = st.pens.find((p) => p.id === id);
      if (!pen) return this.closeCtx();
      const meta = ANIMAL_MAP[pen.animalId];
      const feedQty = this.engine.inventory.count(meta.feedId);
      const hungry = pen.animals.filter((a) => a.status === 'hungry').length;
      const ready = pen.animals.filter((a) => a.status === 'ready').length;
      html = `
        <div class="ctx-head"><strong>Chuồng ${esc(meta.name)} (${pen.animals.length}/4)</strong><button class="ctx-x" id="ctx-close">X</button></div>
        <div class="ctx-row">
          ${ready > 0 ? `<button class="hd-btn green" id="ctx-p-col">${this.iconImg(meta.productIcon, 'btn-ico')} Thu ${esc(meta.productName)} (${ready})</button>` : ''}
          ${hungry > 0 ? `<button class="hd-btn gold" id="ctx-p-feed">${this.iconImg('icon_feed', 'btn-ico')} Cho ăn (${feedQty})</button>` : ''}
          ${pen.animals.length < 4 ? `<button class="hd-btn" id="ctx-p-buy">+ Mua ${esc(meta.name)} (${meta.animalCost} Xu)</button>` : ''}
        </div>
      `;
    } else if (kind === 'machine') {
      const m = st.machines.find((x) => x.id === id);
      if (!m) return this.closeCtx();
      const meta = MACHINE_MAP[m.machineId];
      const recs = RECIPES.filter((r) => r.machineId === m.machineId && r.unlockLevel <= st.level);
      const qHtml = Array.from({ length: m.slots }, (_, i) => {
        const q = m.queue[i];
        if (!q) return '<div class="q-slot">Trống</div>';
        const rem = Math.max(0, Math.ceil((q.finishAt - now) / 1000));
        return `<div class="q-slot busy">${i === 0 ? `${rem}s` : 'Chờ'}</div>`;
      }).join('');
      html = `
        <div class="ctx-head">
          <strong>${esc(meta.name)}</strong>
          <div class="ctx-acts">
            ${m.ready.length ? `<button class="hd-btn green sm" id="ctx-m-col">Thu thành phẩm (${m.ready.length})</button>` : ''}
            <button class="ctx-x" id="ctx-close">X</button>
          </div>
        </div>
        <div class="q-row">${qHtml}</div>
        <div class="ctx-scroll">
          ${recs.map((r) => {
            const ing = Object.entries(r.ingredients).map(([k, v]) => `${ITEMS[k]?.name} ${this.engine.inventory.count(k)}/${v}`).join(' · ');
            return `<button class="ctx-chip" data-craft="${r.id}" title="${esc(ing)}">
              ${this.iconImg(r.icon, 'chip-ico')}<span>${esc(r.name)}</span><span class="qty">${r.timeSec}s</span>
            </button>`;
          }).join('')}
        </div>
      `;
    }

    this.elCtx.innerHTML = html;
    this.elCtx.classList.add('open');

    document.getElementById('ctx-close')?.addEventListener('click', () => this.closeCtx());
    this.elCtx.querySelectorAll('[data-seed]').forEach((b) => {
      b.addEventListener('click', () => {
        const cid = b.dataset.seed;
        this.activeCtx.sweepMode = `plant:${cid}`;
        this.engine.farming.plant(id, cid);
        this.renderCtx();
      });
    });
    document.getElementById('ctx-harv')?.addEventListener('click', () => { this.engine.farming.harvest(id); this.renderCtx(); });
    document.getElementById('ctx-p-feed')?.addEventListener('click', () => { this.engine.animals.feed(id); this.renderCtx(); });
    document.getElementById('ctx-p-col')?.addEventListener('click', () => { this.engine.animals.collect(id); this.renderCtx(); });
    document.getElementById('ctx-p-buy')?.addEventListener('click', () => { this.engine.animals.buyAnimal(id); this.renderCtx(); });
    document.getElementById('ctx-m-col')?.addEventListener('click', () => { this.engine.production.collect(id); this.renderCtx(); });
    this.elCtx.querySelectorAll('[data-craft]').forEach((b) => b.addEventListener('click', () => { this.engine.production.enqueue(id, b.dataset.craft); this.renderCtx(); }));
  }

  // ==================== LEFT SLIDE-OUT SHOP DRAWER ====================
  renderShopDrawer(tab) {
    this.shopTab = tab;
    const st = this.engine.state;
    const titles = { plots: 'Ô Đất Trồng', animals: 'Chuồng Vật Nuôi', machines: 'Công Trình Sản Xuất' };
    document.getElementById('drawer-title').textContent = titles[tab] || 'Cửa Hàng';
    this.elDrawer.querySelectorAll('[data-dtab]').forEach((b) => {
      b.classList.toggle('active', b.dataset.dtab === tab);
      b.onclick = () => this.renderShopDrawer(b.dataset.dtab);
    });

    const list = document.getElementById('drawer-list');
    if (tab === 'plots') {
      const cost = 20 + st.plots.length * 8;
      list.innerHTML = `<button class="shop-card" id="d-buy-plot">
        ${this.iconImg('soil_tilled', 'sc-img')}<div class="sc-name">Ô Đất Trồng</div><div class="sc-price">${cost} Xu</div>
      </button>`;
      document.getElementById('d-buy-plot')?.addEventListener('click', () => { this.engine.farming.buyPlot(); this.renderShopDrawer('plots'); });
    } else if (tab === 'animals') {
      list.innerHTML = ANIMALS.map((a) => {
        const owned = st.pens.some((p) => p.animalId === a.id);
        const locked = a.unlockLevel > st.level;
        return `<button class="shop-card ${owned || locked ? 'locked' : ''}" data-buypen="${a.id}" ${owned || locked ? 'disabled' : ''}>
          ${this.iconImg(a.sprite, 'sc-img')}<div class="sc-name">Chuồng ${esc(a.name)}</div>
          <div class="sc-price">${owned ? 'Đã xây' : locked ? `Cấp ${a.unlockLevel}` : `${a.penCost} Xu`}</div>
        </button>`;
      }).join('');
      list.querySelectorAll('[data-buypen]').forEach((b) => b.addEventListener('click', () => { this.engine.animals.buyPen(b.dataset.buypen); this.renderShopDrawer('animals'); }));
    } else if (tab === 'machines') {
      list.innerHTML = MACHINES.map((m) => {
        const owned = st.machines.some((x) => x.machineId === m.id);
        const locked = m.unlockLevel > st.level;
        return `<button class="shop-card ${owned || locked ? 'locked' : ''}" data-buymach="${m.id}" ${owned || locked ? 'disabled' : ''}>
          ${this.iconImg(m.sprite, 'sc-img')}<div class="sc-name">${esc(m.name)}</div>
          <div class="sc-price">${owned ? 'Đã xây' : locked ? `Cấp ${m.unlockLevel}` : `${m.cost} Xu`}</div>
        </button>`;
      }).join('');
      list.querySelectorAll('[data-buymach]').forEach((b) => b.addEventListener('click', () => { this.engine.production.buyMachine(b.dataset.buymach); this.renderShopDrawer('machines'); }));
    }
  }

  // ==================== MODALS (STORAGE, ORDERS, BOAT, ROADSIDE SHOP, SETTINGS) ====================
  openModal(type, tab = null) {
    this.closeCtx();
    this.closeDrawer();
    this.activeModal = { type, tab };
    this.renderModal();
    this.elModalBg.classList.add('open');
  }

  renderModal() {
    if (!this.activeModal) return;
    const { type, tab } = this.activeModal;
    const st = this.engine.state;

    if (type === 'storage') {
      const cur = tab || 'silo';
      const used = this.engine.inventory.getUsed(cur);
      const cap = this.engine.inventory.getCap(cur);
      const up = this.engine.inventory.getUpgradeCost(cur);
      this.elModalTitle.textContent = cur === 'silo' ? `Silo Nông Sản (${used}/${cap})` : `Nhà Kho (${used}/${cap})`;
      const items = Object.entries(st.inv).filter(([id, q]) => q > 0 && ITEMS[id]?.storage === cur);
      this.elModalBody.innerHTML = `
        <div class="tabs">
          <button class="tab-btn ${cur === 'silo' ? 'active' : ''}" data-st="silo">Silo Nông Sản</button>
          <button class="tab-btn ${cur === 'barn' ? 'active' : ''}" data-st="barn">Nhà Kho (Barn)</button>
        </div>
        <div class="item-grid">
          ${items.map(([id, q]) => `<div class="item-tile">${this.iconImg(ITEMS[id].icon, 'tile-ico')}<span>${esc(ITEMS[id].name)}</span><strong>${q}</strong></div>`).join('') || '<div class="sub">Kho đang trống.</div>'}
        </div>
        <div class="upgrade-bar">
          <div class="sub">Nâng cấp +${up.addCap} sức chứa (${up.coins} Xu): ${Object.entries(up.mats).map(([k, v]) => `${ITEMS[k].name} ${this.engine.inventory.count(k)}/${v}`).join(' · ')}</div>
          <button class="hd-btn gold sm" id="btn-up-inv">Tăng sức chứa</button>
        </div>
      `;
      this.elModalBody.querySelectorAll('[data-st]').forEach((b) => b.addEventListener('click', () => { this.activeModal.tab = b.dataset.st; this.renderModal(); }));
      document.getElementById('btn-up-inv')?.addEventListener('click', () => { this.engine.inventory.upgrade(cur); this.renderModal(); });
    } else if (type === 'orders') {
      this.elModalTitle.textContent = 'Bảng Đơn Hàng Xe Giao Hàng';
      if (!this.selectedOrderId || !st.orders.some((o) => o.id === this.selectedOrderId)) this.selectedOrderId = st.orders[0]?.id;
      const sel = st.orders.find((o) => o.id === this.selectedOrderId) || st.orders[0];
      const canSend = sel && !st.truck.active && this.engine.inventory.has(sel.req);
      this.elModalBody.innerHTML = `
        <div class="cork-grid">
          <div class="note-list">
            ${st.orders.map((o) => `<button class="note-card ${o.id === sel?.id ? 'active' : ''} ${this.engine.inventory.has(o.req) ? 'ready' : ''}" data-oid="${o.id}">
              <strong>${esc(o.customer)}</strong><div>${o.rewardCoins} Xu · ${o.rewardXp} XP</div>
            </button>`).join('')}
          </div>
          <div class="note-detail">
            ${sel ? `<h4>${esc(sel.customer)}</h4>
              <div class="sub">Thưởng: ${sel.rewardCoins} Xu · ${sel.rewardXp} XP</div>
              <div class="req-list">${Object.entries(sel.req).map(([id, q]) => {
                const h = this.engine.inventory.count(id);
                return `<div class="req-row">${this.iconImg(ITEMS[id].icon, 'chip-ico')}<span>${esc(ITEMS[id].name)}</span><strong class="${h >= q ? 'ok' : 'err'}">${h}/${q}</strong></div>`;
              }).join('')}</div>
              <div class="btn-row">
                <button class="hd-btn sm" id="btn-ord-trash">Hủy đơn</button>
                <button class="hd-btn ${canSend ? 'green' : 'disabled'}" id="btn-ord-send" ${canSend ? '' : 'disabled'}>${st.truck.active ? 'Xe đang giao...' : 'Giao hàng'}</button>
              </div>` : ''}
          </div>
        </div>
      `;
      this.elModalBody.querySelectorAll('[data-oid]').forEach((b) => b.addEventListener('click', () => { this.selectedOrderId = b.dataset.oid; this.renderModal(); }));
      document.getElementById('btn-ord-trash')?.addEventListener('click', () => { this.engine.orders.trash(sel.id); this.renderModal(); });
      document.getElementById('btn-ord-send')?.addEventListener('click', () => { this.engine.orders.dispatch(sel.id); this.closeModal(); });
    } else if (type === 'boat') {
      this.elModalTitle.textContent = 'Bến Thuyền Giao Hàng';
      if (!this.engine.boat.isUnlocked()) {
        this.elModalBody.innerHTML = `<div class="panel-box">Khu vực Bến Thuyền được mở khóa khi bạn đạt <strong>Cấp ${BOAT_UNLOCK_LEVEL}</strong> (hiện tại: Cấp ${st.level}).</div>`;
        return;
      }
      const b = st.boat;
      if (b.status !== 'docked') {
        const rem = b.status === 'away' ? Math.max(1, Math.ceil((b.returnAt - Date.now()) / 1000)) : 3;
        this.elModalBody.innerHTML = `<div class="panel-box">Thuyền đang vận chuyển trên sông. Chuyến tiếp theo cập bến sau khoảng <strong>${rem} giây</strong>.</div>`;
        return;
      }
      const allFilled = b.crates.every((c) => c.filled);
      this.elModalBody.innerHTML = `
        <div class="stack">
          ${b.crates.map((c, i) => `<div class="card-row">
            <div class="req-row">${this.iconImg(ITEMS[c.itemId].icon, 'tile-ico')}<div><strong>Thùng #${i + 1}: ${esc(ITEMS[c.itemId].name)} x${c.qty}</strong><div class="sub">Kho: ${this.engine.inventory.count(c.itemId)} · +${c.rewardCoins} Xu, +${c.rewardXp} XP</div></div></div>
            <button class="hd-btn ${c.filled ? 'disabled' : 'green'} sm" data-crate="${c.id}" ${c.filled ? 'disabled' : ''}>${c.filled ? 'Đã nạp' : 'Nạp hàng'}</button>
          </div>`).join('')}
        </div>
        <div class="modal-foot"><button class="hd-btn ${allFilled ? 'gold' : 'disabled'}" id="btn-boat-go" ${allFilled ? '' : 'disabled'}>Cho Thuyền Khởi Hành (+160 Xu, +40 XP)</button></div>
      `;
      this.elModalBody.querySelectorAll('[data-crate]').forEach((btn) => btn.addEventListener('click', () => { this.engine.boat.fillCrate(btn.dataset.crate); this.renderModal(); }));
      document.getElementById('btn-boat-go')?.addEventListener('click', () => { this.engine.boat.depart(); this.closeModal(); });
    } else if (type === 'shop') {
      this.elModalTitle.textContent = 'Quầy Bán Nông Sản Ven Đường (Khách hàng NPC)';
      const sellable = Object.entries(st.inv).filter(([id, q]) => q > 0 && ITEMS[id]);
      const selId = sellable[0]?.[0] || '';
      const selMeta = ITEMS[selId];
      this.elModalBody.innerHTML = `
        <div class="panel-box">
          <div class="sub" style="margin-bottom:6px">Chế độ cục bộ: người mua là <strong>Khách hàng NPC</strong> (giao dịch trực tuyến sẽ mở khi kết nối backend).</div>
          <div class="row-gap">
            <select id="sh-item" class="inp">${sellable.map(([id, q]) => `<option value="${id}">${esc(ITEMS[id].name)} (có ${q})</option>`).join('') || '<option value="">Kho trống</option>'}</select>
            <input id="sh-qty" class="inp sm" type="number" min="1" max="10" value="1" title="Số lượng" />
            <input id="sh-price" class="inp sm" type="number" min="${selMeta?.sellMin || 1}" max="${selMeta?.sellMax || 100}" value="${selMeta?.basePrice || 5}" title="Đơn giá Xu" />
          </div>
          <div class="sub" id="sh-range" style="margin-top:4px">${selMeta ? `Khoảng giá hợp lệ: ${selMeta.sellMin} – ${selMeta.sellMax} Xu / đơn vị` : ''}</div>
        </div>
        <div class="stack">
          ${st.shopSlots.map((sl, i) => !sl
            ? `<div class="card-row"><strong>Ô trưng bày #${i + 1} (Trống)</strong><button class="hd-btn green sm" data-list="${i}">Đăng bán</button></div>`
            : `<div class="card-row"><div class="req-row">${this.iconImg(ITEMS[sl.itemId].icon, 'chip-ico')}<div><strong>${esc(ITEMS[sl.itemId].name)} x${sl.qty}</strong><div class="sub">${sl.totalPrice} Xu · ${sl.sold ? `Đã bán cho ${sl.buyerName}` : 'Đang chờ khách NPC...'}</div></div></div>${sl.sold ? `<button class="hd-btn gold sm" data-claim="${i}">Nhận ${sl.totalPrice} Xu</button>` : '<span class="sub">Đang bày</span>'}</div>`
          ).join('')}
        </div>
      `;
      const selEl = document.getElementById('sh-item');
      selEl?.addEventListener('change', () => {
        const m = ITEMS[selEl.value];
        const pr = document.getElementById('sh-price');
        const rg = document.getElementById('sh-range');
        if (m && pr && rg) { pr.min = m.sellMin; pr.max = m.sellMax; pr.value = m.basePrice; rg.textContent = `Khoảng giá hợp lệ: ${m.sellMin} – ${m.sellMax} Xu / đơn vị`; }
      });
      this.elModalBody.querySelectorAll('[data-list]').forEach((b) => b.addEventListener('click', () => {
        const id = document.getElementById('sh-item')?.value;
        const q = parseInt(document.getElementById('sh-qty')?.value || '1', 10);
        const p = parseInt(document.getElementById('sh-price')?.value || '5', 10);
        if (id) { this.engine.shop.listItem(Number(b.dataset.list), id, q, p); this.renderModal(); }
      }));
      this.elModalBody.querySelectorAll('[data-claim]').forEach((b) => b.addEventListener('click', () => { this.engine.shop.claim(Number(b.dataset.claim)); this.renderModal(); }));
    } else if (type === 'settings') {
      const authInfo = this.engine.auth.getStatus();
      this.elModalTitle.textContent = 'Cài Đặt Farmers Foundation 1.0';
      this.elModalBody.innerHTML = `
        <div class="panel-box">
          <strong>Tài khoản & Lưu dữ liệu</strong>
          <div class="sub" style="margin-top:4px">${esc(authInfo.note)}</div>
        </div>
        <div class="modal-foot">
          <button class="hd-btn red" id="btn-reset">Khởi tạo lại nông trại</button>
        </div>
      `;
      document.getElementById('btn-reset')?.addEventListener('click', () => { if (confirm('Xóa tiến trình hiện tại và chơi lại từ đầu?')) { this.engine.reset(); this.closeModal(); } });
    }
  }
}
