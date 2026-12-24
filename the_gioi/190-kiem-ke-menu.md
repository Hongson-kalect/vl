# Kiểm kê thông tin và hành động trong giao diện (demo/)

Đọc mã ngày 2026-12-24. Đường dẫn tính từ D:/Code/Game.

## 1. NGƯỜI CHƠI — thông tin

### Thanh trên, góc màn hình (luôn trên cảnh)

| # | Tên hiện ra | Ví dụ | Ngăn / chỗ | file:dòng | Biến / hàm | Điều kiện hiện |
|---|---|---|---|---|---|---|
| 1 | Nơi đang đứng | Dực Kinh Hoàng Thành · phố chính | Thanh trên | demo/ui/khung.js:27 | U.tenNoi(), S.node, S.dd | luôn |
| 2 | Lịch (tháng) | chuỗi lịch của TH | Thanh trên | demo/ui/khung.js:38 | TH.tenLich() | luôn |
| 3 | Tinh lực (còn/tối đa) | ✦ 80/105 | Thanh trên; Hồ sơ; Mô phỏng | demo/ui/khung.js:38 | S.tam, mx('tam_luc') | luôn |
| 4 | Khí huyết | ♥ 300/450 | Thanh trên; đầu Hồ sơ | demo/ui/khung.js:39 | S.hp, mx('khi_huyet') | luôn |
| 5 | Bạc | ◆ 300 | Thanh trên; Hồ sơ; Túi; nhiều bảng | demo/ui/khung.js:39 | S.bac | luôn |
| 6 | Thương tích (chip) | Trọng thương · 3 th | Thanh trên | demo/ui/khung.js:30 | S.thuong, TT.con | đang bị thương |
| 7 | Tắc nghẽn kinh mạch | (2 tháng) | Thanh trên; Hồ sơ→Chỉ số | demo/ui/khung.js:31, demo/he/thong_mach.js:82 | S.tac_nghen | đang tắc |
| 8 | Ẩn thân (chip) | Ẩn thân | Thanh trên | demo/ui/khung.js:32 | S.tag | đang mặc đồ ẩn thân |
| 9 | Thế lực đang thuộc (chip) | Triều Đình | Thanh trên | demo/ui/khung.js:33 | S.thanh_vien, FACT | là thành viên |
| 10 | Đang có sự kiện / Có thể đột phá / Vượt ngưỡng / Cải mệnh chờ chọn | ⚡ Có thể đột phá | Thanh trên (chip bấm được) | demo/ui/khung.js:35, demo/ui/khung.js:37 | DP.chan, TUH.choNguong, CM.soCho | khi đủ điều kiện |
| 11 | Nhật ký góc (5 dòng) | [12] Biếu X 20 bạc | Góc màn hình | demo/ui/khung.js:51 | S.log | luôn |
| 12 | Thông báo nổi (toast) | dòng log mới | Lớp nổi | demo/ui/khung.js:55 | log() | khi có log |
| 13 | Mục tiêu Thiên Cơ (chương, việc, tiến độ, nơi tới, việc phụ, «sắp có chuyện») | ◆ Chương 1 · … ; 📍 12 km | Bảng nổi riêng (không thuộc ngăn) | demo/dd/dan_dat.js:300 | DT.buoc, DT.dich, S.mt, MNG.sap | bản ?dd=1; ẩn khi đang mở ngăn / hộp thoại |

### Hồ sơ – phần đầu

| # | Tên hiện ra | Ví dụ | Ngăn / chỗ | file:dòng | Biến / hàm | Điều kiện hiện |
|---|---|---|---|---|---|---|
| 14 | Chân dung | ảnh ghép | Hồ sơ | demo/ui/ngan_keo.js:48 | cdFull(S.hero) | có S.hero |
| 15 | Vai / xuất thân (dùng làm tên) | «Nhân vật» | Hồ sơ | demo/ui/ngan_keo.js:49 | S.vai | luôn |
| 16 | Cảnh giới (nhãn), tháng, bạc, khí vận | Luyện Thể 3 · tháng 4 · bạc 300 · khí vận 55 | Hồ sơ | demo/ui/ngan_keo.js:49 | S.nac, CG.nhan, S.ngay, S.bac, S.khi_van | luôn |
| 17 | Thanh khí huyết / nội lực / tinh lực | 300/450 | Hồ sơ | demo/ui/ngan_keo.js:14, demo/ui/ngan_keo.js:49 | S.hp, S.nc, S.tam, mx() | nội lực chỉ khi MK.co('noi_luc') |
| 18 | Công / Thủ | Công 120 · Thủ 80 | Hồ sơ | demo/ui/ngan_keo.js:49 | atk(), def() | luôn |
| 19 | Mị lực (số + mức) | 42 (khá) | Hồ sơ | demo/he/mi_dao.js:84 | MD.mi, MD.nhanMi | luôn |
| 20 | Đạo tâm (số + mức, hệ số tu / đột phá) | 60/70 (vững; ×1.02) | Hồ sơ | demo/he/mi_dao.js:84 | MD.dt, MD.f, MD.dpHs | luôn |
| 21 | Thân phận | thân phận: Tội tịch | Hồ sơ | demo/he/than_phan.js:145 | TP.ds(), TP.ten | luôn |
| 22 | «Thiên hạ nói bạn là…» (tính cách người đời gán) | hào phóng (3 người) | Hồ sơ | demo/he/tim_den.js:74 | TIM.danh(), p.bnc | có người tin |
| 23 | Danh vọng | 12 (có chút tiếng, ở Đại Dực) | Hồ sơ | demo/he/danh_vong.js:53 | S.dv, DV.tinh | luôn |
| 24 | Sát khí + số người đang lần theo / dò la | sát khí 2.0 (tan sau 4 tháng) | Hồ sơ | demo/he/ta_dao.js:154, demo/he/ta_dao.js:156 | S.sk, p.truy, p.dtr | S.sk>0 |
| 25 | Tiếng xấu theo loại | ăn chặn 3 | Hồ sơ | demo/he/tin_npc.js:68 | S.tx | có tiếng xấu |
| 26 | Thai kỳ | tháng 3/9 | Hồ sơ (và hộp thoại đạo lữ) | demo/he/tre_nho.js:100 | S.gd.thai | đang có thai |
| 27 | Thương tích / buff / debuff | Bị thương −10% · còn 2 tháng; Công +10% (5n) | Hồ sơ | demo/ui/ngan_keo.js:54, demo/he/thuong.js:16 | S.thuong, S.buff, STATN | luôn (rỗng thì ghi «không có») |
| 28 | Thể hiện (thu liễm…uy áp) + cảnh giới người ngoài thấy | «người ngoài thấy Luyện Thể 2» | Hồ sơ | demo/ui/ngan_keo.js:55 | CY.eff, CY.loNac | mo_dan: bị chú ý / đã có S.the_hien |

### Hồ sơ → tab Chỉ số

| # | Tên hiện ra | Ví dụ | Ngăn / chỗ | file:dòng | Biến / hàm | Điều kiện hiện |
|---|---|---|---|---|---|---|
| 29 | Chỉ số gốc: Sức mạnh, Thân pháp, Thể chất, Bền bỉ, Cảm giác, Tinh thần (điểm/ngưỡng đầy/trần, ◆ chính ◇ phụ) | 12,5 / 20 (trần 30) | Hồ sơ→Chỉ số | demo/he/chi_so.js:12, demo/he/chi_so.js:139 | S.cs, CS.F, CS.tran | CS.dam() |
| 30 | Binh khí chủ tu | Kiếm (quyền/gậy/kiếm/đao/thương/chuỳ/đoản) | Hồ sơ→Chỉ số | demo/he/chi_so.js:144 | CS.chinhBK, S.cs_bk | CS.dam() |
| 31 | Tấn công | 120 (+10% từ kĩ năng) | Hồ sơ→Chỉ số | demo/he/nv.js:63 | NV.chiSo().tan_cong | luôn |
| 32 | Phòng ngự | 80 | Hồ sơ→Chỉ số | demo/he/nv.js:63 | .phong_ngu | luôn |
| 33 | Tốc độ | 30 | Hồ sơ→Chỉ số | demo/he/nv.js:63 | .toc_do | luôn |
| 34 | Hội tâm | 12 | Hồ sơ→Chỉ số | demo/he/nv.js:63 | .hoi_tam | luôn |
| 35 | Chính xác | 40 | Hồ sơ→Chỉ số | demo/he/nv.js:63 | .chinh_xac | luôn |
| 36 | Né tránh | 25 | Hồ sơ→Chỉ số | demo/he/nv.js:63 | .ne_tranh | luôn |
| 37 | Xuyên giáp | 5% | Hồ sơ→Chỉ số | demo/he/nv.js:63 | .xuyen_giap | >0 |
| 38 | Hút máu | 3% | Hồ sơ→Chỉ số | demo/he/nv.js:63 | .hut_mau | >0 |
| 39 | Chỉ số trận thêm: trần Thế, kháng trạng thái, sát thương chuẩn, Thế đầu trận, kình | +12 | Hồ sơ→Chỉ số | demo/he/nv.js:64 | TRAN.cua / TRAN.ten | có giá trị |
| 40 | Thức hải (dùng/tối đa) | 8/12 | Hồ sơ→Chỉ số; Kĩ năng | demo/he/nv.js:65, demo/ui/he_ui.js:25 | KN.thucHai() | luôn |
| 41 | Nội lực tối đa | 220 | Hồ sơ→Chỉ số | demo/he/nv.js:66 | NV.max('noi_cong') | luôn |
| 42 | Khí vận | 55 | Hồ sơ→Chỉ số (lặp với đầu Hồ sơ) | demo/he/nv.js:67 | S.khi_van | luôn |
| 43 | Phạt công thủ / hội tâm do thể lực, tâm lực thấp | ×0.85 | Hồ sơ→Chỉ số | demo/he/nv.js:68 | o.he_so_the_luc | <1 |
| 44 | Linh Giác (kèm né, hội tâm, % phát hiện phục kích) + Chu Thiên | 14 | Hồ sơ→Chỉ số | demo/he/thong_mach.js:81 | TM.lg(), S.tac_nghen | TM.co() |

