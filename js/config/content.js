/**
 * Farmers Foundation 1.0 — Core Content Catalog (Sections 04, 07, 08, 09, 10)
 * Focused quality-first foundation: 5 crops, 4 animals, 4 production machines.
 */
export const CROPS = [
  { id: 'wheat',     name: 'Lúa mì',   unlockLevel: 1, growSec: 15, seedCost: 2, sellMin: 2, sellMax: 6,  basePrice: 4,  xp: 2, sprite: 'wheat_mature',     icon: 'wheat_mature',     storage: 'silo' },
  { id: 'corn',      name: 'Ngô',      unlockLevel: 1, growSec: 25, seedCost: 3, sellMin: 3, sellMax: 10, basePrice: 7,  xp: 3, sprite: 'corn_mature',      icon: 'corn_mature',      storage: 'silo' },
  { id: 'carrot',    name: 'Cà rốt',   unlockLevel: 2, growSec: 30, seedCost: 3, sellMin: 4, sellMax: 12, basePrice: 8,  xp: 3, sprite: 'carrot_mature',    icon: 'carrot_mature',    storage: 'silo' },
  { id: 'soybean',   name: 'Đậu nành', unlockLevel: 3, growSec: 40, seedCost: 4, sellMin: 5, sellMax: 15, basePrice: 10, xp: 4, sprite: 'soybean_mature',   icon: 'soybean_mature',   storage: 'silo' },
  { id: 'sugarcane', name: 'Mía',      unlockLevel: 5, growSec: 50, seedCost: 5, sellMin: 6, sellMax: 18, basePrice: 13, xp: 5, sprite: 'sugarcane_mature', icon: 'sugarcane_mature', storage: 'silo' },
];

export const ANIMALS = [
  { id: 'chicken', name: 'Gà',  unlockLevel: 1, penCost: 80,  animalCost: 35,  feedId: 'chicken_feed', feedName: 'Thức ăn Gà',  productId: 'egg',   productName: 'Trứng Gà',      prodSec: 25, basePrice: 16, xp: 5,  sprite: 'chicken', productIcon: 'icon_egg_milk', storage: 'barn' },
  { id: 'cow',     name: 'Bò',  unlockLevel: 3, penCost: 160, animalCost: 75,  feedId: 'cow_feed',     feedName: 'Thức ăn Bò',  productId: 'milk',  productName: 'Sữa Tươi',      prodSec: 40, basePrice: 28, xp: 8,  sprite: 'cow',     productIcon: 'icon_egg_milk', storage: 'barn' },
  { id: 'pig',     name: 'Lợn', unlockLevel: 6, penCost: 240, animalCost: 110, feedId: 'pig_feed',     feedName: 'Thức ăn Lợn', productId: 'bacon', productName: 'Thịt Xông Khói',prodSec: 50, basePrice: 38, xp: 11, sprite: 'pig',     productIcon: 'icon_egg_milk', storage: 'barn' },
  { id: 'sheep',   name: 'Cừu', unlockLevel: 7, penCost: 300, animalCost: 140, feedId: 'sheep_feed',   feedName: 'Thức ăn Cừu', productId: 'wool',  productName: 'Len Cừu',       prodSec: 60, basePrice: 46, xp: 13, sprite: 'sheep',   productIcon: 'icon_egg_milk', storage: 'barn' },
];

export const MACHINES = [
  { id: 'feed_mill',  name: 'Máy Thức Ăn Chăn Nuôi', unlockLevel: 1, cost: 80,  footprint: [2, 2], sprite: 'feed_mill',  defaultSlots: 2, maxSlots: 5 },
  { id: 'bakery',     name: 'Lò Bánh',               unlockLevel: 2, cost: 120, footprint: [2, 2], sprite: 'bakery',     defaultSlots: 2, maxSlots: 5 },
  { id: 'dairy',      name: 'Nhà Máy Sữa',           unlockLevel: 4, cost: 200, footprint: [2, 2], sprite: 'dairy',      defaultSlots: 2, maxSlots: 5 },
  { id: 'sugar_mill', name: 'Nhà Máy Đường',         unlockLevel: 5, cost: 240, footprint: [2, 2], sprite: 'sugar_mill', defaultSlots: 2, maxSlots: 5 },
];

