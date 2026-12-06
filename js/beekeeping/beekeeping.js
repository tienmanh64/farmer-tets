/**
 * Beekeeping System (Section 11)
 * Build beehive, bees fly to flower bushes -> gather pollen -> return to hive ->
 * timer-gated honey (and beeswax at Lv6+) accumulation. Animation NEVER creates infinite items.
 */
import { BEEKEEPING_CONFIG } from '../config/content.js';

export class BeekeepingSystem {
  constructor(state, inventory, economy, progression, world, bus) {
    this.state = state;
    this.inventory = inventory;
    this.economy = economy;
    this.progression = progression;
    this.world = world;
    this.bus = bus;
  }

  buildBeehive(gx, gy, now = Date.now()) {
    if (this.state.beehive) return { ok: false, reason: 'Bạn đã xây Tổ ong rồi.' };
    if (this.state.level < BEEKEEPING_CONFIG.unlockLevel) {
      return { ok: false, reason: `Mở khóa Tổ ong ở Cấp ${BEEKEEPING_CONFIG.unlockLevel}.` };
    }
    if (!this.world.canPlaceFootprint(gx, gy, 2, 2, this.state)) {
      return { ok: false, reason: 'Vị trí đặt Tổ ong bị vướng.' };
    }
    if (!this.economy.spendCoins(BEEKEEPING_CONFIG.buildCost)) {
      return { ok: false, reason: `Cần ${BEEKEEPING_CONFIG.buildCost} xu để xây Tổ ong.` };
    }
    this.state.beehive = {
      id: 'beehive_1',
      gx, gy,
      footprint: [2, 2],
      lastProducedAt: now,
      storedHoney: 0,
      storedWax: 0,
      bees: [
        { id: 'bee_1', phase: 0.0, carryingPollen: false, gx: gx + 0.5, gy: gy + 0.5 },
        { id: 'bee_2', phase: 0.5, carryingPollen: false, gx: gx + 0.5, gy: gy + 0.5 }
      ]
    };
    this.bus.emit('beekeeping:built', this.state.beehive);
    return { ok: true, beehive: this.state.beehive };
  }

  getFlowerTarget() {
    const flowers = (this.state.decorations || []).filter(d =>
      d.type === 'bush_pink' || d.type === 'bush_white' || d.type === 'flower_patch' || d.type === 'tree_flowering'
    );
    if (flowers.length) return { gx: flowers[0].gx + 0.5, gy: flowers[0].gy + 0.5 };
    return { gx: 8.5, gy: 8.5 };
  }

  update(dt, now = Date.now()) {
    const hive = this.state.beehive;
    if (!hive) return;
    // Strictly timer-gated production (works offline too; visual wing-flap never mints honey)
    const elapsedSec = Math.max(0, (now - hive.lastProducedAt) / 1000);
    const cycles = Math.floor(elapsedSec / BEEKEEPING_CONFIG.cycleSec);
    if (cycles > 0) {
      if (hive.storedHoney < BEEKEEPING_CONFIG.maxStoredHoney) {
        const added = Math.min(cycles, BEEKEEPING_CONFIG.maxStoredHoney - hive.storedHoney);
        hive.storedHoney += added;
        if (this.state.level >= BEEKEEPING_CONFIG.waxUnlockLevel) {
          hive.storedWax = Math.min(BEEKEEPING_CONFIG.maxStoredHoney, (hive.storedWax || 0) + added);
        }
      }
      hive.lastProducedAt += cycles * BEEKEEPING_CONFIG.cycleSec * 1000;
    }

    // Visual bee flight loop: hive -> flower -> gather -> return with pollen
    const target = this.getFlowerTarget();
    const hx = hive.gx + 0.8;
    const hy = hive.gy + 0.8;
    for (const bee of hive.bees) {
      bee.phase = (bee.phase + dt * 0.14) % 1;
      const p = bee.phase;
      if (p < 0.4) {
        const t = p / 0.4;
        bee.gx = hx + (target.gx - hx) * t;
        bee.gy = hy + (target.gy - hy) * t;
        bee.carryingPollen = false;
      } else if (p < 0.55) {
        bee.gx = target.gx + Math.sin(p * 40) * 0.15;
        bee.gy = target.gy + Math.cos(p * 40) * 0.15;
        bee.carryingPollen = true;
      } else {
        const t = (p - 0.55) / 0.45;
        bee.gx = target.gx + (hx - target.gx) * t;
        bee.gy = target.gy + (hy - target.gy) * t;
        bee.carryingPollen = true;
      }
    }
  }

  harvest() {
    const hive = this.state.beehive;
    if (!hive || (hive.storedHoney <= 0 && (hive.storedWax || 0) <= 0)) {
      return { ok: false, reason: 'Tổ ong chưa có mật để thu hoạch.' };
    }
    let honeyGot = 0;
    let waxGot = 0;
    while (hive.storedHoney > 0) {
      const res = this.inventory.add('honey', 1);
      if (!res.ok) break;
      hive.storedHoney--;
      honeyGot++;
      this.progression.addXp(BEEKEEPING_CONFIG.honeyXp);
    }
    while ((hive.storedWax || 0) > 0) {
      const res = this.inventory.add('beeswax', 1);
      if (!res.ok) break;
      hive.storedWax--;
      waxGot++;
      this.progression.addXp(BEEKEEPING_CONFIG.waxXp);
    }
    if (honeyGot === 0 && waxGot === 0) {
      return { ok: false, reason: 'Nhà kho đã đầy!' };
    }
    this.bus.emit('beekeeping:harvested', { honeyGot, waxGot });
    return { ok: true, honeyGot, waxGot };
  }
}
