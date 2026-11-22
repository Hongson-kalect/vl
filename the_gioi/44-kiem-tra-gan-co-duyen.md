# Kiểm tra tính khả thi: gán cơ duyên lúc tạo ván (t169, t170) — 2026-11-20

> Sinh bởi `tools/anh/t170_kiem_tra_gan_co_duyen.py`. Cách làm: `t168` (35 mẫu thế lực nhỏ) + `t171` (23 mẫu cao tầng) → `t169` (tạo ván theo seed: `bake_all`) → instance cho 59 thế lực nhỏ và 40 thế lực trung / lớn. Chạy 30 ván (seed 1–30).

## 1. Kết quả tóm tắt

| Chỉ tiêu | Kết quả | Đánh giá |
|---|---|---|
| Thời gian tạo một ván | trung bình 64.8 ms, tối đa 106 ms | rất nhẹ, chạy một lần lúc tạo thế giới |
| Số sự kiện mỗi ván | 548–573 (TB 561.5) | 99 thế lực (59 nhỏ + 40 trung / lớn), mỗi thế lực 1–12 sự kiện |
| Dung lượng mỗi ván | TB 1756 KB, tối đa 1785 KB | nhỏ, lưu thẳng vào file ván |
| Chỗ trống chưa điền | **0** | đạt |
| Rò tên người vào tên / văn bản sự kiện | **0 ván / 30** (tên thủ lĩnh trong dữ liệu: 125) | đạt: văn bản chỉ dùng thế lực + chức vụ |
| Cùng seed → cùng kết quả | giống | đạt, test lặp được |
| Khác seed → khác kết quả | khác | đạt |
| Độ trùng sự kiện vượt vùng giữa hai ván liền nhau | TB 11% | thấp = chơi lại thấy khác |
| Mẫu không bao giờ được chọn trong 30 ván | không có | mọi mẫu đều dùng được |
| Thế lực mất sau khi tạo ván (10 thế lực chết) | giữ 502 / 567 sự kiện, lọc 0.11 ms | đạt: đủ một lượt lọc theo id |
| Thế lực chết TRƯỚC khi tạo ván (5 thế lực) | 0 sự kiện còn nhắc thế lực chết | đạt |
| Thế lực láng giềng (phụ) hợp lệ | 0 sai / 56 sự kiện có thế lực phụ | đạt |
| Nhóm loại trừ (thưởng độc nhất) trong một ván | 4 nhóm, 4 / 567 sự kiện thuộc ít nhất một nhóm | mỗi nhóm chỉ kích hoạt một sự kiện cho mỗi người chơi |
| Tra sự kiện theo thế lực lúc chơi | 0.24 µs / lần | đủ nhanh (chỉ so id, không so khớp điều kiện cả kho) |
| Tra sự kiện theo (nước, nấc) lúc chơi | 5.41 µs / lần | đủ nhanh |

## 2. Độ phủ nấc × nước

Số sự kiện tối thiểu mà người chơi có thể gặp ở mỗi nấc, trên cả 7 nước, trong 30 ván:

| Nấc | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 | 13 | 14 | 15 | 16 | 17 | 18 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| min | 3 | 3 | 3 | 3 | 3 | 3 | 3 | 3 | 4 | 6 | 6 | 6 | 7 | 5 | 6 | 6 | 6 | 5 |

**Ô (nước, nấc) không có sự kiện nào ở ít nhất một ván:** 0 trên 144 ô.

## 2b. Đóng góp theo tầng (ván 1)

| Nấc | 10 | 11 | 12 | 13 | 14 | 15 | 16 | 17 | 18 |
|---|---|---|---|---|---|---|---|---|---|
| thế lực nhỏ | 152 | 150 | 136 | 102 | 75 | 68 | 66 | 64 | 50 |
| thế lực trung / lớn | 198 | 197 | 202 | 204 | 220 | 238 | 206 | 142 | 80 |

Cao tầng: 269 sự kiện (40 thế lực), nhóm: thuong 120, dac_biet 62, dinh_cao 40, viet_tay 47; thành viên: chi_thanh_vien 98, chi_ngoai 78, bat_ky 93.

## 3. Phân bố (ván 1)

- Theo kiểu: nho_va 66, noi_bo 59, bien_co 59, an_oan_cu 30, chia_phe 24, dinh_cao 20, vuot_B 17, thach_dau_thu_linh 15, thanh_tru 13, di_san 13, su_gia 12, cuu_nguoi_cao 12, no_lon 12, thien_tai 12, thu_long 11, vuot_A 11, dai_kiep 11, con_tin 11, mat_that 11, cau_vien 10, thang_cap 10, bi_loi_dung 9, khach_khanh 9, hoa_giai 9, bien_gioi 9, mat_nghi 9, hoi_minh 9, cau_vien_cao 9, vuot_C 8, ky_ngo_lon 8, thieu_chu 8, dan_sinh 8, dau_danh_du 7, ke_yeu_nhin 6, thay_dan_loi 6, nhan_van 6, bi_an 3, cuu_nguoi 1, truy_na 1, cua_vao 1, chien_tranh 1, xuyen_nuoc 1
- Theo loại thành viên: bat_ky 229, chi_thanh_vien 176, chi_ngoai 162
- Theo sức mạnh so với vùng: trong_vung 446, vuot_vung 120, khong_ap_dung 1
- Số mẫu hợp lệ thấp nhất theo lĩnh vực: co_quan (13 mẫu), dan_duoc (14 mẫu), det_may_am_khi (13 mẫu), doc_co_vu (14 mẫu), hai_tac_thuy_phi (15 mẫu)

