# Chuỗi viết tay đầu tiên: Triều Đình Đại Dực (C0-02) — 2026-11-20

> Chuỗi **viết tay** (khác mẫu tham số): truyện riêng cho một thế lực, có nhánh rẽ thật, địa điểm riêng trong Dực Kinh, quan hệ thật với thế lực khác. Dữ liệu: `du_lieu/co_duyen_viet_tay_the_luc.json` (sinh bởi `tools/anh/t172_viet_tay_trieu_dinh.py`, chạy lại được, thêm thế lực khác vào cùng file). **[ĐỀ XUẤT]** toàn bộ, chưa duyệt.

## 1. Khác mẫu tham số ở điểm nào
| | Mẫu tham số (t168, t171) | Viết tay (t172) |
|---|---|---|
| Truyện | khung dùng chung, điền chỗ trống | riêng một thế lực, dùng chuyện có thật trong tài liệu |
| Địa điểm | vị trí ngẫu nhiên quanh nút | **khu con** trong Dực Kinh (Ngự Thư Phòng, Dưỡng Tâm Điện, Đông Cung, Phủ Vương Gia, Thiên Lao, Ngự Sử Đài, Cổng Ngọ Môn, Điện Thái Hòa…) kèm vị trí ngẫu nhiên ngoài thành |
| Cấu trúc | tuyến thẳng, 4–5 bước | **đồ thị có nhánh**: mỗi lựa chọn có `tiep` dẫn tới nhánh khác, rồi hội tụ ở hồi cuối |
| Gán | theo seed, nhiều thế lực | **`co_dinh`**: luôn có mặt nếu thế lực còn tồn tại |
| Nhân vật | chức vụ chung | **chức vụ thật** của thế lực (Hoàng Đế, Thái Tử, Vương Gia, Thủ Phụ Nội Các, Đại Nội Tổng Quản, Thần Kiếm Quốc Sư, Trấn Bắc Đại Tướng Quân, Ngự Sử Đại Phu, Cấm Quân Thống Lĩnh, Tri Phủ…) |
| Tên | theo thế lực | theo thế lực (không tên người, vì người giữ chức vụ có thể chết hoặc đổi) |

## 2. Năm chuỗi
| Mã | Tên | Loại thành viên | Nấc | Bước | Lựa chọn | Nội dung |
|---|---|---|---|---|---|---|
| `VT-C0-02-01` | Cung biến của Triều Đình Đại Dực | thành viên | 10–16 | 25 | 7 chỗ / 23 lựa chọn | Hoàng Đế không thiết triều; vào cung xem; nhận mật chiếu; chọn trao cho Thái Tử, Vương Gia, Thủ Phụ Nội Các hoặc đốt; bốn nhánh; đêm cung biến; kết cục kế vị. Chia phe (Phản Thiên, theo chỉ thị, trung lập) |
| `VT-C0-02-02` | Thư tay vượt khỏi Triều Đình Đại Dực | người ngoài | 10–16 | 7 | 2 / 6 | Thái Tử nhờ người ngoài chuyển thư tới Càn Khôn Đạo Minh; Huyền Ảnh Vệ chặn; giữ lời hay phản; mang lời đáp về |
| `VT-C0-02-03` | Người trong Thiên Lao của Triều Đình Đại Dực | bất kỳ | 12–17 | 7 | 2 / 5 | Nhân chứng không tên (nối DK-10); cứu, giao pháp luật, hoặc nhớ lời; tới Càn Khôn Đạo Minh nhờ che chở |
| `VT-C0-02-04` | Ấn tín của Triều Đình Đại Dực | thành viên (đỉnh cao) | 14–16 | 9 | 3 / 9 | Giữ ấn tín ba ngày, Thần Kiếm Quốc Sư và Đại Nội Tổng Quản nhắm; Trấn Bắc Đại Tướng Quân đòi ấn; xin Hoàng Đế điều gì lúc cuối |
| `VT-C0-02-05` | Thuế lương nặng của Triều Đình Đại Dực | bất kỳ | 8–12 | 9 | 3 / 7 | Cấp thấp: nộp thuế oan, cướp kho lậu chia dân, trình Ngự Sử Đại Phu, bảo vệ nhân chứng |
Tổng: 57 bước, 21 chỗ lựa chọn, hơn 50 dấu ấn riêng.

