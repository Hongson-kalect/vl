# 184 — Pháp bảo và ô trang bị (đặc tả, phiếu D03, 2026-12-23)

> **Trạng thái: bản 1 đã qua hai vòng phản biện (§8), chờ người dùng quyết §7.** Phiếu D03 (`CAN-VIET-DAC-TA.md`). Viết trên Claude Duet, không chạy được game; mọi số **tạm**.
> Nhãn: **[ND]** người dùng đã nói hoặc chốt · **[Claude]** đề xuất, được sửa hoặc bác · **[Mã]** đã mở mã kiểm ngày 2026-12-23 (main `d9f167b`) · «chưa kiểm» = chưa mở mã ra xem.
> Dựa vào hai đặc tả chưa gộp vào main: **`181` chiến đấu** (nhánh `duet/D01`, bản `6fdd1f4`: trận 3D đánh tay, nhiều người, §3.5 thứ tự cứu gục) và **`182` phá quan, cải mệnh** (nhánh `duet/D02`, bản `fef1fa8`: §3.6 bảng «tổng cộng thêm» có trần chung D02, D03, D04). Hai bản đó đổi thì chỗ nào trỏ về chúng phải soát lại.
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
- **Đeo, tháo** chỉ ngoài trận (dừng trận không đổi gì được, `181` §3.3 [ND]). Đeo một món mới tốn **1 giờ tinh lực** («nhận chủ», tạm; một tháng có 24 giờ, `thang.js:12`) theo luật «mọi việc tốn tinh lực» [ND]. Tháo miễn: chỉ là cất đi, và phí đã tính ở lần đeo kế. Nhờ vậy không đổi qua lại vô tội vạ giữa món rèn và món đánh (§3.3 nhóm Đời). Mẻ rèn dài (Chân: 24 giờ, cả tháng) thì phải đeo Thiết Thủ Ấn từ tháng trước. NPC đổi đồ **miễn tinh lực**: NPC tính theo lượt việc (8 việc mỗi tháng, `thang.js:22`), 1 giờ chỉ bằng một phần ba việc, không quy ra được; đổi đồ đi kèm việc đã tốn lượt (mua, nhận, lục soát).
- Một món đeo một ô. Đeo hai món **cùng dòng chính** (hai Huyết Ngọc Bội, hay Huyết Ngọc Bội với một món khác có dòng chính khí huyết) thì **món có dòng chính lớn nhất tính đủ, các món sau tính một nửa** dòng chính (tạm), không phụ thuộc thứ tự ô; dòng phụ tính đủ. Dòng âm (Hổ Phách Hoàn) cũng nhân màu, giảm dải và theo luật nửa như dòng dương của nó. Rồi mọi thứ qua trần (§3.4). Luật này cần vì món tím trở xuống (lò cấp 1 trần tím, `che_tac.js:17`) dồn hai món vẫn chưa chạm trần.
- Món dải cao hơn cảnh giới: chưa đeo được tới nấc `nac_tu` của món, như binh khí.

### 3.2 Hai loại pháp bảo [Claude]

| Loại | Gồm | Dòng bị động | Kích |
|---|---|---|---|
| **Bị động** | 13 món mới × dải 2–5 = 52 công thức (§3.3) | một dòng chính, giá trị đầy (1 món có đổi chác, 3 món có dòng chính theo thao tác trận) | không |
| **Kích** | 24 món đã có (6 loại × 4 dải) | một dòng chính nhỏ, đỉnh riêng = 0,6 × 0,6 × phần D03 | một hiệu ứng lớn có hồi chiêu (§3.6) |

- Mã loại món dùng tiền tố `PB-` để khỏi lẫn với cải mệnh loại B của `182` (`B01`…).
- Dòng chính **cố định theo loại món** (công thức), không gieo ngẫu nhiên khi rèn [§7 câu 4]. Màu chỉ đổi độ lớn: giá trị = **đỉnh** × phát huy màu (trắng 0,6 … đỏ 1,0, `34` §4.1 chốt).
- **Vàng, đỏ có thêm công dụng bổ sung** (`34` §4.1 chốt: một hiệu ứng phụ nhỏ, định riêng cho từng base): mỗi loại món có một **dòng phụ** định sẵn; vàng được dòng phụ ở nửa giá trị, đỏ đủ giá trị. Món kích giữ thêm phần vàng / đỏ có sẵn trong dữ liệu (hồi chiêu −10 % / −20 %), trừ Thiên Lôi Châu và Tụ Linh Bình (một lần mỗi trận nên hồi chiêu không có nghĩa): vàng / đỏ của hai món này đổi ở §3.6.
- **Giảm theo dải:** hiệu lực mọi dòng × `0,6^(dải cảnh giới − dải món)` khi món thấp dải hơn người đeo, như binh khí (`CTC.CF.vkDaiThap`). Món Sơ (dải 2) đỏ đeo ở Hoá Kình (dải 4) còn 0,36. Nhờ vậy món cũ không dùng mãi.
- Bị động và kích chỉ là cờ trong dữ liệu; không có loại thứ ba.

### 3.3 Danh mục dòng [Claude]

**Cách đặt đỉnh:** đỉnh (đỏ, cùng dải) ≈ **0,6 lần phần tối đa của D03** trong bảng trần `182` §3.6. Dồn hai món cùng dòng chính chỉ được 1,5 lần một món (luật nửa ở §3.1), ba món khác chỉ số thì được đủ. Muốn mạnh thì phối, không dồn.

**Món bị động mới** (tên tạm, theo chất võ giả: ngọc bội, hoàn, châu, đai; không dùng chữ «phù» vì cơ chế phù đã xoá, `39` §1)

| Mã | Tên (Sơ → Chân) | Dòng chính | Đỉnh | Dòng phụ (vàng nửa, đỏ đủ) | Phần D03 trong `182` §3.6 |
|---|---|---|---|---|---|
| PB-KH | Huyết Ngọc Bội | khí huyết tối đa | +12 % | khỏi thương nhanh 6 % | 20 % |
| PB-CO | Hổ Phách Hoàn | tấn công, **kèm khí huyết −5 %** (đổi chác; dòng âm không vào trần, không bị cắt) | +12 % | hội tâm +3 % | 15 % |
| PB-HT | Ưng Nhãn Châu | **sau mỗi lần đỡ trúng một đòn: đòn kế tiếp trong 2 s chắc chí mạng**, hồi 4 s ÷ phát huy màu (trắng 6,7 s, đỏ 4 s) | — | hội tâm +3 % | 15 % (dòng phụ) |
| PB-NE | Lưu Vân Đai | **sau mỗi lần né (phím né) khỏi một đòn: tốc độ +10 % × phát huy trong 1,5 s**, không chồng | — | né tránh +3 % (cộng sau phần né từ tốc độ, như `182` A06) | 12 % (dòng phụ) |
| PB-CH | Đoạn Cương Thạch | sát thương chuẩn | 0,06 phần | xuyên giáp +0,02 | 0,10 |
| PB-NL | Khí Hải Ngọc | nội lực tối đa | +9 % | hồi nội lực +6 % | 15 % |
| PB-HM | Ẩm Huyết Hoàn | hút máu | +0,03 | khí huyết +3 % | 0,05 |
| PB-KG | Tĩnh Tâm Ngọc | kháng hiệu ứng xấu +0,04; **đang bị từ 2 địch trở lên vây trong 3 m: kháng thêm +0,04** | +0,04 (+0,04) | Thế tối đa +2 % | 0,10 |
| PB-TD | Định Thế Bội | Thế đầu trận | +9 điểm % | phòng ngự +3 % | 15 điểm |
| PB-RN | Thiết Thủ Ấn | tỉ lệ thành rèn | +6 điểm % | lĩnh hội +3 % | 10 |
| PB-DA | Dược Hương Nang | tỉ lệ thành luyện đan | +6 điểm % | lĩnh hội +3 % | 10 |
| PB-LH | Minh Tâm Châu | tốc độ lĩnh hội công pháp | +9 % | khỏi thương nhanh 6 % | 15 % |
| PB-KT | Hồi Xuân Ngọc | khỏi thương nhanh hơn | 12 % thời gian | khí huyết +3 % | 20 % |

- Bốn món PB-CO, PB-HT, PB-NE, PB-KG không chỉ là «+x %»: một món đổi chác, ba món có **dòng chính** gắn với thao tác có thật của trận 3D (đỡ, né bằng phím né, bị vây; `181` §3.2 lõi «đỡ tụt Thế», bản thử `dau_tay.js:206–214`). Gạt đang tắt trong bản thử (`dau_tay.js:11`) và lướt không né được đòn (`dau_tay.js:216`), nên không dùng hai thao tác đó. Điều kiện nằm ở dòng chính nên có từ màu trắng, độ lớn theo phát huy màu. Người hay đỡ đeo Ưng Nhãn, người hay né đeo Lưu Vân, người hay bị vây đeo Tĩnh Tâm.
- **Phần điều kiện không vào bảng trần** (`182` §3.6 luật 2: điều kiện trong trận không tính), vì nó không nằm trong chỉ số tĩnh. Trần của nó là chính số trong bảng, cộng luật nửa khi đeo hai món cùng loại; hiệu ứng điều kiện cùng loại không chồng. Trong `chien.js` (tới khi gỡ) ba dòng điều kiện không có tác dụng.
- Còn lại 5 món bị động trận trùng chỉ số với cải mệnh loại A, B và 4 món Đời trùng loại C (`182` §3.5); điều này cố ý, để người chơi bù chỗ thẻ cải mệnh không ra.
- Đỉnh của Hổ Phách Hoàn (12) cao hơn quy tắc 0,6 × phần D03 (9) để bù phần khí huyết bị trừ.

