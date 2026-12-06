# 113 — Thôn Thanh Hà: chặng đầu, sâu thay vì rộng (BẢN NHÁP)

Ngày 2026-12-05. **Đã duyệt §1 và ba cơ chế mới; lát cắt chơi được ở §12.** Mọi số: tạm. Thời gian: chưa bàn (lát cắt dùng ngày/buổi làm chỗ giữ tạm).
Người và sự kiện: phụ lục `113a` (sinh từ `du_lieu/thon_thanh_ha.json`; kiểm: `node tools/he/x15_thon_thanh_ha.js`).

## 0. Người dùng đã nói (2026-12-05)
- Hoàn thành ở một làng trước; "Thanh Hà" là làng đầu game, kết khoảng ngày 30–45, rồi lên Trấn (không lên thì không còn tài nguyên để mạnh), rồi kinh thành.
- Giữ cái hơn của bản cũ: NPC xác định, nhà cụ thể, chi tiết, nhập vai. Chuyển rộng thành sâu, thêm nguy hiểm.
- Dùng mạng lưới chức năng, chỉ số, cảnh giới của bản mới. Mỗi nhân vật có vai trò.

## 1. Mình tạm giả định (sửa được)
1. Gọi là **thôn Thanh Hà**; huyện lệnh → lý trưởng, sư gia giữ sổ thôn, bổ đầu → đội tuần.
2. Ai sống tới cuối đều lên Trấn được, khác nhau ở hành trang. Chết là hết ván.
3. Lấy 29 NPC của `game/data.js`, không thêm người mới; thêm 11 liên hệ và vài địa điểm ngoài thôn.
4. Khởi đầu nấc 2 (bỏ Phàm Phu như `106`, hiện mới chốt cho `?dd=1`).

## 2. Năm luật làm sâu
1. Mỗi người có **vai, muốn, giấu, cái mất khi họ chết, phần góp đêm công, thứ đem lên Trấn**.
2. Mỗi lựa chọn đặt ít nhất một dấu (cờ) có nơi dùng.
3. Đêm công không tính bằng chỉ số riêng của bạn: cộng từ người bạn đã giữ.
4. Biết trước thì thêm lựa chọn; không biết thì vẫn chơi tiếp, chỉ đắt hơn.
5. Thua không chỉ là chết: mất người, mất nhà, mang thù, mang tiếng.

## 3. Bản đồ
- **Trong thôn (10):** nhà mình, chợ, quán rượu, nhà thuốc, võ đường, lò rèn, nhà lý trưởng, nhà Triệu, miếu, cổng và luỹ.
- **Bản đồ lớn (7):** ruộng, bến sông, gò mả, rừng Thanh Phong, mỏ Hồng Sơn, đường lên Trấn, Hắc Phong Trại. Mới so với bản cũ: ruộng, bến, gò, đường.
- Mỗi nơi ngoài thôn có sự kiện soạn tay đụng tới người trong thôn, không dùng sự kiện sinh khuôn.

## 4. Mạng lưới chức năng
| Mạng | Mắt xích | Đứt thì |
|---|---|---|
| Lương và bạc | ruộng → Mạc Phú → chợ; nhà Triệu cho vay; lý trưởng thu | gạo đắt, người bỏ đi, không ai đứng giữ |
| Thuốc | rừng → Lão Phương → nhà Bạch; bà lang báo dịch | thương nặng không chữa, thiếu thang đột phá |
| Võ và binh khí | Lôi gia dạy; lò Cố rèn; Hồ Tam, Cái ẩn dạy riêng | kẹt ở Luyện Nhục, binh khí mòn |
| Tin | Chuột → miếu → quán rượu → mua bán; sư gia nghe hai đầu | mù ngày công, giữ nhầm hướng |
| Nợ, ân, oán | Ông Tạ, nhà Triệu, bang | bị ép gán nợ; hoặc có người trả ơn đúng lúc |
| Giữ thôn | Ngô Dũng, Tần Thiết Hổ, Ngô Cẩu gác cổng | cổng mở từ trong |
| Quyền và phản | lý trưởng – sư gia – quân sư – trại | theo sự thật ẩn (§6) |

Quan hệ người chơi dùng **bốn tầng + ân / oán** của `80 §A` (quen mặt → bạn → hảo hữu → tri kỷ); đòi hỏi kiểu "hảo hữu" trong sự kiện trỏ vào đây. Việc lớn trong sự kiện là việc cộng ân.

## 5. Chỉ số và cảnh giới (lấy từ bản mới)
**Cảnh giới:** thôn gói trong Ngoại Luyện, nấc 2 → 4.

| Nấc | Cách đạt (`dieu_kien_dot_pha`) | Ở thôn |
|---|---|---|
| 2 Luyện Bì | khởi đầu | |
| 3 Luyện Nhục | khuân vác, rèn sắt; Cao Bổ Huyết / thịt rừng | lò rèn, ruộng, rừng |
| 4 Luyện Cốt | mộc nhân, chịu đòn; Cao Dán Cốt Tủy | võ đường; thầy phải khoẻ (H6 → H7) |
| 5 Cảm Khí | **bắt buộc tâm pháp**; Dẫn Khí Đan | **không có ở thôn → lên Trấn** |

- **Đã đổi 2026-12-05 (xem §14):** thôn mở tới nấc 5 qua chuỗi tâm pháp, trại chủ trở lại nấc 5.
- Trần này có sẵn trong dữ liệu, không phải đặt thêm. Cho người chơi thấy sớm: Lôi Chấn Sơn nói thẳng "bước sau ta không dạy được".
- **Đã đo (engine trận bản mới, người chơi nấc 4, một võ kĩ thương, 200 trận mỗi ô):** trại chủ nấc 5 thắng 0% kể cả khi hắn còn 35% khí huyết, 60% công thủ. Hạ trại chủ xuống **nấc 4 thủ lĩnh**: nguyên sức 0%, yếu 25% → 12%, yếu 50% khí huyết và 25% công thủ → 88%. Nghĩa là phải làm hắn yếu (C7) mới đánh được.
- Nấc từng NPC trong phụ lục là mình gán tạm.

**Sáu chỉ số (`105 §6`) gắn vào việc của từng nhà:**
| Việc | Ở | Tăng |
|---|---|---|
| Quai búa, rèn | lò rèn | Sức mạnh, Bền bỉ, Cảm giác |
| Vác đất, gặt | ruộng | Sức mạnh, Bền bỉ |
| Mộc nhân, đứng tấn, đấu tập | võ đường | Sức mạnh, Thể chất, Thân pháp |
| Hái thuốc | rừng, nhà thuốc | Cảm giác, Tinh thần |
| Săn, dò đường | rừng, mỏ, trại | Cảm giác, Bền bỉ, Thân pháp |
| Chép sổ, mua bán | lý trưởng, chợ | Cảm giác, Tinh thần |

Điều kiện lựa chọn dùng: chỉ số (rình = Thân pháp, nhận ra kẻ gian = Cảm giác, bới đá = Sức mạnh, đỡ đòn = Thể chất), nấc, tầng quan hệ, bạc, cờ.

**Tính cách:** `game/data.js` khớp 32 tính cách mới, trừ `trung_dung` (9 người) — bỏ tag này là xong.

