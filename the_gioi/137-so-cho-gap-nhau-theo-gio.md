# 137 — Sổ chỗ: NPC gặp NPC theo giờ trùng trong kế hoạch tháng (B1, 2026-12-18)

Thiết kế (chốt với người dùng): nhân vật hiện theo đúng đoạn kế hoạch của họ theo ngưỡng tinh lực; ai ở cùng nút và trùng giờ thì "gặp nhau"; người chơi tác động lên NPC thì kế hoạch NPC lập lại và kéo theo hiệu ứng. B1 = nền gặp gỡ; B2 (`NKH.cham`, chỉ mục ngược, lập lại khi vượt ngưỡng quan hệ) và B3 (tối ưu thêm) còn lại.

## Cách làm (he/so_cho.js, SC; tắt bằng ?socho=0)
- Ghi: `nhu_cau.js` `ap` ghi mỗi đoạn đã áp vào `p.lg = {th, s:[[nút,t0,t1,việc]]}`; `NKH.lap` ghi phần đoạn dở bị cắt khi lập lại giữa tháng. Đoạn đi đường (`di_lai`) không tính là ở lại.
- Dựng sổ (một lần mỗi lần gộp quan hệ, tại ranh tháng): từ `p.lg` + phần còn lại `p.kh.seg[kh.i..]` → `nut[nút] = [[id,t0,t1]]`. Không lưu sổ chung.
- Cặp: quét theo thời gian trong từng nút (sắp theo t0, dừng khi hết trùng), cộng giờ trùng cả các đoạn, ≥ `gioToiThieu` (1 giờ), mỗi người tối đa `capNguoi` (8) cặp mạnh nhất.
- `quan_he.js` `gopKy`: nút có sổ → số lần gặp trong tháng n = ceil(giờ trùng × `gapGio` 3), trần `gapMax` 27 (thay cho 27 lần cố định + "việc chung/người cùng nút lúc cuối tháng"); thù phai chia theo n của cặp; `ky.m` (gây chuyện) theo n của cặp. Nút / người không có sổ (NPC xa hoãn kế hoạch, mốc xa lùi S.ngay) → cách cũ `capViec`. `QH.ngay` thêm các nút có sổ vào `g` kể cả khi cuối tháng đã đi hết.
- Kiểm: dựng sổ thủ công từ `p.lg`/`kh.seg` so với `SC.capNut`: 455 cặp, 0 sai. Lưu/nạp + tất định đạt; Đại Dực 45 tháng 0 lỗi; bot 7 nước 0 lỗi. Chi phí sổ: dựng 12 ms + quét cặp 48 ms cho 45 tháng (~1,3 ms/tháng). `p.lg` thêm ~170 B/NPC vào save.
- Khác bản cũ (12 tháng, cùng cấu hình): thù giữ ≥70: 97 vs 143 (kẻ thù không trùng giờ thì không gặp, thù không tự tăng), bạn a≥50: 546 vs 476. Số `gapGio`, `capNguoi` là TẠM.

## Tối ưu tốc độ (đo `TH.thangQua(true)`, Đại Dực, trung bình ms/tháng)
Trước ~330 → sau ~170–195 (tháng 20–45; cùng thế giới không so được tuyệt đối vì chạy nhiều tháng).
1. `themTam` (npc_hq.js) sao chép cả NPC `Object.assign({}, p, {nac})` hàng nghìn lần/tháng; `DP.TKn/ghep` của NPC chỉ đọc `ai.nac` → dùng `{nac}`: `timHoc` 128 → 24 ms, `NKH.lap` 103 → 27 ms, `npcThang` 197 → 99 ms. Nhờ đo hàm cấp cao ít lần gọi (đo từng lời gọi nhỏ làm sai số: chi phí đo > chi phí hàm).
2. `DP.TKn` của NPC nhớ chung theo (nấc + các bộ tâm pháp + tầng): 88 % trúng, kiểm 4000 mẫu 0 sai; mẫu số `TKn(q, cu)` tính một lần cho mỗi lượt `timHocMoi`. (Gần như không đổi thời gian thực — chủ yếu nhờ mục 1; giữ vì rẻ, tắt bằng `?tkm=0`.)
3. `HQ.can`: `thuN` quét cả sổ NPC với chuỗi `A.id>q.id` → dùng chỉ mục `QH.ra(id)` (kiểm 210 NPC 0 sai); `choDua` bỏ tra bond với người xa không phải người nhà: 25 → 12 ms.
- Thử khoá nhớ `timHoc` bỏ tầng bộ: chỉ 83 / ~2000 lượt khác khoá, 14 kết quả khác → không đáng, đã bỏ.
- Còn lại (đo): `npcXH` ~56 ms (QH.chiaKy 34, trong đó XH.xet 23 ms / 2700 lời gọi; QH.truoc 21), `NHQ.ap` 48, `NKH.lap` 27, `timHoc` 24, LUU.save 13.

