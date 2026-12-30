# Giao diện mới (điện thoại và máy tính)

## Cách chạy
- Mở preview `demo` (cổng 8810): `index.html?dd=1`. Bản cũ để so: thêm `&gd=cu`.
- Cảnh dựng sẵn (mở `thu.html`, nhóm «Giao diện mới»): `gd_tui`, `gd_pho`, `gd_tran`.
- Thử cỡ điện thoại 812×375 hoặc 800×360 (nằm ngang), và 1280×800.

## Ca thử (✅ Claude đã thử trên máy tính giả lập cỡ màn · ◐ một phần · ⬜ chưa)

| # | Làm gì | Mong đợi | Kiểm |
|---|---|---|---|
| 1 | Màn đầu ở 812×375 | Giấy ngà; thấy ba thẻ xuất thân và «Bắt đầu» | ✅ |
| 2 | Phố chính | Tên nhà đọc được; hai cột nút không đè lên cảnh; «Sang tháng» góc phải trên | ✅ |
| 3 | Phố, điện thoại, chờ 6 giây | Nhật ký góc mờ hẳn; có dòng mới thì hiện lại | ✅ |
| 4 | Cảnh `gd_pho` | Nhà có người thù: chấm số viền đỏ; có người quen: viền xanh | ◐ thấy đỏ và xanh ở hai ván khác nhau |
| 5 | Bấm một người, chọn các nhánh | Ẩn chân dung và nút hai bên; nút cao ≥ 44 px; cuộn được | ◐ chưa đi hết nhánh |
| 6 | Vào nơi bị chặn cổng | Hộp chặn đọc được chữ trên nút đỏ | ✅ |
| 7 | Mở Nhân vật | Thẻ chân dung: dải cảnh giới, rồi tên nấc, %. Tab Tổng quan: tên nhân vật, ô thông tin, Trạng thái; không cuộn (812×375, 800×360, 1280×800) | ✅ |
| 7a | Cột trái: mục Chỉ số | Trang riêng, không chân dung: Căn bản, Chiến đấu, Tu hành, Nghề, Hành, Binh khí; không cuộn, không cắt chữ | ✅ 812×375 ở ván mới |
| 7b | Đổi tab (Dấu ấn, Gia phả, Đạo tu; Cảnh giới và Danh tiếng khi đã mở), đổi thể hiện, binh khí, ẩn thân, thế lực | Làm được như bản cũ; hai tab mở dần chưa thử | ◐ |
| 7c | Hồ sơ khi đang bị thương, có hiệu ứng, có tiếng xấu / sát khí / thai kỳ / lời đồn | Thẻ màu và dòng ghi ở «Trạng thái» | ⬜ |
| 8 | Bấm lần lượt mười mục cột trái | Đúng nội dung, mục đang xem tô đậm; ✕ đóng | ◐ đã xem Nhân vật, Túi, Công pháp, Tuỳ chọn |
| 9 | Cảnh `gd_tui`: bấm ô, đổi mục lọc | Ô chọn viền đỏ; dưới lưới hiện tên và nút đúng món | ◐ đã xem hiển thị, chưa bấm đổi mục |
| 10 | Cầm kiếm → tháo; dùng thuốc | Làm được như bản cũ, lưới cập nhật | ⬜ |
| 11 | Trân Bảo Các: mua thú cưỡi | Mua được; trong ngăn đọc được | ◐ đã xem, chưa mua |
| 12 | Công pháp khi đã học; «Chuẩn bị trận» | Nút đỏ đọc được chữ; vận / tắt như cũ | ⬜ |
| 13 | Bản đồ ô | Phủ đúng màn; chân dung nhỏ và chỉ số ở thanh trên; chú giải thu | ✅ |
| 14 | Bản đồ lớn | Phủ cả màn; kéo, phóng như cũ | ◐ |
| 15 | Cảnh `gd_tran` | Bảng trận đọc được; ×1/×2/×4, «Xem ngay», «Tiếp tục» chạy | ◐ chưa bấm |
| 16 | Trò nhỏ «Thử tay» | Nền giấy; khung nằm gọn trong màn | ◐ mới mở M1 |
| 17 | Lưu, tải, «Ván mới» trong Tuỳ chọn | Như bản cũ | ⬜ |
| 18 | `&gd=cu` | Khung cũ co giãn như trước | ✅ |
| 19 | Bot 7, 60 ngày; `node tools/test/ca.js canh_thu '?dd=1' 0` | Không lỗi JS; mọi cảnh đạt | ✅ |
| 20 | Điện thoại thật: tai thỏ, nút Quay lại, chạm bằng ngón | Không bị khuất, bấm trúng | ⬜ (A8) |

## Đã biết
- Ở màn rộng 16:10 có dải giấy trên và dưới cảnh.
- Ô vật phẩm dùng icon theo **nhóm** (vũ khí, thuốc, liệu, sách, khác), chưa có icon riêng từng món; «Kiếm sắt» ra icon hòm nếu game không xếp nó vào vũ khí.
- Thẻ nhiệm vụ trên phố vẫn che một phần cảnh cho tới khi bấm «–».

## Đợt 2026-12-25 (tự duyệt)

| # | Làm gì | Mong đợi | Kiểm |
|---|---|---|---|
| T1 | Điện thoại, ở phố | Thẻ mục tiêu một dòng; chạm thì mở, «–» thu lại | ◐ đã xem thu, chưa chạm mở |
| T2 | Chạm một người | Màn phủ kín: chân dung, tên, thẻ, lời nói, hàng nút đáy; «Khác» mở thêm; ✕ đóng | ✅ 812×375, 1280×800 |
| T3 | Người tìm tới gây sự, hỏi giá, kết trận (chọn kết liễu / tha) | Cùng bố cục, chọn được | ⬜ |
| T4 | Ra bản đồ, đổi bản đồ ô ↔ lớn | Nền giấy; thanh máu ở trên không bị che | ✅ 812×375 |
| T5 | Cảnh `gd_tran` | Hai người, hai vòng; ×1/×2/×4, «Xem ngay», «Tiếp tục» chạy | ✅ xem ngay, tiếp tục; ⬜ đổi tốc độ |
| T6 | Trận với thú, trận với người có tên, trận trong truy sát | Thú không có hình; người có tên đúng mặt | ⬜ |
| T7 | Mọi mục cột trái | Chữ và nút cùng cỡ | ◐ ván mới (chưa có công pháp, quan hệ) |
| T8 | Màn đầu 812×375 | Không cuộn | ✅ |
| T9 | Trò nhỏ tĩnh toạ | Nền giấy, chơi được | ◐ chỉ xem hiển thị |

