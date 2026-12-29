# Kinh tế tu luyện (150: K1, K2, K3)

Chạy: cấu hình `demo`, vào ván. Tắt để so: `?gc=0` hoặc `sessionStorage.gc0 = 1` (cho các iframe đo). Code: `demo/he/gia_chuan.js`, `demo/he/nv_canh.js`.

| Làm gì | Mong đợi | Đã kiểm |
|---|---|---|
| Ở trấn trở lên, mở mục Tu hành, bấm «Thuê … bạc» ở tĩnh thất | Trừ 0,3 × T bạc (dải 1: 45), dòng nhật ký, hiện «đang thuê tháng này», tu ×1,3 | ◐ kiểm bằng lệnh `GC.thue`, chưa bấm nút |
| Ở làng | Không có dòng phòng tu | ✅ |
| Không đủ bạc thuê | Dòng «Không đủ bạc thuê…», không trừ | ⬜ |
| Ở tiệm / bảng nhiệm vụ, mục «Việc theo cảnh giới», bấm «Làm» | Có tiền công (hái thuốc dải 1: 75 bạc); việc có địch thì đánh, thua không có tiền | ◐ bảng hiện đúng, làm bằng lệnh |
| Làm lại cùng loại trong tháng | «Tháng này không còn việc đó.» | ✅ bằng lệnh |
| Nơi không ai đủ tiền thuê | «Người thuê ở đây hết tiền trả.» | ✅ |
| Đi làm xong rồi tu trong tháng | Tu ×0,85 | ✅ bằng lệnh |
| NPC bị thương khi đi làm | Thương thường (`bt` 3), không thành trọng thương | ✅ đo: chết vì thương 16–39 / 5 năm (trước sửa 286) |
| Mua Đá Mài rồi sang tháng | Không lỗi JS (trước: `ds.filter is not a function`) | ✅ bot 0 lỗi; nguyên nhân còn lại (lính tuần tra chặn đường) sửa 2026-12-23, ca `dot05` |
| `DOL.chay([12,31,40,5],{thang:12})` | Tất định, nạp lưu đạt | ✅ 2026-12-21 |
| Bot `?bot=7&kieu=khon&ngay=60` | 0 lỗi JS | ✅ 2026-12-21 |

## Đo (bật / tắt)

| Làng, thời gian | Nấc TB | Số chết |
|---|---|---|
| 12, 5 năm | 7,37 / 8,24 (−11 %) | 351 / 297 |
| 31, 5 năm | 7,52 / 8,30 (−9 %) | 336 / 283 |
| 40, 5 năm | 7,33 / 8,26 (−11 %) | 368 / 292 |
| 12, 20 năm | 9,81 / 13,03 (−25 %, sát trần) | 819 / 567 |

Của dành trung vị (túi): khoảng 650 bạc khi bật, 2.300–4.700 khi tắt.

**Tiền gửi tiền trang (nghìn bạc, làng 12), năm 5 / 10 / 15 / 20:** bật 691 / 1.452 / 2.926 / 5.260; tắt 5.280 / 12.240 / 22.621 / 38.151. **Tiêu chí K2 «đi ngang sau năm 10» CHƯA đạt** (ít hơn ~7 lần nhưng vẫn tăng).

## Lỗi / hạn chế đã biết
- 20 năm: chậm sát trần 25 %, chết nhiều hơn khoảng 40 %.
- Săn trùm và áp tiêu chiếm phần lớn lượt việc.
- Nút không có thế lực giữ và quỹ chợ trống: bảng vẫn hiện nút «Làm», bấm mới báo hết tiền.

## Chưa làm
- K3 đã code 2026-12-21 (`demo/he/bi_tich.js`), K3b sửa và kiểm trong game 2026-12-23: xem bảng test ở `test_case/CAN-TEST-TU-DUET.md`.
- Linh địa phía người chơi chưa bấm thử.

## Kiếm bạc khi túng: một phép cân nhắc (2026-12-23)
Code: `demo/he/kiem_bac.js` (`KB`), chỗ gọi ở `gia_chuan.js` (hết tiền cơm), `viec.js` (thất nghiệp), `mp_song.js` (mô phỏng). Hành động CN `kb_lam_thue / kb_san / kb_hai / kb_dao / kb_viec / kb_ban`, yếu tố dùng lại (`lay_duoc, viec_nguy, muon_thu, do_duong, giu_tien`). Tắt: `?kb=0`.
Chạy: `node tools/test/ca.js kiembac '?dd=1' 0`. Trong console: `KB.dem`, `KB.canNg()`.

