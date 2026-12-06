/**
 * Inventory System — Silo & Barn (Section 07)
 * Single source of truth for all crops, animal products, feeds, goods, and materials.
 * Strict overflow protection: never silently drops items when storage is full.
 */
import { ALL_ITEMS } from '../config/content.js';

export class InventorySystem {
  constructor(state, bus) {
    this.state = state;
    this.bus = bus;
  }

  getStorageType(itemId) {
    return ALL_ITEMS[itemId]?.storage || 'barn';
  }

  getUsed(type) {
    let total = 0;
    for (const [id, qty] of Object.entries(this.state.inventory)) {
      if (qty > 0 && this.getStorageType(id) === type) total += qty;
    }
    return total;
  }

  getCapacity(type) {
    return type === 'silo' ? this.state.siloCapacity : this.state.barnCapacity;
  }

  getFreeSpace(type) {
    return Math.max(0, this.getCapacity(type) - this.getUsed(type));
  }

  getCount(itemId) {
    return this.state.inventory[itemId] || 0;
  }

  canAdd(itemId, qty = 1) {
    const type = this.getStorageType(itemId);
    return this.getFreeSpace(type) >= qty;
  }

  add(itemId, qty = 1) {
    if (qty <= 0) return { ok: true, added: 0 };
    const type = this.getStorageType(itemId);
    if (this.getFreeSpace(type) < qty) {
      const label = type === 'silo' ? 'Silo' : 'Nhà kho';
      return { ok: false, reason: `${label} đã đầy (${this.getUsed(type)}/${this.getCapacity(type)})! Hãy bán bớt hoặc nâng cấp.` };
    }
    this.state.inventory[itemId] = (this.state.inventory[itemId] || 0) + qty;
    this.bus.emit('inventory:changed', { itemId, delta: qty });
    return { ok: true, added: qty };
  }

  has(itemId, qty = 1) {
    return this.getCount(itemId) >= qty;
  }

  hasAll(reqMap) {
    for (const [id, qty] of Object.entries(reqMap)) {
      if (!this.has(id, qty)) return false;
    }
    return true;
  }

  consume(itemId, qty = 1) {
    if (!this.has(itemId, qty)) return false;
    this.state.inventory[itemId] -= qty;
    if (this.state.inventory[itemId] <= 0) delete this.state.inventory[itemId];
    this.bus.emit('inventory:changed', { itemId, delta: -qty });
    return true;
  }

  consumeAll(reqMap) {
    if (!this.hasAll(reqMap)) return false;
    for (const [id, qty] of Object.entries(reqMap)) {
      this.consume(id, qty);
    }
    return true;
  }

  getUpgradeCost(type) {
    const cap = this.getCapacity(type);
    const tier = Math.max(1, Math.floor((cap - 50) / 25) + 1);
    return { coins: tier * 120, nail: tier, plank: tier, bonus: 25 };
  }

  upgrade(type, economy) {
    const cost = this.getUpgradeCost(type);
    if (!economy.canAffordCoins(cost.coins)) {
      return { ok: false, reason: `Cần ${cost.coins} xu để nâng cấp.` };
    }
    if (!this.has('nail', cost.nail) || !this.has('plank', cost.plank)) {
      return { ok: false, reason: `Cần ${cost.nail} Đinh và ${cost.plank} Ván gỗ.` };
    }
    economy.spendCoins(cost.coins);
    this.consume('nail', cost.nail);
    this.consume('plank', cost.plank);
    if (type === 'silo') this.state.siloCapacity += cost.bonus;
    else this.state.barnCapacity += cost.bonus;
    this.bus.emit('inventory:changed', { upgraded: type });
    return { ok: true, newCapacity: this.getCapacity(type) };
  }
}
