/**
 * River Boat Delivery System (Section 09)
 * Real functional dock & boat: arrival, crate filling from inventory, progress bar,
 * departure confirmation, river navigation with waves & captain, transit timer,
 * one-time reward claim, and automatic return.
 */
import { ALL_ITEMS, getUnlockedItems } from '../config/content.js';

export class BoatSystem {
  constructor(state, inventory, economy, progression, bus) {
    this.state = state;
    this.inventory = inventory;
    this.economy = economy;
    this.progression = progression;
    this.bus = bus;
  }

  isUnlocked() {
    return this.state.level >= 4 || this.state.boat.unlocked;
  }

  unlockIfEligible() {
    if (this.state.level >= 4 && !this.state.boat.unlocked) {
      this.state.boat.unlocked = true;
      this.spawnNewBoatOrder();
    }
  }

  spawnNewBoatOrder() {
    const unlocked = getUnlockedItems(this.state.level, this.state).filter(i => i.category !== 'feed');
    const pool = unlocked.length ? unlocked : [ALL_ITEMS.wheat, ALL_ITEMS.corn];
    const crates = [];
    for (let i = 0; i < 3; i++) {
      const item = pool[Math.floor(Math.random() * pool.length)];
      const qty = item.category === 'crop' ? 4 : 2;
      const base = (item.basePrice || 12) * qty;
      crates.push({
        id: `crate_${i}_${Date.now()}`,
        itemId: item.id,
        qty,
        filled: false,
        coins: Math.round(base * 1.2),
        xp: Math.max(5, Math.round(base * 0.3))
      });
    }
    this.state.boat.status = 'docked';
    this.state.boat.crates = crates;
    this.state.boat.bonusCoins = 60 + this.state.level * 12;
    this.state.boat.bonusXp = 25 + this.state.level * 5;
    this.state.boat.rewardClaimed = false;
    this.state.boat.riverX = 0;
  }

  fillCrate(crateId) {
    const boat = this.state.boat;
    if (!this.isUnlocked()) return { ok: false, reason: 'Mở khóa Bến thuyền ở Cấp 4.' };
    if (boat.status !== 'docked') return { ok: false, reason: 'Thuyền chưa cập bến.' };
    const crate = boat.crates.find(c => c.id === crateId);
    if (!crate || crate.filled) return { ok: false, reason: 'Thùng hàng đã được nạp.' };
    if (!this.inventory.consume(crate.itemId, crate.qty)) {
      return { ok: false, reason: `Không đủ ${ALL_ITEMS[crate.itemId]?.name || crate.itemId}.` };
    }
    crate.filled = true;
    this.economy.addCoins(crate.coins);
    this.progression.addXp(crate.xp);
    this.bus.emit('boat:crateFilled', crate);
    return { ok: true, crate };
  }

  getFillProgress() {
    const crates = this.state.boat.crates || [];
    if (!crates.length) return { filled: 0, total: 0, ratio: 0 };
    const filled = crates.filter(c => c.filled).length;
    return { filled, total: crates.length, ratio: filled / crates.length };
  }

  depart(now = Date.now()) {
    const boat = this.state.boat;
    if (!this.isUnlocked() || boat.status !== 'docked') {
      return { ok: false, reason: 'Thuyền chưa sẵn sàng khởi hành.' };
    }
    const prog = this.getFillProgress();
    if (prog.filled === 0) {
      return { ok: false, reason: 'Hãy nạp ít nhất 1 thùng hàng trước khi cho thuyền rời bến.' };
    }
    const allFilled = prog.filled === prog.total;
    boat.status = 'sailing';
    boat.departedAt = now;
    boat.transitSec = this.state.level >= 12 ? 16 : 20;
    boat.pendingBonusCoins = allFilled ? boat.bonusCoins : 0;
    boat.pendingBonusXp = allFilled ? boat.bonusXp : 0;
    boat.rewardClaimed = false;
    this.bus.emit('boat:departed', boat);
    return { ok: true, allFilled };
  }

  update(now = Date.now()) {
    this.unlockIfEligible();
    const boat = this.state.boat;
    if (!this.isUnlocked()) return;
    if (boat.status === 'docked' && (!boat.crates || boat.crates.length === 0)) {
      this.spawnNewBoatOrder();
    }
    if (boat.status === 'sailing') {
      const elapsed = (now - boat.departedAt) / 1000;
      const half = boat.transitSec / 2;
      if (elapsed < half) {
        boat.riverX = Math.min(1, elapsed / half);
      } else if (elapsed < boat.transitSec) {
        boat.riverX = Math.max(0, 1 - (elapsed - half) / half);
      } else {
        boat.riverX = 0;
        if (boat.pendingBonusCoins > 0 && !boat.rewardClaimed) {
          boat.status = 'reward_ready';
          this.bus.emit('boat:rewardReady', boat);
        } else {
          this.spawnNewBoatOrder();
          this.bus.emit('boat:arrived', boat);
        }
      }
    }
  }

  claimReward() {
    const boat = this.state.boat;
    if (boat.status !== 'reward_ready' || boat.rewardClaimed) {
      return { ok: false, reason: 'Không có thưởng chuyến thuyền để nhận.' };
    }
    boat.rewardClaimed = true;
    const coins = boat.pendingBonusCoins;
    const xp = boat.pendingBonusXp;
    boat.pendingBonusCoins = 0;
    boat.pendingBonusXp = 0;
    this.economy.addCoins(coins);
    this.progression.addXp(xp);
    this.spawnNewBoatOrder();
    this.bus.emit('boat:rewardClaimed', { coins, xp });
    return { ok: true, coins, xp };
  }
}