## 6. Sự thật ẩn (đổi mỗi ván)
- **A.** Lý trưởng bán thôn.
- **B.** Trại giữ con lý trưởng; cứu được thì ông quay đầu (C5).
- **C.** Sư gia dựng lý trưởng; tố nhầm thì mất người mạnh nhất.

Sư gia là nội gián trong cả ba. C4 và C5 khác nhau theo A / B / C: xem `bien_the` trong phụ lục.

## 7. Khung chặng
| Giai đoạn | Mạch chính | Người chơi lo |
|---|---|---|
| Yên | xác người đưa thư | kiếm sống, chọn thầy, gây thiện cảm |
| Siết | lệnh góp lương | bang, trại, dịch, nợ nhà hàng xóm |
| Rạn | người đi cổng sau; đem bằng chứng cho ai; con tin | điều tra, chọn tin ai |
| Trước bão | họp thôn; đường lên trại | gom người, đánh trước hay giữ |
| Đêm công | giữ / giết trại chủ / chạy / nộp | trả giá cho mọi việc trước |
| Rời thôn | đoàn tiêu / một mình / đem người | mang gì lên Trấn |

## 8. Lên Trấn mang theo
Cảnh giới, võ kĩ, bạc; tối đa vài người đồng hành (Tiểu Hổ, Linh Nhi, Hồ Tam, Chuột); thư tiến cử; kẻ thù sống sót (sư gia, quân sư, bang); thôn còn hay mất (còn thì gửi tin và đồ về). Số người mang theo: chưa chốt.

## 9. Tái dùng bản mới, và phần phải làm mới
| Dùng được | Phải làm mới |
|---|---|
| engine sự kiện (thoại, lựa chọn, đi tới, chiến đấu) | **điều kiện trên từng lựa chọn** (chỉ số, nấc, tầng quan hệ, cờ) |
| `CS` 6 chỉ số, `CG` cảnh giới, đột phá `DP`, võ kĩ, chiến đấu | **NPC chết / rời đi làm đổi sự kiện** |
| tầng quan hệ `he/tang_qh.js`, tính cách, tin lan | **tính đêm công từ người còn sống** |
| mô phỏng bản sao, lưu, bản đồ làng, chân dung, bảng mục tiêu | dữ liệu thôn riêng (một chế độ mới, kiểu `?th=1`) |

Ba mục "phải làm mới" đầu là cơ chế mới: **đã duyệt 2026-12-05**.

## 10. Còn thiếu
- Lời thoại thật: hiện mỗi sự kiện mới có tình thế một, hai câu.
- Nhịp thường ngày giữa các sự kiện (việc ở mỗi nhà, lịch người đi lại).
- Điều kiện lựa chọn còn là chữ, máy chưa kiểm; nhiều tác dụng của cờ mới là lời hứa.
- Chưa ai chơi thử, chưa đo độ khó.
- Nhà Bà Sáu, Lưu Bát, Ngô Cẩu còn mỏng nhất.
- Trấn và kinh thành chưa soạn.

## 11. Bước kế đề xuất
Dựng **lát cắt chơi được: giai đoạn Yên + Siết**, 4 nhà (Cố, Lôi, Bạch, miếu) và 3 nơi ngoài thôn, để thử cảm giác trước khi viết đủ.

## 12. Lát cắt chơi được (2026-12-05): `demo/thon.html`
Mở: máy chủ `demo` → `http://localhost:8810/thon.html`.

**Làm thành trang riêng, không phải `?th=1` như §9:** demo chính chạy theo tháng và nhiều lớp vá, nhét nhịp ngày vào dễ vỡ. Trang riêng dùng lại `data_he.js`, `he/tinh_cach.js`, `he/chon.js`, `he/canh_gioi.js`, `nv.js`, `ky_nang.js`, `chien.js`; tầng quan hệ, tin lan, đột phá, mô phỏng là bản rút gọn trong `thon/thon.js`.

| Phần | File |
|---|---|
| Lời thoại, lịch, việc, sự kiện, tai hoạ, đêm công, số `cf` | `du_lieu/thon_lat_cat.json` |
| Kiểm + sinh dữ liệu | `tools/he/x16_thon_lat_cat.js` → `demo/thon/data_thon.js` |
| Luật (không đụng DOM) / giao diện / bot | `demo/thon/thon.js` / `ui.js`, `thon.css` / `bot.js` |
| Đo độ khó | `node tools/he/x17_do_thon.js 40 khon` (`bua` / `khon` / `mp`; `mp` mất khoảng 5 phút) |
| Ảnh (chép từ `game/art`) | `tools/anh/t256_thon_anh.py` |

**Đích:** sống tới **đêm rằm ngày 30**, khi trại chủ xuống (giữ cổng / đánh thẳng / chạy ra bến / mở cổng nộp), rồi chọn cách lên Trấn. Bốn giai đoạn: Yên 1–8, Siết 9–16, Rạn 17–22, Trước bão 23–30.

**Nội dung:** 29 người; 41 sự kiện soạn tay + 9 tai hoạ, 136 lựa chọn; 25 việc; nấc 2 → 4.

### 12.1 Tai hoạ rình rập (ngày lệch theo ván)
| Tai hoạ | Ngày |
|---|---|
| Bang tới thu tiền (25 / 45 / 70 bạc) | 6–7, 14–15, 24–26 |
| Ôn dịch | 10–11 |
| Kẻ đột nhập, thích khách | 13–14, 22–23, 27–28 |
| Lâu la dò thôn | 16 |
| Trại đòi lương | 18–19 |
| Hoả hoạn | 20–21 |
| Lâu la lùng sục rừng và mỏ (4 ngày) | 9–10, 22–23 |
| Mai phục khi làm việc ngoài luỹ | 4% → 10% → 18% → 26% theo giai đoạn |

### 12.2 Báo trước và Sổ thiên cơ
Điềm trước 2 ngày; người quen (tầng 1 trở lên) mách trong 4 ngày; quán và miếu bán / cho tin (tin đồn lệch ±1 ngày, tin mua thì chắc); mô phỏng cho ngày chính xác. Biết trước thì tai hoạ có thêm lựa chọn "(Đã biết trước)". Bản đồ đánh ⚠ chỗ đang bị lùng.

Nút **Sổ thiên cơ** (theo thiet-ke Vòng 29d): điều sắp tới (tin mới có nhãn "mới") · điều đã biết nay đã qua · biến cố ngoài đời · log từng lần mô phỏng, tối đa 12 (biến cố, lựa chọn, thắng thua, được mất, số buổi mỗi loại việc, phần thưởng).

### 12.3 Mô phỏng
Chạy trên bản sao; gặp sự kiện và tai hoạ thì người chơi tự quyết; xa tối đa 7 / 10 / 13 ngày theo nấc 2 / 3 / 4; địch mạnh dần theo đường parabol; chết trong đó vẫn được thưởng; không tốn buổi ngoài đời. Tỉnh lại giữ điều đã biết và chọn một: cảnh giới, một võ kĩ, hoặc cảm ngộ thân thể (50%, giảm dần ×0,85). Giá 20 bạc + 10 mỗi nấc, một lần mỗi ngày.