### Hồ sơ → tab Cảnh giới

| # | Tên hiện ra | Ví dụ | Ngăn / chỗ | file:dòng | Biến / hàm | Điều kiện hiện |
|---|---|---|---|---|---|---|
| 45 | Cảnh làng (mối nguy đang treo) | một câu | Hồ sơ→Cảnh giới | demo/he/moi_nguy.js:206 | MNG.cungLang | có mối |
| 46 | Đại / tiểu cảnh giới, nấc | Phàm Thể · Tầng 3 (nấc 3) | Hồ sơ→Cảnh giới | demo/he/mo_khoa.js:52 | MK.dai, CG.ten | mo_dan 'canh_gioi' |
| 47 | Ô kĩ năng (võ kĩ, ngoại công, công pháp, tâm pháp), slot, ô ngoại vật, nội lực đã mở | 1/1 | Hồ sơ→Cảnh giới | demo/he/mo_khoa.js:53 | MK.cur(), CHIEN.soSlot | như trên |
| 48 | Đã mở / đại cảnh giới kế mở gì | danh sách | Hồ sơ→Cảnh giới | demo/he/mo_khoa.js:57 | BANG[].mo_ta | như trên |
| 49 | Tu vi (thanh, hiện có/cần, bình cảnh, Đại Viên Mãn) | 120/300 | Hồ sơ→Cảnh giới | demo/he/dot_pha.js:350 | DP.dam().td, DP.can | DP.dk() |
| 50 | Điều kiện đột phá + phần cộng tỉ lệ | ✓ Thể chất 20 ; đã hỏng 1 lần +5% | Hồ sơ→Cảnh giới | demo/he/dot_pha.js:355 | DP.dsCong, DP.thangNan | DP.dk() |
| 51 | Lịch sử cải mệnh theo từng ranh (tên, bậc, mô tả) | 4 ranh | Hồ sơ→Cảnh giới | demo/he/cai_menh.js:114 | S.cm, CM.ten | CM.bat |
| 52 | Bảng trần chỉ số trận | x / trần | Hồ sơ→Cảnh giới | demo/he/tran.js:58 | TRAN.cua | cùng cải mệnh |

### Hồ sơ → các tab khác

| # | Tên hiện ra | Ví dụ | Ngăn / chỗ | file:dòng | Biến / hàm | Điều kiện hiện |
|---|---|---|---|---|---|---|
| 53 | Tư chất nguyên tố (từng hệ) | Hoả 35 · thường | Hồ sơ→Tư chất | demo/he/nv.js:73 | S.tc, NT (du_lieu nguyên tố) | mo_dan: xem bí tịch thiếu tư chất |
| 54 | Tư chất binh khí: quyền, gậy, kiếm, đao, thương, chuỳ, đoản | Kiếm 20 | Hồ sơ→Tư chất | demo/he/nv.js:73 | S.tc, BK | như trên |
| 55 | Tư chất nghề: luyện đan, rèn đúc | 10 | Hồ sơ→Tư chất | demo/he/nv.js:73 | S.tc, NGHE | như trên |
| 56 | Trần tư chất ở cảnh giới | 50 | Hồ sơ→Tư chất | demo/he/nv.js:73 | NV.tran() | như trên |
| 57 | Dấu ấn (loại, tháng, mô tả) | ân nghĩa / tội / quyết định lớn | Hồ sơ→Dấu ấn | demo/ui/ngan_keo.js:20 | S.dau_an, DATA.cuc_tinh | luôn |
| 58 | Tag ẩn (mã thô) | an_than | Hồ sơ→Dấu ấn | demo/ui/ngan_keo.js:20 | S.tag | luôn |
| 59 | Danh tiếng theo thế lực (anh hùng/tội đồ) | Triều Đình: anh hùng (2) | Hồ sơ→Danh tiếng | demo/ui/ngan_keo.js:21 | repScore() | mo_dan: có điểm |
| 60 | Quan hệ thế lực: hảo cảm, thù hận, cống hiến | hảo cảm 5, thù 0 | Hồ sơ→Quan hệ | demo/ui/ngan_keo.js:25 | S.qh, S.ch | luôn |
| 61 | Người đã biết bạn: tên, chức vụ, NƠI Ở HIỆN TẠI, thái độ, cảnh giới/công pháp đã biết | Lão Trương · lý trưởng @Thanh Hà · thân thiện | Hồ sơ→Quan hệ | demo/ui/ngan_keo.js:26 | NPCS, thaiDo, STY.dongNguoi | p.hc \|\| p.th \|\| nhận ra bạn |
| 62 | Gia phả (cha mẹ, anh em, vợ/chồng, con; đã mất) | Vợ Tiểu Lan | Hồ sơ→Gia phả | demo/he/gia_dinh.js:102, demo/he/tre_nho.js:112 | S.gd.nc, S.nm.dl | luôn |
| 63 | Nhà: nơi, nền, mức, người cùng nhà, kho lương, kho bạc | Nhà ở Thanh Hà, mức 1 | Hồ sơ→Nhà | demo/he/nha_cua.js:103 | S.gd.nha[S.nhaO] | có nhà |
| 64 | Nhà: công trình, vốn, thuế kinh doanh, khách trọ | Phòng trọ 2/3 | Hồ sơ→Nhà | demo/he/nha_h2.js:437 | h.ct | có nhà |
| 65 | Nhà: người làm, hộ viện, gia sư, tuỳ tùng, người hầu (tên, lương) | Người làm: A (30/tháng) | Hồ sơ→Nhà | demo/he/nha_h2.js:123 | h.lam, h.vien, h.su, h.tt | đã thuê |
| 66 | Nhà: vườn (ô, tay nghề, giống, kho dược, đất, mối hàng) | Vườn 4 ô | Hồ sơ→Nhà | demo/he/vuon.js:301 | h.o, h.hat, h.duoc | có vườn |
| 67 | Nhà: trại lúa / chăn nuôi / rượu | còn 2 tháng | Hồ sơ→Nhà | demo/he/luong_thuc.js:147 | h.nong, h.ltChon | có trại |
| 68 | Nhà: quỹ chung, góp, đề xuất của người nhà, gia chủ | Quỹ 200 bạc | Hồ sơ→Nhà | demo/he/quyen_nha.js:161 | h.kho, h.gop, h.de | ở nhà có chủ |
| 69 | Nhà: hồ sơ căn nhà | mức, phòng | Hồ sơ→Nhà | demo/he/nha_so.js:29 | NHA.hoSo | có nhà / có căn bỏ trống |
| 70 | Khách ở nhờ; khoản đang cho vay | Cho vay: A 50 bạc | Hồ sơ→Nhà | demo/he/nguoi_quen.js:143, demo/he/nguoi_quen.js:144 | khachNC(), vay() | có |
| 71 | Đang thuê trọ / đang làm gia đinh nhà người | trông vườn nhà B (20/tháng) | Hồ sơ→Nhà | demo/he/nha_h2.js:411, demo/he/nha_h2.js:423 | S.troThue, S.lamThue | đang thuê / làm |

### Túi

| # | Tên hiện ra | Ví dụ | Ngăn / chỗ | file:dòng | Biến / hàm | Điều kiện hiện |
|---|---|---|---|---|---|---|
| 72 | Số ô túi (đang dùng/sức chứa) | 5/20 | Túi | demo/he/hanh_trang.js:154 | HTR.soO, sucChua | luôn |
| 73 | Đang trang bị: vũ khí (màu), thú cưỡi (tốc), nhẫn trữ vật (+ô) | Thiết kiếm · lam | Túi | demo/he/hanh_trang.js:151 | tb() | luôn |
| 74 | Pháp bảo đang đeo (ô 1..n, dòng tác dụng, ô khoá theo đại cảnh giới) | Ô 1: … | Túi | demo/he/phap_bao.js:105 | tb().pb | PB.bat |
| 75 | Hộ thân (số lần còn) | ●●○ | Túi | demo/he/phap_bao.js:108 | tb().ht | có món |
| 76 | Danh sách vật (tên, màu/giai, số lượng) | Thuốc cầm máu x3 | Túi | demo/he/hanh_trang.js:158 | S.tui, HTR.bk | luôn |

### Kĩ năng (nút ☯ / K)

| # | Tên hiện ra | Ví dụ | Ngăn / chỗ | file:dòng | Biến / hàm | Điều kiện hiện |
|---|---|---|---|---|---|---|
| 77 | Ô vận đang dùng, kình trong trận, tâm pháp chính/phụ, tu vi ×, cảnh báo nghịch kình / cộng hưởng | Kình: Cương | Kĩ năng | demo/ui/he_ui.js:20, demo/ui/he_ui.js:23 | MK, KN.kinhChinh, DP.ghep | mo_dan 'kn' |
| 78 | Đang lĩnh hội (tiến độ, ước giờ) | 30/100 | Kĩ năng | demo/ui/he_ui.js:28 | S.kn_hoc, HT.tocHoc | có |
| 79 | Từng công pháp: tên, màu, phẩm, loại, kình, hành, binh khí, tầng, %, uy lực, thức hải, điều kiện lên tầng, bị động, chủ động, bình cảnh công pháp | Tầng 2/9 · 40% | Kĩ năng | demo/ui/he_ui.js:31, demo/he/binh_canh_cp.js:179 | S.kn, KN.get, BCP | đã học |
| 80 | Chuẩn bị trận: võ kĩ đánh thường, thứ tự slot chiêu (Thế, nội lực, hồi chiêu), ám khí, hướng binh khí, ngưỡng Thế, ngoại vật, pháp bảo | Slot 1/2 | Ngăn «Chuẩn bị trận» (từ Kĩ năng) | demo/ui/tran_ui.js:61 | S.kn_uu, cb(), S.bk_huong | từ nút trong Kĩ năng |

### Sổ thiên cơ

