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
  'characters/farmer_male', 'characters/farmer_female', 'characters/vendor',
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
  'ui/sickle', 'ui/add', 'ui/basket', 'ui/cancel', 'ui/coin', 'ui/confirm', 'ui/crate', 'ui/diamond',
  'ui/gift', 'ui/grain', 'ui/hammer', 'ui/heart', 'ui/move', 'ui/notebook', 'ui/settings',
  'ui/shop', 'ui/shovel', 'ui/watering_can', 'ui/xp',
  // Foundation completion
  'crops/plot_empty',
  'buildings/chicken_pen_back',
  'buildings/chicken_pen_front',
  'buildings/cow_pen_back',
  'buildings/cow_pen_front',
  'crops/soybean_seeded',
  'crops/soybean_sprout',
  'crops/soybean_young',
  'crops/soybean_growing',
  'crops/soybean_ripe',
  'crops/sugarcane_seeded',
  'crops/sugarcane_sprout',
  'crops/sugarcane_young',
  'crops/sugarcane_growing',
  'crops/sugarcane_ripe',
  'items/bread', 'items/plank', 'items/nail', 'items/aquatic_feed', 'items/beeswax', 'items/syrup', 'items/honey_cake', 'items/carrot_pie', 'items/corn_bread', 'items/bottled_honey', 'items/flour', 'items/milk', 'items/egg',
  'items/cream',
  'items/butter',
  'items/cheese',
  'items/white_sugar',
  'items/brown_sugar',
  'items/bacon',
  'items/wool',
  'terrain/grass_flat',
  'terrain/riverbank_flat',
  'terrain/grass_flat_1',
  'terrain/grass_flat_2',
  'terrain/grass_flat_3',
  'terrain/road_0',
  'terrain/road_1',
  'terrain/road_2',
  'terrain/road_3',
  'terrain/road_4',
  'terrain/road_5',
  'terrain/road_6',
  'terrain/road_7',
  'terrain/road_8',
  'terrain/road_9',
  'terrain/road_10',
  'terrain/road_11',
  'terrain/road_12',
  'terrain/road_13',
  'terrain/road_14',
  'terrain/road_15',
  'terrain/water_pure_0',
  'terrain/water_pure_1',
  'terrain/water_pure_2',
  'terrain/water_pure_3',
  'terrain/water_pure_4',
  'terrain/water_pure_5',
  'terrain/water_pure_6',
  'terrain/water_pure_7',
  'aquaculture/fish_pond',
  'aquaculture/tilapia',
  'aquaculture/catfish',
  'aquaculture/shrimp',
  'aquaculture/crab',
  'aquaculture/feeding_raft',
  'aquaculture/lotus_decor',
  'machines/grain_mill',
  'machines/honey_extractor'
];

export const ANIMATION_SHEETS = {
  cow_chew: { file: 'animations/cow_chew/sheet.png', cols: 4, rows: 1, frames: 4, fps: 4 },
  chicken_goofy: { file: 'animations/chicken_goofy/sheet.png', cols: 3, rows: 1, frames: 3, fps: 5 },
  chicken_peck: { file: 'animations/chicken_peck/sheet.png', cols: 4, rows: 1, frames: 4, fps: 4 },
  chicken_idle: { file: 'animations/chicken_idle/sheet.png', cols: 4, rows: 1, frames: 4, fps: 4 },
  chicken_walk:      { file: 'animations/chicken_walk/sheet.png',      cols: 4, rows: 2, frames: 8, fps: 8 },
  chicken_actions:   { file: 'animations/chicken_actions/sheet.png',   cols: 4, rows: 2, frames: 8, fps: 7 },
  cow_goofy_actions: { file: 'animations/cow_goofy_actions/sheet.png', cols: 4, rows: 2, frames: 8, fps: 6 },
  pig_walk:          { file: 'animations/pig_walk/sheet.png',          cols: 4, rows: 2, frames: 8, fps: 7 }
};
