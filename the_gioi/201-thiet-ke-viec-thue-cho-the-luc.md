# 201 — Việc làm thuê có tác dụng cho thế lực, và thị trường biết từ chối

2026-12-29. Tiếp `200` (A9). **Chưa code.** Mọi số là **tạm** (vào `CF` khi làm), trừ số ghi «đang có».

## 1. Vì sao

Đo ba làng, 24–36 tháng:
- Việc trên bảng: khoảng 680 lượt mỗi năm, ngân khố trả khoảng 360.000 bạc trong 24 tháng, khoản chi biến đổi lớn nhất.
- Thế lực **không được gì** từ việc đó. Dược liệu nộp vào còn biến mất.
- Người dùng chốt: **việc làm thuê phải có tác dụng thật cho thế lực; số suất có giới hạn.**

## 2. Đang có gì

| Thứ | Hiện trạng |
|---|---|
| Bảng việc (`nv_canh.js`) | 8 loại: hái thảo dược, đánh yêu thú, hộ vệ, lôi đài, áp tiêu, bắt người, giải cứu, săn trùm. Suất mỗi nơi mỗi tháng: T1 16, T2 10, T3 6, T4 3, khác 4; ngân khố mỏng còn ít nhất một phần tư |
| Việc thế lực (`tl_quyet.js`) | Người đứng đầu đã chọn: tuần tra (an ninh nơi đó +5), giữ cứ điểm, mở cơ sở, giữ điểm mới giành. **Đã có tác dụng thật**, người trong môn làm |
| An ninh (`dan_so.js`) | Mỗi nơi 0–100. An ninh cao → phồn thịnh cao → thế lực thu nghề nhiều hơn |
| Đường buôn (`kho_chung.js`) | Thông 0,2–1; thổ phỉ, loạn làm tắc → giá đắt, thế lực nhận ít hàng |
| Tiền nuôi người | Mỗi tháng trả bằng bạc; thiếu thì thế lực hao người (quy mô giảm) |
| Kho lương thế lực, phòng thủ | **Chưa có** (lương thực hiện tính theo vùng, cho người ăn) |

## 3. Ba cách làm

| Cách | Nội dung | Được | Mất |
|---|---|---|---|
| **A (đề xuất)** | Mỗi loại việc đổ vào một thứ đang có hoặc hai chỉ số mới; thế lực chỉ đăng khi thiếu | Mỗi đồng trả công đổi lại thứ đo được | Phải thêm hai chỉ số; NPC có thể ít việc hơn |
| B | Một số «công trạng» chung, đổi ra bạc thu thêm | Rất gọn | Không ra chất: việc nào cũng như nhau |
| C | Giữ bảng cũ, chỉ mở rộng việc thế lực | Ít sửa | Bảng vẫn trả tiền cho việc vô ích |

## 4. Thiết kế (cách A)

### 4.1 Hai chỉ số mới

**Kho lương** (mỗi thế lực, tính bằng tháng ăn, 0–6):
- Mỗi tháng người trong môn ăn 1 tháng.
- **Một nửa tiền nuôi người là tiền ăn.** Kho còn lương thì nửa đó không tốn bạc; hết lương thì trả bạc như hiện nay. Vì vậy thêm chỉ số này không làm thế lực khổ hơn lúc đầu.
- Vào kho: dân nộp (0,5 tháng mỗi tháng × phồn thịnh/100), việc làm ruộng, việc săn thú. Dưới 2 tháng thì mua thêm ở thị trường lương của vùng.

**Phòng thủ** (mỗi nơi có thế lực giữ, 0–100):
- Bắt đầu 40; giảm 2 mỗi tháng.
- Tăng nhờ việc tuần canh và sửa thành (sửa thành tốn khoáng trong kho).
- Tác dụng: từ 60 trở lên thổ phỉ quanh đó không làm tắc đường; càng cao càng khó bị giành điểm tài nguyên. Cướp ngân khố khi phòng thủ thấp: để sau.

### 4.2 Việc nào được gì

| Việc | Thế lực được | Đăng khi |
|---|---|---|
| Làm ruộng *(mới)* | Kho lương +0,3 tháng | Kho lương dưới 3 |
| Đánh yêu thú | Kho lương +0,1; an ninh +2 | Lương hoặc an ninh thấp |
| Hái thảo dược | Dược liệu vào kệ của nơi đó (bán lấy bạc) hoặc vào kho môn nếu có người đang cần | Kệ thiếu dược, hoặc người trong môn kẹt |
| Săn trùm | Nguyên liệu vào kho món hiếm; an ninh +5 | Có người trong môn cần món của con đó, hoặc an ninh dưới 40 |
| Sửa thành *(mới)* | Phòng thủ +8, tốn 1 khoáng | Phòng thủ dưới 60 |
| Hộ vệ, áp tiêu | Đường buôn của nơi đó thông hơn 0,1 trong 3 tháng | Đường thông dưới 0,8 |
| Bắt người, giải cứu | An ninh +4 | An ninh dưới 60 |
| Lôi đài | Phí vào cửa (đang có) | Luôn, nếu nơi đó có lôi đài |

