# Chức vụ trong thế lực (sinh bởi t139_positions.py)

> Mới là **khung vị trí**, chưa có NPC. Nấc, số lượng là tham khảo (cần test). Dữ liệu: `du_lieu/chuc_vu_mau.json` (mẫu) và `du_lieu/chuc_vu_the_luc.json` (đã áp cho từng thế lực).

## 1. Cách tổ chức

- **7 cấp bậc**: 1 thủ lĩnh · 2 phó/nhị đầu · 3 trưởng lão–hộ pháp · 4 đường chủ–trưởng bộ phận · 5 cốt cán/tinh anh · 6 thành viên chính thức · 7 ngoại vi/tạp dịch.
- **Cấp 1–5 là NPC cố ý tạo**; cấp 6–7 sinh theo phạm vi ảnh hưởng (chỉ ghi tỉ lệ so với quân số).
- Mẫu theo **lĩnh vực** (24 bộ: phái kiếm, đạo môn, phật môn, ma giáo, hải tặc, thổ phỉ, thương hội, tiêu cục, dược, độc cổ, cơ quan, ngự thú, man tộc, tình báo, đánh thuê, cái bang, rèn, sát thủ, khai mỏ + 5 bộ nhỏ) và **bộ riêng cho 8 cơ quan C0**.
- Chức vụ phụ thuộc quy mô: C1 đủ, C2 gần đủ, C3 vừa, C4 chỉ 3–4 vị trí (`size`).
- Nấc = nấc thủ lĩnh + độ lệch (ví dụ Phó −2…−1, Trưởng lão −3…−1, Đệ tử tinh anh −7…−4). Chức vụ **chính trị** ở C0 dùng nấc tuyệt đối rộng (Hoàng Đế có thể chỉ nấc 1–12: quyền lực không bằng võ lực).

## 2. Quy mô NPC cố ý tạo (ước tính)

| Tầng | Số thế lực | Ít nhất | Trung bình | Nhiều nhất |
|---|---|---|---|---|
| C0 | 8 | 20 | 26 | 34 |
| C1 | 12 | 10 | 16 | 21 |
| C2 | 20 | 10 | 14 | 21 |
| C3 | 34 | 6 | 9 | 18 |
| C4 | 25 | 2 | 4 | 8 |

Tổng ước tính **1145** NPC cố ý tạo cho 99 thế lực (cấp 1–5).

## 3. Thế lực chưa có người cầm đầu

Chức vụ đã có; cần tạo người (bước sau). Nấc thủ lĩnh bên dưới là **đặt tạm theo tầng**:

| Mã | Thế lực | Tầng | Chức vụ thủ lĩnh | Nấc tạm |
|---|---|---|---|---|
| C0-02 | Triều Đình Đại Dực (Lục Bộ & Cấm Quân) | C0 | Hoàng Đế | 16 |
| C0-03 | Hội Đồng Thành Bang Vân Thủy | C0 | Hội Trưởng Hội Đồng Thành Bang | 16 |
| C0-04 | Vương Đình Đại Hãn (Thiết Lân) | C0 | Đại Hãn (Khả Hãn) | 16 |
| C0-07 | Hội Tù Trưởng Vạn Diệp | C0 | Đại Vu Sư | 16 |

**Lưu ý:** *Bích Ba Đảo* (C3) và *Hỏa Ma Tông* (C3) được bảng quốc gia coi thủ lĩnh là **Đại Tông Sư** (nấc ≥ 16) nhưng đang xếp C3 (trần nấc 15). Nên nâng lên C2, hoặc hạ nấc thủ lĩnh. Chưa sửa; chờ bạn quyết.

## 4. Mẫu theo lĩnh vực

### kiem_dao_phai

| Cấp | Chức vụ | Vai trò | Tối thiểu (size) | Số lượng | Nấc so với thủ lĩnh |
|---|---|---|---|---|---|
| 1 | Chưởng Môn | chi_huy | 1 | 1 | +0…+0 |
| 2 | Phó Chưởng Môn | chi_huy | 2 | 1 | -2…-1 |
| 2 | Thái Thượng Trưởng Lão | chi_huy | 4 | 1 | +0…+1 |
| 3 | Chấp Pháp Trưởng Lão | chap_phap | 3 | 1 | -3…-1 |
| 3 | Truyền Công Trưởng Lão | giao_hoc | 3 | 1 | -3…-1 |
| 3 | Hộ Sơn Trưởng Lão | chien_dau | 3 | 2-3 | -3…-1 |
| 4 | Đại Sư Huynh | chien_dau | 1 | 1 | -4…-2 |
| 4 | Chưởng Quản Tàng Kinh Các | giao_hoc | 3 | 1 | -4…-2 |
| 4 | Dược Đường Đường Chủ | y_duoc | 3 | 1 | -5…-3 |
| 4 | Ngoại Vụ Đường Chủ | ngoai_giao | 3 | 1 | -5…-3 |
| 4 | Chấp Sự Đường Chủ | hau_can | 2 | 1 | -5…-3 |
| 5 | Đệ Tử Tinh Anh | chien_dau | 2 | 2-4 | -7…-4 |
| 6 | Đệ Tử Nội Môn | chien_dau | 1 | %25 | -9…-6 |
| 6 | Đệ Tử Ngoại Môn | chien_dau | 1 | %50 | -11…-8 |
| 7 | Tạp Dịch | hau_can | 1 | %25 | -14…-11 |

