# Phân tích dữ liệu thiết kế thế giới (2026-11-19)

Nguồn: 4 file xlsx trong thư mục này (19 sheet, ~290 KB chữ). Bản chữ trích ra ở `tools/anh/xlsx_dump/` (script `tools/anh/t128_xlsx_dump.py`). Phân tích dựa trên đọc nội dung + kiểm tra số liệu bằng script; chưa đối chiếu với toàn bộ `engine.js`.

## 1. Có gì (tóm tắt)
| Hạng mục | Số lượng | Ghi chú |
|---|---|---|
| Cảnh giới | 7 đại / 19 tiểu (nấc) | Phàm Phu, Ngoại Luyện, Nội Tức, Thông Mạch, Hóa Kình, Đại Tông Sư, Cực Cảnh; có bảng cơ chế, trang bị, chênh lệch sức mạnh |
| Chủng tộc | 5 | Nhân, Cự Cốt, Linh Nhĩ, Hải Du, Bán Huyết (kèm chỉ số cộng/trừ) |
| Hung thú | 7 bậc + 10 loài (bản 1) + 9 loài (bản 2) | hai danh sách khác nhau |
| Quốc gia | 7 + vùng đệm + cấm địa | ma trận quan hệ 7×7, 3 cặp khắc chế có giá mô phỏng |
| Điểm nút bản đồ | 39 | 4 loại: thành trì, thế gia, sơn môn, căn cứ ngầm/hoang dã |
| Thế lực | 25 nhỏ (TLN) + 25 trung (TGM) + 12 tổ chức xuyên quốc (TCX) + 20 "thế lực nhỏ" (FAC) | hai bộ "nhỏ" khác nhau |
| Thù hận | 6 cấp, ma trận lực lượng truy sát, giá mô phỏng, hệ quả khi diệt chi nhánh | |

## 2. Điểm mạnh
- **Cấu trúc đồ thị phẳng ngang hàng** (39 nút, không khoá cấp) đúng với hướng bản đồ nhiều thành; mỗi loại nút có luật, thuế, mức nguy hiểm, cách kiếm tiền — dùng trực tiếp làm "mẫu địa điểm".
- **Thế lực 4 tầng** (nhỏ → trung → tổ chức lớn → quốc gia) với quân số, cảnh giới, cơ chế báo thù: khớp ý tưởng sự kiện theo điều kiện và áp lực thế lực.
- **Hệ thù hận 6 cấp + chi phí mô phỏng tăng theo cấp (50 → 5.000 bạc)** gắn chặt vào cơ chế cốt lõi của game (trả bạc nhìn trước tương lai).
- **Chủng tộc/hung thú có hệ quả cơ chế rõ** (cân cốt, linh giác, môi trường sống, nguyên liệu rơi) — sẵn sàng làm bảng `race`, `beast`.
- **Cân bằng sức mạnh có ý đồ** ("1 Tông Sư chấp 5–10 Thông Mạch… nhưng vẫn thua quân đội"): có thể chuyển thành số mục tiêu để chạy mô phỏng kiểm.
- Tên riêng nhất quán (Thiết Lân 56 lần, Đại Dực 77, Vân Thủy 76… hầu như không biến thể). Dân số: cộng theo quốc gia ra ~74% nhân tộc, khớp bảng 70–75%.

