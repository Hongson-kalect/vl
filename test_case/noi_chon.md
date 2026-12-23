# Test case: nơi chốn, cờ, hành động (`165`, `159`)

## 1.1 — Bộ cờ + dọn hành động chết (2026-12-23)
Code: `demo/he/co_dich.js` (từ vựng + bộ dịch, dùng chung với `tools/he/x03`), `demo/he/co.js` (tính cờ), `tools/he/x03`, `x05`, `demo/ui/noi_canh.js`.
Chạy: `node tools/test/ca.js dot11 '?dd=1' 0` (thêm `BANG=1` để in bảng cờ). Trong console game: `CO.bang(S.node)`, `CO.xet('yen && !tung_tung')`.

| Làm gì | Mong đợi | Đã kiểm |
|---|---|---|
| Dịch biểu thức (ưu tiên, ngoặc, số, pha sự kiện) | Đúng giá trị; viết sai hoặc cờ lạ thì báo lỗi | ✅ ca `dot11` |
| Tính cờ mọi nút hai lần | Không đổi thế giới, ra y hệt | ✅ |
| So cờ với số thật (an ninh, địa hình, mùa) | Khớp ở mọi nơi có dân, bản thử và bản đầy đủ | ✅ |
| Hạ an ninh, rút cạn kho lương, khôi phục thế giới | Cờ đổi theo, khôi phục thì về theo | ✅ |
| Cờ của hệ chưa làm (chính sách, sự kiện, tình hình nơi) | Tắt, bật khi hệ đó đăng ký bằng `CO.nguon` | ✅ |
| Vào từng nơi, từng tab nội cảnh | Không còn nút «Chưa có tác dụng» | ✅ ca + bấm giao diện |
| Nút mới nối: mua dược / khoáng, bán nguyên liệu, bảng nhiệm vụ, hái thuốc, thu nguyên liệu | Bấm chạy, không lỗi JS | ✅ bấm giao diện |
| Biểu thức cờ sai trong JSON | x03 báo lỗi lúc xuất | ✅ hàm báo lỗi đã test; từ 1.2 đã có hành động dùng khuôn này |
| Người dùng chơi thử | | ⬜ |

### Bảng 19 nơi bản thử (đầu ván, làng 0, người ngoài)
| Nơi | An ninh / phồn thịnh | Cờ đang bật | Số nơi | Số việc | Nơi trống |
|---|---|---|---|---|---|
| Dực Kinh Hoàng Thành | 80 / 84 | `yen giau do_thi dong_bang song xuan` | 33 | 64 | 8 |
| Hạc Dương Cổ Thành | 72 / 78 | `yen giau do_thi dong_bang nui ho xuan` | 22 | 65 | 3 |
| Lạc Nhạn Trấn | 88 / 91 | `yen giau do_thi dong_bang song xuan` | 25 | 52 | 7 |
| Hạc Tuyền Trấn | 80 / 84 | `yen giau dong_bang nui duong_lon suoi_nong xuan` | 16 | 55 | 1 |
| Phong Bình Trấn | 85 / 88 | `yen giau dong_bang hoang_mac song duong_lon xuan` | 20 | 52 | 3 |
| Kim Đài Trấn | 80 / 84 | `yen giau dong_bang duong_lon mo xuan` | 14 | 36 | 3 |
| Cúc Khẩu Trấn | 85 / 88 | `yen giau dong_bang song duong_lon xuan` | 14 | 41 | 3 |
| Nhạn Đài Thôn | 94 / 95 | `yen giau dong_bang rung ho xuan` | 11 | 48 | 0 |
| Hạnh Lộ Trang | 83 / 86 | `yen giau dong_bang rung dam xuan` | 11 | 41 | 1 |
| Thanh Lý Xóm | 85 / 88 | `yen giau dong_bang rung song dia_hoa xuan` | 9 | 31 | 0 |
| Nguyệt Lý Thôn | 83 / 87 | `yen giau dong_bang rung song xuan` | 10 | 35 | 1 |
| Hạo Nhạc Kiếm Phái | 79 / 83 | `yen giau rung nui xuan tac` | 27 | 39 | 7 |
| Thiền Sơn Tự | 73 / 79 | `yen giau rung nui han_dam xuan` | 23 | 40 | 6 |
| Thạch Hành Sơn Mặc Lũy | 75 / 80 | `yen giau rung nui mo xuan tac` | 16 | 24 | 6 |
| Tùng Trung Sơn Môn | 77 / 82 | `yen giau rung nui mo thac xuan` | 16 | 26 | 6 |
| Hà Bình Lò Đúc Thẩm Gia | 70 / 76 | `yen giau do_thi dong_bang hoang_mac song dia_hoa xuan` | 14 | 30 | 5 |
| Vô Ảnh Các (Hắc Thị) | 40 / 52 | `bat_on dong_bang rung nui hang hoang_mac xuan` | 10 | 14 | 4 |
| Hắc Phong Trại | 60 / 68 | `giau rung nui hang xuan` | 11 | 16 | 4 |
| Khuyết Môn Tử Vong Cốc | 52 / 62 | `rung nui hang hoang_mac xuan tac` | 17 | 28 | 0 |

