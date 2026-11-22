# Kết quả kiểm tra tĩnh (tự động, 2026-11-19)

Sinh bởi `tools/anh/t142_world_checks.py`; ghi đè mỗi lần chạy. **PASS 38 · WARN 6 · FAIL 0**. WARN = dữ liệu còn thiếu hoặc cần quyết; FAIL = lỗi nhất quán hoặc không đạt mục tiêu thiết kế.

| Mã | Kiểm tra | Kết quả | Chi tiết |
|---|---|---|---|
| S01 | Mọi file JSON trong du_lieu/ đọc được | **PASS** |  |
| S02 | Id thế lực không trùng | **PASS** |  |
| S03 | Tên thế lực không trùng | **PASS** |  |
| S04 | Đồ thị bản đồ liên thông | **PASS** | 48/48 nút |
| S05 | Không có nút cô lập | **PASS** |  |
| S06 | Mọi thế lực gắn ≥ 1 nút chính | **PASS** |  |
| S07 | Cha của mọi thế lực tồn tại | **PASS** |  |
| S08 | Không có vòng cha–con | **PASS** |  |
| S09 | Nấc thủ lĩnh không vượt trần tầng (C4 ≤ 7, C3 ≤ 15) | **PASS** |  |
| S10 | Thủ lĩnh Đại Tông Sư (nấc ≥ 16) không xếp C3/C4 | **PASS** |  |
| S11 | Mọi thế lực có chức vụ thủ lĩnh (cấp 1) | **PASS** |  |
| S12 | Mọi thế lực có người cầm đầu (NPC thật) | **WARN** | 11 thế lực chưa có: C0-02, C0-03, C0-04, C0-05, C0-06, C0-07, C2-02, C2-04, C2-10, C3-13, C3-22 |
| S13 | Mọi nút có thế lực chi phối (mức 3) | **WARN** | Vô Ảnh Các (Hắc Thị), Sa Mạc Bão Cát Hắc Thị, Tuyệt Đỉnh Vân Tiêu Cực Cảnh |
| S14 | Mọi nút có biên độ võ lực gốc | **WARN** | 9 nút thiếu |
| S15 | Mọi vùng yêu thú có vị trí | **WARN** | VY-12, VY-13 |
| S16 | Số nút mỗi nước tỉ lệ với dân số (lệch ≤ 1,5×) | **WARN** | tỉ số nút/dân số: dai_chu 0.66, nam_so 0.61, thiet_lan 1.37, sa_da 1.37, tuyet_son 3.2, bach_viet 1.72, dong_doanh 1.57 |
| S17 | Có khu cho nấc thấp (an toàn tương đối từ ≤ nấc 6) ở mỗi nước | **PASS** | 0 nút + 119 khu sinh thêm; nước có: bach_viet, dai_chu, dong_doanh, nam_so, sa_da, thiet_lan, tuyet_son |
| S18 | Ở nấc ≤ 5 có ≥ 25% nút/khu tương đối an toàn | **PASS** | tối đa 114/187 (nút 1/48 chưa tính khu sinh thêm) |
| S19 | Ở nấc ≥ 16 vẫn còn nút nguy hiểm (không bị "bỏ phí") | **PASS** | nấc 18: 48/48 an toàn |
| S20 | Có nút do thế lực nhỏ (C3/C4) làm chủ ≥ 30% (lớp thấp của "dân số") | **WARN** | chủ nút theo tầng: C0 9, C1 17, C2 15, C3 4, khong 3 |
| S21 | Mọi lĩnh vực có bộ chức vụ | **PASS** |  |
| S22 | Ngoại lệ quan hệ trỏ tới thế lực tồn tại | **PASS** | 0 |
| S23 | Sự kiện cái cớ chỉ dùng kiểu băng đã khai báo | **PASS** |  |
| S24 | Tên mẫu thế lực động không trùng thế lực cố định | **PASS** |  |
| S25 | Chức vụ dưới thủ lĩnh không vượt thủ lĩnh quá 1 nấc (trừ C0) | **PASS** |  |
| S26 | Đủ file dữ liệu đầu ra của chuỗi script | **PASS** |  |
| S27 | Đại Dực: số khu T2/T3/T4 đạt chỉ tiêu dân số (±20%) | **PASS** | có T2 8/8, T3 12/12, T4 30/30 |
| S28 | Đại Dực: mọi khu T3/T4 có chủ khu | **PASS** | 0 |
| S29 | Đại Dực: nấc đà chủ / chủ khu không vượt trần cục bộ theo địa tầng | **PASS** |  |
| S30 | Đại Dực: ≥ 25% khu tương đối an toàn từ nấc ≤ 6 | **PASS** | 38/56 khu |
| S31 | Đại Dực: tên thế lực địa phương không trùng | **PASS** |  |
| S32 | Đại Dực: chi đà không mạnh hơn chủ khu ở > 25% khu có chi đà | **PASS** | 0/35 khu |
| S33 | Đại Dực: ở nấc ≥ 3 không có nấc nào chứa > 25% số khu (dồn ở nấc 1–2 là chủ ý: hình tháp) | **PASS** | nấc ≥ 3 đông nhất chiếm 9%; nấc 1–2 chiếm 59% |
| S34 | Mỗi nước 3–4 Đại Tông Sư quốc gia (Đại Dực ≤ 5); không tính 2 lần chức vụ trùng người | **PASS** | dai_chu 4, nam_so 4, thiet_lan 3, sa_da 3, tuyet_son 4, bach_viet 3, dong_doanh 3 |
| S35 | Mỗi nước đặt nhà 1–2 tổ chức xuyên quốc (C1) | **PASS** | dai_chu 2, nam_so 2, thiet_lan 1, sa_da 2, tuyet_son 1, bach_viet 1, dong_doanh 2 |
| S36 | Đại kiếp Đại Dực: mọi ngày thôn tính nằm trong [0, n] | **PASS** |  |
| S37 | Đại kiếp Đại Dực: khu được bảo vệ tồn tại | **PASS** |  |
| S38 | Đại kiếp Đại Dực: ẩn thế tính vào Đại Tông Sư không làm Đại Dực vượt 5 | **PASS** | Đại Dực 4 + ẩn thế 1 |
| S39 | Đại kiếp Đại Dực: ẩn thế còn lại ≤ nấc 15; công pháp mỗi người duy nhất | **PASS** |  |
| S40 | Đại kiếp Đại Dực: không khu nào bị thôn tính trước pha P2 (huyết tẩy) | **PASS** | 0 |
| S41 | Đại kiếp: mọi thế lực Đại Dực và mọi C1 có phe | **PASS** |  |
| S42 | Đại kiếp: 7 nước đều có thái độ và đủ 4 kiểu | **PASS** |  |
| S43 | Đại kiếp Đại Dực: đủ 3 kiểu kết cục thôn tính (diệt / đổi chủ / thành ổ) | **PASS** | {'bi_diet': 8, 'doi_chu': 15, 'thanh_o': 11, 'chua_ro_theo_hanh_dong_nguoi_choi': 10} |
| S44 | Hung thú ngoài đại cục: không có phe, vùng yêu thú không nằm trong lịch thôn tính | **PASS** |  |
