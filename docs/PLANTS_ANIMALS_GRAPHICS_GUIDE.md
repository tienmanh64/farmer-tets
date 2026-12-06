# PLANTS & ANIMALS 3D GRAPHICS GUIDE
**Dự án:** Game Nông Trại 3D — *Original Stylized 3D Cartoon Farm Simulation*  
**Phiên bản tài liệu:** 1.0 (Bàn giao đầy đủ Prompt 1)  
**Trạng thái tổng thể:** **HOÀN THÀNH 100% (366/366 mô hình 3D `.glb` độc lập đã kiểm định chuẩn Khronos glTF 2.0)**

---

## 1. ĐỊNH HƯỚNG THẨM MỸ & NGÔN NGỮ TẠO HÌNH

### 1.1. Tỷ lệ tham chiếu & bản sắc độc lập
- **Phong cách cốt lõi:** *Original Stylized 3D Cartoon Farm Simulation*.
- **Cân bằng thẩm mỹ (50/50):**
  - **50% tinh thần tham khảo (mức 1,5/3 so với Hay Day):** Giữ sự thân thiện, hình khối mềm mại bo tròn, bố cục dễ đọc ở góc nhìn isometric và bầu không khí nông trại tươi vui.
  - **50% sáng tạo độc lập ("Storybook Meadow"):** Hệ tỷ lệ cơ thể hoàn toàn mới cho từng loài vật nuôi (không dùng chung khung thân/đầu), cấu trúc khuôn mặt giàu biểu cảm với lông mày 3D rời, má hồng nổi khối và bảng màu pastel-đất ấm áp thay vì bảng màu bão hòa gắt hoặc bề mặt bóng nhựa.
- **Cam kết nguyên bản:** 100% mô hình 3D nguyên khối có chiều sâu, thể tích và pháp tuyến hướng ra ngoài; không dùng PNG 2D, sticker phẳng, icon 2D hay CSS shape thay thế.

### 1.2. Bảng màu chủ đạo (*Storybook Meadow Palette*)

| Nhóm vật liệu | Mã Hex mẫu | Roughness (PBR) | Metallic | Đặc tính bề mặt |
| :--- | :--- | :---: | :---: | :--- |
| Đất ruộng & vỏ cây ấm | `#6E4B34`, `#8A5E40`, `#A17954` | `0.86 – 0.92` | `0.0` | Nhám lì tự nhiên, không phản xạ gắt |
| Tán lá & thân cây | `#8CCB5E`, `#5BA84E`, `#3E7D3B`, `#4D8E78` | `0.78 – 0.84` | `0.0` | Lá mềm tự nhiên, tách lớp sáng-tối rõ |
| Quả chín & hoa nổi bật | `#F07D22`, `#E53D2E`, `#F7C93B`, `#6B3885` | `0.65 – 0.78` | `0.0` | Độ mịn bán-lì giúp quả nổi bật trên tán |
| Lông/da vật nuôi | `#FFF4DF`, `#FBF3E4`, `#F8C1B4`, `#FAF6EE`, `#C96A3A` | `0.80 – 0.92` | `0.0` | Ấm áp, mềm mại như len/bông/lông tơ |
| Mắt & chi tiết điểm nhấn | `#FFFDF7` (lòng trắng), `#231B18` (đồng tử), `#F4978E` (má) | `0.25 – 0.45` | `0.0` | Bắt sáng nhẹ tạo độ linh hoạt cho đôi mắt |
| Chuông đồng & cánh ong | `#E5B44B` (chuông), `#E6F4FA` (cánh bán trong suốt `alpha=0.78`) | `0.28 – 0.42` | `0.0 – 0.25` | Điểm nhấn chất liệu có kiểm soát |

---

## 2. QUY CHUẨN KỸ THUẬT 3D & TỶ LỆ ĐỒNG NHẤT

