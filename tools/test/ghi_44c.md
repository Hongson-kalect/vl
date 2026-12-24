# Ghi chú bước 4.4c — hái lẻ theo địa hình, việc ở điểm 7a, vẽ lại ba con đường

Chỉ có ở `?dd=1`. Tắt phần hái lẻ và việc 7a: `?hl=0`. Ba con đường vẽ lại nằm trong dữ liệu lưới, không có công tắc.

## A. Hái lẻ
- Module `demo/he/hai_le.js` (`HL`), nạp giữa `o_chua.js` và `ui/ban_do_o.js`.
- Ô có chỗ hái hay không, có món gì: tính từ hạt ván và số ô, không lưu. Bản lưu chỉ giữ ô đã hái và tháng hái (`S.hl.o`); quá 6 tháng thì mọc lại, mục cũ bị dọn ở lần hái sau.
- Chỉ ở ô ngoài đường, không trùng nơi, hồ, điểm tài nguyên, ổ, cửa bí cảnh.
- Món: chỉ món phổ thông đã có ở các điểm tài nguyên trong Đại Dực. Bậc theo dải nền của nơi gần nhất: 25 % bậc cao nhất của vùng, 35 % bậc 1, còn lại bậc thấp nhất của vùng. Bậc 1 có ở mọi vùng để người mới cũng có cái hái.
- Mỗi chỗ 1 món (20 % được 2), tốn 1 giờ tinh lực. Thấy khi ô đang trong tầm nhìn.
- NPC không hái lẻ: mỗi tháng phải xét các ô quanh vài trăm người, mà NPC chỉ đi trên nút – cạnh. Phần hái của họ đã tính ở điểm tài nguyên.
- Trong dữ liệu không có món nấm nào, nên rừng ra cây thuốc.

| Địa hình | Khả năng có chỗ hái | Món |
|---|---|---|
| Rừng, rừng rậm | 10 %, 12 % | cây thuốc |
| Núi | 10 % | nửa thuốc, nửa khoáng |
| Đầm lầy | 10 % | cây thuốc, ưu tiên hành thuỷ, thổ |
| Núi lửa | 8 % | phần lớn là khoáng |
| Ô có sông | 8 % | cây thuốc, ưu tiên hành thuỷ, mộc |
| Ốc đảo | 6 % | cây thuốc |
| Thảo nguyên, đồng bằng | 4 %, 3 % | cây thuốc |
| Hoang mạc, sa mạc | 4 %, 3 % | khoáng |

## B. Điểm 7a: loại → việc → lợi
| Loại | Việc | Lợi so với chỗ thường | Giờ, hạn mỗi tháng |
|---|---|---|---|
| Hàn đàm | luyện công pháp hợp nơi (kình Âm, Nhu) | ×1,5 «nơi hợp» có sẵn × 1,1 | 3 giờ, 3 lượt |
| Địa hoả | luyện công pháp hợp nơi (kình Dương) | như trên | 3 giờ, 3 lượt |
| Thác | luyện võ kĩ | ×1,25 | 3 giờ, 3 lượt |
| Cổ thụ | lĩnh hội công pháp mới; không có thì ngộ môn đang chú tâm | ×1,25 | 3 giờ, 3 lượt |
| Vách đá | leo tìm dược liệu | 2–3 món, bậc theo vùng; 10 % trượt chân mất 8 % khí huyết | 3 giờ, 1 lượt |
| Mỏ | đào vỉa lộ thiên | 3–5 món: Đồng Thau, Sắt Thô hoặc Đá Mài theo tên mỏ | 4 giờ, 1 lượt |
| Suối nóng | ngâm (có từ trước, không đổi) | | |

- Việc luyện đi qua `KN.tu`, `DP.hanhDong`, `HT.chuDong`; có cả phần tu vi như luyện ở nơi thường.
- Làm ngay tại ô. Khác việc của nút: giờ đi không trừ vào công.
- Công pháp kẹt bình cảnh loại «luyện ở nơi hợp» thì tới hàn đàm, địa hoả, cổ thụ vẫn luyện được để tích đủ ngày.

