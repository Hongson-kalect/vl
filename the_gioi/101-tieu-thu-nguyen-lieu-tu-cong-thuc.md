# Bước 2 — Tiêu thụ nguyên liệu từ công thức — 2026-12-02

> **[ĐỀ XUẤT, SINH TỰ ĐỘNG bởi `tools/he/x12_tieu_thu_nguyen_lieu_tu_cong_thuc.js`; chưa duyệt; chưa nối game; SỐ TẠM]** Dựa trên phân bổ công thức (the_gioi/100). Dữ liệu `du_lieu/tieu_thu_nguyen_lieu.json`; CSV `xuat/tieu-thu-nguyen-lieu-theo-mon.csv`, `xuat/san-xuat-cong-thuc-theo-nut.csv`.

## 1. Mô hình
- **Cầu thành phẩm** (dân ảo, như x10): đan hồi HP 0.05, đan dưỡng 0.03, đan đột phá 0.012, vũ khí 0.006, pháp bảo 0.003, hộ thân 0.004 (đơn vị / người / tháng); nút có thế lực chiến đấu cầu vũ khí, đan hồi, đan đột phá +35% mỗi thế lực (tối đa 4); thế lực ưa loại vũ khí +0,6. Dải mua theo tầng giàu: nghèo dải 1–2, trung tới dải 4, giàu hầu như không mua dải 4–5 (đồ quý đi qua đấu giá / thế lực / người chơi). Công thức giữ cho sự kiện: không có cầu.
- **Giao cho nơi chế** (x11): cầu mỗi (nút, công thức) giao cho nơi chế **gần nhất theo đường cạnh** trong tầm (dải 1–2 ≤ 400 km, dải 3 ≤ 900, dải 4–5 ≤ 1800) còn công suất (đan 25, rèn 8 × cấp cơ sở × hệ số cấp nút: T4 0,5 · T3 1 · T2 2 · T1 3). Duyệt dải cao trước.
- **Tiêu thụ nguyên liệu** = số mẻ × (1 nguyên liệu chính + mỗi nguyên liệu phụ 1); mẻ = thành phẩm / số viên mỗi mẻ (đan) hoặc 1 (rèn); phẩm chất nguyên liệu theo dải công thức: dải 1 70% thấp, dải 3 25 / 50 / 25, dải 5 90% cao. **Cầu dùng trực tiếp** (dân dùng thảo dược, khoáng) = 0,05 × cầu thường ở x10.
- **Cung tiềm năng** (để so): điểm x08, cường độ × quy mô × đơn vị theo dải nguyên liệu (30 / 18 / 9 / 4 / 1.5). Đơn vị tạm — chỉ cho thấy món nào căng, món nào dư.

## 2. Cầu thành phẩm và công suất xưởng
- Tổng cầu thành phẩm: **5440.5 / tháng**; được giao cho nơi chế: **72.3%**; thiếu **1505.8** (đầu vào bước 3).

| Dải | Cầu | Được chế | Tỉ lệ |
|---|---|---|---|
| 1 | 2381.5 | 2322 | 97.5% |
| 2 | 1931 | 1190.9 | 61.7% |
| 3 | 1091.3 | 414.6 | 38.0% |
| 4 | 34.5 | 6.6 | 19.1% |
| 5 | 2.2 | 0.6 | 29.5% |

| Nhóm | Cầu | Thiếu | Tỉ lệ thiếu |
|---|---|---|---|
| hoi_hp | 3242.2 | 822.2 | 25.4% |
| dan_ren | 1023.5 | 260 | 25.4% |
| vu_khi | 531.9 | 124.6 | 23.4% |
| phap_bao | 102.3 | 30.3 | 29.6% |
| ho_than | 136.4 | 36.7 | 26.9% |
| dot_pha | 404.2 | 179 | 44.3% |

| Cấp nút | Cầu | Thiếu | Tỉ lệ thiếu |
|---|---|---|---|
| T4 | 381.2 | 77.9 | 20.4% |
| T3 | 683.6 | 156.9 | 23.0% |
| T2 | 1807.1 | 407.6 | 22.6% |
| T1 | 2445 | 771.4 | 31.6% |
| KDB | 123.6 | 39.1 | 31.7% |

### Công suất xưởng
| Cấp | Nút có cơ sở | Nút có việc | Công suất | Dùng | Hiệu suất |
|---|---|---|---|---|---|
| T1 | 14 | 14 | 2916 | 1319.4 | 45.2% |
| T2 | 29 | 29 | 3670 | 1296 | 35.3% |
| T3 | 41 | 41 | 2756 | 781.5 | 28.4% |
| T4 | 92 | 92 | 1463 | 488.7 | 33.4% |
| KDB | 6 | 6 | 307.5 | 49.2 | 16.0% |