- **Định dạng bàn giao:** Khronos **glTF 2.0 Binary (`.glb`)**, nhúng đầy đủ buffer hình học (`POSITION`, `NORMAL`, `INDICES`) và vật liệu PBR `pbrMetallicRoughness` (không phụ thuộc texture rời, nạp trực tiếp vào Three.js, Unity, Godot, Babylon.js).
- **Hệ trục tọa độ:** Chuẩn glTF (`+Y` hướng lên, `+Z` mặt trước hướng về phía camera isometric, `+X` sang phải).
- **Điểm neo (Pivot):** Toàn bộ 366 mô hình đã được căn đáy tự động tại **`y = 0.0`** và tâm ngang tại **`(x=0, z=0)`**, đặt khít ngay lập tức lên ô đất/sân chuồng mà không bị lơ lửng hay lún đất.
- **Góc nhìn chuẩn:** Camera Isometric góc nâng `25° – 35°`, góc xoay phương vị `-45°` đến `-60°`.
- **Pháp tuyến & mặt tam giác:** 100% mặt lưới đã qua kiểm định hướng pháp tuyến ra ngoài (`outward winding`), hỗ trợ backface culling chuẩn (`doubleSided: false`).

### Quy chuẩn tỷ lệ chiều cao theo nhóm (đơn vị mét ảo / 1 ô đất = `1.0 × 1.0 m`)

| Nhóm tài nguyên | Đường kính đáy / Bệ đất | Chiều cao giai đoạn trưởng thành / thu hoạch | Ghi chú bố cục |
| :--- | :---: | :---: | :--- |
| Cây trồng trên ruộng (40 loài) | `0.76 – 0.84 m` | `0.40 – 1.08 m` | Nằm gọn trong ô ruộng `1 × 1 m`, không đè bóng ô bên cạnh |
| Cây bụi (4 loài) | `0.90 m` | `0.75 – 0.95 m` | Thấp gọn, tán xòe tròn, quả nổi sát mép ngoài tán |
| Cây ăn quả (13 loài) | `1.10 – 1.16 m` | `1.65 – 2.35 m` | Chiều cao tạo tầng tán rõ rệt, thân thoáng để thấy góc nhìn isometric |
| Vật nuôi (8 loài) | `0.45 – 1.00 m` | `0.55 – 1.05 m` | Tỷ lệ tương quan thực tế pha hoạt hình (Bò > Dê/Lợn/Cừu > Gà/Vịt > Sóc/Ong) |

---

## 3. CẤU TRÚC THƯ MỤC & QUY TẮC ĐẶT TÊN

Tất cả 366 mô hình được lưu tách biệt theo từng nhóm, từng loài và từng giai đoạn phát triển trong gói `farm_3d_assets_glb.zip`:

```text
assets/
├── crops/                         # 40 loài x 6 giai đoạn = 240 tệp .glb
│   ├── wheat/
│   │   ├── wheat_stage1_seed.glb
│   │   ├── wheat_stage2_sprout.glb
│   │   ├── wheat_stage3_seedling.glb
│   │   ├── wheat_stage4_growing.glb
│   │   ├── wheat_stage5_mature.glb
│   │   └── wheat_stage6_harvest.glb
│   └── ... (39 loài cây trồng trên ruộng còn lại)
├── fruit_trees/                   # 13 loài x 6 giai đoạn = 78 tệp .glb
│   ├── apple_tree/
│   │   └── apple_tree_stage[1..6]_*.glb
│   └── ... (12 loài cây ăn quả còn lại)
├── bushes/                        # 4 loài x 6 giai đoạn = 24 tệp .glb
│   ├── raspberry_bush/
│   │   └── raspberry_bush_stage[1..6]_*.glb
│   └── ... (3 loài cây bụi còn lại)
├── animals/                       # 8 loài x 3 giai đoạn = 24 tệp .glb
│   ├── chicken/
│   │   ├── chicken_stage1_baby.glb
│   │   ├── chicken_stage2_juvenile.glb
│   │   └── chicken_stage3_adult.glb
│   └── ... (7 loài vật nuôi còn lại)
└── PLANTS_ANIMALS_GRAPHICS_GUIDE.md
```

