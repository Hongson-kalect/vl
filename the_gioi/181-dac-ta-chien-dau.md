# 181 — Chiến đấu: trận 3D tự tay đánh, nhiều người, công thức nhanh cho NPC khớp với trận 3D (đặc tả, 2026-12-23)

> **Trạng thái: bản 2, viết lại sau khi người dùng chọn §7 (2026-12-23): trận của người chơi là chiến 3D đánh trực quan.** Bản 1 (trận tự diễn có mốc quyết định) đã bỏ; phản biện vòng 1 ở §8 làm trên bản 1, phần còn đúng ghi ở §8 «Sau khi chọn». Người dùng đã chọn cả 9 câu ở §7 (câu 7–9 ngày 2026-12-23). Phản biện vòng 2 làm trên bản 2. Phiếu D01 (`CAN-VIET-DAC-TA.md`). Viết trên Claude Duet, không chạy được giao diện; số đo ở §2.4 chạy trong Node bằng `demo/he/chien.js`. Mọi số **tạm**.
> Nhãn: **[ND]** người dùng đã nói hoặc chốt · **[Claude]** đề xuất, được sửa hoặc bác · **[Mã]** đã mở mã kiểm ngày 2026-12-23 · «chưa kiểm» = chưa mở mã ra xem.
> Nối: `122`, `123`, `124` (đấu tay, bản thử `thu_tran_3d/`), `107` (đánh thú nền 3D), `96`, `105` §2–§3 (chỉ số, binh khí), `chien_dac_ta.md`, `37` / `ket_tran.js`, `126` §14.3 / `nho.js`, `34` §5 (hộ thân), `139` + `can_nhac.js` (CN). Trỏ sang D02 (`182`, cải mệnh: trận dùng 3D), D03 (pháp bảo).

## 1. Đích

- Người chơi **tự tay đánh** trong trận 3D nhìn chéo (`122`, bản thử Đ8): đi, đánh, đỡ, né, lướt, chiêu, dùng vật; đánh được nhiều địch, có đồng đội. [ND 2026-12-13, chốt lại 2026-12-23]
- Chỉ số và cảnh giới vẫn quyết phần lớn: máu, công, thủ, tốc độ, Thế, nội lực đọc từ chỉ số như `105` §2. Chênh nấc **giữ như hiện nay**, tinh chỉnh sau [ND, §7 câu 2]. Tay khéo bù được một phần, không lật được một đại cảnh giới.
- **Dừng trận lúc nào cũng được.** Lúc dừng chỉ chọn được bỏ trốn, cầu xin, dừng tay; không có gì khác làm đổi trận [ND, §7 câu 3].
- NPC đánh nhau (người chơi không có mặt) tính bằng **công thức nhanh khớp với trận 3D**. NPC trong trận 3D phải **cùng luật** với người chơi (cùng tốc đi, cùng cách đọc chỉ số); bản thử hiện còn lệch hai phe (§3.1 máy chung). NPC chọn chạy hay xin tha bằng `CN`.
- Trước trận vẫn chuẩn bị: bộ chiêu theo Slot, vật trong 4 ô, đồng đội.

Người chơi làm khác đi so với bây giờ: trận không còn là đoạn phim xem lại mà là chỗ ra tay; chuẩn bị quyết bộ phím mình có, còn tay quyết dùng lúc nào.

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
- Nhìn chéo, WASD, hai chuột, đỡ, né, lướt, chiêu Q E R, đánh nhiều địch (`122`, bản Đ8). Luật mặt đất, điều khiển, máy địch ở `xuong2n/dau_tay.js` (78 KB, **trộn với phần vẽ** và giao diện); sân Three.js ở `san_3d.js`; Three.js tải từ mạng.
- Số cố định trong `CF`: máu 350 hai bên, Thế 150, nội lực 100; nhiều địch thì mỗi tên máu ×0,65, đánh ×0,55. Thế mất theo tỉ lệ `cs` hai bên (`botThe`), chưa đọc chỉ số game.
- Có nút trên màn bấm bằng ngón (`pointerdown`, khung `#hud .di`); chưa chạy thử trên điện thoại (chưa kiểm).
- Nối với thôn qua khung trang ở cổng khác: thôn gửi máu, công hai bên, số địch; trang trận gửi lại thắng / thua, máu còn (`postMessage`, `TL.datKqTay`).
- Đo bằng máy chơi (`122` cuối file, `124`): lối «đỡ né + chiêu» thắng 36–76 % tuỳ độ khó máy, trận 31–47 s.

## 3. Thiết kế

### 3.1 Hai lớp tính, một bộ chỉ số [Claude]

| Lớp | Dùng khi | Tính thế nào |
|---|---|---|
| **Trận 3D** | Mọi trận người chơi tự đánh | `thu_tran_3d/xuong2n/dau_tay.js` + `san_3d.js` nối vào game; tham số đọc từ chỉ số và kĩ năng (§3.2) |
| **T0 tính nhanh** | NPC với NPC; lời báo trước của Sổ thiên cơ; bot kiểm `?bot=7`. **Không dùng cho trận thật của người chơi** (§7 câu 7) | Công thức sức + hiệp như `NHO.gt`, hệ số **hiệu chỉnh theo trận 3D máy đấu máy** (§3.6) |