| Làm gì | Mong đợi | Đã kiểm |
|---|---|---|
| NPC còn dưới 3 tháng cơm | So làm thuê với chuyến săn / hái / đào đáng nhất trong một bước đường; người gan, mạnh nghiêng về săn | ✅ ca; 48 tháng bản thử: hái 693, đào 272, làm thuê 201, săn 97 |
| NPC thất nghiệp | Chọn chuyến đáng nhất, không theo thứ tự săn → hái → đào; tháng đã đi thì không đi nữa | ✅ ca |
| NPC có nguyên liệu dư | Bán khi túng, giữ vật cần phá cảnh; giàu thì không bán lỗ | ✅ ca |
| Đo 48 tháng, bật so với `?kb=0` | Không ai đói thêm, bạc và cảnh giới gần như cũ | ✅ đói 0 / 13 lượt; bạc giữa 618 / 612; nấc 5,02 / 5,13; bị thương khi đi săn kiếm sống 8 / 84 |
| Mô phỏng, hết bạc | Mọi nơi có dân ở bản thử đều có cách kiếm sống | ✅ ca; bản đầy đủ còn 4 nơi hẻo lánh không có |
| Mô phỏng, hướng «Hái thuốc» khi túng | Hái xong bán phần dư (giữ thuốc cầm máu, vật phá cảnh); dưới 1 tháng tiền ăn mới đi kiếm cách khác | ✅ ca |
| Việc phải đánh | Đánh nháp 4 trận để lượng sức, chắc thua thì không nhận; mạnh lên thì lượng lại | ✅ ca |
| Hướng «Kiếm bạc» trên giao diện | Thẻ hiện, chạy ra bạc, không lỗi JS | ✅ 13 → 92 bạc |
| Người dùng chơi thử | | ⬜ |

### Hạn chế đã biết
- Việc săn thú trong mô phỏng cho thịt (đỡ tiền cơm), chưa bán thịt vì người chơi chưa có chỗ bán thịt.
- Số tạm ở `KB.CF`.

## Việc thuê có tên, có suất (2026-12-23)
Thay nút «Làm việc vặt». Code: `demo/he/viec_thue.js` (`THUE`), dữ liệu `the_gioi/du_lieu/viec_thue.json` (xuất bằng x01), chữ ở `loi/vi/khung.json` (xuất bằng `x28_xuat_loi.js`). Tắt: `?thue=0`.
Chạy: `node tools/test/ca.js viecthue '?dd=1' 0`. Trong console: `THUE.ds(S.node)`, `THUE.tot()`, `THUE.dem`.

| Làm gì | Mong đợi | Đã kiểm |
|---|---|---|
| Vào quán trọ, y quán, tiệm rèn, chợ, nhà trưởng thôn… | Nút «Làm thuê: phụ rèn (35 bạc, một tháng một việc)», tên theo nơi | ✅ ca + bấm: đi tuần đêm 60 → 95 bạc, 130 → 91 tinh lực |
| Làm việc thứ hai trong tháng, ở bất cứ đâu | Nút khoá «Tháng này bạn đã đi làm thuê rồi»; sang tháng nhận lại được; trông vườn, làm hầu nhà NPC cũng tính | ✅ ca + bấm |
| Dân quanh đó nhận trước | Nơi đó «đã đủ người làm», còn khuân vác ở chợ, cổng, bến, quán trọ… (18 bạc hoặc bằng tiền cơm rẻ nhất nếu lương thực đắt) | ✅ ca |
| Bảng: hái thảo dược | Nộp 12 dược liệu đúng dải mới được 75 bạc; thiếu thì báo thiếu, không mất gì; món còn cần để phá cảnh nộp sau cùng | ✅ ca + bấm 95 → 170 bạc |
| NPC nhận việc hái ở bảng | Phải có bãi dược còn lượt trong một bước đường, mất một lượt bãi | ✅ ca |
| Hái chăm một tháng rồi bán lẻ | Khoảng 50–70 bạc | ✅ đo 56 tháng tự hái: TB 65 (p10 45, p90 100) |
| Mô phỏng «Kiếm bạc» | Chọn được việc thuê, để dành dược liệu cho việc ở bảng, hết cơm thì bán | ✅ ca |
| NPC theo cùng thang | Tiền công thường ×0,45, chuyến hái 0,8 → 0,45, săn 1,2 → 0,7 lần thước lương | ✅ đo, bảng dưới |
| Nhiệm vụ dẫn truyện «Làm 2 việc» (trước là 3) | Đếm cả việc thuê lẫn việc ở bảng | ⬜ chưa bấm |
| Người dùng chơi thử | | ⬜ |

