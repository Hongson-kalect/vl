# Đề bài chung: thế thủ + dáng đứng (idle) theo vũ khí

Nhân vật xương 2D, nhìn ngang, quay mặt sang phải. Với MỖI vũ khí được giao, dựng 2 động tác lặp:
- `thu_<ma>` "Thủ thế <vũ khí>": sẵn sàng đánh, trọng tâm thấp, hai chân doãng, thở nhẹ.
- `tho_<ma>` "Dáng đứng <vũ khí>": đứng nghỉ hiên ngang, cầm/vác vũ khí tự nhiên, thở rất nhẹ.
Mã: quyen (tay không), doan, dao, chuy, cung, gay (côn), thuong. Các bộ sau này (đi, chạy, đánh) sẽ sinh từ hai dáng này, nên dáng phải rõ chất riêng của vũ khí và hợp lý về trọng lượng, tầm dài.

## Chuẩn là kiếm
`thu` và `tho` của kiếm (xem bằng `xem([['thu',0],['tho',0]])`). Trong xuong2_dong.js: `DUNG` (nghỉ), `THE` (thủ) ở ~16 dòng đầu; hàm `dang()` có công thức thở của thu/tho (dy lên xuống ~5 khi thủ, ~1,2 khi đứng; sp, hd, tay lệch pha nhau vài độ). Làm theo biên độ và cảm giác đó.
Thế cũ của vũ khí (tham khảo, được phép làm khác nếu xấu): `dm_<ma>_the0` và hình vũ khí trong xuong2n/vu_khi.js.

## Định dạng (file của bạn: thu_tran_3d/bo/<nhom>.json)
{"DONG": {"thu_dao": {"ten":"Thủ thế đao","lap":true,"vk":"dao","k":[[0,{...},"tron"],[0.7,{...},"tron"],...,[2.4,{...giống hệt khung đầu},"tron"]]}}}
- Tay không: bỏ "vk", đặt "tay_khong": true. Chu kỳ 2–3,2 s, 5 mốc là đủ. Ghi gx = 0.
- Khoá pose khác rỗng được trộn lên THE, nên khung "đứng" phải ghi đủ các trường khác THE (chân, tay, dy, hd, xoay...). Mỗi khung ghi cùng một bộ khoá.
- Góc tuyệt đối: 0 = tới trước, 90 = xuống, 180 = ra sau, âm = lên. au/af = bắp/cẳng tay cầm vũ khí; hướng vũ khí = af + sw. bu/bf = tay kia. dx/dy dời hông (dy+ = thấp), sp lưng, hd đầu, xoay -1..0.9 vặn thân, nx,ny,na / xx,xy,xa = cổ chân sau / trước.
- Hai tay (côn, thương, chùy bắt buộc khi thủ): thêm "hai": N (>= 36) = tay xa nắm lùi N đơn vị phía cán so với tay gần; bu/bf khi đó được giải tự động. Côn, thương cán dài (N tới ~200); chùy cán ngắn phía sau (N ~ 40–50). Tay gần là tay phía trước.

## Xem và kiểm
Máy chủ đã chạy: http://localhost:8813/xem_bo.html?f=bo/<nhom>.json — trong trang gọi `await xem([['thu_dao',0],['thu_dao',1.2],['thu',0]], 3)` rồi chụp một lần (scale 0.6); `await kiem()` phải trả [].
Dùng mcp__Claude_Browser__*: tự mở tab bằng tabs_create và LUÔN truyền tabId (nhiều agent dùng chung khung trình duyệt). Tải lại trang sau khi sửa file.

## Luật
Khớp tự nhiên (không lật khuỷu / gối, tay không che mặt, cổ tay nghỉ thẳng), chân chạm đất, vũ khí không xuyên đất và không xuyên qua mặt/thân một cách vô lý. CHỈ tạo file JSON của mình trong thu_tran_3d/bo/. Không sửa file nào khác, không gọi POST /luu, không commit. Tiết kiệm token: cố xong trong ~25 lượt công cụ; trước khi grep/đọc mã lần đầu chạy `graphify query "<câu hỏi>"` (ở D:\Code\Game).
Báo cáo cuối dưới 8 dòng: mỗi vũ khí 1 dòng ý đồ dáng + chỗ còn yếu.

- Tay không: cổ tay thẳng = đặt `"sw": -90` (sw = 0 làm cổ tay gập tối đa).
