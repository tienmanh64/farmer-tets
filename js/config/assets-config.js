/**
 * Asset Manifest Path Configuration — 100% Farmers_Asset_Pack.zip PNGs & Animation Sheets
 */
export const ASSET_BASE = './assets';

export const STATIC_SPRITES = [
  // Terrain
  'terrain/grass', 'terrain/grass_flowers', 'terrain/dirt_path', 'terrain/path_corner',
  'terrain/path_cross', 'terrain/riverbank', 'terrain/water_edge', 'terrain/pond',
  'terrain/rocks_grass', 'terrain/flower_patch',
  // Buildings
  'buildings/farmhouse', 'buildings/barn', 'buildings/silo', 'buildings/beehive',
  'buildings/chicken_pen', 'buildings/cow_pen', 'buildings/dock', 'buildings/market',
  'buildings/order_board',
  // Machines
  'machines/bakery', 'machines/dairy', 'machines/feed_mill', 'machines/sugar_mill',
  // Animals
  'animals/chicken', 'animals/cow', 'animals/pig', 'animals/sheep',
  'animals/bee', 'animals/bee_pollen', 'animals/dog', 'animals/cat', 'animals/duck',
  // Characters (9 NPCs)
  'characters/farmer_male', 'characters/farmer_female', 'characters/vendor_with_stall',
  'characters/delivery_worker', 'characters/captain', 'characters/beekeeper',
  'characters/gardener', 'characters/customer', 'characters/worker_wheelbarrow',
  // Crops (5 stages x 3 crops)
  'crops/wheat_seeded', 'crops/wheat_sprout', 'crops/wheat_young', 'crops/wheat_growing', 'crops/wheat_ripe',
  'crops/corn_seeded', 'crops/corn_sprout', 'crops/corn_young', 'crops/corn_growing', 'crops/corn_ripe',
  'crops/carrot_seeded', 'crops/carrot_sprout', 'crops/carrot_young', 'crops/carrot_growing', 'crops/carrot_ripe',
  // Decor & Items
  'decor/bush_pink', 'decor/bush_white', 'decor/rocks', 'decor/tree_apple',
  'decor/tree_flowering', 'decor/tree_leafy', 'decor/tree_pine',
  'items/honey_and_comb',
  // Vehicles
  'vehicles/truck', 'vehicles/boat',
  // UI icons
  'ui/add', 'ui/basket', 'ui/cancel', 'ui/coin', 'ui/confirm', 'ui/crate', 'ui/diamond',
  'ui/gift', 'ui/grain', 'ui/hammer', 'ui/heart', 'ui/move', 'ui/notebook', 'ui/settings',
  'ui/shop', 'ui/shovel', 'ui/watering_can', 'ui/xp'
];

export const ANIMATION_SHEETS = {
  chicken_walk:      { file: 'animations/chicken_walk/sheet.png',      cols: 4, rows: 2, frames: 8, fps: 8 },
  chicken_actions:   { file: 'animations/chicken_actions/sheet.png',   cols: 4, rows: 2, frames: 8, fps: 7 },
  cow_goofy_actions: { file: 'animations/cow_goofy_actions/sheet.png', cols: 4, rows: 2, frames: 8, fps: 6 },
  pig_walk:          { file: 'animations/pig_walk/sheet.png',          cols: 4, rows: 2, frames: 8, fps: 7 }
};