- Cùng một bộ «đấu thủ» (máu, Thế, nội lực, chỉ số, kĩ năng trong Slot, binh khí, kình) dựng một lần, đưa vào lớp nào cũng được. Đúng chốt `123` §5: trận không có người điều khiển thì tính thẳng từ chỉ số.
- `chien.js` (5 Slot tự diễn) **thôi làm trận của người chơi**. Giữ chạy tới khi trận 3D nối xong để game vẫn chơi được; công thức chỉ số, kình, trạng thái xấu, hướng binh khí của nó chuyển sang tham số trận 3D (§3.2) rồi gỡ.
- NPC có tên dựng đấu thủ từ công pháp thật `p.kn` (luật chọn Slot: một võ kĩ tầng cao nhất làm chuỗi đòn thường; công pháp, tâm pháp theo phẩm rồi tầng, đủ số Slot của đại cảnh giới; thiếu loại nào thì bù loại đó theo bậc như `taDich`), dùng **nấc thật** (bỏ `p.nac + 2` ở `demo.js:262`), cộng đủ hệ số `XH.sm` đang tính, `p.vat` vào ô vật.
- **Máy chung** (cần cho mọi thứ trên): bản thử chỉ có máy địch nhắm người chơi, hai phe lệch luật (người chơi đi 4,4 m/s, địch 3,3; máu, lực, nhịp địch nhân theo mức máy; `cs` địch luôn 1; tốc độ chỉ so với địch đầu), dùng `Math.random` và bước theo khung hình (§8 Q1). Đợt Đ1 viết một máy điều khiển được bất kì đấu thủ nào, nhắm được bất kì ai; bỏ mọi chỗ lệch giữa hai phe (khó dễ chỉ còn ở **mức máy**: thời gian phản ứng, tỉ lệ đỡ, lướt); gieo theo hạt trận; bước thời gian cố định để chạy không hình được.
- **Mức máy của NPC:** người thường, thú «thường»; NPC có danh, tinh anh, thủ lĩnh «khó»; thiên kiêu, cao thủ đứng đầu thế lực «rất khó» (tạm). Mức máy cũng phải sửa: theo `122`, cùng chỉ số lối «lùi đỡ» thắng máy thường 94–97 %.
- **Người chơi luôn đánh tay** [ND, §7 câu 7]: không có nút tự tính. Tua nhanh sự kiện, tu dài ngày, sang tháng mà gặp trận thì **dừng lại và mở trận 3D**, như tua nhanh đang dừng khi gặp phục kích. Những trận này hiện tính ngầm (`demo.js:435`, `tu_dai.js`), nên phải đổi.
- Mô phỏng Sổ thiên cơ không đoán được tay người chơi, nên báo theo T0 «nếu đánh bình thường», ghi rõ như vậy trên giao diện.

### 3.2 Đưa chỉ số và kĩ năng vào trận 3D [Claude]
Lõi chung giữ như `123` §5: máu, Thế, nội lực; đòn trắng / xanh / vàng; giao thủ; đỡ tụt Thế; tốc độ theo chỉ số.

| Trong trận 3D | Lấy từ |
|---|---|
| Máu | khí huyết × hệ số trận (thay `CF.mau` 350 cố định), cùng thang hai bên |
| Sát thương, giảm sát thương | công, thủ, xuyên giáp, chí mạng theo `105` §2 (thay số máu cố định của đòn trong bản thử) |
| Thế mất khi trúng | theo `105` §2 (thay tỉ lệ `cs` hai bên trong `botThe`) |
| Tốc độ | `r = tốc mình / tốc địch` kẹp 0,8–1,25, nhân vào ra đòn, đi, hồi né; `r ≥ 1,15` thấy vùng đòn và dấu «!» (`122` đề xuất, giữ ở Đ5–Đ8) |
| Thế, nội lực | tối đa và hồi theo `105` §2; áp đảo đại cảnh giới ×1,5 (`96`) |
| Chuỗi đòn thường | võ kĩ đang vận: nhịp, tầm, số nhát, nhát kết theo 7 binh khí (`105` §3) |
| Phím chiêu | công pháp và tâm pháp chủ động trong Slot. Ba phím Q E R; đại cảnh giới có hơn 3 Slot thì mỗi phím **xếp hàng nhiều nấc** (`123` §3 «nên làm»): A1 hồi chiêu thì A2 lên thế chỗ |
| Bị động | tâm pháp, ngoại công như nay |
| Vật | phím số dùng 4 ô ngoại vật lấy từ túi thật (bản thử còn 2 vật giả) |
| Hướng binh khí A/B, kình, trạng thái xấu | đổi thành hiệu ứng đòn trong thời gian thực; món nào không hợp (ví dụ «Thương: đòn mở màn ra trước 0,4 s») thì ghi lại cách đổi ở đợt Đ3 |
| Phục kích, Linh Giác | phát hiện được thì vào trận với địch đứng xa, quay lưng (tạm) |

Tham số đòn của 488 kĩ năng sinh bằng script, nhưng dữ liệu hiện chưa đủ (§8 Q3), nên Đ3 phải thêm:
- **Kiểu chiêu:** gán mỗi công pháp một trong năm kiểu đã đề ra ở `123` §3 (liên hoàn, hất tung, lướt ra sau lưng, kiếm khí bay, vùng tồn tại) theo tên và hệ số; tầm, góc, số nhát theo kiểu, hệ số. 188 công pháp không có binh khí nên không lấy theo binh khí.
- **Chiêu buff:** 141 tâm pháp có chiêu chủ động đều là buff bản thân; trận 3D chưa có loại này, phải thêm (bấm phím: vận trong 0,4 s, có giáp chiêu, hiệu lực vài giây, khiên thì giảm Thế nhận như `chien.js`).
- **Trạng thái xấu:** dữ liệu có 11 loại, trận 3D mới có 3; thêm phần còn lại theo bảng `chien_dac_ta.md` §5, đổi «lượt» thành giây.
- **Binh khí:** trận 3D mới nối 3 trong 7 loại (động tác của 4 loại còn lại đã có); nối nốt. Chiêu võ `c1–c6` của bản thử: giữ làm nhát kết theo binh khí hay bỏ, quyết ở Đ3 (chưa kiểm hết).

