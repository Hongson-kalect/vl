# Lớp địa tầng thấp ở 6 nước còn lại (sinh bởi t149_lop_thap_cac_nuoc.py)

> **ĐÃ DUYỆT thuật ngữ gọi theo nước (2026-11-19).** Dữ liệu sinh tự động để thử (seed 149–154), nhân mô hình Đại Dực (`14`). Chưa duyệt; tên khu và thế lực địa phương chỉ là tên tạm. Dữ liệu: `du_lieu/khu_cac_nuoc.json`.

## 1. Thuật ngữ gọi theo nước (lớp hiển thị)

Logic vẫn là địa tầng T1–T4; mỗi nước chỉ đổi *từ gọi* để đúng không khí. Đại Dực giữ Thành / Trấn / Thôn (Trang, Điếm, Xóm).

| Nước | T2 | T3 | T4 |
|---|---|---|---|
| Đại Dực | Thành | Trấn | Thôn, Trang, Điếm, Xóm |
| Vân Thủy | Thành | Trấn | Thôn, Bến, Trại |
| Thiết Lân | Lũy | Đồn | Trại, Doanh, Bộ |
| Sa Đà | Thành | Ốc Đảo | Trạm, Giếng, Lều |
| Tuyết Sơn | Thành | Trại | Bản, Động, Am |
| Vạn Diệp | Phủ | Châu | Làng, Bản, Buôn |
| Đông Doanh | Thành | Cảng | Thôn, Ấp, Đảo |

## 2. Số lượng đã sinh

| Nước | T1 | T2 (chỉ tiêu) | T3 (chỉ tiêu) | T4 (chỉ tiêu) | KDB | Thế lực địa phương | Chi đà / điểm liên lạc |
|---|---|---|---|---|---|---|---|
| Vân Thủy | 2 | 6 (6) | 9 (9) | 22 (22) | 1 | 32 | 23 |
| Thiết Lân | 1 | 3 (3) | 4 (4) | 8 (8) | 1 | 12 | 7 |
| Sa Đà | 1 | 4 (3) | 4 (4) | 8 (8) | 1 | 12 | 10 |
| Tuyết Sơn | 3 | 3 (3) | 4 (4) | 8 (8) | 2 | 13 | 9 |
| Vạn Diệp | 2 | 3 (3) | 4 (4) | 8 (8) | 1 | 13 | 7 |
| Đông Doanh | 2 | 3 (3) | 4 (4) | 8 (8) | 0 | 13 | 8 |

Khác Đại Dực: nước nhỏ chỉ có T3 = 4, T4 = 8 khu có tên (chỉ tiêu trong game); không có lớp thôn ẩn (đã bỏ, 37 §4). Đại Dực nhiều hơn là do đang là nơi thử nghiệm (đã nói).

## 3. Thiên hướng loại chủ khu theo nước (tham khảo)

- **Vân Thủy**: tieu_gia_toc 10, vo_quan 6, lang_nhan 5, doi_san 3, lo_ren 2, nhom_nho 2, dai_gia_toc 1, gia_toc 1, tieu_cuc 1, y_quan 1.
- **Thiết Lân**: lo_ren 3, vo_quan 2, tieu_gia_toc 2, gia_toc 1, duoc_hieu 1, nhom_nho 1, doi_san 1, y_quan 1.
- **Sa Đà**: tieu_gia_toc 4, gia_toc 1, lo_ren 1, tieu_cuc 1, tien_trang 1, nhom_nho 1, y_quan 1, lang_nhan 1, doi_san 1.
- **Tuyết Sơn**: vo_quan 3, tieu_gia_toc 3, nhom_nho 2, lang_nhan 2, dai_gia_toc 1, tieu_cuc 1, doi_san 1.
- **Vạn Diệp**: vo_quan 3, tieu_gia_toc 3, lo_ren 3, thuong_hoi 1, duoc_hieu 1, doi_san 1, y_quan 1.
- **Đông Doanh**: lo_ren 2, tieu_gia_toc 2, lang_nhan 2, dai_gia_toc 1, tien_trang 1, tieu_cuc 1, duoc_hieu 1, nhom_nho 1, y_quan 1, doi_san 1.

## 4. Mẫu tên đã sinh (tạm)

- **Vân Thủy**: Vân Giang Thành; Chướng Giang Trấn; Nhiễu Xá Bến; Chướng Hồ Bến; Vân Phố Bến; Cẩm Bình Bến.
- **Thiết Lân**: Hàn Quan Đồn; Ưng Nguyên Đồn; Liệt Sơn Doanh; Báo Khẩu Bộ; Liệt Lĩnh Doanh; Hùng Lĩnh Doanh.
- **Sa Đà**: Thiên Quan Ốc Đảo; Vân Tuyền Ốc Đảo; Liệt Thành Lều; Cốt Cảng Trạm; Phong Nguyên Lều; Tinh Cảng Lều.
- **Tuyết Sơn**: Bạch Lĩnh Thành; Phong Động Trại; Thanh Nhai Bản; Bạch Pha Bản; Thanh Đỉnh Am; Thanh Lĩnh Động.
- **Vạn Diệp**: Đào Đàm Phủ; Cẩm Lâm Châu; Lam Hà Làng; Xích Khê Làng; Phù Phố Bản; Nam Hà Buôn.
- **Đông Doanh**: Nguyệt Đảo Thành; Hồ Thạch Cảng; Phi Bình Đảo; Tùng Đảo Đảo; Hải Khẩu Thôn; Tang Lăng Đảo.

## 5. Nấc khu an toàn tương đối (nấc ≤ 6)

| Nước | Khu có tên an toàn từ nấc ≤ 6 |
|---|---|
| Vân Thủy | 27 / 32 |
| Thiết Lân | 12 / 12 |
| Sa Đà | 11 / 12 |
| Tuyết Sơn | 10 / 13 |
| Vạn Diệp | 9 / 13 |
| Đông Doanh | 12 / 13 |

## 6. Việc tiếp

- (Đã duyệt thuật ngữ gọi theo nước.) Còn duyệt tên tạm; chỉnh thiên hướng loại chủ khu.
- Chạy `t142` (S17/S18 đã tính khu mới) và các test lớp thấp (B09–B12, G07–G08) cho 6 nước.
- Gán lịch ảnh hưởng đại cục theo thái độ nước (`17`) thay vì thôn tính đồng loạt (chờ chốt quy tắc "tồn tại theo mặc định").
