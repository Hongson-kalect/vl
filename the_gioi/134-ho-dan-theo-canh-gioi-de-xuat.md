# 134 — Họ đan theo cảnh giới — ĐỀ XUẤT 2026-12-17, CHƯA CHỐT, CHƯA CODE

Nối: `34` (ô đan trận), `35` §2 (công thức), `130` (đan theo dải, liều, kháng), `demo/he/dan.js`.

## 1. Luật chung (giữ của 130)
- Đan theo **dải**; dải cao: loại cũ mạnh hơn **và mở thêm loại mới**.
- Liều tích tụ → kháng → quá liều hại. Đan dải cao không thấm người dải thấp.
- Mỗi đan = vị chính + vị dẫn lấy từ kho chợ → vườn dược và vật yêu thú có đầu ra đều.
- Đan ném đi theo **ô ám khí** sẵn có, không chiếm ô đan và không đụng chốt "trong trận chỉ đan hồi HP".

Dải: 1 = Phàm Phu, Ngoại Luyện (nấc 1–4) · 2 = Nội Tức (5–7) · 3 = Thông Mạch (8–11) · 4 = Hóa Kình (12–15) · 5 = Đại Tông Sư, Cực Cảnh (16–19).

## 2. Đã có
Hồi HP (trong trận) · tăng tốc tu luyện · bồi chỉ số · trợ đột phá · dưỡng thương · tích cốc (chờ N4) · tăng công / thủ / hồi nội công (trước trận; phần người chơi đang không ăn vào `chien.js` — lỗi, chưa sửa).

## 3. Loại mới theo dải mở khoá
"Sẵn" = cơ chế đã chạy, chỉ nối. "Mới" = phải làm thêm cơ chế.

| Dải | Đan | Tác dụng | Cái giá / hậu quả | Cơ chế |
|---|---|---|---|---|
| 1 | Giải Độc Đan | xoá trúng độc, giải đan độc cùng dải trở xuống | — | Sẵn (`nhiem_doc`) |
| 1 | Chỉ Huyết Đan | xoá chảy máu, giảm thương sau trận | — | Sẵn (`chay_mau`) |
| 1 | Đề Thần Đan | thêm giờ tinh lực tháng này | dùng liền thì kháng nhanh, quá liều bị thương | Sẵn (giờ tinh lực) |
| 1 | Độc Phấn (ném) | gây trúng độc | dùng lên người là bất nhân | Sẵn (ám khí) |
| 2 | Bạo Đan / Lôi Hỏa Đan (ném) | sát thương thẳng, choáng | đắt, mất sau khi ném; gây động tĩnh | Sẵn (ám khí) |
| 2 | Mê Hồn Đan (ném / hạ vào đồ ăn) | mù, choáng; hạ lén thì dễ trộm | bị phát hiện → báo quan, thù | Ném: sẵn. Hạ lén: mới |
| 2 | Thông Mạch Đan | gỡ tắc nghẽn kinh mạch | — | Sẵn (`thong_mach.js`) |
| 2 | Ngộ Đạo Đan | tăng thuần thục công pháp tháng này | kháng nhanh | Sẵn (thuần thục) |
| 2 | Truy Tung Hương | biết một người đang ở nút nào | người bị theo có thể phát hiện | Mới (nhỏ) |
| 3 | Liễm Tức Đan (ẩn khí tức) | che cảnh giới, khó bị nhìn thấu trong tháng | người hơn một đại cảnh vẫn thấy | Sẵn (thu liễm, `chu_y.js`) |
| 3 | Dịch Dung Đan | đổi mặt, việc làm trong tháng không gắn vào tên mình | bị nhận ra thì tăng hiềm nghi | Mới |
| 3 | Bạo Khí Đan (tự uống) | công mạnh trong một trận | sau trận bị thương, suy yếu | Sẵn (buff + thương) — **cần chốt, xem §5** |
| 3 | Hóa Công Tán | giảm công / nội của địch lâu hơn một trận | tà đạo, thù lớn | Ném: sẵn. Kéo dài: mới |
| 3 | Tĩnh Tâm Đan | giảm tâm ma, giữ đạo tâm khi đột phá | — | Sẵn (đạo tâm, cần kiểm) |
| 3 | Chân Ngôn Đan | ép nói ra tin giấu | đối phương thù | Mới |
| 4 | Hoàn Hồn Đan | cứu một đòn chí tử, 1 lần | rất hiếm | Mới (gần pháp bảo hộ thân ở `34` §5) |
| 4 | Giả Tức Đan | giả chết, thoát truy sát | mất vài tháng, kẻ tinh mắt có thể biết | Mới |
| 4 | Khống Tâm Đan | người uống phải nghe lời, cần thuốc giải hằng tháng | tà đạo nặng nhất, lộ thì cả giang hồ đánh | Mới (lớn) |
| 4 | Kịch Độc | độc chậm, giảm tu vi từng tháng tới khi giải | điều tra ra thì án mạng | Mới |
| 5 | Tẩy Tủy Đan | xoá kháng đan, nâng nhẹ trần chỉ số | cả đời ăn thua một vài viên | Mới (nhỏ); chỉ cơ duyên |
| 5 | Cửu Chuyển Hoàn Hồn | chữa trọng thương, phế công | nguyên liệu phải liều mạng mới có | Mới; chỉ cơ duyên |