Đo NPC (làng 0 bản thử 48 tháng; làng 3 bản đầy đủ 10 tháng), thang cũ → mới: đói 15 → 0 và 8 → 8 lượt người-tháng; người-tháng túng 9 % → 15 % và 7 % → 10 %; bạc giữa 543 → 382 và 648 → 380; nấc trung bình 4,84 → 5,18 và 6,81 → 6,74.

**Các số trên sai, đo lại 2026-12-23:** môi trường đo bằng Node không phát `DOMContentLoaded`, nên NPC không mua vật phá bình cảnh, không thuê phòng tu. Đã sửa `tools/test/moi_truong.js`. Đo đúng (bản thử, 48 tháng), thang cũ → mới: đói 0 → 7 lượt người-tháng, túng 13 % → 18 %, bạc giữa 424 → 294, nấc trung bình 6,30 → 5,80. Tức hạ tiền công làm NPC tu chậm đi, không phải nhanh lên.

Thu chi NPC một tháng (bản thử, 36 tháng, đo đúng), dải 1 / 2 / 3: thu 95 / 114 / 120, ăn 48 / 47 / 60, chi tu luyện 39 / 55 / 45. Thước giá tu luyện T là 150 / 270 / 480.

### Hạn chế đã biết
- Thợ rèn mua khoáng rồi rèn vẫn lời khoảng 130 bạc một tháng (3 mẻ, hết khoáng ở chợ thì thôi), cao hơn việc thuê và hái. Để lúc chỉnh số (2.1).
- Giá dược liệu, khoáng phía người chơi bằng 0,35 giá bên NPC (`GC.CF.nlNc`), vì một chuyến của người chơi được nhiều món hơn.

## Khung lời theo mã khoá (2026-12-23)
Code: `demo/he/loi.js` (`LOI`), đặc tả `the_gioi/166` §3.8.

| Làm gì | Mong đợi | Đã kiểm |
|---|---|---|
| `LOI.t('thue.nut', {…})` | Ra câu đã điền biến; thiếu khoá thì hiện mã khoá và ghi `LOI.thieu` | ✅ ca |
| `LOI.noi(khoa, { p })` | Mục khớp tính cách / tình hình nhất, không lặp câu vừa nói, thiếu thì lùi khoá cha | ✅ ca (câu thử, kho lời nhân vật còn trống) |
| `LOI.xung(p)` | Cặp xưng hô ra chữ với mọi NPC, thù địch gọi «ngươi» | ✅ ca |
| Mã dùng khoá chưa có trong kho | `x28_xuat_loi.js` báo lỗi, không ghi file | ✅ |

## 2.1 — Bảng tài nguyên theo dải, kho thế lực theo dải (2026-12-23)
Đặc tả: `the_gioi/155` R1 + §3.2c. Dữ liệu: `the_gioi/du_lieu/vat_tu_hanh.json` (viết tay) → `node tools/he/x29_thang_tai_nguyen.js` sinh `thang_tai_nguyen.json` → `x01`. Code: `tu_hanh.js`, `tl_quyet.js` (`TLV`, số ở `TLV.KHO`), `so_tl.js`, `hd_co.js`.
Chạy: `node tools/test/ca.js dot21 '?dd=1' 0`.

| Làm gì | Mong đợi | Đã kiểm |
|---|---|---|
| Sổ thiên cơ → Đạo tu, xem vật của từng thanh | Tên là món có thật trong dữ liệu (Liên Tử Hồ, Đào Nhân, Thủy Tinh Thạch…), rê chuột thấy nơi có món đó | ✅ ca + giao diện |
| Hái, đào được món có tên trong bảng | Dùng thẳng được, không phải mua | ✅ ca |
| Ván lưu cũ có món tên cũ (Kình Sa, Trà Tĩnh Tâm…) | Mở bảng tu hành thì đổi sang món mới, đủ số | ✅ ca |
| Tiệm thuốc | Chỉ bày vật của dải mình; món có ở hai bảng chỉ còn một giá | ✅ ca |
| Trong thế lực, bấm «Đổi … cống hiến» | Trừ cống hiến, mỗi tháng có suất theo cấp (2–4 món); hết suất thì nút mất, sang tháng có lại | ✅ ca + giao diện |
| Bảng thế lực → Kho vật tu hành | Từng dải đủ / còn ít / cạn, số suất còn lại | ✅ ca + giao diện (đọc chữ) |
| Kho dải 1–2 | Quỹ còn trên một tháng chi là đặt mua đủ | ✅ ca |
| Kho dải 3 | Mua có hạn mức, dồn theo tháng | ✅ ca |
| Kho dải 4 | Quỹ đầy cũng không mua được, chỉ từ điểm tài nguyên đang giữ | ✅ ca |
| Dải 5, vật ngộ tính | Kho không cấp | ✅ ca |
| Thế lực C4 / C3 | Kho tới dải 2 / dải 3 | ✅ ca |
| Lĩnh nguyên liệu ở kho mà món đó dùng để tu được | Trả giá vật tu hành và tốn một suất | ✅ ca |
| Người dùng chơi thử | | ⬜ |

