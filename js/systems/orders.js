/**
 * Orders & Delivery Truck System — Single payout lock, valid road route, animated truck departure & return.
 */
import { ITEMS } from '../config/content.js';

const CUSTOMERS = ['Tiệm Bánh Làng', 'Chợ Sáng', 'Trường Học', 'Quán Cà Phê Đồi', 'Gia Đình Bác Ba'];

export class OrdersSystem {
  constructor(engine) {
    this.engine = engine;
  }

  generateOrder() {
    const lv = this.engine.state.level;
    const pool = Object.values(ITEMS).filter(
      (it) => it.unlockLevel <= lv && ['crop', 'animal_good', 'product'].includes(it.kind)
    );
    const req = {};
    const numItems = Math.min(pool.length, 1 + (Math.random() > 0.45 ? 1 : 0));
    let val = 0;
    for (let i = 0; i < numItems; i++) {
      const it = pool[Math.floor(Math.random() * pool.length)];
      const qty = it.kind === 'crop' ? 2 + Math.floor(Math.random() * 3) : 1 + Math.floor(Math.random() * 2);
      req[it.id] = (req[it.id] || 0) + qty;
      val += it.basePrice * qty;
    }
    return {
      id: `ord_${Date.now()}_${Math.floor(Math.random() * 9999)}`,
      customer: CUSTOMERS[Math.floor(Math.random() * CUSTOMERS.length)],
      req,
      rewardCoins: Math.round(val * 1.35),
      rewardXp: Math.max(10, Math.round(val * 0.3)),
      dispatched: false,
    };
  }

  ensureOrders() {
    while (this.engine.state.orders.length < 4) {
      this.engine.state.orders.push(this.generateOrder());
    }
  }

  dispatch(orderId) {
    const st = this.engine.state;
    if (st.truck.active) {
      this.engine.notify('Xe giao hàng đang trên đường giao đơn trước.', 'info');
      return false;
    }
    const idx = st.orders.findIndex((o) => o.id === orderId);
    if (idx === -1) return false;
    const ord = st.orders[idx];
    if (ord.dispatched) return false; // Strict anti-double-reward guard!
    if (!this.engine.inventory.consumeAll(ord.req)) {
      this.engine.notify('Chưa đủ hàng trong kho để giao đơn này.', 'warn');
      return false;
    }
    ord.dispatched = true;
    st.orders.splice(idx, 1);
    st.orders.push(this.generateOrder());

    const now = Date.now();
    st.truck = {
      active: true,
      startedAt: now,
      durationMs: 6500,
      pendingCoins: ord.rewardCoins,
      pendingXp: ord.rewardXp,
      paid: false,
    };
    this.engine.save();
    this.engine.emit({ type: 'truck_departed', order: ord });
    return true;
  }

  trash(orderId) {
    const st = this.engine.state;
    const idx = st.orders.findIndex((o) => o.id === orderId);
    if (idx === -1) return false;
    st.orders[idx] = this.generateOrder();
    this.engine.save();
    this.engine.emit({ type: 'hud' });
    return true;
  }

  tick(now) {
    const tr = this.engine.state.truck;
    if (!tr || !tr.active) return false;
    if (now - tr.startedAt >= tr.durationMs) {
      if (!tr.paid) {
        tr.paid = true;
        this.engine.economy.addCoins(tr.pendingCoins);
        this.engine.progression.addXp(tr.pendingXp);
        this.engine.notify(`Xe giao hàng đã trở về: +${tr.pendingCoins} Xu, +${tr.pendingXp} XP.`, 'good');
      }
      tr.active = false;
      this.engine.save();
      this.engine.emit({ type: 'truck_returned' });
      return true;
    }
    return false;
  }
}
