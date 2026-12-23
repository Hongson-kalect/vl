# 172 — Đặc tả cửa biên mềm: vùng theo cảnh giới, dải biên, cách qua (2026-12-21)

> **Trạng thái: bản nháp; câu §8 phần «chốt theo đề xuất» ghi `CAN-DUYET-LAI.md`, phần «chỉ người làm game quyết» chờ trả lời. Chưa code.** Mọi số **tạm**. Phạm vi: Đại Dực, bản thử `?dd=1`.
> Người dùng 2026-12-21: hỏi có nên học Quỷ Cốc Bát Hoang (mỗi vùng 2 cảnh giới, muốn sang map kế phải qua vùng nguy hiểm, chưa đạt ngưỡng cuối vùng hiện tại thì không có cửa, có nhiệm vụ mở đường), rồi «Đặc tả cửa biên mềm». Về tài nguyên: «các cấp thấp thì ở đâu cũng có rồi khan hiếm dần, rồi mỗi quốc gia 1 loại, đi khắp map để thăng cảnh giới, mở rộng phạm vi tranh đoạt, đặc biệt là các vật phẩm tăng căn cốt và phá bình cảnh cao giai … hiện tại sẽ chỉ là tạm để đại dực có thể chứa mọi tài nguyên».
> Đã tra trùng (`167` T11): `11` §2–3 (độ nguy hiểm theo nút, cách vào nút: lệnh bài, thư giới thiệu, thân phận, hối lộ, vũ lực), `94` + `cong_chan.js` (cổng chặn), L7 (một hàm quyền qua), `152` §3.2 + `duong.js` (trạm phí, lẻn, tắc theo mùa, đèo), `09` §6 (trần nấc khu), `68` (trần bậc ổ), `157` (ổ, thú vương, mùa), `159` §3.8 (an ninh cạnh), `155` §3.1 (thang theo dải), `70` CT-03, `nguong_nguy_hiem.json`, `171`.

## 1. Đích
Người chơi có **đường tiến rõ** như Quỷ Cốc Bát Hoang: vùng gần nhà hợp người yếu, càng ra xa càng nguy, muốn sang nơi mới phải vượt một **dải biên** thật nguy hiểm. Nhưng **không có cửa cứng**: ai cũng thử đi được, thiếu sức thì rất dễ chết, và có nhiều cách qua. NPC theo đúng luật đó, nên bên kia biên tự nhiên toàn người mạnh mà không cần luật riêng.

**Vì sao mềm, không cứng:** thế giới tự hành có NPC di dân, đoàn hàng, quân đi qua biên. Cửa cứng thì hoặc khoá cả NPC (thế giới đứng yên), hoặc chỉ khoá người chơi (phá luật «NPC và người chơi cùng luật» của mọi đặc tả).

## 2. Hiện trạng (đo bằng `node` từ dữ liệu)
- **7 nước hiện không chia tầng:** nước nào cũng có đủ thế lực C0–C4; ngưỡng «an toàn tương đối từ» (`nguong_nguy_hiem.json`) trung vị **10,5–13** ở cả 7 nước. Chưa nước nào là «map sau».
- **Đại cảnh giới:** Phàm Phu 1, Ngoại Luyện 2–4, Nội Tức 5–7, Thông Mạch 8–11, Hoá Kình / Tông Sư 12–15, Đại Tông Sư 16–18, Cực Cảnh 19. Thú bậc 0–5 ứng nấc khoảng 2 / 4 / 7 / 10 / 13 / 17.
- **Bản đầy đủ:** 38 cạnh qua nước; Đại Dực giáp ngoài chủ yếu qua **4 vùng yêu thú vô chủ** (Khuyết Môn Huyết Quan, Cổ Mộ U Ám, Hẻm Núi Nham Hỏa, Hoàng Tuyền Cổ Mộ), một cạnh thẳng sang Vân Thủy (378 km) và vùng đệm Vân Tiêu.
- **Bản thử:** 4 vùng vô chủ đó là **nút cụt ở rìa** (ổ bậc 2–3, thú vương bậc 4, `163` §2); không có nước nào bên kia. Nút Khuyết Môn Tử Vong Cốc (KDB) kề vùng biên có 8 thế lực, trong đó 4 trại thổ phỉ / khấu và 3 ma giáo / sát thủ.
- **Code có sẵn để dùng lại:** `cong_chan.js` (chặn vào / ra nút, thành viên qua thẳng, quen biết giải lần đầu); `duong.js` W3a (trạm phí, hành động lẻn `cg_lan` có yếu tố «nguy», nộp phí `dg_tra_phi`, đèo ×1,6, tắc theo mùa). Chưa có an ninh cạnh (`159` §3.8).

