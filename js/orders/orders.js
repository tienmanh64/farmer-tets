/**
 * Truck Order Board System (Section 08)
 * Unlocked items only, single stock deduction, animated truck with driver along road,
 * strict one-time reward claim, automatic return trip.
 */
import { ALL_ITEMS, getUnlockedItems } from '../config/content.js';

export class OrdersSystem {
  constructor(state, inventory, economy, progression, bus) {
    this.state = state;
    this.inventory = inventory;
    this.economy = economy;
    this.progression = progression;
    this.bus = bus;
  }

  ensureOrders() {
    while (this.state.orders.length < 4) {
      this.state.orders.push(this.generateOrder());
    }
  }

  generateOrder() {
    const unlocked = getUnlockedItems(this.state.level, this.state).filter(i => i.category !== 'feed');
    const pool = unlocked.length ? unlocked : [ALL_ITEMS.wheat, ALL_ITEMS.corn];
    const reqCount = Math.min(pool.length, Math.random() < 0.55 ? 2 : 1);
    const picked = [];
    const used = new Set();
    while (picked.length < reqCount) {
      const item = pool[Math.floor(Math.random() * pool.length)];
      if (used.has(item.id)) continue;
      used.add(item.id);
      const qty = item.category === 'crop' ? (2 + Math.floor(Math.random() * 4)) : (1 + Math.floor(Math.random() * 2));
      picked.push({ itemId: item.id, qty });
    }
    let coinSum = 0;
    for (const r of picked) coinSum += (ALL_ITEMS[r.itemId]?.basePrice || 10) * r.qty;
    const bonusMult = this.state.level >= 14 ? 1.35 : 1.25;
    const coins = Math.max(12, Math.round(coinSum * bonusMult));
    const xp = Math.max(6, Math.round(coinSum * 0.35));
    const buyers = ['Tiệm Bánh Làng', 'Chợ Sáng Ven Sông', 'Quán Cà Phê Đồi Thông', 'Nhà Hàng Đồng Quê', 'Cửa Hàng Nông Sản'];
    return {
      id: `ord_${Date.now()}_${Math.floor(Math.random() * 9999)}`,
      customer: buyers[Math.floor(Math.random() * buyers.length)],
      requirements: picked,
      coins,
      xp
    };
  }

  canFulfill(order) {
    return order.requirements.every(r => this.inventory.has(r.itemId, r.qty));
  }

  dispatchOrder(orderId, now = Date.now()) {
    const truck = this.state.truck;
    if (truck.status !== 'idle') {
      return { ok: false, reason: 'Xe tải đang trên đường giao hàng, hãy đợi xe quay về.' };
    }
    const idx = this.state.orders.findIndex(o => o.id === orderId);
    if (idx < 0) return { ok: false, reason: 'Không tìm thấy đơn hàng.' };
    const order = this.state.orders[idx];
    if (!this.canFulfill(order)) return { ok: false, reason: 'Chưa đủ sản phẩm trong kho.' };

    // Deduct stock once
    for (const r of order.requirements) this.inventory.consume(r.itemId, r.qty);
    this.state.orders.splice(idx, 1);
    this.ensureOrders();

    truck.status = 'delivering';
    truck.departedAt = now;
    truck.tripDurationSec = 10;
    truck.pendingCoins = order.coins;
    truck.pendingXp = order.xp;
    truck.rewardClaimed = false;
    truck.progress = 0;
    this.bus.emit('orders:dispatched', { order, truck });
    return { ok: true, order };
  }

  trashOrder(orderId) {
    const idx = this.state.orders.findIndex(o => o.id === orderId);
    if (idx < 0) return { ok: false };
    this.state.orders.splice(idx, 1);
    this.ensureOrders();
    this.bus.emit('orders:updated');
    return { ok: true };
  }

  update(now = Date.now()) {
    const truck = this.state.truck;
    if (truck.status === 'delivering') {
      const elapsed = (now - truck.departedAt) / 1000;
      const half = truck.tripDurationSec / 2;
      if (elapsed < half) {
        truck.progress = Math.min(1, elapsed / half);
      } else {
        truck.status = 'returning';
        truck.progress = 1;
      }
    }
    if (truck.status === 'returning') {
      const elapsed = (now - truck.departedAt) / 1000;
      const half = truck.tripDurationSec / 2;
      const backRatio = (elapsed - half) / half;
      if (backRatio >= 1) {
        truck.status = 'reward_ready';
        truck.progress = 0;
        this.bus.emit('orders:truckReturned', truck);
      } else {
        truck.progress = Math.max(0, 1 - backRatio);
      }
    }
  }

  claimTruckReward() {
    const truck = this.state.truck;
    if (truck.status !== 'reward_ready' || truck.rewardClaimed) {
      return { ok: false, reason: 'Không có phần thưởng xe tải để nhận.' };
    }
    truck.rewardClaimed = true;
    const coins = truck.pendingCoins;
    const xp = truck.pendingXp;
    truck.pendingCoins = 0;
    truck.pendingXp = 0;
    truck.status = 'idle';
    this.economy.addCoins(coins);
    this.progression.addXp(xp);
    this.bus.emit('orders:rewardClaimed', { coins, xp });
    return { ok: true, coins, xp };
  }
}
