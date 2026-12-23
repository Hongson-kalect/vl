# Cảnh nội bộ thế lực (luồng mới bước 4) — 2026-12-02

> **[SINH TỰ ĐỘNG bởi `tools/he/x05_noi_canh_the_luc.js`; chưa duyệt]** Nguồn: 3 file ChatGPT (địa điểm bên trong Tông môn, Gia tộc, Thương hội, Tiêu cục, Bang phái, Võ quán, Quan phủ, Y quán, Tiệm rèn) + the_gioi/62 §2, 64 §2. Dữ liệu: `du_lieu/the_luc_noi_canh.json` (đọc), `demo/data_noi_canh.js` (demo). Mỗi mẫu: 5–6 nơi **Tab ngang** + danh sách bổ sung; hành động có `ref` = khoá DD_ACT có sẵn (chạy thật khi thoả), còn lại **bấm chưa có tác dụng**.

Thế lực gốc (99) theo mẫu: quan_phu 8, tong_mon 24, xuong 15, bang_phai 24, thuong_hoi 6, the_gia 4, tieu_cuc 4, vo_quan 14.

## Tông môn / Môn phái (`tong_mon`) — lĩnh vực: `kiem_dao_phai`, `dao_mon`, `phat_mon`, `doc_co_vu`, `ngu_thu`, `tu_hanh` (kiem_dao_phai C0–C2)

| Tab | id | Tên | Quyền | Hành động |
|---|---|---|---|---|
| ngang | `dai_dien` | Đại điện / Tri khách | cong_khai | Xin gia nhập [đk, gia_nhap]; Hỏi quy củ và cấp bậc [cb] |
| ngang | `nhiem_vu` | Nhiệm vụ đường | thanh_vien | Việc trong môn [cb, tlc]; Đổi vật phẩm bằng cống hiến [đk] |
| ngang | `luyen_vo` | Khu luyện võ | thanh_vien | Luyện võ [cb, tap]; Đứng tấn [cb, cs_dung_tan]; Đánh bao cát, mộc nhân [cb, cs_bao_cat]; Mai hoa thung [cb, cs_mai_hoa]; Đấu tập đồng môn [cb, dau] |
| ngang | `tang_kinh` | Tàng kinh các (khu công khai) | cong_khai | Đọc kinh thư công khai [cb, hoc]; Xem bí tịch (mua / đổi cống hiến) [cb, cpc]; Đổi công pháp bằng cống hiến [đk]; Xin xem tầng sâu [đk] |
| ngang | `duoc_phong` | Dược phòng / Y đường | cong_khai | Chữa thương [cb, chua]; Mua thuốc [cb, mua]; Ngâm thuốc luyện thể [cb, cs_ngam] |
| ngang | `khu_de_tu` | Khu đệ tử ngoại môn | thanh_vien | Gặp đồng môn [cb]; Nghỉ ngơi (sang tháng) [cb, nghi]; Học công pháp [cb, hoc]; Tham ngộ công pháp [cb, hoc]; Ký gửi đồ [cb] |
| bổ sung | `noi_mon` | Nội môn | chuc_vu | Vào nội môn [đk] |
| bổ sung | `chan_truyen` | Chân truyền viện | chuc_vu | Xin chỉ điểm [đk] |
| bổ sung | `truong_lao` | Trưởng lão viện | chuc_vu | Xin gặp trưởng lão [đk] |
| bổ sung | `to_su` | Tổ sư đường | chuc_vu | Bái tổ sư [đk] |
| bổ sung | `gioi_luat` | Giới luật đường | thanh_vien | Nộp phạt xin giảm thù hận [đk, phat] |
| bổ sung | `luyen_dan` | Luyện đan phòng | thanh_vien | Thuê lò luyện đan [cb, lo] |
| bổ sung | `luyen_khi` | Luyện khí đường | thanh_vien | Thuê lò rèn [cb, lo] |
| bổ sung | `tran_phap` | Trận pháp đường | thanh_vien | Học trận pháp [đk] |
| bổ sung | `hau_son` | Hậu sơn | chuc_vu | Tu luyện [cb, luyen]; Quán tưởng cảnh vật [cb, cs_quan_tuong]; Chạy núi đường dài [cb, cs_chay_nui] |
| bổ sung | `dong_phu` | Động phủ cá nhân | chuc_vu | Nghỉ ngơi [cb, nghi] |
| bổ sung | `cam_dia` | Cấm địa *(ẩn)* | chuc_vu | Thám hiểm [đk] |
| bổ sung | `bi_canh` | Bí cảnh truyền thừa *(ẩn)* | chuc_vu | Vào bí cảnh [đk] |

