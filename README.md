# Farmers — Web Game / PWA Nông Trại (Triển khai GitHub Pages)

Dự án **Farmers** đã được chuyển đổi sang chuẩn **Web Game / Progressive Web App (PWA)**, chạy trực tiếp trên trình duyệt máy tính, điện thoại và máy tính bảng, triển khai miễn phí trên **GitHub Pages** mà không cần máy chủ backend ở giai đoạn đầu.

---

## 1. Cấu trúc thư mục dự án

```text
farm-game/
├── index.html                 # Trang khởi chạy chính (đã tích hợp PWA & Landscape Overlay)
├── manifest.json              # Cấu hình PWA (tên ứng dụng, icon, màn hình ngang mặc định)
├── service-worker.js          # Cache tài nguyên tĩnh + cơ chế cập nhật phiên bản mới
├── .nojekyll                  # Tắt Jekyll để GitHub Pages phục vụ toàn bộ tài nguyên chuẩn xác
├── css/
│   ├── game.css               # Toàn bộ giao diện & bố cục gốc của game Farmers
│   └── web-pwa.css            # Khóa màn hình ngang di động, safe-area 16:9, chống zoom/cuộn
├── js/
│   ├── storage.js             # Lưu tiến trình 2 lớp (IndexedDB + LocalStorage) có kiểm tra toàn vẹn
│   ├── cloud-adapter.js       # Kiến trúc mở rộng sẵn cho Google Login, SĐT+OTP, Supabase, Mobile App
│   ├── pwa-mobile.js          # Screen Orientation API, hướng dẫn xoay ngang, cảm ứng & cập nhật SW
│   └── game.js                # Toàn bộ logic gameplay gốc (cây trồng, vật nuôi, máy móc, đơn hàng...)
├── assets/
│   ├── icons/                 # Icon ứng dụng PWA (192×192, 512×512, maskable, Apple Touch Icon)
│   ├── images/
│   │   ├── ui/                # 15 ảnh giao diện 3D (logo, nhân vật hướng dẫn, nút HUD)
│   │   └── sprites/           # 136 sprite cây trồng, vật nuôi, công trình, cảnh quan
│   ├── animations/            # 4 sprite sheet hoạt ảnh nhân vật & động vật
│   ├── models/                # 479 mô hình 3D (.glb) chuẩn glTF 2.0 + models-catalog.json
│   └── audio/                 # Ghi chú Web Audio API tích hợp sẵn & thư mục cho âm thanh mở rộng
├── docs/                      # 3 tài liệu quy chuẩn đồ họa 3D (Cây/Vật nuôi, Máy móc, Trang trí)
└── README.md                  # Tài liệu hướng dẫn triển khai này
```

---

## 2. Hướng dẫn tạo Repository và tải mã nguồn lên GitHub