### Hạn chế đã biết
- `yen` bật ở 16 / 19 nơi, `giau` ở 17–18 / 19, gần như không đổi sau 2 năm: các cờ này chưa làm nơi này khác nơi kia. Ngưỡng ở `CO.CF` là số tạm (an ninh theo `165`), chỉnh sau khi có chính sách (1.5).
- 68 / 361 nơi trống với người ngoài. Người trong môn vào thì cả 68 chỉ có thêm nút chung «Việc trong môn», không nơi nào có việc riêng → 1.2 phải lấp đủ 68.
- Chưa có nguồn, luôn tắt: `phi_hoanh`, `phien_cho`, `le_hoi`, `thu_hoan`, `dich`, `chien_gan`, cờ chính sách, sự kiện, nơi, và `co_danh` / `biet_noi:` / `quen:` / `manh_moi:` (bước làm ghi trong `CO.TU`).

## 1.2 — Hành động theo dữ liệu, lấp nơi trống (2026-12-23)
Code: `demo/he/hd_co.js` (bộ chạy), `the_gioi/du_lieu/hanh_dong_dia_diem.json` (bản ghi; sửa rồi chạy `tools/he/x03_kiem_hanh_dong_dia_diem.js`), `demo/he/che_tac.js` (binh khí), `demo/he/bi_tich.js`, `tools/he/x05` (chỗ cất sách), `demo/ui/canh.js`.
Chạy: `node tools/test/ca.js dot12 '?dd=1' 0`. Trong console: `HDC.dem`, `HDC.tt.con(S.node)`.

| Làm gì | Mong đợi | Đã kiểm |
|---|---|---|
| Vào từng nơi, người ngoài, cả hai bản | Nơi nào cũng có việc ngoài «Việc trong môn» | ✅ ca `dot12`: 0 / 361 và 0 / 2.613 (không tính tầng trong bí cảnh, chỉ hiện khi đang ở trong) |
| Cổng, tường thành, bến: «Qua cổng, chọn đường đi» | Bảng đường: loại, km, phí, đường tắc bị khoá; đang bị truy nã thì tên việc đổi | ✅ ca |
| Trận truyền tống | Tới nơi, mất phí và một suất (tạm 6 / tháng / trận), hết suất hoặc thiếu tiền thì khoá có lý do; người trong môn trả cống hiến; nơi tới vẫn gác cổng như thường | ✅ ca + bấm giao diện |
| NPC đi xa gặp trận | So công đi đường với phí rồi tự chọn; dùng chung suất với người chơi | ✅ ca; đo 24 tháng bản thử: 329 lượt / 618 chuyến |
| Đưa thiếp bái kiến (sơn môn, điện, phủ, trang viên, hang ổ…) | Người đứng đầu tự cân nhắc theo hảo cảm, thù, vai vế, lễ vật; không tiếp thì trả lễ và nói lý do | ✅ ca + bấm giao diện |
| Kho của thế lực | Nộp nguyên liệu lấy cống hiến, đổi cống hiến lấy nguyên liệu; điểm lẻ cộng dồn; nộp lẻ hay nộp rồi lĩnh lại đều không có lời | ✅ ca + bấm giao diện |
| Nhà dân | Thăm, giúp việc, xin ngủ nhờ: mỗi nhà mỗi tháng một lần; người có chức vụ không ở đây | ✅ ca + bấm «Thăm» |
| Nhà lao, chiếu ngục | Kể đúng người đang bị giam | ✅ ca |
| Văn phòng thế lực, là người trong môn | Có tab «Tàng thư» (hoặc tên tương tự), thấy sách bản môn | ✅ ca: 37 / 37 môn bản thử, 98 / 98 bản đầy đủ |
| Tiệm rèn: «Mua binh khí» | Dải 1–2 màu trắng, trừ đúng giá, vào túi; thiếu bạc thì không bán | ✅ ca + bấm giao diện |
| Nơi có hơn 8 việc | Hiện 7 việc ưu tiên cao + «Việc khác (n)» | ✅ bấm giao diện |
| Phố chính 19 nơi bản thử: «Hỏi chuyện nơi này» | Nghề, đặc sản, thứ thiếu, chuyện trong vùng (theo `163` §3) | ✅ bấm giao diện |
| Bot 60 ngày `?dd=1` | Không lỗi JS | ✅ 0 lỗi |
| Người dùng chơi thử | | ⬜ |

