"""Sinh the_gioi/01-boi-canh.md (bối cảnh sạch) từ the_gioi/du_lieu/*.json + đoạn văn viết tay. Chạy sau t131, t132."""
import json, collections
G = r'D:\Code\Game\the_gioi'; D = G + r'\du_lieu'
J = lambda n: json.load(open(f'{D}\\{n}.json', encoding='utf-8'))
cg, qg, ct, th, vd, vh, tl = J('canh_gioi'), J('quoc_gia'), J('chung_toc'), J('hung_thu'), J('vung_dem_cam_dia'), J('van_hoa'), J('the_luc')
cut = lambda s, n=110: (s[:n] + '…') if len(s) > n else s
L = ['# Bối cảnh game — bản sạch (2026-11-19)', '', '> Hợp nhất từ 4 file xlsx trong `co_che_ban_do/` sau khi gộp trùng lặp, thống nhất hệ cảnh giới, rà tên. Mọi con số là **tham khảo, phải test** (dữ liệu ở `du_lieu/*.json` đều có cờ `so_lieu_tham_khao`). Bản đồ chưa phân bố: làm sau khi duyệt phần thế lực.', '',
     '## 1. Tiền đề', '',
     '- **Tiền truyện của game tu tiên.** Cơ chế vẫn là võ hiệp (19 nấc); đỉnh cao phàm nhân là *Võ Đạo Cực Cảnh (Phá Toái Hư Không)*. Tu Chân giới thao túng và nuôi nhốt phàm giới; khi tin này lan ra là lúc người chơi bắt đầu (đại kiếp). Xem `15-dai-cuc-dai-kiep.md`.',
     '- **Mô phỏng nhân sinh:** người chơi sống từng ngày (ngủ nghỉ, làm việc, luyện công), có thể **trả Bạc để chạy mô phỏng tương lai** (nhìn trước hệ quả rồi chọn). Bạc vừa là tiền vừa là "năng lượng tiên tri" -> nền kinh tế quyết định độ khó.',
     '- **Yêu thú không hóa hình:** là dị biến huyết nhục của thú thường; không có yêu tộc hình người. (Chủng tộc có tai, sừng, vây… là *chủng tộc người*, không phải yêu thú.)',
     '- **Sức mạnh không tuyến tính:** kỹ thuật, khắc chế, mưu lược, tâm pháp thượng thừa có thể thắng chênh lệch cảnh giới; nhưng quân đội đông vẫn giết được Tông Sư. Không có "siêu nhân vô địch".',
     '- **Thế giới đa cực:** 7 quốc gia cân bằng nhau, mỗi nước 3–4 Đại Tông Sư; không nước nào nuốt được nước khác.', '',
     '## 2. Hệ cảnh giới (7 đại / 19 nấc) — chốt dùng', '', '| Nấc | Đại cảnh giới | Tiểu cảnh giới | Hệ số cơ bản* | Tỷ lệ chấp* |', '|---|---|---|---|---|']
for c in cg: L.append(f"| {c['nac']} | {c['dai_canh_gioi']} | {c['tieu_canh_gioi']} | {c['he_so_co_ban']} | {cut(c['ty_le_chap'], 70)} |")
L += ['', '*tham khảo. Cơ chế mở khoá theo đại cảnh giới (thanh trạng thái, chỉ số, ô trang bị, công pháp - tâm pháp): `du_lieu/dai_canh_gioi.json` và `du_lieu/co_che_mo_khoa_chi_tiet.json`.', '',
      '**Hệ quả với game đang có:** game MVP dùng 14 cảnh giới kiểu phẩm × 3 kỳ (Dân thường … Tiên thiên). Khi chuyển sang 19 nấc phải viết bảng ánh xạ và đổi `engine.js` (xem `04-so-lieu-can-test.md`, mục "Việc kỹ thuật").', '',
      '## 3. Chủng tộc (5) và cộng đồng văn hoá', '', '| Chủng tộc | Dân số | Thiên phú | Hạn chế |', '|---|---|---|---|']
for c in ct: L.append(f"| **{c['ten']}** | {c['ty_le_dan_so']} | {cut(c['chi_so'], 90)} | {cut(c['nhuoc_diem'], 90)} |")
L += ['', 'Các cộng đồng người (cùng chủng tộc nhưng khác văn hoá — trục `culture` cho trang phục sau này):', '', *[f"- **{v['ten']}** — {v['chung_toc']}" + (f" ({v['ghi_chu']})" if v.get('ghi_chu') else '') for v in vh], '', '## 4. Bảy quốc gia', '', '| Quốc gia | Kinh đô | Dân số | Thể chế |', '|---|---|---|---|']
for q in qg: L.append(f"| **{q['ten']}** | {q['kinh_do']} | {cut(q['dan_so'], 45)} | {cut(q['the_che'], 130)} |")
L += ['', 'Chi tiết văn hoá - võ học - cân bằng cao tầng - biên giới từng nước: `du_lieu/quoc_gia.json`. Quan hệ 7×7: thù địch Đại Dực–Thiết Lân (Khuyết Môn), giao thương Đại Dực–Vân Thủy–Sa Đà (Con Đường Tơ Lụa), căng thẳng Vân Thủy–Phù Hải (hải lộ), Tuyết Sơn trung lập thần quyền, Vạn Diệp khép kín sau chướng khí.', '',
      '## 5. Thế lực (phân cấp 5 tầng)', '', 'Đã phân tích riêng ở `02-the-luc-phan-cap.md` và `02a-phan-tich-quan-he.md`. Tóm tắt:', '']
