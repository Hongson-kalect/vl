# 160 — Hành động tu luyện theo chặng, gắn với thế giới (đặc tả, 2026-12-21)

> **Trạng thái: ĐÃ DUYỆT 2026-12-21** (người dùng: «Cứ làm theo đề xuất»: 4 câu §6 theo (a), ghi ở `CAN-DUYET-LAI.md`); linh địa đặt lại theo bản đồ 7a ở `163`; **T1 đã code 2026-12-23** (`demo/he/cach_tu.js`, ghi chú §4), T2–T3 chưa. Đặc tả đi kèm `159` (§3.9): dùng chung khuôn hành động `159` §3.6 và làm cùng đợt D1–D2. Viết trên Claude Duet (không chạy game); mọi số **tạm**. Phạm vi **Đại Dực trước**.
> Người dùng 2026-12-21: «phần tu hành có các hành động tu luyện cho từng nấc, hiện tại đang chỉ dùng ‹tu luyện›, nên thiết lập các hành động này cùng các hành động thế giới».
> Nguồn: `144` (quy trình tu hành; §1 «mỗi phần cần tu là một hành động thật trong game hoặc mini game. Bản thử: nút Tu hành tăng %»; §4 bảng hành động tu theo chặng; §6 mini game), `150` (K1–K3, trần chậm 25 %), `155`, `157`, `158`, `159`; code `tu_hanh.js` (`TUH`: một nút «Tu hành» +10 % / lần, tốn 10 % tâm lực, `hsBuoc` 0,25–2,5), `chi_so.js` (7 việc luyện chỉ số **đã gắn nơi**: bao cát, đứng tấn, mai hoa thung, chạy núi, ngâm thuốc, nơi cực đoan, quán tưởng), `tu_dai.js`, `hap_thu.js`, `bi_tich.js` (thầy +30 %).

## 1. Đích
Tu luyện ở mỗi chặng là **việc làm ở một nơi cụ thể**, cần đúng thứ (vật, thầy, mùa, linh khí), nên người chơi và NPC **phải đi, phải tìm, phải quen người** để tu nhanh. Đây cũng là lý do lớn nhất để bản đồ có ý nghĩa (`159` §3.8).

## 2. Hiện trạng
- Thanh tu hành, bình cảnh, bán bộ, phá quan, mini game (tạm nút Đạt / Hỏng) đã chạy (`tu_hanh.js`, H1–H3). Hành động: **một nút «Tu hành»**, ở đâu cũng như nhau.
- `144` §4 đã viết hành động tu cho từng chặng nhưng chưa thành hành động.
- Mẫu đã có để theo: `chi_so.js` gắn mỗi việc luyện chỉ số với loại nơi (võ quán, bãi ngoài, y quán…).
- NPC: tu bằng số mỗi tháng (`TH.npcThang`, `TUH.CF.npc`), gặp vật theo xác suất vì «chưa có nơi lấy vật (phần Thế giới)».

## 3. Thiết kế

### 3.1 Hành động theo chặng
Mỗi hành động: nơi làm được, vật / điều kiện, hệ số so với «Tu hành» cũ, mini game nếu có. Số **tạm**.

| Chặng (nấc) | Hành động | Nơi | Cần | Hệ số |
|---|---|---|---|---|
| Phàm Phu (1) | Lao động nặng | ruộng, bến, mỏ, xưởng (theo nghề nút `159` §3.7) | — | ×0,8, **có công** (bạc) |
| | Học quyền | võ quán, sân làng | — | ×1 |
| Ngoại Luyện (2–4) | Đánh mộc nhân | võ quán, diễn võ trường | — | ×1 |
| | Việc nặng | mỏ, đốn gỗ, khuân bến | — | ×0,8, có công |
| | Luận võ nhẹ / săn thú bậc 0–1 | võ quán, bãi săn (`157`) | — | ×1,2, có rủi ro thương |
| | Ngâm thuốc rèn thân | y quán, nhà riêng | dược dải 1 | ×1,3 |
| Nội Tức (5–7) | Tĩnh toạ vận khí | tĩnh thất, miếu, nơi yên (rừng, núi) | — | ×1 (ồn: thành, chợ ×0,6) |
| | Tham ngộ công pháp | tàng kinh, nhà riêng | công pháp cần học | ×1,2 (M6) |
| | Nghe giảng | nơi thầy ở | thầy (K3) | ×1,5, một lần / tháng |
| Thông Mạch (8–11) | Dẫn mạch bằng thuốc | y quán, tĩnh thất | đan / dược dải 2–3 (`155`) | ×1,4 (M2) |
| | Ngâm suối nóng / hàn đàm | nơi có địa hình đó (`159` §3.7) | — | ×1,3 |
| | Thầy dẫn mạch | nơi thầy ở | thầy cùng tâm pháp, nấc cao hơn | ×1,6 |
| Hoá Kình (12–15) | Nén kình dưới thác, vách núi | địa hình thác / vách | — | ×1,3 (M3) |
| | Đối luyện với cao thủ | võ quán, tông môn | người nấc cao hơn chịu luyện (quen người) | ×1,5 |
| Đại Tông Sư (16–18) | Hấp thụ linh khí một hành | **linh địa của hành đó** (Kim: mỏ; Mộc: rừng cổ; Thủy: sông hồ, biển; Hỏa: núi lửa, Hẻm Nham Hỏa; Thổ: núi đá, cổ mộ) | — | thanh hành đó chỉ lên ở linh địa hành đó (`144` §4) (M5) |
| Cực Cảnh (19) | Luyện tâm, bế quan | linh địa, tĩnh thất bản môn | đạo tâm | ×1 (M6) |