### Hạn chế đã biết
- Số tạm: suất và phí truyền tống, hảo cảm khi thăm / bái kiến, tỉ lệ cống hiến khi nộp kho (`HDC.CF`).
- Nhân vật nấc 1 ở bản thử chỉ mua được binh khí ở Nhạn Đài Thôn, Hạnh Lộ Trang; tiệm ở trấn, thành đòi cảnh giới cao hơn (luật cửa hàng có từ trước).
- Hành động cũ: phần khai báo đã ở dữ liệu, phần kết quả vẫn là hàm trong mã.
- «Lệ ở đây» trong bản sắc có dữ liệu nhưng chưa hiện vì chưa hệ nào thi hành (1.5).

## 1.4 — Hành động theo tình hình (2026-12-23)
Code: `demo/he/tinh_hinh.js` (nguồn cờ, kết quả, NPC, số tạm `THI.CF`), bản ghi ở `the_gioi/du_lieu/hanh_dong_dia_diem.json`, chữ khoá `thi.*` ở `loi/vi/khung.json`, dấu «mới» ở `demo/ui/canh.js`. Tắt: `?thi=0`.
Chạy: `node tools/test/ca.js dot14 '?dd=1' 0`. Trong console: `THI.dem` (đếm), `THI.tom(S.node)` (tình hình). Ép loạn: `DS.tao()[S.node].an=10;CO.quen();render()`.

| Làm gì | Mong đợi | Đã kiểm |
|---|---|---|
| Cùng một nơi, an ninh 80 rồi 10 | Phố chính có thêm dẹp loạn, hôi của, lánh nạn; quán đóng cửa; danh sách của NPC cũng đổi | ✅ ca + bấm giao diện |
| Quán hết phòng | Nút nghỉ trọ biến mất, thay bằng giành phòng (gấp đôi) / chuồng ngựa (rẻ, có thể mất đồ) / ngủ nhờ người quen | ✅ ca; giao diện: đã thấy nút, chưa bấm tới bảng |
| NPC gặp quán hết phòng | Tự cân nhắc giành phòng, chuồng ngựa, ngủ ngoài | ✅ ca |
| Phiên chợ (mỗi nơi 3 tháng một lần) | Bày sạp bán giá 90%, hàng phương xa lấy thật từ kho nơi khác, nghe khách kể tình hình hai nơi | ✅ ca (nghe khách: chỉ kiểm có hiện) |
| Hội (mỗi nơi một lần một năm, mùa theo nghề) | Đi hội: tốn bạc, thân thêm với người gặp | ✅ ca |
| Chợ dưới 3 loại hàng | Đặt hàng trả trước, 1–2 tháng sau tới lấy, hàng rời kho nơi khác | ✅ ca |
| Dẹp loạn, bảo kê | Thắng trận mới có công; tiền từ ngân khố chủ nơi / quỹ chợ; dẹp loạn làm nơi đó yên hơn | ✅ ca |
| Hôi của | Được bạc, nơi đó loạn thêm, có thể bị nhận mặt (thù +5) | ✅ ca + bấm giao diện |
| Vùng đói: phát chẩn | Người đói có tiền cơm tháng này | ✅ ca |
| Đang bị truy nã: cải trang | Có thẻ ẩn thân nên lẻn qua cổng được | ✅ ca (chưa thử đi qua cổng) |
| Suối nóng, mua quặng tận mỏ, phu mỏ, đãi cát | Chỉ có ở nơi có địa hình đó | ✅ ca; ◐ mua quặng chưa kiểm riêng |
| Tháng sau nơi cũ có việc mới | Nhãn «mới» trước tên việc; lần đầu tới thì không có nhãn | ✅ ca + bấm giao diện |
| Một nửa số nơi loạn 4 tháng | NPC có người hôi của, dẹp loạn, lánh đi, bảo kê; không ai âm bạc | ✅ ca |
| Bot 60 ngày `?dd=1` | Không lỗi JS | ✅ 0 lỗi |
| Người dùng chơi thử | | ⬜ |