Để riêng, vì chưa có cơ chế nền: diên thọ (chưa có tuổi thọ), thuần thú (chưa có thú nuôi).

## 4. Đợt làm đề xuất
1. **Đ1 (gần như chỉ nối):** Giải Độc, Chỉ Huyết, Đề Thần, Độc Phấn, Bạo Đan, Thông Mạch, Liễm Tức — kèm đan lấy dược từ chợ.
2. **Đ2:** Ngộ Đạo, Tĩnh Tâm, Bạo Khí, Mê Hồn (hạ lén), Dịch Dung, Truy Tung.
3. **Đ3 (cốt truyện, cần bàn riêng):** Khống Tâm, Giả Tức, Kịch Độc, Hoàn Hồn, dải 5.

NPC dùng theo nhu cầu + tính cách: độc và khống chế chỉ kẻ ác / tà tu cân nhắc, qua cùng bước đánh giá hậu quả như trộm.

## 5. Cần người dùng chốt
- Bạo Khí Đan tự uống **giữa trận** trái chốt `34` §2.1 (trong trận chỉ đan hồi HP). Đề xuất: uống **trước trận**, tác dụng một trận.
- Thứ tự đợt, và loại nào bỏ.

## 6. Đợt 1 ĐÃ LÀM (2026-12-17) — `demo/he/dan.js` (người chơi mua ở bảng đan của dược điếm)
- Giải Độc / Chỉ Huyết: **uống trước**, trong tháng kháng trúng độc / chảy máu (tối đa 90 %, theo hiệu quả đan); Giải Độc giảm cả máu mất khi bị hạ độc (`truy_sat.js`). Khác §3 ("xoá") vì trạng thái chỉ tồn tại trong trận, và trong trận chỉ được dùng đan hồi HP.
- Đề Thần: người chơi hồi tới 6 giờ tinh lực (chỉ khi đã tiêu); NPC đang bận việc lớn mua, thêm giờ tháng sau.
- Thông Mạch (dải 2+): gỡ tắc nghẽn kinh mạch, tối đa 30 ngày.
- Liễm Tức (dải 3+): bật thu liễm, trong tháng mắt tinh không nhìn thấu; người hơn ≥ 2 đại cảnh giới vẫn thấy.
- Độc Phấn (dải 1+), Bạo Đan (dải 2+): ám khí đặt vào Slot, mua bó 3. NPC chưa dùng; chưa có hậu quả bất nhân khi ném độc.
- Đan lấy 1 dược liệu **thừa** (tồn > 4) ở chợ quanh dược điếm; chợ không thừa thì tiệm vẫn bán. Đo 12 tháng: dùng 429 dược, ~22 % số đan lấy được; kho dược còn 231 so với 395 khi tắt; nấc TB không đổi.
- Sửa lỗi: đan tăng công / thủ / hồi nội công của người chơi nay ăn vào trận (`chien.js`).
- Kiểm: thử hàm trong trình duyệt, lưu/nạp + tất định đạt, bot 60 ngày 0 lỗi. Chưa bấm tay giao diện.

