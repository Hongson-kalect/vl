# Kế hoạch từ hiện tại đến phát hành (Steam + Google Play)

> Lập 2026-11-24, cập nhật cùng ngày theo trả lời của người dùng. Mục tiêu: game **chơi offline hoàn toàn**, bán trên **Steam** (Windows trước, Steam Deck/Linux nếu rẻ) và **Google Play**; **chưa làm iOS**. **Bán đứt, không quảng cáo**; sau phát hành bán **DLC** (sự kiện, quốc gia mới).
> Mốc thời gian là ước lượng (1 người + Claude), xem lại sau mỗi giai đoạn. ⚠ = còn chờ bạn quyết · 🔎 = tra lại quy định khi tới bước đó.

---

## 0. Hiện trạng (2026-11-24)

| Mảng | Hiện trạng |
|---|---|
| Thiết kế thế giới | 74 tài liệu `the_gioi/01–74`, 78 file dữ liệu sạch: 7 nước, 99 thế lực, 19 nấc, ~300 kĩ năng, 164 nguyên liệu, 130 công thức, 439 cơ duyên, chuỗi viết tay C0 |
| Demo `demo/` (8810) | Lát cắt dọc Đại Dực: chọn nhân vật, bản đồ, 242 sự kiện, mô phỏng dừng ở lựa chọn; ~1.000 dòng; **chưa có lưu game** |
| MVP `game/` (8800) | Hệ cũ 14 phẩm; chiến đấu 1v1, bot, point & click, hội thoại VN, lưu localStorage |
| Chân dung ghép | 25 mặt, chi tiết mặt/tóc/trang sức đã duyệt phần lớn (bạn đã xoá phần không đạt); **273 trang phục**, 4 nhóm: nam trưởng thành 120, nam lão 22, nữ trưởng thành 107, nữ lão 24 |
| Còn thiếu | 1 codebase thống nhất, vòng chơi lõi trên hệ mới, lưu game, âm thanh (0 file), phông nhúng, UI điện thoại, build/đóng gói, i18n |

### Trang phục: style có ghi đúng không (kiểm 2026-11-24)
- Style **có ghi** lúc vẽ/nạp, nằm trong `details.props.style` + `props.tags` (giới, tuổi, thân phận, tư thế, kiểu gốc). Cột `details.tags` trước đây **trống** nên web phải đoán giới/tuổi theo tên thư mục.
- Đã chạy `tools/anh/t175_outfit_tags.py apply`: ghi tag vào `details.tags` cho cả 273 trang phục (`nhom`, giới, tuổi, thân phận + nhãn, tư thế, kiểu gốc + nhãn, nhánh, kiểu thế lực, mức giàu, độ hở, vóc, vibe, `canh_bao`). Sao lưu `backup/outfit_tags_2026-11-24.json`, `restore` để trả lại.
- **17 trang phục có cảnh báo** (bảng ảnh: `tools/anh/out/outfit_suspect.jpg`, tạo bằng `t174`):

| Cảnh báo | Id | Nhận xét khi xem ảnh | Đề xuất ⚠ |
|---|---|---|---|
| Lệch giới so với kiểu gốc | 2793, 2794, 2795 "võ sĩ nữ" (gốc n06 nam lực lưỡng) | Thân vẽ ra là **nam** (tay cơ bắp, ngực phẳng) | Đổi tag sang nam, hoặc xoá |
| | 2610, 2611 "ngoại tộc nam" (gốc g07 nữ ít vải) | Thân nam, áo hở bụng kiểu nữ | Giữ nếu chấp nhận, không thì xoá |
| | 2819, 2820 "nha hoàn nam" (gốc m14 nữ) | Ảnh ổn, tiểu đồng nam; chỉ là nhãn "nha hoàn" | Giữ, đổi nhãn thành "tiểu đồng/gia nô" |
| Kiểu gốc là mã trẻ em | 2475, 2476, 2666, 2667 (gốc dn_te01/02) | Ảnh là người già, **không có dấu hiệu trẻ em** | Giữ, sửa `base_style` sang kiểu người lớn tương ứng |
| Kiểu gốc ngoài registry | 2883, 2884 sát thủ (bs11/bs12) | Ảnh ổn | Thêm bs11/bs12 vào registry |
| Cổ bị kẹp (t173) | 2447, 2496, 2512, 2513 | Cổ chưa về mục tiêu | Chỉnh tay tỉ lệ |

