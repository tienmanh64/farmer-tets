# DECORATION 3D GRAPHICS GUIDE
**Dự án:** Game Nông Trại 3D — *Original Stylized 3D Cartoon Farm Simulation*  
**Phiên bản tài liệu:** 1.0 (Bàn giao đầy đủ Prompt 3)  
**Trạng thái tổng thể:** **HOÀN THÀNH 100% (60/60 mô hình 3D `.glb` độc lập đã kiểm định chuẩn Khronos glTF 2.0)**

---

## 1. ĐỊNH HƯỚNG THẨM MỸ & ĐỒNG BỘ THẾ GIỚI GAME

- **Phong cách tổng thể:** *Original Stylized 3D Cartoon Farm Simulation* (50% tham khảo tinh thần tươi vui, hình khối bo tròn thân thiện; 50% sáng tạo ngôn ngữ tạo hình, kiến trúc và bảng màu *Storybook Meadow* độc lập).
- **Tính đồng nhất:** Toàn bộ 60 vật trang trí dùng chung hệ vật liệu PBR, độ nhám tự nhiên và chuẩn tỷ lệ isometric với bộ Cây trồng – Vật nuôi (Prompt 1) và Máy móc – Công trình sản xuất (Prompt 2), đảm bảo đặt cạnh nhau hoàn toàn hài hòa.
- **Không lặp mẫu / không dùng 2D thay thế:** 100% mô hình 3D thực thụ có chiều sâu, độ dày và pháp tuyến hướng ra ngoài (`outward winding`); mỗi vật trang trí sở hữu hình dáng và kết cấu riêng biệt (không đổi màu từ một mẫu chung).

### Hệ 8 chất liệu PBR chủ đạo

| Chất liệu | Mã Hex mẫu | Roughness | Metallic | Ứng dụng trong bộ trang trí |
| :--- | :--- | :---: | :---: | :--- |
| Gỗ tự nhiên | `#9E6D43`, `#634128`, `#C99A6B` | `0.82 – 0.86` | `0.0` | Hàng rào gỗ, cầu gỗ, bến gỗ, bàn ghế, xe kéo, xích đu |
| Đá & tượng điêu khắc | `#A89F91`, `#6E685F`, `#D4CFC4` | `0.82 – 0.92` | `0.0` | Đường lát đá, cầu đá, đài phun nước, tảng đá, tượng |
| Kim loại & đồng thau | `#43464B`, `#9AA3AB`, `#D9A94E`, `#E8B93C` | `0.38 – 0.58` | `0.45 – 0.65` | Hàng rào sắt, đèn đường, thùng sữa, cột cờ, tượng lúa vàng |
| Đất & gốm đất nung | `#9E7855`, `#6E4B34`, `#C96A48` | `0.80 – 0.92` | `0.0` | Đường đất, bồn hoa, chậu đất nung |
| Lá cây & rêu | `#4E9A47`, `#36733A`, `#5F8D4E` | `0.82 – 0.90` | `0.0` | Cây cảnh, bụi cây, hàng cây cảnh, rêu trên đá/gỗ |
| Cỏ & rơm khô | `#6BB54E`, `#85C75E`, `#E6BE53` | `0.86 – 0.88` | `0.0` | Thảm cỏ, khóm cỏ, đống rơm, cuộn rơm, máng ăn |
| Nước trong suốt | `#4DA6C9` (`alpha=0.82`), `#7AD4D0` (`alpha=0.80`) | `0.20 – 0.22` | `0.0` | Hồ nước nhỏ, đài phun nước, bờ suối, giếng, máng uống |
| Vải & phụ kiện | `#E06B58`, `#4B7DA6`, `#E8B844`, `#C9AE82` | `0.86 – 0.92` | `0.0` | Ô che nắng, cờ trang trí, khăn bàn picnic, bao tải |

---

## 2. QUY CHUẨN BỐ TRÍ, TỶ LỆ & CHUYỂN ĐỘNG

