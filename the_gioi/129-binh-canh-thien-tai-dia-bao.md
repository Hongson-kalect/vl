# 129 — Bình cảnh + thiên tài địa bảo (đột phá cần vật) — ĐÃ CHỐT Q2–Q5 (2026-12-16); luật bình cảnh đã thay bằng `144` (`tu_hanh.js`), từ 2026-12-23 `binh_canh.js` chỉ còn phần NPC tìm vật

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

## 6. ĐÃ CHỐT (người dùng 2026-12-16; số vẫn tạm)
- **Q2 bình cảnh là một DẢI**: ngưỡng bình cảnh của mỗi nấc là một khoảng chỉ số; thiên tài địa bảo phải đưa chỉ số **đi qua dải đó** thì mới đủ điều kiện đột phá. Một món mở được một hoặc nhiều chỉ số (hồ sơ nhiều chỉ số). **Đột phá xong mới luyện tập / chiến đấu để tăng tiếp** (trong dải bình cảnh chỉ vật mới đẩy được; luyện thường không qua dải).
- **Q3 số món mỗi nấc**: tuỳ nấc và tuỳ cấp bậc / phẩm của thiên tài địa bảo dùng (món phẩm cao mở được nhiều hơn, món thấp cần nhiều món).
- **Q4 bảng huyện nha**: người chơi cũng đăng qua NPC ảo tại đó; **phí đăng nhỏ**; đăng kèm **giá ngưỡng**; **thương lượng giá được** (người nhận / người đăng). NPC dùng cùng luật.
- **Q5 nguồn / thay thế**: có món phẩm thấp hơn thay được; có món là **đan dược** → được **thuê, nhờ, tự luyện** (nguyên liệu từ các nguồn đã nêu), **đấu giá**, **được cho**. Nghĩa là mỗi vật đột phá có nhiều đường ra: mua chợ, bảng huyện nha, đấu giá, nhờ / thuê người làm (nghề phụ 127), tự luyện, được cho, tự hái / săn / cướp.
- **Q1 (chưa trả lời)**: dùng nấc 5 làm `N0` tạm, đổi dễ ở `CF`.
- Việc thêm so với bản đề xuất: **đấu giá** và **thương lượng giá** (cần cổng B3 riêng; xếp sau bảng huyện nha, bước N9c+).

## 7. N9d ĐÃ LÀM (2026-12-16): `demo/he/tu_tim.js` (NTT, `?ntt=0` tắt)
- **Hái / săn:** NPC kẹt bình cảnh đi nút tài nguyên trong 3 bước; xác suất theo q·w·độ hiếm; 30 % được 2 món; yêu thú / vật dải cao có rủi ro bị thương.
- **Cướp có chủ đích:** người cách ≤1 bước giữ vật mình cần mà họ không cần; cổng `GV.cuop`, thắng lấy vật, thua bị thương; thành thù + sổ sự `cuop_vat`.
- **Đấu giá:** vật dư từ mức ít gặp trở lên gửi bán; tháng sau người kẹt trong 6 bước + người chơi ra giá; trúng trả giá thứ hai + 1; người bán nhận 95 %.
- **Nhờ luyện:** 2 dược liệu dải d + thầy lang / dược sư cùng nút + 40 % giá đan (chuyển cho thầy). NPC ưu tiên luyện trước khi mua.
- **Người chơi** (tab Đạo tu): hái / săn ở nút đang đứng (30 tinh lực), ra giá đấu giá, nhờ luyện.
- **Đo:** 3 hạt × 24 tháng: hái 78, săn 40, bị thương 85, đấu giá 5 lô, luyện 1, cướp 0–1. Đột phá 1 hạt × 36 tháng 142 (có) / 136 (không): tác dụng nhỏ.
- **Chưa:** NPC đi hái không tốn thời gian tu (chỉ rủi ro); không di chuyển thật tới nút; tổ đội đi săn; yêu thú đánh theo trận.
