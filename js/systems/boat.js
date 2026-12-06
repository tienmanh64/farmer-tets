/**
 * Boat System — River pier starts locked, unlocks at Level 4.
 * Flow: docked -> 3 crates -> fill -> depart on river -> reward -> return.
 */
import { ITEMS } from '../config/content.js';

export const BOAT_UNLOCK_LEVEL = 4;

export class BoatSystem {
  constructor(engine) {
    this.engine = engine;
  }

  isUnlocked() {
    return this.engine.state.level >= BOAT_UNLOCK_LEVEL;
  }

  generateCrates() {
    const lv = this.engine.state.level;
    const pool = Object.values(ITEMS).filter(
      (it) => it.unlockLevel <= lv && ['crop', 'animal_good', 'product'].includes(it.kind)
    );
    return [0, 1, 2].map((i) => {
      const it = pool[Math.floor(Math.random() * pool.length)];
      const qty = it.kind === 'crop' ? 3 : 1;
      return {
        id: `crate_${Date.now()}_${i}`,
        itemId: it.id,
        qty,
        filled: false,
        rewardCoins: Math.round(it.basePrice * qty * 1.4),
        rewardXp: Math.max(10, Math.round(it.basePrice * qty * 0.3)),
      };
    });
  }

  ensureDockedCrates() {
    if (!this.isUnlocked()) return;
    const b = this.engine.state.boat;
    if (b.status === 'locked') {
      b.status = 'docked';
      b.crates = this.generateCrates();
    } else if (b.status === 'docked' && !b.crates.length) {
      b.crates = this.generateCrates();
    }
  }

  fillCrate(crateId) {
    if (!this.isUnlocked()) return false;
    const b = this.engine.state.boat;
    if (b.status !== 'docked') return false;
    const c = b.crates.find((x) => x.id === crateId);
    if (!c || c.filled) return false;
    if (!this.engine.inventory.consume(c.itemId, c.qty)) {
      this.engine.notify(`Thiếu ${ITEMS[c.itemId]?.name} để nạp thùng hàng.`, 'warn');
      return false;
    }
    c.filled = true;
    this.engine.economy.addCoins(c.rewardCoins);
    this.engine.progression.addXp(c.rewardXp);
    this.engine.save();
    this.engine.notify(`Đã nạp thùng hàng: +${c.rewardCoins} Xu, +${c.rewardXp} XP.`, 'good');
    this.engine.emit({ type: 'hud' });
    return true;
  }

  depart() {
    const b = this.engine.state.boat;
    if (!this.isUnlocked() || b.status !== 'docked') return false;
    if (!b.crates.every((c) => c.filled)) {
      this.engine.notify('Cần nạp đủ 3 thùng hàng trước khi cho thuyền khởi hành.', 'warn');
      return false;
    }
    this.engine.economy.addCoins(160);
    this.engine.progression.addXp(40);
    b.status = 'departing';
    b.stateAt = Date.now();
    b.crates = [];
    this.engine.save();
    this.engine.notify('Thuyền đã khởi hành! Thưởng hoàn thành +160 Xu, +40 XP.', 'good');
    this.engine.emit({ type: 'boat_departed' });
    return true;
  }

  tick(now) {
    if (!this.isUnlocked()) return false;
    this.ensureDockedCrates();
    const b = this.engine.state.boat;
    if (b.status === 'departing' && now - b.stateAt >= 5000) {
      b.status = 'away';
      b.returnAt = now + 20000;
      this.engine.save();
      return true;
    }
    if (b.status === 'away' && now >= b.returnAt) {
      b.status = 'arriving';
      b.stateAt = now;
      this.engine.save();
      return true;
    }
    if (b.status === 'arriving' && now - b.stateAt >= 5000) {
      b.status = 'docked';
      b.crates = this.generateCrates();
      this.engine.save();
      this.engine.notify('Thuyền chở hàng đã cập bến mới.', 'info');
      this.engine.emit({ type: 'hud' });
      return true;
    }
    return false;
  }
}
