# Phân bổ công thức (đan + rèn) theo vùng, quốc gia, thế lực, sự kiện — bước 1 — 2026-12-02

> **[ĐỀ XUẤT, SINH TỰ ĐỘNG bởi `tools/he/x11_phan_bo_cong_thuc.js`; chưa duyệt; chưa nối game; SỐ TẠM]** Theo yêu cầu: phân công thức trước, rồi dựa vào đó tính mức tiêu thụ nguyên liệu (bước 2) và phân phối ngược thành phẩm về các nút (bước 3). Dữ liệu `du_lieu/cong_thuc_phan_bo.json`; CSV `the_gioi/xuat/cong-thuc-phan-bo.csv`, `nut-cong-thuc.csv`.

## 1. Nguyên tắc
- **125 công thức**: 81 gốc (17 đan, 35 vũ khí, 24 pháp bảo, 5 hộ thân; đã duyệt 2026-11-20) + 44 **biến thể dùng vật rớt yêu thú** (x13, `du_lieu/cong_thuc_them_yeu_thu.json`, đề xuất 2026-12-02: vũ khí từ cốt / vuốt / chưởng / vũ / nọc, pháp bảo hộ thể từ bì / giáp / vảy, đan từ huyết / tâm / mật / dịch). Cơ sở cấp 1 / 2 / 3 theo dải (1–2 / 3–4 / 5).
- **Cơ sở của nút** (suy từ địa điểm có sẵn): đan = y quán (T4 cấp 1, trấn trở lên cấp 2), y đường (tông môn) cấp 2, văn phòng đan dược cấp 3 nếu C1–C3; rèn = tiệm rèn (cấp 1 / 2), xưởng chế tác cấp 3, văn phòng rèn binh khí cấp 3 nếu C3; **pháp bảo** cần xưởng chế tác hoặc văn phòng cơ quan / đạo môn / phật môn / rèn binh khí.
- **5 lớp**: phổ thông (dải 1 mọi vùng; dải 2 phần lớn vùng, mỗi nước ≥ 1 vùng) · theo vùng (dải 3: 3–5 vùng, ưu tiên nơi có nguyên liệu) · **độc quyền quốc gia** (2 / nước, dải 3–4, ưu tiên hệ nguyên liệu của nước) · **độc quyền thế lực** (dải 4–5 còn lại, thế lực chuyên nghề C1–C3: kiếm đạo → kiếm, phật môn / cái bang → quyền / côn, ngư thú / lang nhân → cung, độc cổ vu / sát thủ → ám khí, đan dược → đan / hộ mệnh, đạo môn / cơ quan → pháp bảo) · **giữ cho sự kiện** (8 công thức dải 5 + 4 dải 4: không ai giữ; nguyên liệu quý đi kênh đấu giá / thưởng / bí cảnh).
- Họ công thức có **thang dải**: bản dải cao của vùng / quốc gia chỉ nằm ở nơi đã có bản thấp hơn cùng họ.

## 2. Kết quả
| Lớp | Số công thức |
|---|---|
| Phổ thông (dải 1–2) | 41 |
| Theo vùng (dải 3) | 18 |
| Độc quyền quốc gia | 14 |
| Độc quyền thế lực | 40 |
| Giữ cho sự kiện | 12 |

- Nút có cơ sở chế: 182; số công thức mỗi nút (TB): T1 41.7 · T2 36.8 · T3 33.2 · T4 17.1 · KDB 31.3.
- Nơi chế khả thi về nguyên liệu chính (cùng nước hoặc ≤ 30 đơn vị bản đồ có điểm sản): **75%** (3601 / 4775 cặp công thức–nút).
- Kiểm: mọi công thức không phải "sự kiện" đều có nơi chế; mọi nút có cơ sở đều biết ít nhất 1 công thức.

