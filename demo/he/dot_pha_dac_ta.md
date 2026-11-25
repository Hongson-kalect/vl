# Đặc tả M1–M2 (mở khoá đại cảnh giới) + P5 (đột phá thật) — 2026-11-25

Đã chốt: `KE-HOACH-MO-KHOA-DAI-CANH-GIOI.md` §6–7, `KE-HOACH-THEM-HE-THONG.md` P5. Số là tạm, gom ở hằng đầu file.
Người chơi bắt đầu nấc 3 (Ngoại Luyện · Luyện Nhục). Đại cảnh giới theo `DATA_HE.canh_gioi[n-1].dai_canh_gioi`; chỉ số đại `KN.daiNac(n)` (0 Phàm Phu, 1 Ngoại Luyện, 2 Nội Tức, 3 Thông Mạch, 4 Hóa Kình, 5 Đại Tông Sư, 6 Cực Cảnh).

## M1 — Khung mở khoá: `he/mo_khoa.js` → `window.MK`
- `MK.BANG[d]` (d = chỉ số đại): `{ o: {vo_ki, ngoai_cong, cong_phap, tam_phap}, ngoai_vat, noi_luc: bool, chu_thien: bool, the: bool, uy_ap: bool, vo_y: bool, mo_ta: [chuỗi ngắn những gì mở] }`
  | d | vo_ki | ngoai_cong | cong_phap | tam_phap | ngoại vật | nội lực | khác (mo_ta, chưa làm cơ chế) |
  |---|---|---|---|---|---|---|---|
  | 0 Phàm Phu | 2 | 0 | 0 | 0 | 1 | không | — |
  | 1 Ngoại Luyện | 3 | 3 (1 chính + 2 phụ) | 0 | 0 | 2 | không | Ám thương, ô dược dục (sắp có) |
  | 2 Nội Tức | 3 | 3 | 2 | 1 (chính) | 4 | có | Tương sinh tương khắc, tẩu hoả nhập ma |
  | 3 Thông Mạch | 4 | 3 | 3 | 3 (1+2 phụ) | 4 | có | Chu Thiên, Linh Giác (sắp có) |
  | 4 Hóa Kình | 5 | 3 | 4 | 3 | 4 | có | Thế, Uy Áp, điều tức, dung hợp (sắp có) |
  | 5 Đại Tông Sư | 6 | 3 | 5 | 4 | 4 | có | Võ Ý, Cảm Thiên, Vạn Pháp Quy Tông (sắp có) |
  | 6 Cực Cảnh | 6 | 3 | 6 | 5 | 4 | có | — |
- `MK.cur()` = BANG[KN.daiNac(S.nac)]; `MK.co(key)`.
- **Nhóm ô của một kĩ năng** `MK.nhom(k)`: `vo_ki` → 'vo_ki'; `tam_phap` có `nguyen_to === 'vo'` và `rieng.vai_tro` ∈ {the_chat, phong_ngu} → 'ngoai_cong'; `tam_phap` khác → 'tam_phap'; `cong_phap` → 'cong_phap'.
- Hồ sơ: thêm tab **"Cảnh giới"** (`canh_gioi`) vào hàng tab Hồ sơ (ui/ngan_keo.js `the([...])` + `nd`): đại hiện tại + nấc; bảng ô (đang dùng/tối đa); danh sách "đã mở" và "đại cảnh giới kế tiếp mở" (mo_ta); khối **Đột phá** (xem P5).

## M2 — Luật kĩ năng theo đại cảnh giới (sửa `he/ky_nang.js`, `he/chien.js`)
1. **Học (`KN.lyDoKhongHoc`) thêm lý do:**
   - `cong_phap` khi đại < 2: "cần Nội Tức mới học được công pháp nội kình".
   - nhóm 'ngoai_cong' khi đại < 1: "cần Ngoại Luyện".
   - nhóm 'tam_phap' khi đại < 2: "cần Nội Tức để vận tâm pháp" — **ngoại lệ:** tâm pháp hệ Vô học được từ **nấc 4** (chuẩn bị đột phá lên Nội Tức).
2. **Vận (`KN.van`)**: thêm điều kiện ô: số kĩ năng đang vận cùng nhóm < `MK.cur().o[nhom]`, nếu đầy thì log "Ô <nhóm> đã đầy (x/y)". Thức hải vẫn giữ như cũ (loãng). Khi tụt/thay đổi không cần gỡ.
   - Ngăn Kĩ năng (ui/he_ui.js `T.kn.ve`): đầu ngăn hiện hàng ô: "Võ kĩ 2/3 · Ngoại công 1/3 · Công pháp —/0 · Tâm pháp —/0"; nút Vận bị disabled kèm lý do khi ô đầy hoặc nhóm chưa mở.