## 3. Thiết kế

### 3.1 Vùng và dải nền (mỗi vùng khoảng 2 cảnh giới)
- Mỗi vùng có trường **`dai: [nấc thấp, nấc cao]`** = **dải nền**: sức của hoang dã, thú tự do, tài nguyên thường gặp, người vô danh, băng C5 tự phát ở đó.
- **Không kẹp người có tên và thế lực lớn:** cao thủ là người của thế lực, sống ở tổng đà / phân đà (`156` §3.10b); kinh thành có triều đình và các văn phòng thế lực nên vẫn có cao thủ, nhưng ít võ giả tự do. Dải nền chỉ nói «ra khỏi tường thành thì gặp gì».
- Dải nền là **một chỗ cho nhiều hệ đọc**: trần bậc ổ (`157`, `68`), dải tài nguyên thường gặp (`155`), trần nấc thủ lĩnh băng C5 (`09` §6), nấc địch của việc treo thưởng (`nhiem_vu.js`), độ nguy của cạnh trong vùng (§3.3).

**Bản thử (tạm):**

| Lớp | Dải nền | Hai cảnh giới | Nơi |
|---|---|---|---|
| Lõi đồng bằng | 2–7 | Ngoại Luyện, Nội Tức | Dực Kinh, Hạc Dương, Lạc Nhạn, Kim Đài, Phong Bình, Hà Bình, Hạo Nhạc, 4 thôn, 4 vùng săn VY-DD1–4 |
| Trung du, núi rừng | 5–11 | Nội Tức, Thông Mạch | Hạc Tuyền, Thiền Sơn, Thạch Hành, Tùng Trung, Cúc Khẩu, Hắc Phong Trại, Rừng Thần Mộc |
| Dải biên | 8–15 | Thông Mạch, Hoá Kình | Khuyết Môn Huyết Quan, Cổ Mộ U Ám, Hẻm Núi Nham Hỏa, Hoàng Tuyền Cổ Mộ, Vách Hoàng Long, Khuyết Môn Tử Vong Cốc, Vô Ảnh Các |
| Cấm địa | 16–18 | Đại Tông Sư | chưa có trên bản thử; lõi thú vương (bậc 4) đóng tạm; vùng đệm Vân Tiêu khi có bản đầy đủ |

Dải lõi 2–7 khớp nấc khởi đầu bản thử (`dai_duc.js`: nấc 2) và mục tiêu EA «vài giờ đầu quanh làng» (`KE-HOACH-PHAT-HANH` §5).

### 3.2 Dải biên: nguy từ đâu
Không thêm hệ mới; dải biên nguy vì **bốn thứ đã có**, dồn vào một chỗ:
- **Thú:** ổ bậc 3, thú vương bậc 4 (`157`), lan xa hơn vào mùa đông (`157` §3.3).
- **Đường:** đèo (W3a ×1,6 thời gian), cạnh dài nhiều ngày ngoài trời, không có điểm dừng (`168` §3.12).
- **Mùa:** đông thì đèo tuyết có thể **tắc** (đã có trong `duong.js`), mùa mưa đường thuỷ dữ; cờ `mua` của `165`.
- **Trạm:** quan ải của triều đình (khám, thu phí, giữ người bị truy nã: `cong_chan.js`), sơn trại thu «phí mãi lộ» ở Khuyết Môn (thế lực thổ phỉ thật, `168` §3.9).