## B2 — lập lại kế hoạch khi bị tác động (he/cham_ke.js, CKE; tắt bằng ?cke=0)
- `NKH.cham(p, lý do)`: đánh dấu `p.kh.cham`; lần đồng hồ tinh lực nhích kế tiếp (`NKH.tien`) NPC lập lại từ giờ đó. Chỉ có hiệu lực NGOÀI mô phỏng tháng (`TH.npcThang`, `_loop`, `_trong`) — trong mô phỏng tháng kế hoạch sắp được lập mới. (`TH._trongNpc` không dùng được: nó cũng bật khi áp đoạn theo đồng hồ.)
- Nguồn đánh dấu: (1) mọi `SU.ghi` xảy ra ngoài mô phỏng tháng (tức do hành động người chơi): cả A và B; (2) chữ ký `sig` ở nhu_cau.js mở rộng: thương, nghèo, bị giam, bậc hảo cảm / thù với người chơi (25 điểm/bậc), số việc nhờ người chơi nhận; (3) dây chuyền: kế hoạch p đổi hành trình còn lại → người đang nhắm vào p (`q.di.ke` đi xin/thăm, `q.mt.tieu` báo thù) bị đánh dấu, sâu ≤ `CF.sau` 2, ≤ `CF.tran` 24 người mỗi lần nhích (số TẠM). Người nhắm tìm bằng quét NPC, chỉ khi hành trình đổi (không lưu chỉ mục: chỉ mục lưu bị cũ vì `di` gán sau `lap`).
- Kiểm: cham trực tiếp → lập lại; hảo cảm +30 → lập lại; đổi nút + thương của người bị nhắm → người nhắm lập lại (day 1); SU.ghi người chơi → 2 bên (su 1). 24 tháng không lỗi, DO.kiemTra đạt, bot 7 nước 90 ngày 0 lỗi (9 đánh dấu). Chi phí 40 ms / 3300 lần lập lại; tháng ~180 ms (không đổi).
- Chưa: người chơi chưa nằm trong sổ chỗ (NPC–người chơi gặp theo giờ); điểm gọi `cham` riêng cho nhờ vả / tin / quà (hiện chỉ qua SU.ghi + sig).

## B1b — người chơi trong sổ chỗ (so_cho.js, sinh_hoat.js)
- Ghi: bọc `NKH.tien(t)` → `S.lgNc = {th, s:[[nút, từ, tới]], z}` (đoạn người chơi theo giờ tinh lực của tháng; nối đoạn liền cùng nút; ~22 B/tháng ít hoạt động, vào save).
- `SC.gapNC()`: người chơi do mô phỏng tự sống cả tháng gặp ai: đoạn người chơi = lịch sử `S.lgNc` + phần còn lại [z..24 giờ] tại nút hiện tại; trùng với đoạn NPC cùng nút trong sổ → `[[npc, giờ trùng]]` giảm dần. Chỉ có tại ranh tháng (như sổ NPC); nơi khác trả null.
- `giao_du` (sinh_hoat.js) chọn người trò chuyện theo giờ trùng (xác suất ∝ giờ) thay vì người cùng nút lúc cuối tháng; không có sổ → như cũ. Điều kiện `ok` (có ai ở nút) giữ nguyên.
- Kiểm: ghi đoạn khi đổi nút đúng; gapNC trả 2–4 NPC / tháng (~0,2–1 ms); 20 tháng không lỗi, DO.kiemTra đạt, bot 7 nước 0 lỗi; tốc độ tháng không đổi (178 vs 187 ms khi tắt sổ).
- Còn: chu_y / an_y / tim_den / truy_sat vẫn dùng "cùng nút lúc này" (đúng khi chơi tương tác vì NKH.tien giữ p.node theo đồng hồ; chỉ lệch ở tháng mô phỏng) — chưa nối sang gapNC.

