# Thế lực: phân cấp, quan hệ, hợp nhất (sinh tự động bởi t131_world_build.py)

94 thực thể gốc trong 5 danh sách -> **94** sau hợp nhất (gồm 5 thế lực tạo từ nút bản đồ chưa có mục và 6 cơ quan thể chế bổ sung). Trạng thái: ĐÃ DUYỆT (2026-11-19) hợp nhất, đổi tên, cha–con; C0 đã bổ sung đủ 7 nước. Số liệu quân số / cảnh giới chỉ để tham khảo, cần test.

## C0 — Cơ quan thể chế (thuộc quốc gia) (8)

| Id | Tên | Quốc gia | Lĩnh vực | Quân số (hoặc số phân đà) | Nấc thủ lĩnh | Cha | Gộp từ |
|---|---|---|---|---|---|---|---|
| C0-01 | **Cẩm Y Vệ & Lục Phiến Môn** | Đại Dực | quan_phu | 30.000 | 16 |  | TL-01 |
| C0-02 | **Triều Đình Đại Dực (Lục Bộ & Cấm Quân)** | Đại Dực | quan_phu | 500.000 |  |  | từ nút bản đồ |
| C0-03 | **Hội Đồng Thành Bang Vân Thủy** | Vân Thủy | quan_phu | 300.000 |  |  | từ nút bản đồ |
| C0-04 | **Vương Đình Đại Hãn (Thiết Lân)** | Thiết Lân | quan_phu | 200.000 |  |  | từ nút bản đồ |
| C0-05 | **Sa Hoàng Minh Chủ Phủ (Sa Đà)** | Sa Đà | quan_phu | 150.000 |  |  | từ nút bản đồ |
| C0-06 | **Viện Tăng Già Tuyết Sơn** | Tuyết Sơn | quan_phu | 80.000 |  |  | từ nút bản đồ |
| C0-07 | **Hội Tù Trưởng Vạn Diệp** | Vạn Diệp | quan_phu | 100.000 |  |  | từ nút bản đồ |
| C0-08 | **Mạc Phủ Võ Sĩ Đoàn** | Đông Doanh | quan_phu | 25.000 | 15 |  | TL-03 |

## C1 — Đại tổ chức xuyên quốc (12)

| Id | Tên | Quốc gia | Lĩnh vực | Quân số (hoặc số phân đà) | Nấc thủ lĩnh | Cha | Gộp từ |
|---|---|---|---|---|---|---|---|
| C1-01 | **Càn Khôn Đạo Minh** | Đại Dực | dao_mon | 12 phân đà | 18 |  | TCX-08 |
| C1-02 | **Thiên Cơ Khôi Lỗi Các** | Đại Dực | co_quan | 7 phân đà | 18 |  | TCX-12 |
| C1-03 | **Thiên Ngoại Lâu** | Đại Dực | ma_giao_sat_thu | 12 phân đà | 18 |  | TCX-01 |
| C1-04 | **Thiên Nhĩ Các** | Đại Dực | tinh_bao | 100 | 17 |  | TCX-03, FAC_20 |
| C1-05 | **Cửu Châu Thương Minh** | Vân Thủy | thuong_tai_chinh | 50.000 | 17 |  | TCX-02, TL-02 |
| C1-06 | **Thiên Lang Minh** | Thiết Lân | man_toc | 15.000 | 18 |  | TCX-11, TL-11 |
| C1-07 | **Hắc Thiên Ma Giáo** | Sa Đà | ma_giao_sat_thu | 9 phân đà | 18 |  | TCX-07 |
| C1-08 | **Vạn Thảo Đan Minh** | Tuyết Sơn | dan_duoc | 10 phân đà | 18 |  | TCX-05 |
| C1-09 | **Cổ Thần Minh** | Vạn Diệp | doc_co_vu | 12.000 | 17 |  | TCX-10, TL-10 |
| C1-10 | **Thất Tinh Hải Minh** | Đông Doanh | hai_tac_thuy_phi | 20.000 | 17 |  | TCX-09, TL-09 |
| C1-11 | **Trấn Hải Bát Phương Tiêu Cục** | Đông Doanh | tieu_cuc | 11 phân đà | 17 |  | TCX-04 |
| C1-12 | **Vạn Lực Dung Binh Binh Đoàn** | Vùng đệm | linh_danh_thue | 10 phân đà | 18 |  | TCX-06 |

