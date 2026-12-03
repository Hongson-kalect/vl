# Chỉ số gốc, binh khí, đột phá, công pháp — ĐỀ XUẤT bản 3 (2026-12-03)

> **[Phần "ĐÃ CHỐT" theo trả lời người dùng 2026-12-03; phần còn lại là đề xuất. CHƯA sửa code game. Mọi số TẠM]** Nối: the_gioi/95, 96, 25 §3, 91, 76. Kiểm số: `node tools/he/x10_kiem_chi_so_goc.js`.

## 0. ĐÃ CHỐT
1. Chỉ số dẫn xuất **scale trực tiếp với cảnh giới**; lên cảnh giới **vừa tăng điểm gốc vừa tăng hệ số**.
2. Quyền → **Găng**. Vũ khí tầm xa cân nhắc bỏ (trận không có cự ly). **Đã duyệt:** bỏ cung; ám khí thành vật phẩm đặt Slot; thêm **Đoản binh** và **Chùy** (phá Thế).
3. Bỏ nguyên tố, cần hệ thay thế tạo xung khắc.
4. Đột phá bỏ bộ đếm; **hành động giữ**, nay tăng chỉ số. Điều kiện = một hay nhiều chỉ số; đạt đủ thì tỉ lệ đạt mức nền; tăng tỉ lệ bằng chỉ số vượt ngưỡng, đan, hộ pháp. **Nội công chưa cho vượt ngưỡng.**
5. END không có thanh thể lực riêng (đi vào Thế). SPR = Tinh thần.
6. Thiếu chỉ số thì **không học được**; lên tầng cần chỉ số cao hơn.
7. Đổi được hướng binh khí; luyện từng loại để tăng tư chất loại đó (**ô chọn**).
8. Thêm hành động nếu cần; chỉ số **thập phân**; một hành động có thể tăng / yêu cầu nhiều chỉ số.
9. **Nội lực, thức hải, Thế cũng nhân hệ số cảnh giới**; công pháp tốn số cố định theo cảnh giới tu luyện của nó.
10. Chênh cảnh giới ảnh hưởng cả trúng / né / chí mạng (cảnh giới cao vận dụng chỉ số tốt hơn).
11. Kình tính §4: được.

## 1. Chỉ số
STR sức mạnh · AGI thân pháp · VIT thể chất · END bền bỉ · PER cảm giác · SPR tinh thần.
Ẩn / riêng (giữ khoá cũ): khí vận, ngộ tính, đạo tâm, tư chất (binh khí + đan, rèn).

**Hai thứ tăng khi lên cảnh giới** (n = nấc; "đại" = bước sang đại cảnh giới ở nấc 2, 5, 8, 12, 16, 19):
- `E(n)` điểm gốc trung bình: ×1,08 mỗi tiểu, ×1,2 mỗi đại.
- `S(n)` hệ số cảnh giới: ×1,11 mỗi tiểu, ×1,33 mỗi đại.
- Tích `E·S` đúng bằng đường sức mạnh hiện nay (×1,2 / ×1,6) → người trung bình ra **đúng khí huyết, công, thủ như bây giờ**.

| Nấc | 1 | 2 | 5 | 8 | 12 | 16 | 19 |
|---|---|---|---|---|---|---|---|
| E điểm trung bình | 12 | 14,4 | 20,2 | 28,2 | 42,6 | 64,5 | 90,2 |
| Trần mỗi chỉ số (1,6·E) | 19 | 23 | 32 | 45 | 68 | 103 | 144 |
| S hệ số | 1,00 | 1,33 | 2,19 | 3,61 | 6,61 | 12,09 | 19,89 |

**Khi đột phá:** mỗi chỉ số `+0,7 × (E mới − E cũ)`; phần còn lại phải luyện, nên người lệch vẫn lệch và không ai tự "đầy".

## 2. Công thức
`m(...)` = trộn điểm gốc theo trọng số. Ba nhóm:

**a) Lực — `K · m · S(n)`**
| Dẫn xuất | K | m |
|---|---|---|
| Khí huyết | 24,2 | 0,75 VIT + 0,25 END |
| Tấn công | 2,67 | 0,65 chỉ số chính binh khí + 0,35 phụ (× tư chất 0,925–1,075) |
| Phòng ngự | 1,5 | 0,7 VIT + 0,3 STR |