## B1c — chu_y / an_y / tim_den / truy_sat dùng sổ chỗ
- `SC.cung(p)`: "cùng nơi với người chơi". Trong bước tháng mô phỏng (`TH._buoc > 0`) = p có giờ trùng ≥ `gioToiThieu` với người chơi (`SC.gapNC`, tập id nhớ theo S.ngay + nút); lúc chơi tương tác hoặc không có sổ = `p.node === S.node` như cũ.
- Thay `p.node === S.node` ở: chu_y.js (`CY.rel`, `CY.thayRo`, `CY.biet`), an_y.js (`quen`), tim_den.js (người chứng kiến `TIM.viec`, `keGhet`), truy_sat.js (`coQuan`). `tim_den.js` dòng sau-hành-động (`p.node === S.node && !S.dang`) giữ nguyên vì chỉ chạy lúc tương tác.
- Đo: 16 tháng, 917 lời gọi trong bước tháng, 104 (11 %) khác cách cũ; tháng ~173 ms (không đổi); DO.kiemTra đạt; bot 7 nước 0 lỗi.

## B3 — tối ưu XH.xet / QH.truoc (2026-12-18)
Đo (Đại Dực, ms/lần, bấm giờ cấp cao; bấm từng lời gọi nhỏ bị đồng hồ 100 µs làm sai nên chỉ tin hàm ít lần gọi hoặc hiệu hai lần chạy):
- Phát hiện: `HQ.can` (cân nhắc hậu quả) nằm TRONG `XH.xet` và chiếm gần hết thời gian của nó; `HQ.thang` (đa phần của `QH.truoc`) tăng dần theo số mối thù: 17 ms (tháng ~12) → 50–85 ms (tháng ~20+).
- `HQ.can` 21 → ~14 ms: người nhà của X dựng một lần (`kinOf`, nhớ theo số NPC + chữ ký gia đình), người cùng nút lọc một lượt cho cả `dongMinh` / `chongLung` / `coQuan` (`AT`), `tan(nút)` nhớ theo tháng + sổ sự. Kiểm tương đương 2982 bộ (X, Y, nút) so cách quét cũ: sai lệch tối đa 1e-16 (thứ tự cộng số thực).
- `HQ.thang` 50–85 → 3–7 ms: `trungGian` quét cả NPC với 2 lần tra bond mỗi người, mỗi cặp thù → chỉ mục ứng viên "ai thân (a ≥ 35) với X" dựng một lần mỗi lượt; kiểm lại điều kiện trên bond thật. 389 cặp so cách cũ: 0 lệch (chỉ có thể sót nếu bond của người thứ ba vượt a ≥ 35 ngay trong lượt xử lý).
- `chon`: bỏ băm RNG cho khoá không thể thắng (R + 0,12 ≤ v; RNG.bam < 1) — kết quả không đổi.
- `SU.ghi` (gọi ~250 lần/tháng): 0,85 → ~0,05 ms/lần: bỏ vòng quét cả cửa sổ khi thiếu một bên, tính tháng một lần thay vì 2 `TH.idx` mỗi mục, so khớp cặp trước regex.
- Kết quả: tháng 20+ không còn tăng theo số mối thù (≈170–200 ms); DO.kiemTra đạt; bot 7 nước 0 lỗi. Còn lại: `npcThang` ~100–120, `npcXH` ~65 (chiaKy ~40), save ~16.