## C2 — Đại môn phái / đại thế lực quốc gia (10)

| Id | Tên | Quốc gia | Lĩnh vực | Quân số (hoặc số phân đà) | Nấc thủ lĩnh | Cha | Gộp từ |
|---|---|---|---|---|---|---|---|
| C2-01 | **Huyền Cực Tông** | Đại Dực | dao_mon | 8.000 | 17 | Càn Khôn Đạo Minh | TL-04, FAC_03 |
| C2-02 | **Hạo Nhạc Kiếm Phái** | Đại Dực | kiem_dao_phai |  |  | Càn Khôn Đạo Minh | từ nút bản đồ |
| C2-03 | **Khất Hành Bang** | Đại Dực | khat_cai_bang | 10.000 | 15 |  | FAC_01 |
| C2-04 | **Thiền Sơn Tự** | Đại Dực | phat_mon |  |  | Càn Khôn Đạo Minh | từ nút bản đồ |
| C2-05 | **Thái Hồ Vấn Kiếm Các** | Vân Thủy | kiem_dao_phai | 5.000 | 17 | Càn Khôn Đạo Minh | TL-05 |
| C2-06 | **Thủy Phỉ Hắc Đò Hội** | Vân Thủy | hai_tac_thuy_phi | 18.000 | 14 |  | TL-07 |
| C2-07 | **Kim Luân Đại Thừa Tự** | Sa Đà | phat_mon | 6.000 | 17 |  | TL-06 |
| C2-08 | **Sa Sa Lục Đạo Khái Phỉ** | Sa Đà | tho_phi | 10.000 | 14 |  | TL-08 |
| C2-09 | **Băng Phách Cung** | Tuyết Sơn | kiem_dao_phai | 3.000 | 18 |  | TL-12, FAC_10 |
| C2-10 | **Vạn Phật Tự** | Tuyết Sơn | phat_mon |  |  |  | từ nút bản đồ |

## C3 — Thế gia & môn phái bậc trung (39)

