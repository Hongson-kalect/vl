# Sự kiện lặp lại và chuỗi chung gắn loại địa điểm — 2026-11-21

> Script: `tools/anh/t192_gan_su_kien_chung.py` (luật gán, ra `du_lieu/gan_su_kien_chung.json`), `t186` (nạp `dd_loai` vào demo), demo.js đã vá. **Thứ tự chạy:** t191 → t186 → t192 → t186 (t192 đọc `dia_diem` do t186 nạp để tính độ phủ; t186 lần hai áp kết quả).

## 1. Nguyên tắc
Sự kiện chung không thuộc thế lực nên **gắn LOẠI địa điểm**, không gắn một địa điểm cụ thể:
- `dd_loai` = danh sách khoá (khớp chuỗi con với id địa điểm: `quan_tro`, `phuong_thi`, `tang_kinh` khớp cả `tang_kinh_cac`...).
- Trong khu hợp bộ lọc của sự kiện, nếu **có địa điểm đúng loại, hiện và công khai** (có đường vào không cần chức vụ) thì sự kiện chỉ kích **khi người chơi vào đúng loại địa điểm đó**; không còn kích lúc mới vào khu.
- Nếu khu **không có** địa điểm đúng loại thì sự kiện **rơi về kích theo khu** như cũ (không mất sự kiện).
- Giữ nguyên các sự kiện kích theo đường đi, mỗi ngày, sau trận, khi bị thương (42 sự kiện lặp lại): không phải sự kiện tại địa điểm.
- Khi kích tại địa điểm, nhật ký ghi "Sự kiện xảy ra tại <nơi>".

## 2. Luật gán (theo thứ tự ưu tiên)
1. **Từ khoá trong tên** sự kiện (rồi mới tới mô tả), có biên từ để tránh "mộ" khớp "một": thầy thuốc → y quán/dược các/phường thị; thương nhân, trà, rượu → phường thị/quán trọ; ăn mày, bữa cơm → quán trọ/phường thị/miếu hoang; tàng kinh, sách → tàng kinh/bát nhã/truyền công; rèn, thép → tiệm rèn/lò đúc/xưởng; quan, vu oan, rương → nha môn/điểm nhận nhiệm vụ/nhà lao; mộ, di cốt → di tích/chiến trường/vùng sâu; thú → bãi ngoài/ổ thú; suối, hang, rừng, thác, băng → bãi ngoài/điểm thu thập; đạo sĩ → đan phòng/tri khách/chính điện; sư, chùa → bát nhã/tri khách/tàng kinh; kiếm → Luận Kiếm Đài/võ đường/Kiếm Trủng; cơ quan → xưởng cơ quan; cổ trùng, độc → cổ trùng viện/độc trì; thư, nợ, ân tình → quán trọ/phường thị/nhà trưởng thôn/nhận nhiệm vụ.
2. Cộng thêm từ **bộ lọc khu** của sự kiện: lĩnh vực (phật môn, đạo môn, dược, ma giáo, rèn, quan phủ, kiếm đạo) và môi trường (rừng, núi, hang, sông, sa mạc, chiến trường).
3. Chỉ có địa tầng: T3/T4 → quán trọ, phường thị, nhà trưởng thôn; T1/T2 → phường thị, quán trọ, nha môn.

## 3. Kết quả
- **79 sự kiện chung đã gắn loại** (53 lặp lại + 26 chuỗi chung); 42 sự kiện lặp lại giữ kích theo đường đi/ngày/trận/thương.
- Loại địa điểm chính nhiều nhất: bãi ngoài 23, quán trọ 10, phường thị 10, y quán 6, tiệm rèn 5, đan phòng 4, nha môn 4, Luận Kiếm Đài 3.
- Độ phủ trên cặp (sự kiện, khu hợp lệ trong 56 khu): **2.828 có địa điểm khớp**, 1.074 không khớp (rơi về kích theo khu).
- Kiểm tự động: mọi sự kiện kích theo khu đều có loại; mỗi sự kiện đều có khu hợp lệ. Sự kiện chỉ chạy theo khu vì không khu nào có địa điểm khớp: `KD-L047`, `KD-N05` (Cổ mộ tiền nhân: khu thành không có di tích).
- Thử trong trình duyệt (không lỗi console): "Tiếng đàn từ xa" kích tại Khách điếm ở Bình Lĩnh Thôn ("Sự kiện xảy ra tại Khách điếm"); "Bà bán trà" không còn kích lúc vào khu; "Cổ mộ tiền nhân" ở các thành vẫn kích theo khu.

## 4. Điểm cần chú ý
- **Chuỗi KD-N11 "Thôn ẩn trong núi" có bước `sinh_khu`** trong khi doc 37 §4 đã bỏ thôn ẩn: cần quyết bỏ chuỗi này hay đổi sang sinh khu theo doc 60.
- Từ khoá chỉ là heuristic nhanh; vài sự kiện có thể hợp nơi khác (ví dụ "Lão thợ săn băng bó" đang ưu tiên y quán). Có thể chỉnh bảng `KW`/`LV`/`MT`.
- Chuỗi chung có bước NPC (22/26) nhưng NPC không thuộc thế lực: chưa gắn địa điểm cho từng bước (chỉ nơi bắt đầu).
- Sự kiện vùng yêu thú (`vung_yeu_thu`) vẫn bị demo loại vì demo không có vùng yêu thú.
