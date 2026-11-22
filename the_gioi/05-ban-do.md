# Bản đồ — bản nháp đồ thị (sinh tự động bởi t135_map_build.py)

Thứ tự đúng yêu cầu: thế lực đã duyệt trước, bản đồ sau. **Toạ độ chỉ là nháp** (8 nút neo lấy từ tài liệu gốc, còn lại bố trí tự động theo kết nối + vị trí nước); tỉ lệ 3.000 km / 100 đơn vị là giả định, cần test với tốc độ đi bộ / ngựa. Xem hình: `ban_do/ban_do.svg`.

## 1. Sửa đồ thị

- Gốc: 39 nút (+9 nút đề xuất thêm: 40–48; cạnh nối theo vị trí địa lý), 7 kết nối chỉ ghi một chiều (đã coi là hai chiều). Thành phần liên thông trước sửa: [43, 5] (**Vạn Diệp tách rời**); sau sửa: [48].
- Cạnh bổ sung: **NODE_30 – NODE_09**: Sương Mù Trấn ↔ Thủy Hương Phong Cầu: cửa duy nhất Vạn Diệp giao thương với Vân Thủy (tài liệu nói Bắc giáp Vân Thủy, đổi muối lấy độc thảo)
- Cạnh bổ sung: **NODE_33 – NODE_13**: Đầm Lầy Tử Vong ↔ Hắc Thủy Thủy Phỉ Trại: vùng đệm Hắc Thủy giữa Vân Thủy và Vạn Diệp (CĐ-02)
- Cạnh bổ sung: **NODE_30 – NODE_20**: Sương Mù Trấn ↔ Hắc Thạch Dịch Trạm: Sa Đà giáp Vạn Diệp (trao đổi độc dược, khoáng sản)

## 2. Nút theo quốc gia

| Quốc gia | Số nút |
|---|---|
| dai_chu | 12 |
| nam_so | 8 |
| tuyet_son | 7 |
| sa_da | 6 |
| thiet_lan | 5 |
| bach_viet | 5 |
| dong_doanh | 4 |
| vung_dem | 1 |

## 3. Phân bố thế lực lên nút (theo văn bản vị trí, tự động)

- Gắn được nút chính: **99/99** thế lực; chưa gắn: **0**.
- Nút có thế lực nhà: 42/48; nút *không* có thế lực nào: 06 Vô Ảnh Các (Hắc Thị), 17 Lang Đồ Đằng Thần Điện, 23 Sa Mạc Bão Cát Hắc Thị, 28 Băng Phong Cổ Huyệt, 30 Sương Mù Trấn Thị, 39 Tuyệt Đỉnh Vân Tiêu Cực Cảnh.

### Số thế lực theo nút (nút 40–48 = đề xuất thêm, chờ duyệt)

