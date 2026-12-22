# Kiểm tự động không cần trình duyệt (tools/test, 2026-12-22)

## Cách chạy
- Tất cả: `node tools/test/kiem_duet.js` (17 ca, khoảng 3 phút trên 4 nhân). `--nhanh`: bỏ bớt ca tất định. `--du`: in mọi ý.
- Một ca: `node tools/test/ca.js <ca> [tham số]`, in một dòng JSON `{ ca, dat, y, loi }`.
- Ca hiện có: `nen <search>`, `tatdinh <search> <làng>`, `luunap <search> <làng> <tháng>`, `ban_do`, `ban_do_cu`, `k3`, `k3_dem`, `k3b`, `w3a`, `khuon`, `do <search> <làng> <năm>` (đo nấc TB, số chết, đếm W3a).
- Thêm ca: viết một hàm trong `CA` ở `ca.js`, gọi `y(tên, đạt, có, cần)`.

## Môi trường
- `tools/test/moi_truong.js`: DOM giả (mọi phần tử là một đối tượng không làm gì), `localStorage` trong bộ nhớ, `setTimeout` giữ lại (gọi `xa()` để chạy). Nạp mọi `<script>` của `demo/index.html` theo thứ tự, cả đoạn nội tuyến, bỏ dòng `document.write` nạp bot.
- Biến `const` cấp trang (như `UI`) không nằm trên `window`: trong ca dùng `G('UI')`.
- Không thay được bot (bấm nút giao diện) và không xem được hình: phần giao diện vẫn cần phiên PC.

| # | Làm gì | Mong đợi | Đã kiểm |
|---|---|---|---|
| 1 | `node tools/test/kiem_duet.js` | 17/17 ca đạt | ✅ Claude 2026-12-22 |
| 2 | Chạy ở PC (Windows) | Cùng kết quả | ⬜ |