### 3.3 Đi qua một cạnh biên
- Mỗi ngày đi trên cạnh trong dải biên có **khả năng gặp chuyện** theo **an ninh cạnh** (`159` §3.8: thú ở hai đầu, sơn trại gần, tuần tra của thế lực chủ). Đây là bước làm cụ thể phần an ninh cạnh của `159`.
- Gặp chuyện thì **sức của thứ gặp rút trong dải nền của vùng** (`RNG.bam` theo hạt, kết quả thế giới): người chơi đánh thật hoặc chạy (đã có); NPC giải bằng công thức như mọi trận NPC.
- **Dưới dải thì dễ chết, không bị cấm:** người nấc 5 vào vùng 8–15 vẫn đi được; may và khéo (chạy, ẩn, đi đêm, theo đoàn) thì qua.
- **Báo trước một dòng, không chặn:** khi chọn đi vào cạnh biên, hiện điều người chơi **đã nghe** về đường đó: «Nghe nói dưới Thông Mạch ít ai qua Khuyết Môn còn sống». Tin có thể sai (L14); chưa nghe gì thì không báo.

### 3.4 Các cách qua
| Cách | Bớt gì | Giá | Dùng lại |
|---|---|---|---|
| Đi liều | không | không | — |
| Theo đoàn có tiêu cục | gặp ít hơn; gặp thì hộ vệ cùng đánh | phí, đi chậm theo đoàn | thoả thuận áp tiêu `152` §3.4; đoàn hàng W3b khi có |
| Giấy thông hành, lệnh bài, thư giới thiệu | qua **trạm** không khám, không phí; không bớt thú | xin từ quan phủ, tông môn mình là thành viên, người quen có chức | `11` §3, `cong_chan.js` |
| Hối lộ trạm | qua trạm | bạc; có thể bị lộ, mang tiếng | `cg_hoi_lo`, L7 |
| Lẻn đường mòn | tránh trạm | gặp thú nhiều hơn; phải **biết đường mòn** | `cg_lan`, sổ biết loại «nơi» (`158`), hành động ẩn (`165` §3.1b) |
| Thuê người dẫn đường | gặp thú ít hơn | phí; người dẫn là NPC thật (thợ săn, Khất Hành Bang), phải quen hoặc trả cao | thuê người `nho.js` |
| Nhiệm vụ mở đường | **hạ nguy cả cạnh** một thời gian, cho mọi người | phải làm được: diệt thú vương, dẹp trại, sửa đèo | mẫu sự kiện `154`, tiễu `157` Y3, `168` |
| Truyền tống | bỏ qua cả dải | rất đắt, có hạn mỗi tháng, chỉ người và vật nhỏ | L11 |

**Nhiệm vụ mở đường không phải chìa khoá riêng của người chơi:** nó là một sự kiện thế giới. Thế lực NPC cũng làm (tiễu thú, tiễu phỉ); làm xong thì cạnh an hơn cho cả đoàn hàng và NPC, rồi **xấu dần lại** khi thú hồi (`157` Y2) hay trại mới mọc.

### 3.5 NPC cùng luật
- NPC chọn đường và có đi xa hay không qua `CN` (kế hoạch tháng, tìm đến người, `duong.js`): **hại** = nguy của cạnh theo chênh nấc giữa NPC và dải nền; **lợi** = lý do phải đi (đặc sản, linh địa `160`, ổ thú dải cao, trốn truy nã, việc của thế lực). Dùng lại yếu tố «nguy» `duong.js` đang có, không thêm cổng.
- Kết quả tự nhiên: NPC yếu hiếm khi qua biên; thương nhân qua kèm hộ tống; quân (`168`) qua biên chịu hậu cần kém; di dân qua biên hiếm.

### 3.6 Tài nguyên theo vùng (ý người dùng)
- **Dải thấp ở đâu cũng có, càng lên cao càng khan** (`155` §3.1 đã theo hướng này).
- **Mỗi nước một thế mạnh**, nhất là **món tăng căn cốt** và **món phá bình cảnh cao giai**: người chơi phải đi khắp bản đồ để thăng cảnh giới, và phạm vi tranh đoạt rộng ra theo.
- **Nằm trong đất thế lực** (`155` §3.2b): điểm dải 2 trở lên phần lớn có chủ; vùng vô chủ ở biên là phần còn lại để ai cũng tranh.
- **Tạm thời Đại Dực chứa đủ mọi loại:** món dải 4–5 đặt ở dải biên và lõi thú vương của Đại Dực, đánh dấu **`tam_dd`** trong dữ liệu. Khi mở nước khác, món `tam_dd` dời về nước có thế mạnh đó; Đại Dực giữ thế mạnh của riêng mình và phần thường gặp. Việc dời chỉ là sửa dữ liệu, không đổi luật.

