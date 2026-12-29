# Test case: Màn 3D và đất riêng (bản thử)

Code: `demo/thanh_3d.html`, `demo/ui/nut_3d.js`, `demo/ui/gd_pho.js` · Đặc tả: `the_gioi/204`. Viết 2026-12-29.

## Cách chạy

| Kiểu | Địa chỉ |
|---|---|
| Màn nút 3D trong game | `index.html?dd=1&3d=1` (tắt: `?3d=0`; trình duyệt nhớ lựa chọn) |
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
| B7 | Nâng bậc | Cổng dời theo giữa cạnh mới, có thể phải nối lại đường | ⬜ |

## Chưa làm / đã biết

- Màn xây chưa nối với ván chơi (tiền, người, hàng là số thử).
- Đất riêng chưa nằm trên bản đồ nút trong game.
- Chưa đo trên máy yếu và điện thoại.
