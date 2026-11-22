# Nguy hiểm, thông tin và lan truyền thù hận (bản tính trên giấy)

> Sinh bởi `tools/anh/t141_danger_bands.py`. **Bản tính trên giấy từ dữ liệu nháp, chưa kiểm chứng**. Dữ liệu: `du_lieu/nguong_nguy_hiem.json`. Các bước 3–4 của đề xuất trước (đi từ nấc 1→19, vòng chơi thu nhỏ) theo ý bạn cần *thử nghiệm*, nên phần dưới chỉ là đầu vào cho thử nghiệm, không phải kết luận.

## 0. Điều chỉnh theo ý bạn

1. **Không có bảng "nấc để thế lực chú ý / bắt đầu truy sát" cố định.** Ngưỡng này thuộc hệ **thù hận** (đã có 6 cấp, điểm 1–2.001+, lực lượng truy sát theo quy mô, trong `xlsx_dump/…4. Cơ Chế Thù Hận & Truy Sát.txt`) và **ảnh hưởng lan truyền** sẽ tự kích phát. Dưới đây là mô hình lan truyền (mục 5); nấc chỉ dùng làm *độ mạnh của lực lượng phản ứng*.
2. **Thông tin về nguy hiểm không hiển thị sẵn**: người chơi phải hỏi người bán tin (Khất Hành Bang, tửu quán, Thiên Nhĩ Các) hoặc nghe ngóng/mô phỏng. Nút/vùng chưa biết hoặc chưa đến thì **xám** để tránh ngợp (mục 4).
3. **Một số nơi cần quyền hạn** mới vào được. Đánh canh cửa vẫn được nhưng gây cừu hận lan mạnh trong khu (mục 3 và 5).

## 1. Ngưỡng nấc của thế lực: lính, cán bộ, thủ lĩnh (từ khung chức vụ)

Đây chỉ là *thang sức mạnh*, không phải ngưỡng truy sát. Chi tiết từng thế lực: `nguong_nguy_hiem.json` (`the_luc`).

| Tầng | Lính tối đa (trung vị) | Cán bộ (trung vị) | Thủ lĩnh (trung vị) |
|---|---|---|---|
| C0 | 8 | 10 | 16 |
| C1 | 10 | 13 | 18 |
| C2 | 9 | 11 | 16 |
| C3 | 5 | 8 | 13 |
| C4 | 1 | 2 | 6 |

**Đối chiếu với bảng lực lượng truy sát trong tài liệu thù hận** (để thấy hai nguồn có nhất quán không):

| Quy mô (tài liệu thù hận) | Lực lượng nấc trong tài liệu | Tầng tương ứng | Cán bộ / lính theo khung chức vụ |
|---|---|---|---|
| Tiểu thế lực (C4) | đội trưởng 5–6, đồ chúng 3–4 | C4 | cán bộ 2, lính tối đa 1, thủ lĩnh 6 |
| Thế gia/môn phái bậc trung (C3) | trưởng lão 10–12, võ sĩ 8–9 | C3 | cán bộ 8, lính tối đa 5, thủ lĩnh 13 |
| Tổ chức xuyên quốc cấp phân đà (C1/C2) | đà chủ 11–13, sát thủ 7–9 | C2 | cán bộ 11, lính tối đa 9, thủ lĩnh 16 |
| Tổ chức xuyên quốc cấp tổng đàn (C1) | Đại Tông Sư 16–17, Tông Sư 14–15, tử sĩ 10–12 | C1 | cán bộ 13, lính tối đa 10, thủ lĩnh 18 |

Nhận xét: nếu hai cột lệch nhiều (ví dụ lính C3 theo khung chức vụ cao hơn đội truy sát C3 của tài liệu), cần chọn một nguồn làm chuẩn và chỉnh nguồn kia khi test.

## 2. Dải nguy hiểm theo nút (tính từ thế lực chủ nút và thú trong vùng)

Với mỗi nút: **chết nhanh dưới** = nấc thấp hơn thì kể cả lính thường hay thú yếu nhất giết được khi *gây sự*; **tương đối an toàn từ** = nấc từ đó trở lên thì cán bộ cùng thú mạnh nhất trong dải không còn áp đảo. Nguy hiểm *con người* chỉ kích hoạt khi có thù hận/quyền hạn (mục 5), còn nguy hiểm *môi trường* (thú, địa hình) luôn có.