**Đo 20 năm** (`?dd=1`, người có từ đầu ván và còn trong thế lực, làng 0 / 2 / 3):

| | Trước 2.1 | Sau 2.1 | Đích §3.2c |
|---|---|---|---|
| Nấc trung bình | 14,6 / 14,2 / 14,6 | 13,0 / 12,7 / 12,7 | 14 ± 0,5: **chưa đạt** |
| Tổng quỹ thế lực | 404 / 334 / 359 nghìn | 602 / 565 / 573 nghìn | không âm |

- Phần hụt nằm ở dải 4–5: thử cho kho mua cả hai dải này và bỏ trần theo tầng thì về 14,5 (mới đo làng 0). Nới hạn mức dải 3 gấp ba, nới kèm thêm suất, hay chỉ bỏ trần theo tầng (làng 0 và 3) vẫn 12,4–13,0.
- Quỹ thế lực dày lên khoảng một nửa so với trước vì không còn mua vật dải 4–5: theo dõi khi đo lại sau đợt 2–3.
- Các nguồn dải 4 khác mà §3.2c kể (triều cống 3.6, cướp, bí cảnh) chưa nối vào kho. Trong trần chậm 25% của `160`.
- Người không thế lực: chỉ còn 4–7 người, phần lớn mới 18 tuổi, nên trung bình 1,5–2,1 không so được với đích «không dưới 5» (trước 2.1 cũng 1,6–2,5).

### Chưa làm, làm ở bước nào
- Kho tính theo thế lực, chưa theo từng phân đà: Có 2 (mạng phân đà `156` §3.10b).
- Vật tăng căn cốt, ngộ tính mới ghi nguyên liệu gốc, chưa tự luyện được: `155` R2. Kho nút vẫn tự sinh: R2.
- 34 nguyên liệu chưa có công thức đều đã có vai (dùng thẳng, phá bình cảnh, bán chợ).

## Bước 2.3: chợ bán theo dải (`155` §3.2b, `cho_dai.js`)
Chạy: `node tools/test/ca.js dot23 '?dd=1' 0`. Tắt luật chợ để so: thêm `?chd=0`.

| Làm gì | Mong đợi | Đã kiểm |
|---|---|---|
| Tới chợ, tiệm ở thôn hoặc trấn khi cần vật dải 3 | Không có hàng, có câu nói chỗ tìm (thành lớn, hắc thị, kho thế lực) | ✅ ca + giao diện |
| Ngăn Tu hành khi đứng ở trấn, đang dải 3 | Ẩn nút «Mua», nút «Đổi cống hiến» vẫn còn | ✅ ca (nút Mua) · ◐ nút Đổi chưa thử cùng lúc |
| Mua vật dải 3 ở thành | Mua được, mỗi tháng có số món (thành 6, hắc thị 3), NPC mua chung nhưng chừa lại 2 | ✅ ca |
| Cần vật dải 4 trở lên | Không tiệm nào bán | ✅ ca |
| Kho chợ sau nhiều tháng | Thôn, trấn, sơn môn chỉ dải 1–2; thành có ít dải 3 | ✅ ca + đo 10 năm |
| Ai đó bán món dải 3 ở trấn | Vào kho thế lực (của người bán, hoặc chủ nơi), trừ quỹ; không ai đủ quỹ thì mất khỏi nơi đó | ✅ ca |
| Ván lưu trước 2.3 | Hàng vượt trần rời chợ một lần, hàng thường giữ nguyên | ✅ ca |
| Thợ rèn cần khoáng dải 3 trở lên | Lấy từ kho thế lực của khách, trừ điểm cống hiến của khách | ✅ đo 7,5 năm, làng 0: 77 lần; dải 1–3 vẫn đủ binh khí như khi tắt luật, dải 4 ít hơn (2 / 8 người so với 6 / 10) |
| Người dùng chơi thử | | ⬜ |

**Đo 30 năm** (`?dd=1`, mọi người trong thế lực, làng 0 / 2 / 3):