| # | Tên hiện ra | Ví dụ | Ngăn / chỗ | file:dòng | Biến / hàm | Điều kiện hiện |
|---|---|---|---|---|---|---|
| 81 | Lời hẹn (ai, ở đâu, tháng nào) | Hẹn A ở Thanh Hà · tháng sau | Sổ→Việc đã làm (đầu trang) | demo/he/hen_nc.js:75 | HNC ds() | có hẹn |
| 82 | Việc đã nhận lời (kiếm đồ / đi săn / đánh hộ: hạn, tiền) | còn 2 tháng | Sổ→Việc đã làm (đầu trang) | demo/he/nho_toi.js:128 | S.nhotoi | có |
| 83 | Sự kiện đang diễn ra + việc đã làm | [tháng 3] ra tay hành hung X | Sổ→Việc đã làm | demo/ui/ngan_keo.js:44 | S.dang, S.viec | luôn |
| 84 | Nhật ký (lọc: tất cả/sự kiện/giao dịch/chiến đấu) | [t3] … | Sổ→Nhật ký | demo/ui/ngan_keo.js:28 | S.log | luôn |
| 85 | Tin tức (tháng, nguồn, MỚI/SAI/cũ; lọc: tất cả/người quen/thế lực/ở đây) | [t3 · NPC kể] … | Sổ→Tin tức | demo/ui/ngan_keo.js:33 | tinHien(), STY.locTin | mo_dan 'tin' |
| 86 | Sổ biết: nơi (kín/nghe nói) | Nghe nói … @nút | Sổ→tab sổ tay | demo/he/so_tay.js:211, demo/he/so_tay.js:255 | S.dd_lo, S.biet.noi | window.STY |
| 87 | Sổ biết: việc làm được (hành động ẩn), thế lực, bãi săn | danh sách | Sổ→tab sổ tay | demo/he/so_tay.js:255 | hanhDong(), STY.theLuc, baiSan | có dữ liệu |
| 88 | Sổ biết: người (cảnh giới, công pháp, tính nghe nói, độ chắc, nguồn, gạch khi sai) | Cảnh giới: chưa rõ | Sổ→tab sổ tay | demo/he/so_tay.js:246 | S.biet, S.quen | quen ≥ 8 hoặc đã nghe kể |

### Sổ→Đạo tu (cũng hiện trong Hồ sơ khi Sổ chưa mở) — nhóm «thông tin»

| # | Tên hiện ra | Ví dụ | Ngăn / chỗ | file:dòng | Biến / hàm | Điều kiện hiện |
|---|---|---|---|---|---|---|
| 89 | Cảnh giới + thanh từng mục tu (% , bình cảnh, chuẩn) | 45 % → bình cảnh 70 % | Đạo tu | demo/he/tu_hanh.js:383 | S tiến độ tu (tien()), TUH.binhCanh | luôn |
| 90 | Phá quan: môn cần học trước; ngộ tính; vật quá dải | Ngộ tính 25 | Đạo tu | demo/he/tu_hanh.js:404, demo/he/tu_hanh.js:414 | quan(), TUH.ngo | tới ngưỡng |
| 91 | Ăn ở: tâm trạng, đói, tích cốc, thiếu phí tu; nguồn lương vùng | Tâm trạng: bực bội | Đạo tu | demo/he/sinh_ke.js:126, demo/he/luong_thuc.js:129 | S.tm, S.nhin, S.coc | luôn |
| 92 | Đội săn đi cùng tháng này (đồng hành) | A, B | Đạo tu | demo/he/to_doi.js:90 | DS.doiNc() | luôn có mục |
| 93 | Hộ vệ đang thuê (đồng hành) | A (đi cùng) 45 bạc/tháng | Đạo tu | demo/he/ho_ve.js:72 | S.hv | luôn có mục |
| 94 | Nghề phụ: y, luyện đan, rèn (bậc, thầy đang theo, lượt còn) | y thuật: bậc 1 | Đạo tu | demo/he/nghe_phu.js:89 | N.bac(S,k), S.hn | NGHE.CF.bat |
| 95 | Tiền gửi, nợ tiền trang, hạn | đang nợ 120, hạn 3 | Đạo tu | demo/he/tien_trang.js:34 | S.tk.gui, S.vayT | luôn |
| 96 | Góp vốn đang chạy | còn 2 tháng | Đạo tu | demo/he/gop_von.js:55 | S.von | có |
| 97 | Thế lực ghi nợ bạn (nợ nhẹ/nặng/máu), treo thưởng, điểm tài nguyên quanh đây | Huyền Ảnh Vệ (nặng) | Đạo tu | demo/he/the_luc_them.js:149 | soNc(), treo() | có |
| 98 | Đan trong người / kháng đan, đan trợ đột phá | liều 0.5/2.0 | Đạo tu | demo/he/dan.js:133 | DAN.lieu, DAN.chiu | CS.dam() |
| 99 | Kẻ đang lần theo dấu | A: Thanh Hà | Đạo tu | demo/he/dan2.js:82 | S.truy | đã rắc hương |
| 100 | Chạn thịt, thú và yêu thú quanh đây (mùa, mật độ) | 3 thịt lợn · còn 2 tháng | Đạo tu | demo/he/di_san.js:269 | kho(S), D.conO | luôn |
| 101 | Sổ khí thế / tin dấu thủ lĩnh | dòng chữ | Đạo tu | demo/he/khi_the.js:119 | KHT.so_, KHT.tin | có |
| 102 | Kho tu vi / công pháp chờ hấp thụ (từ mô phỏng) | còn 120 tu vi | Đạo tu (xem điều đáng chú ý: có thể không hiện) | demo/he/hap_thu.js:147 | HT.dam(), S.kn_hoc | HT.coViec() |

### Mô phỏng (⏳ / T) và Menu

| # | Tên hiện ra | Ví dụ | Ngăn / chỗ | file:dòng | Biến / hàm | Điều kiện hiện |
|---|---|---|---|---|---|---|
| 103 | Mô phỏng: giới thiệu, các hướng (mô tả, tag, khoá + lý do), phí, lỗi | −40 bạc, −30 tâm lực | Mô phỏng | demo/he/sinh_hoat.js:176 | HUONG, MP.phi, MP.kiem | mo_dan 'mp' |
| 104 | Báo cáo mô phỏng: diễn biến, cảnh giới trước/sau, khí huyết, phí, lý do dừng, kĩ năng, tin, khí vận, đột phá, phần thưởng | nấc 3 → 4 | Mô phỏng | demo/he/mo_phong.js:396 | S.mp_bao | đã chạy |
| 105 | Ô lưu (tự lưu, 1, 2 + tháng), cách chơi, số người chờ tìm tới, âm lượng (chưa có), «đã chơi rồi», hạt ván | Ô 1 · tháng 5 | Menu | demo/ui/ngan_keo.js:65, demo/he/mo_dan.js:115 | LUU.info, HEN.n, S.hat | luôn |

## 2. NPC — thông tin

### Trong hộp thoại (chạm NPC)