3. **Nội lực trước Nội Tức** (đại < 2):
   - Thanh nội công **ẩn** trong Hồ sơ (`bar('noi_cong')`) và chip khung nếu có.
   - Trong trận (`he/chien.js`): tiêu hao `noi_cong` **bằng 0** cho người chơi (và cho địch cùng điều kiện theo lv của địch).
   - Kĩ năng kéo dài sang Nội Tức tự có lại phần nội công khi đại ≥ 2 (không cần làm gì thêm).
4. **Thiếu nội công vẫn ra chiêu** (mọi bên, đại ≥ 2): nếu NC < cần, chiêu vẫn dùng (khi hết hồi chiêu và đủ các tiêu hao khác), uy lực × max(`CF.thieuNcMin` = 0.3, NC/cần), trừ hết NC hiện có, **không** gây trạng thái xấu; ghi chú "(thiếu nội lực, uy lực x%)". Ưu tiên: vẫn chọn kĩ năng đủ NC trước, kĩ năng thiếu NC chỉ dùng khi không còn kĩ năng nào đủ.
5. **Tẩu hoả nhập ma** (đại ≥ 2): khi tu luyện (KN.tu) mà trong bộ đang vận có **cặp hệ khắc nhau** giữa tâm pháp và công pháp (bảng `ky_nang_khung.khac`), xác suất `CF.tauHoa` = 0.06 mỗi lần tu: `TT.nang('tẩu hoả nhập ma', 1)` (lên ít nhất trọng thương), log đỏ. Ngăn Kĩ năng cảnh báo khi bộ có xung khắc.
6. **Ngoại vật:** ngăn Chuẩn bị trận (ui/tran_ui.js) chỉ hiện `MK.cur().ngoai_vat` ô; `CHIEN.danh` chỉ dùng chừng ấy ô.
7. **Trưởng thôn** (`KN.tanThu` trong he/ky_nang.js): 4 cuốn = 3 võ kĩ hạ phẩm nấc ≤ 2 (binh khí khác nhau) + 1 ngoại công (tâm pháp Vô the_chat/phong_ngu, nấc ≤ 2). Không còn công pháp, không tâm pháp khác.
8. Bot / mô phỏng (`tools/he/x02`, `x04`) dùng nấc ≥ 3; x02 bộ 'b'/'c' ở nấc 3 sẽ bị chặn công pháp — sửa hàm `dat`/`datTa` để bỏ qua kiểm tra ô/học (đặt thẳng S.kn), nhưng chiến đấu vẫn theo luật nội lực.

## P5 — Đột phá thật (`he/dot_pha.js` → `window.DP`)
Trạng thái `S.dp = { td: 0, biet: 0, hv: {} }` (tạo trong `NV.dam` hoặc DP.dam; reset ở start.js `go()`).
- **Điều kiện nấc kế** `DP.dk()` = `DATA_HE.dieu_kien_dot_pha.find(d => d.nac === S.nac + 1)` (hanh_vi, vat_pham_ho_tro [IT-…], noi_chon [mã địa điểm], rui_ro).
- **Tiến độ (td, cần 100)** tăng khi:
  - Tu luyện ("luyen"), Luyện tập ("tap"), Nghe giảng ("hoc"): +`CF.tdTu` = 6 / lần; ×1.5 nếu địa điểm hiện tại khớp `noi_chon` (so `ddK(d)` chứa mã; `nhờ_cao_thu` bỏ qua).
  - Thắng trận: +`CF.tdTran` = 4 × (1 + max(0, lv địch − S.nac)); thua +1.
  - Việc vặt ("viec") ở lò rèn/bến tàu khi nấc kế là 3 (khuân vác, rèn sắt): +4.
  - Hệ số chậm theo nấc: × `1 / (1 + 0.15 × (S.nac − 1))`.
  - Ghi `hv[k]++` cho loại hành động.
  - Hook: bọc `run` các DD_ACT 'luyen','tap','hoc','viec' (như he/hanh_dong.js) và `window.battle` (sau kết quả).