**Việc thường ngày do tag chọn** (the_gioi/75–76, bộ chọn `he/chon.js`): mỗi việc tốn buổi gắn một hành động (`viec[].hd`); người chơi là con thợ rèn (cần cù, trọng nghĩa, tinh mắt + 1–2 tag phụ); hướng = một tag mô phỏng trọng số 2,5 (Tu luyện, Luyện võ, Hái thuốc, Nghe ngóng, Giao du, Làm thuê, Dưỡng thương). Mua gạo, bán thịt, mua thuốc, đột phá là việc giữ mạng, không qua tag. Đo 30 lần mỗi hướng: Tu luyện 80%, Luyện võ 83%, Hái thuốc 91%, Nghe ngóng 68%, Giao du 71%, Làm thuê 92%, Dưỡng thương 39% (làm việc 58%, do cần cù).

Giá chỉ bằng bạc (người dùng chốt ổn, 2026-12-05); đột phá trong mô phỏng vẫn cần thuốc (người dùng: tạm giữ); mô phỏng đi theo buổi.

### 12.4 Số tạm
Trong `cf` / `tai_hoa` / `lung` / `phuc` / `cong` của JSON: tầng quan hệ theo thiện cảm 15 / 40 / 70; đột phá cần Sức mạnh, Thể chất, Bền bỉ ≥ 0,95 ngưỡng + thuốc, thành 70%; thua trận loại "thường / tinh anh" khi khí huyết < 35% là chết; chết đói sau 3 đêm liền không có gạo; **phong độ địch ±12%** (engine trận gần tất định); hệ số `yeu` riêng từng đối thủ.

### 12.5 Đo bằng bot (40 ván mỗi kiểu, máy đo, không phải người)
| | Khôn, không mô phỏng | Khôn + mô phỏng | Chọn bừa |
|---|---|---|---|
| Chết | 9 (đo trước đó 14) | 5 | 39 |
| Ngày trung bình | 28,4 | 29,3 | 13,1 |
| Đêm công | chạy 28, nộp 3, giữ 1 | chạy 22, nộp 9, giữ 3, đánh trại chủ 2 (1 lần chết) | nộp 1 |

Bot "khôn" là lối chơi viết tay (`tuKhon`), chỉ để đo; mô phỏng trong game chọn bằng tag. Bot mô phỏng chạy 598 lần (41 lần chết bên trong), lên nấc 4 ở 26/40 ván. 40 ván còn nhiễu lớn. Cột chọn bừa đo trước khi thêm tính cách.

**Còn yếu:**
- Chưa ai chơi tay trọn 30 ngày; mới bấm thử từng đoạn trên trình duyệt.
- Giữ cổng khó: sức thôn trung bình khoảng 6/8, đa số ván phải chạy hoặc nộp.
- Lời nói chuyện chỉ hai câu mỗi người mỗi giai đoạn; 30 ngày sẽ lặp rõ.
- Sự thật ẩn B / C mới đổi một số câu và biến thể C4, C5.
- Chưa có âm thanh, cảnh trận (chỉ nhật ký trận và hai thanh khí huyết).

### 12.6 Xích mích trong làng (người dùng duyệt, dựng 2026-12-05)
Cơ chế theo thiet-ke "năm kiểu đợt" (`game/engine.js` huntTick), thu nhỏ cho thôn. Dữ liệu `thon_lat_cat.json` → `xich_mich`; số `cf.xm_*` đều tạm.

| Người | Mầm chuyện (ghét: thiện cảm ≤ −20) | Thứ tự các đợt |
|---|---|---|
| Lý Tam Đao | chắn lò rèn (H2), đánh quịt (H5), chặn cửa thu tiền hai lần, đỡ đòn thay lũ trẻ | chặn đường → cướp → thích khách → ra mặt |
| Trương Đồ | bắt quả tang (H13), hoặc đi săn 3 lần mà chưa bán thịt cho hắn | bỏ độc → thích khách → bỏ độc → ra mặt |
| Tiền Bất Nhị | phản đối góp lương (C2) | vu oan → vu oan → thích khách → ra mặt |
| Ngô Cẩu | làm hắn mất mặt (T3, C3, H17), hoặc bạn có từ 100 bạc | cướp → cướp → thích khách → ra mặt |
| Lưu Bát | đánh hắn (H14), hoặc bạn có từ 100 bạc | chặn đường → bỏ độc → thích khách → ra mặt |

- Mỗi lúc một đợt; điềm báo trước một ngày, không nói tên. Chuỗi dở quay lại sau 2–3 ngày, mạnh hơn.
- Dứt: dàn hoà (chưa chắc) · Tần bổ đầu bắt (cần quen mặt; kẻ bị giam 4 ngày vắng khỏi bản đồ, kéo theo bỏ các chuyện cần hắn) · đánh bại khi hắn ra mặt · hắn nản sau nhiều lần hụt.
- Mô phỏng thấy được đợt gây sự; ngoài đời cùng đợt đó có thêm lựa chọn "(Đã biết trước)" (trả bạc nhờ che hành tung, chưa chắc thoát).
- Thêm: Sổ thiên cơ có mục "Kẻ đang nhắm bạn"; C2 phản đối và H13 bắt quả tang hạ thiện cảm xuống −25.
- Đổi so với thiet-ke: không có "độ nóng", "đạo tâm" thu gọn thành một số của chuỗi; ba kiểu dò xét / bảo kê / uy hiếp chưa dựng.

### 12.7 Đo bằng bot sau khi có xích mích (40 ván mỗi kiểu)
| | Khôn, không mô phỏng | Khôn + mô phỏng | Chọn bừa |
|---|---|---|---|
| Chết (trước xích mích) | 16 (9) | 19 (5) | 40 (39) |
| Trong đó chết đói | 10 | 8 | 12 |
| Ngày trung bình | 26,0 | 25,8 | 13,4 |

Số chết tăng mạnh, nhất là bot mô phỏng: tiền phạt, tiền trả để né (101 lần) và bị cướp làm cạn gạo; thích khách thuê giết thêm. Bot mô phỏng chạy 420 lần (trước 598) vì cạn bạc. Chưa chỉnh số, chờ người dùng chơi.

## 13. NPC hành động theo tag, hảo cảm gốc (người dùng duyệt, dựng 2026-12-05)

Dữ liệu `thon_lat_cat.json` → `npc` (tag, hảo cảm gốc, công thức bảy hành động); số `cf.npc_*` tạm. Trước đó NPC đi theo lịch cố định.

### 13.1 Tag mới (dấu *)
| Tag | Kéo người ta làm gì | Người chơi thấy gì |
|---|---|---|
| Che chở xóm giềng | tới chỗ người đang gặp chuyện, đứng ra can | có người đỡ khi bạn bị gây sự |
| Nhiều chuyện | ra quán, ra chợ, kể lại điều thấy | điềm báo, và chuyện của bạn lan ra |
| Ức hiếp kẻ yếu | đi vòi tiền sạp hàng, chặn người yếu | bắt gặp, can hay lờ; kẻ đó ghét bạn |
| Táy máy | lẻn vào nhà vắng, móc túi ở chợ | mất bạc, gạo; bắt được thì có thóp |
| Sợ phiền | đóng cửa sớm, né người đang bị nhắm | bạn gây thù thì họ lạnh nhạt |

