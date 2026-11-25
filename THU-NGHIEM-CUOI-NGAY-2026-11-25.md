# Thử nghiệm cuối ngày — 2026-11-25

Mở: `http://localhost:8810/` (preview `demo`). Nếu thấy bản cũ: Ctrl+F5.
Thêm `?dev=1` nếu cần nút thử. Bot không ghi đè ô lưu của bạn.

## Những gì đã đổi hôm nay

| Phần | Thay đổi | File |
|---|---|---|
| P0 | Xuất dữ liệu thiết kế (cảnh giới, 364 kĩ năng, công thức, giá…) sang `data_he.js` | `tools/he/x01_xuat_data_he.js`, `demo/data_he.js` |
| P2 Thương tích | 3 bậc: bị thương −20%, trọng thương −30%, đại thương −50% chỉ số chiến đấu, mỗi bậc 7 ngày. Đại thương dính thêm: còn lại = max(7, còn lại + 3,5); > 30 ngày → chết ("Thân tử đạo tiêu", tải ô tự lưu được) | `demo/he/thuong.js` |
| Y quán (mới chỉnh) | Giá: 0,5% / 1,5% / 4% giá gốc dải (nấc 1: 5 / 15 / 40 bạc). Thời gian: bị thương 1 giờ, trọng thương 4 giờ, **đại thương = 1/5 số ngày còn lại, tối thiểu 1, tối đa 4 ngày** (làm tròn nửa ngày) | `demo/he/thuong.js`, `demo/ui/canh.js` |
| P1 Nhân vật | Chỉ số mới (thức hải, tốc độ, hội tâm, chính xác, né, xuyên giáp, hút máu); thể lực/tâm lực thấp → giảm công thủ. 19 tư chất, thợ rèn mạnh Rèn đúc/Hỏa. Hồ sơ có tab Chỉ số, Tư chất | `demo/he/nv.js`, `demo/ui/ngan_keo.js` |
| P3 Kĩ năng | Học: Công Pháp Các (thành), võ quán (trấn), thầy truyền ("Xin chỉ giáo"), cơ duyên. Vận theo thức hải (quá tải thì loãng). Tu luyện / Luyện tập / Nghe giảng lên tầng; nơi hợp nguyên tố ×1,5. Ngăn Kĩ năng phím **K** | `demo/he/ky_nang.js`, `demo/he/hanh_dong.js`, `demo/ui/he_ui.js` |
| Trưởng thôn (mới) | Ở **Nhà trưởng thôn** của mọi làng: "Xin bí kíp nhập môn". 4 cuốn nấc 1 hạ phẩm, nửa giá (25 bạc): 1 công pháp, 1 võ kĩ, 2 tâm pháp (luôn có 1 tâm pháp Vô hệ). Mỗi làng một bộ khác nhau | `demo/he/ky_nang.js` (`tanThu`, `giaNoi`), `demo/he/hanh_dong.js`, `demo/ui/he_ui.js` |
| Bot | `?bot=SEED` tự chơi; `bot_chay.html` chạy nhiều ván song song | `demo/bot.js`, `demo/bot_chay.html` |

Chưa làm: kĩ năng chủ động trong trận, tương sinh tương khắc (P4); đột phá thật + Sổ thiên cơ (P5); cửa hàng/kinh tế (P6)…

## Việc cần bạn tự thử (bot không đánh giá được)

### A. Đầu game ở làng
1. Ván mới → thợ rèn. Mở **Hồ sơ**: tab Chỉ số, Tư chất có đọc dễ không? Rèn đúc 40, Hỏa 30 hợp lý không?
2. Vào **Nhà trưởng thôn** → "Xin bí kíp nhập môn". Thấy 4 cuốn, giá 25 bạc. Cuốn nào tư chất không đủ phải ghi rõ lý do.
3. Mua 1 cuốn → phím **K**: thấy kĩ năng, bấm "Vận", xem thức hải còn bao nhiêu.
4. Mua thêm vài cuốn tới khi thức hải quá tải → dòng đỏ "quá tải: bị động còn x%".
5. Cảm nhận: 25 bạc so với tiền việc vặt có vừa không? Có muốn trưởng thôn **tặng 1 cuốn miễn phí** cho người mới không?

### B. Tu luyện
6. Ở nơi tu luyện: "Tu luyện" → % tầng tăng. Tu ở lò rèn với kĩ năng Hỏa có nhanh hơn không?
7. Chọn "Chú tâm tu luyện" một kĩ năng khác → lần tu sau có vào đúng kĩ năng đó không.
8. Lên 1 tầng: tư chất tương ứng có tăng không; chỉ số bị động có tăng (tab Chỉ số).

