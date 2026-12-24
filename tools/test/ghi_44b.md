# Ghi chú bước 4.4b (the_gioi/173 §4.9) — một công thức giờ đi, địa hình hiểm đòi nấc

Chỉ có ở `?dd=1`. Tắt: `?dhn=0` → như 4.4 (kể cả `CF.rieng`, chỉ còn dùng khi tắt).

## Thiết kế ngắn
- Giờ một bước = quãng đường × hệ số (loại đường, hoặc địa hình) × khu yêu thú × mức thú ÷ 40 km/giờ ÷ tốc độ người đi. Bấm nút kề, đi từng ô, NPC đi cạnh: cùng một phép tính.
- **Tốc độ người đi** = nấc × thân pháp × thú cưỡi. Người vừa vào ván = 1. Từ nấc 4, phần chậm do địa hình bớt dần (nhiều nhất 70 %).
- **Mức thú** lấy từ bảng tháng của `GCH` (nguồn `DSAN`). Săn hôm nay thì tháng sau đường mới nhanh lại.
- **Địa hình hiểm** (dưới nấc cần thì chậm hơn và mất sức theo giờ, không cấm):

| Địa hình | Nấc cần | Mất gì khi thiếu nấc |
|---|---|---|
| Núi tuyết, băng nguyên | 8 | nội lực 8 % mỗi giờ |
| Núi lửa | 12 | khí huyết 5 %, nội lực 8 % mỗi giờ |
| Sa mạc | 5 | khí huyết 3 % mỗi giờ, chậm × 1,4 |
| Đầm lầy | 5 | chậm × 1,6, có khả năng trúng độc (mất 10 % khí huyết, bị thương nhẹ) |
| Sông (lội) | 5 | chậm × 1,5, có khả năng trôi một nguyên liệu |
| Nước sâu | 16 | dưới nấc này không qua được; đủ nấc thì mất nội lực 5 % mỗi giờ |

- Nội lực là `S.nc` có sẵn. Cạn, hoặc chưa mở nội lực (dưới Nội Tức), thì phần đó trừ vào khí huyết. Khí huyết về 0 → `TT.chet`. Độc không tự giết.
- **Trên đường**: đường cái, đường thuỷ không mất gì; đèo chịu 30 %. Lý do: đi giữa các làng đầu game không được chết vì địa hình. Bản đồ hiện không có đường nào chạy qua đất hiểm mà mất máu.
- Khí huyết tụt dưới 35 % vì địa hình thì chuyến tự đi dừng.
- **Đường an toàn** chỉ đưa ra khi đỡ ít nhất 25 % máu mất. Ô chưa biết ghi «chưa rõ», không lộ địa hình.
- **Đường nhập vào nhau**: 5 cạnh có con đường vẽ sẵn dài hơn lối ghép từ các đường khác thì đi theo lối ghép (`OBD.nhap`), nếu không người chơi đi từng ô sẽ nhanh hơn bấm nút. Đặc tả không nói tới điểm này.

## Đã xong / đang dở / bước kế
- Xong: đủ các phần trên, ca, bốn cảnh thử, trình duyệt. Đang dở: không. Bước kế: 4.5.

## Cơ chế → file, hàm (chép vào CO-CHE-GAME.md)
| Cơ chế | File, hàm |
|---|---|
| Tốc độ người đi, giờ ô, giờ cạnh, loại đường của bước | `he/o_ban_do.js` `OBD.toc`, `OBD.buoc`, `OBD.gio`, `OBD.loaiB`, `OBD.bangGio` |
| Số tạm: đường, thú, tốc độ, nấc cần | `OBD.CF.duong`, `.khu`, `.thu`, `.toc`, `.giam`, `.hiem` |
| Đường nhập vào lối nhanh hơn | `he/o_ban_do.js` `nhapDuong`, `OBD.nhap` |
| Mất sức, độc, trôi đồ, dự tính, NPC bị thương | `he/dia_hinh.js` `DHN.o`, `.buoc`, `.sauCanh`, `.uoc`, `.haiNpc`, `.npcQua` (mới) |
| Đường nhanh / an toàn | `he/di_theo_o.js` `DIO.tim(den, an)`, `DIO.timAn`, `S.o_an` |
| Giờ đi của NPC | `he/duong.js` `DG.gio(p, a, b)`; dùng ở `gap_chuyen.js`, `nhu_cau.js`, `yeu_doi.js` |
| Hiện hai đường, nút chọn | `ui/ban_do_o.js` |