- **ĐÃ XỬ LÝ (2026-11-24, `t176_outfit_fix.py`, sao lưu `backup/outfit_fix_2026-11-24.json`)**: 2793–2795 đổi sang nam + tỉ lệ theo cổ nam (1.067 / 0.871 / 1.008); 2475/2476/2666/2667 kiểu gốc → `dn_lao01`; 2819/2820 đổi tên "Tôi tớ / gia nô"; thêm bs11/bs12 vào `outfit_style` (tag chép từ m19); 2610/2611 giữ (ghi chú đã duyệt). "Cổ bị kẹp" hoá ra là **số đo sai** (mũ trùm 2447, cổ lông 2512/2513, vác đồ 2616/2619) → không ép tỉ lệ, gắn tag `co_do_khong_chuan`, chỉnh bằng mắt. `t175` chạy lại: **0 cảnh báo**; nhóm nay: nam trưởng thành 123, nữ trưởng thành 104, nam lão 22, nữ lão 24. **8 mặt thiếu niên đã loại** (`t177_remove_teen_faces.py`, `restore` được): xoá khỏi DB (cùng 792 điểm gán), 16 file ảnh chuyển sang `backup/mat_thieu_nien_2026-11-24/`; còn 17 mặt (nam 4 trưởng thành + 4 lão, nữ 5 trưởng thành + 4 lão).
- **Web 8765** (thẻ Trọng tâm chi tiết → Trang phục) có thêm: lọc **Thân phận / Kiểu thế lực / Tư thế / Cảnh báo** (cùng với lọc giới + tuổi, nay đọc từ tag); mỗi ô hiện tỉ lệ `×1.14` và dấu ⚠; dòng thông tin hiện nhóm, thân phận, tư thế, kiểu gốc; **"Tỉ lệ nhóm"**: đặt bằng hoặc nhân tỉ lệ cho **mọi trang phục đang lọc** (vd lọc nữ + lão rồi nhân 0.9).
- Mục tiêu cổ đề xuất theo nhóm (đo 2026-11-24): nam trưởng thành 0.62, nam lão ~0.64, nữ trưởng thành ~0.52, nữ lão ~0.46 (hiện cả nam 0.62 / cả nữ 0.54) → dùng "Nhân cả nhóm" hoặc mở rộng `t173` theo `nhom`.
- Chú ý chính sách tuổi ≥18: DB còn **8 mặt "thiếu niên"** (4 nam, 4 nữ). Game chỉ dùng trưởng thành + lão → xoá hoặc không xuất các mặt này.

---

## 1. Quyết định đã chốt (2026-11-24)

| # | Nội dung | Chốt |
|---|---|---|
| Q1 | Phạm vi | **Đại Dực** là nước chơi được đầu tiên (test + Early Access); các nước khác mở dần |
| Q2 | Early Access Steam | Có |
| Q3 | Codebase gốc | `demo/` + dữ liệu `the_gioi`; chuyển phần dùng được từ `game/` |
| Q4/Q5 | Vỏ | Electron (Steam) + Capacitor (Android); lõi HTML/JS (xem §2) |
| Q6 | Kinh doanh | **Bán đứt** cả hai nền tảng, không quảng cáo; DLC sự kiện / quốc gia sau |
| Q7 | Ngôn ngữ | **Hệ key ngay từ đầu, chỉ map tiếng Việt**; thêm ngôn ngữ khác khi game xong |
| Q8 | Tên thương mại | Màu tiểu thuyết: xuyên không + võ lâm + hệ thống mô phỏng (phương án ở §4) ⚠ chọn 1 |
| Q9 🔎 | Ảnh AI | Kiểm giấy phép thương mại FLUX.2 klein 4B, Gemini, Copilot; khai báo AI trên Steam/Play |
| Q10 🔎 | Pháp lý VN | Tra quy định trò chơi điện tử cho game offline bán qua Steam/Play; đăng ký hộ/doanh nghiệp nhận tiền |

