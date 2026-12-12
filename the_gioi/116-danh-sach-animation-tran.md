# Danh sách animation cho nhân vật trận (đề xuất, 2026-12-08)

Nguồn: `du_lieu/ky_nang_pho_bien.json` (52 võ kĩ, 7 nhóm binh khí). Bản thử: `thu_tran_3d/` (nhân vật xương nhìn ngang).
Trạng thái: ✅ đã có bản thử · ◐ có nhưng cần sửa / duyệt · ☐ chưa làm. Số lượng và cách chia là đề xuất, chưa chốt.

## 0. Vũ khí: 8 nhóm (chốt 2026-12-08: thêm cung)
quyền, côn (gậy), kiếm, đao, thương, chùy, đoản (chủy, bút, quạt), **cung**. Cung chưa có võ kĩ trong dữ liệu kĩ năng, mới có thế và đòn cơ bản.
Danh mục chỉnh được ngay trên web: `thu_tran_3d/xuong2.html?ngang` → "📋 Danh mục" (`xuong2n/danh_muc.js`).

## 1. Dùng chung mọi vũ khí (chân và thân giống nhau, chỉ khác tay cầm)
| Động tác | Trạng thái |
|---|---|
| Đứng nghỉ | ✅ |
| Đi (thường, hùng hổ) | ✅ |
| Chạy | ✅ |
| Tiến / lùi thủ thế | ✅ |
| Bật xa tới / lui | ◐ chờ duyệt |
| Bộ pháp lướt tới / lui | ◐ người dùng định làm xa hơn |
| Né lùi | ✅ |
| Trúng đòn nhẹ | ✅ |
| Trúng đòn mạnh (văng lùi) | ☐ |
| Gục ngã | ✅ |
| Đứng dậy | ☐ |
| Vận khí | ✅ |
| Rút / cất vũ khí | ☐ |
| Đá | ✅ |

## 2. Theo từng vũ khí
Mỗi nhóm một bộ tối thiểu: thế thủ · đòn nhanh · đòn mạnh · đòn đặc trưng · đỡ · 2–3 **chiêu mẫu**.
Võ kĩ không vẽ riêng từng cái: nhiều tên dùng chung một chiêu mẫu, khác màu và hiệu ứng.

| Nhóm (số võ kĩ) | Thế thủ | Đòn nhanh | Đòn mạnh | Đặc trưng | Đỡ | Chiêu mẫu gợi ý |
|---|---|---|---|---|---|---|
| Kiếm (8) | ✅ | ✅ chém vòng | ✅ bổ, phi thân trảm | ✅ đâm | ✅ | ◐ đâm liên hoàn, lao đâm, bay chém, xoay |
| Quyền (7) | ◐ | ◐ đấm nhanh | ◐ đấm dồn lực | ◐ chưởng | ◐ đỡ tay | ☐ liên quyền, xông vai, quật |
| Côn (7) | ◐ | ◐ điểm côn | ◐ bổ côn | ◐ quét chân | ◐ đỡ | ☐ múa côn (xoay), chống côn đá, quét vòng |
| Đao (8) | ◐ | ◐ chém xéo | ◐ bổ đao | ◐ chém ngược | ◐ đỡ | ☐ liên trảm, kéo đao, xoay chém |
| Thương (8) | ◐ | ◐ đâm ngắn | ◐ đâm lao | ◐ quét cán | ◐ đỡ | ☐ đâm liên hoàn, hồi mã thương, nhảy đâm |
| Chùy (7) | ◐ | ◐ vung ngang | ◐ giáng đầu | ◐ hất lên | ◐ đỡ | ☐ liên hoàn chùy, nện đất, xoay vung |
| Đoản (7) | ◐ | ◐ đâm nhanh | ◐ lao áp sát | ◐ điểm huyệt | ◐ đỡ | ☐ liên thích, lách sau lưng, phi đao |
| Cung (0) | ◐ | ◐ bắn nhanh | ◐ bắn thường | ◐ bật lui bắn | ◐ đỡ | ☐ chưa có võ kĩ |

◐ = có bản nền trong `thu_tran_3d/xuong2n/vu_khi.js` (2026-12-08), chờ người dùng chỉnh. Hình vũ khí vẽ tạm bằng code; cung chưa vẽ dây co và mũi tên.

## 3. Hình vẽ còn thiếu (trước khi làm nhóm mới)
- Vũ khí lớp riêng: côn, đao, thương, chùy, chủy, bút, quạt, cung và tên (dây cung phải co được).
- Tay cầm hai tay (côn, thương, chùy): bàn tay thứ hai bám cán.
- Bàn tay chưởng / chỉ (quyền, điểm huyệt).
- Mặt trước / sau, chân xoay cho nhân vật thứ hai.

## 4. Thứ tự đề xuất
1. Chốt xong kiếm (nhịp, hiệu ứng, chân xoay).
2. Quyền (không cần vẽ vũ khí).
3. Đao (dùng lại nhiều từ kiếm).
4. Thương → côn (hai tay).
5. Chùy, đoản.