## 7. Đợt 2 ĐÃ LÀM (2026-12-17) — `demo/he/dan2.js` (số tạm trong `DAN.CF2`)
- Ngộ Đạo (dải 2+): thuần thục và lĩnh hội +50 % (nhân hiệu quả đan) trong tháng. Chỉ người chơi.
- Tĩnh Tâm (dải 3+): hồi đạo tâm; người chơi dùng khi < 70, NPC khi < 55.
- Bạo Khí (dải 3+): uống trước, công +50 % cho một trận, sau trận bị thương và mất nửa nội lực; hết tháng không dùng thì mất. NPC nóng tính dùng khi đang tụ đoàn / tu.
- Mê Hồn (dải 2+): ném trong trận (mù, choáng) hoặc hạ lén ở khung nói chuyện để lấy 40 % bạc mang theo; bị phát hiện thì kết oán. NPC kẻ trộm dùng để dễ lấy hơn.
- Dịch Dung (dải 3+): trong tháng ít bị để ý, oán không gắn vào bạn, tin lan ghi "một người lạ"; có người vẫn nhận ra thì oán ×1,3. NPC trộm có tiền án dùng để khó bị nhận mặt. Chưa che: thù hận của thế lực.
- Truy Tung (dải 2+): rắc ở khung nói chuyện, 3 tháng biết người đó ở đâu (xem ở bảng đan); người tinh mắt phát hiện. Chỉ người chơi.
- Chưa có: hạ mê dược chưa bị quan phủ bắt giam (chỉ kết oán cá nhân + tin lan).
- Đo 24 tháng: 251 vụ trộm, 149 lần dùng mê dược, 25 dịch dung, 217 tĩnh tâm, 16 bạo khí; lưu/nạp + tất định đạt, bot 60 ngày 0 lỗi.

## 8. Cân cung cầu dược (2026-12-17, đo tháng 13–24, 156 NPC)
- Mỗi viên 1 dược: cầu ≈ 2300 / năm, cung ≈ 740 → gấp 3 lần. Chốt người dùng: **cầu nhỉnh hơn cung một chút** → một mẻ 3 viên tốn 1 dược (`CF.duocVien = 1/3`, tạm).
- Sau chỉnh: cầu ≈ 825, cung ≈ 750 (×1,1); đan thiếu dược 89 / 750 đơn vị (tiệm vẫn bán); giá dược ≈ giá gốc (×1,03).
- Vườn NPC trong 24 tháng đo gần như không đưa dược ra chợ; khi vườn sinh nhiều thì phải đo lại.

## 9. THỬ: hãm ở nơi bán giống (2026-12-17, tắt mặc định `VUON.CF.han`)
Ý người dùng: chợ chỉ bán hạt loại đang thiếu; thừa đất thì bỏ; không mua được thì nhà cho người làm vườn nghỉ (3 tháng liền).
Đo ép 18 nhà trồng, tháng 13–36 (dược chợ + kho nhà ở tháng 36):
| Phương án | Tồn | Giá/gốc | Người làm còn | Lời (bán − giống − lương) |
|---|---|---|---|---|
| không hãm | 4415 + 4887, còn tăng | 0,83 | 11 | +38k |
| đo thiếu chỉ ở chợ, ngưỡng 40 | 4915 + 4223 | 0,79 | 5 | +31k |
| tính cả cây đang trồng, 20 | 725 + 0 | 1,26 | 2 | +1k |
| như trên, 40 | 1180 + 0 | 1,22 | 5 | +22k |
| như trên, 80 | 1904 + 13 | 1,04 | 5 | +29k |
Đo tức thời (chỉ nhìn chợ) không hãm được; phải tính cả phần đang lớn. Cầu được đáp ứng ở mọi phương án. Chưa làm: hạn chế mua hạt của người chơi (`muaHat`).

