# Chỉ số gốc, binh khí, đột phá, công pháp — ĐỀ XUẤT bản 7 (2026-12-03)

> **[Phần "ĐÃ CHỐT" theo người dùng 2026-12-03; số cụ thể vẫn TẠM. Đã vào code: bước 1–5 và bước 6 của §9 (xem §9b–§9f); còn lại chưa]** Nối: the_gioi/95, 96, 25 §3, 91, 76. Kiểm số: `node tools/he/x10_kiem_chi_so_goc.js`.

## 0. ĐÃ CHỐT
1. Chỉ số dẫn xuất **scale trực tiếp với cảnh giới** (bản trước: lên cảnh giới vừa tăng điểm gốc vừa tăng hệ số — nay thay bằng mục 12).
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
12. **Đột phá không cộng điểm**, chỉ tăng hệ số cảnh giới; điểm đã vượt ngưỡng trước đột phá được giữ.
13. Đạt ngưỡng đầy của cảnh giới (tính chỉ số gốc, **không tính trang bị**) vẫn luyện tiếp được, hiệu suất giảm mạnh theo parabol, **không vượt quá ngưỡng + 30 % khoảng cách tới ngưỡng cảnh giới mới**.
14. **Sàn thức hải 8 %** mỗi bộ; **chiêu thức không đặt sàn**; phần chiếm thức hải tăng chậm hơn phần chỉ số cộng thêm, để **học nhiều bộ thấp yếu hơn học bộ cao**.
15. **Sức mạnh công pháp đi theo cảnh giới của tầng đang vận** (đúng đường sức mạnh cảnh giới, không nén); **chiếm thức hải tăng chậm hơn một chút** (bộ nấc 3 mạnh ≈ 2 bộ nấc 1 mà chiếm ít hơn). Chiêu cấp thấp tốn ít nội lực **và** sát thương thấp tương ứng.
16. Công pháp **ưu tiên theo ô**; ô sau không đủ thức hải thì **tự hạ tầng** về mức vừa.
17. **Công pháp thần phẩm trọng số 2** (thay 3).
18. **Tinh lực tách khỏi thức hải**, giữ công thức cũ `80 + 25·nấc` (thay đường nhẹ hơn của bản 6): càng lên cao công lực, lĩnh ngộ đòi càng nhiều, việc thường càng đơn giản.
19. **Không chỉ dùng chỉ số:** đột phá giữ **điều kiện tương tác** (đánh bại NPC) cùng mức công pháp, chỉ số, tư chất. Bỏ "tự sáng tạo võ học" và "thắng kẻ địch trên cấp". Thêm NPC thiên kiêu; vài cảnh giới phải đánh bại thiên kiêu. NPC không đột phá ngay mà ở **đại viên mãn n tháng** (thiên kiêu nhanh hơn). NPC chưa phải qua các điều kiện này (để sau, nếu đủ hiệu năng).

## 1. Chỉ số
STR sức mạnh · AGI thân pháp · VIT thể chất · END bền bỉ · PER cảm giác · SPR tinh thần.
Ẩn / riêng (giữ khoá cũ): khí vận, ngộ tính, đạo tâm, tư chất (binh khí + đan, rèn).

- `F(n)` **ngưỡng đầy** của nấc: nấc 1 = 10; ×1,10 mỗi tiểu, ×1,25 mỗi đại cảnh giới (đại: bước sang nấc 2, 5, 8, 12, 16, 19).
- `trần(n) = F(n) + 0,3 × (F(n+1) − F(n))`.
- `S(n)` **hệ số cảnh giới**: ×1,09 mỗi tiểu, ×1,28 mỗi đại. `F·S` đi đúng đường sức mạnh hiện nay (×1,2 / ×1,6) → người **đầy ngưỡng** ra đúng khí huyết, công, thủ như bây giờ.
- Khởi đầu 8 mỗi chỉ số (0,8 · F(1)), xuất thân chuyển ±2.

| Nấc | 1 | 2 | 4 | 5 | 8 | 12 | 16 | 19 |
|---|---|---|---|---|---|---|---|---|
| F ngưỡng đầy | 10 | 12,5 | 15,1 | 18,9 | 28,6 | 47,6 | 79,2 | 119,7 |
| Trần | 10,8 | 12,9 | 16,3 | 19,5 | 29,5 | 49,0 | 81,5 | 125,7 |
| S hệ số | 1,00 | 1,28 | 1,52 | 1,95 | 2,97 | 4,94 | 8,20 | 12,49 |

**Đột phá:** điểm giữ nguyên, chỉ S tăng → **mạnh lên ngay ×1,09 (tiểu) / ×1,28 (đại)**; phần còn lại (×1,10 / ×1,25) có được khi luyện lên ngưỡng đầy mới.

**Ví dụ** (nấc 4 → 5, đại cảnh giới): STR đang 16,0 (đã vượt ngưỡng 15,1). Đột phá: STR vẫn 16,0; sức mạnh từ STR ×1,28; ngưỡng mới 18,9 → còn luyện thêm được 2,9 ở hiệu suất đầy, rồi tới trần 19,5.

## 2. Công thức
`m(...)` = trộn điểm gốc theo trọng số. Mọi dẫn xuất chính = `K · m · S(n)` (trang bị, công pháp cộng sau).

