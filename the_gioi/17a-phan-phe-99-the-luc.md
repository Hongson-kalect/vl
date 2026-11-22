# Phân phe đại cục cho 99 thế lực (sinh bởi t155_phe_99_the_luc.py; người dùng chốt phe theo thế lực)

> **Đã chấp nhận phe sinh tự động cho các thế lực (2026-11-19).** Phe theo **thế lực**, không theo từng NPC (người dùng cân nhắc rồi bỏ vì quá nhiều). NPC theo phe thế lực của mình; NPC của thế lực **chia rẽ** chọn phe theo tag và tính cách. 35 thế lực Đại Dực giữ từ `17`; 64 thế lực còn lại sinh theo thái độ nước (đã duyệt) và khối phe. Dữ liệu: `du_lieu/phe_the_luc_99.json`.

Tổng: Phản Thiên **24**, Theo chỉ thị **34**, Trung lập **37**, Chia rẽ **4** (nguồn: Đại Dực thử nghiệm 35, chỉ định 3, sinh tự động 61).

## 1. Theo nước

| Nước | Thái độ | Số thế lực | Phản Thiên | Theo chỉ thị | Trung lập | Chia rẽ |
|---|---|---|---|---|---|---|
| Đại Dực | noi_chien | 25 | 9 | 9 | 5 | 2 |
| Vân Thủy | khong_quan_tam | 15 | 0 | 1 | 14 | 0 |
| Thiết Lân | thuan_phan | 10 | 9 | 0 | 1 | 0 |
| Sa Đà | quy_thuan | 13 | 4 | 9 | 0 | 0 |
| Tuyết Sơn | khong_quan_tam | 12 | 0 | 1 | 10 | 1 |
| Vạn Diệp | noi_chien | 10 | 1 | 4 | 4 | 1 |
| Đông Doanh | quy_thuan | 12 | 1 | 10 | 1 | 0 |
| Vùng đệm | vung_dem | 2 | 0 | 0 | 2 | 0 |

## 2. Quy tắc phân (sinh tự động)

- **Thiết Lân (thuần phản):** đa số Phản Thiên; thiểu số bị mua chuộc (theo chỉ thị) hoặc trung lập.
- **Sa Đà, Đông Doanh (quy thuận):** đa số theo chỉ thị; ngoại lệ: Kim Luân Đại Thừa Tự phản; hải tặc Đông Doanh phản hoặc tự lập.
- **Vân Thủy, Tuyết Sơn (ngoài cuộc):** đa số trung lập; **Băng Phách Cung và Vạn Phật Tự** (Tuyết Sơn) **lật sang Phản Thiên ở pha P3**.
- **Vạn Diệp (nội chiến):** bản tộc/chính phái chống, giáo phái/hắc đạo theo chỉ thị.
- **Cơ quan thể chế (C0)** theo thái độ nước; Vạn Diệp chia rẽ.
- **Động cơ:** hắc đạo theo chỉ thị → huyết tẩy tự cường; còn lại → tay sai.

## 3. Danh sách (trừ Đại Dực, đã ở `17`)

