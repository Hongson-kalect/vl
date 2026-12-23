# 182 — Đặc tả phá quan và cải mệnh (phiếu D02, 2026-12-23)

> Phiếu: `CAN-VIET-DAC-TA.md` D02. Đọc kèm: `144` (§2, §3, §11), `142`, `34` §1 và §5, `105` §0–§2, `175` §6 và TQ12, `128` phụ lục R; bản nháp D01 `181` (nhánh `duet/D01`).
> Nhãn: **[ND]** người dùng đã nói; **[Claude]** đề xuất, được sửa hoặc bác; **[Mã]** đã mở file kiểm ngày 2026-12-23; **«chưa kiểm»** là chưa mở mã. **Mọi số đều tạm.**
> Bảng **«tổng cộng thêm» có trần** dùng chung cho D02, D03, D04 nằm ở §3.6; D03 và D04 trỏ về đây.
> **Bản 2 (2026-12-23, sau khi người dùng chốt 12 câu §7):** cải mệnh chỉ là chọn buff **sau** khi lên cảnh giới; phá quan giữ như hiện tại; thẻ ra ngẫu nhiên theo tỉ lệ, tỉ lệ đổi theo căn cơ. Bỏ ba cách phá quan, vết đường tu, ôn cố, dược lực tồn và phần cho người chơi gieo phá quan của bản 1. Lịch sử phản biện của bản 1 giữ ở §8.
> D01 (người dùng chốt cùng ngày): trận **3D đánh trực quan**, nhiều người; cải mệnh và hộ thân «không chết» kích theo `181` §7 câu 6 (a).

## 1. Đích

- Lên đại cảnh giới có một **khoảnh khắc chọn**: ba thẻ hiện ra, người chơi chọn một, **cả đời không đổi** [ND]. Đây là phần thưởng sau đột phá, không phải điều kiện để đột phá [ND].
- Thẻ ra **ngẫu nhiên theo tỉ lệ** [ND], và tỉ lệ đổi theo **căn cơ**: căn cơ thấp thì dễ ra thẻ thường, nhưng vẫn có cơ hội ra thẻ hiếm, thẻ quý [ND]. Căn cơ là căn cốt bốn mặt đã có (§3.3): tư chất tốt, hoặc chịu tìm vật bổ căn cốt trong dải, thì dễ ra thẻ bậc cao.
- NPC đi cùng luật [ND]: hai võ giả cùng nấc khác nhau ở cải mệnh, người chơi đánh giá được đối thủ («hắn từng chịu đòn chí tử mà đứng dậy»).
- Mỗi đời có 5 lần chọn (Đại Dực bắt đầu ở nấc 2 nên đủ cả 5 ranh). Hai lần chơi ra hai võ giả khác nhau dù cùng công pháp.
- Game là võ giả, không phải tu tiên [ND]: tên và tác dụng đều là thân thể, khí, Thế, kình, ý.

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

| Đường lên nấc khác | Hấp thụ (`hap_thu.js:48–52`), thưởng mô phỏng (`mo_phong.js:305–309`), nút thử `dotPha` (`demo.js:473`). Mọi đường gọi chung `AY.dotPha` / `CY.dotPha` (`chu_y.js:156`) | (phản biện P13) |
| Tinh lực | Bấm Tu hành trừ thẳng (`tonTam`, `tu_hanh.js:213–217`), không qua `TH.troiGio` (`thang.js:58`); cách tu qua `CTU.tien` | (phản biện P14) |
| Mô phỏng | Gặp lựa chọn lớn thì dừng hỏi người chơi (G3.1) | `mo_phong.js:166–173` (phản biện P12) |
| Né tránh | Né gốc bằng 0; né đến từ 0,8 × tốc độ cộng sau. **Lỗi đang có:** người chơi được cộng phần này hai lần (`nv.js:51` và lại ở `chien.js:110`), địch chỉ một lần (`chien.js:154`); phiên PC nên bỏ một chỗ trước Đ2 | `nv.js:35`, `nv.js:47`, `nv.js:51` (phản biện P7, V9) |

**Chưa kiểm:** chỗ trừ tinh lực của các hành động khác (bọc `DD_ACT[*].run`); tốc lĩnh hội trong `hap_thu.js`; thời gian khỏi thương trong `thuong.js`; thang mị lực trong `mi_dao.js`; tỉ lệ thành nghề phụ NPC trong `nghe_phu.js`. Trần 5 % của `S.pv` người chơi nằm ở `demo.js:34`; `co_duyen.js:33` là của NPC.

## 3. Thiết kế

### 3.1 Khi nào [ND + Claude]

Năm ranh, cả người chơi và NPC. Thẻ sinh **lúc vừa lên cảnh giới mới**, sau khi thanh phá quan đầy.

| Ranh | Từ → tới |
|---|---|
| r1 | 4 → 5 Nội Tức |
| r2 | 7 → 8 Thông Mạch |
| r3 | 11 → 12 Hoá Kình |
| r4 | 15 → 16 Đại Tông Sư |
| r5 | 18 → 19 Cực Cảnh |

Ranh 1 → 2 không có (vào dễ, và bản thử Đại Dực bắt đầu ở nấc 2). Lên tiểu nấc trong cùng đại cảnh giới **không** có cải mệnh.

### 3.2 Phá quan: giữ như hiện tại [ND]

Phá quan không đổi gì: bán bộ, thanh phá quan, công pháp phải học trước, bế quan một tháng, đan đột phá tự dùng, nút Đạt / Hỏng tạm (tới khi D05 có thử thách). Cải mệnh không đặt điều kiện nào lên phá quan và không đổi tỉ lệ đạt.

### 3.3 Căn cơ = căn cốt đã có [ND §7 câu 11, Mã]

Người dùng: căn cơ đã có cơ chế riêng. Tìm trong mã và tài liệu: chữ «căn cơ» chỉ có trong chú thích (`tu_hanh.js:31`, `gia_chuan.js:9`, `tim_den.js:161`); cơ chế thật là **căn cốt bốn mặt** (`144` §11.8 [chốt]; `tu_hanh.js` `CF.mat`, `CF.dai`, `TUH.tuChat`, `tcNpc`). D02 dùng đúng cơ chế đó, **không đặt công thức mới**:

- Mỗi đại cảnh giới (dải) có các mặt và một chuẩn: Ngoại Luyện, Nội Tức, Thông Mạch, Hoá Kình dùng bì nhục, gân cốt, khí huyết, kinh mạch (chuẩn 20 · 26 · 34 · 42); Đại Tông Sư dùng năm hành Kim, Mộc, Thủy, Hỏa, Thổ (chuẩn 40) (`CF.dai`).
- Mỗi mặt đã có tỉ lệ `r = min(1, mặt / chuẩn dải)` (`tu_hanh.js:98–99`, `tcNpc`), chính là số đang quyết bình cảnh.
- **Căn cơ của ranh r** = 100 × trung bình `r` các mặt của dải vừa đi hết (ranh r ứng với dải r), đọc lúc lên cảnh giới, gồm cả phần đã bổ bằng vật tăng căn cốt.
- Người chơi và NPC cùng cách đọc (`TUH.tuChat` / `tcNpc`). Ván cũ không cần dữ liệu gì thêm.
- Hệ quả: tư chất tốt, hoặc chịu tìm vật bổ căn cốt trong dải, thì thẻ dễ ra bậc cao; xuất thân tệ thì dễ ra thường nhưng vẫn có cơ hội ra quý (§3.4).

### 3.4 Cách ra thẻ [ND: ngẫu nhiên theo tỉ lệ, scale theo căn cơ]

1. **Ba thẻ, mỗi loại một**: A chỉ số, B cơ chế trận, C đời sống.
2. Với mỗi thẻ, **gieo bậc** theo căn cơ `c` (nội suy thẳng giữa hai đầu; tạm):

   | Bậc | `c` = 0 | `c` = 100 |
   |---|---|---|
   | thường | 80 % | 35 % |
   | hiếm | 17 % | 45 % |
   | quý | 3 % | 20 % |

   Căn cơ 0 vẫn có 3 % ra quý mỗi thẻ (≈ 9 % trong ba thẻ có ít nhất một thẻ quý); căn cơ 65 ra quý ≈ 14 % mỗi thẻ.
3. **Gieo món** trong loại đó: mỗi món có **trọng số** riêng (§3.5: phổ biến 3, vừa 2, ít 1), bốc theo trọng số trong các món hợp lệ (đúng ranh, có giá trị ở bậc vừa gieo). Món riêng của ranh (bảng R) trọng số ×2 ở ranh của nó. Bậc vừa gieo không có món nào thì hạ một bậc.
4. **Món đã có** [ND]: món đã lấy ở ranh trước **không ra lại** ở cùng bậc hay thấp hơn. Nếu gieo ra bậc **cao hơn** bậc đang có, món đó ra dưới dạng **bản nâng cấp**: chọn thì **thay** bản cũ, không cộng dồn. Món đã ở bậc quý thì không ra nữa.
5. Ba thẻ không trùng món. Mọi lần gieo dùng băm cố định `RNG.bam(hạt ván, mã người, ranh, ô, lần)`, không dùng chuỗi `rnd()` (`demo.js:5`), nên nạp lại không đổi được thẻ. Danh sách sinh một lần và **lưu ngay**.

### 3.5 Danh mục lựa chọn [ND + Claude]

Người dùng đã nêu cho Thông Mạch [ND]: tốc đánh +10 %, máu +10 %, đánh bay, chịu đòn chí tử không chết mà hồi 20 % máu, tăng ngộ tính, tăng tỉ lệ luyện đan. Cả sáu có trong danh mục dưới (A04, A01, B02, B01, C01, C02). Phần còn lại là đề xuất.

- **Ba bậc:** bảng ghi giá trị thường và hiếm; **bậc quý = giá trị hiếm × 1,4** (tạm), trừ món chỉ có một bậc ghi riêng. Món A tính phần trăm **lớn dần theo ranh**: giá trị trong bảng là ở r1, ranh r nhân `1 + 0,1 × (r − 1)`.
- **Tỉ lệ (trọng số):** mặc định phổ biến (3) cho món A và C, vừa (2) cho món B, ít (1) cho B01 và bảng Q. Số tạm, chỉnh sau khi đo phân bố (§6 mục 3).
- **Món riêng của ranh** (bảng R): chỉ ra ở đúng ranh, gắn với cái mới mở ở cảnh giới đó (`mo_khoa.js`).
- **Món của cảnh giới** (bảng Q): chỉ có bậc quý, loại B.
- Cột **Nhóm** của bản 1 không còn dùng (bỏ vết), giữ lại làm gợi ý tính cách cho NPC ở §3.7.
- Cột **NPC ×**: hệ số nhân vào sức NPC cho trận giữa NPC (§3.8), bậc thường / hiếm; bậc quý = hiếm + 0,02. Số tạm, phải đo lại theo §6 mục 4.

**A — Chỉ số** (cộng vào hệ số chỉ số dẫn xuất qua `NV`, đi qua bảng trần §3.6)

