# Bàn giao 2026-12-25 (viết cuối phiên 2026-12-24)

> Phần mẫu giao diện (D09): đọc `BAN-GIAO-GIAO-DIEN.md`.

Đọc file này trước. Không cần đọc lại lịch sử phiên. Kế hoạch chung: `KE-HOACH-CODE-EA.md`. Cần chi tiết cũ thì mở `KE-HOACH-HOM-NAY-2026-12-24.md`.

## Đang ở đâu
Đợt 6 xong. Đợt 4 (bản đồ ô) xong tới 4.4g; 5.0 xong. Ghi chép từng bước: `tools/test/ghi_43.md`, `ghi_44.md`, `ghi_44b.md`, `ghi_44c.md`, `ghi_44d.md`, `ghi_44e0.md`, `ghi_44e.md`, `ghi_44f.md`, `ghi_45.md`, `ghi_50.md`.

| Bước | Nội dung | Mã chính | Tắt |
|---|---|---|---|
| 4.3 | Gặp cướp, gặp thú trên đường | `gap_chuyen.js` | `?gch=0` |
| 4.4 | Thứ trên ô: tài nguyên, ổ thú, nơi kín | `o_chua.js`, `o_ban_do.js` | `?och=0` |
| 4.4b | Một công thức giờ đi, địa hình hiểm | `dia_hinh.js` | `?dhn=0` |
| 4.4c | Hái lẻ, việc ở điểm đặc biệt, vẽ lại ba đường | `hai_le.js` | `?hl=0` |
| 4.4d | Tinh anh, thú hiếu chiến, nút tìm yêu thú | `yeu_thu_o.js` | `?yto=0` |
| 4.4e0 | Đan phải luyện, vật quý có thật, NPC tranh | `dan_tu.js`, `vat_quy.js`, `tranh_quy.js` | `?dtu=0`, `?vq=0`, `?trq=0` |
| 4.4e | Thủ lĩnh, thú vương sinh từ đàn, suy diễn, Sổ thú | `khi_the.js` | `?kht=0` |
| 4.4f | Thần công theo món lõi, 16 thử thách riêng | `than_cong.js` | `?tco=0` |
| 4.4g | Màu theo từng bản công pháp | `mau_ban.js` | `?mb=0` |
| 4.4h | Vá thanh NPC, nơi hợp kình, tầng quan hệ | `tu_hanh.js`, `ky_nang.js`, `tang_qh.js` | — |
| 4.5 | Thấy người đi đường, săn, hái trên ô; gặp, đuổi; NPC đi lối tắt | `the_gioi_o.js` | `?tgo=0` |
| 5.0 | Một hàm chung ai thắng cho NPC | `ai_thang.js` | `?atg=0` |

## Bước kế, theo thứ tự (người dùng duyệt 2026-12-24)
Đổi so với `KE-HOACH-CODE-EA.md`: làm trận 3D trước đợt 5, và để 4.6 sau D09.

1. ✅ **4.4h — vá lỗi.** Lỗi người dùng gặp khi chơi thử; thanh NPC «Mạch», «Đoán cốt», «Nhâm Đốc» không khớp khoá vật; NPC có `tq` là NaN; `KN.hopNoi` nhận nhầm kình Âm (người dùng đã duyệt sửa). Xong khi: có ca kiểm từng lỗi, đo lại bốn làng.
2. ✅ **4.5a** (`173` §4.5): NPC, đoàn hàng, thú có vị trí trên ô; đuổi kịp được, gặp thì tương tác như ở nút; NPC có đường tắt.
3. ✅ **4.5b** (`173` §4.5b): săn, hái, đánh thú hiện trên ô, tới đó gặp đúng người. Vùng chiến để lại cho 5.1 vì chưa có giao tranh.
4. **7.2 → 7.3** (`181` Đ2, Đ3): nối trận 3D vào game, rồi binh khí và kĩ năng thành đòn. Làm trước 5.1 vì đây là phần nặng và rủi ro nhất, và giao tranh ở 5.1 khỏi phải nối vào trận cũ rồi nối lại.
5. **5.1 → 5.2** (`168` X1, X2): tranh địa bàn, tiễu phỉ, đổi bên chi phối; thêm vùng chiến lên ô.
6. **7.4 → 7.6**, rồi 7.8; **5.3, 5.4** (lời) xen vào, cần viết nốt lời của 1.8.
7. **4.6, 7.7** (Pixi, chạm, điện thoại): sau khi D09 được duyệt, để khỏi vẽ lại.