| Nút | Nước | Chủ nút (tầng) | Lính tối đa | Cán bộ | Thủ lĩnh | Thú (nấc) | Chết nhanh < | An toàn tương đối ≥ |
|---|---|---|---|---|---|---|---|---|
| 01 Dực Kinh Hoàng Thành | dai_chu | Huyền Ảnh Vệ & Ngân Hình Môn, Triều Đình Đại Dực (Lục Bộ & Cấm Quân) (C0) | 8 | 10 | 16 | — | 8 | 10 |
| 02 Lạc Nhạn Trấn | dai_chu | Khất Hành Bang (C2) | 7 | 10 | 15 | — | 7 | 10 |
| 03 Ngân Hình Môn Tổng Nha | dai_chu | Huyền Ảnh Vệ & Ngân Hình Môn (C0) | 8 | 10 | 15 | — | 8 | 10 |
| 04 Hạo Nhạc Kiếm Phái | dai_chu | Huyền Cực Tông, Hạo Nhạc Kiếm Phái (C2) | 10 | 12 | 17 | 2–4 | 10 | 12 |
| 05 Thiền Sơn Tự | dai_chu | Thiền Sơn Tự (C2) | 9 | 11 | 15 | 8–11 | 9 | 11 |
| 06 Vô Ảnh Các (Hắc Thị) | dai_chu | — | 0 | 0 | 0 | 8–11 | 8 | 11 |
| 07 Hắc Phong Trại | dai_chu | Huyết Đao Môn (C3) | 7 | 10 | 15 | 2–4 | 7 | 10 |
| 08 Vân Lăng Đô Thành | nam_so | Hội Đồng Thành Bang Vân Thủy (C0) | 8 | 9 | 16 | — | 8 | 9 |
| 09 Thủy Hương Phong Cầu | nam_so | Thiên Ngoại Lâu, Thiên Nhĩ Các (C1) | 10 | 12 | 18 | 12–15 | 12 | 15 |
| 10 Vạn Bảo Thương Hội Tổng Đàn | nam_so | Cửu Châu Thương Minh (C1) | 10 | 12 | 17 | — | 10 | 12 |
| 11 Giang Nam Kiếm Tông | nam_so | Bích Hồ Vấn Kiếm Các (C2) | 11 | 13 | 17 | — | 11 | 13 |
| 12 Bích Ba Đảo Thủy Trại | nam_so | Bích Ba Đảo (C2) | 9 | 10 | 16 | 16–18 | 16 | 18 |
| 13 Hắc Thủy Thủy Phỉ Trại | nam_so | Cửu Châu Thương Minh, Thất Tinh Hải Minh (C1) | 10 | 12 | 17 | — | 10 | 12 |
| 14 Long Thành Thảo Nguyên | thiet_lan | Vương Đình Đại Hãn (Thiết Lân) (C0) | 10 | 12 | 16 | 2–4 | 10 | 12 |
| 15 Hắc Nham Trấn | thiet_lan | Cửu Châu Thương Minh, Thiên Lang Minh (C1) | 11 | 13 | 18 | 12–15 | 12 | 15 |
| 16 Thiết Mộc Gia Bảo | thiet_lan | Linh Nhĩ Thần Mộc Gia Tộc, Thiết Mộc Hãn Tộc (C2) | 11 | 12 | 18 | — | 11 | 12 |
| 17 Lang Đồ Đằng Thần Điện | thiet_lan | Thiên Lang Minh (C1) | 11 | 13 | 18 | 12–15 | 12 | 15 |
| 18 Huyết Lang Ám Đao Doanh | thiet_lan | Ma Thần Trảo Điện (C2) | 9 | 12 | 17 | 2–4 | 9 | 12 |
| 19 Sa Lạc Thành Ốc Đảo | sa_da | Sa Hoàng Minh Chủ Phủ (Sa Đà) (C0) | 8 | 9 | 16 | — | 8 | 9 |
| 20 Hắc Thạch Dịch Trạm | sa_da | Thiên Cơ Khôi Lỗi Các, Thiên Ngoại Lâu (C1) | 10 | 12 | 18 | — | 10 | 12 |
| 21 Kim Sa Gia Tộc Lãnh Địa | sa_da | Cửu Châu Thương Minh, Vạn Thảo Đan Minh (C1) | 10 | 12 | 18 | — | 10 | 12 |
| 22 Hỏa Ma Tông Sơn Môn | sa_da | Hỏa Ma Tông (C2) | 9 | 11 | 16 | 8–18 | 9 | 18 |
| 23 Sa Mạc Bão Cát Hắc Thị | sa_da | — | 0 | 0 | 0 | — | 0 | 0 |
| 24 Thánh Thành Bạch Đài | tuyet_son | Viện Tăng Già Tuyết Sơn (C0) | 9 | 10 | 17 | — | 9 | 10 |
| 25 Băng Tuyền Dịch Trấn | tuyet_son | Cửu Châu Thương Minh, Trấn Hải Bát Phương Tiêu Cục (C1) | 10 | 12 | 17 | 12–15 | 12 | 15 |
| 26 Băng Phách Cung (Ẩn Thế) | tuyet_son | Băng Phách Cung (C2) | 12 | 14 | 18 | — | 12 | 14 |
| 27 Vạn Phật Tự Sơn Môn | tuyet_son | Vạn Phật Tự (C2) | 10 | 12 | 16 | 8–11 | 10 | 12 |
| 28 Băng Phong Cổ Huyệt | tuyet_son | Băng Phách Cung (C2) | 12 | 14 | 18 | — | 12 | 14 |
| 29 Thanh Diệp Trại Bản Doanh | bach_viet | Hội Tù Trưởng Vạn Diệp (C0) | 9 | 11 | 16 | 8–11 | 9 | 11 |
| 30 Sương Mù Trấn Thị | bach_viet | Thiên Ngoại Lâu, Cổ Thần Minh (C1) | 10 | 12 | 18 | 8–11 | 10 | 12 |
| 31 Linh Nhĩ Tộc Thụ Trang | bach_viet | Cổ Thần Minh (C1) | 10 | 12 | 17 | 16–18 | 16 | 18 |
| 32 Vạn Độc Giáo Tổng Đàn | bach_viet | Vạn Độc Giáo (C2) | 9 | 11 | 16 | — | 9 | 11 |
| 33 Đầm Lầy Tử Vong Cấm Địa | bach_viet | Thiên Cơ Khôi Lỗi Các, Thiên Ngoại Lâu (C1) | 10 | 13 | 18 | — | 10 | 13 |
| 34 Bồng Lai Thành Hải Cảng | dong_doanh | Huyền Phủ Võ Sĩ Đoàn (C0) | 9 | 11 | 15 | — | 9 | 11 |
| 35 Hắc Phàm Cảng Tự Do | dong_doanh | Thất Tinh Hải Minh, Trấn Hải Bát Phương Tiêu Cục (C1) | 10 | 11 | 17 | — | 10 | 11 |
| 36 Tùng Sinh Kiếm Đạo Quán | dong_doanh | Tùng Sinh Kiếm Đạo Quán (C2) | 9 | 12 | 16 | — | 9 | 12 |
| 37 Hải Du Gia Tộc San Hô Thủy Trại | dong_doanh | U Minh Đảo (C2) | 9 | 11 | 17 | — | 9 | 11 |
| 38 Khuyết Môn Tử Vong Cốc | dai_chu | Thiên Ngoại Lâu, Cửu Châu Thương Minh (C1) | 11 | 12 | 18 | 8–11 | 11 | 12 |
| 39 Tuyệt Đỉnh Vân Tiêu Cực Cảnh | vung_dem | — | 0 | 0 | 0 | 16–18 | 16 | 18 |
| 40 Hạc Dương Cổ Thành | dai_chu | Huyền Ảnh Vệ & Ngân Hình Môn (C0) | 8 | 10 | 15 | — | 8 | 10 |
| 41 Hà Bình Lò Đúc Thẩm Gia | dai_chu | Cửu Châu Thương Minh, Vạn Lực Dung Binh Binh Đoàn (C1) | 11 | 12 | 18 | — | 11 | 12 |
| 42 Thạch Hành Sơn Mặc Lũy | dai_chu | Thiên Cơ Khôi Lỗi Các (C1) | 8 | 13 | 18 | — | 8 | 13 |
| 43 Tùng Trung Sơn Môn | dai_chu | Thanh Loan Phái, Tùng Trung Ám Vũ Môn (C3) | 9 | 10 | 15 | — | 9 | 10 |
| 44 Cô Lam – Bích Hồ | nam_so | Càn Khôn Đạo Minh, Cửu Châu Thương Minh (C1) | 11 | 12 | 18 | 16–18 | 16 | 18 |
| 45 Lĩnh Nam Phù Dung Cảng | nam_so | Lĩnh Nam Phách Đao Môn, Phù Dung Ngự Thú Các (C3) | 7 | 8 | 13 | — | 7 | 8 |
| 46 Thiên Lôn Tuyết Lĩnh | tuyet_son | Càn Khôn Đạo Minh, Thiên Lang Minh (C1) | 11 | 13 | 18 | — | 11 | 13 |
| 47 Cực Bắc Hàn Nguyên | tuyet_son | Cực Bắc Ngự Hùng Môn (C3) | 6 | 7 | 12 | — | 6 | 7 |
| 48 Tây Cương Hỏa Diệm Lũy | sa_da | Kim Luân Đại Thừa Tự, Sa Sa Lục Đạo Khái Phỉ (C2) | 11 | 11 | 17 | 8–11 | 11 | 11 |

