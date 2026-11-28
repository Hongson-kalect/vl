# Kết nghĩa / bái sư / đạo lữ, danh vọng → uy tín, người chơi đăng nhiệm vụ (bước 4c) — ĐỀ XUẤT 2026-11-28

> **ĐÃ DUYỆT + ĐÃ CODE 2026-11-28** (`demo/he/nhan_mach.js`): §1 duyệt nhưng **bỏ tiếp tế**, thay bằng **xin bạc** do người chơi chủ động (chờ nhiều nấc: từ chối → cho ít + giảm hảo cảm → cho đủ + giảm hảo cảm → cho đủ; xin ít hơn mức định thì chờ ngắn hơn; đề xuất vượt mức → chấp nhận / mất hảo cảm + cho đúng mức / mất hảo cảm + từ chối theo tỉ lệ vượt); §2 duyệt; §3 dời sau.

> Nguồn: A#55 (bản cũ `game/engine.js` `ket_nghia` / `bai_su` / `thinh_giao` / `ket_duyen`, `thiet-ke.md` Vòng 4), `the_gioi/80` A2 (tầng quan hệ; "kết nghĩa, bái sư, đạo lữ → thẳng tầng 4") và B4 (danh vọng: để sau), `20` §2 (uy tín), `40` §3 kiểu A + §5 (người chơi đăng yêu cầu).
> **[CŨ]** = luật bản cũ, chỉ đổi sang tầng / thang tiền demo; **[ĐX]** = cơ chế tôi đề xuất (chưa có trong thiết kế). Số tạm.

## 1. Kết nghĩa, bái sư, đạo lữ — [CŨ] áp vào tầng quan hệ (80 A2)
| Hành động | Điều kiện | Lễ | Kết quả |
|---|---|---|---|
| **Kết nghĩa kim lan** | NPC đã ở tầng ≥ 2 "bạn" (bản cũ: hảo hữu 55), hảo cảm ≥ 70, chưa kết nghĩa với người đó | 1 ngày công (≈ 40 bạc dải 1, theo dải) | lên **tầng 4 (tri kỷ)**, `p.qhR = 'ket_nghia'`, ân nghĩa +20 |
| **Bái sư** | chưa có sư phụ; NPC hơn bạn ≥ 1 đại cảnh giới (bản cũ: "hơn bạn đủ để làm thầy"); hảo cảm ≥ 50; là thầy được (KN.laThay) | 1,5 ngày công | tầng 4 (thầy trò), `qhR = 'su_phu'` |
| **Kết đạo lữ** | hảo cảm ≥ 70, **mị lực ≥ 50**, chưa có đạo lữ, NPC chưa có đạo lữ | 2,5 ngày công (sính lễ) | tầng 4, `qhR = 'dao_lu'` |
- Ba luật của nhân mạch (bản cũ) [CŨ]: **trả thù** — người kết nghĩa / thầy / đạo lữ bị giết thì họ thù kẻ giết như "bạn thân" (đã có G5.8 `banCua`: gộp vào); **tiếp tế** — mỗi 10 ngày, mỗi người kết nghĩa / đạo lữ / sư phụ còn sống gửi bạn một ít bạc (bản cũ: "người thân/bạn" — ĐX: 0,5 ngày công / người, chỉ khi bạn nghèo hơn họ); **truyền công pháp** — thầy trò.
- **Thỉnh giáo sư phụ** [CŨ]: mỗi 5 ngày một lần, tới nơi thầy đang ở: cơ hội học một công pháp thầy có (cùng luật thầy truyền 36 §2.3: thầy không mất sách vì là truyền dạy riêng — ĐX), không thì được chỉ điểm (+thuần thục công pháp đang tu). Miễn học phí luyện võ / nghe giảng ở nơi thầy.
- **Đạo lữ: tu luyện +10%** [CŨ] khi ở cùng nút với đạo lữ (ĐX: "cùng nút" để có ý nghĩa đi lại).
- Phản bội (80 A5) áp như mọi mối: ra tay với người kết nghĩa / thầy / đạo lữ → tụt tầng, mất `qhR`, oán.

## 2. Danh vọng → uy tín thăng cấp — [ĐX]
- Khi xét thăng cấp trong thế lực (4a), **uy tín hiệu dụng = uy tín + min(25% ngưỡng bước, danh vọng × 0,5)**, chỉ khi danh tiếng của bạn với thế lực đó ≥ 0 (người ta biết tiếng tốt / trung tính). Ví dụ "nổi danh một vùng" (danh vọng 30) bù được 15 uy tín.
- Lý do giới hạn 25%: nổi tiếng giúp được tiến cử nhưng vẫn phải làm việc cho thế lực.

## 3. Người chơi đăng nhiệm vụ — [ĐX: để sau]
- 40 §3 kiểu A (nhờ cứu đồng đội) và §5 (rủ cùng thảo phạt) cần **NPC tự nhận việc trên bảng** (40 §0 "NPC cùng luật") — demo chưa có. Đề xuất làm cùng NPC nhận việc + loại 3 / 5 (sau bước 6 hoặc khi làm lại bảng nhiệm vụ), không làm trong 4c.

## 4. Câu cần duyệt
1. Luật §1 (theo bản cũ + tầng) có giữ không; đạo lữ có giới hạn gì thêm không.
2. §2 công thức danh vọng → uy tín.
3. §3 dời đăng nhiệm vụ.
