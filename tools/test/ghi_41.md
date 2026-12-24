# Ghi 4.1 — lưới ô Đại Dực, thời gian cạnh từ tổng ô (the_gioi/173 O1) — 2026-12-24

Chỉ O1: người chơi vẫn đi theo nút, chưa đi từng ô (4.2), chưa gặp chuyện (4.3). Mọi số tạm.

## 1. File

| File | Đổi |
|---|---|
| `tools/anh/t297_luoi_o.py` (mới) | sinh `demo/dd/o_dd.js` từ mặt nạ 7a; đọc nút, cạnh, loại đường từ chính game (nạp demo trong Node). `--anh <file.png>` vẽ ảnh kiểm tra |
| `demo/dd/o_dd.js` (mới, sinh tự động, ~6 KB) | `window.DD_O`: lưới 42 × 64 ô 25 km, địa hình, ô có nước, ô nút, 46 chuỗi |
| `demo/he/o_ban_do.js` (mới) | `OBD`: phần đọc thuần; hệ số ở `OBD.CF` |
| `demo/he/duong.js` | `DG.hs` lấy từ `OBD.hs`; thêm `DG.kmDi(a, b)` = km quy về đường bộ thường |
| `demo/he/yeu_doi.js` | giờ đi tới chỗ hẹn trước đây quên nhân loại đường, nay dùng `DG.kmDi`. **Đổi cả ở bản đồ đầy đủ và `?o=0`** (hẹn qua đường thuỷ, đèo) |
| `demo/ui/khung.js`, `ngan_keo.js`, `ban_do_moi.js`, `demo/dd/dan_dat.js`, `demo/demo.js` | chữ «bao lâu» trước khi đi nay đúng bằng giờ sẽ tốn (trước đây chưa nhân thuỷ / đèo) |
| `tools/test/ca.js`, `kiem_duet.js` | ca `dot41`: `?dd=1`, `?dd=1&o=0`, bản đồ đầy đủ |

Chạy lại `t297` khi đổi nút, cạnh, km ở `dai_duc.js` hoặc mặt nạ địa hình. Quên chạy lại thì cạnh có km khác tự dùng luật cũ, và `dot41` báo lỗi.

## 2. Dòng cho `CO-CHE-GAME.md`

- **Lưới ô Đại Dực** (`he/o_ban_do.js` `OBD`, dữ liệu `dd/o_dd.js`; 173 O1): mỗi cạnh của bản thử là một chuỗi ô 25 km vẽ theo địa hình 7a (thuỷ theo sông, bộ và đèo tránh biển, không xuyên nút khác). Thời gian cạnh = tổng ô × loại đường W3a × hệ số bù, nối vào `DG.hs`, nên người chơi và NPC cùng dùng. Chưa có đi từng ô. Tắt: `?o=0`; bản đồ đầy đủ không có.

## 3. Hàm cho 4.2–4.5 (chi tiết ở đầu `o_ban_do.js`)

Ô là một số nguyên `i`.

| Bước | Hàm |
|---|---|
| 4.2 đi từng ô, sương mù | `OBD.nut(id)`, `nutO(i)`, `ke(i)`, `dia(i)`, `loai(i)`, `buoc(i, j, toc)`, `gioO(a, b, toc)`, `xa(i, j)`, `td(i)`, `tai(x, y)` |
| 4.3 an ninh cạnh, gặp chuyện | `OBD.duong(i)` → các cạnh qua ô; ngoài đường → `[]`; `chuoi(a, b)` |
| 4.4–4.5 hiện người đi đường | `OBD.viTri(a, b, t)`: `t` là phần thời gian đã đi, trả ô, bước, toạ độ nội suy |

## 4. Khác đặc tả, chỗ tự chọn

