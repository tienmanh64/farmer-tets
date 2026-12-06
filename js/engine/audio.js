/**
 * Procedural Web Audio API SFX Engine (zero external audio dependencies, instant response).
 */
let ctx = null;
let enabled = true;

export function setSoundEnabled(v) {
  enabled = !!v;
}

export function isSoundEnabled() {
  return enabled;
}

function getCtx() {
  if (!enabled) return null;
  if (!ctx && typeof window !== 'undefined') {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (AC) ctx = new AC();
  }
  if (ctx && ctx.state === 'suspended') ctx.resume().catch(() => {});
  return ctx;
}

function tone(freq, dur, type = 'sine', vol = 0.08, delay = 0) {
  const c = getCtx();
  if (!c) return;
  const now = c.currentTime + delay;
  const osc = c.createOscillator();
  const gain = c.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, now);
  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.exponentialRampToValueAtTime(vol, now + 0.015);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + dur);
  osc.connect(gain).connect(c.destination);
  osc.start(now);
  osc.stop(now + dur + 0.02);
}

export const SFX = {
  tap: () => tone(520, 0.06, 'triangle', 0.05),
  plant: () => { tone(360, 0.07, 'sine', 0.07); tone(480, 0.08, 'sine', 0.06, 0.05); },
  harvest: () => { tone(580, 0.08, 'triangle', 0.08); tone(780, 0.1, 'triangle', 0.08, 0.06); tone(980, 0.12, 'sine', 0.07, 0.12); },
  feed: () => { tone(440, 0.08, 'sine', 0.07); tone(554, 0.1, 'sine', 0.07, 0.06); },
  craft: () => { tone(330, 0.09, 'square', 0.04); tone(495, 0.11, 'triangle', 0.06, 0.07); },
  coin: () => { tone(987, 0.07, 'sine', 0.08); tone(1318, 0.16, 'sine', 0.08, 0.06); },
  levelUp: () => { [523, 659, 784, 1046].forEach((f, i) => tone(f, 0.18, 'triangle', 0.09, i * 0.09)); },
  truck: () => { tone(190, 0.16, 'sawtooth', 0.04); tone(240, 0.22, 'sawtooth', 0.04, 0.15); },
  boat: () => { tone(155, 0.35, 'sawtooth', 0.05); tone(130, 0.4, 'sawtooth', 0.04, 0.3); },
  error: () => { tone(210, 0.12, 'sawtooth', 0.05); tone(175, 0.14, 'sawtooth', 0.05, 0.09); },
};