Ít nhà trồng (tháng 36 tồn chợ+kho; lời mỗi nhà, tháng 13–36):
| Số nhà | Không hãm | Ngưỡng 40 |
|---|---|---|
| 1 | 428; 12,9k; đan thiếu dược 54 | 675; 15,9k; thiếu 0 |
| 3 | 1282+234; 5,3k | 1089; 4,0k |
| 6 | 2400+1784; 2,6k | 951; 1,6k |

## 10. BÀN: lúa, rượu, chăn nuôi (chưa chốt, chưa code)
Hiện trạng: `sinh_ke.js` mức sống cơm nhà / quán / tửu lâu / xa hoa chỉ trừ bạc (mất hẳn), không tiêu hàng; tửu lâu + xa hoa ≈ 78 % số bữa. Đề xuất: 3 món (lương, thịt, rượu), mức sống cao tiêu thêm món; rượu và chăn nuôi ăn lương; cùng luật bán giống theo thiếu (tính cả phần đang lớn); chợ thiếu thì quán vẫn bán, giá cao. Chỉ một phần tiền ăn chảy về người sản xuất. Đợt 1: cung theo vùng + quán tiêu hàng, đo giá; đợt 2: nhà tự trồng / nuôi / ủ.

## 11. ĐÃ LÀM (2026-12-17): bật hãm vườn + lương thực đợt 1
- Hãm vườn ngưỡng 40 bật mặc định (`?vhan=0` tắt), áp cả người chơi mua hạt.
- `demo/he/luong_thuc.js` (`?lt=0` tắt): lương / thịt / rượu theo quốc gia; sinh mỗi tháng 1,2 / 0,8 / 0,8 mỗi người ±15 %; bữa mức 0–3 tiêu hàng, hết hàng thì ăn mức thấp hơn; thanh lâu, mời rượu cần rượu. Giá bữa hạ còn 0,15 / 0,3 / 0,6 / 1,2 lương (số tạm).
- Đo 24 tháng cuối / 36 (một lần chạy mỗi bên, tắt → bật): tiền ăn 1,29M → 0,59M; bạc NPC giữa 1089 → 1545; mức ăn (%) 4/14/43/39 → 13/15/32/40; 16 % bữa phải xuống mức vì hết thịt, rượu; chết đói 1 → 2; nấc TB 6,75 → 6,7.
- Còn: hàng chia theo thứ tự xử lý (người xếp trước luôn mua được); giá bữa chưa đổi theo khan hiếm; nhà chưa tự trồng lúa / nuôi / ủ (đợt 2).

## 12. ĐÃ LÀM (2026-12-17): lương thực đợt 2 + chia công bằng (thay nguồn tự sinh ở §11)
- Nguồn (mỗi tháng, theo quốc gia, ±15 %): dân làng ở thôn/trấn 11 lương; thợ săn, sơn tặc 8 thịt + 1 lương; quầy rượu, thương nhân, thợ thủ công ủ 8 rượu bằng lương dư; 0,3 lương/người chở từ ngoài vào.
- Nhà có người ở tự làm một lứa khi vùng sắp thiếu (tính cả lứa đang lớn): lúa 4 tháng 30, chăn nuôi 6 tháng 18 (vốn 9 lương), ủ rượu 8 tháng 18 (vốn 12 lương); chủ trả vốn, bán 3 / 8 / 8 bạc một đơn vị (số tạm; đo lãi ≈ 13 bạc/tháng/nhà). Nhà người chơi cũng tự làm.
- Chia: hàng ít hơn cầu thì mỗi người mỗi tháng rút thăm từng món; cầu làm mượt 70/30.
- Đo Đại Dực (24 tháng cuối / 36): mức ăn % 2/17/36/44, hụt vì xếp sau ≈ 1 lượt/tháng, đói 12, chết đói 3 (bản trước đợt 1: 1). Bản 7 nước 60 tháng: đói 1, chết 0. Lưu nạp đạt, bot 0 lỗi.
- Còn: giá bữa chưa đổi theo khan hiếm; lương thực chưa mua bán giữa các nước; nhà chưa cần đất / chuồng / người làm; người chơi chưa chọn được trồng gì.

