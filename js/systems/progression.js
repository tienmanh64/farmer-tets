/**
 * Progression System — Levels 1–15 XP & Unlocks (driven by js/config/progression.js).
 */
import { getLevelConfig } from '../config/progression.js';
import { CROPS, ANIMALS, MACHINES } from '../config/content.js';

export class ProgressionSystem {
  constructor(engine) {
    this.engine = engine;
  }

  getXpNeeded() {
    return getLevelConfig(this.engine.state.level).xpNeed;
  }

  addXp(amount) {
    if (amount <= 0) return;
    const st = this.engine.state;
    st.xp += amount;
    while (st.level < 15 && st.xp >= getLevelConfig(st.level).xpNeed) {
      st.xp -= getLevelConfig(st.level).xpNeed;
      st.level += 1;
      const cfg = getLevelConfig(st.level);
      this.engine.economy.addCoins(cfg.bonusCoins);
      this.engine.economy.addDiamonds(cfg.bonusDiamonds);

      const unlockedLabels = [
        ...CROPS.filter((c) => c.unlockLevel === st.level).map((c) => c.name),
        ...ANIMALS.filter((a) => a.unlockLevel === st.level).map((a) => `Chuồng ${a.name}`),
        ...MACHINES.filter((m) => m.unlockLevel === st.level).map((m) => m.name),
      ];
      if (st.level === 4) unlockedLabels.push('Bến Thuyền Giao Hàng');
      this.engine.emit({
        type: 'level_up',
        level: st.level,
        bonusCoins: cfg.bonusCoins,
        bonusDiamonds: cfg.bonusDiamonds,
        unlocked: unlockedLabels,
      });
    }
  }
}
