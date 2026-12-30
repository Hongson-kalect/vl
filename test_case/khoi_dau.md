# Khởi đầu: hạt ván, xuất thân

Chạy: `node tools/test/ca.js dot61 '?dd=1' 0`.

## Bước 6.1 (`183` X1): hạt ván, xuất thân một nguồn
| Làm gì | Mong đợi | Đã kiểm |
|---|---|---|
| Bấm «Bắt đầu» hai ván | hai hạt khác nhau, hai thế giới khác | ✅ ca `dot61` (Node) |
| Mở `?dd=1&hatvan=77`, Bắt đầu | thợ rèn ở Nguyệt Lý Thôn, 194 người, người đầu tiên Trần Thanh Hải | ✅ trình duyệt |
| Vẫn hạt 77, chơi 2 tháng rồi vào ván lần nữa trong cùng trang | lại đúng làng, đúng người, tháng 1 | ✅ trình duyệt và `dot61` |
| Lưu, vào ván khác, nạp lại | đúng thế giới cũ, chạy tiếp khớp | ✅ `dot61` |
| Thợ rèn | mọi số như trước khi gom | ✅ `dot61`, và so toàn bộ trạng thái 10 tháng với mã 294881c/d40e924 |
| `?dd=1&bot=7&xt=tho_ren` | bot chạy, không lỗi JS | ◐ 32 bước, tới ngày 61 |
| Người dùng tự chơi thử | — | ⬜ |

## Bước 6.6 (`183` X3–X4): Dược đồng, Con nhà tội đày
Chạy: `node tools/test/ca.js dot66 '?dd=1' 0`. Tắt luật tội tịch: `?toi=0`. Thử nhanh một xuất thân: `?dd=1&xt=duoc_dong`.

| Làm gì | Mong đợi | Đã kiểm |
|---|---|---|
| Màn đầu | ba thẻ chơi được, hai thẻ «Sắp có» | ◐ danh sách lấy từ dữ liệu (`dot66`); chưa nhìn trong trình duyệt |
| Chọn Dược đồng | làng có y quán, tủ thuốc ở nhà, nghề y 1, không lò rèn | ✅ `dot66` |
| Chọn Tội đày | vài dân làng mang «Tội tịch», trấn gần cửa gắt | ✅ `dot66` |
| Tội đày tới cổng cửa ≥ 60 không giấy | bị chặn; người thường chỉ khai báo | ✅ `dot66` (hàm `CC.lyDo`), ⬜ bấm thật |
| Xin giấy khi không ai bảo lãnh / có bảo lãnh | giá ×3 / giá thường | ✅ `dot66` |
| NPC tội tịch tới cổng đó | bị chặn; có giấy thì qua | ✅ `dot66` |
| 12 tháng ngầm, lưu / nạp, mỗi xuất thân mới | không lỗi, đúng trạng thái | ✅ `dot66` |
| Thợ rèn | y như trước | ✅ `dot61`, so trạng thái 10 tháng với c245b02 + 3.8/3.9 (2 cặp làng/hạt) |
| Người dùng tự chơi thử | — | ⬜ |

## Bước 6.8 (`183` X2): màn đầu, mở dần giao diện
Chạy: `node tools/test/ca.js dot68 '?dd=1' 0`. Tắt: `?mo=0`.

| Làm gì | Mong đợi | Đã kiểm |
|---|---|---|
| Màn đầu | ba thẻ, mỗi thẻ ba dòng, không «Sắp có», công tắc + ô hạt | ◐ `dot68` (chuỗi dựng); ⬜ nhìn trên trình duyệt |
| Ván mới không tích | chỉ 3 nút góc; phím J, T, K vẫn mở được và làm nút hiện luôn | ✅ `dot68` (`UI.mo`, style nút); ⬜ bấm phím thật |
| Xong cảnh 0a, hoặc sang tháng 2 | hiện Sổ, Mô phỏng + gợi ý; bấm thì gợi ý tắt | ✅ `dot68`; ⬜ nhìn vị trí bong bóng |
| Từng điều kiện Kĩ năng, Cảnh giới, Tư chất, Thể hiện, Danh, Tin | mở đúng cái đó | ✅ `dot68` |
| Ngăn con chưa mở trong Hồ sơ / Sổ | không thấy tab; hàng «Thể hiện» ẩn; Hồ sơ có tab Đạo tu khi Sổ chưa mở | ⬜ trình duyệt (DOM giả không kiểm được) |
| Menu → «Đã chơi rồi» | bật hiện đủ, tắt ẩn lại | ◐ hàm `MODAN.datDu`; ⬜ bấm ô trong Menu |
| Lưu / nạp; bản lưu cũ | giữ đúng; bản cũ mở hết | ✅ `dot68` |
| Gõ hạt 77 rồi Bắt đầu | đúng hạt 77 | ✅ `dot68` |
| Người mới so với người đã chơi, 6 tháng | thế giới y hệt | ✅ `dot68` |
| Bấm giờ 60 phút (183 §6) | — | ⬜ người dùng |

