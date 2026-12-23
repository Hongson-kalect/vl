# 181 — Chiến đấu: trận tự diễn có mốc quyết định, nhiều người, một lõi cho người chơi và NPC (đặc tả, 2026-12-23)

> **Trạng thái: bản nháp, chờ người dùng quyết §7.** Phiếu D01 (`CAN-VIET-DAC-TA.md`). Viết trên Claude Duet, không chạy được giao diện; số đo ở §2.4 chạy trong Node bằng chính `demo/he/chien.js`. Mọi số **tạm**.
> Nhãn: **[ND]** người dùng đã nói hoặc chốt · **[Claude]** đề xuất, được sửa hoặc bác · **[Mã]** đã mở mã kiểm ngày 2026-12-23 · «chưa kiểm» = chưa mở mã ra xem.
> Nối: `96` (5 Slot, Thế, vỡ Thế), `105` §2–§3, §9f–§9h (chỉ số, binh khí, đã code), `122`–`124` (đấu tay, bản thử), `123` §5 (gộp luật), `chien_dac_ta.md`, `37` / `ket_tran.js` (kết trận), `126` §14.3 / `nho.js` (giao tranh NPC), `34` §5 (hộ thân), `139` + `can_nhac.js` (CN). Trỏ sang D02 (cải mệnh), D03 (pháp bảo).

## 1. Đích

Người chơi **thắng nhờ chuẩn bị và đọc tình thế**, không nhờ phản xạ, và không bị một nấc chênh quyết sẵn kết quả:
- Trước trận: chọn bộ chiêu, thứ tự Slot, thế đánh, thuốc, đồng đội, lúc ra tay (đánh lén, chọn chỗ). Đây vẫn là phần chính, như `96` §2 «quyết định nằm ở bước chuẩn bị».
- Trong trận: vài **mốc** dừng lại cho người chơi quyết một việc lớn (đổi thế, dùng món, đổi mục tiêu, bỏ chạy, xin tha, tha cho địch). Một ngón tay trên điện thoại làm được.
- Đánh được **nhiều người**: bầy thú, toán phỉ, có hộ vệ hay đồng đội đi cùng.
- **NPC đánh theo cùng luật**: cùng mốc, cùng lựa chọn, chọn bằng `CN`. Trận NPC với NPC mà người chơi không thấy ra kết quả khớp với khi người chơi đứng vào chỗ một bên.
- Chênh cảnh giới **vẫn đáng sợ**: hơn một đại cảnh giới gần như chắc thắng; hơn một tiểu nấc là lợi rõ, nhưng chuẩn bị tốt bù được.

Người chơi làm khác đi so với bây giờ: trước trận phải nghĩ «đánh ai, đánh cùng ai, chạy đường nào»; trong trận có lý do để nhìn thanh máu và Thế; thua không phải lúc nào cũng là gục, vì chạy hay xin tha giữa chừng là lựa chọn thật.

## 2. Hiện trạng [Mã]

### 2.1 Trận của người chơi: `demo/he/chien.js`, `demo/ui/tran_ui.js`
- `CHIEN.danhThuan(ta, dich, opt)` là hàm thuần: **một đấu với một**, thời gian thực bước 0,05 s, tối đa 90 s. Mỗi lượt (0,9 s × nhịp binh khí, theo AGI) một hành động: quét Slot → chiêu đủ hồi chiêu, nội lực và qua ngưỡng an toàn Thế thì ra, không thì đánh thường. Thế, vỡ Thế (khựng 1–4 s, có trần mất máu), khiên, kình, hướng binh khí A/B, Chu Thiên, Linh Giác, ngoại vật tự dùng dưới ngưỡng máu (tối đa 4).
- `CHIEN.danh(opt)` dựng hai bên từ `S`, đánh xong mới trả `kq` (mảng `nhip`). `veTran` diễn lại `kq.nhip` theo thời gian thật (×1/×2/×4, «Xem ngay»). **Người chơi không làm gì được trong lúc diễn**, vì trận đã tính xong.
- `taDich(opt)` dựng địch theo độ khó (`CF.bac`: bậc, số chiêu, phẩm, tầng) từ kho kĩ năng cùng dải, hạt theo tên. **Với NPC có tên, chỉ lấy tính cách để đặt ngưỡng Thế (`nguongNpc`) và thế lực (`theLuc`) để chọn kho chiêu; công pháp thật của NPC (`p.kn`) không được dùng.** Địch không dùng ngoại vật (`dungVatLuc` bỏ qua mọi bên không phải người chơi). Trận với NPC ở `demo.js:262` lấy nấc `p.nac + 2` (+1 nếu hiếu thắng), không phải nấc thật.
- Mọi nơi gọi trận đi qua `battle(kho, ten, lv, o)` ở `demo.js` (khoảng 20 chỗ: sự kiện, săn, bí cảnh, tỉ thí, truy sát, cổng, tổ đội, tình hình nơi). Hàm này bị bọc nhiều lớp: `ket_tran.js` (kết trận), `di_san.js` (xẻ thịt). Hộ vệ (`ho_ve.js`) **không bọc** `battle`: nó là lối gọi riêng `window.gaySu`, chỉ truy sát, ẩn ý, mô phỏng, tà đạo dùng; trận sự kiện và săn không có hộ vệ. Mọi nơi gọi dùng kết quả ngay trong cùng lượt, và `CHIEN.danh` ghi `S` (máu, vật, thuần thục) trước khi diễn.
- Dữ liệu kĩ năng: 488 món, `hieu_ung_chu_dong[].muc_tieu` chỉ có `don` (347) và `ban_than` (141). **Không có đòn đánh nhiều người.** Hướng «Trường côn: quét thêm 1 địch» đang ghi «chưa có tác dụng» (`105` §9h, người dùng chốt giữ chờ trận nhiều địch).

### 2.2 Nhiều người hiện được «gộp» bằng mẹo
- Bầy thú (`di_san.js`): một đấu thủ duy nhất, chỉ số × `1 + bayHs × (số con − 1)`, hoặc +1 nấc mỗi con thêm.
- Tổ đội săn (`to_doi.js`): đội có người chơi thì «đồng đội làm yêu thú yếu đi» (chưa kiểm chi tiết hệ số).
- Hộ vệ (`ho_ve.js`): xác suất logistic theo chênh nấc, thắng thì người chơi khỏi đánh, thua thì người chơi đánh với địch −1 nấc.

### 2.3 Trận giữa NPC: `nho.js` (`NHO.gt`)
- Không dùng `chien.js`. Tối đa 5 hiệp; mỗi hiệp mỗi bên mất `0,28 × 2 × sức đối phương / tổng sức × (0,6–1,4)` máu (thang 0–1). Sức = `XH.sm(p)` = `NV.boi(nấc)` × thưởng nghề binh khí, đan, chỉ số vĩnh viễn, thương thế; **không tính công pháp đang biết**.
- Giữa trận bên máu dưới 45 % chọn: đánh tiếp, chạy, uống thuốc, bùa thoát, tung độc, xin tha. **Chọn bằng một bảng điểm viết riêng trong `nho.js`, không qua `CN`**, trái quy tắc ở `CLAUDE.md`. Chạy thoát theo chênh nấc. Người thắng chọn tha, giết, bắt, cướp, cũng bằng bảng riêng.
- `NHO.gt` được gọi từ báo thù, bắt cóc, sinh tử (`hau_qua.js`), ám sát, tà đạo, hợp đồng. Ngoài nó còn **nhiều chỗ khác tự ra thắng thua** bằng công thức riêng: `XH.danh` (so một lần `sm × (0,6–1,4)`, `xa_hoi.js:41`, dùng cho thách đấu `XH.thach`), `to_doi.js:42` (`s² / (s² + b²)`), `di_san.js`, `nho.js:221, 242`. `XH.sm` có ở 16 file.

### 2.4 Đo chênh nấc (Node, 2026-12-23, `danhThuan` với hai địch cùng kiểu «vừa», 80 trận mỗi ô; `NHO.gt` bản rút không có quyết định giữa trận, 4.000 trận)

