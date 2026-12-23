# 182 — Đặc tả phá quan và cải mệnh (phiếu D02, 2026-12-23)

> Phiếu: `CAN-VIET-DAC-TA.md` D02. Đọc kèm: `144` (§2, §3, §11), `142`, `34` §1 và §5, `105` §0–§2, `175` §6 và TQ12, `128` phụ lục R.
> Nhãn: **[ND]** người dùng đã nói; **[Claude]** đề xuất, được sửa hoặc bác; **[Mã]** đã mở file kiểm ngày 2026-12-23; **«chưa kiểm»** là chưa mở mã. **Mọi số đều tạm.**
> Bảng **«tổng cộng thêm» có trần** dùng chung cho D02, D03, D04 nằm ở §3.6; D03 và D04 trỏ về đây.
> Phụ thuộc D01 (chiến đấu, đang viết ở phiên khác, file 181): chỗ nào dựa vào trận hiện tại thì ghi **«giả định D01»**.

## 1. Đích

- Lên đại cảnh giới là một **khúc ngoặt của đời võ giả**, không chỉ là thanh đầy. Người chơi dừng lại, nhìn ba bốn con đường, chọn một, **cả đời không đổi** [ND].
- Lựa chọn ra từ **cách mình đã sống** trong cảnh giới vừa qua: đánh nhiều thì ra lựa chọn trận, ngồi thiền nhiều thì ra lựa chọn ngộ tính, làm nghề nhiều thì ra lựa chọn nghề. Người chơi đọc được vì sao mình được những thứ đó, và lần sau có thể **cố ý sống khác** để lấy thứ mình muốn.
- Phá quan có **cách làm**, không chỉ là bấm Đạt / Hỏng: chậm mà chắc, nhanh mà tốn, hay liều ở nơi khắc nghiệt. Cách làm và chuyện có ăn vật nhiều hay không quyết **căn cơ**, căn cơ quyết độ hiếm của lựa chọn.
- NPC đi cùng luật [ND]: hai võ giả cùng nấc khác nhau ở cải mệnh, người chơi đánh giá được đối thủ («hắn từng chịu đòn chí tử mà đứng dậy»).
- Khác đi so với hiện nay: mỗi đời có 5 lần chọn (Đại Dực bắt đầu ở nấc 2 nên đủ cả 5 ranh), hai lần chơi khác nhau ra hai võ giả khác nhau dù cùng công pháp.
- Game là võ giả, không phải tu tiên [ND]: tên và tác dụng đều là thân thể, khí, Thế, kình, ý; không có linh căn, pháp thuật.

## 2. Hiện trạng [Mã]

| Phần | Mã đang làm gì | File, hàm |
|---|---|---|
| Ranh phá quan | Nấc cuối của đại cảnh giới (4, 7, 11, 15, 18) có thanh phá quan và công pháp phải học trước | `he/tu_hanh.js` `CF.quan`, `DOI` |
| Bài phá quan | Hai nút Đạt / Hỏng. Lần nào cũng bế quan một tháng (`DP.beQuanPhaQuan`, `he/dot_pha.js:320`: nơi kín không lộ tin, có hộ pháp thì ít lộ). Đan đột phá có sẵn thì tự dùng, hỏng mà có đan thì không bị thương. Đạt: «Bán bộ», thanh phá quan = 20 % (`CF.banBo`) | `TUH.phaQuan` |
| Lên cảnh giới | Chỉ tăng nấc, đầy lại khí huyết, nội công, tinh lực; sang đại cảnh giới thì ngộ tính +4. **Không có lựa chọn nào** | `TUH.lenNac` (`tu_hanh.js:123`) |
| NPC | Cùng thanh, gieo `0,5 + 0,4 × ngộ/100` cho cả mini game và phá quan; hỏng phá quan thì bị thương (`p.bt`); lên nấc ở `lenNpc` | `hutNpc`, `lenNpc` |
| Dược lực | Mỗi thanh có `D` (dược lực đã hấp thụ), tác dụng vật = dược lực × (1 − D / M), `D` tan 5 mỗi tháng | `tacDung`, `CF.tran`, `CF.tanThang` |
| Chỉ số người chơi | `(1 + cộng công pháp + S.pv[k])` × gốc. `S.pv` là cộng vĩnh viễn từ cơ duyên, mỗi chỉ số kẹp 5 % | `nv.js:43–47`, `co_duyen.js:33` |
| Trận người chơi | `taNguoiChoi` đọc `NV.chiSo()` và `S.buff`. Chỉ số trận có: tấn công, phòng ngự, tốc độ, hội tâm, chính xác, né, xuyên giáp, hút máu (`CSX`). **Chưa có** đánh bay, sát thương chuẩn, thoát chết. Khí huyết về 0 là gục, trận dừng | `he/chien.js` `taNguoiChoi`, `danhThuan`, `nhan()` (dòng 222), dừng ở 330 |
| Địch trong trận | `taDich` dựng địch **từ nấc và bậc**, không đọc chỉ số riêng của NPC có tên (`opt.npc` chỉ dùng cho ngưỡng Thế). Cải mệnh của NPC hiện sẽ không vào trận với người chơi | `chien.js:116–158` |
| Sau trận | Bên gục chọn chịu chết / trả giá / cầu xin; bên thắng chọn giết, tha, nhận giá | `he/ket_tran.js` `KT.thang`, `KT.thua` |
| Trận giữa NPC | Một số sức `XH.sm` = tích các hệ số × `NV.boi(nấc)` × (1 + Σ`pv`) × `NHQ.hsTT`. `NHO.gt` đánh tối đa 5 hiệp, máu là phần 0–1, giữa trận chọn đánh tiếp / chạy / thuốc / bùa / xin tha | `he/xa_hoi.js:40`, `he/nho.js` `NHO.gt` |
| Sức NPC chỗ khác | Tranh đoạt và bí cảnh có **công thức sức riêng**, gọn hơn `XH.sm` | `he/tranh_doat.js:18`, `he/bi_canh.js:110` |
| Cân nhắc | `CN` có `th_tien_do`, `th_thua_duoc`, `giu_tien`, `ngai_danh`, `lay_duoc`…; **chưa có** yếu tố nào quy giá trị «mạnh lên trong trận» | `he/can_nhac.js`, `cn_danh_muc.js`, `tu_hanh.js` (đăng ký `th_*`) |
| Cách tu của NPC | Mỗi tháng NPC chọn một cách tu ở nơi đang đứng qua `CN` (`tu_cach`): lao động, học quyền, việc nặng, mộc nhân, luận võ, ngâm thuốc, tĩnh toạ, tham ngộ, nghe giảng | `he/cach_tu.js`, `du_lieu/cach_tu.json` |
| Cờ nơi | Địa lý cố định của nút: núi, núi lửa, tuyết, băng, hang, hoang mạc, đầm… | `he/co.js` `CO.dia` |
| Lưu | Phiên bản lưu `v:1` | `luu.js` |
| Mở theo đại cảnh giới | Số ô vận, nội lực (5), Chu Thiên và Linh Giác (8), kình lực (12), võ ý (16) | `he/mo_khoa.js` `BANG`, `chien.js` `CF.mo`, `CF.tm` |