---

## 2. Tư vấn kỹ thuật: HTML/JS có đủ cho bản thương mại không?

**Kết luận: đủ**, với điều kiện thêm một lớp vẽ WebGL cho chiến đấu/hiệu ứng thay vì làm hết bằng DOM/CSS.

**Vì sao đủ**
- Nhiều game bán tốt trên Steam chạy bằng HTML5 bọc Electron/NW.js (ví dụ CrossCode, bản đầu của Vampire Survivors, Cookie Clicker). Electron là Chromium đầy đủ, có GPU; Android dùng WebView (Chromium) qua Capacitor.
- Game này chủ yếu là **chữ, menu, bản đồ, chân dung, mô phỏng**: DOM làm phần này tốt hơn engine game (chữ tiếng Việt, cuộn, i18n, co giãn màn hình).
- Mô phỏng là JS thuần, chạy được trong **Web Worker** (không giật UI) và trong **Node** (bot test 100 ván).

**Hiệu ứng chiến đấu và ảnh động: dùng PixiJS (v8, WebGL/WebGPU)**
| Nhu cầu | Cách làm |
|---|---|
| Nhiều hiệu ứng chiêu thức (chém, kiếm khí, lửa, băng, độc, nổ mực) | Hạt (particle) + sprite sheet + filter của Pixi (glow, blur, displacement cho hiệu ứng mực loang); hàng trăm hạt chạy 60 fps cả trên Android tầm trung |
| Nhân vật "động tại chỗ" (thở, tóc/áo bay, chớp mắt) | Chân dung vốn ghép từ **lớp** → đưa từng lớp vào Pixi, làm **biến dạng lưới (mesh)** nhẹ: thở, tóc lay, áo phất. Rẻ, hợp hệ lớp hiện có, không phải vẽ thêm khung hình |
| Đòn đánh, rung, chớp, số sát thương | Tween (dịch/xoay/co) trên 1 pose mỗi loại vũ khí (đúng hướng `the_gioi/74`) + rung camera + chữ bay |
| Cảnh động đặc biệt (cơ duyên, đột phá) | Video WebM có kênh trong suốt hoặc sprite sheet ngắn; dùng ít |
| Xương (skeletal) kiểu Spine | Làm được nhưng Spine cần giấy phép trả phí; chỉ cân nhắc nếu mesh không đủ |

**Kiến trúc đề xuất**
```
app/
  core/      mô phỏng, luật, RNG có seed — không đụng DOM, chạy được trong Worker và Node
  ui/        DOM: bản đồ, hội thoại, menu, túi, bảng nhân vật
  fx/        PixiJS: cảnh chiến đấu, hiệu ứng, chân dung động (1 canvas phủ lên khi cần)
  data/      JSON xuất từ the_gioi/du_lieu + gói nội dung (packs/dai_duc, packs/dlc_*)
  i18n/      vi.json (sau: en.json…)
  platform/  lưu file, Steam (steamworks.js), Android (Capacitor), DLC/quyền sở hữu
```
**Giới hạn cần biết**
- Không đưa lên **console** (Switch/PS) được nếu không viết lại; iOS sau này vẫn dùng lại được qua Capacitor.
- Mã JS dễ đọc → không chống được mod/crack; với game offline bán đứt thì chấp nhận (thậm chí lợi cho mod).
- Bộ nhớ ảnh trên Android tầm thấp: gộp atlas, WebP, texture ≤ 2048 px, giải phóng cảnh không dùng.
- Godot/Unity chỉ đáng khi muốn console — hiện không cần, viết lại sẽ mất nhiều tháng.

**Gói nội dung / DLC từ đầu**: nước, sự kiện, cơ duyên nạp từ thư mục `packs/<mã>` có `manifest.json`; game kiểm "quyền sở hữu" qua `platform/` (Steam: DLC app id; Play: sản phẩm mua 1 lần, lưu trạng thái để **chơi offline vẫn mở**). Đại Dực cũng là một pack → thêm nước mới = thêm pack, không sửa lõi.