## Đợt 2: phố theo mẫu + chân dung mới (2026-12-25)
Cảnh thử: `thu.html` → `gd_pho_moi`. Về bản cũ: `?pho=cu`, `?cd=cu`, `?gd=cu`.

| # | Làm gì | Mong đợi | Kiểm |
|---|---|---|---|
| P1 | Vào ván, ra phố | Năm tab, mặt tiền, số người trên nhà; nút hai bên như cũ | ✅ 812×375, 1280×800 |
| P2 | Đổi tab ở cả 29 nút bản Đại Dực | Không lỗi JS, không thiếu hình | ✅ quét tự động |
| P3 | Bấm Chợ làng → «Mua Thuốc cầm máu» | Đi tới chợ, trừ bạc, mua được | ✅ |
| P4 | Mọi việc khác trong bảng (làm thuê, rèn, nghe ngóng…) | Như bấm «Hành động ở đây» trong nhà | ⬜ |
| P5 | «Người» → chọn một người | Mở hộp nói chuyện | ✅ người đang ở phố; ◐ người trong nhà |
| P6 | Ghim / bỏ ghim, tab Lối tắt | Nơi ghim, nơi vừa ghé, nhà bạn, nơi mục tiêu nhắc | ⬜ |
| P7 | Vuốt ngang khi «N nơi →» | Sang trang | ◐ mới bấm nút, chưa vuốt ngón |
| P8 | Nhà võ giả có hộ | Bảng ghi người trong nhà | ✅ (dựng hộ giả; ván mới chưa có hộ nào) |
| P9 | Chân dung NPC, nhân vật chính, nút đổi mặt ở màn đầu | Mặt mới, cố định theo người | ✅ hiển thị; ⬜ nút đổi mặt |
| P10 | Bot 7, 60 ngày; bộ cảnh thử | Không lỗi JS; mọi cảnh đạt | ✅ |
| P11 | Điện thoại thật | Bấm, vuốt được | ⬜ |
| P12 | Nơi chưa vào được | Ổ khoá giữa hình; bảng ghi lý do, nút «Chưa vào được» không bấm được | ✅ |
| P13 | Bấm một nơi | Bảng mở giữa màn, nền mờ, bấm ra ngoài thì đóng | ✅ mở; ⬜ bấm ra ngoài |
| P14 | Đổi tab ở cả 210 nút của toàn game | Không lỗi JS, đủ nơi | ✅ quét tự động |
| P15 | Chân dung người chơi góc dưới trái | Hiện từ ngực trở lên | ✅ 812×375, 1280×800 |
| P16 | Nút dưới phải | Ở phố chỉ còn «✦ Hành động»; trong nhà có thêm «⟵ Ra phố» bên trái; ra bản đồ bằng icon hoặc bản đồ nhỏ | ✅ 812×375 |
| P17 | Chân dung góc dưới trái | Thấy đủ hai vai, máu và «Sang tháng» nằm bên phải người | ✅ 812×375, 1280×800 |
| P18 | Góc trên phải | Trong nút có «⟵ Ra bản đồ», trong nhà «⟵ Ra phố»; không còn bản đồ nhỏ bên trái | ✅ |
| P19 | Mở bản đồ thế giới | Bản đồ nhỏ ở góc dưới phải | ✅ 812×375 |
| P20 | Cột trái trên | Tuỳ chọn, Bản đồ, «Người N» sát góc | ✅ 812×375, 1280×800 |
| P21 | Menu phải | Còn Túi đồ, Thiên cơ, Mô phỏng; hồ sơ và Công pháp mở bằng chạm chân dung | ✅ |
| P22 | «Tháng M năm N» + «Sang tháng» | Một dòng; bấm nút thì sang tháng; đang có sự kiện thì nút mờ | ✅ |
| P23 | Sự kiện không có chân dung (vd «Thức ăn ôi») | Hộp nằm giữa đáy màn, không lệch ra ngoài mép | ✅ 812×375 |
| P24 | Phố sau khi chừa góc | Nơi chốn nằm giữa, không đè chân dung | ✅ thôn, Hoàng Thành |

Đợt xếp góc lần 3 (thay P18, P20 cũ):

| # | Làm gì | Mong đợi | Kiểm |
|---|---|---|---|
| P25 | Góc dưới | Chân dung, tháng năm, máu bên phải; «Hành động» bên trái, bảng việc mở bên trái | ✅ 812×375, 1280×800 |
| P26 | Góc trái trên | Khung nhật ký chữ 8px, «Tuỳ chọn» bên phải nó; không còn nút «Bản đồ» (phím M vẫn mở) | ✅; ⬜ thẻ mục tiêu (bản ?dd=1) |
| P27 | Góc phải trên | Nút trở lại + «Người» cao bằng bản đồ nhỏ; mở bản đồ thì bản đồ nhỏ «✕ Trở lại» thế vào đó, không còn nút ✕ | ✅ |
| P28 | Trong nơi chốn | Cảnh phủ kín màn, không mũi tên hai bên; tên nơi neo bên phải | ✅; ⬜ nơi có nhiều tab (thanh tab trên cùng) |

Đợt lần 4 (thay P21, P26 phần nút, P28 phần tên):

| # | Làm gì | Mong đợi | Kiểm |
|---|---|---|---|
| P29 | Cột trái dưới nhật ký | «Hệ thống» (mở Thiên cơ, Mô phỏng) rồi «Tuỳ chọn»; không còn cột phải | ✅ mở Thiên cơ; ⬜ Mô phỏng |
| P30 | Góc trái dưới | Tên nơi đang đứng (nơi nhỏ hoặc tên nút), «Hành động» ở trên | ✅ |
| P31 | Trong nơi chốn | Nút thoát là ✕ | ✅ |
| P32 | Góc phải dưới | Chân dung nhỏ một nửa; số máu, tinh lực nằm trên thanh, thanh mảnh | ✅ 812×375, 1280×800 |
| P33 | Túi đồ | Chạm chân dung → cột trái «Túi đồ» | ⬜ |

