# 138 — Tiến độ làm quan hệ NPC (ghi 2026-12-18, để nghỉ)

Hướng đã chốt (2026-12-16): làm quan hệ NPC trước, việc thế giới (khai hoang, quái lan…) để sau. Tài liệu gốc: `126` (kế hoạch N0–N16), `128` (rà soát + phụ lục A…AO), `132` (gia đình, nhà), `135` (nhà cửa kinh tế), `137` (sổ chỗ giờ, hẹn, tinh lực).

## Đã làm
**Nền quan hệ (N0–N13, 126/128)**: sổ sự (SU), bond một chiều NPC→NPC (ân a / hận h / sợ f), di chuyển có đích, nhờ vả / báo thù, hậu quả (HQ, thang xử lý thù), ơn nhớ (NHO), thế lực trả đũa (N12: nợ, treo thưởng, giữ điểm tài nguyên), tranh chức (N11), đo bền 60 tháng (N13), tin lan, NPC ước lượng sức nhau (UL), bái sư / đổi thầy, truyền thụ + di vật (N10), chỉ số NPC thật + đan (N9e), kinh tế NPC (N4: lương, ăn, đói, thuế, phí tu).
**Chí hướng + tà đạo (128 AG–AO)**: chí hướng 1 chính + 2 phụ, sở nguyện, tà tu / sát nghiệp / xưng bá, túng thì tìm bạn, hậu quả trộm.
**Gia đình + nhà (132, 135)**: gia phả + hộ, nuôi / thừa kế / báo thù, nhà cửa (mua, kho, công trình, thuê người, hầu, gia sư, tuỳ tùng, trộm / ám sát nhà), người yêu → vợ chồng → con, thăm / chăm / hộ pháp, goá, NPC kể chuyện nhà. Con nhỏ chỉ là bản ghi (đủ 18 mới thành NPC).
**Sổ chỗ theo giờ (137, B1–B6, 2026-12-18)**:
- B1/B1b/B1c: ai gặp ai tính theo giờ trùng trong sổ chỗ (SC), người chơi cũng nằm trong sổ; chu_y / an_y / tim_den / truy_sat dùng sổ chỗ.
- B2: lập lại kế hoạch khi bị tác động (cham_ke), dây chuyền ≤2 tầng.
- B3/B3b: tối ưu `XH.xet`, `HQ`, `SU.ghi`, `npcThang` (196 → 163 ms/tháng).
- B4: người yêu tự hình thành (ở bên → tỏ tình → nhận / từ chối qua CHON), hành động đôi cho mối thân (cùng luyện, cùng ngộ, rủ đi, chỉ điểm).
- B4b: hẹn nhau trong kế hoạch tháng + gộp điểm cùng tu × (1+n), k chọn theo tính cách người mạnh. B4c: lỡ hẹn có phản ứng (giận / bỏ qua, nhớ 3 tháng).
- B4d: hẹn với người chơi (nút + tháng, NPC chờ tại nút, độ trễ → thái độ, dựng lại kế hoạch sau buổi hẹn, lỡ hẹn); hiện trong Sổ thiên cơ (tab Việc đã làm).
- B5: tinh lực tháng cố định 24 giờ cho mọi người; hầu giảm hao F/(F+H); hầu chỉ đỡ việc khi làm (người chơi: nút «Làm việc», −30%).
- B6: bị thương giảm hiệu quả tu (×0,6, tạm); hầu bị thương: cờ làm việc chốt đầu tháng, chủ NPC chọn an ủi / cho nghỉ / quát (CHON), chủ người chơi chọn Trả đủ / nửa / không; người chơi làm hầu bị thương thì chủ NPC chọn.
**Sửa tất định (2026-12-18)**: `DO.kiemTra` sai ở làng PL-DR-T4-003 do bộ nhớ đệm giữ ĐỐI TƯỢNG NPC cũ sau khôi phục / nạp: `hau_qua.js` KM (nguyên nhân chính), `so_cho.js` memo + cuS, `nha_h2.js` danQ, `di_san.js` DSO, `hen_nc.js` HNC._t; bảng đầu tháng của `nhu_cau.js` (nodeMax / ban) và hạn mức dây chuyền của `cham_ke.js` chuyển vào S (`S.nkhB`, `S.ckeN`) vì biến module không được lưu. Quy tắc: bộ nhớ đệm theo tháng phải kèm `NPCS[0]` (đối tượng đổi sau khôi phục / nạp) hoặc nằm trong S.

## Còn thiếu / chưa làm
1. **Gia tộc** (nhiều nhà cùng họ, trưởng tộc, họ hàng xa) — mới có hộ + gia phả.
2. **Đến nhà nhau** (thăm nhà bạn / người yêu, ở lại qua đêm, nhà làm chỗ gặp) — hẹn mới tới nút, chưa vào nhà.
3. **Người chơi lập gia đình** (cưới, con, gia phả của người chơi, nhà chung) — người chơi mới ở vai chủ nhà / hầu; con người chơi chưa có.
4. **Cổng chặn vào / ra áp cho NPC** (the_gioi/94 §10) — mới chặn người chơi.
5. **N14 móc người chơi**: bảng nhờ ở quán / bảng nhiệm vụ / người quen tới nhờ (`XH.moNC` sẵn). Bàn rồi làm.
6. **N15 / N16** (thế lực xí chỗ, nút nóng: 5 nút giữ 47 % dân) — lùi, chờ người dùng.
7. **Hầu giờ làm thành đoạn kế hoạch** — người dùng bỏ; chỉ còn hao + lương.
8. **Số tạm cần cân**: `thuongHq` 0,6; xác suất an ủi / quát hầu; `hauTran`; k chia công; số lần hẹn (60–70 % hai bên cùng tới).
9. **Đo tiến bộ NPC trên làng cố định** (tu vi / đột phá sau 24–60 tháng, so trước B4–B6); tối ưu `timHocMoi`; tầng NPC nông (`?tang=1`) vẫn thử, tắt.
10. **NPC chí hướng**: tốc độ công pháp, mục tiêu tu luyện — để lúc cân bằng.
11. Ghi nhận không phải bug quan hệ: `DO.kiemTra` đạt 4/4 ở T4-003 sau sửa; nên chạy lại ở vài làng khác trước khi tin hoàn toàn.

