// Trạng thái người chơi (chỉ là khung). Các tính năng sau này đọc/ghi ở đây và gọi game.emit().
export const state = { coins: 100, gems: 5, xp: 0, xpNext: 100, level: 1 };
export const events = new EventTarget();
export const emit = (name, detail) => events.dispatchEvent(new CustomEvent(name, { detail }));