| Nấc trung bình | 10 năm | 20 năm | 30 năm |
|---|---|---|---|
| Trước 2.3 | 7,4 / 7,5 / 7,4 | 9,3 / 9,7 / 9,7 | 10,2 / 10,8 / 10,8 |
| Sau 2.3 | 7,9 / 8,0 / 7,7 | 9,2 / 9,6 / 9,2 | 10,1 / 10,4 / 9,5 |

- 10 năm đầu nhanh hơn một chút, sau 30 năm chậm hơn khoảng nửa nấc: vật dải 3–4 giờ chỉ còn ở kho thế lực. Để đo lại sau đợt 3.
- Cách đo khác bảng 2.1 (ở đó chỉ tính người có từ đầu ván), nên không so số hai bảng với nhau.
- Tán tu vượt dải 3 khó hẳn: còn hắc thị, thành, tự săn, đấu giá, bảng đăng tìm. Hai làng còn 1–4 người ngoài thế lực, một làng không còn ai, nên chưa đủ mẫu để kết luận.

## Công tăng theo đại cảnh giới (2026-12-28)

Cách chạy: `node tools/test/ca.js viecthue ?dd=1 0`, `kiembac`, `tatdinh`, `luunap`.

| Làm gì | Mong đợi | Đã kiểm |
|---|---|---|
| NPC, người chơi đại cảnh giới 2 trở lên làm việc thuê, đi làm, bán đồ hái săn | Nhận hơn 10% mỗi đại cảnh giới (×1,1 / 1,21 / 1,33 / 1,46); giá cơm không đổi | ◐ Claude chạy bốn ca và DOL hai làng đạt; chưa bấm tay, chưa có ca so đúng số tiền |

## Mức độ cần tiền của NPC (2026-12-28)

Cách chạy: `node tools/test/ca.js kiembac ?dd=1 0`, `viecthue`, `tatdinh`, `luunap`, `canh_thu`.

| Làm gì | Mong đợi | Đã kiểm |
|---|---|---|
| NPC đủ cơm nhưng chưa đủ tiền mua vật đột phá hoặc thuê phòng tu | Vẫn tự cân đi hái, săn, đào, làm thuê; người bị thương, đi ở, trong ngục thì không và không được đỡ đần | ◐ đo hai làng 36 tháng: số chuyến hái săn đào tăng gấp đôi; chưa có ca riêng |
| NPC đủ tiền cho thứ đang nhắm, không tham | Không đi kiếm thêm | ⬜ |

Lỗi đã biết: số người kẹt vì thiếu tiền gần như không giảm dù đi làm nhiều hơn.

## Kho chung, bước T1 (2026-12-28)

Cách chạy: `node tools/test/ca.js khochung ?dd=1 0`, `tatdinh`, `luunap`; `?kc=0` để tắt.

| Làm gì | Mong đợi | Đã kiểm |
|---|---|---|
| Người bán hàng khi kệ đã đầy, hoặc hàng nơi ấy chưa bày được | Vào kho chung, không mất; kỳ trân không vào | ✅ ca khochung |
| Sang tháng, nơi đang cần món | Kệ được bù từ hàng thừa trong vùng rồi từ kho; kho thiếu thì chia theo cầu; không sinh thêm hàng | ✅ ca khochung |
| Nơi có ít nhất 6 võ giả đại cảnh giới 3 trở lên | Kệ bày được hàng dải tới bậc đó, mỗi món 1 cái; một cao thủ ghé qua thì không | ◐ ca kiểm kệ; chưa bấm mua trên màn |
| Đất đổi chủ | Vùng tính lại | ✅ ca khochung |
| Kho lâu dài | Không phình: mỗi món có trần 6 tháng cầu (ít nhất 6) | ◐ đo 108 tháng một làng |

Kệ sau khi siết: gần mức trước khi có kho chung (làng 31, 36 tháng: 1.182 so với 1.130).

## Kho chung, bước T2: giá vùng, đường, người buôn (2026-12-29)

Cách chạy: `node tools/test/ca.js khochung ?dd=1 0`, `tatdinh`, `luunap`.

| Làm gì | Mong đợi | Đã kiểm |
|---|---|---|
| Mua bán trong tháng | Giá giữ nguyên tới đầu tháng sau | ✅ ca khochung |
| Một nơi hết hàng | Giá lên dần qua hai tháng | ✅ ca khochung |
| Thổ phỉ từ 7 người tụ quanh một nơi, hoặc nơi đó loạn | Đường bớt thông, giá lên, hàng từ kho về ít hơn | ✅ ca khochung (thổ phỉ); ◐ loạn chưa có ca |
| Nơi gần đó đắt hơn hẳn | Thương nhân chở hàng sang, được lãi; qua nơi có thổ phỉ có thể mất hàng | ✅ ca khochung; ◐ mất hàng chưa có ca |
| Xem giá ở màn chợ | Giá theo vùng | ⬜ chưa bấm trên màn |

