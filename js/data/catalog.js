// Complete Farmers 3D Gameplay Catalog (40 crops, 13 trees, 4 bushes, 8 animals, 53 machines, 60 decors)
export const CROPS = [
  {
    "id": "wheat",
    "name": "Lúa mì",
    "unlockLevel": 1,
    "growSec": 15,
    "seedCost": 2,
    "sellPrice": 4,
    "xp": 2,
    "color": "#f5c542",
    "storage": "silo"
  },
  {
    "id": "corn",
    "name": "Ngô",
    "unlockLevel": 1,
    "growSec": 25,
    "seedCost": 3,
    "sellPrice": 7,
    "xp": 3,
    "color": "#fbbf24",
    "storage": "silo"
  },
  {
    "id": "soybean",
    "name": "Đậu nành",
    "unlockLevel": 1,
    "growSec": 35,
    "seedCost": 4,
    "sellPrice": 10,
    "xp": 4,
    "color": "#84cc16",
    "storage": "silo"
  },
  {
    "id": "sugarcane",
    "name": "Mía",
    "unlockLevel": 2,
    "growSec": 45,
    "seedCost": 5,
    "sellPrice": 13,
    "xp": 5,
    "color": "#4ade80",
    "storage": "silo"
  },
  {
    "id": "carrot",
    "name": "Cà rốt",
    "unlockLevel": 2,
    "growSec": 30,
    "seedCost": 3,
    "sellPrice": 8,
    "xp": 3,
    "color": "#f97316",
    "storage": "silo"
  },
  {
    "id": "indigo",
    "name": "Chàm",
    "unlockLevel": 3,
    "growSec": 50,
    "seedCost": 6,
    "sellPrice": 16,
    "xp": 6,
    "color": "#6366f1",
    "storage": "silo"
  },
  {
    "id": "pumpkin",
    "name": "Bí ngô",
    "unlockLevel": 3,
    "growSec": 60,
    "seedCost": 8,
    "sellPrice": 22,
    "xp": 7,
    "color": "#ea580c",
    "storage": "silo"
  },
  {
    "id": "cotton",
    "name": "Bông vải",
    "unlockLevel": 4,
    "growSec": 55,
    "seedCost": 7,
    "sellPrice": 19,
    "xp": 6,
    "color": "#e2e8f0",
    "storage": "silo"
  },
  {
    "id": "chili_pepper",
    "name": "Ớt cay",
    "unlockLevel": 4,
    "growSec": 65,
    "seedCost": 9,
    "sellPrice": 25,
    "xp": 8,
    "color": "#ef4444",
    "storage": "silo"
  },
  {
    "id": "black_bean",
    "name": "Đậu đen",
    "unlockLevel": 5,
    "growSec": 50,
    "seedCost": 7,
    "sellPrice": 18,
    "xp": 6,
    "color": "#334155",
    "storage": "silo"
  },
  {
    "id": "tomato",
    "name": "Cà chua",
    "unlockLevel": 5,
    "growSec": 75,
    "seedCost": 11,
    "sellPrice": 30,
    "xp": 9,
    "color": "#dc2626",
    "storage": "silo"
  },
  {
    "id": "strawberry",
    "name": "Dâu tây",
    "unlockLevel": 6,
    "growSec": 90,
    "seedCost": 14,
    "sellPrice": 38,
    "xp": 11,
    "color": "#f43f5e",
    "storage": "silo"
  },
  {
    "id": "potato",
    "name": "Khoai tây",
    "unlockLevel": 6,
    "growSec": 70,
    "seedCost": 10,
    "sellPrice": 28,
    "xp": 8,
    "color": "#d97706",
    "storage": "silo"
  },
  {
    "id": "chamomile",
    "name": "Hoa cúc La Mã",
    "unlockLevel": 7,
    "growSec": 60,
    "seedCost": 8,
    "sellPrice": 24,
    "xp": 7,
    "color": "#fef08a",
    "storage": "silo"
  },
  {
    "id": "asparagus",
    "name": "Măng tây",
    "unlockLevel": 7,
    "growSec": 85,
    "seedCost": 13,
    "sellPrice": 35,
    "xp": 10,
    "color": "#16a34a",
    "storage": "silo"
  },
  {
    "id": "sesame",
    "name": "Mè",
    "unlockLevel": 8,
    "growSec": 65,
    "seedCost": 9,
    "sellPrice": 26,
    "xp": 8,
    "color": "#ca8a04",
    "storage": "silo"
  },
  {
    "id": "pineapple",
    "name": "Dứa",
    "unlockLevel": 8,
    "growSec": 95,
    "seedCost": 15,
    "sellPrice": 42,
    "xp": 12,
    "color": "#eab308",
    "storage": "silo"
  },
  {
    "id": "lily",
    "name": "Hoa lily",
    "unlockLevel": 9,
    "growSec": 80,
    "seedCost": 12,
    "sellPrice": 34,
    "xp": 10,
    "color": "#f8fafc",
    "storage": "silo"
  },
  {
    "id": "rice",
    "name": "Lúa gạo",
    "unlockLevel": 9,
    "growSec": 55,
    "seedCost": 8,
    "sellPrice": 22,
    "xp": 7,
    "color": "#a3e635",
    "storage": "silo"
  },
  {
    "id": "lettuce",
    "name": "Xà lách",
    "unlockLevel": 10,
    "growSec": 65,
    "seedCost": 10,
    "sellPrice": 29,
    "xp": 8,
    "color": "#22c55e",
    "storage": "silo"
  },
  {
    "id": "garlic",
    "name": "Tỏi",
    "unlockLevel": 10,
    "growSec": 75,
    "seedCost": 11,
    "sellPrice": 31,
    "xp": 9,
    "color": "#f1f5f9",
    "storage": "silo"
  },
  {
    "id": "sunflower",
    "name": "Hướng dương",
    "unlockLevel": 11,
    "growSec": 90,
    "seedCost": 14,
    "sellPrice": 40,
    "xp": 11,
    "color": "#facc15",
    "storage": "silo"
  },
  {
    "id": "cabbage",
    "name": "Bắp cải",
    "unlockLevel": 11,
    "growSec": 70,
    "seedCost": 11,
    "sellPrice": 32,
    "xp": 9,
    "color": "#4ade80",
    "storage": "silo"
  },
  {
    "id": "onion",
    "name": "Hành tây",
    "unlockLevel": 12,
    "growSec": 85,
    "seedCost": 13,
    "sellPrice": 37,
    "xp": 10,
    "color": "#c084fc",
    "storage": "silo"
  },
  {
    "id": "cucumber",
    "name": "Dưa chuột",
    "unlockLevel": 12,
    "growSec": 65,
    "seedCost": 10,
    "sellPrice": 28,
    "xp": 8,
    "color": "#15803d",
    "storage": "silo"
  },
  {
    "id": "beetroot",
    "name": "Củ dền",
    "unlockLevel": 13,
    "growSec": 80,
    "seedCost": 12,
    "sellPrice": 35,
    "xp": 10,
    "color": "#be123c",
    "storage": "silo"
  },
  {
    "id": "bell_pepper",
    "name": "Ớt chuông",
    "unlockLevel": 13,
    "growSec": 95,
    "seedCost": 15,
    "sellPrice": 44,
    "xp": 12,
    "color": "#f59e0b",
    "storage": "silo"
  },
  {
    "id": "ginger",
    "name": "Gừng",
    "unlockLevel": 14,
    "growSec": 90,
    "seedCost": 14,
    "sellPrice": 41,
    "xp": 11,
    "color": "#b45309",
    "storage": "silo"
  },
  {
    "id": "tea_leaf",
    "name": "Lá trà",
    "unlockLevel": 14,
    "growSec": 100,
    "seedCost": 16,
    "sellPrice": 46,
    "xp": 13,
    "color": "#166534",
    "storage": "silo"
  },
  {
    "id": "peony",
    "name": "Hoa mẫu đơn",
    "unlockLevel": 15,
    "growSec": 110,
    "seedCost": 18,
    "sellPrice": 52,
    "xp": 14,
    "color": "#ec4899",
    "storage": "silo"
  },
  {
    "id": "broccoli",
    "name": "Bông cải xanh",
    "unlockLevel": 15,
    "growSec": 85,
    "seedCost": 13,
    "sellPrice": 39,
    "xp": 11,
    "color": "#15803d",
    "storage": "silo"
  },
  {
    "id": "grape",
    "name": "Nho",
    "unlockLevel": 16,
    "growSec": 105,
    "seedCost": 17,
    "sellPrice": 48,
    "xp": 13,
    "color": "#7e22ce",
    "storage": "silo"
  },
  {
    "id": "mint",
    "name": "Bạc hà",
    "unlockLevel": 16,
    "growSec": 75,
    "seedCost": 12,
    "sellPrice": 34,
    "xp": 10,
    "color": "#10b981",
    "storage": "silo"
  },
  {
    "id": "passion_fruit",
    "name": "Chanh dây",
    "unlockLevel": 17,
    "growSec": 110,
    "seedCost": 18,
    "sellPrice": 54,
    "xp": 14,
    "color": "#9333ea",
    "storage": "silo"
  },
  {
    "id": "mushroom",
    "name": "Nấm",
    "unlockLevel": 17,
    "growSec": 80,
    "seedCost": 13,
    "sellPrice": 38,
    "xp": 11,
    "color": "#a8a29e",
    "storage": "silo"
  },
  {
    "id": "eggplant",
    "name": "Cà tím",
    "unlockLevel": 18,
    "growSec": 95,
    "seedCost": 15,
    "sellPrice": 45,
    "xp": 12,
    "color": "#6b21a8",
    "storage": "silo"
  },
  {
    "id": "watermelon",
    "name": "Dưa hấu",
    "unlockLevel": 18,
    "growSec": 120,
    "seedCost": 20,
    "sellPrice": 60,
    "xp": 16,
    "color": "#16a34a",
    "storage": "silo"
  },
  {
    "id": "clay",
    "name": "Đất sét",
    "unlockLevel": 19,
    "growSec": 100,
    "seedCost": 16,
    "sellPrice": 48,
    "xp": 13,
    "color": "#9a3412",
    "storage": "silo"
  },
  {
    "id": "chickpea",
    "name": "Đậu gà",
    "unlockLevel": 19,
    "growSec": 85,
    "seedCost": 14,
    "sellPrice": 40,
    "xp": 11,
    "color": "#d97706",
    "storage": "silo"
  },
  {
    "id": "oat",
    "name": "Yến mạch",
    "unlockLevel": 20,
    "growSec": 70,
    "seedCost": 11,
    "sellPrice": 33,
    "xp": 9,
    "color": "#eab308",
    "storage": "silo"
  }
];
export const FRUIT_TREES = [
  {
    "id": "apple_tree",
    "name": "Cây Táo",
    "productId": "apple",
    "productName": "Quả Táo",
    "unlockLevel": 2,
    "buyCost": 120,
    "growSec": 60,
    "maxHarvests": 3,
    "sellPrice": 28,
    "xp": 10,
    "canRevive": true,
    "chopTool": "saw",
    "storage": "silo"
  },
  {
    "id": "cherry_tree",
    "name": "Cây Anh Đào",
    "productId": "cherry",
    "productName": "Quả Anh Đào",
    "unlockLevel": 4,
    "buyCost": 180,
    "growSec": 75,
    "maxHarvests": 3,
    "sellPrice": 38,
    "xp": 12,
    "canRevive": true,
    "chopTool": "saw",
    "storage": "silo"
  },
  {
    "id": "cacao_tree",
    "name": "Cây Ca Cao",
    "productId": "cacao",
    "productName": "Hạt Ca Cao",
    "unlockLevel": 6,
    "buyCost": 240,
    "growSec": 90,
    "maxHarvests": 3,
    "sellPrice": 48,
    "xp": 14,
    "canRevive": true,
    "chopTool": "saw",
    "storage": "silo"
  },
  {
    "id": "olive_tree",
    "name": "Cây Ô Liu",
    "productId": "olive",
    "productName": "Quả Ô Liu",
    "unlockLevel": 8,
    "buyCost": 280,
    "growSec": 95,
    "maxHarvests": 3,
    "sellPrice": 55,
    "xp": 15,
    "canRevive": true,
    "chopTool": "saw",
    "storage": "silo"
  },
  {
    "id": "lemon_tree",
    "name": "Cây Chanh Vàng",
    "productId": "lemon",
    "productName": "Chanh Vàng",
    "unlockLevel": 5,
    "buyCost": 200,
    "growSec": 80,
    "maxHarvests": 3,
    "sellPrice": 42,
    "xp": 13,
    "canRevive": true,
    "chopTool": "saw",
    "storage": "silo"
  },
  {
    "id": "orange_tree",
    "name": "Cây Cam",
    "productId": "orange",
    "productName": "Quả Cam",
    "unlockLevel": 7,
    "buyCost": 260,
    "growSec": 85,
    "maxHarvests": 3,
    "sellPrice": 50,
    "xp": 14,
    "canRevive": true,
    "chopTool": "saw",
    "storage": "silo"
  },
  {
    "id": "peach_tree",
    "name": "Cây Đào",
    "productId": "peach",
    "productName": "Quả Đào",
    "unlockLevel": 9,
    "buyCost": 310,
    "growSec": 100,
    "maxHarvests": 4,
    "sellPrice": 60,
    "xp": 16,
    "canRevive": true,
    "chopTool": "saw",
    "storage": "silo"
  },
  {
    "id": "banana_tree",
    "name": "Cây Chuối",
    "productId": "banana",
    "productName": "Quả Chuối",
    "unlockLevel": 10,
    "buyCost": 340,
    "growSec": 105,
    "maxHarvests": 4,
    "sellPrice": 65,
    "xp": 17,
    "canRevive": true,
    "chopTool": "saw",
    "storage": "silo"
  },
  {
    "id": "plum_tree",
    "name": "Cây Mận",
    "productId": "plum",
    "productName": "Quả Mận",
    "unlockLevel": 11,
    "buyCost": 370,
    "growSec": 110,
    "maxHarvests": 4,
    "sellPrice": 70,
    "xp": 18,
    "canRevive": true,
    "chopTool": "saw",
    "storage": "silo"
  },
  {
    "id": "mango_tree",
    "name": "Cây Xoài",
    "productId": "mango",
    "productName": "Quả Xoài",
    "unlockLevel": 12,
    "buyCost": 410,
    "growSec": 115,
    "maxHarvests": 4,
    "sellPrice": 76,
    "xp": 19,
    "canRevive": true,
    "chopTool": "saw",
    "storage": "silo"
  },
  {
    "id": "coconut_tree",
    "name": "Cây Dừa",
    "productId": "coconut",
    "productName": "Quả Dừa",
    "unlockLevel": 13,
    "buyCost": 450,
    "growSec": 120,
    "maxHarvests": 4,
    "sellPrice": 82,
    "xp": 20,
    "canRevive": true,
    "chopTool": "saw",
    "storage": "silo"
  },
  {
    "id": "guava_tree",
    "name": "Cây Ổi",
    "productId": "guava",
    "productName": "Quả Ổi",
    "unlockLevel": 14,
    "buyCost": 480,
    "growSec": 125,
    "maxHarvests": 4,
    "sellPrice": 86,
    "xp": 21,
    "canRevive": true,
    "chopTool": "saw",
    "storage": "silo"
  },
  {
    "id": "pomegranate_tree",
    "name": "Cây Lựu",
    "productId": "pomegranate",
    "productName": "Quả Lựu",
    "unlockLevel": 15,
    "buyCost": 520,
    "growSec": 130,
    "maxHarvests": 4,
    "sellPrice": 92,
    "xp": 22,
    "canRevive": true,
    "chopTool": "saw",
    "storage": "silo"
  }
];
export const BUSHES = [
  {
    "id": "raspberry_bush",
    "name": "Bụi Mâm Xôi Đỏ",
    "productId": "raspberry",
    "productName": "Mâm Xôi Đỏ",
    "unlockLevel": 3,
    "buyCost": 140,
    "growSec": 55,
    "maxHarvests": 3,
    "sellPrice": 32,
    "xp": 10,
    "canRevive": true,
    "chopTool": "axe",
    "storage": "silo"
  },
  {
    "id": "blackberry_bush",
    "name": "Bụi Mâm Xôi Đen",
    "productId": "blackberry",
    "productName": "Mâm Xôi Đen",
    "unlockLevel": 5,
    "buyCost": 190,
    "growSec": 65,
    "maxHarvests": 3,
    "sellPrice": 42,
    "xp": 12,
    "canRevive": true,
    "chopTool": "axe",
    "storage": "silo"
  },
  {
    "id": "blueberry_bush",
    "name": "Bụi Việt Quất",
    "productId": "blueberry",
    "productName": "Việt Quất",
    "unlockLevel": 7,
    "buyCost": 240,
    "growSec": 75,
    "maxHarvests": 3,
    "sellPrice": 52,
    "xp": 14,
    "canRevive": true,
    "chopTool": "axe",
    "storage": "silo"
  },
  {
    "id": "coffee_bush",
    "name": "Bụi Cà Phê",
    "productId": "coffee_bean",
    "productName": "Hạt Cà Phê",
    "unlockLevel": 9,
    "buyCost": 290,
    "growSec": 85,
    "maxHarvests": 4,
    "sellPrice": 62,
    "xp": 16,
    "canRevive": true,
    "chopTool": "axe",
    "storage": "silo"
  }
];
export const ANIMALS = [
  {
    "id": "chicken",
    "name": "Gà Đẻ Trứng",
    "unlockLevel": 1,
    "penCost": 90,
    "animalCost": 40,
    "feedId": "chicken_feed",
    "feedName": "Thức ăn Gà",
    "productId": "egg",
    "productName": "Trứng Gà",
    "prodSec": 30,
    "sellPrice": 16,
    "xp": 6,
    "storage": "barn"
  },
  {
    "id": "cow",
    "name": "Bò Sữa",
    "unlockLevel": 2,
    "penCost": 180,
    "animalCost": 85,
    "feedId": "cow_feed",
    "feedName": "Thức ăn Bò",
    "productId": "milk",
    "productName": "Sữa Tươi",
    "prodSec": 45,
    "sellPrice": 28,
    "xp": 9,
    "storage": "barn"
  },
  {
    "id": "pig",
    "name": "Lợn Nông Trại",
    "unlockLevel": 4,
    "penCost": 260,
    "animalCost": 120,
    "feedId": "pig_feed",
    "feedName": "Thức ăn Lợn",
    "productId": "bacon",
    "productName": "Thịt Xông Khói",
    "prodSec": 55,
    "sellPrice": 38,
    "xp": 12,
    "storage": "barn"
  },
  {
    "id": "sheep",
    "name": "Cừu Lấy Lông",
    "unlockLevel": 5,
    "penCost": 320,
    "animalCost": 150,
    "feedId": "sheep_feed",
    "feedName": "Thức ăn Cừu",
    "productId": "wool",
    "productName": "Len Cừu",
    "prodSec": 65,
    "sellPrice": 46,
    "xp": 14,
    "storage": "barn"
  },
  {
    "id": "goat",
    "name": "Dê Sữa",
    "unlockLevel": 7,
    "penCost": 400,
    "animalCost": 190,
    "feedId": "goat_feed",
    "feedName": "Thức ăn Dê",
    "productId": "goat_milk",
    "productName": "Sữa Dê",
    "prodSec": 75,
    "sellPrice": 56,
    "xp": 16,
    "storage": "barn"
  },
  {
    "id": "honeybee",
    "name": "Ong Mật",
    "unlockLevel": 6,
    "penCost": 350,
    "animalCost": 160,
    "feedId": "bee_feed",
    "feedName": "Phấn Hoa Ong",
    "productId": "honeycomb",
    "productName": "Tổ Mật Ong",
    "prodSec": 60,
    "sellPrice": 50,
    "xp": 15,
    "storage": "barn"
  },
  {
    "id": "duck",
    "name": "Vịt Bơi Hồ",
    "unlockLevel": 8,
    "penCost": 420,
    "animalCost": 200,
    "feedId": "duck_feed",
    "feedName": "Thức ăn Vịt",
    "productId": "duck_feather",
    "productName": "Lông Vịt",
    "prodSec": 70,
    "sellPrice": 58,
    "xp": 16,
    "storage": "barn"
  },
  {
    "id": "squirrel",
    "name": "Sóc Hạt Dẻ",
    "unlockLevel": 10,
    "penCost": 480,
    "animalCost": 230,
    "feedId": "squirrel_feed",
    "feedName": "Hạt Dinh Dưỡng",
    "productId": "peanut",
    "productName": "Đậu Phộng",
    "prodSec": 80,
    "sellPrice": 68,
    "xp": 18,
    "storage": "barn"
  }
];
export const MACHINES = [
  {
    "id": "bakery",
    "name": "Lò Bánh Mì",
    "group": "food_processing",
    "unlockLevel": 1,
    "cost": 120,
    "defaultSlots": 2,
    "maxSlots": 6,
    "slotUpgradeDiamonds": 3
  },
  {
    "id": "feed_mill",
    "name": "Máy Xay Thức Ăn",
    "group": "food_processing",
    "unlockLevel": 1,
    "cost": 80,
    "defaultSlots": 2,
    "maxSlots": 6,
    "slotUpgradeDiamonds": 3
  },
  {
    "id": "dairy",
    "name": "Máy Chế Biến Sữa",
    "group": "food_processing",
    "unlockLevel": 2,
    "cost": 180,
    "defaultSlots": 2,
    "maxSlots": 6,
    "slotUpgradeDiamonds": 3
  },
  {
    "id": "sugar_mill",
    "name": "Máy Sản Xuất Đường",
    "group": "food_processing",
    "unlockLevel": 2,
    "cost": 200,
    "defaultSlots": 2,
    "maxSlots": 6,
    "slotUpgradeDiamonds": 3
  },
  {
    "id": "popcorn_pot",
    "name": "Nồi Bắp Rang",
    "group": "food_processing",
    "unlockLevel": 3,
    "cost": 240,
    "defaultSlots": 2,
    "maxSlots": 6,
    "slotUpgradeDiamonds": 3
  },
  {
    "id": "lure_workbench",
    "name": "Bàn Chế Tạo Mồi Câu",
    "group": "fishing_area",
    "unlockLevel": 4,
    "cost": 280,
    "defaultSlots": 2,
    "maxSlots": 6,
    "slotUpgradeDiamonds": 3
  },
  {
    "id": "bbq_grill",
    "name": "Bếp Nướng BBQ",
    "group": "food_processing",
    "unlockLevel": 4,
    "cost": 300,
    "defaultSlots": 2,
    "maxSlots": 6,
    "slotUpgradeDiamonds": 3
  },
  {
    "id": "loom",
    "name": "Khung Dệt",
    "group": "craft_processing",
    "unlockLevel": 5,
    "cost": 340,
    "defaultSlots": 2,
    "maxSlots": 6,
    "slotUpgradeDiamonds": 3
  },
  {
    "id": "pie_oven",
    "name": "Lò Nướng Bánh Pie",
    "group": "food_processing",
    "unlockLevel": 5,
    "cost": 350,
    "defaultSlots": 2,
    "maxSlots": 6,
    "slotUpgradeDiamonds": 3
  },
  {
    "id": "juice_press",
    "name": "Máy Ép Nước Trái Cây",
    "group": "food_processing",
    "unlockLevel": 5,
    "cost": 360,
    "defaultSlots": 2,
    "maxSlots": 6,
    "slotUpgradeDiamonds": 3
  },
  {
    "id": "cake_oven",
    "name": "Máy Làm Bánh Kem",
    "group": "food_processing",
    "unlockLevel": 6,
    "cost": 420,
    "defaultSlots": 2,
    "maxSlots": 6,
    "slotUpgradeDiamonds": 3
  },
  {
    "id": "net_maker",
    "name": "Máy Làm Lưới",
    "group": "fishing_area",
    "unlockLevel": 6,
    "cost": 390,
    "defaultSlots": 2,
    "maxSlots": 6,
    "slotUpgradeDiamonds": 3
  },
  {
    "id": "mine",
    "name": "Mỏ Khai Thác",
    "group": "mining_smelting",
    "unlockLevel": 6,
    "cost": 450,
    "defaultSlots": 2,
    "maxSlots": 6,
    "slotUpgradeDiamonds": 3
  },
  {
    "id": "smelter",
    "name": "Lò Luyện Kim",
    "group": "mining_smelting",
    "unlockLevel": 7,
    "cost": 520,
    "defaultSlots": 2,
    "maxSlots": 6,
    "slotUpgradeDiamonds": 3
  },
  {
    "id": "ice_cream_maker",
    "name": "Máy Làm Kem",
    "group": "food_processing",
    "unlockLevel": 7,
    "cost": 480,
    "defaultSlots": 2,
    "maxSlots": 6,
    "slotUpgradeDiamonds": 3
  },
  {
    "id": "sewing_machine",
    "name": "Máy May",
    "group": "craft_processing",
    "unlockLevel": 7,
    "cost": 460,
    "defaultSlots": 2,
    "maxSlots": 6,
    "slotUpgradeDiamonds": 3
  },
  {
    "id": "honey_extractor",
    "name": "Máy Ép Mật Ong",
    "group": "craft_processing",
    "unlockLevel": 7,
    "cost": 470,
    "defaultSlots": 2,
    "maxSlots": 6,
    "slotUpgradeDiamonds": 3
  },
  {
    "id": "jam_maker",
    "name": "Máy Làm Mứt",
    "group": "food_processing",
    "unlockLevel": 8,
    "cost": 520,
    "defaultSlots": 2,
    "maxSlots": 6,
    "slotUpgradeDiamonds": 3
  },
  {
    "id": "omelette_station",
    "name": "Trạm Làm Trứng",
    "group": "food_processing",
    "unlockLevel": 8,
    "cost": 490,
    "defaultSlots": 2,
    "maxSlots": 6,
    "slotUpgradeDiamonds": 3
  },
  {
    "id": "soup_kitchen",
    "name": "Bếp Nấu Súp",
    "group": "food_processing",
    "unlockLevel": 9,
    "cost": 550,
    "defaultSlots": 2,
    "maxSlots": 6,
    "slotUpgradeDiamonds": 3
  },
  {
    "id": "hat_maker",
    "name": "Máy Làm Nón",
    "group": "craft_processing",
    "unlockLevel": 9,
    "cost": 560,
    "defaultSlots": 2,
    "maxSlots": 6,
    "slotUpgradeDiamonds": 3
  },
  {
    "id": "sauce_maker",
    "name": "Máy Làm Nước Sốt",
    "group": "food_processing",
    "unlockLevel": 9,
    "cost": 560,
    "defaultSlots": 2,
    "maxSlots": 6,
    "slotUpgradeDiamonds": 3
  },
  {
    "id": "sandwich_bar",
    "name": "Quầy Sandwich",
    "group": "food_processing",
    "unlockLevel": 9,
    "cost": 540,
    "defaultSlots": 2,
    "maxSlots": 6,
    "slotUpgradeDiamonds": 3
  },
  {
    "id": "lobster_pool",
    "name": "Hồ Nuôi Tôm Hùm",
    "group": "fishing_area",
    "unlockLevel": 10,
    "cost": 620,
    "defaultSlots": 2,
    "maxSlots": 6,
    "slotUpgradeDiamonds": 3
  },
  {
    "id": "candy_machine",
    "name": "Máy Làm Kẹo",
    "group": "food_processing",
    "unlockLevel": 10,
    "cost": 620,
    "defaultSlots": 2,
    "maxSlots": 6,
    "slotUpgradeDiamonds": 3
  },
  {
    "id": "pasta_maker",
    "name": "Máy Làm Mì",
    "group": "food_processing",
    "unlockLevel": 10,
    "cost": 580,
    "defaultSlots": 2,
    "maxSlots": 6,
    "slotUpgradeDiamonds": 3
  },
  {
    "id": "yogurt_maker",
    "name": "Máy Làm Sữa Chua",
    "group": "food_processing",
    "unlockLevel": 10,
    "cost": 610,
    "defaultSlots": 2,
    "maxSlots": 6,
    "slotUpgradeDiamonds": 3
  },
  {
    "id": "salad_bar",
    "name": "Quầy Salad",
    "group": "food_processing",
    "unlockLevel": 10,
    "cost": 600,
    "defaultSlots": 2,
    "maxSlots": 6,
    "slotUpgradeDiamonds": 3
  },
  {
    "id": "taco_kitchen",
    "name": "Bếp Taco",
    "group": "food_processing",
    "unlockLevel": 11,
    "cost": 670,
    "defaultSlots": 2,
    "maxSlots": 6,
    "slotUpgradeDiamonds": 3
  },
  {
    "id": "candle_maker",
    "name": "Máy Làm Nến",
    "group": "craft_processing",
    "unlockLevel": 11,
    "cost": 640,
    "defaultSlots": 2,
    "maxSlots": 6,
    "slotUpgradeDiamonds": 3
  },
  {
    "id": "smoothie_mixer",
    "name": "Máy Xay Sinh Tố",
    "group": "food_processing",
    "unlockLevel": 11,
    "cost": 660,
    "defaultSlots": 2,
    "maxSlots": 6,
    "slotUpgradeDiamonds": 3
  },
  {
    "id": "sushi_bar",
    "name": "Quầy Sushi",
    "group": "food_processing",
    "unlockLevel": 11,
    "cost": 680,
    "defaultSlots": 2,
    "maxSlots": 6,
    "slotUpgradeDiamonds": 3
  },
  {
    "id": "hot_dog_stand",
    "name": "Quầy Xúc Xích Nóng",
    "group": "food_processing",
    "unlockLevel": 11,
    "cost": 650,
    "defaultSlots": 2,
    "maxSlots": 6,
    "slotUpgradeDiamonds": 3
  },
  {
    "id": "pasta_kitchen",
    "name": "Bếp Mì Ý",
    "group": "food_processing",
    "unlockLevel": 12,
    "cost": 720,
    "defaultSlots": 2,
    "maxSlots": 6,
    "slotUpgradeDiamonds": 3
  },
  {
    "id": "wok_kitchen",
    "name": "Bếp Wok",
    "group": "food_processing",
    "unlockLevel": 12,
    "cost": 740,
    "defaultSlots": 2,
    "maxSlots": 6,
    "slotUpgradeDiamonds": 3
  },
  {
    "id": "deep_fryer",
    "name": "Máy Chiên",
    "group": "food_processing",
    "unlockLevel": 12,
    "cost": 730,
    "defaultSlots": 2,
    "maxSlots": 6,
    "slotUpgradeDiamonds": 3
  },
  {
    "id": "donut_maker",
    "name": "Máy Làm Bánh Donut",
    "group": "food_processing",
    "unlockLevel": 12,
    "cost": 710,
    "defaultSlots": 2,
    "maxSlots": 6,
    "slotUpgradeDiamonds": 3
  },
  {
    "id": "flower_shop",
    "name": "Tiệm Hoa",
    "group": "craft_processing",
    "unlockLevel": 12,
    "cost": 700,
    "defaultSlots": 2,
    "maxSlots": 6,
    "slotUpgradeDiamonds": 3
  },
  {
    "id": "duck_salon",
    "name": "Tiệm Làm Đẹp Cho Vịt",
    "group": "fishing_area",
    "unlockLevel": 12,
    "cost": 740,
    "defaultSlots": 2,
    "maxSlots": 6,
    "slotUpgradeDiamonds": 3
  },
  {
    "id": "essential_oils_lab",
    "name": "Máy Chế Biến Tinh Dầu",
    "group": "craft_processing",
    "unlockLevel": 13,
    "cost": 780,
    "defaultSlots": 2,
    "maxSlots": 6,
    "slotUpgradeDiamonds": 3
  },
  {
    "id": "fondue_pot",
    "name": "Nồi Fondue",
    "group": "food_processing",
    "unlockLevel": 13,
    "cost": 790,
    "defaultSlots": 2,
    "maxSlots": 6,
    "slotUpgradeDiamonds": 3
  },
  {
    "id": "stew_pot",
    "name": "Nồi Hầm",
    "group": "food_processing",
    "unlockLevel": 13,
    "cost": 760,
    "defaultSlots": 2,
    "maxSlots": 6,
    "slotUpgradeDiamonds": 3
  },
  {
    "id": "doner_kebab_stand",
    "name": "Quầy Doner Kebab",
    "group": "food_processing",
    "unlockLevel": 13,
    "cost": 780,
    "defaultSlots": 2,
    "maxSlots": 6,
    "slotUpgradeDiamonds": 3
  },
  {
    "id": "cupcake_maker",
    "name": "Máy Làm Cupcake",
    "group": "food_processing",
    "unlockLevel": 14,
    "cost": 840,
    "defaultSlots": 2,
    "maxSlots": 6,
    "slotUpgradeDiamonds": 3
  },
  {
    "id": "fudge_shop",
    "name": "Máy Làm Kẹo Fudge",
    "group": "craft_processing",
    "unlockLevel": 14,
    "cost": 860,
    "defaultSlots": 2,
    "maxSlots": 6,
    "slotUpgradeDiamonds": 3
  },
  {
    "id": "waffle_maker",
    "name": "Máy Làm Waffle",
    "group": "food_processing",
    "unlockLevel": 14,
    "cost": 850,
    "defaultSlots": 2,
    "maxSlots": 6,
    "slotUpgradeDiamonds": 3
  },
  {
    "id": "tea_stand",
    "name": "Quầy Trà",
    "group": "food_processing",
    "unlockLevel": 14,
    "cost": 820,
    "defaultSlots": 2,
    "maxSlots": 6,
    "slotUpgradeDiamonds": 3
  },
  {
    "id": "preservation_station",
    "name": "Máy Bảo Quản Thực Phẩm",
    "group": "craft_processing",
    "unlockLevel": 15,
    "cost": 910,
    "defaultSlots": 2,
    "maxSlots": 6,
    "slotUpgradeDiamonds": 3
  },
  {
    "id": "perfumerie",
    "name": "Máy Làm Nước Hoa",
    "group": "craft_processing",
    "unlockLevel": 15,
    "cost": 920,
    "defaultSlots": 2,
    "maxSlots": 6,
    "slotUpgradeDiamonds": 3
  },
  {
    "id": "porridge_bar",
    "name": "Quầy Cháo",
    "group": "food_processing",
    "unlockLevel": 15,
    "cost": 880,
    "defaultSlots": 2,
    "maxSlots": 6,
    "slotUpgradeDiamonds": 3
  },
  {
    "id": "milkshake_bar",
    "name": "Quầy Milkshake",
    "group": "food_processing",
    "unlockLevel": 15,
    "cost": 900,
    "defaultSlots": 2,
    "maxSlots": 6,
    "slotUpgradeDiamonds": 3
  },
  {
    "id": "jeweler",
    "name": "Máy Chế Tác Trang Sức",
    "group": "craft_processing",
    "unlockLevel": 16,
    "cost": 1050,
    "defaultSlots": 2,
    "maxSlots": 6,
    "slotUpgradeDiamonds": 3
  },
  {
    "id": "pottery_studio",
    "name": "Xưởng Gốm",
    "group": "craft_processing",
    "unlockLevel": 16,
    "cost": 980,
    "defaultSlots": 2,
    "maxSlots": 6,
    "slotUpgradeDiamonds": 3
  }
];
export const RECIPES = [
  {
    "id": "chicken_feed",
    "name": "Thức ăn Gà",
    "machineId": "feed_mill",
    "unlockLevel": 1,
    "timeSec": 15,
    "ingredients": {
      "wheat": 2,
      "corn": 1
    },
    "sellPrice": 12,
    "xp": 4,
    "yieldQty": 3,
    "storage": "barn"
  },
  {
    "id": "cow_feed",
    "name": "Thức ăn Bò",
    "machineId": "feed_mill",
    "unlockLevel": 2,
    "timeSec": 20,
    "ingredients": {
      "corn": 2,
      "soybean": 1
    },
    "sellPrice": 18,
    "xp": 6,
    "yieldQty": 3,
    "storage": "barn"
  },
  {
    "id": "pig_feed",
    "name": "Thức ăn Lợn",
    "machineId": "feed_mill",
    "unlockLevel": 4,
    "timeSec": 25,
    "ingredients": {
      "carrot": 2,
      "soybean": 1
    },
    "sellPrice": 24,
    "xp": 7,
    "yieldQty": 3,
    "storage": "barn"
  },
  {
    "id": "sheep_feed",
    "name": "Thức ăn Cừu",
    "machineId": "feed_mill",
    "unlockLevel": 5,
    "timeSec": 28,
    "ingredients": {
      "wheat": 3,
      "soybean": 2
    },
    "sellPrice": 28,
    "xp": 8,
    "yieldQty": 3,
    "storage": "barn"
  },
  {
    "id": "goat_feed",
    "name": "Thức ăn Dê",
    "machineId": "feed_mill",
    "unlockLevel": 7,
    "timeSec": 32,
    "ingredients": {
      "wheat": 2,
      "corn": 2,
      "carrot": 1
    },
    "sellPrice": 34,
    "xp": 10,
    "yieldQty": 3,
    "storage": "barn"
  },
  {
    "id": "bee_feed",
    "name": "Phấn Hoa Ong",
    "machineId": "feed_mill",
    "unlockLevel": 6,
    "timeSec": 25,
    "ingredients": {
      "chamomile": 1,
      "wheat": 2
    },
    "sellPrice": 30,
    "xp": 9,
    "yieldQty": 3,
    "storage": "barn"
  },
  {
    "id": "duck_feed",
    "name": "Thức ăn Vịt",
    "machineId": "feed_mill",
    "unlockLevel": 8,
    "timeSec": 30,
    "ingredients": {
      "rice": 2,
      "corn": 2
    },
    "sellPrice": 36,
    "xp": 10,
    "yieldQty": 3,
    "storage": "barn"
  },
  {
    "id": "squirrel_feed",
    "name": "Hạt Dinh Dưỡng",
    "machineId": "feed_mill",
    "unlockLevel": 10,
    "timeSec": 35,
    "ingredients": {
      "sunflower": 2,
      "corn": 2
    },
    "sellPrice": 42,
    "xp": 12,
    "yieldQty": 3,
    "storage": "barn"
  },
  {
    "id": "bread",
    "name": "Bánh Mì Nóng",
    "machineId": "bakery",
    "unlockLevel": 1,
    "timeSec": 20,
    "ingredients": {
      "wheat": 3
    },
    "sellPrice": 24,
    "xp": 7,
    "yieldQty": 1,
    "storage": "barn"
  },
  {
    "id": "corn_bread",
    "name": "Bánh Ngô",
    "machineId": "bakery",
    "unlockLevel": 2,
    "timeSec": 30,
    "ingredients": {
      "corn": 2,
      "egg": 2
    },
    "sellPrice": 58,
    "xp": 12,
    "yieldQty": 1,
    "storage": "barn"
  },
  {
    "id": "cookie",
    "name": "Bánh Quy Bơ",
    "machineId": "bakery",
    "unlockLevel": 3,
    "timeSec": 40,
    "ingredients": {
      "wheat": 2,
      "egg": 2,
      "brown_sugar": 1
    },
    "sellPrice": 95,
    "xp": 18,
    "yieldQty": 1,
    "storage": "barn"
  },
  {
    "id": "muffin",
    "name": "Bánh Muffin Dâu",
    "machineId": "bakery",
    "unlockLevel": 6,
    "timeSec": 45,
    "ingredients": {
      "wheat": 2,
      "strawberry": 2,
      "milk": 1
    },
    "sellPrice": 125,
    "xp": 22,
    "yieldQty": 1,
    "storage": "barn"
  },
  {
    "id": "cream",
    "name": "Kem Tươi",
    "machineId": "dairy",
    "unlockLevel": 2,
    "timeSec": 25,
    "ingredients": {
      "milk": 1
    },
    "sellPrice": 42,
    "xp": 9,
    "yieldQty": 1,
    "storage": "barn"
  },
  {
    "id": "butter",
    "name": "Bơ Vàng",
    "machineId": "dairy",
    "unlockLevel": 3,
    "timeSec": 35,
    "ingredients": {
      "milk": 2
    },
    "sellPrice": 72,
    "xp": 14,
    "yieldQty": 1,
    "storage": "barn"
  },
  {
    "id": "cheese",
    "name": "Phô Mai",
    "machineId": "dairy",
    "unlockLevel": 4,
    "timeSec": 45,
    "ingredients": {
      "milk": 3
    },
    "sellPrice": 110,
    "xp": 18,
    "yieldQty": 1,
    "storage": "barn"
  },
  {
    "id": "goat_cheese",
    "name": "Phô Mai Dê",
    "machineId": "dairy",
    "unlockLevel": 7,
    "timeSec": 55,
    "ingredients": {
      "goat_milk": 2
    },
    "sellPrice": 145,
    "xp": 24,
    "yieldQty": 1,
    "storage": "barn"
  },
  {
    "id": "brown_sugar",
    "name": "Đường Nâu",
    "machineId": "sugar_mill",
    "unlockLevel": 2,
    "timeSec": 22,
    "ingredients": {
      "sugarcane": 1
    },
    "sellPrice": 30,
    "xp": 8,
    "yieldQty": 1,
    "storage": "barn"
  },
  {
    "id": "white_sugar",
    "name": "Đường Trắng",
    "machineId": "sugar_mill",
    "unlockLevel": 3,
    "timeSec": 35,
    "ingredients": {
      "sugarcane": 2
    },
    "sellPrice": 52,
    "xp": 12,
    "yieldQty": 1,
    "storage": "barn"
  },
  {
    "id": "syrup",
    "name": "Siro Mía",
    "machineId": "sugar_mill",
    "unlockLevel": 5,
    "timeSec": 45,
    "ingredients": {
      "sugarcane": 4
    },
    "sellPrice": 88,
    "xp": 16,
    "yieldQty": 1,
    "storage": "barn"
  },
  {
    "id": "popcorn",
    "name": "Bắp Rang Bơ",
    "machineId": "popcorn_pot",
    "unlockLevel": 3,
    "timeSec": 25,
    "ingredients": {
      "corn": 2,
      "butter": 1
    },
    "sellPrice": 98,
    "xp": 16,
    "yieldQty": 1,
    "storage": "barn"
  },
  {
    "id": "chili_popcorn",
    "name": "Bắp Rang Ớt",
    "machineId": "popcorn_pot",
    "unlockLevel": 4,
    "timeSec": 35,
    "ingredients": {
      "corn": 2,
      "chili_pepper": 2
    },
    "sellPrice": 86,
    "xp": 16,
    "yieldQty": 1,
    "storage": "barn"
  },
  {
    "id": "pancake",
    "name": "Bánh Kếp Mật",
    "machineId": "bbq_grill",
    "unlockLevel": 4,
    "timeSec": 30,
    "ingredients": {
      "egg": 3,
      "brown_sugar": 1
    },
    "sellPrice": 105,
    "xp": 18,
    "yieldQty": 1,
    "storage": "barn"
  },
  {
    "id": "bacon_eggs",
    "name": "Trứng Ốp Thịt",
    "machineId": "bbq_grill",
    "unlockLevel": 4,
    "timeSec": 40,
    "ingredients": {
      "egg": 4,
      "bacon": 2
    },
    "sellPrice": 158,
    "xp": 24,
    "yieldQty": 1,
    "storage": "barn"
  },
  {
    "id": "carrot_pie",
    "name": "Bánh Pie Cà Rốt",
    "machineId": "pie_oven",
    "unlockLevel": 5,
    "timeSec": 35,
    "ingredients": {
      "carrot": 3,
      "wheat": 2,
      "egg": 1
    },
    "sellPrice": 92,
    "xp": 17,
    "yieldQty": 1,
    "storage": "barn"
  },
  {
    "id": "apple_pie",
    "name": "Bánh Pie Táo",
    "machineId": "pie_oven",
    "unlockLevel": 5,
    "timeSec": 45,
    "ingredients": {
      "apple": 2,
      "wheat": 2,
      "syrup": 1
    },
    "sellPrice": 168,
    "xp": 26,
    "yieldQty": 1,
    "storage": "barn"
  },
  {
    "id": "cream_cake",
    "name": "Bánh Kem Tươi",
    "machineId": "cake_oven",
    "unlockLevel": 6,
    "timeSec": 50,
    "ingredients": {
      "wheat": 5,
      "cream": 1,
      "white_sugar": 1
    },
    "sellPrice": 178,
    "xp": 28,
    "yieldQty": 1,
    "storage": "barn"
  },
  {
    "id": "berry_cake",
    "name": "Bánh Kem Dâu",
    "machineId": "cake_oven",
    "unlockLevel": 7,
    "timeSec": 60,
    "ingredients": {
      "wheat": 3,
      "strawberry": 2,
      "cream": 1,
      "egg": 2
    },
    "sellPrice": 220,
    "xp": 34,
    "yieldQty": 1,
    "storage": "barn"
  },
  {
    "id": "carrot_juice",
    "name": "Nước Ép Cà Rốt",
    "machineId": "juice_press",
    "unlockLevel": 5,
    "timeSec": 25,
    "ingredients": {
      "carrot": 3
    },
    "sellPrice": 52,
    "xp": 11,
    "yieldQty": 1,
    "storage": "barn"
  },
  {
    "id": "apple_juice",
    "name": "Nước Ép Táo",
    "machineId": "juice_press",
    "unlockLevel": 5,
    "timeSec": 35,
    "ingredients": {
      "apple": 2
    },
    "sellPrice": 82,
    "xp": 15,
    "yieldQty": 1,
    "storage": "barn"
  },
  {
    "id": "vanilla_ice_cream",
    "name": "Kem Vani",
    "machineId": "ice_cream_maker",
    "unlockLevel": 7,
    "timeSec": 45,
    "ingredients": {
      "milk": 1,
      "cream": 1,
      "white_sugar": 1
    },
    "sellPrice": 165,
    "xp": 26,
    "yieldQty": 1,
    "storage": "barn"
  },
  {
    "id": "apple_jam",
    "name": "Mứt Táo",
    "machineId": "jam_maker",
    "unlockLevel": 8,
    "timeSec": 55,
    "ingredients": {
      "apple": 3,
      "white_sugar": 1
    },
    "sellPrice": 175,
    "xp": 28,
    "yieldQty": 1,
    "storage": "barn"
  },
  {
    "id": "caramel_apple",
    "name": "Táo Phủ Caramel",
    "machineId": "candy_machine",
    "unlockLevel": 10,
    "timeSec": 60,
    "ingredients": {
      "apple": 1,
      "syrup": 2
    },
    "sellPrice": 225,
    "xp": 35,
    "yieldQty": 1,
    "storage": "barn"
  },
  {
    "id": "soy_sauce",
    "name": "Nước Tương",
    "machineId": "sauce_maker",
    "unlockLevel": 9,
    "timeSec": 45,
    "ingredients": {
      "soybean": 4,
      "wheat": 1
    },
    "sellPrice": 115,
    "xp": 20,
    "yieldQty": 1,
    "storage": "barn"
  },
  {
    "id": "sushi_roll",
    "name": "Cuộn Sushi",
    "machineId": "sushi_bar",
    "unlockLevel": 11,
    "timeSec": 50,
    "ingredients": {
      "rice": 5,
      "soy_sauce": 1
    },
    "sellPrice": 240,
    "xp": 36,
    "yieldQty": 1,
    "storage": "barn"
  },
  {
    "id": "garden_salad",
    "name": "Salad Rau Củ",
    "machineId": "salad_bar",
    "unlockLevel": 10,
    "timeSec": 40,
    "ingredients": {
      "lettuce": 3,
      "tomato": 2,
      "cucumber": 2
    },
    "sellPrice": 195,
    "xp": 30,
    "yieldQty": 1,
    "storage": "barn"
  },
  {
    "id": "veggie_sandwich",
    "name": "Bánh Mì Kẹp",
    "machineId": "sandwich_bar",
    "unlockLevel": 9,
    "timeSec": 40,
    "ingredients": {
      "bread": 2,
      "lettuce": 2,
      "cheese": 1
    },
    "sellPrice": 210,
    "xp": 32,
    "yieldQty": 1,
    "storage": "barn"
  },
  {
    "id": "berry_smoothie",
    "name": "Sinh Tố Dâu",
    "machineId": "smoothie_mixer",
    "unlockLevel": 11,
    "timeSec": 45,
    "ingredients": {
      "strawberry": 3,
      "milk": 1,
      "apple": 1
    },
    "sellPrice": 215,
    "xp": 33,
    "yieldQty": 1,
    "storage": "barn"
  },
  {
    "id": "fresh_pasta",
    "name": "Mì Tươi",
    "machineId": "pasta_maker",
    "unlockLevel": 10,
    "timeSec": 30,
    "ingredients": {
      "wheat": 2,
      "egg": 2
    },
    "sellPrice": 96,
    "xp": 18,
    "yieldQty": 1,
    "storage": "barn"
  },
  {
    "id": "spaghetti",
    "name": "Mì Ý Sốt Cà",
    "machineId": "pasta_kitchen",
    "unlockLevel": 12,
    "timeSec": 55,
    "ingredients": {
      "fresh_pasta": 2,
      "tomato": 3,
      "cheese": 1
    },
    "sellPrice": 290,
    "xp": 42,
    "yieldQty": 1,
    "storage": "barn"
  },
  {
    "id": "tomato_soup",
    "name": "Súp Cà Chua",
    "machineId": "soup_kitchen",
    "unlockLevel": 9,
    "timeSec": 45,
    "ingredients": {
      "tomato": 3,
      "goat_cheese": 1
    },
    "sellPrice": 245,
    "xp": 36,
    "yieldQty": 1,
    "storage": "barn"
  },
  {
    "id": "fried_rice",
    "name": "Cơm Chiên Rau",
    "machineId": "wok_kitchen",
    "unlockLevel": 12,
    "timeSec": 50,
    "ingredients": {
      "rice": 4,
      "egg": 2,
      "carrot": 2
    },
    "sellPrice": 210,
    "xp": 32,
    "yieldQty": 1,
    "storage": "barn"
  },
  {
    "id": "doner_kebab",
    "name": "Bánh Mì Kebab",
    "machineId": "doner_kebab_stand",
    "unlockLevel": 13,
    "timeSec": 55,
    "ingredients": {
      "bread": 1,
      "bacon": 2,
      "lettuce": 2,
      "tomato": 1
    },
    "sellPrice": 265,
    "xp": 38,
    "yieldQty": 1,
    "storage": "barn"
  },
  {
    "id": "hot_dog",
    "name": "Xúc Xích Nóng",
    "machineId": "hot_dog_stand",
    "unlockLevel": 11,
    "timeSec": 45,
    "ingredients": {
      "bread": 1,
      "bacon": 2,
      "chili_pepper": 1
    },
    "sellPrice": 205,
    "xp": 31,
    "yieldQty": 1,
    "storage": "barn"
  },
  {
    "id": "glazed_donut",
    "name": "Donut Phủ Đường",
    "machineId": "donut_maker",
    "unlockLevel": 12,
    "timeSec": 45,
    "ingredients": {
      "wheat": 3,
      "white_sugar": 1,
      "milk": 1
    },
    "sellPrice": 185,
    "xp": 29,
    "yieldQty": 1,
    "storage": "barn"
  },
  {
    "id": "spicy_taco",
    "name": "Bánh Taco Cay",
    "machineId": "taco_kitchen",
    "unlockLevel": 11,
    "timeSec": 45,
    "ingredients": {
      "corn_bread": 1,
      "chili_pepper": 2,
      "cheese": 1
    },
    "sellPrice": 235,
    "xp": 35,
    "yieldQty": 1,
    "storage": "barn"
  },
  {
    "id": "cheese_omelette",
    "name": "Trứng Cuộn Phô Mai",
    "machineId": "omelette_station",
    "unlockLevel": 8,
    "timeSec": 35,
    "ingredients": {
      "egg": 3,
      "cheese": 1
    },
    "sellPrice": 190,
    "xp": 29,
    "yieldQty": 1,
    "storage": "barn"
  },
  {
    "id": "green_tea",
    "name": "Trà Xanh Thơm",
    "machineId": "tea_stand",
    "unlockLevel": 14,
    "timeSec": 40,
    "ingredients": {
      "tea_leaf": 4,
      "white_sugar": 1
    },
    "sellPrice": 230,
    "xp": 34,
    "yieldQty": 1,
    "storage": "barn"
  },
  {
    "id": "cheese_fondue",
    "name": "Lẩu Phô Mai",
    "machineId": "fondue_pot",
    "unlockLevel": 13,
    "timeSec": 55,
    "ingredients": {
      "cheese": 2,
      "bread": 2
    },
    "sellPrice": 295,
    "xp": 42,
    "yieldQty": 1,
    "storage": "barn"
  },
  {
    "id": "french_fries",
    "name": "Khoai Tây Chiên",
    "machineId": "deep_fryer",
    "unlockLevel": 12,
    "timeSec": 40,
    "ingredients": {
      "potato": 3,
      "butter": 1
    },
    "sellPrice": 198,
    "xp": 30,
    "yieldQty": 1,
    "storage": "barn"
  },
  {
    "id": "plain_yogurt",
    "name": "Sữa Chua Tươi",
    "machineId": "yogurt_maker",
    "unlockLevel": 10,
    "timeSec": 45,
    "ingredients": {
      "milk": 2,
      "cream": 1
    },
    "sellPrice": 160,
    "xp": 25,
    "yieldQty": 1,
    "storage": "barn"
  },
  {
    "id": "veggie_stew",
    "name": "Rau Củ Hầm",
    "machineId": "stew_pot",
    "unlockLevel": 13,
    "timeSec": 55,
    "ingredients": {
      "potato": 2,
      "carrot": 2,
      "onion": 2,
      "tomato": 2
    },
    "sellPrice": 250,
    "xp": 37,
    "yieldQty": 1,
    "storage": "barn"
  },
  {
    "id": "honey_cupcake",
    "name": "Cupcake Mật Ong",
    "machineId": "cupcake_maker",
    "unlockLevel": 14,
    "timeSec": 50,
    "ingredients": {
      "wheat": 2,
      "egg": 2,
      "honey_jar": 1
    },
    "sellPrice": 280,
    "xp": 40,
    "yieldQty": 1,
    "storage": "barn"
  },
  {
    "id": "berry_waffle",
    "name": "Waffle Dâu Tươi",
    "machineId": "waffle_maker",
    "unlockLevel": 14,
    "timeSec": 50,
    "ingredients": {
      "wheat": 3,
      "egg": 2,
      "syrup": 1,
      "strawberry": 2
    },
    "sellPrice": 295,
    "xp": 42,
    "yieldQty": 1,
    "storage": "barn"
  },
  {
    "id": "oat_porridge",
    "name": "Cháo Yến Mạch",
    "machineId": "porridge_bar",
    "unlockLevel": 15,
    "timeSec": 45,
    "ingredients": {
      "oat": 3,
      "milk": 2,
      "apple": 1
    },
    "sellPrice": 260,
    "xp": 38,
    "yieldQty": 1,
    "storage": "barn"
  },
  {
    "id": "vanilla_milkshake",
    "name": "Milkshake Vani",
    "machineId": "milkshake_bar",
    "unlockLevel": 15,
    "timeSec": 50,
    "ingredients": {
      "vanilla_ice_cream": 1,
      "milk": 2,
      "syrup": 1
    },
    "sellPrice": 320,
    "xp": 46,
    "yieldQty": 1,
    "storage": "barn"
  },
  {
    "id": "sweater",
    "name": "Áo Len Ấm",
    "machineId": "loom",
    "unlockLevel": 5,
    "timeSec": 40,
    "ingredients": {
      "wool": 2
    },
    "sellPrice": 128,
    "xp": 22,
    "yieldQty": 1,
    "storage": "barn"
  },
  {
    "id": "cotton_fabric",
    "name": "Vải Bông",
    "machineId": "loom",
    "unlockLevel": 5,
    "timeSec": 30,
    "ingredients": {
      "cotton": 3
    },
    "sellPrice": 86,
    "xp": 16,
    "yieldQty": 1,
    "storage": "barn"
  },
  {
    "id": "cotton_shirt",
    "name": "Áo Sơ Mi Bông",
    "machineId": "sewing_machine",
    "unlockLevel": 7,
    "timeSec": 45,
    "ingredients": {
      "cotton_fabric": 2
    },
    "sellPrice": 210,
    "xp": 32,
    "yieldQty": 1,
    "storage": "barn"
  },
  {
    "id": "sun_hat",
    "name": "Nón Rơm Mùa Hè",
    "machineId": "hat_maker",
    "unlockLevel": 9,
    "timeSec": 45,
    "ingredients": {
      "wheat": 4,
      "wool": 1,
      "indigo": 1
    },
    "sellPrice": 175,
    "xp": 27,
    "yieldQty": 1,
    "storage": "barn"
  },
  {
    "id": "strawberry_candle",
    "name": "Nến Thơm Dâu",
    "machineId": "candle_maker",
    "unlockLevel": 11,
    "timeSec": 50,
    "ingredients": {
      "beeswax": 1,
      "strawberry": 2
    },
    "sellPrice": 230,
    "xp": 34,
    "yieldQty": 1,
    "storage": "barn"
  },
  {
    "id": "honey_jar",
    "name": "Hũ Mật Ong",
    "machineId": "honey_extractor",
    "unlockLevel": 7,
    "timeSec": 35,
    "ingredients": {
      "honeycomb": 2
    },
    "sellPrice": 135,
    "xp": 22,
    "yieldQty": 1,
    "storage": "barn"
  },
  {
    "id": "beeswax",
    "name": "Sáp Ong",
    "machineId": "honey_extractor",
    "unlockLevel": 8,
    "timeSec": 40,
    "ingredients": {
      "honeycomb": 3
    },
    "sellPrice": 185,
    "xp": 28,
    "yieldQty": 1,
    "storage": "barn"
  },
  {
    "id": "mint_oil",
    "name": "Tinh Dầu Bạc Hà",
    "machineId": "essential_oils_lab",
    "unlockLevel": 13,
    "timeSec": 50,
    "ingredients": {
      "mint": 4,
      "chamomile": 2
    },
    "sellPrice": 240,
    "xp": 36,
    "yieldQty": 1,
    "storage": "barn"
  },
  {
    "id": "lily_perfume",
    "name": "Nước Hoa Lily",
    "machineId": "perfumerie",
    "unlockLevel": 15,
    "timeSec": 60,
    "ingredients": {
      "lily": 3,
      "mint_oil": 1
    },
    "sellPrice": 355,
    "xp": 50,
    "yieldQty": 1,
    "storage": "barn"
  },
  {
    "id": "clay_pot",
    "name": "Bình Gốm Thủ Công",
    "machineId": "pottery_studio",
    "unlockLevel": 16,
    "timeSec": 55,
    "ingredients": {
      "clay": 4
    },
    "sellPrice": 255,
    "xp": 38,
    "yieldQty": 1,
    "storage": "barn"
  },
  {
    "id": "butter_fudge",
    "name": "Kẹo Fudge Bơ",
    "machineId": "fudge_shop",
    "unlockLevel": 14,
    "timeSec": 55,
    "ingredients": {
      "butter": 2,
      "white_sugar": 2,
      "cacao": 1
    },
    "sellPrice": 315,
    "xp": 45,
    "yieldQty": 1,
    "storage": "barn"
  },
  {
    "id": "gold_ring",
    "name": "Nhẫn Vàng",
    "machineId": "jeweler",
    "unlockLevel": 16,
    "timeSec": 65,
    "ingredients": {
      "gold_bar": 2
    },
    "sellPrice": 420,
    "xp": 58,
    "yieldQty": 1,
    "storage": "barn"
  },
  {
    "id": "rustic_bouquet",
    "name": "Bó Hoa Đồng Nội",
    "machineId": "flower_shop",
    "unlockLevel": 12,
    "timeSec": 45,
    "ingredients": {
      "wheat": 3,
      "indigo": 2,
      "peony": 1
    },
    "sellPrice": 245,
    "xp": 36,
    "yieldQty": 1,
    "storage": "barn"
  },
  {
    "id": "pickled_cucumber",
    "name": "Dưa Chuột Muối",
    "machineId": "preservation_station",
    "unlockLevel": 15,
    "timeSec": 50,
    "ingredients": {
      "cucumber": 4,
      "garlic": 2
    },
    "sellPrice": 250,
    "xp": 37,
    "yieldQty": 1,
    "storage": "barn"
  },
  {
    "id": "red_lure",
    "name": "Mồi Câu Đỏ",
    "machineId": "lure_workbench",
    "unlockLevel": 4,
    "timeSec": 25,
    "ingredients": {
      "wheat": 2,
      "carrot": 1
    },
    "sellPrice": 45,
    "xp": 10,
    "yieldQty": 1,
    "storage": "barn"
  },
  {
    "id": "fish_net",
    "name": "Lưới Đánh Cá",
    "machineId": "net_maker",
    "unlockLevel": 6,
    "timeSec": 40,
    "ingredients": {
      "cotton": 3,
      "wool": 1
    },
    "sellPrice": 125,
    "xp": 20,
    "yieldQty": 1,
    "storage": "barn"
  },
  {
    "id": "lobster_tail",
    "name": "Tôm Hùm Tươi",
    "machineId": "lobster_pool",
    "unlockLevel": 10,
    "timeSec": 60,
    "ingredients": {
      "fish_net": 1
    },
    "sellPrice": 260,
    "xp": 38,
    "yieldQty": 1,
    "storage": "barn"
  },
  {
    "id": "duck_pillow",
    "name": "Gối Lông Vịt",
    "machineId": "duck_salon",
    "unlockLevel": 12,
    "timeSec": 55,
    "ingredients": {
      "duck_feather": 2,
      "cotton_fabric": 1
    },
    "sellPrice": 270,
    "xp": 40,
    "yieldQty": 1,
    "storage": "barn"
  },
  {
    "id": "gold_ore",
    "name": "Quặng Vàng Thô",
    "machineId": "mine",
    "unlockLevel": 6,
    "timeSec": 35,
    "ingredients": {
      "bread": 1
    },
    "sellPrice": 75,
    "xp": 16,
    "yieldQty": 2,
    "storage": "barn"
  },
  {
    "id": "gold_bar",
    "name": "Thỏi Vàng Tinh Khiết",
    "machineId": "smelter",
    "unlockLevel": 7,
    "timeSec": 50,
    "ingredients": {
      "gold_ore": 3
    },
    "sellPrice": 215,
    "xp": 32,
    "yieldQty": 1,
    "storage": "barn"
  }
];
export const DECORATIONS = [
  {
    "id": "animal_statue",
    "name": "Tượng Động Vật",
    "group": "lifestyle",
    "unlockLevel": 1,
    "cost": 40
  },
  {
    "id": "bird_nest",
    "name": "Tổ Chim Nhỏ",
    "group": "lifestyle",
    "unlockLevel": 1,
    "cost": 65
  },
  {
    "id": "birdhouse",
    "name": "Nhà Chim Gỗ",
    "group": "lifestyle",
    "unlockLevel": 1,
    "cost": 90
  },
  {
    "id": "burlap_sack",
    "name": "Bao Tải Nông Sản",
    "group": "farm",
    "unlockLevel": 1,
    "cost": 115
  },
  {
    "id": "dead_tree",
    "name": "Cây Khô",
    "group": "nature",
    "unlockLevel": 1,
    "cost": 140
  },
  {
    "id": "decorative_bush",
    "name": "Bụi Cây Xanh",
    "group": "nature",
    "unlockLevel": 1,
    "cost": 165
  },
  {
    "id": "decorative_flag",
    "name": "Cờ Trang Trí",
    "group": "lifestyle",
    "unlockLevel": 1,
    "cost": 40
  },
  {
    "id": "decorative_lantern",
    "name": "Đèn Lồng Nông Trại",
    "group": "farm",
    "unlockLevel": 1,
    "cost": 65
  },
  {
    "id": "decorative_mushroom",
    "name": "Nấm Trang Trí",
    "group": "nature",
    "unlockLevel": 1,
    "cost": 90
  },
  {
    "id": "decorative_pet_house",
    "name": "Decorative Pet House",
    "group": "lifestyle",
    "unlockLevel": 1,
    "cost": 115
  },
  {
    "id": "decorative_rock",
    "name": "Đá Trang Trí",
    "group": "nature",
    "unlockLevel": 2,
    "cost": 140
  },
  {
    "id": "decorative_tree",
    "name": "Cây Xanh Trang Trí",
    "group": "nature",
    "unlockLevel": 2,
    "cost": 165
  },
  {
    "id": "decorative_windmill",
    "name": "Cối Xay Gió Trang Trí",
    "group": "lifestyle",
    "unlockLevel": 2,
    "cost": 40
  },
  {
    "id": "dirt_path",
    "name": "Đường Đất",
    "group": "landscape",
    "unlockLevel": 2,
    "cost": 65
  },
  {
    "id": "drinking_trough",
    "name": "Máng Uống Nước",
    "group": "farm",
    "unlockLevel": 2,
    "cost": 90
  },
  {
    "id": "fallen_log",
    "name": "Khúc Gỗ Đổ",
    "group": "nature",
    "unlockLevel": 2,
    "cost": 115
  },
  {
    "id": "farm_clock",
    "name": "Farm Clock",
    "group": "lifestyle",
    "unlockLevel": 2,
    "cost": 140
  },
  {
    "id": "farm_gate",
    "name": "Cổng Nông Trại",
    "group": "farm",
    "unlockLevel": 2,
    "cost": 165
  },
  {
    "id": "farm_sign",
    "name": "Biển Hiệu Nông Trại",
    "group": "farm",
    "unlockLevel": 2,
    "cost": 40
  },
  {
    "id": "farm_statue",
    "name": "Tượng Nông Dân",
    "group": "lifestyle",
    "unlockLevel": 2,
    "cost": 65
  },
  {
    "id": "farm_wagon",
    "name": "Xe Kéo Gỗ",
    "group": "farm",
    "unlockLevel": 3,
    "cost": 90
  },
  {
    "id": "feeding_trough",
    "name": "Máng Ăn Gia Súc",
    "group": "farm",
    "unlockLevel": 3,
    "cost": 115
  },
  {
    "id": "flower_bed",
    "name": "Bồn Hoa Rực Rỡ",
    "group": "nature",
    "unlockLevel": 3,
    "cost": 140
  },
  {
    "id": "flower_bush",
    "name": "Bụi Hoa",
    "group": "nature",
    "unlockLevel": 3,
    "cost": 165
  },
  {
    "id": "flower_pot",
    "name": "Chậu Hoa",
    "group": "nature",
    "unlockLevel": 3,
    "cost": 40
  },
  {
    "id": "fountain",
    "name": "Đài Phun Nước",
    "group": "landscape",
    "unlockLevel": 3,
    "cost": 65
  },
  {
    "id": "grass_patch",
    "name": "Thảm Cỏ Mượt",
    "group": "nature",
    "unlockLevel": 3,
    "cost": 90
  },
  {
    "id": "grass_tuft",
    "name": "Khóm Cỏ Nhỏ",
    "group": "nature",
    "unlockLevel": 3,
    "cost": 115
  },
  {
    "id": "hay_bale_roll",
    "name": "Cuộn Rơm Tròn",
    "group": "farm",
    "unlockLevel": 3,
    "cost": 140
  },
  {
    "id": "hay_crate",
    "name": "Thùng Rơm",
    "group": "farm",
    "unlockLevel": 3,
    "cost": 165
  },
  {
    "id": "haystack",
    "name": "Đống Rơm Vàng",
    "group": "farm",
    "unlockLevel": 4,
    "cost": 40
  },
  {
    "id": "iron_fence",
    "name": "Hàng Rào Sắt",
    "group": "farm",
    "unlockLevel": 4,
    "cost": 65
  },
  {
    "id": "lamp_post",
    "name": "Cột Đèn Cổ Điển",
    "group": "landscape",
    "unlockLevel": 4,
    "cost": 90
  },
  {
    "id": "large_boulder",
    "name": "Tảng Đá Lớn",
    "group": "nature",
    "unlockLevel": 4,
    "cost": 115
  },
  {
    "id": "mailbox",
    "name": "Hộp Thư Đỏ",
    "group": "lifestyle",
    "unlockLevel": 4,
    "cost": 140
  },
  {
    "id": "milk_can",
    "name": "Thùng Sữa Tươi",
    "group": "farm",
    "unlockLevel": 4,
    "cost": 165
  },
  {
    "id": "ornamental_hedge",
    "name": "Hàng Cây Cảnh",
    "group": "nature",
    "unlockLevel": 4,
    "cost": 40
  },
  {
    "id": "park_bench",
    "name": "Park Bench",
    "group": "lifestyle",
    "unlockLevel": 4,
    "cost": 65
  },
  {
    "id": "picnic_table",
    "name": "Bàn Picnic",
    "group": "lifestyle",
    "unlockLevel": 4,
    "cost": 90
  },
  {
    "id": "produce_crate",
    "name": "Thùng Nông Sản",
    "group": "farm",
    "unlockLevel": 4,
    "cost": 115
  },
  {
    "id": "signpost",
    "name": "Biển Chỉ Dẫn",
    "group": "lifestyle",
    "unlockLevel": 5,
    "cost": 140
  },
  {
    "id": "small_pond",
    "name": "Hồ Nước Nhỏ",
    "group": "landscape",
    "unlockLevel": 5,
    "cost": 165
  },
  {
    "id": "small_wood_bridge",
    "name": "Small Wood Bridge",
    "group": "landscape",
    "unlockLevel": 5,
    "cost": 40
  },
  {
    "id": "stone_bridge",
    "name": "Cầu Đá Nhỏ",
    "group": "landscape",
    "unlockLevel": 5,
    "cost": 65
  },
  {
    "id": "stone_path",
    "name": "Đường Lát Đá",
    "group": "landscape",
    "unlockLevel": 5,
    "cost": 90
  },
  {
    "id": "stream_bank",
    "name": "Bờ Suối Đá",
    "group": "landscape",
    "unlockLevel": 5,
    "cost": 115
  },
  {
    "id": "street_lamp",
    "name": "Đèn Đường",
    "group": "landscape",
    "unlockLevel": 5,
    "cost": 140
  },
  {
    "id": "sun_umbrella",
    "name": "Sun Umbrella",
    "group": "landscape",
    "unlockLevel": 5,
    "cost": 165
  },
  {
    "id": "swing_set",
    "name": "Swing Set",
    "group": "landscape",
    "unlockLevel": 5,
    "cost": 40
  },
  {
    "id": "tree_stump",
    "name": "Gốc Cây Cổ",
    "group": "nature",
    "unlockLevel": 5,
    "cost": 65
  },
  {
    "id": "water_tank",
    "name": "Bồn Nước",
    "group": "farm",
    "unlockLevel": 6,
    "cost": 90
  },
  {
    "id": "water_well",
    "name": "Giếng Nước Đá",
    "group": "farm",
    "unlockLevel": 6,
    "cost": 115
  },
  {
    "id": "wheelbarrow",
    "name": "Xe Cút Kít",
    "group": "farm",
    "unlockLevel": 6,
    "cost": 140
  },
  {
    "id": "wood_barrel",
    "name": "Thùng Gỗ Sồi",
    "group": "farm",
    "unlockLevel": 6,
    "cost": 165
  },
  {
    "id": "wood_chair",
    "name": "Wood Chair",
    "group": "landscape",
    "unlockLevel": 6,
    "cost": 40
  },
  {
    "id": "wood_fence",
    "name": "Hàng Rào Gỗ",
    "group": "farm",
    "unlockLevel": 6,
    "cost": 65
  },
  {
    "id": "wood_gate",
    "name": "Cổng Gỗ",
    "group": "farm",
    "unlockLevel": 6,
    "cost": 90
  },
  {
    "id": "wood_table",
    "name": "Bàn Gỗ Ngoài Trời",
    "group": "landscape",
    "unlockLevel": 6,
    "cost": 115
  },
  {
    "id": "wood_walkway",
    "name": "Wood Walkway",
    "group": "landscape",
    "unlockLevel": 6,
    "cost": 140
  },
  {
    "id": "wooden_pier",
    "name": "Wooden Pier",
    "group": "landscape",
    "unlockLevel": 6,
    "cost": 165
  }
];

