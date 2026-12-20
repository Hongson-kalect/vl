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

## 3. Đề xuất: mỗi đại cảnh giới là một chương

Mỗi chương có **một việc tu chính mới**, **một tài nguyên mới**, và một cách qua cửa riêng.

| Chương (nấc) | Việc tu chính | Cái mới | Cửa sang chương sau |
|---|---|---|---|
| Phàm Phu (1) | lao động, học quyền | võ kĩ đầu tiên | chỉ số (ngắn, làm quen) |
| Ngoại Luyện (2–4) | rèn thân: chịu đòn, ngâm thuốc, việc nặng | ám thương, dược dục, binh khí sắt | tìm thầy truyền tâm pháp |
| Nội Tức (5–7) | tĩnh toạ, **chọn tâm pháp theo ngũ hành**, tìm nơi tu hợp hành | nội lực, sinh khắc, tẩu hoả, bình cảnh | khí đầy tại nơi hợp hành, có đan hoặc người hộ pháp |
| Thông Mạch (8–11) | **thông mạch: mỗi nấc chọn một mạch**, mỗi mạch một lợi riêng | Chu Thiên, Linh Giác, tắc nghẽn | xung Nhâm Đốc: cần vật hiếm và hộ pháp |
| Hoá Kình (12–15) | thực chiến, quan chiến, chỉ điểm người khác | kình lực, Uy Áp, công pháp mới | thắng thiên kiêu |
| Đại Tông Sư (16–18) | bế quan dài, luận đạo, truyền đồ, giữ tông môn | võ ý, dung hợp công pháp | cơ duyên lớn (bí cảnh, đại hội) |
| Cực Cảnh (19) | đại cục | mục tiêu cuối | — |

**Chống lặp**
- Tiểu cảnh giới: lên nấc được **chọn 1 trong 2–3 lợi** (ví dụ da dày, hồi nhanh, gánh nặng), để hai người cùng nấc khác nhau.
- Mỗi nấc một **việc đúng đạo** riêng theo dữ liệu đang có; làm đủ thì nhanh hơn rõ, không bắt buộc.
- Càng cao càng ít bấm: bế quan nhiều tháng một lần, việc chính chuyển sang tìm vật, tìm người.
- NPC đi cùng khung, gộp theo tháng.

**Công pháp:** bổ sung bộ bắt đầu ở nấc 12 và 16 (ít mục, hiếm, gắn thế lực và cơ duyên); Cực Cảnh không thêm bộ, chỉ dung hợp.

## 3b. Sửa theo người dùng (2026-12-20): cơ bản đồng ý

Ý người dùng: chiến đấu có ở mọi cảnh giới nên không phải nét riêng của Hoá Kình; ngâm thuốc, đánh mộc nhân thì quá nhàm.

**Đề xuất:** chiến đấu là sợi chung, không tính là đặc trưng của chương nào. Mỗi chương phải có một **lựa chọn được mất**, một **rủi ro** và **người hoặc nơi** dính vào; ngâm thuốc, mộc nhân chỉ là việc nền.

| Chương | Việc chính (thay §3) | Lựa chọn | Rủi ro |
|---|---|---|---|
| Ngoại Luyện | rèn thân bằng việc thật: săn thú, áp tiêu, gánh đá ở bến, lên đài kiếm tiền; tự kiếm dược về ngâm | rèn phần nào (quyền cốt, chân, da thịt), đẩy quá sức hay không | ám thương, phải nhờ y sư |
| Hoá Kình | biến võ công thành của riêng: rèn binh khí bản mệnh, du hành ngộ ý cảnh (thác, bão biển, sa mạc), dung hợp hai công pháp | chọn ý cảnh, bỏ công pháp nào để dung hợp | dung hỏng thì mất tầng, nội thương |
| Đại Tông Sư | khai tông lập phái, truyền đồ, luận đạo | truyền gì, giữ gì | đồ đệ phản, thế lực khác dòm ngó |

Dung hợp công pháp chuyển từ Đại Tông Sư xuống Hoá Kình.

## 4. Cần chốt
1. (đã đồng ý cơ bản khung §3)
2. Tiểu cảnh giới có cho chọn lợi (cơ chế mới)?
3. Thông Mạch chơi bằng cách chọn mạch (cơ chế mới)?
4. Người chơi nên mất bao lâu (tháng trong game) để tới Cực Cảnh?
