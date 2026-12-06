/**
 * Farmers — Master Game Content Configuration
 * Single source of truth for crops, animals, machines, recipes, beekeeping, buildings, and items.
 */
export const CROPS = [
  {
    id: 'wheat', name: 'Lúa mì', unlockLevel: 1, growSec: 15, yieldQty: 2,
    seedCost: 2, basePrice: 4, sellMin: 1, sellMax: 6, xp: 2, storage: 'silo',
    stages: ['crops/wheat_seeded', 'crops/wheat_sprout', 'crops/wheat_young', 'crops/wheat_growing', 'crops/wheat_ripe'],
    icon: 'crops/wheat_ripe'
  },
  {
    id: 'corn', name: 'Ngô', unlockLevel: 1, growSec: 25, yieldQty: 2,
    seedCost: 3, basePrice: 7, sellMin: 2, sellMax: 10, xp: 3, storage: 'silo',
    stages: ['crops/corn_seeded', 'crops/corn_sprout', 'crops/corn_young', 'crops/corn_growing', 'crops/corn_ripe'],
    icon: 'crops/corn_ripe'
  },
  {
    id: 'carrot', name: 'Cà rốt', unlockLevel: 2, growSec: 30, yieldQty: 2,
    seedCost: 3, basePrice: 8, sellMin: 2, sellMax: 12, xp: 3, storage: 'silo',
    stages: ['crops/carrot_seeded', 'crops/carrot_sprout', 'crops/carrot_young', 'crops/carrot_growing', 'crops/carrot_ripe'],
    icon: 'crops/carrot_ripe'
  },
  {
    id: 'soybean', name: 'Đậu nành', unlockLevel: 3, growSec: 40, yieldQty: 2,
    seedCost: 4, basePrice: 10, sellMin: 3, sellMax: 15, xp: 4, storage: 'silo',
    stages: ['crops/soybean_seeded', 'crops/soybean_sprout', 'crops/soybean_young', 'crops/soybean_growing', 'crops/soybean_ripe'],
    icon: 'crops/soybean_ripe'
  },
  {
    id: 'sugarcane', name: 'Mía', unlockLevel: 5, growSec: 50, yieldQty: 2,
    seedCost: 5, basePrice: 13, sellMin: 4, sellMax: 18, xp: 5, storage: 'silo',
    stages: ['crops/sugarcane_seeded', 'crops/sugarcane_sprout', 'crops/sugarcane_young', 'crops/sugarcane_growing', 'crops/sugarcane_ripe'],
    icon: 'crops/sugarcane_ripe'
  }
];