## Bước kế đề xuất
(a) Đo lại 24–60 tháng trên làng cố định để xem B4–B6 có làm đổi nhịp tiến bộ / số người yêu / số lỡ hẹn; (b) bàn rồi làm «đến nhà nhau» (nối B4d với nhà cửa); (c) N14.

## Đo lại 2026-12-19 (làng cố định, trang sạch, 60 tháng)
**Tất định.** Bắt thêm một lỗi cùng loại với hôm qua: `gd_xau.js` có biến module `dem_r` (bộ đếm khoá RNG của `chonGd`), chỉ reset ở đầu tháng khi `S.gd.gdxT !== t`; khôi phục về ảnh chụp đã có `gdxT === t` thì giữ giá trị còn sót → chuỗi `gdx|…|c|…|N` lệch giữa các lần chạy (làng PL-VT-T4-011/018, PL-TL-T4-007, PL-SD-T4-007, PL-DR-T4-013…). Sửa: bộ đếm lưu `S.gd.rn`. Sau sửa: 8 làng trên trang sạch (12, 31, 40, 47, 58, 66, 5, 74), mỗi làng 4 lần × 12 tháng, băm toàn bộ S + NPCS + REL trùng nhau. Chưa tái hiện được: vài lần lệch ở lần chạy đầu ngay sau khi nạp trang / khi chuyển làng liên tiếp trong cùng một trang (bộ nhớ đệm dựng từ thế giới sống trước ảnh chụp) — đo mỗi làng nên nạp lại trang. `HSM` (binh_canh.js) chỉ là bộ nhớ đệm thuần, vô hại.
**Tiến bộ 60 tháng (làng PL-DR-T4-013, 561 NPC, không lỗi JS, ~515 ms/tháng):** nấc TB 6,96 → 7,0 (trung vị 7, max 11 → 12): gần như đứng yên. Chết 157/561 (28 %). Quan hệ: bạn 85 → 541, thầy trò 62 → 194, đạo lữ 38 → 58, gia đình 55 → 64, **thù 87 → 758**. Người yêu: ở bên 114, tỏ tình 38, thành 22; hẹn 564 / lỡ 56 (~10 %); cưới 13, sinh 22. Trộm 2263 vụ (trong đó «túng» 6937 lượt đếm), thách đấu 1443, bắt 602, chết 126 vụ.
**Đọc số:** tiến bộ tu vi chậm (đúng với mục 10, để lúc cân bằng); thù tăng 9 lần so với bạn 6 lần, trộm / thách đấu nhiều → xem lại ở bước cân (thuongHq, ngưỡng trộm túng).

## Chốt 2026-12-19: «Đến nhà nhau» (B7) + các bước còn lại chia nhỏ
**Chốt người dùng (B7):** NPC↔NPC trước (người chơi sau); tác dụng = **ăn cơm khách** + **ở nhờ** (không cộng điểm tu, không «gửi gắm» — để sau vì dính con nhỏ chỉ là bản ghi); **cho khách trộm nhà chủ**. Nhà là nơi hẹn, không thêm nút / bản đồ. Đơn vị thời gian là tháng. Mọi bộ đếm / bảng nhớ lưu trong `S`, không dùng biến module (xem lỗi `dem_r`).
**B7 — chia nhỏ (mỗi bước xong: bot không lỗi JS + `DO.kiemTra` đạt + ghi TODO + commit):**
- **B7a** hàm nền, chưa đổi hành vi: `nhaCua(p)` (nhà + nút), `moi(chu, khach)` (ân chủ→khách ≥ ngưỡng, hận thấp; đạo lữ / gia đình / thầy trò mặc định được); đếm số cặp đủ điều kiện trên làng cố định.
- **B7b** hẹn tại nhà: `henDung` chọn nơi hẹn = nhà bên mời được; cờ trong `S.hnh` + đoạn kế hoạch tới nút nhà; sổ chỗ ghi «tại nhà X»; không đủ điều kiện thì hẹn ngoài như cũ.
- **B7c** ăn cơm khách: chủ trừ lương trong kho nhà, ân khách→chủ tăng; kho thiếu thì không mời (hẹn ngoài).
- **B7d** ở nhờ: khách không nhà ở nhờ theo tháng thay phòng trọ (`nha_h2` o_tro); hạn tháng, hết hạn / chủ bực thì đi; ân tăng, chủ hao lương.
- **B7e** gặp người trong nhà: người nhà (vợ chồng, con ≥ 18, hầu) có mặt trong sổ chỗ lúc khách ở nhà → cơ hội quen / ân.
- **B7f** khách trộm nhà chủ: khách túng / tham / hận thấp-ân thấp tính cách cho phép → dùng cơ chế trộm nhà sẵn có; hậu quả nặng hơn (hận chủ, tiếng xấu, thế lực chủ trả đũa).
- **B7g** đo 60 tháng làng cố định (số lần tới nhà, ở nhờ, trộm nhà, ân / hận) + kiểm tất định nhiều làng + ghi 138 / TODO.
**Các bước còn lại, chia nhỏ (làm sau B7, theo thứ tự đề nghị):**
- **T1** script kiểm tất định nhiều làng (`tools/he/`, nạp lại trang mỗi làng) để chạy sau mỗi bước, thay vì dán tay.
- **N14a** bàn cơ chế móc người chơi (bảng nhờ ở quán / bảng nhiệm vụ / người quen tới nhờ; `XH.moNC`) → **N14b** bảng nhờ ở quán → **N14c** người quen tới nhờ → **N14d** nhiệm vụ nhận / trả, quan hệ sau việc.
- **P1** người chơi cưới (nút cầu hôn, NPC nhận / từ chối qua CHON, gia phả người chơi) → **P2** con người chơi (bản ghi, đủ 18 mới thành NPC) → **P3** nhà chung (người chơi + vợ / chồng cùng chủ nhà).
- **G1** gia tộc: dữ liệu họ + trưởng tộc + họ hàng xa → **G2** chia gia tài / tranh giành → **G3** chí «chấn hưng gia tộc».
- **C1** bàn cổng chặn vào / ra áp cho NPC (`the_gioi/94` §10) → **C2** làm.
- **K1** đo so với bản trước B4 (dựng bản cũ cổng khác) → **K2** cân số tạm (`thuongHq`, an ủi / quát hầu, `hauTran`, k chia công, tỉ lệ lỡ hẹn, trộm «túng», thù tăng 9×) khi chốt chuyển sang cân bằng.
- Lùi, chờ người dùng: N15 / N16 (thế lực xí chỗ, nút nóng), NPC chí hướng (tốc độ công pháp).