Đợt lần 5:

| # | Làm gì | Mong đợi | Kiểm |
|---|---|---|---|
| P34 | Góc phải trên | ✕ và ô (biểu tượng người + số) cùng bề ngang | ✅ ảnh trước khi canh bề ngang; ⬜ sau |
| P35 | «Hệ thống» | Mở đúng menu nhân vật, chọn sẵn mục «Hệ thống»; trong đó 2 tab «Thiên cơ», «Mô phỏng» | ✅ 812×375, 1280×720 |
| P36 | Chạm chân dung | Một cột 8 mục: Nhân vật, Chỉ số, Quan hệ, Nhà tiền, Túi đồ, Công pháp, Hệ thống, Tuỳ chọn | ✅ |
| P37 | Góc phải dưới | Bạc cùng dòng, bên trái tháng năm; «Sang tháng» và «Hành động» cùng một kiểu nút | ✅ 812×375, 1280×720 |
| P38 | Toàn giao diện | Chữ không chân, nhỏ hơn đợt trước | ✅ phố, menu lớn; ⬜ trận, trò nhỏ |
| P39 | Đổi qua 8 mục của menu | Màn rộng: cùng một cửa sổ 960×560; màn thấp: cùng phủ màn | ✅ đo 1280×720; 812×375 xem 2 mục |
| P40 | Nút trong menu (Nhà tiền, túi đồ) | Bo ít, lề hẹp, cao 28px | ✅ |
| P41 | ✕ góc phải, trong menu | Tròn, viền đậm, nhỏ hơn trước | ✅ |
| P42 | Trong phố | Công trình đổ bóng, nền tối hơn một chút | ✅ xem ảnh |
| P43 | Người già (tuổi «lao»), bang chủ, quan văn, tướng quân | Dùng ảnh nguyên đúng tuổi, không ghép lớp | ✅ bảng 32 người; ⬜ gặp trong ván dài |
| P44 | Người thường | Mũ, khăn chỉ đội trên đúng thân phận của người vẽ (lông thú = thợ săn, …); không còn mặt nm32–nm34 | ✅ bảng 32 người (lần đầu lỗi mũ thợ săn trên thương nhân, đã sửa, chưa xem lại ảnh) |
| P45 | Ni cô, sư thái, hoà thượng | Ni cô trẻ đội mũ ni, mặc tăng bào, không khuyên; ni cô già dùng ảnh ni cô già; sư nam đầu trọc, không râu khi còn trẻ | ✅ 4 người; còn: ảnh ni cô già có tóc dài sau mũ |
| P46 | Góc phải dưới | Khung vàng hoa văn mây ôm dòng bạc + tháng và ba thanh, vươn cao sau lưng nhân vật; nhân vật nằm trên khung | ✅ 812×375, 1920×958 |
| P47 | Ba thanh | Khí huyết, Nội lực, Tâm lực cùng một dòng, số to hơn; ngày tháng không còn mùa trong ngoặc | ✅ |
| P48 | Đi giữa địa điểm trong nút | Nhật ký (chữ 9px) không ghi dòng «Đi trong khu» | ✅ vào khách điếm |
| P49 | Góc phải trên | ✕ và ô số người to hơn | ✅ |
| P50 | Màn chính (cảnh `gd_xem_nguoi`) | Chân dung tròn + tên, tháng, bạc, ba thanh ở trái dưới; năm nút tròn và hai nút to ở phải dưới; bánh răng cạnh ✕. Thay cho P46 (khung vàng chỉ còn ở `?hud=cu`) | ✅ 812×375, 1920×958 |
| P51 | «Hành động», «Công pháp», «Túi đồ», «Quan hệ», «Hệ thống», «Mô phỏng», «Sang tháng» | Mở đúng màn / sang đúng tháng | ✅ |
| P52 | Nút Nhật ký | Bấm thì ghim / cất; dòng mới tự hiện 5 giây | ✅ ghim / cất; ⬜ tự hiện |
| P53 | «Xem» trong hộp nói chuyện | Màn xem người; chưa quen thì cảnh giới, công pháp «chưa rõ» | ✅ 812×375 |
| P54 | «Thuộc tính» | Bật bảng riêng, «Đóng» hoặc bấm ngoài thì tắt | ✅ |
| P55 | Dải người, mục bên trái, «Tương tác» | Đổi người, đổi mục; «Tương tác» về hộp nói chuyện | ✅ |
| P56 | Màn chính | Chân dung từ ngực trở lên, đầu ló khỏi vòng; bạc và tháng năm một hàng, chữ mảnh; ✕ và biểu tượng người là ảnh vẽ; biểu tượng nút phải nhạt màu hơn | ✅ 812×375, 1920×958 |
| P57 | Có buff, thương tích | Hai hàng cạnh chân dung: xanh (lợi), đỏ (hại), kèm số tháng còn; quá nhiều thì «+N»; chạm mở hồ sơ; nhãn thương tích không còn ở góc phải trên | ✅ thử bằng cách gán tay buff / thương; ⬜ chạm mở hồ sơ |
| P58 | Nhiều trạng thái, bạc lớn | Mỗi hàng buff / debuff không dài quá mép phải ô tháng năm (thừa gộp «+N»); ô bạc rộng sẵn; Tuỳ chọn cạnh Nhật ký; nút và chữ phải dưới nhỏ 10% | ✅ 812×375, 1920×958, bạc 123456 |
| P59 | Góc trái, thanh tab | Nhật ký, Tuỳ chọn cỡ bằng nút Hành động; tên nơi bên phải Tuỳ chọn; tab khu vực giữa màn, chữ nhỏ, đổi tab không đổi cỡ nút | ✅ 812×375, 1920×958 |

## Bảng địa điểm: dải người + nút việc (2026-12-26, cảnh `gd_pho_moi`)