- **Cổng chặn** `DP.chan()` → mảng lý do: td < 100; đang có thương tích (TT.cur()); thức hải quá tải (KN.thucHai().loang < 1); đang trong sự kiện (S.dang); **nấc kế = 5: phải đã học ≥ 1 tâm pháp** ("bắt buộc có tâm pháp nhập môn").
- **Tỉ lệ** `DP.tiLe()` = nền + đan + nơi + hiểu + tư chất, kẹp [0.05, trần]:
  - nền: nấc kế ≤ 4: 0.75; 5–7: 0.55; 8–11: 0.4; ≥12: 0.3; **sang đại cảnh giới mới −0.1**.
  - đan: mỗi vật phẩm hỗ trợ của nấc kế có trong túi (theo **tên** `vat_pham_tien_trinh[id].ten` trong S.tui) mà người chơi chọn dùng: +0.15 (tối đa 2 món); dùng là trừ túi.
  - nơi: đang ở địa điểm khớp `noi_chon`: +0.1.
  - hiểu: `S.dp.biet` (0–3) × 0.04.
  - tư chất: + (trung bình 3 tư chất cao nhất − 30) / 400.
  - trần: nấc kế < 8: 0.95; ≥ 8: 0.9.
- **Thử** `DP.thu(chonDan)`: tốn 4 giờ (`ddTroiGio(4)`).
  - Thành: `S.nac++`, hồi đầy KH/NC/TL/tâm lực, `S.dp = {td:0, biet:0, hv:{}}`, log vàng; nếu sang đại mới: log liệt kê `MK.BANG[d].mo_ta` mới mở ("Mở khoá: …").
  - Bại: rủi ro theo nấc kế: ≤ 4 → mất 30% td + `TT.nang('đột phá thất bại')` (bị thương); 5–9 → mất 50% td + `TT.nang(..., 1)` (trọng thương); ≥ 10 → mất 60% td + trọng thương (đại thương để sau). Log đỏ kèm `rui_ro` của dữ liệu.
- **Mua thuốc đột phá:** DD_ACT mới `dp_mua` ở địa điểm có mã chứa `dan_duoc|duoc|y_quan|y_duong|thuong_tai_chinh` → mở ngăn `dpm` liệt kê `vat_pham_tien_trinh` có `nac_tu ≤ S.nac+1 ≤ nac_den`, ưu tiên những món trong `vat_pham_ho_tro` của nấc kế (đánh dấu ★). Giá = `round(DATA.gia_base[dai(S.nac+1)] × 0.04 × {pho_thong:1, it_gap:2, hiem:4, rat_hiem:8}[do_hiem]||1)`. Mua → `themVat(ten, 1)`.
- **Sổ thiên cơ — tab "Đạo tu"** (ui/ngan_keo.js `so()` thêm tab `dao_tu`; nội dung từ `DP.htmlDaoTu()`):
  - Cảnh giới hiện tại → kế tiếp, thanh tiến độ td.
  - **Mức hiểu `biet`**: 0 = mơ hồ: chỉ hiện câu "Sổ thiên cơ: muốn lên <tên nấc kế> cần <hanh_vi rút gọn mơ hồ — chỉ nửa đầu câu>; cần một loại <loai của vật phẩm hỗ trợ đầu tiên, vd 'thuốc ngâm'>". 1 = hiện đủ `hanh_vi` + tên vật phẩm. 2 = thêm nơi chốn (tên địa điểm theo `DATA.dd_ten_khuon` nếu có, else mã). 3 = thêm tỉ lệ hiện tại và rủi ro.
  - Tăng `biet`: "Xin chỉ giáo" với thầy (KN.chiGiao thành công hoặc bị từ chối vì đã truyền) → biet ≥ 1 (lần đầu); NPC có nấc > S.nac nói chuyện ('chao' hoặc hỏi) → +1 tối đa 2, 1 lần/NPC; "Mua tin"/"Nghe ngóng" (DD_ACT 'tin') → +1 tối đa 3; mô phỏng (data-mp) → đặt 3 nếu chạy ≥ 7 ngày. (Hook bằng cách bọc hàm/act tương ứng; nếu hàm không tồn tại thì bỏ qua.)
  - Nút **"Đột phá"** (cũng ở tab Cảnh giới của Hồ sơ): disabled + lý do khi `DP.chan()` không rỗng; bấm → hộp chọn đan (checkbox các vật phẩm hỗ trợ đang có, tối đa 2) + tỉ lệ (chỉ hiện số khi biet ≥ 3, còn lại "khoảng cao/vừa/thấp") → xác nhận → `DP.thu`.
- **Bỏ nút "Đột phá thử"** trong Hồ sơ (ui/ngan_keo.js) và demo.js `#b_dp` trừ khi URL có `?dev=1` (bot dùng `dp=1` thì giữ: `/[?&](dev|dp)=1/`).
- Bot (`demo/bot.js`): thêm trọng số cho nút đột phá thật (id `dp_thu` khi enabled = 10), tab Đạo tu không cần.
