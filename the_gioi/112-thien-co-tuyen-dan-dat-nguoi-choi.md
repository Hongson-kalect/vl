# 112 — Thiên Cơ: tuyến dẫn dắt của riêng người chơi (bản thử Đại Dực)

Ngày 2026-12-04. Code `demo/dd/dan_dat.js`, chỉ `?dd=1`. **Mọi số và lời truyện: tạm, chưa duyệt.**

## Người dùng chốt
- Main story **tách riêng** khỏi đại kiếp (`15`, `16`, `23`; phần thế giới đổi hoãn lại): không đổi thế giới, tách khỏi quan hệ NPC, là sự kiện của người chơi.
- Nhiệm vụ dẫn dắt người chơi mạnh lên / tạo mục tiêu, kích hoạt được ở mọi nơi trong Đại Dực; được sinh nút riêng hoặc dùng nơi ngoại vi sẵn có. Mục đích: người chơi không lạc lõng.

## Đã dựng
- **Bảng mục tiêu** góc phải (thu gọn được; ẩn khi có sự kiện / mở ngăn / bản đồ): việc đang làm, cách làm, tiến độ, nơi gần nhất, nút «Đến đó». Bản đồ khoanh đỏ nơi mục tiêu.
- **Cảnh truyện** = hành động «◆ Thiên Cơ» ở địa điểm ngoại vi sẵn có (chưa sinh nút mới). Chạy bằng engine sự kiện nhưng không tag ký ức, không dấu ấn, không lan tin, không thù hận; bỏ / thua thì làm lại được. Hậu quả chung của trận (thương, đạo tâm) vẫn áp.
- **Rèn luyện** (hiện khi phải chờ cảnh giới): thắng 3 trận / làm 3 việc / tới 2 nơi mới, xoay vòng, thưởng bạc × (nấc − 1).

| Chương | Mở ở nấc | Bước |
|---|---|---|
| 0 Tiếng nói trong sổ | 2 | cảnh đầu → học và vận một võ kĩ → thắng 2 trận → thắng 2 trận ở bãi săn |
| 1 Người rỗng máu | 2 | cảnh xác → đạt nấc 3 → y quán → trận (địch nấc 2) |
| 2 Đường dây ăn mày | 4 | tới một trấn → cảnh ở quán / miếu → làm 3 việc → trận (địch nấc 3) |
| 3 Kinh cổ | 6 | cảnh ở Hạc Tuyền → thắng 3 trận → trận (địch nấc 4) |
| 4 Dực Kinh | 8 | trận ngoại thành Dực Kinh (địch nấc 5); hết phần đã viết |

Địch trận truyện **cố định nấc** (`DT.CF.dich`): nếu tăng theo người chơi thì với một võ kĩ duy nhất, đo 60 trận mỗi ô cho thấy mức «vừa» từ nấc 6 thắng 0%.

## Đã kiểm
- Trình duyệt: ván mới thấy bảng; cảnh đầu chạy bằng «Đến đó»; bước học võ chỉ đúng nhà trưởng thôn ở cả 4 làng, rồi chỉ về nhà để lĩnh hội; thua trận truyện thì quay lại đúng bước; chạy hết 5 chương bằng mã thử (đặt cảnh giới / vị trí bằng tay).
- Sửa kèm: bản đồ nhỏ che nút «Tiếp tục» của hộp sự kiện → ẩn khi đang có sự kiện (`he/suong_mu.js`, cả bản thường).
- Bot: `?dd=1&bot=7` (60 ngày), `?dd=1&bot=23` (90 ngày), bản thường `bot=7` (30 ngày) không lỗi JS. Bot **gần như không đi theo tuyến** (dừng ở chương 0).

## Còn mở
- Chưa ai chơi tay trọn tuyến: nhịp, độ khó, giá thưởng chưa biết. Trận chương 2–4 mới đo với một võ kĩ; ở lần chạy mã, chương 3–4 phải tăng cảnh giới thêm mới thắng.
- Bước «đạt nấc» chỉ chỉ tới Hồ sơ → Cảnh giới; chưa chỉ từng điều kiện đột phá còn thiếu.
- Chương 1 «Bà lang áo trắng», chương 2 «lão chín ngón», chương 3 «tăng quét lá» mượn chất liệu ẩn thế cao nhân của `16` nhưng không phải NPC trong dân số.
- Lỗ hổng bản đồ ở `111` (bậc săn kế, cân bằng làng, vùng săn trống) chưa sửa.