| Mã | Tên | Nhóm | Thường (r1) | Hiếm (r1) | Ranh | NPC × |
|---|---|---|---|---|---|---|
| A01 | Cường huyết | Thân | khí huyết +8 % | +12 % | 1–5 | 1,04 / 1,06 |
| A02 | Trọng quyền | Chiến | tấn công +6 % | +10 % | 1–5 | 1,04 / 1,06 |
| A03 | Thiết bì | Thân, Đời | phòng ngự +8 % | +12 % | 1–5 | 1,03 / 1,05 |
| A04 | Khinh thân | Thân, Chiến | tốc độ +6 % | +10 % | 1–5 | 1,04 / 1,06 |
| A05 | Tinh nhãn | Chiến | chính xác +8 % | +12 % | 1–5 | 1,03 / 1,05 |
| A06 | Lưu ảnh | Thân | né tránh +8 %, cộng **sau** phần né từ tốc độ (né gốc bằng 0, `nv.js:35`, P7) | +12 % | 1–5 | 1,03 / 1,05 |
| A07 | Hội tâm | Chiến, Tâm | hội tâm +10 % | +15 % | 1–5 | 1,03 / 1,05 |
| A09 | Vững Thế | Thân, Tâm | Thế tối đa +8 % | +12 % | 1–5 | 1,03 / 1,05 |
| A10 | Định thần | Tâm, Đời | kháng hiệu ứng xấu +0,06 điểm | +0,10 | 2–5 | 1,02 / 1,03 |

**B — Cơ chế trận** (tự chạy mỗi trận, không cần bấm)

| Mã | Tên | Nhóm | Thường | Hiếm | Ranh | NPC × |
|---|---|---|---|---|---|---|
| B01 | Bất khuất | Thân, Tâm | — | khí huyết về 0 lần đầu trong trận: không gục, còn 20 % khí huyết, Thế hồi tới 50 % | 2–5 | `NHO.gt`: máu về 0,2 một lần (§3.8); chỗ khác 1,12 |
| B02 | Chấn thoái (đánh bay) | Chiến | đòn trúng có 8 % làm địch bật lùi: chậm nhịp 0,5 giây, mất 6 % Thế | 12 %, 0,6 giây, 8 % Thế | 1–5 | 1,04 / 1,06 |
| B03 | Xuyên tâm | Chiến | 8 % sát thương là sát thương chuẩn (bỏ qua phòng ngự) | 12 % | 2–5 | 1,03 / 1,05 |
| B04 | Đoạt khí | Chiến, Thân | địch vỡ Thế vì đòn của mình: hồi 6 % khí huyết | 10 % | 1–5 | 1,03 / 1,05 |
| B05 | Tiên phát | Chiến, Tâm, Đời | đòn đầu mỗi trận chắc trúng, chắc chí mạng | hai đòn đầu | 1–5 | 1,03 / 1,04 |
| B06 | Huyết chiến | Chiến | khí huyết dưới 30 %: tấn công +15 % | +25 % | 1–5 | 1,03 / 1,05 |
| B07 | Ẩm huyết | Chiến, Thân | hút máu +0,03 | +0,05 | 2–5 | 1,03 / 1,05 |
| B09 | Dĩ dật đãi lao | Đời, Thân | Thế đầu trận +15 điểm (khởi 85 % thay 70 %, cộng vào `T.batDau`, kẹp ≤ 100 %) | +25 điểm | 1–5 | 1,02 / 1,04 |

**C — Đời sống** (ngoài trận)

| Mã | Tên | Nhóm | Thường | Hiếm | Ranh | Móc vào |
|---|---|---|---|---|---|---|
| C01 | Ngộ đạo | Tâm | ngộ tính +3 | +5 | 1–5 | `S.ngo` / `p.ngo`, kẹp `CF.ngoMax` |
| C02 | Đan tâm | Đời | tỉ lệ thành luyện đan +8 điểm % | +12 | 1–5 | `CTC.pThanh`; NPC: nghề phụ đan (chưa kiểm) |
| C03 | Thiết thủ | Đời | tỉ lệ thành rèn +8 điểm % | +12 | 1–5 | như trên, nghề rèn |
| C04 | Dồi sức | Thân, Chiến | tinh lực tối đa +6 % | +10 % | 1–5 | `NV.max('tam_luc')` |
| C05 | Thông huệ | Tâm | tốc độ lĩnh hội công pháp +15 % | +25 % | 1–5 | `hap_thu.js` (chưa kiểm) |
| C06 | Mài sắc | Tâm | mài bình cảnh nhanh +30 % | +50 % | 1–4 | `TUH.tocMai` |
| C07 | Thân hồi | Thân, Chiến | khỏi thương nhanh hơn 25 % | 40 % | 1–5 | `thuong.js` (chưa kiểm) |
| C08 | Phong độ | Đời | mị lực +5 | +8 | 1–5 | `mi_dao.js` (thang chưa kiểm) |

C06 dừng ở ranh 4 vì từ nấc 19 không còn bình cảnh. Không có lựa chọn tăng thọ: `160` §3.3b chưa cho vật tăng thọ (xem «Để sau»).

**R — Món riêng của ranh** (chỉ ra ở đúng ranh; thường / hiếm)

| Ranh | Mã | Loại | Tên | Nhóm | Thường | Hiếm |
|---|---|---|---|---|---|---|
| r1 Nội Tức | R1A | A | Khí tráng | Tâm, Thân | nội lực tối đa +10 % | +15 % |
| | R1B | B | Tụ khí | Tâm | hồi nội lực trong trận +25 % | +40 % |
| | R1C | C | Khoáng hải | Tâm | thức hải tối đa +6 % (cùng chỗ `S.pv.thuc_hai`, `ky_nang.js:47`) | +10 % |
| r2 Thông Mạch | R2A | A | Linh mẫn | Tâm, Chiến | Linh Giác +30 % (né, hội tâm, phát hiện phục kích) | +50 % |
| | R2B | B | Mạch hồi | Thân | Chu Thiên hồi trong trận +30 % | +50 % |
| | R2C | C | Kinh mạch bền | Thân | hỏng mini game ít bị tắc nghẽn kinh mạch hơn 50 % | 80 % |
| r3 Hoá Kình | R3A | A | Kình sâu | Chiến, Thân | kình lực gây Thế +25 % | +40 % |
| | R3B | B | Phá cương | Chiến | đánh trúng địch đang vỡ Thế: sát thương +15 % | +25 % |
| | R3C | C | Dược dung | Thân, Đời | trần dược lực `M` của vật tu hành +20 % | +35 % |
| r4 Đại Tông Sư | R4A | A | Ngũ hành hộ thể | Tâm, Thân | kháng hiệu ứng xấu +0,08 | +0,10 |
| | R4B | B | Ý áp | Chiến, Tâm | võ ý +25 % | +40 % |
| | R4C | C | Tông sư phong phạm | Đời | mị lực +6 | +10 |
| r5 Cực Cảnh | R5A | A | Thiên nhân thể | Thân | khí huyết +10 % | +15 % |
| | R5B | B | Bất động | Tâm, Thân | lần vỡ Thế đầu tiên mỗi trận không bị khựng | hai lần đầu |
| | R5C | C | Đạo tâm | Tâm | ngộ tính +4 | +6 |

Hệ số NPC của món R: như món chung cùng kiểu (1,02–1,06), đo lại theo §6.

**Q — Món của cảnh giới** (một món mỗi ranh, chỉ có bậc quý, ra ở thẻ loại B khi gieo ra quý)

| Mã | Ranh | Tên | Tác dụng | NPC × |
|---|---|---|---|---|
| Q1 | r1 Nội Tức | Khí hải | nội lực tối đa +20 %, hồi nội lực trong trận +50 %, chiêu tốn nội lực −10 % | 1,08 |
| Q2 | r2 Thông Mạch | Chu Thiên đại thành | Chu Thiên hồi ×1,6; Linh Giác ×1,6 | 1,08 |
| Q3 | r3 Hoá Kình | Kình thấu cốt | kình lực gây Thế ×1,5; 12 % sát thương chuẩn | 1,08 |
| Q4 | r4 Đại Tông Sư | Ý tại chiêu tiên | võ ý ×1,6; đầu trận địch mất 15 % Thế | 1,08 |
| Q5 | r5 Cực Cảnh | Thiên nhân hợp nhất | lần vỡ Thế đầu tiên không khựng; kháng hiệu ứng xấu +0,10; khí huyết +10 % | 1,08 |


Phần chỉ số của món Q (Q1 nội lực tối đa, Q5 khí huyết, kháng) đi qua `TRAN` / `NV` như món A; chỉ phần cơ chế trận làm cùng D01. B01 Bất khuất bậc quý: còn 30 % khí huyết thay 20 %.

**Đánh bay** [ND, D01]: trận là 3D có vị trí (`181`), nên B02 là **đẩy lùi thật** theo luật vị trí của D01, kèm mất nhịp và mất Thế như bảng. Khoảng đẩy theo D01 quyết.

### 3.6 Bảng «tổng cộng thêm» có trần — chung D02, D03, D04 [Claude]

**Luật:**
1. Mọi phần cộng của ba hệ **cải mệnh (D02), pháp bảo (D03), nhánh võ đạo (D04)** cộng thẳng với nhau (không nhân), rồi kẹp ở **trần chung**. Mỗi hệ còn có **phần tối đa của hệ** để không hệ nào thay được hai hệ kia.
2. **Không tính** vào bảng: cộng bị động của công pháp (`105` §2), đan một trận (`S.buff`, `DAN.hsBao`), cơ duyên vĩnh viễn `S.pv` (đã kẹp 5 % mỗi chỉ số), binh khí đang cầm, mở theo cảnh giới (`mo_khoa`), điều kiện trong trận (Huyết chiến, Phá cương).
3. Người chơi: tổng sau kẹp vào **một hàm duy nhất** (`NV.chiSo` / `NV.max`, Hồ sơ và trận cùng đọc), chia theo kiểu chỉ số (sửa theo phản biện của `184` §3.4):
   1. **Chỉ số nhân, gốc khác 0** (khí huyết, tấn công, phòng ngự, tốc độ, chính xác, hội tâm, nội lực tối đa, tinh lực tối đa, thức hải): vào `TRAN[k]` trong `(1 + cộng công pháp + S.pv[k] + TRAN[k])` (`nv.js:47`).
   2. **Chỉ số cộng điểm** (hút máu, xuyên giáp, sát thương chuẩn, kháng hiệu ứng xấu, Thế đầu trận) cộng thẳng **sau** bước dẫn xuất. Hiện `nv.js:51` **ghi đè** `xuyen_giap`, `hut_mau` bằng phần của công pháp, nên phải đổi thành cộng. Sát thương chuẩn, kháng, Thế đầu chưa có trong `NV`: thêm vào để Hồ sơ hiện được. **Né tránh** (gốc 0): phần trăm của A06 nhân lên tổng né **sau** khi cộng phần từ tốc độ; điểm né của hệ khác (nếu có) cộng thẳng. Phần né, hội tâm mà Linh Giác thêm vào cũng tính vào dòng né, hội tâm.
   3. **Chỉ số trận khác** (Thế tối đa, hồi nội lực, Chu Thiên, Linh Giác, kình, võ ý) móc ở chỗ trận tính (`chien.js:208` cho Thế…) và Hồ sơ đọc cùng hàm; **dòng Đời** móc ở `CTC.pThanh`, `hap_thu.js`, `thuong.js`, `TUH.tocMai`, `CF.tran`.
   NPC: vào hệ số sức (§3.8).
