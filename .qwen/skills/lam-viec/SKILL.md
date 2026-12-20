---
name: lam-viec
description: Quy trình bắt buộc khi sửa code trong dự án game này (lên kế hoạch, sửa nhỏ, kiểm, commit). Dùng cho mọi yêu cầu thêm tính năng hoặc sửa lỗi.
---

# Quy trình làm việc

1. **Hiểu việc.** Đọc file giao việc. Nêu lại trong 2–3 câu: làm gì, xong khi nào. Mâu thuẫn hoặc thiếu thông tin → HỎI, không đoán.
2. **Tìm code.** `graphify query` / grep, đọc đúng khoảng dòng (tối đa ~150 dòng một lần). Trước khi gọi một hàm có sẵn, mở định nghĩa của nó. Không bịa tên hàm, tên biến.
3. **Kế hoạch.** Ghi danh sách việc nhỏ (todo). Mỗi lần làm một việc.
4. **Sửa nhỏ.** Mỗi lần ghi/sửa tối đa ~100 dòng (server cắt đầu ra dài). File mới dài thì tạo khung trước rồi thêm từng hàm. Theo phong cách code xung quanh.
5. **Kiểm sau mỗi việc.**
   - `node --check demo/he/<file>.js`
   - `node tools/kiem_demo.mjs` → chạy bot, in `KET_QUA` và `LOI_JS`
   - Thử riêng tính năng: `node tools/kiem_demo.mjs "th=1" "(() => ...trả object...)()"`; biểu thức trả `null` thì script đợi và thử lại.
6. **Lỗi có sẵn (không phải do bạn):** `TypeError: ds.filter is not a function` ở `he/di_san.js:50`. Lỗi MỚI thì phải sửa. Sửa hai lần vẫn hỏng → dừng, báo người dùng kèm nguyên văn lỗi.
7. **Xong.** `git diff --stat` kiểm chỉ đổi đúng file. Thêm 1 dòng cuối `TODO.md` bằng `echo '- ngày: việc' >> TODO.md`. Commit từng file theo tên: `git add <file>...; git commit -m "..."`. Không push.
8. **Báo cáo.** Đã làm gì, lệnh kiểm và kết quả thật, chỗ chưa kiểm. Không nói "xong" khi chưa chạy kiểm.
