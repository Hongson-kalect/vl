# Ghi chú giao diện để bạn xem (2026-12-25)

Test case: `test_case/giao_dien.md`. Tiến độ: `KE-HOACH-AP-GIAO-DIEN.md` §2.

## Chỗ mình tự quyết, bạn đổi được
| Chỗ | Đang làm | Nếu muốn khác |
|---|---|---|
| Viền chấm số người | Đỏ khi có người thù ≥ 50 (ngưỡng thù của game); xanh khi hảo cảm ≥ 20; vừa thù vừa quen thì đỏ | Đổi `QUEN`, `THU` trong `ui/gd.js` |
| Nhật ký góc trên điện thoại | Mờ sau 6 giây; đọc lại ở mục «Nhật ký» | Giữ luôn hiện, hoặc thu thành một nút |
| Lề cảnh phố | Chừa 74 px mỗi bên cho cột nút | Cho cảnh tràn mép, chấp nhận nút đè nhà |
| Cột mục trong ngăn | Chín mục; bỏ «Tu hành» riêng như mẫu vì game đặt nó trong «Đạo tu» | Gom hoặc đổi tên |
| Nút trong ngăn | Thấp 30 px theo ý bạn ở mẫu | |

## Phông chữ
Game nạp Alegreya từ Google Fonts như mẫu; mất mạng thì dùng phông dự phòng và chữ rộng hơn. Trước khi phát hành cần để file phông trong game (phải tải về, mình sẽ hỏi trước).

## Khác mẫu
- Hồ sơ: tab Tổng quan (tên, ô thông tin, Trạng thái) và Chỉ số (sáu nhóm), các mục chi tiết cũ thành tab bên cạnh. Số là số thật của game: «Sát khí» thay «Sát nghiệp» của mẫu; hành có thêm Âm, Quang, Vô hệ (chưa có icon riêng); «Đoản binh», «Chùy» theo tên trong game.
- Trận: game chỉ có hai thanh và dòng diễn biến, chưa có hình người nên chưa có vòng dưới chân.
- Bản đồ: game không có chấm số người theo nơi như mẫu, nên phần viền ở bản đồ không áp.
- «Danh sách» ở phố, thiết kế năm nút, trò nhỏ mới (`190` §10 U2, U3, U6, U7): đổi cách chơi, chưa làm.

## Góp ý thay đổi (chưa làm, chờ bạn)
1. **Thẻ nhiệm vụ** trên điện thoại nên thu sẵn thành một dải một dòng; hiện nó che gần một phần tư cảnh.
2. **Icon** cho ba hành Âm, Quang, Vô hệ còn là icon tạm.
3. **Tin nổi** giữa màn che bảng trận và lộ kết quả trước khi diễn biến chạy xong; nên hoãn tin kết quả tới lúc trận hết.
4. **Icon từng món** (ít nhất vũ khí, đan, dược liệu) để lưới túi khỏi phải đọc chữ.
5. **Trận** nên có hai hình người đứng đối nhau (dùng chân dung sẵn có) rồi mới tới vòng dưới chân; đây là thêm mới nên mình chưa làm.
6. **Nút «Hành động ở đây»** đang đỏ và to nhất màn, lấn «Sang tháng»; nên nhạt hơn.

## Lỗi đã sửa trong lúc làm
- Tên biến của lưới túi trùng `window.GD` của game, làm lỗi lúc vào ván mới; đã đổi thành `GDN`.
- Bộ chạy test không có DOM thật nên `gd.js` ném lỗi; đã cho bỏ qua.
- Nút đỏ (hộp chặn cổng, «Chuẩn bị trận») bị trắng chữ.

## Chưa kiểm
Điện thoại thật; đeo / tháo / mua / dùng qua giao diện mới; lưu, tải; phần lớn trò nhỏ.