- **Ở đâu cũng còn «Tĩnh toạ» cơ bản** ×0,6 (§8 câu 1), để không ai bị kẹt vì xa nơi hợp.
- **Thế lực:** tĩnh thất / tàng kinh bản môn cho thành viên ×1,2 thêm; người ngoài trả phí hoặc cống hiến (`K3b`).
- **Mùa:** hấp thụ Mộc mùa xuân, Hỏa mùa hạ, Kim mùa thu, Thủy mùa đông ×1,2; ngược mùa ×0,8 (tạm).
- **Ngồi lâu một chỗ:** mỗi nơi tu cho một lượng có hạn mỗi tháng (linh khí nơi đó vơi dần, hồi sang tháng), nên người tu đông ở một linh địa thì mỗi người được ít hơn: lý do tranh linh địa (`155` điểm có chủ).

### 3.2 Tốc độ không đổi trung bình
Hệ số chọn sao cho **người tu đúng chỗ, đúng vật** đạt khoảng tốc độ «Tu hành» hiện nay; tu chỗ sai chậm hơn. Đo lại như K1 / K2: tốc độ trung bình NPC không chậm quá 25 % (`150`), người chơi tu đúng chỗ không nhanh quá 1,5 lần hiện nay.

### 3.3 NPC cùng luật
- NPC chọn hành động tu qua `CHON` / `CN` như mọi việc: lợi = phần tiến thêm × `TUH.CF.giaTri`; hại = đường đi, phí, rủi ro (dùng lại `nguy_cong`, `can_qua`, `giu_tien`). NPC xa linh địa, nghèo, hay sợ thì ngồi tĩnh toạ ở nhà; NPC tham vọng đi tìm linh địa, thầy.
- Thay xác suất «gặp vật mỗi tháng» của NPC bằng **vật thật** ở kho nút, tiệm, thế lực (`155`): NPC phải tới nơi có vật. Kho thế lực có nguồn mua cho dải 1–3 (`155` §3.2c, sửa 2026-12-22) để NPC trong thế lực tu bình thường; dải 4–5 vẫn phải có nguồn thật.
- NPC không chơi mini game (`144` §1): gieo theo ngộ tính như hiện nay.

### 3.3b Thọ nguyên của người chơi (người dùng chốt 2026-12-22)
> Người dùng: «Người chơi có thọ nguyên, nhưng thường sẽ rất lớn do người chơi có hệ thống để tu luyện, nên mức tăng thọ nguyên thường lớn hơn nhiều so với tuổi người chơi. Chết là end game».
- Người chơi dùng **cùng bảng thọ nguyên với NPC** (`vong_doi.js`: 90 / 120 / 160 / 220 / 300 năm theo đại cảnh giới, nấc 19 thêm 200). Không có luật riêng; người chơi tu nhanh hơn nhờ hệ thống nên thọ thường đi trước tuổi rất xa.
- **Chết là hết ván**, không có người kế, không truyền đời (bỏ hướng truyền đời kiểu Taiwu, `175` TQ5).
- Cần thêm khi code: tuổi của người chơi (người lớn, tạm 18–22 lúc vào ván theo xuất thân), 365 ngày một tuổi như NPC; thọ còn lại hiện mơ hồ trong Hồ sơ («còn dài», «đã quá nửa», «sắp cạn»), không hiện số; gần cạn thì Sổ thiên cơ báo. Chưa thêm vật tăng thọ: để khi bàn tài nguyên dải cao.

