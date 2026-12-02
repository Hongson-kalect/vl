# Bước 2 — Tiêu thụ nguyên liệu từ công thức — 2026-12-02

> **[ĐỀ XUẤT, SINH TỰ ĐỘNG bởi `tools/he/x12_tieu_thu_nguyen_lieu_tu_cong_thuc.js`; chưa duyệt; chưa nối game; SỐ TẠM]** Dựa trên phân bổ công thức (the_gioi/100). Dữ liệu `du_lieu/tieu_thu_nguyen_lieu.json`; CSV `xuat/tieu-thu-nguyen-lieu-theo-mon.csv`, `xuat/san-xuat-cong-thuc-theo-nut.csv`.

## 1. Mô hình
- **Cầu thành phẩm** (dân ảo, như x10): đan hồi HP 0.05, đan dưỡng 0.03, đan đột phá 0.012, vũ khí 0.006, pháp bảo 0.003, hộ thân 0.004 (đơn vị / người / tháng); nút có thế lực chiến đấu cầu vũ khí, đan hồi, đan đột phá +35% mỗi thế lực (tối đa 4); thế lực ưa loại vũ khí +0,6. Dải mua theo tầng giàu: nghèo dải 1–2, trung tới dải 4, giàu tới dải 5 (ít). Công thức giữ cho sự kiện: không có cầu.
- **Giao cho nơi chế** (x11): cầu mỗi (nút, công thức) giao cho nơi chế **gần nhất theo đường cạnh** trong tầm (dải 1–2 ≤ 400 km, dải 3 ≤ 900, dải 4–5 ≤ 1800) còn công suất (đan 25, rèn 8 × cấp cơ sở × hệ số cấp nút: T4 0,5 · T3 1 · T2 2 · T1 3). Duyệt dải cao trước.
- **Tiêu thụ nguyên liệu** = số mẻ × (1 nguyên liệu chính + mỗi nguyên liệu phụ 1); mẻ = thành phẩm / số viên mỗi mẻ (đan) hoặc 1 (rèn); phẩm chất nguyên liệu theo dải công thức: dải 1 70% thấp, dải 3 25 / 50 / 25, dải 5 90% cao. **Cầu dùng trực tiếp** (dân dùng thảo dược, khoáng) = 0,05 × cầu thường ở x10.
- **Cung tiềm năng** (để so): điểm x08, cường độ × quy mô × đơn vị theo dải nguyên liệu (30 / 18 / 9 / 4 / 1.5). Đơn vị tạm — chỉ cho thấy món nào căng, món nào dư.

## 2. Cầu thành phẩm và công suất xưởng
- Tổng cầu thành phẩm: **5559.4 / tháng**; được giao cho nơi chế: **72.4%**; thiếu **1533.2** (đầu vào bước 3).

| Dải | Cầu | Được chế | Tỉ lệ |
|---|---|---|---|
| 1 | 2340.3 | 2290 | 97.9% |
| 2 | 1931 | 1314 | 68.0% |
| 3 | 831.7 | 219.6 | 26.4% |
| 4 | 449.2 | 198.8 | 44.2% |
| 5 | 7.2 | 3.9 | 53.4% |

| Nhóm | Cầu | Thiếu | Tỉ lệ thiếu |
|---|---|---|---|
| vu_khi | 591 | 159.7 | 27.0% |
| phap_bao | 63.4 | 25.1 | 39.5% |
| hoi_hp | 3535.6 | 1000.6 | 28.3% |
| ho_than | 148.4 | 32.7 | 22.0% |
| dot_pha | 393 | 190.6 | 48.5% |
| dan_ren | 828 | 124.5 | 15.0% |

| Cấp nút | Cầu | Thiếu | Tỉ lệ thiếu |
|---|---|---|---|
| T4 | 373.4 | 70.6 | 18.9% |
| T3 | 675.3 | 143.3 | 21.2% |
| T2 | 1827 | 449.5 | 24.6% |
| T1 | 2560.4 | 833.1 | 32.5% |
| KDB | 123.2 | 36.7 | 29.8% |

