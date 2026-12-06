# Phân tích: bản mới (`demo/?dd=1`) so với bản 30 ngày Thanh Hà (`game/`)

Ngày 2026-12-05. Chỉ phân tích, chưa sửa code, chưa chỉnh số.

## 0. Cách kiểm và giới hạn
- Bản cũ = `game/` (cổng 8800, "Thanh Hà Thành"; `thiet-ke.md` Vòng 14 + 22: nhịp ~30 ngày, code kết ván muộn nhất ngày 45).
- Bản mới = `demo/index.html?dd=1` (giả định: bạn nói bản thử Đại Dực vừa làm; demo thường dùng chung phần lõi).
- Chơi tay: bản cũ chỉ ngày 1 (tạo nhân vật, bản đồ, Chợ Đông, nói chuyện); bản mới đầu chương 0 Thiên Cơ, mua và học võ kĩ, rồi bấm "Sang tháng" 6 lần.
- Còn lại đo bằng máy: engine bản cũ chạy 60 ván mỗi ô; bot bản mới 2 ván (12 và 24 tháng game). Bot không phải người chơi: nó gần như không theo tuyến Thiên Cơ, và chơi bản cũ kém hơn người.
- Chưa ai chơi trọn một ván tay trong đợt này.

## 1. So sánh

| Mặt | Bản cũ 30 ngày | Bản mới `?dd=1` |
|---|---|---|
| Quy mô | 1 thành, khoảng 10 địa điểm | 29 khu quanh Dực Kinh, riêng Dực Kinh gần 30 địa điểm |
| Cốt truyện | Một mối đe doạ chung: sơn trại công thành. Dưới đó là bí mật (huyện lệnh bắt tay trại, sư gia nội gián). 11 kết cục | Tuyến Thiên Cơ 5 chương, tách khỏi thế giới và NPC (chốt 12-04). Không có kết cục |
| Áp lực | Lịch tai hoạ định sẵn; thiếu tin thì chết | Gần như không. Ăn ở 12 bạc/tháng; hết bạc thì đói, HP không xuống dưới 12% |
| Đơn vị thời gian | Ngày 24 giờ, việc tốn giờ, đi bộ tốn giờ | Tháng + tinh lực |
| Không làm gì | Ngày trôi, tai hoạ vẫn tới | Tinh lực dư hoá nội công (+350/tháng): bỏ qua tháng vẫn được thưởng |
| Lựa chọn bị ép | Bot khôn, con thợ rèn: 8,4/ván (~24 ngày); thiếu gia: 12,6 | 6 lần "Sang tháng" tay: 0 |
| Chết | Thật và hay gặp | Không thấy nguy cơ nào trong lúc chơi thử |

### Số đo bot bản mới
- Hạt 7, 12 tháng: 6 sự kiện nhỏ ("Ăn mày xin cơm", "Mưa xuân thấm đất"…), 0 trận, nấc 2, hết sạch bạc. Không lỗi JS.
- Hạt 23, 24 tháng: 5 sự kiện, 3 trận (thua cả 3), nấc 2. Không lỗi JS.

### Lịch một ván bản cũ (con thợ rèn, hạt 7)
| Ngày | Chuyện |
|---|---|
| 10 | Ôn dịch (tự xảy ra, biết trước mới phòng được) |
| 11 | Thoả thuận ngầm huyện lệnh – sơn trại |
| 13 | Côn đồ tới lò rèn đòi 80 bạc: nộp / đánh (thua là chết) / chạy |
| 14, 15 | Lâu la lùng rừng; thích khách đêm |
| 19, 24 | Côn đồ quay lại, giá 120 rồi 176; biết trước thì có thêm "đi đường vòng" |
| 22, 25 | Người quen tới mượn bạc (35, 50) |
| 23 | Hoả hoạn |
| 26 | Công thành: thủ / đấu đơn / bỏ chạy |