---

## 3. Đa ngôn ngữ: key trước, chỉ tiếng Việt

- Mọi chuỗi giao diện qua hàm `t('ui.menu.bat_dau')`; **không viết chữ thẳng trong code** (kiểm tự động: script quét chuỗi có dấu tiếng Việt trong `app/` báo lỗi).
- Quy ước key: `ui.*` (giao diện), `stat.*` (chỉ số), `item.<id>.ten|mo_ta`, `skill.<id>.*`, `event.<id>.<buoc>.*`, `faction.<id>.ten`, `place.<id>.ten`. Dữ liệu `the_gioi` giữ id; chữ tách ra `i18n/vi/*.json` bằng script xuất.
- Tham số: `t('log.nhan_vat', {ten, so})` → `"Nhận {ten} x{so}"`; tránh ghép câu bằng cộng chuỗi (ngôn ngữ khác đảo trật tự).
- Phông: nhúng phông SIL OFL đủ dấu tiếng Việt; sau này tiếng Trung/Nhật cần phông CJK riêng (nặng, chỉ tải trong pack ngôn ngữ).
- Khi thêm ngôn ngữ: script xuất bảng key thiếu → dịch → kiểm độ dài chữ trên UI.

---

## 4. Tên thương mại (⚠ chọn)

| Phương án | Tiếng Việt | Tiếng Anh (Steam) | Ghi chú |
|---|---|---|---|
| A | **Thiên Cơ Mô Phỏng: Ta Xuyên Không Vào Võ Lâm** | *Heaven's Gambit: Wuxia Transmigration Simulator* | Gắn với "bắt thiên cơ" + Thiên Đạo hệ thống + "ván bài"; đề xuất |
| B | Xuyên Không Võ Lâm: Ta Có Hệ Thống Mô Phỏng | *Jianghu Reborn: The Simulation System* | Đúng kiểu tên truyện mạng nhất, dài |
| C | Võ Lâm Mô Phỏng Khí: Từ Thợ Rèn Đến Thiên Hạ | *Forge of Fate: A Wuxia Life Simulator* | Bám mở đầu thợ rèn |
| D | Mô Phỏng Giang Hồ | *Jianghu Simulator* | Ngắn, dễ tìm nhưng dễ trùng |

Steam cho đặt tên khác nhau theo ngôn ngữ (tên Việt cho người dùng tiếng Việt). Trước khi chốt: tìm trùng trên Steam, Google Play, và tra nhãn hiệu.

---

## 5. Vòng chơi (theo hướng bạn chọn)

**Giai đoạn đầu — Nguy hiểm xoay quanh người chơi (≈ 2–5 giờ đầu)**
- Lúc tạo ván, hệ thống **sinh 3–5 mối nguy gắn với người chơi** từ chính mô phỏng (không viết kịch bản cứng): kẻ thù của xuất thân, thế lực địa phương ép thuế/bắt người, cướp/thú dữ quanh làng, một NPC thân phận nhắm vào món đồ hoặc bí mật của người chơi.
- **Điềm báo** → người chơi mở **mô phỏng** (tốn tâm lực / điểm thiên cơ) → xem N ngày tới theo vài hướng đi → chọn đường. Thực tế **có thể lệch** vì NPC tự hành (seed khác) → mô phỏng là lợi thế, không phải đáp án.
- Thoát một mối nguy thường **kéo vào mối nguy lớn hơn** (đã đụng một thế lực, lộ cơ duyên, mang nhân quả) — đây là động lực đi ra khỏi làng.
- Giai đoạn này đồng thời là **hướng dẫn chơi**: mỗi mối nguy dạy 1 hệ (chiến đấu, chạy trốn, giao dịch, gia nhập thế lực, mô phỏng).

