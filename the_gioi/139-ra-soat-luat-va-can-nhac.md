# 139 — Rà soát: chỗ nào bot đang bị luật áp, chỗ nào tự cân nhắc (2026-12-19)

**Nguyên tắc chốt (người dùng 2026-12-19):** luôn ưu tiên cơ chế để bot TỰ CÂN NHẮC (lợi/hại cùng đơn vị, theo tính cách + hoàn cảnh, chọn điểm cao nhất, nhiễu nhỏ tất định như `hau_qua.js`) thay vì luật. Luật chỉ để test hoặc khi (a) kết quả quá rõ ràng, (b) khó cân nhắc, (c) hiệu năng bị ảnh hưởng lớn. Chấp nhận tốn tài nguyên hơn; mục tiêu là hợp lý, chiều sâu, tự do của bot.
Phân biệt: **quyết định của bot** (nên cân nhắc) ≠ **kết quả của thế giới** (bắt được trộm không, thương nặng không, tin sai lệch: xác suất là hợp lý, giữ).
Phạm vi rà: grep các module quyết định (`RNG.bam`/`rr`/ngưỡng `CF`) ở nha_den, nha_h2, nguoi_quen, nho_toi, tim_den, hen, xa_hoi, truy_sat, hau_qua, nho, yeu_doi, chon, tin_lan, cong_chan, bi_canh, tranh_doat, doan, nhu_cau, tu_tim. Chưa đọc kĩ toàn bộ ~120 file `he/`: mục "chưa rà" cuối file.

## A. Đã cân nhắc thật (giữ, dùng làm mẫu)
- `DEN.can / muon / chapNhan` (nha_den): chủ và khách tính lợi (ân, phí, phần hầu) − hại (cơm, rủi ro trộm) theo tag.
- `NHO.dat` (nho.js): chủ chọn tự làm / nhờ / thuê / treo bảng theo điểm.
- `hau_qua.js`: chọn phản ứng theo điểm + nhiễu 0,12 tất định.
- `CHON` + `yeu_doi.js`: hành động theo công thức tag (áp lực), người yêu tự hình thành.
- Thuê hầu / mở nhà trọ / xây phòng (`nha_h2`): so lợi nhuận kì vọng với giá.

## B. NÊN ĐỔI sang cân nhắc (xếp theo ưu tiên)
| # | Chỗ | Hiện là | Đổi thành |
|---|---|---|---|
| 1 | `nguoi_quen.js` 6 loại (xin ở nhờ, xin hầu, vay, đáp ơn, mời cơm, mời ở nhờ) | cổng cứng (hảo cảm ≥ x, bạc < k·lương) + trọng số hằng `w·hc·(1+tag)` + trần/cooldown | Điểm lợi−hại từng bên: người xin so phương án (thuê trọ, tự kiếm việc, vay người khác, đi tiếp) theo thiếu hụt thật; chủ nhà tính cơm/rủi ro/ơn/an toàn nhà. Số vay = phần thiếu thật, người cho vay đánh giá khả năng trả + tin cậy. |
| 2 | Khách ở nhờ thò tay (8 %/tháng), quỵt nợ (luật trả/gia hạn/quỵt) | xúc xắc + luật thang | Lợi (số lấy được/nợ) − hại (bị lộ, mất chỗ ở, tiếng xấu, hận) theo tham/liều/chính trực; trả nợ theo sức + giá phải trả. |
| 3 | `nha_den`: `pXin` 0,5, `pTrom` 0,1, ngưỡng `aMoi 50`, `hMax 30` | tung xu + ngưỡng cứng | Xin khi lợi > hại (bỏ pXin); trộm theo điểm; ngưỡng thành một phần điểm. |
| 4 | `xa_hoi.js` (trộm, âm mưu ám sát, hãm hại, chế giễu, thách đấu) | ngưỡng thù h ≥ 25/36/40/68 + tag ≥ tagXau + xúc xắc | Điểm: lợi (của, hả giận, địa vị) − hại (bị bắt: coQuan, phạt, tiếng, trả thù) theo tính cách. Giữ xác suất cho kết quả (lấy được, bị phát hiện, ra tay thành). |
| 5 | `truy_sat.js` chọn loại truy sát (sát thủ/độc/vu oan/đo xét/bảo kê/uy hiếp) | `tr(tag) ≥ N` + `rr < xs` | Điểm theo mục tiêu, tài lực, rủi ro bị lần ra. |
| 6 | `tim_den.js` `TIM.trongSo` + `nho_toi` `NTD.them` | trọng số hằng W.*, ngưỡng A.* | Mỗi NPC có nhu cầu thật (túng, bị ức hiếp, cần đồ) → điểm; tận dụng `NHO.dat`. Giữ phần chọn tần suất hiển thị. |
| 7 | `cong_chan.js` lính gác nhận hối lộ / bỏ qua (`xsHoiLo`, `xsLan`) | xác suất công thức | Gác tính lợi (bạc) − hại (bị phạt, tiếng) theo tham/chính trực. Thấp, làm sau. |

## C. GIỮ nguyên (có lý do)
- **Kết quả thế giới, không phải quyết định:** bắt được trộm (`rr('bat')`), phát hiện/nghi (`trp`,`trn`), thắng thua giao đấu (`danh`), thương tích bí cảnh/tranh đoạt (`pThuongNpc`, `CF.thuong`), tin sai lệch/trễ (`tin_lan` `saiHoa`), hoà giải thành (`mc`), thành bại nhờ che giấu/bảo kê (`truy_sat` phản ứng người chơi `tr/bq/hg`).
- **Hiệu năng:** `tin_lan` lan tin theo xác suất gộp kỳ `1−(1−q)^K` cho mọi NPC mỗi tháng; `mo_phong`/`nhu_cau` tick hằng ngày cho cả làng; cắt trần hàng đợi `HEN`.
- **Cơ học/giới hạn cấu trúc:** sức chứa (tối đa 2 khách, ô hầu, số phòng), hạn ở nhờ/nợ, cooldown giữa các lần xin (chống spam giao diện), `RNG.bam` tất định (kiểm lặp được).
- **Dữ liệu thiết kế đã chốt** (G0–G9: công thức tu luyện, đột phá, hấp thụ…): không áp quy tắc này lại, theo bảng số của thiết kế.

