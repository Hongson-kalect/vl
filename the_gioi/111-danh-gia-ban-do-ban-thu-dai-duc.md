# 111 — Đánh giá bản đồ bản thử Đại Dực (đóng vai người chơi mới)

Ngày 2026-12-04, `demo/index.html?dd=1`, 1280×800.
Phạm vi: ván mới ở Hạnh Lộ Trang, đi sang Đầm Hạnh Lộ, một chuyến dài Nguyệt Lý → Hạo Nhạc; xem Dực Kinh, Hạo Nhạc, Hắc Phong Trại, Rừng Thần Mộc bằng dịch chuyển thử nghiệm; đo đường và nội dung bằng JS. **Chưa** chơi nhiều tháng, chưa đánh trận. Chưa sửa gì.

## Được
- Nét thuỷ mặc đồng nhất; sương mù mở dần tạo muốn đi.
- Bấm nút thấy đường vẽ sẵn, km, số chặng, tinh lực.
- Dực Kinh chia 4 khu dễ tìm; sơn môn và rừng sâu có nền riêng, ra không khí.
- 29 nút, mức thu phóng giữa đọc được.

## Lỗi / khó dùng trên bản đồ lớn
1. Mức toàn cảnh (nút ⌂) chỉ còn một nút hiện tên (nút đang đứng); không thấy mạng đường.
2. Mức giữa: làng (T4) không vẽ nhưng đường tới làng vẫn vẽ → đường đứt vào khoảng trống.
3. Mức chi tiết: tên làng quê bị nhãn khác che rồi ẩn hẳn (`ui/ban_do_moi.js`, chỉ thử một vị trí nhãn).
4. Vùng thú bậc 0 và bậc 3 nhìn như nhau (cùng vòng đỏ); bảng chỉ ghi «nguy hiểm». Không có chú giải.
5. Chuyến 127 tinh lực: bấm là đi, tự sang tháng, trừ tiền ăn; bảng không nói «quá số tinh lực còn lại / mất một tháng». Đi xuyên Dực Kinh, tới nơi bị chặn ở cổng sơn môn.

## Bố cục thế giới (tinh lực tối đa của nhân vật thử: 130 / tháng)
| Làng | Bãi săn bậc 0 | Trấn gần nhất | Thành | Sơn môn / thế gia | Vùng thú bậc 1 | Số nút tới được ≤ 65 tl |
|---|---|---|---|---|---|---|
| Hạnh Lộ Trang | 8 | 26 | 67 | 9 | 75 | 8 |
| Thanh Lý Xóm | 8 | 20 | 57 | 14 | 139 | 8 |
| Nhạn Đài Thôn | 8 | 72 | 35 | 56 | 105 | 5 |
| Nguyệt Lý Thôn | 8 | 23 | 80 | 127 | 149 | 2 |

- Làng khởi đầu chọn ngẫu nhiên nhưng chênh rất lớn; Nguyệt Lý gần như bị cô lập.
- Chỉ **một** vùng thú bậc 1 (Rừng Thần Mộc), cách mọi làng 75–149 tl: từ bãi săn bậc 0 không có bậc kế tiếp ở gần.
- Hạnh Lộ Trang kề thẳng một vùng bậc 3 (nên từ nấc 11), 45 tl.

## Nội dung trong nút
- 414 địa điểm, 129 NPC, 219 sự kiện gắn nút.
- 4 vùng săn đầu game: 0 NPC, 0 sự kiện theo nút (chỉ cơ duyên lặp chung); màn đầu của vùng là nền trống với 4 biểu tượng; «Thác nước rửa tâm» nổ ở đầm.
- Vô Ảnh Các (hắc thị): 0 sự kiện theo nút.
- Làng có tới 19–20 địa điểm cho 6 NPC, nhiều văn phòng thế lực → làng không giống làng.
- Văn phòng Triều Đình / Huyền Ảnh Vệ nằm cả trong Hắc Phong Trại, Vô Ảnh Các (do danh sách thế lực của nút; chưa kiểm có đúng thiết kế không).
- Dực Kinh, làng, Hắc Phong Trại dùng nền đồng ruộng gần như nhau.

## Đề xuất thứ tự (chưa làm, chờ chốt)
1. Sửa hiển thị: nhãn / chấm làng, mức toàn cảnh, màu theo bậc vùng thú, chú giải.
2. Cảnh báo chuyến đi dài hơn tinh lực còn lại.
3. Cân bốn làng; thêm vùng bậc 1 gần làng.
4. Bản sắc: nền và sự kiện riêng cho 4 vùng săn; nền riêng cho kinh thành, hang ổ; rút văn phòng ở làng và hang ổ.