### B7a xong (2026-12-19) — `demo/he/nha_den.js` (DEN), tắt `?den=0`
Hàm nền, **chưa đổi hành vi** (chỉ đọc `S.bond` / `REL`, không dùng số ngẫu nhiên, không biến module): `DEN.nhaCua(p)` (nhà p đang ở), `DEN.nhaMo(chủ)` (chủ sống ở đó, đang ở nút nhà, không đi đường), `DEN.moi(chủ, khách)` (khách không thuộc nhà, không bị giam, không thù, hận chủ→khách ≤ 30, và hoặc quan hệ gần `đạo lữ / gia đình / thầy trò / kết nghĩa` hoặc ân chủ→khách ≥ 50), `DEN.cap()` (quét một lượt), `DEN.dem()` (số liệu). Số tạm `DEN.CF { aMoi 50, hMax 30 }`.
Đo làng PL-DR-T4-013 (561 NPC): đầu ván 24 cặp (đều thầy trò); sau 24 tháng 137 cặp (81 chủ, 111 khách; 100 do ân, 33 thầy trò, 3 đạo lữ, 1 kết nghĩa); sau 60 tháng 259 cặp (104 chủ, 171 khách; 210 do ân). 74 / 137 và 120 / 259 cặp có khách chưa có nhà (đủ chỗ cho ở nhờ B7d); 254 / 259 cặp chủ còn lương trong kho (ăn cơm B7c không bị nghẽn); 147 / 259 khách đang cùng nút. Đạo lữ / gia đình ít vì cùng nhà thì không tính là khách. `DEN.dem()` ~0,4 ms, không đổi S / REL. `DO.kiemTra(12)` đạt (tatDinh, luuNap, tkMoiMoc), S ~294 KB.

### B7b xong (2026-12-19) — hẹn tại nhà (`yeu_doi.js` `henDung`, `YD.CF.pNha` 0,7 tạm)
Khi chọn nơi hẹn: nếu một bên mời được bên kia (`DEN.moi`) thì với xác suất `pNha` hẹn ở nhà bên đó (cả hai mời được → chọn ngẫu nhiên theo hạt). Nút nhà = nút chủ đang đứng nên đường đi / giờ không đổi; mục hẹn có thêm `nha: id chủ`, đếm `yd_hen_nha`. Không mời được thì hẹn như cũ. Chưa có tác dụng riêng (ăn cơm B7c, ở nhờ B7d dùng cờ `nha`).
Đo 24 tháng làng PL-DR-T4-013 (cùng ảnh chụp, `pNha` 0 so 0,7): hẹn 194 → 197, trong đó **13 hẹn tại nhà**; lỡ 18 → 17, đạo lữ 45 → 43, thành 8 → 7 (dao động nhỏ). Ba lần chạy cùng cấu hình khớp nhau; `DO.kiemTra(12)` đạt. Ít vì cần cả «bạn thân hai chiều ≥ 60 / người thân» lẫn «đủ điều kiện mời» lẫn chủ đang ở nhà.

### B7c xong (2026-12-19) — ăn cơm khách (`yeu_doi.js` `anCom`, `nha_den.js` `coCom` / `moiCom`)
Hẹn tại nhà chỉ được chọn khi kho nhà còn đủ bữa (`DEN.moiCom` = mời được + `kho.an ≥ comKho`). Khi buổi hẹn có cờ `nha` xong (cả hai đã tới, trong `NKH.henSau`): chủ trừ `DEN.CF.comKho` 0,5 phần lương (1 phần = 1 tháng cơm nhà) khỏi `h.kho.an`, ân khách→chủ +`DEN.CF.anCom` 4 (số tạm); mỗi hẹn chỉ một bữa (`a.com`); kho hết giữa chừng thì không đãi (`den_het_com`). Cờ lưu trong `S.hnh`, không biến module.
Đo 24 tháng làng PL-DR-T4-013: 14 hẹn tại nhà, 11 bữa đãi (3 hẹn không đủ hai bên tới), kho tiêu 5,5 phần so với 3678 phần mua vào (không đáng kể); không kho âm; ba lần chạy khớp; `DO.kiemTra(12)` đạt, S ~294 KB.