| Id | Tên | Quốc gia | Lĩnh vực | Quân số (hoặc số phân đà) | Nấc thủ lĩnh | Cha | Gộp từ |
|---|---|---|---|---|---|---|---|
| C3-01 | **Biện Kinh Thôi Thị** | Đại Dực | dan_duoc | 250 | 13 | Vạn Thảo Đan Minh | TGM-01 |
| C3-02 | **Huyết Đao Môn** | Đại Dực | ma_giao_sat_thu | 500 | 15 |  | FAC_11 |
| C3-03 | **Hà Nam Thẩm Gia Lò Đúc** | Đại Dực | ren_binh_khi | 300 | 13 |  | TGM-02 |
| C3-04 | **Khang Lạc Tiền Trang** | Đại Dực | thuong_tai_chinh | 200 | 12 |  | TGM-03 |
| C3-05 | **Long Môn Tiêu Cục** | Đại Dực | tieu_cuc | 300 | 14 | Trấn Hải Bát Phương Tiêu Cục | FAC_16 |
| C3-06 | **Lạc Dương Hắc Hổ Phái** | Đại Dực | kiem_dao_phai | 350 | 12 |  | TGM-05 |
| C3-07 | **Lạc Dương Kim Đao Môn** | Đại Dực | kiem_dao_phai | 300 | 11 |  | FAC_08 |
| C3-08 | **Nam Viên Thiền Tự** | Đại Dực | phat_mon | 500 | 14 | Thiền Sơn Tự | FAC_05 |
| C3-09 | **Thanh Loan Phái** | Đại Dực | kiem_dao_phai | 450 | 14 | Càn Khôn Đạo Minh | FAC_02 |
| C3-10 | **Thanh Long Trại Thổ Phỉ** | Đại Dực | tho_phi | 600 | 10 |  | FAC_15 |
| C3-11 | **Thái Hành Mặc Môn Lũy** | Đại Dực | co_quan | 180 | 13 | Thiên Cơ Khôi Lỗi Các | TGM-04 |
| C3-12 | **Thục Trung Ám Vũ Môn** | Đại Dực | kiem_dao_phai | 800 | 15 |  | FAC_06 |
| C3-13 | **Bích Ba Đảo** | Vân Thủy | hai_tac_thuy_phi |  |  |  | từ nút bản đồ |
| C3-14 | **Cô Tô Yến Gia** | Vân Thủy | kiem_dao_phai | 400 | 14 |  | TGM-07, FAC_07 |
| C3-15 | **Giang Nam Thẩm Thị Hào Tộc** | Vân Thủy | thuong_tai_chinh | 400 | 13 |  | TGM-06 |
| C3-16 | **Lĩnh Nam Phách Đao Môn** | Vân Thủy | kiem_dao_phai | 320 | 13 |  | TGM-09 |
| C3-17 | **Phù Dung Ngự Thú Các** | Vân Thủy | ngu_thu | 160 | 12 |  | TGM-08 |
| C3-18 | **Phúc Oai Tiêu Cục** | Vân Thủy | tieu_cuc | 200 | 9 | Trấn Hải Bát Phương Tiêu Cục | FAC_17 |
| C3-19 | **Hãn Hải Kỵ Đao Lũy** | Thiết Lân | man_toc | 260 | 12 | Thiên Lang Minh | TGM-12 |
| C3-20 | **Khắc Liệt Huyết Lang Tộc** | Thiết Lân | ngu_thu | 450 | 13 | Thiên Lang Minh | TGM-10 |
| C3-21 | **Thiết Cốt Cự Nham Môn** | Thiết Lân | kiem_dao_phai | 280 | 13 |  | TGM-11 |
| C3-22 | **Hỏa Ma Tông** | Sa Đà | doc_co_vu |  |  |  | từ nút bản đồ |
| C3-23 | **Kim Sa Dược Vương Các** | Sa Đà | dan_duoc | 190 | 13 | Vạn Thảo Đan Minh | TGM-13 |
| C3-24 | **Sa Lạc Huyết Kiếm Môn** | Sa Đà | kiem_dao_phai | 300 | 12 |  | TGM-15 |
| C3-25 | **Sa Đà Kim Sa Tộc** | Sa Đà | hao_toc_khai_mo | 500 | 13 |  | FAC_09 |
| C3-26 | **Tây Vực Hỏa Diệm Cơ Quan Lũy** | Sa Đà | co_quan | 210 | 13 | Thiên Cơ Khôi Lỗi Các | TGM-14 |
| C3-27 | **Băng Phách Luyện Khí Trang** | Tuyết Sơn | ren_binh_khi | 230 | 13 | Băng Phách Cung | TGM-16 |
| C3-28 | **Băng Tâm Đan Các** | Tuyết Sơn | dan_duoc | 150 | 11 | Vạn Thảo Đan Minh | FAC_19 |
| C3-29 | **Cực Bắc Ngự Hùng Môn** | Tuyết Sơn | kiem_dao_phai | 200 | 12 |  | TGM-18 |
| C3-30 | **Hàn Mai Kiếm Tông** | Tuyết Sơn | kiem_dao_phai | 350 | 14 |  | TGM-17, FAC_04 |
| C3-31 | **Âm Quỷ Tông** | Tuyết Sơn | ma_giao_sat_thu | 250 | 13 |  | FAC_12 |
| C3-32 | **Hắc Mãng Độc Xà Trại** | Vạn Diệp | doc_co_vu | 260 | 12 | Cổ Thần Minh | TGM-21 |
| C3-33 | **Linh Nhĩ Thần Mộc Gia Tộc** | Vạn Diệp | co_quan | 240 | 13 | Cổ Thần Minh | TGM-20 |
| C3-34 | **Vạn Độc Giáo** | Vạn Diệp | doc_co_vu | 350 | 13 |  | TGM-19, FAC_13 |
| C3-35 | **Bích Hải Thần Quy Môn** | Đông Doanh | kiem_dao_phai | 220 | 13 |  | TGM-23 |
| C3-36 | **Tùng Sinh Kiếm Đạo Quán** | Đông Doanh | dao_mon | 350 | 13 |  | TGM-22 |
| C3-37 | **Tứ Hải Ngân Hào** | Đông Doanh | thuong_tai_chinh | 1.200 | 12 |  | TGM-24, FAC_18 |
| C3-38 | **U Minh Giáo Phân Đà** | Đông Doanh | ma_giao_sat_thu | 300 | 13 | Hắc Thiên Ma Giáo | FAC_14 |
| C3-39 | **Tử Vong Cốc Tuyệt Mệnh Trại** | Vùng đệm | sat_thu_mat_dao | 380 | 13 |  | TGM-25 |

## C4 — Thế lực địa phương (25)