| Cặp | `chien.js` (người chơi) | `NHO.gt` (NPC) |
|---|---|---|
| cùng nấc (3, 6, 8, 12) | 44–59 % | 49–51 % |
| kém 1 tiểu nấc (3→4, 6→7, 9→10, 12→13) | 9–15 % (8→9: 3 %) | 21–22 % |
| kém 1 đại cảnh giới (4→5, 7→8, 11→12) | 0 % | 2 % |
| cùng nấc, một bên mọi chỉ số ×1,05 / ×1,1 / ×1,2 | bên mạnh thắng 66–75 % / 80–85 % / 93–98 % | — |

- Hai bộ tính **không khớp**: chênh một tiểu nấc, NPC yếu hơn thắng 1/5 trận khi đánh NPC, nhưng chỉ 1/10 hoặc ít hơn khi người chơi ở vị trí đó.
- Vì sao `chien.js` dốc: một trận có vài chục đòn, nhiễu mỗi đòn chỉ ±10 %, nên **lợi nhỏ cộng dồn thành thắng gần chắc** (lợi 10 % chỉ số đã thắng 4/5). Đã thử trong Node, mỗi cách 80 trận mỗi ô, tắt từng phần: đổi giảm sát thương sang không phụ thuộc công kẻ đánh, bỏ phần chính xác / né tăng theo nấc, tắt Thế gây ra, tăng nhiễu lên ±30 %. **Không cách nào đưa bên kém một tiểu nấc lên quá 24 %** (từ 6–18 %). Dốc nằm ở chính tỉ lệ chỉ số giữa hai bên, không ở một công thức riêng.
- Bảng trên dựng hai bên **khác bộ chiêu**. Người phản biện đo thêm (§8 P5): cùng bộ chiêu, chỉ khác một tiểu nấc, bên yếu thắng 0–2 %; cùng nấc mà khác bộ chiêu thì 0–100 %. Bộ chiêu xoay kết quả mạnh ngang một nấc.
- «Vách đá» ghi ở `test_case/so_lieu_tinh_chinh.md` (người chơi đầy ngưỡng thắng 100 % cùng nấc, thua 0 % ở nấc trên) còn do địch dựng ở 0,9 chỉ số (`CF.dichGoc`) và bộ chiêu hai bên khác nhau, không chỉ do nấc.

### 2.5 Kết trận, hộ thân
- `ket_tran.js`: trận đánh tới khi một bên **gục, không chết**. Sau đó bên gục chọn chịu chết / trả giá / cầu xin theo tính cách, bên thắng chọn kết liễu / tha / nhận giá. Thua NPC tà ác ghét mình thì bị ra tay độc.
- Ô hộ thân (`34` §5, đã chốt): cứu trước đòn gây tử vong, mỗi trận một lần. **Chưa có món nào** (`chien_dac_ta.md` §6).
- Thu liễm trong trận còn trong `CHIEN` (`opt.thuLiem`) nhưng `battle` luôn truyền `false` (`ket_tran.js` đã bỏ công tắc).

### 2.6 Đấu tay: `thu_tran_3d/` (bản thử riêng, không nối demo)
Nhìn chéo, WASD, hai chuột, đỡ, né, lướt, chiêu Q E R, đánh nhiều địch (`122`). Đo bằng máy chơi (`122` cuối file, `124`): lối «đỡ né + chiêu» thắng 36–76 % tuỳ độ khó máy, trận 31–47 s. Three.js tải từ mạng, chưa có bản điện thoại.

## 3. Thiết kế

### 3.1 Ba lớp tính, một luật [Claude]

| Lớp | Dùng khi | Tính thế nào |
|---|---|---|
| **T1 tự diễn** | Mọi trận có người chơi; mô phỏng Sổ thiên cơ | `chien.js` mở rộng: nhiều đấu thủ, mốc quyết định (§3.3) |
| **T0 tính nhanh** | Trận NPC với NPC không có người chơi | Công thức sức + hiệp như `NHO.gt`, hệ số **hiệu chỉnh theo T1** (§3.6) |
| **T2 đấu tay** | Chưa vào EA (xem §7 câu 1) | `thu_tran_3d/`; nếu vào sau, chung chỉ số, chung kết quả `kq` |

Cùng một bộ «đấu thủ» (máu, Thế, nội lực, chỉ số, Slot, kình, binh khí, thế đánh) cho cả ba lớp. NPC có tên dựng đấu thủ từ **công pháp thật** `p.kn`: NPC chưa có danh sách đang vận hay thức hải, nên dùng luật chọn Slot đơn giản (một võ kĩ tầng cao nhất làm đánh thường; công pháp, tâm pháp xếp theo phẩm rồi tầng, đủ số Slot của đại cảnh giới); thiếu loại nào thì bù loại đó theo bậc như `taDich`. Cộng đủ hệ số mà `XH.sm` đang tính (thương, nghề binh khí, đan, chỉ số vĩnh viễn) và dùng **nấc thật**. Đồ phòng thân `p.vat` (thuốc, bùa thoát, độc) vào ô ngoại vật của NPC. Mô phỏng Sổ thiên cơ phải dùng T1 với «tự quyết» (§3.3), vì nó báo trước trận thật: báo theo T0 mà đánh theo T1 thì lời báo sai.

### 3.2 Thế đánh [Claude]
Thay ô «ngưỡng an toàn 0 / 30 / 50 %» hiện có bằng ba **thế đánh** có tên, cùng số bên dưới:
- **Công**: ngưỡng Thế 0; Slot ưu tiên chiêu sát thương; không tự dùng khiên khi còn trên 50 % Thế.
- **Vững**: ngưỡng 30 % (mặc định, như nay).
- **Thủ**: ngưỡng 50 %; ưu tiên khiên và chiêu hồi Thế; sát thương ra −10 %, Thế nhận −10 % (tạm).

Chọn ở «Chuẩn bị trận» và đổi được ở mốc. NPC chọn thế đầu trận bằng tính cách như `nguongNpc` hiện có, đổi ở mốc bằng `CN`.

### 3.3 Mốc quyết định [Claude]
Trận vẫn tự diễn. Tới một mốc, trận **dừng**, người chơi thấy một bảng nhỏ và chọn một việc; trận chạy tiếp từ đúng chỗ đó.

**Mốc xảy ra khi** (mỗi loại một lần mỗi trận, tối đa 3 mốc chủ động mỗi trận, tạm):
1. Máu mình lần đầu dưới 50 %.
2. Mình vừa hết khựng sau vỡ Thế, hoặc địch đang mục tiêu vừa vỡ Thế.
3. (Nhiều người) một người bên mình hoặc bên kia gục.
4. Địch xin tha (§3.5). Mốc này luôn hỏi, không tính vào 3.

**Lựa chọn ở mốc** (mỗi mốc chọn một):

| Lựa chọn | Tác dụng |
|---|---|
| Đánh tiếp | Không đổi gì |
| Đổi thế | Công / Vững / Thủ (§3.2) |
| Dùng món | Chọn một món trong 4 ô ngoại vật, dùng ngay (khoá 0,5 s như nay) thay vì đợi tự dùng dưới ngưỡng. Bùa thoát = bỏ chạy chắc thoát; độc = gây mất máu như `NHO.gt` đang có |
| Đổi mục tiêu | (nhiều người) đánh kẻ khác: yếu nhất, mạnh nhất, kẻ cầm đầu, hoặc chọn tên |
| Bỏ chạy | §3.5 |
| Xin tha | §3.5 |
| Bảo đồng đội rút | (nhiều người) đồng đội bỏ chạy trước, mình ở lại cản |

**Tự quyết:** ở «Chuẩn bị trận» có ô «Khi tới mốc»: *Hỏi tôi* / *Tự quyết: liều* / *Tự quyết: cân* / *Tự quyết: giữ mạng*. Trận chạy ngầm (tua nhanh sự kiện, tu dài ngày, mô phỏng, khi người chơi bấm «Xem ngay») luôn tự quyết theo ô này. Tự quyết của người chơi dùng cùng hành động `CN` với NPC, thay tính cách bằng ba hồ sơ cố định: liều = như `dung_cam` 1; cân = không tag nào (mọi hệ số 1); giữ mạng = như `nhat_gan` 1.

