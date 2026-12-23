# 176 — Độ sâu nơi chốn theo tầng: chi tiết hoá 313 nơi mà không làm tay hết (đặc tả, 2026-12-22)

> **Trạng thái: bản nháp; §11 người dùng chốt cả 4 câu theo đề xuất (2026-12-22); §14–§15 theo hướng người dùng đưa, chi tiết chờ xem lại; chưa code.** Đào sâu W4a (`159` + `164` + `165`, theo `167`). Mọi số **tạm**.
> Người dùng 2026-12-22: «Taiwu tập trung tiểu tiết khá nhiều. kiểu phát triển thôn làng, tông phái, gia tộc,... Tức là các địa điểm nhỏ đều được đầu tư rất nhiều. Như game của mình có rất nhiều địa điểm, việc chi tiết hóa cũng tốt».

## 1. Đích
Mỗi nơi nhỏ có cảm giác **được đầu tư**: có chủ, có tình hình, có chuyện cũ, và **đổi theo năm tháng**. Không biến game thành quản lý nặng (`21` §6) và không làm tay 313 nơi.

## 2. Hiện trạng (bản thử `?dd=1`, đếm bằng node 2026-12-22)
- **313 nơi** trong **19 nút có người**: 2 thành (55 nơi), 5 trấn (85), 4 thôn (39), 4 sơn môn (82), 1 thế gia (14), 3 căn cứ ngầm / hoang dã (38). Bản đầy đủ: 733 nơi.
- Gồm 74 văn phòng thế lực `vp:` và khoảng 70 nơi đặc thù `dt:`; phần còn lại thuộc 43 loại nơi (`165` §2). Loại đông nhất: quán trọ 14, bãi ngoại 12, phường thị 11, y quán 9, trận truyền tống 8.
- **Đã có trong đặc tả** cho chiều sâu: bản sắc nút 8 mục (`159` §3.7), 7 thanh chính sách của chủ (`164`), hành động theo cờ (`165`), nếp thế lực (`156`), dân và kho (`155`), chuyện nhỏ (`170`). **Chưa có:** nơi tự thay đổi theo thời gian, và danh sách nơi nào đáng làm tay.

## 3. Taiwu làm sâu ở đâu (rút từ `175` §9–§10, kèm chỗ chưa chắc)
- **Làng Thái Ngô:** người chơi xây; 8 tài nguyên, kho có trần, nhà phải kề ô tài nguyên, phí duy trì không trả thì hư dần, nâng cấp đòi người giỏi hơn, tiệm ra tiền theo an ninh vùng.
- **15 môn phái:** mỗi phái có vùng, vũ khí, giới luật (ăn chay, chỉ nhận nam hoặc nữ), tuyến truyện riêng, % ủng hộ.
- **NPC có đời sống** (cưới, sinh, thù oán) làm nơi nào cũng có chuyện.
- **Chưa chắc:** mình chưa thấy nguồn nào nói thành trấn thường của Taiwu được làm tay từng nơi; những gì đọc được cho thấy chúng dùng khuôn chung, chiều sâu đến từ người sống ở đó. Nghĩa là Taiwu cũng **dồn công tay vào ít nơi** người chơi gắn bó, còn lại để hệ thống làm khác.

## 4. Cái giá nếu làm tay hết
- Làm tay một nơi cho ra hồn (chủ có tên, 1–2 việc riêng, lời thoại, kiểm) ≈ 0,5 ngày. 313 nơi ≈ **150 ngày**, nhiều hơn cả Có 1 (≈ 128). Bản đầy đủ 733 nơi ≈ 370 ngày.
- Nơi làm tay **đứng yên**: năm thứ 10 vẫn như năm đầu. Cảm giác «được đầu tư» của Taiwu đến nhiều từ việc nơi **thay đổi** (hư, nâng, đổi chủ) hơn là từ câu chữ viết sẵn.
- Kết luận: chia 4 tầng; tầng 0–2 do hệ thống, tầng 3 làm tay cho khoảng **19 nơi**.

## 5. Thiết kế: 4 tầng

