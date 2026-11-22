# Chuỗi xuyên nước "Mệnh lệnh" (sự kiện thế giới) — 2026-11-20

> Gom sáu đầu mối ở sáu nước (46–53) thành một tuyến: **một cánh cửa, sáu then**. Dữ liệu: `du_lieu/co_duyen_the_gioi.json` (sinh bởi `tools/anh/t180_chuoi_menh_lenh.py`). Khác chuỗi từng thế lực: **sự kiện thế giới, `co_dinh`, không gắn một thế lực**. **[ĐỀ XUẤT]** toàn bộ, chưa duyệt.

## 1. Ý tưởng
Mỗi nước mà người chơi đã đi qua giữ **một phần của cùng một câu chuyện**: một cánh cửa giữa thế giới này và "bên kia", bị gõ từ bên kia, và sáu người giữ nó đang bị thúc giục từng đêm. Sáu **then** giữ cánh cửa:
| Then | Nước | Người giữ then (chức vụ) | Vật |
|---|---|---|---|
| 1 | Đại Dực | Hoàng Đế | con dấu và mật chiếu |
| 2 | Vạn Diệp | Đại Vu Sư | trận chướng khí |
| 3 | Thiết Lân | Đại Hãn | con sói trắng trong Lang Đồ Đằng Thần Điện |
| 4 | Sa Đà | Sa Hoàng Minh Chủ | những mảnh đá nghe được tiếng nói |
| 5 | Tuyết Sơn | Hoạt Phật Đệ Cửu Thế | khối băng ở Băng Phong Cổ Huyệt |
| 6 | Đông Doanh | Chinh Di Đại Tướng Quân | thanh kiếm cổ giữ cửa |
Người chơi **nhìn tận mắt từng then**, chọn **củng cố / tháo / để nguyên**, rồi quyết số phận cánh cửa.

## 2. Kích hoạt
- **Nấc tối thiểu 14.**
- **Đã có ít nhất 3 trong 6 mạnh mối.** Mạnh mối của từng nước = **dấu ấn** lấy từ các chuỗi viết tay C0 của nước đó (ví dụ Sa Đà: `cham_manh_da_hac_thi`, `nghe_theo_manh_da`, `bao_dam_nhan_ve_manh_da`; Đông Doanh: `bao_gia_lao_ve_kiem_co`, `kiem_tro_ve_giu_cua`, `giao_kiem_cho_mac_phu`…). Danh sách đầy đủ ở `dieu_kien_kich_hoat.manh_moi` (475 dấu ấn nguồn; mọi dấu ấn mạnh mối đã kiểm tồn tại).
- **Pha đại kiếp từ P2** (doc 16).
- **Còn ít nhất 3 trong 6 thế lực C0 liên quan** (nếu không, sự kiện không có trong ván). Chặng của thế lực đã mất bị **bỏ qua** (`bo_qua_neu_the_luc_mat`).
- Xác suất 5% mỗi ngày khi đủ điều kiện, một lần mỗi người chơi.

## 3. Cấu trúc (46 bước, đồ thị nhánh hợp lệ)
**Hồi I, người xem sao.** Một **ẩn sĩ xem sao** (NPC không nhân quả `NPK-34`, ghép lớp từ role kỳ nhân già) tìm bạn: sáu điểm sáng, một cánh cửa. Bạn kể hết, kể một phần, hoặc chỉ nghe.
**Hồi II, sáu chặng, mỗi nước một chặng.** Mỗi chặng **rẽ theo mạnh mối**:
- Đã có mạnh mối → gặp **người giữ then** ngay (chức vụ, không tên người) ở địa điểm đặc trưng (Ngự Thư Phòng, Thanh Diệp Trại, Lang Đồ Đằng Thần Điện, Sa Lạc Thành, Thánh Thành Bạch Đài, Bồng Lai Thành).
- Chưa có → **đi tới tận nơi** rồi nói chuyện với một người thân cận người giữ then.
Sau đó chọn: **củng cố** then (cộng điểm *đóng*, quan hệ tốt với thế lực), **tháo** then (cộng điểm *mở*, thù hận nhẹ), hoặc **để nguyên**.
**Hồi III, quyết.** Ba hướng:
1. **Để các then quyết:** *điểm đóng ≥ 4* → **cửa đóng vững**; *điểm mở ≥ 4* → **cửa mở**; còn lại → **cửa hé**. Mỗi kết cục có trận cuối với "kẻ từ bên kia" và ba lựa chọn.
2. **Phá cửa:** sáu then phản đòn; triều sau cửa cuộn lên; chặn bằng thân, lùi lại, hoặc dẫn đi nơi khác.
3. **Công bố:** đi tới từng nước, kể sự thật; hội nghị liên nước; đề xuất liên minh giữ cửa, mỗi nước tự lo, hay để họ tự quyết.