| Dẫn xuất | K | m |
|---|---|---|
| Khí huyết | 29 | 0,75 VIT + 0,25 END |
| Tấn công | 3,2 | 0,65 chỉ số chính binh khí + 0,35 phụ (× tư chất 0,925–1,075) |
| Phòng ngự | 1,8 | 0,7 VIT + 0,3 STR |
| Chính xác | 1,27 | 0,7 PER + 0,3 AGI |
| Né tránh | 0,32 | AGI |
| Tốc độ | 0,40 | AGI |
| Hội tâm | 0,40 | 0,6 PER + 0,4 SPR |
| Nội lực tối đa | 14 | 0,8 SPR + 0,2 END |
| Thức hải tối đa | 105 · boi^0,9 (không dùng K·m·S) | SPR / F (kẹp 0,8–1,05) |

Nhịp đòn = nhịp binh khí ÷ (1 + 0,25·(AGI/F − 1)). Sát thương chí mạng = 1,5 + 0,3·(STR/F − 1). Xuyên giáp = binh khí + 0,08·(STR/F − 1). Kháng hiệu ứng = 0,25·(SPR/F − 1) + 0,15·(VIT/F − 1).
Chênh cảnh giới ảnh hưởng cả trúng / né / chí mạng (đã chốt).

**Thế:** tối đa = 100·boi(n) × (0,7 + 0,3·END/F), bắt đầu 70 %; hồi mỗi giây 4 % × (0,5 + 0,5·END/F); gây ra = binh khí × m(0,6 PER + 0,4 STR)/F × boi(người đánh); nhận × (1 − 0,3·(SPR/F − 1)); chênh đại cảnh giới giữ thêm hệ số áp đảo (96, tạm ×1,5). `boi(n) = F·S/10`.

**Công pháp: số tuyệt đối theo tầng đang vận.** `boi(t)` = boi của nấc ứng với tầng; `r = boi(t) / boi(nấc người)`.

| | Công thức |
|---|---|
| Chỉ số bị động cộng thêm | dữ liệu (theo phẩm) × `r` |
| Chiếm thức hải | `42 · trọng số · boi(t)^0,9`, sàn = 8 % thức hải chuẩn của người vận. Cùng nấc, trọng số 1 = **40 %** |
| Nội lực một chiêu | dữ liệu × 140·boi(t) / (100 + 40·nấc tầng) — không sàn |
| Sát thương / Thế gây của chiêu | hệ số dữ liệu × ATK người đánh × `r` |

Một bộ so với chính nó: nấc 1 / 2 / 3 mạnh 100 / 160 / 192, chiếm 100 / 153 / 180.

| Người nấc 8, vận bộ nấc | Một bộ chiếm | Mạnh | Mạnh / % thức hải | Chỉ nhồi loại đó |
|---|---|---|---|---|
| 8 (cùng) | 40 % | 100 % | 2,50 | 2 bộ = 2,00 (chiếm 80 %) |
| 7 | 26 % | 63 % | 2,39 | 3 bộ = 1,88 (79 %) |
| 5 | 19 % | 43 % | 2,30 | 5 bộ = 2,17 (94 %) |
| 4 | 12 % | 27 % | 2,19 | 8 bộ = 2,17 (99 %) |
| 1 | 8 % (sàn) | 12 % | 1,47 | 12 bộ = 1,41 (96 %) |

**Xếp theo ô (tự hạ tầng):** duyệt ô từ trên xuống; mỗi ô vận **tầng cao nhất đã lĩnh ngộ còn vừa** chỗ trống; tầng 1 cũng không vừa thì ô đó tắt. Bị động, chiêu, nội lực tốn đều theo tầng đang vận. Tính lại ngoài trận khi đổi thứ tự hoặc thức hải thay đổi. Nhờ vậy **không còn quá tải / loãng**, bỏ điều kiện "thức hải không quá tải" khi đột phá.
- Ví dụ người nấc 8, ba bộ nấc 8: ô 1 = 40 %, ô 2 = 40 %, ô 3 tự hạ về nấc 5 (19 %) → tổng 2,43, hơn hẳn 5 bộ nấc 5 (2,17).

**Thay thế trong code:** `heSoTang` (0,4 → 1 theo tầng) và `heSoCanhGioi` (giảm khi quá cảnh giới) bỏ, `r` làm cả hai việc.

**Chuẩn hoá dữ liệu (tạm, làm ở bước 3):** số bị động và hệ số chiêu trong dữ liệu đang tăng theo nấc bắt đầu (bị động trung bình 0,42 ở nấc 1 → 1,07 ở nấc 8; chiêu 0,72 → 1,18). Nay cấp độ đã nằm trong `r` → chỉnh dữ liệu về **chỉ khác nhau theo phẩm**.

**Thần phẩm: trọng số 2** (đã chốt; dữ liệu đang là 3 → 120 % ở cùng nấc). Cùng nấc chiếm 80 %; bị động trung bình của thần ≈ 2,7 lần thượng.