### 3.3 Dừng trận, bỏ trốn, cầu xin [Claude theo ND]
- Esc hoặc nút ⏸ dừng hẳn trận, không giới hạn số lần [ND]. Bảng dừng: **Tiếp tục · Bỏ trốn · Cầu xin · Dừng tay** (Dừng tay chỉ hiện khi tổng máu bên kia còn dưới 25 %, tạm), cùng công tắc **Hạ sát chiêu** (bật / tắt, §3.5; đây là thứ duy nhất đổi được khi dừng [ND D03 §7 câu 7]). Không đổi chiêu, không dùng vật từ bảng [ND]. Bảng che sân; bấm Tiếp tục thì đếm 0,5 s rồi trận chạy tiếp đúng như trước lúc dừng. Nhờ vậy dừng liên tục không thành «chạy chậm để nhìn vùng đòn» (§8 Q5).
- **Bỏ trốn:** sân có một hai lối thoát ở rìa (vạch sáng), đặt **xa chỗ người chơi vào trận** (tạm: phía sau địch hoặc nửa sân bên kia). Chọn «Bỏ trốn» ở bảng thì nhân vật tự chạy về lối gần nhất, người chơi vẫn né được. Tới lối phải **đứng thoát 1,5 s** (tạm); bị trúng đòn thì phải đứng lại từ đầu. Địch đi cùng tốc nền với người chơi (máy chung), nên chạy thoát cần tốc độ hơn hoặc địch đang bị cản; trận sinh tử, ám sát vì vậy không tránh dễ. Đang khựng thì không chạy được. Thoát: **chỉ thua trận** [ND, §7 câu 5]; không bị xử ở `ket_tran.js`, không mất bạc; kẻ thắng nhớ mặt (`UL.ghi`), thù thì theo luật truy sát có sẵn. Đồng đội tự quyết chạy theo hay ở lại (§3.7).
- **Cầu xin:** mỗi trận một lần. Địch quyết nhận hay không bằng `CN`. Nhận: trận dừng, sang `ket_tran.js` ở bước bên thắng chọn (tha, nhận giá, kết liễu); không mang thêm thương nặng. Không nhận: đánh tiếp, mình mất 20 % Thế tối đa.
- **Dừng tay:** trận kết, mình thắng, **cả bên kia** rút đi: không kết liễu, không lục soát, chỉ tha hoặc nhận giá (thay công tắc thu liễm cũ).
- **Địch xin tha:** NPC xin bằng `CN` (thường lúc máu thấp); trận tự dừng, hỏi người chơi nhận hay không.
- **Tất định:** may rủi và máy địch theo hạt trận = băm(hạt ván, tháng, số thứ tự trận trong tháng, id đối thủ). Vào trận thì tự lưu vào ô tự động, trong trận khoá lưu tay. Thoát game hay nạp lại giữa trận thì **tính như bỏ trốn thành**: thua trận, không bị xử ở `ket_tran.js` [ND, §7 câu 9]. Cách làm: lúc vào trận ghi `S.tran_do`; nạp ván thấy `S.tran_do` còn thì kết trận là bỏ trốn rồi xoá.

### 3.4 Nhiều người, đồng đội [Claude theo ND]
- Trận 3D đã đánh được nhiều địch (`122`: đòn quét hình quạt trúng mọi địch trong tầm; cùng lúc 1–2 tên ra đòn). «Đánh nhiều thoải mái» [ND, §7 câu 4]: không đặt trần theo luật, chỉ trần kĩ thuật để điện thoại chạy được (tạm 12 người trên sân, đo ở K10).
- Hệ số «lính» của bản thử (nhiều địch thì mỗi tên máu ×0,65, đánh ×0,55) bỏ: mỗi người đọc chỉ số thật của mình.
- **Đồng đội:** hộ vệ đang theo (vào mọi trận có người chơi), tổ đội săn, người cùng phe mà sự kiện ghi rõ. Cần viết **máy cho phe ta** (bản thử chỉ có máy địch). Người chơi ra ba lệnh chung: theo, giữ chỗ, rút. Đồng đội nhát có thể tự chạy (như `to_doi.js` ghi hận kẻ chạy trước).
- **Bầy thú:** mỗi con một đấu thủ, máy thú riêng (đã có ý ở `107` Đ0). Bỏ ba mẹo gộp ở §2.2 (bầy nhân chỉ số, tổ đội làm thú yếu đi, hộ vệ tung xác suất).
- Kết trận: bên nào hết người đứng được thì thua. Người gục nằm tới hết trận, **trừ khi** bên kia chọn hạ sát người đó: khi ấy cứu gục kích, người đó đứng dậy đánh tiếp (§3.5). Sau trận mỗi người gục qua `ket_tran.js`.

### 3.5 Hạ sát chiêu và cứu gục [ND §7 câu 6, D03 §7 câu 6–7, `182` §7 câu 5]
Cùng luật cho người chơi và NPC. Chi tiết món cứu ở `184` §3.5, cải mệnh Bất khuất ở `182`.
1. **Công tắc Hạ sát chiêu** mỗi bên, mỗi trận. Người chơi bật / tắt ở Chuẩn bị trận và mỗi lần dừng trận (§3.3). NPC bật khi trận có ý giết: sinh tử, ám sát (`o.chet`), kẻ tà ác hay tàn bạo ghét đối phương (điều kiện «ra tay độc» của `ket_tran.js`); trận khác NPC quyết qua `CN` như lúc chọn kết liễu. Săn thú, tỉ thí, đấu tập: mặc định tắt.
2. **Bật:** đòn làm máu ≤ 0 là đòn gây tử vong → xét cứu gục ngay (bước 4), trận đánh tiếp.
3. **Tắt:** đòn đó chỉ đánh gục; người gục nằm đó, không ai được cứu, không hao lần dùng.
4. **Cứu gục:** cải mệnh «Bất khuất» (D02) nếu có và trận này chưa dùng, rồi lần lượt từng pháp bảo hộ thân (D03) còn lần dùng. **Mỗi nguồn một lần mỗi trận, không giới hạn chung** [ND `182` §7 câu 5]. Được cứu thì đứng dậy với phần máu theo nguồn và **được 1 giây không trúng đòn** (tạm), luật chung cho mọi nguồn [ND D03 §7 câu 6]. Không còn nguồn nào thì gục thật.
5. **Gục rồi mới chọn hạ sát:** một người đã gục (đang trong trận, hoặc lúc trận kết ở bước kết liễu / ra tay độc của `ket_tran.js`), bên kia chọn hạ sát thì **xét cứu gục như bước 4 trước khi kết liễu**. Cứu được: người đó đứng dậy, trận đánh tiếp; nếu trận đã kết thì **mở lại trận** với người đó và những ai còn ở đó. Không cứu được mới là kết liễu thật. Người chơi bị NPC ra tay độc cũng theo luật này.
6. Hết trận (không ai bị chọn hạ sát nữa) mới tới các bước còn lại của `ket_tran.js` (tha, nhận giá).

Mã cần thêm (đợt Đ5): công tắc trong `S.chuan_bi` và đấu thủ; `ket_tran.js` gọi bước cứu gục trước khi kết liễu và mở lại trận 3D được từ đó (thêm một nhánh cho phần «vào trận / kết trận» ở §3.9).