Lỗi đã biết: cắt đường ít làm vơi kệ (phần lớn hàng làm tại chỗ); lãi người buôn tự sinh bạc.

## Kho chung, bước T3: nguồn hàng hiếm, giữ món cần (2026-12-29)

Cách chạy: `node tools/test/ca.js khaihiem ?dd=1 0`, `tatdinh`, `luunap`.

| Làm gì | Mong đợi | Đã kiểm |
|---|---|---|
| Thế lực giữ điểm có món hiếm, đủ bạc, có người | Người đi lấy được món; ngân khố trừ đúng bằng tiền người nhận | ✅ ca khaihiem |
| Ngân khố thiếu, hoặc không có người | Không cử | ✅ |
| Đi gặp nạn | Bị thương, không hàng, không công | ✅ |
| NPC hái được món hợp mấy nấc tới hoặc món ngộ đang tu | Giữ, không bán | ✅ (món ngộ: chỉ đo, chưa có ca riêng) |
| NPC đang túng | Bán | ⬜ chưa có ca |
| Chơi vài tháng rồi xem chợ | Hàng hiếm nhiều hơn trước | ⬜ chưa bấm trên màn |

Lỗi đã biết: thế lực nghèo ít khi cử được người; còn khoảng 12 lần mỗi năm bán rồi mua lại.

## Bước T4: sổ bạc (2026-12-29)

Cách chạy: `node tools/test/ca.js sobac ?dd=1 0`, `tatdinh`, `luunap`.

| Làm gì | Mong đợi | Đã kiểm |
|---|---|---|
| Mua hàng ở một nơi | Bạc về ngân khố thế lực giữ nơi | ✅ ca sobac |
| Bán hàng | Ngân khố trả đúng số nhận, không sinh bạc | ✅ |
| Nơi hết bạc, người chơi bấm bán ở cửa hàng | Không mất hàng, có dòng báo | ✅ ca; ⬜ chưa bấm trên màn |
| Ngân khố mỏng | Bảng việc ít việc, thù lao thấp; chỉ còn một tháng chi thì ngừng | ✅ |
| Người chết còn bạc | Về ngân khố | ✅ |

Lỗi đã biết: quỹ gần rỗng tới khi có mua sỉ (T5); nơi nghèo nhiều lúc không mua hàng của NPC.

## Bước T5: mua sỉ, giá hai tầng (2026-12-29)

Cách chạy: `node tools/test/ca.js muasi ?dd=1 0`.

| Làm gì | Mong đợi | Đã kiểm |
|---|---|---|
| Kho ế / khan | Giá sỉ thấp / cao hơn giá gốc | ✅ ca muasi |
| Người đứng đầu đặt giá thấp nhất | Giá lẻ không dưới 0,9 sỉ | ✅ |
| Mua ở chợ rồi bán ngay | Không lãi ở bất kì nơi nào | ✅ |
| Mua sỉ | Ngân khố trả vào quỹ; cạn thì không mua được | ✅ |
| Có hàng dân góp | Phần tiền tương ứng về thế lực góp | ✅ |
| Hàng hiếm thiếu | Chia từng vòng | ✅ |
| Đổi món trong kho thế lực | Trừ cống hiến; người đứng đầu lấy không | ✅ ca; ⬜ người chơi chưa có nút |
| Chơi thử giá ở chợ | Đắt, rẻ đổi theo tháng | ⬜ chưa bấm trên màn |

Lỗi đã biết: quỹ gần rỗng; hàng dân chỉ chiếm khoảng 3 % tiền sỉ.

## Sửa dòng tiền (2026-12-29)

Cách chạy: `node tools/test/ca.js qtban ?dd=1 0`. Thay mục «quỹ bù» ở bước T4.

| Làm gì | Mong đợi | Đã kiểm |
|---|---|---|
| Bán ở nơi đủ tiền | Thế lực trả, hàng lên kệ, quỹ không đổi | ✅ ca qtban |
| Bán ở nơi hết tiền | Thị trường trả, hàng vào kho chung | ✅; ⬜ chưa bấm trên màn |
| Thế lực và quỹ đều hết tiền | Không bán được, giữ hàng | ✅ |

