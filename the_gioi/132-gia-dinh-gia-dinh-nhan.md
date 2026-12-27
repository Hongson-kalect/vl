# 132 — Gia đình, người mới, gia đinh (ĐANG BÀN, chưa code; 2026-12-17)

## Đã chốt từ trước (giữ nguyên)
- Không có trẻ em trong game (33 §3): NPC mới xuất hiện ở tuổi 18.
- Tạo thế giới thì một phần NPC có quan hệ cha mẹ – con giữa hai người trưởng thành, cách ≥20 tuổi (33 §3). CHƯA LÀM.
- Chưa có cơ chế sinh con: một người chết thì một người 18 tuổi vào thay.
- Gia đinh để sau vì chưa có nhà riêng / cơ sở (sổ việc). N15, N16 lùi (người dùng 2026-12-17).

## Đề xuất
### Gia đình
- Hộ: vợ chồng (đạo lữ), cha mẹ – con, anh chị em; chung `p.nha`. Đầu ván ~1/3 NPC có người thân.
- Tác dụng: người thân bị hại thì thù và báo thù (thương gia đình ×1,5 như tag đã ghi); chuộc, chữa, góp tiền ưu tiên người nhà (thay `a ≥ 55`); người túng được nhà nuôi; chết thì người nhà thừa kế bạc, đồ, thù.
- Bắt buộc: chặn kết đạo lữ giữa người cùng huyết thống.
### Người mới
- Chỗ trống do người chết: nếu có cặp đủ tuổi (≥38) cùng nước thì người mới là con của họ (18 tuổi, "đến tuổi ra đời"), mang một phần tính cách, quen biết, thù của nhà; không thì là người lạ như hiện nay. Dân số giữ nguyên.
- Chí hướng: 6 tháng đầu chưa rõ, sau đó chịu ảnh hưởng của cha mẹ.
### Gia đinh
| Loại | Tác dụng | Nối vào |
|---|---|---|
| hộ viện | canh nhà: giảm trộm, ám sát | ho_ve.js, trộm, NHO |
| người làm công | chăm vườn, xưởng: thêm thu nhập / dược liệu cho chủ; là suất việc cho người túng | viec.js |
| người hầu | chủ bớt tốn giờ ăn ở, thêm giờ tu | sinh_ke.js |
| cung phụng | cao thủ / đan sư ăn lương: chỉ điểm, luyện đan, ra mặt khi nhà bị đánh | truyen_thu.js, nghe_phu.js |
- Cần: nhà có "cơ ngơi" (mức 0–3) mua bằng bạc; lương hằng tháng; trung thành (bỏ đi, trộm của chủ, làm nội gián).

## Vấn đề liên quan
Lưu/nạp và tốc độ tháng; kế vị theo gia tộc; thế gia; chí "chấn hưng gia tộc"; đạo lữ hiện chưa có tác dụng riêng; người chơi có gia đình không; chậu tiêu bạc (gia đình là khoản tiêu thật, 126 N4 Q5).

## Thứ tự đề xuất
G-a gia phả + hộ + chặn huyết thống → G-b tác dụng (thù, cứu, nuôi, thừa kế) → G-c người mới là con của một nhà → G-d cơ ngơi + hộ viện, người làm công → G-e người hầu, cung phụng, thế gia.

## Chờ chốt
1. Người mới: pha (con của một nhà hoặc người lạ) hay luôn ngẫu nhiên?
2. Gia đinh bắt đầu bằng hộ viện + người làm công?
3. Người chơi có gia đình từ đầu, tự lập sau, hay không?

## Chốt 2026-12-17 (người dùng)
1. Người mới: pha hai loại như đề xuất.
2. Gia đinh: hộ viện + người làm công trước; người làm PHẢI có tác dụng thật cho gia đình.
3. Người chơi: đầu ván cả cha mẹ đều đã mất.
4. Người đã mất hiện xám trong gia phả.

## Đang bàn: cơ ngơi và vào nhà NPC (đề xuất)
- KHÔNG sinh nút bản đồ mới, không mô phỏng riêng trong nhà. Nhà là dữ liệu của hộ: {nút, mức cơ ngơi 1–3, người nhà, người làm, kho}.
- Cảnh trong nhà dựng lúc bước vào, như một địa điểm ảo: ghép ảnh nền sẵn có ở anh_nen/trong (mức 1: nha_truong_thon · mức 2: dai_sanh + duoc_vien · mức 3: cong_gia_toc, dai_sanh, vo_duong, kho_vat_tu); ai đang ở nhà suy từ lịch sinh hoạt.
- Lối vào: nói chuyện với người đó → «Đến nhà» (quen đủ hoặc được mời), và mục «Nhà quen» ở phố chính của nút. Tới CỬA trước (dùng cổng chặn 94 §10), bấm vào mới vào trong; nút lui về phố.


### Người làm có tác dụng thật (đề xuất, số chưa chốt)
- Hộ viện: trộm, ám sát nhà đó phải qua hộ viện trước; thua mới tới chủ / kho.
- Người làm công: mỗi tháng vườn, xưởng ra dược liệu / hàng / bạc vào kho nhà (theo tay nghề người làm); người nhà dùng được; không trả lương thì nghỉ.
- Sinh hoạt không đổi: «ở nhà» chỉ là thêm một nơi trong lịch của người nhà và người làm.

## Đã làm: bước 1 — gia phả + hộ (2026-12-17, `demo/he/gia_dinh.js`, số tạm ở `GD.CF`)
- Đầu ván ~1/3 NPC có người thân, cùng nút: đạo lữ, cha mẹ – con (cách ≥ 20 tuổi), anh chị em; mỗi nhà một hộ `S.gd.ho`.
- Quan hệ gia đình giữ nguyên nhãn (không đổi thành bạn/thù), gắn bó sẵn nên tính là "người thân" khi báo thù, chuộc.
- Chặn đạo lữ cùng huyết thống; người chơi không ngỏ lời được với người đã có đạo lữ (trước đó lọt).
- Gia phả: trong hộp thoại NPC (đã quen) và thẻ «Gia phả» ở Hồ sơ; người mất hiện xám; cha mẹ người chơi đã mất.
- Đo (156 NPC): 52 người có nhà, 26 hộ, 12 đôi; 36 tháng không có đôi cùng huyết thống; lưu/nạp, tất định đạt; bot 0 lỗi.
- Chưa: nuôi, thừa kế, người mới là con trong nhà, cơ ngơi, gia đinh; tên chưa phân theo giới.

## Đã làm: bước 2 — tác dụng gia đình (2026-12-17, `gia_dinh.js`, `bao_thu.js`, `sinh_ke.js`; tắt `?gd=0`)
- Người nhà luôn là "người thân" (báo thù, chuộc, chữa) trừ khi thù ≥ 50; khi có án mạng, người nhà đứng đầu danh sách mang mục tiêu báo thù.
- Túng không đủ ăn: người nhà cùng nơi, dư ≥ 3 lần tiền ăn, đưa đủ trước khi phải xin người quen.
- Chết: bạc, đồ, mối thù nặng về đạo lữ → con → cha mẹ → anh chị em; không có người nhà thì di vật về đệ tử như cũ.
- Thù ×1,5 với người trọng gia đình: đã có sẵn trong `xa_hoi.js`.
- Đo 60 tháng (156 NPC): 13 lần nuôi, 6 vụ thừa kế (8916 bạc), 2 mối thù truyền lại; lưu/nạp, tất định đạt; bot 0 lỗi.

## Đang bàn: nhà cửa (đề xuất, chưa code, số tạm)
- **Nền nhà theo nút:** mỗi nút có số nền giới hạn và mức nhà tối đa — thôn 8 nền / mức 1, trấn 20 / mức 2, thành 40 / mức 3. Hết nền thì phải mua lại, ở trọ, hoặc sang nút khác.
- **Vị trí:** chỉ cần số thứ tự nền, KHÔNG cần toạ độ. Nền liền số là hàng xóm (giúp nhau, thấy trộm, nghe đánh nhau). Toạ độ chỉ cần nếu sau này có đường đi trong khu.
- **Chỗ xây:** mức 1/2/3 có 2/4/6 ô. Mỗi công trình đúng một tác dụng, gắn hệ đã có:

| Công trình | Tác dụng | Yêu cầu |
|---|---|---|
| Kho | cất bạc, đồ; trộm phải vào nhà mới lấy được | mức 1 |
| Bếp | tiền ăn cả hộ giảm; người hầu làm tốt hơn | mức 1 |
| Phòng luyện công | tu nhanh hơn, không bị quấy | mức 1 |
| Vườn thuốc | ra dược liệu theo người làm | mức 2, người làm công |
| Xưởng | nghề phụ làm tại nhà, ra hàng bán | mức 2, người có nghề |
| Phòng gác | hộ viện đóng ở đây; không có thì hộ viện vô dụng ban đêm | mức 2 |
| Phòng khách | mời, chỉ điểm, bàn việc; giữ cung phụng | mức 3 |