### 3.6 T0 khớp trận 3D; chênh nấc [Claude]
- Trận 3D có tay người, nên T0 không khớp với từng người chơi được. T0 khớp với **máy đấu máy**: cả hai bên do máy của trận 3D điều khiển ở cùng mức «thường». Muốn đo phải **tách luật trận 3D khỏi phần vẽ** (`dau_tay.js` đang trộn luật mặt đất với Three.js) để chạy trong Node, nhanh hơn thời gian thật.
- T0: `P(A thắng) = 1 / (1 + (sức B / sức A)^k)`. **Sức** = máu hiệu dụng × sát thương mỗi giây ước từ bộ đấu thủ: chỉ số, binh khí, và bộ chiêu trong Slot (tổng hệ số chiêu × tầng / hồi chiêu, buff, khiên), cộng hệ số mức máy. Các trọng số của sức lấy cùng lúc với `k` bằng hồi quy trên máy đấu máy, vì bộ chiêu xoay kết quả ngang một nấc (§2.4, §8 P5, Q2); nhiều người: tổng sức mỗi bên trừ hệ số vây. `k` và hệ số vây lấy bằng script chạy máy đấu máy hàng loạt (`tools/he/x30_hieu_chinh_t0.js`), ghi vào `CF`. Vòng hiệp của `NHO.gt` giữ để NPC còn chạy, xin tha giữa trận, sát thương mỗi hiệp chia theo `sức^k`.
- Chuyển sang T0 dần mọi chỗ ra thắng thua giữa NPC (§2.3): `NHO.gt`, `XH.danh`, `to_doi.js` ở đợt Đ6; `di_san.js`, `nho.js:221, 242` để sau.
- **Chênh nấc:** giữ như hiện nay [ND, §7 câu 2]. Trong 3D chênh nấc lộ ra ở tốc độ (bên nhanh thấy đòn), máu, sát thương, áp đảo Thế. Đợt Đ6 chỉ **đo và ghi** đường chênh nấc máy đấu máy và «tay giỏi bù được bao nhiêu» (K11), không chỉnh. Núm «nén chênh tiểu nấc» của bản 1 (đo ở §2.4, α 0,6 đưa kém một tiểu nấc lên 19–40 %) để dành cho lúc tinh chỉnh.

### 3.7 NPC chọn bằng `CN` [Claude]
- Hành động `CN` cho NPC giữa trận: `tran_tiep`, `tran_chay`, `tran_xin`, `tran_nhan_xin`, `tran_tu_choi_xin`. Máy trận 3D gọi khi NPC qua mốc (máu dưới 50 %, vỡ Thế, đồng đội gục), T0 gọi giữa hiệp; tối đa vài lần một trận.
- Dùng lại yếu tố có sẵn: `ngai_danh`, `viec_nguy`, `ket_thu`, `ham_vat`, `ha_gian`, `luong_tam_gay`, `lay_duoc`, `muon_thu`. Yếu tố mới: `nhuc_bo_tran` (mất mặt khi chạy hay xin tha; nặng với `hieu_thang`, `hu_vinh`, `tu_trong`; nhẹ với `nhat_gan`, `so_hai`), `loi_thang` (cái được nếu thắng trận này).
- Bỏ bảng điểm riêng giữa trận và lúc xử kẻ thua trong `nho.js`, bảng ngưỡng tag của `ket_tran.js` (`KT.thang`, `KT.thua`), thay bằng `CN`.

### 3.8 Màn hình [Claude]
- **Trận:** sân nhìn chéo như bản thử; thanh máu, Thế, nội lực; mỗi địch có thanh nhỏ trên đầu; tên, nấc thấy được theo luật nhìn thấu (`uoc_luong.js`). Bảng dừng ở giữa màn, nút lớn.
- **Chuẩn bị trận** (đã có): xếp chiêu vào phím Q E R và hàng nhiều nấc; 4 ô vật; đồng đội sẽ theo; công tắc Hạ sát chiêu.
- **Điện thoại có trong EA** [ND, §7 câu 8]: Steam và Google Play cùng lúc, nên trận 3D phải đánh được bằng cảm ứng từ EA. Đề xuất [Claude]: cần gạt ảo bên trái để đi; bên phải nút đánh (giữ = chuỗi), đỡ (giữ), né, ba nút chiêu Q E R, nút vật; ngắm tự động về địch gần hướng đang đi (thay chuột); lướt = vuốt nhanh cần gạt. Vùng đòn và dấu «!» to hơn trên màn nhỏ. Bản thử có nút trên màn bấm bằng ngón (`pointerdown`), chưa chạy thử trên máy thật (chưa kiểm).
- **Đóng gói:** Three.js đang tải từ mạng; bản Steam và Google Play phải chứa sẵn.
- **Chữ:** mọi câu mới theo mã khoá (`166` §3.8): `tran.dung.bo_tron`, `tran.dung.cau_xin`, `tran.ket.chay_thoat`…

### 3.9 Dữ liệu và mã cần thêm
- `battle(kho, ten, lv, o)` thành «vào trận / kết trận» có hàm gọi lại, vì trận 3D chạy nhiều giây; phần sau trận của `ket_tran.js`, `di_san.js`, `to_doi.js`, `demo.js` (tua nhanh) dời vào một chỗ chạy khi trận kết (§8 P1). Trận của người chơi luôn mở trận 3D (tua nhanh, tu dài ngày dừng lại); chỉ mô phỏng Sổ thiên cơ và bot `?bot=7` gọi T0, trả ngay như nay.
- Bộ đấu thủ chung; script sinh tham số đòn 3D; `CF` trận 3D đọc chỉ số; `kq` chung cho 3D và T0 (thắng, máu còn, ai gục, ai chạy, ai được cứu, vật đã dùng).
- `S.tran_do` (hạt, ảnh đấu thủ lúc vào); `S.chuan_bi`: phím chiêu, hàng nấc, đồng đội.

### 3.10 Để sau
- Núm nén chênh tiểu nấc (§3.6); xem NPC đánh nhau tại chỗ; địa hình trong trận (đá, đầm, vùng đỏ của `107`); ám khí ném; thú cưỡi trong trận; Nộ, tuyệt kĩ.
- Ngoài phiếu: vẽ động tác, dựng cảnh 3D (nhưng trận 3D cần chúng để chơi được, xem §5).

## 4. Đụng gì với luật đã chốt

