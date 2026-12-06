/**
 * Roadside Shop System (Section 10)
 * Pick item, quantity, price, list for sale, collect coins.
 * Local NPC customers walk to the stall, inspect, buy, and leave.
 */
import { ALL_ITEMS } from '../config/content.js';

export class ShopSystem {
  constructor(state, inventory, economy, bus) {
    this.state = state;
    this.inventory = inventory;
    this.economy = economy;
    this.bus = bus;
  }

  getSlotCount() {
    return this.state.level >= 8 ? 6 : 4;
  }

  ensureSlots() {
    const target = this.getSlotCount();
    while (this.state.shopSlots.length < target) this.state.shopSlots.push(null);
  }

  listItem(slotIdx, itemId, qty, unitPrice) {
    this.ensureSlots();
    if (slotIdx < 0 || slotIdx >= this.state.shopSlots.length) return { ok: false, reason: 'Ô bán không hợp lệ.' };
    if (this.state.shopSlots[slotIdx]) return { ok: false, reason: 'Ô này đang có hàng.' };
    const item = ALL_ITEMS[itemId];
    if (!item) return { ok: false, reason: 'Sản phẩm không hợp lệ.' };
    qty = Math.max(1, Math.min(10, Math.floor(qty)));
    const clampedUnit = Math.max(item.sellMin || 1, Math.min(item.sellMax || item.basePrice * 2, Math.round(unitPrice)));
    if (!this.inventory.consume(itemId, qty)) {
      return { ok: false, reason: `Không đủ ${item.name} trong kho.` };
    }
    this.state.shopSlots[slotIdx] = {
      id: `slot_${slotIdx}_${Date.now()}`,
      itemId,
      qty,
      totalPrice: clampedUnit * qty,
      listedAt: Date.now(),
      sold: false,
      buyerName: null
    };
    this.bus.emit('shop:listed', { slotIdx });
    return { ok: true };
  }

  buyOldestByNpc(now = Date.now()) {
    const idx = this.state.shopSlots.findIndex(s => s && !s.sold);
    if (idx < 0) return false;
    const slot = this.state.shopSlots[idx];
    slot.sold = true;
    slot.soldAt = now;
    slot.buyerName = 'Khách làng bên';
    this.bus.emit('shop:sold', { slotIdx: idx, slot });
    return true;
  }

  collectSlot(slotIdx) {
    const slot = this.state.shopSlots[slotIdx];
    if (!slot || !slot.sold) return { ok: false, reason: 'Ô hàng chưa bán được.' };
    const coins = slot.totalPrice;
    this.state.shopSlots[slotIdx] = null;
    this.economy.addCoins(coins);
    this.bus.emit('shop:collected', { slotIdx, coins });
    return { ok: true, coins };
  }
}