## B3b — tối ưu npcThang (2026-12-18)
- Cách kiểm tương đương MỚI (nên dùng cho mọi tối ưu): lưu một ván (`LUU.save('thu')`), `LUU.load('thu')` rồi chạy 8 tháng và băm trạng thái NPC (nấc, tu vi, bạc, nút, công pháp, hảo cảm / thù, bond) — chạy với code cũ (`git stash`) và code mới từ CÙNG bản lưu → băm phải bằng nhau (ở đây 1537874164 cả hai) và lặp lại được. Thế giới ngẫu nhiên mỗi ván nên A/B khác ván là nhiễu ±20 %.
- Phát hiện (đo hàm cấp cao): `npcThang` ~104 ms = `NHQ.ap` 53 (timHoc 27 + luyenTang 16 + chonHoc 10), `NKH.lap` 28, nhuCau 19. `KN.duTang` (gọi ~1700 lần/tháng) dựng chuỗi báo thiếu bằng `toLocaleString` và sắp xếp + `Set` trong `KN.haiCs` mỗi lần.
- Sửa: `KN.duTang` kiểm điều kiện trực tiếp không dựng chuỗi (so với `!thieuCs.length` trên 28197 bộ, 17290 trường hợp "thiếu": 0 lệch); `KN.haiCs` nhớ trên chính công pháp (không áp cho vo_ki vì phụ thuộc binh khí người chơi); `themTam` dựng bộ đang giữ một lần cho cả lượt tìm học. `luyenTang` 21 → ~1 ms, `DP.tuTang` 21 → ~1 ms.
- Kết quả cùng bản lưu, 8 tháng: 196 → 163 ms/tháng, trạng thái giống hệt. Còn lại: `timHocMoi` ~94 lần tính lại/tháng (~285 µs, khoá nhớ đổi vì tầng công pháp tăng hằng tháng — cần tầng nên không bỏ được), `NKH.lap` ~10 ms ngoài timHoc.

## B4. Người yêu tự hình thành + hành động đôi cho mối thân (2026-12-18, chốt người dùng) — `demo/he/yeu_doi.js` (YD), tắt `?yd=0`
Trước đây đạo lữ chỉ hình thành qua chí hướng «tìm đạo lữ» (một lần gieo xúc xắc `dlXs`, người kia không được từ chối); mối thân không mở hành động nào.
- **Cặp** lấy từ sổ chỗ (`SC.capNut`; thêm `SC.gioDoi(nút, X, Y)` = giờ trùng của cặp). Không có sổ → bỏ qua.
- **Người yêu** (hai người độc thân khác giới, không phải người nhà, không quá thù/từ mặt): `gd_o_ben` (cả hai cùng muốn mới thành: quý nhau +3, tốn 2 giờ) → khi cả hai quý ≥ `toA` 45: người quý hơn cân nhắc `gd_to_tinh` → bên kia chọn `gd_dap_nhan` / `gd_dap_tu` (qua CHON; công thức tag trong hanh_dong.json: chung_tinh, co_doc, da_nghi, dung_cam, phong_tung…). Nhận → `REL dao_lu`, `p.dl`; từ chối → bên tỏ tình mất quý, nghỉ 12 tháng với người đó. Chí «tìm đạo lữ» chỉ nhân hệ số ý muốn (×2 / ×1,4), `chi_huong.js` nhường (`YD.CF.bat`).
- **Hành động đôi** cho mối thân (bạn thân quý ≥60 hai chiều, người yêu, vợ chồng, thầy trò, người nhà): `gd_cung_luyen` (cả hai `NHQ.ap 'tu_luyen'`), `gd_cung_ngo` (có chung công pháp; `'tham_ngo'`), `gd_ru_di` (nút có hiểm; `'tham_hiem'`), cộng `gd_chi_diem` (CDI lấy ứng viên từ sổ, `moiNam` 6 → 12). Người khởi xướng chọn bằng CHON, người kia cũng phải muốn.
- **Giới hạn bằng giờ**, không bằng lượt cứng: mỗi người `gioMax` 10 giờ/tháng cho việc đôi, mỗi cặp không quá số giờ trùng trong sổ; chi phí giờ: ở bên 2, tỏ tình 0,5, luyện 3, ngộ 4, rủ đi 4, chỉ điểm 2; tối đa 3 lần/cặp/tháng. Quý nhau +3 mỗi lần.
- Hạn chế (ghi để đo sau): chi phí giờ chỉ là trần, chưa trừ vào giờ luyện riêng đã mô phỏng trong tháng; kế hoạch (NKH) chưa ưu tiên xếp trùng giờ cho mối thân.
- Đo (24 tháng, làng ngẫu nhiên nên chỉ để thấy cỡ): đạo lữ 24 → 30–34 (trước: 24 → 23); tỏ tình 7–9, thành 6–8, bị từ chối 1; cùng luyện ~190–200, cùng ngộ 6–11, rủ đi 1; ~140–150 ms/tháng (trước ~139); DO.kiemTra đủ true.