cnt = collections.Counter(d['tang'] for d in tl)
T = {'C0': 'Cơ quan thể chế', 'C1': 'Đại tổ chức xuyên quốc', 'C2': 'Đại môn phái / đại thế lực quốc gia', 'C3': 'Thế gia & môn phái bậc trung', 'C4': 'Thế lực địa phương'}
for t in T: L.append(f'- **{t} — {T[t]}:** {cnt[t]}')
L += ['', f'Tổng {len(tl)} (từ 94 mục gốc trong 5 danh sách chồng chéo; 11 mục gộp, 5 mục tạo thêm từ nút bản đồ, 6 cơ quan thể chế bổ sung cho đủ 7 nước). Thế lực nhận nhiều thù hận nhất: *Thiên Ngoại Lâu* (sát thủ), *Cửu Châu Thương Minh* (tiền), *Trấn Hải Bát Phương Tiêu Cục*.', '',
      '## 6. Sáu vùng đệm / cấm địa', '', '| Mã | Tên | Vị trí | Cảnh giới khuyến nghị |', '|---|---|---|---|', *[f"| {v['ma']} | {v['ten']} | {cut(v['vi_tri'], 70)} | {cut(v['canh_gioi_khuyen_nghi'], 50)} |" for v in vd], '',
      '## 7. Hung thú (18 loài, 7 bậc)', '', '| Bậc | Loài | Họ | Cảnh giới tương đương |', '|---|---|---|---|', *[f"| {t['bac']} | **{t['ten']}** | {t['ho']} | {cut(t.get('canh_gioi_tuong_duong', ''), 60)} |" for t in sorted(th, key=lambda x: (x['bac'], x['ten']))], '',
      '(Bậc 0 dã thú thường và bậc 6 Thái Cổ Dị Chủng chưa có loài cụ thể.)', '',
      '## 8. Nút bản đồ', '', 'Tài liệu gốc có 39 nút ngang hàng (4 loại: thành trì, thế gia, sơn môn, căn cứ ngầm/hoang dã). **Chưa phân bố**; lỗi cần sửa khi làm: quốc gia Vạn Diệp (5 nút) không nối vào phần còn lại, 7 kết nối chỉ ghi một chiều, chỉ 5 nút có toạ độ. Gợi ý nút ↔ thế lực nhà ở `02-the-luc-phan-cap.md` (cuối file). Dữ liệu: `du_lieu/nut_ban_do_goc_chua_phan_bo.json`.', '',
      '## 9. Thù hận, truy sát, độ khó', '',
      '- Tài liệu có **6 cấp thù hận** (Nghi ngờ → Đối địch → Huyết cừu → Lệnh nã giang hồ → Tuyệt sát → Diệt môn), lực lượng truy sát tăng theo quy mô thế lực, và chi phí mô phỏng tăng theo cấp. Ở cấp cao thế giới trở nên rất khắc nghiệt.',
      '- **Quyết định thiết kế (theo người chơi):** game *chủ ý* áp lực; **không bắt buộc luôn có lối thoát**. Độ khó đến từ **xuất thân + tuỳ chọn độ khó** điều chỉnh các hệ số: tần suất tập kích, sức mạnh đội truy sát, chi phí mô phỏng, tốc độ hồi tin, mức mất khi chết. Đề xuất giữ nguyên tắc *công bằng*: nguy hiểm luôn có dấu hiệu báo trước hoặc có cách đối phó (dù tốn kém), để cái chết giống hậu quả chứ không phải ngẫu nhiên. Các hệ số nên đặt thành một bảng "hồ sơ độ khó" (xem `04-so-lieu-can-test.md`).',
      '- Game dài không phải điều xấu; nhịp tăng cảnh giới và độ dài ván chỉ chốt sau khi chơi thử.', '',
      '## 10. Mạch căng thẳng có sẵn (nguồn sự kiện)', '',
      '1. **Khuyết Môn:** Đại Dực ↔ Thiết Lân, chiến sự mùa đông, Thiên Lang Minh nam hạ khi thảo nguyên cạn lương.',
      '2. **Con Đường Tơ Lụa:** Sa Đà ↔ Vân Thủy; Sa Sa Lục Đạo Khái Phỉ chặn đường, Cửu Châu Thương Minh bảo vệ vốn.',
      '3. **Hải lộ Đông:** Vân Thủy ↔ Phù Hải; Thất Tinh Hải Minh cướp, Huyền Phủ thống nhất đảo, Trấn Hải Tiêu Cục vận tải.',
      '4. **Nội cục Đại Dực:** Thái tử – Vương gia – hoạn quan; Huyền Ảnh Vệ thanh trừng giang hồ; Càn Khôn Đạo Minh (chính đạo) đối đầu Hắc Thiên Ma Giáo và Thiên Ngoại Lâu.',
      '5. **Vạn Diệp khép kín:** chướng khí che chở, nhưng nội bộ chia phe bài ngoại / thân ngoại; Cổ Thần Minh giữ độc đạo.',
      '6. **Tuyết Sơn trung lập:** Vạn Phật Tự và Băng Phách Cung chỉ xuất thế khi "đại kiếp".',
      '7. **Tiền:** Cửu Châu Thương Minh (khóa tài chính 7 nước) đối đầu Thất Tinh Hải Minh (hải lộ); Thiên Nhĩ Các bán tin cho cả hai.', '']
open(G + r'\01-boi-canh.md', 'w', encoding='utf-8').write('\n'.join(L) + '\n'); print('01-boi-canh.md', len(L), 'dòng')