**Giai đoạn giữa — Phát triển và khám phá (cảm hứng Quỷ Cốc Bát Hoang, khó hơn)**
- Vòng ngày: chọn hành động (luyện, đi, giao dịch, nhiệm vụ, sự kiện) → mô phỏng thế giới chạy → nhận hệ quả.
- Mục tiêu dài: lên 19 nấc, tìm cơ duyên/thần công, có chỗ đứng trong thế lực, mở vùng mới của Đại Dực.
- **Khó hơn QCBH** ở: thế giới không chờ người chơi (NPC tự đồ nhau, thế lực tự bành trướng), chết là mất (tuỳ độ khó), thông tin không đầy đủ (tính cách/cảnh giới phải dò), thương tích kéo dài.
- Mô phỏng thay cho "load lại save": muốn thử thì mô phỏng, không được tua lại thực tế (chế độ dễ có thể cho lưu tự do).

**Giai đoạn sau (sau EA / DLC)**: bị cuốn vào đại cục (đại kiếp, chọn phe), quản lý thế lực giai đoạn 2–3, sang nước khác.

---

## 6. Lộ trình theo giai đoạn

> **Sửa 2026-12-22:** người dùng chưa từng đặt lịch («ai đặt lịch bao giờ đâu? Mình định làm xong đại dực rồi xem mọi người thấy thế nào rồi mới làm tiếp»). Cột thời gian dưới đây là ước lượng cũ, chỉ để hình dung thứ tự; **EA là khi Đại Dực xong**, không theo tháng.

| Giai đoạn | Thời gian | Kết quả |
|---|---|---|
| G0 Nền kỹ thuật | 12/2026 | `app/` mới chạy trên trình duyệt, Electron, Android; lưu game; i18n; pack Đại Dực |
| G1 Vòng chơi lõi | 01–03/2027 | Chơi được 1 giờ: mở đầu nguy hiểm + mô phỏng + chiến đấu + lên nấc |
| G2 Alpha | 03–05/2027 | 10–20 giờ nội dung Đại Dực, chân dung động, hiệu ứng, âm thanh, UI điện thoại |
| G3 Trang Steam + Demo | 05–06/2027 | Coming Soon, demo, Next Fest (6/2027 hoặc 10/2027) |
| G4 Early Access Steam | 07–09/2027 | Phát hành EA |
| G5 Google Play | 09–12/2027 | Kiểm thử kín ≥12 người × 14 ngày (tài khoản cá nhân mới) → phát hành |
| G6 EA → 1.0 + DLC | 2028 | Thêm nước, đại cục, ngôn ngữ; 1.0 cả hai nền tảng |

---

## 7. Các bước nhỏ (mỗi bước 1–4 ngày, có điều kiện "xong khi")

### G0 — Nền kỹ thuật (12/2026)

| Bước | Việc | Xong khi |
|---|---|---|
| S00 | Dọn dữ liệu trang phục: ~~xử lý 17 cảnh báo~~ ✓, ~~loại 8 mặt thiếu niên~~ ✓ (2026-11-24); còn: chỉnh tỉ lệ theo 4 nhóm trên web | `t175 dry` không còn cảnh báo ✓; tỉ lệ nhóm do bạn chốt |
| S01 | Commit việc đang dở; thêm remote riêng tư (GitHub private) + `.gitignore` cho `tools/` nặng; `pg_dump` sao lưu DB | `git status` sạch, có bản sao lưu ngoài máy | (một phần: commit + pg_dump xong 2026-11-25, chưa remote)
| S02 | Viết `the_gioi/75-pham-vi-early-access.md`: cơ chế CÓ / HOÃN / BỎ cho Đại Dực (2026-12-21: phần thế giới viết ở `the_gioi/171-pham-vi-early-access-the-gioi.md` vì số 75 đã dùng; chờ duyệt) | Bạn duyệt |
| S03 | Tạo `app/` với Vite + ES modules, cấu trúc §2; chạy `npm run dev` | Màn hình trống chạy, có hot reload |
| S04 | Hàm `t()` + `i18n/vi/*.json` + script quét chữ cứng | Script báo 0 chuỗi tiếng Việt trong code |
| S05 | Script xuất dữ liệu: `the_gioi/du_lieu` → `app/data/packs/dai_duc/*.json` (chữ tách sang `i18n/vi`) | Game đọc được thế lực/địa điểm/sự kiện Đại Dực |
| S06 | RNG có seed + trạng thái thế giới tuần tự hoá được | Cùng seed chạy 2 lần ra cùng kết quả (test Node) |
| S07 | Lưu game: JSON + số phiên bản + hàm nâng cấp; 3 ô + tự lưu; `platform/save` cho trình duyệt (IndexedDB) | Lưu, tắt, mở lại được; save cũ nâng cấp được | (bản nhỏ trong demo/luu.js 2026-11-25, localStorage, chưa IndexedDB/nâng cấp)
| S08 | Vỏ Electron: chạy offline, chặn mạng, lưu file vào thư mục người dùng | File `.exe` chạy trên máy khác không cài gì |
| S09 | Vỏ Capacitor: APK debug trên máy Android thật, lưu bằng Filesystem | Mở game, lưu/tải trên điện thoại |
| S10 | Xuất ảnh: PNG → WebP, atlas chi tiết chân dung, bảng điểm gán DB → JSON | Game ghép chân dung không cần Postgres | (xong bản đầu 2026-11-25: t243 -> demo/chan_dung)
| S11 | Nhúng phông OFL có dấu tiếng Việt; khung UI thủy mặc cơ bản responsive (màn ngang) | Đọc tốt trên 1280×800 và điện thoại 6" |
| S12 | Lớp Pixi `fx/`: canvas phủ, thử 1 hiệu ứng chém + 50 hạt trên Android | ≥ 50 fps trên máy Android tầm trung |