4. Thẻ sẽ bị cắt vì trần thì ghi rõ «vượt trần, chỉ được thêm x». Hồ sơ hiện mỗi chỉ số: đã cộng / trần, và phần của từng hệ.
5. Tổng các «phần tối đa của hệ» lớn hơn trần chung **cố ý**: không ai đầy cả ba hệ cho cùng một chỉ số.
6. Cột D02 tính theo giá trị hiếm của bản 1; có bậc quý (×1,4) và bản nâng cấp thì một vài dòng có thể chạm phần D02. Khi đó cắt và báo như luật 4; tính lại cột D02 lúc chốt số.

| Chỉ số | Kiểu | Trần chung | D02 cải mệnh | D03 pháp bảo (gợi ý) | D04 nhánh (gợi ý) |
|---|---|---|---|---|---|
| Khí huyết | % | 45 | 32 | 20 | 20 |
| Tấn công | % | 30 | 15 | 15 | 15 |
| Phòng ngự | % | 30 | 17 | 15 | 15 |
| Tốc độ | % | 20 | 14 | 10 | 10 |
| Chính xác | % | 25 | 17 | 12 | 12 |
| Né tránh | % | 25 | 17 | 12 | 12 |
| Hội tâm | % | 30 | 21 | 15 | 15 |
| Thế tối đa | % | 25 | 17 | 12 | 12 |
| Thế đầu trận | điểm % | 30 | 25 | 15 | 15 |
| Nội lực tối đa | % | 30 | 20 | 15 | 15 |
| Hồi nội lực trong trận | % | 80 | 50 | 30 | 30 |
| Chu Thiên, Linh Giác (mỗi cái; phần né và hội tâm Linh Giác thêm vào cũng tính vào dòng né, hội tâm, V10) | % | 80 | 60 | 30 | 30 |
| Kình lực gây Thế, võ ý (mỗi cái) | % | 80 | 60 | 30 | 30 |
| Xuyên giáp | điểm cộng | 0,15 | 0 | 0,10 | 0,10 |
| Hút máu | điểm cộng | 0,10 | 0,05 | 0,05 | 0,05 |
| Sát thương chuẩn | phần sát thương | 0,30 | 0,25 | 0,10 | 0,10 |
| Kháng hiệu ứng xấu | điểm cộng | 0,40 | 0,30 | 0,10 | 0,10 |
| Tỉ lệ bật lùi (đánh bay) | xác suất mỗi đòn | 0,15 | 0,12 | 0,10 | 0,10 |
| **Cứu gục** | lần mỗi trận | **mỗi nguồn 1 lần, không giới hạn chung** [ND §7 câu 5] | B01: 1 | ô hộ thân (`34` §5): 1 | — |
| Ngộ tính | điểm | 15 | 11 | 0 | 6 |
| Tinh lực tối đa | % | 15 | 10 | 5 | 10 |
| Thức hải tối đa | % | 15 | 10 | 5 | 5 |
| Tỉ lệ thành nghề (đan, rèn riêng) | điểm % | 15 | 12 | 10 | 10 |
| Tốc độ lĩnh hội | % | 40 | 25 | 15 | 25 |
| Mài bình cảnh | % | 60 | 50 | 0 | 40 |
| Khỏi thương | % thời gian bớt | 50 | 40 | 20 | 30 |
| Mị lực | điểm | 25 | 18 | 5 | 5 |
| Trần dược lực `M` | % | 40 | 35 | 0 | 20 |

**Cứu gục** [ND, `181` §7 câu 6 (a)]: **mỗi nguồn một lần mỗi trận**, không giới hạn chung (Bất khuất một lần, ô hộ thân của D03 một lần). Cả hai chỉ kích ở trận mà bên kia **có ý giết** (sinh tử, ám sát, `o.chet`), theo chốt của D01. Thứ tự: Bất khuất xét trước, để không hao lượt dùng của pháp bảo hộ thân.

### 3.7 NPC chọn qua `CN` [Claude]

Một lần mỗi ranh, ba thẻ ra theo §3.4 (cùng luật gieo, theo căn cơ của NPC). `CN.quyet` trên ba thẻ; mỗi thẻ chỉ **khai báo** lợi.

| Yếu tố | Có sẵn? | Tính (bạc quy đổi) | Tính cách | Dùng cho |
|---|---|---|---|---|
| `th_tien_do` | có (`tu_hanh.js`) | `pt` = ước % tiến thêm trong đại cảnh giới sau | `cau_dao` (sẵn có) | C01, C05, C06, R1C, R2C, R3C, R5C |
| `lay_duoc` | có (`cn_danh_muc.js`) | `g` = ước bạc thêm 12 tháng (0 nếu không có nghề đó) | người túng quý hơn (sẵn có) | C02, C03, C08, R4C |
| `suc_tran` | **mới** | (hệ số NPC − 1) × 100 × giá trị 1 % tu tiến (`CF.giaTri` × thước dải); số quy đổi đặt tay, đo theo §6 mục 3 | `quy` đọc kiểu của món: món **công** (A02, A04, A05, A07, B02–B06, R3A, R3B, R4B, Q3, Q4) tăng theo hiếu thắng, ham võ công, tàn bạo, nóng nảy, mộ cường, giảm theo nhân từ; món **giữ mình** (còn lại) tăng theo nhút nhát, đa nghi, thương gia đình, nhẫn nại, giảm theo dũng cảm | mọi món A, B, R loại A/B, Q, C04, C07 |

- Một yếu tố mới, vì không yếu tố sẵn có nào đo «mạnh lên trong trận» (đã tra `CN.yt`). Đặt tên `suc_tran` và **dùng chung cho D02, D03, D04** (theo phản biện của `184` §3.7): pháp bảo và nhánh võ đạo khai báo lợi bằng cùng yếu tố này, không đăng ký yếu tố riêng. Chí hướng chạy qua `quy`: báo thù, hành hiệp → món công ×1,3; làm giàu → `lay_duoc` ×1,3.
- Bản nâng cấp: lợi tính bằng phần **thêm** so với bản cũ. Phần sẽ bị trần cắt thì tính 0.
- NPC lưu gọn: `p.cm = "A01t.B02h.C01q"` (mã + bậc); căn cơ đọc từ căn cốt sẵn có nên không lưu thêm. 748 NPC ≈ 20 KB trước nén.

### 3.8 Trong trận và trong trận giữa NPC [Claude, theo D01 3D]

**Trận có người chơi** (bộ máy trận của D01; số dòng dưới là của `chien.js` hiện tại, đổi theo D01):
- Chỉ số A, R loại A, phần chỉ số của Q **không** nhân lại trong đấu thủ của người chơi: chúng đã ở trong `NV.chiSo` / `NV.max` (§3.6 luật 3). Đấu thủ chỉ gắn `f.cm = { batKhuat, dayLui, chuan, doatKhi, tienPhat, huyetChien, phaCuong, theDau, tuKhi, khang, theMaxHs, lg, chuThien, kinh, voY, batDong }`.
- Bất khuất: đòn làm máu về 0, trận có ý giết, chưa dùng trong trận → còn 20 % khí huyết (quý 30 %), Thế hồi tới 50 %, ghi nhịp «đứng dậy». Xảy ra trước khi có bên gục, nên luật cầu xin / trả giá của `ket_tran.js` chỉ chạy khi gục thật.
- Tiên phát cần cờ «chắc trúng» riêng (hiện `f.chac` ở dòng 250 chỉ làm chắc chí mạng). Kháng cộng vào chỗ tính kháng (dòng 264). Thế tối đa nhân ở chỗ tính `theMax` (dòng 208); Thế đầu trận (B09) cộng điểm vào `batDau`, kẹp ≤ 1. Sát thương chuẩn là phần không qua hệ số thủ. Đẩy lùi theo luật vị trí D01.
- Địch là NPC có tên: đấu thủ dựng từ dữ liệu của NPC (D01 làm), áp `p.cm` **đúng như người chơi**, cả phần chỉ số (địch không qua `NV`). Hiện `taDich` chỉ dựng từ nấc (§2).
- Chữ trong trận theo mã khoá (`166` §3.8): `tran.cm.bat_khuat`, `tran.cm.day_lui`…

**NPC đánh NPC:**
- D01 đề xuất thay `XH.sm` bằng một hàm «sức trong trận» tính từ đấu thủ (`181` T0). Khi đó cải mệnh vào thẳng đấu thủ, không cần hệ số riêng.
- Tới khi có T0: `CM.hs(p, o)` = tích hệ số NPC (§3.5) của các món của `p`, sau khi kẹp trần, nhân vào `XH.sm` và hai công thức sức riêng ở `tranh_doat.js:18`, `bi_canh.js:110`. Bất khuất trong `NHO.gt`: `hp[B] ≤ 0` lần đầu, trận có ý giết → `hp[B] = 0,2`; `CM.hs(p, { trongGt: true })` bỏ hệ số 1,12 của B01 để khỏi tính hai lần.

### 3.9 Lưu, ván cũ, mô phỏng [Claude + ND]

- **Một hàm «qua ranh» chung:** `CM.quaRanh(r)` gọi từ **cả** `TUH.lenNac` (đường chính, gọi từ `tu_hanh.js:261`, `271`) **và** `CY.dotPha` / `AY.dotPha` (`chu_y.js:156`: hấp thụ `hap_thu.js:52`, thưởng mô phỏng `mo_phong.js:309`), có cờ `S.cm.qua[r]` để không chạy hai lần. Nhảy qua hai ranh một lúc thì ra hai mục chờ. NPC: móc ở `lenNpc`.
- Người chơi: `S.cm = { ds: [{ r, ma, bac }], cho: [{ r, can_co, lua: [{ ma, bac, nangCap }] }], qua: {} }`. Chọn xong thì bỏ mục đó khỏi `cho` và **tự lưu ngay**. Được để sau, không hạn; danh sách đã lưu nên để sau không đổi được gì. Nhiều mục chờ cùng lúc: chọn một món ở một mục thì món đó không còn hợp lệ ở mục khác, ô đó gieo lại theo §3.4.
- **Ván cũ** [ND §7 câu 8, 12]: giữ phiên bản lưu `v:1` (bộ nạp từ chối bản khác phiên bản, `luu.js:40`), nâng tại chỗ lúc nạp. NPC thiếu `p.cm` mà đã qua ranh → **tự gán bù**: căn cơ đọc từ căn cốt của NPC như §3.3 (với ranh đã qua lâu, dùng căn cốt hiện có), gieo và chọn như §3.4, §3.7, tất định nên nạp hai lần ra giống nhau. Người chơi (hiện chưa có người chơi ngoài người làm game): bản lưu đã qua ranh thì mỗi ranh thành một mục chờ, căn cơ đọc như NPC, **người chơi tự chọn**.
- Cũng gán bù khi: tạo thế giới (NPC sinh ra đã ở trên ranh), và người mới sinh ra thay người chết ở nấc cao (`vong_doi.js`).
- **Mô phỏng (Sổ thiên cơ):** theo luật «gặp lựa chọn lớn thì dừng hỏi» (G3.1, `mo_phong.js:166–173`): bản sao tới ranh thì dừng, hiện ba thẻ **của dòng đời mô phỏng** (gieo theo hạt của bản sao, khác ván thật), người chơi chọn cho bản sao rồi chạy tiếp. Không ràng buộc ván thật; người chơi chỉ thấy được căn cơ của mình đổi tỉ lệ ra sao. Chế độ đo (`o.do`) lấy thẻ đầu.

