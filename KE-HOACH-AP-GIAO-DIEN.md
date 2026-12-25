# Quy trình áp giao diện vào game

Nguồn: mẫu đã duyệt `demo/xem/mau_giao_dien.html` (mở không tham số) và `the_gioi/190-dac-ta-giao-dien.md` §4.0, §5, §10, §11. Mẫu khác đặc tả thì theo mẫu rồi sửa đặc tả trong cùng commit.

## 1. Vòng làm của một bước (mỗi bước một màn)

1. **Đối chiếu:** chụp màn đó ở mẫu và ở game (812×375, 1280×800). Lập bảng: giống, khác, mẫu có mà game không có dữ liệu, game có mà mẫu không vẽ.
2. **Hỏi khi lệch:** game có chức năng mà mẫu không có chỗ, hoặc mẫu có thứ game chưa có luật → hỏi người dùng, không tự bỏ, không tự thêm cơ chế.
3. **Code:** chỉ sửa phần vẽ (`demo/ui/`), không đụng luật trong `demo/he/`. Giữ `?gd=cu` chạy được.
4. **Kiểm:** đạt đủ mục §3.
5. **Ghi:** `test_case/giao_dien.md`, `CO-CHE-GAME.md` mục 17, cảnh mới trong `demo/canh_thu.js`, một dòng `TODO.md`, bảng §2.
6. **Commit, push, gửi hình** cũ và mới cho người dùng. Người dùng duyệt mới sang bước kế.

## 2. Thứ tự và tiến độ

| Bước | Nội dung | File chính | Đạt khi | Tình trạng |
|---|---|---|---|---|
| A0 | Khung màn chính, giấy ngà | `gd.js`, `gd.css` | Nút, chỉ số, «Sang tháng» đúng chỗ; bot không lỗi | ✅ chờ người dùng xem |
| A1 | Khung theo điểm ảnh thật, hai cỡ (điện thoại, máy tính); bỏ co giãn 1280×720 | `khung.js`, `gd.js`, `the.css` | Đ1–Đ3 ở khung và nút | ✅ `gd.js`, `gd.css`; chờ người dùng xem. Phần trong cảnh (tên nhà, mũi tên) vẫn co giãn, thuộc A2 |
| A2 | Phố chính và trong nhà: nhãn số người viền xanh/đỏ, mảng tab, hộp hành động, nhật ký | `canh.js`, `hub.js`, `noi_canh.js` | K1–K4; nút không đè nhà | ◐ chữ cảnh, chấm số viền, tab, nhật ký. Chưa: ca K1–K4; nhà còn nằm dưới hai cột nút |
| A3 | Hộp thoại | `hoi_thoai.js` | Chọn được mọi nhánh ở cả hai cỡ | ◐ cất HUD, nút ≥ 44. Chưa thử hết nhánh |
| A4 | Hồ sơ, túi đồ, kĩ năng, cửa hàng | `ngan_keo.js`, `he_ui.js` | K7; mua, đeo, vận chạy được | ◐ ô trang bị có icon, hai cột, hồ sơ gọn. Chưa làm bố cục hồ sơ / túi như mẫu; cửa hàng chưa xem |
| A5 | Bản đồ: chấm số viền xanh/đỏ, chân dung nhỏ, lùi góc nhìn | `ban_do_o.js`, `ban_do_moi.js` | Địa danh không nằm dưới thanh chỉ số | ◐ phủ màn, chân dung nhỏ, chú giải thu. Chưa lùi góc nhìn; game không có chấm số người trên bản đồ |
| A6 | Trận: nền giấy, vòng dưới chân, bảng đáy | `tran_ui.js` | Trận chạy hết, xem lại đúng | ◐ nền giấy, nút. Chưa có hình người và vòng dưới chân (màn trận của game chỉ có chữ) |
| A7 | Màn đầu, sổ, mô phỏng, trò nhỏ | `ngan_keo.js`, `thu_thach_ui.js`, `start.js` | K8–K10 | ◐ màn đầu; sổ, mô phỏng đo đạt. Chưa xem trò nhỏ |
| A8 | Thử điện thoại thật, tai thỏ, nút Quay lại; rồi xoá đường cũ | — | Đ1–Đ4 trên máy thật | ⬜ |

A1 phải xong trước A2–A7, vì làm màn trên khung co giãn thì phải làm lại. Đây là chỗ khác `190` §10: đặc tả chia theo chức năng (U1–U9), bảng này chia theo màn đã duyệt trên mẫu; phần đổi luật hoặc đường đi của U2, U3, U6, U7 (danh sách Việc, năm nút, trò nhỏ mới) **chưa gộp vào đây**, cần người dùng quyết riêng.

## 3. Điều kiện đạt của mọi bước

- Không lỗi JS; bot `index.html?bot=7&kieu=khon&ngay=60&buoc=1200&tre=1` chạy hết, `BOT_KQ.loi` rỗng.
- 812×375, 800×360, 1280×800: chữ ≥ 11 px thật, không phần tử bấm được bị che ở tâm. Chỗ chạm ≥ 44 px, **trừ chỗ người dùng đã chốt nhỏ hơn** (nút hồ sơ 30 px).
- `?gd=cu` vẫn như trước.
- `node tools/test/kiem_co_che.js` đạt.

## 4. Đã chốt trên mẫu (không bàn lại)

Màu nấc 3; bỏ khung quanh nút hai bên, chỉ số, tên nhà; chữ không nền viền 1 px sắc; thanh viền mảnh, sát mép dưới; tab đang chọn tô đậm, gạch ngăn; số người trên nhà và bản đồ là chấm nhỏ mờ, xanh = có người quen, đỏ = có thù; icon hành động nét mực; chân dung tan mép.

## 5. Còn chờ quyết

- Đám vừa có người quen vừa có thù: đề xuất viền đỏ.
- Nút tạm dừng, «Bỏ chạy» trong trận và dòng mục tiêu đang theo: là thứ mới, chưa duyệt.
