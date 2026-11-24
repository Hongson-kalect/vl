# Thanh Hà Thành — cách bật demo và các trang công cụ

Cần: Python 3, Docker Desktop. Mọi lệnh chạy ở thư mục gốc `D:\Code\Game`.

## Bảng tóm tắt

| Trang | Lệnh | Địa chỉ | Cần Docker? |
|---|---|---|---|
| Demo "Ván bài chính" (7 nước) | `python -m http.server 8810 --directory demo` | http://127.0.0.1:8810 | Không |
| Game (bản mô phỏng) | `python -m http.server 8800 --directory game` | http://127.0.0.1:8800 | Không |
| Chân dung ghép thử nghiệm | (cùng máy chủ game) | http://127.0.0.1:8800/chan-dung.html | Không |
| Thử chiến đấu 1v1 | (cùng máy chủ game) | http://127.0.0.1:8800/battle-test.html | Không |
| Bản đồ lớn (nháp) | `python -m http.server 8801 --directory the_gioi/ban_do` | http://127.0.0.1:8801/ban_do_lon.html | Không |
| Trang chỉnh chi tiết nhân vật + chọn chi tiết | `python tools/anh/web/server.py` | http://127.0.0.1:8765 | Có (Postgres) |

Các máy chủ tĩnh (8800/8801/8810) cũng được khai báo trong `.claude/launch.json` (tên `game`, `ban_do`, `demo`).

## 1. Demo game
```powershell
python -m http.server 8810 --directory demo
```
Mở http://127.0.0.1:8810: hiện màn hình chọn nhân vật (chế độ đầu: Thợ rèn ở một làng ngẫu nhiên; bản đồ làm mờ, chỉ sáng nơi đã đi qua). Nếu trình duyệt còn giữ bản cũ, nhấn Ctrl+F5. Bản đồ các điểm đến: `demo/ban_do_tong.html` (cùng cổng).

## 2. Game
```powershell
python -m http.server 8800 --directory game
```
Game tự lưu trong trình duyệt (localStorage).

## 3. Trang chỉnh chi tiết nhân vật / chọn hình ảnh chi tiết
Trang này đọc ảnh và toạ độ từ Postgres nên phải bật Docker trước.

```powershell
docker start thanhha-pg
python tools/anh/web/server.py
```
Mở http://127.0.0.1:8765 (đổi cổng: `$env:PORT=8766` trước khi chạy).

- Thẻ **Toạ độ gán của mặt**: kéo chữ thập hoặc dùng phím mũi tên (Shift = ×5).
- Thẻ **Trọng tâm chi tiết**: chọn loại (mắt, mày, mũi, miệng, tóc, trang sức, trang trí, trang phục...), lọc theo trạng thái, chọn chi tiết (Shift/Ctrl để chọn nhiều và xoá hàng loạt), kéo chấm xanh chỉnh trọng tâm, đánh dấu Đạt / Loại / Chưa duyệt.
- Ctrl+Z hoàn tác thay đổi chưa lưu. Tự lưu khi chuyển chi tiết.
- Sửa `server.py` hoặc `index.html` thì tắt server chạy lại rồi tải lại trang.

Chi tiết thêm: `tools/anh/web/README.md`.

## 4. Chỉ khi cần vẽ ảnh mới
ComfyUI (FLUX.2 klein 4B) chạy ở http://127.0.0.1:8188:
```powershell
docker start comfyui
```
Kiểm Postgres: `docker exec thanhha-pg psql -U thanhha -d thanhha_art -c "select 1"`.

## 5. Tắt
Nhấn Ctrl+C ở cửa sổ đang chạy máy chủ, hoặc `docker stop thanhha-pg comfyui`.

## Tài liệu khác
`TODO.md` (việc đang làm), `HUONG-DAN-TIEP-TUC.md`, `thiet-ke.md`, `the_gioi/` (tài liệu thế giới).