### 13.2 NPC đi đâu làm gì
Giữ buổi làm nghề như lịch cũ (để việc và sự kiện không hụt người); buổi rảnh do tag chọn bằng `he/chon.js`, số ngẫu nhiên theo hạt ván nên mô phỏng thấy đúng. Hành động của họ phải để lại dấu: tin đồn, sạp bị lật, đồ bị mất, hảo cảm giữa họ đổi.

### 13.3 Tag và hảo cảm gốc (tốt / thường 19 · khó ưa 3 · xấu 4; ngoài thôn còn ba người của trại)
Cách tính: nền theo nhóm (tốt +5, khó ưa −6, xấu −12) + 8 × độ hợp tag với người chơi (bảng `hop_khac`); hàng xóm cũ đặt riêng. Người xấu chưa chạm ngưỡng ghét (−20): một lần va chạm mới thành thù. Mọi số tạm.

| Người | Tag | Nhóm | Hảo cảm gốc |
|---|---|---|---|
| Cố Thiết Chùy | Thương gia đình, Hào phóng, Đa nghi, Che chở xóm giềng*, Cần cù | tốt / thường | 25 |
| Bà lang Hà | Chính trực, Thương gia đình, Nhân từ, Đa nghi, Nhiều chuyện* | tốt / thường | 14 |
| Mã Trấn Viễn | Chính trực, Trọng nghĩa, Hào phóng, Dũng cảm | tốt / thường | 14 |
| Bạch Linh Nhi | Chính trực, Nhân từ, Tinh tường, Tò mò | tốt / thường | 13 |
| Tần Thiết Hổ | Chính trực, Thương đệ tử, Trọng nghĩa, Mộ cường, Che chở xóm giềng* | tốt / thường | 13 |
| Ngô Dũng | Chính trực, Mộ cường, Đa nghi, Dũng cảm | tốt / thường | 13 |
| Cửu Chỉ Cái | Chính trực, Tinh tường, Hào phóng, Che chở xóm giềng* | tốt / thường | 12 |
| Lôi Chấn Sơn | Chính trực, Thương đệ tử, Thương gia đình, Hiếu thắng, Che chở xóm giềng* | tốt / thường | 10 |
| Bạch Hồi Xuân | Chính trực, Thương gia đình, Nhân từ, Che chở xóm giềng* | tốt / thường | 10 |
| Hồ Tam | Mộ cường, Trọng nghĩa, Trung thành | tốt / thường | 10 |
| Lão Phương | Nhân từ, Cô độc | tốt / thường | 8 |
| Ông Tạ | Hào phóng, Cần cù | tốt / thường | 7 |
| Lôi Tiểu Hổ | Thương gia đình, Hiếu thắng, Nóng nảy | tốt / thường | 5 |
| Cô Lan | Tinh tường, Cần cù | tốt / thường | 5 |
| Âu Dương Tú | Tham lam, Hào phóng, Cơ hội, Nhiều chuyện* | tốt / thường | 5 |
| Bà Sáu | Cơ hội, Nhiều chuyện* | tốt / thường | 4 |
| Thằng Chuột | Nhút nhát, Cơ hội, Táy máy*, Nhiều chuyện* | tốt / thường | 4 |
| Lục Văn Chương | Tham lam, Ái kỷ, Tinh tường, Sợ phiền* | tốt / thường | 3 |
| Triệu Vạn Kim | Tham lam, Ái kỷ, Thương gia đình, Hư vinh, Sợ phiền* | tốt / thường | 3 |
| Trương Đồ | Ái kỷ, Hay thù vặt, Khinh người, Nóng nảy, Ức hiếp kẻ yếu* | khó ưa | -6 |
| Lưu Bát | Ái kỷ, Hay thù vặt, Khinh người, Ức hiếp kẻ yếu* | khó ưa | -6 |
| Mạc Phú | Tham lam, Ái kỷ, Cơ hội, Hư vinh, Sợ phiền* | khó ưa | -9 |
| Lý Tam Đao | Tà ác, Nóng nảy, Hiếu thắng, Khinh người, Ức hiếp kẻ yếu* | xấu | -16 |
| Ngô Cẩu | Tà ác, Hay thù vặt, Khinh người, Cơ hội, Ức hiếp kẻ yếu*, Táy máy* | xấu | -17 |
| Giang Bát | Tà ác, Ái kỷ, Âm hiểm, Hư vinh, Ức hiếp kẻ yếu* | xấu | -17 |
| Tiền Bất Nhị | Tà ác, Tham lam, Âm hiểm, Cơ hội | xấu | -18 |

### 13.4 Đã dựng tới đâu
- Buổi sáng, chiều mà lịch trùng nơi nghề thì giữ nguyên; buổi còn lại chọn trong: theo lịch, ở nhà, la cà, kể chuyện, để mắt xóm giềng, kiếm chuyện, lảng vảng. Số ngẫu nhiên theo hạt ván + ngày + buổi.
- Ức hiếp: bắt gặp thì can bằng lời hoặc ra tay (không tốn buổi), hoặc lờ; nạn nhân về sau kêu khi gặp bạn. Có người che chở đủ sức thì họ can trước.
- Che chở: người đã quen bạn chạy tới khi bạn bị chặn đường hoặc cướp, địch yếu đi 20%.
- Nhiều chuyện: đôi khi mách điềm dù chưa thân; kẻ lạ kể chuyện ở quán làm ngưỡng "dòm túi bạc" còn 70 bạc.
- Táy máy: trộm lúc đêm khi bạn có từ 40 bạc (mất 10, cách nhau ít nhất 4 ngày); lão Cố có thể tóm được, bạn có thóp của hắn.
- Sợ phiền: mỗi đợt gây sự họ lạnh nhạt thêm 3.
- Tính nết hiện khi đã quen (2 tag), thành bạn thì hiện hết. Tin xóm mỗi sáng một dòng.
- Hảo cảm giữa người trong thôn: gốc 12 × tổng hợp khắc tính cách (kẹp ±30), đổi theo chuyện; nói chuyện với người đã quen thấy "Trong xóm: thân … · ghét …". Người đứng ra can là người che chở thân nạn nhân nhất; cùng một cặp phải can nhau 3 lần (`npc_va`) và đã rất ghét nhau thì mới đánh, kẻ ức hiếp nằm nhà 3 ngày.
- Hậu quả lâu dài: bị vòi 3 lần không ai đỡ (kể cả bạn lờ, can hụt) thì sạp bị lật, người không có sạp thì bị đánh; nghỉ 4 ngày. Tiệm gạo bị lật thì gạo thêm 2 bạc, hàng thịt nghỉ thì không bán được thịt. Bỏ 10 bạc dựng lại giúp: thiện cảm +18, người thân của họ +3.
- Mô phỏng tự can chuyện theo tính cách người chơi; chỉ ra tay khi chắc và còn khoẻ.
- Tin xóm buổi sáng: chuyện lớn luôn hiện, chuyện vặt một nửa số ngày mới có một dòng. Hai vụ ức hiếp cách nhau ít nhất 2 ngày.
- Chợ đông (trên 5 người) xếp nhãn tên hai hàng.