**b) Đối kháng — `K · m · S(n)`** (so giữa hai bên)
| Dẫn xuất | K | m |
|---|---|---|
| Chính xác | 1,06 | 0,7 PER + 0,3 AGI |
| Né tránh | 0,27 | AGI |
| Tốc độ | 0,33 | AGI |
| Hội tâm | 0,33 | 0,6 PER + 0,4 SPR |
Nhịp đòn = nhịp binh khí ÷ (1 + 0,25·(AGI/E − 1)). Sát thương chí mạng = 1,5 + 0,3·(STR/E − 1). Xuyên giáp = binh khí + 0,08·(STR/E − 1). Kháng hiệu ứng = 0,25·(SPR/E − 1) + 0,15·(VIT/E − 1).
**Hệ quả (đã chốt):** cùng nấc thì tỉ lệ như hiện nay (ở khoảng nấc 8); **chênh cảnh giới nay ảnh hưởng cả trúng / né / chí mạng**, không chỉ máu và công. Đại cảnh giới càng là bước nhảy; phải đo lại khi làm.

**c) Dung lượng — cũng `K · m · S(n)`** (đã chốt)
| Dẫn xuất | K | m |
|---|---|---|
| Nội lực tối đa | 11,7 | 0,8 SPR + 0,2 END |
| Thức hải (= tối đa tinh lực) | 8,75 | SPR (kẹp 0,8–1,25 × E) |
| Thế tối đa (bắt đầu 70 %) | 100 × boi(n) | × (0,7 + 0,3·END/E) |
Hồi Thế mỗi giây = 4 % tối đa × (0,5 + 0,5·END/E). `boi(n) = E(n)·S(n)/12` là đường sức mạnh hiện nay (×1,2 tiểu, ×1,6 đại).

**Chi phí cố định theo cảnh giới của công pháp** (`n_t` = nấc ứng với tầng đang vận, §7):
| Chi phí | Công thức | Cùng nấc thì |
|---|---|---|
| Nội lực một chiêu | số trong dữ liệu × 140·boi(n_t) / (100 + 40·n_t) | chiếm tỉ lệ nội lực như hiện nay (≈ 5–6 %) |
| Thức hải một bộ | trọng số × (40 + 8·n_t) × 105·boi(n_t) / (80 + 25·n_t) | như hiện nay (≈ 35–45 % × trọng số) |
| Thế tự tốn | binh khí / chiêu × boi(n_t) | — |
| Thế gây ra | binh khí × m(0,6 PER + 0,4 STR)/E × boi(người đánh); nhận × (1 − 0,3·(SPR/E − 1)) | hơn một đại cảnh giới: gây ×1,6; hệ số áp đảo (96) giữ thêm cho chênh đại cảnh giới (tạm ×1,5) |

Người cấp cao dùng công pháp cấp thấp thì gần như không tốn. **Đề xuất thêm sàn** để không nhồi hàng chục bị động cũ: mỗi bộ chiếm tối thiểu **12 % thức hải** của mình, mỗi chiêu tối thiểu **3 % nội lực**.

**Nâng cao mở theo cảnh giới:** hồi nội lực trong trận (nấc 5, theo SPR) · kình lực (nấc 12, theo STR: +Thế gây ra) · võ ý (nấc 16, theo SPR × tư chất binh khí: áp chế Thế).

## 3. Binh khí
**7 loại cận chiến (đã duyệt):** Găng, Gậy, Kiếm, Đao, Thương, Chùy, Đoản binh (chủy thủ, phán quan bút, thiết phiến). Bỏ cung; ám khí là **vật phẩm tiêu hao đặt vào Slot**. Găng phá Thế bằng **số đòn**, Chùy phá Thế bằng **một đòn nặng**.

| Binh khí | Chính / phụ | ST | Nhịp | Thế gây | Thế tốn | Đặc trưng | Mạnh | Yếu |
|---|---|---|---|---|---|---|---|---|
| Găng | STR / VIT | 0,82 | 0,82 | 12 | 5 | đòn trúng thứ 3 liên tiếp +50 % Thế | phá Thế nhanh nhất | chính xác −5 % |
| Gậy | END / VIT | 1,00 | 1,08 | 15 | 7 | đỡ: Thế nhận −20 % | trụ lâu | chậm, không xuyên giáp |
| Kiếm | AGI / PER | 0,92 | 0,92 | 10 | 5 | né / đỡ được → đòn kế +30 % | cân, phản đòn | phá Thế vừa |
| Đao | STR / AGI | 1,30 | 1,25 | 17 | 11 | xuyên giáp 12 %; địch Break: +35 % | bạo phát | tự tốn Thế, dễ sập |
| Thương | PER / END | 1,08 | 1,10 | 13 | 7 | đòn mở màn +50 %, ra trước 0,4 s | chiếm tiên cơ | sau 8 s Thế nhận +10 % |
| Chùy | STR / END | 1,20 | 1,35 | 23 | 13 | đỡ chỉ chặn được một nửa Thế gây ra | phá Thế mạnh nhất | chậm, né kém |
| Đoản binh | SPR / AGI | 0,70 | 0,74 | 7 | 3 | 30 % gắn 1 tầng trạng thái xấu | bào mòn, điểm huyệt | yếu trước giáp dày |

