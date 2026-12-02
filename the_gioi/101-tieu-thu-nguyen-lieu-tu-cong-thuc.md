# Bước 2 — Tiêu thụ nguyên liệu từ công thức — 2026-12-02

> **[ĐỀ XUẤT, SINH TỰ ĐỘNG bởi `tools/he/x12_tieu_thu_nguyen_lieu_tu_cong_thuc.js`; chưa duyệt; chưa nối game; SỐ TẠM]** Dựa trên phân bổ công thức (the_gioi/100). Dữ liệu `du_lieu/tieu_thu_nguyen_lieu.json`; CSV `xuat/tieu-thu-nguyen-lieu-theo-mon.csv`, `xuat/san-xuat-cong-thuc-theo-nut.csv`.

## 1. Mô hình
- **Cầu thành phẩm** (dân ảo, như x10): đan hồi HP 0.05, đan dưỡng 0.03, đan đột phá 0.012, vũ khí 0.006, pháp bảo 0.003, hộ thân 0.004 (đơn vị / người / tháng); nút có thế lực chiến đấu cầu vũ khí, đan hồi, đan đột phá +35% mỗi thế lực (tối đa 4); thế lực ưa loại vũ khí +0,6. Dải mua theo tầng giàu: nghèo dải 1–2, trung tới dải 4, giàu hầu như không mua dải 4–5 (đồ quý đi qua đấu giá / thế lực / người chơi). Công thức giữ cho sự kiện: không có cầu.
- **Giao cho nơi chế** (x11): cầu mỗi (nút, công thức) giao cho nơi chế **gần nhất theo đường cạnh** trong tầm (dải 1–2 ≤ 400 km, dải 3 ≤ 900, dải 4–5 ≤ 1800) còn công suất (đan 25, rèn 8 × cấp cơ sở × hệ số cấp nút: T4 0,5 · T3 1 · T2 2 · T1 3). Duyệt dải cao trước.
- **Tiêu thụ nguyên liệu** = số mẻ × (1 nguyên liệu chính + mỗi nguyên liệu phụ 1); mẻ = thành phẩm / số viên mỗi mẻ (đan) hoặc 1 (rèn); phẩm chất nguyên liệu theo dải công thức: dải 1 70% thấp, dải 3 25 / 50 / 25, dải 5 90% cao. **Cầu dùng trực tiếp** (dân dùng thảo dược, khoáng) = 0,05 × cầu thường ở x10.
- **Cung tiềm năng** (để so): điểm x08, cường độ × quy mô × đơn vị theo dải nguyên liệu (30 / 18 / 9 / 4 / 1.5). Đơn vị tạm — chỉ cho thấy món nào căng, món nào dư.

## 2. Cầu thành phẩm và công suất xưởng
- Tổng cầu thành phẩm: **5440.5 / tháng**; được giao cho nơi chế: **94.9%**; thiếu **276.9** (đầu vào bước 3).

| Dải | Cầu | Được chế | Tỉ lệ |
|---|---|---|---|
| 1 | 2381.5 | 2376.4 | 99.8% |
| 2 | 1931 | 1859.3 | 96.3% |
| 3 | 1091.3 | 919.5 | 84.3% |
| 4 | 34.5 | 7.4 | 21.3% |
| 5 | 2.2 | 0.9 | 43.0% |

| Nhóm | Cầu | Thiếu | Tỉ lệ thiếu |
|---|---|---|---|
| hoi_hp | 3242.2 | 68.1 | 2.1% |
| dan_ren | 1023.5 | 34.6 | 3.4% |
| vu_khi | 531.9 | 27.1 | 5.1% |
| phap_bao | 102.3 | 10.3 | 10.1% |
| ho_than | 136.4 | 14.2 | 10.4% |
| dot_pha | 404.2 | 16.9 | 4.2% |

| Cấp nút | Cầu | Thiếu | Tỉ lệ thiếu |
|---|---|---|---|
| T4 | 381.2 | 14.5 | 3.8% |
| T3 | 683.6 | 30.2 | 4.4% |
| T2 | 1807.1 | 50.5 | 2.8% |
| T1 | 2445 | 66 | 2.7% |
| KDB | 123.6 | 10 | 8.1% |

