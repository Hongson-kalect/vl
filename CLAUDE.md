# Thanh Hà Thành — game võ hiệp thủy mặc (HTML/JS)

Trả lời người dùng bằng tiếng Việt. Ghi `TODO.md` ngay khi xong một việc (thêm dòng cuối, không đọc lại cả file).

## Chạy
- Postgres Docker `thanhha-pg` cổng 5433, db `thanhha_art` (mật khẩu `tools/anh/db/.env`); kiểm: `docker exec thanhha-pg psql -U thanhha -d thanhha_art -c "select 1"`
- ComfyUI 8188 (`tools/anh/comfy.py`: `gen/edit/inpaint`)
- Preview (`.claude/launch.json`): `demo` 8810 (demo chính, đang làm), `anh_web` 8765 (web chỉnh chân dung), `ban_do` 8801 (bản đồ nháp), `game` 8800 (bản cũ, chỉ tham khảo). Cổng 8810 hay bị phiên khác chiếm → thêm tạm cấu hình 8812 rồi `git checkout .claude/launch.json` khi xong.
- Python in tiếng Việt: đặt `PYTHONIOENCODING=utf-8`

- Địa chỉ mặc định là bản Đại Dực (có bản đồ ô); bản 7 nước thêm `?dd=0` (bộ kiểm `ca.js` không ghi `dd` thì vẫn là 7 nước)

## Việc đang làm: áp thiết kế vào `demo/`
- Kế hoạch: `KE-HOACH-AP-THIET-KE.md` — các bước G0–G10, chốt Q1–Q8 (§2–3), bảng tiến độ §5 (chỉ `grep "^| G"`). Bàn giao phiên + "Bước kế": `KE-HOACH-HOM-NAY-*.md` mới nhất (đọc trước, không cần lịch sử).
- **Sau G9 (từ 2026-11-27):** lộ trình + việc để sau / bỏ ngỏ theo thứ tự: `LO-TRINH-SAU-G9.md` — đọc trước (mục "Đang ở" cuối file); xong bước nào cập nhật mục đó.
- **Game đang có cơ chế gì, tới đâu, file nào: `CO-CHE-GAME.md`** (21 mục lớn, `grep` tên cơ chế, không đọc cả file). **Thêm / đổi / bỏ cơ chế thì sửa file này trong CÙNG commit** (cách sửa ở mục 21 của file); `node tools/test/kiem_co_che.js` báo file mã chưa ghi, tên sai, link hỏng.
- Tra cứu thiết kế đã gom: `tong_hop_thiet_ke/A–D` (A = `thiet-ke.md` game cũ, B/C = `the_gioi/`, D = demo lúc 2026-11-26, đã cũ: dùng `CO-CHE-GAME.md`). Gốc vẫn là file nguồn ghi trong mục; bước có số thì mở mục gốc kiểm lại.
- **Hành động NPC/bot: luôn làm cơ chế TỰ CÂN NHẮC (lợi−hại theo tính cách, mẫu `DEN.can`) thay vì cổng cứng + xúc xắc; luật chỉ để test hoặc khi kết quả quá rõ / khó cân nhắc / hiệu năng (nêu lý do).** Xác suất giữ cho KẾT QUẢ thế giới (bị bắt, thương, tin sai). Rà soát hiện trạng: `the_gioi/139`. **Mọi cân nhắc mới đi qua module chung `CN` (`demo/he/can_nhac.js` + `cn_danh_muc.js`): trước khi viết, tra `CN.yt` xem đã có yếu tố lợi/hại tương ứng chưa → dùng lại hoặc mở rộng; chỉ đăng ký yếu tố mới khi thật sự mới; hành động chỉ khai báo `loi`/`hai` + hệ số, không viết công thức riêng.**
- Quy tắc: mỗi bước một mục tiêu, kiểm được; làm theo cơ chế + số đã chốt, chỗ trống đặt số tạm vào `CF` ghi "tạm"; mâu thuẫn nguồn hoặc demo lệch nền tảng → **dừng hỏi**; không thêm cơ chế ngoài thiết kế (ý mới ghi §6 "Để sau"). Đang bàn cơ chế thì chưa chỉnh số.
- Xong một bước G: test chức năng + bot không lỗi JS → ghi test case (mục «Test case») + `TODO.md`, ✅ bảng tiến độ (kèm file code), cập nhật "Bước kế" ở file bàn giao → **tự commit, không push**.
- Lộ trình phát hành (dài hạn): `KE-HOACH-PHAT-HANH.md` (S00–S53). Bản đồ/sự kiện/kĩ năng gốc: `the_gioi/` (tài liệu đánh số tới 77, `du_lieu/*.json`).