// 100% verified supply-chain recipes — zero recipes with missing ingredient sources!
export const RECIPES = [
  // Feed Mill
  { id: 'chicken_feed', name: 'Thức ăn Gà',  machineId: 'feed_mill',  unlockLevel: 1, timeSec: 15, ingredients: { wheat: 2, corn: 1 },            yieldQty: 3, basePrice: 12, xp: 4,  icon: 'icon_feed',        storage: 'barn' },
  { id: 'cow_feed',     name: 'Thức ăn Bò',  machineId: 'feed_mill',  unlockLevel: 3, timeSec: 20, ingredients: { corn: 2, soybean: 1 },          yieldQty: 3, basePrice: 18, xp: 6,  icon: 'icon_feed',        storage: 'barn' },
  { id: 'pig_feed',     name: 'Thức ăn Lợn', machineId: 'feed_mill',  unlockLevel: 6, timeSec: 25, ingredients: { carrot: 2, soybean: 1 },        yieldQty: 3, basePrice: 24, xp: 7,  icon: 'icon_feed',        storage: 'barn' },
  { id: 'sheep_feed',   name: 'Thức ăn Cừu', machineId: 'feed_mill',  unlockLevel: 7, timeSec: 28, ingredients: { wheat: 3, soybean: 2 },         yieldQty: 3, basePrice: 28, xp: 8,  icon: 'icon_feed',        storage: 'barn' },
  // Bakery
  { id: 'bread',        name: 'Bánh Mì',     machineId: 'bakery',     unlockLevel: 2, timeSec: 20, ingredients: { wheat: 3 },                     yieldQty: 1, basePrice: 24, xp: 7,  icon: 'good_wheat_bread', storage: 'barn' },
  { id: 'corn_bread',   name: 'Bánh Ngô',    machineId: 'bakery',     unlockLevel: 2, timeSec: 30, ingredients: { corn: 2, egg: 2 },              yieldQty: 1, basePrice: 56, xp: 12, icon: 'good_wheat_bread', storage: 'barn' },
  { id: 'cookie',       name: 'Bánh Quy',    machineId: 'bakery',     unlockLevel: 5, timeSec: 40, ingredients: { wheat: 2, egg: 2, brown_sugar: 1 }, yieldQty: 1, basePrice: 92, xp: 18, icon: 'good_wheat_bread', storage: 'barn' },
  // Dairy
  { id: 'cream',        name: 'Kem Tươi',    machineId: 'dairy',      unlockLevel: 4, timeSec: 25, ingredients: { milk: 1 },                      yieldQty: 1, basePrice: 42, xp: 9,  icon: 'icon_egg_milk',    storage: 'barn' },
  { id: 'butter',       name: 'Bơ Vàng',     machineId: 'dairy',      unlockLevel: 4, timeSec: 35, ingredients: { milk: 2 },                      yieldQty: 1, basePrice: 72, xp: 14, icon: 'icon_egg_milk',    storage: 'barn' },
  { id: 'cheese',       name: 'Phô Mai',     machineId: 'dairy',      unlockLevel: 5, timeSec: 45, ingredients: { milk: 3 },                      yieldQty: 1, basePrice: 108,xp: 18, icon: 'icon_egg_milk',    storage: 'barn' },
  // Sugar Mill
  { id: 'brown_sugar',  name: 'Đường Nâu',   machineId: 'sugar_mill', unlockLevel: 5, timeSec: 22, ingredients: { sugarcane: 1 },                 yieldQty: 1, basePrice: 30, xp: 8,  icon: 'good_wheat_bread', storage: 'barn' },
  { id: 'white_sugar',  name: 'Đường Trắng', machineId: 'sugar_mill', unlockLevel: 5, timeSec: 35, ingredients: { sugarcane: 2 },                 yieldQty: 1, basePrice: 52, xp: 12, icon: 'good_wheat_bread', storage: 'barn' },
  { id: 'syrup',        name: 'Siro Mía',    machineId: 'sugar_mill', unlockLevel: 6, timeSec: 45, ingredients: { sugarcane: 4 },                 yieldQty: 1, basePrice: 88, xp: 16, icon: 'good_wheat_bread', storage: 'barn' },
];

export const MATERIALS = [
  { id: 'nail',       name: 'Đinh Sắt',     storage: 'barn', basePrice: 35, icon: 'icon_settings' },
  { id: 'screw',      name: 'Ốc Vít',       storage: 'barn', basePrice: 35, icon: 'icon_settings' },
  { id: 'wood_panel', name: 'Tấm Gỗ Silo',  storage: 'barn', basePrice: 40, icon: 'icon_settings' },
  { id: 'bolt',       name: 'Bu Lông',      storage: 'barn', basePrice: 40, icon: 'icon_settings' },
  { id: 'plank',      name: 'Ván Gỗ Kho',   storage: 'barn', basePrice: 45, icon: 'icon_settings' },
  { id: 'duct_tape',  name: 'Băng Keo',     storage: 'barn', basePrice: 40, icon: 'icon_settings' },
];

// Unified item dictionary (Silo vs Barn)
export const ITEMS = {};
CROPS.forEach((c) => { ITEMS[c.id] = { ...c, kind: 'crop', sellMin: c.sellMin, sellMax: c.sellMax }; });
ANIMALS.forEach((a) => {
  ITEMS[a.productId] = {
    id: a.productId, name: a.productName, storage: 'barn', kind: 'animal_good',
    basePrice: a.basePrice, sellMin: Math.max(5, Math.floor(a.basePrice * 0.6)), sellMax: Math.ceil(a.basePrice * 1.8),
    unlockLevel: a.unlockLevel, icon: a.productIcon,
  };
});
RECIPES.forEach((r) => {
  ITEMS[r.id] = {
    id: r.id, name: r.name, storage: 'barn', kind: 'product',
    basePrice: r.basePrice, sellMin: Math.max(5, Math.floor(r.basePrice * 0.6)), sellMax: Math.ceil(r.basePrice * 1.8),
    unlockLevel: r.unlockLevel, icon: r.icon,
  };
});
MATERIALS.forEach((m) => {
  ITEMS[m.id] = { ...m, kind: 'material', sellMin: 15, sellMax: 70, unlockLevel: 1 };
});

export const CROP_MAP = Object.fromEntries(CROPS.map((x) => [x.id, x]));
export const ANIMAL_MAP = Object.fromEntries(ANIMALS.map((x) => [x.id, x]));
export const MACHINE_MAP = Object.fromEntries(MACHINES.map((x) => [x.id, x]));
export const RECIPE_MAP = Object.fromEntries(RECIPES.map((x) => [x.id, x]));