### Công suất xưởng
| Cấp | Nút có cơ sở | Nút có việc | Công suất | Dùng | Hiệu suất |
|---|---|---|---|---|---|
| T1 | 14 | 14 | 2916 | 1548.8 | 53.1% |
| T2 | 29 | 29 | 3670 | 1731.8 | 47.2% |
| T3 | 41 | 41 | 2756 | 1134 | 41.1% |
| T4 | 92 | 92 | 1463 | 583.5 | 39.9% |
| KDB | 6 | 6 | 307.5 | 165.6 | 53.8% |

- Xưởng bận nhất: Giang Nam Kiếm Tông (T1, Vân Thủy) 150; Vạn Độc Giáo Tổng Đàn (T1, Vạn Diệp) 150; Thánh Thành Bạch Đài (T1, Tuyết Sơn) 149.5; Sa Lạc Thành Ốc Đảo (T1, Sa Đà) 146.8; Tùng Sinh Kiếm Đạo Quán (T1, Phù Hải) 142.2; Thanh Diệp Trại Bản Doanh (T1, Vạn Diệp) 135.2; Thiên Lôn Tuyết Lĩnh (T2, Tuyết Sơn) 127.5; Bồng Lai Thành Hải Cảng (T1, Phù Hải) 121.4.

## 3. Cầu nguyên liệu
- Tổng cầu nguyên liệu: xưởng **4141.5**, dùng trực tiếp **2962** / tháng. Nguyên liệu chưa có công thức nào dùng (có thể bán, chế biến phụ, cơ duyên): **41 / 156**.

| Nhóm | Số món | Cầu xưởng | Cầu trực tiếp | Cung tiềm năng | Cầu / cung | Món không ai cần | Món không điểm sinh |
|---|---|---|---|---|---|---|---|
| Dược liệu | 35 | 1891.3 | 1902.7 | 4873.8 | 0.78 | 5 | 0 |
| Thiên tài địa bảo | 12 | 105.7 | 16 | 25.8 | 4.72 | 5 | 0 |
| Khoáng vật | 32 | 1120.8 | 805.6 | 1563.6 | 1.23 | 9 | 0 |
| Phụ liệu | 2 | 70 | 237.8 | 653.4 | 0.47 | 0 | 0 |
| Vật rớt yêu thú | 75 | 953.6 | 0 | 487.4 | 1.96 | 6 | 0 |

### Nguyên liệu QUÝ (dải ≥ 4, hiếm / kỳ trân) — không bán chợ, qua kênh đặc biệt
- 74 món quý. Chỉ 30.0% cung tới xưởng NPC (đấu giá, thưởng đại tỷ, bí cảnh); phần còn lại để người chơi tự kiếm / sự kiện. Xưởng NPC bị hạn chế mất **105.7** thành phẩm / tháng.

| Nguyên liệu | Dải | Hiếm | Cầu xưởng NPC | Cung tiềm năng | Kênh cấp cho NPC | Hệ số đáp ứng |
|---|---|---|---|---|---|---|
| Mật Xích Lân Cự Mãng | 4 | hiem | 11.6 | 1.1 | 0.3 | 3.0% |
| Địa Tâm Nhũ | 4 | hiem | 18.1 | 2.5 | 0.8 | 4.2% |
| Nhân Sâm 50 Năm | 4 | hiem | 24.5 | 6.2 | 1.9 | 7.6% |
| Huyết Xích Lân Cự Mãng | 4 | hiem | 2.5 | 0.9 | 0.3 | 10.8% |
| Lôi Tinh Thạch Cổ | 4 | hiem | 3.5 | 1.4 | 0.4 | 12.2% |
| Linh Tuyền Thủy | 4 | hiem | 8 | 3.8 | 1.1 | 14.3% |
| Cửu Diệp Linh Chi | 4 | hiem | 9.7 | 4.7 | 1.4 | 14.4% |
| Huyết Thiết Lân Cự Tê | 4 | hiem | 2.5 | 1.4 | 0.4 | 17.1% |
| Hạch Xích Lân Cự Mãng | 4 | ky_tran | 0.7 | 0.4 | 0.1 | 18.8% |
| Mặc Thiết | 4 | hiem | 1.9 | 1.4 | 0.4 | 22.5% |
| Tử Linh Chi Ngàn Năm | 5 | ky_tran | 0.5 | 0.4 | 0.1 | 25.8% |
| Thiên Sơn Tuyết Liên | 4 | hiem | 9.7 | 9.8 | 2.9 | 30.1% |
| Kim Cang Tinh | 5 | ky_tran | 0.2 | 0.2 | 0.1 | 36.1% |
| Hỗn Nguyên Tinh Kim | 5 | ky_tran | 0.1 | 0.2 | 0.1 | 66.1% |