## B4b. Hẹn nhau trong kế hoạch + chia điểm cùng tu theo tính cách (2026-12-18, chốt người dùng) — `yeu_doi.js`, `nhu_cau.js`
Thay phần "cùng luyện / cùng ngộ / rủ đi" làm sau khi mô phỏng xong tháng (B4) bằng **đoạn chung nằm trong kế hoạch tháng**.
- **Hẹn** (`henDung`, chạy một lần ở lần lập kế hoạch đầu tháng, bảng `S.hnh` — không dùng `S.hen`, đó là hàng đợi người tìm tới): mỗi người rảnh (không bị thương, không đang chuyến đi, không hoãn) chọn người thân hợp nhất cùng nút hoặc kề nút (vợ chồng/người yêu, thầy/trò, cha mẹ, bạn thân quý ≥60 hai chiều), cân nhắc qua CHON việc đôi `gd_cung_luyen / gd_cung_ngo (có chung công pháp) / gd_ru_di (nơi hiểm)` so với `gd_binh_yen`; người kia cũng cân nhắc nhận / từ chối (từ chối: quý −1). Nhận → chọn nút (của một trong hai), giờ bắt đầu sao cho người đi đường kịp tới, đoạn kéo dài `CF.gio` (luyện 3, ngộ 4, rủ đi 4). Mỗi người 1 hẹn/tháng (đôi đạo lữ 2).
- **Xếp vào kế hoạch** (`NKH.lap` + `NKH.hen`): cắt các việc thường để tới nút đúng giờ (việc không đi đường bị cắt cho vừa; đi đường mà không kịp quay về thì đổi thành nghỉ; chuyến dài thì bỏ hẹn), rồi chèn đoạn `[việc tu thật, nút, nút, t0, t1, mã hẹn]`. Sổ chỗ thấy trùng giờ như thường. Thực hiện: ~60–70% hẹn hai bên đều tới, còn lại một bên bị lỡ (bị thương, đi xa…).
- **Chia điểm** (`NKH.henTruoc/henSau` trong `ap`, hàm `chia`): đo điểm tăng của mỗi người (tu vi `td`, hoặc tiến độ học `hoc.td`), khi cả hai xong thì gộp × (1 + `n` 0,25), người thu được nhiều hơn tự cân nhắc qua CHON `gd_chia_cong` (nhân từ, trọng nghĩa, thương đệ tử / gia đình, hào phóng ↑; tham, ái kỷ ↓; thầy-trò, người nhà dễ chia hơn) → `k` = 0,8 (chia) hoặc 0,1 (giữ); phần mỗi người = (điểm mình + k × (trung bình − điểm mình)) × (1 + n); người nhiều không dưới 0,8 lần điểm mình. Chia nhiều → quý +2. Người đột phá giữa chừng thì bỏ chia.
- CHON của YD dùng hạt riêng `rb('c', người, nhãn, lần)`, không dùng bộ đếm `dem_r` của GDX (không lưu → lệch khi nạp, từng làm `DO.kiemTra` luuNap/tatDinh sai).
- Đo 24 tháng: ~88–100 lời hẹn, 59/84 có đủ hai bên tới; chia 11 / giữ 45; đạo lữ 24 → 34–37. Số tạm.

### B4c. Lỡ hẹn có phản ứng (2026-12-18) — `yeu_doi.js` `loHen`, hành động `gd_gian_hen`
Đầu tháng sau, với mỗi hẹn tháng trước mà chỉ một bên tới: bên chờ cân nhắc qua CHON `gd_binh_yen` (bỏ qua) hay `gd_gian_hen` (giận; tag nong_nay, hu_vinh, hay_ghet, tinh_mat ↑; nhan_nai, trong_nghia ↓). Điểm giận = (0,3 + 0,5 × (1 − quý)) × hệ số; người kia bị thương / đang đi chuyến → hệ số 0,25 (dễ thông cảm). Giận → quý −5 và ghi tháng cãi vào `S.gd.gian` (gd_xau: dứt tình / từ mặt chỉ có lý do khi vừa cãi). Bên chờ nhớ người lỡ hẹn 3 tháng: người đó bị trừ 20 điểm khi chọn người để rủ. Đo 24 tháng bình thường: 9 lỡ hẹn, 9 bỏ qua; ép nong_nay = 3: 101/111 giận (nhánh chạy đúng).

