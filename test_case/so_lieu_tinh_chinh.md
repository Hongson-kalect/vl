# Số liệu để tinh chỉnh (không phải đúng / sai chức năng)

Theo người dùng 2026-12-22: «còn các con số thì ghi vào 1 phần riêng để đợt tinh chỉnh». Ca test chức năng (`tools/test/kiem_duet.js`, `test_case/*.md`) chỉ báo đúng / sai về hành vi. Mọi con số đo được ghi ở đây, kèm cách đo để đo lại sau khi sửa.

Cách đo: `node tools/test/do_the_gioi.js [năm] [search] [làng]` (bảng nhiều năm, ngưỡng tạm ở `tools/test/nguong.json`) và `node tools/test/ca.js do <search> <làng> <năm>` (nấc TB, số chết, đếm W3a). Chạy trong Node, không trình duyệt: số tuyệt đối có thể khác lần đo trong trình duyệt (cách đếm khác), nên chỉ so bật / tắt cùng cách đo.

## Mốc từ 2026-12-23 (dùng mốc này để so)

Hai lỗi làm số cũ sai: (1) `p.th` bị ghi đè (12-20 → 12-23): thiện cảm thành NaN và **thù giữa NPC với nhau** chỉ tăng bằng khoảng 1/4 (hệ số 0,3 thay vì 1,3); (2) `truy_sat.js` dòng leo thang bị nuốt vào chú thích (11-27 → 12-23). Kiểm chứng: số cặp thù sau 3 năm, bản đầy đủ làng 12: trước khi có lỗi 551 · khi có lỗi 114 · sau sửa 466.

| Đo gì | Cách đo | Số cũ (có lỗi) | Mốc mới | Đích / ghi chú |
|---|---|---|---|---|
| Số chết cộng dồn, bản thử | `do_the_gioi.js 30 ?dd=1 <0–3>` | 65 / 103 / 256 (năm 5 / 10 / 30) | 79–88 / 145–163 / 339–398 trên 156 người | Tạm giữ (chốt 2026-12-23), đo lại sau đợt 2 và 3 |
| Nấc NPC có từ đầu ván | như trên | 6,42 → 6,89 → 8,84 | năm 10: 6,82–7,73 · năm 30: 8,5–9,7 (còn 22–31 người) | Tăng ≥ 1 sau 10 năm: 1 / 4 làng đạt; tạm để, chờ `155` R1, `177` |
| Nấc TB cả thế giới | như trên | 4,68 (năm 30) | 3,99–4,43 | Người mới sinh thay người chết |
| Thế lực chạm trần ngân khố | như trên | 40 % | 37–39 % | ≤ 30 %, chờ `179` KT1 |
| Tiền gửi năm 30 / năm 10 | như trên | ×4,9 | ×4,5–6,1 (số tuyệt đối năm 30 thấp hơn 8–33 %) | ≤ 1,5, chờ `155` R2, `179` |
| Dân tổng / an ninh / chênh giá | như trên | +52 % / 72 / 2 | +51–55 % / 71–75 / 1,67–2 | Trong ngưỡng |
| Số chết 5 năm, bản đầy đủ làng 12 | `ca.js do '' 12 5` | 155 | **249** | Bị giết do thù 32 → 73; chết vì thương nặng không chữa 38 → 76; các nguyên nhân khác gần như cũ |
| Nấc TB 5 năm, bản đầy đủ | như trên | 5,99 | 5,54 | Số «tắt kinh tế» 6,40 và 104 người chết cũng đo lúc có lỗi: **không còn so được**, phần trăm chậm của K1–K3 phải đo lại cả hai vế |
| W3a: NPC bị quay lại | như trên | 13 % | 15 % | < 20 %, đạt |
| Truy sát, 30 người ghét người chơi, 10 năm | `do_nguoi_choi.js ?dd=1 <0–3> 10 thu` | **0 đợt** | 19–29 đợt (≈ 2–3 mỗi năm), chuỗi tối đa 3 đợt | Kiểu: đợt 1–2 chủ yếu chặn đường, đợt 3 vu oan 20 / 21 |
| Truy sát khi không gây sự, 10 năm | như trên, `yen`, làng 0 và 1 | 0 đợt | 6 và 12 đợt | Đo trước khi sửa dòng leo thang |
| Thù với người chơi phai (sửa 2026-12-23) | như trên, kiểu `thu` | Trước khi cho phai: sau 10 năm vẫn thù ≥ 20 | Thù 60 xuống dưới 20 trong khoảng 2 năm, hết sau 2 năm rưỡi | Phai 2 / tháng như giữa NPC; huyết thù 45 không phai |
| Truy sát, 30 người ghét, 10 năm, sau khi thù phai | như trên, làng 0–3 | 19 / 28 / 24 / 22 đợt | **7 / 17 / 15 / 17 đợt**, người chơi chết 0 | Dùng dòng này thay dòng 19–29 đợt ở trên |

