# Ghi 4.1 — lưới ô Đại Dực, thời gian cạnh từ tổng ô (the_gioi/173 O1) — 2026-12-24

> Bản 2 cùng ngày (người dùng: phóng bản đồ ô để các điểm có khoảng cách thật): ô 25 → **12,5 km**, dời 3 nút, thêm cách tính giờ từng bước cho 4.2.

Chỉ O1: người chơi vẫn đi theo nút, chưa đi từng ô (4.2), chưa gặp chuyện (4.3). Mọi số tạm.

## 1. File

| File | Đổi |
|---|---|
| `tools/anh/t297_luoi_o.py` (mới) | sinh `demo/dd/o_dd.js` từ mặt nạ 7a; đọc nút, cạnh, loại đường từ chính game (nạp demo trong Node). `--anh <file.png>` vẽ ảnh kiểm tra |
| `demo/dd/o_dd.js` (mới, sinh tự động, ~15 KB) | `window.DD_O`: lưới 83 × 127 ô 12,5 km (phần có nút khoảng 71 × 115), địa hình, ô có nước, ô nút, 46 chuỗi |
| `demo/he/o_ban_do.js` (mới) | `OBD`: phần đọc thuần; hệ số ở `OBD.CF` |
| `demo/dd/dai_duc.js` | bảng `CF.doi`: dời chỗ đứng 3 nút, chỉ ở `?dd=1`, sau khi đã tính km; điểm tài nguyên của nút dời theo |
| `tools/anh/t257_dia_hinh_dai_duc.py` | đọc thêm `CF.doi` khi gán nhãn địa hình |
| `demo/he/duong.js` | `DG.hs` lấy từ `OBD.hs`; thêm `DG.kmDi(a, b)` = km quy về đường bộ thường |
| `demo/he/yeu_doi.js` | giờ đi tới chỗ hẹn trước đây quên nhân loại đường, nay dùng `DG.kmDi`. **Đổi cả ở bản đồ đầy đủ và `?o=0`** (hẹn qua đường thuỷ, đèo) |
| `demo/ui/khung.js`, `ngan_keo.js`, `ban_do_moi.js`, `demo/dd/dan_dat.js`, `demo/demo.js` | chữ «bao lâu» trước khi đi nay đúng bằng giờ sẽ tốn (trước đây chưa nhân thuỷ / đèo) |
| `tools/test/ca.js`, `kiem_duet.js` | ca `dot41`: `?dd=1`, `?dd=1&o=0`, bản đồ đầy đủ |

Cỡ ô là một tham số `O` trong `t297`; `OBD` đọc từ dữ liệu. Đổi thì hiệu chỉnh lại `CF.bu`, `CF.rieng`. Đổi `CF.doi` thì chạy `t257` rồi `t297`.
Chạy lại `t297` khi đổi nút, cạnh, km ở `dai_duc.js` hoặc mặt nạ địa hình. Quên chạy lại thì cạnh có km khác tự dùng luật cũ, và `dot41` báo lỗi.

## 2. Dòng cho `CO-CHE-GAME.md`

- **Lưới ô Đại Dực** (`he/o_ban_do.js` `OBD`, dữ liệu `dd/o_dd.js`; 173 O1): mỗi cạnh của bản thử là một chuỗi ô 12,5 km vẽ theo địa hình 7a (thuỷ theo sông, bộ và đèo tránh biển, không xuyên nút khác). Thời gian cạnh = tổng ô × loại đường W3a × hệ số bù, nối vào `DG.hs`, nên người chơi và NPC cùng dùng. Ba nút dời chỗ đứng (`DD.CF.doi`) để mọi cặp cách nhau ít nhất 4 ô; km không đổi. Có sẵn cách tính giờ từng bước (`OBD.buoc`, `boDo`) nhưng chưa có đi từng ô. Tắt: `?o=0`; bản đồ đầy đủ không có.

## 3. Hàm cho 4.2–4.5 (chi tiết ở đầu `o_ban_do.js`)

Ô là một số nguyên `i`.

| Bước | Hàm |
|---|---|
| 4.2 đi từng ô, sương mù | `OBD.nut(id)`, `nutO(i)`, `ke(i)`, `dia(i)`, `loai(i)`, `buoc(i, j, toc, canh)`, `boDo(a, b, k, toc)`, `gioO(a, b, toc)`, `xa(i, j)`, `td(i)`, `tai(x, y)` |
| 4.3 an ninh cạnh, gặp chuyện | `OBD.duong(i)` → các cạnh qua ô; ngoài đường → `[]`; `chuoi(a, b)` |
| 4.4–4.5 hiện người đi đường | `OBD.viTri(a, b, t)`: `t` là phần thời gian đã đi, trả ô, bước, toạ độ nội suy |

