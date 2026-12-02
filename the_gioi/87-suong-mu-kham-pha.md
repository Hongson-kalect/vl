# Sương mù & khám phá (luồng mới bước 2) — 2026-12-02

> **[ĐÃ CÀI vào demo; số là TẠM]** Code: `demo/he/suong_mu.js` (`SM`), móc ở `demo/ui/ngan_keo.js` (bản đồ lớn) và `demo/index.html`. Thiết kế gốc: ý bạn + ChatGPT (84 §3.1): fog theo nút, không theo pixel.

## Trạng thái (theo nút, chỉ tăng)
| Số | Tên | Nghĩa | Hiển thị bản đồ lớn |
|---|---|---|---|
| 0 | Unknown | chưa biết có nút | không vẽ |
| 1 | Rumored | nghe đồn: biết tên, chỗ **gần đúng** (lệch ≤ 1,6 đơn vị, cố định theo id), chưa rõ đường | vòng nét đứt + "?", không biểu tượng, bấm chỉ hiện "nghe đồn", không đường |
| 2 | Discovered | biết vị trí + đường (nút kề nơi đã đến) | vẽ mờ, có đường, nhãn nếu kề |
| 3 | Visited | đã đặt chân | vẽ đầy đủ |
Lưu: `S.sm = {id: 1|2|3}` (theo save sẵn có); `S.kp` = số nút đã đến; `S.seen` (cũ) = tập Visited.

## Luật mở (số tạm trong `SM_CF`)
- Đến nút → Visited; mọi nút kề = Discovered. Cập nhật trong `render()` nên đi đường, dịch chuyển, tải save đều đúng.
- Bắt đầu ván: kinh đô (T1) cùng nước = Rumored.
- Nghe tin có địa danh (`themTin` có `node`): xác suất `tinXs` 0,2 và nút trong `tinBuoc` 5 bước quanh chỗ đứng → Rumored.
- Nghe ngóng (`BIET.nghe`): xác suất `dongXs` 0,6 → 1 nút Unknown trong `dongBuoc` 3 bước thành Rumored.
- Đường (cạnh) chỉ hiện khi cả hai đầu ≥ Discovered và ít nhất một đầu Visited. Vùng yêu thú (VY) chỉ hiện vòng nguy hiểm từ Discovered.
- Không đổi gì khi `TG.ngam` (bản sao mô phỏng).

## Mini-map
Ô góc trái khung chơi (150 px, trên nút "Ra bản đồ"): cùng nguồn dữ liệu; chấm vàng = Visited, xám = Discovered, vòng đứt = Rumored; vòng trắng + chấm đỏ = đang đứng; dòng "Đã đến · biết · đồn". Bấm để mở bản đồ lớn; ẩn khi bản đồ lớn mở.

## Debug
`?mohet=1` hoặc `?debug=1` (có nút "Sương mù: bật/tắt" ở bản đồ lớn và "Mở hết/Thật" ở mini-map); `SM.moHet(true)` — chỉ đổi cách vẽ, không ghi `S.sm`.

## Đã kiểm
Bot `bot=7&kieu=khon&ngay=60&buoc=1200&tre=1`: 0 lỗi JS; sau 60 ngày: đã đến 8 (= `da_di` 8), biết đường 7, nghe đồn 22 (trước khi siết `tinXs`: 120 — quá nhiều). Lưu / tải giữ nguyên `S.sm`. Mở hết hiện đủ 210 nút. Đã chụp màn hình bản đồ lớn + mini-map.

## Chưa làm / để sau
- Tinh chỉnh giao diện (kiểu mini-map, màu, vị trí) — người dùng để sau.
- "Rumored → Discovered" bằng vật phẩm / bản đồ giấy, NPC dẫn đường: chưa có trong thiết kế.
- Địa điểm Tab 2 trong khu (`hien_thi_ban_dau`, `dd_lo`) dùng cơ chế riêng (59, 60) — chưa gộp 4 trạng thái; làm ở bước 3.
- Đồ thị `ban_do.json` (48 nút gốc) và bản đồ demo (210 nút: gồm trấn / thôn / vùng yêu thú) khác nhau — fog chạy trên 210 nút của demo.