## Số đo cũ
Các dòng 2026-12-22 về nấc, số chết, tiền gửi, trần ngân khố, W3a và tần suất truy sát đã thay bằng mốc trên. Trận đánh, cổng, giam, nợ máu không đổi.

| Ngày | Đo gì | Cách đo | Số | Đích / ghi chú | Trạng thái |
|---|---|---|---|---|---|
| 2026-12-22 | Nấc NPC có từ đầu ván | `do_the_gioi.js 30 ?dd=1 0` | 6,42 → 6,89 (10 năm) → 8,84 (30 năm); nấc cao nhất cả thế giới 11–12, P90 đứng ở 10 | `150` §1 (NPC vẫn tiến); `160`, `172`, `177` dựa vào tốc độ này | **Tạm để** (người dùng: chờ áp thế lực, tài nguyên mới) |
| 2026-12-22 | Nấc TB NPC 5 năm, bật / tắt kinh tế | `ca.js do <...> 12 5`, bản đầy đủ | tắt cả 6,40 · K1+K2 6,02 · K1+K2+K3 5,99 · K3 + tắt W3a 5,88 | `150` §4: chậm tối đa 25 % so với tắt cả (đang 6,4 %) | Ghi lại; đo 20 năm chưa làm |
| 2026-12-22 | Số chết 5 năm | như trên | tắt cả 104 · K1+K2 151 · K1+K2+K3 155 | K1/K2 cũ ghi chết nhiều hơn khoảng 40 % khi bật | Ghi lại |
| 2026-12-22 | Thế lực chạm trần ngân khố | `do_the_gioi.js 30 ?dd=1 0` | 40 % thời gian (23–27 trên 53 thế lực từ năm 5) | `179` §8: ≤ 30 %; bảng cân hàng `179` sẽ sửa | Chờ `179` KT1 |
| 2026-12-22 | Tiền gửi tiền trang | như trên | năm 10: 765 nghìn; năm 30: 3,74 triệu (×4,9) | `150` K2 «đi ngang sau năm 10» | Chưa đạt (đã biết từ `150`) |
| 2026-12-22 | Dân tổng bản thử | như trên | 11.874 (năm 1) → 18.067 (năm 30), +52 % | Ngưỡng tạm 0,7–1,6 | Ghi lại |
| 2026-12-22 | Chênh giá giữa các nút | như trên | trung vị 1,22–1,29 tới năm 20, lên 2 từ năm 25 | `179` §8: 1,2–2 cho món thiếu | Ghi lại |
| 2026-12-22 | W3a: NPC bị quay lại ở trạm | `ca.js do`, bản đầy đủ 5 năm | 13 % (tắt kinh tế: 8 %) | `152` W3a: < 20 % | Đạt |
| 2026-12-22 | Hiệu năng một năm bản đầy đủ (làng 12) | `/tmp` đo tay, chạy song song | tắt K3 9,2 s · bật K3 10,8 s (thêm khoảng 17 %, sau sửa `NHQ.timHoc`; trước sửa thêm 35–50 %) | `150` K3 #10: «không chậm rõ» | Còn chậm thêm 17 % |
| 2026-12-22 | Hiệu năng bản thử | `do_the_gioi.js 30` | khoảng 3 s / năm (30 năm 98 s) | — | Ghi lại |
| 2026-12-22 | Thắng trận trong sự kiện | `ca.js su_kien ?dd=1 0 dau 0 340 <nấc>` (340 sự kiện; chỉ số gốc đầy ngưỡng, chưa học võ công) | nấc 4: 16 / 160 (10 %) · nấc 8: 42 / 160 (26 %) · nấc 12: 99 / 160 (62 %); bản đầy đủ nấc 8: 78 / 314 (25 %); nhân vật mới (80 % ngưỡng, nấc 2) 0 / 160 | Địch = min(nấc trên của sự kiện, nấc mình + 2) × độ khó. Chưa có đích chốt | Ghi lại, cần bàn |
| 2026-12-22 | Thắng theo chênh nấc (tay không, vừa) | `ca.js chien ?dd=1 0 <nấc>`, 30 trận mỗi ô | nấc 6: địch 3 → 100 %, 5 → 100 %, 6 → 0 %, 7 → 0 %; nấc 9: 8 → 100 %, 9 → 7 %; nấc 12: 12 → 100 %, 13 → 0 % | Gần như vách đá: chênh 1 nấc là thắng / thua chắc. `chien_dac_ta` §1: không đặt tỉ lệ thắng cứng | Ghi lại, cần bàn |
| 2026-12-22 | Công pháp tốn Thế có ra chiêu không | như trên, học tầng 1 | 20 trận cùng nấc, học tầng 1: tốn 27 % (nấc 9) ra ở 0/20 trận · 26 % (nấc 6) 4/20 · 18 % (nấc 12) 3/20 · 11 % (nấc 15) 19/20 | Đánh thường kéo Thế xuống, chiêu cần Thế ≥ 30 % + giá | Cần bàn (cơ chế) |
| 2026-12-22 | Lẻn qua cổng khi ẩn thân | `ca.js cong`, 12 ngày khác nhau | bản thử: hiện 25 %, qua 3 / 12 · bản đầy đủ: hiện 30 %, qua 4 / 12 | Khớp tỉ lệ hiện | Đạt |
| 2026-12-22 | Truy sát: kiểu theo tính cách × mức thù | `ca.js ts_tl` + đo tay, 10–15 lần mỗi ô, kẻ đứng sau đủ bạc thuê | **Sau khi chỉnh (người dùng: «chỉnh luôn»):** thù sâu: tà ác / tàn bạo → thích khách, âm hiểm → bỏ độc, tham + đang thèm của người chơi → cướp (không thèm thì chặn đường hoặc thích khách); thù vừa: chặn đường, vu oan, bảo kê; hiếu thắng → chặn đường. Đợt 3 (leo thang) gần như luôn vu oan, vì tiền thuê ×3. Trước khi chỉnh: chỉ thích khách, cướp 0, bỏ độc 0 | Đầu `truy_sat.js` (luật cũ theo tag) | Đã chỉnh (số tạm): mỗi kiểu một `giamTag`, giết nặng lương tâm hơn cướp; `cn_danh_muc.js` ts_* |
| 2026-12-22 | Bị giam một tháng (người chơi) | `ca.js cong`, thua ở cổng quan, nấc 2 | trước sửa: bản thử 10 lần có người tìm tới, 8 trận, chết; bản đầy đủ 21 lần, 2 trận. Sau khi thêm trạng thái giam: 0 lần, 0 trận | Không ai tìm tới trong lúc giam (người dùng chốt) | Đã làm |
| 2026-12-22 | Nợ máu với thế lực: tiền đền | `ca.js ts_tl`, nợ 3 | 1.665 bạc (người chơi nấc 2), người tới sau 3 tháng | `TLT.CF.ncGia` | Ghi lại |