### C. Trấn, thành
9. Lên trấn có võ quán: "Võ học phổ thông" (hạ/trung phẩm), "Luyện tập (3 giờ)" tốn 25% thể lực.
10. Nói chuyện NPC võ nhân (võ sư, tiêu đầu, đệ tử…): có nút "Xin chỉ giáo". Chưa thân → lời từ chối có rõ không.
11. Thành có Công Pháp Các: danh sách bí tịch, giá theo màu (nấc 1: 50 / 75 / 125).

### D. Thương tích + y quán
12. Đánh thua để bị thương → chip thương tích trên khung, ghi "còn N ngày".
13. Y quán: bị thương 5 bạc/1 giờ, trọng thương 15 bạc/4 giờ, đại thương 40 bạc, nằm 1–4 ngày tuỳ còn lại.
14. Cảm nhận: đại thương có còn đáng sợ không, hay rẻ quá? Không chữa mà để tự khỏi 7 ngày có hợp lý không?

### E. Lỗi giao diện chung
15. Chữ "NaN", "undefined", nút bấm không phản hồi, ngăn kéo che mất nút.
16. Lưu, tải lại: kĩ năng, tầng, thương tích còn đúng.

## Bot đã kiểm (tự động)
- Khoảng 90 ván: 0 lỗi JS, 0 chữ NaN/undefined, 0 ảnh hỏng. Vài lần bot lặp ở sự kiện lặp lại (`__lap`) và bấm bản đồ liên tục: do bot chọn nút, chưa thấy là lỗi game — bạn để ý khi gặp sự kiện lặp lại xem có thoát ra được không.
- 8 ván sau khi sửa (60 ngày): 2 ván tự học được kĩ năng (có trưởng thôn ở làng).
- Kịch bản bấm: mua ở võ quán, luyện tập, xin chỉ giáo, mua ở trưởng thôn, y quán đại thương 3/7/12/20/40 ngày → nằm 1 / 1,5 / 2,5 / 4 / 4 ngày.
- Chạy lại: `http://localhost:8810/bot_chay.html?seed=1-8&kieu=khon&ngay=120&buoc=5000&ss=4`

## P4 — Chiến đấu theo công pháp (thêm chiều 2026-11-25)

Đặc tả cơ chế: `demo/he/chien_dac_ta.md`. Engine: `demo/he/chien.js` (hằng số tạm trong `CF`). Màn trận + ngăn Chuẩn bị trận: `demo/ui/tran_ui.js`. Mô phỏng: `node tools/he/x02_mo_phong_chien.js`.

**Cơ chế:** trận theo lượt (tốc độ quyết định ai đánh trước, đánh nhiều hơn); lượt đầu đánh thường, sau đó dùng kĩ năng **đang vận** theo thứ tự ưu tiên khi hết hồi chiêu và đủ nội công. Trúng/né theo chính xác–né tránh; chí mạng theo hội tâm × khí vận hai bên; sát thương theo tỉ lệ công/thủ (không còn "trừ thẳng" gây vách đá). Khắc hệ ×1,3, bị khắc ×0,8; bộ kĩ năng hợp hệ +4%/cặp, xung khắc −4%/cặp. Đủ 15 trạng thái xấu. Địch có bậc theo độ khó (thường / tinh anh / thủ lĩnh) và 1–4 kĩ năng của thế lực mình; yêu thú có đòn theo hệ. Thu liễm: không lấy mạng. 4 ô ngoại vật tự dùng thuốc khi máu dưới ngưỡng.

**Mô phỏng (500 trận/ô, độ khó vừa):**
| nấc | bộ kĩ năng | địch −1 | cùng nấc | +1 | +2 |
|---|---|---|---|---|---|
| 3 | không | 100 | 88 | 2 | 0 |
| 3 | 2 hạ phẩm | 100 | 99 | 24 | 0 |
| 3 | 4 trung/thượng | 100 | 100 | 82 | 1 |
| 6 | không | 97 | 35 | 2 | 0 |
| 6 | 2 hạ phẩm | 100 | 79 | 20 | 0 |
| 6 | 4 trung/thượng | 100 | 99 | 94 | 45 |
| 9 | 2 hạ phẩm | 97 | 72 | 21 | 1 |
| 9 | 4 trung/thượng | 100 | 100 | 100 | 99 |
Khắc hệ (bộ 2 hạ phẩm, cùng nấc): ta khắc 97–99%, trung tính 92–99%, bị khắc 67–85%.