export const UPGRADE_ITEMS = [
  { id: 'nail', name: 'Đinh Sắt', storage: 'barn', sellPrice: 35, usedFor: 'silo' },
  { id: 'screw', name: 'Ốc Vít', storage: 'barn', sellPrice: 35, usedFor: 'silo' },
  { id: 'wood_panel', name: 'Tấm Gỗ Silo', storage: 'barn', sellPrice: 40, usedFor: 'silo' },
  { id: 'bolt', name: 'Bu Lông', storage: 'barn', sellPrice: 40, usedFor: 'barn' },
  { id: 'plank', name: 'Ván Gỗ Kho', storage: 'barn', sellPrice: 45, usedFor: 'barn' },
  { id: 'duct_tape', name: 'Băng Keo Kỹ Thuật', storage: 'barn', sellPrice: 40, usedFor: 'barn' },
  { id: 'land_deed', name: 'Sổ Đỏ Mở Đất', storage: 'barn', sellPrice: 60, usedFor: 'land' },
  { id: 'mallet', name: 'Vồ Gỗ', storage: 'barn', sellPrice: 55, usedFor: 'land' },
  { id: 'saw', name: 'Cưa Cắt Cây', storage: 'barn', sellPrice: 30, usedFor: 'chop_tree' },
  { id: 'axe', name: 'Rìu Chặt Bụi', storage: 'barn', sellPrice: 25, usedFor: 'chop_bush' },
];

