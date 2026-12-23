# 156 — Thế lực: nếp, mục tiêu dài hạn, quan hệ truyền đời, người đứng đầu (đặc tả, 2026-12-21)

> **Trạng thái: ĐÃ DUYỆT 2026-12-21** (người làm game: «Theo bạn, làm tiếp»: cả 5 câu §8 lấy theo đề xuất, ghi ở `CAN-DUYET-LAI.md`); **F1 đã code 2026-12-23** (`tools/he/x30_nep_the_luc.js`, bảng `187`); **F2 đã code 2026-12-23** (`tl_quyet.js`, `so_tl.js`); **F4 đã code 2026-12-23** (`nguoi_dau.js`); **F3 đã code 2026-12-23** (`so_tay.js`; sự kiện thủ lĩnh mới để sau); F5 chưa. Bước 3 của thứ tự `153` §2. Viết trên Claude Duet (không chạy game); mọi số **tạm**. Câu cần chốt ở §8, mỗi câu có lựa chọn đề xuất.
> **Cập nhật 2026-12-21 (lần 2), theo câu hỏi của người dùng:** thu phạm vi về **Đại Dực trước** (§1.1); thêm §3.7 phụ thuộc, §3.8 đấu nội bộ, §3.9 đấu môn phái, §3.10 tông môn chiến, §3.11 bảng «mỗi việc nằm ở đâu»; sửa câu 3, thêm câu 4–5 ở §8.
> Nguồn: `the_gioi/du_lieu/the_luc.json` (99 thế lực gốc: tầng, nước, lĩnh vực, quân số, thủ lĩnh, nút nhà, cha, phe), `ho_so_the_luc.json` (phân đà theo nơi), `quan_he.json` (ma trận quốc gia, luật mặc định, ngoại lệ đã chốt), `chinh_ta_the_luc.json` (`119`, đã duyệt), `17a` phe đại kiếp, `151` (25 lĩnh vực, 8 khuôn), `146` §5.1, L9, L15; code `tl_quyet.js` (W2, `TLQY.thuLinh`), `the_luc_qh.js` (`TLQ`), `tranh_chuc.js`.

## 1. Đích

Mỗi thế lực **muốn một điều gì đó lâu dài** và có **nếp** riêng, nên trong cùng một hoàn cảnh hai thế lực làm khác nhau, và việc chúng làm cộng lại thành chuyện (`154`). Mục tiêu đọc từ tài nguyên (`155`): thế lực tranh điểm vì cần món của dải mình.

### 1.1 Phạm vi: Đại Dực trước
Người dùng đang làm Đại Dực, các nước khác cố ý để mỏng. Nên:
- **Đại Dực (25 thế lực gốc + thế lực nhỏ của Đại Dực):** làm đủ: nếp, mục tiêu, quan hệ truyền đời, phụ thuộc, người đứng đầu, thưởng đấu.
- **Sáu nước còn lại:** chỉ nếp + mục tiêu sinh bằng luật (rẻ, để thế lực ở đó vẫn cân nhắc khác nhau), chạy bằng số (L15). Không sinh người, không viết tay, cho tới khi làm tới nước đó.
- Đếm lại từ code tạo NPC (`demo.js`, `so_npc` × `the_luc` mỗi nút): 56 thế lực gốc không NPC có tên, trong đó **40 ở sáu nước kia** và **16 ở Đại Dực**. Đúng như bạn đoán, phần lớn là do các nước kia đang để mỏng; nhưng 16 thế lực Đại Dực cũng trống, gồm **C2-02 Hạo Nhạc Kiếm Phái**, 11 thế lực C3 (Huyết Đao Môn, Long Môn Tiêu Cục, Nam Viên Thiền Tự, Thanh Long Trại…) và 4 thế lực C4.

## 2. Hiện trạng

| Phần | Đang có | Vấn đề |
|---|---|---|
| Số thế lực | 99 gốc + 139 nhỏ địa phương (sổ rút gọn) | |
| Hồ sơ | tầng, nước, lĩnh vực, quân số, thủ lĩnh (tên + nấc), nút nhà, cha (phân đà), phe đại kiếp, chính tà (đã duyệt), phân đà theo nơi | Không có mục tiêu, không có nếp |
| Cân nhắc (W2) | Mỗi 3 tháng qua `CN`, theo **4 tình trạng** (thiếu, bất ổn, bị doạ, cơ hội) và tính cách của **thủ lĩnh**; thế lực không có NPC lấy 2 tag ngẫu nhiên theo hạt (`TLQY.thuLinh`) | Chỉ phản ứng tình hình ngắn hạn; tính cách đổi hẳn khi đổi thủ lĩnh |
| Quan hệ | `TLQ`: điểm gốc (ma trận 7 nước, luật mặc định, ngoại lệ đã chốt) + lệch động (việc NPC hai bên làm với nhau, hai người đứng đầu, tranh tài nguyên), hồi về 0 | Thiếu kình địch / đồng minh **truyền đời** giữa thế lực cụ thể (mới có cấp nước) |
| Người | 748 NPC có tên, 561 thuộc thế lực; **56/99 thế lực gốc không có NPC có tên** (L15: chạy bằng số + hồ sơ thủ lĩnh tối giản) | Thế lực «không người» không có ai để người chơi gặp, không có ai đi dự sự kiện |