**Nơi nào được hỏi:** chỉ trận mở từ một nút trên màn hình (sự kiện, săn, tỉ thí, bí cảnh, nhận lời thách). Trận chen ngang lúc tua nhanh, tu dài ngày, mô phỏng, chặn đường lúc sang tháng chạy đồng bộ với tự quyết như nay. Muốn hỏi thì `battle` phải đổi sang «vào trận / kết trận» có hàm gọi lại, và phần sau trận của `ket_tran.js`, `di_san.js`, `to_doi.js`, `demo.js` (tua nhanh) dời vào một chỗ chạy khi trận kết; `CHIEN.danh` ghi `S` lúc trận kết, không trước khi diễn (đợt A2, §5).

**NPC ở mốc:** cùng các mốc, cùng lựa chọn, chọn bằng `CN.quyet` (§3.7).

**Tất định:** hạt của trận = băm(hạt ván, tháng, số thứ tự trận trong tháng, id đối thủ). Lựa chọn ở mốc là đầu vào, ghi vào `kq.moc`. Khi vào trận ghi `S.tran_do = {hạt, ảnh đấu thủ lúc vào, moc: []}` và tự lưu vào ô tự động; trong trận khoá lưu tay. Nạp ván đang ở giữa trận thì diễn lại từ đầu với các lựa chọn đã ghi, rồi hỏi tiếp từ mốc chưa chọn. Hệ quả: không gieo lại được may rủi bằng nạp ô tự động. Nạp một ô tay cũ hơn rồi đánh lại vẫn dò được lựa chọn (giới hạn ở §4).

**Cách làm cho T1:** `danhThuan` hiện chạy liền một mạch. Đổi thành chạy tới mốc thì trả trạng thái dừng; giao diện diễn tới đó, hỏi, rồi gọi chạy tiếp với lựa chọn. Diễn lại vẫn dựa trên `kq.nhip`. Phần khó không ở `tran_ui.js` mà ở nơi gọi `battle` (đoạn «Nơi nào được hỏi» ở trên).

### 3.4 Nhiều người, đồng đội [Claude]
- **Quy mô EA:** bên người chơi tối đa 3 (bạn + 2), bên kia tối đa 5 (tạm; xem §7 câu 4).
- **Ai là đồng đội:** hộ vệ đi cùng (`ho_ve.js`; vào **mọi** trận có người chơi khi đang theo, không chỉ trận qua `gaySu`), người trong tổ đội săn (`to_doi.js`), người cùng phe mà sự kiện ghi rõ. Đồng đội là NPC thật, tự chọn ở mốc bằng `CN` theo tính cách của họ; người chơi chỉ ra được hai lệnh chung: mục tiêu ưu tiên và «rút». Đồng đội nhát có thể chạy trước (như `to_doi.js` đang ghi hận kẻ chạy trước).
- **Chọn mục tiêu:** mặc định đánh kẻ đang đánh mình; không ai đánh mình thì kẻ máu % thấp nhất. Không có cự ly, vẫn sân 2D tĩnh (`96` §1).
- **Bị vây:** từ kẻ thứ hai cùng đánh một người, Thế người đó nhận +15 % mỗi kẻ thêm, tối đa +45 % (tạm). Đánh một chọi ba vì vậy thua nhanh vì vỡ Thế, không chỉ vì máu.
- **Đòn quét:** thêm giá trị `muc_tieu: 'quet'` (trúng mục tiêu chính và một kẻ bên cạnh, kẻ thứ hai ×0,6). Công pháp không có binh khí (188 công pháp đều `binh_khi: null`), nên: chiêu đầu của võ kĩ gậy, đao, thương (đánh thường) có tỉ lệ quét theo binh khí; công pháp gán bằng script theo tên (quét, toàn, lốc, phong…), khoảng 15–20 món (tạm); hướng «Trường côn» cho mọi đòn gậy quét. Không thêm đòn đánh cả bầy.
- **Bầy thú:** mỗi con một đấu thủ (con đầu đàn đủ sức, con thường yếu hơn theo `hs` của loài), thay cho cách nhân chỉ số một đấu thủ. Tổ đội và hộ vệ đi cùng vào trận như đồng đội, bỏ hai mẹo ở §2.2. Hộ vệ ẩn vẫn có thể tới chậm: vào trận ở mốc đầu tiên nếu kịp.
- **Kết trận nhiều người:** bên nào hết người đứng được thì thua. Người gục giữa trận nằm đó tới hết trận; sau trận mỗi người gục đi qua `ket_tran.js` như nay (bên thắng xử từng người).

### 3.5 Bỏ chạy, xin tha, tha giữa trận [Claude]
**Bỏ chạy:**
- Thoát được hay không là kết quả thế giới, dùng xác suất có hạt: `p = kẹp(0,5 + 0,8 × (tốc mình / tốc kẻ đuổi nhanh nhất − 1) − 0,1 × (số kẻ đuổi − 1) + địa hình − 0,15 × số lần đã chạy hỏng trong trận, 0,1; 0,9)`. Địa hình: rừng, núi, phố đông +0,15; đồng trống, trong nhà −0,1 (tạm; nơi chưa có thẻ địa hình thì 0).
- Đang khựng vì vỡ Thế thì không chạy được.
- Hỏng: mất 1 s, đòn kế nhắm mình trúng thẳng (không né, không đỡ).
- Thoát: mình thua trận, không bị xử ở `ket_tran.js`. Kẻ thắng nhặt một phần bạc mang theo (xem §7 câu 5; bạc gửi tiền trang `tien_trang.js` không mất), danh tiếng «bỏ chạy» lan như tin thường. Kẻ thắng có thù thì vẫn dùng luật truy sát có sẵn (`truy_sat.js`, `UL.ghi` nhớ mặt).
- Đồng đội: khi mình chạy thoát, đồng đội còn lại tự chọn ở mốc kế (thường cũng chạy). Mình chạy trước đồng đội thì họ ghi hận như `to_doi.js`.

**Xin tha giữa trận:**
- Mỗi bên tối đa một lần mỗi trận. Bên xin dừng tay một lượt; bên kia gặp mốc 4 và chọn **nhận** hoặc **không**.
- Nhận: trận dừng, bên xin coi như gục nhưng **không mang thương nặng thêm** (chỉ thương theo máu còn); chuyển sang `ket_tran.js` ở bước bên thắng chọn (tha / nhận giá / kết liễu). Kết liễu người đã xin tha bị tính nặng hơn ở danh tiếng và lương tâm (`luong_tam_gay`).
- Không nhận: đánh tiếp; bên xin mất 20 % Thế tối đa (đã lộ ý thua, tạm).
- Người chơi cũng xin tha được; NPC quyết nhận hay không bằng `CN`.

**Dừng tay:** khi địch còn dưới 25 % máu (tạm), ở mốc kế người chơi có thêm lựa chọn «Dừng tay»: trận kết, mình thắng, địch **rút đi**: không kết liễu, không lục soát, chỉ tha hoặc nhận giá. Dùng cho người muốn thắng mà không đánh tới gục (thay công tắc thu liễm cũ). Không cho dừng tay chỉ vì địch vỡ Thế, vì gần như trận nào địch cũng vỡ Thế khi còn nhiều máu (§8 P2).

**Thứ tự khi một đòn làm máu về 0** (chung cho D02, D03; khi nào đòn đó tính là «gây tử vong» thì theo §7 câu 6, đề xuất: chỉ khi bên kia có ý giết):
1. Đòn làm máu ≤ 0.
2. Cải mệnh loại «không chết» (D02) nếu có và trận này chưa dùng.
3. Không có thì pháp bảo hộ thân (`34` §5, D03) nếu còn lần dùng.
4. Mỗi người mỗi trận **chỉ được cứu một lần** bởi bước 2 hoặc 3 (bước 2 trước để khỏi hao pháp bảo, như phiếu D03 ghi).
5. Không được cứu thì gục.
6. Hết trận mới tới `ket_tran.js`. Theo đề xuất §7 câu 6: trận mà bên kia có ý giết (sinh tử, ám sát, kẻ tà ác hay tàn bạo ghét mình, đúng điều kiện «ra tay độc» của `ket_tran.js`) thì đòn làm gục là đòn gây tử vong, hộ thân cứu và trận đánh tiếp; trận thường (săn, tỉ thí, đấu tập) không kích, để món 1–3 lần cả đời không bị đốt ở mọi trận thua.