**Tinh lực** (đã chốt): `tối đa = 80 + 25·nấc`, riêng với thức hải, không ăn phần cộng thức hải.
Cách tốn (diễn giải "việc thường càng đơn giản", tạm):
| Loại việc | Tốn | Nấc 1 → 19, một việc 4 giờ chiếm |
|---|---|---|
| Việc thường (làm thuê, mua bán, đi đường, chức phận, hái nhặt…) | số cố định = giờ / 24 × 105 | 17 % → 3 % thanh |
| Tu luyện chỉ số, tĩnh toạ, tham ngộ, hấp thụ | phần trăm thanh như nay | 17 % → 17 % |

Nhịp luyện giữ nguyên; lên cao thì rảnh tay làm nhiều việc thường. Cần canh thu nhập bạc (giới hạn 4 lần / tháng mỗi việc mỗi nơi đã có chặn một phần).

### 2b. Tinh lực dư → nội công: tỉ lệ chuyên tâm (đã áp vào demo, nền 0,6 cho cả hai — xem 106)
**Hiện trạng:** chỉ người chơi được đổi tinh lực dư thành nội công lúc Sang tháng (`TH.thangMoi`). NPC xếp việc cho đủ 24 giờ, phần còn lại ghi "nghỉ" và **không được gì**. Đo 560 NPC (tháng thứ 12): nghỉ 8 % thời gian; Phóng túng 17 %, Cần cù 4 %.

**Đề xuất:** giờ dư (người chơi) và giờ nghỉ (NPC) đổi thành nội công × `tỉ lệ chuyên tâm`. Làm chủ động (tĩnh toạ) vẫn luôn hơn hoặc bằng để dư.

| Thành phần | Tỉ lệ |
|---|---|
| Nền | 0,6, NPC và người chơi như nhau |
| Cần cù | +0,25 |
| Cầu đạo | +0,2 |
| Ham võ công · Nhẫn nại | +0,1 mỗi cái |
| Phóng túng | −0,35 |
| Đang bị thương (lo dưỡng) | × 0,3 |
| Kẹp | 0,15 – 1,0 |

NPC không cần "tính toán để dành": nhu cầu (yếu, thọ gần hết) đã làm họ chọn tu luyện chủ động; tỉ lệ chỉ quyết định lúc rảnh họ tu hay chơi. Ước tính NPC mạnh lên thêm khoảng 5–10 % (tạm, phải đo lại tốc độ khi làm).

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

**Dữ liệu:** hiện chưa có võ kĩ chùy → chuyển "Thần Ma Trọng Phủ Quyết" (rìu, đang ở đao) sang Chùy và sinh thêm bộ cơ bản; 2 bộ cung bỏ; 2 bộ ám khí thành vật phẩm; Đoản binh sinh bộ cơ bản mới. *(Đã làm: §9g.)*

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

**Xung khắc khi tu:** cặp **Cương – Nhu** và **Âm – Dương** nghịch nhau. Vận cùng lúc hai kình nghịch: hấp thụ giảm, tăng nguy cơ tẩu hoả khi tu và đột phá −10 %; SPR cao giảm phạt (SPR ≥ 1,2·F: còn một nửa). Tâm pháp **Hỗn Nguyên** (hiếm) điều hoà được → mục tiêu build.
**Cộng hưởng:** mọi công pháp đang vận cùng một kình: hấp thụ +10 %. Nơi tu và nguyên liệu gắn kình thay vì nguyên tố.

## 5. Đột phá
Điều kiện: **nội công đầy (không tích vượt)**, các chỉ số trong cổng đạt **ngưỡng đầy F(n)** của nấc đang đứng (không tính trang bị), không thương tích.

| Từ nấc | Chỉ số phải đầy |
|---|---|
| 1 | STR |
| 2 | END |
| 3 | VIT, STR |
| 4 → Nội Tức | SPR, END |
| 5 | END, AGI |
| 6 | SPR |
| 7 → Thông Mạch | SPR, VIT, END |
| 8–9 | END, SPR |
| 10 | VIT, SPR |
| 11 → Hóa Kình | chính binh khí, phụ binh khí |
| 12–14 | chính binh khí, SPR |
| 15–17 (→ Đại Tông Sư) | SPR, PER |
| 18 → Cực Cảnh | cả sáu |

"Chính binh khí" = loại người chơi chọn làm chủ tu (đổi được). Chỉ số ngoài cổng không bắt buộc; bỏ bê thì yếu ở mặt đó.

**Tỉ lệ** = nền + các cộng, kẹp trần 95 % (nấc ≥ 8: 90 %):
| Thành phần | Mức |
|---|---|
| Nền khi vừa đủ | nấc đích ≤ 4: 75 % · ≤ 7: 55 % · ≤ 11: 40 % · còn lại 30 %; đại cảnh giới −10 % |
| Chỉ số vượt ngưỡng | (X − F)/(trần − F), lấy trung bình các chỉ số cổng, × **15 %** |
| Đan đột phá | +15 % mỗi viên, tối đa 2 |
| Người hộ pháp (cao hơn ≥ 2 nấc) | +10 % |
| Ngộ tính | (ngộ − 50) / 500 |
| Dò la biết yếu quyết | +4 % mỗi mức |
| Kình nghịch | −10 % |

Thất bại: giữ hình phạt hiện có.