Bốn món cuối là nhóm **Đời** (ngoài trận), móc vào cùng chỗ với cải mệnh C02, C03, C05, C07 (`182` §3.5): `CTC.pThanh`, `hap_thu.js`, `thuong.js` (hai chỗ sau chưa kiểm). Đeo chúng là bỏ một ô trận, đổi lại phải tốn 1 giờ tinh lực mỗi lần thay (§3.1) [§7 câu 5].

**Món kích đã có** (dòng chính nhỏ, đỉnh riêng ≈ 0,6 × 0,6 × phần D03)

| Món | Dòng chính | Đỉnh | Dòng phụ |
|---|---|---|---|
| Hộ Thể Chung | phòng ngự | +5 % (riêng) | hồi chiêu −10 % / −20 % (dữ liệu sẵn) |
| Phản Chấn Kính | Thế tối đa | +4 % (riêng) | như trên |
| Trấn Hồn Linh | chính xác | +4 % (riêng) | như trên |
| Thúc Phong Phiến | tốc độ | +4 % (riêng) | như trên |
| Thiên Lôi Châu | xuyên giáp | +0,04 (riêng) | đòn lôi +10 % / +20 % sát thương (§3.6) |
| Tụ Linh Bình | hồi nội lực | +11 % (riêng) | hồi thêm 5 % / 10 % Thế (§3.6) |

- Đỉnh riêng của món kích ≈ 0,6 × 0,6 × phần D03. Phòng ngự, Thế tối đa, chính xác, tốc độ, xuyên giáp, hồi nội lực chỉ là **dòng chính** ở món kích; ở món bị động chúng chỉ có trong dòng phụ, nhỏ hơn.
- **Không làm ở bản này** (ghi «Để sau»): tỉ lệ bật lùi (đã có ở cải mệnh B02 và luật vị trí của D01), Chu Thiên, Linh Giác, kình lực, võ ý (gắn với cái mở theo cảnh giới), tinh lực, thức hải, mị lực (phần D03 chỉ 5, không đáng một món).

**Số theo dải, theo màu** (ví dụ khí huyết của Huyết Ngọc Bội, đeo đúng dải):

| Màu | Trắng | Xanh | Tím | Vàng | Đỏ |
|---|---|---|---|---|---|
| Phát huy | 0,6 | 0,7 | 0,8 | 0,9 | 1,0 |
| Khí huyết | +7,2 % | +8,4 % | +9,6 % | +10,8 % (+ phụ 3 %) | +12 % (+ phụ 6 %) |

Đỉnh không tăng theo dải: món dải nào cũng cùng thang phần trăm khi đeo đúng dải, vì chỉ số gốc đã lớn theo nấc. Dải chỉ quyết món còn dùng được tới đâu (giảm 0,6 mỗi dải thấp hơn) và nguyên liệu, lò, tư chất cần có.

### 3.4 Đi qua bảng trần chung [theo `182` §3.6]
- Mọi dòng dương của pháp bảo (chính và phụ, sau luật nửa của món thứ hai ở §3.1) cộng thẳng vào **cột D03**, kẹp ở phần D03 trước, rồi cùng D02, D04 kẹp ở **trần chung**, đúng luật 1–5 của `182` §3.6. **Không lập bảng trần khác.**
- Người chơi: tổng sau kẹp vào **ba chỗ**, theo kiểu chỉ số (`nv.js:12` danh sách `CS`, `nv.js:35`, `nv.js:47–51`):
  1. **Chỉ số nhân** có gốc khác 0 trong `NV` (khí huyết, tấn công, phòng ngự, tốc độ, chính xác, hội tâm, nội lực): vào `TRAN[k]` trong `(1 + cộng công pháp + S.pv[k] + TRAN[k])` như `182` §3.6 luật 3.
  2. **Chỉ số cộng điểm** (né tránh, hút máu, xuyên giáp, sát thương chuẩn, kháng hiệu ứng xấu, Thế đầu trận): cộng thẳng **sau** bước dẫn xuất của `NV.chiSo` (như né, `nv.js:51`); hiện `nv.js:51` ghi đè `xuyen_giap`, `hut_mau` bằng phần của công pháp nên phải đổi thành cộng. Sát thương chuẩn, kháng, Thế đầu chưa có trong `NV`: thêm vào bảng chỉ số của `NV` để hồ sơ hiện được, trận đọc từ đó (kháng hiện tính ở `chien.js:264`).
  3. **Chỉ số trận khác** (Thế tối đa, hồi nội lực) móc ở chỗ trận tính (`chien.js:208` cho Thế; hồi nội lực ở vòng hồi của trận) và hiện ở hồ sơ từ cùng hàm; **dòng Đời** móc ở `CTC.pThanh`, `hap_thu.js`, `thuong.js` như cải mệnh C02, C03, C05, C07.
  Báo `182` sửa luật 3 theo ba nhóm này cùng lúc (§4). Bị động **không** nhân lại trong đấu thủ trận (giống `182` §3.8).
- Binh khí đang cầm **không** tính vào bảng (luật 2 của `182` §3.6); pháp bảo thì tính.
- Hộ thân **không** cộng chỉ số, không vào bảng; nó là một nguồn «cứu gục» riêng (dòng «Cứu gục» của `182` §3.6: mỗi nguồn một lần mỗi trận).
- Một module chung: `TRAN.cong(nguồn, chỉ số, giá trị)` của `182` Đ2. Phiếu nào code trước thì dựng module, phiếu sau dùng lại.

### 3.5 Hộ thân [ND `34` §5, `181` §7 câu 6 (a), `182` §7 câu 5]
- Kích ở **đòn làm gục** trong trận mà bên kia **có ý giết** (trận sinh tử, ám sát, kẻ tà ác hay tàn bạo ghét mình: đúng điều kiện «ra tay độc» của `ket_tran.js`). Săn thú, tỉ thí, đấu tập: không kích, không hao lần dùng.
- Kể cả **phía người chơi**: NPC chỉ cần hộ thân khi người chơi có ý giết, mà người chơi chỉ quyết kết liễu sau trận (`ket_tran.js:40–68`), nên nếu không định nghĩa thì hộ thân NPC gần như không bao giờ kích khi đánh người chơi, còn người chơi luôn lục soát được món còn nguyên. Đề xuất và lựa chọn ở **§7 câu 7**.
- Thứ tự theo `182` §3.6 đoạn «Cứu gục» và `182` §7 câu 5 [ND]: cải mệnh Bất khuất (nếu có, chưa dùng trong trận) xét trước; rồi tới hộ thân. **Mỗi nguồn một lần mỗi trận**, không giới hạn chung: người có cả hai thì được cứu tối đa hai lần trong một trận, lần gục thứ ba thì gục thật. (`181` §3.5 bước 4 và ô «Cứu gục» trong bảng của `182` §3.6 còn ghi «một lần», lệch với chốt này; xem §4.)
- Cứu: còn **x % khí huyết tối đa** theo món (3 / 5 / 8 / 12 / 15 × phát huy màu), vàng giữ thêm 2 điểm %, đỏ giữ thêm 2 điểm % và hồi thêm 3 điểm % máu ngay sau khi cứu (đặt số cho hai dòng «giữ lại thêm HP», «hồi thêm một ít HP» của dữ liệu).
- **Giảm theo dải** như mọi pháp bảo: kém người đeo một dải thì phần máu giữ × 0,6; kém từ hai dải trở lên thì **không kích**. Không vậy thì Bùa Hộ Mệnh Gỗ (dải 1, tư chất 10, 2 giờ, `CT-R060`) rèn sẵn một chồng là đủ cả đời, bốn bậc trên vô nghĩa.
- **Thêm 1 giây không trúng đòn** sau khi cứu (tạm) [Claude, §7 câu 6]: trận 3D nhiều người, đứng dậy với 3–8 % máu thì đòn kế tiếp làm gục lại ngay, món cứu như không. Một giây để kịp cầu xin hoặc lùi ra khỏi vòng vây (bỏ trốn vẫn phải chạy tới lối và đứng 1,5 s, `181` §3.3). Đề xuất đưa giây này thành **luật chung của bước cứu gục** ở `181` §3.5, áp cho mọi nguồn, cả Bất khuất.
- Mỗi lần kích trừ 1 lần dùng (`so_lan_dung_toi_da` 1–3). **Hết lần thì món vỡ, mất hẳn.** Món đã dùng ít nhất một lần thì đã «nhận chủ»: **không tháo ra túi**, chỉ thay bằng món khác (món cũ vỡ), và **vỡ khi đổi chủ** (bị lục soát, thừa kế, cướp): túi đếm theo loại và màu nên không giữ được số lần còn của từng món. Lần còn lưu ở ô (`S.tb.ht.con`).
- NPC cùng luật: `p.ht` (mã, màu, lần còn). Trong `NHO.gt` (tới khi có T0 của `181`): lần đầu máu về 0 ở trận có ý giết, sau Bất khuất, máu về phần giữ của món.

