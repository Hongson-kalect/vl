# Phạm vi hoạt động và quan hệ (sinh tự động bởi t137_scope_relations.py)

> Mọi con số là **tham khảo, cần test**. Phạm vi và quan hệ sinh từ *luật theo tầng* + vài ngoại lệ, để không phải khai báo tay hàng trăm cặp.

## 1. Số lượng sau bổ sung

- 99 thế lực. Đã nâng 3 mục C3→C2 (Linh Nhĩ Cổ Tộc, Vạn Độc Giáo, Tùng Sinh Kiếm Đạo Quán) và thêm 5 C2 mới (Thiết Mộc Hãn Tộc, Ma Thần Trảo Điện, Thập Vạn Đại Sơn Thú Vương Điện, Cửu Long Hải Đạo Đoàn, U Minh Đảo) theo Đại Tông Sư của bảng quốc gia. **Trạng thái: đã duyệt 2026-11-19.**

| Nước | C0 | C1 | C2 | C3 | C4 | Tổng |
|---|---|---|---|---|---|---|
| Đại Dực | 2 | 2 | 4 | 12 | 5 | 25 |
| Vân Thủy | 1 | 2 | 3 | 5 | 4 | 15 |
| Thiết Lân | 1 | 1 | 2 | 3 | 3 | 10 |
| Sa Đà | 1 | 2 | 3 | 4 | 3 | 13 |
| Tuyết Sơn | 1 | 1 | 2 | 5 | 3 | 12 |
| Vạn Diệp | 1 | 1 | 3 | 1 | 4 | 10 |
| Đông Doanh | 1 | 2 | 3 | 3 | 3 | 12 |
| Vùng đệm | 0 | 1 | 0 | 1 | 0 | 2 |

Số Đại Tông Sư mỗi nước (bảng gốc): Đại Dực 4, Vân Thủy 4, Tuyết Sơn 4, còn lại 3. Nhiều Đại Tông Sư là thủ lĩnh của C0/C1/C2, nên số C2 không bắt buộc bằng số Đại Tông Sư.

## 2. Phạm vi hoạt động theo tầng

Ba mức ảnh hưởng tại một nút: **3** trụ sở/chi phối, **2** mạnh, **1** có mặt. Luật (dữ liệu: `du_lieu/pham_vi.json`):

- **C0**: toàn bộ nút của nước nhà: mức 3 ở kinh đô, mức 2 các nút còn lại
- **C1**: nút nhà mức 3; toàn nước nhà mức 1; mỗi nước hoạt động phụ: nút thành trì đầu tiên mức 2 + các thành trì còn lại mức 1
- **C2**: nút nhà 3; kề 1 bước 2; kề 2–3 bước (cùng nước nhà) 1
- **C3**: nút nhà 3; kề 1 bước (cùng nước) 1
- **C4**: chỉ nút nhà (mức 3)

### Độ phủ theo nút