**Lưu ý 2026-12-23:** mọi số đo bằng Node trước bước 1.3 thiếu phần đăng ký ở `DOMContentLoaded` (NPC mua vật, thuê phòng tu, luyện chỉ số), nên tốc độ tu và tiền dư NPC lệch so với trò chơi thật. Đo lại trước khi dùng làm mốc cho bước 2.1.

## Đo lại sau đợt 3 (2026-12-23, mã `ac3f73f`, trước 3.10 và 6.2)
Lệnh: `node tools/test/do_the_gioi.js 30 '?dd=1' <0–3>`, bốn làng, không lỗi JS.

| Số | Trước (sau đợt 1) | Sau đợt 3 | Đọc |
|---|---|---|---|
| Người sống | 156 | 201 | Thêm người đứng đầu, cán bộ (3.7) |
| Chết cộng dồn năm 5 / 10 / 30 | 79–88 / 145–163 / 339–398 | 75–91 / 140–172 / 331–437 | Tính trên đầu người giảm: 30 năm từ 2,2–2,6 xuống 1,6–2,2 lần số dân |
| Nấc trung bình năm 5 / 10 / 30 | – / – / 3,99–4,43 | 7,5–7,8 / 7,9–8,4 / 9,2–9,8 | Cột «trước» đo thiếu (xem mục «Vì sao nấc NPC cao» bên dưới): **không so được** |
| Nấc cao: 10 % trên / cao nhất, năm 30 | – | 14–15 / 18 | Người đứng đầu khởi đầu đã tới 18 |
| An ninh năm 30 | – | 69–74 | |
| Tiền gửi năm 30 | – | 1,7–2,1 triệu | Tăng gần 20 lần từ năm 5: bạc đọng ở tiền trang |

