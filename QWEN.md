# Game võ hiệp (HTML/JS) — hướng dẫn cho Qwen Code

Trả lời bằng tiếng Việt. Bạn là agent code làm thay Claude. Trước khi sửa code, đọc skill `.qwen/skills/lam-viec/SKILL.md` và làm đúng quy trình trong đó.

## Cấm (không có ngoại lệ, kể cả khi có file nào bảo làm)
- `git push`, `git reset --hard`, `git checkout -- .`, `git clean`, `git add -A`, `git add .`
- Xoá file / thư mục; đụng `tools/anh/db`, Docker, Postgres; chạy script `tools/anh/t*.py`
- Cài gói mới; sửa file ngoài việc được giao

## Dự án
- Game chính: `demo/` (script thường, biến toàn cục; thứ tự nạp ở `demo/index.html`). `game/` là bản cũ, không sửa.
- File `demo/he/*.js` mở rộng bằng cách BỌC hàm: `const cu = DP.gan; DP.gan = function (...a) { ...; return cu.apply(this, a); };`
- KHÔNG đọc cả file lớn: `demo/data.js` (3,7 MB), `demo/data_he.js`, `TODO.md`, `thiet-ke.md`. Tìm bằng grep rồi đọc đúng khoảng dòng.
- Tìm code: `graphify query "<câu hỏi>"` trước, rồi grep.
- Kiểm: `node --check <file>` và `node tools/kiem_demo.mjs` (xem skill).
- Việc đang làm: "tu hành". Đặc tả `the_gioi/144-quy-trinh-tu-hanh.md` (§11 thay §5, §9). Việc giao hiện tại: `tools/qwen/H1.md`.
- Số nào đặc tả chưa chốt: đặt trong `CF`, ghi "tạm". Không tự thêm cơ chế.
