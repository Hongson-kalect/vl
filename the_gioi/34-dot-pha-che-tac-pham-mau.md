# Đột phá, ba nghề chế tác, phẩm màu, ô ngoại vật (C1, B4) — thiết kế 2026-11-20

> Nguồn dữ liệu: `du_lieu/canh_gioi.json` (cột `dot_pha`, `tai_nguyen`), `32-vat-pham-tien-trinh.md` §3. Mục **[CHỐT]** là lời người dùng; mục **[ĐỀ XUẤT]** chưa duyệt. Mọi con số là THAM KHẢO.
> **Cập nhật 2026-11-20 (lượt 2):** người dùng đã trả lời 5 câu, xem mục 7. Nguyên tắc mới: **không thêm cơ chế nếu chưa cần** (đã thấy ngợp). Các chỗ rút gọn đánh dấu **[GỌN]**.
> Thứ tự làm: (1) cơ chế đột phá, (2) ba nghề, (3) phẩm màu + ô ngoại vật, rồi mới sinh danh sách tài nguyên và vật phẩm (mục 6).

## 1. Đột phá từng tiểu cảnh giới (C1)

### 1.1 Cổng chặn (không thử được) — [CHỐT một phần]
Đang ở một trong các trạng thái dưới đây thì **không thể đột phá** (nút mờ, hiện lý do):
- **Trọng thương** [CHỐT].
- **Tổng trọng số kĩ năng bị động (tâm pháp) > Thức hải** [CHỐT] (thức hải không chứa nổi → loãng, 25 §2d).
- **Vài hiệu ứng xấu khác** [CHỐT chung, danh sách đề xuất]: nội thương / ám thương chưa chữa, trúng độc, tẩu hỏa, tâm ma, kiệt sức hoặc đói, tâm lực dưới ngưỡng, đang trong trận.
- Chưa đủ tiến độ (lực viên mãn) hoặc chưa làm yêu cầu hành vi / nơi chốn của nấc (cột "Cần làm", "Nơi chốn" ở 32 §3).

### 1.2 Tỉ lệ thành công — [ĐỀ XUẤT]
`p = nền_nấc + đan_hỗ_trợ(màu) + nơi_chốn + hộ_pháp + tư_chất − bất_lợi`, kẹp trong khoảng [p_min, p_max]; không bao giờ 100% từ nấc 8 trở đi.
- **Đan hỗ trợ** vừa tăng `p`, vừa có thể **hạ một bậc rủi ro** (C → B). Mức hiệu lực theo màu (mục 4).
- Nấc 10 nhờ cao thủ hộ pháp: cộng `p`, và người hộ pháp có thể gánh một phần thương.

> **Cập nhật 2026-11-20:** thương tích sau đột phá và "trọng thương 7 ngày" nay theo ba bậc ở `36` §3.1 (bị thương / trọng thương / đại thương; bậc B thành bị thương, bậc C thành trọng thương).

### 1.3 Rủi ro: trần là trọng thương 7 ngày — [CHỐT]
**Thất bại đột phá không bao giờ chết người, không tàn phế.** Tệ nhất là **trọng thương 7 ngày** (tham số). Gom rủi ro trong dữ liệu cũ thành 3 bậc:

| Bậc | Hậu quả khi thất bại | Nấc (theo cột "Rủi ro" cũ) |
|---|---|---|
| **A** nhẹ | mất vật phẩm hỗ trợ, tốn thể lực / tâm lực, chờ ~1 ngày mới thử lại | 1, 5, 7, 14, 15, 18 |
| **B** vừa | A + **nội thương / ám thương** vài ngày (chặn đột phá cho đến khi chữa) | 2, 3, 4, 6, 12 |
| **C** nặng | A + **trọng thương 7 ngày** | 8, 9, 10, 11, 13, 16, 17, 19 |

Ghi chú chỉnh theo dữ liệu cũ:
- Nấc 10 ("cửa ải sinh tử") và nấc 13 ("có thể chết"): đổi sang **bậc C**, không chết. Nguy hiểm chết của nấc 13 nằm ở **trận sinh tử** (yêu cầu hành vi), không ở lần đột phá.
- Nấc 16–17 ("tâm ma"): bậc C dạng **tâm ma 7 ngày** (cùng quy tắc trọng thương nhưng tác động lên thức hải).
- **Nấc 19 [CHỐT]:** thất bại ngoài thực tại thì **không đột phá tiếp được nữa**; chuẩn bị bằng thử thách trong mô phỏng (mục 1.4).

