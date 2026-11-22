# Cơ chế "đồ" và NPC tự hành (thay cho kịch bản cứng, bàn cơ chế 2026-11-19)

> **Hướng đã chốt một phần** (người dùng): cốt truyện chính **không viết cứng từng hồi**; thay vào đó thêm **dữ kiện (tag) vào NPC, thế lực, quốc gia**, tạo **áp lực** bằng tag, và để NPC **tự hành**. Có hành động **"đồ" làng / trấn / thành** mà NPC làm được. Bản năm hồi ở `23` chỉ còn là **khung nhịp và danh sách mốc**. Chưa có con số (cơ chế trước, số sau).

## 1. Các quyết định đã chốt
1. **Ai được ra tay đồ:** cả **thế lực** lẫn **NPC mạnh đứng một mình** (ví dụ một lão ma đầu tự đồ làng); quy mô theo sức mạnh.
2. **Người chơi cũng được đồ**, kèm hậu quả: thù hận lan truyền với các thế lực (đúng mô hình đã có ở `11`), bị truy nã, bị phe đối nghịch săn.
3. **Không bảo vệ tuyệt đối nơi sinh.** Có mô phỏng thì nơi sinh cũng có thể bị đồ; người chơi chịu rủi ro. Hệ quả: danh sách "khu được bảo vệ" ở bản thử `16` **không còn là luật cứng**, chỉ là mốc tham khảo.
4. **Khi bị đồ, người trong khu có thể bảo vệ hoặc bỏ chạy.** Người bỏ chạy thành công thì sống, và có thể **hình thành thế lực tầng 5** (băng nhóm, như đã bàn ở `09`). Cách tính trận **số lượng lớn** (một lượt cho n người, hoặc bổ sung dần khi có người ngã) **tính sau**.
5. **Ẩn thế cao nhân và khu cơ duyên cũng không được bảo vệ** (chốt 2026-11-19). Mọi nơi đều có thể bị đồ.
6. **Cao nhân đứng ra bảo vệ là hợp lệ và được hoan nghênh:** nếu một ẩn thế cao nhân ra tay cản vụ đồ thì kết quả có thể đảo chiều hoàn toàn ("toang luôn", người chơi vui). Đây là **kết quả nổi lên** từ mô phỏng, không phải kịch bản: cao nhân tự quyết theo tag của mình (cùng quy tắc bảo vệ/chạy như mọi NPC).
7. **Người chạy trốn: người chơi chọn đánh hoặc tha.** Khi bên đồ là người chơi, với người bỏ chạy có thể **truy đánh** hoặc **tha**; kể cả chọn đánh, **vẫn có tỉ lệ chạy thoát** (không chắc chắn diệt hết). Người thoát thành người sống sót (có thể sinh tầng 5, mang thù hận với người chơi).

## 2. Khung cơ chế

### 2.1 Ba lớp tag (dữ kiện)
- **Nước:** thái độ với đại kiếp (nội chiến / ngoài cuộc / phản / quy thuận), đã duyệt ở `17`.
- **Thế lực:** phe (Phản Thiên / theo chỉ thị / trung lập / chia rẽ) và động cơ (`tay_sai`, `huyet_te_tu_cuong`, `sap_nhap_phong_thu`, `mua_dut`…), đã có ở `17`.
- **NPC:** tham vọng, sợ hãi, trung thành, nghe lệnh; NPC có tên mới có tag riêng (thủ lĩnh, cấp 1–5); nhân lực vô danh vẫn là một con số.
- **Áp lực đại kiếp** là một giá trị theo đồng hồ n ngày: nó **nâng xác suất** các hành động, không phát sự kiện cứng. Chế độ thường để áp lực thấp hoặc không có (`15` mục 8).

### 2.2 Hành động "đồ" có quy mô theo địa tầng
Cùng một hành động, quy mô theo địa tầng (`13`): **đồ làng (T4), đồ trấn (T3), đồ thành (T2)**; kinh thành/thánh địa (T1) chỉ là chiến dịch lớn. Người hoặc thế lực ra tay cần cả ba:
- **Năng lực:** sức mạnh vượt **trần cục bộ** của chủ khu và những người bảo vệ (đã có trần cục bộ và trần phân đà ở `13`).
- **Động cơ:** tag phù hợp (huyết tẩy, thu hoạch, trả thù, cướp, mua chuộc…).
- **Cơ hội:** ở gần, không có bên mạnh hơn đang bảo vệ, và thông tin đủ.
- **Giá:** thù hận lan truyền (chức vụ, quan hệ, phân đà), phản ứng phe đối nghịch, danh tiếng.

### 2.3 Kết quả của một vụ đồ
Dùng lại ba kiểu đã có (`16`): **bị diệt / đổi chủ / thành ổ thế lực lớn hơn**. Cộng với:
- **Người sống sót** (bỏ chạy thành công) → tản đi nơi khác, có thể sinh **băng tầng 5**.
- **Cơ duyên và ẩn thế** ở khu đó: mất, di chuyển, hoặc ẩn thế cao nhân ra tay, tuỳ tag của họ.
- **Phản ứng lan:** phe đối nghịch kéo tới cứu hoặc trả thù; thù lan theo phân đà; người bán tin bị diệt khẩu thì nhãn xám quay lại.

