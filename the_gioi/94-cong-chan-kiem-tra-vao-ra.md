# Cổng chặn (chốt kiểm tra) khi vào / ra nút, địa điểm, thế lực — 2026-12-02

> **[ĐÃ LÀM trong demo 2026-12-03, số tạm]** Chốt và phần đã làm ở §10. Ý gốc (§1–§9) ghi 2026-12-02.

## 1. Ý người dùng
1. **Vào**: bị **chặn ở cổng** khi (a) **lần đầu** vào, (b) đang **ẩn thân**, (c) **không đủ điều kiện** vào địa điểm. Áp dụng cho nút, địa điểm, và **thế lực** (ngoài nút lẫn trong nút).
2. **Ra**: cũng bị **giữ ngoài cổng** khi (a) **mặc đồ ẩn thân**, (b) **không đủ điều kiện ra** — thường là **đang bị ai đó đuổi**, hoặc **cầm thứ quan trọng và bị phát hiện**.
3. **Mỗi loại cổng có tuỳ chọn riêng** để qua: **hối lộ, tấn công, lẻn,…**

## 2. Ba tầng cổng
| Tầng | Cổng là gì (loại địa điểm sẵn có) | Ví dụ |
|---|---|---|
| Nút | `cong` (63 khu), trạm gác, hải quan bến (`ben_tau`), biên giới | cổng thành, cổng trấn, trạm biên giới |
| Địa điểm | `son_mon`, `cong_gia_toc`, `cua_vao_an`, cổng nha môn / phủ | sơn môn tông môn, cổng gia tộc, cửa hắc thị / căn cứ ngầm |
| Thế lực | `van_phong_the_luc` (`vp:`) trong nút và trụ sở ngoài nút | văn phòng tiêu cục, chi nhánh thương hội, văn phòng Triều Đình |
Hiện 63 `cong` + 12 `son_mon` + cổng gia tộc + cửa vào ẩn đều **chưa có hành động nào** (the_gioi/92) → đây là chỗ đặt các tuỳ chọn của cổng.

## 3. Khi nào bị chặn
| Hướng | Lý do | Ghi nhớ |
|---|---|---|
| Vào | **V1 lần đầu** (chưa từng vào nút / địa điểm / thế lực đó; thành viên và người quen có thể miễn) | `S.da_qua[nút|địa điểm|thế lực]` |
| Vào | **V2 ẩn thân / cải trang** (mặc đồ ẩn thân, `S.tag` "an_than"): chặn mặc định; **lẻn** là tuỳ chọn riêng | `S.tag`, `S.the_hien` |
| Vào | **V3 thiếu điều kiện vào** (`quyen_vao`: thành viên, chức vụ, cảnh giới, thù hận, quen biết, trả phí; đang bị truy nã; giới nghiêm) | `ddQuyen(d).lyDo` |
| Ra | **R1 mặc đồ ẩn thân** | |
| Ra | **R2 bị đuổi**: đang bị truy sát / truy nã / thù hận cao với thế lực chủ cổng; nợ phí / thuế | `truy_sat.js`, `nhiem_vu.js` |
| Ra | **R3 mang vật quan trọng bị phát hiện**: tang vật, vật cấm, công pháp / bí kíp của thế lực, tù nhân / người bị bắt | `S.tui`, treo thưởng |
Đang bị chặn = trạng thái `S.cong = { loai, nut, dd, huong: 'vao'|'ra', ly_do: [..], nguoi_gac }`: chưa vào / chưa ra cho tới khi xử lý (qua, bị đuổi, bị bắt, đánh nhau).

