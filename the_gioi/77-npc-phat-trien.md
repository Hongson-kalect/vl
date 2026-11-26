# NPC phát triển (G2.7) — thiết kế, 2026-11-26

> Thêm 2026-11-26, làm trước G3.1. Nguồn: A#54 (khởi đầu theo xuất thân), A#68 (tình trạng NPC), A#69 (NPC học công pháp), 29 §5.7 (một bộ luật cho người chơi và NPC), 33 §4 (thang thời gian — mở), đề xuất 2026-11-26.
> **Trạng thái: ĐÃ DUYỆT C1–C5 (2026-11-26).** Mục 6 (hấp thụ thưởng mô phỏng tốn thời gian) ĐÃ CHỐT 2026-11-26. Chưa có số chính thức.

## 1. Hiện trạng và phát hiện
- **Người chơi** mạnh lên qua tích luỹ đột phá (`he/dot_pha.js`): mỗi buổi tu luyện +6 × 1/(1 + 0,15 × (nấc − 1)) (nấc 3 ≈ 4,6), đủ 100 thì thử đột phá theo tỉ lệ (nền theo nấc, đan, nơi chọn, mức hiểu, tư chất), hỏng thì mất tích luỹ + bị thương. 
- **NPC** (G2.6, tạm): tu vi `p.tv` +0,7–1,3 mỗi buổi, cần 20 × 1,3^nấc, tự lên khi đủ, có trần riêng. ≈ **170 ngày / nấc** (trung bình 0,5 nấc/năm).
- Tính lại kỹ: tu luyện (3 giờ) / luyện tập (3 giờ) / nghe giảng (2 giờ) đều +6 (nơi chọn ×1,5), thắng trận +4 (đối thủ mạnh hơn thì nhiều hơn), xong sự kiện +3; một ngày thức 16 giờ làm được 5–8 việc → 23–40 tích luỹ/ngày ở nấc 3 → **3–5 ngày / nấc** (nấc cao ~8 ngày). 18 nấc ≈ 2–3 tháng game khi chỉ cày.
- Thêm hệ thống: thưởng cảnh giới G1.5 nhận **thẳng, tức thì**, mỗi lần tới 1 đại cảnh giới, 1 lần mô phỏng/ngày → có thể lên cả đại cảnh giới mỗi ngày.
- → **Hai bộ luật khác nhau, người chơi nhanh hơn NPC hàng chục lần ngay cả khi không dùng hệ thống.** Trái 29 §5.7 và trái ý "người chơi cần hệ thống để mạnh nhanh".
- NPC chưa có công pháp thật (thầy truyền lấy cố định theo id, `KN.cuaNpc`), không mua, không đi bí cảnh, không nhặt cơ duyên, không bệnh/sung.

## 2. Nguyên tắc
1. **Một bộ luật:** NPC và người chơi mạnh lên bằng cùng công thức (tích luỹ, đột phá có tỉ lệ và rủi ro, tham ngộ công pháp).
2. **Khác biệt nằm ở chỉ số và hoàn cảnh, không ở luật:** ngộ tính từng người (phân bố không đều), lợi thế cấu trúc của NPC (sư phụ, tài nguyên tông môn, thời gian, 2 hành động/ngày cho người có thân phận).
3. **Lợi thế riêng của người chơi chỉ là hệ thống mô phỏng** (biết trước cơ duyên, đường bí cảnh, lúc đột phá an toàn; thưởng nhận thẳng cảnh giới / thuần thục không tốn đan).

