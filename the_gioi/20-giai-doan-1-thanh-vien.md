# Giai đoạn một: người chơi trong thế lực (đã duyệt 2026-11-19)

> **Lưu ý (2026-11-19, theo người chơi): đang bàn cơ chế, chưa chỉnh ngưỡng.** Mọi con số ở đây là chỗ giữ chỗ; kết quả mô phỏng chỉ để tham khảo, không phải kết luận. Sinh bởi `tools/anh/t148_giai_doan_1_sim.py`; dữ liệu `du_lieu/giai_doan_1.json`. **Quyết định đã duyệt:** làm giai đoạn một của `19`. Con số là **tham khảo**; mô phỏng headless đơn giản để chỉnh ngưỡng (test D08). Chưa có giao diện, chưa nối engine.

## 1. Phạm vi

- **Có:** gia nhập leo thang (bảng ở `13`, mục 4), cấp 7→4, nhận nhiệm vụ theo vai trò, lương, xin thăng cấp, dùng khung chức vụ có sẵn (`08`).
- **Chưa:** quản lý (cấp 4 trở lên có thẻ quyết định), soán ngôi, lập băng.

## 2. Quy tắc

**Nấc tối thiểu để giữ cấp** (theo tầng thế lực; tầng cao đòi nấc cao hơn):

| Tầng | Cấp 7 | Cấp 6 | Cấp 5 | Cấp 4 |
|---|---|---|---|---|
| C4 | 1 | 2 | 4 | 6 |
| C3 | 2 | 3 | 5 | 8 |
| C2 | 3 | 4 | 6 | 9 |
| C1 | 4 | 5 | 7 | 10 |
| C0 | 3 | 4 | 6 | 9 |

**Thăng cấp:**

> **[SỬA 2026-11-28, người dùng chốt]** Hạ ngày tối thiểu 15 / 45 / 100 → **7 / 20 / 45** và uy tín 30 / 140 / 380 → **20 / 85 / 230** để lên cấp 4 trong ~100–120 ngày; **không hạ nấc giữ cấp**. Bảng dưới là số gốc; số đang dùng ở `du_lieu/giai_doan_1.json`.


| Bước | Uy tín | Ngày tối thiểu ở cấp | Điều kiện |
|---|---|---|---|
| 7->6 | 30 | 15 | đủ nấc |
| 6->5 | 140 | 45 | đủ nấc + người giới thiệu cấp 4 trở lên |
| 5->4 | 380 | 100 | đủ nấc + 1 nhiệm vụ khó + người giới thiệu cấp 3 trở lên |

**Lương (bạc/tháng)** = 2 × hệ số tầng (C4 ×1, C3 ×2, C2 ×4, C1 ×8, C0 ×6) × hệ số cấp (cấp 7 ×1, cấp 6 ×2, cấp 5 ×4, cấp 4 ×8).

**Rủi ro nhiệm vụ:** xác suất thất bại = 0,12 + 0,13 × (độ khó nấc − nấc người chơi + nấc tối thiểu cấp), giới hạn 0,05–0,9; thất bại: mất nửa điểm, bị thương 5 ngày; chết 4% nếu chênh ≥ 3.

## 3. Nhiệm vụ theo vai trò (3 mức mỗi vai trò, 39 nhiệm vụ)

Cùng một động từ "nhận nhiệm vụ", danh sách khác theo vai trò (xem `19`, mục 3). Độ khó tương đối cộng vào nấc tối thiểu của cấp.

| Vai trò | Dễ (3 ngày) | Vừa (7 ngày) | Khó (15 ngày) |
|---|---|---|---|
| chien_dau | Tuần tra quanh khu | Hộ tống đoàn thương lái | Dẹp nhóm thổ phỉ gây hại |
| chi_huy | Điều người dọn dẹp, báo cáo | Dẫn đội đi một chuyến | Chủ trì giải quyết tranh chấp nội bộ |
| hau_can | Quét dọn, khuân vác | Quản kho, kiểm hàng | Lo hậu cần cho đợt xuất quân |
| chap_phap | Canh gác nội quy | Điều tra vụ mất cắp | Truy bắt kẻ phản bội |
| giao_hoc | Dạy quyền cước cho đệ tử mới | Sao chép / giải thích bí kíp | Dẫn một nhóm luyện công đột phá |
| y_duoc | Hái thuốc, sắc thuốc | Chữa thương cho đội | Cứu bệnh nhân nguy kịch |
| che_tac | Mài, vá binh khí | Chế một mẻ binh khí / khôi lỗi | Chế vật phẩm hiếm theo đơn |
| tai_chinh | Ghi sổ, đếm bạc | Thu nợ / kiểm tra chi nhánh | Đàm phán hợp đồng lớn |
| tinh_bao | Nghe ngóng ở tửu quán | Theo dõi một mục tiêu | Thâm nhập thu tin mật |
| ngoai_giao | Mời khách, tiếp đón | Mang thư đến thế lực khác | Thương thảo liên minh |
| van_chuyen | Đánh xe, chở hàng gần | Chuyên chở hàng quý | Dẫn đoàn vượt nơi nguy hiểm |
| nghi_le | Chuẩn bị tế lễ | Chủ trì lễ nhỏ | Dẫn nghi lễ quan trọng |
| chinh_tri | Chép văn thư | Giải quyết khiếu nại của dân | Soạn chính sách một vùng |