**Chưa kiểm:** chỗ ghi tinh lực theo loại hành động của người chơi (bọc `DD_ACT[*].run` hay `TH.troiGio`); `mp_song.js` (mô phỏng gọi `DP.thu`); tốc lĩnh hội trong `hap_thu.js`; thời gian khỏi thương trong `thuong.js`; thang mị lực trong `mi_dao.js`; tỉ lệ thành nghề phụ NPC trong `nghe_phu.js`.

## 3. Thiết kế

### 3.1 Khi nào [ND + Claude]

Năm ranh, cả người chơi và NPC:

| Ranh | Từ → tới | Lúc chọn |
|---|---|---|
| r1 | 4 → 5 Nội Tức | thanh phá quan đầy, vừa lên nấc 5 |
| r2 | 7 → 8 Thông Mạch | vừa lên nấc 8 |
| r3 | 11 → 12 Hoá Kình | vừa lên nấc 12 |
| r4 | 15 → 16 Đại Tông Sư | vừa lên nấc 16 |
| r5 | 18 → 19 Cực Cảnh | vừa lên nấc 19 |

Ranh 1 → 2 không có (vào dễ, và bản thử Đại Dực bắt đầu ở nấc 2). Lên tiểu nấc trong cùng đại cảnh giới **không** có cải mệnh (`144` §2 mục 6 vẫn là đề xuất riêng, xem «Để sau»).

### 3.2 Ba cách phá quan [Claude]

Chọn ở lần làm bài phá quan (`TUH.phaQuan`). Hỏng thì làm lại và chọn lại cách. Kết quả Đạt / Hỏng vẫn đến từ bài phá quan (nay là nút, sau là thử thách của D05); cách chỉ đổi **tỉ lệ đạt cho NPC, độ rộng vùng đúng cho người chơi** và hậu quả.

| | **Tĩnh** (bế quan) | **Dược** (đan dược) | **Hiểm** (nơi khắc nghiệt) |
|---|---|---|---|
| Điều kiện | như nay | có 2 viên đan đột phá đúng dải (đang bán ở tiệm thuốc, `DP.hangThuoc`) | đang ở nút có cờ địa lý núi, núi lửa, tuyết, băng, hang, hoang mạc, đầm (`CO.dia`), hoặc điểm tài nguyên dải ≥ dải cảnh giới tới |
| Tốn | bế quan trọn một tháng, như nay (lộ tin, hộ pháp giữ nguyên) | 2 viên đan, nửa tháng tinh lực, không bế quan nên không lộ tin | trọn một tháng ở nơi đó, không có hộ pháp |
| Đạt (NPC gieo) | `0,5 + 0,4 × ngộ %` như nay | +0,15 | −0,10 |
| Đạt (người chơi) | như nay | vùng đúng rộng hơn (D05 quyết cách rộng) | vùng đúng hẹp hơn |
| Hỏng | như nay: đan có thì không thương | mất 2 viên, không thương | trọng thương (trần của `34` §1.3: không chết, không tàn phế) |
| Đạt thì thanh phá quan khởi | 20 % | 40 % | 20 % |
| Căn cơ (§3.3) | +10 | −15 | +5 |
| Để lại | — | **dược lực tồn**: mọi thanh của nấc mới bắt đầu với `D = 40` (vật tu hành ăn kém ở đầu cảnh giới mới, tan 5 mỗi tháng như luật `D` hiện có) | đạt vẫn có 30 % bị thương nhẹ; **một lựa chọn cải mệnh lên một bậc hiếm** (§3.4) |

Ý của ba cách: Tĩnh là mặc định an toàn; Dược cho người có bạc đi nhanh mà trả bằng căn cơ và vật kém tác dụng một thời gian; Hiểm cho người muốn lựa chọn tốt mà chịu rủi ro, và là lý do để đi tới núi, hang, đầm (gắn với «cách tu gắn nơi chốn», `160`). Hiểm **không** đòi đánh thắng ai (`144` §1); ở nơi đó có thể gặp thú hay người theo luật thế giới sẵn có, nhưng phá quan không phụ thuộc trận.

Số liệu kiểm nhanh với luật `D` đang chạy (`CF.tran` hạ 20 · trung 45 · hiếm 130): với `D = 40`, vật phổ thông vô dụng, vật ít gặp còn 11 %, vật hiếm còn 69 %; sau 8 tháng `D` về 0.

### 3.3 Căn cơ [Claude]

Một điểm 0–100 tính **lúc lên cảnh giới**, từ cả đại cảnh giới vừa qua:

```
căn cơ = 55 + cách phá quan (Tĩnh +10 · Dược −15 · Hiểm +5)
           − 40 × tỉ lệ dược
           − 4 × số lần hỏng (mini game + bài phá quan, tính tối đa 5 lần)
           + phẩm tâm pháp chính (hạ 0 · trung 3 · thượng 6 · cực 10 · thần 15)
kẹp 0–100.   thô < 40 ≤ vững < 72 ≤ viên mãn
```

- **Tỉ lệ dược** = phần % thanh lấp bằng vật (vật phá bình cảnh, cả của người chơi và của NPC) chia tổng % thanh đã lấp trong đại cảnh giới. Đi mài bình cảnh thay cho ăn vật thì tỉ lệ dược thấp, căn cơ cao: chậm mà chắc.
- Ví dụ: kỳ tài không ăn vật, Tĩnh, tâm pháp thượng = 71 (vững, sát viên mãn); có tâm pháp cực = 75 (viên mãn). Người thường ăn vật cho 40 %, Tĩnh, tâm pháp trung, hỏng 1 lần = 48 (vững). Dược, ăn vật cho 50 %, hỏng 1 lần = 19 (thô).
- Căn cơ **không** đổi chỉ số, chỉ quyết độ hiếm của lựa chọn (§3.4). Thô vẫn được chọn đủ 3 cái, không bị phạt thêm.
- Màn Đạo tu ở nấc cuối hiện căn cơ dự tính và từng phần cộng trừ, để người chơi biết mình đang ở đâu trước khi phá quan.

