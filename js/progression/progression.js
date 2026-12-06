/**
 * Progression System — Levels 1..15 (Section 13)
 */
import { LEVELS, MAX_LEVEL, getLevelInfo } from '../config/progression.js';

export class ProgressionSystem {
  constructor(state, economy, inventory, bus) {
    this.state = state;
    this.economy = economy;
    this.inventory = inventory;
    this.bus = bus;
  }

  getNextLevelReq() {
    if (this.state.level >= MAX_LEVEL) return getLevelInfo(MAX_LEVEL).xpReq;
    return getLevelInfo(this.state.level + 1).xpReq;
  }

  getProgressRatio() {
    if (this.state.level >= MAX_LEVEL) return 1;
    const curReq = getLevelInfo(this.state.level).xpReq;
    const nextReq = getLevelInfo(this.state.level + 1).xpReq;
    return Math.max(0, Math.min(1, (this.state.xp - curReq) / Math.max(1, nextReq - curReq)));
  }

  addXp(amount) {
    if (amount <= 0) return [];
    this.state.xp += Math.round(amount);
    const leveledUp = [];
    while (this.state.level < MAX_LEVEL) {
      const next = getLevelInfo(this.state.level + 1);
      if (this.state.xp >= next.xpReq) {
        this.state.level = next.level;
        this.economy.addCoins(next.coinReward);
        this.economy.addDiamonds(next.diamondReward);
        // Grant a starter upgrade material on level up so players never soft-lock
        if (this.inventory.canAdd('nail', 1)) this.inventory.add('nail', 1);
        if (this.inventory.canAdd('plank', 1)) this.inventory.add('plank', 1);
        leveledUp.push(next);
        this.bus.emit('progression:levelup', next);
      } else {
        break;
      }
    }
    this.bus.emit('progression:xp', { xp: this.state.xp, level: this.state.level });
    return leveledUp;
  }
}