### 3.6 Chênh nấc và khớp T0 với T1 [Claude]
**Đường đích** (theo §7 câu 2, đề xuất phương án «vừa»), đo bằng hai bên cùng kiểu dựng, cùng chuẩn bị:

| Chênh | Bên yếu thắng |
|---|---|
| cùng nấc | 40–60 % |
| kém 1 tiểu nấc | 15–25 % |
| kém 2 tiểu nấc | 3–10 % |
| kém 1 đại cảnh giới | ≤ 3 % |
| kém 1 tiểu nấc nhưng chuẩn bị tốt hơn rõ (khắc kình, đan trận, đánh lén, thế hợp) | 35–50 % |

**Cần trước** (D02, D03, D04 đều cộng vào sức; bảng trần chung đặt ở D02): đường này tính trên chỉ số gốc + công pháp. Phần cộng thêm từ cải mệnh, pháp bảo, nhánh võ đạo nằm trong «chuẩn bị», nên trần ở D02 phải giữ được dòng cuối bảng trên, không để chuẩn bị vượt luôn một đại cảnh giới.

**Núm chỉnh cho T1: nén chênh tiểu nấc trong trận** (bàn cơ chế, số để đợt đo). Khi hai bên **cùng đại cảnh giới**, lúc vào trận chỉ số của bên cao nấc hơn nhân thêm `(boi(nấc thấp) / boi(nấc cao))^(1 − α)`. Ngoài trận, hồ sơ, tu hành, bảng `105` không đổi. Khác đại cảnh giới thì không nén, nên bước nhảy đại vẫn nguyên.
- Đã thử trong Node (100 trận mỗi ô, bên cao nấc bị nén chỉ số, chưa nén bộ chiêu):

| α | kém 1 tiểu (3→4, 6→7, 9→10, 12→13) | kém 2 tiểu (9→11) | kém 1 đại (3→5) |
|---|---|---|---|
| 1 (như nay) | 8–14 % | 0 % | 0 % |
| 0,6 | 19–40 % | 10 % | 0 % |
| 0,4 | 33–52 % | 31 % | 0 % |

- Phương án «vừa» ở §7 câu 2 ứng với α khoảng 0,6–0,7 (tạm). Chênh 6→7 cao hơn các cặp khác vì địch nấc 7 chưa có thêm bộ chiêu mới; đợt đo E xem lại cả phần chiêu theo nấc của `taDich`.
- Đổi được: người chơi vừa đột phá một tiểu nấc thấy mình mạnh hơn rõ trên hồ sơ, nhưng trong trận với người cùng đại chỉ lợi một phần. Cái lợi đầy đủ còn ở tu hành, việc làm, đột phá đại cảnh giới.
- Cách khác đã thử và **bỏ** (không đủ tác dụng, §2.4): đổi công thức giảm sát thương, tăng nhiễu đòn, bỏ tăng chính xác theo nấc.

**T0 theo T1:** T0 dùng `P(A thắng) = 1 / (1 + (sức B / sức A)^k)`, sức tính từ cùng đấu thủ (§3.1) **sau khi đã nén** như T1 (cùng một hàm «sức trong trận»), thay cho `XH.sm` chỉ có nấc. Nhiều người ở T0: sức mỗi bên = tổng sức các thành viên, trừ hệ số vây (tạm). Mốc ở T0 chỉ có máu dưới 50 % và xin tha (T0 không có Thế); bỏ chạy, dùng món, xin tha như T1. Chuyển sang T0 dần mọi chỗ ra thắng thua giữa NPC (§2.3): đợt E làm `NHO.gt`, `XH.danh`, `to_doi.js`; `di_san.js`, `nho.js:221, 242` ghi «Để sau». `k` lấy bằng cách chạy T1 hàng loạt (script mới `tools/he/x30_hieu_chinh_t0.js`), ghi vào `CF`. Vòng hiệp của `NHO.gt` giữ để còn mốc giữa trận cho NPC, nhưng sát thương mỗi hiệp chia theo `sức^k` để tổng thể ra đúng `P`. Khi T1 đổi số (D02–D04, đợt chỉnh số sau Có 1), chạy lại script.

### 3.7 NPC chọn bằng `CN` [Claude]
- Một hành động `CN` cho mỗi lựa chọn ở mốc (`tran_tiep`, `tran_the_cong`, `tran_the_thu`, `tran_mon`, `tran_chay`, `tran_xin`, `tran_nhan_xin`, `tran_tu_choi_xin`). Trận NPC–NPC ở T0 và trận có người chơi ở T1 gọi cùng các hành động này.
- Dùng lại yếu tố có sẵn: `ngai_danh` (ngại bị thương), `viec_nguy` (nguy mất mạng, độ lớn = khả năng gục × giá trị mạng), `ket_thu`, `ham_vat` (giá đòi khi nhận xin tha), `ha_gian` (thù sâu thì không nhận), `luong_tam_gay`, `lay_duoc`, `muon_thu`.
- Yếu tố mới (thật sự chưa có): `nhuc_bo_tran` (mất mặt khi chạy hay xin tha; khuếch đại bởi `hieu_thang`, `hu_vinh`, `tu_trong`; nhẹ với `nhat_gan`, `so_hai`) và `loi_thang` (cái được nếu thắng trận này: món tranh, bạc, suất, mục tiêu hợp đồng).
- Bỏ bảng điểm riêng giữa trận và lúc xử kẻ thua trong `nho.js` §giao tranh, và bảng ngưỡng tag của `ket_tran.js` (`KT.thang` bên gục chọn chịu chết / trả giá / cầu xin, `KT.thua` ra tay độc), thay bằng `CN`. Chỉ gọi `CN` ở mốc, tối đa vài lần một trận. Số hiện có của bảng cũ dùng làm điểm khởi đầu để đo lại tần suất (chạy, xin tha, giết) không lệch xa mốc ở `so_lieu_tinh_chinh.md`.

### 3.8 Màn hình [Claude]
- **Chuẩn bị trận** (đã có): thêm thế đánh, ô «Khi tới mốc», mục tiêu ưu tiên, danh sách đồng đội sẽ theo.
- **Màn trận:** bên trái bên mình, bên phải bên kia, mỗi người một thẻ nhỏ (tên, nấc thấy được theo luật nhìn thấu `uoc_luong.js`, binh khí, các chiêu đã thấy ra, máu, Thế, dấu khựng / khiên). Bảng mốc có một dòng ước lượng «ta / địch» theo cùng luật nhìn thấu. 1 đấu 1 vẫn như nay. Thanh máu trên cùng **không** được lộ kết quả trước khi diễn tới (lỗi ghi ở `test_case/chien_dau.md` A11).
- **Bảng mốc:** hiện từ dưới lên, một câu nói chuyện gì vừa xảy ra, 3–6 nút lớn, nút mặc định sáng (theo «Tự quyết» đang đặt). Một ngón tay bấm được. Giữ nút ×1/×2/×4 và «Xem ngay» (Xem ngay = tự quyết mọi mốc còn lại).
- **Chữ:** mọi câu mới viết theo mã khoá (`166` §3.8): `tran.moc.mau_duoi_nua`, `tran.chon.chay`, `tran.ket.chay_thoat`…

### 3.9 Dữ liệu cần thêm
- `CHIEN.CF`: `the_danh` (ba thế), `moc` (điều kiện, số tối đa), `vay` (Thế nhận mỗi kẻ thêm, trần), `quet` (hệ số kẻ thứ hai), `chay` (các hệ số §3.5), `xin` (mất Thế khi bị từ chối), `t0.k`.
- `S.chuan_bi`: `the`, `tu_quyet`, `uu_tien`.
- Kĩ năng: giá trị `muc_tieu: 'quet'` (script, `x01` xuất lại).
- `kq`: thêm `ben` (danh sách đấu thủ mỗi bên), `moc` (lựa chọn từng mốc), `chay`, `xin`, `cuu` (ai được cứu, bằng gì). Giữ các trường cũ để `tran_ui.js` và nơi gọi `battle` không gãy.
- `battle(kho, ten, lv, o)`: thêm `o.dongDoi` (danh sách NPC), `o.dich` (danh sách địch khi nhiều). Thiếu thì như nay.