**Hậu tố giai đoạn chuẩn:**
- Thực vật (6 giai đoạn — thay đổi hình thái thật, **không** phóng to/thu nhỏ đồng dạng):
  1. `stage1_seed` — Hạt giống / củ giống / bào tử / hố đất sét
  2. `stage2_sprout` — Mầm non (lá mầm đơn/đôi đặc trưng theo nhóm thực vật)
  3. `stage3_seedling` — Cây con (tán lá non / thân gỗ nhỏ / chồi đứng)
  4. `stage4_growing` — Cây đang phát triển (phân cành, leo giàn, bò dây, hình thành tán)
  5. `stage5_mature` — Cây trưởng thành (nở hoa, trổ cờ, kết nụ hoặc quả non)
  6. `stage6_harvest` — Cây có quả / sẵn sàng thu hoạch (quả chín nổi khối, bông nở, củ trồi mặt đất)
- Vật nuôi (3 giai đoạn — thay đổi tỷ lệ đầu/thân/chân và chi tiết sừng/mào/đuôi/cánh):
  1. `stage1_baby` — Con non (đầu to tròn, thân ngắn mũm mĩm, chưa mọc sừng/mào đầy đủ)
  2. `stage2_juvenile` — Con đang lớn (tỷ lệ lênh khênh đáng yêu, bắt đầu nhú sừng/mào/đuôi)
  3. `stage3_adult` — Con trưởng thành (hình thể hoàn chỉnh mang cá tính riêng của loài)

---

## 4. THIẾT KẾ CHI TIẾT HỆ THỐNG VẬT NUÔI (ƯU TIÊN CAO NHẤT — 8 LOÀI × 3 GIAI ĐOẠN = 24 GLB)

### 4.1. Đặc điểm tạo hình & cá tính riêng từng loài

| STT | Loài vật nuôi | Mã thư mục | Cá tính & tỷ lệ hình thể độc lập | Chi tiết tạo hình khác biệt Hay Day | 3 Giai đoạn phát triển | Trạng thái |
| :-: | :--- | :--- | :--- | :--- | :--- | :---: |
| 1 | **Gà** | `chicken` | Thân hình giọt nước nặng đáy, chân ngắn lạch bạch, mắt hơi lé ngơ ngác | Mào san hô 3 thùy lớn nghiêng lệch sang phải, má hồng tròn, lông đuôi quạt xòe 2 tông quế-kem | `baby` (cục bông vàng tròn, chỏm lông đỉnh) → `juvenile` (thân cao hơn, mào 2 thùy) → `adult` (gà mái béo tròn, mào 3 thùy + yếm) | Hoàn thành |
| 2 | **Bò** | `cow` | Thân hình quả lê mũm mĩm đáy rộng, nét mặt mơ màng hiền hậu | Bộ lông sữa-cacao (không dùng đen-trắng gắt), mõm kẹo dẻo rộng ngang trán, mí mắt lơ mơ + lưỡi hồng thè lệch bên, chuông đồng | `baby` (bê đầu to, mắt tròn ngơ, nhú sừng) → `juvenile` (chân cao, lưỡi lấp ló) → `adult` (bụng lê đầy, sừng cong, bầu sữa, chuông đồng) | Hoàn thành |
| 3 | **Lợn** | `pig` | Thân bánh bao nằm ngang siêu tròn, chân móng siêu ngắn lạch bạch | Da hồng đào pastel ấm (không neon), mũi nút hếch lớn, đôi tai tam giác gập phủ xuống trán, đuôi lò xo xoắn 2 vòng | `baby` (bánh bao hồng nhỏ, đuôi 1 vòng) → `juvenile` (thân dài hơn, lông mày nhướng tinh nghịch) → `adult` (má phính đôi, đuôi xoắn 2 vòng) | Hoàn thành |
| 4 | **Cừu** | `sheep` | Khối lông mây bồng bềnh đa múi khổng lồ trên 4 chân nhỏ xíu | Mặt nâu espresso nhỏ lấp ló dưới chỏm tóc mái lông xù (pompadour), nụ cười méo ngây ngô, mắt tròn giật mình | `baby` (cừu non 6 múi lông, tóc mái nhỏ) → `juvenile` (9 múi lông, chân cao hơn) → `adult` (12 múi mây khổng lồ, mái xù lớn) | Hoàn thành |
| 5 | **Dê** | `goat` | Dáng cao gầy tinh ranh (tương phản hẳn với lợn & cừu), cổ vươn xiên | Mõm hình nêm dài, chòm râu cằm dê đặc trưng, cặp sừng uốn ngược bất đối xứng nhẹ, lông mày nhướng lém lỉnh, mảng lông yên ngựa | `baby` (dê con tai vểnh, nụ sừng nhỏ) → `juvenile` (dáng cao nghêu, râu ngắn) → `adult` (sừng cong dài, râu dê đầy, yên nâu) | Hoàn thành |
| 6 | **Ong mật** | `honeybee` | Thân ong bầu dục mập mạp, đầu tròn to hớn hở, cánh bán trong suốt | Cổ lông kem xù (trưởng thành), răng thỏ nhỏ đáng yêu, râu gập có cục tròn, 2 giỏ phấn hoa vàng tròn gắn chân sau | `baby` (ong non 1 sọc, cánh nhỏ) → `juvenile` (2 sọc, cánh vừa) → `adult` (3 sọc, cổ lông kem, 2 cánh đôi + giỏ phấn hoa) | Hoàn thành |
| 7 | **Vịt** | `duck` | Thân dáng thuyền nặng mông, cổ chữ S thanh mảnh, chân màng xòe rộng | Mỏ thìa cam dẹt lớn vui vẻ, chỏm lông dựng 2 nhánh trên đỉnh đầu, vòng cổ xanh ngọc bích-xô thơm (trưởng thành) | `baby` (vịt con vàng chanh tròn, cổ ngắn) → `juvenile` (cổ chữ S vươn dài, lông chuyển kem) → `adult` (thân trắng kem, cổ xanh rêu, chân màng rộng) | Hoàn thành |
| 8 | **Sóc** | `squirrel` | Dáng ngồi đứng bật nhảy, đuôi chổi chữ S xù khổng lồ cao hơn cả đầu | Hai má phồng căng nhét đầy hạt, răng thỏ tinh nghịch, tai nhọn có chỏm lông, con trưởng thành ôm quả sồi 3D trước ngực | `baby` (sóc con đầu to, đuôi nhỏ) → `juvenile` (đuôi xù cao hơn, má bắt đầu phồng) → `adult` (đuôi khổng lồ, má siêu phồng, ôm quả sồi 3D) | Hoàn thành |

