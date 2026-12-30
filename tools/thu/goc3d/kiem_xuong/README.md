# Kiểm xương, khớp hai thân 3D (2026-12-30)

Chạy: `node chay.mjs <thư mục ra có sẵn> nam|nu vi_tri.js|gioi_han.js|gap.js|co_tay.js` (Edge ẩn, in số ra màn hình, ảnh vào thư mục). `gioi_han.js` quét 299 động tác mỗi 0,05 giây.

**Kết luận:** khung dùng được, chưa phải ổn hết. Phải sửa trước khi làm lại động tác thấp và côn, thương.

## Đúng
- Hai bên đối xứng (cổ chân nam lệch trước sau 1,3 cm). Vai, khuỷu, gối, hông nằm trong thân, đúng nếp gập. Không khuỷu nào gập ngược.
- Bả vai, giơ tay, cúi, vặn lưng, quay cổ, dạng chân, gập hông tới 100 độ: da ổn.
- Bắp tay ngắn (0,146 chiều cao, người thường khoảng 0,186): khớp vai và khuỷu đặt đúng chỗ, thân Tripo vốn vậy.

## Hỏng
| Chỗ | Số đo | Nguyên nhân |
|---|---|---|
| Cổ chân lệch ra trước khoảng 3 cm, hơi cao | nam cách da trước 2,0, da sau 8,0 cm; nữ 1,8 và 6,4; cao 10,6 và 10,3 cm | `P()` trong `lam_goc.py` lấy giữa chiều sâu, bán kính 5 cm nên dính cả mu bàn chân |
| Gối, khuỷu bẹp khi gập sâu | khớp tới da ngoài: gối nam 5,8 (20 độ), 4,0 (90), 1,3 cm (150); khuỷu 5,2, 3,5, 1,3 | trộn hai xương thường; vai đã có xương phụ, gối và khuỷu chưa |
| Cổ tay gập quá mức | 52 (nam), 55 (nữ) động tác vượt 80 độ, nặng nhất côn 149, 157 | tay trái bám cán mà cẳng tay không xoay theo; lỗi động tác, không phải khung |
| Háng rách khi ngồi khoanh | nhìn xuyên qua ở `toa_cong` | chưa truy tới cùng, nghi mép ống quần tách khỏi đùi |
| Khuỷu, gối gập quá người thật (trên 150 độ) | khuỷu 9 (nam), 11 (nữ); gối 6, 5 | số khai trong động tác, chưa có chặn |

Bàn chân lệch hướng gối trên 45 độ ở 22 (nam), 32 (nữ) động tác, một phần là lúc nằm, lộn: chưa soi từng cái.