| # | Làm gì | Mong đợi | Đã kiểm |
|---|---|---|---|
| D1 | Phố: bấm một nơi có người | Dải chân dung + tên trên đầu; viền xanh người quen, đỏ kẻ thù; bảng việc không còn danh sách người | ✅ 812×375, 1280×800; ◐ viền xanh / đỏ |
| D2 | Nơi đông (14 người, gán giả) | Dải cuộn ngang, không đè bảng | ✅ hai cỡ; ⬜ vuốt trên máy thật |
| D3 | Bấm một chân dung | Đi tới nơi đó và mở hộp nói chuyện | ✅ |
| D4 | Bảng việc ở phố và trong nhà («Hành động») | Nút có khung, chỉ tên + giá (bạc, tinh lực); không «Sang tháng» / «Nghỉ» | ✅ khách điếm |
| D5 | Bấm nút mờ | Hiện lý do bằng tin nổi, bảng không đóng | ✅ |
| D6 | Ở nhà mình bấm «Sang tháng» góc phải dưới | Sang tháng, hồi thêm như «Nghỉ ở nhà» | ✅ |

Đổi theo: «Nghỉ trọ» (trừ tiền phòng) không còn bấm được ở quán trọ; nút góc phải dưới sang tháng không thu tiền phòng (như trước đây khi bấm nút đó).
| D7 | Bảng địa điểm bản gọn | Không khung bọc; tên nơi là thẻ nhỏ, cạnh là dấu ghim (bấm thì đỏ) và ✕; nút thấp, chữ ngắn; tên người nhỏ, nền mờ; hàng tab ẩn khi bảng mở | ✅ 812×375, ◐ 1280×800 (trước khi làm tối nền) |
| D8 | Nơi có việc | Không có «Vào trong»; bấm việc thì đi vào nơi đó rồi làm | ✅ |
| D9 | Nơi không có việc nào, hoặc nơi có dấu «!» | Vẫn có «Vào trong» | ⬜ |
| D10 | Mở bảng «Nhà của bạn» rồi bấm «Sang tháng» góc phải dưới | Về nhà rồi sang tháng, được hồi thêm | ✅ |
| D11 | Bản nút thẻ mực (thay phần hình của D7) | Nút hai đầu nhọn viền vàng (nền trắng chữ đen từ 2026-12-26), canh giữa; không ✕, bấm ra ngoài là tắt; tên nơi + ghim ở đáy ngang thanh khí huyết; trong nhà bảng việc cũng ở giữa, không khung | ✅ 1280×800, 812×375 |

## Người đón khách và «Hỏi thăm» (2026-12-26, cảnh `gd_hoi_tham`)

| # | Làm gì | Mong đợi | Kiểm |
|---|---|---|---|
| H1 | Phố: bấm khách điếm | Người đứng quầy nửa người, cỡ lớn, sát đáy góc phải (thay hai cụm nút HUD), lời chào bên trái, nút «Hỏi thăm» đè lên chân hình | ✅ 1280, 812×375 |
| H2 | Bấm «Hỏi thăm» | Lớp phủ tối toàn màn; người nói «Khách quan cần hỏi gì?»; danh sách trượt từ phải vào, nằm trên đầu người (điện thoại: hai cột, cuộn) | ✅ 1280, 812×375 |
| H3 | Bấm một câu | Danh sách ẩn; khung lời hiện câu hỏi và phần đầu câu trả lời; câu dài có số phần và nút «Tiếp», phần cuối là «Xong»; bấm «Xong» thì về «cần hỏi gì?» và danh sách hiện lại | ✅ |
| H4 | Bấm ngoài danh sách (lớp phủ) / Esc | Chỉ đóng hỏi thăm, bảng khách điếm còn; bấm ra ngoài lần nữa mới đóng bảng, nút HUD hiện lại | ✅ (Esc ⬜) |
| H5 | Vùng nấc khác, làng không có sản vật, không có thú | Câu trả lời vẫn đúng nghĩa | ⬜ |
| H6 | Điện thoại thật | Vuốt cuộn được danh sách câu hỏi (màn thấp thấy khoảng 10 câu); nút «Tiếp» dễ bấm | ⬜ |
| H7 | Nút việc | Nền giấy vàng, chữ đen, viền vàng; xếp theo cột, đầy 8 nút (điện thoại 5) thì sang cột kế; nút khoá xám | ✅ phố · ⬜ trong nhà |

Khung: nền giấy vàng, viền đen đơn, mép trắng mảnh (người dùng chọn 2026-12-26).
| H8 | Bấm khách điếm, chợ, y quán, lò rèn, bãi luyện võ, văn phòng thế lực | Đúng người đứng quầy (hình riêng vẽ một lần), lời chào và câu hỏi theo nghề | ✅ ai đứng đâu ở một làng · ◐ mới xem hình ở khách điếm, y quán, lò rèn, chợ |
| H9 | Cổng, nha môn, miếu, bến tàu, trận truyền tống, chợ đen, công pháp các, trân bảo các, kho, mỏ, sơn môn (cần tới trấn, thành) | Đúng người, câu trả lời đúng nghĩa | ◐ đã quét chữ mọi trấn, thành (ai đứng đâu, câu trả lời không lỗi); mới xem tận mắt khách điếm ở Dực Kinh; chưa có nơi nào ra cảng vụ |
| H10 | `?dd=1`, bấm nơi có người trông (quán trọ, y quán, chợ ở thôn) | Đứng quầy là chính người trông (chân dung của họ, «tên · vai»), câu hỏi theo loại nơi; thêm nút «Tương tác» | ✅ y quán, chợ |
| H11 | Bấm «Tương tác» | Mở menu người đó (chào, trò chuyện, biếu quà, dò hỏi, «Xem» thông tin) | ✅ 1280 |
| H12 | Nơi «của bạn» (lò rèn, nhà, tủ thuốc) | Không có người đứng quầy, các nút góc phải dưới hiện như thường | ✅ lò rèn · ⬜ tủ thuốc |
| H13 | Người trông đứng quầy; bấm «Tương tác», rồi «Xem» | Cả ba nơi hiện cả người (đầu tới gối), không thấy đường nối ở ngực; dải người và đầu trang «Xem» vẫn là chân dung | ✅ y quán, chợ (PC, điện thoại) · ⬜ người già, người đứng đầu trong game |
| H14 | Người trông đứng quầy, bấm «Tương tác» | Mở menu người (khung giữa màn, phố tối phía sau, dải người ở trên, mục bên trái, hình người vừa phải, «Tương tác» ngay dưới hình, «Thuộc tính» ở đáy khung); người đứng quầy được cất; «Tương tác» trong menu vào trang việc làm | ✅ chợ (PC, điện thoại) |
| H15 | Mở menu người, mục «Thông tin» | Hình người nhỏ hơn, đứng trong khung vòm có nền phố; cột phải: «Trạng thái» (bị thương, bệnh, đói, sung mãn, đan trợ lực; xấu nền đỏ, tốt nền lục), «Nghịch thiên cải mệnh» và «Đồ đang đeo» chỉ khi đủ quen hoặc đã giao đấu, chưa thì ghi «Chưa rõ» | ✅ bị thương, sung mãn, người đã giao đấu (PC, điện thoại) · ⬜ người lạ, đói, bệnh, đan |