- **Kinh tế:** mua nền + xây bằng bạc (chậu tiêu thật); thuế nhà hằng tháng vào quỹ nút; không nộp thì công trình ngừng.
- **Hư hại:** giao đấu trong nhà có thể làm HỎNG một công trình (ngừng tác dụng tới khi sửa bằng bạc); không xoá mất nhà. Kẻ gây sự bị đòi bồi thường qua nha môn (trả / bị giam / thành thù); nút không có nha môn thì tự đòi bằng vũ lực.
- **Thách đấu tại nhà:** chủ được từ chối (mất tiếng nhẹ); nhận thì hai bên định trước ai đền nếu hỏng đồ.
- **Thứ tự:** H1 nền + mua nhà + kho → H2 công trình + hộ viện, người làm → H3 hỏng + bồi thường → H4 cảnh bên trong để người chơi vào.

## Đã làm: H1 — nền nhà, mua nhà, kho (2026-12-17, `demo/he/nha_cua.js`; tắt `?nha=0`)
- Nền theo loại khu (thôn 8/mức 1, trấn 20/2, thành 40/3); mới bán mức 1, giá 24 tháng lương nấc 1 (3600 bạc).
- Đầu ván mỗi hộ một nhà; người chơi giữ căn nhà sẵn có; chuyển nhà bán nhà cũ nửa giá. Hồ sơ → thẻ «Nhà».
- Người cùng nhà đang ở nút có nhà ăn từ kho trước; người dư bạc mua lương vào kho, cất bạc dư (kho chỉ mở khi ở nhà).
- Đo 36 tháng (156 NPC): 22 nhà, 675 bữa từ kho, mua thêm nhà 3 vụ; lưu/nạp, tất định đạt. Bot (trước sửa nhỏ) 0 lỗi.
- **Cần xem lại:** kho dồn ~98.500 bạc (NPC giàu không có chỗ tiêu); đồ vật chưa cất vào kho.

## Đang bàn: không nhà, khách điếm, thuê trọ (đề xuất)
- Hiện ngủ ngoài / ở trọ không tốn tiền, không khác gì có nhà (trừ tu luyện ở nhà riêng và ăn rẻ).
- Đề xuất dùng tỉ lệ chuyên tâm làm đòn bẩy: nhà mình > thuê nhà dân > khách điếm > ngủ ngoài (dễ bị trộm, tâm trạng xấu). Thuê nhà dân rẻ hơn trọ, được dùng bếp, tiền vào chủ nhà.

## Đang bàn: nhà trọ, thuế, đồ cất ở nhà (2026-12-17, số tạm, chưa code)
- **Nhà trọ là công trình kinh doanh** (ý người dùng, thay "thuê nhà dân"): NPC tự mua nền, xây; số phòng theo mức nhà; cần người trông; cạnh tranh với khách điếm sẵn có (rẻ hơn). Chỉ có khách khi không nhà là bất lợi thật.
- **Của cải mang theo:** có nhà trong nút thì chỉ mang ít bạc (vd 2 tháng lương, nay 12), phần còn lại và đồ quý ở kho → trộm ngoài đường được ít; muốn lấy kho phải đột nhập (gác, hộ viện).
- **Thuế đất:** cố định theo nền (thôn 5 / trấn 15 / thành 30 bạc/tháng); nợ → công trình ngừng, nợ lâu → thu nền.
- **Thuế kinh doanh:** chỉ cơ sở bán ra ngoài (trọ, vườn, xưởng), mức cố định theo loại × sản vật/độ phồn hoa của nút, không theo doanh thu → có thể lỗ → NPC tính trước khi mở, lỗ liền vài tháng thì đóng. Tự dùng không đóng.
- **Gia đinh:** có lương; nhà trồng dược, luyện đan, rèn nếu trong nhà có người có nghề (dùng nghề phụ sẵn có).
- Thứ tự đề xuất: H2 thuế đất + mang ít bạc + vườn/xưởng + gia đinh ăn lương → H3 nhà trọ + không nhà bất lợi + thuế kinh doanh → H4 hỏng/bồi thường → H5 cảnh trong nhà.

## Đã làm: quan hệ đợt 1 (2026-12-17, `demo/he/quan_he_nha.js`; tắt `?qhn=0`)
**Chốt:** đạo lữ chỉ là người yêu; cưới rồi mới là vợ chồng và mới có con.
- Người yêu ≥ 6 tháng, cùng nơi, quý nhau → cưới (mỗi bên tốn 1 tháng lương). Người chơi có nút «Cầu hôn».
- Con = người mới (18 tuổi) thay người chết, 60 % nếu có đôi vợ chồng cùng nước, cả hai ≥ 38 tuổi, chưa quá 2 con; mang một phần tính cách và thù của cha mẹ, ở cùng nhà.
- Theo quan hệ: thăm nhau (cùng nơi), chăm người bị thương, đi tìm người yêu / vợ chồng / con ở xa, hộ pháp khi đột phá.
- Goá: để tang 12 tháng rồi mới kết đôi lại; gia phả giữ «vợ / chồng trước».
- Đo 120 tháng (156 NPC): 6 đám cưới, 15 người con, 5 người goá, 1291 lần thăm, 24 lần chăm, 255 chuyến đi tìm; không đôi cùng huyết thống; lưu/nạp, tất định đạt; bot 0 lỗi.
- **Còn thấp:** người yêu mới hình thành ít (chỉ qua chí «tìm đạo lữ»); người chơi chưa có con.

## Đã làm: quan hệ đợt 2 (2026-12-17, `QHN.keChuyen`)
Trò chuyện: mức thân thiện thì NPC nói chí chính; mức thân (bạn / tin cẩn / người yêu người chơi) thì thêm chí phụ và tối đa 2 chuyện nhà (thù, tang, vợ chồng / người yêu, người bị thương, con, cha mẹ). Bot 0 lỗi.

## Đang bàn: con nhỏ được bao bọc (ý người dùng 2026-12-17, CHƯA chốt, chưa code)
- Sẽ ĐỔI quy tắc 33 §3 ("không có NPC dưới 18 tuổi"): cần người dùng chốt rõ trước khi làm.
- Đề xuất: con nhỏ chỉ là BẢN GHI trong hộ (tên, năm sinh, cha mẹ), không phải NPC: không chân dung, không đứng ở nút, không cảnh, không hành động nào nhắm tới (kể cả giao đấu, tình cảm, bắt cóc, giết). Tác dụng chỉ lên cha mẹ: tốn nuôi, ở nhà nhiều hơn, chí che chở. Gia phả ghi «con (đang lớn)». Đủ 18 mới thành NPC, mang tính cách, vốn liếng của nhà.
- Sinh: vợ chồng 18–40 tuổi, có nhà, còn dư bạc; trần dân số theo nút.
- Vấn đề thời gian: 18 năm = 216 tháng, ván 10 năm không thấy đứa nào sinh trong ván lớn lên → đầu ván phải gieo sẵn con nhỏ đủ mọi tuổi; giữ cách "thay người chết" làm dự phòng khi dân tụt.

## Đã làm: con nhỏ dạng bản ghi (chốt 2026-12-17 "có, chỉ bản ghi"; `demo/he/tre_nho.js`; tắt `?tre_nho=0`)
- Đầu ván các đôi đã cưới có sẵn 0–2 con, đủ mọi tuổi. Vợ chồng cùng quê, có nhà, dư bạc, mẹ 18–40, cách lần trước ≥ 2 năm thì có thể sinh.
- Cha mẹ tốn tiền nuôi; có con dưới 10 tuổi thì ít đi xa. Đủ 18 → NPC: một phần tính cách, thù, vốn, thế lực của nhà; vào nhà.
- Cưới xong về chung một nhà, một quê. Người thay người chết chỉ còn khi dân số dưới mức đầu ván (chỗ buôn bán vẫn luôn lấp).
- Người chơi có vợ / chồng cũng sinh con được; không ngỏ lời được với con mình.
- Đo 240 tháng: 10 ca sinh, 16 người trưởng thành từ bản ghi, dân 201 → 202; lưu/nạp, tất định đạt; bot 0 lỗi.
- **Còn thấp:** số đôi vợ chồng ít nên sinh ít; phần lớn người mới vẫn là người thay người chết.