### 3.4 Vết đường tu và cách ra lựa chọn [Claude]

**Vết** là tinh lực đã tiêu trong đại cảnh giới, gom vào 4 nhóm. Đếm từ nấc đầu của đại cảnh giới tới lúc lên cảnh giới mới (gồm cả lúc bán bộ), rồi xoá.

| Nhóm | Gồm (người chơi: theo hành động; NPC: theo cách tu tháng và việc trong kế hoạch tháng) |
|---|---|
| **Chiến** | trận, tỉ thí, đấu tập, luận võ, mộc nhân, săn, thanh trừng |
| **Thân** | việc nặng, lao động, khuân vác, ngâm thuốc, hái, khai mỏ, leo núi, đi đường |
| **Tâm** | tĩnh toạ, tham ngộ, nghe giảng, học quyền, lĩnh hội công pháp, mài bình cảnh |
| **Đời** | làm thuê có nghề, luyện đan, rèn, y, buôn bán, việc thế lực, giao thiệp |

Nút «Tu hành» chung tính vào nhóm của **cách tu ở nơi đang đứng** (`cach_tu.json`: mộc nhân, luận võ → Chiến; lao động, việc nặng, ngâm thuốc → Thân; tĩnh toạ, tham ngộ, nghe giảng, học quyền → Tâm); không có cách tu riêng thì tính Tâm. Bảng ánh xạ để trong dữ liệu (`cai_menh.json` → `vet`), theo mã hành động và mã cách tu. **Chưa kiểm** tên trường của hành động người chơi.

**Ra lựa chọn** (tất định, không xúc xắc):

1. Ba ô, mỗi ô một **loại**: A chỉ số, B cơ chế trận, C đời sống.
2. Trong mỗi loại, mỗi lựa chọn hợp lệ (đúng ranh, người này chưa lấy, có bậc cần) có điểm `= tỉ phần vết của nhóm mạnh nhất mà lựa chọn thuộc + 0,15 × băm(hạt ván, mã người, ranh, mã lựa chọn)`; lấy điểm cao nhất. Băm cho người sống cân bằng vẫn có khác biệt giữa hai ván, nhưng người dồn hẳn một nhóm gần như chắc ra đúng nhóm đó.
3. **Độ hiếm theo căn cơ:** xếp ba ô theo tỉ phần vết của lựa chọn trong ô, cao xuống thấp.
   - Thô: cả ba ô bậc thường.
   - Vững: ô đầu bậc hiếm.
   - Viên mãn: cả ba ô bậc hiếm, **thêm ô thứ tư**: món riêng của cảnh giới (bậc quý, §3.5 bảng Q).
   - Phá quan Hiểm: nâng thêm một bậc cho ô cao nhất chưa hiếm (thô → 1 ô hiếm, vững → 2 ô hiếm; viên mãn không thêm).
   - Ô hiếm chỉ lấy lựa chọn có giá trị hiếm; không có cái nào thì lấy bậc thường. Lựa chọn chỉ có bậc hiếm (ví dụ Bất khuất) chỉ ra ở ô hiếm.
4. Một mã đã lấy thì **không ra lại** ở ranh sau (để đời võ giả đa dạng, và để một chỉ số không dồn quá trần). Một loại hết lựa chọn hợp lệ thì ô đó lấy từ loại khác.
5. Danh sách sinh ra một lần lúc lên cảnh giới và **lưu ngay** (§3.9). Nạp lại không sinh lại.

### 3.5 Danh mục lựa chọn [ND + Claude]

Người dùng đã nêu cho Thông Mạch [ND]: tốc đánh +10 %, máu +10 %, đánh bay, chịu đòn chí tử không chết mà hồi 20 % máu, tăng ngộ tính, tăng tỉ lệ luyện đan. Cả sáu có trong danh mục dưới (A04 hiếm, A01, B02, B01, C01, C02). Phần còn lại là đề xuất.

Cột **Ranh**: lần nào được ra. Cột **NPC ×**: hệ số nhân vào sức NPC cho trận giữa NPC (§3.8), bậc thường / hiếm; số tạm, phải đo lại theo §6 mục 5.

**A — Chỉ số** (phần trăm cộng vào hệ số chỉ số dẫn xuất, đi qua bảng trần §3.6)

| Mã | Tên | Nhóm | Thường | Hiếm | Ranh | NPC × |
|---|---|---|---|---|---|---|
| A01 | Cường huyết | Thân | khí huyết +8 % | +12 % | 1–5 | 1,04 / 1,06 |
| A02 | Trọng quyền | Chiến | tấn công +6 % | +10 % | 1–5 | 1,05 / 1,08 |
| A03 | Thiết bì | Thân | phòng ngự +8 % | +12 % | 1–5 | 1,03 / 1,05 |
| A04 | Khinh thân | Thân, Chiến | tốc độ +6 % | +10 % | 1–5 | 1,05 / 1,08 |
| A05 | Tinh nhãn | Chiến | chính xác +8 % | +12 % | 1–5 | 1,03 / 1,05 |
| A06 | Lưu ảnh | Thân | né tránh +8 % | +12 % | 1–5 | 1,03 / 1,05 |
| A07 | Hội tâm | Chiến, Tâm | hội tâm +10 % | +15 % | 1–5 | 1,03 / 1,05 |
| A08 | Trường khí | Tâm | nội lực tối đa +10 % | +15 % | 1–5 | 1,02 / 1,03 |
| A09 | Vững Thế | Thân, Tâm | Thế tối đa +8 % | +12 % | 1–5 | 1,03 / 1,05 |
| A10 | Định thần | Tâm | kháng hiệu ứng xấu +0,06 | +0,10 | 2–5 | 1,02 / 1,03 |

**B — Cơ chế trận** (mọi cái mỗi trận tự chạy, không cần bấm)

