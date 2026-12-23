# 155 — Tài nguyên theo nấc: một thang, một dòng chảy (đặc tả, 2026-12-21)

> **Trạng thái: 3 câu §9 lấy theo đề xuất 2026-12-21 (chờ xem lại, `CAN-DUYET-LAI.md`); đã sửa theo ý người làm game cùng ngày (§0); câu 4–5 cũng lấy theo đề xuất (chờ xem lại); chưa code.** Bước 2 của thứ tự `153` §2. Viết trên Claude Duet (không chạy game); số đếm lấy bằng `node` từ `demo/data_tai_nguyen_game.js`; mọi số khác **tạm**. Câu cần chốt ở §9, mỗi câu có lựa chọn đề xuất.
> Nguồn: `97` (phân bổ 215 điểm), `98` (mô phỏng kho + thương đoàn + mỏ), `100`–`102` (công thức, tiêu thụ, thu thập), `32` (vật phẩm tiến trình), `35` (nguyên liệu, công thức), `129` / `143` (bình cảnh, thiên tài địa bảo, chốt Q2–Q5), `150` (thước giá `T(d)`), `149` §6 (kho thế lực W2b), `146` §5.7 (mỏ, chốt). Code: `thu_thap.js`, `gia_vat.js`, `tu_hanh.js`, `gia_chuan.js`, `dan.js`.

## 0. Ý người làm game (2026-12-21)

«Các NPC toàn là võ giả, thế giới có người thường. Nên các linh dược phổ thông có thể do dân thường thu hoạch hoặc gieo trồng, từ đó sinh bị động. Chắc bỏ các cao giai sinh tự động. Vậy thêm lượng dân số các vùng, thế lực và thêm cơ chế dân di chuyển.»

Hệ quả: nguồn **bị động** chỉ còn là sức làm của dân thường (vô danh) với món thấp; món **cao giai không tự sinh**, chỉ có khi võ giả (NPC có tên, người chơi) đi khai / săn / tranh. Dân có số theo nút, vùng, thế lực và **di chuyển** được (§3.7). Phần dân mở rộng thẳng W1 (`148` §3, `dan_so.js`), không làm hệ dân thứ hai.

## 1. Đích

Mỗi dải cảnh giới có một bộ nhu cầu rõ, và mỗi món đáp ứng nhu cầu đó có **nguồn, người giữ, đường đi và luật cạn** cùng một luật cho NPC và người chơi. Đây là thứ mà mục tiêu của thế lực (bước 3), sự kiện tranh tài nguyên (`154`), đoàn hàng (W3b) và kinh tế tu luyện (`150`) cùng đọc.

Dải (như code `dai()`): **1** nấc 1–4 (Phàm Phu, Ngoại Luyện) · **2** nấc 5–7 (Nội Tức) · **3** nấc 8–11 (Thông Mạch) · **4** nấc 12–15 (Hoá Kình) · **5** nấc 16–19 (Đại Tông Sư, Cực Cảnh).

## 2. Hiện trạng