### Cách 1: Tải trực tiếp qua trình duyệt web (Đơn giản nhất, không cần cài Git)
1. Truy cập [https://github.com](https://github.com) và đăng nhập tài khoản GitHub của bạn.
2. Bấm dấu **`+`** ở góc trên bên phải → chọn **New repository**.
3. Nhập **Repository name**, ví dụ: `farm-game` (hoặc `farmers-game`).
4. Chọn chế độ **Public** (bắt buộc để dùng GitHub Pages miễn phí).
5. Bấm **Create repository**.
6. Giải nén file `farm-game-github-pages.zip` trên máy tính, mở thư mục `farm-game/` bên trong.
7. Tại trang repository vừa tạo trên GitHub, bấm **uploading an existing file**.
8. Kéo thả toàn bộ các tệp và thư mục bên trong `farm-game/` (`index.html`, `manifest.json`, `service-worker.js`, `.nojekyll`, `css/`, `js/`, `assets/`, `docs/`, `README.md`) vào khung tải lên.
9. Bấm **Commit changes**.

> **Lưu ý khi tải lên web**: Nếu số lượng tệp trong `assets/models/` nhiều (479 file `.glb`), giao diện web GitHub giới hạn 100 tệp/lần kéo thả. Bạn nên dùng **Cách 2 (Git CLI)** hoặc **GitHub Desktop** để đẩy toàn bộ dự án lên chỉ trong 1 lệnh duy nhất.

### Cách 2: Tải lên bằng Git CLI (Khuyên dùng — nhanh và đầy đủ 100% tệp)
```bash
# 1. Giải nén file ZIP và mở Terminal trong thư mục farm-game
cd farm-game

# 2. Khởi tạo Git và commit toàn bộ mã nguồn
git init
git add .
git commit -m "Deploy Farmers Web Game PWA"

# 3. Kết nối tới repository GitHub bạn vừa tạo (thay TEN_TAI_KHOAN và TEN_REPO)
git branch -M main
git remote add origin https://github.com/TEN_TAI_KHOAN/TEN_REPO.git

# 4. Đẩy mã nguồn lên GitHub
git push -u origin main
```

---

## 3. Hướng dẫn bật GitHub Pages và lấy đường dẫn website

1. Vào repository của bạn trên GitHub → chọn tab **Settings** (Cài đặt).
2. Ở menu bên trái, chọn **Pages**.
3. Trong mục **Build and deployment**:
   - **Source**: chọn **Deploy from a branch**.
   - **Branch**: chọn nhánh **`main`** và thư mục **`/ (root)`**.
   - Bấm **Save**.
4. Chờ khoảng 1–2 phút, tải lại trang **Settings → Pages**. Bạn sẽ thấy đường dẫn website trực tuyến dạng:
   ```text
   https://TEN_TAI_KHOAN.github.io/TEN_REPO/
   ```
5. Bấm vào đường dẫn đó để mở game trực tiếp trên máy tính hoặc chia sẻ cho bạn bè chơi thử.

> Mọi đường dẫn trong mã nguồn đều dùng đường dẫn tương đối (`./...`), nên game hoạt động chính xác trong bất kỳ tên repository nào mà không bị lỗi 404.

---

## 4. Hướng dẫn mở game trên điện thoại & thêm vào màn hình chính (PWA)

### Trên Android (Chrome / Edge)
1. Mở đường dẫn GitHub Pages bằng trình duyệt **Chrome** hoặc **Edge**.
2. Khi mở ở chế độ dọc, màn hình hướng dẫn xoay ngang sẽ hiện ra → xoay ngang điện thoại hoặc bấm **Bật toàn màn hình ngang**.
3. Bấm biểu tượng **3 chấm dọc (`⋮`)** ở góc trên phải trình duyệt.
4. Chọn **Thêm vào màn hình chính** (*Add to Home screen*) hoặc **Cài đặt ứng dụng** (*Install app*).
5. Xác nhận **Cài đặt** → biểu tượng **Farmers** sẽ xuất hiện trên màn hình chính và mở ở chế độ toàn màn hình ngang giống ứng dụng cài đặt.

### Trên iPhone / iPad (Safari)
1. Mở đường dẫn GitHub Pages bằng trình duyệt **Safari**.
2. Bấm nút **Chia sẻ** (biểu tượng ô vuông có mũi tên hướng lên ở thanh dưới).
3. Cuộn xuống chọn **Thêm vào Màn hình chính** (*Add to Home Screen*).
4. Bấm **Thêm** (*Add*).
5. Mở biểu tượng **Farmers** ngoài màn hình chính và xoay ngang điện thoại (đảm bảo đã tắt khóa xoay dọc trong Trung tâm điều khiển iOS).

---

## 5. Lưu tiến trình & Cập nhật phiên bản

- **Lưu 2 lớp tự động**: Mọi thao tác trồng trọt, tưới nước, thu hoạch, chăm sóc vật nuôi, mua bán, nâng cấp và mở khóa đều tự động lưu vào `LocalStorage` (bản chính + bản sao lưu `_backup` + checksum kiểm tra toàn vẹn) đồng thời sao lưu bất đồng bộ sang `IndexedDB` (`FarmersGameDB`).
- **Bảo toàn dữ liệu cũ**: Giữ nguyên khóa lưu cũ `nong_trai_ban_be_v8_masterplan` và gắn phiên bản cấu trúc (`saveVersion`, `schemaVersion`), không tự xóa dữ liệu cũ khi nâng cấp game.
- **Cập nhật phiên bản PWA**: Khi bạn cập nhật mã nguồn mới trên GitHub Pages, chỉ cần tăng chuỗi `CACHE_VERSION` trong `service-worker.js` (ví dụ `farmers-pwa-v2.0.2`). Trình duyệt của người chơi sẽ tự tải bản mới và hiển thị thanh **"Đã có phiên bản Farmers mới! [Cập nhật ngay]"**.
- **Lưu ý về chế độ ngoại tuyến (Offline)**: Các tài nguyên tĩnh và gameplay chơi đơn đã lưu trong cache có thể tải lại và chơi khi mất mạng; các tính năng trực tuyến mở rộng sau này (đăng nhập Google, OTP SMS, đồng bộ đám mây Supabase) sẽ cần kết nối Internet và máy chủ.

---

## 6. Kiến trúc mở rộng trong tương lai (`js/cloud-adapter.js`)

Tệp `js/cloud-adapter.js` đã chuẩn bị sẵn các giao diện chuẩn (không gắn cứng API key/mật khẩu trong mã nguồn công khai) để nâng cấp sau này mà không phải viết lại gameplay:
- Đăng nhập **Google OAuth** qua Supabase Auth.
- Đăng nhập **Số điện thoại + OTP SMS** và **Tạo mật khẩu sau khi xác minh OTP**.
- Đồng bộ dữ liệu người chơi đa thiết bị qua bảng `public.farm_saves` trên **Supabase**.
- Tự nhận diện môi trường **Web / PWA / Capacitor / Cordova** để đóng gói ứng dụng Android/iOS trong tương lai.
