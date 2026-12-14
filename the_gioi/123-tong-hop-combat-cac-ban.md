# 123 — Tổng hợp combat: các bản đã làm, đã đề xuất, gợi ý gộp (2026-12-14)

Chi tiết số liệu: `122` (trận tự điều khiển), `96` (engine 5 ô), `107` (trận nền 3D đánh thú), `121 §13` (Thế đỡ máu ở thôn).

## 1. Dòng trận TỰ ĐÁNH (chỉ so chỉ số, người chơi chuẩn bị trước)

| Bản | Là gì | Còn dùng |
|---|---|---|
| T1 | Đánh theo lượt chờ (ATB) trong `demo/he/chien.js` | đã thay |
| T2 «mô hình E» (2026-11-25) | thời gian thực: 1 võ kĩ = đánh thường, công pháp hồi chiêu riêng, tâm pháp tự buff | đã thay một phần |
| T3 «5 ô» (`96`, vào code 2026-12-03) | 5 ô kĩ năng tự quét ưu tiên, nội lực, Thế + Break, ngưỡng an toàn | **đang chạy trong demo** |
| T4 «Thế đỡ máu» (2026-12-13) | Thế chắn trước máu, hết Thế mới tụt máu | **đang chạy ở thôn** (`cf.the_do`) |

## 2. Dòng trận TỰ ĐIỀU KHIỂN

| Bản | Ngày | Cách chơi và luật chính | Vì sao đổi |
|---|---|---|---|
| Đ0 «đánh thú nền 3D» (`107`) | 12-04 | bấm đất / thú để đi và đánh, 5 nút chiêu, tạm dừng, vùng đỏ, đá và đầm; Thế / vỡ Thế | vẫn còn (trang gốc cổng 8813), chưa nối demo |
| Đ1 nhìn ngang, rồi 3D xoay theo cặp đấu | 12-13 | đối kháng 1 đấu 1 | muốn đánh được nhiều người |
| Đ2 nhìn chéo | 12-13 | WASD, chuột trái đánh, phải đỡ, Space né; Thế chắn máu, đỡ đúng lúc | khựng, đơn giản |
| Đ3 «tam giác Naraka» | 12-13 | giữ để tụ lực (xanh) · F phản · đòn thường | đánh nhanh, chém «như chuối» |
| Đ4 «chiêu xanh» | 12-13 | Q E R là đòn xanh, chọn 3 trong 7, nội tại, 3 mức máy | phản đòn để kẻ yếu lật kẻ mạnh |
| Đ5 «giao thủ» | 12-13 | bỏ phản; đỡ lọt 25 / 35 %; cùng đánh thì cả hai mất Thế; giáp khi vận chiêu; tốc độ theo chỉ số; thấy đòn khi nhanh hơn | đỡ quá lợi |
| Đ6 các bản chỉnh đỡ / khựng | 12-13 → 14 | đỡ cũng tụt Thế; người bị đỡ không đánh lại ngay → người đỡ khựng → khựng khi đòn chạm, đang khựng thì được che | tìm cảm giác giao thủ |
| Đ7 «theo phim» | 12-14 | hai chuột (ngang · bổ / đâm), giữ để gồng (vàng, không đỡ được), lùi là đỡ, giao thủ bám nhau, chuỗi 3 nhát | nhát đầu ăn nguyên chuỗi |
| **Đ8 (đang chạy)** | 12-14 | như Đ7; trúng đòn thường: mất máu + Thế, khựng rất ngắn 0,1 s, đánh trả được thành giao thủ; chiêu và gồng mới khựng dài | chờ chơi thử |

## 3. Đã đề xuất, CHƯA làm