### dao_mon

| Cấp | Chức vụ | Vai trò | Tối thiểu (size) | Số lượng | Nấc so với thủ lĩnh |
|---|---|---|---|---|---|
| 1 | Chưởng Giáo | chi_huy | 1 | 1 | +0…+0 |
| 2 | Phó Chưởng Giáo | chi_huy | 2 | 1 | -2…-1 |
| 2 | Thái Thượng Chân Nhân | chi_huy | 4 | 1 | +0…+1 |
| 3 | Giám Viện | chap_phap | 3 | 1 | -3…-1 |
| 3 | Truyền Công Trưởng Lão | giao_hoc | 3 | 1 | -3…-1 |
| 4 | Tri Khách Đạo Nhân | ngoai_giao | 2 | 1 | -5…-3 |
| 4 | Đan Phòng Chân Nhân | y_duoc | 3 | 1 | -4…-2 |
| 4 | Chưởng Quản Tàng Kinh Các | giao_hoc | 3 | 1 | -4…-2 |
| 4 | Thủ Tịch Đại Đệ Tử | chien_dau | 1 | 1 | -4…-2 |
| 5 | Hộ Quan Đạo Sĩ | chien_dau | 2 | 3-6 | -7…-4 |
| 6 | Đệ Tử Nội Môn | chien_dau | 1 | %30 | -10…-7 |
| 7 | Đạo Đồng | hau_can | 1 | %30 | -14…-10 |

### phat_mon

| Cấp | Chức vụ | Vai trò | Tối thiểu (size) | Số lượng | Nấc so với thủ lĩnh |
|---|---|---|---|---|---|
| 1 | Phương Trượng | chi_huy | 1 | 1 | +0…+0 |
| 2 | Phó Phương Trượng | chi_huy | 2 | 1 | -2…-1 |
| 3 | Thủ Tọa Đạt Ma Viện | chien_dau | 3 | 1 | -3…-1 |
| 3 | Thủ Tọa Giới Luật Viện | chap_phap | 3 | 1 | -3…-1 |
| 3 | Thủ Tọa La Hán Đường | chien_dau | 3 | 1 | -3…-1 |
| 3 | Thủ Tọa Bát Nhã Đường | giao_hoc | 3 | 1 | -3…-1 |
| 4 | Tri Khách Tăng | ngoai_giao | 2 | 1 | -5…-3 |
| 4 | Trưởng Lão Tàng Kinh Các | giao_hoc | 3 | 1 | -4…-2 |
| 4 | Dược Vương Viện Thủ Tọa | y_duoc | 3 | 1 | -5…-3 |
| 4 | Tri Sự Tăng (quản tài sản chùa) | tai_chinh | 2 | 1 | -5…-3 |
| 5 | Võ Tăng Tinh Anh | chien_dau | 2 | 3-6 | -7…-4 |
| 6 | Tăng Nhân | giao_hoc | 1 | %50 | -10…-6 |
| 7 | Sa Di / Hành Giả | hau_can | 1 | %30 | -14…-10 |

### ma_giao_sat_thu

| Cấp | Chức vụ | Vai trò | Tối thiểu (size) | Số lượng | Nấc so với thủ lĩnh |
|---|---|---|---|---|---|
| 1 | Giáo Chủ | chi_huy | 1 | 1 | +0…+0 |
| 2 | Phó Giáo Chủ | chi_huy | 2 | 1 | -2…-1 |
| 3 | Tả Hộ Pháp | chien_dau | 2 | 1 | -3…-1 |
| 3 | Hữu Hộ Pháp | chien_dau | 2 | 1 | -3…-1 |
| 3 | Chấp Pháp Sứ | chap_phap | 3 | 1 | -4…-2 |
| 4 | Đường Chủ (Tứ Đại Đường) | chi_huy | 3 | 4 | -5…-3 |
| 4 | Thánh Nữ / Thánh Tử (người kế vị) | chi_huy | 3 | 1 | -5…-3 |
| 4 | Sát Thủ Đường Chủ | chien_dau | 2 | 1 | -5…-3 |
| 4 | Mật Thám Đường Chủ | tinh_bao | 3 | 1 | -5…-3 |
| 5 | Hương Chủ (chi nhánh) | chi_huy | 3 | 3-6 | -7…-5 |
| 5 | Sát Thủ Tinh Anh | chien_dau | 1 | 3-6 | -8…-5 |
| 6 | Giáo Chúng | chien_dau | 1 | %50 | -11…-8 |
| 7 | Tạp Dịch | hau_can | 1 | %20 | -14…-11 |

