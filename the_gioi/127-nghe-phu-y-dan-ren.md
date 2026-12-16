# 127 — Nghề phụ: y sư, đan sư, thợ rèn (bàn 2026-12-15, CHƯA CODE)

Liên quan: `126` (NPC sống, C1/N6 chữa thương), `than_phan.js` (thân phận), tài nguyên / thương đoàn / mỏ (memory "tài nguyên thương đoàn", the_gioi/97-98), "người chơi xuất thân tệ, đi lên bằng hệ thống".

## 1. Hiện trạng (kiểm 2026-12-15)
- `y_gia` chỉ là nhãn thân phận gán lúc sinh NPC (~16/200), không học, không lên bậc, không ai thành thầy về sau. Đan sư / thợ rèn tương tự (nhãn `thu_cong`…).
- Sức chữa (`chua_thuong.js`): nấc võ + 2 nếu `y_gia` + tính cách. Không có kĩ năng nghề riêng.
- Người chơi: chỉ có hành động "Chữa thương" cho mình ở y quán; nhân vật "Thầy lang / Thợ rèn làng" mở đầu có sẵn nhưng nghề chưa có cơ chế.

## 2. Nguyên tắc đã chốt (người dùng, 2026-12-15)
1. **Tư chất nghề cho MỌI người theo phân phối**, không chỉ định vài NPC được ưu ái. Tư chất ≠ kĩ năng: chỉ quyết định **tốc độ học**.
2. **Tự giới hạn số người làm nghề bằng quyền lợi thực sự**, không trần cứng: lượng đơn có hạn (ca thương, đơn đan, mẻ rèn mỗi nút mỗi tháng), thợ đông thì thu nhập giảm → bỏ nghề / đổi nút.
3. **Học lâu, tuỳ tư chất.** Học cần thầy (số thầy và suất học trò có hạn).
4. **Nghề phụ không làm chậm tiến độ học võ** — chi phí chỉ là **thời gian, công sức, và mai một** (bỏ lâu thì kĩ năng tụt). Chữa sai / luyện hỏng / rèn hỏng tốn nguyên liệu và tiếng tăm.
5. **Nghề phụ luôn là nghề có lợi** (nguồn bạc / ơn / quan hệ), không phải gánh nặng.
6. Người chơi dùng **cùng cơ chế**; tư chất nghề người chơi thấp (khớp "xuất thân tệ, đi lên bằng hệ thống"), Sổ thiên cơ / cơ duyên bù.
7. **Thân phận thế lực làm sâu hơn** (xem §5).

## 3. Mô hình đề xuất
- **Tư chất nghề** `p.tc = {y, dan, ren}` 0–1, sinh một lần từ gia thế (cha mẹ làm nghề), tính cách (tinh mắt, cẩn thận, kiên nhẫn), thân phận. Phân phối lệch: đa số < 0,3, ~10 % ≥ 0,7.
- **Kĩ năng nghề** `p.ng = {y, dan, ren}` thang bậc (tạm 0–9). Điểm kinh nghiệm theo tháng = giờ dành cho nghề × (0,4 + tư chất) × (có thầy ? 1,5 : 1); ca thành công thêm điểm, ca hỏng không.
- **Giờ nghề tách khỏi giờ tu luyện** (đúng chốt 4): không trừ tiến độ võ nhưng có trần giờ/tháng (tạm 8 giờ) để một người không làm cả ba nghề tối đa.
- **Mai một:** mỗi tháng không hành nghề trừ một phần điểm kinh nghiệm, không tụt dưới nền đã "ngấm" (một nửa bậc cao nhất từng đạt).
- **Thành thầy:** bậc ≥ 4 mới được nhận nghề (`y_gia` / `dan_su` / `tho_ren` thành thân phận động, không còn là nhãn sinh sẵn), bậc ≥ 6 mới nhận học trò (tối đa 2–3/người).
- **Cầu:** mỗi nút mỗi tháng sinh số ca / đơn theo dân số, chiến sự, mỏ, nhu cầu đột phá; thầy ở nút chia nhau theo uy tín (bậc, tiếng, giá). Số thợ vượt cầu → thu nhập giảm dưới mức làm thuê → rời nghề (tự cân bằng).
- **Lợi:** thu nhập nghề ≈ 1,3–1,6× làm thuê khi cầu đủ; thêm ơn (chữa người), tiếng, mối với thế lực; đan sư đỡ chi mua đan khi đột phá; thợ rèn đỡ mua binh khí / làm đồ cho đệ tử.
- **Rủi ro:** nguyên liệu (dược liệu, quặng) theo vùng / mỏ; chữa sai nặng thêm; luyện hỏng mất nguyên liệu; chữa kẻ thù của thế lực mình → xung đột thân phận.

