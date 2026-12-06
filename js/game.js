(() => {
  'use strict';


const SPRITE_DATA = {"aq_crab": "./assets/images/sprites/aq_crab.webp", "aq_fish": "./assets/images/sprites/aq_fish.webp", "aq_shrimp": "./assets/images/sprites/aq_shrimp.webp", "aux_milktank": "./assets/images/sprites/aux_milktank.webp", "bakery": "./assets/images/sprites/bakery.webp", "barn": "./assets/images/sprites/barn.webp", "bee_extractor": "./assets/images/sprites/bee_extractor.webp", "bee_hive": "./assets/images/sprites/bee_hive.webp", "bee_shelf": "./assets/images/sprites/bee_shelf.webp", "boat": "./assets/images/sprites/boat.webp", "char_delivery": "./assets/images/sprites/char_delivery.webp", "char_female": "./assets/images/sprites/char_female.webp", "char_male": "./assets/images/sprites/char_male.webp", "char_shop": "./assets/images/sprites/char_shop.webp", "crop_apple": "./assets/images/sprites/crop_apple.webp", "crop_asparagus": "./assets/images/sprites/crop_asparagus.webp", "crop_banana": "./assets/images/sprites/crop_banana.webp", "crop_barley": "./assets/images/sprites/crop_barley.webp", "crop_beetroot": "./assets/images/sprites/crop_beetroot.webp", "crop_bellpepper": "./assets/images/sprites/crop_bellpepper.webp", "crop_broccoli": "./assets/images/sprites/crop_broccoli.webp", "crop_cabbage": "./assets/images/sprites/crop_cabbage.webp", "crop_cacao": "./assets/images/sprites/crop_cacao.webp", "crop_carrot": "./assets/images/sprites/crop_carrot.webp", "crop_chili": "./assets/images/sprites/crop_chili.webp", "crop_coffee": "./assets/images/sprites/crop_coffee.webp", "crop_corn": "./assets/images/sprites/crop_corn.webp", "crop_cotton": "./assets/images/sprites/crop_cotton.webp", "crop_cucumber": "./assets/images/sprites/crop_cucumber.webp", "crop_eggplant": "./assets/images/sprites/crop_eggplant.webp", "crop_empty": "./assets/images/sprites/crop_empty.webp", "crop_garlic": "./assets/images/sprites/crop_garlic.webp", "crop_ginger": "./assets/images/sprites/crop_ginger.webp", "crop_grape": "./assets/images/sprites/crop_grape.webp", "crop_lettuce": "./assets/images/sprites/crop_lettuce.webp", "crop_mango": "./assets/images/sprites/crop_mango.webp", "crop_okra": "./assets/images/sprites/crop_okra.webp", "crop_onion": "./assets/images/sprites/crop_onion.webp", "crop_orange": "./assets/images/sprites/crop_orange.webp", "crop_peach": "./assets/images/sprites/crop_peach.webp", "crop_peanut": "./assets/images/sprites/crop_peanut.webp", "crop_pear": "./assets/images/sprites/crop_pear.webp", "crop_pineapple": "./assets/images/sprites/crop_pineapple.webp", "crop_potato": "./assets/images/sprites/crop_potato.webp", "crop_pumpkin": "./assets/images/sprites/crop_pumpkin.webp", "crop_radish": "./assets/images/sprites/crop_radish.webp", "crop_rice": "./assets/images/sprites/crop_rice.webp", "crop_rice_water": "./assets/images/sprites/crop_rice_water.webp", "crop_seeded": "./assets/images/sprites/crop_seeded.webp", "crop_soybean": "./assets/images/sprites/crop_soybean.webp", "crop_sprout": "./assets/images/sprites/crop_sprout.webp", "crop_strawberry": "./assets/images/sprites/crop_strawberry.webp", "crop_sugarcane": "./assets/images/sprites/crop_sugarcane.webp", "crop_sweetpotato": "./assets/images/sprites/crop_sweetpotato.webp", "crop_tomato": "./assets/images/sprites/crop_tomato.webp", "crop_watermelon": "./assets/images/sprites/crop_watermelon.webp", "crop_wheat": "./assets/images/sprites/crop_wheat.webp", "dec_bridge": "./assets/images/sprites/dec_bridge.webp", "dec_cart": "./assets/images/sprites/dec_cart.webp", "dec_flowers": "./assets/images/sprites/dec_flowers.webp", "dec_fountain": "./assets/images/sprites/dec_fountain.webp", "dec_gate": "./assets/images/sprites/dec_gate.webp", "dec_hay": "./assets/images/sprites/dec_hay.webp", "dec_lamp": "./assets/images/sprites/dec_lamp.webp", "dec_sign": "./assets/images/sprites/dec_sign.webp", "dec_table": "./assets/images/sprites/dec_table.webp", "dec_waterfall": "./assets/images/sprites/dec_waterfall.webp", "dec_well": "./assets/images/sprites/dec_well.webp", "dec_wood": "./assets/images/sprites/dec_wood.webp", "feedmill": "./assets/images/sprites/feedmill.webp", "house": "./assets/images/sprites/house.webp", "m_coffee": "./assets/images/sprites/m_coffee.webp", "m_dairy": "./assets/images/sprites/m_dairy.webp", "m_juice": "./assets/images/sprites/m_juice.webp", "m_kitchen": "./assets/images/sprites/m_kitchen.webp", "m_loom": "./assets/images/sprites/m_loom.webp", "m_sugar": "./assets/images/sprites/m_sugar.webp", "pen_chicken": "./assets/images/sprites/pen_chicken.webp", "pen_cow": "./assets/images/sprites/pen_cow.webp", "pen_duck": "./assets/images/sprites/pen_duck.webp", "pen_goat": "./assets/images/sprites/pen_goat.webp", "pen_pig": "./assets/images/sprites/pen_pig.webp", "pen_sheep": "./assets/images/sprites/pen_sheep.webp", "pet_cat": "./assets/images/sprites/pet_cat.webp", "pet_dog": "./assets/images/sprites/pet_dog.webp", "shop": "./assets/images/sprites/shop.webp", "silo": "./assets/images/sprites/silo.webp", "statue_cow": "./assets/images/sprites/statue_cow.webp", "statue_farmer": "./assets/images/sprites/statue_farmer.webp", "statue_windmill": "./assets/images/sprites/statue_windmill.webp", "tree": "./assets/images/sprites/tree.webp", "truck": "./assets/images/sprites/truck.webp", "tree_oak": "./assets/images/sprites/tree_oak.webp", "tree_maple": "./assets/images/sprites/tree_maple.webp", "tree_pine": "./assets/images/sprites/tree_pine.webp", "bush_flower": "./assets/images/sprites/bush_flower.webp", "flower_cluster": "./assets/images/sprites/flower_cluster.webp", "rock_cluster": "./assets/images/sprites/rock_cluster.webp", "bridge_wood": "./assets/images/sprites/bridge_wood.webp", "pier_wood": "./assets/images/sprites/pier_wood.webp", "gate": "./assets/images/sprites/gate.webp", "statue": "./assets/images/sprites/statue.webp", "fountain": "./assets/images/sprites/fountain.webp", "fence_wood": "./assets/images/sprites/fence_wood.webp", "item_wheat": "./assets/images/sprites/item_wheat.webp", "item_corn": "./assets/images/sprites/item_corn.webp", "item_carrot": "./assets/images/sprites/item_carrot.webp", "item_tomato": "./assets/images/sprites/item_tomato.webp", "item_strawberry": "./assets/images/sprites/item_strawberry.webp", "item_sugarcane": "./assets/images/sprites/item_sugarcane.webp", "item_soybean": "./assets/images/sprites/item_soybean.webp", "item_cotton": "./assets/images/sprites/item_cotton.webp", "item_apple": "./assets/images/sprites/item_apple.webp", "item_orange": "./assets/images/sprites/item_orange.webp", "item_egg": "./assets/images/sprites/item_egg.webp", "item_milk": "./assets/images/sprites/item_milk.webp", "item_bread": "./assets/images/sprites/item_bread.webp", "item_cheese": "./assets/images/sprites/item_cheese.webp", "item_sugar": "./assets/images/sprites/item_sugar.webp", "item_wool": "./assets/images/sprites/item_wool.webp", "item_honey": "./assets/images/sprites/item_honey.webp", "item_feed_poultry": "./assets/images/sprites/item_feed_poultry.webp", "item_feed_livestock": "./assets/images/sprites/item_feed_livestock.webp", "item_juice_orange": "./assets/images/sprites/item_juice_orange.webp", "baby_chicken": "./assets/images/sprites/baby_chicken.webp", "juv_chicken": "./assets/images/sprites/juv_chicken.webp", "baby_duck": "./assets/images/sprites/baby_duck.webp", "juv_duck": "./assets/images/sprites/juv_duck.webp", "baby_pig": "./assets/images/sprites/baby_pig.webp", "juv_pig": "./assets/images/sprites/juv_pig.webp", "baby_cow": "./assets/images/sprites/baby_cow.webp", "juv_cow": "./assets/images/sprites/juv_cow.webp", "baby_goat": "./assets/images/sprites/baby_goat.webp", "juv_goat": "./assets/images/sprites/juv_goat.webp", "baby_sheep": "./assets/images/sprites/baby_sheep.webp", "juv_sheep": "./assets/images/sprites/juv_sheep.webp"};

  const ANIM_DATA = {"farmer": "./assets/animations/farmer.webp", "animals": "./assets/animations/animals.webp", "pets": "./assets/animations/pets.webp", "machines": "./assets/animations/machines.webp"};

  const SPRITES = {}, ANIM_SHEETS = {};
  Object.keys(SPRITE_DATA).forEach(k => { const i = new Image(); i.src = SPRITE_DATA[k]; SPRITES[k] = i; });
  Object.keys(ANIM_DATA).forEach(k => { const i = new Image(); i.src = ANIM_DATA[k]; ANIM_SHEETS[k] = i; });

  // ==================== CONFIG MODULE (TÁCH BIỆT DỮ LIỆU & RENDER) ====================
  const GAME_CONFIG = {
    xpActions: {
      seed: 2, water: 3, feed: 4, collectAqua: 14, collectHive: 12,
      processStart: 2, sellShop: 10, expandLand: 25, buyAnimal: 6, stockAqua: 4
    },
    landTiers: [
      { id: 'tier_0', name: 'Khu Trang Trại Gốc', maxX: 21.2, lvl: 1, cost: 0, reqItems: {} },
      { id: 'tier_1', name: 'Đồng Cỏ Phía Đông I', maxX: 25.2, lvl: 3, cost: 450, reqItems: { plank: 2, bolt: 2 } },
      { id: 'tier_2', name: 'Thung Lũng Phía Đông II', maxX: 29.2, lvl: 5, cost: 1200, reqItems: { plank: 4, bolt: 4 } },
      { id: 'tier_3', name: 'Đồi Nắng Phía Đông III', maxX: 33.2, lvl: 8, cost: 2400, reqItems: { plank: 6, bolt: 6 } }
    ],
    gameVersion: 'v2.0.0',
    saveVersion: 9,
    cropExpandCost: { lvl: 2, coins: 180, plank: 2, bolt: 2 },
    changelog: [
      { ver: 'v2.0.0',    date: '2026-12', notes: 'Giai đoạn 5 (101-150): Tái thiết kế UI tối giản 85% không gian nông trại, bộ icon SVG hoạt hình, tái thiết kế địa hình/sông nước/cảnh quan, Bến Cảng & Giao thương Đường thủy 4 loại thuyền/6 điểm đến, Bản đồ thu nhỏ & Chế độ Ngắm cảnh chụp ảnh.' },
      { ver: 'v1.0.0',    date: '2026-12', notes: 'Phát hành 1.0: Kiểm định 96 tài nguyên, Điều phối chống kẹt & nhường đường xe tải, Camera lưu vị trí & nhảy nhanh, Vuốt thu hoạch nhiều máy, Giao dịch an toàn, Tổng kết Offline, Bảo vệ đa tab, Ẩn email, Chất lượng 3 mức & Bộ kiểm thử tự động.' },
      { ver: 'v6.0-beta', date: '2026-12', notes: 'Bổ sung Vườn cây ăn quả lâu năm, Nhà kính, Tưới tự động, Ủ phân & Phân bón hữu cơ, Chất lượng nông sản, 6 Chuyên môn, Nghiên cứu, Nhân công, Xe nông nghiệp nội bộ, Hợp đồng thương mại, Nhu cầu thị trường, Lưu 4 bố cục, Đường tự nối, Danh tiếng, Trung tâm Thông báo & Phím tắt.' },
      { ver: 'v5.2-beta', date: '2026-12', notes: 'Bổ sung Ngày/Đêm, 5 Thời tiết, Khách tham quan, Thú cưng nâng cao, Quà bất ngờ, Điểm danh 7 ngày, 8 Sự kiện, Chủ đề mùa, Nâng cấp công trình, 8 Vật liệu xây dựng, Sổ tay & Thống kê thật.' },
      { ver: 'v5.0',      date: '2026-12', notes: 'Nâng cấp hệ thống Animation, Va chạm Isometric, Xe giao hàng theo hàng đợi, Chuỗi cung ứng khép kín và Cửa hàng xem trước bản đồ.' }
    ],
    orchardTrees: [
      { id: 'orch_apple',  fruitId: 'apple',  name: 'Cây Táo Lâu Năm',  icon: '🍎', cost: 160, unlockLv: 2, cycleSec: 22, yieldQty: 3 },
      { id: 'orch_orange', fruitId: 'orange', name: 'Cây Cam Lâu Năm',  icon: '🍊', cost: 190, unlockLv: 2, cycleSec: 24, yieldQty: 3 },
      { id: 'orch_peach',  fruitId: 'peach',  name: 'Cây Đào Lâu Năm',  icon: '🍑', cost: 220, unlockLv: 3, cycleSec: 26, yieldQty: 3 },
      { id: 'orch_mango',  fruitId: 'mango',  name: 'Cây Xoài Lâu Năm', icon: '🥭', cost: 260, unlockLv: 4, cycleSec: 28, yieldQty: 4 }
    ],
    irrigationCatalog: [
      { id: 'drip',       name: 'Tưới Nhỏ Giọt',  icon: '💧', cost: 140, unlockLv: 2, radius: 1.35, upCost: 180 },
      { id: 'sprinkler',  name: 'Vòi Phun Tự Động', icon: '🚿', cost: 260, unlockLv: 3, radius: 2.15, upCost: 280 },
      { id: 'water_tank', name: 'Bể Chứa Nước',   icon: '🛢️', cost: 220, unlockLv: 3, radius: 0,    upCost: 240, bonusPct: 10 },
      { id: 'water_pump', name: 'Máy Bơm Nước',   icon: '⚙️', cost: 300, unlockLv: 4, radius: 0,    upCost: 320, bonusPct: 15 }
    ],
    researchTracks: [
      { id: 'res_crop',    name: 'Năng Suất Cây Trồng',  icon: '🌱', desc: '+6% tốc độ mọc cây mỗi cấp',           maxLv: 3, baseCost: 220, mat: 'wood',    timeSec: 18, unlockLv: 2 },
      { id: 'res_water',   name: 'Hiệu Suất Tưới Nước',  icon: '💧', desc: '+10% hiệu quả tưới nước mỗi cấp',      maxLv: 3, baseCost: 240, mat: 'stone',   timeSec: 20, unlockLv: 2 },
      { id: 'res_craft',   name: 'Hiệu Quả Chế Biến',    icon: '🏭', desc: '+6% tốc độ nhà máy mỗi cấp',           maxLv: 3, baseCost: 280, mat: 'brick',   timeSec: 24, unlockLv: 3 },
      { id: 'res_storage', name: 'Tối Ưu Sức Chứa Kho',  icon: '📦', desc: '+30 Silo & +30 Barn mỗi cấp',          maxLv: 3, baseCost: 260, mat: 'plank',   timeSec: 22, unlockLv: 3 },
      { id: 'res_deliv',   name: 'Tối Ưu Giao Hàng',     icon: '🚚', desc: '+8% tiền thưởng đơn hàng mỗi cấp',     maxLv: 3, baseCost: 320, mat: 'cement',  timeSec: 26, unlockLv: 4 }
    ],
    workerRoles: [
      { id: 'w_water',   name: 'Nhân Công Tưới Tiêu',  icon: '💧', wage: 90,  shiftSec: 120, unlockLv: 2, desc: 'Tự động đến tưới các ô cây chưa tưới.' },
      { id: 'w_harvest', name: 'Nhân Công Thu Hoạch',  icon: '🧺', wage: 110, shiftSec: 120, unlockLv: 2, desc: 'Tự động thu hoạch cây chín vào kho Silo (nếu còn chỗ).' },
      { id: 'w_feed',    name: 'Nhân Công Chăn Nuôi',  icon: '🥣', wage: 120, shiftSec: 120, unlockLv: 3, desc: 'Tự động thu sản phẩm & cho vật nuôi ăn (giữ lại ít nhất 1 thức ăn).' },
      { id: 'w_cart',    name: 'Nhân Công Vận Chuyển', icon: '🛒', wage: 100, shiftSec: 120, unlockLv: 3, desc: 'Tự động thu thành phẩm từ nhà máy đã hoàn thành về kho Barn.' }
    ],
    contractsCatalog: [
      { id: 'ct_bakery',  npc: 'Tiệm Bánh Phố Cổ',   icon: '🍞', itemId: 'bread', qty: 4, coins: 340, xp: 55, rep: 25, unlockLv: 2, durSec: 600 },
      { id: 'ct_dairy',   npc: 'Nhà Hàng Sữa Tươi',  icon: '🥛', itemId: 'milk',  qty: 6, coins: 380, xp: 60, rep: 30, unlockLv: 2, durSec: 600 },
      { id: 'ct_juice',   npc: 'Xưởng Nước Ép Xanh', icon: '🍎', itemId: 'apple', qty: 8, coins: 320, xp: 50, rep: 25, unlockLv: 2, durSec: 600 },
      { id: 'ct_aqua',    npc: 'Chợ Thủy Sản Ven Sông',icon:'🐟',itemId: 'carp',  qty: 5, coins: 460, xp: 75, rep: 35, unlockLv: 3, durSec: 600 },
      { id: 'ct_loom',    npc: 'Cửa Hàng Thời Trang',icon: '🧵', itemId: 'fabric',qty: 4, coins: 520, xp: 85, rep: 45, unlockLv: 5, durSec: 600 }
    ],
    longTermGoals: [
      { id: 'lt_farm',  name: 'Trang Trại Trồng Trọt Chuyên Nghiệp', icon: '🌾', stat: 'harvested',       tiers: [20, 60, 150] },
      { id: 'lt_live',  name: 'Trang Trại Chăn Nuôi Quy Mô Lớn',     icon: '🐄', stat: 'livestockPicked', tiers: [10, 30, 80] },
      { id: 'lt_craft', name: 'Trung Tâm Chế Biến Nông Sản',         icon: '🏭', stat: 'machinePicked',   tiers: [10, 30, 75] },
      { id: 'lt_aqua',  name: 'Trang Trại Thủy Sản Trù Phú',         icon: '🐟', stat: 'aquaPicked',      tiers: [5, 15, 40] },
      { id: 'lt_eco',   name: 'Nông Trại Sinh Thái Bền Vững',        icon: '♻️', stat: 'composted',       tiers: [3, 10, 25] },
      { id: 'lt_trade', name: 'Trang Trại Thương Mại Thịnh Vượng',   icon: '🚚', stat: 'orders',          tiers: [5, 15, 40] },
      { id: 'lt_decor', name: 'Nông Trại Trang Trí Nghệ Thuật',      icon: '✨', stat: 'decorPlaced',     tiers: [3, 10, 25] }
    ],
    dailyRewards: [
      { day: 1, title: 'Ngày 1', desc: '+150 Xu',           icon: '🪙', reward: { coins: 150 } },
      { day: 2, title: 'Ngày 2', desc: '+5 Lúa mì & +5 Ngô',icon: '🌾', reward: { items: { wheat: 5, corn: 5 } } },
      { day: 3, title: 'Ngày 3', desc: '+6 Cám & Thức ăn',  icon: '🥣', reward: { items: { feed_poultry: 3, feed_livestock: 3 } } },
      { day: 4, title: 'Ngày 4', desc: '+2 Gỗ, Đá, Gạch',   icon: '🧱', reward: { items: { wood: 2, stone: 2, brick: 2 } } },
      { day: 5, title: 'Ngày 5', desc: '+300 Xu',           icon: '🪙', reward: { coins: 300 } },
      { day: 6, title: 'Ngày 6', desc: '+1 Khóm Hoa Rực Rỡ',icon: '🌸', reward: { decor: 'dec_flowers' } },
      { day: 7, title: 'Ngày 7', desc: 'Hộp Quà Đặc Biệt (+500 Xu, +5 💎, +2 Xi măng)', icon: '🎁', reward: { coins: 500, diamonds: 5, items: { cement: 2, toolbox: 1 } } }
    ],
    events: [
      { id: 'ev_harvest',   name: 'Ngày Hội Thu Hoạch',    icon: '🌾', stat: 'harvested',       desc: 'Thu hoạch nông sản để tích điểm đổi quà lễ hội!', milestones: [{ pts: 5, coins: 150, item: 'wood', qty: 2 }, { pts: 15, coins: 320, item: 'cement', qty: 2 }, { pts: 30, coins: 600, decor: 'statue_farmer' }] },
      { id: 'ev_fruit',     name: 'Lễ Hội Trái Cây',       icon: '🍎', stat: 'harvested',       desc: 'Thu hoạch các loại trái cây tươi ngọt trên trang trại!', milestones: [{ pts: 5, coins: 160, item: 'brick', qty: 2 }, { pts: 12, coins: 340, item: 'nail', qty: 3 }, { pts: 25, coins: 620, decor: 'dec_flowers' }] },
      { id: 'ev_livestock', name: 'Tuần Lễ Chăn Nuôi',     icon: '🐄', stat: 'livestockPicked', desc: 'Chăm sóc và thu sản phẩm từ đàn vật nuôi!', milestones: [{ pts: 3, coins: 150, item: 'feed_livestock', qty: 4 }, { pts: 8, coins: 320, item: 'plank', qty: 3 }, { pts: 16, coins: 600, decor: 'statue_cow' }] },
      { id: 'ev_aqua',      name: 'Ngày Hội Thủy Sản',     icon: '🐟', stat: 'aquaPicked',      desc: 'Nuôi và thu hoạch cá, tôm, cua ven sông!', milestones: [{ pts: 2, coins: 180, item: 'feed_aqua', qty: 4 }, { pts: 5, coins: 360, item: 'stone', qty: 3 }, { pts: 10, coins: 650, decor: 'dec_fountain' }] },
      { id: 'ev_flower',    name: 'Lễ Hội Hoa',            icon: '🌸', stat: 'watered',         desc: 'Tưới nước chăm sóc vườn cây và hoa nở rộ!', milestones: [{ pts: 4, coins: 140, item: 'wood', qty: 3 }, { pts: 10, coins: 300, item: 'screw', qty: 3 }, { pts: 20, coins: 580, decor: 'dec_lamp' }] },
      { id: 'ev_craft',     name: 'Tuần Lễ Sản Xuất',      icon: '🏭', stat: 'machinePicked',   desc: 'Vận hành nhà máy và thu hoạch thành phẩm!', milestones: [{ pts: 3, coins: 170, item: 'bolt', qty: 2 }, { pts: 8, coins: 350, item: 'toolbox', qty: 2 }, { pts: 16, coins: 660, decor: 'statue_windmill' }] },
      { id: 'ev_delivery',  name: 'Ngày Hội Giao Hàng',    icon: '🚚', stat: 'orders',          desc: 'Điều xe tải giao thật nhiều đơn hàng đúng hẹn!', milestones: [{ pts: 2, coins: 200, item: 'plank', qty: 2 }, { pts: 5, coins: 420, item: 'cement', qty: 3 }, { pts: 10, coins: 750, decor: 'dec_table' }] },
      { id: 'ev_decor',     name: 'Cuộc Thi Trang Trí',    icon: '✨', stat: 'decorPlaced',     desc: 'Sáng tạo không gian trang trại đẹp mắt theo phong cách riêng!', milestones: [{ pts: 2, coins: 180, item: 'brick', qty: 2 }, { pts: 5, coins: 380, item: 'toolbox', qty: 2 }, { pts: 9, coins: 680, decor: 'dec_fountain' }] }
    ],
    themes: [
      { id: 'summer',    name: 'Mùa Hè Nắng Ấm',   icon: '☀️', tint: null, particle: null },
      { id: 'spring',    name: 'Mùa Xuân Hoa Đào', icon: '🌸', tint: 'rgba(255,228,236,0.08)', particle: 'petal' },
      { id: 'autumn',    name: 'Mùa Thu Lá Vàng',  icon: '🍁', tint: 'rgba(251,146,60,0.10)',  particle: 'autumn' },
      { id: 'winter',    name: 'Mùa Đông Tuyết Rơi',icon: '❄️', tint: 'rgba(186,230,253,0.12)', particle: 'snow' },
      { id: 'tet',       name: 'Tết Nguyên Đán',   icon: '🧧', tint: 'rgba(254,215,170,0.09)', particle: 'blossom_gold' },
      { id: 'midautumn', name: 'Tết Trung Thu',    icon: '🏮', tint: 'rgba(253,224,71,0.08)',  particle: 'lantern' },
      { id: 'christmas', name: 'Giáng Sinh An Lành',icon: '🎄', tint: 'rgba(191,219,254,0.11)', particle: 'snow' }
    ],
    maxCustomPlots: 36,
    orderCooldownSec: 12,
    featureUnlocks: [
      { id: 'watering', name: 'Bình Tưới Nước', icon: '💧', level: 1, desc: 'Tưới nước giúp cây lớn nhanh hơn và tiếp tục phát triển khi thoát game.', guide: 'Chọn 💧 Tưới ở thanh công cụ rồi vuốt qua ô cây đang mọc!', focusType: 'tool', focusTarget: 'water' },
      { id: 'livestock_basic', name: 'Chăn Nuôi Cơ Bản (Gà)', icon: '🐔', level: 1, desc: 'Cho từng con gà ăn cám gia cầm để thu hoạch trứng tươi.', guide: 'Chạm hoặc vuốt qua Chuồng Gà để cho ăn và thu trứng!', focusType: 'building', focusTarget: 'pen_chicken' },
      { id: 'feedmill', name: 'Máy Xay Bột & Thức Ăn', icon: '🌾', level: 1, desc: 'Xay bột mì, cám gia cầm, thức ăn gia súc và thức ăn thủy sản.', guide: 'Chạm Máy Thức Ăn ở khu xưởng để xay bột mì và thức ăn!', focusType: 'building', focusTarget: 'feedmill' },
      { id: 'bakery', name: 'Lò Bánh', icon: '🍞', level: 2, desc: 'Nướng bánh mì từ bột mì, bánh quy, donut và bánh kem thơm ngon.', guide: 'Lò Bánh đã mở! Chạm vào Lò Bánh để kéo công thức vào hàng đợi.', focusType: 'building', focusTarget: 'bakery', buildings: ['bakery'] },
      { id: 'shop', name: 'Quầy Nông Sản & Chợ', icon: '🏪', level: 2, desc: 'Bày bán nông sản, quảng cáo gian hàng và ghé chợ bạn bè.', guide: 'Chạm nút 🏪 Chợ hoặc Quầy Nông Sản để đăng bán hàng kiếm Xu!', focusType: 'ui', focusTarget: 'btn-open-shop', buildings: ['shop'] },
      { id: 'livestock_cow_duck', name: 'Chuồng Bò & Ao Vịt', icon: '🐄', level: 2, desc: 'Nuôi bò lấy sữa tươi và nuôi vịt lấy trứng vịt.', guide: 'Chuồng Bò và Ao Vịt đã sẵn sàng cho ăn!', focusType: 'building', focusTarget: 'pen_cow', buildings: ['pen_cow', 'pen_duck'] },
      { id: 'truck_delivery', name: 'Hệ Thống Giao Hàng Xe Tải', icon: '🚚', level: 2, desc: 'Nhận thẻ đơn hàng và điều xe tải nhỏ giao hàng kiếm nhiều Xu & XP.', guide: 'Mở nút 🚚 Đơn hoặc chạm Xe Tải để xác nhận chuyến giao đầu tiên!', focusType: 'ui', focusTarget: 'btn-open-truck', buildings: ['truck'] },
      { id: 'dairy_sugar', name: 'Máy Sữa & Máy Đường', icon: '🧀', level: 3, desc: 'Chế biến bơ, phô mai, sữa chua, đường nâu và đường trắng.', guide: 'Máy Sữa và Máy Đường ở khu xưởng phía trên đã mở khóa!', focusType: 'building', focusTarget: 'm_dairy', buildings: ['m_dairy', 'm_sugar'] },
      { id: 'livestock_pig', name: 'Chuồng Lợn', icon: '🐷', level: 3, desc: 'Chăn nuôi lợn tăng sản lượng nông trại.', guide: 'Chạm vào Chuồng Lợn để chăm sóc đàn lợn mới!', focusType: 'building', focusTarget: 'pen_pig', buildings: ['pen_pig'] },
      { id: 'aquaculture_fish', name: 'Ao Nuôi Cá', icon: '🐟', level: 3, desc: 'Thả cá giống, cho ăn thức ăn thủy sản và thu hoạch cá tươi.', guide: 'Chạm Ao Nuôi Cá bên bờ sông trái để thả giống và nuôi cá!', focusType: 'building', focusTarget: 'aq_fish', buildings: ['aq_fish'] },
      { id: 'livestock_goat_sheep', name: 'Chuồng Dê & Chuồng Cừu', icon: '🐐', level: 4, desc: 'Thu sữa dê bổ dưỡng và len cừu mềm mại.', guide: 'Chuồng Dê và Chuồng Cừu đã mở khóa tại khu chăn nuôi!', focusType: 'building', focusTarget: 'pen_goat', buildings: ['pen_goat', 'pen_sheep'] },
      { id: 'juice_kitchen', name: 'Máy Ép Quả & Bếp Thực Phẩm', icon: '🍕', level: 4, desc: 'Chế biến nước ép, mứt, pizza, sandwich, mì pasta và sushi.', guide: 'Máy Ép Quả & Bếp Thực Phẩm đã sẵn sàng hoạt động!', focusType: 'building', focusTarget: 'm_juice', buildings: ['m_juice', 'm_kitchen'] },
      { id: 'aqua_shrimp_crab', name: 'Hồ Tôm & Bể Cua', icon: '🦐', level: 4, desc: 'Mở rộng khu nuôi trồng thủy sản với tôm tươi và cua đồng.', guide: 'Hồ Nuôi Tôm và Bể Nuôi Cua ven sông đã mở khóa!', focusType: 'building', focusTarget: 'aq_shrimp', buildings: ['aq_shrimp', 'aq_crab'] },
      { id: 'bee_zone', name: 'Khu Nuôi Ong & Quay Mật', icon: '🍯', level: 5, desc: 'Ong bay hút mật hoa, thu hoạch mật ong và sáp ong.', guide: 'Khu Nuôi Ong góc trên phải đã mở khóa!', focusType: 'building', focusTarget: 'bee_hive', buildings: ['bee_hive', 'bee_extractor'] },
      { id: 'coffee_loom', name: 'Xưởng Cà Phê & Dệt May', icon: '🧵', level: 5, desc: 'Pha cà phê sữa, sô-cô-la nóng và dệt vải, áo, váy, khăn len.', guide: 'Xưởng Cacao/Cà Phê và Xưởng Dệt May đã mở khóa!', focusType: 'building', focusTarget: 'm_coffee', buildings: ['m_coffee', 'm_loom'] }
    ],
    tutorialQuests: [
      { id: 'tq_seed',    title: 'Gieo hạt đầu tiên',          desc: 'Chọn hạt giống ở thanh dưới rồi chạm/vuốt qua ô đất trống.',         stat: 'planted',         goal: 1, coins: 60,  xp: 15, dia: 1, focusType: 'plot',     focusTarget: 'empty' },
      { id: 'tq_water',   title: 'Tưới nước cho cây trồng',    desc: 'Chọn công cụ 💧 Tưới rồi chạm/vuốt qua ô cây đang lớn.',             stat: 'watered',         goal: 1, coins: 70,  xp: 15, dia: 1, focusType: 'tool',     focusTarget: 'water' },
      { id: 'tq_harvest', title: 'Thu hoạch nông sản đầu tiên', desc: 'Chạm hoặc vuốt qua 2 ô cây đã chín để thu hoạch.',                  stat: 'harvested',       goal: 2, coins: 90,  xp: 20, dia: 1, focusType: 'plot',     focusTarget: 'ripe' },
      { id: 'tq_feed',    title: 'Cho vật nuôi ăn',            desc: 'Chạm vào Chuồng Gà (hoặc chuồng đang đói) để cho ăn.',              stat: 'fed',             goal: 1, coins: 100, xp: 20, dia: 1, focusType: 'building', focusTarget: 'pen_chicken' },
      { id: 'tq_collect', title: 'Thu sản phẩm chăn nuôi',     desc: 'Thu hoạch trứng hoặc sữa từ vật nuôi đã sẵn sàng.',                 stat: 'livestockPicked', goal: 1, coins: 110, xp: 25, dia: 1, focusType: 'building', focusTarget: 'pen_chicken' },
      { id: 'tq_craft',   title: 'Khởi động máy chế biến',     desc: 'Mở Máy Xay & Thức Ăn, kéo hoặc chạm công thức vào hàng đợi.',       stat: 'crafted',         goal: 1, coins: 120, xp: 25, dia: 2, focusType: 'building', focusTarget: 'feedmill' },
      { id: 'tq_pickm',   title: 'Thu thành phẩm chế biến',    desc: 'Thu hoạch thành phẩm khi máy chế biến hoàn thành.',                 stat: 'machinePicked',   goal: 1, coins: 130, xp: 30, dia: 2, focusType: 'building', focusTarget: 'feedmill' },
      { id: 'tq_sell',    title: 'Bán hàng tại Quầy Nông Sản', desc: 'Đăng bán sản phẩm tại Quầy Nông Sản và nhận Xu khi bán xong.',      stat: 'sold',            goal: 1, coins: 150, xp: 30, dia: 2, focusType: 'ui',       focusTarget: 'btn-open-shop' },
      { id: 'tq_order',   title: 'Giao đơn hàng Xe Tải',       desc: 'Mở Bảng Đơn Hàng và điều xe tải nhỏ giao thành công 1 đơn.',        stat: 'orders',          goal: 1, coins: 180, xp: 40, dia: 2, focusType: 'ui',       focusTarget: 'btn-open-truck' },
      { id: 'tq_expand',  title: 'Mở rộng đất trang trại',     desc: 'Mở thêm khu ruộng hoặc vùng đất phía Đông.',                        stat: 'expanded',        goal: 1, coins: 220, xp: 50, dia: 3, focusType: 'ui',       focusTarget: 'btn-open-expand' },
      { id: 'tq_unlock',  title: 'Mở khóa công trình mới',     desc: 'Đạt Cấp 3 trở lên để mở khóa các xưởng & chuồng mới.',              stat: 'levelReached',    goal: 3, coins: 260, xp: 60, dia: 4, focusType: 'building', focusTarget: 'm_dairy' }
    ],
    milestoneQuests: [
      { id: 'q_harv',  title: 'Thu hoạch 10 ô cây trồng',        stat: 'harvested', goal: 10, coins: 180, xp: 40, dia: 2 },
      { id: 'q_feed',  title: 'Cho vật nuôi ăn 5 lần',           stat: 'fed',       goal: 5,  coins: 200, xp: 45, dia: 2 },
      { id: 'q_craft', title: 'Chế biến 5 sản phẩm tại xưởng',   stat: 'crafted',   goal: 5,  coins: 240, xp: 55, dia: 3 },
      { id: 'q_sell',  title: 'Bán thành công 3 lô trên Quầy',   stat: 'sold',      goal: 3,  coins: 220, xp: 50, dia: 3 },
      { id: 'q_order', title: 'Giao thành công 3 đơn Xe tải',    stat: 'orders',    goal: 3,  coins: 320, xp: 75, dia: 4 }
    ],
    delivery: {
      colors: [
        { body: '#ef4444', dark: '#b91c1c', trim: '#fde047', name: 'Đỏ Cam' },
        { body: '#2563eb', dark: '#1d4ed8', trim: '#bae6fd', name: 'Xanh Dương' },
        { body: '#16a34a', dark: '#15803d', trim: '#fef08a', name: 'Xanh Lá' },
        { body: '#f59e0b', dark: '#b45309', trim: '#fff7ed', name: 'Vàng Nắng' }
      ],
      speed: 2.8,
      minDispatchGapSec: 2.2
    },
    decorCatalog: [
      { id: 'tree',            name: 'Cây Xanh Bóng Mát', icon: '🌳', sprite: 'tree',            price: 60,  lvl: 1, w: 74, ay: 0.88, fp: 0.45, rotatable: true },
      { id: 'dec_flowers',     name: 'Khóm Hoa Rực Rỡ',   icon: '🌸', sprite: 'dec_flowers',     price: 45,  lvl: 1, w: 56, ay: 0.82, fp: 0.35, rotatable: true, isFlower: true },
      { id: 'path_dirt',       name: 'Đường Đất',         icon: '🟫', sprite: null,              price: 15,  lvl: 1, w: 66, ay: 0.50, fp: 0.0,  isPath: true, pathColor: '#c98850', rotatable: false },
      { id: 'path_tile',       name: 'Đường Đá Cuội',     icon: '🪨', sprite: null,              price: 20,  lvl: 1, w: 66, ay: 0.50, fp: 0.0,  isPath: true, pathColor: '#cbd5e1', rotatable: false },
      { id: 'path_brick',      name: 'Đường Gạch Đỏ',     icon: '🧱', sprite: null,              price: 25,  lvl: 2, w: 66, ay: 0.50, fp: 0.0,  isPath: true, pathColor: '#c26b4a', rotatable: false },
      { id: 'path_wood',       name: 'Đường Lát Gỗ',      icon: '🪵', sprite: null,              price: 25,  lvl: 2, w: 66, ay: 0.50, fp: 0.0,  isPath: true, pathColor: '#b08968', rotatable: false },
      { id: 'path_fancy',      name: 'Đường Lát Hoa Văn', icon: '✨', sprite: null,              price: 35,  lvl: 3, w: 66, ay: 0.50, fp: 0.0,  isPath: true, pathColor: '#e9d8a6', rotatable: false },
      { id: 'fence_seg',       name: 'Hàng Rào Gỗ Trắng', icon: '🪵', sprite: null,              price: 25,  lvl: 1, w: 60, ay: 0.50, fp: 0.25, isFence: true, rotatable: true },
      { id: 'dec_lamp',        name: 'Đèn Sân Vườn',      icon: '🏮', sprite: 'dec_lamp',        price: 75,  lvl: 1, w: 38, ay: 0.90, fp: 0.25, rotatable: false, glow: true },
      { id: 'dec_table',       name: 'Bàn Ghế Sân Vườn',  icon: '🪑', sprite: 'dec_table',       price: 90,  lvl: 2, w: 62, ay: 0.84, fp: 0.42, rotatable: true },
      { id: 'dec_well',        name: 'Giếng Nước Đá',     icon: '🪣', sprite: 'dec_well',        price: 120, lvl: 2, w: 58, ay: 0.85, fp: 0.45, rotatable: false },
      { id: 'dec_fountain',    name: 'Đài Phun Nước',     icon: '⛲', sprite: 'dec_fountain',    price: 220, lvl: 3, w: 78, ay: 0.84, fp: 0.55, rotatable: false, waterJet: 'fountain' },
      { id: 'statue_farmer',   name: 'Tượng Nông Dân',    icon: '🗽', sprite: 'statue_farmer',   price: 260, lvl: 3, w: 52, ay: 0.88, fp: 0.40, rotatable: true },
      { id: 'statue_cow',      name: 'Tượng Bò Vàng',     icon: '🐂', sprite: 'statue_cow',      price: 300, lvl: 4, w: 60, ay: 0.88, fp: 0.45, rotatable: true },
      { id: 'statue_windmill', name: 'Cối Xay Gió Nhỏ',   icon: '🌬️', sprite: 'statue_windmill', price: 340, lvl: 4, w: 68, ay: 0.88, fp: 0.50, rotatable: false, windmill: true }
    ]
  };

  // ==================== GAME DATA (39 CROPS, FEEDS, FLOUR, 6 LIVESTOCK, 9 MACHINES, 3 AQUACULTURE, BEES) ====================
  const CROP_CATEGORIES = [
    { id: 'grain',      label: '🌾 Ngũ cốc' },
    { id: 'root',       label: '🥕 Củ' },
    { id: 'fruit',      label: '🍎 Quả' },
    { id: 'veg',        label: '🥦 Rau' },
    { id: 'industrial', label: '☕ Công nghiệp' }
  ];

  const ITEMS = {
    apple:{id:'apple',cat:'fruit',name:'Táo',icon:'🍎',storage:'silo',growSec:14,xp:6,basePrice:14,maxPrice:42,unlockLv:1},
    banana:{id:'banana',cat:'fruit',name:'Chuối',icon:'🍌',storage:'silo',growSec:14,xp:6,basePrice:14,maxPrice:42,unlockLv:1},
    orange:{id:'orange',cat:'fruit',name:'Cam',icon:'🍊',storage:'silo',growSec:16,xp:7,basePrice:16,maxPrice:48,unlockLv:1},
    mango:{id:'mango',cat:'fruit',name:'Xoài',icon:'🥭',storage:'silo',growSec:18,xp:8,basePrice:18,maxPrice:54,unlockLv:2},
    grape:{id:'grape',cat:'fruit',name:'Nho',icon:'🍇',storage:'silo',growSec:18,xp:8,basePrice:18,maxPrice:54,unlockLv:2},
    pear:{id:'pear',cat:'fruit',name:'Lê',icon:'🍐',storage:'silo',growSec:16,xp:7,basePrice:16,maxPrice:48,unlockLv:2},
    peach:{id:'peach',cat:'fruit',name:'Đào',icon:'🍑',storage:'silo',growSec:16,xp:7,basePrice:16,maxPrice:48,unlockLv:2},
    pineapple:{id:'pineapple',cat:'fruit',name:'Dứa',icon:'🍍',storage:'silo',growSec:20,xp:9,basePrice:20,maxPrice:60,unlockLv:3},
    strawberry:{id:'strawberry',cat:'fruit',name:'Dâu tây',icon:'🍓',storage:'silo',growSec:14,xp:6,basePrice:15,maxPrice:45,unlockLv:1},
    watermelon:{id:'watermelon',cat:'fruit',name:'Dưa hấu',icon:'🍉',storage:'silo',growSec:22,xp:10,basePrice:22,maxPrice:66,unlockLv:3},

    carrot:{id:'carrot',cat:'root',name:'Cà rốt',icon:'🥕',storage:'silo',growSec:12,xp:4,basePrice:10,maxPrice:30,unlockLv:1},
    potato:{id:'potato',cat:'root',name:'Khoai tây',icon:'🥔',storage:'silo',growSec:14,xp:5,basePrice:12,maxPrice:36,unlockLv:1},
    sweetpotato:{id:'sweetpotato',cat:'root',name:'Khoai lang',icon:'🍠',storage:'silo',growSec:14,xp:5,basePrice:12,maxPrice:36,unlockLv:2},
    beetroot:{id:'beetroot',cat:'root',name:'Củ dền',icon:'🟣',storage:'silo',growSec:15,xp:6,basePrice:14,maxPrice:42,unlockLv:2},
    radish:{id:'radish',cat:'root',name:'Củ cải đỏ',icon:'🔴',storage:'silo',growSec:10,xp:4,basePrice:9,maxPrice:27,unlockLv:1},
    garlic:{id:'garlic',cat:'root',name:'Tỏi',icon:'🧄',storage:'silo',growSec:14,xp:5,basePrice:13,maxPrice:39,unlockLv:2},
    onion:{id:'onion',cat:'root',name:'Hành tây',icon:'🧅',storage:'silo',growSec:14,xp:5,basePrice:12,maxPrice:36,unlockLv:2},
    ginger:{id:'ginger',cat:'root',name:'Gừng',icon:'🟤',storage:'silo',growSec:16,xp:6,basePrice:15,maxPrice:45,unlockLv:3},

    broccoli:{id:'broccoli',cat:'veg',name:'Súp lơ',icon:'🥦',storage:'silo',growSec:14,xp:5,basePrice:12,maxPrice:36,unlockLv:1},
    cabbage:{id:'cabbage',cat:'veg',name:'Bắp cải',icon:'🥬',storage:'silo',growSec:12,xp:4,basePrice:10,maxPrice:30,unlockLv:1},
    cucumber:{id:'cucumber',cat:'veg',name:'Dưa chuột',icon:'🥒',storage:'silo',growSec:13,xp:5,basePrice:11,maxPrice:33,unlockLv:1},
    eggplant:{id:'eggplant',cat:'veg',name:'Cà tím',icon:'🍆',storage:'silo',growSec:15,xp:6,basePrice:14,maxPrice:42,unlockLv:2},
    tomato:{id:'tomato',cat:'veg',name:'Cà chua',icon:'🍅',storage:'silo',growSec:14,xp:5,basePrice:12,maxPrice:36,unlockLv:1},
    bellpepper:{id:'bellpepper',cat:'veg',name:'Ớt chuông',icon:'🫑',storage:'silo',growSec:15,xp:6,basePrice:13,maxPrice:39,unlockLv:2},
    lettuce:{id:'lettuce',cat:'veg',name:'Xà lách',icon:'🥗',storage:'silo',growSec:10,xp:4,basePrice:9,maxPrice:27,unlockLv:1},
    okra:{id:'okra',cat:'veg',name:'Đậu bắp',icon:'🍃',storage:'silo',growSec:14,xp:5,basePrice:13,maxPrice:39,unlockLv:2},
    asparagus:{id:'asparagus',cat:'veg',name:'Măng tây',icon:'🌱',storage:'silo',growSec:16,xp:7,basePrice:16,maxPrice:48,unlockLv:3},
    pumpkin:{id:'pumpkin',cat:'veg',name:'Bí đỏ',icon:'🎃',storage:'silo',growSec:18,xp:8,basePrice:18,maxPrice:54,unlockLv:2},

    rice:{id:'rice',cat:'grain',name:'Lúa',icon:'🍚',storage:'silo',growSec:8,xp:3,basePrice:5,maxPrice:15,unlockLv:1},
    wheat:{id:'wheat',cat:'grain',name:'Lúa mì',icon:'🌾',storage:'silo',growSec:8,xp:3,basePrice:5,maxPrice:15,unlockLv:1},
    corn:{id:'corn',cat:'grain',name:'Ngô',icon:'🌽',storage:'silo',growSec:10,xp:4,basePrice:8,maxPrice:24,unlockLv:1},
    soybean:{id:'soybean',cat:'grain',name:'Đậu nành',icon:'🫘',storage:'silo',growSec:12,xp:4,basePrice:10,maxPrice:30,unlockLv:1},
    peanut:{id:'peanut',cat:'grain',name:'Đậu phộng',icon:'🥜',storage:'silo',growSec:14,xp:5,basePrice:12,maxPrice:36,unlockLv:2},
    barley:{id:'barley',cat:'grain',name:'Lúa mạch',icon:'🌿',storage:'silo',growSec:12,xp:4,basePrice:10,maxPrice:30,unlockLv:2},

    coffee:{id:'coffee',cat:'industrial',name:'Cà phê',icon:'☕',storage:'silo',growSec:20,xp:9,basePrice:20,maxPrice:60,unlockLv:4},
    cacao:{id:'cacao',cat:'industrial',name:'Ca cao',icon:'🍫',storage:'silo',growSec:22,xp:10,basePrice:22,maxPrice:66,unlockLv:4},
    cotton:{id:'cotton',cat:'industrial',name:'Bông vải',icon:'☁️',storage:'silo',growSec:16,xp:7,basePrice:16,maxPrice:48,unlockLv:3},
    sugarcane:{id:'sugarcane',cat:'industrial',name:'Mía',icon:'🎋',storage:'silo',growSec:14,xp:5,basePrice:12,maxPrice:36,unlockLv:2},
    chili:{id:'chili',cat:'industrial',name:'Ớt',icon:'🌶️',storage:'silo',growSec:15,xp:6,basePrice:14,maxPrice:42,unlockLv:2},

    // Livestock products
    egg:{id:'egg',name:'Trứng gà',icon:'🥚',storage:'barn',basePrice:18,maxPrice:54,unlockLv:1},
    duck_egg:{id:'duck_egg',name:'Trứng vịt',icon:'🦆',storage:'barn',basePrice:22,maxPrice:66,unlockLv:2},
    pork:{id:'pork',name:'Thịt lợn',icon:'🥓',storage:'barn',basePrice:28,maxPrice:84,unlockLv:3},
    milk:{id:'milk',name:'Sữa bò',icon:'🥛',storage:'barn',basePrice:24,maxPrice:72,unlockLv:2},
    goat_milk:{id:'goat_milk',name:'Sữa dê',icon:'🍼',storage:'barn',basePrice:30,maxPrice:90,unlockLv:4},
    wool:{id:'wool',name:'Len cừu',icon:'🐑',storage:'barn',basePrice:26,maxPrice:78,unlockLv:4},

    // Supply-chain intermediate & species-specific feeds
    flour:{id:'flour',name:'Bột mì',icon:'🥡',storage:'barn',basePrice:14,maxPrice:42,unlockLv:1},
    feed_poultry:{id:'feed_poultry',name:'Cám gia cầm',icon:'🌾',storage:'barn',basePrice:10,maxPrice:28,unlockLv:1},
    feed_livestock:{id:'feed_livestock',name:'Thức ăn gia súc',icon:'🥣',storage:'barn',basePrice:12,maxPrice:34,unlockLv:1},
    feed_aqua:{id:'feed_aqua',name:'Thức ăn thủy sản',icon:'🫧',storage:'barn',basePrice:12,maxPrice:34,unlockLv:3},
    feed:{id:'feed',name:'Thức ăn tổng hợp',icon:'🥣',storage:'barn',basePrice:10,maxPrice:28,unlockLv:1},

    // Processed goods
    bread:{id:'bread',name:'Bánh mì',icon:'🍞',storage:'barn',basePrice:28,maxPrice:84,unlockLv:2},
    cookie:{id:'cookie',name:'Bánh quy',icon:'🍪',storage:'barn',basePrice:36,maxPrice:108,unlockLv:3},
    cake:{id:'cake',name:'Bánh kem',icon:'🎂',storage:'barn',basePrice:95,maxPrice:280,unlockLv:4},
    donut:{id:'donut',name:'Donut',icon:'🍩',storage:'barn',basePrice:52,maxPrice:150,unlockLv:3},
    honey_cake:{id:'honey_cake',name:'Bánh mật ong',icon:'🧁',storage:'barn',basePrice:88,maxPrice:260,unlockLv:5},
    butter:{id:'butter',name:'Bơ',icon:'🧈',storage:'barn',basePrice:36,maxPrice:108,unlockLv:3},
    cheese:{id:'cheese',name:'Phô mai',icon:'🧀',storage:'barn',basePrice:54,maxPrice:162,unlockLv:4},
    yogurt:{id:'yogurt',name:'Sữa chua',icon:'🍶',storage:'barn',basePrice:44,maxPrice:132,unlockLv:3},
    icecream:{id:'icecream',name:'Kem tươi',icon:'🍨',storage:'barn',basePrice:70,maxPrice:210,unlockLv:4},
    whitesugar:{id:'whitesugar',name:'Đường trắng',icon:'🧂',storage:'barn',basePrice:28,maxPrice:84,unlockLv:3},
    brownsugar:{id:'brownsugar',name:'Đường nâu',icon:'🟫',storage:'barn',basePrice:24,maxPrice:72,unlockLv:3},
    syrup:{id:'syrup',name:'Siro mía',icon:'🍁',storage:'barn',basePrice:42,maxPrice:126,unlockLv:4},
    juice:{id:'juice',name:'Nước ép',icon:'🧃',storage:'barn',basePrice:45,maxPrice:135,unlockLv:4},
    jam:{id:'jam',name:'Mứt dâu',icon:'🥫',storage:'barn',basePrice:68,maxPrice:204,unlockLv:4},
    driedfruit:{id:'driedfruit',name:'Trái cây sấy',icon:'🍂',storage:'barn',basePrice:58,maxPrice:174,unlockLv:4},
    pizza:{id:'pizza',name:'Pizza',icon:'🍕',storage:'barn',basePrice:88,maxPrice:264,unlockLv:4},
    sandwich:{id:'sandwich',name:'Sandwich',icon:'🥪',storage:'barn',basePrice:62,maxPrice:186,unlockLv:4},
    pasta:{id:'pasta',name:'Mì Pasta',icon:'🍝',storage:'barn',basePrice:76,maxPrice:228,unlockLv:4},
    sushi:{id:'sushi',name:'Sushi',icon:'🍣',storage:'barn',basePrice:95,maxPrice:285,unlockLv:4},
    latte:{id:'latte',name:'Cà phê sữa',icon:'🧋',storage:'barn',basePrice:85,maxPrice:250,unlockLv:5},
    hotcocoa:{id:'hotcocoa',name:'Sô-cô-la',icon:'🥤',storage:'barn',basePrice:80,maxPrice:240,unlockLv:5},
    fabric:{id:'fabric',name:'Vải cotton',icon:'🧵',storage:'barn',basePrice:46,maxPrice:138,unlockLv:5},
    yarn:{id:'yarn',name:'Cuộn len',icon:'🧶',storage:'barn',basePrice:54,maxPrice:162,unlockLv:5},
    shirt:{id:'shirt',name:'Áo',icon:'👕',storage:'barn',basePrice:90,maxPrice:270,unlockLv:5},
    dress:{id:'dress',name:'Váy hoa',icon:'👗',storage:'barn',basePrice:110,maxPrice:330,unlockLv:6},
    scarf:{id:'scarf',name:'Khăn len',icon:'🧣',storage:'barn',basePrice:85,maxPrice:255,unlockLv:5},
    honey:{id:'honey',name:'Mật ong',icon:'🍯',storage:'barn',basePrice:60,maxPrice:180,unlockLv:5},
    beeswax:{id:'beeswax',name:'Sáp ong',icon:'🕯️',storage:'barn',basePrice:45,maxPrice:135,unlockLv:5},
    honey_tea:{id:'honey_tea',name:'Trà mật ong',icon:'🍵',storage:'barn',basePrice:78,maxPrice:234,unlockLv:5},

    // Aquaculture (strictly fish, shrimp, crab, snail — no lobster/pearl)
    carp:{id:'carp',name:'Cá chép',icon:'🐟',storage:'barn',basePrice:35,maxPrice:105,unlockLv:3},
    tilapia:{id:'tilapia',name:'Cá rô phi',icon:'🐟',storage:'barn',basePrice:32,maxPrice:96,unlockLv:3},
    salmon:{id:'salmon',name:'Cá hồi',icon:'🐠',storage:'barn',basePrice:55,maxPrice:165,unlockLv:3},
    shrimp:{id:'shrimp',name:'Tôm tươi',icon:'🦐',storage:'barn',basePrice:48,maxPrice:144,unlockLv:4},
    crab:{id:'crab',name:'Cua đồng',icon:'🦀',storage:'barn',basePrice:52,maxPrice:156,unlockLv:4},
    snail:{id:'snail',name:'Ốc đồng',icon:'🐌',storage:'barn',basePrice:28,maxPrice:84,unlockLv:4},

    // 8 Building & Upgrade materials
    wood:{id:'wood',name:'Gỗ',icon:'🌲',storage:'barn',basePrice:40,maxPrice:120,unlockLv:1},
    stone:{id:'stone',name:'Đá',icon:'🪨',storage:'barn',basePrice:45,maxPrice:135,unlockLv:1},
    brick:{id:'brick',name:'Gạch',icon:'🧱',storage:'barn',basePrice:55,maxPrice:165,unlockLv:1},
    nail:{id:'nail',name:'Đinh',icon:'📌',storage:'barn',basePrice:50,maxPrice:150,unlockLv:1},
    screw:{id:'screw',name:'Ốc vít',icon:'🔧',storage:'barn',basePrice:55,maxPrice:165,unlockLv:1},
    plank:{id:'plank',name:'Ván gỗ',icon:'🪵',storage:'barn',basePrice:60,maxPrice:180,unlockLv:1},
    cement:{id:'cement',name:'Xi măng',icon:'🪣',storage:'barn',basePrice:70,maxPrice:210,unlockLv:2},
    toolbox:{id:'toolbox',name:'Dụng cụ xây dựng',icon:'🧰',storage:'barn',basePrice:90,maxPrice:270,unlockLv:2},
    bolt:{id:'bolt',name:'Đinh tán',icon:'🔩',storage:'barn',basePrice:60,maxPrice:180,unlockLv:1},
    straw:{id:'straw',name:'Rơm rạ',icon:'🌾',storage:'barn',basePrice:6,maxPrice:18,unlockLv:1},
    veg_scrap:{id:'veg_scrap',name:'Phụ phẩm rau củ',icon:'🥬',storage:'barn',basePrice:6,maxPrice:18,unlockLv:1},
    manure:{id:'manure',name:'Phân chuồng',icon:'♻️',storage:'barn',basePrice:8,maxPrice:24,unlockLv:1},
    fertilizer:{id:'fertilizer',name:'Phân bón hữu cơ',icon:'🧪',storage:'barn',basePrice:22,maxPrice:66,unlockLv:1}
  };

  const CROPS = Object.values(ITEMS).filter(i => i.cat).map(i => i.id);

  // 100% Closed-Loop Supply Chain Recipes (every ingredient exists & is producible!)
  const RECIPES = {
    feedmill: [
      { id:'flour',          name:'Bột mì (×2)',          outQty:2, timeSec:7,  xp:6,  unlockLv:1, req:{wheat:2} },
      { id:'feed_poultry',   name:'Cám gia cầm (×4)',     outQty:4, timeSec:8,  xp:6,  unlockLv:1, req:{corn:1,wheat:1} },
      { id:'feed_livestock', name:'Thức ăn gia súc (×4)', outQty:4, timeSec:9,  xp:7,  unlockLv:1, req:{wheat:1,soybean:1,carrot:1} },
      { id:'feed_aqua',      name:'Thức ăn thủy sản (×4)',outQty:4, timeSec:9,  xp:8,  unlockLv:3, req:{rice:2,soybean:1} }
    ],
    bakery: [
      { id:'bread',      name:'Bánh mì',      outQty:1, timeSec:10, xp:9,  unlockLv:2, req:{flour:2} },
      { id:'cookie',     name:'Bánh quy',     outQty:1, timeSec:12, xp:12, unlockLv:3, req:{flour:1,egg:1,brownsugar:1} },
      { id:'donut',      name:'Donut',        outQty:1, timeSec:14, xp:14, unlockLv:3, req:{flour:2,egg:1,whitesugar:1} },
      { id:'cake',       name:'Bánh kem',     outQty:1, timeSec:18, xp:22, unlockLv:4, req:{flour:2,egg:2,milk:1,strawberry:2} },
      { id:'honey_cake', name:'Bánh mật ong', outQty:1, timeSec:16, xp:24, unlockLv:5, req:{flour:2,egg:1,honey:1} }
    ],
    m_dairy: [
      { id:'butter',   name:'Bơ',       outQty:1, timeSec:10, xp:10, unlockLv:3, req:{milk:2} },
      { id:'yogurt',   name:'Sữa chua', outQty:1, timeSec:12, xp:12, unlockLv:3, req:{milk:2,strawberry:1} },
      { id:'cheese',   name:'Phô mai',  outQty:1, timeSec:14, xp:15, unlockLv:4, req:{milk:2,goat_milk:1} },
      { id:'icecream', name:'Kem tươi', outQty:1, timeSec:15, xp:16, unlockLv:4, req:{milk:2,whitesugar:1} }
    ],
    m_sugar: [
      { id:'brownsugar', name:'Đường nâu',   outQty:1, timeSec:8,  xp:8,  unlockLv:3, req:{sugarcane:2} },
      { id:'whitesugar', name:'Đường trắng', outQty:1, timeSec:10, xp:10, unlockLv:3, req:{sugarcane:3} },
      { id:'syrup',      name:'Siro mía',    outQty:1, timeSec:14, xp:14, unlockLv:4, req:{sugarcane:4} }
    ],
    m_juice: [
      { id:'juice',      name:'Nước ép',      outQty:1, timeSec:10, xp:10, unlockLv:4, req:{orange:2,apple:1} },
      { id:'jam',        name:'Mứt dâu',      outQty:1, timeSec:15, xp:16, unlockLv:4, req:{strawberry:3,whitesugar:1} },
      { id:'driedfruit', name:'Trái cây sấy', outQty:1, timeSec:14, xp:14, unlockLv:4, req:{mango:2,banana:2} }
    ],
    m_kitchen: [
      { id:'sandwich', name:'Sandwich', outQty:1, timeSec:12, xp:14, unlockLv:4, req:{bread:1,lettuce:2,egg:1} },
      { id:'pasta',    name:'Mì Pasta', outQty:1, timeSec:14, xp:16, unlockLv:4, req:{flour:2,tomato:2,garlic:1} },
      { id:'pizza',    name:'Pizza',    outQty:1, timeSec:15, xp:18, unlockLv:4, req:{flour:2,tomato:2,cheese:1} },
      { id:'sushi',    name:'Sushi',    outQty:1, timeSec:16, xp:22, unlockLv:4, req:{rice:3,salmon:1} }
    ],
    m_coffee: [
      { id:'latte',    name:'Cà phê sữa', outQty:1, timeSec:12, xp:16, unlockLv:5, req:{coffee:2,milk:1} },
      { id:'hotcocoa', name:'Sô-cô-la',   outQty:1, timeSec:14, xp:18, unlockLv:5, req:{cacao:2,milk:1} }
    ],
    m_loom: [
      { id:'fabric', name:'Vải cotton', outQty:1, timeSec:10, xp:10, unlockLv:5, req:{cotton:3} },
      { id:'yarn',   name:'Cuộn len',   outQty:1, timeSec:10, xp:10, unlockLv:5, req:{wool:2} },
      { id:'shirt',  name:'Áo',         outQty:1, timeSec:15, xp:18, unlockLv:5, req:{fabric:2} },
      { id:'scarf',  name:'Khăn len',   outQty:1, timeSec:14, xp:16, unlockLv:5, req:{yarn:2} },
      { id:'dress',  name:'Váy hoa',    outQty:1, timeSec:16, xp:22, unlockLv:6, req:{fabric:2,cotton:2} }
    ],
    bee_extractor: [
      { id:'honey_tea', name:'Trà mật ong', outQty:1, timeSec:10, xp:14, unlockLv:5, req:{honey:1,orange:1} },
      { id:'beeswax',   name:'Nến sáp ong', outQty:2, timeSec:12, xp:15, unlockLv:5, req:{honey:1} }
    ]
  };
  Object.values(RECIPES).forEach(list => list.forEach(r => { if (ITEMS[r.id]) r.icon = ITEMS[r.id].icon; }));

  const LIVESTOCK_PENS = [
    { id:'pen_pig',    name:'Chuồng Lợn', sprite:'pen_pig',    product:'pork',     feedId:'feed_livestock', qtyPerAnimal:1, timeSec:15, xp:8,  gx:15.4, gy:9.4,  kind:'pig',     cnt:2, maxCap:4, animalCost:140, upgradeCost:220, unlockLv:3 },
    { id:'pen_cow',    name:'Chuồng Bò',  sprite:'pen_cow',    product:'milk',     feedId:'feed_livestock', qtyPerAnimal:1, timeSec:14, xp:8,  gx:19.0, gy:9.4,  kind:'cow',     cnt:2, maxCap:4, animalCost:130, upgradeCost:200, unlockLv:2 },
    { id:'pen_goat',   name:'Chuồng Dê',  sprite:'pen_goat',   product:'goat_milk',feedId:'feed_livestock', qtyPerAnimal:1, timeSec:16, xp:9,  gx:15.4, gy:12.6, kind:'goat',    cnt:2, maxCap:4, animalCost:160, upgradeCost:240, unlockLv:4 },
    { id:'pen_sheep',  name:'Chuồng Cừu', sprite:'pen_sheep',  product:'wool',     feedId:'feed_livestock', qtyPerAnimal:1, timeSec:15, xp:9,  gx:19.0, gy:12.6, kind:'sheep',   cnt:2, maxCap:4, animalCost:150, upgradeCost:230, unlockLv:4 },
    { id:'pen_chicken',name:'Chuồng Gà',  sprite:'pen_chicken',product:'egg',      feedId:'feed_poultry',   qtyPerAnimal:1, timeSec:12, xp:6,  gx:15.4, gy:15.6, kind:'chicken', cnt:3, maxCap:5, animalCost:70,  upgradeCost:150, unlockLv:1 },
    { id:'pen_duck',   name:'Ao Vịt',     sprite:'pen_duck',   product:'duck_egg', feedId:'feed_poultry',   qtyPerAnimal:1, timeSec:13, xp:7,  gx:19.0, gy:15.6, kind:'duck',    cnt:2, maxCap:5, animalCost:90,  upgradeCost:170, unlockLv:2 }
  ];

  const FRIENDS_STALLS = [
    { friend:'Nông trại Minh',avatar:'🧑‍🌾',item:'plank',qty:2,price:110,sold:false },
    { friend:'Vườn của Lan',  avatar:'👩‍🌾',item:'bolt', qty:2,price:110,sold:false },
    { friend:'Trại Bò Tuấn',  avatar:'🤠',  item:'milk', qty:4,price:95, sold:false },
    { friend:'Bếp Bánh Linh', avatar:'👩‍🍳',item:'bread',qty:2,price:90, sold:false }
  ];

  // ==================== WEB AUDIO SFX ====================
  let audioCtx = null, soundEnabled = true, bgmEnabled = false, bgmTimer = null;
  const BGM_NOTES = [261.6, 329.6, 392.0, 523.3, 392.0, 329.6, 293.7, 349.2, 440.0, 392.0, 329.6, 261.6];
  let bgmStep = 0;
  function toggleBGM(on) {
    bgmEnabled = on;
    if (bgmTimer) { clearInterval(bgmTimer); bgmTimer = null; }
    if (bgmEnabled) {
      ensureAudio(true);
      bgmTimer = setInterval(() => {
        if (!bgmEnabled || !audioCtx) return;
        const n = BGM_NOTES[bgmStep % BGM_NOTES.length]; bgmStep++;
        tone(n, 0.28, 'sine', 0.035, null, true);
      }, 460);
    }
  }
  function ensureAudio(force) {
    if (!soundEnabled && !force) return null;
    if (!audioCtx) { const AC = window.AudioContext || window.webkitAudioContext; if (AC) audioCtx = new AC(); }
    if (audioCtx && audioCtx.state === 'suspended') audioCtx.resume().catch(() => {});
    return audioCtx;
  }
  let masterVolume = 0.85;
  function tone(f, d = 0.09, t = 'sine', v = 0.1, to = null, force = false) {
    v = v * masterVolume; if (v <= 0.001) return;
    const c = ensureAudio(force); if (!c) return;
    const now = c.currentTime, o = c.createOscillator(), g = c.createGain();
    o.type = t; o.frequency.setValueAtTime(f, now);
    if (to) o.frequency.exponentialRampToValueAtTime(to, now + d);
    g.gain.setValueAtTime(v, now); g.gain.exponentialRampToValueAtTime(0.001, now + d);
    o.connect(g); g.connect(c.destination); o.start(now); o.stop(now + d);
  }
  const SFX = {
    plant:   () => tone(320, 0.08, 'triangle', 0.1, 460),
    water:   () => { tone(580, 0.07, 'sine', 0.07, 420); setTimeout(() => tone(700, 0.06, 'sine', 0.06, 520), 50); },
    harvest: () => { tone(520, 0.08, 'sine', 0.1, 780); setTimeout(() => tone(780, 0.08, 'sine', 0.08, 1040), 45); },
    coin:    () => { tone(987, 0.07, 'sine', 0.1); setTimeout(() => tone(1318, 0.13, 'sine', 0.1), 65); },
    animal:  () => { tone(420, 0.06, 'square', 0.04, 600); setTimeout(() => tone(500, 0.06, 'square', 0.03, 340), 60); },
    craft:   () => tone(380, 0.11, 'triangle', 0.09, 520),
    truck:   () => { tone(220, 0.1, 'sawtooth', 0.04, 260); setTimeout(() => tone(440, 0.12, 'triangle', 0.07), 90); },
    error:   () => tone(190, 0.12, 'sawtooth', 0.05, 130),
    ready:   () => { tone(880, 0.08, 'sine', 0.04, 1320); },
    levelup: () => [523, 659, 784, 1046].forEach((f, i) => setTimeout(() => tone(f, 0.15, 'triangle', 0.11), i * 80)),
    unlock:  () => [440, 554, 659, 880].forEach((f, i) => setTimeout(() => tone(f, 0.12, 'sine', 0.09), i * 70))
  };

  // ==================== STATE, OFFLINE PROGRESSION & SINGLE-SOURCE INVENTORY ====================
  const SAVE_KEY = 'nong_trai_ban_be_v8_masterplan';
  const cloud = { sb: null, user: null, status: 'off', lastSync: 0, timer: null, busy: false, dirty: false, err: '', conflict: null, syncing: false };
  const INIT_CROPS = [
    'apple','orange','banana','grape','strawberry',
    'wheat','wheat','corn','corn','rice',
    'carrot','potato','tomato','broccoli','pumpkin',
    'watermelon','coffee',null,null,null
  ];
  const PLOT_COORDS = [];
  let pIdx = 0;
  for (let r = 0; r < 5; r++) {
    for (const c of [7, 8, 10, 11]) {
      PLOT_COORDS.push({ gx: c, gy: 10 + r, init: INIT_CROPS[pIdx++] });
    }
  }

  function makeDefaultPenAnimals(p, idx) {
    const animals = [], now0 = Date.now();
    for (let i = 0; i < p.cnt; i++) {
      const isStarterBaby = (p.id === 'pen_chicken' && i === p.cnt - 1);
      const ready = !isStarterBaby && ((p.id === 'pen_chicken' && i < 2) || (idx < 2 && i === 0));
      animals.push({
        id: `${p.id}_a${i}`,
        growthStage: isStarterBaby ? 'baby' : 'adult',
        bornAt: now0,
        stageStartedAt: now0,
        stageDurationSec: isStarterBaby ? 24 : 0,
        careCount: 0,
        mood: 'active',
        state: isStarterBaby ? 'growing' : (ready ? 'ready' : 'hungry'),
        readyAt: 0
      });
    }
    return { cap: Math.min(p.maxCap, p.cnt + 1), animals };
  }

  function createDefaultState() {
    const now = Date.now(), inv = {};
    CROPS.forEach(id => { inv[id] = 4; });
    Object.assign(inv, {
      flour: 3, feed_poultry: 8, feed_livestock: 8, feed_aqua: 4, feed: 6,
      egg: 3, duck_egg: 2, pork: 2, milk: 3, goat_milk: 2, wool: 2,
      bread: 2, whitesugar: 2, brownsugar: 2, cheese: 2, fabric: 2, yarn: 2, salmon: 2, honey: 2, beeswax: 1,
      wood: 4, stone: 4, brick: 3, nail: 3, screw: 3, plank: 3, cement: 2, toolbox: 2, bolt: 3,
      straw: 3, veg_scrap: 2, manure: 2, fertilizer: 3
    });
    const pens = {}, penAnimals = {};
    LIVESTOCK_PENS.forEach((p, idx) => {
      penAnimals[p.id] = makeDefaultPenAnimals(p, idx);
      pens[p.id] = { state: penAnimals[p.id].animals.some(a => a.state === 'ready') ? 'ready' : 'hungry', readyAt: 0 };
    });
    return {
      level: 1, xp: 0, coins: 380, diamonds: 15, siloCap: 300, barnCap: 180,
      landExpanded: false, landTier: 0, layout: {},
      sandboxUnlockAll: false,
      unlockedFeatures: { watering: true, livestock_basic: true, feedmill: true },
      seenGuides: {},
      stats: {
        planted: 0, watered: 0, harvested: 0, fed: 0, livestockPicked: 0,
        crafted: 0, machinePicked: 0, sold: 0, orders: 0, expanded: 0, levelReached: 1,
        aquaPicked: 0, decorPlaced: 0, visitorsServed: 0, totalCoinsEarned: 0, playTimeSec: 0, composted: 0, contractsDone: 0
      },
      claimedQuests: {},
      completedTutorials: {},
      selectedCat: 'grain', selectedTool: 'harvest', inv,
      plots: PLOT_COORDS.map((pt, i) => ({
        id: i, gx: pt.gx, gy: pt.gy, crop: pt.init,
        plantedAt: pt.init ? (i < 10 ? now - 40000 : now - 4000) : 0,
        watered: i < 10,
        growthSecAccum: pt.init ? (i < 10 ? 40 : 3) : 0
      })),
      pens,
      penAnimals,
      machines: {
        bakery:{slots:3,queue:[],ready:[]}, m_dairy:{slots:3,queue:[],ready:[]},
        m_sugar:{slots:3,queue:[],ready:[]}, m_juice:{slots:3,queue:[],ready:[]},
        m_kitchen:{slots:3,queue:[],ready:[]}, feedmill:{slots:3,queue:[],ready:[]},
        m_coffee:{slots:3,queue:[],ready:[]}, m_loom:{slots:3,queue:[],ready:[]},
        bee_extractor:{slots:3,queue:[],ready:[]}
      },
      aquaculture: {
        aq_fish:  { stage:'ready',   cap:1, maxCap:3, stockedAt:0, readyAt:0, species:['carp','tilapia','salmon'], seedCost:40, growSec:16 },
        aq_shrimp:{ stage:'stocked', cap:1, maxCap:3, stockedAt:now, readyAt:0, species:['shrimp','snail'], seedCost:50, growSec:18 },
        aq_crab:  { stage:'empty',   cap:1, maxCap:3, stockedAt:0, readyAt:0, species:['crab','snail'], seedCost:55, growSec:20 }
      },
      beekeeping: { hives: 1, maxHives: 4, state: 'ready', readyAt: 0 },
      saveVersion: GAME_CONFIG.saveVersion,
      decorations: [],
      decorBag: {},
      buildingLevels: {}, // buildingId -> level (1..3)
      obstacles: [
        { uid: 'obs_1', kind: 'wild_tree', gx: 22.4, gy: 4.5, tool: 'axe',   reward: 'wood',  qty: 2, tier: 1 },
        { uid: 'obs_2', kind: 'rock',      gx: 23.6, gy: 7.2, tool: 'hammer',reward: 'stone', qty: 2, tier: 1 },
        { uid: 'obs_3', kind: 'stump',     gx: 22.8, gy: 11.4,tool: 'saw',   reward: 'wood',  qty: 2, tier: 1 },
        { uid: 'obs_4', kind: 'bush',      gx: 24.1, gy: 13.8,tool: 'shovel',reward: 'wood',  qty: 1, tier: 1 },
        { uid: 'obs_5', kind: 'wild_tree', gx: 26.8, gy: 5.5, tool: 'axe',   reward: 'wood',  qty: 3, tier: 2 },
        { uid: 'obs_6', kind: 'rock',      gx: 27.6, gy: 11.0,tool: 'hammer',reward: 'stone', qty: 3, tier: 2 }
      ],
      pets: {
        dog: { name: 'Mực',  fedAt: 0, petAt: 0, playAt: 0, happiness: 80, follow: false },
        cat: { name: 'Mướp', fedAt: 0, petAt: 0, playAt: 0, happiness: 80, follow: false }
      },
      daily: { dayIndex: 0, lastClaimDate: '' },
      eventState: { activeIdx: 0, startedAt: now, points: 0, claimedMilestones: {} },
      profile: {
        farmName: 'Nông Trại Xanh',
        avatar: '🧑‍🌾',
        playerId: 'NT-' + Math.random().toString(36).slice(2, 8).toUpperCase(),
        startedAt: now
      },
      settings: {
        bgm: false, sfx: true, volume: 85, weatherFx: true, envFx: true,
        dayNight: true, quality: 'high', fpsCap: 60, theme: 'summer', lang: 'vi'
      },
      discovered: { wheat: true, corn: true, rice: true, carrot: true, apple: true, egg: true, milk: true, flour: true },
      orchards: [
        { uid: 'orch_init_1', treeId: 'orch_apple', fruitId: 'apple', gx: 11.4, gy: 7.0, stage: 'ripe', growthSec: 22, harvests: 0 }
      ],
      greenhouse: { unlocked: false, level: 1, plots: [null, null, null, null] },
      irrigation: [], // { uid, id, gx, gy, radius, level }
      composter: { queue: [], ready: 0 },
      qualityBonus: {}, // itemId -> count of high-quality bonus units
      mastery: { farming: 0, livestock: 0, aqua: 0, crafting: 0, trading: 0, decor: 0 },
      research: { levels: {}, active: null }, // active: { id, finishAt }
      workers: {}, // roleId -> { active, paused, endsAt, tickT }
      contracts: [], // active accepted contracts: { id, npc, itemId, qty, delivered, coins, xp, rep, expiresAt, completed }
      reputation: 0,
      layoutPresets: {}, // slotName -> { layout, plots, decorations }
      layoutUndo: null,
      notifPrefs: { crops: true, livestock: true, machines: true, orders: true, quests: true, contracts: true },
      notifLog: [],
      analytics: { sessions: 1, seeds: 0, harvests: 0, feeds: 0, crafts: 0, orders: 0, levelUps: 0, landUnlocks: 0, purchases: 0, storageUps: 0 },
      longTermClaimed: {},
      orders: [],
      deliveryQueue: [],
      myShop: [null,null,null,null,null,null],
      friendStalls: FRIENDS_STALLS.map(s => ({ ...s }))
    };
  }

  let state = createDefaultState();

  function isFeatureUnlocked(featureId) {
    if (state.sandboxUnlockAll) return true;
    const f = GAME_CONFIG.featureUnlocks.find(x => x.id === featureId);
    if (!f) return true;
    return state.level >= f.level || !!(state.unlockedFeatures && state.unlockedFeatures[featureId]);
  }
  function isItemUnlocked(itemId) {
    if (state.sandboxUnlockAll) return true;
    const it = ITEMS[itemId];
    return !it || !it.unlockLv || state.level >= it.unlockLv;
  }
  function getBuildingUnlockInfo(bId) {
    if (state.sandboxUnlockAll) return null;
    for (const f of GAME_CONFIG.featureUnlocks) {
      if (f.buildings && f.buildings.includes(bId)) {
        if (!isFeatureUnlocked(f.id)) return f;
      }
    }
    return null;
  }

  function syncPenSummary(penId) {
    const pa = state.penAnimals && state.penAnimals[penId];
    if (!pa || !pa.animals) return;
    const anyReady = pa.animals.some(a => a.state === 'ready');
    const anyHungry = pa.animals.some(a => a.state === 'hungry');
    const prod = pa.animals.filter(a => a.state === 'producing');
    const soonest = prod.length ? Math.min(...prod.map(a => a.readyAt || 0)) : 0;
    state.pens[penId] = {
      state: anyReady ? 'ready' : (anyHungry ? 'hungry' : 'producing'),
      readyAt: soonest
    };
  }

  function hydrateState(p) {
    if (!(p && p.inv && Array.isArray(p.plots) && p.plots.length >= 10)) return false;
    const base = createDefaultState();
    state = Object.assign({}, base, p);
    state.inv = Object.assign({}, base.inv, p.inv);
    // Strict non-negative inventory enforcement
    Object.keys(state.inv).forEach(k => { state.inv[k] = Math.max(0, Math.floor(Number(state.inv[k]) || 0)); });
    state.pens = Object.assign({}, base.pens, p.pens || {});
    state.penAnimals = Object.assign({}, base.penAnimals, p.penAnimals || {});
    LIVESTOCK_PENS.forEach((pm, idx) => {
      if (!state.penAnimals[pm.id] || !Array.isArray(state.penAnimals[pm.id].animals)) {
        state.penAnimals[pm.id] = makeDefaultPenAnimals(pm, idx);
      }
      syncPenSummary(pm.id);
    });
    state.machines = Object.assign({}, base.machines, p.machines || {});
    Object.keys(state.machines).forEach(k => {
      const m = state.machines[k];
      if (!Array.isArray(m.queue)) m.queue = [];
      if (!Array.isArray(m.ready)) m.ready = [];
      if (!m.slots) m.slots = 3;
    });
    state.aquaculture = Object.assign({}, base.aquaculture, p.aquaculture || {});
    Object.keys(base.aquaculture).forEach(k => {
      const a = Object.assign({}, base.aquaculture[k], state.aquaculture[k] || {});
      if (!a.stage) a.stage = a.state === 'ready' ? 'ready' : (a.state === 'producing' ? 'growing' : 'empty');
      state.aquaculture[k] = a;
    });
    state.beekeeping = Object.assign({}, base.beekeeping, p.beekeeping || {});
    state.decorations = Array.isArray(p.decorations) ? p.decorations : [];
    state.decorBag = (p.decorBag && typeof p.decorBag === 'object') ? p.decorBag : {};
    state.buildingLevels = (p.buildingLevels && typeof p.buildingLevels === 'object') ? p.buildingLevels : {};
    state.obstacles = Array.isArray(p.obstacles) ? p.obstacles : base.obstacles;
    state.pets = {
      dog: Object.assign({}, base.pets.dog, (p.pets && p.pets.dog) || {}),
      cat: Object.assign({}, base.pets.cat, (p.pets && p.pets.cat) || {})
    };
    state.daily = Object.assign({}, base.daily, p.daily || {});
    state.eventState = Object.assign({}, base.eventState, p.eventState || {});
    state.profile = Object.assign({}, base.profile, p.profile || {});
    state.settings = Object.assign({}, base.settings, p.settings || {});
    state.discovered = Object.assign({}, base.discovered, p.discovered || {});
    state.orchards = Array.isArray(p.orchards) ? p.orchards : base.orchards;
    state.greenhouse = Object.assign({}, base.greenhouse, p.greenhouse || {});
    state.irrigation = Array.isArray(p.irrigation) ? p.irrigation : [];
    state.composter = Object.assign({}, base.composter, p.composter || {});
    state.qualityBonus = (p.qualityBonus && typeof p.qualityBonus === 'object') ? p.qualityBonus : {};
    state.mastery = Object.assign({}, base.mastery, p.mastery || {});
    state.research = Object.assign({}, base.research, p.research || {});
    if (!state.research.levels) state.research.levels = {};
    state.workers = (p.workers && typeof p.workers === 'object') ? p.workers : {};
    state.contracts = Array.isArray(p.contracts) ? p.contracts : [];
    state.reputation = Math.max(0, Number(p.reputation) || 0);
    state.layoutPresets = (p.layoutPresets && typeof p.layoutPresets === 'object') ? p.layoutPresets : {};
    state.notifPrefs = Object.assign({}, base.notifPrefs, p.notifPrefs || {});
    state.notifLog = Array.isArray(p.notifLog) ? p.notifLog.slice(-30) : [];
    state.analytics = Object.assign({}, base.analytics, p.analytics || {});
    state.analytics.sessions = (state.analytics.sessions || 0) + 1;
    state.longTermClaimed = (p.longTermClaimed && typeof p.longTermClaimed === 'object') ? p.longTermClaimed : {};
    state.harbor = (p.harbor && typeof p.harbor === 'object') ? p.harbor : null;
    soundEnabled = state.settings.sfx !== false;
    masterVolume = Math.max(0, Math.min(1, (state.settings.volume ?? 85) / 100));
    state.stats = Object.assign({}, base.stats, p.stats || {});
    state.stats.levelReached = Math.max(state.stats.levelReached || 1, state.level || 1);
    state.claimedQuests = p.claimedQuests || {};
    state.completedTutorials = p.completedTutorials || {};
    state.unlockedFeatures = Object.assign({}, base.unlockedFeatures, p.unlockedFeatures || {});
    state.seenGuides = p.seenGuides || {};
    state.deliveryQueue = Array.isArray(p.deliveryQueue) ? p.deliveryQueue : [];
    state.plots = p.plots.map((pl, idx) => Object.assign({ id: idx, watered: false, growthSecAccum: 0 }, pl));
    if (!Array.isArray(state.myShop) || state.myShop.length !== 6) state.myShop = base.myShop;
    if (!Array.isArray(state.friendStalls) || !state.friendStalls.length) state.friendStalls = base.friendStalls;
    reconcileOfflineProgress(Date.now());
    return true;
  }

  // Real-time offline progression for watered crops, animals, aquaculture, bees & factory queues
  function reconcileOfflineProgress(now) {
    const savedAt = Number(state._savedAt) || now;
    const elapsedSec = Math.max(0, (now - savedAt) / 1000);
    const beforeCounts = {
      crops: state.plots.filter(p => p.crop && ITEMS[p.crop] && (p.growthSecAccum || 0) >= ITEMS[p.crop].growSec).length,
      animals: LIVESTOCK_PENS.reduce((a, p) => a + ((state.penAnimals[p.id] && state.penAnimals[p.id].animals.filter(x => x.state === 'ready').length) || 0), 0),
      mach: Object.values(state.machines).reduce((a, m) => a + m.ready.length, 0)
    };
    // 1. Watered crops continue growing while offline; unwatered crops stay safe and never reset!
    state.plots.forEach(pl => {
      if (pl.crop && ITEMS[pl.crop]) {
        if (pl.watered) {
          pl.growthSecAccum = Math.min(ITEMS[pl.crop].growSec, (pl.growthSecAccum || 0) + elapsedSec);
        }
      }
    });
    // 2. Factory queues advance sequentially without double-deducting or double-granting
    Object.values(state.machines).forEach(m => {
      while (m.queue.length > 0 && m.queue[0].finishAt && now >= m.queue[0].finishAt) {
        const finished = m.queue.shift();
        m.ready.push(finished);
        if (m.queue.length > 0) {
          m.queue[0].finishAt = finished.finishAt + m.queue[0].timeSec * 1000;
        }
      }
    });
    // 3. Livestock animals finish digesting while offline (never die!)
    LIVESTOCK_PENS.forEach(p => {
      const pa = state.penAnimals[p.id];
      if (!pa) return;
      pa.animals.forEach(a => {
        if (a.state === 'producing' && now >= a.readyAt) a.state = 'ready';
      });
      syncPenSummary(p.id);
    });
    // 4. Aquaculture ponds & bees finish while offline
    Object.values(state.aquaculture).forEach(aq => {
      if (aq.stage === 'growing' && now >= aq.readyAt) aq.stage = 'ready';
    });
    if (state.beekeeping && state.beekeeping.state === 'gathering' && now >= state.beekeeping.readyAt) {
      state.beekeeping.state = 'ready';
    }
    if (typeof checkOfflineSummary === 'function') checkOfflineSummary(elapsedSec, beforeCounts);
  }

  function loadState() {
    let loaded = false;
    if (window.FarmersStorage && typeof window.FarmersStorage.loadBestLocal === 'function') {
      const parsed = window.FarmersStorage.loadBestLocal(SAVE_KEY);
      if (parsed) loaded = hydrateState(parsed);
    }
    if (!loaded) {
      try {
        const raw = localStorage.getItem(SAVE_KEY);
        if (raw) loaded = hydrateState(JSON.parse(raw));
      } catch (e) { loaded = false; }
    }
    if (!loaded) {
      try {
        const bak = localStorage.getItem(SAVE_KEY + '_backup');
        if (bak) loaded = hydrateState(JSON.parse(bak));
      } catch (e) { loaded = false; }
    }
    if (!loaded) state = createDefaultState();
    sanitizeState();
    if (!state.orders || state.orders.length < 3) state.orders = [generateOrder(), generateOrder(), generateOrder()];
    // Asynchronous recovery from IndexedDB if LocalStorage was cleared by mobile browser
    if (!loaded && window.FarmersStorage && typeof window.FarmersStorage.recoverFromIndexedDB === 'function') {
      window.FarmersStorage.recoverFromIndexedDB(SAVE_KEY).then(idbState => {
        if (idbState && hydrateState(idbState)) {
          sanitizeState();
          applyLayout();
          initCritters();
          updateHUD();
          if (typeof showToast === 'function') showToast('Đã khôi phục tiến trình nông trại từ bộ nhớ dự phòng!', 'good');
        }
      }).catch(() => {});
    }
  }

  function sanitizeState() {
    try {
      state.plots.forEach(p => { if (p.crop && !ITEMS[p.crop]) { p.crop = null; p.plantedAt = 0; p.watered = false; p.growthSecAccum = 0; } });
      Object.keys(state.inv).forEach(k => { if (!ITEMS[k]) delete state.inv[k]; else state.inv[k] = Math.max(0, Math.floor(Number(state.inv[k]) || 0)); });
      Object.values(state.machines).forEach(m => { m.queue = m.queue.filter(q => q && ITEMS[q.id]); m.ready = m.ready.filter(q => q && ITEMS[q.id]); });
      state.myShop = state.myShop.map(sl => (sl && ITEMS[sl.item]) ? sl : null);
      state.friendStalls = state.friendStalls.filter(f => f && ITEMS[f.item]);
      if (!state.friendStalls.length) state.friendStalls = FRIENDS_STALLS.map(f => ({ ...f }));
      state.orders = (state.orders || []).map(o => {
        if (o && o.cooldownUntil) return o;
        if (o && o.req && Object.keys(o.req).every(k => ITEMS[k])) return o;
        return generateOrder();
      });
      state.deliveryQueue = (state.deliveryQueue || []).filter(d => d && d.req && d.status !== 'completed');
      state.deliveryQueue.forEach(d => { if (d.status === 'delivering') d.status = 'pending'; });
      if (state.selectedTool !== 'harvest' && state.selectedTool !== 'water' && state.selectedTool !== 'fertilizer' && !CROPS.includes(state.selectedTool)) state.selectedTool = 'harvest';
      if (!CROP_CATEGORIES.some(c => c.id === state.selectedCat)) state.selectedCat = 'grain';
      state.landTier = Math.max(0, Math.min(GAME_CONFIG.landTiers.length - 1, Math.floor(Number(state.landTier) || 0)));
      if (!state.layout || typeof state.layout !== 'object') state.layout = {};
      Object.keys(state.layout).forEach(k => { const v = state.layout[k]; if (!DEFAULT_POS[k] || !v || !isFinite(v.gx) || !isFinite(v.gy)) delete state.layout[k]; });
      GAME_CONFIG.featureUnlocks.forEach(f => { if (state.level >= f.level) state.unlockedFeatures[f.id] = true; });
    } catch (e) { state = createDefaultState(); }
  }

  function saveState() {
    try {
      state._savedAt = Date.now();
      state.saveVersion = GAME_CONFIG.saveVersion;
      if (typeof cam !== 'undefined' && cam.x) state.camera = { x: Math.round(cam.x), y: Math.round(cam.y), zoom: Number(cam.zoom.toFixed(3)) };
      const serialized = JSON.stringify(state);
      if (window.FarmersStorage && typeof window.FarmersStorage.saveSyncAndAsync === 'function') {
        window.FarmersStorage.saveSyncAndAsync(SAVE_KEY, state, serialized);
      } else {
        localStorage.setItem(SAVE_KEY, serialized);
        localStorage.setItem(SAVE_KEY + '_backup', serialized);
      }
    } catch (e) {}
    cloudDirty();
  }
  function xpNext(lv) { return Math.floor(35 * Math.pow(lv, 1.35)); }
  function usedCap(type) { let t = 0; for (const k in state.inv) if (ITEMS[k] && ITEMS[k].storage === type) t += Math.max(0, state.inv[k] || 0); return t; }
  function canAdd(id, q = 1) { const m = ITEMS[id]; if (!m || q < 0) return false; return usedCap(m.storage) + q <= (m.storage === 'silo' ? state.siloCap : state.barnCap); }
  function addItem(id, q = 1) {
    if (!ITEMS[id] || q <= 0) return false;
    if (!canAdd(id, q)) {
      showToast(`${ITEMS[id].storage === 'silo' ? 'Kho Silo' : 'Kho Barn'} đã đầy! Sản phẩm được giữ nguyên, hãy bán bớt hoặc nâng cấp kho.`, 'warn');
      SFX.error();
      return false;
    }
    state.inv[id] = Math.max(0, (state.inv[id] || 0) + q);
    if (state.discovered) state.discovered[id] = true;
    // Near-full warning (>88%)
    const cap = ITEMS[id].storage === 'silo' ? state.siloCap : state.barnCap;
    const used = usedCap(ITEMS[id].storage);
    if (used / cap >= 0.88 && used < cap) {
      showToast(`⚠️ ${ITEMS[id].storage === 'silo' ? 'Kho Silo' : 'Kho Barn'} sắp đầy (${used}/${cap})!`, 'warn');
    }
    return true;
  }
  function consumeItem(id, q = 1) {
    if (!ITEMS[id] || q <= 0) return false;
    if ((state.inv[id] || 0) < q) return false;
    state.inv[id] = Math.max(0, (state.inv[id] || 0) - q);
    return true;
  }

  let pendingLevelUpInfo = null;
  function addXP(amt) {
    if (!amt || amt <= 0) return;
    state.xp += amt; pendingXP += amt; pendingXPAt = performance.now();
    let req = xpNext(state.level), leveledUp = false, totalBonusCoins = 0, totalBonusDia = 0;
    const newlyUnlocked = [];
    while (state.xp >= req) {
      state.xp -= req; state.level += 1;
      state.stats.levelReached = Math.max(state.stats.levelReached || 1, state.level);
      const bCoins = state.level * 60, bDia = state.level % 2 === 0 ? 2 : 1;
      state.coins += bCoins; state.diamonds = (state.diamonds || 0) + bDia;
      totalBonusCoins += bCoins; totalBonusDia += bDia; leveledUp = true;
      GAME_CONFIG.featureUnlocks.forEach(f => {
        if (f.level === state.level && !state.unlockedFeatures[f.id]) {
          state.unlockedFeatures[f.id] = true; newlyUnlocked.push(f);
        }
      });
      req = xpNext(state.level);
    }
    if (leveledUp) {
      showToast(`🎉 Lên cấp ${state.level}! +${totalBonusCoins} Xu · +${totalBonusDia} 💎`, 'levelup');
      SFX.levelup(); confetti(cam.x, cam.y - 30);
      pendingLevelUpInfo = { level: state.level, coins: totalBonusCoins, dia: totalBonusDia, unlocks: newlyUnlocked };
      setTimeout(() => {
        if (pendingLevelUpInfo && !activeModal) { openLevelUpModal(pendingLevelUpInfo); pendingLevelUpInfo = null; }
      }, 450);
    }
    checkTutorialProgress();
  }

  function addCoins(amt) {
    if (!amt || amt <= 0) return;
    state.coins = Math.max(0, (state.coins || 0) + amt);
    if (state.stats) state.stats.totalCoinsEarned = (state.stats.totalCoinsEarned || 0) + amt;
  }
  function recordStat(key, inc = 1) {
    if (!state.stats) state.stats = {};
    state.stats[key] = (state.stats[key] || 0) + inc;
    if (state.eventState && GAME_CONFIG.events) {
      const ev = GAME_CONFIG.events[state.eventState.activeIdx % GAME_CONFIG.events.length];
      if (ev && ev.stat === key) state.eventState.points = (state.eventState.points || 0) + inc;
    }
    checkTutorialProgress();
  }
  function getActiveTutorialQuest() {
    for (const q of GAME_CONFIG.tutorialQuests) {
      if (!state.completedTutorials || !state.completedTutorials[q.id]) return q;
    }
    return null;
  }
  function checkTutorialProgress() {
    const q = getActiveTutorialQuest();
    if (!q) { updateQuestTracker(); return; }
    const val = q.stat === 'levelReached' ? state.level : ((state.stats && state.stats[q.stat]) || 0);
    if (val >= q.goal && !state.completedTutorials[q.id]) {
      state.completedTutorials[q.id] = true;
      state.coins += q.coins; state.diamonds = (state.diamonds || 0) + q.dia;
      SFX.levelup(); showToast(`📋 Hoàn thành: ${q.title}! +${q.coins} Xu · +${q.xp} XP`, 'good');
      addXP(q.xp); saveState();
    }
    updateQuestTracker();
  }

  // Strictly only requests unlocked items, scaling difficulty & reward with level!
  function generateOrder() {
    const pool = Object.values(ITEMS)
      .filter(it => isItemUnlocked(it.id) && !['plank', 'bolt', 'feed', 'feed_poultry', 'feed_livestock', 'feed_aqua'].includes(it.id))
      .map(it => it.id);
    const req = {}; let v = 0, x = 0;
    const itemTypes = state.level >= 4 ? (Math.random() < 0.45 ? 3 : 2) : (state.level >= 2 ? (Math.random() < 0.7 ? 2 : 1) : 1);
    for (let i = 0; i < itemTypes; i++) {
      const k = pool[Math.floor(Math.random() * pool.length)];
      const qty = CROPS.includes(k) ? 2 + Math.floor(Math.random() * (2 + Math.min(3, state.level))) : 1 + (state.level >= 4 && Math.random() < 0.35 ? 1 : 0);
      req[k] = (req[k] || 0) + qty;
    }
    const mult = 1.65 + Math.min(0.6, (state.level - 1) * 0.08);
    for (const k in req) {
      v += ITEMS[k].basePrice * req[k] * mult;
      x += Math.max(5, Math.round(ITEMS[k].basePrice * 0.52)) * req[k];
    }
    const buyers = ['Tiệm Bác Ba', 'Trường làng', 'Quán ven sông', 'Chợ cuối tuần', 'Bếp Cô Tư', 'Nhà hàng Phố Cổ', 'Tiệm Bánh Phố Xanh'];
    return {
      id: 'ord_' + Date.now().toString(36) + '_' + Math.random().toString(36).slice(2, 6),
      buyer: buyers[Math.floor(Math.random() * buyers.length)],
      req, coins: Math.round(v), xp: Math.round(x), rewarded: false
    };
  }

  const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

  // ==================== REDESIGNED ITEM VISUAL ICONS & SMART NOTIFICATIONS ====================
  const floaters = [], particles = [], flyItems = [];
  const clamp01 = t => Math.max(0, Math.min(1, t));
  const easeOutCubic = t => 1 - Math.pow(1 - t, 3);
  const easeInOutQuad = t => t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
  const easeOutBack = t => { const c1 = 1.70158, c3 = c1 + 1; return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2); };
  const easeOutElastic = t => t <= 0 ? 0 : t >= 1 ? 1 : Math.pow(2, -9 * t) * Math.sin((t * 10 - 0.75) * (2 * Math.PI) / 3) + 1;
  const hashStr = s => { let h = 7; for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) >>> 0; return h; };
  let pendingXP = 0, pendingXPAt = 0;

  // Custom distinct vector icon renderer for Canvas notifications (no generic single icon!)
  function drawItemIcon(c, itemId, cx, cy, sz) {
    c.save();
    c.translate(cx, cy);
    const r = sz * 0.5;
    // 1) If it's a crop and we have the crisp 3D-cartoon crop sprite, draw it cleanly inside a soft circular badge
    if (ITEMS[itemId] && ITEMS[itemId].cat && SPRITES['crop_' + itemId] && SPRITES['crop_' + itemId].complete && SPRITES['crop_' + itemId].naturalWidth) {
      c.drawImage(SPRITES['crop_' + itemId], -r, -r, sz, sz);
      c.restore();
      return;
    }
    // 2) Livestock products — distinct designs (Cow milk vs Goat milk, Chicken egg basket vs Duck egg, Wool)
    if (itemId === 'milk') {
      // Cow milk bottle: white glass bottle, blue cap, cow spot label
      c.fillStyle = '#f8fafc'; c.strokeStyle = '#334155'; c.lineWidth = 1.4;
      roundRect(c, -r * 0.45, -r * 0.55, r * 0.9, r * 1.35, r * 0.25); c.fill(); c.stroke();
      c.fillStyle = '#2563eb'; roundRect(c, -r * 0.34, -r * 0.85, r * 0.68, r * 0.32, 2); c.fill();
      c.fillStyle = '#38bdf8'; c.fillRect(-r * 0.42, -r * 0.1, r * 0.84, r * 0.42);
      c.fillStyle = '#1e293b'; c.beginPath(); c.arc(-r * 0.12, r * 0.1, r * 0.13, 0, Math.PI * 2); c.arc(r * 0.18, r * 0.16, r * 0.1, 0, Math.PI * 2); c.fill();
    } else if (itemId === 'goat_milk') {
      // Distinct Goat milk jug: warm cream ceramic bottle + emerald ribbon & cap
      c.fillStyle = '#fef3c7'; c.strokeStyle = '#78350f'; c.lineWidth = 1.4;
      c.beginPath(); c.ellipse(0, r * 0.18, r * 0.56, r * 0.62, 0, 0, Math.PI * 2); c.fill(); c.stroke();
      c.fillStyle = '#10b981'; roundRect(c, -r * 0.32, -r * 0.78, r * 0.64, r * 0.34, 2); c.fill();
      c.strokeStyle = '#059669'; c.lineWidth = 2; c.beginPath(); c.moveTo(-r * 0.45, -r * 0.1); c.lineTo(r * 0.45, -r * 0.1); c.stroke();
    } else if (itemId === 'egg') {
      // Chicken egg basket: woven basket + 3 eggs
      c.fillStyle = '#fefce8'; c.strokeStyle = '#a16207'; c.lineWidth = 1.2;
      [-0.28, 0, 0.28].forEach((ox, idx) => {
        c.beginPath(); c.ellipse(ox * r, -r * (idx === 1 ? 0.22 : 0.1), r * 0.24, r * 0.32, 0, 0, Math.PI * 2); c.fill(); c.stroke();
      });
      c.fillStyle = '#d97706'; c.strokeStyle = '#78350f'; c.lineWidth = 1.4;
      c.beginPath(); c.moveTo(-r * 0.75, 0); c.lineTo(r * 0.75, 0); c.lineTo(r * 0.55, r * 0.68); c.lineTo(-r * 0.55, r * 0.68); c.closePath(); c.fill(); c.stroke();
    } else if (itemId === 'duck_egg') {
      // Distinct pale teal speckled duck egg
      c.fillStyle = '#ccfbf1'; c.strokeStyle = '#0f766e'; c.lineWidth = 1.5;
      c.beginPath(); c.ellipse(0, 0, r * 0.52, r * 0.72, 0, 0, Math.PI * 2); c.fill(); c.stroke();
      c.fillStyle = '#14b8a6';
      [[-0.18, -0.15], [0.16, 0.08], [-0.08, 0.26]].forEach(([ox, oy]) => { c.beginPath(); c.arc(ox * r, oy * r, r * 0.08, 0, Math.PI * 2); c.fill(); });
    } else if (itemId === 'wool') {
      // Fluffy wool bundle
      c.fillStyle = '#fffbeb'; c.strokeStyle = '#b45309'; c.lineWidth = 1.3;
      [[-0.3,0],[0.3,0],[0,-0.28],[0,0.26],[-0.2,-0.2],[0.2,0.2]].forEach(([ox,oy]) => {
        c.beginPath(); c.arc(ox * r, oy * r, r * 0.36, 0, Math.PI * 2); c.fill(); c.stroke();
      });
    } else if (itemId === 'carp' || itemId === 'tilapia' || itemId === 'salmon') {
      // Fish icon
      c.fillStyle = itemId === 'salmon' ? '#fb7185' : (itemId === 'carp' ? '#f59e0b' : '#38bdf8');
      c.strokeStyle = '#1e293b'; c.lineWidth = 1.3;
      c.beginPath(); c.ellipse(-r * 0.08, 0, r * 0.62, r * 0.36, 0, 0, Math.PI * 2); c.fill(); c.stroke();
      c.beginPath(); c.moveTo(r * 0.45, 0); c.lineTo(r * 0.85, -r * 0.34); c.lineTo(r * 0.85, r * 0.34); c.closePath(); c.fill(); c.stroke();
      c.fillStyle = '#fff'; c.beginPath(); c.arc(-r * 0.35, -r * 0.08, r * 0.1, 0, Math.PI * 2); c.fill();
    } else if (itemId === 'shrimp') {
      c.strokeStyle = '#fb7185'; c.lineWidth = r * 0.45; c.lineCap = 'round';
      c.beginPath(); c.arc(0, 0, r * 0.42, 0.3, Math.PI * 1.45); c.stroke();
      c.fillStyle = '#be123c'; c.beginPath(); c.arc(-r * 0.2, -r * 0.35, r * 0.12, 0, Math.PI * 2); c.fill();
    } else if (itemId === 'crab') {
      c.fillStyle = '#ef4444'; c.strokeStyle = '#7f1d1d'; c.lineWidth = 1.3;
      c.beginPath(); c.ellipse(0, r * 0.1, r * 0.56, r * 0.4, 0, 0, Math.PI * 2); c.fill(); c.stroke();
      c.beginPath(); c.arc(-r * 0.52, -r * 0.35, r * 0.22, 0, Math.PI * 2); c.arc(r * 0.52, -r * 0.35, r * 0.22, 0, Math.PI * 2); c.fill(); c.stroke();
    } else if (itemId === 'bread') {
      c.fillStyle = '#d97706'; c.strokeStyle = '#78350f'; c.lineWidth = 1.4;
      roundRect(c, -r * 0.72, -r * 0.42, r * 1.44, r * 0.86, r * 0.4); c.fill(); c.stroke();
      c.strokeStyle = '#fef3c7'; c.lineWidth = 1.8;
      [-0.28, 0, 0.28].forEach(ox => { c.beginPath(); c.moveTo(ox * r - 2, -r * 0.25); c.lineTo(ox * r + 3, r * 0.18); c.stroke(); });
    } else if (itemId === 'cheese') {
      c.fillStyle = '#facc15'; c.strokeStyle = '#a16207'; c.lineWidth = 1.4;
      c.beginPath(); c.moveTo(-r * 0.75, r * 0.48); c.lineTo(r * 0.75, r * 0.48); c.lineTo(r * 0.55, -r * 0.52); c.closePath(); c.fill(); c.stroke();
      c.fillStyle = '#ca8a04'; c.beginPath(); c.arc(0, r * 0.16, r * 0.13, 0, Math.PI * 2); c.arc(r * 0.32, r * 0.24, r * 0.09, 0, Math.PI * 2); c.fill();
    } else if (itemId === 'whitesugar' || itemId === 'brownsugar') {
      c.fillStyle = itemId === 'whitesugar' ? '#f8fafc' : '#b45309'; c.strokeStyle = '#475569'; c.lineWidth = 1.4;
      roundRect(c, -r * 0.55, -r * 0.55, r * 1.1, r * 1.15, r * 0.25); c.fill(); c.stroke();
      c.fillStyle = itemId === 'whitesugar' ? '#38bdf8' : '#fef3c7'; c.fillRect(-r * 0.4, -r * 0.08, r * 0.8, r * 0.24);
    } else if (itemId === 'juice') {
      c.fillStyle = '#fb923c'; c.strokeStyle = '#9a3412'; c.lineWidth = 1.4;
      roundRect(c, -r * 0.46, -r * 0.35, r * 0.92, r * 1.05, 3); c.fill(); c.stroke();
      c.strokeStyle = '#22c55e'; c.lineWidth = 2.2; c.beginPath(); c.moveTo(r * 0.1, -r * 0.35); c.lineTo(r * 0.25, -r * 0.85); c.lineTo(r * 0.55, -r * 0.85); c.stroke();
    } else if (itemId === 'latte' || itemId === 'hotcocoa') {
      c.fillStyle = itemId === 'latte' ? '#d97706' : '#5b21b6'; c.strokeStyle = '#3f200d'; c.lineWidth = 1.4;
      roundRect(c, -r * 0.48, -r * 0.3, r * 0.96, r * 0.95, 4); c.fill(); c.stroke();
      c.fillStyle = '#fffbeb'; c.beginPath(); c.ellipse(0, -r * 0.3, r * 0.48, r * 0.18, 0, 0, Math.PI * 2); c.fill();
    } else if (itemId === 'fabric' || itemId === 'yarn' || itemId === 'shirt' || itemId === 'dress' || itemId === 'scarf') {
      c.fillStyle = '#ec4899'; c.strokeStyle = '#831843'; c.lineWidth = 1.4;
      roundRect(c, -r * 0.6, -r * 0.45, r * 1.2, r * 0.9, 5); c.fill(); c.stroke();
      c.strokeStyle = '#fbcfe8'; c.lineWidth = 1.5; c.beginPath(); c.moveTo(-r * 0.4, 0); c.lineTo(r * 0.4, 0); c.stroke();
    } else if (itemId === 'honey') {
      c.fillStyle = '#f59e0b'; c.strokeStyle = '#92400e'; c.lineWidth = 1.4;
      c.beginPath(); c.ellipse(0, r * 0.12, r * 0.58, r * 0.56, 0, 0, Math.PI * 2); c.fill(); c.stroke();
      c.fillStyle = '#fef08a'; roundRect(c, -r * 0.38, -r * 0.62, r * 0.76, r * 0.28, 3); c.fill(); c.stroke();
    } else {
      // Clean emoji fallback for any remaining specialty items (cake, pizza, sushi, etc.)
      const ico = (ITEMS[itemId] && ITEMS[itemId].icon) || '✨';
      c.font = `${Math.round(sz * 0.85)}px sans-serif`;
      c.textAlign = 'center'; c.textBaseline = 'middle';
      c.fillText(ico, 0, 1);
    }
    c.restore();
  }

  function emit(kind, x, y, o) {
    if (particles.length > 220) particles.shift();
    particles.push(Object.assign({ kind, x, y, vx: 0, vy: 0, g: 0, age: 0, life: 0.8, size: 4, color: '#fde047', rot: 0, vr: 0, delay: 0, text: '' }, o || {}));
  }
  function burst(x, y, color, n) {
    color = color || '#fde047'; n = n || 8;
    for (let i = 0; i < n; i++) {
      const a = Math.random() * Math.PI * 2, sp = 40 + Math.random() * 70, leaf = i % 3 === 2;
      emit(leaf ? 'leaf' : 'spark', x, y, {
        vx: Math.cos(a) * sp, vy: Math.sin(a) * sp * 0.7 - 50, g: 170, life: 0.55 + Math.random() * 0.35,
        size: 2.6 + Math.random() * 3, color: leaf ? '#86efac' : color, rot: Math.random() * 6, vr: (Math.random() - 0.5) * 9
      });
    }
  }
  function confetti(x, y) {
    const cols = ['#fde047', '#f472b6', '#38bdf8', '#4ade80', '#fb923c', '#a78bfa'];
    for (let i = 0; i < 42; i++) {
      const a = -Math.PI / 2 + (Math.random() - 0.5) * 2.4, sp = 90 + Math.random() * 190;
      emit('conf', x, y, { vx: Math.cos(a) * sp, vy: Math.sin(a) * sp, g: 260, life: 1.4 + Math.random() * 0.8, size: 3 + Math.random() * 2.5, color: cols[i % cols.length], rot: Math.random() * 6, vr: (Math.random() - 0.5) * 14 });
    }
  }

  function drawStar4(x, y, r, color, alpha) {
    if (r <= 0.2 || alpha <= 0) return;
    ctx.save(); ctx.globalAlpha = alpha; ctx.fillStyle = color; ctx.translate(x, y); ctx.beginPath();
    for (let j = 0; j < 8; j++) { const rr = j % 2 ? r * 0.34 : r, ang = j * Math.PI / 4 - Math.PI / 2; ctx.lineTo(Math.cos(ang) * rr, Math.sin(ang) * rr); }
    ctx.closePath(); ctx.fill(); ctx.restore();
  }

  function drawParticles(dt) {
    for (let i = particles.length - 1; i >= 0; i--) {
      const p = particles[i];
      if (p.delay > 0) { p.delay -= dt; continue; }
      p.age += dt;
      if (p.age >= p.life) { particles.splice(i, 1); continue; }
      p.vy += p.g * dt; p.x += p.vx * dt; p.y += p.vy * dt; p.rot += p.vr * dt;
      const k = p.age / p.life, fade = k > 0.6 ? 1 - (k - 0.6) / 0.4 : 1;
      ctx.save(); ctx.globalAlpha = Math.max(0, fade); ctx.translate(p.x, p.y);
      switch (p.kind) {
        case 'spark': {
          const s = p.size * (1 - k * 0.45) * (0.75 + 0.25 * Math.sin(p.age * 20));
          ctx.rotate(p.rot); ctx.fillStyle = p.color; ctx.beginPath();
          for (let j = 0; j < 8; j++) { const rr = j % 2 ? s * 0.35 : s; const ang = j * Math.PI / 4; ctx.lineTo(Math.cos(ang) * rr, Math.sin(ang) * rr); }
          ctx.closePath(); ctx.fill(); break;
        }
        case 'leaf':
          ctx.rotate(p.rot); ctx.fillStyle = p.color; ctx.beginPath(); ctx.ellipse(0, 0, p.size * 1.1, p.size * 0.55, 0, 0, Math.PI * 2); ctx.fill(); break;
        case 'dust':
          ctx.globalAlpha = Math.max(0, fade) * 0.5; ctx.fillStyle = p.color; ctx.beginPath(); ctx.arc(0, 0, p.size * (0.7 + k * 1.3), 0, Math.PI * 2); ctx.fill(); break;
        case 'smoke':
          ctx.globalAlpha = Math.max(0, fade) * 0.42; ctx.fillStyle = p.color; ctx.beginPath(); ctx.arc(Math.sin(p.age * 2.5) * 4, 0, p.size * (0.8 + k * 1.9), 0, Math.PI * 2); ctx.fill(); break;
        case 'drop':
          ctx.fillStyle = p.color; ctx.beginPath(); ctx.ellipse(0, 0, p.size * 0.8, p.size * 1.25, 0, 0, Math.PI * 2); ctx.fill(); break;
        case 'heart': {
          const s = p.size * easeOutBack(clamp01(p.age / 0.18)); ctx.fillStyle = p.color; ctx.beginPath();
          ctx.moveTo(0, s * 0.9); ctx.bezierCurveTo(-s * 1.6, -s * 0.2, -s * 0.7, -s * 1.3, 0, -s * 0.45);
          ctx.bezierCurveTo(s * 0.7, -s * 1.3, s * 1.6, -s * 0.2, 0, s * 0.9); ctx.fill(); break;
        }
        case 'zzz': {
          ctx.translate(Math.sin(p.age * 3) * 3, 0); ctx.scale(0.6 + k * 0.7, 0.6 + k * 0.7);
          ctx.font = `800 ${p.size * 2.6}px Inter, sans-serif`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
          ctx.lineWidth = 2.4; ctx.strokeStyle = 'rgba(30,64,120,0.7)'; ctx.strokeText('z', 0, 0); ctx.fillStyle = p.color; ctx.fillText('z', 0, 0); break;
        }
        case 'ring':
          ctx.strokeStyle = p.color; ctx.lineWidth = 1.4; ctx.beginPath(); ctx.ellipse(0, 0, p.size * (1 + k * 2.4), p.size * (1 + k * 2.4) * 0.5, 0, 0, Math.PI * 2); ctx.stroke(); break;
        case 'conf':
          ctx.rotate(p.rot); ctx.fillStyle = p.color; ctx.fillRect(-p.size / 2, -p.size, p.size, p.size * 2 * Math.abs(Math.cos(p.age * 9 + p.rot))); break;
        case 'word': {
          const sc = easeOutBack(clamp01(p.age / 0.2)); ctx.scale(sc, sc);
          ctx.font = `800 ${p.size}px Inter, sans-serif`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
          ctx.lineWidth = 3; ctx.strokeStyle = 'rgba(60,40,20,0.85)'; ctx.strokeText(p.text, 0, 0); ctx.fillStyle = p.color; ctx.fillText(p.text, 0, 0); break;
        }
      }
      ctx.restore();
    }
  }

  // Smart batched item gain popup + smooth fly-to-storage icon!
  function spawnItemGain(wx, wy, itemId, qty, color) {
    color = color || '#fef08a';
    const meta = ITEMS[itemId];
    // Smart grouping: merge rapid gains of the same item within 0.65s so icons never pile up!
    const existing = floaters.find(f => f.itemId === itemId && f.age < 0.65 && Math.hypot(f.x - wx, f.y0 - wy) < 160);
    if (existing) {
      existing.qty += qty;
      existing.text = `+${existing.qty} ${meta ? meta.name : ''}`;
      existing.age = Math.min(existing.age, 0.15);
      existing.bump = 0.22;
    } else {
      if (floaters.length > 26) floaters.shift();
      const near = floaters.filter(f => f.age < 0.85 && Math.abs(f.x - wx) < 55 && Math.abs(f.y0 - wy) < 75).length;
      floaters.push({
        x: wx, y0: wy - near * 28, itemId, qty,
        text: `+${qty} ${meta ? meta.name : ''}`, color,
        age: 0, delay: near * 0.06, dur: 1.55, seed: Math.random() * 6.28, small: false, bump: 0
      });
    }
    burst(wx, wy - 4, color, 7);

    // Launch flying item icon toward Silo or Barn HUD pill
    if (meta && flyItems.length < 18) {
      const targetEl = document.getElementById(meta.storage === 'silo' ? 'pill-silo' : 'pill-barn');
      if (targetEl) {
        const rect = targetEl.getBoundingClientRect();
        const sx = (wx - cam.x) * cam.zoom + W / 2;
        const sy = (wy - cam.y) * cam.zoom + H / 2;
        flyItems.push({
          itemId, x0: sx, y0: sy, tx: rect.left + rect.width * 0.5, ty: rect.top + rect.height * 0.5,
          age: 0, dur: 0.72, arc: -55 - Math.random() * 30, targetId: targetEl.id
        });
      }
    }

    if (pendingXP > 0 && performance.now() - pendingXPAt < 90) {
      spawnFloater(wx + 12, wy - 28, `⭐ +${pendingXP} XP`, '#bae6fd', true);
      pendingXP = 0;
    }
  }

  function spawnFloater(wx, wy, text, color, small = false) {
    color = color || '#fff';
    if (floaters.length > 28) floaters.shift();
    const near = floaters.filter(f => f.age < 0.85 && Math.abs(f.x - wx) < 48 && Math.abs(f.y0 - wy) < 70).length;
    floaters.push({ x: wx, y0: wy - near * 24, itemId: null, qty: 0, text, color, age: 0, delay: near * 0.08, dur: 1.45, seed: Math.random() * 6.28, small, bump: 0 });
    if (!small && text.charAt(0) === '+') burst(wx, wy - 4, color, 7);
  }

  function drawFloaters(dt) {
    for (let i = floaters.length - 1; i >= 0; i--) {
      const f = floaters[i]; f.age += dt;
      if (f.bump > 0) f.bump = Math.max(0, f.bump - dt);
      const t = f.age - f.delay; if (t < 0) continue;
      const k = t / f.dur; if (k >= 1) { floaters.splice(i, 1); continue; }
      const sc = (k < 0.16 ? easeOutBack(k / 0.16) : 1) * (1 + (f.bump > 0 ? Math.sin(f.bump / 0.22 * Math.PI) * 0.18 : 0));
      const rise = easeOutCubic(clamp01(k / 0.85)) * 42;
      const alpha = k > 0.72 ? 1 - (k - 0.72) / 0.28 : 1;
      ctx.save(); ctx.globalAlpha = alpha;
      ctx.translate(f.x + Math.sin(t * 4 + f.seed) * 2, f.y0 - rise); ctx.scale(sc, sc);
      ctx.font = `800 ${f.small ? 11 : 12.5}px Inter, sans-serif`;
      const iconW = f.itemId ? 24 : 0;
      const tw = ctx.measureText(f.text).width, w = tw + 18 + iconW, h = f.small ? 19 : 26;
      ctx.shadowColor = 'rgba(0,0,0,0.32)'; ctx.shadowBlur = 6; ctx.shadowOffsetY = 2;
      ctx.fillStyle = 'rgba(46,30,16,0.92)'; roundRect(ctx, -w / 2, -h / 2, w, h, h / 2); ctx.fill();
      ctx.shadowColor = 'transparent'; ctx.shadowBlur = 0; ctx.shadowOffsetY = 0;
      ctx.lineWidth = 2; ctx.strokeStyle = f.color; ctx.stroke();
      if (f.itemId) {
        drawItemIcon(ctx, f.itemId, -w / 2 + 15, 0, 20);
        ctx.fillStyle = '#fff'; ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
        ctx.fillText(f.text, -w / 2 + 28, 0.5);
      } else {
        ctx.fillStyle = '#fff'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
        ctx.fillText(f.text, 0, 0.5);
      }
      ctx.restore();
    }
  }

  // Screen-space flying item icons arcing to HUD Silo/Barn
  function drawFlyItems(dt) {
    for (let i = flyItems.length - 1; i >= 0; i--) {
      const f = flyItems[i]; f.age += dt;
      const k = f.age / f.dur;
      if (k >= 1) {
        const el = document.getElementById(f.targetId);
        if (el) { el.classList.remove('bump'); void el.offsetWidth; el.classList.add('bump'); }
        flyItems.splice(i, 1);
        continue;
      }
      const ek = easeInOutQuad(k);
      const x = f.x0 + (f.tx - f.x0) * ek;
      const y = f.y0 + (f.ty - f.y0) * ek + Math.sin(k * Math.PI) * f.arc;
      const sc = k < 0.2 ? 0.6 + 0.5 * (k / 0.2) : 1.1 - 0.45 * k;
      ctx.save();
      ctx.globalAlpha = k > 0.85 ? 1 - (k - 0.85) / 0.15 : 0.96;
      ctx.translate(x, y); ctx.scale(sc, sc);
      ctx.fillStyle = 'rgba(255,250,238,0.92)'; ctx.strokeStyle = '#d4964a'; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.arc(0, 0, 14, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      drawItemIcon(ctx, f.itemId, 0, 0, 22);
      ctx.restore();
    }
  }

  function showToast(msg, type) {
    type = type || '';
    const box = document.getElementById('toast-container'); if (!box) return;
    const m = /^((?:\p{Extended_Pictographic}\uFE0F?(?:\u200D\p{Extended_Pictographic}\uFE0F?)*)+)\s*([\s\S]*)$/u.exec(msg);
    const defIco = type === 'good' ? '✅' : type === 'warn' ? '⚠️' : type === 'harvest' ? '🧺' : type === 'levelup' ? '🎉' : type === 'unlock' ? '🔓' : '💬';
    const ico = m ? m[1] : defIco, txt = m ? m[2] : msg;
    const dur = type === 'levelup' ? 3200 : type === 'unlock' ? 2800 : 2300, key = type + '|' + msg;
    const dismiss = el => { if (!el.isConnected || el.classList.contains('out')) return; el.classList.add('out'); setTimeout(() => el.remove(), 280); };
    const last = box.lastElementChild;
    if (last && last.dataset.key === key && !last.classList.contains('out')) {
      const n = (Number(last.dataset.n) || 1) + 1; last.dataset.n = n;
      last.querySelector('.t-cnt').textContent = '×' + n; last.querySelector('.t-cnt').style.display = '';
      last.classList.remove('bump'); void last.offsetWidth; last.classList.add('bump');
      const bar = last.querySelector('.t-bar'); bar.style.animation = 'none'; void bar.offsetWidth; bar.style.animation = '';
      clearTimeout(last._t); last._t = setTimeout(() => dismiss(last), dur); return;
    }
    const el = document.createElement('div'); el.className = `toast ${type}`; el.dataset.key = key; el.dataset.n = 1;
    el.style.setProperty('--dur', dur + 'ms');
    el.innerHTML = `<span class="t-ico"></span><span class="t-txt"></span><span class="t-cnt" style="display:none"></span><i class="t-bar"></i>`;
    el.querySelector('.t-ico').textContent = ico; el.querySelector('.t-txt').textContent = txt;
    box.appendChild(el);
    while (box.children.length > 3) { const o = box.firstElementChild; if (o) o.remove(); }
    el._t = setTimeout(() => dismiss(el), dur);
  }

  function drawSheetFrame(sheetKey, row, col, cx, cy, w, o) {
    const img = ANIM_SHEETS[sheetKey];
    if (!img || !img.complete || !img.naturalWidth) return;
    const flip = o.flip || 1, lift = o.lift || 0, ay = o.ay !== undefined ? o.ay : 0.88;
    if (o.shadow !== false) {
      const sk = Math.max(0.55, 1 - lift * 0.045) * (o.shw || 1);
      ctx.fillStyle = `rgba(26,48,12,${0.24 * Math.min(1, sk)})`;
      ctx.beginPath(); ctx.ellipse(cx, cy + 2, w * 0.34 * sk, w * 0.14 * sk, 0, 0, Math.PI * 2); ctx.fill();
    }
    ctx.save(); ctx.translate(cx, cy - lift);
    if (o.rot) ctx.rotate(o.rot);
    ctx.scale(flip * (o.sx || 1), o.sy || 1);
    ctx.drawImage(img, col * 240, row * 240, 240, 240, -w / 2, -w * ay, w, w);
    ctx.restore();
  }
  function drawStaticChar(key, cx, cy, w, o) {
    const img = SPRITES[key];
    if (!img || !img.complete || !img.naturalWidth) return;
    const flip = o.flip || 1, lift = o.lift || 0, ay = o.ay !== undefined ? o.ay : 0.88, dh = w * (img.naturalHeight / img.naturalWidth);
    const sk = Math.max(0.55, 1 - lift * 0.045);
    ctx.fillStyle = `rgba(26,48,12,${0.24 * sk})`;
    ctx.beginPath(); ctx.ellipse(cx, cy + 2, w * 0.34 * sk, w * 0.14 * sk, 0, 0, Math.PI * 2); ctx.fill();
    ctx.save(); ctx.translate(cx, cy - lift);
    if (o.rot) ctx.rotate(o.rot);
    ctx.scale(flip * (o.sx || 1), o.sy || 1);
    ctx.drawImage(img, -w / 2, -dh * ay, w, dh);
    ctx.restore();
  }

  // ==================== CAMERA & VIEWPORT CULLING ====================
  const canvas = document.getElementById('farm-canvas');
  const ctx = canvas.getContext('2d', { alpha: false });
  let W = 0, H = 0, dpr = 1;
  const TW = 66, TH = 33;
  const isTouchDevice = ('ontouchstart' in window) || (navigator.maxTouchPoints > 0);
  const cam = { x: 0, y: 0, zoom: 1.0, minZoom: 0.42, maxZoom: 2.3, anim: null };

  function gridToWorld(gx, gy) { return { x: (gx - gy) * (TW / 2), y: (gx + gy) * (TH / 2) }; }
  function screenToWorld(sx, sy) { return { x: (sx - W / 2) / cam.zoom + cam.x, y: (sy - H / 2) / cam.zoom + cam.y }; }
  function screenToGrid(sx, sy) {
    const w = screenToWorld(sx, sy);
    return { gx: (w.x / (TW / 2) + w.y / (TH / 2)) / 2, gy: (w.y / (TH / 2) - w.x / (TW / 2)) / 2 };
  }
  function isWorldVisible(wx, wy, margin = 120) {
    const sx = (wx - cam.x) * cam.zoom + W / 2;
    const sy = (wy - cam.y) * cam.zoom + H / 2;
    return sx >= -margin && sx <= W + margin && sy >= -margin && sy <= H + margin;
  }
  function clampCamera() {
    cam.x = Math.max(-720, Math.min(1300, cam.x));
    cam.y = Math.max(-60, Math.min(900, cam.y));
  }
  function focusCameraOn(gx, gy, targetZoom) {
    const w = gridToWorld(gx, gy);
    cam.anim = {
      x0: cam.x, y0: cam.y, z0: cam.zoom,
      x1: w.x, y1: w.y, z1: targetZoom || Math.max(cam.zoom, 0.92),
      t: 0, dur: 0.55
    };
  }
  function updateCameraAnim(dt) {
    if (!cam.anim) return;
    cam.anim.t += dt;
    const k = clamp01(cam.anim.t / cam.anim.dur);
    const e = easeInOutQuad(k);
    cam.x = cam.anim.x0 + (cam.anim.x1 - cam.anim.x0) * e;
    cam.y = cam.anim.y0 + (cam.anim.y1 - cam.anim.y0) * e;
    cam.zoom = cam.anim.z0 + (cam.anim.z1 - cam.anim.z0) * e;
    clampCamera();
    if (k >= 1) cam.anim = null;
  }

  function fitCameraForViewport() {
    const isLowLandscape = W > H && H <= 480;
    const refW = isLowLandscape ? 1280 : 1460;
    const refH = isLowLandscape ? 660 : 760;
    const fit = Math.min(W / refW, H / refH);
    cam.zoom = Math.max(0.45, Math.min(1.25, fit));
    const target = isLowLandscape ? gridToWorld(9.4, 9.6) : gridToWorld(9.6, 8.6);
    cam.x = target.x; cam.y = target.y; cam.anim = null;
    clampCamera();
  }

  let lastOrientation = '';
  function resizeCanvas(forceRecenter = false) {
    const qMode = (state.settings && state.settings.quality) || 'high';
    const dprCap = qMode === 'low' ? 1 : (qMode === 'medium' ? 1.25 : (isTouchDevice ? 1.5 : 2));
    dpr = Math.min(window.devicePixelRatio || 1, dprCap);
    W = Math.max(1, document.getElementById('game-wrap').clientWidth);
    H = Math.max(1, document.getElementById('game-wrap').clientHeight);
    canvas.width = Math.floor(W * dpr);
    canvas.height = Math.floor(H * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const ori = W >= H ? 'L' : 'P';
    if (forceRecenter || ori !== lastOrientation || (cam.x === 0 && cam.y === 0)) {
      lastOrientation = ori;
      resetTouchState();
      fitCameraForViewport();
    }
  }

  // ==================== WORLD LAYOUT, COLLISION & DEPTH-SORTING ====================
  const BUILDINGS = [
    // KHU C — Nuôi thủy sản
    { id:'boat',         name:'Tàu Sông',       sprite:'boat',         gx:-2.0,gy:1.5,  w:146,ay:0.78,radius:56,animRow:2,bob:true,fp:1.1 },
    { id:'dec_bridge',   sprite:'dec_bridge',   gx:-0.2,gy:3.6,  w:76, ay:0.82,fp:0.5 },
    { id:'aq_fish',      name:'Ao Nuôi Cá',     sprite:'aq_fish',      gx:0.8, gy:5.4,  w:136,ay:0.74,radius:52,isAqua:true,aqua:'fish',fp:1.0 },
    { id:'aq_shrimp',    name:'Hồ Nuôi Tôm',    sprite:'aq_shrimp',    gx:0.8, gy:9.0,  w:136,ay:0.74,radius:52,isAqua:true,aqua:'shrimp',fp:1.0 },
    { id:'aq_crab',      name:'Bể Nuôi Cua',    sprite:'aq_crab',      gx:0.8, gy:12.6, w:136,ay:0.74,radius:52,isAqua:true,aqua:'crab',fp:1.0 },

    // KHU E — Kho hàng, Nhà chính, Quảng trường & Quầy bán hàng
    { id:'barn',         name:'Kho Barn',       sprite:'barn',         gx:2.4, gy:1.6,  w:116,ay:0.85,radius:46,fp:0.85 },
    { id:'silo',         name:'Kho Silo',       sprite:'silo',         gx:2.2, gy:4.0,  w:60, ay:0.90,radius:36,fp:0.55 },
    { id:'aux_milktank', name:'Bể Chứa Sữa',    sprite:'aux_milktank', gx:3.8, gy:3.8,  w:62, ay:0.88,radius:34,fp:0.55 },
    { id:'house',        name:'Nhà Chính',      sprite:'house',        gx:3.1, gy:6.4,  w:140,ay:0.85,radius:52,fp:0.95 },
    { id:'dec_well',     sprite:'dec_well',     gx:3.0, gy:9.4,  w:58, ay:0.85,fp:0.45 },
    { id:'dec_fountain', sprite:'dec_fountain', gx:4.8, gy:8.1,  w:78, ay:0.84,waterJet:'fountain',fp:0.55 },
    { id:'dec_table',    sprite:'dec_table',    gx:3.0, gy:11.6, w:62, ay:0.84,fp:0.45 },
    { id:'truck',        name:'Xe Tải & Đơn',   sprite:'truck',        gx:4.8, gy:12.4, w:96, ay:0.82,radius:46,fp:0.75,isMainTruck:true },
    { id:'shop',         name:'Quầy Nông Sản',  sprite:'shop',         gx:3.0, gy:15.2, w:104,ay:0.85,radius:48,fp:0.8 },
    { id:'dec_cart',     sprite:'dec_cart',     gx:1.9, gy:15.6, w:58, ay:0.84,fp:0.42 },
    { id:'dec_gate',     sprite:'dec_gate',     gx:4.8, gy:16.2, w:86, ay:0.86,fp:0.35,walkThrough:true },
    { id:'dec_lamp1',    sprite:'dec_lamp',     gx:3.9, gy:15.9, w:38, ay:0.90,fp:0.25,glow:true },
    { id:'dec_sign',     sprite:'dec_sign',     gx:5.8, gy:16.1, w:40, ay:0.90,fp:0.25 },

    // KHU D — Chế biến & Sản xuất
    { id:'bakery',       name:'Lò Bánh',        sprite:'bakery',       gx:7.2, gy:1.6,  w:122,ay:0.84,radius:44,isMachine:true,animRow:0,chimney:true,fp:0.85 },
    { id:'m_dairy',      name:'Máy Sữa',        sprite:'m_dairy',      gx:10.2,gy:1.6,  w:98, ay:0.85,radius:44,isMachine:true,fp:0.75 },
    { id:'m_sugar',      name:'Máy Đường',      sprite:'m_sugar',      gx:13.2,gy:1.6,  w:98, ay:0.85,radius:44,isMachine:true,chimney:true,fp:0.75 },
    { id:'m_juice',      name:'Máy Ép Quả',     sprite:'m_juice',      gx:16.2,gy:1.6,  w:96, ay:0.85,radius:44,isMachine:true,fp:0.75 },

    { id:'m_kitchen',    name:'Bếp Thực Phẩm',  sprite:'m_kitchen',    gx:7.2, gy:5.0,  w:98, ay:0.85,radius:44,isMachine:true,chimney:true,fp:0.75 },
    { id:'m_coffee',     name:'Cacao & Cà Phê', sprite:'m_coffee',     gx:10.2,gy:5.0,  w:98, ay:0.85,radius:44,isMachine:true,chimney:true,fp:0.75 },
    { id:'m_loom',       name:'Xưởng Dệt May',  sprite:'m_loom',       gx:13.2,gy:5.0,  w:96, ay:0.85,radius:44,isMachine:true,fp:0.75 },
    { id:'feedmill',     name:'Máy Thức Ăn',    sprite:'feedmill',     gx:16.2,gy:5.0,  w:126,ay:0.84,radius:44,isMachine:true,animRow:1,chimney:true,fp:0.85 },

    // Khu Nuôi Ong & Cảnh Quan Góc Trên Phải
    { id:'bee_hive',     name:'Thùng Nuôi Ong', sprite:'bee_hive',     gx:19.0,gy:1.8,  w:98, ay:0.82,radius:42,bees:true,fp:0.7 },
    { id:'bee_extractor',name:'Máy Quay Mật',   sprite:'bee_extractor',gx:19.0,gy:4.4,  w:78, ay:0.85,radius:38,isMachine:true,fp:0.6 },
    { id:'bee_shelf',    name:'Kệ Mật Ong',     sprite:'bee_shelf',    gx:19.0,gy:6.5,  w:74, ay:0.86,radius:36,fp:0.55 },
    { id:'dec_flowers1', sprite:'dec_flowers',  gx:17.8,gy:2.9,  w:56, ay:0.82,fp:0.35 },
    { id:'dec_waterfall',sprite:'dec_waterfall',gx:20.4,gy:0.8,  w:94, ay:0.84,waterJet:'waterfall',fp:0.7 },
    { id:'statue_farmer',sprite:'statue_farmer',gx:6.2, gy:8.1,  w:52, ay:0.88,fp:0.4 },
    { id:'statue_wind',  sprite:'statue_windmill',gx:20.6,gy:7.8, w:68, ay:0.88,fp:0.5,windmill:true },

    // KHU B — 6 Chuồng Chăn Nuôi
    ...LIVESTOCK_PENS.map(p => ({ id:p.id, name:p.name, sprite:p.sprite, gx:p.gx, gy:p.gy, w:134, ay:0.72, radius:50, isPen:true, penMeta:p, fp:1.25 }))
  ];

  const TREES = [
    { gx:0.4,gy:0.4,s:76 }, { gx:4.8,gy:0.3,s:74 }, { gx:8.6,gy:0.2,s:76 }, { gx:11.6,gy:0.2,s:76 },
    { gx:14.6,gy:0.2,s:76 }, { gx:17.6,gy:0.2,s:78 },
    { gx:21.7,gy:9.8,s:74 }, { gx:21.7,gy:13.1,s:74 }, { gx:21.6,gy:16.4,s:74 },
    { gx:0.4,gy:15.2,s:74 }
  ];

  // Subtle swaying grass tufts across meadow
  const GRASS_TUFTS = [];
  for (let i = 0; i < 34; i++) {
    const gx = 1.2 + ((i * 7.3) % 19.2);
    const gy = 1.0 + ((i * 4.7) % 15.0);
    GRASS_TUFTS.push({ gx, gy, phase: i * 1.1, h: 4 + (i % 3) * 1.5 });
  }

  // Collision check for characters & pets (never walk through buildings, pens, trees, fences, ponds, river, or locked land!)
  function isBlockedForActor(gx, gy, pad = 0.28) {
    if (gx < 0.6 || gy < 0.6 || gx > landMaxX() - 0.5 || gy > 16.4) return true;
    for (let i = 0; i < BUILDINGS.length; i++) {
      const b = BUILDINGS[i];
      if (b.walkThrough) continue;
      const r = (b.fp || 0.65) + pad;
      if (Math.abs(gx - b.gx) < r && Math.abs(gy - b.gy) < r) return true;
    }
    for (let i = 0; i < TREES.length; i++) {
      const t = TREES[i];
      if (Math.hypot(gx - t.gx, gy - t.gy) < 0.55 + pad) return true;
    }
    const decs = state.decorations || [];
    for (let i = 0; i < decs.length; i++) {
      const dec = decs[i], meta = GAME_CONFIG.decorCatalog.find(d => d.id === dec.id);
      if (!meta || meta.isPath) continue;
      if (Math.hypot(gx - dec.gx, gy - dec.gy) < (meta.fp || 0.35) + pad) return true;
    }
    // Avoid walking across back/side crop fences (leave central walkway gx=9..10 open!)
    if (gy > 9.6 && gy < 10.1 && ((gx > 6.7 && gx < 9.0) || (gx > 10.0 && gx < 12.2))) return true;
    if (gx > 6.6 && gx < 7.1 && gy > 9.7 && gy < 15.2) return true;
    return false;
  }

  function findSafeTarget(bounds, fallbackGx, fallbackGy) {
    for (let k = 0; k < 16; k++) {
      const tx = bounds[0] + Math.random() * (bounds[1] - bounds[0]);
      const ty = bounds[2] + Math.random() * (bounds[3] - bounds[2]);
      if (!isBlockedForActor(tx, ty, 0.26)) return { tx, ty };
    }
    return { tx: fallbackGx, ty: fallbackGy };
  }

  // ==================== HUMAN & PET ACTORS (UNIFORM SCALE w=56 FOR ALL HUMANS) ====================
  const ACTORS = [
    { id:'farmer_m', sprite:'char_male',     gx:9.45, gy:10.6, tx:9.45, ty:14.2, spd:0.78, mode:'walk', timer:3.0, w:56, bounds:[9.28,9.72,9.2,14.6], home:[9.45,11.5] },
    { id:'farmer_f', sprite:'char_female',   gx:13.12,gy:9.2,  tx:13.12,ty:14.5, spd:0.72, mode:'walk', timer:3.5, w:54, bounds:[12.92,13.28,8.6,15.0], home:[13.12,11.0] },
    { id:'shopkeep', sprite:'char_shop',     gx:4.1,  gy:15.0, tx:4.5,  ty:14.2, spd:0.52, mode:'work', timer:4.0, w:56, bounds:[3.9,5.1,13.8,15.6], home:[4.2,14.8] },
    { id:'shipper',  sprite:'char_delivery', gx:4.8,  gy:10.2, tx:4.8,  ty:14.0, spd:0.86, mode:'walk', timer:2.5, w:56, bounds:[4.4,5.2,8.8,15.5], home:[4.8,11.4] },
    { id:'dog',      sprite:'pet_dog',       gx:6.8,  gy:8.1,  tx:12.4, ty:8.1,  spd:1.18, mode:'walk', timer:2.8, w:44, bounds:[5.4,13.6,7.6,8.5], home:[7.5,8.1], isPet:true },
    { id:'cat',      sprite:'pet_cat',       gx:4.5,  gy:6.8,  tx:4.7,  ty:9.2,  spd:0.65, mode:'walk', timer:3.2, w:40, bounds:[4.2,5.3,6.2,10.2], home:[4.6,7.6], isPet:true }
  ];

  // Strictly 3 agreed bird species: Chim sẻ (sparrow), Chim bồ câu (pigeon), Chim én (swallow)
  const BIRD_PERCHES = [
    { gx: 0.4, gy: 0.4, alt: 44 }, { gx: 4.8, gy: 0.3, alt: 42 }, { gx: 11.6, gy: 0.2, alt: 44 },
    { gx: 17.6, gy: 0.2, alt: 46 }, { gx: 20.8, gy: 10.2, alt: 46 }, { gx: 2.4, gy: 1.6, alt: 58 },
    { gx: 3.1, gy: 6.4, alt: 64 }, { gx: 5.8, gy: 16.1, alt: 28 }
  ];
  const BIRDS = [
    { species:'sparrow', name:'Chim sẻ',     body:'#92400e', wing:'#78350f', belly:'#fef3c7', gx:2.0,  gy:3.0,  tx:11.6, ty:0.2,  alt:72, targetAlt:72, spd:1.8, state:'fly', timer:3.2, phase:0.0 },
    { species:'pigeon',  name:'Chim bồ câu', body:'#cbd5e1', wing:'#64748b', belly:'#f8fafc', gx:8.5,  gy:2.2,  tx:2.4,  ty:1.6,  alt:84, targetAlt:84, spd:1.45,state:'fly', timer:4.5, phase:2.1 },
    { species:'swallow', name:'Chim én',     body:'#1e3a8a', wing:'#172554', belly:'#fffbeb', gx:14.0, gy:9.0,  tx:4.8,  ty:16.0, alt:92, targetAlt:92, spd:2.35,state:'fly', timer:5.0, phase:4.3 }
  ];

  const BEES = Array.from({ length: 8 }, (_, i) => ({ a:(i/8)*Math.PI*2, spd:1.8+(i%3)*0.45, rx:24+(i%3)*14, ry:12+(i%2)*8 }));

  // ==================== DELIVERY VEHICLE SYSTEM (MINI TRUCKS + QUEUE) ====================
  const activeTrucks = []; // { orderId, buyer, coins, xp, colorIdx, gx, gy, wpIdx, wheelAngle, speed, state:'driving'|'celebrating'|'leaving', timer, heading }
  let lastDispatchAt = 0;

  function getDeliveryWaypoints() {
    const mainTruck = BUILDINGS.find(b => b.id === 'truck');
    const tx = mainTruck ? mainTruck.gx : 4.8;
    const ty = mainTruck ? mainTruck.gy : 12.4;
    return [
      { gx: tx + 0.15, gy: ty + 0.65 },
      { gx: 4.85,      gy: 15.6 },
      { gx: 4.85,      gy: 17.45 },
      { gx: 13.5,      gy: 17.45 },
      { gx: 22.8,      gy: 17.45 }
    ];
  }

  function dispatchNextDelivery(now) {
    if (!state.deliveryQueue || !state.deliveryQueue.length) return;
    if ((now - lastDispatchAt) / 1000 < GAME_CONFIG.delivery.minDispatchGapSec) return;
    // Prevent stacking: ensure no truck is currently near the spawn point
    const tooClose = activeTrucks.some(tr => tr.wpIdx <= 1);
    if (tooClose) return;
    const nextOrder = state.deliveryQueue.find(d => d.status === 'pending');
    if (!nextOrder) return;
    nextOrder.status = 'delivering';
    lastDispatchAt = now;
    const wps = getDeliveryWaypoints();
    activeTrucks.push({
      orderId: nextOrder.id,
      buyer: nextOrder.buyer,
      coins: nextOrder.coins,
      xp: nextOrder.xp,
      colorIdx: nextOrder.colorIdx % GAME_CONFIG.delivery.colors.length,
      gx: wps[0].gx,
      gy: wps[0].gy,
      wpIdx: 1,
      wheelAngle: 0,
      speed: GAME_CONFIG.delivery.speed,
      state: 'driving',
      timer: 0,
      dx: 0, dy: 1
    });
    SFX.truck();
    const wp0 = gridToWorld(wps[0].gx, wps[0].gy);
    emit('dust', wp0.x, wp0.y + 4, { vx: -12, vy: -8, life: 0.55, size: 3.5, color: '#e2e8f0' });
    showToast(`🚚 Xe giao hàng xuất phát tới ${nextOrder.buyer}!`, '');
    saveState();
    if (activeModal === 'truck') renderTruckModal();
  }

  function updateDeliveryTrucks(dt, now) {
    dispatchNextDelivery(now);
    const wps = getDeliveryWaypoints();
    for (let i = activeTrucks.length - 1; i >= 0; i--) {
      const tr = activeTrucks[i];
      if (tr.state === 'driving') {
        const target = wps[tr.wpIdx];
        if (!target) {
          tr.state = 'celebrating';
          tr.timer = 1.2;
          completeDeliveryOrder(tr);
          continue;
        }
        const dx = target.gx - tr.gx, dy = target.gy - tr.gy, dist = Math.hypot(dx, dy);
        const step = Math.min(dist, tr.speed * dt);
        if (dist > 0.01) {
          tr.gx += (dx / dist) * step;
          tr.gy += (dy / dist) * step;
          tr.dx = dx / dist; tr.dy = dy / dist;
          tr.wheelAngle += step * 8.5; // Wheels rotate synced to movement speed
        }
        if (Math.random() < dt * 7) {
          const tp = gridToWorld(tr.gx, tr.gy);
          emit('dust', tp.x - (tr.dx - tr.dy) * 14, tp.y + 2, { vx: (Math.random() - 0.5) * 14, vy: -10, life: 0.45, size: 2.2, color: '#d6c3a0' });
        }
        if (dist < 0.12) tr.wpIdx++;
      } else if (tr.state === 'celebrating') {
        tr.timer -= dt;
        tr.gx += tr.speed * 0.85 * dt;
        tr.wheelAngle += tr.speed * 0.85 * dt * 8.5;
        if (tr.timer <= 0) activeTrucks.splice(i, 1);
      }
    }
  }

  function completeDeliveryOrder(tr) {
    const qItem = state.deliveryQueue.find(d => d.id === tr.orderId);
    if (qItem && qItem.rewarded) return;
    if (qItem) {
      qItem.status = 'completed';
      qItem.rewarded = true;
      qItem.completedAt = Date.now();
    }
    state.coins += tr.coins;
    recordStat('orders', 1);
    addXP(tr.xp);
    SFX.coin();
    const tp = gridToWorld(Math.min(tr.gx, 20.5), tr.gy);
    burst(tp.x, tp.y - 18, '#fde047', 14);
    spawnFloater(tp.x, tp.y - 28, `+${tr.coins} 🪙`, '#fde047');
    showToast(`✅ Giao xong đơn ${tr.buyer}! +${tr.coins} Xu · +${tr.xp} XP`, 'good');
    // Keep only last 4 completed records for clean history
    const done = state.deliveryQueue.filter(d => d.status === 'completed');
    if (done.length > 4) {
      const dropId = done[0].id;
      state.deliveryQueue = state.deliveryQueue.filter(d => d.id !== dropId);
    }
    updateHUD();
    saveState();
    if (activeModal === 'truck') renderTruckModal();
  }

  // Draw cartoon isometric mini delivery truck with seated driver & rotating wheels
  function drawMiniDeliveryTruck(tr, nowMs) {
    const p = gridToWorld(tr.gx, tr.gy);
    if (!isWorldVisible(p.x, p.y, 100)) return;
    const pal = GAME_CONFIG.delivery.colors[tr.colorIdx] || GAME_CONFIG.delivery.colors[0];
    // Isometric screen heading
    const svx = (tr.dx - tr.dy) * (TW / 2);
    const flip = svx >= 0 ? 1 : -1;
    const bounce = Math.sin(tr.wheelAngle * 2) * 1.0;

    ctx.save();
    ctx.translate(p.x, p.y + 4);

    // Ground contact shadow (no clipping!)
    ctx.fillStyle = 'rgba(26,48,12,0.26)';
    ctx.beginPath(); ctx.ellipse(0, 3, 28, 11, 0, 0, Math.PI * 2); ctx.fill();

    ctx.scale(flip, 1);
    ctx.translate(0, bounce);

    // Cargo bed (wooden crate box on back)
    ctx.fillStyle = '#d97706'; ctx.strokeStyle = '#78350f'; ctx.lineWidth = 1.8;
    roundRect(ctx, -26, -24, 24, 16, 4); ctx.fill(); ctx.stroke();
    // Wooden crate slats & produce peeking out
    ctx.fillStyle = '#fde047'; ctx.beginPath(); ctx.arc(-18, -24, 4.5, Math.PI, 0); ctx.fill();
    ctx.fillStyle = '#ef4444'; ctx.beginPath(); ctx.arc(-11, -24, 4.2, Math.PI, 0); ctx.fill();
    ctx.strokeStyle = '#92400e'; ctx.lineWidth = 1.2;
    ctx.beginPath(); ctx.moveTo(-24, -16); ctx.lineTo(-4, -16); ctx.stroke();

    // Main truck chassis
    ctx.fillStyle = pal.body; ctx.strokeStyle = pal.dark; ctx.lineWidth = 1.8;
    roundRect(ctx, -27, -12, 52, 10, 4); ctx.fill(); ctx.stroke();

    // Cabin body
    ctx.fillStyle = pal.body; ctx.strokeStyle = pal.dark; ctx.lineWidth = 1.8;
    roundRect(ctx, -2, -26, 22, 17, 5); ctx.fill(); ctx.stroke();

    // Cabin window with properly SEATED DRIVER inside!
    ctx.fillStyle = '#bae6fd'; ctx.strokeStyle = '#0369a1'; ctx.lineWidth = 1.3;
    roundRect(ctx, 2, -23, 15, 10, 3); ctx.fill(); ctx.stroke();

    // Seated driver (shoulders + head + cap + steering wheel inside cabin)
    ctx.fillStyle = '#1e40af'; // driver shirt
    ctx.beginPath(); ctx.arc(8.5, -13.5, 4.2, Math.PI, 0); ctx.fill();
    ctx.fillStyle = '#fed7aa'; // driver head
    ctx.beginPath(); ctx.arc(8.8, -18.2, 3.2, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#f59e0b'; // driver cap
    ctx.beginPath(); ctx.arc(8.5, -19.8, 3.3, Math.PI, 0); ctx.fill();
    ctx.fillRect(8.5, -20.2, 4.2, 1.3);
    ctx.strokeStyle = '#334155'; ctx.lineWidth = 1.2; // steering wheel
    ctx.beginPath(); ctx.moveTo(13, -14); ctx.lineTo(14.5, -17); ctx.stroke();

    // Headlight & bumper
    ctx.fillStyle = pal.trim;
    ctx.beginPath(); ctx.arc(23.5, -8, 2.4, 0, Math.PI * 2); ctx.fill();

    // Rotating wheels (synced to tr.wheelAngle)
    [-15, 13].forEach(wx => {
      ctx.save();
      ctx.translate(wx, -1);
      ctx.fillStyle = '#1f2937'; ctx.beginPath(); ctx.arc(0, 0, 6.2, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#e2e8f0'; ctx.beginPath(); ctx.arc(0, 0, 3.2, 0, Math.PI * 2); ctx.fill();
      ctx.rotate(tr.wheelAngle);
      ctx.strokeStyle = '#475569'; ctx.lineWidth = 1.3;
      ctx.beginPath(); ctx.moveTo(-3, 0); ctx.lineTo(3, 0); ctx.moveTo(0, -3); ctx.lineTo(0, 3); ctx.stroke();
      ctx.restore();
    });

    ctx.restore();
  }

  // ==================== DRAWING PRIMITIVES & ENVIRONMENT ====================
  function drawSprite(key, cx, cy, drawW, ay = 0.86, sx = 1, sy = 1, rot = 0, shadow = true) {
    const img = SPRITES[key];
    if (!img || !img.complete || !img.naturalWidth) return;
    const dh = drawW * (img.naturalHeight / img.naturalWidth);
    ctx.save(); ctx.translate(cx, cy);
    if (rot) ctx.rotate(rot);
    if (sx !== 1 || sy !== 1) ctx.scale(sx, sy);
    if (shadow) {
      ctx.fillStyle = 'rgba(26,48,12,0.22)';
      ctx.beginPath(); ctx.ellipse(0, 2, drawW * 0.40, drawW * 0.18, 0, 0, Math.PI * 2); ctx.fill();
    }
    ctx.drawImage(img, -drawW / 2, -dh * ay, drawW, dh);
    ctx.restore();
  }

  function drawAnimFrame(sheetKey, row, col, cx, cy, drawW, ay = 0.88, flipX = 1, shadow = true, rot = 0, sq = 1) {
    const img = ANIM_SHEETS[sheetKey];
    if (!img || !img.complete || !img.naturalWidth) return;
    ctx.save(); ctx.translate(cx, cy);
    if (shadow) {
      ctx.fillStyle = 'rgba(26,48,12,0.22)';
      ctx.beginPath(); ctx.ellipse(0, 2, drawW * 0.35, drawW * 0.15, 0, 0, Math.PI * 2); ctx.fill();
    }
    if (rot) ctx.rotate(rot);
    if (flipX !== 1 || sq !== 1) ctx.scale(flipX, sq);
    ctx.drawImage(img, col * 240, row * 240, 240, 240, -drawW / 2, -drawW * ay, drawW, drawW);
    ctx.restore();
  }

  function drawIsoPoly(pts, fill, stroke = null, lw = 1.5) {
    ctx.beginPath();
    pts.forEach((pt, i) => { const p = gridToWorld(pt[0], pt[1]); if (i === 0) ctx.moveTo(p.x, p.y); else ctx.lineTo(p.x, p.y); });
    ctx.closePath();
    if (fill) { ctx.fillStyle = fill; ctx.fill(); }
    if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = lw; ctx.stroke(); }
  }

  function drawFence(gx1, gy1, gx2, gy2, style = 'white') {
    const p1 = gridToWorld(gx1, gy1), p2 = gridToWorld(gx2, gy2);
    const steps = Math.max(3, Math.round(Math.hypot(gx2 - gx1, gy2 - gy1) * 4));
    if (style === 'hedge') {
      ctx.strokeStyle = '#2E6E1E'; ctx.lineWidth = 10; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(p1.x, p1.y - 4); ctx.lineTo(p2.x, p2.y - 4); ctx.stroke();
      ctx.strokeStyle = '#3F8F2A'; ctx.lineWidth = 6.5;
      ctx.beginPath(); ctx.moveTo(p1.x, p1.y - 7); ctx.lineTo(p2.x, p2.y - 7); ctx.stroke();
      return;
    }
    ctx.strokeStyle = '#e5dccb'; ctx.lineWidth = 2.2;
    ctx.beginPath(); ctx.moveTo(p1.x, p1.y - 6); ctx.lineTo(p2.x, p2.y - 6); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(p1.x, p1.y - 11); ctx.lineTo(p2.x, p2.y - 11); ctx.stroke();
    ctx.strokeStyle = '#F2EBDD'; ctx.lineWidth = 2;
    for (let i = 0; i <= steps; i++) {
      const t = i / steps, x = p1.x + (p2.x - p1.x) * t, y = p1.y + (p2.y - p1.y) * t;
      ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x, y - 13); ctx.stroke();
    }
  }

  function roundRect(c, x, y, w, h, r) {
    c.beginPath(); c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r);
    c.arcTo(x + w, y + h, x, y + h, r); c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath();
  }

  function drawEnvironment(nowMs) {
    // Redesigned multi-tone organic meadow + soft rolling hills & natural zones (Items 116-122)
    drawIsoPoly([[-7, -6], [44, -6], [44, 26], [-7, 26]], '#6eb929');
    // Distant rolling hills beyond cliff
    drawIsoPoly([[1.5, -5.8], [38, -5.8], [38, -3.2], [1.5, -3.2]], '#58a422');
    // Playable farm meadow with organic tonal patches (no flat single-color grass!)
    drawIsoPoly([[0, 0.2], [landMaxX(), 0.2], [landMaxX(), 16.6], [0, 16.6]], '#84cf37');
    drawIsoPoly([[0.4, 0.6], [6.2, 0.6], [6.2, 16.0], [0.4, 16.0]], '#89d43c');
    drawIsoPoly([[5.8, 0.6], [17.4, 0.6], [17.4, 6.8], [5.8, 6.8]], '#96d84d');
    drawIsoPoly([[13.8, 8.8], [20.4, 8.8], [20.4, 16.4], [13.8, 16.4]], '#8cd440');
    drawIsoPoly([[6.4, 9.2], [13.4, 9.2], [13.4, 15.8], [6.4, 15.8]], '#7ec933');
    // Scattered wildflowers & natural lawn accents
    const wfCols = ['#fef08a', '#fbcfe8', '#ffffff', '#fde68a'];
    for (let i = 0; i < 22; i++) {
      const fx = 1.0 + ((i * 6.7) % 19.5), fy = 1.4 + ((i * 3.9) % 14.5);
      const fp = gridToWorld(fx, fy);
      if (isWorldVisible(fp.x, fp.y, 40)) {
        ctx.fillStyle = wfCols[i % wfCols.length];
        ctx.beginPath(); ctx.arc(fp.x, fp.y, 1.8, 0, Math.PI * 2); ctx.fill();
      }
    }

    // Gentle swaying meadow grass tufts (viewport-culled)
    const tt = nowMs * 0.0024;
    ctx.strokeStyle = '#5ba822'; ctx.lineWidth = 1.5; ctx.lineCap = 'round';
    for (let i = 0; i < GRASS_TUFTS.length; i++) {
      const g = GRASS_TUFTS[i];
      if (g.gx > landMaxX() - 0.5) continue;
      const gp = gridToWorld(g.gx, g.gy);
      if (!isWorldVisible(gp.x, gp.y, 40)) continue;
      const sw = Math.sin(tt + g.phase) * 2.2;
      ctx.beginPath();
      ctx.moveTo(gp.x - 2, gp.y); ctx.lineTo(gp.x - 3 + sw, gp.y - g.h);
      ctx.moveTo(gp.x + 2, gp.y); ctx.lineTo(gp.x + 3 + sw * 0.9, gp.y - g.h * 0.85);
      ctx.stroke();
    }

    // Multi-tone deep river water (deep channel -> mid -> shallow turquoise edge, Items 119-120)
    drawIsoPoly([[-6.5, -6], [-0.5, -6], [-0.5, 16.8], [-6.5, 16.8]], '#245d7a');
    drawIsoPoly([[-3.4, -6], [-0.5, -6], [-0.5, 16.8], [-3.4, 16.8]], '#2F6F8F');
    drawIsoPoly([[-1.2, -6], [-0.5, -6], [-0.5, 16.8], [-1.2, 16.8]], '#4693b3');
    const bA = gridToWorld(-0.5, -5), bB = gridToWorld(-0.5, 16.8);
    ctx.beginPath(); ctx.moveTo(bA.x, bA.y); ctx.lineTo(bB.x, bB.y); ctx.lineTo(bB.x, bB.y + 15); ctx.lineTo(bA.x, bA.y + 15); ctx.closePath();
    ctx.fillStyle = '#7c5533'; ctx.fill();
    drawIsoPoly([[-0.5, -5], [0.05, -5], [0.05, 16.8], [-0.5, 16.8]], '#3F8F2A');

    // Animated river ripples & flow streaks
    ctx.strokeStyle = 'rgba(255,255,255,0.32)'; ctx.lineWidth = 2; ctx.lineCap = 'round';
    for (let i = 0; i < 12; i++) {
      const gy = ((i * 1.45 + nowMs * 0.00045) % 16.5) - 0.5;
      const a = gridToWorld(-2.6 + (i % 3) * 0.8, gy), b = gridToWorld(-2.6 + (i % 3) * 0.8, gy + 0.8);
      if (!isWorldVisible(a.x, a.y, 80)) continue;
      ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
    }

    // Harbor stone/wood road connecting Barn & Silo directly to Wooden Dock
    drawIsoPoly([[0.3, 2.0], [2.4, 2.0], [2.4, 2.9], [0.3, 2.9]], '#c9a374', '#9e7a4e', 1.2);
    // 3D Wooden Dock
    drawIsoPoly([[-1.0, 1.8], [0.4, 1.8], [0.4, 3.1], [-1.0, 3.1]], '#c8b396', '#8b6f4e', 1.5);
    const dkA = gridToWorld(-1.0, 3.1), dkB = gridToWorld(0.4, 3.1);
    ctx.beginPath(); ctx.moveTo(dkA.x, dkA.y); ctx.lineTo(dkB.x, dkB.y); ctx.lineTo(dkB.x, dkB.y + 10); ctx.lineTo(dkA.x, dkA.y + 10); ctx.closePath();
    ctx.fillStyle = '#6b4c35'; ctx.fill();

    // Sandstone Cliff & Forest across top-right
    drawIsoPoly([[2.6, -4.2], [36.0, -4.2], [36.0, -0.3], [2.6, -0.3]], '#4da127');
    for (let cx = 2.6; cx < 34.5; cx += 1.2) {
      const pL = gridToWorld(cx, -0.25), pR = gridToWorld(cx + 1.2, -0.25);
      if (!isWorldVisible(pL.x, pL.y, 120)) continue;
      const h1 = 44 + Math.sin(cx * 2.1) * 10, h2 = 44 + Math.sin((cx + 1.2) * 2.1) * 10;
      ctx.beginPath(); ctx.moveTo(pL.x, pL.y); ctx.lineTo(pR.x, pR.y); ctx.lineTo(pR.x, pR.y - h2); ctx.lineTo(pL.x, pL.y - h1); ctx.closePath();
      ctx.fillStyle = (Math.floor(cx) % 2 === 0) ? '#e5c185' : '#d4a66a'; ctx.fill();
      ctx.strokeStyle = '#b5844c'; ctx.lineWidth = 1; ctx.stroke();
      ctx.beginPath(); ctx.moveTo(pL.x, pL.y - h1); ctx.lineTo(pR.x, pR.y - h2); ctx.lineTo(pR.x + 12, pR.y - h2 - 14); ctx.lineTo(pL.x + 12, pL.y - h1 - 14); ctx.closePath();
      ctx.fillStyle = '#5eb830'; ctx.fill();
    }
    for (let fx = 3.2; fx < 34.5; fx += 1.2) {
      const fp = gridToWorld(fx, -1.7);
      if (!isWorldVisible(fp.x, fp.y, 100)) continue;
      const fsz = 74 + ((Math.round(fx * 10) % 4) * 7);
      const foff = Math.sin(fx * 3.1) * 6;
      drawSprite('tree', fp.x + foff, fp.y - 15, fsz, 0.85, (Math.round(fx) % 2 ? 1 : -1), 1, Math.sin(nowMs * 0.002 + fx) * 0.022);
    }

    // Main Terracotta Delivery Road + 2 Wide Connecting Boulevards
    drawIsoPoly([[-4.5, 16.8], [36, 16.8], [36, 18.2], [-4.5, 18.2]], '#B8603A', '#9A4D2C', 2);
    // Dashed road center markings for delivery trucks
    const rdA = gridToWorld(-3.0, 17.5), rdB = gridToWorld(35.0, 17.5);
    ctx.save(); ctx.strokeStyle = 'rgba(255,245,220,0.45)'; ctx.lineWidth = 2; ctx.setLineDash([12, 12]);
    ctx.beginPath(); ctx.moveTo(rdA.x, rdA.y); ctx.lineTo(rdB.x, rdB.y); ctx.stroke(); ctx.restore();

    drawIsoPoly([[4.3, 1.0], [5.3, 1.0], [5.3, 17.0], [4.3, 17.0]], '#c98850');
    drawIsoPoly([[1.8, 7.6], [19.8, 7.6], [19.8, 8.6], [1.8, 8.6]], '#c98850');
    drawIsoPoly([[9.05, 8.5], [9.95, 8.5], [9.95, 15.3], [9.05, 15.3]], '#d7b585');
    drawIsoPoly([[13.2, 8.5], [13.9, 8.5], [13.9, 16.6], [13.2, 16.6]], '#d7b585');

    // Railway tracks
    const r1 = gridToWorld(-2.0, 19.0), r2 = gridToWorld(8.0, 19.0);
    ctx.strokeStyle = '#6b4c35'; ctx.lineWidth = 9; ctx.setLineDash([4, 6]);
    ctx.beginPath(); ctx.moveTo(r1.x, r1.y); ctx.lineTo(r2.x, r2.y); ctx.stroke();
    ctx.setLineDash([]);
    ctx.strokeStyle = '#94a3b8'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(r1.x, r1.y - 3); ctx.lineTo(r2.x, r2.y - 3); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(r1.x, r1.y + 3); ctx.lineTo(r2.x, r2.y + 3); ctx.stroke();

    // Back fences framing Khu A Crops & Barn hedge
    drawFence(6.85, 9.85, 9.0, 9.85, 'white');
    drawFence(10.0, 9.85, 12.15, 9.85, 'white');
    drawFence(6.85, 9.85, 6.85, 15.15, 'white');
    drawFence(1.2, 0.8, 3.6, 0.8, 'hedge');
    drawFence(1.2, 0.8, 1.2, 3.0, 'hedge');
  }

  function drawFlatSoil(plot, p, water) {
    const c = [gridToWorld(plot.gx, plot.gy), gridToWorld(plot.gx + 1, plot.gy), gridToWorld(plot.gx + 1, plot.gy + 1), gridToWorld(plot.gx, plot.gy + 1)];
    ctx.beginPath(); c.forEach((q, i) => { if (i) ctx.lineTo(q.x, q.y); else ctx.moveTo(q.x, q.y); }); ctx.closePath();
    ctx.fillStyle = plot.watered ? '#6d4726' : '#9a6a3d'; ctx.fill();
    ctx.strokeStyle = 'rgba(74,43,20,0.55)'; ctx.lineWidth = 1.2; ctx.stroke();
    const inset = (k) => { ctx.beginPath(); c.forEach((q, i) => { const x = p.x + (q.x - p.x) * k, y = p.y + (q.y - p.y) * k; if (i) ctx.lineTo(x, y); else ctx.moveTo(x, y); }); ctx.closePath(); };
    inset(0.84); ctx.fillStyle = plot.watered ? '#7b522d' : '#a97847'; ctx.fill();
    if (water) { inset(0.88); ctx.fillStyle = 'rgba(125,195,235,0.62)'; ctx.fill(); }
    ctx.fillStyle = 'rgba(70,40,18,0.30)';
    for (let k = 0; k < 5; k++) {
      const u = ((plot.id * 37 + k * 91) % 83) / 100 + 0.1, v = ((plot.id * 53 + k * 67) % 79) / 100 + 0.1;
      const q = gridToWorld(plot.gx + u, plot.gy + v);
      ctx.beginPath(); ctx.arc(q.x, q.y, 1.1, 0, Math.PI * 2); ctx.fill();
    }
  }

  function drawSprouts(plot, pct, nowMs) {
    const stage = pct < 0.28 ? 1 : (pct < 0.65 ? 2 : 3);
    const grow = stage === 1 ? 0 : (pct - 0.28) / 0.72;
    for (let iu = 0; iu < 3; iu++) for (let iv = 0; iv < 3; iv++) {
      const u = 0.24 + iu * 0.26, v = 0.24 + iv * 0.26;
      const q = gridToWorld(plot.gx + u, plot.gy + v);
      if (stage === 1) {
        // Stage 1: freshly sown golden/brown seeds nestled neatly in soil furrows
        ctx.fillStyle = '#5c3415'; ctx.beginPath(); ctx.ellipse(q.x, q.y, 3.0, 1.5, 0, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#fde68a'; ctx.beginPath(); ctx.ellipse(q.x, q.y - 0.6, 1.6, 0.9, 0, 0, Math.PI * 2); ctx.fill();
      } else {
        // Stage 2 & 3: vibrant green sprouts growing taller and leafier cleanly inside the soil tile
        const h = (stage === 2 ? 4.5 : 8) + grow * 7.5;
        const sw = Math.sin(nowMs * 0.003 + plot.id + u * 9) * 1.2;
        ctx.strokeStyle = '#2d7a22'; ctx.lineWidth = stage === 3 ? 2.0 : 1.6;
        ctx.beginPath(); ctx.moveTo(q.x, q.y); ctx.lineTo(q.x + sw, q.y - h); ctx.stroke();
        const lw = stage === 3 ? 3.5 : 2.5, lh = stage === 3 ? 1.8 : 1.3;
        ctx.fillStyle = stage === 3 ? '#4ade80' : '#74d642';
        ctx.beginPath(); ctx.ellipse(q.x + sw - lw * 0.8, q.y - h, lw, lh, -0.5, 0, Math.PI * 2); ctx.fill();
        ctx.beginPath(); ctx.ellipse(q.x + sw + lw * 0.8, q.y - h + 0.5, lw, lh, 0.5, 0, Math.PI * 2); ctx.fill();
      }
    }
  }

  function plotGrowSec(plot) {
    const meta = plot.crop ? ITEMS[plot.crop] : null;
    return meta ? meta.growSec : 10;
  }
  function plotProgress(plot) {
    const meta = plot.crop ? ITEMS[plot.crop] : null;
    if (!meta) return 0;
    return clamp01((plot.growthSecAccum || 0) / meta.growSec);
  }
  function plotRemainingSec(plot) {
    const meta = plot.crop ? ITEMS[plot.crop] : null;
    if (!meta) return 0;
    const rem = Math.max(0, meta.growSec - (plot.growthSecAccum || 0));
    return Math.ceil(rem / (plot.watered ? 1.0 : 0.45));
  }
  function plotStageLabel(plot) {
    const pct = plotProgress(plot);
    if (pct >= 1) return 'Đã chín · Sẵn sàng thu hoạch';
    if (pct >= 0.65) return 'Đang lớn mạnh';
    if (pct >= 0.25) return 'Đang nảy mầm';
    return 'Vừa gieo hạt';
  }
  function updateCropsGrowth(dt) {
    for (let i = 0; i < state.plots.length; i++) {
      const pl = state.plots[i];
      if (!pl.crop || !ITEMS[pl.crop]) continue;
      const gSec = ITEMS[pl.crop].growSec;
      if ((pl.growthSecAccum || 0) < gSec) {
        const rBoost = (typeof getResearchLv === 'function' ? (1 + getResearchLv('res_crop') * 0.06 + (pl.watered ? getResearchLv('res_water') * 0.1 : 0)) : 1);
        const rate = (pl.watered ? 1.0 : 0.45) * rBoost;
        pl.growthSecAccum = Math.min(gSec, (pl.growthSecAccum || 0) + dt * rate);
      }
    }
  }

  const ripeMap = new Map();
  function drawCrops(now, nowMs) {
    // Draw custom placed walkable path tiles under crops/buildings
    (state.decorations || []).forEach(dec => {
      const meta = GAME_CONFIG.decorCatalog.find(d => d.id === dec.id);
      if (meta && meta.isPath) {
        drawIsoPoly([[dec.gx, dec.gy], [dec.gx + 1, dec.gy], [dec.gx + 1, dec.gy + 1], [dec.gx, dec.gy + 1]], meta.pathColor || '#d6b485', 'rgba(90,56,30,0.35)', 1.2);
      }
    });

    state.plots.forEach(plot => {
      const p = gridToWorld(plot.gx + 0.5, plot.gy + 0.5);
      if (!isWorldVisible(p.x, p.y, 90)) return;
      const meta = plot.crop ? ITEMS[plot.crop] : null;
      const pct = plotProgress(plot);
      drawFlatSoil(plot, p, !!meta && plot.crop === 'rice' && pct < 1);

      if (hoveredPlotId === plot.id && !editMode && !placePreview) {
        ctx.strokeStyle = '#fef08a'; ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.moveTo(p.x, p.y - TH / 2); ctx.lineTo(p.x + TW / 2, p.y);
        ctx.lineTo(p.x, p.y + TH / 2); ctx.lineTo(p.x - TW / 2, p.y); ctx.closePath(); ctx.stroke();
      }

      if (!meta) ripeMap.set(plot.id, 0);
      if (meta) {
        if (pct >= 1) {
          const sway = Math.sin(nowMs * 0.0032 + plot.id) * 0.022;
          let rt = ripeMap.get(plot.id);
          if (rt === undefined) { rt = -1; ripeMap.set(plot.id, rt); }
          else if (rt === 0) { rt = nowMs; ripeMap.set(plot.id, rt); burst(p.x, p.y - 6, '#fde047', 6); }
          const since = rt > 0 ? (nowMs - rt) / 1000 : 9, pop = since < 0.7 ? 0.7 + 0.3 * easeOutElastic(since / 0.7) : 1;
          drawSprite('crop_' + plot.crop, p.x, p.y + TH * 0.50, TW * 1.06, 0.96, pop, pop, sway, false);
          const twk = (nowMs * 0.0013 + plot.id * 0.37) % 2.2;
          if (twk < 0.55) drawStar4(p.x + ((plot.id % 3) - 1) * 9, p.y - 10 - twk * 12, 3.6 * Math.sin(twk / 0.55 * Math.PI), '#fff7ae', 0.95);
        } else {
          ripeMap.set(plot.id, 0);
          if (pct < 0.25 && SPRITES.crop_seeded && SPRITES.crop_seeded.complete) {
            drawSprite('crop_seeded', p.x, p.y + TH * 0.45, TW * 0.85, 0.92, 1, 1, 0, false);
          } else if (pct < 0.60 && SPRITES.crop_sprout && SPRITES.crop_sprout.complete) {
            drawSprite('crop_sprout', p.x, p.y + TH * 0.45, TW * 0.92, 0.94, 0.92 + pct * 0.2, 0.92 + pct * 0.2, Math.sin(nowMs * 0.003 + plot.id) * 0.02, false);
          } else {
            drawSprouts(plot, pct, nowMs);
          }
          ctx.fillStyle = 'rgba(20,20,20,0.55)'; ctx.fillRect(p.x - 15, p.y + 6, 30, 3.5);
          ctx.fillStyle = plot.watered ? '#38bdf8' : '#4ade80'; ctx.fillRect(p.x - 15, p.y + 6, 30 * pct, 3.5);
          if (!plot.watered) {
            ctx.font = '10px sans-serif'; ctx.textAlign = 'center';
            ctx.fillText('💧', p.x + 15, p.y - 8 + Math.sin(nowMs * 0.005 + plot.id) * 1.5);
          }
        }
      }
    });
  }

  // ==================== LIVESTOCK & POULTRY ANIMATION STATE MACHINE ====================
  const CRITTER_CFG = {
    chicken: { sheet: 'animals', row: 0, w: 27, spd: 0.55, minD: 0.52 },
    pig:     { sheet: 'animals', row: 1, w: 32, spd: 0.38, minD: 0.64 },
    cow:     { sheet: 'animals', row: 2, w: 38, spd: 0.30, minD: 0.80 },
    duck:    { sheet: 'pets',    row: 2, w: 27, spd: 0.32, minD: 0.54, swim: true },
    sheep:   { sheet: 'pets',    row: 2, fixedCol: 2, w: 32, spd: 0.28, minD: 0.64 },
    goat:    { sheet: 'pets',    row: 2, fixedCol: 3, w: 32, spd: 0.42, minD: 0.62 }
  };
  const CR = 0.62;
  const CRITTERS = {};
  const GAIT = {
    chicken: { fr: 6.0, amp: 2.6, rot: 0.08, sq: 0.07 },
    pig:     { fr: 4.2, amp: 1.4, rot: 0.07, sq: 0.05 },
    cow:     { fr: 3.0, amp: 0.9, rot: 0.03, sq: 0.03 },
    goat:    { fr: 3.8, amp: 3.8, rot: 0.05, sq: 0.10 },
    sheep:   { fr: 4.0, amp: 1.9, rot: 0.05, sq: 0.06 },
    duck:    { fr: 2.0, amp: 0.8, rot: 0.03, sq: 0.02 }
  };

  function syncCritterList(p) {
    const cfg = CRITTER_CFG[p.kind];
    const pa = state.penAnimals && state.penAnimals[p.id];
    const targetCnt = pa && pa.animals ? pa.animals.length : p.cnt;
    if (!CRITTERS[p.id]) CRITTERS[p.id] = [];
    const list = CRITTERS[p.id];
    while (list.length < targetCnt) {
      const i = list.length;
      const ang = (i / Math.max(1, targetCnt)) * Math.PI * 2 + 0.6 + Math.random() * 0.4;
      list.push({
        u: Math.cos(ang) * 0.36, v: Math.sin(ang) * 0.36, tu: 0, tv: 0,
        mode: ['idle', 'observe', 'eat'][i % 3],
        t: 0.8 + Math.random() * 2.8, phase: Math.random() * 6.28,
        face: Math.random() < 0.5 ? 1 : -1, cfg,
        spd: cfg.spd * (0.85 + Math.random() * 0.3),
        sp: 0, stride: 0, turnT: 0, fx: 0.4 + Math.random(), after: null,
        blinkT: 1.5 + Math.random() * 3.5, standT: 0
      });
    }
    if (list.length > targetCnt) list.length = targetCnt;
  }
  function initCritters() {
    LIVESTOCK_PENS.forEach(p => { CRITTERS[p.id] = []; syncCritterList(p); });
  }

  function pickCritterTarget(list, a) {
    let best = null, bestScore = -1;
    for (let k = 0; k < 8; k++) {
      const tu = (Math.random() * 2 - 1) * CR, tv = (Math.random() * 2 - 1) * CR;
      let minOther = 9;
      list.forEach(o => { if (o !== a) minOther = Math.min(minOther, Math.hypot(tu - o.u, tv - o.v), Math.hypot(tu - o.tu, tv - o.tv)); });
      const score = (Math.hypot(tu - a.u, tv - a.v) > 0.24 ? 1 : 0) + Math.min(minOther, 1);
      if (score > bestScore) { bestScore = score; best = [tu, tv]; }
    }
    a.tu = best[0]; a.tv = best[1];
  }

  function critterReact(penId, kind) {
    const list = CRITTERS[penId]; if (!list) return;
    list.forEach((a, i) => {
      if (kind === 'feed') {
        a.mode = 'walk'; a.tu = (Math.random() - 0.5) * 0.42; a.tv = (Math.random() - 0.5) * 0.42;
        a.t = 0; a.after = 'eat';
      } else {
        a.mode = 'happy'; a.t = 1.2 + i * 0.14; a.fx = 0; a.after = null;
      }
    });
  }

  function updateCritters(dt) {
    LIVESTOCK_PENS.forEach(p => {
      const list = CRITTERS[p.id]; if (!list) return;
      syncCritterList(p);
      const pa = state.penAnimals && state.penAnimals[p.id];
      const pw = gridToWorld(p.gx, p.gy);
      const vis = isWorldVisible(pw.x, pw.y, 120);
      list.forEach((a, idx) => {
        const animState = pa && pa.animals[idx] ? pa.animals[idx].state : 'hungry';
        const mood = animState;
        a.t -= dt; a.fx -= dt; a.blinkT -= dt;
        if (a.blinkT <= -0.14) a.blinkT = 2.2 + Math.random() * 3.8;
        if (a.turnT > 0) a.turnT = Math.max(0, a.turnT - dt);
        if (a.standT > 0) a.standT = Math.max(0, a.standT - dt);
        const wx = pw.x + (a.u - a.v) * TW / 2, wy = pw.y - 2 + (a.u + a.v) * TH / 2;

        if (a.mode === 'walk') {
          const dx = a.tu - a.u, dy = a.tv - a.v, d = Math.hypot(dx, dy);
          if (d < 0.05 || a.t <= -6.5) {
            a.mode = a.after || 'observe';
            a.t = a.after ? 1.8 + Math.random() * 2.2 : 0.9 + Math.random() * 1.5;
            a.after = null;
          } else {
            const want = a.spd * (0.3 + 0.7 * clamp01(d / 0.22));
            a.sp += (want - a.sp) * Math.min(1, dt * 6);
            const step = Math.min(d, a.sp * dt);
            a.u += dx / d * step; a.v += dy / d * step; a.stride += step;
            const sx = dx - dy;
            if (Math.abs(sx) > 0.02) { const nf = sx >= 0 ? 1 : -1; if (nf !== a.face) { a.face = nf; a.turnT = 0.16; } }
            if (vis && a.cfg.swim && a.fx <= 0) { a.fx = 0.65; emit('ring', wx, wy + 1, { size: 6, life: 0.95, color: 'rgba(255,255,255,0.82)' }); }
          }
        } else if (a.mode === 'stand_up') {
          a.sp *= Math.max(0, 1 - dt * 8);
          if (a.t <= 0) { a.mode = 'observe'; a.t = 0.8 + Math.random() * 1.2; }
        } else {
          a.sp *= Math.max(0, 1 - dt * 8);
          if (vis && a.fx <= 0) {
            if (a.mode === 'rest') { a.fx = 1.5; emit('zzz', wx + 6 * a.face, wy - a.cfg.w * 0.55, { vy: -14, life: 1.5, size: 4, color: '#e0f2fe' }); }
            else if (a.mode === 'eat') { a.fx = 0.38; emit('dust', wx + 8 * a.face, wy - 2, { vx: (Math.random() - 0.5) * 22, vy: -18, g: 40, life: 0.4, size: 1.6, color: '#a16207' }); }
            else if (a.mode === 'drink') { a.fx = 0.36; emit('drop', wx + 9 * a.face, wy - 4, { vx: (Math.random() - 0.5) * 18, vy: -22, g: 130, life: 0.42, size: 1.6, color: '#7dd3fc' }); }
            else if (a.mode === 'happy' || a.mode === 'social') { a.fx = 0.58; emit('heart', wx, wy - a.cfg.w * 0.72, { vx: (Math.random() - 0.5) * 12, vy: -24, life: 0.95, size: 3.8, color: '#fb7185' }); }
            else a.fx = 0.7;
          }
          if (a.t <= 0) {
            if (a.mode === 'rest') { a.mode = 'stand_up'; a.standT = 0.45; a.t = 0.45; return; }
            const r = Math.random();
            const go = (afterMode) => { a.mode = 'walk'; pickCritterTarget(list, a); a.t = 0; a.after = afterMode || null; };
            if (mood === 'hungry') {
              if (r < 0.42 && !a.cfg.swim) { a.mode = 'rest'; a.t = 3.2 + Math.random() * 4.0; }
              else if (r < 0.72) go('observe');
              else { a.mode = 'observe'; a.face = -a.face; a.turnT = 0.16; a.t = 1.2 + Math.random() * 1.8; }
            } else if (mood === 'ready') {
              if (r < 0.35) { a.mode = 'happy'; a.t = 1.2 + Math.random() * 1.2; }
              else if (r < 0.52 && list.length > 1) {
                const mate = list[(idx + 1) % list.length];
                a.mode = 'walk'; a.tu = mate.u * 0.65; a.tv = mate.v * 0.65; a.t = 0; a.after = 'social';
              } else go();
            } else {
              if (r < 0.25) { a.mode = 'eat'; a.t = 1.6 + Math.random() * 2.0; }
              else if (r < 0.40) { a.mode = 'drink'; a.t = 1.4 + Math.random() * 1.6; }
              else if (r < 0.55 && list.length > 1) {
                const mate = list[(idx + 1) % list.length];
                a.mode = 'walk'; a.tu = mate.u * 0.6; a.tv = mate.v * 0.6; a.t = 0; a.after = 'social';
              } else if (r < 0.85) go();
              else { a.mode = 'observe'; a.face = -a.face; a.turnT = 0.16; a.t = 1.2 + Math.random() * 1.8; }
            }
          }
        }
      });

      // Pairwise separation inside pen (no animal stacking!)
      for (let it = 0; it < 3; it++) {
        for (let i = 0; i < list.length; i++) for (let j = i + 1; j < list.length; j++) {
          const A = list[i], B = list[j];
          const du = A.u - B.u, dv = A.v - B.v;
          let sx = (du - dv) * 33, sy = (du + dv) * 26.4, d = Math.hypot(sx, sy);
          const min = (A.cfg.w + B.cfg.w) / 2 * 0.85;
          if (d < min) {
            if (d < 1e-4) { sx = Math.random() - 0.5; sy = Math.random() - 0.5; d = Math.hypot(sx, sy); }
            const push = (min - d) / 2, hx = sx / d * push, hy = sy / d * push;
            const pu = (hx / 33 + hy / 26.4) / 2, pv = (hy / 26.4 - hx / 33) / 2;
            A.u += pu; A.v += pv; B.u -= pu; B.v -= pv;
          }
        }
        list.forEach(a => { a.u = Math.max(-CR, Math.min(CR, a.u)); a.v = Math.max(-CR, Math.min(CR, a.v)); });
      }
    });
  }

  function drawPenWithCritters(b, nowMs) {
    const p = gridToWorld(b.gx, b.gy);
    if (!isWorldVisible(p.x, p.y, 130)) return;
    const locked = getBuildingUnlockInfo(b.id);
    if (locked) ctx.globalAlpha = 0.72;
    drawSprite(b.sprite, p.x, p.y + 14, b.w, b.ay);
    if (locked) { ctx.globalAlpha = 1; drawLockSign(p.x, p.y - 34, locked.level); return; }

    const list = CRITTERS[b.id]; if (!list) return;
    const tt = nowMs * 0.001, kind = b.penMeta ? b.penMeta.kind : 'pig', gait = GAIT[kind] || GAIT.pig;
    list.slice().sort((x, y) => (x.u + x.v) - (y.u + y.v)).forEach(a => {
      const cfg = a.cfg, ph = a.phase || 0, f = a.face || 1;
      const sx0 = p.x + (a.u - a.v) * TW / 2, sy0 = p.y - 2 + (a.u + a.v) * TH / 2;
      const sp01 = clamp01((a.sp || 0) / (cfg.spd || 0.4));
      let col = 0, lift = 0, rot = 0, sqx = 1, sqy = 1;
      if (cfg.swim) {
        col = Math.floor(nowMs / 380 + ph) % 2;
        lift = Math.sin(tt * 2.5 + ph) * 1.2; rot = Math.sin(tt * 1.7 + ph) * 0.03 + (a.mode === 'walk' ? f * 0.05 * sp01 : 0);
        if (a.mode === 'happy' || a.mode === 'social') { lift += Math.abs(Math.sin(tt * 7 + ph)) * 4; sqy = 0.94 + 0.12 * Math.abs(Math.sin(tt * 7 + ph)); }
        if (a.mode === 'eat' || a.mode === 'drink') rot = f * 0.16 * Math.abs(Math.sin(tt * 5 + ph));
      } else {
        const fixed = cfg.fixedCol !== undefined;
        if (a.mode === 'walk') {
          const cyc = (a.stride || 0) * gait.fr, hop = Math.abs(Math.sin(cyc * Math.PI));
          col = fixed ? cfg.fixedCol : 0;
          lift = hop * gait.amp * sp01; rot = Math.sin(cyc * Math.PI) * gait.rot * sp01;
          sqy = 1 - gait.sq * (1 - hop) * sp01; sqx = 1 + gait.sq * 0.7 * (1 - hop) * sp01;
        } else if (a.mode === 'eat' || a.mode === 'drink') {
          col = fixed ? cfg.fixedCol : 1;
          const pk = Math.abs(Math.sin(tt * (kind === 'chicken' ? 12 : kind === 'cow' ? 2.8 : 5.5) + ph));
          rot = f * (a.mode === 'drink' ? 0.14 : (kind === 'chicken' ? 0.12 : kind === 'cow' ? 0.03 : 0.06)) * pk;
          if (kind === 'cow') sqy = 1 + 0.015 * Math.sin(tt * 5 + ph);
        } else if (a.mode === 'rest') {
          col = fixed ? cfg.fixedCol : 3;
          const br = Math.sin(tt * 1.8 + ph);
          sqy = fixed ? (0.84 + 0.014 * br) : (1 + 0.02 * br); sqx = 1 - 0.01 * br;
        } else if (a.mode === 'stand_up') {
          col = fixed ? cfg.fixedCol : 0;
          const k = 1 - clamp01(a.standT / 0.45);
          sqy = 0.85 + 0.15 * easeOutBack(k); sqx = 1.08 - 0.08 * k;
        } else if (a.mode === 'happy' || a.mode === 'social') {
          col = fixed ? cfg.fixedCol : 2;
          const h = Math.abs(Math.sin(tt * 7.5 + ph));
          lift = h * 5.5; sqy = 0.92 + 0.14 * h; sqx = 1.05 - 0.09 * h; rot = Math.sin(tt * 7.5 + ph) * 0.05;
        } else {
          col = fixed ? cfg.fixedCol : 0;
          const br = Math.sin(tt * 2 + ph); sqy = 1 + 0.014 * br; rot = Math.sin(tt * 1.3 + ph) * (kind === 'chicken' ? 0.03 : 0.016);
        }
      }
      if (a.turnT > 0) sqx *= 1 - 0.2 * Math.sin((1 - a.turnT / 0.16) * Math.PI);
      drawSheetFrame(cfg.sheet, cfg.row, col, sx0, sy0, cfg.w, { flip: f, lift, rot, sx: sqx, sy: sqy, ay: 0.86 });
    });

    const st = state.pens[b.id];
    if (st && st.state === 'hungry') {
      const cyc = (tt + (hashStr(b.id) % 650) / 100) % 6.5;
      if (cyc < 1.9) {
        const k = cyc / 1.9, sc = k < 0.15 ? easeOutBack(k / 0.15) : k > 0.85 ? 1 - (k - 0.85) / 0.15 : 1;
        ctx.save(); ctx.translate(p.x + 6, p.y - 40 + Math.sin(tt * 4) * 1.5); ctx.scale(sc, sc);
        ctx.fillStyle = 'rgba(255,255,255,0.96)'; ctx.strokeStyle = '#d4964a'; ctx.lineWidth = 1.8;
        ctx.beginPath(); ctx.arc(0, 0, 11, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(-3, 9.5); ctx.lineTo(0, 15); ctx.lineTo(3.5, 9.5); ctx.closePath(); ctx.fill();
        ctx.font = '13px sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillStyle = '#000'; ctx.fillText('🥣', 0, 1);
        ctx.restore();
      }
    }
  }

  function drawLockSign(cx, cy, lvl) {
    if (document.body.classList.contains('scenic-mode')) return;
    ctx.save(); ctx.translate(cx, cy + 8);
    ctx.fillStyle = 'rgba(44, 30, 18, 0.52)'; ctx.strokeStyle = 'rgba(255,255,255,0.72)'; ctx.lineWidth = 1.4;
    ctx.beginPath(); ctx.arc(0, 0, 10, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    // Minimal vector padlock (no loud Lv text clutter!)
    ctx.strokeStyle = '#fef08a'; ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.arc(0, -2, 3, Math.PI, 0); ctx.stroke();
    ctx.fillStyle = '#fef08a'; roundRect(ctx, -4, -1.5, 8, 6.2, 1.5); ctx.fill();
    ctx.restore();
  }

  function drawBuildingItem(b, nowMs) {
    if (b.isPen) { drawPenWithCritters(b, nowMs); return; }
    const p = gridToWorld(b.gx, b.gy);
    if (!isWorldVisible(p.x, p.y, 140)) return;
    const locked = getBuildingUnlockInfo(b.id);
    const isWorking = !locked && b.isMachine && state.machines[b.id] && state.machines[b.id].queue.length > 0;
    let sx = 1, sy = 1, dy = 0;
    if (isWorking) { const pulse = Math.sin(nowMs * 0.012) * 0.032; sx = 1 + pulse; sy = 1 - pulse; }
    if (b.bob) dy = Math.sin(nowMs * 0.0026) * 3;
    // Parked main truck: subtle idle vibration!
    if (b.isMainTruck) dy += Math.sin(nowMs * 0.025) * 0.45;

    if (locked) ctx.globalAlpha = 0.72;
    if (b.animRow !== undefined) {
      const f = (b.id === 'boat' || isWorking) ? (Math.floor(nowMs / 230) % 4) : 0;
      drawAnimFrame('machines', b.animRow, f, p.x, p.y + 18 + dy, b.w, b.ay, 1, b.id !== 'boat');
    } else {
      drawSprite(b.sprite, p.x, p.y + 14 + dy, b.w, b.ay, sx, sy);
    }
    if (locked) { ctx.globalAlpha = 1; drawLockSign(p.x, p.y - 34, locked.level); return; }

    // Chimney smoke & production glow for active machines
    if (isWorking && b.chimney && Math.random() < 0.08) {
      emit('smoke', p.x + 8, p.y - 54, { vx: 6 + Math.random() * 6, vy: -18 - Math.random() * 8, life: 1.6, size: 4.5, color: '#f1f5f9' });
    }
    if (b.isMainTruck && Math.random() < 0.025) {
      emit('smoke', p.x - 28, p.y + 4, { vx: -10, vy: -8, life: 0.9, size: 2.5, color: '#cbd5e1' });
    }
    if (b.windmill) {
      ctx.save(); ctx.translate(p.x, p.y - 36); ctx.rotate(nowMs * 0.0014);
      ctx.strokeStyle = 'rgba(255,248,230,0.85)'; ctx.lineWidth = 2.4;
      for (let i = 0; i < 4; i++) { ctx.rotate(Math.PI / 2); ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, -16); ctx.stroke(); }
      ctx.restore();
    }
    if (b.glow) {
      const a = 0.18 + 0.07 * Math.sin(nowMs * 0.004);
      ctx.fillStyle = `rgba(254,240,138,${a})`;
      ctx.beginPath(); ctx.arc(p.x, p.y - 26, 14, 0, Math.PI * 2); ctx.fill();
    }
    if (b.aqua) {
      const aq = state.aquaculture[b.id];
      const stage = aq ? aq.stage : 'ready';
      const rph = (nowMs * 0.0012 + b.gy) % 1;
      ctx.strokeStyle = `rgba(255,255,255,${(1 - rph) * 0.38})`; ctx.lineWidth = 1.3;
      ctx.beginPath(); ctx.ellipse(p.x, p.y - 5, 10 + rph * 26, 5 + rph * 12, 0, 0, Math.PI * 2); ctx.stroke();
      if (stage !== 'empty') {
        const cnt = stage === 'stocked' ? 2 : (stage === 'growing' ? 3 + (aq.cap || 1) : 4 + (aq.cap || 1));
        const szScale = stage === 'stocked' ? 0.65 : (stage === 'growing' ? 0.88 : 1.15);
        for (let i = 0; i < cnt; i++) {
          const t = nowMs * (stage === 'ready' ? 0.0022 : 0.0016) + i * 1.45;
          const ox = Math.cos(t) * (b.aqua === 'crab' ? 18 : 25);
          const oy = Math.sin(t * (b.aqua === 'crab' ? 0.55 : 1.4)) * 9;
          ctx.fillStyle = b.aqua === 'fish' ? (i % 2 ? '#fb923c' : '#38bdf8') : (b.aqua === 'shrimp' ? '#fda4af' : '#ef4444');
          ctx.beginPath(); ctx.ellipse(p.x + ox, p.y - 6 + oy, 4.2 * szScale, 2.2 * szScale, 0, 0, Math.PI * 2); ctx.fill();
        }
      }
    }
    if (b.bees) {
      // Bees fly from bee_hive to flowers (dec_flowers1) to gather nectar and return!
      const flw = BUILDINGS.find(x => x.id === 'dec_flowers1');
      const fp = flw ? gridToWorld(flw.gx, flw.gy) : { x: p.x - 42, y: p.y + 18 };
      const hiveCnt = (state.beekeeping && state.beekeeping.hives) || 1;
      const beeTotal = Math.min(12, 4 + hiveCnt * 2);
      for (let i = 0; i < beeTotal; i++) {
        const bee = BEES[i % BEES.length];
        const cyc = ((nowMs * 0.00028 * bee.spd + i * 0.37) % 1);
        const leg = cyc < 0.5 ? cyc * 2 : (1 - cyc) * 2; // 0=hive -> 1=flower -> 0=hive
        const bx = p.x + (fp.x - p.x) * leg + Math.sin(nowMs * 0.006 + i) * 7;
        const by = (p.y - 26) + ((fp.y - 12) - (p.y - 26)) * leg - Math.sin(leg * Math.PI) * 18 + Math.cos(nowMs * 0.008 + i) * 4;
        ctx.fillStyle = '#facc15'; ctx.beginPath(); ctx.ellipse(bx, by, 3.2, 2, 0, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#1f2937'; ctx.fillRect(bx - 1, by - 1.8, 1.5, 3.6);
      }
    }
    if (b.waterJet) {
      for (let k = 0; k < 5; k++) {
        const ph = (((nowMs * 0.0022 + k * 0.2) % 1) + 1) % 1;
        ctx.fillStyle = `rgba(224,242,254,${(1 - ph) * 0.9})`;
        ctx.beginPath();
        ctx.arc(p.x + Math.sin(ph * 6 + k) * 9, p.y - (b.waterJet === 'fountain' ? 32 : 24) - Math.sin(ph * Math.PI) * 14, 2.5, 0, Math.PI * 2);
        ctx.fill();
      }
    }
  }

  // ==================== HUMAN & PET STATE MACHINE WITH COLLISION AVOIDANCE ====================
  function pickFarmerTask(a) {
    const opts = ['hoe', 'water', 'pull', 'seed', 'rest'].filter(k => k !== a.task);
    return opts[Math.floor(Math.random() * opts.length)];
  }
  function initActors() {
    ACTORS.forEach(a => {
      a.stride = 0; a.sp = 0; a.facing = a.facing || 1; a.taskT = 0; a.turnT = 0; a.fxT = 0; a.hitT = 0;
      a.carry = false; a.zoom = false; a.phase = Math.random() * 6.28; a.lastKey = -1; a.cycleId = -1;
      a.blinkT = 2 + Math.random() * 3;
      a.task = a.mode === 'work' ? (a.sprite === 'char_male' ? 'hoe' : 'work') : 'idle';
    });
  }
  function actorArrive(a) {
    a.sp *= 0.4; a.taskT = 0; a.zoom = false; a.lastKey = -1;
    if (a.isPet) {
      const r = Math.random();
      a.mode = r < 0.35 ? 'rest' : 'work';
      a.task = a.mode; a.timer = 2.6 + Math.random() * 3.0; return;
    }
    if (a.sprite === 'char_male') {
      if (a.carry) { a.mode = 'work'; a.carry = false; a.task = 'drop'; a.timer = 1.1; }
      else {
        const t = pickFarmerTask(a);
        a.mode = t === 'rest' ? 'rest' : 'work';
        a.task = t; a.timer = t === 'rest' ? 2.4 + Math.random() * 1.6 : 2.8 + Math.random() * 2.4;
      }
    } else {
      a.mode = Math.random() < 0.25 ? 'rest' : 'work';
      a.task = a.mode; a.timer = 2.5 + Math.random() * 2.5;
    }
  }
  function actorLeave(a) {
    a.mode = 'walk'; a.taskT = 0;
    if (a.isPet && state.pets && state.pets[a.id] && state.pets[a.id].follow) { const fm = ACTORS.find(x => x.id === 'farmer_m'); if (fm) { a.tx = fm.gx + (Math.random()-0.5)*0.8; a.ty = fm.gy + (Math.random()-0.5)*0.8; return; } }
    const dst = findSafeTarget(a.bounds, a.home[0], a.home[1]);
    a.tx = dst.tx; a.ty = dst.ty;
    if (a.sprite === 'char_male') { a.carry = Math.random() < 0.28; a.zoom = !a.carry && Math.random() < 0.2; }
    else if (a.sprite === 'char_delivery') { a.zoom = Math.random() < 0.35; }
    else if (a.sprite === 'pet_dog') { a.zoom = Math.random() < 0.38; }
    else { a.zoom = false; }
  }

  function updateActors(dt) {
    ACTORS.forEach(a => {
      a.timer -= dt; a.taskT += dt; a.fxT -= dt; a.blinkT -= dt;
      if (a.blinkT <= -0.14) a.blinkT = 2.5 + Math.random() * 3.5;
      if (a.turnT > 0) a.turnT = Math.max(0, a.turnT - dt);
      if (a.hitT > 0) a.hitT = Math.max(0, a.hitT - dt);

      if (a.mode === 'walk') {
        const dx = a.tx - a.gx, dy = a.ty - a.gy, dist = Math.hypot(dx, dy);
        if (dist < 0.08 || a.timer < -9) { actorArrive(a); return; }
        const top = a.spd * (a.zoom ? 1.65 : 1);
        a.sp += (top * (0.35 + 0.65 * clamp01(dist / 0.45)) - a.sp) * Math.min(1, dt * 6);
        const step = Math.min(dist, a.sp * dt);
        const nx = a.gx + (dx / dist) * step;
        const ny = a.gy + (dy / dist) * step;

        // Movement Coordinator: yield to approaching delivery trucks & recover if stuck
        if (activeTrucks.some(tr => Math.hypot(tr.gx - a.gx, tr.gy - a.gy) < 1.35)) { a.sp *= 0.2; return; }
        if (a.lastGx !== undefined && Math.hypot(a.gx - a.lastGx, a.gy - a.lastGy) < 0.002) { a.stuckT = (a.stuckT || 0) + dt; if (a.stuckT > 1.8) { a.stuckT = 0; actorLeave(a); return; } } else { a.stuckT = 0; }
        a.lastGx = a.gx; a.lastGy = a.gy;
        // Collision check with smooth wall-sliding & obstacle detour
        if (!isBlockedForActor(nx, ny, 0.22)) {
          a.gx = nx; a.gy = ny; a.stride += step;
        } else if (!isBlockedForActor(nx, a.gy, 0.22)) {
          a.gx = nx; a.stride += Math.abs(nx - a.gx);
        } else if (!isBlockedForActor(a.gx, ny, 0.22)) {
          a.gy = ny; a.stride += Math.abs(ny - a.gy);
        } else {
          // Reroute cleanly instead of getting stuck!
          actorLeave(a);
          return;
        }

        const sd = dx - dy;
        if (Math.abs(sd) > 0.03) { const nf = sd >= 0 ? 1 : -1; if (nf !== a.facing) { a.facing = nf; a.turnT = 0.18; } }
        if (a.zoom && a.fxT <= 0) {
          a.fxT = 0.12; const ap = gridToWorld(a.gx, a.gy);
          if (isWorldVisible(ap.x, ap.y, 60)) emit('dust', ap.x - 10 * a.facing, ap.y + 9, { vx: -16 * a.facing, vy: -10, life: 0.42, size: 2.3, color: '#d6c3a0' });
        }
      } else {
        a.sp *= Math.max(0, 1 - dt * 8);
        if (a.timer <= 0) actorLeave(a);
      }
    });

    // Actor-to-actor separation so no two characters or pets stack
    for (let i = 0; i < ACTORS.length; i++) {
      for (let j = i + 1; j < ACTORS.length; j++) {
        const A = ACTORS[i], B = ACTORS[j];
        const dx = A.gx - B.gx, dy = A.gy - B.gy, d = Math.hypot(dx, dy);
        const minD = 0.55;
        if (d < minD && d > 1e-4) {
          const push = (minD - d) * 0.35;
          const ax = A.gx + (dx / d) * push, ay = A.gy + (dy / d) * push;
          const bx = B.gx - (dx / d) * push, by = B.gy - (dy / d) * push;
          if (!isBlockedForActor(ax, ay, 0.2)) { A.gx = ax; A.gy = ay; }
          if (!isBlockedForActor(bx, by, 0.2)) { B.gx = bx; B.gy = by; }
        }
      }
    }
  }

  function drawActor(a, ap, nowMs) {
    if (a.id === 'shipper' && activeTrucks.length > 0) return;
    if (!isWorldVisible(ap.x, ap.y, 90)) return;
    const t = nowMs / 1000, w = a.w, x = ap.x, y = ap.y + 8, f = a.facing || 1;
    const walking = a.mode === 'walk' && a.sp > 0.04;
    const spN = clamp01(a.sp / (a.spd * (a.zoom ? 1.65 : 1)));
    const cyc = a.stride * 7.5;
    const hop = walking ? Math.abs(Math.sin(cyc * Math.PI / 2)) : 0;
    const rock = walking ? Math.sin(cyc * Math.PI / 2) : 0;
    const br = Math.sin(t * 2.2 + a.phase);
    let lift = 0, rot = 0, sx = 1, sy = 1, row = 0, col = 0, sheet = null;
    if (a.turnT > 0) sx *= 1 - 0.22 * Math.sin((1 - a.turnT / 0.18) * Math.PI);
    if (a.hitT > 0) sy *= 1 - 0.05 * (a.hitT / 0.14);

    if (a.sprite === 'char_male') {
      sheet = 'farmer';
      if (walking) {
        if (a.carry) { row = 2; col = 2 + (Math.floor(cyc) % 2); lift = hop * 2.6 * spN; rot = f * 0.04 * spN; }
        else { row = 0; col = Math.floor(cyc) % 4; lift = hop * (a.zoom ? 3.2 : 2.2) * spN; rot = f * (a.zoom ? 0.06 : 0.035) * spN; }
        sy *= 1 - 0.03 * (1 - hop) * spN; sx *= 1 + 0.02 * (1 - hop) * spN;
      } else if (a.mode === 'rest') {
        row = 0; col = 1; sy *= 0.94 + 0.015 * br; rot = Math.sin(t * 1.1 + a.phase) * 0.02;
      } else if (a.task === 'hoe') {
        row = 1; col = ((t * 1.1 + a.phase) % 1) < 0.62 ? 2 : 3;
        if (col === 3 && a.lastKey !== 13) {
          a.hitT = 0.14;
          for (let i = 0; i < 4; i++) emit('dust', x + 14 * f + (Math.random() - 0.5) * 6, y + 1, { vx: (Math.random() - 0.3) * 30 * f, vy: -22 - Math.random() * 18, g: 60, life: 0.5, size: 1.9, color: '#7c5a3a' });
        }
      } else if (a.task === 'water') {
        row = 1; col = Math.floor(t * 2.2 + a.phase) % 2; rot = f * 0.02 * Math.sin(t * 2.2);
        if (a.fxT <= 0) { a.fxT = 0.06; emit('drop', x + 15 * f, y - 11, { vx: (24 + Math.random() * 12) * f, vy: -6 + Math.random() * 8, g: 200, life: 0.55, size: 1.7, color: '#7dd3fc' }); }
      } else if (a.task === 'seed' || a.task === 'pull') {
        row = 2; col = ((t * 0.9 + a.phase) % 1) < 0.55 ? 0 : 1;
        if (col === 1 && a.lastKey !== 21) {
          emit('leaf', x + 12 * f, y - 14, { vx: 16 * f, vy: -48, g: 120, life: 0.65, size: 2.5, color: '#4ade80', vr: 8 });
        }
      } else if (a.task === 'drop') {
        row = 2; col = 2; const k = clamp01(a.taskT / 1.1);
        sy *= 1 - 0.13 * Math.sin(k * Math.PI); sx *= 1 + 0.05 * Math.sin(k * Math.PI);
      } else { row = 0; col = 1; sy *= 1 + 0.012 * br; rot = f * 0.012 * br; }
      a.lastKey = row * 10 + col;
      drawSheetFrame(sheet, row, col, x, y, w, { flip: f, lift, rot, sx, sy, ay: 0.88 });
      return;
    }

    if (a.sprite === 'pet_dog' || a.sprite === 'pet_cat') {
      const dog = a.sprite === 'pet_dog'; row = dog ? 0 : 1; sheet = 'pets';
      if (walking) {
        col = 0;
        lift = hop * (dog ? (a.zoom ? 5.2 : 3.4) : 1.5) * spN; rot = rock * (dog ? 0.05 : 0.025) * spN;
        sx *= 1 + (dog ? 0.07 : 0.02) * hop * spN; sy *= 1 - 0.04 * (1 - hop) * spN;
      } else if (a.mode === 'rest') {
        col = 3; sy *= 1 + 0.022 * Math.sin(t * 1.8 + a.phase); sx *= 1 - 0.01 * Math.sin(t * 1.8 + a.phase);
        if (a.fxT <= 0) { a.fxT = 1.5; emit('zzz', x + 10 * f, y - w * 0.4, { vy: -14, life: 1.7, size: 4.2, color: '#e0f2fe' }); }
      } else if (dog) {
        const u = (t + a.phase) % 4.0, cid = Math.floor((t + a.phase) / 4.0);
        if (u < 2.6) { col = 1; rot = f * 0.025 * Math.sin(t * 16); sy *= 1 + 0.012 * br; }
        else {
          col = 2; lift = Math.abs(Math.sin((u - 2.6) * 8)) * 1.8; sy *= 1 + 0.02 * Math.sin((u - 2.6) * 16);
          if (a.cycleId !== cid) { a.cycleId = cid; emit('word', x + 12 * f, y - w * 0.62, { text: 'Gâu!', size: 11, color: '#fef08a', vy: -16, life: 1.0 }); }
        }
      } else {
        const u = (t + a.phase) % 5.0, cid = Math.floor((t + a.phase) / 5.0);
        if (u < 2.9) { col = 1; rot = f * 0.014 * Math.sin(t * 9); sy *= 1 + 0.01 * br; }
        else {
          col = 2; const k = clamp01((u - 2.9) / 2.1); sx *= 1 + 0.035 * Math.sin(k * Math.PI); sy *= 1 - 0.02 * Math.sin(k * Math.PI);
          if (a.cycleId !== cid) { a.cycleId = cid; if (Math.random() < 0.5) emit('word', x + 10 * f, y - w * 0.6, { text: 'Meo~', size: 10.5, color: '#fed7aa', vy: -14, life: 1.0 }); }
        }
      }
      drawSheetFrame(sheet, row, col, x, y, w, { flip: f, lift, rot, sx, sy, ay: 0.88 });
      return;
    }

    // Uniform-scale static human characters (char_female, char_shop, char_delivery)
    if (walking) {
      const amp = a.sprite === 'char_delivery' ? (a.zoom ? 4.0 : 3.2) : a.sprite === 'char_female' ? 2.6 : 2.2;
      lift = hop * amp * spN; rot = f * 0.04 * spN + rock * 0.055 * spN;
      sy *= 1 - 0.042 * (1 - hop) * spN; sx *= 1 + 0.028 * (1 - hop) * spN;
    } else if (a.mode === 'rest') {
      sy *= 0.95 + 0.014 * br; rot = Math.sin(t * 1.1 + a.phase) * 0.018;
    } else if (a.sprite === 'char_female') {
      const P = 2.8, u = ((t + a.phase) % P) / P, cid = Math.floor((t + a.phase) / P);
      let bow = u < 0.2 ? easeOutCubic(u / 0.2) : u < 0.45 ? 1 + 0.06 * Math.sin((u - 0.2) * 40) : u < 0.65 ? 1 - easeOutCubic((u - 0.45) / 0.2) : 0;
      if (u >= 0.45 && a.cycleId !== cid) {
        a.cycleId = cid; emit('leaf', x + 8 * f, y - 20, { vx: 14 * f, vy: -46, g: 110, life: 0.7, size: 2.4, color: '#4ade80', vr: 7 });
      }
      rot = f * 0.2 * bow + Math.sin(t * 1.6 + a.phase) * 0.018; sy *= 1 - 0.065 * bow + 0.01 * br; sx *= 1 + 0.03 * bow;
    } else if (a.sprite === 'char_shop') {
      const P = 2.6, u = ((t + a.phase) % P) / P, cid = Math.floor((t + a.phase) / P);
      if (u < 0.18) { sy *= 1 - 0.08 * (u / 0.18); sx *= 1 + 0.04 * (u / 0.18); }
      else if (u < 0.58) {
        const j = (u - 0.18) / 0.40, s = Math.sin(j * Math.PI);
        lift = s * 7.5; sy *= 1 + 0.06 * s; sx *= 1 - 0.03 * s; rot = f * 0.03 * s;
        if (a.cycleId !== cid) { a.cycleId = cid; emit('word', x + 10 * f, y - w * 0.92, { text: '♪', size: 12, color: '#fde68a', vx: 6 * f, vy: -20, life: 1.0 }); }
      } else { sy *= 1 + 0.012 * br; rot = Math.sin(t * 1.4 + a.phase) * 0.016; }
    } else if (a.sprite === 'char_delivery') {
      const P = 1.8, u = ((t + a.phase) % P) / P;
      if (u < 0.3) { const k = Math.sin(u / 0.3 * Math.PI); rot = f * 0.12 * k; sy *= 1 - 0.045 * k; }
      else { sy *= 1 + 0.012 * br; rot = Math.sin(t * 3.0 + a.phase) * 0.014; }
    }
    drawStaticChar(a.sprite, x, y, w, { flip: f, lift, rot, sx, sy, ay: 0.88 });
  }

  // ==================== 3 BIRD SPECIES (SPARROW, PIGEON, SWALLOW) — FLY, PERCH, TAKEOFF ====================
  function updateAndDrawBirds(dt, nowMs) {
    BIRDS.forEach(bird => {
      bird.timer -= dt;
      if (bird.state === 'perch') {
        if (bird.timer <= 0) {
          bird.state = 'takeoff';
          bird.timer = 0.8;
          bird.targetAlt = 76 + Math.random() * 28;
          const next = Math.random() < 0.55
            ? BIRD_PERCHES[Math.floor(Math.random() * BIRD_PERCHES.length)]
            : { gx: 1 + Math.random() * 19, gy: 1 + Math.random() * 14, alt: 80 + Math.random() * 22, isAir: true };
          bird.tx = next.gx; bird.ty = next.gy; bird.destPerch = next.isAir ? null : next;
        }
      } else {
        const dx = bird.tx - bird.gx, dy = bird.ty - bird.gy, dist = Math.hypot(dx, dy);
        if (dist < 0.25) {
          if (bird.destPerch) {
            bird.state = 'perch'; bird.alt = bird.destPerch.alt; bird.timer = 2.6 + Math.random() * 3.4;
          } else {
            const next = BIRD_PERCHES[Math.floor(Math.random() * BIRD_PERCHES.length)];
            bird.tx = next.gx; bird.ty = next.gy; bird.destPerch = next; bird.targetAlt = next.alt + 16;
          }
        } else {
          const step = Math.min(dist, bird.spd * dt);
          bird.gx += (dx / dist) * step; bird.gy += (dy / dist) * step;
          const desiredAlt = bird.destPerch && dist < 2.2 ? bird.destPerch.alt + (dist / 2.2) * 28 : bird.targetAlt;
          bird.alt += (desiredAlt - bird.alt) * Math.min(1, dt * 3.5);
          bird.facing = (dx - dy) >= 0 ? 1 : -1;
          if (bird.state === 'takeoff' && bird.timer <= 0) bird.state = 'fly';
        }
      }

      const bp = gridToWorld(bird.gx, bird.gy);
      if (!isWorldVisible(bp.x, bp.y - bird.alt, 70)) return;
      const f = bird.facing || 1;
      const flapping = bird.state !== 'perch';
      const flap = flapping ? Math.sin(nowMs * (bird.species === 'swallow' ? 0.026 : 0.019) + bird.phase) * 5.5 : 0;

      // Subtle ground shadow while flying
      if (flapping) {
        ctx.fillStyle = 'rgba(20,40,10,0.14)';
        ctx.beginPath(); ctx.ellipse(bp.x, bp.y + 2, 6, 2.5, 0, 0, Math.PI * 2); ctx.fill();
      }

      ctx.save();
      ctx.translate(bp.x, bp.y - bird.alt);
      ctx.scale(f, 1);

      // Distinct 3-species cartoon silhouettes
      if (bird.species === 'swallow') {
        // Deep navy swallow with forked tail & cream belly
        ctx.fillStyle = bird.body;
        ctx.beginPath(); ctx.ellipse(0, 0, 6.5, 3.2, 0, 0, Math.PI * 2); ctx.fill();
        ctx.beginPath(); ctx.moveTo(-5, 0); ctx.lineTo(-11, -3.5); ctx.lineTo(-8, 0); ctx.lineTo(-11, 3.5); ctx.closePath(); ctx.fill();
        ctx.fillStyle = bird.belly; ctx.beginPath(); ctx.ellipse(1, 1.2, 4, 1.8, 0, 0, Math.PI * 2); ctx.fill();
      } else if (bird.species === 'pigeon') {
        // Plump pearl-grey pigeon
        ctx.fillStyle = bird.body;
        ctx.beginPath(); ctx.ellipse(0, 0, 7.2, 4.4, 0, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#334155'; ctx.beginPath(); ctx.arc(5.5, -2.2, 2.6, 0, Math.PI * 2); ctx.fill();
      } else {
        // Warm brown sparrow
        ctx.fillStyle = bird.body;
        ctx.beginPath(); ctx.ellipse(0, 0, 5.5, 3.5, 0, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = bird.belly; ctx.beginPath(); ctx.ellipse(0.5, 1.2, 3.6, 2.0, 0, 0, Math.PI * 2); ctx.fill();
      }
      // Wings
      ctx.strokeStyle = bird.wing; ctx.lineWidth = 2.4; ctx.lineCap = 'round';
      if (flapping) {
        ctx.beginPath(); ctx.moveTo(-1, -1); ctx.quadraticCurveTo(-4, -8 + flap, -9, -3 + flap * 1.2); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(1, -1); ctx.quadraticCurveTo(4, -7 + flap, 8, -2 + flap * 1.1); ctx.stroke();
      }
      // Tiny beak
      ctx.fillStyle = '#f59e0b';
      ctx.beginPath(); ctx.moveTo(6, -1); ctx.lineTo(9, 0); ctx.lineTo(6, 1); ctx.closePath(); ctx.fill();
      ctx.restore();
    });
  }

  // ==================== PHASE 3 SYSTEMS (ITEMS 26–40, 43–48, 50) ====================

  // 26. DAY/NIGHT CYCLE (Smooth 4-phase ambient lighting, auto-lamps at dusk/night, never too dark)
  const DAY_CYCLE = {
    phaseSec: 240, // 4-minute full day cycle for pleasant visual variety
    t: 65,         // start in bright morning/noon
    getPhase() {
      const u = (this.t % this.phaseSec) / this.phaseSec; // 0..1
      if (u < 0.22) return { id: 'morning', label: '🌤️ Sáng', tint: 'rgba(255, 244, 214, 0.08)', night: 0 };
      if (u < 0.56) return { id: 'noon',    label: '☀️ Trưa', tint: null, night: 0 };
      if (u < 0.78) {
        const k = (u - 0.56) / 0.22;
        return { id: 'evening', label: '🌅 Chiều', tint: `rgba(245, 158, 66, ${(0.06 + k * 0.12).toFixed(3)})`, night: k * 0.45 };
      }
      const k = Math.sin(((u - 0.78) / 0.22) * Math.PI);
      return { id: 'night', label: '🌙 Tối', tint: `rgba(23, 37, 84, ${(0.14 + k * 0.14).toFixed(3)})`, night: 0.55 + k * 0.45 };
    }
  };

  // 27. WEATHER SYSTEM (sunny, cloudy, rain, windy, fog — visual + audio, toggleable, never harms crops)
  const WEATHER = {
    states: [
      { id: 'sunny',  label: '☀️ Nắng đẹp',  wind: 1.0 },
      { id: 'cloudy', label: '⛅ Nhiều mây', wind: 1.2 },
      { id: 'rain',   label: '🌧️ Mưa nhẹ',   wind: 1.35 },
      { id: 'windy',  label: '🍃 Gió nhẹ',   wind: 2.3 },
      { id: 'fog',    label: '🌫️ Sương sớm', wind: 0.7 }
    ],
    idx: 0,
    timer: 55,
    drops: Array.from({ length: 48 }, () => ({ x: Math.random(), y: Math.random(), spd: 0.7 + Math.random() * 0.5 })),
    leaves: Array.from({ length: 18 }, () => ({ x: Math.random(), y: Math.random(), ph: Math.random() * 6.28, spd: 0.12 + Math.random() * 0.1 })),
    current() { return this.states[this.idx]; },
    update(dt) {
      if (!state.settings || !state.settings.weatherFx) return;
      this.timer -= dt;
      if (this.timer <= 0) {
        this.idx = (this.idx + 1 + Math.floor(Math.random() * 2)) % this.states.length;
        this.timer = 45 + Math.random() * 45;
      }
      const cur = this.current();
      if (cur.id === 'rain') {
        this.drops.forEach(d => { d.y += dt * d.spd * 1.4; d.x -= dt * 0.22; if (d.y > 1) { d.y = -0.05; d.x = Math.random() * 1.15; } });
        if (Math.random() < dt * 4) {
          const rx = -3 + Math.random() * 2.2, ry = 1 + Math.random() * 14;
          const rp = gridToWorld(rx, ry);
          if (isWorldVisible(rp.x, rp.y, 60)) emit('ring', rp.x, rp.y, { size: 4, life: 0.65, color: 'rgba(224,242,254,0.65)' });
        }
      } else if (cur.id === 'windy') {
        this.leaves.forEach(l => { l.x += dt * l.spd * 1.4; l.y += Math.sin(l.ph + performance.now() * 0.002) * dt * 0.05; if (l.x > 1.05) { l.x = -0.05; l.y = Math.random(); } });
      }
    },
    drawScreenFX(nowMs) {
      // Day/Night ambient tint (smooth, always readable!)
      if (state.settings && state.settings.dayNight !== false) {
        const ph = DAY_CYCLE.getPhase();
        if (ph.tint) { ctx.fillStyle = ph.tint; ctx.fillRect(0, 0, W, H); }
      }
      // Season/Holiday subtle theme tint & particles
      const th = GAME_CONFIG.themes.find(t => t.id === (state.settings && state.settings.theme)) || GAME_CONFIG.themes[0];
      if (th && th.tint && (!state.settings || state.settings.envFx !== false)) {
        ctx.fillStyle = th.tint; ctx.fillRect(0, 0, W, H);
      }
      if (th && th.particle && (!state.settings || state.settings.envFx !== false)) {
        const col = th.particle === 'snow' ? '#ffffff' : th.particle === 'petal' ? '#fbcfe8' : th.particle === 'blossom_gold' ? '#fde047' : th.particle === 'lantern' ? '#fb923c' : '#f97316';
        ctx.fillStyle = col;
        for (let i = 0; i < 16; i++) {
          const x = ((i * 97 + nowMs * 0.025) % (W + 40)) - 20;
          const y = ((i * 71 + nowMs * (th.particle === 'snow' ? 0.03 : 0.02)) % (H + 40)) - 20;
          ctx.globalAlpha = 0.65;
          ctx.beginPath(); ctx.arc(x + Math.sin(nowMs * 0.002 + i) * 14, y, th.particle === 'lantern' ? 4 : 2.6, 0, Math.PI * 2); ctx.fill();
        }
        ctx.globalAlpha = 1;
      }
      if (!state.settings || !state.settings.weatherFx) return;
      const cur = this.current();
      if (cur.id === 'cloudy') {
        ctx.fillStyle = 'rgba(100, 116, 139, 0.08)'; ctx.fillRect(0, 0, W, H);
      } else if (cur.id === 'fog') {
        const g = ctx.createLinearGradient(0, 0, 0, H);
        g.addColorStop(0, 'rgba(241, 245, 249, 0.24)'); g.addColorStop(1, 'rgba(241, 245, 249, 0.06)');
        ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
      } else if (cur.id === 'rain') {
        ctx.fillStyle = 'rgba(30, 58, 138, 0.09)'; ctx.fillRect(0, 0, W, H);
        ctx.strokeStyle = 'rgba(224, 242, 254, 0.48)'; ctx.lineWidth = 1.3;
        ctx.beginPath();
        this.drops.forEach(d => { const x = d.x * W, y = d.y * H; ctx.moveTo(x, y); ctx.lineTo(x - 5, y + 14); });
        ctx.stroke();
      } else if (cur.id === 'windy') {
        ctx.fillStyle = 'rgba(134, 239, 172, 0.75)';
        this.leaves.forEach(l => {
          ctx.save(); ctx.translate(l.x * W, l.y * H); ctx.rotate(nowMs * 0.004 + l.ph);
          ctx.beginPath(); ctx.ellipse(0, 0, 4.5, 2.2, 0, 0, Math.PI * 2); ctx.fill(); ctx.restore();
        });
      }
    }
  };

  // Night auto-lamps & warm building window lights (Item 26)
  function drawNightLights(nowMs) {
    if (state.settings && state.settings.dayNight === false) return;
    const ph = DAY_CYCLE.getPhase();
    if (ph.night <= 0.05) return;
    const alpha = ph.night * 0.42;
    const glowTargets = BUILDINGS.filter(b => b.id === 'house' || b.id === 'shop' || b.id === 'bakery' || b.glow);
    glowTargets.forEach(b => {
      const p = gridToWorld(b.gx, b.gy);
      if (!isWorldVisible(p.x, p.y, 120)) return;
      const r = b.glow ? 32 : 48;
      const gr = ctx.createRadialGradient(p.x, p.y - 22, 4, p.x, p.y - 22, r);
      gr.addColorStop(0, `rgba(254, 240, 138, ${alpha})`);
      gr.addColorStop(1, 'rgba(254, 240, 138, 0)');
      ctx.fillStyle = gr; ctx.beginPath(); ctx.arc(p.x, p.y - 22, r, 0, Math.PI * 2); ctx.fill();
    });
  }

  // 29. FARM VISITORS (Walk in from gate -> request unlocked item -> accept/decline -> walk out)
  const VISITORS = [];
  let visitorSpawnTimer = 14;
  const VISITOR_NAMES = ['Cô Mai', 'Chú Nam', 'Bác Hòa', 'Bạn Linh', 'Ông Tư'];

  function spawnVisitor() {
    if (VISITORS.length >= 2) return;
    const pool = Object.values(ITEMS).filter(it => isItemUnlocked(it.id) && (it.cat || ['egg','milk','bread','butter','honey','carp'].includes(it.id)));
    if (!pool.length) return;
    const pick = pool[Math.floor(Math.random() * pool.length)];
    const qty = pick.cat ? (2 + Math.floor(Math.random() * 3)) : 1;
    const coins = Math.round(pick.basePrice * qty * 1.6);
    const xp = Math.max(6, Math.round(pick.basePrice * 0.45 * qty));
    VISITORS.push({
      id: 'vis_' + Date.now(),
      name: VISITOR_NAMES[Math.floor(Math.random() * VISITOR_NAMES.length)],
      sprite: Math.random() < 0.5 ? 'char_female' : 'char_shop',
      gx: 4.85, gy: 16.5, tx: 4.75, ty: 10.6 + VISITORS.length * 1.4,
      state: 'entering', // entering | waiting | leaving
      itemId: pick.id, qty, coins, xp,
      stride: 0, facing: 1, timer: 55
    });
  }

  function updateVisitors(dt) {
    visitorSpawnTimer -= dt;
    if (visitorSpawnTimer <= 0) {
      spawnVisitor();
      visitorSpawnTimer = 32 + Math.random() * 25;
    }
    for (let i = VISITORS.length - 1; i >= 0; i--) {
      const v = VISITORS[i];
      if (v.state === 'entering' || v.state === 'leaving') {
        const dx = v.tx - v.gx, dy = v.ty - v.gy, d = Math.hypot(dx, dy);
        if (d < 0.12) {
          if (v.state === 'entering') { v.state = 'waiting'; v.timer = 65; }
          else { VISITORS.splice(i, 1); continue; }
        } else {
          const step = Math.min(d, 0.85 * dt);
          v.gx += (dx / d) * step; v.gy += (dy / d) * step; v.stride += step;
          v.facing = (dx - dy) >= 0 ? 1 : -1;
        }
      } else {
        v.timer -= dt;
        if (v.timer <= 0) { v.state = 'leaving'; v.tx = 4.85; v.ty = 16.8; }
      }
    }
  }

  function drawVisitor(v, nowMs) {
    const p = gridToWorld(v.gx, v.gy);
    if (!isWorldVisible(p.x, p.y, 90)) return;
    const walking = v.state !== 'waiting';
    const hop = walking ? Math.abs(Math.sin(v.stride * 7.5 * Math.PI / 2)) * 2.4 : 0;
    drawStaticChar(v.sprite, p.x, p.y + 8, 56, { flip: v.facing, lift: hop, ay: 0.88 });
    if (v.state === 'waiting') {
      const bob = Math.sin(nowMs * 0.005) * 2.5;
      ctx.save(); ctx.translate(p.x, p.y - 54 + bob);
      ctx.fillStyle = 'rgba(255,253,245,0.96)'; ctx.strokeStyle = '#d97706'; ctx.lineWidth = 2;
      roundRect(ctx, -24, -14, 48, 28, 12); ctx.fill(); ctx.stroke();
      drawItemIcon(ctx, v.itemId, -8, 0, 20);
      ctx.fillStyle = '#5a381e'; ctx.font = '800 11.5px Inter, sans-serif'; ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
      ctx.fillText(`×${v.qty}`, 5, 1);
      ctx.restore();
    }
  }

  function hitTestVisitor(sx, sy) {
    const w = screenToWorld(sx, sy);
    for (const v of VISITORS) {
      if (v.state !== 'waiting') continue;
      const p = gridToWorld(v.gx, v.gy);
      if (Math.hypot(w.x - p.x, w.y - (p.y - 24)) < 36) return v;
    }
    return null;
  }

  function openVisitorModal(v) {
    activeModal = 'visitor'; document.querySelector('.modal-head').classList.remove('awning');
    modalTitle.textContent = `👋 Khách Tham Quan: ${v.name}`;
    const it = ITEMS[v.itemId], have = state.inv[v.itemId] || 0, ok = have >= v.qty;
    modalBody.innerHTML = `
      <div class="item-card">
        <div class="item-card-top"><span>${it.icon} Cần mua: ${it.name} ×${v.qty}</span><span class="status-pill ${ok ? 'completed' : 'missing'}">Có: ${have}/${v.qty}</span></div>
        <div class="item-sub">"Nông sản nhà bạn tươi ngon quá! Bán cho mình <strong>${v.qty} ${it.name}</strong> nhé, mình gửi <strong>🪙 ${v.coins} Xu</strong> và <strong>⭐ ${v.xp} XP</strong>!"</div>
        <div style="display:flex;gap:8px;margin-top:6px">
          <button class="btn-primary" id="vis-accept" type="button" style="flex:1" ${ok ? '' : 'disabled'}>✅ Đồng ý bán (+${v.coins}🪙)</button>
          <button class="btn-ghost" id="vis-decline" type="button">❌ Từ chối</button>
        </div>
      </div>`;
    modalBackdrop.classList.add('open');
    document.getElementById('vis-accept').addEventListener('click', () => {
      if (!consumeItem(v.itemId, v.qty)) { showSmartHelp('missing_item', { itemId: v.itemId }); return; }
      addCoins(v.coins); addXP(v.xp); recordStat('visitorsServed', 1);
      v.state = 'leaving'; v.tx = 4.85; v.ty = 16.8;
      SFX.coin(); showToast(`👋 Đã bán cho ${v.name}! +${v.coins} Xu · +${v.xp} XP`, 'good');
      closeModal(); updateHUD(); saveState();
    });
    document.getElementById('vis-decline').addEventListener('click', () => {
      v.state = 'leaving'; v.tx = 4.85; v.ty = 16.8;
      showToast(`👋 ${v.name} chào tạm biệt và hẹn gặp lại!`, '');
      closeModal();
    });
  }

  // 30. ADVANCED PET CARE MODAL (Click Dog or Cat on map to rename, feed, pet, play, follow)
  function hitTestPet(sx, sy) {
    const w = screenToWorld(sx, sy);
    for (const a of ACTORS) {
      if (!a.isPet) continue;
      const p = gridToWorld(a.gx, a.gy);
      if (Math.hypot(w.x - p.x, w.y - (p.y - 10)) < 28) return a;
    }
    return null;
  }

  function openPetModal(petKey) {
    activeModal = 'pet'; document.querySelector('.modal-head').classList.remove('awning');
    const isDog = petKey === 'dog', pet = state.pets[petKey], now = Date.now();
    modalTitle.textContent = `${isDog ? '🐶' : '🐱'} Chăm Sóc Thú Cưng: ${pet.name}`;
    const playReady = now - (pet.playAt || 0) >= 30000;
    const feedReady = now - (pet.fedAt || 0) >= 25000;
    modalBody.innerHTML = `
      <div class="item-card">
        <div class="item-card-top"><span>${isDog ? '🐶 Chú Chó' : '🐱 Chú Mèo'}: <strong>${esc(pet.name)}</strong></span><span>❤️ Hạnh phúc: ${pet.happiness}/100</span></div>
        <div class="item-sub">Khu nghỉ ngơi: Gần Nhà Chính & Máng thức ăn · Trạng thái: Khỏe mạnh (không bao giờ mất khi nghỉ game).</div>
        <div class="filter-row" style="margin-top:4px">
          <input class="search-input" id="pet-name-inp" maxlength="18" value="${esc(pet.name)}" placeholder="Đặt tên thú cưng...">
          <button class="btn-ghost" id="pet-rename-btn" type="button">✏️ Đổi tên</button>
        </div>
        <div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:6px">
          <button class="btn-primary" id="pet-feed-btn" type="button" ${feedReady ? '' : 'disabled'}>🥣 Cho ăn ${feedReady ? '' : '(No rồi)'}</button>
          <button class="btn-amber" id="pet-pet-btn" type="button">🤚 Vuốt ve</button>
          <button class="btn-primary" id="pet-play-btn" type="button" ${playReady ? '' : 'disabled'}>🎾 Chơi đùa ${playReady ? '(+Thưởng)' : '(Nghỉ mệt)'}</button>
          <button class="btn-ghost" id="pet-follow-btn" type="button">${pet.follow ? '🚶 Đang đi theo nông dân' : '🏡 Tự do dạo chơi'}</button>
        </div>
      </div>`;
    modalBackdrop.classList.add('open');
    const actor = ACTORS.find(x => x.id === petKey);
    const ap = actor ? gridToWorld(actor.gx, actor.gy) : { x: cam.x, y: cam.y };
    document.getElementById('pet-rename-btn').addEventListener('click', () => {
      const clean = (document.getElementById('pet-name-inp').value || '').replace(/[<>]/g, '').trim().slice(0, 18);
      if (!clean) { showToast('Tên thú cưng không được để trống!', 'warn'); return; }
      pet.name = clean; SFX.plant(); showToast(`Đã đổi tên thành ${clean}!`, 'good'); saveState(); openPetModal(petKey);
    });
    document.getElementById('pet-feed-btn').addEventListener('click', () => {
      pet.fedAt = Date.now(); pet.happiness = Math.min(100, (pet.happiness || 80) + 12);
      addXP(5); SFX.animal(); emit('heart', ap.x, ap.y - 24, { vy: -24, life: 1.0, size: 5, color: '#fb7185' });
      showToast(`🥣 ${pet.name} ăn ngon miệng! +5 XP`, 'good'); updateHUD(); saveState(); openPetModal(petKey);
    });
    document.getElementById('pet-pet-btn').addEventListener('click', () => {
      pet.petAt = Date.now(); pet.happiness = Math.min(100, (pet.happiness || 80) + 6);
      SFX.animal(); emit('heart', ap.x, ap.y - 24, { vy: -26, life: 1.1, size: 5, color: '#fb7185' });
      showToast(`❤️ ${pet.name} rất thích được vuốt ve!`, 'good'); saveState(); openPetModal(petKey);
    });
    document.getElementById('pet-play-btn').addEventListener('click', () => {
      pet.playAt = Date.now(); pet.happiness = Math.min(100, (pet.happiness || 80) + 10);
      addCoins(25); addXP(8); SFX.coin();
      if (actor) { actor.zoom = true; actor.mode = 'walk'; }
      showToast(`🎾 Chơi đùa cùng ${pet.name}! Nhặt được +25 Xu & +8 XP`, 'good'); updateHUD(); saveState(); openPetModal(petKey);
    });
    document.getElementById('pet-follow-btn').addEventListener('click', () => {
      pet.follow = !pet.follow; saveState(); openPetModal(petKey);
    });
  }

  // 31. RANDOM SURPRISE PICKUPS ON VALID WALKABLE TILES (Max 2 on map, balanced cooldown)
  const SURPRISES = [];
  let surpriseTimer = 18;
  const SURPRISE_TYPES = [
    { kind: 'gift',  icon: '🎁', label: 'Hộp Quà Bất Ngờ',  reward: () => { addCoins(80); addXP(10); return '+80 Xu & +10 XP'; } },
    { kind: 'chest', icon: '🧰', label: 'Rương Vật Liệu',   reward: () => { const m = ['wood','stone','brick','nail','screw','cement'][Math.floor(Math.random()*6)]; addItem(m, 2); return `+2 ${ITEMS[m].name}`; } },
    { kind: 'seeds', icon: '🌱', label: 'Túi Hạt Giống',    reward: () => { const c = ['wheat','corn','carrot','tomato','strawberry'][Math.floor(Math.random()*5)]; addItem(c, 3); return `+3 hạt ${ITEMS[c].name}`; } },
    { kind: 'coins', icon: '🪙', label: 'Túi Tiền Xu',      reward: () => { addCoins(60); return '+60 Xu'; } }
  ];

  function updateSurprises(dt) {
    surpriseTimer -= dt;
    if (surpriseTimer <= 0 && SURPRISES.length < 2) {
      surpriseTimer = 38 + Math.random() * 25;
      for (let k = 0; k < 14; k++) {
        const gx = 4.6 + Math.random() * 10.5, gy = 7.7 + Math.random() * 8.0;
        if (!isBlockedForActor(gx, gy, 0.35)) {
          const t = SURPRISE_TYPES[Math.floor(Math.random() * SURPRISE_TYPES.length)];
          SURPRISES.push({ uid: 'sur_' + Date.now(), gx, gy, ...t, born: performance.now() });
          break;
        }
      }
    }
  }

  function drawSurprises(nowMs) {
    SURPRISES.forEach(s => {
      const p = gridToWorld(s.gx, s.gy);
      if (!isWorldVisible(p.x, p.y, 70)) return;
      const bob = Math.sin(nowMs * 0.005 + s.gx) * 3;
      ctx.save(); ctx.translate(p.x, p.y - 6 + bob);
      ctx.fillStyle = 'rgba(253, 224, 71, 0.34)'; ctx.beginPath(); ctx.arc(0, 0, 17, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#fffbeb'; ctx.strokeStyle = '#d97706'; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.arc(0, 0, 13, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.font = '15px sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(s.icon, 0, 1);
      ctx.restore();
    });
  }

  function hitTestSurprise(sx, sy) {
    const w = screenToWorld(sx, sy);
    for (let i = SURPRISES.length - 1; i >= 0; i--) {
      const s = SURPRISES[i], p = gridToWorld(s.gx, s.gy);
      if (Math.hypot(w.x - p.x, w.y - (p.y - 6)) < 24) {
        SURPRISES.splice(i, 1);
        const msg = s.reward();
        SFX.levelup(); burst(p.x, p.y - 8, '#fde047', 12);
        spawnFloater(p.x, p.y - 18, `${s.icon} ${msg}`, '#fde047');
        showToast(`${s.icon} ${s.label}: ${msg}!`, 'good');
        updateHUD(); saveState();
        return true;
      }
    }
    return false;
  }

  // 37 & 38. WILD OBSTACLES ON EXPANSION ZONES + CONTEXTUAL CLEARING TOOLS (Axe, Saw, Hammer, Shovel)
  const CLEAR_TOOL_META = {
    axe:    { icon: '🪓', name: 'Rìu',  verb: 'Chặt cây dại' },
    saw:    { icon: '🪚', name: 'Cưa',  verb: 'Cưa gốc cây' },
    hammer: { icon: '🔨', name: 'Búa',  verb: 'Đập tảng đá' },
    shovel: { icon: '🪏', name: 'Xẻng', verb: 'Dọn bụi cỏ' }
  };

  function drawObstacles(nowMs) {
    (state.obstacles || []).forEach(o => {
      const p = gridToWorld(o.gx, o.gy);
      if (!isWorldVisible(p.x, p.y, 90)) return;
      const unlocked = (state.landTier || 0) >= o.tier;
      ctx.save(); ctx.translate(p.x, p.y);
      ctx.globalAlpha = unlocked ? 1 : 0.72;
      if (o.kind === 'wild_tree') {
        drawSprite('tree', 0, 4, 64, 0.88, 1, 1, Math.sin(nowMs * 0.002 + o.gx) * 0.02);
      } else if (o.kind === 'rock') {
        ctx.fillStyle = '#64748b'; ctx.strokeStyle = '#334155'; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.ellipse(0, -4, 18, 12, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        ctx.fillStyle = '#94a3b8'; ctx.beginPath(); ctx.ellipse(-4, -8, 9, 5, -0.3, 0, Math.PI * 2); ctx.fill();
      } else if (o.kind === 'stump') {
        ctx.fillStyle = '#78350f'; ctx.strokeStyle = '#451a03'; ctx.lineWidth = 2;
        roundRect(ctx, -12, -12, 24, 14, 5); ctx.fill(); ctx.stroke();
        ctx.fillStyle = '#d97706'; ctx.beginPath(); ctx.ellipse(0, -11, 12, 5, 0, 0, Math.PI * 2); ctx.fill();
      } else {
        ctx.fillStyle = '#15803d'; ctx.beginPath(); ctx.arc(-6, -5, 10, 0, Math.PI * 2); ctx.arc(6, -4, 9, 0, Math.PI * 2); ctx.arc(0, -10, 10, 0, Math.PI * 2); ctx.fill();
      }
      if (unlocked) {
        const tm = CLEAR_TOOL_META[o.tool] || CLEAR_TOOL_META.axe;
        ctx.fillStyle = 'rgba(255,250,238,0.92)'; ctx.strokeStyle = '#d97706'; ctx.lineWidth = 1.6;
        ctx.beginPath(); ctx.arc(0, -28, 11, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        ctx.font = '12px sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(tm.icon, 0, -27);
      }
      ctx.restore();
    });
  }

  function hitTestObstacle(sx, sy) {
    const w = screenToWorld(sx, sy);
    for (let i = (state.obstacles || []).length - 1; i >= 0; i--) {
      const o = state.obstacles[i];
      if ((state.landTier || 0) < o.tier) continue;
      const p = gridToWorld(o.gx, o.gy);
      if (Math.hypot(w.x - p.x, w.y - (p.y - 10)) < 28) {
        const tm = CLEAR_TOOL_META[o.tool] || CLEAR_TOOL_META.axe;
        openConfirmModal(`${tm.icon} ${tm.verb}?`, `Dùng ${tm.name} dọn sạch chướng ngại vật để mở rộng chỗ xây dựng và thu +${o.qty} ${ITEMS[o.reward].name}?`, () => {
          const idx = state.obstacles.findIndex(x => x.uid === o.uid);
          if (idx < 0) return;
          if (!addItem(o.reward, o.qty)) return;
          state.obstacles.splice(idx, 1);
          addXP(8); SFX.harvest(); burst(p.x, p.y - 8, '#86efac', 10);
          spawnItemGain(p.x, p.y - 14, o.reward, o.qty, '#fef08a');
          showToast(`${tm.icon} Đã dọn sạch! +${o.qty} ${ITEMS[o.reward].name}`, 'good');
          updateHUD(); saveState();
        });
        return true;
      }
    }
    return false;
  }

  // 35. VISUAL BUILDING UPGRADES (Lv 1..3 with roof star crests & gold accents!)
  function getBuildingLevel(bId) { return (state.buildingLevels && state.buildingLevels[bId]) || 1; }
  function drawBuildingTierCrest(b, p) {
    const lv = getBuildingLevel(b.id);
    if (lv <= 1) return;
    ctx.save(); ctx.translate(p.x, p.y - (b.isPen ? 34 : 50));
    const stars = '★'.repeat(lv);
    ctx.fillStyle = 'rgba(90, 56, 30, 0.85)'; ctx.strokeStyle = '#fde047'; ctx.lineWidth = 1.6;
    roundRect(ctx, -20, -8, 40, 16, 8); ctx.fill(); ctx.stroke();
    ctx.font = '800 10px Inter, sans-serif'; ctx.fillStyle = '#fde047'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText(stars, 0, 0.5);
    ctx.restore();
  }
  function upgradeBuilding(bId) {
    const cur = getBuildingLevel(bId);
    if (cur >= 3) { showToast('Công trình đã đạt cấp tối đa (★★★)!', ''); return; }
    const costCoins = cur * 220;
    const reqMats = cur === 1 ? { wood: 2, stone: 2, nail: 1 } : { brick: 2, cement: 2, toolbox: 1 };
    if (state.coins < costCoins) { showSmartHelp('need_coins', { need: costCoins - state.coins }); return; }
    for (const [k, v] of Object.entries(reqMats)) {
      if ((state.inv[k] || 0) < v) { showSmartHelp('missing_item', { itemId: k }); return; }
    }
    state.coins -= costCoins;
    Object.entries(reqMats).forEach(([k, v]) => consumeItem(k, v));
    state.buildingLevels[bId] = cur + 1;
    // Apply tangible upgrade perks
    if (bId === 'silo') state.siloCap += 60;
    else if (bId === 'barn') state.barnCap += 60;
    else if (state.machines[bId] && state.machines[bId].slots < 6) state.machines[bId].slots += 1;
    addXP(25); SFX.levelup(); confetti(cam.x, cam.y - 20);
    showToast(`⭐ Nâng cấp công trình lên Cấp ${cur + 1} thành công!`, 'levelup');
    updateHUD(); saveState();
  }

  // 32. 7-DAY FORGIVING DAILY CHECK-IN MODAL
  function todayKey() { const d = new Date(); return `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`; }
  function canClaimDaily() { return !state.daily || state.daily.lastClaimDate !== todayKey(); }
  function openDailyModal() {
    activeModal = 'daily'; document.querySelector('.modal-head').classList.remove('awning');
    modalTitle.textContent = '📅 Điểm Danh 7 Ngày Nhận Quà';
    const curDay = (state.daily && state.daily.dayIndex) || 0;
    const claimable = canClaimDaily();
    modalBody.innerHTML = `
      <div class="market-bar"><span class="item-sub">Đăng nhập mỗi ngày nhận quà theo chu kỳ 7 ngày. Bỏ lỡ 1 ngày không bị mất tiến độ!</span></div>
      <div class="grid-cards">${GAME_CONFIG.dailyRewards.map((r, idx) => {
        const claimed = idx < curDay;
        const isToday = idx === curDay && claimable;
        return `<div class="item-card" style="border-color:${isToday ? '#16a34a' : '#e7d3b7'};background:${isToday ? '#f0fdf4' : claimed ? '#f8fafc' : '#fff'};opacity:${claimed ? 0.65 : 1}">
          <div class="item-card-top"><span>${r.icon} ${r.title}</span><span>${claimed ? '✅' : isToday ? '🎁 Hôm nay' : ''}</span></div>
          <div class="item-sub">${r.desc}</div>
          ${isToday ? `<button class="btn-primary" id="btn-claim-daily" type="button">Nhận quà ngay</button>` : ''}
        </div>`;
      }).join('')}</div>`;
    modalBackdrop.classList.add('open');
    const cb = document.getElementById('btn-claim-daily');
    if (cb) cb.addEventListener('click', () => {
      if (!canClaimDaily()) return;
      const r = GAME_CONFIG.dailyRewards[curDay % 7];
      if (r.reward.coins) addCoins(r.reward.coins);
      if (r.reward.diamonds) state.diamonds = (state.diamonds || 0) + r.reward.diamonds;
      if (r.reward.items) Object.entries(r.reward.items).forEach(([k, v]) => addItem(k, v));
      if (r.reward.decor) state.decorBag[r.reward.decor] = (state.decorBag[r.reward.decor] || 0) + 1;
      state.daily.lastClaimDate = todayKey();
      state.daily.dayIndex = (curDay + 1) % 7;
      SFX.levelup(); confetti(cam.x, cam.y - 20);
      showToast(`📅 Điểm danh ${r.title} thành công: ${r.desc}!`, 'levelup');
      updateHUD(); saveState(); openDailyModal();
    });
  }

  // 39, 40, 43. PROFILE + FARM ENCYCLOPEDIA + REAL PERSONAL STATS + EVENTS HUB MODAL
  let hubTab = 'profile';
  function computeFarmValue() {
    let val = (state.coins || 0) + (state.level || 1) * 500 + (state.plots.length * 60) + ((state.landTier || 0) * 1000);
    Object.values(state.penAnimals || {}).forEach(pa => { val += (pa.animals ? pa.animals.length : 0) * 140; });
    val += (state.decorations || []).length * 110;
    Object.values(state.buildingLevels || {}).forEach(lv => { val += (lv - 1) * 350; });
    return Math.round(val);
  }
  function getPlayerTitle() {
    if (state.level >= 8) return '👑 Đại Điền Chủ';
    if (state.level >= 5) return '🌟 Chủ Trang Trại Giàu Có';
    if (state.level >= 3) return '🌾 Nông Dân Lành Nghề';
    return '🌱 Nông Dân Tập Sự';
  }

  function openProfileHubModal(initialTab) {
    if (initialTab) hubTab = initialTab;
    activeModal = 'hub'; document.querySelector('.modal-head').classList.remove('awning');
    modalTitle.textContent = '📖 Hồ Sơ, Sổ Tay, Sự Kiện & Thống Kê';
    renderProfileHubModal(); modalBackdrop.classList.add('open');
  }
  function renderProfileHubModal() {
    const tabs = [['profile','👤 Hồ sơ'],['events','🎪 Sự kiện'],['book','📖 Sổ tay'],['stats','📊 Thống kê'],['upgrades','⭐ Nâng cấp']];
    let html = `<div class="tabs">${tabs.map(([id, lbl]) => `<button class="tab-btn ${hubTab === id ? 'active' : ''}" data-ht="${id}" type="button">${lbl}</button>`).join('')}</div>`;

    if (hubTab === 'profile') {
      const pr = state.profile, avs = ['🧑‍🌾','👩‍🌾','🤠','👨‍🌾','👧','🦊'];
      const startStr = new Date(pr.startedAt || Date.now()).toLocaleDateString('vi-VN');
      html += `<div class="item-card">
        <div class="item-card-top"><span style="font-size:16px">${pr.avatar} ${esc(pr.farmName)}</span><span class="status-pill completed">${getPlayerTitle()}</span></div>
        <div class="item-sub">ID Người chơi: <strong>${esc(pr.playerId)}</strong> · Cấp độ: <strong>${state.level}</strong> · Ngày bắt đầu: <strong>${startStr}</strong> · Phiên bản: <strong>${GAME_CONFIG.gameVersion}</strong></div>
        <div class="filter-row" style="margin-top:6px">
          <input class="search-input" id="prof-name" maxlength="24" value="${esc(pr.farmName)}" placeholder="Tên nông trại...">
          <button class="btn-primary" id="prof-save" type="button">Lưu tên</button>
        </div>
        <div class="filter-row" style="margin-top:4px"><span class="item-sub">Ảnh đại diện:</span>${avs.map(a => `<button type="button" class="chip-btn ${pr.avatar === a ? 'active' : ''} prof-av" data-av="${a}">${a}</button>`).join('')}</div>
      </div>
      <div class="market-bar">
        <button class="btn-amber" id="hub-open-daily" type="button">📅 Điểm danh 7 ngày ${canClaimDaily() ? '🔴' : ''}</button>
        <button class="btn-ghost" id="hub-open-feedback" type="button">💬 Gửi phản hồi Beta</button>
      </div>`;
    } else if (hubTab === 'events') {
      const es = state.eventState, ev = GAME_CONFIG.events[es.activeIdx % GAME_CONFIG.events.length];
      html += `<div class="item-card">
        <div class="item-card-top"><span>${ev.icon} ${ev.name}</span><span class="status-pill delivering">Điểm sự kiện: ${es.points || 0}</span></div>
        <div class="item-sub">${ev.desc}</div>
        <div style="display:flex;flex-direction:column;gap:6px;margin-top:6px">${ev.milestones.map((ms, mi) => {
          const key = `${ev.id}_${mi}`, claimed = !!(es.claimedMilestones && es.claimedMilestones[key]), reached = (es.points || 0) >= ms.pts;
          const rewTxt = ms.decor ? `🪙 ${ms.coins} + Trang trí đặc biệt` : `🪙 ${ms.coins} + ${ms.qty} ${ITEMS[ms.item].name}`;
          return `<div class="quest-row"><div><strong>Mốc ${ms.pts} điểm</strong><div class="item-sub">Quà: ${rewTxt}</div></div>
            <button class="btn-primary ev-claim-btn" type="button" data-mi="${mi}" ${(!reached || claimed) ? 'disabled' : ''}>${claimed ? '✓ Đã nhận' : reached ? '🎁 Nhận quà' : `${es.points || 0}/${ms.pts}`}</button></div>`;
        }).join('')}</div>
        <button class="btn-ghost" id="ev-next-btn" type="button" style="margin-top:6px">🔄 Chuyển sự kiện luân phiên kế tiếp</button>
      </div>`;
    } else if (hubTab === 'book') {
      const allItems = Object.values(ITEMS);
      const discCount = allItems.filter(it => (state.discovered && state.discovered[it.id]) || (state.inv[it.id] || 0) > 0).length;
      html += `<div class="market-bar"><strong>📖 Sổ Tay Nông Trại: Đã khám phá ${discCount}/${allItems.length} vật phẩm</strong></div>
        <div class="grid-cards">${allItems.map(it => {
          const unlocked = isItemUnlocked(it.id), seen = (state.discovered && state.discovered[it.id]) || (state.inv[it.id] || 0) > 0;
          return `<div class="item-card" style="opacity:${seen ? 1 : 0.55}">
            <div class="item-card-top"><span>${seen ? it.icon : '🔒'} ${seen ? it.name : 'Chưa khám phá'}</span><span>Lv ${it.unlockLv || 1}</span></div>
            <div class="item-sub">${seen ? `${it.growSec ? `⏱ ${it.growSec}s · ` : ''}Giá trị: 🪙 ${it.basePrice}–${it.maxPrice}` : (unlocked ? 'Hãy trồng/sản xuất để mở khóa sổ tay' : `Mở khóa ở Cấp ${it.unlockLv}`)}</div>
          </div>`;
        }).join('')}</div>`;
    } else if (hubTab === 'stats') {
      const st = state.stats || {};
      const mins = Math.floor((st.playTimeSec || 0) / 60), secs = Math.floor((st.playTimeSec || 0) % 60);
      const totalAnimals = Object.values(state.penAnimals || {}).reduce((acc, pa) => acc + (pa.animals ? pa.animals.length : 0), 0);
      const doneAch = Object.keys(state.completedTutorials || {}).length + Object.keys(state.claimedQuests || {}).length;
      const rows = [
        ['⏱️ Thời gian chơi', `${mins} phút ${secs} giây`],
        ['🌱 Tổng cây đã trồng', st.planted || 0],
        ['🧺 Tổng nông sản thu hoạch', st.harvested || 0],
        ['🏭 Tổng sản phẩm chế biến', st.machinePicked || 0],
        ['🐄 Tổng vật nuôi sở hữu', `${totalAnimals} con`],
        ['🚚 Tổng đơn hàng đã giao', st.orders || 0],
        ['🪙 Tổng Xu đã kiếm được', st.totalCoinsEarned || 0],
        ['🗺️ Diện tích đất đã mở', `${Math.round(landMaxX() * LAND_MAX_Y)} ô`],
        ['🏆 Thành tựu đã đạt', doneAch],
        ['💎 Giá trị trang trại', `${computeFarmValue().toLocaleString('vi-VN')} Xu`]
      ];
      html += `<div class="grid-cards">${rows.map(([k, v]) => `<div class="item-card"><div class="item-sub">${k}</div><strong style="font-size:15px;color:var(--wood-dark)">${v}</strong></div>`).join('')}</div>`;
    } else if (hubTab === 'upgrades') {
      const upTargets = BUILDINGS.filter(b => ['house','barn','silo','shop','bakery','feedmill','m_dairy','pen_chicken','pen_cow','aq_fish'].includes(b.id));
      html += `<div class="market-bar"><span class="item-sub">Nâng cấp công trình bằng 8 loại vật liệu xây dựng để tăng sức chứa, ô sản xuất và nâng cấp diện mạo sao vàng!</span></div>
        <div class="grid-cards">${upTargets.map(b => {
          const lv = getBuildingLevel(b.id), max = lv >= 3;
          const costCoins = lv * 220;
          const req = lv === 1 ? '🌲2 🪨2 📌1' : '🧱2 🪣2 🧰1';
          return `<div class="item-card">
            <div class="item-card-top"><span>${b.name}</span><span>${'★'.repeat(lv)}</span></div>
            <div class="item-sub">${max ? 'Đã đạt cấp tối đa' : `Lên Cấp ${lv + 1}: 🪙 ${costCoins} · ${req}`}</div>
            <button class="btn-amber up-bld-btn" type="button" data-bid="${b.id}" ${max ? 'disabled' : ''}>${max ? '✅ Tối đa' : '⬆️ Nâng cấp'}</button>
          </div>`;
        }).join('')}</div>`;
    }

    modalBody.innerHTML = html;
    modalBody.querySelectorAll('[data-ht]').forEach(b => b.addEventListener('click', () => { hubTab = b.dataset.ht; renderProfileHubModal(); }));
    const ps = document.getElementById('prof-save');
    if (ps) ps.addEventListener('click', () => {
      const clean = (document.getElementById('prof-name').value || '').replace(/[<>]/g, '').trim().slice(0, 24);
      if (!clean) { showToast('Tên nông trại không hợp lệ!', 'warn'); return; }
      state.profile.farmName = clean; SFX.plant(); showToast(`Đã đổi tên nông trại thành "${clean}"!`, 'good'); saveState(); renderProfileHubModal();
    });
    modalBody.querySelectorAll('.prof-av').forEach(b => b.addEventListener('click', () => { state.profile.avatar = b.dataset.av; saveState(); renderProfileHubModal(); }));
    const hd = document.getElementById('hub-open-daily'); if (hd) hd.addEventListener('click', openDailyModal);
    const hf = document.getElementById('hub-open-feedback'); if (hf) hf.addEventListener('click', openFeedbackModal);
    modalBody.querySelectorAll('.ev-claim-btn').forEach(b => b.addEventListener('click', () => {
      const es = state.eventState, ev = GAME_CONFIG.events[es.activeIdx % GAME_CONFIG.events.length], mi = Number(b.dataset.mi), ms = ev.milestones[mi];
      const key = `${ev.id}_${mi}`;
      if (!ms || (es.points || 0) < ms.pts || (es.claimedMilestones && es.claimedMilestones[key])) return;
      es.claimedMilestones[key] = true;
      addCoins(ms.coins);
      if (ms.item) addItem(ms.item, ms.qty);
      if (ms.decor) state.decorBag[ms.decor] = (state.decorBag[ms.decor] || 0) + 1;
      SFX.levelup(); showToast(`🎪 Đã nhận thưởng mốc ${ms.pts} điểm!`, 'levelup'); updateHUD(); saveState(); renderProfileHubModal();
    }));
    const en = document.getElementById('ev-next-btn');
    if (en) en.addEventListener('click', () => {
      state.eventState.activeIdx = (state.eventState.activeIdx + 1) % GAME_CONFIG.events.length;
      state.eventState.points = 0; state.eventState.startedAt = Date.now(); saveState(); renderProfileHubModal();
    });
    modalBody.querySelectorAll('.up-bld-btn').forEach(b => b.addEventListener('click', () => { upgradeBuilding(b.dataset.bid); renderProfileHubModal(); }));
  }

  // 45. SMART CONTEXTUAL HELPER
  function showSmartHelp(kind, data) {
    if (kind === 'missing_item' && data && ITEMS[data.itemId]) {
      const it = ITEMS[data.itemId];
      const isMat = ['wood','stone','brick','nail','screw','plank','cement','toolbox','bolt'].includes(it.id);
      const guide = it.cat ? `Trồng ${it.name} trên ruộng hoặc mua hạt ở 🛒 Cửa hàng!`
        : isMat ? `Thu được từ thu hoạch, dọn đất, rương bất ngờ hoặc mua ngay tại 🛒 Cửa hàng → Vật liệu!`
        : `Sản xuất ${it.name} tại nhà máy tương ứng hoặc mua ở Chợ Bạn Bè!`;
      highlightUI(isMat ? 'btn-open-store' : null, it.icon, `Thiếu ${it.name}: ${guide}`);
    } else if (kind === 'need_coins') {
      highlightUI('btn-open-truck', '🪙', `Còn thiếu ${data.need} Xu — hãy giao Đơn hàng Xe Tải hoặc bán nông sản tại Quầy Chợ!`);
    }
  }

  // 50. BETA FEEDBACK MODAL
  function openFeedbackModal() {
    activeModal = 'feedback'; document.querySelector('.modal-head').classList.remove('awning');
    modalTitle.textContent = `💬 Gửi Phản Hồi Bản Beta (${GAME_CONFIG.gameVersion})`;
    modalBody.innerHTML = `
      <div class="item-sub">Mô tả lỗi hoặc góp ý trải nghiệm — báo cáo sẽ được lưu gọn kèm thông tin cấp độ & phiên bản để nhà phát triển kiểm tra.</div>
      <textarea class="acc-field" id="fb-text" rows="4" placeholder="Nhập góp ý hoặc lỗi bạn gặp phải..."></textarea>
      <button class="btn-primary" id="fb-send" type="button">📨 Lưu phản hồi</button>`;
    modalBackdrop.classList.add('open');
    document.getElementById('fb-send').addEventListener('click', () => {
      const txt = (document.getElementById('fb-text').value || '').trim();
      if (!txt) { showToast('Hãy nhập nội dung phản hồi trước khi gửi!', 'warn'); return; }
      try {
        const list = JSON.parse(localStorage.getItem('nong_trai_beta_feedback') || '[]');
        list.push({ at: new Date().toISOString(), ver: GAME_CONFIG.gameVersion, lvl: state.level, text: txt });
        localStorage.setItem('nong_trai_beta_feedback', JSON.stringify(list));
      } catch (e) {}
      SFX.coin(); showToast('💬 Cảm ơn bạn đã gửi phản hồi bản Beta!', 'good'); closeModal();
    });
  }

  // ==================== PHASE 4 / GIAI ĐOẠN 3 MODULE (ITEMS 51–75, v6.0-beta) ====================

  // 72. UNIFIED NOTIFICATION CENTER (Categorized, toggleable, zero spam popups)
  function pushNotif(cat, icon, text, level = 'info') {
    if (state.notifPrefs && state.notifPrefs[cat] === false) return;
    if (!state.notifLog) state.notifLog = [];
    state.notifLog.unshift({ id: Date.now() + Math.random(), cat, icon, text, level, at: Date.now(), read: false });
    if (state.notifLog.length > 30) state.notifLog.length = 30;
    const bell = document.getElementById('btn-notif');
    if (bell) {
      const unread = state.notifLog.filter(n => !n.read).length;
      bell.textContent = unread > 0 ? `🔔 ${unread}` : '🔔';
    }
  }

  function openNotifModal() {
    activeModal = 'notif'; document.querySelector('.modal-head').classList.remove('awning');
    modalTitle.textContent = '🔔 Trung Tâm Thông Báo Nông Trại';
    (state.notifLog || []).forEach(n => { n.read = true; });
    const bell = document.getElementById('btn-notif'); if (bell) bell.textContent = '🔔';
    const cats = [['crops','🌾 Cây trồng'],['livestock','🐄 Vật nuôi'],['machines','🏭 Nhà máy'],['orders','🚚 Đơn hàng'],['quests','📋 Nhiệm vụ'],['contracts','📜 Hợp đồng']];
    modalBody.innerHTML = `
      <div class="market-bar"><span style="font-weight:800;font-size:12px">Bật / Tắt từng nhóm thông báo:</span>
        <div class="filter-row">${cats.map(([k, lbl]) => `<button type="button" class="chip-btn ${state.notifPrefs[k] !== false ? 'active' : ''} np-btn" data-nk="${k}">${lbl}</button>`).join('')}</div>
      </div>
      <div style="display:flex;flex-direction:column;gap:6px;max-height:300px;overflow-y:auto">
        ${(state.notifLog || []).map(n => `<div class="quest-row" style="padding:7px 10px"><span>${n.icon} <strong>${esc(n.text)}</strong></span><span class="item-sub">${new Date(n.at).toLocaleTimeString('vi-VN')}</span></div>`).join('') || '<p class="item-sub">Chưa có thông báo nào.</p>'}
      </div>`;
    modalBackdrop.classList.add('open');
    modalBody.querySelectorAll('.np-btn').forEach(b => b.addEventListener('click', () => {
      const k = b.dataset.nk; state.notifPrefs[k] = state.notifPrefs[k] === false; saveState(); openNotifModal();
    }));
  }

  // 57. MASTERY & 68. REPUTATION HELPERS
  function addMastery(domain, pts = 1) {
    if (!state.mastery) state.mastery = { farming: 0, livestock: 0, aqua: 0, crafting: 0, trading: 0, decor: 0 };
    state.mastery[domain] = (state.mastery[domain] || 0) + pts;
  }
  function masteryLevel(domain) { return Math.min(10, Math.floor(Math.sqrt(((state.mastery && state.mastery[domain]) || 0) / 5)) + 1); }
  function addReputation(pts) { if (pts > 0) state.reputation = (state.reputation || 0) + pts; }
  function getResearchLv(id) { return (state.research && state.research.levels && state.research.levels[id]) || 0; }

  // 64. BOUNDED MARKET DEMAND TRENDS (No infinite buy/sell exploit!)
  const MARKET_DEMAND = {
    trends: [
      { id: 'bread', name: 'Bánh mì', icon: '🍞', mult: 1.18, dir: 'up' },
      { id: 'apple', name: 'Trái cây (Táo/Cam)', icon: '🍎', mult: 1.15, dir: 'up' },
      { id: 'milk',  name: 'Sữa bò', icon: '🥛', mult: 0.94, dir: 'down' },
      { id: 'carp',  name: 'Thủy sản', icon: '🐟', mult: 1.16, dir: 'up' }
    ],
    timer: 180,
    update(dt) {
      this.timer -= dt;
      if (this.timer <= 0) {
        this.timer = 180;
        const pool = ['bread','apple','milk','egg','carp','cheese','juice','fabric','honey'];
        this.trends = [0, 1, 2].map(i => {
          const id = pool[(Math.floor(Date.now() / 60000) + i * 3) % pool.length];
          const up = i < 2;
          return { id, name: ITEMS[id].name, icon: ITEMS[id].icon, mult: up ? 1.16 : 0.92, dir: up ? 'up' : 'down' };
        });
      }
    },
    getMultiplier(itemId) {
      const f = this.trends.find(t => t.id === itemId);
      return f ? f.mult : 1.0;
    }
  };

  // 60 & 61. INTERNAL AGRICULTURAL TRANSPORT CARTS (Purely visual, never double-adds items or blocks player!)
  const INTERNAL_CARTS = [];
  function spawnInternalCart(fromGx, fromGy, toGx, toGy, kind = 'cart') {
    if (INTERNAL_CARTS.length >= 3) return;
    if (state.settings && state.settings.envFx === false) return;
    INTERNAL_CARTS.push({ gx: fromGx, gy: fromGy, tx: toGx, ty: toGy, kind, wheel: 0, spd: 2.0 });
  }
  function updateInternalCarts(dt) {
    for (let i = INTERNAL_CARTS.length - 1; i >= 0; i--) {
      const c = INTERNAL_CARTS[i], dx = c.tx - c.gx, dy = c.ty - c.gy, d = Math.hypot(dx, dy);
      if (d < 0.2) { INTERNAL_CARTS.splice(i, 1); continue; }
      const step = Math.min(d, c.spd * dt);
      c.gx += (dx / d) * step; c.gy += (dy / d) * step; c.wheel += step * 8;
      c.flip = (dx - dy) >= 0 ? 1 : -1;
    }
  }
  function drawInternalCart(c) {
    const p = gridToWorld(c.gx, c.gy);
    if (!isWorldVisible(p.x, p.y, 70)) return;
    ctx.save(); ctx.translate(p.x, p.y + 4); ctx.scale(c.flip || 1, 1);
    ctx.fillStyle = 'rgba(26,48,12,0.22)'; ctx.beginPath(); ctx.ellipse(0, 2, 16, 6, 0, 0, Math.PI * 2); ctx.fill();
    // Wooden handcart / mini tractor body
    ctx.fillStyle = c.kind === 'tractor' ? '#dc2626' : '#b45309'; ctx.strokeStyle = '#451a03'; ctx.lineWidth = 1.5;
    roundRect(ctx, -13, -12, 24, 10, 3); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#fde047'; ctx.beginPath(); ctx.arc(-3, -12, 4, Math.PI, 0); ctx.arc(4, -12, 3.5, Math.PI, 0); ctx.fill();
    // Rotating wheel
    ctx.save(); ctx.translate(0, -1); ctx.fillStyle = '#1f2937'; ctx.beginPath(); ctx.arc(0, 0, 4.2, 0, Math.PI * 2); ctx.fill();
    ctx.rotate(c.wheel); ctx.strokeStyle = '#e2e8f0'; ctx.lineWidth = 1.1; ctx.beginPath(); ctx.moveTo(-3, 0); ctx.lineTo(3, 0); ctx.stroke();
    ctx.restore(); ctx.restore();
  }

  // 51. PERENNIAL ORCHARDS (Sapling -> Bloom -> Fruiting -> Ripe; harvest repeatedly without replanting!)
  function updateOrchards(dt) {
    (state.orchards || []).forEach(o => {
      const cfg = GAME_CONFIG.orchardTrees.find(t => t.id === o.treeId) || GAME_CONFIG.orchardTrees[0];
      const spd = 1 + getResearchLv('res_crop') * 0.06;
      if (o.stage !== 'ripe') {
        o.growthSec = (o.growthSec || 0) + dt * spd;
        const pct = o.growthSec / cfg.cycleSec;
        if (pct >= 1) { o.stage = 'ripe'; pushNotif('crops', cfg.icon, `${cfg.name} đã chín rộ quả!`); }
        else if (pct >= 0.6) o.stage = 'fruiting';
        else if (pct >= 0.25) o.stage = 'bloom';
        else o.stage = 'sapling';
      }
    });
  }
  function drawOrchardTree(o, nowMs) {
    const p = gridToWorld(o.gx, o.gy);
    if (!isWorldVisible(p.x, p.y, 100)) return;
    const cfg = GAME_CONFIG.orchardTrees.find(t => t.id === o.treeId) || GAME_CONFIG.orchardTrees[0];
    const sc = o.stage === 'sapling' ? 0.62 : 1.0;
    drawSprite('tree', p.x, p.y + 4, 72 * sc, 0.88, 1, 1, Math.sin(nowMs * 0.002 + o.gx) * 0.02);
    if (o.stage === 'bloom') {
      ctx.fillStyle = '#fbcfe8';
      [[-10,-34],[8,-38],[0,-26],[-6,-22],[12,-28]].forEach(([ox, oy]) => { ctx.beginPath(); ctx.arc(p.x + ox, p.y + oy, 3, 0, Math.PI * 2); ctx.fill(); });
    } else if (o.stage === 'fruiting' || o.stage === 'ripe') {
      const fCol = o.fruitId === 'orange' ? '#f97316' : o.fruitId === 'mango' ? '#eab308' : o.fruitId === 'peach' ? '#fb7185' : '#ef4444';
      const r = o.stage === 'ripe' ? 4.4 : 2.6;
      ctx.fillStyle = fCol;
      [[-11,-32],[9,-36],[1,-25],[-6,-21],[11,-24]].forEach(([ox, oy]) => { ctx.beginPath(); ctx.arc(p.x + ox, p.y + oy, r, 0, Math.PI * 2); ctx.fill(); });
      if (o.stage === 'ripe') {
        ctx.save(); ctx.translate(p.x, p.y - 52 + Math.sin(nowMs * 0.005 + o.gx) * 2.5);
        ctx.shadowColor = 'rgba(20,35,25,0.26)'; ctx.shadowBlur = 6; ctx.shadowOffsetY = 2;
        ctx.fillStyle = 'rgba(255,255,255,0.97)'; ctx.strokeStyle = 'rgba(217,189,145,0.85)'; ctx.lineWidth = 1.5;
        roundRect(ctx, -16, -11, 32, 22, 10); ctx.fill(); ctx.shadowBlur = 0; ctx.shadowOffsetY = 0; ctx.stroke();
        ctx.font = '12px sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(cfg.icon, 0, 1);
        ctx.restore();
      }
    }
  }
  function hitTestOrchard(sx, sy) {
    const w = screenToWorld(sx, sy);
    for (const o of (state.orchards || [])) {
      const p = gridToWorld(o.gx, o.gy);
      if (Math.hypot(w.x - p.x, w.y - (p.y - 20)) < 32) {
        const cfg = GAME_CONFIG.orchardTrees.find(t => t.id === o.treeId) || GAME_CONFIG.orchardTrees[0];
        if (o.stage === 'ripe') {
          if (!addItem(o.fruitId, cfg.yieldQty)) return true;
          o.stage = 'bloom'; o.growthSec = cfg.cycleSec * 0.25; o.harvests = (o.harvests || 0) + 1;
          addXP(12); addMastery('farming', 3); recordStat('harvested', 1);
          SFX.harvest(); spawnItemGain(p.x, p.y - 28, o.fruitId, cfg.yieldQty, '#fef08a');
          spawnInternalCart(o.gx, o.gy, 2.2, 4.0, 'cart');
          updateHUD(); saveState();
        } else {
          const left = Math.max(1, Math.ceil(cfg.cycleSec - (o.growthSec || 0)));
          showToast(`${cfg.icon} ${cfg.name} đang ${o.stage === 'bloom' ? 'ra hoa' : o.stage === 'fruiting' ? 'kết quả' : 'lớn'} (còn ${left}s)`, '');
        }
        return true;
      }
    }
    return false;
  }

  // 53. AUTO-IRRIGATION SYSTEM (Waters ONLY plots strictly inside device radius!)
  let irrigTimer = 0;
  function updateIrrigation(dt) {
    irrigTimer -= dt;
    if (irrigTimer > 0) return;
    irrigTimer = 1.2;
    (state.irrigation || []).forEach(ir => {
      if (!ir.radius || ir.radius <= 0) return;
      const rad = ir.radius + ((ir.level || 1) - 1) * 0.55;
      state.plots.forEach(pl => {
        if (pl.crop && !pl.watered && Math.hypot((pl.gx + 0.5) - ir.gx, (pl.gy + 0.5) - ir.gy) <= rad) {
          pl.watered = true;
          const pp = gridToWorld(pl.gx + 0.5, pl.gy + 0.5);
          if (isWorldVisible(pp.x, pp.y, 80)) emit('drop', pp.x, pp.y - 10, { vy: -18, g: 120, life: 0.45, size: 1.8, color: '#38bdf8' });
        }
      });
    });
  }
  function drawIrrigationDevices(nowMs) {
    (state.irrigation || []).forEach(ir => {
      const p = gridToWorld(ir.gx, ir.gy);
      if (!isWorldVisible(p.x, p.y, 100)) return;
      ctx.save(); ctx.translate(p.x, p.y);
      ctx.fillStyle = '#0284c7'; ctx.strokeStyle = '#e0f2fe'; ctx.lineWidth = 1.8;
      ctx.beginPath(); ctx.arc(0, -6, 9, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      if (ir.radius > 0) {
        const ang = nowMs * 0.008 + ir.gx;
        ctx.strokeStyle = 'rgba(125,211,252,0.75)'; ctx.lineWidth = 1.5;
        ctx.beginPath(); ctx.moveTo(0, -8); ctx.lineTo(Math.cos(ang) * 16, -12 + Math.sin(ang) * 7); ctx.stroke();
      }
      ctx.restore();
    });
  }

  // 52, 55, 58, 59, 63. BACKGROUND SIMULATION FOR GREENHOUSE, COMPOSTER, RESEARCH, WORKERS & CONTRACTS
  function updatePhase3Sim(dt, now) {
    MARKET_DEMAND.update(dt);
    updateOrchards(dt);
    updateIrrigation(dt);
    updateInternalCarts(dt);

    // Greenhouse plots grow 25% faster
    if (state.greenhouse && state.greenhouse.unlocked) {
      state.greenhouse.plots.forEach(gp => {
        if (gp && gp.crop && ITEMS[gp.crop]) {
          gp.growthSec = Math.min(ITEMS[gp.crop].growSec, (gp.growthSec || 0) + dt * 1.25);
        }
      });
    }
    // Composter queue
    if (state.composter && state.composter.queue.length > 0 && now >= state.composter.queue[0].finishAt) {
      state.composter.queue.shift();
      state.composter.ready = (state.composter.ready || 0) + 1;
      if (state.composter.queue.length > 0) state.composter.queue[0].finishAt = now + 10000;
      pushNotif('machines', '🧪', 'Khu ủ phân đã tạo xong Phân bón hữu cơ!');
      saveState();
    }
    // Research timer
    if (state.research && state.research.active && now >= state.research.active.finishAt) {
      const rid = state.research.active.id;
      state.research.levels[rid] = (state.research.levels[rid] || 0) + 1;
      if (rid === 'res_storage') { state.siloCap += 30; state.barnCap += 30; }
      state.research.active = null;
      const tr = GAME_CONFIG.researchTracks.find(x => x.id === rid);
      SFX.levelup(); showToast(`🔬 Hoàn thành nghiên cứu: ${tr ? tr.name : rid}!`, 'levelup');
      pushNotif('quests', '🔬', `Hoàn thành nghiên cứu ${tr ? tr.name : ''}!`);
      updateHUD(); saveState();
    }
    // Hired Farm Workers (timed shifts, pauseable, safe resource guards)
    Object.entries(state.workers || {}).forEach(([roleId, w]) => {
      if (!w || !w.active || w.paused) return;
      if (now >= w.endsAt) { w.active = false; showToast('👷 Nhân công đã hoàn thành ca làm việc!', ''); saveState(); return; }
      w.tickT = (w.tickT || 0) + dt;
      if (w.tickT < 3.5) return;
      w.tickT = 0;
      if (roleId === 'w_water') {
        const pl = state.plots.find(x => x.crop && !x.watered && plotProgress(x) < 1);
        if (pl) { pl.watered = true; const pp = gridToWorld(pl.gx + 0.5, pl.gy + 0.5); emit('drop', pp.x, pp.y - 10, { vy: -18, g: 120, life: 0.4, size: 1.8, color: '#38bdf8' }); }
      } else if (roleId === 'w_harvest') {
        const pl = state.plots.find(x => x.crop && plotProgress(x) >= 1);
        if (pl && canAdd(pl.crop, 2)) { interactPlot(pl); spawnInternalCart(pl.gx, pl.gy, 2.2, 4.0, 'cart'); }
      } else if (roleId === 'w_feed') {
        for (const pm of LIVESTOCK_PENS) {
          if (getBuildingUnlockInfo(pm.id)) continue;
          const pa = state.penAnimals[pm.id];
          if (pa && pa.animals.some(a => a.state === 'ready')) { const b = BUILDINGS.find(x => x.id === pm.id); if (b) quickInteractPen(b, false); break; }
          if (pa && pa.animals.some(a => a.state === 'hungry') && (state.inv[pm.feedId] || 0) > 1) { const b = BUILDINGS.find(x => x.id === pm.id); if (b) quickInteractPen(b, false); break; }
        }
      } else if (roleId === 'w_cart') {
        for (const mId of Object.keys(state.machines)) {
          if (state.machines[mId].ready.length > 0) { collectMachine(mId); break; }
        }
      }
    });
    // Contract expiration (zero penalty!)
    (state.contracts || []).forEach(c => {
      if (!c.completed && !c.expired && now >= c.expiresAt) { c.expired = true; pushNotif('contracts', '📜', `Hợp đồng ${c.npc} đã hết hạn (không bị phạt).`); }
    });
  }

  // ==================== UNIFIED DEVELOPMENT HUB MODAL (🏛️ PHÁT TRIỂN) ====================
  // Houses Orchards, Greenhouse, Irrigation, Composter, Research, Workers, Contracts, Mastery, Goals & Layouts cleanly!
  let devTab = 'orchard';
  function openDevHubModal(tab) {
    if (tab) devTab = tab;
    activeModal = 'devhub'; document.querySelector('.modal-head').classList.remove('awning');
    modalTitle.textContent = '🏛️ Trung Tâm Phát Triển Nông Nghiệp';
    renderDevHubModal(); modalBackdrop.classList.add('open');
  }

  function renderDevHubModal() {
    const tabs = [
      ['orchard','🌳 Vườn quả'], ['greenhouse','🏡 Nhà kính'], ['irrigation','🚿 Tưới & Ủ phân'],
      ['research','🔬 Nghiên cứu'], ['workers','👷 Nhân công'], ['contracts','📜 Hợp đồng & Thị trường'],
      ['mastery','🏅 Chuyên môn & Mục tiêu'], ['layouts','🗺️ Lưu bố cục'], ['changelog','📝 Phiên bản']
    ];
    let html = `<div class="tabs">${tabs.map(([id, lbl]) => `<button class="tab-btn ${devTab === id ? 'active' : ''}" data-dt="${id}" type="button" style="min-width:74px;padding:5px 7px;font-size:11px">${lbl}</button>`).join('')}</div>`;

    if (devTab === 'orchard') {
      html += `<div class="market-bar"><span class="item-sub">Cây ăn quả lâu năm thu hoạch nhiều lần không cần gieo lại! Hiện có: <strong>${(state.orchards || []).length}/8 cây</strong>.</span></div>
        <div class="grid-cards">${GAME_CONFIG.orchardTrees.map(t => {
          const lk = !state.sandboxUnlockAll && state.level < t.unlockLv;
          const can = !lk && state.coins >= t.cost && (state.orchards || []).length < 8;
          return `<div class="item-card" style="opacity:${lk ? 0.6 : 1}">
            <div class="item-card-top"><span>${t.icon} ${t.name}</span><span>Lv ${t.unlockLv}</span></div>
            <div class="item-sub">Chu kỳ: ${t.cycleSec}s · Sản lượng: +${t.yieldQty} ${ITEMS[t.fruitId].name}/lượt</div>
            <button class="btn-primary buy-orch-btn" type="button" data-oid="${t.id}" ${can ? '' : 'disabled'}>${lk ? `🔒 Lv ${t.unlockLv}` : `Trồng ngay (🪙 ${t.cost})`}</button>
          </div>`;
        }).join('')}</div>`;
    } else if (devTab === 'greenhouse') {
      const gh = state.greenhouse, lk = !state.sandboxUnlockAll && state.level < 4;
      if (!gh.unlocked) {
        html += `<div class="item-card">
          <div class="item-card-top"><span>🏡 Nhà Kính Nông Nghiệp</span><span>Cấp 4</span></div>
          <div class="item-sub">Trồng cây đặc biệt nhanh hơn +25% và luôn đạt <strong>Chất lượng cao ★</strong>. Chi phí xây: <strong>🪙 450 Xu · 🧱 2 Gạch · 🪣 1 Xi măng</strong>.</div>
          <button class="btn-primary" id="btn-build-gh" type="button" ${(lk || state.coins < 450) ? 'disabled' : ''}>${lk ? '🔒 Mở ở Cấp 4' : '🏗️ Xây Nhà Kính (450🪙)'}</button>
        </div>`;
      } else {
        const upCost = gh.level * 320;
        const specCrops = ['strawberry','grape','coffee','cacao','watermelon'];
        html += `<div class="market-bar"><strong>🏡 Nhà Kính Cấp ${gh.level}/3 (${gh.plots.length} ô · +25% tốc độ · Chất lượng ★)</strong>
          ${gh.level < 3 ? `<button class="btn-amber" id="btn-up-gh" type="button" ${state.coins >= upCost ? '' : 'disabled'}>⬆️ Mở +2 ô (🪙 ${upCost})</button>` : '<span class="status-pill completed">✅ Tối đa</span>'}</div>
          <div class="grid-cards">${gh.plots.map((gp, idx) => {
            if (!gp) {
              return `<div class="item-card"><div class="item-card-top"><span>Ô Nhà Kính #${idx + 1}</span><span>Trống</span></div>
                <div class="filter-row">${specCrops.map(cid => `<button class="chip-btn gh-plant-btn" type="button" data-gi="${idx}" data-cid="${cid}">${ITEMS[cid].icon} ${ITEMS[cid].name}</button>`).join('')}</div></div>`;
            }
            const it = ITEMS[gp.crop], pct = Math.min(100, Math.round(((gp.growthSec || 0) / it.growSec) * 100)), ready = pct >= 100;
            return `<div class="item-card"><div class="item-card-top"><span>${it.icon} ${it.name} ★</span><span>${pct}%</span></div>
              <div class="cap-bar"><div class="cap-fill" style="width:${pct}%"></div></div>
              <button class="btn-primary gh-harv-btn" type="button" data-gi="${idx}" ${ready ? '' : 'disabled'}>${ready ? '🧺 Thu hoạch ★ (+2)' : 'Đang lớn...'}</button></div>`;
          }).join('')}</div>`;
      }
    } else if (devTab === 'irrigation') {
      const comp = state.composter;
      html += `<div class="item-card">
        <div class="item-card-top"><span>♻️ Khu Ủ Phân & Tái Chế Phụ Phẩm</span><span>Sẵn sàng: ${comp.ready || 0} 🧪</span></div>
        <div class="item-sub">Phụ phẩm hiện có: 🌾 Rơm (${state.inv.straw || 0}) · 🥬 Rau thừa (${state.inv.veg_scrap || 0}) · ♻️ Phân chuồng (${state.inv.manure || 0}) → Tạo <strong>🧪 Phân bón hữu cơ</strong> (giảm 35% thời gian lớn & tăng Chất lượng ★).</div>
        <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:4px">
          <button class="btn-primary" id="btn-compost-start" type="button">♻️ Ủ phân (1 Rơm + 1 Phụ phẩm/Phân)</button>
          <button class="btn-amber" id="btn-compost-collect" type="button" ${(comp.ready || 0) > 0 ? '' : 'disabled'}>🧺 Thu ${comp.ready || 0} Phân bón</button>
        </div>
      </div>
      <div class="grid-cards">${GAME_CONFIG.irrigationCatalog.map(ir => {
        const lk = !state.sandboxUnlockAll && state.level < ir.unlockLv;
        const owned = (state.irrigation || []).filter(x => x.id === ir.id).length;
        return `<div class="item-card" style="opacity:${lk ? 0.6 : 1}">
          <div class="item-card-top"><span>${ir.icon} ${ir.name}</span><span>Có: ${owned}</span></div>
          <div class="item-sub">${ir.radius > 0 ? `Phạm vi tưới tự động: ${ir.radius} ô` : `Hỗ trợ tăng +${ir.bonusPct}% hiệu suất tưới`}</div>
          <button class="btn-primary buy-irrig-btn" type="button" data-iid="${ir.id}" ${(lk || state.coins < ir.cost) ? 'disabled' : ''}>${lk ? `🔒 Lv ${ir.unlockLv}` : `Lắp đặt (🪙 ${ir.cost})`}</button>
        </div>`;
      }).join('')}</div>`;
    } else if (devTab === 'research') {
      const act = state.research.active;
      html += act ? `<div class="ready-row">🔬 Đang nghiên cứu... hoàn thành sau ~${Math.max(1, Math.ceil((act.finishAt - Date.now()) / 1000))}s</div>` : '';
      html += `<div class="grid-cards">${GAME_CONFIG.researchTracks.map(r => {
        const lv = getResearchLv(r.id), max = lv >= r.maxLv, lk = !state.sandboxUnlockAll && state.level < r.unlockLv;
        const cost = r.baseCost * (lv + 1), matQty = lv + 1;
        const can = !max && !lk && !act && state.coins >= cost && (state.inv[r.mat] || 0) >= matQty;
        return `<div class="item-card" style="opacity:${lk ? 0.6 : 1}">
          <div class="item-card-top"><span>${r.icon} ${r.name}</span><span>Lv ${lv}/${r.maxLv}</span></div>
          <div class="item-sub">${r.desc}<br>Cần: 🪙 ${cost} · ${ITEMS[r.mat].icon} ${matQty} · ⏱ ${r.timeSec}s</div>
          <button class="btn-primary start-res-btn" type="button" data-rid="${r.id}" ${can ? '' : 'disabled'}>${max ? '✅ Tối đa' : lk ? `🔒 Lv ${r.unlockLv}` : act ? 'Đang bận' : '🔬 Nghiên cứu'}</button>
        </div>`;
      }).join('')}</div>`;
    } else if (devTab === 'workers') {
      html += `<div class="grid-cards">${GAME_CONFIG.workerRoles.map(w => {
        const lk = !state.sandboxUnlockAll && state.level < w.unlockLv;
        const st = state.workers[w.id], active = st && st.active && Date.now() < st.endsAt;
        const left = active ? Math.max(1, Math.ceil((st.endsAt - Date.now()) / 1000)) : 0;
        return `<div class="item-card" style="opacity:${lk ? 0.6 : 1}">
          <div class="item-card-top"><span>${w.icon} ${w.name}</span><span>${active ? `⏱ ${left}s` : `Lv ${w.unlockLv}`}</span></div>
          <div class="item-sub">${w.desc}</div>
          ${active
            ? `<div style="display:flex;gap:5px"><button class="btn-amber w-pause-btn" type="button" data-wid="${w.id}" style="flex:1">${st.paused ? '▶ Tiếp tục' : '⏸ Tạm dừng'}</button><button class="btn-ghost w-stop-btn" type="button" data-wid="${w.id}">Dừng</button></div>`
            : `<button class="btn-primary w-hire-btn" type="button" data-wid="${w.id}" ${(lk || state.coins < w.wage) ? 'disabled' : ''}>${lk ? `🔒 Lv ${w.unlockLv}` : `Thuê ca ${w.shiftSec}s (🪙 ${w.wage})`}</button>`}
        </div>`;
      }).join('')}</div>`;
    } else if (devTab === 'contracts') {
      html += `<div class="market-bar"><strong style="font-size:12.5px">📈 Nhu Cầu Thị Trường:</strong>
        <div class="filter-row">${MARKET_DEMAND.trends.map(t => `<span class="status-pill ${t.dir === 'up' ? 'completed' : 'missing'}">${t.icon} ${t.name} ${t.dir === 'up' ? `↑+${Math.round((t.mult - 1) * 100)}%` : `↓${Math.round((t.mult - 1) * 100)}%`}</span>`).join('')}</div>
      </div>`;
      html += `<div class="grid-cards">${GAME_CONFIG.contractsCatalog.map(c => {
        const lk = !state.sandboxUnlockAll && state.level < c.unlockLv;
        const active = (state.contracts || []).find(x => x.id === c.id && !x.completed && !x.expired);
        const have = state.inv[c.itemId] || 0;
        return `<div class="item-card" style="opacity:${lk ? 0.6 : 1}">
          <div class="item-card-top"><span>${c.icon} ${c.npc}</span><span>⭐ +${c.rep} Danh tiếng</span></div>
          <div class="item-sub">Cung cấp: <strong>${c.qty} ${ITEMS[c.itemId].name}</strong> (có ${have})<br>Thưởng: 🪙 ${c.coins} · ⭐ ${c.xp} XP</div>
          ${active
            ? `<div style="display:flex;gap:5px"><button class="btn-primary ct-deliv-btn" type="button" data-cid="${c.id}" style="flex:1" ${have >= c.qty ? '' : 'disabled'}>🚛 Giao hợp đồng</button><button class="btn-ghost ct-cancel-btn" type="button" data-cid="${c.id}">Hủy</button></div>`
            : `<button class="btn-amber ct-accept-btn" type="button" data-cid="${c.id}" ${lk ? 'disabled' : ''}>${lk ? `🔒 Lv ${c.unlockLv}` : '📜 Nhận hợp đồng'}</button>`}
        </div>`;
      }).join('')}</div>`;
    } else if (devTab === 'mastery') {
      const mList = [['farming','🌾 Trồng trọt'],['livestock','🐄 Chăn nuôi'],['aqua','🐟 Thủy sản'],['crafting','🏭 Chế biến'],['trading','🚚 Giao thương'],['decor','✨ Trang trí']];
      html += `<div class="market-bar"><strong>🌟 Danh Tiếng Nông Trại: ${state.reputation || 0} điểm</strong><span class="item-sub">Tự do phát triển mọi lĩnh vực, không khóa nghề!</span></div>
        <div class="grid-cards">${mList.map(([k, lbl]) => `<div class="item-card"><div class="item-card-top"><span>${lbl}</span><span>Cấp ${masteryLevel(k)}</span></div><div class="item-sub">Điểm thành thạo: ${(state.mastery && state.mastery[k]) || 0}</div></div>`).join('')}</div>
        <div style="font-weight:800;font-size:13px;color:var(--wood-dark);margin-top:4px">🎯 Mục Tiêu Phát Triển Dài Hạn:</div>
        ${GAME_CONFIG.longTermGoals.map(g => {
          const cur = (state.stats && state.stats[g.stat]) || 0;
          const nextTier = g.tiers.find(t => cur < t) || g.tiers[g.tiers.length - 1];
          return `<div class="quest-row"><div><strong>${g.icon} ${g.name}</strong><div class="item-sub">Tiến độ: ${cur}/${nextTier} (Mốc: ${g.tiers.join(' / ')})</div></div><span class="status-pill ${cur >= g.tiers[0] ? 'completed' : 'pending'}">${cur >= g.tiers[2] ? '🏆 Đỉnh cao' : cur >= g.tiers[0] ? '⭐ Đạt mốc' : 'Đang tiến tới'}</span></div>`;
        }).join('')}`;
    } else if (devTab === 'layouts') {
      const presets = ['Sản xuất', 'Trang trí', 'Trồng trọt', 'Chủ đề'];
      html += `<div class="market-bar"><span class="item-sub">Lưu tối đa 4 phương án bố trí nông trại (không bao giờ nhân đôi công trình hay mất vật nuôi).</span>
        ${state.layoutUndo ? `<button class="btn-amber" id="btn-lay-undo" type="button">↩️ Hoàn tác bố cục</button>` : ''}</div>
        <div class="grid-cards">${presets.map(name => {
          const saved = !!(state.layoutPresets && state.layoutPresets[name]);
          return `<div class="item-card"><div class="item-card-top"><span>🗺️ Bố cục ${name}</span><span>${saved ? '✅ Đã lưu' : 'Trống'}</span></div>
            <div style="display:flex;gap:5px"><button class="btn-primary lay-save-btn" type="button" data-ln="${name}" style="flex:1">💾 Lưu</button><button class="btn-amber lay-load-btn" type="button" data-ln="${name}" ${saved ? '' : 'disabled'}>Áp dụng</button></div></div>`;
        }).join('')}</div>`;
    } else {
      html += `<div class="market-bar"><strong>📦 Phiên bản hiện tại: ${GAME_CONFIG.gameVersion} (Save v${GAME_CONFIG.saveVersion})</strong></div>
        ${GAME_CONFIG.changelog.map(c => `<div class="item-card"><div class="item-card-top"><span>${c.ver}</span><span>${c.date}</span></div><div class="item-sub">${c.notes}</div></div>`).join('')}
        <div class="item-card"><div class="item-card-top"><span>📊 Tóm tắt phân tích phiên chơi (Ẩn danh cục bộ)</span></div>
          <div class="item-sub">Số phiên: ${state.analytics.sessions} · Gieo: ${state.stats.planted || 0} · Thu hoạch: ${state.stats.harvested || 0} · Chế biến: ${state.stats.crafted || 0} · Đơn hàng: ${state.stats.orders || 0}</div></div>`;
    }

    modalBody.innerHTML = html;
    modalBody.querySelectorAll('[data-dt]').forEach(b => b.addEventListener('click', () => { devTab = b.dataset.dt; renderDevHubModal(); }));

    // Bind Dev Hub actions
    modalBody.querySelectorAll('.buy-orch-btn').forEach(b => b.addEventListener('click', () => {
      const t = GAME_CONFIG.orchardTrees.find(x => x.id === b.dataset.oid);
      if (!t || state.coins < t.cost || (state.orchards || []).length >= 8) return;
      state.coins -= t.cost;
      const idx = state.orchards.length;
      state.orchards.push({ uid: 'orch_' + Date.now(), treeId: t.id, fruitId: t.fruitId, gx: 11.4 + (idx % 4) * 1.4, gy: 7.0 + Math.floor(idx / 4) * 1.1, stage: 'sapling', growthSec: 0, harvests: 0 });
      SFX.plant(); showToast(`${t.icon} Đã trồng ${t.name} tại Vườn cây ăn quả!`, 'good'); updateHUD(); saveState(); renderDevHubModal();
    }));

    const bgh = document.getElementById('btn-build-gh');
    if (bgh) bgh.addEventListener('click', () => {
      if (state.coins < 450 || !consumeItem('brick', 2) || !consumeItem('cement', 1)) { showToast('Cần 450 Xu, 2 Gạch và 1 Xi măng!', 'warn'); SFX.error(); return; }
      state.coins -= 450; state.greenhouse.unlocked = true; SFX.levelup(); showToast('🏡 Đã xây dựng Nhà Kính Nông Nghiệp!', 'levelup'); updateHUD(); saveState(); renderDevHubModal();
    });
    const ugh = document.getElementById('btn-up-gh');
    if (ugh) ugh.addEventListener('click', () => {
      const cost = state.greenhouse.level * 320;
      if (state.coins < cost || state.greenhouse.level >= 3) return;
      state.coins -= cost; state.greenhouse.level += 1; state.greenhouse.plots.push(null, null);
      SFX.levelup(); updateHUD(); saveState(); renderDevHubModal();
    });
    modalBody.querySelectorAll('.gh-plant-btn').forEach(b => b.addEventListener('click', () => {
      const idx = Number(b.dataset.gi), cid = b.dataset.cid;
      if (!consumeItem(cid, 1)) { showToast(`Hết hạt ${ITEMS[cid].name}!`, 'warn'); return; }
      state.greenhouse.plots[idx] = { crop: cid, growthSec: 0 }; SFX.plant(); updateHUD(); saveState(); renderDevHubModal();
    }));
    modalBody.querySelectorAll('.gh-harv-btn').forEach(b => b.addEventListener('click', () => {
      const idx = Number(b.dataset.gi), gp = state.greenhouse.plots[idx];
      if (!gp || !addItem(gp.crop, 2)) return;
      state.qualityBonus[gp.crop] = (state.qualityBonus[gp.crop] || 0) + 2;
      addXP(ITEMS[gp.crop].xp + 4); addMastery('farming', 2); state.greenhouse.plots[idx] = null;
      SFX.harvest(); showToast(`🏡 Thu hoạch +2 ${ITEMS[gp.crop].name} Chất lượng cao ★!`, 'harvest'); updateHUD(); saveState(); renderDevHubModal();
    }));

    const cs = document.getElementById('btn-compost-start');
    if (cs) cs.addEventListener('click', () => {
      if ((state.inv.straw || 0) < 1 || ((state.inv.veg_scrap || 0) < 1 && (state.inv.manure || 0) < 1)) { showToast('Cần 1 Rơm rạ và 1 Phụ phẩm rau hoặc Phân chuồng!', 'warn'); SFX.error(); return; }
      consumeItem('straw', 1);
      if (!consumeItem('manure', 1)) consumeItem('veg_scrap', 1);
      state.composter.queue.push({ finishAt: state.composter.queue.length === 0 ? Date.now() + 10000 : 0 });
      SFX.craft(); showToast('♻️ Đã bắt đầu ủ phân hữu cơ (10s)!', 'good'); updateHUD(); saveState(); renderDevHubModal();
    });
    const cc = document.getElementById('btn-compost-collect');
    if (cc) cc.addEventListener('click', () => {
      if ((state.composter.ready || 0) <= 0) return;
      if (!addItem('fertilizer', state.composter.ready)) return;
      recordStat('composted', state.composter.ready); state.composter.ready = 0;
      SFX.harvest(); showToast('🧪 Đã thu hoạch Phân bón hữu cơ vào kho!', 'harvest'); updateHUD(); saveState(); renderDevHubModal();
    });
    modalBody.querySelectorAll('.buy-irrig-btn').forEach(b => b.addEventListener('click', () => {
      const ir = GAME_CONFIG.irrigationCatalog.find(x => x.id === b.dataset.iid);
      if (!ir || state.coins < ir.cost) return;
      state.coins -= ir.cost;
      const idx = state.irrigation.length;
      state.irrigation.push({ uid: 'ir_' + Date.now(), id: ir.id, gx: 9.5, gy: 10.5 + (idx % 3) * 1.8, radius: ir.radius, level: 1 });
      SFX.water(); showToast(`${ir.icon} Đã lắp đặt ${ir.name} tại khu ruộng!`, 'good'); updateHUD(); saveState(); renderDevHubModal();
    }));

    modalBody.querySelectorAll('.start-res-btn').forEach(b => b.addEventListener('click', () => {
      const r = GAME_CONFIG.researchTracks.find(x => x.id === b.dataset.rid); if (!r || state.research.active) return;
      const lv = getResearchLv(r.id), cost = r.baseCost * (lv + 1), matQty = lv + 1;
      if (state.coins < cost || !consumeItem(r.mat, matQty)) return;
      state.coins -= cost; state.research.active = { id: r.id, finishAt: Date.now() + r.timeSec * 1000 };
      SFX.craft(); showToast(`🔬 Bắt đầu nghiên cứu ${r.name} (${r.timeSec}s)!`, 'good'); updateHUD(); saveState(); renderDevHubModal();
    }));

    modalBody.querySelectorAll('.w-hire-btn').forEach(b => b.addEventListener('click', () => {
      const w = GAME_CONFIG.workerRoles.find(x => x.id === b.dataset.wid); if (!w || state.coins < w.wage) return;
      state.coins -= w.wage; state.workers[w.id] = { active: true, paused: false, endsAt: Date.now() + w.shiftSec * 1000, tickT: 0 };
      SFX.coin(); showToast(`👷 Đã thuê ${w.name} trong ${w.shiftSec}s!`, 'good'); updateHUD(); saveState(); renderDevHubModal();
    }));
    modalBody.querySelectorAll('.w-pause-btn').forEach(b => b.addEventListener('click', () => { const w = state.workers[b.dataset.wid]; if (w) { w.paused = !w.paused; saveState(); renderDevHubModal(); } }));
    modalBody.querySelectorAll('.w-stop-btn').forEach(b => b.addEventListener('click', () => { const w = state.workers[b.dataset.wid]; if (w) { w.active = false; saveState(); renderDevHubModal(); } }));

    modalBody.querySelectorAll('.ct-accept-btn').forEach(b => b.addEventListener('click', () => {
      const c = GAME_CONFIG.contractsCatalog.find(x => x.id === b.dataset.cid); if (!c) return;
      state.contracts.push({ ...c, delivered: 0, expiresAt: Date.now() + c.durSec * 1000, completed: false, expired: false });
      SFX.plant(); showToast(`📜 Đã ký hợp đồng với ${c.npc}!`, 'good'); saveState(); renderDevHubModal();
    }));
    modalBody.querySelectorAll('.ct-cancel-btn').forEach(b => b.addEventListener('click', () => {
      state.contracts = state.contracts.filter(x => x.id !== b.dataset.cid);
      showToast('Đã hủy hợp đồng (không bị phạt tài nguyên).', ''); saveState(); renderDevHubModal();
    }));
    modalBody.querySelectorAll('.ct-deliv-btn').forEach(b => b.addEventListener('click', () => {
      const c = state.contracts.find(x => x.id === b.dataset.cid && !x.completed && !x.expired);
      if (!c || !consumeItem(c.itemId, c.qty)) { showToast('Chưa đủ sản phẩm để giao hợp đồng!', 'warn'); return; }
      c.completed = true;
      const bonusMult = MARKET_DEMAND.getMultiplier(c.itemId) * (1 + getResearchLv('res_deliv') * 0.08);
      const finalCoins = Math.round(c.coins * bonusMult);
      state.deliveryQueue.push({
        id: 'ct_' + Date.now(), buyer: `HĐ: ${c.npc}`, req: { [c.itemId]: c.qty },
        coins: finalCoins, xp: c.xp, status: 'pending', rewarded: false, heavy: true,
        colorIdx: 1, createdAt: Date.now()
      });
      addReputation(c.rep); addMastery('trading', 5); recordStat('contractsDone', 1);
      SFX.truck(); showToast(`🚛 Xe tải lớn xuất phát giao hợp đồng ${c.npc}! (+${c.rep} Danh tiếng)`, 'good');
      dispatchNextDelivery(Date.now()); updateHUD(); saveState(); renderDevHubModal();
    }));

    modalBody.querySelectorAll('.lay-save-btn').forEach(b => b.addEventListener('click', () => {
      const name = b.dataset.ln;
      state.layoutPresets[name] = {
        layout: JSON.parse(JSON.stringify(state.layout || {})),
        plots: state.plots.map(pl => ({ id: pl.id, gx: pl.gx, gy: pl.gy }))
      };
      SFX.plant(); showToast(`💾 Đã lưu bố cục "${name}"!`, 'good'); saveState(); renderDevHubModal();
    }));
    modalBody.querySelectorAll('.lay-load-btn').forEach(b => b.addEventListener('click', () => {
      const preset = state.layoutPresets && state.layoutPresets[b.dataset.ln]; if (!preset) return;
      state.layoutUndo = { layout: JSON.parse(JSON.stringify(state.layout || {})), plots: state.plots.map(pl => ({ id: pl.id, gx: pl.gx, gy: pl.gy })) };
      state.layout = JSON.parse(JSON.stringify(preset.layout || {}));
      applyLayout();
      (preset.plots || []).forEach(sp => { const pl = state.plots.find(x => x.id === sp.id); if (pl) { pl.gx = sp.gx; pl.gy = sp.gy; } });
      SFX.levelup(); showToast(`🗺️ Đã áp dụng bố cục "${b.dataset.ln}"!`, 'good'); saveState(); renderDevHubModal();
    }));
    const undoBtn = document.getElementById('btn-lay-undo');
    if (undoBtn) undoBtn.addEventListener('click', () => {
      const u = state.layoutUndo; if (!u) return;
      state.layout = JSON.parse(JSON.stringify(u.layout || {})); applyLayout();
      (u.plots || []).forEach(sp => { const pl = state.plots.find(x => x.id === sp.id); if (pl) { pl.gx = sp.gx; pl.gy = sp.gy; } });
      state.layoutUndo = null; SFX.plant(); showToast('↩️ Đã hoàn tác bố cục trước đó!', 'good'); saveState(); renderDevHubModal();
    });
  }

  // 73. DESKTOP KEYBOARD SHORTCUTS (B=Kho, S=Cửa hàng, Q=Nhiệm vụ, M=Chợ, T=Đơn, P=Sổ tay, H=Phát triển)
  document.addEventListener('keydown', e => {
    if (e.target && (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA')) return;
    const k = e.key.toLowerCase();
    if (k === 'b') openStorageModal();
    else if (k === 's') openStoreModal();
    else if (k === 'q') openQuestsModal();
    else if (k === 'm') openShopModal();
    else if (k === 't') openTruckModal();
    else if (k === 'p') openProfileHubModal('profile');
    else if (k === 'h') openDevHubModal('orchard');
    else if (k === 'n') openNotifModal();
  });

  // ==================== PHASE 4 / RELEASE 1.0 QUALITY & OPS (ITEMS 76–100) ====================
  const IS_DEV_MODE = (() => { try { return new URLSearchParams(location.search).get('dev') === '1'; } catch (e) { return false; } })();
  let isoDebugOverlay = false;

  // 96. SMART ASSET LOAD MONITOR
  const ASSET_STATS = { total: 0, loaded: 0, failed: [] };
  function attachAssetMonitors() {
    const checkImg = (k, img) => {
      ASSET_STATS.total++;
      if (img.complete && img.naturalWidth > 0) { ASSET_STATS.loaded++; return; }
      img.addEventListener('load', () => { ASSET_STATS.loaded++; });
      img.addEventListener('error', () => { ASSET_STATS.failed.push(k); });
    };
    Object.entries(SPRITES).forEach(([k, im]) => checkImg('sprite:' + k, im));
    Object.entries(ANIM_SHEETS).forEach(([k, im]) => checkImg('anim:' + k, im));
  }

  // 88. CENTRALIZED STARTUP DATA VALIDATOR
  function validateGameDataOnStartup() {
    const issues = [];
    Object.entries(RECIPES).forEach(([mId, list]) => {
      list.forEach(r => {
        if (!ITEMS[r.id]) issues.push(`Recipe output missing: ${mId}:${r.id}`);
        Object.keys(r.req).forEach(k => { if (!ITEMS[k]) issues.push(`Recipe req missing: ${mId}:${r.id}->${k}`); });
      });
    });
    LIVESTOCK_PENS.forEach(p => {
      if (!ITEMS[p.product]) issues.push(`Pen product missing: ${p.id}`);
      if (!ITEMS[p.feedId]) issues.push(`Pen feed missing: ${p.id}`);
    });
    if (issues.length) console.warn('[DataValidator]', issues);
    return issues;
  }

  // 89. ATOMIC SAFE TRANSACTION GUARD (Prevents rapid double-click double-deduction)
  const _txLocks = {};
  function runSafeTx(key, fn) {
    const now = performance.now();
    if (_txLocks[key] && now - _txLocks[key] < 140) return false;
    _txLocks[key] = now;
    try { return fn(); } catch (e) { console.error('[SafeTx]', key, e); return false; }
  }

  // 92. EMAIL PRIVACY MASKING
  function maskEmail(email) {
    if (!email || !email.includes('@')) return 'Tài khoản Google';
    const [u, d] = email.split('@');
    return (u.length <= 2 ? u[0] + '*' : u.slice(0, 2) + '***') + '@' + d;
  }

  // 91. MULTI-TAB CONFLICT GUARD (Prevents double-rewards across open tabs)
  window.addEventListener('storage', e => {
    if (e.key === SAVE_KEY && e.newValue) {
      try {
        const incoming = JSON.parse(e.newValue);
        if (incoming && Number(incoming._savedAt) > Number(state._savedAt || 0)) {
          hydrateState(incoming); sanitizeState(); applyLayout(); initCritters(); updateHUD();
          showToast('🔄 Đã đồng bộ dữ liệu mới từ tab khác để tránh trùng thưởng.', '');
        }
      } catch (err) {}
    }
  });

  // 90. OFFLINE WELCOME-BACK SUMMARY MODAL
  let pendingOfflineSummary = null;
  function checkOfflineSummary(elapsedSec, beforeCounts) {
    if (elapsedSec < 20) return;
    const afterCrops = state.plots.filter(p => p.crop && plotProgress(p) >= 1).length;
    const afterAnimals = LIVESTOCK_PENS.reduce((a, p) => a + ((state.penAnimals[p.id] && state.penAnimals[p.id].animals.filter(x => x.state === 'ready').length) || 0), 0);
    const afterMach = Object.values(state.machines).reduce((a, m) => a + m.ready.length, 0);
    const dCrops = Math.max(0, afterCrops - beforeCounts.crops);
    const dAnimals = Math.max(0, afterAnimals - beforeCounts.animals);
    const dMach = Math.max(0, afterMach - beforeCounts.mach);
    if (dCrops + dAnimals + dMach > 0) {
      pendingOfflineSummary = { mins: Math.max(1, Math.round(elapsedSec / 60)), dCrops, dAnimals, dMach };
    }
  }
  function openOfflineSummaryModal(info) {
    if (!info) return;
    activeModal = 'offline'; document.querySelector('.modal-head').classList.remove('awning');
    modalTitle.textContent = '☀️ Chào Mừng Trở Lại Nông Trại!';
    modalBody.innerHTML = `
      <div class="item-card">
        <div class="item-sub">Trong khoảng <strong>${info.mins} phút</strong> bạn vắng mặt, nông trại vẫn vận hành ổn định:</div>
        <div style="display:flex;flex-direction:column;gap:5px;margin-top:6px;font-weight:700;font-size:13px">
          ${info.dCrops > 0 ? `<div>🌾 ${info.dCrops} ô cây đã tưới chín rộ sẵn sàng thu hoạch</div>` : ''}
          ${info.dAnimals > 0 ? `<div>🐄 ${info.dAnimals} vật nuôi đã tạo xong sản phẩm</div>` : ''}
          ${info.dMach > 0 ? `<div>🏭 ${info.dMach} thành phẩm nhà máy đã hoàn thành</div>` : ''}
        </div>
        <div class="item-sub" style="margin-top:6px">Mọi sản phẩm được giữ nguyên chờ bạn tự tay thu hoạch.</div>
      </div>
      <button class="btn-primary" id="btn-off-ok" type="button">Vào nông trại ngay!</button>`;
    modalBackdrop.classList.add('open');
    document.getElementById('btn-off-ok').addEventListener('click', closeModal);
  }

  // 78. ISOMETRIC DEBUG OVERLAY (Only active in ?dev=1 mode!)
  function drawIsoDebugOverlay() {
    if (!IS_DEV_MODE || !isoDebugOverlay) return;
    ctx.save();
    BUILDINGS.forEach(b => {
      const p = gridToWorld(b.gx, b.gy), h = footprintHalf(b);
      drawIsoPoly([[b.gx - h, b.gy - h], [b.gx + h, b.gy - h], [b.gx + h, b.gy + h], [b.gx - h, b.gy + h]], 'rgba(239,68,68,0.16)', '#ef4444', 1.5);
      ctx.fillStyle = '#fde047'; ctx.beginPath(); ctx.arc(p.x, p.y, 3.5, 0, Math.PI * 2); ctx.fill();
      ctx.font = '700 9px monospace'; ctx.fillStyle = '#fff'; ctx.fillText(`z:${(b.gx + b.gy).toFixed(1)}`, p.x + 5, p.y);
    });
    ACTORS.forEach(a => {
      const p = gridToWorld(a.gx, a.gy);
      ctx.fillStyle = '#38bdf8'; ctx.beginPath(); ctx.arc(p.x, p.y, 4, 0, Math.PI * 2); ctx.fill();
      ctx.font = '700 9px monospace'; ctx.fillStyle = '#38bdf8'; ctx.fillText(`${a.id} z:${(a.gx + a.gy).toFixed(1)}`, p.x + 6, p.y);
    });
    ctx.restore();
  }

  // 76 & 77. DEV-ONLY ASSET & ANIMATION INSPECTOR MODAL (?dev=1)
  function openDevInspectorModal() {
    if (!IS_DEV_MODE) return;
    activeModal = 'devinsp'; document.querySelector('.modal-head').classList.remove('awning');
    modalTitle.textContent = `🧪 Dev Inspector (${GAME_CONFIG.gameVersion})`;
    const sKeys = Object.keys(SPRITES);
    modalBody.innerHTML = `
      <div class="market-bar">
        <span>FPS: <strong>${_perfFps}</strong> · Vật thể Layer 4: <strong>${_perfDrawCount}</strong> · Tài nguyên: <strong>${ASSET_STATS.loaded}/${ASSET_STATS.total}</strong></span>
        <button class="btn-amber" id="btn-toggle-isodebug" type="button">${isoDebugOverlay ? '✅ Tắt Debug Isometric' : '📐 Debug Isometric'}</button>
      </div>
      <div class="item-card">
        <div class="item-card-top"><span>🧩 Bật / Tắt độc lập từng Render Layer (P0 Inspector)</span></div>
        <div class="filter-row">${Object.keys(LAYER_FLAGS).map(k => `<button type="button" class="chip-btn ${LAYER_FLAGS[k] ? 'active' : ''} dev-layer-btn" data-lk="${k}">${k}</button>`).join('')}</div>
      </div>
      <div class="item-card">
        <div class="item-card-top"><span>🎞️ Kiểm kê Animation Sheet</span></div>
        <div class="item-sub">Đã có multi-frame sheet: <strong>farmer, animals (chicken/pig/cow), pets (dog/cat/duck), machines (bakery/feedmill/boat)</strong>.<br>
        Cần bổ sung thêm sprite sheet bước chân riêng (nếu mở rộng art): <strong>char_female, char_shop, char_delivery, goat, sheep</strong>.</div>
      </div>
      <div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(88px,1fr));gap:6px;max-height:260px;overflow-y:auto">
        ${sKeys.map(k => {
          const im = SPRITES[k];
          return `<div class="item-card" style="padding:4px;align-items:center;text-align:center">
            <img src="${SPRITE_DATA[k]}" style="width:46px;height:46px;object-fit:contain" alt="${k}">
            <div style="font-size:9px;font-weight:700;word-break:break-all">${k}</div>
            <div style="font-size:8.5px;color:var(--text-muted)">${im.naturalWidth}×${im.naturalHeight}</div>
          </div>`;
        }).join('')}
      </div>`;
    modalBackdrop.classList.add('open');
    document.getElementById('btn-toggle-isodebug').addEventListener('click', () => { isoDebugOverlay = !isoDebugOverlay; openDevInspectorModal(); });
    modalBody.querySelectorAll('.dev-layer-btn').forEach(b => b.addEventListener('click', () => { const k = b.dataset.lk; LAYER_FLAGS[k] = !LAYER_FLAGS[k]; if (k === 'hud') document.body.classList.toggle('scenic-mode', !LAYER_FLAGS.hud); openDevInspectorModal(); }));
  }

  // 80. QUICK CAMERA JUMP MENU & SAVE CAMERA POSITION
  function openCameraJumpModal() {
    activeModal = 'camjump'; document.querySelector('.modal-head').classList.remove('awning');
    modalTitle.textContent = '🧭 Di Chuyển Camera Nhanh';
    const spots = [
      ['🏡 Trung tâm nông trại', 9.6, 8.6, 0.88],
      ['🌾 Khu Ruộng Trồng Trọt', 9.5, 12.2, 1.08],
      ['🐄 Khu Chuồng Chăn Nuôi', 16.8, 12.6, 1.05],
      ['🏭 Khu Nhà Máy & Xưởng', 11.5, 3.4, 1.05],
      ['🐟 Khu Thủy Sản Ven Sông', 0.8, 8.8, 1.05],
      ['📦 Khu Kho Silo & Barn', 2.8, 3.2, 1.08],
      ['🚚 Khu Xe Giao Hàng & Chợ', 4.2, 13.8, 1.08]
    ];
    modalBody.innerHTML = `<div class="grid-cards">${spots.map(([lbl, gx, gy, z], idx) => `<button class="item-card cam-spot-btn" type="button" data-si="${idx}" style="cursor:pointer;font-weight:800;font-size:13px;align-items:center">${lbl}</button>`).join('')}</div>`;
    modalBackdrop.classList.add('open');
    modalBody.querySelectorAll('.cam-spot-btn').forEach(b => b.addEventListener('click', () => {
      const s = spots[Number(b.dataset.si)]; closeModal(); focusCameraOn(s[1], s[2], s[3]);
    }));
  }

  // 94. UPGRADED 9-CATEGORY BUG REPORT MODAL WITH OPTIONAL SCREENSHOT CONSENT
  function openFeedbackModalV1() {
    activeModal = 'feedback'; document.querySelector('.modal-head').classList.remove('awning');
    modalTitle.textContent = `💬 Hỗ Trợ & Báo Lỗi (${GAME_CONFIG.gameVersion})`;
    const cats = ['Lỗi hình ảnh','Lỗi animation','Lỗi mất vật phẩm','Lỗi giao hàng','Lỗi nhiệm vụ','Lỗi đăng nhập','Lỗi hiệu suất','Lỗi giao diện','Đề xuất tính năng mới'];
    modalBody.innerHTML = `
      <select class="acc-field" id="fb-cat">${cats.map(c => `<option value="${c}">${c}</option>`).join('')}</select>
      <textarea class="acc-field" id="fb-text" rows="3" placeholder="Mô tả chi tiết lỗi hoặc góp ý của bạn..."></textarea>
      <label style="display:flex;align-items:center;gap:6px;font-size:12px;font-weight:700"><input type="checkbox" id="fb-shot"> Đính kèm ảnh chụp màn hình bản đồ hiện tại (tùy chọn)</label>
      <div class="item-sub">Tự động đính kèm phiên bản (${GAME_CONFIG.gameVersion}) và kích thước màn hình (${W}×${H}); không thu thập thông tin cá nhân nhạy cảm.</div>
      <button class="btn-primary" id="fb-send" type="button">📨 Gửi báo cáo</button>`;
    modalBackdrop.classList.add('open');
    document.getElementById('fb-send').addEventListener('click', () => {
      const txt = (document.getElementById('fb-text').value || '').trim();
      const cat = document.getElementById('fb-cat').value;
      const withShot = document.getElementById('fb-shot').checked;
      if (!txt) { showToast('Vui lòng nhập mô tả trước khi gửi!', 'warn'); return; }
      let shotData = null;
      if (withShot) { try { shotData = canvas.toDataURL('image/jpeg', 0.45); } catch (e) {} }
      try {
        const list = JSON.parse(localStorage.getItem('nong_trai_beta_feedback') || '[]');
        list.push({ at: new Date().toISOString(), ver: GAME_CONFIG.gameVersion, cat, lvl: state.level, screen: `${W}x${H}`, hasShot: !!shotData, text: txt });
        localStorage.setItem('nong_trai_beta_feedback', JSON.stringify(list.slice(-15)));
      } catch (e) {}
      SFX.coin(); showToast('💬 Đã ghi nhận báo cáo hỗ trợ! Cảm ơn bạn.', 'good'); closeModal();
    });
  }

  // ==================== GIAI ĐOẠN 5 (v2.0.0): CẢNH QUAN, BẾN CẢNG ĐƯỜNG THỦY, MINIMAP & NGẮM CẢNH ====================

  const HARBOR_CONFIG = {
    unlockLv: 2,
    boats: [
      { lv: 1, name: 'Thuyền Gỗ Nhỏ',          crates: 3, transitSec: 22, bonusMult: 1.0,  hull: '#92400e', trim: '#fde68a' },
      { lv: 2, name: 'Thuyền Chở Nông Sản',    crates: 4, transitSec: 20, bonusMult: 1.25, hull: '#b45309', trim: '#bae6fd' },
      { lv: 3, name: 'Tàu Vận Chuyển Hàng Hóa',crates: 5, transitSec: 18, bonusMult: 1.5,  hull: '#1e3a8a', trim: '#fde047' }
    ],
    destinations: [
      { id: 'd_village', name: 'Làng Nông Nghiệp',    unlockLv: 2, timeMult: 1.0, valMult: 1.75, rep: 15, mat: 'wood' },
      { id: 'd_town',    name: 'Thị Trấn Ven Sông',   unlockLv: 2, timeMult: 1.1, valMult: 1.85, rep: 20, mat: 'stone' },
      { id: 'd_market',  name: 'Chợ Đầu Mối',         unlockLv: 3, timeMult: 1.2, valMult: 2.0,  rep: 25, mat: 'brick' },
      { id: 'd_city',    name: 'Thành Phố Lớn',       unlockLv: 4, timeMult: 1.35,valMult: 2.2,  rep: 35, mat: 'cement' },
      { id: 'd_food',    name: 'Khu Chế Biến Thực Phẩm',unlockLv: 4,timeMult: 1.25,valMult: 2.1, rep: 30, mat: 'plank' },
      { id: 'd_resort',  name: 'Khu Du Lịch Ven Sông',unlockLv: 5, timeMult: 1.4, valMult: 2.35, rep: 40, mat: 'toolbox' }
    ]
  };

  function createDefaultHarbor() {
    return {
      level: 1,
      boatState: 'docked', // docked | departing | in_transit | returning
      boatGy: 2.2,
      destIdx: 0,
      tripId: 'trip_init',
      crates: [],
      departAt: 0,
      arriveAt: 0,
      rewarded: false,
      completedTrips: 0
    };
  }

  function ensureHarborState() {
    if (!state.harbor || typeof state.harbor !== 'object') state.harbor = createDefaultHarbor();
    const hb = state.harbor;
    if (!Array.isArray(hb.crates) || hb.crates.length === 0) generateBoatOrder();
    if (hb.boatState === 'in_transit' && Date.now() >= hb.arriveAt) {
      hb.boatState = 'returning'; hb.boatGy = -3.6;
    }
  }

  function generateBoatOrder() {
    const hb = state.harbor;
    const boatCfg = HARBOR_CONFIG.boats[Math.min(hb.level - 1, HARBOR_CONFIG.boats.length - 1)];
    const pool = Object.values(ITEMS).filter(it =>
      isItemUnlocked(it.id) &&
      !['wood','stone','brick','nail','screw','plank','cement','toolbox','bolt','straw','veg_scrap','manure','fertilizer','feed','feed_poultry','feed_livestock','feed_aqua'].includes(it.id)
    );
    const crates = [];
    for (let i = 0; i < boatCfg.crates; i++) {
      const pick = pool[Math.floor(Math.random() * pool.length)] || ITEMS.wheat;
      const qty = pick.cat ? (3 + Math.floor(Math.random() * 3)) : (1 + Math.floor(Math.random() * 2));
      crates.push({ itemId: pick.id, qty, loaded: false });
    }
    hb.crates = crates;
    hb.tripId = 'trip_' + Date.now() + '_' + Math.random().toString(36).slice(2, 5);
    hb.rewarded = false;
  }

  function getHarborReward() {
    const hb = state.harbor;
    const dest = HARBOR_CONFIG.destinations[hb.destIdx % HARBOR_CONFIG.destinations.length];
    const boatCfg = HARBOR_CONFIG.boats[Math.min(hb.level - 1, HARBOR_CONFIG.boats.length - 1)];
    let coins = 0, xp = 0;
    (hb.crates || []).forEach(c => {
      const it = ITEMS[c.itemId]; if (!it) return;
      coins += it.basePrice * c.qty * dest.valMult * boatCfg.bonusMult;
      xp += Math.max(6, Math.round(it.basePrice * 0.45)) * c.qty;
    });
    return { coins: Math.round(coins), xp: Math.round(xp), rep: dest.rep, mat: dest.mat, matQty: hb.level };
  }

  function updateHarborBoat(dt, now) {
    if (!state.harbor) return;
    const hb = state.harbor;
    if (hb.boatState === 'departing') {
      hb.boatGy += dt * 2.4;
      const wp = gridToWorld(-2.0, hb.boatGy);
      if (Math.random() < dt * 8 && isWorldVisible(wp.x, wp.y, 100)) {
        emit('ring', wp.x, wp.y + 10, { size: 8, life: 0.9, color: 'rgba(224,242,254,0.75)' });
      }
      if (hb.boatGy >= 16.5) {
        hb.boatState = 'in_transit';
        const dest = HARBOR_CONFIG.destinations[hb.destIdx % HARBOR_CONFIG.destinations.length];
        const boatCfg = HARBOR_CONFIG.boats[Math.min(hb.level - 1, HARBOR_CONFIG.boats.length - 1)];
        hb.arriveAt = now + Math.round(boatCfg.transitSec * dest.timeMult * 1000);
        saveState();
      }
    } else if (hb.boatState === 'in_transit') {
      if (now >= hb.arriveAt) {
        hb.boatState = 'returning';
        hb.boatGy = -3.8;
        if (!hb.rewarded) {
          hb.rewarded = true;
          const rew = getHarborReward();
          addCoins(rew.coins); addXP(rew.xp); addReputation(rew.rep);
          addItem(rew.mat, rew.matQty);
          hb.completedTrips = (hb.completedTrips || 0) + 1;
          addMastery('trading', 6);
          SFX.coin();
          showToast(`⛵ Chuyến thuyền giao xong! +${rew.coins} Xu · +${rew.xp} XP · +${rew.matQty} ${ITEMS[rew.mat].name}`, 'levelup');
          pushNotif('orders', '⛵', `Thuyền hoàn thành chuyến hàng (+${rew.coins} Xu)!`);
          updateHUD(); saveState();
        }
      }
    } else if (hb.boatState === 'returning') {
      hb.boatGy += dt * 2.2;
      const wp = gridToWorld(-2.0, hb.boatGy);
      if (Math.random() < dt * 6 && isWorldVisible(wp.x, wp.y, 100)) {
        emit('ring', wp.x, wp.y + 10, { size: 7, life: 0.8, color: 'rgba(224,242,254,0.65)' });
      }
      if (hb.boatGy >= 2.2) {
        hb.boatGy = 2.2;
        hb.boatState = 'docked';
        generateBoatOrder();
        pushNotif('orders', '⛵', 'Thuyền đã cập bến với đơn hàng đường thủy mới!');
        saveState();
        if (activeModal === 'harbor') renderHarborModal();
      }
    }
    // Sync the boat building position smoothly along waterway!
    const boatB = BUILDINGS.find(b => b.id === 'boat');
    if (boatB) boatB.gy = hb.boatState === 'in_transit' ? -12 : hb.boatGy;
  }

  // Draw extra harbor pier details, loaded deck crates & seated boat captain
  function drawHarborEnhancements(nowMs) {
    if (!state.harbor) return;
    const hb = state.harbor;
    // Pier cargo staging crates on the wooden dock (upgradeable visual!)
    const dockP = gridToWorld(-0.35, 2.45);
    if (isWorldVisible(dockP.x, dockP.y, 120)) {
      ctx.fillStyle = '#b45309'; ctx.strokeStyle = '#78350f'; ctx.lineWidth = 1.4;
      for (let i = 0; i < Math.min(3, hb.level); i++) {
        roundRect(ctx, dockP.x - 16 + i * 11, dockP.y - 10 - (i % 2) * 3, 9, 9, 2); ctx.fill(); ctx.stroke();
      }
    }
    // Seated captain & loaded crates on boat deck when boat is visible
    if (hb.boatState !== 'in_transit') {
      const bp = gridToWorld(-2.0, hb.boatGy);
      if (isWorldVisible(bp.x, bp.y, 120)) {
        const bob = Math.sin(nowMs * 0.0026) * 3;
        const loadedCnt = (hb.crates || []).filter(c => c.loaded).length;
        // Loaded cargo crates on deck
        for (let i = 0; i < loadedCnt; i++) {
          ctx.fillStyle = '#d97706'; ctx.strokeStyle = '#78350f'; ctx.lineWidth = 1.2;
          roundRect(ctx, bp.x - 18 + i * 9, bp.y - 16 + bob, 8, 8, 2); ctx.fill(); ctx.stroke();
        }
        // Seated captain at helm (cap + head + navy tunic)
        ctx.fillStyle = '#1d4ed8'; ctx.beginPath(); ctx.arc(bp.x + 12, bp.y - 22 + bob, 4.5, Math.PI, 0); ctx.fill();
        ctx.fillStyle = '#fed7aa'; ctx.beginPath(); ctx.arc(bp.x + 12, bp.y - 27 + bob, 3.6, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#f8fafc'; ctx.beginPath(); ctx.arc(bp.x + 12, bp.y - 29 + bob, 3.8, Math.PI, 0); ctx.fill();
        // Fluttering pennant flag
        const fl = Math.sin(nowMs * 0.008) * 3;
        ctx.strokeStyle = '#78350f'; ctx.lineWidth = 1.6;
        ctx.beginPath(); ctx.moveTo(bp.x + 2, bp.y - 30 + bob); ctx.lineTo(bp.x + 2, bp.y - 50 + bob); ctx.stroke();
        ctx.fillStyle = hb.level >= 3 ? '#facc15' : '#ef4444';
        ctx.beginPath(); ctx.moveTo(bp.x + 2, bp.y - 50 + bob); ctx.lineTo(bp.x + 14, bp.y - 46 + bob + fl); ctx.lineTo(bp.x + 2, bp.y - 42 + bob); ctx.closePath(); ctx.fill();
      }
    }
  }

  function openHarborModal() {
    if (!state.sandboxUnlockAll && state.level < HARBOR_CONFIG.unlockLv) {
      SFX.error(); showToast(`Bến cảng & Giao thương đường thủy mở khóa ở Cấp ${HARBOR_CONFIG.unlockLv}!`, 'warn'); return;
    }
    ensureHarborState();
    activeModal = 'harbor'; document.querySelector('.modal-head').classList.remove('awning');
    modalTitle.textContent = '⛵ Bến Cảng & Giao Thương Đường Thủy';
    renderHarborModal(); modalBackdrop.classList.add('open');
  }

  function renderHarborModal() {
    ensureHarborState();
    const hb = state.harbor, now = Date.now();
    const boatCfg = HARBOR_CONFIG.boats[Math.min(hb.level - 1, HARBOR_CONFIG.boats.length - 1)];
    const dest = HARBOR_CONFIG.destinations[hb.destIdx % HARBOR_CONFIG.destinations.length];
    const rew = getHarborReward(), upCost = hb.level * 400;
    const allLoaded = (hb.crates || []).every(c => c.loaded);
    const stText = hb.boatState === 'docked' ? 'Đang neo đậu · Chờ nạp hàng'
      : hb.boatState === 'departing' ? 'Đang rời bến cảng...'
      : hb.boatState === 'in_transit' ? `Đang giao hàng tới ${dest.name} (${Math.max(1, Math.ceil((hb.arriveAt - now) / 1000))}s)`
      : 'Đang quay trở về cảng...';

    modalBody.innerHTML = `
      <div class="market-bar">
        <div>
          <strong style="font-size:13px">${boatCfg.name} (Cảng Cấp ${hb.level}/3)</strong>
          <div class="item-sub">${stText} · Đã hoàn thành: ${hb.completedTrips || 0} chuyến</div>
        </div>
        ${hb.level < 3 ? `<button class="btn-amber" id="btn-hb-up" type="button" ${state.coins >= upCost ? '' : 'disabled'}>Nâng cấp Cảng (${upCost}🪙)</button>` : '<span class="status-pill completed">Cảng tối đa</span>'}
      </div>
      <div class="filter-row">
        <span class="item-sub" style="font-weight:700">Điểm đến:</span>
        ${HARBOR_CONFIG.destinations.map((d, idx) => {
          const lk = !state.sandboxUnlockAll && state.level < d.unlockLv;
          return `<button type="button" class="chip-btn ${hb.destIdx === idx ? 'active' : ''} hb-dest-btn" data-di="${idx}" ${(lk || hb.boatState !== 'docked') ? 'disabled' : ''}>${d.name}${lk ? ` (Lv${d.unlockLv})` : ''}</button>`;
        }).join('')}
      </div>
      <div class="grid-cards">${(hb.crates || []).map((c, ci) => {
        const it = ITEMS[c.itemId], have = state.inv[c.itemId] || 0, can = !c.loaded && have >= c.qty && hb.boatState === 'docked';
        return `<div class="item-card" style="background:${c.loaded ? '#f0fdf4' : '#fff'};border-color:${c.loaded ? '#22c55e' : '#e7d3b7'}">
          <div class="item-card-top"><span>Thùng #${ci + 1}: ${it.name}</span><span>${c.loaded ? '✔ Đã nạp' : `${have}/${c.qty}`}</span></div>
          <div class="item-sub">Yêu cầu: <strong>×${c.qty} ${it.name}</strong></div>
          <button class="btn-primary hb-load-btn" type="button" data-ci="${ci}" ${can ? '' : 'disabled'}>${c.loaded ? 'Đã xếp lên thuyền' : 'Nạp vào thùng'}</button>
        </div>`;
      }).join('')}</div>
      <div class="market-bar">
        <div style="font-size:12.5px;font-weight:700">Phần thưởng chuyến: 🪙 ${rew.coins} · ⭐ ${rew.xp} XP · 🌟 +${rew.rep} Danh tiếng · +${rew.matQty} ${ITEMS[rew.mat].name}</div>
        <button class="btn-primary" id="btn-hb-depart" type="button" ${(allLoaded && hb.boatState === 'docked') ? '' : 'disabled'}>⛵ Khởi hành ngay</button>
      </div>`;

    modalBody.querySelectorAll('.hb-dest-btn').forEach(b => b.addEventListener('click', () => {
      if (hb.boatState !== 'docked') return;
      hb.destIdx = Number(b.dataset.di); saveState(); renderHarborModal();
    }));
    modalBody.querySelectorAll('.hb-load-btn').forEach(b => b.addEventListener('click', () => {
      const c = hb.crates[Number(b.dataset.ci)];
      if (!c || c.loaded || hb.boatState !== 'docked') return;
      if (!consumeItem(c.itemId, c.qty)) { showToast(`Thiếu ${ITEMS[c.itemId].name}!`, 'warn'); SFX.error(); return; }
      c.loaded = true; SFX.craft();
      spawnInternalCart(2.4, 1.6, -0.3, 2.4, 'cart'); // Visual dockhand cart from Barn to Pier!
      updateHUD(); saveState(); renderHarborModal();
    }));
    const dep = document.getElementById('btn-hb-depart');
    if (dep) dep.addEventListener('click', () => {
      if (!allLoaded || hb.boatState !== 'docked') return;
      hb.boatState = 'departing'; hb.departAt = Date.now();
      SFX.water(); showToast(`⛵ ${boatCfg.name} nhổ neo hướng tới ${dest.name}!`, 'good');
      saveState(); closeModal(); focusCameraOn(-1.5, 4.5, 0.92);
    });
    const upb = document.getElementById('btn-hb-up');
    if (upb) upb.addEventListener('click', () => {
      if (hb.level >= 3 || state.coins < upCost) return;
      state.coins -= upCost; hb.level += 1;
      if (hb.boatState === 'docked') generateBoatOrder();
      SFX.levelup(); showToast(`⛵ Nâng cấp Bến Cảng lên Cấp ${hb.level}!`, 'levelup'); updateHUD(); saveState(); renderHarborModal();
    });
  }

  // ==================== ĐỢT 5: MINIMAP, SCENIC MODE & CLEAN SCREENSHOT ====================
  let minimapOpen = false;
  function drawMinimap() {
    if (!minimapOpen) return;
    const mc = document.getElementById('minimap-canvas'); if (!mc) return;
    const mctx = mc.getContext('2d'), mw = mc.width, mh = mc.height;
    mctx.fillStyle = '#6db82f'; mctx.fillRect(0, 0, mw, mh);
    const mx = gx => ((gx + 4) / 38) * mw, my = gy => ((gy + 2) / 22) * mh;
    // River
    mctx.fillStyle = '#2F6F8F'; mctx.fillRect(0, 0, mx(-0.4), mh);
    // Locked land
    mctx.fillStyle = 'rgba(24,52,18,0.4)'; mctx.fillRect(mx(landMaxX()), my(0), mw - mx(landMaxX()), mh);
    // Main road
    mctx.fillStyle = '#b8603a'; mctx.fillRect(0, my(16.8), mw, 5);
    // Crops
    mctx.fillStyle = '#d97706';
    state.plots.forEach(p => mctx.fillRect(mx(p.gx), my(p.gy), 3.5, 3.5));
    // Buildings & Pens
    BUILDINGS.forEach(b => {
      mctx.fillStyle = b.isPen ? '#a16207' : b.isMachine ? '#dc2626' : b.isAqua ? '#38bdf8' : '#fef08a';
      mctx.fillRect(mx(b.gx) - 2, my(b.gy) - 2, 4.5, 4.5);
    });
    // Camera center indicator
    const cg = screenToGrid(W / 2, H / 2);
    mctx.strokeStyle = '#ffffff'; mctx.lineWidth = 1.6;
    mctx.strokeRect(mx(cg.gx) - 16, my(cg.gy) - 10, 32, 20);
  }

  function takeFarmScreenshot() {
    try {
      const link = document.createElement('a');
      link.download = `nong_trai_${Date.now()}.png`;
      link.href = canvas.toDataURL('image/png');
      link.click();
      showToast('Đã lưu ảnh chụp nông trại sạch (không logo/watermark)!', 'good');
    } catch (e) { showToast('Không thể chụp ảnh trên trình duyệt này.', 'warn'); }
  }

  // ==================== P0 REFACTORED 8-LAYER ISOMETRIC RENDER PIPELINE ====================
  const LAYER_FLAGS = {
    background: true, // Layer 0: Distant hills, cliff, far forest
    terrain:    true, // Layer 1: Continuous meadow gradient, multi-depth river, wild locked land
    roads:      true, // Layer 2a: Connected road network, dock, railway, custom paths
    plots:      true, // Layer 2b: Soil tiles & crops
    shadows:    true, // Layer 3: Unified dynamic contact shadows (no duplicate building shadows!)
    trees:      true, // Layer 4a: Trees & orchards
    buildings:  true, // Layer 4b: Buildings, pens, decorations, obstacles, irrigation
    actors:     true, // Layer 4c: Human NPCs, visitors & pets
    animals:    true, // Layer 4d: Livestock inside pens
    vehicles:   true, // Layer 4e: Delivery trucks, internal carts & harbor boat
    envfx:      true, // Layer 5: Water ripples, birds, bees, particles, night lights, weather/day-night
    badges:     true, // Layer 6: Action badges, floaters, fly items, signposts
    hud:        true  // Layer 7: HTML UI/HUD
  };

  // Optional dev-only URL layer filter (?dev=1&layers=background,terrain,...) for progressive verification
  if (IS_DEV_MODE) {
    try {
      const lp = new URLSearchParams(location.search).get('layers');
      if (lp) {
        const allow = new Set(lp.split(',').map(s => s.trim()));
        Object.keys(LAYER_FLAGS).forEach(k => { LAYER_FLAGS[k] = allow.has(k); });
        if (!LAYER_FLAGS.hud) document.body.classList.add('scenic-mode');
      }
    } catch (e) {}
  }

  let _perfFps = 60, _perfDrawCount = 0, _fpsAccum = 0, _fpsFrames = 0;

  // PHASE B — 6-VARIANT TEXTURED ISOMETRIC GRASS TILE ATLAS (128x64 design -> 66x33 runtime)
  const GRASS_TILES_6 = (() => {
    const palettes = [
      ['#84cf3d', '#7dc837', '#8bd644'], // 0: sunlit meadow
      ['#80cb39', '#79c433', '#87d240'], // 1: lush mid-grass
      ['#87d240', '#80cb39', '#8fd947'], // 2: golden-hour bright grass
      ['#7cc736', '#76c130', '#83ce3c'], // 3: rich clover shade
      ['#83ce3c', '#7cc736', '#8ad543'], // 4: wildflower meadow
      ['#7fc938', '#78c332', '#86d03f'], // 5: soft hill grass
    ];
    return palettes.map((pal, idx) => {
      const c = document.createElement('canvas');
      c.width = 132; c.height = 68;
      const g = c.getContext('2d');
      const cx = 66, cy = 34, hw = 65.5, hh = 33.2;
      g.save();
      g.beginPath();
      g.moveTo(cx, cy - hh); g.lineTo(cx + hw, cy); g.lineTo(cx, cy + hh); g.lineTo(cx - hw, cy);
      g.closePath(); g.clip();
      // Painterly top-left sunlit gradient
      const grd = g.createLinearGradient(0, 0, 132, 68);
      grd.addColorStop(0, pal[2]); grd.addColorStop(0.55, pal[0]); grd.addColorStop(1, pal[1]);
      g.fillStyle = grd; g.fillRect(0, 0, 132, 68);
      // Soft organic dapple patches
      for (let i = 0; i < 6; i++) {
        const s = Math.sin((idx + 1) * 19.7 + i * 7.3);
        const px = 28 + ((i * 23 + idx * 17) % 76), py = 18 + ((i * 11 + idx * 13) % 32);
        g.fillStyle = (i % 2 === 0) ? 'rgba(255,250,190,0.11)' : 'rgba(42,96,24,0.09)';
        g.beginPath(); g.ellipse(px, py, 14 + Math.abs(s) * 10, 6 + Math.abs(s) * 4, 0, 0, Math.PI * 2); g.fill();
      }
      // Fine grass tuft strokes
      g.strokeStyle = 'rgba(65,128,28,0.28)'; g.lineWidth = 1.4; g.lineCap = 'round';
      for (let i = 0; i < 7; i++) {
        const gx0 = 26 + ((i * 19 + idx * 29) % 80), gy0 = 20 + ((i * 13 + idx * 7) % 28);
        g.beginPath(); g.moveTo(gx0, gy0); g.lineTo(gx0 - 2.5, gy0 - 5);
        g.moveTo(gx0 + 3, gy0 + 1); g.lineTo(gx0 + 5, gy0 - 4); g.stroke();
      }
      // Subtle tiny wildflowers on variant 2 & 4
      if (idx === 2 || idx === 4) {
        const cols = ['#fef08a', '#ffffff', '#fbcfe8'];
        for (let i = 0; i < 4; i++) {
          const fx = 34 + ((i * 27 + idx * 11) % 64), fy = 22 + ((i * 9 + idx * 5) % 22);
          g.fillStyle = cols[(i + idx) % cols.length];
          g.beginPath(); g.arc(fx, fy, 2.0, 0, Math.PI * 2); g.fill();
        }
      }
      g.restore();
      return c;
    });
  })();

  function grassTileVariant(gx, gy) {
    const h = Math.abs(Math.imul(gx * 374761393 + gy * 668265263, 1274126177));
    return (h >>> 12) % 6;
  }

  // Natural curving river shoreline offset (in grid X)
  function riverShoreX(gy) {
    return -0.55 + Math.sin(gy * 0.34 + 0.6) * 0.42 + Math.cos(gy * 0.19) * 0.22;
  }

  // LAYER 0 — DISTANT SCENERY (Rolling sunlit hills, sandstone cliff & 3-species forest)
  function drawLayer0_Background(nowMs) {
    if (!LAYER_FLAGS.background) return;
    // Rolling sunlit distant hills (warm gradient, zero flat color)
    const hA = gridToWorld(-10, -8), hB = gridToWorld(42, 26);
    const bgGrad = ctx.createLinearGradient(hA.x, hA.y, hB.x, hB.y);
    bgGrad.addColorStop(0, '#9cd950');
    bgGrad.addColorStop(0.45, '#76bf33');
    bgGrad.addColorStop(1, '#5ca324');
    drawIsoPoly([[-10, -8], [46, -8], [46, 28], [-10, 28]], bgGrad);
    drawIsoPoly([[1.0, -7.2], [40, -7.2], [40, -3.0], [1.0, -3.0]], '#63ad29');
    drawIsoPoly([[2.6, -4.4], [37.0, -4.4], [37.0, -0.3], [2.6, -0.3]], '#549e26');

    // Warm terraced cliff along northern rim
    for (let cx = 2.6; cx < 35.5; cx += 1.2) {
      const pL = gridToWorld(cx, -0.25), pR = gridToWorld(cx + 1.2, -0.25);
      if (!isWorldVisible(pL.x, pL.y, 130)) continue;
      const h1 = 40 + Math.sin(cx * 2.1) * 8, h2 = 40 + Math.sin((cx + 1.2) * 2.1) * 8;
      ctx.beginPath(); ctx.moveTo(pL.x, pL.y); ctx.lineTo(pR.x, pR.y); ctx.lineTo(pR.x, pR.y - h2); ctx.lineTo(pL.x, pL.y - h1); ctx.closePath();
      ctx.fillStyle = (Math.floor(cx) % 2 === 0) ? '#e6c58b' : '#d5a96c'; ctx.fill();
      ctx.strokeStyle = '#b4844e'; ctx.lineWidth = 0.85; ctx.stroke();
      ctx.beginPath(); ctx.moveTo(pL.x, pL.y - h1); ctx.lineTo(pR.x, pR.y - h2); ctx.lineTo(pR.x + 12, pR.y - h2 - 14); ctx.lineTo(pL.x + 12, pL.y - h1 - 14); ctx.closePath();
      ctx.fillStyle = '#6ec236'; ctx.fill();
    }

    // 3-species peripheral forest along northern crest (tree_oak, tree_maple, tree_pine)
    const windMult = (typeof WEATHER !== 'undefined' && state.settings && state.settings.weatherFx) ? WEATHER.current().wind : 1;
    const species = ['tree_oak', 'tree_pine', 'tree_oak', 'tree_maple', 'tree_pine'];
    for (let idx = 0, fx = 3.0; fx < 34.8; fx += 1.32, idx++) {
      const fp = gridToWorld(fx, -1.65);
      if (!isWorldVisible(fp.x, fp.y, 120)) continue;
      const spKey = species[idx % species.length];
      const fsz = (spKey === 'tree_pine' ? 76 : 82) + ((idx % 3) * 7);
      const foff = Math.sin(fx * 3.1) * 5;
      drawSprite(spKey, fp.x + foff, fp.y - 14, fsz, 0.88, (idx % 2 ? 1 : -1), 1, Math.sin(nowMs * 0.002 + fx) * 0.015 * windMult, false);
    }
  }

  // LAYER 1 — 6-VARIANT TILE-BASED TERRAIN & CURVING MULTI-DEPTH RIVER
  function drawLayer1_Terrain(nowMs) {
    if (!LAYER_FLAGS.terrain) return;
    const maxLand = LAND_TIERS[LAND_TIERS.length - 1].maxX;
    const curX = landMaxX();

    // Base meadow seamless 6-variant isometric grass tiles (expandable grid)
    for (let gy = 0; gy <= 16; gy++) {
      for (let gx = 0; gx < Math.ceil(maxLand); gx++) {
        const p = gridToWorld(gx + 0.5, gy + 0.5);
        if (!isWorldVisible(p.x, p.y, 76)) continue;
        const tileImg = GRASS_TILES_6[grassTileVariant(gx, gy)];
        ctx.drawImage(tileImg, p.x - TW * 0.52, p.y - TH * 0.52, TW * 1.04, TH * 1.04);
      }
    }

    // Subtle natural shade tint on not-yet-unlocked eastern meadow (no harsh dark box, no Lv clutter!)
    if (curX < maxLand) {
      drawIsoPoly([[curX, 0.0], [maxLand, 0.0], [maxLand, LAND_MAX_Y], [curX, LAND_MAX_Y]], 'rgba(40, 88, 22, 0.14)');
      ctx.save(); ctx.setLineDash([6, 8]); ctx.strokeStyle = 'rgba(255,252,235,0.42)'; ctx.lineWidth = 1.4;
      const a = gridToWorld(curX, 0.2), c = gridToWorld(curX, LAND_MAX_Y);
      ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(c.x, c.y); ctx.stroke();
      ctx.restore();
    }

    // Curving Multi-Depth Turquoise River with sandy/grassy embankment & animated shore foam
    const rLeft = gridToWorld(-7.0, 5), rRight = gridToWorld(0.0, 5);
    const riverGrad = ctx.createLinearGradient(rLeft.x, rLeft.y, rRight.x, rRight.y);
    riverGrad.addColorStop(0, '#184e6e');
    riverGrad.addColorStop(0.52, '#28779c');
    riverGrad.addColorStop(0.84, '#41a7c4');
    riverGrad.addColorStop(1, '#73d4df');

    ctx.beginPath();
    const ySteps = [];
    for (let gy = -6.5; gy <= 17.5; gy += 0.5) ySteps.push(gy);
    const pStart = gridToWorld(-7.5, ySteps[0]);
    ctx.moveTo(pStart.x, pStart.y);
    for (let i = 0; i < ySteps.length; i++) {
      const sp = gridToWorld(riverShoreX(ySteps[i]), ySteps[i]);
      ctx.lineTo(sp.x, sp.y);
    }
    const pEnd = gridToWorld(-7.5, ySteps[ySteps.length - 1]);
    ctx.lineTo(pEnd.x, pEnd.y);
    ctx.closePath();
    ctx.fillStyle = riverGrad;
    ctx.fill();

    // Soft curved grassy bank lip & warm sandy shore edge
    ctx.save();
    ctx.beginPath();
    for (let i = 0; i < ySteps.length; i++) {
      const sp = gridToWorld(riverShoreX(ySteps[i]), ySteps[i]);
      if (i === 0) ctx.moveTo(sp.x, sp.y); else ctx.lineTo(sp.x, sp.y);
    }
    ctx.strokeStyle = '#d7c294'; ctx.lineWidth = 6.5; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.stroke();
    ctx.strokeStyle = '#53a830'; ctx.lineWidth = 3.2; ctx.stroke();
    // Animated gentle white shore foam
    const foamOff = Math.sin(nowMs * 0.0028) * 2.5;
    ctx.beginPath();
    for (let i = 0; i < ySteps.length; i++) {
      const sp = gridToWorld(riverShoreX(ySteps[i]) - 0.16, ySteps[i]);
      if (i === 0) ctx.moveTo(sp.x - foamOff, sp.y); else ctx.lineTo(sp.x - foamOff, sp.y);
    }
    ctx.strokeStyle = 'rgba(255,255,255,0.48)'; ctx.lineWidth = 2.2; ctx.setLineDash([12, 16]); ctx.stroke();
    ctx.restore();

    // Independent scenic props (bushes, wildflowers, mossy rocks) placed cleanly without blocking paths
    const scenicProps = [
      { sprite: 'bush_flower', gx: 0.4, gy: 5.8, w: 40 },
      { sprite: 'rock_cluster', gx: 0.3, gy: 9.2, w: 42 },
      { sprite: 'flower_cluster', gx: 1.4, gy: 13.8, w: 34 },
      { sprite: 'flower_cluster', gx: 12.2, gy: 6.4, w: 32 },
      { sprite: 'bush_flower', gx: 21.8, gy: 7.4, w: 42 },
      { sprite: 'rock_cluster', gx: 22.8, gy: 11.4, w: 48 },
      { sprite: 'bush_flower', gx: 22.6, gy: 14.8, w: 44 },
      { sprite: 'flower_cluster', gx: 20.6, gy: 1.2, w: 34 },
    ];
    scenicProps.forEach(pr => {
      const pp = gridToWorld(pr.gx, pr.gy);
      if (isWorldVisible(pp.x, pp.y, 70)) drawSprite(pr.sprite, pp.x, pp.y, pr.w, 0.84, 1, 1, 0, false);
    });
  }

  // LAYER 2 — GROUND DETAILS (Connected Road Network, Dock, Railway, Custom Paths & Soil Plots)
  function drawLayer2_GroundDetails(now, nowMs) {
    if (LAYER_FLAGS.roads) {
      // Authentic Hay Day Warm Terracotta-Earth Country Road with soft sandy verge & subtle wagon ruts
      drawIsoPoly([[-4.5, 16.66], [36, 16.66], [36, 18.34], [-4.5, 18.34]], '#d6ae6c', '#b48a4c', 1.0);
      drawIsoPoly([[-4.5, 16.84], [36, 16.84], [36, 18.16], [-4.5, 18.16]], '#b96734', '#944d22', 1.3);
      const rdA = gridToWorld(-3.0, 17.32), rdB = gridToWorld(35.0, 17.32);
      const rdC = gridToWorld(-3.0, 17.68), rdD = gridToWorld(35.0, 17.68);
      ctx.save(); ctx.strokeStyle = 'rgba(245,205,145,0.28)'; ctx.lineWidth = 2.2;
      ctx.beginPath(); ctx.moveTo(rdA.x, rdA.y); ctx.lineTo(rdB.x, rdB.y); ctx.moveTo(rdC.x, rdC.y); ctx.lineTo(rdD.x, rdD.y); ctx.stroke(); ctx.restore();

      // Warm Hay Day sandy-ochre dirt farm paths
      drawIsoPoly([[4.3, 1.0], [5.3, 1.0], [5.3, 16.75], [4.3, 16.75]], '#d6ae6c', '#b98e4c', 0.9);
      drawIsoPoly([[1.8, 7.6], [19.8, 7.6], [19.8, 8.6], [1.8, 8.6]], '#d6ae6c', '#b98e4c', 0.9);
      drawIsoPoly([[9.05, 8.5], [9.95, 8.5], [9.95, 15.3], [9.05, 15.3]], '#dfbc7d', '#c29b58', 0.8);
      drawIsoPoly([[12.85, 8.5], [13.55, 8.5], [13.55, 16.6], [12.85, 16.6]], '#dfbc7d', '#c29b58', 0.8);
      // Harbor stone/wood pier access road
      drawIsoPoly([[0.3, 2.0], [2.4, 2.0], [2.4, 2.9], [0.3, 2.9]], '#c9a374', '#9e7a4e', 1.1);

      // 3D Wooden Pier Dock & River Bridge (real transparent 3D sprites)
      const pierP = gridToWorld(-0.45, 2.45);
      if (isWorldVisible(pierP.x, pierP.y, 120)) drawSprite('pier_wood', pierP.x, pierP.y + 12, 118, 0.72, 1, 1, 0, false);
      const brP = gridToWorld(-1.15, 16.9);
      if (isWorldVisible(brP.x, brP.y, 120)) drawSprite('bridge_wood', brP.x, brP.y + 8, 112, 0.72, 1, 1, 0, false);

      // Railway tracks in foreground
      const r1 = gridToWorld(-2.0, 19.0), r2 = gridToWorld(8.0, 19.0);
      ctx.strokeStyle = '#6b4c35'; ctx.lineWidth = 8; ctx.setLineDash([4, 6]);
      ctx.beginPath(); ctx.moveTo(r1.x, r1.y); ctx.lineTo(r2.x, r2.y); ctx.stroke();
      ctx.setLineDash([]);
      ctx.strokeStyle = '#94a3b8'; ctx.lineWidth = 1.8;
      ctx.beginPath(); ctx.moveTo(r1.x, r1.y - 3); ctx.lineTo(r2.x, r2.y - 3); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(r1.x, r1.y + 3); ctx.lineTo(r2.x, r2.y + 3); ctx.stroke();

      // Back fences framing crop clusters & barn hedge
      drawFence(6.85, 9.85, 9.0, 9.85, 'white');
      drawFence(10.0, 9.85, 12.15, 9.85, 'white');
      drawFence(6.85, 9.85, 6.85, 15.15, 'white');
      drawFence(1.2, 0.8, 3.6, 0.8, 'hedge');
      drawFence(1.2, 0.8, 1.2, 3.0, 'hedge');

      // Custom placed walkable path tiles
      (state.decorations || []).forEach(dec => {
        const meta = GAME_CONFIG.decorCatalog.find(d => d.id === dec.id);
        if (meta && meta.isPath) {
          drawIsoPoly([[dec.gx, dec.gy], [dec.gx + 1, dec.gy], [dec.gx + 1, dec.gy + 1], [dec.gx, dec.gy + 1]], meta.pathColor || '#d6b485', 'rgba(90,56,30,0.32)', 1.1);
        }
      });
    }
    if (LAYER_FLAGS.plots) drawCropsOnly(now, nowMs);
  }

  // Clean crop-only renderer (separated from paths so Layer 2a & 2b are independent!)
  function drawCropsOnly(now, nowMs) {
    state.plots.forEach(plot => {
      const p = gridToWorld(plot.gx + 0.5, plot.gy + 0.5);
      if (!isWorldVisible(p.x, p.y, 90)) return;
      const meta = plot.crop ? ITEMS[plot.crop] : null;
      const pct = plotProgress(plot);
      drawFlatSoil(plot, p, !!meta && plot.crop === 'rice' && pct < 1);
      if (hoveredPlotId === plot.id && !editMode && !placePreview) {
        ctx.strokeStyle = '#fef08a'; ctx.lineWidth = 2.2;
        ctx.beginPath(); ctx.moveTo(p.x, p.y - TH / 2); ctx.lineTo(p.x + TW / 2, p.y); ctx.lineTo(p.x, p.y + TH / 2); ctx.lineTo(p.x - TW / 2, p.y); ctx.closePath(); ctx.stroke();
      }
      if (!meta) ripeMap.set(plot.id, 0);
      if (meta) {
        if (pct >= 1) {
          const sway = Math.sin(nowMs * 0.0032 + plot.id) * 0.022;
          let rt = ripeMap.get(plot.id);
          if (rt === undefined) { rt = -1; ripeMap.set(plot.id, rt); }
          else if (rt === 0) { rt = nowMs; ripeMap.set(plot.id, rt); burst(p.x, p.y - 6, '#fde047', 6); }
          const since = rt > 0 ? (nowMs - rt) / 1000 : 9, pop = since < 0.7 ? 0.7 + 0.3 * easeOutElastic(since / 0.7) : 1;
          drawSprite('crop_' + plot.crop, p.x, p.y + TH * 0.50, TW * 1.06, 0.96, pop, pop, sway, false);
          const twk = (nowMs * 0.0013 + plot.id * 0.37) % 2.2;
          if (twk < 0.55 && LAYER_FLAGS.envfx) drawStar4(p.x + ((plot.id % 3) - 1) * 9, p.y - 10 - twk * 12, 3.6 * Math.sin(twk / 0.55 * Math.PI), '#fff7ae', 0.95);
        } else {
          ripeMap.set(plot.id, 0);
          // Draw crisp seeds & growing sprouts directly on the flat isometric soil tile (zero double-soil overlap!)
          (typeof drawCropGrowthStage5 === 'function' ? drawCropGrowthStage5(plot, p, pct, nowMs) : drawSprouts(plot, pct, nowMs));
          if (LAYER_FLAGS.badges && !document.body.classList.contains('scenic-mode')) {
            ctx.fillStyle = 'rgba(20,20,20,0.52)'; ctx.fillRect(p.x - 14, p.y + 6, 28, 3.2);
            ctx.fillStyle = plot.watered ? '#38bdf8' : '#4ade80'; ctx.fillRect(p.x - 14, p.y + 6, 28 * pct, 3.2);
            if (!plot.watered) {
              ctx.fillStyle = '#38bdf8';
              ctx.beginPath(); ctx.arc(p.x + 14, p.y - 6 + Math.sin(nowMs * 0.005 + plot.id) * 1.4, 3.2, 0, Math.PI * 2); ctx.fill();
            }
          }
        }
      }
    });
  }

  // LAYER 3 — GROUND SHADOWS (Subtle contact shadows for grounded feel without duplicating sprite shadows)
  function drawLayer3_Shadows() {
    if (!LAYER_FLAGS.shadows) return;
    ctx.fillStyle = 'rgba(24, 46, 12, 0.16)';
    if (LAYER_FLAGS.buildings) {
      BUILDINGS.forEach(b => {
        if (b.id === 'boat' || b.isAqua) return;
        const p = gridToWorld(b.gx, b.gy);
        if (!isWorldVisible(p.x, p.y, 120)) return;
        ctx.beginPath(); ctx.ellipse(p.x, p.y + 12, b.w * 0.36, b.w * 0.14, 0, 0, Math.PI * 2); ctx.fill();
      });
    }
    if (LAYER_FLAGS.trees) {
      TREES.forEach(t => {
        const p = gridToWorld(t.gx, t.gy);
        if (!isWorldVisible(p.x, p.y, 90)) return;
        ctx.beginPath(); ctx.ellipse(p.x, p.y + 5, t.s * 0.32, t.s * 0.13, 0, 0, Math.PI * 2); ctx.fill();
      });
    }
  }

  // LAYER 4 — ALL WORLD OBJECTS IN ONE UNIFIED ISOMETRIC DEPTH-SORT QUEUE!
  function drawLayer4_WorldObjects(nowMs) {
    const rightEdge = state.landExpanded ? 13.15 : 12.15;
    const renderList = [];
    if (LAYER_FLAGS.buildings) {
      BUILDINGS.forEach(b => {
        if (b.id === 'boat' && !LAYER_FLAGS.vehicles) return;
        renderList.push({ k: 'b', d: b.gx + b.gy, data: b });
      });
      (state.decorations || []).forEach(dec => {
        const m = GAME_CONFIG.decorCatalog.find(x => x.id === dec.id);
        if (m && !m.isPath) renderList.push({ k: 'dec', d: dec.gx + dec.gy, data: dec });
      });
      (state.obstacles || []).forEach(o => renderList.push({ k: 'obs', d: o.gx + o.gy, data: o }));
      (state.irrigation || []).forEach(ir => renderList.push({ k: 'ir', d: ir.gx + ir.gy, data: ir }));
      SURPRISES.forEach(s => renderList.push({ k: 'sur', d: s.gx + s.gy, data: s }));
    }
    if (LAYER_FLAGS.trees) {
      TREES.forEach(t => renderList.push({ k: 't', d: t.gx + t.gy, data: t }));
      (state.orchards || []).forEach(o => renderList.push({ k: 'orch', d: o.gx + o.gy, data: o }));
    }
    if (LAYER_FLAGS.actors) {
      ACTORS.forEach(a => renderList.push({ k: 'a', d: a.gx + a.gy, data: a }));
      VISITORS.forEach(v => renderList.push({ k: 'v', d: v.gx + v.gy, data: v }));
    }
    if (LAYER_FLAGS.vehicles) {
      activeTrucks.forEach(tr => renderList.push({ k: 'tr', d: tr.gx + tr.gy + 0.15, data: tr }));
      INTERNAL_CARTS.forEach(c => renderList.push({ k: 'cart', d: c.gx + c.gy, data: c }));
    }
    if (LAYER_FLAGS.roads) {
      // Per-tile fence segments so every segment depth-sorts accurately with crops & walking characters!
      for (let fx = 6.85; fx < rightEdge - 0.05; fx += 1.0) {
        const fx2 = Math.min(rightEdge, fx + 1.0);
        renderList.push({ k: 'f', d: (fx + fx2) / 2 + 15.15, data: [fx, 15.15, fx2, 15.15] });
      }
      for (let fy = 9.85; fy < 15.10; fy += 1.0) {
        const fy2 = Math.min(15.15, fy + 1.0);
        renderList.push({ k: 'f', d: rightEdge + (fy + fy2) / 2, data: [rightEdge, fy, rightEdge, fy2] });
      }
    }

    renderList.sort((a, b) => a.d - b.d);
    _perfDrawCount = renderList.length;

    const windMult = (typeof WEATHER !== 'undefined' && state.settings && state.settings.weatherFx) ? WEATHER.current().wind : 1;
    for (let i = 0; i < renderList.length; i++) {
      const it = renderList[i];
      ctx.save();
      if (it.k === 't') {
        const tp = gridToWorld(it.data.gx, it.data.gy);
        if (isWorldVisible(tp.x, tp.y, 110)) drawSprite('tree', tp.x, tp.y + 4, it.data.s, 0.88, 1, 1, Math.sin(nowMs * 0.002 + it.data.gx) * 0.02 * windMult, false);
      } else if (it.k === 'b') {
        if (drag && drag.kind === 'building' && drag.item === it.data) ctx.globalAlpha = drag.valid ? 0.95 : 0.6;
        drawBuildingItemClean(it.data, nowMs);
        drawBuildingTierCrest(it.data, gridToWorld(it.data.gx, it.data.gy));
        if (it.data.id === 'boat') drawHarborEnhancements(nowMs);
      } else if (it.k === 'dec') {
        if (drag && drag.kind === 'decor' && drag.item === it.data) ctx.globalAlpha = drag.valid ? 0.95 : 0.6;
        drawCustomDecoration(it.data, nowMs);
      } else if (it.k === 'obs') {
        drawSingleObstacle(it.data, nowMs);
      } else if (it.k === 'ir') {
        drawSingleIrrigation(it.data, nowMs);
      } else if (it.k === 'sur') {
        drawSingleSurprise(it.data, nowMs);
      } else if (it.k === 'orch') {
        drawOrchardTree(it.data, nowMs);
      } else if (it.k === 'a') {
        drawActor(it.data, gridToWorld(it.data.gx, it.data.gy), nowMs);
      } else if (it.k === 'v') {
        drawVisitor(it.data, nowMs);
      } else if (it.k === 'tr') {
        drawMiniDeliveryTruck(it.data, nowMs);
      } else if (it.k === 'cart') {
        drawInternalCart(it.data);
      } else if (it.k === 'f') {
        drawFence(it.data[0], it.data[1], it.data[2], it.data[3], 'white');
      }
      ctx.restore();
    }
  }

  // Clean building draw without duplicate shadow (shadows handled once in Layer 3!)
  function drawBuildingItemClean(b, nowMs) {
    if (b.isPen) {
      const p = gridToWorld(b.gx, b.gy);
      if (!isWorldVisible(p.x, p.y, 130)) return;
      const locked = getBuildingUnlockInfo(b.id);
      if (locked) ctx.globalAlpha = 0.76;
      // Draw clean empty pen sprite (trees & pens untouched)
      drawSprite(b.sprite, p.x, p.y + 14, b.w, b.ay, 1, 1, 0, false);
      // Draw extra-hilarious & expressive live animated CRITTERS
      if (LAYER_FLAGS.animals) {
        const list = CRITTERS[b.id];
        const pa = state.penAnimals && state.penAnimals[b.id];
        const readyCnt = pa ? pa.animals.filter(x => x.state === 'ready').length : 0;
        const hungryCnt = pa ? pa.animals.filter(x => x.state === 'hungry').length : 0;
        const penMood = readyCnt > 0 ? 'ready' : (hungryCnt > 0 ? 'hungry' : 'producing');
        if (list) {
          const tt = nowMs * 0.001, kind = b.penMeta ? b.penMeta.kind : 'pig', gait = GAIT[kind] || GAIT.pig;
          const funnyLines = {
            chicken: { hungry: 'Đói xỉu!', ready: 'Hốt trứng lẹ!', producing: 'Cục tác~' },
            cow:     { hungry: 'Cho cỏ đê!', ready: 'Căng sữa rồi!', producing: 'Nhóp nhép~' },
            pig:     { hungry: 'Bụng réo!', ready: 'Mũm mĩm quá!', producing: 'Ủn ỉn~' },
            sheep:   { hungry: 'Xỉu ngang!', ready: 'Nóng lông quá!', producing: 'Be be~' },
            goat:    { hungry: 'Cứu đói!', ready: 'Sữa tới rồi!', producing: 'Măm măm~' },
            duck:    { hungry: 'Khát quá!', ready: 'Trứng nổi kìa!', producing: 'Quạc quạc!' }
          };
          list.slice().sort((x, y) => (x.u + x.v) - (y.u + y.v)).forEach((a, idx) => {
            const cfg = a.cfg, ph = a.phase || 0, f = a.face || 1;
            const sx0 = p.x + (a.u - a.v) * TW / 2, sy0 = p.y - 2 + (a.u + a.v) * TH / 2;
            const sp01 = clamp01((a.sp || 0) / (cfg.spd || 0.4));
            let col = 0, lift = 0, rot = 0, sqx = 1, sqy = 1;
            const comicCycle = (tt * 0.45 + ph + idx * 1.7) % 6.0;
            const isBoing = comicCycle > 5.15;

            if (cfg.swim) {
              col = Math.floor(nowMs / 340 + ph) % 2;
              lift = Math.sin(tt * 3.0 + ph) * 1.5;
              // Hilarious duck spin-splash every few seconds!
              rot = isBoing ? Math.sin((comicCycle - 5.15) * 14) * 0.35 : Math.sin(tt * 2.0 + ph) * 0.05;
              if (isBoing) { sqx = 1.12; sqy = 0.90; }
              const rip = (tt * 0.8 + ph) % 1;
              ctx.save();
              ctx.strokeStyle = `rgba(255,255,255,${(1 - rip) * 0.42})`;
              ctx.lineWidth = isBoing ? 1.6 : 1.0;
              ctx.beginPath(); ctx.ellipse(sx0, sy0 + 3, 6 + rip * (isBoing ? 15 : 10), 3 + rip * (isBoing ? 7.5 : 5), 0, 0, Math.PI * 2); ctx.stroke();
              ctx.restore();
            } else {
              const fixed = cfg.fixedCol !== undefined;
              if (!locked && penMood === 'hungry' && idx % 2 === 0 && comicCycle < 3.2) {
                // Hilarious dramatic faint/dramatic hungry flop (like Hay Day fainting chickens/cows, even goofier!)
                col = fixed ? cfg.fixedCol : 3;
                rot = f * (0.42 + Math.sin(tt * 9 + ph) * 0.09); // dramatic tilt + shiver
                sqx = 1.14; sqy = 0.82 + Math.sin(tt * 10 + ph) * 0.04;
                lift = Math.abs(Math.sin(tt * 6 + ph)) * 1.2;
              } else if (!locked && penMood === 'ready') {
                // Chubby bouncy "ready to harvest!" comedy hop
                col = fixed ? cfg.fixedCol : 2;
                const hop = Math.abs(Math.sin(tt * 6.5 + ph));
                lift = hop * 6.5;
                sqx = 1.16 - hop * 0.12; sqy = 0.92 + hop * 0.16;
                rot = Math.sin(tt * 6.5 + ph) * 0.12;
              } else if (isBoing) {
                // Random goofy happy jump/wiggle
                col = fixed ? cfg.fixedCol : 2;
                const bWave = Math.sin((comicCycle - 5.15) * Math.PI / 0.85);
                lift = Math.max(0, bWave) * 8.5;
                sqx = 1 + bWave * 0.14; sqy = 1 - bWave * 0.10;
                rot = Math.sin(tt * 16 + ph) * 0.16;
              } else if (a.mode === 'walk') {
                const cyc = (a.stride || 0) * gait.fr, hop = Math.abs(Math.sin(cyc * Math.PI));
                col = fixed ? cfg.fixedCol : 0; lift = hop * (gait.amp + 1.4) * sp01;
                rot = Math.sin(cyc * Math.PI) * (gait.rot * 1.35) * sp01;
                sqy = 1 - gait.sq * 1.2 * (1 - hop) * sp01; sqx = 1 + gait.sq * 0.85 * (1 - hop) * sp01;
              } else if (a.mode === 'eat' || a.mode === 'drink') {
                col = fixed ? cfg.fixedCol : 1;
                rot = f * 0.11 * Math.abs(Math.sin(tt * 6.5 + ph));
                sqy = 1 - 0.06 * Math.abs(Math.sin(tt * 6.5 + ph));
              } else if (a.mode === 'rest') {
                col = fixed ? cfg.fixedCol : 3; sqy = fixed ? 0.85 : 1 + 0.035 * Math.sin(tt * 2.2 + ph);
              } else {
                col = fixed ? cfg.fixedCol : 0; sqy = 1 + 0.02 * Math.sin(tt * 2.5 + ph);
              }
            }
            if (a.turnT > 0) sqx *= 1 - 0.22 * Math.sin((1 - a.turnT / 0.16) * Math.PI);
            const paRec = (state.penAnimals && state.penAnimals[b.id] && state.penAnimals[b.id].animals) ? state.penAnimals[b.id].animals[a.idx || 0] : null;
            const gStage = paRec ? (paRec.growthStage || 'adult') : 'adult';
            if (gStage === 'baby' && SPRITE_DATA['baby_' + kind]) {
              const bHop = Math.abs(Math.sin(tt * 5.2 + ph)) * (a.mode === 'walk' ? 3.2 : 1.0);
              const bw = Math.round(cfg.w * 0.72);
              if (LAYER_FLAGS.shadows && !cfg.swim) { ctx.fillStyle = 'rgba(20,40,15,0.22)'; ctx.beginPath(); ctx.ellipse(sx0, sy0 + 2, bw * 0.34, bw * 0.16, 0, 0, Math.PI * 2); ctx.fill(); }
              drawSprite('baby_' + kind, sx0, sy0 - bHop, bw, 0.88, f * sqx, sqy, rot * 1.15, false);
            } else if (gStage === 'juvenile' && SPRITE_DATA['juv_' + kind]) {
              const jw = Math.round(cfg.w * 0.88);
              if (LAYER_FLAGS.shadows && !cfg.swim) { ctx.fillStyle = 'rgba(20,40,15,0.24)'; ctx.beginPath(); ctx.ellipse(sx0, sy0 + 2, jw * 0.36, jw * 0.17, 0, 0, Math.PI * 2); ctx.fill(); }
              drawSprite('juv_' + kind, sx0, sy0 - lift * 0.85, jw, 0.88, f * sqx, sqy, rot, false);
            } else {
              drawSheetFrame(cfg.sheet, cfg.row, col, sx0, sy0, cfg.w, { flip: f, lift, rot, sx: sqx, sy: sqy, ay: 0.86, shadow: LAYER_FLAGS.shadows && !cfg.swim });
            }

            // Subtle rotating funny mini-bubble on 1 animal per unlocked pen occasionally (keeps map clean & hilarious)
            if (!locked && idx === 0 && comicCycle > 4.65 && comicCycle < 5.75 && !document.body.classList.contains('scenic-mode')) {
              const line = (funnyLines[kind] && funnyLines[kind][penMood]) || 'Hihi!';
              ctx.save();
              ctx.font = '900 9.5px Inter, sans-serif';
              const tw = ctx.measureText(line).width + 12;
              const bx = sx0, by = sy0 - cfg.w * 0.72 - lift - 8;
              ctx.fillStyle = 'rgba(255,253,245,0.95)';
              ctx.strokeStyle = '#c99453'; ctx.lineWidth = 1.4;
              roundRect(ctx, bx - tw / 2, by - 10, tw, 18, 9); ctx.fill(); ctx.stroke();
              ctx.fillStyle = '#4a280f'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
              ctx.fillText(line, bx, by - 0.5);
              ctx.restore();
            }
          });
        }
      }
      if (locked) { ctx.globalAlpha = 1; drawLockSign(p.x, p.y - 34, locked.level); return; }
      return;
    }
    const p = gridToWorld(b.gx, b.gy);
    if (!isWorldVisible(p.x, p.y, 140)) return;
    const locked = getBuildingUnlockInfo(b.id);
    const isWorking = !locked && b.isMachine && state.machines[b.id] && state.machines[b.id].queue.length > 0;
    let sx = 1, sy = 1, dy = 0;
    if (isWorking) { const pulse = Math.sin(nowMs * 0.012) * 0.03; sx = 1 + pulse; sy = 1 - pulse; }
    if (b.bob) dy = Math.sin(nowMs * 0.0026) * 3;
    if (b.isMainTruck) dy += Math.sin(nowMs * 0.025) * 0.4;
    if (locked) ctx.globalAlpha = 0.76;
    if (b.animRow !== undefined && !['bakery','feedmill','boat'].includes(b.id)) {
      const f = (b.id === 'boat' || isWorking) ? (Math.floor(nowMs / 230) % 4) : 0;
      drawAnimFrame('machines', b.animRow, f, p.x, p.y + 18 + dy, b.w, b.ay, 1, false);
    } else {
      drawSprite(b.sprite, p.x, p.y + 14 + dy, b.w, b.ay, sx, sy, 0, false);
    }
    if (locked) { ctx.globalAlpha = 1; drawLockSign(p.x, p.y - 34, locked.level); return; }
    if (LAYER_FLAGS.envfx) {
      if (isWorking && b.chimney && Math.random() < 0.08) emit('smoke', p.x + 8, p.y - 54, { vx: 6 + Math.random() * 6, vy: -18, life: 1.6, size: 4.5, color: '#f1f5f9' });
      if (b.windmill) {
        ctx.save(); ctx.translate(p.x, p.y - 36); ctx.rotate(nowMs * 0.0014);
        ctx.strokeStyle = 'rgba(255,248,230,0.85)'; ctx.lineWidth = 2.4;
        for (let i = 0; i < 4; i++) { ctx.rotate(Math.PI / 2); ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, -16); ctx.stroke(); }
        ctx.restore();
      }
      if (b.aqua) {
        const aq = state.aquaculture[b.id], stage = aq ? aq.stage : 'ready';
        const rph = (nowMs * 0.0012 + b.gy) % 1;
        ctx.strokeStyle = `rgba(255,255,255,${(1 - rph) * 0.35})`; ctx.lineWidth = 1.2;
        ctx.beginPath(); ctx.ellipse(p.x, p.y - 5, 10 + rph * 25, 5 + rph * 12, 0, 0, Math.PI * 2); ctx.stroke();
        if (stage !== 'empty' && LAYER_FLAGS.animals) {
          const cnt = stage === 'stocked' ? 2 : (stage === 'growing' ? 3 + (aq.cap || 1) : 4 + (aq.cap || 1));
          const szScale = stage === 'stocked' ? 0.65 : (stage === 'growing' ? 0.88 : 1.15);
          for (let i = 0; i < cnt; i++) {
            const t = nowMs * 0.0019 + i * 1.45, ox = Math.cos(t) * (b.aqua === 'crab' ? 18 : 24), oy = Math.sin(t * (b.aqua === 'crab' ? 0.55 : 1.4)) * 9;
            ctx.fillStyle = b.aqua === 'fish' ? (i % 2 ? '#fb923c' : '#38bdf8') : (b.aqua === 'shrimp' ? '#fda4af' : '#ef4444');
            ctx.beginPath(); ctx.ellipse(p.x + ox, p.y - 6 + oy, 4.2 * szScale, 2.2 * szScale, 0, 0, Math.PI * 2); ctx.fill();
          }
        }
      }
      if (b.bees) {
        const flw = BUILDINGS.find(x => x.id === 'dec_flowers1');
        const fp = flw ? gridToWorld(flw.gx, flw.gy) : { x: p.x - 42, y: p.y + 18 };
        const beeTotal = Math.min(10, 4 + ((state.beekeeping && state.beekeeping.hives) || 1) * 2);
        for (let i = 0; i < beeTotal; i++) {
          const bee = BEES[i % BEES.length], cyc = ((nowMs * 0.00028 * bee.spd + i * 0.37) % 1), leg = cyc < 0.5 ? cyc * 2 : (1 - cyc) * 2;
          const bx = p.x + (fp.x - p.x) * leg + Math.sin(nowMs * 0.006 + i) * 7;
          const by = (p.y - 26) + ((fp.y - 12) - (p.y - 26)) * leg - Math.sin(leg * Math.PI) * 18;
          ctx.fillStyle = '#facc15'; ctx.beginPath(); ctx.ellipse(bx, by, 3, 1.9, 0, 0, Math.PI * 2); ctx.fill();
          ctx.fillStyle = '#1f2937'; ctx.fillRect(bx - 1, by - 1.6, 1.4, 3.2);
        }
      }
      if (b.waterJet) {
        for (let k = 0; k < 5; k++) {
          const ph = (((nowMs * 0.0022 + k * 0.2) % 1) + 1) % 1;
          ctx.fillStyle = `rgba(224,242,254,${(1 - ph) * 0.88})`;
          ctx.beginPath(); ctx.arc(p.x + Math.sin(ph * 6 + k) * 9, p.y - (b.waterJet === 'fountain' ? 32 : 24) - Math.sin(ph * Math.PI) * 14, 2.4, 0, Math.PI * 2); ctx.fill();
        }
      }
    }
  }

  // Single-entity helpers so obstacles, irrigation & surprises sort cleanly in Layer 4!
  function drawSingleObstacle(o, nowMs) {
    const p = gridToWorld(o.gx, o.gy); if (!isWorldVisible(p.x, p.y, 90)) return;
    const unlocked = (state.landTier || 0) >= o.tier;
    ctx.translate(p.x, p.y); ctx.globalAlpha = unlocked ? 1 : 0.78;
    if (o.kind === 'wild_tree') drawSprite('tree', 0, 4, 64, 0.88, 1, 1, Math.sin(nowMs * 0.002 + o.gx) * 0.02, false);
    else if (o.kind === 'rock') {
      ctx.fillStyle = '#64748b'; ctx.strokeStyle = '#334155'; ctx.lineWidth = 1.8;
      ctx.beginPath(); ctx.ellipse(0, -4, 17, 11, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#94a3b8'; ctx.beginPath(); ctx.ellipse(-4, -8, 8, 4.5, -0.3, 0, Math.PI * 2); ctx.fill();
    } else if (o.kind === 'stump') {
      ctx.fillStyle = '#78350f'; ctx.strokeStyle = '#451a03'; ctx.lineWidth = 1.8;
      roundRect(ctx, -11, -11, 22, 13, 5); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#d97706'; ctx.beginPath(); ctx.ellipse(0, -10, 11, 4.5, 0, 0, Math.PI * 2); ctx.fill();
    } else {
      ctx.fillStyle = '#15803d'; ctx.beginPath(); ctx.arc(-6, -5, 10, 0, Math.PI * 2); ctx.arc(6, -4, 9, 0, Math.PI * 2); ctx.arc(0, -10, 10, 0, Math.PI * 2); ctx.fill();
    }
  }
  function drawSingleIrrigation(ir, nowMs) {
    const p = gridToWorld(ir.gx, ir.gy); if (!isWorldVisible(p.x, p.y, 100)) return;
    ctx.translate(p.x, p.y); ctx.fillStyle = '#0284c7'; ctx.strokeStyle = '#e0f2fe'; ctx.lineWidth = 1.8;
    ctx.beginPath(); ctx.arc(0, -6, 8.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    if (ir.radius > 0 && LAYER_FLAGS.envfx) {
      const ang = nowMs * 0.008 + ir.gx; ctx.strokeStyle = 'rgba(125,211,252,0.75)'; ctx.lineWidth = 1.5;
      ctx.beginPath(); ctx.moveTo(0, -8); ctx.lineTo(Math.cos(ang) * 15, -12 + Math.sin(ang) * 7); ctx.stroke();
    }
  }
  function drawSingleSurprise(s, nowMs) {
    const p = gridToWorld(s.gx, s.gy); if (!isWorldVisible(p.x, p.y, 70)) return;
    const bob = Math.sin(nowMs * 0.005 + s.gx) * 3;
    ctx.translate(p.x, p.y - 6 + bob);
    ctx.fillStyle = 'rgba(253, 224, 71, 0.32)'; ctx.beginPath(); ctx.arc(0, 0, 16, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#fffbeb'; ctx.strokeStyle = '#d97706'; ctx.lineWidth = 1.8;
    ctx.beginPath(); ctx.arc(0, 0, 12, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.font = '14px sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(s.icon, 0, 1);
  }

  // LAYER 5 — ENVIRONMENTAL EFFECTS (River shimmer, birds, night lights, particles)
  function drawLayer5_EnvFX(dt, nowMs) {
    if (!LAYER_FLAGS.envfx) return;
    // Animated river ripples & flow streaks
    ctx.strokeStyle = 'rgba(255,255,255,0.28)'; ctx.lineWidth = 1.8; ctx.lineCap = 'round';
    for (let i = 0; i < 12; i++) {
      const gy = ((i * 1.45 + nowMs * 0.00045) % 16.5) - 0.5;
      const a = gridToWorld(-2.6 + (i % 3) * 0.8, gy), b = gridToWorld(-2.6 + (i % 3) * 0.8, gy + 0.8);
      if (!isWorldVisible(a.x, a.y, 80)) continue;
      ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
    }
    drawNightLights(nowMs);
    updateAndDrawBirds(dt, nowMs);
    drawParticles(dt);
  }

  // LAYER 6 — WORLD INTERACTION (Badges, Signposts, Edit/Placement Overlays, Floaters, Debug)
  function drawLayer6_Interaction(dt, now, nowMs) {
    if (editMode) drawEditOverlay();
    if (placePreview) drawPlacementPreview(nowMs);
    if (LAYER_FLAGS.badges) {
      drawLockedLandSignpostsOnly(nowMs);
      drawActionBadges(now, nowMs);
      drawFloaters(dt);
    }
    drawIsoDebugOverlay();
  }

  function drawLockedLandSignpostsOnly(nowMs) { /* Clean natural expansion border — no permanent Lv clutter on map */ }

  // ==================== ACTION BADGES (SKIP LOCKED BUILDINGS!) ====================
  const badgeFx = {};
  function drawActionBadges(now, nowMs) {
    if (document.body.classList.contains('scenic-mode')) return;
    BUILDINGS.forEach(b => {
      if (getBuildingUnlockInfo(b.id)) { delete badgeFx[b.id]; return; }
      const p = gridToWorld(b.gx, b.gy);
      if (!isWorldVisible(p.x, p.y, 110)) return;
      let txt = null, c1 = '#22c55e', c2 = '#15803d', ready = false, prog = null, badgeItemId = null, multiItems = null;
      if (b.isPen) {
        const pa = state.penAnimals[b.id];
        const readyCnt = pa ? pa.animals.filter(a => a.state === 'ready').length : 0;
        const prod = pa ? pa.animals.filter(a => a.state === 'producing') : [];
        if (readyCnt > 0) { txt = `×${readyCnt}`; ready = true; badgeItemId = b.penMeta.product; }
        else if (prod.length > 0) {
          const soonest = Math.min(...prod.map(a => a.readyAt || now));
          const left = Math.max(0, soonest - now);
          txt = `${Math.max(1, Math.ceil(left / 1000))}s`; prog = 1 - left / (b.penMeta.timeSec * 1000);
        }
      } else if (b.isAqua) {
        const aq = state.aquaculture[b.id];
        if (aq.stage === 'ready') { txt = `×${aq.cap * 2}`; ready = true; badgeItemId = aq.species[0]; }
        else if (aq.stage === 'growing') { const left = Math.max(0, aq.readyAt - now); txt = `${Math.max(1, Math.ceil(left / 1000))}s`; prog = 1 - left / ((aq.growSec || 16) * 1000); }
        else if (aq.stage === 'stocked') { txt = '🫧 Cho ăn'; ready = false; }
        else { txt = '+ Giống'; ready = false; }
      } else if (b.isMachine && state.machines[b.id]) {
        const m = state.machines[b.id];
        if (m.ready.length > 0) { txt = `×${m.ready.length}`; ready = true; badgeItemId = m.ready[0].id; if (m.ready.length >= 2) multiItems = m.ready.slice(0, 3).map(r => r.id); }
        else if (m.queue.length > 0) { const q = m.queue[0], left = q.finishAt - now; txt = `${Math.max(1, Math.ceil(left / 1000))}s`; prog = q.timeSec ? 1 - left / (q.timeSec * 1000) : null; }
      } else if (b.id === 'bee_hive') {
        const bk = state.beekeeping || { state: 'ready', readyAt: 0, hives: 1 };
        if (bk.state === 'ready') { txt = `×${bk.hives}`; ready = true; badgeItemId = 'honey'; }
        else { const left = Math.max(0, bk.readyAt - now); txt = `${Math.max(1, Math.ceil(left / 1000))}s`; prog = 1 - left / 18000; }
      } else if (b.id === 'shop') {
        const sold = state.myShop.filter(s => s && s.sold).length;
        if (sold > 0) { txt = `🪙${sold}`; ready = true; }
      } else if (b.isMainTruck) {
        const activeCnt = (state.deliveryQueue || []).filter(d => d.status === 'pending' || d.status === 'delivering').length;
        if (activeCnt > 0) { txt = `🚚${activeCnt}`; ready = false; }
      }
      if (!txt) { delete badgeFx[b.id]; return; }

      const baseY = p.y - (b.isPen ? 48 : 66), h = hashStr(b.id) % 628 / 100;
      const key = ready ? 'R' : 'P';
      let fx = badgeFx[b.id];
      if (!fx) fx = badgeFx[b.id] = { key, t0: nowMs };
      else if (fx.key !== key) {
        if (ready) {
          burst(p.x, baseY + 6, '#fde047', 9); SFX.ready();
          if (b.isMachine) showToast(`🏭 ${b.name} đã chế biến xong!`, 'harvest');
        }
        fx.key = key; fx.t0 = nowMs;
      }
      if (ready) { c1 = '#fbbf24'; c2 = '#d97706'; if (b.isAqua) { c1 = '#38bdf8'; c2 = '#0369a1'; } else if (b.isPen || b.id === 'bee_hive') { c1 = '#4ade80'; c2 = '#15803d'; } }
      else { c1 = b.isAqua ? '#38bdf8' : '#fbbf24'; c2 = b.isAqua ? '#0369a1' : '#b45309'; }

      const age = (nowMs - fx.t0) / 1000, sc = age < 0.55 ? easeOutElastic(age / 0.55) : 1;
      const bob = ready ? Math.sin(nowMs * 0.0048 + h) * 2.4 : Math.sin(nowMs * 0.002 + h) * 0.6;
      ctx.save(); ctx.translate(p.x, baseY + bob); ctx.scale(sc, sc);
      ctx.font = ready ? '900 12px Inter, sans-serif' : '800 10.5px Inter, sans-serif';
      const extraIco = (ready && multiItems) ? (multiItems.length * 22 + 6) : ((ready && badgeItemId) ? 20 : 0);
      const bw = (ready && multiItems) ? (multiItems.length * 24 + 12) : Math.max(38, ctx.measureText(txt).width + 16 + extraIco), bh = ready ? 28 : 20;
      if (ready) {
        // Township-style clean white rounded speech card with soft drop shadow
        ctx.save();
        ctx.shadowColor = 'rgba(20, 35, 25, 0.28)';
        ctx.shadowBlur = 7; ctx.shadowOffsetY = 3;
        ctx.fillStyle = 'rgba(255, 255, 255, 0.97)';
        roundRect(ctx, -bw / 2, 0, bw, bh, 11); ctx.fill();
        ctx.beginPath(); ctx.moveTo(-5, bh - 1); ctx.lineTo(5, bh - 1); ctx.lineTo(0, bh + 6); ctx.closePath(); ctx.fill();
        ctx.restore();
        roundRect(ctx, -bw / 2, 0, bw, bh, 11);
        ctx.lineWidth = 1.6; ctx.strokeStyle = 'rgba(217, 189, 145, 0.85)'; ctx.stroke();
        if (multiItems && multiItems.length >= 2) {
          multiItems.forEach((iid, idx) => {
            drawItemIcon(ctx, iid, -bw / 2 + 18 + idx * 24, bh / 2, 20);
          });
        } else if (badgeItemId) {
          drawItemIcon(ctx, badgeItemId, -bw / 2 + 15, bh / 2, 19);
          ctx.fillStyle = '#3b2612'; ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
          ctx.fillText(txt, -bw / 2 + 27, bh / 2 + 0.5);
        } else {
          ctx.fillStyle = '#3b2612'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
          ctx.fillText(txt, 0, bh / 2 + 0.5);
        }
      } else {
        // Compact dark-translucent timer / status pill (matches top-right HUD pills)
        ctx.fillStyle = 'rgba(22, 34, 48, 0.78)';
        roundRect(ctx, -bw / 2, 0, bw, bh, bh / 2); ctx.fill();
        ctx.beginPath(); ctx.moveTo(-4, bh - 1); ctx.lineTo(4, bh - 1); ctx.lineTo(0, bh + 4.5); ctx.closePath(); ctx.fill();
        if (prog !== null) {
          ctx.save(); roundRect(ctx, -bw / 2, 0, bw, bh, bh / 2); ctx.clip();
          ctx.fillStyle = 'rgba(74, 222, 128, 0.65)'; ctx.fillRect(-bw / 2, bh - 3.5, bw * clamp01(prog), 3.5); ctx.restore();
        }
        roundRect(ctx, -bw / 2, 0, bw, bh, bh / 2);
        ctx.lineWidth = 1.2; ctx.strokeStyle = 'rgba(255, 255, 255, 0.35)'; ctx.stroke();
        ctx.fillStyle = '#fff'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
        ctx.fillText(txt, 0, bh / 2 + 0.5);
      }
      ctx.restore();
    });
  }

  // ==================== CUSTOM DECORATIONS RENDERING ====================
  function drawCustomDecoration(dec, nowMs) {
    const meta = GAME_CONFIG.decorCatalog.find(d => d.id === dec.id);
    if (!meta || meta.isPath) return;
    const p = gridToWorld(dec.gx, dec.gy);
    if (!isWorldVisible(p.x, p.y, 110)) return;
    if (meta.isFence) {
      if (dec.flip === -1) drawFence(dec.gx, dec.gy - 0.5, dec.gx, dec.gy + 0.5, 'white');
      else drawFence(dec.gx - 0.5, dec.gy, dec.gx + 0.5, dec.gy, 'white');
      return;
    }
    const rot = dec.id === 'tree' ? Math.sin(nowMs * 0.002 + dec.gx) * 0.022 : 0;
    drawSprite(meta.sprite, p.x, p.y + 8, meta.w, meta.ay, dec.flip || 1, 1, rot, true);
    if (meta.glow) {
      ctx.fillStyle = `rgba(254,240,138,${0.18 + 0.06 * Math.sin(nowMs * 0.004)})`;
      ctx.beginPath(); ctx.arc(p.x, p.y - 24, 14, 0, Math.PI * 2); ctx.fill();
    }
    if (meta.waterJet) {
      for (let k = 0; k < 4; k++) {
        const ph = (((nowMs * 0.0022 + k * 0.25) % 1) + 1) % 1;
        ctx.fillStyle = `rgba(224,242,254,${(1 - ph) * 0.85})`;
        ctx.beginPath(); ctx.arc(p.x + Math.sin(ph * 6 + k) * 8, p.y - 28 - Math.sin(ph * Math.PI) * 13, 2.3, 0, Math.PI * 2); ctx.fill();
      }
    }
    if (meta.windmill) {
      ctx.save(); ctx.translate(p.x, p.y - 34); ctx.rotate(nowMs * 0.0014);
      ctx.strokeStyle = 'rgba(255,248,230,0.85)'; ctx.lineWidth = 2.2;
      for (let i = 0; i < 4; i++) { ctx.rotate(Math.PI / 2); ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, -15); ctx.stroke(); }
      ctx.restore();
    }
    if (editMode && selectedDecorUid === dec.uid) {
      ctx.strokeStyle = '#facc15'; ctx.lineWidth = 2.5;
      ctx.beginPath(); ctx.ellipse(p.x, p.y + 4, 24, 12, 0, 0, Math.PI * 2); ctx.stroke();
    }
  }

  // ==================== UNIFIED GAME LOOP ====================
  let lastT = performance.now();

  function updateLogic(now) {
    Object.keys(state.machines).forEach(k => {
      const m = state.machines[k];
      while (m.queue.length > 0 && now >= m.queue[0].finishAt) {
        const done = m.queue.shift();
        m.ready.push(done);
        if (m.queue.length > 0) m.queue[0].finishAt = now + m.queue[0].timeSec * 1000;
        saveState();
      }
    });
    LIVESTOCK_PENS.forEach(p => {
      const pa = state.penAnimals[p.id];
      if (!pa) return;
      let changed = false;
      pa.animals.forEach(a => {
        if (a.state === 'producing' && now >= a.readyAt) { a.state = 'ready'; changed = true; }
      });
      if (changed) { syncPenSummary(p.id); saveState(); if (activeModal === 'pen' && activePenId === p.id) renderPenModal(); }
    });
    Object.keys(state.aquaculture).forEach(k => {
      const aq = state.aquaculture[k];
      if (aq && aq.stage === 'growing' && now >= aq.readyAt) {
        aq.stage = 'ready'; saveState();
        if (activeModal === 'aqua' && activeAquaId === k) renderAquaModal();
      }
    });
    if (state.beekeeping && state.beekeeping.state === 'gathering' && now >= state.beekeeping.readyAt) {
      state.beekeeping.state = 'ready'; saveState();
      if (activeModal === 'bee') renderBeeModal();
    }
    // Timed order refresh after skipping an order
    let ordersChanged = false;
    state.orders = (state.orders || []).map(o => {
      if (o && o.cooldownUntil && now >= o.cooldownUntil) { ordersChanged = true; return generateOrder(); }
      return o;
    });
    if (ordersChanged) { saveState(); if (activeModal === 'truck') renderTruckModal(); }

    let shopChanged = false;
    state.myShop.forEach(sl => {
      if (sl && !sl.sold && now >= sl.buyAt) {
        sl.sold = true; shopChanged = true;
        showToast(`🔔 Đã bán ${sl.qty} ${ITEMS[sl.item].name} (+${sl.price} Xu)`, 'good'); SFX.coin();
      }
    });
    if (shopChanged) { saveState(); updateHUD(); if (activeModal === 'shop') renderShopModal(); }
  }

  let lastFrameRun = 0;
  function frame(nowMs) {
    requestAnimationFrame(frame);
    const cap = (state.settings && state.settings.fpsCap) || 60;
    if (cap <= 30 && nowMs - lastFrameRun < 31) return;
    lastFrameRun = nowMs;
    try { frameInner(nowMs); } catch (err) {
      console.error(err);
      for (let i = 0; i < 8; i++) ctx.restore();
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0); ctx.globalAlpha = 1;
    }
  }

  function frameInner(nowMs) {
    const dt = Math.min(0.05, Math.max(0.001, (nowMs - lastT) / 1000));
    lastT = nowMs;
    const now = Date.now();
    updateLogic(now);
    updateCropsGrowth(dt);
    updateCameraAnim(dt);
    updateCritters(dt);
    updateActors(dt);
    updateDeliveryTrucks(dt, now);
    DAY_CYCLE.t += dt;
    WEATHER.update(dt);
    updateVisitors(dt);
    updateSurprises(dt);
    updatePhase3Sim(dt, now);
    updateHarborBoat(dt, now);
    if (state.stats) state.stats.playTimeSec = (state.stats.playTimeSec || 0) + dt;

    // FPS meter for Dev Inspector
    _fpsAccum += dt; _fpsFrames++;
    if (_fpsAccum >= 0.5) { _perfFps = Math.round(_fpsFrames / _fpsAccum); _fpsAccum = 0; _fpsFrames = 0; }

    ctx.fillStyle = '#6cb62a';
    ctx.fillRect(0, 0, W, H);

    ctx.save();
    ctx.translate(W / 2, H / 2);
    ctx.scale(cam.zoom, cam.zoom);
    ctx.translate(-cam.x, -cam.y);

    // STRICT 8-LAYER ISOMETRIC RENDER PIPELINE (Layer 0 -> Layer 6; Layer 7 = DOM HUD)
    drawLayer0_Background(nowMs);
    drawLayer1_Terrain(nowMs);
    drawLayer2_GroundDetails(now, nowMs);
    drawLayer3_Shadows();
    drawLayer4_WorldObjects(nowMs);
    drawLayer5_EnvFX(dt, nowMs);
    drawLayer6_Interaction(dt, now, nowMs);

    ctx.restore();

    if (LAYER_FLAGS.envfx) WEATHER.drawScreenFX(nowMs);
    if (LAYER_FLAGS.badges) drawFlyItems(dt);
    updatePlotTooltip();
    drawMinimap();
  }

  // ==================== BUILD, DECORATE, PLACEMENT PREVIEW & PATHWAY GUARD ====================
  const LAND_TIERS = GAME_CONFIG.landTiers;
  const LAND_MAX_Y = 16.6;
  const FIXED_IDS = ['boat', 'dec_bridge'];
  const DEFAULT_POS = {};
  BUILDINGS.forEach(b => { DEFAULT_POS[b.id] = { gx: b.gx, gy: b.gy }; if (FIXED_IDS.includes(b.id)) b.fixed = true; });
  let editMode = false, drag = null, selectedDecorUid = null;
  let placePreview = null; // { type: 'plot'|'decor', id, name, cost, fromBag, gx, gy, flip, valid }

  function landMaxX() { return LAND_TIERS[Math.min(state.landTier || 0, LAND_TIERS.length - 1)].maxX; }
  function footprintHalf(b) { return b.fp || (b.isPen ? 1.2 : Math.max(0.2, b.w / 66 * 0.4)); }

  // Prevent blocking essential main avenues (vertical delivery boulevard & horizontal main road)
  function blocksEssentialPath(gx, gy, h) {
    if (gx + h > 4.45 && gx - h < 5.15 && gy + h > 8.6 && gy - h < 16.6) return true;
    if (gy + h > 7.75 && gy - h < 8.45 && gx + h > 4.2 && gx - h < 14.5) return true;
    return false;
  }

  function placementValidForRect(gx, gy, h, opts = {}) {
    if (gx < 0.6 || gy < 0.4 || gx > landMaxX() - 0.4 || gy > LAND_MAX_Y - 0.4) return false;
    if (!opts.allowPath && blocksEssentialPath(gx, gy, h * 0.7)) return false;
    for (const o of BUILDINGS) {
      if (o === opts.ignoreBuilding) continue;
      const s = h + footprintHalf(o);
      if (Math.abs(gx - o.gx) < s && Math.abs(gy - o.gy) < s) return false;
    }
    if (!opts.allowOnPlot) {
      for (const pl of state.plots) {
        if (pl === opts.ignorePlot) continue;
        if (Math.abs(gx - (pl.gx + 0.5)) < h + 0.45 && Math.abs(gy - (pl.gy + 0.5)) < h + 0.45) return false;
      }
    }
    if (!opts.allowOnDecor) {
      for (const d of (state.decorations || [])) {
        if (d === opts.ignoreDecor) continue;
        const m = GAME_CONFIG.decorCatalog.find(x => x.id === d.id);
        if (!m || m.isPath) continue;
        const dh = m.fp || 0.35;
        if (Math.abs(gx - d.gx) < h + dh && Math.abs(gy - d.gy) < h + dh) return false;
      }
    }
    return true;
  }

  function placementValid(b, gx, gy) {
    return placementValidForRect(gx, gy, footprintHalf(b), { ignoreBuilding: b });
  }
  function setBPos(b, gx, gy) { b.gx = gx; b.gy = gy; if (b.penMeta) { b.penMeta.gx = gx; b.penMeta.gy = gy; } }
  function applyLayout() { BUILDINGS.forEach(b => { const p = (state.layout && state.layout[b.id]) || DEFAULT_POS[b.id]; setBPos(b, p.gx, p.gy); }); }
  function validateLayout() {
    let ch = false;
    BUILDINGS.forEach(b => {
      if (state.layout[b.id] && !placementValid(b, b.gx, b.gy)) { delete state.layout[b.id]; const d = DEFAULT_POS[b.id]; setBPos(b, d.gx, d.gy); ch = true; }
    });
    if (ch) saveState();
  }

  function updateEditBarButtons() {
    const dec = (state.decorations || []).find(d => d.uid === selectedDecorUid);
    const meta = dec ? GAME_CONFIG.decorCatalog.find(x => x.id === dec.id) : null;
    document.getElementById('edit-rotate').style.display = (dec && meta && meta.rotatable) ? '' : 'none';
    document.getElementById('edit-stash').style.display = dec ? '' : 'none';
  }

  function setEditMode(on) {
    if (drag) cancelDrag();
    if (placePreview) cancelPlacementPreview();
    editMode = on; selectedDecorUid = null;
    document.body.classList.toggle('edit-mode', on);
    updateEditBarButtons();
    if (on) { closeModal(); showToast('🛠️ Kéo công trình, ô đất hoặc trang trí để dời. Ô xanh = hợp lệ, ô đỏ = vướng.', ''); }
    resetTouchState();
  }

  function startPlacementPreview(opts) {
    closeModal();
    if (editMode) setEditMode(false);
    const center = screenToGrid(W / 2, H / 2);
    const gx = Math.max(1.5, Math.min(landMaxX() - 1.5, Math.round(center.gx)));
    const gy = Math.max(1.5, Math.min(LAND_MAX_Y - 1.5, Math.round(center.gy)));
    placePreview = Object.assign({ gx, gy, flip: 1, valid: false }, opts);
    validatePlacementPreview();
    document.body.classList.add('place-mode');
    document.getElementById('place-hint').textContent = `🏗️ Đặt ${placePreview.name}${placePreview.fromBag ? ' (Từ kho)' : ` (🪙 ${placePreview.cost})`} — chạm vị trí xanh rồi bấm Đặt`;
    document.getElementById('place-rotate').style.display = placePreview.rotatable ? '' : 'none';
  }

  function validatePlacementPreview() {
    if (!placePreview) return;
    if (placePreview.type === 'plot') {
      placePreview.gx = Math.floor(placePreview.gx); placePreview.gy = Math.floor(placePreview.gy);
      placePreview.valid = placementValidForRect(placePreview.gx + 0.5, placePreview.gy + 0.5, 0.45, {});
    } else {
      const meta = GAME_CONFIG.decorCatalog.find(d => d.id === placePreview.id);
      const h = meta ? (meta.fp || 0.35) : 0.35;
      placePreview.valid = placementValidForRect(placePreview.gx, placePreview.gy, h, { allowPath: !!(meta && meta.isPath) });
    }
  }

  function confirmPlacementPreview() {
    if (!placePreview) return;
    validatePlacementPreview();
    if (!placePreview.valid) { showToast('Vị trí màu đỏ không hợp lệ (vướng công trình, lối đi chính hoặc ngoài đất đã mở)!', 'warn'); SFX.error(); return; }
    if (!placePreview.fromBag) {
      if (state.coins < placePreview.cost) { showToast('Không đủ Xu!', 'warn'); SFX.error(); return; }
      state.coins -= placePreview.cost;
    } else {
      const cur = state.decorBag[placePreview.id] || 0;
      if (cur <= 0) { cancelPlacementPreview(); return; }
      state.decorBag[placePreview.id] = Math.max(0, cur - 1);
    }
    if (placePreview.type === 'plot') {
      state.plots.push({ id: Date.now(), gx: placePreview.gx, gy: placePreview.gy, crop: null, plantedAt: 0, watered: false, growthSecAccum: 0 });
      showToast('🌱 Đã đặt thêm 1 ô đất trồng mới!', 'good');
    } else {
      state.decorations.push({ uid: 'd_' + Date.now() + '_' + Math.random().toString(36).slice(2, 5), id: placePreview.id, gx: placePreview.gx, gy: placePreview.gy, flip: placePreview.flip || 1 });
      recordStat('decorPlaced', 1); showToast(`✨ Đã đặt ${placePreview.name}!`, 'good');
    }
    SFX.plant();
    const wp = gridToWorld(placePreview.gx, placePreview.gy);
    burst(wp.x, wp.y, '#4ade80', 10);
    cancelPlacementPreview();
    updateHUD(); saveState();
  }

  function cancelPlacementPreview() {
    placePreview = null;
    document.body.classList.remove('place-mode');
  }

  function drawPlacementPreview(nowMs) {
    if (!placePreview) return;
    const ok = placePreview.valid;
    const fill = ok ? 'rgba(34,197,94,0.48)' : 'rgba(239,68,68,0.52)';
    const stroke = ok ? '#15803d' : '#b91c1c';
    if (placePreview.type === 'plot') {
      drawIsoPoly([[placePreview.gx, placePreview.gy], [placePreview.gx + 1, placePreview.gy], [placePreview.gx + 1, placePreview.gy + 1], [placePreview.gx, placePreview.gy + 1]], fill, stroke, 2.5);
    } else {
      const meta = GAME_CONFIG.decorCatalog.find(d => d.id === placePreview.id);
      const h = Math.max(0.45, (meta && meta.fp) || 0.45);
      drawIsoPoly([[placePreview.gx - h, placePreview.gy - h], [placePreview.gx + h, placePreview.gy - h], [placePreview.gx + h, placePreview.gy + h], [placePreview.gx - h, placePreview.gy + h]], fill, stroke, 2.5);
      ctx.globalAlpha = 0.85;
      drawCustomDecoration({ id: placePreview.id, gx: placePreview.gx, gy: placePreview.gy, flip: placePreview.flip }, nowMs);
      ctx.globalAlpha = 1;
    }
  }

  function hitRadius(b) { return b.radius || Math.max(22, b.w * 0.38); }
  function hitTestEditItem(sx, sy) {
    const w = screenToWorld(sx, sy);
    // 1. Check custom decorations
    for (let i = (state.decorations || []).length - 1; i >= 0; i--) {
      const dec = state.decorations[i];
      const dp = gridToWorld(dec.gx, dec.gy);
      if (Math.hypot(w.x - dp.x, w.y - (dp.y - 6)) < 28) return { kind: 'decor', item: dec };
    }
    // 2. Check buildings
    let best = null;
    BUILDINGS.forEach(b => {
      if (b.fixed) return;
      const bp = gridToWorld(b.gx, b.gy);
      if (Math.hypot(w.x - bp.x, w.y - (bp.y - 8)) < hitRadius(b) && (!best || b.gx + b.gy > best.gx + best.gy)) best = b;
    });
    if (best) return { kind: 'building', item: best };
    // 3. Check individual crop plots
    const pl = hitTestPlot(sx, sy);
    if (pl) return { kind: 'plot', item: pl };
    return null;
  }

  const snapHalf = v => Math.round(v * 2) / 2;
  function startDrag(hit, sx, sy) {
    const g = screenToGrid(sx, sy);
    const it = hit.item;
    selectedDecorUid = hit.kind === 'decor' ? it.uid : null;
    updateEditBarButtons();
    drag = { kind: hit.kind, item: it, ox: it.gx - g.gx, oy: it.gy - g.gy, sgx: it.gx, sgy: it.gy, valid: true };
    mode = 'drag'; didMove = true;
  }
  function updateDrag(sx, sy) {
    if (!drag) return;
    const g = screenToGrid(sx, sy);
    if (drag.kind === 'plot') {
      const nx = Math.floor(g.gx + drag.ox + 0.5), ny = Math.floor(g.gy + drag.oy + 0.5);
      drag.item.gx = nx; drag.item.gy = ny;
      drag.valid = placementValidForRect(nx + 0.5, ny + 0.5, 0.45, { ignorePlot: drag.item });
    } else if (drag.kind === 'decor') {
      const nx = snapHalf(g.gx + drag.ox), ny = snapHalf(g.gy + drag.oy);
      drag.item.gx = nx; drag.item.gy = ny;
      const m = GAME_CONFIG.decorCatalog.find(d => d.id === drag.item.id);
      drag.valid = placementValidForRect(nx, ny, (m && m.fp) || 0.35, { ignoreDecor: drag.item, allowPath: !!(m && m.isPath) });
    } else {
      const nx = snapHalf(g.gx + drag.ox), ny = snapHalf(g.gy + drag.oy);
      setBPos(drag.item, nx, ny);
      drag.valid = placementValid(drag.item, nx, ny);
    }
  }
  function cancelDrag() {
    if (!drag) return;
    const d = drag; drag = null;
    if (d.kind === 'building') setBPos(d.item, d.sgx, d.sgy);
    else { d.item.gx = d.sgx; d.item.gy = d.sgy; }
  }
  function endDrag() {
    const d = drag; drag = null;
    if (d) {
      if (d.valid) {
        if (d.item.gx !== d.sgx || d.item.gy !== d.sgy) {
          if (d.kind === 'building') state.layout[d.item.id] = { gx: d.item.gx, gy: d.item.gy };
          SFX.plant(); saveState();
        }
      } else {
        if (d.kind === 'building') setBPos(d.item, d.sgx, d.sgy);
        else { d.item.gx = d.sgx; d.item.gy = d.sgy; }
        showToast('Không đặt được ở đây (vướng công trình, lối đi chính hoặc ngoài đất đã mở).', 'warn'); SFX.error();
      }
    }
    mode = null; resetTouchState();
  }

  function drawLockedLand(nowMs) {
    const last = LAND_TIERS[LAND_TIERS.length - 1].maxX, cur = landMaxX(), t = state.landTier || 0;
    if (cur >= last) return;
    drawIsoPoly([[cur, 0.2], [last, 0.2], [last, LAND_MAX_Y], [cur, LAND_MAX_Y]], 'rgba(24,52,18,0.38)');
    ctx.save(); ctx.setLineDash([8, 6]); ctx.strokeStyle = 'rgba(255,255,255,0.72)'; ctx.lineWidth = 2.2;
    for (let i = t + 1; i < LAND_TIERS.length; i++) {
      const x = LAND_TIERS[i - 1].maxX, a = gridToWorld(x, 0.2), c = gridToWorld(x, LAND_MAX_Y);
      ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(c.x, c.y); ctx.stroke();
    }
    ctx.restore();
    for (let i = t + 1; i < LAND_TIERS.length; i++) {
      const tier = LAND_TIERS[i], cx = (LAND_TIERS[i - 1].maxX + tier.maxX) / 2, c = gridToWorld(cx, 8.4);
      if (!isWorldVisible(c.x, c.y, 160)) continue;
      const eligible = i === t + 1 && state.level >= tier.lvl;
      const pulse = eligible ? 1 + 0.04 * Math.sin(nowMs * 0.005) : 1;
      ctx.save(); ctx.translate(c.x, c.y); ctx.scale(pulse, pulse);
      if (document.body.classList.contains('scenic-mode')) { ctx.restore(); continue; }
      ctx.fillStyle = eligible ? 'rgba(22, 101, 52, 0.82)' : 'rgba(90, 56, 30, 0.72)';
      ctx.strokeStyle = eligible ? '#fde047' : 'rgba(245, 222, 179, 0.8)'; ctx.lineWidth = 1.8;
      roundRect(ctx, -56, -16, 112, 32, 10); ctx.fill(); ctx.stroke();
      ctx.font = '700 11.5px Inter, sans-serif'; ctx.textAlign = 'center'; ctx.fillStyle = '#fffaf0';
      ctx.fillText(eligible ? 'Mở rộng đất!' : `Mở ở Lv ${tier.lvl}`, 0, 4);
      ctx.restore();
    }
  }

  function hitTestLockedLand(sx, sy) {
    const g = screenToGrid(sx, sy);
    const cur = landMaxX(), last = LAND_TIERS[LAND_TIERS.length - 1].maxX;
    return g.gx >= cur && g.gx <= last && g.gy >= 0.2 && g.gy <= LAND_MAX_Y;
  }

  function drawEditOverlay() {
    const mx = landMaxX();
    ctx.strokeStyle = 'rgba(255,255,255,0.28)'; ctx.lineWidth = 1;
    ctx.beginPath();
    for (let x = 0; x <= mx + 0.01; x += 1) { const a = gridToWorld(x, 0.2), c = gridToWorld(x, LAND_MAX_Y); ctx.moveTo(a.x, a.y); ctx.lineTo(c.x, c.y); }
    for (let y = 0.2; y <= LAND_MAX_Y + 0.01; y += 1) { const a = gridToWorld(0, y), c = gridToWorld(mx, y); ctx.moveTo(a.x, a.y); ctx.lineTo(c.x, c.y); }
    ctx.stroke();
    // Show protected main avenues lightly so players know not to block roads
    drawIsoPoly([[4.45, 8.6], [5.15, 8.6], [5.15, 16.6], [4.45, 16.6]], 'rgba(250,204,21,0.12)');
    if (drag) {
      if (drag.kind === 'plot') {
        drawIsoPoly([[drag.item.gx, drag.item.gy], [drag.item.gx + 1, drag.item.gy], [drag.item.gx + 1, drag.item.gy + 1], [drag.item.gx, drag.item.gy + 1]],
          drag.valid ? 'rgba(34,197,94,0.5)' : 'rgba(239,68,68,0.55)', drag.valid ? '#16a34a' : '#b91c1c', 2.2);
      } else {
        const h = drag.kind === 'building' ? footprintHalf(drag.item) : 0.45;
        drawIsoPoly([[drag.item.gx - h, drag.item.gy - h], [drag.item.gx + h, drag.item.gy - h], [drag.item.gx + h, drag.item.gy + h], [drag.item.gx - h, drag.item.gy + h]],
          drag.valid ? 'rgba(34,197,94,0.5)' : 'rgba(239,68,68,0.55)', drag.valid ? '#16a34a' : '#b91c1c', 2.2);
      }
    }
  }

  // ==================== INTERACTIONS (SWIPE CROPS & SWIPE PENS + INSPECTORS) ====================
  let mode = null, panOrigin = { sx: 0, sy: 0, cx: 0, cy: 0 }, pinchOrigin = { dist: 1, zoom: 1, wx: 0, wy: 0 };
  let didMove = false, hoveredPlotId = null, swipedPlotIds = new Set(), swipedPenIds = new Set();

  function resetTouchState() { if (drag) cancelDrag(); mode = null; didMove = false; swipedPlotIds.clear(); swipedPenIds.clear(); }
  function hitTestPlot(sx, sy) {
    const { gx, gy } = screenToGrid(sx, sy);
    const fx = Math.floor(gx), fy = Math.floor(gy);
    return state.plots.find(p => p.gx === fx && p.gy === fy) || null;
  }
  function hitTestBuilding(sx, sy) {
    const w = screenToWorld(sx, sy);
    for (let i = BUILDINGS.length - 1; i >= 0; i--) {
      const b = BUILDINGS[i];
      if (!b.radius) continue;
      const bp = gridToWorld(b.gx, b.gy);
      if (Math.hypot(w.x - bp.x, w.y - (bp.y - 8)) < b.radius) return b;
    }
    return null;
  }

  function updatePlotTooltip() {
    const tt = document.getElementById('plot-tooltip');
    if (!tt) return;
    if (editMode || placePreview || activeModal || hoveredPlotId === null) { tt.classList.remove('show'); return; }
    const pl = state.plots.find(p => p.id === hoveredPlotId);
    if (!pl || !pl.crop || !ITEMS[pl.crop]) { tt.classList.remove('show'); return; }
    const meta = ITEMS[pl.crop], pct = plotProgress(pl);
    const wp = gridToWorld(pl.gx + 0.5, pl.gy + 0.5);
    const sx = (wp.x - cam.x) * cam.zoom + W / 2, sy = (wp.y - cam.y) * cam.zoom + H / 2;
    tt.style.left = `${sx}px`; tt.style.top = `${sy - 14}px`;
    tt.innerHTML = pct >= 1
      ? `${meta.icon} ${meta.name} · <span style="color:#4ade80">Chín rộ! Chạm để thu</span>`
      : `${meta.icon} ${meta.name} · ⏱ ${plotRemainingSec(pl)}s · ${pl.watered ? '<span style="color:#38bdf8">💧 Đã tưới</span>' : '<span style="color:#fde047">Cần tưới 💧</span>'}`;
    tt.classList.add('show');
  }

  function interactPlot(plot) {
    if (!plot) return;
    const now = Date.now(), p = gridToWorld(plot.gx + 0.5, plot.gy + 0.5);
    if (plot.crop) {
      const meta = ITEMS[plot.crop];
      const ready = plotProgress(plot) >= 1;
      if (ready) {
        if (!canAdd(plot.crop, 2)) { showToast('Kho Silo đã đầy! Sản phẩm không bị mất, hãy dọn kho.', 'warn'); SFX.error(); return; }
        state.inv[plot.crop] = (state.inv[plot.crop] || 0) + 2;
        addXP(meta.xp); recordStat('harvested', 1);
        const harvestedCrop = plot.crop;
        if (plot.fertilized && plot.watered) state.qualityBonus[harvestedCrop] = (state.qualityBonus[harvestedCrop] || 0) + 2;
        if (Math.random() < 0.35 && canAdd('straw', 1)) state.inv[Math.random() < 0.5 ? 'straw' : 'veg_scrap'] = (state.inv[Math.random() < 0.5 ? 'straw' : 'veg_scrap'] || 0) + 1;
        addMastery('farming', 1); spawnInternalCart(plot.gx + 0.5, plot.gy + 0.5, 2.2, 4.0, 'cart');
        plot.crop = null; plot.plantedAt = 0; plot.watered = false; plot.fertilized = false; plot.growthSecAccum = 0;
        SFX.harvest(); spawnItemGain(p.x, p.y - 12, harvestedCrop, 2, '#fef08a');
        if (Math.random() < 0.22 && canAdd('plank', 1)) {
          const d = Math.random() < 0.5 ? 'plank' : 'bolt';
          state.inv[d] = (state.inv[d] || 0) + 1;
          spawnItemGain(p.x, p.y - 34, d, 1, '#38bdf8');
        }
        updateHUD(); saveState();
      } else if (state.selectedTool === 'water') {
        if (plot.watered) { if (swipedPlotIds.size <= 1) showToast(`${meta.name} đã tưới rồi · Còn ${plotRemainingSec(plot)}s`, ''); return; }
        plot.watered = true; SFX.water();
        for (let k = 0; k < 6; k++) emit('drop', p.x + (Math.random() - 0.5) * 22, p.y - 12, { vx: (Math.random() - 0.5) * 28, vy: -26 - Math.random() * 14, g: 160, life: 0.5, size: 2.0, color: '#38bdf8' });
        addXP(GAME_CONFIG.xpActions.water); recordStat('watered', 1);
        spawnFloater(p.x, p.y - 14, `💧 Đã tưới · ${plotRemainingSec(plot)}s`, '#7dd3fc');
        updateHUD(); saveState();
      } else if (state.selectedTool === 'fertilizer') {
        if (plot.fertilized) { showToast('Ô cây này đã được bón phân rồi (tối đa 1 lần/vụ)!', 'warn'); return; }
        if (!consumeItem('fertilizer', 1)) { showToast('Hết Phân bón hữu cơ! Ủ thêm trong 🏛️ Phát triển → Tưới & Ủ phân.', 'warn'); SFX.error(); return; }
        plot.fertilized = true; plot.growthSecAccum = Math.min(meta.growSec, (plot.growthSecAccum || 0) + meta.growSec * 0.35);
        SFX.plant(); burst(p.x, p.y - 10, '#a3e635', 8); spawnFloater(p.x, p.y - 16, '🧪 -35% thời gian · ★', '#bef264');
        updateHUD(); saveState();
      } else if (swipedPlotIds.size <= 1) {
        showToast(`${meta.icon} ${meta.name}: ${plotStageLabel(plot)} (Còn ${plotRemainingSec(plot)}s)`, '');
      }
      return;
    }
    if (CROPS.includes(state.selectedTool)) {
      const cid = state.selectedTool;
      if (!consumeItem(cid, 1)) { showToast(`Hết hạt ${ITEMS[cid].name}! Mua thêm trong 🛒 Cửa hàng.`, 'warn'); SFX.error(); return; }
      plot.crop = cid; plot.plantedAt = now; plot.watered = false; plot.growthSecAccum = 0;
      SFX.plant(); addXP(GAME_CONFIG.xpActions.seed); recordStat('planted', 1);
      spawnFloater(p.x, p.y - 10, `${ITEMS[cid].icon} Gieo ${ITEMS[cid].name}`, '#bbf7d0');
      updateHUD(); saveState();
    } else if (swipedPlotIds.size <= 1) {
      trayCollapsed = false; document.body.classList.remove('tray-collapsed'); updateHUD();
      showToast('Chọn hạt giống ở thanh dưới rồi chạm/vuốt qua ô đất!', '');
    }
  }

  // Feed or collect from a pen (supports swipe across multiple pens!)
  function quickInteractPen(b, openModalIfIdle = true) {
    const locked = getBuildingUnlockInfo(b.id);
    if (locked) { if (openModalIfIdle) { SFX.error(); showToast(`🔒 ${b.name} mở khóa ở Cấp ${locked.level}!`, 'warn'); } return false; }
    const p = gridToWorld(b.gx, b.gy), meta = b.penMeta, pa = state.penAnimals[b.id];
    if (!pa) return false;
    const readyList = pa.animals.filter(a => a.state === 'ready');
    if (readyList.length > 0) {
      let collected = 0;
      for (const a of readyList) {
        if (!addItem(meta.product, meta.qtyPerAnimal)) break;
        a.state = 'hungry'; collected += meta.qtyPerAnimal;
        addXP(meta.xp); recordStat('livestockPicked', 1);
      }
      if (collected > 0) {
        syncPenSummary(b.id); SFX.animal(); critterReact(b.id, 'happy');
        if (Math.random() < 0.5 && canAdd('manure', 1)) state.inv.manure = (state.inv.manure || 0) + 1;
        addMastery('livestock', 2); spawnInternalCart(b.gx, b.gy, 2.4, 1.6, 'cart');
        spawnItemGain(p.x, p.y - 28, meta.product, collected, '#fef08a');
        updateHUD(); saveState(); return true;
      }
      return false;
    }
    const hungryList = pa.animals.filter(a => a.state === 'hungry');
    if (hungryList.length > 0) {
      const feedId = meta.feedId;
      let fedCnt = 0;
      for (const a of hungryList) {
        if (!consumeItem(feedId, 1) && !consumeItem('feed', 1)) break;
        a.state = 'producing'; a.readyAt = Date.now() + meta.timeSec * 1000;
        fedCnt++; addXP(GAME_CONFIG.xpActions.feed); recordStat('fed', 1);
      }
      if (fedCnt > 0) {
        syncPenSummary(b.id); SFX.animal(); critterReact(b.id, 'feed');
        spawnFloater(p.x, p.y - 28, `🥣 Cho ăn ${fedCnt} con`, '#fff');
        updateHUD(); saveState(); return true;
      } else if (openModalIfIdle) {
        showToast(`Thiếu ${ITEMS[feedId].name}! Chạm Máy Xay & Thức Ăn để chế biến thêm.`, 'warn'); SFX.error();
        openPenModal(b.id);
      }
      return false;
    }
    if (openModalIfIdle) openPenModal(b.id);
    return false;
  }

  function interactBuilding(b) {
    const locked = getBuildingUnlockInfo(b.id);
    if (locked) { SFX.error(); showToast(`🔒 ${b.name} sẽ mở khóa ở Cấp ${locked.level} (bạn đang Cấp ${state.level})!`, 'warn'); return; }
    const p = gridToWorld(b.gx, b.gy);
    if (b.isPen) { quickInteractPen(b, true); return; }
    if (b.isAqua) {
      const aq = state.aquaculture[b.id];
      if (aq && aq.stage === 'ready') { harvestAqua(b.id); return; }
      openAquaModal(b.id); return;
    }
    if (b.id === 'bee_hive') {
      if (state.beekeeping && state.beekeeping.state === 'ready') { harvestBees(); return; }
      openBeeModal(); return;
    }
    if (b.isMachine && state.machines[b.id]) {
      const m = state.machines[b.id];
      if (m.ready.length > 0) {
        let col = 0;
        while (m.ready.length > 0) {
          const it = m.ready[0]; if (!addItem(it.id, it.outQty)) break;
          addXP(it.xp); recordStat('machinePicked', 1);
          spawnItemGain(p.x, p.y - 34, it.id, it.outQty, '#fef08a');
          m.ready.shift(); col += it.outQty;
        }
        if (col > 0) { SFX.harvest(); updateHUD(); saveState(); return; }
      }
      openMachineModal(b.id); return;
    }
    if (b.id === 'barn' || b.id === 'silo' || b.id === 'aux_milktank' || b.id === 'bee_shelf') { openStorageModal(); return; }
    if (b.id === 'boat') { openHarborModal(); return; }
    if (b.id === 'truck') { openTruckModal(); return; }
    if (b.id === 'shop') { openShopModal(); return; }
    if (b.name) showToast(`${b.name}`, '');
  }

  // Pointer/Touch handlers (including swipe across plots, swipe across pens & placement preview positioning)
  canvas.addEventListener('contextmenu', e => e.preventDefault());
  canvas.addEventListener('mousedown', e => {
    if (e.button !== 0) return;
    ensureAudio(); cam.anim = null;
    const rect = canvas.getBoundingClientRect();
    const sx = e.clientX - rect.left, sy = e.clientY - rect.top;
    didMove = false; swipedPlotIds.clear(); swipedPenIds.clear();
    if (placePreview) {
      const g = screenToGrid(sx, sy);
      placePreview.gx = placePreview.type === 'plot' ? Math.floor(g.gx) : snapHalf(g.gx);
      placePreview.gy = placePreview.type === 'plot' ? Math.floor(g.gy) : snapHalf(g.gy);
      validatePlacementPreview();
      mode = 'pan'; panOrigin = { sx, sy, cx: cam.x, cy: cam.y }; return;
    }
    if (editMode) {
      const hit = hitTestEditItem(sx, sy);
      if (hit) { startDrag(hit, sx, sy); return; }
      selectedDecorUid = null; updateEditBarButtons();
      mode = 'pan'; panOrigin = { sx, sy, cx: cam.x, cy: cam.y }; return;
    }
    const pl = hitTestPlot(sx, sy);
    if (pl) { mode = 'swipe'; swipedPlotIds.add(pl.id); interactPlot(pl); return; }
    const b = hitTestBuilding(sx, sy);
    if (b && b.isPen && !getBuildingUnlockInfo(b.id)) {
      const pa = state.penAnimals[b.id];
      if (pa && pa.animals.some(a => a.state === 'ready' || a.state === 'hungry')) {
        mode = 'swipePen'; swipedPenIds.add(b.id); quickInteractPen(b, true); return;
      }
    }
    mode = 'pan'; panOrigin = { sx, sy, cx: cam.x, cy: cam.y };
  });

  window.addEventListener('mousemove', e => {
    const rect = canvas.getBoundingClientRect();
    const sx = e.clientX - rect.left, sy = e.clientY - rect.top;
    const pl = hitTestPlot(sx, sy);
    hoveredPlotId = pl ? pl.id : null;
    if (mode === 'drag') { updateDrag(sx, sy); return; }
    if (mode === 'swipe' && pl && !swipedPlotIds.has(pl.id)) { swipedPlotIds.add(pl.id); interactPlot(pl); }
    else if (mode === 'swipePen') {
      const b = hitTestBuilding(sx, sy);
      if (b && b.isPen && !swipedPenIds.has(b.id)) { swipedPenIds.add(b.id); quickInteractPen(b, false); }
    } else if (mode === 'pan') {
      const dx = sx - panOrigin.sx, dy = sy - panOrigin.sy;
      if (Math.hypot(dx, dy) > 6) didMove = true;
      cam.x = panOrigin.cx - dx / cam.zoom; cam.y = panOrigin.cy - dy / cam.zoom; clampCamera();
    }
  });

  window.addEventListener('mouseup', e => {
    if (mode === 'drag') { endDrag(); return; }
    if (mode === 'pan' && !didMove && !editMode && !placePreview) {
      const rect = canvas.getBoundingClientRect();
      const sx = e.clientX - rect.left, sy = e.clientY - rect.top;
      if (hitTestSurprise(sx, sy)) { resetTouchState(); return; }
      const vis = hitTestVisitor(sx, sy);
      if (vis) { openVisitorModal(vis); resetTouchState(); return; }
      const pet = hitTestPet(sx, sy);
      if (pet) { openPetModal(pet.id); resetTouchState(); return; }
      if (hitTestOrchard(sx, sy)) { resetTouchState(); return; }
      if (hitTestObstacle(sx, sy)) { resetTouchState(); return; }
      const b = hitTestBuilding(sx, sy);
      if (b) interactBuilding(b);
      else if (hitTestLockedLand(sx, sy)) openExpandModal();
    }
    resetTouchState();
  });

  canvas.addEventListener('wheel', e => {
    e.preventDefault(); cam.anim = null;
    const rect = canvas.getBoundingClientRect();
    const sx = e.clientX - rect.left, sy = e.clientY - rect.top;
    const before = screenToWorld(sx, sy);
    const factor = e.deltaY < 0 ? 1.1 : 0.91;
    cam.zoom = Math.max(cam.minZoom, Math.min(cam.maxZoom, cam.zoom * factor));
    const after = screenToWorld(sx, sy);
    cam.x += before.x - after.x; cam.y += before.y - after.y; clampCamera();
  }, { passive: false });

  function startPinch(t1, t2, rect) {
    if (drag) cancelDrag(); cam.anim = null;
    const x1 = t1.clientX - rect.left, y1 = t1.clientY - rect.top, x2 = t2.clientX - rect.left, y2 = t2.clientY - rect.top;
    const mx = (x1 + x2) / 2, my = (y1 + y2) / 2, wMid = screenToWorld(mx, my);
    mode = 'pinch'; didMove = true;
    pinchOrigin = { dist: Math.max(10, Math.hypot(x2 - x1, y2 - y1)), zoom: cam.zoom, wx: wMid.x, wy: wMid.y };
  }

  canvas.addEventListener('touchstart', e => {
    e.preventDefault(); ensureAudio(); cam.anim = null;
    const rect = canvas.getBoundingClientRect();
    if (e.touches.length >= 2) { startPinch(e.touches[0], e.touches[1], rect); return; }
    if (e.touches.length === 1) {
      const sx = e.touches[0].clientX - rect.left, sy = e.touches[0].clientY - rect.top;
      didMove = false; swipedPlotIds.clear(); swipedPenIds.clear();
      if (placePreview) {
        const g = screenToGrid(sx, sy);
        placePreview.gx = placePreview.type === 'plot' ? Math.floor(g.gx) : snapHalf(g.gx);
        placePreview.gy = placePreview.type === 'plot' ? Math.floor(g.gy) : snapHalf(g.gy);
        validatePlacementPreview();
        mode = 'pan'; panOrigin = { sx, sy, cx: cam.x, cy: cam.y }; return;
      }
      if (editMode) {
        const hit = hitTestEditItem(sx, sy);
        if (hit) { startDrag(hit, sx, sy); return; }
        selectedDecorUid = null; updateEditBarButtons();
        mode = 'pan'; panOrigin = { sx, sy, cx: cam.x, cy: cam.y }; return;
      }
      const pl = hitTestPlot(sx, sy);
      if (pl) { mode = 'swipe'; swipedPlotIds.add(pl.id); interactPlot(pl); return; }
      const b = hitTestBuilding(sx, sy);
      if (b && b.isPen && !getBuildingUnlockInfo(b.id)) {
        const pa = state.penAnimals[b.id];
        if (pa && pa.animals.some(a => a.state === 'ready' || a.state === 'hungry')) {
          mode = 'swipePen'; swipedPenIds.add(b.id); quickInteractPen(b, true); return;
        }
      }
      mode = 'pan'; panOrigin = { sx, sy, cx: cam.x, cy: cam.y };
    }
  }, { passive: false });

  canvas.addEventListener('touchmove', e => {
    e.preventDefault();
    const rect = canvas.getBoundingClientRect();
    if (e.touches.length >= 2) {
      if (mode !== 'pinch') { startPinch(e.touches[0], e.touches[1], rect); return; }
      const x1 = e.touches[0].clientX - rect.left, y1 = e.touches[0].clientY - rect.top, x2 = e.touches[1].clientX - rect.left, y2 = e.touches[1].clientY - rect.top;
      const dist = Math.max(10, Math.hypot(x2 - x1, y2 - y1)), mx = (x1 + x2) / 2, my = (y1 + y2) / 2;
      cam.zoom = Math.max(cam.minZoom, Math.min(cam.maxZoom, pinchOrigin.zoom * (dist / pinchOrigin.dist)));
      cam.x = pinchOrigin.wx - (mx - W / 2) / cam.zoom; cam.y = pinchOrigin.wy - (my - H / 2) / cam.zoom; clampCamera(); return;
    }
    if (e.touches.length === 1) {
      const sx = e.touches[0].clientX - rect.left, sy = e.touches[0].clientY - rect.top;
      if (mode === 'drag') updateDrag(sx, sy);
      else if (mode === 'swipe') { const pl = hitTestPlot(sx, sy); if (pl && !swipedPlotIds.has(pl.id)) { swipedPlotIds.add(pl.id); interactPlot(pl); } }
      else if (mode === 'swipePen') { const b = hitTestBuilding(sx, sy); if (b && b.isPen && !swipedPenIds.has(b.id)) { swipedPenIds.add(b.id); quickInteractPen(b, false); } }
      else if (mode === 'pan') {
        const dx = sx - panOrigin.sx, dy = sy - panOrigin.sy;
        if (Math.hypot(dx, dy) > 8) didMove = true;
        cam.x = panOrigin.cx - dx / cam.zoom; cam.y = panOrigin.cy - dy / cam.zoom; clampCamera();
      }
    }
  }, { passive: false });

  canvas.addEventListener('touchend', e => {
    const rect = canvas.getBoundingClientRect();
    if (e.touches.length === 1 && mode !== 'drag') {
      const sx = e.touches[0].clientX - rect.left, sy = e.touches[0].clientY - rect.top;
      mode = 'pan'; didMove = true; panOrigin = { sx, sy, cx: cam.x, cy: cam.y }; return;
    }
    if (e.touches.length === 0) {
      if (mode === 'drag') { endDrag(); return; }
      if (mode === 'pan' && !didMove && !editMode && !placePreview && e.changedTouches.length > 0) {
        const sx = e.changedTouches[0].clientX - rect.left, sy = e.changedTouches[0].clientY - rect.top;
        if (hitTestSurprise(sx, sy)) { resetTouchState(); return; }
        const vis = hitTestVisitor(sx, sy);
        if (vis) { openVisitorModal(vis); resetTouchState(); return; }
        const pet = hitTestPet(sx, sy);
        if (pet) { openPetModal(pet.id); resetTouchState(); return; }
        if (hitTestOrchard(sx, sy)) { resetTouchState(); return; }
      if (hitTestObstacle(sx, sy)) { resetTouchState(); return; }
        const b = hitTestBuilding(sx, sy);
        if (b) interactBuilding(b);
        else if (hitTestLockedLand(sx, sy)) openExpandModal();
      }
      resetTouchState();
    }
  });
  canvas.addEventListener('touchcancel', resetTouchState);
  window.addEventListener('blur', resetTouchState);

  // ==================== HUD, QUEST TRACKER & FEATURE GUIDE ====================
  let trayCollapsed = true, highlightTimer = null;
  const hudPrev = { coins: null, xp: null };

  function highlightUI(elId, guideIco, guideText) {
    document.querySelectorAll('.ui-highlight').forEach(el => el.classList.remove('ui-highlight'));
    if (highlightTimer) { clearTimeout(highlightTimer); highlightTimer = null; }
    const el = elId ? document.getElementById(elId) : null;
    if (el) el.classList.add('ui-highlight');
    if (guideText) {
      const gb = document.getElementById('guide-banner');
      document.getElementById('gb-ico').textContent = guideIco || '✨';
      document.getElementById('gb-txt').textContent = guideText;
      gb.classList.add('open');
    }
    highlightTimer = setTimeout(() => { if (el) el.classList.remove('ui-highlight'); }, 6500);
  }
  document.getElementById('gb-close').addEventListener('click', () => {
    document.getElementById('guide-banner').classList.remove('open');
    document.querySelectorAll('.ui-highlight').forEach(el => el.classList.remove('ui-highlight'));
  });

  function focusQuestTarget(q) {
    if (!q) return;
    closeModal();
    if (q.focusType === 'plot') {
      const target = q.focusTarget === 'empty'
        ? (state.plots.find(pl => !pl.crop) || state.plots[0])
        : (state.plots.find(pl => pl.crop && plotProgress(pl) >= 1) || state.plots[0]);
      if (target) {
        focusCameraOn(target.gx + 0.5, target.gy + 0.5, H <= 460 ? 0.72 : 0.95);
        if (q.focusTarget === 'empty') { state.selectedCat = 'grain'; state.selectedTool = 'wheat'; updateHUD(); highlightUI('tool-tray', '🌱', 'Đã chọn sẵn Lúa mì — hãy chạm vào ô đất trống để gieo!'); }
        else { state.selectedTool = 'harvest'; updateHUD(); highlightUI('tool-tray', '🪓', 'Chạm hoặc vuốt qua các ô cây đã chín để thu hoạch!'); }
      }
    } else if (q.focusType === 'tool') {
      state.selectedTool = q.focusTarget; updateHUD();
      const growing = state.plots.find(pl => pl.crop && plotProgress(pl) < 1) || state.plots[0];
      if (growing) focusCameraOn(growing.gx + 0.5, growing.gy + 0.5, H <= 460 ? 0.72 : 0.95);
      highlightUI('tool-tray', '💧', 'Đã chọn Bình Tưới — hãy chạm vào ô cây đang mọc!');
    } else if (q.focusType === 'building') {
      const b = BUILDINGS.find(x => x.id === q.focusTarget);
      if (b) { focusCameraOn(b.gx, b.gy, H <= 460 ? 0.72 : 0.95); highlightUI(null, '👉', `Hãy chạm vào ${b.name} ở giữa màn hình!`); }
    } else if (q.focusType === 'ui') {
      highlightUI(q.focusTarget, '👉', q.desc);
    }
  }

  function updateQuestTracker() {
    const box = document.getElementById('quest-tracker'); if (!box) return;
    const q = getActiveTutorialQuest();
    if (!q) { box.classList.add('hidden'); return; }
    box.classList.remove('hidden');
    const stepNum = GAME_CONFIG.tutorialQuests.findIndex(x => x.id === q.id) + 1;
    const val = Math.min(q.goal, q.stat === 'levelReached' ? state.level : ((state.stats && state.stats[q.stat]) || 0));
    document.getElementById('qt-label').textContent = `📋 Hướng dẫn (${stepNum}/${GAME_CONFIG.tutorialQuests.length})`;
    document.getElementById('qt-title').textContent = q.title;
    document.getElementById('qt-desc').textContent = q.desc;
    document.getElementById('qt-prog-txt').textContent = `${val}/${q.goal}`;
    document.getElementById('qt-prog-fill').style.width = `${Math.min(100, (val / q.goal) * 100)}%`;
  }
  document.getElementById('qt-head').addEventListener('click', () => {
    const box = document.getElementById('quest-tracker'); box.classList.toggle('collapsed');
    document.getElementById('qt-toggle').textContent = box.classList.contains('collapsed') ? '▸' : '▾';
  });
  document.getElementById('qt-go-btn').addEventListener('click', () => focusQuestTarget(getActiveTutorialQuest()));

  function updateHUD() {
    document.getElementById('hud-level').textContent = state.level;
    const req = xpNext(state.level), rem = Math.max(0, req - state.xp);
    { const xt = state.level * 100000 + state.xp; if (hudPrev.xp !== null && xt > hudPrev.xp) { const pl = document.getElementById('pill-level'); pl.classList.remove('bump'); void pl.offsetWidth; pl.classList.add('bump'); } hudPrev.xp = xt; }
    document.getElementById('hud-xp-text').textContent = `${state.xp}/${req}`;
    document.getElementById('hud-xp-rem').textContent = `Còn ${rem}`;
    document.getElementById('hud-xp-bar').style.width = `${Math.min(100, (state.xp / req) * 100)}%`;
    { const cEl = document.getElementById('hud-coins'); if (hudPrev.coins !== null && state.coins > hudPrev.coins) { const pl = document.getElementById('pill-coins'); pl.classList.remove('bump'); void pl.offsetWidth; pl.classList.add('bump'); } hudPrev.coins = state.coins; cEl.textContent = state.coins; }
    document.getElementById('hud-diamonds').textContent = state.diamonds || 0;

    const sUsed = usedCap('silo'), bUsed = usedCap('barn');
    document.getElementById('hud-silo').textContent = `${sUsed}/${state.siloCap}`;
    document.getElementById('hud-barn').textContent = `${bUsed}/${state.barnCap}`; const tsEl = document.getElementById('hud-total-stock'); if (tsEl) tsEl.textContent = (sUsed + bUsed);
    const ps = document.getElementById('pill-silo'), pb = document.getElementById('pill-barn');
    ps.classList.toggle('near-full', sUsed / state.siloCap >= 0.85 && sUsed < state.siloCap);
    ps.classList.toggle('full', sUsed >= state.siloCap);
    pb.classList.toggle('near-full', bUsed / state.barnCap >= 0.85 && bUsed < state.barnCap);
    pb.classList.toggle('full', bUsed >= state.barnCap);

    const truckBtn = document.getElementById('btn-open-truck'), shopBtn = document.getElementById('btn-open-shop');
    const truckUnlocked = isFeatureUnlocked('truck_delivery'), shopUnlocked = isFeatureUnlocked('shop');
    truckBtn.classList.toggle('locked', !truckUnlocked); shopBtn.classList.toggle('locked', !shopUnlocked);
    const activeDeliv = (state.deliveryQueue || []).filter(d => d.status === 'pending' || d.status === 'delivering').length;
    const setBadge = (el, txt, cls) => { el.querySelectorAll('.lock-tag,.badge-dot').forEach(x => x.remove()); if (txt) { const sp = document.createElement('span'); sp.className = cls; sp.textContent = txt; el.appendChild(sp); } };
    setBadge(truckBtn, !truckUnlocked ? 'Lv2' : (activeDeliv > 0 ? String(activeDeliv) : ''), !truckUnlocked ? 'lock-tag' : 'badge-dot');
    const soldShop = state.myShop.filter(s => s && s.sold).length;
    setBadge(shopBtn, !shopUnlocked ? 'Lv2' : (soldShop > 0 ? String(soldShop) : ''), !shopUnlocked ? 'lock-tag' : 'badge-dot');
    const avEl = document.getElementById('hud-avatar'); if (avEl && state.profile) avEl.textContent = state.profile.avatar || '🧑‍🌾';

    const catBar = document.getElementById('cat-bar'); const catScroll = catBar.scrollLeft;
    catBar.innerHTML = CROP_CATEGORIES.map(c => `<button type="button" class="cat-btn ${state.selectedCat === c.id ? 'active' : ''}" data-cat="${c.id}">${c.label}</button>`).join('');
    catBar.querySelectorAll('.cat-btn').forEach(btn => btn.addEventListener('click', () => { ensureAudio(); state.selectedCat = btn.dataset.cat; updateHUD(); document.getElementById('tool-tray').scrollLeft = 0; }));
    catBar.scrollLeft = catScroll;

    const catCrops = Object.values(ITEMS).filter(i => i.cat === state.selectedCat);
    const tray = document.getElementById('tool-tray'); const trayScroll = tray.scrollLeft;
    const tools = [
      { id:'harvest', icon:'🪓', label:'Gặt',  count:null },
      { id:'water',   icon:'💧', label:'Tưới', count:null },
      { id:'fertilizer', icon:'🧪', label:'Bón phân', count:state.inv.fertilizer || 0 },
      ...catCrops.map(i => ({ id:i.id, icon:i.icon, label:i.name, count:state.inv[i.id] || 0 }))
    ];
    tray.innerHTML = tools.map(t => {
      const spUrl = SPRITE_DATA['crop_' + t.id];
      const icoHtml = spUrl ? `<img src="${spUrl}" alt="${t.label}">` : t.icon;
      return `<button type="button" class="tool-btn ${state.selectedTool === t.id ? 'selected' : ''} ${t.count === 0 ? 'empty' : ''}" data-tool="${t.id}"><span class="tool-icon">${icoHtml}</span><span>${t.label}</span>${t.count !== null ? `<span class="tool-count">${t.count}</span>` : ''}</button>`;
    }).join('');
    tray.querySelectorAll('.tool-btn').forEach(btn => btn.addEventListener('click', () => { ensureAudio(); state.selectedTool = btn.dataset.tool; updateHUD(); }));
    const tg = document.getElementById('tray-toggle');
    const selIt = (state.selectedTool === 'harvest' || state.selectedTool === 'water') ? null : ITEMS[state.selectedTool];
    if (tg) tg.textContent = trayCollapsed ? `${selIt ? selIt.icon : (state.selectedTool === 'water' ? '💧' : '🪓')} ▴` : '✕ Đóng'; const bt = document.getElementById('btn-open-tools'); if (bt) bt.classList.toggle('active', !trayCollapsed); const bh = document.getElementById('btn-tool-harvest'); if (bh) bh.classList.toggle('active', state.selectedTool === 'harvest');
    tray.scrollLeft = trayScroll;
    updateQuestTracker();
  }

  // ==================== MODALS ====================
  let activeModal = null, activeMachineId = null, activePenId = null, activeAquaId = null, shopTab = 'mine', storeTab = 'seeds';
  const modalBackdrop = document.getElementById('modal-backdrop');
  const modalTitle = document.getElementById('modal-title');
  const modalBody = document.getElementById('modal-body');

  function closeModal() {
    modalBackdrop.classList.remove('open');
    document.querySelector('.modal-head').classList.remove('awning');
    activeModal = null; activeMachineId = null; activePenId = null; activeAquaId = null;
    if (pendingLevelUpInfo) { const info = pendingLevelUpInfo; pendingLevelUpInfo = null; setTimeout(() => openLevelUpModal(info), 180); }
  }
  document.getElementById('modal-close').addEventListener('click', closeModal);
  modalBackdrop.addEventListener('click', e => { if (e.target === modalBackdrop) closeModal(); });

  function openConfirmModal(title, message, onConfirm) {
    activeModal = 'confirm'; document.querySelector('.modal-head').classList.remove('awning');
    modalTitle.textContent = title;
    modalBody.innerHTML = `<div style="font-size:13.5px;line-height:1.45">${esc(message)}</div>
      <div style="display:flex;justify-content:flex-end;gap:8px;margin-top:8px">
        <button class="btn-ghost" id="cfm-cancel" type="button">Hủy bỏ</button>
        <button class="btn-danger-3d" id="cfm-ok" type="button">Xác nhận</button>
      </div>`;
    modalBackdrop.classList.add('open');
    document.getElementById('cfm-cancel').addEventListener('click', closeModal);
    document.getElementById('cfm-ok').addEventListener('click', () => { closeModal(); onConfirm(); });
  }

  // PEN MANAGEMENT MODAL (Individual Animals, Buy More, Upgrade Pen Capacity)
  function openPenModal(penId) {
    activeModal = 'pen'; activePenId = penId;
    document.querySelector('.modal-head').classList.remove('awning');
    const pm = LIVESTOCK_PENS.find(x => x.id === penId);
    modalTitle.textContent = `🐾 Quản Lý ${pm ? pm.name : penId}`;
    renderPenModal(); modalBackdrop.classList.add('open');
  }
  function renderPenModal() {
    const pm = LIVESTOCK_PENS.find(x => x.id === activePenId), pa = state.penAnimals[activePenId];
    if (!pm || !pa) return;
    const feedItem = ITEMS[pm.feedId], prodItem = ITEMS[pm.product], now = Date.now();
    const feedHave = (state.inv[pm.feedId] || 0) + (state.inv.feed || 0);
    const canBuyAnimal = pa.animals.length < pa.cap && state.coins >= pm.animalCost;
    const canUpgradeCap = pa.cap < pm.maxCap && state.coins >= pm.upgradeCost;

    modalBody.innerHTML = `
      <div class="market-bar">
        <div>
          <strong style="font-size:13px">${pm.name} · Đàn hiện tại: ${pa.animals.length}/${pa.cap} con (Tối đa ${pm.maxCap})</strong>
          <div class="item-sub">Thức ăn: ${feedItem.icon} ${feedItem.name} (đang có <strong>${feedHave}</strong>) · Sản phẩm: ${prodItem.icon} ${prodItem.name}</div>
        </div>
        <div style="display:flex;gap:6px;flex-wrap:wrap">
          <button class="btn-primary" id="btn-pen-feed-all" type="button">🥣 Cho ăn tất cả</button>
          <button class="btn-amber" id="btn-pen-collect-all" type="button">🧺 Thu hoạch</button>
        </div>
      </div>
      <div class="grid-cards">${pa.animals.map((a, idx) => {
        const stTxt = a.state === 'ready' ? `<span class="status-pill completed">✨ Sẵn sàng ${prodItem.icon}</span>`
          : a.state === 'hungry' ? `<span class="status-pill pending">🥣 Đang đói</span>`
          : `<span class="status-pill delivering">⏳ ${Math.max(1, Math.ceil((a.readyAt - now) / 1000))}s</span>`;
        return `<div class="item-card">
          <div class="item-card-top"><span>Con #${idx + 1}</span>${stTxt}</div>
          <div class="item-sub">${a.state === 'ready' ? `Thu hoạch +${pm.qtyPerAnimal} ${prodItem.name}` : a.state === 'hungry' ? `Cần 1 ${feedItem.name}` : 'Đang tiêu hóa & tạo sản phẩm...'}</div>
        </div>`;
      }).join('')}</div>
      <div class="market-bar">
        <button class="btn-primary" id="btn-buy-animal" type="button" ${canBuyAnimal ? '' : 'disabled'}>+ Mua thêm 1 con (🪙 ${pm.animalCost})</button>
        ${pa.cap < pm.maxCap
          ? `<button class="btn-amber" id="btn-up-pen" type="button" ${canUpgradeCap ? '' : 'disabled'}>⬆️ Mở rộng chuồng +1 chỗ (🪙 ${pm.upgradeCost})</button>`
          : `<span class="status-pill completed">✅ Chuồng đã đạt tối đa</span>`}
      </div>`;

    document.getElementById('btn-pen-feed-all').addEventListener('click', () => {
      const b = BUILDINGS.find(x => x.id === activePenId); if (b) quickInteractPen(b, false); renderPenModal();
    });
    document.getElementById('btn-pen-collect-all').addEventListener('click', () => {
      const b = BUILDINGS.find(x => x.id === activePenId); if (b) quickInteractPen(b, false); renderPenModal();
    });
    document.getElementById('btn-buy-animal').addEventListener('click', () => {
      if (pa.animals.length >= pa.cap || state.coins < pm.animalCost) return;
      state.coins -= pm.animalCost;
      pa.animals.push({ id: `${pm.id}_a${Date.now()}`, state: 'hungry', readyAt: 0 });
      syncPenSummary(pm.id); syncCritterList(pm); addXP(GAME_CONFIG.xpActions.buyAnimal);
      SFX.animal(); showToast(`🐾 Đã mua thêm 1 con cho ${pm.name}!`, 'good');
      updateHUD(); saveState(); renderPenModal();
    });
    const upBtn = document.getElementById('btn-up-pen');
    if (upBtn) upBtn.addEventListener('click', () => {
      if (pa.cap >= pm.maxCap || state.coins < pm.upgradeCost) return;
      state.coins -= pm.upgradeCost; pa.cap += 1;
      SFX.levelup(); showToast(`⬆️ Đã nâng sức chứa ${pm.name} lên ${pa.cap} con!`, 'good');
      updateHUD(); saveState(); renderPenModal();
    });
  }

  // AQUACULTURE MODAL (Fish, Shrimp, Crab — Buy Fry -> Stock -> Feed -> Grow -> Harvest -> Upgrade)
  function harvestAqua(aqId) {
    const aq = state.aquaculture[aqId], b = BUILDINGS.find(x => x.id === aqId);
    if (!aq || aq.stage !== 'ready') return;
    const pick = aq.species[Math.floor(Math.random() * aq.species.length)];
    const qty = (aq.cap || 1) * 2;
    if (!addItem(pick, qty)) return;
    aq.stage = 'empty'; aq.readyAt = 0;
    addXP(GAME_CONFIG.xpActions.collectAqua); recordStat('aquaPicked', 1); SFX.harvest();
    if (b) {
      const bp = gridToWorld(b.gx, b.gy);
      for (let k = 0; k < 7; k++) emit('drop', bp.x + (Math.random() - 0.5) * 32, bp.y - 6, { vx: (Math.random() - 0.5) * 36, vy: -32, g: 160, life: 0.55, size: 2.2, color: '#7dd3fc' });
      spawnItemGain(bp.x, bp.y - 28, pick, qty, '#7dd3fc');
    }
    updateHUD(); saveState();
  }

  function openAquaModal(aqId) {
    activeModal = 'aqua'; activeAquaId = aqId;
    document.querySelector('.modal-head').classList.remove('awning');
    const b = BUILDINGS.find(x => x.id === aqId);
    modalTitle.textContent = `🐟 ${b ? b.name : aqId}`;
    renderAquaModal(); modalBackdrop.classList.add('open');
  }
  function renderAquaModal() {
    const aq = state.aquaculture[activeAquaId], b = BUILDINGS.find(x => x.id === activeAquaId);
    if (!aq) return;
    const now = Date.now(), upCost = (aq.cap || 1) * 220;
    const stageDesc = aq.stage === 'empty' ? 'Ao đang trống — hãy mua và thả con giống!'
      : aq.stage === 'stocked' ? 'Đã thả con giống — hãy cho ăn Thức ăn thủy sản để lớn!'
      : aq.stage === 'growing' ? `Đang phát triển mạnh (còn ${Math.max(1, Math.ceil((aq.readyAt - now) / 1000))}s)...`
      : `Trưởng thành! Sẵn sàng thu hoạch +${aq.cap * 2} thủy sản!`;
    const feedHave = state.inv.feed_aqua || 0;

    modalBody.innerHTML = `
      <div class="item-card">
        <div class="item-card-top"><span>🌊 Trạng thái: ${aq.stage === 'empty' ? 'Trống' : aq.stage === 'stocked' ? 'Giai đoạn 1: Con giống' : aq.stage === 'growing' ? 'Giai đoạn 2: Đang lớn' : 'Giai đoạn 3: Trưởng thành'}</span><span>Sức chứa: Cấp ${aq.cap}/${aq.maxCap} (×${aq.cap * 2})</span></div>
        <div class="item-sub">${stageDesc}</div>
        <div class="item-sub">Loài nuôi: ${aq.species.map(s => `${ITEMS[s].icon} ${ITEMS[s].name}`).join(' · ')}</div>
        <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:6px">
          ${aq.stage === 'empty' ? `<button class="btn-primary" id="btn-aq-stock" type="button" ${state.coins >= aq.seedCost ? '' : 'disabled'}>🐟 Mua & Thả giống (🪙 ${aq.seedCost})</button>` : ''}
          ${aq.stage === 'stocked' ? `<button class="btn-primary" id="btn-aq-feed" type="button" ${feedHave >= 1 ? '' : 'disabled'}>🫧 Cho ăn (1 Thức ăn thủy sản · có ${feedHave})</button>` : ''}
          ${aq.stage === 'ready' ? `<button class="btn-primary" id="btn-aq-harvest" type="button">🧺 Thu hoạch +${aq.cap * 2}</button>` : ''}
          ${aq.cap < aq.maxCap ? `<button class="btn-amber" id="btn-aq-up" type="button" ${state.coins >= upCost ? '' : 'disabled'}>⬆️ Nâng cấp ao (🪙 ${upCost})</button>` : '<span class="status-pill completed">✅ Ao tối đa</span>'}
        </div>
      </div>`;

    const on = (id, fn) => { const el = document.getElementById(id); if (el) el.addEventListener('click', fn); };
    on('btn-aq-stock', () => {
      if (state.coins < aq.seedCost) return;
      state.coins -= aq.seedCost; aq.stage = 'stocked'; aq.stockedAt = Date.now();
      addXP(GAME_CONFIG.xpActions.stockAqua); SFX.water();
      showToast(`🐟 Đã thả giống vào ${b.name}!`, 'good'); updateHUD(); saveState(); renderAquaModal();
    });
    on('btn-aq-feed', () => {
      if (!consumeItem('feed_aqua', 1)) { showToast('Thiếu Thức ăn thủy sản! Hãy xay ở Máy Thức Ăn.', 'warn'); return; }
      aq.stage = 'growing'; aq.readyAt = Date.now() + (aq.growSec || 16) * 1000;
      SFX.water();
      if (b) { const bp = gridToWorld(b.gx, b.gy); emit('ring', bp.x, bp.y - 4, { size: 12, life: 1.0, color: '#bae6fd' }); }
      showToast(`🫧 Đã cho ăn! Thu hoạch sau ${aq.growSec || 16}s.`, 'good'); updateHUD(); saveState(); renderAquaModal();
    });
    on('btn-aq-harvest', () => { harvestAqua(activeAquaId); renderAquaModal(); });
    on('btn-aq-up', () => {
      if (aq.cap >= aq.maxCap || state.coins < upCost) return;
      state.coins -= upCost; aq.cap += 1; SFX.levelup();
      showToast(`⬆️ Nâng cấp ${b.name} lên Cấp ${aq.cap}!`, 'good'); updateHUD(); saveState(); renderAquaModal();
    });
  }

  // BEEKEEPING MODAL (Bees fly to flowers -> gather nectar -> harvest Honey + Beeswax -> Upgrade Hives)
  function harvestBees() {
    const bk = state.beekeeping;
    if (!bk || bk.state !== 'ready') return;
    if (!addItem('honey', bk.hives)) return;
    addItem('beeswax', Math.max(1, Math.floor(bk.hives / 2) + 1));
    bk.state = 'gathering'; bk.readyAt = Date.now() + 18000;
    addXP(GAME_CONFIG.xpActions.collectHive); SFX.harvest();
    const b = BUILDINGS.find(x => x.id === 'bee_hive');
    if (b) { const bp = gridToWorld(b.gx, b.gy); spawnItemGain(bp.x, bp.y - 28, 'honey', bk.hives, '#fde047'); }
    updateHUD(); saveState();
  }
  function openBeeModal() {
    activeModal = 'bee'; document.querySelector('.modal-head').classList.remove('awning');
    modalTitle.textContent = '🐝 Khu Nuôi Ong & Tích Lũy Mật Hoa';
    renderBeeModal(); modalBackdrop.classList.add('open');
  }
  function renderBeeModal() {
    const bk = state.beekeeping, upCost = bk.hives * 240, now = Date.now();
    modalBody.innerHTML = `<div class="item-card">
      <div class="item-card-top"><span>🍯 Số thùng ong: ${bk.hives}/${bk.maxHives}</span><span>${bk.state === 'ready' ? '✨ Đầy mật' : `⏳ ${Math.max(1, Math.ceil((bk.readyAt - now) / 1000))}s`}</span></div>
      <div class="item-sub">Đàn ong đang bay giữa Thùng Ong và Khóm Hoa để hút mật tự nhiên. Mỗi lượt thu hoạch nhận <strong>+${bk.hives} Mật ong 🍯</strong> và <strong>Sáp ong 🕯️</strong>.</div>
      <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:6px">
        <button class="btn-primary" id="btn-bee-harv" type="button" ${bk.state === 'ready' ? '' : 'disabled'}>🍯 Thu hoạch Mật & Sáp</button>
        ${bk.hives < bk.maxHives ? `<button class="btn-amber" id="btn-bee-up" type="button" ${state.coins >= upCost ? '' : 'disabled'}>⬆️ Thêm Thùng Ong (🪙 ${upCost})</button>` : '<span class="status-pill completed">✅ Tối đa thùng ong</span>'}
      </div>
    </div>`;
    document.getElementById('btn-bee-harv').addEventListener('click', () => { harvestBees(); renderBeeModal(); });
    const up = document.getElementById('btn-bee-up');
    if (up) up.addEventListener('click', () => {
      if (bk.hives >= bk.maxHives || state.coins < upCost) return;
      state.coins -= upCost; bk.hives += 1; SFX.levelup();
      showToast(`🐝 Đã nâng lên ${bk.hives} thùng ong!`, 'good'); updateHUD(); saveState(); renderBeeModal();
    });
  }

  // LEVEL-UP MODAL
  function openLevelUpModal(info) {
    activeModal = 'levelup'; document.querySelector('.modal-head').classList.remove('awning');
    modalTitle.textContent = `🎉 Chúc Mừng Lên Cấp ${info.level}!`;
    const unlockHtml = info.unlocks && info.unlocks.length
      ? `<div style="font-weight:800;font-size:13px;color:var(--wood-dark)">🔓 Tính năng & Công trình mới mở khóa:</div>
         <div style="display:flex;flex-direction:column;gap:8px;">
           ${info.unlocks.map((u, idx) => `<div class="quest-row"><div style="display:flex;align-items:center;gap:10px;"><span style="font-size:26px">${u.icon}</span><div><div style="font-weight:800;font-size:13.5px">${u.name}</div><div class="item-sub">${u.desc}</div></div></div><button class="btn-amber try-unlock-btn" type="button" data-uidx="${idx}">Xem ngay</button></div>`).join('')}
         </div>`
      : `<div class="item-sub" style="text-align:center">Tiếp tục phát triển nông trại để mở thêm nhiều công thức và vùng đất mới!</div>`;
    modalBody.innerHTML = `<div class="lvl-hero"><div class="big">⭐ Cấp ${info.level}</div><div style="font-weight:800;font-size:14px;color:#78350f;margin-top:4px">Phần thưởng: 🪙 +${info.coins} Xu · 💎 +${info.dia} Kim cương</div></div>${unlockHtml}<button class="btn-primary" id="btn-lvl-ok" type="button" style="padding:10px;font-size:14px">Tuyệt vời!</button>`;
    modalBackdrop.classList.add('open');
    document.getElementById('btn-lvl-ok').addEventListener('click', () => {
      closeModal();
      if (info.unlocks && info.unlocks.length) {
        const first = info.unlocks[0];
        if (first.focusType === 'ui') highlightUI(first.focusTarget, first.icon, first.guide);
        else if (first.focusType === 'building') { const b = BUILDINGS.find(x => x.id === first.focusTarget); if (b) focusCameraOn(b.gx, b.gy, 1.02); highlightUI(null, first.icon, first.guide); }
      }
    });
    modalBody.querySelectorAll('.try-unlock-btn').forEach(btn => btn.addEventListener('click', () => {
      const u = info.unlocks[Number(btn.dataset.uidx)]; closeModal(); if (!u) return;
      if (u.focusType === 'ui') highlightUI(u.focusTarget, u.icon, u.guide);
      else if (u.focusType === 'building') { const b = BUILDINGS.find(x => x.id === u.focusTarget); if (b) focusCameraOn(b.gx, b.gy, H <= 460 ? 0.72 : 0.95); highlightUI(null, u.icon, u.guide); }
    }));
  }

  // FACTORY MODAL WITH DRAG-AND-DROP INTO QUEUE + LEVEL-UNLOCKED RECIPES
  function openMachineModal(mId) {
    activeModal = 'machine'; activeMachineId = mId;
    document.querySelector('.modal-head').classList.remove('awning');
    const obj = BUILDINGS.find(x => x.id === mId);
    modalTitle.textContent = '🏭 ' + (obj ? obj.name : mId);
    renderMachineModal(); modalBackdrop.classList.add('open');
  }
  let lastMachineSig = '';
  function machineSig() { const m = state.machines[activeMachineId]; return m ? `${m.slots}|${m.queue.length}|${m.ready.length}` : ''; }
  function collectMachine(mId) {
    const m = state.machines[mId]; let col = 0;
    const b = BUILDINGS.find(x => x.id === mId), bp = b ? gridToWorld(b.gx, b.gy) : { x: cam.x, y: cam.y };
    while (m.ready.length > 0) {
      const it = m.ready[0]; if (!addItem(it.id, it.outQty)) break;
      addXP(it.xp); recordStat('machinePicked', 1);
      spawnItemGain(bp.x, bp.y - 34, it.id, it.outQty, '#fef08a');
      m.ready.shift(); col += it.outQty;
    }
    if (col > 0) { SFX.harvest(); updateHUD(); saveState(); showToast(`🧺 Thu hoạch +${col} thành phẩm!`, 'harvest'); }
    else if (m.ready.length > 0) showToast('Kho đã đầy, hãy dọn kho!', 'warn');
    return col;
  }
  function enqueueRecipe(mId, ri) {
    const m = state.machines[mId], rec = RECIPES[mId] && RECIPES[mId][ri];
    if (!m || !rec) return;
    if (!state.sandboxUnlockAll && rec.unlockLv && state.level < rec.unlockLv) { showToast(`🔒 Công thức này mở khóa ở Cấp ${rec.unlockLv}!`, 'warn'); SFX.error(); return; }
    if (m.queue.length >= m.slots) { showToast('Hàng đợi đã đầy! Nâng cấp thêm ô hoặc chờ hoàn thành.', 'warn'); SFX.error(); return; }
    for (const [k, v] of Object.entries(rec.req)) if ((state.inv[k] || 0) < v) { showToast(`Thiếu ${ITEMS[k].name}!`, 'warn'); SFX.error(); return; }
    for (const [k, v] of Object.entries(rec.req)) consumeItem(k, v);
    m.queue.push({ id: rec.id, icon: rec.icon, outQty: rec.outQty, xp: rec.xp, timeSec: rec.timeSec, finishAt: m.queue.length === 0 ? Date.now() + rec.timeSec * 1000 : 0 });
    addXP(GAME_CONFIG.xpActions.processStart); recordStat('crafted', 1); SFX.craft();
    updateHUD(); saveState(); renderMachineModal();
  }
  function renderMachineModal() {
    lastMachineSig = machineSig();
    const m = state.machines[activeMachineId], recipes = RECIPES[activeMachineId], now = Date.now(), upCost = m.slots * 60;
    let qh = '';
    for (let i = 0; i < m.slots; i++) {
      const q = m.queue[i];
      if (q) {
        const pct = i === 0 && q.finishAt ? Math.max(0, Math.min(100, (1 - (q.finishAt - now) / (q.timeSec * 1000)) * 100)) : 0;
        qh += `<div class="queue-slot busy">${(ITEMS[q.id] || q).icon}<small data-qt="${i}">${i === 0 ? Math.max(1, Math.ceil((q.finishAt - now) / 1000)) + 's' : 'Chờ'}</small>${i === 0 ? `<i class="qprog" data-qp style="width:${pct}%"></i>` : ''}</div>`;
      } else qh += `<div class="queue-slot" style="opacity:0.55">+</div>`;
    }
    const readyHtml = m.ready.length ? `<div class="ready-row">✨ Sẵn sàng: ${m.ready.map(r => (ITEMS[r.id] || r).icon + (r.outQty > 1 ? '×' + r.outQty : '')).join(' ')}<button class="btn-primary" id="btn-collect" type="button">Thu hoạch</button></div>` : '';
    modalBody.innerHTML = `
      ${readyHtml}
      <div class="queue-bar" id="machine-dropzone"><strong style="font-size:12px">Hàng đợi (${m.queue.length}/${m.slots}) · Kéo thẻ vào đây:</strong>${qh}${m.slots < 6 ? `<button class="btn-amber" id="btn-up-slot" type="button">+1 Ô (${upCost}🪙)</button>` : ''}</div>
      <div class="grid-cards">${recipes.map((r, ri) => {
        const locked = !state.sandboxUnlockAll && r.unlockLv && state.level < r.unlockLv;
        const reqs = Object.entries(r.req).map(([k, v]) => { const have = state.inv[k] || 0; return `<span class="req ${have >= v ? 'ok' : 'no'}">${ITEMS[k].icon} ${have}/${v}</span>`; }).join('');
        const enough = Object.entries(r.req).every(([k, v]) => (state.inv[k] || 0) >= v);
        const full = m.queue.length >= m.slots;
        const label = locked ? `🔒 Mở Lv ${r.unlockLv}` : full ? 'Hàng đợi đầy' : !enough ? 'Thiếu nguyên liệu' : 'Chế biến';
        return `<div class="item-card ${(!locked && enough && !full) ? 'draggable' : ''}" draggable="${(!locked && enough && !full) ? 'true' : 'false'}" data-ri="${ri}" style="opacity:${locked ? 0.65 : 1}">
          <div class="recipe-top"><span class="recipe-ico">${r.icon}</span><div><div class="recipe-name">${r.name}</div><div class="item-sub">⏱ ${r.timeSec}s · ⭐ ${r.xp} XP</div></div></div>
          <div class="req-list">${reqs}</div>
          <button class="btn-primary craft-btn" type="button" data-ri="${ri}" ${(!locked && enough && !full) ? '' : 'disabled'}>${label}</button>
        </div>`;
      }).join('')}</div>`;
    const cb = document.getElementById('btn-collect'); if (cb) cb.addEventListener('click', () => { collectMachine(activeMachineId); renderMachineModal(); });
    const ub = document.getElementById('btn-up-slot'); if (ub) ub.addEventListener('click', () => { if (state.coins < upCost) { showToast('Chưa đủ Xu!', 'warn'); SFX.error(); return; } state.coins -= upCost; m.slots++; SFX.coin(); updateHUD(); saveState(); renderMachineModal(); });
    modalBody.querySelectorAll('.craft-btn').forEach(btn => btn.addEventListener('click', () => enqueueRecipe(activeMachineId, Number(btn.dataset.ri))));
    // Drag-and-drop recipe cards directly into queue bar
    const dz = document.getElementById('machine-dropzone');
    modalBody.querySelectorAll('.item-card.draggable').forEach(card => {
      card.addEventListener('dragstart', e => { e.dataTransfer.setData('text/plain', card.dataset.ri); });
    });
    if (dz) {
      dz.addEventListener('dragover', e => { e.preventDefault(); dz.classList.add('drag-over'); });
      dz.addEventListener('dragleave', () => dz.classList.remove('drag-over'));
      dz.addEventListener('drop', e => {
        e.preventDefault(); dz.classList.remove('drag-over');
        const ri = Number(e.dataTransfer.getData('text/plain'));
        if (!isNaN(ri)) enqueueRecipe(activeMachineId, ri);
      });
    }
  }

  // FARM STORE MODAL (Pillar 8: Seeds, Plots, Animals, Buildings, Decor with Map Preview, Materials)
  function openStoreModal() {
    activeModal = 'store'; document.querySelector('.modal-head').classList.remove('awning');
    modalTitle.textContent = '🛒 Cửa Hàng Nông Trại';
    renderStoreModal(); modalBackdrop.classList.add('open');
  }
  function renderStoreModal() {
    const tabs = [['seeds','🌱 Hạt giống'],['plots','🟫 Ô đất'],['animals','🐄 Vật nuôi'],['buildings','🏠 Công trình'],['decor','🌳 Trang trí'],['materials','🪵 Vật liệu']];
    let html = `<div class="tabs">${tabs.map(([id, lbl]) => `<button class="tab-btn ${storeTab === id ? 'active' : ''}" data-st="${id}" type="button">${lbl}</button>`).join('')}</div>`;

    if (storeTab === 'seeds') {
      html += `<div class="grid-cards">${CROPS.map(cid => {
        const it = ITEMS[cid], locked = !isItemUnlocked(cid), cost = Math.max(3, Math.round(it.basePrice * 0.6));
        return `<div class="item-card" style="opacity:${locked ? 0.6 : 1}">
          <div class="item-card-top"><span>${it.icon} ${it.name}</span><span>Có: ${state.inv[cid] || 0}</span></div>
          <div class="item-sub">⏱ ${it.growSec}s · ${locked ? `🔒 Lv ${it.unlockLv}` : `🪙 ${cost}/hạt`}</div>
          <button class="btn-primary buy-seed-btn" type="button" data-cid="${cid}" data-cost="${cost}" ${(locked || state.coins < cost) ? 'disabled' : ''}>${locked ? `🔒 Lv ${it.unlockLv}` : `Mua ×3 (🪙 ${cost * 3})`}</button>
        </div>`;
      }).join('')}</div>`;
    } else if (storeTab === 'plots') {
      const plotCost = 40 + Math.max(0, state.plots.length - 20) * 20;
      const canBuy = state.plots.length < GAME_CONFIG.maxCustomPlots && state.coins >= plotCost;
      html += `<div class="item-card">
        <div class="item-card-top"><span>🟫 Ô Đất Trồng Trọt Mới</span><span>${state.plots.length}/${GAME_CONFIG.maxCustomPlots} ô</span></div>
        <div class="item-sub">Xem trước vị trí trực tiếp trên bản đồ trước khi mua. Không trừ tiền nếu hủy đặt!</div>
        <button class="btn-primary" id="btn-store-plot" type="button" ${canBuy ? '' : 'disabled'}>${state.plots.length >= GAME_CONFIG.maxCustomPlots ? '✅ Đã đạt tối đa' : `🏗️ Xem trước & Đặt (🪙 ${plotCost})`}</button>
      </div>`;
    } else if (storeTab === 'animals') {
      html += `<div class="grid-cards">${LIVESTOCK_PENS.map(pm => {
        const locked = getBuildingUnlockInfo(pm.id), pa = state.penAnimals[pm.id];
        const full = pa && pa.animals.length >= pa.cap;
        return `<div class="item-card" style="opacity:${locked ? 0.6 : 1}">
          <div class="item-card-top"><span>${ITEMS[pm.product].icon} ${pm.name}</span><span>${pa ? pa.animals.length : 0}/${pa ? pa.cap : pm.maxCap}</span></div>
          <div class="item-sub">Thức ăn: ${ITEMS[pm.feedId].name} · Giá: 🪙 ${pm.animalCost}</div>
          <button class="btn-primary buy-st-anim" type="button" data-pid="${pm.id}" ${(locked || full || state.coins < pm.animalCost) ? 'disabled' : ''}>${locked ? `🔒 Lv ${pm.unlockLv}` : full ? 'Chuồng đầy' : `Mua +1 (🪙 ${pm.animalCost})`}</button>
        </div>`;
      }).join('')}</div>`;
    } else if (storeTab === 'buildings') {
      const list = BUILDINGS.filter(b => b.isMachine || b.isAqua || b.id === 'bee_hive' || b.id === 'shop' || b.id === 'truck');
      html += `<div class="grid-cards">${list.map(b => {
        const lk = getBuildingUnlockInfo(b.id);
        return `<div class="item-card" style="opacity:${lk ? 0.65 : 1}">
          <div class="item-card-top"><span>${b.name}</span><span>${lk ? `🔒 Lv ${lk.level}` : '✅ Đã mở'}</span></div>
          <button class="btn-amber focus-b-btn" type="button" data-bid="${b.id}">📍 Xem trên bản đồ</button>
        </div>`;
      }).join('')}</div>`;
    } else if (storeTab === 'decor') {
      html += `<div class="grid-cards">${GAME_CONFIG.decorCatalog.map(d => {
        const locked = !state.sandboxUnlockAll && state.level < d.lvl;
        const bagCnt = (state.decorBag && state.decorBag[d.id]) || 0;
        return `<div class="item-card" style="opacity:${locked ? 0.6 : 1}">
          <div class="item-card-top"><span>${d.icon} ${d.name}</span><span>${bagCnt > 0 ? `Kho: ${bagCnt}` : `Lv ${d.lvl}`}</span></div>
          <div class="item-sub">Giá: 🪙 ${d.price}${d.rotatable ? ' · Hỗ trợ xoay' : ''}</div>
          <button class="btn-primary place-dec-btn" type="button" data-did="${d.id}" ${(locked || (bagCnt === 0 && state.coins < d.price)) ? 'disabled' : ''}>${locked ? `🔒 Lv ${d.lvl}` : bagCnt > 0 ? `📦 Lấy từ kho (${bagCnt})` : `🏗️ Xem trước (🪙 ${d.price})`}</button>
        </div>`;
      }).join('')}</div>`;
    } else {
      const matIds = ['wood','stone','brick','nail','screw','plank','cement','toolbox','bolt'];
      html += `<div class="grid-cards">${matIds.map(mid => {
        const m = ITEMS[mid], cost = Math.round(m.basePrice * 1.4);
        return `<div class="item-card"><div class="item-card-top"><span>${m.icon} ${m.name}</span><span>Có: ${state.inv[mid] || 0}</span></div><div class="item-sub">Dùng để nâng cấp công trình, kho & mở đất.</div><button class="btn-amber buy-mat-btn" type="button" data-mid="${mid}" data-cost="${cost}" ${state.coins < cost ? 'disabled' : ''}>Mua ×1 (🪙 ${cost})</button></div>`;
      }).join('')}</div>`;
    }

    modalBody.innerHTML = html;
    modalBody.querySelectorAll('[data-st]').forEach(b => b.addEventListener('click', () => { storeTab = b.dataset.st; renderStoreModal(); }));
    modalBody.querySelectorAll('.buy-seed-btn').forEach(b => b.addEventListener('click', () => {
      const cid = b.dataset.cid, cost = Number(b.dataset.cost) * 3;
      if (state.coins < cost || !addItem(cid, 3)) return;
      state.coins -= cost; SFX.coin(); showToast(`🌱 Đã mua 3 hạt ${ITEMS[cid].name}!`, 'good'); updateHUD(); saveState(); renderStoreModal();
    }));
    const sp = document.getElementById('btn-store-plot');
    if (sp) sp.addEventListener('click', () => {
      const plotCost = 40 + Math.max(0, state.plots.length - 20) * 20;
      startPlacementPreview({ type: 'plot', id: 'plot', name: 'Ô đất trồng', cost: plotCost, fromBag: false, rotatable: false });
    });
    modalBody.querySelectorAll('.buy-st-anim').forEach(b => b.addEventListener('click', () => {
      const pm = LIVESTOCK_PENS.find(x => x.id === b.dataset.pid), pa = state.penAnimals[pm.id];
      if (!pm || !pa || pa.animals.length >= pa.cap || state.coins < pm.animalCost) return;
      state.coins -= pm.animalCost; pa.animals.push({ id: `${pm.id}_a${Date.now()}`, state: 'hungry', readyAt: 0 });
      syncPenSummary(pm.id); syncCritterList(pm); addXP(GAME_CONFIG.xpActions.buyAnimal); SFX.animal();
      showToast(`🐾 Đã mua thêm 1 con cho ${pm.name}!`, 'good'); updateHUD(); saveState(); renderStoreModal();
    }));
    modalBody.querySelectorAll('.focus-b-btn').forEach(b => b.addEventListener('click', () => {
      const obj = BUILDINGS.find(x => x.id === b.dataset.bid); closeModal(); if (obj) focusCameraOn(obj.gx, obj.gy, 1.05);
    }));
    modalBody.querySelectorAll('.place-dec-btn').forEach(b => b.addEventListener('click', () => {
      const d = GAME_CONFIG.decorCatalog.find(x => x.id === b.dataset.did); if (!d) return;
      const fromBag = ((state.decorBag && state.decorBag[d.id]) || 0) > 0;
      startPlacementPreview({ type: 'decor', id: d.id, name: d.name, cost: d.price, fromBag, rotatable: !!d.rotatable });
    }));
    modalBody.querySelectorAll('.buy-mat-btn').forEach(b => b.addEventListener('click', () => {
      const mid = b.dataset.mid, cost = Number(b.dataset.cost);
      if (state.coins < cost || !addItem(mid, 1)) return;
      state.coins -= cost; SFX.coin(); showToast(`🪵 Đã mua 1 ${ITEMS[mid].name}!`, 'good'); updateHUD(); saveState(); renderStoreModal();
    }));
  }

  // STORAGE MODAL (Unified Silo & Barn + Near-Full Warnings)
  let storageFilter = 'all', storageQuery = '';
  function getItemGroup(it) {
    if (it.cat) return it.cat;
    if (['egg','duck_egg','pork','milk','goat_milk','wool'].includes(it.id)) return 'livestock';
    if (['carp','tilapia','salmon','shrimp','crab','snail'].includes(it.id)) return 'aqua';
    if (['plank','bolt','feed','feed_poultry','feed_livestock','feed_aqua'].includes(it.id)) return 'material';
    return 'crafted';
  }
  function openStorageModal() {
    activeModal = 'storage'; document.querySelector('.modal-head').classList.remove('awning');
    modalTitle.textContent = '📦 Kho Silo (Nông Sản) & Nhà Kho Barn (Thành Phẩm)';
    renderStorageModal(); modalBackdrop.classList.add('open');
  }
  function renderStorageModal() {
    const sUsed = usedCap('silo'), bUsed = usedCap('barn');
    const sPct = Math.min(100, Math.round((sUsed / state.siloCap) * 100)), bPct = Math.min(100, Math.round((bUsed / state.barnCap) * 100));
    const cats = [['all','Tất cả'],['grain','🌾 Ngũ cốc'],['root','🥕 Củ'],['fruit','🍎 Quả'],['veg','🥦 Rau'],['industrial','☕ Công nghiệp'],['livestock','🐮 Chăn nuôi'],['aqua','🐟 Thủy sản'],['crafted','🏭 Thành phẩm'],['material','🥣 Thức ăn & Vật liệu']];
    const storageGridHTML = () => {
      const items = Object.values(ITEMS).filter(i => (state.inv[i.id] || 0) > 0)
        .filter(i => storageFilter === 'all' || getItemGroup(i) === storageFilter)
        .filter(i => !storageQuery || i.name.toLowerCase().includes(storageQuery.toLowerCase()));
      return items.map(i => `<div class="item-card" style="flex-direction:row;align-items:center;justify-content:space-between;">
          <div style="display:flex;align-items:center;gap:8px;"><span style="font-size:24px">${i.icon}</span><div><div style="font-weight:800;font-size:13px">${i.name}</div><div class="item-sub">${i.storage === 'silo' ? 'Silo' : 'Barn'} · 🪙 ${i.maxPrice}</div></div></div>
          <strong style="font-size:14px;color:var(--wood-dark)">×${state.inv[i.id]}</strong>
        </div>`).join('') || '<p class="item-sub">Không có vật phẩm phù hợp trong kho.</p>';
    };
    modalBody.innerHTML = `
      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:10px;">
        <div class="item-card">
          <div class="item-card-top"><span>🌾 Kho Silo</span><span>${sUsed} / ${state.siloCap} ${sPct >= 85 ? '⚠️' : ''}</span></div>
          <div class="cap-bar"><div class="cap-fill" style="width:${sPct}%;background:${sPct >= 90 ? '#dc2626' : sPct >= 80 ? '#f59e0b' : ''}"></div></div>
          <button class="btn-amber" id="btn-up-silo" type="button" style="margin-top:4px">Nâng +50 (100🪙 + 1🪵 + 1🔩)</button>
        </div>
        <div class="item-card">
          <div class="item-card-top"><span>🏠 Nhà Kho Barn</span><span>${bUsed} / ${state.barnCap} ${bPct >= 85 ? '⚠️' : ''}</span></div>
          <div class="cap-bar"><div class="cap-fill" style="width:${bPct}%;background:${bPct >= 90 ? '#dc2626' : bPct >= 80 ? '#f59e0b' : ''}"></div></div>
          <button class="btn-amber" id="btn-up-barn" type="button" style="margin-top:4px">Nâng +50 (100🪙 + 1🪵 + 1🔩)</button>
        </div>
      </div>
      <div class="filter-row"><input class="search-input" id="storage-search" type="text" placeholder="🔍 Tìm vật phẩm trong kho..." value="${esc(storageQuery)}"></div>
      <div class="filter-row">${cats.map(([id, lbl]) => `<button type="button" class="chip-btn ${storageFilter === id ? 'active' : ''}" data-sf="${id}">${lbl}</button>`).join('')}</div>
      <div class="grid-cards" id="storage-grid">${storageGridHTML()}</div>`;
    const up = k => {
      if (state.coins < 100 || (state.inv.plank || 0) < 1 || (state.inv.bolt || 0) < 1) { showToast('Cần 100 Xu, 1 Ván gỗ và 1 Đinh tán!', 'warn'); SFX.error(); return; }
      state.coins -= 100; consumeItem('plank', 1); consumeItem('bolt', 1);
      if (k === 'silo') state.siloCap += 50; else state.barnCap += 50;
      SFX.levelup(); showToast(`Nâng cấp ${k === 'silo' ? 'Silo' : 'Barn'} +50 thành công!`, 'good'); updateHUD(); saveState(); renderStorageModal();
    };
    document.getElementById('btn-up-silo').addEventListener('click', () => up('silo'));
    document.getElementById('btn-up-barn').addEventListener('click', () => up('barn'));
    document.getElementById('storage-search').addEventListener('input', e => { storageQuery = e.target.value; document.getElementById('storage-grid').innerHTML = storageGridHTML(); });
    modalBody.querySelectorAll('[data-sf]').forEach(b => b.addEventListener('click', () => { storageFilter = b.dataset.sf; renderStorageModal(); }));
  }

  // ORDER BOARD & DELIVERY QUEUE MODAL (Pillar 10)
  function openTruckModal() {
    if (!isFeatureUnlocked('truck_delivery')) { SFX.error(); showToast('🔒 Hệ thống Giao Hàng Xe Tải sẽ mở khóa ở Cấp 2!', 'warn'); return; }
    activeModal = 'truck'; document.querySelector('.modal-head').classList.remove('awning');
    modalTitle.textContent = '🚚 Bảng Đơn Hàng & Hàng Đợi Xe Giao';
    renderTruckModal(); modalBackdrop.classList.add('open');
  }
  function renderTruckModal() {
    const q = state.deliveryQueue || [], now = Date.now();
    const queueHtml = q.length
      ? `<div class="market-bar" style="flex-direction:column;align-items:stretch;gap:6px;">
           <strong style="font-size:13px;color:var(--wood-dark)">🚛 Hàng đợi giao hàng (${q.filter(d => d.status !== 'completed').length} đang xử lý):</strong>
           ${q.slice().reverse().map(d => {
             const stLabel = d.status === 'pending' ? '⏳ Chờ giao' : d.status === 'delivering' ? '🚚 Đang giao' : '✅ Hoàn thành';
             return `<div style="display:flex;justify-content:space-between;align-items:center;background:#fff;border:1.5px solid #e7d3b7;border-radius:10px;padding:6px 10px;gap:8px;flex-wrap:wrap;">
               <div><strong style="font-size:12.5px">${esc(d.buyer)}</strong> <span class="item-sub">· 🪙 ${d.coins} · ⭐ ${d.xp} XP</span></div>
               <span class="status-pill ${d.status}">${stLabel}</span>
             </div>`;
           }).join('')}
         </div>`
      : `<div class="market-bar"><span class="item-sub">Chọn đơn đủ hàng để điều xe tải nhỏ giao ngay! Bỏ đơn sẽ tạo đơn mới sau ${GAME_CONFIG.orderCooldownSec}s.</span></div>`;

    modalBody.innerHTML = `${queueHtml}
      <div class="grid-cards">${state.orders.map((o, idx) => {
        if (o && o.cooldownUntil) {
          const left = Math.max(1, Math.ceil((o.cooldownUntil - now) / 1000));
          return `<div class="item-card" style="justify-content:center;align-items:center;text-align:center;min-height:130px;opacity:0.8">
            <div style="font-size:24px">⏳</div>
            <strong>Đang chờ đơn mới...</strong>
            <div class="item-sub" data-ocd="${o.cooldownUntil}">Xuất hiện sau ~${left}s</div>
          </div>`;
        }
        const ok = Object.entries(o.req).every(([k, v]) => (state.inv[k] || 0) >= v);
        const rh = Object.entries(o.req).map(([k, v]) => `<div style="color:${(state.inv[k] || 0) >= v ? '#15803d' : '#b91c1c'};font-weight:700">${ITEMS[k].icon} ${ITEMS[k].name}: ${state.inv[k] || 0}/${v}</div>`).join('');
        return `<div class="item-card">
          <div class="item-card-top"><span>${esc(o.buyer)}</span><span class="status-pill ${ok ? 'completed' : 'missing'}">${ok ? '✅ Đủ hàng' : '⚠️ Thiếu'}</span></div>
          <div class="item-sub">${rh}</div>
          <div style="font-size:12.5px;font-weight:800;color:var(--amber-dark)">🪙 ${o.coins} · ⭐ ${o.xp} XP</div>
          <div style="display:flex;gap:5px">
            <button class="btn-primary ship-btn" style="flex:1" type="button" data-idx="${idx}" ${ok ? '' : 'disabled'}>🚚 Giao</button>
            <button class="btn-ghost skip-btn" type="button" data-idx="${idx}">Bỏ đơn</button>
          </div>
        </div>`;
      }).join('')}</div>`;

    modalBody.querySelectorAll('.ship-btn').forEach(b => b.addEventListener('click', () => {
      const idx = Number(b.dataset.idx), o = state.orders[idx];
      if (!o || o.cooldownUntil) return;
      for (const [k, v] of Object.entries(o.req)) if ((state.inv[k] || 0) < v) { showToast('Không đủ hàng trong kho!', 'warn'); SFX.error(); return; }
      for (const [k, v] of Object.entries(o.req)) consumeItem(k, v);
      state.deliveryQueue.push({
        id: 'dlv_' + Date.now() + '_' + Math.random().toString(36).slice(2, 5),
        buyer: o.buyer, req: o.req, coins: o.coins, xp: o.xp,
        status: 'pending', rewarded: false,
        colorIdx: state.deliveryQueue.length % GAME_CONFIG.delivery.colors.length, createdAt: Date.now()
      });
      state.orders[idx] = generateOrder();
      SFX.craft(); showToast(`📦 Đã xếp đơn ${o.buyer} vào hàng đợi xe giao!`, '');
      updateHUD(); saveState(); renderTruckModal(); dispatchNextDelivery(Date.now());
    }));
    modalBody.querySelectorAll('.skip-btn').forEach(b => b.addEventListener('click', () => {
      const idx = Number(b.dataset.idx);
      state.orders[idx] = { cooldownUntil: Date.now() + GAME_CONFIG.orderCooldownSec * 1000 };
      saveState(); renderTruckModal();
    }));
  }

  // ROADSIDE MARKET + FRIENDS MARKET (Pillar 11 — with Advertise Boost)
  let marketFilter = 'all', marketQuery = '', editingSlotIdx = null, draftItem = null, draftQty = 1, draftPrice = 10;
  function sellableItems() {
    return Object.values(ITEMS).filter(i => (state.inv[i.id] || 0) > 0)
      .filter(i => getItemGroup(i) !== 'material')
      .filter(i => marketFilter === 'all' || getItemGroup(i) === marketFilter)
      .filter(i => !marketQuery || i.name.toLowerCase().includes(marketQuery.toLowerCase()));
  }
  function pickGridInner(list) {
    return list.map(i => `<button type="button" class="item-card pick-item-btn" data-pid="${i.id}" style="cursor:pointer;text-align:left;border-color:${draftItem === i.id ? 'var(--green-main)' : '#e7d3b7'};background:${draftItem === i.id ? '#dcfce7' : '#fff'};padding:6px 8px;">
      <div style="display:flex;justify-content:space-between;align-items:center;font-weight:800;font-size:12px;"><span>${i.icon} ${i.name}</span><span>×${state.inv[i.id]}</span></div></button>`).join('') || '<p class="item-sub">Không tìm thấy vật phẩm trong kho.</p>';
  }
  function bindPickButtons() {
    modalBody.querySelectorAll('.pick-item-btn').forEach(b => b.addEventListener('click', () => { draftItem = b.dataset.pid; draftQty = 1; draftPrice = ITEMS[draftItem].maxPrice; renderShopModal(); }));
  }
  function openShopModal() {
    if (!isFeatureUnlocked('shop')) { SFX.error(); showToast('🔒 Quầy Nông Sản & Chợ sẽ mở khóa ở Cấp 2!', 'warn'); return; }
    activeModal = 'shop'; editingSlotIdx = null;
    document.querySelector('.modal-head').classList.add('awning');
    modalTitle.textContent = '🏪 Quầy Nông Sản & Chợ Bạn Bè';
    renderShopModal(); modalBackdrop.classList.add('open');
  }
  function renderShopModal() {
    const usedSlots = state.myShop.filter(Boolean).length;
    let html = `<div class="tabs">
      <button class="tab-btn ${shopTab === 'mine' ? 'active' : ''}" id="tab-mine" type="button">🏪 Quầy Của Tôi (${usedSlots}/6)</button>
      <button class="tab-btn ${shopTab === 'friends' ? 'active' : ''}" id="tab-friends" type="button">📰 Chợ Bạn Bè</button>
    </div>`;
    if (shopTab === 'mine') {
      const hasUnsold = state.myShop.some(s => s && !s.sold);
      html += `<div class="market-bar"><span style="font-weight:800;font-size:13px;color:var(--wood-dark)">Gian hàng: ${usedSlots}/6 ô</span>
        ${hasUnsold ? `<button class="btn-amber" id="btn-ad-boost" type="button">📢 Quảng cáo (Bán nhanh hơn)</button>` : '<span class="item-sub">Chạm ô trống để đăng bán nông sản.</span>'}</div>`;
      if (editingSlotIdx !== null) {
        const existing = state.myShop[editingSlotIdx];
        const cats = [['all','Tất cả'],['grain','🌾 Ngũ cốc'],['root','🥕 Củ'],['fruit','🍎 Quả'],['veg','🥦 Rau'],['industrial','☕ Công nghiệp'],['livestock','🐮 Chăn nuôi'],['aqua','🐟 Thủy sản'],['crafted','🏭 Thành phẩm']];
        const sellable = sellableItems();
        if (!existing && !draftItem && sellable.length > 0) { draftItem = sellable[0].id; draftQty = 1; draftPrice = ITEMS[draftItem].maxPrice; }
        const activeIt = existing ? ITEMS[existing.item] : (draftItem ? ITEMS[draftItem] : null);
        const minP = activeIt ? Math.max(1, draftQty) : 1, maxP = activeIt ? activeIt.maxPrice * draftQty : 10;
        if (draftPrice < minP) draftPrice = minP; if (draftPrice > maxP) draftPrice = maxP;
        html += `<div class="listing-editor">
          <div style="display:flex;justify-content:space-between;align-items:center;"><strong style="font-size:14px;color:var(--wood-dark)">${existing ? `✏️ Sửa giá Ô #${editingSlotIdx + 1}` : `✨ Đăng bán Ô #${editingSlotIdx + 1}`}</strong><button class="btn-ghost" id="btn-cancel-edit" type="button">Quay lại</button></div>
          ${!existing ? `<div class="filter-row"><input class="search-input" id="market-search" type="text" placeholder="🔍 Tìm sản phẩm..." value="${esc(marketQuery)}"></div>
            <div class="filter-row">${cats.map(([id, lbl]) => `<button type="button" class="chip-btn ${marketFilter === id ? 'active' : ''}" data-mf="${id}">${lbl}</button>`).join('')}</div>
            <div id="pick-grid" style="display:grid;grid-template-columns:repeat(auto-fill,minmax(124px,1fr));gap:6px;max-height:145px;overflow-y:auto;">${pickGridInner(sellable)}</div>` : ''}
          ${activeIt ? `<div class="stepper-row">
            <div style="display:flex;align-items:center;gap:10px;"><span style="font-size:34px">${activeIt.icon}</span><div><div style="font-weight:800;font-size:14.5px">${activeIt.name}</div><div class="item-sub">Phạm vi giá: ${minP}–${maxP} Xu</div></div></div>
            ${!existing ? `<div class="stepper-ctrls"><span style="font-size:12px;font-weight:700">SL:</span><button class="step-btn" id="btn-qty-minus" type="button">−</button><strong style="min-width:24px;text-align:center">${draftQty}</strong><button class="step-btn" id="btn-qty-plus" type="button">+</button><button class="btn-ghost" id="btn-qty-max" type="button">Max</button></div>` : `<strong>SL: ×${existing.qty}</strong>`}
            <div class="stepper-ctrls"><span style="font-size:12px;font-weight:700">Giá:</span><button class="step-btn" id="btn-price-minus" type="button">−</button><strong style="min-width:50px;text-align:center;color:var(--amber-dark)">🪙 ${draftPrice}</strong><button class="step-btn" id="btn-price-plus" type="button">+</button><button class="btn-ghost" id="btn-price-max" type="button">Trần</button></div>
          </div><div style="display:flex;justify-content:flex-end;"><button class="btn-primary" id="btn-confirm-list" type="button" style="padding:9px 18px;font-size:13.5px;">📣 ${existing ? 'Cập nhật giá' : 'Đăng bán ngay'}</button></div>` : ''}
        </div>`;
      } else {
        html += `<div class="stall-grid">${state.myShop.map((sl, idx) => {
          if (!sl) return `<div class="stall-crate empty"><div style="font-size:28px;opacity:0.55">🧺</div><div class="item-sub">Ô #${idx + 1}</div><button class="btn-amber open-picker-btn" type="button" data-slot="${idx}">+ Thêm</button></div>`;
          const it = ITEMS[sl.item];
          if (sl.sold) return `<div class="stall-crate sold"><span class="stall-qty">×${sl.qty}</span><div class="stall-ico">${it.icon}</div><div style="font-weight:800;font-size:13px">${it.name}</div><div class="stall-price">Đã bán!</div><button class="btn-primary collect-shop-btn" type="button" data-slot="${idx}" style="width:100%">🪙 +${sl.price} Xu</button></div>`;
          const left = Math.max(1, Math.ceil((sl.buyAt - Date.now()) / 1000));
          return `<div class="stall-crate"><span class="stall-qty">×${sl.qty}</span><div class="stall-ico">${it.icon}</div><div style="font-weight:800;font-size:13px">${it.name}</div><div class="stall-price">🪙 ${sl.price}</div><div class="item-sub" data-bt="${sl.buyAt}">⏳ Khách ~${left}s</div><div style="display:flex;gap:5px;width:100%"><button class="btn-ghost edit-slot-btn" style="flex:1" type="button" data-slot="${idx}">✏️</button><button class="btn-danger-3d remove-slot-btn" style="flex:1" type="button" data-slot="${idx}">↩️</button></div></div>`;
        }).join('')}</div>`;
      }
    } else {
      html += `<div class="market-bar"><span style="font-weight:800;font-size:13px;color:var(--wood-dark)">📰 Báo Nông Trại — Chợ Bạn Bè</span><button class="btn-amber" id="btn-ref-f" type="button">🔄 Làm mới</button></div>
        <div class="stall-grid">${state.friendStalls.map((s, idx) => {
          const it = ITEMS[s.item];
          return `<div class="stall-crate" style="opacity:${s.sold ? 0.55 : 1}"><span class="stall-qty">×${s.qty}</span><div style="font-size:11.5px;font-weight:800;color:var(--text-muted)">${s.avatar} ${s.friend}</div><div class="stall-ico">${it.icon}</div><div style="font-weight:800;font-size:13.5px">${it.name}</div><div class="stall-price">🪙 ${s.price}</div><button class="btn-primary buy-f-btn" style="width:100%" type="button" data-idx="${idx}" ${s.sold ? 'disabled' : ''}>${s.sold ? 'Hết hàng' : '🛒 Mua'}</button></div>`;
        }).join('')}</div>`;
    }
    modalBody.innerHTML = html;
    document.getElementById('tab-mine').addEventListener('click', () => { shopTab = 'mine'; editingSlotIdx = null; renderShopModal(); });
    document.getElementById('tab-friends').addEventListener('click', () => { shopTab = 'friends'; editingSlotIdx = null; renderShopModal(); });
    if (shopTab === 'mine') {
      const adBtn = document.getElementById('btn-ad-boost');
      if (adBtn) adBtn.addEventListener('click', () => {
        state.myShop.forEach(s => { if (s && !s.sold) s.buyAt = Math.min(s.buyAt, Date.now() + 3000); });
        SFX.coin(); showToast('📢 Đã phát quảng cáo! Khách đang ghé mua ngay!', 'good'); saveState(); renderShopModal();
      });
      modalBody.querySelectorAll('.open-picker-btn').forEach(b => b.addEventListener('click', () => { editingSlotIdx = Number(b.dataset.slot); draftItem = null; draftQty = 1; draftPrice = 10; renderShopModal(); }));
      modalBody.querySelectorAll('.edit-slot-btn').forEach(b => b.addEventListener('click', () => { editingSlotIdx = Number(b.dataset.slot); const sl = state.myShop[editingSlotIdx]; draftItem = sl.item; draftQty = sl.qty; draftPrice = sl.price; renderShopModal(); }));
      modalBody.querySelectorAll('.remove-slot-btn').forEach(b => b.addEventListener('click', () => { const i = Number(b.dataset.slot), sl = state.myShop[i]; if (!sl || sl.sold) return; if (!addItem(sl.item, sl.qty)) return; state.myShop[i] = null; SFX.plant(); updateHUD(); saveState(); renderShopModal(); }));
      modalBody.querySelectorAll('.collect-shop-btn').forEach(b => b.addEventListener('click', () => {
        const i = Number(b.dataset.slot), sl = state.myShop[i]; if (!sl || !sl.sold) return;
        state.coins += sl.price; addXP(GAME_CONFIG.xpActions.sellShop); recordStat('sold', 1);
        state.myShop[i] = null; SFX.coin(); showToast(`🪙 Nhận +${sl.price} Xu từ quầy hàng!`, 'good'); updateHUD(); saveState(); renderShopModal();
      }));
      const cancelBtn = document.getElementById('btn-cancel-edit'); if (cancelBtn) cancelBtn.addEventListener('click', () => { editingSlotIdx = null; renderShopModal(); });
      const ms = document.getElementById('market-search'); if (ms) ms.addEventListener('input', e => { marketQuery = e.target.value; const g = document.getElementById('pick-grid'); if (g) { g.innerHTML = pickGridInner(sellableItems()); bindPickButtons(); } });
      modalBody.querySelectorAll('[data-mf]').forEach(b => b.addEventListener('click', () => { marketFilter = b.dataset.mf; renderShopModal(); }));
      bindPickButtons();
      const activeIt = editingSlotIdx !== null && state.myShop[editingSlotIdx] ? ITEMS[state.myShop[editingSlotIdx].item] : (draftItem ? ITEMS[draftItem] : null);
      const on = (id, fn) => { const el = document.getElementById(id); if (el) el.addEventListener('click', fn); };
      if (activeIt) {
        on('btn-qty-minus', () => { draftQty = Math.max(1, draftQty - 1); draftPrice = activeIt.maxPrice * draftQty; renderShopModal(); });
        on('btn-qty-plus', () => { draftQty = Math.min(Math.min(10, state.inv[activeIt.id] || 1), draftQty + 1); draftPrice = activeIt.maxPrice * draftQty; renderShopModal(); });
        on('btn-qty-max', () => { draftQty = Math.min(10, state.inv[activeIt.id] || 1); draftPrice = activeIt.maxPrice * draftQty; renderShopModal(); });
        on('btn-price-minus', () => { draftPrice = Math.max(draftQty, draftPrice - Math.max(1, Math.round(activeIt.basePrice * 0.5))); renderShopModal(); });
        on('btn-price-plus', () => { draftPrice = Math.min(activeIt.maxPrice * draftQty, draftPrice + Math.max(1, Math.round(activeIt.basePrice * 0.5))); renderShopModal(); });
        on('btn-price-max', () => { draftPrice = activeIt.maxPrice * draftQty; renderShopModal(); });
        on('btn-confirm-list', () => {
          const existing = state.myShop[editingSlotIdx];
          if (existing) { if (!existing.sold) existing.price = draftPrice; }
          else {
            if (!consumeItem(activeIt.id, draftQty)) { showToast('Không đủ hàng trong kho!', 'warn'); return; }
            state.myShop[editingSlotIdx] = { item: activeIt.id, qty: draftQty, price: draftPrice, buyAt: Date.now() + 12000, sold: false };
            showToast(`📣 Đã bày bán ${draftQty} ${activeIt.name} giá ${draftPrice} Xu!`, 'good');
          }
          SFX.craft(); editingSlotIdx = null; updateHUD(); saveState(); renderShopModal();
        });
      }
    } else {
      const rf = document.getElementById('btn-ref-f');
      if (rf) rf.addEventListener('click', () => {
        const pool = ['plank','bolt','milk','egg','honey','pizza','bread','cake','cheese','shrimp','crab','apple','strawberry'];
        const names = [['🧑‍🌾','Nông trại Minh'],['👩‍🌾','Vườn của Lan'],['🤠','Trại Bò Tuấn'],['👩‍🍳','Bếp Bánh Linh'],['👨‍🌾','Trang trại Hùng'],['👧','Vườn Hoa Mai']];
        state.friendStalls = names.map(([av, nm]) => { const id = pool[Math.floor(Math.random() * pool.length)]; const qty = 1 + Math.floor(Math.random() * 3); return { friend: nm, avatar: av, item: id, qty, price: Math.round(ITEMS[id].maxPrice * qty * 0.85), sold: false }; });
        SFX.plant(); saveState(); renderShopModal();
      });
      modalBody.querySelectorAll('.buy-f-btn').forEach(b => b.addEventListener('click', () => {
        const s = state.friendStalls[Number(b.dataset.idx)]; if (!s || s.sold) return;
        if (state.coins < s.price) { showToast('Không đủ Xu!', 'warn'); SFX.error(); return; }
        if (!addItem(s.item, s.qty)) return;
        state.coins -= s.price; s.sold = true; SFX.coin();
        showToast(`🛒 Đã mua ${s.qty} ${ITEMS[s.item].name}!`, 'good'); updateHUD(); saveState(); renderShopModal();
      }));
    }
  }

  // QUESTS, LAND EXPANSION & SETTINGS MODALS
  let questTab = 'tutorial';
  function openQuestsModal() { activeModal = 'quests'; document.querySelector('.modal-head').classList.remove('awning'); modalTitle.textContent = '📋 Nhiệm Vụ Hướng Dẫn & Thành Tựu'; renderQuestsModal(); modalBackdrop.classList.add('open'); }
  function renderQuestsModal() {
    let body = `<div class="tabs"><button class="tab-btn ${questTab === 'tutorial' ? 'active' : ''}" id="qtab-tut" type="button">🧭 Chuỗi Hướng Dẫn</button><button class="tab-btn ${questTab === 'milestone' ? 'active' : ''}" id="qtab-mil" type="button">🏆 Thành Tựu Nông Trại</button></div>`;
    if (questTab === 'tutorial') {
      body += GAME_CONFIG.tutorialQuests.map((q, idx) => {
        const done = !!(state.completedTutorials && state.completedTutorials[q.id]);
        const cur = Math.min(q.goal, q.stat === 'levelReached' ? state.level : ((state.stats && state.stats[q.stat]) || 0));
        return `<div class="quest-row" style="opacity:${done ? 0.72 : 1}"><div><div style="font-weight:800;font-size:13.5px">${idx + 1}. ${q.title} ${done ? '✅' : ''}</div><div class="item-sub">${q.desc}</div><div class="item-sub">Tiến độ: <strong>${cur}/${q.goal}</strong> · Thưởng: 🪙 ${q.coins} · ⭐ ${q.xp} XP · 💎 ${q.dia}</div></div>${done ? '<span class="status-pill completed">✓ Hoàn thành</span>' : `<button class="btn-amber go-tut-btn" type="button" data-tid="${q.id}">👉 Đi tới</button>`}</div>`;
      }).join('');
    } else {
      body += GAME_CONFIG.milestoneQuests.map(q => {
        const cur = Math.min(q.goal, (state.stats && state.stats[q.stat]) || 0), claimed = state.claimedQuests && state.claimedQuests[q.id], done = cur >= q.goal;
        return `<div class="quest-row"><div><div style="font-weight:800;font-size:13.5px">${q.title}</div><div class="item-sub">Tiến độ: <strong>${cur}/${q.goal}</strong> · Thưởng: 🪙 ${q.coins} · ⭐ ${q.xp} XP · 💎 ${q.dia}</div></div><button class="btn-primary claim-q-btn" type="button" data-qid="${q.id}" ${(!done || claimed) ? 'disabled' : ''}>${claimed ? '✓ Đã nhận' : done ? '🎁 Nhận thưởng' : `${cur}/${q.goal}`}</button></div>`;
      }).join('');
    }
    modalBody.innerHTML = body;
    document.getElementById('qtab-tut').addEventListener('click', () => { questTab = 'tutorial'; renderQuestsModal(); });
    document.getElementById('qtab-mil').addEventListener('click', () => { questTab = 'milestone'; renderQuestsModal(); });
    modalBody.querySelectorAll('.go-tut-btn').forEach(b => b.addEventListener('click', () => focusQuestTarget(GAME_CONFIG.tutorialQuests.find(x => x.id === b.dataset.tid))));
    modalBody.querySelectorAll('.claim-q-btn').forEach(b => b.addEventListener('click', () => {
      const q = GAME_CONFIG.milestoneQuests.find(x => x.id === b.dataset.qid); if (!q || state.claimedQuests[q.id]) return;
      state.claimedQuests[q.id] = true; state.coins += q.coins; state.diamonds = (state.diamonds || 0) + q.dia; addXP(q.xp);
      SFX.levelup(); showToast(`🎁 Nhận +${q.coins} Xu, +${q.dia} Kim cương!`, 'good'); updateHUD(); saveState(); renderQuestsModal();
    }));
  }

  function openExpandModal() {
    activeModal = 'expand'; document.querySelector('.modal-head').classList.remove('awning');
    modalTitle.textContent = '🗺️ Mở Rộng Đất & Quy Hoạch Trang Trại';
    const tier = state.landTier || 0, next = LAND_TIERS[tier + 1];
    const area = Math.round(landMaxX() * LAND_MAX_Y), dims = `${Math.round(landMaxX())}×${Math.round(LAND_MAX_Y)}`;
    const ce = GAME_CONFIG.cropExpandCost, ceLvOk = state.level >= ce.lvl || state.sandboxUnlockAll;
    const ceResOk = state.coins >= ce.coins && (state.inv.plank || 0) >= ce.plank && (state.inv.bolt || 0) >= ce.bolt;
    const ceReason = !ceLvOk ? `Cần đạt Cấp ${ce.lvl}` : (!ceResOk ? 'Chưa đủ Xu hoặc Ván gỗ / Đinh tán' : '');
    const plotCard = state.landExpanded
      ? `<div class="item-card"><div class="item-card-top"><span>✅ Đã mở rộng khu ruộng (+5 ô)</span></div><div class="item-sub">Hiện có ${state.plots.length} ô đất trồng trọt.</div></div>`
      : `<div class="item-card"><div class="item-card-top"><span>🌱 Mở thêm Khu Ruộng Mới (+5 ô)</span></div><div class="item-sub">Cần: <strong>Lv ${ce.lvl}</strong> · <strong>🪙 ${ce.coins}</strong> · <strong>🪵 ${ce.plank}</strong> (${state.inv.plank || 0}) · <strong>🔩 ${ce.bolt}</strong> (${state.inv.bolt || 0})</div>${ceReason ? `<div class="item-sub" style="color:var(--danger);font-weight:700">⚠️ ${ceReason}</div>` : ''}<button class="btn-primary" id="btn-do-expand" type="button" ${(ceLvOk && ceResOk) ? '' : 'disabled'}>🚜 Mở rộng ruộng</button></div>`;
    let landInner = `<div class="item-sub">✅ Đã mở toàn bộ diện tích đất!</div>`;
    if (next) {
      const lvOk = state.level >= next.lvl || state.sandboxUnlockAll;
      const reqEntries = Object.entries(next.reqItems || {}), itemsOk = reqEntries.every(([k, v]) => (state.inv[k] || 0) >= v), coinsOk = state.coins >= next.cost;
      const reason = !lvOk ? `Cần đạt Cấp ${next.lvl}` : (!coinsOk ? `Thiếu ${next.cost - state.coins} Xu` : (!itemsOk ? 'Chưa đủ Ván gỗ / Đinh tán' : ''));
      const reqStr = reqEntries.map(([k, v]) => `${ITEMS[k].icon} ${v} (${state.inv[k] || 0})`).join(' · ');
      landInner = `<div class="item-sub">Khu kế tiếp: <strong>${next.name}</strong> → <strong>${Math.round(next.maxX * LAND_MAX_Y)} ô</strong></div><div class="item-sub">Cần: <strong>Lv ${next.lvl}</strong> · <strong>🪙 ${next.cost}</strong>${reqStr ? ' · ' + reqStr : ''}</div>${reason ? `<div class="item-sub" style="color:var(--danger);font-weight:700">⚠️ ${reason}</div>` : ''}<button class="btn-primary" id="btn-do-land" type="button" ${(lvOk && coinsOk && itemsOk) ? '' : 'disabled'}>${!lvOk ? '🔒 Mở ở Lv ' + next.lvl : '🌍 Mở rộng đất ngay'}</button>`;
    }
    modalBody.innerHTML = `<div class="item-card"><div class="item-card-top"><span>🗺️ Diện tích đất: ${area} ô (${dims})</span></div>${landInner}</div>` + plotCard;
    const lb = document.getElementById('btn-do-land');
    if (lb) lb.addEventListener('click', () => {
      if (!next) return;
      state.coins -= next.cost; Object.entries(next.reqItems || {}).forEach(([k, v]) => consumeItem(k, v));
      state.landTier = tier + 1; recordStat('expanded', 1); addXP(GAME_CONFIG.xpActions.expandLand);
      SFX.levelup(); confetti(cam.x, cam.y - 20); showToast(`🎉 Đã mở rộng ${next.name}!`, 'good'); updateHUD(); saveState(); openExpandModal();
    });
    const ex = document.getElementById('btn-do-expand');
    if (ex) ex.addEventListener('click', () => {
      state.coins -= ce.coins; consumeItem('plank', ce.plank); consumeItem('bolt', ce.bolt);
      state.landExpanded = true;
      for (let r = 0; r < 5; r++) state.plots.push({ id: Date.now() + r, gx: 12, gy: 10 + r, crop: null, plantedAt: 0, watered: false, growthSecAccum: 0 });
      recordStat('expanded', 1); addXP(GAME_CONFIG.xpActions.expandLand);
      SFX.levelup(); confetti(cam.x, cam.y - 20); showToast('🎉 Đã mở rộng thêm 5 ô ruộng mới!', 'good'); updateHUD(); saveState(); openExpandModal();
    });
    modalBackdrop.classList.add('open');
  }

  function openSettingsModal() {
    activeModal = 'settings'; document.querySelector('.modal-head').classList.remove('awning');
    modalTitle.textContent = `⚙️ Cài Đặt & Chủ Đề (${GAME_CONFIG.gameVersion})`;
    const st = state.settings;
    modalBody.innerHTML = `
      <div class="quest-row"><div><strong>🎵 Nhạc nền (BGM)</strong></div><button class="btn-amber" id="btn-toggle-bgm" type="button">${bgmEnabled ? '🔊 Bật' : '🔇 Tắt'}</button></div>
      <div class="quest-row"><div><strong>🔔 Âm thanh (SFX)</strong></div><button class="btn-amber" id="btn-toggle-sfx" type="button">${soundEnabled ? '🔊 Bật' : '🔇 Tắt'}</button></div>
      <div class="quest-row"><div><strong>🎚️ Âm lượng tổng (${st.volume ?? 85}%)</strong></div><input type="range" id="set-vol" min="0" max="100" value="${st.volume ?? 85}"></div>
      <div class="quest-row"><div><strong>🌤️ Chu kỳ Ngày & Đêm</strong></div><button class="btn-amber" id="btn-toggle-dn" type="button">${st.dayNight !== false ? '✅ Bật' : 'Tắt'}</button></div>
      <div class="quest-row"><div><strong>🌦️ Hiệu ứng Thời tiết</strong></div><button class="btn-amber" id="btn-toggle-wx" type="button">${st.weatherFx !== false ? '✅ Bật' : 'Tắt'}</button></div>
      <div class="quest-row"><div><strong>🍃 Hiệu ứng Môi trường & Mùa</strong></div><button class="btn-amber" id="btn-toggle-env" type="button">${st.envFx !== false ? '✅ Bật' : 'Tắt'}</button></div>
      <div class="quest-row"><div><strong>🖥️ Chất lượng Đồ họa</strong></div><button class="btn-ghost" id="btn-toggle-qual" type="button">${st.quality === 'low' ? 'Thấp' : st.quality === 'medium' ? 'Trung bình' : 'Cao'}</button></div>
      <div class="quest-row"><div><strong>⚡ Giới hạn FPS</strong></div><button class="btn-ghost" id="btn-toggle-fps" type="button">${st.fpsCap === 30 ? '30 FPS (Tiết kiệm)' : '60 FPS (Mượt)'}</button></div>
      <div class="item-card"><div class="item-card-top"><span>🎨 Chủ đề Mùa & Lễ Hội (không đổi bố cục của bạn)</span></div>
        <div class="filter-row">${GAME_CONFIG.themes.map(th => `<button type="button" class="chip-btn ${(st.theme || 'summer') === th.id ? 'active' : ''} set-th-btn" data-th="${th.id}">${th.icon} ${th.name}</button>`).join('')}</div>
      </div>
      <div class="quest-row"><div><strong>🔓 Chế độ Mở Khóa Toàn Bộ</strong><div class="item-sub">Dùng để kiểm thử nhanh mọi công trình.</div></div><button class="btn-amber" id="btn-toggle-sandbox" type="button">${state.sandboxUnlockAll ? '✅ Đang bật' : '🔒 Theo cấp độ'}</button></div>
      <div class="quest-row"><div><strong>💬 Phản hồi lỗi bản Beta</strong><div class="item-sub">Ngôn ngữ: Tiếng Việt · Phiên bản: ${GAME_CONFIG.gameVersion}</div></div><button class="btn-ghost" id="btn-set-fb" type="button">Gửi phản hồi</button></div>`;
    document.getElementById('btn-toggle-bgm').addEventListener('click', () => { toggleBGM(!bgmEnabled); st.bgm = bgmEnabled; saveState(); openSettingsModal(); });
    document.getElementById('btn-toggle-sfx').addEventListener('click', () => { soundEnabled = !soundEnabled; st.sfx = soundEnabled; document.getElementById('btn-sound').textContent = soundEnabled ? '🔊' : '🔇'; saveState(); openSettingsModal(); });
    document.getElementById('set-vol').addEventListener('input', e => { st.volume = Number(e.target.value); masterVolume = st.volume / 100; saveState(); });
    document.getElementById('btn-toggle-dn').addEventListener('click', () => { st.dayNight = st.dayNight === false; saveState(); openSettingsModal(); });
    document.getElementById('btn-toggle-wx').addEventListener('click', () => { st.weatherFx = st.weatherFx === false; saveState(); openSettingsModal(); });
    document.getElementById('btn-toggle-env').addEventListener('click', () => { st.envFx = st.envFx === false; saveState(); openSettingsModal(); });
    document.getElementById('btn-toggle-qual').addEventListener('click', () => { st.quality = st.quality === 'high' ? 'medium' : st.quality === 'medium' ? 'low' : 'high'; if (st.quality === 'low') { st.weatherFx = false; st.envFx = false; } resizeCanvas(false); saveState(); openSettingsModal(); });
    document.getElementById('btn-toggle-fps').addEventListener('click', () => { st.fpsCap = st.fpsCap === 30 ? 60 : 30; saveState(); openSettingsModal(); });
    modalBody.querySelectorAll('.set-th-btn').forEach(b => b.addEventListener('click', () => { st.theme = b.dataset.th; saveState(); openSettingsModal(); }));
    document.getElementById('btn-toggle-sandbox').addEventListener('click', () => { state.sandboxUnlockAll = !state.sandboxUnlockAll; updateHUD(); saveState(); openSettingsModal(); });
    document.getElementById('btn-set-fb').addEventListener('click', openFeedbackModalV1);
    modalBackdrop.classList.add('open');
  }

  // ==================== BUTTONS, PLACEMENT CONTROLS & TIMERS ====================
  document.getElementById('btn-open-store').addEventListener('click', openStoreModal);
  document.getElementById('btn-open-storage').addEventListener('click', openStorageModal);
  document.getElementById('btn-open-truck').addEventListener('click', openTruckModal);
  document.getElementById('btn-open-shop').addEventListener('click', openShopModal);
  document.getElementById('btn-open-quests').addEventListener('click', openQuestsModal);
  document.getElementById('btn-open-expand').addEventListener('click', openExpandModal);
  document.getElementById('btn-settings').addEventListener('click', openSettingsModal);
  document.getElementById('btn-devhub').addEventListener('click', () => openDevHubModal('orchard'));
  document.getElementById('btn-notif').addEventListener('click', openNotifModal);
  document.getElementById('btn-camjump').addEventListener('click', openCameraJumpModal);
  document.getElementById('btn-profile').addEventListener('click', () => openProfileHubModal('profile'));
  document.getElementById('btn-daily').addEventListener('click', openDailyModal);
  document.getElementById('pill-level').style.cursor = 'pointer';
  document.getElementById('pill-level').addEventListener('click', () => openProfileHubModal('profile'));
  document.getElementById('pill-env').addEventListener('click', () => {
    WEATHER.idx = (WEATHER.idx + 1) % WEATHER.states.length;
    showToast(`🌦️ Thời tiết: ${WEATHER.current().label}`, '');
  });
  const menuDrawer = document.getElementById('menu-drawer');
  const toggleMenu = () => { menuDrawer.classList.toggle('open'); };
  const closeMenu = () => { menuDrawer.classList.remove('open'); };
  document.getElementById('btn-menu-toggle').addEventListener('click', toggleMenu);
  document.getElementById('btn-open-menu2').addEventListener('click', toggleMenu);
  menuDrawer.querySelectorAll('button').forEach(b => b.addEventListener('click', closeMenu));
  document.getElementById('btn-open-harbor').addEventListener('click', openHarborModal);
  document.getElementById('btn-scenic').addEventListener('click', () => { closeMenu(); closeModal(); document.body.classList.add('scenic-mode'); });
  document.getElementById('btn-exit-scenic').addEventListener('click', () => { document.body.classList.remove('scenic-mode'); });
  document.getElementById('btn-take-photo').addEventListener('click', takeFarmScreenshot);
  document.getElementById('btn-minimap').addEventListener('click', () => { minimapOpen = !minimapOpen; document.getElementById('minimap-box').classList.toggle('open', minimapOpen); });
  document.getElementById('minimap-close').addEventListener('click', () => { minimapOpen = false; document.getElementById('minimap-box').classList.remove('open'); });
  document.getElementById('minimap-canvas').addEventListener('click', e => {
    const r = e.currentTarget.getBoundingClientRect();
    const gx = ((e.clientX - r.left) / r.width) * 38 - 4;
    const gy = ((e.clientY - r.top) / r.height) * 22 - 2;
    focusCameraOn(gx, gy, cam.zoom);
  });
  setInterval(() => {
    const ml = document.getElementById('menu-env-lbl');
    if (ml) ml.textContent = `${DAY_CYCLE.getPhase().label} · ${WEATHER.current().label}`;
    const md = document.getElementById('menu-dot');
    if (md) md.style.display = canClaimDaily() ? 'inline-flex' : 'none';
  }, 1000);

  document.getElementById('place-rotate').addEventListener('click', () => { if (placePreview) { placePreview.flip = -(placePreview.flip || 1); SFX.plant(); } });
  document.getElementById('place-confirm').addEventListener('click', confirmPlacementPreview);
  document.getElementById('place-cancel').addEventListener('click', () => { cancelPlacementPreview(); showToast('Đã hủy đặt — không bị trừ Xu.', ''); });

  document.getElementById('edit-rotate').addEventListener('click', () => {
    const dec = (state.decorations || []).find(d => d.uid === selectedDecorUid);
    if (dec) { dec.flip = -(dec.flip || 1); SFX.plant(); saveState(); }
  });
  document.getElementById('edit-stash').addEventListener('click', () => {
    const idx = (state.decorations || []).findIndex(d => d.uid === selectedDecorUid);
    if (idx >= 0) {
      const dec = state.decorations.splice(idx, 1)[0];
      state.decorBag[dec.id] = (state.decorBag[dec.id] || 0) + 1;
      selectedDecorUid = null; updateEditBarButtons(); SFX.craft();
      showToast('📦 Đã cất vật phẩm trang trí vào kho!', 'good'); saveState();
    }
  });
  document.getElementById('edit-decor-bag').addEventListener('click', () => { setEditMode(false); storeTab = 'decor'; openStoreModal(); });

  async function enterLandscapeFullscreen() {
    ensureAudio();
    try {
      if (!document.fullscreenElement && document.documentElement.requestFullscreen) await document.documentElement.requestFullscreen();
      if (screen.orientation && screen.orientation.lock) await screen.orientation.lock('landscape');
      setTimeout(() => resizeCanvas(true), 120); showToast('Đã bật toàn màn hình ngang!', 'good');
    } catch (e) { showToast('Xoay ngang điện thoại thủ công để chơi rộng hơn.', ''); }
  }
  { const _bf = document.getElementById('btn-fullscreen'); if (_bf) _bf.addEventListener('click', enterLandscapeFullscreen); }
  { const _bp = document.getElementById('btn-bypass-portrait'); if (_bp) _bp.addEventListener('click', () => { document.body.classList.add('bypass-portrait'); resizeCanvas(true); }); }
  document.getElementById('btn-sound').addEventListener('click', e => { soundEnabled = !soundEnabled; e.currentTarget.textContent = soundEnabled ? '🔊' : '🔇'; if (!soundEnabled && bgmEnabled) toggleBGM(false); if (soundEnabled) SFX.plant(); });
  document.getElementById('btn-reset').addEventListener('click', () => {
    openConfirmModal('↺ Khởi tạo lại nông trại?', 'Xóa toàn bộ tiến trình và chơi lại từ đầu?', () => {
      hoveredPlotId = null; activeTrucks.length = 0; state = createDefaultState(); applyLayout();
      if (editMode) setEditMode(false); if (placePreview) cancelPlacementPreview();
      state.orders = [generateOrder(), generateOrder(), generateOrder()];
      initCritters(); saveState(); updateHUD(); fitCameraForViewport(); showToast('Đã khởi tạo lại nông trại!', 'good');
    });
  });
  document.getElementById('tray-toggle').addEventListener('click', () => { trayCollapsed = !trayCollapsed; document.body.classList.toggle('tray-collapsed', trayCollapsed); updateHUD(); });
  { const btnTools = document.getElementById('btn-open-tools'); if (btnTools) btnTools.addEventListener('click', () => { ensureAudio(); trayCollapsed = !trayCollapsed; document.body.classList.toggle('tray-collapsed', trayCollapsed); updateHUD(); }); }
  document.getElementById('btn-open-edit').addEventListener('click', () => setEditMode(true));
  document.getElementById('edit-done').addEventListener('click', () => setEditMode(false));
  document.getElementById('edit-reset').addEventListener('click', () => {
    openConfirmModal('↺ Khôi phục bố cục?', 'Đưa tất cả công trình về vị trí mặc định ban đầu?', () => {
      state.layout = {}; applyLayout(); saveState(); showToast('Đã khôi phục bố cục mặc định', 'good');
    });
  });

  function enableDragScroll(el) {
    let down = false, sx = 0, sl = 0, moved = false;
    el.addEventListener('pointerdown', e => { if (e.pointerType !== 'mouse') return; down = true; moved = false; sx = e.clientX; sl = el.scrollLeft; });
    window.addEventListener('pointermove', e => { if (!down) return; const dx = e.clientX - sx; if (Math.abs(dx) > 4) moved = true; if (moved) el.scrollLeft = sl - dx; });
    window.addEventListener('pointerup', () => { down = false; });
    el.addEventListener('click', e => { if (moved) { e.stopPropagation(); e.preventDefault(); moved = false; } }, true);
    el.addEventListener('wheel', e => { if (Math.abs(e.deltaY) > Math.abs(e.deltaX)) { el.scrollLeft += e.deltaY; e.preventDefault(); } }, { passive: false });
  }
  enableDragScroll(document.getElementById('cat-bar'));
  enableDragScroll(document.getElementById('tool-tray'));

  setInterval(() => {
    if (activeModal === 'machine') {
      const m = state.machines[activeMachineId], q = m && m.queue[0], el = modalBody.querySelector('[data-qp]');
      if (q && el && q.finishAt) el.style.width = Math.max(0, Math.min(100, (1 - (q.finishAt - Date.now()) / (q.timeSec * 1000)) * 100)) + '%';
    }
  }, 400);
  setInterval(() => {
    if (activeModal === 'machine') {
      const m = state.machines[activeMachineId];
      if (m && machineSig() !== lastMachineSig) renderMachineModal();
      else if (m && m.queue[0]) modalBody.querySelectorAll('[data-qt="0"]').forEach(el => { el.textContent = Math.max(1, Math.ceil((m.queue[0].finishAt - Date.now()) / 1000)) + 's'; });
    }
    if (activeModal === 'shop' && shopTab === 'mine' && editingSlotIdx === null) {
      modalBody.querySelectorAll('[data-bt]').forEach(el => { el.textContent = '⏳ Khách ~' + Math.max(1, Math.ceil((Number(el.dataset.bt) - Date.now()) / 1000)) + 's'; });
    }
    if (activeModal === 'truck') {
      modalBody.querySelectorAll('[data-ocd]').forEach(el => { el.textContent = 'Xuất hiện sau ~' + Math.max(1, Math.ceil((Number(el.dataset.ocd) - Date.now()) / 1000)) + 's'; });
    }
    if (activeModal === 'pen') renderPenModal();
    if (activeModal === 'aqua') renderAquaModal();
    if (activeModal === 'bee') renderBeeModal();
  }, 1000);

  document.addEventListener('keydown', e => { if (e.key === 'Escape' && activeModal) closeModal(); });
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) { saveState(); if (audioCtx && audioCtx.state === 'running') audioCtx.suspend().catch(() => {}); }
    else { reconcileOfflineProgress(Date.now()); if (audioCtx && (soundEnabled || bgmEnabled)) audioCtx.resume().catch(() => {}); }
  });
  window.addEventListener('pagehide', saveState);
  window.addEventListener('resize', () => resizeCanvas(false));
  window.__farmersResize = (force) => { resetTouchState(); resizeCanvas(!!force); };
  window.__farmersGetState = () => state;
  window.addEventListener('orientationchange', () => { resetTouchState(); setTimeout(() => resizeCanvas(true), 140); });
  if (window.visualViewport) window.visualViewport.addEventListener('resize', () => resizeCanvas(false));

  // ==================== ĐĂNG NHẬP GOOGLE + ĐỒNG BỘ SUPABASE ====================
  const SUPABASE_URL = '', SUPABASE_ANON_KEY = '', SB_CFG_KEY = 'nong_trai_ban_be_sb_cfg';
  const SB_LIB = 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.45.4/dist/umd/supabase.js';
  const SETUP_SQL = `-- Chạy trong Supabase → SQL Editor\ncreate table if not exists public.farm_saves (user_id uuid primary key references auth.users(id) on delete cascade, state jsonb not null, level int not null default 1, coins bigint not null default 0, saved_at bigint not null, updated_at timestamptz not null default now());\nalter table public.farm_saves enable row level security;`;
  function sbConfig() { if (SUPABASE_URL && SUPABASE_ANON_KEY) return { url: SUPABASE_URL, key: SUPABASE_ANON_KEY }; try { const c = JSON.parse(localStorage.getItem(SB_CFG_KEY) || 'null'); if (c && c.url && c.key) return c; } catch (e) {} return null; }
  function loadSupabaseLib() { if (window.supabase && window.supabase.createClient) return Promise.resolve(); return new Promise((res, rej) => { const s = document.createElement('script'); s.src = SB_LIB; s.onload = res; s.onerror = () => rej(new Error('Không tải được Supabase.')); document.head.appendChild(s); }); }
  function friendlyErr(e) { return String((e && (e.message || e.error_description)) || e || 'Lỗi'); }
  function isPristine(s) { const st = s.stats || {}; return s.level === 1 && !s.xp && !st.harvested && !st.fed && !st.crafted && !st.sold && !st.orders; }
  function localWrite() { try { localStorage.setItem(SAVE_KEY, JSON.stringify(state)); } catch (e) {} }
  function updateAccountBtn() {
    const b = document.getElementById('btn-account'); if (!b) return;
    const u = cloud.user, meta = (u && u.user_metadata) || {}, av = meta.avatar_url || meta.picture;
    b.innerHTML = u ? ((av ? `<img class="acc-av" src="${esc(av)}" referrerpolicy="no-referrer" alt="">` : '☁️') + `<span class="acc-dot ${cloud.status}"></span>`) : '☁️ Đăng nhập';
  }
  function setCloudStatus(s, msg) { cloud.status = s; cloud.err = msg || ''; updateAccountBtn(); if (activeModal === 'account') renderAccountModal(); }
  async function initCloud() {
    updateAccountBtn(); const cfg = sbConfig(); if (!cfg) { setCloudStatus('off'); return; }
    try { await loadSupabaseLib(); cloud.sb = window.supabase.createClient(cfg.url, cfg.key, { auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: true, flowType: 'pkce' } }); cloud.sb.auth.onAuthStateChange((ev, session) => { setTimeout(() => onAuthChange(ev, session), 0); }); const { data } = await cloud.sb.auth.getSession(); if (!data.session && !cloud.user) setCloudStatus('out'); } catch (e) { setCloudStatus('error', friendlyErr(e)); }
  }
  async function onAuthChange(ev, session) { if (session && session.user) { const first = !cloud.user || cloud.user.id !== session.user.id; cloud.user = session.user; if (first) await syncOnLogin(); else updateAccountBtn(); } else if (ev === 'SIGNED_OUT' || ev === 'INITIAL_SESSION') { cloud.user = null; cloud.conflict = null; setCloudStatus('out'); } }
  async function syncOnLogin() {
    if (cloud.syncing) return; cloud.syncing = true; setCloudStatus('syncing');
    try {
      const uid = cloud.user.id, { data, error } = await cloud.sb.from('farm_saves').select('state,saved_at').eq('user_id', uid).maybeSingle();
      if (error) throw error;
      const foreign = !!(state._owner && state._owner !== uid), localAt = Number(state._savedAt) || 0;
      if (!data) { if (foreign) { state = createDefaultState(); sanitizeState(); state.orders = [generateOrder(), generateOrder(), generateOrder()]; applyLayout(); updateHUD(); } state._owner = uid; localWrite(); await pushCloud(); }
      else { const cloudAt = Number(data.saved_at) || 0; if (foreign || isPristine(state)) { adoptCloud(data.state, cloudAt, uid); setCloudStatus('ok'); } else if (state._owner === uid) { if (cloudAt > localAt) { adoptCloud(data.state, cloudAt, uid); setCloudStatus('ok'); } else await pushCloud(); } else { cloud.conflict = { cloudState: data.state, cloudAt, uid }; setCloudStatus('conflict'); openAccountModal(); } }
    } catch (e) { setCloudStatus('error', friendlyErr(e)); } finally { cloud.syncing = false; }
  }
  function adoptCloud(cs, at, uid) { if (!hydrateState(cs)) throw new Error('Dữ liệu đám mây không hợp lệ.'); sanitizeState(); if (!state.orders || state.orders.length < 3) state.orders = [generateOrder(), generateOrder(), generateOrder()]; state._owner = uid; state._savedAt = at; cloud.conflict = null; applyLayout(); validateLayout(); initCritters(); updateHUD(); localWrite(); cloud.lastSync = Date.now(); }
  async function pushCloud() {
    if (!cloud.sb || !cloud.user || cloud.conflict) return;
    if (cloud.busy) { cloud.dirty = true; return; }
    cloud.busy = true; setCloudStatus('syncing');
    try { if (!state._savedAt) state._savedAt = Date.now(); state._owner = cloud.user.id; const snap = JSON.parse(JSON.stringify(state)); const { error } = await cloud.sb.from('farm_saves').upsert({ user_id: cloud.user.id, state: snap, level: state.level, coins: Math.floor(state.coins || 0), saved_at: Number(snap._savedAt) }, { onConflict: 'user_id' }); if (error) throw error; cloud.lastSync = Date.now(); setCloudStatus('ok'); } catch (e) { setCloudStatus('error', friendlyErr(e)); } finally { cloud.busy = false; if (cloud.dirty) { cloud.dirty = false; cloudDirty(); } }
  }
  function cloudDirty() { if (!cloud.sb || !cloud.user || cloud.conflict || cloud.timer) return; cloud.timer = setTimeout(() => { cloud.timer = null; pushCloud(); }, 5000); }
  function flushCloud() { if (cloud.timer) { clearTimeout(cloud.timer); cloud.timer = null; pushCloud(); } }
  document.addEventListener('visibilitychange', () => { if (document.hidden) flushCloud(); });
  window.addEventListener('pagehide', flushCloud);
  function openAccountModal() { activeModal = 'account'; document.querySelector('.modal-head').classList.remove('awning'); modalTitle.textContent = '☁️ Tài khoản & Đồng bộ'; renderAccountModal(); modalBackdrop.classList.add('open'); }
  function renderAccountModal() {
    if (activeModal !== 'account') return;
    const cfg = sbConfig();
    if (!cfg) {
      modalBody.innerHTML = `<div class="item-sub">Điền thông tin Supabase để bật đăng nhập Google và lưu nông trại lên đám mây.</div><input class="acc-field" id="acc-url" placeholder="Project URL — https://xxxx.supabase.co"><input class="acc-field" id="acc-key" placeholder="anon public key"><button class="btn-primary" id="acc-save-cfg" type="button">Lưu cấu hình</button><details><summary class="item-sub" style="cursor:pointer;font-weight:700">SQL tạo bảng</summary><div class="sql-box">${esc(SETUP_SQL)}</div></details>`;
      document.getElementById('acc-save-cfg').addEventListener('click', () => { const url = (document.getElementById('acc-url').value || '').trim().replace(/\/+$/, ''), key = (document.getElementById('acc-key').value || '').trim(); if (!/^https:\/\/[a-z0-9-]+\.supabase\.(co|in)$/i.test(url) || key.length < 30) { showToast('URL hoặc key chưa đúng', 'warn'); return; } try { localStorage.setItem(SB_CFG_KEY, JSON.stringify({ url, key })); } catch (e) {} location.reload(); });
    } else if (!cloud.user) {
      modalBody.innerHTML = `<div class="item-sub">Đăng nhập Google để đồng bộ tiến trình nông trại giữa các thiết bị.</div><button class="g-btn" id="acc-google" type="button">Đăng nhập với Google</button><button class="btn-ghost" id="acc-reset-cfg" type="button">Đổi cấu hình</button>`;
      document.getElementById('acc-google').addEventListener('click', async () => { if (!cloud.sb || location.protocol === 'file:') { showToast('Cần chạy qua http(s) để đăng nhập Google', 'warn'); return; } await cloud.sb.auth.signInWithOAuth({ provider: 'google', options: { redirectTo: location.origin + location.pathname } }); });
      document.getElementById('acc-reset-cfg').addEventListener('click', () => { try { localStorage.removeItem(SB_CFG_KEY); } catch (e) {} location.reload(); });
    } else {
      modalBody.innerHTML = `<div class="item-sub">Đã đăng nhập: <strong>${esc(maskEmail(cloud.user.email || ''))}</strong></div><div style="display:flex;gap:8px"><button class="btn-primary" id="acc-sync" type="button">☁️ Đồng bộ ngay</button><button class="btn-ghost" id="acc-logout" type="button">Đăng xuất</button></div>`;
      document.getElementById('acc-sync').addEventListener('click', () => { flushCloud(); pushCloud(); });
      document.getElementById('acc-logout').addEventListener('click', async () => { flushCloud(); try { await cloud.sb.auth.signOut(); } catch (e) {} cloud.user = null; setCloudStatus('out'); });
    }
  }
  document.getElementById('btn-account').addEventListener('click', openAccountModal);

  window.onload = () => {
    attachAssetMonitors();
    loadState(); ensureHarborState(); validateGameDataOnStartup(); document.body.classList.add('tray-collapsed'); initActors(); applyLayout(); validateLayout(); initCritters();
    resizeCanvas(true);
    if (state.camera && isFinite(state.camera.x) && isFinite(state.camera.y) && isFinite(state.camera.zoom)) {
      cam.x = state.camera.x; cam.y = state.camera.y; cam.zoom = Math.max(cam.minZoom, Math.min(cam.maxZoom, state.camera.zoom)); clampCamera();
    }
    if (IS_DEV_MODE) {
      const grp = document.querySelectorAll('.hud-top .hud-group')[1];
      if (grp) {
        const db = document.createElement('button'); db.className = 'hud-btn'; db.type = 'button'; db.textContent = '🧪 Dev';
        db.addEventListener('click', openDevInspectorModal); grp.prepend(db);
      }
    }
    updateHUD(); requestAnimationFrame(frame); initCloud();
    if (pendingOfflineSummary) { const info = pendingOfflineSummary; pendingOfflineSummary = null; setTimeout(() => openOfflineSummaryModal(info), 400); }
  };


  // Township HUD extra quick-action bindings
  {
    const bindClick = (id, fn) => { const el = document.getElementById(id); if (el) el.addEventListener('click', () => { ensureAudio(); const dr = document.getElementById('menu-drawer'); if (dr && id.startsWith('m-btn-')) dr.classList.remove('open'); fn(); }); };
    bindClick('btn-rail-guide', () => openQuestsModal());
    bindClick('pill-coins', () => openStoreModal('seeds'));
    bindClick('pill-diamonds', () => openStoreModal('materials'));
    bindClick('btn-close-menu', () => { const dr = document.getElementById('menu-drawer'); if (dr) dr.classList.remove('open'); });
    bindClick('m-btn-shop', () => openShopModal());
    bindClick('m-btn-expand', () => openExpandModal());
    bindClick('m-btn-events', () => { if (typeof openEventsModal === 'function') openEventsModal(); else openDailyCheckinModal(); });
    bindClick('m-btn-checkin', () => { if (typeof openDailyCheckinModal === 'function') openDailyCheckinModal(); });
    bindClick('m-btn-research', () => { if (typeof openResearchModal === 'function') openResearchModal(); });
    bindClick('m-btn-workers', () => { if (typeof openWorkersModal === 'function') openWorkersModal(); });
    bindClick('m-btn-contracts', () => { if (typeof openContractsModal === 'function') openContractsModal(); });
    bindClick('m-btn-mastery', () => { if (typeof openMasteryModal === 'function') openMasteryModal(); });
    bindClick('m-btn-edit', () => { const eb = document.getElementById('btn-open-edit'); if (eb) eb.click(); });
  }


  {
    const bh = document.getElementById('btn-tool-harvest');
    if (bh) bh.addEventListener('click', () => {
      ensureAudio();
      state.selectedTool = 'harvest';
      trayCollapsed = true;
      document.body.classList.add('tray-collapsed');
      updateHUD();
      showToast('Đã chọn Liềm thu hoạch — kéo qua các ô cây chín để gặt!', 'good');
    });
  }


  // ==================== FARMERS EXPERIENCE PACK (SPLASH, GUIDE, FARM NAMING & HAY DAY MODAL SKINS) ====================
  (function initFarmersExperience() {
    // 1. Splash screen progress + smooth Cloud Reveal (exact video 00:04-00:19)
    const splash = document.getElementById('farmers-splash');
    const bar = document.getElementById('splash-bar-fill');
    const txt = document.getElementById('splash-bar-txt');
    let splashDone = false;
    function finishSplash() {
      if (splashDone || !splash) return;
      splashDone = true;
      if (bar) bar.style.width = '100%';
      if (txt) txt.textContent = 'Sẵn sàng!';
      setTimeout(() => {
        splash.classList.add('cloud-out');
        setTimeout(() => {
          splash.style.display = 'none';
          maybeStartGuide();
        }, 620);
      }, 180);
    }
    if (splash) {
      splash.addEventListener('click', () => { ensureAudio(); finishSplash(); });
      setTimeout(() => { if (bar) bar.style.width = '45%'; }, 160);
      setTimeout(() => { if (bar) bar.style.width = '82%'; if (txt) txt.textContent = 'Đang kết nối nông trại...'; }, 620);
      setTimeout(finishSplash, 1150);
    }

    // 2. Friendly 3D Guide + Farm Naming flow (only for brand-new farms, skippable anytime)
    const guideEl = document.getElementById('farmers-guide');
    const fgText = document.getElementById('fg-text');
    const fgNext = document.getElementById('fg-next');
    const fgSkip = document.getElementById('fg-skip');
    const fnOverlay = document.getElementById('farm-name-overlay');
    const fnInput = document.getElementById('fn-input');
    const fnOk = document.getElementById('fn-ok');

    const guideSteps = [
      'Xin chào! Chào mừng bạn đến với <b>Farmers</b>. Thật vui khi có bạn về tiếp quản nông trại này!',
      'Chạm vào <b>ruộng lúa chín</b> hoặc dùng <b>Liềm thu hoạch</b> ở góc dưới-phải, rồi kéo qua nhiều ô đất để gặt liên tục nhé!',
      'Đừng quên chạm vào <b>Chuồng Gà</b> để thu trứng và cho ăn, hoặc mở nút <b>Máy tính tiền</b> góc dưới-trái để mua thêm cây & công trình mới!',
    ];
    let gIdx = 0;

    function maybeStartGuide() {
      if (!guideEl || !state || !state.profile) return;
      if (state.profile.farmersIntroDone) return;
      gIdx = 0;
      fgText.innerHTML = guideSteps[0];
      guideEl.classList.add('open');
    }

    function openFarmNaming() {
      if (!fnOverlay) return;
      fnInput.value = (state.profile && state.profile.farmName && state.profile.farmName !== 'Nông Trại Bạn Bè') ? state.profile.farmName : 'Nông Trại Farmers';
      fnOverlay.classList.add('open');
      setTimeout(() => { try { fnInput.focus(); fnInput.select(); } catch (e) {} }, 120);
    }

    if (fgNext) fgNext.addEventListener('click', () => {
      ensureAudio();
      gIdx++;
      if (gIdx < guideSteps.length) {
        fgText.innerHTML = guideSteps[gIdx];
        if (gIdx === guideSteps.length - 1) fgNext.textContent = 'Đặt tên nông trại';
      } else {
        guideEl.classList.remove('open');
        openFarmNaming();
      }
    });

    if (fgSkip) fgSkip.addEventListener('click', () => {
      ensureAudio();
      guideEl.classList.remove('open');
      if (state && state.profile) { state.profile.farmersIntroDone = true; saveGame(); }
    });

    if (fnOk) fnOk.addEventListener('click', () => {
      ensureAudio();
      const val = (fnInput.value || '').trim() || 'Nông Trại Farmers';
      if (state && state.profile) {
        state.profile.farmName = val;
        state.profile.farmersIntroDone = true;
        saveGame();
      }
      fnOverlay.classList.remove('open');
      showToast(`🌾 Chào mừng đến với ${val}!`, 'good');
    });

    // 3. Apply Hay Day contextual modal skins (Slide-out Yellow Store Drawer, Sky Level-Up, Corkboard Orders)
    const mb = document.getElementById('modal-backdrop');
    if (mb) {
      const obs = new MutationObserver(() => {
        const isOpen = mb.classList.contains('open');
        mb.classList.remove('store-drawer-mode', 'lvlup-mode', 'order-board-mode', 'storage-gold-mode');
        if (!isOpen) return;
        const t = (document.getElementById('modal-title')?.textContent || '').toLowerCase();
        if (t.includes('cửa hàng') || t.includes('xây dựng') || t.includes('mua')) mb.classList.add('store-drawer-mode');
        else if (t.includes('lên cấp') || t.includes('thăng cấp')) mb.classList.add('lvlup-mode');
        else if (t.includes('đơn hàng') || t.includes('xe tải')) mb.classList.add('order-board-mode');
        else if (t.includes('kho') || t.includes('silo') || t.includes('tháp')) mb.classList.add('storage-gold-mode');
      });
      obs.observe(mb, { attributes: true, attributeFilter: ['class'] });
    }
  })();


  // Video 2 mechanics: 3-button Hay Day quick menu + Contextual Progress & Speed-Up Bar for growing crops
  (function initVideo2Mechanics() {
    const closeMenu = () => { const dr = document.getElementById('menu-drawer'); if (dr) dr.classList.remove('open'); };
    const mqEdit = document.getElementById('mq-edit');
    const mqScenic = document.getElementById('mq-scenic');
    const mqSettings = document.getElementById('mq-settings');
    if (mqEdit) mqEdit.addEventListener('click', () => { closeMenu(); const el = document.getElementById('btn-open-edit'); if (el) el.click(); });
    if (mqScenic) mqScenic.addEventListener('click', () => { closeMenu(); const el = document.getElementById('btn-scenic'); if (el) el.click(); });
    if (mqSettings) mqSettings.addEventListener('click', () => { closeMenu(); const el = document.getElementById('btn-settings'); if (el) el.click(); });

    // Contextual progress & 1-diamond instant speed-up bar when clicking a growing plot
    const ctxBar = document.getElementById('hd-ctx-bar');
    const ctxTitle = document.getElementById('hd-ctx-title');
    const ctxFill = document.getElementById('hd-ctx-fill');
    const ctxTime = document.getElementById('hd-ctx-time');
    const ctxSpeed = document.getElementById('hd-ctx-speed');
    const ctxClose = document.getElementById('hd-ctx-close');
    let watchedPlot = null;

    function hideCtx() { watchedPlot = null; if (ctxBar) ctxBar.classList.remove('open'); }
    if (ctxClose) ctxClose.addEventListener('click', hideCtx);

    if (ctxSpeed) ctxSpeed.addEventListener('click', () => {
      if (!watchedPlot || !watchedPlot.crop) { hideCtx(); return; }
      ensureAudio();
      if ((state.diamonds || 0) < 1) { showToast('Cần 1 Kim cương để tăng tốc!', 'warn'); return; }
      state.diamonds -= 1;
      watchedPlot.readyAt = Date.now() - 500;
      watchedPlot.watered = true;
      SFX.ready();
      saveGame(); updateHUD();
      showToast(`⚡ ${ITEMS[watchedPlot.crop]?.name || 'Cây trồng'} đã chín ngay lập tức!`, 'good');
      hideCtx();
    });

    // Listen to canvas click to pop the Hay Day progress bar when tapping a growing plot
    const cv = document.getElementById('farm-canvas');
    if (cv) {
      cv.addEventListener('click', (ev) => {
        if (document.body.classList.contains('edit-mode') || document.getElementById('modal-backdrop')?.classList.contains('open')) return;
        const rect = cv.getBoundingClientRect();
        const sx = ev.clientX - rect.left, sy = ev.clientY - rect.top;
        if (typeof screenToGrid !== 'function') return;
        const g = screenToGrid(sx, sy);
        const hit = (state.plots || []).find(pl => Math.abs(g.gx - (pl.gx + 0.5)) < 0.55 && Math.abs(g.gy - (pl.gy + 0.5)) < 0.55);
        if (hit && hit.crop && hit.readyAt && hit.readyAt > Date.now()) {
          watchedPlot = hit;
          const it = ITEMS[hit.crop];
          if (ctxTitle) ctxTitle.textContent = it ? it.name : 'Cây trồng';
          if (ctxBar) ctxBar.classList.add('open');
        } else if (!hit) {
          hideCtx();
        }
      });
    }

    setInterval(() => {
      if (!watchedPlot || !ctxBar || !ctxBar.classList.contains('open')) return;
      if (!watchedPlot.crop || !watchedPlot.readyAt || watchedPlot.readyAt <= Date.now()) { hideCtx(); return; }
      const it = ITEMS[watchedPlot.crop];
      const total = ((it && it.timeSec) ? it.timeSec : 20) * 1000;
      const left = Math.max(0, watchedPlot.readyAt - Date.now());
      const pct = Math.max(4, Math.min(100, (1 - left / total) * 100));
      if (ctxFill) ctxFill.style.width = pct.toFixed(1) + '%';
      const sec = Math.ceil(left / 1000);
      if (ctxTime) ctxTime.textContent = sec >= 60 ? `${Math.floor(sec/60)}ph ${sec%60}g` : `${sec}g`;
    }, 250);
  })();


  // ==================== FORMAL FARMERS ASSET LIBRARY REGISTRY ====================
  window.FARMERS_ASSET_LIBRARY = {
    version: '3.0-cute-cartoon',
    style: 'Cute 2D/2.5D Cartoon Farm Simulation (Isometric 2:1)',
    categories: {
      buildings: ['house','barn','silo','shop','dec_well','dec_gate','dec_fountain','statue_farmer','dec_bridge'],
      machines:  ['bakery','m_dairy','feedmill','m_sugar','m_juice','m_kitchen','m_loom','m_coffee','bee_hive'],
      pens:      ['pen_chicken','pen_duck','pen_pig','pen_cow','pen_goat','pen_sheep'],
      vehicles:  ['truck','boat'],
      landscape: ['tree_oak','tree_maple','tree_pine','bush_flower','flower_cluster','rock_cluster','bridge_wood','pier_wood','fence_wood'],
      items:     ["wheat", "corn", "carrot", "tomato", "strawberry", "sugarcane", "soybean", "cotton", "apple", "orange", "egg", "milk", "bread", "cheese", "sugar", "wool", "honey", "feed_poultry", "feed_livestock", "juice_orange"]
    },
    getSprite(key) { return (typeof SPRITES !== 'undefined' && SPRITES[key]) ? SPRITES[key] : null; },
    getItemDataUri(itemId) { return (typeof SPRITE_DATA !== 'undefined' && SPRITE_DATA['item_' + itemId]) ? SPRITE_DATA['item_' + itemId] : null; }
  };

  // Auto-upgrade emoji icons inside #tool-tray & modals with real Cute Cartoon item artwork whenever available
  (function upgradeItemArtworkDOM() {
    const mapEmojiToItem = {
      '🌾':'wheat','🌽':'corn','🥕':'carrot','🍅':'tomato','🍓':'strawberry','🎋':'sugarcane',
      '🫘':'soybean','☁️':'cotton','🍎':'apple','🍊':'orange','🥚':'egg','🥛':'milk',
      '🍞':'bread','🧀':'cheese','🍬':'sugar','🧶':'wool','🍯':'honey','🧃':'juice_orange'
    };
    const tray = document.getElementById('tool-tray');
    if (tray) {
      const obs = new MutationObserver(() => {
        tray.querySelectorAll('.tool-btn').forEach(btn => {
          const tid = btn.dataset.tool;
          const uri = window.FARMERS_ASSET_LIBRARY.getItemDataUri(tid);
          const ti = btn.querySelector('.ti');
          if (uri && ti && !ti.querySelector('img')) {
            ti.innerHTML = `<img src="${uri}" alt="${tid}" style="width:28px;height:28px;object-fit:contain;vertical-align:middle" />`;
          }
        });
      });
      obs.observe(tray, { childList: true });
    }
  })();


  // ==================== PHASE 8: COMPLETE 5-STAGE CROP & 3-STAGE ANIMAL GROWTH ENGINE ====================
  const ANIMAL_GROWTH_CFG = {
    chicken: { babySec: 24, juvSec: 36, careBoostPct: 0.42 },
    duck:    { babySec: 26, juvSec: 38, careBoostPct: 0.42 },
    pig:     { babySec: 32, juvSec: 48, careBoostPct: 0.40 },
    cow:     { babySec: 36, juvSec: 52, careBoostPct: 0.40 },
    goat:    { babySec: 34, juvSec: 50, careBoostPct: 0.40 },
    sheep:   { babySec: 34, juvSec: 50, careBoostPct: 0.40 }
  };

  // Botanical classification for all 39 crops -> genuinely distinct morphology across all 5 stages
  const CROP_BOTANY = {
    grain:  new Set(['wheat','corn','rice','barley','sorghum','sugarcane','oat']),
    root:   new Set(['carrot','potato','sweetpotato','radish','onion','garlic','ginger','peanut','cassava','beet']),
    flower: new Set(['sunflower','lavender','rose','cotton','tea','coffee','cacao','jasmine','lotus','hibiscus']),
    fruit:  new Set(['tomato','strawberry','chili','watermelon','pumpkin','soybean','mungbean','cucumber','eggplant','grape','pineapple','pepper','melon','bean','pea','cabbage','lettuce','spinach'])
  };
  function getCropBotany(cropId) {
    if (CROP_BOTANY.grain.has(cropId)) return 'grain';
    if (CROP_BOTANY.root.has(cropId)) return 'root';
    if (CROP_BOTANY.flower.has(cropId)) return 'flower';
    return 'fruit';
  }

  // Dedicated illustrated Growth Notification Banner (7 event types with smooth animation)
  let _lastNoticeAt = {};
  function showGrowthNotice(type, title, sub, spriteKeyOrEmoji) {
    const stack = document.getElementById('growth-notice-stack');
    if (!stack) return;
    const now = Date.now();
    const dedupKey = type + ':' + title;
    if (_lastNoticeAt[dedupKey] && now - _lastNoticeAt[dedupKey] < 2400) return;
    _lastNoticeAt[dedupKey] = now;

    // Limit max 2 simultaneous banners so map stays clean
    while (stack.children.length >= 2) stack.removeChild(stack.firstChild);

    const card = document.createElement('div');
    card.className = `growth-notice ${type || ''}`;
    let icoHtml = '';
    if (spriteKeyOrEmoji && SPRITE_DATA[spriteKeyOrEmoji]) {
      icoHtml = `<img src="${SPRITE_DATA[spriteKeyOrEmoji]}" alt="" />`;
    } else {
      icoHtml = `<span style="font-size:20px">${spriteKeyOrEmoji || '🌱'}</span>`;
    }
    card.innerHTML = `<div class="gn-ico">${icoHtml}</div><div><div class="gn-title">${title}</div><div class="gn-sub">${sub || ''}</div></div>`;
    stack.appendChild(card);
    setTimeout(() => {
      card.classList.add('out');
      setTimeout(() => { if (card.parentNode) card.parentNode.removeChild(card); }, 320);
    }, 2600);
  }

  // 5-Stage Morphological Crop Renderer (Stage 1 Seeded -> Stage 2 Sprout -> Stage 3 Seedling -> Stage 4 Flowering/Fruiting -> Stage 5 Ripe)
  function drawCropGrowthStage5(plot, p, pct, nowMs) {
    const cropId = plot.crop;
    if (!cropId) return;
    const bot = getCropBotany(cropId);
    const sway = Math.sin(nowMs * 0.003 + plot.id * 1.1) * 1.4;
    const dry = !plot.watered;

    // Determine exact stage 0..3 (stage 4 is pct>=1 handled by ripe sprite)
    const stage = pct < 0.18 ? 0 : (pct < 0.40 ? 1 : (pct < 0.68 ? 2 : 3));
    plot.growthStage = stage;

    // Dry cracked soil hint when unwatered
    if (dry) {
      ctx.save();
      ctx.strokeStyle = 'rgba(92, 54, 24, 0.35)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(p.x - 10, p.y - 2); ctx.lineTo(p.x - 3, p.y + 3); ctx.lineTo(p.x + 5, p.y);
      ctx.moveTo(p.x + 2, p.y + 6); ctx.lineTo(p.x + 11, p.y + 2);
      ctx.stroke();
      ctx.restore();
    }

    const spots = [[-11, -3], [0, -6], [11, -2], [-6, 4], [7, 5]];
    ctx.save();
    spots.forEach(([ox, oy], i) => {
      const x = p.x + ox, y = p.y + oy;
      if (stage === 0) {
        // STAGE 1: Newly sown seeds nestled in soil furrows
        ctx.fillStyle = bot === 'grain' ? '#f3d179' : (bot === 'root' ? '#d98236' : '#e6c587');
        ctx.beginPath(); ctx.ellipse(x, y, 2.5, 1.5, (i % 2 ? 0.4 : -0.4), 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = 'rgba(70,40,15,0.45)';
        ctx.beginPath(); ctx.ellipse(x, y + 1.2, 2.8, 0.9, 0, 0, Math.PI * 2); ctx.fill();
      } else if (stage === 1) {
        // STAGE 2: Germinated 2-cotyledon tender sprouts
        ctx.strokeStyle = '#65a30d'; ctx.lineWidth = 1.6;
        ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + sway * 0.25, y - 5.5); ctx.stroke();
        ctx.fillStyle = '#a3e635';
        ctx.beginPath(); ctx.ellipse(x - 2.6 + sway * 0.25, y - 5.5, 3.0, 1.6, -0.5, 0, Math.PI * 2); ctx.fill();
        ctx.beginPath(); ctx.ellipse(x + 2.6 + sway * 0.25, y - 5.5, 3.0, 1.6, 0.5, 0, Math.PI * 2); ctx.fill();
      } else if (stage === 2) {
        // STAGE 3: Young vegetative plant — species-distinct foliage shape
        if (bot === 'grain') {
          ctx.strokeStyle = '#4d7c0f'; ctx.lineWidth = 1.7;
          ctx.beginPath();
          ctx.moveTo(x, y); ctx.quadraticCurveTo(x - 3, y - 7, x - 5 + sway * 0.5, y - 11);
          ctx.moveTo(x, y); ctx.quadraticCurveTo(x + 1, y - 8, x + sway * 0.6, y - 13);
          ctx.moveTo(x, y); ctx.quadraticCurveTo(x + 3, y - 7, x + 5 + sway * 0.5, y - 10);
          ctx.stroke();
        } else if (bot === 'root') {
          ctx.fillStyle = '#22c55e';
          for (let a = -2; a <= 2; a++) {
            ctx.beginPath(); ctx.ellipse(x + a * 2.1 + sway * 0.3, y - 6 - (2 - Math.abs(a)) * 1.8, 2.2, 4.4, a * 0.35, 0, Math.PI * 2); ctx.fill();
          }
        } else {
          ctx.strokeStyle = '#15803d'; ctx.lineWidth = 1.8;
          ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + sway * 0.4, y - 10); ctx.stroke();
          ctx.fillStyle = '#4ade80';
          ctx.beginPath(); ctx.arc(x - 3.5 + sway * 0.4, y - 8, 3.6, 0, Math.PI * 2); ctx.fill();
          ctx.beginPath(); ctx.arc(x + 3.5 + sway * 0.4, y - 7.5, 3.6, 0, Math.PI * 2); ctx.fill();
          ctx.beginPath(); ctx.arc(x + sway * 0.4, y - 11.5, 3.4, 0, Math.PI * 2); ctx.fill();
        }
      } else {
        // STAGE 4: Flowering / Heading / Young Fruit Formation (distinct before Stage 5 Ripe!)
        if (bot === 'grain') {
          // Tall stalks with forming green-gold ear/tassel
          ctx.strokeStyle = '#65a30d'; ctx.lineWidth = 1.9;
          ctx.beginPath();
          ctx.moveTo(x, y); ctx.lineTo(x + sway * 0.7, y - 16);
          ctx.moveTo(x - 1, y); ctx.lineTo(x - 4 + sway * 0.6, y - 13);
          ctx.stroke();
          ctx.fillStyle = '#d9f99d';
          ctx.beginPath(); ctx.ellipse(x + sway * 0.7, y - 17, 2.3, 4.8, 0.15, 0, Math.PI * 2); ctx.fill();
        } else if (bot === 'root') {
          // Full leafy crown + emerging root crown peeking from soil
          ctx.fillStyle = cropId === 'carrot' ? '#fb923c' : (cropId === 'radish' ? '#f43f5e' : '#eab308');
          ctx.beginPath(); ctx.ellipse(x, y + 0.5, 3.4, 2.2, 0, 0, Math.PI * 2); ctx.fill();
          ctx.fillStyle = '#16a34a';
          for (let a = -2; a <= 2; a++) {
            ctx.beginPath(); ctx.ellipse(x + a * 2.5 + sway * 0.4, y - 8 - (2 - Math.abs(a)) * 2.2, 2.6, 5.5, a * 0.35, 0, Math.PI * 2); ctx.fill();
          }
        } else if (bot === 'flower') {
          // Bushy stem + colorful forming flower buds
          ctx.strokeStyle = '#15803d'; ctx.lineWidth = 2;
          ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + sway * 0.6, y - 14); ctx.stroke();
          ctx.fillStyle = '#22c55e';
          ctx.beginPath(); ctx.ellipse(x - 4 + sway * 0.4, y - 8, 4.2, 2.4, -0.4, 0, Math.PI * 2); ctx.fill();
          ctx.beginPath(); ctx.ellipse(x + 4 + sway * 0.4, y - 8, 4.2, 2.4, 0.4, 0, Math.PI * 2); ctx.fill();
          ctx.fillStyle = cropId === 'lavender' ? '#c084fc' : (cropId === 'rose' ? '#fb7185' : '#fde047');
          ctx.beginPath(); ctx.arc(x + sway * 0.6, y - 15.5, 3.6, 0, Math.PI * 2); ctx.fill();
        } else {
          // Leafy bush with blossoms + unripe green fruit
          ctx.fillStyle = '#16a34a';
          ctx.beginPath(); ctx.arc(x + sway * 0.4, y - 9, 6.2, 0, Math.PI * 2); ctx.fill();
          ctx.fillStyle = '#4ade80';
          ctx.beginPath(); ctx.arc(x - 2 + sway * 0.4, y - 11, 4.0, 0, Math.PI * 2); ctx.fill();
          // Tiny blossom + unripe fruit
          ctx.fillStyle = '#fef08a';
          ctx.beginPath(); ctx.arc(x + 3 + sway * 0.4, y - 12, 2.0, 0, Math.PI * 2); ctx.fill();
          ctx.fillStyle = '#a3e635';
          ctx.beginPath(); ctx.arc(x - 2.5 + sway * 0.4, y - 6.5, 2.4, 0, Math.PI * 2); ctx.fill();
        }
      }
    });

    // Subtle floating water-drop reminder if plot needs water
    if (dry && LAYER_FLAGS.badges && !document.body.classList.contains('scenic-mode')) {
      const bob = Math.sin(nowMs * 0.005 + plot.id) * 2.2;
      ctx.fillStyle = 'rgba(56, 189, 248, 0.92)';
      ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.moveTo(p.x, p.y - 24 + bob);
      ctx.quadraticCurveTo(p.x + 5.5, p.y - 16 + bob, p.x, p.y - 14 + bob);
      ctx.quadraticCurveTo(p.x - 5.5, p.y - 16 + bob, p.x, p.y - 24 + bob);
      ctx.fill(); ctx.stroke();
    }
    ctx.restore();
  }

  // Real-time Growth Tick for Animals (Baby -> Juvenile -> Adult) & Crop Ripe Notifications
  function ensureAnimalGrowthFields() {
    if (!state || !state.penAnimals) return;
    const now = Date.now();
    LIVESTOCK_PENS.forEach(pm => {
      const pa = state.penAnimals[pm.id];
      if (!pa || !pa.animals) return;
      const cfg = ANIMAL_GROWTH_CFG[pm.kind] || ANIMAL_GROWTH_CFG.chicken;
      pa.animals.forEach(a => {
        if (!a.growthStage) a.growthStage = 'adult';
        if (!a.bornAt) a.bornAt = now;
        if (!a.stageStartedAt) a.stageStartedAt = now;
        if (a.growthStage === 'baby' && !a.stageDurationSec) a.stageDurationSec = cfg.babySec;
        if (a.growthStage === 'juvenile' && !a.stageDurationSec) a.stageDurationSec = cfg.juvSec;
        if (!a.mood) a.mood = 'active';
      });
    });
  }

  function tickGrowthLifecycle(now) {
    if (!state) return;
    // 1. Advance animal growth stages using real wall-clock timestamps (survives page reload!)
    if (state.penAnimals) {
      LIVESTOCK_PENS.forEach(pm => {
        const pa = state.penAnimals[pm.id];
        if (!pa || !pa.animals) return;
        const cfg = ANIMAL_GROWTH_CFG[pm.kind] || ANIMAL_GROWTH_CFG.chicken;
        let changed = false;
        pa.animals.forEach(a => {
          if (a.growthStage === 'baby') {
            const durMs = (a.stageDurationSec || cfg.babySec) * 1000;
            if (now - (a.stageStartedAt || now) >= durMs) {
              a.growthStage = 'juvenile';
              a.stageStartedAt = now;
              a.stageDurationSec = cfg.juvSec;
              a.state = 'growing';
              changed = true;
              showGrowthNotice('grow', `${pm.name}: Vật nuôi đang lớn!`, 'Đã chuyển từ Con non → Đang lớn', 'juv_' + pm.kind);
              SFX.ready && SFX.ready();
            }
          } else if (a.growthStage === 'juvenile') {
            const durMs = (a.stageDurationSec || cfg.juvSec) * 1000;
            if (now - (a.stageStartedAt || now) >= durMs) {
              a.growthStage = 'adult';
              a.stageStartedAt = now;
              a.stageDurationSec = 0;
              a.state = 'hungry';
              changed = true;
              showGrowthNotice('adult', `${pm.name}: Đã trưởng thành!`, `Sẵn sàng cho ăn để tạo ${ITEMS[pm.product]?.name || 'sản phẩm'}`, 'pen_' + pm.kind);
              SFX.ready && SFX.ready();
            }
          }
        });
        if (changed) {
          saveGame();
          if (activeModal === 'pen' && activePenId === pm.id) renderPenModal();
        }
      });
    }

    // 2. Notify when a growing crop reaches Stage 5 (Ripe)
    if (state.plots) {
      state.plots.forEach(plot => {
        if (!plot.crop) { plot._ripeNotified = false; return; }
        const pct = plotProgress(plot);
        if (pct >= 1 && !plot._ripeNotified) {
          plot._ripeNotified = true;
          const it = ITEMS[plot.crop];
          if (it) showGrowthNotice('ripe', `${it.name} đã trưởng thành!`, 'Dùng Liềm thu hoạch để gặt ngay', 'crop_' + plot.crop);
        }
      });
    }
  }

  // Care / Feed growing animal (baby or juvenile) to boost growth speed & save state
  function careGrowingAnimal(penId, animalIdx) {
    const pm = LIVESTOCK_PENS.find(x => x.id === penId);
    const pa = state.penAnimals && state.penAnimals[penId];
    if (!pm || !pa || !pa.animals[animalIdx]) return false;
    const a = pa.animals[animalIdx];
    if (a.growthStage === 'adult') return false;
    const useFeed = (state.inv[pm.feedId] || 0) > 0 ? pm.feedId : ((state.inv.feed || 0) > 0 ? 'feed' : null);
    if (!useFeed) { showToast('Cần thức ăn để chăm sóc vật nuôi!', 'warn'); return false; }
    state.inv[useFeed]--;
    const cfg = ANIMAL_GROWTH_CFG[pm.kind] || ANIMAL_GROWTH_CFG.chicken;
    const boostMs = Math.round((a.stageDurationSec || 30) * 1000 * cfg.careBoostPct);
    a.stageStartedAt = (a.stageStartedAt || Date.now()) - boostMs;
    a.careCount = (a.careCount || 0) + 1;
    a.mood = 'happy';
    gainXP(3);
    tickGrowthLifecycle(Date.now());
    saveGame(); updateHUD();
    showGrowthNotice('grow', `Đã chăm sóc ${pm.name}!`, 'Tăng tốc phát triển +40% và +3 XP', (a.growthStage === 'baby' ? 'baby_' : 'juv_') + pm.kind);
    return true;
  }

  // Patch Pen Modal to display growth stages, progress bars, Care button for baby/juvenile & buy-as-baby!
  const _origRenderPenModal = typeof renderPenModal === 'function' ? renderPenModal : null;
  if (_origRenderPenModal) {
    renderPenModal = function() {
      ensureAnimalGrowthFields();
      _origRenderPenModal();
      const pm = LIVESTOCK_PENS.find(x => x.id === activePenId);
      const pa = state.penAnimals && state.penAnimals[activePenId];
      if (!pm || !pa || !modalBody) return;
      const now = Date.now();
      const cfg = ANIMAL_GROWTH_CFG[pm.kind] || ANIMAL_GROWTH_CFG.chicken;
      // Inject clear Growth Lifecycle panel right inside Pen Modal
      const stageCards = pa.animals.map((a, idx) => {
        const st = a.growthStage || 'adult';
        const stageLbl = st === 'baby' ? '🐣 Con non' : (st === 'juvenile' ? '🌱 Đang lớn' : '⭐ Trưởng thành');
        const sprKey = st === 'baby' ? ('baby_' + pm.kind) : (st === 'juvenile' ? ('juv_' + pm.kind) : ('pen_' + pm.kind));
        const imgTag = SPRITE_DATA[sprKey] ? `<img src="${SPRITE_DATA[sprKey]}" style="width:42px;height:42px;object-fit:contain" />` : '🐾';
        let pct = 100, leftTxt = 'Sẵn sàng sản xuất';
        if (st !== 'adult') {
          const dur = (a.stageDurationSec || (st === 'baby' ? cfg.babySec : cfg.juvSec)) * 1000;
          const el = Math.max(0, now - (a.stageStartedAt || now));
          pct = Math.min(100, Math.round((el / dur) * 100));
          const leftS = Math.max(1, Math.ceil((dur - el) / 1000));
          leftTxt = `Còn ${leftS}s lên giai đoạn tiếp`;
        } else {
          leftTxt = a.state === 'ready' ? '✨ Có sản phẩm thu hoạch' : (a.state === 'producing' ? '⏳ Đang tạo sản phẩm' : '🥣 Đói — cần cho ăn');
        }
        const actionBtn = st !== 'adult'
          ? `<button class="btn-amber care-grow-btn" data-aidx="${idx}" type="button">🍼 Chăm sóc (+40%)</button>`
          : `<span class="stage-pill adult">Đủ tuổi sản xuất</span>`;
        return `<div class="quest-row" style="margin-top:6px">
          <div style="display:flex;align-items:center;gap:9px;flex:1">
            ${imgTag}
            <div style="flex:1">
              <div style="display:flex;align-items:center;gap:6px"><strong>#${idx+1}</strong><span class="stage-pill ${st}">${stageLbl}</span></div>
              <div class="item-sub">${leftTxt}</div>
              ${st !== 'adult' ? `<div class="prog-bar"><div class="prog-fill" style="width:${pct}%"></div></div>` : ''}
            </div>
          </div>
          ${actionBtn}
        </div>`;
      }).join('');

      const wrap = document.createElement('div');
      wrap.innerHTML = `<div class="card" style="margin-top:10px"><div style="font-weight:900;font-size:13px;margin-bottom:4px">📈 Quá Trình Sinh Trưởng Đàn Vật Nuôi (Con non → Đang lớn → Trưởng thành)</div>${stageCards}</div>`;
      modalBody.appendChild(wrap);
      wrap.querySelectorAll('.care-grow-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          ensureAudio();
          careGrowingAnimal(activePenId, Number(btn.dataset.aidx));
          renderPenModal();
        });
      });

      // Ensure buying a new animal starts it at 'baby' stage with real timestamp!
      const buyBtn = document.getElementById('btn-buy-animal');
      if (buyBtn && !buyBtn._growthPatched) {
        buyBtn._growthPatched = true;
        buyBtn.addEventListener('click', () => {
          setTimeout(() => {
            const arr = state.penAnimals[activePenId]?.animals;
            if (arr && arr.length) {
              const newest = arr[arr.length - 1];
              if (newest && !newest.bornAt) {
                const t0 = Date.now();
                newest.growthStage = 'baby';
                newest.bornAt = t0;
                newest.stageStartedAt = t0;
                newest.stageDurationSec = cfg.babySec;
                newest.state = 'growing';
                saveGame();
                showGrowthNotice('grow', `Chào đón ${pm.name} con non mới!`, 'Chăm sóc & cho ăn để lớn lên trưởng thành', 'baby_' + pm.kind);
                if (activeModal === 'pen') renderPenModal();
              }
            }
          }, 30);
        });
      }
    };
  }

  // Hook into planting & watering notifications + periodic 1-second lifecycle tick
  ensureAnimalGrowthFields();
  setInterval(() => tickGrowthLifecycle(Date.now()), 1000);

  // Export testable hooks for automated verification
  window.__FARMERS_GROWTH__ = {
    getCropBotany, ANIMAL_GROWTH_CFG, tickGrowthLifecycle, careGrowingAnimal, ensureAnimalGrowthFields
  };


})();