## Test case (`test_case/`)
- Xong một chức năng / cơ chế → **ghi test case vào `test_case/<cụm>.md`** (mỗi cụm cơ chế một file, vd `tu_hanh.md`; có rồi thì thêm / sửa mục), theo mẫu `test_case/tu_hanh.md`: cách chạy, bảng «làm gì → mong đợi → đã kiểm (✅ Claude đã test / ◐ một phần / ⬜ chưa)», lỗi đã biết, phần chưa làm. Cơ chế đổi thì sửa test case cũ, không để mục sai.
- **Cảnh thử:** bước nào có thứ để bấm thì thêm cảnh vào `demo/canh_thu.js` cùng commit (người dùng mở `demo/thu.html` để thử thẳng, không chơi từ đầu); kiểm `node tools/test/ca.js canh_thu '?dd=1' 0`.
- **Việc làm trên Claude Duet** (không chạy được game) ghi ở `test_case/CAN-TEST-TU-DUET.md`, mỗi mục có mức test cao / vừa / thấp: phiên PC đọc file này trước, test theo mức, đánh dấu kết quả.
- **Test chức năng sau khi hoàn thành vẫn làm như cũ** (chạy thử đúng chức năng vừa làm, không lỗi JS, `DOL.chay` khi đụng logic thế giới). **Người dùng tự chơi thử sau**, theo file test case, khi xong cả cụm cơ chế → không chờ người dùng chơi thử từng phần; mục người dùng chưa bấm thử cứ ghi rõ.

## Cấu trúc demo
- Script thường, biến/hàm toàn cục, file `he/*` vá bằng cách bọc hàm (`ngayQua`, `battle`, `DD_ACT[*].run`…). Thứ tự nạp ở `demo/index.html`.
- `demo/data.js` 3,7 MB: đừng đọc thẳng, truy vấn bằng `node -e`. `demo/data_he.js` sinh từ `the_gioi/du_lieu/{tinh_cach,hanh_dong,…}.json` bằng `node tools/he/x01_xuat_data_he.js` (sửa JSON rồi xuất lại, không sửa tay data_he.js).
- Hệ chính `demo/he/`: `the_gioi.js` (TG chụp/khôi phục/ngầm), `rng.js` (số theo ngày), `mo_phong.js` (MP, bản sao "radio tương lai"), `chon.js` (CHON, chọn hành động theo tag dùng chung NPC + mô phỏng), `tinh_cach.js` (TCG), `npc_hq.js` (NHQ), `dot_pha.js` (DP), `hap_thu.js` (HT), `tu_dai.js`, `co_duyen.js`, `tin_lan.js` (TL), `tranh_doat.js`, `bi_canh.js` (BC). `an_y.js` là bản tạm, bị thay ở G5. Tài liệu thiết kế mới: `the_gioi/75` (tính cách), `76` (hành động × tag), `77` (NPC phát triển, đo tốc độ).
- Kiểm: bot `index.html?bot=7&kieu=khon&ngay=60&buoc=1200&tre=1`, đọc `window.BOT_KQ.loi`; xoá cache `fetch(f,{cache:'reload'})` + `localStorage.clear()`; vào ván `#st_go`. Cách đo NPC 365 ngày / người chơi cày: mục "Cách kiểm" trong file bàn giao.
- Kiểm tất định + nạp lưu nhiều làng một lệnh (T1): trong tab demo `(0,eval)(await (await fetch('he/do_nhieu_lang.js',{cache:'reload'})).text()); DOL.chay([12,31,40,5],{thang:12})` rồi đọc `window._dol` (`dat` = true là đạt). Mỗi làng một iframe sạch, ~17 s/làng. Sửa file JS xong phải `fetch(f,{cache:'reload'})` + `location.reload()` trước khi chạy.

