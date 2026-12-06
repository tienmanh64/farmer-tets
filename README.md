# Farmers 3D — Web Game / PWA Nông Trại 3D (Three.js + 479 GLB Models)

Phiên bản hoàn chỉnh xây dựng mới hoàn toàn bằng **Three.js WebGL + `GLTFLoader`**, tích hợp trực tiếp toàn bộ **479 mô hình 3D `.glb`** từ 3 gói tài nguyên và đầy đủ hệ thống gameplay mô phỏng nông trại (Mục I–XII).

## 1. Cấu trúc dự án

```text
farm-game-3d/
├── index.html                   # Trang chính 3D WebGL + PWA + khóa xoay ngang di động
├── manifest.json                # Cấu hình PWA màn hình ngang
├── service-worker.js            # Cache tài nguyên lõi & cache 479 mô hình GLB theo nhu cầu
├── .nojekyll
├── css/
│   └── main.css                 # Giao diện sáng tạo riêng + tối ưu 16:9 di động
├── js/
│   ├── main.js                  # Khởi chạy game loop 60 FPS & đồng bộ trạng thái
│   ├── data/
│   │   ├── catalog.js           # 40 cây ruộng, 13 cây ăn quả, 4 cây bụi, 8 vật nuôi, 53 máy móc, 75 công thức, 60 trang trí
│   │   └── model-paths.js       # Ánh xạ 100% đường dẫn tương đối tới 479 file .glb
│   └── engine/
│       ├── game-state.js        # Logic gameplay hoàn chỉnh (trồng trọt, chăn nuôi, sản xuất, kho, đơn hàng, cấp độ, mở rộng...)
│       ├── scene3d.js           # Engine 3D Three.js + GLTFLoader + hoạt ảnh anim_* + xe tải 3D + tàu thủy 3D
│       ├── ui.js                # Toàn bộ HUD & hộp thoại tương tác thật
│       ├── storage.js           # Lưu tiến trình 2 lớp IndexedDB + LocalStorage có checksum
│       ├── audio.js             # Hiệu ứng âm thanh Web Audio API
│       ├── pwa-mobile.js        # Screen Orientation API + hướng dẫn xoay ngang + cập nhật PWA
│       └── cloud-adapter.js     # Kiến trúc mở rộng sẵn cho Google Login / SĐT+OTP / Supabase / Mobile App
├── assets/
│   ├── icons/                   # Icon PWA (192, 512, maskable, apple-touch-icon)
│   └── models/                  # Toàn bộ 479 file .glb + models-catalog.json
└── docs/                        # 3 tài liệu quy chuẩn đồ họa 3D
```

## 2. Cách cập nhật lên repository `tienmanh64/farmer-tets`

1. Giải nén `farmers-3d-github-pages.zip`, mở vào bên trong thư mục **`farm-game-3d`**.
2. Trong GitHub Desktop (repo `farmer-tets`), bấm **Show in Explorer** (`Ctrl + Shift + F`).
3. **Xóa toàn bộ tệp/thư mục cũ trong `farmer-tets`** (nhưng **GIỮ NGUYÊN thư mục `.git`**!).
4. Copy toàn bộ tệp và thư mục bên trong `farm-game-3d` dán vào `farmer-tets`.
5. Quay lại GitHub Desktop → tích chọn tất cả file thay đổi → gõ `Upgrade to Farmers 3D` → bấm **Commit to main** → bấm **Push origin**.
6. Chờ 1–2 phút rồi mở **`https://tienmanh64.github.io/farmer-tets/`** và bấm **`Ctrl + Shift + R`**.
