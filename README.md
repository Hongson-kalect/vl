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
| Chỉnh xương / animation nhân vật trận | `python tools/thu/may_chu.py 8813` | http://127.0.0.1:8813/xuong2.html?ngang | Không |

Các máy chủ 8800/8801/8810/8813 cũng được khai báo trong `.claude/launch.json` (tên `game`, `ban_do`, `demo`, `tran3d`).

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
- Nút **"Áp dụng vào game"** (thanh trên): chạy `t243_xuat_chan_dung.py` (~1 phút, ghi đè `demo/chan_dung/`), xong thì Ctrl+F5 demo.
- Khối **"Màu da (game)"**: 6 tông da của NPC trong game (chọn tông để xem trước trên chân dung đang chỉnh, đổi màu / tên, "Lưu màu da" → `demo/chan_dung/da.json`; demo đọc file này, Ctrl+F5 là nhận, không cần Áp dụng).
- Sửa `server.py` hoặc `index.html` thì tắt server chạy lại rồi tải lại trang.

Chi tiết thêm: `tools/anh/web/README.md`.

## 3b. Trang chỉnh xương / animation
```powershell
python tools/thu/may_chu.py 8813
```
Mở http://127.0.0.1:8813/xuong2.html?ngang (nhân vật nhìn ngang; bỏ `?ngang` là bản góc ba phần tư).

- Bấm **"✎ Kéo xương"** rồi kéo chấm để đặt tư thế từng mốc; **"▶ Chạy thử"** chạy động tác đang sửa.
- **"💾 Lưu & áp dụng"** ghi `thu_tran_3d/xuong2n/dong_tac.json` (bản `?ngang`), bản trước đó giữ ở `dong_tac.json.bak`. Chỉ lưu được khi chạy bằng `may_chu.py`, không dùng `http.server` thường.
- Điện thoại cùng mạng LAN mở được bằng IP máy tính, cổng 8813.

## 4. Chỉ khi cần vẽ ảnh mới
ComfyUI (FLUX.2 klein 4B) chạy ở http://127.0.0.1:8188:
```powershell
docker start comfyui
```
Kiểm Postgres: `docker exec thanhha-pg psql -U thanhha -d thanhha_art -c "select 1"`.

## 6. Sau khi sửa dữ liệu: game có nhận ngay không?
Demo là trang tĩnh: **tải lại trang (Ctrl+F5) là nhận** mọi file trong `demo/`. Nhưng nhiều file trong `demo/` được **xuất** từ nguồn khác, sửa nguồn thì phải chạy lệnh xuất trước:

| Sửa gì | Chạy gì | Rồi |
|---|---|---|
| `the_gioi/du_lieu/*.json` (tính cách, hành động, kĩ năng, giá, công thức, thú cưỡi, nhẫn, chức vụ, thăng cấp…) | `node tools/he/x01_xuat_data_he.js` → `demo/data_he.js` | Ctrl+F5 |
| Địa điểm trong nút / dữ liệu thế giới lớn (`demo/data.js`) | `python tools/anh/t182_xuat_demo.py`, `t186_nap_dia_diem_demo.py` (xem đầu file) | Ctrl+F5 |
| Chi tiết nhân vật / chân dung (trang 8765, Postgres) | `python tools/anh/t243_xuat_chan_dung.py` → `demo/chan_dung/` (~1 phút) | Ctrl+F5 |
| Chọn ảnh nền / ghim (trang 8767) | `t236_xuat_nen_demo.py`, `t239_xuat_ghim_demo.py` | Ctrl+F5 |
| Vật tương tác trong địa điểm (Menu → "Sửa vị trí vật") | Sửa lưu ngay trong trình duyệt (localStorage); bấm "Tải vat.json" rồi chép đè `demo/anh_nen/vat.json` để giữ lâu / dùng máy khác | — |
| Code `demo/**/*.js` | — | Ctrl+F5 |

Ghi chú:
- Ván đã lưu giữ trạng thái cũ (NPC, túi…); thay đổi dữ liệu nền (giá, công thức…) thì áp ngay, thay đổi cách tạo NPC / thế giới thì cần **ván mới**.
- **Trang chọn ảnh** (`python tools/anh/t232_chon_anh.py` → http://127.0.0.1:8767): mỗi nhóm có **"+ Tải ảnh lên"** (png / jpg / webp → thành phương án d, e, f…; ảnh ghim nền hồng magenta được tự cắt nền); nút **"Áp dụng vào demo"** chạy `t236` + `t239` (khoảng 1 phút) rồi Ctrl+F5 demo. Tab Điểm bản đồ / Thế lực C0/C1 = **ghim** (biểu tượng); tab **"Nền nút" / "Nền thế lực C0/C1"** = **ảnh nền Phố chính** (tải lên thành biến thể b, c… ở `figure_lib/nen_lon/<nut|thelucl>/bien_the/`, ảnh không 16:9 được cắt giữa; chọn rồi "Áp dụng"). Prompt + style để vẽ lại nền hình chữ nhật kín khung: [tools/anh/PROMPT-NEN-NUT-CHU-NHAT.md](tools/anh/PROMPT-NEN-NUT-CHU-NHAT.md).
- **Vị trí các địa điểm trong nút** (màn Phố chính): máy tự xếp (`layout()` trong `demo/nen.js`); muốn dời thì đứng ở Phố chính → Menu ☰ → "Sửa vị trí vật" → **Shift + kéo** địa điểm ("Xếp lại tự động" = bỏ bản sửa của nút đó). Lưu cùng `vat.json` (khoá `hub|<mã nút>`), theo từng nút.

## 5. Tắt
Nhấn Ctrl+C ở cửa sổ đang chạy máy chủ, hoặc `docker stop thanhha-pg comfyui`.

## Tài liệu khác
`TODO.md` (việc đang làm), `KE-HOACH-HOM-NAY-2026-11-28.md` (bàn giao mới nhất), `TEST-TU-KIEM-2026-11-28.md` (tự kiểm), `LO-TRINH-SAU-G9.md`, `HUONG-DAN-TIEP-TUC.md`, `thiet-ke.md`, `the_gioi/` (tài liệu thế giới).