## Thế gia / Hào tộc / Bộ tộc (`the_gia`) — lĩnh vực: `hao_toc_khai_mo`, `man_toc`

| Tab | id | Tên | Quyền | Hành động |
|---|---|---|---|---|
| ngang | `chinh_duong` | Chính đường | cong_khai | Thăm hỏi trưởng bối [cb]; Xin gia nhập [đk, gia_nhap] |
| ngang | `khu_o` | Khu nhà ở | thanh_vien | Gặp thành viên gia tộc [cb] |
| ngang | `vo_truong` | Võ trường | thanh_vien | Luyện võ [cb, tap]; Đứng tấn [cb, cs_dung_tan]; Đánh bao cát, mộc nhân [cb, cs_bao_cat]; Mai hoa thung [cb, cs_mai_hoa]; Đấu tập [cb, dau] |
| ngang | `phong_khach` | Phòng khách | cong_khai | Nghe tin [cb, tin]; Nghỉ ngơi [cb, nghi] |
| ngang | `nha_kho` | Nhà kho | thanh_vien | Quản lý tài sản được giao [đk] |
| ngang | `tu_duong` | Từ đường | thanh_vien | Thắp hương, tưởng niệm [cb] |
| bổ sung | `noi_vien` | Nội viện | chuc_vu | Xin gặp gia chủ [đk] |
| bổ sung | `khue_phong` | Khuê phòng / Nhà riêng nhân vật | quen | Hẹn gặp riêng [đk] |
| bổ sung | `thu_phong` | Thư phòng gia chủ | chuc_vu | Đọc sổ sách [đk] |
| bổ sung | `kho_bi_mat` | Kho bí mật *(ẩn)* | chuc_vu | Tìm vật giấu [đk] |
| bổ sung | `tang_thu` | Tàng thư | thanh_vien | Xem bí tịch bản môn (đổi cống hiến) [đk, cpc]; Đọc sách gia truyền [đk, hoc] |
| bổ sung | `duoc_vien` | Dược viên | thanh_vien | Hái thuốc [cb, ngoai] |
| bổ sung | `mo_to` | Mộ tổ | thanh_vien | Tế bái [cb] |
| bổ sung | `dia_lao` | Địa lao *(ẩn)* | chuc_vu | Thẩm vấn [đk] |
| bổ sung | `mat_dao` | Mật đạo *(ẩn)* | chuc_vu | Dùng mật đạo [đk] |
| bổ sung | `dien_trang` | Điền trang | thanh_vien | Xem sản nghiệp [cb] |
| bổ sung | `nghi_su_kin` | Phòng nghị sự kín *(ẩn)* | chuc_vu | Dự nghị sự [đk] |
| bổ sung | `thong_gia` | Nhà thông gia | quen | Đến thăm [đk] |

## Thương hội / Tiền trang (`thuong_hoi`) — lĩnh vực: `thuong_tai_chinh`, `van_tai_lac_da`, `ngoc_trai_hai_san`