export const FISH_SPECIES = [
  { id: 'fish_carp', name: 'Cá Chép Vàng', minKg: 1.2, maxKg: 4.5, sellPrice: 48, xp: 14 },
  { id: 'fish_salmon', name: 'Cá Hồi Suối', minKg: 2.0, maxKg: 6.2, sellPrice: 68, xp: 18 },
  { id: 'fish_trout', name: 'Cá Hồi Vân', minKg: 1.5, maxKg: 5.0, sellPrice: 56, xp: 15 },
  { id: 'fish_catfish', name: 'Cá Trê Đồng', minKg: 2.5, maxKg: 7.8, sellPrice: 75, xp: 20 },
];

export const PETS_CATALOG = [
  { id: 'pet_dog', name: 'Chó Corgi Nông Trại', costCoins: 180, feedItem: 'bacon', xpReward: 25, desc: 'Chạy quanh nông trại, cho ăn thịt xông khói để nhận XP và quà.' },
  { id: 'pet_cat', name: 'Mèo Mướp Đáng Yêu', costCoins: 160, feedItem: 'milk', xpReward: 22, desc: 'Thích uống sữa tươi, thường tặng vật phẩm nâng cấp ngẫu nhiên.' },
];

export const LAND_ZONES = [
  { id: 'zone_east', name: 'Đồi Hoa Phía Đông', unlockLevel: 3, costCoins: 350, reqDeed: 1, reqMallet: 1, bonusPlots: 4 },
  { id: 'zone_south', name: 'Bãi Bồi Ven Sông', unlockLevel: 5, costCoins: 650, reqDeed: 2, reqMallet: 2, bonusPlots: 6 },
  { id: 'zone_west', name: 'Thảo Nguyên Phía Tây', unlockLevel: 8, costCoins: 1100, reqDeed: 3, reqMallet: 2, bonusPlots: 8 },
];