## 13. ĐÃ LÀM (2026-12-17): trại, giá khan hiếm, buôn giữa các nước (số tạm trong LT.CF)
- Trại: công trình riêng 360 bạc (mọi mức nhà), cần người làm hoặc chủ ở nhà; có người làm thì quy mô ×3. Thuế 6–10 bạc mỗi lứa. Bán: lúa 6, thịt 20, rượu 20 × hệ số khan hiếm. NPC dựng khi vùng sắp thiếu.
- Người chơi: nút dựng trại; chọn tự chọn / lúa / chăn nuôi / ủ rượu / nghỉ.
- Giá bữa và giá bán × sqrt((cầu×1,5+1)/(tồn+1)), kẹp 0,8–2, đổi mỗi tháng.
- Buôn: thương nhân chở phần vượt cầu×1,3 sang nước thiếu (12/người/tháng), láng giềng 1 tháng, xa 3 tháng, lãi 30 %.
- Đo Đại Dực (24 tháng cuối / 36): mức ăn % 1/25/30/43, đói 4, chết đói 1; 18/34 nhà có trại, 5 có người làm. Bản 7 nước 60 tháng: đói 2, chết 0, không chuyến buôn nào vì không nước nào thiếu (cung quá dư: giá ở đáy 0,8); ép thiếu thì buôn chạy đúng. Đại Dực chỉ có một nước nên không có buôn.
- Còn: bản 7 nước cầu đếm thấp hơn cung (NPC xa tính thưa) → cần cân lại khi làm bản đầy đủ; đất ruộng riêng chưa có (trại gộp ruộng, chuồng, lò).

## 14. ĐO Đại Dực 60 tháng (2026-12-17, một lần chạy) — nhà ở, kinh doanh
- Chỗ ngủ (156 NPC): nhà mình 26, nhà trọ 20, khách điếm 110, ngoài 0. Giá nhà 3600 (mua cần ≥ 7200), phí điếm 20/tháng, thu nhập TB ≈ 320/tháng. 39 nhà, 11 bỏ trống.
- Đói ≈ 0–3 lượt/năm, chết đói 1; bạc NPC p10 380→643, giữa 1324→1623.
- Lãi/tháng (chưa trừ công người làm): trại ≈ 33 (vốn 360), nhà trọ ≈ 16 (vốn 1800). Không ai dựng vườn, xưởng.
- Chưa tự do: xây / thuê theo xác suất + đủ bạc, không tính lời; nghề làm lương thực cố định theo thành phần và không được trả tiền; chỉ cho nghỉ / đóng cửa là xét lỗ.

## 15. ĐÃ LÀM (2026-12-17): NPC ước lời lỗ, người sản xuất được trả tiền (số tạm)
- 25 % tiền ăn vào quỹ vùng, chia theo giá trị làm ra cho người làm ruộng, săn, ủ rượu.
- NPC xây cơ sở lãi nhất, chỉ khi lãi × 24 tháng ≥ vốn; thuê người làm chỉ khi phần lãi thêm > công; người làm nghỉ khi thu không đủ công; trại chọn món lãi nhất trong món thiếu; mua nhà khi (tiền phòng đỡ tốn + lãi trại) × 24 ≥ phần mất khi bán lại và còn dư 2 tháng thu nhập.
- Đo Đại Dực 60 tháng (năm 5): ở nhà 31, điếm 124, trọ 0; 50 nhà (11 trống); trại 46 (≈ 26 bạc/tháng), vườn 3 (≈ 270), nhà trọ 0 (không còn đáng xây), xưởng gần như không thu → đã sửa (chỉ xây khi đã có người làm), chưa đo lại. Đói 0–4/năm, chết đói 1; bạc giữa 1508, p90 5842. Người sản xuất nhận ≈ 120/tháng.
- Đính chính §14: ít người ở nhà chủ yếu do NPC đi xa nút có nhà, không phải do giá (mua nhiều hơn mà số ngủ ở nhà hầu như không đổi).

