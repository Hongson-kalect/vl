# Đặc tả engine chiến đấu (5 Slot, GCD, Nội lực, Thế, Break, Safety Threshold) và phân tích độ hợp — 2026-12-02

> **[NGUỒN: người dùng gửi; PHÂN TÍCH: đề xuất; CHƯA làm code, CHƯA chốt số]** Thay ghi chú "Thế chưa có đặc tả" ở the_gioi/95 §8. Nối: Phase 3 luồng mới (bước 9–12), the_gioi/95 (chỉ số, binh khí), mô hình E (`demo/he/chien_dac_ta.md`, memory 2026-11-25), the_gioi/91 (tháng; nội lực ≠ tâm lực).

## 1. Đặc tả người dùng gửi (tóm tắt trung thực)
**Kiến trúc:** 2D tĩnh đối đầu, không di chuyển cự ly; **auto-battler** hoàn toàn theo thứ tự chuẩn bị trước trận. **GCD** chung 0,8–1,0 s giữa mỗi hành động. **5 Slot kĩ năng** theo thứ tự ưu tiên trái → phải; mỗi lượt GCD AI quét Slot 1 → 5.
**Tài nguyên:**
- **Nội lực**: nhiên liệu cố định mỗi chiêu; cạn thì không thi triển chiêu đó; không liên quan thăng bằng.
- **Thế** (stance / balance, 0–100, **bắt đầu 70**): quản nhịp, "phanh an toàn" chống spam chiêu mạnh, thước đo gây **Break**.
  - *Chủ động tiêu hao* `skill.stance_cost`: chiêu nhẹ ≈ 0, chiêu nặng 30–50.
  - *Bị động*: ngang cảnh giới, **Thế tiêu để ra đòn < Thế gây cho địch khi trúng** (vd tự tốn 10, địch mất 25) → ép đan xen phòng ngự / hồi Thế. Chênh cảnh giới: Thế gây ra × `Hệ_số_áp_đảo` (kẻ trên cơ đánh văng Thế kẻ dưới trong 1–2 đòn).
  - *Hồi / phòng ngự Thế*: hồi tự nhiên nhỏ giữa các GCD khi dùng chiêu nhẹ hoặc không bị dồn; kĩ năng phòng ngự / buff / cường hoá làm "khiên giảm xóc" (giảm −50 / −70 % Thế nhận hoặc hồi tức thì).
  - *Break / Stagger* khi Thế = 0: choáng **N giây** (mất lượt), đối phương xả sát thương không kháng cự. **Sau Break chỉ hồi Thế bằng nội tại, theo scale tăng dần từ 0 → n; không bị gục đến chết trừ khi yếu hơn quá nhiều.**
**AI quét lượt:** cho mỗi Slot i: đủ `cooldown <= 0`, đủ `mana_cost`, và **Ngưỡng An Toàn** (chiêu có `stance_cost`): `Du_thu_the = Thế_hiện − stance_cost ≥ SAFETY_THRESHOLD` (mặc định 30, theo build) mới ra; nếu không bỏ qua ô, quét tiếp; hết 5 ô không được thì **Đánh thường**.
**Phân hoá lối chơi:** *Liều lĩnh* (ngưỡng 0–thấp, dồn chiêu sát thương, chấp nhận tự sập) · *Thận trọng / bền bỉ* (ngưỡng ~50, giữ Thế > 60, đan phòng ngự và hồi) · *Phản kích / phá Thế* (kĩ năng Phá Thế cao + buff giảm Thế nhận, chờ địch dốc sức rồi sập Thế). **Bước 2 & 3 (áp lực thế lực, kỳ ngộ):** lúc đó mới đưa **Nộ** và **khắc chế hệ** vào (khớp hướng A: hoãn nguyên tố).