### 13.5 Đo
15 ván đi 30 ngày, mỗi ván trung bình: cảnh vòi tiền 4,5 · bị trộm 3 · lão Cố tóm 0,6 · tin có người can 3 (trước khi giãn khoảng 20) · sạp lật hoặc bị đánh 0,5 · NPC đánh nhau 0,8 · bạn dựng lại sạp 0,2. Mô phỏng tự can: 6/15 ván, 7 lần.

| Bot 40 ván, không lỗi | Khôn, không mô phỏng | Khôn + mô phỏng | Chọn bừa |
|---|---|---|---|
| Chết | 17 (trước đợt này 17) | 18 (16) | 40 (40) |
| Ngày trung bình | 25,3 | 25,1 (25,5) | 13,0 |

## 14. Chuỗi tâm pháp lên Cảm Khí, trại chủ nấc 5 (người dùng duyệt, dựng 2026-12-05)
Đảo hai quyết định ở §5 (thôn dừng nấc 4; trại chủ hạ xuống nấc 4). Mọi số tạm.

| Bước | Ngày | Việc | Điều kiện |
|---|---|---|---|
| 1 | 5–8 | «Mả không bia»: ngồi cùng Hồ Tam | — |
| 2 | 9–16 | «Chín ngón chỉ đường» (sự kiện mới N13) | bước 1 · đã đỡ thằng Chuột ở «Cơm nợ» (H14) · Hồ Tam là bạn |
| 3 | 17–24 | «Cửa hầm bị lấp»: lựa chọn thứ ba, lấy Dưỡng Sinh Quyết | Cảm giác 0,9 · Tinh thần 0,85 ngưỡng · đấu kẻ bám theo (nấc 3, vừa) · thua là mất bộ phổ |
| 4 | | Ngồi vận tâm pháp 6 lần ở nhà, rồi đột phá | Sức mạnh, Thể chất, Bền bỉ 0,95 ngưỡng; không cần thuốc |

- «Cửa hầm bị lấp» trước đó không bao giờ mở (cờ `ham_mo` không ai đặt); nay bước 2 đặt.
- Mô phỏng: tâm pháp học được trong đó chọn làm thưởng được (vẫn phải tự vận 6 lần). Cảnh giới từ Cảm Khí chỉ mang về được khi ngoài đời đã có tâm pháp; nếu chưa thì chỉ giữ tới nấc 4.
- Sự kiện C9 (bản nháp) sửa lời: thôn không còn ai dạy được gì thêm.

### 14.1 Đo trại chủ (đánh thẳng, một võ kĩ thương, đầy máu)
Bảng đưa người dùng khi đề xuất (76% khi làm yếu hết) giả định chỉ số **đầy ngưỡng nấc 5**. Thực tế đột phá giữ nguyên điểm (105 §1), người vừa lên nấc 5 chỉ có khoảng 0,76 ngưỡng:

| Bạn nấc 5, chỉ số 0,97 ngưỡng nấc 4 | Yếu 2 việc + người giúp | Yếu hết, một mình | Yếu hết + người giúp |
|---|---|---|---|
| Trại chủ như đang dựng | 0% | 0% | 0% |
| công thủ × 0,85 | 28% | 3% | 30% |
| công thủ × 0,75 | 75% | 30% | 79% |
| công thủ × 0,65 | 99% | 81% | 100% |

Chưa chỉnh, chờ người dùng chọn.

### 14.2 Đo bằng bot (40 ván, không lỗi)
| | Khôn, không mô phỏng | Khôn + mô phỏng |
|---|---|---|
| Chết (đợt trước) | 18 (17) | 16 (18) |
| Cảnh giới cuối 2 / 3 / 4 / 5 | 36 / 3 / 1 / 0 | 23 / 11 / 6 / 0 |
| Qua bước 1 / 2 / 3 · lên nấc 5 | 40 / 16 / 0 · 0 | 40 / 16 / 0 · 0 |

**Chuỗi hiện chưa ai đi trọn.** Chẩn đoán 24 ván khôn: 9 ván tới cửa hầm, cả 9 đủ chỉ số nhưng còn ở nấc 2, trận trong hầm (nấc 3) "gần như không có cửa". Bot không phải người chơi giỏi, nhưng từ nấc 2 ở ngày 17 thì không kịp lên nấc 4, vận 6 lần và đột phá trước ngày 30.

### 14.3 Kết «đánh lên trại» và nới độ khó (người dùng duyệt, dựng 2026-12-05)
- Lý trưởng Lục Văn Chương lên **nấc 5**, ngang trại chủ như bản cũ.
- Nới: công thủ trại chủ × 0,75 (`cf.boss_manh`) · cửa hầm cần Cảm giác 0,85 / Tinh thần 0,8 ngưỡng · kẻ bám theo xuống hầm: nấc 3 mức dễ, công thủ × 0,85 (người nấc 3 thắng khoảng 3/4, đo trên trạng thái thật của bot).
- **Đánh lên Hắc Phong Trại** (`thon_lat_cat.json` → `trai`): ở cổng thôn, ngày 24–29; cần biết đường tắt, nấc 5, trại chủ đã bị làm yếu ít nhất một việc. Nút hiện từ ngày 24 kèm điều kiện còn thiếu, sáng ngày 24 có lời báo. Hai trận liền (Quan Nhị nếu chưa đứng ngoài, không thì quân sư; rồi trại chủ), thua là chết. Người giúp như khi đánh ở cổng; lý trưởng cầm quân thêm nếu đã giải đúng chuyện con tin (cờ `lytruong_theo`). Thắng: kết `trai`, không còn đêm công. Mô phỏng cũng đi được.
- Trại chủ sau khi nới, bạn vừa lên nấc 5: yếu 2 việc + người giúp 75% · yếu hết một mình 30% · yếu hết + người giúp 79%. Bạn nấc 4: 0% cả ba.

### 14.4 Còn mở: nhịp 30 ngày
Bot mới «chuoi» (chuyên đi chuỗi, chọn việc theo chỗ còn thiếu), 40 ván không lỗi: chết 18 · cảnh giới cuối 2/3/4/5 = 3/22/15/0 · lấy được tâm pháp 1 · đánh trại 0. Mục tiêu 1/4 ván lấy được tâm pháp **không đạt**.
Thử cho không tâm pháp ngay khi tới cửa hầm (30 ván): 27 ván tới hầm, 9 ván lên nấc 4 (phần lớn từ ngày 21 trở đi), **1 ván lên nấc 5, vào ngày 30**. Nghẽn là thời gian, không còn là cửa hầm hay trại chủ. Chờ người dùng quyết nhịp. Chưa đo bot dùng mô phỏng sau đợt nới.


## 15. Lịch 40 ngày, lý trưởng bị oan (2026-12-05, đang bàn, chưa dựng)
**Người dùng nói:** đêm công lùi tới 40 ngày và không cố định (nộp lương, đánh lén, cứu con tin đều thúc trại đánh); chừa thời gian khám phá, làm quen; minh oan được thì tối đến nhà lý trưởng hộ pháp, 3 tối; không minh oan được thì truyện vẫn đi tiếp, dừng ở nấc 4, lên Trấn mới có tâm pháp lên nấc 5.

**Phác (ngày, số tạm):** 1–10 làm quen · ~12 lệnh góp lương · 13–20 bằng chứng buộc tội tự tới, manh mối gỡ tội nằm ở người đã quen · 18–26 quyết định · sau minh oan 3 buổi tối hộ pháp · 30–39 đánh trại, cứu con.