Việc không thành thì không được gì và không trả công (đang có).

### 4.3 Ai đăng, bao nhiêu

- Mỗi tháng người đứng đầu nhìn các chỗ thiếu của từng nơi mình giữ, **tự cân nhắc qua `CN`** (dùng lại yếu tố `tl_an_dan`, `tl_thu`, `tl_suc`, `tl_ton`; thêm một mục `tl_dang_viec`), rồi đăng việc.
- Số việc = phần còn thiếu ÷ tác dụng một việc, **không quá số suất đang có** và không quá tiền ngân khố đủ trả.
- Không thiếu gì thì không đăng. Thế lực tham đăng ít, thế lực lo cho dân đăng nhiều tuần tra.
- Người chơi thấy trên bảng: ai đăng, để làm gì («phái A cần sửa thành»).
- **[CHỐT]** Nơi **không chủ** có một «chủ» trừu tượng là **sức mua của chính nơi đó**: tiền bán lẻ ở đó vào sổ riêng của nơi, sổ này trả người bán và trả việc (chỉ việc an ninh). Cuối tháng phần dư chia đều cho các thế lực, sạp có mặt ở đó; không có ai thì giữ lại trong sổ. Bản thử Đại Dực hiện chỉ có 1 nơi như vậy trong 19 nơi, và không đổi chủ trong 36 tháng đo.

### 4.4 Chuỗi nhân quả để kiểm

Ít việc tuần → an ninh xuống → phồn thịnh giảm → thu nghề giảm → ngân khố mỏng → ít suất → phải chọn đắp chỗ nào.
Đường tắc → giá ở chợ tăng → đăng áp tiêu → đường thông → giá hạ.
Phòng thủ thấp → bị giành điểm mỏ → mất khoáng → càng khó sửa thành.

## 5. Thị trường biết mức cần và biết từ chối

**Hiện trạng (lỗi):** thị trường luôn mua ở 0,8 giá sỉ tới khi hết bạc. Trong 36 tháng nó nhận khoảng 1.750 món, chỉ chia được khoảng 400; **khoảng 1.100 món (64 %) vượt trần kho rồi bị hỏng.** Đây là lý do chính quỹ cạn.

**Sửa:**
- Trần kho mỗi món đang có: 6 tháng cầu toàn bản đồ, ít nhất 6 cái.
- Kho đầy trần thì **không mua**; người bán giữ hàng hoặc đem bán nơi khác.
- Giá thu giảm theo độ đầy: 0,8 giá sỉ × (1 − 0,5 × tồn ÷ trần). Kho rỗng mua 0,8, gần đầy còn 0,4.
- Giá sỉ vẫn theo cầu so hàng như đang có, nên món không ai mua thì vừa rẻ vừa nhanh chạm trần.

Phần này độc lập với việc thuê, làm trước được.

## 6. Bước làm

| Bước | Gồm | Cổng |
|---|---|---|
| V0 | Thị trường từ chối và giảm giá (§5) | Không còn hàng mua rồi hỏng quá 5 %; NPC bán được không giảm quá một phần ba |
| V1 | Tác dụng cho việc đang có (dược, săn, hộ vệ, bắt người) và đăng theo nhu cầu | An ninh trung bình không giảm; việc không dưới 400 mỗi năm |
| V2 | Kho lương, việc làm ruộng | Không thế lực nào chết đói hàng loạt |
| V3 | Phòng thủ, việc sửa thành, tác dụng lên phỉ và giành điểm | Đổi chủ điểm không tăng gấp đôi |
| V4 | Bảng việc trên màn ghi ai đăng, để làm gì; cảnh thử | Người chơi bấm thử được |

Cổng chung: người kẹt bình cảnh không tăng so với hiện tại; tất định, nạp lưu đạt.

## 7. Cần chốt

1. Một nửa tiền nuôi người là tiền ăn: được không, hay lương là khoản **thêm**?
2. ~~Nơi không chủ~~: đã chốt ở §4.3.
3. ~~Cướp ngân khố khi phòng thủ thấp~~: **để sau**. Đợt này phòng thủ chỉ tác dụng lên thổ phỉ và việc giành điểm.

## 8. V0 đã làm (2026-12-29)