### 3.4 Người chơi thấy gì
Ở mỗi nơi, mục «Tu luyện» liệt kê hành động hợp chặng đang tu, kèm hệ số so với tĩnh toạ cơ bản («ở đây tu nhanh hơn: ×1,3, cần dược dải 1») và nơi hợp hơn đã biết («nghe nói ở X có hàn đàm»).

## 4. Chia đợt (cùng `159`)
| Đợt | Nội dung | Đạt khi |
|---|---|---|
| T1 (cùng D1) | Chặng 1–7: lao động, học quyền, mộc nhân, việc nặng, ngâm thuốc, tĩnh toạ, tham ngộ, nghe giảng; tĩnh toạ cơ bản ở mọi nơi | Bỏ nút «Tu hành» chung ở chặng 1–7; đo tốc độ như K1 |
| T2 (cùng D2) | Chặng 8–19: dẫn mạch, suối / hàn đàm, thầy, nén kình, đối luyện, linh địa năm hành, luyện tâm; mùa; linh khí vơi dần | Mỗi hành Đại Tông Sư có ít nhất một linh địa ở Đại Dực hoặc giáp ranh; đo tốc độ cả 30 năm |
| T3 | NPC: chọn hành động tu qua `CN`, vật thật thay xác suất | Tốc độ NPC trong trần 25 %; có NPC đi xa tìm linh địa |

**Ghi chú T1 (2026-12-23):**
- Phần lớn cách tu gắn vào hành động có sẵn: việc thuê loại nặng, tập, bao cát, ngâm thuốc, đấu tập, săn, tĩnh toạ, nghe giảng. Mới chỉ có tĩnh toạ vận khí (núi rừng, miếu) và tham ngộ ở nhà. Mỗi hành động tiến = một lượt «Tu hành» cũ × hệ số × phần tinh lực đã tốn; tu vi kiểu cũ của ba hành động tập, tĩnh toạ, nghe giảng bỏ ở chặng 1–7 để khỏi tính hai lần.
- Tinh lực để dư cuối tháng không còn hơn tĩnh toạ cơ bản (trước đó ở nấc 1–4 ngồi không nhanh hơn cả bấm tu).
- Ngâm thuốc: dùng 1 dược liệu dải 1 trong túi, không có thì trả tiền thuốc.
- NPC đã tự cân nhắc cách tu ở nơi đang đứng (`tu_cach` trong `CN`), làm sớm một phần T3. Còn lại của T3: đi xa tìm nơi tu, vật thật thay cho mua từ kho.
- Đốn gỗ chưa có hành động nên chưa tính vào việc nặng.
- Đo bản thử: người chơi tu đúng chỗ ×1,29 (nấc 1), ×1,08 (nấc 3), ×0,79 (nấc 6) so với nút cũ. NPC lên nấc chậm hơn 5–9 % ở nấc 1–4, 13–15 % ở nấc 5–7; nấc trung bình 20 năm 9,53 so với 9,51.

## 5. Rủi ro
- Tốc độ tu là phần đã đo kỹ: đổi cơ chế có thể làm lệch K1 / K2. Mỗi đợt đo lại bằng bot 20 năm như `150`.
- Linh địa năm hành phụ thuộc nhãn địa hình của bước 7 / `159` §3.7: làm nhãn trước T2.

## 6. Cần người làm game quyết
1. **Tu ở nơi không hợp:** (a) **đề xuất:** vẫn tu được bằng tĩnh toạ cơ bản ×0,6 ở mọi nơi, nơi hợp nhanh hơn ×1,2–1,6; (b) mỗi chặng bắt buộc nơi riêng, không có tĩnh toạ chung.
2. **Vừa tu vừa kiếm sống** ở chặng 1–4 (lao động, việc nặng ra bạc, tu chậm hơn): (a) **đề xuất:** có; (b) tách hẳn việc kiếm bạc với việc tu.
3. **Linh khí vơi dần ở mỗi nơi** (đông người tu thì mỗi người được ít hơn): (a) **đề xuất:** có, hồi sang tháng; (b) không, nơi tu không giới hạn.
4. **Tách thành 160 hay gộp vào 159:** (a) **đề xuất:** 160 riêng (cần đo tốc độ riêng) nhưng dùng chung khuôn hành động và làm cùng đợt D1–D2 của `159`; (b) gộp hẳn vào `159` thành đợt D5.
