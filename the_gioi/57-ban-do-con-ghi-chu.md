# Bản đồ con bên trong nút: hiện trạng và đề xuất — 2026-11-21

> **Trạng thái: [ĐỀ XUẤT, chưa duyệt, chưa làm].** Làm ở phiên mới. Câu hỏi gốc của bạn: trong mỗi trấn có phường thị, lò rèn, y quán, huyện nha; trong tông môn có nhiệm vụ đường, y đường, nơi chứa công pháp, điện chung, nơi tu luyện; thế lực lớn hoặc nơi đặc biệt có thể sinh bản đồ nhỏ đặc thù.

## 1. Hiện trạng (kiểm 2026-11-21)
**Đã có:** loại cơ sở và NPC đứng quầy (`36 §2`: Công Pháp Các, Dược Các, Tiệm Rèn, Trân Bảo Các, Phường Thị, quán trọ, điểm nhận nhiệm vụ, nhà ngục, trận truyền tống, thầy truyền công; chủ cơ sở ngoài nhân quả, hình dùng chung theo chức năng, `41`); luật bán/mua/thu mua; cơ sở chế tác có cấp (`34`, `35`); chức vụ (Chưởng Quản Tàng Kinh Các… ở `08`).
**Chưa có:** danh sách địa điểm con theo loại nút; đồ thị nhỏ bên trong (đi lại, thời gian, quyền vào); bản đồ đặc thù cho thế lực lớn; gắn sự kiện vào địa điểm con. `36 §8` còn ghi "gắn Các vào nút theo địa tầng và thế lực" là việc chưa làm. Demo chỉ có mức nút (không có "đi vào trong").

## 2. Đề xuất
1. **Hai tầng bản đồ:** bản đồ lớn (nút) và đồ thị nhỏ trong mỗi nút (địa điểm con có chức năng, quyền vào, NPC). Đi giữa địa điểm con không tốn ngày, chỉ tốn một phần ngày.
2. **Khuôn theo loại nút:**

| Loại nút | Địa điểm con |
|---|---|
| Thôn (T4) | quán, nhà trưởng thôn, bãi ngoài |
| Trấn (T3) | phường thị, huyện nha / phủ, y quán, tiệm rèn, quán trọ, điểm nhận nhiệm vụ, nhà lao |
| Thành (T2) | cơ sở trấn + Trân Bảo Các, Công Pháp Các, trận truyền tống |
| Tông môn (T1/T2) | cổng, nhiệm vụ đường, y đường, tàng kinh, điện chính, nơi tu luyện, khu đệ tử |
| Căn cứ ngầm | cửa vào, lều chính, kho, bãi tập |

3. **Quyền vào theo thân phận:** người ngoài / thành viên / chức vụ (bảng `08`) / thù hận với thế lực chủ.
4. **Đặc thù:** viết tay cho nơi quan trọng (hoàng cung Biện Kinh, Lục Phiến Môn, Thiền Sơn Tự, Hạo Nhạc…), phần còn lại sinh từ khuôn theo seed (như bake sự kiện).
5. **Gắn sự kiện / cơ duyên vào địa điểm con** (ví dụ "Thuế lương nặng" ở huyện nha; điểm nhận nhiệm vụ là nơi nộp vật, giao người).
6. Bước đầu: khuôn thôn / trấn / thành / tông môn rồi gắn vào demo Đại Dực.

## 3. Việc nên làm cùng (đã phát hiện phiên 2026-11-21)
- **Nạp đủ 56 khu Đại Dực vào demo** (hiện demo chỉ có 12 nút có sẵn). 186 khu có tên toàn thế giới (Đại Dực 56, Vân Thủy 40, Tuyết Sơn 20, Sa Đà 18, Vạn Diệp 18, Thiết Lân 17, Đông Doanh 17). **Các khu sinh tự động chưa có đường nối ngoài quan hệ cha–con**: cần bước nối đường (gần nhất, trấn–trấn, nước–nước). Xem `demo/ban_do_tong.html`.
- **Đã bỏ thôn ẩn** (37 §4): xoá `thon_an_uoc`/`thon_an_tong` khỏi dữ liệu và `t144`/`t149`. Còn câu cũ ở `13`, `14`, `18` (đã có ghi chú đầu file), cần viết lại cho sạch.
- Demo đã thêm NPC (48 người, `taoNpc(seed)` tên không trùng), tag tính cách, quan hệ NPC–NPC, tin lan, phản ứng, ẩn thân: xem `56`. **Chưa thử tự động:** lính chặn đường, nhờ giúp, xin lỗi; chưa chụp lại giao diện hộp trò chuyện.
- Giá quà biếu đã chỉnh còn 0,2% giá cơ sở (≈ 50 bạc ở nấc 9), chưa chạy lại để xác nhận.
