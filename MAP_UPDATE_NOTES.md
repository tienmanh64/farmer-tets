# Farmers – bản sửa lỗi + map kiểu Hay Day (v6)

## Lỗi đã sửa
- Thú đi lùi (mặc định hướng sprite sai; mọi asset thú/xe/thuyền quay mặt TRÁI).
- Chuồng bò, ruộng đè lên đường; ruộng 5x5 trộn cây, cây quá to, thiếu nền đất → khối ruộng từng loại cây + ô đất cày + trần chiều cao.
- Rìa map: nền xanh phẳng → đảo giữa biển, bờ cát/sóng (shore_1..15 sinh bằng tools/gen_terrain.py).
- Camera giới hạn theo hình thoi lưới, zoom 0.45–1.8.
- Mảnh rác ở sprite cây; lỗi tải manifest; pointercancel; cache-bust đồng bộ ?v=5.

## Thêm
- Bóng đổ mềm, nhún khi chạm công trình, thuyền lắc theo sóng, rừng viền thưa dần.
- Bò: 6 animation (đi/ăn/vắt sữa/nghỉ/vui/ngạc nhiên) tách từ ảnh người dùng (tools/slice_cow.py).
- Máy kéo, máy cày, máy bơm, khu vườn 8 cây mở rộng.
- `node tests/check-layout.mjs`: kiểm tra bố cục + manifest không cần trình duyệt.

## Chạy
cd farmers && python3 -m http.server 8000
