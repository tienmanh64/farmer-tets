/**
 * Production System — 4 Foundation Machines (Feed Mill, Bakery, Dairy, Sugar Mill).
 * Single ingredient deduction, offline-safe queue timer, and verified supply-chain recipes.
 */
import { MACHINE_MAP, RECIPE_MAP } from '../config/content.js';

export class ProductionSystem {
  constructor(engine) {
    this.engine = engine;
  }

  buyMachine(machineId) {
    const meta = MACHINE_MAP[machineId];
    if (!meta) return false;
    if (meta.unlockLevel > this.engine.state.level) {
      this.engine.notify(`${meta.name} mở khóa ở Cấp ${meta.unlockLevel}.`, 'warn');
      return false;
    }
    if (this.engine.state.machines.some((m) => m.machineId === machineId)) {
      this.engine.notify(`Bạn đã xây ${meta.name}.`, 'info');
      return false;
    }
    if (!this.engine.economy.spendCoins(meta.cost)) {
      this.engine.notify(`Cần ${meta.cost} Xu để xây ${meta.name}.`, 'warn');
      return false;
    }
    const spots = { feed_mill: [11, 10], bakery: [13.5, 10], dairy: [11, 12.5], sugar_mill: [13.5, 12.5] };
    const [gx, gy] = spots[machineId] || [12, 11];
    this.engine.state.machines.push({
      id: `mach_${machineId}`,
      machineId,
      gx,
      gy,
      slots: meta.defaultSlots,
      queue: [],
      ready: [],
    });
    this.engine.save();
    this.engine.notify(`Đã xây dựng ${meta.name}.`, 'good');
    this.engine.emit({ type: 'hud' });
    return true;
  }

  enqueue(machineId, recipeId) {
    const m = this.engine.state.machines.find((x) => x.id === machineId);
    const rec = RECIPE_MAP[recipeId];
    if (!m || !rec || rec.machineId !== m.machineId) return false;
    if (rec.unlockLevel > this.engine.state.level) {
      this.engine.notify(`${rec.name} mở khóa ở Cấp ${rec.unlockLevel}.`, 'warn');
      return false;
    }
    if (m.queue.length >= m.slots) {
      this.engine.notify(`Hàng đợi đã đầy (${m.slots}/${m.slots}).`, 'warn');
      return false;
    }
    // Deduct ingredients strictly once
    if (!this.engine.inventory.consumeAll(rec.ingredients)) {
      this.engine.notify(`Không đủ nguyên liệu để làm ${rec.name}.`, 'warn');
      return false;
    }
    const now = Date.now();
    const startAt = m.queue.length === 0 ? now : m.queue[m.queue.length - 1].finishAt;
    m.queue.push({ recipeId: rec.id, startedAt: startAt, finishAt: startAt + rec.timeSec * 1000, timeSec: rec.timeSec });
    this.engine.save();
    this.engine.emit({ type: 'production_started', machine: m, recipe: rec });
    return true;
  }

  collect(machineId) {
    const m = this.engine.state.machines.find((x) => x.id === machineId);
    if (!m || !m.ready.length) return false;
    let total = 0;
    while (m.ready.length) {
      const rec = RECIPE_MAP[m.ready[0]];
      if (!this.engine.inventory.add(rec.id, rec.yieldQty)) break;
      m.ready.shift();
      this.engine.progression.addXp(rec.xp);
      total += rec.yieldQty;
    }
    if (!total) return false;
    this.engine.save();
    this.engine.emit({ type: 'production_collected', machine: m, count: total });
    return true;
  }

  tick(now) {
    let changed = false;
    for (const m of this.engine.state.machines) {
      while (m.queue.length && now >= m.queue[0].finishAt) {
        const done = m.queue.shift();
        m.ready.push(done.recipeId);
        changed = true;
      }
    }
    return changed;
  }
}