## 2. Phân tích: hợp với game không?
**Kết luận: hợp, nên dùng — như nâng cấp / thay mô hình E**, với vài điều chỉnh và quyết định ở §3.
### Điểm hợp
1. **Auto-battler tĩnh hợp phần còn lại của game**: bản đồ + point & click, trận ngắn, không di chuyển; dùng lại được cho **mô phỏng NPC / Sổ thiên cơ** và **bot kiểm** (xác định, dễ gieo hạt, rẻ: ~40–60 lượt GCD mỗi trận). Hợp thời gian theo tháng (trận không kéo dài giờ).
2. **Quyết định nằm ở bước chuẩn bị**, đúng lối sandbox tu luyện: sắp 5 Slot + chọn ngưỡng = "build". Thay thế mô hình E ("thứ tự ô không có ý nghĩa", "tạm dừng → đổi bộ chưa làm"): không cần tạm dừng giữa trận.
3. **Thế + Break + Ngưỡng an toàn tạo nhịp và đối kháng** mà không cần di chuyển / cự ly: một thanh dễ đọc, ba trường phái rõ. **Ngưỡng an toàn = hồ sơ rủi ro**: nối được **tính cách NPC** (the_gioi/75: liều lĩnh / thận trọng) — NPC cùng luật người chơi.
4. **Khớp binh khí (the_gioi/95 §6)**: quyền / gậy phá Thế (Stagger / Break), đao dồn Thế rồi chém, kiếm Parry → Counter đổi Thế, thương / cung gây Thế từ xa. Mỗi binh khí chỉ cần vài tham số `stance_cost`, `stance_damage`, không cần cặp khắc.
5. **Khớp chỉ số (the_gioi/95 §8)**: PER (đọc sơ hở) ↑ Thế gây ra; SPR (kháng áp lực) ↓ Thế nhận; STR (phá phòng thủ) ↑ phá Thế; AGI giảm cooldown / phản ứng. **Nội lực ≠ tâm lực tháng** đúng như đã chốt.
6. **Hệ số áp đảo** khớp triết lí "đại cảnh giới là bước nhảy, vượt đại cảnh giới rất khó" (chien-dau-hai-truc): kẻ trên cơ sập Thế kẻ dưới trong 1–2 đòn, **nhưng Break không gây chết** (hồi theo scale 0 → n) → giữ cảm giác "yếu quá thì thua, còn lại thì giằng co".
7. **Thẩm mĩ**: hình chiến đấu 1 pose + FX (the_gioi/74) hợp: Break chỉ cần hiệu ứng choáng / khựng, thanh Thế là một thanh HUD.
8. **Hoãn Nộ và khắc chế hệ** đúng hướng A, tránh quá tải sớm.

### Rủi ro / điểm cần cẩn thận
1. **Xung đột có chủ ý với mô hình E đã chốt (2026-11-25)**: E dùng nhịp thực ~0,2 s, đánh thường chạy song song, công pháp hồi chiêu riêng tự ra, **bỏ liên chiêu**. Spec mới: mỗi GCD (0,8–1,0 s) **một hành động**, đánh thường chỉ là dự phòng. → **Phải chọn: spec mới thay E.** Hệ quả: trận ít hành động hơn (nhịp dồn dập kiểu 0,8–1,0 s), phải **chỉnh lại khí huyết trận** (`CF.hpTran` đã chỉnh cho ~25–30 s) và bảng số công pháp.
2. **Ba lớp chặn (cooldown + GCD + Thế) + nội lực** dễ rối: cần hiển thị rõ (icon hồi chiêu, thanh Thế, thanh nội lực) và lý do "ô bị bỏ qua" (vi phạm ngưỡng / thiếu nội lực / đang hồi).
3. **Cân bằng Thế**: quy tắc "tự tốn < gây cho địch" làm người ra đòn luôn có lợi → nếu cả hai cùng đánh, **ai trúng trước thắng** (rủi ro may rủi cao, trận ngắn). Cần phương trình cân bằng giữa **hồi Thế tự nhiên**, **chiêu phòng ngự**, **tốc độ GCD**, **sát thương Thế**; kiểm bằng mô phỏng (phân phối thời điểm Break, tỉ lệ ai Break trước, độ dài trận) trước khi vẽ giao diện.
4. **Snowball khi Break**: choáng N giây = mất lượt + địch xả hết. Giảm bằng: **Thế sàn sau Break**, **miễn Break ngắn sau khi tỉnh**, **trần sát thương một lần Break** (% HP, tăng theo chênh cảnh giới), thời gian choáng co theo SPR. Đã có ý "hồi dần 0 → n, không gục chết" — cần chốt công thức.
5. **5 Slot vs loại kĩ năng đã có** (the_gioi/25): võ kĩ / công pháp / tâm pháp / ngoại công. Câu hỏi: **tâm pháp (buff, phòng ngự)** có chiếm Slot không? Spec ngụ ý **có** ("kĩ năng phòng ngự / buff / cường hoá làm khiên") → đánh đổi giữa tấn công và phòng ngự **chính là** chiều sâu build; nhưng mâu thuẫn "tâm pháp không chiếm ô công pháp" của E. **Đánh thường** có giữ identity "1 võ kĩ = đánh thường" của binh khí không (vì chỉ dự phòng).
6. **Quy mô nội dung**: mỗi kĩ năng cần `stance_cost`, `stance_damage`, `mana_cost`, `cooldown` (+ cờ phòng ngự / hồi Thế); ~hàng trăm kĩ năng trong dữ liệu hiện có (`ky_nang_the_luc.json` 244 KB) cần gán hệ số — cần **công thức sinh** từ hệ số sát thương hiện có, không gán tay.
7. **Hiệu năng NPC**: một trận rẻ, nhưng NPC đánh nhau nhiều mỗi tháng → cần **bản tính nhanh** (công thức, không quét GCD) cho xa người chơi; engine đầy đủ chỉ cho trận người chơi và NPC gần.
8. **Điểm mù**: trạng thái xấu / DoT / hút máu / xuyên giáp (hiện có trong `chien.js`) đặt ở đâu trong lượt GCD; **Cooldown theo GCD hay theo giây**; **Hồi nội lực** trong trận (QIR) — cần chốt.

