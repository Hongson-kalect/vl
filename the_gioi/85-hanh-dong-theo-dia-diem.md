# Hành động tại địa điểm — bảng điều kiện hiển thị — 2026-12-02

> **[ĐỀ XUẤT, chưa duyệt; SINH TỰ ĐỘNG]** từ `du_lieu/hanh_dong_dia_diem.json` bằng `tools/he/x03_kiem_hanh_dong_dia_diem.js` (sửa JSON rồi chạy lại, không sửa tay file này). Người dùng 2026-12-02: thời gian chuyển **theo tháng** → chỉ chốt **điều kiện hiển thị**; được gì / tiêu hao gì (chi, kq, hq, lap) là nháp, **cập nhật sau**.

Tổng 73 hành động: co 32, re 20, kiem 9, de_sau 12. (co = đã chạy trong demo; re = thêm được ngay; kiem = cần kiểm hệ sẵn có; de_sau = cần cơ chế mới, không nạp.)

## 1. Quy ước hiển thị
- **Nhóm:** `co_ban` (luôn có tại loại địa điểm) / `dieu_kien` (cần điều kiện). Đây là 2 nhóm hiển thị duy nhất, không chia tab.
- **Nguồn mở:** luon / dieu_kien / thoi_gian / su_kien / bi_mat (chỉ để UI và thiết kế; không là nhóm hiển thị).
- **Mở khóa (`mo`)** = điều kiện để *biết* hành động tồn tại; **Làm (`lam`)** = điều kiện để *bấm* được ngay.
- 4 trạng thái UI: **Available** (mo ✓, lam ✓) · **Locked** (mo ✓, lam ✗, hiện lý do) · **Hidden** (mo ✗, không hiện) · **Unavailable** (đóng cửa / NPC vắng / chặn đường).

