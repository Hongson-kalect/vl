# Test case: Màn 3D và đất riêng (bản thử)

Code: `demo/thanh_3d.html`, `demo/ui/nut_3d.js`, `demo/ui/gd_pho.js` · Đặc tả: `the_gioi/204`. Viết 2026-12-29.

## Cách chạy

| Kiểu | Địa chỉ |
|---|---|
| Màn nút 3D trong game | `index.html?dd=1` (mặc định bật; `?3d=0` về phố cũ, `?3d=1` bật lại; trình duyệt nhớ) |
| Trang thử thành và màn xây | `thanh_3d.html` → «Xây đất của bạn» (tách khỏi ván chơi) |

✅ Claude đã bấm / chạy tự động · ◐ một phần · ⬜ chưa kiểm.

## A. Màn nút 3D

| # | Làm | Mong đợi | Đã kiểm |
|---|---|---|---|
| A1 | Vào làng | Mỗi nơi một công trình có tên; kéo vuốt, lăn phóng, chuột phải xoay | ✅ hiện đúng; ◐ thao tác |
| A2 | Bấm tên «Chợ làng» | Vào cảnh chợ, đủ nút việc như phố cũ | ✅ |
| A3 | Đóng cảnh, ra bản đồ lớn, vào lại | Bản đồ 3D của nút mới | ✅ |
| A4 | Vào thành | Có tường, cổng; tên dài rút gọn, rê chuột xem đủ | ✅ (tên rê chuột ⬜) |
| A5 | Bấm tab «Ngoại vi» | Máy quay tới nơi ngoài tường | ✅ |
| A6 | Nút bị khoá (phí vào, không quyền) | Nhãn mờ; bấm ra bảng như phố cũ | ⬜ |
| A7 | Đổi cỡ cửa sổ, điện thoại | Không vỡ; chụm hai ngón phóng và xoay | ◐ chỉ sự kiện giả |

## B. Màn xây

| # | Làm | Mong đợi | Đã kiểm |
|---|---|---|---|
| B1 | Đặt, dời, phá, vẽ đường | Chỉ là bản nháp, có ghi tiền; bạc chưa đổi | ✅ |
| B2 | «Áp dụng» / «Huỷ thay đổi» | Trừ tiền và lưu / trả về như cũ | ✅ |
| B3 | Còn nháp mà bấm «Sang tháng» | Bị chặn, có báo | ✅ |
| B4 | Nhà không có đường nối cổng | Nhãn «chưa có đường», không tính chỗ ở, không nhận người làm | ✅ |
| B5 | Xoá ô đường ở cổng | Mọi nhà phía trong mất đường | ✅ |
| B6 | Vườn, ruộng chạm đường ở cạnh bất kỳ | Được tính có đường | ✅ |
| B8 | Vẽ đường bằng chuột từ cổng (lỗi lệch toạ độ, sửa 2026-12-29: trước đó đường vẽ tay không bao giờ được tính) | Công trình chạm đường được tính | ✅ |
| B7 | Nâng bậc | Cổng dời theo giữa cạnh mới, có thể phải nối lại đường | ⬜ |

## C. Thuê lô trong ván (`?dd=1&3d=1`, cảnh thử `dat_rieng`)

| # | Làm | Mong đợi | Đã kiểm |
|---|---|---|---|
| C1 | Ở trấn, thành bấm «Thuê lô đất ở đây» | Trừ cọc 150 bạc, mở màn xây | ✅ |
| C2 | Đặt nhà, vẽ đường, «Áp dụng» | Trừ đúng tiền, lưu vào `S.dat` | ✅ |
| C3 | Sang tháng | Trừ tô 30 bạc, có dòng nhật ký | ✅ |
| C4 | Không đủ tô | Ghi nợ; mở lại phải trả hết mới sửa được | ✅ |
| C5 | Lưu rồi nạp lại ván | Công trình và đường còn nguyên | ✅ |
| C6 | Ở thôn hoặc nút khác lô đã thuê | Không có nút | ⬜ |

## D. Người làm và hàng (lô thuê trong ván)

| # | Làm | Mong đợi | Đã kiểm |
|---|---|---|---|
| D1 | «Đất của bạn» → treo bảng (68 / 100 / 150 / 220), sang tháng | Người quanh đó đến xin; công càng thấp càng ít người (người đang tu đòi cao) | ✅ 150, 220 có người; 68 không |
| D2 | «Nhận» | Người đó ở lại nút, trừ công mỗi tháng | ✅ |
| D3 | Vườn có người, sang tháng | Mua giống, hết vụ dược liệu vào kho lô | ✅ |
| D4 | Ruộng có người, sang 4 tháng | 90 lương thực vào kho | ✅ |
| D5 | «Bán ở chợ» | Ra bạc; dược liệu chợ chỉ mua tới 40 phần, giá hạ dần | ✅ |
| D6 | «Lấy vào túi», «Cho nghỉ», đổi cây trồng | Đúng như nhãn | ✅ (đổi cây chưa thử) |
| D7 | Kho đầy | Báo, người làm nghỉ tay | ✅ |
| D8 | Không đủ công 2 tháng liền | Người làm bỏ đi | ✅ |
| D10 | Lô thuê trên bản đồ nút | Hiện đúng công trình, đường; bấm tên mở bảng lô | ✅ |
| D9 | Người làm bị bắt / chết | Có dòng báo, chỗ trống lại | ◐ đã gặp bị bắt, dòng báo chưa thử |
| D11 | 5 người ở nút khác xin, chỉ có 1 nhà ở: nhận lần lượt | Nhận tối đa 3, người thứ tư báo thiếu nhà | ✅ (node) |
| D12 | Người làm vốn ở nút khác, qua vài tháng rồi «Cho nghỉ» | Không tự đi «về nhà» khi đang làm; nghỉ thì quê cũ trả lại | ✅ (node) |
| D13 | «Lấy vào túi» khi túi không còn chỗ | Phần không vào được vẫn nằm trong kho lô | ✅ (node, ép sức chứa) |
| D14 | Màn xây đang mở mà bạc trong ván đổi, rồi «Áp dụng» | Chỉ trừ tiền công trình, không ghi đè bạc | ✅ (node) |

## Chưa làm / đã biết

- Lô thuê trong ván chưa có mua đất, bậc, xưởng; người làm chưa bỏ việc theo tâm trạng.
- Cân bằng: công phải ≥150 mới có người đang tu đến xin, mà ở mức đó vườn và ruộng phẩm 1 không có lãi (lỗ công). Chưa chỉnh số.
- Trang thử `thanh_3d.html` (không qua game) vẫn dùng tiền thử.
- Chưa đo trên máy yếu và điện thoại.