### Theo quốc gia (công thức chế được trong nước)
| Quốc gia | Nút có cơ sở | Tổng | Đan | Loại vũ khí | Dải 1 / 2 / 3 / 4 / 5 | Phổ thông | Vùng | Quốc gia | Thế lực |
|---|---|---|---|---|---|---|---|---|---|
| Đại Dực | 52 | 78 | 21 | 7/7 | 21 / 20 / 13 / 14 / 10 | 41 | 11 | 2 | 24 |
| Vân Thủy | 40 | 61 | 18 | 7/7 | 21 / 20 / 12 / 7 / 1 | 41 | 10 | 2 | 8 |
| Thiết Lân | 17 | 62 | 14 | 7/7 | 21 / 20 / 12 / 6 / 3 | 41 | 10 | 2 | 9 |
| Sa Đà | 17 | 60 | 19 | 7/7 | 21 / 20 / 8 / 8 / 3 | 41 | 6 | 2 | 11 |
| Tuyết Sơn | 20 | 60 | 17 | 7/7 | 21 / 20 / 7 / 5 / 7 | 41 | 5 | 2 | 12 |
| Vạn Diệp | 18 | 62 | 18 | 7/7 | 21 / 20 / 12 / 6 / 3 | 41 | 10 | 2 | 9 |
| Phù Hải | 17 | 56 | 15 | 7/7 | 21 / 20 / 11 / 3 / 1 | 41 | 9 | 2 | 4 |

### Độc quyền quốc gia
| Công thức | Dải | Nước | Nút chế được | Nguyên liệu chính khả thi |
|---|---|---|---|---|
| Đại Hồi Huyết Đan | 3 | Vạn Diệp | 10 | 100% |
| Hành Mạch Tán | 3 | Phù Hải | 9 | 100% |
| Tiểu Hoàn Đan | 3 | Vân Thủy | 18 | 100% |
| Trúc Cơ Dịch | 3 | Phù Hải | 9 | 11% |
| Cửu Chuyển Hộ Mạch Đan | 3 | Đại Dực | 25 | 100% |
| Huyền Thiết Quyền Thủ | 3 | Thiết Lân | 13 | 100% |
| Hộ Thể Chung (Trung) | 3 | Đại Dực | 15 | 67% |
| Trấn Hồn Linh (Trung) | 3 | Vân Thủy | 7 | 100% |
| Thiên Lôi Châu (Trung) | 3 | Sa Đà | 7 | 57% |
| Hộ Mệnh Ngọc Bội | 3 | Tuyết Sơn | 12 | 100% |
| Hộ Thể Vảy Băng Tinh | 3 | Tuyết Sơn | 9 | 89% |
| Độc Tiêu Băng Tinh | 3 | Thiết Lân | 13 | 62% |
| Tâm Đan U Ảnh | 3 | Vạn Diệp | 10 | 100% |
| Dịch Cao Hắc Giáp | 3 | Sa Đà | 9 | 100% |