### Hạn chế đã biết
- **Loạn và đói kém gần như chưa tự xảy ra.** Đo 36 tháng bản thử: loạn 0, đói kém 0, bất ổn 1% số nút-tháng. Phải chờ chính sách (1.5) và giao tranh (`154` E3). Muốn thử thì ép như trên.
- Đặc tả ghi phiên chợ «mỗi tháng một lần», nhưng một lượt của game là một tháng nên sẽ luôn có phiên. Tạm để 3 tháng một phiên.
- «Bán lương giá cao» lúc đói và quán đóng cửa vì chủ vắng / chết chưa làm (cái sau thuộc 1.7).
- Nhân vật mới vào ván gần như chắc thua khi dẹp loạn, bảo kê (thắng ~5%); đo 3 làng thì sau 6 tháng tự luyện thắng ~75%. Nút chưa báo trước sức mình.
- Mọi số trong `THI.CF` là số tạm.
- Đã sửa lỗi có sẵn (lộ ra khi làm 1.4): khu ẩn mở giữa ván không có trạng thái an ninh, và ván tải lại tính an ninh ở đó khác ván chơi liền (`dan_so.js` nhớ khoảng cách từ trước khi khu mở). Ca `luu3`.

## 1.5 — Chính sách nơi chốn, phe, thẻ «Nơi này» (2026-12-23)
Code: `demo/he/chinh_sach.js` (`CSN`), dữ liệu 19 nơi `the_gioi/du_lieu/chinh_sach.json`. Chỉ chạy ở `?dd=1`; tắt bằng `?dd=1&cs=0`.
Chạy: `node tools/test/ca.js dot15 '?dd=1' 0`. Thử nhanh trong console: `CSN.tao(S.node).v.cua = 95`, `CSN.the(S.node)`.

| Làm gì | Mong đợi | Đã kiểm |
|---|---|---|
| «Hành động ở đây» → «Nơi này» | Người đứng đầu, thuế, trị an, cửa, luật đánh nhau, phe, nghề; chỉ có chữ | ✅ ca + bấm giao diện (Nhạn Đài) |
| So các nơi | 19 nơi đủ 7 thanh, 2–4 phe; không hai nơi kề nhau giống hệt | ✅ ca |
| Mua hàng, qua cổng ở nơi thuế nặng / nhẹ | Giá chợ ±12%; phí cổng, phí đường, thu của thế lực ×0,5–1,5 | ✅ giá, thu ngân khố ở ca; ◐ phí cổng, phí đường chưa có mục riêng |
| Tới nơi cửa bỏ ngỏ / có kiểm / gắt / đóng | Vào thẳng / khai báo lần đầu / 3 tháng không tới thì khai lại, thù nhỏ cũng chặn / người lạ phải nhờ bảo lãnh, hối lộ, lẻn | ✅ ca; ◐ bảng cổng khi cửa đóng chưa bấm trên giao diện |
| Nói chuyện với NPC rồi chọn đấu | Cấm: phạt nặng, thù +3; hạn chế: phạt nhẹ; có chừng: không phạt; mặc kệ: nơi đó không để bụng | ✅ ca |
| Nơi chưa tới | Chưa biết lệ; nghe khách kể thì hiện «nghe từ N tháng trước», tin có thể cũ | ✅ ca |
| NPC lạ gặp cửa đóng | Tự cân nhắc hối lộ, lẻn, quay lại | ✅ ca |
| Qua nhiều quý | Mỗi thanh đi tối đa 10 / quý; đổi người đứng đầu hoặc loạn thì tối đa 25 | ✅ ca |
| Kẻ tham tàn / người nhân từ đứng đầu cùng một nơi | Thuế đích khác nhau (50 / 25) | ✅ ca |
| Chạy 10 năm, 2 làng | Có nơi đổi chính sách, có phe bất mãn | ✅ 36–52 lần sang khoảng khác; 41–88 lượt phe-tháng bất mãn |
| Kinh tế NPC, 36 tháng × 2 làng, bật / tắt | Không vỡ | ✅ bạc giữa 202–219 / 198–224; nấc 5,6 / 5,9; chết 54–60 / 48 |
| Bot 60 ngày `?dd=1` | Không lỗi JS | ✅ 0 lỗi |
| Người dùng chơi thử | | ⬜ |