### 5.1 Tầng 0 — Khuôn theo loại (mọi nơi; đã nằm trong `165` C0–C3)
Gộp 43 loại thành **14 khuôn**. Mỗi khuôn có: trạng thái nơi (chủ, sức chứa, kho, tình trạng), hành động theo cờ `165`, đọc thanh `164` của chủ, và **biến thể theo bản sắc nút** (dữ liệu, không code riêng).

| # | Khuôn | Loại gộp vào (số nơi bản thử) |
|---|---|---|
| 1 | Quán trọ | quán trọ (14) |
| 2 | Chợ | phường thị, chợ đen ẩn, hắc thị (15) |
| 3 | Y | y quán, y đường (13) |
| 4 | Thợ | tiệm rèn, xưởng chế tác (12) |
| 5 | Võ | võ quán, võ đường, bãi tập, diễn võ trường, đấu trường (15) |
| 6 | Thờ cúng | miếu, nghĩa địa (7) |
| 7 | Dân và đất | nhà dân, nhà trưởng thôn, ruộng vườn, điểm thu thập, bãi đất (19) |
| 8 | Cổng | cổng, cửa vào ẩn, cổng gia tộc, sơn môn (14) |
| 9 | Kho | kho vật tư, trân bảo các (9) |
| 10 | Truyền tống | trận truyền tống (8) |
| 11 | Văn phòng | `vp:`, nhà môn, nhiệm vụ đường (80) |
| 12 | Nội cảnh môn phái | điện chính, đại sảnh, sảnh chính, khu đệ tử, tàng kinh các, công pháp các, hậu sơn (21) |
| 13 | Ngoài làng | bãi ngoại, vùng ngoài, vùng sâu, di tích, ổ thú (16) |
| 14 | Đặc thù | `dt:` (≈ 70): mượn khuôn gần nhất, cộng cờ riêng đã viết |

### 5.2 Tầng 1 — Bản sắc nút (19 nút; đã nằm trong `159` D0–D1)
Giữ nguyên `159` §3.7 (địa hình, nghề, đặc sản, thiếu, luật, người có tên, mầm chuyện, lịch). Thêm một việc: bản sắc chọn **biến thể khuôn** cho từng nơi (quán trọ ở trấn bến thì có khách thuyền, ở trấn mỏ thì có thợ mỏ say).

### 5.3 Tầng 2 — Nơi đổi theo thời gian (mọi nơi; phần mới, mã **ND**)
Đây là phần mang cảm giác «đầu tư» của Taiwu mà không làm tay.
- **Cấp nơi 0–3.** 0 = bỏ hoang / đóng cửa, 1 = sơ sài, 2 = khá, 3 = danh tiếng. Ban đầu suy từ bậc nút và phồn thịnh.
- **Nâng cấp:** chủ nơi (thế lực hoặc NPC chủ tiệm) xét **mỗi quý**, cùng lúc xét thanh `164`, bằng `CN.xet`: đầu tư hay giữ quỹ. Dùng yếu tố có sẵn (tiền theo số tháng chi, an ninh, mục tiêu `156`, thanh Đối nội: chiều dân thì đầu tư nơi công như miếu, chợ, y quán). **Không viết công thức riêng**; chỉ khai `loi` / `hai` cho hành động «nâng nơi». Giá nâng tính bằng bạc và người làm (thợ giỏi hơn cho cấp 3, như Taiwu).
- **Xuống cấp:** thiếu phí duy trì nhiều tháng thì tụt một cấp; bị phá trong giao tranh (`168`), thú hoạn (`157`), cháy hay lụt (sự kiện `154`) thì tụt ngay. Chủ chết hoặc bỏ đi thì cờ `dong_cua` (`165`) cho tới khi có người thay.
- **Cấp mở gì** (dữ liệu khuôn): sức chứa, hành động thêm (quán trọ cấp 3 có phòng thượng và người kể chuyện), dải hàng trong kho (khớp `155` §3.2c: kho theo cấp phân đà), giá.
- **Sổ nơi:** mỗi nơi giữ 3–5 việc gần nhất (đổi chủ, mở rộng, bị cháy, người có tên mất). Thẻ nơi hiện sổ này **theo điều đã biết** (`158`), nên người chơi quay lại sau 2 năm thấy «lò rèn đã đổi chủ, con trai thợ cũ mở tiệm bên kia sông».
- **Người của nơi:** chủ và người làm là NPC thật (đã có ở nút); tầng 2 chỉ gắn họ vào nơi. Họ đi, chết, cưới thì nơi đổi theo.

