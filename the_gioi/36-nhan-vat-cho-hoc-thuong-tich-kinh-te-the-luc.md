# Tạo nhân vật, nơi học và bán, thương tích, kinh tế – thế lực – chiến tranh – di chuyển (C2–C4, D1–D4) — 2026-11-20

> Trả lời các mục C2, C3, C4, D1, D2, D3, D4 của `30-co-che-con-thieu.md`. **[CHỐT]** = lời người dùng. **[Ý HIỂU]** = tôi diễn giải, cần xác nhận nếu sai. **[ĐỀ XUẤT]** = chưa duyệt. Mọi số là THAM KHẢO. Nguyên tắc: ít cơ chế, dùng lại cái đã có.

## 1. Tạo nhân vật (C2) — [CHỐT]
Hiện tại: **chọn nhân vật có sẵn, thuộc tính ban đầu có sẵn** (không roll, không chọn chủng tộc tự do). Mở rộng sau.

## 2. Nơi học và bán (C3)

### 2.1 Các cơ sở và người bán — [CHỐT, cập nhật lượt 3]
- **Người bán hàng là "NPC thực sự", ngoài nhân quả:** không có chỉ số chiến đấu, **không có tương tác hành động bình thường**. Hành động duy nhất: **dò tin tức phổ thông, mua hàng, bán hàng, giao nhiệm vụ (nếu có)**. **Không thể giết, không tham gia thế sự; chỉ biến mất khi khu vực sụp đổ** (thành bị đồ…). **Ngoại hình giống nhau ở mọi làng** (một bộ chân dung cho mỗi loại cơ sở). *(Lượt 2 tôi đã hiểu nhầm là bỏ cơ chế này; nay đúng là giữ, đây là các NPC dịch vụ riêng; NPC thường vẫn giết được.)*
- Các loại cơ sở:
  - **Công Pháp Các:** bán **kĩ năng công khai của vùng** (công pháp, võ kĩ, tâm pháp).
  - **Dược Các:** đan dược, dược liệu, nguyên liệu dược.
  - **Tiệm Rèn:** vũ khí, pháp bảo, khoáng.
  - ~~Phù Các~~ **[BỎ 2026-11-20: không còn cơ chế phù]**.
  - **Trân Bảo Các:** bán **đồ rơi từ yêu thú**, và **công pháp, đan lên đến phẩm vàng**, thú cưỡi, nhẫn trữ vật, trang phục ẩn thân; hàng phẩm thấp **đắt hơn bên ngoài một chút**. (Phẩm đỏ không bán thường, chỉ qua cơ duyên / thế lực.)
  - **Phường Thị:** tên khi **gộp các quán lại** (làng nhỏ, thế lực nhỏ).
- Thế lực và lãnh thổ khác có **cơ sở tương đương**, có thể đổi tên.
- **Phẩm hàng ở Các thường** (không phải Trân Bảo Các): chưa chốt, đề xuất tối đa **Tím**.
- Hàng bán theo địa tầng và độ hiếm như 32 §4.1; nội dung = công thức, nguyên liệu, kĩ năng đã sinh (25, 25a, 25b, 35).

### 2.1b Thu mua — [CHỐT]
- Mọi điểm bán **thu mua mọi thứ trong tầm tu vi của khu vực** (nấc vật phẩm ≤ nấc tối đa của khu vực). **Không phân chia theo loại** (Dược Các cũng mua vũ khí).
- **Hàng ngoài chuyên môn của cơ sở mua rẻ hơn 10%** (đề xuất cách hiểu: giá thu mua của hàng ngoài chuyên môn thấp hơn 10% so với hàng đúng chuyên môn).
- **Đồ rơi từ yêu thú không bị giảm 10%**; đồ này bán trong Trân Bảo Các.

### 2.2 Điều kiện mua — [CHỐT]
1. **Thù hận với quản lý khu vực không quá n** (n là tham số).
2. **Cảnh giới của người mua cao hơn mức tối thiểu của khu vực.**