export const LOGIN_REWARDS = [
  { day: 1, label: '100 Xu', coins: 100, diamonds: 0, item: null },
  { day: 2, label: '2 Đinh Sắt + 2 Ván Gỗ', coins: 60, diamonds: 0, item: { nail: 2, plank: 2 } },
  { day: 3, label: '3 Kim Cương', coins: 80, diamonds: 3, item: null },
  { day: 4, label: '2 Cưa + 2 Rìu', coins: 120, diamonds: 0, item: { saw: 2, axe: 2 } },
  { day: 5, label: '250 Xu + 2 Sổ Đỏ', coins: 250, diamonds: 0, item: { land_deed: 2 } },
  { day: 6, label: '5 Kim Cương', coins: 150, diamonds: 5, item: null },
  { day: 7, label: '500 Xu + 8 Kim Cương', coins: 500, diamonds: 8, item: { bolt: 3, screw: 3 } },
];

export const WHEEL_PRIZES = [
  { id: 'w1', label: '80 Xu', coins: 80 },
  { id: 'w2', label: '2 Kim Cương', diamonds: 2 },
  { id: 'w3', label: '3 Lúa Mì + 3 Ngô', items: { wheat: 3, corn: 3 } },
  { id: 'w4', label: '150 Xu', coins: 150 },
  { id: 'w5', label: '1 Đinh + 1 Bu Lông', items: { nail: 1, bolt: 1 } },
  { id: 'w6', label: '1 Cưa + 1 Rìu', items: { saw: 1, axe: 1 } },
  { id: 'w7', label: '250 Xu', coins: 250 },
  { id: 'w8', label: '4 Kim Cương', diamonds: 4 },
];