| Phần | Đang có | Vấn đề |
|---|---|---|
| Nguyên liệu | 156 món, dải 1–5: dược liệu 35, địa bảo 12, khoáng 32, phụ liệu 2, vật rớt yêu thú 75. Dải 5 chỉ có hiếm / kỳ trân | 41 món chưa có công thức (`102`) |
| Điểm tài nguyên | 215 điểm (vùng dược 116, mỏ 63, địa bảo 15, bãi thú 21), **63 điểm có chủ**; điểm phủ dải 1: 97, dải 2: 72, dải 3: 74, dải 4: 31, dải 5: 27 | Chủ điểm chưa thu gì từ điểm; chưa có quyền khai thác |
| Kho nút (`gia_vat.js`) | Mỗi tháng **tự sinh** từ điểm theo cường độ; kỳ trân không ra chợ; giá ×2 khi trống … ×0,6 khi đầy | Sinh không cần ai khai thác; hàng không chuyển giữa nút (chờ W3b) |
| Người chơi thu thập (`thu_thap.js`) | Hái, săn, thám hiểm, khai mỏ, leo núi theo điểm; vùng dược không cạn (áp lực hồi), **mỏ có trữ lượng** | Chỉ người chơi; khai của người chơi không làm vơi kho nút; mỏ vơi chỉ với người chơi |
| Vật tu hành (`tu_hanh.js`) | Theo thanh (da thịt, gân cốt, khí lực, thức hải, mạch, tinh luyện, ngũ hành, định), mỗi thanh 3–5 bậc; tên **tạm, chưa vào dữ liệu**; giá theo `GC.gia` | Không nối với 156 nguyên liệu hay công thức đan; một số tên trùng tên nguyên liệu |
| Kho thế lực (W2b) | `S.tgx.tl[k].vat` tính bằng **giá trị quy ra bạc**, sinh từ điểm đang giữ; cán bộ đổi bằng cống hiến | Không biết là món gì; không cạn theo điểm |
| Đan, bình cảnh | `dan.js`, `134` họ đan (đề xuất), `129` thiên tài địa bảo cho bình cảnh (chốt, `tu_tim.js`) | Ba hệ giá đã gộp ở `150` K1, nhưng nguồn của món chưa gộp |

## 3. Thiết kế

### 3.1 Thang nhu cầu theo dải
Một bảng duy nhất `THANG[dải][công dụng]`, mỗi ô ghi: món đại diện (lấy tên có sẵn trong dữ liệu), nhóm nguyên liệu gốc, nguồn (loại điểm), bậc hiếm, giá theo `150` §3.1.

| Công dụng | Dải 1 | Dải 2 | Dải 3 | Dải 4 | Dải 5 |
|---|---|---|---|---|---|
| Sinh hoạt (ăn, thuốc thường) | lương, thịt, dược phổ thông | như dải 1 | như dải 1 | như dải 1 | như dải 1 |
| Tăng tu (đan / vật theo thanh) | dược phổ thông, vật rớt thú dải 1 | dược ít gặp, khoáng dải 2 | dược + tinh thạch dải 3 | dược hiếm, vật rớt thú dải 4 | kỳ trân |
| Phá bình cảnh | — | vật thanh «mạch», «thức hải» | vật ngũ hành dải 3 | thiên tài địa bảo dải 4 | thiên tài địa bảo dải 5 |
| Đột phá đại cảnh giới | Tẩy Tuỷ Đan (sang dải 2) | Phạt Mao Đan | Dịch Cân Đan | Hoán Cốt Đan | Linh Khí Tinh Hoa đủ 5 hành |
| Căn cốt / ngộ tính | — | — | hiếm | rất hiếm | rất hiếm |
| Chế tác (binh khí, pháp bảo) | khoáng dải 1 | khoáng dải 2 | khoáng + vật rớt thú dải 3 | dải 4 | dải 5 |

Bảng chi tiết (tên từng món) sinh bằng script từ dữ liệu, không viết tay: mỗi ô phải có ít nhất một món có nguồn trên bản đồ.

### 3.2 Một dòng chảy
`điểm → khai thác → kho (nút / thế lực) → chế (xưởng đan, lò rèn) → chợ / đổi cống hiến → dùng`
- **Khai thác cần người:** kho nút không còn tự sinh từ hư không. Có hai lớp:
  - **Dân thường (bị động):** phần dân nút làm nghề thu hái / gieo trồng / khai lộ thiên tạo ra **món thấp** (ranh giới ở §9 câu 4) theo sức làm × cường độ điểm × mùa. Đây là nguồn «sinh bị động» duy nhất.
  - **Võ giả (chủ động):** NPC có tên và người chơi khai / săn / thám hiểm; **món cao giai chỉ đến từ lớp này** (và bí cảnh, cơ duyên, săn trùm).
  - Khai của ai cũng làm vơi cùng một điểm (vùng dược tăng áp lực, mỏ trừ trữ lượng).