## Chân dung (tools/anh/)
- Script `tNNN_*.py`, số mới = số lớn nhất + 1; logic ghép + tham số cổ/mờ trong `tools/anh/web/index.html` (khoảng dòng 320–370).
- Script nạp DB loại XOÁ-rồi-nạp-lại (t64, t78, t93): không chạy lại khi người dùng đã chỉnh tay. Không xoá ảnh gốc của người dùng.

## Cách làm để gọn ngữ cảnh
- `TODO.md` (~550 dòng), `HUONG-DAN-TIEP-TUC.md` (game cũ), `KE-HOACH-AP-THIET-KE.md` (~40 KB), `thiet-ke.md`: chỉ `grep`/`tail`/đọc đúng khoảng, không đọc hết.
- File lớn (`data.js`, `index.html`, JSON dữ liệu): `grep -n` rồi đọc đúng khoảng dòng.
- Lệnh có đầu ra dài (DB, log, script): lọc bằng `head`/`tail`/`grep`, hoặc ghi ra file rồi đọc phần cần. Bài kiểm trong trình duyệt: gói vào 1 lệnh JS trả object.
- Ảnh kiểm tra: ghép thành 1 bảng nhỏ (≤1024 px) rồi xem một lần; chụp màn hình trình duyệt dùng `scale` 0.5–0.7 hoặc `zoom` vùng.
- Việc đơn giản hoặc nhiều bước máy móc (sửa theo mẫu đã rõ, chạy đo / bot, gom số liệu, đọc rộng để tìm chỗ): cân nhắc giao subagent `model: sonnet` nếu tiết kiệm được token. Brief ngắn, đủ đường dẫn + điều kiện xong; subagent trả báo cáo ngắn. Phiên chính chỉ kiểm kết quả và `git diff`, không đọc lại những gì subagent đã đọc. Việc cần bàn cơ chế / quyết định thiết kế thì tự làm.
- Vẫn phân tích đủ kỹ: gọn là bớt đọc thừa, không phải bỏ bước kiểm.

# Compact instructions
Khi tóm tắt, giữ: bước G đang làm (và bước kế), file đã sửa + lý do, quyết định người dùng đã chốt, lỗi còn mở, lệnh kiểm tra. Bỏ: nội dung file đã đọc, đầu ra lệnh dài, ảnh.

## graphify

This project has a knowledge graph at graphify-out/ with god nodes, community structure, and cross-file relationships.

Rules:
- When graphify-out/graph.json exists, run `graphify query "<question>"` before your first grep, search or source-file read for a codebase question, and put this rule in every subagent prompt that explores code. Read raw files only for lines the graph or an earlier read already located. Use `graphify path "<A>" "<B>"` for relationships and `graphify explain "<concept>"` for focused concepts. When the answer is under a Markdown heading, `graphify section "<heading>"` prints that section's text, so the .md need not be opened. These return a scoped subgraph, usually much smaller than GRAPH_REPORT.md or raw grep output.
- If graphify-out/wiki/index.md exists, use it for broad navigation instead of raw source browsing.
- Read graphify-out/GRAPH_REPORT.md only for broad architecture review or when query/path/explain do not surface enough context.
- After modifying code, run `graphify update .` to keep the graph current (AST-only, no API cost).
- A committed graphify-out/graph.json is rewritten whole on every build, so a large diff to it in a pull request is expected. Do not flag it as churn or suggest skipping the graph rebuild or its hooks.