### 2.4 Phản ứng của người trong khu (khung)
Khi một vụ đồ nhắm vào khu, **người có tên và nhóm có tổ chức** chọn một trong:
- **Bảo vệ** (chủ khu, võ quán, bang, người chơi nếu có mặt).
- **Bỏ chạy** (đi trước hoặc giữa chừng).
- **Trốn / ẩn** hoặc **hàng** (tuỳ tag).
Kết quả: người bảo vệ cầm cự được thì vụ đồ thất bại hoặc rút; người chạy thành công **còn sống**. **Trận có nhiều người:** tính gộp một lượt cho n người, hoặc bổ sung dần khi có người ngã xuống (chưa chọn, "tính sau").

### 2.4b Người chơi trong vụ đồ
Người chơi có thể: **báo trước**, **bảo vệ**, **dẫn người chạy**, **chạy một mình**, hoặc **tham gia bên đồ** (đồ sát chính mình, hậu quả nặng ở mục 1.2). Có dấu hiệu trước vụ đồ (tin đồn, nhãn "bị nhắm") để người chơi có cơ hội, nhưng không có bảo đảm.

## 3. Quan hệ với hai chế độ chơi
- **Chế độ cốt truyện:** áp lực đại kiếp theo đồng hồ làm các thế lực tag huyết tẩy/tay sai đồ nhiều hơn; vẫn có **mốc cố định** để người chơi thấy cốt truyện (sứ giả, kinh cổ, chính phái lật phe, ẩn thế ra tay, kết cục).
- **Chế độ thường:** áp lực thấp; **tà phái vẫn đồ nhưng hiếm** và có giá; làng thường tồn tại.
- Cùng một cỗ máy cho cả hai; chỉ đổi mức áp lực và bật/tắt mốc cốt truyện.

## 4. Rủi ro và cách chặn (không dùng số)
| Rủi ro | Hướng chặn |
|---|---|
| Khó đoán: làng người chơi bị đồ quá sớm, hoặc cả ván không có gì | **bộ điều tiết** (ngân sách vụ đồ theo pha), mốc cốt truyện cố định, dấu hiệu báo trước, cho người chơi cơ hội phản ứng |
| Khó test | chạy mô phỏng đầu cuối nhiều hạt giống; bản thử thôn tính Đại Dực (`16`) thành mốc đối chiếu phân bố |
| Tốn tính toán | chỉ mô phỏng ở cấp thế lực và NPC có tên; nhân lực vô danh là con số |
| Hiếu chiến một chiều (mọi người đều đồ) | giá thù hận lan, phản ứng phe đối nghịch, bảo vệ của chủ khu; cho thế lực "ngoài cuộc" có luật không đồ |

## 5. Còn mở (cơ chế)
1. ~~Ẩn thế cao nhân và khu cơ duyên có được bảo vệ không~~ → **không bảo vệ** (§1 điểm 5, 6).
2. Cách tính **trận số lượng lớn** (tính sau).
3. ~~Ai thấy dấu hiệu trước vụ đồ~~ → **không nhìn trước** (chốt 2026-11-19): chỉ biết **trạng thái chiến đấu hiện tại** của các thế lực (nếu có). Game vẫn tự chạy theo tag nên người chơi có thể mô phỏng. (Mục 2.4b nói "dấu hiệu trước" cần hiểu là tin về trạng thái hiện tại, không báo trước.)
4. Người chơi **đồ** thì quan hệ với thế lực mình đang là thành viên thế nào (bị khai trừ, bị truy sát, hay tuỳ phe).

## 3. Thuật toán "đồ" và trận quy mô lớn (người dùng chốt khung, 2026-11-19)
**Hai pha**, dùng chung cho làng, trấn, thành (số người theo dân số và tổ chức); người có tên đánh trận thật, nhân lực vô danh tính gộp.

**Pha 1: giữ thành (tuyến phòng thủ, hàng đợi thay người).**
- Bên giữ thành xếp **hàng đợi**. Khi người đang đánh **ngã xuống**, sau **n giây** một người khác **lập tức vào thế chỗ** đánh tiếp. Lặp đến khi **hết người chịu đánh** hoặc bên đồ rút. (n là tham số, tham khảo, cần test.)
- Người bảo vệ và người bỏ chạy chọn theo tính cách, tag, chức vụ (`25`, `29`).

**Pha 2: bỏ chạy và truy sát.**
- **Người bỏ chạy sống sót phụ thuộc:** (a) **tỉ lệ người dừng lại chiến đấu** (ngáng chân, câu giờ cho người khác chạy); (b) **số lượng người chạy**; (c) **tốc độ**; (d) **vận may**; (e) **tính cách**. Tất cả **so với phía đồ thành** (số người, sức mạnh, tốc độ đuổi).
- **Phía đồ gây sát thương `x` trên `y%` số người chạy**, với `x`, `y` phụ thuộc các yếu tố trên; sát thương lên từng người chạy **tính theo máu, giáp (phòng ngự)…** của người đó; hết máu thì chết, còn lại **sống sót** (thành `dang_ti_nan`, có thể sinh băng tầng 5).
- **Người chơi** (khi là bên đồ): chọn **đánh hoặc tha** người chạy; chọn đánh vẫn có tỉ lệ chạy thoát (`§1.7`).

**Còn mở (số):** n giây; `x`, `y`; trọng số các yếu tố; cách người chơi chen vào trận tổng hợp.

## 4. NPC bất khả kháng (người dùng chốt, 2026-11-19)
NPC phục vụ (bán hàng cho người chơi, y quán, tiệm rèn; trong tông: giao nhiệm vụ, bán sách) **không tham gia thế sự**, **không bị đồ, không chết**; **khi thành bị đồ thì họ biến mất** (không thành người tị nạn). Chi tiết ở `30` (mục D7).