- **Chủ điểm thu:** điểm có chủ thì phần lớn sản lượng vào kho thế lực (W2b), phần còn lại ra chợ nút; thế lực trả công cho dân (dòng tiền khép kín của `146` §8).
- **Chế:** xưởng của thế lực / thợ có tên biến nguyên liệu thành đan, binh khí theo công thức đã có (`100`), lấy nguyên liệu từ kho; thiếu nguyên liệu thì không ra thành phẩm (nơi đó thiếu đan, giá lên).
- **Dùng:** vật tu hành của `tu_hanh.js` trở thành **món có công thức** (đan) hoặc **nguyên liệu dùng thẳng**; mỗi thanh tra bảng §3.1.

> Người dùng 2026-12-21: «tài nguyên chủ yếu trong thế lực riêng, còn thành trấn sẽ tương đối ít, và võ giả cũng vậy … khi có thế lực thì có các phân đà, khi người đủ mạnh thì sẽ giới thiệu đi lên phân đà cao hơn … các thế lực ngoài thành trấn sẽ có cơ chế tự thu thập hoặc đi mua nguyên liệu từ trấn, thành hoặc người bán sẽ đến những nơi đó bán».

### 3.2b Tài nguyên nằm ở thế lực, thành trấn ít (sửa 2026-12-21)
- **Phần lớn điểm tài nguyên dải 2 trở lên nằm trong đất của thế lực** (sơn môn, thế gia, trang, trại) ngoài thành trấn; thành trấn chỉ có điểm dải 1 quanh làng và nghề của dân thường (§3.2).
- **Chợ thành trấn bán chủ yếu dải 1–2**; dải 3 chỉ ít, ở thành; dải 4–5 không bán (§3.5 giữ). Thay mức «bán theo địa tầng» cũ (`36` §2, T1 bán tới nấc 15): bảng giới hạn mới sửa trong dữ liệu khi làm R1.
- **Thế lực ngoài thành trấn lấy nguyên liệu ba cách**, đều qua `CN` của người đứng đầu, đều trả bằng quỹ thật (L8): (1) **tự khai** ở điểm của mình (người của thế lực, dân thuê); (2) **đi mua ở trấn, thành gần** (lớp số: trừ ngân khố, trừ kho chợ nút, tốn tháng đi đường theo `duong.js`); (3) **người bán tới tận nơi**: thương nhân NPC có tên đưa thế lực thiếu món vào kế hoạch tháng (`nhu_cau.js`) như một chỗ bán; khi có W3b thì đoàn hàng nhận đơn đặt của thế lực (`152` §3.3).
- Kết quả tự nhiên: hàng dải thấp chảy từ thành trấn ra thế lực, hàng dải cao chảy từ thế lực ra ngoài qua cống hiến, đấu giá, hắc thị, cướp.
- **Đã làm 2026-12-23 (bước 2.3, `cho_dai.js`):** trần chợ theo nơi, tiệm vật tu hành cùng trần, dải 3 có số món mỗi tháng (thành 6, hắc thị 3, tạm). Cách (3) mới có phần người bán: món vượt trần do người trong nơi đem bán được thế lực mua bằng quỹ. Cách (2) vẫn là nguồn mua trừu tượng §3.2c; thương nhân đi giao tận nơi chờ `152`. Điểm tài nguyên dải 2–3 vẫn còn nằm ở thôn, trấn (dữ liệu chưa dời), nhưng hàng không ra chợ.
### 3.2c Kho thế lực có nguồn mua, NPC tu bình thường (sửa 2026-12-22)
> Người dùng 2026-12-22: «nới khả năng tu luyện của NPC, hoặc thế lực cung cấp khá nhiều nguyên liệu đột phá các cấp để mua (không nhất thiết phải thực sự thu thập) để các npc có thể phát triển bình thường, giảm mức khắc nghiệt tu luyện».

**Đánh giá:** cần thật. W2b đã đo: khi vật tu hành phải lấy từ kho thế lực, nấc trung bình NPC sau 20 năm tụt từ 14,5 xuống 13,0, người không thế lực từ 6,3 xuống 3,2 (`149` §6). Nếu kho chỉ đầy bằng điểm tài nguyên của chính thế lực thì còn tụt thêm. Nhưng mở kho vô hạn thì phẳng hết: người chơi cũng mua được (cùng luật), và chuyện tranh tài nguyên biến mất. Cách giữ cân bằng là **nhiều ở dải giữa, khan ở đỉnh, phải là người trong thế lực**.

