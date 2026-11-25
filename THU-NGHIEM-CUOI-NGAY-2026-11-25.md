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