### 5.4 Tầng 3 — Nơi làm tay (ít, chọn kỹ)
- **8 trụ sở thế lực** (4 sơn môn, 1 thế gia, 3 căn cứ): giới luật nhỏ (`175` TQ9: ăn chay, cấm rượu, chỉ nhận nam hoặc nữ), phòng mở theo cấp bậc người chơi, 1 việc riêng của thế lực, 1 khuôn chuyện `170`.
- **11 nơi có tên** (mỗi thành, trấn, thôn một nơi): ví dụ tửu lâu danh tiếng ở thành, lò rèn gia truyền ở trấn mỏ, giếng cổ ở thôn. Mỗi nơi: người có tên, 1–2 hành động riêng, vài dòng lời thoại (giao AI local theo `166`).
- Nơi làm tay **vẫn đi qua tầng 2**: tửu lâu danh tiếng cũng có thể sa sút nếu chủ phá sản. Phần làm tay là điểm xuất phát và nội dung riêng, không khoá trạng thái.
- Bản đầy đủ 733 nơi: tầng 0–2 tự áp; tầng 3 thêm dần theo nước được mở (`172`).

## 6. Người chơi thấy gì
Thẻ nơi gọn: tên, chủ, cấp bằng chữ («sơ sài · khá · danh tiếng»), tình hình (cờ đang bật, như «hết chỗ», «đóng cửa»), sổ nơi. Xem trước nội dung khi di vào (`175` TQ1). Không thêm màn quản lý; bài học `175` §12: không thêm cú bấm.

## 7. NPC cùng luật, chi phí mô phỏng
- NPC chủ tiệm và thế lực dùng cùng hành động «nâng nơi» qua `CN`. Người chơi chỉ nâng nơi của mình (nhà, sau này cơ ngơi băng `169`).
- 313 nơi × 4 lần mỗi năm, chỉ những nơi có chủ: rẻ. Sổ nơi giới hạn 5 dòng mỗi nơi.

## 8. Chia đợt
| Đợt | Việc | Phụ thuộc | Cỡ (ngày) | Xếp |
|---|---|---|---|---|
| ND1 | Cấp nơi, phí duy trì, xuống cấp, `dong_cua`, sổ nơi; dữ liệu cấp cho 14 khuôn. **Xong 2026-12-23** (`demo/he/cap_noi.js`) | `164` P1, `165` C1 | 6 | Có 1 (người dùng chốt) |
| ND2 | Nơi làm tay: 4 thế lực tiêu biểu (§13.2) + 11 nơi có tên | ND1, `166` L1 | 14 | Có 2 (chốt) |
| ND4 | Cơ ngơi chung: nhà (`132` H4, người làm có việc thật), sản nghiệp thế gia, công trình phân đà (§13.4) | ND1 | 6 | Có 2 (chốt) |
| ND6 | Khung đường chung tổng đà / phân đà, phần thêm theo nơi và đặc thù, phong (§14); sửa `x05`, sinh lại `data_noi_canh.js` | ND1, `156` §3.10b | 4 | Có 2 (cần cho ND2, ND5) |
| ND7 | Luật (cả luật về giới), chủ tu, 5 trọng tâm phát triển của thế lực và thành trấn (§15) | `164` P1, `156` F1 | 4 | Có 2 (đề xuất) |
| ND5 | Quản lý theo khuôn ở cấp phân đà / bộ phận cho tông môn, bang phái, thế gia (§13.3, nối `169` M2, M4) | ND1, ND4, `156` §3.10b | ≈ 20 (nội dung ở `178`) | Có 2 (chốt (b)) |
| ND3 | Áp cho bản đầy đủ 733 nơi, thêm nơi làm tay theo nước mở | `172` | — | Sau EA |

Thứ tự code: theo `KE-HOACH-CODE-EA.md` (ND1 = bước 1.7, sau `165` C1 và `164` P1–P2).