## C. Ba con đường
Giờ tháng đầu, làng 0, nấc 2 / 9 / 18:

| Cạnh | Trước | Sau | Cách vẽ |
|---|---|---|---|
| Khuyết Môn Tử Vong Cốc – Thạch Hành Sơn | 16,5 / 10,7 / 6,1 | 13,4 / 9,3 / 6,3 | nhập vào đường có sẵn |
| Vô Ảnh Các – Tùng Trung Sơn | 20,8 / 13,8 / 8,4 | 16,9 / 11,6 / 7,6 | nhập vào đường có sẵn |
| Dực Kinh – Lạc Nhạn (thuỷ) | 11,6 / 8,5 / 6,3 | 5,9 / 4,4 / 3,3 | kênh gần thẳng, 428 km thay vì 937 |

- 43 cạnh còn lại: chuỗi ô và giờ y như trước (so từng cạnh trước, sau).
- **Dực Kinh – Lạc Nhạn có 19 ô khô trong 28 bước**, không phải đoạn khô ngắn. Hai con sông chỉ gặp nhau ở vòng xa phía nam. Lối ít khô hơn (9 ô) dài 760 km, 10,4 giờ, và làm đường Lạc Nhạn – Vô Ảnh đổi theo.
- `?dhn=0`: ba hệ số riêng chỉnh lại để giờ giữ như cũ.
- 9 điểm tài nguyên, ổ thú dời ô vì ô cũ nay có đường (với `?dhn=0` thêm một lối kín).

Điều kiện «lối đi từng ô nhanh hơn bấm nút» ở `dot41`:

| Nấc | Trước | Nay | Đo được |
|---|---|---|---|
| 2 | tối đa 3 cạnh quá 3 %, không cạnh nào quá 20 % | không cạnh nào quá 3 % | 2,1 % |
| 9 | như trên | 1 cạnh, tối đa 5 % | 4,2 % |
| 18 | như trên | 2 cạnh, tối đa 11 % | 10,8 % |

Phần còn lại là Hạo Nhạc – Thạch Hành (ngoài ba cạnh được sửa): nấc cao băng đồng gần như không chậm nên cắt góc được. `dot41` cũng bỏ Dực Kinh – Lạc Nhạn khỏi luật «ô khô chỉ trong 50 km quanh bến», thay bằng: không quá 19 ô khô, không dài hơn đường thẳng quá 15 %, giờ cách 6,7 không quá 1.

## Số đo
503 chỗ hái trên lưới (hạt ván của làng 0). Tiền tính theo giá người chơi bán được.

| Nấc | Băng rừng 10 ô: giờ đi | Chỗ trong 1 ô quanh lối đi | Bạc | Giờ thêm để hái | Chuyên đi nhặt, bạc/giờ (giữa; cao nhất) | Hái ở điểm | Làm thuê |
|---|---|---|---|---|---|---|---|
| 2 | 9,7 | 1,1 | 2,2 | 1,4 | 0,57; 1,03 | 1,68 | 4,89 |
| 5 | 8,1 | 2,6 | 7,3 | 3,3 | 1,34; 1,92 | 1,62 | 4,89 |
| 9 | 5,8 | 3,5 | 7,3 | 4,3 | 1,54; 2,02 | 2,32 | 4,89 |
| 13 | 4,1 | 3,5 | 7,3 | 4,2 | 1,86; 2,28 | 2,01 | 4,89 |

Chuyên nhặt là 24 giờ từ một nơi, lần đầu, luôn chọn chỗ lời nhất. Ở vài nơi tốt nhất, nấc 5 và 13 nhỉnh hơn mức trung bình của hái ở điểm; nhặt rồi thì 6 tháng mới có lại.

