# MACHINERY & PRODUCTION BUILDINGS 3D GRAPHICS GUIDE
**Dự án:** Game Nông Trại 3D — *Original Stylized 3D Cartoon Farm Simulation*  
**Phiên bản tài liệu:** 1.0 (Bàn giao đầy đủ Prompt 2)  
**Trạng thái tổng thể:** **HOÀN THÀNH 100% (53/53 mô hình 3D `.glb` độc lập đã kiểm định chuẩn Khronos glTF 2.0)**

---

## 1. ĐỊNH HƯỚNG KIẾN TRÚC & BẢN SẮC ĐỒ HỌA

### 1.1. Phong cách "Storybook Meadow Workshop" (50% tham khảo / 50% sáng tạo độc lập)
- **Kế thừa tinh thần (50%):** Hình khối bo tròn ấm áp, tỷ lệ dễ đọc ở góc nhìn isometric 3D, không khí nông trại vui tươi và công năng máy móc nhận diện được ngay từ cái nhìn đầu tiên.
- **Sáng tạo độc lập (50%):** Xây dựng ngôn ngữ kiến trúc xưởng thủ công nông trại riêng kết hợp **đá cuội / gạch nung ấm + khung gỗ sồi + đồng/đồng thau chải mờ + men sứ pastel + kính trong suốt PBR**. Tuyệt đối không sao chép nguyên mẫu hình dáng hay bảng màu đặc trưng từng máy của Hay Day, và không dùng cùng một khung nhà rồi đổi màu.
- **Cam kết 3D thực thụ:** 100% mô hình 3D nguyên khối có chiều sâu, độ dày tường/mái, bánh răng 3D có răng, đường ống đồng uốn cong, mặt nước/kính bán trong suốt và pháp tuyến hướng ra ngoài (`outward winding`); không dùng 2D PNG, sticker hay khối hộp thô.

### 1.2. Bảng vật liệu PBR thống nhất (đồng bộ với hệ thống Cây trồng & Vật nuôi)

| Nhóm vật liệu | Mã Hex tiêu chuẩn | Roughness | Metallic | Vai trò kiến trúc |
| :--- | :--- | :---: | :---: | :--- |
| Đế đá & gạch nung | `#A89F91`, `#6E685F`, `#B85D43`, `#E5D7C3` | `0.86 – 0.92` | `0.0` | Bệ chân công trình, lò gạch, mỏ đá |
| Tường vữa & gỗ xưởng | `#F4EAD8`, `#D6E5D8`, `#9E6D43`, `#634128` | `0.82 – 0.88` | `0.0` | Thân nhà xưởng, cột kèo, bàn thao tác |
| Kim loại cơ khí | `#C8754B` (đồng), `#D9A94E` (đồng thau), `#43464B` (gang), `#9AA3AB` (thép) | `0.42 – 0.58` | `0.45 – 0.60` | Bánh răng, ống dẫn, vòi rót, trục quay, nồi chảo |
| Mái & mái hiên sọc | `#52697A` (xám đá), `#C46347` (ngói), `#5B8A6E` (xô thơm), `#3D8A8A` (mòng két) | `0.82 – 0.84` | `0.0` | Tạo hình bóng mái riêng biệt từng công trình |
| Men sứ pastel | `#4E9A94`, `#E06D58`, `#F7EFE0`, `#8F7BB8`, `#6BA6C9` | `0.55 – 0.58` | `0.0` | Vỏ máy gia dụng, quầy chế biến |
| Kính, nước & hơi | `#DDF2FA` (`alpha=0.58`), `#4DA6C9` (`alpha=0.82`), `#F7F5F0` (`alpha=0.78`) | `0.18 – 0.92` | `0.0` | Bồn sữa, cầu kẹo, máy xay, hồ tôm, bồn spa, khói/hơi |

---

## 2. QUY CHUẨN KỸ THUẬT, TỶ LỆ & BỐ TRÍ ISOMETRIC

