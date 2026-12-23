# 185 — Đặc tả thử thách tu hành (phiếu D05, 2026-12-23)

> Phiếu: `CAN-VIET-DAC-TA.md` D05. Đọc kèm: `144` §2, §3, §6, §11.2, §11.10, §11.11; `182` bản 2 (nhánh `duet/D02`, phá quan giữ như hiện tại); `181` bản 2 (nhánh `duet/D01`, trận 3D, «Tự tính», §7 câu 9); `175` §6 và TQ12; `171` (phạm vi EA).
> Nhãn: **[ND]** người dùng đã nói; **[Claude]** đề xuất, được sửa hoặc bác; **[Mã]** đã mở file kiểm ngày 2026-12-23; **«chưa kiểm»** là chưa mở mã. **Mọi số đều tạm.**
> Viết trên Claude Duet, không chạy được game: mọi điều về cảm giác chơi, thời gian thật một lượt là ước lượng.

## 1. Đích

- Ở ngưỡng 50 % và lúc phá quan, người chơi **làm một việc thật bằng tay** thay vì bấm «Đạt» (hiện bấm Đạt là luôn qua, không có rủi ro nào). Mỗi lần ngắn, khoảng 10–20 giây, chơi bằng một ngón trên điện thoại.
- **Chuẩn bị có ý nghĩa:** bị thương, chưa có đan, mới hỏng hay đã trải qua trong mô phỏng làm bài dễ hay khó đi rõ rệt. Thanh dừng ở ngưỡng chờ người chơi, nên người chơi chọn **lúc nào** thử.
- **Không ép chơi trò nhỏ:** luôn có nút «Tự vận», cho kết quả theo đúng luật NPC đang dùng. Người chơi tay khéo được hơn một chút (qua chắc hơn, có bậc «Viên»), người không thích trò nhỏ vẫn đi tiếp được.
- Mỗi đại cảnh giới một kiểu trò, theo thân thể đang đổi: Ngoại Luyện đánh mộc nhân theo nhịp, Nội Tức giữ hơi trong vùng, Thông Mạch dẫn khí theo đường mạch… Đổi cảnh giới thì đổi cảm giác tay.
- NPC không chơi trò nhỏ, gieo theo cùng con số «độ chắc» mà bài của người chơi dùng [ND: `144` §1, §6].

## 2. Hiện trạng [Mã]

