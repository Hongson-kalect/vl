# Ghi chú bước 4.4f (the_gioi/188 §4, Đ4): thần công theo món lõi, thử thách riêng, Mảnh Thần Công

Tắt: `?tco=0`. Mọi số tạm, ở `TCO.CF`, `du_lieu/thu_thach_than_cong.json`.

## Cơ chế → file, hàm
| Cơ chế | File, hàm |
|---|---|
| Món lõi theo mốc, món hợp, dùng món | `he/than_cong.js` `BCP.loi`, `TCO.hop`, `BCP.dungLoi`, `.dungLoiNpc`; `he/binh_canh_cp.js` `BCP.xet`, `.dungMon` |
| Thử thách riêng | `BCP.ttCo`, `.ttDu`, `.ttGhi`, `.ttChu` |
| NPC thấy giá món lõi | `VQ.canLoi`, `VQ.sauLoi` |
| NPC đi nơi luyện, đi săn vì thử thách | `he/tim_ngo.js` `TNGO.cach` |
| Mảnh, món quý của người chơi sau cơ duyên lớn | `TCO.raManh`, `VQ.coDuyenS` |

## Số đo (10 năm, bản thử, làng 0 / 1 / 2 / 3)
Nền (số sau của `ghi_44e.md`): chết 175 / 174 / 173 / 185 (707), nấc TB 8,28 / 7,92 / 8,55 / 7,97.

Sau 4.4f:
- Chết 171 / 160 / 146 / 177 (654). Nấc TB 8,16 / 8,34 / 8,34 / 8,25. 0 lỗi JS, mọi ngưỡng đạt.
- Tổng món quý 29,8 / 29,9 / 29,7 / 30,7 mỗi năm. Đổi chủ 36 / 42 / 26 / 31, cướp 17 / 7 / 3 / 14 (30 %).

## Bổ sung cho 4.4e (cùng commit)
- Đoàn đi xa của thế lực: `VQ.doan`, `VQ.CF.doan`, nguồn `doan` trong `vat_quy.json`. Đoàn chỉ tốn bạc, chưa lấy người đi vắng.
- Ba lớp thú: `KHT.CF.nacLinh`, `KHT.CF.suc`.
- Số cuối, đo sau tất cả: chết 153 / 158 / 183 / 170 (664). Nấc TB 8,27 / 8,12 / 8,06 / 8,16. 0 lỗi JS, mọi ngưỡng đạt. Món quý 32,3 / 32,7 / 30,8 / 33,2 mỗi năm. Đổi chủ 51 / 30 / 38 / 46, cướp 16 / 12 / 14 / 22 (39 %). Thủ lĩnh có mặt 938 / 968 / 993 / 966 trên 1800, hạ 105 / 109 / 104 / 110; thú vương 11 / 14 / 16 / 16.

## Test case
Xem `test_case/than_cong.md`. `dot44f` và `canh_thu` đạt (làng 0). Người dùng chưa bấm thử.

## Chỗ hở
1. Ở bản thử không NPC nào có thần công hay công pháp phẩm cực, nên cơ chế chưa ảnh hưởng thế giới ở đó; phần NPC mới kiểm bằng cảnh ép.
2. Luật «môn binh khí dùng vô hệ, môn lai thêm hệ phụ» là luật tạm của Claude, người dùng chưa duyệt.
