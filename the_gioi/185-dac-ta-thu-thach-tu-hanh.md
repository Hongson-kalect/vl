# 185 — Đặc tả thử thách tu hành (phiếu D05, 2026-12-23)

> Phiếu: `CAN-VIET-DAC-TA.md` D05. Đọc kèm: `144` §2, §3, §6, §11.2, §11.10, §11.11; `182` bản 2 (nhánh `duet/D02`, phá quan giữ như hiện tại); `181` bản 2 (nhánh `duet/D01`, trận 3D, «Tự tính», §7 câu 9); `175` §6 và TQ12; `171` (phạm vi EA).
> Nhãn: **[ND]** người dùng đã nói; **[Claude]** đề xuất, được sửa hoặc bác; **[Mã]** đã mở file kiểm ngày 2026-12-23; **«chưa kiểm»** là chưa mở mã. **Mọi số đều tạm.**
> Viết trên Claude Duet, không chạy được game: mọi điều về cảm giác chơi, thời gian thật một lượt là ước lượng.
> **Bản 4 (2026-12-23): người dùng đã chốt cả tám câu §7 và xác nhận cách hiểu câu 6.** Đổi theo chốt: làm đủ sáu trò cho EA (§3.11, §5); luyện hoá vật và lĩnh ngộ công pháp có trò nhỏ, trừ khi chênh cảnh giới hơn một (§3.12). Bản 3: sau hai vòng phản biện. Bản 2 (sau vòng 1): tách bế quan khỏi bài phá quan; thử tay dùng bài khác bài thật; `k` có đòn bẩy lớn hơn ở bài tay; đan nới độ chắc theo `144` §11.2; mã chỗ cố định; khoá băm riêng cho mô phỏng; khoá lưu ngay trong `LUU.save`; «Luôn tự vận» chỉ ở ngưỡng.

## 1. Đích

- Ở ngưỡng 50 % và lúc phá quan, người chơi **làm một việc thật bằng tay** thay vì bấm «Đạt» (hiện bấm Đạt là luôn qua, không có rủi ro nào). Mỗi lần ngắn, khoảng 10–20 giây, chơi bằng một ngón trên điện thoại.
- **Chuẩn bị có ý nghĩa:** bị thương, chưa có đan, mới hỏng hay đã trải qua trong mô phỏng đổi độ chắc. Với Tự vận đó là đổi thẳng tỉ lệ qua; với bài chơi tay là vùng đúng rộng hay hẹp khoảng 10–20 % mỗi thứ (§3.2). Thanh dừng ở ngưỡng chờ người chơi, nên người chơi chọn **lúc nào** thử.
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
| Bộ trò nhỏ | **Chưa có** trò nào. Đã có mã Pointer Events kéo, chụm hai ngón ở bản đồ và kéo ảnh cảnh, dùng lại được cho khung trò. Trận 3D nằm ở `thu_tran_3d/`, chưa ở `demo/` | `demo/ui/ban_do_moi.js:119`, `demo/ui/canh.js:167` (phản biện P15) |
| Tu ở nơi chốn | Tu bằng hành động ở nơi (chặng 1–7) cũng dừng ở ngưỡng: phần vượt 50 % bị bỏ mà không báo | `tu_hanh.js:281–285` (`TUH.them` cộng tới `gioiHan`), `cach_tu.js:110` |
| NPC ở phá quan | NPC chờ lành thương mới làm bài phá quan; ở ngưỡng thì không chờ. `hutNpc` có thể chạy nhiều lần một tháng (chỉ điểm, thỉnh giáo), nên ngưỡng có thể gieo nhiều lần | `tu_hanh.js:481–484`, `npc_hq.js:254`, `chi_diem_npc.js:29` |
| Phạm vi EA | Người chơi EA chắc chắn đi qua chặng 1–7 (`171` dòng 28) | `171` |

Mô phỏng: `mp_song.js:24–26` chỉ đọc `TUH.trang()` để tìm thanh kẹt; ngưỡng trong bản sao do `TUH.tuQua` gieo. Thưởng «trải nghiệm» ở `mo_phong.js:281` xét bản sao có **thử** phá quan ở nấc đó (`x.tu === a.nac`), cờ `ok` là `S.nac > n0` (`mo_phong.js:133`), nên ở đường mới (đạt chỉ bật bán bộ) không phân biệt qua hay hỏng; thưởng ghi vào `S.dp.trai`.

**Chưa kiểm:** thời gian thật một tháng trong game; tinh lực ở bản làng theo ngày (`demo/thon.html`).

## 3. Thiết kế

### 3.1 Một lần thử thách [Claude]

Điểm kích **giữ nguyên** (ngưỡng 50 % mỗi nấc, ngưỡng thanh phá quan, bài phá quan). Mỗi lần có một **mã chỗ** cố định: `ng` (ngưỡng của nấc, chung mọi thanh), `ngq` (ngưỡng thanh phá quan), `pq` (bài phá quan), kèm số nấc. Không dùng tên thanh, vì thanh nào chạm 50 % trước là tuỳ người chơi (`tu_hanh.js:219–220`).

**Ở ngưỡng (`ng`, `ngq`):** chạm ngưỡng ở bất kỳ đâu (Đạo tu, tu ở nơi chốn, tu dài ngày) thì nhật ký báo một dòng kèm nút mở bảng. Bảng: tên bài, **độ chắc** (§3.2) kèm từng phần cộng trừ, ô «Dùng đan» (bật sẵn nếu có đan; ở nấc 4, 7, 11, 15, 18 thì **tắt sẵn** và ghi một dòng «đan này cũng dùng cho bài phá quan», vì ba chỗ dùng chung một loại đan, `dot_pha.js:271`), ba nút **«Vận công»** (chơi), **«Tự vận»** (gieo), «Thử tay». Tốn 10 % tinh lực **một lần**, trừ lúc bấm Vận công hoặc Tự vận; phần áp kết quả tách khỏi `tonTam` để không trừ hai lần. Đóng bảng thì không mất gì, thanh vẫn dừng chờ.

**Ở phá quan (`pq`):** vẫn như `182` §3.2 [ND], tách làm hai bước:
1. Nút «Phá quan» hiện sẵn **`k` dự kiến** (tính như lúc bế quan xong; thương sẽ lành trong tháng thì không trừ), để người chơi chọn lúc nào thử trước khi trả một tháng. Bấm thì bế quan một tháng (`DP.beQuanPhaQuan`), xét bị quấy như hiện nay. Bị quấy thì việc không thành, đan chưa dùng, lần sau bế quan lại.
2. Bế quan xong, không bị quấy: ghi `S.tht.dang` (§3.6, `pha: 'cho'`, `k` lúc này), tự lưu, rồi bảng hiện ngay. Bảng phá quan **không đóng được**: chỉ có Vận công, Tự vận và Thử tay. Bài phá quan không tốn thêm tinh lực (bế quan đã dùng hết tinh lực tháng đó, `dot_pha.js:294`). Đan dùng ở bước này (như mã: sau bế quan, chỉ khi không bị quấy, `tu_hanh.js:157–158`).

**Kết quả ba bậc:**

| Bậc | Chơi | Tự vận | Hệ quả ở ngưỡng | Hệ quả ở phá quan |
|---|---|---|---|---|
| Hỏng | độ khớp < 60 | gieo trượt | Có dùng đan: mất đan, giữ %. Không đan: −10 % các thanh đang dừng; ở nấc 8–11 có thể tắc nghẽn kinh mạch (gieo như hiện nay, `thong_mach.js:17–18`) | Có đan: không bị thương. Không đan: bị thương (`TT.nang`). Phải bế quan lại |
| Đạt | 60–89 | gieo trúng | như hiện nay | Bán bộ, thanh phá quan 20 % |
| Viên | ≥ 90 | không có | như Đạt, thêm **+5 %** vào mỗi thanh đang dừng (vẫn chặn ở bình cảnh) | Bán bộ, thanh phá quan **30 %** |

**Thử tay:** lần đầu gặp mỗi kiểu trò, bảng mở bằng một lượt thử tay kèm hai dòng hướng dẫn. Sau đó nút vẫn còn ở mọi bảng, kể cả bảng phá quan, không tốn tinh lực, không đổi gì trong ván. Thử tay **không dùng bài thật**: bố cục băm bằng khoá riêng (`thu` + bộ đếm riêng), tốc và độ dài của nấc thấp nhất dùng trò đó; M2, M4, M6 lấy từ bộ mẫu luyện riêng, không nằm trong bộ mẫu của bài thật. Tập được tay, không tập được đúng bài (trừ khi nạp ô lưu tay cũ, §3.6).

### 3.2 Độ chắc `k` — một số dùng chung [Claude]

`k` = `0,5 + 0,4 × ngộ / 100` (công thức đang có, giữ để không đổi số đo NPC ở `144` §11.11)
- **+ 0,05** mỗi lần hỏng trước ở cùng chỗ (trần +0,15; qua thì xoá),
- **+ 0,10** khi dùng đan đột phá (`144` §11.2 [đề xuất, trong mục §11 người dùng đã duyệt]: đan «nới vùng đúng, giảm mất khi hỏng»; §7 câu 8),
- **+ 0,10** trải nghiệm từ mô phỏng (§3.7, chỉ ở bài phá quan, dùng một lần),
- **− 0,10** khi đang bị thương (bất kỳ bậc nào ở `TT.cur()`; ở phá quan `k` tính sau tháng bế quan nên thực tế chỉ còn thương dài hơn một tháng, tức đại thương),

kẹp 0,10–0,95.

`k` dùng ở ba chỗ, nên người chơi và NPC cùng một luật:
- **NPC và Tự vận:** xác suất Đạt = `k`.
- **Vận công:** độ rộng vùng đúng của trò = gốc × (0,2 + 1,2 × `k`). Gốc của từng trò đặt sao cho `k` 0,7 ra hệ số gần 1. Ngộ 47, chưa gì: × 1,03. Mỗi phần ±0,10 đổi vùng khoảng ±12 %: bị thương × 0,91, có đan × 1,15, có đan và trải nghiệm × 1,27. Đòn bẩy này lớn hơn bản 1 (0,6 + 0,8 × `k`, mỗi phần chỉ ≈ 7 %) để chuẩn bị đổi cả bài tay.
- **Bảng:** hai dòng, vì `k` nghĩa khác nhau ở hai nút: «Tự vận: chắc khoảng 70 %» và «Vận công: vùng đúng rộng × 1,03 (rộng hơn / hẹp hơn thường)», kèm các phần cộng trừ, để người chơi biết nên chờ lành thương, chờ có đan hay thử luôn.