## Bước 6.7 (`183` X5–X8): mối nguy đầu ván
Chạy: `node tools/test/ca.js dot67 '?dd=1' 0`. Tắt: `?mn=0`.

| Làm gì | Mong đợi | Đã kiểm |
|---|---|---|
| Vào ván thật | trang mở đầu 3–4 câu, «Vào nhà» đưa vào cảnh nhà | ◐ chữ, thứ tự ✅ `dot67`; ⬜ trang và nút phải nhìn trên trình duyệt |
| Thợ rèn (bỏ nợ lò 2026-12-30) | không nợ, không mối 1; chỉ còn thuế nặng tháng 7–9 ở bản Đại Dực | ✅ `dot67` |
| Tội đày: không làm gì, chuộc, có giấy, trốn, vắng mặt | đi phu ba tháng / khỏi đi / khỏi đi / truy nã / truy nã | ✅ `dot67` |
| Tội đày: nhờ gạch tên | chưa thân thì khoá, tầng «bạn» với người của thế lực giữ làng thì được | ✅ `dot67` |
| Dược đồng tới tháng 6 | dân bỏ đi, có việc giúp dân | ✅ `dot67` |
| Dược đồng, 25 hạt (2–26) | ván nào cũng vào làng có chỗ cho dân đi, dân bỏ đi đúng tháng 6 | ✅ `dot67lang` |
| Mô phỏng ở tháng 5 | thấy mối 1, nguồn đổi thành «thấy trong mô phỏng» | ✅ `dot67` |
| Chạy lại; lưu tháng 4 rồi nạp | y hệt; nạp lại khớp (trừ ô nhớ hiển thị và `S.mt`) | ✅ `dot67` |
| Bản lưu cũ, `?mn=0` | không bị ép gì | ✅ `dot67` |
| Dòng «Sắp có chuyện», dòng «Người cùng làng», bảng «Chuyện bắt phu» | đọc được, không tràn khung | ⬜ nhìn trên trình duyệt |
| Người dùng tự chơi thử | — | ⬜ |

Bộ kiểm (2026-12-30): `dot67` '?dd=1' 0 (47/47), '' 3 (19/19), '?dd=1&mn=0' 0 (3/3). Ca `dot61` sửa một mục: vào ván thật giờ có mối nguy nên so với ván dựng kèm `mn`.

### Số đo (2026-12-23)
- Người chơi đơn giản (ở làng, làm việc thuê / rèn, không luyện, không trả nợ, không tránh phu), 3 xuất thân × 2 hạt × 12 tháng: 6/6 còn sống; mỗi ván gặp đủ các mối đã gieo.
  Bạc cuối: thợ rèn 420, 473 (tụt về 0 lúc bị siết ở tháng 6) · dược đồng 224, 306 · tội đày 242, 212. Mối 3 đến 0, 2, 0, 0, 0, 0 lần.
- Bạc thấp nhất / cao nhất khoảng 45–63 %, chưa chắc đạt mốc 60 % của 183 §6. Kịch bản không tu luyện nên chưa đo được mốc nấc 3–4 ở tháng 10.
- Mối 1 đúng tháng 6: thợ rèn 8/8 hạt, dược đồng 19/20 hạt; hạt trượt ở Thanh Lý, nơi kề cũng đang khổ nên dân không có chỗ đi. Mối 2 đúng tháng 7–9: 7/8 hạt.
- Thầy y quán trọng thương (thiết kế gốc của dược đồng): thầy chết 1/20 hạt khi không ai can thiệp, cần ≥ 80 %.
- Khí vận 55 so với 80, một lần mô phỏng ở tháng 4, 8 hạt (1 hạt không chạy được vì có người đang tìm): số ngày, số thưởng, phí giống hệt nhau. Mô phỏng ở Ngoại Luyện chỉ sâu một tháng nên khí vận chưa có chỗ tác dụng.

## Trang bắt đầu làm lại (2026-12-30)

| Làm gì | Mong đợi | Đã kiểm |
|---|---|---|
| Mở game | Tranh toàn màn, tên game chữ thư pháp, menu dọc; có bản lưu thì thêm «Tiếp tục» | ✅ |
| «Ván mới» → đổi ba xuất thân | Nền đổi theo xuất thân, giấy tả đổi theo | ✅ |
| «Đổi diện mạo», «Tuỳ chọn ván», «← Quay lại» | Người đổi; hiện ô hạt ván; về màn tên game | ◐ (diện mạo và tuỳ chọn đã bấm) |
| «Bắt đầu» → «Vào nhà» | Lời mở đầu trên nền cảnh, rồi vào game | ◐ (đã xem lời mở đầu) |
| Màn hẹp 812×375 | Không vỡ | ✅ |
| «Nạp ván đã lưu» | Mở bảng ô lưu | ⬜ |