## 4. Khác đặc tả, chỗ tự chọn

- Script là `t297` (173 ghi `t258`, đã dùng). Ô 12,5 km thay 25 km. Lề 6 ô quanh nút ngoài cùng.
- Đi được 8 hướng, bước chéo dài gấp √2. Mọi nút 1 ô (đặc tả cho phép thành lớn 2 × 2, chưa làm).
- Ô giữ địa hình chủ đạo và thêm dấu «có nước» khi sông / hồ chiếm từ 12 %. Cạnh thuỷ đi theo ô có dấu này. Riêng ở Bãi Lau, mặt nạ 7a vẽ đầm đè lên Hoàng Thủy nên hai cạnh thuỷ xuyên 3 ô đầm.
- **Hệ số bù theo loại** `CF.bu`: bộ 0,93, thuỷ 0,82, đèo 0,93.

### 4.1 Nút đã dời (`DD.CF.doi`)

| Nút | Từ | Tới | Dời | Lý do |
|---|---|---|---|---|
| Khuyết Môn Huyết Quan (VY-01) | 43,7; 33 | 43,95; 33,67 | 21 km về nam | chỉ cách Khuyết Môn Tử Vong Cốc 27 km, km ghi 60; vẫn hoang mạc |
| Đầm Hạnh Lộ (VY-DD3) | 39; 46 | 41,03; 45,33 | 64 km về đông | cạnh ghi 60 và 90 km nhưng cách 102 và 165 km; vẫn trong đầm lầy |
| Gò Nhạn Đài (VY-DD4) | 55; 43 | 54,37; 43,67 | 28 km về tây nam | cạnh ghi 60 và 200 km nhưng cách 111 và 258 km; mép gò gần làng nhất |

- Cặp gần nhất sau khi dời: Đầm Hạnh Lộ – Hạnh Lộ Trang 52 km. Hướng từ các nút kề lệch không quá 30°.
- **Nhãn không đổi cái nào**: môi trường, sông, điểm địa hình, loại đường, vùng của cả 29 nút y như trước (so bằng máy). Trong `dia_hinh_dai_duc.json` chỉ đổi số: khoảng cách tới sông (378 → 358, 144 → 83, 204 → 180 km) và tỉ lệ đất quanh 30 km; Gò Nhạn Đài nay 45 % núi, 55 % đồng bằng.
- **Không dời** Rừng Giang Cốc và Bãi Lau: đã thử mọi ô trong 150 km cùng địa hình, cùng sông, không chỗ nào bớt được hệ số riêng (các làng ghi trong bảng cách nhau xa hơn tổng km ghi).

### 4.2 Hệ số riêng: 14 → 9 cạnh (`OBD.CF.rieng`)

- Bỏ được: hai nơi Khuyết Môn, hai cạnh của Đầm Hạnh Lộ, Gò Nhạn Đài – Dực Kinh, Bãi Lau – Kim Đài. Thêm mới: không.
- Còn 4 cạnh vùng săn: Rừng Giang Cốc – Thanh Lý, – Phong Bình, Bãi Lau – Nguyệt Lý, Gò Nhạn Đài – Nhạn Đài Thôn.
- Còn 4 cạnh km ghi dài hơn đường ô: Hẻm Nham Hỏa – Hạc Dương, Nhạn Đài – Dực Kinh, Phong Bình – Hà Bình, Thanh Lý – Hà Bình.
- Dực Kinh – Lạc Nhạn (thuỷ): sông 937 km ô, km ghi 404. Giữ hệ số tạm, giờ như cũ; số thành 0,52 vì hệ số bù thuỷ đổi.

### 4.3 Cách tính giờ một bước (cho 4.2)

1. **Theo cạnh** (xuất phát từ nút đầu, chưa rời chuỗi): `OBD.buoc(i, j, toc, [a, b])` = giờ của cạnh, bằng NPC.
2. **Rời giữa chừng:** cộng `OBD.boDo(a, b, k, toc)`, phần đã đi tính lại như bước tự do. Thiếu phần này thì đi nhờ đoạn sông nhanh rồi rẽ ra sẽ nhanh hơn NPC.
3. **Bước tự do:** trên đường = cạnh chậm nhất có bước đó × `CF.tuDo` 1,35; ngoài đường theo `CF.ngoai`: đồng 2, rừng 2,5, núi và đầm 3. Nước sâu chỉ qua được theo đường.