### Hạn chế đã biết
- Hàng, đối nội, đối ngoại mới có giá trị ban đầu, chưa ai đổi và chưa tác dụng (`164` P3). Bất mãn chưa sinh sự kiện (P4).
- Sau 10 năm thuế các nơi dồn về 15–60, không nơi nào còn «nặng»; trị an cũng gần giữa hơn lúc đầu. Khác biệt vẫn còn nhưng nhạt đi. Số tạm, để lúc cân bằng.
- An ninh vẫn cao, loạn vẫn hiếm: chính sách chỉ đổi khoảng ±10 điểm.
- NPC đứng đầu một thế lực giữ hai nơi thì là người đứng đầu cả hai (Khất Hành Bang: Lạc Nhạn và Vô Ảnh Các).
- Luật đánh nhau với người chơi mới tính ở nút «đấu» khi nói chuyện; đánh nhau từ sự kiện, truy sát chưa tính.

## 1.6 — Hành động theo chính sách, nhà lao (2026-12-23)
Code: `demo/he/lao_cs.js` (`LAO`), 6 bản ghi trong `the_gioi/du_lieu/hanh_dong_dia_diem.json`. Tắt: `?lao=0`. Phần chính sách chỉ có ở `?dd=1`; nhà lao có ở cả hai bản.
Chạy: `node tools/test/ca.js dot16 '?dd=1' 0`, `node tools/test/ca.js dot16 '' 3`. Thử nhanh trong console: `CSN.tao(S.node).v.thue = 80`, `LAO.tu(S.node)`, `LAO.noi(S.node)`.

| Làm gì | Mong đợi | Đã kiểm |
|---|---|---|
| Đổi thanh thuế, cửa của cùng một nơi từ 30 lên 80 | Hiện thêm «Buôn lậu ngoài cổng», «Xin giấy thông hành», «Cải trang» | ✅ ca |
| Buôn lậu | Bán đồ dư giá cao hơn chợ; bị tóm thì mất hàng, phạt, thù +3 (che mặt thì không thù); trị an càng nghiêm càng dễ bị tóm (8% → 32%); túi rỗng thì khoá | ✅ ca |
| Xin giấy thông hành ở cổng | 12 tháng khỏi khai báo ở mọi cổng cùng chủ, cửa đóng cũng vào được; đang bị thù hoặc truy nã thì không được cấp, có giấy vẫn bị chặn | ✅ ca |
| Tới nơi cửa đóng khi không có giấy | Bảng cổng: nhờ bảo lãnh, hối lộ, lẻn, tấn công, chờ, quay về | ✅ bấm giao diện (Hạc Dương); mới xem bảng, chưa bấm từng lựa chọn |
| Phố chính, có phe bất mãn → «Kiến nghị cùng dân» | Ghi rõ phe bất mãn vì đâu; người đứng đầu để ý phe đó hơn trong 3 tháng; người hiền có thiện cảm, kẻ ác thì ghét; phải quen một người ở đây | ✅ ca |
| Nói chuyện với NPC, xem nút «Ra tay» | Ghi luật đánh nhau của nơi này | ✅ ca + giao diện |
| Nơi có người bị giam | «Thăm tù», «Chuộc người», «Cướp ngục» hiện ở một chỗ (nha môn, nhà lao, nhà trưởng thôn, đường chấp pháp…); không giam ai thì không hiện | ✅ ca + bấm giao diện (nha môn Hạc Dương) |
| Mở bảng nhà lao rồi đóng | Không tốn tinh lực; chọn một người mới tốn | ✅ ca |
| Thăm / chuộc | Mỗi người một lần một tháng, hảo cảm +4 / trả 3 tháng lương của người đó, được thả ngay, hảo cảm +15 | ✅ ca |
| Cướp ngục | Bảng báo trước ai canh, nấc mấy. Thắng: người đó được thả, chủ nơi thù +15 (che mặt thì không). Thua: bị giam | ✅ ca |
| NPC | Thăm bạn thân bị giam, kiến nghị, mua giấy ở cổng gắt, buôn lậu, cướp ngục khi không đủ tiền chuộc; đều tự cân nhắc | ✅ ca |
| Mỗi tháng tốn thêm bao lâu | Không tăng: 229 ms khi bật, 230–235 ms khi tắt (36 tháng, làng 0) | ✅ đo 2 lần |
| Người dùng chơi thử | | ⬜ |

