# Chế tác

## Bước 6.5a (`184` P0–P1): rèn tất định, danh mục pháp bảo
Chạy: `node tools/test/ca.js dot65 '?dd=1' 0`.

| Làm gì | Mong đợi | Đã kiểm |
|---|---|---|
| Lưu ở lò, rèn, nạp lại, rèn | cùng thành / hỏng, cùng màu | ✅ dot65 (node) · ⬜ bấm tay |
| Trước mẻ đó, rèn món khác / cùng món giai khác | mẻ vẫn ra như cũ (cùng tháng) | ✅ dot65 |
| Rèn nhiều mẻ một công thức trong tháng | các mẻ ra khác nhau | ✅ dot65 |
| Vào tiệm rèn mua công thức | có 11 món mới dải 2; không có Ưng Nhãn Châu, Lưu Vân Đai, hộ thân; Hộ Thể Chung vẫn bán | ✅ dot65 · ⬜ bấm tay |
| Mua công thức Huyết Ngọc Bội (Sơ), rèn | mua và rèn được, dòng món ghi công dụng ở màu trắng và đỏ | ✅ dot65 (mua, rèn) · ⬜ nhìn dòng món |
| Đan, vũ khí luyện / rèn | như cũ, chỉ khác là tất định | ◐ cùng đường mã, ca chỉ rèn pháp bảo và vũ khí |

## Bước 6.5 P2 (`184` §3): ô pháp bảo, đeo, tác dụng
Chạy: `node tools/test/ca.js dot65b '?dd=1' 0` (37 mục), `dot65b '' 3`, `dot65tat '?dd=1&pb=0' 0`. Tắt: `?pb=0`.

| Làm gì | Mong đợi | Đã kiểm |
|---|---|---|
| Lên Nội Tức / Thông Mạch / Hoá Kình | 1 / 2 / 3 ô; ô khoá ghi «mở ở …» | ✅ dot65b · ✅ nhìn trong Túi (Thông Mạch) |
| Đeo Huyết Ngọc Bội đỏ đúng dải | khí huyết +12 % ở Hồ sơ và trong trận, không +24 %; tốn 1 giờ tinh lực | ✅ dot65b · ✅ bấm «Đeo» trên trình duyệt |
| Tháo, đeo lại nhiều lần | về số cũ; không hồi máu | ✅ dot65b |
| Món dải 2 ở Hoá Kình | còn 36 % công dụng | ✅ dot65b |
| Hổ Phách Hoàn đỏ | tấn công +12 %, khí huyết −5 %; dòng trừ không bị trần cắt | ✅ dot65b |
| Hai Huyết Ngọc Bội đỏ, thêm Ẩm Huyết Hoàn đỏ | 18 %, rồi dừng ở 20 %, báo «Vượt trần, chỉ thêm 2 %» | ✅ dot65b |
| Cộng với cải mệnh khí huyết | dừng ở trần chung 45 % | ✅ dot65b |
| Đeo món kích thứ hai | báo trước, thay món kích cũ | ✅ dot65b |
| Bảng so sánh | đang đeo ↔ món này, số trước → sau, chọn ô | ✅ nhìn ở 1024×768 và 812×375 |
| Chuẩn bị trận | kê món đang đeo | ✅ dot65b (chữ) · ⬜ nhìn |
| Lưu, nạp; bản lưu cũ | còn đeo; bản cũ thì ô trống | ✅ dot65b |

Chưa làm: hiệu ứng kích của 6 món kích, cứu gục của hộ thân, hai món Ưng Nhãn Châu và Lưu Vân Đai (bước 7.5). Mô phỏng không tự đeo món mới.

## Bước 6.10: nguồn pháp bảo cho người chơi

Ca: `dot610`, `dot610tat` (`?pb=0`). Người dùng chưa chơi thử.

| Làm gì | Mong đợi | Đã kiểm |
|---|---|---|
| Vào tiệm rèn khu T4, «Mua pháp bảo» | món bị động và món kích dải 2, chỉ trắng / xanh; mua trừ đúng giá, món đó hết trong tháng | ✅ ca + bấm trên trình duyệt |
| Trân Bảo Các, mua công thức ở chợ | không có pháp bảo; không có công thức dải 3+ | ✅ ca |
| Kho thế lực | thiếu cống hiến / hết suất / đã lấy: không đổi được; tháng sau có lại | ✅ ca; ◐ trình duyệt: chỉ mở bảng |
| Công thức dải 3+ ở thế lực | chức thấp không học được; đủ chức thì học, trừ cống hiến | ✅ ca |
| Thuê thợ rèn | đúng màu theo bậc, bạc vào túi thợ, nạp lại vẫn ra màu ấy | ✅ ca; ⬜ bấm trên trình duyệt |
| Đấu giá | thắng trả ≤ giá đã ra, thua nhận lại đủ, túi đầy thì giữ hộ | ✅ ca; ◐ trình duyệt: chỉ mở bảng |
| Thắng ở di tích bí cảnh | có thể có món vàng / đỏ; kẹt thì mất, đang đeo cũng mất | ✅ ca (kết quả trận giả lập) |
| Hoàn tất cơ duyên quý | có thể có món dải 4 | ◐ kiểm hàm rớt, chưa chạy một cơ duyên thật tới cuối |
| Đeo / tháo / bán / bị lấy món vàng, đỏ | S.bau luôn khớp túi, tin chỉ ra một lần | ✅ ca; ⬜ chưa chạy trận NPC cướp thật |
| `?pb=0` | không việc mới, không S.bau, giá như trước | ✅ ca |

