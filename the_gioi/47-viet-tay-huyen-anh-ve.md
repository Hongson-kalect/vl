# Chuỗi viết tay thứ hai: Huyền Ảnh Vệ & Ngân Hình Môn (C0-01) — 2026-11-20

> Cùng cách làm với 46: truyện riêng cho một thế lực, đồ thị nhánh thật, chức vụ chứ không tên người. Dữ liệu: `du_lieu/co_duyen_viet_tay_the_luc.json` (chung với Triều Đình; sinh bởi `tools/anh/t173_viet_tay_huyen_anh_ve.py`, dùng thư viện `t172lib_viet_tay.py`). **[ĐỀ XUẤT]** toàn bộ, chưa duyệt.

## 1. Chất riêng của Huyền Ảnh Vệ & Ngân Hình Môn
Triều Đình (46) xoay quanh **tranh quyền**. Huyền Ảnh Vệ & Ngân Hình Môn xoay quanh **luật, lệnh và lương tâm**: thế lực chấp pháp 30.000 người, theo doc 17 **theo chỉ thị Tu Chân giới** và thanh lọc người nghe "mệnh lệnh" (DK-10). Câu hỏi xuyên suốt: **thi hành lệnh mà mình không tin nguồn gốc hay không**. Dùng đúng chức vụ của thế lực: Đô Đốc Trấn Quốc, Chỉ Huy Đồng Tri, Thần Bộ (Ngân Hình Môn), Bắc Trấn Phủ Ty Trấn Phủ Sứ (Chiếu Ngục), Nam Trấn Phủ Ty Trấn Phủ Sứ (tình báo), Thiên Hộ, Kim Bài Bộ Đầu, Tiểu Kỳ, Cẩm Y Lực Sĩ; địa điểm: Ngân Hình Môn Tổng Nha, Chiếu Ngục, Nam Trấn Phủ Ty, Phòng Đô Đốc.

## 2. Sáu chuỗi
| Mã | Tên | Loại | Nấc | Bước | Lựa chọn | Nội dung |
|---|---|---|---|---|---|---|
| `VT-C0-01-01` | Lệnh trên của Huyền Ảnh Vệ & Ngân Hình Môn | thành viên | 10–15 | 17 | 5 chỗ / 16 lựa chọn | Lệnh thanh lọc mang con dấu lạ không phải của Đô Đốc. Bốn nhánh: thi hành (bắt một lão nông vô tội), điều tra con dấu (Nam Trấn Phủ Ty, trạm đưa lệnh), hỏi thẳng Đô Đốc, báo Thần Bộ. Hội tụ ở Chiếu Ngục: tiếp tục / đình chỉ / phá danh sách |
| `VT-C0-01-02` | Án oan nơi Chiếu Ngục | thành viên | 8–12 | 9 | 3 / 9 | Hồ sơ thông địch có thư giả; ép cung, cho thời gian, lén thả, điều tra Thiên Hộ làm giả, tống tiền |
| `VT-C0-01-03` | Lệnh truy nã của Ngân Hình Môn | bất kỳ | 6–11 | 6 | 1 / 4 | Truy nã một tên trộm lương nuôi cả làng; bắt, thả, giết hoặc bắt rồi xin xử nhẹ (nối 37 §1) |
| `VT-C0-01-04` | Mật thám trá hình của Huyền Ảnh Vệ & Ngân Hình Môn | người ngoài | 12–15 | 7 | 2 / 7 | Nam Trấn Phủ Ty tuyển người ngoài theo dõi Khất Hành Bang / Càn Khôn Đạo Minh; báo thật, báo sai, báo trước cho mục tiêu, bán tin |
| `VT-C0-01-05` | Thần Bộ tách môn khỏi Huyền Ảnh Vệ & Ngân Hình Môn | thành viên (đỉnh cao) | 14–16 | 12 | 3 / 9 | Thần Bộ muốn tách Ngân Hình Môn; Đô Đốc muốn trấn áp; bạn giúp, trấn áp hoặc làm trung gian; có thể **chia thế lực làm hai** (`tach_the_luc`) |
| `VT-C0-01-06` | Lá thư của người lính Huyền Ảnh Vệ | bất kỳ | 3–7 | 6 | 1 / 3 | Nhân văn cấp thấp: người lính (người lớn) nhờ chuyển thư và bạc cho mẹ; dòng cảnh báo trong thư; giữ lời hay giúp làng tránh kiểm đinh |
Tổng: 57 bước, 15 chỗ lựa chọn, 48 lựa chọn.

## 3. Điểm mới so với 46
- **Thế lực tách đôi:** loại thưởng mới `tach_the_luc` ở chuỗi 05. Cần mô phỏng xử lý (tách phân đà, chức vụ).
- **Chuỗi nhân văn** (06) có giọng dịu hơn: không tả Huyền Ảnh Vệ toàn kẻ xấu, tránh "thế lực ác tuyệt đối".
- **Cấp thấp có chuyện:** nấc 3–7 (06), 6–11 (03), 8–12 (02), nên Huyền Ảnh Vệ không chỉ dành cho người nấc cao.
- **Quan hệ thật:** Huyền Ảnh Vệ (chính thế lực), Càn Khôn Đạo Minh (C1-01), Khất Hành Bang (C2-03), Triều Đình (C0-02, qua việc bắt dân theo lệnh).

## 4. Kiểm tra
- Đồ thị nhánh hợp lệ: 0 `tiep` sai, 0 bước không tới được, mọi chuỗi có kết thúc `END`.
- 101 mã dấu ấn hợp lệ (chỉ chữ thường, số, gạch dưới); **0 rò tên người** (thủ lĩnh "Tiêu Phá Quân" không xuất hiện).
- Nối vào tạo ván: `bake_vt` thêm cả 11 chuỗi viết tay (5 Triều Đình + 6 Huyền Ảnh Vệ) vào mọi ván khi thế lực còn tồn tại; mỗi ván 505–535 sự kiện; độ phủ nấc không đổi (≥ 5 mỗi nấc, 0 ô trống trong 144 ô (nước, nấc)).

## 5. Điểm cần bạn xem và câu hỏi
1. **Nguồn gốc con dấu lạ:** tôi không nói rõ ai ra lệnh (có thể là Tu Chân giới, doc 15/17). Giữ mơ hồ, hay muốn lộ một tuyến sau?
2. **`tach_the_luc` (thưởng mới):** chia Huyền Ảnh Vệ & Ngân Hình Môn thành hai thế lực nhỏ có hợp lý không (vì thế lực có 30.000 người, hiện chỉ có một mã C0-01)?
3. **Thần Bộ có bị phế (`ke_vi`)** trong ba nhánh khác nhau; có muốn ghi rõ NPC nào thay thế (hay để mô phỏng chọn theo 37 §3)?
4. **Thế lực viết tay tiếp theo:** Hội Tù Trưởng Vạn Diệp (C0-07, nội chiến bản tộc) hay Huyền Phủ Võ Sĩ Đoàn (C0-08, chư hầu võ sĩ đạo)?
