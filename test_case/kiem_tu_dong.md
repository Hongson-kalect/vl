# Kiểm tự động không cần trình duyệt (tools/test, 2026-12-22)

## Cách chạy
- Tất cả: `node tools/test/kiem_duet.js` (17 ca, khoảng 3 phút trên 4 nhân). `--nhanh`: bỏ bớt ca tất định. `--du`: in mọi ý.
- Một ca: `node tools/test/ca.js <ca> [tham số]`, in một dòng JSON `{ ca, dat, y, loi }`.
- Ca hiện có: `batbien <search> <làng> <tháng>` (luật bất biến mỗi tháng: số hữu hạn, không âm, nấc 1–19, id nút / thế lực / công pháp hợp lệ, người chết không đổi, bản lưu không có hàm / NaN), `nen <search>`, `tatdinh <search> <làng>`, `luunap <search> <làng> <tháng>`, `ban_do`, `ban_do_cu`, `k3`, `k3_dem`, `k3b`, `w3a`, `khuon`, `do <search> <làng> <năm>` (đo nấc TB, số chết, đếm W3a).
- Thêm ca: viết một hàm trong `CA` ở `ca.js`, gọi `y(tên, đạt, có, cần)`.

## Đo thế giới nhiều năm
- `node tools/test/do_the_gioi.js [năm=30] [search=?dd=1] [làng=0]`: mỗi năm ghi nấc NPC (cả nấc của người có từ đầu ván), số chết, dân, an ninh, thế lực ở trần / thiếu quỹ, tiền gửi, chênh giá; so với `tools/test/nguong.json` (mỗi dòng ghi nguồn đặc tả). Bản thử 30 năm khoảng 100 giây; bản đầy đủ khoảng 10–20 giây mỗi năm.
- Kết quả: `tools/test/do/<tên>.md` (bảng đọc được) và `.json`.

## Hạt lưu để xem giao diện (2026-12-22)
- Mở game với `?hat=<tên>` là vào thẳng một tình huống dựng sẵn, ví dụ `index.html?dd=1&hat=tram_phi`. Phiên có `?hat=` lưu vào khoá riêng (`hat_…`), không đè bản lưu thật.
- Danh sách và mô tả: `demo/hat/danh_sach.json`. Tạo lại tất cả (và tự kiểm nạp lại, chạy tiếp 10 ngày): `node tools/test/tao_hat.js`. Một hạt: `node tools/test/tao_hat.js <tên>`; kiểm: `--kiem <tên>`.
- Thêm hạt: thêm một mục vào `HAT` trong `tools/test/tao_hat.js` (search, mô tả, hàm dựng tình huống, hàm kiểm).
- Code đổi thì **tạo lại hạt** (hạt chứa trạng thái của bản code lúc tạo). Hạt bản thử phải mở với `?dd=1`; sai thì game báo trong nhật ký.

| Hạt | Để xem |
|---|---|
| `dau_van` | Vừa vào ván |
| `tram_phi` | Bảng «Trạm thu phí» khi đi sang nút kề (W3a #4) |
| `xuong_thien_co` | Cảnh bên trong Thiên Cơ Khôi Lỗi Các là xưởng |
| `tieu_cuc_van_luc` | Cảnh bên trong Vạn Lực Dung Binh là tiêu cục |
| `de_tu_tang_kinh` | Sách bản môn, nút «Đổi N cống hiến» (K3b #1–2) |
| `thay_than` | «Chỉ giáo»: thanh 30 %, xin lại bị từ chối (K3 #5) |
| `duc_kinh` | Bản đồ 7a, đường thuỷ Dực Kinh – Lạc Nhạn |
| `nam_1`, `nam_10` | Thế giới sau 1 và 10 năm |
| `giau_manh` | Người chơi nấc 8, 50.000 bạc |

| # | Làm gì | Mong đợi | Đã kiểm |
|---|---|---|---|
| H1 | `node tools/test/tao_hat.js` | 10/10 hạt tạo được, nạp lại được, đúng tình huống, chạy tiếp 10 ngày không lỗi (trong Node) | ✅ Claude 2026-12-22 |
| H2 | Mở `index.html?dd=1&hat=tram_phi` trong trình duyệt | Vào thẳng ván, nhật ký «Đã nạp hạt …»; bản lưu thật không đổi | ⬜ (cần trình duyệt) |

## Số liệu
Mọi con số đo (cân bằng, hiệu năng) ghi ở `test_case/so_lieu_tinh_chinh.md`, không làm ca chức năng trượt.

## Môi trường
- `tools/test/moi_truong.js`: DOM giả (mọi phần tử là một đối tượng không làm gì), `localStorage` trong bộ nhớ, `setTimeout` giữ lại (gọi `xa()` để chạy). Nạp mọi `<script>` của `demo/index.html` theo thứ tự, cả đoạn nội tuyến, bỏ dòng `document.write` nạp bot.
- Biến `const` cấp trang (như `UI`) không nằm trên `window`: trong ca dùng `G('UI')`.
- Không thay được bot (bấm nút giao diện) và không xem được hình: phần giao diện vẫn cần phiên PC.

| # | Làm gì | Mong đợi | Đã kiểm |
|---|---|---|---|
| 1 | `node tools/test/kiem_duet.js` | 19/19 ca đạt (thêm 2 ca luật bất biến) | ✅ Claude 2026-12-22 |
| 1b | `node tools/test/ca.js batbien ?dd=1 0 2 thu` | Tự thử: cố ý làm hỏng một NPC và một thế lực, ca phải báo lỗi | ✅ Claude 2026-12-22 (bắt đủ 3 lỗi cài) |
| 2 | Chạy ở PC (Windows) | Cùng kết quả | ⬜ |
| 3 | `node tools/test/do_the_gioi.js 30` | Chạy xong, có bảng; 0 lỗi JS | ✅ Claude 2026-12-22 (3 tiêu chí lệch, xem `CAN-TEST-TU-DUET`) |
