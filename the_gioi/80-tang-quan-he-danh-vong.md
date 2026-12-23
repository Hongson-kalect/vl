# Tầng quan hệ và danh vọng — cơ chế (2026-11-27)

> **Trạng thái: ĐÃ DUYỆT hướng 2026-11-27** (người dùng: "Duyệt, viết thêm phần này"; thêm phần phản bội / hoá giải; làm cả hai trước G9.3). Mọi số là TẠM (gom ở `TQ.CF`, `DV.CF`).
> Nguồn: A#55 (nhân mạch 8 loại, "55 sau kết giao = hảo hữu", +15/ngày, trôi 1%/ngày), A#58 (`fame[thế lực]`, `mem`), the_gioi/55 §4 (thang anh hùng / tội đồ theo thế lực), 37 §2 (lập băng: danh tiếng top 10), 40 §3 (đăng nhiệm vụ khi đủ danh tiếng), 20/21 (uy tín), 32 (nấc 15 cần danh vọng), 79 M2 (mị lực chờ nguồn danh tiếng), 70 (giải đấu).
> Liên quan code: trần hảo cảm theo hành động (`he/than_phan.js` TP.gioi, 2026-11-27), bể hảo cảm NPC (G9.1a+), NPC suy ra tính cách người chơi (G9.2 `p.bnc`), việc người chơi làm `S.viec` + `p.biet` (demo cũ), tin thế giới `TL` (G4.2).

## A. Tầng quan hệ (người chơi ↔ NPC)

**A1. Vấn đề.** Trần hảo cảm hiện đặt theo HÀNH ĐỘNG, như nhau với mọi người (trò chuyện 25, quà 50…): với người lạ hay ân nhân cũng vậy, và việc lớn không khác việc nhỏ bao nhiêu.

**A2. Tầng.** Mỗi NPC có `p.tq` với người chơi:

