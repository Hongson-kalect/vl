# 184 — Pháp bảo và ô trang bị (đặc tả, phiếu D03, 2026-12-23)

> **Trạng thái: bản 1, chờ phản biện (§8) và người dùng quyết §7.** Phiếu D03 (`CAN-VIET-DAC-TA.md`). Viết trên Claude Duet, không chạy được game; mọi số **tạm**.
> Nhãn: **[ND]** người dùng đã nói hoặc chốt · **[Claude]** đề xuất, được sửa hoặc bác · **[Mã]** đã mở mã kiểm ngày 2026-12-23 (main `d9f167b`) · «chưa kiểm» = chưa mở mã ra xem.
> Dựa vào hai đặc tả chưa gộp vào main: **`181` chiến đấu** (nhánh `duet/D01`, bản `6fdd1f4`: trận 3D đánh tay, nhiều người, §3.5 thứ tự cứu gục) và **`182` phá quan, cải mệnh** (nhánh `duet/D02`, bản `56c4ea8`: §3.6 bảng «tổng cộng thêm» có trần chung D02, D03, D04). Hai bản đó đổi thì chỗ nào trỏ về chúng phải soát lại.
> Đọc kèm: `34` §2.4, §4, §5, §7; `39` §1, §4; `81`; `35` §3.2, §3.3; `155` §3.2, §3.2c; `100`; `che_tac.js`, `hanh_trang.js`, `chien.js`, `mo_khoa.js`, `nghe_phu.js`, `ket_tran.js`; dữ liệu `cong_thuc.json`.

## 1. Đích

- Trước trận, người chơi **tự phối** vài món pháp bảo để nhân vật mạnh theo kiểu mình muốn: món tăng máu, tăng nội lực (năng lượng), chí mạng, sát thương chuẩn, né tránh… [ND]. Hai người cùng nấc, cùng công pháp mà đeo khác nhau thì đánh khác nhau.
- Có một hai món «kích» làm được việc lớn đúng lúc: dựng khiên, phản đòn, trấn áp quanh mình, tăng tốc cả đội, một đòn lôi (`34` §2.4).
- Có **ô hộ thân** riêng: lúc bị đánh gục trong trận mà bên kia muốn giết, món hộ thân cứu một lần, rồi mòn dần qua các trận (`34` §5, chốt).
- **NPC cùng luật** [ND]: NPC cũng đeo, mua, rèn, cướp, để lại pháp bảo. Người chơi thấy một cao thủ đeo gì (khi đủ quen hoặc đã đánh nhau) và tính trước.
- Pháp bảo có giá trị thật trong kinh tế: rèn được, mua được ở dải thấp, món tốt nằm ở thế lực, đấu giá, bí cảnh; món đỏ là thứ người ta tranh nhau.

Người chơi làm khác đi so với bây giờ: rèn ra pháp bảo không còn chỉ để bán; chọn ba món đeo là một quyết định chuẩn bị như xếp chiêu; giết một cao thủ có thể lấy được món của hắn, và ngược lại.

## 2. Hiện trạng [Mã]

### 2.1 Dữ liệu
- `the_gioi/du_lieu/cong_thuc.json` (đã duyệt 2026-11-20, xuất vào `DATA_HE.cong_thuc` bởi `tools/he/x01_xuat_data_he.js:93`): 87 công thức, trong đó **24 pháp bảo** (`loai: 'phap_bao'`) và **5 hộ thân** (`phap_bao_ho_than`).
- 24 pháp bảo = 6 loại × dải 2–5 (Sơ, Trung, Cao, Chân), dùng từ nấc 5 / 8 / 12 / 16, tư chất rèn 25 / 45 / 65 / 85, lò cấp 1 / 2 / 2 / 3. Mỗi món có `hieu_ung`, `tieu_hao`, `nguyen_to`, `cooldown_rieng: true`, `vao_o_ngoai_vat: true`; vàng «cooldown riêng −10 %», đỏ «−20 %». Chưa có số tác dụng (`35` §4).

| Loại | `hieu_ung` | Tác dụng ghi trong dữ liệu | `tieu_hao` | Hệ |
|---|---|---|---|---|
| Hộ Thể Chung | `hap_thu` | hấp thụ một lượng sát thương lớn, tự dùng khi máu thấp và bị dồn | nội công | thổ |
| Phản Chấn Kính | `phan_don` | phản một phần sát thương nhận trong vài nhịp | nội công | quang |
| Trấn Hồn Linh | `tran_ap` | làm địch mất nhịp, choáng một lần | tâm lực | ám |
| Thúc Phong Phiến | `tang_toc` | tăng tốc độ toàn đội trong vài nhịp | tâm lực | phong |
| Thiên Lôi Châu | `sat_thuong` | một đòn lôi cực mạnh, 1 lần mỗi trận | nội công và tâm lực | lôi |
| Tụ Linh Bình | `hoi_diem` | hồi nội công, tâm lực lớn một lần | không tốn | thủy |

- 5 hộ thân dải 1–5 (Bùa Hộ Mệnh Gỗ … Hộ Mệnh Thần Châu): `o_rieng: 'ho_than'`, `moi_tran_toi_da: 1`, `so_lan_dung_toi_da` 1 / 1 / 2 / 2 / 3, giữ 3 / 5 / 8 / 12 / 15 % máu tối đa (× phát huy màu). Vàng «giữ lại thêm máu», đỏ «hồi thêm một ít máu sau khi cứu».
- `cong_thuc_them_yeu_thu.json` có 17 biến thể pháp bảo / hộ thân từ vật rớt yêu thú, trạng thái «đề xuất 2026-12-02, chưa duyệt»; chỉ `x11`, `x12`, `x29` đọc, **không xuất vào game**.

### 2.2 Rèn, mua, bán: `demo/he/che_tac.js`
- Rèn pháp bảo đi đúng luật rèn chung: biết công thức, lò đủ cấp, tư chất rèn ≥ tối thiểu, nguyên liệu chính × 3 cùng giai, phụ × 2; thành `p = 0,6 + 0,02 × (tư chất − tối thiểu)` kẹp 0,5–0,95; màu `min(giai nguyên liệu chính, trần lò, trần nghề)` rồi ±1 bậc (`CTC.lam`). Số ngẫu nhiên lấy từ `rnd()` (`demo.js:5`, một chuỗi; `R.v` có lưu ở `luu.js:24`).
- Công thức chỉ mua được tới dải 2 (`CF.ctDaiMax`), nên người chơi **chỉ rèn được 6 pháp bảo Sơ và 2 hộ thân đầu**; dải 3+ «qua thế lực, thầy, cơ duyên: để sau» (`81` §2).
- Không nơi nào bán thành phẩm pháp bảo. Bán lại được ở tiệm rèn, Dược Các, phường thị, chợ, Trân Bảo Các, hắc thị với 50 % giá (`CTC.ban`, giá `KTE.gia('phap_bao', dải, màu)`).
- Giao diện ghi rõ «pháp bảo (chưa dùng trong trận)», «pháp bảo hộ thân (chưa dùng trong trận)» (`che_tac.js:163`).