## Đã làm: H2 — thuế đất, công trình, gia đinh, ít mang bạc (2026-12-17, `demo/he/nha_h2.js`; tắt `?nha2=0`; số tạm ở `NHA.CF2`)
- Thuế đất: thôn 5 / trấn 15 / thành 30 bạc mỗi tháng; nợ → công trình ngừng; nợ 12 tháng → thu nền (người chơi chỉ bị ngừng, không mất nhà).
- Nâng nhà mức 2 (3600 bạc) ở nút cho phép; xây vườn (+2 phần lương mỗi tháng), xưởng (bạc, cần người có nghề), phòng gác; mỗi công trình 1800.
- Gia đinh: người làm (một tháng lương, người túng nhận), hộ viện (gấp rưỡi lương, cần phòng gác, chặn trộm và ám sát ở nhà). Không trả công thì nghỉ. Trường `p.gdinh`.
- Ít mang bạc: **làm khác đề xuất** — NPC không đổi cách giữ bạc (để không kẹt lúc mua đồ ở xa); chỉ là trộm nhắm người có nhà tại nút thì lấy tối đa trong 2 tháng lương.
- Đo 120 tháng (156 NPC): 7 nhà lên mức 2, 5 vườn, 3 gác, 1 xưởng; thuê rất ít (2 người làm, 1 hộ viện); thu thuế 39.600. Lưu/nạp, tất định đạt; bot 0 lỗi.
- **Chưa / còn yếu:** vườn chưa ra dược liệu; thuế đất nhỏ so với bạc dồn trong kho (~290.000); người chơi ở nhà thôn (mức 1) phải chuyển lên thành mới xây được; thuế kinh doanh và nhà trọ là H3.

## Đã làm: H3 (2026-12-17, `nha_h2.js`; người dùng chốt thay H2)
- **Bỏ thuế đất.** Chỉ xưởng và nhà trọ đóng thuế kinh doanh cố định; lỗ 3 tháng liền thì đóng cửa. Vườn, gác không đóng.
- Nhà trọ: nhà mức 2, 4 phòng, 12 bạc/tháng; khách điếm 20 bạc.
- Chỗ ngủ: nhà mình (tu +10 %) · tá túc người thân · trọ / khách điếm · ngủ ngoài (tu −15 %, dễ bị trộm, đôi khi xuống tinh thần).
- Bán nhà được 75 % vốn (mua + nâng + xây). Nhà là thực thể riêng: bỏ trống vẫn giữ mức và công trình, người sau mua lại đúng giá vốn.
- Người chơi chưa chịu bất lợi chỗ ngủ (chỉ mất nghỉ miễn phí, ăn rẻ khi bán nhà).
- Đo 120 tháng: 5 nhà trọ (2 đóng cửa), 10 lần bán, 4 lần mua lại nhà cũ; phần lớn ngủ khách điếm, rất ít ngủ ngoài. Lưu/nạp, tất định đạt; bot 0 lỗi.

## Đang bàn: gia đinh ít, vườn dược, người hầu (2026-12-17, PHÂN TÍCH, chưa code, số tạm)

### Đo (156 NPC đầu ván, 10 năm)
- Ít thuê vì hai lẽ: (a) năm 10 mới có 5 nhà có công trình; (b) ở nút có nhà **0 người đủ điều kiện làm công** — 51 người không thế lực (48 túng) đều ở nút khác.
- Giá dược liệu chợ: dải 1 = 2–5 bạc, dải 2 = 3–10, dải 3 = 7–67, dải 4 = 133, kỳ trân 1067. Lương một người làm: 150/tháng.
- Vườn 6 ô trồng để bán chỉ được cỡ 30 bạc/tháng → **không bao giờ đủ trả lương**. Vườn chỉ có nghĩa nếu là NGUỒN CUNG (đan, đột phá, chữa thương, khỏi đi hái).

### Đề xuất
1. **Thuê được người:** tuyển cả nút kề (2 chặng), người làm dọn về ở (ăn ở tại nhà); công = 1/3 lương + cơm từ kho.
2. **Vườn dược:** 4 ô (mức 2), 6 ô (mức 3). Giống = loại mọc quanh nút (theo điểm tài nguyên) hoặc mua của thương nhân đang ở nút. Thời gian / sản lượng theo dải: d1 3 tháng ×8 · d2 6 ×5 · d3 12 ×3 · d4 36 ×1 · kỳ trân không trồng. Thu vào kho nhà; người nhà dùng trước (đan, đột phá, chữa), dư mới bán ra chợ nút (chợ có thêm hàng).
3. **Người hầu (một loại, gộp đầu bếp / nha hoàn):** KHÔNG thêm "việc vặt bắt buộc" rồi thuê người để bỏ nó. Người chơi: mua, bán, hỏi tin nhờ người hầu (không tốn tinh lực); sai đi hái / khai khoáng được ít hơn tự đi, có kết quả tháng sau. NPC có người hầu: tu +5 %.

### Giá trị cần thiết và giá trị tính toán
| Phần | Người chơi được gì | Tính toán | Đánh giá |
|---|---|---|---|
| Tuyển nút kề | gia đinh mới thực sự tồn tại | không đáng kể (quét khi tuyển) | nên làm |
| Vườn theo ô | nguồn dược đều, đỡ đi hái | ~30 nhà × 6 ô, so một số mỗi tháng | nên làm |
| Giống theo vùng / thương nhân | vùng khác nhau trồng khác nhau | tính một lần mỗi nút, nhớ lại | nên làm |
| Sai vặt không tốn tinh lực | đỡ thao tác, đỡ tinh lực | chỉ chạy khi bấm | nên làm |
| NPC có người hầu tu +5 % | gần như không thấy | một phép nhân | làm kèm |
| NPC tự dùng dược đúng món để luyện đan | ít thấy từ ngoài | phải thêm kho vật từng người, xét công thức mỗi tháng | chưa làm: chỉ tính «đủ dược dải d» |
| Mô phỏng từng việc vặt của gia đinh | không | đắt, nhiều trạng thái | không làm |

### Chờ chốt
- Công gia đinh 1/3 lương + cơm? Vườn là nguồn cung (không nhằm lãi)? Người hầu theo cách 3?

## Đã làm: vườn dược, tuyển nút kề, người hầu (2026-12-17, `demo/he/vuon.js`; tắt `?vuon=0`; số tạm ở `VUON.CF`, `NHA.CF2`)
- Gia đinh tuyển trong 2 chặng quanh nhà, dọn về ở, ở lại nhà. Người làm / hầu công 1/3 lương + cơm từ kho; hộ viện giữ 1,5 lương.
- Vườn: 4 ô (mức 2) / 6 ô (mức 3), mở thêm 2 ô / 600 bạc, tối đa 12. Giống theo dược mọc quanh nút + giống lạ của thương nhân.
- Tay nghề (y / đan) của người làm hoặc chủ: bậc 0 trồng dải 1, bậc 1 dải 2, bậc 3 dải 3, bậc 4 dải 4; mỗi bậc +15 % sản lượng, −7 % thời gian.
- Không chắc lãi: công trả hằng tháng, thu theo lô; bán sỉ 70 % giá chợ, chợ nút mỗi loại chỉ nhận 16, đầy thì ế trong kho. Đang tự bán thì đóng thuế 8–12 bạc/tháng.
- Chủ được giữ kho / lấy vào túi. Người nhà dùng trước khi bị thương hoặc cần cho đột phá. Có người nghề đan đủ bậc thì dược dư luyện thành đan rồi bán.
- Người hầu: NPC tu +5 %; người chơi nhờ mua, bán, hỏi sản vật (không tốn tinh lực), sai đi hái / tìm khoáng.
- Lãi thử mỗi ô mỗi tháng (chợ còn trống, chưa tính tay nghề): dải 1 ≈ 5 bạc, công một người ≈ 51 → khoảng 11 ô mới hoà; tay nghề cao, dải cao thì lãi.
- Đo 120 tháng (trước khi chỉnh sản lượng): thuê 7 người làm, 13 người hầu, 3 hộ viện (trước đó 2 + 1); 4 vườn thu 361, bán 293, ế vài lần. Lưu/nạp, tất định đạt; bot 0 lỗi.
- **Chưa làm:** rèn vũ khí ở xưởng nhà (xưởng vẫn chỉ ra bạc). Nhà trọ đóng cửa nhiều (13 lần / 10 năm).

## Đã làm: mối hàng, sa thải, hộ viện che người chơi (2026-12-17; số tạm)
- Mối hàng (`vuon.js`): một đan sư hoặc thương nhân ở nút nhà / nút kề, mua tối đa 12 món mỗi tháng, giá 85–100 % giá chợ theo thân, trả bằng bạc của họ. Thù, chết, đi xa thì mất mối. NPC tự tìm; người chơi bấm «Tìm mối» / «Thôi mối».
- Cho nghỉ phải trả đủ lương tháng đó. NPC xét mỗi quý (sau 6 tháng): người làm không sinh đủ công, hộ viện một năm không ai nhắm tới mà nhà không dư, nhà túng thì thôi người hầu; 12 tháng sau mới thuê lại. Hộ viện chỉ được thuê khi nhà từng bị nhắm hoặc dư bạc.
- Hộ viện che người chơi: đang ở nhà bị gây sự thì đỡ trước; người chơi cũng bị trộm (kẻ tham, túng ở cùng nút; ở nhà chỉ mang theo 2 tháng lương).
- Đo 120 tháng (156 NPC): thuê 3 người làm, 25 người hầu, 1 hộ viện; cho nghỉ 9 lượt; 2 mối, bán 25 món. Lưu/nạp, tất định đạt; bot 0 lỗi.
- **Còn yếu:** người làm cho vườn thuê rất ít; người hầu bị thuê rồi mất nhiều.

