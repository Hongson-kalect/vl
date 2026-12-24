# Ghi chú bước 4.5 (the_gioi/173 §4.5, §4.5b): thấy thế giới chạy trên bản đồ ô

Tắt: `?tgo=0`. Mọi số tạm ở `TGO.CF`.

## Cơ chế → file, hàm
| Cơ chế | File, hàm |
|---|---|
| Vị trí trên chuỗi ô theo giờ đã đi | `he/the_gioi_o.js` `TGO.viTri`, `.ds`, `.thay`, `.vang` |
| Sổ việc ngoài đường, chọn ô, chọn khoảng giờ | `TGO.ghi`, `.khung`; gọi từ `di_san`, `to_doi`, `viec`, `tu_tim`, `thu_hoan`, `dau_o` |
| Dấu thú lan, thú hoạn, sơn trại | `TGO.dauThu`, `.trai` |
| Gặp, nhập đội săn, săn cùng đội | `TGO.trong`, `.gap`, `.nhapDoi`, `.sanDoi` |
| Đuổi, chặn, đi cùng | `TGO.don`, `.theo`, `.cung` |
| Lối tắt của cạnh, NPC cân nhắc | `TGO.tat`, `.tatCua`, `.can` (`di_tat`: `can_qua` ↔ `nguy_cong`); `nhu_cau.js` ghi đoạn [6] = 1; `gap_chuyen.js`, `dia_hinh.js` nhận lối tắt |
| Vẽ | `ui/ban_do_o.js` |

NPC đang ở ngoài đường mà vừa gặp người chơi thì đi hết đoạn rồi mới lập lại kế hoạch (`TGO.giuDoan`), không thì họ biến về nơi xuất phát.

## Lối tắt đo được
Hạo Nhạc – Thạch Hành ở mọi nấc. Từ nấc 16 thêm Vô Ảnh Các – Tùng Trung và Hạc Dương – Tùng Trung.

## Số đo (10 năm, bản thử)
| | Chết | Nấc TB |
|---|---|---|
| Hạt 1, làng 0 / 1 / 2 / 3, có 4.5 | 175 / 184 / 153 / 167 | 8,19 / 7,88 / 8,36 / 8,24 |
| Như trên, `?tgo=0` | 148 / 186 / 135 / 146 (trùng số nền) | 8,47 / 7,92 / 8,66 / 8,39 |
| Như trên, có 4.5 nhưng `tatIt = 1` (không lối tắt) | 148 / 186 / 135 / 146 | 8,47 / 7,92 / 8,66 / 8,39 |
| Hạt 11 / 12 / 13 / 14, làng 0, có 4.5 | 165 / 182 / 124 / 171 | 8,32 / 8,34 / 8,83 / 8,17 |
| Như trên, `?tgo=0` | 167 / 154 / 155 / 166 | 7,98 / 8,41 / 8,30 / 8,28 |

- Phần hiện người trên ô không đổi kết quả thế giới. Phần đổi là do NPC đi lối tắt.
- Trung bình 8 cặp: chết 165 so với 157, nấc 8,29 so với 8,30. Chênh từng ván đi cả hai chiều (chết từ −31 đến +28), nên chưa thấy lệch có hệ thống; 8 cặp chưa đủ để loại trừ lệch nhỏ.
- `do_the_gioi.js` với làng 4–7 cho số trùng làng 0–3. Muốn ván khác thì đổi hạt (`M.batDau(làng, hạt)`).
- Thời gian: 2 năm từ 13,1 lên 15,9 giây (chạy một mình), tức khoảng 0,12 giây mỗi tháng.
- 0 lỗi JS ở mọi lượt; mọi ngưỡng của bốn làng hạt 1 đạt.

## Test case
Xem `test_case/the_gioi.md`, mục 4.5. Người dùng chưa bấm thử.

## Chỗ hở
1. Hai nơi không liền cạnh thì người chơi băng đồng thẳng được, NPC vẫn đi qua nơi ở giữa.
2. NPC săn, hái ở nơi cách một cạnh thì không hiện (39 trên 99 việc ở mẫu 4 tháng).
3. Lối tắt vẫn trả phí trạm và theo tắc mùa như cạnh.
4. Chưa có đoàn hàng trong mã. Thú, thủ lĩnh dời chỗ theo tháng, không có lúc đang đi dọc cạnh.
5. Chưa có cơ chế «mua lại», «hỏi đường».