| Tab | id | Tên | Quyền | Hành động |
|---|---|---|---|---|
| ngang | `dai_sanh` | Đại sảnh giao dịch | cong_khai | Mua đồ cơ bản [cb, mua]; Bán đồ chế tác [cb, ban_sp] |
| ngang | `quay_hang` | Quầy hàng / Khu trưng bày | cong_khai | Mua dược liệu [cb, mua_duoc]; Mua khoáng liệu [cb, mua_khoang]; Bán nguyên liệu trong túi [cb, ban_nl] |
| ngang | `tiep_khach` | Phòng tiếp khách | cong_khai | Đặt hàng [cb]; Đăng ký làm đối tác [đk] |
| ngang | `kho_hang` | Kho hàng | thanh_vien | Gửi / lấy hàng [đk] |
| ngang | `van_chuyen` | Quầy nhiệm vụ vận chuyển | cong_khai | Bảng nhiệm vụ (áp tiêu, hộ vệ) [cb, nv_bang] |
| ngang | `quan_ly` | Khu quản lý / Sổ sách | chuc_vu | Việc trong môn [đk, tlc]; Xin quyền đại lý [đk] |
| bổ sung | `tang_thu` | Tàng thư của hội | thanh_vien | Xem bí tịch bản môn (đổi cống hiến) [đk, cpc] |
| bổ sung | `dau_gia` | Phòng đấu giá | cong_khai | Đấu giá [đk] |
| bổ sung | `giao_dich_kin` | Phòng giao dịch kín | quen | Giao dịch kín [đk] |
| bổ sung | `giam_dinh` | Phòng giám định | cong_khai | Thẩm định vật phẩm [đk] |
| bổ sung | `hop_dong` | Phòng thương lượng hợp đồng | quen | Thương lượng hợp đồng [đk] |
| bổ sung | `doi_tien` | Khu đổi tiền / Tín phiếu | cong_khai | Đổi tiền, tín phiếu [cb] |
| bổ sung | `ben_hang` | Bến hàng / Bãi xe | thanh_vien | Xem tuyến hàng [cb] |
| bổ sung | `trung_chuyen` | Trạm trung chuyển | thanh_vien | Nhận hàng chặng [đk] |
| bổ sung | `dau_tu` | Phòng đầu tư | quen | Đầu tư [đk] |
| bổ sung | `kho_bi_mat` | Kho bí mật *(ẩn)* | chuc_vu | Kiểm kho kín [đk] |
| bổ sung | `tinh_bao_tm` | Phòng tình báo thương mại | quen | Mua tin giá cả [đk, tin] |
| bổ sung | `diem_hen` | Điểm hẹn thương đội | cong_khai | Hẹn thương đội [cb] |

## Tiêu cục (`tieu_cuc`) — lĩnh vực: `tieu_cuc`, `linh_danh_thue`

| Tab | id | Tên | Quyền | Hành động |
|---|---|---|---|---|
| ngang | `dai_sanh` | Đại sảnh tiêu cục | cong_khai | Bảng nhiệm vụ (áp tiêu, hộ vệ) [cb, nv_bang]; Xin gia nhập [đk, gia_nhap] |
| ngang | `san_luyen` | Sân luyện võ | thanh_vien | Luyện võ [cb, tap]; Đứng tấn [cb, cs_dung_tan]; Đánh bao cát, mộc nhân [cb, cs_bao_cat]; Mai hoa thung [cb, cs_mai_hoa]; Đấu tập [cb, dau] |
| ngang | `tiep_nhan` | Khu tiếp nhận tiêu vụ | cong_khai | Thuê hộ vệ, dẫn đường [cb]; Nhận áp tiêu [đk] |
| ngang | `kho_hang` | Kho hàng | thanh_vien | Gửi / lấy hàng [đk] |
| ngang | `nghi_tieu_su` | Khu nghỉ tiêu sư | thanh_vien | Nghe tin tuyến đường [cb, tin]; Nghỉ ngơi [cb, nghi] |
| ngang | `chuong_ngua` | Chuồng ngựa / Bãi xe | cong_khai | Thuê ngựa [cb] |
| bổ sung | `tang_thu` | Tàng thư tiêu cục | thanh_vien | Xem bí tịch bản môn (đổi cống hiến) [đk, cpc] |
| bổ sung | `tong_tieu_dau` | Phòng tổng tiêu đầu | chuc_vu | Xin gặp tổng tiêu đầu [đk] |
| bổ sung | `kho_dac_biet` | Kho hàng đặc biệt | chuc_vu | Nhận hàng đặc biệt [đk] |
| bổ sung | `bao_duong` | Khu bảo dưỡng xe, ngựa | thanh_vien | Bảo dưỡng [cb] |
| bổ sung | `lien_lac` | Trạm liên lạc | thanh_vien | Nhận tin tuyến [cb, tin] |
| bổ sung | `chi_nhanh` | Chi nhánh / Điểm áp tiêu | thanh_vien | Xem tuyến đi qua [cb] |
| bổ sung | `doi_hinh` | Bãi tập đội hình | thanh_vien | Luyện đội hình [cb] |
| bổ sung | `ho_so` | Phòng lưu hồ sơ tiêu vụ | chuc_vu | Tra hồ sơ [đk] |
| bổ sung | `diem_hen` | Điểm hẹn khách thuê hộ tống | cong_khai | Gặp khách thuê [cb] |
| bổ sung | `hang_bi_cuop` | Nơi hàng bị cướp *(ẩn)* | quen | Điều tra vụ cướp [đk] |
| bổ sung | `tram_nghi` | Trạm nghỉ trên tuyến | cong_khai | Nghỉ chân [cb, nghi] |

