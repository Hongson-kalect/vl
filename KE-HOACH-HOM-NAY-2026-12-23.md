# Bàn giao phiên 2026-12-23

Đọc file này trước khi làm tiếp `KE-HOACH-CODE-EA.md`. Cập nhật sau mỗi bước.

## Đã xong, đã đẩy lên main
| Bước | Làm gì | Ca kiểm | Trọn bộ lúc đẩy |
|---|---|---|---|
| 3.7 | Người đứng đầu nơi nhỏ | `dot37` | đạt |
| 3.8 | NPC tự tìm cách ngộ công pháp | `dot38` | 93/93 |
| 3.9 | Nơi kín, biết qua lời kể | `dot39` | 93/93 |
| 3.10 | Sổ tay, lọc tin, thế lực đổi mục tiêu | `dot310` | 101/101 |
| 6.1 | Hạt ván, xuất thân | `dot61` | 87/87 |
| 6.2 | Mô phỏng theo tháng | `dot62` | 101/101 |
| 6.3 | Độ chắc chung, Tự vận | `dot63` | 105/107, sửa ca `dot13` (tính trần sai) rồi chạy lại riêng: 2/2 |
| 6.4 | Cải mệnh, bảng trần chung | `dot64` | 110/110 |
| 6.5a | Pháp bảo P0–P1 | `dot65` | đạt |
| 6.6 | Dược đồng, Con nhà tội đày | `dot66` | 95/95 |
| 6.7 | Mối nguy đầu ván theo xuất thân | `dot67` | 113/113 |
| 6.8 | Màn đầu, mở dần giao diện | `dot68` | 104/104 |

## Đang làm
Không còn việc dở; mọi nhánh của agent trong bảng trên đã gộp vào main.

## Đã kiểm trên trình duyệt
- Bot 60 ngày không lỗi sau 3.10, 6.3, 6.4, 6.8; sau 6.7 bot 300 ngày với cả ba xuất thân, không lỗi.
- Đã nhìn: sổ tay, màn đầu, mở dần nút, bảng Tự vận (cả điện thoại ngang), hộp ba thẻ cải mệnh, trang mở đầu, «Sắp có chuyện», bảng bắt phu, người cùng làng.
- Chưa nhìn: hộp cải mệnh trên điện thoại, nút trả nợ lò ở trấn, bảng trần trong Hồ sơ.

## Cần bạn chơi thử hoặc nhìn bằng mắt
- Màn đầu và mở dần giao diện: `test_case/khoi_dau.md`.
- Sổ tay, lọc tin: `test_case/so_tay.md`.
- Mô phỏng theo tháng: `test_case/mo_phong.md`.
- Tự vận, phá quan hai bước, nhất là trên điện thoại: `test_case/tu_hanh.md`, mục «Bước 6.3».
- Cải mệnh (hộp ba thẻ, bảng trần trong Hồ sơ): `test_case/tu_hanh.md`, mục «Bước 6.4».
- Mối nguy đầu ván (trang mở đầu, «Sắp có chuyện», bảng bắt phu, trả nợ ở trấn): `test_case/khoi_dau.md`, mục «Bước 6.7».