| Id | Tên | Quốc gia | Lĩnh vực | Quân số (hoặc số phân đà) | Nấc thủ lĩnh | Cha | Gộp từ |
|---|---|---|---|---|---|---|---|
| C4-01 | **Bách Thảo Dược Hiệu** | Đại Dực | dan_duoc | 20 | 5 | Vạn Thảo Đan Minh | TLN-04 |
| C4-02 | **Lạc Nhạn Võ Quán** | Đại Dực | kiem_dao_phai | 45 | 6 |  | TLN-01 |
| C4-03 | **Trường Hà Thủy Hầu Bang** | Đại Dực | hai_tac_thuy_phi | 60 | 5 |  | TLN-02 |
| C4-04 | **Tử Vong Hác Tiêu Tặc Trại** | Đại Dực | tho_phi | 45 | 7 |  | TLN-24 |
| C4-05 | **Xích Phong Thảo Khấu** | Đại Dực | tho_phi | 35 | 6 |  | TLN-03 |
| C4-06 | **Kim Lăng Ngô Đao Môn** | Vân Thủy | kiem_dao_phai | 40 | 7 |  | TLN-06 |
| C4-07 | **Phong Kiều Ngư Bá Bang** | Vân Thủy | hai_tac_thuy_phi | 50 | 6 |  | TLN-05 |
| C4-08 | **Thái Hồ Thủy Tặc Doanh** | Vân Thủy | hai_tac_thuy_phi | 30 | 6 | Thủy Phỉ Hắc Đò Hội | TLN-07 |
| C4-09 | **Tố Sa Dệt Phường** | Vân Thủy | det_may_am_khi | 25 | 5 |  | TLN-08 |
| C4-10 | **Cương Thiết Lò Rèn** | Thiết Lân | ren_binh_khi | 30 | 6 |  | TLN-11 |
| C4-11 | **Huyết Nhận Mã Tặc Lũy** | Thiết Lân | tho_phi | 40 | 6 |  | TLN-10 |
| C4-12 | **Hắc Nham Thú Liệp Doanh** | Thiết Lân | ngu_thu | 35 | 7 |  | TLN-09 |
| C4-13 | **Hắc Thạch Lạc Đà Bang** | Sa Đà | van_tai_lac_da | 40 | 6 |  | TLN-12 |
| C4-14 | **Thổ Hỏa La Quyền Quán** | Sa Đà | kiem_dao_phai | 30 | 5 |  | TLN-14 |
| C4-15 | **Độc Hạt Sa Đạo Trại** | Sa Đà | doc_co_vu | 35 | 7 |  | TLN-13 |
| C4-16 | **Bạch Lang Thú Săn Lũy** | Tuyết Sơn | ngu_thu | 30 | 7 |  | TLN-16 |
| C4-17 | **Hàn Băng Thảo Dược Phường** | Tuyết Sơn | dan_duoc | 25 | 6 | Vạn Thảo Đan Minh | TLN-15 |
| C4-18 | **Nguyệt Nha Khổ Hành Hội** | Tuyết Sơn | tu_hanh | 20 | 6 |  | TLN-17 |
| C4-19 | **Hắc Miêu Độc Trùng Trại** | Vạn Diệp | doc_co_vu | 25 | 7 | Cổ Thần Minh | TLN-18 |
| C4-20 | **Mộc Miên Dược Thương Điếm** | Vạn Diệp | dan_duoc | 30 | 5 | Vạn Thảo Đan Minh | TLN-20 |
| C4-21 | **Vong Mạng Độc Đầm Bang** | Vạn Diệp | doc_co_vu | 30 | 6 | Cổ Thần Minh | TLN-25 |
| C4-22 | **Đằng Cáp Thú Liệp Phường** | Vạn Diệp | ngu_thu | 35 | 6 |  | TLN-19 |
| C4-23 | **Hắc Phàm Thủy Phỉ Đội** | Đông Doanh | hai_tac_thuy_phi | 40 | 6 | Thất Tinh Hải Minh | TLN-22 |
| C4-24 | **Triều Tịch San Hô Phường** | Đông Doanh | ngoc_trai_hai_san | 25 | 5 |  | TLN-23 |
| C4-25 | **Xích Tiêu Lãng Nhân Quán** | Đông Doanh | lang_nhan | 35 | 7 |  | TLN-21 |

## Ma trận tầng × phe (phe gán theo lĩnh vực, cần duyệt)

