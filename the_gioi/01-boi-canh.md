# Bối cảnh game — bản sạch (2026-11-19)

> Hợp nhất từ 4 file xlsx trong `co_che_ban_do/` sau khi gộp trùng lặp, thống nhất hệ cảnh giới, rà tên. Mọi con số là **tham khảo, phải test** (dữ liệu ở `du_lieu/*.json` đều có cờ `so_lieu_tham_khao`). Bản đồ chưa phân bố: làm sau khi duyệt phần thế lực.

## 1. Tiền đề

- **Tiền truyện của game tu tiên.** Cơ chế vẫn là võ hiệp (19 nấc); đỉnh cao phàm nhân là *Võ Đạo Cực Cảnh (Phá Toái Hư Không)*. Tu Chân giới thao túng và nuôi nhốt phàm giới; khi tin này lan ra là lúc người chơi bắt đầu (đại kiếp). Xem `15-dai-cuc-dai-kiep.md`.
- **Mô phỏng nhân sinh:** người chơi sống từng ngày (ngủ nghỉ, làm việc, luyện công), có thể **trả Bạc để chạy mô phỏng tương lai** (nhìn trước hệ quả rồi chọn). Bạc vừa là tiền vừa là "năng lượng tiên tri" -> nền kinh tế quyết định độ khó.
- **Yêu thú không hóa hình:** là dị biến huyết nhục của thú thường; không có yêu tộc hình người. (Chủng tộc có tai, sừng, vây… là *chủng tộc người*, không phải yêu thú.)
- **Sức mạnh không tuyến tính:** kỹ thuật, khắc chế, mưu lược, tâm pháp thượng thừa có thể thắng chênh lệch cảnh giới; nhưng quân đội đông vẫn giết được Tông Sư. Không có "siêu nhân vô địch".
- **Thế giới đa cực:** 7 quốc gia cân bằng nhau, mỗi nước 3–4 Đại Tông Sư; không nước nào nuốt được nước khác.

## 2. Hệ cảnh giới (7 đại / 19 nấc) — chốt dùng

| Nấc | Đại cảnh giới | Tiểu cảnh giới | Hệ số cơ bản* | Tỷ lệ chấp* |
|---|---|---|---|---|
| 1 | Phàm Phu | Phàm Phu (Không chia tiểu cảnh) | 1.0x | 1 chấp 1 (Đồng hạng người phàm) |
| 2 | Ngoại Luyện | Luyện Bì (Rèn Da) | 3.0x | 1 chấp 3 - 5 Người phàm |
| 3 | Ngoại Luyện | Luyện Nhục (Rèn Cơ) | 6.0x | 1 chấp 8 - 10 Người phàm / 2 Luyện Bì |
| 4 | Ngoại Luyện | Luyện Cốt (Rèn Xương) | 12.0x | 1 chấp 20 Người phàm / 4 Luyện Nhục |
| 5 | Nội Tức | Cảm Khí | 20.0x | 1 chấp 2 - 3 Luyện Cốt đỉnh phong |
| 6 | Nội Tức | Hành Khí | 35.0x | 1 chấp 3 Cảm Khí / 8 Luyện Cốt |
| 7 | Nội Tức | Tụ Khí | 60.0x | 1 chấp 5 Hành Khí / 30 Ngoại Luyện |
| 8 | Thông Mạch | Thông Chính Kinh | 100.0x | 1 chấp 4 Tụ Khí đỉnh phong |
| 9 | Thông Mạch | Thông Xung - Đới Mạch | 160.0x | 1 chấp 3 Thông Chính Kinh |
| 10 | Thông Mạch | Thông Nhâm - Đốc | 260.0x | 1 chấp 4 Thông Xung-Đới Mạch |
| 11 | Thông Mạch | Thông Kỳ Kinh Bát Mạch | 420.0x | 1 chấp 5 Nhâm-Đốc / 100 Ngoại Luyện |
| 12 | Hóa Kình / Tông Sư | Minh Kình | 700.0x | 1 chấp 4 Thông Bát Mạch sơ nhập |
| 13 | Hóa Kình / Tông Sư | Ám Kình | 1.200x | 1 chấp 3 Minh Kình đỉnh phong |
| 14 | Hóa Kình / Tông Sư | Hóa Kình | 2.000x | 1 chấp 4 Ám Kình / 500 Quân thiết giáp |
| 15 | Hóa Kình / Tông Sư | Tông Sư Viên Mãn | 3.500x | 1 chấp 3 - 4 Hóa Kình / Địch Vạn Quân |
| 16 | Đại Tông Sư | Ngộ Ý | 7.000x | 1 chấp 5 Tông Sư Viên Mãn |
| 17 | Đại Tông Sư | Cảm Thiên | 15.000x | 1 chấp 4 Ngộ Ý đỉnh phong |
| 18 | Đại Tông Sư | Vô Cực | 35.000x | 1 chấp Toàn bộ Tông Sư một triều đại |
| 19 | Võ Đạo Cực Cảnh | Phá Toái Hư Không | 100.000x | Bất khả quy đổi (Thần thoại tối thượng) |

