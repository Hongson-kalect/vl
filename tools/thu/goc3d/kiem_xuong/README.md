# Kiểm xương, khớp hai thân 3D (2026-12-30)

Chạy: `node chay.mjs <thư mục ra có sẵn> nam|nu vi_tri.js|gioi_han.js|gap.js|co_tay.js` (Edge ẩn, in số ra màn hình, ảnh vào thư mục). `gioi_han.js` quét 299 động tác mỗi 0,05 giây.

**Kết luận:** khung dùng được, chưa phải ổn hết. Cổ chân, gối, khuỷu, háng đã sửa cùng ngày (mục cuối); cổ tay côn, thương chưa.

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
| Hở háng khi ngồi khoanh | nhìn xuyên ra nền ở `toa_cong` | lưới không rách: đáy chậu bám đùi (0,8) nên bị kéo mất khi gập hông |
| Khuỷu, gối gập quá người thật (trên 150 độ) | khuỷu 9 (nam), 11 (nữ); gối 6, 5 | số khai trong động tác, chưa có chặn |

Bàn chân lệch hướng gối trên 45 độ ở 22 (nam), 32 (nữ) động tác, một phần là lúc nằm, lộn: chưa soi từng cái.

## Đã sửa (2026-12-30): `thu_tran_3d/goc_khop.js`, chạy lúc nạp, không xuất lại GLB, dùng chung cho da và áo
- **Cổ chân:** dời về tâm ống chân, cao 0,047 chiều cao người. Động tác vẫn khai theo cổ chân cũ, `chanDat` tự đổi nên bàn chân đứng đúng chỗ cũ: không khung nào hở hay lún đất quá 1 đến 2 cm. Chân duỗi gần hết thì bàn chân lệch 2 đến 4 cm ở 9 (nam), 7 (nữ) động tác.
- **Gối, khuỷu:** xương phụ `GoiH`, `KhuyuH` gập nửa góc. Khớp tới da ngoài lúc gập 150 độ: gối 1,3 lên 4,7 (nam), 1,5 lên 5,9 (nữ); khuỷu 1,4 lên 5,0 và 0,7 lên 2,7 cm.
- **Đáy chậu** bám hông. Đi, chạy, xoạc, dạng chân không gãy nếp.
- Thử chặn gối ở 152 độ: hai đòn vật giật mạnh, bỏ; chỉ chặn ở 170 độ.

So bản cũ và mới: `GOC=<thư mục bản cũ> node chay.mjs <ra> nam so.js` (ảnh), `ban_chan.js` (vị trí bàn chân, gối, tay cả kho), `giat.js` (giật từng khung).

**Còn lại:** khung giật vốn có từ trước, do đẩy cán khỏi người: `th_do` (nam nặng hơn trước: 351 lên 559), `cn_chi_troi` (nam 194 lên 361 mm mỗi khung bình phương). `lon_ngang` 477 lên 550, `vq_dap_hat` nam 117 lên 203. Mép quần võ phục nữ hơi răng cưa ở gối khi ngồi khoanh.
