/**
 * Roadside Stall Shop System — Local NPC Buyers (clearly distinguished from online players).
 * Supports selecting item, quantity, valid price range [sellMin..sellMax], listing, and claiming coins.
 */
import { ITEMS } from '../config/content.js';

export class ShopSystem {
  constructor(engine) {
    this.engine = engine;
  }

  listItem(slotIdx, itemId, qty, unitPrice) {
    const slots = this.engine.state.shopSlots;
    const meta = ITEMS[itemId];
    if (!meta || slotIdx < 0 || slotIdx >= slots.length || slots[slotIdx]) return false;
    const clampedUnit = Math.max(meta.sellMin, Math.min(meta.sellMax, Math.round(unitPrice)));
    const q = Math.max(1, Math.min(10, Math.floor(qty)));
    if (!this.engine.inventory.consume(itemId, q)) {
      this.engine.notify('Không đủ số lượng trong kho để đăng bán.', 'warn');
      return false;
    }
    slots[slotIdx] = {
      itemId,
      qty: q,
      totalPrice: clampedUnit * q,
      sold: false,
      buyerType: 'NPC',
      buyerName: 'Khách hàng NPC',
      buyAt: Date.now() + 9000 + Math.floor(Math.random() * 6000),
    };
    this.engine.save();
    this.engine.notify(`Đã đăng ${q} ${meta.name} giá ${clampedUnit * q} Xu lên quầy.`, 'good');
    this.engine.emit({ type: 'hud' });
    return true;
  }

  claim(slotIdx) {
    const sl = this.engine.state.shopSlots[slotIdx];
    if (!sl || !sl.sold) return false;
    this.engine.economy.addCoins(sl.totalPrice);
    this.engine.state.shopSlots[slotIdx] = null;
    this.engine.save();
    this.engine.notify(`Thu +${sl.totalPrice} Xu từ ${sl.buyerName}.`, 'good');
    this.engine.emit({ type: 'hud' });
    return true;
  }

  tick(now) {
    let changed = false;
    for (const sl of this.engine.state.shopSlots) {
      if (sl && !sl.sold && now >= sl.buyAt) {
        sl.sold = true;
        changed = true;
      }
    }
    return changed;
  }
}
