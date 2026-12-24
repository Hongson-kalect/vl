# Ghi chú bước 4.4e (the_gioi/188 §8b, 173 §4.12): thủ lĩnh, thú vương sinh từ đàn; suy diễn, Sổ thú

Tắt: `?kht=0`. Mọi số tạm, ở `KHT.CF`, `YTO.CF.ta`, `vat_quy.json`.

## Cơ chế → file, hàm
| Cơ chế | File, hàm |
|---|---|
| Khí thế, sinh, lên thú vương, đi về nơi có dân | `he/khi_the.js` `KHT.motThang`, `.duong`, `.ha` |
| NPC đi săn thủ lĩnh | `KHT.choSan`, `.biet`, `.duNguoi`, `.hut`; `he/dau_o.js` `DAUO.thang` |
| Nhiều tinh anh, tuổi | `he/yeu_thu_o.js` `YTO.con`, `.demTuoi`, `.gia`, `.boTa` |
| Món quý theo tuổi | `he/vat_quy.js` `VQ.tuThu` |
| Suy diễn, Sổ thú | `KHT.suy`, `.con`, `.so_`, `.html`; `ui/ban_do_o.js` |

## Số đo (10 năm, bản thử, làng 0 / 1 / 2 / 3)
Nền (số sau của `ghi_44e0.md`): chết 166 / 160 / 182 / 171 (679), nấc TB 7,97 / 8,33 / 7,89 / 7,80.

Sau 4.4e:
- Chết 175 / 174 / 173 / 185 (707). Nấc TB 8,28 / 7,92 / 8,55 / 7,97. 0 lỗi JS, mọi ngưỡng đạt.
- Thủ lĩnh có mặt 934 / 978 / 901 / 989 trên 1800 ổ-tháng (khoảng 53 %).
- Hạ thủ lĩnh 110 / 102 / 110 / 116 (khoảng 11 mỗi năm), thú vương 13 / 19 / 10 / 12 (khoảng 1,4 mỗi năm).
- Cử người tiễu thú hoạn 0 / 3 / 2 / 1 lần.
- Món quý từ tinh anh 44 / 54 / 52 / 51 (khoảng 5 mỗi năm). Tổng món quý 31,4 / 30 / 31,6 / 30,6 mỗi năm. Đổi chủ 46 / 41 / 32 / 39, cướp 20 / 13 / 13 / 18 (40 %).
- Điểm quý giảm còn 7 tháng một món (trước 6).

## Test case
Xem `test_case/thu_linh.md`. `dot44e` và `canh_thu` đạt (làng 0). Người dùng chưa bấm thử.

## Chỗ hở
1. Thủ lĩnh về ổ, phần đàn đã kéo đi không về theo.
2. NPC đi săn mà không gặp thủ lĩnh thì tháng sau đi lại được; đánh thua thì nghỉ 3 tháng.
3. Ngoại hình riêng chưa làm.
4. Cảnh `o_thu` cũ phải đặt sẵn thủ lĩnh, vì đầu ván ổ có thể chưa có.