| # | Tên hiện ra | Ví dụ | Ngăn / chỗ | file:dòng | Biến / hàm | Điều kiện hiện | Biết khi nào |
|---|---|---|---|---|---|---|---|
| 1 | Chân dung ghép cả người | ảnh | Hộp thoại, trái | demo/ui/hoi_thoai.js:64 | cdFull(p) | có cdFull | luôn; ẩn với «kẻ bịt mặt» (S.ay.an) |
| 2 | Tên | Lão Trương | Hộp thoại | demo/ui/hoi_thoai.js:45 | p.ten | luôn | luôn (kẻ bịt mặt: «Kẻ bịt mặt · không rõ lai lịch») |
| 3 | Chức vụ / vai | lý trưởng | Hộp thoại | demo/ui/hoi_thoai.js:45 | p.cv | luôn | luôn |
| 4 | Thế lực | Triều Đình | Hộp thoại | demo/ui/hoi_thoai.js:45 | FACT(p.k) | p.k | luôn |
| 5 | Số hảo cảm hiệu dụng ♥ | ♥ 12 | Đầu hộp thoại + tag thái độ (hiện 2 lần) | demo/ui/hoi_thoai.js:36 | hcEff(p) | không phải người buôn (p.vo) | luôn |
| 6 | Thái độ | tin cẩn / thân thiện / trung lập / lạnh nhạt / thù địch | Tag | demo/ui/hoi_thoai.js:32, demo/demo.js:169 | thaiDo(p): ≥30 / ≥10 / >-10 / >-30 | !p.vo | luôn |
| 7 | «không dính nhân quả» | người buôn | Tag | demo/ui/hoi_thoai.js:31 | p.vo | p.vo | luôn |
| 8 | Tính nết đã biết (nét chính) | chính trực | Tag | demo/he/tinh_cach.js:102 | TCG.thay(p).biet, p.tinh | !p.vo | độ quen ≥ 8: 1 nét chủ đạo; ≥ 18: đủ nét chính (chưa đủ có dấu «…») |
| 9 | Tính nết đoán / «chưa rõ tính nết» | đoán: tham, đa nghi? | Tag | demo/he/tinh_cach.js:110 | TCG.doan(p) | chưa biết nét nào | luôn khi quen < 8 (có thể sai) |
| 10 | Nét phụ | 3 nét | Tag | demo/he/tinh_cach.js:107 | p.tag_w | !p.vo | quen ≥ 35 |
| 11 | Tính nghe đồn (độ chắc %) | nghe nói: tham? | Tag | demo/he/biet.js:146 | TCG.thay(p).nghe | đã nghe kể | sau dò hỏi / nghe ngóng / tiếng đồn |
| 12 | Cải mệnh của NPC (tên, bậc) | … | Tag | demo/he/phap_bao_npc.js:118 | CMN.ds(p) | p.nac > 4 | quen ≥ 18 hoặc đã giao đấu (p.gdNc); chưa thì «chưa rõ» (?) |
| 13 | Pháp bảo đang đeo (tên, màu) | … · lam | Tag | demo/he/phap_bao_npc.js:118 | PBN.ds(p) | p.nac > 4 | như trên |
| 14 | Pháp bảo hộ thân + số lần | … (2) | Tag | demo/he/phap_bao_npc.js:118 | PBN.ht(p) | p.nac > 4 | như trên |
| 15 | Thân phận | thợ săn, Tội tịch | Tag | demo/he/than_phan.js:139 | TP.dsThay(p) | !p.vo | thân phận công khai luôn thấy; sát thủ / tai mắt / ma đạo / độc sư cần quen ≥ 18 |
| 16 | Hợp / khắc thân phận với bạn | hợp thân phận | Tag | demo/he/than_phan.js:143 | TP.rel | vượt ngưỡng | theo thân phận thấy được |
| 17 | Tầng quan hệ (trần hảo cảm, 3 kỷ niệm gần trong tooltip) | xa lạ / quen mặt / bạn / hảo hữu / tri kỷ | Tag + tooltip | demo/he/tang_qh.js:60 | TQ.tq(p), p.qhL | !p.vo | luôn |
| 18 | Mang ơn bạn / oán bạn | tag | Tag | demo/he/tang_qh.js:63 | p.an, p.oan ≥ 5 | có | luôn |
| 19 | Bị thương | bị thương 30n | Tag (và câu chào) | demo/ui/hoi_thoai.js:32 | p.bt | p.bt>0 | luôn |
| 20 | Nhận ra bạn / chưa nhận ra | tag | Tag | demo/ui/hoi_thoai.js:32 | nhanRaNpc(p) | !p.vo | luôn |
| 21 | Cảnh giới (đã biết) | «chưa rõ» / Luyện Khí 2 (chắc/nghe) | Dòng dưới tag | demo/he/so_tay.js:201 | STY.ve(p).cg | !p.vo | «chưa rõ» tới khi quen ≥ 8 lúc tiếp xúc, được kể, hoặc giao đấu |
| 22 | Công pháp (đã biết) | «chưa rõ» / tên + tầng | Dòng dưới tag | demo/he/so_tay.js:201 | STY.ve(p).cp | !p.vo | quen ≥ 18, được người hiểu sâu kể, hoặc thấy tận mắt |
| 23 | Sát khí | sát khí 2.5 / «nghe đồn tay vấy máu» | Dòng trên nút | demo/he/ta_dao.js:177 | p.sk, p.tieng | p.sk>0 | bạn hơn một đại cảnh giới (thấy số) hoặc đã có tiếng (nghe đồn) |
| 24 | Đan trong người (liều/chịu) | Tăng tu 0.6/2.0 | Dòng trên nút | demo/he/dan.js:140 | p.lieu | liều > 0.2 | LUÔN THẤY (không cần quen) |
| 25 | Lời thoại hiện tại / kết quả hành động | "Chào ngài." | Khung lời | demo/ui/hoi_thoai.js:45 | S.npcMsg, loiChao(p) | luôn | luôn |
| 26 | Quan hệ với người đang ở đây | B: bạn bè · C: có thù | Chân hộp thoại | demo/ui/hoi_thoai.js:42 | relOf, REL_T | có người khác ở nút | LUÔN THẤY (không cần quen) |
| 27 | Gia phả (cha mẹ, anh em, vợ chồng, con; đã mất) | Cha: … | Nút xổ «Gia phả» | demo/he/gia_dinh.js:111 | GD.than(p), TRE.cua | có người thân | tầng quan hệ ≥ 1 (quen mặt) |
| 28 | Tâm nguyện / chí hướng (chính + phụ, nghe bao lâu) | Chính: xưng bá | Nút xổ «Tâm nguyện» | demo/he/quan_he_nha.js:131 | S.nghe[p.id], p.ch | đã nghe | sau khi nghe họ tâm sự (S.nghe) |
| 29 | Tình trạng tình cảm: người yêu/vợ chồng, song tu, có con, thai kỳ | Vợ · song tu 2 tháng trước | Dòng trong khung nút | demo/he/quan_he_nha.js:132 | S.nm, p.vc | S.nm.dl === p.id | là đạo lữ |
| 30 | Tên vật đang giữ (lộ qua nút Đoạt) | «Đoạt «X»» | Nhãn nút | demo/he/tranh_doat.js:82 | TDO.choNguoiChoi(p) | có tin trỏ tới bạn | đã nghe tin người này giữ vật |
| 31 | Nghề (bậc) | thầy bậc 3 | Nhãn phụ nút «Xin học» | demo/he/nghe_phu.js:99 | N.bac(p,k) | bậc ≥ 3 + thân thiện | qua nút |
| 32 | Giá thuê hộ vệ | 45 bạc/tháng | Nhãn phụ nút | demo/he/ho_ve.js:14 | SK.luong(p) | HV.duoc | qua nút |

### Ngoài hộp thoại

| # | Tên hiện ra | Ví dụ | Ngăn / chỗ | file:dòng | Biến / hàm | Điều kiện hiện | Biết khi nào |
|---|---|---|---|---|---|---|---|
| 33 | Tên · chức vụ dưới chân nhân vật trên cảnh | «A · thợ săn» | Cảnh | demo/ui/canh.js:126 | p.ten, p.cv | NPC ở địa điểm (tối đa 5, còn lại «+n người khác») | luôn |
| 34 | Số người ở mỗi địa điểm | huy hiệu 3 | Phố chính | demo/ui/hub.js:75 | NA.npcAt | luôn | luôn |
| 35 | Nơi ở hiện tại (người đã biết bạn) | @Thanh Hà | Hồ sơ→Quan hệ | demo/ui/ngan_keo.js:26 | p.node | hc/th/nhận ra | luôn đúng thời gian thực |
| 36 | Người đang đi / săn trên ô (tên, chức vụ, đi đâu, hái/săn gì) | «A đang đi …» | Bản đồ ô | demo/he/the_gioi_o.js:157 | TGO.viTri | ở ô thấy được | trong tầm nhìn |

## 3. HÀNH ĐỘNG VỚI NPC

### Nút cố định của hộp thoại (người thường)

| # | Nhãn nút | Mã na / hàm | Điều kiện hiện | Khoá và lý do | Giá | Hệ quả chính | file:dòng |
|---|---|---|---|---|---|---|---|
| 1 | ▸ Chào | chao | !p.vo (cũng tự chạy khi mở hộp) | không | 0 | Lời chào theo thái độ / việc bạn đã làm; +1 quen. | demo/ui/hoi_thoai.js:41, demo/demo.js:243 |
| 2 | ▸ Trò chuyện | chuyen | !p.vo | lạnh nhạt/thù địch: từ chối | 0 | +hảo cảm giảm dần trong tháng, kể về người khác; +3 quen, lộ cảnh giới dần. | demo/demo.js:244 |
| 3 | ▸ Biếu quà | qua | !p.vo | «Không đủ bạc» | quaGia() = max(10, 0,2% giá gốc theo dải) | hảo cảm +3 (tham +6, đa nghi +1), bạn bè họ +1. | demo/demo.js:251 |
| 4 | ▸ Nhờ giúp | nho | !p.vo | trung lập trở xuống: từ chối | 0 (hảo cảm −2 khi chữa) | Chữa sạch thương thế, hoặc (tin cẩn, một lần) tặng 2 thuốc cầm máu. | demo/demo.js:254 |
| 5 | ▸ Dò hỏi | do_hoi | có BIET | cần hảo cảm hiệu dụng ≥10 hoặc quen ≥8 (kín miệng cần hơn) | 0 | Mở danh sách người để hỏi. | demo/ui/hoi_thoai.js:41, demo/he/biet.js:82 |
| 6 | <Tên người> (chọn đối tượng dò hỏi) | dh:<id> | sau «Dò hỏi» | ≤3 lần/ngày mỗi người; cùng X cách 10 ngày | 0 | Ghi tính (và cảnh giới/công pháp) của X vào Sổ, có thể sai. | demo/he/biet.js:87, demo/he/so_tay.js:57 |
| 7 | Xin lỗi (▾ Khác) | xin_loi | !p.vo | «Không đủ bạc» | quaGia()×2 | Thù hận −8, hảo cảm +3. | demo/demo.js:260 |
| 8 | Ra tay (▾ Khác) | dau | !p.vo; phụ đề là luật võ của nơi | không khoá; nơi cấm võ phạt sau | trận; phạt tiền theo nơi | Đánh: thắng thì họ bị thương, thù hận, việc ác lan tin; thua thì bị đòi giá. | demo/demo.js:261, demo/he/chinh_sach.js:110 |
| 9 | Mua thuốc cầm máu | mua | p.vo (người buôn) | KTE.chan() / không đủ bạc | giá đan hồi HP × hệ số thân phận | +1 Thuốc cầm máu. | demo/ui/hoi_thoai.js:40, demo/demo.js:266 |

### Nút do nhan_mach / gia_dinh / quan_he_nha / dan2 nối qua NM.nut