| Nút | Tên | Nước | Số thế lực có mặt | Mức 3 |
|---|---|---|---|---|
| 01 | Biện Kinh Hoàng Thành | Đại Dực | 25 | 12 |
| 02 | Lạc Nhạn Trấn | Đại Dực | 25 | 5 |
| 03 | Lục Phiến Môn Tổng Nha | Đại Dực | 11 | 1 |
| 04 | Hạo Nhạc Kiếm Phái | Đại Dực | 14 | 2 |
| 05 | Thiền Sơn Tự | Đại Dực | 11 | 1 |
| 06 | Vô Ảnh Các (Hắc Thị) | Đại Dực | 17 | 0 |
| 07 | Hắc Phong Trại | Đại Dực | 13 | 2 |
| 08 | Kim Lăng Đô Thành | Vân Thủy | 18 | 12 |
| 09 | Thủy Hương Phong Kiều | Vân Thủy | 22 | 6 |
| 10 | Vạn Bảo Thương Hội Tổng Đàn | Vân Thủy | 11 | 1 |
| 11 | Giang Nam Kiếm Tông | Vân Thủy | 9 | 1 |
| 12 | Bích Ba Đảo Thủy Trại | Vân Thủy | 6 | 1 |
| 13 | Hắc Thủy Thủy Phỉ Trại | Vân Thủy | 12 | 5 |
| 14 | Long Thành Thảo Nguyên | Thiết Lân | 17 | 11 |
| 15 | Hắc Nham Trấn | Thiết Lân | 16 | 4 |
| 16 | Thiết Mộc Gia Bảo | Thiết Lân | 8 | 3 |
| 17 | Lang Đồ Đằng Thần Điện | Thiết Lân | 6 | 1 |
| 18 | Huyết Lang Ám Đao Doanh | Thiết Lân | 7 | 2 |
| 19 | Sa Lạc Thành Ốc Đảo | Sa Đà | 20 | 7 |
| 20 | Hắc Thạch Dịch Trạm | Sa Đà | 19 | 7 |
| 21 | Kim Sa Gia Tộc Lãnh Địa | Sa Đà | 11 | 4 |
| 22 | Hỏa Ma Tông Sơn Môn | Sa Đà | 8 | 1 |
| 23 | Sa Mạc Bão Cát Hắc Thị | Sa Đà | 8 | 0 |
| 24 | Thánh Thành Bạch Đài | Tuyết Sơn | 16 | 3 |
| 25 | Băng Tuyền Dịch Trấn | Tuyết Sơn | 19 | 6 |
| 26 | Băng Phách Cung (Ẩn Thế) | Tuyết Sơn | 4 | 1 |
| 27 | Vạn Phật Tự Sơn Môn | Tuyết Sơn | 7 | 1 |
| 28 | Băng Phong Cổ Huyệt | Tuyết Sơn | 7 | 1 |
| 29 | Thanh Diệp Trại Bản Doanh | Vạn Diệp | 11 | 8 |
| 30 | Sương Mù Trấn Thị | Vạn Diệp | 10 | 5 |
| 31 | Linh Nhĩ Tộc Thụ Trang | Vạn Diệp | 9 | 7 |
| 32 | Vạn Độc Giáo Tổng Đàn | Vạn Diệp | 5 | 1 |
| 33 | Đầm Lầy Tử Vong Cấm Địa | Vạn Diệp | 13 | 8 |
| 34 | Bồng Lai Thành Hải Cảng | Đông Doanh | 17 | 14 |
| 35 | Hắc Phàm Cảng Tự Do | Đông Doanh | 12 | 5 |
| 36 | Tùng Sinh Kiếm Đạo Quán | Đông Doanh | 8 | 1 |
| 37 | Hải Du Gia Tộc San Hô Thủy Trại | Đông Doanh | 10 | 2 |
| 38 | Nhạn Môn Tử Vong Cốc | Đại Dực | 21 | 10 |
| 39 | Tuyệt Đỉnh Vân Tiêu Cực Cảnh | vung_dem | 4 | 0 |
| 40 | Lạc Dương Cổ Thành | Đại Dực | 25 | 6 |
| 41 | Hà Nam Lò Đúc Thẩm Gia | Đại Dực | 15 | 3 |
| 42 | Thái Hành Sơn Mặc Lũy | Đại Dực | 13 | 2 |
| 43 | Thục Trung Sơn Môn | Đại Dực | 12 | 2 |
| 44 | Cô Tô – Thái Hồ | Vân Thủy | 13 | 8 |
| 45 | Lĩnh Nam Phù Dung Cảng | Vân Thủy | 17 | 2 |
| 46 | Côn Lôn Tuyết Lĩnh | Tuyết Sơn | 11 | 5 |
| 47 | Cực Bắc Hàn Nguyên | Tuyết Sơn | 6 | 2 |
| 48 | Tây Vực Hỏa Diệm Lũy | Sa Đà | 8 | 3 |

Nút ít thế lực nhất: Băng Phách Cung (Ẩn Thế) (4), Tuyệt Đỉnh Vân Tiêu Cực Cảnh (4), Vạn Độc Giáo Tổng Đàn (5), Bích Ba Đảo Thủy Trại (6), Lang Đồ Đằng Thần Điện (6), Cực Bắc Hàn Nguyên (6). Nút đông nhất: Nhạn Môn Tử Vong Cốc (21), Thủy Hương Phong Kiều (22), Biện Kinh Hoàng Thành (25), Lạc Nhạn Trấn (25), Lạc Dương Cổ Thành (25).

## 3. Ma trận quan hệ giữa các nước (−3…+2)