**Ngày trại đánh (phác):** gốc 40; nộp đủ +2 (trại mạnh hơn); không nộp −3; đốt kho −2; ám sát quân sư −2; bán tin −4; cứu con tin → đánh sau 3 đêm; kẹp trong 30–44; luôn báo trước ít nhất 3 ngày.

**Đề xuất kèm (chờ duyệt):** sự thật cố định (bỏ A); hầm ở mỏ không còn cho tâm pháp; mô phỏng không thưởng tâm pháp.

**Đo thử** (30 ván mỗi hàng, giãn lịch trong bộ nhớ ×4/3, cho không tâm pháp, chưa có ngày đánh động):

| Có tâm pháp từ, số lần vận | Lên nấc 5 | Kịp trước ngày 39 |
|---|---|---|
| ngày 20, 3 lần | 10 | 7 |
| ngày 26, 3 lần | 10 | 7 |
| ngày 20, 6 lần | 13 | 8 |

## 16. Đã dựng: 35 ngày, lý trưởng bị oan (2026-12-05, người dùng duyệt; số tạm)
Thay §6 (sự thật ẩn A/B/C): **cố định** — lý trưởng bị oan, trại giữ con ông, sư gia giả dấu tay.

| Ngày | Việc |
|---|---|
| 3–9 | SG1 sư gia mời trà, cho việc và bạc. Sư gia đầu ván "quen mặt", tính nết hiện giả cho tới khi lộ |
| 11+ / 13+ | Chuột kể thấy lý trưởng ở cổng sau (buộc tội) / bà Lang kể không thấy đứa trẻ (gỡ tội); cần quen mặt |
| 12 | Lệnh góp lương, lý trưởng bảo nộp |
| 13–22 | Sổ nợ ông Tạ: bạc lạ do người chép sổ trả (gỡ tội) |
| 14 tối | SG2 sư gia gõ cửa đưa trang sổ buộc tội |
| 15–26 | Rình cổng sau / canh kho gạo ở gò: thấy người của sư gia, quân sư (gỡ tội) |
| 18–27 | Quyết định: tố lý trưởng (thưởng 40 bạc, ông bị giam, cổng sau mở đêm công, không báo là sai) · gặp riêng (cần 2/3 chỗ gỡ tội: được tâm pháp, sư gia trốn) · bán tin |
| sau minh oan | Tối ở nhà lý trưởng hộ pháp, 3 lần vận |
| 23–31 | Con tin: cứu sớm / chuộc (trại xuống sớm) · dò đường, đón trong trận |
| 26 → trước đêm công | Đánh lên trại |

**Ngày trại đánh:** gốc 35, kẹp 28–39; nộp lương +2 · đứng ra phản đối −3 · đốt kho −2 · ám sát quân sư −2 · bán tin −4 · cứu con → sớm nhất có thể (không dưới 28, còn ít nhất 3 đêm). Báo chắc trước 3 đêm. Dữ liệu `thon_lat_cat.json` → `cong.doi_ngay`.
**Bỏ:** tâm pháp ở hầm mỏ (N7), phần thưởng tâm pháp của mô phỏng, lựa chọn "đưa Tần Thiết Hổ" ở C4 (đội tuần vào cuộc cùng lúc minh oan). Lịch sự kiện khác giãn ×7/6.

### 16.1 Đo (bot, không lỗi JS)
| Kiểu | Ván | Chết | Tố nhầm | Minh oan | Lên nấc 5 | Kết |
|---|---|---|---|---|---|---|
| Chuyên đi chuỗi | 40 | 20 | 0 | 27 | 12 (ngày 30–35) | giữ 12, chạy 7, nộp 1 |
| Chuỗi + mô phỏng | 20 | 8 | 0 | 13 | 3 | giữ 5, chạy 5, nộp 2 |
| Khôn (chọn sự kiện gần như bừa) | 40 | 13 | 15 | 7 | 0 | chạy 22, nộp 5 |
| Chọn bừa | 40 | 40 | 4 | 0 | 0 | — |

### 16.2 Lỗi còn mở: kết đánh trại gần như không thắng được
Trong 40 ván chuỗi, 4 lần đánh trại, thắng 0. Lấy 8 trạng thái thật lúc vừa lên nấc 5, đầy máu, 40 trận mỗi mức: chỉ bỏ thuốc rượu **0%** · thêm Quan Nhị đứng ngoài **2%** · thêm lửa hiệu **13%**. C7 chỉ cho chọn một trong rượu / đốt kho nên không lấy được cả hai. **Số "75% với 2 việc" ở §14.3 là sai:** nó đo rượu + đốt kho (không lấy được cùng lúc) và không tính trận chặn đầu.
Đo thử, chưa áp: C7 làm được cả rượu lẫn kho + Quan Nhị đứng ngoài **48%** · lý trưởng kìm trại chủ mạnh hơn (0,3/0,15) + rượu + Quan Nhị **44%**.

## 17. Đốt kho tách thành đêm riêng; đo sức trại chủ (2026-12-05)
**Đã dựng (người dùng duyệt):** sự kiện C10 «Đốt kho lương trại» (đường lên trại, buổi tối, ngày 27–33, cần đường tắt + dầu), tách khỏi C7. Một đêm làm được một việc.

**Trại chủ đã là nấc 5 Cảm Khí** (nấc đầu của Nội Tức), công thủ máu đang ×0,75; mạnh là do bậc «thủ lĩnh» (nhiều công pháp phẩm cao, tầng cao). Đo thử, **chưa áp** — 4 trạng thái bot lúc vừa lên nấc 5, đầy máu, 30 trận mỗi trạng thái (mẫu mỏng):

| Trại chủ | Rượu + kho | + Quan Nhị đứng ngoài |
|---|---|---|
| Thủ lĩnh (hiện tại) | 1% | 46% |
| Hạ xuống bậc tinh anh | 4% | 68% |
| Hạ xuống bậc thường | 13% | 86% |
| Thủ lĩnh, không phải đánh trận chặn đầu | 50% | 88% |
| Tinh anh, không phải đánh trận chặn đầu | 79% | 94% |

Nghẽn là trận chặn đầu Quan Nhị bào máu trước khi gặp trại chủ. Đề xuất: giữ trại chủ, **lý trưởng cầm chân kẻ chặn đầu**.

**Nhịp:** bot đi chuỗi 24 ván (không lỗi), chỉ 2 ván lên nấc 5; cả 2 ở ván đêm công ngày 33, các ván đêm công ngày 30–32 (do phản đối góp lương −3, đốt kho −2) không ván nào kịp.

### 17.1 Lý trưởng cầm chân (người dùng duyệt, dựng 2026-12-05)
Đã minh oan và lý trưởng còn khoẻ thì ông giữ kẻ chặn đầu (Quan Nhị hoặc quân sư), bạn chỉ đánh trại chủ; ông vẫn làm trại chủ yếu như cũ (10% máu, 6% công thủ). Sức trại chủ giữ nguyên. Đo lại trên 4 trạng thái: rượu **3%** · kho **1%** · rượu + kho **50%** · thêm Quan Nhị đứng ngoài **88%** · đủ năm **98%**. Bot đi chuỗi 32 ván, không lỗi: đánh trại 3 lần, thắng 3.
Thử trong bộ nhớ (chưa áp): đốt kho kéo sớm 1 ngày thay vì 2 → lên nấc 5 là 6/32 so với 4/32; chênh nhỏ, chưa đủ kết luận.

