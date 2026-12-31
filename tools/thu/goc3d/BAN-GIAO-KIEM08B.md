# Bàn giao: nửa sau của KIEM08

Đọc `QUY-TRINH-DON.md` trước. Nửa đầu (`kd_giau_dam`, giấu kiếm bên hông rồi lao đâm thẳng) người dùng đã duyệt 2026-12-31.

## Việc
Hoàn thiện đòn `kd_xoay_chem_rap`, tên «Xoay vòng dồn lực rồi lao chém rạp»: nhân vật nam, nhịp như mẫu, gửi video để người dùng duyệt.

- **Bảng mốc đã có sẵn và dáng que đã khớp mẫu**: `ep_mau/bo/mau/kd_xoay_chem_rap.py`. Bắt đầu từ bảng này, đừng ghi lại từ đầu.
- Mẫu đã chụp ở `tai/kiem08b/` (clip `GtTChwLVVdU` 1293,24 đến 1294,81), không cần mở YouTube. Ảnh to: `doc_4_xoay.png`, `doc_5_doi_tay.png`, `doc_6_chem.png`. **Mở ba ảnh này trước khi sửa.**
- Lệnh: `bash lam.sh que kd_xoay_chem_rap kiem08b`, rồi `bash lam.sh ghep kd_xoay_chem_rap kiem08b 8,16,24,35,46,54,62,80`.

## Đòn này là gì (người dùng đã sửa cách hiểu)
Lời người dùng: «Không phải xoay lại bổ 1 nhát rồi lao lên tiếp đâu. Nó là xoay vòng sau cú đâm đầu, vững trọng tâm và dồn lực thôi». Chỉ có MỘT nhát chém.

1. **Xoay lấy đà** (giây .02 đến .42): từ dáng đâm, đưa kiếm lên đầu, xoay sang trái trên chân phải. Chân trái quét qua phía máy rồi đặt thành chân trước. Kiếm hạ theo đà xoay, chĩa ra sau. Người xoay TRỌN 360 độ, góc trong bảng tăng đều từ 0 tới 374, không quay ngược lại.
2. **Dồn lực** (.32 đến .42): tấn rộng, hông thấp, thân thẳng, trọng tâm giữa hai chân. Phải thấy rõ là người đã vững.
3. **Lao chém** (.42 đến .66): đạp chân phải, chân trái sải dài, bổ từ trên đầu xuống trước mặt.
4. **Giữ dáng rạp** (.70 đến 1.26): kéo kiếm vòng bên phải ra sau, thân đổ thấp.
5. **Về thế thủ** (từ 1.26, tự thêm): bước chân phải lên.

Đoạn 1 không được đọc ra thành một nhát chém: kiếm đi theo vòng xoay, không dừng hay giật ở phía sau.

## Đã quyết, đừng đổi
- **Tay chém.** Mẫu buông tay phải và chém bằng tay trái. Ở đây thân và chân giữ như mẫu, đổi sang tay PHẢI chém. Không lật gương cả đòn, vì chân sẽ không nối được với nửa đầu (chân phải trước).
- **Dáng đầu** là dáng cuối của cú đâm, không phải thế thủ, để nối liền với nửa đầu.
- `vao=[-1,0]`: tay trái đã cầm chuôi sẵn từ khung 0. Tay trái buông ở .37 đến .43, đúng lúc mẫu đổi tay.

## Chỗ cần để ý khi hoàn thiện
- **Lúc lao** (.48 đến .60): trong mẫu chân sau duỗi thẳng hơn dáng que hiện tại. Thử đẩy hông tới trước cho khoảng cách hông tới cổ chân phải gần .95.
- **Giây .12**: trong mẫu mũi kiếm hơi chúc về phía địch, tay ở ngay trên đầu.
- **Tay trái sau khi buông**: đưa ra trước lúc lấy đà, rồi thu về cạnh gối trước. Người dùng từng chê tay sau vung quá, đừng vung cao hơn vai.
- **Kiếm vòng ra sau** (.66 đến .78) đi thấp bên phải thân. Mẫu bị khuất đoạn này. Kiểm mũi kiếm không cắm xuống đất.
- `soat_delta` báo khoảng 68 dòng, gần hết là tay của QUE, bình thường.

## Kết quả ghép lần đầu (2026-12-31, bản nháp)
Tay kiếm đạt: lệch hướng giữa 2, nhất 11 độ, đổi góc nhanh nhất 23 độ mỗi khung. Còn phải sửa, theo thứ tự (khung là khung dựng, 134 khung):
1. **Tay trái khung 4 đến 14** (lúc đưa kiếm qua đầu): rời chuôi tới 10,8 cm, cẳng tay lún vào đầu 6,5 cm ở khung 10, đổi góc 43 độ mỗi khung, vai xoay tới -165 độ. Hướng thử: đưa hai tay ra xa mặt hơn (z lớn hơn, cao hơn) ở mốc .12, thêm một mốc giữa .12 và .18, cho ngực quay kịp theo tay; nếu vẫn kẹt thì cho tay trái buông sớm trong vòng xoay rồi báo người dùng.
2. **Khuỷu trái giơ cao ngang vai khung 46 đến 65** (lúc chém và sau chém), nhìn chéo trước rất gượng. Hạ tay trái xuống, đưa về trước bụng.
3. **Chân sau khi lao và lúc rạp** gập nhiều hơn mẫu, thân ít đổ hơn mẫu.
4. Khung 62: kiếm đi sát đùi phải, soi xem có chạm không.

## Xong thì
Làm mục 6 của `QUY-TRINH-DON.md`. Báo thêm số token: `python tools/thu/goc3d/dem_token.py <file .jsonl của phiên>`. Đòn kế trong danh sách là KIEM12, KIEM09 (song kiếm, song câu); hỏi người dùng trước, vì công cụ chưa làm được hai tay hai vũ khí.

Ba lần thử chưa qua thì dừng, gửi bản tốt nhất và nói rõ còn sai ở khung nào. Đừng sửa `mink_tay.py`, `goc_que.js`, `so_que.js`.