## 4. Kết cục thế giới (khoá `canh_cua`), không phải đại kết cục
Theo quyết định cuối ở `doi_trang_thai_the_gioi`, ví dụ: `dong_vinh_vien`, `dong_tam`, `mo_hop_tac`, `mo_khang_cu`, `mo_do_xet`, `he_duoc_va`, `he_mo_rong`, `he_dung_lam_cong_cu`, `pha_nhung_bi_chan`, `pha_lan_rong`, `pha_dan_huong`, `lien_minh_giu_cua`, `tu_lo_then`, `de_ho_tu_quyet`. **Đây không phải đại kết cục** (30 F4): trò chơi tiếp tục; chỉ **đổi trạng thái thế giới** để mô phỏng và sự kiện sau đọc.
Người chơi vẫn có thể thất bại cục bộ (thương tích, quan hệ xấu đi).

## 5. Điều chưa lộ, cố ý
- **Ai đứng sau** và **"thứ khác" là gì:** chỉ gợi ý "kẻ bên kia đến để thu hoạch" (nhánh cửa mở), phù hợp doc 15/17 (tu chân giới thu hoạch, tay sai). Chưa nói rõ nguồn gốc.
- **Ẩn sĩ không phải kẻ biết tất cả**: ông có thể sai; người chơi không bị buộc theo ông (có đường phá cửa và công bố).

## 6. Kiểm tra
- Đồ thị nhánh hợp lệ (46 bước, 0 `tiep` sai, 0 bước không tới được, 1 kết thúc `END`).
- Dấu ấn mạnh mối: 0 thiếu (đối chiếu với 47 chuỗi viết tay).
- Nối vào tạo ván (`bake_tg`): có mặt khi ít nhất 3 thế lực C0 liên quan còn; thử cho 4 thế lực C0 chết thì vẫn còn (3 thế lực còn lại). Mỗi ván nay ~565 sự kiện.
- `NPK-34` đã thêm vào danh sách NPC không nhân quả (33 NPC; ghép lớp từ role kỳ nhân già, đã có sẵn trang phục).

## 7. Câu hỏi
1. **Kết cục "cửa mở, hợp tác":** có cho phép người chơi hợp tác với kẻ bên kia (thành phe phản diện) không? Tôi để có, với `phe('theo_chi_thi')` và dấu ấn riêng, nhưng đây là hướng rất tối.
2. **Mô phỏng:** khoá `canh_cua` cần cơ chế thật (ví dụ ảnh hưởng độ hiếm yêu thú, tần suất kẻ truy sát, thái độ thế lực) để các kết cục có hậu quả quan sát được; chưa thiết kế.
3. **Lặp lại:** sự kiện chỉ một lần. Có muốn nhánh cho ván sau (ví dụ người chơi mới vẫn gặp "người xem sao" nhưng cửa đã ở trạng thái khác)?
4. **Tiếp theo:** viết tay C1 (12 thế lực), hay duyệt 47 chuỗi C0 và chuỗi Mệnh lệnh về giọng văn trước?