## 16. ĐÃ LÀM (2026-12-17): cạnh tranh giữa cơ sở cùng loại (số tạm)
- Vượt sức chợ thì thu × (sức/số)^1,5. Sức: xưởng 3 (thành) / 2 (trấn) / 1 mỗi nút; vườn = dân vùng / 40; trại mỗi món = cầu × 0,2 / sản lượng tháng (đo Đại Dực: lúa 4, thịt 10, rượu 13; đếm trại đang làm món đó); nhà trọ tự chia khách.
- Ước lãi tính cả hệ số này; vườn ước theo phần chợ còn thiếu trừ tiền giống. Trại hai lứa lỗ liền thì đóng.
- Số: vốn lứa lúa 8, thịt 20, rượu 20 lương; nuôi/ủ chỉ lấy lương dư, lúa không cần kho vùng. Trọ 15/khách, 4 chỗ mỗi mức nhà. Xưởng thu 0,9 lương người làm (trước 1,6).
- Đo Đại Dực 60 tháng: trại 42 (lãi thực ≈ 21/tháng, năm 1 cao hơn), nhà trọ 4 (≈ 60), vườn 4 (2 cái lỗ), xưởng 1. Đói 3 / 5 / 0 / 0 / 0, chết 0.
- Còn: trại ít khi lỗ hẳn (dư thì nằm không); số lỗ của xưởng ở cái thứ 5 trở lên mới chỉ tính công thức, chưa gặp trong mô phỏng.

## 17. GHI CHÚ HOÃN (người dùng chốt 2026-12-17)
- **Quán ăn / tửu quán** (loại công trình thứ năm, thu tiền bữa, mua lương–thịt–rượu, chịu luật cạnh tranh). Tạm giữ bốn loại. Làm khi: trại, trọ, vườn, xưởng đã được đo là dùng ổn, hoặc khi làm lại dòng tiền ăn (hiện 75 % biến mất).
- **7 nước thừa / thiếu theo món:** hiện mọi nước cùng công thức nên đều dư, không có buôn. Cần sản lượng khác nhau theo vùng (và cầu đếm đúng cho NPC tính thưa). Làm ở bước dựng bản đầy đủ.

## 18. HIỆN TRẠNG DƯỢC, ĐAN THEO PHẨM (đo Đại Dực 36 tháng, 2026-12-17)
- NPC chỉ có dải 1–3 (23 / 82 / 51). Dược mọc quanh Đại Dực: phẩm 1–4 là 9 / 8 / 4 / 2 loại, không có phẩm 5. Tồn chợ sau 36 tháng: 362 / 214 / 41 / 1.
- Đan chưa có công thức: đan dải d lấy dược bất kỳ phẩm ≤ d, loại đang thừa nhất, 3 viên 1 dược (`DAN.layDuoc`). Nên đan cao làm được từ dược thấp. Lượt đo dùng 1889, thiếu 343.