- Script là `t297` (173 ghi `t258`, đã dùng). Lưới 42 × 64 vì có 3 ô lề; phần có nút là 35 × 57 như đặc tả.
- Đi được 8 hướng, bước chéo dài 25√2 km.
- Mọi nút 1 ô (đặc tả cho phép thành lớn 2 × 2, chưa làm).
- Sông rộng 15–21 km nên ít khi chiếm quá nửa ô: ô giữ địa hình chủ đạo và thêm dấu «có nước» khi nước ≥ 12 %. Cạnh thuỷ đi theo các ô có dấu này.
- **Hệ số bù theo loại** `CF.bu`: bộ 0,93, thuỷ 0,88, đèo 0,94, vì đường vẽ bằng ô dài hơn đường thật vài phần trăm.
- **Hệ số riêng** `CF.rieng` cho 14 cạnh. Không có nó thì 14 cạnh này lệch quá 20 %; 32 cạnh còn lại đạt chỉ nhờ hệ số bù. Lý do:
  - 8 cạnh tới bốn vùng săn đầu game: km đặt tay ở `dai_duc.js` ngắn hơn đường ô (60 km ghi trong khi hai chỗ cách nhau 102–132 km).
  - Dực Kinh – Lạc Nhạn (thuỷ, 404 km): sông phải xuống gần Nguyệt Lý rồi ngược Nguyệt Giang, 914 km ô.
  - 5 cạnh (Hẻm Nham Hỏa – Hạc Dương, Nhạn Đài – Dực Kinh, Phong Bình – Hà Bình, Thanh Lý – Hà Bình, hai nơi Khuyết Môn): km ghi dài hơn đường ô.

## 5. Bảng cạnh cũ → mới (giờ tinh lực, đi bộ)

Lệch lớn nhất: Lạc Nhạn – Hạo Nhạc +18 %, Thanh Lý – Phong Bình −17 %.