## Chờ chốt: người hầu đi theo
Người dùng 2026-12-17: công gấp đôi thì tác dụng quá thấp, trừ khi có việc nhà (rửa bát, quét dọn, giặt rũ).

## Đã làm: người hầu một mức chung, hộ viện mạnh hơn, mối hàng tự quyết (2026-12-17; số tạm, thay mục "Chờ chốt")
- Người hầu (chốt: không chia loại việc): nhà thuê tối đa theo mức nhà (1–3). Ở nhà mỗi người +15 % tu luyện, **chia đều** cho người trong nhà. Đi cùng (người chơi, một người) thì tinh lực tiêu hao −15 % và không còn tính vào phần ở nhà. Bỏ mức +5 % cũ; sai đi hái vẫn giữ.
- Hộ viện: không cần phòng gác. Chặn 85 % nếu không yếu hơn kẻ kia, 45 % nếu yếu hơn; phòng gác +10 %; kẻ kém từ 2 nấc thì chặn chắc.
- Mối hàng: bên mua tự quyết. Thương nhân nhận nếu có vốn; đan sư chỉ nhận khi đã quen chủ nhà; mỗi người tối đa 2 nhà; thù thì bỏ. Người chơi chỉ ngỏ lời.
- Đo 120 tháng: thuê 61 hộ viện (cho nghỉ 27), 22 người hầu, 6 người làm; hộ viện chặn 27 vụ; 2 mối, chưa bán được món nào trong lượt này. Lưu/nạp, tất định đạt; bot 0 lỗi.
- **Còn:** NPC thuê rồi cho nghỉ hộ viện khá nhiều; mối hàng bán ít; NPC chưa dẫn người hầu đi cùng.

## Đã làm: người hầu tính vào tinh lực, hộ viện đối đầu, thương lái (2026-12-17; số tạm, thay phần người hầu / mối hàng ở trên)
- Người hầu (chốt: luôn áp dụng, không dẫn đi; đi theo chỉ có hộ vệ): mỗi người bớt 15 % tinh lực tiêu hao (NPC: +15 % buổi tu), chia đều cho người trong nhà. 2 người hầu, nhà 1 người: −30 %. Chưa đặt trần.
- Kẻ nhiều của bị nhắm hơn: xác suất trộm × (bạc / 12 tháng lương), 1–3 lần. Giàu gấp đôi mốc thì kẻ tham không cần thù cũng trộm.
- Hộ viện: kẻ tới tận cửa thì luôn báo chủ; kẻ lẻn thì phát hiện theo 85 % / 45 % / phòng gác +10 %. Đã phát hiện: kém 2 nấc thì kẻ đó tự lui; không thì so sức theo chỉ số, quá yếu thế (dưới 0,6; gan / trọng nghĩa hạ mốc) thì hộ viện bỏ việc, còn lại thì đánh. Mọi sự cố thành tin: người cùng nút nghe, người nhà và họ hàng được báo.
- Bán dược: nguyên nhân mối không bán được là thương nhân (NPC quầy) không có vốn. Nay **thương lái** ở gần mua và chở tới nút thiếu nhất trong 2 chặng (cộng vào kho nút đó), giá 85–100 % giá nơi đến, trả sau khi giao, tối đa 12 món / nhà / tháng. Đan sư quen vẫn mua để dùng. Phần còn lại bán ra chợ nút. Thương đoàn đầy đủ (97–99) chưa có trong demo.
- **Sửa lỗi:** NPC xét người làm sau 6 tháng nên cắt cả cây lâu chín (10 năm không thu lứa nào). Nay xét sau trọn lứa dài nhất + 3 tháng.
- Đo 120 tháng: thu 84 dược, thương lái chở 36, ra chợ 48; hộ viện phát hiện 41, thắng 9, thua 11, bỏ việc 2; lưu/nạp, tất định đạt; bot 0 lỗi.
- **Còn:** NPC vẫn thuê người làm vườn ít (7 lượt / 10 năm), hộ viện đổi người nhiều.

## Đã làm: gia đinh mất 30 % tinh lực, người hầu cộng cho cả nhà, gia sư, giống (2026-12-17, chốt "làm theo đề xuất"; thay mức người hầu cũ; số tạm ở `NHA.CF2`, `VUON.CF`)
- Ai làm gia đinh (NPC hoặc người chơi) mất 30 % tinh lực. NPC không có thanh tinh lực (mỗi tháng 4 việc, mỗi việc số buổi cố định) nên là buổi tu ×0,7. Người chơi: chi phí ÷0,7, tinh lực dư quy tu ×0,7.
- Người hầu: cả nhà tăng cùng tỉ lệ = 30 % × tổng tinh lực người hầu / tổng tinh lực nhà, trần 40 %. Tinh lực NPC tính theo 80 + 25 × nấc.
- Gia sư (mới): +15 % tu luyện cho tối đa 3 người được gán, phải thấp nấc hơn gia sư; công 0,5 thu nhập của gia sư. Người chơi tự gán; NPC tự chọn.
- Người chơi xin làm gia đinh (trông vườn / người hầu) cho nhà NPC đang ở cùng nút; nhận công hằng tháng, nghỉ lúc nào cũng được.
- Vườn: không người làm thì cây vẫn chín và vào kho, không tự gieo lại (NPC đang ở nhà thì tự gieo). Người làm: 4 ô (bậc 3: 6, bậc 4: 8) chín nhanh hơn 30 % và gieo lại ngay.
- Giống: gia chủ mua về kho, 35 % giá một lứa; hết thì người làm báo. NPC không mua loại chợ đã đầy.
- NPC cân lợi: giá trị = tỉ lệ tu thêm × thu nhập người được hưởng × 3; hơn công thì thuê, quý sau xét lại.
- Đo 120 tháng: thuê 23 người hầu, 8 gia sư, 7 người làm vườn, 61 hộ viện; cuối kỳ còn 6 hầu, 0 gia sư, 0 người làm. Lưu/nạp, tất định đạt; bot 0 lỗi.
- **Còn (đợt chỉnh số):** vườn NPC thu về xấp xỉ tiền giống nên không nuôi nổi người làm; gia sư và người làm thuê rồi cho nghỉ; hộ viện đổi người nhiều.

## Chỉnh số vườn, gia sư (2026-12-17, tạm)
- `VUON.CF`: sản lượng dải 1–4 = 20 / 20 / 8 / 3; giống 25 % giá lứa; bán sỉ 90 %; chợ nhận 24 mỗi loại.
- `NHA.CF2`: công gia sư 0,3 thu nhập; giaTu 4; duXay 1,5; xsThue 0,3.
- Đo 120 tháng: gia sư thuê 24, cho nghỉ 10, cuối còn 4; người làm vườn thuê 8, cuối còn 2; vườn thu về 6994 bạc so tiền giống 6792. **Vườn vẫn chưa đủ nuôi người làm**: giá dược dải thấp 2–5 bạc so công ~51/tháng.

## Đang bàn: hai loại người hầu, tinh lực NPC (2026-12-17, chưa code)
- Người dùng định: người hầu ở nhà (tăng tâm lực cả nhà) và người hầu đi theo (giảm tiêu hao); chỉ tính người đang ở nút nhà, ai rời nút thì không hưởng và không vào mẫu số.
- Claude đề xuất: hai cái tính như nhau nếu cùng ở nút nhà → chỉ tách nếu người đi theo (tuỳ tùng) được gán cho một người, đi ra ngoài nút / đi săn cùng, có rủi ro bị thương.
- NPC cũng dùng 24 giờ tinh lực/tháng (`nhu_cau.js` NKH), cùng thước người chơi; hiện buff gia đinh chỉ nhân vào tu vi. Đo thử cho mọi NPC ×1,3 giờ (36 tháng): việc +33 %, bạc TB 1551 → 2126, nấc TB không đổi, trộm 287 → 239.