### 3.10 Để sau
- Đấu tay (T2) làm chế độ tuỳ chọn, nếu §7 câu 1 chọn vậy.
- Xem NPC đánh nhau tại chỗ (đứng xem tỉ thí bằng T1).
- Địa hình trong trận (đá, đầm, vùng đỏ của `107`), ám khí ném nhiều người, trói, thú cưỡi trong trận (`39`).
- Nộ, tuyệt kĩ (`96` §1, `123` §3).
- Đổi thứ tự Slot giữa trận (mốc chỉ đổi thế).

## 4. Đụng gì với luật đã chốt

| Luật | Nguồn | Đụng thế nào | Cách xử |
|---|---|---|---|
| Tự đánh tính thẳng từ chỉ số, không diễn lại từng đòn; mô phỏng và NPC cũng vậy | `123` §5 [ND 2026-12-14] | **Mâu thuẫn một phần.** Trận người chơi và mô phỏng ở đây diễn từng đòn (T1). Lúc chốt, đấu tay là cách chơi chính và tự đánh chỉ là phụ | NPC với NPC vẫn tính thẳng (T0), đúng chốt. Trận người chơi và mô phỏng theo T1: **đưa lên §7 câu 1**, không tự bỏ luật cũ |
| Hướng tự điều khiển, nhìn chéo, đánh nhiều địch | `122` [ND 2026-12-13] | Đặc tả này không bỏ: nhiều địch có ở T1; đấu tay để T2 | §7 câu 1 |
| Tu luyện không gắn chiến đấu; đại đột phá không đòi thắng | `144` §1 [ND] | Không đụng. Không có mốc, buff hay thưởng tu từ trận ngoài cái đã có (thuần thục kĩ năng `KN.tu` thực chiến) | — |
| NPC cùng luật, chọn bằng `CN`, không cổng cứng + xúc xắc | `CLAUDE.md`, §0 phiếu [ND] | `nho.js` đang trái luật (bảng điểm riêng). Chạy thoát dùng xác suất là **kết quả thế giới**, đúng luật | §3.7 sửa `nho.js` |
| Kết quả tất định theo hạt ván | §0 phiếu [ND] | Mốc thêm đầu vào giữa trận | §3.3: hạt trận cố định, lựa chọn ghi trong `kq.moc` |
| 5 Slot, Thế, vỡ Thế, khiên, ngưỡng an toàn | `96` §5, `105` §9f [ND] | Giữ. Ngưỡng an toàn đổi tên thành thế đánh, cùng số | §3.2 |
| Trường côn giữ, chờ trận nhiều địch | `105` §9h [ND] | Nay có tác dụng | §3.4 |
| Kết trận không lấy mạng; bên thua chọn trước | `ket_tran.js`, `KE-HOACH-MO-KHOA` §7 [ND] | Giữ. Xin tha giữa trận và «Dừng tay» đi vào đúng luồng này | §3.5 |
| Hộ thân: ô riêng, cứu trước đòn gây tử vong, mỗi trận một lần | `34` §5 [ND] | «Đòn gây tử vong» trong game hiện là đòn **làm gục** (không ai chết trong trận). Ghi rõ như vậy | §3.5 thứ tự |
| Thế đỡ máu ở thôn | `121` §13 (`cf.the_do`) | Hai luật Thế song song; `123` §4 đã đề nghị bỏ | Khi thôn vào game chính (phiếu D06) dùng luật chung; không sửa ở D01 |
| Tinh chỉnh số trận để sau khi xong Có 1 | `KE-HOACH-CODE-EA.md` đợt 0 [ND] | §3.6 nêu núm chỉnh và đường đích | Chỉ chốt **đích** và **núm**; số cụ thể đo ở đợt E, vẫn ghi «tạm» |
| Chỉ số dẫn xuất đi thẳng theo cảnh giới; đột phá tiểu nấc mạnh lên ngay ×1,09 | `105` §0.1, §1 [ND] | Nén chênh tiểu nấc (§3.6) làm cái lợi đó **trong trận với người cùng đại** nhỏ đi. Chỉ số trên hồ sơ không đổi | Chỉ áp trong trận, khác đại không nén; đưa vào §7 câu 2 (phương án a là không nén) |
| Lưu rồi nạp lại không đổi được kết quả | §0 phiếu [ND] | Nạp ô tay cũ hơn rồi đánh lại trận đó vẫn dò được lựa chọn ở mốc (may rủi không đổi, nhưng biết trước) | Tự lưu khi vào trận, khoá lưu tay trong trận (§3.3). Chấp nhận phần còn lại, như mọi game có ô lưu tay |
| Mọi việc tốn tinh lực, thời gian theo tháng | §0 phiếu [ND] | Trận không thêm tốn tinh lực; việc gây ra trận đã tốn. Bỏ chạy không tốn thêm | — |

## 5. Chia đợt code

Cỡ tính bằng ngày PC như `171`, chỉ để so, không phải lịch.

| Đợt | Làm gì | Kiểm được bằng | Cỡ |
|---|---|---|---|
| A1 | Tách `danhThuan` thành «dựng trận» + «chạy tới mốc / hết trận»; `kq` thêm `ben`; chưa đổi luật. Đấu thủ NPC có tên dựng từ `p.kn`, nấc thật, `p.vat` | Trận 1–1 không mốc ra đúng tỉ lệ thắng cũ trong sai số (hạt mới nên không còn «đúng `kq` cũ»); sửa ca A1 cho cách gieo mới | 5 |
| A2 | `battle` thành «vào trận / kết trận» có hàm gọi lại; dời phần sau trận của `ket_tran.js`, `di_san.js`, `to_doi.js`, `demo.js`; `S.tran_do`, tự lưu, khoá lưu tay | Mọi nơi gọi trong `CO-CHE-GAME.md` §4, §13 chạy thật; bot `?bot=7` không lỗi; K1 | 5 |
| B | Thế đánh, mốc, bảng mốc, tự quyết, bỏ chạy, xin tha, dừng tay; thứ tự cứu chết (chưa có món cứu thì bỏ qua); bot biết bấm mốc | K1, K5, K6; bấm thật trên trình duyệt | 6 |
| C | Nhiều đấu thủ (viết lại phần hai bên cứng trong `danhThuan` và `kq.nhip`), mục tiêu, bị vây, đòn quét, bầy thú, đồng đội; màn trận nhiều thẻ; bỏ mẹo gộp ở §2.2 | K9; săn bầy, hộ vệ, tổ đội chạy thật | 11 |
| D | `CN` cho lựa chọn ở mốc (người chơi tự quyết + NPC); `nho.js`, `ket_tran.js` bỏ bảng riêng | K7; `do_the_gioi.js` 30 năm không lệch xa mốc chết / bắt / cướp | 5 |
| E | Núm §3.6 (nén chênh tiểu nấc, α), đo đường chênh nấc hai cách; script hiệu chỉnh T0; `NHO.gt`, `XH.danh`, `to_doi.js` theo T0 | K2, K3, K4, K11 | 5 |
| | Cập nhật `CO-CHE-GAME.md`, `test_case/chien_dau.md` mỗi đợt | `kiem_co_che.js` | trong từng đợt |
| Tổng | | | ≈ 37 |

A1 → A2 → B → C nối tiếp; D làm được sau A1; E sau C. E là phần «chỉnh số», có thể để sau Có 1 như người dùng đã chốt, nhưng **K2 (khớp T0–T1) nên làm trong Có 1**, vì đợt 3 và 5 của `KE-HOACH-CODE-EA.md` (thú hoạn, tranh địa bàn, tiễu phỉ) dựa vào trận NPC.

## 6. Đo và ca kiểm

