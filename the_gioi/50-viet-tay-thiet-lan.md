# Chuỗi viết tay thứ năm: Vương Đình Đại Hãn, Thiết Lân (C0-04) — 2026-11-20

> Cùng cách làm với 46–49. Dữ liệu: `du_lieu/co_duyen_viet_tay_the_luc.json` (chung; sinh bởi `tools/anh/t176_viet_tay_thiet_lan.py`, thư viện `t172lib_viet_tay.py`). **[ĐỀ XUẤT]** toàn bộ, chưa duyệt.

## 1. Chất riêng của Thiết Lân
Liên minh bộ lạc **bầu Đại Hãn**; **Hội Đồng Tù Trưởng** và **Lang Đồ Đằng Tế Ty** cùng định đoạt (doc 01). **Toàn dân là chiến binh, thuần phản Tu Chân**; điểm yếu: **thiếu lương thảo, dễ bị mua chuộc từng bộ lạc** (doc 17). **Khuyết Môn**: chiến sự mùa đông với Đại Dực; **Thiên Lang Minh nam hạ khi thảo nguyên cạn lương** (doc 01). Giọng văn thiên về **thảo nguyên, kỵ binh, danh dự chiến binh, mùa đông, Lang Thần**.
Chức vụ: Đại Hãn, Tả Hiền Vương, Hữu Hiền Vương, Đại Tế Ty Lang Đồ Đằng, Chủ Tịch Hội Đồng Tù Trưởng, Tù Trưởng Thị Tộc, Đại Tướng Kỵ Binh, Hãn Vệ Thống Lĩnh, Thiên Phu Trưởng, Dũng Sĩ Cự Cốt, Kỵ Binh Thiết Lân. Địa điểm: Long Thành Thảo Nguyên, Hắc Nham Trấn, Lang Đồ Đằng Thần Điện, Huyết Lang Ám Đao Doanh, Thiết Mộc Gia Bảo.

## 2. Sáu chuỗi
| Mã | Tên | Loại | Nấc | Bước | Lựa chọn | Nội dung |
|---|---|---|---|---|---|---|
| `VT-C0-04-01` | Đại Hội bầu Đại Hãn | thành viên | 10–16 | 20 | 7 / 22 | Đại Hãn già yếu; ba ứng viên (Tả Hiền Vương chủ chiến, Hữu Hiền Vương chủ hòa, Đại Tế Ty thần quyền); đi cùng từng người hoặc nghe từng bộ lạc; kết cục chọn Đại Hãn mới hoặc để Hội Đồng Tù Trưởng nhiếp |
| `VT-C0-04-02` | Lương thảo mùa đông | bất kỳ | 6–11 | 12 | 4 / 11 | Bộ lạc đói; mua lương Vân Thủy, cướp kho Khuyết Môn hay chia dự trữ; mỗi đường có giá |
| `VT-C0-04-03` | Tro cốt chiến hữu | bất kỳ | 3–8 | 7 | 1 / 3 | Nhân văn cấp thấp: kỵ binh già nhờ rải tro đồng đội trên đồi thảo nguyên |
| `VT-C0-04-04` | Vàng của kẻ lạ | người ngoài | 10–15 | 11 | 3 / 8 | Lần ra mạng lưới mua chuộc các Tù Trưởng; nhận vàng, bắt hoặc giả nhận để theo; sổ ghi người nhận vàng |
| `VT-C0-04-05` | Kỵ binh xuống Khuyết Môn | thành viên | 13–16 | 10 | 3 / 8 | Dẫn cánh quân xuống phía nam; cướp quân nhu hay cướp cả làng; kẻ lạ dẫn vào bẫy; kết cục chính sách Khuyết Môn |
| `VT-C0-04-06` | Lang Thần lên tiếng | thành viên (đỉnh cao) | 16–18 | 13 | 5 / 14 | Lang Thần cất lời giống "mệnh lệnh" đòi quy thuận; tin, nghi hay hỏi thẳng; vật lạ trong thần điện; kết cục không quy thuận / có điều kiện / giữ bí mật |
Tổng: 73 bước, 23 chỗ lựa chọn, 66 lựa chọn.

## 3. Điểm mới
- **Chuỗi mở rộng nhất cho bầu Đại Hãn (20 bước, 7 lựa chọn):** tiếng nói của người mạnh nhất trong một cuộc bầu bộ lạc; không có kết cục "đúng".
- **Chiến tranh có hệ quả đạo đức:** chuỗi 05 cho cướp quân nhu hay cướp cả làng; dấu ấn riêng cho từng cách.
- **"Mệnh lệnh" thấy từ phía Thiết Lân:** chuỗi 06 nối cùng hiện tượng với Đại Dực (Huyền Ảnh Vệ, Hoàng Đế nghe giọng nói), Vạn Diệp (giọng nói trong chướng khí); đại kiếp như một nỗi sợ chung, chưa lộ nguồn.
- **Hắc đạo cụ thể:** Ma Thần Trảo Điện (C2-12) là tay sai mua chuộc (chuỗi 04).

## 4. Kiểm tra
- Đồ thị nhánh hợp lệ: 0 `tiep` sai, 0 bước không tới được, mọi chuỗi có `END`.
- 287 mã dấu ấn hợp lệ trên toàn bộ 29 chuỗi viết tay; **0 rò tên người**.
- Nối vào tạo ván (`bake_vt`): 29 chuỗi viết tay (Triều Đình 5, Huyền Ảnh Vệ 6, Vạn Diệp 6, Vân Thủy 6, Thiết Lân 6); độ phủ nấc không đổi.

## 5. Câu hỏi
1. **Nguồn gốc "mệnh lệnh":** ba nước (Đại Dực, Vạn Diệp, Thiết Lân) đã có hiện tượng giống nhau nhưng chưa lộ nguồn. Có muốn gom thành một tuyến chung xuyên nước (chuỗi "Mệnh lệnh") ở bước sau không?
2. **Bầu Đại Hãn (01):** `ke_vi(Đại Hãn)` ba kết cục thật; có muốn một người nữa (ví dụ Chủ Tịch Hội Đồng Tù Trưởng) thành ứng viên không?
3. **Thế lực C0 kế tiếp:** Sa Hoàng Minh Chủ Phủ (C0-05), Viện Tăng Già Tuyết Sơn (C0-06) hay Huyền Phủ Võ Sĩ Đoàn (C0-08)?