| Tầng | Tên | Trần nền | Lên tầng khi |
|---|---|---|---|
| 0 | xa lạ | 20 | — |
| 1 | quen mặt | 35 | độ quen (G2.5) ≥ 8 |
| 2 | bạn | 55 | độ quen ≥ 18 và hảo cảm chạm trần tầng 1 (A#55: "55 sau kết giao = hảo hữu" → demo gọi là bạn) |
| 3 | hảo hữu | 75 | là bạn + ân nghĩa ≥ 20 (đã có việc lớn) + hảo cảm ≥ 50 |
| 4 | tri kỷ / thầy trò | 100 | hảo hữu + ân nghĩa ≥ 50; hoặc là thầy đã truyền công pháp cho bạn và hảo cảm ≥ 60 |

Kết nghĩa, bái sư, đạo lữ là hành động riêng (A#55) → **để sau**; khi có thì đưa thẳng lên tầng 4.

**A3. Việc nhỏ lấp đầy, việc lớn nâng trần.**
- Trần thực của mối = min(100, trần nền tầng + 0,5 × ân nghĩa).
- Việc NHỎ chỉ đẩy hảo cảm tới một phần trần thực: chào 0,4 · trò chuyện / giao du 0,6 · NPC ghé chuyện 0,7 · xin lỗi 0,5 · biếu / nhận quà 0,85 · đáp lễ / uống rượu / tỉ thí 0,9 · chỉ điểm / bênh vực / cảm tạ cảnh báo 1,0 · lan truyền 0,6.
- Việc LỚN (giúp lúc khó, đưa thuốc khi bị thương, tha mạng khi họ cầu xin, hoà giải, kết quả sự kiện) đi tới trần thực **và cộng ân nghĩa** nên trần thực cao lên.
- Giữ: +15 / ngày / NPC (trừ kết quả sự kiện); hảo cảm ∈ [−100, 100].

**A4. Ân nghĩa `p.an` (0–100) và oán `p.oan` (0–100).** Ghi kèm việc (`p.qhL`: [ngày, việc], 8 mục) để lời thoại nhắc lại.
- Ân: giúp lúc khó +15 (giúp nửa +8), đưa thuốc +10, tha mạng (họ cầu xin) +20, bênh vực +8, hoà giải mối thù cho họ +15.
- Oán: ra tay đánh họ +10, kết liễu người thân / bạn của họ +40, phản bội (A5) +20.
- Phai rất chậm: 0,05 / ngày. Hảo cảm phai (G9.1a+, 1%/ngày khi không gặp) **không xuống dưới 0,5 × ân** ("ơn cứu mạng nhớ mãi").
- Thù với người chơi phai 2 / tháng như thù giữa NPC, không dưới 0,6 × oán. **Huyết thù** (bạn giết người thân của họ): sàn 45, không phai theo thời gian, chỉ hoá giải mới giảm (chốt 2026-12-23).
- **Sàn thù = 0,6 × oán:** xin lỗi, biếu quà chỉ kéo thù về tới sàn; muốn hạ oán phải có việc lớn ngược lại (A5).

**A5. Làm trái với tình cảm đang có (thường chỉ người chơi làm).**
- *Phản bội* — đang hảo cảm > 0 mà làm việc ác ý với họ (ra tay, đuổi, kết liễu bạn thân của họ): phần hảo cảm mất ×(1 + hảo cảm / 50) ("càng thân càng đau"); ân nghĩa giảm một nửa; tầng ≥ 2 thì **tụt một tầng** (ra tay = tụt hai) và thêm oán +20 "phản bội".
- *Hoá giải* — đang thù / oán mà làm việc lớn tốt cho họ (giúp lúc khó, tha mạng, đưa thuốc, hoà giải): oán giảm một nửa giá trị ân của việc đó ×2 (giúp lúc khó −30), thù giảm theo; người đa nghi chỉ nhận một nửa lần đầu. Việc nhỏ không hạ được oán (chỉ chạm sàn thù).
- Tụt tầng còn xảy ra khi hảo cảm rơi dưới 0,5 × trần nền của tầng dưới.

**A6. Hiển thị.** Hộp thoại NPC: thẻ "xa lạ / quen mặt / bạn / hảo hữu / tri kỷ", có ân / oán thì thêm thẻ "mang ơn bạn" / "oán bạn"; việc nhỏ chạm trần thì lời nhắn "(đã thân tới mức của mối quan hệ này — cần việc lớn hơn)".

**A7. NPC ↔ NPC.** Chưa áp (bể G9.1a+ đã giới hạn số bạn). Để sau: dùng chung bảng tầng cho S.bond.

## B. Danh vọng

**B1. Tách hai khái niệm.**
- **Danh tiếng** (thiện / ác, có dấu) — người ta nghĩ bạn tốt hay xấu: đã có (55 §4 theo thế lực từ cực tính dấu ấn; `diemNpc` ±8 vào thái độ người biết việc). Giữ.
- **Danh vọng** (độ nổi tiếng, không dấu) — bao nhiêu người, xa tới đâu biết tới bạn. MỚI.

**B2. Đo.** Không thêm một con số tự tăng: danh vọng **mọc ra từ người biết chuyện**.
- Mỗi việc có tiếng mang trọng số `vong`: việc trong sự kiện có cực tính 3, kết liễu 3 (+1 mỗi đại cảnh giới của người chết), thắng trận trước mặt người khác (thách đấu, chặn đường, thích khách) 2, thắng tỉ thí 1, đột phá đại cảnh giới / lộ thực lực 5 × đại cảnh giới mới × hiếm² (đã là tin thế giới; hiếm = tỉ lệ NPC thấp hơn nấc đó — chỉnh khi đo: không có hệ số này thì Thông Mạch sau 120 ngày đã "vang danh thiên hạ"), kết liễu × max(0,2; hiếm cảnh giới người chết).
- Việc được ghi vào `S.viec` (lan theo người cùng nơi / cùng thế lực như cũ) hoặc tin thế giới `TL` (lan rộng); đang thu liễm thì `vong` ×0,25, ẩn thân (`an_than`) thì không ghi.
- NPC nghe danh: `p.nd` = Σ `vong` các việc / tin về bạn mà họ biết (trần 100).
- **Danh vọng = Σ p.nd / 10** (≈ số người biết rõ về bạn). Phạm vi = nước có nhiều người nghe danh nhất. Nhãn: < 5 vô danh · 5–20 có chút tiếng · 20–60 nổi danh một vùng · 60–200 danh chấn một nước · > 200 vang danh thiên hạ (cần ≥ 2 nước, mỗi nước ≥ 20; không thì vẫn là "danh chấn một nước" — chỉnh khi đo 2026-11-27).

**B3. Tác dụng — làm ngay.**
- Mị lực + min(10, danh vọng / 20) (lấp 79 M2).
- Người nghe danh tìm đến (nối G9.2), loại mới **ngưỡng mộ**: p.nd ≥ 20, danh tiếng với họ ≥ 0, tính hư vinh / tò mò / hào phóng / hiếu thắng → "kính ngưỡng đại danh, xin kết giao": kết giao (lên ngay tầng quen mặt, +quen) / khiêm tốn từ chối.
- Người hiếu thắng nghe danh dễ thách đấu hơn: chú ý của họ (AY) + 0,3 × p.nd. Đây là mặt trái của nổi tiếng; thu liễm làm danh vọng mới tăng chậm.
- Hồ sơ: dòng "danh vọng N — nhãn, phạm vi".

**B4. Để sau (đã có chỗ trong thiết kế, chưa có cơ chế trong demo):** lập băng theo danh tiếng top 10 (37), đăng nhiệm vụ cần danh tiếng (40), uy tín thăng cấp (20 / 21), nấc 15 cần danh vọng (32), giải đấu (70), `fame[thế lực]` cộng vào hảo cảm người chưa gặp (A#58 — hiện là danh tiếng 55 §4 qua người biết việc).

## C. Kiểm
- Tầng: trò chuyện mãi với người lạ dừng ở 12 (0,6 × 20); lên quen mặt → 21; bạn → 33; một lần giúp lúc khó → vượt lên, ân 15, trần thực +7,5. Ra tay với bạn → tụt hai tầng, oán 30; xin lỗi không kéo thù dưới 18.
- Danh vọng: người chơi chỉ làm việc 120 ngày ~vô danh; hấp thụ mô phỏng (đột phá liên tục) → nổi danh một vùng / một nước; thu liễm thấp hơn rõ. Đo lại truy sát (x08) vì có thêm thách đấu do nghe danh.