| Ý | Tóm tắt | Gợi ý |
|---|---|---|
| Phím xếp hàng chiêu nhiều nấc | E: A1 → A2 → A3 (xanh), A hồi thì B lên thế chỗ | **nên làm**: nhiều chiêu mà không thêm phím |
| Q rẽ nhánh võ kĩ theo nhát | 1 nhát ra thường, 2 ra vàng, 3 ra xanh | **bỏ**: hai chuột đã thay |
| Đòn xanh ở nhát cuối võ kĩ | võ kĩ cao cấp mới có | để dành, làm điểm khác nhau giữa các võ kĩ |
| 5 kiểu chiêu | liên hoàn · hất tung · lướt ra sau lưng · kiếm khí bay · vùng tồn tại | làm dần, sau khi chốt luật |
| Giao thủ kiểu truyền thống (cả hai bật lùi) | đứt chuỗi sau mỗi lần chạm | **bỏ**: không ra cảnh qua lại |
| Gồng giả | gồng để khỏi khựng rồi mới thả | đã có sẵn nhờ gồng chịu đòn trắng |
| Phản đòn cần đủ chỉ số | hoá giải thành một chiêu / tâm pháp | để dành |
| Nộ, tuyệt kỹ (`96`) | thanh riêng cho chiêu lớn | để dành |

## 4. Từng cơ chế: giữ hay bỏ

| Cơ chế | Có ở | Đề nghị | Lý do |
|---|---|---|---|
| Máu + **Thế** (đà giao tranh) + **nội lực** | T3, Đ | **giữ, làm xương sống chung** | chỉ số thể hiện được ở cả tự đánh lẫn tay |
| Thế chắn trước máu | T4, Đ2 | bỏ | đã có đỡ lọt ít máu làm việc đó; hai cách cùng tồn tại dễ rối |
| Giao thủ cùng tụt Thế | Đ5–Đ8 | giữ | phần «đánh qua lại» của lối phim |
| Trúng đòn không khựng dài | Đ8 | giữ | đánh trả được thành giao thủ |
| Khựng khi đỡ (đánh 0,3 / đỡ 0,2) | Đ6–Đ8 | giữ, chỉnh sau | đã đo: đỡ khựng lâu hơn thì người thủ thiệt |
| Khựng ngắn + đứng hình khi trúng | Đ8 | giữ | chỉ để có cảm giác chạm đòn |
| Lùi là đỡ | Đ7 | chờ chơi thử | gọn phím, hợp điện thoại; mất «đứng yên mà thủ» |
| Gồng vàng | Đ7 | giữ | cách khắc người thủ, không cần thêm màu hay phím |
| Chiêu xanh có giáp khi vận | Đ4–Đ8 | giữ | chống ngắt chiêu |
| Tốc độ theo chỉ số, thấy đòn khi nhanh hơn | Đ5–Đ8 | giữ | chênh cảnh giới được «nhìn thấy» |
| Đỡ đúng nhịp, phản đòn, tụ lực kiểu tam giác | Đ2–Đ4 | bỏ | kẻ yếu lật kẻ mạnh, trái ý chỉ số quan trọng |
| Trụ vững của địch | Đ3–Đ7 | bỏ | không còn khoá chết vì không còn khựng dài |
| Ngưỡng an toàn, ưu tiên 5 ô | T3 | giữ ở tự đánh | đó là «tay» của máy khi người chơi không điều khiển |
| Vùng đỏ, đá, đầm, trói, ám khí | Đ0 | để dành cho đánh thú / bí cảnh | địa hình và vật phẩm, ghép sau |

## 5. Gợi ý gộp: một bộ luật, hai cách đánh

- **Chung:** máu, Thế, nội lực; đòn trắng / xanh / vàng; giao thủ; đỡ tụt Thế; tốc độ theo chỉ số.
- **Tự điều khiển (Đ8):** người chơi quyết lúc đánh, đỡ, né, gồng, dùng chiêu.
- **Tự đánh** (người chơi chốt 2026-12-14): ưu tiên **tính thẳng từ chỉ số**, không diễn lại từng đòn; có thể nhân theo độ khó máy, hoặc theo tỉ lệ của người chơi nếu cần. Mô phỏng và NPC cũng vậy.
- **Kĩ năng:** võ kĩ = chuỗi đòn hai chuột (nhịp, tầm, chiêu kết khác nhau); công pháp = phím Q E R, sau thêm xếp hàng nhiều nấc; tâm pháp = bị động.

**Còn phải chốt:** lùi đỡ có thuận tay không · thôn bỏ «Thế chắn máu» để theo luật chung không · 5 ô của tự đánh và 3 phím của đánh tay ghép với nhau thế nào.
