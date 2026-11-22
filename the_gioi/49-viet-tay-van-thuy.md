# Chuỗi viết tay thứ tư: Hội Đồng Thành Bang Vân Thủy (C0-03) — 2026-11-20

> Cùng cách làm với 46–48. Dữ liệu: `du_lieu/co_duyen_viet_tay_the_luc.json` (chung; sinh bởi `tools/anh/t175_viet_tay_van_thuy.py`, thư viện `t172lib_viet_tay.py`). **[ĐỀ XUẤT]** toàn bộ, chưa duyệt.

## 0. C0 là gì (trả lời câu hỏi "C0 của Đại Dực hay toàn thế giới")
**C0 là tầng thế lực cao nhất của cả thế giới, không riêng Đại Dực.** Có 8 thế lực C0, mỗi nước một hoặc hai:
| Mã | Thế lực | Nước | Đã viết tay |
|---|---|---|---|
| C0-01 | Huyền Ảnh Vệ & Ngân Hình Môn | Đại Dực | có (47) |
| C0-02 | Triều Đình Đại Dực (Lục Bộ & Cấm Quân) | Đại Dực | có (46) |
| C0-03 | **Hội Đồng Thành Bang Vân Thủy** | Vân Thủy | **có (49, tài liệu này)** |
| C0-04 | Vương Đình Đại Hãn | Thiết Lân | có (50) |
| C0-05 | Sa Hoàng Minh Chủ Phủ | Sa Đà | có (51) |
| C0-06 | Viện Tăng Già Tuyết Sơn | Tuyết Sơn | có (52) |
| C0-07 | Hội Tù Trưởng Vạn Diệp | Vạn Diệp | có (48) |
| C0-08 | Huyền Phủ Võ Sĩ Đoàn | Phù Hải | có (53) |
Hai thế lực viết tay đầu tiên (46, 47) đều ở Đại Dực vì Đại Dực có hai C0. Từ 48 trở đi là thế lực của các nước khác.

## 1. Chất riêng của Vân Thủy
Cộng hoà thương hội, liên minh 12 thành bang (doc 01). Đại kiếp: **không quan tâm, buôn bán với cả hai bên, giữ hoà khí để kiếm lời; đổi phe nếu thương lộ bị cắt hoặc có đại lợi nhuận** (doc 17). Giọng văn thiên về **hợp đồng, kho bạc, thương pháp, hải lộ, giàu nghèo, tham ô**. Chức vụ: Hội Trưởng Hội Đồng Thành Bang, Đại Thương Gia Ủy Viên, Thành Chủ, Tổng Đốc Thủy Quân Thiết Hạm, Tổng Quản Kho Bạc, Pháp Quan Thương Pháp, Chưởng Hải Quan, Thủy Binh Đô Úy. Địa điểm: Vân Cảng Đô Thành, Vạn Bảo Thương Hội Tổng Đàn, Cảng Phù Dung, Thủy Quân Thiết Hạm, Tòa Thương Pháp.

## 2. Sáu chuỗi
| Mã | Tên | Loại | Nấc | Bước | Lựa chọn | Nội dung |
|---|---|---|---|---|---|---|
| `VT-C0-03-01` | Hợp đồng hai phe | thành viên | 8–14 | 15 | 4 / 14 | Hội Đồng bán vũ khí và lương thực cho cả hai phe đại kiếp; giao đúng, tố cáo, phá hàng hoặc điều tra mục đích; chốt: trung lập kiếm lời, chọn Phản Thiên, chọn phe theo chỉ thị, hoặc rút |
| `VT-C0-03-02` | Phiên tòa Thương Pháp | bất kỳ | 5–10 | 6 | 2 / 5 | Cấp thấp: làm chứng cho thương nhân nhỏ kiện đại thương gia; nói thật, nói giảm hoặc nói thêm |
| `VT-C0-03-03` | Hải lộ Đông | người ngoài | 10–15 | 12 | 3 / 9 | Thuê người ngoài hộ tống đoàn thuyền; hộ tống thật, chở lén, bán lộ trình cho hải tặc; Huyền Phủ đòi tên người thuê |
| `VT-C0-03-04` | Kho bạc thiếu một ngăn | thành viên | 8–12 | 11 | 4 / 10 | Quỹ dự trữ đại kiếp hụt; dấu vết dẫn tới một Đại Thương Gia Ủy Viên; báo, đối chất, tống tiền |
| `VT-C0-03-05` | Mười hai thành bang | thành viên (đỉnh cao) | 14–16 | 12 | 4 / 10 | Liên minh 12 thành bang sắp vỡ; bảo vệ Hội Trưởng, ủng hộ tách hoặc ủng hộ Thủy Quân; kết cục giữ liên minh, tách thành bang tự trị hoặc Thủy Quân đứng đầu |
| `VT-C0-03-06` | Bữa tiệc của Đại Thương Gia | bất kỳ | 4–8 | 6 | 2 / 6 | Nhân văn cấp thấp: một bồi bàn bị đổ oan vì chiếc vòng ngọc; giúp, làm ngơ hay xin việc cho ông |
Tổng: 62 bước, 19 chỗ lựa chọn, 54 lựa chọn.

## 3. Điểm mới
- **Đại kiếp từ góc nhìn thương nhân:** chuỗi 01 tận dụng đúng thái độ "trung lập kiếm lời" của doc 17 và cho người chơi quyết định Vân Thủy đổi phe hay không (`doi_trang_thai_the_luc`, `chon_phe`).
- **Tiền và pháp luật làm trục truyện:** tòa thương pháp, kho bạc, hợp đồng; hậu quả bằng bạc, quan hệ với thương hội và hải tặc.
- **Hải lộ nối ba thế lực khác nước:** Huyền Phủ Võ Sĩ Đoàn (C0-08), Thất Tinh Hải Minh (C1-10), Thiên Nhĩ Các (C1-04).
- **`tach_the_luc` lần hai** (chuỗi 05): chia Vân Thủy thành các thành bang tự trị.

## 4. Kiểm tra
- Đồ thị nhánh hợp lệ: 0 `tiep` sai, 0 bước không tới được, mọi chuỗi có `END`.
- 222 mã dấu ấn hợp lệ trên toàn bộ 23 chuỗi viết tay; **0 rò tên người**.
- Nối vào tạo ván (`bake_vt`): 23 chuỗi viết tay (Triều Đình 5, Huyền Ảnh Vệ 6, Vạn Diệp 6, Vân Thủy 6); độ phủ nấc không đổi.

## 5. Câu hỏi
1. **Hợp đồng hai phe (01):** có muốn người chơi bị truy cứu nếu cả hai phe biết (hiện chỉ đổi quan hệ)?
2. **Đảo chính quân sự (05):** Thủy Quân nắm quyền là kết cục có thật; có muốn nối vào đại kiếp P3 không?
3. **Thế lực C0 kế tiếp:** Vương Đình Đại Hãn (C0-04), Sa Hoàng Minh Chủ Phủ (C0-05), Viện Tăng Già Tuyết Sơn (C0-06) hay Huyền Phủ (C0-08)?