## Đã xong / đang dở / bước kế
Xong A, B, C, ca, ba cảnh thử, trình duyệt. Đang dở: không. Bước kế: 4.5.

## Cơ chế → file, hàm (chép vào CO-CHE-GAME.md)
| Cơ chế | File, hàm |
|---|---|
| Chỗ hái lẻ: có gì, thấy chưa, hái, lý do chưa hái được | `he/hai_le.js` `HL.tai`, `.thay`, `.cho`, `.hai`, `.off` |
| Việc ở điểm 7a | `he/hai_le.js` `HL.viec7a`, `HL.moTa7a`; gọi từ `he/o_chua.js` `OCH.viec`, `OCH.lam` (việc có `tai: 1`) |
| Số tạm | `HL.CF` |
| Dấu nhỏ, nút «Hái», chú giải | `ui/ban_do_o.js` `dauLe` |
| Vẽ lại đường | `tools/anh/t297_luoi_o.py` `VE_LAI`, `NAC_VE` |

Trong ván: `S.hl = { o: { ô: tháng hái }, v: { điểm 7a: [tháng, số lượt] } }`.

## Test case
| Làm gì | Mong đợi | Kiểm |
|---|---|---|
| Cảnh `hl_rung`: đi tới dấu lá, bấm «Hái» | trừ đúng tinh lực, nhận món, dấu mất | ✅ ca + trình duyệt 1024×620 |
| Cảnh `hl_dam`: tĩnh tu ở hàn đàm | đúng công pháp hợp nơi, còn 2 lượt | ✅ ca + trình duyệt 812×375 |
| Cảnh `hl_vach`: leo vách | 2–3 món, nút mờ sau khi hết lượt | ✅ ca + trình duyệt 1024×620 |
| Sáu tháng sau | mọc lại, mục cũ được dọn | ✅ ca |
| Lưu / nạp, đổi hạt ván | nhớ ô đã hái; ván khác thì chỗ khác | ✅ ca |
| Địa hoả, thác, cổ thụ, mỏ | có việc, đúng hệ số, có hạn lượt | ✅ ca, ⬜ trình duyệt |
| Người dùng tự bấm ba cảnh | | ⬜ |

KẾT QUẢ CA (2026-12-24, đều đạt): dot41 (làng 0, 2; dhn=0; bản đồ đầy đủ làng 3), dot42 (0; och=0; dio=0; hl=0), dot43 (0, 2), dot44 (0, 2; hl=0; och=0; dhn=0), dot44b (0, 2; dhn=0), dot44c (0, 2; hl=0; dhn=0; och=0; dio=0; o=0; bản đồ đầy đủ làng 3), tatdinh (0, 5), batbien (0; bản đồ đầy đủ làng 12), kiembac 0, canh_thu 37 mục. dot44c với dhn=0 lần đầu trượt do bài kiểm truyền sai tham số tốc độ (nhặt ra 0), đã sửa bài kiểm rồi chạy lại. Chưa chạy trọn kiem_duet.js.

## Chỗ hở
1. Kênh Dực Kinh – Lạc Nhạn trên hình là nét xanh đứt chạy qua đất liền, chưa vẽ thành sông.
2. Lỗi có từ trước, chưa sửa: `KN.hopNoi` tìm chữ đầu của tên nơi, trong đó «u_coc» thành «u», nên công pháp kình Âm được tính là hợp ở gần như mọi nơi có chữ «u» (vd `vo_quan`). Vì vậy ở hàn đàm môn kình Âm thực tế chỉ hơn các nơi đó ×1,1, không phải ×1,65.
3. Chưa đo lại thế giới 10 năm sau khi ba con đường ngắn đi.
4. Lưới có 19 ô rừng rậm, ở ván đã đo không ô nào có chỗ hái.
5. Màn 812×375: số ở thanh trên vẫn chồng nhau (có từ trước).