### hai_tac_thuy_phi

| Cấp | Chức vụ | Vai trò | Tối thiểu (size) | Số lượng | Nấc so với thủ lĩnh |
|---|---|---|---|---|---|
| 1 | Minh Chủ / Hải Đạo Vương | chi_huy | 1 | 1 | +0…+0 |
| 2 | Hải Bá Vương (đại phó) | chi_huy | 3 | 1-3 | -3…-1 |
| 3 | Quân Sư | chi_huy | 2 | 1 | -5…-3 |
| 3 | Hạm Đội Đảo Chủ | chien_dau | 3 | 3-7 | -5…-3 |
| 4 | Hải Chiến Thống Lĩnh | chien_dau | 1 | 1 | -6…-4 |
| 4 | Tổng Quản Kho Chiến Lợi | tai_chinh | 2 | 1 | -6…-4 |
| 4 | Hoa Tiêu (dẫn đường) | tinh_bao | 2 | 1 | -7…-5 |
| 5 | Y Sư Thuyền | y_duoc | 3 | 1 | -8…-6 |
| 5 | Thuyền Trưởng | van_chuyen | 1 | 2-6 | -8…-5 |
| 6 | Thủy Tặc Tinh Nhuệ | chien_dau | 1 | %30 | -10…-7 |
| 7 | Thủy Thủ / Phu Thuyền | hau_can | 1 | %50 | -13…-9 |

### tho_phi

| Cấp | Chức vụ | Vai trò | Tối thiểu (size) | Số lượng | Nấc so với thủ lĩnh |
|---|---|---|---|---|---|
| 1 | Đại Đương Gia | chi_huy | 1 | 1 | +0…+0 |
| 2 | Nhị Đương Gia | chi_huy | 2 | 1 | -2…-1 |
| 2 | Tam Đương Gia | chi_huy | 2 | 1 | -3…-1 |
| 3 | Quân Sư | chi_huy | 3 | 1 | -4…-2 |
| 4 | Tiên Phong | chien_dau | 1 | 1 | -3…-1 |
| 4 | Tổng Quản Kho | tai_chinh | 2 | 1 | -5…-3 |
| 5 | Đầu Mục | chien_dau | 1 | 2-6 | -6…-3 |
| 6 | Lâu La | chien_dau | 1 | %70 | -9…-5 |

### thuong_tai_chinh

| Cấp | Chức vụ | Vai trò | Tối thiểu (size) | Số lượng | Nấc so với thủ lĩnh |
|---|---|---|---|---|---|
| 1 | Hội Trưởng / Đại Chưởng Quỹ | chi_huy | 1 | 1 | +0…+0 |
| 2 | Phó Hội Trưởng | chi_huy | 2 | 1 | -2…-1 |
| 3 | Đại Tổng Quản | hau_can | 3 | 1 | -5…-3 |
| 3 | Hộ Viện Võ Sư Trưởng | chien_dau | 2 | 1 | -3…-1 |
| 4 | Trướng Phòng Tiên Sinh (kế toán) | tai_chinh | 2 | 1 | -8…-5 |
| 4 | Thẩm Định Sư (định giá) | tinh_bao | 3 | 1 | -8…-5 |
| 4 | Tổng Quản Vận Chuyển | van_chuyen | 3 | 1 | -7…-5 |
| 5 | Chưởng Quỹ Chi Nhánh | tai_chinh | 2 | 3-8 | -8…-5 |
| 5 | Hộ Viện Võ Sư | chien_dau | 1 | 3-8 | -7…-4 |
| 6 | Chưởng Quầy | tai_chinh | 1 | %20 | -10…-7 |
| 7 | Tiểu Nhị / Học Việc | hau_can | 1 | %60 | -14…-10 |

### tieu_cuc

| Cấp | Chức vụ | Vai trò | Tối thiểu (size) | Số lượng | Nấc so với thủ lĩnh |
|---|---|---|---|---|---|
| 1 | Tổng Tiêu Đầu | chi_huy | 1 | 1 | +0…+0 |
| 2 | Phó Tổng Tiêu Đầu | chi_huy | 2 | 1 | -2…-1 |
| 3 | Tiêu Đầu Chi Nhánh | chi_huy | 3 | 3-8 | -4…-2 |
| 4 | Tổng Quản Trướng Phòng | tai_chinh | 2 | 1 | -7…-5 |
| 4 | Thám Lộ Sứ | tinh_bao | 2 | 1 | -6…-4 |
| 4 | Triệu Tử Thủ (giao thiệp với lục lâm) | ngoai_giao | 2 | 1 | -6…-4 |
| 5 | Tiêu Sư | chien_dau | 1 | 3-8 | -6…-3 |
| 5 | Tranh Tử Thủ (dẫn đường) | tinh_bao | 1 | 2-4 | -8…-5 |
| 7 | Phu Xe / Tiêu Phu | van_chuyen | 1 | %60 | -12…-8 |