| Phần | Mã đang làm gì | File, dòng |
|---|---|---|
| Ngưỡng | `CF.nguong = 50`, `CF.nguongHong = 10`. Từ nấc 2, khi có thanh ≥ 50 % mà chưa vượt ngưỡng (`S.th.mg` chưa bật) thì mọi thanh dừng ở 50 % | `demo/he/tu_hanh.js:26`, `219–221` |
| Bài ngưỡng | `TUH.miniGame(dat)`: tốn 10 % tinh lực (`tonTam`). Đạt bật `S.th.mg`. Hỏng: có đan đột phá thì mất đan, không mất gì; không thì mỗi thanh đang dừng −10 %; chặng có thanh «Mạch» thì tắc nghẽn kinh mạch (`TM.tacNghen`) | `tu_hanh.js:222–236` |
| Nút | Hai nút «Đạt» / «Hỏng» **do người chơi tự bấm**, nên người chơi luôn bấm Đạt được | `tu_hanh.js:356` (ngưỡng), `360` (phá quan), gắn ở `552` |
| Phá quan | `TUH.phaQuan(dat)`: đủ thanh thường và công pháp đòi (`DOI`) thì bế quan một tháng (`DP.beQuanPhaQuan`, `dot_pha.js:320`: nơi kín không lộ tin, có hộ pháp thì ít lộ; bị quấy thì việc không thành). Đan có sẵn thì tự dùng. Đạt: «Bán bộ», thanh phá quan = 20 %, `S.th.mg = false`. Hỏng: `S.th.hong++`, không có đan thì `TT.nang('đột phá thất bại')` | `tu_hanh.js:154–169` |
| Gieo | `tiLeDat = 0,5 + 0,4 × ngộ / 100`. Mô phỏng (`TUH.tuQua`) và `DP.thu` gieo bằng `rnd()` (chuỗi chung) | `tu_hanh.js:238–239`, `537` |
| NPC | Gieo `pDat` cùng công thức bằng `r()` (số theo tháng); hỏng ngưỡng −10 %, hỏng phá quan thì bị thương (`p.bt`). Lần hỏng không làm lần sau dễ hơn | `tu_hanh.js:480–488` |
| Đường cũ (`?th=0`) | Có «hỏng cộng dồn» (+5 % mỗi lần, trần 25 %), «nán lại», «trải nghiệm đột phá» +10 % (thưởng mô phỏng, `mo_phong.js:281`). Đường mới chưa nối trải nghiệm (`144` §11.10 «chưa làm») | `dot_pha.js:33–34`, `269` |
| Số lần gặp | Mỗi nấc 2–19 một ngưỡng (18); nấc 4, 7, 11, 15, 18 thêm ngưỡng trên thanh phá quan sau khi bán bộ (5) và bài phá quan (5). **28 lần mỗi đời** nếu lần nào cũng qua | suy từ `CF.chang`, `CF.quan`, `lenNac` (`tu_hanh.js:123–132` đặt lại `S.th`) |
| Lưu | Một ô tự lưu (mỗi lần qua ngày) và hai ô lưu tay, lưu tay lúc nào cũng được | `demo/luu.js:1`, `56–58` |
| Tinh lực | `S.tam` là tinh lực, hồi đầy mỗi tháng | `demo/he/thang.js:2` |
| Bộ trò nhỏ | **Chưa có** gì: không có khung canvas hay xử lý chạm cho trò nhỏ trong `demo/`. Trận 3D (`181`) có nút chạm `pointerdown` riêng, chưa chạy thử trên điện thoại | grep `pointerdown`, `canvas` trong `demo/he`, `demo/ui` |
| Phạm vi EA | Người chơi EA chắc chắn đi qua chặng 1–7 (`171` dòng 28) | `171` |

**Chưa kiểm:** `mp_song.js` đọc `TUH.trang()` lúc mô phỏng tới ngưỡng ra sao; `cach_tu.js` `nutThanh` có tự gọi bài ngưỡng ở đâu khác không; thời gian thật một tháng trong game.

## 3. Thiết kế

### 3.1 Một lần thử thách [Claude]

Điểm kích **giữ nguyên** (ngưỡng 50 % mỗi nấc, ngưỡng thanh phá quan, bài phá quan). Phá quan vẫn như `182` §3.2 [ND]: bế quan một tháng, đan tự dùng; bế quan xong (không bị quấy) mới tới bài.

1. Bảng hiện: tên bài, **độ chắc** (§3.2) kèm từng phần cộng trừ, hai nút **«Vận công»** (chơi) và **«Tự vận»** (gieo). Tốn 10 % tinh lực như hiện nay, trừ lúc bấm một trong hai nút.
2. Kết quả ba bậc:

| Bậc | Chơi | Tự vận | Hệ quả ở ngưỡng | Hệ quả ở phá quan |
|---|---|---|---|---|
| Hỏng | độ khớp < 60 | gieo trượt | như hiện nay: −10 % các thanh đang dừng; có đan thì mất đan, không mất %; chặng Thông Mạch tắc nghẽn | như hiện nay: bị thương nếu không có đan; phải bế quan lại |
| Đạt | 60–89 | gieo trúng | như hiện nay | Bán bộ, thanh phá quan 20 % |
| Viên | ≥ 90 | không có | như Đạt, thêm **+5 %** vào mỗi thanh đang dừng (vẫn chặn ở bình cảnh) | Bán bộ, thanh phá quan **30 %** |

3. Lần đầu gặp mỗi kiểu trò: một lượt **thử tay** miễn phí, không tính kết quả, kèm hai dòng hướng dẫn. Sau đó nút «Thử tay» vẫn ở bảng, không tốn tinh lực, không đổi gì trong ván.

### 3.2 Độ chắc `k` — một số dùng chung [Claude]