| Luật | Nguồn | Đụng thế nào | Cách xử |
|---|---|---|---|
| 5 Slot tự diễn thay mô hình E; quyết định nằm ở bước chuẩn bị | `96` §5, `105` §9f [ND 2026-12-02/03] | Trận người chơi chuyển sang 3D | Người dùng chọn 2026-12-23 (§7 câu 1). Slot giữ làm bộ phím, Thế và nội lực giữ làm lõi |
| Tự đánh tính thẳng từ chỉ số; mô phỏng và NPC cũng vậy | `123` §5 [ND 2026-12-14] | Nay khớp: T0 cho mọi trận không có tay người | — |
| NPC đánh nhau đọc chỉ số ra kết quả | `144` §1 [ND] | Khớp (T0) | — |
| Tu luyện không gắn chiến đấu | `144` §1 [ND] | Không đụng | — |
| NPC chọn bằng `CN`, không cổng cứng + xúc xắc | `CLAUDE.md` [ND] | `nho.js`, `ket_tran.js` đang trái luật | §3.7 |
| Lưu rồi nạp lại không đổi được kết quả | §0 phiếu [ND] | Trận theo tay: đánh lại thì khác | May rủi và máy địch theo hạt trận, tự lưu khi vào trận, khoá lưu tay. Thoát game giữa trận tính như bỏ trốn thành [ND, §7 câu 9]. Nạp ô lưu tay cũ hơn (trước trận) vẫn đánh lại được, như mọi game có ô lưu |
| Trường côn quét thêm địch, chờ trận nhiều địch | `105` §9h [ND] | Trận 3D đòn quét đã trúng nhiều địch | Đổi «Trường côn» thành tầm quét rộng hơn (tạm) |
| Hộ thân cứu trước đòn gây tử vong, mỗi trận một lần | `34` §5 [ND] | Trong trận không ai chết; «mỗi trận một lần» nay là mỗi nguồn một lần (`182` §7 câu 5) | §3.5 theo §7 câu 6 (a) và D03 §7 câu 7 (Hạ sát chiêu) |
| Dừng trận không đổi gì ảnh hưởng trận | §7 câu 3 [ND] | Công tắc Hạ sát chiêu đổi được khi dừng | Người dùng chốt ở D03 §7 câu 7; là ngoại lệ duy nhất (§3.3) |
| Thế đỡ máu ở thôn | `121` §13 | Hai luật Thế song song | Khi thôn vào game chính (D06) dùng luật chung |
| Tinh chỉnh số trận để sau Có 1 | `KE-HOACH-CODE-EA.md` [ND] | Không đụng: chỉ đo, không chỉnh | §3.6 |
| Mọi việc tốn tinh lực, thời gian theo tháng | §0 phiếu [ND] | Trận không tốn thêm; việc gây ra trận đã tốn | — |

## 5. Chia đợt code

Cỡ tính bằng ngày PC như `171`, chỉ để so. Bản 1 (tự diễn) cỡ ≈ 37; bản 3D lớn hơn rõ (≈ 69, gồm bản điện thoại), chưa tính vẽ động tác, dựng cảnh (ngoài phiếu).

| Đợt | Làm gì | Kiểm được bằng | Cỡ |
|---|---|---|---|
| Đ1 | Tách luật trận 3D khỏi phần vẽ; máy chung cho mọi đấu thủ, bỏ lệch hai phe, gieo theo hạt, bước cố định; sửa mức máy; chạy máy đấu máy trong Node | K1; một trận máy đấu máy chạy không hình | 10 |
| Đ2 | Nối trận 3D vào game (cùng trang, không qua khung cổng khác; đóng gói Three.js); 22 nơi gọi `battle` thành vào trận / kết trận, dời phần sau trận; tua nhanh, tu dài ngày dừng khi gặp trận; `S.tran_do`, tự lưu, khoá lưu tay, thoát giữa trận tính bỏ trốn; bot `?bot=7` đánh bằng T0 | Mọi nơi gọi ở `CO-CHE-GAME.md` §4, §13 chạy thật; bot không lỗi | 11 |
| Đ3 | Chỉ số, 7 binh khí (nối 4 loại còn thiếu), kĩ năng → đòn 3D (script, thêm kiểu chiêu, chiêu buff, 8 trạng thái xấu); phím xếp hàng nhiều nấc; vật từ túi; hướng A/B, kình | K4; bấm thật đủ 7 binh khí | 15 |
| Đ4 | Đồng đội có máy phe ta, bầy thú và máy thú, NPC có tên dựng từ `p.kn`; bỏ ba mẹo gộp | K9; săn bầy, hộ vệ, tổ đội chạy thật | 8 |
| Đ5 | Bảng dừng, lối thoát, cầu xin, dừng tay, địch xin tha; Hạ sát chiêu, cứu gục, mở lại trận sau bước kết liễu; `CN` cho NPC giữa trận; `ket_tran.js` qua `CN` | K5, K6, K7 | 6 |
| Đ6 | T0 khớp máy đấu máy; `NHO.gt`, `XH.danh`, `to_doi.js`, lời báo của mô phỏng theo T0; đo đường chênh nấc | K2, K3, K11 | 5 |
| Đ7 | Điện thoại (bắt buộc cho EA): cần gạt ảo, nút cảm ứng, ngắm tự động, giao diện trận cho màn 6"; hiệu năng (giảm hình, giới hạn người trên sân); chạy thử trên máy Android tầm trung thật | K10, K12 | 12 |
| Đ8 | Gỡ trận `chien.js` khỏi người chơi; cập nhật `CO-CHE-GAME.md`, `test_case/chien_dau.md` | `kiem_co_che.js`, `kiem_duet.js` | 2 |
| Tổng | | | ≈ 69 |

Đ1 → Đ2 → Đ3 → Đ4 nối tiếp; Đ5 sau Đ2; Đ6 sau Đ1 (đo) và Đ4 (nhiều người); Đ7 sau Đ3. **K2 (T0 khớp) nên làm trong Có 1**, vì thú hoạn, tranh địa bàn, tiễu phỉ ở `KE-HOACH-CODE-EA.md` đợt 3, 5 dựa vào trận NPC; nếu trận 3D chưa xong thì tạm khớp T0 với `chien.js`, đổi khi Đ1 xong.

## 6. Đo và ca kiểm