export const ACHIEVEMENTS = [
  { id: 'ach_harvest_10', title: 'Nông Dân Chăm Chỉ', desc: 'Thu hoạch 10 lượt nông sản', stat: 'harvestCount', target: 10, rewardCoins: 120, rewardDiamonds: 2 },
  { id: 'ach_harvest_50', title: 'Vụ Mùa Bội Thu', desc: 'Thu hoạch 50 lượt nông sản', stat: 'harvestCount', target: 50, rewardCoins: 400, rewardDiamonds: 5 },
  { id: 'ach_animal_10', title: 'Người Chăn Nuôi Tận Tâm', desc: 'Thu hoạch 10 sản phẩm vật nuôi', stat: 'animalHarvestCount', target: 10, rewardCoins: 180, rewardDiamonds: 3 },
  { id: 'ach_craft_10', title: 'Nghệ Nhân Chế Biến', desc: 'Hoàn thành 10 sản phẩm từ máy móc', stat: 'craftCount', target: 10, rewardCoins: 220, rewardDiamonds: 3 },
  { id: 'ach_truck_5', title: 'Chuyến Xe Đúng Hẹn', desc: 'Giao thành công 5 đơn xe tải', stat: 'truckCount', target: 5, rewardCoins: 250, rewardDiamonds: 4 },
  { id: 'ach_boat_2', title: 'Thuyền Trưởng Bến Cảng', desc: 'Hoàn thành 2 chuyến tàu thủy', stat: 'boatCount', target: 2, rewardCoins: 350, rewardDiamonds: 5 },
  { id: 'ach_fish_5', title: 'Cần Thủ Hồ Xanh', desc: 'Câu được 5 con cá tại Khu Câu Cá', stat: 'fishCount', target: 5, rewardCoins: 160, rewardDiamonds: 2 },
];

