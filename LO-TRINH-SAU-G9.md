# Lộ trình sau G9 — đề xuất + việc bỏ ngỏ (2026-11-27)

> File làm việc chính cho các phiên tiếp theo (thay phần "Bước kế" của `KE-HOACH-HOM-NAY-*`). Mỗi mục: **nguồn thiết kế · trạng thái · demo đã có · việc cần làm · phụ thuộc · câu hỏi cần chốt**.
> Quy tắc giữ nguyên (CLAUDE.md, `KE-HOACH-AP-THIET-KE.md` §1): mỗi bước một mục tiêu kiểm được; đọc mục nguồn trước khi code; mâu thuẫn / demo lệch nền tảng → dừng hỏi; số chưa chốt đặt tạm trong `CF`; đang bàn cơ chế thì chưa chỉnh số; cơ chế mới chưa có trong thiết kế → viết đề xuất `the_gioi/8x-*.md` cho người dùng duyệt trước rồi mới code; xong bước: bot 60 ngày 0 lỗi + kiểm giao diện → `TODO.md` + ✅ bảng §5 + cập nhật mục "Đang ở" cuối file này → tự commit (không push).
> Thứ tự dưới đây **người dùng đã duyệt nguyên** (2026-11-28).

## 0. Đã xong tới đâu (tóm tắt)
G0–G9 xong (bảng `KE-HOACH-AP-THIET-KE.md` §5). Thêm ngoài kế hoạch gốc, đã duyệt: thân phận G8.1, quan hệ cặp NPC + bể hảo cảm / thù G9.1a/a+, quen ≠ biết G9.1b, NPC tìm đến G9.2, NPC gây chuyện G9.3, trần hảo cảm theo hành động, tầng quan hệ + ân / oán + phản bội (`the_gioi/80` A), danh vọng (`the_gioi/80` B), G10.1 kinh tế giá cố định (`he/kinh_te.js`).

## 1. Thứ tự đề xuất (nền trước, việc dựa lên sau)

### Bước 1 — G10.2 (P6) túi 10 ô + nhẫn trữ vật + thú cưỡi — ✅ 2026-11-28 (`he/hanh_trang.js`)
- **Chốt 2026-11-28:** 1 loại = 1 ô, chồng tối đa 9999; công pháp, vũ khí, thú cưỡi, nhẫn, trang phục không chồng (mỗi món 1 ô); đi đường theo giờ; mị lực M2 để sau.
- Nguồn: B§7, `the_gioi/39` §2–4 (CHỐT): túi gốc 10 ô, mỗi nhẫn +30 ô, 5 dải nhẫn; thú cưỡi chỉ để đi đường (không trận, không chỉ số, không ăn, không bị thương), 5 dải, ĐX cần nấc ≥ 1/5/8/12/16, nhân tốc 1,5/2/2,5/3/4; ô trang bị mới (thú cưỡi, nhẫn) ngoài 4 ô ngoại vật; mua ở Trân Bảo Các (giá `KTE.gia('thu_cuoi'|'nhan_tru_vat', dải, màu)`).
- Demo: `S.tui` không giới hạn ô; đi đường `di()` ngày = km/80.
- Cần làm: giới hạn ô (vật xếp chồng thế nào — hỏi), nhẫn, thú cưỡi giảm ngày đi; Trân Bảo Các bán. Mị lực M2: trang phục (the_gioi/79 M2 ghi "trang phục P6") — hỏi có làm trong bước này không.
- Vì sao trước: giới hạn túi là chặn tự nhiên cho buôn bán (bước 6) và đồ rơi.

### Bước 2 — G10.3 (P7) chế tác: luyện đan, rèn đúc, tư chất nghề — ✅ 2026-11-28 (`he/che_tac.js`, `the_gioi/81`)
- **Chốt 2026-11-28:** nguyên liệu gọi giai (phẩm đã dùng cho công pháp), màu hiện bằng nền ô; thất bại không ra sản phẩm; làm chế tác + ô vũ khí, pháp bảo trong trận để sau; đề xuất gọn (công thức dải 1–2 mua, lò theo tầng), NPC chế tác để sau (bước 6).
- Nguồn: C§2.3–2.4, `the_gioi/34` §2, `35` (hai tư chất nghề ĐÃ CHỐT; khung chế tác ĐX): công thức + nguyên liệu có màu + lò cấp 1–3 (phàm / linh / bảo) + thời gian + tâm / thể lực → thành phẩm (nấc + màu = min(màu NL chính, trần lò, trần nghề) rồi tung ±1). Tư chất đan tối thiểu theo dải 10/25/45/65/85; thời gian 2/4/8/16/24 giờ; ra mẻ nhiều viên; thất bại mất một phần NL, ra phế phẩm trắng. Rèn: nung–rèn–tôi (thể lực), 7 binh khí × 5 dải, không độ bền. Pháp bảo do rèn đúc làm. Tư chất nghề tăng khi làm nghề = "cấp nghề". 17 công thức đan, 64 rèn (`DATA_HE.cong_thuc`).
- Demo: 19 tư chất (`he/nv.js`, có 2 tư chất nghề); chỉ "Thuê lò chế Thuốc cầm máu" và "Rèn đồ sắt bán" (`he/sinh_hoat.js`).
- Câu hỏi chốt: tỉ lệ thành công; nơi học công thức hiếm; NPC chế tác (nguồn kinh tế thế lực) làm luôn hay sau.