Chưa làm: công thức lớp «sự kiện» và học từ thầy; săn trùm rớt pháp bảo; pháp bảo trong bảng tìm vật.

## Bước 6.9: NPC có cải mệnh và pháp bảo

Ca: `dot69`, `dot69tat`. Người dùng chưa chơi thử.

| Làm gì | Mong đợi | Kiểm |
|---|---|---|
| Vào ván, xem mọi NPC | Qua ranh thì có cải mệnh; không quá ô, không hai món kích, không món nghề, món ẩn | ✅ |
| NPC nấc 13, nấc 9 thiếu `p.cm` | Gán đủ 3 ranh, 2 ranh; xét lại không thêm | ✅ |
| So `XH.sm` trước và sau khi có món | Nhân đúng một lần, lên dải thì tính lại, quá trần thì bớt | ✅ |
| Trận sinh tử, dằn mặt, săn yêu thú | Bất khuất trước hộ thân, mỗi nguồn một lần; dằn mặt không kích | ✅ |
| Đánh NPC đeo Huyết Ngọc Bội | Khí huyết địch cao hơn; NPC không có gì thì y như cũ | ✅ (hàm taDich) |
| Kết liễu, lưu, nạp | Lấy đủ món đúng màu; nạp lại NPC vẫn không có đồ | ✅ |
| Thừa kế; bán khi túng | Món vàng vẫn vàng; không bán món đang đeo | ✅ |
| Món vàng: NPC cướp rồi đoạt lại; nộp khi thua rồi nhận lại; bị chặn cướp sau cơ duyên; NPC đoạt của NPC | Vẫn là vàng, không đếm trong `p.tui` | ✅ |
| Di vật thầy sang trò, tà đạo hút công và cướp một món | Chuyển kèm màu | ⬜ đã sửa mã, chưa có ca riêng |
| Đổi kho, mua ở tiệm | Trừ điểm và ngân khố; trừ đúng giá | ✅ |
| Đặt thợ rèn NPC | Thợ nhận đúng công, màu theo bậc thợ | ✅ (khoáng giả trong ca; khi đo có 23 lượt thật, 7 lượt hết khoáng) |
| Bản lưu cũ, nạp hai lần; lưu rồi chạy 2 tháng | Y hệt | ✅ |
| Mô phỏng qua ranh | Dừng hỏi, chọn xong chạy tiếp, ván thật không đổi | ✅ (hàm); ⬜ bấm nút trong giao diện |
| Thẻ NPC | Chưa quen: «chưa rõ»; giao đấu rồi: thấy | ✅ (chuỗi HTML); ⬜ nhìn trên màn hình |
| Bot trong trình duyệt, 60 ngày, đưa 2 món vào túi | Tự đeo, không lỗi JS | ✅ |
| `?cm=0&pb=0`, 8 tháng (dd) và 5 tháng (bản đồ đủ) | Băm NPCS, S, dãy chung y hệt trước bước này | ✅ |

Chưa làm: đo hệ số bằng trận (7.6); hộ thân, món kích của địch trong trận với người chơi (7.5); mô phỏng tự quyết đang lấy thẻ đầu.

## Lò rèn nhà thợ rèn (2026-12-30)

| Làm gì | Mong đợi | Đã kiểm |
|---|---|---|
| Vào ván thợ rèn, mở «Lò rèn của bạn» | chỉ có Rèn đúc, Luyện rèn (thêm Bán đồ chế tác khi có đồ) | ✅ trình duyệt |
| Rèn đúc → Rèn Thiết Côn | ra một Thiết Côn, trừ khoáng và tinh lực | ✅ trình duyệt |
| Thiếu khoáng | có nút «Mua đủ khoáng»; chợ thiếu thì mua phần đang có | ◐ đã thấy nút, ⬜ chưa bấm lúc chợ thiếu |
| Mua tin khi không đủ bạc | không mất tinh lực, không tính lượt | ✅ trình duyệt |

| Rèn một món → chơi «Vòng sáng» | chạm đúng nhịp thì ra món; chơi hoàn hảo hơn một màu | ✅ người chơi giả; ⬜ người chơi tay |
| Luyện đan → chơi «Giữ / nhả» | giữ kim trong vùng thì ra đan | ✅ người chơi giả; ⬜ người chơi tay |
| Đang trong trò, bấm «Thôi» | không mất nguyên liệu, tinh lực, bạc | ✅ rèn |
| Lò thuê không nhận người thân phận thấp | báo ngay, không mở trò | ◐ sửa sau khi gặp, chưa bấm lại đúng chỗ ấy |

Số tạm (độ khó, mức 60 / 90, nhịp) chờ chơi thử rồi chỉnh.

