# Phân bổ công thức (đan + rèn) theo vùng, quốc gia, thế lực, sự kiện — bước 1 — 2026-12-02

> **[ĐỀ XUẤT, SINH TỰ ĐỘNG bởi `tools/he/x11_phan_bo_cong_thuc.js`; chưa duyệt; chưa nối game; SỐ TẠM]** Theo yêu cầu: phân công thức trước, rồi dựa vào đó tính mức tiêu thụ nguyên liệu (bước 2) và phân phối ngược thành phẩm về các nút (bước 3). Dữ liệu `du_lieu/cong_thuc_phan_bo.json`; CSV `the_gioi/xuat/cong-thuc-phan-bo.csv`, `nut-cong-thuc.csv`.

## 1. Nguyên tắc
- **81 công thức**: 17 đan (hồi HP, dưỡng, đột phá), 35 vũ khí (7 loại × 5 dải), 24 pháp bảo (6 họ × 4 dải), 5 pháp bảo hộ thân. Cơ sở cấp 1 / 2 / 3 theo dải (1–2 / 3–4 / 5).
- **Cơ sở của nút** (suy từ địa điểm có sẵn): đan = y quán (T4 cấp 1, trấn trở lên cấp 2), y đường (tông môn) cấp 2, văn phòng đan dược cấp 3 nếu C1–C3; rèn = tiệm rèn (cấp 1 / 2), xưởng chế tác cấp 3, văn phòng rèn binh khí cấp 3 nếu C3; **pháp bảo** cần xưởng chế tác hoặc văn phòng cơ quan / đạo môn / phật môn / rèn binh khí.
- **5 lớp**: phổ thông (dải 1 mọi vùng; dải 2 phần lớn vùng, mỗi nước ≥ 1 vùng) · theo vùng (dải 3: 3–5 vùng, ưu tiên nơi có nguyên liệu) · **độc quyền quốc gia** (2 / nước, dải 3–4, ưu tiên hệ nguyên liệu của nước) · **độc quyền thế lực** (dải 4–5 còn lại, thế lực chuyên nghề C1–C3: kiếm đạo → kiếm, phật môn / cái bang → quyền / côn, ngư thú / lang nhân → cung, độc cổ vu / sát thủ → ám khí, đan dược → đan / hộ mệnh, đạo môn / cơ quan → pháp bảo) · **giữ cho sự kiện** (6 công thức dải 5 + 3 dải 4: không ai giữ).
- Họ công thức có **thang dải**: bản dải cao của vùng / quốc gia chỉ nằm ở nơi đã có bản thấp hơn cùng họ.

## 2. Kết quả
| Lớp | Số công thức |
|---|---|
| Phổ thông (dải 1–2) | 31 |
| Theo vùng (dải 3) | 7 |
| Độc quyền quốc gia | 14 |
| Độc quyền thế lực | 20 |
| Giữ cho sự kiện | 9 |

- Nút có cơ sở chế: 182; số công thức mỗi nút (TB): T1 27.5 · T2 24.9 · T3 23.0 · T4 12.7 · KDB 21.3.
- Nơi chế khả thi về nguyên liệu chính (cùng nước hoặc ≤ 30 đơn vị bản đồ có điểm sản): **91%** (3054 / 3343 cặp công thức–nút).
- Kiểm: mọi công thức không phải "sự kiện" đều có nơi chế; mọi nút có cơ sở đều biết ít nhất 1 công thức.

### Theo quốc gia (công thức chế được trong nước)
| Quốc gia | Nút có cơ sở | Tổng | Đan | Loại vũ khí | Dải 1 / 2 / 3 / 4 / 5 | Phổ thông | Vùng | Quốc gia | Thế lực |
|---|---|---|---|---|---|---|---|---|---|
| Đại Dực | 52 | 49 | 10 | 7/7 | 13 / 18 / 5 / 9 / 4 | 31 | 4 | 2 | 12 |
| Vân Thủy | 40 | 44 | 10 | 7/7 | 13 / 18 / 9 / 3 / 1 | 31 | 7 | 2 | 4 |
| Thiết Lân | 17 | 46 | 10 | 7/7 | 13 / 18 / 8 / 5 / 2 | 31 | 6 | 2 | 7 |
| Sa Đà | 17 | 40 | 11 | 7/7 | 13 / 18 / 3 / 6 / 0 | 31 | 1 | 2 | 6 |
| Tuyết Sơn | 20 | 41 | 10 | 7/7 | 13 / 18 / 5 / 4 / 1 | 31 | 3 | 2 | 5 |
| Vạn Diệp | 18 | 42 | 12 | 7/7 | 13 / 18 / 7 / 3 / 1 | 31 | 5 | 2 | 4 |
| Phù Hải | 17 | 40 | 10 | 7/7 | 13 / 18 / 5 / 2 / 2 | 31 | 3 | 2 | 4 |

