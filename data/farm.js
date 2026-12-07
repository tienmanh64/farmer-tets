// Bố cục Farmers theo phong cách Hay Day: đảo nông trại nhỏ gọn giữa biển, đường đất nối các khu,
// ruộng thành từng khối ô vuông, khu chăn nuôi phía bắc, nhà máy dọc đường, quầy ven đường phía nam-tây, bến tàu phía đông-bắc.
// Quy ước lưới: i tăng → xuống-phải, j tăng → xuống-trái. j nhỏ = phía biển (góc trên-phải màn hình).
export const FARM = {
  w: 38, h: 34,
  land: { i0: 3, j0: 3, i1: 34, j1: 30 },   // đảo; ngoài vùng này là biển, hàng ngoài cùng của đảo là bờ cát

  roads: [
    { j: 11, i0: 9, i1: 31 },    // đường ngang phía bắc (nhà máy, chuồng, bến tàu)
    { i: 19, j0: 11, j1: 24 },   // trục chính xuống phía nam
    { j: 24, i0: 5, i1: 31 },    // đường thương mại phía nam
    { i: 9, j0: 11, j1: 27 },    // đường phía tây xuống quầy ven đường
    { i: 26, j0: 4, j1: 11 },    // đường lên bến tàu
  ],

  buildings: [
    { key: 'buildings/farmhouse', i: 21, j: 7, fx: 3, fy: 3 },
    { key: 'buildings/barn', i: 28, j: 7, fx: 2, fy: 2 },
    { key: 'buildings/silo', i: 31, j: 8, fx: 1, fy: 1 },

    { key: 'machines/bakery', i: 11, j: 13, fx: 2, fy: 2 },
    { key: 'machines/feed_mill', i: 14, j: 13, fx: 2, fy: 2 },
    { key: 'machines/dairy', i: 16, j: 13, fx: 2, fy: 2 },
    { key: 'machines/sugar_mill', i: 21, j: 13, fx: 2, fy: 2 },
    { key: 'machines/grain_mill', i: 24, j: 13, fx: 2, fy: 2 },
    { key: 'buildings/order_board', i: 20, j: 12, fx: 1, fy: 1 },

    { key: 'buildings/market', i: 6, j: 26, fx: 2, fy: 2 },
    { key: 'buildings/dock', i: 27, j: 2, fx: 2, fy: 1 },
    { key: 'buildings/beehive', i: 32, j: 20, fx: 1, fy: 1 },
    { key: 'aquaculture/fish_pond', i: 4, j: 16, fx: 3, fy: 3 },
  ],

  // Chuồng tách lớp trước/sau để thú đứng giữa hàng rào
  pens: [
    { name: 'chicken', i: 11, j: 6, fx: 3, fy: 3, back: 'buildings/chicken_pen_back', front: 'buildings/chicken_pen_front',
      animal: 'animals/chicken', anims: ['anim/chicken_idle', 'anim/chicken_peck', 'anim/chicken_goofy'], count: 4, walk: true },
    { name: 'cow', i: 15, j: 6, fx: 3, fy: 3, back: 'buildings/cow_pen_back', front: 'buildings/cow_pen_front',
      animal: 'animals/cow', walkAnim: 'anim/cow_walk',
      anims: ['anim/cow_chew', 'anim/cow_eat', 'anim/cow_rest', 'anim/cow_produce', 'anim/cow_happy'], count: 2, walk: true },
  ],

  // Ruộng: từng khối ô vuông cùng loại cây (như Hay Day). Ô (c,r): cây crops[idx % n], giai đoạn stages[r % n].
  fields: [
    { i: 11, j: 17, cols: 4, rows: 3, crops: ['wheat'], stages: ['ripe', 'ripe', 'growing'] },
    { i: 16, j: 17, cols: 3, rows: 3, crops: ['corn'], stages: ['ripe', 'growing', 'young'] },
    { i: 11, j: 21, cols: 4, rows: 2, crops: ['carrot'], stages: ['ripe', 'growing'] },
    { i: 16, j: 21, cols: 3, rows: 2, crops: ['sugarcane'], stages: ['ripe', 'young'] },
    { i: 21, j: 17, cols: 4, rows: 3, crops: ['soybean'], stages: ['ripe', 'growing', 'sprout'] },
    // Khu vườn: 8 cây mở rộng (mới có hình chín)
    { i: 26, j: 17, cols: 4, rows: 2, crops: ['potato', 'tomato', 'strawberry', 'pumpkin', 'cabbage', 'cucumber', 'chili', 'peanut'], stages: ['expansion_ripe'] },
  ],

  // Máy móc đặt làm cảnh quan cạnh ruộng (asset Pack 02)
  props: [
    { key: 'machines/tractor', i: 22, j: 21 },
    { key: 'machines/plow', i: 25, j: 21 },
    { key: 'machines/water_pump', i: 8, j: 20 },
    { key: 'machines/aquaculture_filter', i: 7, j: 15 },
    { key: 'machines/seed_planter', i: 29, j: 21 },
    { key: 'machines/honey_extractor', i: 30, j: 22 },
    { key: 'machines/forklift', i: 4, j: 24 },
  ],

  roaming: [
    { key: 'animals/sheep', n: 3, bounds: [11.5, 25.6, 17, 28.6] },
    { key: 'animals/pig', n: 2, bounds: [20.5, 25.6, 26, 28.6] },
    { key: 'animals/dog', n: 1, bounds: [24.2, 10.2, 27.5, 10.8] },
    { key: 'animals/cat', n: 1, bounds: [29, 10.2, 32, 10.8] },
    { key: 'animals/duck', n: 2, bounds: [4.4, 19.3, 7.6, 21.8] },
  ],

  movers: [
    { key: 'vehicles/truck', fp: [2, 1], speed: 1.35, path: [[5.5, 24.4], [31, 24.4]] },
    { key: 'vehicles/boat', fp: [3, 2], speed: 0.85, path: [[6, 1.1], [33, 1.1]] },
    { key: 'characters/farmer_male', speed: 0.8, path: [[19.5, 12.2], [19.5, 23.6]] },
    { key: 'characters/delivery_worker', speed: 0.9, path: [[9.5, 20], [9.5, 26.6]] },
  ],

  npcs: [
    { key: 'characters/vendor', i: 8.2, j: 27.6 },
    { key: 'characters/farmer_female', i: 20.4, j: 19.4 },
    { key: 'characters/beekeeper', i: 32.4, j: 21.9 },
    { key: 'characters/gardener', i: 25.4, j: 19.6 },
    { key: 'characters/captain', i: 28.6, j: 3.4 },
  ],

  // Điểm nhấn cảnh quan cố định (ngoài rừng viền sinh tự động)
  scenic: [
    { key: 'decor/tree_flowering', i: 19, j: 9 }, { key: 'decor/tree_leafy', i: 25, j: 9 },
    { key: 'decor/tree_apple', i: 30, j: 12 }, { key: 'decor/tree_apple', i: 6, j: 12 },
    { key: 'decor/tree_flowering', i: 7, j: 21 }, { key: 'decor/tree_leafy', i: 13, j: 23 },
    { key: 'decor/bush_pink', i: 31, j: 20 }, { key: 'decor/bush_white', i: 33, j: 20 },
    { key: 'decor/rocks', i: 28, j: 22 }, { key: 'decor/rocks', i: 15, j: 10 },
  ],

  decor: { seed: 12, trees: ['decor/tree_leafy', 'decor/tree_apple', 'decor/tree_flowering', 'decor/tree_pine'], rocks: 'decor/rocks', nTrees: 10, nRocks: 3 },
};
