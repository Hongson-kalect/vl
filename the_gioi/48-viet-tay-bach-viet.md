# Chuỗi viết tay thứ ba: Hội Tù Trưởng Vạn Diệp (C0-07) — 2026-11-20

> Cùng cách làm với 46 và 47. Dữ liệu: `du_lieu/co_duyen_viet_tay_the_luc.json` (chung; sinh bởi `tools/anh/t174_viet_tay_bach_viet.py`, thư viện `t172lib_viet_tay.py`). **[ĐỀ XUẤT]** toàn bộ, chưa duyệt.

## 1. Chất riêng của Vạn Diệp
- **Khép kín sau chướng khí**, chỉ có một **độc đạo** do **Cổ Thần Minh** giữ (doc 01, 17). Người ngoài là chuyện hiếm và đáng ngờ.
- **Nội chiến kiểu khác Đại Dực** (doc 17): **bản tộc thân ngoại** chống **giáo phái bài ngoại**, không phải triều đình chống giang hồ.
- Giọng văn thiên về **lễ tục, rừng, độc, vu thuật, trống đồng**, khác chính trị cung đình (Triều Đình) và pháp luật (Huyền Ảnh Vệ).
- Chức vụ của thế lực: Đại Vu Sư, Độc Vương, Tù Trưởng Bản Tộc, Đại Trưởng Lão Linh Nhĩ, Thập Vạn Đại Sơn Thú Vương, Vu Y Trưởng, Dũng Sĩ Dạ Hành, Dân Bản. Địa điểm: Thanh Diệp Trại Bản Doanh, Sương Mù Trấn Thị, Linh Nhĩ Tộc Thụ Trang, Vạn Độc Giáo Tổng Đàn, Đầm Lầy Tử Vong, Diệp Khê Bản, Đào Đàm Phủ, Diệp Lâm Châu.

## 2. Sáu chuỗi
| Mã | Tên | Loại | Nấc | Bước | Lựa chọn | Nội dung |
|---|---|---|---|---|---|---|
| `VT-C0-07-01` | Cửa vào Hội Tù Trưởng Vạn Diệp | người ngoài | 10–15 | 12 | 5 / 15 | Vượt chướng khí; chọn người dẫn đường của bản tộc thân ngoại, giáo phái bài ngoại hay tự đi; mỗi người mang theo một phe; thử thách giao thuốc giải, giao đồ, độc thú; nói gì với Tù Trưởng ở Thanh Diệp Trại |
| `VT-C0-07-02` | Hội Tù Trưởng Vạn Diệp vỡ đôi | thành viên | 10–16 | 16 | 5 / 15 | Đóng chướng khí (Đại Vu Sư) hay mở đường ngoại nhân (tù trưởng); đi Vạn Độc Giáo hay Sương Mù Trấn Thị thương nhân; hoặc dùng lễ "Mùa Tạ Rừng" hoà giải; chốt: đóng, mở hay tách đôi Hội |
| `VT-C0-07-03` | Lễ Tạ Rừng của Hội Tù Trưởng Vạn Diệp | bất kỳ | 4–9 | 8 | 2 / 6 | Nhân văn cấp thấp: dựng lễ tiễn người đã mất sau mùa lũ; đốn cây trầm cuối cùng hay không; đặt đèn |
| `VT-C0-07-04` | Bệnh lạ ở Hội Tù Trưởng Vạn Diệp | bất kỳ | 8–12 | 13 | 3 / 9 | Dịch lạ: thuốc ngoại bất chấp lệnh Đại Vu Sư, vu thuật bản địa (đầm lầy), hay lần ra nguồn: cổ trùng bị thả cố ý |
| `VT-C0-07-05` | Thú Vương nổi giận trong Hội Tù Trưởng Vạn Diệp | thành viên | 13–16 | 13 | 4 / 11 | Thập Vạn Đại Sơn Thú Vương giận vì người ngoài săn vùng thiêng; đuổi người ngoài, thương lượng hay đứng nhìn; có thể giết Thú Vương |
| `VT-C0-07-06` | Người nắm trận chướng khí của Hội Tù Trưởng Vạn Diệp | thành viên (đỉnh cao) | 15–17 | 14 | 4 / 11 | Trận chướng khí đang yếu; nhận giữ trận (30 ngày), từ chối hay phá trận; giọng nói trong chướng khí; kết cục đóng hay mở Vạn Diệp |
Tổng: 76 bước, 23 chỗ lựa chọn, 67 lựa chọn.

## 3. Điểm mới
- **Loại thưởng mới `doi_trang_thai_the_luc`** (chuỗi 02, 06): đổi trạng thái thế lực (ví dụ `mo_chuong_khi` / `cung_co_chuong_khi`). Quyết định này đóng hoặc mở cả một nước với ngoại giao, thương mại và đại kiếp; mô phỏng cần xử lý.
- **Hoà giải bằng lễ** (02, nhánh D): dùng truyền thống cấm đổ máu để mở lối thứ ba, khác chia phe thẳng.
- **Cấp thấp có chuyện:** nấc 4–9 (03), 8–12 (04); không chỉ cao thủ mới thấy Vạn Diệp.
- **Chức vụ mới do chuỗi tạo:** "Người Nắm Trận" (06), qua `de_nghi_chuc_vu`.
- **Quan hệ thật:** Cổ Thần Minh (C1-09), Thập Vạn Đại Sơn Thú Vương Điện (C2-13), Vạn Độc Giáo (C3-34), Hội Đồng Thành Bang Vân Thủy (C0-03), Triều Đình Đại Dực (C0-02).

## 4. Kiểm tra
- Đồ thị nhánh hợp lệ: 0 `tiep` sai, 0 bước không tới được, mọi chuỗi có `END`.
- 168 mã dấu ấn hợp lệ trên toàn bộ 17 chuỗi viết tay; **0 rò tên người**.
- Nối vào tạo ván (`bake_vt`): 17 chuỗi viết tay (Triều Đình 5, Huyền Ảnh Vệ 6, Vạn Diệp 6); độ phủ nấc không đổi.

## 5. Điểm cần bạn xem và câu hỏi
1. **Giọng nói trong chướng khí (06):** tôi cố ý để mơ hồ (có thể là tàn ý của chính trận, hoặc điều liên quan đại kiếp). Giữ mơ hồ hay nối một tuyến?
2. **Đóng / mở chướng khí** là quyết định rất lớn; có muốn nó gắn vào pha đại kiếp (chỉ xuất hiện từ P2 trở đi) hay luôn có?
3. **Giết Thú Vương (05):** thành viên của Hội chết; có nên kế vị ngay (37 §3) hay để chức vụ trống một thời gian?
4. **Thế lực kế tiếp** trong 5 thế lực C0 còn lại: Hội Đồng Thành Bang Vân Thủy (C0-03), Vương Đình Đại Hãn (C0-04), Sa Hoàng Minh Chủ Phủ (C0-05), Viện Tăng Già Tuyết Sơn (C0-06) hoặc Huyền Phủ Võ Sĩ Đoàn (C0-08)?