## D. Chi phí tính toán (ước, chưa đo riêng)
Cân nhắc nhân thêm một hàm điểm mỗi (người × phương án), cùng bậc với luật. Nguy cơ thật chỉ là bùng nổ cặp O(N²) nếu không lọc. Cách giữ nhẹ: chỉ xét ứng viên cùng nút/có giờ trùng (`SC.capNut`), cắt sớm khi điểm đầu đã âm, cache điểm trong tháng, nhiễu tất định thay `Math.random`. Mỗi bước đổi sẽ đo `DOL` (giây/làng) trước–sau.

## E. Cách đổi (đề xuất, một hàm lõi dùng chung)
`CN.diem(npc, phuongAn, boiCanh)` = Σ lợi·(trọng tag) − Σ hại·(trọng tag) + nhiễu nhỏ tất định; mỗi loại hành động chỉ khai báo danh sách lợi/hại (đơn vị bạc quy đổi như `DEN.can`). Bước 1: viết lõi + chuyển nhóm B#1–2; kiểm `DOL` + đếm tần suất 60 tháng; sau đó B#3 → #4 → #5 → #6 → #7.

## F. Chưa rà
Các file không nằm trong danh sách phạm vi ở đầu mục (vd. `sinh_hoat`, `di_san`, `che_tac`, `vuon`, `luong_thuc`, `ky_nang`, `chi_huong`, `dan`…): cần rà sau, cùng tiêu chí A/B/C.

## G. Module Cân nhắc tổng quát — bản thử (2026-12-19) — `demo/he/can_nhac.js` + `demo/he/cn_danh_muc.js`
Ý của người dùng: hàm cân nhắc chung; mỗi hành động chỉ khai báo trường lợi / hại; tính cách, xu hướng, hảo cảm là biến ngoài tác động công thức; thêm yếu tố mới (tà tu, độc chướng…) chỉ viết một công thức + chèn vào hành động bị ảnh hưởng.
- **Yếu tố** `CN.dangKyYT(id, {tinh(ctx), nhay:{tang,giam}})`: độ lớn ≥ 0 bằng bạc. **Hành động** `CN.dangKyHD(id, {nhu, loi:[[yt,hệ số]], hai:[…], khaThi, nhieu})`. **Bộ lọc người quyết định** `CN.loc` (xu hướng / chí hướng / hảo cảm tác động lên mọi yếu tố).
- Một lần chọn = `CN.quyet(a, CN.nhu('cho_ngu'), ctx)`: chấm TỪNG hành động cùng nhu cầu (mỗi cái chạy qua các yếu tố của nó × tính cách × bộ lọc) → so điểm → chọn cao nhất (+ `hon` để đổi ra trọng số). `CN.giaiThich` in từng khoản (gỡ lỗi / hiện cho người chơi).
- Danh mục hiện có 17 yếu tố, 11 hành động, 4 nhu cầu (chỗ ngủ, thiếu tiền, khách ở nhờ, chủ nhà mời).
- **Đối chiếu với `nguoi_quen.js` (tắt nhiễu, 200 NPC):** chỗ ngủ 200/200 cùng lựa chọn, vay và xin hầu 200/200 cùng kết luận, lệch điểm ≤ 1e-15 → cùng công thức, chỉ đổi dạng khai báo.
- **Thêm tà tu = 2 dòng:** `CN.dangKyYT('ta_tu_ngoai', …)` + `CN.hd.ngu_ngoai.hai.push('ta_tu_ngoai')`: điểm ngủ ngoài −27 → −64,5 mà không sửa hàm nào khác; bộ lọc `CN.loc` cho người tu tà ít sợ.
- **Chi phí:** 3,9 µs / một lần chọn 3 phương án (cũ 0,8 µs), ~5 lần nhưng vẫn bé hơn mọi thứ khác (1000 NPC·tháng ≈ 4 ms).
- Chưa nối vào `nguoi_quen.js` (còn dùng `dx*` cũ, kết quả giống hệt). Bước kế: chuyển 6 loại sang `CN.quyet`, rồi nhóm 3–5.

### G.2 Hệ số cá nhân có thể âm + tu vi / đồ mang theo (2026-12-19)
Phản hồi người dùng: danh sách lợi/hại phải có trọng số, và mức scale theo từng NPC (chiến binh coi tà tu là thấp / thậm chí cơ hội; người tu vi cao, có đồ phòng thân thì hại ngủ ngoài nhẹ đi).
- Trọng số có ở **hai tầng**: hệ số riêng của HÀNH ĐỘNG cho mỗi yếu tố (`['hao_ngoai', 1.5]`), và hệ số CÁ NHÂN của người quyết định cho yếu tố đó.
- Hệ số cá nhân = 1 + Σ quy tắc của yếu tố: `nhay {tang, giam}` (cũ) · `quy: [{tag:[…], k}]` · `quy: [{fn:(a,ctx)=>delta}]` (tu vi `CN.manh(a, mức)`, đồ phòng thân `CN.co(a,'bua')`, nghề, chí hướng…). Khi có `quy` hệ số được phép **âm** (đảo hại thành lợi) trong [−1, 3].
- Thử: `ta_tu_ngoai` (mức 2): người phàm yếu hệ số 2,0 (hại −150, chọn xin ở nhờ); chiến binh nấc 9 −0,36 (thành lợi +27 → chọn ngủ ngoài, ưu tiên ở ngoài); tu sĩ cao có bùa −0,30 (cũng ngủ ngoài); chiến binh nấc 2 vẫn sợ (1,64). `hao_ngoai`, `trom_ngoai` cũng giảm theo tu vi / bùa.
- Chưa có dữ liệu: **phẩm** dược liệu / đồ của NPC (`p.vat` chỉ đếm thuốc / bùa / độc) → muốn quy tắc theo phẩm cần thêm trường phẩm.