- **Định dạng:** Khronos **glTF 2.0 Binary (`.glb`)**, mỗi vật trang trí là 1 tệp độc lập.
- **Điểm neo & hệ trục:** `+Y` lên trên, `+Z` hướng trước về phía camera isometric, đáy căn chính xác tại **`y = 0.0`**, tâm tại `(0, 0, 0)` để tự do đặt, xoay `90°` và di chuyển trên lưới bản đồ.
- **Phân cấp kích thước tương đối (1 ô lưới = `1.0 × 1.0 m`):**
  - **Ô lát / mô-đun nối tiếp (`1×1`):** `stone_path`, `dirt_path`, `wood_walkway`, `grass_patch`, `wood_fence`, `iron_fence`, `ornamental_hedge`, `stream_bank`.
  - **Vật nhỏ (`0.5×0.5` đến `1×1`):** `flower_pot`, `grass_tuft`, `decorative_mushroom`, `decorative_rock`, `tree_stump`, `wood_barrel`, `hay_crate`, `burlap_sack`, `milk_can`, `produce_crate`, `decorative_lantern`, `wood_chair`, `birdhouse`, `bird_nest`, `mailbox`, `signpost`, `decorative_flag`.
  - **Vật trung bình (`1×1` đến `1.5×1.5`):** `decorative_bush`, `flower_bush`, `flower_bed`, `large_boulder`, `fallen_log`, `haystack`, `hay_bale_roll`, `wheelbarrow`, `water_well`, `water_tank`, `feeding_trough`, `drinking_trough`, `farm_sign`, `wood_table`, `sun_umbrella`, `lamp_post`, `street_lamp`, `decorative_pet_house`, `picnic_table`, `park_bench`, `farm_clock`, `animal_statue`, `farm_statue`, `wood_gate`.
  - **Điểm nhấn cảnh quan lớn (`2×2`):** `decorative_tree`, `dead_tree`, `farm_gate`, `farm_wagon`, `small_wood_bridge`, `stone_bridge`, `small_pond`, `fountain`, `wooden_pier`, `swing_set`, `decorative_windmill`.

### Node chuyển động tích hợp (`anim_*`)
- `anim_sway`: Đung đưa nhẹ theo gió (tán cây, bụi hoa, khóm cỏ, ô che nắng, ghế xích đu).
- `anim_flag`: Cờ bay theo gió (`decorative_flag`) và cần báo thư (`mailbox`).
- `anim_rotor`: Cánh cối xay gió quay (`decorative_windmill`) và trục ròng rọc giếng nước (`water_well`).
- `anim_water`: Dòng nước phun vòng cung (`fountain`), mặt hồ và lá sen nhấp nhô (`small_pond`, `stream_bank`).
- `anim_glow`: Đèn phát sáng ấm về đêm (`decorative_lantern`, `lamp_post`, `street_lamp`, `farm_gate`).
- `anim_bird`: Chim xanh nhún nhảy ở cửa nhà chim (`birdhouse`) và trứng rung nhẹ trong tổ (`bird_nest`).
- `anim_hands`: Kim đồng hồ quay (`farm_clock`).
- `anim_door`: Cánh cổng gỗ đóng mở (`wood_gate`).

---

## 3. CẤU TRÚC THƯ MỤC BÀN GIAO

Toàn bộ 60 mô hình được đóng gói trong `decoration_3d_assets_glb.zip` theo đúng 4 nhóm chức năng:

```text
decoration_assets/
├── nature/          # 14 vật trang trí thiên nhiên (.glb)
├── farm/            # 19 vật trang trí nông trại (.glb)
├── landscape/       # 15 vật trang trí cảnh quan (.glb)
├── lifestyle/       # 12 vật trang trí sinh hoạt (.glb)
└── DECORATION_GRAPHICS_GUIDE.md
```

---

## 4. DANH MỤC ĐẦY ĐỦ 60 VẬT TRANG TRÍ 3D

### A. Trang trí thiên nhiên (`nature/` — 14/14 hoàn thành)