**Nhịp (x10, chỉ tính chỉ số):** 3 buổi / tháng → 1–5 tháng mỗi nấc, nấc cuối 8, tổng ≈ 60 tháng tới Cực Cảnh; 5 buổi → ≈ 45 tháng. Không cần sàn chỉ số: chỉ số phụ của các buổi luyện giữ cả sáu ≈ ngưỡng. Chưa tính nội công (vẫn là cổng dài ở nấc cao).

### 5b. Điều kiện tương tác (khung đã chốt ở §0.19; số tạm, chờ duyệt)
Mọi bước: nội công đầy + chỉ số cổng đầy (bảng trên). Chỉ **sang đại cảnh giới** mới đòi thêm:

| Bước | Công pháp | Tư chất chính | Giao đấu |
|---|---|---|---|
| → 2 Ngoại Luyện | — | — | — |
| → 5 Nội Tức | có tâm pháp | ≥ 20 | — |
| → 8 Thông Mạch | tâm pháp ≥ nửa số tầng | ≥ 28 | thắng 3 người cùng nấc |
| → 12 Hoá Kình | 1 võ kĩ đại thành | ≥ 38 | thắng 1 **thiên kiêu** cùng nấc |
| → 16 Đại Tông Sư | 2 võ kĩ đại thành, ≥ 1 thượng phẩm | ≥ 52 | thắng 1 thiên kiêu cùng nấc |
| → 19 Cực Cảnh | 1 bộ cực phẩm trở lên viên mãn | ≥ 68 | thắng 3 thiên kiêu cùng nấc |

Các bước tiểu cảnh giới chỉ nội công + chỉ số (thay mọi bộ đếm cũ, gồm 14→15 và 17→18 đang khoá). "Cùng nấc" = đúng nấc đang đứng hoặc cao hơn (không bắt buộc cao hơn).

**NPC ở đại viên mãn** (chỉ trước bước sang đại cảnh giới; tiểu cảnh giới 0–1 tháng): đủ tu vi thì đợi `n = nền × 50 / ngộ` tháng, nền: → 5: 4 · → 8: 6 · → 12: 12 · → 16: 24 · → 19: 36; thiên kiêu × 0,5. Trong lúc đợi mạnh hơn 10 % (đã có) và là đối thủ cho điều kiện giao đấu.

**Thiên kiêu:** đo hiện nay chỉ **7 / 561** NPC; sau 36 tháng không còn ai dưới nấc 13 → điều kiện thiên kiêu sẽ không có người để đánh. Cần:
- nâng tỉ lệ ở chức vụ tinh anh / thế gia, mục tiêu ≈ 5 % NPC (≈ 28);
- **thế hệ mới:** mỗi bước đại (8, 12, 16, 19) luôn có ≥ 3 thiên kiêu ở nấc ngay dưới; thiếu thì một thiên kiêu trẻ xuất thế (có tin thế giới);
- cách đấu: tỉ thí / khiêu chiến (không chết), đại tỉ, tranh cơ duyên; thắng một lần là tính.

### 5c. Cơ chế thêm cho đột phá (đã chốt 2026-12-03; số tạm)
1. **Diễn tập trong mô phỏng chỉ cho thông tin**, không phải trải nghiệm: tăng mức "biết" (+4 % mỗi mức, tối đa 3). Riêng có thể chọn **thưởng "trải nghiệm đột phá"**: +10 % cho một lần xung quan ở đúng bước đó, dùng là mất, không cộng dồn.
2. **Xung quan có tích luỹ:** mỗi lần hỏng ở cùng bước: lần sau +5 % (tối đa +25 %) và tu vi mất giảm 10 % mỗi lần (còn tối thiểu một nửa mức mất gốc); thành công thì xoá.
3. **Nán lại đại viên mãn:** mỗi tháng +2 % tỉ lệ (tối đa +20 %). Không tăng nguy cơ bị khiêu chiến (tỉ lệ như thường).
4. **Không có đốn ngộ.** Sau trận thật (đối thủ từ nấc mình trở lên, còn sống) có thể được **điểm chỉ số**: 30 % (khí vận chỉnh), + 0,5 đơn vị (`F/20`) vào chỉ số chính của binh khí hoặc VIT; vẫn theo trần / parabol; tối đa 1 lần / tháng → gián tiếp tăng chỉ số cho đột phá.
5. **Giữ mình khi phá quan** (bước đại cảnh giới, mất 1 tháng): bế quan ở nút vắng (mỏ, động, bí cảnh…) thì không lộ tin; có người hộ pháp thì tin lan ít đi; nếu không thì lộ tin, kẻ thù / kẻ tranh đoạt có thể tới quấy phá.

## 6. Hành động
**Một đơn vị** = `F(n) / 20` (nấc 1: 0,5 · nấc 8: 1,4 · nấc 16: 4,0). Mỗi buổi 3 giờ chia khoảng 1,5 đơn vị, × giảm lặp `0,6ⁿ` trong tháng, × **hệ số ngưỡng** của từng chỉ số: dưới 0,8·F: 1,5 · tới F: 1 · vượt F: `((trần − X)/(trần − F))²` (parabol, tắt hẳn ở trần).

