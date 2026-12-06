/**
 * Economy System — Coins & Diamonds transactions.
 */
export class EconomySystem {
  constructor(engine) {
    this.engine = engine;
  }

  canSpendCoins(amount) { return this.engine.state.coins >= amount; }
  canSpendDiamonds(amount) { return this.engine.state.diamonds >= amount; }

  addCoins(amount) {
    if (amount <= 0) return;
    this.engine.state.coins += Math.floor(amount);
  }

  spendCoins(amount) {
    if (!this.canSpendCoins(amount)) return false;
    this.engine.state.coins -= Math.floor(amount);
    return true;
  }

  addDiamonds(amount) {
    if (amount <= 0) return;
    this.engine.state.diamonds += Math.floor(amount);
  }

  spendDiamonds(amount) {
    if (!this.canSpendDiamonds(amount)) return false;
    this.engine.state.diamonds -= Math.floor(amount);
    return true;
  }
}