### B7d xong (2026-12-19) — ở nhờ (`nha_den.js` `DEN.chuTai` / `DEN.oNho`, gọi từ `choNgu` trong `nha_h2.js`, `oDau = 'nho'`)
Thứ tự chỗ ngủ: nhà mình > tá túc người thân > **ở nhờ người mời** > nhà trọ > khách điếm > ngủ ngoài. Khách (kể cả người có nhà nhưng đang ở nút khác) chưa có chỗ: xác suất `pXin` 0,5 (hạt theo tháng + người) xin chủ cùng nút mời được (`DEN.moi` + kho đủ), chọn chủ có ân cao nhất. Ghi `p.oNho = { c, t }` (lưu cùng NPC). Mỗi tháng ở: chủ trừ `nhoKho` 0,5 phần lương, ân khách→chủ +`anNho` 2, ân chủ→khách −`bucNho` 1,5 (ở lâu chủ bực dần; thầy trò / đạo lữ / kết nghĩa không tụt dưới ngưỡng mời nên chỉ hết bằng hạn). Hết khi quá `hanNho` 3 tháng, chủ chết / đi xa, hết ân mời, hoặc kho hết; rồi nghỉ `nghiNho` 2 tháng mới xin lại. Số tạm trong `DEN.CF`.
Đo 24 tháng làng PL-DR-T4-013: 210 lượt bắt đầu, 178 kết thúc, 436 tháng-người ở nhờ, ~30 người ở nhờ cùng lúc; khách điếm 10170 → 9809, ngủ ngoài 150 → 120 (nhà trọ chưa có trong 24 tháng đầu; 60 tháng: 618 lượt, tối đa 46 người cùng lúc, 234 lượt trọ). Kho nhà không âm; ba lần chạy khớp; `DO.kiemTra(12)` đạt, S ~294 KB.

### B7e xong (2026-12-19) — gặp người trong nhà (`nha_den.js` `DEN.gapNha`, gọi từ `anCom` ở `yeu_doi.js` và `anNho`)
Mỗi buổi hẹn tại nhà xong (hoặc mỗi tháng khách ở nhờ): tối đa `gapMax` 3 người cùng nhà chủ (không tính chủ, khách, người chơi) đang ở nút nhà, có giờ trùng với khách ≥ `gioGap` 1 trong sổ chỗ (không có sổ thì bỏ lọc này), trúng hạt `pGap` 0,6. Hợp (`2·QH.hop` ≥ `hopXau` −0,3): ân hai chiều +`anGap` 2 × (0,5 + 0,5·hợp); không hợp: ân −1, hận +`hGap` 2. Đếm `den_gap`, `den_khong_hop`, `den_quen` (lần đầu có bond). Số tạm trong `DEN.CF`.
Đo 24 tháng làng PL-DR-T4-013: 153 lần gặp, 8 không hợp (5 %); **`den_quen` = 0** vì trong làng ai cũng đã có bond sẵn (9000+ bond) nên «quen mới» chưa có chỗ dùng — tác dụng thực là ân / hận. 60 tháng: 312 lần, 16 không hợp. Ba lần chạy khớp; `DO.kiemTra(12)` đạt, S ~294 KB.

### B7f xong (2026-12-19) — khách trộm nhà chủ (`nha_den.js` `DEN.tromNha`; `xa_hoi.js` thêm `XH.trom` để gọi lại cơ chế trộm sẵn có)
Gọi sau mỗi buổi hẹn tại nhà (`anCom`) và mỗi tháng ở nhờ (`anNho`). Khách không phải người trọng nghĩa / chính trực / nhân từ (`tg ≥ 0,35` thì thôi), và hoặc **túng** (bạc < `tungLuong` 8 × lương) hoặc **tham mà nhà chủ giàu** (`tham/co_hoi ≥ 0,35`, `NHA.giau ≥ 2`); trúng hạt `pTrom` 0,1 (×1,3 nếu túng); qua cân nhắc hậu quả `HQ.can('trom')` (không «cho» thì bỏ, đếm `den_trom_bo`); rồi gọi `XH.trom(khách, chủ, nút nhà)` — cùng xác suất lấy được / bị bắt quả tang / báo quan như trộm thường. **Nặng hơn trộm thường:** nếu chủ biết / nghi (hận chủ→khách tăng): hận +`hPhanBoi` 20, ân −`aPhanBoi` 30, tiếng «vong ân» (`TNP.tieng`), khách mất chỗ ở nhờ; hận > `hMax` thì `DEN.moi` tự đóng cửa với khách đó.
Đo 24 tháng làng PL-DR-T4-013: 2 vụ (2 bị lộ), 25 lần `HQ.can` chặn; 60 tháng: 7 vụ, 6 bị lộ, 2 người mang tiếng vong ân; thù 428 → 449 / 24 tháng (dao động). Hiếm đúng ý (trộm thường ~1080 vụ / 24 tháng). Ba lần chạy khớp; `DO.kiemTra(12)` đạt, S ~294 KB.

### B7g xong (2026-12-19) — đo tổng hợp B7
Làng PL-DR-T4-013 (561 NPC), 60 tháng (đo ở B7f, mọi cơ chế B7 bật): ở nhờ 668 lượt, gặp người nhà 313, ăn cơm khách 11, trộm nhà 7 (6 bị lộ, 2 vong ân). Kiểm tất định + nạp lưu + tkMoiMoc + hàm (`DO.kiemTra(12)`), nạp lại trang cho mỗi làng: PL-DR-T4-013, PL-VT-T4-002, PL-VT-T4-011 đều đạt. Chưa có lỗi JS. Việc còn lại của B7: B7h (chủ/khách cân nhắc lợi hại thay ngưỡng cố định) và phòng trọ có hầu.