## 9. Đo (DOL, 30 năm)
- 30–60 % nơi có chủ đổi cấp ít nhất một lần.
- Không quá 10 % nơi rơi về cấp 0 và nằm đó quá 5 năm.
- Nút giàu có cấp nơi trung bình cao hơn nút nghèo ít nhất 0,5.
- Hai trấn cùng loại khác nhau ít nhất 3 hành động sẵn có ở cùng một thời điểm.
- Tất định, nạp lưu giống hệt.

## 10. Rủi ro
- Chi tiết làm giao diện rối (`175` §12). Giữ thẻ nơi một màn, chữ không số.
- Nơi đổi quá nhanh khiến người chơi không kịp gắn bó. Có quán tính như thanh `164` (tối đa 1 cấp mỗi năm khi nâng).
- Nơi làm tay bị hệ thống phá hỏng sớm. Cho phép, nhưng đo: nơi làm tay ít khi về 0 trong 10 năm đầu.

## 11. Cần người làm game quyết
1. ✅ **Người dùng chốt 2026-12-22: «Có».** Tầng 2 (nơi lên xuống cấp theo quỹ chủ, có sổ nơi) vào Có 1 (+6 ngày). Sau §13, đây cũng là nền chung của cơ ngơi nhà, sản nghiệp thế gia và công trình phân đà, nên càng nên làm sớm.
2. ✅ **Người dùng chốt 2026-12-22: «Theo đề xuất».** **Nơi làm tay (sửa sau §13):** 4 thế lực tiêu biểu (trụ sở, phân đà, giới luật, người có tên, chuyện) + mỗi thành / trấn / thôn một nơi có tên (11 nơi), vào Có 2 (≈ +14 ngày, thay con số 12 ngày cũ). Đề xuất: **có**.
3. ✅ **Người dùng chốt (b).** **Quản lý thế lực thật vào EA tới đâu** (§13.3)? (a) giữ như `171`: quản lý sau EA; (b) **đề xuất:** EA có quản lý ở cấp phân đà / bộ phận cho 3 khuôn tông môn, bang phái, thế gia (≈ +16 ngày, Có 2); (c) EA có đủ tới đứng đầu và soán ngôi (≈ +26 ngày).
4. ✅ **Người dùng chốt: có.** **Quản lý nhà chi tiết hơn vào EA** (§13.4, ≈ +6 ngày, Có 2)? Đề xuất: **có**, vì nhà đã có code H1–H3 và module cơ ngơi dùng lại cho thế gia và phân đà.

## 12. Để sau
- Người chơi góp tiền, góp sức cho nơi của người khác (sửa miếu, góp xây chợ) để lấy ân tình.
- Cơ ngơi của băng có vài ô nhà (`175` TQ10), sau EA cùng W6.

## 13. Thế lực nào làm chi tiết, người chơi quản lý thật (thêm 2026-12-22)
> Người dùng: «dựa vào các thế lực hoặc loại thế lực, chọn ra các thế lực cần làm chi tiết hóa, những thế lực đó người chơi sẽ được tham gia vào quản lý thật, phân quản lý nhà có lẽ cùng nên chi tiết hơn. Về cơ bản các thế lực chỉ gom lại thành vài "loại thế lực" thôi đúng chứ».
> Đọc «phân quản lý nhà» là **phần quản lý nhà** (nhà cửa `132`, `nha_cua.js`, `nha_h2.js`, `quyen_nha.js`). Nếu ý là quản lý phân đà thì §13.3 đã gồm.

### 13.1 Thế lực có gom thành vài loại không
**Đúng một nửa.**
- **Cấu trúc theo loại:** 8 khuôn (`mau`, `151` §3, `x05`): tông môn, thế gia, thương hội, tiêu cục, võ quán, quan phủ, bang phái, xưởng. Khuôn quyết phòng ốc trong thế lực, hành động, và nên quyết **cách quản lý**. Bên trong có 25 lĩnh vực cho khe riêng (Phật môn khác kiếm phái ở một hai phòng).
- **Hành xử riêng từng thế lực:** nếp 2–3 tag, mục tiêu, người đứng đầu (`156`), 7 thanh chính sách riêng (`164`). Cùng khuôn tông môn nhưng Thiền Sơn Tự và Hạo Nhạc Kiếm Phái vẫn quyết khác nhau.
- Bản thử có khoảng 52 thế lực có mặt: tông môn 16, bang phái 16, xưởng 8, thế gia 5, tiêu cục 3, quan phủ 2, thương hội 2, võ quán 0 (võ quán ở trấn thuộc thế lực khác).
- Vậy: **code quản lý theo khuôn** (làm một lần, mọi thế lực cùng khuôn dùng), **làm tay chỉ vài thế lực tiêu biểu**.