## Đã làm: người hầu + tuỳ tùng, NPC thêm giờ thật, người làm vườn (2026-12-17; số tạm; thay mục "Đang bàn" ở trên)
- **Người hầu:** chỉ tính người đang ở nút nhà (người hưởng và mẫu số). Trần 40 % chung với tuỳ tùng.
- **Tuỳ tùng** (mới, 1 người / nhà): gán cho một người, đi theo mọi nơi; người đó thêm 30 % × tinh lực tuỳ tùng / tinh lực mình. Công 0,6 thu nhập tuỳ tùng. Chủ bị thương thì 50 % tuỳ tùng vạ lây (trong đó 15 % chết); đang bị thương thì không đỡ được gì.
- **NPC giờ thật:** 24 giờ × (làm gia đinh 0,7) × (1 + phần được thêm) khi lập kế hoạch tháng (`NKH.lap`). Bỏ cách cũ chỉ nhân vào tu vi (gia sư vẫn nhân tu vi).
- Gia đinh không phải tuỳ tùng về lại nút nhà mỗi tháng.
- **Người làm vườn:** +4 ô, sản lượng ×1,5, trồng được cao hơn 1 dải, chăm hết mọi ô (nhanh hơn 30 %, tự gieo).
- Đo 120 tháng (NPC): vườn thu 16603 bạc, giống 6241, công 3588 → lãi; nhưng chỉ thuê người làm 1 lượt (39 tháng) vì gần như không có ứng viên quanh nhà, và chỉ 2 vườn đang dùng. Gia sư 14 lượt, tuỳ tùng 14 lượt, người hầu 26 lượt.
- Đo người chơi 24 tháng, có mối: bán 4598 bạc, công 3912, giống 2260 → lỗ ~1570, còn 657 dược ế trong kho. Chợ quanh nhà không tiêu kịp.
- Kiểm: lưu/nạp, tất định đạt; bot 0 lỗi.

## Gia đình xấu đi (2026-12-18; người dùng: «làm 1», nhiều đạo lữ, ghen, thêm tính chung tình / phóng túng)
**Đề xuất đã áp (số tạm, `demo/he/gd_xau.js`; tắt `?gdx=0`):**
- Tính gốc KHÔNG đổi. Cái đổi là hành vi = gốc − kìm (nhẫn nại, trọng nghĩa, chính trực, đang quý nhau) + dịp (dư bạc, xa vợ / chồng, ở thành). Người phóng túng kìm được thì sống như chung tình, gặp dịp thì quay lại.
- Một người nhiều đạo lữ: một người chính (cưới được), tối đa 2 người khác.
- Nguyên nhân → hệ quả:

| Nguyên nhân | Việc | Ai chịu gì |
|---|---|---|
| bị phát hiện có người khác (cùng nơi dễ lộ) | cãi | giảm quý nhau; ghi thù tình địch |
| ghen + nóng nảy / hiếu thắng, cùng nơi | đánh ghen (`XH.thach`) | bị thương, có thể bị quan bắt như thách đấu |
| túng bạc, nóng nảy | cãi vã | giảm quý nhau |
| quý nhau cạn | bỏ nhau | ra khỏi nhà chung; thù nhẹ |
| cha mẹ khắt khe, người yêu của con không xứng | áp đặt | con nghe thì chia tay; con bướng thì cãi |
| cãi nhiều với cha mẹ | từ mặt | mất phần thừa kế; lâu ngày cùng nơi có thể làm hoà |

Trẻ dưới 18 chỉ là bản ghi, không dính vào phần này.

**Đo 60 tháng Đại Dực (sau chỉnh):** cãi 18, đánh ghen 8, làm lành 56, bỏ nhau 3, từ mặt 1, làm hoà 2, 5 người có ≥ 2 đạo lữ, 0 lỗi; lưu/nạp + tất định đúng. Chỉnh: dứt tình / từ mặt cần ≥ 2 lần cãi chưa làm lành (trước đó nguội tự nhiên làm bỏ nhau quá nhiều). Chưa làm: người chơi chủ động chia tay / nhận lỗi; hiện người chơi chỉ chịu ghen (bị cãi, đạo lữ dứt tình).

### Sửa 2026-12-18 (người dùng): bot tự cân nhắc, không tung số riêng
Bản đầu của `gd_xau.js` áp bằng code (xác suất theo tag + ngưỡng cứng) và dùng nhầm khoá tag (`hay_thu_vat`, `bao_thu_ban_mon` không có; tag đúng là `hay_ghet`, `giu_mon`). Bản mới:
- Mười ba hành động `gd_*` nằm trong `hanh_dong.json` (`ai: ["npc_gd"]`, không lẫn vào việc hằng ngày): yên ổn, cãi, làm lành, dứt tình, từ mặt, đi lại với người khác, ghen làm ầm, đánh ghen, chấp nhận, dứt với người phụ mình, áp đặt, nghe lời, cãi lại. Mỗi quan hệ mỗi tháng gọi `CHON.chon` một lần giữa các hành động hợp quan hệ đó.
- Điểm = công thức tag (tính cách) × bối cảnh. Bối cảnh lấy từ hảo cảm, độ hợp `QH.hop` (tag hai người), cùng nơi, túng bạc, dịp. Có tag nền `gd_nen` để việc yên ổn không bị nhiễu lấn.
- Bỏ: đếm lần cãi, ngưỡng "≥ 2 lần cãi", công thức `khắt khe` / `bướng` tự đặt, tung số làm lành / từ mặt.
- Hảo cảm cao thì ít cãi; hai đạo lữ của cùng một người đủ quý nhau thì chấp nhận nhau, không ghen. Độ hợp tag làm hảo cảm trôi lên / xuống mỗi tháng khi ở cùng nơi (cha con giống tag thì hợp, ít xung đột).
- Phần còn là cơ chế thế giới (không phải quyết định của bot): bị lộ (tung số theo cùng nơi / xa), kết quả đánh ghen (`XH.thach`), tách nhà khi bỏ nhau.

### Dân số (người dùng 2026-12-18) — `demo/he/tre_nho.js`
- MIN = dân đầu ván × `CF.min` (1), MAX = × `CF.tran` (1,35; tính cả con đang lớn). Chết mà số người sống dưới MIN thì sinh một người 18 tuổi không gia phả (`VD.sinh`); từ MIN trở lên thì không bù. Sinh đẻ không bị MIN chặn; chạm MAX thì thôi sinh.
- Chỗ buôn bán, thợ (`slot.vo`) vẫn luôn được lấp để kinh tế không hụt; chưa theo MIN.
- Đo 120 tháng Đại Dực: dân 201 → 202 (MIN 201, MAX 271), thay người 78, sinh đẻ 5, con đủ 18 tuổi 3, MAX chưa chạm, 0 lỗi. Gần như toàn bộ dân số giữ bằng người mới không gia phả, sinh đẻ rất ít (tốc độ sinh để lúc cân bằng).
- Chưa làm: con thừa hưởng tag cha mẹ mạnh hơn (hiện chỉ lấy tag chủ đạo ×0,7); giới thiệu đạo lữ giữa các NPC (có giới thiệu thầy / bạn ở `tim_den.js`, chưa có cho đạo lữ).

### Giới thiệu đạo lữ, hôn nhân kéo gia phả, mức sàn hảo cảm người nhà, đo kinh tế (2026-12-18, người dùng)
- **Giới thiệu** (`gd_xau.js`, hành động `gd_gioi_thieu`): người thân / bạn quý một người độc thân, quen một người độc thân khác giới cùng nơi, hợp tính → bot cân nhắc giới thiệu; hai người quý nhau thêm 14 và quen nhau. Mỗi người xét nửa năm một lần. Chỉ NPC giới thiệu; chưa có nút để người chơi giới thiệu.
- **Hôn nhân** (`quan_he_nha.js`): người con gái về nhà chồng (nếu chỉ nhà vợ có cửa nhà thì chồng về đó). `QHN.giaPha`: người cưới tăng hảo cảm với bậc trên bên kia mạnh nhất (cha mẹ ×1, anh chị ×0,6, em ×0,4, con ×0,3, gốc 10); hai bên gia phả quý nhau thêm theo cùng tỉ lệ (gốc 4). Người chơi cầu hôn chưa gọi `giaPha`.
- **Mức sàn hảo cảm người nhà** (`gd_xau.js`, `san`): luật phai của `quan_he.js` không phân biệt người nhà (cha mẹ con ở xa nhau 60 tháng về 0). Nay vợ chồng ≥ 55, cha mẹ con ≥ 50, anh chị em ≥ 35, trừ khi vừa cãi hoặc đã từ mặt.
- **Đo Đại Dực 60 tháng, 156 người**, cùng hạt 1 (ba nhánh): không gia đình (xoá gia phả đầu ván, tắt `gdx`, `tre_nho`, `qhn`): bạc TB 2520 / trung vị 1557 / nghèo (<3 tháng lương) 18 / có nhà 49; có gia đình tắt `gdx`: 2447 / 1474 / 22 / 49; có gia đình + `gdx` + giới thiệu + hôn nhân mới: 2370 / 1634 / 22 / 40. Người có gia đình trung vị cao hơn 25–35% người không có nhưng đó là chọn lọc (gia đình dựng cho người lớn tuổi, đã ổn). Nuôi con là hố tiền thuần (~12 nghìn bạc / 60 tháng, không trả cho ai). Kết luận: gia đình hiện gần như trung tính về kinh tế, chưa tạo lợi thế kinh doanh riêng. Mỗi nhánh chỉ một lần đo.