### Độc quyền thế lực
| Công thức | Dải | Thế lực | Nút chế được | Khả thi |
|---|---|---|---|---|
| Thiên Hồi Đan | 4 | Cổ Thần Minh, Băng Tâm Đan Các | 12 | 42% |
| Mặc Thiết Quyền Thủ | 4 | Thiền Sơn Tự | 4 | 50% |
| Mặc Thiết Côn | 4 | Khất Hành Bang | 3 | 67% |
| Mặc Thiết Kiếm | 4 | Thiết Cốt Cự Nham Môn | 1 | 100% |
| Mặc Thiết Cung | 4 | Khắc Liệt Huyết Lang Tộc, Phù Dung Ngự Thú Các | 2 | 50% |
| Mặc Thiết Phi Tiêu | 4 | Cổ Thần Minh | 12 | 83% |
| Hộ Thể Chung (Cao) | 4 | Thiên Cơ Khôi Lỗi Các | 11 | 64% |
| Phản Chấn Kính (Cao) | 4 | Thạch Hành Mặc Môn Lũy | 1 | 100% |
| Trấn Hồn Linh (Cao) | 4 | Nam Viên Thiền Tự | 1 | 100% |
| Thúc Phong Phiến (Cao) | 4 | Tây Cương Hỏa Diệm Cơ Quan Lũy | 1 | 100% |
| Tụ Linh Bình (Cao) | 4 | Thạch Hành Mặc Môn Lũy | 1 | 100% |
| Hộ Mệnh Linh Phù Châu | 4 | Nam Viên Thiền Tự | 1 | 100% |
| Hộ Thể Vảy Xích Lân | 4 | Linh Nhĩ Thần Mộc Gia Tộc | 7 | 71% |
| Huyết Đan Xích Lân | 4 | Dực Kinh Thôi Thị, Hắc Mãng Độc Xà Trại | 3 | 67% |
| Hộ Thể Bì Băng Phách | 4 | Kim Luân Đại Thừa Tự | 3 | 100% |
| Mật Đan Băng Phách | 4 | Vạn Thảo Đan Minh | 12 | 42% |
| Quyền Thủ Chưởng Băng Phách | 4 | Vạn Phật Tự | 6 | 83% |
| Độc Tiêu Huyết Chu | 4 | Vạn Độc Giáo, Thiên Ngoại Lâu | 16 | 81% |
| Dịch Cao Huyết Chu | 4 | Kim Sa Dược Vương Các | 1 | 100% |
| Hộ Thể Bì Thiết Lân | 4 | Huyền Cực Tông | 6 | 33% |
| Huyết Đan Thiết Lân | 4 | Huyền Cực Tông | 6 | 33% |
| Sinh Cơ Hoàn Đan | 5 | Dực Kinh Thôi Thị | 2 | 100% |
| Kim Cang Côn | 5 | Hà Bình Thẩm Gia Lò Đúc | 2 | 50% |
| Kim Cang Kiếm | 5 | Hạo Nhạc Kiếm Phái | 3 | 33% |
| Kim Cang Đao | 5 | Băng Phách Luyện Khí Trang | 1 | 0% |
| Kim Cang Thương | 5 | Hà Bình Thẩm Gia Lò Đúc | 2 | 50% |
| Kim Cang Phi Tiêu | 5 | Ma Thần Trảo Điện | 2 | 100% |
| Hộ Thể Chung (Chân) | 5 | Thiên Cơ Khôi Lỗi Các | 1 | 0% |
| Phản Chấn Kính (Chân) | 5 | Hà Bình Thẩm Gia Lò Đúc | 2 | 50% |
| Trấn Hồn Linh (Chân) | 5 | Tùng Sinh Kiếm Đạo Quán | 2 | 0% |
| Thúc Phong Phiến (Chân) | 5 | Càn Khôn Đạo Minh | 2 | 0% |
| Tụ Linh Bình (Chân) | 5 | Huyền Cực Tông | 3 | 0% |
| Hộ Thể Bì Bạch Hổ | 5 | Vạn Phật Tự | 2 | 100% |
| Tâm Đan Bạch Hổ | 5 | Băng Tâm Đan Các | 1 | 100% |
| Hộ Thể Bì Cự Thể | 5 | Tây Cương Hỏa Diệm Cơ Quan Lũy | 1 | 0% |
| Huyết Đan Cự Thể | 5 | Vạn Thảo Đan Minh | 9 | 11% |
| Hộ Thể Bì Bạch Mao | 5 | Linh Nhĩ Thần Mộc Gia Tộc | 3 | 67% |
| Huyết Đan Bạch Mao | 5 | Cổ Thần Minh | 3 | 33% |
| Quyền Thủ Cốt Viêm Nham | 5 | Vạn Phật Tự | 2 | 100% |
| Huyết Đan Viêm Nham | 5 | Băng Tâm Đan Các | 1 | 100% |

### Giữ cho sự kiện (không phân bổ)
- Mặc Thiết Đao (dải 4, vk_dao)
- Mặc Thiết Thương (dải 4, vk_thuong)
- Thiên Lôi Châu (Cao) (dải 4, pb_Thiên Lôi Châu)
- Độc Tiêu Xích Lân (dải 4, bt_Xích_Lân_Cự_Mãng)
- Kim Cang Quyền Thủ (dải 5, vk_quyen)
- Kim Cang Cung (dải 5, vk_cung)
- Thiên Lôi Châu (Chân) (dải 5, pb_Thiên Lôi Châu)
- Hộ Mệnh Thần Châu (dải 5, ho_than)
- Nhãn Kính Kim Sí (dải 5, bt_Kim_Sí_Điêu_Hoàng)
- Quyền Thủ Vuốt Bạch Hổ (dải 5, bt_Bạch_Hổ_Thú_Vương)
- Côn Cốt Bạch Mao (dải 5, bt_Bạch_Mao_Viễn_Cổ_Viên)
- Hộ Thể Bì Viêm Nham (dải 5, bt_Viêm_Nham_Cự_Quy)

