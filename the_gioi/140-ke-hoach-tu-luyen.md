# 140 — Rà soát và kế hoạch phần Tu luyện (2026-12-20)

> **[ĐỀ XUẤT, chờ người dùng duyệt]** Người dùng chốt: tu luyện tách khỏi chiến đấu và làm trước; trận đi theo hướng map 3D (giao thủ, chiêu, đòn xanh / vàng, gắn hiệu ứng vào kĩ năng, vận hành gần Quỷ Cốc Bát Hoang); được chốt nguồn trước hoặc để full tài nguyên, phân bổ và giá để phần thế giới.

## 1. Đang có gì

| Mảng | Thiết kế | Dữ liệu / code | Tình trạng |
|---|---|---|---|
| Cảnh giới | `105`; `du_lieu/canh_gioi.json` (19 nấc, 7 đại) | `he/chi_so.js` (ngưỡng ×1,10 tiểu, ×1,25 đại; hệ số theo `NV.boi`) | chạy, số tạm |
| Đột phá | `105` §5, `129` | `he/dot_pha.js`, `he/binh_canh.js`, `he/tu_tim.js` | chạy |
| Công pháp / tâm pháp / võ kĩ | `25`, `27` | 488 mục (188 công pháp, 159 võ kĩ, 141 tâm pháp; 5 phẩm); `he/ky_nang.js` | chạy |
| Hiệu ứng | `25` §6 | 11 trạng thái xấu trong dữ liệu; `he/chien.js` | chỉ dùng cho trận tự động |
| Trận tự động (NPC, người chơi trong demo) | `96`, `105` §2–4 | `he/chien.js` (5 ô chiêu, Thế, kình khắc) | chạy |
| Trận 3D | `107`, `122` | `thu_tran_3d/dau.html` + `xuong2n/` (giao thủ, gạt, đòn xanh / vàng, 8 binh khí) | bản thử, chưa thấy chỗ nối với kĩ năng và chỉ số của demo |
| Đan | `34`, `130`, `134` | `he/dan.js`, `he/dan2.js`; 87 công thức | đợt 1–2 xong, đợt 3 chưa |
| Binh khí, trang bị | `105` §3, `39`, `95` | `he/che_tac.js`, `he/hanh_trang.js` | chạy phần cơ bản |
| Vật phẩm tiến trình | `32` | `du_lieu/vat_pham_tien_trinh.json` (30 vật) | có dữ liệu |
| Nghề, nguyên liệu | `127`, `81` | `he/nghe_phu.js`; 156 nguyên liệu | chạy |

## 2. Chỗ vênh, chỗ trống

1. **Hai trận khác nhau.** Trận tự động đọc 488 kĩ năng, trận 3D dùng bộ chiêu riêng. Không nối thì hiệu ứng kĩ năng phải làm hai lần.
2. **Thế.** `122` (13/12) từng đề xuất bỏ Thế ở trận tự điều khiển (chưa chốt); các mục sau đó (15/12) và trận tự động vẫn dùng Thế.
3. **Nguyên tố.** `105` chốt bỏ (thay bằng kình tính) nhưng dữ liệu còn trường nguyên tố, và tư chất nguyên tố còn làm điều kiện học (`105` §9d). Chưa chốt tư chất thay thế.
4. **159 mục chưa có kình tính.**
5. **Đan trong trận.** `34` chốt chỉ đan hồi HP; `134` đề xuất Bạo Khí Đan uống trước trận (chưa chốt).
6. **Hệ số cảnh giới.** `canh_gioi.json` ghi 1× → 100.000×; code tính qua `NV.boi`. Chưa đối chiếu hai bảng.
7. **Phòng cụ, trang sức** chưa có danh sách và hiệu ứng.

## 3. Nguyên tắc cho cả phần