### Vùng yêu thú

Bậc thú → nấc tương đương: 1 = 2–4, 2 = 5–7, 3 = 8–11, 4 = 12–15, 5 = 16–18, 6 = 19 (theo nhãn trong `hung_thu.json`).

| Vùng | Loại | Nấc thú | Cảnh giới khuyến nghị (gốc) |
|---|---|---|---|
| VY-01 Khuyết Môn Huyết Quan Cổ Chiến Trường | vô chủ | 8–11 | Thông Mạch (Kỳ Kinh) |
| VY-02 Hắc Thủy Độc Chướng Đầm Lầy | vô chủ | 12–15 | Tông Sư (Ám Kình) |
| VY-03 Tử Vực Bão Cát Vàng Cổ Thành | vô chủ | 8–18 | Tông Sư (Hóa Kình) |
| VY-04 Vạn Kiếp Tuyệt Bích Hạp Cốc (Thập Vạn Đại Sơn) | vô chủ | 16–18 | Tông Sư (Viên Mãn) |
| VY-05 Ma Quỷ Tiêu Thất Tinh Hải Vực | vô chủ | 16–18 | Đại Tông Sư (Ngộ Ý) |
| VY-06 Hoàng Tuyền Phong Ma Cổ Mộ (Hoàng Long) | vô chủ | 8–11 | Đại Tông Sư (Cảm Thiên) |
| VY-07 Động Băng Vĩnh Cửu (vùng đệm Thiết Lân–Tuyết Sơn) | vô chủ | 8–11 | — |
| VY-08 Cực Bắc Vô Chủ Cấm Địa | vô chủ | 16–18 | — |
| VY-09 Tuyệt Đỉnh Vân Tiêu Cực Cảnh | vô chủ | 16–18 | — |
| VY-10 Cổ Mộ U Ám & Hang Động biên cương Đại Dực–Vân Thủy | vô chủ | 8–11 | — |
| VY-11 Miệng núi lửa ranh giới Sa Đà–Vạn Diệp | vô chủ | 16–18 | — |
| VY-12 Hẻm Núi Nham Hỏa (Sa Đà–Vân Thủy) | vô chủ | 5–7 | — |
| VY-13 Vô Cực Phong – Mê Động Hắc Cương | vô chủ | 12–15 | — |
| VY-14 Rừng Thần Mộc & Rặng Hắc Lĩnh | trong nước | 2–4 | — |
| VY-15 Vách Hoàng Long & Bắc Dực Sơn Lăng | trong nước | 8–11 | — |
| VY-16 Dãy Thiết Lĩnh | trong nước | 2–4 | — |
| VY-17 Thảo nguyên biên thùy | trong nước | 12–15 | — |
| VY-18 Rừng rậm Dạ Tộc U Cốc | trong nước | 8–11 | — |
| VY-19 Đầm Vạn Độc nội cảnh | trong nước | 2–4 | — |
| VY-20 Đỉnh Vạn Tuyết | trong nước | 12–15 | — |
| VY-21 Cổ Tháp Hoang Mạc | trong nước | 8–11 | — |