## Võ quán / Hội quán (`vo_quan`) — lĩnh vực:  (kiem_dao_phai C3–C4)

| Tab | id | Tên | Quyền | Hành động |
|---|---|---|---|---|
| ngang | `san_chinh` | Sân chính | cong_khai | Luyện võ [cb, tap]; Đứng tấn [cb, cs_dung_tan]; Đánh bao cát, mộc nhân [cb, cs_bao_cat]; Mai hoa thung [cb, cs_mai_hoa]; Đấu tập / thách đấu [cb, dau] |
| ngang | `quyen_cuoc` | Khu luyện quyền cước | cong_khai | Luyện quyền cước [cb, cs_bao_cat] |
| ngang | `binh_khi` | Khu binh khí | cong_khai | Luyện binh khí [cb, tap] |
| ngang | `moc_nhan` | Khu mộc nhân / Bia tập | cong_khai | Đánh mộc nhân [cb, cs_bao_cat] |
| ngang | `vo_duong` | Võ đường | cong_khai | Nghe giảng [cb, hoc]; Xin võ sư chỉ điểm [đk] |
| ngang | `bang_thanh_tich` | Bảng nhiệm vụ / Thành tích | cong_khai | Bảng nhiệm vụ [cb, nv_bang]; Xem bảng xếp hạng [cb] |
| bổ sung | `phong_luyen` | Phòng luyện riêng | cong_khai | Thuê phòng luyện riêng [đk] |
| bổ sung | `tang_thu` | Tàng thư / Phòng bí kíp | thanh_vien | Xem bí tịch bản môn (đổi cống hiến) [đk, cpc]; Đọc bí kíp [đk, hoc] |
| bổ sung | `noi_vien` | Nội viện | chuc_vu | Vào nội viện [đk] |
| bổ sung | `loi_dai` | Lôi đài | cong_khai | Khiêu chiến chủ võ quán [đk]; Đăng ký tỉ võ [đk] |
| bổ sung | `kho_binh_khi` | Kho binh khí | thanh_vien | Lấy binh khí [đk] |
| bổ sung | `phong_cam` | Phòng cấm *(ẩn)* | chuc_vu | Vào phòng cấm [đk] |
| bổ sung | `o_vo_su` | Nhà ở võ sư | quen | Đến thăm võ sư [đk] |
| bổ sung | `o_de_tu` | Nhà ở đệ tử | thanh_vien | Nghỉ ngơi [cb, nghi] |
| bổ sung | `luyen_dac_biet` | Khu luyện đặc biệt | thanh_vien | Luyện cường độ cao [đk] |
| bổ sung | `san_sau` | Sân sau | cong_khai | Nghe ngóng [cb, ngong] |
| bổ sung | `duong_thoat` | Đường thoát bí mật *(ẩn)* | quen | Dùng đường thoát [đk] |