**Viết đặc tả song song, không đụng mã:** D09 giao diện trước (gồm sáu trò nhỏ, `185` §3.13), rồi D07 chặng cuối và kết ván.

## Cách làm đã thống nhất
- Trọn bộ `node tools/test/kiem_duet.js` đạt N/N mới push main. Đọc dòng «N/N ca đạt», không tin exit code.
- Đụng NPC thì đo `node tools/test/do_the_gioi.js 10 '?dd=1' <làng 0–3>`, bốn làng song song, khoảng 95 giây; xong xoá `tools/test/do/_dd_1_lang*_10nam.*` vừa tạo.
- Đụng bản lưu, nút hay cạnh mở trong ván thì chạy thêm `luu3` ở làng 0–2.
- Việc nhiều lệnh thì giao agent mới, đề bài chỉ sẵn file và khoảng dòng. Opus làm cơ chế; Sonnet làm đo, cảnh thử, xem trình duyệt, tài liệu. Việc vài lệnh thì làm luôn.
- Khi gộp: đọc kỹ phần sửa file cũ, chỗ hai nhánh cùng đụng, công thức, bản lưu, ca bị nới. File mới riêng thì đọc lướt.
- Từ 90 % hạn mức phiên chỉ chạy một việc. Hạn mức tuần làm mới 29/12/2026 18:00Z.

## Số nền (bốn làng 0–3, 10 năm, sau 4.4h + 4.5 gộp)
Chết 159 / 166 / 144 / 138 (607). Nấc trung bình 8,37 / 8,37 / 8,88 / 8,50. Mọi ngưỡng đạt. Trước hai bước này: 148 / 186 / 135 / 146; 8,47 / 7,92 / 8,66 / 8,39. Chi tiết: `tools/test/ghi_45.md`.

## Chờ người dùng quyết
- **Món lõi cho môn binh khí:** tạm cho nhận hàng vô hệ, môn lai nhận thêm hệ phụ.
- **Dực Kinh – Lạc Nhạn** nay là kênh gần thẳng, 19 trong 28 bước chạy qua ô khô, 5,9 giờ ở nấc 2. Đề xuất giữ, lúc vẽ bản đồ thì vẽ thành kênh đào.
- **Bốn loài hiếu chiến** (tạm): Thanh Phong Lang, Hàn Đàm Ngạc, Xích Viêm Liệp Báo, Huyết Bức Vương.
- «Biếu bạc» (`183` §4), NPC mua pháp bảo ở tiệm, các dòng ⬜ trong `the_gioi/CAN-DUYET-LAI.md`, bảng `187`, năm câu `186` §7.

## Chờ người dùng chơi thử
Mở `demo/thu.html`: nhóm «Bản đồ ô» (4.2–4.4d), sáu trò nhỏ, pháp bảo, tay cảm trận 3D.

## Chỗ hở đã biết
- NPC chưa xin hoặc đổi vật quý với người chơi (mới có hỏi mua và cướp).
- Đoàn đi xa của thế lực chỉ tốn bạc, chưa có người đi vắng thật.
- Bản thử không NPC nào có thần công hay phẩm cực; NPC dùng món lõi mới thấy ở bản đầy đủ (3 năm, 12 lần qua mốc).
- Tinh anh, thủ lĩnh chưa có ngoại hình riêng (chờ hình).
- Bản đầy đủ chưa có dữ liệu ô, nên mọi thứ của đợt 4 chỉ có ở `?dd=1`.
- NPC chỉ đi tắt trong từng cạnh. Hai nơi không liền cạnh thì người chơi băng đồng thẳng được, NPC vẫn đi qua nơi ở giữa (4.5).
- Chưa có đoàn hàng nào trong mã nên chưa hiện (chờ `180`). Thú chỉ dời chỗ theo tháng, không có lúc đang đi dọc cạnh.
- NPC săn, hái ở nơi cách một cạnh (khoảng bốn phần mười số việc) không hiện, vì kế hoạch tháng không để họ ở đó giờ nào.
- Gặp người đang hái, săn: chưa có «mua lại», «hỏi đường» (chưa có cơ chế).
- NPC bị cổng từ chối ở cuối chặng thì thấy đi tới nơi rồi lại ở nơi cũ (luật cũ, nay nhìn thấy được).
- Người chơi chưa có thuyền. Rừng Giang Cốc – Phong Bình lâu gấp đôi trước 4.4b.
- Thanh trên chồng số ở màn 812 px: để lúc làm giao diện.