### 2.3 Ô trang bị, túi: `demo/he/hanh_trang.js`
- `S.tb = { thu_cuoi, nhan, vu_khi, vu_khi_mau }`: ô thú cưỡi, ô nhẫn (ngoài trận, `39` §4) và ô vũ khí (`81` §5). `HTR.deo` / `HTR.thao` chuyển món giữa túi và ô, đồ đang đeo không tính vào túi.
- Pháp bảo, hộ thân nằm trong `CF.khongChong`: mỗi món một ô túi, mỗi màu một ô (`S.tuiMau`). **Chưa có ô nào cho pháp bảo hay hộ thân.**

### 2.4 Trận hiện tại: `demo/he/chien.js`, `demo/ui/tran_ui.js`
- Ô ngoại vật lấy tên từ `S.chuan_bi.ngoai`, số ô theo đại cảnh giới `MK.BANG[d].ngoai_vat` = **1 / 2 / 4 / 4 / 4 / 4 / 4** (Phàm Phu … Cực Cảnh, `mo_khoa.js`). Món nào cũng chỉ được đọc `hp`, `nc` (`CTC.vatTran` chỉ nhận `dan_hoi_hp`). Dùng khi máu dưới ngưỡng, tối đa 4 lần mỗi trận, khoá 0,5 s; **chỉ bên người chơi** dùng (`dungVatLuc`: `f !== ta` thì bỏ, `chien.js:308–309`).
- Màn «Chuẩn bị trận» có mục «Hộ thân: Chưa có vật hộ thân» (`tran_ui.js:80`).
- Trận dừng khi một bên máu ≤ 0 (`chien.js:330`); không có bước nào cứu gục. `CHIEN.danh` không nhận cờ «có ý giết» (chưa kiểm cách `battle` truyền ý định xuống; `NHO.gt` thì có `o.chet`, `nho.js:32`).
- Binh khí: `CTC.hsVk` nhân công khi võ kĩ cùng binh khí, tối đa +25 % × phát huy màu, mỗi dải thấp hơn ×0,6.
- Theo `181` (bản 2), trận của người chơi sẽ là **trận 3D đánh tay**; 4 ô ngoại vật thành **phím số** dùng tay; `chien.js` chỉ giữ tới khi trận 3D nối xong.

### 2.5 Chỉ số
- Người chơi: `NV.max(k)` / `NV.chiSo()` = gốc × `(1 + cộng công pháp + S.pv[k])` (`nv.js:43–47`). `182` §3.6 luật 3 thêm `TRAN[k]` vào đúng chỗ này cho cả ba hệ D02, D03, D04.
- NPC: không qua `NV`; sức giao đấu là `XH.sm` (`xa_hoi.js:40`) = tích các hệ số × `NV.boi(nấc)` × (1 + Σ`p.pv`) × thương thế. Ngoài nó còn công thức sức riêng ở `tranh_doat.js:18`, `bi_canh.js:110` (theo `182` §2, chưa mở lại).

### 2.6 NPC và đồ vật
- `p.tui` (túi tự do, không có màu), `p.bau` (bảo vật có nguồn: bí cảnh, cơ duyên, tranh đoạt, `co_duyen.js:26`, `tranh_doat.js:39`), `p.vat = { thuoc, bua, doc }` (đồ phòng thân gọn của `NHO`, `nho.js:27`), `p.vk = { d, ben }` (binh khí NPC có mòn, cộng `1 + 0,15 × …` vào sức, thợ rèn NPC rèn lại, `nghe_phu.js:30–31`).
- Đồ đổi chủ qua: thừa kế khi chết (`gia_dinh.js:76`), tà đạo lấy hết túi (`ta_dao.js:49`), tranh đoạt bảo vật (`tranh_doat.js`), bảng tìm vật và đấu giá (`bang_huyen.js:33, 62`), bán nguyên liệu dư khi túng qua `CN` `kb_ban` (`kiem_bac.js:41–47`; chỉ món có mã chợ, không bán bảo vật trong `p.bau`), trả giá sau trận (`KT.vatQuy` lấy món đắt nhất trong `p.tui`, `ket_tran.js:81`). Kết liễu thì «lục soát phần lớn bạc» (`ket_tran.js:6, 60`), không lấy vật.
- Thợ rèn NPC (`nghe_phu.js`, bậc 3 nhận rèn thuê) chỉ rèn binh khí `p.vk`; không rèn pháp bảo.
- `CN`: có `ham_vat` (thèm bảo vật của đối thủ, `cn_danh_muc.js:34`), `lay_duoc`, `giu_tien`; **chưa có** yếu tố đo «mạnh lên trong trận». `182` §3.7 đề xuất yếu tố mới `cm_tran` cho việc này (chưa có trong mã).

### 2.7 Chưa kiểm
Giá `KTE.gia('phap_bao', …)` ra bao nhiêu từng dải; công thức sức ở `tranh_doat.js:18`, `bi_canh.js:110`; kho thế lực `S.tgx.tl[k].vat` đổi cống hiến lấy món gì; danh sách vật rớt của bí cảnh (`bi_canh.js`); `luu.js` nạp `S.tb` thiếu trường mới có lỗi không.

## 3. Thiết kế

### 3.1 Ô [Claude, §7 câu 1–3]

| Ô | Số ô | Chứa | Dùng trong trận |
|---|---|---|---|
| **Pháp bảo** | 1 ở Nội Tức, 2 ở Thông Mạch, 3 từ Hoá Kình (tạm; thêm cột `phap_bao` vào `MK.BANG`) | pháp bảo (bị động hoặc kích) | dòng bị động luôn bật; **tối đa 1 món kích** trong các ô |
| **Hộ thân** | 1, mở từ đầu | pháp bảo hộ thân | tự kích theo §3.5 |
| Ngoại vật | giữ như nay (1 / 2 / 4 …) | đan hồi máu | theo `181` (phím số) |
| Vũ khí, thú cưỡi, nhẫn | giữ như nay | — | — |

