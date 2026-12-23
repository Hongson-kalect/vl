# Mô phỏng tương lai

## Bước 6.2 (`183` X9): bước theo tháng
Chạy: `node tools/test/ca.js dot62 '?dd=1' 0`. Tắt (theo ngày như cũ): `?mpt=0`.

| Làm gì | Mong đợi | Đã kiểm |
|---|---|---|
| Ngoại Luyện, bấm mô phỏng | nghe đúng một tháng, «hết tầm nghe (1 tháng)» | ✅ ca `dot62`, trình duyệt hạt ván 77 |
| Mô phỏng rồi chơi tiếp 3 tháng | y hệt ván không mô phỏng, cả bộ nhớ tạm ngoài S | ✅ `dot62` |
| Chạy lại cùng hạt, cùng lúc | báo cáo y hệt | ✅ `dot62` |
| Tinh lực đã cạn, mô phỏng, rồi sang tháng thật | mọi NPC khớp (0 khác trên 201 người bản Đại Dực; bản đủ 563 người cũng khớp) | ✅ `dot62` |
| Mô phỏng đầu tháng, ván thật để trống cả tháng | khớp trên 90 % (nơi ở, nấc, sống chết, thương, giam) | ✅ `dot62` |
| Nợ tiền trang tới hạn tháng sau | báo cáo có dòng siết nợ, thực tại chưa bị; sang tháng thì bị thật | ✅ `dot62` |
| Kẻ thù hẹn cướp tháng sau | mô phỏng dừng hỏi cách đáp, tin vào Sổ thiên cơ; chọn xong nghe tiếp, không tốn thêm phí | ✅ `dot62` |
| Đói quá hạn, túi rỗng | mô phỏng chết, nói rõ «Bạn chết đói», vẫn có thưởng | ✅ `dot62` (ép xác suất chết đói bằng 1) |
| Nội Kình trở lên | không quá tầm, tháng đầu không lệch, sau đó lệch dần | ✅ `dot62` (nấc 6, 13) |
| `?mpt=0` | như cách cũ | ✅ `dot62tat` |
| Người dùng tự chơi thử | — | ⬜ |