### 4.2. Phân cấp Node phục vụ diễn hoạt & 6 biểu cảm trong Game Engine
Mỗi tệp `.glb` vật nuôi được tách sẵn các node có tên chuẩn hóa để AI/lập trình viên tiếp theo điều khiển animation (walk/waddle/hop/idle) và biểu cảm khuôn mặt mà không cần cắt lại mesh:
- **Node cốt lõi:** `body`, `head`, `mouth`, `tail`
- **Node biểu cảm khuôn mặt:** `eye_L`, `eye_R`, `brow_L`, `brow_R`, `eyelid_L`, `eyelid_R` (ở loài có mí), `ear_L`, `ear_R`
- **Node vận động:** `leg_L`, `leg_R` (hoặc `leg_FL`, `leg_FR`, `leg_BL`, `leg_BR`), `wing_L`, `wing_R`, `arm_L`, `arm_R`, `prop_acorn` (sóc trưởng thành)

**Công thức xoay/dịch chuyển node cho 6 biểu cảm chuẩn:**
1. **Ngơ ngác (*Clueless*):** Nghiêng `head` `±12°` quanh trục Z; xoay `brow_L` `+15°`, `brow_R` `-5°`; dịch `eye_L/R` hơi lệch nhau.
2. **Ngái ngủ (*Sleepy*):** Hạ `head` `-8°` quanh trục X; scale Y của `eye_L/R` xuống `0.55`; hạ `brow_L/R` xuống `-0.02 m`; lắc nhẹ `body` chu kỳ chậm `0.5 Hz`.
3. **Tò mò (*Curious*):** Nghiêng `head` `+18°` quanh trục Z + đưa nhẹ về trước `+0.03 m`; vểnh `ear_L/R` hướng trước; nhướng cả 2 `brow_L/R`.
4. **Vui vẻ (*Happy*):** Nhún `body` theo sóng sin biên độ `0.04 m`; vẫy `tail` nhanh `±25°`; xoay `mouth` mở nhẹ; nâng `wing_L/R`.
5. **Giật mình (*Startled*):** Phóng nhẹ `eye_L/R` lên `1.25×` trong `0.2s`; bật `body` lên `+0.10 m`; đẩy `brow_L/R` lên cao `+0.03 m`; xòe `ear_L/R` ra ngoài.
6. **Phấn khích (*Excited*):** Nhảy nhịp đôi (`squash & stretch` trên `body`: Y `1.12×` ↔ `0.90×`); vỗ nhanh `wing_L/R` hoặc rung `tail`; gật nhanh `head`.

