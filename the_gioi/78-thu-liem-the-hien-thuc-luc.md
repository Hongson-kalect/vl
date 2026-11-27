# Thu liễm và thể hiện thực lực — đề xuất cơ chế (2026-11-27)

> **Trạng thái: ĐÃ DUYỆT L1–L7 (2026-11-27), đã code** (`demo/he/chu_y.js` CY.CF.thu/tuThu/nghiChe/lo, CY.loNac, CY.lo; `he/truy_sat.js` lv theo cảnh giới thể hiện, chuỗi 3 đợt; `demo.js` + `he/sinh_hoat.js` công theo cảnh giới thể hiện). Số đều tạm. Câu mở §5 lấy mặc định: L1 = 0,8; L4 trần 60; bản sao mô phỏng thu liễm theo cài đặt thật (S.the_hien nằm trong S).
> Nguồn: A#45–48 (`thiet-ke.md` Vòng 45: 4 mức thể hiện, cảnh giới thể hiện chỉ tăng, lộ thực lực, buff bạc 30/60/100%, tiêu hao ×0,8/×1,1), 33 §6 + 34 §6 (thu liễm trong trận: không dùng toàn lực, không dùng đan hiếm nếu không sinh tử), 26 §(thế lực: thu liễm là một lựa chọn khi bị truy), KE-HOACH-AP-THIET-KE G5.5 đo + G6.1.
> Chốt người dùng 2026-11-27: bị săn khi dùng hệ thống tu luyện quá đà **là hệ quả có chủ ý**, không giảm quá mạnh; có thể giảm chênh lệch cảnh giới hoặc số đợt thích khách. Công pháp gây chú ý ít hơn cảnh giới; khi thu liễm gần như không gây động tĩnh.

## 1. Vấn đề hiện tại (đo 2026-11-27, KE-HOACH §5 "G5.5 sửa")
- Thu liễm đang là công tắc **miễn phí và tuyệt đối**: chỉ −7% công; người thường không biết gì, kể cả khi hấp thụ thưởng mô phỏng lên 6 nấc trong 120 ngày → 0 đợt truy sát. Ai cũng sẽ bật mãi.
- Không thu liễm mà dùng hệ thống → 25–34 đợt / 120 ngày (≈ 4 ngày một đợt).
- Bản cũ (V45) cũng gần như miễn phí (thu liễm còn tiêu hao **ít hơn** ×0,8, chiến đấu chí mạng +4%); cái giá duy nhất là buff bạc 30% và không được nể sợ. Ở ván 30 ngày cái giá đó đủ; ở thế giới không hạn ván thì không.

## 2. Ý chính
Thu liễm là **nén khí tức** — một việc phải làm liên tục, không phải tàng hình. Nó che được những gì nhỏ và đều đặn (tu luyện thường, lên tầng công pháp, tiểu cảnh giới), **không che hết** những gì đột biến (sang đại cảnh giới, tu vi tăng vọt do hấp thụ thưởng mô phỏng), và càng che lâu thì **khoảng cách giữa cảnh giới thật và cảnh giới người ta thấy** càng lớn — khoảng cách đó là rủi ro riêng (bị nghi, bị lộ một lần thì chấn động lớn).

## 3. Đề xuất (duyệt từng mục)

**L1. Cái giá khi đang thu liễm — tu luyện chậm lại.** Vận công mà phải ép khí tức thì không vận hết: tu luyện, tĩnh toạ hấp thụ, luyện tầng công pháp ×0,8 (tạm). Bỏ "tiêu hao ×0,8" của V45 (đó là lợi, không phải giá).
→ Đánh đổi trực tiếp với "tu luyện quá đà": muốn giấu thì chậm hơn; muốn nhanh thì phải chịu bị để ý.

**L2. Thu liễm che theo cỡ động tĩnh** (thay "không ai biết" của G5.1):
| Động tĩnh | Bình thường | Thu liễm |
|---|---|---|
| Lên tầng công pháp (+2,2/tầng) | ×1 | ×0 (gần như không động tĩnh) |
| Tiểu cảnh giới (+7) | ×1 | ×0 |
| Đại cảnh giới (+18) | ×1 | ×0,25 (V45: thu liễm còn 25%) |
| Tu vi tăng vọt > 7%/ngày (G5.2) | ×1 | ×0,25 |
| Người nhìn thấu cùng nút (tinh mắt/âm hiểm gần cảnh giới; cao nhân ≥ 2 đại) | thấy hết | thấy hết (cao nhân vẫn ×0,2) |
Độ nóng (G5.4) chỉ cộng phần "tu vi tăng nhanh" người khác thấy được (đã sửa: thu liễm = 0 → đổi thành ×0,25 cho khớp bảng).

