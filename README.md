# Farmers — Foundation Version 1.0

Phiên bản nền tảng chuẩn hóa theo kiến trúc module độc lập, đồ họa **Stylized 3D Cartoon Isometric 2.5D (2:1, tile 128×64)** với 44 tài nguyên WebP nền trong suốt tự thiết kế (không emoji, không khối thô thay sprite) và vòng lặp gameplay cơ bản hoàn chỉnh (Cấp 1–15).

## Cấu trúc thư mục
- `assets/`: `terrain/`, `buildings/`, `crops/`, `animals/`, `characters/`, `vehicles/`, `decorations/`, `animations/`, `effects/`, `ui/`, `audio/`, `metadata/`
- `js/config/`: `progression.js` (Cấp 1–15), `content.js` (5 cây trồng, 4 vật nuôi, 4 nhà máy)
- `js/core/`: `engine.js`, `camera.js`, `world.js`, `assets.js`, `animation.js`, `renderer.js` (8 lớp), `input.js`
- `js/systems/`: `farming.js`, `animals.js`, `production.js`, `inventory.js`, `economy.js`, `orders.js`, `boat.js`, `shop.js`, `progression.js`, `save.js`, `auth.js`
- `js/ui.js`, `js/main.js`, `css/main.css`, `index.html`, `manifest.json`, `service-worker.js`

## Cập nhật lên GitHub Pages (`tienmanh64/farmer-tets`)
1. Giải nén `farmers-foundation-v1.zip`, mở thư mục `farmers-foundation-v1/`.
2. Mở thư mục `farmer-tets` trong GitHub Desktop (`Ctrl + Shift + F`), xóa tệp cũ (giữ nguyên thư mục `.git`), dán toàn bộ tệp mới vào.
3. Trong GitHub Desktop: tích chọn toàn bộ tệp thay đổi → gõ `Farmers Foundation 1.0` → **Commit to main** → **Push origin**.
4. Chờ 1–2 phút, mở `https://tienmanh64.github.io/farmer-tets/` và bấm `Ctrl + Shift + R`.
