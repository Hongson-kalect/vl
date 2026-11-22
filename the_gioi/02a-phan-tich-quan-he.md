# Phân tích quan hệ và cấu trúc thế lực (2026-11-19)

Phương pháp: gom 5 danh sách (TL 12, TCX 12, TGM 25, FAC 20, TLN 25 = 94 mục) vào một sổ (`phan_tich/the_luc_hop_nhat.json`), rút quan hệ từ lời văn bằng cách tìm tên thế lực được nhắc và đoán sắc thái (thù / hợp / khác) theo từ khoá (`phan_tich/quan_he_the_luc.json`, script `tools/anh/t130_world_analyze.py`). **Đây là phép đo thô**: tên viết tắt / sai chính tả sẽ lọt lưới, ma trận 10×10 của nhóm FAC chưa được phân tích.

## 1. Quan hệ rút được
- **119 cạnh có hướng**: 31 hợp tác, 48 thù/cạnh tranh, 40 khác (buôn bán, nể sợ…). Thù nhiều hơn hợp 1,5 lần: thế giới nghiêng về xung đột, hợp với bối cảnh áp lực.
- **Mạng lưới đậm ở tầng trên:** 44/119 cạnh là giữa các tổ chức xuyên quốc với nhau (12×12). Tầng giữa → tầng nhỏ: 16 (thế gia nhắc thế lực nhỏ) + 9 (ngược lại). Thế lực nhỏ nhắc nhau 18 lần, chủ yếu hàng xóm cùng nước.
- **Được nhắc nhiều nhất:** Thiên Ngoại Lâu (8; ai cũng có thể thuê sát thủ), Hà Nam Thẩm Gia Lò Đúc (8), Trấn Hải Tiêu Cục (7), Cửu Châu Thương Minh (6), Càn Khôn Đạo Minh, Vạn Thảo Đan Minh, Hắc Thiên Ma Giáo (5). Những cái tên này là "trục" của thế giới: đụng vào là kéo theo nhiều bên.
- **12 thế lực hệ không gắn được quan hệ nào:** TGM-07, TGM-18, FAC_03/04/05/07/08/09/10/17/19/20. Phần lớn là nhóm FAC (danh môn) — dữ liệu quan hệ của nhóm này mỏng hoặc nằm trong ma trận chưa đọc.
- **~91 đoạn văn không gắn được tên nào**, đa số mô tả cơ chế truy sát (không phải quan hệ). Khoảng 11 nhóm tên được nhắc mà không có mục (xem `du_lieu/tham_chieu_treo.json`): Hỏa Ma Tông, Mã Bang, Cổ Bà Bà, Diệp Lân Trại, Đầm Lầy Bang, Hắc Thủy Đảo Tặc Đoàn, Cướp biển Cửu Long, Man Tộc Sói Băng, các "thương hội" địa phương… Nhiều cái chỉ là tên khác của mục đã có (ví dụ "Chấn Hải" = "Trấn Hải", "Kim Sa Đan Các" ≈ "Kim Sa Dược Vương Các").