### Công suất xưởng
| Cấp | Nút có cơ sở | Nút có việc | Công suất | Dùng | Hiệu suất |
|---|---|---|---|---|---|
| T1 | 14 | 14 | 2916 | 1327.9 | 45.5% |
| T2 | 29 | 29 | 3670 | 1269.8 | 34.6% |
| T3 | 41 | 41 | 2756 | 843.4 | 30.6% |
| T4 | 92 | 92 | 1463 | 520.5 | 35.6% |
| KDB | 6 | 6 | 307.5 | 64.6 | 21.0% |

- Xưởng bận nhất: Băng Tuyền Dịch Trấn (T2, Tuyết Sơn) 150; Vạn Phật Tự Sơn Môn (T1, Tuyết Sơn) 150; Thanh Diệp Trại Bản Doanh (T1, Vạn Diệp) 150; Vạn Độc Giáo Tổng Đàn (T1, Vạn Diệp) 147.1; Bồng Lai Thành Hải Cảng (T1, Phù Hải) 142.2; Sương Mù Trấn Thị (T2, Vạn Diệp) 100; Hạo Nhạc Kiếm Phái (T1, Đại Dực) 98.6; Thánh Thành Bạch Đài (T1, Tuyết Sơn) 92.7.

## 3. Cầu nguyên liệu
- Tổng cầu nguyên liệu: xưởng **3132.9**, dùng trực tiếp **3000.3** / tháng. Nguyên liệu chưa có công thức nào dùng (có thể bán, chế biến phụ, cơ duyên): **86 / 156**.

| Nhóm | Số món | Cầu xưởng | Cầu trực tiếp | Cung tiềm năng | Cầu / cung | Món không ai cần | Món không điểm sinh |
|---|---|---|---|---|---|---|---|
| Dược liệu | 35 | 1527.5 | 1926 | 4912 | 0.7 | 2 | 0 |
| Thiên tài địa bảo | 12 | 122 | 23.5 | 40.6 | 3.58 | 5 | 0 |
| Khoáng vật | 32 | 927.9 | 812.9 | 1580.5 | 1.1 | 9 | 0 |
| Phụ liệu | 2 | 75.2 | 237.8 | 653.4 | 0.48 | 0 | 0 |
| Vật rớt yêu thú | 75 | 480.3 | 0 | 535.6 | 0.9 | 48 | 0 |

### Món căng nhất (cầu / cung cao)
| Nguyên liệu | Nhóm | Dải | Hiếm | Cầu | Cung | Cầu / cung |
|---|---|---|---|---|---|---|
| Lôi Tinh Thạch Cổ | Thiên tài địa bảo | 4 | hiem | 53.1 | 1.4 | 37.21 |
| Hạch Xích Lân Cự Mãng | Vật rớt yêu thú | 4 | ky_tran | 14.2 | 0.4 | 32.6 |
| Mật Xích Lân Cự Mãng | Vật rớt yêu thú | 4 | hiem | 34.2 | 1.1 | 29.96 |
| Mặc Thiết | Khoáng vật | 4 | hiem | 28 | 1.4 | 19.42 |
| Kim Cang Tinh | Khoáng vật | 5 | ky_tran | 2.2 | 0.2 | 10.89 |
| Giáp Huyết Chu Độc Tướng | Vật rớt yêu thú | 4 | hiem | 22.4 | 3 | 7.53 |
| Cốt Băng Phách Huyền Hùng | Vật rớt yêu thú | 4 | hiem | 18.3 | 2.5 | 7.21 |
| Hỗn Nguyên Tinh Kim | Khoáng vật | 5 | ky_tran | 1.6 | 0.2 | 7.1 |
| Địa Tâm Nhũ | Thiên tài địa bảo | 4 | hiem | 17.9 | 2.5 | 7.07 |
| Nhân Sâm 50 Năm | Dược liệu | 4 | hiem | 42.9 | 6.2 | 6.95 |
| Xích Tinh Kim | Khoáng vật | 4 | hiem | 46.2 | 6.7 | 6.86 |
| Cốt Thiết Lân Cự Tê | Vật rớt yêu thú | 4 | hiem | 8.8 | 1.5 | 5.87 |

