# Bàn giao 2026-12-20 — sang phần Tu luyện

## Bước kế
Đọc **`the_gioi/144-quy-trinh-tu-hanh.md`** (đủ để làm, không cần lịch sử). **H1 xong** (`demo/he/tu_hanh.js`, cờ `?th=1`). **H1–H5 xong** (§11.4–11.11, cờ `?th=1`). Luật mới đã là mặc định (§11.12). Kế: chỉnh tốc độ tu nấc cao (chờ người dùng), rồi **H6** theo `144` §11.3.

## Đã xong trong phiên này (chưa push)
- Quan hệ NPC: coi là ổn (người dùng). Cổng chặn áp cho NPC, vá đoàn / tranh đoạt / dọn nhà, bắt cóc, quyền vào khu trong (`the_gioi/94` §11).
- Sửa lỗi người chơi không được né theo tốc độ (`demo/he/chien.js`).
- Tu luyện: kế hoạch `140`, đo khung sức mạnh `141`, khung 19 nấc `142`, thiết kế `143`, đặc tả gom `144`.

## Thứ tự mục lớn
Tu luyện (đang làm) → phần Thế giới (thế lực, kinh tế, sự kiện / bí cảnh) và Chiến đấu (hiệu ứng chiêu, trận 3D) sau. Cân bằng số để cuối.

## Để sau (đã ghi, chưa làm)
- `141` §5–6: một nấc thắng 88–100 % ở trận đầy đủ, lệch trận NPC, hết giờ ở nấc cao; đích đề xuất chưa duyệt. Thuộc phần Chiến đấu.
- Ngoại lệ sự kiện được bỏ qua cổng chặn: bàn ở phần Thế giới.

## Cách kiểm
`preview_start {name:'demo'}`; sửa JS xong `fetch(f,{cache:'reload'})` + reload; `(0,eval)(await (await fetch('he/do_nhieu_lang.js',{cache:'reload'})).text()); DOL.chay([12,31,40,5],{thang:12})` → `window._dol.dat`.