| STT | Tên vật trang trí | Mã tệp `.glb` | Đặc trưng thiết kế 3D | Chuyển động | Ô đất |
| :-: | :--- | :--- | :--- | :--- | :-: |
| 1 | Cây xanh trang trí | `decorative_tree.glb` | Thân gỗ uốn mềm, tán 7 múi xanh điểm hoa hồng phấn | `anim_sway` | 2×2 |
| 2 | Bụi cây | `decorative_bush.glb` | Cụm 7 múi lá bo tròn 3 sắc xanh tự nhiên | `anim_sway` | 1×1 |
| 3 | Bụi hoa | `flower_bush.glb` | Tán bụi tròn điểm 7 bông hoa 3D nhiều màu pastel | `anim_sway` | 1×1 |
| 4 | Chậu hoa | `flower_pot.glb` | Chậu gốm đất nung có viền miệng trồng 3 nhánh hoa | `anim_sway` | 1×1 |
| 5 | Bồn hoa | `flower_bed.glb` | Bồn khung gỗ chữ nhật trồng 2 hàng 10 cụm hoa đa sắc | `anim_sway` | 1.5×1 |
| 6 | Thảm cỏ | `grass_patch.glb` | Ô thảm cỏ vuông 1×1m phủ 10 cụm lá cỏ cong 3D | `anim_sway` | 1×1 |
| 7 | Khóm cỏ nhỏ | `grass_tuft.glb` | Cụm 8 ngọn cỏ vươn tỏa tròn mềm mại | `anim_sway` | 0.5×0.5 |
| 8 | Nấm trang trí | `decorative_mushroom.glb` | Thảm rêu nâng cụm 3 nấm mũ đỏ chấm trắng cổ tích | — | 1×1 |
| 9 | Đá trang trí | `decorative_rock.glb` | Cụm 2 tảng đá cuội bo tròn phủ chỏm rêu xanh | — | 1×1 |
| 10 | Tảng đá lớn | `large_boulder.glb` | Khối đá lớn 3 tầng tạo điểm nhấn địa hình phủ rêu | — | 1.5×1.5 |
| 11 | Gốc cây | `tree_stump.glb` | Gốc cây gỗ có rễ chĩa 4 hướng + chồi non mọc bên hông | `anim_sway` | 1×1 |
| 12 | Khúc gỗ | `fallen_log.glb` | Thân gỗ nằm ngang lộ vân mặt cắt, phủ mảng rêu mềm | — | 1.5×1 |
| 13 | Cây khô | `dead_tree.glb` | Cây gỗ khô uốn lượn khẳng khiu không lá có 3 cành lớn | — | 1.5×1.5 |
| 14 | Hàng cây cảnh | `ornamental_hedge.glb` | Khối hàng rào cây cắt tỉa vòm tròn mô-đun ghép nối | `anim_sway` | 1×1 |

### B. Trang trí nông trại (`farm/` — 19/19 hoàn thành)

| STT | Tên vật trang trí | Mã tệp `.glb` | Đặc trưng thiết kế 3D | Chuyển động | Ô đất |
| :-: | :--- | :--- | :--- | :--- | :-: |
| 1 | Hàng rào gỗ | `wood_fence.glb` | 2 trụ gỗ sồi chóp tròn nối 2 thanh ngang mô-đun | — | 1×1 |
| 2 | Hàng rào sắt | `iron_fence.glb` | 2 trụ đá kẹp 5 song sắt rèn đầu mũi giáo đồng thau | — | 1×1 |
| 3 | Cổng nông trại | `farm_gate.glb` | Cổng vòm gỗ lớn chân đá có bảng tên & 2 đèn lồng sáng | `anim_glow` | 2×1 |
| 4 | Cổng gỗ | `wood_gate.glb` | Cổng gỗ mở bản lề 4 nan dọc lắp giữa 2 trụ gỗ đậm | `anim_door` | 1.5×1 |
| 5 | Thùng gỗ | `wood_barrel.glb` | Thùng gỗ phình thân cổ điển kẹp 2 đai sắt đen | — | 1×1 |
| 6 | Thùng rơm | `hay_crate.glb` | Thùng gỗ vuông chứa ụ rơm vàng tràn miệng | — | 1×1 |
| 7 | Đống rơm | `haystack.glb` | Đống rơm hình chóp tròn ấm áp có các búi rơm nhô quanh | — | 1.5×1.5 |
| 8 | Xe kéo | `farm_wagon.glb` | Xe kéo gỗ 4 bánh có càng kéo chở đầy ụ rơm vàng | — | 2×1.5 |
| 9 | Xe cút kít | `wheelbarrow.glb` | Xe cút kít thùng men san hô 1 bánh sắt chở đất mùn | — | 1.5×1 |
| 10 | Cuộn rơm | `hay_bale_roll.glb` | Cuộn rơm tròn nằm ngang buộc 2 vòng dây thừng đậm | — | 1×1 |
| 11 | Bao tải | `burlap_sack.glb` | Bao tải bố phình tròn buộc cổ bằng dây đỏ nổi bật | — | 1×1 |
| 12 | Thùng sữa | `milk_can.glb` | Bình sữa thép chải mờ cổ thắt kèm nắp đồng thau | — | 0.5×0.5 |
| 13 | Thùng chứa nông sản | `produce_crate.glb` | Kiện gỗ sáng chứa đầy trái cây đỏ, vàng, xanh 3D | — | 1×1 |
| 14 | Giếng nước | `water_well.glb` | Giếng đá tròn mái ngói xám, mặt nước xanh & trục kéo gầu | `anim_rotor` | 1.5×1.5 |
| 15 | Bồn nước | `water_tank.glb` | Tháp bồn nước thùng gỗ đai sắt mái ngói đỏ kèm ống đồng | — | 1.5×1.5 |
| 16 | Máng ăn | `feeding_trough.glb` | Máng gỗ chân trụ chữ nhật chứa đầy rơm cỏ vàng | — | 1.5×1 |
| 17 | Máng uống | `drinking_trough.glb` | Máng đá bo tròn chứa mặt nước xanh trong mát | — | 1.5×1 |
| 18 | Đèn trang trí | `decorative_lantern.glb` | Đèn lồng sắt để đất lõi thủy tinh phát ánh sáng vàng ấm | `anim_glow` | 0.5×0.5 |
| 19 | Biển hiệu nông trại | `farm_sign.glb` | Bảng gỗ 2 trụ có mái ngói che mưa đặc trưng nông trại | — | 1.5×1 |