- **Nguồn mua trừu tượng:** mỗi tháng kho thế lực **mua thêm** món đột phá theo nhu cầu của người trong thế lực, không cần ai đi khai thật. Trả bằng ngân khố thật (L8): bạc chảy về dân và thương nhân ở nút (coi như mua qua mạng buôn), nên vẫn là một chỗ tiêu bạc, không sinh bạc.
- **Có trần theo dải** (giữ ý người dùng 2026-12-21 «bỏ cao giai sinh tự động»):
  - dải 1–2: mua đủ theo nhu cầu;
  - dải 3: mua có hạn mỗi tháng theo quy mô thế lực;
  - dải 4: **không mua được**, chỉ từ điểm của thế lực, triều cống, cướp, bí cảnh (`164` §3.4b);
  - dải 5 và món kỳ trân (tăng căn cốt, phá bình cảnh cao giai): **không mua, không vào kho thường**; đây là thứ các nước, các thế lực tranh nhau (`172` §3.6).
- **Theo tầng phân đà:** kho của phân đà chỉ có món tới dải hợp tầng của nó (`156` §3.10b): võ quán C4 tới dải 2, phân đà C3 tới dải 3, tổng đà C2 trở lên mới có dải 4 (từ nguồn thật). Muốn món cao hơn thì phải được tiến cử lên.
- **Chỉ người trong thế lực, trả bằng cống hiến** (giá `149` §6: 3 / 6 / 12 / 24) và có **suất mỗi tháng** theo cấp. Người chơi trong thế lực dùng đúng luật này. Tán tu mua dải 1–2 ở chợ (`155` §3.2b), dải 3 qua người quen trong thế lực, hắc thị, đấu giá.
- **Kết quả muốn có:** NPC trong thế lực tu gần như trước W2b; tán tu chậm hơn rõ (lý do để gia nhập); đỉnh vẫn khan, vẫn có tranh.
- **Đo:** sau 20 năm, nấc trung bình NPC trong thế lực về khoảng 14 (±0,5); người không thế lực không dưới 5; tốc độ NPC vẫn trong trần 25 % của `160` T3; ngân khố thế lực không âm vì mua kho.

### 3.3 Ai giữ, ai được khai
- 63 điểm có chủ thì chủ quyết ai được khai (cùng kiểu với phí đường W3a: miễn cho thành viên, thu phí người ngoài, cấm). Vùng yêu thú và điểm vô chủ: ai đến cũng khai được, nhưng nguy hiểm theo vùng.
- Người ngoài tự cân nhắc: xin và trả phí, khai lén (rủi ro bị bắt), hoặc bỏ đi. Xem §9 câu 3.
- Giành điểm (`tl_gianh` W2) đổi người thu; mất điểm thì kho thế lực vơi dần (mục tiêu của thế lực ở bước 3 đọc từ đây).

### 3.4 Cạn và sinh lại
- **Vùng dược, bãi thú thường:** không cạn hẳn, áp lực tăng khi khai nhiều, hồi theo tháng (đang có cho người chơi; áp cho mọi người).
- **Mỏ:** trữ lượng hữu hạn; khai hết 2/3 thì sinh một mỏ mới trong cùng nước (`146` §5.7, chốt); nối W3c.
- **Địa bảo, linh dược quý (dải 4–5):** xem §9 câu 2.
- **Bãi thú lớn:** theo đàn thú (bước 4 của `153`).

### 3.5 Dải cao không bán chợ
Dải 4–5 hiếm và kỳ trân **không ra chợ thường** (giữ đúng `101`, `gia_vat.js`): chỉ qua kho tông môn (cống hiến), đấu giá (DH-05), bí cảnh, săn trùm, cơ duyên, cướp. Đây là áp lực sinh sự kiện (`154`) và lý do thế lực tranh điểm.

### 3.6 41 nguyên liệu chưa có công thức
Theo đề xuất trong `102`: dải ≤ 3 thì bán chợ và dùng thẳng (ăn, ngâm, phụ liệu chung); dải cao làm nguyên liệu cho công thức mới ở bước sau. Không cần chốt riêng, sửa được khi lập bảng §3.1.