| # | Điều kiện đạt |
|---|---|
| K1 | Cùng hạt, cùng lựa chọn ở mốc → hai trận giống hệt từng nhịp; lưu ở mốc, nạp lại, chọn như cũ → giống hệt |
| K2 | 30 cặp ngẫu nhiên (nấc 2–14, chênh −2…+2, bộ chiêu khác nhau) và 10 cặp 3 chọi 3: tỉ lệ thắng T0 lệch tỉ lệ T1 (200 trận) không quá 8 điểm |
| K3 | Đường chênh nấc theo bảng §3.6 (phương án người dùng chọn ở §7 câu 2), đo hai cách: (1) **cùng bộ chiêu**, chỉ khác nấc, để chỉnh α; (2) bộ chiêu ngẫu nhiên từ `taDich`, để xem độ toả |
| K4 | Trận 1–1 cùng nấc 20–60 s; nhiều người ≤ 90 s; không hết giờ quá 5 % |
| K5 | Mỗi trận ≤ 3 mốc chủ động; 1–1 cùng nấc trung bình 1–2 mốc; trận chênh xa 0–1 mốc |
| K6 | Chạy, tốc ngang nhau, một kẻ đuổi: thoát 45–60 %; ba kẻ đuổi: thấp hơn rõ; đang khựng không chạy được |
| K7 | NPC nhát (`nhat_gan`, `so_hai`) chạy hoặc xin tha nhiều gấp ≥ 2 lần NPC `dung_cam`, `hieu_thang` cùng tình thế |
| K8 | Bot `?bot=7` không lỗi JS; `DOL.chay` đạt; `kiem_duet.js` đạt |
| K9 | 1 chọi 3 người thường cùng nấc: thua ≥ 80 %; 3 chọi 3 cùng nấc: 40–60 %; hộ vệ mạnh hơn một nấc đi cùng làm tăng tỉ lệ thắng rõ (≥ 20 điểm) |
| K10 | Trong Node: T0 ≤ 0,3 ms một trận (có gọi `CN` ở mốc); T1 1–1 ≤ 5 ms, 3–5 ≤ 20 ms |
| K11 | Cùng nấc, bộ chiêu ngẫu nhiên: ít nhất 80 % cặp có tỉ lệ thắng trong 25–75 % (tạm). Không đạt thì xem lại cân bằng binh khí, hệ số chiêu trước khi chốt α |

Mức test cho phiên PC: K1, K8 cao (lỗi ở đây phá lưu ván); K2, K9 vừa; số ở K3–K6 thấp (số tạm, chỉnh sau).

## 7. Câu cần người dùng quyết

1. **EA dùng kiểu trận nào?**
   - (a) Tự diễn có mốc quyết định cho mọi trận người chơi và mô phỏng; NPC với nhau tính thẳng. Đấu tay để dành.
   - (b) Đấu tay là chính (như `122`); trận không điều khiển tính thẳng từ chỉ số (đúng chốt `123` §5).
   - (c) Cả hai: (a) cho EA, thêm đấu tay làm chế độ tuỳ chọn ở bản cập nhật sau, chỉ cho vài loại trận (đấu tập, tỉ thí, trùm sự kiện).
   - **Đề xuất (c), EA chỉ làm phần (a).** Lý do: game bán cả Google Play, đấu tay cần bản điện thoại riêng và cả một bộ luật mới; NPC và mô phỏng phải cùng luật với người chơi, mà đấu tay thì chỉ người chơi có; số đo `122` cho thấy tay khéo lật được địch mạnh (lối đỡ né + chiêu thắng tới 76 %), trái ý «chỉ số quan trọng». Câu này đổi chốt `123` §5 cho trận người chơi và mô phỏng.

2. **Chênh một tiểu nấc nên nặng tới đâu?** (cùng kiểu dựng, cùng chuẩn bị)
   - (a) Giữ như nay: bên yếu thắng khoảng 3–15 %.
   - (b) Vừa: bên yếu thắng 15–25 %, kém hai tiểu nấc 3–10 %, kém một đại ≤ 3 %; chuẩn bị tốt bù được khoảng một tiểu nấc. Làm bằng cách nén chênh tiểu nấc trong trận (§3.6), không đổi chỉ số ngoài trận.
   - (c) Thoải: bên yếu thắng 25–35 %.
   - **Đề xuất (b).** NPC tu nhanh hơn rõ và người chơi xuất thân tệ, nên nếu giữ (a) thì gần như mọi trận ngang tầm với NPC đều thua chắc, và chuẩn bị không có nghĩa. (b) cũng gần với trận NPC đang chạy (22 %), nên ít làm lệch thế giới đã đo.

3. **Mỗi trận có mấy lần dừng để chọn?**
   - (a) Một mốc (máu dưới 50 %).
   - (b) Tối đa 3 mốc theo chuyện xảy ra trong trận (máu, vỡ Thế, có người gục), cộng mốc khi địch xin tha.
   - (c) Tạm dừng tự do bất cứ lúc nào.
   - **Đề xuất (b).** Đủ để có quyết định thật mà trận vẫn ngắn; (c) làm trận dài và khó giữ tất định khi người chơi dừng ở mọi bước.

4. **Quy mô nhiều người trong EA?**
   - (a) Bạn + 2 đồng đội, tối đa 5 địch.
   - (b) Chỉ một bạn chọi nhiều; đồng đội vẫn gộp như nay.
   - (c) Tới 5 mỗi bên.
   - **Đề xuất (a).** Đủ cho bầy thú, toán phỉ, hộ vệ và tổ đội săn đang có trong game; màn điện thoại còn đọc được 8 thẻ; (c) để khi có thế lực đánh nhau lớn (`168`).

5. **Bỏ chạy thoát thì mất gì?**
   - (a) Chỉ thua trận: không bị xử, tin bỏ chạy lan.
   - (b) Như (a), kẻ thắng nhặt 20 % bạc mang theo (tạm).
   - (c) Như (b), thêm một món ngẫu nhiên trong túi rơi lại.
   - **Đề xuất (b).** Chạy phải có giá, không thì người chơi chạy khỏi mọi trận khó; mất món (c) nặng tay với người chơi nghèo, lại dễ khiến người chơi nạp lại ván.

6. **Hộ thân và cải mệnh «không chết» kích lúc nào?** (trong trận không ai chết; chết chỉ ở bước kết liễu hoặc ra tay độc sau trận)
   - (a) Khi đòn làm gục ở trận mà bên kia có ý giết (sinh tử, ám sát, kẻ tà ác hay tàn bạo ghét mình); trận đánh tiếp.
   - (b) Ở bước kết liễu hoặc ra tay độc sau trận: mình thoát chết, bỏ chạy được.
   - (c) Mọi đòn làm gục.
   - **Đề xuất (a).** Giữ đúng chữ «trong trận» của `34` §5 mà món 1–3 lần cả đời không bị đốt ở mọi trận săn hay tỉ thí thua; (c) đốt hết món sau vài trận, (b) làm hộ thân thành nút thoát sau trận chứ không còn là cứu trong trận. D02, D03 theo câu này.

## 8. Phản biện

### Vòng 1

Số đo của người phản biện: Node, `tools/test/moi_truong.js` nạp `?dd=1`, gọi thẳng `CHIEN.taDich` + `CHIEN.danhThuan`, hạt LCG riêng mỗi trận. Địch dựng `kho:'vua'`, tên `A6`…`E6` (hạt theo tên).