export const ANIMALS = [
  {
    id: 'chicken', name: 'Gà', unlockLevel: 1, penCost: 80, animalCost: 30, maxPerPen: 6,
    feedId: 'chicken_feed', feedName: 'Thức ăn Gà',
    productId: 'egg', productName: 'Trứng Gà', produceSec: 25, xp: 4, basePrice: 18,
    sprite: 'animals/chicken', penSprite: 'buildings/chicken_pen',
    walkAnim: 'chicken_walk', actionAnim: 'chicken_goofy'
  },
  {
    id: 'cow', name: 'Bò', unlockLevel: 4, penCost: 180, animalCost: 75, maxPerPen: 5,
    feedId: 'cow_feed', feedName: 'Thức ăn Bò',
    productId: 'milk', productName: 'Sữa Bò', produceSec: 45, xp: 7, basePrice: 32,
    sprite: 'animals/cow', penSprite: 'buildings/cow_pen',
    walkAnim: null, actionAnim: 'cow_goofy_actions'
  },
  {
    id: 'pig', name: 'Lợn', unlockLevel: 7, penCost: 260, animalCost: 110, maxPerPen: 5,
    feedId: 'pig_feed', feedName: 'Thức ăn Lợn',
    productId: 'bacon', productName: 'Thịt Xông Khói', produceSec: 60, xp: 10, basePrice: 48,
    sprite: 'animals/pig', penSprite: 'buildings/chicken_pen',
    walkAnim: 'pig_walk', actionAnim: null
  },
  {
    id: 'sheep', name: 'Cừu', unlockLevel: 10, penCost: 340, animalCost: 150, maxPerPen: 5,
    feedId: 'sheep_feed', feedName: 'Thức ăn Cừu',
    productId: 'wool', productName: 'Len Cừu', produceSec: 75, xp: 12, basePrice: 60,
    sprite: 'animals/sheep', penSprite: 'buildings/cow_pen',
    walkAnim: null, actionAnim: null
  },
  { id: 'tilapia', name: 'Cá rô phi', aquatic: true, unlockLevel: 7, penCost: 280, animalCost: 45, maxPerPen: 5, feedId: 'aquatic_feed', feedName: 'Thức ăn thủy sản', productId: 'tilapia', productName: 'Cá rô phi', produceSec: 55, xp: 8, basePrice: 42, sprite: 'aquaculture/tilapia', penSprite: 'aquaculture/fish_pond', walkAnim: null, actionAnim: null },
  { id: 'catfish', name: 'Cá da trơn', aquatic: true, unlockLevel: 8, penCost: 320, animalCost: 55, maxPerPen: 5, feedId: 'aquatic_feed', feedName: 'Thức ăn thủy sản', productId: 'catfish', productName: 'Cá da trơn', produceSec: 70, xp: 10, basePrice: 58, sprite: 'aquaculture/catfish', penSprite: 'aquaculture/fish_pond', walkAnim: null, actionAnim: null },
  { id: 'shrimp', name: 'Tôm', aquatic: true, unlockLevel: 9, penCost: 360, animalCost: 60, maxPerPen: 6, feedId: 'aquatic_feed', feedName: 'Thức ăn thủy sản', productId: 'shrimp', productName: 'Tôm', produceSec: 85, xp: 12, basePrice: 70, sprite: 'aquaculture/shrimp', penSprite: 'aquaculture/fish_pond', walkAnim: null, actionAnim: null },
  { id: 'crab', name: 'Cua', aquatic: true, unlockLevel: 10, penCost: 420, animalCost: 80, maxPerPen: 4, feedId: 'aquatic_feed', feedName: 'Thức ăn thủy sản', productId: 'crab', productName: 'Cua', produceSec: 105, xp: 15, basePrice: 92, sprite: 'aquaculture/crab', penSprite: 'aquaculture/fish_pond', walkAnim: null, actionAnim: null }
];