---

## 5. DANH MỤC ĐẦY ĐỦ CÂY TRỒNG TRÊN RUỘNG (40 LOÀI × 6 GIAI ĐOẠN = 240 GLB)

Toàn bộ 40 loài giữ đúng danh sách yêu cầu (không thêm, không bớt), mỗi loài có cấu trúc thân/lá/hoa/quả riêng biệt:

| STT | Tên cây | Mã thư mục | Nhóm hình thái 3D | Đặc điểm nhận diện giai đoạn thu hoạch (`stage6_harvest`) | Trạng thái |
| :-: | :--- | :--- | :--- | :--- | :---: |
| 1 | Lúa mì | `wheat` | Ngũ cốc | Khóm thân vàng uốn nhẹ, bông lúa kết hạt xếp tầng dày màu vàng óng | 6/6 GLB |
| 2 | Ngô | `corn` | Thân cao | 3 thân ngô cao lá bản dài, cờ nâu đỉnh + bắp ngô vàng mập bọc bẹ lá mở | 6/6 GLB |
| 3 | Đậu nành | `soybean` | Bụi quả | Bụi cành lá xanh rậm mang từng chùm quả đậu nành xanh cốm mập | 6/6 GLB |
| 4 | Mía | `sugarcane` | Thân cao | 5 cây mía chia đốt rõ ràng màu tím-xanh, đốt kem nổi, chùm lá dài rủ đỉnh | 6/6 GLB |
| 5 | Cà rốt | `carrot` | Củ rễ | 3 củ cà rốt cam mập nhô vai khỏi mô đất, chùm lá kép xòe mảnh phía trên | 6/6 GLB |
| 6 | Chàm | `indigo` | Hoa / nhuộm | 5 nhánh lá xanh đậm vươn chuỗi bông hoa màu xanh chàm tím xếp dọc ngọn | 6/6 GLB |
| 7 | Bí ngô | `pumpkin` | Dây leo bò | Dây leo uốn quanh lá to + quả bí ngô cam chia 9 múi sâu, cuống xanh xoắn | 6/6 GLB |
| 8 | Bông | `cotton` | Bụi quả | Thân gỗ phân nhánh với đài nâu mở cánh bung 3 múi bông trắng phồng xốp | 6/6 GLB |
| 9 | Ớt | `chili_pepper` | Bụi quả | Tán cành gọn mang các quả ớt đỏ tươi uốn cong thuôn nhọn treo rủ | 6/6 GLB |
| 10 | Đậu đen | `black_bean` | Bụi quả | Bụi đậu phân nhánh mang các trái đậu thuôn dài màu tím-đen bóng | 6/6 GLB |
| 11 | Cà chua | `tomato` | Bụi quả có cọc | Cọc gỗ nâng thân dây lá + chùm cà chua đỏ mọng chia múi nhẹ | 6/6 GLB |
| 12 | Dâu tây | `strawberry` | Bụi thấp | Tán thấp xòe rộng với quả dâu tây đỏ hình trái tim mũm mĩm nổi bật | 6/6 GLB |
| 13 | Khoai tây | `potato` | Củ rễ | Bụi thân lá xanh sẫm + 4 củ khoai tây vàng nâu trồi quanh mô đất | 6/6 GLB |
| 14 | Hoa cúc La Mã | `chamomile` | Hoa | 6 nhánh mảnh nở chùm hoa cúc cánh trắng tỏa tròn quanh nhụy vàng nhô cao | 6/6 GLB |
| 15 | Măng tây | `asparagus` | Thân mầm | Khóm 9 ngọn măng tây xanh đứng thẳng với đầu búp vảy xanh sẫm thuôn nhọn | 6/6 GLB |
| 16 | Mè | `sesame` | Thân cao | 4 thân thẳng có lá đối xứng và các nang hạt mè vàng kem xếp dọc thân | 6/6 GLB |
| 17 | Dứa | `pineapple` | Tán hoa thị | Vòng 10 lá kiếm nhọn xòe ôm quả dứa vàng hổ phách chia mắt + chỏm lá đỉnh | 6/6 GLB |
| 18 | Hoa lily | `lily` | Hoa | 3 thân cao lá mác mang 3 bông hoa loa kèn 3D màu trắng kem & hồng phấn | 6/6 GLB |
| 19 | Lúa | `rice` | Ngũ cốc ngập nước | Khóm lúa trên ruộng nước xanh trong (`water_paddy`) với bông lúa vàng trĩu cong rủ mạnh | 6/6 GLB |
| 20 | Xà lách | `lettuce` | Lá cuộn | 3 tầng lá xanh cốm gợn sóng xếp hoa thị bồng bềnh mở dần từ tâm | 6/6 GLB |
| 21 | Tỏi | `garlic` | Củ rễ | 3 củ tỏi trắng ngà chia 7 tép nổi rõ trồi khỏi đất + lá dải xanh lam vươn cao | 6/6 GLB |
| 22 | Hướng dương | `sunflower` | Hoa | Thân mập uốn nhẹ, lá tim lớn + bông hướng dương khổng lồ 14 cánh vàng rực, nhụy nâu | 6/6 GLB |
| 23 | Bắp cải | `cabbage` | Lá cuộn | Khối bắp cải tròn chắc màu xanh non được 6 lá bọc ngoài xanh lam ôm gọn | 6/6 GLB |
| 24 | Hành tây | `onion` | Củ rễ | 3 củ hành tây hình giọt nước màu đồng vàng trồi nửa củ + ống lá xanh rỗng | 6/6 GLB |
| 25 | Dưa chuột | `cucumber` | Dây leo bò | Dây leo lá to + 3 quả dưa chuột xanh ngọc dài hơi cong nằm trên luống | 6/6 GLB |
| 26 | Củ dền | `beetroot` | Củ rễ | 3 củ dền đỏ ruby đậm trồi đất + cuống lá đỏ thẫm nâng phiến lá xanh sẫm | 6/6 GLB |
| 27 | Ớt chuông | `bell_pepper` | Bụi quả | Bụi cành mang xen kẽ quả ớt chuông 4 múi khối vuông-tròn màu đỏ và vàng nắng | 6/6 GLB |
| 28 | Gừng | `ginger` | Thân rễ | Khóm thân sậy lá mác mọc từ cụm củ gừng đa nhánh màu vàng nâu nhô khỏi đất | 6/6 GLB |
| 29 | Lá trà | `tea_leaf` | Tán bụi thấp | Tán chè xanh đậm cắt vòm tròn phủ 7 búp trà non xanh nõn chuối trên đỉnh | 6/6 GLB |
| 30 | Hoa mẫu đơn | `peony` | Hoa | 4 nhánh lá xanh sẫm nâng 4 đóa mẫu đơn cầu xù nhiều lớp cánh hồng phấn | 6/6 GLB |
| 31 | Bông cải xanh | `broccoli` | Lá & bông | Thân mập khung lá xanh lam nâng vòm 8 cụm bông cải xanh ngọc bồng bềnh | 6/6 GLB |
| 32 | Nho | `grape` | Dây leo giàn | Khung giàn gỗ chữ H có dây leo quấn + 2 chùm nho tím hình nón kết tầng | 6/6 GLB |
| 33 | Bạc hà | `mint` | Bụi thảo mộc | 7 thân vuông mọc dày các cặp lá bạc hà xanh ngọc tươi sáng xếp chữ thập | 6/6 GLB |
| 34 | Chanh dây | `passion_fruit` | Dây leo giàn | Khung giàn gỗ dây leo mang 3 quả chanh dây tròn màu tím mận bóng nhẹ | 6/6 GLB |
| 35 | Nấm | `mushroom` | Đặc thù (nấm) | Thảm rêu ẩm trên mô đất mùn + cụm 5 cây nấm thân kem mũ nâu đỏ chấm trắng | 6/6 GLB |
| 36 | Cà tím | `eggplant` | Bụi quả | Bụi lá xanh đậm mang các quả cà tím hình giọt nước lớn màu tím đậm | 6/6 GLB |
| 37 | Dưa hấu | `watermelon` | Dây leo bò | Dây leo xòe + quả dưa hấu bầu dục lớn màu xanh đậm có 6 sọc xanh sáng nổi | 6/6 GLB |
| 38 | Đất sét | `clay` | Đặc thù (tài nguyên) | Bãi đất sét ẩm xếp chồng 5 khối đất sét nung cam đất bo mềm + cọc gỗ đánh dấu | 6/6 GLB |
| 39 | Đậu gà | `chickpea` | Bụi thấp | Bụi thấp nhánh mảnh phủ các cặp quả đậu gà bầu dục phồng nhỏ màu vàng rơm | 6/6 GLB |
| 40 | Yến mạch | `oat` | Ngũ cốc | Khóm thân mảnh vàng nhạt xòe chùm bông thoáng với hạt yến mạch rủ tách rời | 6/6 GLB |