Hình: `demo/xem/npc_quay/*.webp`, 16 người, nửa người phóng to (người dùng chọn 2026-12-26, đã so với cắt từ ngực), vẽ bằng `tools/anh/t317_npc_quay.py`. Ai biết gì và cách tính: `demo/ui/hoi_tin.js`.
Chưa làm: chưa hiện khi đã vào trong nhà; nơi đã có người thật đứng đầu (nhà trưởng thôn, võ quán) thì không có người đứng quầy. Tắt: `?hoi=0`.

## Menu cuộn tranh và cảnh địa điểm (2026-12-26)

`cuon.css`, `cuon_kn.js`, `cuon_cg.js`, `cuon_canh.js`, `gd_ngan.js`. Cách chạy: cổng 8810, vào ván, bấm chân dung góc trái dưới; cảnh thử `gd_tui` có sẵn đồ.

| # | Làm gì | Mong đợi | Đã kiểm |
|---|---|---|---|
| C1 | Mở menu người chơi, lần lượt các mục bên trái | Khung cuộn tranh, tiêu đề đúng mục, «Quay lại» đóng | ✅ 1280 · ✅ 812 (mục chính) |
| C2 | Nhân vật, Chỉ số, Dấu ấn | Toàn thân + thông tin, không hàng nào bị bóp | ✅ |
| C3 | Công pháp: đổi tab Võ kĩ / Ngoại công / Công pháp / Tâm pháp; bấm môn; Vận / thôi | Ô giữa luôn là võ kĩ; vòng quanh chỉ hiện ô của tab, số ô theo đại cảnh giới; popup đóng bằng ✕ hoặc bấm ra ngoài | ✅ 1280 · 812 (đồ cấy tay) |
| C4 | Nút «Cảnh giới» góc phải dưới: hai tab Cảnh giới / Đột phá; bấm các nút phần phụ | Menu riêng, không cột mục; phần phụ bật popup. Ván mới chưa thấy nút (hiện khi lên nấc, bị thương hoặc tu vi đủ gần) | ✅ 1280 · 812 (đặt nấc tay) |
| C4b | Mở menu nhân vật; nút «Công pháp», «Hệ thống»; bánh răng | Menu nhân vật chỉ còn Nhân vật, Quan hệ, Nhà và tiền (có tab Gia phả), Túi đồ; Công pháp, Cảnh giới, Tuỳ chọn không cột mục; Hệ thống có cột riêng | ✅ |
| C5 | Túi đồ: bấm từng món, lọc loại | Lưới ô có biểu tượng, chi tiết món đúng | ✅ |
| C6 | Quan hệ: bấm thẻ một người cùng nút | Ngăn đóng, mở menu người đó | ✅ |
| C7 | Người ở nút khác: bấm thẻ | Mở menu người, không lỗi | ⬜ |
| C8 | Công Pháp Các | Kệ thẻ, nút mua ở đáy thẻ | ✅ 1280 |
| C9 | Mở quán trọ, y quán, chợ, lò rèn, bãi ngoài | Nền đổi theo nơi, đèn lồng tên, người đón sau quầy, danh sách việc không bị che | ✅ |
| C10 | Bấm một người → hồ sơ → «Tương tác» → chọn việc | Popup nút biểu tượng; khung thoại sạch hai người hai bên; bấm hộp lời thì về hồ sơ | ✅ 1280 · ✅ 812 |
| C10b | Đang nói bấm kính lúp, rồi đóng hồ sơ | Hồ sơ không có «Tương tác»; đóng thì còn khung thoại | ✅ |
| C10c | Người ở địa điểm khác: «Tương tác» | Đi tới đó rồi mới bật popup; không có đường thì báo | ◐ |
| C10d | Dò hỏi (hỏi về ai), kẻ tới gây sự, gặp dọc đường | Lựa chọn hiện trong khung thoại; không kẹt | ⬜ |
| C11 | Phố | Nhà nhỏ hơn trước, thoáng | ✅ |
| C12 | `?gd=cu` | Giao diện cũ, không lỗi | ✅ mở hồ sơ |
| C13 | Người chơi chơi thử | — | ⬜ |
| C14 | Vào một địa điểm có chủ quầy; thử cả chợ, lò rèn (nhiều việc) | Nút hành động rải trong cảnh như mẫu D (≤7 việc: so le hai cột; 8–12 việc: ba cột), không đè quầy, hàng người, thanh máu; bấm làm việc như cũ. Trên 12 việc thì về cột | ✅ quán trọ, chợ, lò rèn · 1280 · 812 |
| C15 | Ở địa điểm có chủ quầy: mở menu / hộp thoại; đang mở «Hỏi thăm» bấm phím `c`; ván mới đọc góc trái | Người đứng quầy và danh sách hỏi không đè lên menu; nhật ký hé ở góc trái dưới, không chồng thẻ mục tiêu; ngăn menu không còn hộp «Mới trong Hồ sơ», nút Cảnh giới có chấm đỏ khi mới mở | ✅ 1280 |
| C16 | Mở lần lượt các mục menu, Cảnh giới, Công pháp, hồ sơ người khác | Mỗi mục một nền vẽ riêng, góc khung có hoa văn, tiêu đề có mây hai bên, cành mai góc dưới phải; chữ và nút không bị che | ✅ 1280 · 812 |
| C17 | Màn chỉ số (xem C21); «Nhà, tiền»: mua lương, thuê người, nút «Hồ sơ nhà» | Mỗi tab một nhóm số; ba thẻ Kho và tiền / Người trong nhà / Nhà và công trình, nút bấm chạy như cũ; hồ sơ nhà bật popup | ✅ mua lương · 1280 · 812 (◐ thuê, xây, nhà nhiều công trình chưa thử) |
| C18 | Màn đầu: bấm từng xuất thân, «Đổi ngẫu nhiên», «Thêm», «Bắt đầu»; mở bản đồ | Nhân vật toàn thân bên trái, mỗi xuất thân một cảnh, chỉ thẻ đang chọn hiện chữ; bản đồ có nút và chú giải cùng chất liệu, viền khung | ✅ chọn, bắt đầu, bản đồ · 1280 · 812 (◐ «Thêm», «Tiếp tục» chưa bấm) |
| C19 | Hàng nút góc phải dưới | Còn Hành động, Công pháp, Cảnh giới (khi đã mở), Túi đồ, Hệ thống; Quan hệ xem trong menu nhân vật | ✅ |
| C20 | Mở menu nhân vật (tab Tổng quan) | Ba cột: khung Thân thế + Người đời bên trái, nhân vật giữa, khung Sức chiến + Trạng thái bên phải; cột mục còn 4 nút (bỏ «Chỉ số») | ✅ |
| C21 | Bấm «Xem mọi chỉ số» | Tab «Sức mạnh»: khung Thanh chính, Căn cốt (◆ chính, ◇ phụ), Chiến đấu, Tu hành, Nghề; tab «Tư chất»: Hành, Binh khí có thanh theo trần; bấm «Nhân vật» để về | ✅ |
| C22 | Bấm «Phong thái» | Popup đồ ẩn thân, thế lực, binh khí tu, thể hiện; bấm «Mặc đồ ẩn thân» thì tấn công, phòng ngự giảm | ✅ |
| C23 | Mở menu Nhân vật, Nhà và tiền, Cảnh giới | Tab ngang nằm đáy ngăn; đỉnh khung nội dung ngang đỉnh cột mục trái | ✅ |
| C24 | Tab đáy ngăn, màn Nhân vật | Tab là tấm bảng nổi, tab chọn nền gỗ chữ vàng; tiêu đề chữ mực trên giấy, không còn vệt mực; nhân vật không chạm hàng tab, sau lưng chỉ còn nền | ✅ |
| C25 | Menu «Nhà, tiền» | Chỉ xem (thông tin nhà) và quản người (cho nghỉ, sai người hầu, tuỳ tùng, gia sư, quỹ, đề xuất, chọn lứa trại); không còn mua bán, xây, thuê | ◐ đã thử với người hầu |
| C26 | Nhà của bạn: «Kho nhà», «Sửa sang, xây dựng», «Bảng tuyển gia đinh», «Làm vườn»; chợ: «Mua bán nhà», «Làm công, ở nhờ»; quán trọ: «Thuê chỗ ngủ» | Bật bảng nhỏ, chỉ hiện khi có việc làm được; bấm chạy như nút cũ, «Xong» đóng | ◐ đã thử thuê người, mở bảng mua bán; chưa thử vườn, trại, thuê trọ, làm công |