## 3. Cơ chế đề xuất
### 3.1 Ngộ tính (mọi người, kể cả người chơi)
- Chỉ số 0–100 trên từng người. Tác động: tốc độ tích luỹ đột phá, tốc độ tham ngộ công pháp, cộng nhẹ tỉ lệ đột phá.
- Phân bố: đa số **thường**; một phần **khá**; rất ít **thiên kiêu** — chỉ sinh ở chức vụ đệ tử tinh anh / thủ tịch / thánh nữ–thánh tử / đại sư huynh, hoặc thân phận thế gia (hoàng tộc, phú quý, công tử). Thiên kiêu là đối thủ tự nhiên khiến người chơi thấy cần hệ thống.
- Người chơi theo xuất thân (A#54, Q7): thợ rèn **thường hoặc hơi thấp**.

### 3.2 NPC đột phá theo đúng luật người chơi
- NPC tu luyện cộng **tích luỹ đột phá** như người chơi (× ngộ tính, × tình trạng), đủ 100 thì **thử đột phá**: tỉ lệ cùng công thức (nền theo nấc, ngộ tính, nơi chọn nếu đang ở đó, đan nếu tông môn cấp); hỏng → mất tích luỹ + bị thương (đi y quán như G2.6).
- Bỏ tu vi / trần giả của G2.6. "Bình cảnh" đến tự nhiên từ tỉ lệ đột phá giảm theo nấc và ngộ tính; giới hạn tuổi / thọ nguyên để vòng đời NPC (33 §3) sau.

### 3.3 NPC có công pháp thật (A#69)
- `p.kn` như người chơi (`{id: {tang, td}}`), tối đa ~6 (A#69) / theo sức chứa thức hải.
- **Nguồn:** công pháp thế lực mình (theo chức vụ, như `KN.cuaNpc` nhưng thành sở hữu thật) · sư phụ (quan hệ thầy trò → học công pháp thầy có) · mua ở võ quán / công pháp các (tốn bạc G2.6).
- **Hành động mới** "Tham ngộ / học công pháp" với công thức tag (ham võ ++, cầu đạo +, hiếu thắng +, cần cù +); tiến độ theo ngộ tính và hệ hợp.
- Dùng cho: sức mạnh NPC trong trận (G5 kẻ ra tay mạnh dần), thầy truyền **đúng công pháp mình có**.

### 3.4 Tình trạng NPC (A#68)
- Bệnh ×0,8 / Khoẻ ×1 / Sung ×1,12 (7 ngày sau đột phá); mỗi ngày 0,5% đổ bệnh, 4% khỏi. Nhân vào tốc độ tích luỹ / tham ngộ.

### 3.5 NPC đi bí cảnh, tranh cơ duyên
- **Hành động "Thâm nhập bí cảnh"** cho NPC (đã có cho người chơi, G2.4) ở vùng có nơi hiểm: thu tích luỹ / bạc / nguyên liệu; rủi ro bị thương.
- **Cơ duyên không lặp lại** ở vùng có thể bị NPC **lấy trước**: đánh dấu đã có chủ (ai, ngày) → người chơi không còn nhận được; tin lan ra. Cơ duyên lặp lại không bị ảnh hưởng.
- Mô phỏng nghe được "ngày N, X lấy được … ở …" (tin G1.4) → người chơi có thể đến trước. Đây là chỗ hệ thống tạo khác biệt rõ nhất.

### 3.6 Đo
Đường cong cảnh giới theo thời gian, 365 ngày: người chơi (bot) không dùng mô phỏng · có dùng mô phỏng · NPC thường · NPC khá · thiên kiêu. Dùng bảng này để chốt thang thời gian ván (33 §4).

## 4. Cần duyệt
| # | Điểm | Đề xuất |
|---|---|---|
| C1 | NPC dùng đúng luật đột phá của người chơi (bỏ tu vi / trần G2.6) | Có |
| C2 | Người chơi cũng có ngộ tính, tác động như NPC; thợ rèn thường hoặc hơi thấp | Có |
| C3 | Thang thời gian: giữ tốc độ người chơi hiện tại (~2 tuần/nấc khi tu liên tục) rồi NPC theo cùng luật, hay chậm cả hai | **Chưa chốt số**: làm cơ chế trước, đo bảng mục 3.6 rồi bạn chọn |
| C4 | NPC lấy trước cơ duyên **không lặp lại** → người chơi mất | Có (cơ duyên lặp lại không ảnh hưởng); mô phỏng báo trước |
| C5 | NPC có chết trong bí cảnh không | Chưa: chỉ bị thương (vòng đời NPC 33 §3 chưa làm) |

## 5. Chia bước (sau khi duyệt)
- **G2.7a** Ngộ tính + NPC đột phá theo luật người chơi (C1, C2) + tình trạng (A#68).
- **G2.7b** Công pháp NPC thật: nguồn, hành động tham ngộ, thầy truyền đúng công pháp.
- **G2.7c** NPC thâm nhập bí cảnh + cơ duyên bị lấy trước (C4, C5).
- **G2.7e** Hấp thụ thưởng mô phỏng tốn thời gian + học công pháp tốn thời gian (mục 6) + giảm hệ số tu luyện gốc người chơi.
- **G2.7d** (làm sau cùng) Đo đường cong (mục 3.6) với hệ số mới → bàn thang thời gian (C3), chỉnh tham số.

## 6. Hấp thụ thưởng mô phỏng tốn thời gian — ĐÃ CHỐT 2026-11-26 (người dùng)
**Vấn đề:** thưởng mô phỏng nhận tức thì + tốc độ cày nhanh → vài ngày tới một tháng là phá đảo; thế giới chưa kịp chuyển động, rất khó thiết kế cơ duyên, sự kiện bản đồ.
1. **Giảm mạnh hệ số điểm tu luyện gốc của người chơi** (tham số cần test; NPC dùng cùng luật — C1).
2. Thưởng mô phỏng thành **kho chờ hấp thụ**, có **cả hai cách**:
   - **Chủ động — tĩnh toạ hấp thụ:** người chơi chọn số giờ, quy ra lượng hấp thụ theo giờ; thời gian vẫn trôi.
   - **Bị động:** khi người chơi tu luyện bình thường, lượng hấp thụ được cộng thẳng vào điểm tu luyện.
3. **Hệ số hấp thụ tỉ lệ thuận với hệ số điểm tu luyện** (hệ số này tăng dần theo công pháp — thiết kế đã có: tâm pháp `×T`, A#9). Tham số cụ thể cần test.
4. **Mô phỏng tiếp thì bỏ thưởng cũ** còn chưa hấp thụ (báo trước khi bấm).
5. **Học công pháp mới** (mọi nguồn: mua, thầy truyền, từ mô phỏng) **tốn thời gian**: lượng cần = điểm lĩnh ngộ của công pháp nếu công pháp có sẵn, nếu không thì suy từ cấp độ công pháp; thời gian = lượng cần / hệ số hấp thụ. Học từ mô phỏng theo đúng cách này.
6. **Lĩnh ngộ công pháp** (thuần thục, tầng) tương tự tu luyện: thưởng lĩnh ngộ từ mô phỏng vào kho hấp thụ; lượng nhận được scale theo hệ số tương ứng.
7. Cảnh giới hấp thụ xong thì chắc chắn lên (không thử tỉ lệ, không dùng đan — Q8).

## 7. G2.7a — đã làm (2026-11-26)
- `he/dot_pha.js`: `DP.tiLeChung(n, o)` — tỉ lệ đột phá dùng chung (người chơi `DP.tiLe` gọi vào); `DP.hsNgo` (ngộ tính → hệ số tích luỹ ngo/50, kẹp 0,5–2); tỉ lệ +(ngo − 50)/500; tích luỹ người chơi × ngộ tính; Hồ sơ hiện "Ngộ tính: 41 (thường) — tích luỹ ×0,82".
- `he/npc_hq.js`: bỏ tu vi / trần tạm G2.6. NPC tu luyện cộng tích luỹ như người chơi; **quy đổi một hành động NPC = 16 giờ / số hành động trong ngày = bấy nhiêu buổi 3 giờ** (NPC tự do ≈ 5,3 buổi, NPC có thân phận ≈ 2,7). Đủ 100, không bị thương thì tự thử đột phá (`tiLeChung`, mức hiểu: có thế lực 2 / tự do 1, ngộ tính); hỏng → mất tích luỹ như người chơi + bị thương 3–7 ngày; thành → "sung" 7 ngày.
- Ngộ tính NPC: thường 35–55, khá 55–70 (25%), kém 25–35 (7%), thiên kiêu 75–95 (25% trong nhóm chức vụ tinh anh / thủ tịch / thánh nữ–thánh tử / đại sư huynh / thái tử / thiếu chủ / gia chủ, hoặc hoàng tộc, công tử). Người chơi thợ rèn 38–46.
- Tình trạng (A#68): bệnh ×0,8 / khoẻ / sung ×1,12; 0,5%/ngày đổ bệnh, 4% khỏi (≈ 8% số ngày bệnh).
- Đo 561 NPC × 365 ngày: 408 thường / 85 khá / 38 kém / 30 → **7 thiên kiêu** sau khi sửa (dân làng trong hào tộc từng bị tính là thế gia). NPC **+3,2 nấc/năm**, có người +15, 29 NPC chạm nấc 18 sau một năm → tốc độ gốc quá nhanh cho cả hai bên, đúng như dự kiến; G2.7e giảm hệ số gốc, G2.7d đo lại.
- Chưa: NPC chưa bị chặn "nấc 5 cần tâm pháp" (cần công pháp NPC — G2.7b); người chơi chưa có tình trạng bệnh/sung.

## 8. G2.7b — công pháp NPC (2026-11-26)
- Đột phá hỏng (người chơi và NPC, đã có từ trước): **mất một phần** tích luỹ — nấc đích ≤ 4 mất 30%, 5–9 mất 50%, ≥ 10 mất 60% — kèm bị thương (người dùng xác nhận 2026-11-26: chỉ mất một phần).
- `he/npc_hq.js`: NPC có `p.kn` thật. Lúc tạo: 1 + nấc/3 công pháp (≤ 6) từ thế lực / phổ biến, tầng ngẫu nhiên đến nửa số tầng; đã qua nấc 5 thì có tâm pháp. Hành động mới **Tham ngộ, học công pháp** (`tham_ngo`: ham võ ++, cầu đạo +, hiếu thắng +, cần cù +, rèn thân +, tò mò +, nhẫn nại +, phóng túng −): chưa có mục tiêu thì chọn theo thứ tự **thế lực → sư phụ (thầy trò, nấc cao hơn) → mua phổ biến (trả bạc `KN.gia`)**, không quá 6 công pháp / sức chứa thức hải; sắp lên nấc 5 mà thiếu tâm pháp thì chỉ chọn tâm pháp và tham ngộ được ưu tiên ×4 (bối cảnh). Học mới tốn **điểm lĩnh ngộ** `KN.diemHoc` (phẩm hạ 40 / trung 70 / thượng 110 / cực 170 / thần 260 × (1 + 0,15 × (nấc bắt đầu − 1)), độ khó "rất cao" ×2; công pháp có `diem_linh_ngo` riêng thì dùng) — hàm dùng chung cho G2.7e người chơi. Tiến độ theo `KN.tienDo` (cùng công thức luyện kĩ năng của người chơi; tư chất NPC = ngộ tính × 0,7). Học xong thì luyện tầng; tu luyện cũng luyện nhẹ tâm pháp chính.
- NPC **không thử lên nấc 5 nếu thiếu tâm pháp** (như người chơi). Thầy truyền đúng công pháp mình có (`KN.cuaNpc`).

## 9. Đo lại tốc độ (2026-11-26, trước G2.7e)
| Ai | Lên nấc / năm |
|---|---|
| NPC ngộ tính thường (469) | +2,4 |
| NPC khá (85) | +3,2 |
| NPC thiên kiêu (7) | +5,7 |
| Người chơi cày tu luyện liên tục (5 buổi/ngày, có tâm pháp) | **nấc 3 → 18 trong 346 ngày** (nấc 4: 5 ngày; nấc 8: 60 ngày; nấc 12: 118 ngày; nấc 16: 310 ngày) |
- NPC trung bình chỉ tu tương đương 0,57 buổi/ngày (11% số việc là tu luyện) mà vẫn +2,4 nấc/năm → **nguyên nhân gốc: luật đột phá chung quá rộng tay**: mỗi nấc chỉ cần 100 tích luỹ, mỗi buổi 3 giờ được 6 (≈ 17–25 buổi một nấc ở nấc thấp), mức chậm theo nấc chỉ 1/(1 + 0,15 × (nấc − 1)) (nấc 18 còn ×0,28) — không có bước nhảy theo đại cảnh giới; tỉ lệ đột phá thấp nhất 30% và hỏng chỉ mất một phần.
- Hướng cho G2.7e (chờ bàn cơ chế trước khi đặt số): giảm mạnh tích luỹ mỗi buổi; độ cần tăng theo cấp số nhân, nhảy lớn ở ranh giới đại cảnh giới (khớp "đại cảnh giới là bước nhảy"); rồi đo lại bảng này.

## 10. Đường cong tích luỹ theo hành vi từng nấc — ĐỀ XUẤT CƠ CHẾ (2026-11-26, bản 2 sau đối chiếu, chờ duyệt, CHƯA đặt số)
Thuộc **G2.7e** (mục "giảm mạnh hệ số tu luyện gốc", §6.1) — phải bàn trước khi làm e. Nguồn: 32 §3 (`DATA_HE.dieu_kien_dot_pha`), tổng hợp C §2.1 (34 §1, phần đã chốt), §9 bảng đo.
Hiện demo chỉ dùng: nơi chọn ×1,5 + tỉ lệ +0,1; nấc 3 việc lò rèn/bến tàu; vật phẩm +0,15 tỉ lệ; nấc 5 cần tâm pháp; `hanh_vi` chỉ là chữ trong tab Đạo tu.

### 10.0 Ràng buộc đã chốt (không bàn lại)
- **Cổng chặn** (C §2.1, chốt) có sẵn mục **"chưa đúng hành vi / nơi chốn"** → hành vi từng nấc là điều kiện thật, không chỉ là chữ.
- **Kênh biết cách đột phá** (P5, chốt): Sổ thiên cơ chỉ cho **sơ lược (mơ hồ)**; chi tiết (việc, nơi, nguyên liệu) phải **dò la**: nghe ngóng, hỏi, mua tin, thầy chỉ.
- **Tỉ lệ** = nền nấc + đan + nơi chốn + **hộ pháp** + tư chất − bất lợi, kẹp; từ nấc 8 không bao giờ 100%. Hộ pháp là cộng tỉ lệ (demo chưa có).
- **Rủi ro** (chốt): thất bại không chết, không tàn phế; ba bậc A / B / C theo nấc; tâm ma nấc 16–17 = trọng thương. Hỏng mất một phần tích luỹ (người dùng xác nhận, §8).
- **Nấc 19** (chốt): thử thách trong mô phỏng, để sau.
- Từ nấc 15 chủ yếu **hành vi / tâm cảnh / cơ duyên**, vật phẩm chỉ hỗ trợ.
- Một bộ luật cho người chơi và NPC (29 §5.7); lợi thế riêng người chơi = mô phỏng.

### 10.1 Hai phần của thanh tích luỹ
- **Nền (tu chung):** tĩnh toạ, luyện tập, nghe giảng, đánh nhau thường — chỉ đổ thanh **đến một vạch trần** theo đại cảnh giới: Phàm Phu / Ngoại Luyện cao (tu chung gần như đúng đạo), Nội Tức – Thông Mạch vừa, Hoá Kình trở lên thấp.
- **Đúng đạo:** hành động khớp `hanh_vi` nấc đích (10.2) — đổ được cả phần trên vạch, nhanh hơn nền; tại `noi_chon` thêm hệ số (giữ ×1,5).
- Cổng "chưa đúng hành vi" = thanh chưa vượt vạch (chỉ tu chung thì kẹt ở vạch, Đạo tu báo "tu vi dồn lại nhưng không thông — cần cơ duyên khác").
- **Mức hiểu** (`S.dp.biet` 0–3) theo kênh đã chốt: 0 = sơ lược mơ hồ (Sổ thiên cơ), 1 = loại việc, 2 = việc + nơi, 3 = đủ cả vật phẩm — tăng nhờ nghe ngóng / hỏi / mua tin / thầy (đã có móc trong dot_pha.js). **Lệch cần sửa:** hiện mô phỏng ≥ 7 ngày đặt thẳng mức hiểu = 3 (`mo_phong.js:301`, `dot_pha.js:186`) — trái kênh đã chốt; đề xuất bỏ, thay bằng: bản sao làm đúng đạo / dò la trong mô phỏng thì tin đó về Sổ thiên cơ (cơ chế G1.4) → +mức hiểu.

### 10.2 Ánh xạ hành vi → hành động đã có trong demo
| Nấc đích | Rủi ro | Đúng đạo (hành động demo) | Cổng chặn cứng thêm |
|---|---|---|---|
| 1 | A | làm việc (lao động), tập ở bãi tập thôn | — |
| 2 | B | tập ở võ quán; trận thua / bị đánh trúng | — |
| 3 | B | làm việc ở lò rèn / bến tàu (có), tập vác nặng | — |
| 4 | B | tập ở thác / võ quán; trận có binh khí | — |
| 5 | A | tĩnh toạ có tâm pháp | có tâm pháp (đã có) |
| 6 | B | tĩnh toạ + luyện chiêu xen kẽ trong ngày | — |
| 7 | A | luyện tầng tâm pháp chính (thuần thục) | — |
| 8 | C | xung huyệt (M3 Thông Mạch) khi nội lực đầy | nội lực đầy lúc thử |
| 9 | C | xung mạch + luyện dài liền (≥ 2 buổi liên tiếp) | — |
| 10 | C | xung mạch **hoặc** được cao thủ nấc cao hơn hộ pháp (hộ pháp cũng cộng tỉ lệ) | — |
| 11 | C | tu ở nơi cực đoan (hoả quật, hàn đàm) — chỉ ở đó | — |
| 12 | B | thực chiến (thắng trận cùng hoặc trên nấc) | 2 công pháp Đại Thành |
| 13 | C | khiêu chiến người cao nấc hơn, trận sinh tử | — |
| 14 | A | cảm ngộ: tàn quyển, quan sát ở thác / đỉnh núi (tốn thời gian + tâm lực) | — |
| 15 | A | thực chiến đỉnh | sáng tạo một võ học + thắng một Tông Sư |
| 16 | C | biến cố nhân sinh (sự kiện lớn xong), vào bí cảnh / cấm địa | — |
| 17 | C | bế quan ở hang tối (tĩnh toạ dài nhiều ngày liền) | — |
| 18 | A | luyện võ kĩ cơ bản | võ kĩ cơ bản 100% + một nhân quả đã xong |
| 19 | C | — | thử thách trong mô phỏng (chốt, để sau) |
Cổng mà hệ thống chưa có (Đại Thành nếu chưa đủ, sáng tạo võ học, nhân quả) **tạm thay** bằng điều kiện có sẵn gần nhất, ghi "tạm" trong CF, làm thật ở bước G tương ứng.

### 10.3 Lượng cần
- Giữ thanh 100 cho dễ đọc; **lượng thu mỗi buổi giảm theo nấc kiểu cấp số nhân**, cộng **bước nhảy ở nấc đầu mỗi đại cảnh giới** (2, 5, 8, 12, 16, 19) — khớp "đại cảnh giới là bước nhảy". Thay `chamNac` tuyến tính.
- Tu chung gốc giảm mạnh (§6.1); hệ số tu luyện tăng theo tâm pháp ×T (A#9); hệ số hấp thụ thưởng mô phỏng ∝ hệ số này (§6.3).
- Lưu ý: **G5.2 "tiến nhanh gây chú ý" (7%/ngày quy về tích luỹ)** dựa trên đường cong này → đặt số ở đây phải tính cả ngưỡng đó.

### 10.4 Cùng luật cho NPC và bản sao mô phỏng
- Hành động NPC quy ra cùng loại: `tu_luyen` → nền; `ren_than` → nền (luyện) và đúng đạo nấc 2–4; `lam_viec` → đúng đạo nấc 1 / 3; `giao_tranh` / thách đấu → trận (đúng đạo 12–13); `tham_ngo` → đúng đạo nấc 7; thâm nhập bí cảnh → đúng đạo 16 (nối G2.7c).
- NPC có thế lực / sư phụ thì mức hiểu cao hơn (đã có: thế lực 2 / tự do 1) → biết đúng đạo; có cao thủ trong thế lực / sư phụ → được hộ pháp.
- Thiên kiêu nổi nhờ ngộ tính + mức hiểu + tiếp cận nơi chọn / bí cảnh — không cần luật riêng.
- Bản sao mô phỏng chịu cùng luật → hướng không khớp nấc thì thưởng tích luỹ ít.

### 10.5 Đo (theo dòng G2.7 trong KE-HOACH-AP-THIET-KE, 33 §4)
Bốn đường: người chơi **không** dùng hệ thống / **có** mô phỏng, NPC thường, thiên kiêu. Lặp lại bảng §9 sau khi đặt số; thang thời gian ván (33 §4) chọn từ đây.

### 10.6 Cần duyệt
- D1. Vạch trần cho tu chung (đề xuất) hay chỉ nhân hệ số nhỏ khi không đúng đạo?
- D2. Bảng 10.2 — sửa / bỏ dòng nào? (bản 2: nấc 10 bỏ cổng cứng, hộ pháp thành một cách đúng đạo + cộng tỉ lệ; nấc 16 tâm ma là rủi ro, không phải cổng; nấc 19 theo chốt.)
- D3. Cổng chưa có hệ thống: tạm thay (đề xuất) hay không chặn đến khi có?
- D4. Giữ thanh 100 + giảm thu (đề xuất) hay lượng cần tăng (100 → 300 → …)?
- D5. Bỏ "mô phỏng ≥ 7 ngày → mức hiểu tối đa", thay bằng tin đúng đạo từ bản sao vào Sổ (đề xuất)?
- D6. Thứ tự: bảng tiến độ ghi **c → e → d**, bản tiếp tục phiên ghi **e → c → d**. Đề xuất: **e (gồm đường cong này) → c → d**, vì c (NPC bí cảnh) dùng đúng đạo nấc 16 và mức hiểu.

### 10.7 Người dùng trả lời (2026-11-26)
- **D5 chốt:** bỏ "mô phỏng ≥ 7 ngày → mức hiểu tối đa"; tin đúng đạo / dò la trong bản sao vào Sổ thiên cơ.
- **D6 chốt:** thứ tự **e → c → d**.
- **D4 chốt hướng (thay mô hình 10.1–10.3):** thanh 100 → **thanh tu vi**, lượng cần tăng theo nấc (ví dụ 100 – 300 – 700 – 1600 …), tích luỹ dần; **cộng thêm điều kiện riêng từng nấc** (luyện bì, luyện cốt, thách đấu… theo `canh_gioi.dot_pha` / 32 §3). **Đủ cả hai mới được đột phá** — khớp 34 §1.1 ("chưa đủ tiến độ hoặc chưa làm yêu cầu hành vi / nơi chốn"). Vạch trần tu chung (D1 cũ) không cần nữa.
- D1–D3: đang phân tích lại theo mô hình hai điều kiện (xem phiên).
- **T1 chốt:** việc đúng nấc cho cả tu vi lẫn điều kiện; tu chung (tĩnh toạ, luyện tập, nghe giảng, đánh trận, xong sự kiện) chỉ cho tu vi.
- **T2 chốt:** đầy tu vi thì dừng (bình cảnh, không tràn). Ở **nấc cuối một đại cảnh giới** (1, 4, 7, 11, 15, 18) mà đầy tu vi chưa đột phá → trạng thái **"Đại Viên Mãn"**: mạnh hơn 10% so với nấc đó (khí huyết, tấn công, phòng ngự). **Điều kiện phụ khi đột phá sang đại cảnh giới mới khó hơn** (số lần cần nhân thêm).
- **T3 chốt:** lượng tu vi cần và tốc độ thu là số tạm, test rồi ra số cụ thể.
- **T4 chốt:** dùng bảng điều kiện + cách tạm thay; **các mục "tạm" ghi ở §11** để xử lý sau khi đi qua các bước G.

## 11. Danh sách "tạm" của điều kiện đột phá (xử lý sau các bước G)
| Nấc | Tạm hiện nay | Làm thật khi |
|---|---|---|
| 2 | bỏ "đi dưới nắng gắt / gió lạnh" | có thời tiết |
| 4 | "chịu đòn binh khí cùn" = trận bất kì; không có nơi "thác" để tu → chỉ võ quán / võ đường / diễn võ | trận phân loại vũ khí địch; thêm nơi thác |
| 10 | hộ pháp = có thầy nấc cao hơn ≥ 2 hoặc là thành viên thế lực | G9 quan hệ, nhờ vả |
| 11 | nơi cực đoan = Hoả Sơn Miệng / Hàn Băng (có sẵn, nhóm tu) | thêm hoả quật / hàn đàm đúng tên |
| 12 | "Đại Thành" = công pháp đạt ≥ 2/3 số tầng | có mốc thuần thục đặt tên |
| 14 | bỏ "đọc tàn quyển"; quan sát thiên nhiên = hái thuốc / săn thú ngoài hoang hoặc tĩnh toạ nơi núi đá | vật cảm ngộ dùng được |
| 15 | người chơi: chặn "sáng tạo võ học (chưa mở)"; NPC: thắng trận + ở nấc đủ lâu | hệ sáng tạo võ học |
| 16 | biến cố lớn = số sự kiện hoàn tất; bí cảnh = thám hiểm nơi hiểm | G2.7c bí cảnh, sự kiện lớn |
| 17 | bế quan = tĩnh toạ ở Cự Nham Động / hang / cổ mộ (đếm buổi) | bế quan nhiều ngày liền |
| 18 | người chơi: chặn "võ kĩ cơ bản 100% + nhân quả (chưa mở)"; NPC: ở nấc đủ lâu | võ kĩ cơ bản, nhân quả |
| 19 | chặn (thử thách trong mô phỏng — để sau) | đã chốt, để sau |
| NPC | điều kiện cần nơi chốn: NPC có thế lực tính đủ, NPC tự do tính một nửa | NPC đi lại theo nơi |
| 6, 9 (NPC) | "ngày vừa tĩnh toạ vừa luyện chiêu", "luyện dài liền" = xác suất mỗi lần tu luyện | NPC theo giờ |
| 13, 15 (NPC) | thắng người cao nấc = xác suất khi tuần tra | NPC thách đấu thật (G5) |
| 16 (NPC) | biến cố = 10% khi đi lại | G2.7c |

## 12. G2.7e phần 1 — đã làm (2026-11-26): thanh tu vi + điều kiện từng nấc
- `he/dot_pha.js`: `S.dp = {v:2, td (tu vi), dk, biet, hv}`; `DP.can(n)` (CF.can tạm 100 – 300 – 700 – 1600 – 3500 … 64 tr), `DP.tuBuoi(nac, ai) = tuGoc 4 × 1,75^(nấc−1) × T(tâm pháp: hạ 1 / trung 1,3 / thượng 1,7 / cực 2,2 / thần 3, +10%/tầng)`; đầy thì dừng (bình cảnh); `DP.vienMan` nấc cuối đại cảnh giới đầy → Đại Viên Mãn ×1,1 khí huyết / tấn công / phòng ngự (`NV.gocTa`). Bảng `DKN` 19 nấc (kiểu đếm / trạng thái / chặn), sang đại cảnh giới mới số lần ×1,5; `DP.ghi(ev, d, ai)` đếm việc (luyen, tap, hoc, viec, ngoai, tham_hiem, tran, thang…, van_tp, xung, ngay_kep, ngay_dai, su_kien); việc khớp = đúng đạo → tu vi ×1,2; việc vặt / hái thuốc / thám hiểm chỉ cho tu vi khi đúng đạo. Hộ pháp +10% tỉ lệ. Điều kiện hiện theo mức hiểu (0: "chưa rõ", 1: tên việc, 2: kèm nơi). Save cũ: tích luỹ % → tu vi.
- `he/npc_hq.js`: `NHQ.EV` (hành động NPC → việc), `NHQ.tuVi` (tu chung: tu luyện, học võ ×0,7; việc khác khi đúng đạo); NPC thử đột phá khi đủ tu vi + điều kiện; `p.nacNgay`.
- D5: `he/mo_phong.js` — bản sao làm được việc đúng nấc → +1 mức hiểu + tin vào Sổ thiên cơ; bỏ "≥ 7 ngày → hiểu hết". Thưởng tích luỹ → thưởng tu vi.
- **Đo (số tạm):** người chơi cày tĩnh toạ 5 buổi/ngày, có tâm pháp trung phẩm, **ép đủ điều kiện** (đo riêng tu vi): nấc 3 → 18 trong **782 ngày** (trước 346): nấc 4 ngày 7, 5: 15, 6: 40, 8: 86, 10: 123, 12: 246, 14: 366, 16: 507, 18: 782. NPC 561 × 365 ngày: **+0,78 nấc / năm** (trước +2,4); thường +0,68, khá +0,98, thiên kiêu +1,0, kém +1,34 (kém đa số là dân nấc thấp, tu vi rẻ). Cuối năm 111 NPC đầy tu vi, kẹt điều kiện: 51 ở nấc 4 (đánh mộc nhân — dân làng ít học võ), 54 ở nấc 12 (Đại Thành / thực chiến), 6 ở nấc 5 (tâm pháp).
- Còn: G2.7e phần 2 (kho hấp thụ thưởng mô phỏng, học công pháp tốn thời gian); thiên kiêu chưa nổi trội (cần tông môn có nơi tu / bí cảnh — G2.7c); chỉ số NPC chưa nhân Đại Viên Mãn.

## 13. Vì sao NPC lên chậm (đo 2026-11-26 sau G2.7e-1) + đề xuất chống spam tĩnh toạ (CHỜ DUYỆT)
**Đo 561 NPC × 365 ngày:** mọi NPC có thân phận → 2 hành động/ngày (mỗi hành động = 8 giờ = 2,67 buổi). Cơ cấu: làm việc 30% · đi chợ 24% · nghỉ 15,5% · giao du 11% · **tu luyện 10,7%** · tham ngộ 4,6% · tuần tra 3,8%. Tu vi quy đổi **0,54 buổi/ngày** (người chơi cày 5 buổi/ngày → gấp ~9 lần). Theo nấc đầu năm: nấc 1–3 (63 người) +0 nấc, 0,13 buổi/ngày, **đầy tu vi nhưng kẹt trung bình 195 ngày**; nấc 4–7 +1,32; nấc 8–11 +0,42.
**Nguyên nhân (cả hai):**
1. **Thiếu hành động:** `hoc_vo` (luyện võ), `hai_thuoc`, `tham_hiem` trong `hanh_dong.json` chỉ dành cho người chơi → NPC không bao giờ "tập" → kẹt điều kiện nấc 2, 4 (đánh bao cát, mộc nhân), nấc 14, 16 không đạt được; tham ngộ không tính tu vi.
2. **Tu luyện ít:** tu luyện chỉ ~11% việc; đệ tử tông môn "làm việc" (chức phận) cũng không ra tu vi, trong khi chức phận của đệ tử chính là luyện công.
**Đề xuất (chưa làm):**
- A. Mở `hoc_vo` cho NPC (người có võ, có thế lực / võ quán / thầy); đệ tử tông môn: một phần "làm việc" là luyện công theo môn quy (đếm `tap` + tu vi). NPC thám hiểm / hái thuốc theo tính cách (nối G2.7c).
- B. Chống spam tĩnh toạ theo thiết kế sẵn **A#106 (V25b) tâm lực & thể lực**: tĩnh toạ tốn tâm lực, luyện võ tốn thể lực; hiệu suất theo thanh còn lại (cạn → tối thiểu 30%); ngủ hồi. Tĩnh toạ hiện lại **hồi** 30% tâm lực → đổi: tĩnh toạ tu vi tốn tâm, "điều tức" mới hồi. Thêm (tuỳ chọn) **tâm phiền nhiều ngày**: chỉ tĩnh toạ liên tục nhiều ngày thì hiệu suất giảm thêm, đổi việc (luyện võ, đi lại, giao du) thì hồi.
- NPC dùng cùng luật (quy đổi theo hành động trong ngày).

## 14. G2.7e-1b — đã làm (2026-11-26): A + B, NPC bỏ điều kiện phụ, quỹ hành động NPC
Người dùng chốt: làm A và B; **NPC bỏ qua điều kiện phụ khi đột phá** (chỉ cần đủ tu vi; vẫn giữ "nấc 5 cần tâm pháp" của G2.7b); quỹ hành động NPC thử 4 và 6.
- **A** — `hanh_dong.json`: `hoc_vo` mở cho NPC (người có võ; NPC không thế lực ×0,5). Luyện võ: tu vi 0,7 buổi + lên tầng võ kĩ / công pháp + đếm `tap`. **Đệ tử / người tu trong môn phái** (`NHQ.deTu`, theo chức vụ: Đệ Tử, Môn Đồ, Đạo Đồng, Tinh Anh, Đại Sư Huynh, Trưởng Lão, Võ Sư, Chân Nhân…; 46 người): "làm việc" = nửa luyện công (tu vi 0,5 buổi + tầng + `tap`).
- **B** (A#106 V25b) — người chơi: tĩnh toạ **tốn** tâm lực 10%/giờ (trước: hồi 30%), luyện võ tốn thể lực 8,3%/giờ (tập tay không cũng tốn); hiệu suất tu vi = 0,3 + 0,7 × min(1, thanh lúc bắt đầu / 0,5); qua đêm hồi thêm tâm 40% / thể 30%; hành động mới **Điều tức (1 giờ)** ở nhà / nơi tu / võ quán: +25% tâm, +10% thể, +15% nội công, không tu vi. **Tâm phiền** `S.tphien`: ngày tĩnh toạ ≥ 3 buổi mà không làm việc khác → +1 (trần 8), ngày khác −2; hiệu suất ÷ (1 + 0,15 × max(0, tâm phiền − 2)). Hồ sơ → Đạo tu hiện tâm lực → hiệu suất, tâm phiền. NPC cùng luật (`NHQ.qua`: tâm / thể trong ngày, hồi qua đêm, tâm phiền).
- **Quỹ hành động** `CHON.CF.soHd` (mặc định 4/4). Thời gian mỗi hành động = 16 giờ / số hành động → **tăng số hành động KHÔNG tăng thời gian tu**: tỉ lệ việc gần như không đổi (áp lực tag đưa về cùng phân bố).
- **Đo NPC 561 × 365 ngày** (nấc/năm): 2 hđ +1,33 · **4 hđ +1,20** · 6 hđ +1,19 · (2 hđ, tắt B: +1,43). Theo nhóm (4 hđ): đệ tử +2,48 · thiên kiêu +3,86 · khá +1,39 · dân làng +1,05 · người có võ +1,41; theo nấc đầu: 1–4 +1,78, 5–7 +1,47, 8–11 +0,69. Cơ cấu: làm việc 28% · đi chợ 23% · nghỉ 15% · giao du 10% · **luyện võ 10%** · **tu luyện 5,5%** · tham ngộ 3,7% · tuần tra 3,6%. (Trước A/B, bỏ điều kiện: +0,78.)
- **Đo người chơi** (tâm pháp trung phẩm, ép đủ điều kiện): **chỉ tĩnh toạ 5 buổi/ngày** → hiệu suất TB 0,24, nấc 8 ngày 315; **xen kẽ** (tĩnh toạ, luyện võ, tĩnh toạ, điều tức, luyện võ) → hiệu suất 0,85, nấc 8 ngày 92, nấc 9: 144, 12: 384, 13: 518 (trước B, cày liên tục: nấc 12 ngày 246).
- Muốn NPC lên nhanh hơn thì đòn bẩy là **tỉ lệ thời gian tu** (tu luyện + luyện võ ≈ 16%), không phải số hành động: ví dụ tăng `deTuLuyen`, thêm áp lực "chức phận tu" cho người trong môn phái, hoặc tăng tag cầu đạo / rèn thân ở thân phận võ.

## 15. Học phí + NPC rảnh thì đi tu (2026-11-26)
- **Học phí** (thiet-ke.md Vòng 30b: học võ 10 + 4·cg bạc/buổi; xin giảng biếu 12 + 6·cg — demo trước đó KHÔNG thu): luyện tập ở võ quán / võ đường = 1,2% giá dải (đại 1: 12 bạc), nghe giảng / thầy chỉ điểm = 1,5% (15 bạc); **miễn** ở bãi tập làng, nhà mình, và nơi thuộc thế lực mình là thành viên. Nhãn nút ghi giá; thiếu bạc thì không tập và không mất giờ. Số ở `DP.CF.hocPhi`. Chưa có: thầy / người thân giảng miễn phí (cần G9 quan hệ).
- **NPC rảnh thì đi tu** (người dùng 2026-11-26): điểm tag (không nhiễu) của việc tốt nhất < `CHON.CF.nguongTu` thì người có võ chọn tĩnh toạ hoặc luyện võ (việc có điểm cao hơn trong hai). Phân bố điểm tốt nhất: p10 1,74 · p25 2,1 · trung vị 2,59 · p90 3,52.

| nguongTu | NPC nấc/năm | dân làng | người có võ | đệ tử | thiên kiêu | tu + luyện võ |
|---|---|---|---|---|---|---|
| tắt | +1,20 | +1,05 | +1,41 | +2,48 | +3,86 | 16% |
| 2,1 | +1,62 | +1,36 | +2,00 | +2,65 | +4,14 | 23% |
| **2,6 (mặc định)** | **+2,06** | +1,85 | +2,35 | +3,17 | +5,29 | 33% |
Theo nấc đầu (2,6): 1–4 +2,73, 5–7 +2,59, 8–11 +1,30.

## 16. G2.7e-2 — đã làm (2026-11-26): kho hấp thụ + lĩnh hội công pháp tốn thời gian (§6)
- `demo/he/hap_thu.js` (HT, nạp sau mo_phong.js). **Kho** `S.hap = {tv, den, kn, mp}`: thưởng mô phỏng tu vi / cảnh giới / thuần thục vào kho thay vì nhận ngay. Cảnh giới: kho = Σ tu vi các nấc tới đích − tu vi hiện có; đầy nấc nào thì **chắc chắn lên** (không tỉ lệ, không đan, không điều kiện phụ).
- **Chủ động:** hành động "Tĩnh toạ hấp thụ / lĩnh hội (3 / 8 giờ)" ở nhà / nơi tu (chỉ hiện khi có gì để hấp thụ). Mỗi giờ: tu vi = 3 × tốc độ tu luyện mỗi giờ (DP.tuBuoi / 3 × ngộ tính, gồm tâm pháp ×T); thuần thục = 3 × KN.tienDo × T; hiệu suất theo tâm lực / tâm phiền; tốn tâm lực = 0,5 × tĩnh toạ. Thứ tự: kho tu vi → thuần thục → công pháp đang lĩnh hội.
- **Bị động:** mỗi lần tu vi tăng (tu luyện, luyện võ, trận, sự kiện) lấy thêm 0,5 × lượng đó từ kho; tu luyện kĩ năng có kho thuần thục cũng vậy.
- **Học công pháp mới — mọi nguồn** (mua, thầy truyền, cơ duyên, thưởng "Học X" từ mô phỏng): vào `S.kn_hoc` (đang lĩnh hội), cần `KN.diemHoc` điểm; mỗi giờ hấp thụ = KN.tienDo(k, 1, 1, tư chất) × T × ngộ tính. Bản sao mô phỏng vẫn học ngay (giữ nhịp mô phỏng).
- **Mô phỏng mới bỏ kho cũ** (kể cả công pháp lĩnh hội từ mô phỏng); ngăn Mô phỏng báo trước bằng chữ đỏ. Tab Đạo tu có mục "Hấp thụ / lĩnh hội" (kho, giờ ước tính).
- **Đo (số tạm):** mua võ kĩ hạ phẩm (40 điểm): 2 lần 8 giờ. Kho cảnh giới 3 → 5 (2 300 tu vi, chưa tâm pháp): 18 ngày, mỗi ngày 8 giờ hấp thụ (tự tu cùng đoạn ~30–50 ngày). Mô phỏng 97 ngày ở nấc 3 (kẹt điều kiện) cho +610 tu vi vào kho.
- Còn: NPC không có mô phỏng nên không có kho; số `HT.CF` (hapTv 3, hapKn 3, hapHoc 1, hapBiDong 0,5, tamHap 0,5) chờ chơi thử.
- **Chỉnh 2026-11-26 (người dùng):** hấp thụ chủ động ×2 (hapTv / hapKn 3 → 6); bị động: tu luyện / lĩnh ngộ nhận thêm **2 ×** lượng tu vi / lĩnh ngộ đáng nhận (0,5 → 2). **Kho ghi MỨC đạt trong mô phỏng** (`S.hap.muc = {nac, td}`, `kn[id] = {tang, td}`), phần còn hấp thụ = mức − hiện tại, tính lại mỗi lần → **tự tu tới mức đó thì kho tự xoá** (kể cả tự đột phá lên cảnh giới đích). Nhãn thưởng, nhật ký, tab Đạo tu và cảnh báo mô phỏng ghi rõ mức. Save bản đầu tự đổi. Đo: cảnh giới 3 → 5 hấp thụ chủ động **7 ngày** (trước 18); chỉ tu luyện xen kẽ (bị động ×2) **13 ngày**.

## 17. G2.7c — đã làm (2026-11-26): NPC thám hiểm nơi hiểm + tranh cơ duyên không lặp lại (C4, C5)
- `demo/he/co_duyen.js` (CD, nạp sau npc_hq.js). Hành động `tham_hiem` mở cho NPC có võ ở nút có nơi hiểm (vùng sâu, di tích, huyệt quật… hoặc vùng yêu thú: 24/187 nút, 72 NPC): tu vi 0,5 buổi (theo thể lực), bạc 0,6 × lương, 12% bị thương 2–5 ngày (**không chết** — C5); đếm điều kiện nấc 16 (bí cảnh) + trận. Công thức `hanh_dong.json`: dũng cảm, ham võ "+" → "++" (trước đó NPC không bao giờ chọn vì phần lớn điểm nằm ở tag mô phỏng `mp_*`). Đo: ở nút hiểm, thám hiểm ≈ 0,5% số việc (người gan dạ / ham võ).
- **Cơ duyên không lặp lại** (68 sự kiện `khong_lap_lai`): NPC đủ nấc + khớp vùng (`khuKhop`, tách từ `eligible` trong demo.js, dùng chung) có thể **lấy trước**: thám hiểm xác suất × 1,5, đi lại × 0,45, việc thường ngày ngoài nhà × 0,002. `S.co_chu[id] = {npc, ten, cv, ngay, node}` → người chơi không còn gặp; NPC nhận nửa thanh tu vi + 8 × lương; tin lan bằng `ghiTin`. Cơ duyên lặp lại không ảnh hưởng.
- **Mô phỏng báo trước:** trong bản sao, việc NPC lấy cơ duyên ghi riêng (`S._cdMp`, vì sổ tin chỉ giữ 40 tin) → báo cáo + Sổ thiên cơ "Ngày N: X có được cơ duyên «…» ở …" (ưu tiên ngay sau sự kiện); lần sau không xảy ra thì gạch như tin sự kiện. Dùng số ngẫu nhiên thế giới nên khớp thực tại (thử: mô phỏng báo ngày 26, thực tại đúng ngày 26 Phạm Ngọc Hà lấy; người chơi đến trước thì giữ được).
- **Đo 365 ngày:** 34/68 cơ duyên có NPC với tới (đủ nấc + vùng); NPC lấy **13–16 / năm** (hsThuong 0,002; thử 0,006 → 26, 0,02 → 40, 0,05 → 44). Tốc độ NPC không đổi đáng kể: +2,08 nấc/năm; ở nút hiểm +2,21; thiên kiêu +5,43.
- Còn: NPC lấy cơ duyên chưa nhận đúng thưởng của sự kiện (chỉ quy ra tu vi + bạc); thần công vô chủ (KD-N12) theo 27 §2c để G sau.

## 18. Sau G2.7c — người dùng nêu (2026-11-26), đối chiếu thiết kế, ĐỀ XUẤT (chờ chốt)
**Người dùng nêu:** (1) NPC lấy được cơ duyên thì nhận **đúng phần thưởng**; (2) người chơi hoặc NPC khác **có thể cướp**; (3) tin cơ duyên chỉ có khi **thật sự nhận được** (lan truyền, bắt gặp, đi dò) — cả thực tại lẫn mô phỏng, không tự nhiên biết; (4) bí cảnh / cấm địa có **thời gian mở rõ ràng**, nghe ngóng hoặc nghe chuyện phiếm dọc đường mà biết, **quy tụ nhiều NPC** tự đến theo lan truyền. Chấp nhận NPC tranh cơ duyên (đúng thiết kế thế giới).
**Thiết kế đã có (the_gioi/70, 2026-11-21):** 17 mẫu sự kiện thế giới, vòng đời `Dự trữ → Công bố (tin lan theo độ quen) → Ghi danh / chuẩn bị → Diễn ra theo pha → Kết thúc`; nguyên tắc 2: **người chơi công bằng như NPC, thấy tin theo độ quen, không có thông tin hệ thống**. Nhóm: Đại hội DH-01..05, Chiến tranh CT-01..04, **Bí cảnh BC-01 định kỳ (thiên tượng mở 10–20 ngày, 24 suất, nấc 5–14, 4–6 lần/năm), BC-02 di tích mở 5–10 ngày, BC-03 cố đô**, **Cơ duyên toàn bản đồ CD-01 thần công xuất thế (tin lan, tranh đoạt, truy sát), CD-02 linh dược chín muồi theo mùa, CD-03 truyền thừa**, Biến động BD-01..02. §4.4: tin lan qua bán tin / độ quen (vật thần thoại 0,25 / liên hệ / ngày, tin thường ~1%), trần 40 NPC theo đuổi; §4.3: người nắm vật độc nhất bị truy sát. Kế hoạch hiện chỉ có G3.2–3.3 (BC-01), G4.2 (nguồn tin theo người), G9.1 (lan truyền); **chưa có bước cho bộ lịch sự kiện thế giới (scheduler) và các mẫu DH / CT / CD**.
**Lệch của G2.7c vừa làm:** bản sao mô phỏng ghi MỌI lần NPC lấy cơ duyên (`S._cdMp`) = thông tin hệ thống → trái nguyên tắc 2 và ý (3). NPC nhận thưởng quy đổi (tu vi + bạc), không đúng thưởng sự kiện. Chưa có cướp.
**Thưởng của 68 cơ duyên không lặp lại:** tăng chỉ số vĩnh viễn 48, đổi quan hệ 37, nguyên liệu 22, hảo cảm 14, bạc 9, công hiến 8, dấu ấn 6, tư chất 5, tiết lộ tin 5, công thức 4, thú cưỡi 2, vật phẩm 1, thần công 1. Trung bình 8,5 bước.

### Đề xuất
- **A. Tin lan theo người (nền chung cho mọi sự kiện):** mỗi tin thế giới (X lấy cơ duyên, bí cảnh sắp mở, đại hội…) có danh sách người biết + ngày; mỗi ngày người biết kể cho người cùng nút / quan hệ với xác suất theo độ "nóng" của tin (vật thần thoại cao, chuyện thường thấp), giảm dần theo ngày. Người chơi biết khi: **bắt gặp** (cùng nút lúc xảy ra), **chuyện phiếm** (ở quán / chợ / dọc đường có người biết — xác suất), **dò tin** (nghe ngóng / mua tin ở nơi có người biết — cao hơn, tốn bạc), sau này G9 người quen kể. **Bản sao mô phỏng dùng đúng luật này** — chỉ mang ra những tin nhân vật bản sao đã nghe (bỏ `S._cdMp`); lợi thế mô phỏng = nghe được sớm + có ngày.
- **B. NPC nhận đúng thưởng:** áp thưởng sự kiện cho NPC theo loại: chỉ số vĩnh viễn / tư chất → chỉ số NPC; nguyên liệu, vật phẩm, thú cưỡi → túi NPC; bạc; công pháp / thần công → `p.kn`; hảo cảm / quan hệ / dấu ấn / công hiến → bỏ hoặc quy đổi nhỏ (chỉ có nghĩa với người chơi). NPC đi một cơ duyên mất số ngày ≈ số bước (không lấy tức thì) → trong thời gian đó người khác biết tin có thể chen vào.
- **C. Cướp / tranh đoạt:** chỉ **vật** cướp được: nguyên liệu, vật phẩm, thú cưỡi, bạc, thần công (theo 27 §2c: thắng thì giết lấy hoặc ép dâng / tự phế). Chỉ số đã tăng, tư chất, công thức đã học, quan hệ: không cướp được. NPC biết tin + tham / hiếu chiến → hành động "tranh đoạt" người đang giữ (trận NPC–NPC, thua bị thương, thù hận). Người chơi: thấy người giữ (qua tin) → hành động "Đoạt" ở nút người đó. Người chơi giữ vật thì nằm trong danh sách bị nhắm (nối an_y / G5 kẻ tìm tới).
- **D. Sự kiện thế giới có lịch (doc 70):** thêm bước **G3.0 Bộ lịch sự kiện thế giới** (dự trữ từ đầu ván, công bố có ngày mở, tin lan theo A, NPC biết tin được thêm lựa chọn "đến dự / tiến vào / tranh đoạt" vào bộ chọn — tự quy tụ), làm trước G3.2 (BC-01) rồi mở dần DH-04, CD-02, CD-01.

### Câu cần chốt
- E1. Thứ tự: A + B (sửa G2.7c) → C → G2.7d đo → G3.1 → **G3.0 lịch + BC-01** (gộp với G3.2)? Hay làm luôn lịch sự kiện trước G2.7d?
- E2. Cướp được những gì: chỉ **vật** (nguyên liệu, vật phẩm, thú cưỡi, bạc, thần công) như đề xuất?
- E3. NPC đi cơ duyên mất thời gian (≈ số bước, người khác chen được) hay lấy tức thì như hiện nay?
**Chốt (người dùng 2026-11-26): "làm toàn bộ theo đề xuất"** — E1 thứ tự A + B → C → G2.7d → G3.1 → G3.0 lịch sự kiện + G3.2 BC-01; E2 chỉ cướp **vật**; E3 NPC đi cơ duyên **mất thời gian ≈ số bước**, người khác chen được.

## 19. G2.7c-2 — đã làm (2026-11-26): A tin lan theo người + B NPC nhận đúng thưởng + E3 theo đuổi mất thời gian
- `demo/he/tin_lan.js` (TL): tin thế giới `S.tin_tg[id] = {t, ngay, node, nong, loai, biet: {NPC: ngày}, nc, cach, mp}`. Lúc xảy ra: người ở nút biết (chứng kiến), người chơi ở đó = **tận mắt**. Mỗi ngày (sau npcSim): người biết kể cho người cùng nút (0,12 × độ nóng × 10 mỗi người biết) và cùng thế lực (0,04…), nguội ×0,97/ngày, thôi lan sau 45 ngày, còn nhớ để kể khi được hỏi 150 ngày. Người chơi biết khi: **tận mắt** · **chuyện phiếm** (mỗi ngày, theo số người biết ở nút mình) · **đi đường** tới nút mới · **dò tin** (Mua tin → chắc chắn nếu có người biết; hành động mới "Nghe ngóng chuyện giang hồ (2 giờ)" ở quán trọ / chợ, 70%). Không còn ai tự nhiên biết.
- **Mô phỏng:** bỏ `S._cdMp`; chỉ mang ra tin nhân vật bản sao thật sự nghe (cờ `mp`), ghi "bản sao tận mắt thấy / nghe được ngày N". Đo: mô phỏng 57 ngày ở làng → 0 tin cơ duyên (đúng, không ai kể).
- **E3:** NPC **bắt đầu theo đuổi** (`S.co_chu[id].tt = 'dang'`, ≈ số bước × 0,5 ngày, ví dụ 26 → 29); trong lúc đó người chơi vẫn gặp được, hoàn tất trước thì NPC trắng tay; người chơi đang làm dở thì NPC chờ.
- **B:** NPC nhận đúng thưởng sự kiện: chỉ số vĩnh viễn (`p.pv`, trần 5%), tư chất → ngộ tính, nguyên liệu / vật phẩm / thú cưỡi / nhẫn trữ vật vào `p.tui` (+ `p.bau` danh sách vật cướp được), bạc theo dải, thần công vào `p.kn`, công thức `p.ct`; hảo cảm / quan hệ / dấu ấn / công hiến / tiết lộ tin bỏ. Bỏ thưởng quy đổi tu vi cũ.
- Đo 365 ngày: 18 cơ duyên bị NPC lấy; tin lan trung bình 53 người (tối đa 115; tin ở thôn 3–7 người). Bot 60 ngày 0 lỗi.
- Còn: chỉ số `p.pv` chưa áp vào trận người chơi đánh NPC (chien.js taDich chưa nhận NPC).

## 20. G2.7c-3 — đã làm (2026-11-26): C cướp / tranh đoạt vật (E2)
- `demo/he/tranh_doat.js` (`window.TDO`). Chỉ **vật** cướp được (nguyên liệu, vật phẩm, thú cưỡi, nhẫn trữ vật trong `p.bau` / `S.bau`; thần công của NPC — thua thì ép dâng / tự phế). Tin có người giữ (`chu`, `vat`) do cơ duyên / đoạt sinh ra, lan theo người (he/tin_lan.js).
- **NPC:** hành động mới `tranh_doat` (`hanh_dong.json`: tham ++, hiếu thắng / ham võ / âm hiểm / cơ hội / dũng cảm +, chính trực −−, nhân từ / nhát gan / trọng nghĩa −), chỉ có khi biết tin + người giữ ở cùng nút hoặc nút kề + không yếu hơn quá 1 nấc; đi tới, trận NPC–NPC (bội số cảnh giới × chỉ số vĩnh viễn × tình trạng × ngẫu nhiên), thắng lấy một vật (ưu tiên thần công), thua bị thương 3–7 ngày; hai bên thành thù; tin "X đoạt «vật» từ tay Y" lan. Mỗi tin tối đa 40 lần tranh đoạt. Đo 365 ngày: 58 lần ra tay, 15 lần thành (có cảnh giành qua giành lại giữa hai người cùng chùa).
- **Người chơi đoạt:** biết tin + đứng cùng chỗ người giữ → nút "▸ Đoạt «vật»" trong hộp thoại NPC → trận thật; thắng lấy vật (thần công phải lĩnh hội), thù hận như hành hung + việc ác `doat_vat`; tin "Một thợ rèn đoạt …" lan → người chơi thành người giữ.
- **Người chơi bị nhắm:** hoàn tất cơ duyên có vật quý → tin "Có thợ rèn lạ mặt có được cơ duyên …"; NPC biết tin + tham / hiếu thắng ở gần → đi tới, thèm muốn ≥ 70 → kẻ tìm tới loại "thèm muốn" (an_y.js); thua trận ở đó thì mất vật. Thần công của người chơi chưa bị đoạt (để sau).
- Bot 60 ngày 0 lỗi.

## 21. G2.7d — đo cuối 4 đường (2026-11-26, mọi hệ thống mới: tu vi + điều kiện, tâm lực / tâm phiền, học phí, rảnh thì đi tu, hấp thụ, tin lan, cơ duyên, tranh đoạt)
| Đường (365 ngày) | Kết quả |
|---|---|
| NPC tất cả (561) | **+2,00 nấc / năm** (tối đa +8); theo nấc đầu: 1–4 +2,72 · 5–7 +2,53 · 8–11 +1,23 |
| NPC ngộ tính thường (431) / khá (85) / kém (38) | +1,95 / +2,19 / +1,63 |
| NPC thiên kiêu (7) | **+4,71** (tối đa +7) |
| NPC dân làng / đệ tử môn phái | +1,85 / +2,85 |
| Người chơi **không mô phỏng** (cày xen kẽ tĩnh toạ / luyện võ / điều tức, tâm pháp trung phẩm, **ép đủ điều kiện nấc** = giới hạn trên) | nấc 3 → **11** (ngày lên: 4: 18 · 5: 29 · 6: 44 · 7: 71 · 8: 92 · 9: 144 · 10: 214 · 11: 304) |
| Người chơi **có mô phỏng** (mỗi 7 ngày, lấy thưởng cảnh giới / tu vi, hấp thụ 3 giờ mỗi sáng; 46 lần, 4 lần thưởng cảnh giới) | nấc 3 → **11** nhưng sớm hơn: 4: 7 · 8: 90 · 9: 101 · 10: 171 · 11: **212**; sau đó nấc 11 → 12 (320 000 tu vi) chưa xong |
| Trong năm | 17 cơ duyên NPC lấy, 15 vụ đoạt thành |
- Đọc: người chơi chăm chỉ ≈ +8 nấc / năm (nấc thấp), gấp ~4 lần NPC thường, gần gấp đôi thiên kiêu; mô phỏng rút ngắn tới ~30% thời gian ở giai đoạn giữa nhưng **đều chậm lại mạnh từ nấc 11 (đại cảnh giới Hoá Kình)** vì lượng tu vi ×2,1 mỗi nấc còn tốc độ ×1,75. Đó là đường cong do số tạm `DP.CF.can / tuGoc / tuTi` quyết định.
- **C3 (thang thời gian) chờ người dùng chọn:** giữ nhịp này (≈ 1 năm từ thợ rèn tới Thông Mạch đỉnh, Hoá Kình là bước rất dài) hay kéo dài / rút ngắn. Chỉnh bằng `DP.CF.can` (lượng cần), `tuTi` (tốc độ tăng theo nấc), `CHON.CF.nguongTu` (NPC tu nhiều / ít), `HT.CF` (sức mạnh mô phỏng).

## 22. G3.1, G3.0 + G3.2 — đã làm (2026-11-26)
- **G3.1** (`he/mo_phong.js`): mô phỏng dừng ở mọi lựa chọn (sự kiện, kẻ tìm tới, nộp vật thiếu, máu thấp, **trọng thương**) → báo cáo có nút "Chọn: …" → **nghe tiếp từ đúng chỗ, không thêm phí**: chạy lại tất định từ thế giới lúc nghe (giữ trong bộ nhớ) + cùng hạt + danh sách lựa chọn đã chọn. Làm việc khác ở thực tại thì "đài tắt" (`MP.dau`).
- **G3.0 lịch sự kiện thế giới + G3.2 BC-01** (`he/bi_canh.js`, `window.BC`): `S.sktg.lich` dự trữ từ đầu ván theo hạt thế giới (5 bí cảnh / năm, ≤ 3 mở cùng lúc, nút núi / rừng / đầm / vùng yêu thú ở Đại Dực, vật độc nhất = bí tịch phẩm cực nấc 5–14). Pha: **dấu hiệu** (7 ngày trước: tin "Thiên tượng lạ … cửa hiện ngày …, mở …, đóng …, 24 suất, nấc 5–14" lan theo người) → **cửa hiện** (3 ngày: đến theo thứ tự giữ suất; hết suất thì khiêu chiến người giữ suất yếu nhất — tỉ thí, không chết) → **mở cửa** 10–20 ngày (3 tầng: vùng ngoài / vùng sâu / di tích; di tích có vật độc nhất) → **đóng**: ai còn trong bị kẹt (người chơi: mất vật lấy trong bí cảnh + trọng thương, đã trọng thương thì chết; NPC: trọng thương) → **hậu quả**: tin "X mang «vật» ra khỏi bí cảnh" có chu / vat → tranh đoạt (G2.7c-3).
- Người chơi chỉ thấy cửa khi đã biết tin; hành động ở cửa: Xem cửa / Giữ suất / Khiêu chiến giành suất / Tiến vào; bên trong: Thám hiểm tầng (4 giờ; tu vi, nguyên liệu, tư chất, vật độc nhất 35% ở di tích khi thắng) / Rút ra (không vào lại). Đang ở trong không đi xa được. Lưu / tải dựng lại địa điểm.
- NPC: hành động mới `den_bi_canh` (`hanh_dong.json`: tham ++, tò mò / hiếu thắng / ham võ / dũng cảm / cơ hội +, nhát gan −−), chỉ khi biết tin + đủ nấc + cách ≤ 5 nút; bối cảnh ×4 (sự kiện lớn hút người); trần 40 người theo đuổi. Bên trong: bị thương theo tầng, có thể lấy vật độc nhất. NPC chưa chết (vòng đời 33 §3 chưa làm).
- **Đo 300 ngày:** bí cảnh ở nút lớn (Thạch Hành Sơn) đủ 24/24 suất, 40 người theo đuổi, vật độc nhất vào tay một dân làng rồi bị tranh đoạt qua lại (Hộ Viện Võ Sư ↔ Thần Kiếm Quốc Sư); bí cảnh ở thôn xa chỉ 1–6 người. Bot 60 ngày 0 lỗi.
- Còn: G3.3 bí cảnh trong mô phỏng (nhân vật bản sao chưa tự vào bí cảnh); NPC chưa khiêu chiến suất của người chơi; các mẫu DH / CT / CD-01..03 / BD của doc 70 chưa có (khung lịch đã sẵn).

## 23. Tu luyện dài ngày + ngộ tính người chơi 1/3 + hấp thụ nhanh hơn (2026-11-26, người dùng)
- `demo/he/tu_dai.js` (TDN): hành động "Tu luyện / hấp thụ dài ngày…" ở nhà / nơi tu → ngăn có **thanh kéo**: kéo theo số ngày (hiện tu vi, lĩnh ngộ, lĩnh hội ước nhận) hoặc theo lượng tu vi (hiện số ngày). Hai chế độ: tu luyện thường (tĩnh toạ, điều tức, tĩnh toạ, điều tức — không sinh tâm phiền) / hấp thụ – lĩnh hội (hấp thụ 4 giờ, tĩnh toạ, điều tức, hấp thụ 4 giờ). Ước tính = chạy thử 1 ngày trên bản sao (~16 ms). Chạy thật từng ngày, dừng khi có sự kiện, kẻ tìm tới, bị thương, tu vi đầy, kho hết, đạt lượng đã kéo.
- **Ngộ tính người chơi ×1/3** (`NHQ.CF.ngoNguoiChoiHs`, thợ rèn 38–46 → 13–15; save cũ tự đổi; chế độ dễ sau này đặt lại 1). Hệ số tu vi theo ngộ tính hạ sàn 0,5 → 0,2 (ngộ 14 → ×0,28); tỉ lệ đột phá −7%.
- **Hấp thụ ×2 nữa** (hapTv / hapKn 6 → 12) và **không phụ thuộc ngộ tính** ("phế vật có hệ thống"). Ví dụ nấc 3: tu luyện thường ≈ 7 tu vi / ngày, hấp thụ ≈ 400 / ngày; kho cảnh giới 3 → 4 xong trong 2 ngày.
- **Đo 365 ngày (ép đủ điều kiện):** không mô phỏng 3 → **8** (4: 39 · 5: 89 · 6: 177 · 7: 228 · 8: 291); có mô phỏng (mỗi 7 ngày) 3 → **9** (4: 8 · 5: 13 · 6: 20 · 7: 32 · 8: 84 · 9: 159), sau ngày 159 gần như đứng.
- **Phát hiện:** thưởng mô phỏng = mức nhân vật bản sao đạt được; bản sao cũng có ngộ tính 1/3 và sống theo hướng (không cày tối ưu) nên ở nấc cao chỉ đạt rất ít (ví dụ 107 ngày bản sao → +9 600 trong khi cần 72 000), hấp thụ nhanh cũng không bù được. Thiết kế cũ có sàn: A#9 "tu vi thưởng = max(30% tích được, độ sâu × cần / 400)". Chờ người dùng chọn cách để hệ thống bù cho phế vật.
- Tốc độ lên cảnh giới **khó dần**: lượng cần ×~2,1 mỗi nấc, tốc độ thu ×1,75 mỗi nấc (+ tâm pháp) → mỗi nấc lâu hơn nấc trước ~1,2 lần; sang đại cảnh giới mới còn thêm điều kiện ×1,5.

## 24. G3.3 bí cảnh trong mô phỏng + NPC khiêu chiến suất người chơi (2026-11-26)
- `he/bi_canh.js` `BC.mpBuoc` (móc vào vòng bản sao trong `he/mo_phong.js`): nhân vật bản sao biết tin bí cảnh (theo luật tin lan) và đủ nấc → **dừng hỏi** "Đi giành suất / Bỏ qua"; đi thì tự đi đường, giữ suất hoặc khiêu chiến giành suất, chờ cửa mở → **hỏi** "Tiến vào / Không vào" → bên trong tự thám hiểm tầng, mỗi tầng sau 1 ngày **hỏi** "Đi sâu hơn / Ở lại / Rút ra"; trọng thương trong bí cảnh **hỏi** "Rút ra / Liều đi tiếp"; cửa sắp đóng **hỏi** "Rút ra / Liều ở lại". Chọn xong nghe tiếp (G3.1). Chế độ đo tự chọn mặc định (đi, vào, đi sâu, trọng thương / sắp đóng thì rút).
- **Đo tỉ lệ chết (nấc 10, mẫu nhỏ 3 + 3):** thận trọng 0/3 chết trong bí cảnh; liều (trọng thương vẫn đi tiếp, ở lại khi sắp đóng) 3/3 chết trong bí cảnh → mốc ≈ 43% (t201) nằm giữa, phụ thuộc lựa chọn người chơi. Nấc 6: hết suất từ ngày cửa hiện (24 NPC đã chờ sẵn), khiêu chiến thua → không vào được. NPC thường lấy được vật độc nhất trước (đã hạ cơ hội NPC 0,05 → 0,02 / ngày, bản sao hỏi đi sâu sau 1 ngày thay vì 2).
- **NPC khiêu chiến suất người chơi:** NPC hết suất, người chơi là người giữ suất yếu nhất → người chơi có mặt ở nút: hộp thoại "Nhận tỉ thí / Nhường suất" (thắng giữ, thua / nhường mất suất; tỉ thí không chết); vắng mặt: mất suất, tin vào Sổ thiên cơ ("Suất … bị X giành mất vì bạn không có mặt ở cửa"). Trong bản sao, hộp thoại này là điểm dừng hỏi như kẻ tìm tới.
- Bot 60 ngày 0 lỗi JS (bot kẹt ở sự kiện cần nộp thuốc thiếu bạc — lỗi cũ của bot).

## 25. G4.2 — nguồn tin theo người (2026-11-26; 11 §4, A#20, A#24)
- `he/tin_lan.js` mở rộng. Mỗi nguồn có **độ tin** (xác suất người chơi nhận bản đúng) và **độ trễ**:
  | Nguồn | Cách có | Phạm vi | Độ tin | Trễ |
  |---|---|---|---|---|
  | Tận mắt | có mặt lúc xảy ra | nút mình | 1 | 0 |
  | Chuyện phiếm / người qua đường | tự nhiên mỗi ngày / khi tới nút | người biết ở nút | 0,8 / 0,75 | 0 |
  | Dò ở quán (Nghe ngóng chuyện giang hồ ở quán trọ, chợ, dịch trạm; Mua tin ở quầy thường) | hành động, rẻ | người biết ở nút | 0,85 | 0 |
  | **Khất Hành Bang** (7 văn phòng, điểm liên lạc) — "Hỏi tin Khất Hành Bang" | rẻ (0,15 × quà) | **trong 2 nút**, tới 3 tin | 0,65 | ≥ 2 ngày |
  | **Thiên Nhĩ Các** (14 văn phòng, quầy tin) — "Mua tin Thiên Nhĩ Các" | đắt (3 × quà) | **khắp nước** | 1 | 0 |
  | **Người quen** (thân thiện / tin cẩn, cùng nút) — tự ghé báo (A#20 tipVisit) | mỗi ngày tối đa 1, tin liên quan (nóng, bí cảnh, cơ duyên, đoạt, gần) | tin họ biết | 0,9 / 1 | 0 |
- **Tin sai** (A#24): lệch các ngày ±1–3 (tin bí cảnh có ngày) hoặc nhầm người (tin "X làm gì"); tin sai không đánh dấu "rõ" trong Sổ. Nghe lại từ nguồn chắc chắn (tận mắt, Thiên Nhĩ Các, mô phỏng — mô phỏng luôn đúng) → mục cũ gạch **SAI** "— sai, đã rõ nhờ …".
- **Thiên Nhĩ Các bán tin về người chơi** (11 §4): tin "người chơi giữ vật" đã có ≥ 5 người biết → mỗi ngày 30% Thiên Nhĩ bán cho ≤ 2 kẻ tham / hiếu thắng trong 2 nút → họ có thể đi tranh đoạt (G2.7c-3).
- Sổ thiên cơ: nhãn nguồn mới "người quen báo", "Khất Hành Bang", "Thiên Nhĩ Các". Bot 60 ngày 0 lỗi JS.
