# 140 — Rà soát và kế hoạch phần Tu luyện (2026-12-20)

> **[ĐỀ XUẤT, chờ người dùng duyệt]** Người dùng chốt: tu luyện tách khỏi chiến đấu và làm trước; trận đi theo hướng map 3D (giao thủ, chiêu, đòn xanh / vàng, gắn hiệu ứng vào kĩ năng, vận hành gần Quỷ Cốc Bát Hoang); được chốt nguồn trước hoặc để full tài nguyên, phân bổ và giá để phần thế giới.

## 1. Đang có gì

| Mảng | Thiết kế | Dữ liệu / code | Tình trạng |
|---|---|---|---|
| Cảnh giới | `105`; `du_lieu/canh_gioi.json` (19 nấc, 7 đại) | `he/chi_so.js` (ngưỡng ×1,10 tiểu, ×1,25 đại; hệ số theo `NV.boi`) | chạy, số tạm |
| Đột phá | `105` §5, `129` | `he/dot_pha.js`, `he/binh_canh.js`, `he/tu_tim.js` | chạy |
| Công pháp (tâm pháp, kĩ năng, võ kĩ) | `25`, `27` | 488 mục (188 kĩ năng (dữ liệu ghi `cong_phap`), 159 võ kĩ, 141 tâm pháp; 5 phẩm); `he/ky_nang.js` | chạy |
| Hiệu ứng | `25` §6 | 11 trạng thái xấu trong dữ liệu; `he/chien.js` | chỉ dùng cho trận tự động |
| Trận tự động (NPC, người chơi trong demo) | `96`, `105` §2–4 | `he/chien.js` (5 ô chiêu, Thế, kình khắc) | chạy |
| Trận 3D | `107`, `122` | `thu_tran_3d/dau.html` + `xuong2n/` (giao thủ, gạt, đòn xanh / vàng, 8 binh khí) | bản thử, chưa thấy chỗ nối với kĩ năng và chỉ số của demo |
| Đan | `34`, `130`, `134` | `he/dan.js`, `he/dan2.js`; 87 công thức | đợt 1–2 xong, đợt 3 chưa |
| Binh khí, trang bị | `105` §3, `39`, `95` | `he/che_tac.js`, `he/hanh_trang.js` | chạy phần cơ bản |
| Vật phẩm tiến trình | `32` | `du_lieu/vat_pham_tien_trinh.json` (30 vật) | có dữ liệu |
| Nghề, nguyên liệu | `127`, `81` | `he/nghe_phu.js`; 156 nguyên liệu | chạy |

## 2. Chỗ vênh, chỗ trống

1. **Hai trận khác nhau.** Trận tự động đọc 488 kĩ năng, trận 3D dùng bộ chiêu riêng. (Chốt §5: NPC đọc chỉ số, nối hiệu ứng để phần chiến đấu.)
2. **Ngũ hành đã có.** Tâm pháp và kĩ năng đã mang hành, có sinh khắc bộ chính / bộ phụ (`128` phụ lục AB–AC). Võ kĩ chưa có hành; nguyên liệu vẫn ghi nguyên tố phụ rồi quy về ngũ hành. Kình tính (cương / nhu / âm / dương) đang chạy song song.
3. **159 mục chưa có kình tính.**
4. **Đan trong trận.** `34` chốt chỉ hồi HP; chốt §5 thay chốt này.
5. **Hệ số cảnh giới.** `canh_gioi.json` ghi 1× → 100.000×; code tính qua `NV.boi`. Chưa đối chiếu.
6. **Phòng cụ, trang sức** chưa có danh sách và hiệu ứng.

## 3. Nguyên tắc cho cả phần

- Một bộ từ khóa tác dụng dùng chung cho công pháp, đan, binh khí, trang bị. Phần này chỉ làm tác dụng cho tu luyện; hiệu ứng chiêu thức mô tả ở phần Chiến đấu.
- NPC đánh nhau: đọc chỉ số ra kết quả; trận quan trọng mới mô phỏng.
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
| **T3. Tác dụng tu luyện** | Khuôn tác dụng (§6) cho công pháp, đan, binh khí, trang bị | Danh mục từ khóa | Đan và bị động đang có viết lại được bằng từ khóa |
| **T4. Công pháp** | Học, thuần thục, lên tầng, thức hải, ngũ hành, vai trò trong đột phá; chiêu và hiệu ứng chiêu để phần Chiến đấu | Dữ liệu mới + script chuyển | Mọi mục có loại, hành, tác dụng tu luyện, loại nguồn |
| **T5. Vật phẩm** | Binh khí (8 loại), phòng cụ, trang sức, đan theo dải, vật đột phá, công thức chế | Danh sách chốt | Mỗi vật có phẩm, dải, hiệu ứng, loại nguồn |
| **T6. Lát mỏng** | Nấc 1–7: vài tâm pháp, kĩ năng, võ kĩ, đan, binh khí, vật đột phá | Tu từ đầu tới hết Nội Tức | Người dùng chơi thử và duyệt |
| **T7. Đổ danh sách đầy** | Nấc 8–19 theo khuôn đã duyệt | Đủ nội dung | Script kiểm: không trống, không trùng, không lệch khung T1 |
| **T8. Scale tạm, đo** | Chạy NPC dài hạn, DOL | Bảng số tạm | Phân bố nấc hợp lý, không ai bỏ xa bất thường |