### G.3 Đã chuyển sáu loại sang CN (2026-12-19)
`nguoi_quen.js` chỉ còn dựng `ctx` rồi gọi `CN.quyet` / `CN.xet`; công thức nằm ở `cn_danh_muc.js` (thêm yếu tố `on_nghia`, `giu_tien`, `mat_tin`, `rui_ro_khach`; hành động `dap_on`, `tra_no`, `moi_o`). Người thiếu tiền nay chọn giữa **vay / xin làm hầu / chịu túng** (một lần quyết định, trước là hai trọng số riêng). Trả nợ, thò tay, đáp ơn, mời cơm / ở nhờ đều qua CN. Kiểm: DOL 4 làng đạt, 16–17 s/làng (không chậm); vay → kẻ tham quỵt, xin ở nhờ / hầu / đáp ơn đúng.

### G.4 Nhóm 3 xong: `nha_den.js` qua CN + tối ưu lõi (2026-12-19)
- `DEN.can` (chủ cho ở), `DEN.muon` (khách muốn), `DEN.tromNha` (khách trộm nhà chủ), `DEN.oNho` (xin ở nhờ) dùng `CN` (hd `chu_cho_o`, `o_nho_npc`, `tho_tay`; yếu tố `hau_chia`, `hau_loang`, `rui_ro_trom_khach`, `mang_on`…). **Bỏ** `pXin` (tung xu 0,5), `pTrom`, `tagTot`, `tagXau`, `tungLuong`. Khách tự so ở nhờ ↔ thuê trọ ↔ ngủ ngoài; khách trộm khi lợi > nguy cơ lộ + lương tâm (người chính trực / người đủ ăn hầu như không trộm). Chủ ước khả năng khách trộm theo tính cách + độ túng (không xúc xắc).
- Giữ có lý do: `aMoi` 50 và `hMax` 30 trong `DEN.moi` (bộ lọc ứng viên cho hiệu năng — quét sổ bond), `pGap` (người nhà có gặp nhau không: lịch hẹn, kết quả thế giới), `HQ.can('trom')` (cổng cơ học).
- Số liệu 24 tháng làng 013 (cũ → mới): lượt ở nhờ 124 → 107, tháng-người 264 → 225, trộm nhà ~0 → 0 (cũ có 2 vụ bị bỏ).
- **Tối ưu lõi CN:** biên dịch hành động thành mảng phẳng (tra yếu tố một lần, tự biên dịch lại khi danh sách đổi), `ct` chi tiết chỉ tạo khi `ctx.ct`, bỏ sao chép `ctx`. Trước tối ưu 24 tháng làng này mất 18,1 s (cũ 10,9 s); sau 11,05 s, kết quả y hệt. `CN.giai(a, ids, ctx)` in giải thích. DOL 4 làng đạt, 16–18 s/làng.

### G.5 Nhóm 4 xong: `xa_hoi.js` gây chuyện qua CN (2026-12-19)
- **Phát hiện:** `hau_qua.js` (`HQ.can`) ĐÃ là cân nhắc hậu quả thật (lợi vs phản đòn / pháp luật / thù / tiếng) chạy SAU cổng chọn việc. Phần áp luật nằm ở TRƯỚC: ngưỡng thù cứng (h ≥ 25 / 36 / 40 / 68 / 20) + ngưỡng tag ≥ 0,45 + xúc xắc. Đã bỏ hai ngưỡng đầu; giữ `HQ.can` nguyên (sẽ gói vào CN sau, nhóm riêng).
- Mỗi việc thù địch (trộm, ám sát, thách đấu, hãm hại, chế giễu) = ứng viên của lần gặp; cơ học giữ (chỗ thù địch, cách nhau, đủ quen, phẩm trật, đích hợp lệ); `xs` còn lại là **dịp xảy ra** (nhịp thế giới, gộp kỳ) chứ không phải quyết định. `CN.xet` chấm từng ứng viên: lợi = hả giận (thù², hay ghét / ái kỷ khuếch đại) + lấy được (trộm) + thú vui theo tính cách (hiếu thắng thích đấu, khinh người thích chế giễu; chỉ có hứng khi có hiềm), hại = lương tâm (tà ác / âm hiểm… làm nhẹ đúng việc đó; chính trực nặng) / nguy cơ lộ / ngại thương; chọn điểm cao nhất, > 0 mới ra tay; rồi qua `HQ.can`.
- Yếu tố mới: `ha_gian`, `thu_gay`, `luong_tam_gay` (mức + `giamTag` theo việc), `ngai_danh`. Độ lớn ở `XH.CF.cn` (tạm): muu 170, thach 60 / 40, ham 45, che 38 / 40.
- Số liệu 24 tháng làng 013 (cũ → mới): trộm 462 → 356, hãm hại 999 → 1181, thách đấu 629 → 763, chế giễu 880 → 1241, mưu sát 35 → 51, người chết (vụ) 47 → 43, tỉ thí 203 → 209, bị bắt 171 → 180. Thời gian 18,8 → 11,7 s (bỏ `NKH.nhuCau` đắt). Lúc đầu chưa chỉnh: chế giễu 4384, thách đấu 1513 (người trung tính cũng chế giễu khi thù cao) → nâng lương tâm + thú vui tỉ lệ theo thù.
- Còn tạm: kích thước S tăng 267 → 314 KB (nhiều sự kiện chế giễu / hãm hại ghi sổ hơn) — theo dõi. Chưa đổi (theo thứ tự): việc thân thiện (hoà giải, giúp, kết nghĩa, tỉ thí, tranh chấp) còn ngưỡng cứng; `HQ.can`; tìm tới kẻ thù (`CF.tim`).