### Ví dụ lời viết
- Cũ: «Cố Thiết Chùy (Thương gia đình) tìm đến bạn, ngập ngừng nhờ vả: "Muốn mua thêm sắt tốt cho lò rèn." Họ muốn mượn 35 bạc.» Có tên, tính cách, quan hệ với mình, giá cụ thể.
- Mới: «Một người lớn tuổi quanh vùng kể: một lời thề cũ bị nuốt, hậu duệ còn lại tìm tới.» Khuôn chung, không tên, không dính tới mình. (Kho `data.js` có 1148 sự kiện, 1121 có lựa chọn, trung bình 3,6 bước.)
- Nhật ký 6 tháng bản mới: «Nghe đồn có nơi tên Hạc Tuyền Trấn», «Tống Tử Duệ và Bùi Gia Hà đã nguôi hiềm khích», «Ăn ở tháng qua: −12 bạc». Chuyện của người khác, mình không can thiệp.

### Nhập vai và chi tiết
- Cũ: lời dẫn theo xuất thân; côn đồ "tìm đến lò rèn nhà bạn"; NPC đứng trong cảnh chợ, đi theo lịch sáng/chiều/tối; trước trận có đánh giá "mạnh hơn bạn".
- Mới: nhiều hệ hơn hẳn (tính cách, quan hệ, vòng đời, cổng chặn, tin lan) nhưng người chơi chỉ thấy qua dòng nhật ký. Ở bãi ngoài thấy dân làng hiện da/tóc tím (chưa tìm nguyên nhân).

## 2. Vì sao bản mới chán
1. **Không có đồng hồ đếm ngược.** Không chuyện gì sẽ xảy ra nếu bạn chậm. Tuyến Thiên Cơ không hạn, thua thì làm lại.
2. **Thế giới không tìm đến người chơi.** Bản cũ tai hoạ gõ cửa; bản mới bạn phải đi tìm việc.
3. **Đơn vị tháng làm mỗi quyết định nhẹ đi.** Một cú bấm là một tháng; nghỉ cũng sinh lời.
4. **Không có thứ để mất.** Hết bạc, đói đều chịu được; không người nào mình phải giữ.
5. **Rộng mà mỏng.** 29 khu, nội dung sinh khuôn; không nơi nào đủ thời gian để thành quen.
6. **Mục tiêu là "làm đủ số".** Thắng 3 trận, làm 3 việc, tới 2 nơi mới: việc vặt, không phải tình thế.
7. **Mô phỏng mất vai trò.** Bản cũ nó trả lời "ngày nào chết, tránh ra sao". Bản mới ít điều đáng nhìn trước.

## 3. Bản cũ cũng chưa phải This War of Mine
- Hạt 7: 12 ngày đầu không có lựa chọn bị ép nào.
- Phần lớn ngày là bấm luyện công 2/4/8 giờ; có 39 việc ở riêng Chợ Đông.
- Lời nhờ mượn bạc và thu phí lặp theo khuôn.
- Áp lực lệch: con thợ rèn chỉ luyện công chết 60/60 ván; bot khôn chết 31/60.

Nên bê nguyên bản cũ về là chưa đủ; cần thêm luật "ngày nào cũng có chuyện".

## 4. Giữ gì, tái dùng gì

**Giữ từ bản cũ (ý tưởng và cấu trúc):** lịch tai hoạ có ngày; tin tức là tài nguyên (tin đồn chỉ thấy 7–10 ngày, muốn xa hơn phải mô phỏng); biết trước mở thêm lựa chọn; bí mật chồng dưới mối đe doạ chung; nhiều kết cục; xuất thân = độ khó; đồng hồ giờ + lịch NPC.

**Tái dùng từ bản hiện tại:** engine sự kiện nhiều bước (thoại, chọn, đi tới, chiến đấu, chờ); chiến đấu và cảnh trận; mô phỏng bản sao thế giới (`he/mo_phong.js`, `the_gioi.js`, `rng.js`); tính cách, quan hệ, tin lan (cho một dàn NPC nhỏ); ảnh nền, bản đồ làng, chân dung; giao diện mới, lưu, bot; bảng mục tiêu của `dd/dan_dat.js`; chia khu (cho chặng thành).

**Tạm cất trong chế độ này:** thời gian theo tháng, 29 khu, 19 nấc đầy đủ, thương đoàn / mỏ / kho nút, sự kiện sinh khuôn, vòng đời dài của NPC.