### 3.10 Người chơi thấy gì

1. **Đạo tu, nấc cuối đại cảnh giới:** «Căn cơ dự tính: 65» (trung bình các mặt căn cốt so với chuẩn dải, đã hiện sẵn ở Đạo tu), và tỉ lệ bậc mỗi thẻ («thường 51 % · hiếm 35 % · quý 14 %»).
2. **Lúc lên cảnh giới:** hộp «Cải mệnh», 3 thẻ. Mỗi thẻ: tên, loại (biểu tượng A / B / C), tác dụng có số, bậc (màu khung theo `34` §4: thường trắng, hiếm tím, quý vàng), dấu «nâng cấp: thay bản …» nếu là bản nâng cấp, cảnh báo vượt trần nếu có. Nút **Chọn** hỏi lại một lần («Cả đời không đổi»). Nút **Để sau**.
3. **Hồ sơ → Cảnh giới:** cải mệnh đã chọn theo từng ranh; bảng trần (đã cộng / trần, phần của từng hệ).
4. **Thẻ NPC:** cải mệnh của NPC hiện khi đủ quen (`biet.js`) hoặc sau khi đã giao đấu với họ; trước đó ghi «chưa rõ».
5. **Trận:** dòng nhịp khi một cải mệnh kích hoạt («X gượng đứng dậy», «Y bị đẩy lùi»).
6. Mọi chữ qua mã khoá `cm.<ma>.ten`, `cm.<ma>.mo_ta`, `cm.can_co.*` trong `khung.json` (`166` §3.8).

### 3.11 Dữ liệu cần thêm

- `the_gioi/du_lieu/cai_menh.json`: danh mục §3.5 (mã, tên khoá, loại, ranh, giá trị theo bậc, trọng số, hệ số NPC, chỉ số trong bảng trần, kiểu công / giữ mình), bảng tỉ lệ bậc §3.4, công thức căn cơ §3.3, bảng trần §3.6. Thêm vào `x01`, xuất vào `data_he.js` như các bảng khác.
- `khung.json`: các khoá chữ ở §3.10.
- Không thêm vật mới, không thêm nơi mới.

## 4. Đụng gì với luật đã chốt

| Luật | Ở đâu | Đụng thế nào | Cách xử lý |
|---|---|---|---|
| Phá quan, bán bộ | `144` §3 [chốt] | — | Không đổi gì [ND] |
| Căn cốt bốn mặt, chuẩn dải | `144` §11.8 [chốt] | Căn cơ của thẻ đọc từ đây | Chỉ đọc, không đổi luật căn cốt |
| Tâm pháp gánh toàn bộ tốc độ tu | `128` phụ lục R [chốt] | C05, C06, R3C chạm việc tiến đường tu | Người dùng chốt **giữ** cả ba (§7 câu 6): chúng nhắm lĩnh hội và vượt nghẽn, không nhân tốc độ tu vi. Cũng là câu trả lời cho câu «level» ở D04 |
| Ô hộ thân dùng 1 lần mỗi trận | `34` §5 [chốt] | Bất khuất cũng cứu gục | Mỗi nguồn một lần mỗi trận [ND], chỉ ở trận có ý giết (`181` §7 câu 6 (a)) |
| Mô phỏng gặp lựa chọn lớn thì dừng hỏi | G3.1 | — | Mô phỏng dừng hỏi ở hộp cải mệnh (§3.9) |
| Chênh cảnh giới quyết nhiều | `105` §0.10, D01 | Cải mệnh có thể làm mờ chênh nấc | Một món ≈ 3–10 % sức; cả 5 lần thường ≈ 15–35 %, trường hợp ra quý cả 5 ≈ 1,08⁵ ≈ 1,47 < một bước đại cảnh giới (×1,6, `NV.BUOC`). D01 đổi độ chênh thì chỉnh lại |
| Trần chỉ số gốc không tính trang bị | `105` §0.13 | — | Cải mệnh cộng vào chỉ số dẫn xuất, không vào sáu chỉ số gốc |
| Kết quả tất định theo hạt | `§0` phiếu [ND] | Thẻ ra ngẫu nhiên | Gieo bằng băm cố định, lưu ngay (§3.4 mục 5) |
| Tiểu nấc được chọn 1 trong 2–3 lợi | `144` §2 mục 6, `142` §3.2 (đề xuất) | Hai lớp chọn lợi chồng nhau thì ngợp | Phiếu này chỉ làm đại cảnh giới; tiểu nấc để sau |
| Ba công thức sức NPC khác nhau | `xa_hoi.js:40`, `tranh_doat.js:18`, `bi_canh.js:110` [Mã] | Cải mệnh phải vào cả ba | `CM.hs` tới khi D01 có hàm sức chung (§3.8) |
| Địch trong trận dựng từ nấc | `chien.js` `taDich` [Mã] | Cải mệnh NPC không vào trận với người chơi | D01 dựng đấu thủ từ NPC; D02 chỉ áp `p.cm` |
| Bộ nạp từ chối bản lưu khác phiên bản | `luu.js:40` [Mã] | — | Giữ `v:1`, nâng tại chỗ |

Không có chỗ nào phải bỏ luật cũ. Lỗi đang có trong mã (không do D02): né tránh của người chơi được cộng từ tốc độ hai lần (`nv.js:51` và `chien.js:110`); phiên PC nên bỏ một chỗ trước Đ2.

## 5. Chia đợt code

Mỗi đợt kiểm được, commit riêng, không push. Mỗi đợt kèm sửa `CO-CHE-GAME.md` (cùng commit), test case ở `test_case/tu_hanh.md` và mục ở `CAN-TEST-TU-DUET.md` nếu làm trên Duet (theo `CLAUDE.md`).

| Đợt | Làm | Kiểm được khi | Công (tạm) |
|---|---|---|---|
| Đ1 | `cai_menh.json`, thêm vào `x01`, xuất `data_he`; đọc căn cơ từ căn cốt sẵn có (`TUH.tuChat`, `tcNpc`); hiện tỉ lệ bậc ở Đạo tu; lưu `S.cm`. **Chưa có tác dụng** | căn cơ khớp số căn cốt Đạo tu đang hiện; nạp lại ra cùng số | 0,5 ngày |
| Đ2 | `CM.quaRanh` gọi từ `TUH.lenNac` và `CY.dotPha`; gieo bậc và món bằng băm; hộp chọn (danh sách chờ, bản nâng cấp); module trần §3.6 (`TRAN.cong(nguồn, chỉ số, giá trị)`, D03, D04 gọi chung) cộng một chỗ trong `NV`; món A, C, R loại A và C, phần chỉ số của Q | chọn A01 thì khí huyết +8 %; không chọn lại được; nạp lại ra cùng thẻ; vượt trần bị cắt và báo | 2,5 ngày |
| Đ3 | **Cùng hoặc sau D01 (trận 3D).** Món B, R loại B, Q trong bộ máy trận; đấu thủ NPC đọc `p.cm`; chữ nhịp trận | ca §6 mục 6 | 2,5 ngày |
| Đ4 | NPC chọn qua `CN` (1 yếu tố mới); `CM.hs` vào ba công thức sức (bỏ khi D01 có T0); Bất khuất trong `NHO.gt`; gán bù lúc tạo thế giới, lúc nạp, lúc sinh người mới | DOL đạt; phân bố theo §6 mục 3 | 1,5 ngày |
| Đ5 | Mô phỏng dừng hỏi, thẻ NPC | ca §6 mục 7 | 0,5 ngày |
| Đ6 | Đo hệ số NPC theo §6 mục 4 (chạy trên PC), ghi số vào `cai_menh.json` | bảng hệ số đo xong | 1 ngày |
| | | **Tổng** | **≈ 8,5 ngày** |

## 6. Đo và ca kiểm

1. **Tất định:** `DOL.chay([12,31,40,5],{thang:12})` đạt khi bật cải mệnh. Lưu ngay trước khi lên cảnh giới, nạp lại, làm một việc khác có dùng số ngẫu nhiên rồi lên cảnh giới: cùng ba thẻ.
2. **Không chọn lại:** chọn xong không còn nút nào đổi; tải tự lưu sau khi chọn vẫn giữ. Món đã có chỉ ra lại ở bậc cao hơn, có dấu «nâng cấp», chọn thì thay bản cũ (chỉ số không cộng hai lần).
3. **Tỉ lệ và NPC:** gieo 10 000 lần ở căn cơ 0, 50, 100: tỉ lệ bậc khớp bảng §3.4 trong ±1 điểm. Đo 561 NPC rải đều, 36 tháng: xem phân bố căn cơ (căn cốt) ở mỗi ranh; nếu dồn quá về một đầu thì chỉnh bảng tỉ lệ §3.4, không đổi căn cốt; mỗi món được chọn ≥ 1 % số lần ở ranh của nó và không món nào > 20 %; món loại A, B được chọn 55–75 % tổng số lần (để thấy số quy đổi ở `suc_tran` không lệch); NPC hiếu thắng / ham võ công chọn món công nhiều hơn NPC nhút nhát ít nhất 1,5 lần; NPC có nghề đan chọn C02 nhiều hơn NPC không nghề.
4. **Hệ số NPC (đo, không đặt tay):** với mỗi món trận ở mỗi bậc: 400 trận giữa hai đấu thủ giống nhau (nấc 8), một bên có món → tỉ lệ thắng `w`; tìm `k` sao cho bên kia nhân mọi chỉ số ×`k` cũng thắng `w`; ghi `k`. **Đạt** khi món thường và hiếm có `w` 52–62 %, quý 58–66 % (B01 xét riêng). Lặp ở nấc 12 và 16. Chạy trên bộ máy trận của D01.
5. **Tổng sức:** đủ 5 lần, tổ hợp hay gặp ở mục 3, tích hệ số 1,15–1,35; trường hợp quý cả 5 dưới 1,5.
6. **Trong trận:** Bất khuất ở trận sinh tử: đúng một dòng «đứng dậy», trận không kết ở lần đó; ở trận tỉ thí, săn (không có ý giết) thì không kích. Có cả ô hộ thân: mỗi nguồn kích tối đa một lần, Bất khuất trước. Đẩy lùi đẩy đúng theo luật vị trí D01. Chọn A01 thì Hồ sơ và trận cùng thấy +8 %, không +16 %.
7. **Ván cũ, mô phỏng:** nạp bản lưu hiện có (`v:1`) của người chơi nấc 9 → 2 mục chờ; một NPC nấc 13 có 3 cải mệnh; nạp hai lần ra y hệt; người mới sinh ở nấc 9 có 2 cải mệnh. Mô phỏng tới ranh thì dừng hỏi; lựa chọn trong mô phỏng không vào ván thật. Lên ranh bằng hấp thụ cũng ra hộp cải mệnh.
8. **Bot:** `index.html?bot=7&kieu=khon&ngay=60&buoc=1200&tre=1`, `window.BOT_KQ.loi` rỗng.

## 7. Câu cần người dùng quyết

**Người dùng đã chốt (2026-12-23):**