### Hạn chế đã biết
- 48 tháng × 2 làng: NPC thăm tù 147–182 lần, mua giấy 15–41, kiến nghị 6, **buôn lậu và cướp ngục 0**. Buôn lậu cần nơi thuế từ 60 (sau năm đầu chỉ còn 0–1 nơi) và có đồ dư; cướp ngục cần bạn rất thân bị giam mà không đủ tiền chuộc. Điều kiện hiếm; hai việc này chỉ mới kiểm bằng cảnh dựng sẵn.
- Người vượt ngục chưa bị truy lại: chưa có hồ sơ án.
- Chưa làm, vì thiếu nền: mua hàng cấm, thư hoà giải, vượt cấm vận, đổi chủ (chờ `164` P3); tòng quân, buôn lương (`154` E3). Ủng hộ người tranh ghế, đưa dân bỏ đi: xong ở bước 3.2 (`the_gioi.md`).
- Mọi số trong `LAO.CF` là số tạm.

## 1.7 — Cấp nơi, xuống cấp, đóng cửa, sổ nơi (2026-12-23)
Code: `demo/he/cap_noi.js` (`ND`), khuôn và số theo cấp ở `the_gioi/du_lieu/cap_noi.json`. Chỉ chạy ở `?dd=1`; tắt bằng `?dd=1&nd=0`.
Chạy: `node tools/test/ca.js dot17 '?dd=1' 0`. Thử nhanh trong console: `ND.tao(S.node).quan_tro.c = 0` (đóng) hoặc `= 3` (danh tiếng), `ND.pha(S.node,'quan_tro')`, `ND.dong1('quan_tro')`.