### G.6 Nhóm 5 xong: `truy_sat.js` chọn kiểu truy sát qua CN (2026-12-19)
- Bỏ chuỗi `if` theo tag ≥ 0,45 (tà ác → thích khách, tham → cướp, hiếu thắng → chặn đường, còn lại → vu oan) và các xúc xắc kiểu đợt đầu. Mỗi kiểu (`ts_sat_thu`, `ts_doc`, `ts_vu_oan`, `ts_cuop`, `ts_chan_duong`, `ts_do_xet`, `ts_bao_ke`, `ts_uy_hiep`) là một hành động nhu cầu `truy_sat` trong `cn_danh_muc.js`; kẻ đứng sau chọn kiểu điểm cao nhất, ≤ 0 thì không ra tay đợt này.
- Yếu tố: tái dùng `ha_gian`, `luong_tam_gay`, `thu_gay`, `ngai_danh`; thêm `ham_vat` (thèm của cải, theo `CY.cov`; tham / cơ hội tăng, chính trực / trọng nghĩa giảm) và `phi_thue`. Thù = −hảo cảm + 20 × số đợt đã bị né (bị chống lại càng tức). Ngại đối đầu theo sức mạnh (`CY.manh`).
- Cơ học giữ: đợt đầu mới có rò xét / bảo kê / uy hiếp (điều kiện sức mạnh, hết hạn, dịp `xs` của rò xét), đã bị né ≥ 2 đợt bạo lực thì bỏ cướp / chặn đường (leo thang), phải đủ bạc thuê, `TS.ngay` (nhịp, độ nóng, chọn kẻ đứng sau).
- Đo bằng `TS._ke` trên 300 NPC (người chơi giàu): đợt đầu không thù → rò xét 87, bảo kê 80, uy hiếp 26, chặn đường 13, 94 không làm gì; thù 45 → chặn đường 153, bảo kê 80, rò xét 39; chuỗi (đã bị né) + thù → chặn đường / cướp / vu oan; kẻ tham → cướp. Thích khách chỉ còn khi thù rất sâu hoặc tà ác (bản cũ: mọi tà ác đều thích khách) — số tạm, chỉnh sau (`TS.CF.cn`: cov 0,8, tuc 20, tam 100, vui 40, ngai 40).
- Chưa đo ván dài 24 tháng vì mô phỏng tháng không chạy `TS.ngay`; DOL 4 làng đạt. `DOL.do(i, thang, biểuThức)` mới trong `do_nhieu_lang.js` để đo số liệu một làng.

### G.7 Nhóm 6 xong: lời NPC tìm người chơi qua CN (2026-12-19)
- `TIM.trongSo` (tim_den.js) và `NTD.them` (nho_toi.js): mỗi loại lời (trò chuyện, biếu quà, nhờ vả, tỉ thí, rủ rượu, chỉ điểm, cảnh báo, giới thiệu thầy / bạn, nói xấu, đánh hộ, kiếm đồ, rủ săn) là một hành động `tf_*` nhu cầu `tim_nguoi_choi`. Điểm CN → trọng số `CN.w` cho hàng đợi như cũ (đường `HEN.loc` / `TIM.chon` không đổi). Bỏ ngưỡng hảo cảm `CF.aff.*` và ngưỡng tag ≥ `tagDu` / `sanTag`; giữ điều kiện cơ học (đủ bạc, có thứ để làm, quen, cách nhau, có người để nhắc / giới thiệu).
- Yếu tố mới: `men_nguoi` (quý mến × tính cách mở lòng, trừ ngại; `tin` = điều NPC đã nghe về người chơi, thay các `1 + bnc`), `can_nho`, `ngai_mo_loi` (hảo cảm thấp càng ngại, kẻ tham mặt dày), `muon_thu`, `tam_su`, `phi_qua`, `mat_long`; dùng lại `ha_gian`, `ngai_danh`, `phi_thue`.
- Tổng trọng số trên 400 NPC (cũ → mới, hảo cảm 35): trò chuyện 81 → 102, nhờ vả 140 → 99, giới thiệu bạn 58 → 47, giới thiệu thầy 39 → 31, nói xấu 23 → 13, rủ săn 47 → 61, chỉ điểm 94 → 157, rủ rượu 22 → 5 (hảo cảm 70: 76). Số tạm. Không đổi: `xin_hau` (NQ, đã CN), `hen` (hen_nc.js), `ngung_mo` (danh_vong.js) — còn viết riêng, rà ở nhóm sau.
- DOL 4 làng đạt 18 s/làng, không lỗi JS.

### G.8 Nhóm 7 xong: `cong_chan.js` lính gác nhận hối lộ qua CN + đo tốc độ (2026-12-19)
- Gác có nhận hối lộ hay không = hành động `nhan_hoi_lo` (nhu cầu `gac_cong`): lợi = bạc (người túng quý hơn), hại = lương tâm (chính trực nặng, tham nhẹ) + nguy bị phát hiện (yếu tố mới `nguy_hoi_lo`; bị truy nã nặng hơn). Bỏ công thức xác suất `p + tham − chính trực`. Người chơi không còn thấy `%` mà chỉ thấy gợi ý "gác có vẻ dễ nói chuyện / cứng". Kết quả bị phát hiện vẫn là xác suất thế giới như cũ. Phần còn lại của cổng (`lyDo`, truy nã, thu hận, `xsLan` luồn lách = kết quả) giữ.
- Tỉ lệ nhận trên toàn bộ NPC làm gác: thường 57% (cũ 65% ± tính cách), bị truy nã 45% (cũ 50%). `CF.hoiLo.nguy 0,2 / nguyTruy 0,5` (tạm). DOL 4 làng đạt, 17 s/làng.
- **Tốc độ:** 24 tháng làng 013, cùng máy: bản trước CN (3d5e3c6) 10,6 s lần đầu, 20,2 s lần sau trong tab nền; bản hiện tại (nhóm 1–7) 18,2 s lần đầu, 11,4 s lần hai. Chênh lệch giữa các lần chạy lớn hơn chênh giữa hai bản (nhiễu máy / tab nền / JIT nguội), nên chưa thấy chậm đo được ở cấp ván; chi phí mỗi lần chấm đo riêng ở G.4 (3,9 µs/lần chọn 3 phương án trước tối ưu).