| Câu | Bản 1 hỏi | Người dùng chốt | Đã sửa ở |
|---|---|---|---|
| 1 | Ba cách phá quan | Cải mệnh là chọn buff sau đột phá, không phải điều kiện phá quan; phá quan tạm giữ như hiện tại | §3.2; bỏ ba cách |
| 2 | Căn cơ quyết gì | Mỗi thẻ có tỉ lệ, scale theo căn cơ: căn cơ thấp dễ ra thẻ thường, vẫn có tỉ lệ ra loại cao | §3.3, §3.4 |
| 3 | Thẻ sinh thế nào | Ngẫu nhiên theo tỉ lệ ở câu 2 | §3.4; bỏ vết |
| 4 | Món đã ra | Không ra lại, hoặc ra bản nâng cấp thay bản cũ | §3.4 mục 4 |
| 5 | Cứu gục mỗi trận | (b) mỗi nguồn một lần, không giới hạn chung | §3.6 |
| 6 | C05, C06, R3C | Giữ | §4 |
| 7 | Đánh bay | Trận 3D đánh trực quan nên có đẩy lùi thật | §3.5 |
| 8 | Ván cũ | NPC tự gán bù | §3.9 |
| 9 | Dược lực tồn | Không | bỏ (cùng ba cách) |
| 10 | Ôn cố | Tạm thời không | bỏ |
| 11 | Căn cơ tính từ gì | Căn cơ đã có cơ chế riêng → dùng căn cốt bốn mặt (`144` §11.8) | §3.3 |
| 12 | Người chơi ở ván cũ | Chưa có người chơi; bản lưu cũ thì để người chơi tự chọn | §3.9 |

Không còn câu nào chờ. Nếu «căn cơ» bạn nói là một cơ chế khác căn cốt bốn mặt thì cho mình biết tên hoặc file: mình đã tìm trong `demo/he`, `the_gioi/*.md`, `du_lieu` và chỉ thấy chữ này ở chú thích.

## Để sau

- Lên tiểu nấc chọn 1 trong 2–3 lợi (`144` §2 mục 6, `142` §3.2). Đề xuất bỏ hẳn khi đã có cải mệnh.
- Các ý của bản 1 người dùng chưa lấy: ba cách phá quan (Tĩnh / Dược / Hiểm), vết đường tu quyết thẻ, ôn cố. Giữ ở §8 (lịch sử phản biện) để tham khảo.
- Lựa chọn tăng thọ, khi có vật tăng thọ (`160` §3.3b).
- Trùng tu (`144` §11.5) **không** làm mới cải mệnh: người dùng chốt không chọn lại [ND].

## 8. Phản biện

> Hai vòng dưới đây phản biện **bản 1** (trước khi người dùng chốt §7). Sau bản 2, các dòng về ba cách phá quan, vết, ôn cố, người chơi gieo, dược lực tồn (P1–P4, P19, V1–V4, V11–V12, V14 phần cách) không còn áp dụng; các sửa về trần, `NV`, qua ranh, lưu, mô phỏng, NPC, trận vẫn giữ trong bản 2.

### Vòng 1 (người phản biện, 2026-12-23)

| mã | mức | lỗi | bằng chứng | đề xuất sửa |
|---|---|---|---|---|
| P1 | chặn | Từ nấc 5 vết gần như chỉ còn Tâm, nên ranh 2–5 ai cũng ra thẻ giống nhau. Ô B gần như luôn là B08, vì B08 là món B duy nhất thuộc Tâm. Đích «lựa chọn ra từ cách đã sống» chỉ đúng ở ranh 1. | `cach_tu.json`: `nac_max` 7; nấc 5–7 chỉ có tĩnh toạ, tham ngộ, nghe giảng (đều Tâm); `cach_tu.js:1` «từ nấc 8 vẫn là nút Tu hành»; §3.4 dòng 103 «không có cách tu riêng thì tính Tâm»; bảng B dòng 141–150 chỉ B08 có Tâm. Đấu, săn ở nấc 5+ không cộng tu (luan_vo chỉ nấc 2–4), nên muốn có vết Chiến phải bỏ tu. | Không đếm tinh lực tu chung vào nhóm nào: tính vết trên phần tinh lực **ngoài** tu, hoặc chia nút Tu hành theo công pháp đang luyện (võ kĩ, công pháp → Chiến; tâm pháp → Tâm). Mỗi nhóm cần ít nhất 2 món ở mỗi loại A, B, C. Đo phân bố ở ranh 2–5, không chỉ ranh 1. |
| P2 | nặng | Người chơi đang tự bấm Đạt / Hỏng. Vậy Hiểm được thêm bậc hiếm mà không có rủi ro, «−4 mỗi lần hỏng» không bao giờ trừ người chơi, «+0,15 đạt» của Dược vô nghĩa. NPC thì bị gieo nên mất căn cơ, còn người chơi thì không. | `tu_hanh.js:155–160` `phaQuan(dat)`, nút ở dòng 356, 360, gắn `data-pq` ở dòng 552; NPC gieo `pDat` ở dòng 480–488. | Đ5 phần người chơi chờ D05. Hoặc tạm thời cho người chơi gieo như NPC (đã có sẵn `DP.thu`, `tu_hanh.js:537`) và bỏ hai nút. Ghi rõ ràng buộc này vào §5. |
| P3 | nặng | «Mài bình cảnh thay ăn vật, chậm mà chắc» không có thật: mài quá chậm. Tỉ lệ dược vì vậy theo tư chất, không theo lựa chọn. Viên mãn và món Q gần như đóng với người chơi xuất thân tệ, trái §7 câu 2 «đích để nhắm». | `TUH.tocMai` (`tu_hanh.js:103`), `CF.mai` (dòng 31): bình cảnh gốc 60 → 0,18 %/tháng, 72 → 0,79 %/tháng; lấp 28 % một thanh mất ~35 tháng. `144` §11 [chốt]: chỉ người tư chất kinh người mới không cần vật. Ví dụ của chính §3.3: kỳ tài, Tĩnh, tâm pháp thượng = 71, vẫn chỉ «vững». | Bỏ «tỉ lệ dược» khỏi căn cơ, hoặc chỉ tính phần vật ăn **dư** (ăn khi chưa kẹt, có `th_thua_duoc`). Cho căn cơ đến từ việc người chơi chọn được: cách phá quan, số tháng ở bán bộ, nơi tu. Kiểm lại: người chơi tư chất thấp vẫn tới được viên mãn bằng một đường đắt. |
| P4 | nặng | Dược đặt `D = 40` ở nấc mới. Việc này đụng luật đã chốt «lên nấc thì D = 0», nhưng §4 không nêu. | `144` §11.7 [chốt 2026-12-20]; mã làm đúng luật đó: `lenNac` `S.th = { tien: {} … }` (`tu_hanh.js:129`), NPC `d: {}` (dòng 416). | Ghi vào §4 và thêm câu ở §7 (giữ luật cũ và đổi cái giá của Dược, hay sửa luật). Chưa chốt thì chưa code. |
| P5 | nặng | Nâng phiên bản lưu lên `v:2` sẽ làm mọi bản lưu cũ **không nạp được**. Bộ nạp hiện từ chối mọi bản khác phiên bản, nên không có chỗ nào để «chọn bù». | `luu.js:40` `d.v !== V` → «Save khác phiên bản…, giữ nguyên ván hiện tại»; `luu.js:36`. Ván cũ hiện được nâng tại chỗ, không đổi phiên bản (`nv.js` `NV.dam`, `tu_hanh.js:200` `doiTenCu`). | Giữ `v:1`. Nâng ngầm: thiếu `S.cm` mà `S.nac ≥ 5` thì sinh nợ; NPC thiếu `p.cm` mà đã qua ranh thì gán bù. Sửa ca §6 mục 9 cho khớp. |
| P6 | nặng | Người dùng nói lựa chọn «tuỳ cảnh giới», nhưng 24/27 món ra ở mọi ranh với cùng một số. Chỉ Q khác theo ranh, mà Q chỉ người viên mãn thấy. Ở Cực Cảnh chọn «tấn công +6 %» như lúc Ngoại Luyện thì nhạt. | §3.5: cột Ranh hầu hết «1–5»; giá trị thường / hiếm không đổi theo ranh; [ND] trong phiếu D02. | Mỗi ranh một bảng riêng (Thông Mạch nhắm Chu Thiên, Linh Giác; Hoá Kình nhắm kình…), hoặc số tăng theo ranh, kèm vài món chỉ có từ ranh 3. Đưa món kiểu Q vào bộ hiếm chung, không chỉ cho viên mãn. |
| P7 | nặng | A06 Lưu ảnh (né +8 %) theo công thức §3.6 mục 3 sẽ **không có tác dụng**, vì né gốc bằng 0. Né chỉ đến từ 0,8 × tốc độ, cộng thêm sau. | `nv.js:35` `ne_tranh: 0`; `nv.js:47` nhân `(1 + c + pv)` vào gốc, `nv.js:51` mới cộng tốc độ; `chien.js:110`, `chien.js:154` cũng thế. | Cộng % né **sau** bước cộng tốc độ, hoặc đổi A06 thành điểm né cộng thẳng. Soát các chỉ số khác có gốc 0 (xuyên giáp, hút máu đã là điểm). |
| P8 | nhẹ | Hai chỗ áp chỉ số % mâu thuẫn nhau. §3.6 mục 3 cộng vào `(1 + c + S.pv + TRAN)` trong `NV`; §3.8 nhân vào `cs` cùng chỗ `S.buff` trong `taNguoiChoi`. Làm cả hai thì tính hai lần. Làm chỗ sau thì khí huyết không đổi, vì khí huyết không thuộc `CSX`. | `chien.js:58` `CSX`; `chien.js:100`; `chien.js:102` `hpMax = TT.hpMaxHd()`; `nv.js:43`, `nv.js:47`. | Chọn một chỗ: `NV.max` / `NV.chiSo` (Hồ sơ cũng thấy). Xoá câu ở §3.8. |
| P9 | nhẹ | Câu «cải mệnh không bao giờ chạm phần của nó» sai: Q cộng với món A/B cùng chỉ số là vượt, nên món Q bị cắt ngay trên thẻ thưởng. Bảng trần cũng thiếu vài chỉ số trận mà món đã dùng. | Sát thương chuẩn: B03 hiếm 0,12 + Q3 0,10 = 0,22 > 0,15. Nội lực tối đa: A08 hiếm 15 % + Q1 15 % = 30 % > 20 %. Kháng: A10 0,10 + Q5 0,10 = 0,20 > 0,15. Chưa có dòng trần cho hồi nội lực trong trận (B08 + Q1 = +70 %), Linh Giác (Q2), kình (Q3), võ ý (Q4), Huyết chiến (B06). | Nâng phần D02 hoặc hạ Q cho khỏi bị cắt. Thêm dòng trần cho các chỉ số trên, hoặc ghi rõ chúng không qua bảng. |
| P10 | nhẹ | Bậc «quý» (Q) lại yếu hơn bậc «hiếm» theo hệ số NPC, nên phần thưởng của viên mãn không rõ là thưởng. | §3.5: Q1 1,05, Q2–Q5 1,06; A02, A04 hiếm 1,08. | Q mạnh hơn hiếm, hoặc ghi rõ Q ngang sức nhưng khác kiểu, và đổi tên bậc cho khớp. |
| P11 | nhẹ | Ca kiểm §6 mục 3 «dồn tĩnh toạ → có C01 hoặc C05» sẽ hỏng khoảng 1/3 số ván: C06 cũng thuộc Tâm, cùng tỉ phần, nên băm quyết. | §3.5 bảng C: C01, C05, C06 đều Tâm, C06 có ở ranh 1; §3.4 mục 2 (cùng tỉ phần thì băm quyết). | Sửa ca thành «C01, C05 hoặc C06». |
| P12 | nặng | Mô phỏng đã có luật «gặp lựa chọn lớn thì dừng hỏi». Đặc tả lại cho bản sao tự chọn cải mệnh qua `CN`, mà người chơi không có tag tính cách nên bản sao chọn theo số gốc. §4 không nêu chỗ đụng này. | `CO-CHE-GAME.md` dòng 258; `mo_phong.js:5`, `mo_phong.js:68`, `mo_phong.js:166–173` (G3.1 dừng hỏi); `can_nhac.js` `CN.he` đọc `tag_w`. | Cho mô phỏng dừng hỏi ở hộp cải mệnh như G3.1, hoặc nêu ở §4 và hỏi ở §7. |
| P13 | nhẹ | Cải mệnh chỉ móc vào `TUH.lenNac`, nhưng còn đường khác đẩy `S.nac` qua ranh mà không đi qua đó. | `hap_thu.js:48–52` (lên nấc từ kho hấp thụ); `mo_phong.js:305–309` (thưởng `cg` tới `t.den`); `demo.js:473` `dotPha`. Mọi đường đều gọi `AY.dotPha` (`chu_y.js:156` «mọi đường»). Hiện `cg` có vẻ không sinh vì `DP.thieuCong` luôn trả một dòng (`tu_hanh.js:538`). | Móc ở chỗ chung (`AY.dotPha` hoặc một hàm «qua ranh»), hoặc chặn các đường kia ở ranh. |
| P14 | nhẹ | Đếm vết người chơi phải móc nhiều chỗ, nhưng Đ1 chỉ có 1,5 ngày. Bấm tu trừ tinh lực trực tiếp, không qua `TH.troiGio`. | `tu_hanh.js:213–217` `tonTam`; `thang.js:58` `TH.troiGio`; `cach_tu.js` `CTU.tien`. | Liệt kê đủ chỗ trừ tinh lực ở §2. Cân nhắc đếm ở một hàm chung, bọc cả `tonTam`. |
| P15 | nhẹ | Với NPC, «Tĩnh tốn một tháng như nay» không đúng: NPC hiện phá quan không tốn tháng nào, nên NPC không có lợi «nửa tháng» của Dược. NPC cũng chưa có chỗ mua đan đột phá. | `tu_hanh.js:487–488`; `DP.hangThuoc` (`dot_pha.js:324–327`) chỉ theo `S.nac` của người chơi. | Ghi rõ NPC trả gì cho từng cách (tháng bận, bạc), và giá đan NPC lấy từ đâu (`GC.gia` như vật tu hành). |
| P16 | nhẹ | §3.8 nói «không nhân 1,12 vào `XH.sm` nữa». Nhưng `NHO.gt` gọi chính `XH.sm`, và trận một phát `XH.danh` cũng dùng `XH.sm`. Bỏ hẳn thì trận một phát mất Bất khuất. | `nho.js:34`; `xa_hoi.js:40–41`. | `CM.hs(p, { trongGt })`: bỏ hệ số B01 khi đang trong `NHO.gt`, giữ ở mọi chỗ khác. |
| P17 | nhẹ | Vài chỗ ở §3.8 gắn sai chỗ trong mã. Tiên phát «chắc trúng» không làm được bằng `f.chac`. Kháng không phải chỉ số trên đấu thủ. Thế tối đa bị tính lại trong `danhThuan`, đè mọi giá trị đặt từ trước. | `chien.js:250` (`f.chac` chỉ chắc chí mạng), `chien.js:246–247` (trúng tính riêng); `chien.js:264` (kháng tính tại chỗ); `chien.js:208` (`f.theMax`). | Ghi đúng chỗ sửa: cờ «chắc trúng» riêng; thêm `f.khangThem` vào dòng 264; thêm hệ số Thế tối đa đọc ở dòng 208. |
| P18 | nhẹ | `S.cm.cho` chỉ chứa một lần chờ. Chưa nói chuyện gì xảy ra khi để sau rồi tới ranh kế, hay ván cũ có nhiều nợ. | §3.9 dòng 252–254. | Cho `cho` là danh sách, hoặc phải chọn xong mới lên được ranh sau. |
| P19 | nhẹ | Nạp lại thành mô phỏng miễn phí: lưu lúc bán bộ, lên nấc xem thẻ, nạp lại, đổi một hai tháng cuối để lật hai nhóm đang sát nhau. Hệ mô phỏng (tốn bạc, tinh lực) bị nhạt đi. | §3.4 dòng 94 (vết đếm tới lúc lên cảnh giới, gồm cả bán bộ); §3.9 dòng 253. | Chốt vết lúc phá quan đạt (lúc vào bán bộ); các tháng sau không tính. |
| P20 | câu hỏi | Quy «1 % sức = 1 % tu tiến» ở `cm_suc`, `cm_song`, `cm_can_co` là đặt tay. Số này quyết NPC nghiêng về món trận hay món đời. Hai yếu tố mới lại cùng một công thức, chỉ khác tag. | §3.7 bảng; `CLAUDE.md` (dùng lại yếu tố, chỉ thêm khi thật mới). | Gộp thành một yếu tố «mạnh lên trong trận», tag đặt ở từng món qua `quy`. Đo thử tỉ lệ món A, B so với C trước khi chốt số. |
| P21 | nhẹ | Công 9,5 ngày thiếu mấy phần bắt buộc: sửa `CO-CHE-GAME.md`, `test_case/…` và `CAN-TEST-TU-DUET.md` (CLAUDE.md bắt buộc); thêm `cai_menh.json` vào `x01`; đo hệ số ở §6 mục 5 (~26 món × 3 nấc × 400 trận × dò k, chỉ chạy được trên PC); Đ3 phải làm lại khi D01 đổi bộ máy trận. | `CLAUDE.md` mục Cấu trúc demo và Test case; §5, §6 mục 5. | Ước lại khoảng 12–13 ngày. Tách việc đo hệ số thành đợt riêng. Đ3 làm sau khi D01 được duyệt. |
| P22 | câu hỏi | Gán bù cải mệnh cho NPC chỉ chạy lúc tạo thế giới và lúc nạp. Người mới sinh ra thay người chết, nếu ở nấc cao, thì sao? | §3.9 dòng 254; `CO-CHE-GAME.md` dòng 69 (vòng đời: người mới thay). | Móc cả lúc sinh người mới (`vong_doi.js`). |
| — | — | Sáu mặt đều có lỗi: luật chốt (P4, P6, P12), mã (P5, P7, P8, P13, P14, P16, P17), NPC (P1, P15, P16, P20, P22), lách (P2, P18, P19), công (P21), vui (P1, P3, P6, P10). Năm câu «Phải trả lời» của phiếu đều có trả lời; câu 1 thiếu phần «tuỳ cảnh giới» (P6). Không thấy cơ chế lớn ngoài phiếu. Phần `taDich` đọc dữ liệu NPC sát ranh với D01, nên chốt cùng D01. | — | — |

