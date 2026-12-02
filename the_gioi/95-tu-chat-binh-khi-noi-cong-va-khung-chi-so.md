# Tư chất binh khí, nội công / nội lực, khung chỉ số chiến đấu — 2026-12-02

> **[ĐỀ XUẤT + ĐÃ CHỐT MỘT PHẦN; CHƯA sửa code, CHƯA có số]** Nối: the_gioi/25 §3 (tư chất), the_gioi/91 (thời gian theo tháng, tâm lực), Phase 3 luồng mới (bước 9–12 chiến đấu). Số đặt tạm vào `CF` khi làm.

## 1. Đã chốt (người dùng 2026-12-02)
1. **Nguyên tố: hướng A — hoãn.** Không có bánh xe khắc chế 10 nguyên tố. Nguyên tố chỉ là nhãn công pháp (nơi tu luyện hợp, nguyên liệu) và vài trạng thái; đưa vào bước 11 (Advanced Combat) nếu cần.
2. **Tư chất võ kĩ theo 7 loại binh khí** (quyền, gậy, kiếm, đao, thương, cung, ám khí) là trục nhận diện chính. Tư chất công pháp theo nguyên tố **tạm bỏ** (the_gioi/25 §3 cần sửa khi làm).
3. **Luyện võ tăng nhẹ tư chất** (hành động luyện theo loại binh khí). **Tâm lực dư lúc Sang tháng KHÔNG tăng tư chất** — chỉ vào nội công (tu vi) và lĩnh hội công pháp. Muốn tăng tư chất bằng cách tiêu nhiều tâm lực vào luyện võ thì được, nhưng:
4. **Spam một việc trong tháng giảm dần hiệu quả** (xem §3).
5. **Tên gọi**: người dùng hỏi nên giữ "tu vi" hay đổi **nội công** (khác với **nội lực** trong chiến đấu) — đề xuất ở §2.

## 2. Tên gọi: nội công và nội lực (đề xuất)
Võ hiệp hợp "nội công" hơn "tu vi" (từ của tiên hiệp). Đề xuất **đổi tên hiển thị**:
| Khái niệm | Tên mới | Là gì | Trong code (giữ nguyên khoá, đổi nhãn trước) |
|---|---|---|---|
| Tích luỹ để lên cảnh giới (hiện "tu vi", `td`, `DP.can`) | **Nội công** (công lực) | điểm tích luỹ lâu dài; đủ thì đột phá; quyết định **QIC / QIR** (sức chứa và hồi nội lực) | `S.dp.td` giữ khoá, nhãn "Nội công" |
| Thanh tài nguyên dùng trong trận (hiện `noi_cong`, thanh "Nội công") | **Nội lực** (QI) | thanh trận; tiêu khi dùng công pháp / chiêu; hồi theo QIR | `mx('noi_cong')` giữ khoá, nhãn "Nội lực" |
| Công pháp / tâm pháp | giữ | phương pháp tu; **luyện công pháp → tăng nội công** | |
Nhờ vậy **hết nhầm "nội công" (thanh) với "tu vi" (điểm tích luỹ)** như đang có trong giao diện. Đổi nhãn ở lớp hiển thị trước (STATN, tab Đạo tu, Hồ sơ), đổi khoá sau nếu cần.

## 3. Tăng tư chất và chống spam
**Nguồn tăng tư chất binh khí** (đều nhỏ, trần theo cảnh giới — đã chốt the_gioi/25 §3b):
| Nguồn | Mức | Ghi chú |
|---|---|---|
| Luyện võ theo loại binh khí (bãi đất, võ quán, khu đệ tử) | nhẹ, giảm dần theo lần | hành động riêng; chọn loại binh khí |
| Thực chiến bằng loại đó | vừa; nhiều hơn khi đối thủ mạnh hơn | |
| Tham ngộ (khu đệ tử, tàng kinh các) | vừa, **không giảm dần** nhưng tốn tâm lực nhiều | |
| Thầy chỉ điểm (võ sư, xin chỉ điểm) | nhanh, cần hảo cảm | |
| Tâm lực dư lúc Sang tháng | **không** | chỉ nội công + lĩnh hội công pháp |
**Giảm dần khi lặp trong tháng** (khái niệm, số tạm): mỗi (hành động, đối tượng) có đếm `n` trong tháng; hiệu quả lần thứ n = `e(n)` giảm dần (ví dụ `1 / (1 + α·(n−1))` hoặc `r^(n−1)`), **đặt lại khi sang tháng**. Hai nguyên tắc cân bằng:
- **Điểm giao**: tốc độ đổi tâm lực → nội công của phần dư là `L`. Hiệu quả hành động lần đầu **cao hơn L**, lặp vài lần thì **xuống dưới L** → tự nhiên "làm vài lần mỗi việc rồi để dành tâm lực dư" (không cần cấm spam).
- Việc cần người khác (thầy, thực chiến, nhiệm vụ) không bị giảm bởi đếm này mà bị giới hạn bởi người / cơ hội.

