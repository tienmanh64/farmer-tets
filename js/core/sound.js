/**
 * Lightweight Web Audio tactile sound feedback (zero external audio files needed).
 */
export class SoundManager {
  constructor() {
    this.muted = false;
    this.ctx = null;
  }

  ensureCtx() {
    if (this.muted || typeof window === 'undefined') return null;
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    if (!this.ctx) this.ctx = new AC();
    if (this.ctx.state === 'suspended') this.ctx.resume().catch(() => {});
    return this.ctx;
  }

  beep(freq, dur = 0.08, type = 'sine', gainVal = 0.08, endFreq = null) {
    const ctx = this.ensureCtx();
    if (!ctx) return;
    try {
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, ctx.currentTime);
      if (endFreq) osc.frequency.exponentialRampToValueAtTime(endFreq, ctx.currentTime + dur);
      g.gain.setValueAtTime(gainVal, ctx.currentTime);
      g.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + dur);
      osc.connect(g);
      g.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + dur);
    } catch {}
  }

  playPlant()   { this.beep(360, 0.07, 'triangle', 0.09, 520); }
  playHarvest() { this.beep(520, 0.09, 'sine', 0.09, 820); }
  playFeed()    { this.beep(420, 0.08, 'triangle', 0.08, 600); }
  playCoin()    { this.beep(780, 0.08, 'sine', 0.09, 1180); }
  playTap()     { this.beep(300, 0.04, 'sine', 0.05, 360); }
  playLevelUp() {
    this.beep(523, 0.12, 'triangle', 0.1, 659);
    setTimeout(() => this.beep(784, 0.18, 'triangle', 0.1, 1046), 110);
  }
}
