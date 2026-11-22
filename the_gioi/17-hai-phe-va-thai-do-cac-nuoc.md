# Hai phe của đại kiếp và thái độ các nước (đề xuất)

> Sinh bởi `tools/anh/t147_dai_cuc_phe.py`; dữ liệu `du_lieu/dai_cuc_phe.json`. **Bảng thái độ 7 nước ĐÃ DUYỆT (2026-11-19). Phân phe thế lực ở Đại Dực vẫn là thử nghiệm.**

## 1. Hai phe và "hai chiều combat"

Trước đại kiếp, các nước cân bằng nhau nên mọi chuyện bình ổn. Khi tin lan ra, **cao tầng tách thành hai phe**; người chơi chiến đấu trên **hai chiều**: chống/tìm bằng chứng chống Phản Thiên hay tay sai (tuỳ phe người chơi), và chống áp lực huyết tẩy/thôn tính từ cả hai bên. Có thêm thế lực **trung lập** (buôn bán, lợi dụng) và **chia rẽ nội bộ**.

| Phe | Mục tiêu | Hành vi |
|---|---|---|
| Phản Thiên | chống lại Tu Chân giới và huyết tẩy; bảo vệ phàm giới | tập hợp phòng thủ, bảo vệ khu, tìm bằng chứng, săn tay sai; thù tay sai và huyết tẩy |
| Theo chỉ thị Tu Chân giới | giữ chỗ sống trong đại kiếp: làm tay sai thu hoạch hoặc huyết tẩy để tự cường | huyết tẩy (hắc đạo), thu hoạch/giao nộp dân (tay sai), thôn tính vùng yếu |
| Trung lập / lợi dụng | giữ mình, buôn bán với cả hai bên, chờ thế | bán tin, bán thuốc, bán đường; có thể đổi phe theo thế cục |
| Nội bộ chia rẽ | thế lực tách thành hai phe theo cấp bậc hoặc nhóm | nội chiến trong thế lực; các cấp chọn phe khác nhau |

**Quan hệ theo phe:** +1.5 cho cùng phe, -1.5 cho đối nghịch, cộng vào luật mặc định khi cả hai đã lộ phe. cộng vào luật quan hệ mặc định (quan_he.json) khi cả hai đã lộ phe; thù hận lan truyền lấy phe làm hệ số: tay sai bị Phản Thiên thù nặng hơn.

## 2. Thái độ 7 nước (**đã duyệt 2026-11-19**)

Trước đại kiếp: **mọi nước cân bằng** (đã chỉnh ở bước cân bằng cao tầng). Sau tin: mỗi nước phản ứng khác nhau, giải thích sự khắc nghiệt và tạo đồng minh/kẻ địch hợp lý. Có đủ 4 kiểu bạn nêu:

| Nước | Thái độ | Lý do | Đổi thế |
|---|---|---|---|
| Đại Dực | Nội chiến | Triều đình chia rẽ (Thái tử – Vương gia – hoạn quan; Huyền Ảnh Vệ thanh lọc); chính đạo phản thiên, hắc đạo theo chỉ thị: giang hồ chống triều đình | — |
| Vân Thủy | Không quan tâm (thuần ngoài cuộc) | cộng hoà thương hội: buôn bán với cả hai bên, giữ hoà khí để kiếm lời; quân lực phân tán | đổi phe nếu thương lộ bị cắt hoặc có đại lợi nhuận |
| Thiết Lân | Thuần phản Tu Chân | toàn dân là chiến binh, bộ lạc thờ Lang Thần; Khả Hãn quyết chống đến cùng | có thể thiếu lương thảo, dễ bị mua chuộc từng bộ lạc |
| Sa Đà | Quy thuận Tu Chân | ốc đảo thiếu nước và quân phân tán: đổi dân/khoáng lấy nước và bảo hộ; Hắc Thiên Ma Giáo, Hỏa Ma Tông làm tay sai | Kim Luân Đại Thừa Tự và Thánh Nữ có thể phản |
| Tuyết Sơn | Không quan tâm (thuần ngoài cuộc) | thần quyền cô lập, không tham vọng; Viện Tăng Già chờ "đại kiếp" mới xuất thế | đổi thế ở pha P3: Băng Phách Cung và Vạn Phật Tự xuất thế và theo Phản Thiên |
| Vạn Diệp | Nội chiến | bản tộc thân ngoại vs giáo phái bài ngoại (nội cục có sẵn); Cổ Thần Minh giữ độc đạo; khác Đại Dực: bản tộc chống giáo phái, không phải triều đình chống giang hồ | — |
| Phù Hải | Quy thuận Tu Chân | chư hầu võ sĩ đạo theo kẻ mạnh; Huyền Phủ nhận chỉ thị; hải tặc (Thất Tinh Hải Minh, Cửu Long) tách ra phản hoặc tự lập | một phần hải tặc phản (nước quy thuận có ngoại lệ) |