| # | Điều kiện đạt |
|---|---|
| K1 | Máy đấu máy cùng hạt → hai trận giống hệt; dừng rồi tiếp tục → trận như không dừng; nạp ván giữa trận → vào lại đúng trận đó |
| K2 | 30 cặp ngẫu nhiên (nấc 2–14, chênh −2…+2) và 10 cặp 3 chọi 3: tỉ lệ thắng T0 lệch máy đấu máy (100 trận) không quá 8 điểm |
| K3 | Ghi đường chênh nấc máy đấu máy, hai cách: cùng bộ chiêu chỉ khác nấc; bộ chiêu ngẫu nhiên. Chưa đặt đích (§7 câu 2) |
| K4 | Trận 1–1 cùng nấc 20–60 s; nhiều người ≤ 120 s |
| K5 | Bảng dừng chỉ có bốn nút; Dừng tay chỉ hiện khi địch dưới 25 % máu; cầu xin một lần mỗi trận |
| K6 | Bỏ trốn: kẻ đuổi chậm hơn → thoát gần hết; nhanh hơn rõ → hầu như bị bắt; đang khựng → không chạy được; thoát thì không qua `ket_tran.js`, không mất bạc |
| K7 | NPC nhát (`nhat_gan`, `so_hai`) chạy hoặc xin tha nhiều gấp ≥ 2 lần NPC `dung_cam`, `hieu_thang` cùng tình thế |
| K8 | Bot `?bot=7` không lỗi JS; `DOL.chay` đạt; `kiem_duet.js` đạt |
| K9 | Máy «thường» một chọi ba người thường cùng nấc: thua ≥ 80 %; hộ vệ mạnh hơn một nấc đi cùng làm tỉ lệ thắng tăng ≥ 20 điểm |
| K10 | PC: ≥ 60 khung hình / giây với 8 người trên sân; điện thoại tầm trung: ≥ 30 với 8 người (tạm); T0 ≤ 0,3 ms một trận |
| K11 | Máy «rất khó» cầm phe ta đánh địch hơn một tiểu nấc máy «thường»: ghi tỉ lệ thắng, để biết tay giỏi bù được tới đâu |
| K12 | Trên điện thoại thật: người chơi thử thắng trận cùng nấc với máy «thường» bằng cảm ứng không khó hơn rõ so với PC (người dùng chơi thử, ghi cảm nhận); không bấm nhầm nút khi đánh nhanh |
| K13 | Thoát game giữa trận rồi nạp lại: trận kết là bỏ trốn, không lỗi, không còn `S.tran_do` |

Mức test cho phiên PC: K1, K8, K13 cao; K2, K6, K9, K10 vừa; K3, K4, K11 thấp (ghi số); K12 người dùng chơi thử.

## 7. Câu cần người dùng quyết

**Đã chọn (người dùng, 2026-12-23):**
1. EA dùng kiểu trận nào → **chiến 3D, đánh trực quan** (bản 1 đề xuất tự diễn có mốc; đã bỏ).
2. Chênh một tiểu nấc nặng tới đâu → **tạm giữ như hiện nay, tinh chỉnh sau**.
3. Mỗi trận dừng mấy lần → **lúc nào cũng được**; dừng chỉ để bỏ trốn, cầu xin…, không làm gì khác ảnh hưởng trận.
4. Quy mô nhiều người → **với 3D đánh nhiều thoải mái**.
5. Bỏ chạy thoát thì mất gì → **chỉ thua trận**.
6. Hộ thân, cải mệnh «không chết» kích lúc nào → **(a)**: ở đòn làm gục, khi bên kia có ý giết. Sau đó người dùng chốt thêm ở D03 §7 câu 7 (2026-12-23): ý giết là công tắc «Hạ sát chiêu», đổi được khi dừng; gục rồi mới chọn hạ sát thì cứu gục cũng kích và đánh tiếp (§3.5).

7. Có cho bỏ qua trận để máy tính kết quả không → **người chơi luôn đánh tay, NPC tự tính** (không có nút tự tính).
8. Trận 3D trên điện thoại vào EA lúc nào → **(a)**: EA có cả Steam và Google Play, làm điều khiển cảm ứng ngay.
9. Thoát game hoặc nạp lại giữa trận → **(c)**: tính như bỏ trốn thành công, chỉ thua trận.

Không còn câu chờ quyết. Số chênh nấc, mức máy, các số «tạm» chỉnh khi chơi thử sau Có 1.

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

### Sau khi người dùng chọn §7 (bản 2, 2026-12-23)
Vòng 1 làm trên bản 1 (trận tự diễn). Đổi sang trận 3D thì:

| mã | còn đúng không | ở bản 2 |
|---|---|---|
| P1 | đúng, nặng hơn (trận 3D chạy nhiều giây) | §3.9, đợt Đ2 |
| P2 | đúng | Dừng tay chỉ khi địch dưới 25 % máu, §3.3 |
| P3 | đổi: T0 khớp máy đấu máy 3D, không khớp `chien.js` | §3.6 |
| P4 | đúng | §3.6, đợt Đ6 |
| P5 | đúng cho cách đo | K3 đo hai cách |
| P6 | người dùng chọn (a) | §3.5 |
| P7 | đúng | §3.1 |
| P8 | đúng | §3.3 |
| P9 | thay: trận theo tay, đánh lại khác là chấp nhận | §4 |
| P10 | đúng | §3.7 |
| P11 | thay bằng §5 bản 2 (≈ 55) | §5 |
| P12 | đúng | §3.4 |
| P13 | hết: đòn quét hình quạt trong 3D trúng mọi địch trong tầm | §3.4 |
| P14 | đúng | K10 |
| P15 | thông tin: nay ở thanh trên đầu và luật nhìn thấu; phần bạc hết vì chạy chỉ thua | §3.3, §3.8 |

### Vòng 2

Soát bản 2 (§1, §2.6, §3–§7 và bảng «Sau khi người dùng chọn»). Không chạy trận 3D (cần trình duyệt); bằng chứng là dòng mã trong `thu_tran_3d/xuong2n/dau_tay.js` (viết tắt `dt:`), số đo bot ở `122` và đếm dữ liệu `DATA_HE.ky_nang` bằng Node.