## Đang ở (2026-12-05): chờ người dùng chơi thử
**Chơi:** `demo/thon.html` (preview `demo`, thường `http://localhost:8810/thon.html`), bắt đầu ván mới (bản lưu `thon_lc9`).
**Bản hiện tại:** §16 (35 ngày, lý trưởng bị oan, ngày trại đánh xê dịch) + §17 (đốt kho là đêm riêng) + §17.1 (lý trưởng cầm chân). **Chưa commit.**
**Cần xem khi chơi thử:**
- Có dễ bị sư gia lừa không; manh mối gỡ tội có tìm nổi không.
- Có kịp lên nấc 5 trước đêm công không (bot 4/32 ván; phản đối góp lương −3 và đốt kho −2 ép ngày).
- Chuỗi sự kiện có dồn không; thời gian khám phá, làm quen đủ chưa.
- Chữ «Bỏ thuốc vào rượu», «Đốt kho lương» chưa nói rõ là của trại; đã đề nghị thêm «của trại», người dùng chưa trả lời.

**Chưa đo / để sau:** bot `mp` thường chưa chạy lại sau §16–17; số đo trận trại chỉ trên 4 trạng thái mẫu.

**Kiểm:** `node tools/he/x15_thon_thanh_ha.js` · `node tools/he/x16_thon_lat_cat.js` (sinh `demo/thon/data_thon.js`) · `node tools/he/x17_do_thon.js 40 khon|bua|mp|chuoi|chuoimp` (vài phút, chạy nền).

## 18. Chuỗi Bạch Linh Nhi và tương tác với người (2026-12-06, người dùng duyệt; số tạm)
**Luật chuỗi:** người có chuỗi (`chuoi_nguoi`) bị chặn trần hảo cảm ở sát mốc kế (39, rồi 69); chỉ sự kiện chuỗi (`kieu: chuoi`) nâng qua. Sự kiện tự tới ngay sau khi làm đúng việc (`sau_viec`), không tốn thêm buổi; «Để hôm khác» thì 2 ngày sau gặp lại.

| Bước | Điều kiện | Được / giá |
|---|---|---|
| LN1 Quyển sổ thuốc rối | hảo cảm 24, giã thuốc | +25 bạc, lên «bạn» |
| LN2 Nước sôi và buồng riêng | từ ngày 8, hảo cảm 40 | `ln_sach`, `thuoc_du`; nói thẳng thì sư gia −15 (`ln_lo`), nói tránh cần Tinh thần 0,95. Có `ln_sach` mà bỏ H8 thì dịch không giết bà lang |
| LN3 Bài thở nhà Bạch | hảo cảm 58, sau LN2 ít nhất một ngày | khí huyết ×1,15, đêm hồi thêm 5%; lên «hảo hữu». Học trong mô phỏng thì mang về được |
| H10 Linh Nhi muốn đi | như cũ | thêm lựa chọn hứa đưa cô lên Trấn (hảo hữu + `ln_duong`) |

**Tương tác (mọi người):** trò chuyện; biếu gạo / thịt / 10 bạc (mỗi người một lần một ngày, giảm 0,8 mỗi lần; chính trực chê bạc, tham thích bạc); phụ một tay (một buổi, +6, 30% nghe tin); tỉ thí (7 người biết võ, một buổi, mất tối đa 20% khí huyết); hỏi đỡ gạo (bạn, +2 đấu, −4, cách 5 ngày).

**Chưa làm:** chuỗi các người khác; `ln_lo` mới trừ hảo cảm sư gia, chưa có hậu quả riêng; bot và mô phỏng chưa dùng tương tác mới; chưa đo tương tác có làm lên nấc quá nhanh không.

## 19. Mô phỏng tự quyết (2026-12-06, người dùng duyệt; trọng số tạm)
Thay cách cũ (gặp chuyện là dừng hỏi). Chốt 2026-11-26 «lựa chọn quan trọng» giữ lại thành công tắc «dừng ở việc lớn», mặc định tắt.

- **Hướng:** chọn 1–3, trọng số 1 / 0,6 / 0,4 cho cả hành động hằng ngày lẫn lựa chọn sự kiện.
- **Lằn ranh** (mặc định bật cả ba): không đánh kèo thắng dưới 50%; chuyện tốn bạc phải còn ≥ 20; không làm người nấc «bạn» trở lên mất hảo cảm ≥ 10 hay gặp hoạ. Không còn lối nào giữ được thì chọn lối phạm ít nhất và ghi rõ.
- **Chấm điểm** (`thon.js` mục «tự quyết»): lựa chọn quy ra nét (đánh, được lòng, hại, lợi, tốn, rèn, biết thêm, học, ân, tránh, thôn) suy từ hệ quả; nhân với tính cách (`NET_TINH`) và hướng (`NET_HUONG`); cộng giá trị tự thân và cửa thắng. Chuyện không bắt buộc mà điểm thấp thì bỏ qua.
- **Báo cáo:** mỗi biến cố ghi «vì …».
- Hướng giao du: rảnh thì phụ một tay (ưu tiên người có chuỗi).

**Đo:** 14 lần mô phỏng thử không dừng, không lỗi; bot `mp` 8 ván không lỗi (chết 3 ván, 83 lần mô phỏng, 5 lần chết trong đó) — mẫu nhỏ.
**Chưa làm:** không chọn được «nhắm vào một người / một chuỗi»; bộ chấm biết trước hệ quả của lựa chọn (không biết chuyện giấu thì có thể cần che bớt); trọng số chưa chỉnh.

## 20. Năm buổi, đời sống trong thôn, người tự tìm đến (2026-12-06, người dùng yêu cầu; số tạm)
**Thời gian:** sáng · trưa · chiều · tối · đêm. Mỗi việc có `khung` (buổi làm được), `gio` 2 = tốn hai buổi (rèn, đồng, hái thuốc, đào quặng, làm thuê), việc mua bán không tốn buổi. Chỉ số mỗi buổi ×0,8; việc hai buổi công ×1,8. Từ tối được đi ngủ (hồi đủ); làm việc đêm thì đêm ấy chỉ hồi 30%, ra ngoài đêm nguy ×1,6. Đêm đa số đã ngủ (dưới nấc «bạn» không tiếp). Bản lưu mới `thon_lc11`.

**Việc có hạn:** việc thuê có suất mỗi ngày và người trả công phải còn bạc; người túng ra giành suất khuân vác; Trương Đồ mua tối đa 2 thịt/ngày. Rừng, mỏ, ruộng không cạn.

**Sinh tồn (`thon/song.js`, số trong `song`):** mỗi người có gạo, bạc; mỗi sáng kiếm bạc (giảm theo giai đoạn), mua gạo từ kho chợ, ăn một đấu. Chợ nhập 32 / 27 / 20 / 15 đấu mỗi ngày, ít thì giá +2; sạp gạo bị lật thì không nhập. Đói: người thân đem cho; kẻ gian lấy trộm (có thể bị bắt gặp, thành thù); ba ngày thì nằm liệt hai ngày (vắng cả ở đêm công).