## 2. Bảng hành động
| id | Tên | Nơi | Nhóm | Nguồn mở | Mở khóa | Điều kiện làm | tt |
|---|---|---|---|---|---|---|---|
| `chua_thuong` | Chữa thương | `@y_te` | co_ban | luon | — | bac>=chi; bi_thuong | co · DD_ACT.chua |
| `nghi_ngoi` | Nghỉ 1 ngày | `quan_tro` `khu_de_tu` | co_ban | luon | — | — | co · DD_ACT.nghi |
| `nghi_phong_sang` | Thuê phòng hạng sang | `quan_tro` | dieu_kien | dieu_kien | — | bac>=chi | re |
| `lam_them_quan` | Làm thêm (bưng bê, rửa bát) | `@quan_an` | co_ban | luon | — | the_luc>=30% | re |
| `nghe_ngong` | Nghe ngóng tin tức | `hub` `@quan_an` `phuong_thi` | co_ban | luon | — | bac>=chi | co · sinh_hoat.nghe_ngong |
| `giao_du` | Giao du, uống trà | `hub` `@quan_an` | co_ban | luon | — | npc_co_mat:bat_ky | co · sinh_hoat.giao_du |
| `an_uong` | Ăn uống | `@quan_an` | co_ban | luon | — | bac>=chi | re |
| `moi_an` | Mời NPC ăn uống | `@quan_an` | dieu_kien | dieu_kien | — | npc_co_mat:bat_ky; bac>=chi | re |
| `nghe_ke_chuyen` | Nghe kể chuyện | `quan_tro` | co_ban | luon | — | — | re |
| `mua_hang` | Mua đồ cơ bản | `@cho_ban` | co_ban | luon | — | bac>=chi | co · DD_ACT.mua |
| `ban_do_che_tac` | Bán đồ chế tác | `tiem_ren` `xuong_che_tac` `y_quan` `phuong_thi` `tran_bao_cac` `hac_thi` | co_ban | luon | — | co_vat:san_pham_che_tac | co · DD_ACT.ban_sp |
| `ban_nguyen_lieu` | Bán nguyên liệu / dược liệu | `phuong_thi` `y_quan` `tiem_ren` | co_ban | luon | — | co_vat:nguyen_lieu | kiem |
| `che_tac` | Chế tác (đan / rèn) | `@che_tac` | co_ban | luon | — | co_vat:cong_thuc; bac>=chi | co · DD_ACT.lo (che_tac.js) |
| `mua_cong_thuc` | Mua công thức (đan / rèn) | `tiem_ren` `xuong_che_tac` `y_quan` `~dan_phong` | co_ban | luon | — | bac>=chi | co · DD_ACT.ct_mua |
| `thue_lo_thuoc` | Thuê lò chế thuốc cầm máu | `@che_tac` | co_ban | luon | — | bac>=chi | co · DD_ACT.lo |
| `sua_trang_bi` | Sửa / mài trang bị | `tiem_ren` | co_ban | luon | — | co_vat:trang_bi | de_sau |
| `tham_dinh` | Thẩm định vật phẩm | `tiem_ren` `tran_bao_cac` `y_quan` | dieu_kien | dieu_kien | co_vat:vat_la | bac>=chi | de_sau |
| `mua_tin` | Mua tin | `@tin` `~bang_hac_nhiem` | co_ban | luon | — | bac>=chi | co · DD_ACT.tin |
| `nghe_giang` | Nghe giảng / học | `@giang_day` | co_ban | luon | — | — | co · DD_ACT.hoc |
| `luyen_vo` | Luyện võ (tập đòn) | `@vo_luyen` | co_ban | luon | — | ky_nang_chu_tam; the_luc>=30% | co · sinh_hoat.hoc_vo |
| `dau_tap` | Đấu tập / thách đấu | `@vo_luyen` | co_ban | luon | — | khi_huyet>50% | co · DD_ACT.dau |
| `xin_chi_diem` | Xin võ sư chỉ điểm | `vo_quan` `vo_duong` `~truyen_cong` `~kiem_duong` | dieu_kien | dieu_kien | hc>=N | ky_nang_chu_tam; quen | re |
| `thue_phong_luyen` | Thuê phòng luyện riêng | `vo_quan` `vo_duong` | dieu_kien | dieu_kien | — | ky_nang_chu_tam; bac>=chi | re |
| `khieu_chien_chu` | Khiêu chiến chủ võ quán | `vo_quan` `dau_truong` | dieu_kien | dieu_kien | danh_vong>=N | khi_huyet>50% | re |
| `xem_xep_hang` | Xem bảng xếp hạng | `vo_quan` `dau_truong` | co_ban | luon | — | — | re |
| `dang_ky_tran_dai` | Đăng ký tỉ võ / đại hội | `dau_truong` `vo_quan` | dieu_kien | su_kien | su_kien:dai_hoi | khi_huyet>50%; bac>=chi | re |
| `tu_luyen` | Tu luyện | `khu_de_tu` `~kiem_trung` `~hoa_son` `~ham_bang` `~da_lang` `~cu_nham` `~tinh_xa` `~dat_ma` | co_ban | luon | — | — | co · DD_ACT.luyen |
| `tu_luyen_dai` | Tu luyện / hấp thụ dài ngày | `khu_de_tu` `~kiem_trung` `~tinh_xa` | co_ban | luon | — | — | co · DD_ACT.tu_dai |
| `nhan_nhiem_vu` | Bảng nhiệm vụ / treo thưởng | `@bang_viec` | co_ban | luon | — | — | co · DD_ACT.nv_bang |
| `viec_vat` | Làm việc vặt | `@bang_viec` | co_ban | luon | — | — | co · DD_ACT.viec |
| `nop_phat` | Nộp phạt xin giảm thù hận | `~chap_phap` `~giam_vien` `~gioi_luat` | dieu_kien | dieu_kien | th<=N | bac>=chi | co · DD_ACT.phat |
| `xin_gia_nhap` | Xin gia nhập | `van_phong_the_luc` `~tri_khach` `~ngoai_vu` `~cung_duong` | dieu_kien | dieu_kien | — | th<=10; hc>=N | quen | co · DD_ACT.gia_nhap |
| `viec_trong_mon` | Việc trong môn (chức vụ, thăng cấp) | `van_phong_the_luc` `nhiem_vu_duong` `sanh_chinh` `dai_sanh` | dieu_kien | dieu_kien | thanh_vien | — | co · DD_ACT.tlc |
| `doi_cong_hien` | Đổi vật phẩm bằng cống hiến | `kho_vat_tu` `nhiem_vu_duong` | dieu_kien | dieu_kien | thanh_vien | cong_hien>=chi | kiem |
| `xin_gap_cao_tang` | Xin gặp trưởng lão / chủ thế lực | `dien_chinh` `dai_sanh` `sanh_chinh` | dieu_kien | dieu_kien | — | chuc_vu>=N; hc>=N | quen | kiem |
| `bai_su` | Bái sư / xin truyền thụ | `vo_quan` `vo_duong` `~truyen_cong` `dien_chinh` | dieu_kien | dieu_kien | — | hc>=N; quen | kiem |
| `hai_thuoc_san_thu` | Hái thuốc / săn thú | `@ngoai_khu` `ruong_vuon` `~bai_chien_truong` `~luong_son_ho` `~bai_huan` | co_ban | luon | — | — | co · DD_ACT.ngoai |
| `tham_hiem` | Thám hiểm | `@vung_nguy_hiem` | dieu_kien | dieu_kien | — | khi_huyet>50% | co · DD_ACT.tham_hiem |
| `khai_mo` | Khai khoáng | `mo` | co_ban | luon | — | the_luc>=30%; thanh_vien | bac>=chi | co · DD_ACT.khai_mo |
| `lay_nuoc_oc_dao` | Lấy nước, nghỉ chân ở ốc đảo | `gieng_nuoc` | co_ban | luon | — | — | re |
| `theo_dau` | Theo dấu vết | `@ngoai_khu` | dieu_kien | bi_mat | co_manh_moi:dia_diem_kin | the_luc>=30% | re |
| `cau_ca` | Câu cá / thu hoạch ven nước | `ben_nuoc` `bai_ngoai` | co_ban | luon | — | — | re |
| `cung_boi` | Thắp hương, tĩnh tâm | `mieu` | co_ban | luon | — | — | re |
| `quyen_gop` | Quyên góp | `mieu` | co_ban | luon | — | bac>=chi | re |
| `xem_cao_thi` | Xem cáo thị / truy nã | `nha_mon` `diem_nhiem_vu` | co_ban | luon | — | — | co · DD_ACT.nv_bang |
| `to_giac` | Tố giác / giao kẻ có tội | `nha_mon` `diem_nhiem_vu` | dieu_kien | dieu_kien | co_manh_moi:ke_co_toi | co_vat:bang_chung | nguoi_bi_bat | kiem |
| `tham_tu` | Thăm tù, nộp đồ | `nha_lao` `nha_mon` | dieu_kien | dieu_kien | — | quen | qh.hc; bac>=chi | kiem |
| `vao_cho_den` | Vào chợ đen nhỏ | `cho_den_an` | dieu_kien | bi_mat | lo_noi_kin | quen | bac>=chi | re |
| `dung_thuyen` | Đi thuyền / thuê thuyền | `ben_tau` | co_ban | luon | — | bac>=chi | kiem |
| `truyen_tong` | Dùng trận truyền tống | `tran_truyen_tong` | co_ban | luon | — | thanh_vien | bac>=chi | kiem |
| `tim_kho_giau` | Tìm vật giấu theo manh mối | `quan_tro` `nha_dan` `nghia_dia` | dieu_kien | bi_mat | co_manh_moi:vat_giau | the_luc>=30% | kiem |
| `dot_nhap` | Đột nhập phòng / kho | `quan_tro` `nha_dan` `nha_lao` `kho_vat_tu` `nha_mon` | dieu_kien | bi_mat | co_manh_moi:muc_tieu | co_vat:cai_trang | cong_phap_an_than | de_sau |
| `nghe_len` | Nghe lén / theo dõi | `@quan_an` `nha_mon` | dieu_kien | bi_mat | — | gio:ban_dem | co_vat:cai_trang | de_sau |
| `dau_gia` | Đấu giá (thường / ngầm) | `~tran_bao` `cho_den_an` `hac_thi` | dieu_kien | thoi_gian | su_kien:dau_gia | bac>=chi | de_sau |
| `dat_cuoc` | Đặt cược / sòng bạc | `~song_bac` `dau_truong` | co_ban | luon | — | bac>=chi | de_sau |
| `thue_ho_ve` | Thuê hộ vệ / dẫn đường | `~tieu_cuc` `ben_tau` `diem_nhiem_vu` `nha_mon` | co_ban | luon | — | bac>=chi | de_sau |
| `nhan_ap_tieu` | Nhận áp tiêu | `~tieu_cuc` | dieu_kien | su_kien | thanh_vien | hc>=N | khi_huyet>50% | de_sau |
| `giao_hang_thuong_hoi` | Nhận giao hàng thương hội | `~thuong_hoi` | co_ban | luon | — | — | de_sau |
| `thue_mua_nha` | Thuê / mua nhà, đất ô trống | `hub` `nha_dan` | dieu_kien | dieu_kien | — | bac>=chi | de_sau |
| `gui_do` | Ký gửi đồ vào kho | `quan_tro` `khu_de_tu` `~nha_rieng` | co_ban | luon | — | — | re |
| `phuc_vu_dich` | Cứu chữa khi dịch bệnh | `@y_te` | dieu_kien | su_kien | the_gioi:dich_benh | the_luc>=30% | de_sau |
| `ho_ve_thon` | Bảo vệ thôn khỏi thú / cướp | `nha_truong_thon` `hub` | dieu_kien | su_kien | su_kien:thon_bi_tan_cong | khi_huyet>50% | de_sau |
| `doi_cong_phap` | Đổi công pháp (bằng cống hiến) | `tang_kinh_cac` | dieu_kien | dieu_kien | thanh_vien | cong_hien>=chi | re |
| `mua_cong_phap` | Mua công pháp | `tang_kinh_cac` `cong_phap_cac` | co_ban | luon | — | bac>=chi | re |
| `tham_ngo_cong_phap` | Tham ngộ công pháp | `khu_de_tu` | co_ban | luon | — | ky_nang_chu_tam | re |
| `hoi_lo_cong` | Hối lộ người gác | `cong` `son_mon` `cong_gia_toc` `cua_vao_an` `ben_tau` `~tram_gac` | dieu_kien | dieu_kien | bi_chan_o_cong | bac>=chi | co · CC (he/cong_chan.js) |
| `thuyet_phuc_cong` | Trình giấy / thuyết phục người gác | `cong` `son_mon` `cong_gia_toc` `cua_vao_an` `ben_tau` `~tram_gac` | dieu_kien | dieu_kien | bi_chan_o_cong | co_vat:thu_gioi_thieu | quen | danh_vong>=N | co · CC (he/cong_chan.js) |
| `tan_cong_cong` | Tấn công người gác | `cong` `son_mon` `cong_gia_toc` `cua_vao_an` `ben_tau` `~tram_gac` | dieu_kien | dieu_kien | bi_chan_o_cong | khi_huyet>50% | co · CC (he/cong_chan.js) |
| `lan_qua_cong` | Lẻn qua cổng | `cong` `son_mon` `cong_gia_toc` `cua_vao_an` `ben_tau` `~tram_gac` | dieu_kien | bi_mat | bi_chan_o_cong | co_vat:cai_trang | cong_phap_an_than | gio:ban_dem | co · CC (he/cong_chan.js) |
| `nop_phi_thong_hanh` | Nộp phí / trình thông hành | `cong` `son_mon` `cong_gia_toc` `cua_vao_an` `ben_tau` `~tram_gac` | co_ban | luon | — | bac>=chi | co · CC (he/cong_chan.js) |
| `tn_tim_khoang` | Tìm khoáng lộ thiên | `@ngoai_khu` `hau_son` | co_ban | luon | — | — | co · DD_ACT.tn_tim_khoang |
| `tn_leo_nui` | Leo núi tìm báu | `hau_son` `@vung_nguy_hiem` | dieu_kien | dieu_kien | — | khi_huyet>50%; moi_truong:nui|hang|tuyet|nui_lua | co · DD_ACT.tn_leo_nui |
| `tn_hoi_san_vat` | Hỏi thăm sản vật quanh vùng | `quan_tro` `~tuu_lau` `~quay_tin` | co_ban | luon | — | — | co · DD_ACT.tn_hoi_san_vat |