**L3. Cảnh giới thể hiện (A#46, `S.lo` = nấc người khác thấy).** Chỉ tăng khi lộ: bình thường thì cập nhật theo nấc thật mỗi khi người khác thấy (G5.1 hiện có, p.bn); thu liễm thì giữ nguyên. Khoảng che = nấc thật − nấc thể hiện.

**L4. Che càng sâu càng dễ bị nghi (nối G5.7).** Người quen (đã gặp ≥ 2 lần / hảo cảm ≥ 25) ở cùng nút mỗi ngày cộng nghi ngờ `susX` += 0,5 × khoảng che × (1 + tinh mắt/đa nghi) (tạm) — họ thấy bạn "không như vẻ ngoài" (làm việc nặng không mệt, sống sót chỗ nguy hiểm…). Nghi ngờ ≥ 38 thì tới dò hỏi (G5.7: lấp liếm / thú thật / khoe).

**L5. Lộ thực lực (A#47 revealPower).** Khi lộ, nấc thể hiện nhảy lên nấc thật và người có mặt (+ tin lan) chú ý theo **độ lệch**: 5 × (0,5 + 3 × khoảng che theo đại cảnh giới) (V45, trần 40). Lộ khi:
- giao thủ dùng toàn lực mà đối thủ còn sống (trận sinh tử thì không thể thu liễm — 33 §6: thu liễm chỉ khi không sinh tử / không thù lớn);
- tự bỏ thu liễm sang phát lực (G6); tự khoe; thú thật khi bị dò hỏi (G5.7);
- người đã giao thủ kể lại (tính hay nói: cơ hội, hào phóng, hư vinh) — qua tin lan.
→ Che lâu rồi bị ép đánh thật một trận = một cú chấn động lớn, kéo theo truy sát. Thu liễm hoãn rủi ro, không xoá.

**L6. Kinh tế + xã hội (A#48, phần G6 nhưng làm cùng để thu liễm có giá ngay):** công việc theo nấc **thể hiện** (không theo nấc thật) — thu liễm lâu thì bị trả công như người yếu hơn; không dùng được dọa lui (uy hiếp) và không được nể sợ. Giữ −7% công (moneyMul V45).

**L7. Truy sát bớt gắt nhưng vẫn là hệ quả (theo chốt):**
- nấc kẻ được thuê = nấc **thể hiện** của bạn (kẻ đứng sau chỉ biết vậy) + 1 khi đã né ≥ 1 đợt (V43 gốc: +1 phẳng, không +1 mỗi đợt); nóng > 45 / 75 thêm +1 như cũ; trần = nấc thật + 2;
- chuỗi tối đa **3 đợt** (thay 4); thích khách đợt 3 mới mất mạng (đợt 1–2 đại thương — đã làm);
- giữ nguyên: ác ý cần lý do, đi xa thì mất dấu, kẻ đứng sau trả tiền thuê.
Hệ quả đi kèm L3: thu liễm làm kẻ đứng sau **đánh giá thấp** bạn → thuê người yếu → bạn dễ thắng nhưng **thắng thì lộ** (L5).

## 4. Dự kiến sau khi áp (sẽ đo lại 3 kịch bản + kịch bản chăm công pháp)
- Không dùng hệ thống: gần như không bị săn (như bây giờ).
- Dùng hệ thống, không thu liễm: vẫn bị săn dày, nhưng kẻ thuê yếu hơn và chuỗi ngắn hơn → bị thương nhiều, hiếm chết.
- Dùng hệ thống + thu liễm: chậm hơn ~20%, ít bị săn (còn 25% động tĩnh lúc sang đại cảnh giới / hấp thụ), nghi ngờ tích dần ở người quen, mỗi lần bị ép đánh thật thì lộ mạnh.
- Chăm công pháp + tu vi: công pháp lên tầng chỉ +2,2 (thu liễm 0) → con đường "mạnh nhờ công pháp, cảnh giới khiêm tốn" ít bị chú ý nhất — đúng hướng Vòng 23 (sức mạnh chủ yếu từ công pháp).

## 5. Câu hỏi mở
- L1 hệ số 0,8 có quá nặng không (người chơi đã chậm sau G2.7e)? Phương án nhẹ: 0,9.
- L4 có cần trần (ví dụ nghi ngờ do che tối đa 60) để không chắc chắn dẫn tới truy sát?
- Mô phỏng: nhân vật trong bản sao có thu liễm theo cài đặt hiện tại của người chơi không? (đề xuất: có — bản sao giống thực tại).

## 6. Đo sau khi áp (2026-11-27, 120 ngày × 6 hạt)
| Kịch bản | Nấc | Đợt truy sát | Chết | Ghi chú |
|---|---|---|---|---|
| Chỉ tu luyện | 3→3 | 0 | 0 | |
| Chăm 3 công pháp (3→12 tầng) | 3→3 | 0 | 0 | chú ý tối đa 34 |
| Công pháp + thu liễm | 3→3 | 0 | 0 | chú ý 30 (người nhìn thấu) |
| Hấp thụ +1 nấc/15 ngày | 3→10 | 22–33 | 0 | cuối ván đều đang bị thương |
| Hấp thụ + thu liễm | 3→10 | 17–24 | 0 | ít bị thương; bị săn rồi đánh toàn lực thì lộ |
| Công pháp + hấp thụ | 3→10 | 21–32 | 1 (ngày 118) | |
Nhận xét: không dùng hệ thống thì yên; dùng hệ thống thì bị săn dày (~4–5 ngày/đợt) nhưng hiếm chết; thu liễm chỉ giảm ~20% số đợt vì mỗi lần bị ép đánh là lộ lại.

> Cập nhật 2026-11-27 (G5.8): bỏ công tắc thu liễm trong trận. L5 nay: trận với NPC có tên — đối thủ còn sống sau kết trận (tha / nhận giá) thì lộ, kết liễu thì không lộ qua hắn (he/ket_tran.js); trận với kẻ vô danh khi đang thu liễm thì lộ.