Lỗi đã biết: ca `dot23` (trần hàng ở chợ) trượt 5 mục từ trước T3, chưa sửa.

## 201 V0: thị trường biết từ chối (2026-12-29)

Cách chạy: `node tools/test/ca.js qtban ?dd=1 0`.

| Làm gì | Mong đợi | Đã kiểm |
|---|---|---|
| Bán món mà kho gần đầy | Giá thấp hơn lúc kho rỗng | ✅ |
| Bán món đã đầy trần | Không bán được | ✅; ⬜ chưa bấm trên màn |
| Bán nhiều hơn chỗ trống | Mua phần còn chỗ, giữ lại phần dư | ✅ |

## Dân làm theo cầu (2026-12-29)

Cách chạy: `node tools/test/ca.js dancung ?dd=1 0`.

| Làm gì | Mong đợi | Đã kiểm |
|---|---|---|
| Món giai cao, hiếm hơn | Dân lo phần ít hơn | ✅ ca dancung |
| Món không ai cần | Dân không làm, kho giữ 2 | ✅ |
| Cầu vắng vài tháng | Sản lượng giảm dần, không tụt ngay | ✅ |
| Võ giả đi thu thập bù phần thiếu | Số món NPC bán tăng | ❌ chưa tăng |
| Chợ có vắng hàng quá không | Chơi thử | ⬜ chưa bấm trên màn |

## Đi thu thập theo giá thu mua (2026-12-29)

Cách chạy: `node tools/test/ca.js diha ?dd=1 0`.

| Làm gì | Mong đợi | Đã kiểm |
|---|---|---|
| Kệ và kho đầy món của bãi | Chuyến đi không còn đáng | ✅ ca diha |
| NPC đi một chuyến | Vật bị lấy khỏi bãi bằng số bán cộng số giữ | ✅ |
| Tiền nhận | Đúng bằng tiền người mua trả | ✅ |
| Hàng khan thì nhiều người đi hơn | Theo dõi nhiều tháng | ◐ đo tổng số món tăng, chưa đo riêng từng món |

## Số món một chuyến (2026-12-29)

| Làm gì | Mong đợi | Đã kiểm |
|---|---|---|
| Đi nơi nhiều thú so với nơi không thú | Đem về gấp hơn hai lần | ✅ ca diha |
| Người cao giai đi hái món thấp | Được nhiều hơn | ✅ |

## Cách đi thu thập (202, 2026-12-29)

| Làm gì | Mong đợi | Đã kiểm |
|---|---|---|
| Người giai thấp nhắm món cao hơn hai giai | Không lấy được | ✅ ca diha |
| Người yếu hơn thú quanh bãi | Chỉ lấy được phần rìa | ✅ |
| NPC còn tâm lực | Đi thêm chuyến trong tháng, có hạn | ✅ |
| Người chơi hái ở ô | 0 đến trần, bãi giảm đúng bằng số đem về | ✅ ca dot44; chưa bấm trên màn |

## Món lẻ và tiền ba bậc (2026-12-29)

Cách chạy: `node tools/test/ca.js chianho ?dd=1 0`.

| Làm gì | Mong đợi | Đã kiểm |
|---|---|---|
| Mua 1 món ở chợ | Trả giá một món (tính bằng đồng), hành trang tăng 1 | ✅ ca và trên màn |
| Mở hành trang | Số lượng theo món, không có chữ «bó» | ✅ trên màn |
| Số tiền từ 100 bạc hoặc có phần lẻ | Hiện theo vàng, bạc, đồng | ✅ trên màn |
| Bán món lẻ | Được tiền theo giá từng món | ⬜ |
| Hái một lượt ở bãi | Hàng chục món, bãi vơi ít | ✅ |
| Đan căn cốt giai 1 | Cần 40 món | ◐ phần lấy món; chưa bấm trên màn |
| NPC đi hái về bán | Bán đúng từng món, chỉ giữ phần chỗ mua không còn nhận | ✅ ca diha |
| Bấm «Bán nguyên liệu», bấm một món, gõ 7, Enter | Bán đúng 7 món, tinh lực giữ nguyên | ✅ bấm trên màn |
| Nhấn giữ một ô, tích thêm, bấm «Bán n ô đã chọn» | Bán hết số của các ô đã tích | ✅ bấm trên màn (nhấn giữ giả lập bằng sự kiện; điện thoại thật ⬜) |
| Bán 1 món giá lẻ | Nhận đúng số đồng | ✅ ca chianho |
| Mua 1 món | Không tốn tinh lực | ✅ |
| Ở chợ bấm «Mua đồ», bấm một món, gõ 25, Enter | Túi thêm 25 món, trả đúng giá, hàng chợ bớt 25 | ✅ bấm trên màn, ca chianho |
| Gõ số lớn hơn số còn | Chỉ mua được số còn lại | ✅ ca chianho |
| Xem túi, kho vườn, kệ, nhật ký, việc gom sau khi có nguyên liệu | Số hiện theo món (một đơn vị cũ = 20) | ◐ mới xem ô túi trên màn |
| Xem công thức đan, chế tác; việc gom, việc nhờ | Mỗi công thức, mỗi việc một số món riêng, nhiều món một lần, không phải bội của 20 | ◐ ca chianho kiểm cách ra số; chưa xem từng màn |
| Dùng 38 trong 45 món | Còn đúng 7 món | ✅ ca chianho |
| Chạy 12 tháng ở ba làng, nạp lưu giữa chừng | Kho không âm, chỉ số khan không hỏng, kết quả y chạy thẳng | ✅ DOL làng 12, 31, 5 |