### 3.6 Món kích [Claude]
- **Không chồng:** hiệu ứng kích cùng loại từ nhiều người (ba đồng đội cùng mở Thúc Phong Phiến) không cộng dồn: lấy cái mạnh nhất, làm mới thời gian. Bị Trấn Hồn Linh làm mất nhịp xong thì miễn mất nhịp từ Trấn Hồn trong 3 s (tạm), để năm địch thay nhau không khoá được một người.
- **Người chơi** trong trận 3D: một phím riêng (tạm **G**, vì F đã là gạt trong bản thử, `dau_tay.js:721`; ghi vào bảng phím của `181` §3.2; điện thoại: một nút) dùng món kích đang đeo, có **hồi chiêu riêng** (`34` §5 đề xuất), không chung hồi chiêu với đan. Trong `chien.js` (tới khi gỡ) thì tự dùng theo điều kiện ở bảng dưới, như ngoại vật bây giờ.
- **NPC**: máy trận 3D dùng theo điều kiện ở bảng (thêm vào mức máy của `181` §3.1: máy «khó» chọn đúng lúc hơn); T0 quy ra hệ số sức (§3.7).
- **Tiêu hao**: dữ liệu ghi «tâm lực» cho ba loại. Tâm lực là tinh lực của tháng, ngoài trận; trận không có thanh này. Đổi **tâm lực → Thế** khi dùng trong trận (Thế là thanh trận của `181`), «nội công» giữ là nội lực. Sửa ở dữ liệu món, không đổi luật nào đã chốt (`34` §5 phần này là đề xuất).

| Món | Hiệu ứng (đỏ, cùng dải; × phát huy màu) | Hồi chiêu | Tốn | Máy NPC dùng khi |
|---|---|---|---|---|
| Hộ Thể Chung | lớp máu ảo 18 % khí huyết tối đa, bị trừ trước máu thật, kéo 5 s (cơ chế mới: khiên của `chien.js` chỉ giảm Thế nhận, `chien.js:287–288`) | 25 s | 15 % nội lực | máu < 40 % và đang bị đánh |
| Phản Chấn Kính | 4 s phản 35 % sát thương cận chiến nhận được về người đánh | 25 s | 12 % nội lực | ≥ 2 địch trong 3 m hoặc địch đang ra chuỗi |
| Trấn Hồn Linh | địch trong 4 m mất nhịp 1 s, mất 15 % Thế | 30 s | 15 % Thế | ≥ 2 địch trong 4 m |
| Thúc Phong Phiến | cả phe +20 % tốc độ, 6 s | 30 s | 15 % Thế | đầu trận, hoặc khi phe ta chạy |
| Thiên Lôi Châu | một đòn lôi ×2,5 công, chịu nửa phòng ngự, trúng một địch trong 8 m; vàng +10 %, đỏ +20 % sát thương | 1 lần mỗi trận (dữ liệu sẵn) | 20 % nội lực, 20 % Thế | địch đầu tiên máu < 50 % hoặc vỡ Thế |
| Tụ Linh Bình | hồi 40 % nội lực, 25 % Thế; vàng hồi thêm 5 % Thế, đỏ thêm 10 % | 1 lần mỗi trận | không | nội lực < 25 % |

- Số trên là của đỏ đúng dải; món thấp hơn nhân phát huy màu và giảm dải như dòng bị động. Hồi chiêu không đổi theo màu ngoài phần vàng / đỏ có sẵn (−10 % / −20 %).
- Phản đòn, đòn lôi dùng chỗ tính sát thương có sẵn; lớp máu ảo của Hộ Thể Chung là phần mới, tính công ở P4. Đòn lôi: theo số gốc hiện tại (`nv.js:35`), ×4 không qua phòng ngự ≈ 44 % máu người cùng nấc, nên hạ xuống ×2,5 và chịu nửa phòng ngự (tạm); kiểm lại khi `181` §3.2 có hệ số máu trận. Khắc kình theo hệ: chưa kiểm trong trận 3D.

### 3.7 NPC [Claude]

**Lưu gọn:** `p.pb = "R040.3,P012.0"` (mã công thức + số màu 0–4 = trắng, xanh, tím, vàng, đỏ, theo ô), `p.ht = "R062.1.1"` (mã, màu, lần còn). 748 NPC ≈ 15 KB trước nén (tạm, như `182` §3.7).

**Món không đeo của NPC:** `p.tui` chỉ đếm theo tên, mục `p.bau` chỉ có `{ ten, so, nguon, ngay }` (`co_duyen.js:26`), và trong mã mỗi mục `p.bau` cũng được đếm trong `p.tui` (`tranh_doat.js:39–40`). Chốt một chỗ giữ: pháp bảo **không đeo** của NPC **chỉ** nằm trong `p.bau`, thêm trường `mau` (hộ thân chưa dùng thì chưa nhận chủ, không cần lần còn), **không đếm trong `p.tui`**; mọi hàm đọc `p.tui` bỏ qua pháp bảo. Mọi chỗ chuyển đồ phải chuyển kèm màu và xét cả `p.pb`, `p.ht`:

| Chỗ | Đồ không đeo (`p.bau`) | Đồ đang đeo (`p.pb`, `p.ht`) |
|---|---|---|
| Tranh đoạt (`tranh_doat.js:37–41`) | chuyển, giữ màu | **không** bị tranh (phải kết liễu mới lấy) |
| Bảng tìm vật, đấu giá (`bang_huyen.js:33, 62`) | mua bán, giữ màu | không |
| Thừa kế (`gia_dinh.js:76`) | chuyển | chuyển vào `p.bau` người nhận; hộ thân đã dùng thì vỡ |
| Di vật thầy sang trò (`truyen_thu.js:85–89`) | chuyển | chuyển như thừa kế |
| Tà đạo lấy túi (`ta_dao.js:49`) | chuyển | chuyển (kẻ thua bị lột hết) |
| Tà đạo cướp một bảo vật (`ta_dao.js:80`) | chuyển một món, giữ màu | không |
| Kết liễu, lục soát (`ket_tran.js`) | chuyển | chuyển |
| Trả giá sau trận, hai chiều (`ket_tran.js:70, 81, 100`, `KT.vatQuy`) | đưa món đắt nhất trong `p.bau` / túi người chơi, giữ màu, gỡ mục `p.bau` | không |
| NPC lấy vật của người chơi (`sinh_vai.js:64`) | chuyển, giữ màu | không |
| Bí cảnh thêm bảo vật cho NPC (`bi_canh.js:79`) | thêm, có màu | không |
| Bán khi túng (`kiem_bac.js:41`) | bán qua nhánh riêng (mục 6) | không |

Tin «ai giữ bảo vật» và `ham_vat` chỉ thấy món trong `p.bau` (của NPC) hoặc `S.bau` (của người chơi) và món đang đeo đã lộ (§3.9 thẻ NPC). **Người chơi cùng luật:** pháp bảo vàng, đỏ người chơi có được (rèn, bí cảnh, đấu giá, lục soát) cũng vào `S.bau`, nên tin lan (`tin_lan.js:103`) và kẻ nhắm cướp (`bi_canh.js:94–96`) với tới như với NPC.


**Có món từ đâu:**
1. **Gán lúc tạo thế giới**, khi **người mới sinh ở nấc cao** (`vong_doi.js`) và **gán bù khi nạp ván cũ** (giống `182` §3.9). Gán bù **chỉ khi trường chưa từng có** (`p.pb === undefined`, cờ `S.pbV` của bản lưu); gán xong ghi chuỗi (rỗng cũng được), để NPC bị lục soát hết đồ, lưu rồi nạp lại, vẫn không có đồ. Gán theo nấc, cấp thế lực, độ giàu; tất định theo `RNG.bam(hạt, id, 'pb', ô)`. Tạm: Nội Tức 0–1 món, Thông Mạch 1–2, Hoá Kình trở lên 2–3; màu theo thế lực (tán tu, C4: trắng–xanh; C3: xanh–tím; C2: tím–vàng; C1, C0: tới đỏ, đỏ rất ít). Hộ thân: 25 % NPC từ Ngoại Luyện, 50 % từ Thông Mạch (tạm).
2. **Mua**: tiệm rèn (§3.8). Hành động `CN` mới `mua_pb`: lợi = yếu tố «mạnh lên trong trận» (xem dưới) tính trên phần **thêm** so với món đang đeo, sau trần; hại = `giu_tien`. Xét khi NPC tới nơi bán và đủ bạc (gắn vào kế hoạch tháng `nhu_cau.js`, chưa kiểm chỗ móc).
3. **Kho thế lực**: người trong thế lực đổi cống hiến lấy pháp bảo theo tầng phân đà và suất mỗi tháng, cùng luật `155` §3.2c (dải 1–2 đủ, dải 3 có hạn, dải 4 chỉ từ nguồn thật, dải 5 không vào kho thường).
4. **Thợ rèn NPC** (`nghe_phu.js`): bậc rèn ≥ dải món thì nhận rèn pháp bảo cho khách (NPC và người chơi), tốn khoáng của kho nút như rèn binh khí. NPC khách quyết đặt rèn qua cùng hành động `mua_pb` (lợi như mua; hại là phí rèn cộng khoáng), không qua vòng lặp riêng như khách binh khí (`nghe_phu.js:46–55`). Màu ra theo bậc thợ: bậc 3 trắng–xanh, bậc 4 xanh–tím, bậc 5 tím–vàng (tạm, gieo băm theo thợ, khách, tháng); không có thành bại, như binh khí NPC. Người chơi đặt rèn thì mang nguyên liệu tới.
5. **Cướp, thừa kế, đấu giá, bí cảnh**: theo bảng chuyển đồ ở trên. Kết liễu một NPC (`ket_tran.js`) thì **lục soát được cả pháp bảo đang đeo** (thêm vào phần lục soát bạc); hộ thân đã dùng thì vỡ, chưa dùng thì lấy được. Trả giá đưa món không đeo, theo bảng ở trên.
6. **Bán**: `kiem_bac.js` chỉ bán nguyên liệu có mã chợ và bỏ mọi món có trong `p.bau` (`kiem_bac.js:41`). Thêm một nhánh riêng: pháp bảo **không đeo** trong `p.bau` được bán qua cùng `kb_ban` (giá `KTE.gia('phap_bao', dải, màu)` × thu mua); món đang đeo không bán.