Hai nước nội chiến có hai kiểu khác nhau (Đại Dực: giang hồ chống triều đình; Vạn Diệp: bản tộc chống giáo phái). Hai nước quy thuận (Sa Đà, Phù Hải) có ngoại lệ phản. Tuyết Sơn **đổi thế** ở pha P3.

## 3. Phân phe ở Đại Dực (thử nghiệm: 35 thế lực: Đại Dực cộng 12 C1)

Phản Thiên 10, Theo chỉ thị 13, Trung lập 9, Chia rẽ 3. Các thế lực chủ chốt do mình chỉ định để khớp chuỗi sự kiện `16`; phần còn lại sinh theo luật khối (xác suất: chính phái 55% phản / 15% thuận; hắc đạo 25% / 55%; bí truyền 30% / 40%; thương 20% / 30% còn lại trung lập; triều đình 30% / 50%).

| Thế lực | Tầng | Phe | Động cơ | Lý do | Nguồn |
|---|---|---|---|---|---|
| Huyền Ảnh Vệ & Ngân Hình Môn | C0 | Theo chỉ thị Tu Chân giới | tay_sai | Huyền Ảnh Vệ thanh lọc người nghe "mệnh lệnh" (DK-10); nghe theo lệnh trên | chi_dinh |
| Triều Đình Đại Dực (Lục Bộ & Cấm Quân) | C0 | Nội bộ chia rẽ | — | Thái tử thân phản thiên; Vương gia và hoạn quan thân tay sai: nội chiến triều đình | chi_dinh |
| Càn Khôn Đạo Minh | C1 | Phản Thiên | — | Càn Khôn Đạo Minh dẫn đầu phòng thủ chính đạo | chi_dinh |
| Thiên Cơ Khôi Lỗi Các | C1 | Theo chỉ thị Tu Chân giới | tay_sai | theo luật khối (sinh tự động) | sinh_tu_dong |
| Thiên Ngoại Lâu | C1 | Theo chỉ thị Tu Chân giới | huyet_te_tu_cuong | Thiên Ngoại Lâu huyết tẩy để tự cường (DK-06) | chi_dinh |
| Thiên Nhĩ Các | C1 | Trung lập / lợi dụng | — | Thiên Nhĩ Các bán tin cho cả hai bên (DK-04) | chi_dinh |
| Cửu Châu Thương Minh | C1 | Trung lập / lợi dụng | — | Cửu Châu Thương Minh buôn bán với cả hai bên | chi_dinh |
| Thiên Lang Minh | C1 | Phản Thiên | — | theo luật khối (sinh tự động) | sinh_tu_dong |
| Hắc Thiên Ma Giáo | C1 | Theo chỉ thị Tu Chân giới | huyet_te_tu_cuong | Hắc Thiên Ma Giáo huyết tẩy (DK-06) | chi_dinh |
| Vạn Thảo Đan Minh | C1 | Nội bộ chia rẽ | — | Vạn Thảo Đan Minh: một nhánh thí nghiệm sống, nhánh khác chống (Bạch Y Bà Bà đã rời) | chi_dinh |
| Cổ Thần Minh | C1 | Trung lập / lợi dụng | — | theo luật khối (sinh tự động) | sinh_tu_dong |
| Thất Tinh Hải Minh | C1 | Theo chỉ thị Tu Chân giới | huyet_te_tu_cuong | theo luật khối (sinh tự động) | sinh_tu_dong |
| Trấn Hải Bát Phương Tiêu Cục | C1 | Theo chỉ thị Tu Chân giới | tay_sai | theo luật khối (sinh tự động) | sinh_tu_dong |
| Vạn Lực Dung Binh Binh Đoàn | C1 | Trung lập / lợi dụng | — | theo luật khối (sinh tự động) | sinh_tu_dong |
| Huyền Cực Tông | C2 | Phản Thiên | — | Huyền Cực Tông cùng Càn Khôn tổ chức đại hội phòng thủ | chi_dinh |
| Hạo Nhạc Kiếm Phái | C2 | Phản Thiên | tay_sai | Hạo Nhạc Kiếm Phái ban đầu cùng chính đạo; **lật sang theo chỉ thị ở ngày 0,72n** (DK-11) | chi_dinh |
| Khất Hành Bang | C2 | Phản Thiên | — | Khất Hành Bang: mạng tin ăn mày ở thôn là nơi thấy sớm nhất người mất tích | chi_dinh |
| Thiền Sơn Tự | C2 | Nội bộ chia rẽ | — | Thiền Sơn Tự: thủ phái giấu kinh cổ, Tịnh Không muốn công khai | chi_dinh |
| Dực Kinh Thôi Thị | C3 | Trung lập / lợi dụng | — | theo luật khối (sinh tự động) | sinh_tu_dong |
| Huyết Đao Môn | C3 | Trung lập / lợi dụng | — | theo luật khối (sinh tự động) | sinh_tu_dong |
| Hà Bình Thẩm Gia Lò Đúc | C3 | Trung lập / lợi dụng | — | theo luật khối (sinh tự động) | sinh_tu_dong |
| Khang Lạc Tiền Trang | C3 | Theo chỉ thị Tu Chân giới | tay_sai | theo luật khối (sinh tự động) | sinh_tu_dong |
| Long Môn Tiêu Cục | C3 | Trung lập / lợi dụng | — | theo luật khối (sinh tự động) | sinh_tu_dong |
| Hạc Dương Hắc Hổ Phái | C3 | Trung lập / lợi dụng | — | theo luật khối (sinh tự động) | sinh_tu_dong |
| Hạc Dương Kim Đao Môn | C3 | Phản Thiên | — | theo luật khối (sinh tự động) | sinh_tu_dong |
| Nam Viên Thiền Tự | C3 | Phản Thiên | — | theo luật khối (sinh tự động) | sinh_tu_dong |
| Thanh Loan Phái | C3 | Phản Thiên | — | theo luật khối (sinh tự động) | sinh_tu_dong |
| Thanh Long Trại Thổ Phỉ | C3 | Theo chỉ thị Tu Chân giới | huyet_te_tu_cuong | theo luật khối (sinh tự động) | sinh_tu_dong |
| Thạch Hành Mặc Môn Lũy | C3 | Theo chỉ thị Tu Chân giới | tay_sai | theo luật khối (sinh tự động) | sinh_tu_dong |
| Tùng Trung Ám Vũ Môn | C3 | Theo chỉ thị Tu Chân giới | tay_sai | theo luật khối (sinh tự động) | sinh_tu_dong |
| Bách Thảo Dược Hiệu | C4 | Theo chỉ thị Tu Chân giới | tay_sai | theo luật khối (sinh tự động) | sinh_tu_dong |
| Lạc Nhạn Võ Quán | C4 | Phản Thiên | — | theo luật khối (sinh tự động) | sinh_tu_dong |
| Trường Hà Thủy Hầu Bang | C4 | Phản Thiên | — | theo luật khối (sinh tự động) | sinh_tu_dong |
| Tử Vong Hác Tiêu Tặc Trại | C4 | Theo chỉ thị Tu Chân giới | huyet_te_tu_cuong | theo luật khối (sinh tự động) | sinh_tu_dong |
| Xích Phong Thảo Khấu | C4 | Theo chỉ thị Tu Chân giới | huyet_te_tu_cuong | theo luật khối (sinh tự động) | sinh_tu_dong |