Đan đổi một chỗ so với mã: ở ngưỡng, mã chỉ dùng đan khi hỏng; ở đây đan dùng lúc bấm (nếu ô «Dùng đan» bật) và cho cả hai lợi (§7 câu 8). Ở phá quan, mã dùng đan sau bế quan không bị quấy; giữ.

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
| M2 Kéo theo đường | Đặt ngón ở huyệt đầu, kéo theo đường mạch trên hình thân người (nét SVG vẽ trong mã) tới huyệt cuối. Chấm dẫn đi trước ngón 40 px để ngón không che đường. Ra khỏi hành lang quá 0,4 s là đứt | % chiều dài đi trong hành lang; đứt thì điểm = % chiều dài đã đi tới chỗ đứt | bề rộng hành lang (≥ 44 px trên điện thoại) | đường dài hơn, nhiều khúc hơn |
| M3 Giữ / nhả | **Giữ bất kỳ đâu** thì khí dâng, nhả thì hạ; giữ kim trong vùng đang trôi 8–12 s | % thời gian kim ở trong vùng | bề rộng vùng | vùng trôi nhanh hơn; Hoá Kình thêm «xung» giật bất chợt |
| M4 Nối điểm màu | Lưới 5×5 (phá quan 6×6), năm cặp điểm theo ngũ hành; kéo nối từng cặp, không cắt nhau | 14 mỗi cặp nối được (đủ năm cặp = 70), phủ kín lưới thêm 30, mỗi lần xoá vẽ lại −5 | hệ số vùng (§3.2) < 0,9: không gợi ý; 0,9–1,1: một đoạn vẽ sẵn; > 1,1: hai đoạn (tạm); giờ cho phép nhân hệ số. Hết giờ thì chấm ở trạng thái lúc đó | lưới lớn hơn |
| M5 Đánh tan hạt | Hạt linh khí bay vào giữa từ hai bên; **chạm bất kỳ đâu ở nửa màn** có hạt tạp (khác hành) để tan hạt tạp gần giữa nhất bên đó; chạm nửa không có hạt tạp là trượt. 15 s | 100 − % hạt tạp lọt vào − 5 mỗi lần trượt | hạt bay chậm hơn | nhiều hạt tạp hơn |
| M6 Vẽ lại nét | Một nét bút hiện 1,5 s rồi tan; vẽ lại bằng một ngón | độ giống hình sau khi chuẩn hoá cỡ và vị trí | nét hiện lâu hơn, sai số cho phép lớn hơn | nét nhiều khúc hơn |

Lưới M4, đường M2, nét M6 **không sinh tự do** mà lấy từ bộ mẫu làm tay có sẵn lời giải (dữ liệu), băm chọn mẫu và lật, xoay, để khỏi ra bài không giải được.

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

Bảng trên chỉ tính ngưỡng và phá quan. Luyện hoá vật và lĩnh ngộ công pháp có trò thêm (§3.12), ở đó Tự vận không có rủi ro.

- EA (chắc qua chặng 1–7): 10 lần; tới hết Thông Mạch: 16. Mỗi lần ≤ 20 giây cộng bảng, cả đời dưới 15 phút chơi trò nhỏ. Nguy cơ **không phải chán** mà là **lạ tay**: mỗi trò chỉ gặp 3–6 lần, lại đúng lúc quan trọng. Vì vậy có thử tay miễn phí (§3.1, đoạn Thử tay) và `k` nới vùng đúng.
- Kiểu trò lặp nhiều nhất là M1 ở Ngoại Luyện (5 lần liền); khoảng cách giữa hai lần ở nấc thấp là vài tháng trong game, ở nấc cao nhiều năm (mục tiêu `144` §11.15). Thời gian thật một tháng **chưa kiểm**.
- Người không thích trò nhỏ: Tự vận ở mọi lần, và tuỳ chọn «Luôn tự vận» **chỉ cho ngưỡng** (bảng không hiện, tự gieo khi tới ngưỡng, ghi nhật ký; xét lại mỗi khi qua ngày, bản theo tháng thì mỗi tháng; đang bị thương thì chờ lành; thiếu tinh lực thì chờ và ghi nhật ký một dòng; dùng đan theo một tuỳ chọn riêng, mặc định không). Phá quan luôn hỏi, vì bế quan ở đâu quyết chuyện bị quấy.

### 3.5 Tự vận mất gì [Claude]

- Không có bậc Viên (mất +5 % ở ngưỡng, mất 10 % thanh phá quan khi bán bộ).
- Chắc đúng bằng `k`. Người chơi ngộ 47 (Thợ rèn) chưa gì: 69 %. Chơi tay ở cùng `k` thì vùng đúng × 1,03; người chơi tay vừa phải được kỳ vọng qua chắc hơn 69 % (chưa đo, §6 mục 6).
- Không mất gì khác: cùng tinh lực, cùng hệ quả khi hỏng. Tự vận là đường của NPC, không phải đường phạt.

### 3.6 Tất định và lưu [Claude, theo cách `181` làm với trận 3D]

- Bố cục trò và lần gieo của Tự vận dùng băm cố định `RNG.bam(hạt ván, mã người, nấc, mã chỗ, lần thử)` (mã chỗ ở §3.1), không dùng chuỗi `rnd()`, nên nạp lại ra cùng bài, cùng kết quả Tự vận. **Lần thử** = `S.tht.hong[maCho]`, chỉ tăng khi đã có kết quả, **không kẹp** (trần +0,15 chỉ áp vào `k`), xoá khi qua; nên hỏng nhiều lần ở cùng chỗ vẫn mỗi lần một số băm mới. Trong bản sao mô phỏng (`TG.ngam`) khoá thêm `RNG.hatLech` (`rng.js:19`), để mô phỏng không cho xem trước kết quả của ván thật.
- Bấm Vận công (hoặc qua bế quan ở phá quan) thì **tự lưu** vào ô tự động với `S.tht.dang = { cho, nac, lan, pha, k }` (`pha: 'cho'` khi bảng phá quan đang hiện chưa chọn, `'choi'` khi đã bấm Vận công), và **khoá lưu tay** tới khi có kết quả. Khoá đặt ngay trong `LUU.save` (không chỉ ở nút), vì lưu tay còn gọi từ ngăn kéo (`ui/ngan_keo.js:88–89`). Nạp lại hoặc thoát khi `pha: 'choi'`: tính là Hỏng (§7 câu 3, cùng hướng với `181` §7 câu 9). Khi `pha: 'cho'` (máy tắt lúc bảng vừa hiện): hiện lại bảng, không phạt; không mở đường lách vì `k` đã ghi và Tự vận băm cố định. Kết quả ghi đè ô tự động ngay.
- Vẫn lách được bằng cách nạp ô lưu tay cũ hơn (trước khi bấm) rồi chơi lại cùng bài, hoặc bấm Tự vận xem trượt rồi nạp lại để chơi tay; nạp ô cũ cũng cho tập đúng bài thật, mỗi vòng khoảng 20 giây. Chấp nhận, như mọi game có ô lưu. Không khoá lưu suốt lúc thanh dừng ở ngưỡng, vì người chơi được chờ ở ngưỡng nhiều tháng để chuẩn bị (§1), khoá lâu như vậy làm hỏng chức năng lưu.

### 3.7 Mô phỏng (Sổ thiên cơ) [Claude, nối phần `144` §11.10 «chưa làm»]

- Bản sao trong mô phỏng luôn Tự vận theo `k` của bản sao, gieo băm theo hạt của bản sao (khác ván thật). Không dừng hỏi: đây là kết quả, không phải lựa chọn lớn (G3.1 chỉ dừng ở lựa chọn).
- Dòng đời mô phỏng **qua** (thành bán bộ) một bài phá quan thì phần thưởng «Trải nghiệm đột phá» (đã có, `mo_phong.js:281`) cho **+0,10 `k`** ở đúng bài đó trong ván thật, dùng một lần. Mã hiện xét «đã thử» (`x.tu === a.nac`, `mo_phong.js:281`); cờ `ok = S.nac > n0` (`mo_phong.js:133`) **giữ nguyên** vì còn dùng đếm số lần lên nấc cho thưởng cảnh giới (`mo_phong.js:271`, `274`). Thêm trường riêng `bb` (bán bộ sau lần thử) vào mỗi mục `dot`, thưởng trải nghiệm xét `x.tu === a.nac && x.bb`. Giữ chỗ lưu cũ `S.dp.trai` (xoá khi dùng), không thêm chỗ mới. Chữ thưởng đổi sang mã khoá `tht.trai` («+0,10 độ chắc ở bài phá quan này»). Đây là cách «người chơi đi lên nhờ mô phỏng» chạm vào thử thách.

### 3.8 NPC [ND + Claude]

- Không chơi trò nhỏ [ND]. Gieo `r() < k` như hiện nay, `k` theo §3.2: thêm phần **hỏng trước** (+0,05, trần +0,15, lưu ở `p.thn.hong = { maCho: n }`, xoá khi `lenNpc`) và **bị thương** (−0,10, đọc `p.bt > 0`; chỉ có tác dụng ở ngưỡng, vì mã đã bắt NPC chờ lành mới làm bài phá quan, `tu_hanh.js:484`). NPC chưa dùng đan ở bài (như hiện nay), không có trải nghiệm, không có Viên.
- Gieo ngưỡng **tối đa một lần mỗi tháng** (ghi tháng đã gieo vào `p.thn`, như phần mài dùng `th.mt`), vì `hutNpc` có thể chạy nhiều lần một tháng (`npc_hq.js:254`, `chi_diem_npc.js:29`).
- Đây là gieo kết quả, không phải quyết hành động, nên không qua `CN` (luật `CLAUDE.md`: xác suất giữ cho kết quả thế giới).
- Ở ngưỡng NPC thử ngay tháng tới ngưỡng, không chờ lành thương; ở phá quan đã chờ lành như mã hiện nay. Chờ đan hay chờ nơi kín qua `CN`: Để sau.

### 3.9 Dữ liệu, mã, chữ

