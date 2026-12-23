# Chế tác

## Bước 6.5a (`184` P0–P1): rèn tất định, danh mục pháp bảo
Chạy: `node tools/test/ca.js dot65 '?dd=1' 0`.

| Làm gì | Mong đợi | Đã kiểm |
|---|---|---|
| Lưu ở lò, rèn, nạp lại, rèn | cùng thành / hỏng, cùng màu | ✅ dot65 (node) · ⬜ bấm tay |
| Trước mẻ đó, rèn món khác / cùng món giai khác | mẻ vẫn ra như cũ (cùng tháng) | ✅ dot65 |
| Rèn nhiều mẻ một công thức trong tháng | các mẻ ra khác nhau | ✅ dot65 |
| Vào tiệm rèn mua công thức (mặc định) | không có 13 món mới; Hộ Thể Chung vẫn bán | ✅ dot65 · ⬜ bấm tay |
| `?pb=1`: mua công thức Huyết Ngọc Bội (Sơ), rèn | mua và rèn được, dòng món ghi «chưa dùng trong trận» | ◐ dot65 (mua, rèn; chưa xem chữ) |
| Đan, vũ khí luyện / rèn | như cũ, chỉ khác là tất định | ◐ cùng đường mã, ca chỉ rèn pháp bảo và vũ khí |