- **Định dạng:** Khronos **glTF 2.0 Binary (`.glb`)**, tích hợp toàn bộ hình học và vật liệu PBR trong 1 tệp độc lập cho mỗi công trình.
- **Hệ tọa độ & điểm neo:** `+Y` hướng lên, `+Z` mặt trước hướng về camera isometric, tâm đáy căn chuẩn tại **`(0, 0, 0)`** (`min_y = 0.0`) giúp đặt, xoay và di chuyển tự do trên lưới bản đồ mà không chồng lấn.
- **Quy chuẩn vùng chiếm diện tích (Footprint):**
  - **Máy chế biến tiêu chuẩn (49 công trình):** Bệ nền `1.95 × 1.95 m` (vừa khít lưới `2 × 2` ô đất), chiều cao `1.6 – 2.5 m`.
  - **Công trình cỡ trung (Lò luyện kim, Máy xay thức ăn):** Bệ nền `2.2 × 2.2 m` đến `2.4 × 2.4 m`, chiều cao `2.4 – 2.7 m`.
  - **Công trình cỡ lớn (Hồ nuôi tôm hùm, Tiệm làm đẹp cho vịt, Mỏ khai thác):** Bệ nền `2.7 × 2.7 m` đến `2.9 × 2.9 m` (vừa khít lưới `3 × 3` ô đất).

---

## 3. HỆ THỐNG NODE CHUYỂN ĐỘNG CHUẨN HÓA (ANIMATION SPEC)

Toàn bộ **53/53 tệp `.glb`** đều tách sẵn các node tĩnh (`base`, `structure`, `roof`, `decor`) khỏi các **node chuyển động đặt tên chuẩn `anim_*`** để lập trình viên/AI tiếp theo kích hoạt trạng thái *Idle* và *Working* mà không bị xuyên khối:

| Tên Node chuẩn | Loại chuyển động đề xuất trong Engine | Tốc độ / Biên độ chuẩn |
| :--- | :--- | :--- |
| `anim_gear_1`, `anim_gear_2` | Xoay liên tục quanh trục bánh răng (`gear_2` quay ngược chiều `gear_1`) | `60° – 90°/s` |
| `anim_rotor` | Xoay tròn cánh quạt gió, bàn xoay bánh/nón/gốm, guồng nước, trống cuốn lưới | `45° – 120°/s` |
| `anim_conveyor` | Chạy băng chuyền / kéo xe goòng mỏ qua lại mượt theo chu kỳ | Dịch chuyển lặp + rung nhẹ `0.01 m` |
| `anim_mixer` | Khuấy muỗng/chân vịt, xoay tay quay, lắc chảo wok, trộn nguyên liệu | Xoay `120°/s` hoặc lắc sin `±18°` |
| `anim_press` | Ép tịnh tiến trục vít / đóng mở vỉ nướng / dập kim may / nâng hạ giỏ chiên | Biên độ `±0.08 – 0.14 m`, chu kỳ `1.2s` |
| `anim_door` | Đóng mở cửa lò bánh, nắp lò BBQ, nắp nồi hầm, nắp máy waffle | Xoay bản lề `0° ↔ 28°` |
| `anim_spout` | Nhấp nháy/rót chất lỏng, phun kem, phun sương nước hoa, rót kim loại nóng chảy | Gắn particle dòng chảy tại tâm node |
| `anim_spit` | Xoay tròn trục thịt nướng đứng (Doner Kebab) quanh trục Y | `35°/s` |
| `anim_steam` | Bồng bềnh & giãn nở cụm mây hơi nước/khói ấm bay lên theo chu kỳ | Scale `0.85 ↔ 1.15`, dịch `+Y 0.12 m` |
| `anim_bubbles` | Nổi bọt khí bồn tắm vịt, hồ tôm hùm, nồi fondue, hạt bắp rang bật nhảy | Nhún pha lệch theo trục Y `±0.04 m` |

---

## 4. CẤU TRÚC THƯ MỤC BÀN GIAO

Toàn bộ 53 mô hình được đóng gói trong `machinery_3d_assets_glb.zip` theo đúng 4 nhóm chức năng:

```text
machinery_assets/
├── food_processing/         # 35 máy chế biến nông sản và thực phẩm (35 .glb)
│   ├── bakery/bakery.glb
│   ├── feed_mill/feed_mill.glb
│   └── ... (33 máy còn lại)
├── craft_processing/        # 12 máy chế biến nguyên liệu và sản phẩm khác (12 .glb)
│   ├── loom/loom.glb
│   └── ... (11 máy còn lại)
├── fishing_area/            # 4 công trình khu vực hồ câu cá (4 .glb)
│   ├── lure_workbench/lure_workbench.glb
│   ├── net_maker/net_maker.glb
│   ├── lobster_pool/lobster_pool.glb
│   └── duck_salon/duck_salon.glb
├── mining_smelting/         # 2 công trình khai thác và xử lý nguyên liệu (2 .glb)
│   ├── mine/mine.glb
│   └── smelter/smelter.glb
└── MACHINERY_GRAPHICS_GUIDE.md
```

---

## 5. DANH MỤC ĐẦY ĐỦ 53 MÁY MÓC & CÔNG TRÌNH SẢN XUẤT

### A. Máy chế biến nông sản và thực phẩm (`food_processing/` — 35/35 hoàn thành)

| STT | Tên máy / công trình | Mã tệp `.glb` | Đặc trưng kiến trúc & kết cấu 3D | Bộ phận chuyển động (`anim_*`) | Ô đất |
| :-: | :--- | :--- | :--- | :--- | :-: |
| 1 | Lò bánh mì | `bakery.glb` | Lò vòm gạch đất nung, cửa sắt vòm rực lửa, ống khói gạch, băng chuyền ổ bánh | `anim_door`, `anim_conveyor`, `anim_gear_1`, `anim_steam` | 2×2 |
| 2 | Máy xay thức ăn chăn nuôi | `feed_mill.glb` | Tháp cối xay gió bát giác mái xám đá, phễu đổ ngũ cốc, bao tải thức ăn | `anim_rotor`, `anim_gear_1`, `anim_door` | 2.4×2.4 |
| 3 | Máy chế biến sữa | `dairy.glb` | Nhà gỗ mái xô thơm kết hợp bồn sữa thủy tinh lớn & ống dẫn đồng thau | `anim_mixer`, `anim_gear_1` | 2×2 |
| 4 | Máy sản xuất đường | `sugar_mill.glb` | Nhà khung gỗ mái vàng đất, cặp trục lăn ép mía & chảo đồng cô đường | `anim_gear_1`, `anim_gear_2`, `anim_steam` | 2×2 |
| 5 | Nồi làm bắp rang | `popcorn_pot.glb` | Bệ đá lửa hồng nâng vạc gang tay quay tràn đầy đám mây bắp rang 3D | `anim_mixer`, `anim_gear_1`, `anim_bubbles` | 2×2 |
| 6 | Bếp nướng BBQ | `bbq_grill.glb` | Bệ gạch đất nung với nắp vòm hun khói đóng mở, vỉ xiên nướng & ống khói | `anim_door`, `anim_steam` | 2×2 |
| 7 | Lò nướng bánh pie | `pie_oven.glb` | Lò gạch mái ngói đỏ ấm, cửa đồng vòm & kệ gỗ để bánh pie nhân đỏ | `anim_door`, `anim_steam` | 2×2 |
| 8 | Máy làm bánh kem | `cake_oven.glb` | Quầy bánh kem men trắng mái sọc hồng, mâm xoay bánh 2 tầng & vòi bắt kem | `anim_rotor`, `anim_spout`, `anim_gear_1` | 2×2 |
| 9 | Máy ép nước trái cây | `juice_press.glb` | Khung chữ A gỗ sồi, thùng nan gỗ đai đồng, trục vít ép thẳng đứng & bình kính | `anim_press`, `anim_spout` | 2×2 |
| 10 | Máy làm kem | `ice_cream_maker.glb` | Quầy kem xanh trời mái sọc mòng két, thùng quay kem gỗ & biểu tượng kem ốc quế | `anim_mixer` | 2×2 |
| 11 | Máy làm mứt | `jam_maker.glb` | Nồi đồng nấu mứt trên bếp gạch, muỗng gỗ khuấy & kệ gỗ trưng hũ mứt | `anim_mixer`, `anim_steam` | 2×2 |
| 12 | Máy làm kẹo | `candy_machine.glb` | Thân máy tím oải hương, cầu thủy tinh chứa đầy kẹo màu, cặp bánh răng & băng chuyền | `anim_mixer`, `anim_conveyor`, `anim_gear_1`, `anim_gear_2` | 2×2 |
| 13 | Máy làm nước sốt | `sauce_maker.glb` | Cặp nồi đồng đôi nấu sốt đỏ-vàng, dàn ống đồng chữ U trên cao & vòi rót | `anim_gear_1`, `anim_spout`, `anim_steam` | 2×2 |
| 14 | Quầy sushi | `sushi_bar.glb` | Gian gỗ tre mái chùa xám đá, đèn lồng đỏ & băng chuyền sushi 3D | `anim_conveyor` | 2×2 |
| 15 | Quầy salad | `salad_bar.glb` | Nhà kính vòm cong trong suốt, tô gỗ trộn rau củ tươi & lồng quay ráo rau | `anim_mixer` | 2×2 |
| 16 | Quầy sandwich | `sandwich_bar.glb` | Quầy deli mái sọc mòng két, máy ép nướng panini & bánh sandwich 4 tầng | `anim_press` | 2×2 |
| 17 | Máy xay sinh tố | `smoothie_mixer.glb` | Quầy tre nhiệt đới mái sọc vàng với cặp cối xay sinh tố thủy tinh đôi | `anim_mixer` | 2×2 |
| 18 | Máy làm mì | `pasta_maker.glb` | Xưởng mái ngói với cặp trục đồng cán bột, bánh răng hông & giá phơi sợi mì | `anim_gear_1`, `anim_gear_2` | 2×2 |
| 19 | Bếp mì Ý | `pasta_kitchen.glb` | Bếp gạch kem kiểu Ý với nồi đồng luộc mì bốc hơi & chảo sốt cà chua | `anim_steam` | 2×2 |
| 20 | Bếp nấu súp | `soup_kitchen.glb` | Gian bếp mái xô thơm với nồi đồng bầu lớn, muôi khuấy & làn hơi ấm | `anim_mixer`, `anim_steam` | 2×2 |
| 21 | Bếp Wok | `wok_kitchen.glb` | Gian gỗ tối mái chùa đất nung, bếp lò đá rực lửa & chảo wok gang cỡ lớn | `anim_mixer`, `anim_steam` | 2×2 |
| 22 | Quầy Doner Kebab | `doner_kebab_stand.glb` | Quầy gạch kem mái sọc vàng-đỏ với lò nướng nhiệt đứng & trục thịt quay | `anim_spit` | 2×2 |
| 23 | Quầy xúc xích nóng | `hot_dog_stand.glb` | Xe đẩy gỗ có bánh xe lớn, mái sọc đỏ-kem & giàn con lăn nướng xúc xích | `anim_conveyor` | 2×2 |
| 24 | Máy làm bánh donut | `donut_maker.glb` | Quầy men kem mái sọc hồng, băng chuyền bánh donut 3 vị & vòi rưới sốt | `anim_conveyor`, `anim_spout` | 2×2 |
| 25 | Bếp taco | `taco_kitchen.glb` | Quầy vữa vàng mái ngói dốc kiểu adobe, chảo gang phẳng & máy ép bánh tortilla | `anim_press`, `anim_steam` | 2×2 |
| 26 | Trạm làm trứng | `omelette_station.glb` | Quầy men vàng nắng với cặp chảo đồng ốp la 3D & cần đánh trứng cơ khí | `anim_mixer` | 2×2 |
| 27 | Quầy trà | `tea_stand.glb` | Trà thất gỗ mái cong xanh xô thơm, bình samovar đồng thau, vòi rót & tách trà | `anim_spout`, `anim_steam` | 2×2 |
| 28 | Nồi fondue | `fondue_pot.glb` | Bàn gỗ mái xám đá, nồi fondue men san hô sủi bọt phô mai vàng | `anim_bubbles` | 2×2 |
| 29 | Máy chiên | `deep_fryer.glb` | Quầy thép-men mòng két với bể chiên đôi, cặp giỏ chiên nâng hạ & quạt hút | `anim_press`, `anim_rotor` | 2×2 |
| 30 | Máy làm sữa chua | `yogurt_maker.glb` | Buồng ủ mái kính xanh trời, vòm ủ men sứ có trục khuấy & các hũ kính | `anim_mixer` | 2×2 |
| 31 | Nồi hầm | `stew_pot.glb` | Gian bếp đá mái xám, vạc gang hầm nắp đồng bập bênh & mây hơi dày | `anim_door`, `anim_steam` | 2×2 |
| 32 | Máy làm cupcake | `cupcake_maker.glb` | Quầy màu quả mọng mái sọc hồng, băng chuyền cupcake xoắn kem & đầu phun | `anim_conveyor`, `anim_spout` | 2×2 |
| 33 | Máy làm waffle | `waffle_maker.glb` | Quầy gỗ sáng mái vàng đất, khuôn ép waffle bản lề đồng thau & chồng bánh | `anim_door`, `anim_steam` | 2×2 |
| 34 | Quầy cháo | `porridge_bar.glb` | Quầy gỗ Bắc Âu với nồi đồng sâu lòng, mái chèo gỗ khuấy cháo & hơi ấm | `anim_mixer`, `anim_steam` | 2×2 |
| 35 | Quầy milkshake | `milkshake_bar.glb` | Quầy cổ điển mòng két mái sọc hồng với cặp máy đánh milkshake ly thủy tinh đôi | `anim_mixer` | 2×2 |