### G.9 Đo dài hạn + rà `hen` / `ngung_mo` (2026-12-19)
- **Đo 36 tháng làng 013** (đếm mỗi 6 tháng): số người túng 3 → 4 → 3 → 5 → 8 → 2 (trên 561 người sống, không chết thêm), ở nhờ mới mỗi 6 tháng 24 → 22 → 26 → 31 → 33 → 40 (tăng chậm, không bùng nổ), chủ tử tế 164 → 212 → 203, đang nợ 0. Không có vòng phản hồi chạy mất; theo dõi tiếp khi tài nguyên khan hiếm hơn.
- `hen` (hen_nc.js) và `ngung_mo` (danh_vong.js) đã qua CN (`tf_hen`, `tf_ngung_mo`, yếu tố mới `ngung_mo`): bỏ ngưỡng hảo cảm 35 và ngưỡng tag 0,45; giữ điều kiện cơ học (không thương, chưa có hẹn, ≤ 3 hẹn chờ, đã biết danh ≥ 20, cấp bậc, điểm NPC). Trọng số `hen` theo hảo cảm: 20 → 314, 35 → 519, 70 → 636 (cũ 0 / 640 / 640 trên 400 NPC); `ngung_mo` nd 40 → ~88 (cũ ~56 vì cũ chỉ ~40% NPC đủ tag). DOL 4 làng đạt.

### G.10 Rà các file chưa rà (2026-12-19)
- **Giữ (kết quả thế giới / hiệu năng, không phải quyết định của bot):** `di_san.js` (đánh thắng / bị thương / chết, gặp quái: xác suất kết quả), `vuon.js` (đất xấu / tốt, sản lượng, mùa), `luong_thuc.js` (mùa vụ, trúng mùa), `che_tac.js`, `ky_nang.js`, `dan.js`, `sinh_hoat.js` (bản thân không có ngưỡng tag / xúc xắc quyết định).
- **`chi_huong.js`** (NPC chí hướng): đã là cơ chế điểm (`diem` + bốc theo điểm), không phải ngưỡng cứng; có thể đưa `diem` vào CN khi làm tiếp phần NPC chí hướng (the_gioi/138), chưa cần ngay. Còn một cổng `vao_the_luc` dùng ngưỡng nấc / tiếng + xúc xắc `vaoXs` (xem lại khi làm chí hướng).
- **Việc lớn còn lại thật sự: `CHON`** (`chon.js`: chọn hành động theo tag + áp lực tag `x_tag`, dùng chung NPC và mô phỏng; gọi từ `sinh_hoat`, `nhu_cau`, `yeu_doi`, `nha_h2`, `gd_xau`). Đây là bộ chọn hành động kiểu "tag × trọng số" — đúng loại mà nguyên tắc cân nhắc muốn thay; nên là bước riêng, bàn cơ chế trước (ảnh hưởng cả mô phỏng người chơi).
- **Trường phẩm đồ / dược liệu của NPC:** chưa có yêu cầu thật (chưa quy tắc nào cần), nên không thêm; thêm khi có quy tắc cần (ví dụ CN `quy` theo phẩm thuốc).

### G.11 Tối ưu CHON (không gộp với CN) — 2026-12-19
Người dùng chốt: CHON và CN là hai cơ chế riêng (CHON = sở thích theo tag + áp lực; CN = lợi − hại theo hoàn cảnh); chỉ tối ưu CHON.
- **Bị thương = tag, bỏ `boi`:** thêm `bi_thuong` âm vào công thức 11 việc (`lam_viec −`, `tu_luyen / hoc_vo / tuan_tra / di_lai / tham_hiem / tranh_doat / den_bi_canh −−`, `di_cho / giao_du / tham_ngo −`) trong `hanh_dong.json`; `CHON.boiNpc` bỏ bảng hệ số bị thương. Với trọng số tag 3, kết quả y hệt (300 NPC: khoẻ 8 việc phân bố không đổi, bị thương 100% nghỉ / chữa thương).
- **Áp lực tag theo thời gian & thời lượng việc:** `CHON.chon` nhận thêm `dt` (thời gian đã trôi từ lần chọn trước, tính theo khối chuẩn) — áp lực tăng `tang × dt`, và `khoi` (khối của từng việc) — áp lực của tag trong việc đó giảm theo `c × khối` (việc dài giảm nhiều, việc ngắn giảm ít). `nhu_cau.js` (đường tháng thật, NKH) truyền `dt = Δgiờ / khoiGio` và `khoi[a] = gio[a] / khoiGio` (`NKH.CF.khoiGio = 4`, tạm). Không thêm ngân sách mới: NKH vốn đã chọn tới hết 24 giờ, mỗi việc có `gio` — đúng ý "chọn khối theo tâm lực, tag giảm theo lượng đã tiêu" (the_gioi/91 §8 câu 7). Mặc định không truyền `dt` / `khoi` thì y như cũ (đường `npcNgay` cũ giữ nguyên).
- **12 tháng làng 013 (cũ → mới):** nấc TB 6,927 → 6,898; bạc trung vị 1440 → 1440; bạc TB 2077 → 2099; nội công TB 6791 → 6616 (−2,6%); giờ tu luyện + học võ 2308 → 2021 (−12%), nghỉ 1192 → 1408, giao du 977 → 1076, đi chợ 1307 → 1452. Tốc độ 5,29 s cả hai. Mô phỏng chạy đa dạng hơn một chút, tốc độ NPC tu gần như giữ; số tạm.
- DOL 4 làng đạt, 17 s/làng. Dựng thử "khối riêng mỗi việc trong `hanh_dong.json` + `npcNgay`" nhưng bỏ vì đường tháng thật (NKH) đã có `gio` mỗi việc; `npcNgay` chỉ còn nhánh ngày cũ.