### Chỗ dựa vào cân nhắc hậu quả, người thân ra mặt, quỹ chung nhà (2026-12-18, người dùng)
**Hiện trạng (đọc `hau_qua.js`):** `HQ.can` chỉ tính đồng minh của đích (`dongMinh`: người cùng nút hảo cảm ≥ 55 hoặc cùng thế lực, tối đa 0,6), không phân biệt người nhà, không tính người nhà ở xa, không tính chỗ dựa của kẻ ra tay. Người thân đích chỉ phản ứng sau khi đích chết (`bao_thu.js`) hoặc khi bị bắt cóc (`bat_coc.js`).
**Nguyên nhân → hệ quả (ma trận):**
| Mặt | Thay đổi |
|---|---|
| Kẻ ra tay | gia phả mạnh / nhiều bạn cùng nút → bớt e dè (trừ vào giá, tối đa 0,5); đích có gia phả mạnh → giá tăng (người nhà tính nặng hơn bạn, người nhà ở xa tính nửa vì sẽ kéo tới) |
| Đích | người nhà / bạn thân cùng nút tự cân nhắc (CHON): ở yên / lên tiếng / ra tay (qua `HQ.can` thách đấu) |
| Kẻ ra tay bị ra mặt | hận người ra mặt tăng; bị thách đấu thì chịu hậu quả thách đấu sẵn có (thương, tiếng, quan nha) |
| Người chứng kiến, thế lực | ghi sổ sự như thách đấu thường (`XH.thach`), tin lan sẵn có |
| Kinh tế, dân số | không đổi bạc; thách đấu có thể làm bị thương / chết sẵn có |
| Lưu / nạp | chỉ ghi một con trỏ sổ sự `S.gd.gdxSu`; không lưu hàm |
**Quỹ chung nhà** (`quy_gia_dinh.js`): kho bạc nhà (`h.kho.bac`) vốn ai ở nhà cũng cất / rút tự do. Thêm sổ góp `h.gop` (cất vào +, rút −); gia chủ = người còn sống đầu danh sách nhà. Con lớn trong nhà, ở nút nhà, tự cân nhắc (CHON `gd_gop` / `gd_giu`) có góp một phần phần dư không. Người nhà rời nút nhà thì xin tiền đi đường: gia chủ cân nhắc (`gd_dong_y` / `gd_tu_choi`); đồng ý được lấy tới mức cần, từ chối vẫn lấy phần của mình theo tỉ lệ `CF.chia` của số đã góp.

**Đã làm (2026-12-18):**
- `hau_qua.js`: `dongMinh` (chỗ dựa của đích) và `chongLung` (chỗ dựa của kẻ ra tay, trừ vào giá): người nhà tính nặng hơn bạn (0,2 / 0,12; kẻ ra tay 0,08 / 0,05), người nhà ở xa tính nửa phần, mạnh hơn đối phương thì nặng hơn. Trần: đích 0,8, kẻ ra tay 0,25 (`CF.dm`, `CF.cl`). Đo 1578 cặp cùng nút (thách đấu): cho ra tay 114 → 171 (+50%); thử trần 0,5 thì lên 240 (+110%) nên hạ xuống. Chỗ dựa phía đích hầu như không đổi kết quả vì trần cũ 0,6 đã gần bão hoà.
- `gd_xau.js` `raMat`: mỗi tháng quét sổ sự mới (trộm / thách đấu / mưu hại / hãm hại); người nhà / bạn thân (≥ 60) của đích cùng nút, tối đa 3, cách 3 tháng một lần, tự cân nhắc ở yên / lên tiếng (hận kẻ gây sự +12) / ra tay (qua `HQ.can` thách đấu rồi `XH.thach`). Đo 60 tháng: lên tiếng 157, ra tay 1; chết 30 (không tăng). Chưa có: chỉ điểm giữa NPC (chưa có cơ chế nào dùng tin đó).
- `quy_gia_dinh.js`: con lớn ở nút nhà tự cân nhắc góp 40% bạc dư vào kho nhà; rời nút nhà thì xin tiền đi đường, gia chủ cân nhắc, đồng ý được đủ phần cần, từ chối vẫn lấy 30% phần mình đã góp. Thử ép một người rời nút: xin 1, bị từ chối, lấy 300 từ sổ góp 1000. Trong 60 tháng tự nhiên chưa có lần xin nào vì người rời nút thường còn đủ bạc đi đường.
- Sổ góp `h.gop` ghi cả phần cất / rút sẵn có của `nha_cua.js`.

### Chỉ điểm giữa NPC và lợi kinh doanh của gia đình (2026-12-18, người dùng: «vì sao chỉ điểm NPC không có tác dụng? tạo cơ chế đó»)
**Đính chính:** lần trước tôi hiểu «chỉ điểm» là báo tin / mật báo nên bảo chưa có cơ chế dùng. Trong game này «chỉ điểm» là chỉ dạy tu luyện, võ công (`chi_diem` ở `biet.js`, `tim_den.js`). Giữa NPC chỉ có hai đường: người tài được hút tới xin giáo (`suc_hut.js`, `NHQ.tuVi` một buổi, mỗi người dạy tối đa 3 lần / năm) và thầy trò. Người nhà, bạn thân dạy nhau thì chưa có; chí hướng «bồi dưỡng đệ tử» (`boi_duong`) cũng không có hành vi nào dùng. Nên người nhà mạnh hơn không giúp người nhà yếu đi nhanh hơn.
**Chỉ điểm (mới, `chi_diem_npc.js`):** người cao nấc hơn ít nhất 1, cùng nút, với người nhà / thầy trò / bạn thân (hảo cảm hai chiều ≥ 60) thấp nấc hơn: bot cân nhắc (CHON `gd_chi_diem`) có chỉ dạy một buổi không; người học được một buổi tu luyện (`NHQ.tuVi`), người dạy tốn lượt (tối đa 6 lần / năm), hai bên quý nhau thêm.
**Lợi kinh doanh gia đình (số hiện đo: gần trung tính):**
1. Nuôi con nay trả cho người sản xuất (`LT.thu`), không còn là hố tiền thuần.
2. Mua lương cho kho nhà số lượng lớn (nhà từ 2 người trở lên) rẻ hơn mua lẻ (`CF.si`).
3. Thuê người làm / hầu ưu tiên người nhà (người thân của chủ nhà), trả công thấp hơn (`CF.luongNha`): vừa bớt chi phí cho nhà, vừa cho người nhà túng việc làm.

**Đo 60 tháng Đại Dực sau khi làm (cùng hạt 1):** không gia đình: bạc TB 3313 / trung vị 1788 / nghèo 14, kho nhà 235 nghìn; có gia đình: 2856 / 1854 / 10, kho 229 nghìn. Người có gia đình trung vị 2266, người không có gia đình cùng ván 1678 (chọn lọc: gia đình dựng cho người lớn tuổi). Trung bình chênh vì vài người giàu nhất (nhiễu), trung vị và số người nghèo mới đáng tin: +4% và −4 người nghèo.
Chỉ điểm: 317 lượt (bạn 265, thầy trò 42, người nhà 10), 568 buổi tu luyện. Người nhà cao nấc hơn cùng nút hiếm (10 lượt) nên phần lớn chỉ điểm là giữa bạn. Cả ván tăng nấc TB 0,88 so với 0,93 (control không có `gdx` nên không có chỉ điểm): chưa thấy tu luyện nhanh hơn trên toàn ván; một lượt chỉ là 1–3 buổi.
Tiết kiệm mua lương sỉ: 10,9 nghìn bạc / 60 tháng (~90 bạc / người, ~4% trung vị). Nuôi con 12,7 nghìn nay chảy về người sản xuất (`LT.thu`). Thuê người nhà làm công: 0 lượt (người nhà túng hiếm khi cùng nút nhà có việc).