`k = 0,5 + 0,4 × ngộ / 100` (công thức đang có, giữ để không đổi số đo NPC ở `144` §11.11) **+ 0,05 mỗi lần hỏng trước ở cùng chỗ** (trần +0,15, qua thì xoá) **+ 0,10 trải nghiệm** (§3.7, dùng một lần) **− 0,10 khi đang bị thương** (bất kỳ bậc nào ở `TT.cur()`), kẹp 0,10–0,95.

`k` dùng ở ba chỗ, nên người chơi và NPC cùng một luật:
- **NPC và Tự vận:** xác suất Đạt = `k`.
- **Vận công:** độ rộng vùng đúng của trò = gốc × (0,6 + 0,8 × `k`). Ngộ 50, chưa hỏng: × 1,16; đang bị thương: × 1,08.
- **Bảng:** hiện `k` thành chữ «chắc khoảng 70 %» và các phần cộng trừ, để người chơi biết nên chờ lành thương, chờ có đan hay thử luôn.

Đan đột phá **giữ vai cũ** (hỏng không mất), không cộng vào `k`, để không cộng hai lần.

### 3.3 Sáu trò theo chặng [ND danh sách M1–M6, Claude gán lại]

`144` §3 đã chốt trò cho năm bài phá quan; cột «Dùng cho» ở `144` §6 là gán tạm. Gán dưới đây: **ngưỡng trên thanh phá quan dùng cùng trò với bài phá quan đó**, ngưỡng thường theo chặng.

| Chặng | Ngưỡng thường | Ngưỡng thanh phá quan | Bài phá quan |
|---|---|---|---|
| Ngoại Luyện (2–4) | M1 | M1 (Cảm khí) | 4→5: M1 [ND `144` §3] |
| Nội Tức (5–7) | **M3** «giữ hơi» (§7 câu 5) | M2 (Thông mạch đầu) | 7→8: M2 [ND] |
| Thông Mạch (8–11) | M2 | M3 (Nén kình) | 11→12: M3 [ND] |
| Hoá Kình (12–15) | M3 | M4 (Hợp khí) | 15→16: M4 [ND] |
| Đại Tông Sư (16–18) | M5 (hấp linh khí, đánh tan tạp khí) | M6 (Câu thông) | 18→19: M6 [ND] |
| Cực Cảnh (19) | M6 | — | — |

Luật chung mọi trò: một ngón (chạm, giữ hoặc kéo), không cần hai tay, không nhấn trúng vật nhỏ; dài ≤ 20 giây; chấm **độ khớp 0–100**; bố cục và nhịp sinh theo băm (§3.6); nấc càng cao thì nhanh hơn hoặc dài hơn một chút (thông số từng nấc trong dữ liệu, §3.9).

| Trò | Cách chơi | Độ khớp | `k` nới gì | Khó dần theo nấc |
|---|---|---|---|---|
| M1 Vòng sáng | Vòng sáng co dần về một dải đích; **chạm bất kỳ đâu** khi vòng nằm trong dải. 5 nhịp (phá quan 7) | trung bình điểm mỗi nhịp: giữa dải 100, mép 50, trượt 0 | bề rộng dải | vòng co nhanh hơn, khoảng nghỉ lệch nhịp |
| M2 Kéo theo đường | Đặt ngón ở huyệt đầu, kéo theo đường mạch trên hình thân người tới huyệt cuối. Ra khỏi hành lang quá 0,4 s là đứt | % chiều dài đi trong hành lang, trừ khi đứt | bề rộng hành lang (≥ 44 px trên điện thoại) | đường dài hơn, nhiều khúc hơn |
| M3 Giữ / nhả | **Giữ bất kỳ đâu** thì khí dâng, nhả thì hạ; giữ kim trong vùng đang trôi 8–12 s | % thời gian kim ở trong vùng | bề rộng vùng | vùng trôi nhanh hơn; Hoá Kình thêm «xung» giật bất chợt |
| M4 Nối điểm màu | Lưới 5×5 (phá quan 6×6), năm cặp điểm theo ngũ hành; kéo nối từng cặp, không cắt nhau | số cặp nối được / 5 × 90; phủ kín lưới thì 100 | số đoạn vẽ sẵn làm gợi ý (0–2), giờ cho phép | lưới lớn hơn |
| M5 Đánh tan hạt | Hạt linh khí bay vào giữa; **chạm hạt tạp** (khác hành) trước khi tới giữa, 15 s | 100 − % hạt tạp lọt vào | hạt to hơn, bay chậm hơn | nhiều hạt tạp hơn |
| M6 Vẽ lại nét | Một nét bút hiện 1,5 s rồi tan; vẽ lại bằng một ngón | độ giống hình sau khi chuẩn hoá cỡ và vị trí | nét hiện lâu hơn, sai số cho phép lớn hơn | nét nhiều khúc hơn |

