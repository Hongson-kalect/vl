# 107 — Bản thử trận nền 3D, nhân vật 2D (2026-12-04)

Trang riêng `thu_tran_3d/` (cấu hình preview `tran3d`, cổng 8813). **Chưa nối vào `demo/`.** Mọi tên và số: tạm.
Code: `luat.js` (luật, chỉ vị trí trên mặt phẳng, không biết hình) · `ve.js` (Three.js 0.160 tải từ CDN jsdelivr, cần mạng) · `index.html` · đo không giao diện `node tools/thu/do_tran_3d.js 100`.
Hình: người dùng lại `tools/anh/figure_lib/hinh_dong/*_31.png` (nam, 3 tư thế mỗi binh khí); thú vẽ mới bằng ComfyUI klein (sói, lợn seed 31; gấu vẽ lại seed 31), tách nền magenta — chưa được người dùng chọn.

## Câu hỏi bản thử cần trả lời
1. Trận thứ 10 còn phải suy nghĩ không?
2. Đổi binh khí có đổi cách đánh không?
3. Một tư thế + hiệu ứng nhìn đã đủ chưa?

## Có gì
- Sân 24 × 16 m: đá (chặn đi, chặn đạn, thú húc vào thì choáng), đầm (chậm 40 % cả hai bên).
- 3 binh khí: Quyền (tầm 1,3; Liên Quyền 3 đòn) · Kiếm (2,0; Đột Kiếm lao 4 m) · Thương (3,0; Quét Thương đẩy lùi, ngắt chiêu đang gồng).
- Chiêu chung: Phi Tiêu (10 cái, 9 m) · Trói Thú Sách (đứng yên 2,5 s) · Hàn Châm (chậm 50 % 4 s) · Né (lướt 3,2 m, miễn đòn 0,35 s).
- Thế / vỡ Thế (khựng 2 s, chịu thêm 40 %), nội lực.
- Thú: Sói Xám (cắn, vồ) · Lợn Lòi (hất, húc 13 m) · Thiết Bì Hắc Hùng (tát, đập đất, ném đá). Đòn nào cũng hiện vùng đỏ trước.
- Điều khiển: bấm đất / thú, WASD, nút chiêu rồi bấm mục tiêu, phím 1–5, Space dừng; tự dừng khi thú gồng đòn nặng và mình đang trong vùng.

## Đo bằng người chơi máy (100 trận mỗi ô): tỉ lệ thắng % / khí huyết còn lại khi thắng %
«Đứng đánh» = áp sát + chiêu binh khí; «khéo» = né vùng đỏ, trói, ném khi xa (phản xạ 0,2 s); «thả diều» = giữ xa, ném.

| Thú · binh khí | Đứng đánh | Khéo | Thả diều |
|---|---|---|---|
| Sói · Quyền / Kiếm / Thương | 100/67 · 100/57 · 99/27 | 100/87 · 100/93 · 100/93 | 100/86 · 100/84 · 100/86 |
| Lợn · Quyền / Kiếm / Thương | 99/23 · 99/25 · 27/9 | 100/70 · 100/72 · 100/81 | 100/71 · 100/72 · 100/80 |
| Gấu · Quyền / Kiếm / Thương | 10/5 · 0/– · 13/13 | 33/19 · 27/17 · 100/77 | 94/48 · 97/52 · 100/91 |

- Vị trí và chiêu có tác dụng rõ: khéo giữ được nhiều khí huyết hơn hẳn đứng đánh.
- Binh khí khác nhau thật, nhưng **chưa cân**: trước gấu, thương vượt trội (ngắt chiêu + tầm); quyền / kiếm đánh gần kém xa thả diều (cũng có thể do máy đánh gần còn dở).
- Máy không biết dụ lợn húc đá nên cơ chế đá hầu như chưa được đo.
- Hiệu năng: một khung vẽ khoảng 0,5 ms, ~110 lệnh vẽ, ~2.400 tam giác (máy có RTX 5060 Ti); chưa đo trên điện thoại.

## Nếu đưa vào game, phải chốt trước
- Lệch `96` (đối đầu 2D tĩnh, tự đánh, 5 Slot): trận có vị trí thay hẳn, hay chỉ dùng cho trận đáng đánh còn lại tự đánh?
- Nối chỉ số nhân vật, công pháp, võ kĩ vào tầm / tốc / sát thương.
- Sổ thiên cơ và NPC tính trận thế nào (NPC–NPC không đánh thật, đã chốt).
- Đóng gói Three.js vào dự án thay cho CDN.