## Quan phủ / Nha môn (`quan_phu`) — lĩnh vực: `quan_phu`

| Tab | id | Tên | Quyền | Hành động |
|---|---|---|---|---|
| ngang | `cong_duong` | Công đường | cong_khai | Hỏi luật lệ địa phương [cb]; Nộp phạt xin giảm thù hận [đk, phat] |
| ngang | `tiep_dan` | Quầy tiếp dân | cong_khai | Báo án, tố giác [đk]; Xin giấy phép [đk] |
| ngang | `cao_thi` | Bảng cáo thị / Truy nã | cong_khai | Bảng nhiệm vụ / truy nã [cb, nv_bang] |
| ngang | `van_thu` | Khu văn thư | cong_khai | Đăng ký cư trú / kinh doanh [đk] |
| ngang | `tram_gac` | Trạm gác | cong_khai | Nghe tin an ninh [cb, tin] |
| bổ sung | `nha_lao` | Nhà lao | chuc_vu | Thăm tù, nộp đồ [đk] |
| bổ sung | `tham_van` | Phòng thẩm vấn | chuc_vu | Thẩm vấn [đk] |
| bổ sung | `kho_vat_chung` | Kho vật chứng *(ẩn)* | chuc_vu | Xem vật chứng [đk] |
| bổ sung | `quan_chu_su` | Phòng quan chủ sự | chuc_vu | Xin gặp quan [đk] |
| bổ sung | `ho_so` | Phòng hồ sơ | chuc_vu | Tra hồ sơ [đk] |
| bổ sung | `tang_thu` | Võ khố | thanh_vien | Xem bí tịch bản môn (đổi cống hiến) [đk, cpc] |
| bổ sung | `binh_linh` | Khu binh lính | thanh_vien | Việc trong môn [đk, tlc] |
| bổ sung | `tuan_tra` | Trại tuần tra | thanh_vien | Đi tuần [đk] |
| bổ sung | `mat_bao` | Phòng mật báo *(ẩn)* | chuc_vu | Nhận mật báo [đk] |
| bổ sung | `phu_cao` | Phủ quan cấp cao | chuc_vu | Xin gặp quan lớn [đk] |

## Bang phái / Hội ngầm / Thuỷ phỉ (`bang_phai`) — lĩnh vực: `tho_phi`, `hai_tac_thuy_phi`, `ma_giao_sat_thu`, `sat_thu_mat_dao`, `tinh_bao`, `khat_cai_bang`, `lang_nhan`

| Tab | id | Tên | Quyền | Hành động |
|---|---|---|---|---|
| ngang | `cua_vao` | Cửa vào / Cứ điểm | cong_khai | Hỏi tình hình địa bàn [cb, ngong]; Xin gia nhập [đk, gia_nhap] |
| ngang | `dai_sanh` | Đại sảnh | thanh_vien | Gặp thành viên [cb]; Việc trong môn [đk, tlc] |
| ngang | `san_tap` | Sân tập | thanh_vien | Luyện võ [cb, tap]; Đứng tấn [cb, cs_dung_tan]; Đánh bao cát, mộc nhân [cb, cs_bao_cat]; Mai hoa thung [cb, cs_mai_hoa]; Đấu tập [cb, dau] |
| ngang | `khu_thanh_vien` | Khu thành viên | thanh_vien | Nghỉ ngơi [cb, nghi] |
| ngang | `giao_nhiem_vu` | Quầy giao nhiệm vụ | thanh_vien | Nhận việc [cb, viec] |
| ngang | `kho_vat_tu` | Kho vật tư | thanh_vien | Đóng góp / nhận tài nguyên [đk] |
| bổ sung | `tang_thu` | Chỗ cất sách | thanh_vien | Xem bí tịch bản môn (đổi cống hiến) [đk, cpc] |
| bổ sung | `dia_ban` | Địa bàn kiểm soát | thanh_vien | Xem địa bàn [cb] |
| bổ sung | `cho_den` | Chợ đen *(ẩn)* | quen | Vào chợ đen nhỏ [đk] |
| bổ sung | `tra_hoi` | Phòng tra hỏi *(ẩn)* | chuc_vu | Tra hỏi [đk] |
| bổ sung | `nha_giam` | Nhà giam *(ẩn)* | chuc_vu | Thăm người bị giam [đk] |
| bổ sung | `mat_that` | Mật thất thủ lĩnh *(ẩn)* | chuc_vu | Xin gặp thủ lĩnh [đk] |
| bổ sung | `thu_phi` | Điểm thu phí / Bảo kê | thanh_vien | Thu phí [đk] |
| bổ sung | `hang_lau` | Đường vận chuyển hàng lậu *(ẩn)* | quen | Đi hàng lậu [đk] |
| bổ sung | `cu_diem_phu` | Cứ điểm phụ | thanh_vien | Đến cứ điểm phụ [cb] |
| bổ sung | `ham_tru_an` | Hầm trú ẩn *(ẩn)* | quen | Ẩn náu [đk] |
| bổ sung | `diem_hen_kin` | Điểm hẹn bí mật *(ẩn)* | quen | Hẹn gặp kín [đk] |