## Câu hỏi chờ bạn chốt
1. **Mô phỏng có cho biết trước phá quan qua hay hỏng không?** Hiện có. **Đã chốt 2026-12-24: giữ.** Lý do: mô phỏng là lợi thế riêng của người chơi và đã phải trả phí; nếu thấy quá lợi thì cho riêng phá quan ra số khác.
2. **NPC mạnh nhanh:** nấc trung bình năm 30 khoảng 9,5. Đã tra 2026-12-24: số «trước đó khoảng 4» là đo thiếu, game thật vốn đã cao; phần lên nhanh chủ yếu do NPC ăn vật tu hành (`test_case/so_lieu_tinh_chinh.md`). Đề xuất: không sửa vội, chỉnh sức vật tu hành lúc cân số.
3. **Bạc đọng:** tiền gửi khoảng 2 triệu sau 30 năm. **Đã chốt 2026-12-24: để tới lúc cân số.**
4. **Thế lực đổi mục tiêu** dồn quanh năm thứ 11, một nửa sang «làm giàu». Đề xuất: để tới lúc cân số.
5. **Người chơi yếu đi sau khi sửa né tránh bị cộng hai lần.** Tỉ lệ thắng địch cùng nấc bậc «vừa»: nấc 3 91 → 86 %, nấc 6 45 → 32 %, nấc 9 53 → 37 %, nấc 13 63 → 49 %. **Đã chốt 2026-12-24: né của người chơi giống NPC**, tức giữ bản sửa; đã kiểm hai bên cùng công thức.
6. **Thẻ cải mệnh «trong trận» chọn được nhưng chưa có tác dụng** (chờ `182` Đ3), mà lựa chọn là cả đời. **Đã chốt 2026-12-24: ẩn tới 7.5; đã làm.**
7. **Dược đồng đôi khi không gặp mối nguy tháng 6** (đo 1/20 hạt; bot hạt 7 cũng gặp), vì nơi kề cũng khổ nên dân không có chỗ bỏ đi. **Đã chốt 2026-12-24: chọn làng khác lúc tạo ván; đã làm, 25/25 hạt đúng tháng 6.**
8. **Luật «Biếu bạc»** (`183` §4) chưa duyệt, nên mối «thầy trọng thương» của Dược đồng đang thay bằng thuế nặng. Đề xuất: giữ thuế nặng cho bản EA.

Các mục nhỏ hơn: dòng ⬜ trong `the_gioi/CAN-DUYET-LAI.md`.

## Để sau
- **Giao diện** (người dùng 2026-12-24: «rất xấu»). Xem lại thấy chủ yếu do làm chưa tốt, không phải do phong cách: 20 cỡ chữ, 128 mã màu, 208 chỗ đặt kiểu riêng trong mã; biểu tượng emoji lẫn nét vẽ; nhật ký chữ mờ đè lên cảnh; điện thoại ngang: số khí huyết đè tinh lực, nút «Hành động ở đây» đè hàng nút. Cách làm đề nghị: một màn mẫu, chốt cỡ chữ, màu, khung, biểu tượng, rồi áp cho các màn còn lại.
- Thủ lĩnh mới làm đổi mục tiêu thế lực (`154` E1); đo «đứng đầu võ lâm» (cần đại hội, `154` E2).
- Mục «Băng của mình» trong sổ tay (chờ `169` M1).
- `x11` chạy chính văng lỗi; `x12`, `x29` chưa tính 52 công thức pháp bảo.
- Màn điện thoại ngang (812×375): thanh trên bị chồng chữ, số khí huyết đè lên tinh lực; để cùng đợt giao diện.
- Chân dung ba xuất thân đang chung một gương mặt.
- Cải mệnh: mô phỏng dừng hỏi (`182` Đ5); thẻ Linh mẫn chưa cảnh báo khi bị cắt trần.
- Có sẵn từ trước: né bị động của công pháp không có tác dụng (né gốc bằng 0); lên nấc bằng tu thường không làm người quanh chú ý.
- Mối nguy ở bản đồ đầy đủ: tội đày, dược đồng chưa có (`chinh_sach.js` chỉ chạy ở Đại Dực).
- Đo cân bằng bạc ba xuất thân và mốc nấc 3–4 ở tháng 10 bằng kịch bản có tu luyện; lần đo này không luyện nên chưa kết luận được.
- Trò nhỏ 6.11 (`185` T2–T7): móc `THT.tro` đã có.

## Bước kế
6.5 P2 xong 2026-12-24 (`demo/he/phap_bao.js`). Tiếp: 6.9 (Opus), 6.10 (Sonnet), 6.11: làm chức năng trước với hình tạm, chưa trau chuốt cho tới khi chốt phong cách giao diện (người dùng 2026-12-24); một trò mẫu rồi Sonnet.