## 3. Phủ theo loại địa điểm (hành động không tính de_sau)
| Loại | Số | Hành động |
|---|---|---|
| `hub` Phố chính / Quảng trường | 2 | nghe_ngong, giao_du |
| `cong` Cổng / Lối vào | 5 | hoi_lo_cong, thuyet_phuc_cong, tan_cong_cong, lan_qua_cong, nop_phi_thong_hanh |
| `phuong_thi` Phường Thị | 4 | nghe_ngong, mua_hang, ban_do_che_tac, ban_nguyen_lieu |
| `quan_tro` Khách điếm / Tửu lâu | 12 | nghi_ngoi, nghi_phong_sang, lam_them_quan, nghe_ngong, giao_du, an_uong, moi_an, nghe_ke_chuyen, mua_tin, tim_kho_giau, gui_do, tn_hoi_san_vat |
| `y_quan` Y quán / Dược các | 4 | chua_thuong, ban_do_che_tac, ban_nguyen_lieu, mua_cong_thuc |
| `tiem_ren` Tiệm rèn / Xưởng chế tác | 5 | ban_do_che_tac, ban_nguyen_lieu, che_tac, mua_cong_thuc, thue_lo_thuoc |
| `duoc_cac` Dược Các | 1 | mua_hang |
| `cong_phap_cac` Công Pháp Các | 2 | nghe_giang, mua_cong_phap |
| `tran_bao_cac` Trân Bảo Các | 1 | ban_do_che_tac |
| `xuong_che_tac` Xưởng chế tác | 4 | ban_do_che_tac, che_tac, mua_cong_thuc, thue_lo_thuoc |
| `nha_mon` Nha môn / Phủ chính quyền | 5 | nhan_nhiem_vu, viec_vat, xem_cao_thi, to_giac, tham_tu |
| `diem_nhiem_vu` Điểm nhận nhiệm vụ | 4 | nhan_nhiem_vu, viec_vat, xem_cao_thi, to_giac |
| `nha_lao` Nhà lao | 1 | tham_tu |
| `vo_quan` Võ quán / Hội quán | 8 | luyen_vo, dau_tap, xin_chi_diem, thue_phong_luyen, khieu_chien_chu, xem_xep_hang, dang_ky_tran_dai, bai_su |
| `van_phong_the_luc` Văn phòng / Phân đà thế lực | 2 | xin_gia_nhap, viec_trong_mon |
| `tran_truyen_tong` Trận truyền tống | 1 | truyen_tong |
| `ben_tau` Bến tàu / Cảng | 6 | dung_thuyen, hoi_lo_cong, thuyet_phuc_cong, tan_cong_cong, lan_qua_cong, nop_phi_thong_hanh |
| `nha_truong_thon` Nhà trưởng thôn | 2 | nhan_nhiem_vu, viec_vat |
| `bai_ngoai` Bãi ngoài / Rừng quanh | 4 | hai_thuoc_san_thu, theo_dau, cau_ca, tn_tim_khoang |
| `mo` Mỏ | 1 | khai_mo |
| `son_mon` Cổng sơn môn | 5 | hoi_lo_cong, thuyet_phuc_cong, tan_cong_cong, lan_qua_cong, nop_phi_thong_hanh |
| `nhiem_vu_duong` Nhiệm vụ đường | 4 | nhan_nhiem_vu, viec_vat, viec_trong_mon, doi_cong_hien |
| `y_duong` Y đường | 1 | chua_thuong |
| `tang_kinh_cac` Tàng Kinh Các | 3 | nghe_giang, doi_cong_phap, mua_cong_phap |
| `dien_chinh` Điện chính | 2 | xin_gap_cao_tang, bai_su |
| `dien_vo_truong` Diễn võ trường | 2 | luyen_vo, dau_tap |
| `noi_tu_luyen` Nơi tu luyện (động / đài) | 0 | — |
| `khu_de_tu` Khu đệ tử (nhà ở, học và tham ngộ công pháp) | 6 | nghi_ngoi, nghe_giang, tu_luyen, tu_luyen_dai, gui_do, tham_ngo_cong_phap |
| `kho_vat_tu` Kho vật tư | 1 | doi_cong_hien |
| `hau_son` Hậu sơn / khu cấm | 3 | tham_hiem, tn_tim_khoang, tn_leo_nui |
| `cong_gia_toc` Cổng gia tộc | 5 | hoi_lo_cong, thuyet_phuc_cong, tan_cong_cong, lan_qua_cong, nop_phi_thong_hanh |
| `dai_sanh` Đại sảnh | 2 | viec_trong_mon, xin_gap_cao_tang |
| `vo_duong` Võ đường gia tộc | 5 | luyen_vo, dau_tap, xin_chi_diem, thue_phong_luyen, bai_su |
| `duoc_vien` Dược viên | 2 | che_tac, thue_lo_thuoc |
| `cua_vao_an` Cửa vào ẩn | 5 | hoi_lo_cong, thuyet_phuc_cong, tan_cong_cong, lan_qua_cong, nop_phi_thong_hanh |
| `sanh_chinh` Sảnh / lều chính | 2 | viec_trong_mon, xin_gap_cao_tang |
| `bai_tap` Bãi tập | 2 | luyen_vo, dau_tap |
| `hac_thi` Quầy hắc thị | 2 | mua_hang, ban_do_che_tac |
| `vung_ngoai` Vùng ngoài | 3 | hai_thuoc_san_thu, theo_dau, tn_tim_khoang |
| `vung_sau` Vùng sâu | 2 | tham_hiem, tn_leo_nui |
| `di_tich` Di tích / hang động | 2 | tham_hiem, tn_leo_nui |
| `o_thu` Ổ yêu thú | 2 | tham_hiem, tn_leo_nui |
| `diem_thu_thap` Điểm thu thập | 3 | hai_thuoc_san_thu, theo_dau, tn_tim_khoang |
| `gieng_nuoc` Giếng / ốc đảo nước | 1 | lay_nuoc_oc_dao |
| `bai_dat` Bãi đất luyện võ *(mới)* | 2 | luyen_vo, dau_tap |
| `dau_truong` Đấu trường / lôi đài *(mới)* | 5 | luyen_vo, dau_tap, khieu_chien_chu, xem_xep_hang, dang_ky_tran_dai |
| `cho_den_an` Chợ đen nhỏ (ẩn) *(mới)* | 2 | mua_hang, vao_cho_den |
| `mieu` Miếu / đền *(mới)* | 3 | mua_tin, cung_boi, quyen_gop |
| `nha_dan` Nhà dân có chủ *(mới)* | 1 | tim_kho_giau |
| `nghia_dia` Nghĩa địa / mộ địa *(mới)* | 1 | tim_kho_giau |
| `ruong_vuon` Ruộng / vườn thuốc *(mới)* | 1 | hai_thuoc_san_thu |
| `ben_nuoc` Bến nước / bờ sông *(mới)* | 1 | cau_ca |
| `bai_dat` Bãi đất luyện võ *(mới)* | 2 | luyen_vo, dau_tap |
| `dau_truong` Đấu trường / lôi đài *(mới)* | 5 | luyen_vo, dau_tap, khieu_chien_chu, xem_xep_hang, dang_ky_tran_dai |
| `cho_den_an` Chợ đen nhỏ (ẩn) *(mới)* | 2 | mua_hang, vao_cho_den |
| `mieu` Miếu / đền *(mới)* | 3 | mua_tin, cung_boi, quyen_gop |
| `nha_dan` Nhà dân có chủ *(mới)* | 1 | tim_kho_giau |
| `nghia_dia` Nghĩa địa / mộ địa *(mới)* | 1 | tim_kho_giau |
| `ruong_vuon` Ruộng / vườn thuốc *(mới)* | 1 | hai_thuoc_san_thu |
| `ben_nuoc` Bến nước / bờ sông *(mới)* | 1 | cau_ca |