- **Thay đề xuất «tối đa 1 pháp bảo trong 4 ô ngoại vật» của `34` §2.4** (đề xuất, chưa chốt): pháp bảo ra ô riêng, ô ngoại vật để cho đan. Lý do: người dùng muốn **tự do phối** nhiều món chỉ số [ND]; nhét vào chung ô đan thì mỗi món pháp bảo đổi lấy một ô đan, và «1 món» thì không còn gì để phối. Ý «một pháp bảo hiệu ứng lớn» của `34` giữ bằng luật **tối đa 1 món kích**.
- Ô mở ở Nội Tức vì món pháp bảo thấp nhất trong dữ liệu là dải 2 (dùng từ nấc 5), và giờ chơi đầu (D06) không thêm một màn nữa. Hộ thân dải 1 có từ nấc 1 nên ô hộ thân mở từ đầu.
- **Đeo, tháo** chỉ ngoài trận (dừng trận không đổi gì được, `181` §3.3 [ND]). Đeo một món mới tốn **1 giờ tinh lực** («nhận chủ», tạm) theo luật «mọi việc tốn tinh lực» [ND]; tháo không tốn. Nhờ vậy không đổi qua lại vô tội vạ giữa món rèn và món đánh (§3.3 nhóm Đời).
- Một món đeo một ô. Đeo hai bản cùng loại (hai Huyết Ngọc Bội) hay hai món khác loại cùng cộng một chỉ số đều được; phần vượt trần bị cắt (§3.4), nên dồn một chỉ số là phí ô.
- Món dải cao hơn cảnh giới: chưa đeo được tới nấc `nac_tu` của món, như binh khí.

### 3.2 Hai loại pháp bảo [Claude]

| Loại | Gồm | Dòng bị động | Kích |
|---|---|---|---|
| **Bị động** | 13 món mới × dải 2–5 = 52 công thức (§3.3) | một dòng chính, giá trị đầy | không |
| **Kích** | 24 món đã có (6 loại × 4 dải) | một dòng chính, giá trị bằng **0,6 lần** món bị động cùng chỉ số | một hiệu ứng lớn có hồi chiêu (§3.6) |

- Dòng chính **cố định theo loại món** (công thức), không gieo ngẫu nhiên khi rèn [§7 câu 4]. Màu chỉ đổi độ lớn: giá trị = **đỉnh** × phát huy màu (trắng 0,6 … đỏ 1,0, `34` §4.1 chốt).
- **Vàng, đỏ có thêm công dụng bổ sung** (`34` §4.1 chốt: một hiệu ứng phụ nhỏ, định riêng cho từng base): mỗi loại món có một **dòng phụ** định sẵn; vàng được dòng phụ ở nửa giá trị, đỏ đủ giá trị. Món kích giữ thêm phần vàng / đỏ có sẵn trong dữ liệu (hồi chiêu −10 % / −20 %).
- **Giảm theo dải:** hiệu lực mọi dòng × `0,6^(dải cảnh giới − dải món)` khi món thấp dải hơn người đeo, như binh khí (`CTC.CF.vkDaiThap`). Món Sơ (dải 2) đỏ đeo ở Hoá Kình (dải 4) còn 0,36. Nhờ vậy món cũ không dùng mãi.
- Bị động và kích chỉ là cờ trong dữ liệu; không có loại thứ ba.

### 3.3 Danh mục dòng [Claude]

**Cách đặt đỉnh:** đỉnh (đỏ, cùng dải) ≈ **0,6 lần phần tối đa của D03** trong bảng trần `182` §3.6. Hai món đỏ cùng chỉ số thì vượt phần D03, bị cắt; ba món khác chỉ số thì không. Muốn mạnh thì phối, không dồn.

**Món bị động mới** (tên tạm, theo chất võ giả: ngọc bội, hoàn, châu, đai; không dùng chữ «phù» vì cơ chế phù đã xoá, `39` §1)

| Mã gợi ý | Tên (Sơ → Chân) | Dòng chính | Đỉnh | Dòng phụ (vàng nửa, đỏ đủ) | Phần D03 trong `182` §3.6 |
|---|---|---|---|---|---|
| B-KH | Huyết Ngọc Bội | khí huyết tối đa | +12 % | khỏi thương nhanh 6 % | 20 % |
| B-CO | Hổ Phách Hoàn | tấn công | +9 % | hội tâm +3 % | 15 % |
| B-HT | Ưng Nhãn Châu | hội tâm | +9 % | chính xác +3 % | 15 % |
| B-NE | Lưu Vân Đai | né tránh (cộng sau phần né từ tốc độ, như `182` A06) | +7 % | tốc độ +2 % | 12 % |
| B-CH | Đoạn Cương Thạch | sát thương chuẩn | 0,06 phần | xuyên giáp +0,02 | 0,10 |
| B-NL | Khí Hải Ngọc | nội lực tối đa | +9 % | hồi nội lực +6 % | 15 % |
| B-HM | Ẩm Huyết Hoàn | hút máu | +0,03 | khí huyết +3 % | 0,05 |
| B-KG | Tĩnh Tâm Ngọc | kháng hiệu ứng xấu | +0,06 | Thế tối đa +2 % | 0,10 |
| B-TD | Định Thế Bội | Thế đầu trận | +9 điểm % | phòng ngự +3 % | 15 điểm |
| B-RN | Thiết Thủ Ấn | tỉ lệ thành rèn | +6 điểm % | lĩnh hội +3 % | 10 |
| B-DA | Dược Hương Nang | tỉ lệ thành luyện đan | +6 điểm % | lĩnh hội +3 % | 10 |
| B-LH | Minh Tâm Châu | tốc độ lĩnh hội công pháp | +9 % | khỏi thương nhanh 6 % | 15 % |
| B-KT | Hồi Xuân Ngọc | khỏi thương nhanh hơn | 12 % thời gian | khí huyết +3 % | 20 % |

Bốn món cuối là nhóm **Đời** (ngoài trận), móc vào cùng chỗ với cải mệnh C02, C03, C05, C07 (`182` §3.5): `CTC.pThanh`, `hap_thu.js`, `thuong.js` (hai chỗ sau chưa kiểm). Đeo chúng là bỏ một ô trận, đổi lại phải tốn 1 giờ tinh lực mỗi lần thay (§3.1) [§7 câu 5].

**Món kích đã có** (dòng chính = 0,6 × đỉnh của món bị động cùng chỉ số, hoặc đỉnh riêng ghi trong bảng)

| Món | Dòng chính | Đỉnh | Dòng phụ |
|---|---|---|---|
| Hộ Thể Chung | phòng ngự | +5 % (riêng) | hồi chiêu −10 % / −20 % (dữ liệu sẵn) |
| Phản Chấn Kính | Thế tối đa | +4 % (riêng) | như trên |
| Trấn Hồn Linh | chính xác | +4 % (riêng) | như trên |
| Thúc Phong Phiến | tốc độ | +4 % (riêng) | như trên |
| Thiên Lôi Châu | xuyên giáp | +0,04 (riêng) | như trên |
| Tụ Linh Bình | hồi nội lực | +11 % (riêng) | như trên |