- Xưởng bận nhất: Vạn Độc Giáo Tổng Đàn (T1, Vạn Diệp) 147.4; Thánh Thành Bạch Đài (T1, Tuyết Sơn) 133.9; Thanh Diệp Trại Bản Doanh (T1, Vạn Diệp) 118.9; Bồng Lai Thành Hải Cảng (T1, Phù Hải) 114.6; Giang Nam Kiếm Tông (T1, Vân Thủy) 104.9; Sa Lạc Thành Ốc Đảo (T1, Sa Đà) 104.7; Thủy Hương Phong Cầu (T2, Vân Thủy) 100; Hạc Dương Cổ Thành (T2, Đại Dực) 99.7.

## 3. Cầu nguyên liệu
- Tổng cầu nguyên liệu: xưởng **3168.8**, dùng trực tiếp **2962** / tháng. Nguyên liệu chưa có công thức nào dùng (có thể bán, chế biến phụ, cơ duyên): **41 / 156**.

| Nhóm | Số món | Cầu xưởng | Cầu trực tiếp | Cung tiềm năng | Cầu / cung | Món không ai cần | Món không điểm sinh |
|---|---|---|---|---|---|---|---|
| Dược liệu | 35 | 1438.7 | 1902.7 | 4873.8 | 0.69 | 5 | 0 |
| Thiên tài địa bảo | 12 | 61 | 16 | 25.8 | 2.99 | 5 | 0 |
| Khoáng vật | 32 | 924.6 | 805.6 | 1563.6 | 1.11 | 9 | 0 |
| Phụ liệu | 2 | 55.6 | 237.8 | 653.4 | 0.45 | 0 | 0 |
| Vật rớt yêu thú | 75 | 688.9 | 0 | 487.4 | 1.41 | 6 | 0 |

### Nguyên liệu QUÝ (dải ≥ 4, hiếm / kỳ trân) — không bán chợ, qua kênh đặc biệt
- 74 món quý. Chỉ 30.0% cung tới xưởng NPC (đấu giá, thưởng đại tỷ, bí cảnh); phần còn lại để người chơi tự kiếm / sự kiện. Xưởng NPC bị hạn chế mất **52.8** thành phẩm / tháng.

| Nguyên liệu | Dải | Hiếm | Cầu xưởng NPC | Cung tiềm năng | Kênh cấp cho NPC | Hệ số đáp ứng |
|---|---|---|---|---|---|---|
| Mật Xích Lân Cự Mãng | 4 | hiem | 5 | 1.1 | 0.3 | 6.9% |
| Huyết Xích Lân Cự Mãng | 4 | hiem | 2.1 | 0.9 | 0.3 | 12.9% |
| Nhân Sâm 50 Năm | 4 | hiem | 14.3 | 6.2 | 1.9 | 13.0% |
| Địa Tâm Nhũ | 4 | hiem | 5.3 | 2.5 | 0.8 | 14.3% |
| Lôi Tinh Thạch Cổ | 4 | hiem | 2.9 | 1.4 | 0.4 | 14.7% |
| Hạch Xích Lân Cự Mãng | 4 | ky_tran | 0.6 | 0.4 | 0.1 | 21.6% |
| Huyết Thiết Lân Cự Tê | 4 | hiem | 1.5 | 1.4 | 0.4 | 27.9% |
| Mặc Thiết | 4 | hiem | 1.4 | 1.4 | 0.4 | 31.7% |
| Tử Linh Chi Ngàn Năm | 5 | ky_tran | 0.3 | 0.4 | 0.1 | 37.0% |
| Thiên Sơn Tuyết Liên | 4 | hiem | 7.2 | 9.8 | 2.9 | 40.4% |
| Cửu Diệp Linh Chi | 4 | hiem | 3.2 | 4.7 | 1.4 | 43.7% |
| Kim Cang Tinh | 5 | ky_tran | 0.1 | 0.2 | 0.1 | 65.1% |
| Linh Tuyền Thủy | 4 | hiem | 1.7 | 3.8 | 1.1 | 67.3% |
| Mật Băng Phách Huyền Hùng | 4 | hiem | 1.1 | 2.8 | 0.8 | 72.8% |

- Công thức bị hạn chế nhiều nhất: Đại Hoàn Đan −18.9; Cửu Chuyển Hộ Mạch Đan −9; Thiên Hồi Đan −6.6; Huyết Đan Xích Lân −5.4; Trúc Cơ Dịch −4.3; Huyết Đan Thiết Lân −4.

