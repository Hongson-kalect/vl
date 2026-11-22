# Địa điểm đặc thù viết tay (bậc 1) — 2026-11-21

> **[ĐỀ XUẤT, chưa duyệt].** Sinh/kiểm bằng `tools/anh/t184_dia_diem_dac_thu.py`. Dữ liệu: `du_lieu/dia_diem_dac_thu.json` (nguồn viết tay) và đã **gộp vào** `du_lieu/dia_diem_khu.json` (id `dt:<mã>`, `nguon:"dac_thu"`, khu có cờ `dac_thu`). Đúng ý bạn: địa điểm đặc thù **bổ sung vào form khuôn** (59), không đổi form.

## 1. Phạm vi
15 khu, **72 địa điểm**: 7 kinh đô C0 (Dực Kinh, Vân Lăng, Long Thành, Sa Lạc, Bạch Đài, Thanh Diệp, Bồng Lai), Ngân Hình Môn Tổng Nha, Hạo Nhạc Kiếm Phái, Thiền Sơn Tự, Vạn Phật Tự, Hỏa Ma Tông, Vạn Độc Giáo, Vô Ảnh Các, Khuyết Môn Tử Vong Cốc. Bậc 2 (phần còn lại sinh theo lĩnh vực thế lực) chưa làm.

## 2. Mỗi địa điểm có
`id`, tên, nhóm (dịch vụ / chính quyền / thế lực nội bộ / tu luyện / chế tác / di chuyển / hoang dã), chức năng, **NPC đứng quầy = chức vụ có thật** trong `chuc_vu_the_luc.json` (kèm mã thế lực), **quyền vào**, **hiển thị ban đầu** (`cong_khai` / `lo_khoa` / `an`; sự kiện đổi theo giai đoạn, doc 60), giờ đi từ nơi nối, cạnh phụ (đường tắt).

## 3. Tóm tắt theo khu
| Khu | Địa điểm đặc thù (mở sẵn ● / khoá ◐ / ẩn ○) |
|---|---|
| Dực Kinh | Phủ Đô Đốc Huyền Ảnh Vệ ●, Nội Các ●, Chiếu Ngục ●, Tiền trang Khang Lạc ●, Hoàng cung ◐, Phủ Thái Tử ◐, Vương phủ ◐, Địa đạo dưới hoàng thành ○ |
| Ngân Hình Môn | Đại sảnh Bộ Đầu ●, Phòng Thần Bộ ●, Kho hồ sơ truy nã ●, Nhà lao ● |
| Vân Lăng | Sảnh Hội Đồng ●, Hải quan ●, Doanh Thủy Quân ●, Thương Pháp Viện ●, Kho Bạc ◐ |
| Long Thành | Lều Hội Đồng Tù Trưởng ●, Doanh Kỵ Binh ●, Chợ ngựa ●, Vương Đình ◐ |
| Sa Lạc | Viện Thủy Lệnh ●, Phủ Tổng Quản Thương Lộ ●, Hội Kỵ Mã ●, Phủ Sa Hoàng ◐ |
| Bạch Đài | Viện Tăng Già ●, Giới Luật Viện ●, Doanh Kim Cương ●, Viện cúng dường ●, Điện Hoạt Phật ◐ |
| Thanh Diệp | Trường họp Tù Trưởng ●, Viện Vu Y ●, Doanh Tượng Binh ●, Chợ muối và độc thảo ●, Đàn Đại Vu Sư ◐ |
| Bồng Lai | Doanh Võ Sĩ ●, Viện Gia Lão ●, Huyền Phủ ◐, Thế Ám Nhẫn ○ |
| Hạo Nhạc | Kiếm Trủng ●, Luận Kiếm Đài ●, Truyền Công Đường ●, Huyền Cực Quán ◐ |
| Thiền Sơn Tự / Vạn Phật Tự | Đạt Ma Viện, Giới Luật Viện, La Hán Đường, Bát Nhã Đường, Tri Khách Điện (chung form Phật môn); Thiền Sơn thêm Tháp Lâm ○; Vạn Phật thêm Thánh địa hành hương ●, Điểm liên lạc Băng Phách Cung ◐ |
| Hỏa Ma Tông | Miệng núi lửa tế lễ ●, Động hỏa luyện ●, Cổ Trùng Viện ●, Điện Thánh Nữ ◐ |
| Vạn Độc Giáo | Độc trì ●, Cổ Trùng Viện ●, Vu Y đường ●, Thú Vương Điện ◐ |
| Vô Ảnh Các | Quầy mua bán tin ●, Đấu giá đêm ◐, Bảng nhiệm vụ ngầm ◐, Lối thoát bí mật ○ |
| Khuyết Môn | Khuyết Môn Quan ●, Doanh biên phòng ●, Bãi chiến trường cổ ●, Huyết Quan ○ |

## 4. Kiểm tra tự động (5/5 PASS)
id duy nhất; mọi nối/quyền vào/hiển thị hợp lệ; **mọi NPC quầy = chức vụ có thật** của thế lực đó; thế lực của quầy đều đã có văn phòng tại khu; đủ 15 khu.

## 5. Chờ chốt / lưu ý
1. **Hai Phật môn dùng chung form** (5 địa điểm theo 5 chức vụ cấp 3-4) để cùng phong cách; nếu muốn Vạn Phật khác Thiền Sơn thì thêm địa điểm riêng.
2. **Tên địa điểm là đề xuất** (Kiếm Trủng, Tháp Lâm, Huyết Quan, Thế Ám Nhẫn...), cần duyệt.
3. **Hạo Nhạc** đang chứa cả Huyền Cực Tông (C2-01) theo dữ liệu nút; mình thêm Huyền Cực Quán thay vì tách nút. Cần xác nhận.
4. Chưa gắn NPC cụ thể vào chức vụ, chưa mô tả quyền vào chi tiết theo cấp chức vụ (08), chưa hiện trong demo.
5. Bậc 2 (còn ~24 khu đặc thù + phần sinh theo lĩnh vực) làm tiếp sau.