- Đỉnh riêng của món kích ≈ 0,6 × phần D03 × 0,6. Phòng ngự, Thế tối đa, chính xác, tốc độ, xuyên giáp, hồi nội lực chỉ có ở món kích; muốn dồn các chỉ số này thì đeo món kích, mà chỉ được một món kích.
- **Không làm ở bản này** (ghi «Để sau»): tỉ lệ bật lùi (đã có ở cải mệnh B02 và luật vị trí của D01), Chu Thiên, Linh Giác, kình lực, võ ý (gắn với cái mở theo cảnh giới), tinh lực, thức hải, mị lực (phần D03 chỉ 5, không đáng một món).

**Số theo dải, theo màu** (một dòng, ví dụ khí huyết của Huyết Ngọc Bội, đeo đúng dải):

| Màu | Trắng | Xanh | Tím | Vàng | Đỏ |
|---|---|---|---|---|---|
| Phát huy | 0,6 | 0,7 | 0,8 | 0,9 | 1,0 |
| Khí huyết | +7,2 % | +8,4 % | +9,6 % | +10,8 % (+ phụ 3 %) | +12 % (+ phụ 6 %) |

Đỉnh không tăng theo dải: món dải nào cũng cùng thang phần trăm khi đeo đúng dải, vì chỉ số gốc đã lớn theo nấc. Dải chỉ quyết món còn dùng được tới đâu (giảm 0,6 mỗi dải thấp hơn) và nguyên liệu, lò, tư chất cần có.

### 3.4 Đi qua bảng trần chung [theo `182` §3.6]
- Mọi dòng pháp bảo (chính và phụ) cộng thẳng vào **cột D03**, kẹp ở phần D03 trước, rồi cùng D02, D04 kẹp ở **trần chung**, đúng luật 1–5 của `182` §3.6. **Không lập bảng trần khác.**
- Người chơi: tổng sau kẹp vào `TRAN[k]` ở `NV.max` / `NV.chiSo`; hồ sơ và trận cùng đọc một số. Bị động **không** nhân lại trong đấu thủ trận (giống `182` §3.8).
- Binh khí đang cầm **không** tính vào bảng (luật 2 của `182` §3.6); pháp bảo thì tính.
- Hộ thân **không** cộng chỉ số, không vào bảng; nó là một nguồn «cứu gục» riêng (dòng «Cứu gục» của `182` §3.6: mỗi nguồn một lần mỗi trận).
- Một module chung: `TRAN.cong(nguồn, chỉ số, giá trị)` của `182` Đ2. Phiếu nào code trước thì dựng module, phiếu sau dùng lại.

### 3.5 Hộ thân [ND `34` §5, `181` §7 câu 6 (a), `182` §7 câu 5]
- Kích ở **đòn làm gục** trong trận mà bên kia **có ý giết** (trận sinh tử, ám sát, kẻ tà ác hay tàn bạo ghét mình: đúng điều kiện «ra tay độc» của `ket_tran.js`). Săn thú, tỉ thí, đấu tập: không kích, không hao lần dùng.
- Thứ tự theo `181` §3.5 và `182` §3.6: cải mệnh Bất khuất (nếu có, chưa dùng trong trận) xét trước; rồi tới hộ thân. **Mỗi nguồn một lần mỗi trận**, không giới hạn chung [ND D02 câu 5]: người có cả hai thì được cứu tối đa hai lần trong một trận.
- Cứu: còn **x % khí huyết tối đa** theo món (3 / 5 / 8 / 12 / 15 × phát huy màu), vàng thêm 2 điểm %, đỏ thêm 2 điểm % và hồi thêm 10 % Thế (đặt số cho hai dòng «giữ thêm», «hồi thêm» của dữ liệu).
- **Thêm 1 giây không trúng đòn** sau khi cứu (tạm) [Claude, §7 câu 6]: trận 3D nhiều người, đứng dậy với 3–8 % máu thì đòn kế tiếp làm gục lại ngay, món cứu như không. Một giây đủ để dừng trận chọn bỏ trốn, cầu xin (`181` §3.3).
- Mỗi lần kích trừ 1 lần dùng (`so_lan_dung_toi_da` 1–3). **Hết lần thì món vỡ, mất hẳn.** Món đã dùng ít nhất một lần thì **không tháo ra túi** được, chỉ thay bằng món khác (món cũ vỡ): túi đếm theo loại và màu nên không giữ được số lần còn của từng món. Lần còn lưu ở ô (`S.tb.ht.con`).
- NPC cùng luật: `p.ht` (mã, màu, lần còn). Trong `NHO.gt` (tới khi có T0 của `181`): lần đầu máu về 0 ở trận có ý giết, sau Bất khuất, máu về phần giữ của món.

### 3.6 Món kích [Claude]
- **Người chơi** trong trận 3D: một phím riêng (tạm **F**; điện thoại: một nút) dùng món kích đang đeo, có **hồi chiêu riêng** (`34` §5 đề xuất), không chung hồi chiêu với đan. Trong `chien.js` (tới khi gỡ) thì tự dùng theo điều kiện ở bảng dưới, như ngoại vật bây giờ.
- **NPC**: máy trận 3D dùng theo điều kiện ở bảng (thêm vào mức máy của `181` §3.1: máy «khó» chọn đúng lúc hơn); T0 quy ra hệ số sức (§3.7).
- **Tiêu hao**: dữ liệu ghi «tâm lực» cho ba loại. Tâm lực là tinh lực của tháng, ngoài trận; trận không có thanh này. Đổi **tâm lực → Thế** khi dùng trong trận (Thế là thanh trận của `181`), «nội công» giữ là nội lực. Sửa ở dữ liệu món, không đổi luật nào đã chốt (`34` §5 phần này là đề xuất).

| Món | Hiệu ứng (đỏ, cùng dải; × phát huy màu) | Hồi chiêu | Tốn | Máy NPC dùng khi |
|---|---|---|---|---|
| Hộ Thể Chung | khiên hấp thụ 18 % khí huyết tối đa, kéo 5 s | 25 s | 15 % nội lực | máu < 40 % và đang bị đánh |
| Phản Chấn Kính | 4 s phản 35 % sát thương cận chiến nhận được về người đánh | 25 s | 12 % nội lực | ≥ 2 địch trong 3 m hoặc địch đang ra chuỗi |
| Trấn Hồn Linh | địch trong 4 m mất nhịp 1 s, mất 15 % Thế | 30 s | 15 % Thế | ≥ 2 địch trong 4 m |
| Thúc Phong Phiến | cả phe +20 % tốc độ, 6 s | 30 s | 15 % Thế | đầu trận, hoặc khi phe ta chạy |
| Thiên Lôi Châu | một đòn lôi ×4 công, sát thương nguyên tố lôi, trúng một địch trong 8 m | 1 lần mỗi trận (dữ liệu sẵn) | 20 % nội lực, 20 % Thế | địch đầu tiên máu < 50 % hoặc vỡ Thế |
| Tụ Linh Bình | hồi 40 % nội lực, 25 % Thế | 1 lần mỗi trận | không | nội lực < 25 % |