### 13.2 Thế lực tiêu biểu làm tay (đề xuất 4)
| Khuôn | Thế lực | Vì sao |
|---|---|---|
| Tông môn | Hạo Nhạc Kiếm Phái (C2, sơn môn bậc 1) | Kiếm phái chính đạo, đường vào dễ hiểu nhất |
| Tông môn | Thiền Sơn Tự (C2, sơn môn bậc 1) | Phật môn, chỗ thử giới luật (`175` TQ9: ăn chay, cấm rượu) |
| Bang phái | Huyết Đao Môn (Hắc Phong Trại) | Đường tà, quản lý bằng địa bàn và bảo kê |
| Thế gia | Lý Thị Kim Đài (C4, trấn mỏ) | Thế gia nhỏ trong trấn, nối thẳng với quản lý nhà; Kim Đài có độc quyền mỏ (`163`) |

Mỗi thế lực tiêu biểu: trụ sở và phân đà có người có tên, giới luật, 1 việc riêng, 1 khuôn chuyện `170`, lời thoại riêng. Các thế lực cùng khuôn khác dùng cùng hệ quản lý, không có nội dung tay.
**Lệch dữ liệu thấy khi đếm:** nút «Hà Bình Lò Đúc Thẩm Gia» là lãnh địa thế gia nhưng chủ nút ghi Cửu Châu Thương Minh và Vạn Lực Dung Binh, không có thế lực Thẩm gia. Sửa dữ liệu khi làm F1 `156`, không quyết ở đây.

### 13.3 Quản lý thật theo khuôn
Dùng thẻ tháng của `169` §3.2 và giai đoạn hai, ba (`169` §3.3), thêm bộ thẻ riêng mỗi khuôn. Mỗi quyết định của người chơi đi qua cùng hành động NPC dùng (`CN`), cấp dưới vẫn tự cân nhắc.
- **Tông môn:** nhận đệ tử (xem căn cốt, nếp), truyền công (dạy trực tiếp tăng thanh lĩnh hội, K3), mở tầng tàng kinh các theo cấp bậc, giữ hay nới giới luật, cử người đi đại hội (`154` E2), nâng công trình (luyện đan phòng, tàng kinh các: cấp nơi ND).
- **Bang phái:** địa bàn (nút chi phối, `168`), mức bảo kê theo an ninh nơi đó, cử người cướp hay giữ đường (W3), xử phản đồ, chia chiến lợi phẩm.
- **Thế gia:** gia tộc là nhà mở rộng (`132` gia phả, gia chủ): hôn nhân liên minh, sản nghiệp (ruộng, mỏ, cửa hiệu là các nơi có cấp ND), hộ viện, quỹ tộc, chọn người kế.
- **5 khuôn còn lại** (thương hội, tiêu cục, võ quán, quan phủ, xưởng): gia nhập, leo cấp, nhận việc như hiện có; quản lý chỉ bằng thẻ chung, bộ thẻ riêng làm sau EA.
- **Chồng với `169` W6:** bộ thẻ chung là `169` M2; giai đoạn hai, ba là M4; cả hai đang Hoãn (sau EA) ở `171`. Câu 3 §11 quyết kéo phần nào lên. Lập băng riêng (M1) vẫn để sau EA.