---

## 6. DANH MỤC ĐẦY ĐỦ CÂY ĂN QUẢ (13 LOÀI × 6 GIAI ĐOẠN = 78 GLB)

Mỗi loài có kiểu thân, thế tán và hình khối quả đặc trưng riêng biệt:

| STT | Tên cây ăn quả | Mã thư mục | Kiểu thân & tán 3D | Hình khối quả (`stage6_harvest`) | Trạng thái |
| :-: | :--- | :--- | :--- | :--- | :---: |
| 1 | Táo | `apple_tree` | Thân nâu ấm chẽ 3 nhánh, tán rộng 7 múi xanh ngọc | Quả táo đỏ 5 múi lõm 2 cực nổi rõ viền tán | 6/6 GLB |
| 2 | Anh đào | `cherry_tree` | Thân vỏ sẫm vươn rộng 8 múi tán, nở hoa hồng ở Stage 5 | Chùm đôi 2 quả anh đào đỏ ruby treo trên cuống chữ V | 6/6 GLB |
| 3 | Ca cao | `cacao_tree` | Thân nhiệt đới tán sẫm; **quả mọc trực tiếp trên thân** (*cauliflory*) | 6 trái ca cao thuôn dài chia 8 rãnh sâu màu nâu cam ôm quanh thân | 6/6 GLB |
| 4 | Ô liu | `olive_tree` | Thân Địa Trung Hải uốn xoắn vỏ xám bạc, tán xanh xô thơm rộng | Cụm 3 quả ô liu bầu dục nhỏ xen kẽ xanh ô liu & tím sẫm | 6/6 GLB |
| 5 | Chanh vàng | `lemon_tree` | Cây cam chanh gọn thấp, tán đặc xanh sẫm 6 múi | Quả chanh vàng tươi thuôn nhọn 2 đầu đặc trưng | 6/6 GLB |
| 6 | Cam | `orange_tree` | Tán vòm đầy đặn 7 múi rộng hơn cây chanh | Quả cam tròn căng mọng màu cam sáng nổi bật | 6/6 GLB |
| 7 | Đào | `peach_tree` | Tán xòe mềm mại, nở hoa đào hồng phấn rực rỡ ở Stage 5 | Quả đào hồng-mơ có rãnh chia đôi đặc trưng | 6/6 GLB |
| 8 | Chuối | `banana_tree` | **Thân giả xanh** không cành gỗ + 8 tàu lá bản lớn tỏa vòm | Buồng chuối 2 nải quả vàng uốn cong + hoa chuối tím nhọn treo rủ | 6/6 GLB |
| 9 | Mận | `plum_tree` | Thân vỏ sẫm, tán hình bầu dục vươn cao sắc xanh trầm | Quả mận bầu dục mịn màu tím mận sẫm | 6/6 GLB |
| 10 | Xoài | `mango_tree` | Cây nhiệt đới cao lớn nhất tán vòm dày 8 múi | Quả xoài hình quả thận vàng cam-đỏ treo trên cuống dài | 6/6 GLB |
| 11 | Dừa | `coconut_tree` | **Thân cọ uốn cong** có đốt + 8 tàu lá dừa cong xòe đỉnh | Chùm 6 quả dừa tròn nâu-xanh ôm sát dưới cổ tán lá | 6/6 GLB |
| 12 | Ổi | `guava_tree` | Thân vỏ loang sáng màu, tán xòe thoáng 7 múi | Quả ổi dáng lê tròn màu xanh cốm sáng | 6/6 GLB |
| 13 | Lựu | `pomegranate_tree` | **Thân đa nhánh** (3 gốc vươn xòe) đặc trưng cây lựu | Quả lựu đỏ thắm tròn kèm đài hoa 6 cánh loe ở đáy quả | 6/6 GLB |