## 5. Đề xuất: làng → trấn → thành, 45 ngày

| Chặng | Ngày | Mối đe doạ | Người chơi học | Cuối chặng (lựa chọn lớn) |
|---|---|---|---|---|
| Làng | 1–12 | Sơn tặc thu lương, hạn nộp; bệnh trong nhà | Ăn, thuốc, việc, một võ kĩ, tin đồn | Làng bị đánh: giữ / nộp / bỏ đi, đem theo ai |
| Trấn | 13–28 | Bang hội bảo kê, ôn dịch, nội gián | Phe phái, nợ ân, mô phỏng | Theo nha môn / bang / tự lập |
| Thành | 29–45 | Âm mưu mở cổng thành, công thành | Vạch tội, tập hợp người đã cứu | Kết cục theo người sống, phe, tiếng tăm |

Một ngày gồm bốn nhịp:
1. **Sáng:** sổ ngày (còn bao nhiêu ngày tới hạn, lương, thuốc, ai đang cần).
2. **Ban ngày:** quỹ giờ chỉ đủ khoảng 2 việc đáng kể, luôn thiếu một việc.
3. **Một chuyện của ngày:** tự tìm đến, có tên người, buộc chọn, để lại dấu.
4. **Đêm:** ăn chia thế nào, canh hay ngủ, hậu quả hiện ra.

Luật nội dung:
- Mỗi chặng có mốc viết tay cố định; ngày xê dịch ±2 theo hạt giống; chuyện giữa mốc rút từ bể viết riêng, không lặp.
- Mỗi lựa chọn lớn phải đổi ít nhất một thứ nhìn thấy sau đó (người, chỗ, giá, lời nói).
- 5–8 người thân cận có thể chết hoặc bỏ đi. Làng là "nhà" phải giữ.
- Người chơi xuất thân kém, đi lên bằng hệ thống (đúng chốt 12-03): Thiên Cơ = mô phỏng, có giá.

Khối lượng ước (đoán, chưa đo): khoảng 20 mốc lớn và 60–80 chuyện ngày. Làm trước **lát cắt Làng 12 ngày**, chơi thử rồi mới làm Trấn.

## 6. Đánh đổi
- Mất cảm giác thế giới mở; nhiều hệ vừa làm sẽ nằm im.
- Chất lượng phụ thuộc viết tay; 45 ngày chơi lại 2–3 lần là thấy lịch quen.
- Mô phỏng quá rẻ thì hết hồi hộp; quá đắt thì thành chết vì không biết.
- Thang sức mạnh phải nén; đột phá lớn khó có trong 45 ngày.
- Thêm một chế độ nữa trong `demo/` nghĩa là thêm đường code phải giữ cho chạy.

## 7. Cần bạn chốt
| # | Câu hỏi | Mình đề xuất | Lựa chọn khác |
|---|---|---|---|
| 1 | Thời gian: chế độ này tính ngày? (trái chốt 12-02 "tháng + tâm lực") | Ngày + giờ, riêng chế độ 45 ngày; sandbox giữ tháng | Đổi cả game; hoặc giữ tháng, mỗi tháng như một ngày |
| 2 | Làm ở đâu | Chế độ mới trong `demo/` (kiểu `?dd=1`), dữ liệu riêng | Sửa tiếp `game/`; hoặc sửa `?dd=1` |
| 3 | Cốt truyện có đổi thế giới không? (trái chốt 12-04 "Thiên Cơ không đụng thế giới") | Có, trong chế độ này | Giữ Thiên Cơ riêng, thêm lớp tai hoạ khác |
| 4 | Số phận chế độ sandbox | Đóng băng, quay lại sau (hậu truyện / DLC) | Làm song song |
| 5 | Chết | Chết là hết ván, lưu mỗi sáng | Cho quay lại đầu chặng |
| 6 | Mô phỏng | Mỗi ngày tối đa 1 lần, giá bằng một việc đáng kể | Tự do trả bạc như bản cũ |
| 7 | Mốc đầu tiên | Làng 12 ngày chơi được trọn | Khung đủ 45 ngày, nội dung thô |

Câu 1–3 phải chốt trước khi viết kế hoạch.