### Bước 3 — Vòng đời NPC + kế vị + bắt giam người chơi — ✅ 2026-11-28 (`he/vong_doi.js`)
- **Chốt 2026-11-28:** thọ 90/120/160/220/300; kế vị chuỗi theo cấp; thua quan binh thì bị bắt (treo thưởng → bước 4); trả giá vật + tin, thần phục sau.
- Nguồn: `the_gioi/33` §3 (CHỐT: tuổi + thọ nguyên theo cảnh giới; NPC chết → NPC mới cùng nước 18 tuổi; NPC thân phận chết → NPC tự do cấp kề + cảnh giới + tính cách hợp được gán, chuỗi trống kéo xuống; không có trẻ em), `37` §3.1 (kế vị: chức vụ gần nhất, rồi NPC tự do điểm cống hiến × cảnh giới); G5.8 để sau: bắt giam người chơi, trả giá bằng vật / tin / thần phục; KE-HOACH §G "ghi để sau 2026-11-26" (NPC chết trong bí cảnh / khi kẹt).
- Demo: NPC chết rời thế giới (`KT.choChet`), không ai thế chỗ; ~6 NPC chết / năm do G9.3 + người chơi giết; `p.giam` đã có cho NPC (G9.3).
- Vì sao sớm: số NPC giảm dần, chức vụ trống, sự kiện gắn chức vụ có thể hỏng.

### Bước 4 — G10.5 (P10) nhiệm vụ + chức vụ thế lực giai đoạn 1 (+ kết nghĩa / bái sư, danh vọng → uy tín) — ✅ 2026-11-28 (4a `he/the_luc_cv.js`, 4b `he/nhiem_vu.js`, 4c `he/nhan_mach.js`)
- Nguồn: B§1.2 (ĐÃ DUYỆT GĐ1), `the_gioi/19` §2 (cấp 1–7 × vai trò × lĩnh vực), `20` §2 (thăng cấp bằng uy tín: 7→6 30 uy tín / 15 ngày; 6→5 140 / 45 + người giới thiệu cấp ≥ 4; 5→4 380 / 100 + nhiệm vụ khó + giới thiệu cấp ≥ 3; nấc tối thiểu giữ cấp; lương tháng 2 × hệ số tầng × hệ số cấp), `40` (L1–L6 nhiệm vụ thường xuyên, rủi ro), `36` §4.2 (thưởng theo bên: cống hiến / bạc); A#55 + `the_gioi/80` A2 (kết nghĩa / bái sư / đạo lữ → tầng tri kỷ); `80` B4 (danh vọng vào uy tín, đăng nhiệm vụ).
- Demo: gia nhập, cống hiến `S.ch`, quan hệ thế lực `S.qh`; `ddQuyen` 'chuc_vu' trả "demo chưa có chức vụ".
- Câu hỏi mở đã ghi trong B (câu 1): tốc độ lên nấc thật lệch tiêu chí 60–120 ngày lên cấp 4 → hạ nấc tối thiểu cấp 5/4 hay coi cấp 4 là mục tiêu dài.

### Bước 5 — G10.4 (P8) bản đồ 4 tầng + chốt chặn vào vùng
- Nguồn: B§4, `the_gioi/11` §2–4 (độ nguy hiểm theo nút; **quyền hạn vào nút [ĐX]**: lệnh bài, thư giới thiệu, thân phận, hối lộ, vũ lực; đánh canh cửa → thù cấp 3–4 lan mạnh; cấm địa môi trường không có thù; tag `can_quyen_han`), `18` §3–4 (trấn T3 làm chốt khi đại kiếp), `36` §6 (một chặng có thể tốn cả ngày; nhiều phương tiện), `38` §2 (truyền tống C1–C3).
- Demo: chặn chỉ ở cấp địa điểm trong khu (`ddQuyen`: công khai / thù hận ≥ 30 / cảnh giới ≥ 5 / thành viên / người quen / trả phí); lính tuần tra chặn tội đồ (`chanDuong`); cảnh báo vùng yêu thú (`nhanRa`). **Đi vào nút không có chốt.**
- Nối sẵn: thư giới thiệu từ G9.2 (`gioi_thieu_*`), thân phận G8.1, danh tiếng tội đồ, hối lộ = bạc, vũ lực = trận + thù (G5.8 / G9.3).
- Cần viết đề xuất (`the_gioi/8x`) vì 11 §3 mới là ĐX: nút nào có chốt, phí / thuế qua ải, hàng cấm, ai canh.