### 2.3 Thầy truyền công pháp — [CHỐT]
- **Truyền = người nhận học được ngay công pháp đó; thầy mất đúng 1 quyển (biến mất).**
- Thầy chưa có quyển thì **mua rồi trao cho đệ tử** (qua Lang Nha Các).
- **Không có cơ chế NPC tự truyền** (tránh truyền tràn lan).
- **Người chơi cũng truyền được; người được truyền có thể từ chối.**

## 3. Thương tích (C4)

### 3.1 Ba bậc thương tích — [CHỐT, cập nhật lượt 3]
- **Debuff trong trận không mang ra ngoài trận.**
- **Điều kiện kích phát:** sau trận, **HP dưới 20% của HP tối đa đã tính khấu trừ thương thế** (HP tối đa hiệu dụng, đã giảm theo bậc thương hiện có) thì lên một bậc. Mỗi bậc **giảm mọi chỉ số khi chiến đấu**:

| Bậc | Chỉ số giảm | Lên bậc khi |
|---|---|---|
| Bị thương | −20% | một trận kết thúc với HP < 20% HP tối đa hiệu dụng |
| Trọng thương | −30% | đang bị thương, lại dính một trận như vậy |
| Đại thương | −50% | đang trọng thương, lại dính một trận như vậy |

- **Đại thương chỉ tăng thời gian (chữa), không dẫn đến mất mạng.** Dính thêm một trận như vậy khi đã đại thương **không đổi bậc, chỉ kéo dài thời gian chữa** [CHỐT].
- **Thời gian hiệu ứng [CHỐT]:** cả ba bậc (bị thương, trọng thương, đại thương) đều có hiệu ứng **7 ngày game**, đếm lùi; hết thì tự khỏi.
- **Chữa ở y quán chỉ khác ở thời gian tiêu hao (thời gian trôi, khỏi hẳn):**

| Bậc | Tự khỏi | Chữa ở y quán |
|---|---|---|
| Bị thương | 7 ngày | 1 giờ |
| Trọng thương | 7 ngày | 4 giờ |
| Đại thương | 7 ngày | 3,5 ngày (½ thời gian hiệu ứng) |

- **Đại thương quá 30 ngày thì chết** (37 §0).
- **Đại thương dính thêm một trận:** thời gian hiệu ứng còn lại = `max(7, hiện tại + 3,5)` ngày; bậc không đổi [CHỐT].
- **Đang chữa thương thì không thể tương tác hay thao tác** (thời gian trôi, nhân vật bị khoá) [CHỐT].
- **Chết trong trận như MVP:** đối phương **có thể giết hoặc tha**. Thương tích không gây chết.
- **NPC có thân phận:** mỗi lần lên bậc cần **2 trận**.
- **Chữa:** chỉ ở y quán hoặc nơi tương đương, **mất bạc và chút thời gian**; tự khỏi khi hết thời gian hiệu ứng (chậm gấp đôi chữa). **NPC rảnh tự đến y quán:** tag **bị thương có trọng số mạnh** trong bộ chọn hành động (33 §2).
- **Người chơi áp cùng cơ chế** (không riêng).
- **Quan hệ với đột phá (34):** đột phá hỏng bậc B → **bị thương**, bậc C → **trọng thương**; không còn nội thương / ám thương / độc / tẩu hỏa ngoài trận. **Cả ba bậc chặn đột phá.** "Trọng thương 7 ngày" ở 34 §1.3 thay bằng trọng thương bình thường. Tâm ma nấc 16–17: coi là trọng thương.

### 3.2 Người bán (xem 2.1) — [CHỐT]
Người bán là NPC ngoài nhân quả, không giết được. Cơ chế "NPC bất khả kháng" ở `30` D7 **giữ nguyên** cho nhóm này (không phe, không chiến, biến mất khi khu vực sụp đổ). Các NPC khác (thân phận, tự do) đều giết được.

## 4. Kinh tế (D1, D2)

