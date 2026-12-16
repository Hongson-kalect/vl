# 129 — Bình cảnh + thiên tài địa bảo (đột phá cần vật) — BÀN CƠ CHẾ, CHƯA CODE

> Người dùng 2026-12-16: "từ bậc n các nấc đều cần thiên tài địa bảo để tăng chỉ số (bình cảnh), dùng xong mới tăng tiếp và đủ điều kiện đột phá; không cố định 1 thiên tài địa bảo cho 1 chỉ số, để đa dạng hướng phát triển." Nguồn của NPC: mua / giao dịch NPC; **đăng tìm ở bảng huyện nha**, có người nhận thì nhận thông báo giao dịch; hoặc tự hái, đánh yêu thú, cướp. Người chơi và NPC cùng một luật.
> Nối: the_gioi/105 §0.4, 0.12–0.13 (ngưỡng đầy F(n), parabol, +30 %), 35 §1.2 (12 thiên tài địa bảo NL-T001…T012), 34, 126 N9a, 128 C4. Việc N9a cũ (giá + kho) là nền của bước này.

## 1. Hiểu lại (để người dùng sửa nếu sai)
- **Bình cảnh** = chỉ số gốc chạm trần cảnh giới (`F(n)` + tối đa 30 % khoảng tới cảnh giới mới, 105 §0.13). Từ nấc `N0` trở lên, luyện tới trần thì **không tăng nữa** (không chỉ chậm).
- **Thiên tài địa bảo (TTĐB)** dùng xong = **mở trần** cho một số chỉ số (cộng điểm / nâng trần) → luyện tiếp được → đủ điều kiện chỉ số đột phá. Một món TTĐB có **hồ sơ nhiều chỉ số** (vd Hỏa Tinh Chi: STR+, VIT+, một phần SPR), nên cùng nấc có nhiều món khác nhau → chọn món theo chỉ số mình muốn bù (hướng phát triển).
- Vật hỗ trợ cũ (đan cộng tỉ lệ, 28 món) giữ nguyên là phần phụ; TTĐB là **điều kiện cứng**, không phải cộng %.

## 2. Đề xuất cơ chế (tạm, chờ duyệt)
1. **Từ nấc `N0` (đề xuất 5, Nội Tức)**: mỗi lần chạm trần, cần **1 món TTĐB hợp dải** (`nac_tu..nac_den` trong `nguyen_lieu`/`vat_pham`) để mở bình cảnh nấc đó. Một nấc một lần (hoặc một lần mỗi chỉ số kẹt? — Q3).
2. **Hồ sơ món**: `{ma, he:{STR:a,AGI:b,VIT:c,END:d,PER:e,SPR:f}}`, tổng điểm ≈ cố định theo dải (món hiếm: tổng cao hơn / dồn một chỉ số; món thường: trải đều). Sinh ra từ `nguyen_to` + màu có sẵn, **không thêm loại vật mới**.
3. **Chọn món (NPC)**: nhu cầu = chỉ số kẹt nhiều nhất (thiếu gì để tới `F(n)`) × hồ sơ món × giá → mua / đặt tìm món khớp nhất mua nổi; người chơi tự chọn.
4. **Nguồn** (không thêm hệ mới, dùng cái có): (a) **chợ** `noi_ban` (kho hữu hạn theo nút, giá theo độ hiếm — chính là N9a), (b) **bảng huyện nha** `S.bang` (mới, nhỏ): người cần đăng `{vat, giá, hạn, người đăng}`; người có vật / đi được nhận thì giao, kết quả báo cả hai bên (tin người liên quan), tiền chuyển (không sinh bạc), quá hạn thì rút; (c) **tự hái / săn yêu thú / bí cảnh / cơ duyên** (bước dùng được: lấy từ N8, tìm vật theo `moi_truong`), (d) **cướp** (TDO + cổng lợi/hại).
5. **Cổng B3 cho hành động mới**: "đăng bảng huyện" (nguyên nhân: thiếu vật + đủ bạc / "nhận bảng": có vật hoặc hái được + khả thi → lợi ≥ giá); hệ quả: bạc chuyển, thất hứa → tiếng xấu + hậu quả (HQ); tin chỉ cho người đăng + người nhận + nha môn.

## 3. Rủi ro đã thấy (cần đo trước khi chốt số)
- **K7 tốc độ nấc**: nếu NPC vô hạn mua → không đổi; bắt buộc có **kho hữu hạn + giá** (N9a) thì mới chậm lại; người xuất thân tệ (2026-12-03) cần nguồn riêng (nhận bảng, nhiệm vụ, Thiên Cơ dẫn).
- Chết đói / sụp dân số nếu giá quá cao (Q5 chốt: có chết đói) → đo.
- Người chơi và NPC cùng luật nhưng NPC có `p.k` (thế lực) → vật phát qua thế lực? (đừng cho miễn phí như "hộ pháp" cũ).
- Đụng `boDk` (NPC bỏ điều kiện nấc): phải bỏ `boDk` cho nấc ≥ `N0`.

## 4. Câu hỏi còn mở (cần người dùng)
- **Q1** `N0` = nấc 5 hay nấc khác? Nấc 1–4 giữ chỉ số / hành vi thuần?
- **Q2** TTĐB là điều kiện **mở khoá để luyện tiếp** (đúng ý bạn: dùng xong mới tăng tiếp) — một món đủ cho cả nấc, hay mỗi chỉ số kẹt cần món riêng (nhiều món / nấc)?
- **Q3** Số món mỗi nấc: 1 (đơn giản) hay 1–3 (tăng theo đại cảnh giới)?
- **Q4** Bảng huyện nha: chỉ NPC–NPC + người chơi đọc được / nhận (hiện chưa có giao diện), hay cả người chơi đăng? Phí đăng cho nha môn (thuế thấp, Q5)?
- **Q5** Món dải thấp (nấc 3–4) mua ở chợ được; dải 5 (kì trân, `Bán từ —`) chỉ có từ bí cảnh / cơ duyên / săn — đúng ý bạn?

## 5. Bước đề xuất sau khi chốt (mỗi bước đo K7)
N9a giá + kho + chợ NPC (không đổi luật đột phá) → N9b hồ sơ TTĐB + bình cảnh (người chơi trước, NPC `boDk=false` từ `N0`) → N9c bảng huyện nha + giao dịch → N9d tự đi kiếm (hái / săn / cướp) → N9e cho đồ / hộ pháp thật.
