# Nhật ký phiên làm việc: Thanh Hà Thành (Vòng 28 → 37)

Tổng kết các thay đổi của phiên này theo thứ tự thời gian. Chi tiết kỹ thuật từng vòng nằm trong `thiet-ke.md` (mục "Vòng N"); file này là bản đọc nhanh. Mọi số liệu "bot" là kết quả `node tools/lo-trinh.js 100 <xuất_thân>` (100 ván) và chỉ là tham chiếu, bot chơi kém hơn người thật (người chơi còn có save/load).

## 1. Tóm tắt theo chủ đề

### Mô phỏng và thông tin
- Mô phỏng không còn thưởng bạc; bot tự quyết định có mô phỏng không (`simValue`, `reserveFor`), có tính giá trị tăng trưởng.
- Tin trong diễn biến mô phỏng đều vào sổ (không tung xác suất). Tin có trạng thái hiện tại / đã qua / không còn đúng (tự gạch khi mô phỏng mới cho thấy chuyện không xảy ra), giữ giá trị cũ, nhật ký từng lần mô phỏng, tin mới/cũ nổi bật.
- Diễn biến mô phỏng có giờ và địa điểm, bỏ di chuyển, gộp tin phiếm lặp "(×n)", luôn ghi cái chết, "Kết quả mô phỏng" ở cuối, bỏ dòng thời gian 10 ngày.
- Tin đồn bị giới hạn tầm nhìn (kể cả kỳ ngộ xấu); thông tin công khai ("Ai cũng biết") ở tab Thế giới; tab Thế giới tách thêm tab Quan hệ; tin chia loại đặt đầu tab.
- Khung cố định dưới góc phải: nửa trên Sổ thiên cơ, nửa dưới Hoạt động (mới nhất ở trên, ghi mọi thao tác và kết quả).
- Khí vận trong mô phỏng chỉ giảm; mô phỏng không còn chết đói (bot tự đi kiếm tiền ăn).
- Thưởng mô phỏng: nếu nhân vật trong mô phỏng tự đột phá được thì nhận thẳng cảnh giới (tối đa một đại cảnh giới); dùng đan thì chỉ nhận tu vi tới sát bình cảnh; thuần thục nhận đủ phần đạt được (tới trần cảnh giới); tu vi nhân tâm pháp; giảm dần khi nhận nhiều chỉ ×0.93.

### Chiến đấu và đối đầu
- Thắng kẻ địch có tên: kết liễu + lục soát / tha + bồi thường / tha, kẻ bại tự chọn thái độ (thà chết, xin tha dâng bạc, quỳ xin). Tha không còn cộng khí vận.
- Khí thế đối thủ hiện trước khi chọn đánh (cảnh giới + mạnh/yếu hơn). Chiến đấu tăng thuần thục cho võ kỹ đang trang bị.
- Uy hiếp: lựa chọn thêm khi cảnh giới thật cao hơn (hoặc ngang bằng nếu đang phát lực).
- Hạ NPC đầu map một bậc (trại chủ, huyện lệnh còn Cửu phẩm; còn lại Vô phẩm); người chơi mạnh có cơ hội đấu tay đôi trại chủ.
- Bot thách đấu trại chủ: ước lượng mặc định coi trại chủ có 2 công pháp (trước đó quá tự tin).

### Sức mạnh, công pháp, tâm pháp
- Sức mạnh theo cảnh giới ≈ ×2 mỗi đại cảnh giới (`realmX`); tiểu cảnh giới sơ/trung/hậu kỳ ×1 / ×1.2 / ×1.4; công lực đầy mà chưa đột phá +7%.
- Công pháp: cảnh giới gốc `g` cho từng công pháp; trần tầng theo cảnh giới (`capTier`); các tầng sau kém dần (`tierDecay` 0.8); sức mạnh tăng liên tục theo % thuần thục. Bộ công pháp đủ ≈ ×2.0–2.8 sức mạnh so với không công pháp (`skillScale` 2.0).
- Tâm pháp `T` (0.5–10): tổng công pháp sau tương sinh/khắc × trọng số × độ thuần thục, tính theo mức lấp đầy trần; tĩnh tọa không nhân độ hợp vũ khí, luyện võ có nhân (cùng hệ số vũ khí). Quyết định tốc độ hấp thụ tu vi.
- Rèn công pháp: tĩnh tọa +h/7, tham ngộ 4.5, luyện võ dàn trải 3.6 cho mọi công pháp.
- Đột phá: bỏ tự đột phá và cơ duyên ngẫu nhiên; hành động "Cố gắng đột phá" (2/4/8 giờ, tỉ lệ theo tư chất và số giờ); có đan hoặc cơ duyên thì chắc chắn. Tiểu cảnh giới hồi 1/3 các thanh, đại cảnh giới hồi đầy. Modal đột phá báo chiến lực, máu, tâm lực, thể lực. Thông báo khi tâm lực/thể lực sắp cạn.
- Đan đột phá đổi tên theo cảnh giới (phẩm Ngũ → Nhất); lên đại cảnh giới thì đan cũ hết tác dụng.
- Sửa lỗi `powerRk` sau khi sức mạnh theo cảnh giới đổi (từng bị thổi phồng, làm kết quả "tốt" của bot cao giả).