## 4. Đánh giá ý tưởng của bạn

**Ổn, và giải được nhiều chuyện cùng lúc:** giải thích vì sao thế giới bỗng khắc nghiệt và vì sao trước đó ít xảy ra (cân bằng bị phá bởi tin); hệ thống có lý do tồn tại; tạo đồng minh và kẻ địch có logic; nhịp 1 hé lộ một phần nên nhịp 2 kịch tính hơn khi thấy sự tàn khốc; mỗi nước một kiểu phản ứng nên hợp với đặc tính đã tạo.

**Chỗ cần cẩn thận:**

1. **Đừng chỉ hai phe.** Phải có trung lập, chia rẽ nội bộ và người đổi phe (đã thêm); nếu không thế giới thành hai khối nhàm.
2. **Phe phải gắn với quan hệ cũ,** không làm thế giới thù khắp nơi: chỉ cộng/trừ thêm cho quan hệ mặc định, và chỉ khi đã lộ phe.
3. **Chi phí nội dung nhân theo nước:** 4 kiểu thái độ nghĩa là 4 mạch sự kiện khác nhau; nên làm khung dùng chung rồi tinh chỉnh từng nước.
4. **Lộ thông tin theo nhịp:** nhịp 1 chỉ lộ một phần (phe của vài thế lực chính); người chơi phải đoán qua người bán tin; sai lầm phải có hậu quả đọc được.
5. **Chiều thứ hai** (huyết tẩy tự cường, không do Tu Chân giới) cho cảm giác "ngay cả khi không có Tu Chân giới, cao tầng vẫn ăn thịt người thấp": nên giữ vì làm thế giới đáng sợ và có sắc thái.
6. **Kết cục địa phương** đã thêm (bị diệt / đổi chủ / thành ổ lớn), cơ duyên khu mất, ẩn thế rời đi hoặc về chính vị: xem `16`.

## 4b. Hung thú (đã chốt 2026-11-19)

Hung thú **thuần là kẻ địch của nhân giới**, **không tham gia đại cục**: không thuộc phe nào, không do Tu Chân giới điều khiển, không thôn tính khu, không dính quan hệ theo phe. Vùng yêu thú (`07`) vẫn là nguy hiểm môi trường như cũ trong suốt đại kiếp và không nằm trong lịch thôn tính. Người chơi và cả hai phe đều có thể săn thú hoặc bị thú tấn công.

## 5. Việc cần quyết

1. ~~Duyệt bảng thái độ 7 nước~~ → đã duyệt.
2. Mức "lộ phe" ở nhịp 1 (ví dụ chỉ 3–5 thế lực).
3. Phe của các thế lực không chỉ định (sinh theo luật khối) có chấp nhận không.
4. Có cho người chơi đứng phe "theo chỉ thị" không (kết cục khác).
