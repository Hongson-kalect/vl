# Kế hoạch: mở khoá theo đại cảnh giới (2026-11-25, chưa code)

Nguồn thiết kế: `DATA_HE.dai_canh_gioi` (từ the_gioi, cột thanh mới / chỉ số mới / ô trang bị / công pháp–tâm pháp) và `DATA_HE.mo_khoa` (thanh tài nguyên, chỉ số, phẩm vũ khí, truyền kình, mở bản đồ, mức mô phỏng).
Hiện demo: **chưa áp dụng gì**, chỉ dùng tên cảnh giới. Ý người dùng: **mỗi đại cảnh giới mở thêm ô hoặc một hệ thống kĩ năng mới**, không chỉ Nội Tức.

## 1. Trả lời nhanh: thiết kế đang ghi gì

**Hóa Kình — "Thế":** *Thanh Kình Lực / Thế Trận*. Trong trận tích điểm Thế; đủ Thế thì (a) tung **tuyệt kỹ** hoặc (b) **hoá giải** một đòn của địch. Đi kèm chỉ số **Hoá Giải / Phản Chấn** (tỉ lệ triệt tiêu sát thương và phản đòn) và **Xuyên Thấu Nội Tạng** (ám kình bỏ qua giáp). Hệ thống mới: **Dung hợp võ học** (rút tinh hoa 3–4 bộ để tự sáng tạo bộ riêng, có ô riêng "Võ học tự sáng tạo").

**Đại Tông Sư — 2 chỉ số:**
- **Võ Ý:** sát thương tinh thần, xuyên phòng ngự tuyệt đối; đi với thanh **Võ Ý / Uy Áp**: đầu trận so Võ Ý, bên vượt trội làm đối thủ giảm toàn bộ chỉ số và có thể mất lượt.
- **Cảm Thiên:** miễn nhiễm đánh lén, bóng tối, sương mù. (Thêm **Ẩn Khí**: giấu cảnh giới thật; bảng mo_khoa còn ghi **Thọ nguyên +200 năm**.)
- Hệ thống mới: **Vạn Pháp Quy Tông** (bỏ xung khắc âm/dương và giới hạn ô; chiêu cơ bản cũng hưởng trọn tâm pháp) và ô **Di sản / Kỳ thư** (viết võ học thành bí kíp truyền đời).

**Lệch giữa 2 bảng cần chọn một:** *Uy Áp* — bảng mo_khoa đặt ở **Hóa Kình** ("giảm 20–30% thuộc tính đối thủ dưới cảnh giới"), bảng dai_canh_gioi đặt ở **Đại Tông Sư**. Đề xuất: Uy Áp bị động mở ở Hóa Kình (yếu), thanh Võ Ý so đầu trận ở Đại Tông Sư (mạnh).

## 2. Đề xuất mở khoá từng đại cảnh giới

Nguyên tắc: mỗi đại cảnh giới mở **1 thanh hoặc cơ chế trận** + **ô kĩ năng / hệ thống mới** + **hồi phục tốt hơn**. Thức hải vẫn là sức chứa chung; ô là "chỗ cắm" theo loại.