| Mã | Tên | Nhóm | Thường | Hiếm | Ranh | NPC × |
|---|---|---|---|---|---|---|
| B01 | Bất khuất | Thân | — | khí huyết về 0 lần đầu trong trận: không gục, còn 20 % khí huyết, Thế hồi tới 50 % | 2–5 | `NHO.gt`: máu về 0,2 một lần (§3.8); chỗ khác 1,12 |
| B02 | Chấn thoái (đánh bay) | Chiến | đòn trúng có 8 % làm địch bật lùi: chậm nhịp 0,5 giây, mất 6 % Thế | 12 %, 0,6 giây, 8 % Thế | 1–5 | 1,04 / 1,06 |
| B03 | Xuyên tâm | Chiến | 8 % sát thương là sát thương chuẩn (bỏ qua phòng ngự) | 12 % | 2–5 | 1,03 / 1,05 |
| B04 | Đoạt khí | Chiến, Thân | địch vỡ Thế vì đòn của mình: hồi 6 % khí huyết | 10 % | 1–5 | 1,03 / 1,05 |
| B05 | Tiên phát | Chiến | đòn đầu mỗi trận chắc trúng, chắc chí mạng | hai đòn đầu | 1–5 | 1,03 / 1,04 |
| B06 | Huyết chiến | Chiến | khí huyết dưới 30 %: tấn công +15 % | +25 % | 1–5 | 1,03 / 1,05 |
| B07 | Ẩm huyết | Chiến, Thân | hút máu +0,03 | +0,05 | 2–5 | 1,03 / 1,05 |
| B08 | Tụ khí | Tâm | hồi nội lực trong trận +25 % | +40 % | 1–5 | 1,02 / 1,03 |

**C — Đời sống** (ngoài trận)

| Mã | Tên | Nhóm | Thường | Hiếm | Ranh | Móc vào |
|---|---|---|---|---|---|---|
| C01 | Ngộ đạo | Tâm | ngộ tính +3 | +5 | 1–5 | `S.ngo` / `p.ngo`, kẹp `CF.ngoMax` |
| C02 | Đan tâm | Đời | tỉ lệ thành luyện đan +8 điểm % | +12 | 1–5 | `CTC.pThanh`; NPC: nghề phụ đan (chưa kiểm) |
| C03 | Thiết thủ | Đời | tỉ lệ thành rèn +8 điểm % | +12 | 1–5 | như trên, nghề rèn |
| C04 | Dồi sức | Thân | tinh lực tối đa +6 % | +10 % | 1–5 | `NV.max('tam_luc')` |
| C05 | Thông huệ | Tâm | tốc độ lĩnh hội công pháp +15 % | +25 % | 1–5 | `hap_thu.js` (chưa kiểm) |
| C06 | Mài sắc | Tâm | mài bình cảnh nhanh +30 % | +50 % | 1–4 | `TUH.tocMai` |
| C07 | Thân hồi | Thân | khỏi thương nhanh hơn 25 % | 40 % | 1–5 | `thuong.js` (chưa kiểm) |
| C08 | Phong độ | Đời | mị lực +5 | +8 | 1–5 | `mi_dao.js` (thang chưa kiểm) |
| C09 | Dược thể | Thân, Đời | trần dược lực `M` của vật tu hành +20 % | +35 % | 1–4 | `CF.tran` |

C06 và C09 dừng ở ranh 4 vì từ nấc 19 không còn bình cảnh và vật phá bình cảnh để dùng. Không có lựa chọn tăng thọ: `160` §3.3b chưa cho vật tăng thọ (xem «Để sau»).

**Q — Món riêng của cảnh giới** (bậc quý; chỉ ra ở ô thứ tư khi căn cơ viên mãn; loại B; nối vào cái mới mở ở cảnh giới đó, `mo_khoa.js`)

| Mã | Ranh | Tên | Tác dụng | NPC × |
|---|---|---|---|---|
| Q1 | r1 Nội Tức | Khí hải | nội lực tối đa +15 % và hồi nội lực trong trận +30 % | 1,05 |
| Q2 | r2 Thông Mạch | Chu Thiên đại thành | Chu Thiên hồi ×1,5; Linh Giác ×1,5 (né, hội tâm, phát hiện phục kích) | 1,06 |
| Q3 | r3 Hoá Kình | Kình thấu cốt | kình lực gây Thế ×1,4; 10 % sát thương chuẩn | 1,06 |
| Q4 | r4 Đại Tông Sư | Ý tại chiêu tiên | võ ý ×1,5; đầu trận địch mất 10 % Thế | 1,06 |
| Q5 | r5 Cực Cảnh | Bất động | lần vỡ Thế đầu tiên mỗi trận không bị khựng; kháng hiệu ứng xấu +0,10 | 1,06 |

**Đánh bay khi trận chưa có cự ly** (giả định D01): trận hiện không có khoảng cách (`105` §0.2), nên «đánh bay» đổi thành **bật lùi** = mất nhịp và mất Thế. Nếu D01 thêm vị trí (nhìn chéo từ trên, nhiều địch, `122`), B02 thành đẩy lùi thật theo luật D01, giữ tỉ lệ.

### 3.6 Bảng «tổng cộng thêm» có trần — chung D02, D03, D04 [Claude]

**Luật:**
1. Mọi phần cộng của ba hệ **cải mệnh (D02), pháp bảo (D03), nhánh võ đạo (D04)** cộng thẳng với nhau (không nhân), rồi kẹp ở **trần chung**. Mỗi hệ còn có **phần tối đa của hệ** để không hệ nào thay được hai hệ kia.
2. **Không tính** vào bảng: cộng bị động của công pháp (đã có thức hải giới hạn, `105` §2), đan một trận (`S.buff`, `DAN.hsBao`), cơ duyên vĩnh viễn `S.pv` (đã kẹp 5 % mỗi chỉ số, `co_duyen.js`), binh khí đang cầm, mở theo cảnh giới (`mo_khoa`).
3. Tổng sau kẹp cộng vào cùng chỗ với `S.pv`: `(1 + cộng công pháp + S.pv[k] + TRAN[k])`. Với NPC: vào hệ số sức (§3.8).
4. Người chơi sắp chọn một thứ sẽ bị cắt vì trần thì thẻ lựa chọn ghi rõ «vượt trần, chỉ được thêm x». Màn Hồ sơ hiện mỗi chỉ số: đã cộng / trần, và phần của từng hệ.
5. Tổng các «phần tối đa của hệ» lớn hơn trần chung **cố ý**: không ai đầy cả ba hệ cho cùng một chỉ số, phải chọn dồn vào đâu.