Lưới M4 và đường M2 **không sinh tự do** mà lấy từ bộ mẫu làm tay có sẵn lời giải (dữ liệu), băm chọn mẫu và lật, xoay, để khỏi ra bài không giải được.

### 3.4 Gặp bao nhiêu lần, có chán không [Mã + Claude]

| Chặng | Ngưỡng | Phá quan | Cộng | Trò |
|---|---|---|---|---|
| Ngoại Luyện | 3 + 1 | 1 | 5 | M1 |
| Nội Tức | 3 + 1 | 1 | 5 | M3, M2 |
| Thông Mạch | 4 + 1 | 1 | 6 | M2, M3 |
| Hoá Kình | 4 + 1 | 1 | 6 | M3, M4 |
| Đại Tông Sư | 3 + 1 | 1 | 5 | M5, M6 |
| Cực Cảnh | 1 | — | 1 | M6 |
| **Cả đời** | | | **28** (thêm mỗi lần hỏng một lần) | |

- EA (chắc qua chặng 1–7): 10 lần; tới hết Thông Mạch: 16. Mỗi lần ≤ 20 giây cộng bảng, cả đời dưới 15 phút chơi trò nhỏ. Nguy cơ **không phải chán** mà là **lạ tay**: mỗi trò chỉ gặp 3–6 lần, lại đúng lúc quan trọng. Vì vậy có thử tay miễn phí (§3.1 mục 3) và `k` nới vùng đúng.
- Kiểu trò lặp nhiều nhất là M1 ở Ngoại Luyện (5 lần liền); khoảng cách giữa hai lần ở nấc thấp là vài tháng trong game, ở nấc cao nhiều năm (mục tiêu `144` §11.15). Thời gian thật một tháng **chưa kiểm**.
- Người không thích trò nhỏ: Tự vận ở mọi lần, và tuỳ chọn «Luôn tự vận» (bảng không hiện nữa, tự gieo khi tới ngưỡng, ghi nhật ký).

### 3.5 Tự vận mất gì [Claude]

- Không có bậc Viên (mất +5 % ở ngưỡng, mất 10 % thanh phá quan khi bán bộ).
- Chắc đúng bằng `k`. Người chơi ngộ 47 (Thợ rèn) chưa hỏng: 69 %; người chơi chơi tay vừa phải được kỳ vọng qua chắc hơn thế nhờ vùng đúng rộng ×1,16 (chưa đo, §6 mục 6).
- Không mất gì khác: cùng tinh lực, cùng hệ quả khi hỏng. Tự vận là đường của NPC, không phải đường phạt.

### 3.6 Tất định và lưu [Claude, theo cách `181` làm với trận 3D]

- Bố cục trò và lần gieo của Tự vận dùng băm cố định `RNG.bam(hạt ván, mã người, nấc, chỗ, lần thử)` (`chỗ` = tên thanh hoặc «pq»), không dùng chuỗi `rnd()`, nên nạp lại ra cùng bài, cùng kết quả Tự vận. Lần thử chỉ tăng khi đã có kết quả.
- Bấm Vận công thì **tự lưu** vào ô tự động với trạng thái `S.tht.dang = { chỗ, lần }`, và **khoá lưu tay** tới khi có kết quả. Nạp lại hoặc thoát giữa bài: tính là Hỏng (§7 câu 3, cùng hướng với `181` §7 câu 9). Kết quả ghi đè ô tự động ngay.
- Vẫn lách được bằng cách nạp ô lưu tay cũ hơn (trước khi bấm) rồi chơi lại cùng bài: chấp nhận, như mọi game có ô lưu; bài giống hệt nên đó là luyện tay, không phải đổi vận.