## 3. Quyền hạn vào các nút (đề xuất)

Nơi không phải ai cũng vào được. Đánh canh cửa là một lựa chọn, đổi lại thù hận lan mạnh (mục 5). Cách vào: *lệnh bài*, *thư giới thiệu*, *thân phận phù hợp* (tăng nhân, thương nhân, quan), *hối lộ*, *vũ lực*.

| Nút | Mức | Cách vào hợp lệ | Hậu quả khi đánh canh cửa |
|---|---|---|---|
| 01 Dực Kinh Hoàng Thành | kiểm tra (thành) / cấm (cung cấm) | thân phận, lệnh bài, thông hành | Huyền Ảnh Vệ truy nã toàn nước, thù cấp 4+ |
| 03 Ngân Hình Môn Tổng Nha | cấm | thư giới thiệu, thân phận quan | thù cấp 4 với Triều đình |
| 14 Long Thành (Vương Đình) | kiểm tra | thân phận, người dẫn đường | thù cấp 3–4 với Thiên Lang Minh và Vương Đình |
| 24 Thánh Thành Bạch Đài | kiểm tra | hành hương, thân phận tăng, thư giới thiệu | thù cấp 3 với Viện Tăng Già |
| 26 Băng Phách Cung (Ẩn Thế) | ẩn | đã được mời, dẫn đường, thành tích | thù cấp 4, lan sang Tuyết Sơn |
| 27 Vạn Phật Tự | kiểm tra | dâng hương, thân phận tăng | thù cấp 3 với Phật môn |
| 32 Vạn Độc Giáo Tổng Đàn | cấm | người của Cổ Thần Minh dẫn | thù cấp 4 với Vạn Diệp |
| 33 Đầm Lầy Tử Vong / 38 Khuyết Môn / 39 Vân Tiêu | cấm địa (môi trường) | chuẩn bị, mô phỏng | không có thù hận (nguy hiểm thuần môi trường) |
| 12 Bích Ba Đảo, 36 Tùng Sinh Kiếm Đạo Quán | kiểm tra | thư giới thiệu, thử thách | thù cấp 3 với thế lực nhà |

