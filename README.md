# Farmers — khung game (Canvas 2D isometric, ES Modules, không cần build/npm)

## Chạy
```
cd farmers
python3 -m http.server 8000      # rồi mở http://localhost:8000
```
ES Modules cần HTTP, mở thẳng file:// sẽ không chạy.

## Đã có
- Lưới iso 2:1 (ô 128×64), bản đồ 28×28, địa hình: cỏ (4 biến thể), đường tự ghép theo láng giềng (road_0..15), sông + bờ, nước đổi frame.
- Camera: kéo để di chuyển, cuộn chuột / chụm 2 ngón để zoom, chạm/rê chuột chọn ô.
- Sắp xếp độ sâu (depth sort) cho công trình, cây, ô đất, vật nuôi, NPC, xe, thuyền.
- Chuồng gà/bò tách 2 lớp (sau/trước) để thú đứng giữa hàng rào.
- Ruộng demo: 5 loại cây × 5 giai đoạn (seeded → ripe).
- Thú: gà (idle/peck/goofy), bò (chew) dùng animation đã trích; cừu/heo/chó/mèo/vịt đi lang thang bằng sprite tĩnh.
- HUD khung: xu, kim cương, level/xp, 4 nút (cửa hàng, xây dựng, đơn hàng, cài đặt) — hiện chỉ phát sự kiện `ui:<tên>`.
- Phím **G** bật lưới, **F** bật điểm neo + footprint (dùng để calibrate).

## Cấu trúc
```
index.html, css/style.css
data/farm.js      bố cục trang trại (sửa ở đây để đặt/di chuyển vật)
js/config.js      kích thước ô, HEIGHT / SCALE / OFFSET / FACES để calibrate sprite
js/world.js       lưới, địa hình, chiếm ô (isFree/occupy), dựng entity từ data
js/entities.js    Prop (tĩnh), Animal (lang thang + animation), Mover (đi theo đường)
js/render.js      vẽ địa hình → chọn ô → entity theo depth
js/input.js, camera.js, iso.js, assets.js, state.js, main.js
assets/           3 pack đã gộp + manifest.json (thêm mục anim/* có anchor, contentH)
docs/             ghi chú gốc của pack 03
```

## Calibrate sprite
Bật **F**, nhìn điểm hồng (neo) và khung footprint. Chỉnh trong `js/config.js`:
`SCALE['buildings/barn'] = 1.1`, `OFFSET['buildings/silo'] = [0, -4]`, `FACES['animals/pig'] = 'left'`.

## Chỗ để gắn tính năng sau
- `state.js`: coins/xp/level + `emit()/events` (EventTarget). Nút HUD đã phát `ui:shop`, `ui:build`, `ui:orders`, `ui:settings`; chạm ô phát `tile:tap`.
- `world.isFree(i,j,fx,fy)` / `world.occupy()` sẵn cho chế độ xây/di chuyển.
- Ô đất và giai đoạn cây chỉ là `Prop` với key `crops/<cây>_<giai đoạn>`; đổi key theo thời gian là có sinh trưởng.

## Giới hạn hiện tại (theo ghi chú asset)
- Chưa có animation đi bộ thật cho người/cừu/heo/chó/mèo/vịt/xe: đang trượt sprite tĩnh và lật hướng.
- `chicken_walk`, `pig_walk`, `*_actions` là sheet nháp (trộn nhiều hành động), chưa dùng.
- 8 cây mở rộng (khoai tây, cà chua…) mới có hình chín, chưa dùng. Bụi cây (bush_*) bị lẹm viền nên chưa đặt.
- Máy mở rộng (tractor, plow…) chỉ có hình tĩnh, chưa đặt.