// Unified item lookup dictionary (Silo vs Barn)
export const ALL_ITEMS = {};
CROPS.forEach(c => { ALL_ITEMS[c.id] = { id: c.id, name: c.name, storage: 'silo', sellPrice: c.sellPrice, kind: 'crop', unlockLevel: c.unlockLevel }; });
FRUIT_TREES.forEach(t => { ALL_ITEMS[t.productId] = { id: t.productId, name: t.productName, storage: 'silo', sellPrice: t.sellPrice, kind: 'fruit', unlockLevel: t.unlockLevel }; });
BUSHES.forEach(b => { ALL_ITEMS[b.productId] = { id: b.productId, name: b.productName, storage: 'silo', sellPrice: b.sellPrice, kind: 'berry', unlockLevel: b.unlockLevel }; });
ANIMALS.forEach(a => { ALL_ITEMS[a.productId] = { id: a.productId, name: a.productName, storage: 'barn', sellPrice: a.sellPrice, kind: 'animal_good', unlockLevel: a.unlockLevel }; });
RECIPES.forEach(r => { ALL_ITEMS[r.id] = { id: r.id, name: r.name, storage: 'barn', sellPrice: r.sellPrice, kind: 'product', unlockLevel: r.unlockLevel, machineId: r.machineId }; });
UPGRADE_ITEMS.forEach(u => { ALL_ITEMS[u.id] = { id: u.id, name: u.name, storage: 'barn', sellPrice: u.sellPrice, kind: 'upgrade', unlockLevel: 1 }; });
FISH_SPECIES.forEach(f => { ALL_ITEMS[f.id] = { id: f.id, name: f.name, storage: 'barn', sellPrice: f.sellPrice, kind: 'fish', unlockLevel: 3 }; });

export const CROP_BY_ID = Object.fromEntries(CROPS.map(x => [x.id, x]));
export const TREE_BY_ID = Object.fromEntries(FRUIT_TREES.map(x => [x.id, x]));
export const BUSH_BY_ID = Object.fromEntries(BUSHES.map(x => [x.id, x]));
export const ANIMAL_BY_ID = Object.fromEntries(ANIMALS.map(x => [x.id, x]));
export const MACHINE_BY_ID = Object.fromEntries(MACHINES.map(x => [x.id, x]));
export const RECIPE_BY_ID = Object.fromEntries(RECIPES.map(x => [x.id, x]));
export const DECOR_BY_ID = Object.fromEntries(DECORATIONS.map(x => [x.id, x]));