### Độc quyền quốc gia
| Công thức | Dải | Nước | Nút chế được | Nguyên liệu chính khả thi |
|---|---|---|---|---|
| Đại Hồi Huyết Đan | 3 | Vạn Diệp | 10 | 100% |
| Hành Mạch Tán | 3 | Sa Đà | 9 | 100% |
| Tiểu Hoàn Đan | 3 | Phù Hải | 9 | 100% |
| Trúc Cơ Dịch | 3 | Thiết Lân | 8 | 100% |
| Cửu Chuyển Hộ Mạch Đan | 3 | Vạn Diệp | 10 | 100% |
| Huyền Thiết Quyền Thủ | 3 | Phù Hải | 10 | 50% |
| Huyền Thiết Kiếm | 3 | Vân Thủy | 17 | 100% |
| Huyền Thiết Đao | 3 | Thiết Lân | 13 | 100% |
| Huyền Thiết Cung | 3 | Sa Đà | 10 | 70% |
| Huyền Thiết Phi Tiêu | 3 | Tuyết Sơn | 12 | 100% |
| Trấn Hồn Linh (Trung) | 3 | Đại Dực | 15 | 67% |
| Thúc Phong Phiến (Trung) | 3 | Tuyết Sơn | 9 | 100% |
| Tụ Linh Bình (Trung) | 3 | Vân Thủy | 7 | 100% |
| Mặc Thiết Đao | 4 | Đại Dực | 26 | 100% |

### Độc quyền thế lực
| Công thức | Dải | Thế lực | Nút chế được | Khả thi |
|---|---|---|---|---|
| Thiên Hồi Đan | 4 | Băng Tâm Đan Các | 1 | 100% |
| Mặc Thiết Quyền Thủ | 4 | Thiền Sơn Tự, Vạn Phật Tự | 9 | 22% |
| Mặc Thiết Kiếm | 4 | Thiết Cốt Cự Nham Môn, Băng Phách Cung | 6 | 17% |
| Mặc Thiết Cung | 4 | Khắc Liệt Huyết Lang Tộc, Phù Dung Ngự Thú Các | 2 | 50% |
| Mặc Thiết Phi Tiêu | 4 | Thiên Ngoại Lâu | 12 | 75% |
| Hộ Thể Chung (Cao) | 4 | Linh Nhĩ Thần Mộc Gia Tộc, Thiên Cơ Khôi Lỗi Các | 17 | 65% |
| Phản Chấn Kính (Cao) | 4 | Huyền Cực Tông, Tây Cương Hỏa Diệm Cơ Quan Lũy | 7 | 100% |
| Trấn Hồn Linh (Cao) | 4 | Linh Nhĩ Thần Mộc Gia Tộc, Nam Viên Thiền Tự | 8 | 75% |
| Thiên Lôi Châu (Cao) | 4 | Huyền Cực Tông, Kim Luân Đại Thừa Tự | 9 | 100% |
| Tụ Linh Bình (Cao) | 4 | Tây Cương Hỏa Diệm Cơ Quan Lũy, Huyền Cực Tông | 7 | 100% |
| Hộ Mệnh Linh Phù Châu | 4 | Kim Sa Dược Vương Các, Nam Viên Thiền Tự | 2 | 100% |
| Kim Cang Quyền Thủ | 5 | Hà Bình Thẩm Gia Lò Đúc | 2 | 50% |
| Kim Cang Kiếm | 5 | Bích Hồ Vấn Kiếm Các | 2 | 0% |
| Kim Cang Đao | 5 | Cửu Long Hải Đạo Đoàn | 1 | 0% |
| Kim Cang Thương | 5 | Hà Bình Thẩm Gia Lò Đúc | 2 | 50% |
| Kim Cang Phi Tiêu | 5 | Ma Thần Trảo Điện | 2 | 100% |
| Hộ Thể Chung (Chân) | 5 | Tùng Sinh Kiếm Đạo Quán | 2 | 0% |
| Thúc Phong Phiến (Chân) | 5 | Linh Nhĩ Thần Mộc Gia Tộc | 3 | 0% |
| Thiên Lôi Châu (Chân) | 5 | Hà Bình Thẩm Gia Lò Đúc | 2 | 50% |
| Tụ Linh Bình (Chân) | 5 | Càn Khôn Đạo Minh | 2 | 0% |