### 4.1 Giá và tiền tệ — [CHỐT]
- **Giá cố định** (không biến động thị trường).
- **Tiền tệ theo bên:** tông môn / thế lực lớn dùng **điểm cống hiến theo thế lực** (đổi tài nguyên trong thế lực); đơn vị hành chính theo quốc gia dùng **bạc**; **người với người: NPC tự đánh giá giá trị vật phẩm** (không niêm yết).

### 4.2 Nhiệm vụ tự phát — [CHỐT]
- Mọi vùng **tự phát nhiệm vụ**. **Nhận nhiệm vụ → bản đồ tự sinh vùng nhiệm vụ**, người chơi vào đó hoàn thành.
- Thế lực lớn / tông môn thưởng **điểm cống hiến**; đơn vị hành chính thưởng bạc. (Nối với khung nhiệm vụ, `30` E3, làm sau.)

### 4.3 Mỏ và tài nguyên vùng — [CHỐT]
- Trên bản đồ có **mỏ**; các bên **cạnh tranh**. Mỗi mỏ có **trữ lượng**, **số người canh tác tối thiểu và tối đa**; bên quản lý **cử người khai thác**.
- Thế lực có **số lao động** (số, không phải NPC có tên, cùng "nhân lực" ở 21 §9) **phân bổ** đi lấy: **dược liệu, bạc, khoáng vật, tài nguyên yêu thú**.
- **[CHỐT] Làm mới:** mỗi vùng có kho tài vật với **ngưỡng**; khi kho dưới ngưỡng thì **nạp thêm từ trữ lượng**; kho đã **đầy (max) thì không làm mới**. Cách trừ: **nếu hiệu năng cho phép, định giá trị cho từng tài nguyên và trừ theo giá trị đã nạp; nếu khó thì mỗi lần làm mới trừ một lượng cố định** (dù nạp ít hay nhiều). **Bản đầu dùng trừ cố định.**
- **Ngó tài nguyên:** thế lực có thể **nhắm một vùng tài nguyên** (tranh chấp nhỏ) hoặc **nhắm tài nguyên toàn thế giới** (tấn công cướp đoạt).

## 5. Thế lực mở rộng, xung đột, chiến tranh (D2, D3)

### 5.1 Người dùng chốt
- Phạm vi hoạt động mở rộng theo **số lao động**, **tối đa theo cấp thế lực**, có **hướng phát triển**.
- Thế lực nhỏ bị tấn công có thể **quy thuận** hoặc **sáp nhập thành phân đà** (sinh thêm phân đà).
- **Không có cống nạp.**
- **Chiến thế lực:** tạo **bản đồ vùng chiến** theo nơi bị tấn công, hoặc **trực tiếp lập đại chiến**; có thể **tăng tốc thời gian**.

### 5.2 Cơ chế bành trướng — [ĐỀ XUẤT, bản nghiên cứu]
**Vòng lặp một thế lực** (mỗi N ngày game, N tham số; hành động chọn bằng điểm ưu tiên + áp lực tag, như 33 §2, nhưng ở cấp thế lực):
1. **Lao động** L làm ra tài nguyên (theo mỏ / vùng mình giữ) → trừ chi phí nuôi (lao động, quân) → **dư** quyết định tăng trưởng.
2. **Dư lao động** → có thể **giữ thêm một khu** (mỏ, làng, thương lộ). Mỗi khu giữ cần **tối thiểu** lao động; tổng khu ≤ **trần theo cấp** (C0–C4 và quân số, `ho_so_the_luc.json`).
3. **Mục tiêu** chọn theo **hướng phát triển** (tag thế lực: tài nguyên, lãnh thổ, thù hận, tôn giáo…) và **lợi ích chồng lấn** (khu có tài nguyên ngoại tộc nhắm, khu giáp biên, quan hệ thù hận).
4. **Hành động:** khai thác, ngó vùng (tranh chấp nhỏ), ngó toàn cục (cướp đoạt), tấn công thù địch.
5. **Kết quả tấn công** (sức mạnh tương đối, tính cách người đứng đầu, quan hệ):
   - đánh bại, đối phương nhỏ → **quy thuận** (vẫn tồn tại, giữ tên, chia sẻ phe), hoặc **sáp nhập** (mất tên, thành **phân đà** của bên thắng: khu + lao động chuyển sang), hoặc **bị diệt**;
   - hai bên ngang nhau → **vùng chiến kéo dài** (mục 5.3).