- Số trên là của đỏ đúng dải; món thấp hơn nhân phát huy màu và giảm dải như dòng bị động. Hồi chiêu không đổi theo màu ngoài phần vàng / đỏ có sẵn (−10 % / −20 %).
- Phản đòn, khiên, đòn lôi dùng chỗ tính sát thương và khiên có sẵn của trận (`181` §3.2 giữ khiên của `chien.js`). Đòn lôi không qua phòng ngự thường, có khắc kình theo hệ (chưa kiểm khắc hệ trong trận 3D).

### 3.7 NPC [Claude]

**Lưu gọn:** `p.pb = "R040v.B-KHt"` (mã công thức + chữ màu, theo ô), `p.ht = "R062x1"` (mã, màu, lần còn). 748 NPC ≈ 15 KB trước nén (tạm, như `182` §3.7).

**Có món từ đâu:**
1. **Gán lúc tạo thế giới** và **gán bù khi nạp ván cũ** (giống `182` §3.9): theo nấc, cấp thế lực, độ giàu; tất định theo `RNG.bam(hạt, id, 'pb', ô)`. Tạm: Nội Tức 0–1 món, Thông Mạch 1–2, Hoá Kình trở lên 2–3; màu theo thế lực (tán tu, C4: trắng–xanh; C3: xanh–tím; C2: tím–vàng; C1, C0: tới đỏ, đỏ rất ít). Hộ thân: 25 % NPC từ Ngoại Luyện, 50 % từ Thông Mạch (tạm).
2. **Mua**: tiệm rèn và Trân Bảo Các (§3.8). Hành động `CN` mới `mua_pb`: lợi = yếu tố «mạnh lên trong trận» (xem dưới) tính trên phần **thêm** so với món đang đeo, sau trần; hại = `giu_tien`. Xét khi NPC tới nơi bán và đủ bạc (gắn vào kế hoạch tháng `nhu_cau.js`, chưa kiểm chỗ móc).
3. **Kho thế lực**: người trong thế lực đổi cống hiến lấy pháp bảo theo tầng phân đà và suất mỗi tháng, cùng luật `155` §3.2c (dải 1–2 đủ, dải 3 có hạn, dải 4 chỉ từ nguồn thật, dải 5 không vào kho thường).
4. **Thợ rèn NPC** (`nghe_phu.js`): bậc rèn ≥ dải món thì nhận rèn pháp bảo cho khách (NPC và người chơi), tốn khoáng của kho nút như rèn binh khí. Người chơi đặt rèn thì mang nguyên liệu tới.
5. **Cướp, thừa kế, đấu giá, bí cảnh**: món vàng, đỏ vào `p.bau` khi có, nên `tranh_doat.js`, `ham_vat`, bảng tìm vật, đấu giá đã có tự dùng được. Kết liễu một NPC (`ket_tran.js`) thì **lục soát được cả pháp bảo và hộ thân đang đeo** (thêm vào phần lục soát bạc); trả giá vẫn chỉ đưa món trong túi (`KT.vatQuy`, giữ luật cũ). Chết thì đồ đeo chuyển như túi (`gia_dinh.js:76`).
6. **Bán**: `kiem_bac.js` chỉ bán nguyên liệu có mã chợ. Thêm pháp bảo **trong túi, không đang đeo** vào danh sách bán của `kb_ban` (cùng yếu tố, giá `KTE.gia('phap_bao', …)` × thu mua); món đang đeo và món trong `p.bau` không bán.

**Chọn đeo món nào:** luật, không cân nhắc, vì kết quả rõ và chạy mỗi khi đổi đồ cho cả nghìn NPC (`CLAUDE.md` cho phép luật khi kết quả rõ hoặc vì hiệu năng): xếp món theo hệ số NPC (§6 K7) sau trần, lấy món cao nhất mỗi ô, một món kích; ham võ công, hiếu thắng cộng thêm 20 % cho món công (tấn công, hội tâm, sát thương chuẩn, Thiên Lôi, Trấn Hồn), nhút nhát, đa nghi cho món giữ mình (khí huyết, né, kháng, Hộ Thể, Phản Chấn). Thợ có nghề rèn / đan được tính cả món nhóm Đời.

**Yếu tố «mạnh lên trong trận»:** `182` §3.7 đề xuất `cm_tran` cho cải mệnh. Đề nghị **dùng chung một yếu tố** cho D02, D03, D04, đặt tên trung tính (ví dụ `manh_tran`), thay vì mỗi phiếu một yếu tố. Ghi ở §4 để `182` sửa tên khi chốt.

**Trận giữa NPC:** tới khi có T0 (`181` §3.6), `PB.hs(p)` = tích hệ số NPC của các món đang đeo (sau trần, đo theo §6 K7) nhân vào `XH.sm` và hai công thức sức riêng, **cùng một chỗ** với `CM.hs` của `182` §3.8 (một hàm `TRAN.hsNpc(p)` gom cả hai, khỏi nhân trùng). Món kích quy ra hệ số trung bình theo đo. Khi có T0 thì đấu thủ NPC đọc thẳng dòng và món kích, bỏ hệ số.

### 3.8 Nguồn cho người chơi [Claude]

| Nguồn | Có gì | Ghi chú |
|---|---|---|
| Tự rèn | công thức dải 2 mua ở tiệm rèn (như nay); dải 3+ học ở thế lực, thầy, cơ duyên theo `100` §1 (đạo môn, cơ quan giữ pháp bảo; đan dược giữ hộ mệnh) | màu theo luật rèn có sẵn |
| Tiệm rèn | thành phẩm dải 1–2 màu trắng, xanh, theo tầm hàng của khu | thêm vào `CTC.hangVk`, cùng trần dải |
| Trân Bảo Các | thành phẩm tới dải 3, tối đa tím (`36` §2.1: các thường tối đa phẩm tím) | |
| Kho thế lực | đổi cống hiến, theo tầng, có suất (§3.7 mục 3) | người chơi trong thế lực, cùng luật NPC |
| Thợ rèn NPC | rèn thuê khi mang nguyên liệu (§3.7 mục 4) | màu theo bậc của thợ |
| Đấu giá, bảng tìm vật | vàng, đỏ | `bang_huyen.js` |
| Bí cảnh, cơ duyên, săn trùm | vàng, đỏ, dải 4–5 | thêm vào bảng rớt (chưa kiểm cách bí cảnh chọn vật) |
| Lục soát, nhận giá | món NPC đang đeo khi kết liễu (§3.7 mục 5) | thù như luật kết liễu đang có |