### dan_duoc

| Cấp | Chức vụ | Vai trò | Tối thiểu (size) | Số lượng | Nấc so với thủ lĩnh |
|---|---|---|---|---|---|
| 1 | Các Chủ / Dược Vương | chi_huy | 1 | 1 | +0…+0 |
| 2 | Phó Các Chủ | chi_huy | 3 | 1 | -2…-1 |
| 3 | Đan Sư Thủ Tịch | che_tac | 2 | 1 | -3…-1 |
| 3 | Danh Y Tọa Quán | y_duoc | 3 | 2-4 | -4…-2 |
| 4 | Chưởng Quản Dược Viên (thu hái) | hau_can | 2 | 1 | -6…-4 |
| 4 | Chưởng Quản Kho Dược | tai_chinh | 2 | 1 | -6…-4 |
| 5 | Dược Sư | y_duoc | 1 | 2-6 | -7…-4 |
| 5 | Thương Nhân Dược Liệu | tai_chinh | 3 | 2-4 | -9…-6 |
| 7 | Dược Đồng | hau_can | 1 | %50 | -13…-9 |

### doc_co_vu

| Cấp | Chức vụ | Vai trò | Tối thiểu (size) | Số lượng | Nấc so với thủ lĩnh |
|---|---|---|---|---|---|
| 1 | Giáo Chủ / Cổ Vương | chi_huy | 1 | 1 | +0…+0 |
| 2 | Đại Vu Sư | nghi_le | 2 | 1 | -2…-1 |
| 3 | Thánh Nữ | chi_huy | 3 | 1 | -4…-2 |
| 3 | Độc Sư Trưởng Lão | che_tac | 2 | 2-4 | -4…-2 |
| 4 | Cổ Sư | che_tac | 1 | 2-4 | -6…-3 |
| 4 | Vu Y | y_duoc | 2 | 1 | -6…-4 |
| 5 | Thủ Hộ Trùng (hộ vệ nuôi độc vật) | chien_dau | 2 | 2-5 | -7…-4 |
| 5 | Dạ Hành Sứ | tinh_bao | 3 | 2-4 | -7…-4 |
| 6 | Đệ Tử Độc Môn | chien_dau | 1 | %40 | -10…-7 |
| 6 | Bản Tộc Dũng Sĩ | chien_dau | 1 | %30 | -10…-7 |
| 7 | Tạp Nô | hau_can | 1 | %20 | -14…-10 |

### co_quan

| Cấp | Chức vụ | Vai trò | Tối thiểu (size) | Số lượng | Nấc so với thủ lĩnh |
|---|---|---|---|---|---|
| 1 | Các Chủ | chi_huy | 1 | 1 | +0…+0 |
| 2 | Đại Tượng Sư | che_tac | 2 | 1 | -2…-1 |
| 3 | Khôi Lỗi Sư Trưởng | che_tac | 2 | 1 | -3…-1 |
| 4 | Cơ Quan Sư | che_tac | 1 | 2-5 | -6…-3 |
| 4 | Trưởng Phòng Chế Tạo | che_tac | 3 | 1 | -6…-4 |
| 5 | Hộ Vệ Khôi Lỗi | chien_dau | 2 | 2-4 | -8…-5 |
| 7 | Thợ Học Việc | hau_can | 1 | %60 | -14…-10 |

### ngu_thu

| Cấp | Chức vụ | Vai trò | Tối thiểu (size) | Số lượng | Nấc so với thủ lĩnh |
|---|---|---|---|---|---|
| 1 | Thú Vương / Đại Tế | chi_huy | 1 | 1 | +0…+0 |
| 3 | Ngự Thú Trưởng Lão | chi_huy | 2 | 1-2 | -3…-1 |
| 4 | Ngự Thú Sư | chien_dau | 1 | 2-5 | -6…-3 |
| 4 | Thú Y | y_duoc | 2 | 1 | -7…-5 |
| 5 | Dẫn Thú Sứ (săn - bắt thú) | tinh_bao | 1 | 2-4 | -8…-5 |
| 7 | Thú Nô | hau_can | 1 | %60 | -13…-9 |

### man_toc