| | Đại Dực | Vân Thủy | Thiết Lân | Sa Đà | Tuyết Sơn | Vạn Diệp | Đông Doanh |
|---|---|---|---|---|---|---|---|
| **Đại Dực** | — | +1 | -3 | +1 | +1 | -1 | -1 |
| **Vân Thủy** | +1 | — | +0 | +1 | +0 | +0 | -1 |
| **Thiết Lân** | -3 | +0 | — | -1 | +0 | +0 | +0 |
| **Sa Đà** | +1 | +1 | -1 | — | +1 | +1 | +0 |
| **Tuyết Sơn** | +1 | +0 | +0 | +1 | — | +0 | +0 |
| **Vạn Diệp** | -1 | +0 | +0 | +1 | +0 | — | +0 |
| **Đông Doanh** | -1 | -1 | +0 | +0 | +0 | +0 | — |

Lý do từng cặp: `du_lieu/quan_he.json` (`ma_tran_quoc_gia`). Các cặp "xa nhau" đặt 0 vì văn bản không nói gì (độ chắc thấp). Cặp nóng: **Đại Dực–Thiết Lân −3**; căng nhẹ: Đại Dực–Vạn Diệp, Đại Dực–Đông Doanh, Vân Thủy–Đông Doanh, Thiết Lân–Sa Đà.

## 4. Luật quan hệ mặc định giữa hai thế lực

`điểm = 0.7×nước (khác nước) hoặc +0.5 (cùng nước) + cùng khối +1 + tương quan khối (chính đạo/triều đình vs hắc đạo −2, triều đình vs chính đạo +1) + 0.5 nếu một bên là thương/dịch vụ + (−1 nếu cùng lĩnh vực) + cha-con +3 / anh em +1`

Quy ước: ≥ +1 thân thiện, ≤ −1 thù, giữa là trung lập. Chỉ khai báo tay ngoại lệ.

**Kiểm tra luật với văn bản:** 95 cặp có quan hệ rút được từ văn bản (sau khi gộp thực thể); luật mặc định *khớp dấu* với 51/95 (văn bản chỉ "khác/trung lập" tính là khớp). Các cặp *không khớp* (đã chốt thành ngoại lệ, xem mục 4a):