### Món dư nhất (cầu / cung thấp)
| Nguyên liệu | Nhóm | Dải | Hiếm | Cầu | Cung | Cầu / cung |
|---|---|---|---|---|---|---|
| Hắc Liên Ngàn Năm | Dược liệu | 5 | ky_tran | 0 | 0.3 | 0.03 |
| Hạch Hắc Giáp Địa Tích | Vật rớt yêu thú | 3 | hiem | 0.7 | 7.6 | 0.1 |
| Hạch Kim Điêu Liệp Phong | Vật rớt yêu thú | 3 | hiem | 1.5 | 15.2 | 0.1 |
| Mật Băng Tinh Mãng Xà | Vật rớt yêu thú | 3 | hiem | 1.5 | 13.3 | 0.12 |
| Hạch U Ảnh Báo Ma | Vật rớt yêu thú | 3 | hiem | 1 | 5.9 | 0.17 |
| Hàn Đàm Tinh | Thiên tài địa bảo | 4 | hiem | 0.7 | 2.8 | 0.26 |
| Gừng Núi | Dược liệu | 1 | pho_thong | 126.8 | 436.7 | 0.29 |
| Hạch Viêm Nham Cự Quy | Vật rớt yêu thú | 5 | ky_tran | 0.1 | 0.5 | 0.29 |
| Vũ Kim Điêu Liệp Phong | Vật rớt yêu thú | 3 | hiem | 6 | 17.9 | 0.33 |
| Xuyên Khung | Dược liệu | 1 | pho_thong | 167.5 | 501.4 | 0.33 |

### Họ công thức tiêu thụ nhiều nguyên liệu nhất
| Họ | Tiêu thụ |
|---|---|
| CT-D001 | 382.8 |
| CT-D002 | 252.6 |
| ho_than | 241.6 |
| vk_thuong | 203.4 |
| vk_am_khi | 187.5 |
| CT-D006 | 162.8 |
| CT-D010 | 161.7 |
| vk_kiem | 155.3 |
| vk_dao | 145.7 |
| vk_cung | 132.6 |

### Cân đối theo quốc gia (tổng cầu nguyên liệu và cung tiềm năng; khác nước = cần thương đoàn)
| Quốc gia | Cầu | Cung | Cầu / cung | Thiếu nhiều (món +Δ) | Dư nhiều (món +Δ) |
|---|---|---|---|---|---|
| Đại Dực | 1431 | 1666.5 | 0.86 | Đá Mài 84.9; Nhân Sâm Non 52.3; Cốt Xích Viêm Liệp Báo 30.9; Huyết Kiệt 29.5 | Xuyên Khung 102.2; Gừng Núi 73.2; Mật Ong Rừng 61.2 |
| Vân Thủy | 999.8 | 1603.2 | 0.62 | Hồng Hoa 33.5; Hoàng Kỳ 28.1; Huyết Kiệt 26.4; Cốt Xích Viêm Liệp Báo 20.2 | Gừng Núi 192; Ngải Cứu 167.8; Mật Ong Rừng 103.4 |
| Thiết Lân | 536.1 | 913.2 | 0.59 | Huyết Kiệt 20.7; Đá Mài 16.7; Đương Quy 16.4; Cốt Toái Bổ 16.4 | Hoàng Kỳ 76.8; Gừng Núi 61.1; Liên Tử Hồ 59.4 |
| Sa Đà | 598.7 | 674 | 0.89 | Huyết Kiệt 35.3; Cốt Toái Bổ 20.2; Ngải Cứu 12.3; Đương Quy 12.1 | Hoàng Kỳ 67; Hoàng Tinh 39.9; Xuyên Khung 26.4 |
| Tuyết Sơn | 946.4 | 822.4 | 1.15 | Đá Mài 55.9; Huyết Kiệt 42.5; Hồng Hoa 36.2; Mật Xích Lân Cự Mãng 32.4 | Mật Ong Rừng 83.5; Xuyên Khung 75.3; Đảng Sâm 62.5 |
| Vạn Diệp | 910.2 | 1023 | 0.89 | Huyết Kiệt 27.1; Mật Thiết Bì Hắc Hùng 24.7; Đá Mài 23.6; Nhân Sâm 10 Năm 23.5 | Hoàng Kỳ 140.8; Đảng Sâm 71.1; Nhân Sâm Non 33.4 |
| Phù Hải | 698.7 | 588 | 1.19 | Đá Mài 38.9; Tục Đoạn 25.2; Huyết Kiệt 22.1; Đương Quy 19.3 | Cốt Toái Bổ 47.7; Hoàng Kỳ 40.3; Nhân Sâm Non 27.5 |