### G.12 Rà toàn bộ hành động (2026-12-19, sau B1–B8) — hiện trạng và đề xuất chỉnh một thể

Cách rà: grep quyết định theo mẫu `rb/rr/rK/RNG.bam(...) <` (xúc xắc), `chonGd / GDX.chon / ch( / muon(` (CHON trọng số tay), `CN.xet/quyet` (cân nhắc), rồi đọc từng chỗ phân việc «quyết định của bot» với «kết quả thế giới».

**1. Đã qua CN (giữ, mẫu):** gây chuyện giữa NPC (`xa_hoi`), kiểu truy sát (`truy_sat`), lời NPC tìm người chơi (`tim_den`, `nho_toi`), gác nhận hối lộ (`cong_chan`), hẹn / ngưỡng mộ (`hen_nc`, `danh_vong`), ở nhờ / mời / xin (`nha_den`, `nguoi_quen`), tự làm hay nhờ ai (`NHO.dat`), **ra mặt bảo vệ** (`gd_xau`, B4a), **bỏ cuộc chí thiếu xa** (`chi_huong`, B3), **uống Tán Sát Đan** (`ta_dao`).
**2. CHON theo tag (giữ, hệ riêng, không gộp CN):** việc ngày / tháng (`nhu_cau` NKH), chí hướng là tag `ch_*` (B2), bị thương là tag.
**3. CHON với trọng số viết tay `gd_*` (nửa vời — nên đổi, nhóm lớn nhất):** `gd_xau` (ghen cãi / đánh / dứt tình / chấp nhận, làm lành, ép đặt, giới thiệu, đi tình, lên tiếng), `yeu_doi` (ở bên, tỏ tình, đáp nhận / từ, cùng luyện, giận hẹn, chia công), `chi_diem_npc`, `canh_tranh` (nói xấu / hãm hại), `gia_pha_keo` (phá nhà), `hen_nc`, `quyen_nha` (đồng ý / từ chối đề xuất), `nha_h2` (đề xuất). Mỗi chỗ có dạng `{ gd_binh_yen: 1.2, gd_x: 0.3 + 0.4·quý + … }` — tức một cân nhắc ngầm nhưng số rải rác, không dùng chung yếu tố, không theo tính cách một cách nhất quán, khó chỉnh.
**4. Luật cứng / xúc xắc là quyết định của bot (nên đổi):**
| Chỗ | Hiện là | Đề xuất |
|---|---|---|
| Hô hoán (`nho.js` `danhGia`), hộ vệ chặn (`bat_coc.js`), hộ thân (`hoThan` bảng hằng 0,7 / 0,2) | ngưỡng `hoThan ≥ 0,5`, so sức cứng | dùng chung hành động `bao_ve` (đã có ở `gd_xau`), thêm `ho_hoan` (lợi: quý nạn nhân, hiệp nghĩa; hại: sợ trả thù) |
| Thuê hộ vệ (`ho_ve.js`) | `tham ≥ x`, giàu, `rb < phan` | lợi: giảm nguy bị hại; hại: lương hộ vệ |
| Tranh chức (`tranh_chuc.js`: mua chuộc, dè dặt, `muon`) | ngưỡng + xúc xắc 0,5 | lợi: chức; hại: tiền, tiếng, thù (CN `nhu: 'tranh_chuc'`) |
| Mua bán / nâng nhà (`nha_h2.js` `xsBan`, `xsXay`) | điều kiện lợi nhuận + xúc xắc | bỏ xúc xắc, theo lợi nhuận kì vọng − giá |
| Khai báo quan (`nho.js` 0,5), tà tu săn / cướp (`ta_dao.js` `sanXs`, `cuopXs`), báo thù ra tay (`bao_thu.js` hận × tính cách) | công thức tay + xúc xắc | CN: lợi / hại cụ thể (như nhóm 4 xa_hoi) |
| Vào thế lực (`chi_huong.js` `vao`: nấc ≥ 2, tiếng < 30, `vaoXs`) | ngưỡng + xúc xắc | CN `vao_the_luc` |
| Thích khách tự ra tay NPC, săn việc khi thất nghiệp (`viec.js` `rb('manh') < 0,3`) | xúc xắc | CN hoặc giữ nếu chỉ là «dịp» |
**5. Giữ (kết quả thế giới / hiệu năng / cơ học):** thắng thua giao đấu, phát hiện / nghi, bị bắt, thương tích, tin sai lệch, lan tin gộp kỳ, sức chứa nhà, hạn nợ, `di_san` / `vuon` / `luong_thuc` / `che_tac` / `ky_nang` / `sinh_hoat`, `sinh_ke` (ăn uống, đói, thuế, phí tu luyện — luật đời sống), `tu_tim` (người chơi bấm), các nhánh `Math.random` dự phòng khi thiếu `rK`.