### B4d. Hẹn với người chơi: NPC chờ tại nút trong tháng (2026-12-18, chốt người dùng) — `demo/he/hen_nc.js` (HNC), tắt `?hnc=0`
Hẹn chỉ gồm NÚT + THÁNG (không ngày, không giờ tinh lực — sai thước khi đã tính theo tháng). Bảng `S.hnc = [{npc, nd, th, st, tre}]` (st: cho → gap → xong | lo | huy | bo).
- **Rủ**: NPC rủ qua loại lời mời `hen` trong hàng đợi HEN như các lời mời khác (trọng số `CF.w` khi hảo cảm ≥ 35): Nhận lời hẹn (hẹn cho tháng sau, nút = nơi NPC đang đứng) / Khất. Người chơi rủ: nút «▸ Hẹn tháng sau» ở khung trò chuyện, NPC cân nhắc qua CHON (hảo cảm, bị thương). Người chơi mô phỏng tự sống thì không nhận hẹn.
- **Tháng hẹn**: đầu tháng (`henDung` → `HNC.dung`) NPC có đoạn `cho` chèn đầu kế hoạch: đi thẳng tới nút, rồi chờ theo khúc 3 giờ (tối đa `choMax` 12) — tính như nghỉ (hoá tu vi theo chuyên tâm), bỏ các việc khác. `nhu_cau.js`: nhánh `hn.cho` không huỷ khi tới trễ.
- **Người chơi tới nút** (`NKH.tien` bọc): độ trễ = tinh lực đã tiêu / 24 giờ. Mở lời mời `hen_gap`: «Cùng tu một buổi (3 giờ)» / «Tạ lỗi rồi đi». Thái độ NPC: trễ ≤ 0,25 → hảo cảm +2; 0,25–0,6 → im lặng; > 0,6 → CHON bỏ qua / giận (`gd_gian_hen`, giận: hảo cảm −(3 + 4×trễ)). Cùng tu: tốn 3 giờ tinh lực, `DP.cong(1)`, NPC `tu_luyen`.
- **Dựng lại sau buổi hẹn**: xong → `a.xong`, `NKH.cham(p)`; lần đồng hồ tinh lực nhích kế tiếp NPC lập lại kế hoạch từ tinh lực còn lại (đã kiểm: đoạn chờ biến thành `lam_viec` từ giờ hiện tại).
- **Lỡ hẹn**: hết tháng chưa tới → nếu NPC thực sự đã tới chờ (có đoạn ở nút trong `p.lg`) thì NPC bỏ qua / giận (tin ra ngoài); nếu NPC không tới được thì hẹn bị huỷ không trách người chơi.
- Đã kiểm: tạo hẹn → sang tháng → NPC chờ 4 khúc → gặp (trễ 0) → cùng tu (tinh lực 130 → 113,75, tu vi tăng) → NPC lập lại; lỡ hẹn → `lo` + tin; `DO.kiemTra` cả ba true; bot 90 ngày không lỗi.
- Chưa làm: NPC–NPC vẫn hẹn đầu tháng cùng tháng như B4b (không đổi); hiển thị lời hẹn trong Sổ thiên cơ.