| # | Nhãn nút | Mã na / hàm | Điều kiện hiện | Khoá và lý do | Giá | Hệ quả chính | file:dòng |
|---|---|---|---|---|---|---|---|
| 10 | ▸ Thỉnh giáo sư phụ | nm_tg | p là sư phụ bạn | mỗi 30 ngày (CF.thinhGiao) | 2 giờ | 35% học công pháp của thầy, không thì được chỉ điểm. | demo/he/nhan_mach.js:95, demo/he/nhan_mach.js:59 |
| 11 | ▸ Xin ít bạc | nm_xin | tầng quan hệ ≥ 2 (bạn) | vừa xin thì từ chối / cho ít; họ hết tiền | 0 (có thể mất hảo cảm) | Nhận bạc do họ định. | demo/he/nhan_mach.js:96, demo/he/nhan_mach.js:74 |
| 12 | ▾ Đề xuất số bạc (4 mức) | nm_xin:<n> | như trên | đòi quá mức định: có thể từ chối, giảm hảo cảm | 0 | Xin đúng số đề xuất. | demo/he/nhan_mach.js:96 |
| 13 | Kết nghĩa kim lan (▾ Kết giao sâu) | nm_ket_nghia | tầng ≥ 2, chưa có quan hệ sâu | tầng bạn, hảo cảm ≥70, đủ lễ (lý do hiện sau khi bấm) | lễ = cong()×1 bạc | Thành huynh đệ, khoá tầng 4. | demo/he/nhan_mach.js:97, demo/he/nhan_mach.js:40 |
| 14 | Bái sư (▾ Kết giao sâu) | nm_bai_su | tầng ≥ 2 và p hơn bạn một đại cảnh giới | đã có thầy; không nhận đồ đệ; hảo cảm ≥50; lễ | cong()×1,5 | Nhận sư phụ, mở «Thỉnh giáo». | demo/he/nhan_mach.js:30 |
| 15 | Ngỏ lời kết đạo lữ (▾ Kết giao sâu) | nm_dao_lu | tầng ≥ 2 | đã có đạo lữ; mị lực ≥50; hảo cảm ≥70; lễ | cong()×2,5 | Thành đạo lữ; ở cùng nút tu +10%. | demo/he/nhan_mach.js:97 |
| 16 | ▸ Cầu hôn | nm_cuoi | p là đạo lữ, chưa cưới | hảo cảm ≥80; đủ bạc (báo sau khi bấm) | lễ = lương tháng×4 | Thành vợ chồng, về chung nhà; người nhà họ quý hơn. | demo/he/quan_he_nha.js:134, demo/he/quan_he_nha.js:143 |
| 17 | ▸ Song tu | nm_songtu | p là đạo lữ, cùng nút | cách 1 tháng (từ chối sau khi bấm) | 3 giờ | Tu công pháp đang vận, có thể thụ thai nếu đã cưới và bật con. | demo/he/quan_he_nha.js:135, demo/he/quan_he_nha.js:139 |
| 18 | ▸ Có con: BẬT/TẮT | nm_con | vợ chồng | không | 0 | Bật/tắt khả năng có thai. | demo/he/quan_he_nha.js:135, demo/he/quan_he_nha.js:138 |
| 19 | ▸ Hạ mê dược, lấy bạc | dan_me | túi có Mê Hồn Đan | theo xác suất (nấc, tính đa nghi, dải đan) | 1 Mê Hồn Đan | Lấy một phần bạc; hỏng/bị phát hiện thì kết oán, lan tin. | demo/he/dan2.js:70, demo/he/dan2.js:58 |
| 20 | ▸ Rắc Truy Tung Hương | dan_tt | có Truy Tung Hương và chưa đang theo dấu p | không | 1 hương | Biết nơi họ ở vài tháng (xem ở Đạo tu). | demo/he/dan2.js:71 |

### Nút do he/*, ui/* gắn bằng MutationObserver

| # | Nhãn nút | Mã na / hàm | Điều kiện hiện | Khoá và lý do | Giá | Hệ quả chính | file:dòng |
|---|---|---|---|---|---|---|---|
| 21 | ▸ Xin chỉ giáo | chi_giao | KN.laThay(p) (chức vụ là thầy võ) | đã truyền rồi; cần thân thiện (môn kín: tin cẩn); chưa đủ tư chất | 2 giờ | Học một công pháp của p (mỗi người một lần). | demo/ui/he_ui.js:77, demo/he/ky_nang.js:212 |
| 22 | ▸ Đoạt «vật» | doat | có tin trỏ về bạn và p còn giữ vật | không | trận | Thắng: lấy vật, mang tiếng ác; luôn thêm thù hận, hảo cảm −20. | demo/he/tranh_doat.js:82, demo/he/tranh_doat.js:64 |
| 23 | ▸ Xin đi cùng «bí cảnh» | doan | p đang giữ cửa bí cảnh, thân (hoặc đã rủ) | cảnh giới, đoàn đầy, hết suất, tiếng ăn chặn, chưa thân | 0 (chia vật sau) | Vào đoàn, được một suất. | demo/he/doan.js:128, demo/he/doan.js:87 |
| 24 | ▸ Rủ đi săn / Nhận lời đi săn | doi_san | cùng nút; thân hoặc họ đã rủ; hoặc đang có tiếng ăn chặn (bấm thì từ chối) | đội đầy, chưa thân, ăn chặn | 0 (săn tốn tinh lực, chia phần) | Lập đội săn tháng này. | demo/he/to_doi.js:101, demo/he/to_doi.js:56 |
| 25 | ▸ Hẹn tháng sau | hen_nc | cùng nút, chưa có hẹn | họ tự cân nhắc, có thể từ chối | 0 | Hẹn gặp ở nút này tháng sau; lỡ hẹn thì giận. | demo/he/hen_nc.js:104, demo/he/hen_nc.js:94 |
| 26 | ▸ Thuê hộ vệ đi cùng | hv_cong | HV.duoc: nấc ≥3, thù <20, không bận; bạn chưa có | thiếu bạc tháng đầu | lương tháng×1,5 / tháng | Người đó đi theo, lo an nguy. | demo/he/ho_ve.js:79, demo/he/ho_ve.js:20 |
| 27 | ▸ Thuê hộ vệ ẩn | hv_an | như trên + nấc ≥5 hoặc tính kín | như trên | lương tháng×3 / tháng | Hộ vệ đi ngầm. | demo/he/ho_ve.js:15 |
| 28 | ▸ Chữa thương cho họ | nghe_chua | p bị thương nặng (p.nang) và bạn biết y ≥1 | «chưa biết y thuật» (ghi ở phụ đề), thiếu tinh lực | 30 tinh lực (CF.ng) | Nhận bạc, hảo cảm +10; tay nghề kém làm nặng thêm. | demo/he/nghe_phu.js:75, demo/he/nghe_phu.js:98 |
| 29 | ▸ Rèn binh khí cho họ | nghe_ren | p cần rèn và bạn biết rèn ≥1 | bậc rèn, thiếu khoáng, họ thiếu bạc | 30 tinh lực + 1 khoáng | Nhận tiền công, hảo cảm +5. | demo/he/nghe_phu.js:79 |
| 30 | ▸ Luyện đan đột phá cho họ | nghe_dan | p đang đủ tu vi và bạn biết đan ≥1 | bậc đan, 2 dược liệu, họ thiếu bạc | 30 tinh lực + 2 dược | Nhận tiền, p có đan, hảo cảm +5. | demo/he/nghe_phu.js:81 |
| 31 | ▸ Xin học y thuật / luyện đan / rèn (3 nút) | hoc_y, hoc_dan, hoc_ren | p bậc ≥3, thân thiện+, chưa theo | «Nghề không truyền cho người dưng» | 0 | Nhận p làm thầy nghề. | demo/he/nghe_phu.js:99, demo/he/nghe_phu.js:71 |
| 32 | ▸ Mời rượu | ruou | !p.vo | thiếu bạc; mỗi tháng một lần | lương tháng×0,4 | Hảo cảm +4, hai bên đỡ bực. | demo/he/sinh_ke.js:136, demo/he/sinh_ke.js:123 |

### Hộp thoại đối mặt (S.ay: NPC tìm tới / chặn đường / sau trận) — nút ay:<id>, thay toàn bộ nút thường

| # | Nhãn nút | Mã na / hàm | Điều kiện hiện | Khoá và lý do | Giá | Hệ quả chính | file:dòng |
|---|---|---|---|---|---|---|---|
| 33 | Đưa bạc / Giả nghèo / Ra tay / Bỏ chạy (kẻ đòi chia) | ay:dua, giau, danh, chay | S.ay loại 'them' | Esc = bỏ chạy/từ chối | phần bạc | Yên chuyện, lật tẩy, đánh hoặc chạy. | demo/he/an_y.js:77 |
| 34 | Cho xem qua / Nói khéo / Từ chối (bị nghi) | ay:cho_xem, noi_kheo, tu_choi | loại 'nghi' (AY) | — | 0 | Hết nghi hoặc bị nhìn thấu. | demo/he/an_y.js:81 |
| 35 | Nhận đấu / Nhún nhường biếu / Từ chối (bị để ý) | ay:nhan, nhun, tu_choi | loại 'chu_y' | — | bạc biếu | Tỉ đấu hoặc mất mặt. | demo/he/an_y.js:85 |
| 36 | Đánh trả / Xin lỗi bồi thường / Bỏ chạy (kẻ thù) | ay:danh, xin_loi, chay | loại 'thu' | xin lỗi chỉ khi ra mặt và đủ bạc | giaQ×hoaGiai | Đánh, hoà hoặc chạy. | demo/he/an_y.js:89 |
| 37 | Lấp liếm / Thú thật (bị người quen nghi) | ay:lap_liem, thu_that | TS.nghi | — | 0 | Giữ kín hoặc lộ. | demo/he/truy_sat.js:267 |
| 38 | Truy sát: trả tiền che giấu / đối đầu / bảo vệ túi / nhận thách / cho xem / từ chối / nói khéo / nộp phí bảo kê / nhún biếu / dọa lại / biện hộ / nộp phạt / giải độc / chịu / bỏ chạy / hoà giải / báo quan | ay:tranh, danh, cho_xem, tu_choi, lua, nop_phi, nhun, cung_lai, bien_ho, nop_phat, giai_doc, chiu, chay, hoa_giai, bao_quan | theo loại mưu (8 loại) | tranh cần biết trước + đủ bạc | bạc tuỳ nút, % hiện ở phụ đề | Giải quyết mưu hại. | demo/he/truy_sat.js:110 |
| 39 | Kết liễu / Tha / Nhận bạc rồi tha / Nhận vật rồi tha (bạn thắng) | ay:kt_giet, kt_tha, kt_gia, kt_vat | sau trận, theo thái độ cầu xin | — | 0 | Định đoạt mạng; ân/oán, người thân thù. | demo/he/ket_tran.js:45 |
| 40 | Trói giải nha môn (việc) / Trói nộp lĩnh thưởng | ay:kt_bat, kt_nop | đang có việc truy bắt / p bị treo thưởng | — | 0 | Nhận thưởng. | demo/he/nhiem_vu.js:140, demo/he/the_luc_them.js:127 |
| 41 | Kết liễu và hút công | ay:kt_hut | sau trận (tà đạo) | — | sát nghiệp | Thêm tu vi, chỉ số. | demo/he/ta_dao.js:139 |
| 42 | Trả bạc / Đưa vật / Kể tin … (bạn thua) | ay:ktt_bac, ktt_vat, ktt_tin, … | bạn gục | — | bạc / vật quý nhất | Mua mạng. | demo/he/ket_tran.js:95 |
| 43 | Nhận và cảm tạ / Đáp lễ / Khéo từ chối (được biếu) | ay:nhan, dap_le, tu_choi | NPC tìm tới 'bieu_qua' | — | đáp lễ tốn bạc | Nhận quà, thân hơn. | demo/he/tim_den.js:155 |
| 44 | Các lời mời NPC tự tới khác: nhờ vả, rủ rượu, chỉ điểm, cảnh báo, nói xấu, trò chuyện… (nhận/từ chối/nghe) | ay:nhan, tu_choi, nghe… | TIM.chon | — | tuỳ | Đổi hảo cảm, tin, võ. | demo/he/tim_den.js:153 |
| 45 | Tỉ thí: Nhận lời / Từ chối khéo (chỉ NPC rủ) | ay:nhan, tu_choi | TIM 'ti_thi' | — | 0 | Đấu tới điểm dừng. | demo/he/tim_den.js:157 |
| 46 | Giới thiệu thầy / bạn: Nhận thư / Để khi khác | ay:nhan_loi, tu_choi | TIM 'gioi_thieu_*' | — | 0 | Người thứ ba có thêm hảo cảm, quen. | demo/he/tim_den.js:166 |
| 47 | Kết giao (ngưỡng mộ) | ay:ket_giao, tu_choi | danh vọng | — | 0 | Thêm người quen. | demo/he/danh_vong.js:80 |
| 48 | Lời hẹn: Nhận / Từ chối; tới hẹn: Cùng tu / Tạ lỗi | ay:hen, tu_choi, cung, ta_loi | TIM loiThem | — | 2–n giờ | Hẹn hoặc cùng tu. | demo/he/hen_nc.js:50 |
| 49 | Đáp ơn / Cho ở nhờ / Nhận làm hầu / Cho vay (+ từ chối) | ay:nhan, tu_choi | người quen cân nhắc (dap_on, xin_o_nho, xin_hau, vay_bac) | — | kho lương / lương / bạc | Nhận người, nhận quà hoặc cho vay. | demo/he/nguoi_quen.js:70 |
| 50 | Mời cơm / Mời ở nhờ (+ từ chối) | ay:nhan, tu_choi | người quen mời | nhà họ hết lương | 0 | Hồi tinh lực / chỗ ngủ. | demo/he/nguoi_quen.js:159 |
| 51 | Nhờ đánh người / kiếm đồ / rủ săn (nhận/từ chối) | ay:nhan, tu_choi | danh_ho, kiem_do, ru_san | — | có cọc | Thêm «việc đã nhận» có hạn. | demo/he/nho_toi.js:55 |
| 52 | Đền bạc / Đấu… (thế lực đòi nợ) | ay:tld_tra, tld_dau, … | thế lực ghi nợ | đủ bạc | bạc | Xoá/vơi nợ. | demo/he/the_luc_them.js:47 |
| 53 | Nhận/Nhường suất bí cảnh | ay:nhan, nhuong | bị thách giành suất | — | 0 | Giữ hoặc mất suất. | demo/he/bi_canh.js:208 |
| 54 | Ra tay / Chia bạc… (chặn cướp sau cơ duyên) | ay:danh, chia, … | sinh vai | — | bạc chia | Giữ hoặc chia của. | demo/he/sinh_vai.js:50 |
| 55 | Bị giải đi: Ra tay / Chịu trói / Đút lót | ay:ths_danh, ths_chiu, ths_lo | bị truy bắt | — | bạc đút / 1 tháng giam | Thoát hoặc bị giam. | demo/he/nhiem_vu.js:171 |
| 56 | Ứng chiến / Bỏ chạy (người trừ tà) | ay:tt_danh, tt_chay, … | sát khí | — | 0 | Đấu sinh tử. | demo/he/ta_dao.js:116 |