export const MACHINES = [
  {
    id: 'feed_mill', name: 'Máy thức ăn', unlockLevel: 1, buildCost: 90,
    footprint: [2, 2], maxQueue: 5, sprite: 'machines/feed_mill',
    recipes: [
      { id: 'chicken_feed', name: 'Thức ăn Gà', unlockLevel: 1, timeSec: 12, xp: 3, outQty: 3, ingredients: { wheat: 2, corn: 1 }, basePrice: 12, icon: 'ui/grain' },
      { id: 'cow_feed', name: 'Thức ăn Bò', unlockLevel: 4, timeSec: 20, xp: 5, outQty: 3, ingredients: { corn: 2, soybean: 1 }, basePrice: 18, icon: 'ui/grain' },
      { id: 'pig_feed', name: 'Thức ăn Lợn', unlockLevel: 7, timeSec: 26, xp: 6, outQty: 3, ingredients: { carrot: 2, soybean: 1 }, basePrice: 22, icon: 'ui/grain' },
      { id: 'sheep_feed', name: 'Thức ăn Cừu', unlockLevel: 10, timeSec: 30, xp: 7, outQty: 3, ingredients: { wheat: 3, soybean: 1 }, basePrice: 26, icon: 'ui/grain' },
      { id: 'aquatic_feed', name: 'Thức ăn thủy sản', unlockLevel: 7, timeSec: 32, xp: 7, outQty: 3, ingredients: { corn: 2, soybean: 2 }, basePrice: 28, icon: 'items/aquatic_feed' }
    ]
  },
  {
    id: 'bakery', name: 'Lò bánh', unlockLevel: 2, buildCost: 150,
    footprint: [2, 2], maxQueue: 5, sprite: 'machines/bakery',
    recipes: [
      { id: 'bread', name: 'Bánh mì', unlockLevel: 2, timeSec: 18, xp: 6, outQty: 1, ingredients: { wheat: 3 }, basePrice: 24, icon: 'items/bread' },
      { id: 'corn_bread', name: 'Bánh ngô', unlockLevel: 4, timeSec: 28, xp: 9, outQty: 1, ingredients: { corn: 2, egg: 2 }, basePrice: 54, icon: 'items/corn_bread' },
      { id: 'carrot_pie', name: 'Bánh cà rốt', unlockLevel: 6, timeSec: 36, xp: 12, outQty: 1, ingredients: { carrot: 3, wheat: 2, egg: 1 }, basePrice: 72, icon: 'items/carrot_pie' },
      { id: 'honey_cake', name: 'Bánh mật ong', unlockLevel: 9, timeSec: 45, xp: 16, outQty: 1, ingredients: { wheat: 2, egg: 1, honey: 1 }, basePrice: 110, icon: 'items/honey_cake' }
    ]
  },
  {
    id: 'dairy', name: 'Nhà máy sữa', unlockLevel: 4, buildCost: 220,
    footprint: [2, 2], maxQueue: 5, sprite: 'machines/dairy',
    recipes: [
      { id: 'cream', name: 'Kem tươi', unlockLevel: 4, timeSec: 25, xp: 8, outQty: 1, ingredients: { milk: 1 }, basePrice: 48, icon: 'items/cream' },
      { id: 'butter', name: 'Bơ', unlockLevel: 6, timeSec: 35, xp: 11, outQty: 1, ingredients: { milk: 2 }, basePrice: 78, icon: 'items/butter' },
      { id: 'cheese', name: 'Phô mai', unlockLevel: 9, timeSec: 48, xp: 15, outQty: 1, ingredients: { milk: 3 }, basePrice: 115, icon: 'items/cheese' }
    ]
  },
  {
    id: 'sugar_mill', name: 'Nhà máy đường', unlockLevel: 5, buildCost: 260,
    footprint: [2, 2], maxQueue: 5, sprite: 'machines/sugar_mill',
    recipes: [
      { id: 'brown_sugar', name: 'Đường nâu', unlockLevel: 5, timeSec: 24, xp: 8, outQty: 1, ingredients: { sugarcane: 1 }, basePrice: 36, icon: 'items/brown_sugar' },
      { id: 'white_sugar', name: 'Đường trắng', unlockLevel: 8, timeSec: 36, xp: 12, outQty: 1, ingredients: { sugarcane: 2 }, basePrice: 64, icon: 'items/white_sugar' },
      { id: 'syrup', name: 'Xi-rô mía', unlockLevel: 11, timeSec: 48, xp: 16, outQty: 1, ingredients: { sugarcane: 3 }, basePrice: 96, icon: 'items/syrup' }
    ]
  },
  { id: 'grain_mill', name: 'Máy xay ngũ cốc', unlockLevel: 6, buildCost: 300, footprint: [2, 2], maxQueue: 5, sprite: 'machines/grain_mill', recipes: [
    { id: 'flour', name: 'Bột mì', unlockLevel: 6, timeSec: 30, xp: 8, outQty: 1, ingredients: { wheat: 3 }, basePrice: 32, icon: 'items/flour' }
  ] },
  { id: 'honey_extractor', name: 'Máy chế biến mật', unlockLevel: 8, buildCost: 380, footprint: [2, 2], maxQueue: 5, sprite: 'machines/honey_extractor', recipes: [
    { id: 'bottled_honey', name: 'Mật ong đóng lọ', unlockLevel: 8, timeSec: 40, xp: 11, outQty: 1, ingredients: { honey: 2 }, basePrice: 115, icon: 'items/bottled_honey' }
  ] }
];

export const BEEKEEPING_CONFIG = {
  unlockLevel: 3,
  buildCost: 160,
  footprint: [2, 2],
  sprite: 'buildings/beehive',
  cycleSec: 30,
  maxStoredHoney: 6,
  waxUnlockLevel: 6,
  honeyXp: 8,
  waxXp: 6,
  honeyPrice: 45,
  waxPrice: 38
};

export const EXTRA_ITEMS = [
  { id: 'honey', name: 'Mật ong', storage: 'barn', basePrice: 45, sellMin: 18, sellMax: 75, unlockLevel: 3, icon: 'items/honey_and_comb' },
  { id: 'beeswax', name: 'Sáp ong', storage: 'barn', basePrice: 38, sellMin: 15, sellMax: 65, unlockLevel: 6, icon: 'items/beeswax' },
  { id: 'nail', name: 'Đinh nâng cấp', storage: 'barn', basePrice: 40, sellMin: 15, sellMax: 80, unlockLevel: 1, icon: 'items/nail' },
  { id: 'plank', name: 'Ván gỗ', storage: 'barn', basePrice: 40, sellMin: 15, sellMax: 80, unlockLevel: 1, icon: 'items/plank' },
  { id: 'deed', name: 'Giấy mở đất', storage: 'barn', basePrice: 80, sellMin: 30, sellMax: 140, unlockLevel: 5, icon: 'ui/notebook' }
];

