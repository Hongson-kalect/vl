# Mỏ, truyền tống, tag bị bắt, chức vụ đặc thù — 2026-11-20

> Chốt các việc kĩ thuật còn lại của 36 §8 và 37 §6. **[CHỐT]** = lời người dùng; **[Ý HIỂU]** = tôi diễn giải, cần xác nhận. Số tham khảo.

## 1. Mỏ tự sinh — [CHỐT]
- **Mỏ mới sinh ra mỗi khi một mỏ đã dùng hết 2/3 trữ lượng.**
- Vị trí **random trong quốc gia** (của mỏ vừa cạn), **loại random**, **độ lớn random** (độ lớn quyết trữ lượng và min/max người khai thác theo 36 §4.3).
- Hệ quả: không cần bảng mỏ cố định cho 48 nút; chỉ cần **bảng mỏ khởi đầu** (sinh theo seed khi tạo thế giới) và bảng **loại mỏ → nguyên liệu** (từ `nguyen_lieu.json`, nhóm khoáng, dược liệu mỏ). Tổng số mỏ giữ ổn định: mỗi mỏ cạn 2/3 thì có đúng một mỏ mới.
- [Ý HIỂU] Mỏ cũ vẫn còn 1/3 trữ lượng cho tới hết; mỏ mới sinh dựa theo seed game để lặp được.

## 2. Truyền tống — [CHỐT]
- **Tổ chức cấp 1, 2, 3 đều có trận truyền tống; cấp 4 không có.** [Ý HIỂU] "cấp 1, 2, 3" = tầng C1–C3; C0 (triều đình, liên minh lớn) cũng có vì lớn hơn C1 (cần xác nhận).
- **Bỏ random** (không xác suất theo tầng): thế lực thuộc tầng có thì có.
- **Không thể tạo mới.** Coi là **đồ tu chân giới để lại**: người chơi và sự kiện không dựng thêm cổng được.
- **Bỏ phù lục / phù dịch chuyển.** Truyền tống là cơ chế của tu chân giới, không chế được, không bán. [Ý HIỂU] "phù lục" = phù dịch chuyển; phù khác (công kích, hộ thể, tăng tốc, giải khống) giữ nguyên.
- Việc dữ liệu: gắn cờ `co_truyen_tong` cho mỗi thế lực theo tầng. Chưa cần công thức phù dịch chuyển (đã bỏ).

## 3. Tag "bị bắt" — [CHỐT, nối với 37 §1]
- Thêm tag **bị bắt** (trạng thái có đồng hồ):
  - Sau khi bị **đánh bại** trong nhiệm vụ treo thưởng: bị bắt giữ ở trạng thái **trọng thương**, **2 ngày** để giao nộp; quá 2 ngày không giao thì thoát.
  - Giao nộp: **bị giam 2 ngày** (khoá thao tác như đang chữa thương). Người làm nhiệm vụ nhận tiền thưởng và **một chút hảo cảm khu vực**.
- Khi có tag bị bắt, trọng số tag chọn hành động (33 §2) cho NPC tự động rơi vào "chờ / thoát", không đi làm việc khác.
- Không thêm role tù nhân (37 §1.3).

## 4. Chức vụ theo thế lực — đã có khung, thêm chức vụ đặc thù
- **Đã có** (08, `chuc_vu_mau.json` 24 mẫu lĩnh vực, `chuc_vu_the_luc.json` 99 thế lực, 7 cấp, nấc theo thủ lĩnh, NPC cấp 1–5 cố ý tạo). Mỗi chức vụ gắn một NPC thân phận (33 §3).
- **[CHỐT] Một số thế lực có chức vụ ngoài mặc định**, ví dụ chùa lớn có **Thập Nhị La Hán**, hoàng triều/nha phủ có **Tứ Bổ Đầu**.
- Hiện trạng: `C0-01` (Huyền Ảnh Vệ & Ngân Hình Môn) đã có chức vụ riêng (Thần Bộ, Chiếu Ngục, Thiên Hộ...); phái Phật có "Thủ Tọa La Hán Đường" nhưng **chưa có 12 La Hán** và chưa có **Tứ Bổ Đầu**.
- Quy ước thêm: trường `chuc_vu_dac_thu` cho từng thế lực, cùng cấu trúc với chức vụ thường (cap, vai_tro, nac, min, max). Chưa viết dữ liệu cụ thể (việc sau, cần danh sách thế lực nào có gì).
- **Tổ chức ám sát / áo đen** đã có: lĩnh vực `ma_giao_sat_thu` (6 thế lực; có Sát Thủ Đường Chủ, Sát Thủ Tinh Anh), `sat_thu_mat_dao` (1), `tinh_bao` (2: Thiên Nhĩ Các, U Minh Đảo).

## 5. Trang phục áo đen, bịt mặt
- **Áo đen đã có**: `m19` Hắc y bó sát (dạ hành, nữ) và `g04` Nữ thích khách hắc y xẻ eo (g04 thuộc nhóm g bị cấm ghép với mặt trẻ), `n07` áo đen đao phủ/hộ pháp (nam).
- **Bịt mặt chưa có**: không có khăn che mặt hay mặt nạ trong `outfit_lib`; khăn hiện có chỉ khăn vắt vai, khăn nho. Sát thủ nam cũng thiếu bộ hắc y riêng.
- Việc sau (nếu cần): làm **lớp phụ kiện che mặt** (khăn bịt mặt, mặt nạ) ghép lên mặt như lớp trang sức, và 1–2 bộ hắc y nam. Chưa làm.

## 6. Việc còn lại
- Thôn ẩn: [CHỐT] thuộc **nhiệm vụ cơ duyên**, sinh ra bởi sự kiện, **không tự sinh và không phát hiện ra**. Rà 12, 13, 14, 14a, 18 để sửa chỗ còn mô tả như dân cư sinh sẵn.
- Xác nhận 2 chỗ [Ý HIỂU] ở §2.