### B. Máy chế biến nguyên liệu và sản phẩm khác (`craft_processing/` — 12/12 hoàn thành)

| STT | Tên máy / công trình | Mã tệp `.glb` | Đặc trưng kiến trúc & kết cấu 3D | Bộ phận chuyển động (`anim_*`) | Ô đất |
| :-: | :--- | :--- | :--- | :--- | :-: |
| 1 | Khung dệt | `loom.glb` | Khung dệt chữ A gỗ sồi cao, dầm cuộn chỉ 4 màu, tấm vải dệt & thanh thoi trượt | `anim_press`, `anim_gear_1` | 2×2 |
| 2 | Máy may | `sewing_machine.glb` | Bàn gỗ thợ may đặt chiếc máy may gang men xanh cổ điển cỡ lớn & tấm vải hồng | `anim_gear_1`, `anim_press` | 2×2 |
| 3 | Máy làm nón | `hat_maker.glb` | Quầy xưởng mái sọc chàm, bàn xoay tạo khuôn mũ rộng vành & ống xông hơi đồng | `anim_rotor`, `anim_spout`, `anim_steam` | 2×2 |
| 4 | Máy làm nến | `candle_maker.glb` | Bồn đun sáp đồng, bánh xe gỗ xoay nhúng 6 cây nến & kệ trưng nến màu đang cháy | `anim_rotor` | 2×2 |
| 5 | Máy ép mật ong | `honey_extractor.glb` | Thùng quay ly tâm gỗ lục giác đai đồng thau, bánh răng đỉnh & vòi rót hũ mật | `anim_gear_1`, `anim_mixer`, `anim_spout` | 2×2 |
| 6 | Máy chế biến tinh dầu | `essential_oils_lab.glb` | Bình chưng cất đồng cổ ngỗng (alembic), ống ngưng tụ vào bể kính & bình cầu | `anim_spout`, `anim_steam` | 2×2 |
| 7 | Máy làm nước hoa | `perfumerie.glb` | Gian hàng tím oải hương vòm đồng thau, cửa sổ phát sáng & đầu phun sương kính | `anim_spout`, `anim_steam` | 2×2 |
| 8 | Xưởng gốm | `pottery_studio.glb` | Lò nung gốm gạch đỏ có ống khói kết hợp bàn xoay gốm đang chuốt bình đất nung | `anim_rotor`, `anim_door`, `anim_steam` | 2×2 |
| 9 | Máy làm kẹo fudge | `fudge_shop.glb` | Quầy nâu cacao mặt đá cẩm thạch, mái sọc vàng, nồi đồng khuấy & khối fudge | `anim_mixer` | 2×2 |
| 10 | Máy chế tác trang sức | `jeweler.glb` | Xưởng đá xám mái mận tím, bàn mài đá quý có đĩa quay & biểu tượng kim cương đỉnh mái | `anim_rotor` | 2×2 |
| 11 | Tiệm hoa | `flower_shop.glb` | Nhà kính bạc hà mái xanh xô thơm + mái hiên hồng & mâm xoay chậu hoa 4 màu | `anim_rotor` | 2×2 |
| 12 | Máy bảo quản thực phẩm | `preservation_station.glb` | Buồng hấp tiệt trùng mái vòm đồng, bánh răng hông & băng chuyền hũ đồ muối | `anim_conveyor`, `anim_gear_1`, `anim_steam` | 2×2 |

