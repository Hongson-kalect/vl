# 154 — Khung sự kiện sinh từ trạng thái thế giới (đặc tả, 2026-12-21)

> **Trạng thái: 3 câu §9 lấy theo đề xuất 2026-12-21 (người làm game: «Theo bạn… sẽ kiểm sau»), CHỜ người làm game xem lại (`CAN-DUYET-LAI.md`); chưa code.** Bước 1 của thứ tự `153` §2. Viết trên Claude Duet (không chạy game); mọi số **tạm**. Câu cần chốt ở §9.
> Nguồn: `70` (17 mẫu, vòng đời, từ vựng 24 hành động, chốt §11), `55` (quy tắc sự kiện, chốt 1–4), `146` §9 (sự kiện sinh từ áp lực, thế lực tự phát), `149` §5 (bậc thang khủng hoảng), `10` (cái cớ), code `bi_canh.js` (lịch chung `S.sktg`, BC-01), `demo.js` `thuTrigger` / `startEvent`, `su.js` (sổ sự), `tin_lan.js`, `tranh_chuc.js`.

> **2026-12-23: E1 đã code** (`demo/he/su_kien_tg.js`, `du_lieu/su_kien_ap_luc.json`, ca `dot32`). Khác bản này:
> (1) dữ liệu mẫu để ở tệp riêng, vì `su_kien_the_gioi.json` do `t201` sinh ra, sửa tay sẽ mất; mã mới BD-03 nội loạn, BD-04 dân bỏ đi.
> (2) Đồng hồ khủng hoảng thêm điều kiện «ghế đầu trống sau khi có người chết»: thế lực có người gần như không bao giờ thiếu tiền hay rời rạc, chỉ có ghế trống kéo dài là thật. Thế lực trống ghế từ đầu ván không tính, chờ bước 3.7.
> (3) Di dân `155` §3.7 chưa làm, nên viết sẵn hàm chuyển dân duy nhất `DS.diDan`; hiện chỉ BD-04 gọi, R2 dùng lại hàm này. Chưa có dân lưu tán.
> (4) Nội loạn tối đa bị thương, không chết.
> (5) Chưa làm trong E1: kẻ ngoài mua chuộc, lợi dụng lúc tranh ghế (làm cùng 5.1 `168`); người chơi chủ trì (cần người chơi làm thủ lĩnh, `169`); §9 câu 1 móc 1.148 sự kiện cũ (chờ người làm game xem lại câu đó, vì khoá theo trạng thái làm bớt hẳn việc nội bộ cho người chơi).
> **Lịch phần còn lại (chốt 2026-12-23):** giao tranh gộp vào bước 5.1 (`168` X1); thiên tai là bước 3.4b (**đã code 2026-12-23**, `thien_tai.js`); E2 ở Có 2 mục 5. §9 câu 1 **đã chốt**: (a) nới ra, là bước 3.4c (hợp tình hình thì dễ gặp hơn, trái hẳn thì không ra, còn lại như cũ; sự kiện một lần, đặc biệt, chuỗi không khoá chặt).

## 1. Đích

Thế giới **tự sinh chuyện** từ chính trạng thái của nó, NPC và thế lực tham gia và chịu hậu quả như người chơi; người chơi thấy chuyện qua tin và nơi chốn, và chen vào được. Một khung chung cho sự kiện thế giới và sự kiện thế lực.

## 2. Hiện trạng

| Phần | Đang có | Vấn đề |
|---|---|---|
| Sự kiện người chơi | `DATA.su_kien` **1.148** sự kiện nhiều bước (555 địa phương, 120 thường, 75 vùng yêu thú, 62 đặc biệt, 42 không lặp, 13 đỉnh cao…), 95 lặp lại, 26 chuỗi chung. `thuTrigger`: rút thăm theo `xac_suat` khi vào khu / đi đường | Không đọc trạng thái thế giới; chỉ người chơi; thưởng và hậu quả không ghi vào `S.tgx` |
| Lịch sự kiện thế giới | `S.sktg = { v, lich }` trong `bi_canh.js`: dự trữ từ đầu ván theo hạt, pha dấu hiệu → xuất hiện → diễn ra → đóng → hậu quả, tin lan theo người. Chỉ có BC-01 | 16/17 mẫu của `70` chưa có |
| Áp lực của thế giới | W1–W2 có số thật: dân, an ninh, phồn thịnh, thuế nút (`S.tgx.nut`); ngân khố, đoàn kết, tháng thiếu, suy tàn, nợ (`S.tgx.tl`); thế lực cân nhắc mỗi 3 tháng (`tl_quyet.js`) | Không ai đọc các số này để sinh chuyện; chuyện chỉ là dòng nhật ký «X cắt chi» |
| NPC gặp chuyện | Tỉ thí, hãm hại, bái sư, tranh chức (`tranh_chuc.js`), truy sát, đoạt vật; sổ sự `SU` dựng chuỗi | Rời nhau, không có «một sự kiện» chung để nhiều người cùng tham gia |

## 3. Thiết kế