- `the_gioi/du_lieu/thu_thach.json`: bảng §3.3 (trò theo chặng và chỗ), thông số từng trò theo nấc (tốc, số nhịp, bề rộng gốc, thời gian), mẫu đường M2, mẫu lưới M4, mẫu nét M6, mốc 60 / 90, thưởng Viên. Xuất qua `tools/he/x01_xuat_data_he.js` như các bảng khác.
- `demo/he/thu_thach.js` (`THT`): `THT.k(người, maCho)`, `THT.moi(maCho)` mở bảng, `THT.ket(bac)` chỉ áp hệ quả, `THT.tuVan()`. Trong `tu_hanh.js` tách: `TUH.miniGame` thành phần trừ tinh lực và phần áp kết quả theo bậc; `TUH.phaQuan` thành bước bế quan (đặt `S.tht.dang`) và bước áp kết quả (không bế quan lần hai). NPC trong `hutNpc` gọi `THT.k`. Đường không có bảng: `DP.thu` (mô phỏng, bot `x05`, `x08`) và `TUH.tuQua` chạy **cả hai bước liền** trong một lần gọi bằng Tự vận (băm kèm `RNG.hatLech` khi `TG.ngam`), không đặt `S.tht.dang`, không mở bảng. Giữ `TUH.phaQuan(dat)` / `TUH.miniGame(dat)` cũ làm hàm thử chỉ cho `?full=1` và ca kiểm; sửa `tools/test/ca.js` mục B, E theo (`ca.js:189–193`, `212–218`).
- `demo/ui/thu_thach_ui.js`: một khung canvas chung (đếm giờ, chấm điểm, chạm / giữ / kéo bằng Pointer Events, khoá cuộn trang khi đang chơi), mỗi trò một hàm vẽ nhỏ.
- Lưu: `S.tht = { hong: { maCho: n }, gap: { M1: 1 }, thu: n, dang, luonTuVan }` (trải nghiệm vẫn ở `S.dp.trai`). Ván cũ không có `S.tht` thì tạo rỗng; ván đang dừng ở ngưỡng thì bảng mới hiện ngay, không cần gì thêm.
- Hai nút Đạt / Hỏng chỉ còn ở `?full=1`.
- Chữ theo mã khoá (`166` §3.8): `tht.ten.M1…M6`, `tht.hd.M1…M6` (hai dòng hướng dẫn), `tht.k`, `tht.k.phan.*` (ngộ, hỏng trước, đan, trải nghiệm, thương), `tht.ket.hong|dat|vien`, `tht.nut.van|tuvan|thu`, `tht.dan`, `tht.toi` (dòng nhật ký «tới ngưỡng»), `tht.trai`, `tht.luon`.

**Màn hình:** ở Đạo tu, thanh dừng ở 50 % có dấu khoá và nút «Vượt ngưỡng»; tu ở nơi khác mà chạm ngưỡng thì nhật ký báo kèm nút mở bảng. Bảng hiện giữa màn: tên bài, hình nhỏ của trò, «chắc khoảng 70 %» (bấm ra các phần), ô «Dùng đan», các nút. Chơi xong hiện bậc và hệ quả một dòng, rồi về chỗ cũ.

### 3.10 So ba phương án (phiếu yêu cầu) [Claude]

| | A. Sáu trò M1–M6 + Tự vận (đề xuất) | B. Lưới ô kiểu Taiwu (`175` TQ12) | C. Không trò nhỏ, kết quả từ chuẩn bị |
|---|---|---|---|
| Người chơi làm gì | Tay khéo trong 10–20 s; chọn lúc thử | Tính đường đi trên lưới 20 bước, ô đặc biệt | Chỉ chọn lúc thử và chuẩn bị (lành thương, có đan, trải nghiệm) rồi gieo |
| Khác đi theo cảnh giới | Mỗi chặng một cảm giác tay | Một kiểu, chỉ đổi lưới | Không |
| Điện thoại một ngón | Có, thiết kế từ đầu | Có, nhưng lưới nhỏ trên màn 6" | Có |
| Thời gian | ≤ 20 s | 1–3 phút (ước lượng) | 1 chạm |
| NPC cùng luật | Có: cùng `k` | Phải quy lưới ra xác suất riêng | Có, trùng khít |
| Công (EA) | ≈ 8 ngày cho 3 trò (đủ sáu trò ≈ 15, §5) | ≈ 4–5 ngày (một trò, cần bộ sinh lưới giải được) | ≈ 1,5 ngày |
| Rủi ro | Lạ tay, tốn công vẽ | Thêm trò thứ bảy ngoài danh sách [ND]; dài hơn nên 28 lần cả đời dễ mỏi | Nhạt: đây là phương án «chuẩn bị» trước kia dựa vào **ba cách phá quan của D02, nay đã bị bỏ** [ND `182` §7 câu 1], nên chuẩn bị chỉ còn vài phần nhỏ của `k` |

A chứa luôn C: Tự vận chính là C. Làm đợt T1 (§5) trước tức là có C ngay, rồi mới thêm trò. Về B: `177` §3.4 đã để dành lưới ô TQ12 cho bình cảnh viên mãn công pháp sau EA; nếu chọn B thì làm một lần dùng hai chỗ, nên công của B thực ra thấp hơn bảng trên một chút.

### 3.11 Trò nào cho EA [ND §7 câu 2]

Làm **đủ sáu trò M1–M6** cho EA [ND]. Thứ tự làm: M1, M2, M3 trước (phủ chặng 2–11, phần người chơi EA chắc đi qua), rồi M5, M6 (dùng cả ở luyện hoá và lĩnh ngộ, §3.12, nên gặp sớm), M4 cuối. Trò nào chưa xong thì chỗ đó tạm chỉ có Tự vận (không còn nút Đạt miễn phí).

### 3.12 Luyện hoá vật và lĩnh ngộ công pháp [ND §7 câu 6, Claude chi tiết]

Người dùng: có trò nhỏ, **trừ khi chênh lệch cảnh giới cao hơn 1**.

**Cách hiểu (Claude, người dùng xác nhận đúng 2026-12-23):** chênh tính theo **đại cảnh giới**: của người chơi (`KN.daiNac(S.nac)`) so với của vật (dải của thanh mà vật nạp vào, `VTH.dai`) hoặc của công pháp (`KN.dai(k)`, theo `nac_bat_dau`). Vật hoặc công pháp **thấp hơn người chơi quá một đại cảnh giới** (vd người Thông Mạch lĩnh ngộ võ kĩ Ngoại Luyện) thì không có trò, làm như nút hiện nay. Chiều ngược lại (cao hơn quá một) không đổi gì: vẫn có trò.

| | Luyện hoá vật (M5) | Lĩnh ngộ công pháp (M6) |
|---|---|---|
| Lúc nào | Mỗi lần bấm luyện hoá một vật (`TUH.luyenHoa`, `tu_hanh.js:329`) | Lúc thanh lĩnh hội một tầng đầy và sắp lên tầng (`ky_nang.js:147`, `hap_thu.js:71`, cùng chặn ở `KN.duTang`) |
| Hỏng (< 60) | Vật vẫn mất, chỉ nạp **70 %** dược lực | Không lên tầng, thanh lĩnh hội tầng đó −10 %, tu lại |
| Đạt | Như hiện nay (nạp đủ) | Lên tầng như hiện nay |
| Viên (≥ 90) | Nạp **120 %** (vẫn chặn ở ngưỡng, bình cảnh) | Lên tầng, thanh tầng sau bắt đầu ở 10 % |
| Tự vận | **Như hiện nay**, không gieo: nạp đủ / lên tầng | **Như hiện nay**: lên tầng |
| Tinh lực | Như hiện nay (10 %), không thêm | Không thêm |
| NPC | Không đổi gì | Không đổi gì |

- Khác ngưỡng và phá quan: ở hai chỗ này Tự vận **không có rủi ro**, vì đây là việc lặp nhiều lần (cả đời có thể cả trăm lần) và NPC đang làm đúng như vậy. Trò là phần thưởng tuỳ chọn cho tay khéo; ai không muốn thì bấm Tự vận, hoặc bật tuỳ chọn riêng «Luôn tự vận khi luyện hoá, lĩnh ngộ».
- Mỗi bảng có `k` như §3.2 (không có phần đan, trải nghiệm), chỉ để nới vùng đúng khi chơi tay.
- Bình cảnh công pháp (`177`, ba cách qua) giữ nguyên, không có trò; M6 chỉ ở chỗ lên tầng thường.
- Mã chỗ: `lh` + tên vật + nấc cho luyện hoá, `ln` + mã công pháp + tầng cho lĩnh ngộ (băm như §3.6).
- Gặp bao nhiêu lần **chưa kiểm** (tuỳ người chơi ăn bao nhiêu vật, học bao nhiêu công pháp); ước lượng vài chục tới hơn trăm lần mỗi đời. Đo khi chơi thử (§6 mục 10).

### 3.13 Làm lại hình thức và luật các trò [ND 2026-12-24, ghi lại, làm cùng D09]

**Khi nào làm:** lúc sửa giao diện (D09). Mã sáu trò đang có vẫn chạy, chưa sửa. Chỗ nào ở đây khác bảng §3.3 thì theo mục này.

**Vấn đề [ND]:** các trò đang tách hẳn khỏi giao diện game, như một bảng mini game tải trên chợ ứng dụng, và quá đơn giản. Trò nào cũng bị vậy.

**Hướng chung [ND]:**
- Không mở màn riêng hay bàn chơi riêng. Phía sau là hình nhân vật đang tu hành (ngồi thiền); trò chơi **trên không trung**, quanh người nhân vật, song song với hình đó.
- Bài diễn ra theo thời gian: vật hiện ra, mất đi trong lúc chơi, không bày sẵn hết từ đầu.

**Nối màu (M4) [ND]**, phác thảo: ![nối màu](185-phac-thao-noi-mau.png)
- Các cặp nút cùng màu nằm tự do quanh người, không có lưới, hiện lần lượt. Ví dụ: hai nút đỏ; 2 giây sau hai nút vàng; 1 giây nữa xanh lá; 2 giây nữa hồng; 1 giây nữa lam hiện ra và đỏ biến mất…
- Người chơi vẽ đường mảnh tự do như trong Paint, không đi theo ô.
- Đường đang vẽ mà chạm một dây khác **còn tồn tại** thì bị huỷ, có hiệu ứng.

**Vẽ theo nét (M6) [ND]:** nét đơn giản nhưng là nét động, được vẽ ra trong thoáng chốc. Người chơi vừa quan sát vừa vẽ theo, hết nét này tới nét khác, nhiều nét, sau n giây mới xong.

**Bốn trò còn lại [Claude đề xuất, chưa duyệt]:**
- M1 vòng sáng: vòng co về đan điền của nhân vật; có lúc hai vòng chồng nhịp.
- M2 kéo theo đường: đường mạch chạy ngay trên người nhân vật, sáng dần rồi tắt sau tay kéo.
- M3 giữ và nhả: khí dâng hạ quanh thân thay cho thanh đo.
- M5 đánh tan hạt: hạt bay từ khắp màn vào người, chạm thẳng vào hạt.

**Cần chốt lúc làm:**
- Dây đã nối còn lại bao lâu, và nút biến mất khi chưa nối thì trừ điểm thế nào.
- Nút đặt tự do có thể tạo thế không nối được: nút mới phải hiện ở chỗ còn đường tới nhau.
- Trên điện thoại nút phải đủ to để chạm (khoảng 44 px) và không bị ngón tay che.
- Trò dài hơn 20 giây hay không (§3.3 đang chốt tối đa 20 giây).

## 4. Đụng gì với luật đã chốt