### Giữ cho sự kiện (không phân bổ)
- Mặc Thiết Côn (dải 4, vk_con)
- Mặc Thiết Thương (dải 4, vk_thuong)
- Thúc Phong Phiến (Cao) (dải 4, pb_Thúc Phong Phiến)
- Sinh Cơ Hoàn Đan (dải 5, dan_hoi_hp)
- Kim Cang Côn (dải 5, vk_con)
- Kim Cang Cung (dải 5, vk_cung)
- Phản Chấn Kính (Chân) (dải 5, pb_Phản Chấn Kính)
- Trấn Hồn Linh (Chân) (dải 5, pb_Trấn Hồn Linh)
- Hộ Mệnh Thần Châu (dải 5, ho_than)

### Theo vùng (dải 3)
| Công thức | Vùng giữ | Nút chế được |
|---|---|---|
| Đại Hoàn Đan | Đông Bắc Vân Thủy, Tây Nam Đại Dực, Vùng Sa Lạc Thành Ốc Đảo, Vùng Thanh Diệp Trại Bản Doanh | 17 |
| Huyền Thiết Côn | Vùng Thanh Diệp Trại Bản Doanh, Vùng Bồng Lai Thành Hải Cảng, Đông Thiết Lân, Đông Bắc Vân Thủy, Tây Nam Đại Dực | 25 |
| Huyền Thiết Thương | Vùng Long Thành Thảo Nguyên, Tây Nam Đại Dực, Tây Vân Thủy, Đông Thiết Lân | 23 |
| Hộ Thể Chung (Trung) | Đông Đại Dực, Vùng Thanh Diệp Trại Bản Doanh, Đông Thiết Lân, Đông Bắc Vân Thủy, Tây Nam Vạn Diệp | 19 |
| Phản Chấn Kính (Trung) | Đông Bắc Vân Thủy, Đông Thiết Lân, Vùng Thánh Thành Bạch Đài | 8 |
| Thiên Lôi Châu (Trung) | Đông Thiết Lân, Tây Bắc Phù Hải, Nam Vân Thủy, Bắc Tuyết Sơn, Tây Nam Vạn Diệp | 21 |
| Hộ Mệnh Ngọc Bội | Tây Nam Vạn Diệp, Vùng Thánh Thành Bạch Đài, Tây Bắc Phù Hải, Đông Bắc Vân Thủy, Đông Thiết Lân | 24 |

## 3. Việc kế (chuỗi 3 bước)
- **Bước 2 — tiêu thụ nguyên liệu**: mỗi nút chế được công thức nào thì có thể tiêu thụ nguyên liệu của công thức đó theo cầu thành phẩm (dân ảo + thế lực + người chơi); nguyên liệu bán ở chợ nút sinh ra từ đây, thay cho cầu cố định / đầu người của x10.
- **Bước 3 — phân phối ngược thành phẩm**: thành phẩm chế ở nút có công thức, thương đoàn chở **thành phẩm** (đan, vũ khí, pháp bảo) đến nút chưa có công thức; nguyên liệu chỉ chở đến nút có xưởng.
- **Cần chốt**: số công thức độc quyền / sự kiện; có cho công thức dải 3 bán ở Trân Bảo Các / Công Pháp Các của vùng giữ hay chỉ thầy thế lực dạy.