## 4. Đánh giá
1. **Quy mô cầu / cung:** tổng cầu nguyên liệu 6133.2 so với cung tiềm năng 7722.1 (0.79×). Phần xưởng chiếm 51.1%; dùng trực tiếp 48.9%.
2. **Công thức quyết định nguyên liệu nào "có việc":** 70 / 156 món được xưởng dùng; 86 món (thú phụ, thảo nguyên tố, tinh hoa) không có công thức — phù hợp hàng bán, cơ duyên, biến thể sau.
3. **Cầu thành phẩm không ai chế kịp:** 27.6% (mới bao gồm ràng buộc tầm phục vụ và công suất). Dải cao thiếu nhiều nhất: dải 1 2.1%, dải 2 32.0%, dải 3 73.6%, dải 4 55.8%, dải 5 46.6%. Đây là việc của bước 3 (thương đoàn chở thành phẩm, mở rộng xưởng, giữ cầu dải 5 cho người chơi / thế lực).
4. **Căng chủ yếu ở nguyên liệu hiếm dải 4–5**, không phải ở hàng phổ thông: Lôi Tinh Thạch Cổ 37.2×, Hạch Xích Lân Cự Mãng 32.6×, Mật Xích Lân Cự Mãng 30×, Mặc Thiết 19.4×. Nhiều công thức dải 4 dùng chung một nguyên liệu chính (ví dụ Mặc Thiết cho cả họ vũ khí) trong khi chỉ có 1–3 điểm sinh. Hướng xử lý: tăng số điểm / cường độ cho khoáng và địa bảo dải 4 ở x08, hoặc chấp nhận hàng đắt, hoặc giảm cầu dân ảo dải 4–5 (đã chỉ cho giàu).
5. **Món dư nhiều ở hàng phổ thông và thú dải 3:** Hàn Đàm Tinh 0.26×, Hạch U Ảnh Báo Ma 0.17×, Mật Băng Tinh Mãng Xà 0.12×, Hạch Kim Điêu Liệp Phong 0.1×, Hạch Hắc Giáp Địa Tích 0.1×, Hắc Liên Ngàn Năm 0.03×; 48 / 75 món vật rớt yêu thú **không công thức nào dùng** → chỉ bán, săn để lấy, hoặc cần thêm công thức (vũ khí / pháp bảo từ thú).
6. **Lệch theo nước (cần thương đoàn bước 3):** thiếu: Tuyết Sơn 1.15, Phù Hải 1.19; dư: Vân Thủy 0.62, Thiết Lân 0.59. Đá Mài, Huyết Kiệt thiếu ở hầu hết nước (cung ít điểm), Hoàng Kỳ / Gừng Núi / Xuyên Khung dư ở nhiều nước.
7. **Xưởng không thiếu công suất mà thiếu phủ:** hiệu suất T1 45.5%, T2 34.6%, T3 30.6%, T4 35.6%, KDB 21.0%; cầu dải 3 chỉ được chế 26.4% vì công thức dải 3 giữ ở 3–5 vùng hoặc độc quyền quốc gia và tầm phục vụ ≤ 900 km. Thành phẩm dải 3–5 phải **vận chuyển** tới nút (bước 3).
8. **Cần chốt:** (a) tỉ lệ cầu / người / tháng; (b) công suất xưởng; (c) cầu dải 5 chỉ từ người chơi và thế lực (hiện dân ảo rất nhỏ); (d) chỉnh điểm hiếm ở x08 hay chấp nhận hàng quý đắt; (e) nối chợ nút (nguyên liệu bán cho xưởng) ở bước 3.
