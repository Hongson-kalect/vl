# Hành động tại địa điểm — bảng điều kiện hiển thị — 2026-12-02

> **[ĐỀ XUẤT, chưa duyệt; SINH TỰ ĐỘNG]** từ `du_lieu/hanh_dong_dia_diem.json` bằng `tools/he/x03_kiem_hanh_dong_dia_diem.js` (sửa JSON rồi chạy lại, không sửa tay file này). Người dùng 2026-12-02: thời gian chuyển **theo tháng** → chỉ chốt **điều kiện hiển thị**; được gì / tiêu hao gì (chi, kq, hq, lap) là nháp, **cập nhật sau**.

Tổng 157 hành động: co 121, re 14, trung 8, de_sau 11, kiem 3. (co = đã chạy trong demo; re = thêm được ngay; kiem = cần kiểm hệ sẵn có; de_sau = cần cơ chế mới; trung = đã có hành động thật khác làm việc này. Từ 2026-12-23 chỉ `co` có mặt trong game, còn lại chỉ nằm ở đây chờ nối.)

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
| `an_uong` | Ăn uống | `@quan_an` | co_ban | luon | — | bac>=chi | trung · SK (ăn mỗi tháng theo mức sống) |
| `moi_an` | Mời NPC ăn uống | `@quan_an` | dieu_kien | dieu_kien | — | npc_co_mat:bat_ky; bac>=chi | re |
| `nghe_ke_chuyen` | Nghe kể chuyện | `quan_tro` | co_ban | luon | — | — | re |
| `mua_hang` | Mua đồ cơ bản | `@cho_ban` | co_ban | luon | — | bac>=chi | co · DD_ACT.mua |
| `ban_do_che_tac` | Bán đồ chế tác | `tiem_ren` `xuong_che_tac` `y_quan` `phuong_thi` `tran_bao_cac` `hac_thi` | co_ban | luon | — | co_vat:san_pham_che_tac | co · DD_ACT.ban_sp |
| `ban_nguyen_lieu` | Bán nguyên liệu / dược liệu | `phuong_thi` `y_quan` `tiem_ren` | co_ban | luon | — | co_vat:nguyen_lieu | trung · DD_ACT.ban_nl |
| `che_tac` | Chế tác (đan / rèn) | `@che_tac` | co_ban | luon | — | co_vat:cong_thuc; bac>=chi | co · DD_ACT.lo (che_tac.js) |
| `mua_cong_thuc` | Mua công thức (đan / rèn) | `tiem_ren` `xuong_che_tac` `y_quan` `~dan_phong` | co_ban | luon | — | bac>=chi | co · DD_ACT.ct_mua |
| `thue_lo_thuoc` | Thuê lò chế thuốc cầm máu | `@che_tac` | co_ban | luon | — | bac>=chi | co · DD_ACT.lo |
| `sua_trang_bi` | Sửa / mài trang bị | `tiem_ren` | co_ban | luon | — | co_vat:trang_bi | de_sau |
| `tham_dinh` | Thẩm định vật phẩm | `tiem_ren` `tran_bao_cac` `y_quan` | dieu_kien | dieu_kien | co_vat:vat_la | bac>=chi | de_sau |
| `mua_tin` | Mua tin | `@tin` `~bang_hac_nhiem` | co_ban | luon | — | bac>=chi | co · DD_ACT.tin |
| `nghe_giang` | Nghe giảng / học | `@giang_day` | co_ban | luon | — | — | co · DD_ACT.hoc |
| `luyen_vo` | Luyện võ (tập đòn) | `@vo_luyen` | co_ban | luon | — | ky_nang_chu_tam; the_luc>=30% | co · sinh_hoat.hoc_vo |
| `dau_tap` | Đấu tập / thách đấu | `@vo_luyen` | co_ban | luon | — | khi_huyet>50% | co · DD_ACT.dau |
| `xin_chi_diem` | Xin võ sư chỉ điểm | `vo_quan` `vo_duong` `~truyen_cong` `~kiem_duong` | dieu_kien | dieu_kien | hc>=N | ky_nang_chu_tam; quen | trung · KN.chiGiao (nói chuyện với người) |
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
| `doi_cong_hien` | Đổi vật phẩm bằng cống hiến | `kho_vat_tu` `nhiem_vu_duong` | dieu_kien | dieu_kien | thanh_vien | cong_hien>=chi | trung · TLV.doi (thẻ Đạo tu) |
| `bai_su` | Bái sư / xin truyền thụ | `vo_quan` `vo_duong` `~truyen_cong` `dien_chinh` | dieu_kien | dieu_kien | — | hc>=N; quen | trung · KN.chiGiao (nói chuyện với người) |
| `hai_thuoc_san_thu` | Hái thuốc / săn thú | `@ngoai_khu` `ruong_vuon` `~bai_chien_truong` `~luong_son_ho` `~bai_huan` | co_ban | luon | — | — | co · DD_ACT.ngoai |
| `tham_hiem` | Thám hiểm | `@vung_nguy_hiem` | dieu_kien | dieu_kien | — | khi_huyet>50% | co · DD_ACT.tham_hiem |
| `khai_mo` | Khai khoáng | `mo` | co_ban | luon | — | the_luc>=30%; thanh_vien | bac>=chi | co · DD_ACT.khai_mo |
| `theo_dau` | Theo dấu vết | `@ngoai_khu` | dieu_kien | bi_mat | co_manh_moi:dia_diem_kin | the_luc>=30% | re |
| `cau_ca` | Câu cá / thu hoạch ven nước | `ben_nuoc` `bai_ngoai` | co_ban | luon | — | — | re |
| `cung_boi` | Thắp hương, tĩnh tâm | `mieu` | co_ban | luon | — | — | re |
| `quyen_gop` | Quyên góp | `mieu` | co_ban | luon | — | bac>=chi | re |
| `xem_cao_thi` | Xem cáo thị / truy nã | `nha_mon` `diem_nhiem_vu` | co_ban | luon | — | — | co · DD_ACT.nv_bang |
| `to_giac` | Tố giác / giao kẻ có tội | `nha_mon` `diem_nhiem_vu` | dieu_kien | dieu_kien | co_manh_moi:ke_co_toi | co_vat:bang_chung | nguoi_bi_bat | kiem |
| `tham_tu` | Thăm tù, nộp đồ | `nha_lao` `~nha_lao` `~chieu_nguc` `nha_mon` `~vp:C0-01` `nha_truong_thon` `~chap_phap` `~gioi_luat` `dai_sanh` `sanh_chinh` `dien_chinh` | co_ban | luon | — | — | co · HDC |
| `vao_cho_den` | Vào chợ đen nhỏ | `cho_den_an` | dieu_kien | bi_mat | lo_noi_kin | quen | bac>=chi | re |
| `dung_thuyen` | Đi thuyền / thuê thuyền | `ben_tau` | co_ban | luon | — | bac>=chi | kiem |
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
| `phuc_vu_dich` | Cứu chữa khi dịch bệnh | `@y_te` | co_ban | luon | — | — | co · HDC |
| `ho_ve_thon` | Bảo vệ thôn khỏi thú / cướp | `nha_truong_thon` `hub` | dieu_kien | su_kien | su_kien:thon_bi_tan_cong | khi_huyet>50% | de_sau |
| `doi_cong_phap` | Đổi công pháp (bằng cống hiến) | `tang_kinh_cac` | dieu_kien | dieu_kien | thanh_vien | cong_hien>=chi | trung · DD_ACT.cpc (K3b) |
| `mua_cong_phap` | Mua công pháp | `tang_kinh_cac` `cong_phap_cac` | co_ban | luon | — | bac>=chi | trung · DD_ACT.cpc |
| `tham_ngo_cong_phap` | Tham ngộ công pháp | `khu_de_tu` | co_ban | luon | — | ky_nang_chu_tam | trung · DD_ACT.hap3 |
| `hoi_lo_cong` | Hối lộ người gác | `cong` `son_mon` `cong_gia_toc` `cua_vao_an` `ben_tau` `~tram_gac` | dieu_kien | dieu_kien | bi_chan_o_cong | bac>=chi | co · CC (he/cong_chan.js) |
| `thuyet_phuc_cong` | Trình giấy / thuyết phục người gác | `cong` `son_mon` `cong_gia_toc` `cua_vao_an` `ben_tau` `~tram_gac` | dieu_kien | dieu_kien | bi_chan_o_cong | co_vat:thu_gioi_thieu | quen | danh_vong>=N | co · CC (he/cong_chan.js) |
| `tan_cong_cong` | Tấn công người gác | `cong` `son_mon` `cong_gia_toc` `cua_vao_an` `ben_tau` `~tram_gac` | dieu_kien | dieu_kien | bi_chan_o_cong | khi_huyet>50% | co · CC (he/cong_chan.js) |
| `lan_qua_cong` | Lẻn qua cổng | `cong` `son_mon` `cong_gia_toc` `cua_vao_an` `ben_tau` `~tram_gac` | dieu_kien | bi_mat | bi_chan_o_cong | co_vat:cai_trang | cong_phap_an_than | gio:ban_dem | co · CC (he/cong_chan.js) |
| `nop_phi_thong_hanh` | Nộp phí / trình thông hành | `cong` `son_mon` `cong_gia_toc` `cua_vao_an` `ben_tau` `~tram_gac` | co_ban | luon | — | bac>=chi | co · CC (he/cong_chan.js) |
| `tn_tim_khoang` | Tìm khoáng lộ thiên | `@ngoai_khu` `hau_son` | co_ban | luon | — | — | co · DD_ACT.tn_tim_khoang |
| `tn_leo_nui` | Leo núi tìm báu | `hau_son` `@vung_nguy_hiem` | dieu_kien | dieu_kien | — | khi_huyet>50%; moi_truong:nui|hang|tuyet|nui_lua | co · DD_ACT.tn_leo_nui |
| `tn_hoi_san_vat` | Hỏi thăm sản vật quanh vùng | `quan_tro` `~tuu_lau` `~quay_tin` | co_ban | luon | — | — | co · DD_ACT.tn_hoi_san_vat |
| `nghe_ngong_dd` | Nghe ngóng (quán, chợ) | `quan_tro` `phuong_thi` `cho_den_an` `~tri_khach` | co_ban | luon | — | — | co · DD_ACT.ngong |
| `hoi_khat_cai` | Hỏi tin Khất Hành Bang | `van_phong_the_luc` `~khat_hanh` | dieu_kien | dieu_kien | theo hàm ok trong mã | — | co · DD_ACT.hoi_khat |
| `mua_tin_quy` | Mua tin ở Thiên Nhĩ Các | `van_phong_the_luc` | dieu_kien | dieu_kien | theo hàm ok trong mã | — | co · DD_ACT.tn_mua |
| `luyen_bao_cat` | Đánh bao cát, mộc nhân | `vo_quan` `vo_duong` `khu_de_tu` | co_ban | luon | — | — | co · DD_ACT.cs_bao_cat |
| `luyen_dung_tan` | Đứng tấn | `vo_quan` `vo_duong` `khu_de_tu` | co_ban | luon | — | — | co · DD_ACT.cs_dung_tan |
| `luyen_mai_hoa` | Mai hoa thung | `vo_quan` `vo_duong` `khu_de_tu` | co_ban | luon | — | — | co · DD_ACT.cs_mai_hoa |
| `luyen_chay_nui` | Chạy núi đường dài | `@ngoai_khu` `hau_son` `ruong_vuon` | co_ban | luon | — | — | co · DD_ACT.cs_chay_nui |
| `ngam_thuoc` | Ngâm thuốc luyện thể | `@y_te` | co_ban | luon | — | — | co · DD_ACT.cs_ngam |
| `luyen_cuc_doan` | Luyện ở nơi khắc nghiệt | `~kiem_trung` | dieu_kien | dieu_kien | theo hàm ok trong mã | — | co · DD_ACT.cs_cuc_doan |
| `quan_tuong` | Quán tưởng cảnh vật | `@ngoai_khu` `mieu` `hau_son` | co_ban | luon | — | — | co · DD_ACT.cs_quan_tuong |
| `xin_bi_kip` | Xin bí kíp nhập môn | `nha_truong_thon` | dieu_kien | dieu_kien | theo hàm ok trong mã | — | co · DD_ACT.cpc_tt |
| `xem_bi_tich` | Xem bí tịch (mua / đổi cống hiến) | `cong_phap_cac` `tang_kinh_cac` `~truyen_cong` `~bat_nha` | co_ban | luon | — | — | co · DD_ACT.cpc |
| `vo_hoc_pho_thong` | Võ học phổ thông | `vo_quan` `vo_duong` | co_ban | luon | — | — | co · DD_ACT.cpc_vq |
| `tap_don` | Luyện võ (tập đòn) | `@vo_luyen` | co_ban | luon | — | — | co · DD_ACT.tap |
| `dieu_tuc` | Điều tức | `noi_tu_luyen` `khu_de_tu` `vo_duong` | co_ban | luon | — | — | co · DD_ACT.dieu_tuc |
| `mua_thuoc_dot_pha` | Mua thuốc đột phá | `@y_te` | co_ban | luon | — | — | co · DD_ACT.dp_mua |
| `nghi_o_nha` | Nghỉ ở nhà | `~nha_rieng` | co_ban | luon | — | — | co · DD_ACT.nghi_nha |
| `luyen_o_nha` | Tĩnh toạ tại nhà | `~nha_rieng` | co_ban | luon | — | — | co · DD_ACT.luyen_nha |
| `tinh_toa_noi_vang` | Tĩnh toạ vận khí | `bai_ngoai` `hau_son` `vung_ngoai` `diem_thu_thap` `mieu` | co_ban | luon | — | — | co · DD_ACT.ct_tinh_toa |
| `tham_ngo_o_nha` | Tham ngộ công pháp ở nhà | `~nha_rieng` | co_ban | luon | — | — | co · DD_ACT.ct_tham_ngo |
| `mua_duoc_lieu` | Mua dược liệu | `phuong_thi` `y_quan` `cho_den_an` | co_ban | luon | — | — | co · DD_ACT.mua_duoc |
| `mua_khoang_lieu` | Mua khoáng liệu | `phuong_thi` `tiem_ren` `cho_den_an` | co_ban | luon | — | — | co · DD_ACT.mua_khoang |
| `mua_khoang_ba` | Mua 3 khoáng liệu | `tiem_ren` | co_ban | luon | — | — | co · DD_ACT.mua_khoang3 |
| `man_mua` | Màn mua (gộp các nút mua) | `phuong_thi` `quan_tro` | co_ban | luon | — | — | co · DD_ACT.mua_man |
| `man_cho` | Màn chợ | `phuong_thi` `~cho_` | co_ban | luon | — | — | co · DD_ACT.cho_man |
| `sach_mon` | Sách của môn (mua cất, bán lại) | `~van_phong` | co_ban | luon | — | — | co · DD_ACT.sach_tl |
| `mua_le_duoc` | Mua lẻ dược liệu | `phuong_thi` | co_ban | luon | — | — | co · DD_ACT.le_duoc_lieu |
| `mua_le_khoang` | Mua lẻ khoáng liệu | `phuong_thi` `tiem_ren` | co_ban | luon | — | — | co · DD_ACT.le_khoang |
| `ban_nguyen_lieu_tui` | Bán nguyên liệu trong túi | `phuong_thi` `tiem_ren` `y_quan` | co_ban | luon | — | — | co · DD_ACT.ban_nl |
| `hoc_viec_ren` | Phụ rèn ở lò | `tiem_ren` `~lo_duc` | co_ban | luon | — | — | co · DD_ACT.ren |
| `xem_thu_cuoi` | Xem thú cưỡi, nhẫn trữ vật | `tran_bao_cac` | co_ban | luon | — | — | co · DD_ACT.tbc |
| `nop_danh_sach` | Nộp nhiệm vụ | `@bang_viec` | dieu_kien | dieu_kien | theo hàm ok trong mã | — | co · DD_ACT.nv_danh |
| `bi_canh_xem` | Xem tình hình bí cảnh | `vung_sau` `di_tich` | dieu_kien | dieu_kien | theo hàm ok trong mã | — | co · DD_ACT.bc_xem |
| `bi_canh_suat` | Giữ một suất vào bí cảnh | `vung_sau` `di_tich` | dieu_kien | dieu_kien | theo hàm ok trong mã | — | co · DD_ACT.bc_suat |
| `bi_canh_khieu` | Khiêu chiến giành suất | `vung_sau` `di_tich` | dieu_kien | dieu_kien | theo hàm ok trong mã | — | co · DD_ACT.bc_khieu |
| `bi_canh_vao` | Tiến vào bí cảnh | `vung_sau` `di_tich` | dieu_kien | dieu_kien | theo hàm ok trong mã | — | co · DD_ACT.bc_vao |
| `bi_canh_tham` | Thăm dò trong bí cảnh | `vung_sau` `di_tich` | dieu_kien | dieu_kien | theo hàm ok trong mã | — | co · DD_ACT.bc_tham |
| `bi_canh_ra` | Rút khỏi bí cảnh | `vung_sau` `di_tich` | dieu_kien | dieu_kien | theo hàm ok trong mã | — | co · DD_ACT.bc_ra |
| `bi_canh_doan` | Lập đoàn vào bí cảnh | `vung_sau` `di_tich` | dieu_kien | dieu_kien | theo hàm ok trong mã | — | co · DD_ACT.bc_doan |
| `bi_canh_chia` | Chia chiến lợi phẩm | `vung_sau` `di_tich` | dieu_kien | dieu_kien | theo hàm ok trong mã | — | co · DD_ACT.bc_chia |
| `hap_thu_ngan` | Tĩnh toạ hấp thụ (ngắn) | `noi_tu_luyen` `khu_de_tu` | dieu_kien | dieu_kien | theo hàm ok trong mã | — | co · DD_ACT.hap3 |
| `hap_thu_dai` | Tĩnh toạ hấp thụ (dài) | `noi_tu_luyen` `khu_de_tu` | dieu_kien | dieu_kien | theo hàm ok trong mã | — | co · DD_ACT.hap8 |
| `san_thu_nho` | Săn thú (bậc thấp) | `vung_ngoai` `diem_thu_thap` | co_ban | luon | — | — | co · DD_ACT.san_0 |
| `san_thu_vua` | Săn thú (bậc vừa) | `vung_ngoai` `o_thu` | co_ban | luon | — | — | co · DD_ACT.san_1 |
| `san_thu_lon` | Săn thú (bậc cao) | `o_thu` | co_ban | luon | — | — | co · DD_ACT.san_2 |
| `san_thu_chua` | Săn thú đầu đàn | `vung_sau` | co_ban | luon | — | — | co · DD_ACT.san_3 |
| `tham_canh` | Tham cảnh | `@ngoai_khu` `mieu` `nghia_dia` | co_ban | luon | — | — | co · DD_ACT.tc_canh |
| `mua_binh_khi` | Mua binh khí | `tiem_ren` `xuong_che_tac` | co_ban | luon | — | — | co · DD_ACT.mua_vk |
| `mua_phap_bao` | Mua pháp bảo | `tiem_ren` `xuong_che_tac` | co_ban | luon | — | — | co · DD_ACT.mua_pb |
| `thue_ren_phap_bao` | Thuê thợ rèn pháp bảo | `tiem_ren` `xuong_che_tac` | co_ban | luon | — | — | co · DD_ACT.thue_pb |
| `dau_gia_phap_bao` | Đấu giá pháp bảo | `phuong_thi` | co_ban | luon | — | — | co · DD_ACT.dg_pb |
| `qua_cong` | Qua cổng, chọn đường đi | `cong` `~thanh_tuong` | co_ban | luon | — | — | co · HDC |
| `xuong_ben` | Xuống bến, chọn đường thuỷ | `ben_tau` `~hoa_tieu` `~thuyen_ben` `~cau_ben` `~hai_quan` `~cuu_long_hai_dao` | co_ban | luon | — | — | co · HDC |
| `loi_thoat` | Theo lối kín ra ngoài | `~loi_thoat` `~ham_tru` | co_ban | luon | — | — | co · HDC |
| `truyen_tong` | Dùng trận truyền tống | `tran_truyen_tong` | co_ban | luon | — | !bi_thuong | co · HDC |
| `tham_nha` | Thăm nhà người quen | `nha_dan` | co_ban | luon | — | — | co · HDC |
| `bai_kien` | Đưa thiếp xin bái kiến | `son_mon` `cong_gia_toc` `cua_vao_an` `dien_chinh` `dai_sanh` `~chuong_lang` `~dai_tuong_su` `~thu_trang_nha` `#tl` `#cq` | co_ban | luon | — | !truy_na | co · HDC |
| `kho_vat` | Nộp, lĩnh vật tư | `kho_vat_tu` `~kho_tang_vat` `~kho_bac` `~kho_tieu` `~kho_tien` | co_ban | luon | — | — | co · HDC |
| `xem_giam` | Hỏi xem đang giam ai | `nha_lao` `~nha_lao` `~chieu_nguc` | co_ban | luon | — | — | co · HDC |
| `nghi_gieng` | Lấy nước, nghỉ chân | `gieng_nuoc` | co_ban | luon | — | — | co · HDC |
| `tim_cho_ngu` | Quán hết phòng: tìm chỗ ngủ | `quan_tro` | co_ban | luon | — | — | co · HDC |
| `nghe_khach` | Nghe khách phương xa kể chuyện | `quan_tro` | co_ban | luon | — | — | co · HDC |
| `bay_sap` | Bày sạp bán ở phiên chợ | `phuong_thi` `~cho_` | co_ban | luon | — | — | co · HDC |
| `khach_xa` | Xem hàng của thương nhân phương xa | `phuong_thi` `~cho_` | co_ban | luon | — | — | co · HDC |
| `dat_hang` | Đặt hàng trước | `phuong_thi` `~cho_` | co_ban | luon | — | — | co · HDC |
| `bao_ke` | Bảo kê thương nhân | `phuong_thi` `~cho_` | co_ban | luon | — | — | co · HDC |
| `cai_trang` | Mua áo che mặt, cải trang | `phuong_thi` `~cho_` `quan_tro` `hac_thi` | co_ban | luon | — | — | co · HDC |
| `ngam_suoi` | Ngâm suối nóng | `bai_ngoai` `hau_son` `diem_thu_thap` `vung_ngoai` | co_ban | luon | — | — | co · HDC |
| `mua_quang` | Mua quặng tận mỏ | `mo` `bai_ngoai` `hau_son` `diem_thu_thap` `vung_ngoai` `~kho_khoang` | co_ban | luon | — | — | co · HDC |
| `du_hoi` | Đi hội | `hub` | co_ban | luon | — | — | co · HDC |
| `dep_loan` | Giúp dẹp loạn | `hub` | co_ban | luon | — | — | co · HDC |
| `hoi_cua` | Thừa loạn hôi của | `hub` | co_ban | luon | — | — | co · HDC |
| `lanh_nan` | Lánh sang nơi khác | `hub` | co_ban | luon | — | — | co · HDC |
| `phat_chan` | Phát chẩn cho người đói | `hub` | co_ban | luon | — | — | co · HDC |
| `chuoc_nguoi` | Chuộc người bị giam | `nha_lao` `~nha_lao` `~chieu_nguc` `nha_mon` `~vp:C0-01` `nha_truong_thon` `~chap_phap` `~gioi_luat` `dai_sanh` `sanh_chinh` `dien_chinh` | co_ban | luon | — | — | co · HDC |
| `cuop_nguc` | Cướp ngục | `nha_lao` `~nha_lao` `~chieu_nguc` `nha_mon` `~vp:C0-01` `nha_truong_thon` `~chap_phap` `~gioi_luat` `dai_sanh` `sanh_chinh` `dien_chinh` | co_ban | luon | — | — | co · HDC |
| `buon_lau` | Buôn lậu ngoài cổng | `cong` `ben_tau` `cua_vao_an` `bai_ngoai` | co_ban | luon | — | — | co · HDC |
| `xin_giay` | Xin giấy thông hành | `cong` `ben_tau` `son_mon` `cong_gia_toc` `cua_vao_an` | co_ban | luon | — | — | co · HDC |
| `kien_nghi` | Kiến nghị cùng dân | `hub` | co_ban | luon | — | — | co · HDC |
| `phong_thuong` | Thuê phòng thượng | `quan_tro` | co_ban | luon | — | — | co · HDC |
| `vieng_tang` | Vào viếng | `hub` | co_ban | luon | — | — | co · HDC |
| `ung_ho_ghe` | Ủng hộ người tranh ghế | `hub` | co_ban | luon | — | — | co · HDC |
| `chuyen_noi_loan` | Xen vào chuyện nội loạn | `hub` | co_ban | luon | — | — | co · HDC |
| `cuu_te` | Cứu tế thiên tai | `hub` | co_ban | luon | — | — | co · HDC |
| `dep_thu` | Chuyện thú hoạn | `hub` | co_ban | luon | — | — | co · HDC |
| `gom_phu` | Chuyện bắt phu | `hub` | co_ban | luon | — | — | co · HDC |
| `giup_dan_di` | Giúp dân đang bỏ đi | `hub` | co_ban | luon | — | — | co · HDC |