### Món căng nhất (cầu / cung cao, không tính nguyên liệu quý)
| Nguyên liệu | Nhóm | Dải | Hiếm | Cầu | Cung | Cầu / cung |
|---|---|---|---|---|---|---|
| Huyết Huyết Bức Vương | Vật rớt yêu thú | 3 | hiem | 40.7 | 2.6 | 15.47 |
| Cốt Xích Viêm Liệp Báo | Vật rớt yêu thú | 2 | it_gap | 155.4 | 24 | 6.47 |
| Nhãn Thương Ưng Móng Thép | Vật rớt yêu thú | 1 | pho_thong | 40.6 | 7.1 | 5.75 |
| Nhân Sâm 10 Năm | Dược liệu | 3 | it_gap | 124.7 | 22.1 | 5.64 |
| Huyết Băng Tinh Mãng Xà | Vật rớt yêu thú | 3 | hiem | 41.4 | 11.5 | 3.59 |
| Ô Kim | Khoáng vật | 3 | it_gap | 49.6 | 15.9 | 3.13 |
| Thanh Đồng Cổ | Khoáng vật | 2 | it_gap | 169.4 | 55.5 | 3.05 |
| Vân Mẫu Phiến | Thiên tài địa bảo | 3 | it_gap | 75.7 | 25.8 | 2.93 |
| Cốt Huyết Bức Vương | Vật rớt yêu thú | 3 | hiem | 7 | 2.4 | 2.89 |
| Vuốt Xích Viêm Liệp Báo | Vật rớt yêu thú | 2 | it_gap | 87.2 | 33.6 | 2.59 |
| Tinh Cương | Khoáng vật | 3 | it_gap | 61.8 | 24 | 2.57 |
| Linh Chi Rừng | Dược liệu | 2 | it_gap | 99.3 | 39.6 | 2.51 |

### Món dư nhất (cầu / cung thấp, không tính nguyên liệu quý)
| Nguyên liệu | Nhóm | Dải | Hiếm | Cầu | Cung | Cầu / cung |
|---|---|---|---|---|---|---|
| Vảy Băng Tinh Mãng Xà | Vật rớt yêu thú | 3 | hiem | 0.4 | 12 | 0.04 |
| Nhãn Kim Điêu Liệp Phong | Vật rớt yêu thú | 3 | hiem | 0.9 | 16.9 | 0.06 |
| Hạch U Ảnh Báo Ma | Vật rớt yêu thú | 3 | hiem | 0.4 | 5.9 | 0.08 |
| Hạch Hắc Giáp Địa Tích | Vật rớt yêu thú | 3 | hiem | 0.7 | 7.6 | 0.1 |
| Bì Xích Viêm Liệp Báo | Vật rớt yêu thú | 2 | it_gap | 3.5 | 36.2 | 0.1 |
| Hạch Huyết Bức Vương | Vật rớt yêu thú | 3 | hiem | 0.3 | 3 | 0.1 |
| Hạch Kim Điêu Liệp Phong | Vật rớt yêu thú | 3 | hiem | 2 | 15.2 | 0.13 |
| Giáp Hắc Giáp Địa Tích | Vật rớt yêu thú | 3 | hiem | 1.5 | 6.6 | 0.22 |
| Nọc Băng Tinh Mãng Xà | Vật rớt yêu thú | 3 | hiem | 2.5 | 11.2 | 0.22 |
| Bì U Ảnh Báo Ma | Vật rớt yêu thú | 3 | hiem | 1.3 | 5.6 | 0.23 |

### Họ công thức tiêu thụ nhiều nguyên liệu nhất
| Họ | Tiêu thụ |
|---|---|
| CT-D001 | 382.8 |
| bt_Thương_Ưng_Móng_Thép | 218.2 |
| CT-D002 | 193.7 |
| CT-D010 | 172.6 |
| bt_Cửu_Tiết_Thiết_Ngô_Công | 167.8 |
| vk_thuong | 163 |
| vk_am_khi | 136.1 |
| CT-D006 | 130.3 |
| ho_than | 124.8 |
| vk_dao | 119.5 |