**Chọn đeo món nào:** luật, không cân nhắc, vì kết quả rõ và chạy mỗi khi đổi đồ cho cả nghìn NPC (`CLAUDE.md` cho phép luật khi kết quả rõ hoặc vì hiệu năng): xếp món theo hệ số NPC (§6 K7) sau trần, lấy món cao nhất mỗi ô, một món kích; ham võ công, hiếu thắng cộng thêm 20 % cho món công (tấn công, hội tâm, sát thương chuẩn, Thiên Lôi, Trấn Hồn), nhút nhát, đa nghi cho món giữ mình (khí huyết, né, kháng, Hộ Thể, Phản Chấn). NPC **không** đeo Thiết Thủ Ấn, Dược Hương Nang: thợ NPC không có phép thành bại (`nghe_phu.js:51–55`), `CTC.pThanh` chỉ là của người chơi. Minh Tâm Châu, Hồi Xuân Ngọc thì có tác dụng với NPC (NPC tham ngộ, `bi_tich.js`; có thương thế), nên xếp như cải mệnh C05, C07 (`th_tien_do`, yếu tố «mạnh lên trong trận» của `182` §3.7).

**Yếu tố «mạnh lên trong trận»:** `182` §3.7 đề xuất `cm_tran` cho cải mệnh. Đề nghị **dùng chung một yếu tố** cho D02, D03, D04, đặt tên trung tính (ví dụ `manh_tran`), thay vì mỗi phiếu một yếu tố. Ghi ở §4 để `182` sửa tên khi chốt.

**Trận giữa NPC:** tới khi có T0 (`181` §3.6), `PB.hs(p)` = tích hệ số NPC của các món đang đeo (sau trần, đo theo §6 K7) nhân vào `XH.sm` và hai công thức sức riêng, **cùng một chỗ** với `CM.hs` của `182` §3.8 (một hàm `TRAN.hsNpc(p)` gom cả hai, khỏi nhân trùng). Hệ số tính khi NPC đổi đồ hoặc qua nấc, giữ tạm trong bộ nhớ (không ghi vào bản lưu); `XH.sm` chỉ đọc lại, không tách chuỗi mỗi lần so sức. Món kích quy ra hệ số trung bình theo đo. Khi có T0 thì đấu thủ NPC đọc thẳng dòng và món kích, bỏ hệ số.

**Trận người chơi với NPC có tên:** địch hiện dựng theo nấc (`taDich`, `chien.js:116`; `demo.js:262`), không đọc dữ liệu NPC. Tới khi `181` Đ4 dựng đấu thủ từ dữ liệu NPC, trận có `o.npc` **cộng dòng của `p.pb` vào chỉ số `taDich`** (cùng cách `182` §3.8 áp `p.cm`); hộ thân theo §3.5. Có Đ4 rồi thì đấu thủ đọc thẳng `p.pb`, `p.ht`, và dùng cả món kích.

### 3.8 Nguồn cho người chơi [Claude]

| Nguồn | Có gì | Ghi chú |
|---|---|---|
| Tự rèn | công thức dải 2 mua ở tiệm rèn (như nay); dải 3+ học ở thế lực, thầy, cơ duyên theo `100` §1 (đạo môn, cơ quan giữ pháp bảo; đan dược giữ hộ mệnh) | màu theo luật rèn có sẵn |
| Tiệm rèn | món bị động và món kích dải 2, hộ thân dải 1–2 (khu T2, T1 thêm hộ thân dải 3); trắng, xanh; theo tầm hàng của khu (`36` §2.1: Tiệm Rèn bán vũ khí, pháp bảo, khoáng) | thêm vào `CTC.hangVk`, cùng trần dải |
| Trân Bảo Các | không bán pháp bảo (`36` §2.1 giao pháp bảo cho Tiệm Rèn) | |
| Kho thế lực | đổi cống hiến, theo tầng, có suất (§3.7 mục 3) | người chơi trong thế lực, cùng luật NPC |
| Thợ rèn NPC | rèn thuê khi mang nguyên liệu (§3.7 mục 4) | màu theo bậc của thợ |
| Đấu giá, bảng tìm vật | vàng, đỏ | `bang_huyen.js` |
| Bí cảnh, cơ duyên, săn trùm | vàng, đỏ, dải 4–5 | thêm vào bảng rớt (chưa kiểm cách bí cảnh chọn vật) |
| Lục soát, nhận giá | món NPC đang đeo khi kết liễu (§3.7 mục 5) | thù như luật kết liễu đang có |

- 52 công thức bị động mới cần nguyên liệu: lấy từ nhóm **nguyên liệu chưa công thức nào dùng** (`35` §4 và `155` §3.6: tinh thạch nguyên tố, thảo dược nguyên tố, bộ phận thú phụ), chọn bằng script để mỗi món có nguồn trên bản đồ (`155` §3.1). Dòng chảy theo `155` §3.2: điểm → khai → kho → lò → chợ / cống hiến.
- **Tất định khi rèn:** `CTC.lam` đang lấy `rnd()` một chuỗi (`che_tac.js:110, 115`), nên lưu trước, nạp lại rồi làm một việc khác có số ngẫu nhiên thì rèn ra màu khác. Đổi sang khoá băm `(hạt ván, tháng, mã công thức, giai nguyên liệu chính, số mẻ của công thức và giai đó trong tháng)`: rèn một món khác, hay cùng món bằng giai thấp, trước không xê dịch được kết quả mẻ tốt. Đi qua lớp `RNG` có «lệch» cho mô phỏng (`rng.js:19–20`, chưa kiểm cách dùng), để Sổ thiên cơ không đoán trúng kết quả rèn ở ván thật. `CTC.lam` dùng chung cho đan, vũ khí, nên đổi này chạm cả hai: tách thành đợt riêng P0 và ghi vào `CO-CHE-GAME.md` mục 6.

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
- `S.tb.pb = [{ ten, mau } | null, …]`, `S.tb.ht = { ten, mau, con } | null`; `p.pb`, `p.ht`, trường `mau` trong mục `p.bau` (§3.7). Giữ phiên bản lưu `v:1`, thêm trường lúc nạp, cờ `S.pbV`.
- Công tắc `?pb=0` tắt toàn bộ pháp bảo (cho `DOL.chay` so sánh, như `?nghe=0`).
- Khoá chữ cho 52 món mới và 6 món kích (`pb.<ma>.*`).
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
| Cứu gục mỗi nguồn một lần, không giới hạn chung; Bất khuất trước | `182` §7 câu 5 [ND] | 184 theo chốt. **Lệch:** `181` §3.5 bước 4 còn ghi «mỗi người mỗi trận chỉ được cứu một lần», ô «Cứu gục» trong bảng `182` §3.6 còn ghi «1 lần tính chung» | Sửa hai chỗ đó theo chốt (ghi vào `CAN-DUYET-LAI.md`); đề xuất thêm giây không trúng đòn làm luật chung của bước cứu (§3.5) |
| Bảng trần chung D02–D04 | `182` §3.6 | Khớp; dùng cột D03 «gợi ý» làm phần tối đa | §3.4. Cột D03 của `182` ghi là gợi ý: chốt cùng lúc với đặc tả này |
| Một yếu tố `CN` mới cho «mạnh lên trong trận» | `182` §3.7 (`cm_tran`, đề xuất) | D03 cũng cần | Dùng chung một yếu tố cho D02–D04 (§3.7) |
| Màu 0,6–1,0; vàng, đỏ có công dụng bổ sung | `34` §4.1 [chốt] | Khớp | Dòng phụ định theo base (§3.2) |
| Pháp bảo tốn nội công, tâm lực, có hồi chiêu riêng | `34` §5 [đề xuất] | Trận không có tâm lực | Tâm lực → Thế (§3.6) |
| Rèn đúc làm cả vũ khí và pháp bảo, một tư chất | `34` §2, §2.4 [chốt] | Khớp | — |
| Trang bị không độ bền | `34` §2.3 [chốt cho vũ khí]; `B` dòng 157 | Hộ thân có số lần dùng (đã chốt), pháp bảo thường không mòn | Pháp bảo không mòn. (Ghi thêm: binh khí NPC `p.vk.ben` đang có mòn, `nghe_phu.js`, lệch với chốt «không độ bền» của người chơi; ngoài phiếu, để S-phiếu soát) |
| Không đổi gì trong trận | `181` §7 câu 3 [ND] | Đổi pháp bảo | Chỉ ngoài trận (§3.1) |
| Vật trong trận dùng phím số | `181` §3.2 | Món kích cần một phím | Phím riêng G (§3.6), không chiếm phím số |
| Cộng chỉ số một chỗ `TRAN[k]` trong `NV` | `182` §3.6 luật 3 | Hút máu, xuyên giáp gốc 0 bị ghi đè; vài chỉ số không có trong `NV` | Ba nhóm ở §3.4; báo `182` sửa luật 3 |
| Điều kiện trong trận không tính vào bảng trần | `182` §3.6 luật 2 | Ba món có dòng chính theo điều kiện | Khớp: không vào bảng (§3.3) |
| Mọi việc tốn tinh lực, thời gian theo tháng | §0 phiếu [ND] | Đeo đồ | 1 giờ tinh lực (§3.1); rèn theo `thoi_gian_gio` như nay. Bản làng (`thon.html`, tính theo ngày, `183` chốt) chưa có pháp bảo; phiếu này viết cho bản map lớn |
| Kết quả tất định theo hạt | §0 phiếu [ND] | Rèn dùng `rnd()` chuỗi | Đổi sang băm (§3.8) |
| NPC chọn qua `CN`, không cổng cứng | `CLAUDE.md` [ND] | Chọn đeo món nào dùng luật | Kết quả rõ + hiệu năng, ghi lý do (§3.7); mua, bán vẫn qua `CN` |
| Kết liễu lục soát phần lớn bạc | `ket_tran.js` | Thêm lấy đồ đang đeo | Thêm, không bỏ phần bạc (§3.7 mục 5) |
| Chênh nấc giữ như hiện nay | `105` §0.10, `181` §3.6 [ND] | Pháp bảo làm mờ chênh nấc | Ba món đỏ khác chỉ số ≈ +7–12 % trên ba chỉ số, nhỏ hơn một tiểu nấc (mọi chỉ số ×1,2, `nv.js:31`); chỉ đo và ghi (§6 K8), không đặt đích bù nấc |
| Hộ thân chỉ kích khi bên kia có ý giết | `181` §7 câu 6 (a) [ND] | Phía người chơi chưa có «ý giết» khai trước trận | §7 câu 7 |
| Công thức đã duyệt không sửa | `TODO.md` 2026-11-20, `x13` | Thêm 52 công thức | File riêng, `x01` gộp (§3.10) |
| Cơ chế phù đã xoá | `39` §1 [chốt] | Tên món mới | Không dùng chữ «phù» (§3.3) |