| Thế lực | Nước | Tầng | Phe | Động cơ | Đổi phe | Nguồn |
|---|---|---|---|---|---|---|
| Hội Tù Trưởng Vạn Diệp | Vạn Diệp | C0 | Chia rẽ | — | — | sinh_tu_dong |
| Cổ Thần Minh | Vạn Diệp | C1 | Trung lập | — | — | dai_chu_thu_nghiem |
| Thập Vạn Đại Sơn Thú Vương Điện | Vạn Diệp | C2 | Trung lập | — | — | sinh_tu_dong |
| Linh Nhĩ Thần Mộc Gia Tộc | Vạn Diệp | C2 | Trung lập | — | — | sinh_tu_dong |
| Vạn Độc Giáo | Vạn Diệp | C2 | Theo chỉ thị | tay_sai | — | sinh_tu_dong |
| Hắc Mãng Độc Xà Trại | Vạn Diệp | C3 | Theo chỉ thị | tay_sai | — | sinh_tu_dong |
| Hắc Miêu Độc Trùng Trại | Vạn Diệp | C4 | Theo chỉ thị | tay_sai | — | sinh_tu_dong |
| Mộc Miên Dược Thương Điếm | Vạn Diệp | C4 | Phản Thiên | — | — | sinh_tu_dong |
| Vong Mạng Độc Đầm Bang | Vạn Diệp | C4 | Theo chỉ thị | tay_sai | — | sinh_tu_dong |
| Đằng Cáp Thú Liệp Phường | Vạn Diệp | C4 | Trung lập | — | — | sinh_tu_dong |
| Mạc Phủ Võ Sĩ Đoàn | Đông Doanh | C0 | Theo chỉ thị | tay_sai | — | sinh_tu_dong |
| Thất Tinh Hải Minh | Đông Doanh | C1 | Theo chỉ thị | huyet_te_tu_cuong | — | dai_chu_thu_nghiem |
| Trấn Hải Bát Phương Tiêu Cục | Đông Doanh | C1 | Theo chỉ thị | tay_sai | — | dai_chu_thu_nghiem |
| Cửu Long Hải Đạo Đoàn | Đông Doanh | C2 | Phản Thiên | — | — | sinh_tu_dong |
| U Minh Đảo | Đông Doanh | C2 | Theo chỉ thị | tay_sai | — | sinh_tu_dong |
| Tùng Sinh Kiếm Đạo Quán | Đông Doanh | C2 | Theo chỉ thị | tay_sai | — | sinh_tu_dong |
| Bích Hải Thần Quy Môn | Đông Doanh | C3 | Theo chỉ thị | tay_sai | — | sinh_tu_dong |
| Tứ Hải Ngân Hào | Đông Doanh | C3 | Theo chỉ thị | tay_sai | — | sinh_tu_dong |
| U Minh Giáo Phân Đà | Đông Doanh | C3 | Theo chỉ thị | huyet_te_tu_cuong | — | sinh_tu_dong |
| Hắc Phàm Thủy Phỉ Đội | Đông Doanh | C4 | Trung lập | — | — | sinh_tu_dong |
| Triều Tịch San Hô Phường | Đông Doanh | C4 | Theo chỉ thị | tay_sai | — | sinh_tu_dong |
| Xích Tiêu Lãng Nhân Quán | Đông Doanh | C4 | Theo chỉ thị | huyet_te_tu_cuong | — | sinh_tu_dong |
| Hội Đồng Thành Bang Vân Thủy | Vân Thủy | C0 | Trung lập | — | — | sinh_tu_dong |
| Thiên Nhĩ Các | Vân Thủy | C1 | Trung lập | — | — | dai_chu_thu_nghiem |
| Cửu Châu Thương Minh | Vân Thủy | C1 | Trung lập | — | — | dai_chu_thu_nghiem |
| Thái Hồ Vấn Kiếm Các | Vân Thủy | C2 | Trung lập | — | — | sinh_tu_dong |
| Thủy Phỉ Hắc Đò Hội | Vân Thủy | C2 | Trung lập | — | — | sinh_tu_dong |
| Bích Ba Đảo | Vân Thủy | C2 | Trung lập | — | — | sinh_tu_dong |
| Cô Tô Yến Gia | Vân Thủy | C3 | Trung lập | — | — | sinh_tu_dong |
| Giang Nam Thẩm Thị Hào Tộc | Vân Thủy | C3 | Trung lập | — | — | sinh_tu_dong |
| Lĩnh Nam Phách Đao Môn | Vân Thủy | C3 | Trung lập | — | — | sinh_tu_dong |
| Phù Dung Ngự Thú Các | Vân Thủy | C3 | Trung lập | — | — | sinh_tu_dong |
| Phúc Oai Tiêu Cục | Vân Thủy | C3 | Trung lập | — | — | sinh_tu_dong |
| Kim Lăng Ngô Đao Môn | Vân Thủy | C4 | Trung lập | — | — | sinh_tu_dong |
| Phong Kiều Ngư Bá Bang | Vân Thủy | C4 | Trung lập | — | — | sinh_tu_dong |
| Thái Hồ Thủy Tặc Doanh | Vân Thủy | C4 | Theo chỉ thị | huyet_te_tu_cuong | — | sinh_tu_dong |
| Tố Sa Dệt Phường | Vân Thủy | C4 | Trung lập | — | — | sinh_tu_dong |
| Sa Hoàng Minh Chủ Phủ (Sa Đà) | Sa Đà | C0 | Theo chỉ thị | tay_sai | — | sinh_tu_dong |
| Thiên Cơ Khôi Lỗi Các | Sa Đà | C1 | Theo chỉ thị | tay_sai | — | dai_chu_thu_nghiem |
| Hắc Thiên Ma Giáo | Sa Đà | C1 | Theo chỉ thị | huyet_te_tu_cuong | — | dai_chu_thu_nghiem |
| Kim Luân Đại Thừa Tự | Sa Đà | C2 | Phản Thiên | — | — | chi_dinh |
| Sa Sa Lục Đạo Khái Phỉ | Sa Đà | C2 | Theo chỉ thị | huyet_te_tu_cuong | — | sinh_tu_dong |
| Hỏa Ma Tông | Sa Đà | C2 | Phản Thiên | — | — | sinh_tu_dong |
| Kim Sa Dược Vương Các | Sa Đà | C3 | Phản Thiên | — | — | sinh_tu_dong |
| Sa Lạc Huyết Kiếm Môn | Sa Đà | C3 | Theo chỉ thị | tay_sai | — | sinh_tu_dong |
| Sa Đà Kim Sa Tộc | Sa Đà | C3 | Theo chỉ thị | tay_sai | — | sinh_tu_dong |
| Tây Vực Hỏa Diệm Cơ Quan Lũy | Sa Đà | C3 | Theo chỉ thị | tay_sai | — | sinh_tu_dong |
| Hắc Thạch Lạc Đà Bang | Sa Đà | C4 | Theo chỉ thị | tay_sai | — | sinh_tu_dong |
| Thổ Hỏa La Quyền Quán | Sa Đà | C4 | Phản Thiên | — | — | sinh_tu_dong |
| Độc Hạt Sa Đạo Trại | Sa Đà | C4 | Theo chỉ thị | tay_sai | — | sinh_tu_dong |
| Vương Đình Đại Hãn (Thiết Lân) | Thiết Lân | C0 | Phản Thiên | — | — | sinh_tu_dong |
| Thiên Lang Minh | Thiết Lân | C1 | Phản Thiên | — | — | dai_chu_thu_nghiem |
| Thiết Mộc Hãn Tộc | Thiết Lân | C2 | Phản Thiên | — | — | sinh_tu_dong |
| Ma Thần Trảo Điện | Thiết Lân | C2 | Phản Thiên | — | — | sinh_tu_dong |
| Hãn Hải Kỵ Đao Lũy | Thiết Lân | C3 | Phản Thiên | — | — | sinh_tu_dong |
| Khắc Liệt Huyết Lang Tộc | Thiết Lân | C3 | Phản Thiên | — | — | sinh_tu_dong |
| Thiết Cốt Cự Nham Môn | Thiết Lân | C3 | Trung lập | — | — | sinh_tu_dong |
| Cương Thiết Lò Rèn | Thiết Lân | C4 | Phản Thiên | — | — | sinh_tu_dong |
| Huyết Nhận Mã Tặc Lũy | Thiết Lân | C4 | Phản Thiên | — | — | sinh_tu_dong |
| Hắc Nham Thú Liệp Doanh | Thiết Lân | C4 | Phản Thiên | — | — | sinh_tu_dong |
| Viện Tăng Già Tuyết Sơn | Tuyết Sơn | C0 | Trung lập | — | — | sinh_tu_dong |
| Vạn Thảo Đan Minh | Tuyết Sơn | C1 | Chia rẽ | — | — | dai_chu_thu_nghiem |
| Băng Phách Cung | Tuyết Sơn | C2 | Trung lập | — | P3→phan_thien | chi_dinh |
| Vạn Phật Tự | Tuyết Sơn | C2 | Trung lập | — | P3→phan_thien | chi_dinh |
| Băng Phách Luyện Khí Trang | Tuyết Sơn | C3 | Trung lập | — | — | sinh_tu_dong |
| Băng Tâm Đan Các | Tuyết Sơn | C3 | Trung lập | — | — | sinh_tu_dong |
| Cực Bắc Ngự Hùng Môn | Tuyết Sơn | C3 | Trung lập | — | — | sinh_tu_dong |
| Hàn Mai Kiếm Tông | Tuyết Sơn | C3 | Trung lập | — | — | sinh_tu_dong |
| Âm Quỷ Tông | Tuyết Sơn | C3 | Trung lập | — | — | sinh_tu_dong |
| Bạch Lang Thú Săn Lũy | Tuyết Sơn | C4 | Trung lập | — | — | sinh_tu_dong |
| Hàn Băng Thảo Dược Phường | Tuyết Sơn | C4 | Trung lập | — | — | sinh_tu_dong |
| Nguyệt Nha Khổ Hành Hội | Tuyết Sơn | C4 | Theo chỉ thị | tay_sai | — | sinh_tu_dong |
| Vạn Lực Dung Binh Binh Đoàn | Vùng đệm | C1 | Trung lập | — | — | dai_chu_thu_nghiem |
| Tử Vong Cốc Tuyệt Mệnh Trại | Vùng đệm | C3 | Trung lập | — | — | sinh_tu_dong |

## 4. Việc cần quyết
1. ~~Chấp nhận phe sinh tự động~~ → **đã chấp nhận**; người dùng có thể chỉnh lẻ từng thế lực chủ chốt sau.
2. Thế lực **chia rẽ**: NPC chọn phe theo tag/tính cách thế nào (đề xuất: theo `trung_thanh`, `hai_long`, `cuong_tin`, `vi_tha`, `tan_bao` và cấp bậc).