---

## 7. DANH MỤC ĐẦY ĐỦ CÂY BỤI (4 LOÀI × 6 GIAI ĐOẠN = 24 GLB)

| STT | Tên cây bụi | Mã thư mục | Cấu trúc bụi 3D | Hình khối quả (`stage6_harvest`) | Trạng thái |
| :-: | :--- | :--- | :--- | :--- | :---: |
| 1 | Mâm xôi đỏ | `raspberry_bush` | Bụi nhánh vòm thoáng, tán xanh tươi 7 múi | Quả mâm xôi đỏ kết từ cụm 6 hạt tròn nổi (*multi-drupelet*) | 6/6 GLB |
| 2 | Mâm xôi đen | `blackberry_bush` | Bụi gai xòe rộng hơn, lá xanh đậm, hoa hồng ở Stage 5 | Quả mâm xôi đen thuôn dài 3 tầng hạt màu tím đen bóng | 6/6 GLB |
| 3 | Việt quất | `blueberry_bush` | Bụi vòm tròn gọn, tán sắc xanh lam-ngọc 6 múi | Cụm 3 quả việt quất tròn màu xanh chàm phấn | 6/6 GLB |
| 4 | Cà phê | `coffee_bush` | Bụi nhiệt đới dáng cao thẳng, lá xanh đậm bóng nhẹ | Các cặp quả cà phê chín đỏ thắm xếp sát dọc mép cành | 6/6 GLB |

