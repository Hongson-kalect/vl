# Số liệu để tinh chỉnh (không phải đúng / sai chức năng)

Theo người dùng 2026-12-22: «còn các con số thì ghi vào 1 phần riêng để đợt tinh chỉnh». Ca test chức năng (`tools/test/kiem_duet.js`, `test_case/*.md`) chỉ báo đúng / sai về hành vi. Mọi con số đo được ghi ở đây, kèm cách đo để đo lại sau khi sửa.

Cách đo: `node tools/test/do_the_gioi.js [năm] [search] [làng]` (bảng nhiều năm, ngưỡng tạm ở `tools/test/nguong.json`) và `node tools/test/ca.js do <search> <làng> <năm>` (nấc TB, số chết, đếm W3a). Chạy trong Node, không trình duyệt: số tuyệt đối có thể khác lần đo trong trình duyệt (cách đếm khác), nên chỉ so bật / tắt cùng cách đo.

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