## 19. ĐÃ LÀM (2026-12-18): kho hạt theo nút, trừ dần, đầu cơ (số tạm)
Người dùng chốt: kho hạt theo số lượng đang có, cố định đầu tháng, trừ dần; tạo cạnh tranh đầu vào; đầu cơ bị ghét tập trung. Thay cơ chế "chỉ bán loại thiếu" (§9) ở phía bán; phía mua NPC vẫn tự kiềm (tổng cây ≥ `han.nguong` thì thôi).
- `V.khoHat(nut)` (`S.gd.hat[nut] = {t,k,b,m,het}`): đầu tháng k = b = trọng số vùng dược trong 60 × `hat.diem[dải]` (≥1) + 3 hạt giống lạ nếu có thương nhân. Mua trừ k; giá = giá giống × (1 + `cao` × độ cạn).
- Thứ tự mua trong tháng: `bạc nhà/100 + nấc chủ×5 + mối 10 + nhiễu` (ai nhiều bạc, nấc cao, có mối đi trước). Người chơi mua sau lượt NPC trong tháng (nhận phần còn lại).
- Đầu cơ: một nhà gom > 30% kho một loại (kho ≥ 4) → chủ nhà đến mua loại muốn nhất mà hết hàng tăng hận +6, giảm hảo cảm −3 với người gom (`QH.cap(nạn nhân, người gom)`), đếm `dau_co`, `dau_co_ghet`. Người chơi bị gom hết thì có dòng nhật ký.
- Ma trận hệ quả: nhà hết hạt → ô trống → người làm rảnh → sa thải (`ranh`); giá giống đổi → lãi vườn đổi (tinh chỉnh để sau); lưu/nạp kèm `S.gd.hat`; ghét đi vào cạnh tranh/thù hận kinh doanh sẽ làm sau.
- Đo Đại Dực 60 tháng: 0 lỗi, giong_mua 85, kho đủ (cầu ít: 4 vườn/nút) nên cạnh tranh thật hiếm; `DO.kiemTra` luuNap/tatDinh/tkMoiMoc true; bot 7 nước 0 lỗi. Đường ghét kiểm bằng ca dựng (hận +6).
- Chốt tiếp (2026-12-18): đất gắn từng ô, phẩm đất bón được, đổi nguyên tố có phí theo cấp hiện tại (bước 2, chưa làm).

## 20. ĐÃ LÀM (2026-12-18): đất từng ô — nguyên tố, phẩm, sinh khắc, bón, đổi (số tạm)
Người dùng chốt: đất gắn từng ô; phẩm đất bón được; đổi nguyên tố trả phí theo cấp hiện tại; chọn **sinh khắc** (đề xuất của Claude).
- Mỗi ô `h.dat[i] = {e, p}`: e ∈ vô/mộc/hỏa/thổ/kim/thủy (vô 20%), p 1–4 (sinh ngẫu nhiên theo ô: 60% phẩm 1, 30% phẩm 2, 10% phẩm 3). Nguyên tố phụ của cây (băng, âm, lôi, phong, quang) quy về ngũ hành (tạm).
- Đất × cây: cùng nguyên tố thời gian ×0,85; đất SINH cây ×0,7 và sản lượng ×1,15; đất KHẮC cây ×1,4 thời gian, sản lượng ×0,8; còn lại và đất vô ×1.
- Phẩm đất ≥ dải cây mới gieo được (cộng thêm giới hạn tay nghề cũ); cây dải thấp hơn phẩm đất ra thêm +15% mỗi bậc chênh (thay cho phẩm chất, vì kho chưa phân phẩm).
- Bón p→p+1: 250 × 2,8^(p−1) bạc; đổi nguyên tố: 150 × p² bạc (theo phẩm hiện tại, phẩm giữ nguyên); chỉ làm khi ô trống.
- NPC (chủ ở nhà hoặc có người làm): mỗi tháng ≤ 2 lần cải tạo khi (lãi/tháng mới − cũ) × 24 tháng > phí và kho nhà ≥ 2× phí; chọn cây theo lãi/ô (gồm hệ số đất), mua giống theo phẩm lớn nhất của nhà.
- Người chơi: nút chọn ô, "Bón ô", đổi sang từng nguyên tố (hiện giá); dòng "Đất (nguyên tố·phẩm)". Tắt: `?vdat=0`.
- Ma trận hệ quả: dải cao cần bón nên số loại trồng được giảm lúc đầu (bớt tràn dược); tiền bón/đổi chảy ra khỏi nhà (không ai nhận, như phí xây); lưu/nạp qua `h.dat`, `o.k`.
- Đo Đại Dực 60 tháng: bón 11, đổi 11 (11 450 bạc), thu 1780 (trước 1409), 0 lỗi JS ở mã vườn; `DO.kiemTra` luuNap/tatDinh/tkMoiMoc true; bot 7 nước 0 lỗi. Lỗi `ghiTin` ở quan_he/tang_npc thấy trong console khi chạy khung đo ép (reset chết/hp) — không thuộc vuon.js, chưa điều tra.
