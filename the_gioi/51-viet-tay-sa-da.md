# Chuỗi viết tay thứ sáu: Sa Hoàng Minh Chủ Phủ, Sa Đà (C0-05) — 2026-11-20

> Cùng cách làm với 46–50. Dữ liệu: `du_lieu/co_duyen_viet_tay_the_luc.json` (chung; sinh bởi `tools/anh/t177_viet_tay_sa_da.py`, thư viện `t172lib_viet_tay.py`). **[ĐỀ XUẤT]** toàn bộ, chưa duyệt.

## 1. Chất riêng của Sa Đà
Liên minh 8 quốc ốc đảo do **Sa Hoàng Minh Chủ** điều phối; **Hội Kỵ Mã Sa Mạc** và **Đao Khách Độc Hành** thao túng ngầm; **Con Đường Tơ Lụa** nối Sa Đà với Vân Thủy và Đại Dực (doc 01). **Quy thuận Tu Chân giới**: ốc đảo thiếu nước, quân phân tán, đổi dân và khoáng lấy nước và bảo hộ; Hắc Thiên Ma Giáo và Hỏa Ma Tông làm tay sai; Kim Luân Đại Thừa Tự và Thánh Nữ có thể phản (doc 17). Trục truyện: **nước là sinh mệnh**, giá của sự sống còn.
Chức vụ: Sa Hoàng Minh Chủ, Quốc Vương Ốc Đảo, Hội Trưởng Hội Kỵ Mã Sa Mạc, Thủy Lệnh, Tổng Quản Thương Lộ, Đao Khách Độc Hành, Thống Lĩnh Kỵ Xạ Lạc Đà, Ám Nhẫn Bão Cát Đội Trưởng, Kỵ Binh Sa Mạc. Địa điểm: Sa Lạc Thành Ốc Đảo, Hắc Thạch Dịch Trạm, Sa Mạc Bão Cát Hắc Thị, Vân Tuyền Ốc Đảo, Thiên Quan Ốc Đảo.

## 2. Sáu chuỗi
| Mã | Tên | Loại | Nấc | Bước | Lựa chọn | Nội dung |
|---|---|---|---|---|---|---|
| `VT-C0-05-01` | Nước đổi lấy người | thành viên | 10–15 | 19 | 6 / 16 | Tu Chân giới đòi cống nạp người và khoáng để đổi nước; hộ tống, ngầm giải thoát, mở mạch nước cổ, hoặc báo Hội Kỵ Mã; kết cục tiếp tục quy thuận / chống lệnh / giả quy thuận |
| `VT-C0-05-02` | Hạn hán ở Vân Tuyền | bất kỳ | 4–9 | 8 | 3 / 9 | Nhân văn cấp thấp: chia suất nước; xin thêm, chia suất mình, lấy từ kho thương nhân |
| `VT-C0-05-03` | Hội Kỵ Mã và Đao Khách | thành viên | 10–14 | 12 | 5 / 12 | Hai thế lực ngầm tranh quyền thu phí Con Đường Tơ Lụa; đứng bên nào, hoặc trung gian; khái phỉ nhân cơ hội; kết cục để cả hai tồn tại, thu hẹp một bên hay buộc nộp quyền |
| `VT-C0-05-04` | Thánh Nữ trốn khỏi Kim Luân | người ngoài | 10–15 | 11 | 2 / 5 | Tìm Thánh Nữ biến mất; giúp trốn tới phe Phản Thiên, đưa về hay để nàng quyết; thương lượng với Minh Chủ |
| `VT-C0-05-05` | Bão cát Hắc Thị | bất kỳ | 8–12 | 13 | 3 / 7 | Mảnh đá khiến người nghe "giọng nói trong đầu"; chạm, bắt người bán hay mua để tiêu hủy; cổ thành dưới cát |
| `VT-C0-05-06` | Sa Hoàng Minh Chủ không còn tự quyết | thành viên (đỉnh cao) | 15–17 | 13 | 5 / 13 | Ông nghe giọng nói mỗi đêm; bị khống chế hay tự nguyện; kết cục giữ ông, buộc thoái vị hoặc tách Bát Quốc thành tám thế lực |
Tổng: 76 bước, 24 chỗ lựa chọn, 62 lựa chọn.

## 3. Điểm mới
- **Mảnh đá "mệnh lệnh" (05):** lần đầu "giọng nói" có **vật chất** (các nước trước chỉ nghe thấy). Có thể là đầu mối chung cho tuyến "mệnh lệnh" xuyên nước (xem câu hỏi dưới).
- **Chuỗi nặng đạo đức (01):** cống nạp người cho Tu Chân giới; văn tả **tiết chế**, không mô tả bạo lực hay cảnh tượng; người chơi vẫn phải chọn.
- **Nước làm trục dân sinh (02):** chia suất nước là một lựa chọn giá trị quan đời thường.
- **`tach_the_luc` lần ba** (06): tách Sa Đà Bát Quốc thành tám ốc đảo độc lập.
- **Ngoại giao với thế lực khác nước:** Cửu Châu Thương Minh, Sa Sa Lục Đạo Khái Phỉ, Hắc Thiên Ma Giáo, Kim Luân Đại Thừa Tự.

## 4. Kiểm tra
- Đồ thị nhánh hợp lệ: 0 `tiep` sai, 0 bước không tới được, mọi chuỗi có `END`.
- 349 mã dấu ấn hợp lệ trên toàn bộ 35 chuỗi viết tay; **0 rò tên người**.
- Nối vào tạo ván (`bake_vt`): 35 chuỗi viết tay (Triều Đình 5, Huyền Ảnh Vệ 6, Vạn Diệp 6, Vân Thủy 6, Thiết Lân 6, Sa Đà 6); độ phủ nấc không đổi.

## 5. Câu hỏi
1. **Tuyến "mệnh lệnh" xuyên nước:** nay bốn nước (Đại Dực, Vạn Diệp, Thiết Lân, Sa Đà) đã có hiện tượng giọng nói trong đầu, ở Sa Đà còn có vật chất (mảnh đá). Có muốn gom thành một chuỗi xuyên nước ở bước sau (người chơi theo dấu từ Hắc Thị tới các nước khác) không?
2. **Chuỗi 01:** nội dung nặng; có muốn đổi hình thức (ví dụ cống nạp khoáng và lương thực, bỏ "người") để nhẹ hơn?
3. **Thế lực C0 kế tiếp:** Viện Tăng Già Tuyết Sơn (C0-06) hay Huyền Phủ Võ Sĩ Đoàn (C0-08)?