**Trọng thương** [ĐỀ XUẤT chi tiết]: HP tối đa bị giới hạn (~50%), hồi chậm, không đột phá, không luyện nặng, không vào trận sinh tử một cách tự nhiên (vào được nhưng yếu). 7 ngày game nếu tự chịu. **[CHỐT, GỌN]** Đan trong trận không chữa thương: bị thương (kể cả trọng thương) phải vào **y quán hoặc nơi tương đương** trong vùng để trị, **chỉ mất bạc và chút thời gian**; không thêm cơ chế thương tích khác.

### 1.4 Nấc 19: thử thách trong mô phỏng — [CHỐT, thay cho ý "đổi seed" trước]
- Mô phỏng nấc 19 có **thử thách người chơi tự thao tác** (ví dụ đánh một đối thủ, hấp thụ một thứ gì đó); **làm sau**, chi tiết chưa thiết kế.
- **Thắng thử thách trong mô phỏng → đột phá ngoài thực tại thành công trực tiếp.** Không thắng thì làm lại thử thách (mô phỏng, không mất gì ngoài chi phí mô phỏng).
- **Thất bại ngoài thực tại → không bao giờ đột phá tiếp** (kết cục nhánh phá đảo đóng).
- **[CHỐT]** Ngoài thực tại **cho phép bỏ qua thử thách, có cảnh báo** (bỏ qua mà hỏng = hết đường).

## 2. Ba nghề chế tác — [ĐỀ XUẤT khung chung]
**Khung chung:** `công thức (base) + nguyên liệu (có màu) + cơ sở (lò / bàn / đe, có cấp) + kĩ năng nghề (cấp) + thời gian + tâm lực / thể lực → thành phẩm (nấc + màu)`.
- **[CHỐT] Hai tư chất nghề: tư chất đan, tư chất rèn đúc (đã bỏ tư chất phù, 2026-11-20)** (rèn đúc làm cả vũ khí lẫn pháp bảo). Tăng bằng **đi làm nghề**, **thưởng mô phỏng**, hoặc **vật phẩm**; giống tư chất công pháp (tích dần, trần theo cảnh giới, 25 §3b). **[GỌN]** Tư chất nghề cũng là "cấp nghề": giới hạn nấc công thức làm được và trần màu; không có thêm một hệ cấp nghề riêng.
- **Học công thức:** mua, thầy truyền, bí kíp, cơ duyên (cùng nguồn học kĩ năng, 25 §8b). Một thế lực chuyên nghề giữ công thức hiếm.
- **Thành phẩm:** nấc = nấc công thức; **màu** = quyết định ở mục 4.2.
- **Thất bại:** mất một phần nguyên liệu, ra **phế phẩm màu trắng ở nấc thấp** hoặc không ra gì. Chưa có đan độc / đan giả (câu hỏi 3).
- NPC chế tác được theo cùng luật (tự hành, nguồn vật phẩm cho kinh tế thế lực, 30 D2).

### 2.1 Luyện đan
- **Cơ sở:** lò đan (phàm / linh / bảo) + nguồn lửa; cấp lò = trần màu có thể đạt.
- **Nguyên liệu:** 1 chính (dược liệu / thiên tài địa bảo / vật rớt yêu thú) + 1–3 phụ. Màu và nấc nguyên liệu chính quyết định nấc và màu trần.
- **Loại đan:**
  - *Trong trận (vào ô ngoại vật):* **chỉ đan hồi HP** [CHỐT].
  - *Ngoài trận:* đan rèn luyện, **đan đột phá**, dưỡng thần, cảm ngộ (32). Chữa thương không dùng đan mà dùng y quán.
- **Quy trình:** chọn công thức → bỏ nguyên liệu → chờ N giờ (giờ game, người chơi có thể làm việc khác nếu có đệ tử / lò tự chạy) → ra mẻ nhiều viên (số viên tăng theo cấp nghề).

### 2.2 Chế phù — [ĐÃ XOÁ 2026-11-20]
- **Xoá toàn bộ cơ chế phù** (công kích, hộ thể, tăng tốc, giải khống, dịch chuyển; giấy phù, mực; bàn phù; tư chất phù; cooldown phù; Phù Các). Chỉ còn đan và rèn đúc. Lý do: ít cơ chế.