## 3. Thiết kế

### 3.1 Nếp thế lực
Mỗi thế lực có **nếp**: 2–3 tag tính cách cố định (cùng bộ tag của `CN`), suy từ lĩnh vực, chính tà, phe, rồi sửa tay chỗ cần. Ví dụ: Phật môn `nhan_tu`, `nhan_nai`; ma giáo `tan_bao`, `tham`; tiêu cục `trong_nghia`; thương hội `tham`, `nhat_gan`. Khi thế lực cân nhắc, tính cách dùng = **trộn nếp và thủ lĩnh** (§8 câu 1). Đổi thủ lĩnh đổi một phần cách làm, không đổi hết.

### 3.2 Mục tiêu dài hạn
- Mỗi thế lực gốc có **1 mục tiêu chính và 1 phụ**, thế lực nhỏ có 1. Danh mục (tạm, 10 loại):

| Mục tiêu | Thường gặp ở | Đo tiến độ bằng |
|---|---|---|
| Giữ đạo thống | tông môn, phật / đạo môn | đoàn kết, số đệ tử, công pháp giữ được |
| Mở rộng địa bàn | băng phái, thổ phỉ, man tộc | số nút chi phối |
| Độc chiếm tài nguyên dải *d* | xưởng, hào tộc khai mỏ, ngự thú | số điểm của dải đó đang giữ (`155`) |
| Làm giàu | thương hội, tiền trang, tiêu cục | ngân khố so với chi |
| Báo thù thế lực *X* | thế lực có ngoại lệ thù trong `quan_he.json` | *X* suy yếu / mất nút |
| Đứng đầu võ lâm | C1–C2 kiếm phái, tông môn | danh hiệu đại hội (`154` E2) |
| Bảo hộ dân | quan phủ, phật môn, chính phái | an ninh, dân các nút mình |
| Lật đổ / thay chủ | ma giáo, phản tặc | chi phối ở nút của bên bị nhắm |
| Truyền đạo | phật / đạo môn, giáo phái | số nút có cơ sở |
| Chuẩn bị đại kiếp | theo phe `17a`, chỉ chế độ cốt truyện | kho, nhân lực, đồng minh |

- **Nối `CN`:** mục tiêu thành một **yếu tố lợi** cho các hành động W2 đang có (giành điểm, mở cơ sở, tuyển, phát vật…) theo mức hành động đó đẩy mục tiêu lên. Không thêm cổng cứng.
- **Đổi mục tiêu:** khi đạt, khi thất bại kéo dài, khi thủ lĩnh mới lên (một sự kiện của `154`). Tin về mục tiêu lan theo L9: người ngoài chỉ **đoán**, có thể sai.

### 3.3 Quan hệ truyền đời
Thêm vào điểm gốc của `TLQ` các cặp **kình địch / đồng minh / nợ cũ** giữa thế lực cụ thể, lấy từ: ngoại lệ đã có trong `quan_he.json`, ghi chú trong `the_luc.json`, chuỗi viết tay `46`–`53`, quan hệ cha / phân đà; luật thêm: cùng lĩnh vực cùng vùng thì cạnh tranh, chính với tà thì xấu. Mỗi cặp có lý do một dòng để người chơi đọc được khi đã biết. Lệch động và hồi về 0 giữ nguyên.

### 3.4 Người đứng đầu cho thế lực «không người»
Đại Dực: 16 thế lực, xem §8 câu 3. Sáu nước kia: 40 thế lực, giữ chạy bằng số tới khi làm nước đó. Dù chọn cách nào, L15 vẫn giữ: không có người thì chạy bằng số.

### 3.5 Thế lực nhỏ (139)
Giữ sổ rút gọn; thêm 1 mục tiêu từ danh mục ngắn (giữ làng, làm giàu, mở rộng) và nếp lấy từ lĩnh vực.