| Chỉ số | Kiểu | Trần chung | D02 cải mệnh | D03 pháp bảo (gợi ý) | D04 nhánh (gợi ý) |
|---|---|---|---|---|---|
| Khí huyết | % | 40 | 25 | 20 | 20 |
| Tấn công | % | 30 | 20 | 15 | 15 |
| Phòng ngự | % | 30 | 20 | 15 | 15 |
| Tốc độ | % | 20 | 12 | 10 | 10 |
| Chính xác | % | 25 | 15 | 12 | 12 |
| Né tránh | % | 25 | 15 | 12 | 12 |
| Hội tâm | % | 30 | 20 | 15 | 15 |
| Thế tối đa | % | 25 | 15 | 12 | 12 |
| Nội lực tối đa | % | 30 | 20 | 15 | 15 |
| Xuyên giáp | điểm cộng | 0,15 | 0,10 | 0,10 | 0,10 |
| Hút máu | điểm cộng | 0,08 | 0,05 | 0,05 | 0,05 |
| Sát thương chuẩn | phần sát thương | 0,15 | 0,15 | 0,10 | 0,10 |
| Kháng hiệu ứng xấu | điểm cộng | 0,20 | 0,15 | 0,10 | 0,10 |
| Tỉ lệ bật lùi (đánh bay) | xác suất mỗi đòn | 0,15 | 0,12 | 0,10 | 0,10 |
| **Cứu gục** | lần mỗi trận | **1 lần tính chung** | B01 | ô hộ thân (`34` §5) | — |
| Ngộ tính | điểm | 12 | 12 | 0 | 6 |
| Tinh lực tối đa | % | 15 | 10 | 5 | 10 |
| Tỉ lệ thành nghề (đan, rèn riêng) | điểm % | 15 | 12 | 10 | 10 |
| Tốc độ lĩnh hội | % | 40 | 25 | 15 | 25 |
| Mài bình cảnh | % | 60 | 50 | 0 | 40 |
| Khỏi thương | % thời gian bớt | 50 | 40 | 20 | 30 |
| Mị lực | điểm | 10 | 8 | 5 | 5 |
| Trần dược lực `M` | % | 40 | 35 | 0 | 20 |

Với luật «không ra lại» (§3.4 mục 4), riêng cải mệnh không bao giờ chạm phần của nó ở một chỉ số (mỗi chỉ số tối đa một lần, ≤ 12 %); trần chỉ cắn khi có cả D03, D04. Cải mệnh là phần **khó đổi nhất** (không chọn lại), nên phần của D02 không lớn hơn hai hệ kia nhiều.

**Cứu gục, thứ tự** (giả định chờ D03 chốt): trong một trận chỉ được cứu gục một lần. Bất khuất (B01) xét trước, để không hao lượt dùng của pháp bảo hộ thân; đã dùng B01 thì ô hộ thân không kích nữa trong trận đó.

### 3.7 NPC chọn qua `CN` [Claude]

Một lần mỗi ranh, trong `lenNpc`, cùng danh sách ra theo §3.4 (vết NPC lấy từ cách tu tháng và kế hoạch tháng, gộp theo tháng). `CN.quyet` trên các lựa chọn, mỗi lựa chọn chỉ **khai báo** lợi, không viết công thức riêng.

| Yếu tố | Có sẵn? | Tính (bạc quy đổi) | Tính cách khuếch đại / làm nhẹ | Dùng cho |
|---|---|---|---|---|
| `th_tien_do` | có (`tu_hanh.js`) | `pt` = ước % tiến thêm trong đại cảnh giới sau | `cau_dao` | C01, C05, C06, C09 |
| `lay_duoc` | có (`cn_danh_muc.js`) | `g` = ước bạc thêm 12 tháng (0 nếu không có nghề đó) | (người túng quý hơn, sẵn có) | C02, C03, C08 |
| `cm_suc` | **mới** | (hệ số NPC − 1) × 100 × giá trị 1 % tu tiến (`CF.giaTri` × thước dải) | tăng: hiếu thắng, ham võ công, tàn bạo, nóng nảy, mộ cường; giảm: nhân từ | A02, A04, A05, A07, B02–B06 |
| `cm_song` | **mới** | như trên | tăng: nhút nhát, đa nghi, thương gia đình, nhẫn nại; giảm: dũng cảm | A01, A03, A06, A09, A10, B01, B07, B08, C04, C07 |
| `cm_can_co` | **mới** | điểm căn cơ đổi được × giá trị 1 điểm (tạm = 1 % tu tiến) | tăng: cầu đạo, nhẫn nại; giảm: nóng nảy, cơ hội | chọn cách phá quan |

- Ba yếu tố mới vì không yếu tố sẵn có nào đo «mạnh lên trong trận» hay «nền tảng lâu dài»; đã tra `CN.yt`. Chí hướng chạy qua `quy`: báo thù, hành hiệp → `cm_suc` ×1,3; làm giàu → `lay_duoc` ×1,3 (cầu đạo đã có trong `th_tien_do`).
- Phần sẽ bị trần cắt thì tính 0 lợi.
- **Chọn cách phá quan:** `CN.quyet` trên `cm_tinh`, `cm_duoc`, `cm_hiem`. Lợi: `th_tien_do` (% khởi thanh phá quan và tỉ lệ đạt), `cm_can_co`. Hại: `giu_tien` (giá 2 viên đan, Dược), `ngai_danh` (rủi ro trọng thương, Hiểm; có sẵn). Khả thi: Dược cần đủ bạc mua đan; Hiểm chỉ xét khi tháng đó NPC **đang** ở nút hiểm (NPC chưa tự đi tới nơi hiểm để phá quan: «Để sau»).
- NPC lưu gọn: `p.cm = "A01t.B02h.C01t"` (mã + bậc), `p.cmv = [chien, than, tam, doi, duoc, tong, hong]` số nguyên, xoá khi lên cảnh giới. 748 NPC ≈ 30 KB trước nén.

### 3.8 Trong trận và trong trận giữa NPC [Claude, giả định D01]

