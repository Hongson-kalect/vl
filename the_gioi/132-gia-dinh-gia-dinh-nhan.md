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