Sát thương / giây 0,89–1,04 (Chùy thấp nhất, bù Thế / giây cao nhất: 17,0; Găng 14,6).

| Binh khí | Hướng A | Hướng B |
|---|---|---|
| Găng | Cương quyền (STR): Break dài hơn 25 % | Cầm nã (VIT): đỡ trúng thì trả 40 % Thế |
| Gậy | Trường côn (END): quét thêm 1 địch | Thủ côn (VIT): sau Break hồi Thế gấp rưỡi |
| Kiếm | Khoái kiếm (AGI): mỗi đòn trúng nhịp −8 %, tối đa 3 | Ý kiếm (PER): đòn sau khi đỡ chắc chí mạng |
| Đao | Bá đao (STR): tích 3 tầng chém ×1,8 | Khoái đao (AGI): Thế tốn −30 %, ST −10 % |
| Thương | Phá trận (PER): xuyên giáp +10 % | Du long (END): đòn mở màn lặp lại khi địch Break |
| Chùy | Trấn sơn (STR): địch còn dưới 30 % Thế thì Thế gây +60 % | Phá giáp (END): xuyên giáp +15 %, Thế tự tốn −20 % |
| Đoản binh | Điểm huyệt (SPR): trạng thái xấu làm tốn thêm Thế | Ảnh sát (AGI): đòn đầu sau né chí mạng |

**Tư chất binh khí** (trần 30 + 4n): luyện loại đã chọn +0,8 · thực chiến +1 (địch mạnh hơn +2) · tham ngộ +1,5 · thầy +2; lặp trong tháng ×0,6ⁿ. Hướng mở ở tư chất ≥ 40 **của loại đó**, đổi tự do ngoài trận; mỗi loại nhớ hướng riêng.

**Dữ liệu:** hiện chưa có võ kĩ chùy → chuyển "Thần Ma Trọng Phủ Quyết" (rìu, đang ở đao) sang Chùy và sinh thêm bộ cơ bản; 2 bộ cung bỏ; 2 bộ ám khí thành vật phẩm; Đoản binh sinh bộ cơ bản mới.

## 4. Kình tính (thay nguyên tố)
Nội lực mỗi công pháp / tâm pháp mang một **kình tính**: **Cương · Nhu · Âm · Dương · Trung**. Kình trong trận lấy theo **tâm pháp chính**.

| Kình | Thiên về | Chuyển từ nguyên tố cũ (số bộ) |
|---|---|---|
| Cương | Thế gây ra +10 % | thổ, lôi (50) |
| Nhu | Thế nhận −10 % | thuỷ, mộc (70) |
| Âm | trạng thái xấu +10 % | âm, băng, phong (78) |
| Dương | sát thương +5 %, hồi nội lực +10 % | hoả, quang (52) |
| Trung | không thưởng, không bị khắc | vô (78) |
Võ kĩ (149) không mang kình, mượn kình tâm pháp.

**Khắc trong trận (vòng):** Nhu → Cương → Âm → Dương → Nhu. (nhu thắng cương · cương phá âm độc · âm hàn chế dương hoả · dương khí nung tan nhu kình). Bên khắc: sát thương và Thế gây +12 %; bên bị khắc −8 %.

**Xung khắc khi tu:** cặp **Cương – Nhu** và **Âm – Dương** nghịch nhau. Vận cùng lúc hai kình nghịch: hấp thụ giảm, tăng nguy cơ tẩu hoả khi tu và đột phá −10 %; SPR cao giảm phạt (SPR ≥ 1,2·E: còn một nửa). Tâm pháp **Hỗn Nguyên** (hiếm) điều hoà được → mục tiêu build.
**Cộng hưởng:** mọi công pháp đang vận cùng một kình: hấp thụ +10 %. Nơi tu và nguyên liệu gắn kình thay vì nguyên tố.

## 5. Đột phá
**Ví dụ phần cộng khi đột phá (nấc 4 → 5).** Trung bình tăng từ 16,8 lên 20,2 (thêm 3,4); mỗi chỉ số tự cộng 70 % của 3,4 = **2,35**.