### 3.7 Trong bản EA (chỉ có Đại Dực)
- Dải biên là **vùng chơi thật** (thú dải cao, trạm, sơn trại, tài nguyên `tam_dd`), là chỗ của người chơi giai đoạn giữa và cuối EA.
- Bên kia biên chưa có: cạnh từ vùng biên ra ngoài hiện «Đường sang Vân Thủy, chưa mở trong bản này»; NPC không có lý do đi nên không đi.

### 3.8 Người chơi thấy gì
- Bản đồ tô màu dải theo **điều đã biết** (bản đồ xám `11` §4): vùng đã tới biết rõ, vùng nghe đồn chỉ biết đại khái.
- Sổ tay (`169` §3.5) thêm mục **«Đường và biên»**: trạm nào đòi gì, đường mòn đã biết, nhiệm vụ mở đường đang có, cạnh nào vừa được dọn.
- Một dòng báo trước khi vào cạnh biên (§3.3).

### 3.9 Chi phí mô phỏng
Gặp chuyện của NPC ở xa tính ở lớp tháng (số), chỉ cạnh người chơi đang đi mới tính theo ngày. Dải nền là dữ liệu tĩnh; an ninh cạnh tính lại mỗi tháng cùng cờ (`165`).

## 4. Chia đợt
Mã **B** (biên).

| Đợt | Nội dung | Đạt khi | Theo `171` |
|---|---|---|---|
| B1 | Dữ liệu: `dai` cho mọi vùng bản thử (§3.1), đánh dấu cạnh biên, `tam_dd` cho món dải 4–5; các hệ đọc dải nền (trần ổ, trần C5, nấc địch việc treo thưởng) | Kiểm tự động: không ổ, băng, việc nào vượt dải vùng | Có 1 |
| B2 | An ninh cạnh, gặp chuyện theo dải (§3.3), dòng báo trước | Bot nấc 5 qua dải biên: chết nhiều nhưng có lượt sống; bot nấc 12 qua bình thường | Có 1 |
| B3 | Cách qua: giấy, hối lộ, lẻn đường mòn, dẫn đường, theo tiêu cục (§3.4); NPC cân nhắc đường qua `CN` (§3.5) | 30 năm: lượt NPC qua biên phần lớn là người trong hoặc trên dải, hoặc có hộ tống | Có 2 |
| B4 | Nhiệm vụ mở đường (mẫu `154`), mùa đóng đèo, cạnh xấu dần lại | Có cạnh được dọn rồi xấu lại; NPC thế lực tự làm ít nhất một lần | Có 2 |
| B5 | Mở nước thứ hai: dải nền nước đó, dời `tam_dd` | Sau EA | Hoãn |

> **B1 đã làm 2026-12-23 (bước 3.1):** `du_lieu/dai_nen.json` (lớp, dải, điểm dời), `demo/he/dai_nen.js` (`DN`), gán ở `dd/dai_duc.js`. Khác với bản viết: (a) dải gán theo **nút** của bản thử, không theo `vung_ban_do.json`; (b) mới áp **trần**, sàn của dải (người yếu vào biên gặp thứ mạnh) chờ B2, riêng bảng nhiệm vụ áp cả hai đầu; (c) hai điểm dải 4 ở Hạc Dương dời ra Vô Ảnh Các và Khuyết Môn Tử Vong Cốc; (d) game chưa có băng C5, `DN.tran` để sẵn; (e) điểm dải 3 nằm ở vùng lõi giữ nguyên, coi là điểm hiếm chứ không phải «thường gặp»; (f) Hẻm Nham Hỏa (thú nấc 7) và Rừng Thần Mộc (thú nấc 4) thấp hơn sàn của vùng, 3.3 đặt ổ sẽ sửa.