### Vòng 1: người viết trả lời

| mã | trả lời | đã sửa ở |
|---|---|---|
| P1 | **Nhận.** Vết không đếm nút Tu hành chung và mài; chỉ đếm việc ngoài giờ tu và cách tu có tên ở nấc 2–4; thêm luyện võ kĩ, công pháp chủ động vào Chiến; mỗi cặp (loại, nhóm) ≥ 2 món (bỏ A08, B08 khỏi món chung, thêm B09, sửa nhóm của A03, A10, B01, B05, C04, C07); đo phân bố từng ranh | §3.4, §3.5, §6 mục 3–4 |
| P2 | **Nhận.** Người chơi gieo như NPC qua `DP.thu` tới khi có D05; hai nút chỉ còn ở `?full=1` | §3.2, §4, Đ5 |
| P3 | **Nhận.** Bỏ «tỉ lệ dược»; thay bằng «tỉ lệ dược dư» (chỉ phần ăn phí) và thêm **ôn cố** (tháng đứng ở Đại Viên Mãn trước phá quan, +4 mỗi tháng, tối đa +20) để người tư chất kém tới được viên mãn bằng thời gian; hạ ngưỡng viên mãn về 70; thêm ca kiểm | §3.3, §3.7, §3.10, §6 mục 7, §7 câu 10 |
| P4 | **Nhận.** Mặc định giữ luật `D` = 0; «dược lực tồn» thành §7 câu 9 | §3.2, §4, §7 câu 9 |
| P5 | **Nhận.** Giữ `v:1`, nâng tại chỗ lúc nạp | §3.9, §4, §6 mục 9 |
| P6 | **Nhận.** Món A tính phần trăm lớn dần theo ranh (×1 tới ×1,4); thêm bảng R: mỗi ranh 3 món riêng, gắn cái mới mở ở cảnh giới đó, có bậc thường và hiếm nên người căn cơ vững cũng thấy | §3.5 |
| P7 | **Nhận.** A06 cộng sau phần né từ tốc độ | §3.5, §3.6 luật 3, §6 mục 11 |
| P8 | **Nhận.** Chỉ số cộng một chỗ trong `NV`; `taNguoiChoi` không nhân lại; `taDich` áp riêng vì địch không qua `NV` | §3.6 luật 3, §3.8 |
| P9 | **Nhận.** Cột D02 của bảng trần đặt bằng mức cao nhất cải mệnh đạt được; thêm dòng cho hồi nội lực, Chu Thiên, Linh Giác, kình, võ ý, Thế đầu trận, thức hải; Huyết chiến, Phá cương ghi rõ không qua bảng | §3.6 |
| P10 | **Nhận.** Món Q mạnh lên (hệ số 1,09–1,10), ca đo đòi Q thắng hơn món hiếm cùng ranh | §3.5 bảng Q, §6 mục 5 |
| P11 | **Nhận.** | §6 mục 3 |
| P12 | **Nhận.** Mô phỏng dừng hỏi ở hộp cải mệnh như G3.1; bản sao không tự chọn | §3.9, §4 |
| P13 | **Nhận.** Móc ở `CY.dotPha` / `AY.dotPha` | §2, §3.9, §6 mục 12 |
| P14 | **Nhận.** Liệt kê chỗ trừ tinh lực ở §2; đếm ở một hàm chung; Đ1 lên 2,5 ngày | §2, §3.4, §5 |
| P15 | **Nhận.** Ghi rõ NPC trả gì cho từng cách; giá đan NPC theo `GC.gia` | §3.2 |
| P16 | **Nhận.** `CM.hs(p, { trongGt })` | §3.8 |
| P17 | **Nhận.** Ghi đúng dòng sửa: cờ chắc trúng riêng (246–247), kháng ở 264, Thế tối đa ở 208 | §3.8 |
| P18 | **Nhận.** `cho` là danh sách | §3.9 |
| P19 | **Nhận một phần.** Vết chốt lúc vào bán bộ, danh sách sinh lúc đó; nạp về trước khi phá quan rồi sống lại cả đoạn thì coi như chơi lại, không chặn thêm | §3.4, §3.9 |
| P20 | **Nhận.** Gộp `cm_suc`, `cm_song` thành `cm_tran`, kiểu món (công / giữ mình) quyết tag qua `quy`; thêm đo tỉ lệ món A, B so với C | §3.7, §6 mục 4 |
| P21 | **Nhận.** Ước lại ≈ 13 ngày; tách Đ7 đo hệ số; Đ3 làm sau khi D01 được duyệt; mỗi đợt kèm `CO-CHE-GAME.md`, test case | §5 |
| P22 | **Nhận.** Gán bù cả lúc sinh người mới (`vong_doi.js`) | §3.9, §6 mục 9 |