Lỗi đã biết: hộp nhật ký góc trái có thể đè đèn lồng tên nơi khi mới mở; đèn lồng rộng quá với tên ngắn. Chưa làm: tham ngộ công pháp chọn loại (tăng theo tu luyện / chiến đấu / lượt dùng), đồ ẩn thân thành trang bị của thế lực ám sát.
| C27 Treo bảng: ở nhà «Bảng tuyển gia đinh», chọn vai + mức công | Không thuê ngay; bảng hiện «chờ sang tháng» | ✅ |
| C28 Sang tháng, mở lại bảng (hoặc menu «Nhà, tiền») | Có người xin (tối đa hiện 5, kèm cảnh giới, công); «Nhận» thì vào nhà, bảng gỡ | ✅ |
| C29 Người đại cảnh giới cao hơn chủ hẳn | Ít / không xin | ✅ (cảnh `gd_bang_tuyen`: tối đa nấc 10 với chủ nấc 4) |
| C30 Người chơi ghi tên vào bảng của nhà NPC (ở nút đó, «Làm công, ở nhờ») | Sang tháng được nhận hoặc bị gỡ kèm nhật ký | ◐ nhận đã kiểm bằng gọi hàm; chưa bấm thử |
| C31 NPC chủ nhà thuê | Chỉ thuê qua bảng; bot + tất định 2 làng × 12 tháng đạt | ✅ |
| C32 Đơn xin việc ghi giá mong muốn | Người đòi thêm hiện «đòi X bạc (treo Y)», người khác «nhận X»; «Nhận» thì trả đúng X | ✅ |
| C33 Treo bảng gia sư | Hiện chưa ai xin (lương gốc 0,3 quá thấp so với mất 30 % tinh lực) | ◐ chờ chốt lương |
| C34 Hệ thống → Đạo tu | Không còn nút mua, góp vốn, tiền trang, săn, luyện nghề, «Cách tu ở đây»; còn tĩnh toạ, chọn thanh | ✅ thôn và một trấn (cảnh `gd_tui`) |
| C35 Ở chợ / y quán / lò rèn / quán trọ / bãi ngoài / nhà trưởng thôn / công pháp các | Có nút việc tương ứng, bấm ra bảng nhỏ, bấm mua / góp / luyện thì trừ bạc hoặc tinh lực | ✅ mở mọi bảng; bấm thử góp vốn, luyện nghề, mức ăn, săn |
| C36 Đấu giá, đổi cống hiến, nhờ luyện đan, khai vật quý, đội săn săn yêu thú | Nút nằm ở địa điểm khi đủ điều kiện | ⬜ trạng thái thử chưa phát sinh |
| C37 Có người hầu: ở «Nhà của bạn» bấm «Sai người hầu» | Có nhờ mua, bán, hỏi sản vật, sai đi hái / tìm khoáng; menu «Nhà, tiền» không còn các nút này | ✅ |
| C38 Chọn xuất thân rồi vào game | Chân dung màn chọn, góc trái dưới và trong menu là cùng một người | ✅ |
| C39 Mở lần lượt các menu | Không thấy thanh cuộn, vẫn cuộn được bằng con lăn; nền và hoa văn mờ hơn chữ | ✅ |
| C40 Menu Nhân vật → Đạo tu | Có ở menu chính, không còn trong Hệ thống; không có nút hành động | ✅ |
| C41 «Nhà của bạn» → «Tĩnh toạ, tu luyện» | Chọn thanh, tĩnh toạ được; hiện bảng «Kết quả» (tinh lực, tiến độ) | ✅ tĩnh toạ; ⬜ phá quan, luyện hoá |
| C42 Bấm mua món đắt | Hỏi trước, chưa trừ bạc; «Đồng ý» mới mua rồi báo kết quả | ✅ hỏi; ⬜ sang tháng, cho nghỉ, góp vốn |
| C43 Bấm nút «Nhật ký» | Mở bảng «Nhật ký» có hai tab Nhật ký, Tin tức | ✅ |
| C44 Menu chính | Có mục «Việc đã làm», «Sổ tay»; không còn nút «Hệ thống»; «Mô phỏng» mở bảng riêng | ✅ |
| C45 Bấm Bản đồ | Mở bản đồ ô vẽ tranh: núi, rừng, sông, đường, làng trấn; nơi đang đứng có nhân vật đứng cạnh | ✅ |
| C46 Chọn một nơi → «Đi» | Đi từng ô, tới nơi thì vào nơi | ✅ một chặng Hạnh Lộ Trang → Nhạn Đài Thôn |
| C47 «Bản đồ lớn» trong bản đồ ô | Mở bản đồ toàn cảnh cũ | ⬜ |
| C48 Mở bản đồ | Ô to sẵn (màn cao khoảng chín ô); nút ＋ － đổi mức | ◐ mức mặc định đã xem ở 900 px |
| C49 Bản đồ: người trên ô | Chỉ người chơi hiện hình (hình thử); người khác là chấm số | ✅ |
| C50 Người lạ / kẻ thù trên ô | Chấm số; viền đỏ khi có kẻ thù | ⬜ chưa thấy tận mắt chấm viền đỏ |
| C51 Bản đồ: HUD | Chân dung, ba thanh, nút góc, Nhật ký hiện đè lên bản đồ; ô tin nằm bên phải | ✅ 1600×900 |
| C52 Bản đồ: sương | Chưa thấy phủ xám kín, đã thấy xám nhẹ, trong tầm sáng | ✅ (xám nhẹ ◐) |
| C53 Dải chân dung | Người quanh đây ở đầu màn, viền xanh/đỏ, chỉ ghi cảnh giới đã biết; bấm thì nói chuyện | ✅ trong nơi; ⬜ ngoài đường |
| C54 Bản đồ: cỡ nơi | Làng khoảng 4×3 ô, trấn, thành to dần; tên nằm dưới tranh; người chơi cao một ô rưỡi | ✅ làng và kinh thành; ⬜ trấn, trại |
| C55 Bấm vào khổ đất của một nơi | Chọn đúng nơi đó; bấm vào mỏ, thảo dược trên đó thì vẫn chọn được dấu | ◐ bấm mép phải làng: đúng |
| C56 Nút góc | Góc trái trên còn «Nhật ký», «Tuỳ chọn»; góc phải dưới có «Hệ thống» (mở mô phỏng) | ✅ |
| C57 Góc phải dưới | Một hàng: Công pháp, (Cảnh giới khi mở), Túi đồ, Hệ thống, Sang tháng; «Hành động» ở hàng trên khi đang trong nơi, ẩn trên bản đồ | ✅ 1600×900; ⬜ điện thoại |
| C58 Nơi hoang, mỏ, bí cảnh | Hang, miếu, trại nhỏ hơn làng; dấu mỏ, bí cảnh nhỏ (dưới nửa ô) | ◐ xem hang; ⬜ trại |
| C59 `?noi=thang`, `?noi=cheo` | Đổi sang tranh chính diện ngang / góc chéo để so | ✅ làng, kinh thành |
| C60 Mặc định | Tranh nơi chính diện nhìn từ trên xuống (thấy sân, mái) | ✅ làng, kinh thành |
| C61 Tài nguyên trên bản đồ ô | Không dấu mỏ, thảo dược, ổ thú, nơi kín nào nằm trong khổ đất một nơi; đi từ nơi ra lâu hơn trước (trung bình ~2 giờ) | ✅ 111 điểm, 0 trong khổ, 0 bị bỏ; dot44, 44b–d đạt |
| C62 Bãi có tồn (cảnh `bai_hai`) | Đứng ở bãi: thẻ ô ghi số vật còn; hái tốn 2 giờ, tồn giảm; dưới 3 vật dấu tắt, hết thì nút mờ | ✅ tự kiểm: tồn 7→5, tốn 2 giờ, nộp phí chủ đất |
| C63 Trong nơi | Không còn «Hái thuốc / săn thú», «Tìm khoáng», «Khai khoáng», «Leo núi» ở địa điểm | ✅ quét mọi nơi |
| C64 Tồn qua năm | 51 bãi, 36 tháng: bãi đủ hiện dấu khoảng 14–20, không đầy khắp | ✅ |
| C65 NPC hái ở bãi | Dùng chung tồn; bãi nhiều thú thì dễ bị thương; bãi còn ít thì được ít bạc | ✅ đo 3 ván × 24 tháng: thu nhập như trước, chuyến hái giảm 1/3 |
| C66 Thẻ ô (cảnh `the_o`) | Rê chuột lên ô: thẻ cạnh con trỏ, có viền ô; bãi ghi số vật còn + icon, nguy hiểm, chủ, tâm lực đi; ô đang đứng ghi «Bạn đang ở đây»; rời chuột hay bấm thì tắt; ô chưa biết không lộ đất, tài nguyên | ◐ đã thử bãi và làng; ô chưa biết, mép màn chưa thử; chạm (điện thoại) không có thẻ |
| C67 Icon vật | Túi đồ: dược liệu, khoáng, phụ liệu, phần yêu thú hiện icon riêng, không dùng hình chung | ✅ thử 8 món; người dùng chưa soát đủ 96 |
| C68 Thẻ vật trong túi (cảnh `gd_tui`) | Viền ô theo phẩm; rê chuột: tên, phẩm, công dụng, giá bán ở đây; vũ khí, thú, nhẫn so với món đang dùng (▲▼) hoặc ghi ô trống; rê ô trang bị thấy «Đang dùng»; bấm thì thẻ tắt | ◐ đã thử vũ khí (lam so trắng), thú vào ô trống, nguyên liệu; nhẫn, đan, ám khí, giá bán chưa thử; không có trên điện thoại |
| C69 Bảng Nhiệm vụ (cảnh `nvu`) | Đột phá đứng đầu, ghi các thanh còn thiếu; nợ ghi hạn, bạc; bấm nợ thì vẽ đường tới nơi có tiền trang gần nhất; bấm đột phá mở Đạo tu; bấm tiêu đề thì thu gọn; mở menu, trận, vào trong nơi thì ẩn | ◐ đã thử đột phá, nợ; việc nhận ở bảng treo (yêu thú, truy bắt, gom liệu) và thu gọn chưa thử |
| C70 Thẻ chân dung nền giấy | Dải người trên bản đồ và thẻ ở Hồ sơ → Quan hệ có nền giấy, viền nâu; người thân thiện / thù vẫn viền xanh / đỏ; mặt giữ nguyên | ◐ đã xem hai chỗ; viền xanh, đỏ và điện thoại chưa thử |

