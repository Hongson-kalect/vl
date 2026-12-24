# Test case: màu của từng bản công pháp (4.4g)

Thiết kế: `the_gioi/189-mau-cua-ban-cong-phap.md`. Mã: `demo/he/mau_ban.js`. Tắt: `?mb=0`.

Chạy tự động: `node tools/test/ca.js mau189 '?dd=1' 0`. Bấm thử: `demo/thu.html` → «Màu của bản công pháp (4.4g)».

| # | Làm | Mong đợi | Đã kiểm |
|---|---|---|---|
| 1 | Mở ngăn Bí tịch | Mỗi cuốn ghi phẩm và màu bản đang bày; bản màu cao đắt hơn | ✅ Claude đã bấm trên trình duyệt |
| 2 | Đã có bản kém hơn, bấm «Đổi sang bản…» | Lên màu, giữ tầng và phần trăm, trả đúng phần chênh | ✅ ca; ✅ Claude đã bấm trên trình duyệt |
| 3 | Đổi ở tàng thư môn mình | Trả bằng cống hiến, đủ thì không mất bạc | ✅ ca |
| 4 | Hết bạc | Không đổi được | ✅ ca |
| 5 | Xin chỉ giáo người có bản tốt hơn | Đủ thân thì được chép, chưa thân thì không | ✅ ca |
| 6 | Học môn mới, lĩnh hội xong | Màu của bản giữ nguyên | ✅ ca |
| 7 | Bản đỏ và bản trắng | Bị động, chiêu trong trận khác nhau; bản đỏ cần nhiều món ngộ hơn | ✅ ca |
| 8 | Thần công | Luôn là bản đỏ | ✅ ca |
| 9 | NPC dư tiền | Cân nhắc rồi đổi, có trả tiền; hết tiền thì không | ✅ ca |
| 10 | Chạy lại sáu tháng từ cùng một chỗ | Ra y hệt | ✅ ca |
| 11 | Ván cũ chưa có màu | Mọi môn tính là bản tím, sức như trước | ✅ ca |

Người dùng chưa bấm thử mục nào.