### Vòng 2 (người phản biện, 2026-12-23)

**Soát phần sửa của vòng 1**

| mã | đã sửa đạt? | ghi chú |
|---|---|---|
| P1 | một phần | Bỏ đếm nút Tu hành là đúng. Nhưng bảng Tâm vẫn ghi «nghe giảng có tên, tham ngộ ở nơi, luyện tâm pháp», mà đó chính là cách tu nấc 5–7 (xem V1). Lời «mỗi cặp (loại, nhóm) ≥ 2 món» chỉ đúng khi gộp mọi ranh: ở r1 cặp (A, Đời) chỉ có A03 (A10 từ r2); bậc thường ở r2, r3 cặp (B, Tâm) chỉ có B05. Vết rỗng chưa có luật (V1); vết dồn vào mấy tháng cuối (V2). |
| P2 | một phần | Phá quan đã gieo. Mini game 50 % vẫn để người chơi bấm Đạt / Hỏng (`TUH.miniGame(dat)`, nút ở `tu_hanh.js:356`), nên «−4 mỗi lần hỏng mini game» vẫn chỉ trừ NPC. §5 đặt «người chơi gieo» ở Đ5, còn §3.2 nói gieo từ khi có cải mệnh (Đ2). Sửa: gieo cả mini game bằng `tiLeDat` (đã có `TUH.tuQua`, dòng 239), hoặc bỏ mini game khỏi căn cơ tới D05; đưa phần gieo lên Đ2. Gieo hiện còn lách được bằng nạp lại (V4). |
| P3 | đạt | Số ví dụ tính đúng (60, 76, 31, 70). Nhưng ôn cố giờ quá rẻ với người chơi (V3). |
| P4 | đạt | |
| P5 | đạt | Còn sót ván đang ở bán bộ (V13). |
| P6 | đạt | |
| P7 | đạt | A06 có tác dụng. Mã đang cộng né từ tốc độ hai lần (V9). |
| P8 | đạt | Riêng phần chỉ số của món Q chưa đi qua `NV` (V7). |
| P9 | một phần | Cột D02 khớp mọi dòng, trừ **kháng**: A10 hiếm 0,10 (r2 hoặc r3) + R4A hiếm 0,12 (r4) + Q5 0,10 (r5) = 0,32 > 0,30. Luật 6 «cải mệnh một mình không bị cắt» vì vậy sai ở dòng này. Sửa: cột D02 kháng lên 0,32, hoặc R4A hiếm còn 0,10. |
| P10 | một phần | Q (1,09–1,10) đã hơn các món hiếm A, B. Nhưng B01 «chỗ khác 1,12» lại hơn mọi Q, mà B01 có ở r2–r5. Vậy §3.5 «Q mạnh hơn hẳn bậc hiếm» và đích ở §6 mục 5 «Q thắng hơn món hiếm cùng ranh» mâu thuẫn với chính bảng. Sửa: ghi B01 là ngoại lệ trong ca đo, hoặc nâng Q. |
| P11 | đạt | |
| P12 | đạt | Còn thiếu: bản sao phá quan bằng cách nào, chế độ đo chọn thẻ nào (V14). |
| P13 | một phần | Câu «`CY.dotPha` là chỗ mọi đường lên nấc gọi qua» sai. Đường chính `TUH.lenNac` (gọi từ `tu_hanh.js:261`, `271`) **không** gọi `AY.dotPha`. Chỉ `hap_thu.js:52`, `mo_phong.js:309` và bọc `DP.thu` (`an_y.js:69`) gọi. Mà `DP.thu` nay không tăng nấc. Móc chỉ ở `CY.dotPha` thì người chơi tu bình thường không bao giờ ra cải mệnh. Sửa: một hàm «qua ranh» gọi từ cả `TUH.lenNac` lẫn `CY.dotPha`, có chặn chạy hai lần. Hấp thụ và thưởng mô phỏng không qua phá quan, nên phải nói danh sách sinh lúc nào, cách nào vào căn cơ (đề xuất: Tĩnh). Một lần nhảy qua hai ranh thì ra hai mục `cho`. Sửa cả dòng Đ2. |
| P14 | đạt | |
| P15 | đạt | |
| P16 | đạt | |
| P17 | đạt | Số dòng khớp mã (208, 222, 246–247, 250, 264). |
| P18 | đạt | Bản sửa sinh lỗi trùng món giữa các mục chờ (V5). |
| P19 | đạt | Phần còn lại người viết đã nêu lý do. Chấp nhận. |
| P20 | đạt | Tag có thật trong mã (`hieu_thang`, `tan_bao`, `nhan_tu`, `nhat_gan`, `da_nghi`, `thuong_gia_dinh`, `nhan_nai`, `dung_cam`, `co_hoi`, `ham_vo`, `mo_cuong`, `nong_nay`, `cau_dao`). |
| P21 | đạt | |
| P22 | đạt | |

**Lỗi mới**