| mã | mức | lỗi | bằng chứng | đề xuất sửa | trả lời |
|---|---|---|---|---|---|
| P1 | chặn | Trận dừng ở mốc chờ người chơi bấm thì `battle` không còn trả kết quả ngay được, mà mọi nơi gọi và mọi lớp bọc đang dùng kết quả ngay trong cùng lượt. §3.3 nói «`tran_ui.js` chỉ thêm bảng chọn» là sai, và không đợt nào ở §5 làm việc này. | `demo.js:360–368` trả `{win}` ngay; `demo.js:435` (tua nhanh) đọc `b.win` liền sau; `ket_tran.js:30–35` gọi `KT.thang/thua` ngay sau `b0`; `di_san.js:205–206` xẻ thịt ngay; `to_doi.js:70–71`; `mo_phong.js:111`; `ho_ve.js:31–41`. `CHIEN.danh` ghi `S.hp`, trừ vật, cộng thuần thục trước khi diễn (`chien.js:366–373`). 22 dòng gọi `battle(` trong 17 file. | Ghi rõ nơi gọi nào được dừng hỏi (chỉ trận mở từ một nút trên giao diện), nơi nào luôn tự quyết đồng bộ. Đổi `battle` sang dạng «vào trận / kết trận» có hàm gọi lại, dời phần sau trận của `ket_tran`, `di_san`, `HV`, `to_doi` vào một chỗ chạy khi trận kết. Liệt kê đủ nơi gọi, thêm một đợt riêng có cỡ. | **Nhận.** §3.3 thêm «Nơi nào được hỏi»: chỉ trận mở từ nút trên màn hình được hỏi, còn lại đồng bộ với tự quyết; `battle` thành vào trận / kết trận, `CHIEN.danh` ghi `S` lúc kết. §5 thêm đợt A2 (cỡ 5). |
| P2 | chặn | «Dừng tay» ở mốc 2 (địch vỡ Thế) = coi địch đã gục là lỗ thắng không mất gì: gần như trận nào địch cũng vỡ Thế một lần khi còn nhiều máu, kể cả địch hơn mình một nấc mà bình thường mình thua chắc. Thắng xong còn được kết liễu, lục soát bạc. | Đo 4 bộ chiêu × nấc 3, 6, 9 đánh địch nấc trên, 100 trận mỗi ô: địch vỡ Thế ít nhất một lần ở **100 %** trận, lúc đó địch còn **65–89 %** máu; tỉ lệ thắng thật của bên yếu 0–2 % (trừ hai ô 42 %, 66 % do bộ chiêu). | Bỏ «Dừng tay» khỏi bản này, hoặc chỉ cho khi địch đã dưới một ngưỡng máu (ví dụ 25 %, tạm) và kết quả là «địch rút» (không được kết liễu, không lục soát). | **Nhận.** §3.5: dừng tay chỉ khi địch dưới 25 % máu, kết quả là địch rút (không kết liễu, không lục soát). |
| P3 | nặng | T0 không khớp được T1 bằng một số `k`: nén chênh tiểu nấc chỉ áp khi cùng đại, nên tỉ lệ sức hiệu dụng trong cùng đại là `r^(1−α)`, khác đại là `r`. Một công thức `1/(1+(sB/sA)^k)` không theo được cả hai. T0 cũng không có Thế (mốc 2), không có nhiều người (mốc 3, bầy, toán phỉ), nên «NPC cùng mốc» ở §1, §3.7 không đúng cho T0. | §3.6 công thức nén và công thức T0; `nho.js:33–37`: `NHO.gt` chỉ hai bên X, Y, máu thang 0–1, không có Thế; K2 chỉ đo 1–1. | T0 tính sức bằng cùng hàm «sức trong trận» đã nén như T1 (cùng nấc hiệu dụng), rồi mới lấy `k`. Ghi rõ mốc nào T0 có (máu, xin tha) và mốc nào không. Thêm luật T0 cho nhiều người (ví dụ tổng sức như `to_doi.js:42`) và một dòng K2 cho 3 chọi 3. | **Nhận.** §3.6: T0 tính sức sau khi nén, cùng hàm với T1; nhiều người dùng tổng sức trừ vây; ghi rõ mốc nào T0 có. K2 thêm 10 cặp 3 chọi 3. |
| P4 | nặng | Ngoài `NHO.gt` còn nhiều bộ tính trận NPC khác mà đặc tả không nhắc, nên dù sửa T0 thế giới vẫn không «cùng luật». §2.3 còn ghi sai: không có `XH.gt`, thách đấu không gọi `NHO.gt`. | `xa_hoi.js:41` (`danh`: so một lần `sm × (0,6–1,4)`), `xa_hoi.js:128–129` (`XH.thach` dùng `danh`), `hau_qua.js:134`; `to_doi.js:42` (`P = s²/(s²+b²)`); `di_san.js:111, 122`; `nho.js:221, 242` (`P = 0,5 + 0,6·(sS−sT)/(sS+sT)`); `XH.sm(` có ở 16 file. | Sửa §2.3. Liệt kê mọi chỗ ra kết quả thắng thua giữa NPC, ghi chỗ nào chuyển sang T0 ở đợt E, chỗ nào để sau (mục «Để sau»). | **Nhận.** Sửa §2.3, liệt kê các chỗ khác; §3.6 ghi chỗ nào sang T0 ở đợt E, chỗ nào để sau. |
| P5 | nặng | Số ở §2.4 và bảng α ở §3.6 trộn chênh nấc với chênh bộ chiêu. Cùng bộ chiêu thì kém một tiểu nấc gần như thua chắc; còn cùng nấc mà khác bộ chiêu thì kết quả nhảy từ 0 tới 100 %. Đích «cùng nấc 40–60 %» và K3 chưa nói đo bằng bộ chiêu nào, nên α đo ra không dùng được. | Cùng nấc, 5 bộ chiêu, 60 trận mỗi cặp: nấc 6 bên A thắng 22–100 %, nấc 9 thắng 0–73 %. Cùng bộ chiêu (`ky` ép giống nhau), kém 1 tiểu ở nấc 3, 6, 9, 12, hai bộ, 100 trận: bên yếu thắng **0–2 %**; tự đánh với chính mình 50–63 %. Đổi `hpTran` xuống 0,3 (trận 4–10 s) vẫn chỉ 2–18 %. | K3 đo theo hai cách: (1) cùng bộ chiêu, chỉ khác nấc, để chỉnh α; (2) bộ chiêu ngẫu nhiên từ `taDich`, để đo độ toả. Thêm một ca: cùng nấc, bộ ngẫu nhiên, ít nhất 80 % cặp nằm trong 25–75 % (tạm). Xem lại cân bằng binh khí, hệ số chiêu (đoản, quyền thua gần hết ở nấc 6) trước khi chốt α. | **Nhận.** §2.4 ghi số đo cùng bộ chiêu; K3 đo hai cách; thêm K11 về độ toả cùng nấc và điều kiện xem lại cân bằng binh khí trước khi chốt α. |
| P6 | nặng | Hộ thân và cải mệnh «không chết» theo §3.5 sẽ không bao giờ cứu khỏi chết. Trong trận không ai chết, chết chỉ xảy ra sau trận (kết liễu, ra tay độc), mà bước 6 lại loại bước đó ra. Ngược lại, vì «gục» là thua thường, món hộ thân 1–3 lần cả đời sẽ bị đốt ở mọi trận thua, kể cả săn thú, đấu tập. | `ket_tran.js:3–9`: chết chỉ do kết liễu hoặc ra tay độc; `34` §5: hộ thân «sống sót ở mức HP rất thấp thay vì chết», giới hạn tổng số lần; §3.5 bước 6. | Đưa lên §7 cho người dùng quyết: (a) hộ thân chỉ kích khi đòn làm gục ở trận mà bên kia có ý giết (`o.chet`, sinh tử, ám sát); (b) hoặc kích ở bước kết liễu / ra tay độc. Ghi rõ cho cả D02, D03. | **Nhận, chuyển lên §7 câu 6** (đề xuất (a): chỉ khi bên kia có ý giết). §3.5 thứ tự cứu trỏ về câu đó. |
| P7 | nặng | NPC có tên chưa dựng được đấu thủ «từ công pháp thật» như §3.1 viết: NPC không có danh sách đang vận hay thức hải; `p.kn` hay thiếu võ kĩ, công pháp; NPC không dùng ngoại vật trong `danhThuan`; trận đấu NPC còn lấy sai nấc. Lựa chọn bùa thoát, tung độc mà `NHO.gt` đang có thì bảng mốc §3.3 không có. | `ky_nang.js:81` (`thucHai` đọc `S`), `chien.js:102–107` (lấy `S.kn_van`); sau 12 tháng, 154/156 NPC có `p.kn`, một NPC nấc 4 chỉ có 3 tâm pháp + 1 `tl_`; `chien.js:308–309` (`dungVatLuc`: `f !== ta` thì bỏ), trái `34` §5 «NPC tự chọn từ túi»; `demo.js:262` đấu với NPC lấy `lv = p.nac + 2 (+1)`; `taDich` bỏ `p.bt`, `p.pv`, `NGHE.hsVk`, `DAN` mà `XH.sm` có (`xa_hoi.js:40`). | Thêm luật chọn Slot cho NPC từ `p.kn` (thiếu loại nào thì bù loại đó theo bậc). Ánh xạ `p.vat` (thuốc, bùa, độc) vào ô ngoại vật và vào bảng mốc. Dùng nấc thật. Cộng đủ hệ số mà `XH.sm` đang tính. | **Nhận.** §3.1: luật chọn Slot cho NPC từ `p.kn`, bù loại thiếu theo bậc, dùng nấc thật, cộng đủ hệ số `XH.sm`, `p.vat` vào ô ngoại vật; bảng mốc có bùa thoát, độc. §2.1 ghi hiện trạng ngoại vật và nấc +2. |
| P8 | nặng | Tất định ở mốc chưa đủ để làm. «Mã trận» chưa định nghĩa: hai trận cùng đối thủ trong một tháng (săn lặp) sẽ ra y hệt. Trận dở không nằm trong `S`, nên «lưu ở mốc rồi nạp lại» cần lưu gì thì chưa nói. Đổi cách gieo hạt cũng làm đợt A không thể «ra đúng `kq` cũ» như §5 viết. | `chien.js:370` dùng `rnd` chung (`demo.js:5`, dãy `R.v`); `test_case/chien_dau.md` A1 «cùng `R.v`»; buff một trận của đan dùng xong ở `DAN.sauTran` (`chien.js:373`). | Mã trận = số thứ tự trận trong tháng + id đối thủ. Lưu `S.tran_do = {hạt, ảnh đấu thủ lúc vào, moc[]}` và nạp lại thì diễn từ đầu. Sửa ca A1 cho cách gieo mới, bỏ câu «ra đúng `kq` cũ». | **Nhận.** §3.3: hạt theo số thứ tự trận trong tháng + id đối thủ; `S.tran_do`; nạp giữa trận thì diễn lại từ đầu. §5 A1 bỏ câu «ra đúng `kq` cũ», sửa ca A1. |
| P9 | nặng | Nạp lại ván để dò lựa chọn: hạt cố định nên chạy hỏng thì nạp lại chọn khác, biết trước kết quả. Bỏ chạy thành không rủi ro, trái ý luật §0 «lưu rồi nạp lại không đổi được kết quả». §3.3 coi đó là quyết định của người chơi, nhưng thực chất là xem trước tương lai. | §3.3 đoạn «Tất định»; §3.5 chạy thoát là xác suất. | Tự lưu khi vào trận và khoá lưu / nạp tới hết trận. Hoặc ghi rõ ở §4 là chấp nhận lách, rồi đưa lên §7. | **Nhận một phần.** Tự lưu khi vào trận, khoá lưu tay trong trận (§3.3). Nạp ô tay cũ hơn vẫn dò được: ghi ở §4 là giới hạn chấp nhận, vì không chặn được người chơi nạp ô cũ. |
| P10 | nặng | `ket_tran.js` cũng chọn bằng ngưỡng tag, không qua `CN`: bên gục chọn chịu chết / trả giá / cầu xin, và NPC thắng chọn ra tay độc. Xin tha giữa trận ở §3.5 nối thẳng vào luồng này, nhưng §3.7 chỉ sửa `nho.js`. | `ket_tran.js:14–16` (`CF.kieu`, `nguong: 0.45`), `:37–39` (chọn `plea` theo tag); `CLAUDE.md` quy tắc `CN`. | Đưa `KT.thang` (chọn `plea`) và `KT.thua` vào đợt D, dùng cùng `tran_xin`, `tran_nhan_xin`. | **Nhận.** §3.7 và đợt D thêm `ket_tran.js` (`KT.thang`, `KT.thua`). |
| P11 | nặng | Công làm ở §5 thiếu đơn vị và thiếu việc. `danhThuan` gắn chặt hai bên, nên nhiều người gần như phải viết lại cả hàm và cả `kq.nhip`. Ngoài P1 còn thiếu: màn trận nhiều thẻ, bot bấm mốc, sửa `CO-CHE-GAME.md` và test case. | `chien.js:196` `ben = [ta, dich]`, `:217` `agg = {ta, dich}`, `:218` nhịp chỉ có `hpTa/hpDich/theTa/theDich`, `:333` `o = f === ta ? dich : ta`; `tran_ui.js` vẽ đúng hai thanh; `171` ghi «Cỡ: ngày PC». | Ghi đơn vị (ngày PC). Thêm đợt cho P1 và cho màn trận nhiều người. Ước lại: C khoảng 10–12, tổng khoảng 35–40 (tạm). | **Nhận.** §5 ghi đơn vị ngày PC, thêm A2, màn trận nhiều thẻ và bot bấm mốc; C lên 11, tổng ≈ 37. |
| P12 | nhẹ | Vài nhận định ở §2 lệch mã. `ho_ve.js` không bọc `battle`: `gaySu` là lối gọi riêng, chỉ vài nơi dùng, nên trận sự kiện, săn đi thẳng `battle` thì không có hộ vệ. `taDich` với NPC có tên còn dùng `p.k` (`theLuc`) để chọn kho kĩ năng, không chỉ dùng tính cách. | `ho_ve.js:43` `window.gaySu = HV.battle`; nơi dùng: `truy_sat.js:191, 236–245`, `an_y.js:135`, `mo_phong.js:111`, `ta_dao.js:122`; `demo.js:363` truyền `theLuc`. | Sửa §2.1, §2.2. §3.4 nói rõ hộ vệ vào mọi trận hay chỉ trận đi qua `gaySu`. | **Nhận.** Sửa §2.1; §3.4 ghi hộ vệ đang theo vào mọi trận có người chơi. |
| P13 | nhẹ | Đòn quét «gán theo binh khí (gậy, đao, thương)» cho công pháp thì không làm được: công pháp không có binh khí. | Đếm `DATA_HE.ky_nang`: 188 công pháp đều `binh_khi: null`; chỉ 159 võ kĩ có binh khí; `muc_tieu` chỉ có `don`, `ban_than`. | Gán quét cho đánh thường (võ kĩ) gậy, đao, thương, còn công pháp thì gán theo tên. Ghi số món dự kiến. | **Nhận.** §3.4: quét theo võ kĩ gậy, đao, thương; công pháp gán theo tên, 15–20 món. |
| P14 | nhẹ | K10 «T0 ≤ 0,05 ms một trận» khó đạt khi mỗi mốc đều gọi `CN.quyet` cho 8 hành động. | Đo `CN.quyet` 8 hành động: 0,015 ms một lần; T0 5 hiệp × 2 bên có thể gọi tới khoảng 10 lần, tức khoảng 0,15 ms. T1 1–1 đo 0,8 ms (đạt). | Nới K10 cho T0 lên khoảng 0,3 ms, hoặc chỉ gọi `CN` khi qua mốc (tối đa 2–3 lần một trận). | **Nhận.** K10 nới T0 lên 0,3 ms; §3.7 chỉ gọi `CN` ở mốc. |
| P15 | nhẹ | Người chơi thiếu thông tin để «đọc tình thế» (§1). Bộ chiêu địch bị ẩn (gieo theo tên) mà bộ chiêu xoay kết quả 0–100 % (P5); bảng mốc chỉ cho thấy máu và Thế. Hồ sơ «Tự quyết: cân» chưa định nghĩa. Bỏ chạy mất «20 % bạc mang theo», nhưng game không có chỗ cất bạc, nên đó là 20 % toàn bộ bạc. | `chien.js:117` hạt `taDich` theo tên; §3.8; §3.3 chỉ định nghĩa hồ sơ liều, giữ mạng; tìm `bac_gui`, `tien_trang` trong `demo/he` không thấy cơ chế gửi bạc. | Thẻ địch hiện binh khí và các chiêu đã thấy ra. Bảng mốc có một dòng ước lượng theo luật nhìn thấu (`uoc_luong.js`, `CY`). Định nghĩa hồ sơ «cân». Đổi giá bỏ chạy thành 20 % bạc, có trần theo lương tháng (tạm). | **Nhận phần thông tin và hồ sơ «cân»** (§3.8 thẻ địch hiện binh khí, chiêu đã thấy, ước lượng theo nhìn thấu; §3.3 định nghĩa «cân»). **Bác phần bạc:** game có tiền trang (`tien_trang.js`, `TTR.gui`, bạc gửi không bị cướp, xem `CO-CHE-GAME.md` §5), nên 20 % bạc mang theo không phải toàn bộ bạc; giữ §7 câu 5. |

**Tổng vòng 1:** nhận 14, nhận một phần 1 (P9). Không mở vòng 2 vì không còn dòng chặn hay nặng nào bị bác. P6 cần người dùng chọn nên lên §7 câu 6; P9 (phần bác) ghi ở `CAN-DUYET-LAI.md`.