| Luật | Nguồn | Đụng | Cách xử |
|---|---|---|---|
| Danh sách M1–M6 | `144` §6 [ND] | Giữ đủ sáu, không thêm | — |
| Trò của năm bài phá quan | `144` §3 [ND] | Giữ đúng | — |
| Cột «Dùng cho» `144` §6 | gán tạm | Đổi: Nội Tức → M3 [ND §7 câu 5], Đại Tông Sư → M5; luyện hoá vật (M5) và lĩnh ngộ công pháp (M6) **có** trò, trừ khi chênh cảnh giới hơn một [ND §7 câu 6] | Ghi lại vào `144` khi đưa vào kế hoạch code |
| NPC không chơi, gieo theo tư chất | `144` §1, §6 [ND] | Mã gieo theo ngộ tính, chữ chốt nói «tư chất» | Giữ công thức mã (ngộ tính là một tư chất), thêm phần hỏng trước và thương. Bình cảnh đã dùng tư chất từng thanh rồi. Lựa chọn gieo theo tư chất thanh: §7 câu 7 |
| Hỏng −10 %, đan, tắc nghẽn | `144` §11.10 | Giữ nguyên hệ quả khi hỏng | Hỏng của bài chơi tay dùng đúng hệ quả này |
| Đan nới vùng đúng, giảm mất khi hỏng | `144` §11.2 [đề xuất, trong §11 đã duyệt] | Mã chỉ làm phần «giảm mất», và ở ngưỡng chỉ dùng đan khi hỏng | Làm đủ cả hai: đan +0,10 `k`, dùng lúc bấm (§3.2). Đổi so với mã: ở ngưỡng đan bị dùng cả khi qua |
| Phá quan giữ như hiện tại | `182` §3.2 [ND] | Chỉ thay hai nút bằng bài; bế quan, bị quấy, đan như cũ. Hàm `TUH.phaQuan` phải tách đôi để không bế quan hai lần | §3.1, §3.9 |
| `182` Đ5 tạm: người chơi gieo qua `DP.thu`, bỏ hai nút «tới khi có D05» | `182` §8 trả lời P2 | Cùng chỗ mã | T1 thay phần tạm đó; nếu Đ5 đã vào `main` thì T1 bỏ đường gieo `rnd()` của nó |
| `182` R2C «Kinh mạch bền» | `182` §3.5 | Dựa vào tắc nghẽn khi hỏng ở Thông Mạch | Giữ tắc nghẽn |
| `182` §1 «ít hỏng thì nâng cơ hội» | `182` bản 2 | Bản 2 lấy căn cơ = căn cốt, không đọc số lần hỏng; câu ở §1 còn sót từ bản 1 | Báo phiên D02 sửa câu; D05 không đổi căn cơ |
| Lưu rồi nạp lại không đổi kết quả | `CAN-VIET-DAC-TA` §0 [ND] | Bài chơi tay: chơi lại thì khác | Băm cố định, tự lưu, khoá lưu tay, nạp giữa bài = Hỏng (§3.6); nạp ô tay cũ hơn vẫn được (giới hạn chấp nhận). Đưa §7 câu 3 |
| Mọi việc tốn tinh lực | §0 [ND] | Thử tay không tốn; bài phá quan không tốn thêm | Thử tay không đổi gì trong ván (như mở hướng dẫn), nên không tính là việc. Bài phá quan: cái giá là tháng bế quan, như mã hiện nay. Ngưỡng: 10 % như hiện nay, trừ một lần |
| Thời gian theo tháng; bản làng theo ngày | §0; người dùng 2026-12-23 (D06 câu 7) | Bài kích theo sự kiện (thanh tới ngưỡng), không theo thời gian | Luật bài dùng được ở cả hai bản. Lần hỏng, trải nghiệm không có hạn ngày; gieo NPC chạy theo tháng (`r()`), giữ. **Phụ thuộc D06:** ở bản làng, tinh lực hồi theo ngày hay theo tháng, 10 % còn vừa không, bế quan phá quan dài bao lâu: chờ D06 chốt, chưa kiểm `demo/thon.html` |
| NPC cân nhắc qua `CN` | `CLAUDE.md` | Gieo là kết quả, không phải hành động | Không dùng `CN` (§3.8) |
| Tu luyện không gắn chiến đấu | `144` §1 [ND] | Trò không dùng chỉ số trận, không gọi trận 3D | — |
| Chữ theo mã khoá | `166` §3.8 | — | Mã khoá ở §3.9 |
| Người chơi lách được | §3 phiếu | (1) Chờ ở ngưỡng tới khi đủ chuẩn bị: **chủ ý**, NPC không chờ ở ngưỡng. (2) Cố hỏng ba lần để dồn +0,15: tốn 30 % thanh, ba lần tinh lực, ở Thông Mạch có thể tắc mạch, đổi lại vùng rộng thêm khoảng 17 % (hệ số 1,03 lên 1,21); có đan thì rẻ hơn nhiều mà được gần bằng, nên không đáng. (3) Thử tay để thuộc bài: bài thử khác bài thật (§3.1); còn nạp ô tay cũ thì vẫn tập được bài thật, chấp nhận (§3.6). (4) Xem trước trong mô phỏng: chặn bằng khoá băm riêng (§3.6). (5) Nạp ô tay cũ: chấp nhận (§3.6) | — |

## 5. Chia đợt code

Mỗi đợt kiểm được, commit riêng, không push; sửa `CO-CHE-GAME.md` §3 (dòng «Thanh tu hành», «Phá quan») cùng commit; test case ở `test_case/tu_hanh.md` mục B, E.

| Đợt | Làm | Kiểm được khi | Công (tạm) |
|---|---|---|---|
| T0 | Đo mốc mới trên `main` ngay trước T1 (bot 7, 561 NPC rải đều, 36 tháng), vì số ở `144` §11.14 đo trước bước 1.3 và 2.2 | có bảng mốc | (trong T1) |
| T1 | `thu_thach.js`: mã chỗ, `k`, đan, bảng với «Tự vận» thay hai nút ở mọi chỗ, ba bậc (Viên để trống), băm cố định (kèm `RNG.hatLech` trong mô phỏng), `S.tht`; tách `TUH.miniGame` và `TUH.phaQuan` (§3.9); NPC dùng chung `THT.k`, một lần gieo ngưỡng mỗi tháng; nối trải nghiệm (trường `bb`); đường không bảng cho `DP.thu`, `TUH.tuQua`; sửa `ca.js` mục B, E; dòng nhật ký «tới ngưỡng» | Không còn nút Đạt miễn phí ngoài `?full=1`; nạp lại ra cùng kết quả; phá quan trôi đúng một tháng mỗi lần thử; DOL đạt; đo NPC lệch ≤ 0,2 nấc trung bình so với mốc T0 | 2,5 ngày |
| T2 | Khung trò `thu_thach_ui.js` (canvas, Pointer Events dùng lại cách của `ui/ban_do_moi.js`, đếm giờ, chấm, thử tay với khoá riêng, tự lưu, khoá lưu trong `LUU.save`, nạp giữa bài = Hỏng) + **M1**; Viên | Chơi được M1 bằng chuột và bằng chạm (giả lập điện thoại trong trình duyệt); Viên +5 % đúng | 2 ngày |
| T3 | **M2** + hình thân người bằng nét SVG + bộ mẫu đường mạch (bài thật và bài thử) | Chơi được bằng một ngón, hành lang ≥ 44 px ở màn 360 px ngang | 2 ngày |
| T4 | **M3** (hai biến thể Nội Tức, Hoá Kình) | như trên | 1 ngày |
| T5 | Chữ mã khoá, tuỳ chọn «Luôn tự vận» (chỉ ngưỡng), ca kiểm, `CO-CHE-GAME.md` | ca §6 đạt | 0,5 ngày |
| T6 | M5, M6 (chấm độ giống nét), M4 (bộ mẫu lưới) | từng trò chơi được bằng một ngón | ≈ 6 ngày |
| T7 | Trò ở luyện hoá và lĩnh ngộ (§3.12): điều kiện chênh cảnh giới, bậc, tuỳ chọn «Luôn tự vận» riêng | ca §6 mục 10 | 1 ngày |
| | | **Cộng EA** (đủ sáu trò, người dùng chốt) | **≈ 15 ngày** |

## 6. Đo và ca kiểm

1. **Không có nút cho Đạt chắc chắn:** ở mọi chỗ (ngưỡng nấc 2–19, ngưỡng thanh phá quan, phá quan), không có `?full=1`. Giới hạn đã biết: nạp ô lưu tay cũ hơn vẫn chơi lại được (§3.6).
2. **Tất định:** ngưỡng nấc 3, Tự vận, nạp lại ô tự động 5 lần → cùng kết quả. Hỏng một lần → lần sau `k` +0,05, gieo ra số khác (lần thử tăng). Vận công M1 rồi nạp lại giữa bài → tính Hỏng, thanh −10 %. Đang trong bài thì nút lưu tay và lưu từ ngăn kéo đều bị từ chối. Bố cục thử tay khác bố cục bài thật ở cùng chỗ. Cùng chỗ, mô phỏng và ván thật gieo ra số khác nhau. Hỏng 5 lần bằng Tự vận ở cùng chỗ: năm số băm khác nhau. Tắt trang khi bảng phá quan vừa hiện: nạp lại thấy lại bảng, không bị phạt.
3. **`k` đúng:** ngộ 47, chưa hỏng, không thương → 0,69; bị thương → 0,59; dùng đan → 0,79 và đan mất kể cả khi qua; hỏng 4 lần → trần +0,15; có trải nghiệm → +0,10 ở bài phá quan một lần rồi mất. Phá quan: `k` tính sau tháng bế quan; nút «Phá quan» hiện `k` dự kiến. Bản sao mô phỏng thành bán bộ thì chỉ có thưởng trải nghiệm, không có thưởng cảnh giới. Mô phỏng và bot tới phá quan không bế quan lặp.
4. **Viên:** M1 độ khớp 95 ở ngưỡng nấc 3 → ba thanh từ 50 lên 55 (nếu bình cảnh ≥ 55); ở phá quan 4→5 → thanh Cảm khí 30 %.
5. **NPC:** đo 561 NPC, 36 tháng: nấc trung bình theo chặng xuất phát lệch ≤ 0,2 so với mốc T0; chạy lại ra y hệt; DOL đạt; mỗi NPC gieo ngưỡng không quá một lần mỗi tháng (đếm).
6. **Cảm giác (người dùng chơi thử, chưa đo được trên Duet):** mỗi trò ≤ 20 s; người chơi lần đầu, sau một lượt thử tay, Đạt M1 khoảng 7–8 lần trong 10 ở `k` 0,7; Viên khoảng 1–2 trong 10. Lệch nhiều thì chỉnh mốc 60 / 90 hay bề rộng gốc trong `thu_thach.json`.
7. **Điện thoại (giả lập 360×780 trong trình duyệt):** cả ba trò chơi được bằng một ngón, trang không cuộn khi đang kéo, không có vật chạm nào nhỏ hơn 44 px.
8. **Luôn tự vận:** bật lên, tu tới ngưỡng → tự gieo, ghi nhật ký, không hiện bảng; đang bị thương thì chờ lành mới gieo; tới phá quan vẫn hỏi.
9. **Tu ở nơi chốn:** tu bằng hành động ở nơi mà chạm ngưỡng → nhật ký báo một dòng, nút mở được bảng.
10. **Luyện hoá, lĩnh ngộ:** luyện hoá vật cùng dải ra bảng M5; Tự vận nạp đủ như cũ; chơi Hỏng nạp 70 %, Viên 120 %. Lĩnh ngộ võ kĩ thấp hơn quá một đại cảnh giới thì lên tầng ngay, không ra bảng. NPC luyện hoá, lên tầng y như trước (DOL đạt). Ghi số lần gặp mỗi đời khi chơi thử.