### B7h xong (2026-12-19) — chủ / khách cân nhắc lợi hại (`nha_den.js` `DEN.can/chapNhan/muon`; `nha_h2.js` `NHA.hauNho`, khách ở nhờ chia phần hầu)
Trước đây ở nhờ / ăn cơm chỉ theo ngưỡng (ân ≥ 50, kho đủ). Nay thêm cân nhắc (số tạm, quy đổi bạc/tháng):
- **Chủ** (`DEN.chapNhan`): lợi = `giaAn 20 × ân/100 × (1 + 2·trọng nghĩa/nhân từ) × (1,5 nếu người thân)`; hại = (cơm `comKho × giaPhan` + **phần hầu loãng đi** khi thêm khách + nguy cơ mất đồ `pTrom × (1 − ân/200) × lương × 3` nếu khách túng/tham) × (1 + tham của chủ). Lợi ≥ hại mới nhận. Dùng cho cả hẹn ăn cơm (không tính hầu) và ở nhờ.
- **Khách** (`DEN.muon`): lợi = tiền phòng khỏi trả `phiPhong 15` + phần hầu nhà chủ chia cho mình; hại = mang ơn `noAn 4 × (1 + 2·chính trực)`. Chọn chủ có điểm cao nhất (hầu nhiều thì hấp dẫn), không nhận thì xin chỗ khác / ra nhà trọ.
- **Buff gia đình cho khách ở nhờ:** `h.nho` (ghi mỗi tháng trong `S.gd.nha`, tính lại ở `DEN.chuTai`) → `coMat` của nhà chủ có thêm khách → mẫu số chia phần hầu rộng ra (chủ giảm, khách hưởng `F/(F+H)` như người nhà qua `NHA.hao`).
Đo làng PL-DR-T4-013: 24 tháng ở nhờ 217 → 112 lượt (chủ từ chối 503 lượt cân nhắc); 60 tháng 361; hai lần chạy khớp; `DO.kiemTra(12)` đạt. Buff hầu hiếm xảy ra (hầu ít): hao nhỏ nhất của khách 24 tháng = 1,0; 60 tháng 0,87.

### Phòng trọ có hầu xong (2026-12-19) — `nha_h2.js` (`CF2.phiRieng` 25, `h.rieng`, `p.oDau='rieng'`, `p.troH`)
Nhà trọ **có hầu đang làm** thì khách bỏ thêm `phiRieng − phiTro` (10 bạc) lấy phòng riêng nếu **phần hầu chia cho mình** (`x1 = F/(F+H)` kiểu cũ, chia cho chủ + khách đã ở + mình) × lương × `giaTu` ≥ tiền thêm → giảm hao tinh lực (= tâm lực, một thứ) qua `them(p)` / `NHA.hao`. Chủ trọ thu thêm trong `kinhDoanh`. Khách đông thì phần loãng nên tự bão hoà (không ai bị chặn). `giaHau` chỉ tính phần của người nhà (khách ở nhờ / phòng riêng không làm chủ thuê hầu thừa).
Đo: làng PL-DR-T4-013 chỉ có 1 nhà trọ, chưa có hầu nên tự nhiên 0 phòng riêng (63 lượt trọ thường / 60 tháng). Thử ép hầu vào nhà trọ đang chạy: 66/70 lượt trọ chọn phòng riêng, hao của khách 0,95. `DO.kiemTra(12)` đạt.
**Việc sau (K):** chủ trọ chưa tự thuê hầu vì phòng riêng (giá trị thu thêm chưa vào `giaHau`); hầu nghỉ việc sau ~6 tháng trong thử ép là do kho nhà; cân số `phiRieng`.

### Xử lý việc dở của phòng trọ có hầu (2026-12-19)
- **S 1536 KB:** không phải lỗi. Trang mới: `DO.kiemTra(12)` ra 296 KB (S ban đầu 23 KB); con số 1536 là do đo sau khi đã chạy 60 tháng trong cùng trang.
- **Hầu nghỉ sau ~6 tháng:** chạy lại thấy hầu giữ đủ 10 tháng, lần trước là hầu chết / rời nhà theo cơ chế sẵn có, không do phòng riêng.
- **Chủ trọ tự thuê hầu vì phòng riêng:** thêm `giaRieng(h)` vào điều kiện thuê hầu đầu tiên (`nha_h2.js`): thu thêm ước = `min(khách tháng trước, muc × phongMuc) × pRieng 0,5 × (phiRieng − phiTro)`. Sửa giá `phiRieng` 25 → **60** vì lương hầu ≈ 90 bạc/tháng (SK.luong trung vị 270 × 0,34): với 25 thì khách dư 10 bạc không đủ trả hầu, 60 thì khách vẫn lời (phần hầu × lương × 4 ≈ 100). Với 8 khách/tháng `giaRieng` = 180 ≥ công hầu → chủ trọ muốn thuê.
- **Giới hạn còn lại (không do phòng riêng):** thuê hầu chỉ lấy người túng (bạc < lương × 3) cùng nút; làng PL-DR-T4-013 chỉ có 1 ứng viên cả làng, không ai cùng nút, nên chủ trọ chưa thuê được hầu trong thử 24 tháng (thue_hau toàn làng 3–5). Cơ chế chạy khi có người cần việc; nguồn người cần việc là việc của nhóm chậu tiêu / việc làm (N4).