### 3.1 Hai nguồn, một vòng đời
- **Lịch** (giữ như `70` §3): đại hội, đấu giá, bí cảnh, đại lễ. Dự trữ từ đầu ván trong `S.sktg.lich` như BC-01.
- **Áp lực** (`146` §9): sinh khi một **đồng hồ áp lực** vượt ngưỡng. Cùng đi vòng đời của `70` §2: dự trữ / mầm → công bố (tin lan) → chuẩn bị → diễn ra theo pha → kết thúc → hậu quả. Mọi sự kiện đang sống nằm trong `S.sktg.lich` (một chỗ, được chụp / khôi phục, tất định theo hạt).

### 3.2 Đồng hồ áp lực
Mỗi tháng tính lại từ `S.tgx` (không lưu số gốc, chỉ lưu đồng hồ đang tích). Đồng hồ tăng khi điều kiện kéo dài, giảm khi hết; vượt ngưỡng thì gieo một sự kiện, rồi về 0 và có hồi chờ.

| Đồng hồ | Đọc từ | Sinh sự kiện | Cần nền |
|---|---|---|---|
| Đói, thuế nặng ở nút | dân thiếu, thuế cao, an ninh thấp (`S.tgx.nut`) | dân bỏ làng sang nút kề · nổi thổ phỉ (cái cớ, `10`) | bỏ làng: có (W1); thổ phỉ thành thế lực: W5 |
| Khủng hoảng thế lực | bậc thang `149` §5, đoàn kết thấp | nội loạn, cán bộ bỏ đi, kẻ ngoài mua chuộc · ly khai | nội loạn: có; ly khai đổi chủ: W5 |
| Thủ lĩnh chết | vòng đời NPC, `tranh_chuc.js` | tang lễ (BD-02) → tranh ghế → kẻ ngoài lợi dụng | có |
| Tranh cùng một điểm | hai thế lực cùng chọn `tl_gianh` một nút, thù (`TLQ.diem`) | căng thẳng → tối hậu thư → giao tranh (CT-02 / CT-01) | giao tranh không đổi chủ: có; đổi chủ: W5 |
| Kho cạn | kho nút trống món đang cần (`gia_vat.js`) | giá tăng, thương hội đổ về | đoàn hàng: W3b |
| Đường nhiều hàng ít tuần | cướp trên cạnh (W3b) | treo thưởng → tiễu phỉ | W3b, W5 |
| Thú đông | đàn thú theo số (bước 4 của `153`) | thú tràn xuống thôn | bước 4 |
| Linh dược chín | điểm tài nguyên theo mùa (bước 2 của `153`) | CD-02 tranh linh dược | bước 2 |

> Sửa 2026-12-21 (`167` §2 lệch 6): «dân bỏ làng» không phải cơ chế riêng ở đây. Dân đi theo **một cơ chế di dân** (`155` §3.7); đồng hồ này chỉ sinh sự kiện người chơi thấy (đoàn người bỏ làng, kiến nghị) khi dòng đi vượt ngưỡng.

### 3.3 Một sự kiện gồm gì
`{ id, mau, nguon: 'lich'|'ap_luc', chu: [thế lực / nút], noi: [nút, địa điểm con], pha, thang, ai_biet, tham: {id: vai}, ket }`. Mỗi mẫu khai: **pha** (thời lượng tháng, mức lộ tin), **vai** (người tham gia nhận vai từ từ vựng 24 hành động của `70` §2: ghi danh, tham chiến, hộ tống, hoà giải, đứng ngoài trục lợi…), **cách giải quyết** (NPC với NPC theo lực + xác suất kết quả), **hậu quả ghi vào `S.tgx`** (ngân khố, đoàn kết, nhân lực, an ninh, quan hệ thế lực, danh vọng người, sổ nợ L6) và một dòng `SU.ghi`.

### 3.4 NPC tham gia
Sự kiện đã công bố là một **lựa chọn thêm** trong kế hoạch tháng của NPC biết tin (giống «đến bí cảnh» hiện nay), đi qua `CN`: lợi (danh, vật, trả thù, nghĩa vụ với thế lực mình), hại (nguy, tốn tháng, mất lòng). Thành viên thế lực chủ thể có nghĩa vụ (yếu tố mới hoặc dùng lại yếu tố nghĩa vụ đang có). Không có cổng cứng.

### 3.5 Người chơi
- **Thấy:** sự kiện ở nơi mình đứng thì tự thấy (L14); ở xa thì qua tin, có trễ, có sai.
- **Chen vào:** đến nơi diễn ra, chọn vai bằng hành động thường của nơi đó; lựa chọn quan trọng thì dừng hỏi như đã chốt (`70` §11.8, `55`). Có chức vụ thì chủ trì được (`70` §11.3); không tham gia thì quan chiến.
- **Sự kiện cũ (1.148):** xem §9 câu 1.