### Bước 6 — Kinh tế vùng: mỏ / kho vùng, giá theo khan hiếm, vận chuyển, đấu giá (thay G7)
- Nguồn: `the_gioi/36` §4.3 + `38` §1 (CHỐT: mỏ có trữ lượng + min/max người; thế lực phân bổ "số lao động"; kho vùng có ngưỡng; dùng 2/3 trữ lượng thì sinh mỏ mới), `70` DH-05 (Hội đấu giá thiên hạ: thương hội, người trúng vật bị theo dõi), KE-HOACH Q1 (giá cố định — **cần người dùng chốt lại**: 2026-11-27 người dùng hỏi "kinh tế liên vùng / thế lực sinh đổi giá, không ngẫu nhiên").
- **Đề xuất (chưa duyệt):**
  - Giá một món ở một vùng = giá bảng × hệ số khan hiếm kho vùng (kho đầy rẻ, cạn đắt; khoảng 0,7–1,5). Kho đổi theo việc có nguyên nhân: thế lực khai thác, chiến tranh / bị đồ, đường bị chặn (bước 5), người mua gom, đại kiếp. Người chơi biết giá nơi khác qua tin (`TL`).
  - **Buôn chênh lệch không chỉ tốn thời gian** (người dùng hỏi): cửa hàng chỉ thu mua 50% nên mua – chở – bán lại cho cửa hàng gần như không lời (cần chênh > 2 lần). Lời thật qua: bán cho thương hội / NPC buôn (36 §4.1 "người với người: NPC tự định giá"), nhiệm vụ vận tiêu / đặt hàng (40 L6), thân phận thương nhân (sellMul G8.1). Giới hạn + rủi ro: túi (bước 1), chợ giới hạn số / ngày, chở hàng quý → chú ý / thèm muốn → cướp đường (G5), phí / hàng cấm ở chốt (bước 5).
  - **Đấu giá Trân Bảo Các:** phiên định kỳ (ví dụ mỗi tháng) cho hàng phẩm vàng, cơ duyên, thú cưỡi hiếm; người trả giá là NPC thật theo bạc / tính cách (tham, hư vinh, hiếu thắng) / nhu cầu; thắng món quý → chú ý / thèm muốn → truy sát, Thiên Nhĩ Các bán tin. Hội đấu giá thiên hạ (DH-05) là bản lớn.
  - Kèm G7.3 bán tin, G7.4 vay bạc (A#28, A#29) và tagFx còn chờ cơ chế (G8.1: loan, infoPrice, watchInfo, intel, weaponMul, hold).
- Phụ thuộc: bước 1, 4, 5. Viết `the_gioi/8x-kinh-te-vung.md` cho người dùng duyệt trước.

### Bước 7 — Quản lý thế lực giai đoạn 2 → 3 (khi có chức vụ)
- Nguồn: B§1.3, `the_gioi/19` §4–5, `21` (ĐX, chưa duyệt): cây đơn vị (thế lực → phân đà → bộ phận → nhóm; cấp 5 nhóm nhỏ, cấp 4 bộ phận, cấp 3 phân đà, cấp 2–1 cả thế lực); tài nguyên rút gọn (nhân lực = một số, vật tư theo loại tổ chức; CHỐT); phân bổ hai chiều; bổ nhiệm / điều chuyển (CHỐT bổ nhiệm = gán người); cấp trên làm được việc cấp dưới (CHỐT); không uỷ quyền (CHỐT); **thẻ quyết định mỗi kỳ** 4 nhóm (phân bổ, nhân sự, chỉ đạo, đối ngoại từ cấp 3), chỉ số nhân lực / ngân quỹ / uy tín / an ninh / thù hận; cấp ≥ 3 mất tự do đi lại, gánh thù thế lực, bắt buộc chọn phe.
- Câu hỏi mở (B câu 4): xin cấp tài nguyên, hậu quả bỏ thẻ, mức ép cấp dưới, nhịp tuần / tháng, từ cấp nào chọn phe, lên cấp 1 thế lực có sẵn không, soán ngôi.
- Phụ thuộc: bước 4 (chức vụ), bước 6 (tài nguyên / mỏ).

### Bước 8 — Thế lực tự phát (C5) + bành trướng / vùng chiến / đồ sát
- Nguồn: `the_gioi/09` (CHỐT hướng: đủ 4 — động cơ, chỗ đứng "điểm hở", người theo ≥ 3 NPC cùng cảnh ngộ, cái cớ qua sự kiện; 6 loại; giới hạn cứng / nút / nước / thế giới; vòng đời lớn lên / bị diệt / tan rã / quy phục; phản ứng thế giới), `37` §2 (người chơi lập băng: sức hút S = 0,5 cảnh giới top 10 + 0,5 danh tiếng top 10 — dùng danh vọng `80` B), `36` §5 (bành trướng ~7 ngày, quy thuận / sáp nhập, vùng chiến), `24` (đồ làng / trấn / thành: năng lực + động cơ + cơ hội; phản ứng người trong khu).
- Demo: **chưa có**, danh sách thế lực cố định từ dữ liệu.
- Phụ thuộc: bước 3 (vòng đời NPC), 5 (lãnh thổ / chốt), 6 (tài nguyên), 7.

### Bước 9 — Sự kiện thế giới còn lại (`the_gioi/70`)
- Đại hội DH-01..05 (gồm Hội đấu giá thiên hạ), chiến tranh CT-01..04, cơ duyên toàn bản đồ CD-01..03, biến động BD-01..02. Khung lịch `he/bi_canh.js` (`S.sktg.lich`, pha, tin lan, hành động NPC theo tin) đã sẵn. Chốt `70` §11 (không chết trong tỉ thí, danh hiệu theo hạng, chiến tranh từ áp lực, tuyên chiến cách 3 ngày…).
- Phụ thuộc: 6–8 (chiến tranh cần thế lực động; đấu giá cần kinh tế vùng).

### Bước 10 — Cảnh giới cao + đại cục
- M4 Hóa Kình, M5 Đại Tông Sư (C§7, cần chốt §7), đại kiếp / đại cục (B§9; câu hỏi mở 5), chuỗi Mệnh lệnh (`54`; câu hỏi mở 7), nấc 19 / "trùm bản đồ" (`15` §8.1), M6 dung hợp võ học.

## 2. Việc nhỏ — xen vào khi làm tới hệ liên quan
| Việc | Nguồn | Gắn vào |
|---|---|---|
| Kết nghĩa / bái sư / đạo lữ (lên tri kỷ) | A#55, `80` A2 | bước 4 |
| Tầng quan hệ cho NPC ↔ NPC | `80` A7 | sau bước 3 |
| Danh vọng → lập băng / đăng nhiệm vụ / uy tín / nấc 15 | `80` B4 | bước 4, 8 |
| Mị lực M2 (trang phục) / M4 (tin lan, độ quen, buôn bán) | `79` | bước 1 / 6 |
| Lời kể truyền nhiều bước (A nghe B kể rồi kể lại) | G9.1b | bất kỳ |
| Trả giá bằng vật / tin / thần phục khi thua | G5.8 | bước 3 |
| Giao diện tạo nhân vật | Q7 | bất kỳ |
| NPC ↔ NPC: tầng, kế vị chức vụ của người chết | `33` §3, `37` §3.1 | bước 3 |
| 8 tag mô phỏng chưa có hành động; `cuong_tin`, `thuong_de_tu` chưa là tag chính của ai | G2.4 | bất kỳ |

## 3. Số / cân bằng chờ người dùng đánh giá
- G9.3: tỉ thí ~2 lần / NPC / năm, hãm hại ~1,3 (mỗi vụ vài chục người bớt quý nạn nhân); kết nghĩa NPC gần như không xảy ra (bể hảo cảm khiến a ≥ 80 / 70 khó).
- G10.1: thang giá 1/30 → nguyên liệu dải 1 = 2 bạc, hái thuốc bán chỉ 1 bạc / món (trước ~3); rèn lời hơn chút.
- G8.1: số hợp / khắc 13 thân phận mới (`TP.CF.rel`) là tạm; "Dân làng" thuộc thế lực lấy thân phận theo lĩnh vực thế lực.
- Truy sát: hạt 1 (hấp thụ) chết ngày 64 khi đã chọn "hoà giải" với thích khách hai lần — có từ trước, chưa tìm hiểu vì sao hoà giải vẫn chết.
- Chưa đo lại tốc độ lên nấc NPC sau đạo tâm (gốc 40–85).
- Bot hết bạc sau 60 ngày (cả trước G10.1) — cách bot tiêu tiền, không phải lỗi giá.
- Bot `kieu=ngau` kẹt bản đồ (cũ).

## 4. Đang ở
> **Từ 2026-12-23 thứ tự và trạng thái ở `KE-HOACH-CODE-EA.md`, đọc file đó trước.**

- 2026-11-27: vừa xong G10.1; lộ trình trên chờ người dùng duyệt. Kế: **Bước 1 (G10.2 P6)** nếu duyệt.
- 2026-11-28: thứ tự đã duyệt; xong **Bước 1 (G10.2)**. Kế: **Bước 2 — G10.3 (P7) chế tác** (mở C§2.3–2.4, `the_gioi/34` §2, `35`; hỏi 3 câu chốt ghi ở bước 2). Còn mở từ bước 1: bot không mua thú cưỡi / nhẫn (chưa đo tác động tốc độ đi lên ván); NPC đi đường chưa dùng thú cưỡi; món trang phục / vũ khí chưa có trong túi demo.
- 2026-11-28: xong **Bước 2 (G10.3)**. Kế: **Bước 3 — vòng đời NPC + kế vị + bắt giam người chơi** (mở `the_gioi/33` §3, `37` §3.1, G5.8). Còn mở từ bước 2: pháp bảo + ô hộ thân trong trận (34 §7a); NPC chế tác + công thức dải 3+ (bước 4, 6); đan tiến trình chưa nhân màu; NPC chưa có vũ khí (vũ khí +≤25% công cho người chơi — cần đo lại truy sát nếu thấy lệch); bot chưa chế tác.
- 2026-11-28: xong **Bước 3**. Kế: **Bước 4 — G10.5 (P10) nhiệm vụ + chức vụ thế lực GĐ1** (+ kết nghĩa / bái sư, danh vọng → uy tín, treo thưởng + NPC thợ săn + thoát sau 2 ngày). Còn mở từ bước 3: người chơi chưa có tuổi / thọ; NPC tự do (không thế lực) gần như không có nên chuỗi kế vị thường kết thúc bằng người mới; tầng quan hệ NPC ↔ NPC (`80` A7) chưa làm; thần phục khi thua.
- 2026-11-28: Bước 4 chia 4a / 4b / 4c (chốt). Xong **4a** (cấp 7→4, uy tín, lương, nhiệm vụ thành viên — `he/the_luc_cv.js`). Kế: **4b** bảng nhiệm vụ 40 loại 1 (thanh trừng yêu thú), 2 (bắt / giết + treo thưởng 37 §1, NPC thợ săn, thoát sau 2 ngày), 4 (kiếm nguyên liệu); rồi **4c** kết nghĩa / bái sư / đạo lữ + danh vọng → uy tín + người chơi đăng nhiệm vụ. Chờ người dùng: tốc độ lên cấp 4 (≥ 160 ngày chỉ vì ngày tối thiểu; nấc tự tu kẹt ở 3 trong 120 ngày).
- 2026-11-28: xong **4b** (bảng nhiệm vụ loại 1 / 2 / 4, treo thưởng, NPC thợ săn — `he/nhiem_vu.js`). Kế: **4c** kết nghĩa / bái sư / đạo lữ (A#55, `80` A2) + danh vọng → uy tín + người chơi đăng nhiệm vụ (`80` B4, 40 §3). Còn mở từ 4b: NPC chưa tự nhận việc trên bảng (40 §0 "NPC cùng luật"), loại 3 / 5 / 6, giới hạn cảnh giới khi nhận việc săn ("như cơ duyên" — đang không giới hạn).
- 2026-11-28: xong **4c** → **Bước 4 xong**. Kế: **Bước 5 — G10.4 (P8) bản đồ 4 tầng + chốt chặn vào vùng** (cần viết đề xuất `the_gioi/8x` vì 11 §3 mới là ĐX). Chờ người dùng từ bước 4: tốc độ lên cấp 4 (ngày tối thiểu 160 > tiêu chí 120; tự tu kẹt nấc 3). Việc nhỏ mới: NPC tự nhận việc trên bảng + người chơi đăng nhiệm vụ (40 §0, §3 A, §5); kế vị dùng cấp thật từ `chuc_vu_tl` thay thứ tự danh sách.
- 2026-11-28: chốt tốc độ lên cấp 4 (câu mở B§1.2): hạ ngày tối thiểu 7 / 20 / 45 và uy tín 20 / 85 / 230, giữ nấc giữ cấp (`giai_doan_1.json`, xuất lại `data_he.js`). Kế vẫn là **Bước 5**.
- Cuối phiên 2026-11-28: bàn giao `KE-HOACH-HOM-NAY-2026-11-28.md`, danh sách tự kiểm `TEST-TU-KIEM-2026-11-28.md`. Kế: **Bước 5** (viết đề xuất `the_gioi/83` trước).
- 2026-12-02: **đổi luồng** — bỏ "Bước 5 G10.4", thay bằng luồng 3 phase / 12 bước ở `KE-HOACH-LUONG-MOI.md`. Kế: **Luồng mới bước 1 (World Map & Node System)**, chờ người dùng trả lời 3 câu cuối file đó.
- 2026-12-03: Bước 0 xong (B0.1–B0.7: thời gian theo tháng + tinh lực, NPC kế hoạch tháng, hạn nhiệm vụ / thương thế theo tháng, tài liệu 25/59/65). Còn: sự kiện sinh vai thay NPC (104 §5). Kế: nối hành động cảnh thế lực vào hệ cũ, rồi kiểm nối bản đồ.
- 2026-12-03: xong đổi hạn sang tháng toàn bộ + thử nghiệm sinh vai (the_gioi/104 §7). Chưa có: 6 base stat (the_gioi/95 §8 mới ghi chép). Kế: người dùng chơi thử; rồi nối hành động cảnh thế lực, kiểm nối bản đồ.
- 2026-12-03: trước khi sửa hành động / nối cảnh thế lực → chốt the_gioi/105 (chỉ số gốc, binh khí, đột phá). Chờ người dùng trả lời §10.
- 2026-12-03: the_gioi/105 bước 1–5 đã vào demo (bước 5 = nối hành động cảnh thế lực, §9e). Kế: bước 6 (engine 5 Slot + Thế + binh khí, the_gioi/96); sau đó kiểm nối bản đồ.
- 2026-12-03: xong bước 6a (engine trận 5 Slot + Thế, the_gioi/105 §9f). Kế: 6b dữ liệu binh khí, 6c hướng A/B + phần mở theo cảnh giới.
- 2026-12-03: xong bước 6b (dữ liệu binh khí + ám khí, the_gioi/105 §9g). Kế: 6c hướng A/B + phần mở theo cảnh giới.
- 2026-12-03: xong bước 6c — the_gioi/105 §9 làm xong bước 1–6 (§9h). Kế: kiểm nối bản đồ; «Trường côn» chốt chờ trận nhiều địch; «Cầm nã» chốt: phản lại địch.
- 2026-12-03: xong kiểm nối bản đồ (the_gioi/103 mục cuối), sửa 2 lỗi địa điểm không vào được. Còn: địa điểm chưa có hành động (cổng — the_gioi/94, nơi đặc thù dt:), sự kiện sinh vai (104 §5), Luồng mới bước 5.
- 2026-12-03: xong cổng chặn vào / ra (the_gioi/94 §10), kiểm trình duyệt + bot 7 / 5 / 11. Còn: G5 NPC bị chặn, tang vật / giới nghiêm / ban đêm (chưa có cơ chế nền); số CC.CF tạm.

### Chốt phiên 2026-12-03: lỗi đã biết + bước tiếp (đọc mục này trước)

**Lỗi / thiếu đã biết**
1. Địa điểm chưa có hành động (the_gioi/103 mục cuối): ~248 nơi lúc kiểm, gồm cổng khu 63, sơn môn 12, cổng gia tộc 10, cửa ẩn 5 (nay có tuỳ chọn **khi bị chặn**, đứng thăm từ bên trong vẫn trống) và phần lớn nơi đặc thù `dt:`.
2. 145 đường trong nút trỏ tới địa điểm không có ở nút đó (nha_mon, diem_nhiem_vu, nha_lao, …): không ảnh hưởng đi lại, dọn khi sinh lại dữ liệu.
3. Cổng chặn (the_gioi/94 §10): NPC chưa bị chặn (người dùng chốt để sau); chưa có tang vật / hàng cấm, thư giới thiệu dạng vật, giới nghiêm, ban đêm, công pháp ẩn thân, xin gia nhập tại cổng; số `CC.CF` tạm. Ván cũ chưa có `S.da_qua` nên bị hỏi "lần đầu" lại.
4. Trận (the_gioi/105 §9): NPC chưa dùng ám khí / hướng binh khí; Nộ chưa làm; «Trường côn» chờ trận nhiều địch; hướng binh khí lệch mạnh (nấc 12 thắng 30–97 %) — cân bằng để sau.
5. Bot: sau khi sửa (bấm được `.bm-n`) đã đi đường được, nhưng nhiều ván vẫn không rời nút xuất phát; `ket` có `sau` = số lượt đứng yên (bấm loanh quanh trong bảng giữa sự kiện, không phải kẹt cứng); chỉ `sau: null` mới đáng xem.
6. Cũ, chưa tìm hiểu: truy sát hạt 1 chết dù đã chọn "hoà giải" (§3).
7. `user-test-feedback.txt` (2026-11-29, chưa commit): phản hồi chơi thử, đã đối chiếu 2026-12-23: `test_case/PHAN-HOI-CHOI-THU.md`.

**Bước tiếp (đề xuất, theo thứ tự)**
1. Đối chiếu `user-test-feedback.txt` với demo, sửa lỗi / cơ chế còn thiếu.
2. Hành động cho địa điểm còn trống (cổng khi đứng bên trong, nơi `dt:`) — theo the_gioi/85, thiếu thiết kế thì hỏi.
3. Sự kiện sinh vai (the_gioi/104 §5).
4. Luồng mới bước 5 — World State & Time (`KE-HOACH-LUONG-MOI.md`).
5. Để sau: cổng chặn cho NPC, Nộ, cân bằng số.

Ưu tiên người dùng: sửa bug và cơ chế còn thiếu trước, tinh chỉnh số sau.
- 2026-12-04: người dùng chuyển sang bản thử Đại Dực riêng `?dd=1` (the_gioi/106), đã dựng bản đồ + gộp sự kiện + bỏ Phàm Phu. Kế: vùng săn đầu game, bản sắc từng nút, bản thử trận nền 3D + nhân vật 2D (NPC với NPC không đánh thật).
- 2026-12-04: Dực Kinh chia khu xong bản thử (the_gioi/106 §2); chờ người dùng chơi thử rồi quyết nhân rộng. 3D đi lại trong thành: hoãn tới sau bản thử trận.
- 2026-12-04: bản thử Đại Dực — xong chia khu Dực Kinh (106 §2) và vùng săn đầu game (106 §3). Kế: chỗ học võ kĩ đầu game + giá nguyên liệu, bản sắc từng nút, bản thử trận nền 3D.
- 2026-12-04: bản thử Đại Dực — xong võ kĩ + giá đầu game (106 §4). Kế: bản sắc từng nút, bản thử trận nền 3D.
- 2026-12-04: dựng xong bản thử trận nền 3D (the_gioi/107). Kế: người dùng chơi thử 10 trận rồi chốt có đưa vào game không; còn bản sắc từng nút Đại Dực.
- 2026-12-04: thử dựng xương + Wan 2.2 (the_gioi/108). Chờ người dùng xem: dùng dựng xương hay 1 pose + FX; có làm đẩy lui theo vận tốc không.
- 2026-12-20: Tu luyện (144, `tu_hanh.js`) tạm đóng. Kế: phần Thế giới, mở đầu bằng nguồn cung vật tu hành (nối N9 + thế lực phát theo năm) — xem `KE-HOACH-HOM-NAY-2026-12-20.md`.
- 2026-12-20: Thế giới — thiết kế `the_gioi/146` (đã duyệt khung + 15 luật, qua 2 vòng phản biện AI ngoài); bước đang chờ duyệt: W0 (`the_gioi/147`).
- 2026-12-20: **W0 xong** (`he/so_huu.js`, `147`). Kế: **W1** (146 §11: dân tổng hợp, trạng thái nút, sổ thế lực, thu chi, mức kiểm soát; sửa góp vốn tự sinh bạc) — viết đặc tả `148` trước.
- 2026-12-20: **W1a xong** (`he/dan_so.js`, `148`). Kế: **W1b** (sổ thế lực, thu chi, chuyển dòng tiền vào sổ).
- 2026-12-20: **W1 xong** (`he/dan_so.js`, `he/so_tl.js`, `148`). Kế: **W2** (146 §11: thế lực cân nhắc, thang khủng hoảng, vật tư tu hành, nhiệm vụ) — viết đặc tả trước; sau W2: bước riêng chống bạc phình.
- 2026-12-20: **W2a xong** (`he/tl_quyet.js`, `149`). Kế: **W2b** (vật tu hành có nguồn, phương án (a): cán bộ lấy kho thế lực, người ngoài mua bằng bạc; NPC chậm ≤ 15 %), rồi W2c (nhiệm vụ).
- 2026-12-20: **W2b xong**. Kế: **W2c** (nhiệm vụ sinh từ hành động thế lực; kèm cho người chơi là thành viên lĩnh vật từ kho).
- 2026-12-20: **W2 xong** (W2a, W2b, W2c). Kế: bước chống bạc phình (tiền gửi NPC), rồi **W3** (đường, đoàn hàng, qua lãnh thổ, thoả thuận).
- 2026-12-20: trước W3 làm **kinh tế tu luyện** (`150`: K1 giá chuẩn, K2 nơi tu trả phí, K3 bí tịch một lần) — chờ duyệt.
- **Dở (2026-12-20 đêm), phiên sau làm tiếp:** kinh tế 150 đã commit nhưng chưa đạt: (1) nấc TB 5 năm 5,46 so 8,24, cần chậm ≤ 25 %; (2) NPC dồn vào săn thú trùm; (3) mô phỏng chạy chậm gấp đôi, chưa tìm nguyên nhân; (4) chưa chạy DOL/bot, chưa bấm thử UI, chưa ghi test case; (5) chưa làm K3 bí tịch một lần. Đối chứng: sessionStorage gc0=1. Đo: dùng lệnh chờ tự kết thúc, không ngủ đoán giờ.
- 2026-12-21: **kinh tế 150 K1+K2 đạt** (sửa: thương do đi làm thành trọng thương, phòng tu / tu chậm lệch tháng, giá săn trùm 2,4×T, trùng khoá `S.cho`). 5 năm chậm 9–11 %, 20 năm 25 % (sát trần); DOL 4 làng đạt, bot 0 lỗi. **Chưa đạt:** tiền gửi NPC vẫn tăng sau năm 10. Còn **K3** (chờ quyết `150` §5 câu 1), rồi **W3**; người dùng có bổ sung cho phần Thế giới / `151` — chờ nhận.
- 2026-12-21 (Claude Duet, nhánh `duet/k3-bi-tich`): **K3 đã code** theo chốt `150` §5 câu 1 (`demo/he/bi_tich.js`: giá bí tịch theo bảng, sách / thầy cho sẵn 30 % thanh lĩnh hội, thầy dạy tiếp hằng tháng, NPC trả cống hiến hoặc bạc cho sách bản môn). **Chưa chạy trong game, chưa đo**: việc test và mức test ở `test_case/CAN-TEST-TU-DUET.md` (đo 20 năm là mức thấp: dễ vượt trần chậm 25 %). `146` §6.5 / §8 / §11 cập nhật theo `151` (phụ thuộc cống nạp, W4a / W4b). Kế: test K3 trên PC, chỉnh số, rồi tiền gửi NPC, rồi **W3**.
- 2026-12-21 (Duet): xong **K3b** (người chơi đổi sách bản môn bằng cống hiến, cùng thước NPC) và đổi khuôn nội cảnh `co_quan` → xưởng, `linh_danh_thue` → tiêu cục. Viết bản nháp đặc tả **W3** `the_gioi/152` (chờ duyệt, 4 câu ở §9). Kế: người dùng duyệt `152`; phiên PC test các mục trong `test_case/CAN-TEST-TU-DUET.md`.
- 2026-12-21 (Duet): `152` đã duyệt; **W3a đã code** (`demo/he/duong.js`), chưa chạy game. Kế: phiên PC test + đo theo tiêu chí W3a trong `test_case/CAN-TEST-TU-DUET.md`; rồi **W3b** (đoàn hàng, thoả thuận, gộp buôn lương + góp vốn, 4 khe nối).
- 2026-12-21 (Duet): người dùng cho **tạm dừng W3b**, chuyển sang phân tích thiết kế nội dung thế giới (không code). Kiểm kê + thứ tự 8 bước ở `the_gioi/153` (chờ duyệt thứ tự). Kế: bước 1 của 153 (khung sự kiện sinh từ trạng thái thế giới) thành đặc tả 154.
- 2026-12-21 (Duet): thứ tự `153` đã duyệt (tài nguyên lên bước 2, thế lực bước 3). Bản nháp **bước 1** `the_gioi/154` khung sự kiện sinh từ trạng thái thế giới (chờ duyệt, 3 câu ở §9).
- 2026-12-21 (Duet): `154` §9 lấy theo đề xuất khi người dùng chưa xem kỹ (ghi ở `the_gioi/CAN-DUYET-LAI.md`). Bản nháp **bước 2** `the_gioi/155` tài nguyên theo nấc (chờ duyệt).
- 2026-12-21 (Duet): `155` xong phần chốt (câu 1–5 theo đề xuất, chờ xem lại). Bản nháp **bước 3** `the_gioi/156` thế lực: nếp, mục tiêu dài hạn, quan hệ truyền đời, người đứng đầu (chờ duyệt).
- 2026-12-21 (Duet): `156` đã duyệt (câu 1–5 theo đề xuất, chờ xem lại ở `CAN-DUYET-LAI.md`). Bản nháp **bước 4** `the_gioi/157` yêu thú (tầng vùng, thú vương, mùa, thú hoạn; Đại Dực trước), chờ duyệt 4 câu §8.
- 2026-12-21 (Duet): `157` đã duyệt (6 câu theo đề xuất, chờ xem lại). Bản nháp **bước 5** `the_gioi/158` nơi ẩn, khu sự kiện, khu đặc thù (Đại Dực trước), chờ duyệt 5 câu §8.
- 2026-12-21 (Duet): `158` đã duyệt (5 câu theo đề xuất, chờ xem lại). Bản nháp **bước 6** `the_gioi/159` địa điểm bên trong và hành động (5 đợt D0–D4, Đại Dực trước), chờ duyệt 5 câu §8; D0 cần một lần đếm ở PC (`test_case/CAN-TEST-TU-DUET.md`).
- 2026-12-21 (Duet): `159` câu 1–5 duyệt theo đề xuất; thêm §3.7 bản sắc nút (8 mục), §3.8 đi lại có giá, việc cho bước 7; câu 6–8 chờ duyệt. Bản nháp `the_gioi/160` hành động tu luyện theo chặng gắn nơi chốn (đi kèm 159 D1–D2), 4 câu chờ duyệt.
- 2026-12-21 (Duet): `the_gioi/161` kiểm bản đồ nền: chưa chốt (`58` đề xuất); số `157`/`159` đo trên bản đầy đủ, bản thử `?dd=1` khác; đề xuất làm bước 7a (bản đồ nền Đại Dực) trước 157 Y1 / 159 D1 / 160. Chờ 3 câu.
- 2026-12-21 (Duet): **bước 7a** bản đồ nền Đại Dực xong (`the_gioi/162`, ảnh chờ duyệt `ban_do/dia_hinh_dai_duc_7a.png`). Kế: `163` đo / đặt lại 157, 159, 160 theo bản đồ; rồi `164` hành động thế lực nơi chốn.
- 2026-12-21 (Duet): `163` đo lại theo bản đồ 7a; `164` làng / trấn / thành là thế lực (chính sách 6 trục, phe bên trong, đối nội ngoại). Kế: người dùng duyệt ảnh 7a và các dòng `CAN-DUYET-LAI.md`; code theo thứ tự 159 D0 → 164 P1–P2 (chờ PC test 7a).
- 2026-12-21 (Duet): `164` đổi sang thanh chỉ số; `165` hành động theo cờ (thay khuôn 159); `166` hệ lời thoại. Kế (gợi ý): PC test 7a → code `165` F0 (cờ + dọn hành động giả) → `164` P1–P2 → lời L1.
- 2026-12-23: **hết đợt 0** (0.1–0.8) của `KE-HOACH-CODE-EA.md`; mọi thứ tự code chỉ theo file đó. Kế: 1.1 (`165` C0 + `159` D0).
- 2026-12-23: xong **1.1** (cờ nơi chốn, bộ dịch, dọn nút chết). Kế: **1.2** (`165` C1 + `159` D1: hành động sang khuôn dữ liệu, lấp 68 nơi trống).
- 2026-12-23: xong **1.2** (hành động theo dữ liệu, 0 nơi trống, đổi sách, binh khí). Kế: **1.3** (`160` T1: cách tu chặng 1–7).

## Để sau: quán do NPC và người chơi tự dựng (ghi 2026-12-26)

Làm khi xong đợt giao diện đang làm. Bước đầu: đo dân số mỗi nút, rồi viết đặc tả cho người khác phản biện, chưa code. Ý đã bàn: NPC tự mở, đóng quán (mở rộng cấp nơi, `the_gioi/176`); người chơi mua, đăng ký loại quán, trả phí tháng, thuê người, nhận đặt hàng; bỏ người đứng quầy không tương tác, thay bằng người thật (cả lính gác, thư lại); trấn, thành có người cầm quyền lập quán công, lỗ bù bằng thuế; nơi vô chủ không có. Chỗ cần giữ: đủ người, không kẹt đầu ván, không sụp dây chuyền, không để một phe độc chiếm.