### Nhiều xưởng theo số thợ (2026-12-18, người dùng: «cho nhà có nhiều người làm được nhiều công trình hơn»)
Trước đây mỗi nhà chỉ một xưởng (`h.ct.xuong = 1`), đông người hơn cũng không thêm lợi. Nay `h.ct.xuong` là số xưởng (1..`CF.xuongMax`=3), mỗi xưởng cần một thợ: thợ = người làm thuê + người nhà có nghề đang ở nhà (`NHA.duXuong`). Thu = lương thợ × `xuongLai` × cạnh tranh × min(số xưởng, số thợ); thuế và lỗ tính theo số xưởng; cạnh tranh (`canh`) đếm đủ số xưởng cùng nút. NPC chỉ xây thêm khi lãi xưởng thêm × `hoanVon` bù được vốn; người chơi có nút «Xây thêm xưởng». Vườn / nhà trọ vốn đã tăng theo mức nhà, chưa đổi.
Đo 60 tháng Đại Dực: 0 lỗi, lưu/nạp đúng; chỉ 2 xưởng cả ván (1 nhà có 2 xưởng), 2 xưởng đóng vì lỗ. Cơ chế chạy nhưng hiếm dùng: xưởng vốn ít được xây (lãi thấp so vốn) nên chưa thấy tác động lên bạc chung (trung vị 1604). Tinh chỉnh lãi xưởng để sau, theo yêu cầu «tinh chỉnh số để sau».

### Quyền quyết định nhà cửa (2026-12-18, người dùng: «cả người chơi, làm đầy đủ»; `quyen_nha.js`, `?qn=0`)
**Nhân quả:** trước đây nhà NPC tự nâng / xây / thuê người theo xác suất như một thực thể, người nhà (con, vợ chồng) không có tiếng nói; nhà người chơi thì chỉ người chơi bấm, người nhà ở chung không góp, không xin. Người chơi không có đường làm người nhà của NPC.
**Gia chủ** = người sống đứng đầu `h.ds` ('nc' = người chơi). Việc lớn: nâng nhà, xây, thuê người, bán nhà, rút quỹ vượt phần góp.
- *NPC gia chủ:* một nửa số việc gia chủ tự quyết (`tuQuyet` .5); nửa kia do một người nhà ở nút đề xuất, gia chủ cân nhắc qua CHON (`gd_dong_y` / `gd_tu_choi`, theo hảo cảm gia chủ→người xin, quỹ đủ không, tính cách). Bị từ chối: người xin giảm quý gia chủ 2, nhà nghỉ xin loại đó 3 tháng.
- *Người chơi gia chủ:* người nhà ở nút (bot CHON `gd_de_xuat` / bình yên, cách nhau ≥4 tháng, tối đa 3 đề xuất) gửi đề xuất xây / thuê / nâng vào hộp thư nhà; người nhà góp quỹ chung (như nhà NPC), rời nút nhà thì xin tiền đi đường. Người chơi về nhà bấm đồng ý (chi từ quỹ trước, thiếu thì bạc mình) hoặc từ chối (từ chối / 3 tháng im lặng: người xin tiền vẫn lấy 30% phần góp, giảm quý 1–2). Nút «Chi từ quỹ trước» cho việc tự làm.
- *Người chơi làm người nhà (ở nhờ):* xin gia chủ NPC có hảo cảm ≥30 cho ở (CHON); việc lớn thành lời xin trả lời ngay, chi chỉ từ quỹ nhà; không bán được nhà; rút quỹ quá phần mình góp phải xin (từ chối: chỉ lấy lại phần góp); dọn ra riêng: gia chủ cân nhắc phần mang đi (đồng ý: phần góp hoặc 20% quỹ; từ chối: 30% phần góp), mua nhà riêng cũng theo luật đó.
**Không làm:** người chơi không bị chặn việc mình làm trên nhà mình; không thêm sự kiện nhắm trẻ nhỏ.
**Kết quả (Đại Dực, 60 tháng, hạt 1):** 0 lỗi, lưu/nạp + tất định đúng, bot 7 nước 60 ngày 0 lỗi. Nhà NPC: 382 việc gia chủ tự quyết, 109 đề xuất của người nhà (60 được, 49 bị từ chối, 9 nhà đang trong thời gian chờ xin lại). Kịch bản người chơi: ở nhờ (bị từ chối 1 nhà, được 1 nhà), cất / rút trong phần góp tự do, rút vượt phần góp phải xin, không bán được nhà, nâng nhà chi 3600 từ quỹ nhà không đụng bạc mình, dọn ra mang phần được cho. Nhà người chơi có 3 người nhà: 5 đề xuất trong 24 tháng, duyệt thuê hộ viện chạy, không duyệt thì hết hạn 3 tháng; quỹ chung nhận ~8000 bạc góp.
Tinh chỉnh: CHON `gd_de_xuat` rất nhạy với trọng số (binh_yen 0,7 vs đề xuất 0,3 → 6–17% mỗi lượt xét; 1,0 trở lên thì không bao giờ). Số tạm trong QN.CF, để sau.

### Gia phả kéo theo: thù, ơn, cho đồ, phá nhà, cầu hôn của người chơi (2026-12-18, `gia_pha_keo.js`, `?gpk=0`)
**Có sẵn:** `bao_thu.js` đã cho người nhà / bạn thân nạn nhân bị giết mang mục tiêu báo thù (người nhà xếp đầu); `gia_dinh.js` có `GD.than/GD.nguoiNha`. **Thiếu:** chỉ vụ giết mới lan sang người nhà; trộm, thách, mưu, hãm, cướp không lan; người báo thù không biết chỗ kẻ thù thì chỉ ngồi chờ; không có phá nhà; bạn bè không cho đồ; người chơi cầu hôn thành không kéo hảo cảm người nhà.
**Nhân quả đã xét:** nạn nhân (người nhà mất quý kẻ hại), kẻ hại (thêm kẻ thù, dễ bị người nhà báo thù qua HQ.can), người chứng kiến (không đổi), chính quyền (phá nhà qua `HQ.can('thach')`; bị chặn thì bỏ), tin đồn (ghi `XH.ghi`), kinh tế (phá nhà hao 30% quỹ, nửa kho lương, đóng cơ sở; cho đồ chỉ chuyển bạc, không sinh tiền), nhật ký sự kiện (`pha_nha`, `diet_mon`), lưu/nạp (cursor `S.gd.gpkSu`, `mt.pha`, `S.gd.diet` đều nằm trong `S.gd` / NPC).
**Làm:**
1. Thù lan: mỗi vụ hại trong `S.su` → người nhà nạn nhân (≤8 người, trừ người nhà của kẻ hại) tăng hận, giảm quý kẻ hại theo mức hại (giết 25 … trộm 4) × độ thân × tính cách. Giết ≥2 người cùng gia đình: «diệt môn», hận ×2 và ghi tin.
2. Ơn lan: cứu / chuộc / chữa → người nhà người được giúp quý người giúp.
3. Tìm nhà báo thù: người báo thù không biết chỗ thì tới nhà kẻ thù.
4. Phá nhà: người báo thù ở nhà kẻ thù, kẻ thù vắng, hận ≥70 → CHON `gd_pha_nha` (tàn bạo / tà ác / hận sâu) → hao kho, đóng cơ sở, kẻ thù hận thêm 20; cách nhau 6 tháng.
5. Cho đồ: người dư ≥8 tháng lương cho người thân (người nhà hoặc quý hai chiều ≥60/50) cùng nút đang túng (<2 tháng lương) qua CHON `gd_cho_do`, 20% bạc, tối đa tới 3 tháng lương của người nhận.
6. Cầu hôn thành: người nhà của người được cưới quý người chơi +8 × độ thân (cha mẹ mạnh nhất).
**Kết quả (Đại Dực 60 tháng, hạt 1):** 0 lỗi, lưu/nạp + tất định đúng, bot 7 nước 60 ngày 0 lỗi (64 lượt thù lan). Thù lan 362 lượt, ơn lan 42, cho đồ 8 lượt (3987 bạc), tìm nhà báo thù 1. **Chưa thấy** phá nhà và diệt môn trong 60 tháng: báo thù ra tay hiếm, hận phải ≥70 lại phải đúng ở nhà kẻ thù lúc kẻ thù vắng nên các nhánh đó chạy được trong code nhưng chưa quan sát. Cầu hôn của người chơi: thử cưới một NPC, người nhà tăng hảo cảm người chơi (hon_nc_gia_pha = 1; hảo cảm NPC→người chơi có chặn ở 100).