### 3.7 Mô phỏng (Sổ thiên cơ) [Claude, nối phần `144` §11.10 «chưa làm»]

- Bản sao trong mô phỏng luôn Tự vận theo `k` của bản sao, gieo băm theo hạt của bản sao (khác ván thật). Không dừng hỏi: đây là kết quả, không phải lựa chọn lớn (G3.1 chỉ dừng ở lựa chọn).
- Dòng đời mô phỏng đã qua một bài phá quan thì phần thưởng «Trải nghiệm đột phá» (đã có ở danh sách thưởng `mo_phong.js:281`) cho **+0,10 `k`** ở đúng bài đó trong ván thật, dùng một lần. Đây là cách «người chơi đi lên nhờ mô phỏng» chạm vào thử thách.

### 3.8 NPC [ND + Claude]

- Không chơi trò nhỏ [ND]. Gieo `r() < k` như hiện nay, `k` theo §3.2: thêm phần **hỏng trước** (+0,05, trần +0,15) và **bị thương** (−0,10, đọc `p.bt > 0`). NPC không có trải nghiệm, không có Viên.
- Đây là gieo kết quả, không phải quyết hành động, nên không qua `CN` (luật `CLAUDE.md`: xác suất giữ cho kết quả thế giới).
- NPC thử ngay tháng tới ngưỡng, không chờ lành thương (chờ chuẩn bị qua `CN`: Để sau).

### 3.9 Dữ liệu, mã, chữ

- `the_gioi/du_lieu/thu_thach.json`: bảng §3.3 (trò theo chặng và chỗ), thông số từng trò theo nấc (tốc, số nhịp, bề rộng gốc, thời gian), mẫu đường M2, mẫu lưới M4, mẫu nét M6, mốc 60 / 90, thưởng Viên. Xuất qua `tools/he/x01_xuat_data_he.js` như các bảng khác.
- `demo/he/thu_thach.js` (`THT`): `THT.k(người, chỗ)`, `THT.moi(chỗ)` mở bảng, `THT.ket(bac)` áp hệ quả (gọi vào `TUH.miniGame` / `TUH.phaQuan` đã có, đổi tham số `dat` thành bậc), `THT.tuVan()`. NPC trong `hutNpc` gọi `THT.k`.
- `demo/ui/thu_thach_ui.js`: một khung canvas chung (đếm giờ, chấm điểm, chạm / giữ / kéo bằng Pointer Events, khoá cuộn trang khi đang chơi), mỗi trò một hàm vẽ nhỏ.
- Lưu: `S.tht = { hong: { chỗ: n }, trai: { nấc: 1 }, gap: { M1: 1 }, dang, luonTuVan }`. Ván cũ không có `S.tht` thì tạo rỗng; ván đang dừng ở ngưỡng thì bảng mới hiện ngay, không cần gì thêm.
- Hai nút Đạt / Hỏng chỉ còn ở `?full=1`.
- Chữ theo mã khoá (`166` §3.8): `tht.ten.M1…M6`, `tht.hd.M1…M6` (hai dòng hướng dẫn), `tht.k`, `tht.k.phan.*` (ngộ, hỏng trước, trải nghiệm, thương), `tht.ket.hong|dat|vien`, `tht.nut.van|tuvan|thu`, `tht.luon`.

**Màn hình:** ở Đạo tu, thanh dừng ở 50 % có dấu khoá và nút «Vượt ngưỡng». Bấm thì bảng hiện giữa màn: tên bài, hình nhỏ của trò, «chắc khoảng 70 %» (bấm ra các phần), ba nút. Chơi xong hiện bậc và hệ quả một dòng, rồi về Đạo tu.

### 3.10 So ba phương án (phiếu yêu cầu) [Claude]