| Cấp | Chức vụ | Vai trò | Tối thiểu (size) | Số lượng | Nấc so với thủ lĩnh |
|---|---|---|---|---|---|
| 1 | Đại Hãn / Tộc Trưởng | chi_huy | 1 | 1 | +0…+0 |
| 2 | Phó Hãn | chi_huy | 2 | 1 | -2…-1 |
| 3 | Tế Ty | nghi_le | 2 | 1 | -3…-1 |
| 3 | Thiên Phu Trưởng | chien_dau | 2 | 2-5 | -4…-2 |
| 4 | Quân Sư / Mưu Sĩ | chi_huy | 3 | 1 | -6…-4 |
| 4 | Bách Phu Trưởng | chien_dau | 1 | 4-10 | -6…-3 |
| 5 | Dũng Sĩ Tinh Nhuệ | chien_dau | 1 | 3-6 | -8…-5 |
| 6 | Lang Kỵ | chien_dau | 1 | %40 | -10…-7 |
| 7 | Mục Dân | hau_can | 1 | %40 | -14…-10 |

### tinh_bao

| Cấp | Chức vụ | Vai trò | Tối thiểu (size) | Số lượng | Nấc so với thủ lĩnh |
|---|---|---|---|---|---|
| 1 | Các Chủ | chi_huy | 1 | 1 | +0…+0 |
| 2 | Tổng Mật Thám | tinh_bao | 2 | 1 | -2…-1 |
| 3 | Thám Tử Trưởng | tinh_bao | 2 | 2-5 | -4…-2 |
| 4 | Chưởng Quản Lưu Trữ | hau_can | 3 | 1 | -7…-5 |
| 5 | Thư Sinh Phiên Dịch | ngoai_giao | 3 | 2-4 | -9…-6 |
| 5 | Mật Thám Chi Nhánh | tinh_bao | 2 | 3-8 | -8…-5 |
| 6 | Giao Liên | tinh_bao | 1 | %40 | -11…-8 |
| 7 | Tai Mắt (người cung cấp tin) | tinh_bao | 1 | %40 | -14…-10 |

### linh_danh_thue

| Cấp | Chức vụ | Vai trò | Tối thiểu (size) | Số lượng | Nấc so với thủ lĩnh |
|---|---|---|---|---|---|
| 1 | Đoàn Trưởng | chi_huy | 1 | 1 | +0…+0 |
| 2 | Phó Đoàn Trưởng | chi_huy | 2 | 1 | -2…-1 |
| 3 | Quân Sư | chi_huy | 3 | 1 | -4…-2 |
| 4 | Đội Trưởng | chien_dau | 1 | 4-8 | -6…-3 |
| 5 | Võ Sĩ Tinh Nhuệ | chien_dau | 1 | 3-6 | -8…-5 |
| 6 | Lính Đánh Thuê | chien_dau | 1 | %70 | -11…-7 |
| 7 | Hậu Cần | hau_can | 1 | %20 | -14…-10 |

### khat_cai_bang

| Cấp | Chức vụ | Vai trò | Tối thiểu (size) | Số lượng | Nấc so với thủ lĩnh |
|---|---|---|---|---|---|
| 1 | Bang Chủ | chi_huy | 1 | 1 | +0…+0 |
| 3 | Tứ Đại Trưởng Lão | chi_huy | 2 | 4 | -2…-1 |
| 3 | Chấp Pháp Trưởng Lão | chap_phap | 3 | 1 | -3…-1 |
| 4 | Bát Đại Đà Chủ | chi_huy | 3 | 8 | -5…-3 |
| 5 | Đệ Tử Tám Túi | chien_dau | 2 | 4-8 | -8…-5 |
| 6 | Đệ Tử Ít Túi | tinh_bao | 1 | %50 | -12…-8 |
| 7 | Khất Cái | tinh_bao | 1 | %40 | -16…-12 |

### ren_binh_khi

| Cấp | Chức vụ | Vai trò | Tối thiểu (size) | Số lượng | Nấc so với thủ lĩnh |
|---|---|---|---|---|---|
| 1 | Chưởng Lò / Đúc Sư Trưởng | chi_huy | 1 | 1 | +0…+0 |
| 3 | Đại Sư Phụ | che_tac | 2 | 1 | -2…-1 |
| 4 | Luyện Kim Sư | che_tac | 2 | 1-2 | -4…-2 |
| 5 | Thợ Rèn Chính | che_tac | 1 | 2-4 | -5…-2 |
| 6 | Thợ Học Việc | che_tac | 1 | %50 | -8…-4 |
| 7 | Phu Lò | hau_can | 1 | %40 | -12…-8 |

### sat_thu_mat_dao

