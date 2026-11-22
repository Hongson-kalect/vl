# Thử nghiệm lớp địa tầng thấp: Đại Dực (sinh bởi t144_dai_chu_pilot.py)

> **Cập nhật 2026-11-21:** đã **bỏ lớp thôn ẩn sinh sẵn** (37 §4, 38; xoá `thon_an_uoc`/`thon_an_tong` khỏi dữ liệu). Chỗ nào dưới đây nói về thôn ẩn là bản cũ; chỉ còn chuỗi cơ duyên `KD-N11` sinh thôn khi gặp sự kiện.

> **Dữ liệu sinh tự động để thử** (seed 144), chưa duyệt. Dữ liệu: `du_lieu/dai_chu_khu.json` (khu, thế lực địa phương, chi đà), `du_lieu/nghe_ngong_mau.json`. Tên khu và thế lực chỉ là tên tạm.

## 1. Đã sinh

| Địa tầng | Chỉ tiêu | Có | Ghi chú |
|---|---|---|---|
| T1 trung tâm | 3 | 3 | nút có sẵn (Dực Kinh, Hạo Nhạc Kiếm Phái, Thiền Sơn Tự) |
| T2 thành | 8 | 8 | 6 nút có sẵn + 2 sinh thêm |
| T3 trấn | 12 | 12 | sinh |
| T4 thôn | 30 | 30 | sinh |
| KDB (khu đặc biệt) | — | 3 | nút có sẵn (Vô Ảnh Các, Hắc Phong Trại, Khuyết Môn Tử Vong Cốc) |

- **44 thế lực địa phương** (chủ khu, trần thấp): theo loại: doi_san 9, lang_nhan 6, gia_toc 5, lo_ren 5, tieu_gia_toc 5, vo_quan 3, bang_hoi 3, nhom_nho 3, y_quan 3, mon_phai 1, dai_gia_toc 1. Nấc thủ lĩnh: T4 2–7, T3 6–11, T2 mới 10–14.
- **39 chi đà / điểm liên lạc** của thế lực lớn: Phân đà T2 6, Chi đà T3 12, Điểm liên lạc T4 21. Nhiều nhất: Huyền Ảnh Vệ & Ngân Hình Môn (6), Triều Đình Đại Dực (Lục Bộ & Cấm Quân) (5), Cổ Thần Minh (5), Cửu Châu Thương Minh (4), Thiên Lang Minh (3).
- **Trần nấc cục bộ:** đà chủ chi đà/điểm liên lạc bị trần theo địa tầng (T2 ≤ 13, T3 ≤ 9, T4 ≤ 5) và **không vượt nấc chủ khu**, dù tổ chức mẹ là C1 nấc 18. Đây là phần trả lời lo ngại "người chơi khó đắc tội nổi vì trần quá cao".
- **Thôn ẩn:** 70 thôn không đặt tên (tháp lý thuyết 100 T4 − 30 có tên), gắn vào trấn/thành mẹ theo dân số (`thon_an_uoc`); sinh nội dung khi người chơi đến (nguyên tắc ở `13`, mục 7).
- Bản đồ: mỗi khu có toạ độ gần khu cha (T4 → T3/T2, T3 → T2, T2 → T1); chưa có đường nối chi tiết cho T3/T4 (đi theo quan hệ khu cha).

## 2. Trần thế lực và khả năng đắc tội (trước và sau)

Trả lời "99 thế lực có trần khác nhau không": **có**, nhưng nghiêng về lớn. Trần nấc thủ lĩnh theo tầng (dữ liệu hiện có): C4 5–7, C3 9–15, C2 13–18, C1 17–18, C0 15–16. Trong 88 thế lực có ghi nấc thủ lĩnh, chỉ 26 có thủ lĩnh ≤ nấc 9 còn 51 có thủ lĩnh ≥ 13; 38/99 thế lực thuộc C0–C2.

**Số "đối tượng đắc tội được" ở Đại Dực** (phân đà hoặc thế lực địa phương có trần cục bộ ≤ nấc người chơi + 2) và **số khu tương đối an toàn** ở Đại Dực:

| Nấc người chơi | Đối tượng đắc tội được (trước) | (sau) | Khu tương đối an toàn (trước) | (sau) |
|---|---|---|---|---|
| 1 | 0 | 30 | 0 | 19 |
| 2 | 0 | 39 | 0 | 26 |
| 3 | 2 | 51 | 0 | 29 |
| 5 | 5 | 64 | 0 | 34 |
| 8 | 18 | 96 | 0 | 43 |
| 11 | 70 | 152 | 8 | 52 |

Hiểu: trước khi có lớp thấp, người chơi nấc ≤ 5 ở Đại Dực gần như không có khu an toàn và ít đối tượng để "đắc tội cỡ nhỏ"; sau khi thêm lớp thấp có chỗ phát triển và có thể gây thù ở mức nhỏ.

**Chưa áp:** giảm trần một số thế lực lớn (đề xuất ở `13`, mục 5.1) vì cần bạn duyệt. Với lớp thấp mới, giảm trần có thể không cần thiết cho Đại Dực; thử rồi quyết.

## 3. Nghe ngóng về thế lực (mẫu)