### Ngoài hộp thoại (bản đồ ô, bảng)

| # | Nhãn nút | Mã na / hàm | Điều kiện hiện | Khoá và lý do | Giá | Hệ quả chính | file:dòng |
|---|---|---|---|---|---|---|---|
| 57 | Gặp <tên> | tgo:gap | người trong tầm trên ô | DIO.chan | 0 | Mở hộp thoại ngoài đường. | demo/he/the_gioi_o.js:162, demo/he/the_gioi_o.js:123 |
| 58 | Đi cùng tới <nơi> | tgo:cung | người đang đi | — | thời gian đường | Tới đích cùng họ. | demo/he/the_gioi_o.js:162 |
| 59 | Nhập đội / Săn cùng (người đang săn) | tgo:doi, tgo:san | người đang săn, có DOISAN | như «Rủ đi săn» | tinh lực khi săn | Vào đội / săn cả đội. | demo/he/the_gioi_o.js:130, demo/he/the_gioi_o.js:132 |
| 60 | Đuổi theo <tên> | tgo:theo | người đang đi ở ô khác | mất dấu / tới trước | thời gian | Đi bám theo. | demo/he/the_gioi_o.js:163 |
| 61 | Giao (đồ đã nhận lời) | data-giao | Sổ→Việc | chỉ khi NTD.duocGiao | vật | Nhận phần tiền còn lại. | demo/he/nho_toi.js:131 |
| 62 | Cho thôi (hộ vệ) | data-hv | Đạo tu | — | 0 | Thôi thuê. | demo/he/ho_ve.js:71 |

## 4. HÀNH ĐỘNG CỦA NGƯỜI CHƠI với chính mình

### Khung chung

| # | Nhãn nút | Mã na / hàm | Điều kiện hiện | Khoá và lý do | Giá | Hệ quả chính | file:dòng |
|---|---|---|---|---|---|---|---|
| 1 | Mở Bản đồ / Sổ / Hồ sơ / Túi / Mô phỏng / Kĩ năng / Menu | U.mo (phím M J C I T K Esc) | Sổ, Mô phỏng, Kĩ năng mở dần | — | 0 | Mở ngăn. | demo/ui/khung.js:42 |
| 2 | Sang tháng | data-u="sang_thang" → nghi(1) | thanh trên | đang có sự kiện: không làm | 1 tháng; tinh lực dư hoá nội công | Hồi đầy tinh lực, thế giới chạy. | demo/ui/khung.js:41 |
| 3 | Ra phố / Ra bản đồ | U.el.ra | trên cảnh | — | 0 | Lùi một lớp. | demo/ui/khung.js:47 |
| 4 | Đi tới đây | data-go → U.di | bản đồ thế giới, nút kề | đang sự kiện; không có đường | thời gian đường | Di chuyển. | demo/ui/ngan_keo.js:122 |
| 5 | Đến đó / Bắt đầu; thu gọn (mục tiêu) | data-tc | bảng Thiên Cơ | — | đường | Dẫn tới bước truyện. | demo/dd/dan_dat.js:311 |
| 6 | Cải mệnh: mở, chọn, xác nhận | CM.bam (data-c) | có lượt chờ (CM.soCho) | — | 0 | Chọn một cải mệnh. | demo/he/cai_menh.js:123 |

### Hồ sơ

| # | Nhãn nút | Mã na / hàm | Điều kiện hiện | Khoá và lý do | Giá | Hệ quả chính | file:dòng |
|---|---|---|---|---|---|---|---|
| 7 | Thể hiện: Thu liễm / Bình thường / Phát lực / Uy áp | data-the → CY.datTheHien | mo_dan 'the_hien' | — | tu chậm hơn khi thu liễm | Đổi cảnh giới người ngoài thấy và mức bị để ý. | demo/ui/ngan_keo.js:55 |
| 8 | Mặc đồ ẩn thân / Bỏ ẩn thân | #b_at | luôn | — | chỉ số −20% | NPC không nhận ra bạn. | demo/ui/ngan_keo.js:55 |
| 9 | Chọn thế lực (Không / Triều Đình / Huyền Ảnh Vệ) | #s_tv | luôn | không khoá | 0 | Đổi S.thanh_vien ngay (có vẻ là công cụ thử). | demo/ui/ngan_keo.js:55 |
| 10 | Đột phá thử (+1 nấc) | #b_dp | URL ?dev=1 / ?dp=1 | — | 0 | Công cụ thử. | demo/ui/ngan_keo.js:55 |
| 11 | Chọn binh khí chủ tu | CS.chon | tab Chỉ số | — | 0 | Đổi chỉ số chính/phụ được luyện. | demo/he/chi_so.js:44 |
| 12 | Đột phá lên <nấc> → chọn vật hỗ trợ → Xác nhận / Huỷ | data-dp, data-dpc, #dp_ok | tab Cảnh giới | DP.chan(): tu vi, ngưỡng… (hiện lý do) | giờ + vật hỗ trợ; hỏng có thể bị thương | Lên nấc. | demo/he/dot_pha.js:340, demo/he/dot_pha.js:346 |

### Hồ sơ → Nhà