Loại chưa có hành động nào (đa số chỉ là điểm đi qua hoặc hành động nằm ở thế lực cụ thể): `noi_tu_luyen`.

## 4. Hành động de_sau (không nạp; ghi §6 "Để sau")
| id | Tên | Chờ |
|---|---|---|
| `sua_trang_bi` | Sửa / mài trang bị | Chưa có độ bền trang bị trong thiết kế |
| `tham_dinh` | Thẩm định vật phẩm | Cần 'vật chưa rõ' trong thiết kế đồ |
| `dot_nhap` | Đột nhập phòng / kho | Cơ chế ẩn thân + phát hiện chưa có |
| `nghe_len` | Nghe lén / theo dõi |  |
| `dau_gia` | Đấu giá (thường / ngầm) |  |
| `dat_cuoc` | Đặt cược / sòng bạc |  |
| `thue_ho_ve` | Thuê hộ vệ / dẫn đường | Cần hộ vệ đi cùng; gắn bước 7 |
| `nhan_ap_tieu` | Nhận áp tiêu | Chờ bước 7 (thương đoàn chạy hàng thật) và nhiệm vụ loại 3/5/6 |
| `giao_hang_thuong_hoi` | Nhận giao hàng thương hội | Chờ bước 7 |
| `thue_mua_nha` | Thuê / mua nhà, đất ô trống | Chờ chốt 'ô trống có gameplay' (84 §7 câu 4) |
| `phuc_vu_dich` | Cứu chữa khi dịch bệnh | Chờ trạng thái thế giới (bước 5/8) |
| `ho_ve_thon` | Bảo vệ thôn khỏi thú / cướp | Chờ sự kiện (bước 8) |

