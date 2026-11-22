# Địa điểm đặc thù bậc 2 — 2026-11-21

> **[ĐỀ XUẤT, chưa duyệt].** Sinh/kiểm bằng `tools/anh/t185_dia_diem_bac2.py`; dữ liệu `du_lieu/dia_diem_bac2.json`, đã gộp vào `dia_diem_khu.json` (`nguon` = `dac_thu2` hoặc `linh_vuc`). Nối tiếp 61 (bậc 1); form khuôn (59) không đổi.

## 1. Phần A — viết tay 24 khu còn lại (67 địa điểm)
Hắc Phong Trại, Hà Bình Lò Đúc Thẩm Gia, Thạch Hành Sơn Mặc Lũy, Tùng Trung Sơn Môn, Vạn Bảo Thương Hội, Giang Nam Kiếm Tông, Bích Ba Đảo, Hắc Thủy Thủy Phỉ Trại, Cô Lam–Bích Hồ, Thiết Mộc Gia Bảo, Lang Đồ Đằng Thần Điện, Huyết Lang Ám Đao Doanh, Kim Sa Gia Tộc, Sa Mạc Bão Cát Hắc Thị, Tây Cương Hỏa Diệm Lũy, Băng Phách Cung, Băng Phong Cổ Huyệt, Thiên Lôn Tuyết Lĩnh, Cực Bắc Hàn Nguyên, Linh Nhĩ Tộc Thụ Trang, Đầm Lầy Tử Vong, Tùng Sinh Kiếm Đạo Quán, Hải Du San Hô Thủy Trại, Tuyệt Đỉnh Vân Tiêu. Mỗi khu 2–3 địa điểm gắn thế lực chủ; NPC quầy **tự lấy chức vụ thật** của thế lực theo vai trò (chi huy, giáo học, chế tác, chấp pháp...). Một số điểm ẩn: Cổng ẩn thế (Băng Phách), Trận bia lang (Lang Đồ Đằng), Đảo giữa Bích Hồ, Cực đỉnh Vân Tiêu.

## 2. Phần B — sinh theo lĩnh vực thế lực chủ (50 địa điểm / 50 khu)
Cho các khu thành, trấn, tông môn, thế gia, căn cứ chưa viết tay (không áp cho thôn, trung tâm). Mỗi khu tối đa 2 địa điểm khác lĩnh vực, theo thế lực chủ của khu (tầng cao trước). 24 mẫu theo lĩnh vực (võ đường kiếm, lò đan lớn, chuồng thú, hầm hàng lậu, kho tiêu, lò đúc, xưởng cơ quan, trang viện hào tộc...). **Tên gắn thêm thế lực chủ.** Thực tế sinh ra dùng 10/24 lĩnh vực (kiếm đạo 18, hào tộc 12, lò đúc 4, tiêu cục 4, ...), vì thế lực chủ ở khu nhỏ phần lớn thuộc vài lĩnh vực đó.

## 3. Tổng sau bậc 2
Địa điểm trong dữ liệu khu: khuôn 2205, đặc thù bậc 1 72, bậc 2 viết tay 67, bậc 2 theo lĩnh vực 50. Kiểm tra tự động 5/5 PASS (id duy nhất, nối/quyền/hiển thị hợp lệ, chức vụ và thế lực có thật, đủ 24 khu, mỗi khu B ≤ 2).

## 4. Chờ chốt
1. Tên 24 khu viết tay và 24 mẫu lĩnh vực là đề xuất.
2. Phần B mới là mẫu chung; muốn sâu hơn thì cần viết tay thêm cho các thế lực C2 nổi bật (Khất Hành Bang, Bích Hồ Vấn Kiếm Các, Thiết Mộc Hãn Tộc...).
3. Thôn và khu T4 chưa có địa điểm đặc thù (chỉ nhà trưởng thôn, bãi ngoài...), theo ý tránh quá nhiều điểm nhỏ.
4. Còn chung với 61: chưa gắn NPC cụ thể vào quầy, chưa hiện trong demo, quyền vào chi tiết theo cấp chức vụ chưa làm.