- Chỉ lấy cạnh chậm nhất chưa đủ: với số 1,5 / 2 / 3 của đặc tả còn 9 cạnh có lối theo ô nhanh hơn, vì ghép các đoạn của cạnh khác hoặc cắt qua đồng. Bộ số trên là mức nhỏ nhất trong 16 mức đã thử đưa về 0 cạnh. Đắt hơn đặc tả.

## 5. Bảng cạnh cũ → mới (giờ tinh lực, đi bộ)

Lệch lớn nhất: Thanh Lý – Phong Bình −20 % (19,8), hai cạnh Bãi Lau – Kim Đài và Rừng Giang Cốc – Tùng Trung +19 %.

| Cạnh | Loại | km | Bước | Cũ | Mới | Lệch | Hệ số riêng |
|---|---|---|---|---|---|---|---|
| Dực Kinh Hoàng Thành – Nguyệt Lý Thôn | thuỷ | 588 | 54 | 9.85 | 10.20 | 4 % | |
| Hắc Phong Trại – Khuyết Môn Tử Vong Cốc | đèo | 564 | 46 | 22.56 | 21.39 | -5 % | |
| Vô Ảnh Các – Tùng Trung Sơn Môn | đèo | 472 | 33 | 18.88 | 19.20 | 2 % | |
| Hạc Dương Cổ Thành – Thạch Hành Sơn Mặc Lũy | đèo | 429 | 34 | 17.16 | 16.58 | -3 % | |
| Hẻm Núi Nham Hỏa – Hạc Dương Cổ Thành | đèo | 416 | 21 | 16.64 | 16.69 | 0 % | 1.36 |
| Vô Ảnh Các – Hạc Dương Cổ Thành | đèo | 406 | 33 | 16.24 | 16.31 | 0 % | |
| Dực Kinh Hoàng Thành – Lạc Nhạn Trấn | thuỷ | 404 | 65 | 6.77 | 6.69 | -1 % | 0.52 |
| Lạc Nhạn Trấn – Vô Ảnh Các | bộ | 391 | 29 | 9.78 | 9.63 | -1 % | |
| Hạc Dương Cổ Thành – Tùng Trung Sơn Môn | đèo | 385 | 30 | 15.40 | 16.07 | 4 % | |
| Dực Kinh Hoàng Thành – Hà Bình Lò Đúc Thẩm Gia | thuỷ | 363 | 33 | 6.08 | 6.02 | -1 % | |
| Dực Kinh Hoàng Thành – Hạo Nhạc Kiếm Phái | bộ | 349 | 26 | 8.72 | 8.52 | -2 % | |
| Lạc Nhạn Trấn – Hắc Phong Trại | bộ | 349 | 28 | 8.72 | 8.50 | -3 % | |
| Nhạn Đài Thôn – Hạnh Lộ Trang | bộ | 345 | 26 | 8.63 | 8.04 | -7 % | |
| Khuyết Môn Tử Vong Cốc – Thạch Hành Sơn Mặc Lũy | đèo | 339 | 28 | 13.56 | 13.41 | -1 % | |
| Hạo Nhạc Kiếm Phái – Thiền Sơn Tự | đèo | 338 | 28 | 13.52 | 13.02 | -4 % | |
| Khuyết Môn Huyết Quan Cổ Chiến Trường – Hạnh Lộ Trang | bộ | 330 | 24 | 8.25 | 7.70 | -7 % | |
| Hạo Nhạc Kiếm Phái – Thạch Hành Sơn Mặc Lũy | đèo | 320 | 23 | 12.80 | 12.81 | 0 % | |
| Dực Kinh Hoàng Thành – Hạc Dương Cổ Thành | bộ | 294 | 19 | 7.35 | 7.33 | 0 % | |
| Nhạn Đài Thôn – Dực Kinh Hoàng Thành | bộ | 292 | 11 | 7.30 | 7.29 | 0 % | 1.92 |
| Lạc Nhạn Trấn – Hạo Nhạc Kiếm Phái | bộ | 290 | 20 | 7.25 | 7.14 | -2 % | |
| Dực Kinh Hoàng Thành – Vô Ảnh Các | bộ | 288 | 24 | 7.20 | 7.94 | 10 % | |
| Hạc Dương Cổ Thành – Hà Bình Lò Đúc Thẩm Gia | bộ | 269 | 20 | 6.72 | 7.02 | 4 % | |
| Kim Đài Trấn – Nguyệt Lý Thôn | bộ | 235 | 20 | 5.88 | 6.66 | 13 % | |
| Vách Hoàng Long & Bắc Dực Sơn Lăng – Thiền Sơn Tự | đèo | 195 | 16 | 7.80 | 7.63 | -2 % | |
| Rừng Thần Mộc & Rặng Hắc Lĩnh – Hắc Phong Trại | đèo | 192 | 15 | 7.68 | 7.94 | 3 % | |
| Hoàng Tuyền Phong Ma Cổ Mộ – Thiền Sơn Tự | bộ | 183 | 15 | 4.58 | 4.84 | 6 % | |
| Phong Bình Trấn – Hà Bình Lò Đúc Thẩm Gia | bộ | 175 | 8 | 4.38 | 4.37 | 0 % | 1.88 |
| Rừng Thần Mộc & Rặng Hắc Lĩnh – Hạo Nhạc Kiếm Phái | đèo | 165 | 12 | 6.60 | 6.74 | 2 % | |
| Vách Hoàng Long & Bắc Dực Sơn Lăng – Hắc Phong Trại | đèo | 162 | 12 | 6.48 | 6.54 | 1 % | |
| Cúc Khẩu Trấn – Hà Bình Lò Đúc Thẩm Gia | thuỷ | 157 | 12 | 2.63 | 2.27 | -14 % | |
| Cổ Mộ U Ám & Hang Động biên cương Đại Dực–Vân Thủy – Phong Bình Trấn | bộ | 153 | 10 | 3.83 | 3.63 | -5 % | |
| Thanh Lý Xóm – Hà Bình Lò Đúc Thẩm Gia | thuỷ | 149 | 5 | 2.50 | 2.49 | 0 % | 2.49 |
| Thanh Lý Xóm – Phong Bình Trấn | bộ | 146 | 8 | 3.65 | 2.93 | -20 % | |
| Hạc Tuyền Trấn – Thạch Hành Sơn Mặc Lũy | đèo | 121 | 9 | 4.84 | 5.15 | 6 % | |
| Hạnh Lộ Trang – Thạch Hành Sơn Mặc Lũy | bộ | 69 | 6 | 1.73 | 1.74 | 1 % | |
| Cổ Mộ U Ám & Hang Động biên cương Đại Dực–Vân Thủy – Vô Ảnh Các | bộ | 64 | 5 | 1.60 | 1.57 | -2 % | |
| Khuyết Môn Huyết Quan Cổ Chiến Trường – Khuyết Môn Tử Vong Cốc | bộ | 60 | 4 | 1.50 | 1.40 | -6 % | |
| Rừng Giang Cốc – Thanh Lý Xóm | thuỷ | 60 | 11 | 1.01 | 1.00 | 0 % | 0.42 |
| Rừng Giang Cốc – Phong Bình Trấn | bộ | 120 | 14 | 3.00 | 2.99 | 0 % | 0.53 |
| Rừng Giang Cốc – Tùng Trung Sơn Môn | bộ | 47 | 4 | 1.18 | 1.40 | 19 % | |
| Bãi Lau Nguyệt Lý – Nguyệt Lý Thôn | thuỷ | 60 | 9 | 1.01 | 1.01 | 0 % | 0.53 |
| Bãi Lau Nguyệt Lý – Kim Đài Trấn | bộ | 110 | 10 | 2.75 | 3.27 | 19 % | |
| Đầm Hạnh Lộ – Hạnh Lộ Trang | bộ | 60 | 4 | 1.50 | 1.28 | -14 % | |
| Đầm Hạnh Lộ – Thạch Hành Sơn Mặc Lũy | bộ | 90 | 7 | 2.25 | 2.52 | 12 % | |
| Gò Nhạn Đài – Nhạn Đài Thôn | bộ | 60 | 5 | 1.50 | 1.51 | 1 % | 0.78 |
| Gò Nhạn Đài – Dực Kinh Hoàng Thành | bộ | 200 | 15 | 5.00 | 5.56 | 11 % | |