| Đại cảnh giới (nấc) | Thanh / cơ chế trận | Ô và hệ thống kĩ năng | Hồi phục | Khác |
|---|---|---|---|---|
| **Phàm Phu** (1) | Khí huyết, Thể lực. **Không có nội lực.** | 2 ô **võ kĩ** (quyền cước, binh khí thô). Không công pháp, không tâm pháp. | Chỉ nghỉ ngơi / y quán. | 1 ô ngoại vật. Mô phỏng cấp 1. |
| **Ngoại Luyện** (2–4) | **Ám Thương**: luyện quá sức → giảm tạm KH/thể lực tối đa (gắn với "Luyện tập"). | +1 ô võ kĩ (3). Mở **Ngoại công**: 1 chính + 2 phụ — tâm pháp hệ Vô vai trò thể chất/phòng ngự (Thiết Bố Sam, Dưỡng Sinh…) không tốn nội lực. | + **ô dược dục**: tự hồi khi nghỉ. | Chỉ số **Ngạnh công** (giảm sát thương vật lý), kháng độc/hàn. Mô phỏng cấp 2. |
| **Nội Tức** (5–7) | **Nội lực**: mở thanh; chiêu tốn nội lực mới dùng được trong trận. | Mở **công pháp nguyên tố** (chiêu nội kình) và **1 ô tâm pháp chính** (quyết định thuộc tính chân khí). **Tương sinh / tương khắc** áp dụng từ đây; bộ xung khắc mạnh có rủi ro **tẩu hoả nhập ma**. | Hồi nội lực theo giờ. | 4 ô ngoại vật (đan dược tùy thân). Chỉ số Hồi khí, Kháng nội thương. |
| **Thông Mạch** (8–11) | **Chu Thiên**: hồi KH + nội lực mỗi lượt trong trận. | +2 ô **tâm pháp phụ** (đặt vào mạch đã thông). | **Ngoài bản đồ tự hồi KH/nội lực liên tục khi không bị thương.** | Chỉ số **Linh Giác** (né, bạo kích, phát hiện mai phục, thấy tin ẩn trong mô phỏng). **Tắc nghẽn kinh mạch** khi xung mạch thất bại (gắn P5 đột phá). |
| **Hóa Kình** (12–15) | **Thế**: tích mỗi lượt; đủ thì tuyệt kỹ hoặc hoá giải 1 đòn. **Uy Áp** bị động lên địch thấp cảnh giới hơn. | **Dung hợp võ học** + ô Võ học tự sáng tạo. Chỉ số Hoá giải/Phản chấn, Xuyên thấu nội tạng. | Chu Thiên vẫn hồi **khi chưa trọng thương**. **Bị thương** tự khỏi sau *n* ngày, hoặc **điều tức** *m* giờ. | Không gãy vũ khí. Mô phỏng cấp 5. |
| **Đại Tông Sư** (16–18) | **Võ Ý / Uy Áp**: so đầu trận; vượt trội → địch giảm chỉ số, mất lượt. | **Vạn Pháp Quy Tông** (bỏ xung khắc, nới ô) + ô **Di sản / Kỳ thư**. Chỉ số Võ Ý, Cảm Thiên. | Chu Thiên hồi **khi chưa đại thương**. Bị thương: *a* ngày / điều tức *b* giờ; trọng thương: *x* ngày / điều tức *y* giờ. | Thọ nguyên. |
| **Cực Cảnh** (19) | Thiên Mệnh / Nhân Quả (kết cục). | Hợp nhất mọi công pháp thành Đạo riêng. | — | Ngoài phạm vi demo Đại Dực. |

Số tạm đề xuất (để bạn sửa): Hóa Kình *n* = 3 ngày, *m* = 6 giờ; Đại Tông Sư *a* = 1 ngày, *b* = 2 giờ, *x* = 3 ngày, *y* = 12 giờ.

**"Điều tức"** = hành động mới (giống tu luyện tại chỗ, không cần y quán), chỉ mở từ Hóa Kình.

## 3. Thay đổi ngay theo quyết định của bạn
- **Trưởng thôn:** bỏ tâm pháp khỏi danh sách nhập môn; thay bằng võ kĩ. Tâm pháp ở mọi nơi: **thấy được nhưng không học được** trước Nội Tức (lý do rõ: "cần Nội Tức để vận tâm pháp").
- **Nội lực:** ẩn thanh nội công trước Nội Tức; chiêu có tiêu hao nội lực không dùng được trong trận (chỉ còn đòn thường + võ kĩ tốn thể lực).

## 4. Thứ tự làm (sau khi chốt)
| Bước | Nội dung | Phụ thuộc |
|---|---|---|
| M1 | Khung "mở khoá": `CG.mo(n)` trả về những gì đã mở theo đại cảnh giới; UI Hồ sơ có tab "Cảnh giới" liệt kê đã mở / sắp mở | — |
| M2 | Phàm Phu–Nội Tức: ô võ kĩ / ngoại công / tâm pháp, khoá nội lực, trưởng thôn, tẩu hoả nhập ma | M1 |
| M3 | Thông Mạch: Chu Thiên trong trận + hồi ngoài bản đồ, Linh Giác | M1, P5 (tắc nghẽn kinh mạch) |
| M4 | Hóa Kình: Thế, Uy Áp, điều tức, hồi phục theo bậc thương | M3 |
| M5 | Đại Tông Sư: Võ Ý so đầu trận, Vạn Pháp Quy Tông | M4 |
| M6 | Dung hợp võ học, Di sản / Kỳ thư (hệ thống lớn, có thể để sau demo) | M4 |

Gợi ý: làm **M1–M2 cùng P5** (đột phá thật), vì người chơi sẽ cảm nhận mở khoá đúng lúc đột phá; M3 ngay sau.