### C. Trang trí cảnh quan (`landscape/` — 15/15 hoàn thành)

| STT | Tên vật trang trí | Mã tệp `.glb` | Đặc trưng thiết kế 3D | Chuyển động | Ô đất |
| :-: | :--- | :--- | :--- | :--- | :-: |
| 1 | Đường lát đá | `stone_path.glb` | Ô lát 1×1m gồm 5 phiến đá cuội bo tròn trên nền đất | — | 1×1 |
| 2 | Đường đất | `dirt_path.glb` | Ô đường đất nén phẳng điểm 3 viên sỏi ven mép | — | 1×1 |
| 3 | Lối đi lát gỗ | `wood_walkway.glb` | Ô lối đi 4 thanh ván gỗ sồi xen kẽ sắc độ ấm | — | 1×1 |
| 4 | Cầu gỗ nhỏ | `small_wood_bridge.glb` | Cầu vòm 7 thanh ván gỗ kèm tay vịn 2 bên mềm mại | — | 2×1 |
| 5 | Cầu đá | `stone_bridge.glb` | Cầu đá vòm cao 7 nhịp khối đá có thành lan can đá vững chãi | — | 2×1.5 |
| 6 | Hồ nước nhỏ | `small_pond.glb` | Hồ tròn viền 12 tảng đá cuội, lá sen xanh & hoa sen hồng | `anim_water` | 2×2 |
| 7 | Đài phun nước | `fountain.glb` | Đài phun đá 2 tầng với 4 vòi nước vòng cung sinh động | `anim_water` | 2×2 |
| 8 | Bờ suối | `stream_bank.glb` | Mô-đun dòng suối xanh viền 2 bờ cỏ & đá cuội | `anim_water` | 1×1 |
| 9 | Bến gỗ | `wooden_pier.glb` | Bến tàu gỗ 4 cọc trụ nâng 7 ván sàn vươn ra mặt nước | — | 2×1.5 |
| 10 | Ghế gỗ | `wood_chair.glb` | Ghế gỗ tựa lưng thanh lịch đồng bộ bàn gỗ ngoài trời | — | 1×1 |
| 11 | Bàn gỗ | `wood_table.glb` | Bàn gỗ sồi mặt dày bo tròn 4 chân vững chãi | — | 1.5×1 |
| 12 | Ô che nắng | `sun_umbrella.glb` | Ô dù bát giác vải san hô chân đá có chóp đồng thau | `anim_sway` | 1.5×1.5 |
| 13 | Xích đu | `swing_set.glb` | Xích đu khung gỗ chữ A dây thừng treo ghế màu san hô | `anim_sway` | 2×1.5 |
| 14 | Cột đèn | `lamp_post.glb` | Cột gỗ nông thôn vươn tay treo đèn lồng phát sáng | `anim_glow` | 1×1 |
| 15 | Đèn đường | `street_lamp.glb` | Trụ đèn gang cổ điển 2 bóng cầu phát sáng đối xứng | `anim_glow` | 1×1 |