### Cân đối theo quốc gia (tổng cầu nguyên liệu và cung tiềm năng; khác nước = cần thương đoàn)
| Quốc gia | Cầu | Cung | Cầu / cung | Thiếu nhiều (món +Δ) | Dư nhiều (món +Δ) |
|---|---|---|---|---|---|
| Đại Dực | 1435.8 | 1666.5 | 0.86 | Đá Mài 98.2; Cốt Xích Viêm Liệp Báo 39.8; Nhân Sâm Non 35.1; Thanh Đồng Cổ 34.1 | Xuyên Khung 104.2; Gừng Núi 73.2; Mật Ong Rừng 68.6 |
| Vân Thủy | 1042.8 | 1603.2 | 0.65 | Nhân Sâm 10 Năm 40.3; Huyết Kiệt 32.7; Hồng Hoa 32; Hoàng Kỳ 26.6 | Gừng Núi 192; Ngải Cứu 163.4; Mật Ong Rừng 100.8 |
| Thiết Lân | 560.3 | 913.2 | 0.61 | Huyết Kiệt 19.3; Đá Mài 19.2; Vân Mẫu Phiến 18.1; Đương Quy 15.7 | Hoàng Kỳ 77.5; Gừng Núi 61.1; Liên Tử Hồ 59.4 |
| Sa Đà | 652.7 | 674 | 0.97 | Huyết Kiệt 33.6; Cốt Xích Viêm Liệp Báo 18.8; Cốt Toái Bổ 18.5; Thanh Đồng Cổ 17.5 | Hoàng Kỳ 67.9; Hoàng Tinh 31.1; Xuyên Khung 27.2 |
| Tuyết Sơn | 845.6 | 822.4 | 1.03 | Đá Mài 56.2; Hồng Hoa 35; Huyết Kiệt 34.4; Cốt Toái Bổ 28.7 | Mật Ong Rừng 84.5; Xuyên Khung 76.4; Đảng Sâm 63.5 |
| Vạn Diệp | 900.9 | 1023 | 0.88 | Đá Mài 29.4; Ngải Cứu 26.3; Thanh Đồng Cổ 26.1; Cốt Xích Viêm Liệp Báo 23.6 | Hoàng Kỳ 141.9; Đảng Sâm 72.7; Nhân Sâm Non 40.6 |
| Phù Hải | 683.8 | 588 | 1.16 | Đá Mài 34.9; Tục Đoạn 23.3; Thanh Đồng Cổ 19.4; Đương Quy 18.3 | Cốt Toái Bổ 49.6; Hoàng Kỳ 41.2; Nhân Sâm Non 33.6 |

## 4. Đánh giá
1. **Quy mô cầu / cung:** tổng cầu nguyên liệu 6130.8 so với cung tiềm năng 7722.1 (0.79×). Phần xưởng chiếm 51.7%; dùng trực tiếp 48.3%.
2. **Công thức quyết định nguyên liệu nào "có việc":** 115 / 156 món được xưởng dùng; 41 món (thú phụ, thảo nguyên tố, tinh hoa) không có công thức — phù hợp hàng bán, cơ duyên, biến thể sau.
3. **Cầu thành phẩm không ai chế kịp:** 27.7% (mới bao gồm ràng buộc tầm phục vụ và công suất). Dải cao thiếu nhiều nhất: dải 1 2.5%, dải 2 38.3%, dải 3 62.0%, dải 4 80.9%, dải 5 70.5%. Đây là việc của bước 3 (thương đoàn chở thành phẩm, mở rộng xưởng, giữ cầu dải 5 cho người chơi / thế lực).
4. **Nguyên liệu quý đi kênh đặc biệt:** 74 món quý không còn ở chợ; chỉ 30.0% cung chảy tới xưởng NPC nên thành phẩm dải 4–5 của NPC khan (hạn chế 52.8 / tháng), hợp ý "không mua tràn lan". Cần số lượng cơ duyên / đấu giá / thưởng / bí cảnh hợp lý: tổng cầu quý của xưởng NPC 53.7 đơn vị / tháng.
5. **Món dư nhiều ở hàng phổ thông và thú dải 3:** Hạch Huyết Bức Vương 0.1×, Bì Xích Viêm Liệp Báo 0.1×, Hạch Hắc Giáp Địa Tích 0.1×, Hạch U Ảnh Báo Ma 0.08×, Nhãn Kim Điêu Liệp Phong 0.06×, Vảy Băng Tinh Mãng Xà 0.04×; 6 / 75 món vật rớt yêu thú **không công thức nào dùng** → chỉ bán, săn để lấy, hoặc cần thêm công thức (vũ khí / pháp bảo từ thú).
6. **Lệch theo nước (cần thương đoàn bước 3):** thiếu: Tuyết Sơn 1.03, Phù Hải 1.16; dư: Vân Thủy 0.65, Thiết Lân 0.61. Đá Mài, Huyết Kiệt thiếu ở hầu hết nước (cung ít điểm), Hoàng Kỳ / Gừng Núi / Xuyên Khung dư ở nhiều nước.
7. **Xưởng không thiếu công suất mà thiếu phủ:** hiệu suất T1 45.2%, T2 35.3%, T3 28.4%, T4 33.4%, KDB 16.0%; cầu dải 3 chỉ được chế 38.0% vì công thức dải 3 giữ ở 3–5 vùng hoặc độc quyền quốc gia và tầm phục vụ ≤ 900 km. Thành phẩm dải 3–5 phải **vận chuyển** tới nút (bước 3).
8. **Cần chốt:** (a) tỉ lệ cầu / người / tháng; (b) công suất xưởng; (c) cầu dải 5 chỉ từ người chơi và thế lực (hiện dân ảo rất nhỏ); (d) chỉnh điểm hiếm ở x08 hay chấp nhận hàng quý đắt; (e) nối chợ nút (nguyên liệu bán cho xưởng) ở bước 3.
