# Bàn giao 2026-12-25 (viết cuối phiên 2026-12-24)

Đọc file này trước. Không cần đọc lại lịch sử phiên. Kế hoạch chung: `KE-HOACH-CODE-EA.md`. Cần chi tiết cũ thì mở `KE-HOACH-HOM-NAY-2026-12-24.md`.

## Đang ở đâu
Đợt 6 xong. Đợt 4 (bản đồ ô) xong tới 4.4d; 5.0 xong. Ghi chép từng bước: `tools/test/ghi_43.md`, `ghi_44.md`, `ghi_44b.md`, `ghi_44c.md`, `ghi_44d.md`, `ghi_50.md`.

| Bước | Nội dung | Mã chính | Tắt |
|---|---|---|---|
| 4.3 | Gặp cướp, gặp thú trên đường | `gap_chuyen.js` | `?gch=0` |
| 4.4 | Thứ trên ô: tài nguyên, ổ thú, nơi kín | `o_chua.js`, `o_ban_do.js` | `?och=0` |
| 4.4b | Một công thức giờ đi, địa hình hiểm | `dia_hinh.js` | `?dhn=0` |
| 4.4c | Hái lẻ, việc ở điểm đặc biệt, vẽ lại ba đường | `hai_le.js` | `?hl=0` |
| 4.4d | Tinh anh, thú hiếu chiến, nút tìm yêu thú | `yeu_thu_o.js` | `?yto=0` |
| 5.0 | Một hàm chung ai thắng cho NPC | `ai_thang.js` | `?atg=0` |

## Bước kế, theo thứ tự
1. **4.4e0 = `188` Đ0–Đ2b: vật quý có thật.** Người dùng đã duyệt đủ (`188` §8). Làm Đ0 (đo nền) trước khi đổi gì. Mỗi đợt nhỏ một commit.
2. **4.4e = `188` Đ3, `173` §4.12:** tinh anh → thủ lĩnh → thú vương sinh từ đàn và tiến về dân cư, NPC săn chậm lại, suy diễn bằng bạc, sổ thú (`188` §8b, chốt đủ);  đồ rơi theo bậc yêu thú, giãn sức ba lớp. Ngoại hình riêng làm sau khi có hình.
3. **4.4f = `188` Đ4:** thần công theo món lõi.
4. **4.5** (`173` §4.5, §4.5b): thấy NPC, đoàn, thú trên ô; đường tắt cho NPC; biểu tượng NPC đang đánh thú (dùng `YTO.oCua`). Rồi **4.6** (Pixi, chạm).
5. Đợt 5 (5.1–5.4), rồi 7.2 trở đi.

## Cách làm đã thống nhất
- Trọn bộ `node tools/test/kiem_duet.js` đạt N/N mới push main. Đọc dòng «N/N ca đạt», không tin exit code.
- Đụng NPC thì đo `node tools/test/do_the_gioi.js 10 '?dd=1' <làng 0–3>`, bốn làng song song, khoảng 95 giây; xong xoá `tools/test/do/_dd_1_lang*_10nam.*` vừa tạo.
- Đụng bản lưu, nút hay cạnh mở trong ván thì chạy thêm `luu3` ở làng 0–2.
- Việc nhiều lệnh thì giao agent mới, đề bài chỉ sẵn file và khoảng dòng. Opus làm cơ chế; Sonnet làm đo, cảnh thử, xem trình duyệt, tài liệu. Việc vài lệnh thì làm luôn.
- Khi gộp: đọc kỹ phần sửa file cũ, chỗ hai nhánh cùng đụng, công thức, bản lưu, ca bị nới. File mới riêng thì đọc lướt.
- Từ 90 % hạn mức phiên chỉ chạy một việc. Hạn mức tuần làm mới 29/12/2026 18:00Z.

## Số nền (bốn làng 0–3, 10 năm, sau 4.4d)
Chết 170 / 195 / 170 / 168. Thú cuối kỳ 81 / 80 / 84 / 81. Nấc trung bình 8,36 / 7,97 / 7,99 / 8,18. Mọi ngưỡng đạt.
Dòng vật quý (làng 0 và 2, 8 năm): bảng ở `188` §2.2.

## Chờ người dùng quyết
- **Dực Kinh – Lạc Nhạn** nay là kênh gần thẳng, 19 trong 28 bước chạy qua ô khô, 5,9 giờ ở nấc 2. Đề xuất giữ, lúc vẽ bản đồ thì vẽ thành kênh đào.
- **`KN.hopNoi`** (`ky_nang.js:145`) nhận nhầm: kình Âm được tính là hợp ở gần như mọi nơi mã có chữ «u». Đề xuất sửa; người luyện kình Âm sẽ chậm lại.
- **Bốn loài hiếu chiến** (tạm): Thanh Phong Lang, Hàn Đàm Ngạc, Xích Viêm Liệp Báo, Huyết Bức Vương.
- «Biếu bạc» (`183` §4), NPC mua pháp bảo ở tiệm, các dòng ⬜ trong `the_gioi/CAN-DUYET-LAI.md`, bảng `187`, năm câu `186` §7.

## Chờ người dùng chơi thử
Mở `demo/thu.html`: nhóm «Bản đồ ô» (4.2–4.4d), sáu trò nhỏ, pháp bảo, tay cảm trận 3D.

## Chỗ hở đã biết
- Bản đầy đủ chưa có dữ liệu ô, nên mọi thứ của đợt 4 chỉ có ở `?dd=1`.
- NPC không đi băng đồng; hai cặp nơi người chơi rẽ tắt được còn NPC thì không (4.5).
- Người chơi chưa có thuyền. Rừng Giang Cốc – Phong Bình lâu gấp đôi trước 4.4b.
- Thanh trên chồng số ở màn 812 px: để lúc làm giao diện.
- Vài NPC có `tq` là NaN (thấy ở N58), lưu rồi tải thành 0; chưa dò nguồn.