**Chỉnh một thể (đề xuất):**
- **Bước 1 — Bộ yếu tố chung theo chủ đề** trong `cn_danh_muc.js`: tình cảm (`quy_nguoi`, `nghia_vu`, `ghen`, `ban_tay` …), thù hận (`ha_gian`, `thu_gay`), nguy / giá (`ngai_danh`, `nguy_lo`, `luong_tam*`, `giu_tien`), nhà cửa (`loi_nha`, `phi_nha`). Chỉ thêm yếu tố khi thật sự mới (đa số đã có).
- **Bước 2 — Đổi nhóm 3 (`gd_*`)** theo cụm: (a) tình cảm `yeu_doi` + ghen / dứt tình / làm lành trong `gd_xau`; (b) giúp đỡ `chi_diem_npc`, `quyen_nha`, `nha_h2`; (c) gây hại `canh_tranh`, `gia_pha_keo`. Mỗi cụm: khai báo `H(...)` với `nhu` riêng, thay `chonGd` bằng `CN.quyet`, giữ nhật ký / hậu quả. Mất áp lực tag `gd_nen` (nhịp việc) → thay bằng khoảng cách tháng / giờ có sẵn.
- **Bước 3 — Đổi nhóm 4** theo thứ tự hiệu ứng: `bao_ve` + hô hoán + hộ vệ chặn → tranh chức → vào thế lực → thuê hộ vệ → mua bán nhà → tà tu / báo thù.
- **Bước 4 — Một lần đo cuối:** đếm tần suất từng hành động 36 tháng trước / sau (làng 013), DOL 4 làng, đo giây / làng; chỉnh hệ số một lượt.
- **Quy ước kèm theo:** mỗi bước giữ `?cnx=0`-kiểu công tắc không (đã không dùng); thay vào đó so bằng đo tần suất. Không đổi nhóm 5.

### G.13 Bước 2 xong: nhóm 3 (`gd_*`) qua CN — `demo/he/cn_gd.js` (2026-12-19)
- **Cách làm:** mọi chỗ gọi `chonGd` (gd_xau) / `ch` (yeu_doi) / `chon` (nha_h2) / `GDX.chon` (chi_diem_npc, quyen_nha, canh_tranh, gia_pha_keo) đi qua `CNG.chon(p, khoá, boi)`. Người gọi vẫn đưa ĐẠI LƯỢNG (quý, hợp, dịp, bất hoà…) như trước; CN tính mỗi hành động = lợi (yếu tố mang tính cách: `gan_bo`, `hung_luyen`, `bat_hoa`, `hoa_khi`, `chan_nan`, `moi_la`, `tinh_ngo`, `gop_quy`, `che_y`, … 35 yếu tố) − hại chung `yen_on` (quý yên ổn đang có, đạo lữ / hoà khí / nghĩa nhà tiếc hơn, người nóng nảy ít tiếc); chọn điểm cao nhất, > 0 mới làm. Hành động chưa khai báo thì rơi về CHON cũ (an toàn). Công tắc A/B: `CF_GD = { cu: 1 }` dùng đường cũ. Nhiễu tất định theo (hành động, người, tháng).
- **Mất:** áp lực `gd_nen` (nhịp lặp theo tag) của nhóm này — thay bằng hạn mức tháng / giờ có sẵn (`henMax`, `gioMax`); không thấy lệch lớn.
- **Đo 36 tháng làng 013 (cũ → mới):** hẹn rủ 1557 → 1526; nhận 366 → 447; từ chối 1191 → 1079; cùng luyện 108 → 188 (×1,7); song tu 45 → 102 (×2,3); chia công 113 → 151; ở bên 72 → 85; tỏ tình 19 → 23, thành đôi 10 → 12; cãi 11 → 15; làm lành 8 → 6; ly 2 → 2; giới thiệu 8 → 8; lên tiếng 354 → 391; chỉ điểm bạn 201 → 124, thầy 50 → 87; góp quỹ 395k → 362k; đề xuất nhà được 134 / bị từ 68 → 147 / 66; phá nhà 7 → 15; cho đồ 16 → 15; hãm 1915 → 1859; chế 1956 → 1884. Đạo lữ 72 → 72, vợ chồng 60 → 60, nấc TB 6,96 → 6,85, bạc TB 2696 → 2540. Thời gian 18,9 → 19,2 s (+1,5 %), 0 lỗi, DOL 4 làng đạt.
- **Nhận xét:** cùng bậc với bản cũ ở hầu hết hành động; các chỗ lệch rõ: song tu + cùng luyện nhiều hơn (cặp yêu / vợ chồng tự rủ nhau luyện đều hơn), rủ đi cơ duyên ít hơn (96 → 46), chỉ điểm bạn ít hơn. Chưa chỉnh số (chờ lúc cân bằng). Lần đầu viết để tính cách tác động rộng (KT 1,5 / KG 0,9, hệ số 0,1–4) vì bản hẹp (±0,8) làm hẹn sụp (ngộ 25 → 1, làm lành 8 → 0).