| mã | mức | lỗi | bằng chứng | đề xuất sửa | trả lời |
|---|---|---|---|---|---|
| Q1 | chặn | «Máy đấu máy» (§3.6, Đ1, K1, K2, K11) chưa đo được với mã đang có, và «NPC trong trận 3D cùng luật với người chơi» (§1) chưa đúng. Máy trong `dau_tay.js` chỉ biết nhắm người chơi; phe ta không có máy (bot đo ở `122` là đoạn dán console, 4 lối cố định, bấm phím qua `DAU.bam`). Luật hai phe lệch nhau ở máu, lực, nhịp, tốc đi, và mức máy đổi cả chỉ số chứ không chỉ hành vi. Tách khỏi phần vẽ (5 ngày) không giải quyết những chỗ này. | Máy nhắm `ta`: `dt:457, 459–465, 500–512` (`huong(p, ta)`, `ta.don`). Lệch phe: `dt:112` máu địch × `cap.mau` × `mauNhom`; `dt:116` `p.cs = phe ? 1 : CHON.cs`; `dt:130` `tocR` so với `ta` hoặc chỉ `P[1]`; `dt:173` nhịp địch theo `cap.nhip`, `raDich`; `dt:246` lực địch × `cap.he` × `heVk 1,25`; `dt:12, 15, 608` đi 4,4 m/s (ta) với 3,3 (địch). 25 chỗ `Math.random`; `dt:834` bước theo khung hình. `tools/thu/bot_dau_tay.js` cần `window`, `DAU`. | Đ1 ghi rõ: một máy chung nhắm mục tiêu bất kỳ (đưa «máy phe ta» từ Đ4 về Đ1); bỏ mọi nhánh `p.phe` / `ta` thành tham số từng đấu thủ, mức máy chỉ đổi hành vi; may rủi theo hạt; bước thời gian cố định. Đo lại bảng `122` sau khi gỡ lệch, vì cân bằng cũ dựng trên lệch đó. Đ1 lên khoảng 10 (tạm). | **Nhận.** §1 sửa câu cùng luật; §3.1 thêm «Máy chung» và mức máy NPC; Đ1 lên 10. |
| Q2 | nặng | T0 lấy «sức từ cùng bộ đấu thủ» nhưng không nói kĩ năng vào sức thế nào. Bộ chiêu xoay kết quả ngang một nấc, nên nếu sức vẫn từ nấc như `XH.sm` thì K2 (cặp ngẫu nhiên, lệch ≤ 8 điểm) không đạt được, chỉnh `k` cũng không cứu. | §3.6 công thức; §2.3 `XH.sm` không tính công pháp; §2.4 và §8 P5: cùng nấc khác bộ chiêu 0–100 %. | Định nghĩa sức gồm một số hạng kĩ năng (ví dụ sát thương và phá Thế mỗi giây ước từ tham số đòn 3D sinh ở Đ3), hệ số lấy bằng hồi quy trên máy đấu máy. Ghi Đ6 cần Đ3 xong. K2 ghi rõ bộ chiêu dựng thế nào. | **Nhận.** §3.6: sức gồm bộ chiêu trong Slot và mức máy; trọng số lấy cùng `k` bằng hồi quy máy đấu máy. |
| Q3 | nặng | Ánh xạ kĩ năng ở §3.2 không sinh bằng script từ các trường đã kể được. (1) 141 tâm pháp có chiêu chủ động đều là buff bản thân, mà trận 3D không có loại chiêu buff. (2) 188 công pháp không có binh khí, không có trường tầm, góc, hình đòn, động tác. (3) Dữ liệu có 11 trạng thái xấu, trận 3D có 3. (4) Trận 3D mới nối 3 trong 7 binh khí. (5) Chiêu võ của binh khí (lướt, xoay, bổ… `c1–c6`, bot đo mạnh nhất) không rõ còn không khi Q E R chỉ là công pháp, tâm pháp; võ kĩ thứ hai trở đi trong Slot đi đâu cũng không nói. | Node đếm `DATA_HE.ky_nang`: `muc_tieu: ban_than` 141 (đều là `tam_phap`, ví dụ «Dương Hoả Quán Thể»); `cong_phap` 188 đều `binh_khi: null`; trạng thái: `chay_mau` 111, `nut_giap` 55, `choang` 28, `nhiem_doc` 28… Trận 3D: `CF.ky`, `CF.don` toàn đòn đánh (`dt:26–54`), `hieu` chỉ `chay`, `te`, `lam`; `CF.bo` chỉ `quyen`, `kiem`, `gay` (`dt:69–72`, `TEN_VK` `dt:683`), dù `dong_tac.json` có động tác `dao_`, `thuong_`, `chuy_`, `doan_` (22–25 mỗi loại). `122`: «lướt+xoay+bổ 45 · 44; các bộ có công pháp 28–39». | Thêm bảng ánh xạ: chiêu buff (thời gian, nội lực, động tác chung); khuôn hình đòn công pháp theo nguyên tố và từ khoá tên (vài khuôn viết tay); 8 trạng thái thiếu đổi ra gì trong thời gian thực; chỗ của chiêu võ `c1–c6` và võ kĩ thứ hai. Đ3 ước lại (khoảng 16, tạm). | **Nhận.** §3.2: thêm kiểu chiêu (năm kiểu của `123` §3), chiêu buff, 8 trạng thái xấu, nối 4 binh khí; `c1–c6` quyết ở Đ3. Đ3 lên 15. |
| Q4 | nặng | Bỏ trốn gần như chắc thành, nên trận sinh tử, ám sát tránh được không mất gì. Cùng chỉ số thì địch không bao giờ đuổi kịp vì tốc đi nền thấp hơn; địch chỉ nhanh hơn khi tỉ số tốc từ khoảng 1,16. Sân bán kính 14 m, người chơi xuất phát gần giữa: chạy khoảng 3 s là ra rìa, còn có lướt và né. K6 không có ca cùng tốc. T0 chạy thoát theo chênh nấc (`NHO.gt`), khác luật 3D. | `dt:12` `di 4,4`, `dt:15` `dich.di 3,3`, `dt:608` nhân `tocR`; kẹp tốc 0,8–1,25 (`dt:24`): địch nhanh nhất 3,3 × 1,25 = 4,1 m/s, ta chậm nhất 4,4 × 0,8 = 3,5. `san_3d.js:11` `BK = 14`; `dt:136` ta ở (0; 1,5). §3.3, K6. | Cùng tốc nền cho mọi người (đi cùng Q1). Lối thoát phải đứng trong 1–2 s (tạm), trúng đòn thì ngắt; địch đông hoặc trận có ý giết thì một địch chặn lối. K6 thêm ca cùng tốc (đích tạm 30–60 %). T0 chạy thoát hiệu chỉnh theo số đo 3D. | **Nhận.** §3.3: lối thoát xa chỗ vào trận, phải đứng thoát 1,5 s, trúng đòn thì đứng lại; địch cùng tốc nền. |
| Q5 | nặng | «Dừng lúc nào cũng được» mà «tiếp tục thì trận đúng như trước lúc dừng»: người chơi bấm dừng liên tục là thành chạy chậm, nhìn vùng đòn rồi đỡ sát nhịp, né đòn vàng. Đỡ, né, gạt của `122` dựa vào phản xạ trong khoảng vài phần mười giây, nên lách này làm mất phần «tay» mà §1 dựa vào. | §3.3; khoảng ăn `dt:11` `gat.cua .25`, `dt:20–21` khựng, giao thủ `cua .45`; bot «giỏi» đỡ khi đòn còn dưới 0,16 s (`bot_dau_tay.js`). | Giữ ý người dùng (dừng bất kỳ lúc nào), nhưng lúc dừng che sân và vùng đòn; bấm Tiếp tục thì đếm 0,5 s (tạm) trước khi chạy. Hoặc ghi ở §4 là chấp nhận. Thêm ca vào K5. | **Nhận.** §3.3: bảng dừng che sân, tiếp tục đếm 0,5 s; vẫn dừng không giới hạn như người dùng chọn. |
| Q6 | nặng | §4 tự quyết «kết quả khác do tay là chấp nhận» với luật [ND] «lưu rồi nạp lại không đổi được kết quả», không đưa lên §7, trái §0 phiếu («không tự bỏ luật cũ»). Thực tế: thua thì thoát game hoặc nạp ô tự động lúc vào trận, đánh lại từ đầu đủ máu, bao nhiêu lần cũng được, kể cả trận sinh tử; ra «Tự tính» thua thì nạp lại đánh tay. | §3.3 «nạp ván đang giữa trận thì vào lại trận đó từ đầu»; §4 dòng «Lưu rồi nạp lại»; `CAN-VIET-DAC-TA.md` §0. | Đưa lên §7: (a) thoát hoặc nạp giữa trận tính như bỏ trốn (chỉ thua trận); kết trận thì ghi đè ô tự động ngay; kết quả «Tự tính» ghi ngay khi bấm. (b) Cho đánh lại tự do. Đề xuất (a). | **Nhận, lên §7 câu 9** (đề xuất: thoát giữa trận tính như bỏ trốn thành). |
| Q7 | nặng | Chưa nói NPC trong trận với người chơi dùng mức máy nào, mà mức máy quyết thắng thua ngang chỉ số. Nếu mọi NPC dùng «thường» thì cùng nấc người chơi lùi đỡ là gần như thắng chắc, «tay bù một phần» (§1) thành bù rất nhiều. Ngược lại «Tự tính» theo T0 máy đấu máy (khoảng 50 % cùng nấc) thua xa đánh tay, nên câu 7 (b) gần như không ai dùng ở trận ngang sức. | `122` bot «lùi đỡ», cùng chỉ số: máy thường thắng 94–97 %, máy khó 52–55 %; chỉ số ×0,85: thường 34 %, khó 2 %. `dt:40–45` mức máy đổi cả `mau`, `he`, `nhip`. §3.1, §3.6, §7 câu 7. | §3.1 thêm luật mức máy cho từng NPC từ trường có sẵn (nấc, kinh nghiệm chiến đấu, tính cách), ghi tạm. «Tự tính» lấy T0 nhân theo tỉ lệ thắng thật của chính người chơi, như `123` §5 [ND] đã cho («theo tỉ lệ của người chơi nếu cần»). | **Nhận.** §3.1 mức máy theo loại NPC; nêu việc sửa mức máy ở Đ1; câu 7 ghi T0 tính phía người chơi như máy «thường». |
| Q8 | nhẹ | Hai mục lệch nhau và lệch mã: §3.4 ghi hệ số lính «45 % máu, 40 % lực», §2.6 và mã là 0,65 và 0,55. §3.2 nói sát thương «thay `cs` trong `botThe`», nhưng `botThe` chỉ trừ Thế; sát thương ở `satThuong`. | `dt:15`, `dt:112`, `dt:246`; `dt:247` `a.cong / b.chiu`; `dt:250` `botThe`. | Sửa §3.4 thành 65 % / 55 %; §3.2 tách dòng sát thương (`satThuong`) và dòng Thế (`botThe`). | **Nhận.** Sửa 0,65 / 0,55 ở §3.4; §3.2 tách sát thương và Thế. |
| Q9 | nhẹ | «Dừng tay» ở trận nhiều địch chưa rõ: hiện khi «địch đang nhắm» dưới 25 % máu, rồi «trận kết, mình thắng, địch rút», tức là các địch còn đầy máu cũng rút. K5 chỉ có ca một địch. | §3.3, K5; §3.4 «đánh nhiều thoải mái». | Nhiều địch thì Dừng tay chỉ hiện khi mọi địch còn đứng dưới 25 % (tạm), hoặc chỉ địch đó rút còn trận đánh tiếp. Thêm ca K5. | **Nhận.** Dừng tay hiện khi tổng máu bên kia dưới 25 %, cả bên kia rút. |
| Q10 | nhẹ | Đ2 (cỡ 8) gộp ba việc mà vòng 1 đã ước riêng một phần là 5: đổi 22 nơi gọi `battle` sang vào trận / kết trận, nối trận 3D vào trang game, đóng gói. Trận 3D đang sống nhờ trang xương: 16 file script, `dauTay(D)` gọi từ mã viết thẳng trong `tran_vo_hiep.html`, nạp `dong_tac.json` 2,7 MB. Bot `?bot=7` (K8) không đánh tay được nhưng §3.9 không kể nó trong «nơi gọi T0». | `tran_vo_hiep.html:13–28, 662`; `dong_tac.json` 2.730.198 byte; §8 P1, P11; §3.9. | Tách Đ2 thành hai đợt (nơi gọi; nối và đóng gói), ước lại; §3.9 ghi bot và tua nhanh luôn dùng T0. Tổng §5 cộng Q1, Q3, Q10 lên khoảng 64 (tạm). | **Nhận.** Đ2 lên 10, ghi 22 nơi gọi và bot dùng T0. Tổng ≈ 65. |

**Tổng vòng 2:** 10 dòng: 1 chặn (Q1), 6 nặng (Q2–Q7), 3 nhẹ.

**Trả lời vòng 2:** nhận cả 10; Q6 lên §7 câu 9. Hết hai vòng theo `CAN-VIET-DAC-TA.md` §3.