### 13.4 Quản lý nhà chi tiết hơn (cơ ngơi chung)
Nhà đã có code: nền và mua nhà (H1), thuế đất, công trình, gia đinh (H2), hỏng và bồi thường (H3), quyền gia chủ. Phần thêm, dùng chung một module **cơ ngơi** cho nhà, sản nghiệp thế gia và công trình phân đà:
- Công trình trong nhà có cấp theo ND (vườn, xưởng, kho, phòng luyện công): nâng tốn bạc và người làm, thiếu phí thì xuống.
- Người làm có việc thật (`132` «Người làm có tác dụng thật»): vườn ra dược liệu dải thấp, xưởng ra hàng, hộ viện chặn trộm; không trả lương thì nghỉ.
- Cảnh bên trong nhà khi bước vào (`132` H4), hiện công trình và người đang ở nhà.
- Người nhà đề xuất việc qua hộp thư của nhà như `quyen_nha.js` đã có; không thêm màn quản lý mới.
- Cơ ngơi băng nhiều ô nhà (`175` TQ10) vẫn để sau EA.

## 14. Tổng đà và phân đà chung một cơ chế (người dùng đưa hướng 2026-12-22)
> Người dùng: «Về các loại thế lực thì sẽ chia thành phân đà và chính sẽ có chung cơ chế, và dựa vào địa điểm hoặc đặc thù sẽ bổ sung các địa điểm khác. Giả sử tông môn phân đà cũng chia thành các nhiệm vụ đường, dược viên, khu tu luyện, khu đệ tử, diễn võ đài, tổng vụ, khu chưởng môn, nghi sự đường,... phần tông môn chính có thể chỉ là quy mô lớn hơn hoặc có thêm các "đường" khác, hoặc thêm các vùng như kiếm phong, đao phong (các khu vực giành riêng cho từng hệ của môn phái),...»

### 14.1 Luật
- **Một bộ đường theo khuôn** cho cả tổng đà và phân đà. Phân đà **đủ bộ đường cơ bản**, nhỏ hơn: ít chỗ, cấp nơi tối đa thấp hơn, kho dải thấp hơn (`155` §3.2c). Sửa `151` §3.2: phân đà không còn là «3–4 khe gọn».
- **Tổng đà = cùng bộ, quy mô lớn hơn**, cộng **đường thêm** và **phong**.
- **Phần thêm theo nơi:** địa hình và tài nguyên của nút thêm đường (`159` §3.7, `162`): suối nóng hay hàn đàm thì có nơi luyện công đặc biệt, gần mỏ thì có luyện khí đường, rừng thuốc thì dược viên lớn hơn.
- **Phần thêm theo đặc thù:** lĩnh vực của thế lực (25 lĩnh vực, `151`) và nơi đặc thù sẵn có (cấm địa, bí cảnh truyền thừa).
- **Mỗi đường là một nơi có cấp** (tầng 2, ND1, đã vào Có 1). Phân đà lớn dần bằng cách nâng từng đường; đủ người, đủ cấp thì có thể thành nơi mới của cả thế lực (`169` §3.3b).
- **Văn phòng liên lạc ở thành trấn** (`vp:`) không phải phân đà: giữ gọn 3–4 khe như `151` §3.2.

### 14.2 Tông môn
| Đường | Khe `151` | Phân đà | Tổng đà |
|---|---|---|---|
| Sơn môn, đại điện tiếp khách | 1 `cong_tiep` | Có | Có, lớn |
| Nhiệm vụ đường | 2 `sanh_viec` | Có | Có |
| Khu đệ tử | 3 `sinh_hoat` | Có (ngoại môn) | Có, thêm nội môn, chân truyền viện |
| Tổng vụ (kho, quỹ, phân phát, sổ cống hiến) | 4 `kho_vat` | Có | Có |
| Khu tu luyện | 5 `tap_nghe` | Có | Có, thêm hậu sơn |
| Diễn võ đài (đấu tập, đại tỉ nội bộ `156` §3.8) | 5 `tap_nghe` | Có | Có, lớn |
| Dược viên (đệ tử tạp dịch trồng dược dải 1–2, `155`) | 5 `tap_nghe` | Có | Có |
| Tàng kinh (khu công khai) | 6 `tri_thuc` | Có, ít tầng | Có, nhiều tầng |
| Nghi sự đường | 7 `noi_vien_kin` | Có | Có |
| Khu chưởng môn (phân đà: khu đà chủ) | 7 `noi_vien_kin` | Có | Có |
| Giới luật đường | 8 `ky_luat_giam` | Tuỳ môn | Có |
| Đường thêm: truyền công / trưởng lão viện, tổ sư đường, luyện đan phòng, luyện khí đường, trận pháp đường, động phủ | 5–7 | Không | Theo lĩnh vực và cấp thế lực |
| Phong (§14.3) | 5 `tap_nghe` + 7 | Không | 0–4 phong |