| Nút | Tên | Quốc gia | Thế lực (tầng) |
|---|---|---|---|
| 01 | Dực Kinh Hoàng Thành | dai_chu | Triều Đình Đại Dực (Lục Bộ & Cấm Quân) (C0), Vạn Thảo Đan Minh (C1), Dực Kinh Thôi Thị (C3), Khang Lạc Tiền Trang (C3), Hạc Dương Kim Đao Môn (C3), Bách Thảo Dược Hiệu (C4) |
| 02 | Lạc Nhạn Trấn | dai_chu | Khất Hành Bang (C2), Long Môn Tiêu Cục (C3), Nam Viên Thiền Tự (C3), Lạc Nhạn Võ Quán (C4), Trường Hà Thủy Hầu Bang (C4) |
| 03 | Ngân Hình Môn Tổng Nha | dai_chu | Huyền Ảnh Vệ & Ngân Hình Môn (C0) |
| 04 | Hạo Nhạc Kiếm Phái | dai_chu | Huyền Cực Tông (C2), Hạo Nhạc Kiếm Phái (C2) |
| 05 | Thiền Sơn Tự | dai_chu | Thiền Sơn Tự (C2) |
| 06 | Vô Ảnh Các (Hắc Thị) | dai_chu |  |
| 07 | Hắc Phong Trại | dai_chu | Huyết Đao Môn (C3), Xích Phong Thảo Khấu (C4) |
| 08 | Vân Lăng Đô Thành | nam_so | Hội Đồng Thành Bang Vân Thủy (C0), Giang Nam Thẩm Thị Hào Tộc (C3), Phúc Oai Tiêu Cục (C3), Vân Lăng Ngô Đao Môn (C4) |
| 09 | Thủy Hương Phong Cầu | nam_so | Thiên Nhĩ Các (C1), Phong Cầu Ngư Bá Bang (C4), Tố Sa Dệt Phường (C4) |
| 10 | Vạn Bảo Thương Hội Tổng Đàn | nam_so | Cửu Châu Thương Minh (C1) |
| 11 | Giang Nam Kiếm Tông | nam_so | Bích Hồ Vấn Kiếm Các (C2) |
| 12 | Bích Ba Đảo Thủy Trại | nam_so | Bích Ba Đảo (C2) |
| 13 | Hắc Thủy Thủy Phỉ Trại | nam_so | Thủy Phỉ Hắc Đò Hội (C2) |
| 14 | Long Thành Thảo Nguyên | thiet_lan | Vương Đình Đại Hãn (Thiết Lân) (C0), Thiên Lang Minh (C1), Vạn Lực Dung Binh Binh Đoàn (C1), Hãn Hải Kỵ Đao Lũy (C3), Cương Thiết Lò Rèn (C4) |
| 15 | Hắc Nham Trấn | thiet_lan | Huyết Nhận Mã Tặc Lũy (C4), Hắc Nham Thú Liệp Doanh (C4) |
| 16 | Thiết Mộc Gia Bảo | thiet_lan | Thiết Cốt Cự Nham Môn (C3), Thiết Mộc Hãn Tộc (C2) |
| 17 | Lang Đồ Đằng Thần Điện | thiet_lan |  |
| 18 | Huyết Lang Ám Đao Doanh | thiet_lan | Khắc Liệt Huyết Lang Tộc (C3), Ma Thần Trảo Điện (C2) |
| 19 | Sa Lạc Thành Ốc Đảo | sa_da | Sa Hoàng Minh Chủ Phủ (Sa Đà) (C0), Sa Lạc Huyết Kiếm Môn (C3), Thổ Hỏa La Quyền Quán (C4), Độc Hạt Sa Đạo Trại (C4) |
| 20 | Hắc Thạch Dịch Trạm | sa_da | Thiên Cơ Khôi Lỗi Các (C1), Sa Sa Lục Đạo Khái Phỉ (C2), Hắc Thạch Lạc Đà Bang (C4) |
| 21 | Kim Sa Gia Tộc Lãnh Địa | sa_da | Kim Sa Dược Vương Các (C3), Sa Đà Kim Sa Tộc (C3) |
| 22 | Hỏa Ma Tông Sơn Môn | sa_da | Hỏa Ma Tông (C2) |
| 23 | Sa Mạc Bão Cát Hắc Thị | sa_da |  |
| 24 | Thánh Thành Bạch Đài | tuyet_son | Viện Tăng Già Tuyết Sơn (C0) |
| 25 | Băng Tuyền Dịch Trấn | tuyet_son | Băng Phách Luyện Khí Trang (C3), Băng Tâm Đan Các (C3), Hàn Băng Thảo Dược Phường (C4), Nguyệt Nha Khổ Hành Hội (C4) |
| 26 | Băng Phách Cung (Ẩn Thế) | tuyet_son | Băng Phách Cung (C2) |
| 27 | Vạn Phật Tự Sơn Môn | tuyet_son | Vạn Phật Tự (C2) |
| 28 | Băng Phong Cổ Huyệt | tuyet_son |  |
| 29 | Thanh Diệp Trại Bản Doanh | bach_viet | Hội Tù Trưởng Vạn Diệp (C0) |
| 30 | Sương Mù Trấn Thị | bach_viet |  |
| 31 | Linh Nhĩ Tộc Thụ Trang | bach_viet | Cổ Thần Minh (C1), Hắc Mãng Độc Xà Trại (C3), Linh Nhĩ Thần Mộc Gia Tộc (C2), Hắc Miêu Độc Trùng Trại (C4), Mộc Miên Dược Thương Điếm (C4), Đằng Cáp Thú Liệp Phường (C4) |
| 32 | Vạn Độc Giáo Tổng Đàn | bach_viet | Vạn Độc Giáo (C2) |
| 33 | Đầm Lầy Tử Vong Cấm Địa | bach_viet | Vong Mạng Độc Đầm Bang (C4), Thập Vạn Đại Sơn Thú Vương Điện (C2) |
| 34 | Bồng Lai Thành Hải Cảng | dong_doanh | Huyền Phủ Võ Sĩ Đoàn (C0), Trấn Hải Bát Phương Tiêu Cục (C1), Bích Hải Thần Quy Môn (C3), Tứ Hải Ngân Hào (C3), Xích Tiêu Lãng Nhân Quán (C4) |
| 35 | Hắc Phàm Cảng Tự Do | dong_doanh | Thất Tinh Hải Minh (C1), U Minh Giáo Phân Đà (C3), Hắc Phàm Thủy Phỉ Đội (C4), Cửu Long Hải Đạo Đoàn (C2) |
| 36 | Tùng Sinh Kiếm Đạo Quán | dong_doanh | Tùng Sinh Kiếm Đạo Quán (C2) |
| 37 | Hải Du Gia Tộc San Hô Thủy Trại | dong_doanh | Triều Tịch San Hô Phường (C4), U Minh Đảo (C2) |
| 38 | Khuyết Môn Tử Vong Cốc | dai_chu | Thiên Ngoại Lâu (C1), Hắc Thiên Ma Giáo (C1), Thanh Long Trại Thổ Phỉ (C3), Tử Vong Cốc Tuyệt Mệnh Trại (C3), Tử Vong Hác Tiêu Tặc Trại (C4) |
| 39 | Tuyệt Đỉnh Vân Tiêu Cực Cảnh | vung_dem |  |
| 40 | Hạc Dương Cổ Thành | dai_chu | Càn Khôn Đạo Minh (C1), Hạc Dương Hắc Hổ Phái (C3) |
| 41 | Hà Bình Lò Đúc Thẩm Gia | dai_chu | Hà Bình Thẩm Gia Lò Đúc (C3) |
| 42 | Thạch Hành Sơn Mặc Lũy | dai_chu | Thạch Hành Mặc Môn Lũy (C3) |
| 43 | Tùng Trung Sơn Môn | dai_chu | Thanh Loan Phái (C3), Tùng Trung Ám Vũ Môn (C3) |
| 44 | Cô Lam – Bích Hồ | nam_so | Cô Lam Yến Gia (C3), Bích Hồ Thủy Tặc Doanh (C4) |
| 45 | Lĩnh Nam Phù Dung Cảng | nam_so | Lĩnh Nam Phách Đao Môn (C3), Phù Dung Ngự Thú Các (C3) |
| 46 | Thiên Lôn Tuyết Lĩnh | tuyet_son | Hàn Mai Kiếm Tông (C3), Âm Quỷ Tông (C3) |
| 47 | Cực Bắc Hàn Nguyên | tuyet_son | Cực Bắc Ngự Hùng Môn (C3), Bạch Lang Thú Săn Lũy (C4) |
| 48 | Tây Cương Hỏa Diệm Lũy | sa_da | Kim Luân Đại Thừa Tự (C2), Tây Cương Hỏa Diệm Cơ Quan Lũy (C3) |

### Thế lực chưa gắn được nút (cần thêm nút hoặc gán tay)


## 4. Địa điểm được thế lực nhắc nhiều nhưng chưa có nút

| Địa điểm | Số thế lực nhắc |
|---|---|
| Nam Cương | 3 |
| Phúc Kiến | 1 |
| Thái Hòa | 1 |
| Thái Sơn | 1 |
| Thập Vạn Đại Sơn | 1 |
| Bắc Sơn | 1 |
| Hải Vực | 1 |

Nếu thêm nút cho các địa điểm trên (đặc biệt Hạc Dương, Cô Lam, Hà Bình, Thạch Hành, Tùng Trung), phần lớn thế lực chưa gắn sẽ có nhà. Đây là bước kế tiếp cần quyết (thêm nút hay đổi vị trí thế lực).