## 4. Tâm lực dư và lĩnh hội (ĐÃ CHỐT 2026-12-02, thay câu 4 của the_gioi/91 §7)
- **Tâm lực dư lúc Sang tháng chỉ tăng nội công.** Không vào tư chất, không vào lĩnh hội, không vào kĩ năng chú tâm.
- **Lĩnh hội công pháp là một HÀNH ĐỘNG** tiêu hao tâm lực (tham ngộ / nghe giảng / học công pháp): làm được **nhiều lần trong tháng**, mỗi lần thêm **giảm dần hiệu quả** (đếm theo hành động và đối tượng, đặt lại khi sang tháng; §3).
- Thuần thục kĩ năng và tư chất binh khí cũng tăng qua **hành động** (luyện võ, thực chiến, tham ngộ, thầy), không qua phần dư.

## 5. Khung chỉ số chiến đấu (người dùng gửi) — nhận xét
```
Base (6): STR AGI VIT END PER SPR · Advanced (mở theo cảnh giới): QI QIR QIC FORCE INTENT
Derived: ATK DEF HP Stamina Accuracy Evasion CritRate CritDamage AttackSpeed Penetration Resistances
Mechanics: Thế Cooldown Reaction Parry Counter Stagger Combo Buff/Debuff · Hidden: Luck Insight Talent cơ duyên đặc tính võ học
```
- **Hợp** với hướng đã chốt: Nội lực = QI (QIC sức chứa, QIR hồi) dẫn từ **nội công**; bước 10 (Combat Engine) đã gọi Nội lực, Thế, Break; mở chỉ số nâng cao theo cảnh giới giữ được độ phức tạp thấp ở đầu game.
- **Câu cần chốt**: (1) **Stamina** có nằm trong trận không? Đã chốt bỏ thể lực khỏi chiến đấu; nếu giữ Stamina thì là **thanh trận riêng** (cho né / đỡ / chiêu nhanh), **không** nối tâm lực tháng. (2) `QIR` / `QIC` = hồi / sức chứa nội lực? (3) `FORCE` = kình lực (lực phát) và `INTENT` = ý (ý cảnh kiếm / đao…) đúng chứ? (4) `PER` và `SPR` vai trò trong công thức (PER = nhận biết, chính xác, phản ứng; SPR = tinh thần, thức hải, kháng ma / độc?). (5) `Talent` = tư chất binh khí?

## 6. Binh khí: mỗi loại một hướng đi (đề xuất, định tính)
Mục tiêu: **mỗi binh khí một lối chơi, không loại nào mạnh hơn tổng thể.** Nguyên tắc: một điểm mạnh và một điểm yếu rõ; không loại nào mạnh ≥ 3 trục; **khắc chế bằng thuộc tính / cơ chế, không bằng cặp** (tránh "kiếm khắc đao").
| Binh khí | Hướng đi | Chỉ số chính | Cơ chế đặc trưng (bước 10–11) | Mạnh | Yếu |
|---|---|---|---|---|---|
| **Quyền** | áp sát, bẻ thế | STR, VIT, FORCE | Stagger / Break (phá Thế), Counter tay không | phá phòng thủ, giáp nặng | tầm ngắn nhất, dễ bị kiting |
| **Gậy** | khống chế vùng, bền | END, STR | quét vùng, Stagger, Parry bền | trụ lâu, kiểm soát nhiều địch | sát thương nền vừa, kém xuyên giáp |
| **Kiếm** | linh hoạt, chính xác | AGI, PER, INTENT | Combo, Parry → Counter, Crit | nhịp đẹp, phản đòn | sát thương nền thấp, cần giữ nhịp |
| **Đao** | bạo phát, nặng | STR, AGI | dồn Thế rồi chém, Penetration | sát thương và xuyên giáp cao | hồi chiêu / lộ sơ hở, phòng thủ kém |
| **Thương** | tầm và đòn đầu | PER, AGI | Reach, first strike, Reaction (đón đòn) | giữ khoảng cách, đòn đầu | yếu khi bị áp sát |
| **Cung** | tầm xa, di chuyển | PER, AGI | Accuracy, Evasion, kiting | tiêu hao từ xa | yếu khi bị áp sát, cần khoảng cách |
| **Ám khí** | hiệu ứng, bạo kích | AGI, PER, SPR | Crit, Debuff (độc), Penetration giáp nhẹ | burst + trạng thái | HP thấp, hết ám khí, burst ngắn |
**Khắc chế tự nhiên** (từ thuộc tính, chưa có số): **tầm** (thương, cung > quyền, kiếm khi chưa áp sát) · **tốc độ ra đòn** · **xuyên giáp** (đao, quyền, thương) so với **giáp nhẹ** (ám khí) · **khống chế** (gậy, quyền).
**Cách giữ cân bằng** (khi làm bước 10):
1. Mỗi binh khí có **ngân sách điểm đặc tính** như nhau (chia vào: sát thương, tầm, tốc độ, phòng thủ, khống chế, cơ động, tiêu hao).
2. **Ma trận mô phỏng 7×7** bằng bộ mô phỏng trận (`tools/he/x02_mo_phong_chien.js` và bản trận mới): cùng cảnh giới, cùng tư chất → tỉ lệ thắng mỗi cặp 40–60%; **ngoại lệ có chủ ý** (vd. cung vs quyền khi quyền chưa áp sát) ghi lại.
3. Chỉnh bằng **hệ số**, không đổi cơ chế.
4. **Tư chất chỉ ± nhỏ** (tốc độ học, trần thuần thục, thưởng nhỏ vào chỉ số chính của loại đó) — không tạo "chủ lực".