| Cạnh | Loại | km | Bước | Cũ | Mới | Lệch | Hệ số riêng |
|---|---|---|---|---|---|---|---|
| Dực Kinh Hoàng Thành – Nguyệt Lý Thôn | thuỷ | 588 | 26 | 9.85 | 10.34 | 5 % | |
| Hắc Phong Trại – Khuyết Môn Tử Vong Cốc | đèo | 564 | 23 | 22.56 | 21.62 | -4 % | |
| Vô Ảnh Các – Tùng Trung Sơn Môn | đèo | 472 | 16 | 18.88 | 18.54 | -2 % | |
| Hạc Dương Cổ Thành – Thạch Hành Sơn Mặc Lũy | đèo | 429 | 17 | 17.16 | 16.76 | -2 % | |
| Hẻm Núi Nham Hỏa – Hạc Dương Cổ Thành | đèo | 416 | 11 | 16.64 | 16.61 | 0 % | 1.31 |
| Vô Ảnh Các – Hạc Dương Cổ Thành | đèo | 406 | 16 | 16.24 | 16.60 | 2 % | |
| Dực Kinh Hoàng Thành – Lạc Nhạn Trấn | thuỷ | 404 | 32 | 6.77 | 6.74 | 0 % | 0.5 |
| Lạc Nhạn Trấn – Vô Ảnh Các | bộ | 391 | 15 | 9.78 | 10.16 | 4 % | |
| Hạc Dương Cổ Thành – Tùng Trung Sơn Môn | đèo | 385 | 15 | 15.40 | 16.44 | 7 % | |
| Dực Kinh Hoàng Thành – Hà Bình Lò Đúc Thẩm Gia | thuỷ | 363 | 15 | 6.08 | 5.83 | -4 % | |
| Dực Kinh Hoàng Thành – Hạo Nhạc Kiếm Phái | bộ | 349 | 14 | 8.72 | 9.10 | 4 % | |
| Lạc Nhạn Trấn – Hắc Phong Trại | bộ | 349 | 14 | 8.72 | 8.14 | -7 % | |
| Nhạn Đài Thôn – Hạnh Lộ Trang | bộ | 345 | 13 | 8.63 | 8.04 | -7 % | |
| Khuyết Môn Tử Vong Cốc – Thạch Hành Sơn Mặc Lũy | đèo | 339 | 14 | 13.56 | 13.55 | 0 % | |
| Hạo Nhạc Kiếm Phái – Thiền Sơn Tự | đèo | 338 | 13 | 13.52 | 12.22 | -10 % | |
| Khuyết Môn Huyết Quan Cổ Chiến Trường – Hạnh Lộ Trang | bộ | 330 | 13 | 8.25 | 8.28 | 0 % | |
| Hạo Nhạc Kiếm Phái – Thạch Hành Sơn Mặc Lũy | đèo | 320 | 11 | 12.80 | 12.68 | -1 % | |
| Dực Kinh Hoàng Thành – Hạc Dương Cổ Thành | bộ | 294 | 9 | 7.35 | 6.92 | -6 % | |
| Nhạn Đài Thôn – Dực Kinh Hoàng Thành | bộ | 292 | 6 | 7.30 | 7.28 | 0 % | 1.73 |
| Lạc Nhạn Trấn – Hạo Nhạc Kiếm Phái | bộ | 290 | 13 | 7.25 | 8.52 | 18 % | |
| Dực Kinh Hoàng Thành – Vô Ảnh Các | bộ | 288 | 11 | 7.20 | 7.60 | 6 % | |
| Hạc Dương Cổ Thành – Hà Bình Lò Đúc Thẩm Gia | bộ | 269 | 10 | 6.72 | 7.02 | 4 % | |
| Kim Đài Trấn – Nguyệt Lý Thôn | bộ | 235 | 9 | 5.88 | 5.71 | -3 % | |
| Vách Hoàng Long & Bắc Dực Sơn Lăng – Thiền Sơn Tự | đèo | 195 | 8 | 7.80 | 7.91 | 1 % | |
| Rừng Thần Mộc & Rặng Hắc Lĩnh – Hắc Phong Trại | đèo | 192 | 8 | 7.68 | 8.30 | 8 % | |
| Hoàng Tuyền Phong Ma Cổ Mộ – Thiền Sơn Tự | bộ | 183 | 7 | 4.58 | 4.79 | 5 % | |
| Phong Bình Trấn – Hà Bình Lò Đúc Thẩm Gia | bộ | 175 | 4 | 4.38 | 4.37 | 0 % | 1.88 |
| Rừng Thần Mộc & Rặng Hắc Lĩnh – Hạo Nhạc Kiếm Phái | đèo | 165 | 6 | 6.60 | 6.81 | 3 % | |
| Vách Hoàng Long & Bắc Dực Sơn Lăng – Hắc Phong Trại | đèo | 162 | 6 | 6.48 | 6.81 | 5 % | |
| Cúc Khẩu Trấn – Hà Bình Lò Đúc Thẩm Gia | thuỷ | 157 | 6 | 2.63 | 2.52 | -4 % | |
| Cổ Mộ U Ám & Hang Động biên cương Đại Dực–Vân Thủy – Phong Bình Trấn | bộ | 153 | 5 | 3.83 | 3.63 | -5 % | |
| Thanh Lý Xóm – Hà Bình Lò Đúc Thẩm Gia | thuỷ | 149 | 3 | 2.50 | 2.50 | 0 % | 1.77 |
| Thanh Lý Xóm – Phong Bình Trấn | bộ | 146 | 4 | 3.65 | 3.05 | -17 % | |
| Hạc Tuyền Trấn – Thạch Hành Sơn Mặc Lũy | đèo | 121 | 4 | 4.84 | 4.93 | 2 % | |
| Hạnh Lộ Trang – Thạch Hành Sơn Mặc Lũy | bộ | 69 | 3 | 1.73 | 1.74 | 1 % | |
| Cổ Mộ U Ám & Hang Động biên cương Đại Dực–Vân Thủy – Vô Ảnh Các | bộ | 64 | 2 | 1.60 | 1.40 | -12 % | |
| Khuyết Môn Huyết Quan Cổ Chiến Trường – Khuyết Môn Tử Vong Cốc | bộ | 60 | 1 | 1.50 | 1.50 | 0 % | 1.82 |
| Rừng Giang Cốc – Thanh Lý Xóm | thuỷ | 60 | 4 | 1.01 | 1.00 | 0 % | 0.52 |
| Rừng Giang Cốc – Phong Bình Trấn | bộ | 120 | 7 | 3.00 | 2.99 | 0 % | 0.52 |
| Rừng Giang Cốc – Tùng Trung Sơn Môn | bộ | 47 | 2 | 1.18 | 1.16 | -1 % | |
| Bãi Lau Nguyệt Lý – Nguyệt Lý Thôn | thuỷ | 60 | 5 | 1.01 | 1.00 | -1 % | 0.5 |
| Bãi Lau Nguyệt Lý – Kim Đài Trấn | bộ | 110 | 5 | 2.75 | 2.74 | 0 % | 0.81 |
| Đầm Hạnh Lộ – Hạnh Lộ Trang | bộ | 60 | 3 | 1.50 | 1.50 | 0 % | 0.61 |
| Đầm Hạnh Lộ – Thạch Hành Sơn Mặc Lũy | bộ | 90 | 6 | 2.25 | 2.23 | -1 % | 0.53 |
| Gò Nhạn Đài – Nhạn Đài Thôn | bộ | 60 | 3 | 1.50 | 1.50 | 0 % | 0.61 |
| Gò Nhạn Đài – Dực Kinh Hoàng Thành | bộ | 200 | 10 | 5.00 | 4.98 | 0 % | 0.71 |

## 6. Chỗ còn hở