## 5. Đo (bản thử)
- Theo nấc: số lượt qua dải biên của NPC và tỉ lệ chết; phần lượt qua của NPC dưới dải (mục tiêu dưới 10 %).
- Bot người chơi: thời gian trung vị từ nấc 2 tới khi lần đầu vào dải biên; tỉ lệ chết ở lần đầu.
- Mỗi cách qua được dùng ít nhất một lần trong 10 năm (bởi NPC hoặc bot).

## 6. Rủi ro
- **Người chơi thấy bị nhốt** ở EA vì biên dẫn ra «chưa mở»: phải nói rõ trên trang EA và lộ trình (`KE-HOACH-PHAT-HANH` S44).
- **Dồn người vào lõi:** NPC yếu không ra ngoài thì lõi đông; di dân (`155` R2) và việc ở trung du cần đủ lợi để kéo người ra.
- **Lệch với dữ liệu nước khác:** các nước khác đang có thế lực đủ mọi tầng; khi biến chúng thành «map sau» phải chỉnh (§8, câu người dùng 1).

## 7. Code dự kiến
- Dữ liệu: trường `dai` trong `the_gioi/du_lieu/vung_ban_do.json` (hoặc file mới, xuất qua `x01`); bản thử gán qua `dd/dai_duc.js` như nhãn địa hình; `tam_dd` trong dữ liệu tài nguyên (`x14`).
- `duong.js`: an ninh cạnh, gặp chuyện theo dải, trạm ở cạnh biên; dùng lại `cg_lan`, `dg_tra_phi`, `cg_hoi_lo`, yếu tố «nguy».
- `cong_chan.js`: giấy thông hành / lệnh bài dùng chung cho trạm biên (một hàm quyền qua L7).
- `di_san.js` (`157`), `the_luc_them.js` (băng C5), `nhiem_vu.js`: đọc `dai` làm trần.
- Mẫu «mở đường» trong `su_kien_the_gioi.json` (`154`).

## 8. Chốt và câu hỏi

**Đã chốt theo đề xuất (2026-12-21, chờ xem lại):**
1. Cửa **mềm**: không có ngưỡng cảnh giới cứng; dải biên nguy thật, ai cũng thử được.
2. Dải nền chỉ kẹp hoang dã, thú, tài nguyên thường gặp, người vô danh, băng C5; người có tên và thế lực lớn không bị kẹp.
3. Bản thử chia 4 lớp như §3.1 (lõi 2–7, trung du 5–11, biên 8–15, cấm địa 16–18 để sau).
4. Nhiệm vụ mở đường là sự kiện thế giới, hạ nguy cạnh cho mọi người một thời gian rồi xấu lại; NPC thế lực cũng làm.
5. Món dải 4–5 tạm ở Đại Dực, đánh dấu `tam_dd`, dời đi khi mở nước.

**Chỉ người làm game quyết:**
1. **Các nước khác thành «map sau» thế nào** (khi mở nước thứ hai): (a) **đề xuất:** giữ thế lực mạnh ở kinh đô như hiện nay, chỉ **dải nền hoang dã** của mỗi nước cao dần theo thứ tự mở; (b) hạ / nâng cả thế lực từng nước cho khớp dải (sửa nhiều dữ liệu, lệch tài liệu thế lực đã có). **✅ Người dùng chốt 2026-12-23: (a).**
2. **Thứ tự mở nước sau Đại Dực** và thế mạnh tài nguyên mỗi nước: để tới khi làm nước thứ hai; nếu bạn đã có ý (vd Vân Thủy là map kế vì có cạnh thẳng sang Tùng Trung) thì ghi lại để dữ liệu `tam_dd` đặt đúng chỗ ngay từ giờ. **✅ Người dùng chốt 2026-12-23: để tới khi làm nước thứ hai.**
3. **Trong EA, biên dẫn ra đâu:** (a) **đề xuất:** cụt, ghi rõ «chưa mở»; (b) thêm một vùng biên ngoài nhỏ làm khu cuối EA (thêm nội dung, thêm việc). **✅ Người dùng chốt 2026-12-23: (a).**
