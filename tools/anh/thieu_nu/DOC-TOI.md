# Thiếu nữ — lớp ghép (thử nghiệm 2026-12-04)

Mỗi thư mục một bộ phận, file `tnNN.png` là lớp trong suốt khung 1280x1280, đã cùng cỡ và cùng vị trí: chồng thẳng là khớp.
Thứ tự từ sau ra trước: toc_sau, co, trang_phuc, khuon_mat, mui, mieng, mat, may, toc_truoc.

- Không ưng bộ phận nào: xoá file đó (hoặc sửa, giữ nguyên khung 1280x1280). Ghép ngẫu nhiên chỉ lấy file còn lại.
- `_bang_*.png`: bảng xem nhanh từng thư mục. `_ghep_lai/`: ghép lại đúng bộ của từng người. `_nguon/`: ảnh trước khi tách.
- `toc_sau` và `toc_truoc` cùng mã là một kiểu tóc (búi, đuôi tóc, khăn nằm rải ở cả hai): ghép ngẫu nhiên nên đi cặp.
- `neo.json`: số đo cỡ từng người; mục `lech` ghi chỗ lệch nhiều so với trung vị.
- Làm lại từ đầu: D:\AI\thu-see-through (ve_loat.py → run_gon.py mot3 → da_lop.py → ghep_goc.py → xuat_thieu_nu.py). Chạy lại xuat_thieu_nu.py sẽ GHI ĐÈ và khôi phục file đã xoá.