| Tầng | Triều đình & thể chế | Danh môn chánh phái | Hắc đạo & lục lâm | Bí truyền & cổ phái | Thương - dịch vụ - nghề (không thuộc 4 khối gốc) |
|---|---|---|---|---|---|
| C0 | 8 | 0 | 0 | 0 | 0 |
| C1 | 0 | 1 | 3 | 3 | 5 |
| C2 | 0 | 8 | 2 | 0 | 0 |
| C3 | 0 | 13 | 6 | 7 | 13 |
| C4 | 0 | 4 | 8 | 3 | 10 |

## Ma trận tầng × quốc gia

| Tầng | Đại Dực | Vân Thủy | Thiết Lân | Sa Đà | Tuyết Sơn | Vạn Diệp | Đông Doanh | Vùng  |
|---|---|---|---|---|---|---|---|---|
| C0 | 2 | 1 | 1 | 1 | 1 | 1 | 1 | 0 |
| C1 | 4 | 1 | 1 | 1 | 1 | 1 | 2 | 1 |
| C2 | 4 | 2 | 0 | 2 | 2 | 0 | 0 | 0 |
| C3 | 12 | 6 | 3 | 5 | 5 | 3 | 4 | 1 |
| C4 | 5 | 4 | 3 | 3 | 3 | 4 | 3 | 0 |

## Quyết định hợp nhất (lý do)

- **Cửu Châu Thương Minh** ← TCX-02, TL-02: Cùng một tổ chức nhưng gốc có 4 tên: Cửu Châu Thương Minh, Vân Thủy Thương Minh Bát Phủ, Vạn Bảo Thương Hội (nút 10), "Hội trưởng Vạn Bảo" (bảng quốc gia). 2 thủ lĩnh mâu thuẫn (Thẩm Thiên Phú nấc 17 / Vạn Tam Thiên nấc 15) -> chọn Thẩm Thiên Phú làm Minh chủ, Bát Phủ là hội đồng Vân Thủy.
- **Thiên Nhĩ Các** ← TCX-03, FAC_20: Thiên Cơ Lâu Mật Thám (FAC_20) là một mạng tình báo như Thiên Nhĩ Các -> làm nhánh Vân Thủy; bỏ tên "Thiên Cơ Lâu" để khỏi nhầm với Thiên Cơ Khôi Lỗi Các.
- **Thất Tinh Hải Minh** ← TCX-09, TL-09: Thất Tinh Hắc Kỳ Hải Tặc = lực lượng chiến đấu của Hải Minh; thủ lĩnh Long Đằng Hải làm Minh chủ.
- **Cổ Thần Minh** ← TCX-10, TL-10: Cổ Tiên Vu Giáo (tôn giáo) và Cổ Thần Minh (liên hiệp) cùng một nền văn minh -> một tổ chức; Cổ Tiên Lão Mẫu làm Minh chủ.
- **Thiên Lang Minh** ← TCX-11, TL-11: Lang Thần Huyết Tế Giáo là mặt tôn giáo của Thiên Lang Minh; Đại Tế Tư làm Minh chủ.
- **Huyền Cực Tông** ← TL-04, FAC_03: Thái Cực Tung Sơn Tông + Võ Đang Chân Truyền Phái là cùng một dòng đạo gia nội gia; đặt tại dãy Thái Hòa (3 nguồn ghi 3 núi khác nhau: Tung Sơn / Thái Hòa / Thái Sơn).
- **Băng Phách Cung** ← TL-12, FAC_10: Vạn Tuyết Thánh Cung Ẩn Môn + Băng Phách Cung Kiếm Tộc + nút 26 Băng Phách Cung là cùng một ẩn môn nữ kiếm tu.
- **Hàn Mai Kiếm Tông** ← TGM-17, FAC_04: Côn Lôn Hàn Mai Kiếm Tông + Côn Lân Kiếm Các cùng một ý tưởng (kiếm tông biên giới Tuyết Sơn).
- **Cô Tô Yến Gia** ← TGM-07, FAC_07: Cô Tô Yến Gia Kiếm Các + Cô Tô Mộ Dung Thị: hai gia tộc kiếm cùng một thành.
- **Tứ Hải Ngân Hào** ← TGM-24, FAC_18: Đông Hải Thất Tinh Ngân Hào + Tứ Hải Thương Bang: cùng tài chính - thương mại Đông Hải.
- **Vạn Độc Giáo** ← TGM-19, FAC_13: Nam Cương Cổ Thần Tông + Vạn Độc Giáo Phân Đà (nút 32 là Vạn Độc Giáo Tổng Đàn) -> một giáo phái độc đạo, thành viên của Cổ Thần Minh.
- **Tùng Sinh Kiếm Đạo Quán** ← TGM-22: Trùng với nút 36 (Liễu Sinh Kiếm Đạo Quán); đổi "Liễu Sinh" -> "Tùng Sinh".