### Chú ý, phát lực, xã hội
- Chú ý theo từng NPC (`n.att`): đột phá gây nhiều, công pháp lên tầng gây ít, dồn dập nhân lên, phai chậm theo mức và tính cách; người hiếu thắng thách đấu, người tham lam chặn đòi chia.
- "Ẩn mình / phô trương" bỏ vì phi logic (giả cảnh giới); thay bằng **Phát lực** (Bình thường / Phát lực / Uy áp) không giả cảnh giới, không còn lật tẩy.
- Sát thủ của sư gia giờ theo chú ý của sư gia (lẻn dò hồ sơ dồn dập thì bị cử người trừ khử); bot giãn nhịp điều tra.
- Trò chuyện theo địa điểm (`noi_chuyen`), kỳ ngộ "có chuyện muốn nói" xảy ra ngay lúc gặp; kỳ ngộ chỉ điểm công pháp cho mỗi NPC biết công pháp; xin giảng pháp (người thân miễn phí nhưng hỏi dồn thì giảm thiện cảm, người khác biếu bạc).
- NPC: cảnh giới chỉ cập nhật khi tới nơi họ ở; công pháp và chỉ số chỉ biết khi giao thủ hoặc dò la; thông báo công pháp chỉ khi rất thân và tính cách cởi mở.

### Kinh tế và độ khó
- Thị trường: có trượt giá, nhiễu giá, cú sốc giá; giá gốc giảm (gạo 7, dược 13, sắt 10); chú ý theo số đơn vị mua.
- Vốn và thu nhập: hào môn Trung kỳ, khí vận 55, vốn 350; thường vốn 150, thụ động 45/tuần; mồ côi tư chất 45–85, khí vận 60, tin Cái Bang ×1.4; thu nhập thụ động của thường và mồ côi trả theo tuần.
- Tích cốc đan 18 bạc / 10 ngày (không tự dùng nữa); Tụ linh đan, Phá cảnh đan đắt gấp đôi; học võ tốn học phí và công lực ≈ 1.5× luyện công theo giờ trước khi nhân tâm pháp.
- Lương: lương ngày bổ khoái phát cuối ngày (hiện trong modal); việc theo cảnh giới (hộ tống, dạy võ); **mỗi việc scale theo bộ chỉ số riêng** (bốc vác theo Công + Phòng ngự, săn thú theo Công + Nhanh nhẹn, buôn hàng theo Mị lực + Tư chất, ...) nhân Khí vận; thẻ "Kiếm sống" ở tab Nhân vật.

### Giao diện
- Ô ghi chú ⓘ (hover) thay các dòng chữ nhỏ; thẻ Tâm pháp, Kiếm sống, Túi đồ (dùng đan thủ công, tắt tự dùng khi chiến đấu), Phát lực; thông tin NPC theo những gì đã thấy.

## 2. Trạng thái cân bằng cuối phiên (bot, 100 ván)

| Xuất thân | Tốt | Sống sót | Lép vế | Chết | Ghi chú |
|---|---|---|---|---|---|
| Hào môn (Dễ) | 88% | 0% | 10% | 1% | đứng ở cảnh giới ≈ 4 lúc công thành |
| Thường (Vừa) | 55% | 0% | 9% | 19% | |
| Mồ côi (Khó) | 31% | 3% | 14% | 46% | |

Mục tiêu từng đề xuất: Dễ chết ≈ 12%, Vừa ≈ 30%, Khó ≈ 40–45%. Hiện Dễ và Vừa dễ hơn mục tiêu, Khó hơi khắc nghiệt.