- **Đi từng ô có thể nhanh hơn đi cạnh (phải xử lý ở 4.2).** Nhiều cạnh chung ô, mỗi cạnh một tốc độ. Nếu 4.2 cho mỗi bước lấy `OBD.buoc` (cạnh nhanh nhất) thì 18 / 46 cạnh có lối theo ô nhanh hơn chính cạnh đó từ 2 % trở lên. Nặng nhất: Dực Kinh – Nguyệt Lý 10,34 → 5,17 giờ (đi nhờ đoạn sông hệ số 0,5 của cạnh Lạc Nhạn), Dực Kinh – Nhạn Đài 7,28 → 3,40. NPC đi cạnh không có lối này. Đề xuất: đang đi theo cạnh nào thì tính `gioO` của cạnh đó, chỉ dùng `buoc` khi đi tự do; hoặc sửa km / vị trí để bỏ hệ số riêng.
- **NPC đi cuối tháng được bớt giờ** (có từ trước 4.1): kế hoạch tháng cắt đoạn đi ở giờ 24 nhưng NPC vẫn tới nơi. Đo 6 tháng: 68 / 503 đoạn bị cắt, bớt khoảng 8 % tổng giờ đi. Người chơi không được bớt.
- Sàn thời gian vẫn khác nhau như cũ: người chơi tối thiểu 0,25 giờ, NPC 0,5 giờ. Không cạnh nào của bản thử dưới 1 giờ khi đi bộ.
- Đoàn hàng và quân chưa có đồng hồ đi riêng: mã hiện chỉ tính giờ đi ở kế hoạch tháng của NPC. Khi có thì lấy `DG.kmDi` hoặc `OBD.gio`.
- Nút mở trong ván (khu ẩn, nơi của nhiệm vụ) chưa có ô: `OBD.nut` trả `null`, cạnh của nó theo luật cũ. 4.2 cần đặt ô cho chúng.
- Tắc mùa, trạm vẫn thuộc cạnh, chưa đặt vào ô nào. Chưa có hệ số đi ngoài đường theo địa hình (173 §4.2).
- Nơi chọn lối trên bản đồ (`ban_do_moi.js`, `dan_dat.js`) vẫn tìm đường ngắn nhất theo km, không theo giờ.

## 7. Test case (cho `test_case/`)

| Làm gì | Mong đợi | Kiểm |
|---|---|---|
| Ca `dot41` `?dd=1` | 46 chuỗi liền mạch, đúng đầu cuối, không trùng ô nút, thuỷ theo nước, lệch ≤ 20 % | ✅ Node |
| Người chơi đi các cạnh không bị tắc | giờ trừ đúng bằng tổng ô | ✅ Node, 44 / 46 cạnh (2 cạnh tắc mùa lúc thử) |
| NPC đi lại 6 tháng | 435 / 503 đoạn đúng bằng tổng ô, 68 đoạn cuối tháng ngắn hơn, không đoạn nào dài hơn | ✅ Node |
| Trận truyền tống (cạnh tạm 1 km) | không dùng chuỗi ô | ✅ Node (`DG.hs`); ⬜ bấm thật |
| `?o=0`, bản đồ đầy đủ | không có `OBD`, thời gian cạnh như cũ | ✅ Node |
| Chạy lại `t297` | `o_dd.js` y hệt | ✅ |
| Ảnh lưới + chuỗi | đường không qua biển, thuỷ theo sông | ✅ xem mắt |
| Màn chuyển cảnh khi đi (trình duyệt) | tinh lực hiện trước khi đi bằng số trong nhật ký, không lỗi JS | ✅ một cạnh thuỷ (Nguyệt Lý → Bãi Lau, 5 tinh lực) |
| Thẻ nơi trên bản đồ, đi nhiều chặng, thẻ dẫn dắt (trình duyệt) | số giờ như trên | ⬜ |

Ca cũ đã chạy lại cùng `dot41`: 46 lượt (tất định `?dd=1` làng 0–3, `?o=0`, bản đồ đầy đủ làng 12 và 31; lưu / nạp; `w3a`, `ban_do`, `cong`, `batbien`, `su_kien`, `chien`, `npc_ng`, `k3`, `k3b`, mô phỏng `dot62`, các đợt có dùng đường hoặc di chuyển). Chưa chạy trọn `kiem_duet.js`. `kiem_co_che.js` sẽ báo thiếu `o_dd.js`, `o_ban_do.js` cho tới khi thêm dòng ở §2 vào `CO-CHE-GAME.md`.
