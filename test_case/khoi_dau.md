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