### Công chào động + thêm phòng trọ (2026-12-19) — `nha_h2.js`
**Nguyên nhân thiếu người:** thuê người làm / hầu / tuỳ tùng chỉ nhận người túng (bạc < lương × 3) **và không có công pháp** (`!p.k`) cùng vùng; ở làng đo chỉ còn ~1 phàm nhân rảnh, 456/562 người rảnh nhưng đã có công pháp → thuê hầu cả làng 4 lần / 60 tháng.
**Sửa (số tạm):**
- **Công chào động** `h.mCong[k]` (hệ số 1 → `mTran` 2,5, bước `mBuoc` 0,25): không ai nhận thì lần sau chào cao hơn; chào quá giá trị với chủ (predicate thuê không đạt) thì hạ bớt; thuê được thì chốt `h.cong[k]` và công trả hằng tháng = lương × hệ số (`luong(p,k,m)`). Chào cao mở rộng nhóm nhận việc: ngưỡng túng nhân m, và người **có công pháp** nhận được khi m ≥ `mTuSi` 1,5 và nấc ≤ `nacThue` 8.
- **Thêm phòng trọ:** khi khách tháng này đầy `capPhong(h) = muc × phongMuc + h.phong`, còn người cần chỗ (`khachCho[nút] > khách`), phòng hoàn vốn trong `hoanVon` tháng (`phiTro × hoanVon ≥ giaPhong 120`), kho đủ, xác suất `xsPhong` 0,3, tối đa `phongThemMax` 8 → xây 1 phòng (`h.phong`, trả `giaPhong`, vốn nhà tăng). Hiển thị chỗ ở bảng nhà (`nha_so.js`).
**Đo làng PL-DR-T4-013 (trước → sau):** thuê hầu 60 tháng 4 → 77, nhà có hầu 3 → 36; hầu trong nhà trọ 0 → 17/43 tháng-nhà-trọ; phòng riêng 0 → 53 lượt; thuê tuỳ tùng 52, gia sư 48; thêm phòng 1; công chào tối đa 2,5. Hai lần chạy khớp, `DO.kiemTra(12)` đạt, S 296 KB.
**Chưa làm:** giao diện người chơi chọn phòng trọ / phòng riêng (người chơi chưa có bước ngủ trọ trong demo chính, `choNgu` chỉ duyệt NPCS).

### Nút thuê phòng cho người chơi (2026-12-19) — `nha_h2.js` (`troMo`, `troNC`, lệnh `thue_tro` / `thue_rieng`, `S.troThue`)
Ở nút có nhà trọ đang chạy (có người trông, còn phòng, chưa thuê tháng này) bảng nhà hiện «Thuê chỗ ngủ tháng này»: **phòng trọ** `phiTro` 15, **phòng riêng có hầu** `phiRieng` 60 (chỉ khi trọ có hầu đang làm) kèm số % bớt hao tinh lực và «đáng ~N bạc» (= phần hầu chia × lương × `giaTu`; ghi «không lời» nếu < tiền thêm) để người chơi tự cân nhắc. Trả bạc vào kho nhà trọ, chiếm 1 phòng; một lần / tháng (`S.troThue = {nha, t, rieng}`). Phòng riêng: `them(S)` tính phần hầu của nhà trọ (người chơi vào mẫu số `coMat`) → `NHA.heTam` giảm trong tháng, sang tháng hết. Phòng thường chỉ mất bạc + giữ chỗ (người chơi chưa có cơ chế ngủ ngoài hao hơn nên phòng thường chưa có lợi riêng — việc sau nếu thêm).
Kiểm trong trình duyệt (làng 013, tháng 48): hiện đủ 2 nút, thuê phòng riêng −60 bạc, kho trọ +60, hao 1 → 0,87 (−13 %), thuê lần 2 bị từ chối, sang tháng hết hiệu lực; không lỗi console; `DO.kiemTra(12)` đạt.

### Không chỗ ngủ: hao +10 %, trộm nhắm người ngủ ngoài (2026-12-19) — `nha_h2.js` (`CF2.haoNgoai`, `tromNgoaiX`, `tromNgoaiBac`, `tromDotNhap`, `khoTro`, `khoNha`; `NHA.choNC`), `xa_hoi.js` (`noiKin`, `ngoaiMoi`), `nha_den.js`
- **Hao tinh lực (= tâm lực) +10 %** khi không có chỗ ngủ: NPC `oDau === 'ngoai'` → `NHA.hao × haoNgoai 1,1`; người chơi `choNC() === 'ngoai'` (không ở nhà mình tại nút, chưa thuê trọ tháng này) → `NHA.heTam × 1,1`. Thuê phòng trọ (15 bạc) bỏ phần hao thêm → phòng thường có lợi thật.
- **Trộm nhắm người ngủ ngoài:** `xs × tromNgoaiX 2,5`, và là con mồi dễ nên kẻ tham / liều (`tham, co_hoi, ta_ac`) nhắm vào dù ít của (bạc ≥ 0,3 ngưỡng thường, không cần thù, không cần hơn mình gấp đôi); lấy được dễ hơn (`tromNgoai` +0,15 sẵn có).
- **Người có chỗ ngủ** (nhà, ở nhờ, người thân, trọ, phòng riêng, khách điếm) chỉ bị trộm khi kẻ trộm **chọn đột nhập**: phải là người tham / liều (`tham, co_hoi, am_hiem ≥ 0,35`) và qua một quyết định cho cả kỳ `tromDotNhap` 0,35 (không nhân theo số lần gặp trong kỳ gộp); đột nhập khó hơn: lấy được −`khoTro` 0,15 (trọ, phòng riêng, điếm) / −`khoNha` 0,25 (nhà, ở nhờ, người thân). Khách đang ở trong nhà chủ (B7f `tromNha`) không phải đột nhập (tham số `trong`).
- **Người chơi** (`NHA.tromNC`): ngủ ngoài ×2,5 khả năng bị nhắm + dễ mất hơn; có nhà / trọ ×0,35 và khó lấy hơn.
Đo làng PL-DR-T4-013 (tỉ lệ vụ trộm / người-tháng theo chỗ ngủ, 24 tháng): khách điếm 6,9 % → 3,0 %, nhà 5,5 % → 2,2 %, ngủ ngoài 6,6 % → 10,4 % (60 tháng: 13,6 %), trọ 2,5 %; tổng trộm 887 → 394 / 24 tháng. Hai lần chạy khớp, `DO.kiemTra(12)` đạt. Kiểm người chơi: ngủ ngoài hao 1,1, thuê trọ về 1,0.
**Lưu ý:** tổng số vụ trộm giảm hơn một nửa vì ~97 % người ngủ khách điếm (có chỗ ngủ) nay phải bị «đột nhập» mới bị trộm; hạng mục K (cân số trộm) sẽ chỉnh lại nếu muốn nhiều hơn.