### 2.3 Rèn vũ khí
- **Cơ sở:** lò rèn + đe (cấp = trần màu).
- **Nguyên liệu:** quặng / kim loại (khoáng thạch có nấc, màu), vật rớt yêu thú (xương, vảy, nanh làm lõi hoặc lưỡi), tản vật hỗ trợ (chất tôi).
- **Quy trình ba pha:** nung → rèn (nhịp, tốn thể lực) → tôi. Phẩm màu chịu ảnh hưởng của cả ba pha.
- **Vũ khí chỉ trang bị 1 món** (đã chốt, 25) và **không có độ bền**. Vì vậy không có sửa chữa; **nâng màu** = rèn mới hoặc "trùng luyện" (câu hỏi 4).
- Loại vũ khí theo 7 loại binh khí của tư chất (25 §3); có **nấc tối thiểu** để dùng hết hiệu lực.

### 2.4 Pháp bảo — [CHỐT hướng, chi tiết ĐỀ XUẤT]
- Rèn đúc làm **cả vũ khí lẫn pháp bảo** (cùng nghề, cùng tư chất rèn đúc).
- Pháp bảo **nằm trong ô ngoại vật** (mục 5) và **có thể ảnh hưởng lớn đến trận chiến**; khác vũ khí ở chỗ không chiếm ô vũ khí.
- **[GỌN]** Mỗi pháp bảo chỉ **một hiệu ứng lớn** (ví dụ: hộ thân hấp thụ sát thương, phản kích, trấn áp cả bên địch, tăng tốc toàn đội). Đề xuất: **tối đa 1 pháp bảo trong 4 ô**, kích hoạt **tự động theo điều kiện** (như phù), **cooldown riêng** của pháp bảo, tốn nội công và / hoặc tâm lực. Có màu như mọi vật khác.

## 3. Nguồn tài nguyên (khung để sinh ở bước 6)
| Nhóm | Dùng cho | Nguồn chính |
|---|---|---|
| **Dược liệu** (thảo mộc, nấm, rễ, nhựa) | luyện đan | thu hái theo địa hình / khu vực, mua ở hiệu thuốc, trồng (về sau) |
| **Thiên tài địa bảo** (kỳ trân, linh chi, tuyết liên, ngọc tủy, linh tuyền) | đan cao, đan đột phá, dưỡng thần | khu nguy hiểm, cấm địa, cơ duyên, hắc thị |
| **Vật rớt yêu thú** (mật, tim, xương, vảy, nanh, da, huyết) | đan, rèn (lõi / lưỡi) | đánh yêu thú / hung thú theo vùng (07) |
| **Khoáng thạch** (quặng, tinh thiết, tinh thạch nguyên tố) | rèn, lò | mỏ, khu nguy hiểm, mua |
Mỗi vật có **nấc** (dùng được tới nấc nào, theo 32 §4.1) và **màu** (mục 4). Nơi bán theo địa tầng T4…KDB, trong túi NPC theo chức vụ, khu nguy hiểm theo dải võ lực (32 §4) giữ nguyên.

## 4. Phẩm màu — [CHỐT]

### 4.1 Năm màu
Từ **một base** (công pháp, vũ khí, đan) sinh ra 5 phẩm; màu quyết định **phần khả năng phát huy tối đa**:

| Màu | Phát huy tối đa |
|---|---|
| Trắng | 60% |
| Xanh | 70% |
| Tím | 80% |
| Vàng | 90% |
| Đỏ | 100% |

- Áp cho: công pháp, vũ khí, đan (hiệu lực = base × % màu).
- **Không nhân bản dữ liệu:** base lưu một lần, màu là thuộc tính của từng bản (vật phẩm có `mau`; kĩ năng người học có `mau`).
- **[CHỐT] Hợp nhất với phẩm cấp hạ / trung / thượng / cực / thần (27):** hạ = trắng, trung = xanh, thượng = tím, cực = vàng, thần = đỏ; hệ số phẩm thay bằng 0.6–1.0. **Vàng và đỏ có thêm công dụng bổ sung** (một hiệu ứng phụ nhỏ, định nghĩa riêng cho từng base). Thần công vẫn là loại đặc biệt, chỉ ở đỏ. Phải sửa 27 cho khớp khi đổi hệ số.

### 4.2 Màu thành phẩm — [ĐỀ XUẤT]
`màu = min(màu nguyên liệu chính, trần cơ sở, trần cấp nghề)` rồi **tung may mắn** (khí vận, tay nghề) cho một lần lên / xuống 1 bậc; trần cuối vẫn bị kẹp bởi hai trần trên. Màu nguyên liệu quyết định phần lớn, nên **đỏ chỉ từ nguyên liệu đỏ + lò tốt + nghề cao**.
- Công pháp / bí kíp: màu theo nguồn (mua thường = trắng–xanh, bí kíp thế lực = tím–vàng, cơ duyên = vàng–đỏ).
- Vật rớt yêu thú, dược liệu, khoáng: màu theo nấc vùng và độ hiếm.