Đây là gợi ý ban đầu: danh sách đầy đủ cần rà tay sau khi chốt bản đồ.

## 4. Thông tin và xám bản đồ

| Trạng thái nút/vùng | Hiển thị | Cách có |
|---|---|---|
| Chưa biết | **xám**, không có nhãn nguy hiểm | mặc định |
| Nghe đồn | tên và mức nguy hiểm *khoảng* (dải rộng), có thể sai | hỏi người bán tin, nghe ngóng ở tửu quán |
| Đã mô phỏng | dải hẹp, thế lực chủ nút, cách vào | trả Bạc mô phỏng |
| Đã đến | chính xác theo thời điểm đã đến; cũ dần (thông tin hết hạn) | đi qua / ở lại |

Nguồn thông tin: Khất Hành Bang (rộng, rẻ, thô), tửu quán và dịch trạm (theo nút, độ trễ thấp), Thiên Nhĩ Các (đắt, chính xác, có thể bán thông tin của người chơi cho kẻ khác), NPC quen biết (tuỳ quan hệ). Mỗi nguồn có *độ tin cậy* và *độ trễ*; thông tin cũ có thể sai (thế lực đổi chủ nút, thú di chuyển).

### Số liệu tham khảo: bao nhiêu nút ở mỗi dải nấc

| Nấc | Đại cảnh giới | Chết nhanh | Nguy hiểm | Tương đối an toàn |
|---|---|---|---|---|
| 1 | Phàm Phu | 47 | 0 | 1 |
| 2 | Ngoại Luyện | 47 | 0 | 1 |
| 3 | Ngoại Luyện | 47 | 0 | 1 |
| 4 | Ngoại Luyện | 47 | 0 | 1 |
| 5 | Nội Tức | 47 | 0 | 1 |
| 6 | Nội Tức | 46 | 1 | 1 |
| 7 | Nội Tức | 43 | 3 | 2 |
| 8 | Thông Mạch | 36 | 9 | 3 |
| 9 | Thông Mạch | 26 | 17 | 5 |
| 10 | Thông Mạch | 16 | 20 | 12 |
| 11 | Thông Mạch | 10 | 18 | 20 |
| 12 | Hóa Kình / Tông Sư | 4 | 11 | 33 |
| 13 | Hóa Kình / Tông Sư | 4 | 7 | 37 |
| 14 | Hóa Kình / Tông Sư | 4 | 5 | 39 |
| 15 | Hóa Kình / Tông Sư | 4 | 1 | 43 |
| 16 | Đại Tông Sư | 0 | 5 | 43 |
| 17 | Đại Tông Sư | 0 | 5 | 43 |
| 18 | Đại Tông Sư | 0 | 0 | 48 |
| 19 | Cực Cảnh | 0 | 0 | 48 |

**Số nút mở theo đại cảnh giới** (nút lần đầu thành "tương đối an toàn" ở đại cảnh giới nào): Thông Mạch 18, Hóa Kình / Tông Sư 23, Đại Tông Sư 5, Phàm Phu 1, Nội Tức 1.