| Thế lực A | Thế lực B | Luật | Văn bản | Sắc thái |
|---|---|---|---|---|
| Càn Khôn Đạo Minh | Trấn Hải Bát Phương Tiêu Cục | -0.2 | +1.0 | khac,hop |
| Thiên Cơ Khôi Lỗi Các | Trấn Hải Bát Phương Tiêu Cục | +0.5 | +2.0 | hop |
| Thiên Cơ Khôi Lỗi Các | Thái Hành Mặc Môn Lũy | +0.7 | -2.0 | thu |
| Thiên Cơ Khôi Lỗi Các | Linh Nhĩ Thần Mộc Gia Tộc | +0.7 | -2.0 | thu |
| Thiên Ngoại Lâu | Thiên Nhĩ Các | +1.2 | -2.0 | thu,thu |
| Thiên Ngoại Lâu | Hắc Thiên Ma Giáo | +0.7 | -2.0 | thu |
| Thiên Ngoại Lâu | Thất Tinh Hải Minh | +0.3 | +2.0 | hop |
| Thiên Ngoại Lâu | Trấn Hải Bát Phương Tiêu Cục | -0.2 | -2.0 | thu |
| Thiên Ngoại Lâu | Vạn Lực Dung Binh Binh Đoàn | +0.5 | +1.0 | hop,khac |
| Cửu Châu Thương Minh | Hắc Thiên Ma Giáo | +1.2 | -2.0 | thu |
| Cửu Châu Thương Minh | Vạn Thảo Đan Minh | +0.0 | +2.0 | hop,hop |
| Cửu Châu Thương Minh | Thất Tinh Hải Minh | -0.2 | -2.0 | thu |
| Cửu Châu Thương Minh | Trấn Hải Bát Phương Tiêu Cục | -0.7 | +1.0 | hop,khac |
| Cửu Châu Thương Minh | Vạn Lực Dung Binh Binh Đoàn | +0.0 | +2.0 | hop,hop |
| Cửu Châu Thương Minh | Phù Dung Ngự Thú Các | +0.5 | +2.0 | hop |
| Cửu Châu Thương Minh | Hắc Mãng Độc Xà Trại | +0.5 | -2.0 | thu |
| Hắc Thiên Ma Giáo | Vạn Thảo Đan Minh | +1.2 | -1.0 | thu,khac |
| Hắc Thiên Ma Giáo | Trấn Hải Bát Phương Tiêu Cục | +0.5 | -2.0 | thu,thu |
| Hắc Thiên Ma Giáo | Vạn Lực Dung Binh Binh Đoàn | +0.5 | -2.0 | thu |
| Vạn Thảo Đan Minh | Cổ Thần Minh | +0.5 | -2.0 | thu,thu |
| Vạn Thảo Đan Minh | Vạn Lực Dung Binh Binh Đoàn | +0.0 | +2.0 | hop |
| Thất Tinh Hải Minh | Trấn Hải Bát Phương Tiêu Cục | +1.0 | -2.0 | thu |
| Biện Kinh Thôi Thị | Bách Thảo Dược Hiệu | +0.5 | +2.0 | hop |
| Huyết Đao Môn | Long Môn Tiêu Cục | +1.0 | -2.0 | thu,thu |
| Hà Nam Thẩm Gia Lò Đúc | Khang Lạc Tiền Trang | +0.5 | -2.0 | thu |
| Hà Nam Thẩm Gia Lò Đúc | Băng Phách Luyện Khí Trang | -0.3 | -2.0 | thu |
| Hà Nam Thẩm Gia Lò Đúc | Tứ Hải Ngân Hào | -0.7 | +2.0 | hop |
| Hà Nam Thẩm Gia Lò Đúc | Tố Sa Dệt Phường | +0.7 | +2.0 | hop |
| Khang Lạc Tiền Trang | Giang Nam Thẩm Thị Hào Tộc | -0.3 | -2.0 | thu |
| Lạc Dương Hắc Hổ Phái | Lạc Nhạn Võ Quán | +0.5 | -2.0 | thu,thu |
| Thái Hành Mặc Môn Lũy | Vạn Độc Giáo | +0.3 | -2.0 | thu |
| Thục Trung Ám Vũ Môn | Vạn Độc Giáo | -0.7 | -2.0 | thu |
| Giang Nam Thẩm Thị Hào Tộc | Tứ Hải Ngân Hào | -1.7 | +2.0 | hop |
| Lĩnh Nam Phách Đao Môn | Kim Lăng Ngô Đao Môn | +0.5 | -2.0 | thu,thu |
| Sa Lạc Huyết Kiếm Môn | Độc Hạt Sa Đạo Trại | +0.5 | -2.0 | thu |
| Tứ Hải Ngân Hào | U Minh Giáo Phân Đà | +1.0 | -2.0 | thu |
| Bách Thảo Dược Hiệu | Xích Phong Thảo Khấu | +1.0 | -2.0 | thu,thu |
| Tử Vong Hác Tiêu Tặc Trại | Vong Mạng Độc Đầm Bang | -0.7 | +2.0 | hop |
| Phong Kiều Ngư Bá Bang | Thái Hồ Thủy Tặc Doanh | +0.5 | -2.0 | thu |
| Thái Hồ Thủy Tặc Doanh | Tố Sa Dệt Phường | +1.0 | -2.0 | thu |
| Cương Thiết Lò Rèn | Hắc Nham Thú Liệp Doanh | +0.5 | +2.0 | hop |
| Hắc Thạch Lạc Đà Bang | Độc Hạt Sa Đạo Trại | +1.0 | -1.0 | thu,khac |
| Bạch Lang Thú Săn Lũy | Hàn Băng Thảo Dược Phường | +0.5 | -1.0 | khac,thu |
| Hắc Phàm Thủy Phỉ Đội | Triều Tịch San Hô Phường | +1.0 | -1.0 | thu,khac |

### 4a. Ngoại lệ đã chốt (2026-11-19)

Giá trị chốt = điểm theo văn bản (nguồn: các cạnh trong `phan_tich/quan_he_the_luc.json` sau khi gộp thực thể): thù −2, hợp +2, hỗn hợp lấy trung bình; cặp chỉ "khác" (buôn bán, nể sợ) coi là 0 và dùng luật mặc định. Tổng **62** ngoại lệ, ghi đè luật mặc định. Thù: 37, hợp: 25. Danh sách đầy đủ: `du_lieu/quan_he.json` (`ngoai_le_chot`). Đã gỡ liên kết cha Khôi Lỗi Các → Thái Hành Mặc Môn Lũy (văn bản cho thấy hai bên là đối thủ).