*tham khảo. Cơ chế mở khoá theo đại cảnh giới (thanh trạng thái, chỉ số, ô trang bị, công pháp - tâm pháp): `du_lieu/dai_canh_gioi.json` và `du_lieu/co_che_mo_khoa_chi_tiet.json`.

**Hệ quả với game đang có:** game MVP dùng 14 cảnh giới kiểu phẩm × 3 kỳ (Dân thường … Tiên thiên). Khi chuyển sang 19 nấc phải viết bảng ánh xạ và đổi `engine.js` (xem `04-so-lieu-can-test.md`, mục "Việc kỹ thuật").

## 3. Chủng tộc (5) và cộng đồng văn hoá

| Chủng tộc | Dân số | Thiên phú | Hạn chế |
|---|---|---|---|
| **Nhân Tộc** | 70% Toàn Đại Lục | Ngộ Tính +15%, Khí Cảm +10%, Cân Cốt +0, Linh Giác +0 (Cân bằng nền tảng) | Thể chất sơ sinh yếu ớt; thọ mệnh phàm nhân hữu hạn (dưới 100 tuổi); dễ phát sinh tâm ma, … |
| **Cự Cốt Tộc / Man Tộc** | 12% Toàn Đại Lục | Cân Cốt +35%, Sức Mạnh +30% | Kinh lạc thô cứng bế tắc, cực khó đả thông Nội Tức vi diệu và Kỳ Kinh Bát Mạch; thường dừn… |
| **Linh Nhĩ / Dạ Hành Tộc** | 7% Toàn Đại Lục | Linh Giác +35%, Thân Pháp +25% | Thể phách mỏng manh, huyết khí ít ỏi; khả năng chịu đòn trực diện kém; dễ chấn thương nội … |
| **Hải Du Tộc** | 6% Toàn Đại Lục | Thủy Chiến +50%, Khí Cảm (Thủy/Hàn) +20%, Thân Pháp +15% | Rời xa nguồn nước lâu ngày sẽ khô nứt da thịt, chân khí suy giảm 30%; đại kỵ hỏa kình cực … |
| **Bán Huyết** | 5% Toàn Đại Lục | Khí Cảm +15%, Linh Giác +15%, Bạo Kích +20% | Huyết mạch xung đột nội tại; khi đột phá các nút thắt lớn dễ bị phản phệ đứt đoạn kinh mạc… |

Các cộng đồng người (cùng chủng tộc nhưng khác văn hoá — trục `culture` cho trang phục sau này):

