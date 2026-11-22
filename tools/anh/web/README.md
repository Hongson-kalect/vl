# Trang chỉnh toạ độ gán

```bash
cd tools/anh/db && docker compose --env-file .env up -d     # bật Postgres (nếu chưa)
python tools/anh/web/server.py                              # http://127.0.0.1:8765  (PORT=... để đổi cổng)
```
- Thẻ **Toạ độ gán của mặt**: kéo chữ thập (đỏ = mày/mắt/mũi/miệng, cam = điểm biểu cảm) hoặc dùng nút / phím mũi tên (Shift = ×5); bước 0.5/1/2/5 px; Lưu điểm này / Lưu tất cả của mặt.
- Thẻ **Trọng tâm chi tiết**: chọn loại, lọc theo mặt nguồn / trạng thái, chọn chi tiết, kéo chấm xanh; Lưu trọng tâm; Đạt / Loại / Chưa duyệt. Chi tiết đang chọn của cả 4 loại được dán lên mặt bên trái để xem kết quả ngay.
- Ctrl+Z hoàn tác thay đổi chưa lưu. Mỗi lần lưu ghi vào bảng `history`.