| # | Nhãn nút | Mã na / hàm | Điều kiện hiện | Khoá và lý do | Giá | Hệ quả chính | file:dòng |
|---|---|---|---|---|---|---|---|
| 13 | Mua / chuyển nhà | data-nha=mua | không ở nhà mình, nơi có nền | hết nền | giá nền − bán nhà cũ | Có nhà ở nút. | demo/he/nha_cua.js:109 |
| 14 | Mua 1/3 phần lương; Cất / Rút bạc | an:, cat:, rut: | đang ở nhà | «về tới nơi mới mở được kho» | giá lương / bạc | Đổi kho nhà. | demo/he/nha_cua.js:104 |
| 15 | Nâng mức 2; Xây phòng trọ / vườn / xưởng / gác; Bán nhà; Mở lại kinh doanh | nang, xay:, ban, mo: | có nhà, đang ở đó | mức nhà, số nền | giaNang / giaCT | Đổi công trình. | demo/he/nha_h2.js:446, demo/he/nha_h2.js:443 |
| 16 | Thuê người làm / hộ viện / gia sư / tuỳ tùng / hầu; Cho nghỉ | thue:, thoi: | có nhà | đủ chỗ | lương tháng | Thêm / bớt người giúp. | demo/he/nha_h2.js:448 |
| 17 | Trả đủ / nửa / không (gia nhân xin) | xin_du:, xin_nua:, xin_khong: | h.xin | — | bạc | Đổi lòng người làm. | demo/he/nha_h2.js:439 |
| 18 | Chọn chủ tuỳ tùng; chọn người học gia sư | ttchu:, hoc: | có tuỳ tùng / gia sư | suất học | 0 | Gán người hưởng. | demo/he/nha_h2.js:440 |
| 19 | Vườn: chọn ô, bón, đổi nguyên tố, mua giống, gieo, giữ kho/tự bán, lấy vào túi, mở ô, tìm/thôi mối | vchon, vbon, vdoi, vhat, vgieo, vgiu, vlay, vo, vmoi, vbo | có vườn (đa số phải ở nhà) | giá, giới hạn ô | bạc | Trồng dược. | demo/he/vuon.js:306, demo/he/vuon.js:305 |
| 20 | Nhờ người hầu: mua dược / khoáng, bán đồ, hỏi sản vật, sai đi hái / tìm khoáng | vmua:, vban, vtin, vsai: | có hầu, ở nhà | h.sai | bạc | Người hầu làm hộ. | demo/he/vuon.js:309 |
| 21 | Dựng trại; chọn món trại | ltxay, ltchon: | có nhà | cần người trông | giá trại | Sản lương/thịt/rượu. | demo/he/luong_thuc.js:146 |
| 22 | Thuê phòng trọ / phòng riêng | thue_tro:, thue_rieng: | nơi có nhà trọ | — | phí tháng | Giảm hao tinh lực, ít bị trộm. | demo/he/nha_h2.js:416 |
| 23 | Xin làm gia đinh (trông vườn / hầu); Làm việc tháng này; Nghỉ việc | xin_lam:, xin_hau:, lamviec, nghilam | nhà người có nhu cầu | bị thương, đã làm tháng này | % tinh lực; được lương | Đi làm thuê. | demo/he/nha_h2.js:423 |
| 24 | Ở nhờ nhà X; Dọn ra; Chi từ quỹ; Đồng ý / Từ chối đề xuất | qn_o:, qn_ra, qn_quy, qn_ok, qn_no | quan hệ với gia chủ | phải ở nhà để duyệt | 0 / quỹ | Sống chung, quản quỹ. | demo/he/quyen_nha.js:157, demo/he/quyen_nha.js:163 |

### Túi, pháp bảo

| # | Nhãn nút | Mã na / hàm | Điều kiện hiện | Khoá và lý do | Giá | Hệ quả chính | file:dòng |
|---|---|---|---|---|---|---|---|
| 25 | Dùng thuốc cầm máu | data-use → dung() | có thuốc | — | 1 thuốc | +30% khí huyết. | demo/ui/ngan_keo.js:61 |
| 26 | Cầm / Cưỡi / Đeo | data-htr-deo | vật là vũ khí / thú / nhẫn | «cần <cảnh giới>» | 0 | Trang bị. | demo/he/hanh_trang.js:156 |
| 27 | Tháo (vũ khí, thú, nhẫn) | data-htr-thao | đang đeo | túi đầy | 0 | Gỡ. | demo/he/hanh_trang.js:153 |
| 28 | Xem pháp bảo → chọn ô → Đeo; Về túi | data-pb-xem, data-pb-o, data-pb-deo, data-pb-ve | vật là pháp bảo | nấc, ô khoá | 0 | So sánh rồi đeo. | demo/he/phap_bao.js:125, demo/he/phap_bao.js:86 |
| 29 | Tháo pháp bảo / hộ thân | data-pb-thao | đang đeo | — | 0 | Gỡ. | demo/he/phap_bao.js:107 |

### Kĩ năng

| # | Nhãn nút | Mã na / hàm | Điều kiện hiện | Khoá và lý do | Giá | Hệ quả chính | file:dòng |
|---|---|---|---|---|---|---|---|
| 30 | Vận / thôi vận | data-kv → KN.van | đã học | «đủ tầng 1», ô đầy, ô chưa mở, thức hải | thức hải | Bật/tắt công pháp. | demo/ui/he_ui.js:37 |
| 31 | Chú tâm tu luyện | data-kt | đã học | — | 0 | Công pháp nhận tiến độ. | demo/ui/he_ui.js:37 |
| 32 | Phá bình cảnh công pháp: dùng môn / hấp vật | data-bcm, data-bch | công pháp kẹt bình cảnh | đủ điều kiện | vật | Gỡ bình cảnh tầng. | demo/he/binh_canh_cp.js:190 |
| 33 | Chuẩn bị trận (mở) | #kn_cbt | luôn trong Kĩ năng | — | 0 | Sang ngăn cbt. | demo/ui/tran_ui.js:97 |
| 34 | Xếp thứ tự chiêu ▲▼; đặt / bỏ ám khí | data-up, data-dn, #cb_ak, data-akbo | cbt | số slot | 0 | Đổi thứ tự ra chiêu. | demo/ui/tran_ui.js:71 |
| 35 | Chọn hướng binh khí A/B | data-huong | tư chất đủ | tư chất < huongTc | 0 | Đổi lối đánh. | demo/ui/tran_ui.js:74 |
| 36 | Ngưỡng Thế; ô ngoại vật; ngưỡng dùng thuốc | #cb_the, data-nv, #cb_ng | cbt | số ô theo đại cảnh giới | 0 | Chiến thuật tự động. | demo/ui/tran_ui.js:76, demo/ui/tran_ui.js:79 |

### Sổ thiên cơ và Mô phỏng

| # | Nhãn nút | Mã na / hàm | Điều kiện hiện | Khoá và lý do | Giá | Hệ quả chính | file:dòng |
|---|---|---|---|---|---|---|---|
| 37 | Đổi tab; lọc nhật ký; lọc tin | data-ts, data-loc, data-lt | Sổ | tab Tin mở dần | 0 | Xem. | demo/ui/ngan_keo.js:83 |
| 38 | Chọn hướng mô phỏng | data-mph | Mô phỏng | hướng khoá + lý do | 0 | Chọn kịch bản. | demo/he/sinh_hoat.js:181 |
| 39 | Dừng hỏi tôi / Tự quyết theo tính cách | data-mptc | MP.tuQuyet | — | 0 | Cách xử lựa chọn. | demo/he/sinh_hoat.js:182 |
| 40 | Bắt đầu mô phỏng | data-mpgo | Mô phỏng | MP.kiem(): bạc, tâm lực, đã dùng tháng này | MP.phi() | Chạy bản sao thế giới. | demo/he/sinh_hoat.js:184 |
| 41 | Chọn: <lựa chọn> (nghe tiếp) | data-mptiep | báo cáo đang dừng | — | 0 | Chạy tiếp. | demo/he/mo_phong.js:408 |
| 42 | Nhận một phần thưởng | data-mpth | có thưởng | thưởng hết hiệu lực | 0 | Áp vào thực tại. | demo/he/mo_phong.js:420 |

### Đạo tu: tu hành

| # | Nhãn nút | Mã na / hàm | Điều kiện hiện | Khoá và lý do | Giá | Hệ quả chính | file:dòng |
|---|---|---|---|---|---|---|---|
| 43 | Tu hành / Mài bình cảnh (mỗi mục) | data-th → TUH.bam | luôn | tâm lực | % tâm lực | Tăng thanh tu. | demo/he/tu_hanh.js:393 |
| 44 | Cách tu tại đây: chọn «chủ», làm | data-ctchu, data-ctlam (CTU) | nơi có cách tu | theo cách | tâm lực / phí | Tu bằng cách ở địa điểm. | demo/he/cach_tu.js:117 |
| 45 | Thuê phòng tu | data-phong | nơi có phòng | thiếu bạc | GC.phi | Hệ số tu tháng này. | demo/he/gia_chuan.js:70 |
| 46 | Luyện hoá / Lấy-Mua / Đổi cống hiến vật tu | data-lh, data-lay, data-doi | nấc ≥2 | bạc / cống hiến; nơi bán | bạc / điểm | Phá bình cảnh. | demo/he/tu_hanh.js:396 |
| 47 | Bổ tư chất; Dùng vật ngộ tính; Bồi bổ vật quá dải | data-tt, data-ngo, data-bb | có vật | hạn mức | vật | Tăng tư chất / ngộ. | demo/he/tu_hanh.js:412, demo/he/tu_hanh.js:416 |
| 48 | Vượt ngưỡng / chọn mật độ khó / Phá quan (bài thử) | data-tht, data-tu, data-pq | tới ngưỡng | cần học trước | 1 tháng (phá quan) | Mini game; qua quan. | demo/he/thu_thach.js:232, demo/he/tu_hanh.js:406 |
| 49 | Đạt / Hỏng (mini game tạm), Học ngay (thử) | data-mg, data-pq, data-hoc | chỉ khi không có mini game / chế độ FULL | — | 0 | Công cụ thử. | demo/he/tu_hanh.js:401 |
| 50 | Làm việc theo cảnh giới | data-nvc | NVC.html nối vào bảng nhiệm vụ | mỗi việc một lần/tháng | phí, nguy hiểm, vật nộp | Nhận bạc. | demo/he/nv_canh.js:96 |

### Đạo tu: sống, mua bán, săn