## 5. Chia đợt code

Mỗi đợt kiểm được, commit riêng; kèm sửa `CO-CHE-GAME.md` (mục 4, 6) cùng commit, test case ở `test_case/che_tac.md` (mới) hoặc `chien_dau.md`, mục ở `CAN-TEST-TU-DUET.md` nếu làm trên Duet. Cỡ tính bằng ngày PC, chỉ để so.

| Đợt | Làm | Cần trước | Kiểm được khi | Cỡ |
|---|---|---|---|---|
| P0 | Rèn và luyện đổi từ `rnd()` sang băm (`CTC.lam`, chung cho đan, vũ khí, pháp bảo); ghi `CO-CHE-GAME.md` mục 6 | — | K1 | 0,5 |
| P1 | `phap_bao.json`; script sinh 52 công thức (`cong_thuc_phap_bao.json`), `x01` gộp; chạy lại phân bố công thức (`x11`, `100` §1: đạo môn, cơ quan giữ pháp bảo) cho 52 công thức mới; khoá chữ 13 loại món mới và 6 món kích | — | K1 | 2 |
| P2 | Ô pháp bảo, ô hộ thân trong `S.tb`, mở theo `MK.BANG`; đeo / tháo, 1 giờ tinh lực, luật nửa của món thứ hai; module trần `TRAN` (nếu `182` Đ2 chưa làm); dòng bị động vào `NV.max` / `NV.chiSo`; màn so sánh; Hồ sơ trần; công tắc `?pb=0` | — | K2, K3, K4 | 2,5 |
| P3 | Hộ thân trong trận đang chạy (`chien.js`): thêm cờ ý giết vào `CHIEN.danh` (cả phía người chơi theo §7 câu 7), thứ tự cứu với Bất khuất, giây không trúng đòn, giảm dải, trừ lần, vỡ | `181` Đ5 nếu đã có trận 3D; không thì làm trên `chien.js` | K5 | 1,5 |
| P4 | Món kích: phím G trong trận 3D, máy NPC dùng theo điều kiện, lớp máu ảo của Hộ Thể Chung; ba dòng chính theo thao tác (đỡ, né, bị vây); tạm trong `chien.js` tự dùng | `181` Đ3 | K6 | 2,5 |
| P5a | NPC, dữ liệu: `p.pb`, `p.ht`, `mau` trong `p.bau`; gán lúc tạo thế giới, sinh người mới (`vong_doi.js`), nạp (chỉ khi trường chưa có); sửa sáu chỗ chuyển đồ (§3.7); lục soát; địch trong trận với người chơi cộng dòng `p.pb` | P2 | K9, K10, K13 | 2 |
| P5b | NPC, hành vi: luật đeo; `CN` `mua_pb`, bán trong `kb_ban`; kho thế lực; thợ rèn rèn pháp bảo; `TRAN.hsNpc` (giữ tạm trong bộ nhớ) vào `XH.sm` và hai công thức sức; hộ thân trong `NHO.gt`; bot `?bot=7` biết đeo đồ | P5a; `182` Đ4 (cùng `TRAN.hsNpc`) | K7 (đo), K9, K12 | 2,5 |
| P6 | Nguồn người chơi: tiệm rèn bán thành phẩm; công thức dải 3+ ở thế lực; đấu giá, bí cảnh, cơ duyên rớt món | P2 | K11 | 1,5 |
| P7 | Đo hệ số NPC và cân đỉnh (chạy trên PC, trên bộ máy trận của `181`) | P4, P5b; `181` Đ1 | K7, K8 | 1,5 |
| | | | **Tổng** | **≈ 16** |

P0, P1, P2, P6 làm được ngay, không chờ D01. P3, P4 theo trận nào đang chạy lúc đó. P7 cần máy đấu máy của `181` Đ1 chạy không hình đủ nhanh (khoảng 5.000 trận trong một giờ trên PC, tạm).

## 6. Đo và ca kiểm

| # | Điều kiện đạt |
|---|---|
| K1 | Lưu ngay trước khi rèn, nạp lại, làm một việc khác có số ngẫu nhiên (kể cả rèn một công thức khác) rồi rèn: cùng thành / bại, cùng màu. 52 công thức mới đều có nguyên liệu tham chiếu đúng, mỗi nguyên liệu có nguồn trên bản đồ (script báo 0 lỗi). |
| K2 | Đeo Huyết Ngọc Bội đỏ đúng dải: Hồ sơ và trận cùng thấy khí huyết +12 %, không +24 %. Tháo ra thì về như cũ. Đeo món dải 2 ở Hoá Kình: +12 × 0,36 ≈ +4,3 %. Hổ Phách Hoàn đỏ: tấn công +12 %, khí huyết −5 %. |
| K3 | Trần và luật nửa: hai Huyết Ngọc Bội đỏ đúng dải = 12 + 6 = 18 % (món thứ hai tính nửa); thêm dòng phụ khí huyết của Ẩm Huyết Hoàn đỏ (+3 %) thì 21 % bị cắt ở 20 % (phần D03), màn so sánh báo «vượt trần, chỉ thêm 2 %». Ca trần chung: cải mệnh A01 quý chọn ở r4 (12 × 1,4 × 1,3 ≈ 21,8 %) + R5A hiếm ở r5 (15 %) = 36,8 %, kẹp 32 % ở phần D02; cộng 20 % của D03 = 52 %, cắt ở trần chung 45 %. Hồ sơ hiện đủ hai bước kẹp. |
| K4 | Chỉ một món kích: đeo món kích thứ hai thì màn so sánh báo thay món cũ. Đổi đồ trong trận, trong bảng dừng: không có nút. Đeo món tốn đúng 1 giờ tinh lực; thiếu tinh lực thì không đeo được. Ô chưa mở không đeo được. |
| K5 | Hộ thân: trận có ý giết, đòn làm gục → đứng dậy với đúng phần máu, 1 s không trúng đòn, lần còn −1. Có cả Bất khuất: Bất khuất cứu lần gục đầu, hộ thân cứu lần thứ hai, lần thứ ba gục thật. Săn thú, tỉ thí: không kích, lần còn giữ nguyên. Theo §7 câu 7: (a) trận người chơi không chọn «Ra tay hạ sát» thì hộ thân địch không kích **và sau trận không có nút kết liễu**; (b) trận người chơi gây với kẻ có thù sâu thì kích; (c) chỉ sinh tử, ám sát thì kích. Bùa Hộ Mệnh Gỗ (dải 1) đeo ở Thông Mạch (dải 3): không kích. Hết lần: món vỡ, ô trống. Món đã dùng không tháo ra túi được, bị lục soát thì vỡ. |
| K6 | Mỗi món kích chạy đúng hiệu ứng, hồi chiêu, tốn đúng thanh; Thiên Lôi, Tụ Linh chỉ một lần mỗi trận; NPC dùng đúng điều kiện ở §3.6 trong 20 trận máy đấu máy. Ưng Nhãn, Lưu Vân, Tĩnh Tâm kích đúng sau đỡ trúng đòn, sau né, khi bị vây. |
| K7 | Hệ số NPC (đo, không đặt tay, cách của `182` §6 mục 4), mẫu gọn: **9 món bị động trận, 6 món kích** (nhóm Đời không đo), **màu đỏ, nấc 12**, 400 trận giữa hai đấu thủ giống nhau, một bên đeo món → tỉ lệ thắng `w`; tìm `k` để bên kia nhân mọi chỉ số ×`k` cũng thắng `w`; màu khác suy theo phát huy. Bốn món (một mỗi kiểu) đo thêm ở nấc 8 và 16 để kiểm suy ra có đúng không. **Đạt** khi món bị động đỏ có `w` 55–65 %, món kích đỏ 56–66 %. |
| K8 | Ba món đỏ khác chỉ số đúng dải, cùng nấc, cùng bộ chiêu: **đo và ghi** tỉ lệ thắng trước người không đeo, và trước người hơn một tiểu nấc không đeo. Không đặt đích; ghi vào cùng bảng chênh nấc của `181` K11. |
| K9 | NPC sau 36 tháng (561 NPC rải đều): tỉ lệ NPC có ít nhất một món theo đại cảnh giới gần bảng §3.7 (±10 điểm); món đỏ < 3 % số món; không ngân khố thế lực nào âm vì đổi pháp bảo; ham võ công chọn món công nhiều hơn nhút nhát ít nhất 1,5 lần; không NPC nào đeo Thiết Thủ Ấn, Dược Hương Nang. `DOL.chay([12,31,40,5],{thang:12})` đạt khi bật pháp bảo và khi `?pb=0`. |
| K10 | Nạp bản lưu `v:1` hiện có: `S.tb.pb` rỗng, không lỗi; NPC được gán bù, nạp hai lần ra giống hệt. Kết liễu NPC đeo món: món vào túi người chơi, thù như cũ; **lưu, nạp lại: NPC đó vẫn không có đồ**. Người mới sinh ở nấc cao có đồ theo bảng. |
| K11 | Tiệm rèn khu T4 bán món bị động, món kích dải 2 và hộ thân dải 1–2, chỉ trắng, xanh; Trân Bảo Các không bán pháp bảo; công thức dải 3 không mua được ở chợ. |
| K12 | Bot `index.html?bot=7&kieu=khon&ngay=60&buoc=1200&tre=1` có đeo pháp bảo: `window.BOT_KQ.loi` rỗng; `node tools/test/kiem_co_che.js` đạt. |
| K13 | Món vàng đi qua tranh đoạt, đấu giá, thừa kế vẫn là vàng. Món đang đeo không bị tranh đoạt. Trận người chơi với NPC đeo Huyết Ngọc Bội: máu địch cao hơn đúng phần của món. |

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
6. **Được cứu gục xong thì sao?** (hộ thân trong dữ liệu chỉ giữ 3–15 % máu)
   - (a) **Đứng dậy với phần máu của món, thêm 1 giây không trúng đòn; luật này chung cho mọi nguồn cứu (cả Bất khuất của cải mệnh).** **Đề xuất**: trong trận 3D nhiều người, không có giây đó thì đòn kế tiếp làm gục lại ngay, món cứu như không.
   - (b) Chỉ giữ máu như dữ liệu, không thêm gì.
   - (c) Nâng phần máu giữ lên 10–30 % thay cho giây không trúng đòn.
