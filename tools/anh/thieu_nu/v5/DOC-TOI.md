# Thiếu nữ v5 — như v4 nhưng không khoanh tay (2026-12-04)

Thứ tự từ sau ra trước: toc_sau, trang_phuc (đã gộp cổ), khuon_mat, mui, mieng, mat, may, toc_truoc. Khung 1280x1280.
- Đầu mọi người đã đưa về cùng cỡ; áo đã dời lên xuống cho đầu nằm đúng chỗ (thấp hơn chỗ cũ 5 px, số tạm).
- Ghép thử: D:\AI\thu-see-through, đặt V2=v5 rồi chạy `ghep_ngau.py 24 <hạt>` -> v5/_ghep_ngau/. Khi mặt khác bộ tóc, đỉnh đầu được gọt theo đầu chủ bộ tóc (làm trong ghep_ngau.py).
- Làm lại: `sua_lop.py` (đọc lớp cũ ở thư mục trên) — sẽ GHI ĐÈ v5, kể cả file đã sửa tay.
- Lớp `mat` chứa luôn nếp mí, bọng mắt, bóng hốc mắt, đuôi mắt lấy từ ảnh gốc. `trang_phuc`, `toc_*` được bù nét viền và điểm ảnh sót từ ảnh gốc.
- `mui`, `mieng` cũng chứa bóng sống mũi, cánh mũi, nhân trung, bóng dưới môi từ ảnh gốc. Dò mảng bị mất: `kiem_lop.py v5` -> vao8/kiem_v5.png.

## Quy trình cho loạt mới (chạy trong D:\AI	hu-see-through)

ve_loat.py → run_gon.py mot3 → anh_phu.py den → da_lop.py → ghep_goc.py → xuat_thieu_nu.py → anh_phu.py troc → sua_lop.py → ghep_ngau.py → kiem_lop.py
