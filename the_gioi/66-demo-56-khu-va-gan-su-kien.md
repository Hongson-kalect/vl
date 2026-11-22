# Demo 56 khu Đại Chu và độ phủ gắn sự kiện — 2026-11-21

> Script: `t191_nap_56_khu_demo.py` (khu, đường, thế lực, vá UI), `t189_gan_su_kien_dia_diem.py` (bảng gán nay cho **cả 99 thế lực**), `t186_nap_dia_diem_demo.py` (địa điểm + gán sự kiện). **Thứ tự chạy:** t182_khuon → t183 → t184 → t185 → t188 → t189 → (t182_xuat_demo) → t191 → t186.

## 1. Đã nạp 56 khu
- 12 nút gốc + 44 khu sinh tự động (T2 2, T3 12, T4 30): tổng **56 khu, 77 đường, liên thông, tối đa 4 chặng từ Biện Kinh**.
- Đường: giữ các đường gốc; mỗi khu mới nối khu cha (`cha_khu`), T2/T3 thêm đường tắt tới khu gần nhất (≤ 12 đơn vị, ~360 km). Km = khoảng cách x 30.
- Mỗi khu có thế lực hiện diện (thế lực địa phương `DP-DC-*` + phân đà C1–C3), thuật ngữ T2/T3/T4 (Thành/Trấn/Thôn), đủ địa điểm theo khuôn (4–19 địa điểm/khu), NPC (224 người, tên Đại Chu).
- UI: tiêu đề "Bản đồ Đại Chu (56 khu)", nút T4 nhỏ hơn, nhãn chỉ hiện cho khu lớn hoặc khu đang đứng/kề, `TANG` thêm Trấn/Thôn.
- Chạy thử: đi tới một thôn T4 (4 chặng) hợp lệ, hiện đúng địa điểm thôn và NPC, đủ sự kiện chung phù hợp (19), 120 hành động ngẫu nhiên 381 ms, không lỗi console.

## 2. Sửa lỗi dữ liệu phát hiện lúc nạp
Văn phòng thế lực mỗi khu bị cắt còn 8 theo tầng, nên nhiều thế lực C3/C4 **không có văn phòng ở khu nhà** (ví dụ Biện Kinh Thôi Thị ở Biện Kinh). Sửa `t182`: thế lực có tổng đàn/nhà tại khu luôn có văn phòng. Kèm đổi tên "Vu Y đường" thành "Vu Y viện" ở form độc cổ vu (hết trùng tên).

## 3. Trả lời: sự kiện và địa điểm đã nạp đủ chưa?
| Loại sự kiện | Số trong demo | Gắn địa điểm |
|---|---|---|
| Sự kiện thế lực C0-C4 (bake) | 121 | **117 gắn** (C0 21, C1 6, C2 20, C3 46, C4 24); 4 sự kiện C1-01 chưa gắn vì thế lực nhà ở Kim Lăng (ngoài Đại Chu), vẫn kích theo khu |
| Sự kiện lặp lại | 95 | **chưa gắn**: kích theo khu (vao_khu/mỗi ngày/đường đi) |
| Chuỗi chung | 26 | **chưa gắn** (22 chuỗi có bước NPC nhưng không thuộc thế lực nào) |
| Chuỗi viết tay C0 (11 trong bake demo) | có trong 21 sự kiện C0 | gắn như sự kiện C0 |
| Địa điểm do sự kiện sinh (doc 60) | 3 mẫu | **chưa nạp**, chưa có sự kiện nào sinh địa điểm |

Cơ chế gắn: bước có NPC {chức vụ, thế lực} → nơi chức vụ đứng quầy, rồi theo vai trò, rồi văn phòng/địa điểm chính. **Phủ trên 1.700 sự kiện bake (seed 1, 2, 3):** 1.597 có ít nhất một bước NPC gắn được; 103 dùng địa điểm chính; bước NPC giải trực tiếp theo chức vụ 33% (C2 78%; thế lực nhỏ ít địa điểm riêng nên rơi về văn phòng), theo vai trò 14%, về địa điểm chính 53%.
Sự kiện bắt đầu ở địa điểm vào được (cửa mở, hoặc văn phòng của chính thế lực); nếu bước đầu ở nơi cần chức vụ thì sự kiện đưa người chơi vào trong như được mời. Đã thử cho C0 (Đại sảnh Bộ Đầu), C1 (Văn phòng Thiên Ngoại Lâu), C2 (Tri Khách), C3 (Văn phòng Biện Kinh Thôi Thị), C4 (Văn phòng Bách Thảo Dược Hiệu, nấc 1–5).

## 4. Việc còn lại
1. Gắn địa điểm cho sự kiện lặp lại và chuỗi chung (theo `nhom`/môi trường: ví dụ thiên tai ở bãi ngoài, nhờ vả ở quán).
2. Thế lực địa phương của 44 khu mới (`DP-DC-*`) chưa có sự kiện riêng; NPC của họ đều là "Dân làng"; cần chức vụ và mẫu sự kiện địa phương.
3. Sự kiện C0/C1 ở các nước khác và nút ngoài Đại Chu chưa vào demo (demo mới Đại Chu).
4. Nạp địa điểm do sự kiện sinh (60) vào demo: ô trống và bản đồ lớn.
5. Chức vụ trong demo để vào các nơi cần chức vụ mà không cần sự kiện mời.