| Hành động | Tăng (đơn vị) | Tư chất / khác | Yêu cầu |
|---|---|---|---|
| **Luyện binh khí [chọn loại]** | chính 0,7 · phụ 0,4 · END 0,2 | loại chọn +0,8 | bãi tập / võ quán; có binh khí loại đó |
| Đánh bao cát, mộc nhân | STR 1,0 · VIT 0,3 · END 0,2 | găng +0,3 | — |
| Đứng tấn **(mới)** | VIT 0,8 · END 0,6 · SPR 0,1 | — | — |
| Mai hoa thung **(mới)** | AGI 1,0 · PER 0,4 · END 0,1 | — | AGI ≥ 0,75·F |
| Chạy núi đường dài **(mới)** | END 1,0 · AGI 0,3 · VIT 0,2 | — | ngoài hoang |
| Khuân vác, vác đá | STR 0,6 · END 0,7 | bạc (khi là việc thuê) | — |
| Ngâm thuốc luyện thể **(mới)** | VIT 1,4 · END 0,3 | tốn dược liệu | — |
| Tu luyện nơi cực đoan | VIT 0,9 · SPR 0,9 · END 0,4 | rủi ro thương | VIT ≥ F |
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
**Học và lên tầng đều phải đủ** (chỉ số gốc, không tính trang bị); thiếu thì không học, không lĩnh ngộ tiếp (bộ đã có vẫn dùng ở tầng hiện tại).
- Nấc ứng với tầng t: nội suy từ `nac_bat_dau` (tầng 1) tới `nac_toi_da` (tầng cuối).
- Chỉ số chính ≥ `F(nấc tầng) × h`; phụ ≥ chính × 0,9. `h`: hạ 0,85 · trung 0,90 · thượng 0,95 · cực 1,00 · thần 1,02 (phải luyện vượt ngưỡng).
- Tư chất (võ kĩ): hạ 0, trung 15, thượng 28, cực 40, thần 52; mỗi tầng +3; kẹp ≤ trần tư chất − 5.
- Hai chỉ số: võ kĩ → chính / phụ binh khí · tâm pháp → SPR / END · công pháp → theo kình: Cương STR/VIT, Nhu END/SPR, Âm PER/AGI, Dương SPR/STR, Trung theo chỉ số bị động lớn nhất.
- Kiểm x10: 2329 tầng, không tầng nào đòi vượt trần.

## 8. NPC
Không lưu thêm: điểm = `F(nac)` × (1 ± 0,15 theo binh khí, ± 0,05 theo tính cách, nhiễu theo hạt). Chỉ ghi khi NPC lệch (cơ duyên, thương tật). NPC không qua cổng chỉ số (giữ tốc độ đã đo).

## 9. Thứ tự làm
1. `he/chi_so.js`: điểm gốc, F / S / trần, công thức §2, Hồ sơ hiển thị; ván cũ khởi tạo = F(nấc) ± xuất thân.
2. Hành động §6 + ô chọn binh khí.
3. Cổng đột phá §5; yêu cầu công pháp §7; thức hải theo §2.
4. Kình tính §4 (đổi nhãn dữ liệu, nơi tu, hấp thụ).
5. Nối hành động cảnh thế lực.
6. Engine 5 Slot + Thế + binh khí.

### 9b. Đã làm (2026-12-03): bước 1–2 — `demo/he/chi_so.js`
- 6 chỉ số gốc `S.cs`, F / S / trần đúng §1. Ván mới: 8 · F(nấc)/10, thợ rèn STR +2, END +1, PER −1 (số tạm). Ván cũ: đầy ngưỡng.
- Dẫn xuất = công thức cũ theo nấc × (m chỉ số / F): khí huyết, tấn công (binh khí chủ tu + tư chất), phòng ngự, chính xác, tốc độ, hội tâm, nội lực. Người đầy ngưỡng ra đúng số cũ (đã kiểm).
- Hồ sơ → Chỉ số: 6 thanh + chọn binh khí chủ tu (5 loại hiện có; Chùy, Đoản binh chờ dữ liệu).
- Hành động tăng chỉ số §6: việc có sẵn + 7 việc mới; trận thật; thầy chỉ điểm (1 lần / tháng, khi được nhận chỉ giáo lần đầu). Lặp 0,6ⁿ trong tháng; hệ số ngưỡng; kẹp trần.
- Thưởng mô phỏng thêm «Chỉ số gốc».
- **Tạm / chưa làm:** thức hải giữ công thức cũ và nội lực chưa nhân hệ số cảnh giới (chờ bước 3 đổi giá chiêu); đấu tập và dưỡng thương chưa tăng chỉ số; ngâm thuốc tốn bạc thay vì dược liệu; NPC coi như đầy ngưỡng (±15 % theo §8 chưa làm); đột phá chưa đòi chỉ số.
- **Đo (nấc 3, chưa học võ kĩ, 60 trận mỗi ô), tỉ lệ thắng người mới / người đầy ngưỡng:** địch dễ nấc 2: 92 / 100 % · nấc 3: 2 / 100 %; địch vừa nấc 2: 62 / 100 % · nấc 3: 0 / 27 %. Với mặc định 6 (106 §6) người mới thua 100 % cả địch dễ nấc 2 → **chưa áp, chờ duyệt**.