## 2. Phân cấp: vấn đề của dữ liệu gốc
1. **Ba lớp "đại thế lực" chồng nhau.** TL (12 đại thế lực), TCX (12 tổ chức xuyên quốc) và các nút "sơn môn" của bản đồ cùng mô tả một nhóm thực thể: thương hội Vân Thủy có **4 tên**, vu cổ Vạn Diệp có **5 mục** (TL-10, TCX-10, TGM-19, FAC_13, nút 32), "Thiên Cơ" có **3 thế lực khác nghề cùng tên** (Thiên Cơ Khôi Lỗi Các / Thiên Cơ Lâu Mật Thám / "Thiên Cơ Lâu" của bảng quốc gia), chính đạo đạo gia có **3 núi** (Tung Sơn / Thái Hòa / Thái Sơn). Đã gộp 11 mục, giữ cha–con cho các trường hợp còn lại.
2. **"Thế lực nhỏ" không nhỏ:** nhóm FAC bị gọi "thế lực nhỏ" nhưng Khất Hành Bang có 10.000 người, các thủ lĩnh FAC đa số nấc 14–15, **cao hơn** thủ lĩnh thế gia trung (TGM) nấc 12–13 dù quân số ngang nhau (100–800). Phân tầng nên dựa vào quy mô (người, tiền, địa bàn) và đặt *trần cảnh giới thủ lĩnh theo tầng*.
3. **Nhãn nấc không nhất quán:** FAC ghi "Hóa Kình – Nấc 15" nhưng nấc 14 mới là Hóa Kình (15 là Tông Sư Viên Mãn).
4. **Khối thế lực không bao phủ:** 4 khối gốc (Triều đình / Chánh phái / Hắc đạo / Bí truyền) không có chỗ cho các tổ chức thương – tiêu cục – đan dược – tình báo – đánh thuê: 5/12 đại tổ chức và 13/39 thế gia trung (theo phân loại tạm). Nên có **khối thứ 5: "Thương – dịch vụ – nghề"**.
5. **Tầng thể chế (C0) mỏng:** chỉ có Cẩm Y Vệ (Đại Dực) và Mạc Phủ (Đông Doanh). Năm nước còn lại chưa có cơ quan thể chế (Vân Thủy: Hội đồng đại thương gia; Thiết Lân: Đại Hãn + Hội đồng tù trưởng; Sa Đà: Sa Hoàng Minh Chủ; Tuyết Sơn: Viện Tăng Già; Vạn Diệp: Hội tù trưởng + Đại Vu Sư).
6. **Tầng C2 vắng mặt** ở Thiết Lân, Vạn Diệp, Đông Doanh (các nước này chỉ có một đại tổ chức C1 + nhiều thế lực nhỏ, thiếu tầng giữa dẫn dắt).
7. **Phân bố địa lý lệch:** Đại Dực 26/88 (trước khi bổ sung C0) thực thể, Vân Thủy 13, Sa Đà và Tuyết Sơn 11, Đông Doanh 10, Vạn Diệp 8, Thiết Lân 7, vùng đệm 2. Phù hợp dân số nhưng cần kiểm khi phân bố bản đồ (Vạn Diệp đang bị cô lập khỏi đồ thị).

## 3. Mô hình quan hệ đề xuất cho engine
- **Hai tầng:** (a) *ma trận thế lực* thưa, chỉ lưu cặp có quan hệ thật (12 đại tổ chức × 12 = 144 cặp là xử lý được hoàn toàn); (b) *quan hệ NPC* giới hạn K/NPC, thế lực chỉ truyền xuống NPC theo thân phận (như đã bàn: xoá theo điểm, tính khi đọc, tạo quan hệ khi gặp nhau hoặc qua sự kiện).
- **Luật mặc định thay cho tự khai báo:** quan hệ mặc định giữa hai thế lực = f(cùng quốc gia, cùng khối, cùng lĩnh vực cạnh tranh, bảng 7×7 quốc gia). Chỉ khai báo tay những cặp *ngoại lệ* (liên minh / tử thù). Giảm hàng trăm dòng văn bản thành vài chục ngoại lệ.
- **Thù hận 6 cấp** lấy thế lực làm chủ thể: đội truy sát lấy từ *tầng* và *quy mô* của thế lực (bảng "ma trận lực lượng truy sát" trong dữ liệu gốc đã đúng khung này).

## 4. Việc cần quyết (tầng thế lực)
- Duyệt 11 quyết định hợp nhất (`02-the-luc-phan-cap.md`, mục "Quyết định hợp nhất").
- Duyệt các cha–con đang đánh dấu "?" (đề xuất theo lĩnh vực).
- Bổ sung C0 cho 5 nước còn lại, hoặc coi quốc gia là thực thể riêng không thuộc danh sách thế lực.
- Chốt khối thứ 5 (thương – dịch vụ).
- Chọn xử lý cho từng tham chiếu treo: tạo mới, coi là tên khác, hoặc bỏ.