## 3. Cần chốt trước khi làm bước 9–10
1. **Spec này thay mô hình E** (nhịp GCD 0,8–1,0 s, một hành động / lượt, bỏ đánh thường song song)? *(đề xuất: có.)*
2. **Tâm pháp / buff / phòng ngự có chiếm Slot?** *(đề xuất: có phòng ngự và buff hồi Thế; tâm pháp bị động thuần vẫn ngoài Slot.)*
3. **Công thức Thế**: khoảng `stance_cost` theo nhóm chiêu; `stance_damage` theo hệ số sát thương và binh khí; hồi tự nhiên mỗi GCD; giảm −50 / −70 % cho kĩ năng phòng ngự; `Hệ_số_áp_đảo` theo chênh cảnh giới (đại / tiểu).
4. **Break**: thời gian choáng N (theo SPR / chênh cảnh giới), **Thế sàn sau Break**, miễn Break ngắn, **trần sát thương một lần Break**, công thức hồi 0 → n.
5. **Ngưỡng an toàn**: người chơi chọn (thanh trượt / 3 mẫu), NPC theo tính cách; có cho đổi giữa trận (không — auto)?
6. **Cooldown**: theo GCD hay theo giây thực; **Nội lực hồi trong trận** (QIR) thế nào.
7. **Đánh thường dự phòng**: chiêu nào (võ kĩ của binh khí đang cầm) và có tiêu Thế / nội lực không.
8. **Can thiệp / Nộ / khắc chế hệ**: giữ cho bước 11 (đúng ý người dùng).

## 4. Cách kiểm (đề xuất)
Mô phỏng trước, vẽ sau: dùng/ mở rộng `tools/he/x02_mo_phong_chien.js` thành bản **GCD + Slot + Thế** (cùng hạt) để đo: độ dài trận; phân phối thời điểm Break; tỉ lệ ai Break trước theo cặp binh khí và theo chênh cảnh giới; xác suất gục (phải ≈ 0 khi chênh vừa); ma trận 7×7 binh khí (40–60 %); 3 trường phái (liều lĩnh / thận trọng / phản kích) có đối đầu hợp lí không. Ghi bảng số tạm vào `CF`.

## 5. Đã chốt / trả lời 2026-12-02 (ghi chép, chưa code)
- **5 Slot không cố định cứng** (có thể đổi, tăng dần); Slot chỉ chứa **kĩ năng chủ động**; phòng ngự / buff / hệ có chỗ trong Slot. Spec này **thay mô hình E**.
- **Thế**: Thế tự tốn là cố định, **giảm được bằng buff**; Thế gây cho địch tính **trước** khi trừ (phòng thủ địch / công pháp / buff) → đa dạng build, tạo khắc chế. Công thức cần **thử nghiệm** (tạm: hệ số từ chỉ số cơ bản + hệ số công pháp, hoặc scale để trận kết thúc ~5–10 đòn).
- **Cooldown theo giây thực**. Nội lực và HP **hồi theo % trong trận** hoặc nhờ đan / kĩ năng nguồn khác; **sang tháng không bị thương: hồi ≈30% HP, ≈50% nội lực (tạm)**.
- **Đánh thường** phụ thuộc võ kĩ + binh khí, không tốn nội lực, tốn Thế theo loại binh khí (thử nghiệm). **Nộ** làm sau; ngoài tuyệt kỹ sẽ có kĩ năng tiêu Nộ.

## 6. Đã vào code (2026-12-03)
Xem the_gioi/105 §9f (phần 6a: engine 5 Slot + Thế + Break + ngưỡng an toàn).