### 3.7 Dân: số theo vùng và thế lực, nghề, di dân (mở rộng W1, `148` §3)
- **Số:** giữ đơn vị suất và luật L1–L3. Dân khởi đầu theo cấp nút (đang có: trung tâm 2.000 · thành 800 · trấn 300 · khu đặc biệt 200 · thôn 100) nhân hệ số môi trường (đồng bằng, ven sông cao; núi tuyết, sa mạc thấp) và nước (tạm). **Dân vùng** (19 vùng) và **dân thế lực** (tổng dân các nút thế lực cai quản / chi phối) là số tính ra để hiện và để thế lực cân nhắc, không lưu riêng. Nhân lực thế lực (`148` §5) giữ nguyên, là phần dân đã tuyển.
- **Nghề của dân vô danh:** mỗi nút chia dân theo nghề tính ra từ nơi đó có gì: làm ruộng, thu hái / gieo trồng dược, khai lộ thiên, thủ công, buôn. Chỉ phần thu hái / gieo trồng / khai mới sinh nguyên liệu (§3.2); làm ruộng nối lương thực (L2: vẫn tự cấp, chỉ phần dư / thiếu ra chợ).
- **Di dân:** mỗi tháng, một phần dân (trần tạm 2 % dân nút) đi từ nút có **lực đẩy** sang nút kề có **lực kéo**:
  - đẩy: đói / thiếu lương, an ninh thấp, thuế nặng, xáo trộn (giết, cướp), thiên tai và giao tranh (`154`), đường tắc lâu;
  - kéo: phồn thịnh, an ninh, việc làm (điểm tài nguyên còn sức, chợ), cùng nước;
  - đi theo cạnh kề, chậm hơn ở đường đèo (W3a); qua biên giới theo §9 câu 5.
  - Dân đi mà không nơi nào nhận thì thành **dân lưu tán** ở nút (một số đếm): nguồn cho thổ phỉ / thế lực tự phát ở W5 và cho sự kiện bỏ làng (`154` E1).
  - Sửa 2026-12-21 (`167` §2 lệch 6): đây là **cơ chế di dân duy nhất**; `154` (đồng hồ đói / thuế) và `164` (bất mãn phe) chỉ đưa yếu tố vào và sinh sự kiện người chơi thấy.
- **Hệ quả tự thấy:** người lánh nạn ở quán trọ, làng vắng, chợ thiếu người bán; tin «dân X kéo về Y». Không mô phỏng từng người (`146` nguyên tắc 4).
- Tất định, lưu trong `S.tgx.nut[id]` (thêm `lt` dân lưu tán, chỉ ghi khi khác 0).

## 4. Chia đợt

| Đợt | Nội dung | Đạt khi |
|---|---|---|
| R1 | Bảng `THANG` sinh từ dữ liệu; đưa vật tu hành của `tu_hanh.js` vào dữ liệu (món + nguồn); gán vai 41 nguyên liệu | Mỗi ô dải × công dụng có món có nguồn; không còn tên vật «tạm» trong code. **Xong 2026-12-23** (kèm §3.2c), số đo ở `test_case/kinh_te_tu_luyen.md` 2.1 |
| R2 | Dân: hệ số khởi đầu, nghề, di dân, dân lưu tán (§3.7). Khai thác cần người: dân thường ra món thấp, võ giả ra món cao, cùng làm vơi điểm; bỏ tự sinh món cao giai; chủ điểm thu vào kho thế lực theo nhóm | Kho nút / thế lực đổi theo số người làm; 30 năm dân không dồn hết về vài thành, không nút có người ở nào về 0 chỉ vì di dân; tổng bạc không phình; tốc độ tu không chậm quá trần `150` |
| R3 | Cạn và sinh lại (mỏ 2/3, địa bảo theo §9 câu 2), quyền khai điểm có chủ, nối sự kiện `154` (tranh linh dược) | 30 năm không dải nào hết nguồn; có tranh chấp điểm quý |
| Sau | Đồn điền, nuôi thú (`97` §4), xưởng chế của thế lực đầy đủ | — |

