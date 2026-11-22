# Người chơi trong thế lực: hành động theo vai trò và quản lý theo cấp (đề xuất, 2026-11-19)

> **Giai đoạn một ĐÃ DUYỆT (2026-11-19)**; hai giai đoạn sau chưa duyệt. Triển khai giai đoạn một: `20-giai-doan-1-thanh-vien.md`. Trả lời: *người chơi có thể gia nhập / lập / điều hành thế lực không, có nên viết hành động riêng cho từng role và cơ chế quản lý mở theo cấp không.*

## 1. Kết luận
- **Có**, người chơi nên vào được thế lực (gia nhập leo thang, thăng cấp, lập băng, soán ngôi: đã chốt ở `09`, `10`, `13`).
- **Không nên** viết hành động riêng cho từng role: khung chức vụ hiện có **32 bộ, 259 tên chức vụ khác nhau**. Viết riêng là bùng nổ, và đã được bạn lường trước ("nhiều thứ hơn mình nghĩ").
- **Nên** làm cơ chế quản lý **mở theo cấp**, nhưng ở dạng **quyết định theo kỳ** (thẻ lựa chọn, chỉ số đơn giản), không phải mô phỏng quản lý chi tiết.

## 2. Chia theo ba trục để không bùng nổ
| Trục | Số lượng hiện có | Vai trò trong thiết kế |
|---|---|---|
| **Cấp bậc** (1–7) | 7 | quyết định **quyền hạn** (mở chức năng) |
| **Vai trò** (`vai_tro`) | 13: chi_huy 61, chien_dau 68, hau_can 33, chinh_tri 24, tinh_bao 18, che_tac 18, tai_chinh 15, chap_phap 12, y_duoc 9, giao_hoc 8, nghi_le 7, ngoai_giao 5, van_chuyen 3 | quyết định **loại việc** (hành động thuộc nhóm nào) |
| **Lĩnh vực / tên chức vụ** | 32 bộ, 259 tên | chỉ là **lời văn và tên gọi**, không có logic riêng |

Ma trận **cấp × vai trò** có 7 × 13 = 91 ô, nhưng các hành động dùng **một bộ động từ chung (khoảng 12)** có tham số theo vai trò, nên không cần viết 91 bộ riêng.

## 3. Bộ động từ chung theo cấp (mở dần)
Mỗi cấp **giữ** mọi động từ của cấp thấp hơn và thêm động từ mới.

| Cấp | Chức năng mở thêm | Ví dụ theo vai trò |
|---|---|---|
| 7 ngoại vi | nhận việc vặt, nhận lương nhỏ, nghe tin nội bộ | tạp dịch: quét dọn, tin ngầm |
| 6 chính thức | **nhận nhiệm vụ** theo vai trò, học công pháp thế lực, xin phép nghỉ, nhận lương | chiến đấu: tuần tra; y dược: hái thuốc; tài chính: sổ sách |
| 5 cốt cán | **dẫn một nhóm nhỏ** đi nhiệm vụ, tuyển người cấp 6–7, đề xuất việc | đội tuần, đội tiêu |
| 4 trưởng bộ phận | **phân công** cấp dưới, **ngân sách** bộ phận, bổ nhiệm cấp 5–6, cử đội đi, báo cáo lên | đường chủ, chưởng quỹ chi nhánh |
| 3 trưởng lão | **biểu quyết** việc lớn, **xử phạt**, truyền công pháp, **ngoại giao** với thế lực khác, bảo lãnh/tiến cử | chấp pháp, ngoại giao |
| 2 phó | **điều binh** dự phòng, đại diện thế lực, **thay quyền** thủ lĩnh, quyết thôn tính (cấp phân đà) | |
| 1 thủ lĩnh | **chiến lược**: chọn phe (Phản Thiên / theo chỉ thị), tuyên chiến/hoà, đổi chủ, kế vị | |

Vai trò quyết định *loại* việc: ví dụ cấp 4 + `tai_chinh` = quản kho/bộ phận tiền (phân ngân sách, mua bán); cấp 4 + `tinh_bao` = điều đội do thám (mở thông tin); cấp 4 + `chien_dau` = điều đội võ. Cùng một động từ "phân công", khác ở danh sách việc.

## 4. Cơ chế quản lý (mức vừa phải)
- **Kỳ quyết định:** mỗi kỳ (tuần/tháng game) thế lực cần vài quyết định; cấp càng cao càng có **nhiều thẻ** và thẻ nặng hơn. Mỗi thẻ có 2–3 lựa chọn và hệ quả trên **4–5 chỉ số**: quân số/nhân lực, ngân quỹ, uy tín, an ninh, thù hận.
- **Không** mô phỏng từng người làm gì: dùng chỉ số tổng hợp (cùng triết lý với kinh tế/thù hận đã chốt); NPC cấp dưới hoàn thành việc theo xác suất.
- **Có ràng buộc:** cấp 3 trở lên **mất tự do đi lại** (phải ở bản doanh / nhận nhiệm vụ), phải gánh **thù hận của thế lực** (lan thù theo phân đà), và **bắt buộc chọn phe** khi đại kiếp tới pha P2. Đây là đánh đổi để lên cấp có giá, không chỉ là mở khoá.
- **Cuộc sống bên ngoài:** người chơi vẫn đi lại, nhưng nhiệm vụ thế lực chiếm thời gian; từ chối nhiều thì hảo cảm và cấp bị tụt.

## 5. Nên hay không: lộ trình đề xuất
| Giai đoạn | Làm | Không làm |
|---|---|---|
| **Một** (cần để chơi thử) | gia nhập leo thang; cấp 7→4; nhận nhiệm vụ; lương; xin thăng; khung chức vụ có sẵn | quản lý, soán ngôi, lập băng |
| **Hai** | quản lý cấp 4 (phân công, ngân sách bộ phận); thẻ quyết định kỳ; ràng buộc cấp 3 | chiến lược thế lực |
| **Ba** | cấp 3→1: biểu quyết, ngoại giao, chọn phe, soán ngôi; lập băng; kế vị | |

Lý do tách: giai đoạn một đủ cho vòng chơi thu nhỏ và test; hai/ba chỉ làm sau khi biết người chơi có muốn quản lý không.

## 6. Rủi ro
- **Lệch hướng "mô phỏng nhân sinh":** quản lý sâu biến game thành game chiến lược. Giữ mức thẻ quyết định.
- **Bùng nổ nội dung:** mỗi lĩnh vực thêm lời văn, không thêm logic.
- **Chọn phe bắt buộc ở cấp cao** có thể ép người chơi: cho phép "lách" (chạy, trung lập) có giá.
- **Cân bằng:** lên cấp quá nhanh làm phẳng đường tiến triển (đo bằng test, xem `12`).

## 7. Việc cần quyết
1. Giai đoạn mấy làm trước (khuyến nghị: một).
2. Người chơi có được lên tới cấp 1 của thế lực có sẵn (khác soán ngôi) hay chỉ tới cấp 3.
3. Tần suất kỳ quyết định (tuần / tháng) và số thẻ mỗi kỳ.
4. Mức bắt buộc khi đại kiếp (chọn phe ở cấp nào).

> Chi tiết cơ chế giai đoạn hai/ba (đơn vị, tài nguyên, phân bổ, nhân sự, ủy quyền): `21-quan-ly-giai-doan-2-3.md`.