## 5. Câu cần bạn chốt
1. **Kĩ năng trước Nội Tức:** dữ liệu hiện tại võ kĩ cũng tốn ít nội công (ví dụ Tam Tài Kiếm Pháp 5 nội công + 3 thể lực). Trước Nội Tức: (a) đổi phần nội công thành thể lực, hay (b) võ kĩ chỉ dùng phần thể lực, bỏ phần nội công?
2. **Công pháp nguyên tố ở Phàm Phu/Ngoại Luyện:** (a) không học được, hay (b) học được nhưng chỉ có bị động, chưa ra chiêu?
3. **Ô kĩ năng có thay thức hải không?** Đề xuất: giữ cả hai (ô giới hạn loại, thức hải giới hạn tổng).
4. **Uy Áp** mở ở Hóa Kình (bị động) và Võ Ý ở Đại Tông Sư như đề xuất?
5. Số *n, m, a, b, x, y* ở bảng trên.
6. **Ngoại Luyện** dùng "ngoại công = tâm pháp Vô hệ thể chất/phòng ngự" như đề xuất, hay cần dữ liệu ngoại công riêng?

## 6. ĐÃ CHỐT (người dùng, 2026-11-25)
1. **Trước Nội Tức không có nội công:** chiêu chỉ tốn thể lực (bỏ phần nội công). Kĩ năng học từ trước mà kéo dài tới Nội Tức thì **lúc vào Nội Tức mới sinh phần nội công** (tiêu hao + hiệu ứng nội kình).
2. **Công pháp nguyên tố trước Nội Tức: không học được.**
3. **Giữ cả ô và thức hải;** tăng số ô, bắt đầu 2–3 ô.
4. Uy Áp bị động ở Hóa Kình, Võ Ý ở Đại Tông Sư.
5. Thời gian hồi phục: theo số tạm ở §2.
6. Ngoại công Ngoại Luyện = tâm pháp hệ Vô thể chất/phòng ngự.
- Trưởng thôn không bán tâm pháp (hoặc thấy nhưng không học được).

## 7. Đề xuất đang chờ chốt
- **Thiếu nội công:** thiết kế cũ (`game/engine.js`) và P4 hiện tại đều là *không đủ thì không ra chiêu, đánh thường*. Đề xuất đổi: **vẫn ra chiêu, uy lực × (nội công có / cần)**, tối thiểu 30%; hiệu ứng phụ (trạng thái xấu) chỉ kích khi đủ.
- **Tuyệt kỹ (Hóa Kình):** mỗi công pháp/võ kĩ khi đạt tầng cao có **chiêu tuyệt kỹ** sinh từ chính nó (hệ số ×2,5, chắc gây trạng thái); chỉ tung được bằng **Thế**. Không cần dữ liệu mới. Tuyệt kỹ riêng (bí truyền) để sau.
- **Thế (Hóa Kình):** tích khi đánh trúng / bị đánh; đầy thì tự chọn: tuyệt kỹ, hoặc giữ để **hoá giải** đòn lớn kế tiếp (triệt tiêu + phản chấn).
- **Võ Ý (Đại Tông Sư):** không phải buff từ Thế. Là **đối chọi đầu trận**: so Võ Ý hai bên; bên thua bị áp chế (giảm chỉ số k lượt, có thể mất lượt đầu). Thêm phần sát thương xuyên phòng ngự tuyệt đối.
- **Cảm Thiên:** miễn phục kích / đánh lén (S._pk), không bị phạt trong bóng tối, sương mù; nhìn thấu NPC ẩn thân.
- **Ẩn Khí:** giấu cảnh giới thật: NPC đánh giá sai thực lực (kẻ "khinh người" gây sự, kẻ địch dám ra tay), Uy Áp tắt khi ẩn.
- **Uy Áp:** cả hai: (a) trong trận giảm chỉ số địch **thấp cảnh giới hơn** (trần ~30%); (b) ngoài trận: địch thấp hơn 2 đại cảnh giới bỏ chạy, NPC e sợ, cộng danh vọng.
- **[CHỐT 2026-11-27, đã làm G5.8 — demo/he/ket_tran.js] Kết trận không lấy mạng:** bỏ công tắc thu liễm. Trận đánh tới khi một bên **gục** (không chết). Sau trận: bên gục chọn trước theo tính cách — **cầu xin / chịu chết / đề nghị trả giá** (bạc, vật phẩm, tin tức, thần phục); rồi bên thắng chọn **kết liễu / tha / nhận giá**. Hệ quả: kết liễu → thù hận thế lực, dấu ấn; tha → ân tình hoặc thù để bụng. Khi người chơi gục: kẻ địch chọn theo tính cách (tha, cướp, bắt, giết → cơ chế thương tích/chết đã có).