- **Thẩm Gia** (cùng gia tộc, không gộp): Hà Nam Thẩm Gia Lò Đúc + Giang Nam Thẩm Thị Hào Tộc + (Minh chủ Cửu Châu mang họ Thẩm): đề xuất coi là MỘT đại gia tộc nhiều nhánh (rèn đúc - tiền trang - thương hội), không gộp thực thể.

## Nút bản đồ gốc ↔ thế lực (đề xuất, cho bước phân bố bản đồ)

| Nút | Thế lực nhà |
|---|---|
| NODE_03 | C0-01 Cẩm Y Vệ & Lục Phiến Môn |
| NODE_10 | C1-05 Cửu Châu Thương Minh |
| NODE_11 | C2-05 Thái Hồ Vấn Kiếm Các |
| NODE_17 | C1-06 Thiên Lang Minh |
| NODE_21 | C3-25 Sa Đà Kim Sa Tộc |
| NODE_26 | C2-09 Băng Phách Cung |
| NODE_31 | C3-33 Linh Nhĩ Thần Mộc Gia Tộc |
| NODE_32 | C3-34 Vạn Độc Giáo |
| NODE_36 | C3-36 Tùng Sinh Kiếm Đạo Quán |
| NODE_07 | C3-02 Huyết Đao Môn |
| NODE_13 | C2-06 Thủy Phỉ Hắc Đò Hội |
| NODE_38 | C1-03 Thiên Ngoại Lâu |
| NODE_04 | C2-02 Hạo Nhạc Kiếm Phái (tạo mới) |
| NODE_05 | C2-04 Thiền Sơn Tự (tạo mới) |
| NODE_12 | C3-13 Bích Ba Đảo (tạo mới) |
| NODE_22 | C3-22 Hỏa Ma Tông (tạo mới) |
| NODE_27 | C2-10 Vạn Phật Tự (tạo mới) |

## Tham chiếu treo (tên được nhắc nhưng không có mục)

| Tên | Ở đâu | Đề xuất |
|---|---|---|
| Hỏa Ma Tông | FAC_03, FAC_04, bảng quốc gia, nút 22 | Tạo thế lực từ nút 22 (đã làm: C3-Hỏa Ma Tông) |
| Mã Bang | TLN-02 | Tạo thế lực địa phương hoặc bỏ |
| Cổ Bà Bà / Diệp Lân Trại | TLN-19 | Tạo 2 thế lực nhỏ hoặc thay bằng Vạn Độc Giáo / Cổ Thần Minh |
| Đầm Lầy Bang | TLN-24 | Có thể = TLN-25 Vong Mạng Độc Đầm Bang (chỉ khác tên) |
| Hắc Thủy Đảo Tặc Đoàn | FAC_17 | Có thể = nút 13 Hắc Thủy Thủy Phỉ Trại / Thủy Phỉ Hắc Đò Hội |
| Cướp biển Cửu Long | FAC_18 | Có thể = Thất Tinh Hải Minh (Cửu Long Hải Đạo Vương) |
| Man Tộc Sói Băng | TLN-09 | Có thể = Thiên Lang Minh / chi Lang tộc |
| Hải Minh Phân Đà | TLN-21 | = Thất Tinh Hải Minh (tên gọi tắt) |
| Kim Lăng Thương Hội / Thương hội Bồng Lai / Sa Lạc Thành Thương Đoàn | TLN-06, TLN-23, TLN-14 | = các phân đà của Cửu Châu Thương Minh hoặc thương hội địa phương |
| Tuyết Sơn Tu Viện / Thánh Vực Tu Viện | TLN-15, TLN-16, TGM-16 | = Vạn Phật Tự (đã làm: C2-Vạn Phật Tự) |
| Quan nha Lạc Nhạn / Vệ binh Sa Lạc Thành | TLN-01, TLN-13 | Cơ quan thể chế (C0) của quốc gia, không phải thế lực |
