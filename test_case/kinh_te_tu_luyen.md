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
