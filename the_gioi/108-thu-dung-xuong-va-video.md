# 108 — Thử dựng xương từ một hình tĩnh, thử ComfyUI vẽ chuyển động, mô phỏng vật lý

Ngày 2026-12-04. Bản thử, **chưa nối demo**. Tiếp theo `107-ban-thu-tran-nen-3d.md`.

## 1. Dựng xương (cắt lớp 2D, xoay khớp bằng code)
- Hình gốc: `thu_tran_3d/hinh/xuong_goc.png` (klein sửa: nhìn nghiêng quay phải, tay dang, hai tay nắm, bỏ kiếm, seed 27).
- `python tools/thu/cat_xuong.py [ảnh_xem.png]` cắt 9 mảnh (đầu, thân, vạt áo, 2×2 đoạn tay, 2 chân) theo đa giác chấm tay → `thu_tran_3d/xuong_manh.js`.
- `thu_tran_3d/xuong.js`: 7 động tác (thở, đi, chém, trúng đòn, thủ, gồng, gục); vạt áo = 22 dải có lò xo; áo choàng = chuỗi 9 điểm Verlet.
- Kiếm vẽ bằng code, cầm tay phải: dùng mảnh tay đưa trước trong ảnh (nắm đấm hướng tới) gắn ở vai gần, kiếm vẽ dưới nắm đấm.
- Đi: pha bước tính theo quãng đường (chân chống không trượt, tối đa 2,2 chu kỳ/giây — chạy nhanh hơn thế vẫn trượt).
- Gục: hàm liên tục (loạng choạng → đổ nhanh dần → nảy), kiếm tuột tay rơi riêng, áo choàng trải trên đất.
- Xem: preview `tran3d` → `/xuong.html`. Trong bản thử trận: ô "dựng xương" (chỉ người cầm kiếm), ô "áo choàng".

Được: giữ đúng mặt và trang phục; thêm động tác không cần vẽ ảnh mới; chuyển động phản ứng theo di chuyển.
Hạn chế: mỗi hình gốc phải chấm đa giác tay (~1 lần/kiểu dáng); chỉ một góc nhìn nghiêng; áo dài che chân; vai gần dùng mảnh tay của vai xa (nhìn gần mới thấy mép ghép); áo choàng là hình phẳng vẽ bằng code.

Sửa theo góp ý 2026-12-04: bản đầu (hình nhìn thẳng, tay mở) cầm kiếm tay trái, đi khựng, ngã đứng khựng giữa các khung chính.

## 2. ComfyUI vẽ chuyển động (Wan 2.2 TI2V 5B, ảnh → video)
- `python tools/thu/wan_thu.py <ảnh> <thư_mục_ra> "<mô tả chuyển động>" [seed] [số_khung]` (480×704, 20 bước). 49 khung ≈ 75 giây trên RTX 5060 Ti.
- Chém: giữ nhân vật tốt, áo bay đẹp; nhưng không ra một đường chém gọn, kiếm đổi hình / phát sáng, người trôi ra mép khung.
- Đi: không thành chu kỳ bước; kiếm thành hai lưỡi (ảnh nguồn vốn trông vậy); giữa chừng áo dài biến thành quần.
- Chỉ thử 1 seed mỗi loại. Kết luận tạm: chưa dùng thẳng làm động tác trong trận; hợp hơn cho cảnh cắt / chiêu lớn, hoặc lấy làm tư liệu chọn khung.

## 3. Engine mô phỏng được vật lý gì
| Thứ | Hiện có |
|---|---|
| Va chạm | vòng tròn đẩy ra khỏi đá / mép sân (`luat.js`) |
| Đẩy lui | chỉ dời chỗ tức thời (Quét Thương `day:2.5`; thú lao húc hất ngang 1,1 m) — không có vận tốc, trượt, đập vào đá |
| Làm chậm / trói | đầm lầy, dây trói, châm (hệ số tốc độ) |
| Áo choàng, vạt áo | giả vật lý chỉ để nhìn (`xuong.js`), không ảnh hưởng luật |
| Vật lý cứng / vải thật | không có engine vật lý |

Làm thêm được (chưa làm): đẩy lui theo vận tốc + khối lượng, trượt rồi dừng, đập đá mất khí / choáng — viết trong `luat.js`, không cần thư viện. Là cơ chế mới nên cần chốt trước.