## 3. Việc còn mở / lưu ý cho phiên sau
- **Nhịp lên cảnh giới nhanh:** tâm pháp tối đa 10 và thu nhập theo sức mạnh làm hào môn lên gần cảnh giới 4 trong 30 ngày. Cân nhắc hạ trần tâm pháp, tăng ngưỡng tu vi đại cảnh giới, hoặc tăng sức ép sự kiện quanh trại.
- **Cân bằng 3 mức độ khó** chưa chốt (xem bảng trên); số "tốt" ở các Vòng 31–32 từng bị thổi phồng do lỗi `powerRk` (đã sửa ở Vòng 32b).
- **Giao diện chưa kiểm tra trên trang thật** ở hầu hết các lượt: chỉ kiểm cú pháp và chạy engine (trình duyệt tích hợp không tương tác được trong phiên). Người dùng đang test bản cũ; cần tải lại cứng (Ctrl+F5) để áp dụng. Cần thử bằng tay: khung Hoạt động / Sổ thiên cơ, túi đồ, thẻ Tâm pháp / Kiếm sống / Phát lực, modal đột phá, nút Trò chuyện theo địa điểm, thông tin NPC trong tab Quan hệ.
- Chưa làm: lịch sử mô phỏng dùng được ở các tab khác ngoài Sổ thiên cơ; thêm nguồn tăng Mị lực / Phong thái; kỳ ngộ chỉ điểm cho người thân của xuất thân hào môn (Triệu Vạn Kim chưa có công pháp để giảng); thêm công pháp gốc bát phẩm (hiện cao nhất g = 4); đo lại lãi đầu cơ sau khi giảm giá gốc.
- Chiến lược bot (`STRAT=mix|realm|skill|passive`): với trần công pháp mới, học đủ điểm chứa bị động trước rồi nâng cảnh giới có lợi ở xuất thân thường; hỗn hợp tốt nhất ở hào môn.
- Công cụ: `tools/lo-trinh.js` (bot lộ trình, thống kê), `tools/nhat-ky-choi.js` (nhật ký chơi mẫu → `nhat-ky-choi-mau/`), `tools/lo-trinh-save.js` (bot save/load).

## 4. Các tệp chính đã đổi
- `game/engine.js`: gần như toàn bộ cơ chế trên (đột phá, tâm pháp, công pháp, chú ý, phát lực, việc làm, thưởng mô phỏng, túi đồ…).
- `game/data.js`: dữ liệu xuất thân, NPC (hạ bậc), công pháp (cảnh giới gốc, trọng số), giá, hệ số.
- `game/index.html`: khung Hoạt động / Sổ thiên cơ, thẻ mới, modal, ô ghi chú.
- `tools/lo-trinh.js`, `tools/nhat-ky-choi.js`: bot và nhật ký; `thiet-ke.md`: ghi chú từng vòng; `nhat-ky-choi-mau/*.md`: nhật ký mẫu đã tạo lại.

## Phiên 2026-11-17: đồ họa, bản đồ tương tác, chân dung ghép (xem `TODO.md` mục "TỔNG KẾT PHIÊN" để biết tồn đọng)
- Game chuyển hướng giao diện sang point & click (bản đồ lớn + trong thành + ảnh bên trong địa điểm, ComfyUI vẽ nền/công trình); engine mô phỏng giữ nguyên.
- Công cụ chân dung ghép (tools/anh): kho chi tiết đã chốt, tổ hợp xem thử, thêm tỉ lệ chi tiết/điểm gán, khung tóc sau/tóc trước với 4 toạ độ.
- Tóc: khung kỹ thuật xong nhưng style ảnh chưa đúng ý (phải võ hiệp, nét cọ đậm pha bạc, sơn dầu) và chưa phong phú; làm tiếp ngày mai.

## Phiên 2026-11-19 (ván bài chính)
Toàn bộ phiên là thiết kế cơ chế, không sửa code game. Làm: lớp thấp (làng/trấn) cho 6 nước theo mô hình Đại Dực; đại cục + hai chế độ; NPC tự hành bằng tag và hành động "đồ" (thuật toán hàng đợi thay người + pha chạy); hệ võ kĩ / công pháp / tâm pháp (nguyên tố, tư chất, phẩm cấp, hội tâm, thức hải/tâm lực, kĩ năng lai, 16 thần công); 206 kĩ năng bản môn + hồ sơ 99 thế lực; phe 99 thế lực; kiểm tra 13 thân phận + 28 tính cách; mô phỏng theo tag; vật phẩm tiến trình theo bản đồ; rà soát cơ chế còn thiếu. Chi tiết ở `TODO.md` ("TỔNG KẾT PHIÊN 2026-11-19") và `the_gioi/README.md`. Mọi con số là tham khảo (chờ test sau khi có engine).