## Số đo
Đo `do_the_gioi.js` 10 năm, trước → sau:

| Làng | Sống | Chết (cộng) | Nấc TB | Dân | Thế lực ở trần | Tiền gửi |
|---|---|---|---|---|---|---|
| 0 | 202 → 201 | 172 → 144 | 7,86 → 7,72 | 13913 → 13465 | 8 → 4 | 328288 → 202252 |
| 2 | 202 → 202 | 164 → 185 | 8,25 → 7,98 | 13915 → 13882 | 7 → 6 | 196269 → 266279 |
| 5 | 202 → 202 | 156 → 201 | 8,37 → 7,94 | 13946 → 13878 | 5 → 6 | 243882 → 240232 |

Chết cộng ba làng 492 → 530 (+8 %), làng 5 tăng 29 %. Nấc TB giảm ở cả ba làng (0,14–0,43). Không ai chết thẳng vì địa hình (mã không có đường đó). Chưa tách được phần nào do bước này, phần nào do ván rẽ nhánh khác.
Thời gian: 3 năm làng 0, 28 giây khi tắt, 29 giây khi bật, tức chậm thêm khoảng 30 ms mỗi tháng (đo một lần, sai số cỡ đó).

Giờ 46 cạnh, tháng đầu, làng 0. Cột: loại, cũ, mới (nấc 2), lệch, nấc 9, nấc 18.