- Công thức bị hạn chế nhiều nhất: Cửu Chuyển Hộ Mạch Đan −28.3; Đại Hoàn Đan −27; Trúc Cơ Dịch −22.9; Thiên Hồi Đan −7.2; Huyết Đan Xích Lân −6.9; Huyết Đan Thiết Lân −6.9.

### Món căng nhất (cầu / cung cao, không tính nguyên liệu quý)
| Nguyên liệu | Nhóm | Dải | Hiếm | Cầu | Cung | Cầu / cung |
|---|---|---|---|---|---|---|
| Huyết Huyết Bức Vương | Vật rớt yêu thú | 3 | hiem | 67.6 | 2.6 | 25.66 |
| Nhân Sâm 10 Năm | Dược liệu | 3 | it_gap | 210.9 | 22.1 | 9.53 |
| Cốt Xích Viêm Liệp Báo | Vật rớt yêu thú | 2 | it_gap | 184 | 24 | 7.66 |
| Nhãn Thương Ưng Móng Thép | Vật rớt yêu thú | 1 | pho_thong | 48.1 | 7.1 | 6.81 |
| Huyết Băng Tinh Mãng Xà | Vật rớt yêu thú | 3 | hiem | 67.6 | 11.5 | 5.86 |
| Vân Mẫu Phiến | Thiên tài địa bảo | 3 | it_gap | 120.1 | 25.8 | 4.66 |
| Ô Kim | Khoáng vật | 3 | it_gap | 67.7 | 15.9 | 4.27 |
| Dịch Hắc Giáp Địa Tích | Vật rớt yêu thú | 3 | hiem | 26.8 | 7 | 3.8 |
| Tinh Cương | Khoáng vật | 3 | it_gap | 87.3 | 24 | 3.63 |
| Tâm U Ảnh Báo Ma | Vật rớt yêu thú | 3 | hiem | 26.1 | 7.4 | 3.54 |
| Cốt Huyết Bức Vương | Vật rớt yêu thú | 3 | hiem | 8.4 | 2.4 | 3.45 |
| Thanh Đồng Cổ | Khoáng vật | 2 | it_gap | 187.6 | 55.5 | 3.38 |

### Món dư nhất (cầu / cung thấp, không tính nguyên liệu quý)
| Nguyên liệu | Nhóm | Dải | Hiếm | Cầu | Cung | Cầu / cung |
|---|---|---|---|---|---|---|
| Vảy Băng Tinh Mãng Xà | Vật rớt yêu thú | 3 | hiem | 1 | 12 | 0.08 |
| Nhãn Kim Điêu Liệp Phong | Vật rớt yêu thú | 3 | hiem | 1.5 | 16.9 | 0.09 |
| Bì Xích Viêm Liệp Báo | Vật rớt yêu thú | 2 | it_gap | 4 | 36.2 | 0.11 |
| Hạch Hắc Giáp Địa Tích | Vật rớt yêu thú | 3 | hiem | 1.3 | 7.6 | 0.17 |
| Hạch Kim Điêu Liệp Phong | Vật rớt yêu thú | 3 | hiem | 3.2 | 15.2 | 0.21 |
| Hạch U Ảnh Báo Ma | Vật rớt yêu thú | 3 | hiem | 1.3 | 5.9 | 0.22 |
| Giáp Hắc Giáp Địa Tích | Vật rớt yêu thú | 3 | hiem | 1.7 | 6.6 | 0.26 |
| Gừng Núi | Dược liệu | 1 | pho_thong | 126.8 | 436.7 | 0.29 |
| Bì U Ảnh Báo Ma | Vật rớt yêu thú | 3 | hiem | 1.7 | 5.6 | 0.3 |
| Xuyên Khung | Dược liệu | 1 | pho_thong | 159.4 | 501.4 | 0.32 |