## B5. Tinh lực cố định, hầu giảm hao thay vì tăng thanh (2026-12-18, chốt người dùng) — `nha_h2.js`, `nhu_cau.js`
- **Tinh lực tháng cố định, bằng nhau cho mọi người** (24 giờ). Trước đây hầu / tuỳ tùng làm NPC có tới 24×(1+phần) giờ (trục kế hoạch dãn ra, sổ chỗ và hẹn lệch thước giữa người với người) và gia đinh làm việc còn 70% giờ. Nay trục kế hoạch NPC luôn 24 giờ; người được đỡ việc thì **mỗi việc tốn ít giờ hơn** (`NKH.hao(p)` = `NHA.hao`, nhân vào thời lượng mọi đoạn trong `NKH.lap`), gia đinh đang làm việc thì mỗi việc tốn 1/(1−matDinh) lần. Người chơi vốn đã tính theo hao (`TH.chi × NHA.heTam`) nên không đổi cách tính.
- **Công thức**: hao = 1/(1 + H/F) = F/(F+H), H = matDinh (0,3) × số hầu đang làm (mỗi người một phần như nhau: `T(p)=1`), F = số người nhà có mặt; trần `hauTran` giữ nguyên làm sàn. Tuỳ tùng đỡ chủ: cùng công thức với F = 1. Đã kiểm: 2 người nhà + 1 hầu → hao 0,87; 3 hầu → 0,714.
- **Hầu không làm thì không đỡ việc**: NPC hầu bị thương → không tính (và không tốn 30%); người chơi làm hầu / trông vườn: không còn bị trừ 30% liên tục, thay vào đó nút «Làm việc tháng này (−30% tinh lực)» ở bảng nhà, bấm một lần trừ ngay 30% thanh (`S.lamThue.th` = tháng); chưa bấm thì không đỡ việc cho nhà. Làm liên mạch nên hơi ảo nhưng chấp nhận được (người dùng).
- **Không đổi** `mx('tam_luc')` (thanh theo nấc, 80 + 25×nấc): giao chiến (`chien.js` chi phí chiêu theo tinh lực tuyệt đối), tĩnh toạ, hấp thụ dùng số này. Về thời gian đã bằng nhau vì 24 giờ luôn quy ra cả thanh. Thức hải ảnh hưởng tâm pháp, ghi nhận.
- Chưa làm: giờ làm của hầu thành đoạn kế hoạch (người dùng bỏ).
- (B4d bổ sung 2026-12-18) **Sổ thiên cơ**: mục «Lời hẹn» ở đầu tab «Việc đã làm» (`HNC.html`, nối ở `ui/ngan_keo.js` `so()`): hẹn ai, ở nút nào, tháng này / tháng sau, trạng thái (họ sẽ tới chờ / đang chờ bạn ở đó / đã gặp chưa xong).

## B6. Bị thương giảm hiệu quả; hầu bị thương: cờ làm việc chốt đầu tháng, lương theo cờ (2026-12-18, chốt người dùng) — `nha_h2.js`, `npc_hq.js`, `dot_pha.js`
- **Bị thương KHÔNG đổi hao tinh lực** (tinh lực là trục thời gian cố định 24 giờ). Bị thương làm **mỗi giờ tu / học kém đi**: `NHQ.CF.thuongHq` = 0,6 (tạm) nhân vào `NHQ.hsTT` (NPC có `bt>0`) và `DP.cong` (người chơi có thương, `TT.bac()>=0`).
- **Cờ làm việc của hầu** `p.lv` / `p.lvTh`: chốt MỘT lần ở lần hỏi đầu tiên trong tháng (sau khi thương đã trừ). Bị thương đầu tháng → cả tháng không đỡ việc, không lương; khỏi giữa tháng cũng tính từ tháng sau; bị thương giữa tháng vẫn làm hết tháng (không lập lại kế hoạch cả nhà).
- **Hầu bị thương, chủ NPC** (`hauThuong`): chủ tự chọn qua CHON giữa `gd_an_ui_hau` (trả đủ + an ủi, ân hầu→chủ +10), `gd_cho_hau_nghi` (nghỉ, không công, ân −3), `gd_quat_hau` (quát, ân −8, hận +8; hận ≥ 60 thì hầu nghỉ việc). Đo 300 NPC: ~55% an ủi / 42% cho nghỉ / 3% quát (số tạm).
- **Chủ là người chơi**: hầu «xin nghỉ dưỡng thương» (`h.xin[k]`), bảng nhà hiện 3 nút: Trả đủ / Trả nửa / Không trả (3 mức đặt sẵn, không nhập số); hảo cảm hầu +4 / +1 / −3. Không trả lời trước tháng sau → coi như «Không trả».
- **Người chơi làm hầu / trông vườn, bị thương đầu tháng**: không bấm được «Làm việc»; chủ NPC chọn như trên (trả đủ + an ủi / cho nghỉ / quát, hảo cảm chủ→bạn +3 / 0 / −5). Khoẻ mà tháng trước không bấm «Làm việc» thì không có công (tháng nhận việc được miễn).
- Quan hệ: NPC↔NPC là cặp bond một chiều (`QH.cap(A,B)`: ân a / hận h / sợ f); người chơi chỉ có chiều NPC→người chơi (`p.hc`), không có số của người chơi dành cho NPC.
- Phát hiện (có sẵn từ trước, không phải do B5/B6): làng PL-DR-T4-003 chạy `DO.kiemTra` thì tatDinh / luuNap sai (kể cả ở bản trước B5); A≠B ở hầu hết khoá của S → có nguồn ngẫu nhiên ngoài RNG trong `DO.chay` ở làng đó. Chưa điều tra.
