# 159 — Địa điểm bên trong và hành động, cả hành động ẩn (đặc tả, 2026-12-21)

> **Trạng thái: câu 1–5 §8 ĐÃ DUYỆT 2026-12-21** («Theo bạn, làm tiếp», ghi ở `CAN-DUYET-LAI.md`); **§3.7–3.9 và câu 6–8 ĐÃ DUYỆT 2026-12-21 theo đề xuất** («Cứ làm theo đề xuất»); số đo làm lại theo bản đồ 7a ở `163`; chưa code.
> Người dùng 2026-12-21: «nơi nào cũng giống nhau, việc di chuyển thành trấn… quá dễ dàng và sự khác biệt không quá lớn (bản cũ) khiến cảm giác game khá trống rỗng»; «phần tu hành có các hành động tu luyện cho từng nấc, hiện tại đang chỉ dùng ‹tu luyện›, nên thiết lập các hành động này cùng các hành động thế giới». Bước 6 của thứ tự `153` §2 (mảng F + G), khối lớn nhất nên chia 5 đợt (§4). Viết trên Claude Duet (không chạy game); mọi số **tạm**. Phạm vi **Đại Dực trước**, như `156` §1.1. Câu cần chốt ở §8, mỗi câu có lựa chọn đề xuất.
> Nguồn: `59` (khuôn địa điểm), `76` (hành động × tag), `84`, `85` (73 hành động, điều kiện mở / làm, 4 trạng thái hiện), `92` (nút → nơi → hành động, 2026-12-02, đã cũ), `151` §4 (nội cảnh: 99/178 hành động chết), `61` / `62` (nơi đặc thù), `146` §11 W4a / W4b, các đặc tả `154`–`158`; dữ liệu `DATA.dia_diem`, `du_lieu/hanh_dong_dia_diem.json` → `data_hd_dd.js`; code `DD_ACT` (`demo.js` và 17 file `he/*` thêm vào), `hd_dia_diem.js`, `chon.js` (`CHON`).

## 1. Đích
**Mỗi nơi có việc để làm, mỗi việc dùng được cho cả NPC**, và việc ở mỗi nơi phục vụ đúng các hệ đã đặc tả ở bước 1–5 (sự kiện, tài nguyên, thế lực, yêu thú, nơi ẩn). Không còn nơi trống, không còn nút bấm «chưa có tác dụng».

## 2. Hiện trạng (Đại Dực)

| Phần | Đang có | Vấn đề |
|---|---|---|
| Nơi | 733 nơi trong 56 nút có người (673 công khai, 24 thấy nhưng cần quyền, 36 ẩn), gồm 156 văn phòng thế lực `vp:` và 74 nơi đặc thù `dt:` | |
| Nơi không có hành động (đếm tĩnh, xem dưới) | Chắc chắn trống: **cổng 17/17**, **nhà dân 25/25**, trận truyền tống 11/11, kho vật tư 8/8, sơn môn 4/4, điện chính 4/4, cổng gia tộc 2/2, đại sảnh 2/2, cửa vào ẩn 2/2. Nơi đặc thù `dt:`: 32/74 không khớp hành động nào | Gần 80 nơi chắc chắn trống; văn phòng thế lực cần đếm lại trong trình duyệt |
| Hành động giả | **29 hành động** hiện ra nhưng bấm «chưa có tác dụng» (`hd_dia_diem.js`), ví dụ ăn uống, nghe kể chuyện, khiêu chiến chủ võ quán, đăng ký tỉ võ, tố giác, thăm tù, vào chợ đen nhỏ, dùng trận truyền tống, đổi công pháp bằng cống hiến | Vài cái đã có bản thật ở chỗ khác (đổi bằng cống hiến: K3b) → **trùng** |
| Nội cảnh thế lực | 126 nơi, 178 hành động, **99 chưa gắn** (`151` §4) | W4b đợt 0 |
| Hành động ẩn | `85` có `mo` (điều kiện biết) / `lam` (điều kiện bấm) và 4 trạng thái (Có / Khoá / Ẩn / Tạm đóng); nguồn mở có `bi_mat` | **Chưa có luật chung**: mỗi hành động tự viết điều kiện; NPC không dùng cùng điều kiện |

**Cách đếm:** Duet không chạy được game nên đếm **tĩnh**: tách 32 hành động có điều kiện viết bằng mẫu tên nơi (`ddRe`) trong code, so với id nơi ở Đại Dực. 19 hành động khác viết điều kiện bằng hàm (thành viên thế lực, công thức chế tác…) không tách được, nên số «trống» của `vp:` và `dt:` có thể cao hơn thật. Đợt D0 đếm chính xác trong trình duyệt (§4).