7. **Thế nào là người chơi «có ý giết»?** (hộ thân và Bất khuất của NPC chỉ kích khi bên kia có ý giết; người chơi hiện chỉ quyết kết liễu sau trận)
   - (a) **Trước trận người chơi chọn «Ra tay hạ sát»** (mặc định tắt). Bật thì hộ thân, Bất khuất của địch kích được; người thấy, thế lực, tin đồn biết là người chơi định giết như khi kết liễu. **Tắt thì sau trận không có nút kết liễu** (chỉ tha, nhận giá), để không lách được bằng cách tắt rồi giết sau. Trận sinh tử, ám sát thì luôn bật. **Đề xuất**: cùng luật hai bên, người chơi chọn rõ cái giá của việc giết trước khi đánh. Đổi cách kết trận của `ket_tran.js` (kết liễu không còn chọn sau trận được nữa).
   - (b) Coi mọi trận người chơi chủ động gây với NPC có thù sâu hoặc đang truy sát là có ý giết.
   - (c) Hộ thân, Bất khuất của NPC chỉ kích ở trận sinh tử, ám sát; người chơi lục soát được món còn nguyên ở mọi trận khác (chấp nhận chỗ lệch này).

## 8. Phản biện

Theo §3 của `CAN-VIET-DAC-TA.md`. Người phản biện là một phiên khác, chỉ đọc đặc tả, mã và tài liệu gốc. Bảng vòng 1 dưới đây chép gọn từ báo cáo của người phản biện (giữ mã, mức, ý chính, bằng chứng).

### Vòng 1 (người phản biện, 2026-12-23)

| mã | mức | lỗi | bằng chứng | đề xuất sửa |
|---|---|---|---|---|
| P1 | nặng | Ba đặc tả chưa khớp nhau về thứ tự cứu gục. 184 theo chốt «mỗi nguồn một lần», nhưng §4 lại ghi «Khớp» với 181. Trong khi đó 181 §3.5 bước 4 vẫn ghi «mỗi người mỗi trận chỉ được cứu một lần», và dòng «Cứu gục» trong bảng 182 §3.6 ghi «1 lần tính chung». | `181` §3.5 bước 4; `182` §3.6 dòng «Cứu gục»; `182` §7 câu 5; 184 §3.5, §4. | Sửa dòng §4 thành lệch, ghi việc sửa hai file vào `CAN-DUYET-LAI.md`; K5 thêm ca gục lần thứ ba. |
| P2 | nặng | NPC không có chỗ giữ màu và số lần còn của pháp bảo ngoài ô đeo: `p.tui` chỉ đếm theo tên, `p.bau` chỉ có `{ten, so, nguon, ngay}`; món đi qua tranh đoạt, đấu giá, thừa kế, tà đạo, bán đều mất màu. Món đang đeo ở `p.pb` thì tranh đoạt không với tới. | `co_duyen.js:26`; `tranh_doat.js:37-41`; `bang_huyen.js:33, 62`; `gia_dinh.js:76`; `ta_dao.js:49`; `kiem_bac.js:41`. | Thêm chỗ giữ đồ có màu; thêm `mau` vào `p.bau`; liệt kê từng chỗ chuyển đồ; nói rõ món đang đeo có bị tranh đoạt không. |
| P3 | nặng | Gán bù «khi nạp ván cũ» cho NPC thiếu `p.pb` có thể đẻ ra đồ sau khi người chơi lục soát hết. | 184 §3.7 mục 1; §3.10; K10. | Chỉ gán bù khi trường chưa từng có hoặc theo cờ phiên bản; thêm ca K10. |
| P4 | nặng | Hộ thân không giảm theo dải nên Bùa Hộ Mệnh Gỗ rẻ nhất cứu được ở mọi cảnh giới; các bậc trên vô nghĩa. | `cong_thuc.json` CT-R060; 184 §3.2, §3.5. | Áp giảm dải cho hộ thân; thêm ca K5. |
| P5 | nặng | Trong trận người chơi với NPC có tên, địch dựng theo nấc nên pháp bảo NPC không vào trận; trái «NPC cùng luật». | `demo.js:262`; `chien.js:116`; `chien.js:308-309`; `182` §3.8. | Tới khi `181` Đ4 có, cộng `p.pb` vào `taDich`; thêm ca kiểm. |
| P6 | nặng | Hộ thân NPC gần như không kích khi đánh người chơi vì người chơi chỉ quyết kết liễu sau trận; hai bên không cùng luật. | `ket_tran.js:40-68, 110`; 184 §3.5, §2.4. | Định nghĩa ý giết phía người chơi; đưa lên §7. |
| P7 | nặng | Đích K8 (kém một tiểu nấc thắng 25–45 %) mâu thuẫn với số đỉnh và chốt «chênh nấc giữ như hiện nay». | `nv.js:31` (`BUOC.tieu 1.2`); `181` §2.4, §3.6; 184 K8, §4. | Bỏ vế đó, chỉ đo và ghi. |
| P8 | nặng | 13 dòng chính của món bị động đều trùng một món cải mệnh, đều «+x %»; «đeo khác nhau thì đánh khác nhau» không xảy ra. | 184 §1, §3.3; `182` §3.5. | Cho vài món có điều kiện gắn thao tác 3D hoặc đổi chác. |
| P9 | nhẹ | Phím F đã là «gạt» trong bản thử trận 3D. | `thu_tran_3d/xuong2n/dau_tay.js:721`. | Đổi phím, ghi vào bảng phím `181` §3.2. |
| P10 | nhẹ | «Khiên hấp thụ 18 % khí huyết» là cơ chế mới; khiên của `chien.js` chỉ giảm Thế nhận. | `chien.js:287-288, 302`. | Ghi là lớp máu ảo, tính công. |
| P11 | nhẹ | Vàng, đỏ của Thiên Lôi Châu và Tụ Linh Bình là «hồi chiêu −10 / −20 %», vô nghĩa với món một lần mỗi trận. | `cong_thuc.json` CT-R052 đến CT-R059. | Đổi dòng phụ của hai món trong `phap_bao.json`. |
| P12 | nhẹ | Câu «sáu chỉ số chỉ có ở món kích» sai, cả sáu có ở dòng phụ món bị động; luật 0,6 ở §3.2 không dùng tới. | 184 §3.3 cột Dòng phụ; §3.2. | Sửa câu, bỏ luật 0,6. |
| P13 | nhẹ | «Dồn một chỉ số là phí ô» chỉ đúng với vàng, đỏ đúng dải; hai món tím 19,2 % < 20 %. | `che_tac.js:17`; 184 §3.1, §3.3. | Thêm luật món thứ hai cùng dòng tính nửa, hoặc sửa lý do. |
| P14 | nhẹ | Vế hai của K3 không chạm được trần chung (43,5 % < 45 %). | 184 K3; `182` §3.5, §3.6. | Dựng ca có A01 quý, R5A, Q5 và dòng phụ. |
| P15 | nhẹ | Khoá băm của mẻ rèn chưa rõ đếm chung hay theo công thức; đổi đan, vũ khí là việc ngoài phiếu. | `che_tac.js:110, 115`; `demo.js:5`; 184 §3.8, K1. | Ghi khoá cụ thể; tách đan, vũ khí thành mục riêng, ghi `CO-CHE-GAME.md`. |
| P16 | nhẹ | Trích sai nguồn bán: pháp bảo thuộc Tiệm Rèn, «tối đa tím» là của các thường; dải 1 chỉ có Bùa Gỗ; `x01` xuất ở dòng 92. | `36:15, 17, 20`; `x01_xuat_data_he.js:92`. | Sửa trích dẫn, quyết Trân Bảo Các có bán không; sửa K11. |
| P17 | nhẹ | Nhóm Đời không có tác dụng với NPC (thợ rèn NPC không có thành bại). | `nghe_phu.js:51-55`; `che_tac.js:72`. | Bỏ nhóm Đời khỏi luật đeo của NPC. |
| P18 | nhẹ | Tháo không tốn tinh lực, NPC đổi đồ không tốn; mẻ Chân 24 giờ phải đeo Thiết Thủ Ấn từ tháng trước, chưa ghi. | `thang.js:12, 22`; CT-R039. | Cho tháo tốn hoặc ghi lý do miễn; NPC ghi rõ luật miễn vì hiệu năng. |
| P19 | nhẹ | Đỏ của hộ thân lệch dữ liệu (dữ liệu: hồi thêm máu, đặc tả: hồi Thế); hộ thân lục soát vào túi thì mất số lần còn. | CT-R060 đến CT-R064; 184 §3.5, §3.7. | Đỏ cộng thêm máu; hộ thân đã dùng bị lục soát thì vỡ, hoặc lưu lần còn. |
| P20 | nhẹ | Giây không trúng đòn chỉ có ở hộ thân, Bất khuất thì không; «một giây đủ để bỏ trốn» không đúng. | `181` §3.3; `182` §3.8; 184 §3.5. | Đưa thành luật chung của bước cứu gục ở `181` §3.5; sửa lý do. |
| P21 | nhẹ | Mã `B-KH`… trùng tiền tố với cải mệnh loại B. | 184 §3.3, §3.7; `182` §3.5, §3.7. | Dùng tiền tố riêng. |
| P22 | nhẹ | P5 ước 2,5 ngày là thấp; thiếu khoá chữ, bot biết đeo, công tắc tắt, gán đồ cho người mới sinh. | 184 §5; `182` §3.9; `nghe_phu.js:46-55`. | Tách P5a, P5b (4–5 ngày); thêm `?pb=0`, bot, `vong_doi.js`. |
| P23 | nhẹ | `TRAN.hsNpc(p)` trong `XH.sm` tách chuỗi mỗi lần so sức là việc thừa. | `xa_hoi.js:40-41`; `nho.js:34`. | Tính khi đổi đồ hoặc qua nấc, giữ tạm trong bộ nhớ. |
| P24 | câu hỏi | K7 có đo xong trong 1 ngày không (≈ 45.600 trận máy đấu máy). | 184 K7, P7; `181` §6 K4. | Ghi tốc độ cần, hoặc giảm mẫu. |
| P25 | câu hỏi | Thiên Lôi Châu ×4 công không qua phòng ngự ≈ 44 % máu người cùng nấc, máy bắn khi địch dưới 50 % máu nên gần như chắc kết liễu. | `nv.js:35`; 184 §3.6. | Hạ ×2–2,5 hoặc cho chịu phòng ngự; kiểm lại khi có hệ số máu trận. |