| Cấp | Chức vụ | Vai trò | Tối thiểu (size) | Số lượng | Nấc so với thủ lĩnh |
|---|---|---|---|---|---|
| 1 | Trại Chủ | chi_huy | 1 | 1 | +0…+0 |
| 2 | Phó Trại Chủ | chi_huy | 2 | 1 | -2…-1 |
| 4 | Sát Thủ Hàng Đầu | chien_dau | 2 | 2-4 | -4…-2 |
| 5 | Mật Thám | tinh_bao | 1 | 2-4 | -6…-3 |
| 7 | Tạp Dịch | hau_can | 1 | %30 | -12…-8 |

### hao_toc_khai_mo

| Cấp | Chức vụ | Vai trò | Tối thiểu (size) | Số lượng | Nấc so với thủ lĩnh |
|---|---|---|---|---|---|
| 1 | Gia Chủ | chi_huy | 1 | 1 | +0…+0 |
| 3 | Tộc Lão | chi_huy | 2 | 1-3 | -3…-1 |
| 4 | Quản Gia | hau_can | 2 | 1 | -6…-3 |
| 5 | Mỏ Đầu | hau_can | 1 | 2-4 | -7…-4 |
| 6 | Hộ Vệ | chien_dau | 1 | %30 | -9…-5 |
| 7 | Thợ Mỏ | hau_can | 1 | %60 | -12…-8 |

### det_may_am_khi

| Cấp | Chức vụ | Vai trò | Tối thiểu (size) | Số lượng | Nấc so với thủ lĩnh |
|---|---|---|---|---|---|
| 1 | Chủ Phường | chi_huy | 1 | 1 | +0…+0 |
| 4 | Quản Sự | hau_can | 1 | 1 | -3…-1 |
| 5 | Thợ Cả / Người Có Tay Nghề | che_tac | 1 | 1-3 | -4…-2 |
| 7 | Thợ Dệt | hau_can | 1 | %80 | -6…-3 |

### van_tai_lac_da

| Cấp | Chức vụ | Vai trò | Tối thiểu (size) | Số lượng | Nấc so với thủ lĩnh |
|---|---|---|---|---|---|
| 1 | Đội Trưởng Lạc Đà Đoàn | chi_huy | 1 | 1 | +0…+0 |
| 4 | Quản Sự | hau_can | 1 | 1 | -3…-1 |
| 5 | Thợ Cả / Người Có Tay Nghề | che_tac | 1 | 1-3 | -4…-2 |
| 7 | Người Dắt Lạc Đà | hau_can | 1 | %80 | -6…-3 |

### tu_hanh

| Cấp | Chức vụ | Vai trò | Tối thiểu (size) | Số lượng | Nấc so với thủ lĩnh |
|---|---|---|---|---|---|
| 1 | Trụ Trì Am Tu | chi_huy | 1 | 1 | +0…+0 |
| 4 | Quản Sự | hau_can | 1 | 1 | -3…-1 |
| 5 | Thợ Cả / Người Có Tay Nghề | che_tac | 1 | 1-3 | -4…-2 |
| 7 | Hành Giả | hau_can | 1 | %80 | -6…-3 |

### ngoc_trai_hai_san

| Cấp | Chức vụ | Vai trò | Tối thiểu (size) | Số lượng | Nấc so với thủ lĩnh |
|---|---|---|---|---|---|
| 1 | Chủ Phường Ngọc | chi_huy | 1 | 1 | +0…+0 |
| 4 | Quản Sự | hau_can | 1 | 1 | -3…-1 |
| 5 | Thợ Cả / Người Có Tay Nghề | che_tac | 1 | 1-3 | -4…-2 |
| 7 | Thợ Lặn | hau_can | 1 | %80 | -6…-3 |

### lang_nhan

| Cấp | Chức vụ | Vai trò | Tối thiểu (size) | Số lượng | Nấc so với thủ lĩnh |
|---|---|---|---|---|---|
| 1 | Chủ Quán | chi_huy | 1 | 1 | +0…+0 |
| 4 | Quản Sự | hau_can | 1 | 1 | -3…-1 |
| 5 | Thợ Cả / Người Có Tay Nghề | che_tac | 1 | 1-3 | -4…-2 |
| 7 | Lãng Nhân | hau_can | 1 | %80 | -6…-3 |

## 5. Bộ riêng cho cơ quan thể chế (C0)

### C0-01 Huyền Ảnh Vệ & Ngân Hình Môn