> **Sửa 2026-12-21 (`165`):** đếm lại trên bản thử 7a (313 nơi, 39 nơi chắc chắn trống) và khuôn hành động §3.6 thay bằng **hành động theo cờ** (`165` §3.2); đợt D0–D4 thay bằng F0–F3 của `165`. Phần còn lại của mục này (8 nhóm việc, lấp nơi trống, luật hành động ẩn, công bằng NPC) giữ nguyên.

## 3. Thiết kế

### 3.1 Mỗi nơi phục vụ việc gì
Gom mọi việc vào **8 nhóm việc**; mỗi loại nơi khai nhóm nào nó phục vụ, rồi mới chọn hành động:

| Nhóm việc | Nối với | Ví dụ hành động |
|---|---|---|
| Sinh sống | lương thực, thương tích | ăn, nghỉ, chữa, ngủ nhờ |
| Kinh tế | `155`, W1 | mua, bán, làm thuê, ký gửi, vay, khai điểm |
| Tu luyện | `150` K2–K3b | tĩnh thất, tàng kinh, đổi bằng cống hiến, tham ngộ |
| Thế lực | `156`, `tranh_chuc` | nhận việc, xin gặp, tranh chức, đại tỉ, nộp cống |
| Tin | L9, `158` | dò hỏi, mua tin, đọc cáo thị, nghe kể chuyện |
| Đường | W3a | qua cổng, nộp phí, thuê thuyền, trận truyền tống |
| Thú | `157` | bãi săn, nhận treo thưởng, bán món thú, thuần thú |
| Ngầm | `158` | chợ đen, giấu người, thuê kẻ liều, tố giác |

### 3.2 Lấp nơi trống (Đại Dực)
- **Cổng (17):** một hành động «qua cổng» dùng chung: kiểm quyền vào, thu thuế qua cổng (nối phí W3a), khám xét khi đang bị truy nã (nối treo thưởng). NPC qua cổng tự động khi đi.
- **Nhà dân (25):** nơi riêng tư của chủ nhà (`158` §3.1): thăm, ngủ nhờ khi quen, giúp việc nhà; nối `quan_he_nha.js`.
- **Sơn môn, cổng gia tộc, cửa vào ẩn (8):** xin bái kiến, đưa thiếp, dùng mật hiệu / người giới thiệu.
- **Điện chính, đại sảnh (6) và kho vật tư (8):** gộp vào việc «xin gặp người đứng đầu» và «nộp / lĩnh vật tư» của thế lực chủ, hoặc gộp nơi (§8 câu 1).
- **Trận truyền tống (11):** nối hành động giả «dùng trận truyền tống» thành thật (đi nhanh giữa hai trận, tốn phí; quyền dùng theo thế lực chủ).

### 3.3 Hành động giả và nội cảnh chết
- 29 hành động giả: **trùng** với hành động thật thì xoá bản giả; **còn lại ẩn khỏi game** tới khi nối được (vẫn giữ trong dữ liệu), nối dần theo các đợt (§8 câu 2).
- 99 hành động nội cảnh chưa gắn (`151` §4): nối hoặc xoá theo đúng W4b đợt 0, trước khi thêm nơi mới.

### 3.4 Hành động ẩn: luật chung
Một hành động có hai điều kiện như `85`: **biết** (`mo`) và **làm được** (`lam`). Gom điều kiện biết thành **5 loại**, NPC và người chơi cùng luật:

| Loại | Ví dụ | Lấy từ |
|---|---|---|
| Biết nơi | vào chợ đen, dùng lối thoát | sổ biết nơi `158` §3.1 |
| Quen người | nhờ thợ rèn giỏi làm riêng, mua thuốc cấm của thầy lang | hảo cảm / độ quen với người phụ trách |
| Thân phận | lĩnh vật tư, vào tàng kinh tầng trong, ra lệnh tuần tra | thành viên, cấp, chức |
| Sự kiện, thời gian | ghi danh đại tỉ, hái linh dược mùa chín | lịch `154` / `S.sktg`, mùa |
| Manh mối | đào vật giấu, theo dấu kẻ trốn | nhiệm vụ, kẻ bị bắt khai, sự kiện |