## Màn «Cơ nghiệp», bước 1: vườn dược (2026-12-28, cảnh `co_nghiep`)

Mở: ở nhà mình có vườn, bấm «Làm vườn» (thay hộp nút cũ, C26). Kế hoạch: `docs/superpowers/plans/2026-12-28-co-nghiep.md`.

| Làm gì | Mong đợi | Đã kiểm |
|---|---|---|
| Mở «Làm vườn» | Tranh vườn + số bên trái; người làm, mối hàng, thẻ ô đất bên phải | ✅ |
| Bấm một ô | Ô viền đỏ; nút bón / đổi đất theo ô đó | ✅ |
| Bón đất | Trừ bạc, bảng «Kết quả», màn vẫn mở | ✅ |
| Mua giống, gieo | Thẻ ô hiện cây, thanh lớn, số tháng còn lại | ✅ |
| Ô «+ Treo bảng thuê» | Mở «Bảng tuyển gia đinh»; treo rồi thì thẻ ghi «Đang treo bảng» (hoặc số đơn) | ✅ |
| Có người làm | Thẻ có chân dung, «chăm n ô», vườn thêm ô | ✅ (gán thẳng, chưa thuê qua đơn) |
| 812×375 | Hai cột cuộn riêng, không lộ thanh cuộn | ✅ |
| Người làm, mối hàng | Thẻ chân dung + tên như dải «người đang ở đây»; số liệu, nút nằm ngoài khung; ô «+» ở mối hàng là «Tìm mối» | ✅ |
| Tìm mối | Người làm mối hiện thành thẻ | ✅ |
| Thôi mối, lấy vào túi, mở thêm ô, sang tháng thu hoạch | Như mã vườn cũ | ⬜ |

