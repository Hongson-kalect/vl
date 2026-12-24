# Ghi 6.11c — trò M4 «Nối điểm màu», M5 «Đánh tan hạt» (the_gioi/185 §3.3) — 2026-12-24

Nền: nhánh khung `worktree-agent-aa84f25ef317b18a3` (khung vuông). Không sửa khung.

## Dòng cho `CO-CHE-GAME.md`

- **M4, M5** (`he/tro/m4.js`, `he/tro/m5.js`, `ui/tro/m4.js`, `ui/tro/m5.js`; mẫu lưới sinh bằng `tools/he/x34_sinh_luoi_m4.js` vào `thu_thach.json`): M4 nối năm cặp ngũ hành trên lưới 5×5 (phá quan 15→16: 6×6), dùng ở ngưỡng thanh phá quan nấc 12–15 và phá quan 15→16; 14 điểm mỗi cặp, phủ kín +30, xoá vẽ lại −5; gợi ý 0 / 1 / 2 đường theo hệ số vùng, giờ nhân hệ số. M5 ở ngưỡng thường nấc 16–18: chạm nửa màn để tan hạt tạp, 15 s, 100 − % hạt lọt − 5 mỗi lần trượt; độ chắc lớn thì hạt chậm hơn.

## Test case (cho `test_case/tu_hanh.md`)

| Làm gì | Mong đợi | Kiểm |
|---|---|---|
| M4: nối đủ năm cặp, phủ kín | độ khớp 100, bài dừng ngay | ✅ Node; ⬜ trình duyệt |
| M4: nối đủ năm cặp, còn ô trống | 70 = Đạt | ◐ công thức; ⬜ trình duyệt |
| M4: chạm lại điểm của đường đã vẽ | xoá đường, −5 | ✅ Node |
| M4: lùi ngón trong nét; nhấc rồi vẽ tiếp từ ô cuối | không bị trừ | ✅ Node |
| M4: vẽ đè đường khác, đi qua điểm khác hành | bị chặn | ✅ Node (bừa 300 bài) |
| M4: độ chắc thấp / vừa / cao | 0 / 1 / 2 đường vẽ sẵn, giờ 12 / 15,4 / 20 s | ✅ Node |
| M5: chạm nửa có hạt tạp / nửa trống | tan hạt gần giữa nhất / −5 | ✅ Node; ⬜ trình duyệt |
| M5: không chạm; chạm liên tục | Hỏng | ✅ Node |
| M4, M5 trên điện thoại một ngón | kéo không cuộn trang | ⬜ |

## Số tạm (`thu_thach.json`, mục `tro`)

- M4: giờ 15 s (5×5), 18 s (6×6), trần 20 s; mốc gợi ý 0,9 / 1,1; 12 + 8 + 2 mẫu.
- M5: bay 1,5 s × hệ số; hạt tạp 10 / 12 / 14 (nấc 16 / 17 / 18), đi chùm 2 (cách 0,22 s); 14 hạt lành.

## Chỗ tự quyết (đặc tả không nói rõ)

- «Một đoạn vẽ sẵn» = trọn đường của một cặp, chọn ngẫu nhiên, tính 14 điểm và không xoá được. Nên ở độ chắc cao, chỉ cần nối thêm 3 cặp là 70.
- Mỗi lần bỏ một nét dài ≥ 2 ô (chạm lại điểm đầu, hoặc chạm giữa đường để cắt) tính một lần xoá.
- M5 hạt tạp đi chùm 2: để từng hạt thì chạm theo nhịp đều được điểm cao.
- M5 chạy đủ 15 s dù hạt tạp cuối đã tan.

## Cần nhìn bằng mắt

1. M4: lưới chiếm trọn khung, chữ «Sẵn sàng…» / «Độ khớp» đè hàng ô trên cùng.
2. M4: năm màu + hình (vuông, tam giác, tròn, thoi, lục giác) + chữ hành có dễ phân biệt; kéo ngón thật có bám đường không.
3. M4: ngón che ô đang vẽ; giờ 12 s ở độ chắc 0,5 có quá gấp.
4. M5: tốc độ hạt, hai hạt trong chùm có chồng nhau khó đếm; loé nửa màn khi chạm.
5. M4 chơi bừa cao nhất 56 (mốc Đạt 60), sát hơn các trò khác; chơi thử thấy lọt thì giảm gợi ý.

## Giới hạn

- Khung trò nhỏ nhất trong mã vẫn là 200 px (`thu_thach_ui.js`); dưới 264 px thì ô 6×6 nhỏ hơn 44 px. Đã tính theo 330 px như phiên chính yêu cầu.