| | A. Sáu trò M1–M6 + Tự vận (đề xuất) | B. Lưới ô kiểu Taiwu (`175` TQ12) | C. Không trò nhỏ, kết quả từ chuẩn bị |
|---|---|---|---|
| Người chơi làm gì | Tay khéo trong 10–20 s; chọn lúc thử | Tính đường đi trên lưới 20 bước, ô đặc biệt | Chỉ chọn lúc thử và chuẩn bị (lành thương, có đan, trải nghiệm) rồi gieo |
| Khác đi theo cảnh giới | Mỗi chặng một cảm giác tay | Một kiểu, chỉ đổi lưới | Không |
| Điện thoại một ngón | Có, thiết kế từ đầu | Có, nhưng lưới nhỏ trên màn 6" | Có |
| Thời gian | ≤ 20 s | 1–3 phút (ước lượng) | 1 chạm |
| NPC cùng luật | Có: cùng `k` | Phải quy lưới ra xác suất riêng | Có, trùng khít |
| Công (EA) | ≈ 6,5 ngày (3 trò) | ≈ 4–5 ngày (một trò, cần bộ sinh lưới giải được) | ≈ 1,5 ngày |
| Rủi ro | Lạ tay, tốn công vẽ | Thêm trò thứ bảy ngoài danh sách [ND]; dài hơn nên 28 lần cả đời dễ mỏi | Nhạt: đây là phương án «chuẩn bị» trước kia dựa vào **ba cách phá quan của D02, nay đã bị bỏ** [ND `182` §7 câu 1], nên chuẩn bị chỉ còn vài phần nhỏ của `k` |

A chứa luôn C: Tự vận chính là C. Làm đợt T1 (§5) trước tức là có C ngay, rồi mới thêm trò.

### 3.11 Trò nào cho EA [Claude]

Làm **M1, M2, M3** (phủ chặng 2–11, nhiều hơn phần người chơi EA chắc đi qua). M4, M5, M6 để sau EA hoặc khi D07 chốt trần nấc của EA. Tới lúc đó, chỗ dùng M4–M6 chỉ có Tự vận (không còn nút Đạt miễn phí).

## 4. Đụng gì với luật đã chốt

| Luật | Nguồn | Đụng | Cách xử |
|---|---|---|---|
| Danh sách M1–M6 | `144` §6 [ND] | Giữ đủ sáu, không thêm | — |
| Trò của năm bài phá quan | `144` §3 [ND] | Giữ đúng | — |
| Cột «Dùng cho» `144` §6 | gán tạm | Đổi: Nội Tức → M3, Đại Tông Sư → M5; luyện hoá vật và lĩnh ngộ công pháp **không** có trò (§7 câu 6) | Ghi lại vào `144` khi duyệt |
| NPC không chơi, gieo theo tư chất | `144` §1, §6 [ND] | Mã gieo theo ngộ tính, chữ chốt nói «tư chất» | Giữ công thức mã (ngộ tính là một tư chất), thêm phần hỏng trước và thương. Bình cảnh đã dùng tư chất từng thanh rồi |
| Hỏng −10 %, đan, tắc nghẽn | `144` §11.10 | Giữ nguyên | Hỏng của bài chơi tay dùng đúng hệ quả này |
| Phá quan giữ như hiện tại | `182` §3.2 [ND] | Chỉ thay hai nút bằng bài, bế quan và đan như cũ | — |
| `182` R2C «Kinh mạch bền» | `182` §3.5 | Dựa vào tắc nghẽn khi hỏng ở Thông Mạch | Giữ tắc nghẽn |
| `182` §1 «ít hỏng thì nâng cơ hội» | `182` bản 2 | Bản 2 lấy căn cơ = căn cốt, không đọc số lần hỏng; câu ở §1 còn sót từ bản 1 | Báo phiên D02 sửa câu; D05 không đổi căn cơ |
| Lưu rồi nạp lại không đổi kết quả | `CAN-VIET-DAC-TA` §0 [ND] | Bài chơi tay: chơi lại thì khác | Băm cố định, tự lưu, khoá lưu tay, nạp giữa bài = Hỏng (§3.6); nạp ô tay cũ hơn vẫn được (giới hạn chấp nhận). Đưa §7 câu 3 |
| Mọi việc tốn tinh lực | §0 [ND] | Thử tay không tốn | Thử tay không đổi gì trong ván (như mở hướng dẫn), nên không tính là việc |
| Thời gian theo tháng; bản làng theo ngày | §0; người dùng 2026-12-23 (D06 câu 7) | Bài kích theo sự kiện (thanh tới ngưỡng), không theo thời gian | Dùng được ở cả hai bản. Lần hỏng, trải nghiệm không có hạn ngày. Chỉ có gieo NPC đang chạy theo tháng (`r()`), giữ |
| NPC cân nhắc qua `CN` | `CLAUDE.md` | Gieo là kết quả, không phải hành động | Không dùng `CN` (§3.8) |
| Tu luyện không gắn chiến đấu | `144` §1 [ND] | Trò không dùng chỉ số trận, không gọi trận 3D | — |
| Chữ theo mã khoá | `166` §3.8 | — | Mã khoá ở §3.9 |
| Người chơi lách được | §3 phiếu | (1) Chờ ở ngưỡng tới khi đủ chuẩn bị: **chủ ý**, NPC không chờ. (2) Cố hỏng để dồn +0,15: tốn 30 % thanh, tinh lực, có thể tắc mạch hay bị thương, mà chỉ nới vùng ×1,12 thêm; không đáng. (3) Nạp ô tay cũ: chấp nhận | — |