export const DECOR_CATALOG = [
  { id: 'dirt_path', name: 'Đường đất', type: 'road', cost: 10, unlockLevel: 1, sprite: 'terrain/dirt_path' },
  { id: 'flower_patch', name: 'Thảm hoa', type: 'decor', cost: 25, unlockLevel: 1, sprite: 'terrain/flower_patch', footprint: [1, 1] },
  { id: 'bush_pink', name: 'Bụi hoa hồng', type: 'decor', cost: 35, unlockLevel: 1, sprite: 'decor/bush_pink', footprint: [1, 1], isFlowerSource: true },
  { id: 'bush_white', name: 'Bụi hoa trắng', type: 'decor', cost: 35, unlockLevel: 1, sprite: 'decor/bush_white', footprint: [1, 1], isFlowerSource: true },
  { id: 'tree_apple', name: 'Cây táo cảnh', type: 'decor', cost: 60, unlockLevel: 2, sprite: 'decor/tree_apple', footprint: [1, 1] },
  { id: 'tree_flowering', name: 'Cây hoa anh đào', type: 'decor', cost: 75, unlockLevel: 3, sprite: 'decor/tree_flowering', footprint: [1, 1], isFlowerSource: true },
  { id: 'tree_pine', name: 'Cây thông', type: 'decor', cost: 50, unlockLevel: 1, sprite: 'decor/tree_pine', footprint: [1, 1] },
  { id: 'rocks', name: 'Cụm đá cảnh', type: 'decor', cost: 30, unlockLevel: 1, sprite: 'decor/rocks', footprint: [1, 1] }
];

export const CROP_MAP = Object.fromEntries(CROPS.map(c => [c.id, c]));
export const ANIMAL_MAP = Object.fromEntries(ANIMALS.map(a => [a.id, a]));
export const MACHINE_MAP = Object.fromEntries(MACHINES.map(m => [m.id, m]));
export const DECOR_MAP = Object.fromEntries(DECOR_CATALOG.map(d => [d.id, d]));

export const ALL_ITEMS = {};
for (const c of CROPS) {
  ALL_ITEMS[c.id] = { id: c.id, name: c.name, storage: 'silo', basePrice: c.basePrice, sellMin: c.sellMin, sellMax: c.sellMax, unlockLevel: c.unlockLevel, icon: c.icon, category: 'crop' };
}
for (const a of ANIMALS) {
  ALL_ITEMS[a.productId] = { id: a.productId, name: a.productName, storage: 'barn', basePrice: a.basePrice, sellMin: Math.round(a.basePrice * 0.4), sellMax: Math.round(a.basePrice * 1.6), unlockLevel: a.unlockLevel, icon: ['egg','milk','bacon','wool'].includes(a.productId) ? `items/${a.productId}` : a.sprite, category: a.aquatic ? 'aquatic' : 'animal' };
}
for (const m of MACHINES) {
  for (const r of m.recipes) {
    ALL_ITEMS[r.id] = { id: r.id, name: r.name, storage: 'barn', basePrice: r.basePrice, sellMin: Math.round(r.basePrice * 0.4), sellMax: Math.round(r.basePrice * 1.6), unlockLevel: r.unlockLevel, icon: r.icon, category: r.id.endsWith('_feed') ? 'feed' : 'good' };
  }
}
for (const e of EXTRA_ITEMS) {
  ALL_ITEMS[e.id] = { ...e, category: 'extra' };
}

export function getUnlockedItems(level, state = null) {
  const available = Object.values(ALL_ITEMS).filter(it => it.unlockLevel <= level && (it.category !== 'extra' || it.id === 'honey' || it.id === 'beeswax'));
  if (!state) return available;
  return available.filter(it => {
    if ((state.inventory?.[it.id] || 0) > 0) return true;
    if (it.category === 'crop') return true;
    if (it.category === 'animal' || it.category === 'aquatic') return state.pens.some(p => ANIMAL_MAP[p.animalType]?.productId === it.id && p.animals.length > 0);
    if (it.id === 'honey' || it.id === 'beeswax') return !!state.beehive;
    return state.machines.some(m => MACHINE_MAP[m.type]?.recipes.some(r => r.id === it.id));
  });
}