## 4. Người gác và kiểm tra (đề xuất cơ chế, chưa số)
- **Người gác** là NPC thật của cổng (lính gác, đệ tử gác sơn môn, gia đinh, đầu mối hắc thị, nhân viên văn phòng): có cảnh giới, tinh mắt, thế lực chủ, tính cách.
- **Nhìn thấu**: dùng luật "người nhìn thấu" của `chu_y.js` (tinh mắt / âm hiểm cảnh giới gần bạn, hoặc cao hơn một đại cảnh giới) cho ẩn thân và thu liễm; có thể bị nhìn thấu cả khi lẻn.
- **Mức cảnh giác** của cổng theo trạng thái nút (giới nghiêm, chiến tranh, truy nã đang treo — nối bước 5 / 8 luồng mới).
- **Kết quả**: cho qua · giữ lại (thương lượng tiếp) · đuổi · bắt giam · đánh nhau. **Hậu quả**: thù hận thế lực, hảo cảm người gác, truy nã, danh vọng / uy tín, tin lan (tin_lan.js) khi bị phát hiện.
- **Tâm lực / thời gian**: mỗi tuỳ chọn tốn tâm lực và / hoặc bạc / vật; "chờ" = sang tháng (giới nghiêm hết, người gác đổi ca).

## 5. Tuỳ chọn theo loại cổng
Tuỳ chọn chung: **hối lộ** (bạc / vật), **thuyết phục / trình giấy** (thư giới thiệu, thông hành, người quen bảo lãnh, danh vọng), **tấn công** (đánh người gác), **lẻn** (ẩn thân, trèo tường, đường tắt, cống, ban đêm), **nộp phí / thuế**, **khai báo** (lần đầu), **cải trang**, **bỏ / giấu vật nguy hiểm** (khi ra), **chờ / quay lại**.
| Loại cổng | Vào bị chặn khi | Ra bị chặn khi | Tuỳ chọn riêng nên có |
|---|---|---|---|
| **Cổng thành / trấn** (quan phủ) | lần đầu (khai báo, nộp thuế), ẩn thân, đang bị truy nã, giới nghiêm | bị truy nã, mang tang vật / hàng cấm, nợ thuế | hối lộ lính (giá tăng nếu bị truy nã) · trình thông hành / thư giới thiệu · nhờ người quen bảo lãnh · lẻn (trèo tường / cống / đường tắt, đêm) · tấn công (hậu quả nặng, truy nã) · chờ hết giới nghiêm |
| **Sơn môn** (tông môn, khu kín) | người ngoài lần đầu, ẩn thân, thù hận cao | mang vật của môn phái (công pháp, bí kíp), phản đồ bị đuổi | thành viên dẫn vào / thư giới thiệu · thách đấu giữ cổng (nghi thức) · hối lộ đệ tử gác (rủi ro kỉ luật) · lẻn qua núi (khinh công) · tấn công (tuyên chiến) · xin gia nhập |
| **Cổng gia tộc** (thế gia) | không thiếp mời / không người quen, ẩn thân | mang tài sản / bí mật gia tộc | thiếp mời · người quen bảo lãnh · hối lộ gia đinh · trèo tường · tấn công |
| **Cửa vào ẩn** (hắc thị, căn cứ ngầm) | không mật hiệu / người giới thiệu | bị nghi là mật thám, mang hàng cấm ra | mật hiệu · người giới thiệu · trả phí vào · đường thoát bí mật · tấn công chốt |
| **Văn phòng thế lực** (ngoài / trong nút) | không phải thành viên (nếu cần), thù hận, ẩn thân | mang vật của thế lực, bị thế lực truy | hối lộ nhân viên · thư giới thiệu · đột nhập (ẩn thân + cơ hội) · tấn công (bị truy nã) |
| **Bến / hải quan / biên giới** | không thông hành, hàng cấm | hàng lậu, truy nã | hối lộ · thông hành · thuyền lậu (lẻn) · tấn công |
Mỗi tuỳ chọn cần: **chi phí** (bạc / vật / tâm lực), **điều kiện** (kĩ năng, vật, quen, danh vọng), **tỉ lệ** (chênh cảnh giới, tinh mắt người gác, trạng thái nút), **thành công** (qua), **thất bại** (bị giữ / đuổi / bắt / thù hận), **hậu quả** (truy nã, tin lan, hảo cảm).

## 6. Đã ghi sẵn trong dữ liệu (chưa nối)
`hanh_dong_dia_diem.json`: 5 hành động `tt = de_sau` tại cổng — `hoi_lo_cong` (Hối lộ người gác), `thuyet_phuc_cong` (Trình giấy / thuyết phục), `tan_cong_cong` (Tấn công cổng), `lan_qua_cong` (Lẻn qua cổng), `nop_phi_thong_hanh` (Nộp phí / trình thông hành). Điều kiện hiện: `bi_chan_o_cong`.