- 52 công thức bị động mới cần nguyên liệu: lấy từ nhóm **nguyên liệu chưa công thức nào dùng** (`35` §4 và `155` §3.6: tinh thạch nguyên tố, thảo dược nguyên tố, bộ phận thú phụ), chọn bằng script để mỗi món có nguồn trên bản đồ (`155` §3.1). Dòng chảy theo `155` §3.2: điểm → khai → kho → lò → chợ / cống hiến.
- **Tất định khi rèn:** `CTC.lam` đang lấy `rnd()` một chuỗi, nên lưu trước, nạp lại rồi làm một việc khác có số ngẫu nhiên thì rèn ra màu khác. Đổi sang `RNG.bam(hạt ván, tháng, công thức, số mẻ đã rèn)` cho cả rèn và luyện (theo luật §0 phiếu; vũ khí, đan cũng đổi theo).

### 3.9 Màn hình [Claude]
- **Túi / Trang bị:** thêm hàng ô pháp bảo (1–3, ô chưa mở hiện khoá kèm «mở ở Thông Mạch») và ô hộ thân (lần còn: ●●○).
- **Màn so sánh** khi bấm một món trong túi: hai cột «đang đeo» và «món này»; mỗi dòng ghi giá trị **sau giảm dải và sau trần**, kèm ±: «khí huyết +10,8 % → +12 % (+1,2)»; dòng bị trần cắt ghi «vượt trần, chỉ thêm 2 %»; món kích ghi hồi chiêu, tốn gì; ghi «đã có món kích: đeo món này sẽ thay Phản Chấn Kính» khi đổi món kích. Nút **Đeo (1 giờ tinh lực)**.
- **Hồ sơ → Chỉ số:** mỗi chỉ số «đã cộng / trần» và phần của từng hệ (`182` §3.10 mục 3).
- **Chuẩn bị trận:** mục «Pháp bảo» liệt kê món đang đeo, phím kích; mục «Hộ thân» thay dòng «Chưa có vật hộ thân».
- **Trận:** biểu tượng món kích kèm vòng hồi chiêu; dòng nhịp «Hộ Mệnh Ngọc Bội vỡ một lần, X gượng đứng dậy».
- **Thẻ NPC:** món đang đeo hiện khi đủ quen (`biet.js`) hoặc sau khi đã giao đấu, như cải mệnh (`182` §3.10 mục 4); món kích lộ ngay khi NPC dùng nó trong trận.
- **Chữ:** mã khoá (`166` §3.8): `pb.<ma>.ten`, `pb.<ma>.mo_ta`, `pb.so_sanh.*`, `tran.pb.kich`, `tran.ht.cuu`.

### 3.10 Dữ liệu cần thêm
- `the_gioi/du_lieu/phap_bao.json`: mỗi loại món: mã, cờ bị động / kích, dòng chính (chỉ số trong bảng trần `182`, đỉnh), dòng phụ, nhóm (trận / Đời), kiểu công / giữ mình cho NPC, hệ số NPC (đo), với món kích thêm hiệu ứng, hồi chiêu, tốn, điều kiện máy dùng; bảng mở ô theo đại cảnh giới; số hộ thân (giữ máu, thêm theo màu, giây không trúng đòn).
- `the_gioi/du_lieu/cong_thuc_phap_bao.json`: 52 công thức bị động mới, sinh bằng script mới (theo kiểu `x13`, không sửa `cong_thuc.json` đã duyệt); `x01` gộp vào `DATA_HE.cong_thuc`. Sửa `tieu_hao` của 24 món kích (tâm lực → Thế) trong `phap_bao.json`, không sửa `cong_thuc.json`.
- `S.tb.pb = [{ ten, mau } | null, …]`, `S.tb.ht = { ten, mau, con } | null`; `p.pb`, `p.ht` (§3.7). Giữ phiên bản lưu `v:1`, thêm trường lúc nạp.
- `khung.json`: các khoá chữ ở §3.9.

### 3.11 Để sau
- Giáp, áo (tổng hợp `B` dòng 157 «giáp / pháp bảo [MỞ]»): đề xuất không làm giáp; phòng ngự đã có ở Hộ Thể Chung và dòng phụ.
- Món tăng bật lùi, Chu Thiên, Linh Giác, kình lực, võ ý, tinh lực, thức hải, mị lực.
- Nâng màu pháp bảo: chỉ rèn mới (`34` §7b đề xuất), không có trùng luyện.
- Duyệt và xuất 17 biến thể pháp bảo từ vật rớt yêu thú (`cong_thuc_them_yeu_thu.json`).
- Pháp bảo bộ (đeo đủ ba món một bộ thì có thêm), dòng phụ gieo ngẫu nhiên (nếu §7 câu 4 chọn b).

## 4. Đụng gì với luật đã chốt