### 9c. Đã làm (2026-12-03): bước 3 — cổng đột phá, công pháp, thức hải
- **Cổng đột phá §5, §5b** (`he/dot_pha.js`): tu vi đầy + chỉ số cổng đầy + điều kiện bước đại + không thương. Bộ đếm cũ không còn chặn, chỉ còn tính «việc đúng đạo» (tu vi ×1,2) để giữ nhịp tu vi. Tỉ lệ theo bảng §5 (bỏ cộng «nơi chọn» và tư chất trung bình).
- **§5c:** hỏng cộng dồn +5 % và giảm tu vi mất; nán lại +2 %/tháng; thưởng mô phỏng «Trải nghiệm đột phá» và mô phỏng đã thử phá quan thì hiểu +1; điểm chỉ số sau trận; phá quan đại cảnh giới mất 1 tháng, nơi không kín thì lộ tin. Mô phỏng chỉ cho thẳng một nấc bằng tu vi khi thực tại đã đủ cổng.
- **NPC:** đại viên mãn đợi nền × 50 / ngộ tháng (thiên kiêu ×0,5). Thiên kiêu ≈ 5 % (xem §9d); đứng ngay dưới bước 8 / 12 / 16 / 19 mà thiếu 3 thì có thiên kiêu trẻ xuất thế.
- **Công pháp §2, §7** (`he/ky_nang.js`, `he/chien.js`): uy lực / nội lực / chiếm thức hải theo nấc của tầng; ô sau không vừa thì tự hạ tầng; thần phẩm trọng số 2; nội lực tối đa = 140·boi·m/F; tinh lực = 80 + 25·nấc tách khỏi thức hải. Học và lên tầng đòi chỉ số (+ tư chất võ kĩ), cùng luật cho NPC (coi như đầy ngưỡng). Dữ liệu chuẩn hoá (nay ở bước xuất, §9d): bị động ×e^(−0,093) và hệ số chiêu ×e^(−0,040) mỗi nấc bắt đầu (tạm).
- **Chưa làm:** NPC lưu điểm ±15 % (§8); Thế (bước 6). Địch bị kẹp tầng sao cho nấc của tầng ≤ cấp địch.
- **Đo (nấc 3, 60 trận mỗi ô), tỉ lệ thắng:** người mới tay không: dễ nấc 2 23 % (sau bước 2: 92 %), dễ nấc 3 0 %; có Thái Tổ Trường Quyền tầng 1: dễ nấc 2 68 %, dễ nấc 3 3 %, vừa nấc 2 20 %; chỉ số đầy ngưỡng + bộ đó: dễ nấc 3 98 %, vừa nấc 3 2 %. Địch mạnh hơn vì kĩ năng tầng thấp nay đủ lực ở nấc của nó. **Chưa chỉnh hệ số địch, chờ duyệt.**
- **NPC sau 36 tháng** (561 người; nhóm nấc 1–4 / 5–7 / 8–11 / 12–15): đầu ván 126 / 189 / 246 / 0 → 66 / 209 / 281 / 5. Chuyển tháng ≈ 225 ms.

### 9d. Đã làm (2026-12-03): phần còn thiếu của bước 3 + bước 4 kình tính
- **Chuẩn hoá kĩ năng** chuyển từ lúc nạp game vào `tools/he/x01_xuat_data_he.js` (JSON gốc giữ nguyên; kết quả trùng khớp trên 477 bộ).
- **Thiên kiêu:** bỏ 3 % ngẫu nhiên ở người thường; thêm vào nhóm «chức vụ tinh anh»: Đệ Tử Nội Môn / Độc Môn / Tám Túi, Tinh Nhuệ, Dũng Sĩ Dạ Hành / Cự Cốt, Kim Bài Bộ Đầu, Thần Bộ, Kỵ Binh Thiết Lân, Cẩm Y Lực Sĩ → 29 / 561 (5,2 %). Thân phận hoàng tộc / công tử chưa có NPC nào mang.
- **Bế quan lộ tin:** tin lan theo người; 50 % (tạm) có kẻ thù / kẻ tranh đoạt ở cùng nút hoặc nút kề tới quấy. Thắng thì xung quan tiếp; thua thì mất đan và một tháng, không mất tu vi (hậu quả khi thua là số tạm, thiết kế chưa ghi).
- **Sửa lỗi bước 3:** «phá quan mất 1 tháng» trước đây chỉ trừ tinh lực, không sang tháng.
- **Kình §4:** nhãn `kinh` trong dữ liệu (công pháp, tâm pháp, nguyên liệu); trong trận theo tâm pháp chính, vòng khắc +12 % / −8 %, Dương sát thương +5 % và hồi nội lực +10 %, Âm trạng thái xấu +10 %; bỏ khắc / hợp nguyên tố. Khi tu: cặp nghịch → hấp thụ ×0,85 (tạm), tẩu hoả, đột phá −10 %, tinh thần ≥ 1,2 ngưỡng còn nửa; cùng một kình → hấp thụ +10 % (NPC coi như không vận bộ nghịch, chỉ hưởng cộng hưởng). Nơi tu hợp theo kình. Thêm «Hỗn Nguyên Tâm Pháp» (rất hiếm, thượng phẩm, nấc 8–15, số tạm) điều hoà.
- **Còn chờ:** Thế của Cương / Nhu (bước 6); tư chất 10 nguyên tố vẫn là điều kiện học công pháp / tâm pháp (thiết kế bỏ nguyên tố nhưng chưa ghi tư chất thay thế); Hỗn Nguyên chưa có đường lấy riêng; nguyên liệu mới có nhãn kình, chưa có cơ chế dùng.