Thị trường không mua món đã đầy trần, giá thu giảm theo độ đầy, chỉ mua phần còn chỗ. Ba làng, tháng 13–36, trước → sau:
- NPC bán được: 1.193 / 1.212 / 1.277 món → 1.116 / 1.192 / 1.136; bạc thu về 128.000–132.000 → 124.000–146.000.
- Thị trường mua: 375–424 → 168–206 món.
- Hàng hỏng vì vượt trần: 956–968 → 723–793. Phần còn lại chủ yếu là hàng dân làm dư (quỹ không mất tiền); chưa tách riêng được hàng mua bị hỏng, nên cổng «dưới 5 %» chưa đo được.
- Người kẹt bình cảnh: 23,3 / 17,8 / 22,5 → 23,8 / 21,5 / 23,3 (xấu đi nhẹ ở một làng).
- Quỹ vẫn mỏng (10–82 bạc).

## 9. Dân làm theo cầu (2026-12-29, người dùng chốt)

- **[CHỐT]** Dân chỉ đáp ứng khoảng 40 % cầu món giai thấp, ít dần với giai cao dù phẩm vẫn là phẩm trắng; món phẩm cao chủ yếu do võ giả tự đi thu thập, đánh quái.
- Số đang đặt (tạm): theo giai 40 / 25 / 12 / 5 / 0 %; theo độ hiếm: thường ×1, ít gặp ×0,4, hiếm và kỳ trân ×0. Cầu nhớ lâu (quên 10 % mỗi tháng) để không tụt dây chuyền. Trần kho: món không ai cần 2, món có người cần ít nhất 3. Tắt `?dc=0`.
- Đo ba làng, trước → sau (mỗi tháng): hàng hỏng 30–33 → 3; hàng trên kệ 1.130–1.180 → 710–730; kho chung 290 → 90–110.
- **Chưa đạt:** võ giả KHÔNG đi thu thập nhiều hơn (bán ra 47–50 → 46–49 món). Lượng tiêu thụ giai 1 giảm 35–38 → 17–21, tức thiếu hàng mà không ai bù. Người kẹt bình cảnh: 23,8 / 21,5 / 23,3 → 22,3 / 24,3 / 23,3.
- Nguyên nhân đã thấy trong mã: tiền một chuyến hái tính theo lương, giá tại chỗ chỉ làm nó đổi trong khoảng 0,5–1,5 lần; mỗi người đi tối đa một chuyến mỗi tháng (`viec.js`). Cần sửa ở bước sau.

## 10. Đi thu thập theo giá thu mua (2026-12-29, người dùng chốt)

- **[CHỐT]** Chuyến đi không trả theo lương mà theo đúng hàng đem về. Người chọn chỗ (bãi trên ô: gần yêu thú thì nhiều đồ mà nguy hơn), không chọn ngẫu nhiên. Đi nhiều khi **giá thu mua** cao; hàng khan là một lý do làm giá cao.
- Đã làm: lấy vật thật khỏi bãi, bán từng món theo giá thu tại chỗ, món đang cần thì giữ; chọn điểm trong 2 bước đường theo tiền mong được, giờ đi ra ô, nguy hiểm, so với làm thuê và bảng việc. Một chuyến (một tháng) đem về 6 món (tạm; người chơi hái ô vẫn 2). Khai thác hàng hiếm do thế lực cử đi vẫn trả công theo lương.
- Đo ba làng, so với trước bước này: món NPC bán 46–49 → 69–74 mỗi tháng; lượng giai 1 bán được 17–21 → 23–26 (trước khi dân làm theo cầu: 35–38); người kẹt 22,3 / 24,3 / 23,3 → 22,6 / 22,9 / 20,7; số chuyến 55 → 35 (nhiều người chuyển sang làm thuê).
- Còn hở: NPC chưa thật sự đi trên ô (chỉ tính giờ đi khi cân nhắc); lượng giai 1 chưa về mức cũ.

## 11. Số món một chuyến (2026-12-29, người dùng duyệt)

- Số món = 6 × (0,5 + cường độ yêu thú) × (1 + 0,25 × số giai người cao hơn món) × (1 + 0,25 × (số con một bầy − 1)) khi đi săn, xê dịch ±30 % mỗi chuyến, không quá số bãi đang còn (tạm). Người cân nhắc thấy số mong được này khi chọn chỗ.
- Đo ba làng, so với số cố định 6: món NPC bán 69–74 → 67–77 mỗi tháng; giai 1 bán được 23–26 → 26–28; người kẹt 20,7–22,9 → 21,8–23,1; số chuyến 33–36 → 36–38; hàng hỏng 2–3 → 6–7.