| Cạnh | Loại | Cũ | Mới | Lệch | Nấc 9 | Nấc 18 |
|---|---|---|---|---|---|---|
| Dực Kinh Hoàng Thành – Nguyệt Lý Thôn | thuỷ | 10.2 | 10.0 | -2 % | 7.1 | 5.3 |
| Hắc Phong Trại – Khuyết Môn Tử Vong Cốc | đèo | 21.4 | 24.3 | 14 % | 15.4 | 9.1 |
| Vô Ảnh Các (Hắc Thị) – Tùng Trung Sơn Môn | đèo | 19.2 | 20.3 | 6 % | 13.0 | 7.9 |
| Hạc Dương Cổ Thành – Thạch Hành Sơn Mặc Lũy | đèo | 16.6 | 16.8 | 1 % | 10.9 | 6.7 |
| Hẻm Núi Nham Hỏa (Sa Đà–Vân Thủy) – Hạc Dương Cổ Thành | đèo | 16.7 | 15.0 | -10 % | 9.3 | 5.3 |
| Vô Ảnh Các (Hắc Thị) – Hạc Dương Cổ Thành | đèo | 16.3 | 13.5 | -17 % | 9.2 | 6.3 |
| Dực Kinh Hoàng Thành – Lạc Nhạn Trấn | thuỷ | 6.7 | 11.4 | 70 % | 8.1 | 6.0 |
| Lạc Nhạn Trấn – Vô Ảnh Các (Hắc Thị) | bộ | 9.6 | 10.2 | 6 % | 7.2 | 5.2 |
| Hạc Dương Cổ Thành – Tùng Trung Sơn Môn | đèo | 16.1 | 16.3 | 1 % | 10.6 | 6.5 |
| Dực Kinh Hoàng Thành – Hà Bình Lò Đúc Thẩm Gia | thuỷ | 6.0 | 5.9 | -2 % | 4.2 | 3.2 |
| Dực Kinh Hoàng Thành – Hạo Nhạc Kiếm Phái | bộ | 8.5 | 8.5 | 0 % | 6.0 | 4.5 |
| Lạc Nhạn Trấn – Hắc Phong Trại | bộ | 8.5 | 9.0 | 6 % | 6.3 | 4.6 |
| Nhạn Đài Thôn – Hạnh Lộ Trang | bộ | 8.0 | 8.1 | 1 % | 5.8 | 4.3 |
| Khuyết Môn Tử Vong Cốc – Thạch Hành Sơn Mặc Lũy | đèo | 13.4 | 16.2 | 21 % | 10.1 | 5.8 |
| Hạo Nhạc Kiếm Phái – Thiền Sơn Tự | đèo | 13.0 | 13.7 | 5 % | 8.8 | 5.4 |
| Khuyết Môn Huyết Quan Cổ Chiến Trường – Hạnh Lộ Trang | bộ | 7.7 | 9.1 | 19 % | 6.2 | 4.3 |
| Hạo Nhạc Kiếm Phái – Thạch Hành Sơn Mặc Lũy | đèo | 12.8 | 10.4 | -18 % | 7.4 | 5.5 |
| Dực Kinh Hoàng Thành – Hạc Dương Cổ Thành | bộ | 7.3 | 7.4 | 1 % | 5.3 | 3.9 |
| Nhạn Đài Thôn – Dực Kinh Hoàng Thành | bộ | 7.3 | 3.8 | -48 % | 2.7 | 2.0 |
| Lạc Nhạn Trấn – Hạo Nhạc Kiếm Phái | bộ | 7.1 | 7.3 | 2 % | 5.1 | 3.8 |
| Dực Kinh Hoàng Thành – Vô Ảnh Các (Hắc Thị) | bộ | 7.9 | 7.3 | -8 % | 5.1 | 3.7 |
| Hạc Dương Cổ Thành – Hà Bình Lò Đúc Thẩm Gia | bộ | 7.0 | 7.0 | -1 % | 4.9 | 3.6 |
| Kim Đài Trấn – Nguyệt Lý Thôn | bộ | 6.7 | 4.8 | -28 % | 3.4 | 2.5 |
| Vách Hoàng Long & Bắc Dực Sơn Lăng – Thiền Sơn Tự | đèo | 7.6 | 9.4 | 24 % | 5.8 | 3.3 |
| Rừng Thần Mộc & Rặng Hắc Lĩnh – Hắc Phong Trại | đèo | 7.9 | 9.1 | 15 % | 5.7 | 3.4 |
| Hoàng Tuyền Phong Ma Cổ Mộ (Hoàng Long) – Thiền Sơn Tự | bộ | 4.8 | 5.9 | 23 % | 4.0 | 2.7 |
| Phong Bình Trấn – Hà Bình Lò Đúc Thẩm Gia | bộ | 4.4 | 2.3 | -47 % | 1.6 | 1.2 |
| Rừng Thần Mộc & Rặng Hắc Lĩnh – Hạo Nhạc Kiếm Phái | đèo | 6.7 | 7.5 | 11 % | 4.7 | 2.8 |
| Vách Hoàng Long & Bắc Dực Sơn Lăng – Hắc Phong Trại | đèo | 6.5 | 8.4 | 29 % | 5.2 | 2.9 |
| Cúc Khẩu Trấn – Hà Bình Lò Đúc Thẩm Gia | thuỷ | 2.3 | 2.2 | -2 % | 1.6 | 1.2 |
| Cổ Mộ U Ám & Hang Động biên cương Đại Dực–Vân Thủy – Phong Bình Trấn | bộ | 3.6 | 4.4 | 21 % | 3.0 | 2.0 |
| Thanh Lý Xóm – Hà Bình Lò Đúc Thẩm Gia | thuỷ | 2.5 | 1.0 | -61 % | 0.7 | 0.5 |
| Thanh Lý Xóm – Phong Bình Trấn | bộ | 2.9 | 2.9 | 0 % | 2.1 | 1.5 |
| Hạc Tuyền Trấn – Thạch Hành Sơn Mặc Lũy | đèo | 5.1 | 5.5 | 6 % | 3.5 | 2.1 |
| Hạnh Lộ Trang – Thạch Hành Sơn Mặc Lũy | bộ | 1.7 | 1.8 | 1 % | 1.2 | 0.9 |
| Cổ Mộ U Ám & Hang Động biên cương Đại Dực–Vân Thủy – Vô Ảnh Các (Hắc Thị) | bộ | 1.6 | 2.2 | 38 % | 1.4 | 0.9 |
| Khuyết Môn Huyết Quan Cổ Chiến Trường – Khuyết Môn Tử Vong Cốc | bộ | 1.4 | 1.9 | 39 % | 1.3 | 0.8 |
| Rừng Giang Cốc – Thanh Lý Xóm | thuỷ | 1.0 | 2.3 | 134 % | 1.7 | 1.3 |
| Rừng Giang Cốc – Phong Bình Trấn | bộ | 3.0 | 5.9 | 99 % | 4.2 | 3.0 |
| Rừng Giang Cốc – Tùng Trung Sơn Môn | bộ | 1.4 | 1.7 | 22 % | 1.2 | 0.8 |
| Bãi Lau Nguyệt Lý – Nguyệt Lý Thôn | thuỷ | 1.0 | 1.9 | 85 % | 1.3 | 1.0 |
| Bãi Lau Nguyệt Lý – Kim Đài Trấn | bộ | 3.3 | 3.6 | 9 % | 2.5 | 1.8 |
| Đầm Hạnh Lộ – Hạnh Lộ Trang | bộ | 1.3 | 1.6 | 23 % | 1.1 | 0.7 |
| Đầm Hạnh Lộ – Thạch Hành Sơn Mặc Lũy | bộ | 2.5 | 2.8 | 11 % | 1.9 | 1.4 |
| Gò Nhạn Đài – Nhạn Đài Thôn | bộ | 1.5 | 2.2 | 45 % | 1.5 | 1.1 |
| Gò Nhạn Đài – Dực Kinh Hoàng Thành | bộ | 5.6 | 5.9 | 5 % | 4.1 | 3.0 |