**Người chơi đánh** (`chien.js`):
- `taNguoiChoi`: chỉ số % nhân vào `cs` cùng chỗ `S.buff`; điểm cộng (xuyên giáp, hút máu, kháng) cộng thẳng; gắn `f.cm = { batKhuat, batLui, chuan, doatKhi, tienPhat, huyetChien, tuKhi, q }`.
- `nhan(f, d)`: nếu `f.hp − d ≤ 0`, `f.cm.batKhuat` còn và trận chưa cứu gục lần nào → `f.hp = 0,2 × hpMax`, `f.the = max(f.the, 0,5 × theMax)`, ghi nhịp «đứng dậy». Xảy ra **trong trận, trước khi có bên gục**, nên luật cầu xin / trả giá của `ket_tran.js` chỉ chạy khi gục thật. Bất khuất không cứu khỏi việc bị kết liễu **sau** trận (ra tay độc ở `KT.thua`, ám sát ngoài trận).
- Đòn trúng (`ra`): bật lùi = `o.luot += 0,5`, `o.the −= 6 % theMax`; sát thương chuẩn = phần `x` của `d` tính không qua hệ số thủ; Đoạt khí khi `o` vào vỡ Thế do đòn này; Tiên phát đặt `f.chac` trước đòn đầu; Huyết chiến nhân `tan_cong` trong `csHd` khi `hp < 30 %`; Tụ khí nhân `hoiNcHs`; Q2 nhân `CF.tm.khHoi`, `lgNac` riêng cho người đó; Q3 nhân `kinhLucHs`; Q4 nhân `voYHs`; Q5 bỏ khựng lần đầu.
- `taDich`: khi `opt.npc` có `cm`, áp **đúng như người chơi**. Đây là sửa nhỏ nhưng cần, vì hiện `taDich` bỏ qua dữ liệu riêng của NPC (§2); phần còn lại của khoảng trống đó (công pháp riêng của NPC vào trận) thuộc D01.
- Chữ trong trận theo mã khoá (`166` §3.8): `tran.cm.bat_khuat`, `tran.cm.bat_lui`, `tran.cm.doat_khi`…

**NPC đánh NPC:**
- Một hàm chung `CM.hs(p)` = tích hệ số NPC (bảng §3.5) của các lựa chọn của `p`, **sau** khi kẹp trần (§3.6). Nhân vào `XH.sm`, và vào hai công thức sức riêng ở `tranh_doat.js:18`, `bi_canh.js:110` (hiện ba chỗ tính sức khác nhau; gom về một hàm thì ít sai hơn).
- Bất khuất trong `NHO.gt`: khi `hp[B] ≤ 0` lần đầu và `B` có B01 → `hp[B] = 0,2`, ghi một dòng; không nhân 1,12 vào `XH.sm` nữa để khỏi tính hai lần. Ở tranh đoạt, bí cảnh (không có máu theo hiệp) dùng 1,12.
- **Khớp nhau:** người chơi đánh NPC (bộ máy trận đầy đủ) và NPC đánh NPC (một số sức) chỉ khớp nếu hệ số đo đúng theo §6 mục 5. Đó là lý do hệ số phải đo bằng chính bộ máy trận, không đặt tay.

### 3.9 Lưu, ván cũ, mô phỏng [Claude]

- Người chơi: `S.cm = { vet: {chien, than, tam, doi, duoc, tong, hong}, ds: [{ r, ma, bac }], cho: { r, diem, can_co, cach, lua: [{ ma, bac }] } | null, no: [r…] }`. `cho` có nghĩa là đang chờ chọn. Sau khi chọn thì `cho = null` và **tự lưu ngay**.
- Được **để sau**: lựa chọn chờ ở tab Đạo tu, không hạn, chưa có tác dụng tới khi chọn. Danh sách đã lưu nên để sau không đổi được gì.
- **Ván cũ** (nâng phiên bản lưu lên `v:2`): người chơi đã qua ranh mà không có `S.cm` → mỗi ranh đã qua thành một lựa chọn **nợ** (`no`), sinh lúc nạp với căn cơ vững, vết chia đều, rồi chọn bù như thường. NPC đã qua ranh → **gán bù** ngay lúc nạp: căn cơ theo băm(mã NPC, ranh) (thô 50 %, vững 40 %, viên mãn 10 %), chọn qua `CN` như §3.7, tất định nên nạp hai lần ra giống nhau. Lúc tạo thế giới, NPC sinh ra đã ở trên ranh cũng đi đúng đường gán bù này.
- **Mô phỏng (Sổ thiên cơ)**: bản sao cũng tính vết, căn cơ và chọn qua `CN` như NPC; nhật ký mô phỏng ghi «ba con đường hiện ra: …, bạn chọn …». Lựa chọn trong mô phỏng không ràng buộc ván thật. Người chơi nhờ vậy thấy trước sống kiểu nào ra lựa chọn nào: đúng tinh thần «đi lên nhờ hệ thống mô phỏng». **Chưa kiểm** chỗ móc trong `mp_song.js`.

### 3.10 Người chơi thấy gì

1. **Đạo tu, nấc cuối đại cảnh giới:** dòng «Căn cơ dự tính: vững (58)» kèm từng phần cộng trừ; thanh vết bốn nhóm («Chiến 42 % · Thân 25 % · Tâm 23 % · Đời 10 %»); ba nút cách phá quan, mỗi nút ghi điều kiện, cái tốn, cái được, nút nào chưa đủ điều kiện thì mờ kèm lý do.
2. **Lúc lên cảnh giới:** hộp «Cải mệnh», 3 hoặc 4 thẻ. Mỗi thẻ: tên, loại (biểu tượng A / B / C), tác dụng có số, độ hiếm (màu khung theo `34` §4: thường trắng, hiếm tím, quý vàng), dòng nhỏ «ra vì: bạn đánh nhiều ở Ngoại Luyện», cảnh báo vượt trần nếu có. Nút **Chọn** hỏi lại một lần («Cả đời không đổi»). Nút **Để sau**.
3. **Hồ sơ → Cảnh giới:** danh sách cải mệnh đã chọn theo từng ranh; bảng trần (đã cộng / trần, phần của từng hệ).
4. **Thẻ NPC:** cải mệnh của NPC hiện khi đủ quen (`biet.js`) hoặc sau khi đã giao đấu với họ; trước đó ghi «chưa rõ».
5. **Trận:** dòng nhịp khi một cải mệnh kích hoạt («X gượng đứng dậy», «Y bị đánh bật lùi»).
6. Mọi chữ qua mã khoá `cm.<ma>.ten`, `cm.<ma>.mo_ta`, `cm.cach.*`, `cm.can_co.*` trong `khung.json` (`166` §3.8).

### 3.11 Dữ liệu cần thêm

- `the_gioi/du_lieu/cai_menh.json`: danh mục §3.5 (mã, tên khoá, loại, nhóm, ranh, giá trị thường / hiếm, hệ số NPC, chỉ số trong bảng trần), bảng trần §3.6, ba cách §3.2, công thức căn cơ §3.3, ánh xạ vết §3.4. Xuất vào `data_he.js` bằng `x01` như các bảng khác.
- `khung.json`: các khoá chữ ở §3.10.
- Không thêm vật mới, không thêm nơi mới.

## 4. Đụng gì với luật đã chốt