Nhận xét chung của người phản biện: số dòng, tên hàm trích hầu hết đúng (lệch ở P10, P16); đỉnh §3.3 khớp 0,6 × phần D03. Chỗ yếu nhất là phía NPC (P2, P3, P5, P6). Mặt vui (P8): phần khác đi thật chỉ nằm ở món kích.

### Vòng 1: người viết trả lời

| Mã | Trả lời |
|---|---|
| P1 | **Nhận.** §3.5 ghi lệch, §4 dòng «Cứu gục» ghi lệch với `181` §3.5 bước 4 và ô trong bảng `182` §3.6; ghi vào `CAN-DUYET-LAI.md`. K5 thêm ca lần gục thứ ba. |
| P2 | **Nhận.** §3.7: món không đeo của NPC vào `p.bau` có trường `mau`; bảng sáu chỗ chuyển đồ, món đang đeo không bị tranh đoạt. Vào P5a, K13. |
| P3 | **Nhận.** §3.7 mục 1: gán bù chỉ khi trường chưa từng có, cờ `S.pbV`. K10 thêm ca lục soát rồi nạp lại. |
| P4 | **Nhận.** §3.5: hộ thân giảm dải, kém một dải ×0,6, kém hai dải không kích. K5 thêm ca Bùa Gỗ. |
| P5 | **Nhận.** §3.7 đoạn «Trận người chơi với NPC có tên»: cộng dòng `p.pb` vào `taDich` tới khi có `181` Đ4. P5a, K13. |
| P6 | **Nhận, đưa lên §7 câu 7** (đề xuất: chọn trước trận «Ra tay hạ sát»). §3.5 ghi rõ vấn đề. |
| P7 | **Nhận.** K8 chỉ đo và ghi, không đặt đích; §4 dòng chênh nấc sửa theo. |
| P8 | **Nhận một phần.** Bốn món có đổi chác hoặc dòng phụ theo thao tác 3D (gạt, lướt né, bị vây) ở §3.3. Giữ 9 món còn lại trùng chỉ số với cải mệnh, cố ý: pháp bảo là chỗ người chơi bù thẻ cải mệnh không ra; ghi lý do ở §3.3. |
| P9 | **Nhận.** Phím G (tạm), ghi vào bảng phím của `181` §3.2. |
| P10 | **Nhận.** Hộ Thể Chung thành lớp máu ảo, ghi là cơ chế mới, công ở P4 (2 → 2,5). |
| P11 | **Nhận.** Thiên Lôi Châu vàng / đỏ +10 / +20 % sát thương; Tụ Linh Bình hồi thêm 5 / 10 % Thế (§3.6, §3.2). |
| P12 | **Nhận.** Sửa thành «chỉ là dòng chính ở món kích»; bỏ luật 0,6 ở §3.2, giữ đỉnh riêng. |
| P13 | **Nhận.** §3.1: món thứ hai cùng dòng chính tính một nửa dòng chính (tạm). K3 sửa theo. |
| P14 | **Nhận.** K3 dựng ca A01 quý, R5A, Q5 cộng phần D03 để chạm trần chung. |
| P15 | **Nhận.** §3.8: khoá băm là số mẻ của công thức đó trong tháng; tách thành đợt P0, ghi `CO-CHE-GAME.md` mục 6. |
| P16 | **Nhận.** Trân Bảo Các không bán pháp bảo; tiệm rèn bán món dải 2 và hộ thân dải 1–2; sửa `x01:92`. |
| P17 | **Nhận.** NPC không đeo món nhóm Đời (§3.7); K9 kiểm. |
| P18 | **Nhận một phần.** Giữ tháo miễn (ghi lý do), NPC đổi đồ miễn vì hiệu năng (ghi rõ), ghi chuyện mẻ 24 giờ (§3.1). |
| P19 | **Nhận.** Đỏ hồi thêm 3 điểm % máu như dữ liệu, bỏ Thế; hộ thân đã dùng vỡ khi đổi chủ (§3.5, §3.7). |
| P20 | **Nhận.** Đề xuất giây không trúng đòn thành luật chung của bước cứu gục, sửa lý do; §7 câu 6 hỏi chung cho mọi nguồn. |
| P21 | **Nhận.** Tiền tố `PB-`. |
| P22 | **Nhận.** Tách P5a, P5b; thêm `?pb=0`, bot biết đeo, gán ở `vong_doi.js`, khoá chữ; tổng ≈ 15 ngày. |
| P23 | **Nhận.** `TRAN.hsNpc` tính khi đổi đồ hoặc qua nấc, giữ tạm trong bộ nhớ. |
| P24 | **Nhận.** K7 đo gọn: đỏ ở nấc 12, suy màu theo phát huy, bốn món kiểm thêm ở nấc 8, 16; ghi tốc độ cần ở §5. |
| P25 | **Nhận.** Thiên Lôi Châu ×2,5, chịu nửa phòng ngự (tạm), kiểm lại khi `181` có hệ số máu trận. |

### Vòng 2 (người phản biện, 2026-12-23)