Chưa làm: trọ, xưởng, nhà ở, công trình NPC (bước 2–4); dải chuyển công trình ở đáy hiện từ bước 2.

## Hình ghép nhân vật (2026-12-30)

| Làm gì | Mong đợi | Đã kiểm |
|---|---|---|
| Nhiều người đứng cạnh nhau (ảnh cả người) | cắt cùng một mức, người cùng cỡ | ✅ trình duyệt, 120 người đều 822×1098 |
| Áo tn06, tn14, tn25 | không ai mặc | ✅ trình duyệt |

Chưa làm: dáng đứng còn đơn điệu, mặt nam ghép gần như một khuôn, ảnh người già khác nét.

## Người trẻ dùng ảnh liền khối (2026-12-30)

Cách chạy: `demo/index.html?dd=1`, vào ván, bấm một người.

| Làm gì | Mong đợi | Đã kiểm |
|---|---|---|
| Xem dải người, danh sách | ảnh từ ngực trở lên, thấy rõ mặt | ✅ trình duyệt, 3 người |
| Mở hồ sơ một người trẻ | cả người tới dưới cẳng chân, không thấy bàn chân | ✅ trình duyệt, 1 người |
| Nhân vật chính | vẫn ghép lớp, đổi ngẫu nhiên được | ✅ |
| Người già, người đứng đầu | giữ ảnh cũ | ◐ đếm được 29 người, chưa xem từng ảnh |
| Khung «Tương tác», hỏi thăm | khung trò chuyện: phóng cho cùng cỡ nhân vật ghép, từ đùi trở lên, phần dưới khuất sau hộp lời | ◐ khung trò chuyện ✅ (1024×768, 1280×720), hỏi thăm ⬜ |
| `?cd=ghep` | về bộ ghép cũ | ⬜ |

Tách nền (2026-12-30): tô nền xanh bằng FLUX (xanh.py) lấy mặt nạ, khe tay/nách sạch, soi 60 người trên nền đậm ✅; chân dung 60 người cùng cỡ, mặt cùng mức ✅.

Lỗi đã biết: mép tay áo trắng phóng to còn hơi răng cưa; ảnh người già, người đứng đầu khác nét với ảnh mới.
| Đứng trong nhà, bấm «Tương tác» với người ngoài phố | ra phố và mở hàng nút việc (trước đây không có gì xảy ra; sửa 2026-12-30, gd_pho.js gap) | ✅ trình duyệt |