## 3. Sơ đồ chuỗi 01 (rút gọn)
```
Hồi I  A1 Thủ Phụ nhờ  ->  A2 Tổng Quản chặn  ->  A3 chọn cách vào
         |                                            |-- Thái Dịch Trì (đánh khôi lỗi) -> A4
         |                                            |-- Cấm Quân Thống Lĩnh mở lối    -> A4
         |                                            '-- rút lui -------------------------------+
         A4 Hoàng Đế trao mật chiếu -> A5 CHỌN NGƯỜI NHẬN                                          |
Hồi II    |- Thái Tử   -> T1..T4 (thư tới Càn Khôn Đạo Minh, đánh Huyền Ảnh Vệ, bảo đảm giang hồ?)    |
          |- Vương Gia -> V1..V4 (danh sách quan lại; xử Ngự Sử Đại Phu: ép / báo / giết)          |
          |- Thủ Phụ  -> P1..P3 (làm chứng trước triều hội, giấu chi tiết có lợi ai?)               |
          '- Đốt      -> N1..N3 (Thần Kiếm Quốc Sư + Huyền Ảnh Vệ truy hỏi; khai thật / dối / im)  <----+
Hồi III   tất cả hội tụ: Z đêm cung biến -> Z1 đánh -> Z2 CHỐT: giữ Hoàng Đế / Thái Tử nhiếp chính / Vương Gia nhiếp chính / rút
```

## 4. Quan hệ và hậu quả thật
- **Thế lực liên quan** (trường `the_luc_lien_quan`): Huyền Ảnh Vệ & Ngân Hình Môn (C0-01), Càn Khôn Đạo Minh (C1-01), Thiên Ngoại Lâu (C1-03); nếu một thế lực này đã mất thì lựa chọn đụng tới nó bị ẩn.
- **Hậu quả:** `doi_quan_he` thật (hảo cảm, thù hận), `chon_phe` (Phản Thiên, theo chỉ thị, trung lập, doc 17), `ke_vi` (Thái Tử hoặc Vương Gia nhiếp chính; Trấn Bắc Đại Tướng Quân nắm quân), `quyen_sinh_sat` (giết Ngự Sử Đại Phu), dấu ấn.
- **Giá trị quan:** ép một quan thanh liêm rời kinh, giết ông theo lệnh, giấu chi tiết trước triều hội, hùa thu thuế oan đều ghi dấu ấn và có hệ quả muộn (41 §12).
- **Có hại thật:** `canh_bao`; thương tích, phục kích; chuỗi 01 có thể để lại thù hận rất nặng.
- **Điều kiện trạng thái:** thế lực còn tồn tại và các chức vụ chính còn có người (người đổi thì chức vụ vẫn còn). Chuỗi 01 và 05 nối DK-02 (triều đình tăng binh); 03 nối DK-10 (Huyền Ảnh Vệ thanh lọc).

## 5. Kết quả kiểm tra
- Đồ thị nhánh hợp lệ: 0 `tiep` trỏ sai, 0 bước không tới được, mọi chuỗi có kết thúc `END`.
- Tên chỉ có chức vụ, không tên người (0 rò trong kiểm tra t170).
- Nối vào tạo ván: `t169` `bake_vt` thêm 5 chuỗi này vào mọi ván khi Triều Đình Đại Dực còn tồn tại; mỗi ván nay 505–530 sự kiện. Độ phủ nấc không đổi (nấc nhỏ nhất vẫn ≥ 5).

## 6. Điểm cần bạn xem và câu hỏi
1. **Mật chiếu và Hoàng Đế:** tôi để Hoàng Đế còn sống ở mọi kết cục (chỉ đổi người nhiếp chính) để không phụ thuộc kết cục đại kiếp. Có muốn kết cục Hoàng Đế chết trong một nhánh không?
2. **Phe:** `chon_phe` đang chỉ ghi nhận, chưa kéo theo cơ chế đại kiếp thật.
3. **Cô Nguyệt (kiếm khách mù ẩn thế):** chuỗi 03 không nhắc tên; nếu AT-DC-05 đã chết hoặc DK-10 đã qua thì sao? Đề xuất: chuỗi mất.
4. **Mức độ viết:** văn bản mô tả vẫn ngắn; muốn viết dài và giàu đối thoại hơn thì cần duyệt giọng văn trước.
5. **Thế lực kế tiếp:** Huyền Ảnh Vệ & Ngân Hình Môn (C0-01), Hội Tù Trưởng Vạn Diệp (C0-07, nội chiến bản tộc) hay Huyền Phủ Võ Sĩ Đoàn (C0-08)?