| Luật | Nguồn | Đụng thế nào | Cách xử |
|---|---|---|---|
| 4 ô ngoại vật chứa đan hoặc pháp bảo; tối đa 1 pháp bảo | `34` §5 [chốt 4 ô], §2.4 [đề xuất 1 pháp bảo] | Pháp bảo ra ô riêng | 4 ô ngoại vật giữ nguyên (cho đan); phần «1 pháp bảo» là đề xuất, đổi thành ô riêng + tối đa 1 món kích. **Đưa lên §7 câu 1** vì `34` §5 ghi pháp bảo nằm trong ô ngoại vật |
| Pháp bảo trong ô ngoại vật | `34` §7 câu 5 [chốt 2026-11-20], `39` §1 | Như trên | Như trên; §7 câu 1 |
| Ô hộ thân riêng, 1 lần mỗi trận, giới hạn tổng lần | `34` §5 [chốt] | Khớp | §3.5 |
| Hộ thân chỉ kích khi bên kia có ý giết | `181` §7 câu 6 (a) [ND] | Khớp | §3.5 |
| Cứu gục mỗi nguồn một lần, không giới hạn chung; Bất khuất trước | `182` §7 câu 5 [ND] | Khớp | §3.5 |
| Bảng trần chung D02–D04 | `182` §3.6 | Khớp; dùng cột D03 «gợi ý» làm phần tối đa | §3.4. Cột D03 của `182` ghi là gợi ý: chốt cùng lúc với đặc tả này |
| Một yếu tố `CN` mới cho «mạnh lên trong trận» | `182` §3.7 (`cm_tran`, đề xuất) | D03 cũng cần | Dùng chung một yếu tố cho D02–D04 (§3.7) |
| Màu 0,6–1,0; vàng, đỏ có công dụng bổ sung | `34` §4.1 [chốt] | Khớp | Dòng phụ định theo base (§3.2) |
| Pháp bảo tốn nội công, tâm lực, có hồi chiêu riêng | `34` §5 [đề xuất] | Trận không có tâm lực | Tâm lực → Thế (§3.6) |
| Rèn đúc làm cả vũ khí và pháp bảo, một tư chất | `34` §2, §2.4 [chốt] | Khớp | — |
| Trang bị không độ bền | `34` §2.3 [chốt cho vũ khí]; `B` dòng 157 | Hộ thân có số lần dùng (đã chốt), pháp bảo thường không mòn | Pháp bảo không mòn. (Ghi thêm: binh khí NPC `p.vk.ben` đang có mòn, `nghe_phu.js`, lệch với chốt «không độ bền» của người chơi; ngoài phiếu, để S-phiếu soát) |
| Không đổi gì trong trận | `181` §7 câu 3 [ND] | Đổi pháp bảo | Chỉ ngoài trận (§3.1) |
| Vật trong trận dùng phím số | `181` §3.2 | Món kích cần một phím | Phím riêng F (§3.6), không chiếm phím số |
| Mọi việc tốn tinh lực, thời gian theo tháng | §0 phiếu [ND] | Đeo đồ | 1 giờ tinh lực (§3.1); rèn theo `thoi_gian_gio` như nay. Bản làng (`thon.html`, tính theo ngày, `183` chốt) chưa có pháp bảo; phiếu này viết cho bản map lớn |
| Kết quả tất định theo hạt | §0 phiếu [ND] | Rèn dùng `rnd()` chuỗi | Đổi sang băm (§3.8) |
| NPC chọn qua `CN`, không cổng cứng | `CLAUDE.md` [ND] | Chọn đeo món nào dùng luật | Kết quả rõ + hiệu năng, ghi lý do (§3.7); mua, bán vẫn qua `CN` |
| Kết liễu lục soát phần lớn bạc | `ket_tran.js` | Thêm lấy đồ đang đeo | Thêm, không bỏ phần bạc (§3.7 mục 5) |
| Chênh cảnh giới quyết nhiều | `105` §0.10, `181` §3.6 | Pháp bảo làm mờ chênh nấc | Ba món đỏ khác chỉ số ≈ +9–12 % mỗi chỉ số, kẹp trần; đo ở §6 K8 |
| Công thức đã duyệt không sửa | `TODO.md` 2026-11-20, `x13` | Thêm 52 công thức | File riêng, `x01` gộp (§3.10) |
| Cơ chế phù đã xoá | `39` §1 [chốt] | Tên món mới | Không dùng chữ «phù» (§3.3) |

## 5. Chia đợt code

Mỗi đợt kiểm được, commit riêng; kèm sửa `CO-CHE-GAME.md` (mục 4, 6) cùng commit, test case ở `test_case/che_tac.md` (mới) hoặc `chien_dau.md`, mục ở `CAN-TEST-TU-DUET.md` nếu làm trên Duet. Cỡ tính bằng ngày PC, chỉ để so.

| Đợt | Làm | Cần trước | Kiểm được khi | Cỡ |
|---|---|---|---|---|
| P1 | `phap_bao.json`; script sinh 52 công thức (`cong_thuc_phap_bao.json`), `x01` gộp; rèn và luyện đổi sang băm | — | K1 | 1 |
| P2 | Ô pháp bảo, ô hộ thân trong `S.tb`, mở theo `MK.BANG`; đeo / tháo, 1 giờ tinh lực; module trần `TRAN` (nếu `182` Đ2 chưa làm); dòng bị động vào `NV.max` / `NV.chiSo`; màn so sánh; Hồ sơ trần | — | K2, K3, K4 | 2,5 |
| P3 | Hộ thân trong trận đang chạy (`chien.js`): thêm cờ ý giết vào `CHIEN.danh`, thứ tự cứu với Bất khuất, giây không trúng đòn, trừ lần, vỡ | `181` Đ5 nếu đã có trận 3D; không thì làm trên `chien.js` | K5 | 1 |
| P4 | Món kích: phím F trong trận 3D, máy NPC dùng theo điều kiện; tạm trong `chien.js` tự dùng | `181` Đ3 | K6 | 2 |
| P5 | NPC: `p.pb`, `p.ht`, gán lúc tạo thế giới và nạp; luật đeo; `CN` `mua_pb`; kho thế lực; lục soát; thợ rèn rèn pháp bảo; `TRAN.hsNpc` vào `XH.sm` và hai công thức sức; hộ thân trong `NHO.gt` | P2; `182` Đ4 (cùng `TRAN.hsNpc`) | K7 (đo), K9, K10 | 2,5 |
| P6 | Nguồn người chơi: tiệm rèn, Trân Bảo Các bán thành phẩm; công thức dải 3+ ở thế lực; đấu giá, bí cảnh, cơ duyên rớt món | P2 | K11 | 1,5 |
| P7 | Đo hệ số NPC và cân đỉnh (chạy trên PC, trên bộ máy trận của `181`) | P4, P5; `181` Đ1 | K7, K8 | 1 |
| | | | **Tổng** | **≈ 11,5** |

P1, P2, P6 làm được ngay, không chờ D01. P3, P4 theo trận nào đang chạy lúc đó. P7 cần máy đấu máy của `181` Đ1.

## 6. Đo và ca kiểm