## 3. Vấn đề cần quyết / sửa (xếp theo mức nghiêm trọng)
1. **Hai hệ cảnh giới mâu thuẫn.** Game đang dùng 14 cảnh giới kiểu phẩm (Dân thường → Cường tráng → Có chút võ nghệ → Vô phẩm → Cửu phẩm … Nhất phẩm → Tiên thiên) × 3 kỳ (Sơ/Trung/Hậu). Tài liệu dùng 7 đại / 19 nấc (số tiểu cảnh giới mỗi đại: 1-3-3-4-4-3-1, không đều). Phải chọn: (a) giữ 14×3 của game và coi 19 nấc là tên hiển thị gộp; hoặc (b) chuyển game sang 19 nấc. Mọi con số "Nấc a–b" trong 39 nút, thế lực, truy sát phụ thuộc quyết định này.
2. **Bản đồ bị đứt: cả quốc gia Vạn Diệp (5 nút: Thanh Diệp, Sương Mù, Linh Nhĩ, Vạn Độc, Đầm Lầy) không nối tới 34 nút còn lại** theo danh sách kết nối. Thêm 7 cặp kết nối chỉ ghi một chiều (vd Hắc Thị→Dực Kinh nhưng Dực Kinh không ghi lại; Vân Tiêu→3 nút). Chỉ 5 nút có toạ độ; còn lại chỉ có kề cận → chưa tính được thời gian đi đường (game cần km/giờ).
3. **Hai danh sách trùng nhau, khác nội dung:** hung thú (bản 1: Xích Lân Cự Mãng, Băng Phách Huyền Hùng… / bản 2: Thiết Bì Hắc Hùng, Xích Viêm Liệp Báo…); thế lực nhỏ (TLN: 25 thế lực địa phương / FAC: 20 danh môn kiểu Cái Bang, Nga Mi, Võ Đang); chỉ số chủng tộc (bản 1 chỉ lời, bản 2 có %). Cần chọn một bản làm chuẩn.
4. **Thanh Hà Thành (demo) không có trong 39 nút.** Cần định vị (gần Lạc Nhạn Trấn / vùng đệm?) và gắn với thế lực hiện có trong game (11 thế lực trong `data.js`).
5. **Chủng tộc con không nằm trong bảng 5 chủng:** Miêu Man, Võ Sĩ Đảo Quốc, Man Tộc, Dị Tộc Băng Nguyên, Nhân Tộc Khổ Tu/Tây Cương xuất hiện ở số liệu quốc gia nhưng không có chỉ số riêng.
6. **Thiếu số liệu thời gian và kinh tế nền:** thời gian đột phá mỗi cảnh giới, thọ mệnh theo cảnh giới, giá sinh hoạt hằng ngày, thu nhập theo nghề — game cần các số này để mô phỏng 1–2 năm. Giá mô phỏng (3.000–90.000 bạc) lớn hơn nhiều so với bạc ban đầu (150) mà chưa có đường cong thu nhập nối hai đầu.
7. **Thù hận cấp 5–6 dễ thành "vòng xoáy chết":** không thuê trọ, bị tập kích mỗi 12 giờ/6 giờ, mà thoát hiểm lại tốn 1.500–5.000 bạc/lần. Nên có van an toàn (vùng không truy sát, hết hạn theo thời gian, nộp phạt).
8. **Quy mô quá lớn so với một ván 1–2 năm:** 7 nước, 39 nút, ~82 thế lực, ~19 loài thú. Nên cắt lát dọc (mục 5).
9. **Tên và bản quyền cần rà trước khi phát hành:** có tên nhân vật/chiêu thức lấy từ truyện Kim Dung (Kha Trấn Ác, Diệt Tuyệt Sư Thái, Giáng Long Thập Bát Chưởng, Đả Cẩu Bổng…); tên môn phái thật (Thiếu Lâm, Võ Đang, Nga Mi, Tung Sơn) thì dùng chung được. "Thánh Thành Luân Đôn" (London) lạc phong cách.

## 4. Đối chiếu với game hiện có
- 14 cảnh giới × 3 kỳ, 11 thế lực, 90→69 role trang phục, 39 nút ↔ 1 thành: cần bảng ánh xạ (xem mục 5 bước 2).
- Hệ trang phục theo `role × tuổi × giới` + lớp phụ kiện lưng + (sau này) chủng tộc/yêu thú: bảng chủng tộc/hung thú trong tài liệu cho biết loại chi tiết cần vẽ (sừng, tai, vây, đuôi…).

## 5. Đề xuất bước tiếp (thu hẹp)
1. Chốt hệ cảnh giới (mục 3.1) — quyết định lớn nhất.
2. Chuyển 4 file xlsx thành JSON có id: `nodes`, `factions` (gộp 4 tầng), `races`, `beasts`, `countries`, `hostility` — kèm kiểm tra tự động (liên thông, hai chiều, khoá ngoại).
3. Cắt lát dọc cho bản demo mở rộng: **Đại Dực** (7 nút) + Khuyết Môn (vùng đệm) + Thanh Hà làm nút địa phương; ~12 thế lực; 3–4 hung thú; 2–3 chủng tộc (Nhân, Cự Cốt, Bán Huyết). Các quốc gia khác để cấu hình, chưa dựng.
4. Chạy mô phỏng không giao diện kiểm các bảng "chấp/chênh lệch sức mạnh" và đường cong bạc trước khi vẽ thêm.
