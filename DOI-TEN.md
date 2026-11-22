# Đối chiếu đổi tên (2026-11-22)

Mục đích: tránh trùng tên có thật hoặc thuộc tác phẩm khác, tránh gợi Việt Nam. Script: `tools/anh/t233_doi_ten.py` (dự án này; không áp dụng cho file này và `TODO.md`). Mã nội bộ (`dai_chu`, `nam_so`, `bach_viet`, `PL-DC`, `PL-BV`...) và tên file KHÔNG đổi.

## Nước
| Cũ | Mới |
|---|---|
| Đại Chu | Đại Dực |
| Nam Sở | Vân Thủy |
| Bách Việt | Vạn Diệp |
| Đông Doanh | Phù Hải |

## Địa danh
Biện Kinh -> Dực Kinh; Kim Lăng -> Vân Cảng (đã đổi từ Vân Lăng để mã không trùng Văn Lang); Lạc Dương -> Hạc Dương; Cô Tô -> Cô Lam; Thái Hồ -> Bích Hồ; Nhạn Môn -> Khuyết Môn; Thái Hành -> Thạch Hành; Thục Trung -> Tùng Trung; Côn Lôn -> Thiên Lôn; Phong Kiều -> Phong Cầu; Tây Vực -> Tây Cương; Hà Nam -> Hà Bình; Hoàng Hà Thôn -> Kim Hà Thôn; Trường Giang -> Trường Vân Giang; Trung Nguyên -> Trung Dực; Cổ Loa -> Thanh Diệp; Việt Khê -> Diệp Khê; Việt Lâm -> Diệp Lâm; Sông Sở -> Sông Vân; Bắc Chu Sơn Lăng -> Bắc Dực Sơn Lăng; Hồng Hà Làng -> Lam Hà Làng.

## Tổ chức
Mạc Phủ -> Huyền Phủ; Cẩm Y Vệ -> Huyền Ảnh Vệ; Lục Phiến Môn -> Ngân Hình Môn.

## Họ / danh sách tên vùng Vạn Diệp
Đinh Gia Trang -> Tắc Gia Trang; Lò Rèn Đinh -> Lò Rèn Tắc; Lý Gia Trang -> Quỳ Gia Trang; Lò Rèn Lý -> Lò Rèn Quỳ; Lê Gia Trang -> Sâm Gia Trang; Y Quán Lê -> Y Quán Sâm; Ngô Việt -> Mộc Lâm; Tây Âu -> Tây Lâm; Lạc Việt -> Xà Cốc; Điểu Lạc -> Điệp Cốc; họ Âu/Lạc/Chiêm/Đinh/Lê/Nùng/Triệu/Lý trong `t181_kho_ten.py` và `t149_lop_thap_cac_nuoc.py` -> Ngạn/Ưu/Mộc/Tiêu/Tắc/Sâm/Nông/Diêu/Quỳ.

## Cố ý giữ
Tuyết Sơn, Sa Đà, Thiết Lân (tên chung/hư cấu); Đại Hãn (chức danh chung); Bồng Lai (thần thoại); Cửu Châu, Giang Nam, Giang Hồ (từ chung); Hạo Nhạc, Thiền Sơn Tự (hư cấu).

## Mã nội bộ và tên file (đổi ở đợt 3, `tools/anh/t234_doi_ma.py`)
- Mã nước: `dai_chu` -> `dai_duc`, `nam_so` -> `van_thuy`, `bach_viet` -> `van_diep`, `dong_doanh` -> `phu_hai` (cả dạng gạch ngang trong tên file).
- Mã 2 chữ trong id khu/thế lực (`PL-xx-`, `DP-xx-`): DC -> DR, NS -> VT, BV -> VD, DD -> PH (`TS`, `TL`, `SD` giữ nguyên).
- Slug địa danh/tổ chức: `nhan_mon` -> `khuyet_mon`, `thai_ho` -> `bich_ho`, `thai_hanh` -> `thach_hanh`, `tay_vuc` -> `tay_cuong`, `mac_phu` -> `huyen_phu`, `cam_y_ve` -> `huyen_anh_ve`, `luc_phien_mon` -> `ngan_hinh_mon`.
- Tên file tài liệu/script/dữ liệu/ảnh có slug cũ đã đổi (git mv); ảnh trong `figure_lib` đổi bằng os.rename. Biến cục bộ trong script (`DC`, `TL`...) giữ nguyên.
