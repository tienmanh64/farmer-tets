/**
 * Production System (Section 06)
 * 4 machines: feed_mill, bakery, dairy, sugar_mill.
 * Queue management, single ingredient deduction, offline timestamp processing,
 * safe output collection into Barn.
 */
import { MACHINE_MAP } from '../config/content.js';

export class ProductionSystem {
  constructor(state, inventory, progression, bus) {
    this.state = state;
    this.inventory = inventory;
    this.progression = progression;
    this.bus = bus;
  }

  getRecipe(machineType, recipeId) {
    return MACHINE_MAP[machineType]?.recipes.find(r => r.id === recipeId) || null;
  }

  enqueue(machineId, recipeId, now = Date.now()) {
    const m = this.state.machines.find(x => x.id === machineId);
    if (!m) return { ok: false, reason: 'Không tìm thấy nhà máy.' };
    const def = MACHINE_MAP[m.type];
    const recipe = this.getRecipe(m.type, recipeId);
    if (!def || !recipe) return { ok: false, reason: 'Công thức không tồn tại.' };
    if (recipe.unlockLevel > this.state.level) {
      return { ok: false, reason: `Mở khóa ${recipe.name} ở Cấp ${recipe.unlockLevel}.` };
    }
    if (m.queue.length >= def.maxQueue) {
      return { ok: false, reason: `Hàng đợi đã đầy (${def.maxQueue} ô).` };
    }
    if (!this.inventory.hasAll(recipe.ingredients)) {
      return { ok: false, reason: 'Không đủ nguyên liệu để chế biến.' };
    }
    // Deduct ingredients EXACTLY ONCE
    this.inventory.consumeAll(recipe.ingredients);
    const job = {
      id: `job_${Date.now()}_${Math.floor(Math.random() * 999)}`,
      recipeId: recipe.id,
      durationSec: recipe.timeSec,
      startedAt: m.queue.length === 0 ? now : 0
    };
    m.queue.push(job);
    this.bus.emit('production:queued', { machine: m, recipe, job });
    return { ok: true, job };
  }

  update(now = Date.now()) {
    for (const m of this.state.machines) {
      while (m.queue.length > 0) {
        const head = m.queue[0];
        if (!head.startedAt) head.startedAt = now;
        const finishAt = head.startedAt + head.durationSec * 1000;
        if (now >= finishAt) {
          const recipe = this.getRecipe(m.type, head.recipeId);
          m.queue.shift();
          m.readyOutputs.push({
            id: head.id,
            recipeId: head.recipeId,
            qty: recipe?.outQty || 1,
            xp: recipe?.xp || 3
          });
          if (m.queue.length > 0) {
            m.queue[0].startedAt = finishAt;
          }
          this.bus.emit('production:completed', { machine: m, recipeId: head.recipeId });
        } else {
          break;
        }
      }
    }
  }

  getActiveProgress(machine, now = Date.now()) {
    if (!machine.queue.length) return { active: false, progress: 0, remainingSec: 0 };
    const head = machine.queue[0];
    const elapsed = Math.max(0, (now - (head.startedAt || now)) / 1000);
    const progress = Math.min(1, elapsed / Math.max(1, head.durationSec));
    const remainingSec = Math.max(0, Math.ceil(head.durationSec - elapsed));
    return { active: true, progress, remainingSec, recipeId: head.recipeId };
  }

  collectOutput(machineId) {
    const m = this.state.machines.find(x => x.id === machineId);
    if (!m || !m.readyOutputs.length) return { ok: false, reason: 'Chưa có thành phẩm.' };
    let collected = 0;
    let lastReason = '';
    while (m.readyOutputs.length > 0) {
      const out = m.readyOutputs[0];
      const res = this.inventory.add(out.recipeId, out.qty);
      if (!res.ok) { lastReason = res.reason; break; }
      m.readyOutputs.shift();
      this.progression.addXp(out.xp);
      collected += out.qty;
    }
    if (collected === 0) return { ok: false, reason: lastReason || 'Nhà kho đã đầy.' };
    this.bus.emit('production:collected', { machine: m, collected });
    return { ok: true, collected };
  }
}
