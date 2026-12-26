# Bàn giao 2026-12-26 → phiên sau: giao diện mới (menu cuộn tranh, gặp người)

Đọc file này + `test_case/giao_dien.md` (mục «Menu cuộn tranh và cảnh địa điểm», C1–C13) là đủ, không cần lịch sử.
Mọi thay đổi đã commit và push lên `main`. Chỉ đổi phần vẽ, không đổi cơ chế game.

## Đã xong hôm nay

| Phần | Hiện trạng | File (`demo/ui/`) |
|---|---|---|
| Khung cuộn tranh | Ngăn menu: trục lụa, nền giấy, tiêu đề vệt mực, «Quay lại» | `cuon.css` |
| Menu nhân vật | Chỉ còn Nhân vật, Chỉ số, Quan hệ (thẻ chân dung), Nhà và tiền (tab Gia phả), Túi đồ (lưới ô) | `gd_ngan.js` |
| Công pháp (menu riêng) | Ô võ kĩ giữa, vòng ô theo tab (Ngoại công / Công pháp / Tâm pháp), chi tiết popup | `cuon_kn.js` |
| Cảnh giới (menu riêng) | Tab ngang Cảnh giới / Đột phá; phần phụ bật popup | `cuon_cg.js`, `gd_ngan.js` |
| Hệ thống (menu riêng) | Thiên cơ, Mô phỏng. «Tuỳ chọn» mở bằng bánh răng | `gd_ngan.js` |
| Nút góc phải dưới | Thêm nút Cảnh giới (hiện khi `MODAN` đã mở mục đó) | `hud_qc.js` |
| Gặp người | Bấm người → hồ sơ → «Tương tác» (popup nút biểu tượng) → khung thoại sạch; kính lúp soi hồ sơ | `cuon_noi.js`, `xem_nguoi.js` |
| Địa điểm | Nền cảnh theo loại nơi, đèn lồng tên, người đón sau quầy | `cuon_canh.js` |
| Phố | Giữ bố cục đã chốt, nhà còn 83%, thoáng hơn | `gd_pho.js` |
| Công Pháp Các | Kệ thẻ | `cuon.css` |

Hình vẽ: `tools/anh/t318_da_menu.py <tên…>` → `demo/ui/da/*.webp` (ảnh gốc ở `da/_goc/`, không commit). Cần ComfyUI 8188.

## Người dùng đã chốt (còn hiệu lực)

- UI game kị nhiều chữ, nhiều thông tin cùng lúc: tách tab hoặc bật popup, đừng nhồi một màn.
- Menu nhân vật chỉ chứa thứ của nhân vật; Công pháp, Cảnh giới, Hệ thống, Tuỳ chọn để riêng.
- Gặp người: hồ sơ trước, «Tương tác» mới ra popup; khung thoại không có nút hành động.
- Công pháp: võ kĩ luôn 1 ô giữa; mở tab nào chỉ hiện ô của tab đó.
- Bố cục phố (nút) giữ nguyên, không dựng lại.

## Bước kế (theo thứ tự đề xuất)

1. **Người dùng chơi thử** theo `test_case/giao_dien.md` C1–C13 rồi báo chỗ chưa ưng.
2. **Thử ba trường hợp chưa kiểm trong khung thoại mới (C10d):** dò hỏi về người khác, kẻ tới gây sự (`S.ay`), gặp người dọc đường (`TGO.gap`).
3. **Bớt chữ** ở Nhân vật, Chỉ số, Nhà và tiền, Công Pháp Các, hồ sơ NPC, Đã mở / Cải mệnh.
4. Màn chưa thay da: trận, bản đồ, popup sự kiện.

## Người dùng đã mô tả nhưng chưa làm

- **Tham ngộ công pháp** thay «Chú tâm tu luyện»: chọn loại để tham ngộ; tu luyện → tâm pháp chính tăng nhẹ, phụ tăng một tẹo; chiến đấu → chính tăng nhẹ, phụ một tẹo; chiêu / võ kĩ tăng theo lượt dùng. Đụng cơ chế → sửa `CO-CHE-GAME.md`.
- **Đồ ẩn thân** là trang bị, chỉ phát khi vào thế lực ám sát (nút «Mặc đồ ẩn thân» ở Nhân vật vẫn còn).
- Đã ghi tài liệu để sau: quán do NPC / người chơi tự dựng.
- Người dùng có thể dùng thử Claude Design cho bố cục UI.

## Lỗi còn mở

- Hộp nhật ký góc trái có thể đè đèn lồng tên nơi khi mới mở địa điểm; đèn lồng rộng với tên ngắn.
- Thấy một lần `TypeError … reading 'id'` ở `ui/hoi_tham.js:57`, chưa dựng lại được.

## Kiểm

- Cảnh thử: `node tools/test/ca.js canh_thu '?dd=1' 0` (lần cuối 58/58, chạy trước khi tách menu).
- Bot: `index.html?bot=7&kieu=khon&ngay=60&buoc=1200&tre=1` → `window.BOT_KQ.loi` (lần cuối rỗng, sau khi tách menu).
- Tài liệu: `node tools/test/kiem_co_che.js` (đạt). Giao diện cũ `?gd=cu` phải vẫn chạy.
- Xem hai cỡ: 1280×800 và 812×375. Sửa JS/CSS xong `fetch(f,{cache:'reload'})` rồi `location.reload()`.