| Chỉ số | Trước (so trung bình) | Sau đột phá | Cổng kế (nấc 5) | Còn phải luyện |
|---|---|---|---|---|
| SPR | 18,5 (1,10) | 20,8 (1,03) | — | — |
| END | 17,6 (1,05) | 20,0 (0,99) | 22,2 | 2,2 |
| STR | 16,8 (1,00) | 19,2 (0,95) | — | — |
| AGI | 15,1 (0,90) | 17,5 (0,87) | 20,2 | 2,7 |

| Phần cộng | END còn thiếu | AGI còn thiếu | Tổng tháng tới nấc 19 (3 buổi / tháng, x10) | Chỉ số bỏ bê |
|---|---|---|---|---|
| 40 % | 3,2 | 3,7 | 39 | tụt tới 0,81 trung bình |
| **70 % (đề xuất)** | 2,2 | 2,7 | 28 | giữ ≥ 0,94 |
| 100 % | 1,2 | 1,7 | 14 | không tụt, luyện nhẹ |

Điều kiện: **nội công đầy (không tích vượt)**, đạt ngưỡng chỉ số, không thương tích, thức hải không quá tải. Ngưỡng tính theo `E` của **nấc đang đứng**.

| Từ nấc | Ngưỡng (× E) |
|---|---|
| 1 | STR 1,10 |
| 2 | END 1,10 |
| 3 | VIT 1,10 · STR 1,0 |
| 4 → Nội Tức | SPR 1,10 · END 1,05 |
| 5 | END 1,10 · AGI 1,0 |
| 6 | SPR 1,12 |
| 7 → Thông Mạch | SPR 1,10 · VIT 1,05 · END 1,0 |
| 8–9 | END 1,12 · SPR 1,05 |
| 10 | VIT 1,12 · SPR 1,08 |
| 11 → Hóa Kình | chính binh khí 1,15 · phụ 1,05 |
| 12–14 | chính binh khí 1,15 · SPR 1,08 |
| 15–17 (→ Đại Tông Sư) | SPR 1,15 · PER 1,10 |
| 18 → Cực Cảnh | chính binh khí 1,20 · năm chỉ số còn lại 1,05 |

"Chính binh khí" = loại người chơi chọn làm chủ tu (đổi được).

**Tỉ lệ** = nền + các cộng, kẹp trần 95 % (nấc ≥ 8: 90 %):
| Thành phần | Mức |
|---|---|
| Nền khi vừa đủ ngưỡng | nấc đích ≤ 4: 75 % · ≤ 7: 55 % · ≤ 11: 40 % · còn lại 30 %; đại cảnh giới −10 % |
| Chỉ số vượt ngưỡng | +1 % cho mỗi 1 % vượt (trung bình các chỉ số trong cổng), tối đa +15 % |
| Đan đột phá | +15 % mỗi viên, tối đa 2 |
| Người hộ pháp (cao hơn ≥ 2 nấc) | +10 % |
| Ngộ tính | (ngộ − 50) / 500 |
| Dò la biết yếu quyết | +4 % mỗi mức |
| Kình nghịch | −10 % |

Thất bại: giữ hình phạt hiện có.

**Nhịp (x10):** luyện đúng cổng 3 buổi / tháng (≈ 37 % tinh lực) → 1–3 tháng đủ chỉ số mỗi nấc; 5 buổi → 1–2 tháng. Chỉ số yếu nhất giữ ≥ 0,94·E nhờ phần cộng khi đột phá. Nội công vẫn là cổng dài ở nấc cao.

## 6. Hành động
**Một đơn vị** = `E(n) / 20` (nấc 1: 0,6 · nấc 8: 1,4 · nấc 16: 3,2). Mỗi buổi 3 giờ chia khoảng 1,5 đơn vị, × giảm lặp `0,6ⁿ` trong tháng, × `(trần − X)/(trần − E)` (kẹp 0–1,5).

