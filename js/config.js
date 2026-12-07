// Cấu hình chung. Chỉnh scale / offset sprite ở đây khi calibrate (bật debug bằng phím F).
export const TW = 128;            // bề rộng 1 ô iso (px thế giới)
export const TH = 64;             // bề cao 1 ô iso (tỉ lệ 2:1, giống Hay Day)
export const ASSET_BASE = 'assets/';

// Chiều cao mục tiêu (px thế giới) cho sprite không có footprint/đất. Theo key, rồi theo nhóm.
export const HEIGHT = {
  'animals/chicken': 38, 'animals/cow': 62, 'animals/pig': 44, 'animals/sheep': 46,
  'animals/dog': 38, 'animals/cat': 36, 'animals/duck': 40,
  'decor/tree_pine': 130, 'decor/rocks': 40,
  'machines/tractor': 84, 'machines/plow': 58, 'machines/water_pump': 58, 'machines/forklift': 76,
  _group: { animals: 44, characters: 82, decor: 104, items: 40, ui: 40, machines: 70 },
};
// Trần chiều cao cây trồng (px) để cây cao (lúa mì, ngô) không đè lên 2 hàng phía sau.
export const CROP_MAX_H = 112;
// Ghi đè scale tuyệt đối theo key, ví dụ { 'buildings/barn': 1.1 }
export const SCALE = {};
// Dịch sprite theo px thế giới [dx, dy], ví dụ { 'buildings/silo': [0, -4] }
export const OFFSET = {};
// Mặt hướng gốc của sprite tĩnh. Toàn bộ thú, xe, thuyền trong asset đều quay mặt sang TRÁI.
// (Bản cũ mặc định 'right' nên thú đi lùi.)  Người nhìn thẳng nên hướng không quan trọng.
export const FACES = {};
export const faceOf = (key) => FACES[key] || 'left';

// Bóng đổ mềm dưới chân (Hay Day có bóng cho cây, thú, người, công trình): [rx, ry, alpha] theo px thế giới
export const SHADOW = {
  tree: [26, 9, 0.2], rocks: [20, 7, 0.18], animal: [0.42, 0.15, 0.2], person: [15, 5.5, 0.2], vehicle: [0.3, 0.1, 0.2],
};

export const heightFor = (key) =>
  HEIGHT[key] ?? HEIGHT._group[key.split('/')[0]] ?? 60;