### 9e. Đã làm (2026-12-03): bước 5 — hành động cảnh thế lực (`ui/noi_canh.js`, `the_gioi/89`)
- Chọn một nơi trong văn phòng thế lực = đang đứng ở đó: nút có `ref` làm được thật. Trước đây cả nút đã có `ref` cũng không chạy vì địa điểm văn phòng không khớp loại.
- Nối thêm: sân tập (luyện binh khí, đứng tấn, bao cát, mai hoa thung, đấu tập), quyền cước / mộc nhân, hậu sơn (tu luyện, quán tưởng, chạy núi), dược phòng (ngâm thuốc), tàng kinh (đọc, mua, tham ngộ), nghỉ, nghe ngóng, mua dược / khoáng ở xưởng, lò chế tác và mua công thức.
- Quyền `chuc_vu` nay cần cấp chức vụ thật, `quen` cần là thành viên hoặc có người quen (trước tạm = thành viên).
- **Sửa lỗi bước 2:** đấu tập tăng chỉ số theo dòng «Đấu tập» §6 (trước tính như thực chiến và có thể ra điểm chỉ số sinh tử); bao cát tăng tư chất găng (trước tăng binh khí chủ tu).
- **Còn chưa có tác dụng** (thiếu cơ chế, không tự thêm): hỏi quy củ, đổi cống hiến, xin chỉ điểm / võ sư, vào nội môn, trận pháp, ký gửi đồ, gặp đồng môn, tế bái, đấu giá, áp tiêu, hàng lậu, hái thuốc ở dược viên, luyện đội hình, thuê phòng luyện, tỉ võ lôi đài… NPC không dùng cảnh này (họ có kế hoạch tháng riêng).

### 9f. Đã làm (2026-12-03): bước 6a — engine 5 Slot + Thế (`he/chien.js`, thay mô hình E)
Bước 6 chia ba (chốt với người dùng): **6a** engine + giao diện trận · **6b** dữ liệu binh khí (Chùy, Đoản binh, bỏ cung, ám khí thành vật phẩm) · **6c** hướng A / B + phần mở theo cảnh giới.
- **Đã chốt:** «đỡ» = đang vận khiên (chiêu phòng ngự trong Slot còn hiệu lực); số Slot tăng theo đại cảnh giới (tạm 2 / 3 / 3 / 4 / 5 / 5 / 6), giới hạn số bộ được vận giữ nguyên.
- **Lượt:** 0,9 s × nhịp binh khí ÷ (1 + 0,25·(AGI/F − 1)) (buff / chậm nhân thêm); mỗi lượt một hành động: quét Slot → đủ hồi chiêu (giây thật), đủ nội lực (cạn thì không ra), qua ngưỡng an toàn; không thì đánh thường (chiêu võ kĩ × 0,5, không bao giờ tự làm vỡ Thế).
- **Thế** theo §2: tối đa, đầu trận 70 %, hồi 4 %/s, gây ra / nhận, áp đảo ×1,5 mỗi đại cảnh giới, Cương +10 %, Nhu −10 %, khắc kình ±. Tạm: Thế gây ×0,6; chiêu gây = Thế binh khí × 1,5 × hệ số; tự tốn = (hệ số − 0,7) × 40, tối đa 45.
- **Vỡ Thế (tạm):** khựng 2 s (SPR, chênh đại; 1–4 s), chịu đòn không né, mất tối đa 35 % khí huyết một lần (+15 % mỗi đại; kém 2 đại trở lên không trần); trong lúc khựng Thế hồi nhanh dần tới 40 %, sau đó miễn vỡ 2 s.
- **Tâm pháp chủ động** chiếm Slot: loại phòng ngự = khiên Thế nhận −50 % (thượng phẩm trở lên −70 %); loại khác = buff + hồi 15 % Thế.
- **Binh khí §3:** sát thương, nhịp, Thế gây / tốn, đặc trưng của 7 loại (Chùy, Đoản binh chờ dữ liệu; Đoản binh gắn «chảy máu»). Cung, ám khí hiện tính như loại thường (bỏ ở 6b).
- **§2 khác:** sát thương chí mạng, xuyên giáp, kháng hiệu ứng theo chỉ số; chênh cảnh giới nay ảnh hưởng cả trúng / né / chí mạng.
- **Ngưỡng an toàn:** người chơi chọn 0 / 30 / 50 % (Chuẩn bị trận); NPC có tên theo tính cách; thú liều.
- **Số trận chỉnh theo nhịp mới (tạm):** khí huyết trận ×2 (nấc ≤ 4) / ×1,8; Chu Thiên 0,7 %/s.
- **Đo (60 trận mỗi ô, người đầy ngưỡng, so engine cũ):** nấc 3 vs 3 vừa 98 % (cũ 100), khó 88 (93), vs 4 vừa 52 (83); nấc 8 vs 8 vừa 98 (100, cũ hết giờ 56/60), vs 9 vừa 8 (12); nấc 12 khó 43 (20); trận 20–45 s, không còn hết giờ. Người mới (0,8·F, một quyền hạ tầng 1) vs nấc 2 dễ 20 % (cũ 10). Chênh giữa các binh khí còn lớn (chưa chỉnh).
- **Chưa:** NPC đánh NPC vẫn tính theo công thức cũ; Nộ; đổi Slot giữa trận.