### Theo vùng (dải 3)
| Công thức | Vùng giữ | Nút chế được |
|---|---|---|
| Đại Hoàn Đan | Bắc Đại Dực, Vùng Thanh Diệp Trại Bản Doanh, Vùng Sa Lạc Thành Ốc Đảo, Bắc Tuyết Sơn | 17 |
| Huyền Thiết Côn | Đông Đại Dực, Bắc Đại Dực, Vùng Long Thành Thảo Nguyên, Tây Vân Thủy, Vùng Thánh Thành Bạch Đài | 20 |
| Huyền Thiết Kiếm | Vùng Long Thành Thảo Nguyên, Vùng Thanh Diệp Trại Bản Doanh, Đông Thiết Lân | 18 |
| Huyền Thiết Đao | Vùng Thanh Diệp Trại Bản Doanh, Đông Thiết Lân, Bắc Tuyết Sơn | 21 |
| Huyền Thiết Thương | Vùng Dực Kinh, Vùng Long Thành Thảo Nguyên, Tây Vân Thủy, Tây Nam Đại Dực, Đông Đại Dực | 29 |
| Huyền Thiết Cung | Bắc Tuyết Sơn, Vùng Vân Cảng, Bắc Đại Dực, Tây Bắc Phù Hải | 21 |
| Huyền Thiết Phi Tiêu | Đông Đại Dực, Tây Nam Vạn Diệp, Vùng Long Thành Thảo Nguyên, Tây Nam Đại Dực | 26 |
| Phản Chấn Kính (Trung) | Tây Nam Vạn Diệp, Đông Thiết Lân, Vùng Bồng Lai Thành Hải Cảng, Vùng Vân Cảng | 15 |
| Thúc Phong Phiến (Trung) | Tây Sa Đà, Tây Bắc Phù Hải, Tây Nam Vạn Diệp | 11 |
| Tụ Linh Bình (Trung) | Tây Nam Vạn Diệp, Nam Vân Thủy, Đông Đại Dực, Vùng Vân Cảng | 12 |
| Huyết Đan Băng Tinh | Tây Nam Đại Dực, Đông Bắc Vân Thủy, Vùng Vân Cảng, Vùng Long Thành Thảo Nguyên, Đông Thiết Lân | 22 |
| Nhãn Kính Kim Điêu | Vùng Bồng Lai Thành Hải Cảng, Đông Đại Dực, Tây Bắc Phù Hải, Tây Sa Đà | 13 |
| Hộ Thể Bì U Ảnh | Đông Thiết Lân, Tây Bắc Phù Hải, Vùng Bồng Lai Thành Hải Cảng, Nam Đại Dực, Nam Vân Thủy, Tây Nam Vạn Diệp, Vùng Thanh Diệp Trại Bản Doanh | 25 |
| Quyền Thủ Vuốt U Ảnh | Đông Bắc Vân Thủy, Tây Vân Thủy, Tây Nam Vạn Diệp, Nam Vân Thủy | 21 |
| Hộ Thể Giáp Hắc Giáp | Vùng Long Thành Thảo Nguyên, Vùng Thanh Diệp Trại Bản Doanh, Bắc Tuyết Sơn, Nam Đại Dực, Vùng Bồng Lai Thành Hải Cảng | 23 |
| Độc Tiêu Hắc Giáp | Vùng Long Thành Thảo Nguyên, Nam Đại Dực, Vùng Bồng Lai Thành Hải Cảng, Tây Sa Đà, Vùng Sa Lạc Thành Ốc Đảo | 28 |
| Hộ Thể Bì Huyết Bức | Tây Vân Thủy, Tây Sa Đà, Đông Bắc Vân Thủy, Vùng Sa Lạc Thành Ốc Đảo, Vùng Bồng Lai Thành Hải Cảng | 14 |
| Huyết Đan Huyết Bức | Tây Sa Đà, Vùng Sa Lạc Thành Ốc Đảo, Vùng Bồng Lai Thành Hải Cảng, Tây Vân Thủy, Đông Bắc Vân Thủy | 22 |

## 3. Việc kế (chuỗi 3 bước)
- **Bước 2 — tiêu thụ nguyên liệu**: mỗi nút chế được công thức nào thì có thể tiêu thụ nguyên liệu của công thức đó theo cầu thành phẩm (dân ảo + thế lực + người chơi); nguyên liệu bán ở chợ nút sinh ra từ đây, thay cho cầu cố định / đầu người của x10.
- **Bước 3 — phân phối ngược thành phẩm**: thành phẩm chế ở nút có công thức, thương đoàn chở **thành phẩm** (đan, vũ khí, pháp bảo) đến nút chưa có công thức; nguyên liệu chỉ chở đến nút có xưởng.
- **Cần chốt**: số công thức độc quyền / sự kiện; có cho công thức dải 3 bán ở Trân Bảo Các / Công Pháp Các của vùng giữ hay chỉ thầy thế lực dạy.