## 7. Dữ liệu đề xuất (khi làm)
`the_gioi/du_lieu/cong_chan.json`: `loai_cong` (id, áp dụng cho loại địa điểm, `vao[]` / `ra[]` lý do bị chặn, người gác mẫu) + `tuy_chon` (id, tên, `mo`, `lam`, `chi`, `thanh_cong`, `that_bai`, `hau_qua`). Runtime: `S.cong`, `S.da_qua`.

## 8. Cần chốt khi bắt đầu làm
1. "Lần đầu" tính theo **nút**, theo **từng địa điểm / thế lực**, hay cả hai?
2. Ẩn thân: chặn **luôn** (rồi lẻn mới qua) hay chỉ chặn khi bị **nhìn thấu**? (đang ghi: chặn luôn theo ý người dùng).
3. **Tấn công cổng**: mở trận thật hay tính nhanh? Hậu quả với nút (truy nã toàn nút?).
4. NPC có bị chặn cùng luật (mô phỏng NPC đi qua cổng)? Cân hiệu năng (the_gioi/91 §8 câu 7).
5. Chi phí tâm lực / bạc từng tuỳ chọn (số tạm).
6. Thành viên, người quen, người mang thư giới thiệu được miễn tới đâu.

## 9. Kế hoạch gợi ý
Sau luồng tháng (bước 0) hoặc cùng bước 8 (Event System): **G1** dữ liệu `cong_chan.json` + người gác; **G2** chặn vào (nút / địa điểm / thế lực); **G3** chặn ra (ẩn thân, bị đuổi, mang vật); **G4** tuỳ chọn (hối lộ, thuyết phục, lẻn, tấn công) + hậu quả; **G5** NPC và tin lan.

## 10. Chốt và đã làm trong demo (2026-12-03)
**Người dùng chốt:** (1) "lần đầu" tính **mỗi cổng riêng**; (2) tấn công = **trận thật, thế lực chủ cổng truy**; (3) **thành viên qua thẳng**, người quen / giới thiệu chỉ giải lần đầu và điều kiện quen biết; (4) **chỉ người chơi** bị chặn, NPC để sau.

**Code:** `demo/he/cong_chan.js` (số ở `CC.CF`, tạm) · dữ liệu `du_lieu/cong_chan.json` · móc ở `demo.js` (`di`, `ddDi`, `ddQuyen`), `he/nhiem_vu.js` (treo thưởng cả thế lực không phải quan phủ nếu đã đánh cổng họ).

- **Cổng nút** (103 nút): địa điểm `cong` / `son_mon` / `cong_gia_toc` / `cua_vao_an` / `ben_tau`. Bị chặn khi tới = đứng ngoài cổng: không làm việc trong khu, vẫn đi tiếp đường được; sự kiện `vao_khu` đợi tới khi qua.
- **Cổng địa điểm** (531 nơi): văn phòng thế lực `vp:*` và nha môn.
- **Chủ cổng:** cổng thành / bến = quan phủ của nút (không ghi thì triều đình nước đó); sơn môn, gia tộc, cửa ẩn = thế lực trùng tên nút hoặc thế lực không phải quan phủ.
- **Người gác:** NPC thật đứng ở cổng hoặc người của chủ cổng trong nút (không quá nấc mẫu + 4), đổi theo tháng; không có thì người gác mẫu.
- **Chặn vào:** lần đầu · ẩn thân · truy nã (thù ≥ 40) · thù hận (≥ 30) · không đủ `quyen_vao`. **Chặn ra:** ẩn thân · truy nã / thù hận · đang áp giải người của chủ cổng.
- **Cách qua:** khai báo / nộp phí · nhờ người quen hoặc danh vọng ≥ 20 · thách đấu giữ cổng (sơn môn) · hối lộ · lẻn (khi cải trang) · tấn công · bỏ lớp che mặt · chờ sang tháng · quay lại. Hối lộ, lẻn, đánh: mỗi cổng một lần mỗi tháng.
- Qua bằng hối lộ / lẻn / đánh không ghi "đã qua". Thua trận với lính quan phủ = bị bắt giam.
- Mô phỏng (bản sao): tự khai báo / thuyết phục / hối lộ / lẻn.