| mã | mức | lỗi | bằng chứng | đề xuất sửa |
|---|---|---|---|---|
| V1 | nặng | Luật cộng một chỗ `TRAN[k]` chỉ chạy cho chỉ số nhân có gốc khác 0 trong `NV`; hút máu, xuyên giáp gốc 0 bị ghi đè bằng phần công pháp; sát thương chuẩn, kháng, Thế tối đa, Thế đầu, hồi nội lực, dòng Đời không có trong `NV`. | `nv.js:12, 35, 47, 51`; `chien.js:208, 264`. | Chia nhóm chỉ số nhân, cộng điểm, móc riêng; báo `182` sửa luật 3. |
| V2 | nặng | Ưng Nhãn dựa vào gạt (đang tắt), Lưu Vân dựa vào lướt (không né được đòn). | `dau_tay.js:11, 203, 206–214, 216`; `181` §3.2. | Đổi sang đỡ trúng đòn và né bằng phím né. |
| V3 | nặng | Dòng điều kiện chỉ ở dòng phụ (vàng nửa, đỏ đủ), mà phần lớn đồ là trắng, xanh, nên mặt vui hầu như không tới tay. | §3.2, §3.8; `che_tac.js:17, 21, 25`. | Đưa điều kiện vào dòng chính, độ lớn theo phát huy. |
| V4 | nặng | §7 câu 7 (a) chưa đóng lách: tắt «hạ sát» rồi kết liễu sau trận vẫn lấy được hộ thân còn nguyên. | §7 câu 7; §3.7 mục 5; `ket_tran.js:40–68`. | Tắt thì không có nút kết liễu; thêm ca K5. |
| V5 | nặng | Sửa P2 chưa đủ: `p.bau` cũng đếm trong `p.tui`; bảng và mục 6 mâu thuẫn về bán; trả giá đọc `p.tui`; thiếu di vật thầy trò, tà đạo cướp một bảo vật, NPC lấy vật người chơi, bí cảnh thêm vật. | `co_duyen.js:26`; `tranh_doat.js:39–40`; `kiem_bac.js:41`; `ket_tran.js:70, 81, 100`; `truyen_thu.js:85–89`; `ta_dao.js:80`; `sinh_vai.js:64`; `bi_canh.js:79`. | Chốt một chỗ giữ, thêm các dòng, cho bán và mục 6 khớp nhau. |
| V6 | nhẹ | Pháp bảo của người chơi không vào `S.bau` nên không bị tin lan, không bị nhắm cướp. | `tin_lan.js:103`; `bi_canh.js:94–96, 151`. | Cho món vàng, đỏ vào `S.bau`, hoặc ghi là cố ý. |
| V7 | nhẹ | «Phần điều kiện đi qua trần» trái `182` §3.6 luật 2 và không làm được trong `NV` tĩnh. | 184 §3.3; `182` §3.6 luật 2. | Không vào bảng, ghi trần riêng. |
| V8 | nhẹ | Luật nửa: câu «hai món đỏ cùng chỉ số bị cắt» nay sai; chưa nói món nào là món thứ hai; dòng âm chưa rõ. | 184 §3.3, §3.1, K3. | Sửa câu; món lớn nhất tính đủ; ghi dòng âm. |
| V9 | nhẹ | Bảng món kích §3.3 còn «như trên» cho Thiên Lôi, Tụ Linh và câu dẫn «0,6 × món bị động cùng chỉ số». | 184 §3.3, §3.2, §3.6. | Sửa hai ô và câu dẫn. |
| V10 | nhẹ | §4 còn ghi phím F. | 184 §4. | Sửa thành G. |
| V11 | nhẹ | Trả lời P1 nói ghi `CAN-DUYET-LAI.md` nhưng chưa ghi. | `git diff --stat`. | Thêm dòng. |
| V12 | nhẹ | Ca trần chung K3 vế hai không dựng được (A01, R5A, Q5 cùng ranh r5) và phải qua phần D02 trước. | `182` §3.4, §3.5, §3.6; 184 K3. | Dựng A01 quý ở r4 + R5A ở r5, kẹp D02 rồi trần chung. |
| V13 | nhẹ | «9 món trùng cải mệnh A, B» đếm sai: 5 món trận trùng A, B, 4 món Đời trùng C. | 184 §3.3; `182` §3.5. | Sửa câu. |
| V14 | nhẹ | Cấm NPC đeo cả bốn món Đời là quá: Minh Tâm Châu, Hồi Xuân Ngọc có tác dụng với NPC. | `bi_tich.js:5, 115`; `xa_hoi.js:40`; `182` §3.7. | Chỉ bỏ hai món nghề. |
| V15 | nhẹ | Khoá băm vẫn cho «nhìn trước rồi đốt lượt» bằng giai thấp; `RNG.bam` thẳng bỏ qua phần lệch của mô phỏng. | 184 §3.8; `che_tac.js:113–115`; `rng.js:19–20`. | Thêm giai vào khoá; đi qua lớp `RNG` có lệch. |
| V16 | nhẹ | Không có luật chồng hiệu ứng kích cùng loại (ba Thúc Phong; năm Trấn Hồn khoá một người). | 184 §3.6; `181` §3.4. | Không cộng dồn; miễn mất nhịp 3 s. |
| V17 | nhẹ | Chữ màu «t» trùng trắng và tím. | 184 §3.7. | Dùng số 0–4. |
| V18 | nhẹ | K7 đo cả món Đời; K5 đã giả định §7 câu 7 chọn (a). | 184 K5, K7. | K7 chỉ đo món trận; K5 ghi theo từng lựa chọn. |
| V19 | nhẹ | Thợ rèn NPC: khách quyết đặt rèn bằng gì, màu ra sao chưa nói. | `nghe_phu.js:46–55`. | Gộp vào `mua_pb`; bảng màu theo bậc thợ. |
| V20 | nhẹ | Lý do NPC đổi đồ miễn tinh lực ghi sai. | `thang.js:12, 22`. | Ghi đúng lý do đơn vị. |
| V21 | nhẹ | P1 thiếu phân bố 52 công thức mới (`x11`, `100` §1); «khoá chữ 52 món» sai đơn vị; P1 một ngày là thấp. | `100` §1; `x11_phan_bo_cong_thuc.js`. | Thêm phân bố; sửa thành 13 loại; nâng lên 1,5–2 ngày. |
| V22 | nhẹ | `x01` xuất `cong_thuc` ở dòng 93 (vòng 1 sửa nhầm thành 92). | `x01_xuat_data_he.js:93`. | Sửa lại 93. |
| V23 | câu hỏi | Với luật «kém hai dải thì không kích», tán tu từ Hoá Kình không còn hộ thân dùng được ngoài đấu giá, bí cảnh, kho thế lực có suất. Cố ý không? | `che_tac.js:25`; 184 §3.5, §3.8; `155` §3.2c. | Ghi là cố ý, hoặc cho tiệm rèn khu cao bán hộ thân dải 3. |

Nhận xét chung của người phản biện: đa số trả lời vòng 1 đã sửa đúng; chỗ yếu còn lại là cách cộng chỉ số vào `NV` (V1), món «đổi cách đánh» (V2, V3) và đường đi của đồ NPC (V5).

### Vòng 2: người viết trả lời

| Mã | Trả lời |
|---|---|
| V1 | **Nhận.** §3.4 chia ba nhóm (nhân, cộng điểm, móc riêng); §4 thêm dòng báo `182` sửa luật 3. |
| V2 | **Nhận.** Ưng Nhãn theo đỡ trúng đòn, Lưu Vân theo né bằng phím né; ghi vì sao không dùng gạt, lướt. |
| V3 | **Nhận.** Điều kiện đưa vào dòng chính của ba món, có từ trắng, theo phát huy màu; dòng phụ là chỉ số nhỏ. |
| V4 | **Nhận.** §7 câu 7 (a): tắt «hạ sát» thì không có nút kết liễu; K5 ghi theo cả ba lựa chọn. |
| V5 | **Nhận.** Pháp bảo không đeo chỉ ở `p.bau` có `mau`, không đếm trong `p.tui`; bảng chuyển đồ thêm bốn dòng và trả giá hai chiều; bán và mục 6 khớp (bán qua nhánh riêng). |
| V6 | **Nhận.** Món vàng, đỏ của người chơi vào `S.bau`, cùng luật NPC. |
| V7 | **Nhận.** Dòng điều kiện không vào bảng (`182` luật 2), trần là số trong bảng cộng luật nửa, không chồng. |
| V8 | **Nhận.** Câu «Cách đặt đỉnh» sửa; món lớn nhất tính đủ, không theo thứ tự ô; dòng âm nhân màu, giảm dải, theo luật nửa. |
| V9 | **Nhận.** Hai ô và câu dẫn sửa. |
| V10 | **Nhận.** |
| V11 | **Nhận.** Ghi vào `CAN-DUYET-LAI.md` trên nhánh này. |
| V12 | **Nhận.** K3 dựng ca A01 quý ở r4 + R5A ở r5, kẹp 32 ở D02, cộng 20 của D03, cắt ở 45. |
| V13 | **Nhận.** |
| V14 | **Nhận.** NPC chỉ không đeo hai món nghề; Minh Tâm, Hồi Xuân xếp như C05, C07. |
| V15 | **Nhận.** Khoá có giai nguyên liệu chính; đi qua lớp `RNG` có lệch (chỗ dùng chưa kiểm). |
| V16 | **Nhận.** §3.6: không chồng, miễn mất nhịp 3 s. |
| V17 | **Nhận.** Số màu 0–4. |
| V18 | **Nhận.** |
| V19 | **Nhận.** Đặt rèn qua `mua_pb`; màu theo bậc thợ (tạm). |
| V20 | **Nhận.** |
| V21 | **Nhận.** P1 thêm phân bố, khoá chữ theo loại, 2 ngày; tổng ≈ 16. |
| V22 | **Nhận.** |
| V23 | **Nhận, chọn sửa:** tiệm rèn khu T2, T1 bán thêm hộ thân dải 3 trắng, xanh; dải 4–5 vẫn qua thế lực, đấu giá, bí cảnh. |

Hết hai vòng. Không còn dòng nào hai bên cãi; các câu cần người dùng quyết nằm ở §7.