| Cấp | Chức vụ | Vai trò | Số lượng | Nấc |
|---|---|---|---|---|
| 1 | Đô Đốc Trấn Quốc (Huyền Ảnh Vệ) | chi_huy | 1 | 16–16 |
| 2 | Chỉ Huy Đồng Tri | chi_huy | 2 | 13–15 |
| 2 | Thần Bộ (Ngân Hình Môn) | chap_phap | 1 | 15–17 |
| 3 | Bắc Trấn Phủ Ty Trấn Phủ Sứ (Chiếu Ngục) | chap_phap | 1 | 12–14 |
| 3 | Nam Trấn Phủ Ty Trấn Phủ Sứ | tinh_bao | 1 | 12–14 |
| 4 | Thiên Hộ | chien_dau | 4-8 | 10–13 |
| 4 | Kim Bài Bộ Đầu | chap_phap | 3-6 | 9–12 |
| 5 | Bách Hộ | chien_dau | 6-12 | 7–10 |
| 6 | Tổng Kỳ / Tiểu Kỳ | chien_dau | %10 | 5–8 |
| 7 | Cẩm Y Lực Sĩ | chien_dau | %60 | 3–6 |

### C0-02 Triều Đình Đại Dực (Lục Bộ & Cấm Quân)

| Cấp | Chức vụ | Vai trò | Số lượng | Nấc |
|---|---|---|---|---|
| 1 | Hoàng Đế | chinh_tri | 1 | 1–12 |
| 2 | Thái Tử | chinh_tri | 1 | 1–12 |
| 2 | Vương Gia (tranh quyền) | chinh_tri | 1-3 | 1–14 |
| 2 | Thủ Phụ Nội Các | chinh_tri | 1 | 1–8 |
| 3 | Đại Nội Tổng Quản | chi_huy | 1 | 16–17 |
| 3 | Thần Kiếm Quốc Sư | chi_huy | 1 | 16–17 |
| 3 | Trấn Bắc Đại Tướng Quân | chien_dau | 1 | 16–17 |
| 3 | Thượng Thư Lại Bộ | chinh_tri | 1 | 2–10 |
| 3 | Thượng Thư Hộ Bộ | tai_chinh | 1 | 2–10 |
| 3 | Thượng Thư Lễ Bộ | nghi_le | 1 | 2–10 |
| 3 | Thượng Thư Binh Bộ | chi_huy | 1 | 6–13 |
| 3 | Thượng Thư Hình Bộ | chap_phap | 1 | 4–12 |
| 3 | Thượng Thư Công Bộ | che_tac | 1 | 2–10 |
| 4 | Ngự Sử Đại Phu | chap_phap | 1 | 2–9 |
| 4 | Cấm Quân Thống Lĩnh | chien_dau | 2-3 | 12–14 |
| 4 | Thần Cơ Doanh Đô Đốc | che_tac | 1 | 11–14 |
| 4 | Tuần Phủ | chinh_tri | 4-8 | 3–10 |
| 5 | Tri Phủ | chinh_tri | 6-12 | 2–9 |
| 6 | Tri Huyện | chinh_tri | %2 | 2–8 |
| 7 | Binh Sĩ Cấm Quân | chien_dau | %70 | 2–7 |

### C0-03 Hội Đồng Thành Bang Vân Thủy

| Cấp | Chức vụ | Vai trò | Số lượng | Nấc |
|---|---|---|---|---|
| 1 | Hội Trưởng Hội Đồng Thành Bang | chinh_tri | 1 | 4–14 |
| 2 | Đại Thương Gia Ủy Viên | tai_chinh | 3-5 | 3–13 |
| 3 | Thành Chủ (12 thành bang) | chinh_tri | 6-12 | 4–13 |
| 3 | Tổng Đốc Thủy Quân Thiết Hạm | chi_huy | 1 | 13–15 |
| 3 | Tổng Quản Kho Bạc | tai_chinh | 1 | 3–10 |
| 4 | Pháp Quan Thương Pháp | chap_phap | 1-2 | 3–9 |
| 4 | Chưởng Hải Quan | tai_chinh | 2-4 | 3–9 |
| 5 | Thủy Binh Đô Úy | chien_dau | 4-8 | 8–12 |
| 7 | Thủy Binh | chien_dau | %60 | 3–8 |

### C0-04 Vương Đình Đại Hãn (Thiết Lân)

| Cấp | Chức vụ | Vai trò | Số lượng | Nấc |
|---|---|---|---|---|
| 1 | Đại Hãn (Khả Hãn) | chinh_tri | 1 | 15–18 |
| 2 | Tả Hiền Vương | chinh_tri | 1 | 12–15 |
| 2 | Hữu Hiền Vương | chinh_tri | 1 | 12–15 |
| 3 | Đại Tế Ty Lang Đồ Đằng | nghi_le | 1 | 16–17 |
| 3 | Chủ Tịch Hội Đồng Tù Trưởng | chinh_tri | 1 | 8–14 |
| 3 | Tù Trưởng Thị Tộc | chinh_tri | 6-12 | 8–14 |
| 3 | Đại Tướng Kỵ Binh | chien_dau | 2-3 | 13–16 |
| 4 | Hãn Vệ Thống Lĩnh | chien_dau | 1 | 12–15 |
| 5 | Thiên Phu Trưởng | chien_dau | 8-16 | 9–12 |
| 6 | Dũng Sĩ Cự Cốt | chien_dau | %10 | 6–10 |
| 7 | Kỵ Binh Thiết Lân | chien_dau | %70 | 4–8 |