### 9g. Đã làm (2026-12-03): bước 6b — dữ liệu binh khí (`ky_nang_*.json`, `cong_thuc.json`, `he/chien.js`, `he/che_tac.js`, `ui/tran_ui.js`)
- 7 loại: thêm `chuy`, `doan` (khung, tư chất, chỉ số chính/phụ; ván cũ được thêm tư chất 5–20); bỏ `cung`, `am_khi` khỏi loại binh khí.
- Võ kĩ: bỏ 2 bộ cung + 2 bộ ám khí; sinh 7 bộ Chùy (số lấy từ 7 bộ gậy, choáng 15 %) và 7 bộ Đoản binh (số từ quyền, chảy máu 20 %); «Thần Ma Trọng Phủ Quyết» sang Chùy. Tên và số **tạm**.
- Rèn: 5 công thức Cung → Chùy (giữ mã CT-R026–030), thêm 5 Chủy (CT-R065–069); 5 Phi Tiêu thành ám khí tiêu hao (5 cái / mẻ), thêm «Hoa Vũ Châm» (CT-R070, thay bộ Mãn Thiên Hoa Vũ).
- Ám khí trong trận: đặt vào Slot (Chuẩn bị trận), mỗi lần ra tốn 1 cái, không tốn nội lực, tốn ít Thế (3), Thế gây 7, hồi chiêu theo hệ số (Phi Tiêu ×0,8 · Hoa Vũ ×1,06, độc 20 %); không hưởng đặc trưng binh khí đang cầm; uy lực × màu × 0,6^(dải thiếu) như vũ khí rèn. **Tạm.**
- Nguồn ám khí: tự rèn, hoặc mua bó 5 ở tiệm rèn (dải 1–2, giá một cái = 0,4 × đan hồi HP cùng dải) — **tạm**.
- Chưa: NPC chưa dùng ám khí; hướng A/B và phần mở theo cảnh giới (6c).

### 9h. Đã làm (2026-12-03): bước 6c — hướng binh khí A/B, phần mở theo cảnh giới, hồi phục tháng (`he/chien.js`, `ui/tran_ui.js`, `he/chi_so.js`, `he/thang.js`)
- Hướng A/B (§3): mở khi tư chất loại đó ≥ 40, chọn ở Chuẩn bị trận, mỗi loại nhớ riêng (`S.bk_huong`); trong trận dùng hướng của loại võ kĩ đánh thường. 13 / 14 hướng có tác dụng.
- «Cầm nã: đỡ trúng thì trả 40 % Thế» = **phản lại địch** 40 % Thế vừa nhận khi đang vận khiên (**chốt người dùng 2026-12-03**). Cách hiểu khác (tạm): «Khoái kiếm» mất chuỗi khi đánh trượt; «Bá đao» tích 3 đòn trúng, đòn kế ×1,8; «Điểm huyệt» thêm 6 Thế (thang cảnh giới) mỗi trạng thái gắn được.
- **Chưa có tác dụng:** «Trường côn: quét thêm 1 địch» — trận mới một đối một. **Chốt người dùng 2026-12-03: giữ nguyên, chờ trận nhiều địch.**
- Mở theo nấc (§2), áp cả NPC: nấc 5 hồi nội lực trong trận 4 % / giây × (0,5 + 0,5·SPR/F) (dưới nấc 5 không hồi); nấc 12 kình lực +15 % Thế gây × STR/F; nấc 16 võ ý: địch hồi Thế chậm tới 50 % × SPR/F × tư chất binh khí/100 (NPC coi 0,7). Số **tạm**.
- Hồi phục (96 §5): thay hồi 4 % khí huyết / 8 % nội lực mỗi ngày (đầy sau một tháng) bằng **30 % / 50 % mỗi tháng**; đang bị thương còn một nửa. Nghỉ dưỡng, thuốc, Chu Thiên giữ nguyên. Tạm.
- Tư chất binh khí: giảm theo lần lặp trong tháng (trước chỉ chỉ số giảm); tham ngộ / nghe giảng khi đang chú tâm võ kĩ +1,5 cho loại đó.
- Đo (nấc 12, địch vừa, 60 trận mỗi ô, chỉ một võ kĩ): thắng không hướng 30–97 % tuỳ binh khí (Chùy thấp nhất, Đoản binh cao nhất); hướng thêm 0–18 điểm. Chênh binh khí lớn — chỉnh số để sau.
- Chưa: NPC chưa có hướng; Nộ; trận nhiều địch.

## 10. Còn cần chốt
1. Chia sức mạnh giữa **đột phá và luyện**: hiện tiểu ×1,09 + ×1,10, đại ×1,28 + ×1,25; khoảng vượt ≈ 3 % (tiểu) / 7,5 % (đại) của ngưỡng. Muốn rộng hơn thì cú nhảy khi đột phá nhỏ đi.
