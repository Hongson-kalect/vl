# Kiểm tự động không cần trình duyệt (tools/test, 2026-12-22)

## Cách chạy
- Tất cả: `node tools/test/kiem_duet.js` (33 ca, khoảng 3 phút trên 4 nhân). `--nhanh`: bỏ bớt ca tất định. `--du`: in mọi ý.
- Một ca: `node tools/test/ca.js <ca> [tham số]`, in một dòng JSON `{ ca, dat, y, loi }`.
- Ca hiện có: `batbien <search> <làng> <tháng>` (luật bất biến mỗi tháng: số hữu hạn, không âm, nấc 1–19, id nút / thế lực / công pháp hợp lệ, người chết không đổi, bản lưu không có hàm / NaN), `nen <search>`, `tatdinh <search> <làng>`, `luunap <search> <làng> <tháng>`, `ban_do`, `ban_do_cu`, `k3`, `k3_dem`, `k3b`, `k3b_that` (địa điểm thật, không giả), `w3a`, `khuon`, `do <search> <làng> <năm>` (đo nấc TB, số chết, đếm W3a).
- Thêm ca: viết một hàm trong `CA` ở `ca.js`, gọi `y(tên, đạt, có, cần)`.

## Đo thế giới nhiều năm
- `node tools/test/do_the_gioi.js [năm=30] [search=?dd=1] [làng=0]`: mỗi năm ghi nấc NPC (cả nấc của người có từ đầu ván), số chết, dân, an ninh, thế lực ở trần / thiếu quỹ, tiền gửi, chênh giá; so với `tools/test/nguong.json` (mỗi dòng ghi nguồn đặc tả). Bản thử 30 năm khoảng 100 giây; bản đầy đủ khoảng 10–20 giây mỗi năm.
- Kết quả: `tools/test/do/<tên>.md` (bảng đọc được) và `.json`.

## Cảnh thử cho người chơi thử (2026-12-24)
- Mở `demo/thu.html` (máy phát triển: `http://localhost:8810/thu.html`), bấm «Mở» ở cảnh cần thử. Trong cảnh có hộp ghi việc cần làm, mong đợi, nút Đạt / Có lỗi, ô ghi chú; về danh sách bấm «Chép kết quả» rồi dán cho Claude.
- Mã: `demo/canh_thu.js` (chỉ nạp khi URL có `?canh=MÃ`). Cảnh được **dựng lại bằng code** mỗi lần mở với `&moi=1` hoặc bấm «Dựng lại», nên không cũ như hạt; F5 thì chơi tiếp. Lưu vào khoá riêng `canh_MÃ_…`, không đè ván thật.
- **Quy tắc:** bước nào có thứ để bấm thì thêm cảnh vào `DS` của `canh_thu.js` trong cùng commit, rồi chạy `node tools/test/ca.js canh_thu '?dd=1' 0`.

| # | Làm gì | Mong đợi | Đã kiểm |
|---|---|---|---|
| C1 | Ca `canh_thu` | Mọi cảnh dựng đúng tình huống, lưu / nạp vẫn đúng, chơi tiếp một tháng không lỗi | ✅ Claude 2026-12-24 (21 cảnh) |
| C2 | Mở lần lượt mọi cảnh trong trình duyệt | Đúng tình huống, không lỗi JS | ✅ Claude 2026-12-24 |
| C3 | Đổi gì đó trong cảnh rồi F5 | Còn nguyên | ✅ Claude 2026-12-24 (`pb_dau_gia`) |
| C4 | Bấm Đạt / Có lỗi, ghi chú, «Chép kết quả» | Danh sách hiện đúng, chép được | ✅ Claude 2026-12-24 (trong app chép tự động bị chặn thì hiện ô chữ để chép tay) |

## Hạt lưu để xem giao diện (2026-12-22)
- Mở game với `?hat=<tên>` là vào thẳng một tình huống dựng sẵn, ví dụ `index.html?dd=1&hat=tram_phi`. Phiên có `?hat=` lưu vào khoá riêng (`hat_…`), không đè bản lưu thật.
- Danh sách và mô tả: `demo/hat/danh_sach.json`. Tạo lại tất cả (và tự kiểm nạp lại, chạy tiếp 10 ngày): `node tools/test/tao_hat.js`. Một hạt: `node tools/test/tao_hat.js <tên>`; kiểm: `--kiem <tên>`.
- Thêm hạt: thêm một mục vào `HAT` trong `tools/test/tao_hat.js` (search, mô tả, hàm dựng tình huống, hàm kiểm).
- Code đổi thì **tạo lại hạt** (hạt chứa trạng thái của bản code lúc tạo). Hạt bản thử phải mở với `?dd=1`; sai thì game báo trong nhật ký.