## 7. Việc kế
- Chốt câu §4 và §5. Khi chốt: sửa the_gioi/25 §3 (bỏ tư chất nguyên tố tạm, đặt tư chất binh khí làm trục), the_gioi/91 §7 câu 4.
- Đổi nhãn hiển thị "tu vi" → "nội công", "nội công (thanh)" → "nội lực" (lớp hiển thị) — làm cùng B0.2.
- Hành động "luyện võ" nhận lựa chọn loại binh khí + đếm lặp trong tháng (B0.3, B0.4); bảng tư chất binh khí (Phase 3 bước 9–10).

## 8. Cập nhật 2026-12-02 (khung chỉ số chiến đấu và "Thế")
**Sáu chỉ số cơ bản (người dùng gửi; ghi để tham khảo, chưa có số):**
| Chỉ số | Ảnh hưởng |
|---|---|
| **STR** Sức mạnh | sát thương vật lý, sát thương chí mạng, phá phòng thủ, một phần Kình lực, dùng trọng binh khí |
| **AGI** Thân pháp (nhanh nhẹn) | né tránh, tốc độ di chuyển, tốc độ phản ứng, một phần tốc đánh, một phần chính xác |
| **VIT** Thể chất | HP, phòng ngự, chống chấn thương, chịu đòn, kháng một phần chí mạng và hiệu ứng thể chất |
| **END** Bền bỉ | thể lực (trận), duy trì chiến đấu, chống mệt mỏi, hồi thể lực, hỗ trợ hồi khí |
| **PER** Cảm giác | chính xác, phát hiện đối thủ, đọc sơ hở, phát hiện đòn đánh, hỗ trợ chí mạng |
| **SPR** Tinh thần | kháng áp lực, kháng tinh thần, ổn định Nội lực, hỗ trợ Khống khí, kháng Võ ý |
- **Lệch cần xác nhận**: lời nhắn ghi "SPR là nhanh nhẹn" nhưng bảng gửi kèm ghi **AGI = Thân pháp (nhanh nhẹn)**, **SPR = Tinh thần**. Đang ghi theo **bảng** (SPR = Tinh thần; PER = cảm giác).
- **Stamina trận** (END → "thể lực"): bảng vẫn có "Thể lực / hồi thể lực" cho END. Phù hợp với việc giữ **thanh trận riêng**, không nối tâm lực tháng (the_gioi/95 §5 câu 1) — chờ xác nhận.
- Khớp với binh khí §6: quyền / đao nặng → STR; kiếm → AGI + PER; thương / cung → PER + AGI; ám khí → AGI + PER (+ SPR kháng ý); gậy → END + STR.

**Cơ chế "Thế" — đã có đặc tả từ người dùng ở the_gioi/96 (ghi chú "chưa có" dưới đây là trước đó).** Tên "Thế" chỉ xuất hiện trong danh sách bước 10 (5 Slot, GCD, Nội lực, **Thế**, Break, Safety Threshold) và trong khung "Combat Mechanics" bạn gửi; **chưa có tài liệu hay code nào định nghĩa** nó (đã tra the_gioi/, demo/he/chien*.js, KE-HOACH). Các chỗ khác trong tài liệu chỉ dùng "Thế" như tên chỗ giữ (the_gioi/95 §6: "phá Thế", "dồn Thế"). Gợi ý khởi điểm khi bàn (chưa chốt):
- **Thế = thanh tư thế / đà** của mỗi bên trong trận: **tích** khi ra đòn trúng, né / đỡ đúng lúc, ép đối thủ; **mất** khi bị đánh trúng, bị Stagger, hết nhịp; mỗi binh khí tích / phá Thế khác nhau (đao dồn Thế rồi chém; quyền / gậy phá Thế của đối thủ; kiếm đổi Thế qua Parry → Counter).
- **Break**: Thế của đối thủ về 0 → mất thế (Stagger) trong thời gian ngắn, nhận thêm sát thương; **Safety Threshold**: ngưỡng chống bị Break liên tục.
- Liên hệ chỉ số: PER (đọc sơ hở) và SPR (kháng áp lực) quyết định tốc độ tích / mất Thế; STR (phá phòng thủ) và Force quyết định lực phá Thế.
Cần bàn: Thế là **một thanh chung** hay **mỗi bên một thanh**; có **chiêu cần Thế** hay chỉ làm tăng sát thương; liên hệ với 5 Slot và GCD.

*Trình tự làm (người dùng 2026-12-02): hoàn thiện phần bản đồ trước, rồi mới sang tháng / chiến đấu; mục này chỉ ghi chép.*
