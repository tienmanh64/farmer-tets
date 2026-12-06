/**
 * Farmers — Levels 1..15 Progression Configuration (Section 13)
 * Ensures smooth, soft-lock-free progression with clear unlocks and rewards.
 */
export const MAX_LEVEL = 15;

export const LEVELS = [
  { level: 1,  xpReq: 0,    coinReward: 0,   diamondReward: 0, maxPlots: 9,  unlocks: ['Lúa mì', 'Ngô', 'Gà', 'Máy thức ăn', 'Đơn xe tải', 'Quầy ven đường'] },
  { level: 2,  xpReq: 30,   coinReward: 80,  diamondReward: 2, maxPlots: 12, unlocks: ['Cà rốt', 'Lò bánh', 'Bánh mì'] },
  { level: 3,  xpReq: 80,   coinReward: 120, diamondReward: 2, maxPlots: 15, unlocks: ['Đậu nành', 'Tổ ong & Mật ong'] },
  { level: 4,  xpReq: 150,  coinReward: 160, diamondReward: 3, maxPlots: 18, unlocks: ['Bò', 'Nhà máy sữa', 'Kem tươi', 'Bánh ngô', 'Bến thuyền giao hàng'] },
  { level: 5,  xpReq: 250,  coinReward: 200, diamondReward: 3, maxPlots: 21, unlocks: ['Mía', 'Nhà máy đường', 'Đường nâu', 'Mở rộng đất'] },
  { level: 6,  xpReq: 380,  coinReward: 240, diamondReward: 4, maxPlots: 24, unlocks: ['Bơ', 'Bánh cà rốt', 'Sáp ong', 'Máy xay ngũ cốc'] },
  { level: 7,  xpReq: 540,  coinReward: 300, diamondReward: 4, maxPlots: 27, unlocks: ['Lợn', 'Thức ăn Lợn', 'Thịt xông khói', 'Ao cá rô phi', 'Thức ăn thủy sản'] },
  { level: 8,  xpReq: 730,  coinReward: 360, diamondReward: 5, maxPlots: 30, unlocks: ['Đường trắng', '+2 ô quầy ven đường', 'Ao cá da trơn', 'Máy chế biến mật'] },
  { level: 9,  xpReq: 950,  coinReward: 420, diamondReward: 5, maxPlots: 33, unlocks: ['Phô mai', 'Bánh mật ong', 'Ao tôm'] },
  { level: 10, xpReq: 1200, coinReward: 500, diamondReward: 6, maxPlots: 36, unlocks: ['Cừu', 'Thức ăn Cừu', 'Len Cừu', 'Ao cua'] },
  { level: 11, xpReq: 1500, coinReward: 560, diamondReward: 6, maxPlots: 39, unlocks: ['Xi-rô mía'] },
  { level: 12, xpReq: 1850, coinReward: 640, diamondReward: 7, maxPlots: 42, unlocks: ['Nâng cấp tốc độ thuyền +10%'] },
  { level: 13, xpReq: 2250, coinReward: 720, diamondReward: 8, maxPlots: 45, unlocks: ['+1 tổ ong bổ sung'] },
  { level: 14, xpReq: 2700, coinReward: 820, diamondReward: 9, maxPlots: 48, unlocks: ['Thưởng đơn xe tải +10%'] },
  { level: 15, xpReq: 3200, coinReward: 1000, diamondReward: 12, maxPlots: 52, unlocks: ['Danh hiệu Nông Trại Mẫu Mực'] }
];

export function getLevelInfo(level) {
  return LEVELS[Math.max(0, Math.min(LEVELS.length - 1, level - 1))];
}