Người chơi hỏi sẽ nhận được thông tin về *cấu trúc* thế lực: có phân đà ở đâu, người đứng đầu khoảng nấc nào. Có thể sai hoặc thiếu theo nguồn. Tên phân đà = tên chính + hạng + vị trí ("Thiên Ngoại Lâu – Chi đà Thanh Hà"). Đánh dấu ✓/✗ chỉ để kiểm tra, người chơi không thấy.

| Nguồn | Phủ sóng | Chính xác | Sai số trần | Bịa thêm |
|---|---|---|---|---|
| Khất Hành Bang | 60% | 75% | ±2 nấc | 10% |
| Tửu quán địa phương | 30% | 85% | ±3 nấc | 5% |
| Thiên Nhĩ Các | 90% | 95% | ±1 nấc | 2% |

### Thiên Ngoại Lâu

**Khất Hành Bang:**
- ✗ Thiên Ngoại Lâu có tổng đàn / bản doanh ở Hạo Nhạc Kiếm Phái
- ✓ người đứng đầu Thiên Ngoại Lâu khoảng nấc 17–19

**Tửu quán địa phương:**
- ✗ Thiên Ngoại Lâu có tổng đàn / bản doanh ở Thiền Sơn Tự
- ✓ Thiên Ngoại Lâu có tổng đàn / bản doanh ở Khuyết Môn Tử Vong Cốc
- ✓ Thiên Ngoại Lâu có tổng đàn / bản doanh ở Hạc Dương Cổ Thành
- ✓ người đứng đầu Thiên Ngoại Lâu khoảng nấc 15–18

**Thiên Nhĩ Các:**
- ✓ Thiên Ngoại Lâu có phân đà ở Hạnh Phố Thành
- ✓ Thiên Ngoại Lâu có tổng đàn / bản doanh ở Dực Kinh Hoàng Thành
- ✓ Thiên Ngoại Lâu có tổng đàn / bản doanh ở Khuyết Môn Tử Vong Cốc
- ✓ Thiên Ngoại Lâu có tổng đàn / bản doanh ở Hạc Dương Cổ Thành
- ✓ người đứng đầu Thiên Ngoại Lâu khoảng nấc 17–18


### Khất Hành Bang

**Khất Hành Bang:**
- ✗ Khất Hành Bang có tổng đàn / bản doanh ở Tinh Lĩnh Thành
- ✓ Khất Hành Bang có phân đà lớn ở Dực Kinh Hoàng Thành
- ✓ Khất Hành Bang có phân đà lớn ở Hạo Nhạc Kiếm Phái
- ✓ người đứng đầu Khất Hành Bang khoảng nấc 15–17

**Tửu quán địa phương:**
- ✓ Khất Hành Bang có phân đà lớn ở Hạo Nhạc Kiếm Phái
- ✓ Khất Hành Bang có cứ điểm ở Vô Ảnh Các (Hắc Thị)
- ✓ Khất Hành Bang có cứ điểm ở Hắc Phong Trại
- ✓ người đứng đầu Khất Hành Bang khoảng nấc 14–17

**Thiên Nhĩ Các:**
- ✓ Khất Hành Bang có phân đà lớn ở Dực Kinh Hoàng Thành
- ✓ Khất Hành Bang có phân đà lớn ở Hạo Nhạc Kiếm Phái
- ✓ người đứng đầu Khất Hành Bang khoảng nấc 14–16


### Huyền Cực Tông

**Khất Hành Bang:**
- ✓ Huyền Cực Tông có phân đà lớn ở Dực Kinh Hoàng Thành
- ✓ Huyền Cực Tông có phân đà lớn ở Thiền Sơn Tự
- ✗ Huyền Cực Tông có phân đà ở Hạnh Phố Thành
- ✓ Huyền Cực Tông có phân đà ở Thạch Hành Sơn Mặc Lũy
- ✗ Huyền Cực Tông có chi đà ở Bắc Đài Trấn
- ✓ người đứng đầu Huyền Cực Tông khoảng nấc 17–19

**Tửu quán địa phương:**
- ✓ Huyền Cực Tông có chi đà ở Kim Hương Trấn
- ✓ Huyền Cực Tông có tổng đàn / bản doanh ở Hạo Nhạc Kiếm Phái
- ✓ Huyền Cực Tông có phân đà lớn ở Dực Kinh Hoàng Thành
- ✓ Huyền Cực Tông có phân đà lớn ở Thiền Sơn Tự
- ✓ Huyền Cực Tông có phân đà ở Lạc Nhạn Trấn
- ✓ Huyền Cực Tông có phân đà ở Thạch Hành Sơn Mặc Lũy
- ✓ người đứng đầu Huyền Cực Tông khoảng nấc 15–19

**Thiên Nhĩ Các:**
- ✓ Huyền Cực Tông có chi đà ở Kim Hương Trấn
- ✓ Huyền Cực Tông có phân đà lớn ở Dực Kinh Hoàng Thành
- ✓ Huyền Cực Tông có phân đà lớn ở Thiền Sơn Tự
- ✓ Huyền Cực Tông có phân đà ở Lạc Nhạn Trấn
- ✓ người đứng đầu Huyền Cực Tông khoảng nấc 16–17

## 4. Việc tiếp

- Duyệt tên khu / thế lực địa phương (chỉ là tạm), chỉnh tỉ lệ loại, trần nấc theo tầng.
- Chạy kiểm tra tĩnh (`t142`) và test B09–B12, G07–G08 trên dữ liệu Đại Dực.
- Quyết có nhân ra các nước khác sau khi Đại Dực đạt.