### 3.6 Người chơi thấy gì
Ở mục thế lực: nếp và mục tiêu **theo điều đã biết** (nghe đồn, là thành viên thì biết đúng), kình địch / đồng minh đã nghe nói. Thế lực làm việc hợp mục tiêu tạo dấu hiệu ở nơi chốn (mở cơ sở mới, tuyển người, treo thưởng kẻ thù).

### 3.7 Phụ thuộc và phân đà (theo luật đã chốt `146` §6.5, `151` §5)
- **Quan hệ có hướng**, ghi trong sổ: `S.tgx.tl[k].chu` = thế lực chủ, `cong` = tỉ lệ cống (tạm 10 % thu tháng). Phân đà dùng `cha` có sẵn (28 thế lực), **không** cống.
- **Cống nạp chạy hằng tháng** trong `STL`: chuyển bạc thật từ ngân khố bên phụ thuộc sang bên chủ (không sinh bạc mới). Thiếu bạc thì ghi **nợ cống**; nợ kéo `TLQ` hai bên xuống và thành áp lực cho việc cắt cống ở W5.
- **Đã có trong dữ liệu:** 12 thế lực nhỏ ở Vạn Thủy, Tuyết Sơn, Phù Hải có trường `phu_thuoc` (võ quán, tiêu cục nộp cho C2-05, C2-09, C1-11). Đại Dực: dữ liệu thật ra có bốn võ quán, kiếm phái nhỏ (sửa 2026-12-23), hai trong đó ghi chủ ở Vạn Thủy nên F1 chuyển về Hạo Nhạc Kiếm Phái.
- **Để W5:** điều kiện vào / ra phụ thuộc, quy thuận sau chiến tranh, cắt cống, sáp nhập thành phân đà, trần ngân khố thế lực giàu nhất.

### 3.8 Đấu nội bộ (đại tỉ trong thế lực)
- **Đã có:** `tranh_chuc.js` (tỉ thí để lên một bậc, thách đấu người giữ ghế) ở các thế lực coi trọng thực lực. Chưa có kỳ đấu chung nhiều người.
- **Thêm (chạy khi khung `154` có sự kiện lịch):** thế lực coi trọng thực lực tự cân nhắc qua `CN` có tổ chức đại tỉ mỗi năm hay không (lợi: đoàn kết, tiến độ mục tiêu «giữ đạo thống» / «đứng đầu võ lâm»; hại: chi ngân khố, đang thiếu thì hoãn). Đệ tử tự cân nhắc ghi danh.
- **Thưởng lấy từ của thật của thế lực:** hạng 1–3 nhận điểm cống hiến (quy bạc qua `TLV`), một sách bản môn (giá `K3b`), một món tài nguyên dải của thế lực (`155`), cộng uy tín `p.ut` để xét lên bậc (`tranh_chuc`). Thua thì bị thương, không chết (`70` §11.1).
- Nơi tổ chức và việc trong nội cảnh: W4b.

### 3.9 Đấu môn phái (đại hội giữa các thế lực)
- **Đã có thiết kế:** `70` §4.1 và §11 (DH-01..04, tỉ thí không chết, danh hiệu theo hạng cảnh giới); `154` E2 đưa DH-02/03/04 vào khung sự kiện. Chưa có code.
- **Thưởng cá nhân:** danh hiệu theo hạng, bạc từ quỹ bên chủ trì + phí ghi danh (không sinh bạc mới).
- **Thưởng cấp thế lực (thêm ở 156):** thế lực có người đoạt hạng được **danh** (sổ `S.tgx.tl[k].danh`, giảm dần theo năm, tạm). Danh đẩy: sức tuyển người (`TLQY` nhân lực tuyển thêm), tiến độ mục tiêu «đứng đầu võ lâm», và vị thế khi người chơi xin vào. Chủ trì tốn ngân khố, đổi lại được danh và thu chợ quanh đại hội.
- Đả thương nặng trên đài kéo `TLQ` hai thế lực xuống, thành cớ cho căng thẳng (§3.10).

### 3.10 Tông môn chiến (chỉ nối, không làm ở 156)
- **Đã có thiết kế:** `70` §4.2 (áp lực → căng thẳng → tối hậu thư → giao tranh → kết cục), `146` §6.4 (mục tiêu, mỏi mệt, phải kết thúc được). `154` E3 làm giao tranh **không đổi chủ**. Chưa có code.
- **156 chỉ cấp đầu vào cho áp lực:** kình địch truyền đời, mục tiêu «mở rộng» / «báo thù» / «độc chiếm tài nguyên», nếp hiếu chiến. Thêm lối ra hoà: **luận võ phân xử** (§8 câu 4).
- **Để W5:** đổi chủ, quy thuận (sinh quan hệ phụ thuộc §3.7), sáp nhập.