- Nút an toàn tương đối rất sớm (≤ nấc 4): Sa Mạc Bão Cát Hắc Thị.
- Nút chỉ an toàn ở nấc ≥ 17: Bích Ba Đảo Thủy Trại, Hỏa Ma Tông Sơn Môn, Linh Nhĩ Tộc Thụ Trang, Tuyệt Đỉnh Vân Tiêu Cực Cảnh, Cô Lam – Bích Hồ.

**Cảnh báo về cách đọc:** nút nào không có thế lực chủ (nên cán bộ = 0) hoặc không có thú trong vùng sẽ hiện "an toàn từ nấc 0": đó là *thiếu dữ liệu*, không phải an toàn thật. Khi test cần bổ sung hoặc gán tay.

## 5. Lan truyền thù hận (mô hình tự kích phát; tham số tham khảo)

Khi người chơi (hoặc băng của người chơi) gây thù với một thế lực F, điểm thù hận không chỉ cộng vào F mà **lan** ra theo từng NPC:

`lan(NPC) = điểm × w_chức_vụ × w_vai_trò × w_quan_hệ × 0,6^số_bước_bản_đồ × độ_tin_của_nguồn_tin`

| Chức vụ (cấp) | w_chức_vụ | | Vai trò | w_vai_trò |
|---|---|---|---|---|
| cấp 1 | 1.0 | | tinh_bao | 1.3 |
| cấp 2 | 0.9 | | chap_phap | 1.2 |
| cấp 3 | 0.7 | | ngoai_giao | 1.1 |
| cấp 4 | 0.5 | | chi_huy | 1.1 |
| cấp 5 | 0.3 | | chinh_tri | 1.1 |
| cấp 6 | 0.15 | | chien_dau | 1.0 |
| cấp 7 | 0.05 | | tai_chinh | 0.9 |
|  |  | | giao_hoc | 0.9 |
|  |  | | van_chuyen | 0.9 |
|  |  | | nghi_le | 0.9 |
|  |  | | hau_can | 0.8 |
|  |  | | y_duoc | 0.7 |
|  |  | | che_tac | 0.7 |

Quan hệ giữa NPC (hoặc thế lực) với F: cha–con 1.0, đồng minh 0.7, cùng khối 0.5, kẻ thù của kẻ thù 0.4, trung lập 0.1, đối địch -0.3 (đối địch *giảm* thù, thậm chí có thiện cảm với người chơi).

- **Ai lan nhanh hơn:** tình báo, chấp pháp, ngoại giao và chỉ huy lan nhanh (tin lan nhờ nghề); cấp càng cao càng được nghe; hậu cần, y dược, chế tác lan yếu.
- **Tự kích phát:** khi điểm thù hận của một thế lực qua mốc cấp (1–100, 101–300, …), lực lượng truy sát *suy ra* từ quy mô thế lực (bảng 2 trong tài liệu thù hận); nấc đội truy sát lấy từ khung chức vụ (mục 1), không cần bảng ngưỡng riêng.
- **Đánh canh cửa (mục 3):** hạ lính cấp 6–7 cộng điểm thấp mỗi người nhưng số người nhiều; hạ cán bộ cấp 3–5 cộng điểm lớn và lan nhanh nhờ tình báo/chấp pháp; thủ lĩnh bị hạ thì nhảy thẳng cấp thù cao.
- **Giới hạn lan:** bước bản đồ tối đa 4 (0,6⁴ ≈ 0,13); NPC chỉ nhận nếu `độ tin` đủ (có người kể hoặc chứng kiến); phần thù lan ra thấp hơn 1 điểm bị bỏ.

## 6. Thử nghiệm cần làm (bước 3–4 của đề xuất trước)

1. **Đi từ nấc 1→19 (mô phỏng không giao diện):** dùng bảng ở mục 2 và 4 làm đầu vào; kiểm tra có đoạn nấc nào gần như không có nút "nguy hiểm vừa" (khoảng trống), nút nào luôn nguy hiểm hoặc luôn an toàn (bị bỏ phí).
2. **Vòng chơi thu nhỏ:** xuất thân ở làng nhỏ, đi qua 3–4 nút (kèm hỏi tin, gặp thế lực, một sự kiện cái cớ và một lần gây thù để xem lan truyền). Đo: số lần chết, độ dài, độ ngợp thông tin.
3. Chỉnh tham số mục 5 sau khi đo (đặc biệt `0,6` mỗi bước và trọng số chức vụ).