## 7. Câu cần người dùng quyết

**Người dùng đã chốt cả tám câu (2026-12-23):**

| Câu | Hỏi | Người dùng chốt | Đã sửa ở |
|---|---|---|---|
| 1 | Phương án thử thách | (a) sáu trò M1–M6, luôn kèm Tự vận | §3 |
| 2 | Trò làm cho EA | (b) đủ cả sáu trò trước EA | §3.11, §5 |
| 3 | Nạp lại giữa bài chơi tay | (a) tính là Hỏng (bảng phá quan chưa chọn thì không phạt) | §3.6 |
| 4 | Bậc Viên | (a) có: ngưỡng +5 %, bán bộ 30 % | §3.1 |
| 5 | Ngưỡng Nội Tức | (a) M3 giữ hơi | §3.3 |
| 6 | Trò cho luyện hoá vật, lĩnh ngộ công pháp | (b) có, trừ khi chênh lệch cảnh giới cao hơn 1; người dùng xác nhận: vật, công pháp **thấp hơn** quá một đại cảnh giới thì bỏ trò | §3.12 |
| 7 | Độ chắc gốc | (a) ngộ tính, như mã | §3.2 |
| 8 | Đan ở ngưỡng | (a) dùng lúc bấm, +0,10 độ chắc, tốn cả khi qua | §3.1, §3.2 |

Không còn câu nào chờ.

## Để sau

- NPC chờ lành thương hoặc chờ đan rồi mới thử, cân nhắc qua `CN`.
- Thử tay trong mô phỏng (luyện trò trên dòng đời mô phỏng).
- Mức hỗ trợ cho người khó dùng tay (chậm nhịp, vùng rộng hơn) ngoài «Luôn tự vận».
- Âm thanh từng trò (D10).

## 8. Phản biện

### Vòng 1 (người phản biện, 2026-12-23)

Đã kiểm với mã: các dòng «[Mã]» ở §2 đúng file và dòng (`tu_hanh.js:26`, `219-224`, `155-169`, `238-239`, `356`, `360`, `480-488`, `537`, `552`; `dot_pha.js:33-34`, `269`, `320`; `mo_phong.js:281`; `luu.js:1`, `56-58`; `thang.js:2`). Số đúng: 28 lần mỗi đời (18 ngưỡng nấc 2-19, 5 ngưỡng thanh phá quan, 5 bài), 10 lần tới hết nấc 7, 16 lần tới hết Thông Mạch, `k` = 0,688 với ngộ 47, ×1,16 với ngộ 50, ×1,08 khi bị thương, tổng công 6,5 ngày. Các lỗi dưới đây là phần còn lại.

