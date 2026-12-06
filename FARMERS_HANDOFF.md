# Farmers Core 2.1.0 — Core & Asset Completion

Bản cập nhật thực hiện trực tiếp trên farmers-core.zip được cung cấp. Giữ HTML5 Canvas 2D Isometric, ES Modules, tên Farmers và khóa lưu `farmers_core_save_v2`. Không tích hợp game engine mới.

## Những thay đổi đã thực hiện

- Đậu nành và mía có 5 đường dẫn trạng thái, gồm 4 hình sinh trưởng riêng và hình đất đã gieo dùng chung trước khi mầm xuất hiện. Không còn lấy hình cà rốt hoặc ngô thay thế.
- Sửa phần thừa ở sprite đất lúa mì; thêm đất trống độc lập. Mỗi ô trồng được vẽ đúng một sprite chứa đất; tỷ lệ hiển thị dựa trên bề rộng đất và anchor ước tính từ ảnh.
- Bộ địa hình phẳng 2:1 lấy texture từ asset cũ: 4 biến thể cỏ, 16 kết nối đường, 8 khung texture nước thuần và 1 bờ sông. Không dùng lại các ô nước có viền cỏ cho toàn dòng sông.
- Hai chuồng gà/bò có ảnh phía sau và hàng rào trước bổ sung, vẽ theo thứ tự. Đây là tách lớp từ ảnh hiện hữu chứ chưa phải thiết kế lại từng cấu kiện.
- Tách riêng NPC người bán hàng `characters/vendor.png`; lưu cũ được chuyển sprite theo vai trò.
- Icon riêng cho bánh mì, kem, bơ, phô mai, đường trắng, đường nâu, thịt xông khói, len. Các icon chưa có art riêng được ghi ở mục còn thiếu.
- Bổ sung 4 khu nuôi: cá rô phi, cá da trơn, tôm, cua (cấp 7–10). Ao bắt đầu rỗng; mua/thả giống → cho ăn → sinh trưởng theo timestamp → thu hoạch và loại con đã thu khỏi ao. Kho đầy không mất vật phẩm.
- Máy thức ăn có công thức thức ăn thủy sản. Thêm máy xay ngũ cốc (bột mì) và máy chế biến mật (mật đóng lọ), có giá, cấp, công thức và hàng đợi thật. Các thiết bị khác của Asset Pack 02 được lưu trên đĩa, chưa kích hoạt.
- Đơn hàng mới chỉ yêu cầu sản phẩm đã mở khóa và có nguồn cung hoặc đang có trong kho.
- Dùng các frame trích từ sheet gà/bò đã có để chia trạng thái; không coi sheet hỗn hợp là chu kỳ đi bộ. Bỏ co giãn máy và nảy toàn thân NPC/xe. NPC thiếu animation vẫn dùng sprite tĩnh khi đổi vị trí.
- Giới hạn tuyến xe/thuyền trong phạm vi bản đồ, bổ sung kiểm tra ảnh tải lỗi, chỉnh xử lý pointercancel/pinch, lưu khi ẩn/đóng trang. Service worker chỉ dọn cache Farmers cũ nếu được đăng ký, không giả lập hỗ trợ PWA offline.

## Kiểm thử thực tế đã thực hiện

- Node.js `node --check` cho các module JavaScript.
- `node tests/core-regression.mjs`: 13/13 đạt. Chi tiết xem `TEST_RESULTS.json`.
- Kiểm tra đường dẫn, chữ ký PNG, kích thước frame, các giao dịch và thứ tự gọi vẽ với Canvas mock.
- Trình duyệt Chromium local bị `ERR_BLOCKED_BY_ADMINISTRATOR`. Chưa kiểm thử hình ảnh live, FPS, thao tác cảm ứng hoặc phát hành GitHub Pages. Không sử dụng preview giả làm ảnh gameplay thực tế.

## Phần còn thiếu / không đánh dấu hoàn thành

