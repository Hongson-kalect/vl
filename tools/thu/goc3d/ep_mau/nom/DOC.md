# Hình nộm khớp cầu: bước trung gian giữa mẫu và nhân vật (2026-12-30, người dùng đề nghị)
Đọc trước: «Sổ lỗi khi dựng theo mẫu» cuối `../../KINH-NGHIEM.md`.
1. `que.py`: bảng K, mỗi khung mẫu ghi hướng ngực, hướng hông, cổ, hai tay, khuỷu, mũi kiếm, bàn chân. Chạy ra que chồng lên ảnh mẫu, sửa tới khi trùng.
2. `nom.py`: nối mượt 60 khung/giây, chặn góc từng khớp (bảng GH), ra `nom.json`; in khoảng cách kiếm tới chân. Tỉ lệ xương lấy từ nhân vật thật.
3. `venom.js`: vẽ hình nộm 3D, bi đỏ = khớp chạm giới hạn, tấm đỏ = mặt trước ngực và hông.
4. `ep_nom.js` (rồi `vong2.sh` làm mượt, `ep_nom_day.js` ép dày đoạn thu): tìm kênh khung sao cho HƯỚNG 3D từng xương trùng hình nộm. `ghi.cjs` ghi vào goc_kiem_c.js.
5. `chan.js`: phát lại thật, đo kiếm cách chân và gia tốc. `quay.js`, `vid2.py`: video ba hàng.
Các script chạy trong thư mục nháp bằng `chay.mjs`; đường dẫn e2, e3, e4 là thư mục kết quả.
## Bài học
- LUÔN đo trên bản PHÁT LẠI, không đo khung ép. Máy phát cộng độ trễ cẳng tay 0,032 s, kiếm 0,045 s và bước né thân (`tranh`), làm kiếm lệch hơn 70° và ngoặt vào chân. Đòn ép mẫu đặt `thuc: 1` + kênh `kt: 1` để tắt cả hai.
- Kênh `ph`, `pn` (mặt kiếm) phải mở khi ép; thiếu nó cẳng tay lệch tới 58° để bù cho kiếm.
- Chỗ tay đổi hướng gần trục thì ép dày từng khung, đừng để nội suy mốc thưa.
- Đoạn thu về thế thủ: tay không cầm kiếm và thân KHÔNG ép từng khung (khuỷu nhảy nghiệm khi tay vòng từ sau hông ra trước, thành cú giật). Chỉ đặt mốc đầu, mốc cuối cho nội suy một mạch. Xem gia tốc từng khớp, cả tay phụ, trước khi gửi.
- Đo giật phải gồm GÓC QUAY từng xương mỗi khung (`xoan.js`), không chỉ vị trí khớp: khuỷu trái bật 31° ở 0,43 s mà đo vị trí bỏ sót. Phóng to từng khung cả hai tay suốt đòn, không chỉ đoạn nghi.
- Góc xoắn cẳng tay (`nv.do.van`) tính trong ±180°: vượt qua là cẳng tay quay ngược gần nguyên vòng trong một khung. Khi ép tay kiếm (`ep_tay_kiem.js`) phải phạt góc xoắn ngoài [-95, 115], phạt xương quay hơn 22° mỗi khung, giữ khuỷu gập ít nhất 30° (tay duỗi thẳng thì hướng gập bị đảo). Lưỡi kiếm vẫn lệch mẫu chỉ vài độ.
- Đoạn thu kiếm cần chậm hơn mẫu (0,62 lần) để tay kịp vòng về; đòn dài 1,20 s.