## 3. Phủ theo loại địa điểm (hành động không tính de_sau)
| Loại | Số | Hành động |
|---|---|---|
| `hub` Phố chính / Quảng trường | 15 | nghe_ngong, giao_du, du_hoi, dep_loan, hoi_cua, lanh_nan, phat_chan, kien_nghi, vieng_tang, ung_ho_ghe, chuyen_noi_loan, cuu_te, dep_thu, gom_phu, giup_dan_di |
| `cong` Cổng / Lối vào | 8 | hoi_lo_cong, thuyet_phuc_cong, tan_cong_cong, lan_qua_cong, nop_phi_thong_hanh, qua_cong, buon_lau, xin_giay |
| `phuong_thi` Phường Thị | 18 | nghe_ngong, mua_hang, ban_do_che_tac, ban_nguyen_lieu, nghe_ngong_dd, mua_duoc_lieu, mua_khoang_lieu, man_mua, man_cho, mua_le_duoc, mua_le_khoang, ban_nguyen_lieu_tui, dau_gia_phap_bao, bay_sap, khach_xa, dat_hang, bao_ke, cai_trang |
| `quan_tro` Khách điếm / Tửu lâu | 18 | nghi_ngoi, nghi_phong_sang, lam_them_quan, nghe_ngong, giao_du, an_uong, moi_an, nghe_ke_chuyen, mua_tin, tim_kho_giau, gui_do, tn_hoi_san_vat, nghe_ngong_dd, man_mua, tim_cho_ngu, nghe_khach, cai_trang, phong_thuong |
| `y_quan` Y quán / Dược các | 9 | chua_thuong, ban_do_che_tac, ban_nguyen_lieu, mua_cong_thuc, phuc_vu_dich, ngam_thuoc, mua_thuoc_dot_pha, mua_duoc_lieu, ban_nguyen_lieu_tui |
| `tiem_ren` Tiệm rèn / Xưởng chế tác | 13 | ban_do_che_tac, ban_nguyen_lieu, che_tac, mua_cong_thuc, thue_lo_thuoc, mua_khoang_lieu, mua_khoang_ba, mua_le_khoang, ban_nguyen_lieu_tui, hoc_viec_ren, mua_binh_khi, mua_phap_bao, thue_ren_phap_bao |
| `duoc_cac` Dược Các | 1 | mua_hang |
| `cong_phap_cac` Công Pháp Các | 3 | nghe_giang, mua_cong_phap, xem_bi_tich |
| `tran_bao_cac` Trân Bảo Các | 2 | ban_do_che_tac, xem_thu_cuoi |
| `xuong_che_tac` Xưởng chế tác | 7 | ban_do_che_tac, che_tac, mua_cong_thuc, thue_lo_thuoc, mua_binh_khi, mua_phap_bao, thue_ren_phap_bao |
| `nha_mon` Nha môn / Phủ chính quyền | 8 | nhan_nhiem_vu, viec_vat, xem_cao_thi, to_giac, tham_tu, nop_danh_sach, chuoc_nguoi, cuop_nguc |
| `diem_nhiem_vu` Điểm nhận nhiệm vụ | 5 | nhan_nhiem_vu, viec_vat, xem_cao_thi, to_giac, nop_danh_sach |
| `nha_lao` Nhà lao | 4 | tham_tu, xem_giam, chuoc_nguoi, cuop_nguc |
| `vo_quan` Võ quán / Hội quán | 13 | luyen_vo, dau_tap, xin_chi_diem, thue_phong_luyen, khieu_chien_chu, xem_xep_hang, dang_ky_tran_dai, bai_su, luyen_bao_cat, luyen_dung_tan, luyen_mai_hoa, vo_hoc_pho_thong, tap_don |
| `van_phong_the_luc` Văn phòng / Phân đà thế lực | 4 | xin_gia_nhap, viec_trong_mon, hoi_khat_cai, mua_tin_quy |
| `tran_truyen_tong` Trận truyền tống | 1 | truyen_tong |
| `ben_tau` Bến tàu / Cảng | 9 | dung_thuyen, hoi_lo_cong, thuyet_phuc_cong, tan_cong_cong, lan_qua_cong, nop_phi_thong_hanh, xuong_ben, buon_lau, xin_giay |
| `nha_truong_thon` Nhà trưởng thôn | 7 | nhan_nhiem_vu, viec_vat, tham_tu, xin_bi_kip, nop_danh_sach, chuoc_nguoi, cuop_nguc |
| `bai_ngoai` Bãi ngoài / Rừng quanh | 11 | hai_thuoc_san_thu, theo_dau, cau_ca, tn_tim_khoang, luyen_chay_nui, quan_tuong, tinh_toa_noi_vang, tham_canh, ngam_suoi, mua_quang, buon_lau |
| `mo` Mỏ | 2 | khai_mo, mua_quang |
| `son_mon` Cổng sơn môn | 7 | hoi_lo_cong, thuyet_phuc_cong, tan_cong_cong, lan_qua_cong, nop_phi_thong_hanh, bai_kien, xin_giay |
| `nhiem_vu_duong` Nhiệm vụ đường | 5 | nhan_nhiem_vu, viec_vat, viec_trong_mon, doi_cong_hien, nop_danh_sach |
| `y_duong` Y đường | 4 | chua_thuong, phuc_vu_dich, ngam_thuoc, mua_thuoc_dot_pha |
| `tang_kinh_cac` Tàng Kinh Các | 4 | nghe_giang, doi_cong_phap, mua_cong_phap, xem_bi_tich |
| `dien_chinh` Điện chính | 5 | bai_su, tham_tu, bai_kien, chuoc_nguoi, cuop_nguc |
| `dien_vo_truong` Diễn võ trường | 3 | luyen_vo, dau_tap, tap_don |
| `noi_tu_luyen` Nơi tu luyện (động / đài) | 3 | dieu_tuc, hap_thu_ngan, hap_thu_dai |
| `khu_de_tu` Khu đệ tử (nhà ở, học và tham ngộ công pháp) | 12 | nghi_ngoi, nghe_giang, tu_luyen, tu_luyen_dai, gui_do, tham_ngo_cong_phap, luyen_bao_cat, luyen_dung_tan, luyen_mai_hoa, dieu_tuc, hap_thu_ngan, hap_thu_dai |
| `kho_vat_tu` Kho vật tư | 2 | doi_cong_hien, kho_vat |
| `hau_son` Hậu sơn / khu cấm | 8 | tham_hiem, tn_tim_khoang, tn_leo_nui, luyen_chay_nui, quan_tuong, tinh_toa_noi_vang, ngam_suoi, mua_quang |
| `cong_gia_toc` Cổng gia tộc | 7 | hoi_lo_cong, thuyet_phuc_cong, tan_cong_cong, lan_qua_cong, nop_phi_thong_hanh, bai_kien, xin_giay |
| `dai_sanh` Đại sảnh | 5 | viec_trong_mon, tham_tu, bai_kien, chuoc_nguoi, cuop_nguc |
| `vo_duong` Võ đường gia tộc | 11 | luyen_vo, dau_tap, xin_chi_diem, thue_phong_luyen, bai_su, luyen_bao_cat, luyen_dung_tan, luyen_mai_hoa, vo_hoc_pho_thong, tap_don, dieu_tuc |
| `duoc_vien` Dược viên | 2 | che_tac, thue_lo_thuoc |
| `cua_vao_an` Cửa vào ẩn | 8 | hoi_lo_cong, thuyet_phuc_cong, tan_cong_cong, lan_qua_cong, nop_phi_thong_hanh, bai_kien, buon_lau, xin_giay |
| `sanh_chinh` Sảnh / lều chính | 4 | viec_trong_mon, tham_tu, chuoc_nguoi, cuop_nguc |
| `bai_tap` Bãi tập | 3 | luyen_vo, dau_tap, tap_don |
| `hac_thi` Quầy hắc thị | 3 | mua_hang, ban_do_che_tac, cai_trang |
| `vung_ngoai` Vùng ngoài | 11 | hai_thuoc_san_thu, theo_dau, tn_tim_khoang, luyen_chay_nui, quan_tuong, tinh_toa_noi_vang, san_thu_nho, san_thu_vua, tham_canh, ngam_suoi, mua_quang |
| `vung_sau` Vùng sâu | 11 | tham_hiem, tn_leo_nui, bi_canh_xem, bi_canh_suat, bi_canh_khieu, bi_canh_vao, bi_canh_tham, bi_canh_ra, bi_canh_doan, bi_canh_chia, san_thu_chua |
| `di_tich` Di tích / hang động | 10 | tham_hiem, tn_leo_nui, bi_canh_xem, bi_canh_suat, bi_canh_khieu, bi_canh_vao, bi_canh_tham, bi_canh_ra, bi_canh_doan, bi_canh_chia |
| `o_thu` Ổ yêu thú | 4 | tham_hiem, tn_leo_nui, san_thu_vua, san_thu_lon |
| `diem_thu_thap` Điểm thu thập | 10 | hai_thuoc_san_thu, theo_dau, tn_tim_khoang, luyen_chay_nui, quan_tuong, tinh_toa_noi_vang, san_thu_nho, tham_canh, ngam_suoi, mua_quang |
| `gieng_nuoc` Giếng / ốc đảo nước | 1 | nghi_gieng |
| `bai_dat` Bãi đất luyện võ *(mới)* | 3 | luyen_vo, dau_tap, tap_don |
| `dau_truong` Đấu trường / lôi đài *(mới)* | 6 | luyen_vo, dau_tap, khieu_chien_chu, xem_xep_hang, dang_ky_tran_dai, tap_don |
| `cho_den_an` Chợ đen nhỏ (ẩn) *(mới)* | 5 | mua_hang, vao_cho_den, nghe_ngong_dd, mua_duoc_lieu, mua_khoang_lieu |
| `mieu` Miếu / đền *(mới)* | 6 | mua_tin, cung_boi, quyen_gop, quan_tuong, tinh_toa_noi_vang, tham_canh |
| `nha_dan` Nhà dân có chủ *(mới)* | 2 | tim_kho_giau, tham_nha |
| `nghia_dia` Nghĩa địa / mộ địa *(mới)* | 2 | tim_kho_giau, tham_canh |
| `ruong_vuon` Ruộng / vườn thuốc *(mới)* | 2 | hai_thuoc_san_thu, luyen_chay_nui |
| `ben_nuoc` Bến nước / bờ sông *(mới)* | 1 | cau_ca |
| `bai_dat` Bãi đất luyện võ *(mới)* | 3 | luyen_vo, dau_tap, tap_don |
| `dau_truong` Đấu trường / lôi đài *(mới)* | 6 | luyen_vo, dau_tap, khieu_chien_chu, xem_xep_hang, dang_ky_tran_dai, tap_don |
| `cho_den_an` Chợ đen nhỏ (ẩn) *(mới)* | 5 | mua_hang, vao_cho_den, nghe_ngong_dd, mua_duoc_lieu, mua_khoang_lieu |
| `mieu` Miếu / đền *(mới)* | 6 | mua_tin, cung_boi, quyen_gop, quan_tuong, tinh_toa_noi_vang, tham_canh |
| `nha_dan` Nhà dân có chủ *(mới)* | 2 | tim_kho_giau, tham_nha |
| `nghia_dia` Nghĩa địa / mộ địa *(mới)* | 2 | tim_kho_giau, tham_canh |
| `ruong_vuon` Ruộng / vườn thuốc *(mới)* | 2 | hai_thuoc_san_thu, luyen_chay_nui |
| `ben_nuoc` Bến nước / bờ sông *(mới)* | 1 | cau_ca |

Loại chưa có hành động nào (đa số chỉ là điểm đi qua hoặc hành động nằm ở thế lực cụ thể): không.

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
| `ho_ve_thon` | Bảo vệ thôn khỏi thú / cướp | Chờ sự kiện (bước 8) |

## 5. Cần kiểm (tt = kiem)
| id | Tên | Kiểm gì |
|---|---|---|
| `to_giac` | Tố giác / giao kẻ có tội | Nối treo thưởng 37 §1 (đã có giao người ở điểm nhận nhiệm vụ) |
| `dung_thuyen` | Đi thuyền / thuê thuyền | Cần cạnh đường thủy ở ban_do.json (bước 1) |
| `tim_kho_giau` | Tìm vật giấu theo manh mối | Nên là cơ duyên (co_duyen.js), chỉ gắn địa điểm |

## 6. Việc kế
- Duyệt bảng điều kiện (2, 3). Các hành động `co` trong demo vẫn chạy bằng `DD_ACT` viết cứng (demo.js, he/*.js); nối dữ liệu này vào demo là bước 3 luồng mới, sau khi chốt cơ chế tháng.
- Cập nhật chi / kq / hq / lap khi cơ chế thời gian theo tháng xong.
