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
- Dược liệu, khoáng dải 1 bán chỉ khoảng 1 bạc một món, nên với nhân vật chính hái đem bán gần như không đáng so với việc vặt (tới 20 bạc). NPC hái thì được quy khoảng 120 bạc một tháng. Lệch giá này để lúc chỉnh số (2.1).
- Việc săn thú trong mô phỏng cho thịt (đỡ tiền cơm), chưa bán thịt vì người chơi chưa có chỗ bán thịt.
- Số tạm ở `KB.CF`.