- **Người chơi thấy:** chưa biết thì không hiện (Ẩn); biết mà chưa đủ điều kiện làm thì hiện **Khoá** kèm lý do; nghe đồn một phần thì hiện «nghe nói ở đây có thể…» (có thể sai, như `158`).
- **Tính cách không mở hành động cho người chơi**, chỉ làm NPC cân nhắc khác nhau qua `CN` (§8 câu 3). Ai cũng có thể thuê sát thủ nếu biết chỗ; người tốt chỉ ít khi muốn.
- **NPC:** `CHON` chỉ đưa vào danh sách những hành động mà NPC đó biết và làm được; điều kiện biết của NPC suy bằng luật như `158` câu 1.

### 3.5 Luật công bằng cho mỗi hành động
Mỗi hành động đổi thế giới phải có **bản NPC** (thẻ tag cho `CHON`, hoặc lối giải bằng công thức như đi săn). Chỉ việc **xem / giao diện thuần** (xem bảng, xem hàng, xem bảng xếp hạng) được là của riêng người chơi (§8 câu 4).

### 3.6 Khuôn dữ liệu cho một hành động
Mở rộng `hanh_dong_dia_diem.json` (xuất qua `x03`): `noi` (loại nơi), `nhom_viec` (§3.1), `mo` theo 5 loại §3.4, `lam`, `chi` (giờ tinh lực, bạc, vật), `kq` (kết quả ghi vào thế giới), `npc` (tag `CHON` hoặc «công thức»), `tt` (có / thiếu). Bỏ hẳn trạng thái «chỉ hiển thị» trong game.

### 3.7 Mỗi nút một bản sắc

> **Lưu ý 2026-12-21 (`161`):** số đo trong mục này lấy trên bản đồ đầy đủ (Đại Dực 58 nút). Bản thử `?dd=1` (29 nút) cho số khác (cạnh trung vị 235 km, vùng thú gần nhất trung vị 120 km); đo lại khi chốt bản đồ nền (`161` §6).

**Đo từ dữ liệu (Đại Dực):** 30 thôn có **cùng một môi trường** («đồng bằng, rừng») và **cùng một câu mô tả**; 12 trấn cũng vậy («đồng bằng, đường»; «Trấn buôn bán, chợ phiên, quan phủ địa phương»). Bộ nơi của các thôn chỉ khác nhau một hai chỗ, rút từ khoảng 10 loại nơi. Mỗi thôn trung bình có 1,7 món ở điểm tài nguyên; 3 nút kinh thành / sơn môn bậc 1 và 8 nút bậc 2 không có điểm tài nguyên nào. Giá ở mỗi nút đã khác theo kho (`gia_vat.js`), nhưng kho giống nhau thì giá cũng gần giống. Đúng là nơi nào cũng giống nhau.

**Luật:** mỗi nút có một bản ghi **bản sắc** gồm 8 mục, sinh bằng script từ dữ liệu đã có rồi sửa tay (§8 câu 6):
1. **Địa hình thật:** đọc từ lưới địa hình bản đồ lớn (`60` §3, t168) thay cho nhãn chung: ven sông, ven biển, đồi, rừng rậm, đầm, chân núi, đồng lúa, đèo. Địa hình quyết: hành động khai thác ở nút, loại ổ thú (`157`), điểm tài nguyên (`155`), loại đường (W3a).
2. **Nghề chính (1–2):** suy từ địa hình + điểm tài nguyên + thế lực có mặt: làng chài, làng thuốc, làng săn, làng gốm / rèn (gần mỏ), làng lúa, trấn bến, trấn mỏ, trấn chợ ngựa, thành binh khí… Nghề quyết phần dân theo nghề (`155` §3.7), việc làm thuê ở nút, và **một hành động riêng** của nút (đánh cá đêm, đãi cát tìm khoáng, theo đoàn săn…).
3. **Đặc sản (1):** một món làm ra ở đây rẻ, nơi khác đắt: lý do để buôn và để đoàn hàng chạy (W3b).
4. **Thiếu (1):** một món nút cần mà không có (thành không có điểm tài nguyên: thiếu lương, thuốc, khoáng): giá cao, là đơn hàng cho người chơi và thương nhân.
5. **Luật nơi đây (0–1):** từ nếp thế lực chủ (`156`) và quan phủ: cấm đánh nhau trong thành, giới nghiêm, thuế chợ cao, cấm mang binh khí, cần giấy thông hành, cấm hàng X. Luật đổi cách hành động ở nút chạy (cùng luật NPC).
6. **Người có tên (1–2):** chọn trong NPC sẵn có ở nút: thầy lang giỏi, thợ rèn danh tiếng, trưởng thôn khó tính; người này mở hành động «quen người» (§3.4).
7. **Mầm chuyện (1):** một căng thẳng riêng của nút cho khung `154`: tranh nước với làng bên, nợ thổ phỉ, đền thờ thú (`157` §3.8), mỏ cạn dần.
8. **Lịch riêng:** phiên chợ (trấn: mỗi tháng một lần), hội làng / lễ (mỗi năm một lần, theo mùa vụ nghề chính): NPC đổ về, giá đổi, có việc tạm.