## 5. Ô ngoại vật trong chiến đấu — [CHỐT]
- **4 ô** (có thể đổi số sau). Ô chứa **đan hồi HP**, hoặc **pháp bảo** (đan xếp chồng số lượng). Người chơi chọn ngoài thế giới hoặc khi tạm dừng (25 §11, 33 §6); NPC tự chọn từ túi.
- **Tự động dùng** theo từng loại, không cần bấm:
  | Loại | Điều kiện tự động (đề xuất) |
  |---|---|
  | Đan hồi HP | HP dưới ngưỡng, hoặc mất HP nhanh hơn khả năng hồi |
- **Cooldown chung:** một cooldown cho **toàn bộ đan** [CHỐT]. Không dùng hai đan liên tiếp trong thời gian đó dù khác loại.
- **Pháp bảo** tốn điểm khi kích hoạt (nội công, tâm lực hoặc cả hai), có cooldown riêng [ĐỀ XUẤT].
- **Thu liễm vs bình thường (33 §6):** kiểu bình thường dùng hết; kiểu thu liễm nếu không sinh tử / thù hận lớn thì không dùng đan hiếm.
- **Ô pháp bảo hộ thân [CHỐT]:** một ô **riêng**, không nằm trong 4 ô ngoại vật và không vào ô trang bị. **Kích hoạt ngay trước đòn gây tử vong trong trận ("chí mạng" ở đây = đòn sẽ giết), không tốn gì.** [CHỐT] **Dùng được 1 lần mỗi trận** và **có giới hạn tổng số lần dùng** (thường thấp, ví dụ 1–3 lần cả đời vật phẩm, mỗi lần dùng trừ một lần). Hiệu quả: người chịu đòn **sống sót ở mức HP rất thấp** thay vì chết [ĐỀ XUẤT: giữ lại 1 phần nhỏ HP tối đa, theo màu].
- Trọng thương đang bị: đan hồi HP vẫn tự dùng bình thường.

## 6. Bước tiếp (sau khi duyệt)
Sinh từ thiết kế này, bằng script `t158_*` (dữ liệu JSON trong `du_lieu/`, chạy lại được):
1. Bảng nguyên liệu (dược liệu, thiên tài địa bảo, vật rớt yêu thú theo 21 vùng, khoáng, giấy / mực) có nấc + màu + nguồn.
2. Công thức đan (mở rộng 30 vật phẩm ở 32), base vũ khí theo 7 loại binh khí.
3. Gắn công thức vào nơi bán, túi NPC, khu nguy hiểm; gắn màu cho 52 + 90 + 206 + 16 kĩ năng (không nhân bản).
4. Bảng điều kiện đột phá 19 nấc dạng dữ liệu (cổng chặn, `nền_nấc`, bậc rủi ro).

## 7. Đã trả lời (2026-11-20) và còn mở
**Đã chốt:**
2. **Màu hợp nhất với phẩm cấp 27;** vàng và đỏ có thêm công dụng bổ sung.
3. **Nấc 19 không thể thử lại ngoài thực tại;** thử thách trong mô phỏng quyết định (mục 1.4). Ý "đổi seed bắt thiên cơ" bị thay.
4. **Đan trong trận chỉ hồi HP;** chữa thương ở y quán (mất bạc + chút thời gian); không thêm cơ chế thương tích. **Không đan hỏng / giả / độc** ở bản đầu (đề xuất, mặc định).
5. **Pháp bảo** nằm trong ô ngoại vật, rèn đúc làm cả vũ khí và pháp bảo; **hai tư chất nghề: đan, rèn đúc** (tăng bằng làm nghề, thưởng mô phỏng, vật phẩm).

**Còn mở (nhỏ):**
a. Pháp bảo: tối đa mấy trong 4 ô (đề xuất 1), tự dùng theo điều kiện hay luôn bật, cooldown riêng (đề xuất có).
b. Nâng màu vũ khí / pháp bảo: chỉ rèn mới (đề xuất, gọn nhất).
d. (ĐÃ TRẢ LỜI) Nấc 19: xem 1.4.
e. Sửa 27 cho khớp hệ số 0.6–1.0 khi sinh dữ liệu (việc kĩ thuật, không cần quyết).

> 2026-11-20: XOÁ toàn bộ cơ chế phù (xem 39 §1).