## Cạnh tranh kinh doanh giữa người (2026-12-18): hợp tác / ganh đua / thù hận → hành động tiêu cực
Người dùng: phá nhà chủ yếu do thù hận cá nhân với thành viên gia đình; cùng loại nhà nhiều thì ảnh hưởng kinh tế chung → tạo quan hệ cạnh tranh (thù hận, ganh đua, hợp tác) theo bạc, ảnh hưởng, đầu mối; hận cạnh tranh có thể dẫn tới hành động xấu. Code: `demo/he/canh_tranh.js` (CTR, `?ctr=0`), sửa `nha_h2.js` (`NHA.heCanh`), `vuon.js` (`h.moiCam`), `gia_pha_keo.js` (phá nhà mở rộng), hanh_dong `gd_ct_che`, `gd_ct_ham`.
- Ai với ai: chủ các cơ sở cùng loại, theo đúng `canh()` (xưởng cùng nút, vườn cùng nước), tối đa 8 nhà mạnh nhất mỗi nhóm. Độ chật s = 1 − `NHA.canh`.
- Hợp tác: người nhà, hoặc hảo cảm hai chiều ≥ 50 → mỗi người hợp tác kéo hệ số chật về 1 thêm 25% (tối đa 60%), quý nhau +1/tháng, ganh nguội nhanh.
- Ganh đua `S.gd.ctr['a>b']` (0–100): tăng mỗi tháng = 6 × s × (1,6 nếu B mạnh hơn A) × tính cách A (hay ghét, hiếu thắng, ai kị, tham tăng; nhân từ, nhẫn nại giảm), trừ 3 nguội. «Mạnh» = bạc nhà (log) + nấc chủ + mối hàng. g ≥ 50 thì hận cá nhân +3/tháng.
- Hành động tiêu cực (bot, CHON cạnh `gd_binh_yen`): g ≥ 30 nói xấu (cổng `HQ.can('che')`, hận +6, hàng giảm ×0,92 hai tháng); g ≥ 50 thêm hãm hại (tốn 6× lương, cổng `HQ.can('thach')`; thành công theo bạc/nấc/mối hai bên: vườn có mối thì **chặn mối** 6 tháng, còn lại giảm ×0,7 ba tháng; bị lộ 35% (thất bại luôn lộ) → nạn nhân hận +8/+12, `SU.ghi('ham')` nên người nhà hận lan qua gia phả).
- Phá nhà: ngoài người báo thù, ai có hận cá nhân ≥ 70 với người có nhà, đứng ở nút nhà đó, người ấy vắng → CHON `gd_pha_nha` (cũng gồm hận do cạnh tranh làm ăn).
- Ma trận hệ quả: nạn nhân (hận, thu giảm, mất mối), kẻ ra tay (mất bạc, bị lộ), người nhà nạn nhân (hận lan), nhà chức trách (`HQ.can` chặn), tin đồn (XH.ghi), người chơi là nạn nhân (nhật ký, không bond), lưu/nạp (`S.gd.ctr`, `h.ctHT/ctHai/moiCam`).
- Đo Đại Dực 60 tháng tự nhiên: hợp tác 42, ganh đua tối đa 20 (chưa chạm 30: thị trường nhỏ, chưa chật), 0 lỗi. Ca ép g=80–85: nói xấu 24, hãm 6 (thành công 3, lộ 3, chặn mối 2, tốn 12 240 bạc), thù lan +152; ở Dực Kinh cổng `HQ` chặn hết hãm (6/6) — ép bỏ cổng mới thấy. Ca ép phá nhà do hận cá nhân (P không báo thù): phá được, `pha_nha_han`=1. `DO.kiemTra` luuNap/tatDinh/tkMoiMoc true; bot 7 nước 0 lỗi.
- Chưa làm: «tìm nhà» cho người hận thường (hiện chỉ phá khi tình cờ ở nút nhà); thuê trộm, hối lộ; nhà trọ/trại chưa vào cạnh tranh vì `canh()` mới tính xưởng, vườn.

## Tìm nhà cho người hận thường (2026-12-18)
Trước chỉ người đang báo thù mới "tìm nhà". Giờ ai có hận cá nhân ≥ 70 (kể cả hận do cạnh tranh làm ăn) với người có nhà ở nút khác, người ấy đang vắng nhà → đi tới nhà đó.
- `GPK.timNha(p, node, toi)` (gia_pha_keo.js) gắn vào bảng ưu tiên `di_chuyen.js` thành lý do `tim_nha` (sau `tru_ta`, trước `hop_dong`). Điều kiện: nhà ≠ nút hiện tại, chủ nhà vắng, `HQ.can('thach')` không chặn, đường đi trong 8 chặng, chưa tìm/phá trong 6 tháng, CHON `gd_pha_nha` cạnh yên ổn (khoá 'tim').
- Tới nơi thì `pha()` cân nhắc lại bằng CHON (khoá 'pha'). Dùng chung `hanDs()` (cặp hận ≥ 70, tính 1 lần/tháng) và `muonPha()` cho cả hai.
- Ma trận hệ quả: người đi (mất tháng đi lại, bị `HQ` cản), chủ nhà (kho −30%, cơ sở đóng, hận lại +20), người nhà chủ nhà (hận lan qua `SU 'pha_nha'`), tin đồn (`XH.ghi`), lưu/nạp (`p.timT`, `p.phaT` trên NPC).
- Đo: ca ép (hận 95, chủ nhà vắng): đi tìm nhà 1 chuyến, tới nơi rồi phá 4 lần (đặt lại cooldown), `pha_nha_han`=4; `DO.kiemTra` luuNap/tatDinh/tkMoiMoc true; bot 7 nước 0 lỗi.
- Lưu ý: hận nguội rất nhanh (95 → 77 chỉ sau một tháng), nên chuyện tự nhiên chỉ xảy ra với hận mới và nặng; muốn thù dai phải đổi cơ chế nguội (chưa động, tinh chỉnh để sau).

---

# Bổ sung 2026-12-19 (B5): người chơi cưới, mang thai, có con

- **Cưới:** đã có từ trước (`quan_he_nha.js` «Cầu hôn»: hảo cảm ≥ 80, lễ 4 tháng lương; vợ chồng về chung nhà).
- **Song tu (người chơi):** nút «Song tu» với đạo lữ cùng nút, cách `QHN.CF.songCach` (1) tháng; tu thêm công pháp đang luyện ×`songHs` (3) mức chỉ điểm, tốn 3 giờ; đặt `S.nm.songT`.
- **Tuỳ chọn «Có con»:** nút bật / tắt `S.nm.coCon` (mặc định TẮT), chỉ hiện với vợ chồng.
- **Mang thai** (`tre_nho.js` `TRE.thaiNc`): chỉ khi vợ chồng + bật «Có con» + có song tu trong `songGan` (3) tháng + cùng nút + tuổi mẹ + dân số / số con / giãn sinh như NPC; xác suất `xsThai` 0,35 mỗi tháng; tin vui bằng nhật ký; sau `thaiThang` (9) tháng sinh con (bản ghi như mọi con nhỏ, đủ 18 mới thành NPC). Bỏ sinh ngẫu nhiên cho cặp có người chơi. Tối giản: thai không có hiệu ứng tâm lực riêng.
- Kiểm: ép đạo lữ nữ, 16 tháng: có thai tháng 0, sinh tháng 9, nút hiện đúng; DOL 4 làng đạt.

## Đã làm: bảng tuyển gia đinh (2026-12-27; `demo/he/thue_bang.js`, số tạm ở `TBANG.CF`)
Người dùng: thuê phải là treo bảng, NPC tự cân nhắc đến xin; chọn một người ở gần là ép buộc. Áp cho người chơi và NPC chủ nhà (người làm vườn / xưởng / nhà trọ, hộ viện, hầu, gia sư, tuỳ tùng). Thay nhánh chọn thẳng trong `thueNguoi` (còn lại chỉ khi `?bang=0`).
- Treo: vai + công ×1 / 1,25 / 1,5 / 2; đơn đến từ tháng sau, người xin cân nhắc lại mỗi tháng, mỗi người chỉ nộp một bảng (nơi điểm cao nhất).
- NPC chủ nhà: chọn trong người nộp theo thứ tự cũ (người nhà trước), rồi so lợi với công như cũ; không ai xin thì tăng công tới trần; quá 6 tháng gỡ.
- Yếu tố mới: `cong_du`, `mat_gio_tu`, `doi_cho_o`, `rui_ho_ve`, `hop_tay_nghe`, `ha_minh_duoi` (người đại cảnh giới cao ngại làm thuê cho người thấp hơn); dùng lại `cong_viec` (mở rộng: nhận công theo bảng), `tu_ai_lam_hau`, `quy_nguoi`.
- Sửa cùng ngày (người dùng hỏi về giá 30 % tinh lực và mặc cả): người đang tu tính giá phần tinh lực mất = `matDinh × lương × giaTu` (bằng giá chủ nhà tính), người không tu = `matDinh × lương`. Công theo bảng không nhân xác suất được nhận; người dư vẫn quý tiền 0,4.
- Mặc cả: giá sàn (mức công thấp nhất còn muốn đi) + phần thách theo tính cách tới +30 %; quá 1,5× giá treo thì không nộp. «Nhận» trả đúng giá đòi.
- **Còn lệch (chờ chốt lương gốc):** gia sư 0,3 lương cho 30 % tinh lực nên không ai xin; hộ viện 1,5 lương nên rất đông.
