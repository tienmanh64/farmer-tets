/**
 * Unified Inventory Manager — Single source of truth for Silo (crops) & Barn (goods/feed/materials).
 */
import { ITEMS } from '../config/content.js';

export class InventorySystem {
  constructor(engine) {
    this.engine = engine;
  }

  getUsed(storageType) {
    let total = 0;
    for (const [id, qty] of Object.entries(this.engine.state.inv)) {
      if (qty > 0 && ITEMS[id]?.storage === storageType) total += qty;
    }
    return total;
  }

  getCap(storageType) {
    return storageType === 'silo' ? this.engine.state.siloCap : this.engine.state.barnCap;
  }

  count(itemId) {
    return this.engine.state.inv[itemId] || 0;
  }

  canAdd(itemId, qty = 1) {
    const meta = ITEMS[itemId];
    if (!meta || qty <= 0) return false;
    return this.getUsed(meta.storage) + qty <= this.getCap(meta.storage);
  }

  add(itemId, qty = 1) {
    const meta = ITEMS[itemId];
    if (!meta || qty <= 0) return false;
    if (!this.canAdd(itemId, qty)) {
      const label = meta.storage === 'silo' ? 'Silo (Kho nông sản)' : 'Nhà kho (Barn)';
      this.engine.notify(`${label} đã đầy! Hãy bán bớt hoặc nâng cấp sức chứa.`, 'warn');
      return false;
    }
    this.engine.state.inv[itemId] = (this.engine.state.inv[itemId] || 0) + qty;
    return true;
  }

  has(requirements) {
    return Object.entries(requirements).every(([id, q]) => this.count(id) >= q);
  }

  consume(itemId, qty = 1) {
    if (this.count(itemId) < qty) return false;
    this.engine.state.inv[itemId] -= qty;
    if (this.engine.state.inv[itemId] <= 0) delete this.engine.state.inv[itemId];
    return true;
  }

  consumeAll(requirements) {
    if (!this.has(requirements)) return false;
    for (const [id, q] of Object.entries(requirements)) this.consume(id, q);
    return true;
  }

  getUpgradeCost(storageType) {
    const lv = storageType === 'silo' ? this.engine.state.siloLevel : this.engine.state.barnLevel;
    const reqQty = lv;
    const mats = storageType === 'silo'
      ? { nail: reqQty, screw: reqQty, wood_panel: reqQty }
      : { bolt: reqQty, plank: reqQty, duct_tape: reqQty };
    return { mats, coins: lv * 80, addCap: 25 };
  }

  upgrade(storageType) {
    const { mats, coins, addCap } = this.getUpgradeCost(storageType);
    if (!this.engine.economy.canSpendCoins(coins)) {
      this.engine.notify(`Cần ${coins} Xu để nâng cấp kho!`, 'warn');
      return false;
    }
    if (!this.has(mats)) {
      this.engine.notify('Chưa đủ vật liệu nâng cấp kho!', 'warn');
      return false;
    }
    this.engine.economy.spendCoins(coins);
    this.consumeAll(mats);
    if (storageType === 'silo') {
      this.engine.state.siloCap += addCap;
      this.engine.state.siloLevel += 1;
    } else {
      this.engine.state.barnCap += addCap;
      this.engine.state.barnLevel += 1;
    }
    this.engine.save();
    this.engine.notify(`Đã nâng cấp ${storageType === 'silo' ? 'Silo' : 'Nhà kho'} (+${addCap} sức chứa)!`, 'good');
    this.engine.emit({ type: 'hud' });
    return true;
  }
}