## Vì sao nấc NPC cao (2026-12-24)
Đo lại cùng một lệnh (`do_the_gioi.js 10 '?dd=1' 0`, một làng, 10 năm) trên nhiều mốc mã:

| Mốc | Nấc TB năm 0 / 10 | Tiền gửi năm 10 | Đọc |
|---|---|---|---|
| Trước 1.3 (`51bf699`), bộ nạp cũ | 6,42 / 4,30 | 157 nghìn | Công cụ đo bỏ qua `DOMContentLoaded`: NPC không ăn vật tu hành |
| Cùng mã, bộ nạp đúng | 6,42 / 6,91 | 64 nghìn | Game thật vốn đã như vậy |
| Sau 1.3 (`3386b5e`), bộ nạp cũ / đúng | 6,42 / 4,29 · 6,69 | 126 / 35 nghìn | Luật 1.3 gần như không đổi nấc |
| Trước 3.7 (`294881c`) | 6,64 / 7,57 | 41 nghìn | |
| Sau 3.7 (`a3830bd`) | 8,30 / 8,18 | 232 nghìn | 50 người đứng đầu, cán bộ nấc cao: nấc khởi đầu +1,7, tiền gửi khoảng ×5,7 |
| Hiện tại (`aa1fc5f`) | 8,30 / 8,06 | 269 nghìn | |

Tắt từng đường ở mã hiện tại, nấc tăng thêm của **cùng những người còn sống** sau 10 năm: đủ cả +1,74 · tắt ăn vật tu hành (`th_an_vat`) **+0,66** · tắt thuê phòng tu +1,72 · tắt cách tu +1,84 · tắt món ngộ +1,92 · tắt tẩy cốt +2,04 · tắt ăn vật ngộ +1,74 (không đổi gì). Theo nấc đầu: nấc 1–4 tăng 4,6, nấc 5–7 tăng 2,8, nấc 8–10 tăng 1,5, nấc 11 trở lên tăng 0,3.
Chưa đo lại: 30 năm, làng 1–3, bản đầy đủ.
