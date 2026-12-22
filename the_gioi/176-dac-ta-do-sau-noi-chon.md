# 176 — Độ sâu nơi chốn theo tầng: chi tiết hoá 313 nơi mà không làm tay hết (đặc tả, 2026-12-22)

> **Trạng thái: bản nháp, chờ người dùng chọn 2 câu §11; chưa code.** Đào sâu W4a (`159` + `164` + `165`, theo `167`). Mọi số **tạm**.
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
| ND1 | Cấp nơi, phí duy trì, xuống cấp, `dong_cua`, sổ nơi; dữ liệu cấp cho 14 khuôn | `164` P1, `165` C1 | 6 | Có 1 (đề xuất) |
| ND2 | 19 nơi làm tay (8 trụ sở, 11 nơi có tên) | ND1, `166` L1 | 12 | Có 2 (đề xuất) |
| ND3 | Áp cho bản đầy đủ 733 nơi, thêm nơi làm tay theo nước mở | `172` | — | Sau EA |

Thứ tự code (`167` §4): ND1 ngay sau `165` C1.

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
1. **Tầng 2 (nơi lên xuống cấp theo quỹ chủ, có sổ nơi) vào Có 1?** Đề xuất: **có** (+6 ngày), vì đây là cách rẻ nhất để nơi chốn «sống» và khác nhau theo năm.
2. **19 nơi làm tay (8 trụ sở thế lực + mỗi thành, trấn, thôn một nơi có tên) vào Có 2?** Đề xuất: **có** (+12 ngày). Làm trụ sở trước vì người chơi gia nhập thế lực sẽ ở đó lâu nhất.

## 12. Để sau
- Người chơi góp tiền, góp sức cho nơi của người khác (sửa miếu, góp xây chợ) để lấy ân tình.
- Cơ ngơi của băng có vài ô nhà (`175` TQ10), sau EA cùng W6.