## Xưởng / Môn nghề (dược, rèn, dệt) (`xuong`) — lĩnh vực: `co_quan`, `dan_duoc`, `ren_binh_khi`, `det_may_am_khi`

| Tab | id | Tên | Quyền | Hành động |
|---|---|---|---|---|
| ngang | `tiep_khach` | Quầy tiếp khách | cong_khai | Mua đồ cơ bản [cb, mua]; Bán đồ chế tác [cb, ban_sp] |
| ngang | `xuong_chinh` | Xưởng chính (lò / bàn) | cong_khai | Chế tác [cb, lo]; Thuê lò chế thuốc cầm máu [cb, lo] |
| ngang | `kho_nguyen_lieu` | Kho nguyên liệu | thanh_vien | Mua dược liệu [cb, mua_duoc]; Mua khoáng liệu [cb, mua_khoang] |
| ngang | `sua_chua` | Khu sửa chữa / Kê thử | cong_khai | Thẩm định vật phẩm [đk] |
| ngang | `hoc_nghe` | Phòng học nghề | cong_khai | Mua công thức [cb, ct_mua]; Nghe giảng [cb, hoc] |
| bổ sung | `tang_thu` | Tàng thư xưởng | thanh_vien | Xem bí tịch bản môn (đổi cống hiến) [đk, cpc] |
| bổ sung | `phong_rieng` | Phòng chế riêng | chuc_vu | Chế tác riêng [đk] |
| bổ sung | `tho_ca` | Nhà thợ cả | quen | Nhờ bậc thầy chế tạo [đk] |
| bổ sung | `cong_thuc_that_truyen` | Phòng công thức thất truyền *(ẩn)* | chuc_vu | Phục hồi công thức [đk] |
| bổ sung | `don_hang` | Quầy đơn hàng đặc biệt | cong_khai | Nhận đơn đặc biệt [đk] |
| bổ sung | `vung_nguyen_lieu` | Vùng nguyên liệu liên kết | thanh_vien | Thu nguyên liệu [cb, ngoai] |

## Ghi chú
- `kiem_dao_phai` tầng C3 / C4 (võ quán địa phương) dùng mẫu `vo_quan`; C0–C2 dùng `tong_mon`. `xuong` là mẫu thêm (dược / rèn / dệt) vì chiếm nhiều văn phòng địa phương.
- Quyền: `chuc_vu` cần cấp chức vụ (cấp 5 trở lên, `TLC.coChuc`); `quen` = thành viên hoặc có người quen ở đó; độ quen theo 29 §5.7 chưa gắn.
- Nơi `ẩn` chưa hiện trong demo (chờ cơ chế lộ).
- Khu tông môn / thế gia (khuôn riêng) đã có địa điểm con thật ở Tab 1 / Tab 2 (bước 1, 3); mẫu này dùng cho **văn phòng / chi nhánh** ở trấn, thành và nơi khác.