### Họ công thức tiêu thụ nhiều nguyên liệu nhất
| Họ | Tiêu thụ |
|---|---|
| CT-D001 | 383.5 |
| CT-D002 | 344.8 |
| bt_Thương_Ưng_Móng_Thép | 258.1 |
| CT-D010 | 256.8 |
| vk_thuong | 201.5 |
| bt_Cửu_Tiết_Thiết_Ngô_Công | 185.1 |
| bt_Băng_Tinh_Mãng_Xà | 169.6 |
| vk_am_khi | 166.2 |
| ho_than | 158 |
| vk_kiem | 147.4 |

### Cân đối theo quốc gia (tổng cầu nguyên liệu và cung tiềm năng; khác nước = cần thương đoàn)
| Quốc gia | Cầu | Cung | Cầu / cung | Thiếu nhiều (món +Δ) | Dư nhiều (món +Δ) |
|---|---|---|---|---|---|
| Đại Dực | 1563.1 | 1666.5 | 0.94 | Đá Mài 107.1; Nhân Sâm Non 50.9; Cốt Xích Viêm Liệp Báo 43.6; Thanh Đồng Cổ 37.4 | Xuyên Khung 104.2; Gừng Núi 73.2; Mật Ong Rừng 63.6 |
| Vân Thủy | 1239.4 | 1603.2 | 0.77 | Nhân Sâm 10 Năm 55.7; Nhân Sâm Non 48; Huyết Kiệt 48; Hồng Hoa 32 | Gừng Núi 192; Ngải Cứu 163.4; Mật Ong Rừng 97.4 |
| Thiết Lân | 728.6 | 913.2 | 0.8 | Vân Mẫu Phiến 40; Huyết Kiệt 39; Tinh Cương 28.5; Huyết Băng Tinh Mãng Xà 26.7 | Hoàng Kỳ 77.4; Gừng Núi 61.1; Liên Tử Hồ 59.4 |
| Sa Đà | 771 | 674 | 1.14 | Huyết Kiệt 33.7; Huyết Huyết Bức Vương 29.8; Nhân Sâm 10 Năm 25; Dịch Hắc Giáp Địa Tích 23 | Hoàng Kỳ 67.9; Xuyên Khung 27.2; Tục Đoạn 24.7 |
| Tuyết Sơn | 924.7 | 822.4 | 1.12 | Đá Mài 60.4; Huyết Kiệt 45.7; Hồng Hoa 35; Cốt Toái Bổ 28.7 | Mật Ong Rừng 83.6; Xuyên Khung 76.4; Đảng Sâm 62.6 |
| Vạn Diệp | 1060.5 | 1023 | 1.04 | Mật Thiết Bì Hắc Hùng 35.6; Nhân Sâm 10 Năm 35.4; Đá Mài 33.3; Thanh Đồng Cổ 27 | Hoàng Kỳ 141.9; Đảng Sâm 70.9; Nhân Sâm Non 29.1 |
| Phù Hải | 789.7 | 588 | 1.34 | Đá Mài 44.3; Huyết Kiệt 24.2; Tục Đoạn 23.3; Thanh Đồng Cổ 21.5 | Cốt Toái Bổ 49.6; Hoàng Kỳ 41.2; Nhân Sâm Non 18.5 |