Thứ tự bắt buộc: T0 → T1 → T3 → T4 → T5 → T6 → T7 → T8. T2 làm song song được với T3.

**Ngoài phần này:** AI đối thủ, thao tác, camera, hoạt ảnh (mục Chiến đấu); nơi mọc, ai bán, giá (mục Thế giới); cân bằng tinh.

## 5. Đã chốt (người dùng 2026-12-20)

1. **Thế giữ.**
2. **Trận NPC** đọc chỉ số ra kết quả; trận quan trọng mới mô phỏng.
3. **Ngũ hành** (các nguyên tố khác thêm sau).
4. **Đan** có nhiều kiểu (§6.1).
5. **Chiêu thức và hiệu ứng chiêu** mô tả sau ở phần Chiến đấu; giờ chỉ làm tác dụng cho tu luyện.

## 6. Phân tích tác dụng cho tu luyện

### 6.1 Đan (theo ý người dùng)

| Kiểu | Cách chạy | Ví dụ từ đan đang có |
|---|---|---|
| **Uống trong trận** | Tăng hoặc hồi chỉ số trong n giây. Có thể kèm cái giá: tốn chỉ số khác, mất Thế, không dùng được chiêu trong lúc uống. Có thể tạo Thế ảo; bị đánh vỡ Thế ảo thì ngắt, như dùng kĩ năng | hồi phục, Bạo Khí |
| **Theo giờ tâm lực** | Hiệu lực trong n giờ tâm lực tiêu kế tiếp; giao chiến, đột phá trong khoảng đó được hưởng | tăng công, tăng thủ, hồi nội công, Liễm Tức, Dịch Dung, trợ đột phá, Ngộ Đạo, tích cốc, tăng tu vi |
| **Dùng một lần** | Hiệu quả ngay, thường tăng chỉ số; có ngưỡng dưới và ngưỡng trên, dùng nhiều giảm dần | bồi chỉ số, giải độc, chỉ huyết, Thông Mạch, Tán Sát, Tĩnh Tâm, Đề Thần |
| **Ném** | Như một kĩ năng | Độc Phấn, Bạo Đan, Mê Hồn |

Khuôn một viên đan: `kiểu · dải · phẩm · hành · tác dụng[] · cái giá[] · thời lượng · ngưỡng dưới / trên · giảm dần · loại nguồn`.

Với NPC: đan trong trận và đan theo giờ đều quy thành cộng chỉ số cho trận hoặc lần đột phá trong tháng đó.

**Chốt (người dùng duyệt 2026-12-20):** giờ tâm lực chưa tiêu hết thì thuốc hết hiệu lực khi sang tháng; giữ kháng đan và liều hại của `130`, "giảm dần" tính riêng từng loại đan.

Truy Tung Hương là công cụ tra người, không thuộc bốn kiểu trên; để thành vật dụng.

### 6.2 Công pháp (chốt người dùng 2026-12-20 về cách gọi)

**Công pháp** là tên chung của ba loại:

| Loại | Trong trận | Trong dữ liệu hiện tại |
|---|---|---|
| **Tâm pháp** | vẫn buff chỉ số; vài bộ có kĩ năng trong trận, chủ yếu buff tức thời | `tam_phap` (141) |
| **Kĩ năng** | đòn gán phím, thường rất mạnh, nhiều đòn xanh, có thể đòn vàng | `cong_phap` (188) — Claude hiểu là loại này |
| **Võ kĩ** | đánh thường bằng 2 chuột; thứ tự bấm tạo combo; cuối combo đôi khi có đòn xanh / vàng | `vo_ki` (159) |

Tác dụng cho tu luyện nằm chủ yếu ở **tâm pháp**:

| Từ khóa | Nghĩa | Hiện trạng |
|---|---|---|
| Bị động chỉ số | cộng công, thủ, khí huyết, nội công, thức hải, tốc, né, hội tâm, xuyên giáp | có |
| Tốc độ tu | nhanh chậm khi tích tu vi, theo bộ chính + phụ, sinh khắc | có |
| Trần chỉ số | nâng ngưỡng tối đa của một chỉ số | chưa |
| Hồi phục | nội lực, thương, tâm lực | chưa đủ |
| Đột phá | tăng tỉ lệ, đáp ứng điều kiện, nhẹ hậu quả khi hỏng | một phần |
| Hợp nơi tu | linh khí hành của nơi ở, động phủ hợp hay khắc | một phần (`hap_thu`) |
| Tâm cảnh | đạo tâm, tâm ma, sát khí | chưa |
| Năng lực ngoài trận | ẩn khí tức, nhìn thấu cảnh giới, kháng độc | chưa (`128` AB để lại) |

**Kĩ năng và võ kĩ:** không thêm tác dụng tu luyện mới. Bị động đang có giữ nguyên; độ thuần thục vẫn tính vào điều kiện đột phá (đề xuất của Claude).