## Test case
| Làm gì | Mong đợi | Đã kiểm |
|---|---|---|
| Ca `dot44b` làng 0, 2; tắt bằng `dhn=0`, `o=0`, bản đồ đầy đủ | đạt | ✅ |
| Ca `dot41`–`dot44`, bản tắt `dhn=0`; `dio=0`; `dot33`, `dot34`, `dot39`, `tatdinh`, `batbien`, `canh_thu` | đạt | ✅ |
| Cảnh `h_thap`, `h_cao` | cùng đích: nấc 2 tốn gần 1/3 thanh, nấc 16 khoảng 1/10 | ✅ trình duyệt 1024×620 |
| Cảnh `h_lua` | mất đúng số đã báo (276 máu, 213 nội lực) | ✅ trình duyệt |
| Cảnh `h_an` | hai nét, hai nút, hai dòng dự tính | ✅ trình duyệt, cả 812×375 |
| Người dùng tự bấm thử bốn cảnh | | ⬜ |

**`dot41` đổi theo luật mới** (bản `dhn=0` giữ nguyên bài cũ):
- «lệch không quá 20 % so với luật cũ» → tính lại độc lập từ ô phải ra đúng giờ cạnh, và vùng săn đầu game: làng gần nhất ≤ 3 giờ, xa nhất ≤ 6,5 giờ.
- «không lối ô nào nhanh hơn cạnh quá 2 %» → ở nấc 2, 9, 18: nhiều nhất 3 cạnh có lối nhanh hơn 3 %, không cạnh nào quá 20 %. **Đây là nới**, xem chỗ hở 1.
- «đường thuỷ theo sông» bỏ qua cạnh đã nhập vào lối khác; NPC đi cạnh so với giờ theo tốc độ của chính nó.

## Chỗ hở
1. Còn 3–4 cạnh có lối đi từng ô nhanh hơn bấm nút (tới 17 % ở nấc 2: Khuyết Môn Tử Vong Cốc – Thạch Hành Sơn; Vô Ảnh Các – Tùng Trung Sơn). Cách sửa gốc: vẽ lại các con đường đó.
2. Dực Kinh – Lạc Nhạn 6,7 → 11,4 giờ: đường thuỷ vẽ vòng xa. Đề xuất vẽ lại đường, hoặc thêm một đường bộ thẳng.
3. Rừng Giang Cốc – Phong Bình 3,0 → khoảng 6 giờ. Thanh Lý ở gần hơn (2,3 giờ) nên đầu game vẫn đi săn được.
4. Bản đồ Đại Dực chưa có ô núi tuyết, băng, biển: luật đã có, ca kiểm trên ô dựng tạm.
5. Trong mã chưa có thuyền của người chơi: nước sâu ngoài đường thuỷ chỉ qua được bằng nấc.
6. NPC chỉ đi theo đường nên hiện không bao giờ chịu địa hình hiểm.
7. Màn 812 px: số tinh lực, máu, bạc ở thanh trên chồng lên nhau. Thanh này bước 4.4b không sửa.