| Mã | Mức | Lỗi | Bằng chứng | Đề xuất sửa |
|---|---|---|---|---|
| P1 | nặng | Luồng phá quan chưa định nghĩa được với bài chơi tay. `TUH.phaQuan` lần nào cũng gọi bế quan trước rồi mới áp kết quả trong cùng một lần gọi, còn bế quan làm trôi cả tháng (tinh lực về 0, qua tháng, thế giới chạy). §3.9 nói `THT.ket(bac)` gọi lại `TUH.phaQuan`, tức là bế quan **lần hai** sau khi chơi xong. Nếu bảng hiện trước bế quan thì bài diễn ra sau một tháng thế giới chạy (có thể có sự kiện chen vào), còn `k` hiện trên bảng đã cũ: thương do lần hỏng trước (một tháng) thường đã hết hạn trong lúc bế quan. Đặc tả không nói trạng thái «đã bế quan, chờ bài» lưu ở đâu, và người chơi đóng bảng thì có phải bế quan lại không. | `tu_hanh.js:157` (`if (DP.beQuanPhaQuan())` ở đầu hàm), `dot_pha.js:294` (`S.tam = 0; TH.thangQua(true)`), `dot_pha.js:320-324`; `thuong.js:22` (thương `het = S.ngay + 30`); §3.1 mục 1, §3.9 dòng `THT.ket`. | Tách `TUH.phaQuan` thành hai bước: bước bế quan (bấm «Phá quan», trôi tháng, xét bị quấy) ghi `S.tht.dang = { chỗ: 'pq', daBeQuan: true }`; bảng hiện **sau** bế quan, `k` tính lúc đó; `THT.ket` chỉ áp kết quả. Ghi rõ đóng bảng thì giữ phần đã bế quan cho lần sau hay mất. Thêm việc tách hàm vào công T1 và thêm ca kiểm «phá quan chỉ trôi đúng một tháng mỗi lần thử». |
| P2 | nặng | Thử tay miễn phí, không giới hạn, mà không nói dùng bố cục nào. Bố cục bài thật sinh từ băm `(hạt ván, người, nấc, chỗ, lần thử)` và lần thử chỉ tăng khi có kết quả, nên nếu thử tay cũng lấy bố cục đó thì người chơi tập đúng bài thật bao nhiêu lần cũng được: thuộc đường M2, lưới M4, nhịp lệch của M1, rồi mới bấm Vận công. Thử thách mất tác dụng, trái §1 «làm một việc thật». | §3.1 mục 3 («nút Thử tay vẫn ở bảng, không tốn tinh lực»), §3.6 dòng 112, §3.3 (M1 «khoảng nghỉ lệch nhịp», M2, M4 bộ mẫu băm chọn). | Ghi rõ thử tay dùng bố cục khác (khoá băm thêm «thu» và một bộ đếm riêng, hoặc một mẫu cố định của kiểu trò, tốc độ của nấc thấp nhất). Thêm ca kiểm: bố cục thử tay khác bố cục bài thật ở cùng chỗ. |
| P3 | nặng | «Chuẩn bị có ý nghĩa, làm bài dễ hay khó đi rõ rệt» (§1) không đúng với người chơi tay. Hệ số vùng đúng là 0,6 + 0,8 × `k`; với ngộ thật 45 tới 100 thì `k` gốc 0,68 tới 0,90, vùng đúng ×1,14 tới ×1,32. Bị thương chỉ bớt 0,08 (khoảng 7 % bề rộng), hỏng trước tối đa thêm 0,12. Người tay khéo qua gần như chắc dù chuẩn bị hay không; chuẩn bị chỉ thật sự đổi số cho người dùng Tự vận. §1 còn kể «chưa có đan» làm bài khó hơn, trong khi §3.2 nói đan không vào `k`; `144` §11.2 (mục đã duyệt) lại ghi đan «nới vùng đúng». Chỗ lệch này không có trong §4. | §3.2 dòng 53, 57, 60; §1 dòng 10; `144` §11.2 dòng «Đan đột phá: nới vùng đúng, giảm mất khi hỏng»; `tu_hanh.js:39` (ngộ khởi đầu 47 hoặc 50, +4 mỗi đại cảnh giới). | Chọn một: (a) cho `k` đòn bẩy lớn hơn ở bài tay (vd hệ số 0,2 + 1,2 × `k`, hoặc `k` quyết thêm số nhịp được trượt), hoặc (b) viết lại §1 cho đúng: chuẩn bị chủ yếu đổi Tự vận, bài tay đổi ít. Đưa chỗ lệch với `144` §11.2 về đan vào §4, hoặc thành câu §7 (đan nới vùng đúng hay chỉ giữ không mất %). |
| P4 | nhẹ | Hai con số lệch. §3.5 lấy ngộ 47 mà ghi vùng đúng ×1,16; đúng là 0,6 + 0,8 × 0,688 = ×1,15. §4 ghi dồn ba lần hỏng «nới vùng ×1,12 thêm»; thực ra là cộng 0,12 vào hệ số (1,15 lên 1,27), tức rộng thêm khoảng 10 %, không phải nhân 1,12. | §3.5 dòng 107; §4 dòng «Người chơi lách được» (2). | Sửa thành ×1,15 và «hệ số 1,15 lên 1,27 (rộng thêm khoảng 10 %)». |
| P5 | nhẹ | §3.8 nói NPC «thử ngay, không chờ lành thương». Sai ở phá quan: mã đã bắt NPC chờ lành mới làm bài phá quan, nên phần −0,10 khi thương của NPC chỉ có tác dụng ở ngưỡng. Đặc tả cũng chưa nói NPC lưu số lần hỏng trước ở đâu. Ngoài ra `hutNpc` chạy ở mỗi lần `NHQ.tuVi`, mà một tháng có thể gọi nhiều lần (chỉ điểm nhiều buổi, thỉnh giáo), nên NPC có thể gieo ngưỡng nhiều lần trong một tháng và dồn +0,05 nhanh hơn người chơi nghĩ. | `tu_hanh.js:484` (`!(p.bt > 0)` trước bài phá quan), `tu_hanh.js:481-482`, `511`; `npc_hq.js:254`; `chi_diem_npc.js:29`; `suc_hut.js:37`. | Sửa câu §3.8 cho đúng (ngưỡng thì không chờ, phá quan đã chờ). Lưu `p.thn.hong = { chỗ: n }`, xoá khi `lenNpc`. Ở §6 mục 5 đếm thêm số lần gieo ngưỡng của NPC mỗi tháng; nếu cần thì giới hạn một lần gieo mỗi tháng (theo `th.mt` như phần mài). |
| P6 | nhẹ | «Chỗ = tên thanh» không xác định với ngưỡng thường: một nấc chỉ có một lần vượt ngưỡng chung cho mọi thanh (`S.th.mg`), bật khi **bất kỳ** thanh nào chạm 50 %. Thanh nào chạm trước tuỳ người chơi chọn tu, nên khoá băm và bộ đếm hỏng có thể đổi tên giữa hai lần thử, làm mất phần +0,05 và đổi bố cục. | `tu_hanh.js:219-220` (`choMg` xét mọi thanh), `224`; §3.6 dòng 112; §3.9 `S.tht.hong`. | Dùng mã chỗ cố định: «ng» (ngưỡng của nấc), «ngq» (ngưỡng thanh phá quan), «pq» (bài phá quan), kèm số nấc. |
| P7 | nhẹ | Nối «trải nghiệm đột phá» chưa khớp mã. Mã cho thưởng khi bản sao **thử** bài phá quan ở nấc đó, kể cả hỏng; đặc tả ghi «đã qua». Ở đường mới, đạt phá quan chỉ bật bán bộ, không tăng nấc, nên cờ `ok` của bản sao luôn sai và không phân biệt được qua hay hỏng. Thưởng đang ghi vào `S.dp.trai` và được `hieuLuc` đọc; §3.9 lại thêm `S.tht.trai`, thành hai chỗ giữ một thứ. Chữ thưởng còn ghi «+10 % tỉ lệ». | `mo_phong.js:133` (`ok: S.nac > n0`), `mo_phong.js:281` (chỉ xét `x.tu === a.nac`), `292-293`, `318`; `tu_hanh.js:160` (đạt chỉ bật `banBo`). | Chọn «thử» hay «qua»; nếu «qua» thì ghi `ok` theo `banBo()` của bản sao. Dùng lại `S.dp.trai` thay `S.tht.trai`, xoá khi dùng. Đổi chữ thưởng sang mã khoá mới («+0,10 độ chắc ở bài phá quan này»). |
| P8 | nhẹ | Mô phỏng có thể thành chỗ xem trước kết quả thật. Nếu bản sao gieo Tự vận bằng cùng khoá băm (hạt ván là `NPC_SEED`, cùng người, nấc, chỗ, lần) thì bản sao ra đúng số của ván thật, người chơi xem trong Sổ thiên cơ là biết ván thật qua hay hỏng. §3.7 có ý «khác ván thật» nhưng không nói khoá nào. | §3.7 dòng 118; `rng.js:8`, `19` (`RNG.hatLech` là hạt riêng của lần mô phỏng); `luu.js:24` (hạt ván lưu chung). | Ghi rõ: trong bản sao (`TG.ngam`) khoá băm thêm `RNG.hatLech`. Thêm ca kiểm: cùng chỗ, mô phỏng và ván thật ra số khác nhau. |
| P9 | nhẹ | Nạp ô tay cũ hơn làm §6 mục 1 «không còn đường miễn phí» sai với người hay lưu. Thanh dừng chờ ở ngưỡng, lưu tay lúc nào cũng được, nên lưu ngay trước khi bấm, chơi hỏng thì nạp lại và chơi lại **đúng bài cũ**. Bài chỉ 10 tới 20 giây nên rẻ hơn nhiều so với đánh lại trận ở `181`. Người chơi cũng dò được số Tự vận (bấm, xem, nạp lại) rồi mới chọn cách. Khoá lưu tay mà chỉ khoá nút ở thanh lưu thì sót: còn hai chỗ khác gọi lưu. | `luu.js:55` (nút lưu tay), `ui/ngan_keo.js:88-89` (lưu tay và lưu tự động từ ngăn kéo), `thang.js:84`; §3.6 dòng 113-114; §6 mục 1. | Khoá lưu tay trong chính `LUU.save` (không phải ở nút), và khoá cả lúc **đang có thanh dừng ở ngưỡng** (`choMg()`), không chỉ lúc đang chơi: người chơi vẫn lưu được trước đó nhưng phải tu lại phần đã qua. Sửa §6 mục 1 thành «không có nút cho Đạt chắc chắn», ghi giới hạn nạp ô cũ ở đó. |
| P10 | nhẹ | «Luôn tự vận» tự gieo khi tới ngưỡng, mà đặc tả không loại bài phá quan. Ở phá quan, tự gieo nghĩa là tự bế quan một tháng ở bất kỳ nơi nào đang đứng, trong khi nơi kín và hộ pháp quyết chuyện bị quấy. Ở ngưỡng, tự gieo cả khi đang bị thương (−0,10), mất đúng phần «chọn lúc nào thử» mà §1 coi là chuẩn bị. | §3.4 dòng 102; `dot_pha.js:320-323` (bị quấy theo nơi kín, hộ pháp). | «Luôn tự vận» chỉ áp ngưỡng; phá quan luôn hỏi. Cân nhắc thêm: đang bị thương thì chờ lành mới tự gieo, ghi nhật ký. |
| P11 | nhẹ | Bảng hệ quả §3.1 viết như thể chặng Thông Mạch hỏng là tắc nghẽn, cả khi có đan. Mã: có đan thì chỉ mất đan, không mất % và không tắc; không có đan thì mới −10 % và **có thể** tắc (gieo xác suất). | `tu_hanh.js:226-232`; `thong_mach.js:17-18` (`rnd() >= CF.tacXs` thì không tắc). | Viết lại ô «Hỏng ở ngưỡng»: «có đan: mất đan, giữ %; không đan: −10 % các thanh đang dừng, ở nấc 8-11 có thể tắc nghẽn kinh mạch». |
| P12 | nhẹ | Tinh lực: §3.1 nói tốn 10 % «như hiện nay» ở mọi lần, nhưng bài phá quan hiện không tốn tinh lực (cái giá là tháng bế quan), nên đây là cái giá mới, cần ghi ở §4. Ở ngưỡng, `TUH.miniGame` tự trừ tinh lực bên trong; nếu bảng trừ lúc bấm rồi `THT.ket` lại gọi `TUH.miniGame` thì trừ hai lần. | `tu_hanh.js:155-169` (không gọi `tonTam`), `tu_hanh.js:223` (`tonTam` trong `miniGame`); §3.1 mục 1, §3.9. | Ghi vào §4 dòng «Mọi việc tốn tinh lực». Ghi ở §3.9: trừ tinh lực một chỗ duy nhất (lúc bấm), `THT.ket` gọi phần áp kết quả đã tách khỏi `tonTam`. |
| P13 | nhẹ | Hai trò sau EA chưa khớp luật của chính đặc tả. M5 bắt «chạm hạt tạp» đang bay, trái luật chung «không nhấn trúng vật nhỏ». M4 chấm «số cặp / 5 × 90», nên nối đủ năm cặp là 90, tức Viên ngay; dòng «phủ kín thì 100» vô nghĩa; bốn cặp được 72 là Đạt, ba cặp 54 là Hỏng, nên bậc thực chất chỉ là đếm cặp. | §3.3 dòng 75 (luật chung), dòng 82 (M4), 83 (M5); mốc 60 / 90 ở §3.1. | M5 đổi sang chạm **bất kỳ đâu** ở nửa màn có hạt tạp, hoặc kéo một vòng chắn. M4 đổi thang: đủ cặp 70, phủ kín 100, mỗi lần cắt hoặc vẽ lại trừ điểm. |
| P14 | nhẹ | Công T3 (M2, 1,5 ngày) chưa tính phần hình: cần hình thân người có đường mạch và bộ mẫu đường vẽ tay khớp hình đó; trong `demo/` chưa có hình nào như vậy. Cách chấm M2 «% chiều dài trong hành lang, trừ khi đứt» cũng chưa rõ đứt thì được bao nhiêu điểm. | `demo/anh_hd/` chỉ có 46 hình hành động `HD.*`; §5 dòng T3; §3.3 dòng 80. | Ghi nguồn hình (vẽ bằng nét SVG trong mã là đủ cho EA) và cộng thêm khoảng nửa ngày. Định nghĩa: đứt thì điểm = % chiều dài đã đi tới chỗ đứt. |
| P15 | nhẹ | §2 «không có xử lý chạm» thiếu: đã có mã Pointer Events kéo, chụm hai ngón ở bản đồ và kéo ảnh cảnh, dùng lại được cho khung trò; còn trận 3D nằm ở `thu_tran_3d/`, không ở `demo/`. Hai chỗ «chưa kiểm» trả lời được: `mp_song.js` chỉ đọc `TUH.trang()` để tìm thanh kẹt dưới ngưỡng, ngưỡng trong bản sao do `TUH.tuQua` lo; `cach_tu.js` không gọi bài ngưỡng. Nhưng khi tu bằng hành động ở nơi (cách tu chặng 1-7), phần tiến vượt 50 % bị bỏ mà không báo, người chơi có thể không biết phải về Đạo tu làm bài. | `ui/ban_do_moi.js:119`, `ui/canh.js:167`; `thu_tran_3d/index.html`; `mp_song.js:24-26`; `mo_phong.js:130`; `cach_tu.js:110`; `tu_hanh.js:281-285` (`TUH.them` chỉ cộng tới `gioiHan`). | Sửa dòng §2. Thêm vào §3.9 «Màn hình»: chạm ngưỡng ở bất kỳ đâu thì nhật ký báo một dòng kèm nút mở bảng. |
| P16 | nhẹ | Mốc đo NPC của T1 và §6 mục 5 lấy số ở `144` §11.14, đo ngày 2026-12-20, trước khi có cách tu theo nấc (bước 1.3) và bình cảnh công pháp (bước 2.2). So với số cũ thì lệch do phần khác, không phải do D05. | `144` §11.14; `test_case/tu_hanh.md` mục H (bước 1.3), mục I (bước 2.2). | Đo mốc mới trên `main` ngay trước T1 (cùng bot, 561 NPC, 36 tháng), rồi so với mốc đó. |
| P17 | nhẹ | Phương án B được ghi rủi ro «thêm trò thứ bảy ngoài danh sách», nhưng `177` đã để dành lưới ô TQ12 cho bình cảnh viên mãn công pháp sau EA. Nếu sau này làm lưới ở đó thì đó không còn là trò mới hoàn toàn; so sánh nên nói rõ. | `177` §3.4 dòng 42; §3.10 dòng 148. | Thêm một câu ở §3.10: B trùng chỗ đã để dành ở `177`, nếu chọn B thì làm một lần dùng hai chỗ. |
| P18 | câu hỏi | Bản làng nhỏ tính theo ngày (người dùng, D06 câu 7). Bài tốn 10 % tinh lực, mà tinh lực đang hồi đầy theo tháng. Ở bản theo ngày, tinh lực hồi thế nào, 10 % còn là cái giá vừa phải không, và bế quan phá quan một tháng tính ra sao? §4 chỉ nói «dùng được ở cả hai bản». | `thang.js:2`; ghi chú người dùng 2026-12-23 (D06 câu 7). | Hỏi lại khi D06 chốt cách tính tinh lực của bản làng; ghi vào §4 là phụ thuộc D06. |
| P19 | câu hỏi | Gieo theo ngộ tính cho mọi chặng (giữ công thức `144` §11.11) hợp số đo, nhưng làm vật tăng căn cốt không dính gì tới thử thách. Nếu gieo theo tư chất của thanh đang dừng (`TUH.dan(t).r`, NPC có `bcNpc`) thì «gieo theo tư chất» [ND] khớp chữ hơn và chuẩn bị (bổ căn cốt) có thêm nghĩa. Có muốn đưa thành một lựa chọn ở §7 không? | phiếu D05 «gieo theo tư chất»; `tu_hanh.js:96-100`; §4 dòng «NPC không chơi, gieo theo tư chất». | Nếu giữ ngộ tính thì ghi lý do ở §7 thành một câu có hai lựa chọn để người dùng chốt. |
| | | Sáu mặt: luật chốt (P3, P9, P12, P18); mã đang chạy (P1, P5, P6, P7, P11, P12, P15); NPC (P5, P16, P19); lách (P2, P8, P9, P10); công (P1, P14); vui và khác đi (P2, P3, P10, P13). Năm câu «Phải trả lời» của phiếu đều có trả lời. Không thấy cơ chế lớn ngoài phiếu. | | |