**Chưa làm (chưa có cơ chế nền):** tang vật / hàng cấm / bí kíp lấy trộm (R3 mới có áp giải người) · thư giới thiệu dạng vật phẩm · giới nghiêm / chiến tranh · ban đêm · công pháp ẩn thân / thân pháp · thuyền lậu, đường thoát bí mật, mật hiệu · xin gia nhập tại cổng · phản đồ · NPC bị chặn cùng luật (G5).

## 11. NPC bị chặn cùng luật (người dùng 2026-12-20)
- **Code:** `demo/he/cong_chan.js` `CC.npcDi(p, to)`, gọi từ `nhu_cau.js` khi NPC đổi nút (kiểm cổng ra của nút đang đứng rồi cổng vào của nút đến). Tắt: `?ccn=0`. Đếm ở `S.ccn`.
- **Lý do chặn NPC:** truy nã / bị treo thưởng (cổng quan phủ) · thế lực mình thù nặng với chủ cổng (quan hệ ≤ −2) · lần đầu (khai báo; cổng có phí thì nộp vào quỹ nút; thành viên qua thẳng, mỗi cổng nhớ một lần). Ẩn thân, áp giải, quyền vào khu trong chưa áp cho NPC.
- **Bị chặn / không đủ phí:** tự cân nhắc qua CN (`cg_hoi_lo` / `cg_lan`, điểm ≤ 0 thì quay lại); hối lộ do người gác quyết (`nhan_hoi_lo`), lẻn theo xác suất nấc; truy nã mà hỏng thì có thể bị bắt. NPC không đánh cổng.
- **Đo 36 tháng làng 012:** khai báo 570, nộp phí 944; bị chặn vì thù 528, truy nã 140, thiếu phí 13; lẻn được 236 / hụt 164, hối lộ được 78 / hụt 119, quay lại 84, bị bắt 15. 0 lỗi, DOL 4 làng đạt, ~17 s/làng (như trước).
- **Vá đường đi thẳng (cùng ngày):** mọi đường đổi nút của NPC đều hỏi cổng: đoàn đi bí cảnh (`CC.npcDiDoan`, cả đoàn cùng qua hoặc cùng ở lại), tranh đoạt, việc đổi nơi ở, được thuê / xin ở nhờ. Đoàn hay người có hộ vệ: lẻn theo người mạnh nhất, có thành viên thế lực chủ cổng hộ tống thì cả đoàn qua thẳng, truy nã / thù xét theo người đứng tên (chủ, không có thì người mạnh nhất). Người đi theo chủ đã qua cổng thì đi theo luôn. Sự kiện đặc biệt được bỏ qua cổng: bàn ở phần thế giới.
- **Bắt cóc:** kẻ đang giữ con tin bị chặn ở cổng của thế lực con tin, cả vào lẫn ra (`k.giuCT`). NPC chưa có cơ chế áp giải (chỉ nhiệm vụ của người chơi).
- **Quyền vào nơi bên trong (`quyen_vao`):** `CC.npcVao` lọc chỗ đứng của NPC (`nen.js` `npcLoc`): thành viên, chức vụ (tạm: nửa trên bậc chức), cảnh giới nấc ≥ 5, thù hận. Người làm việc tại chính nơi đó thì luôn được. Ẩn thân: chỉ người chơi.
- **Đo lại 36 tháng làng 012:** thù 697, truy nã 255, lẻn 306 / hụt 249, hối lộ 121 / hụt 179, quay lại 109, bị bắt 22; 4 / 438 người đứng nơi trái quyền (làm việc tại đó). DOL 4 làng đạt, 17–20 s/làng.
- **Gia phả (chốt cùng ngày):** chỉ một gia phả, không làm nhiều nhà cùng họ; người ra ở riêng vẫn trong gia phả (gia phả theo liên kết cha mẹ / anh em / đạo lữ trên từng người, không theo nhà — đã đúng sẵn).