| Luật | Ở đâu | Đụng thế nào | Cách xử lý |
|---|---|---|---|
| Đại đột phá không đòi thắng giao đấu | `144` §1 [chốt] | Hiểm đặt ở nơi có thú, có người | Phá quan không đọc kết quả trận nào; gặp chuyện ở đó là luật thế giới sẵn có |
| Đột phá hỏng không chết, không tàn phế; tệ nhất trọng thương | `34` §1.3 [chốt] | Hiểm hỏng thì bị thương | Trần đúng ở trọng thương |
| Không đan hỏng / giả / độc ở bản đầu | `34` §7 mục 4 (đề xuất, đang làm mặc định) | Dược «để lại dược độc» theo phiếu | Không thêm trạng thái độc; dùng lại `D` sẵn có của thanh (vật ăn kém), gọi là «dược lực tồn» |
| Bán bộ, thanh phá quan 20 % | `144` §3 [chốt], `CF.banBo` [tạm] | Dược khởi 40 % | Chỉ đổi số tạm theo cách; khung bán bộ giữ nguyên |
| Tâm pháp gánh toàn bộ tốc độ tu | `128` phụ lục R [chốt] | C05 (lĩnh hội), C06 (mài bình cảnh), C09 (trần dược lực) chạm việc tiến đường tu | Không cái nào nhân tốc độ tu vi; chúng nhắm lĩnh hội công pháp và vượt nghẽn. Cùng cách hiểu Claude đề xuất cho D04 «level», **người dùng chưa trả lời** → §7 câu 6 |
| Ô hộ thân dùng 1 lần mỗi trận | `34` §5 [chốt] | Bất khuất cũng cứu gục | Đề xuất một lần cứu chung mỗi trận, B01 trước (§3.6); giả định chờ D03 → §7 câu 5 |
| Chênh cảnh giới quyết nhiều | `105` §0.10, D01 | Cải mệnh có thể làm mờ chênh nấc | Một lựa chọn ≈ 3–8 % sức, cả 5 lần ≈ 15–30 % (§6 mục 6), nhỏ hơn một bước đại cảnh giới (×1,28); D01 đổi độ chênh thì chỉnh lại |
| Trần chỉ số gốc không tính trang bị | `105` §0.13 | — | Cải mệnh cộng vào chỉ số dẫn xuất, không vào sáu chỉ số gốc |
| NPC và người chơi cùng luật | `§0` phiếu [ND] | Người chơi có mô phỏng để thấy trước | Luật chọn giống hệt; mô phỏng chỉ cho thông tin, đúng ý «người chơi đi lên nhờ hệ thống» |
| Tiểu nấc được chọn 1 trong 2–3 lợi | `144` §2 mục 6, `142` §3.2 (đề xuất) | Hai cơ chế chọn lợi chồng nhau thì ngợp | Phiếu này chỉ làm đại cảnh giới; tiểu nấc để sau (đề xuất bỏ hẳn, xem «Để sau») |
| Đột phá lưới ô có ô đặc biệt | `175` TQ12 (người dùng chọn) | Cách phá quan và căn cơ có thể làm ô đặc biệt | Thuộc D05; D02 chỉ cấp đầu vào (cách, căn cơ) cho thử thách |
| Ba công thức sức NPC khác nhau | `xa_hoi.js:40`, `tranh_doat.js:18`, `bi_canh.js:110` [Mã] | Cải mệnh phải vào cả ba | Gom thành `CM.hs(p)` dùng ở cả ba (§3.8) |
| Địch trong trận dựng từ nấc | `chien.js` `taDich` [Mã] | Cải mệnh NPC không vào trận với người chơi | Đợt 3 cho `taDich` đọc `opt.npc.cm`; phần công pháp riêng của NPC để D01 |

Không có chỗ nào phải bỏ luật cũ.

## 5. Chia đợt code

Mỗi đợt kiểm được, commit riêng, không push (theo `CLAUDE.md`).

| Đợt | Làm | Kiểm được khi | Công (tạm) |
|---|---|---|---|
| Đ1 | `cai_menh.json`, xuất `data_he`; đếm vết và tỉ lệ dược cho người chơi và NPC; tính căn cơ; hiện ở Đạo tu; lưu `S.cm`, `p.cmv`. **Chưa có tác dụng** | vết và căn cơ đổi đúng theo việc làm; nạp lại ra cùng số | 1,5 ngày |
| Đ2 | Hộp chọn của người chơi; module trần §3.6 (`TRAN.cong(nguồn, chỉ số, giá trị)`, D03, D04 gọi chung); lựa chọn A và C cho người chơi | chọn A01 thì khí huyết +8 %; không chọn lại được; vượt trần bị cắt và báo | 2 ngày |
| Đ3 | Lựa chọn B và Q trong `chien.js`; `taDich` đọc `opt.npc.cm`; chữ nhịp trận | ca B01, B02, B03 theo §6 chạy bằng `danhThuan` hạt cố định | 2 ngày |
| Đ4 | NPC chọn qua `CN` (3 yếu tố mới); `CM.hs` vào ba công thức sức; Bất khuất trong `NHO.gt`; gán bù lúc tạo thế giới | DOL đạt; phân bố theo §6 mục 4 | 1,5 ngày |
| Đ5 | Ba cách phá quan cho người chơi và NPC; dược lực tồn; Hiểm bị thương | ca §6 mục 7–8 | 1,5 ngày |
| Đ6 | Ván cũ (`v:2`), mô phỏng, thẻ NPC, đo hệ số NPC theo §6 mục 5 rồi ghi số vào `cai_menh.json` | ca §6 mục 9; bảng hệ số đo xong | 1 ngày |
| | | **Tổng** | **≈ 9,5 ngày** |

Đ1–Đ3 không cần D01 xong. Đ3 làm lại phần trận nếu D01 thay bộ máy trận.

## 6. Đo và ca kiểm