## 5. Ma trận 12 đại tổ chức (C1), tính từ luật

| | Càn Khôn Đ | Thiên Cơ K | Thiên Ngoạ | Thiên Nhĩ  | Cửu Châu T | Thiên Lang | Hắc Thiên  | Vạn Thảo Đ | Cổ Thần Mi | Thất Tinh  | Trấn Hải B | Vạn Lực Du |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| **Càn Khôn Đạo M** | — | +0.7 | -1.5 | +1.2 | +1.2 | -2.1 | -1.3 | +1.2 | -0.7 | -2.7 | -0.2 | +0.5 |
| **Thiên Cơ Khôi ** | +0.7 | — | +0.7 | +1.2 | +1.2 | +0.3 | +0.5 | +1.2 | +1.7 | +0.0 | +0.5 | +0.5 |
| **Thiên Ngoại Lâ** | -1.5 | +0.7 | — | +1.2 | +1.2 | -2.1 | +0.7 | +1.2 | -0.7 | +0.3 | -0.2 | +0.5 |
| **Thiên Nhĩ Các** | +1.2 | +1.2 | +1.2 | — | +0.5 | +0.5 | +1.2 | +0.0 | +0.5 | -0.2 | -0.7 | +0.0 |
| **Cửu Châu Thươn** | +1.2 | +1.2 | +1.2 | +0.5 | — | +0.5 | +1.2 | +0.0 | +0.5 | -0.2 | -0.7 | +0.0 |
| **Thiên Lang Min** | -2.1 | +0.3 | -2.1 | +0.5 | +0.5 | — | -0.7 | +0.5 | +1.0 | +0.0 | +0.5 | +0.5 |
| **Hắc Thiên Ma G** | -1.3 | +0.5 | +0.7 | +1.2 | +1.2 | -0.7 | — | +1.2 | +0.7 | +1.0 | +0.5 | +0.5 |
| **Vạn Thảo Đan M** | +1.2 | +1.2 | +1.2 | +0.0 | +0.0 | +0.5 | +1.2 | — | +0.5 | +0.5 | +0.0 | +0.0 |
| **Cổ Thần Minh** | -0.7 | +1.7 | -0.7 | +0.5 | +0.5 | +1.0 | +0.7 | +0.5 | — | +0.0 | +0.5 | +0.5 |
| **Thất Tinh Hải ** | -2.7 | +0.0 | +0.3 | -0.2 | -0.2 | +0.0 | +1.0 | +0.5 | +0.0 | — | +1.0 | +0.5 |
| **Trấn Hải Bát P** | -0.2 | +0.5 | -0.2 | -0.7 | -0.7 | +0.5 | +0.5 | +0.0 | +0.5 | +1.0 | — | +0.0 |
| **Vạn Lực Dung B** | +0.5 | +0.5 | +0.5 | +0.0 | +0.0 | +0.5 | +0.5 | +0.0 | +0.5 | +0.5 | +0.0 | — |

## 6. "Trục" của thế giới (được nhắc nhiều nhất, sau khi gộp)

- **Cửu Châu Thương Minh** (C1, Vân Thủy): 11 quan hệ
- **Hà Nam Thẩm Gia Lò Đúc** (C3, Đại Dực): 10 quan hệ
- **Thiên Ngoại Lâu** (C1, Đại Dực): 9 quan hệ
- **Trấn Hải Bát Phương Tiêu Cục** (C1, Đông Doanh): 7 quan hệ
- **Vạn Thảo Đan Minh** (C1, Tuyết Sơn): 7 quan hệ
- **Thiên Cơ Khôi Lỗi Các** (C1, Sa Đà): 7 quan hệ
- **Vạn Lực Dung Binh Binh Đoàn** (C1, ): 6 quan hệ
- **Càn Khôn Đạo Minh** (C1, Đại Dực): 6 quan hệ

## 7. Còn thiếu

- Cặp C1×C1: luật chỉ đoán theo khối và nước; cần rà tay tử thù / liên minh thật.
- 12 thế lực không có quan hệ nào rút được từ văn bản (phần lớn nhóm danh môn) chỉ có quan hệ theo luật.
- Quan hệ thế lực → NPC (thân phận) và thù hận 6 cấp chưa làm.