### C0-05 Sa Hoàng Minh Chủ Phủ (Sa Đà)

| Cấp | Chức vụ | Vai trò | Số lượng | Nấc |
|---|---|---|---|---|
| 1 | Sa Hoàng Minh Chủ | chinh_tri | 1 | 16–17 |
| 2 | Quốc Vương Ốc Đảo (8 nước) | chinh_tri | 8 | 3–13 |
| 3 | Hội Trưởng Hội Kỵ Mã Sa Mạc | chi_huy | 1 | 10–14 |
| 3 | Thủy Lệnh (quản nguồn nước) | chinh_tri | 1-3 | 3–9 |
| 3 | Tổng Quản Thương Lộ | tai_chinh | 1 | 5–11 |
| 4 | Đao Khách Độc Hành (thủ lĩnh) | chien_dau | 2-4 | 12–15 |
| 4 | Thống Lĩnh Kỵ Xạ Lạc Đà | chien_dau | 2-3 | 11–14 |
| 5 | Ám Nhẫn Bão Cát Đội Trưởng | tinh_bao | 3-6 | 9–12 |
| 7 | Kỵ Binh Sa Mạc | chien_dau | %70 | 4–8 |

### C0-06 Viện Tăng Già Tuyết Sơn

| Cấp | Chức vụ | Vai trò | Số lượng | Nấc |
|---|---|---|---|---|
| 1 | Hoạt Phật Đệ Cửu Thế | nghi_le | 1 | 16–18 |
| 2 | Đại Nhật Pháp Vương | chi_huy | 1 | 16–17 |
| 2 | Viện Trưởng Viện Tăng Già | chinh_tri | 1 | 12–16 |
| 3 | Kim Cương Hộ Pháp | chien_dau | 2-4 | 13–15 |
| 3 | Trụ Trì Đại Tự (các chùa) | chinh_tri | 6-12 | 11–15 |
| 4 | Thủ Tọa Giới Luật Viện | chap_phap | 1 | 12–14 |
| 4 | Quản Gia Tự Viện (tài sản) | tai_chinh | 1-2 | 5–10 |
| 5 | Tăng Binh Kim Cương Thống Lĩnh | chien_dau | 3-6 | 11–13 |
| 6 | Tăng Binh Kim Cương | chien_dau | %30 | 4–9 |
| 7 | Tăng Nhân / Hành Giả | giao_hoc | %50 | 1–6 |

### C0-07 Hội Tù Trưởng Vạn Diệp

| Cấp | Chức vụ | Vai trò | Số lượng | Nấc |
|---|---|---|---|---|
| 1 | Đại Vu Sư | nghi_le | 1 | 16–17 |
| 2 | Độc Vương | chi_huy | 1 | 16–17 |
| 3 | Tù Trưởng Bản Tộc | chinh_tri | 8-16 | 6–13 |
| 3 | Đại Trưởng Lão Linh Nhĩ | nghi_le | 1 | 16–17 |
| 3 | Thập Vạn Đại Sơn Thú Vương | chien_dau | 1 | 16–17 |
| 4 | Vu Y Trưởng | y_duoc | 1-2 | 8–12 |
| 4 | Thủ Lĩnh Tượng Binh | chien_dau | 2-3 | 9–12 |
| 4 | Thần Cung Thủ Trưởng | chien_dau | 2-3 | 10–13 |
| 6 | Dũng Sĩ Dạ Hành | chien_dau | %30 | 5–9 |
| 7 | Dân Bản | hau_can | %50 | 1–5 |

### C0-08 Huyền Phủ Võ Sĩ Đoàn

| Cấp | Chức vụ | Vai trò | Số lượng | Nấc |
|---|---|---|---|---|
| 1 | Chinh Di Đại Tướng Quân | chinh_tri | 1 | 15–16 |
| 2 | Gia Lão | chinh_tri | 2-4 | 8–13 |
| 3 | Đảo Chủ Lãnh Chúa | chinh_tri | 6-12 | 9–14 |
| 3 | Thống Lĩnh Võ Sĩ | chien_dau | 2-3 | 12–14 |
| 4 | Thị Vệ Trưởng | chien_dau | 1 | 12–14 |
| 4 | Ám Nhẫn Đầu Lĩnh | tinh_bao | 1-2 | 10–13 |
| 5 | Võ Sĩ Tinh Nhuệ | chien_dau | 8-16 | 8–12 |
| 6 | Võ Sĩ (gia thần) | chien_dau | %50 | 5–9 |
| 7 | Tùy Tùng | hau_can | %30 | 2–6 |