Ở thẻ nút người chơi thấy nghề, đặc sản, luật và mầm chuyện **theo điều đã biết** (nghe đồn trước khi tới, tới rồi mới chắc).

### 3.8 Đi lại phải có giá
**Đo:** cạnh trong Đại Dực trung vị 97 km (khoảng 2,4 / 24 giờ tinh lực một tháng), 10 % cạnh dài trên 391 km (~10 giờ). W3a đã thêm loại đường (thuỷ ×0,67, đèo ×1,6), trạm phí, tắc theo mùa. Còn thiếu:
- **Nguy hiểm theo cạnh:** mỗi cạnh có **mức an ninh** tính từ số thật: thú ở hai đầu và nút kề (`157`), sơn trại / thổ phỉ gần (`158`), tuần tra của thế lực chủ (`tl_quyet`). Đi qua cạnh kém an ninh thì có thể gặp chuyện (cướp, thú, kẻ thù), NPC cùng luật (§8 câu 7).
- **Cổng và giấy:** vào thành phải qua cổng (§3.2): khám, thuế, giấy thông hành theo luật nơi đây.
- **Mang theo:** hàng nặng (đoàn hàng W3b) đi chậm hơn và dễ bị nhắm hơn.
- **Tin trễ:** chuyện ở xa đến muộn và có thể sai (L9), nên có lý do tự đi xem.
- **Lý do phải đi:** đặc sản và thiếu (§3.7), ổ thú dải cao (`157`), linh địa từng hành cho tu luyện (`160`), thầy giỏi, đại hội: đi xa là vì có thứ ở xa đáng lấy, không phải vì bản đồ rộng.

**Bước 7 (bản đồ) phải thêm:** nhãn địa hình cho từng nút từ lưới bản đồ lớn; thuộc tính cạnh (đường lớn / đường mòn / đường thuỷ / đèo, an ninh); **điểm dừng dọc đường** (quán, trạm) trên cạnh dài trên 200 km (§8 câu 8); biểu tượng nghề / đặc sản trên bản đồ; lớp «điều đã biết» (đã có sương mù theo nút).

### 3.9 Tu luyện theo nấc gắn với nơi chốn
Tách thành đặc tả riêng **`160`** vì nó đụng tốc độ tu (đã đo ở K1 / K2) và cần đo riêng; nhưng **dùng chung khuôn hành động §3.6** và làm cùng đợt D1–D2 (§4). Tóm tắt: thay một nút «Tu hành» bằng hành động tu theo chặng (`144` §4), mỗi cái gắn nơi, vật, mùa, thầy, thế lực.

## 4. Chia đợt

> Sửa 2026-12-21: phần khuôn và cờ của D0–D4 làm theo `165` §4 (C0–C3); thứ tự chung ở `167` §4.

| Đợt | Nội dung | Đạt khi |
|---|---|---|
| D0 | **Kiểm kê chính xác** trong trình duyệt (phiên PC): với mỗi nơi Đại Dực, đếm `DD_ACT.filter(a => a.ok(d))` trừ hành động giả; xoá giả trùng, ẩn giả còn lại; W4b đợt 0 (nối / xoá 99 nội cảnh) | Có bảng nơi → số hành động thật; không còn nút «chưa có tác dụng» trong game |
| D1 | Nơi chung của thôn / trấn / thành: cổng, nhà dân, quán, chợ, y quán, kho, trận truyền tống (§3.2); **bản sắc 56 nút** (§3.7; bản thử: 19 nơi theo `163` §3) và hành động riêng theo nghề; hành động tu chặng 1–7 (`160`) | Mọi nơi công khai ở thôn / trấn / thành Đại Dực có ≥ 1 hành động thật |
| D2 | Nội cảnh thế lực đợt 1 (`151`): tông môn, võ quán, thế gia, xưởng: tĩnh thất, tàng kinh, diễn võ đài / đại tỉ (`156` §3.8), nộp cống (`156` §3.7); an ninh cạnh (§3.8); hành động tu chặng 8–19 (`160`) | Mỗi thế lực Đại Dực có ít nhất một nơi và một việc chạy thật |
| D3 | Nơi đặc thù `dt:` (74) và 3 khu đặc thù (`158` §3.3); nội cảnh đợt 2: quan phủ, bang phái ngầm | Mỗi nơi `dt:` có ≥ 1 hành động thật hoặc được gộp |
| D4 | Hành động ẩn (§3.4) cho mọi nơi, bãi săn theo `157` | NPC và người chơi cùng điều kiện; có hành động chỉ mở qua người quen / manh mối |

