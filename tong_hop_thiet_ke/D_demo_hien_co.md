# Kiểm kê demo hiện có (D:\Code\Game\demo\) — 2026-11-26

> **Bản cũ, giữ làm lịch sử.** Hiện trạng game: [CO-CHE-GAME.md](../CO-CHE-GAME.md).

Quy ước: **đủ** = vòng chơi trọn, có UI; **mỏng** = có logic nhưng ít nhánh/ít dữ liệu hoặc chỉ ghi nhật ký; **chỉ tên** = chỉ nhãn/log, không hệ quả.
Số dòng là dòng trong file (đã grep; có thể lệch vài dòng nếu file sửa tiếp). `CF` = bảng số tạm của từng file. Đầu mỗi file he/ ghi "MỌI SỐ LÀ TẠM".

## 0. Bố cục, thứ tự nạp, dữ liệu
- index.html:83–118 nạp: data.js → data_he.js → … → demo.js → he/canh_gioi → thuong → nv → ky_nang → hanh_dong → chien → mo_khoa → dot_pha → thong_mach → sinh_hoat → an_y → thi_truong → chan_dung.js → luu.js → start.js → ui/{khung,canh,hoi_thoai,ngan_keo,he_ui,tran_ui} → bot.js (chỉ khi ?bot=SEED).
- Kiến trúc: **script thường (không module), mọi thứ là biến/hàm toàn cục**. Các file he/* "vá" bằng cách bọc hàm đã có (monkey-patch). `ngayQua` bị bọc theo chuỗi demo.js:73 → TM (thong_mach.js ~34) → SH (sinh_hoat.js:83) → AY (an_y.js:164) → LUU (luu.js, tự lưu mỗi ngày). Bọc khác: `ddTroiGio` (TM hồi ngoài bản đồ), `battle` (DP.sauTran, TM tiên công), `finish` (DP.cong), `npcAct` (DP biết, AY 'ay:*'), `moPhong` (SH, DP), `DD_ACT[*].run` (DP.hanhDong, SH chán việc), `NV.max`, `NV.htmlChiSo`, `TT.yQuan`, `resolvePk`, `KN.chiGiao`, `DP.thu` (AY.dotPha), `render`/`log` (ui/khung.js:93–95).
- Dữ liệu `DATA` (data.js): nl_ten ban_do su_kien lap_lai chuoi_chung nguyen_lieu gia_base cuc_tinh thu_the_luc chuc_vu dia_diem dd_ten_khuon ten_tier khu_do_su_kien khuon_thon. **210 nút bản đồ** (T1 14, T2 30, T3 41, T4 92, KDB 10, VY 23), **312 cạnh**, **1148 sự kiện + 95 lặp lại + 26 chuỗi chung = TOAN 1269**, dia_diem đủ 210 khu. `DATA_HE` (data_he.js): canh_gioi(19 nấc) dai_canh_gioi mo_khoa ky_nang_khung ky_nang(**477**) vat_pham_tien_trinh dieu_kien_dot_pha cong_thuc nguyen_lieu nguyen_lieu_meta gia thu_cuoi nhan_tru_vat nghe_ngong giai_doan_1.
- NPC: 4/nút (trừ 23 vùng yêu thú) ≈ **~750 NPC** (taoNpc demo.js:98); +4 NPC mỗi khu ẩn mở (taoNpcNut :130).

## 1. Trạng thái toàn cục (S, NPCS, REL, R)
- `const R = {v:1}` + `rnd()` LCG (demo.js:4–7; `rint`, `pick` dùng rnd). Mọi logic dùng rnd toàn cục. Ngoại lệ: start.js:30 `Math.random` (chọn làng lúc vào ván); `danhThuan` nhận `opt.rnd` (chien.js:129; `danh()` luôn truyền rnd, :251); `taDich` dùng RNG riêng theo (tên, lv, độ khó) → dựng địch tất định; `NpcCD` RNG riêng theo (id, NPC_SEED, cdSeed); thị trường `hh()` hash theo NPC_SEED (thi_truong.js:27) — tất định theo ngày, không dùng rnd.
- `const S` khai báo demo.js:14: ngay nac mult node bac tui dau_an tag qh ch buff thuong pv su_kien khoa cd thanh_vien phe log tin viec npc npcMsg chan dang hp nc tl tam khi_van trang_thai_tg tab; thêm demo.js:119 `S.khu_an`, :441 `S.seen S.gio S.dd S.dd_lo`.
- `start.js go()` (:29–38) gán: node dd ngay nac bac tui log tin viec dang npc npcMsg fog seen mapAll zoomR vai nha doi vlog cho huong hero; tc kn kn_van kn_tu kn_thay kn_uu chuan_bi dp tac_nghen tinh_cach dp_ngay ay ay_last hang tt_tin tt_ngay chu_y them. `S.hero` = {id,cv,gioi,tuoi,cdSeed,cd}. Nạp thêm: NV.dam() tạo `tc`, `dp`, `kn`, `kn_van`, `kn_tu`.
- Trường khác dùng trong code (grep): `S.pv`(chỉ số vĩnh viễn ≤5%), `S.cd`(cooldown hành động/sự kiện), `S.khoa`(nhóm loại trừ sự kiện), `S._pk`(phục kích chờ), `S._thang/_thua`, `S._td/_tdNac`(AY), `S.lastLap`, `S.chet`, `S.huong`, `S.cho`(chợ NL đã mua trong ngày), `S.tt_ngay/tt_tin/hang`(thị trường), `S.vlog`(chán việc), `S.doi`(ngày đói), `S.chu_y/them`, `S.ay/ay_last/ay_dp`, `S.dp_ngay`, `S.tac_nghen`, `S.tinh_cach`, `S.nha`, `S.dd_lo`, `S.tab`, `S.ten`(hầu như không đặt).
- `NPCS` (mảng const) + `REL` (object const, khoá `relKey(a,b)` = "a|b" sắp tăng; giá trị 'ban|thu|thay_tro'). NPC = {id,ten,cv,k(thế lực),node,vo(người buôn),tinh[2],hc,th,bt,biet{viecId:true},ap{6},nen{6},hanh,c,qua,nac} + thêm khi chạy: gap, cy, ng, tm, han, ay_d, ay_loc, __loc/__ln, gioi, tuoi, cd{spec,lui,role}, cdSeed.
- Biến toàn cục ngoài S: `window.NPC_SEED`, `window.TEN_USED` (Set), `SH.mp` (trạng thái mô phỏng đang chạy, chứa hàm), `SH._b`, `TM._tc/hoiNgoai`, `DP._ay`, `DP.ui`, `UI.st` (trạng thái giao diện: ngan, bando, evAn, cpc, dpm, mph, mpn…).

## 2. Nhân vật, chỉ số, tư chất — **đủ (số tạm)**
- he/nv.js (P1): `NV.goc(n)` chỉ số gốc theo nấc; `NV.boi(n)` bước nhảy `BUOC {tieu:1.2, dai:1.6}`; khí huyết 290×b, tấn công 32×b, phòng ngự 18×b; nội công 100+40n, thể lực 100+6n, thức hải 80+25n, tốc độ/hội tâm 10+3n, chính xác 60+6n. `NV.max(k)` (thay `mx`, demo.js:15), `NV.chiSo()` (thể lực/tâm lực ≥60% không giảm, cạn còn 75%), `atk()/def()` (demo.js:17–18) nhân thương/buff. Tư chất `S.tc`: 10 nguyên tố + 7 binh khí + 2 nghề (dan, ren_duc), 0–100, trần `30+4×nấc`; gốc theo xuất thân `GOC_XUAT_THAN` (chỉ Thợ rèn); mức thấp/vừa/cao = 10/30/55.
- Số tạm: nv.js (BUOC, công thức goc, MUC), DATA_HE.canh_gioi.
- Mỏng: **1 xuất thân chơi được** (start.js: tho_ren ok; 3 cái "Sắp có"); không trang bị, không tuổi/thọ nguyên; `khi_van` chỉ là số 0–100 (ảnh hưởng chí mạng + vận may sự kiện).

## 3. Thương tích & y quán — **đủ**
- he/thuong.js (P2): `TT.cur/bac/heSo/nang/sauTran/giaYq/gioYq/yQuan/chet` — 3 bậc (−20/−30/−50% mọi chỉ số chiến đấu), 7 ngày/bậc, đại thương chồng +3,5 ngày, >30 ngày chết (`S.chet`, overlay DOM). `S.thuong` ≤1 mục {bac,het}.
- CF: `GIAM`, `YQ_GIO {1h,4h}`, `YQ_GIA {0.005,0.015,0.04}×gia_base[dải]` (thuong.js:7–8). Sau trận HP<20% hp tối đa hiệu dụng → lên bậc (`TT.sauTran`, từ `battle`).
- Cách chữa: hành động `chua` + `TT.yQuan()`; thuốc cầm máu (`dung`, hồi 30%); NPC 'nho'; hướng `nghi_duong`; `giam_thuong_the` trong `ap()`. NPC chỉ có `bt` (đếm ngược ngày).

## 4. Kĩ năng: học / lắp / tu luyện tầng — **đủ (sâu nhất demo)**
- he/ky_nang.js (P3): 477 kĩ năng; loại vo_ki / cong_phap / tam_phap; phẩm ha/trung/thuong/cuc/than ↔ màu; `S.kn={id:{tang,td,ngay,nguon}}`, `S.kn_van[]` (đang vận), `S.kn_tu` (chú tâm), `S.kn_uu[]` (ưu tiên trận), `S.kn_thay{npcId:ngày}`.
- Hàm: `KN.lyDoKhongHoc :29`, `hoc :41`, `van :48` (cần ô trống theo MK), `tu(id,gio,cach,ddId) :63` (tầng 100%; hợp nơi ×1.5; hợp cách ×1.2; thầy chỉ ×1.5), `hang :79` (Công Pháp Các theo vùng/thế lực/địa tầng), `tanThu :86` (trưởng thôn 4 bí kíp), `mua :97`, `chiGiao(p) :112` (thầy NPC truyền, cần thái độ tin cẩn/thân thiện), bị động: `heSoTang` (cấp số nhân 0,4→1), `heSoCanhGioi`, `thucHai` (loãng khi quá tải), `xungKhac` + tẩu hoả nhập ma (CHIEN.CF.tauHoa 0.06).
- CF: `HE_SO_GIA 0.05`, `TRAN_TANG {T4:5,T3:8,T2:11,T1:15,KDB:19}`, `chiPhi=trong_so×(40+8×nấc)`, công thức `g=gio×5×…` (hằng số nằm lẫn trong hàm).
- he/hanh_dong.js: ghi đè DD_ACT luyen/hoc; thêm `cpc_tt, cpc, cpc_vq, tap`.
- Mỏng: không sách tiêu hao/quên; thầy truyền 1 lần/thầy; **nghề dan/ren_duc chỉ là điểm tư chất, không luyện đan/rèn thật** (rèn = đổi ra bạc, xem 11).

## 5. Chiến đấu mô hình E (thời gian thực) — **đủ, có lõi thuần**
- he/chien.js (P4, 258 dòng): CF :6 (dichGoc 0.9, cdA 2.5, cdB 1, gcd 0.2, thuongHs 0.5, hpTran [[1,1.6],[4,2],[5,5.4],[6,6],[99,6.6]], chiMang 1.5, khacManh 1.3, nguong 0.35, `bac` theo độ khó de/vua/kho/rat_kho, `tm` Thông Mạch…).
- `taNguoiChoi(opt) :59` (từ S: NV.chiSo, kn_van/kn_uu → 1 võ kĩ + công pháp + tâm pháp); `taDich(opt) :71` (theo `lv`, độ khó, thế lực; kĩ năng đúng dải đại cảnh giới; yêu thú = 1 "Đòn thú" theo hệ); **`danhThuan(ta,dich,opt) :128` hàm thuần** (clone đấu thủ, nhận `opt.rnd`, không đụng S/log/DOM; tick dt 0.05 s, tối đa 90 s; hồi chiêu, trạng thái xấu, khắc hệ, chí mạng, Chu Thiên, ngoại vật, thu liễm); `danh(opt) :247` ghi kết quả về S (hp, vật phẩm, thuần thục qua KN.tu tắt log).
- `battle(kho,ten,lv,o)` (demo.js:316): tính nấc địch, gọi CHIEN.danh, mất ẩn thân khi thua, `TT.sauTran`, đặt `S._thang/_thua`; trả {win, lg, lv, ten, en, kq}. Còn nhánh dự phòng cũ (khi không có CHIEN).
- UI: ui/tran_ui.js (chỉ **phát lại** `kq.nhip` theo giây ×1/×2/×4; trận đã quyết xong tức thì), ngăn "cbt" (kn_uu, thu liễm, 4 ô ngoại vật, ngưỡng) → `S.chuan_bi`.
- Mỏng: chỉ **1 đấu 1**; địch không tiến theo thời gian; không chạy/đầu hàng giữa trận, không đội hình; NPC–NPC đánh nhau trong mô phỏng chỉ là `bt = rint(3,6)` ngẫu nhiên (npcXH) — **không dùng CHIEN**.

## 6. Đột phá, mở khoá đại cảnh giới, Thông Mạch
- he/mo_khoa.js (M1): `MK.BANG[d]`, d=0..6 (đại cảnh giới): số ô vo_ki/ngoai_cong/cong_phap/tam_phap, ngoại vật, có nội lực (vd đại 2 Nội Tức: cong_phap 2, tam_phap 1, nội lực bật). Đại 4–6 chỉ có số ô + mô tả "(sắp có)": Thế, Uy Áp, điều tức, dung hợp, Võ Ý, Cảm Thiên, Vạn Pháp Quy Tông → **chỉ tên**. `MK.nhom/oTrong/dung/diTru/html`. Luật học theo đại cảnh giới nằm trong `KN.lyDoKhongHoc`.
- he/dot_pha.js (P5): `S.dp={td,biet,hv,npc}`. Tiến độ `DP.cong(g)` (nhân `heSoCham=1/(1+0.15×(nấc−1))`); nguồn: tu luyện/luyện tập/nghe giảng +6 (×1.5 đúng nơi chọn), việc +4 (chỉ nấc 3 + lò rèn), trận thắng +4×(1+chênh nấc)/thua +1, hoàn tất sự kiện +3. Cổng `DP.chan()` (td=100, không thương, thức hải không quá tải, không trong sự kiện, nấc 5 cần tâm pháp). `DP.tiLe(dan)` (nền [[4,.75],[7,.55],[11,.4],[99,.3]], −10% sang đại mới, +15%/món thuốc ≤2, +10% đúng nơi, +4%×hiểu, tư chất, −15% tắc nghẽn; kẹp 5%…95%/90%). `DP.thu(dan)`: thành → lên nấc, hồi đầy, reset dp; bại → mất 30–60% tiến độ, TT.nang, TM.tacNghen. Mua thuốc `DP.hangThuoc/mua` (hành động `dp_mua`). Sổ thiên cơ `htmlDaoTu` nói rõ theo mức `biet` 0–3 (hỏi thầy, mua tin, NPC nấc cao, mô phỏng ≥7 ngày). Điều kiện từng nấc: `DATA_HE.dieu_kien_dot_pha`.
- he/thong_mach.js (M3): đại 3 (nấc 8–11): Chu Thiên trong trận (chien.js CF.tm) + hồi ngoài bản đồ mỗi giờ (hoiKh 0.03, hoiNc 0.06); Linh Giác `CHIEN.lgNac` (+né, +hội tâm, tối đa 60% phát hiện phục kích → `tienCong`); tắc nghẽn kinh mạch (nấc đích ≥8, xs 0.5, 3 ngày, NC tối đa −20%, đột phá −15%, y quán 0.015×base).
- Mỏng: đại ≥4 chỉ số ô; `dotPha()` dev (demo.js:420; nút chỉ hiện với ?dev=1/?dp=1). **NPC không đột phá** (`p.nac` cố định 3+(ni%9)).

## 7. NPC — vừa (NPC không phát triển)
- Tạo: `taoNpc(seed) :98` (4 NPC/nút: 3 người có thế lực theo `n.the_luc[j%…]` + 1 người buôn `vo`; tên KHO_TEN :83 theo quốc gia; chức vụ từ `DATA.chuc_vu[k]`); `taoNpcNut :130` cho khu ẩn. `taoNpc(1)` gọi lúc nạp (seed cố định 1).
- Tính cách `TINH` (:92): chinh_truc tham_lam nhat_gan trong_nghia da_nghi hieu_chien nhan_tu to_mo… (2 tag/NPC; người chơi cũng có `S.tinh_cach` 2 tag). Quan hệ `REL_T` {ban, thu, thay_tro, dong_lieu, xa_la}: gán cặp (theo nút) lúc tạo; `relOf :149` dự phòng đồng liêu (cùng thế lực)/xa lạ. `npcXH :178` mỗi ngày mỗi nút 40% 1 cặp tương tác (thù→cãi/ẩu đả + bt; bạn→chăm sóc; thầy trò→chỉ điểm; xa lạ→30% làm bạn/xích mích) → tin `ghiTin :177` (tin nút khác chỉ 20% vào S.tin).
- `npcSim :193` (mỗi `ngayQua`): mỗi NPC chọn 1 trong 6 hành động {lam_viec,tu_luyen,di_cho,tuan_tra,nghi,di_lai} theo `nen` + `ap` (áp lực +0.12×nền, mất 60% khi làm) + ngẫu nhiên; `di_lai` → 50% sang nút kề (đổi `p.node`, tin 30%). **Hành động chỉ là nhãn `p.hanh` + đếm `p.c`, không hệ quả kinh tế/sức mạnh** (trừ `tuan_tra` cho chặn đường, `nghi` khi bt). `npcLoc(p)` (nen.js:69): vị trí trong khu cố định theo chức vụ, không theo giờ.
- Thông tin & nhận ra: `themViec(v) :150` ghi **việc** người chơi làm (`S.viec`, v.cuc ∈ nhan_hau/tan_nhan/phuc_tap/xong/bo; v.an = ẩn thân thì không ai biết); NPC cùng nút biết ngay (`p.biet`); `tinLan :151` mỗi ngày: cùng thế lực 6%, hàng xóm biết 8%, trên 20 việc gần nhất. `nhanRaNpc :157`, `diemNpc :156` (nhân hậu/tàn nhẫn theo tính `W :155`).
- Hảo cảm → thái độ: `hcEff(p) :158` = p.hc − p.th + 2×(q.hc − q.th thế lực) + 8 nếu thành viên + 8×diemNpc (nếu không ẩn thân); `thaiDo :159`: ≥30 tin cẩn, ≥10 thân thiện, >−10 trung lập, >−30 lạnh nhạt, còn lại thù địch. `loiChao :161`. `npcAct(id,a) :207`: chao, chuyen, qua (biếu bạc), nho (chữa/thuốc), xin_loi, dau (đánh NPC, thù lan sang bạn bè), mua (người buôn); thêm 'chi_giao' (ui/he_ui.js:60), 'ay:*' (AY). `chanDuong :233`: lính tuần tra (thù ≤ −20 + nhận ra) chặn đường. `ddQuen`: cần NPC thân thiện để dò nơi kín.
- Mỏng: NPC **không có túi/bạc/kĩ năng thật** (chỉ `nac` để tính cấp khi đấu; thầy truyền lấy từ `KN.cuaNpc` tất định theo id); không chết/già; không nghề thật; không nhớ hội thoại; quan hệ NPC–NPC chỉ 5 nhãn; hảo cảm chỉ một chiều NPC→người chơi.

## 8. Thế lực — **mỏng**
- `S.qh[k]={hc,th}` (k ∈ DATA.thu_the_luc; qua `ap('doi_quan_he')`, đấu tập thắng +1, nộp phạt, đánh NPC +2 th, mô phỏng tăng th), `S.ch[k]` cống hiến, `S.thanh_vien[k]=true`, `S.phe`. Gia nhập: hành động `gia_nhap` (th<10, hc≥2 hoặc có người quen). Quyền vào địa điểm: `ddQuyen :449` ('cong_khai|thu_han|canh_gioi|thanh_vien|chuc_vu|tra_phi|quen|khong_gioi_han'; `chuc_vu` luôn false). `hcEff` cộng 2×(hc−th thế lực). Danh tiếng `repScore :411` từ dấu ấn.
- **Không có mô phỏng thế lực**: không tài sản, quân, quan hệ giữa thế lực, chiến tranh; `ap('tach_the_luc'|'doi_trang_thai_the_luc'|'doi_trang_thai_the_gioi')` **chỉ ghi nhật ký**. Không chức vụ, nhiệm vụ lặp, bổng lộc, trục xuất.

## 9. Sự kiện — **đủ khung, nhiều nội dung (1269)**
- Chọn: `eligible(ev,kich,ctx) :249` (kích hoạt `vao_khu|duong_di|moi_ngay|dang_bi_thuong|vao_dia_diem`; nấc [min,max]; khu (quốc gia, loại nút, địa tầng, môi trường, lĩnh vực thế lực, vùng yêu thú, `khu_demo`); `dd_vao`/`dd_loai`; thành viên; `nhom_loai_tru`; `dieu_kien_chi_so` qua `dkChiSo :238`; lặp lại cách ≥2 ngày, không xảy ra trong nhà). `thuTrigger(kich) :281`: xác suất `min(0.9, xac_suat×S.mult)×0.5`/sự kiện, **bốc tối đa 1 sự kiện/lần**. `S.mult` mặc định 6.
- Chạy: `startEvent :291`, `stepOf :299`; bước: lua_chon, nop_vat, chien_dau, den_vi_tri, cho, mo_khu, ket_thuc (+`nhanh`, `__lap` cho lặp lại có `ket_qua` cố định/lựa chọn); `tiep :315`; `finish :300` (thưởng, tag ẩn `ky_uc:<mau>`, `themViec` cuc 'xong', cooldown ≥12 ngày cho lặp lại); `bo :305` (bỏ giữa chừng: hoàn tác hảo cảm do sự kiện cấp, th +1…3, cooldown 30 ngày); `chay(opt) :333` (vận may: p = cơ sở + 0.004×khí vận + hỗ trợ×(nấc×3), kẹp 5–95%); `tuaNhanh :384` (dừng ở lựa chọn / thiếu vật phẩm / thua trận / máu thấp).
- Hiệu ứng `ap(t) :27`: ~33 loại (hoi, giam_thuong_the, tang_vinh_vien(trần 5%), buff/debuff, tru, nguyen_lieu*, vat_pham, tru_bac, bac_theo_dai, tu_chat, tiet_lo_tin, cong_hien, doi_quan_he, dau_an, thuong_tich, mat_vat, mat_an_than, phuc_kich, gia_nhap, chon_phe, hoc_than_cong, tag…). **Chỉ ghi nhật ký**: hao_cam, de_nghi_chuc_vu, ke_vi, quyen_sinh_sat, tach_the_luc, doi_trang_thai_*, hoc_cong_thuc, thu_cuoi, nhan_tru_vat, mo_chuoi_cao, cong_diem_then.
- Khu do sự kiện sinh: `taoKhuAn(seed) :120` dự trữ từ đầu (tất định theo seed), `moKhu(id) :139` (bước `mo_khu`): **sửa DATA.ban_do.nut/canh, DATA.dia_diem, NODE, ADJ, tạo NPC mới**. Dấu ấn `S.dau_an`, tag ẩn `S.tag`, trạng thái `S.su_kien{id:{trang_thai,ngay}}`.
- Hộp thoại: ui/hoi_thoai.js (`renderEv` demo.js:345 dựng HTML, UI chuyển vào hộp). Mô phỏng người chơi "Theo sự kiện" dùng `SH.evNgay :184` + `chonLC` theo tính cách.
- Mỏng: sự kiện chỉ do **người chơi** vào khu/ngày qua kích hoạt (không do NPC/thế giới sinh); không gắn trạng thái thế giới (3 loại "thế giới đổi" chỉ log).

## 10. Địa điểm & hành động (DD_ACT)
- Khu trong nút: `DATA.dia_diem[node] = {khuon, dia_diem[], canh[]}`; địa điểm {id,ten,nhom(dv/cq/tl/tu/ct/dc/hd),hien('an'=nơi kín),quyen_vao,gio,npc,vai}; `ddPath` (Dijkstra giờ), `ddTroiGio(h) :472` (giờ trong ngày S.gio 0–24; qua ngày gọi ngayQua + thử sự kiện `moi_ngay`), `ddDi :476`, `ddDoHoi :485` (lộ nơi kín, cần người quen), `ddChay(k) :561` (cooldown `cd` theo ngày/địa điểm trong `S.cd`).
- **DD_ACT hiện có (k)**: demo.js — `chua, nghi, mua, tin, hoc, luyen, dau, viec, phat, gia_nhap, lo, ngoai, tham_hiem`; he/hanh_dong.js — `cpc_tt, cpc, cpc_vq, tap`; dot_pha.js — `dp_mua`; sinh_hoat.js — `nghi_nha, luyen_nha, mua_duoc, mua_khoang, mua_khoang3, ban_nl, ren`; thi_truong.js — `tt_mua_gao/sat/thuoc/muoi, tt_ban_gao/sat/thuoc/muoi, tt_hoi`. (`hoc`, `luyen` bị hanh_dong.js ghi đè run; DP bọc luyen/tap/hoc/viec; SH bọc chán việc; TTR bọc `tin`.) Ngoài DD_ACT: đi tới nút kề (`di`), nghỉ ngày, y quán, dùng thuốc.
- `viec` = làm công (base×0.04 bạc, hảo cảm thế lực +1, cống hiến); `dau` = đấu tập; `ngoai`/`tham_hiem` = đánh thú + nhặt NL (`ddLoot`); `lo` = thuê lò (đổi thẳng 2 thuốc cầm máu). Chủ yếu **một công thức cho mọi nơi cùng loại**, ít khác biệt theo nơi/NPC.

## 11. Kinh tế — **mỏng đến vừa**
- Tiền `S.bac` (một loại); `S.tui{tên:số}` (vật phẩm theo **tên chuỗi**, không id/thuộc tính/phẩm). Giá chuẩn `DATA.gia_base[dải 1–5]` (`dai(n)`: nấc 1–4=1, 5–7=2, 8–11=3, 12–15=4, 16+=5); mọi giá = hệ số × gia_base: `quaGia()=max(10, base×0.002)` (demo.js:205), `ddPhi=base×0.001`, thuốc cầm máu `0.01×base+5`, y quán 0.005/0.015/0.04, bí tịch `0.05×BASE×màu`.
- Ăn ở (sinh_hoat.js CF.an 0.003×base/ngày, ≥2; ở nhà ×0.5; thuê phòng ×2; đói ≥2 ngày mất 6% HP/ngày): `SH.sinhHoat :71`, gắn vào ngayQua **trừ khi đang mô phỏng** (khi mô phỏng tính phí 1 lần `SH.phi` = quaGia×6×(1+0.12×(nấc−1))).
- Việc làm & chán việc: `SH.met(k)` = max(0.35, 1 − 0.15×số lần trong 5 ngày), bọc mọi hành động có lãi; `S.vlog`.
- Chợ nguyên liệu: `SH.chao/mua/ban` (giá = base×0.006×(0.85–1.15 theo hash ngày)×`heSoGia`(1+0.1×chú ý/60), tối đa 6 món/loại/ngày, bán lại 55%); rèn `SH.ren` (2 khoáng → base×0.055 bạc, thợ rèn ×1, người khác ×0.6) — **bán thẳng ra bạc, không có thành phẩm**.
- Thị trường đầu cơ `TTR` (thi_truong.js): 4 hàng (gạo, sắt thô, dược thảo khô, muối); sóng giá theo quốc gia + chu kỳ 26 ngày (`TTR.song`, hash theo NPC_SEED ⇒ tất định theo ngày); nhiễu ±12% + sốc; chênh mua–bán 8%; trượt giá 0.6%/đv; kho 80 (nhà 300); tin giá qua nghe ngóng/quán (`TTR.tinGia`); lãi đậm → AY (thèm muốn), lãi đúng tin → nghi ngờ; mua gom → chú ý. `S.hang{id:{n,von}}`.
- Mỏng: giá/cung **không phụ thuộc NPC hay thế giới**; không NPC buôn thật; không thuế/nợ/cửa hiệu sở hữu; một loại tiền.

## 12. Mô phỏng (SH) & thế giới chạy
- **Thế giới chạy trong `ngayQua(n)`**: `npcSim` + `npcXH` + `tinLan`, `SH.sinhHoat`, `AY.ngay`, TM (tắc nghẽn), buff/thương hết hạn, hồi sinh lực. Không có: thời tiết, mùa, thị trường theo NPC, sự kiện thế giới, thế lực hành động. Chạy **thời gian thật, tại chỗ trên S/NPCS/REL/DATA thật**.
- `SH.bat(n,hid) :212 → SH.ngay(st) :245 (1 ngày/lần) → SH.xong(st) :262`: nhân vật tự chạy hướng đã chọn n ngày (≤120, "đến khi gục"). HUONG (sinh_hoat.js:129): tu_luyen, hai_thuoc, hoc_vo, nghi_duong, nghe_ngong, giao_du + đặc biệt su_kien, bi_canh; `SH.chonViec :163` (nền tính cách + tagManh hướng + chán + ngẫu nhiên − đang thương). Áp lực: khí vận tụt parabol theo độ sâu `SH.sau = 14+4×đại` (`SH.apLuc :227`, CF pmaxA 36/pmaxB 3), tăng chú ý, **phục kích** (xs 0.004 + 0.07f² + chú ý + thù hận) đánh bằng `battle`, thua → chết/thoát (0.3+0.35f); hết kì **bạc kiếm được không mang ra** (`st.bacBo`). Nhật ký đệm bằng **thay `window.log`** (`ghiBuf/traLog`).
- UI: `SH.chayDong :320` chạy animation `setTimeout` (overlay u-sim; ngày chạy thật, có nhanh/bỏ qua); `SH.chay` chạy tức thì (bot/DEMO); báo cáo `SH.bao()`/`SH.html`. `moPhong` gốc (demo.js:413) bị SH ghi đè.
- Mỏng: **không có bản sao thế giới** để "chạy thử"/xem trước (mọi mô phỏng áp thật, chỉ khác phí/giới hạn); NPC không chạy cùng luật với người chơi.

## 13. Ác ý (AY) — **vừa**
- he/an_y.js: 4 giá trị ẩn/NPC: cy (chú ý), ng (nghi ngờ), tm (thèm muốn), th (thù hận, vốn có); tổng người chơi `S.chu_y`, `S.them`. Nguồn: đột phá nhanh hơn kì vọng `6+3n` ngày (`AY.dotPha :54`, +0.35 nếu sang đại mới), tích luỹ nhích >30/ngày, mua gom/lãi đậm (TTR), `SH.chuY/them`. `AY.lanTruyen :37` cộng cho người quanh vùng (cùng nút; nút kề nếu từng gặp) nhân theo tính cách NPC. `AY.chon :91` mỗi ngày chọn NPC vượt ngưỡng (them 35, nghi 40, chu_y 40, thù 28; xs ≤0.25) → `AY.mo` mở hội thoại (4 loại: đòi chia, dò xét, thách đấu, trả thù/thuê người); `AY.giai(k)` giải (đưa bạc, giấu giếm, ra tay = `battle`…); trong mô phỏng `AY.tuChon` tự chọn theo tính cách. Hao ngày: cy 1.5, ng 1, tm 1.
- Mỏng: chỉ nhắm **người chơi** (NPC không ác ý nhau); không truy nã/hội đồng; thù lan thế lực chỉ qua `thOf` (nửa thù thế lực).

## 14. Thông tin / tin đồn — **mỏng**
- `S.tin[]` (chuỗi, ≤40): nguồn `ghiTin` (NPC xích mích, nút khác 20%), `TTR.tinGia` (tin giá thật, sai lệch ≤2 ngày), `tin` (mua tin: lộ nơi kín hoặc tả 1 NPC), `ap('tiet_lo_tin')`, trò chuyện NPC. `S.tt_tin` có cấu trúc (hàng, vùng, ngày, tăng/giảm, %). Tin chung là **chuỗi chữ, không cấu trúc/độ tin cậy/lan theo người**; việc người chơi làm lan qua `p.biet` (mục 7) là hệ thông tin có cấu trúc duy nhất. Linh Giác "lộ tin ẩn" còn TODO (thong_mach.js ~66).

## 15. Bản đồ, di chuyển, sương mù
- `DATA.ban_do.nut` {id,ten,x,y,tier,loai,quoc_gia,the_luc[],moi_truong[],…} + `canh` {a,b,km}; `NODE`, `ADJ` (demo.js:8–9). `di(to) :400`: ngày = max(1, round(km/80)); mỗi ngày qua chạy cả thế giới; thử `duong_di`/`vao_khu`; `nhanRa :406` (vùng yêu thú: khuyến nghị nấc; danh tiếng); `chanDuong`. Sương mù `S.fog/S.seen/S.mapAll/S.zoomR` (drawMap :422 + ui bản đồ): chỉ nút đã đi sáng. Vùng yêu thú VY có `loai_thu`, `nac_khuyen_nghi`, `bac`.
- Mỏng: không đoạn đường nhiều ngày có sự kiện giữa đường riêng (chỉ `duong_di` một lần), không phương tiện, thú cưỡi (`ap('thu_cuoi')` chỉ log), không thời tiết.

## 16. Lưu / tải
- luu.js: key `thanhha_dd_save_<slot>` (auto, 1, 2; bot dùng tiền tố riêng); `snap()` = `{v:1, t, ngay, node, R:R.v, seed:NPC_SEED, S, NPCS, REL, TEN:[TEN_USED], khu:[khu ẩn đã mở + DATA.dia_diem], khuCanh}` → **JSON.stringify trực tiếp S/NPCS/REL** (⇒ trạng thái tuần tự hoá JSON được). `load()` xoá hết key của S/REL, `Object.assign`, `NPCS.length=0` + push, `R.v=`, `TEN_USED=new Set`, nối lại `S.dang.ev` bằng `TOAN.find(id)`, dựng lại khu ẩn vào DATA/NODE/ADJ, `SH.bomNha()`, `render()`. Tự lưu mỗi lần qua ngày (bọc ngayQua). Khác phiên bản (v) → bỏ, không migrate; `NV.dam()` vá trường mới cho save cũ. Dung lượng chưa đo (UI báo MB; ước 0,5–1 MB vì ~750 NPC + `cd`).

## 17. Giao diện point&click
- ui/khung.js (khung 16:9, thanh trạng thái, toast, phím tắt; ghi đè `render` → `UI.ve()`+`renderEv`, `log` → toast), ui/canh.js (3 cấp cảnh: khu → bên trong nền + vật tương tác `anh_nen/vat.json` + NPC faceless; bản đồ thế giới lớp phủ), ui/hoi_thoai.js (hộp thoại VN: NPC `S.npc`, sự kiện `S.dang`, chữ hiện dần), ui/ngan_keo.js (ngăn kéo: Hồ sơ [chỉ số, tư chất, cảnh giới/mở khoá, kĩ năng], Túi, Sổ thiên cơ [nhật ký, tin, dấu ấn, quan hệ, đạo tu], Mô phỏng, Menu), ui/he_ui.js (ngăn Kĩ năng K, Công Pháp Các, "Xin chỉ giáo"), ui/tran_ui.js (màn trận, ngăn chuẩn bị). Trạng thái giao diện ở `UI.st` (không nằm trong S, không lưu). Còn UI cũ `?ui=cu` (DOM #hd,#st,#here,#pn,#sim…).
- Với mô phỏng ngầm: **logic gọi `render()` ở nhiều chỗ** (startEvent/finish/bo/tiep/npcAct/ddChay/ddDi/di/TT.yQuan/DP.thu/KN.chiGiao…); `log()` cũng gọi toast DOM; `TT.chet` tạo overlay DOM; `LUU.save` chạm localStorage (qua ngayQua bọc).

## 18. Bot
- bot.js (112 dòng; chỉ khi `?bot=SEED&buoc=1500&ngay=120&kieu=khon|ngau&dp=0|1&tre=`): bấm nút thật trên DOM (chỉ nút nhìn thấy/không bị che), `boc()` đếm `battle/startEvent/finish/bo/di/nghi/chay/TT.nang…`, ghi lỗi JS/ảnh hỏng/kẹt màn/NaN, số liệu độ khó (thắng–thua theo nấc, thương, sự kiện, bạc nguồn) → `window.BOT_KQ` + localStorage `bot_kq_<seed>`; thay `setTimeout` bằng MessageChannel để tab ẩn không bị hãm; save riêng. Báo cáo: BAO-CAO-BOT-2026-11-25.md, BAO-CAO-LOI-2026-11-26.md. **Là bot UI (cần DOM), không phải bot "headless" gọi hàm logic.**

## 19. Nhân bản trạng thái cho mô phỏng chạy trên BẢN SAO thế giới
**Dữ liệu trạng thái gần như thuần JSON** (save/load đã chứng minh). Nhưng **kiến trúc là singleton toàn cục**: không tạo được "thêm một thế giới song song" nếu không sửa; chỉ làm được **chụp–chạy–khôi phục** (snapshot/restore) trong cùng vùng nhớ, hoặc chạy ở trang/iframe riêng. Cản trở cụ thể:

1. **S, NPCS, REL là `const` toàn cục** (demo.js:14, 96); mọi file gọi thẳng `S.…`/`NPCS`, không có tham số "thế giới". Muốn chạy trên bản sao: (a) swap nội dung tại chỗ như `LUU.load` (xoá key + `Object.assign`; NPCS.length=0 + push), chạy xong chép lại bản gốc; (b) tách hàm nhận `W` (sửa lớn); (c) mỗi mô phỏng một iframe riêng. **Web Worker không được**: demo.js, start.js, luu.js, ui/*, ghep.js đụng `document` lúc nạp (demo.js cuối file gọi `render()`) → cần "bản headless" (bỏ ui/*, chan_dung, start, luu, bot; stub `$`, `render`, `UI`).
2. **`rnd()` dùng `R.v` toàn cục** (LCG tất định nhưng chung cho mọi thứ): chạy mô phỏng làm lệch dòng ngẫu nhiên thật → phải lưu/khôi phục `R.v` (luu.js đã làm) hoặc có `R` riêng cho bản sao. Ngoài rnd: `start.js:30 Math.random`; `danhThuan` mặc định `Math.random` (chỉ khi không truyền rnd; `danh()` luôn truyền).
3. **`DATA` bị sửa lúc chạy** (không bất biến): `moKhu` push vào `DATA.ban_do.nut/canh`, `DATA.dia_diem[id]`, `NODE`, `ADJ`, `S.khu_an` (demo.js:139); `SH.bomNha()` thêm địa điểm 'Lò rèn của bạn', 'Nhà riêng', bãi tập… vào `DATA.dia_diem[S.nha].dia_diem` (có chốt id, idempotent) và `SH.bomDuLieu` (cờ `SH._b`). Bản sao phải dựng lại "khu ẩn đã mở" như luu.js (`khu`, `khuCanh`); nếu cùng DATA, mở khu ở bản sao sẽ rò sang thật.
4. **Sự kiện bị đột biến**: `startEvent` làm `Object.assign(ev, {qh_gan:[], tien_do:0})` lên **chính đối tượng trong TOAN/DATA** và `S.dang.ev` giữ tham chiếu đó (demo.js:293) ⇒ clone JSON của `S.dang.ev` là bản rời (load phải nối lại bằng `TOAN.find`), còn nếu giữ tham chiếu thì mô phỏng trên bản sao sửa dữ liệu gốc. Nên đổi `S.dang.ev` thành id + trạng thái riêng (qh_gan, tien_do nằm trong S.dang).
5. **Hàm/DOM trong trạng thái**: S **không** chứa hàm/DOM (đã kiểm: `S.ay.opts` = mảng {id,nhan,sub}; `S.dang.bat` = kết quả trận dữ liệu; `S.huong` là id chuỗi). NPC chỉ chứa dữ liệu (kể cả `cd`, `__loc`). **Trạng thái nằm ngoài S**: `SH.mp` (đang mô phỏng; chứa `st.log0` là hàm và `st.h` là đối tượng HUONG có hàm), `window.log` bị thay lúc mô phỏng, `window.TEN_USED` (Set), `window.NPC_SEED`, `DP.ui`, `UI.st`, `TM._tc/hoiNgoai`, báo cáo `bao`. `CHIEN/KN/DP/TT/MK` là tĩnh, không giữ trạng thái ván. Chỉ cần chụp: S, NPCS, REL, R.v, NPC_SEED, TEN_USED, khu ẩn (+ SH.mp nếu đang chạy).
6. **Tác dụng phụ**: `render()`+`log()` (toast DOM) gọi khắp nơi; `TT.chet()` dựng overlay DOM; ngayQua bọc `LUU.save('auto')` (ghi localStorage mỗi ngày) ⇒ mô phỏng ngầm sẽ **ghi đè ô tự lưu** nếu không gỡ; `log` đẩy vào `S.log` (≤160 dòng, nhẹ). Tắt được bằng `window.render=()=>{}`, `window.log=()=>{}`, gỡ bọc LUU; vì bọc chồng nhau nên cần một cờ "headless" đặt từ trước khi nạp.
7. **Chuỗi bọc theo thứ tự nạp**: `const nq = window.ngayQua; window.ngayQua = ngayQua = function…` (TM→SH→AY→LUU); AY kiểm `SH.mp` để biết đang mô phỏng (bản sao chạy "như mô phỏng" thì `SH.mp` phải bật hoặc thay bằng cờ khác).
8. **Chi phí**: ~750 NPC (biet, ap, nen, cd…) + `S.viec`/`S.log`/`S.tin` ⇒ snapshot vài trăm KB–1 MB; clone JSON ổn cho vài chục bản; DATA (3,7 MB) + DATA_HE dùng chung chỉ đọc (trừ mục 3–4). `npcSim` mỗi ngày O(NPC); `tinLan` O(NPC×20) + quét cùng nút; `npcLoc` có cache `__loc`.
9. **Hàm thuần dùng ngay**: `CHIEN.danhThuan`, `CHIEN.taDich`, `TTR.gia/heSo/song`, `NV.goc(n)`, `KN.heSoTang`. Phần còn lại đọc/ghi `S` trực tiếp (không thuần).
- Gợi ý hướng làm (chưa làm): `he/the_gioi.js` với `TG.chup()` / `TG.khoiPhuc(snap)` tái dùng `LUU.snap/load` nhưng bỏ DOM + cờ `window.HEADLESS` (stub render/log, gỡ LUU) + `R` đổi được; đổi `S.dang.ev` thành `{id,…}`; mở khu ẩn thành biến đổi tất định từ `S.khu_an`.

## 20. Tóm tắt mức độ & chỗ đặt số tạm
| Hệ thống | Mức | Số tạm |
|---|---|---|
| Nhân vật/chỉ số/tư chất | đủ | nv.js (BUOC, goc, MUC) |
| Thương tích & y quán | đủ | thuong.js (GIAM, YQ_*) |
| Kĩ năng học/lắp/tu tầng | đủ | ky_nang.js (HE_SO_GIA, TRAN_TANG, công thức g), DATA_HE.ky_nang |
| Chiến đấu mô hình E | đủ (1v1) | chien.js CF |
| Đột phá / mở khoá / Thông Mạch | đủ tới đại 3; đại 4–6 chỉ tên | dot_pha.js CF, mo_khoa.js BANG, thong_mach.js CF, chien.js CF.tm |
| NPC (tính cách, REL, tin lan, nhận ra, thái độ) | vừa (NPC không phát triển) | demo.js (hằng số trong hàm), nen.js KW |
| Thế lực | mỏng | demo.js (qh/ch/thanh_vien), ddQuyen |
| Sự kiện | đủ khung, 1269 nội dung | demo.js eligible/thuTrigger (S.mult, 0.5, 0.9) |
| Địa điểm & DD_ACT | đủ ~35 hành động | demo.js + he/* |
| Kinh tế | mỏng/vừa (1 loại tiền, giá = hệ số×base) | sinh_hoat.js CF, thi_truong.js CF, quaGia |
| Mô phỏng (SH) | vừa, **áp thật, không bản sao** | sinh_hoat.js CF |
| Ác ý AY | vừa | an_y.js CF |
| Thông tin/tin đồn | mỏng | demo.js (biet, tinLan), thi_truong.js tinGia |
| Bản đồ/di chuyển/sương mù | vừa | demo.js ngayDi (80 km/ngày) |
| Lưu/tải | đủ, v:1 | luu.js |
| UI point&click | đủ | ui/* |
| Bot | UI bot | bot.js |

**5 hệ thống mỏng nhất**: (1) Thế lực; (2) Thông tin/tin đồn; (3) NPC phát triển (không nấc/bạc/kĩ năng/nghề thật); (4) Kinh tế thế giới (không cung cầu NPC, một loại tiền, rèn/lò đổi thẳng ra bạc); (5) Mô phỏng thế giới (chỉ npcSim ngẫu nhiên, áp thật không bản sao; đại cảnh giới 4–6 và nhiều hiệu ứng sự kiện chỉ tên).