---

## 8. HƯỚNG DẪN TÍCH HỢP & TRIỂN KHAI TIẾP THEO

1. **Nạp mô hình (Three.js / Unity / Godot):**
   - Dùng `GLTFLoader` (Three.js), nhập trực tiếp `.glb` vào Unity (`glTFast`) hoặc Godot 4 (hỗ trợ gốc).
   - Thiết lập ánh sáng môi trường mềm: `HemisphereLight` (trời `#FFF8E7` / đất `#C4A484`, cường độ `0.85`) + 1 `DirectionalLight` nắng nghiêng góc `(45°, 60°)` tạo bóng đổ mềm (`PCFSoftShadowMap`).
2. **Chuyển giai đoạn tăng trưởng:**
   - Thay thế prefab/mesh theo thứ tự `stage1` → `stage6` (hoặc `stage1` → `stage3` với vật nuôi) kèm hiệu ứng `pop-scale` `0.85 → 1.08 → 1.0` trong `0.25s` để tạo cảm giác bật nảy sinh động.
3. **Diễn hoạt vật nuôi:**
   - Truy cập trực tiếp các node con theo tên (`head`, `eye_L`, `eye_R`, `brow_L`, `brow_R`, `mouth`, `ear_L`, `ear_R`, `tail`, `leg_*`, `wing_*`) để lập trình bộ 6 biểu cảm và dáng đi lạch bạch/nhảy bật không cần dựng lại rigging cơ bản.
4. **Kiểm định hoàn tất:**
   - Tổng số tệp đã kiểm định: **366/366 tệp `.glb`** (0 lỗi cấu trúc, 0 loài thiếu, 0 loài thừa, 100% chuẩn đáy `y=0`, 100% pháp tuyến hướng ra ngoài).