### D. Trang trí sinh hoạt (`lifestyle/` — 12/12 hoàn thành)

| STT | Tên vật trang trí | Mã tệp `.glb` | Đặc trưng thiết kế 3D | Chuyển động | Ô đất |
| :-: | :--- | :--- | :--- | :--- | :-: |
| 1 | Nhà chim | `birdhouse.glb` | Nhà chim gỗ vàng mái ngói đặt trên trụ có chim xanh đậu cửa | `anim_bird` | 1×1 |
| 2 | Tổ chim | `bird_nest.glb` | Tổ cành cây tròn chứa 3 quả trứng xanh da trời 3D | `anim_bird` | 1×1 |
| 3 | Chuồng nhỏ trang trí | `decorative_pet_house.glb` | Nhà thú cưng tường kem mái ngói đỏ cửa vòm ấm cúng | — | 1.5×1.5 |
| 4 | Bàn picnic | `picnic_table.glb` | Bàn picnic gỗ liền 2 băng ghế trải khăn màu san hô | — | 1.5×1.5 |
| 5 | Ghế nghỉ | `park_bench.glb` | Ghế công viên khung sắt rèn uốn lượn & nan gỗ sồi | — | 1.5×1 |
| 6 | Hộp thư | `mailbox.glb` | Hộp thư trụ gỗ nắp tròn xanh trời kèm cần cờ báo đỏ | `anim_flag` | 1×1 |
| 7 | Đồng hồ | `farm_clock.glb` | Tháp đồng hồ gỗ mái ngói xám mặt trắng viền đồng có kim quay | `anim_hands` | 1×1 |
| 8 | Biển chỉ dẫn | `signpost.glb` | Cột gỗ gắn 2 bảng mũi tên gỗ lệch góc chỉ hướng | — | 1×1 |
| 9 | Cờ trang trí | `decorative_flag.glb` | Cột đồng thau đế đá treo lá cờ tam giác xanh bay nhẹ | `anim_flag` | 1×1 |
| 10 | Cối xay gió trang trí | `decorative_windmill.glb` | Cối xay gió vườn dáng thanh mảnh chóp đất nung, 4 cánh vàng | `anim_rotor` | 1.5×1.5 |
| 11 | Tượng động vật | `animal_statue.glb` | Tượng thỏ ngồi điêu khắc bằng đá sáng trên bệ vuông | — | 1×1 |
| 12 | Tượng trang trí nông trại | `farm_statue.glb` | Đài tưởng niệm mùa màng bệ đá 2 bậc nâng bó lúa vàng | — | 1×1 |

---

## 5. KIỂM ĐỊNH HOÀN TẤT & GHI CHÚ TRIỂN KHAI

- **Kiểm định kỹ thuật:** 60/60 tệp `.glb` vượt qua kiểm định Khronos glTF 2.0 (tổng dung lượng chưa nén `2.35 MB`), 100% căn đáy `y = 0.0`, 100% hướng pháp tuyến ra ngoài, không lỗi thiếu/thừa danh mục.
- **Tái sử dụng trên bản đồ:** Toàn bộ ô đường đi (`stone_path`, `dirt_path`, `wood_walkway`), hàng rào (`wood_fence`, `iron_fence`, `ornamental_hedge`) và bờ suối (`stream_bank`) có bề rộng chuẩn `1.0 m` để ghép nối khít nhau theo hệ thống tile-grid hoặc auto-tiling.
- **Hiệu ứng ngày/đêm (Phase 2):** Khi chuyển sang ban đêm, bật `emissiveIntensity` và gắn `PointLight` ấm (`#FFD27A`) vào các node `anim_glow` của `decorative_lantern`, `lamp_post`, `street_lamp` và `farm_gate`.