Mô phỏng dùng bảng nhiệm vụ của vai trò chiến đấu làm đại diện (điểm và độ khó giống nhau giữa vai trò).

## 4. Mô phỏng thời gian lên cấp 4 (trung vị, 300 lượt mỗi dòng; người chơi bắt đầu nấc 2)

| Tầng | Tốc độ lên nấc | Lên cấp 4 | Cấp 6 | Cấp 5 | Cấp 4 (ngày) | Chết | Thất bại TB |
|---|---|---|---|---|---|---|---|
| C4 | nhanh (1 nấc / 45 ngày) | 100% | 21 | 111 | 218 | 0.0% | 2.9 |
| C4 | vừa (1 nấc / 70 ngày) | 100% | 21 | 160 | 299 | 0.0% | 4.3 |
| C4 | chậm (1 nấc / 110 ngày) | 100% | 21 | 239 | 459 | 0.0% | 7.0 |
| C3 | nhanh (1 nấc / 45 ngày) | 100% | 54 | 155 | 291 | 0.0% | 4.4 |
| C3 | vừa (1 nấc / 70 ngày) | 100% | 81 | 229 | 444 | 0.0% | 7.0 |
| C3 | chậm (1 nấc / 110 ngày) | 100% | 120 | 349 | 681 | 0.0% | 11.0 |
| C2 | nhanh (1 nấc / 45 ngày) | 100% | 101 | 199 | 336 | 0.0% | 6.6 |
| C2 | vừa (1 nấc / 70 ngày) | 100% | 151 | 299 | 515 | 0.0% | 10.5 |
| C2 | chậm (1 nấc / 110 ngày) | 0% | 231 | 459 | None | 0.0% | 15.6 |
| C1 | nhanh (1 nấc / 45 ngày) | 100% | 146 | 244 | 381 | 0.0% | 6.6 |
| C1 | vừa (1 nấc / 70 ngày) | 100% | 221 | 370 | 585 | 0.0% | 10.3 |
| C1 | chậm (1 nấc / 110 ngày) | 0% | 341 | 569 | None | 0.0% | 14.3 |

**Đọc kết quả:** tiêu chí tham khảo của test D08 là lên cấp 4 trong 60–120 ngày. Với tốc độ lên nấc vừa, trung vị theo tầng là 299, 444, 515, 585 ngày. Tầng cao hơn đòi nấc cao hơn nên lên chậm hơn hoặc không lên được nếu người chơi lên nấc chậm. Nấc người chơi là yếu tố quyết định, không phải số nhiệm vụ. **Phát hiện:** thời gian lên cấp 4 bị chặn bởi ngưỡng nấc, không phải uy tín (uy tín đủ sớm); tiêu chí 60–120 ngày của D08 là phỏng đoán và không đạt với bất kỳ tốc độ lên nấc nào thử ở đây (cấp 4 mất 218–681 ngày). Tốc độ lên nấc (1 nấc / 45–110 ngày) cũng là giả định, vì hệ tu luyện thật chưa nối. So với đồng hồ đại kiếp (n = 540 ngày ở thử nghiệm Đại Dực): chỉ thế lực nhỏ (C4) cho lên cấp 4 trước ngày 300 ở tốc độ vừa; thế lực C2 trở lên thường không kịp.

**Chỉnh có thể làm:** hạ nấc tối thiểu của cấp 5 và 4; cho nhiệm vụ khó cộng nhiều điểm hơn; hoặc coi cấp 4 ở thế lực lớn là mục tiêu dài hạn (ngoài ván n ngày). Quyết sau khi có tốc độ lên nấc thật.

## 5. Việc kế tiếp

- Nối `giai_doan_1.json` vào engine khi chuyển sang 19 nấc (test H01).
- Chơi thử vòng thu nhỏ (D01) để kiểm tra nhịp thật.
- Giao diện nhận nhiệm vụ tối giản (danh sách việc theo vai trò).
- Bước sau: quản lý cấp 4 (giai đoạn hai).