| Làm gì | Mong đợi | Đã kiểm |
|---|---|---|
| Vào một nơi, mở «Hành động ở đây» | Dòng đầu: sơ sài / khá / danh tiếng / đóng cửa, chủ là ai, chuyện gần nhất | ✅ ca + giao diện (quán trọ Hạc Dương) |
| «Chuyện cũ của nơi này» (khi có từ 2 việc) | Tối đa 5 việc, mới nhất trước, ghi mấy tháng / năm trước | ✅ ca + giao diện |
| Đi xa rồi quay lại | Nhật ký kể tối đa 4 nơi đã đổi từ lần trước; không đổi thì không kể | ✅ ca; ⬜ chưa nhìn trên giao diện |
| Quán trọ sơ sài / khá / danh tiếng | Số phòng và giá phòng tăng dần; danh tiếng có thêm «Thuê phòng thượng» và luôn có người kể chuyện | ✅ ca |
| Thuê phòng thượng | Giá gấp 3 phòng thường, sang tháng, khí huyết đầy, biết tình hình hai nơi khác | ✅ ca |
| Quán đóng cửa | Mọi việc khác bị khoá, ghi «Nơi này đang đóng cửa»; ngủ được ngoài hiên hoặc nhờ nhà người quen; NPC không thuê phòng ở đó | ✅ ca + giao diện |
| Chợ theo cấp | Thu mua ×0,95 / 1 / 1,05; phiên chợ ít hoặc nhiều hàng lạ hơn 2 món | ✅ giá ở ca; ◐ hàng phiên chợ chưa có mục riêng |
| Y quán đóng cửa | NPC bị thương tìm y quán khác | ✅ ca |
| Việc thuê theo cấp | Sơ sài bớt 1 suất, danh tiếng thêm 1 suất, đóng cửa không thuê ai | ✅ ca |
| Chủ thôi trả phí 6 tháng | Tụt một cấp, ghi sổ; nơi thiết yếu (chợ, cổng, nha môn, kho, nội cảnh, ruộng) không dưới sơ sài | ✅ ca |
| Chủ có quỹ | Mỗi quý tự cân nhắc nâng nơi hay thôi trả phí; mỗi nơi nhiều nhất một cấp mỗi năm; hết quỹ thì không nâng | ✅ ca |
| Người trông chết hoặc đi hẳn 2 tháng | Người cùng thế lực thay; không có ai thì đóng cửa, 3 tháng sau mướn người ngoài | ✅ ca |
| Nút đổi chủ, hoặc loạn | Một nơi bị phá, tụt ngay một cấp; cờ `bi_chiem` 12 tháng | ✅ ca cho đổi chủ (gọi thẳng `SHU.doiChi`); ◐ loạn chưa có mục riêng |
| Chạy 30 năm (làng 0 và 2) | 30–60% nơi đổi cấp; không nơi nào bỏ hoang quá 5 năm; nút giàu cao hơn nút nghèo ít nhất 0,5 cấp | ✅ 134 và 135 / 297 nơi (45%); 0 nơi; thành và sơn môn lớn 1,8–2,9, thôn 1,3–1,5 |
| So hai nơi cùng loại sau 48 tháng (làng 0 và 2) | Khác nhau ít nhất 3 hành động làm được | ✅ cả 28 cặp, ít nhất 6 hành động |
| Mỗi tháng tốn thêm bao lâu | Không đáng kể | ✅ 302–308 ms so với 299 ms khi tắt (120 tháng) |
| Người dùng chơi thử | | ⬜ |

### Hạn chế đã biết
- Chủ quán, thầy lang ở thành trấn là người dựng sẵn, không sống trong mô phỏng: nơi đó tính là của thế lực giữ nút, không có chuyện «chủ quán chết». Chỉ tiệm ở thôn mới do dân làng thật làm chủ.
- Trong các lần chạy dài chưa nơi nào tự rơi về bỏ hoang (cấp 0); đóng cửa chỉ đến từ vắng người trông. Đời sống các nút đều cao (75–95) nên ít nơi lỗ nặng. Số tạm, để lúc cân bằng.
- Làng 1: nhân vật người chơi qua đời ở tháng 143 nên thế giới dừng ở đó (lúc ấy 84 / 297 nơi đã đổi cấp), không tính vào số 30 năm.
- Chưa có thú hoạn (3.4), cháy, lụt, giao tranh phá nơi (`154` E3): đã có sẵn chỗ gọi `ND.pha`. Trong ván thật chưa ai gọi `SHU.doiChi`, nên `bi_chiem` chưa tự bật.
- Y quán, võ quán, thợ, văn phòng theo cấp mới đổi suất việc thuê và giá thu mua, chưa có hành động riêng ở cấp 3.
- Mọi số trong `ND.CF` và `cap_noi.json` là số tạm.

## Bước 2.3: người về nhà thế lực (`156` §3.10b)
Chạy: `node tools/test/ca.js dot23 '?dd=1' 0` (chỉ có ở bản thử `?dd=1`).

| Làm gì | Mong đợi | Đã kiểm |
|---|---|---|
| Vào ván mới, xem người ở từng nơi | Sơn môn, thế gia khoảng 14 người, thành 8–9, trấn 5–6, thôn 4, thôn đầu của bạn 7–8 | ✅ ca |
| Tới một sơn môn | Quá nửa là người của chính môn phái đó (trước đây có chùa không có một người nào của mình) | ✅ ca |
| Tới thành, trấn | Người của các thế lực có văn phòng ở đó | ✅ ca |
| Chơi 10 năm | Sơn môn vẫn đông nhất (45–50 % người), thành không còn dồn cục | ✅ đo 3 làng |
| Người dùng chơi thử | | ⬜ |