`x05` đã có phần lớn các đường này (đại điện, nhiệm vụ đường, khu luyện võ, tàng kinh, dược phòng, khu đệ tử, và 12 đường bổ sung). Thêm: **dược viên**, **diễn võ đài**, **tổng vụ**, **nghi sự đường**, **khu chưởng môn**, đánh dấu đường nào có ở phân đà.

### 14.3 Phong (vùng riêng cho từng hệ võ)
- Tổng đà tông môn có 0–4 phong, sinh từ các hệ võ của môn (kiếm, đao, quyền chưởng, thân pháp, độc, y…). Tên theo lĩnh vực: kiếm phái gọi «phong», Phật môn gọi «viện» hay «đường», Đạo môn gọi «quán» hay «cung».
- Mỗi phong có **thủ toạ** là NPC có tên, khu luyện riêng dạy hệ võ của phong (thầy dạy tăng thanh lĩnh hội, K3), và đệ tử của phong. Đệ tử ngoại môn chọn phong khi lên nội môn, tự cân nhắc qua `CN` (hợp hệ võ, hảo cảm thủ toạ).
- **Phong là phe bên trong** (`164` §3.3): tranh quỹ, tranh suất đi đại hội, tranh ghế chưởng môn khi kế vị. Không thêm hệ phe mới.
- Mỗi phong là một nơi có cấp (ND1), nên phong mạnh thì cơ ngơi lớn, phong yếu thì tàn dần.

### 14.4 Khuôn khác cùng luật (gọn)
- **Bang phái:** tổng đà và phân đà (đường khẩu) cùng bộ: hương đường nghị sự, sảnh nhận việc, kho tang vật, sân luyện, nhà giam; tổng đà thêm hình đường, các «đường» theo nghề (ám sát, tình báo, buôn lậu) theo lĩnh vực.
- **Thế gia:** chính trang và biệt trang cùng bộ của cơ ngơi nhà (§13.4): từ đường, chính sảnh, kho, hộ viện, vườn, xưởng; chính trang thêm các **chi** của tộc (giống phong: mỗi chi một người đứng đầu, là phe bên trong).
- 5 khuôn còn lại theo cùng luật khi làm tới (sau EA).
- Bản thử chưa có phân đà nào trong dữ liệu (`163`); sinh phân đà theo `156` §3.10b ở F1 rồi mới dựng đường.

## 15. Luật, chủ tu, hướng phát triển riêng (người dùng đưa hướng 2026-12-22)
> Người dùng: «Mỗi môn phái, thế lực sẽ có quy định, pháp chế, hướng phát triển riêng, chủ tu 1 hoặc vài vũ khí hoặc nguyên tố dựa vào độ lớn. Tương tự với trấn, thành, các thế lực này cũng sẽ có các chỉ số để người đứng đầu xác định hướng phát triển thế lực.»

**Đối chiếu đã có:** 7 thanh `164` §3.2 là **chính sách với người ngoài và dân** (thuế, trị an, cửa, võ, hàng, đối nội, đối ngoại); nếp và mục tiêu `156` là **tính cách và đích dài hạn**; «luật nơi đây» `159` §3.7 là một luật cố định mỗi nút; giới luật `175` TQ9 chưa vào đặc tả. **Chưa có:** luật cho thành viên thành một danh sách, chủ tu, và chỉ số chọn hướng đầu tư. Mục này thêm ba thứ đó, không thêm thanh chính sách mới.