6. **Phân đà mới** = thực thể mới (mã `TL-xxx`, cha = thế lực mẹ), cùng quy tắc phân đà ở `26`.
7. Thế lực **suy yếu** khi mất mỏ / lao động; thế lực nhỏ không đủ lao động thì không mở rộng.
- Kiểm soát độ phức tạp: bản đầu chỉ **ba trạng thái quan hệ giữa hai thế lực** (bình thường, thù địch, phụ thuộc/phân đà); nhịp tick thế lực chậm hơn NPC (đề xuất: mỗi 7 ngày).

### 5.3 Vùng chiến — [ĐỀ XUẤT chi tiết theo lời chốt]
- Bị tấn công → **bản đồ vùng chiến sinh ở nơi bị tấn công**; người chơi vào tham gia. Hoặc **đại chiến trực tiếp** (trận quy mô lớn, `24` §3, `33` §5).
- **Tăng tốc thời gian** khi người chơi không tham gia; kết quả tính theo B1 (hàng đợi, tối đa 4 vị trí mỗi bên cho phần người chơi tham gia).

## 6. Di chuyển trên bản đồ lớn (D4) — [CHỐT]
- **Như MVP**; một chặng có thể **tốn đến cả ngày**; **nhiều phương tiện** (đề xuất: đi bộ, ngựa, xe, thuyền; chi tiết sau).
- **Trận dịch chuyển (truyền tống):** có ở **thế lực lớn**, **tỉ lệ thấp dần xuống thế lực nhỏ**. **Cấp làng và thế lực tự phát không có truyền tống mặc định.**
- **[SỬA 2026-11-20, xem 38 §2]** Không tạo mới được trận truyền tống; chỉ có sẵn ở tầng C1–C3 (C4 không có), không random.
- **[BỎ 2026-11-20, xem 38 §2]** Không có phù dịch chuyển.
- Việc thêm vào dữ liệu: **công thức phù dịch chuyển** (đã BỎ, 38 §2); bảng **xác suất có trận truyền tống theo tầng thế lực**.

## 7. Trạng thái câu hỏi
**Đã chốt qua 3 lượt:** xem các mục trên. Lượt 3: ngưỡng thương tích 20% HP hiệu dụng, đại thương không chết, tag bị thương mạnh, người chơi cùng luật; người bán ngoài nhân quả; thu mua mọi thứ, hàng ngoài chuyên môn −10%, Trân Bảo Các.
**Còn mở (nhỏ):**
1. (ĐÃ CHỐT) Các thường tối đa phẩm Tím; "rẻ hơn 10%" = giá thu mua hàng ngoài chuyên môn thấp hơn 10%.
3. (ĐÃ CHỐT) Thời gian hiệu ứng 7 ngày cho cả ba bậc; đại thương dính thêm = max(7, hiện tại + 3,5).

## 8. Việc kĩ thuật sau khi duyệt
- Gắn Các vào nút bản đồ theo địa tầng (T4…KDB) và thế lực (cơ sở: `ho_so_the_luc.json`, `phan_bo_the_luc.json`).
- Bảng **mỏ** (vị trí, loại tài nguyên, trữ lượng, min/max người) cho 48 nút + khu thấp.
- Bảng **truyền tống** theo tầng.

> 2026-11-20: mục 8 về phù dịch chuyển, mỏ, truyền tống đã được chốt ở `38-mo-truyen-tong-tag-bi-bat-chuc-vu.md`.
