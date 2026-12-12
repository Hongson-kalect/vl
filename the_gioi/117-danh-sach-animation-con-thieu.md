# 117 — Danh sách animation còn thiếu (nhân vật xương 2D, 2026-12-10)

Nguồn đối chiếu: `thu_tran_3d/xuong2n/danh_muc.js` với `DONG` đang nạp. Mục A là thiếu thật trong danh mục; mục B là **đề xuất**, chờ duyệt.

## Đang có
- Di chuyển: đi, đi hùng hổ, chạy, tiến/lùi thủ thế, bật xa, bộ pháp lướt, lướt nhanh, đi vòng.
- Phản ứng: né lùi, xoay né, trúng đòn nhẹ, gục ngã, ngã ngửa/sấp, 3 kiểu bật dậy.
- Kiếm: chém vòng, chém lên, bổ, đâm thẳng, đâm ba nhát, đỡ, gạt phản, 6 kiếm pháp, xoay đà chém, bổ kiếm khí, gồng lực trảm.
- Quyền, côn, đao, thương, chùy, đoản, cung: mỗi loại 4 đòn cơ bản (cung gồm bắn), chưa rà lại chất lượng.

## A. Có trong danh mục nhưng chưa dựng (49)
**Chung (3):** trúng đòn mạnh (văng lùi), đứng dậy, rút / cất vũ khí.

**Chiêu theo công pháp (46):**
| Vũ khí | Số | Chiêu |
|---|---|---|
| Kiếm | 2 | Lạc Nhạn Kiếm, Thiên Cơ Kiếm Quyết |
| Quyền | 7 | Thái Tổ Trường Quyền, Thiết Quyền Phá Thạch, Hồng Quyền, Kim Cương Quyền, La Hán Quyền, Phục Hổ Quyền, Bát Cực Quyền |
| Côn | 7 | Mộc Côn Pháp, Hàng Long Côn, Tề Mi Côn, Phục Ma Côn, Hổ Vĩ Côn, Long Tượng Côn, Đại Khai Sơn Côn |
| Đao | 8 | Phách Phong, Bá Đao Trảm, Liễu Diệp, Hổ Hình, Phá Quân, Cuồng Phong, Hoành Đao Lập Mã, Trảm Nhạc |
| Thương | 8 | Hồng Anh, Phá Giáp, Tam Tiêm, Hắc Long, Ngân Xà, Lôi Phong, Bá Vương, Nhất Điểm Hàn Tinh |
| Chùy | 7 | Phá Thạch, Khai Sơn, Liên Hoàn, Chấn Địa, Bát Phong, Kim Cương, Lôi Công |
| Đoản | 7 | Đoản Chủy Cơ Bản, Phán Quan Bút, Phân Thủy Thứ, Thiết Phiến Công, Linh Xà Chủy, Điểm Huyệt Bút, Đoạt Mệnh Chủy |

## B. Chưa có trong danh mục (đề xuất)
**Đợt 1 — trận nào cũng gặp (9):**
1. Loạng choạng / choáng
2. Bị phá thủ (vũ khí bật ra, hở người)
3. Đỡ đòn nặng, trượt lùi
4. Trúng đòn trên không rồi rơi
5. Trọng thương: quỳ một gối thở dốc
6. Dáng đứng khi máu thấp
7. Nhảy lên và đáp đất (tách riêng, dùng ghép đòn)
8. Quay người đổi hướng
9. Phóng ám khí

**Đợt 2 — mở và kết trận (6):** ôm quyền chào, thắng và thu kiếm, đầu hàng, quay lưng bỏ chạy, uống đan dược, ngồi vận công trị thương.

**Đợt 3 — theo vũ khí:** dáng đứng / đi / chạy riêng khi cầm côn, thương, chùy, cung (vũ khí dài, nặng cầm kiểu kiếm sẽ sai); cầm hai tay cho thương, côn, chùy (đã có cơ chế `hai` làm cho kiếm khí, cần chỉnh khoảng nắm).

## Cách làm đề xuất cho 46 chiêu
Không dựng tay từng chiêu. Mỗi vũ khí dựng 3 khuôn (nhẹ nhanh, nặng gồng, liên hoàn), mỗi chiêu = một khuôn + đổi nhịp + hiệu ứng riêng. Khoảng 7 loại × 3 = 21 khuôn thay vì 46 bài. Giao Sonnet dựng theo lô, có một đòn mẫu đã duyệt cho mỗi vũ khí.

## Thứ tự đề xuất
A-Chung (3) → B đợt 1 (9) → khuôn kiếm + đao → B đợt 2 → khuôn các vũ khí còn lại + B đợt 3.