## Đầu ra của kho món hiếm (200 §17, 2026-12-29)

Cách chạy: `node tools/test/ca.js khodau '?dd=1' 0`; cảnh thử `kc_doi`, `kc_dau`.

| Làm gì | Mong đợi | Đã kiểm |
|---|---|---|
| Kho dư món hiếm, ngoài môn có người cần | Gửi đấu giá, kho bớt một | ✅ ca |
| Ế | Món về kho, chưa gửi lại ngay | ✅ ca |
| Người chơi ra giá cao nhất | Trả bạc, nhận món, ngân khố thu trừ phí | ✅ ca |
| Màn kho: đổi món bằng cống hiến | Trừ điểm, tốn một suất; thiếu điểm hoặc hết suất thì khoá | ✅ ca · ⬜ bấm trên màn |
| Xong việc cho thế lực khá giả | Được thưởng một món trong kho | ✅ ca · ⬜ chơi thật (kho thường trống) |

## Thương mại T6 (200 §18, 2026-12-29)

Cách chạy: `node tools/test/ca.js thuongmai '?dd=1' 0`; cảnh thử `tm_cho`.

| Làm gì | Mong đợi | Đã kiểm |
|---|---|---|
| Mua lô ở thành | Rẻ hơn mua lẻ; mua rồi bán ngay tại chỗ không lãi | ✅ ca và trên màn |
| Mua dưới 10 món theo giá lô, hoặc ở thôn | Không được | ✅ ca |
| Đặt hàng, sang tháng | Trừ cọc 20 %; hàng tới có thư; nhận thì trả nốt | ✅ ca · đặt đã bấm trên màn, chưa bấm «Nhận» |
| Quá 6 tháng không có hàng | Hoàn cọc | ✅ ca |
| Hàng tới mà không nhận | Mất cọc, hàng ở lại chợ | ✅ ca |
| Ký gửi giá bằng giá chợ / đắt hơn | Bán dần, thu sau phí / không ai mua | ✅ ca · gửi đã bấm trên màn |
| Người buôn hết vốn | Không đi chuyến | ✅ ca |
| Điện thoại | Màn chợ không vỡ | ⬜ |

## Sách, đồ cũ, sàn đấu giá T7 (200 §19, 2026-12-29)

Cách chạy: `node tools/test/ca.js chodo '?dd=1' 0`; cảnh thử `cd_sach`, `dg_san`.

| Làm gì | Mong đợi | Đã kiểm |
|---|---|---|
| Mua cất một cuốn sách ở chợ | Trừ bạc, chợ bớt một bản, chưa học | ✅ ca và trên màn |
| Đọc / bán lại | Đọc thì mất sách; bán lại thu 40 % | ✅ ca · đọc đã bấm trên màn, bán lại mới qua ca |
| Mua đến hết bản, sang tháng | Không mua được; tháng sau có thêm 6 | ✅ ca |
| Sách môn ở tàng thư (mua cất, trả lại) | Trả lại đúng thứ đã đổi | ⬜ |
| Bán vũ khí, mở tab Đồ cũ | Món nằm lại nơi bán, mua lại được | ✅ ca · mua lại đã bấm trên màn |
| NPC mua pháp bảo cũ | Trừ bạc, chợ bớt | ✅ ca |
| Sàn đấu giá: lọc, ra giá | Ba loại một danh sách; ra giá được | ✅ ca và trên màn (ra giá vật bình cảnh, pháp bảo) |
| Điện thoại | Hai màn không vỡ | ⬜ |