| Hành động | Tăng (đơn vị) | Tư chất / khác | Yêu cầu |
|---|---|---|---|
| **Luyện binh khí [chọn loại]** | chính 0,7 · phụ 0,4 · END 0,2 | loại chọn +0,8 | bãi tập / võ quán; có binh khí loại đó |
| Đánh bao cát, mộc nhân | STR 1,0 · VIT 0,3 · END 0,2 | găng +0,3 | — |
| Đứng tấn **(mới)** | VIT 0,8 · END 0,6 · SPR 0,1 | — | — |
| Mai hoa thung **(mới)** | AGI 1,0 · PER 0,4 · END 0,1 | — | AGI ≥ 0,75·E |
| Chạy núi đường dài **(mới)** | END 1,0 · AGI 0,3 · VIT 0,2 | — | ngoài hoang |
| Khuân vác, vác đá | STR 0,6 · END 0,7 | bạc (khi là việc thuê) | — |
| Ngâm thuốc luyện thể **(mới)** | VIT 1,4 · END 0,3 | tốn dược liệu | — |
| Tu luyện nơi cực đoan | VIT 0,9 · SPR 0,9 · END 0,4 | rủi ro thương | VIT ≥ E |
| Tĩnh toạ | SPR 0,8 · END 0,3 | nội công | nơi yên tĩnh được thêm |
| Quán tưởng cảnh vật **(mới)** | PER 0,8 · SPR 0,6 | đạo tâm | ngoài hoang, danh thắng |
| Tham ngộ, nghe giảng | SPR 0,7 · PER 0,5 (× ngộ/50) | công pháp; tư chất +1,5 nếu võ kĩ | tàng kinh, khu đệ tử |
| Săn bắn, thám hiểm | PER 0,7 · END 0,4 · AGI 0,4 | nguyên liệu | — |
| Hái thuốc, luyện đan | PER 0,8 · SPR 0,4 | đan +1 | — |
| Rèn đúc | STR 0,6 · END 0,4 · PER 0,3 | rèn +1 | lò rèn |
| Đấu tập | AGI 0,4 · VIT 0,3 · PER 0,3 · chính 0,3 | binh khí +1 | khí huyết > 50 % |
| Thực chiến | chính 0,7 · phụ 0,4 · PER 0,2 (địch mạnh hơn ×1,5) | binh khí +1–2 | — |
| Thầy chỉ điểm | theo binh khí của thầy, 2,0 đơn vị, không giảm lặp | binh khí +2 | hảo cảm; 1 lần / tháng |
| Việc đầu óc (chức phận, mua bán) | PER 0,3 · SPR 0,3 | bạc | — |
| Dưỡng thương sau trọng thương | VIT 0,5 | — | một lần mỗi đợt thương |

Tinh lực dư lúc Sang tháng **chỉ** vào nội công.

## 7. Công pháp
**Học và lên tầng đều phải đủ**; thiếu thì không học, không lĩnh ngộ tiếp (kĩ năng đã có vẫn dùng ở tầng hiện tại).
- Nấc ứng với tầng t: nội suy từ `nac_bat_dau` (tầng 1) tới `nac_toi_da` (tầng cuối).
- Chỉ số chính ≥ `E(nấc tầng) × (1 + d)`; phụ ≥ chính × 0,9. `d`: hạ −10 %, trung 0, thượng +8 %, cực +15 %, thần +22 %.
- Tư chất (võ kĩ): hạ 0, trung 15, thượng 28, cực 40, thần 52; mỗi tầng +3; kẹp ≤ trần − 5.
- Hai chỉ số: võ kĩ → chính / phụ binh khí · tâm pháp → SPR / END · công pháp → theo kình: Cương STR/VIT, Nhu END/SPR, Âm PER/AGI, Dương SPR/STR, Trung theo chỉ số bị động lớn nhất.
- Kiểm x10: 2329 tầng, không tầng nào đòi vượt trần chỉ số hay tư chất.

## 8. NPC
Không lưu thêm: điểm = `E(nac)` × (1 ± 0,15 theo binh khí, ± 0,05 theo tính cách, nhiễu theo hạt). Chỉ ghi khi NPC lệch (cơ duyên, thương tật). NPC không qua cổng chỉ số (giữ tốc độ đã đo).

## 9. Thứ tự làm
1. `he/chi_so.js`: điểm gốc, E / S / trần, công thức §2, Hồ sơ hiển thị; ván cũ khởi tạo = E(nấc) ± xuất thân.
2. Hành động §6 + ô chọn binh khí.
3. Cổng đột phá §5; yêu cầu công pháp §7.
4. Kình tính §4 (đổi nhãn dữ liệu, nơi tu, hấp thụ).
5. Nối hành động cảnh thế lực.
6. Engine 5 Slot + Thế + binh khí.

## 10. Còn cần chốt
1. **Phần cộng khi đột phá:** 40 % / **70 %** / 100 % (ví dụ §5).
2. **Sàn chi phí** cho công pháp cấp thấp (12 % thức hải, 3 % nội lực, §2c).
