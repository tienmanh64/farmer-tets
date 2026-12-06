/**
 * Farmers 3.0 — Unified Art Scale Table (Section 06)
 * Canonical reference unit: 1H = 74 world px (adult human character height).
 * Every sprite height is derived from targetH * HUMAN_H (preserving aspect ratio),
 * never raw PNG pixel dimensions.
 */
export const HUMAN_H = 74;

export const SCALE_TABLE = {
  // Adult NPCs: 1.0H
  'characters/farmer_male':        { h: 1.00, anchorY: 0.92 },
  'characters/farmer_female':      { h: 0.98, anchorY: 0.92 },
  'characters/vendor':             { h: 0.96, anchorY: 0.92 },
  'characters/customer':           { h: 0.96, anchorY: 0.92 },
  'characters/delivery_worker':    { h: 1.00, anchorY: 0.92 },
  'characters/captain':            { h: 1.00, anchorY: 0.92 },
  'characters/beekeeper':          { h: 1.00, anchorY: 0.92 },
  'characters/gardener':           { h: 0.96, anchorY: 0.92 },
  'characters/worker_wheelbarrow': { h: 1.00, anchorY: 0.92 },

  // Animals: Chicken 0.35H, Pets 0.42H, Pig/Sheep 0.62H, Cow 0.90H
  'animals/chicken':               { h: 0.38, anchorY: 0.88 },
  'animals/dog':                   { h: 0.44, anchorY: 0.88 },
  'animals/cat':                   { h: 0.38, anchorY: 0.88 },
  'animals/duck':                  { h: 0.38, anchorY: 0.88 },
  'animals/pig':                   { h: 0.60, anchorY: 0.88 },
  'animals/sheep':                 { h: 0.62, anchorY: 0.88 },
  'animals/cow':                   { h: 0.88, anchorY: 0.88 },
  'animals/bee':                   { h: 0.28, anchorY: 0.50 },
  'animals/bee_pollen':            { h: 0.28, anchorY: 0.50 },

  // Aquaculture
  'aquaculture/fish_pond':         { h: 1.95, anchorY: 0.78 },
  'aquaculture/tilapia':           { h: 0.36, anchorY: 0.55 },
  'aquaculture/catfish':           { h: 0.38, anchorY: 0.55 },
  'aquaculture/shrimp':            { h: 0.34, anchorY: 0.55 },
  'aquaculture/crab':              { h: 0.34, anchorY: 0.55 },

  // Buildings: Farmhouse 3.5H, Barn 2.9H, Silo 3.3H
  'buildings/farmhouse':           { h: 3.55, anchorY: 0.88 },
  'buildings/barn':                { h: 2.95, anchorY: 0.88 },
  'buildings/silo':                { h: 3.35, anchorY: 0.90 },
  'buildings/dock':                { h: 2.05, anchorY: 0.82 },
  'buildings/order_board':         { h: 1.38, anchorY: 0.90 },
  'buildings/market':              { h: 2.20, anchorY: 0.88 },
  'buildings/beehive':             { h: 1.65, anchorY: 0.88 },
  'buildings/chicken_pen':         { h: 2.05, anchorY: 0.82 },
  'buildings/chicken_pen_back':    { h: 2.05, anchorY: 0.82 },
  'buildings/chicken_pen_front':   { h: 2.05, anchorY: 0.82 },
  'buildings/cow_pen':             { h: 2.25, anchorY: 0.82 },
  'buildings/cow_pen_back':        { h: 2.25, anchorY: 0.82 },
  'buildings/cow_pen_front':       { h: 2.25, anchorY: 0.82 },

  // Production Machines: 2.4–2.7H
  'machines/feed_mill':            { h: 2.60, anchorY: 0.88 },
  'machines/bakery':               { h: 2.60, anchorY: 0.88 },
  'machines/dairy':                { h: 2.60, anchorY: 0.88 },
  'machines/sugar_mill':           { h: 2.65, anchorY: 0.88 },
  'machines/grain_mill':           { h: 2.65, anchorY: 0.88 },
  'machines/honey_extractor':      { h: 2.45, anchorY: 0.88 },

  // Vehicles: Truck 1.32H, Boat 1.95H
  'vehicles/truck':                { h: 1.32, anchorY: 0.86 },
  'vehicles/boat':                 { h: 1.95, anchorY: 0.78 },

  // Trees & Nature: 2.2–3.4H
  'decor/tree_leafy':              { h: 2.75, anchorY: 0.90 },
  'decor/tree_pine':               { h: 3.15, anchorY: 0.90 },
  'decor/tree_apple':              { h: 2.55, anchorY: 0.90 },
  'decor/tree_flowering':          { h: 2.65, anchorY: 0.90 },
  'decor/bush_pink':               { h: 0.82, anchorY: 0.86 },
  'decor/bush_white':              { h: 0.82, anchorY: 0.86 },
  'decor/rocks':                   { h: 0.86, anchorY: 0.85 },
  'terrain/flower_patch':          { h: 0.65, anchorY: 0.68 }
};

export function getScaleSpec(key, mult = 1) {
  const s = SCALE_TABLE[key] || { h: 1.2, anchorY: 0.88 };
  return { drawH: s.h * HUMAN_H * mult, anchorY: s.anchorY };
}