1. **Tất định:** `DOL.chay([12,31,40,5],{thang:12})` đạt khi bật cải mệnh. Lưu ngay trước khi lên cảnh giới, nạp lại hai lần: cùng 3–4 lựa chọn, cùng căn cơ.
2. **Không chọn lại:** chọn xong không còn nút nào đổi; tải tự lưu sau khi chọn vẫn giữ lựa chọn; tải bản lưu **trước** khi chọn thì ra đúng danh sách cũ (không quay lại được danh sách khác).
3. **Vết:** người chơi dồn ≥ 70 % tinh lực vào đấu tập và săn suốt Ngoại Luyện → ít nhất 2 trong 3 lựa chọn ở r1 thuộc nhóm Chiến. Dồn vào tĩnh toạ, tham ngộ → C01 hoặc C05 có mặt.
4. **Căn cơ và NPC:** đo 561 NPC rải đều, 36 tháng: căn cơ thô 40–60 %, vững 30–50 %, viên mãn 5–15 %. Mỗi lựa chọn được chọn ≥ 1 % số lần và không cái nào > 20 %. NPC có tag hiếu thắng / ham võ công chọn loại A công và B nhiều hơn NPC nhút nhát ít nhất 1,5 lần; NPC có nghề đan chọn C02 nhiều hơn NPC không nghề.
5. **Hệ số NPC (đo, không đặt tay):** với mỗi lựa chọn trận ở bậc thường và hiếm: 400 trận `danhThuan` giữa hai đấu thủ giống nhau (nấc 8, cùng bộ kĩ năng), một bên có lựa chọn → tỉ lệ thắng `w`. Rồi tìm `k` sao cho bên không có lựa chọn mà nhân mọi chỉ số ×`k` thì cũng thắng `w`. Ghi `k` vào cột NPC ×. **Đạt** khi mọi lựa chọn có `w` 52–62 % (không vô dụng, không áp đảo), món quý ≤ 66 %. Lặp lại ở nấc 12 và 16 để xem hệ số có trôi theo nấc không.
6. **Tổng sức:** một võ giả đủ 5 lần cải mệnh (lấy trung bình các tổ hợp hay gặp ở mục 4) có tích hệ số 1,15–1,30, tức dưới một bước đại cảnh giới.
7. **Dược:** sau phá quan Dược, mọi thanh của nấc mới có `D = 40`, tháng sau 35; vật phổ thông báo vô dụng.
8. **Hiểm:** nút không có cờ hiểm thì nút Hiểm mờ kèm lý do; hỏng thì trọng thương, không bao giờ chết; đạt thì một ô lên bậc.
9. **Ván cũ:** nạp bản lưu `v:1` người chơi nấc 9 → có 2 lựa chọn nợ (r1, r2); một NPC nấc 13 có 3 cải mệnh; nạp hai lần ra y hệt.
10. **Bất khuất:** trận người chơi có B01 gặp địch mạnh hơn → nhịp có đúng một dòng «đứng dậy», trận không kết ở lần đó; khi có cả ô hộ thân, trong trận chỉ một lần cứu gục.
11. **Bot:** `index.html?bot=7&kieu=khon&ngay=60&buoc=1200&tre=1`, `window.BOT_KQ.loi` rỗng.

## 7. Câu cần người dùng quyết

1. **Ba cách phá quan.** (a) Có cả Tĩnh, Dược, Hiểm như §3.2; (b) chỉ Tĩnh và Dược; (c) không có cách, phá quan như nay, chỉ thêm cải mệnh. **Đề xuất (a):** Hiểm là lý do đi tới núi, hang, đầm, và là cách duy nhất để người căn cơ kém có lựa chọn hiếm bằng rủi ro thay vì bằng bạc.
2. **Căn cơ quyết gì.** (a) Như §3.4: thô 3 thường, vững 1 hiếm, viên mãn 3 hiếm + món riêng; (b) luôn 3 lựa chọn, căn cơ chỉ quyết có bao nhiêu ô hiếm, bỏ món riêng; (c) bỏ căn cơ, độ hiếm theo độ dồn vết. **Đề xuất (a):** «chậm mà chắc» có phần thưởng thấy được, và món riêng cho người chơi một đích để nhắm ở từng cảnh giới.
3. **Lựa chọn sinh thế nào.** (a) Theo vết, tất định, có chút băm (§3.4); (b) bốc theo hạt ván, không theo vết; (c) không giới hạn 3: hiện cả danh mục của ranh đó, chọn 1. **Đề xuất (a):** người chơi đọc được vì sao, và sống khác đi thì được khác đi; (c) dễ ra một bộ tối ưu mọi ván như nhau.
4. **Một lựa chọn ra lại ở ranh sau.** (a) Không ra lại; (b) ra lại, cộng dồn tới trần. **Đề xuất (a):** đời võ giả đa dạng hơn, và trần ít khi cắn khi chưa có D03, D04.
5. **Cứu gục mỗi trận** (cần cả D03). (a) Một lần chung cho cải mệnh và ô hộ thân, cải mệnh xét trước; (b) mỗi nguồn một lần, một trận có thể đứng dậy hai lần. **Đề xuất (a):** hai lần đứng dậy làm trận sinh tử kéo dài và khó đọc.
6. **C05, C06, C09 có đụng luật «tâm pháp gánh toàn bộ tốc độ tu» không.** (a) Giữ cả ba: chúng nhắm lĩnh hội và vượt nghẽn, không nhân tốc độ tu vi; (b) giữ C05, bỏ C06 và C09; (c) bỏ cả ba, đời sống chỉ còn ngộ, nghề, tinh lực, thương, mị lực. **Đề xuất (a)**, và trả lời câu này cũng là trả lời luôn câu «level» đang treo ở D04.
7. **Đánh bay khi trận chưa có cự ly.** (a) Làm ngay dạng bật lùi (mất nhịp, mất Thế); (b) chờ D01 có vị trí rồi mới có B02. **Đề xuất (a):** B02 có ích ngay, D01 thêm vị trí thì nâng lên đẩy lùi thật.
8. **Ván cũ đã qua cảnh giới.** (a) Người chơi được chọn bù các ranh đã qua, NPC gán bù; (b) chỉ áp từ ranh tiếp theo, người chơi và NPC đã qua thì không có. **Đề xuất (a):** không ai bị thiệt vì chơi bản cũ, và NPC nấc cao không yếu hơn NPC mới sinh.

## Để sau

- Lên tiểu nấc chọn 1 trong 2–3 lợi (`144` §2 mục 6, `142` §3.2). Đề xuất bỏ hẳn khi đã có cải mệnh: hai lớp chọn lợi làm ngợp (`34` ghi «đã thấy ngợp»).
- Lựa chọn theo nơi phá quan (phá quan ở hàn đàm ra lựa chọn hàn, ở núi lửa ra lựa chọn hoả).
- Lựa chọn tăng thọ, khi có vật tăng thọ (`160` §3.3b).
- NPC tự đi tới nơi hiểm để phá quan Hiểm (nay chỉ xét khi tình cờ đang ở đó).
- Trùng tu (`144` §11.5 để sau) **không** được làm mới cải mệnh: người dùng chốt không chọn lại [ND].

## 8. Phản biện

(để trống, người phản biện điền theo `CAN-VIET-DAC-TA.md` §3)
