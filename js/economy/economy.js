/**
 * Economy System — Single source of truth for Coins & Diamonds.
 */
export class EconomySystem {
  constructor(state, bus) {
    this.state = state;
    this.bus = bus;
  }

  canAffordCoins(amount) {
    return this.state.coins >= amount;
  }

  canAffordDiamonds(amount) {
    return this.state.diamonds >= amount;
  }

  addCoins(amount) {
    if (amount <= 0) return;
    this.state.coins += Math.round(amount);
    this.bus.emit('economy:changed', { coins: this.state.coins, diamonds: this.state.diamonds });
  }

  spendCoins(amount) {
    if (amount < 0 || this.state.coins < amount) return false;
    this.state.coins -= Math.round(amount);
    this.bus.emit('economy:changed', { coins: this.state.coins, diamonds: this.state.diamonds });
    return true;
  }

  addDiamonds(amount) {
    if (amount <= 0) return;
    this.state.diamonds += Math.round(amount);
    this.bus.emit('economy:changed', { coins: this.state.coins, diamonds: this.state.diamonds });
  }

  spendDiamonds(amount) {
    if (amount < 0 || this.state.diamonds < amount) return false;
    this.state.diamonds -= Math.round(amount);
    this.bus.emit('economy:changed', { coins: this.state.coins, diamonds: this.state.diamonds });
    return true;
  }
}