## 6. Chỗ còn hở

- **Hai nút không liền cạnh thì lối theo ô vẫn có thể nhanh hơn NPC**: 194 / 360 cặp hơn quá 2 %, vì NPC phải qua nút trung gian còn người chơi rẽ ở chỗ đường cắt nhau hoặc băng đồng. Cặp nặng nhất chỉ mất 0,18 lần giờ của NPC. Cạnh trực tiếp thì không còn cạnh nào. Muốn NPC cũng đi được thì thêm biến thể cạnh (173 §4.5).
- **NPC đi cuối tháng được bớt giờ** (có từ trước 4.1): kế hoạch tháng cắt đoạn đi ở giờ 24 nhưng NPC vẫn tới nơi. Đo 6 tháng (bản ô 25 km): 68 / 503 đoạn bị cắt, bớt khoảng 8 % tổng giờ đi. Người chơi không được bớt.
- Sàn thời gian vẫn khác nhau như cũ: người chơi tối thiểu 0,25 giờ, NPC 0,5 giờ. Không cạnh nào của bản thử dưới 1 giờ khi đi bộ.
- Đoàn hàng và quân chưa có đồng hồ đi riêng: mã hiện chỉ tính giờ đi ở kế hoạch tháng của NPC. Khi có thì lấy `DG.kmDi` hoặc `OBD.gio`.
- Nút mở trong ván (khu ẩn, nơi của nhiệm vụ) chưa có ô: `OBD.nut` trả `null`, cạnh của nó theo luật cũ. 4.2 cần đặt ô cho chúng.
- Tắc mùa, trạm vẫn thuộc cạnh, chưa đặt vào ô nào. 
- Nơi chọn lối trên bản đồ (`ban_do_moi.js`, `dan_dat.js`) vẫn tìm đường ngắn nhất theo km, không theo giờ.