### G1 — Vòng chơi lõi (01–03/2027)

| Bước | Việc | Xong khi |
|---|---|---|
| S13 | Nhân vật hệ mới: chỉ số (Khí huyết, Nội công, Thể lực, Tâm lực, Thức hải, Hội tâm, Khí vận…), 19 nấc | Bảng nhân vật hiện đúng theo nấc |
| S14 | Vòng ngày: hành động người chơi (luyện, đi, nghỉ, giao dịch) + nhịp thời gian | Qua 30 ngày không lỗi |
| S15 | Mô phỏng thế giới tối thiểu: thế lực + NPC thân phận hành động theo tag (`31`, `33`) trong Worker | Thế giới tự đổi khi người chơi đứng yên |
| S16 | Bot test Node: 100 ván × 180 ngày, báo cáo CSV | Có báo cáo, chạy < 5 phút |
| S17 | Chiến đấu mới: chuyển `game/battle.js` sang chỉ số + kĩ năng mới, tự động + tạm dừng đổi kĩ năng, ≤4/bên | Trận 1v1 và 3v3 chạy, log rõ |
| S18 | Cảnh chiến đấu Pixi: 1 pose/vũ khí + tween + số sát thương + 5 hiệu ứng nguyên tố | Xem trận thấy rõ ai đánh ai |
| S19 | Đột phá + thương tích 3 bậc + y quán (`34`, `36`) | Lên nấc 1→7 bằng chơi thật |
| S20 | Học kĩ năng: Công Pháp Các, thầy, bí tịch; cửa hàng giá cố định | Mua/học được kĩ năng Đại Dực |
| S21 | Bộ chạy sự kiện/cơ duyên chung (`55`), nạp sự kiện Đại Dực từ demo | 242 sự kiện chạy trong `app/` |
| S22 | **Hệ thống mô phỏng của người chơi**: xem N ngày, vài nhánh, tốn tâm lực/điểm thiên cơ, kết quả có thể lệch | Mô phỏng cứu được người chơi khỏi 1 mối nguy |
| S23 | **Sinh mối nguy mở đầu** (3–5 mối, theo xuất thân + vùng) | Mỗi ván mới có mối nguy khác nhau |
| S24 | Chân dung NPC ghép tự động trong game (giới, tuổi, thế lực, thân phận → mặt/tóc/áo/màu) | NPC vãng lai có mặt riêng | (một phần 2026-11-25: demo/npc_cd.js; chưa màu theo thế lực)
| S25 | Chơi thử 1 giờ, sửa lỗi | Bạn chơi 1 giờ liền không mở console |