| # | Nhãn nút | Mã na / hàm | Điều kiện hiện | Khoá và lý do | Giá | Hệ quả chính | file:dòng |
|---|---|---|---|---|---|---|---|
| 51 | Chọn mức ăn | data-muc | luôn | mức đang chọn | tiền mỗi tháng | Ảnh hưởng tâm trạng, tu. | demo/he/sinh_ke.js:127 |
| 52 | Đánh bạc / Thanh lâu | data-sk | nơi lớn hơn thôn | thiếu bạc | 0,3× / 1× lương | Giải toả tâm trạng. | demo/he/sinh_ke.js:128 |
| 53 | Gửi / Rút / Vay / Trả nợ | data-ttr | trấn thành trở lên | «chỉ trấn, thành» | bạc | Tiền trang. | demo/he/tien_trang.js:35 |
| 54 | Góp vốn | data-von | nút có kèo | — | mức góp | Chia lời sau vài tháng, có thể mất. | demo/he/gop_von.js:54 |
| 55 | Mua đan / mua ám khí / dùng đan | data-dm, data-dmak, data-dandung | CS.dam() | phải ở dược điếm; kháng đan | bạc | Buff, tu vi, đột phá. | demo/he/dan.js:135 |
| 56 | Tự luyện / nhờ luyện đan từ nguyên liệu | data-dtu | có nguyên liệu trong túi | thiếu lượng / không nơi | % tinh lực hoặc bạc | Ra đan. | demo/he/dan_tu.js:76 |
| 57 | Mua ở chợ nút (vật bình cảnh) | data-bhm | chợ có hàng | — | bạc | Lấy vật. | demo/he/bang_huyen.js:67 |
| 58 | Bảng huyện nha: đăng tìm, Đồng ý / Trả giá / Bỏ, Giao đồ người khác | data-bhg, data-bhy, data-bht, data-bhb, data-bhgi | Đạo tu | — | phí % ngưỡng | Mua bán theo tin. | demo/he/bang_huyen.js:72 |
| 59 | Đi hái / săn ở đây; Ra giá đấu; Nhờ thầy lang luyện | data-nh, data-ndg, data-nl | Đạo tu | tinh lực, dược liệu | tinh lực / bạc | Lấy vật tu. | demo/he/tu_tim.js:121 |
| 60 | Săn thú nhỏ / thú dữ / yêu thú; Ướp muối | data-san | có thú quanh đây | tinh lực | 3 mức tinh lực | Thịt vào chạn. | demo/he/di_san.js:271 |
| 61 | Săn yêu thú giữ vật (cả đội) | data-sandoi | nơi có yêu thú | tinh lực | NTT.CF.tamNg | Lấy vật; chia phần. | demo/he/to_doi.js:91 |
| 62 | Chia phần săn | data-sanchia | đang nợ chia | thiếu bạc; quá tháng = nuốt riêng | bạc | Đồng đội quý / hận. | demo/he/to_doi.js:92 |
| 63 | Đánh thủ lĩnh ô | data-dauo | đứng đúng ô | vừa bị hạ | tinh lực | Trận, chiến lợi. | demo/he/dau_o.js:69 |
| 64 | Luyện nghề phụ (y / đan / rèn) | data-nghe | NGHE bật | hết lượt tháng | 30 tinh lực | Tăng bậc nghề. | demo/he/nghe_phu.js:90 |
| 65 | Suy xét dấu thủ lĩnh | data-kht | có giá suy | thiếu bạc | bạc | Đoán thông tin thủ lĩnh. | demo/he/khi_the.js:119 |
| 66 | Vật quý: khai, đổi kho thế lực, ra giá, bán | data-vq | có món chờ / kho / đấu giá | thiếu cống hiến, bạc | tinh lực, điểm, bạc | Lấy / bán vật quý. | demo/he/vat_quy.js:222 |

### Việc khác, Menu

| # | Nhãn nút | Mã na / hàm | Điều kiện hiện | Khoá và lý do | Giá | Hệ quả chính | file:dòng |
|---|---|---|---|---|---|---|---|
| 67 | Người tìm tới: tăng/giảm số chờ | data-hn | Menu | — | 0 | Cài đặt. | demo/ui/ngan_keo.js:70 |
| 68 | Lưu / Tải ô | data-sv, data-ld | Menu | — | 0 | Lưu ván. | demo/ui/ngan_keo.js:67 |
| 69 | Ván mới; Sửa vị trí vật; Giao diện cũ; «Đã chơi rồi» | #m_moi, #m_sua, ?ui=cu, #m_dachoi | Menu | — | 0 | Hệ thống / công cụ thử. | demo/ui/ngan_keo.js:68, demo/he/mo_dan.js:115 |

## 5. Đếm, trùng lặp, ghi chú

| Bảng | Số dòng |
|---|---|
| 1. Thông tin người chơi | 105 |
| 2. Thông tin NPC | 36 |
| 3. Hành động với NPC | 62 |
| 4. Hành động của người chơi | 69 |

Một dòng có thể gộp nhiều nút / trường cùng nhóm (vd truy sát gộp 15 mã), nên số nút thật lớn hơn số dòng.

### Trùng hoặc gần trùng
- **Đi săn cùng / đội:** «Rủ đi săn» (doi_san) · «Nhập đội / Săn cùng» (bản đồ ô) · nhận lời «rủ săn» (việc đã nhận) · «Xin đi cùng bí cảnh» (đoàn) · «Đi cùng tới» (tgo:cung).
- **Đi cùng / bảo vệ:** «Thuê hộ vệ đi cùng / ẩn» (hộp thoại) · thuê hộ viện, tuỳ tùng, hầu (Hồ sơ→Nhà).
- **Cùng tu / học:** «Thỉnh giáo sư phụ» · «Xin chỉ giáo» · «Song tu» · «Hẹn tháng sau» → «Cùng tu một buổi» · «Xin học y/đan/rèn».
- **Tăng hảo cảm bằng tiền:** «Biếu quà» · «Mời rượu» · «Xin lỗi» (bồi thường).
- **Lấy bạc / vật của NPC:** «Xin ít bạc» + 4 mức đề xuất · «Hạ mê dược» · «Đoạt vật».
- **Thân mật:** «Ngỏ lời kết đạo lữ» → «Cầu hôn» (hai bước, hai nơi trong khung nút).
- **Đánh:** «Ra tay» (dau) · «Đoạt» · các «Ra tay / Đánh trả» trong hộp đối mặt.
- **Săn (người chơi):** data-san (Thịt & đi săn) · data-sandoi (Đội săn) · data-nh (Tự kiếm) · data-dauo (thủ lĩnh ô).
- **Lấy vật tu hành (người chơi):** data-lay/doi (Tu hành) · data-bhm (chợ nút) · data-bhg (bảng huyện) · data-ndg (đấu giá) · data-vq (vật quý) · Trân Bảo Các / kho thế lực (bảng nơi chốn).
- **Luyện đan:** data-dtu (dan_tu) · data-nl (nhờ thầy lang) · ngăn «Chế tác» ở lò.
- **Thuê chỗ tu / ngủ:** data-phong (phòng tu) · thue_tro / thue_rieng · «Ở nhờ».
- **Thông tin lặp:** bạc (≥4 chỗ), khí huyết (thanh trên + Hồ sơ), khí vận (đầu Hồ sơ + Chỉ số), hảo cảm (♥ + tag thái độ trong cùng hộp), công/thủ (đầu Hồ sơ + Chỉ số), quan hệ (Hồ sơ→Quan hệ + Sổ tay «người»).

### Ngăn kéo mở từ nơi chốn (không tính vào 2 menu, nhưng dùng chung khung ngăn)
cpc «Bí tịch» (demo/ui/he_ui.js), che «Chế tác» / ct «Công thức» / vk «Mua binh khí» / bsp «Bán đồ» (demo/he/che_tac.js), tbc «Trân Bảo Các» (hanh_trang.js), tdn «Tu luyện dài ngày» (tu_dai.js), tlc «Trong thế lực» (the_luc_cv.js), nvb «Bảng nhiệm vụ» (nhiem_vu.js), dpm «mua thuốc đột phá» (dot_pha.js), hdc «bảng hành động nơi chốn» (hd_co.js). Hành động địa điểm (DD_ACT) không kiểm kê ở đây.

### Chưa có trong mã (không thấy chỗ hiện)
- Người chơi: **tính cách của chính mình** (chỉ có «thiên hạ nói bạn là…»), **chí hướng**, **chức vụ trong thế lực** ở Hồ sơ (chỉ ở ngăn «Trong thế lực» mở tại nơi), **tuổi / giới tính**, mục «độc» riêng (đan độc tính thành bị thương), «mệt» riêng (chỉ tâm trạng, tâm phiền, tinh lực).
- NPC: **không có màn xem chi tiết riêng** — tất cả nằm trong hộp thoại; không hiện tuổi, giới tính, chỉ số, tư chất, bạc, túi đồ, nhà (trừ bảng thăm nhà).
- Hành động: không có nút chủ động «Tỉ thí», «Truyền công cho NPC», «Giới thiệu», «Chiêu mộ», «Tặng vật trong túi», «Vay / cho vay» (tỉ thí, giới thiệu, cho vay chỉ xảy ra khi NPC tìm tới; vay chỉ có dạng «Xin ít bạc»).

### Giới hạn của bản kiểm kê
Chỉ đọc mã, không chạy game. file:dòng lấy tự động theo chuỗi đầu tiên khớp trong file (một số dòng trỏ tới đầu khối hàm). Điều kiện của các hộp đối mặt (S.ay) ghi tóm tắt, chưa đọc hết từng nhánh. Số CF là số tạm trong mã.

## Điều đáng chú ý (đọc trước khi thiết kế)
1. «Đạo tu» (nằm trong Sổ thiên cơ) là chỗ dồn khoảng 20 mục không liên quan (tu hành, ăn ở, đan, săn, chợ, đấu giá, tiền trang, góp vốn, hộ vệ, nghề, treo thưởng…), mỗi he/* bọc thêm DP.htmlDaoTu.
2. Nghi lỗi (suy từ mã, chưa chạy thử): demo/he/tu_hanh.js bọc DP.htmlDaoTu và chỉ giữ phần sau «<h3>Đột phá</h3>», trong khi demo/he/hap_thu.js chèn mục «Hấp thụ / lĩnh hội» TRƯỚC tiêu đề đó → mục này có thể không bao giờ hiện.
3. Hộp thoại NPC gắn nút theo 3 đường (chuỗi cố định, NM.nut bọc chồng, ~8 MutationObserver) nên thứ tự nút không kiểm soát được; người thân có thể thấy hơn 20 nút cùng lúc. Khi làm menu mới cần một sổ đăng ký hành động.
4. Lộ thông tin trái với cơ chế «quen mới biết»: quan hệ với người ở đây và đan trong người luôn thấy; Hồ sơ→Quan hệ cho vị trí NPC theo thời gian thực; nút «Bái sư» chỉ xuất hiện khi NPC hơn một đại cảnh giới (lộ cảnh giới dù đang «chưa rõ»).
5. Hồ sơ còn điều khiển thử lẫn trong giao diện chơi: ô chọn «Thành viên Triều Đình / Huyền Ảnh Vệ» đổi thế lực tức thì không điều kiện; dấu ấn hiện «Tag ẩn» bằng mã thô.