- Một bộ từ khóa hiệu ứng dùng chung cho kĩ năng, đan, binh khí, trang bị; trận 3D và trận tự động cùng đọc.
- Dữ liệu trước, code đọc dữ liệu; không viết công thức riêng cho từng kĩ năng.
- Mỗi vật ghi **loại nguồn** (mua, chế, hái, săn, cơ duyên, thế lực truyền); chưa ghi nơi và giá.
- Công tắc **full tài nguyên** để thử; không đụng ván thường.
- Số đều tạm, gom một chỗ. Mỗi bước có cách đo.

## 4. Các bước

| Bước | Làm | Ra được | Xong khi |
|---|---|---|---|
| **T0. Chốt nền** | Trả lời §5; đối chiếu hệ số cảnh giới; liệt kê luật trận 3D đang chạy thành một trang | Một trang luật gốc | Không còn hai chốt trái nhau |
| **T1. Khung sức mạnh** | Bảng theo nấc: chỉ số, máu, sát thương, nội lực, Thế; chênh bao nhiêu nấc thì gần như chắc thắng; phẩm công pháp và binh khí đáng mấy nấc | Một bảng nguồn + script đo | Đo trận tự động đúng đích thắng / thua ở mọi dải |
| **T2. Lên cảnh giới** | Tích lũy, bình cảnh, điều kiện đại đột phá, thất bại, đan và vật hỗ trợ, ảnh hưởng tư chất / ngộ; NPC cùng luật | Bảng điều kiện 19 nấc, mỗi vật đột phá có loại nguồn | Full tài nguyên đi được nấc 1 → 19; đo tốc độ NPC giỏi / thường / người chơi kém |
| **T3. Bộ hiệu ứng** | Khuôn: khi nào kích, tác động gì, mạnh bao nhiêu, kéo dài, cộng dồn; thuộc tính chiêu (xanh / vàng, ngắt, tầm, giáp chiêu) | Danh mục từ khóa (khoảng 30–40) | 11 trạng thái cũ và chiêu 3D đang có đều viết lại được bằng từ khóa |
| **T4. Công pháp, tâm pháp, võ kĩ** | Lược đồ mới; học, thuần thục, lên tầng, thức hải; chiêu 3D ghép từ đòn đơn; chuyển 488 mục sang từ khóa | Dữ liệu mới + script chuyển | Mọi mục đọc được, không mục nào thiếu kình / loại / hiệu ứng |
| **T5. Vật phẩm** | Binh khí (8 loại), phòng cụ, trang sức, đan theo dải, vật đột phá, công thức chế | Danh sách chốt | Mỗi vật có phẩm, dải, hiệu ứng, loại nguồn |
| **T6. Lát mỏng** | Nấc 1–7: vài công pháp mỗi binh khí, đan và vũ khí tương ứng, nối vào trận 3D và trận tự động | Chơi được từ đầu tới hết Nội Tức | Người dùng đánh thử và duyệt cảm giác |
| **T7. Đổ danh sách đầy** | Nấc 8–19 theo khuôn đã duyệt | Đủ nội dung | Script kiểm: không trống, không trùng, không lệch khung T1 |
| **T8. Scale tạm, đo** | Chạy NPC dài hạn, DOL | Bảng số tạm | Phân bố nấc hợp lý, không ai bỏ xa bất thường |

Thứ tự bắt buộc: T0 → T1 → T3 → T4 → T5 → T6 → T7 → T8. T2 làm song song được với T3.

**Ngoài phần này:** AI đối thủ, thao tác, camera, hoạt ảnh (mục Chiến đấu); nơi mọc, ai bán, giá (mục Thế giới); cân bằng tinh.

## 5. Cần người dùng chốt ở T0

1. **Thế:** giữ ở trận 3D như bản thử mới nhất (đề xuất), hay bỏ?
2. **Một dữ liệu cho hai trận:** trận tự động NPC cũng đọc đúng bộ hiệu ứng của trận 3D (đề xuất: có)?
3. **Nguyên tố:** bỏ hẳn, điều kiện học đổi sang tư chất binh khí + chỉ số gốc (đề xuất)?
4. **Đan trong trận:** giữ chỉ hồi HP, đan tăng sức uống trước trận (đề xuất)?