### T1 xong (2026-12-19) — `demo/he/do_nhieu_lang.js` (DOL, không nạp trong index)
`DOL.chay([chỉ số làng…], {thang})`: mỗi làng một iframe `index.html` mới (trang sạch, tránh rò rỉ bộ nhớ đệm / biến module giữa các làng), chọn làng bằng cách vá `Math.random` rồi bấm `#st_go`, nạp `do_npc.js` và chạy `DO.kiemTra`; kết quả `window._dol.kq[] = {i, nut, tatDinh, luuNap, tkMoiMoc, ham, kb, loi, giay}`, `_dol.dat` = mọi làng đạt và không lỗi JS. Biến `const` cấp script không nằm trên `window` nên đọc bằng `eval` trong iframe. Thử 4 làng (12, 31, 40, 5): đều đạt, S ~267 KB, ~17 s/làng. Hướng dẫn một dòng ở `CLAUDE.md`.

### Chốt N14a (2026-12-19) — bàn cơ chế móc người chơi
Đã có sẵn: `hen.js` (hàng đợi lời mời, 5 lời, trần mỗi loại), `nho_toi.js` (NPC nhờ: dằn mặt / kiếm nguyên liệu / rủ săn; chữa thương ở `nho_va`), `nhiem_vu.js` (bảng thanh trừng thú, treo thưởng), `bang_huyen.js` (đăng tìm vật), `nho.js` (hợp đồng NPC↔NPC). Thiếu: nợ ơn sau việc, lời nhờ loại mới gắn nhà / trọ, NPC mời lại người chơi, bảng tin quán gom chung.
**Người dùng chốt:** có **mượn bạc**; có **NPC mời người chơi ăn cơm / ở nhờ** (mở `DEN.moi` cho người chơi); thứ tự **N14d → N14c (xin ở nhờ, xin việc hầu, mượn bạc) → NPC mời người chơi → bảng tin quán**. Mọi loại mới dùng chung hàng đợi `HEN` (trần mỗi loại), từ chối không phạt với người lạ, không có nhà / bạc thì không nhờ loại đó.

### N14d xong (2026-12-19) — `demo/he/nguoi_quen.js` (NQ, nạp sau hen.js, tắt `?nq=0`), `nho_toi.js`
Hiện trạng đã có «ơn»: `p.an` (TQ, «mang ơn bạn», phai 1,5 / tháng) do `TQ.an` ghi khi người chơi giúp (thuốc, cho vay lúc túng…). N14d không thêm trường mới:
- **Ghi ơn khi xong việc họ nhờ:** `nho_toi.js` gọi `TQ.an` — đánh dằn mặt / kiếm đồ `anViec` 10, đi săn xong `anSan` 8 (trước chỉ cộng hảo cảm).
- **Đáp ơn:** NPC có `an ≥ anDap` 15, còn bạc ≥ 1,5 lương, cách lần trước ≥ 4 tháng → lời mời `dap_on` (trọng số `0,35 × an/100 × (1 + trọng nghĩa / nhân từ / hào phóng)`, xếp hàng ở `HEN`, trần 1 / tháng): tặng quà `lương × (0,4…1,0 theo ân)` (≤ nửa số bạc họ có). Nhận → ân −8 (đã đáp một phần), hảo cảm +2; khéo từ chối → hảo cảm +1 (người chính trực mặc định từ chối).
- **Chưa làm (cần quyết cơ chế):** «tin lan tiếng nhiệt tình» — `TNP` chỉ có tiếng xấu (chết, bắt cóc, cướp, ăn chặn, vong ân), chưa có kênh tiếng tốt; thêm là một cơ chế mới nên để N14e nếu người dùng muốn.
Kiểm: gán `an` 60 → `dap_on` trọng số 0,25, quà 8 bạc, nhận được −8 ân +2 hảo cảm, cooldown 4 tháng; `TQ.an` trả 10 sau xong việc; 3 làng (12, 31, 40) `DOL` đạt.