## 4. Đánh giá
1. **Quy mô cầu / cung:** tổng cầu nguyên liệu 7103.5 so với cung tiềm năng 7722.1 (0.92×). Phần xưởng chiếm 58.3%; dùng trực tiếp 41.7%.
2. **Công thức quyết định nguyên liệu nào "có việc":** 115 / 156 món được xưởng dùng; 41 món (thú phụ, thảo nguyên tố, tinh hoa) không có công thức — phù hợp hàng bán, cơ duyên, biến thể sau.
3. **Cầu thành phẩm không ai chế kịp:** 5.1% (mới bao gồm ràng buộc tầm phục vụ và công suất). Dải cao thiếu nhiều nhất: dải 1 0.2%, dải 2 3.7%, dải 3 15.7%, dải 4 78.7%, dải 5 57.0%. Đây là việc của bước 3 (thương đoàn chở thành phẩm, mở rộng xưởng, giữ cầu dải 5 cho người chơi / thế lực).
4. **Nguyên liệu quý đi kênh đặc biệt:** 74 món quý không còn ở chợ; chỉ 30.0% cung chảy tới xưởng NPC nên thành phẩm dải 4–5 của NPC khan (hạn chế 105.7 / tháng), hợp ý "không mua tràn lan". Cần số lượng cơ duyên / đấu giá / thưởng / bí cảnh hợp lý: tổng cầu quý của xưởng NPC 103.6 đơn vị / tháng.
5. **Món dư nhiều ở hàng phổ thông và thú dải 3:** Hạch U Ảnh Báo Ma 0.22×, Hạch Kim Điêu Liệp Phong 0.21×, Hạch Hắc Giáp Địa Tích 0.17×, Bì Xích Viêm Liệp Báo 0.11×, Nhãn Kim Điêu Liệp Phong 0.09×, Vảy Băng Tinh Mãng Xà 0.08×; 6 / 75 món vật rớt yêu thú **không công thức nào dùng** → chỉ bán, săn để lấy, hoặc cần thêm công thức (vũ khí / pháp bảo từ thú).
6. **Lệch theo nước (cần thương đoàn bước 3):** thiếu: Sa Đà 1.14, Tuyết Sơn 1.12, Vạn Diệp 1.04, Phù Hải 1.34; dư: không. Đá Mài, Huyết Kiệt thiếu ở hầu hết nước (cung ít điểm), Hoàng Kỳ / Gừng Núi / Xuyên Khung dư ở nhiều nước.
7. **Xưởng không thiếu công suất mà thiếu phủ:** hiệu suất T1 53.1%, T2 47.2%, T3 41.1%, T4 39.9%, KDB 53.8%; cầu dải 3 chỉ được chế 84.3% vì công thức dải 3 giữ ở 3–5 vùng hoặc độc quyền quốc gia và tầm phục vụ ≤ 900 km. Thành phẩm dải 3–5 phải **vận chuyển** tới nút (bước 3).
8. **Cần chốt:** (a) tỉ lệ cầu / người / tháng; (b) công suất xưởng; (c) cầu dải 5 chỉ từ người chơi và thế lực (hiện dân ảo rất nhỏ); (d) chỉnh điểm hiếm ở x08 hay chấp nhận hàng quý đắt; (e) nối chợ nút (nguyên liệu bán cho xưởng) ở bước 3.

## 5. Bước 3 — phân phối thành phẩm (thương đoàn)

- Tầm phục vụ gần 400 / 400 / 900 / 1800 / 1800 km; tầm thương đoàn 900 / 900 / 2500 / 4000 / 4000 km (dải 1–5). Phần thiếu được chở từ nơi chế còn công suất, gần nhất trước.
- Chở được **1281.7** / tháng trên **2564** tuyến (xưởng → nút), quãng đường trung bình có trọng số **1077 km**. Sau khi chở: được chế / giao **94.9%** cầu (trước bước 3: 73.3%; còn thiếu 276.9, trong đó 105.7 do thiếu nguyên liệu quý, 83 nơi chế có chở hàng đi).

| Dải | Chở / tháng | Km trung bình | Tỉ lệ cầu đáp ứng |
|---|---|---|---|
| 1 | 54.4 | 624 | 99.8% |
| 2 | 668.4 | 638 | 96.3% |
| 3 | 550.9 | 1637 | 84.3% |
| 4 | 7.1 | 2228 | 21.3% |
| 5 | 0.9 | 2590 | 43.0% |

- Phần còn thiếu 276.9: không có nơi chế nào nối được 0; nơi chế quá xa 89.6; nơi chế gần đủ nhưng hết công suất 81.6. Danh sách tuyến: xuat/tuyen-van-chuyen-thanh-pham.csv.