> Người dùng 2026-12-21: «tài nguyên chủ yếu trong thế lực riêng, còn thành trấn sẽ tương đối ít, và võ giả cũng vậy … khi có thế lực thì có các phân đà, khi người đủ mạnh thì sẽ giới thiệu đi lên phân đà cao hơn … các thế lực ngoài thành trấn sẽ có cơ chế tự thu thập hoặc đi mua nguyên liệu từ trấn, thành hoặc người bán sẽ đến những nơi đó bán».

### 3.10b Phân đà và tiến cử lên (sửa 2026-12-21)
- **Mạng phân đà:** thế lực C3 trở lên có **tổng đà** (nút nhà) và 1–3 **phân đà / chi đà** ở các nút nó đang có mặt; tầng của phân đà thấp hơn tổng đà một bậc (C2 → phân đà kiểu C3 …). Bản thử hiện không có phân đà nào (`cha` trống): sinh bằng script từ nơi thế lực đã có mặt (vd Hạo Nhạc Kiếm Phái có mặt ở 5 nút), bạn sửa tay sau.
- **Trần ở mỗi phân đà:** ghế cao nhất của phân đà chịu nấc tối thiểu giữ cấp theo tầng của phân đà (`20` §2). Người vượt trần thì **được tiến cử lên phân đà cao hơn hoặc tổng đà**: cán bộ cấp 3 trở lên của phân đà cân nhắc tiến cử qua `CN` (lợi: uy với tổng đà, giữ người giỏi trong thế lực; hại: mất người giỏi ở phân đà); người được tiến cử tự cân nhắc đi hay ở (gia đình, bạn bè, nghề ở nơi cũ). Người chơi và NPC cùng luật; với người chơi đây là **mục tiêu dẫn đường** rõ ràng.
- **Võ giả ít ở thành trấn:** phần lớn NPC có tên ở trong thế lực, sống ở tổng đà / phân đà; thành trấn chủ yếu dân thường (vô danh) và người của các thế lực có văn phòng ở đó. Trên bản thử đổi số NPC giữ ở mỗi nút (`dai_duc.js`, đang 14 / 10 ở hai thành, 8 mỗi trấn, 6 mỗi thôn, 5–6 ở sơn môn và thế gia) thành tạm: thành 8 / 6, trấn 4–5, thôn 3, sơn môn và thế gia 10–12, KDB 5; tổng khoảng 120–130 như cũ; 80 người đứng đầu, cán bộ sinh thêm ở F4 đặt vào tổng đà / phân đà. Thôn đầu của người chơi giữ đủ người cho chặng đầu.
- **Đã làm 2026-12-23 (bước 2.3):** số người mỗi nơi theo bảng tạm trên (nhân hệ số 1,58 sẵn có); sơn môn, thế gia 70 % người nhà, căn cứ ngầm 50 %; thôn đầu của người chơi nhận mỗi thôn khác một người. Chưa làm: mạng phân đà, tiến cử (Có 2).
### 3.11 Mỗi việc nằm ở đâu
| Việc | Nằm ở | Đã có trong repo |
|---|---|---|
| Quan hệ thế lực (điểm, kình địch, đồng minh, nợ cũ) | **156** §3.3 | `the_luc_qh.js` (`TLQ`), `quan_he.json` |
| Phụ thuộc: dữ liệu + cống nạp hằng tháng | **156** §3.7 | luật chốt `146` §6.5; trường `phu_thuoc` ở 12 thế lực nhỏ ngoài Đại Dực |
| Phụ thuộc: vào / ra, cắt cống, quy thuận | W5 | chưa |
| Đấu nội bộ: luật + thưởng | **156** §3.8 | `tranh_chuc.js` (tỉ thí lên bậc) |
| Đấu nội bộ: nơi, việc trong nội cảnh | W4b | chưa |
| Đấu môn phái: lịch, ghi danh, giải trận | `154` E2 | thiết kế `70` §4.1, §11; chưa code |
| Đấu môn phái: thưởng cấp thế lực (danh) | **156** §3.9 | chưa |
| Tông môn chiến: giao tranh không đổi chủ | `154` E3 | thiết kế `70` §4.2, `146` §6.4; chưa code |
| Tông môn chiến: đổi chủ, kết cục | W5 | chưa |
| Nước khác | cùng cơ chế, làm sau | dữ liệu số (L15) |

## 4. Chia đợt