### 15.1 Quy định và pháp chế
Mỗi thế lực và mỗi thành trấn có một **danh sách luật** (dữ liệu cờ, đọc qua `165`):
- **Giới luật thành viên:** ăn chay, cấm rượu, chỉ nhận nam / nữ, cấm học võ môn khác, nộp cống hiến tháng, cấm giết người vô tội, phải báo thù cho đồng môn… Sinh từ lĩnh vực + nếp + chính tà, sửa tay ở 4 thế lực tiêu biểu.
- **Pháp chế nơi chi phối:** tên luật hiện ra khi thanh `164` ở khoảng cao (võ «cấm» → «cấm đánh nhau trong thành»; hàng «gắt» → «cấm mang binh khí»), cộng «luật nơi đây» `159`.
- **Luật về giới (người dùng 2026-12-22: «giới tính cũng bị phân biệt khá rõ ở giang hồ»):** một số thế lực có luật tổ theo giới: chỉ nhận nam; chỉ nhận nữ; nhận cả nhưng ghế chưởng môn / gia chủ chỉ truyền một giới; nam nữ ở khu riêng. Sinh từ lĩnh vực và nếp (chùa chỉ nhận nam, am ni chỉ nhận nữ), một phần nhỏ tông môn và thế gia khác có luật như vậy; 4 thế lực tiêu biểu sửa tay. Thế lực có nếp khắt khe về giới thì người khác giới khó xin học, đổi cống hiến đắt hơn (hệ số trong `CN`, không phải cổng cứng), trừ khi luật tổ cấm hẳn. Thành trấn và quan phủ cũng có thể có luật này (chức quan chỉ một giới). Đọc giới từ `p.gioi` (đã có).
- **Luật tổ và luật thường:** luật tổ do nếp, người đứng đầu không đổi được (đổi là chuyện lớn, phe phản đối mạnh); luật thường người đứng đầu xét mỗi quý cùng lúc với thanh `164`, qua `CN`.
- Vi phạm: người thấy và giới luật đường / quan phủ xử như đã có (`ky_luat_giam`, `164` trị an). NPC cũng cân nhắc phạm luật qua `CN`.

### 15.2 Chủ tu theo độ lớn
- Số hệ chủ tu theo tầng: C4: 1; C3: 1–2; C2: 2; C1: 3; C0: 3–4. Một hệ là một **binh khí** hoặc một **nguyên tố**, lấy từ công pháp `nguon: the_luc` của thế lực đó (dữ liệu đã có `binh_khi`, `nguyen_to`); thế lực chưa có công pháp riêng thì suy từ lĩnh vực.
- Mỗi hệ chủ tu ở tổng đà là một **phong** (§14.3), nên số phong = số hệ chủ tu (tối đa 4).
- Chủ tu quyết: công pháp trong tàng kinh, món trong kho (món ngộ cùng hệ, `177`), người thế lực muốn nhận (căn cốt hợp hệ), loài thú đệ tử hay săn.
- Thành trấn không có chủ tu võ; có **nghề chính** (`159` §3.7) làm vai đó.

### 15.3 Năm trọng tâm phát triển
Người đứng đầu đặt **5 trọng tâm 0–100**, mỗi quý, cùng lúc và cùng cách với thanh `164` (thử điểm qua `CN`, quán tính 10 điểm / quý). Trọng tâm quyết **đầu tư cấp nơi** (ND1) chảy vào đường nào.

| Trọng tâm | Thế lực: đường được đầu tư | Thành trấn: nơi được đầu tư |
|---|---|---|
| Võ | khu tu luyện, diễn võ đài, các phong | cổng, lính, võ quán (phòng bị) |
| Nghề | dược viên, luyện đan, luyện khí, xưởng | xưởng, ruộng, mỏ, điểm thu thập |
| Của | tổng vụ, sản nghiệp, cửa hiệu, buôn | chợ, quán trọ, bến |
| Người | khu đệ tử, nhận người, mở phân đà | nhà dân, y quán, miếu (dân sinh) |
| Học | tàng kinh, truyền công, trận pháp | (không có; dồn sang Người) |

- Tính cách và mục tiêu nghiêng trọng tâm: «làm giàu» nghiêng Của, «mở rộng» nghiêng Người, kiếm phái hiếu chiến nghiêng Võ.
- Người chơi thấy chữ («môn này dồn sức vào võ và đan dược»). Người chơi đứng đầu thì chỉnh bằng thẻ «Nơi này» (`169` §3.4), ±5 mỗi quý như thanh.
- Khác thanh `164`: thanh là cách đối xử với người, trọng tâm là tiền đầu tư vào đâu. Gộp chung một bảng trong sổ `S.tgx.tl[k]` (`cs` thêm 5 khoá).
