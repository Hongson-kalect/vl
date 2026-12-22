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