## 7. Test case (cho `test_case/`)

| Làm gì | Mong đợi | Kiểm |
|---|---|---|
| Ca `dot41` `?dd=1` | 46 chuỗi liền mạch, đúng đầu cuối, nút cách nhau ≥ 50 km, thuỷ theo sông và đầm, lệch ≤ 20 % | ✅ Node |
| Người chơi đi các cạnh không bị tắc | giờ trừ đúng bằng tổng ô | ✅ Node, 44 / 46 cạnh (2 cạnh tắc mùa lúc thử) |
| NPC đi lại 6 tháng | 451 / 515 đoạn đúng bằng tổng ô, còn lại ngắn hơn (cuối tháng), không đoạn nào dài hơn | ✅ Node |
| Đi theo ô bằng mọi lối (Dijkstra trên cả lưới, kể cả đi nhờ cạnh) | không nhanh hơn cạnh trực tiếp quá 2 %, trừ lối NPC cũng đi được qua các cạnh | ✅ Node, sát nhất 0,996 (Dực Kinh – Nguyệt Lý) |
| Rời đường giữa chừng | phần đã đi tính lại như bước tự do | ✅ Node (hàm; chưa có thao tác) |
| Trận truyền tống (cạnh tạm 1 km) | không dùng chuỗi ô | ✅ Node (`DG.hs`); ⬜ bấm thật |
| `?o=0`, bản đồ đầy đủ | không có `OBD`, thời gian cạnh như cũ | ✅ Node |
| Chạy lại `t297` | `o_dd.js` y hệt | ✅ |
| Ảnh lưới + chuỗi | đường không qua biển, thuỷ theo sông | ✅ xem mắt |
| Màn chuyển cảnh khi đi (trình duyệt) | tinh lực hiện trước khi đi bằng số trong nhật ký, không lỗi JS | ✅ một cạnh thuỷ (Nguyệt Lý → Bãi Lau, 5 tinh lực) |
| Mở bản đồ `?dd=1` sau khi dời nút (trình duyệt) | không lỗi JS, vùng săn đứng chỗ mới | ◐ mở được, không lỗi, toạ độ mới đã nạp; chưa nhìn hình |
| Thẻ nơi trên bản đồ, đi nhiều chặng, thẻ dẫn dắt (trình duyệt) | số giờ như trên | ⬜ |

Bản 2 đã chạy lại 44 lượt ca cũ cùng `dot41` (tất định `?dd=1` làng 0–3, `?o=0`, bản đồ đầy đủ làng 12 và 31; lưu / nạp; `w3a`, `ban_do`, `cong`, `canh_thu`, `batbien`, `su_kien`, `chien`, `npc_ng`, `k3`, `k3b`, mô phỏng `dot62`, các đợt có dùng đường hoặc di chuyển). Chưa chạy trọn `kiem_duet.js`. `kiem_co_che.js` sẽ báo thiếu `o_dd.js`, `o_ban_do.js` cho tới khi thêm dòng ở §2 vào `CO-CHE-GAME.md`.