## 5. Cần kiểm (tt = kiem)
| id | Tên | Kiểm gì |
|---|---|---|
| `ban_nguyen_lieu` | Bán nguyên liệu / dược liệu | sinh_hoat ghi 'bán lại ~55% giá'; kiểm có nút bán nguyên liệu riêng chưa |
| `doi_cong_hien` | Đổi vật phẩm bằng cống hiến | Kiểm cống hiến đã dùng như tiền tệ chưa (the_luc_cv.js) |
| `xin_gap_cao_tang` | Xin gặp trưởng lão / chủ thế lực | Kiểm có cơ duyên cao tầng (45) gắn đúng điều kiện chức vụ |
| `bai_su` | Bái sư / xin truyền thụ | 4c đã xong cho NPC; kiểm có cửa vào từ địa điểm chưa |
| `to_giac` | Tố giác / giao kẻ có tội | Nối treo thưởng 37 §1 (đã có giao người ở điểm nhận nhiệm vụ) |
| `tham_tu` | Thăm tù, nộp đồ | Kiểm có NPC bị giam trong mô phỏng (37 §3) |
| `dung_thuyen` | Đi thuyền / thuê thuyền | Cần cạnh đường thủy ở ban_do.json (bước 1) |
| `truyen_tong` | Dùng trận truyền tống | Kiểm demo đã có truyền tống chưa |
| `tim_kho_giau` | Tìm vật giấu theo manh mối | Nên là cơ duyên (co_duyen.js), chỉ gắn địa điểm |

## 6. Việc kế
- Duyệt bảng điều kiện (2, 3). Các hành động `co` trong demo vẫn chạy bằng `DD_ACT` viết cứng (demo.js, he/*.js); nối dữ liệu này vào demo là bước 3 luồng mới, sau khi chốt cơ chế tháng.
- Cập nhật chi / kq / hq / lap khi cơ chế thời gian theo tháng xong.
