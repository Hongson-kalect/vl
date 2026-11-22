# Hướng hình chiến đấu: 1 pose mỗi loại cầm + hiệu ứng (chốt hướng 2026-11-21, làm tiếp ngày mai)

> Thay thế hướng "vẽ nhiều tư thế đánh" (doc 72, 73). Lý do: AI vẽ động tác hay lỗi (hai kiếm, nhầm tay trái phải, kiếm bị cắt, lệch hướng đâm), tốn seed và chọn lọc.

## Hướng mới (người dùng đề xuất, đã đồng ý về nguyên tắc)
- **Mỗi loại cầm chỉ cần 1 pose chiến đấu** (dáng tạo dáng với vũ khí). Hoạt động do game dựng bằng hiệu ứng:
  - Tấn công: lao tới (tween), vũ khí lớp riêng xoay/đâm quanh điểm cầm, vệt chém + gió làm FX.
  - Trúng đòn: giật lùi hoặc rung, nháy trắng một khung.
  - Phòng ngự: dịch ra sau nhẹ, ánh phản chiếu/vòng sáng. Né: trượt nghiêng + bóng mờ.
  - Bị đánh bại: nẩy nẩy nháy nháy rồi biến mất (kiểu Mario). Bỏ chạy: cùng pose, tween ra khỏi màn hình.
- Số ảnh: chiến đấu 7 loại cầm (tay không, kiếm, đao, thương, chủy thủ, búa, cung) x 2 giới = 14; bản đồ (đứng, đi 1, đi 2, nói chuyện, làm việc) x 2 giới = 10; tổng ~24 ảnh (thay vì 58 tư thế).
- Tay trái/phải không còn quan trọng: lật ngang thoải mái (facing right mặc định, left = mirror). Vũ khí nên là **lớp riêng** gắn vào điểm cầm (nắm tay không vũ khí + neo).

## Việc cần chốt/làm ngày mai
1. **Pose chiến đấu là dáng sẵn sàng** (chân khuỵu thấp, 3/4, vũ khí cầm hờ trước người) hay **dùng luôn pose tấn công đã chốt** (đâm kiếm, đấm) và vẽ tiếp các loại còn lại theo kiểu đó? (Tôi đề xuất dáng sẵn sàng.)
2. Vũ khí lớp riêng: vẽ nắm tay không vũ khí, hay vẽ cầm vũ khí rồi inpaint xoá + đo điểm cầm tự động.
3. Vẽ pose chiến đấu 7 loại cầm x 2 giới (5 seed mỗi pose, người dùng chọn) bằng t217/t218.
4. Bộ bản đồ (đứng, đi 1, đi 2, nói chuyện, làm việc), đo neo; tab Info; inpaint 17 kiểu qua hàng đợi Redis (Docker).
5. Nối FX trong game (`game/battle.js`): lao tới, rung, nháy, biến mất.

## Đã có (giữ)
- Base: mặt trống (faceless), seed 102, L2 (loang vừa), 8 bước; chọn nam và nữ. Kích thước vẽ 512x768 (đứng), 768x512 (ngang).
- Đã chốt: tay_khong dung_im (seed 102), tay_khong tan_cong (v4b seed 31), kiem tan_cong (quay phải v5 seed 70; quay trái v6 seed 75 lật ngang). File ở `tools/anh/figure_lib/hinh_dong_l2/chot/`, ghi trong `chon.json`.
- Script: t214 (bộ tay không), t215 (5 seed gốc), t216 (thử mặt đổ bóng, không dùng), t217 (5 seed một tư thế, tag lô v1...), t218 (10 seed + hàm mirror_anh), t212 (mức loang), t213 (thử prompt Gemini), t209/t210 (hậu kỳ, ID HD.*, manifest, tab Info).
- Bài học prompt: tả hình dáng + cách nắm tay; không viết "red irises" (mất faceless); không phủ định vũ khí nhiều lần; AI không phân biệt trái phải nên lật ngang; ảnh ngang 768x512 cho tư thế dang rộng; cùng seed khác khung là ảnh khác.