## 5. Chia đợt code

Mỗi đợt kiểm được, commit riêng, không push; sửa `CO-CHE-GAME.md` §3 (dòng «Thanh tu hành», «Phá quan») cùng commit; test case ở `test_case/tu_hanh.md` mục B, E.

| Đợt | Làm | Kiểm được khi | Công (tạm) |
|---|---|---|---|
| T1 | `thu_thach.js`: `k`, bảng với «Tự vận» thay hai nút ở mọi chỗ, ba bậc (Viên để trống), băm cố định, `S.tht`, hỏng trước, thương; NPC dùng chung `THT.k`; nối trải nghiệm từ mô phỏng | Không còn nút Đạt miễn phí ngoài `?full=1`; nạp lại ra cùng kết quả; DOL đạt; đo NPC 36 tháng lệch ≤ 0,2 nấc trung bình so với mốc `144` §11.14 | 1,5 ngày |
| T2 | Khung trò `thu_thach_ui.js` (canvas, Pointer Events, đếm giờ, chấm, thử tay, tự lưu, khoá lưu tay, nạp giữa bài = Hỏng) + **M1**; Viên | Chơi được M1 bằng chuột và bằng chạm (giả lập điện thoại trong trình duyệt); Viên +5 % đúng | 2 ngày |
| T3 | **M2** + bộ mẫu đường mạch | Chơi được bằng một ngón, hành lang ≥ 44 px ở màn 360 px ngang | 1,5 ngày |
| T4 | **M3** (hai biến thể Nội Tức, Hoá Kình) | như trên | 1 ngày |
| T5 | Chữ mã khoá, tuỳ chọn «Luôn tự vận», ca kiểm, `CO-CHE-GAME.md` | ca §6 đạt | 0,5 ngày |
| | | **Cộng EA** | **≈ 6,5 ngày** |
| T6 (sau EA) | M4 (bộ mẫu lưới), M5, M6 (chấm độ giống nét) | từng trò chơi được | ≈ 6 ngày |

## 6. Đo và ca kiểm

1. **Không còn đường miễn phí:** ở mọi chỗ (ngưỡng nấc 2–19, ngưỡng thanh phá quan, phá quan), không có `?full=1` thì không có nút cho Đạt chắc chắn.
2. **Tất định:** ngưỡng nấc 3, Tự vận, nạp lại ô tự động 5 lần → cùng kết quả. Hỏng một lần → lần sau `k` +0,05, gieo ra số khác (lần thử tăng). Vận công M1 rồi nạp lại giữa bài → tính Hỏng, thanh −10 %.
3. **`k` đúng:** ngộ 47, chưa hỏng, không thương → 0,69; bị thương → 0,59; hỏng 4 lần → trần +0,15; có trải nghiệm → +0,10 một lần rồi mất.
4. **Viên:** M1 độ khớp 95 ở ngưỡng nấc 3 → ba thanh từ 50 lên 55 (nếu bình cảnh ≥ 55); ở phá quan 4→5 → thanh Cảm khí 30 %.
5. **NPC:** đo 561 NPC, 36 tháng (như `144` §11.14): nấc trung bình theo chặng xuất phát lệch ≤ 0,2 so với mốc; chạy lại ra y hệt; DOL đạt.
6. **Cảm giác (người dùng chơi thử, chưa đo được trên Duet):** mỗi trò ≤ 20 s; người chơi lần đầu, sau một lượt thử tay, Đạt M1 khoảng 7–8 lần trong 10 ở `k` 0,7; Viên khoảng 1–2 trong 10. Lệch nhiều thì chỉnh mốc 60 / 90 hay bề rộng gốc trong `thu_thach.json`.
7. **Điện thoại (giả lập 360×780 trong trình duyệt):** cả ba trò chơi được bằng một ngón, trang không cuộn khi đang kéo, không có vật chạm nào nhỏ hơn 44 px.
8. **Luôn tự vận:** bật lên, tu tới ngưỡng → tự gieo, ghi nhật ký, không hiện bảng.

