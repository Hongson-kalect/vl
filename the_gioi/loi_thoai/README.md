# Lời thoại: bản giao việc cho AI viết (the_gioi/166)

Người làm game 2026-12-21: «nên đặt tả và chia cụm. Mình sẽ để local ai hoặc ai free xử lý». Thư mục này là đủ để một AI khác viết lời mà không cần biết dự án.

## Cách giao một cụm
1. Đưa cho AI **hai file**: `00-quy-uoc-chung.md` + file cụm (ví dụ `C03-chao-hoi.md`).
2. AI trả về JSON; lưu ở `the_gioi/du_lieu/loi/vi/<mã cụm>.json`.
3. Kiểm: `node tools/he/x28_kiem_loi.js the_gioi/du_lieu/loi/vi/C03.json`. Có **LỖI** thì gửi danh sách lỗi lại cho AI sửa; **chú ý** thì tự xem.
4. Đọc lướt vài chục câu (giọng, xưng hô), rồi commit.

Nếu AI nhỏ, giao **từng khoá một** (một mục chung + vài mục riêng) rồi ghép vào file; bộ kiểm chạy được trên file ghép.

## Các cụm (thứ tự đề xuất: người chơi đọc nhiều trước)
| Mã | Cụm | Giọng | Khoá | Ước câu |
|---|---|---|---|---|
| C01 | Nhắc nhở | người kể | 22 | ~100 |
| C02 | Lời đáp hành động lõi | người kể | 21 | ~100 |
| C03 | Chào hỏi | NPC | 3 | ~200 |
| C05 | Đáp lời yêu cầu | NPC | 16 | ~200 |
| C04 | Trò chuyện | NPC | 7 | ~200 |
| C06 | Mô tả 19 nơi bản thử | người kể | 19 | ~250 |
| C10 | Dẫn truyện | người kể | 15 | ~100 |
| C07 | Lời đáp hành động theo cờ | người kể | 34 | ~220 |
| C08 | Tin đồn | NPC | 13 | ~150 |
| C09 | Cáo thị, tiếng dân | cáo thị / NPC | 15 | ~120 |

## Nguồn sự thật
- Khoá và cờ cho phép: `khoa.json` (máy đọc). Bản giao việc `Cxx-*.md` và `khoa.json` **sinh cùng lúc** bởi `tools/he/x28_loi_giao_viec.py`: muốn thêm / bớt khoá thì sửa script đó rồi chạy lại, đừng sửa tay file `Cxx`.
- Xưng hô: `the_gioi/du_lieu/loi/xung_ho.json` (game tính; người viết chỉ dùng `{toi}` / `{ban}`).
- Code đọc lời: `demo/he/loi.js`; xuất `demo/data_loi.js`: `node tools/he/x28_xuat_loi.js` (166 §3.8). Chữ giao diện nằm riêng ở `vi/khung.json`, không giao cho AI viết lời.
