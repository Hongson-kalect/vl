# 142 — Khung tu luyện 19 nấc: hiện trạng và đề xuất (2026-12-20)

> **[ĐỀ XUẤT, chờ duyệt; chưa code]** Người dùng cần: nấc, mức tăng, điều kiện đột phá, công pháp theo nấc, không lặp nhàm, cái mới ở mỗi nấc. Chưa bận chỉ số và chiến đấu. Nối `105`, `129`, `140`.

## 1. Hiện trạng

**Mức tăng mỗi nấc:** ngưỡng chỉ số gốc ×1,10 (tiểu) / ×1,25 (đại); chỉ số chiến đấu ×1,2 / ×1,6; tu vi cần tăng khoảng ×2,1. `105` ước 45–60 tháng tới Cực Cảnh nếu chỉ tính chỉ số (chưa đo lại cả tu vi).

**Điều kiện đột phá:** mọi nấc = tu vi đầy + chỉ số cổng đầy + không thương. Từ nấc đích 5 thêm bình cảnh (vật hiếm). Bước sang đại cảnh giới thêm:

| Sang | Công pháp | Tư chất | Giao đấu |
|---|---|---|---|
| 5 Nội Tức | có tâm pháp | ≥ 20 | — |
| 8 Thông Mạch | tâm pháp ≥ nửa tầng | ≥ 28 | thắng 3 người cùng nấc |
| 12 Hoá Kình | 1 võ kĩ đại thành | ≥ 38 | thắng 1 thiên kiêu |
| 16 Đại Tông Sư | 2 võ kĩ đại thành | ≥ 52 | thắng 1 thiên kiêu |
| 19 Cực Cảnh | 1 bộ cực phẩm viên mãn | ≥ 68 | thắng 3 thiên kiêu |

**Công pháp mở theo nấc bắt đầu (488 mục):**

| Nấc bắt đầu | 1–4 | 5–7 | 8–11 | 12–19 |
|---|---|---|---|---|
| Tâm pháp | 45 | 37 | 59 | **0** |
| Kĩ năng | 51 | 73 | 64 | **0** |
| Võ kĩ | 50 | 59 | 50 | **0** |

**Cái mới theo đại cảnh giới (`he/mo_khoa.js`):** thêm ô vận; nội lực và tương sinh tương khắc (5); Chu Thiên, Linh Giác, tắc nghẽn (8); kình lực (12); võ ý (16). Uy Áp, điều tức, dung hợp, Cảm Thiên còn ghi "sắp có".

## 2. Vấn đề

1. **Lặp.** 12 lần lên tiểu cảnh giới làm cùng một vòng: luyện chỉ số, tích tu vi, bấm đột phá. Mỗi nấc có ghi việc riêng (`dieu_kien_dot_pha`) nhưng từ `105` chỉ còn là thưởng tu vi ×1,2.
2. **Nửa trên trống.** Không có công pháp mới nào từ nấc 12; chỉ nâng tầng bộ cũ.
3. **Cái mới ít ở tiểu cảnh giới** và thưa dần ở trên.
4. **Điều kiện đại cảnh giới cùng một khuôn** (công pháp + tư chất + đánh thắng), chỉ to dần.

## 3. Khung sửa theo người dùng (2026-12-20)

**Ý người dùng:** tu luyện không áp chiến đấu vào; chiến đấu tự sinh ra từ tranh chấp giang hồ và đường đi kiếm tài nguyên. Khai tông lập phái không thuộc tu luyện. Mỗi nấc luyện thuần chỉ tới **bình cảnh** tuỳ tư chất; chưa đủ ngưỡng đột phá thì cần thiên tài địa bảo.

### 3.1 Vòng tu luyện

1. Mỗi chỉ số có **ngưỡng đột phá** F(nấc).
2. Luyện thuần chỉ lên tới **bình cảnh** = F × hệ số theo tư chất. Tư chất tốt thì bình cảnh ≥ ngưỡng, không cần vật.
3. Thiếu thì dùng **thiên tài địa bảo**: mỗi loại tăng 1–3 chỉ số, vượt được bình cảnh; dùng lại cùng loại thì giảm dần và có số lần tối đa; vật có dải cảnh giới.
4. Đủ chỉ số cổng + tu vi thì đột phá.

Kiếm vật ở đâu (hái, săn, mua, đổi, cướp, cơ duyên) thuộc phần Thế giới; đánh nhau xảy ra ở đó.

### 3.2 Nét riêng từng đại cảnh giới

| Chương (nấc) | Tu cái gì | Lựa chọn | Rủi ro |
|---|---|---|---|
| Phàm Phu (1) | làm quen thân thể | — | — |
| Ngoại Luyện (2–4) | rèn thân | rèn phần nào, có ép quá sức không | ám thương |
| Nội Tức (5–7) | cảm khí, chọn tâm pháp ngũ hành, nơi tu hợp hành | hành nào làm gốc | tẩu hoả |
| Thông Mạch (8–11) | thông từng mạch | mạch nào trước | tắc nghẽn |
| Hoá Kình (12–15) | ngộ ý cảnh, dung hợp công pháp | theo ý cảnh nào, bỏ bộ nào để dung | dung hỏng, nội thương |
| Đại Tông Sư (16–18) | ngũ hành quy nguyên, giữ đạo tâm | nuôi đủ năm hành hay đẩy một hành | tâm ma |
| Cực Cảnh (19) | viên mãn cả sáu chỉ số | — | — |

Tiểu cảnh giới lên được chọn 1 trong 2–3 lợi.

**Công pháp:** bổ sung ít bộ hiếm bắt đầu ở nấc 12 và 16.

### 3.3 So với code đang chạy

| Đang chạy | Theo ý mới |
|---|---|
| Đại đột phá đòi thắng giao đấu (`105` §5b, `dot_pha.js`) | bỏ |
| Bình cảnh chỉ từ nấc 5, cố định 85 % (`129`, `binh_canh.js`) | mọi nấc, theo tư chất từng người |
| Vật hiếm chỉ góp điểm mở bình cảnh | tăng thẳng chỉ số |
| Đan có kháng và liều (`130`) | thêm giảm dần, số lần tối đa cho thiên tài địa bảo |

## 4. Cần chốt
1. Bỏ điều kiện đánh thắng ở đại đột phá (trái chốt `105` §0.19)?
2. Tư chất nào quyết bình cảnh? Đề xuất: căn cốt cho sức mạnh, thân pháp, thể chất, bền bỉ; ngộ tính cho cảm giác, tinh thần.
3. Người chơi mất bao lâu tới Cực Cảnh?
