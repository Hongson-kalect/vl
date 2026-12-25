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

## Đợt 2026-12-25 «tự duyệt» — xem trước mục này
Mình tự quyết các điểm dưới, chưa hỏi bạn. Không ưng chỗ nào thì nói số.

| # | Đã làm | Vì sao / đổi lại |
|---|---|---|
| T1 | Điện thoại: thẻ mục tiêu thu sẵn một dòng (tên việc), chạm thì mở | Thẻ che gần một phần tư cảnh |
| T2 | Nút «Sang tháng», «Hành động ở đây», «Ra bản đồ» nhỏ lại; «Hành động» chuyển nền giấy viền đỏ | Nút đỏ to lấn «Sang tháng» |
| T3 | Bản đồ góc, bản đồ lớn, bản đồ ô: vùng chưa biết là giấy ngà thay mảng đen | Theo mẫu. Vùng đã biết / chưa biết giờ tương phản nhẹ hơn |
| T4 | Nói chuyện với người: phủ cả màn, chân dung + tên bên trái, lựa chọn là hàng nút ở đáy | Theo mẫu «Menu NPC». Không làm cột mục trái (Công pháp, Đồ mang…) vì game chưa có màn riêng cho từng mục |
| T5 | Trận: hai hình người đứng đối nhau, vòng xanh / đỏ dưới chân, nền giấy | Đối thủ không có trong danh sách người thì dựng mặt theo tên (luôn nam, áo thường); thú không có hình |
| T6 | «Quan hệ», «Nhà, tiền»: bỏ chân dung cho rộng chỗ; mọi ngăn cùng cỡ chữ 12, nút cao 30 trên điện thoại | 30 px hơi nhỏ cho ngón tay |
| T7 | Màn đầu vừa một màn điện thoại; ẩn dòng «Chọn xuất thân…» | |

Còn khác mẫu: bản đồ của game không có tranh nhà / núi và chấm số người (thiếu hình); phố không tràn hai mép (tỉ lệ cảnh 16:9); màn rộng 1280 thì màn nói chuyện còn trống nhiều giữa.

## Phông chữ
Game nạp Alegreya từ Google Fonts như mẫu; mất mạng thì dùng phông dự phòng và chữ rộng hơn. Trước khi phát hành cần để file phông trong game (phải tải về, mình sẽ hỏi trước).

## Khác mẫu
- Hồ sơ: mục Nhân vật (tab Tổng quan và các mục chi tiết cũ) và mục Chỉ số riêng ở cột trái (sáu nhóm). Số là số thật của game: «Sát khí» thay «Sát nghiệp» của mẫu; hành có thêm Âm, Quang, Vô hệ (chưa có icon riêng); «Đoản binh», «Chùy» theo tên trong game.
- Trận: đã có hình người và vòng dưới chân; diễn biến vẫn là dòng chữ.
- Bản đồ: game không có chấm số người theo nơi như mẫu, nên phần viền ở bản đồ không áp.
- «Danh sách» ở phố, thiết kế năm nút, trò nhỏ mới (`190` §10 U2, U3, U6, U7): đổi cách chơi, chưa làm.

## Góp ý thay đổi (chưa làm, chờ bạn)
1. **Thẻ mục tiêu**: đã thu một dòng (T1).
2. **Icon** cho ba hành Âm, Quang, Vô hệ còn là icon tạm.
3. **Tin nổi** giữa màn che bảng trận và lộ kết quả trước khi diễn biến chạy xong; nên hoãn tin kết quả tới lúc trận hết.
4. **Icon từng món** (ít nhất vũ khí, đan, dược liệu) để lưới túi khỏi phải đọc chữ.
5. **Trận**: đã thêm hai hình người (T5); nên có hình riêng cho thú.
6. **Nút «Hành động ở đây»**: đã nhạt và nhỏ lại (T2).

## Lỗi đã sửa trong lúc làm
- Tên biến của lưới túi trùng `window.GD` của game, làm lỗi lúc vào ván mới; đã đổi thành `GDN`.
- Bộ chạy test không có DOM thật nên `gd.js` ném lỗi; đã cho bỏ qua.
- Nút đỏ (hộp chặn cổng, «Chuẩn bị trận») bị trắng chữ.

## Chưa kiểm
Điện thoại thật; đeo / tháo / mua / dùng qua giao diện mới; lưu, tải; phần lớn trò nhỏ.

## Đợt 2: phố theo mẫu (2026-12-25)
Sửa sai của đợt 1: đợt đó chỉ sơn lại màn cũ. Đợt này thay bố cục theo `190` §4.0a8…a21 và thay luôn chân dung.

Khác mẫu, tự quyết:
- Tên nút ghi cạnh các tab (máy tính); mẫu không ghi.
- Chưa làm phóng to / thu nhỏ cảnh và dạng danh sách rút gọn.
- Trang trí động của bản 24 (khói, lá rơi) chưa đưa vào.
- Nút «Hành động ở đây» vẫn giữ cho việc của phố (không thuộc nhà nào).

Chỗ game không có như mẫu:
- Ván mới chưa hộ NPC nào có nhà, nên tab Nhà võ giả chỉ có «Nhà của bạn», «Nhà dân». Người chơi chưa ghé, chưa mua được từ màn này.
- Dấu «!» chỉ đánh nơi mục tiêu đang nhắc.
- Chỗ chọn tông da ở màn đầu đã ẩn (bộ lớp mới một tông). Nam chưa có `tags.json`, thân phận áo gắn tạm trong `t315`. Người già dùng mặt trung niên thêm râu bạc.
- Hình vẽ bù (`t316`): «Nhà lao» trông như nhà thường.
- Hình nhỏ người đứng trong nhà vẫn là kiểu cũ (không mặt).

Việc kế: bảng trong nhà theo cùng kiểu (hiện vào trong vẫn là cảnh cũ), rồi đồ vật (hình `d_*`), bản đồ.