## 5. Người chơi thấy gì
Chợ hết món vì mỏ cạn hoặc bị chiếm; trạm thu phí ở mỏ; tin «linh dược ở X sắp chín»; giá đan lên khi xưởng thiếu nguyên liệu; NPC quen đi khai mỏ xa nhà.

## 6. Đo
- Mỗi dải: phần nhu cầu tu luyện của NPC được đáp ứng (có món, đủ tiền); so với trần chậm 25 % của `150`.
- Kho nút / kho thế lực theo năm; số điểm có tranh chấp; mỏ cạn và mỏ mới.
- Tổng bạc thế giới; hiệu năng một năm mô phỏng.

## 7. Rủi ro
- Đổi kho nút từ tự sinh sang cần người làm có thể làm cạn chợ ở nút ít dân: cần đo trước, có thể giữ một phần «tự sinh» như dân tự cấp (L2).
- Ghi theo từng món cho mọi NPC làm nặng lưu ván và mô phỏng (xem §9 câu 1).
- Tốc độ tu NPC đã sát trần; nguồn chặt hơn dễ vượt.

## 8. Code dự kiến
Script sinh bảng `THANG` vào `data_tai_nguyen_game.js` (`tools/he/x14`); `gia_vat.js` (khai thác cần người), `thu_thap.js` (dùng chung áp lực / trữ lượng với kho nút), `tu_hanh.js` (đọc món từ dữ liệu), `tl_quyet.js` (kho thế lực theo nhóm). Mọi cân nhắc mới (khai lén, trả phí khai) qua `CN`.

## 9. Cần người làm game quyết

> **Câu 1–3 lấy theo đề xuất 2026-12-21, chờ xem lại:** câu 1 (a) theo nhóm; câu 2 (a) lứa có hạn theo chu kỳ, thành sự kiện CD-02; câu 3 (a) chủ đặt miễn / phí / cấm, người ngoài trả phí hoặc khai lén. Câu 4–5 cũng lấy theo đề xuất 2026-12-21 («Theo bạn, làm tiếp»): câu 4 (a) dân khai món phổ thông và ít gặp dải 1–2 ở nơi có người ở, dải 3+ và mọi món hiếm / kỳ trân chỉ võ giả; câu 5 (a) di dân qua biên được, sức kéo giảm một nửa, triều đình hai bên có thể đóng biên.

1. **NPC và kho thế lực tính vật thế nào:** (a) **đề xuất:** theo **nhóm** (dải × công dụng × bậc hiếm), người chơi cầm món cụ thể thuộc nhóm đó; nhanh và nhẹ lưu ván, vẫn cùng luật vì giá và nguồn chung; (b) từng món như người chơi.
2. **Địa bảo và linh dược quý (dải 4–5):** (a) **đề xuất:** mỗi điểm ra **lứa có hạn theo chu kỳ** (vd mỗi năm hoặc theo mùa), tin lan trước khi chín, ai đến trước và giữ được thì lấy: thành sự kiện CD-02 của `154`; (b) giữ như hiện nay: mỗi lần hái rút thăm, hiếm thì ít ra.
3. **Người ngoài khai điểm có chủ:** (a) **đề xuất:** chủ đặt mức (miễn / phí / cấm) như phí đường; người ngoài tự cân nhắc trả phí hoặc khai lén (rủi ro bị bắt), NPC cùng luật; (b) chỉ thành viên thế lực chủ mới được khai.
4. **Ranh giới dân thường khai được** (phần sinh bị động): (a) **đề xuất:** món **phổ thông và ít gặp ở dải 1–2**, ở điểm trong hoặc sát nút có người ở; từ dải 3 trở lên và mọi món hiếm / kỳ trân chỉ võ giả khai; (b) chỉ món phổ thông dải 1.
5. **Di dân qua biên giới nước:** (a) **đề xuất:** được, nhưng sức kéo giảm một nửa và triều đình hai bên có thể đóng biên (cân nhắc qua `CN`, nối W5); (b) chỉ trong nước.