**Giữa người với người:** mỗi buổi (trừ đêm) người cùng chỗ có thể chuyện trò, cãi, uống, tỉ thí; hảo cảm cặp đổi theo; người chơi can (dựa Tinh thần) hoặc góp chuyện, không tốn buổi. Bảng người hiện tình cảnh nhà và «dạo này» (từ quen mặt).

**Người tự tìm đến:** tối đa một lần một ngày, mỗi người cách 4 ngày: xin gạo, cho gạo, rủ rượu, ghé chuyện, nhờ việc, đòi tỉ thí, kiếm chuyện, báo tin. Mô phỏng tự đáp.

**Đo (người đứng ngoài, 20 ván):** kho chợ 40 → 36 (ngày 15) → 25 (ngày 20) → 12 (ngày 25) → 0 (ngày 30); khoảng 11 lượt nằm liệt/ván; khách khoảng 19 lần/ván.
**Đo bot:** `khon` 16 ván: chết 2 (trước §20: 6), lên nấc 5: 5 ván (trước: 0), bạc cuối tb 52 (trước 20). `bua` 12 ván chết 11; `mp` 5 ván chết 1. Không lỗi JS.
**Còn mở:** ván dễ hơn rõ, áp lực gạo/bạc lên người chơi giỏi còn nhẹ (chưa chỉnh); sự kiện cũ viết cho ba buổi, đã dời giờ bằng quy tắc, cần đọc lại lời; chưa chơi tay trọn ván.

## 21. Thêm hai chuỗi: lò rèn (Cố Thiết Chùy) và võ đường (Lôi Chấn Sơn) — 2026-12-06
- Cố Thiết Chùy: CR1 (hảo cảm 30, sau quai búa; dạy màu lửa và nước tôi, cờ `cr_toi`) → CR2 (từ ngày 8, hc 46; gập sắt, ống thổi hai chiều, `cr_thep`) → CR3 (hc 62; nhận «Chùy Cố gia», `cr_chuy`, đòn đánh ×`cf.vu_khi` 1,15). Trần hảo cảm 45 / 61 / 71 cho tới khi xong từng bước (`chuoi_nguoi.tho_ren`), nên tầng "hảo hữu" của lão chỉ tới sau CR3.
- Lôi Chấn Sơn: LC1 (hc 22, sau đứng tấn hoặc đánh mộc nhân; sổ tập và nhịp nghỉ, `lc_nhat_ky`) → LC2 (từ ngày 8, hc 42; dạy thở theo bước tấn, `lc_nhip`) → LC3 (hc 58; bài quyền gốc họ Lôi, `lc_cuoi`). Luyện võ nhân thêm `cf.lc_he` = ×1,15 sau LC1, ×1,3 sau LC3. Trần 41 / 57 / 71.
- Cơ chế mới: hệ quả `vu_khi` (thon.js apDung, dauThuTa; x16 cho phép khoá này). Mọi số là tạm. Còn 1 chuỗi cho mỗi người; Tần Thiết Hổ, bà lang Hà, sư gia chưa làm.

## 22. Thêm hai chuỗi: đội tuần (Tần Thiết Hổ) và bà lang Hà — 2026-12-06
- Việc mới để chuỗi tự đến: `tuan_dinh_di` (cổng, buổi chiều, công 6 bạc) và `theo_ba_lang` (chợ, sáng và trưa, công 5 bạc), mỗi việc 1 suất/ngày.
- Tần Thiết Hổ: TH1 (hc 22; chia ca và vòng tuần, `th_ca`: xác suất bị gây sự ×`cf.th_ca` 0,8) → TH2 (từ ngày 8, hc 46; giữ và ghi hiện trường, `th_hien`: báo Tần bổ đầu +`cf.th_hien` 0,15) → TH3 (hc 62; xem sổ riêng, `th_tin`, thêm một manh mối về lá thư nặc danh ở nhà lý trưởng, nét chữ nghiêng sổ sách, chưa nêu tên). Trần 45 / 61 / 71.
- Bà lang Hà: BL1 (hc 24; đỡ đẻ sạch, `bl_tay`) → BL2 (từ ngày 8, hc 46; cô cao ủ kín, `bl_cao`: Cao Bổ Huyết giá ×`cf.bl_giam` 0,7) → BL3 (hc 62; bà kể đêm cuối trước khi thằng bé nhà lý trưởng biến mất, đặt cờ `g_con` và thêm manh mối). Trần 45 / 61 / 71.
- Manh mối ở TH3/BL3 chỉ viết điều đã biết (thư nặc danh, bà bị dặn đừng nói), không chỉ ra thủ phạm; cần đối chiếu `loi_su_that` nếu muốn nêu tên. Mọi số tạm.

## 23. Chuỗi sư gia Tiền Bất Nhị — 2026-12-06
- Sư gia là nội gián của trại («ăn cả hai đầu»); chuỗi để ông kéo người chơi vào hùa, người chơi có thể phản ứng theo cách của người đã thấy sổ kép. Tự đến sau việc `chep_so`.
- SGC1 (hc 24; sổ phụ, chép đúng + giữ bản sao `sg_sao`, hoặc chỉ chép `sg_chep`) → SGC2 (từ ngày 9, hc 44; đưa phong thư kín ra cổng sau, `sg_thu`; mở thư xem cần PER cao, thêm `sg_biet` và manh mối) → SGC3 (hc 58): hùa (`sg_hua`, +60 bạc, ông thôi nhắm vào bạn; lý trưởng và Tần giảm hảo cảm), lật sổ phụ (`sg_lat`, cần `sg_sao`; Tần, lý trưởng nể; sư gia thành kẻ thù), từ chối thẳng (`sg_tu`, sư gia thành kẻ thù), hoặc hoãn.
- Cơ chế: `cungY('su_gia')` — có `sg_tu`/`sg_lat` thì ông chắc chắn ra tay (có chỉ số `giet` 1); có `sg_hua` thì ông không xích mích với bạn. Trần hảo cảm 41 / 57.
- Chưa nối vào đêm công `su_gia_lo` và sự kiện C2/C4; cần đối chiếu nếu hùa với sư gia rồi mới tới đêm công. Mọi số tạm.

## 24. Nối chuỗi sư gia với SG2, C2–C4 bằng cờ ẩn (2026-12-06)
- Engine: dòng thoại trong `mo` có thể mang phần tử thứ 3 là cờ (hoặc mảng cờ, `!cờ` = chưa có); chỉ hiện khi đủ cờ. Không thêm sự kiện mới.
- SG2 (ngày 14): sg_hua → sư gia đưa trang sổ "như đã hẹn"; sg_lat/sg_tu → trang giấy nằm lại bậc cửa, không ai đứng cạnh (vẫn nhặt được `bt_so`).
- C4: ba câu sư gia khác nhau theo sg_hua / sg_lat / sg_tu; ngả "gặp riêng lý trưởng" tính thêm `sg_biet`, `sg_sao` vào "đủ 2 chỗ ngờ".
- SGC3: nhắc lại trang SG2 nếu đã có `bt_so`, nhắc việc mở thư nếu `sg_biet`. C3: thêm dòng nếu `sg_thu`. C2: thêm dòng nếu `sg_chep`.