| # | Điều kiện đạt |
|---|---|
| K1 | Lưu ngay trước khi rèn, nạp lại, làm một việc khác có số ngẫu nhiên rồi rèn: cùng thành / bại, cùng màu. 52 công thức mới đều có nguyên liệu tham chiếu đúng, mỗi nguyên liệu có nguồn trên bản đồ (script báo 0 lỗi). |
| K2 | Đeo Huyết Ngọc Bội đỏ đúng dải: Hồ sơ và trận cùng thấy khí huyết +12 %, không +24 %. Tháo ra thì về như cũ. Đeo món dải 2 ở Hoá Kình: +12 × 0,36 ≈ +4,3 %. |
| K3 | Trần: hai Huyết Ngọc Bội đỏ đúng dải (12 + 12 = 24 %) chỉ cộng 20 % (phần D03), màn so sánh báo «vượt trần, chỉ thêm 8 %». Cộng thêm cải mệnh A01 vẫn không quá trần chung 45 %. |
| K4 | Chỉ một món kích: đeo món kích thứ hai thì màn so sánh báo thay món cũ. Đổi đồ trong trận, trong bảng dừng: không có nút. Đeo món tốn đúng 1 giờ tinh lực; thiếu tinh lực thì không đeo được. Ô chưa mở không đeo được. |
| K5 | Hộ thân: trận sinh tử, đòn làm gục → đứng dậy với đúng phần máu, 1 s không trúng đòn, lần còn −1; cùng trận gục lần nữa thì không cứu lại. Có cả Bất khuất: Bất khuất cứu trước, hộ thân cứu lần sau. Săn thú, tỉ thí: không kích, lần còn giữ nguyên. Hết lần: món vỡ, ô trống. Món đã dùng không tháo ra túi được. |
| K6 | Mỗi món kích chạy đúng hiệu ứng, hồi chiêu, tốn đúng thanh; Thiên Lôi, Tụ Linh chỉ một lần mỗi trận; NPC dùng đúng điều kiện ở §3.6 trong 20 trận máy đấu máy. |
| K7 | Hệ số NPC (đo, không đặt tay, cách của `182` §6 mục 4): mỗi món, mỗi màu trắng và đỏ, 400 trận giữa hai đấu thủ giống nhau ở nấc 8, 12, 16, một bên đeo món → tỉ lệ thắng `w`; tìm `k` để bên kia nhân mọi chỉ số ×`k` cũng thắng `w`. **Đạt** khi món bị động đỏ có `w` 55–65 %, trắng 52–58 %; món kích đỏ 56–66 %; nhóm Đời ~50 %. |
| K8 | Ba món đỏ khác chỉ số đúng dải, cùng nấc: thắng 75–90 % (tạm) trước người không đeo; kém một tiểu nấc mà đeo đủ: thắng 25–45 % trước người hơn một tiểu nấc không đeo. Kém một đại cảnh giới: dưới 5 %. Đo lại khi `181` đổi độ chênh. |
| K9 | NPC sau 36 tháng (561 NPC rải đều): tỉ lệ NPC có ít nhất một món theo đại cảnh giới gần bảng §3.7 (±10 điểm); món đỏ < 3 % số món; không ngân khố thế lực nào âm vì đổi pháp bảo; ham võ công chọn món công nhiều hơn nhút nhát ít nhất 1,5 lần. `DOL.chay([12,31,40,5],{thang:12})` đạt khi bật pháp bảo. |
| K10 | Nạp bản lưu `v:1` hiện có: `S.tb.pb` rỗng, không lỗi; NPC được gán bù, nạp hai lần ra giống hệt. Kết liễu NPC đeo món: món vào túi người chơi, thù như cũ. |
| K11 | Tiệm rèn khu T4 bán đúng dải 1–2 trắng, xanh; Trân Bảo Các không bán quá tím; công thức dải 3 không mua được ở chợ. |
| K12 | Bot `index.html?bot=7&kieu=khon&ngay=60&buoc=1200&tre=1`: `window.BOT_KQ.loi` rỗng; `node tools/test/kiem_co_che.js` đạt. |

## 7. Câu cần người dùng quyết

1. **Pháp bảo nằm ở đâu?** (`34` ghi pháp bảo nằm trong 4 ô ngoại vật, đề xuất tối đa 1 món)
   - (a) **Ô pháp bảo riêng** (1 → 3 ô theo cảnh giới), 4 ô ngoại vật để cho đan, tối đa 1 món kích. **Đề xuất**: đúng ý «tự do phối» nhiều món chỉ số, mà không bắt bỏ đan.
   - (b) Giữ `34`: chung 4 ô ngoại vật, tối đa 1 pháp bảo. Gọn nhất, nhưng gần như không còn gì để phối.
   - (c) Chung 4 ô ngoại vật, không giới hạn số pháp bảo: phối được, nhưng mỗi món đổi lấy một ô đan.
2. **Ô pháp bảo mở từ đâu?**
   - (a) **Nội Tức 1, Thông Mạch 2, Hoá Kình 3.** **Đề xuất**: món thấp nhất trong dữ liệu dùng từ nấc 5; giờ đầu đỡ ngợp (D06).
   - (b) Ngoại Luyện 1 ô, thêm 13 món dải 1 (thêm 13 công thức).
   - (c) Đủ 3 ô ngay khi có món đầu.
3. **Món kích được đeo mấy món?**
   - (a) **Tối đa 1.** **Đề xuất**: giữ ý «một hiệu ứng lớn» của `34` §2.4; dễ cân, dễ đọc trong trận 3D.
   - (b) Không giới hạn, mỗi món một hồi chiêu: trận nhiều nút bấm hơn, NPC cao cấp đeo ba món kích sẽ rất khó đánh.
   - (c) Bỏ kích, mọi pháp bảo chỉ bị động: 24 món đã có đổi thành món bị động.
4. **Dòng của món cố định hay gieo khi rèn?**
   - (a) **Cố định theo loại món**, màu chỉ đổi độ lớn, vàng / đỏ thêm dòng phụ định sẵn. **Đề xuất**: khớp `34` §4.1 đã chốt, không có chuyện rèn đi rèn lại để cầu dòng tốt, NPC lưu gọn.
   - (b) Dòng phụ gieo ngẫu nhiên khi rèn (kiểu game cày đồ): đa dạng hơn, nhưng thêm một hệ, khó cân và tốn bộ nhớ NPC.
5. **Pháp bảo có dòng ngoài trận (tỉ lệ rèn, luyện đan, lĩnh hội, khỏi thương) không?**
   - (a) **Có**, 4 món nhóm Đời chung ô với món trận; thay món tốn 1 giờ tinh lực. **Đề xuất**: cho người theo nghề một lựa chọn thật, đổi lại bớt sức trận.
   - (b) Không, pháp bảo chỉ cho trận; nghề chỉ tăng bằng tư chất và cải mệnh.
6. **Hộ thân cứu xong thì sao?** (dữ liệu chỉ giữ 3–15 % máu)
   - (a) **Đứng dậy với phần máu của món, thêm 1 giây không trúng đòn.** **Đề xuất**: trong trận 3D nhiều người, không có giây đó thì đòn kế tiếp làm gục lại ngay, món cứu như không.
   - (b) Chỉ giữ máu như dữ liệu, không thêm gì.
   - (c) Nâng phần máu giữ lên 10–30 % thay cho giây không trúng đòn.

## 8. Phản biện

(để trống, xem §3 của `CAN-VIET-DAC-TA.md`)