### 3.6 Ngân sách và chống bùng nổ
Mỗi loại có trần số sự kiện cùng lúc và mỗi năm (lấy số `70` §3 làm trần tạm). Hồi chờ theo chủ thể (một thế lực không bị dồn ba sự kiện một lúc). Hậu quả của một sự kiện có thể bơm vào đồng hồ khác (tang lễ → tranh ghế), nhưng có trần độ sâu chuỗi để không sụp dây chuyền.

## 4. Chia đợt

| Đợt | Nội dung | Đạt khi |
|---|---|---|
| E1 | Gộp lịch chung (`S.sktg`) thành khung cho cả hai nguồn; đồng hồ áp lực; ba chuỗi chỉ cần nền đã có: **thủ lĩnh chết → tang lễ → tranh ghế**, **khủng hoảng → nội loạn / cán bộ bỏ đi**, **đói / thuế nặng → bỏ làng** | Mỗi năm có chuyện ở các thế lực đang yếu, không phải ở mọi nơi; hậu quả ghi vào `S.tgx`; tất định, nạp lưu |
| E2 | Đại hội DH-02 / 03 / 04 (tỉ thí không chết, danh hiệu theo hạng, `70` §11.1–2), đại lễ BD-02 | NPC tự ghi danh; người chơi chen vào, chủ trì khi đủ chức |
| E3 | Tranh điểm → tối hậu thư → giao tranh **không đổi chủ** (CT-02), thiên tai BD-01 | Giao tranh có điểm dừng (L10); không thế lực nào sụp chỉ vì một trận |
| Sau | Loại cần W3b / W5 / bước 2 / bước 4 (cướp đường, tiễu phỉ, đổi chủ, thổ phỉ thành thế lực, thú tràn, linh dược) | Khai sẵn mẫu, bật khi nền có |

## 5. Người chơi thấy gì
Tin «X chết, ba người tranh ghế», cáo thị ở cổng, khách lạ ở quán (người lánh nạn, người đi dự đại hội), giá đổi, NPC quen vắng nhà vì đi dự / đi đánh. Chuyện xa đến muộn và có thể sai.

## 6. Đo
- Số sự kiện mỗi năm theo loại, so trần; phần chuyện xảy ra ở thế lực yếu so với mạnh.
- Phần sự kiện người chơi biết tới (qua tin) và phần người chơi chạm được (có mặt).
- 30 năm: không chuỗi nào lan quá trần độ sâu; số thế lực sụp không tăng so với tắt khung.
- Hiệu năng một năm mô phỏng bật / tắt khung.

## 7. Rủi ro
- Sự kiện đúng mà người chơi không cảm thấy gì (`146` §13): mỗi mẫu phải khai ít nhất một dấu hiệu tự thấy.
- Chuỗi bùng nổ hoặc thế giới đứng yên: cần trần và hồi chờ, đo cả hai chiều.
- Hai hệ song song (sự kiện cũ rút thăm và khung mới): §9 câu 1 quyết cách gộp.

## 8. Code dự kiến
`demo/he/su_kien_tg.js` (khung, đồng hồ, vòng đời; nhận `S.sktg` từ `bi_canh.js`), dữ liệu mẫu trong `the_gioi/du_lieu/su_kien_the_gioi.json` (đã có 17 mẫu, bổ sung trường đồng hồ / vai / hậu quả), cân nhắc của NPC qua `CN`.

## 9. Cần người làm game quyết

> **Lấy theo đề xuất 2026-12-21, chờ xem lại:** câu 1 (a) giữ sự kiện cũ, chỉ rút khi trạng thái nơi đó hợp, hậu quả ghi vào `S.tgx`; câu 2 (b) giao tranh rút gọn ở E3 (mất người và bạc, không đổi chủ), nâng ở W5; câu 3: trần tạm **3–5 chuyện đáng kể mỗi năm trong nước người chơi**, đo trên PC rồi chỉnh.

1. **1.148 sự kiện cũ:** (a) **đề xuất:** giữ, nhưng chuyển dần thành «móc» của khung: mỗi sự kiện chỉ rút thăm khi trạng thái nơi đó hợp (vd việc nội bộ chỉ ra khi thế lực đang khủng hoảng hoặc đang tranh ghế), và hậu quả ghi vào `S.tgx`; (b) giữ nguyên rút thăm ngẫu nhiên như việc vặt, chạy song song khung mới; (c) bỏ phần mẫu tham số, chỉ giữ chuỗi viết tay.
2. **Loại cần nền chưa có** (đổi chủ W5, cướp đường W3b): (a) **đề xuất:** khai mẫu sẵn nhưng tắt, bật khi nền có; (b) làm bản rút gọn ngay (vd giao tranh chỉ mất người và bạc, không đổi chủ) rồi nâng sau. Đợt E3 ở §4 đang theo (b) cho riêng giao tranh: đồng ý không?
3. **Mức «chuyện nhiều» mong muốn:** gần người chơi (cùng nước) bạn muốn khoảng bao nhiêu chuyện đáng kể mỗi năm game, để làm trần: (a) vài chuyện (3–5); (b) mỗi tháng một chuyện; (c) để đo rồi chỉnh.