### G.14 Bước 3 xong: nhóm 4 qua CN (2026-12-19)
- **Đã chuyển (`cn_gd.js` + sửa tại chỗ):** (1) **hộ thân khi thấy án mạng / bắt cóc** (`nho.js` `hoThan`, dùng cho hô hoán + hộ vệ chặn ở `bat_coc.js`): hộ vệ thuê + quan phủ vẫn là chức trách (luật); người khác cân nhắc qua `bao_ve` (quý nạn nhân, nghĩa vụ người nhà, ngại sức kẻ gây án; thêm yếu tố `chinh_nghia` cho người chính trực / hào hiệp / dũng cảm — thay luật «tag ≥ 0,55 thì 0,7»), ghi nhớ trong tháng; (2) **thủ đoạn tranh chức** (`tranh_chuc.js` `thuDoan`: cầu xin / mua chuộc / đe doạ / hãm hại) — chọn theo lợi (khả năng thành × ghế) − hại (hạ mình, tốn bạc, lương tâm), thất bại thì thử thủ đoạn kế; (3) **NPC thuê hộ vệ** (`ho_ve.js`); (4) **bán nhà bỏ không / nâng nhà** (`nha_h2.js`); (5) **tà tu săn người / cướp** (`ta_dao.js`).
- **Quy ước «dịp × cân nhắc»:** chỗ cũ có xúc xắc nhưng bản chất là dịp xảy ra (có con mồi vừa tầm, gặp hộ vệ vừa ý, có người mua nhà, cơ hội ra tay) thì GIỮ xúc xắc dịp, chỉ thay việc «muốn làm không» bằng CN. Lần đầu bỏ cả xúc xắc dịp: cướp 19 → 173 (kéo theo tha / sống sót tăng gấp 3–5 lần), hãm hại ghế 1 → 10, thuê hộ vệ +67 %, bán nhà ×2 → quay lại như trên.
- **Không đổi (lý do):** vào thế lực (`chi_huong.js`: nấc ≥ 2, tiếng < 30 là cơ học; xúc xắc là thế lực có tuyển hay không, còn «muốn vào» đã là chí hướng); báo thù (`bao_thu.js`: đã là cân điểm có nhiễu 0,08, chưa phải luật — chuyển CN khi làm báo thù ở bước sau); khai báo quan, khách thò tay (đã qua CN nhóm trước).
- **Đo 36 tháng làng 013 (trước → sau bước 3):** giết 39 → 36; tha 31 → 38; bắt cóc 32 → 34; hộ hoán trộm 113 → 114; chết 99 → 81; cướp (mưu hại người chơi / nhà) 22 → 9; thuê hộ vệ 66 → 44; tà tu săn 17 → 11, cướp 19 → 17; bán nhà 38 → 41; nâng nhà 17 → 4; tranh chức lên chức 135 → 133, cầu xin 0 → 2, hãm hại 1 → 2. Nấc TB 6,85 → 6,94; bạc TB 2540 → 2626; thời gian 19,7 → 18,3 s; 0 lỗi; DOL 4 làng đạt.
- **Nhận xét:** hộ thân đi đúng hướng (án mạng / bắt cóc ngang bản cũ). Hai chỗ đổi lớn: nâng nhà thưa hơn (người ít hư vinh, tham thì tiếc) và thuê hộ vệ ít hơn 1/3 (chỉ kẻ sợ chết / giữ của mới thuê). Chưa chỉnh số.

### G.15 Đo cuối rà hành động (2026-12-19) — trước rà (`3497cff`) so với sau bước 3
Cùng 3 làng (12, 31, 40) × 60 tháng, tất định; «trước» = checkout tạm `demo/` ở `3497cff`, «sau» = hiện tại (`phi_nang` 0,3, `nha_tot` 0,85). Tổng 3 làng:
| | Trước | Sau |
|---|---|---|
| Chết (cộng dồn) | 555 | 555 |
| Nấc TB (3 làng) | 6,85 / 6,93 / 6,70 | 6,74 / 6,83 / 6,80 |
| Bạc TB | 2931 / 2738 / 2855 | 2808 / 3003 / 2804 |
| Đạo lữ | 72 / 74 / 78 | 92 / 92 / 78 |
| Vợ chồng | 62 / 66 / 56 | 72 / 78 / 76 |
| Có hộ vệ thuê | 57 / 51 / 52 | 28 / 29 / 24 |
| Song tu (cộng dồn) | 329 | 618 |
| Rủ đi cơ duyên | 349 | 203 |
| Nâng nhà | 69 | 44 |
| Mời chợ / vườn bán / thuê kinh doanh | 828 / 970 / 7722 | 457 / 694 / 5412 |
| Thời gian một làng 60 tháng | 33–36 s | 33–35 s |
0 lỗi, tất định, nạp lưu đạt (DOL 4 làng).
**Nhận xét:** tổng thể không đổi hướng (dân số, nấc, bạc, số chết ngang nhau; tốc độ không tăng). Bốn lệch cần ghi nhớ khi cân bằng: (1) đạo lữ / vợ chồng nhiều hơn 15–25 % và song tu gần gấp đôi (cặp tự rủ nhau đều hơn); (2) rủ đi cơ duyên giảm ~40 %; (3) thuê hộ vệ giảm gần một nửa (chỉ kẻ sợ chết / giữ của thuê); (4) nâng nhà giảm ~36 % kéo theo kinh doanh nhà (mời chợ, bán vườn, thuê) giảm 30–45 % — vì xây xưởng / vườn đòi nhà nâng cấp trước. Chưa chỉnh thêm; nếu muốn kinh tế nhà về như cũ, hạ `phi_nang` hoặc bỏ điều kiện «đã nâng nhà» của xây xưởng. Vào thế lực và báo thù chưa qua CN (lý do ở G.14).

### G.16 Phần tương tác NPC còn thiếu (2026-12-20)
- **Báo thù qua CN** (`bao_thu.js`): công khai / ám sát / chờ = `bt_cong` / `bt_ams` / `bt_cho` (yếu tố `rua_han`, `khi_phach`, `phep_nuoc`, `nhan_cho`), giữ tỉ lệ công thức cũ, thêm tính cách vào nỗi sợ phép nước.
- **Ra mắt người yêu chưa cưới** (`quan_he_nha.js` `xetRaMat`): yêu ≥ 2 tháng, cùng nơi với người nhà, tự cân nhắc (`gd_ra_mat`); người nhà quý thêm bằng nửa lễ cưới; mỗi đôi một lần. Hiếm: 1–2 đôi / làng / 36 tháng (ít người có hộ từ đầu).
- **Lỗi `ghiTin 'ten'`** (`demo.js`): nút trống / `__chet__` thì bỏ qua.
- **Vào thế lực:** giữ nguyên (chí hướng đã là «muốn», xúc xắc là dịp được nhận).
- **Kiểm:** DOL 4 làng đạt (0 lỗi, tất định, lưu / nạp).
- **Còn lại, cần bàn trước khi làm:** gia tộc (nhiều nhà cùng họ, trưởng tộc); NPC bị chặn ở cổng vào / ra (the_gioi/94 §10); chat riêng đạo lữ (người chơi); «giảm cooldown tu luyện» của đạo lữ (chưa có cooldown nào); số tạm cân đợt cuối.