### G2 — Alpha (03–05/2027)
- S26 Gắn toàn bộ cơ duyên/chuỗi viết tay Đại Dực; S27 hướng dẫn qua mối nguy mở đầu; S28 độ khó (xuất thân + hệ số, tuỳ chọn chết vĩnh viễn); S29 chân dung động (mesh: thở, tóc, áo); S30 bộ hiệu ứng kĩ năng theo nguyên tố/phẩm; S31 nhạc 6–10 bản + ~40 SFX có giấy phép; S32 UI điện thoại + cảm ứng + tay cầm cơ bản; S33 hiệu năng Android tầm thấp (mở game < 5 s, RAM ổn); S34 nút "xuất báo cáo lỗi" (zip save + log, không cần mạng).

### G3 — Trang Steam + Demo (05–06/2027) 🔎
- S35 Steamworks: phí Steam Direct (~100 USD/app), thuế (W-8BEN), ngân hàng; S36 trang cửa hàng (tên VI/EN, mô tả, tag, ảnh, trailer, capsule, khảo sát nội dung + **khai báo AI**); S37 mở Coming Soon sớm nhất có thể (tối thiểu 2 tuần trước phát hành); S38 bản demo (app riêng); S39 Next Fest; S40 Discord / nhóm Facebook.

### G4 — Early Access Steam (khi Đại Dực xong; mốc 07–09/2027 cũ đã bỏ)
- S41 beta kín 20–50 người (nhánh beta); S42 thành tựu, Steam Cloud, DLC app id thử; S43 Steam Deck (1280×800, tay cầm); S44 trang EA + lộ trình; S45 định giá (giá vùng VN), giảm giá ra mắt; S46 phát hành + vá nhanh 2 tuần đầu.

### G5 — Google Play (09–12/2027) 🔎
- S47 Play Console (~25 USD), xác minh danh tính; **bắt đầu kiểm thử kín sớm** (≥12 người, ≥14 ngày); S48 AAB, target API năm 2027, Play App Signing, gói < 200 MB (hoặc Play Asset Delivery); S49 bán đứt (app trả phí) + DLC = sản phẩm mua 1 lần trong app, nhớ quyền sở hữu khi offline; S50 Data safety (không thu thập), chính sách quyền riêng tư (URL), IARC, đối tượng người lớn, khai báo AI; S51 UI điện thoại (tai thỏ, nút Back, tự lưu khi chuyển app); S52 thử 3–5 máy; S53 trang Play + phát hành.

### G6 — EA → 1.0 + DLC (2028)
- Mỗi 6–10 tuần một cập nhật lớn; mở nước mới dưới dạng pack (miễn phí trong EA hoặc DLC — ⚠ quyết khi tới); đại cục/đại kiếp; quản lý thế lực 2–3; ngôn ngữ thứ hai (EN); 1.0 cả hai nền tảng; iOS cân nhắc sau 1.0.

---

## 8. Việc song song suốt dự án
- Nhật ký `TODO.md` (nếp hiện tại) + đánh dấu bước S trong file này.
- `NGUON-TAI-NGUYEN.md`: nguồn/giấy phép mọi ảnh, phông, nhạc (cần cho Steam/Play).
- Sao lưu: push repo + `pg_dump` hằng tuần.
- Từ G2: mỗi 2 tuần 1 bài/GIF tiến độ để gom wishlist.

## 9. Rủi ro
| Rủi ro | Mức | Giảm |
|---|---|---|
| Phạm vi phình | Cao | Khoá phạm vi EA ở S02; ý mới vào "sau EA" |
| Mô phỏng nặng trên Android | TB | Worker; mô phỏng cấp thế lực, NPC vô danh chỉ là con số; đo ở S15–S16 |
| Save hỏng khi cập nhật | Cao | Phiên bản save + nâng cấp + sao lưu trước khi nâng (S07) |
| Quyền ảnh AI | TB | Q9; khai báo; ưu tiên chỉnh tay ảnh chủ đạo |
| Đổi quyết định giữa chừng | TB | Ghi "đã đổi"; đổi qua dữ liệu/pack thay vì sửa lõi |