## 7. Câu cần người dùng quyết

1. **Phương án thử thách.**
   - (a) Sáu trò M1–M6, luôn kèm Tự vận theo luật NPC.
   - (b) Lưới ô kiểu Taiwu cho mọi bài.
   - (c) Không trò nhỏ, chỉ chuẩn bị rồi gieo.
   - **Đề xuất (a).** Đúng danh sách bạn đã chốt, mỗi cảnh giới một cảm giác tay, và (c) đã nằm sẵn trong đó là nút Tự vận. (c) đứng riêng thì nhạt vì ba cách phá quan của D02 đã bỏ.
2. **Trò nào làm cho EA.**
   - (a) M1, M2, M3; chỗ dùng M4–M6 chỉ có Tự vận tới sau EA.
   - (b) Đủ cả sáu trước EA (thêm khoảng 6 ngày công).
   - (c) Chỉ M1, M2.
   - **Đề xuất (a).** Ba trò phủ tới hết Thông Mạch, xa hơn chặng 1–7 người chơi EA chắc qua; M4–M6 chờ D07 chốt trần nấc.
3. **Nạp lại hoặc thoát giữa bài chơi tay.**
   - (a) Tính là Hỏng.
   - (b) Cho chơi lại từ đầu, không phạt.
   - **Đề xuất (a).** Giữ luật «nạp lại không đổi được kết quả», cùng hướng với đề xuất trận 3D (`181` câu 9). Phạt chỉ là −10 % thanh, nhẹ. Nạp ô lưu tay cũ hơn vẫn được.
4. **Có bậc Viên không.**
   - (a) Có: ngưỡng +5 % thanh, phá quan bán bộ 30 % thay 20 %.
   - (b) Không: chỉ Đạt / Hỏng.
   - **Đề xuất (a).** Cho tay khéo một phần thưởng nhỏ, để «Vận công» đáng chọn hơn «Tự vận». Phần thưởng nhỏ nên không phá tốc độ tu.
5. **Ngưỡng ở Nội Tức (nấc 5–7) dùng trò nào.**
   - (a) M3 giữ hơi.
   - (b) M1 tiếp (ít công, nhưng 7 lần M1 liền trong vài giờ đầu).
   - (c) M6 lĩnh ngộ (hợp «thức hải» nhất nhưng khó làm nhất).
   - **Đề xuất (a).** Người chơi EA gặp đủ ba cảm giác tay trong chặng 1–8, và M3 rẻ nhất trong ba trò.
6. **Luyện hoá vật và lĩnh ngộ công pháp có trò nhỏ không** (`144` §6 gán tạm M5, M6).
   - (a) Không, giữ nút như hiện nay.
   - (b) Có.
   - **Đề xuất (a).** Hai việc này làm hàng chục lần mỗi nấc, gắn trò vào thì mỏi tay; bình cảnh công pháp đã có ba cách qua riêng (`177`).

## Để sau

- NPC chờ lành thương hoặc chờ đan rồi mới thử, cân nhắc qua `CN`.
- Thử tay trong mô phỏng (luyện trò trên dòng đời mô phỏng).
- Mức hỗ trợ cho người khó dùng tay (chậm nhịp, vùng rộng hơn) ngoài «Luôn tự vận».
- Âm thanh từng trò (D10).

## 8. Phản biện