**Cần bạn thử:**
17. Một trận trong sự kiện: thanh máu chạy dần từng lượt, có "⏭ Xem ngay kết quả". Đọc diễn biến có hiểu không (chí mạng 💥, "khắc hệ" xanh, "bị khắc hệ" đỏ, trạng thái "dính Thiêu đốt").
18. Ngăn Kĩ năng (K) → "⚔ Chuẩn bị trận": đổi thứ tự kĩ năng ↑↓, bật thu liễm, chọn thuốc cho 4 ô, ngưỡng 25/35/50%. Đánh lại xem thứ tự có đổi đòn ra trước không; thuốc có bị trừ trong túi không.
19. Học 1 kĩ năng ở trưởng thôn rồi đánh: có thấy dễ hơn đánh tay không rõ rệt không.
20. Đánh NPC ("Đấu") và yêu thú ở vùng hoang: tên đòn của địch có hợp không.

**Chưa có:** tạm dừng giữa trận để đổi kĩ năng (trận vẫn tự diễn, chỉ chỉnh trước trận); vật hộ thân (P6); kĩ năng bản thân chưa có tác dụng "kháng trạng thái".

## Mở khoá đại cảnh giới (M1–M2) + đột phá thật (P5) — thêm tối 2026-11-25
Đặc tả: `demo/he/dot_pha_dac_ta.md`; kế hoạch: `KE-HOACH-MO-KHOA-DAI-CANH-GIOI.md`. Code: `demo/he/mo_khoa.js`, `demo/he/dot_pha.js` (+ sửa ky_nang, chien, ngan_keo, he_ui, tran_ui, khung).

**Đã có:**
- Ô kĩ năng theo đại cảnh giới (Ngoại Luyện: 3 võ kĩ + 3 ngoại công; Nội Tức thêm 2 công pháp + 1 tâm pháp; Thông Mạch 4/3/3/3). Ngăn Kĩ năng hiện số ô, nút Vận khoá kèm lý do.
- Công pháp và tâm pháp (trừ tâm pháp Vô từ nấc 4) không học được trước Nội Tức; ngoại công cần Ngoại Luyện. Trưởng thôn: 3 võ kĩ + 1 ngoại công.
- Trước Nội Tức không có nội lực (ẩn thanh, chiêu không tốn nội công). Từ Nội Tức: thiếu nội công vẫn ra chiêu, uy lực giảm (tối thiểu 30%), không gây trạng thái.
- Tẩu hoả nhập ma: tu luyện khi tâm pháp và công pháp đang vận khắc hệ → 6% bị trọng thương.
- Đột phá: tích luỹ 100 (tu luyện, luyện tập, nghe giảng, thắng trận; đúng nơi nhanh ×1,5) → chip "⚡ Có thể đột phá" → Hồ sơ tab **Cảnh giới** → chọn đan → tỉ lệ → thử (4 giờ). Thất bại: mất tích luỹ + bị thương (nấc kế ≤ 4) hoặc trọng thương.
- Sổ thiên cơ tab **Đạo tu**: mơ hồ → rõ dần khi xin chỉ giáo, nói chuyện với cao nhân, mua tin, mô phỏng ≥ 7 ngày.
- Mua thuốc đột phá ở dược phòng / y quán (★ là món hợp nấc kế).
- Tĩnh toạ (Tu luyện) 30% +1 tư chất Vô — để luôn có đường học tâm pháp Vô trước khi lên Nội Tức.
- Nút "Đột phá thử" chỉ còn khi URL có `?dev=1`.

**Cần bạn thử:**
21. Ván mới: Hồ sơ → tab Cảnh giới: đọc có hiểu đã mở / sắp mở không.
22. Trưởng thôn: thử mua ngoại công; nếu tư chất Vô < 10, tu luyện vài lần rồi thử lại.
23. Tích luỹ tới 100 (tu luyện ở võ quán khi sắp lên Luyện Cốt nhanh hơn), bấm chip ⚡, đột phá. Có thấy chậm/nhanh quá không?
24. Sổ thiên cơ → Đạo tu trước và sau khi "Xin chỉ giáo", mua tin: lời gợi ý rõ dần có hợp không.
25. Lên nấc 4: học tâm pháp Vô (Tụ Khí Quyết…), đột phá lên Nội Tức: thanh nội công hiện ra, mở ô công pháp/tâm pháp, log "Mở khoá: …".