Đã biết: thôn vẫn thưa dần. Sau 5 năm thôn đầu của người chơi còn 2–4 nhà, có thôn còn 0–1, vì dân thôn đi làm gia đinh hoặc dời đi; trước 2.3 thôn cũng thưa dần (28 xuống khoảng 20 người sau 10 năm). Năm đầu thôn của người chơi giữ được 5–7 người.

## Bước 3.1: dải nền theo vùng (`172` B1, `dai_nen.js`)
Chạy: `node tools/test/ca.js dot31 '?dd=1' 0` (dải chỉ có ở bản thử `?dd=1`; bản đầy đủ không có trần). Tắt để so: thêm `?dn=0`.

| Làm gì | Mong đợi | Đã kiểm |
|---|---|---|
| Mở bảng nhiệm vụ ở thôn, kinh thành | Đàn thú cần dọn ở nấc 2–7 (trước đây ở kinh thành tới nấc 14) | ✅ ca |
| Mở bảng ở Hạc Tuyền, Thiền Sơn, Hắc Phong Trại | Nấc 5–11 | ✅ ca |
| Mở bảng ở Vô Ảnh Các, Khuyết Môn | Nấc 12–15 | ✅ ca |
| Việc gom nguyên liệu ở thôn, thành | Chỉ xin món dải 1–2 | ✅ ca |
| Để đàn Kim Điêu (nấc 10) đông lên 60 tháng | Lan tới trung du, không vào vùng lõi; ván lưu cũ có đàn ở lõi thì đàn rời đi | ✅ ca |
| Nấc 14 hái thuốc quanh làng | Thú gặp không quá nấc 7, đồ hái không quá dải 2 | ✅ ca |
| Nấc 2 hái thuốc quanh làng | Như trước | ✅ ca |
| Đấu tập ở võ quán, món trong bí cảnh | Không bị kẹp | ✅ ca |
| Tìm món dải 4–5 | Chỉ có điểm ở dải biên; Hạc Dương không còn | ✅ ca |
| Người dùng chơi thử | | ⬜ |

Chưa làm: nguy trên đường và dòng báo trước (4.3), sàn của dải cho thú gặp dọc đường (4.3), băng cướp nhỏ (game chưa có loại này, `DN.tran` để sẵn). «Việc theo cảnh giới» (hộ vệ, áp tiêu, đánh yêu thú…) vẫn ra địch theo nấc của bạn, vì tiền công cũng tính theo nấc.

Đo 3 làng (0 / 2 / 3), 30 năm, nấc trung bình người trong thế lực: 120 tháng 8,3 / 8,0 / 8,2; 240 tháng 9,1 / 8,9 / 9,5; 360 tháng 9,8 / 9,9 / 10,2 (trước 3.1: 10,1 / 10,4 / 9,5, trung bình ba làng như nhau). Cả 9 điểm có món dải 4–5 đều có thế lực giữ ở các mốc đo. Khoảng 430 ms một tháng. Bot 60 ngày không lỗi.

## Bước 3.9: nơi kín (`158` A1–A2, `noi_kin.js`)
Chạy: `node tools/test/ca.js dot39 '?dd=1' 0`. Tắt: `?kin=0`.

| Làm gì | Mong đợi | Đã kiểm |
|---|---|---|
| Vào thành, chưa quen ai | Không thấy chợ đen; thấy nhà dân | ✅ ca |
| Nghe ngóng | Hiện «Nghe nói có …» trong danh sách nơi | ✅ ca, ⬜ bấm trên giao diện |
| Bấm mục nghe nói | Tìm ra nơi, mất 0,5 giờ; nơi đã đóng thì báo tin sai | ✅ ca |
| Dò hỏi nơi kín 2 khi chưa ai tin cậy | Không được chỉ | ⬜ |
| Bản lưu cũ đã lộ nơi kín | Nơi đó vẫn hiện | ✅ ca |
| NPC bị truy nã ở nơi có chợ đen | Hỏi ra chỗ giấu, ít bị bắt hơn (248 so với 380 trên 400 lần thử) | ✅ ca |