| mã | mức | lỗi | bằng chứng | đề xuất sửa |
|---|---|---|---|---|
| V1 | nặng | Luật vết tự mâu thuẫn, nên P1 chưa chắc đã sửa. Lời văn nói không đếm tu, chỉ đếm cách tu có tên ở nấc 2–4. Nhưng bảng Tâm có «nghe giảng có tên, tham ngộ ở nơi, luyện tâm pháp», bảng Chiến có «luyện võ kĩ». Hành động `luyen` chính là tu: ở nấc 5–7 là tĩnh toạ, từ nấc 8 là nút Tu hành cũ. Còn `hoc` là tham ngộ và nghe giảng. Đếm theo bảng thì người tu ở Nội Tức lại ra toàn Tâm. Đếm theo lời văn thì người chỉ tu có vết rỗng: tỉ phần là 0/0, không xếp được. | `cach_tu.json`: `tinh_toa` act `luyen`, `luyen_nha`, `ct_tinh_toa`; `tham_ngo` act `hoc`, `ct_tham_ngo`; `nghe_giang` act `hoc`; `nac` [5, 7]. `demo.js:596` `luyen` = «Tu luyện». `cach_tu.js:4–5`. §3.4 bảng nhóm và đoạn «Không đếm». | Trong `cai_menh.json` → `vet`, liệt kê theo **mã hành động**. Chốt rõ: `luyen`, `luyen_nha`, `ct_tinh_toa`, `ct_tham_ngo`, và `hoc` khi đang là cách tu thì có tính không. Nếu tính, chia theo công pháp đang chú tâm (võ kĩ, công pháp → Chiến; tâm pháp → Tâm). Thêm luật vết rỗng (ví dụ: bốn nhóm bằng nhau, băm quyết) và ca kiểm cho nó. |
| V2 | nặng | Vết dồn vào mấy tháng cuối. Vết chỉ đếm tinh lực ngoài tu, đếm tới lúc phá quan đạt. Khi thanh thường đã đầy (Đại Viên Mãn, có thể ôn cố 5 tháng), tu không còn tiến, nên gần như toàn bộ tinh lực các tháng đó là «ngoài tu». Chúng lấn hết các tháng trước. Người chơi chỉ cần đi săn 3–5 tháng cuối là ra thẻ Chiến. Đích «ra từ cách đã sống trong cả cảnh giới» thành «ra từ mấy tháng cuối», và lái thẻ rất rẻ. | §3.4 (đếm tới phá quan đạt), §3.3 (ôn cố tới 5 tháng). `tu_hanh.js:221` `gioiHan` (thanh đầy thì không tiến). | Cho mỗi tháng góp cùng một trọng số (tỉ phần của tháng đó, rồi lấy trung bình). Tháng ở Đại Viên Mãn chỉ tính, ví dụ, ×0,3. Thêm ca kiểm: người dồn Tâm cả cảnh giới rồi săn 5 tháng cuối thì vẫn không ra 2 thẻ Chiến. |
| V3 | nặng | Ôn cố gần như miễn phí với người chơi. Luật cho phép «chỉ cần chưa phá quan». Người chơi chưa có thọ nguyên, và trong tháng ôn cố vẫn làm mọi việc khác. Vậy ai cũng lấy đủ +20, căn cơ viên mãn thành mặc định (50 + 10 + 20 = 80 trước khi trừ). Người chơi lấy được Q ở mọi ranh: tích hệ số = 1,09 × 1,10⁴ ≈ 1,6, bằng **một bước đại cảnh giới**. Điều này trái §4 («vẫn nhỏ hơn một bước») và §6 mục 6. NPC lại phải cân nhắc qua `CN`, nên cùng luật mà lệch hẳn về người chơi. | `CAN-VIET-DAC-TA.md` D07 «người chơi chưa có thọ nguyên»; §3.3 «hoặc chỉ cần chưa phá quan»; `NV.BUOC.dai` 1,6 (`nv.js:31`); bảng Q. | Ôn cố phải là việc làm thật: bấm, tốn phần lớn tinh lực tháng đó (ví dụ ≥ 60 %, không đi xa). Bỏ vế «chỉ cần chưa phá quan». Thêm ca: người chơi không ôn cố thì không viên mãn trừ khi tâm pháp ≥ cực. Kiểm lại §6 mục 6 với tổ hợp «Q mọi ranh». |
| V4 | nặng | Gieo phá quan của người chơi lách được bằng nạp lại. `DP.thu` gieo bằng `rnd()`, một chuỗi số nối tiếp lưu cùng ván. Nạp lại rồi làm bất cứ việc gì có dùng `rnd()` trước khi phá quan là ra kết quả khác. Rủi ro của Hiểm, Dược, và −4 khi hỏng thành giả với người hay lưu. Luật chung [ND] «lưu rồi nạp lại không đổi được kết quả» không giữ được. Ca §6 mục 1 không bắt được lỗi này (nó nạp rồi phá quan ngay). | `tu_hanh.js:537` `rnd() < tiLeDat()`; `demo.js:5` `rnd` (LCG); `luu.js` `R.v = d.R`. | Gieo bằng băm cố định: `RNG.bam(hạt ván, mã người, ranh, lần thử)`, không dùng `rnd()`. Thêm ca: nạp lại, làm một việc khác, rồi phá quan → cùng kết quả. Vẫn còn đường «biết trước kết quả rồi mới chọn cách»: ghi vào §7 là chấp nhận (như P19) hay khoá cách chọn ở đầu tháng bế quan. |
| V5 | nhẹ | Các mục chờ có thể trùng món. Danh sách ranh sau chỉ loại mã «đã lấy». Để r1 chờ thì danh sách r2 vẫn có thể có cùng mã, rồi người chơi lấy cả hai. Việc này trái §3.4 mục 4 và §7 câu 4. Người chơi còn có lợi khi cứ để sau để so hai danh sách. Ván cũ sinh nhiều mục chờ cùng lúc cũng gặp lỗi này. | §3.4 mục 2 («người này chưa lấy»), §3.9 (`cho` là danh sách, để sau không hạn). | Khi sinh danh sách mới, loại cả mã đang nằm trong mục chờ. Hoặc: chọn một mã thì gạch mã đó khỏi các mục chờ khác, ô trống lấy món kế tiếp theo cùng luật xếp. |
| V6 | nhẹ | Đích phân bố căn cơ NPC khó đạt với công thức hiện tại. NPC Tĩnh: hỏng trung bình khoảng 2 lần mỗi cảnh giới (gieo 0,7, khoảng 5 cửa), phẩm hạ hoặc trung, dư gần 0 → khoảng 53, là vững. Thô (< 40) gần như chỉ đến từ Dược (−15). Viên mãn cần ôn cố ≥ 4 tháng. Đích «thô 25–45 %» vì vậy đòi 25–45 % NPC chọn Dược. | §3.3; `tu_hanh.js` `hutNpc` (`pDat` = 0,5 + 0,4 × ngộ / 100, hỏng mini game thì gieo lại); §6 mục 4. | Chạy thử công thức trên `DOL` trước khi chốt đích. Hạ gốc 50 hoặc sửa đích cho khớp. |
| V7 | nhẹ | Phần chỉ số của món Q (Q1 nội lực tối đa +20 %, Q5 khí huyết +10 %) xếp vào loại B, làm ở Đ3 trong `chien.js`. Như vậy Hồ sơ không thấy, và lệch luật 3 của §3.6 «cộng một chỗ trong `NV`» (P8). | §3.5 bảng Q («loại B»), §3.8, §5 Đ2 và Đ3. | Phần chỉ số của Q đi qua `TRAN` / `NV` ở Đ2; chỉ phần cơ chế trận để Đ3. |
| V8 | nhẹ | B09 nói hai cách. Bảng ghi «+15 % (khởi 85 % thay 70 %)», tức cộng 15 điểm. §3.8 ghi «nhân `T.batDau`», tức 0,7 × 1,15 = 0,805. | `chien.js:16` `batDau: 0.7`, dòng 208. | Chốt là cộng điểm vào `T.batDau`, kẹp ≤ 1. |
| V9 | nhẹ | Mã đang cộng né từ tốc độ **hai lần** cho người chơi: một lần trong `NV.chiSo`, một lần nữa ở `taNguoiChoi`. A06 (áp ở `NV`) vì vậy chỉ chạm một nửa phần né. A04 (tốc độ) được tính hai lần vào né. §2 dòng Né tránh thiếu chỗ thứ hai. | `nv.js:51` `o.ne_tranh += o.toc_do * 0.8`; `chien.js:110` lại `+ (cs.toc_do || 0) * 0.8`; `taDich` chỉ cộng một lần (`chien.js:154`). | Ghi vào §2. Báo phiên PC bỏ một chỗ trước Đ2. Đo §6 mục 5 và 11 sau khi sửa. |
| V10 | nhẹ | Linh Giác (R2A, Q2 ×1,6) tăng né và hội tâm qua `lg`, nhưng nằm ở dòng trần riêng (80 %). Như vậy nó đi vòng qua trần né 25 % và hội tâm 30 %. | `chien.js:110` `lg * CF.tm.lgNe`, `lg * CF.tm.lgHoiTam`; §3.6 bảng trần. | Ghi rõ là cố ý, hoặc tính phần né và hội tâm mà Linh Giác thêm vào dòng né và hội tâm. |
| V11 | nhẹ | Hiểm không còn là «nơi khắc nghiệt». 133 trên 277 nút có ít nhất một cờ hiểm; riêng «núi» có 96 nút. 46 nút là đô thị hoặc làng mà vẫn có cờ núi. Nhiều người phá quan Hiểm ngay tại làng mình, nên mất lý do «đi tới núi, hang, đầm». | `data.js` `moi_truong` (đếm bằng `node -e`); `co.js` `DIA`. | Bỏ «núi» đơn thuần, hoặc trừ nút có đô thị / làng. Hoặc đòi địa hình riêng (`dia_hinh`: hang, đỉnh núi, núi lửa, sông băng…). |
| V12 | nhẹ | Chưa có ánh xạ vết cho NPC. Bảng nhóm viết theo hành động của người chơi, còn việc của NPC có mã khác (`lam_viec`, `hoc_vo`, `tuan_tra`, `tham_ngo`, `tham_hiem`, `hai_thuoc`, `giao_du`, `lam_thue`…). `lam_viec` thuộc Thân hay Đời chưa rõ. Cách tu nấc 2–4 của NPC là một hệ số tháng (`p.ct_tu`), không phải việc có giờ, nên «giờ luận võ» của NPC không có để đếm. | `the_gioi/du_lieu/hanh_dong.json`; `cach_tu.js` `CTU.thang`; §3.4 «NPC: đếm theo giờ». | Thêm cột mã việc NPC vào `cai_menh.json` → `vet`. Ở nấc 2–4, giờ `tu_luyen` của NPC tính vào nhóm của cách tu trong `p.ct_tu`. |
| V13 | nhẹ | Ván cũ đang ở bán bộ (nấc 4, 7, 11, 15, 18; đã phá quan đạt, chưa lên nấc) sẽ không bao giờ có danh sách. Danh sách chỉ sinh «lúc phá quan đạt». Phần bù ở §3.9 chỉ áp cho `S.nac ≥ 5` với các ranh đã qua. | §3.4 mục 5, §3.9 «Ván cũ». | Lúc nạp: đang bán bộ mà chưa có mục `cho` cho ranh này thì sinh ngay (vết chia đều, căn cơ vững). Thêm vào ca §6 mục 9. |
| V14 | nhẹ | Ba cách phá quan chưa nói chỗ giao với các đường sẵn có. (1) `TUH.phaQuan` luôn tự dùng một đan có sẵn cho mỗi lần thử. Hiểm hỏng có được đan đỡ không? Dược 2 viên có gồm viên đỡ không? (2) Bản sao mô phỏng tự phá quan (`tuDP` gọi `DP.thu`) bằng cách nào; chế độ đo `o.do` không dừng hỏi thì chọn thẻ nào. | `tu_hanh.js:158`; `mo_phong.js:129`, `156`, `172`. | Ghi rõ cho từng cách. Bản sao dùng Tĩnh; chế độ đo lấy thẻ đầu. |
| — | — | Mặt **công làm** không thấy lỗi mới: ước ≈ 13 ngày hợp lý; các sửa trên thêm khoảng nửa ngày. Năm mặt còn lại đều có lỗi: luật chốt (V4, V3 với §4), mã (P13, V9), NPC (V6, V12), lách (V2, V3, V4, V5), vui và khác đi (V2, V3, V11). §5, §6, §7 khớp thân bài, trừ: Đ5 gieo (P2), Đ2 móc qua ranh (P13), §6 mục 6 (V3). Đây là vòng cuối: V1–V4 nên sửa trước khi người dùng duyệt; chỗ nào người viết bác thì đưa lên §7 và `CAN-DUYET-LAI.md`. | — | — |

### Vòng 2: người viết trả lời

| mã | trả lời | đã sửa ở |
|---|---|---|
| P1 (còn lại) | **Nhận.** Liệt kê mã hành động không đếm (`luyen`, `luyen_nha`, `ct_tinh_toa`, `ct_tham_ngo`, `hoc` khi là cách tu); bỏ nghe giảng, tham ngộ, «luyện tâm pháp» khỏi bảng Tâm, thay bằng luyện tầng kĩ năng (`KN.tu`), lĩnh hội, đọc bí tịch, thỉnh giáo, chỉ điểm. Chỗ một số cặp (loại, nhóm) chỉ có 1 món ở vài ranh: chấp nhận, vì xếp theo nhóm mạnh nhất của món và băm vẫn cho khác biệt; mục tiêu «≥ 2» tính trên cả 5 ranh | §3.4 |
| P2 (còn lại) | **Nhận.** Mini game cũng gieo (`TUH.tuQua`); gieo đưa lên Đ2 | §3.2, §5 |
| P9 (còn lại) | **Nhận.** R4A hiếm còn 0,10, tổng kháng 0,30 | §3.5 bảng R |
| P10 (còn lại) | **Nhận.** B01 ghi là ngoại lệ, ca đo xét riêng | §3.5, §6 mục 5 |
| P13 (còn lại) | **Nhận.** `CM.quaRanh` gọi từ cả `TUH.lenNac` và `CY.dotPha`, có cờ chặn hai lần; đường không qua phá quan thì sinh danh sách lúc qua ranh, tính là Tĩnh; nhảy hai ranh ra hai mục | §3.9, §5 Đ2 |
| V1 | **Nhận.** Như P1; thêm luật vết rỗng và ca kiểm | §3.4, §6 mục 3 |
| V2 | **Nhận.** Mỗi tháng góp ngang nhau; tháng ở Đại Viên Mãn ×0,3; thêm ca kiểm | §3.4, §6 mục 3 |
| V3 | **Nhận.** Ôn cố là việc thật: bấm, 60 % tinh lực tháng đó, ở nơi tu; bỏ vế «chỉ cần chưa phá quan»; NPC cùng cái giá. Hạ hệ số Q về 1,08 và món hiếm mạnh nhất về 1,06; trường hợp Q cả 5 ranh ≈ 1,47 < 1,6 | §3.3, §3.5, §3.7, §6 mục 6–7, §7 câu 10 |
| V4 | **Nhận.** Gieo bằng băm cố định, không dùng `rnd()`; thêm ca kiểm. Đường «biết trước rồi chọn cách rẻ» ghi là chấp nhận | §3.2, §6 mục 1 |
| V5 | **Nhận.** Loại mã đang chờ; chọn thì gạch khỏi mục khác | §3.4 mục 4, §6 mục 9 |
| V6 | **Nhận.** Đích tạm sửa lại; chạy thử trên `DOL` trước khi chốt | §6 mục 4 |
| V7 | **Nhận.** Phần chỉ số của Q qua `NV` ở Đ2 | §3.5, §5 |
| V8 | **Nhận.** Cộng điểm vào `T.batDau`, kẹp ≤ 1 | §3.5, §3.6, §3.8 |
| V9 | **Nhận.** Ghi lỗi đang có ở §2; phiên PC sửa trước Đ2 | §2, §5 |
| V10 | **Nhận.** Phần né, hội tâm của Linh Giác tính vào dòng né, hội tâm | §3.6 |
| V11 | **Nhận.** Hiểm đòi nút không có đô thị / làng và địa hình khắc nghiệt; bỏ cờ «núi» đơn thuần | §3.2 |
| V12 | **Nhận.** Thêm cột mã việc NPC; giờ `tu_luyen` nấc 2–4 theo `p.ct_tu` | §3.4 |
| V13 | **Nhận.** Ván cũ đang bán bộ thì sinh mục chờ lúc nạp | §3.9, §6 mục 9 |
| V14 | **Nhận.** Ghi đan đỡ cho từng cách; bản sao mô phỏng dùng Tĩnh, chế độ đo lấy thẻ đầu | §3.2, §3.9 |

Hết hai vòng. Không còn dòng nào bị bác, nên không có chỗ cãi phải chuyển lên §7; hai câu mới sinh ra trong lúc sửa (§7 câu 9 dược lực tồn, câu 10 ôn cố) đã ở §7.
