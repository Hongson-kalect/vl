# Trang xem bản đồ thế giới (zoom, vùng, vào nút / địa điểm) — 2026-12-02

> **[ĐÃ CÀI, giao diện tạm]** Mở: `http://localhost:8810/xem_ban_do.html` (server `demo`; cổng 8810 hay bị chiếm → thêm tạm cấu hình cổng khác như ghi trong CLAUDE.md). Code: `demo/xem_ban_do.html`, `demo/xem/xbd.js`, `xbd.css`. Dữ liệu sinh: `demo/xem/data_vung.js` (tools/he/x06), `demo/xem/data_hd_all.js` (tools/he/x03). Độc lập với ván chơi: không sương mù, vào nút nào cũng được.

## Dữ liệu đã đủ chưa?
Đủ để dựng, **trừ vùng** (chưa có nên đã chia):
| Cần | Có? | Nguồn |
|---|---|---|
| 210 nút (toạ độ, tầng, loại, nước, môi trường, thế lực, mô tả) + 312 cạnh | ✅ | `DATA.ban_do` |
| Vùng | ❌ → đã chia: 19 vùng / 7 nước (k-means theo toạ độ; tên "Vùng <đô thành>" hoặc "<hướng> <nước>", **đổi tay được** ở `du_lieu/vung_ban_do.json` rồi `node tools/he/x06_chia_vung.js --giu-ten`) | x06 |
| Ảnh nền bản đồ | ✅ (1024², mờ khi phóng rất sâu) | `anh_nen/ban_do_the_gioi.webp` |
| Địa điểm Tab 1 / Tab 2 (187 khu) | ✅ | bước 1, 3 |
| Hành động theo loại địa điểm + điều kiện | ✅ (62; 23 đã chạy trong game) | the_gioi/85 |
| Cảnh nội bộ thế lực | ✅ (8 mẫu) | the_gioi/89 |
| Sự kiện | ✅ 1148 nội bộ thế lực (gắn nút / địa điểm), 95 lặp lại + 26 chuỗi (gắn loại địa điểm + môi trường) | `DATA.su_kien` … |
Thiếu / yếu: vùng yêu thú (23) và khu sự kiện không có địa điểm con (chỉ thông tin thú); địa hình theo khu (nền Phố chính chọn theo nước).

## Dùng
- **Zoom**: cuộn chuột / chụm hai ngón / nút ＋ － / ⌂ toàn cảnh. **Thu nhỏ**: hiện **tên nước** rồi **tên vùng** thay cho chữ và icon nhỏ (ẩn nút, đường). **Bấm vùng** (khi đang thu nhỏ) → bay vào vùng; mức "nút lớn" hiện T1–T3 + nhãn không chồng; mức "chi tiết" hiện mọi nút + icon ghim.
- **Tìm** nút / vùng (ô tìm), **Vùng ▾** (danh sách theo nước). Bấm nút → panel thông tin (loại, môi trường, thế lực, nút kề, số địa điểm) + **«Vào nút»**.
- **Vào nút** (animation phóng vào → mở cảnh): Phố chính ghép lớp (nền → đường → ô đất → icon), Tab 2 thẻ ngang (hiện cả nơi ẩn), panel bên phải: tổng quan + **sự kiện chung của nút**. Bấm ô / thẻ → **vào địa điểm** (animation phóng vào cảnh bên trong): hành động (nhóm cơ bản / cần điều kiện), sự kiện có thể xảy ra, thẻ nội bộ thế lực nếu là văn phòng. Esc hoặc ✕ để ra từng lớp.
- **Icon**: ● luôn có · 🔑 cần điều kiện · ⏳ theo thời gian · ⚡ khi có sự kiện · 👁 bí mật; nhãn trạng thái: đã chạy trong game / chỉ hiển thị / cần kiểm / để sau. Điều kiện ghi nhỏ bên dưới ("Mở khoá: …", "Làm được khi: …").

## Đã kiểm
Chạy trong trình duyệt: không lỗi console; `XBD.test()` dựng panel cho 210 nút và 2840 địa điểm không lỗi (93 ms); bay vùng, tìm, vào / ra nút, vào / ra địa điểm. Chưa kiểm cảm ứng thật (chụm hai ngón) và màn hình nhỏ.

## Chưa làm / lưu ý
- Ảnh nền 1024 px nên mờ khi phóng sâu; có thể vẽ lại độ phân giải cao hơn.
- Vùng chia tự động: tên và ranh giới là đề xuất. Vùng yêu thú gán vào vùng gần nhất.
- Điều kiện hiển thị dịch từ từ khoá (một số còn thô). Sự kiện lặp lại khớp địa điểm theo loại (`dd_loai`) + môi trường nút — là ước lượng hiển thị, không phải xác suất thật trong game.

## Cập nhật 2026-12-02 (sau khi người dùng thử)
- **Sửa lỗi không bấm được nút / vùng**: trang bắt con trỏ ngay khi nhấn chuột (`setPointerCapture`) nên sự kiện bấm không tới nút; nay chỉ bắt khi đã kéo > 4 px. Đã kiểm bằng **click chuột thật** (bấm vùng → phóng vào; bấm nút → panel; «Đi tới đây»; «Vào nút»).
- **Không có ràng buộc "chỉ vào được khi đi liền kề"**: vào nút nào cũng được. Có **vị trí người chơi** (chấm đỏ "Bạn", mặc định Dực Kinh), nút **⌖** về vị trí, **⌂** toàn cảnh.
- **Đi tự do có ghi thời gian, không chặn**: chọn nút → hiện **đường cạnh ngắn nhất** (vẽ nét đứt đỏ) + km + số chặng + tâm lực ≈ + số tháng thêm (công thức the_gioi/91 §8). «Đi tới đây» ghi vào thanh trạng thái (tháng, tâm lực; rê chuột xem nhật ký); «Đặt vị trí ở đây» đổi chỗ không tốn; ↺ đặt lại. **Số `tamMax` = 100, `tamKm` = 0,35 là TẠM** (đầu `xbd.js`, `CFT`).
- **Icon và chữ to dần khi phóng** (có min / max: icon ×0,9–×3, chữ ×1–×1,5), không còn kích cỡ cố định theo pixel; thủ đô hiện chấm từ mức phóng thấp để bấm được.