### Vòng 1: người viết trả lời

| Mã | Trả lời | Sửa ở |
|---|---|---|
| P1 | **Nhận.** Phá quan tách hai bước: bế quan trước, bảng hiện sau, `k` tính sau bế quan; bảng phá quan không đóng được; `TUH.phaQuan` tách đôi, không bế quan lần hai; thêm ca «trôi đúng một tháng» | §3.1, §3.9, §5 T1, §6 mục 3 |
| P2 | **Nhận.** Thử tay dùng khoá băm riêng, tốc của nấc thấp nhất, bộ mẫu luyện riêng cho M2, M4, M6; thêm ca kiểm | §3.1, §6 mục 2 |
| P3 | **Nhận (a).** Hệ số vùng đổi thành 0,2 + 1,2 × `k`: mỗi phần ±0,10 đổi vùng ≈ ±12 %. Đan làm đủ theo `144` §11.2 (+0,10 `k`, dùng lúc bấm), ghi chỗ đổi so với mã ở §4. §1 viết lại cho đúng mức | §1, §3.2, §4 |
| P4 | **Nhận.** Số tính lại theo hệ số mới: ngộ 47 → × 1,03; dồn ba lần hỏng → 1,03 lên 1,21 | §3.2, §3.5, §4 |
| P5 | **Nhận.** Sửa câu NPC: ngưỡng không chờ, phá quan đã chờ lành; `p.thn.hong`; một lần gieo ngưỡng mỗi tháng; đếm ở §6 | §2, §3.8, §6 mục 5 |
| P6 | **Nhận.** Mã chỗ cố định `ng`, `ngq`, `pq` kèm nấc | §3.1, §3.6, §3.9 |
| P7 | **Nhận.** Chọn «qua» (thành bán bộ); sửa cờ `ok`; giữ `S.dp.trai`; chữ thưởng sang mã khoá `tht.trai` | §2, §3.7, §3.9 |
| P8 | **Nhận.** Trong bản sao khoá thêm `RNG.hatLech`; thêm ca kiểm | §3.6, §6 mục 2 |
| P9 | **Nhận một phần.** Khoá lưu tay đặt trong `LUU.save`; §6 mục 1 sửa chữ và ghi giới hạn. **Bác** phần khoá suốt lúc thanh dừng ở ngưỡng: người chơi được chờ ở ngưỡng nhiều tháng để chuẩn bị, khoá lâu như vậy làm hỏng chức năng lưu; lách bằng ô cũ ghi ở §3.6 là giới hạn chấp nhận, cùng cách `181` làm | §3.6, §6 mục 1 |
| P10 | **Nhận.** «Luôn tự vận» chỉ ở ngưỡng, chờ lành thương mới gieo; phá quan luôn hỏi | §3.4, §6 mục 8 |
| P11 | **Nhận.** Viết lại ô hệ quả theo đúng mã (có đan giữ %, tắc nghẽn là gieo) | §3.1 |
| P12 | **Nhận.** Ngưỡng trừ tinh lực một lần, tách khỏi phần áp kết quả; bài phá quan không tốn thêm (giữ như mã), ghi ở §4 | §3.1, §3.9, §4 |
| P13 | **Nhận.** M5 chạm nửa màn; M4 thang mới (14 mỗi cặp, phủ kín +30, vẽ lại −5) | §3.3 |
| P14 | **Nhận.** Hình bằng nét SVG; điểm khi đứt; T3 lên 2 ngày | §3.3, §5 |
| P15 | **Nhận.** Sửa §2 (đã có mã chạm, trận 3D ở `thu_tran_3d/`, trả lời hai chỗ chưa kiểm); nhật ký báo khi chạm ngưỡng ở nơi khác | §2, §3.1, §3.9, §6 mục 9 |
| P16 | **Nhận.** Thêm T0 đo mốc mới trên `main` trước T1 | §5, §6 mục 5 |
| P17 | **Nhận.** Thêm câu về `177` ở §3.10 | §3.10 |
| P18 | **Nhận.** Ghi ở §4 là phụ thuộc D06, chưa kiểm bản làng | §2, §4 |
| P19 | **Nhận.** Đưa thành §7 câu 7, đề xuất giữ ngộ tính | §4, §7 |

### Vòng 2 (người phản biện, 2026-12-23)

Đã kiểm lại: P2, P4, P5, P6, P8, P10 tới P18 sửa đúng và đủ. Số tính lại đúng: hệ số 0,2 + 1,2 × `k` ra 1,03 (`k` 0,688), 0,91 (0,59), 1,15 (0,79), 1,27 (0,89); ba lần hỏng lên `k` 0,838 ra 1,21, rộng thêm khoảng 17 %; mỗi phần ±0,10 là ±0,12 trên 1,03, tức khoảng ±12 %. Bảng 28 lần, 10 lần tới hết nấc 7, 16 lần tới hết Thông Mạch, công EA 7,5 ngày và T6 6 ngày đều khớp. `LUU.save` đã tự bỏ qua khi `TG.ngam` (`luu.js:27`), nên khoá lưu không đụng mô phỏng. Phần bác của P9 đứng được (khoá lưu nhiều tháng làm hỏng chức năng lưu), nhưng xem V7. Các lỗi dưới đây là lỗi mới hoặc phần sửa chưa đúng.