- **Trung Thổ / Giang Nam** — Nhân Tộc
- **Man Tộc Thảo Nguyên** — Nhân Tộc + Cự Cốt Tộc ("Man Tộc" trong bảng quốc gia là cộng đồng người; Cự Cốt Tộc là chủng tộc (hai bảng chưa phân biệt))
- **Tây Cương Sa Mạc** — Nhân Tộc + Bán Huyết
- **Khổ Tu Tuyết Sơn** — Nhân Tộc ("Dị Tộc Băng Nguyên" (15%) chưa có chỉ số riêng: đề xuất bỏ hoặc coi là Nhân Tộc thích nghi lạnh)
- **Miêu Man / Nam Cương** — Linh Nhĩ Tộc + Nhân Tộc ("Bản tộc Miêu Man" là cộng đồng người)
- **Đảo Quốc / Hải Vực** — Hải Du Tộc + Nhân Tộc ("Võ Sĩ Đảo Quốc" là cộng đồng người)

## 4. Bảy quốc gia

| Quốc gia | Kinh đô | Dân số | Thể chế |
|---|---|---|---|
| **Đại Dực Hoàng Triều** | Dực Kinh | ~25 triệu người (Đông nhất lục địa, mật độ rấ… | Quân chủ chuyên chế tập quyền; phân cấp Ngự Sử, Lục Bộ, Huyền Ảnh Vệ; nội cục ngầm tranh quyền giữa Thái Tử, Vương gia và hoạn quan lộ… |
| **Vân Thủy Liên Minh** | Vân Cảng | ~18 triệu người (Mật độ cao dọc sông hồ trù p… | Cộng hòa thương hội & Liên minh 12 Thành bang; Hội Đồng Đại Thương Gia kiểm soát tài chính; cạnh tranh thị phần gay gắt giữa Vạn B… |
| **Thiết Lân Vương Đình** | Long Thành | ~5 triệu người (Mật độ rất thưa thớt, toàn dâ… | Liên minh quân chủ bộ lạc bầu cử (Đại Hãn); Hội đồng Tù trưởng và Lang Đồ Đằng Tế Ty cùng định đoạt; tranh giành quyền kế vị Khả H… |
| **Sa Đà Bát Quốc** | Sa Lạc Thành | ~6 triệu người (Tập trung quanh 8 ốc đảo lớn … | Liên minh 8 Quốc gia Ốc đảo do Sa Hoàng Minh Chủ điều phối; Hội Kỵ Mã Sa Mạc và Đao Khách Độc Hành thao túng ngầm; mâu thuẫn tranh… |
| **Tuyết Sơn Thánh Vực** | Thánh Thành Bạch Đài | ~3 triệu người (Mật độ thưa nhất lục địa) | Thần quyền tự viện Phật giáo & Lạt Ma Mật Tông do Hoạt Phật lãnh đạo tối cao; Viện Tăng Già hiệp thương; nội bộ thanh tịnh tuyệt đ… |
| **Vạn Diệp & Linh Nhĩ Cổ Quốc** | Vạn Độc U Cốc / Thanh Diệp Trại | ~4 triệu người (Phân tán theo hàng trăm bản t… | Liên minh tù trưởng bộ tộc & Vu Sư Độc Môn do Đại Vu Sư và Độc Vương đứng đầu; nội cục phân hóa giữa các bản tộc thân thiện ngoại … |
| **Phù Hải & Thất Tinh Hải Vực** | Bồng Lai Cảng / Hắc Phàm Cảng | ~3.5 triệu người (Rải rác trên hàng ngàn hòn … | Chư hầu Võ sĩ đạo, Đảo chủ lãnh chúa & Liên minh Hải tặc tự trị; Hội nghị Thất Tinh Đảo Chủ cùng định đoạt; nội bộ thường xuyên ph… |

Chi tiết văn hoá - võ học - cân bằng cao tầng - biên giới từng nước: `du_lieu/quoc_gia.json`. Quan hệ 7×7: thù địch Đại Dực–Thiết Lân (Khuyết Môn), giao thương Đại Dực–Vân Thủy–Sa Đà (Con Đường Tơ Lụa), căng thẳng Vân Thủy–Phù Hải (hải lộ), Tuyết Sơn trung lập thần quyền, Vạn Diệp khép kín sau chướng khí.

## 5. Thế lực (phân cấp 5 tầng)

Đã phân tích riêng ở `02-the-luc-phan-cap.md` và `02a-phan-tich-quan-he.md`. Tóm tắt:

- **C0 — Cơ quan thể chế:** 8
- **C1 — Đại tổ chức xuyên quốc:** 12
- **C2 — Đại môn phái / đại thế lực quốc gia:** 20
- **C3 — Thế gia & môn phái bậc trung:** 34
- **C4 — Thế lực địa phương:** 25

Tổng 99 (từ 94 mục gốc trong 5 danh sách chồng chéo; 11 mục gộp, 5 mục tạo thêm từ nút bản đồ, 6 cơ quan thể chế bổ sung cho đủ 7 nước). Thế lực nhận nhiều thù hận nhất: *Thiên Ngoại Lâu* (sát thủ), *Cửu Châu Thương Minh* (tiền), *Trấn Hải Bát Phương Tiêu Cục*.

## 6. Sáu vùng đệm / cấm địa

| Mã | Tên | Vị trí | Cảnh giới khuyến nghị |
|---|---|---|---|
| CĐ-01 | Khuyết Môn Huyết Quan Cổ Chiến Trường | Giáp ranh Đại Dực và Thiết Lân | Thông Mạch (Kỳ Kinh) |
| CĐ-02 | Hắc Thủy Độc Chướng Đầm Lầy | Giáp ranh Vân Thủy và Vạn Diệp | Tông Sư (Ám Kình) |
| CĐ-03 | Tử Vực Bão Cát Vàng Cổ Thành | Giáp ranh Sa Đà và Tuyết Sơn chân núi | Tông Sư (Hóa Kình) |
| CĐ-04 | Vạn Kiếp Tuyệt Bích Hạp Cốc | Giáp ranh Thập Vạn Đại Sơn và Dã Lang Sơn | Tông Sư (Viên Mãn) |
| CĐ-05 | Ma Quỷ Tiêu Thất Tinh Hải Vực | Vùng biển quốc tế Vân Thủy và Phù Hải | Đại Tông Sư (Ngộ Ý) |
| CĐ-06 | Hoàng Tuyền Phong Ma Cổ Mộ | Nằm sâu trong lòng núi Hoàng Long biên giới | Đại Tông Sư (Cảm Thiên) |

## 7. Hung thú (18 loài, 7 bậc)

| Bậc | Loài | Họ | Cảnh giới tương đương |
|---|---|---|---|
| 1 | **Cửu Tiết Thiết Ngô Công** | giap_trung | Cường Cốt Hung Thú (Ngoại Luyện) |
| 1 | **Thiết Bì Hắc Hùng** | hung | Cường Cốt Hung Thú (Ngoại Luyện) |
| 1 | **Thương Ưng Móng Thép** | dieu | Cường Cốt Hung Thú (Ngoại Luyện) |
| 2 | **Xích Viêm Liệp Báo** | bao_ho | Tụ Khí Dị Thú (Nội Tức) |
| 3 | **Băng Tinh Mãng Xà** | xa | Khai Mạch Thú Tinh (Thông Mạch) |
| 3 | **Huyết Bức Vương** | khac | Khai Mạch Thú Tinh (Thông Mạch) |
| 3 | **Hắc Giáp Địa Tích** | giap_trung | Thông Mạch (Kỳ Kinh) |
| 3 | **Kim Điêu Liệp Phong** | dieu | Thông Mạch (Nhâm Đốc) |
| 3 | **U Ảnh Báo Ma** | bao_ho | Thông Mạch (Xung Đới) |
| 4 | **Băng Phách Huyền Hùng** | hung | Tông Sư (Hóa Kình) |
| 4 | **Huyết Chu Độc Tướng** | giap_trung | Tông Sư (Hóa Kình) |
| 4 | **Thiết Lân Cự Tê** | khac | Tông Sư (Minh Kình) |
| 4 | **Xích Lân Cự Mãng** | xa | Tông Sư (Ám Kình) |
| 5 | **Bạch Hổ Thú Vương** | bao_ho | Lĩnh Vực Thú Vương (Đại Tông Sư) |
| 5 | **Bạch Mao Viễn Cổ Viên** | khac | Đại Tông Sư (Cảm Thiên) |
| 5 | **Cự Thể Kình Ngư** | khac | Đại Tông Sư (Ngộ Ý) |
| 5 | **Kim Sí Điêu Hoàng** | dieu | Lĩnh Vực Thú Vương (Đại Tông Sư) |
| 5 | **Viêm Nham Cự Quy** | khac | Đại Tông Sư (Vô Cực) |

(Bậc 0 dã thú thường và bậc 6 Thái Cổ Dị Chủng chưa có loài cụ thể.)

## 8. Nút bản đồ

Tài liệu gốc có 39 nút ngang hàng (4 loại: thành trì, thế gia, sơn môn, căn cứ ngầm/hoang dã). **Chưa phân bố**; lỗi cần sửa khi làm: quốc gia Vạn Diệp (5 nút) không nối vào phần còn lại, 7 kết nối chỉ ghi một chiều, chỉ 5 nút có toạ độ. Gợi ý nút ↔ thế lực nhà ở `02-the-luc-phan-cap.md` (cuối file). Dữ liệu: `du_lieu/nut_ban_do_goc_chua_phan_bo.json`.

## 9. Thù hận, truy sát, độ khó

- Tài liệu có **6 cấp thù hận** (Nghi ngờ → Đối địch → Huyết cừu → Lệnh nã giang hồ → Tuyệt sát → Diệt môn), lực lượng truy sát tăng theo quy mô thế lực, và chi phí mô phỏng tăng theo cấp. Ở cấp cao thế giới trở nên rất khắc nghiệt.
- **Quyết định thiết kế (theo người chơi):** game *chủ ý* áp lực; **không bắt buộc luôn có lối thoát**. Độ khó đến từ **xuất thân + tuỳ chọn độ khó** điều chỉnh các hệ số: tần suất tập kích, sức mạnh đội truy sát, chi phí mô phỏng, tốc độ hồi tin, mức mất khi chết. Đề xuất giữ nguyên tắc *công bằng*: nguy hiểm luôn có dấu hiệu báo trước hoặc có cách đối phó (dù tốn kém), để cái chết giống hậu quả chứ không phải ngẫu nhiên. Các hệ số nên đặt thành một bảng "hồ sơ độ khó" (xem `04-so-lieu-can-test.md`).
- Game dài không phải điều xấu; nhịp tăng cảnh giới và độ dài ván chỉ chốt sau khi chơi thử.

## 10. Mạch căng thẳng có sẵn (nguồn sự kiện)

1. **Khuyết Môn:** Đại Dực ↔ Thiết Lân, chiến sự mùa đông, Thiên Lang Minh nam hạ khi thảo nguyên cạn lương.
2. **Con Đường Tơ Lụa:** Sa Đà ↔ Vân Thủy; Sa Sa Lục Đạo Khái Phỉ chặn đường, Cửu Châu Thương Minh bảo vệ vốn.
3. **Hải lộ Đông:** Vân Thủy ↔ Phù Hải; Thất Tinh Hải Minh cướp, Huyền Phủ thống nhất đảo, Trấn Hải Tiêu Cục vận tải.
4. **Nội cục Đại Dực:** Thái tử – Vương gia – hoạn quan; Huyền Ảnh Vệ thanh trừng giang hồ; Càn Khôn Đạo Minh (chính đạo) đối đầu Hắc Thiên Ma Giáo và Thiên Ngoại Lâu.
5. **Vạn Diệp khép kín:** chướng khí che chở, nhưng nội bộ chia phe bài ngoại / thân ngoại; Cổ Thần Minh giữ độc đạo.
6. **Tuyết Sơn trung lập:** Vạn Phật Tự và Băng Phách Cung chỉ xuất thế khi "đại kiếp".
7. **Tiền:** Cửu Châu Thương Minh (khóa tài chính 7 nước) đối đầu Thất Tinh Hải Minh (hải lộ); Thiên Nhĩ Các bán tin cho cả hai.

