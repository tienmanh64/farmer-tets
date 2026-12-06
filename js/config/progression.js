/**
 * Progression Config — Levels 1 to 15 (managed separately per Section 14)
 */
export const LEVEL_TABLE = [
  { level: 1,  xpNeed: 35,  bonusCoins: 0,   bonusDiamonds: 0, unlocks: ['crop:wheat', 'crop:corn', 'animal:chicken', 'machine:feed_mill', 'plot_cap:6'] },
  { level: 2,  xpNeed: 55,  bonusCoins: 60,  bonusDiamonds: 1, unlocks: ['crop:carrot', 'machine:bakery', 'plot_cap:8'] },
  { level: 3,  xpNeed: 80,  bonusCoins: 80,  bonusDiamonds: 1, unlocks: ['crop:soybean', 'animal:cow', 'plot_cap:10'] },
  { level: 4,  xpNeed: 110, bonusCoins: 100, bonusDiamonds: 2, unlocks: ['machine:dairy', 'feature:boat', 'plot_cap:12'] },
  { level: 5,  xpNeed: 145, bonusCoins: 120, bonusDiamonds: 2, unlocks: ['crop:sugarcane', 'machine:sugar_mill', 'plot_cap:14'] },
  { level: 6,  xpNeed: 185, bonusCoins: 150, bonusDiamonds: 2, unlocks: ['animal:pig', 'plot_cap:16'] },
  { level: 7,  xpNeed: 230, bonusCoins: 180, bonusDiamonds: 2, unlocks: ['animal:sheep', 'plot_cap:18'] },
  { level: 8,  xpNeed: 280, bonusCoins: 210, bonusDiamonds: 3, unlocks: ['decor:stone_well', 'plot_cap:20'] },
  { level: 9,  xpNeed: 340, bonusCoins: 240, bonusDiamonds: 3, unlocks: ['plot_cap:22'] },
  { level: 10, xpNeed: 410, bonusCoins: 280, bonusDiamonds: 3, unlocks: ['plot_cap:24'] },
  { level: 11, xpNeed: 490, bonusCoins: 320, bonusDiamonds: 4, unlocks: ['plot_cap:26'] },
  { level: 12, xpNeed: 580, bonusCoins: 360, bonusDiamonds: 4, unlocks: ['plot_cap:28'] },
  { level: 13, xpNeed: 680, bonusCoins: 420, bonusDiamonds: 4, unlocks: ['plot_cap:30'] },
  { level: 14, xpNeed: 800, bonusCoins: 480, bonusDiamonds: 5, unlocks: ['plot_cap:32'] },
  { level: 15, xpNeed: 950, bonusCoins: 550, bonusDiamonds: 5, unlocks: ['plot_cap:36'] },
];

export function getLevelConfig(level) {
  return LEVEL_TABLE[Math.min(Math.max(1, level), LEVEL_TABLE.length) - 1];
}

export function getMaxPlotsForLevel(level) {
  return Math.min(36, 6 + (level - 1) * 2);
}

// Section 20: Managed future expansion roadmap (not loaded into Foundation v1.0 loop)
export const FUTURE_ROADMAP = [
  '39_crops', 'all_livestock', 'aquaculture', 'beekeeping', 'pets_gameplay',
  'extra_factories', 'farm_helpers', 'irrigation_system', 'research_lab',
  'friends_coop', 'seasonal_events', 'weather_day_night', 'map_expansion', 'online_market',
];