### C. Công trình khu vực hồ câu cá (`fishing_area/` — 4/4 hoàn thành)

| STT | Tên công trình | Mã tệp `.glb` | Đặc trưng kiến trúc & kết cấu 3D | Bộ phận chuyển động (`anim_*`) | Ô đất |
| :-: | :--- | :--- | :--- | :--- | :-: |
| 1 | Bàn chế tạo mồi câu | `lure_workbench.glb` | Chòi gỗ ven hồ mái xám đá, ê-tô xoay buộc mồi lông vũ & hộp đồ câu xanh | `anim_rotor` | 2×2 |
| 2 | Máy làm lưới | `net_maker.glb` | Khung gỗ cầu cảng nâng trống cuốn dây thừng ngang cỡ lớn, bánh răng & phao đỏ | `anim_rotor`, `anim_gear_1` | 2×2 |
| 3 | Hồ nuôi tôm hùm | `lobster_pool.glb` | Hồ tròn tường đá viền gỗ chứa nước xanh trong, guồng sục khí gỗ & bọt nước | `anim_rotor`, `anim_bubbles` | 3×3 |
| 4 | Tiệm làm đẹp cho vịt | `duck_salon.glb` | Pavilion spa ven hồ mái sọc mòng két, bồn tắm sục ngọc bích đầy bọt & vòi chụp spa | `anim_bubbles`, `anim_spout` | 3×3 |

