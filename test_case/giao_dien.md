# Giao diện mới (đợt 1) — test case

Cách chạy: cấu hình `demo` cổng 8810, `index.html?dd=1`; thêm `&gd=cu` để xem giao diện cũ.

| Làm gì | Mong đợi | Đã kiểm |
|---|---|---|
| Vào ván, ra phố (812×375 và 1280×800) | Cột trái Tuỳ chọn, Bản đồ; cột phải Nhân vật, Túi đồ, Kĩ năng, Thiên cơ, Mô phỏng; chân dung, khí huyết, tinh lực, bạc sát đáy | ✅ |
| Bấm «Sang tháng» | Sang tháng như nút ✦ cũ; đang có sự kiện thì mờ | ✅ |
| Bấm Nhân vật, Túi đồ | Ngăn mở, cột phải và «Sang tháng» ẩn | ✅ |
| Bấm Bản đồ, Tuỳ chọn, Kĩ năng, Thiên cơ, Mô phỏng | Mở đúng ngăn | ⬜ |
| Bot `?bot=7&kieu=khon&ngay=60&buoc=1200&tre=1` | Không lỗi JS | ✅ |
| 812×375: phố, hồ sơ, bảng hành động: chữ giao diện ≥ 11 px thật, nút ≥ 44 px | Đạt (không tính phần trong cảnh) | ✅ |
| 812×375 mở bảng «Hành động ở đây» | Bảng nằm trọn trong màn, cuộn được | ✅ |
| Mở «Bản đồ ô» | Phủ đúng màn; chân dung và chỉ số ẩn | ◐ |
| `&gd=cu` | Khung cũ co giãn như trước, không lỗi | ✅ |
| 812×375, 800×360: phố, nhà, 6 ngăn: chữ ≥ 11 px thật | Đạt | ✅ |
| Phố: trong một nhà có người thù ≥ 50 / quen ≥ 20 (số tạm) | Chấm số viền đỏ / xanh lá | ◐ mới thấy trường hợp xanh |
| Mở hộp thoại, hộp chặn cổng | Ẩn chân dung, nút hai bên, «Sang tháng» | ✅ |
| Mở «Túi» | Ô trang bị hai cột, có icon; ô trống icon mờ | ✅ |
| Bản đồ ô trên điện thoại | Phủ màn, chân dung nhỏ cùng chỉ số trên thanh | ✅ |
| Trận (dựng bằng lệnh) | Bảng trận đọc được, nút to | ◐ chưa bấm ×1/×2/×4 |
| Màn đầu 812×375 | Thấy cả ba thẻ và «Bắt đầu» | ✅ |
| Bot 7, 60 ngày; `&gd=cu` | Không lỗi JS | ✅ |

Đã biết: nút hai bên đè lên nhà ở phố; nhật ký góc che một phần cảnh; thẻ nhiệm vụ và chip «Đang có sự kiện» chưa theo kiểu mới; bên trong các ngăn mới đổi màu, chưa đổi bố cục.

Chưa làm: trận, bản đồ, nhãn số người, hồ sơ và túi đồ theo mẫu; thử điện thoại thật.
