# Thanh Hà Thành — game võ hiệp thủy mặc (HTML/JS)

Trả lời người dùng bằng tiếng Việt. Ghi `TODO.md` ngay khi xong một việc (thêm dòng cuối, không đọc lại cả file).

## Chạy
- Postgres Docker `thanhha-pg` cổng 5433, db `thanhha_art` (mật khẩu `tools/anh/db/.env`); kiểm: `docker exec thanhha-pg psql -U thanhha -d thanhha_art -c "select 1"`
- ComfyUI 8188 (`tools/anh/comfy.py`: `gen/edit/inpaint`)
- Preview (`.claude/launch.json`): `demo` 8810 (MVP Đại Dực), `anh_web` 8765 (web chỉnh chân dung), `game` 8800 (MVP cũ)
- Python in tiếng Việt: đặt `PYTHONIOENCODING=utf-8`

## Chỗ cần biết
- Việc đang làm: `KE-HOACH-HOM-NAY-*.md` mới nhất; lộ trình: `KE-HOACH-PHAT-HANH.md` (bước S00–S53)
- Thế giới: `the_gioi/` (tài liệu đánh số, `du_lieu/*.json`); demo: `demo/` (`data.js` 3,7 MB, đừng đọc thẳng, truy vấn bằng `node -e`)
- Chân dung ghép: `tools/anh/` (script `tNNN_*.py`, số mới = số lớn nhất + 1); logic ghép + tham số cổ/mờ trong `tools/anh/web/index.html` (khoảng dòng 320–370)
- Script nạp DB loại XOÁ-rồi-nạp-lại (t64, t78, t93): không chạy lại khi người dùng đã chỉnh tay. Không xoá ảnh gốc của người dùng.

## Cách làm để gọn ngữ cảnh
- `TODO.md` (~450 dòng) và `HUONG-DAN-TIEP-TUC.md`: chỉ `grep`/`tail` phần cần, không đọc hết.
- File lớn (`data.js`, `index.html`, JSON dữ liệu): `grep -n` rồi đọc đúng khoảng dòng.
- Lệnh có đầu ra dài (DB, log, script): lọc bằng `head`/`tail`/`grep`, hoặc ghi ra file rồi đọc phần cần.
- Ảnh kiểm tra: ghép thành 1 bảng nhỏ (≤1024 px) rồi xem một lần; chụp màn hình trình duyệt dùng `scale` 0.5–0.7 hoặc `zoom` vùng.
- Việc nhiều bước, máy móc: giao subagent `model: sonnet` với brief ngắn, đủ đường dẫn + điều kiện xong; subagent trả báo cáo ngắn.
- Vẫn phân tích đủ kỹ: gọn là bớt đọc thừa, không phải bỏ bước kiểm.

# Compact instructions
Khi tóm tắt, giữ: bước đang làm trong kế hoạch hôm nay, file đã sửa + lý do, quyết định người dùng đã chốt, lỗi còn mở, lệnh kiểm tra. Bỏ: nội dung file đã đọc, đầu ra lệnh dài, ảnh.