| Hạt | Để xem |
|---|---|
| `dau_van` | Vừa vào ván |
| `tram_phi` | Bảng «Trạm thu phí» khi đi sang nút kề (W3a #4) |
| `xuong_thien_co` | Cảnh bên trong Thiên Cơ Khôi Lỗi Các là xưởng |
| `tieu_cuc_van_luc` | Cảnh bên trong Vạn Lực Dung Binh là tiêu cục |
| `de_tu_tang_kinh` | Sách bản môn, nút «Đổi N cống hiến» (K3b #1–2) |
| `thay_than` | «Chỉ giáo»: thanh 30 %, xin lại bị từ chối (K3 #5) |
| `duc_kinh` | Bản đồ 7a, đường thuỷ Dực Kinh – Lạc Nhạn |
| `nam_1`, `nam_10` | Thế giới sau 1 và 10 năm |
| `giau_manh` | Người chơi nấc 8, 50.000 bạc |

| # | Làm gì | Mong đợi | Đã kiểm |
|---|---|---|---|
| H1 | `node tools/test/tao_hat.js` | 10/10 hạt tạo được, nạp lại được, đúng tình huống, chạy tiếp 10 ngày không lỗi (trong Node) | ✅ Claude 2026-12-22 |
| H2 | Mở `index.html?dd=1&hat=tram_phi` trong trình duyệt | Vào thẳng ván, nhật ký «Đã nạp hạt …»; bản lưu thật không đổi | ⬜ (cần trình duyệt) |

## Số liệu
Mọi con số đo (cân bằng, hiệu năng) ghi ở `test_case/so_lieu_tinh_chinh.md`, không làm ca chức năng trượt.

## Môi trường
- `tools/test/moi_truong.js`: DOM giả (mọi phần tử là một đối tượng không làm gì), `localStorage` trong bộ nhớ, `setTimeout` giữ lại (gọi `xa()` để chạy). Nạp mọi `<script>` của `demo/index.html` theo thứ tự, cả đoạn nội tuyến, bỏ dòng `document.write` nạp bot.
- Biến `const` cấp trang (như `UI`) không nằm trên `window`: trong ca dùng `G('UI')`.
- Không thay được bot (bấm nút giao diện) và không xem được hình: phần giao diện vẫn cần phiên PC.

| # | Làm gì | Mong đợi | Đã kiểm |
|---|---|---|---|
| 1 | `node tools/test/kiem_duet.js` | 32/32 ca đạt (thêm luật bất biến, lưu nạp 3 ô, sự kiện, chiến đấu, tu hành, tương tác NPC; xem `chien_dau.md`, `tu_hanh.md`, `tuong_tac_npc.md`) | ✅ Claude 2026-12-22 |
| 1b | `node tools/test/ca.js batbien ?dd=1 0 2 thu` | Tự thử: cố ý làm hỏng một NPC và một thế lực, ca phải báo lỗi | ✅ Claude 2026-12-22 (bắt đủ 3 lỗi cài) |
| 1c | `node tools/test/ca.js luu3 ?dd=1 0` (và `'' 12` bản đồ đầy đủ) | Lưu nạp thật qua localStorage, 3 ô: ô tự lưu ghi khi qua ngày; tải về đúng trạng thái; chạy tiếp khớp chạy thẳng (qua ngày và qua tháng ngầm, cả sau khi mở lại trang); bản lưu hỏng / khác phiên bản / thiếu dữ liệu / ô trống / bộ nhớ đầy / chế độ ngầm đều từ chối, giữ ván; tải ô cũ hơn lúc mở khu ẩn thì khu biến mất, tải ô mới thì khu về đủ | ✅ Claude 2026-12-22 (2 bản đồ, sau khi sửa 2 lỗi dưới) |
| 2 | Chạy ở PC (Windows) | Cùng kết quả | ✅ PC 2026-12-23 (33/33) |
| 3 | `node tools/test/do_the_gioi.js 30` | Chạy xong, có bảng; 0 lỗi JS | ✅ Claude 2026-12-22 (3 tiêu chí lệch, xem `CAN-TEST-TU-DUET`) |

## Kho lưu IndexedDB (`demo/kho_luu.js`, 2026-12-23)
Cách chạy: `node tools/test/kho_luu_that.mjs` (≈ 15 s, Edge / Chrome thật không giao diện, hồ sơ tạm). Ca `luu3` ở trên chạy trong Node nên chỉ đi đường dự phòng `localStorage`.

| Làm gì | Mong đợi | Đã kiểm |
|---|---|---|
| Ghi 3 ô năm 10 theo cách cũ | Ô thứ ba báo đầy (Edge: vừa 2 ô) | ✅ Edge thật |
| Mở lại trang khi còn ô cũ | Ô cũ sang IndexedDB, `localStorage` trống, «Tiếp tục» hiện đúng ngày | ✅ Edge + bấm tay |
| Lưu cả 3 ô năm 10, mở lại, tải từng ô | Đúng ô, đúng ván (≈ 0,43 MB một ô trên đĩa) | ✅ Edge + bấm tay |
| Hai tab cùng mở, một tab lưu | Tab kia thấy bản mới | ✅ Edge |
| Ghi đĩa lỗi | «Không lưu được…», ô cũ còn nguyên | ✅ Edge + khung app |
| Ô hỏng trên đĩa | Ô đó báo «hỏng», ô khác vẫn tải được | ✅ Edge |
| Còn cả bản cũ lẫn bản mới | Bản có giờ lưu mới hơn được giữ, bản kia không bị xoá | ✅ Edge |
| Bấm «Ván mới» | Ghi xong ô tự lưu rồi mới nạp lại trang | ✅ bấm tay |
| Bấm «Tải» khi ngăn menu còn đang trượt | Không nhận bấm (trước: có thể trúng «Lưu», đè mất ô) | ✅ dừng hoạt ảnh ở 6 thời điểm |
| `?hat=`, `?bot=`, iframe `?dol=` | Không đụng ô thật; hạt và dol chỉ ở RAM, bot tự dọn | ✅ khung app |
| Chrome trên Android, Firefox, Safari | Như trên | ⬜ |

**Biết trước:** tự lưu ghi nền; đóng trang đúng lúc đang ghi thì còn bản tự lưu của tháng trước.

## Lỗi tìm ra khi test lưu nạp (2026-12-22, đã sửa)
- Bạc chìm cộng dồn (`GV.chim`) nằm ngoài S nên không vào bản lưu; quỹ việc công (`nv_canh`) lấy phần tăng của nó → sau khi tải, quỹ lệch, ván tải khác ván chạy thẳng. Sửa: `GV.chim` đọc / ghi `S.gv_chim` (`he/gia_vat.js`); bản lưu cũ thì quỹ lấy mốc mới (`he/nv_canh.js`).
- Tải ô giữa ván giữ nguyên phần DATA thêm lúc chạy sau lúc lưu (khu ẩn mở sau đó vẫn hiện trên bản đồ, đường vẫn đi được; địa điểm bí cảnh). Sửa: `luu.js` giữ bản DATA lúc nạp trang và cắt về đó trước khi tải (`LUU.veGoc`).

## Ca đang không đạt (chạy toàn bộ 105 ca ngày 2026-12-29)

Chạy tất cả: mỗi ca `node tools/test/ca.js <tên>` **không tham số** (đợt đầu 2026-12-29 truyền `"?dd=1" 0` nên các ca tắt cờ hỏng oan): 73 đạt, 32 không; 32 ca này hỏng y hệt trên bản mã `dd259e0b` (trước màn 3D và đất riêng).
Đã xử: `dot65` (ca cũ cấp thiếu nguyên liệu), `batbien` (bạc người chết chuyển đi là đúng), `dot17` (bạc NPC âm, lỗi thật, đã sửa), `dot34`, `dot34b` (nạp lại ra khác, lỗi thật, đã sửa). `luu3_moi` cần tham số file, không phải lỗi.

| Nhóm | Ca | Ghi chú |
|---|---|---|
| Ca «tắt cờ» (`…tat`) | dot36tat, dot38tat, dot50tat, dot62tat, dot63tat, dot64tat, dot65tat, dot69tat, dot610tat, dot611tat | Đã xử (2026-12-29). Phần lớn do lệnh chạy: truyền `"?dd=1"` đè mất cờ tắt mặc định của ca. **Chạy ca `…tat` không tham số**: `node tools/test/ca.js dot36tat`. Riêng dot610tat: ca cũ (nút sàn đấu giá gộp phải còn) và lỗi thật nhỏ (`?pb=0` + bản lưu còn món chờ nhận thì bấm «Nhận» ném lỗi), đã sửa |
| Kiểm mã tĩnh | dot04 | Hai file cùng dùng một `data-*`, mỗi file chỉ bắt trong khung của mình; có vẻ cảnh báo giả, chưa xác minh từng cặp |
| Chưa phân loại | dot12, dot13, dot14, dot15, dot16, dot23, dot31, dot33, dot38, dot44b, dot44e0, dot45, dot67, dot610, mau189 | Chưa đọc. |