1. 8 cây mở rộng (khoai tây, cà chua, dâu tây, bí ngô, bắp cải, dưa chuột, ớt, đậu phộng) đã có sprite chín từ Pack 02 (`*_expansion_ripe.png`), chưa có bốn trạng thái trước thu hoạch riêng nên chưa kích hoạt. Lúa mì, ngô, cà rốt, đậu nành và mía là 5 cây đang hoạt động.
2. Chưa có animation chân tay đầy đủ cho 9 NPC, cừu, chó, mèo, vịt, ong, cá/tôm/cua; xe quay bánh, thuyền hoạt động, máy móc, các hướng nhìn còn thiếu. Bốn sheet mới chỉ là trích xuất các nhóm pose từ ảnh đã có; không phải 4 animation độc lập được vẽ mới hoàn chỉnh.
3. Icon trứng, sữa, các loại thức ăn, bánh ngô, bánh cà rốt, bánh mật ong, siro, sáp ong, bột mì, mật đóng lọ và một số vật liệu còn dùng sprite/biểu tượng hiện có. Cần tạo art riêng.
4. Chuồng mới chỉ tách front/back bằng mask; cần duyệt mỹ thuật, tách nền/mái/máng/cổng nếu cần. Ao dùng một mẫu pond chung; các loài còn thiếu sprite hướng và bơi.
5. 8 máy/thiết bị mở rộng còn lại chỉ được cung cấp asset tĩnh, chưa kích hoạt logic; không đưa nút giả vào cửa hàng.
6. Anchor, tỷ lệ, chuyển tiếp bờ sông/đường và viền sprite cần kiểm tra trên thiết bị. Pathfinding NPC còn dựa tuyến waypoint, chưa phải hệ thống tránh vật cản hoàn chỉnh.
7. Google/Supabase vẫn là adapter local có điểm nối cấu hình; chưa triển khai xác thực/dữ liệu trực tuyến thật hoặc RLS.

## Cách tích hợp / yêu cầu AI lập trình

- Sao lưu repo và xuất JSON tiến trình trước khi cập nhật. Giải nén vào một thư mục riêng, kiểm tra các file thay đổi, rồi merge vào nhánh thử nghiệm. Không xóa `.git`, cấu hình deployment hoặc bí mật dự án.
- Tại thư mục chứa index.html, chạy `python -m http.server 8000`, mở `http://localhost:8000`. ES Modules cần HTTP, không đảm bảo chạy khi mở file:// trực tiếp.
- Chạy `node tests/core-regression.mjs`. Kiểm tra trình duyệt thật ở màn hình ngang/mobile và chụp ảnh từ game đang chạy.
- Giữ nguyên key lưu hiện tại, không reset tiến trình. Dùng PNG và metadata cung cấp; không tự vẽ hình khối/emoji thay cho asset thiếu. Chỉ kích hoạt nội dung khi có đủ đồ họa, logic, kiểm thử.
- Không báo hoàn thành tất cả animation hoặc 13 cây nếu chưa bổ sung phần còn thiếu.

Tên game: Farmers.

## 3.0.1 — Gieo và thu hoạch bằng liềm
- Chạm ô trống để mở giống, giữ kéo giống qua mặt đất; chạm cây chín để mở liềm, giữ kéo qua các ô chín. Nhấn công cụ đơn thuần không thực hiện giao dịch.
- Mỗi ô gieo tiêu hao một nông sản trong Silo; thu hoạch trả hai. Không tự mua giống bằng xu. Có nút mua giống riêng khi hết (phương án dự phòng local của Farmers).
- Giữ nguyên thời gian sinh trưởng, cấp độ và khóa lưu từ 3.0.0.
- Kéo nhanh được lấy mẫu dọc đoạn di chuyển, bỏ qua ô không hợp lệ và chống lặp.
- PNG liềm mới được vẽ vector rồi raster hóa; không dùng emoji.
- Node regression 13/13; farming-drag 6/6 dùng mock DOM, kiểm tra logic và sự kiện. Test renderer gốc thất bại do kiểm tra sprite đường tùy chỉnh khi danh sách đường trống; bổ sung fixture đường tùy chỉnh cho đúng mục tiêu test.
- Chromium mở được nhưng navigation bị ERR_BLOCKED_BY_ADMINISTRATOR; chưa nghiệm thu browser/mobile thật.
- Chạy bằng HTTP static server hoặc GitHub Pages; không mở index.html qua file://.