### D. Công trình khai thác và xử lý nguyên liệu (`mining_smelting/` — 2/2 hoàn thành)

| STT | Tên công trình | Mã tệp `.glb` | Đặc trưng kiến trúc & kết cấu 3D | Bộ phận chuyển động (`anim_*`) | Ô đất |
| :-: | :--- | :--- | :--- | :--- | :-: |
| 1 | Mỏ khai thác | `mine.glb` | Vách núi đá cửa hầm gia cố kèo gỗ, đèn lồng, ròng rọc đồng & xe goòng quặng vàng | `anim_conveyor`, `anim_gear_1` | 3×3 |
| 2 | Lò luyện kim | `smelter.glb` | Lò cao đá-gang rực lửa nóng chảy, ống khói gạch cao, bánh răng lớn & máng đúc thỏi vàng | `anim_door`, `anim_gear_1`, `anim_spout`, `anim_steam` | 2.2×2.2 |

---

## 6. KIỂM ĐỊNH CHẤT LƯỢNG & HƯỚNG DẪN TRIỂN KHAI TIẾP THEO

- **Kết quả kiểm định tự động:** 53/53 tệp `.glb` hợp lệ chuẩn Khronos glTF 2.0, tổng dung lượng chưa nén `6.28 MB`, 100% căn đáy `y = 0.0`, 100% hướng pháp tuyến ra ngoài và 100% có ít nhất một node `anim_*` sẵn sàng diễn hoạt.
- **Tích hợp ánh sáng & đổ bóng:** Bật `castShadow = true` và `receiveShadow = true` trên tất cả mesh (trừ `anim_steam` và `glass_clear` chỉ nên tắt bóng đổ cứng để giữ độ mềm).
- **Trạng thái hoạt động (Working State):** Khi máy bắt đầu sản xuất, kích hoạt bộ điều khiển hoạt ảnh theo tên node `anim_*` (ví dụ: quay `anim_gear_*`, `anim_rotor`, bật hiệu ứng hạt hơi tại `anim_steam` và hiệu ứng nhún nhẹ `scaleY 1.0 ↔ 1.03` toàn công trình để tạo nhịp thở hoạt hình sinh động).