| Đợt | Nội dung | Đạt khi |
|---|---|---|
| F1 ✅ 2026-12-23 | Dữ liệu: nếp, mục tiêu cho cả 99 + 139 (nước khác chỉ bằng luật); cặp truyền đời, phụ thuộc cho Đại Dực, sinh bằng script từ luật §3.1–3.3 rồi sửa tay | Mỗi thế lực có nếp + mục tiêu; mỗi cặp truyền đời có lý do |
| F2 ✅ 2026-12-23 | Nối `CN`: tính cách trộn, yếu tố mục tiêu; cống nạp hằng tháng trong `STL` (§3.7) | Cùng tình trạng, hai thế lực khác mục tiêu chọn khác nhau; đo số hành động theo mục tiêu mỗi năm |
| F3 | Đổi mục tiêu và tin mục tiêu (L9), sự kiện thủ lĩnh mới (`154` E1) | 30 năm có thế lực đổi mục tiêu; người chơi đoán sai được |
| F4 ✅ 2026-12-23 | Người đứng đầu cho 16 thế lực Đại Dực theo §8 câu 3 | Mỗi thế lực Đại Dực có người để gặp |
| F5 | Thưởng cấp thế lực cho đấu nội bộ, đấu môn phái (§3.8–3.9); chạy cùng `154` E2 | Thưởng trừ đúng ngân khố / kho; danh làm đổi sức tuyển đo được |

## 5. Đo
- Số hành động W2 mỗi năm theo mục tiêu; phần thế lực tiến được về mục tiêu sau 10 / 30 năm.
- Phân bố tình trạng (thiếu, bất ổn…) không tệ đi so với tắt mục tiêu; số thế lực sụp không tăng.
- Đếm `đoàn kết` còn gần như luôn 100 không (lỗi đã biết ở `151` §1): nếp và mục tiêu có làm nó dao động hơn không.

## 6. Rủi ro
- Mục tiêu «mở rộng» / «báo thù» làm chiến tranh dày lên khi chưa có W5: giữ trần sự kiện của `154`.
- Viết tay 238 thế lực tốn công: luật sinh trước, chỉ sửa tay nhóm quan trọng.

## 7. Code dự kiến
Script sinh `nep`, `muc_tieu`, cặp truyền đời vào `the_gioi/du_lieu/` rồi xuất qua `x01` (`data_he.js`); `tl_quyet.js` (tính cách trộn, yếu tố mục tiêu), `the_luc_qh.js` (điểm gốc thêm cặp truyền đời).

## 8. Cần người làm game quyết

1. **Tính cách khi thế lực quyết:** (a) **đề xuất:** trộn **nếp cố định 60 %** với **tính cách thủ lĩnh 40 %**, nên đổi thủ lĩnh chỉ đổi một phần cách làm; (b) chỉ theo thủ lĩnh như hiện nay; (c) chỉ theo nếp.
2. **Ai viết mục tiêu:** (a) **đề xuất:** luật sinh cho cả 238, rồi bạn sửa tay khoảng 20 thế lực C0–C1 quan trọng; (b) viết tay cả 99 thế lực gốc.
3. **16 thế lực Đại Dực không NPC có tên** (sửa sau khi thu phạm vi; 40 thế lực nước khác giữ chạy bằng số): (a) **đề xuất:** sinh đủ người đứng đầu + 3–5 cán bộ theo chức vụ **ngay đầu ván**, tất định theo hạt (khoảng 80 NPC, nhẹ, và Đại Dực là nơi người chơi ở); (b) chỉ sinh khi cần (người chơi tới nút nhà, hoặc thế lực vào sự kiện) rồi giữ luôn; (c) giữ chạy bằng số.
4. **Luận võ phân xử:** khi hai thế lực tới tối hậu thư, cho phép chọn giải bằng một trận luận võ có điều kiện (bên thua nhường điểm tranh chấp một thời hạn) thay cho giao tranh, mỗi bên tự cân nhắc qua `CN` (bên yếu hơn và nếp chủ hoà thích hơn). (a) **đề xuất:** có, vì nó cho cách kết thúc hoà (`146` §6.4) và người chơi có thể ra đài thay thế lực; (b) không, để chiến tranh chỉ có giao tranh.
5. **Phụ thuộc ở Đại Dực:** (a) **đề xuất:** sinh bằng luật vài cặp (≤ 5: thế lực nhỏ cùng lĩnh vực, gần, yếu hơn nhiều một thế lực lớn), mỗi cặp có lý do một dòng, bạn sửa tay sau; (b) chưa có cặp nào cho tới W5.

## 9. Đã chốt 2026-12-21
Người làm game: «Theo bạn, làm tiếp». Cả 5 câu §8 lấy theo lựa chọn (a) đề xuất; xem lại sau ở `CAN-DUYET-LAI.md`.