## 4. Móc vào cái đã có
- `chua_thuong.js` (N6): thay `suc(h)` = kĩ năng y thay vì nấc + 2; học trò = người bị thương trả giá thấp để "thử"; thầy giỏi chữa được bậc 3.
- `NHO` (nhờ giúp): thêm loại việc `chua`, `dan` (nhờ luyện đan), `ren` (đặt rèn) với 3 đường nhờ / trả phí / treo bảng.
- N9 (hộ đạo, cho đồ đột phá) dùng đan sư NPC làm nguồn đan thật; N4 (chậu tiêu) thêm mua đan / binh khí.
- `DCH`: thầy đi tới nút có cầu; học trò đi tìm thầy.

## 5. Thân phận thế lực sâu hơn
Mỗi thế lực có hồ sơ nghề: nghề chính / nghề được khuyến khích / nghề cấm; bậc trong hội nghề; đặc quyền (dùng lò công, thu mua dược liệu, danh); nghĩa vụ (hội thầy thuốc chữa người của bên mình trước; đan minh bán đan cho thế lực đồng minh giá thấp). Nghề phụ thành **một trục thân phận thứ hai** cạnh chức vụ võ; xung đột giữa hai trục (chữa kẻ thù) là nguồn chuyện. Làm sâu trước **Vạn Thảo Đan Minh** (nối được y + đan), sau đó nhóm rèn.

## 6. Còn bàn / chưa chốt
- Số giờ nghề tối đa mỗi tháng, và công sức = tâm lực hay riêng.
- Công thức thu nhập cụ thể so với làm thuê; trần tiếng tăm.
- Bậc 0–9 có khớp hệ nấc / phẩm vật phẩm hiện có không (đan phẩm, binh khí phẩm).
- Người chơi: cách vào nghề (gặp thầy / sách / cơ duyên), giao diện thợ.
- Thứ tự làm: sau N7–N13 của `126`; nên làm cùng N4 (chậu tiêu) và N9 để đan / rèn có người mua.

## 7. ĐÃ LÀM (2026-12-16): `demo/he/nghe_phu.js` (`?nghe=0` tắt)
Người dùng chốt: 5 bậc theo dải; thợ chỉ kiếm bạc từ khách thật; thêm binh khí NPC; người chơi học thầy hoặc tự làm.
- Bậc 3 nhận nghề, bậc 4 nhận ≤ 3 học trò. Tư chất lệch thấp; người tư chất ≥ 0,75 hoặc chức danh đúng nghề khởi đầu bậc 3–4 (lúc đầu: y 29, đan 20, rèn 19 người / 156). Mai một không dưới nửa mức cao nhất.
- Y: sức chữa theo bậc (thay nấc + 2 của y gia). Đan: nhờ luyện cần thợ bậc ≥ 3 và ≥ dải. Rèn: `p.vk = {d, ben}` cộng tối đa +15 % sức, mòn 36 tháng tụt một dải; khách trả thợ, thợ mua khoáng từ kho nút ≤ 3 bước.
- Người chơi: tab Đạo tu "Nghề phụ" (2 lượt / tháng, 30 tinh lực); trò chuyện: xin học, chữa thương, rèn binh khí, luyện đan đột phá cho NPC.
- Đo 3 hạt × 24 tháng: học y 117 / đan 99 / rèn 93, tốt nghiệp 186; rèn 589 đơn, thiếu khoáng 928, không có thợ 685, thiếu bạc 924 lượt; luyện đan thuê 100; chết vì thương 0; không lỗi, tất định, lưu/nạp đạt, 104 KB. Số tạm.
- Chưa: §5 thân phận thế lực cho nghề (bàn cùng N12).