### N14c xong (2026-12-19) — `demo/he/nguoi_quen.js`, `nha_h2.js` (NHA.hauTrong/luong/thueTay), `nha_den.js`
Ba loại lời nhờ mới vào `HEN` (mỗi loại trần 1 / tháng), chỉ khi người chơi có nhà (`S.nhaO`):
- **xin_o_nho** (hảo cảm ≥ 10, chưa có nhà, ngủ ngoài hoặc túng, kho cơm ≥ 1, tối đa 2 khách): nhận → `p.oNho={c:'nc'}`, mỗi tháng trừ 0,5 kho cơm, hạn 3 tháng, +ân nhẹ; hao tinh lực như có chỗ ngủ; khách túng và không trọng nghĩa có 8 %/tháng thò tay lấy 20 % bạc mang theo rồi bỏ đi (mất hảo cảm, tiếng vong ân). Hết lương thực hoặc hết hạn thì họ dọn đi, 2 tháng sau mới xin lại.
- **xin_hau** (hảo cảm ≥ 5, chưa có việc, ô hầu trống, nấc ≤ 8): nhận → vào ô hầu của nhà người chơi, công theo `NHA.luong` như hầu thuê thường, trả từ kho nhà.
- **vay_bac** (hảo cảm ≥ 10, túng): vay 4 × lương, hạn 4 tháng; tới hạn trả đủ → hảo cảm +3; trả ≥ nửa → hảo cảm −1; không đủ → gia hạn 2 tháng một lần, rồi quỵt: hảo cảm −5, kẻ tham mang tiếng vong ân. Bảng nhà hiện khách ở nhờ và khoản cho vay.
Bộ nhớ ở `S.nq` (cooldown `c_*`, danh sách `vay`). Từ chối không phạt; người chơi mô phỏng tự nhận ở nhờ / hầu, cho vay nếu hào phóng hoặc nhân từ.
Kiểm: ba lời mở đúng, nhận thành công (kho 5 → 3,5; hầu vào ô; cho vay −bạc rồi thu lại đủ); DOL 4 làng (12, 31, 40, 5) đạt. Lỗi đã sửa: cooldown trùng khoá với danh sách nợ. Chưa kiểm: vụ khách thò tay thật, đo tần suất 60 tháng.

### NPC mời người chơi xong (2026-12-19) — `demo/he/nguoi_quen.js` (N14e)
Chủ nhà đang đứng ở nút có nhà mình, hảo cảm ≥ 20, kho cơm ≥ 1,5 → lời mời vào `HEN` (trần 1 / tháng mỗi loại, cách mỗi chủ 4 tháng):
- **moi_com:** một bữa — kho chủ −0,5, người chơi hồi 15 % tinh lực tối đa, hảo cảm +2.
- **moi_o** (chỉ khi người chơi đang ngủ ngoài, chưa thuê trọ tháng này): ở nhờ tháng đó như phòng trọ (`S.troThue` có `moi`), hết hao thêm 10 % và bớt bị trộm, kho chủ −0,5, hảo cảm +3. Không mất bạc.
Từ chối không phạt. Trọng số tăng theo hảo cảm và tag hào phóng / trọng nghĩa / nhân từ. Kiểm: hai lời mở và giải đúng (tinh lực 10 → 33, kho 5 → 4,5 → 4; chỗ ngủ ngoài → trọ, hao 1,0); DOL 4 làng đạt. Chưa đo tần suất 60 tháng với người chơi mô phỏng.

### Đổi N14c/d/e sang cân nhắc (2026-12-19) — `demo/he/can_nhac.js` (CN), `nguoi_quen.js` viết lại; xem `the_gioi/139` nhóm B#1–2
Lõi `CN`: `he(p, tăng[], giảm[])` hệ số theo tag, `nhieu` nhiễu tất định, `w(điểm)` trọng số hàng đợi, `chon` chọn phương án. Mốc đơn vị: `CN.G()` = phí trọ 15 bạc, `CN.L(p)` = `SK.luong`.
Bỏ mọi cổng hảo cảm / bạc cứng; còn lại chỉ cơ học (người chơi có nhà, sức chứa, kho đủ cơm, hạn, cách nhau 3–4 tháng).
- xin ở nhờ = so ngủ ngoài (0,1·L hao + 7,5 % bạc trộm) / thuê trọ / ở nhờ (xấu hổ × (1−khả năng được nhận) + mang ơn); xin hầu = (công + ăn ở)·độ túng − tự ái; vay = số 40 % phần thiếu 2 tháng chi tiêu, lợi − ngại nợ (trọng nghĩa / chính trực ngại hơn, tham / cơ hội ít ngại).
- Trả nợ tới hạn: «giữ» (tham tiếc hơn) so «giá khi quỵt» (nền 0,9 + chính trực / trọng nghĩa / sĩ diện + hảo cảm); không đủ sức → gia hạn rồi trả phần có. Khách ở nhờ thò tay: lợi lấy được × độ túng − (nguy cơ lộ × chỗ ở + hảo cảm) − giá lương tâm; lộ là kết quả thế giới (`pLo`).
- Đáp ơn = ân × giá × tính cách, không quá bạc dư; chủ nhà mời cơm / ở nhờ = quý (hảo cảm × trọng nghĩa / nhân từ, thương khi kiệt sức / ngủ ngoài) − cơm quý dần khi kho cạn × tham. Người chơi mô phỏng cho vay theo lợi − hại + ước tỉ lệ quỵt của người vay (tag + hảo cảm).
Còn tạm (chưa cân nhắc): người chơi mô phỏng nhận hết ở nhờ / hầu / mời; người chơi thật chọn tay.
Kiểm: ba lời mở đúng; kẻ tham vay rồi quỵt (hảo cảm −5), người chính trực không vay; khách ở nhờ chọn theo tính cách; DOL 4 làng đạt, 17–19 s/làng (không chậm hơn). Trong 36 tháng ngầm, người chơi giàu nhà đầy nên lời nhờ hiếm — đúng logic (không ai túng quanh nút); chưa đo tần suất khi người chơi nghèo / nhiều NPC túng.