| Mã | Mức | Lỗi | Bằng chứng | Đề xuất sửa |
|---|---|---|---|---|
| V1 | nặng | Sửa P7 sai chỗ: §3.7 đổi cờ `ok` của mô phỏng sang «bán bộ của bản sao», nhưng `ok` còn dùng để đếm số lần **lên nấc** cho thưởng «Cảnh giới a → b». Đổi `ok` thì mỗi lần bản sao thành bán bộ sẽ được tính là một lần đột phá thành, người chơi nhận thưởng lên trọn một nấc qua kho hấp thụ, bỏ qua thanh phá quan và ngưỡng `ngq`. | `mo_phong.js:133` (`ok: S.nac > n0`), `mo_phong.js:271` (`len = dot.filter(x => x.ok).length`), `274` (thưởng `cg`, «hấp thụ xong chắc chắn lên»); §3.7 dòng 135. | Giữ nguyên `ok`. Thêm một trường riêng vào mỗi mục `td.dot`, ví dụ `bb: banBo()` sau lần thử, và cho thưởng «trải nghiệm» xét `x.tu === a.nac && x.bb`. Thêm ca kiểm: bản sao thành bán bộ thì chỉ có thưởng trải nghiệm, không có thưởng cảnh giới. |
| V2 | nặng | Luồng phá quan hai bước chưa nói đường gọi không có bảng. `DP.thu` (mô phỏng, bot `x08`, `x05`) và `TUH.tuQua` gọi thẳng `TUH.phaQuan` và `TUH.miniGame` rồi đọc kết quả ngay. Nếu bước 1 chỉ bế quan, đặt `S.tht.dang` và chờ bảng, thì trong bản sao `banBo()` vẫn sai, `DP.chan()` vẫn rỗng, vòng mô phỏng gọi `DP.thu` lại và bế quan tháng này qua tháng khác. Ca kiểm tự động hiện cũng gọi `TUH.miniGame(false)` và `TUH.phaQuan(true/false)` như nút bấm; tách hàm mà không nói thì các ca B4, E3 gãy. | `tu_hanh.js:537` (`DP.thu` gọi `TUH.phaQuan(rnd() < tiLeDat())` rồi trả `banBo()`), `tu_hanh.js:239`; `mo_phong.js:130–133`; `tools/he/x08_do_truy_sat.js:39`; `tools/test/ca.js:189–193`, `212–218`; §3.9 dòng 147, §5 T1. | Ghi ở §3.9: `DP.thu` và `TUH.tuQua` chạy cả hai bước liền trong một lần gọi bằng Tự vận (băm có `RNG.hatLech` khi `TG.ngam`), không đặt `S.tht.dang`, không mở bảng. Giữ một hàm thử cho ca kiểm (ví dụ `TUH.phaQuan(dat)` chỉ ở `?full=1` hoặc ca), hoặc ghi vào T1 việc sửa `tools/test/ca.js` mục B, E. |
| V3 | nặng | Ở phá quan, bế quan xong là đã đặt `S.tht.dang` và tự lưu, rồi §3.6 nói «nạp lại hoặc thoát giữa bài: tính là Hỏng». Như vậy nếu trang bị tắt khi bảng vừa hiện, người chơi chưa bấm gì, thì vẫn Hỏng: không có đan là bị thương và mất thêm một tháng bế quan. Trên điện thoại trình duyệt hay tự đóng tab nền, nên đây là phạt vì máy chứ không vì tay. Hai chỗ còn ghi trạng thái khác nhau: §3.1 ghi `{ cho: 'pq', nac, daBeQuan: true }`, §3.6 ghi `{ cho, nac, lan }`. | §3.1 dòng 49; §3.6 dòng 129; `thuong.js:21` (bị thương 30 ngày); `dot_pha.js:294` (bế quan trôi một tháng). | Thêm pha vào `S.tht.dang`: `pha: 'cho'` (bảng đang hiện, chưa chọn) và `pha: 'choi'` (đã bấm Vận công). Nạp lại ở `cho` thì hiện lại bảng; Tự vận vẫn ra cùng kết quả vì băm cố định và `k` đã ghi lúc bế quan xong, nên không mở đường lách. Chỉ `choi` mới tính Hỏng. Gộp hai dạng `S.tht.dang` thành một: `{ cho, nac, lan, pha, k }`. |
| V4 | nhẹ | «Lần thử» trong khoá băm không có chỗ lưu. `S.tht` chỉ có `hong`, `gap`, `thu`, `dang`, `luonTuVan`, nên người làm sẽ lấy `hong[maCho]`. Nếu số này bị kẹp ở 3 (vì phần cộng trần +0,15) thì từ lần thử thứ tư trở đi băm ra cùng một số: người chọn Tự vận mà số đó lớn hơn `k` cao nhất thì hỏng mãi ở chỗ đó. | §3.6 dòng 128 («lần thử chỉ tăng khi đã có kết quả»); §3.9 dòng 149; §3.2 dòng 64 (trần +0,15); §6 mục 3 («hỏng 4 lần»). | Ghi rõ: lần thử = `hong[maCho]` không kẹp (phần kẹp chỉ áp vào `k`), xoá khi qua. Thêm ca: hỏng 5 lần bằng Tự vận ở cùng chỗ thì năm số băm khác nhau. |
| V5 | nhẹ | Ô «Dùng đan» bật sẵn ở ngưỡng sẽ ăn mất đan người chơi mua cho bài phá quan. `DP.danCo()` đọc đan hỗ trợ của nấc kế (`DP.dk()`), nên ở nấc 4, 7, 11, 15, 18 ngưỡng `ng`, bài `pq` và ngưỡng `ngq` dùng chung một loại đan. Mã cũ chỉ tốn đan ở ngưỡng khi hỏng; bản mới tốn cả khi qua, nên ở nấc phá quan cần ba viên thay vì một. | `dot_pha.js:271` (`danCo` theo `DP.dk()`); `tu_hanh.js:226–227`, `158`; §3.1 dòng 45 («bật sẵn nếu có đan»); §3.2 dòng 76. | Ở ngưỡng `ng` của nấc phá quan, ô đan để tắt sẵn và bảng ghi một dòng «đan này cũng dùng cho bài phá quan». Hoặc chỉ bật sẵn khi có từ hai viên. |
| V6 | nhẹ | Hai câu về đan và thương ở phá quan chưa đúng mã. (1) §3.2 nói «ở phá quan, mã đã dùng đan lúc bắt đầu»; thật ra mã dùng đan **sau** bế quan và chỉ khi không bị quấy, còn dòng nhật ký lúc bị quấy lại báo «đan đã dùng mất». (2) `k` tính sau tháng bế quan, mà thương do lần hỏng trước chỉ kéo dài 30 ngày, nên phần −0,10 khi bị thương gần như không bao giờ áp ở bài phá quan; người chơi cũng không thấy `k` trước khi trả một tháng bế quan, trái ý §1 «chọn lúc nào thử». | `tu_hanh.js:157–158`; `dot_pha.js:291`; `thuong.js:21`; §3.2 dòng 76; §3.1 dòng 49; §1 dòng 11. | Sửa câu §3.2: đan dùng ở bước 2, sau bế quan không bị quấy. Hiện `k` dự kiến ngay trên nút «Phá quan» (tính như lúc bế quan xong, bỏ phần thương sẽ hết trong tháng). Ghi ở §3.2 rằng ở phá quan phần thương chỉ áp với thương còn quá một tháng (đại thương). |
| V7 | nhẹ | P9 bác phần khoá lưu là đứng được, nhưng chữ ở §3.1 và §4 (3) nói thử tay «chặn» việc thuộc bài là quá: lưu tay ngay trước khi bấm, chơi, nạp lại, chơi lại **đúng bài thật** là tập được bài thật, mỗi vòng chỉ khoảng 20 giây. Bản sửa P2 chỉ chặn người không lưu tay. | §3.1 dòng 59; §3.6 dòng 130; §4 dòng 192 mục (3); `luu.js:55`. | Ghi ở §3.6 và §4 (3): nạp ô tay cũ hơn còn cho tập đúng bài thật, chấp nhận cùng giới hạn đã nêu. Không cần đổi cơ chế. |
| V8 | nhẹ | Bảng phá quan không có «Thử tay», trong khi đây là lần quan trọng nhất và người chơi có thể đã nhiều tháng, nhiều năm chưa gặp kiểu trò đó (M3 ở ngưỡng `ngq` nấc 11 rồi tới bài 11→12 chỉ cách vài tháng, nhưng M1 ở 4→5 có thể sau cả năm). Thử tay không đổi gì trong ván, nên để ở bảng phá quan cũng không mở đường lách. | §3.1 dòng 49 («chỉ có Vận công hoặc Tự vận»), dòng 59; §3.4 dòng 117. | Cho nút «Thử tay» ở bảng phá quan, vẫn khoá riêng, không tốn gì. |
| V9 | nhẹ | Bảng hiện `k` thành «chắc khoảng 70 %», mà với Vận công `k` không phải xác suất qua mà là hệ số bề rộng. Người chơi tay sẽ đọc nhầm là cơ hội của mình. | §3.2 dòng 71–74; §3.9 dòng 153. | Ghi hai dòng: «Tự vận: chắc khoảng 70 %» và «Vận công: vùng đúng rộng × 1,03 (rộng hơn / hẹp hơn thường)». |
| V10 | nhẹ | «Luôn tự vận» chưa nói ba điều: lúc chờ lành thì gieo lúc nào (mỗi ngày, đầu tháng hay khi lành), có dùng đan không, thiếu tinh lực thì sao. Không nói thì người làm dễ để thanh dừng mãi mà không báo. | §3.4 dòng 118; §6 mục 8. | Ghi: xét lại mỗi khi qua ngày (bản tháng: mỗi tháng); dùng đan theo một tuỳ chọn riêng, mặc định không; thiếu tinh lực thì chờ tháng sau và ghi nhật ký một dòng. |
| V11 | nhẹ | Hai chỗ trỏ sai sau khi viết lại. §3.4 trỏ «thử tay miễn phí (§3.1 mục 3)» nhưng §3.1 bản 2 không còn đánh số mục. §3.2 và §4 ghi `144` §11.2 là «[đã duyệt]», trong khi mục đó trong `144` mang nhãn «[đề xuất]» (chỉ đầu §11 ghi «người dùng đã duyệt»); điều này quan trọng vì đặc tả dựa vào nó để đổi hành vi mã (đan tốn cả khi qua). | §3.4 dòng 116; §3.2 dòng 65; §4 dòng 182; `144-quy-trinh-tu-hanh.md:139`, `149`. | Sửa trỏ thành «§3.1, đoạn Thử tay». Ghi «`144` §11.2 [đề xuất, trong mục §11 đã duyệt]» và đưa việc «đan tốn cả khi qua» vào câu hỏi §7 hoặc ghi rõ là đề xuất. |
| V12 | nhẹ | Phiếu D02 bản 2 đã nhận một thay đổi tạm cho cùng chỗ: người chơi gieo qua `DP.thu` và bỏ hai nút Đạt / Hỏng «tới khi có D05» (Đ5). Đặc tả D05 không nhắc, nên nếu Đ5 của D02 làm trước thì T1 sửa đè lên mã vừa đổi mà không biết. | `182` bản 2, §8 dòng trả lời P2 («Người chơi gieo như NPC qua `DP.thu` tới khi có D05; hai nút chỉ còn ở `?full=1`»), dòng 63. | Thêm dòng vào §4: T1 thay phần tạm của D02 Đ5; nếu Đ5 đã vào `main` thì T1 bỏ đường gieo `rnd()` đó. |
| V13 | nhẹ | M4 (sau EA) còn hai chỗ trống: hết «giờ cho phép» thì chấm thế nào, và `k` nối với «0–2 đoạn gợi ý» ra sao, vì công thức gốc × (0,2 + 1,2 × `k`) chỉ áp được cho đại lượng liên tục. Với thang mới, bốn cặp được 56 là Hỏng, nên Đạt thực chất là «nối đủ năm cặp, xoá vẽ lại không quá hai lần». | §3.3 dòng 98; §3.2 dòng 73. | Ghi: hết giờ thì chấm ở trạng thái lúc đó; số gợi ý = 0 khi hệ số < 0,9, 1 khi 0,9 tới 1,1, 2 khi trên 1,1 (tạm); giờ cho phép nhân hệ số. Làm ở T6. |
| | | Sáu mặt: luật chốt (V11, V12); mã đang chạy (V1, V2, V4, V6); NPC dùng được (không thấy lỗi mới: một lần gieo mỗi tháng theo `TH.idx()` làm được ở `hutNpc`, `p.thn` đặt lại ở `lenNpc` nên `p.thn.hong` tự xoá, `tu_hanh.js:416`, `442`, `449`); lách (V7; V3 không mở đường lách nếu làm như đề xuất); công (V2 thêm việc sửa ca kiểm, khoảng nửa ngày trong T1); vui và khác đi (V5, V8, V9, V10). | | |

### Vòng 2: người viết trả lời

| Mã | Trả lời | Sửa ở |
|---|---|---|
| V1 | **Nhận.** Giữ `ok`; thêm trường `bb`, thưởng trải nghiệm xét `x.bb`; thêm ca kiểm | §3.7, §6 mục 3 |
| V2 | **Nhận.** `DP.thu`, `TUH.tuQua` chạy hai bước liền bằng Tự vận, không bảng; giữ hàm thử cũ cho `?full=1` và ca; sửa `ca.js` B, E; T1 lên 2,5 ngày | §3.9, §5, §6 mục 3 |
| V3 | **Nhận.** `S.tht.dang = { cho, nac, lan, pha, k }`; `pha: 'cho'` nạp lại thì hiện lại bảng, chỉ `'choi'` mới tính Hỏng | §3.1, §3.6, §6 mục 2 |
| V4 | **Nhận.** Lần thử = `hong[maCho]` không kẹp; thêm ca 5 lần | §3.6, §6 mục 2 |
| V5 | **Nhận.** Ô đan tắt sẵn ở nấc có phá quan, kèm dòng báo | §3.1, §7 câu 8 |
| V6 | **Nhận.** Sửa câu đan (dùng sau bế quan không bị quấy); `k` dự kiến trên nút «Phá quan»; ghi thương chỉ còn tác dụng với đại thương ở phá quan | §3.1, §3.2 |
| V7 | **Nhận.** Ghi rõ nạp ô cũ cho tập đúng bài thật, chấp nhận | §3.1, §3.6, §4 |
| V8 | **Nhận.** Thử tay có ở cả bảng phá quan | §3.1 |
| V9 | **Nhận.** Bảng hiện hai dòng riêng cho Tự vận và Vận công | §3.2 |
| V10 | **Nhận.** «Luôn tự vận»: xét mỗi lần qua ngày (bản tháng: mỗi tháng), chờ lành, thiếu tinh lực thì chờ và báo, đan theo tuỳ chọn riêng mặc định tắt | §3.4 |
| V11 | **Nhận.** Sửa trỏ; ghi `144` §11.2 là đề xuất trong mục đã duyệt; đưa việc «đan tốn cả khi qua» thành §7 câu 8 | §3.2, §3.4, §4, §7 |
| V12 | **Nhận.** Thêm dòng ở §4 về phần tạm Đ5 của `182` | §4 |
| V13 | **Nhận.** M4: gợi ý theo hệ số vùng, giờ nhân hệ số, hết giờ chấm ở trạng thái lúc đó (làm ở T6) | §3.3 |

Hết hai vòng. Không còn dòng nào bị bác ở vòng 2; phần bác ở P9 vòng 1 người phản biện vòng 2 xác nhận đứng được. Tám câu §7 chờ người dùng, ghi ở `CAN-DUYET-LAI.md`.