## 5. Đo
- Số nơi Đại Dực có 0 hành động thật (mục tiêu 0, trừ nơi đã gộp).
- Phần hành động đổi thế giới có bản NPC (mục tiêu 100 %); số lượt NPC dùng mỗi hành động mỗi năm (hành động không ai dùng trong 5 năm là dấu hiệu thừa).
- Bot `?bot=7` không lỗi JS sau mỗi đợt; tốc độ mô phỏng không chậm thêm quá 5 % mỗi đợt.

## 6. Rủi ro
- Khối lượng lớn: làm theo đợt, mỗi đợt kiểm được riêng; đợt nào cũng chạy được bot.
- Nhiều hành động cho NPC làm `CHON` nặng hơn: hành động ít người dùng giải bằng công thức gộp thay vì từng lượt.
- Gộp nơi làm mất chỗ người dùng đã viết tay (`61`, `62`): chỉ gộp nơi sinh tự động, nơi viết tay chỉ thêm hành động.

## 7. Code dự kiến
`hanh_dong_dia_diem.json` + `x03` (khuôn §3.6); bỏ `hd_dia_diem.js` (hành động giả) khi D0 xong; hành động mới viết theo mẫu `DD_ACT` hiện có, mỗi cái kèm tag `CHON`; luật biết hành động trong `biet.js` (dùng chung với `158`); kiểm kê D0 là một đoạn JS chạy trong tab demo, ghi kết quả ra `window._dd_dem`.

## 8. Cần người làm game quyết

1. **Nơi không đáng có việc riêng** (kho vật tư, điện chính, đại sảnh…): (a) **đề xuất:** gộp vào việc của thế lực chủ (xin gặp người đứng đầu, nộp / lĩnh vật tư) và gộp nơi sinh tự động trùng chức năng; nơi viết tay thì giữ, chỉ thêm việc; (b) giữ mọi nơi, cho mỗi nơi một hành động «xem / hỏi chuyện» chung.
2. **29 hành động giả:** (a) **đề xuất:** xoá cái trùng bản thật, ẩn khỏi game cái còn lại tới khi nối được; (b) để hiện như bây giờ.
3. **Hành động ẩn và tính cách:** (a) **đề xuất:** 5 loại điều kiện biết (biết nơi, quen người, thân phận, sự kiện / thời gian, manh mối), cùng luật NPC; tính cách không mở hành động, chỉ đổi cách NPC cân nhắc; (b) có hành động chỉ hiện với người chơi mang tính cách / tag hợp.
4. **Hành động riêng người chơi:** (a) **đề xuất:** chỉ việc xem / giao diện thuần; việc đổi thế giới phải có bản NPC; (b) mọi hành động đều phải có bản NPC, kể cả việc xem.
5. **Thứ tự đợt:** (a) **đề xuất:** D0 → D1 → D2 → D3 → D4 như §4 (dọn trước, lấp nơi chung, rồi thế lực, đặc thù, cuối cùng luật ẩn); (b) làm luật ẩn D4 ngay sau D0, để các đợt sau viết hành động theo luật mới luôn.
6. **Bản sắc nút:** (a) **đề xuất:** script sinh 8 mục §3.7 cho cả 56 nút từ địa hình bản đồ lớn, điểm tài nguyên, thế lực, NPC sẵn có; bạn sửa tay khoảng 15 nút quan trọng (kinh thành, thành, trấn lớn, làng đầu game); (b) viết tay cả 56.
7. **Nguy hiểm trên đường:** (a) **đề xuất:** mỗi cạnh có mức an ninh tính từ thú, sơn trại / thổ phỉ, tuần tra (số thật, đổi theo thế giới); gặp chuyện khi qua cạnh kém an ninh, NPC cùng luật; (b) chỉ giữ trạm phí và mùa như W3a.
8. **Cạnh dài:** (a) **đề xuất:** bước 7 thêm điểm dừng dọc đường (quán, trạm, miếu hoang) trên cạnh dài trên 200 km, là chỗ nghỉ và chỗ chuyện xảy ra; (b) giữ cạnh như hiện nay.
