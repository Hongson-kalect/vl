# 206 — Tu luyện: hai phương án để so (2026-12-30)

> Tài liệu **tự đứng được**: người đọc không cần xem mã hay tài liệu khác.
> **A** = phương án đang chạy trong game. **B** = phương án mới đang bàn, **chưa làm**.
> Nhãn: **[người dùng]** người làm game đã nói rõ · **[đề xuất]** Claude đề xuất, chưa duyệt · **(tạm)** con số để thử.

## 0. Bối cảnh

Game võ hiệp chơi đơn, một lượt là **một tháng**. Người chơi có **tinh lực 100** mỗi tháng (cố định), tiêu vào mọi việc: kiếm tiền, tu luyện, đi lại, săn, giao tiếp. Phần dư sang tháng là mất. Người thường luôn thiếu tiền. NPC cũng tu theo cùng khung.

19 nấc, 7 đại cảnh giới:

| Đại cảnh giới | Nấc |
|---|---|
| Phàm Phu | 1 |
| Ngoại Luyện | 2–4 |
| Nội Tức | 5–7 |
| Thông Mạch | 8–11 |
| Hóa Kình | 12–15 |
| Đại Tông Sư | 16–18 |
| Cực Cảnh | 19 |

Dưới đây **dải** = một đại cảnh giới.

6 chỉ số gốc: sức mạnh, thân pháp, thể chất, bền bỉ, cảm giác, tinh thần. Khí huyết, công, thủ, nội lực tính từ 6 chỉ số này nhân hệ số cảnh giới.

Mỗi nấc n có **ngưỡng đầy** F(n): F(1) = 10, mỗi nấc nhỏ ×1,10, bước sang đại cảnh giới ×1,25. **Trần** của nấc = F(n) + 30 % khoảng cách tới F(n+1).

---

## A. Phương án đang chạy

### A.1 Thanh tiến độ theo nấc

Mỗi nấc có vài **thanh** 0–100 %. Mọi thanh đầy thì lên nấc, thanh về 0.

| Chặng (nấc) | Thanh của mỗi nấc | Tư chất quyết bình cảnh |
|---|---|---|
| Phàm Phu (1) | Thân thể | không bình cảnh |
| Ngoại Luyện (2–4) | Da thịt · Gân cốt · Khí lực | căn bì, căn cốt, căn huyết |
| Nội Tức (5–7) | Thức hải · Nội khí · Dẫn khí | ngộ tính, căn huyết, căn kinh |
| Thông Mạch (8–11) | Mạch · Đoán cốt; nấc 11 thêm Nhâm Đốc | |
| Hóa Kình (12–15) | Tinh luyện · Rèn gân · Rèn da | |
| Đại Tông Sư (16–18) | Kim · Mộc · Thủy · Hỏa · Thổ | tư chất từng hành |
| Cực Cảnh (19) | Tâm cảnh · Thần trí | |

Ngoại Luyện nấc 2, 3, 4 lặp lại đúng ba thanh đó.

### A.2 Đẩy thanh bằng gì

Người chơi **chọn một thanh**, rồi làm việc gì trong danh sách của chặng cũng đẩy được thanh đó (phần thừa tràn sang thanh khác). Hành động **không gắn riêng** với thanh.

| Chặng | Cách tu (hệ số) |
|---|---|
| 1 | lao động nặng ×0,8 · học quyền ×1 |
| 2–4 | việc nặng ×0,8 · mộc nhân ×1 · luận võ, săn ×1,2 · ngâm thuốc ×1,3 |
| 5–7 | tĩnh tọa ×1 (×0,6 nơi ồn) · tham ngộ ×1,2 · nghe giảng ×1,5 (một lần mỗi tháng) |
| 8 trở lên | một nút «Tu hành» chung |
| mọi nơi | nút «Tu luyện» (tĩnh tọa cơ bản ×0,6 ở chặng 1–7), có thanh kéo tinh lực |

Đệ tử tu ở cơ sở môn phái mình được ×1,2.

Tốc độ (tạm): dồn cả 100 tinh lực được khoảng 19 % một thanh bằng tĩnh tọa, 31 % bằng mộc nhân, 38 % bằng luận võ, 41 % bằng ngâm thuốc. Tư chất và công pháp còn nhân thêm.

### A.3 Bình cảnh, mini game, phá quan

- **Bình cảnh** tính riêng từng thanh, mỗi nấc: `50 + 45 × (tư chất / trần cảnh giới) + phẩm công pháp − độ khó`, kẹp 50–100 %. Tới đó thanh dừng; **mài** tiếp (rất chậm) hoặc luyện hóa thiên tài địa bảo.
- **Mini game** ở 50 %, một lần mỗi nấc; hỏng mất 10 %.
- **Qua đại cảnh giới:** ở nấc cuối, đầy các thanh và đã học công pháp cảnh giới sau đòi → làm bài phá quan → **bán bộ** (thanh phá quan 20 %) → tu thanh phá quan tới 100 % thì tự lên. Không có nút đột phá, không có điều kiện chỉ số riêng.

| Ranh | Thanh phá quan | Phải học trước |
|---|---|---|
| 4 → 5 | Cảm khí | một tâm pháp |
| 7 → 8 | Thông mạch đầu | một tâm pháp tầng 2 |
| 11 → 12 | Nén kình | một tâm pháp đạt nửa số tầng |
| 15 → 16 | Hợp khí năm hành | tâm pháp đủ năm hành |
| 18 → 19 | Câu thông thiên địa | công pháp cao nhất |

### A.4 Chỉ số tăng từ đâu (hai đường cùng chạy)

1. **Theo thanh:** mỗi chỉ số được kéo lên `F(n) + (F(n+1) − F(n)) × trung bình % các thanh`, **lấy giá trị lớn hơn** so với số đang có (không cộng dồn).
2. **Cộng thẳng khi làm việc** (tới trần của nấc):
   - tập, bao cát/mộc nhân, đứng tấn, mai hoa thung, chạy núi, ngâm thuốc, luyện nơi cực đoan, quán tưởng, một số việc thuê;
   - đánh nhau: trận người chơi tự đi đánh cho thân pháp, thể chất, cảm giác và chỉ số của binh khí;
   - trận thật với đối thủ từ nấc mình trở lên: 30 % được thêm một điểm, tối đa một lần mỗi tháng;
   - được thầy chỉ điểm.

   Dưới 80 % ngưỡng tăng ×1,5; vượt ngưỡng thì càng gần trần càng chậm. Lặp một việc trong tháng giảm dần (×0,6 mỗi lần).

### A.5 Được gì, mất gì

**Được**
- Linh hoạt: ở đâu cũng có việc hợp chặng để đẩy đúng thanh đang cần, không kẹt vì thiếu một loại nơi hay thiếu tiền mua thuốc.
- Ít luật phải nhớ: chọn thanh, làm việc, đầy thì lên. Hợp với người chơi phải chia tinh lực cho nhiều việc.
- Bình cảnh theo tư chất từng thanh vẫn tạo khác biệt giữa người với người.
- Chỉ số tăng nhờ cả tu luyện lẫn sống (làm việc, đánh nhau, rèn thân), người không theo đuổi thanh vẫn khỏe dần.
- Đã làm xong, có bộ kiểm, NPC dùng được.

**Mất**
- Ba thanh cùng cách đẩy nên việc chọn thanh ít ý nghĩa, trừ khi gặp bình cảnh.
- Hai đường tăng chỉ số «lấy lớn hơn» khó giải thích: người chơi khó biết phần cộng thẳng còn lại bao nhiêu.
- Các nấc trong một chặng dùng cùng bộ thanh.

---

## B. Phương án mới (chưa làm)

### B.1 Điều người dùng đã nói

- **[người dùng]** Mỗi cảnh giới gồm tu nội công và **các tiến trình** riêng; thêm các chỉ số chung và bình cảnh. Đạt chỉ số + các tiến trình + nội công thì mới đột phá được.
- **[người dùng]** Mỗi tiến trình có **kiểu hành động tu riêng**.
- **[người dùng]** Ví dụ Ngoại Luyện: luyện bì, luyện cốt và một thứ nữa; đủ ba + chỉ số = **viên mãn** → học tâm pháp, học xong + đủ chỉ số = **bán bộ** → đủ điều kiện thì **bấm đột phá** sang dải sau.
- **[người dùng]** Hành động làm tăng **tiến trình**, chỉ số tăng theo tiến trình. Tiến trình đầy thì làm thêm hành động đó không tăng chỉ số nữa.
- **[người dùng]** **Chiến đấu** vẫn giúp tăng một phần chỉ số như cũ.
- **[người dùng]** Tinh lực cố định 100. Buff tinh lực đổi thành giảm tiêu hao, các nguồn nhân với nhau. (Đã làm trong game, sàn ×0,5 tạm.)

### B.2 Luật chung [đề xuất]

1. Mỗi dải có vài tiến trình, mỗi tiến trình **3 tầng** (tạm).
2. **Song song, chặn lệch:** tiến trình nào cũng luyện được, nhưng không vượt tiến trình thấp nhất quá một tầng. *(Chưa chốt song song hay tuần tự.)*
3. **Nấc vẫn giữ,** tính từ tổng số tầng: đủ một lượt mọi tiến trình thì lên một nấc. Nhờ vậy chiến đấu, NPC, giá cả không phải viết lại.
4. **Chỉ số theo tiến trình:** mỗi tầng có sẵn một lượng chỉ số, lên bao nhiêu % nhận bấy nhiêu phần, cộng dồn.
5. **Bình cảnh nằm ở tiến trình** (từng tầng), do tư chất và công pháp. Chỉ số không có bình cảnh riêng.
6. Đang bị chặn lệch hoặc đã đầy thì hành động tương ứng làm mờ, không phí tiền thuốc.

### B.3 Ba nguồn chỉ số

| Nguồn | Cách cộng | Giới hạn |
|---|---|---|
| Tiến trình | theo % tiến trình | đúng lượng của dải |
| Chiến đấu (như A.4) | cộng thẳng, nhỏ | trần |
| **Tôi luyện** (dải 2 trở lên) | cộng thẳng: dược cấp cao, thác nước, hiểm địa | trần theo dải, khoảng 30 % (tạm); đồ phải đúng tầm dải |

**Việc cần làm nếu theo B:** ba nguồn **cộng vào nhau**, tức lưu riêng phần tiến trình và phần thêm (A đang lấy giá trị lớn hơn).

### B.4 Ba dải đầu [đề xuất]

**Dải Ngoại Luyện** (chưa có nội công)

| Tiến trình | Hành động | Nơi | Chỉ số chính mỗi tầng |
|---|---|---|---|
| Luyện bì | ngâm thuốc | hiệu thuốc, nhà | thể chất, bền bỉ |
| Luyện cốt | đánh mộc nhân | võ quán, sân nhà | sức mạnh |
| Luyện lực | việc nặng | chỗ thuê, ruộng, mỏ | bền bỉ, sức mạnh |

Luận võ, săn tính tiến độ cho cả ba, mỗi thứ một ít. Đủ 9 tầng + chỉ số → **viên mãn** → học tâm pháp đầu tiên → **bán bộ** → đột phá «Cảm khí».

**Dải Nội Tức**

| Tiến trình | Hành động | Được |
|---|---|---|
| Nội khí | nút «Tu luyện» (vận tâm pháp) | nội lực |
| Thức hải | tham ngộ, nghe giảng | chỗ giữ công pháp, tinh thần |
| Dẫn khí | luyện võ kĩ có vận khí | công, hiệu quả chiêu |

Tâm pháp lên tầng 2 → đột phá «Thông mạch đầu».

**Dải Thông Mạch** (đề xuất **tuần tự**)

Mỗi mạch một chặng, thông xong mới sang mạch kế, Nhâm Đốc sau cùng: (1) tích nội khí bằng nút «Tu luyện»; (2) chuẩn bị đan, thuốc dẫn mạch; (3) **xung mạch**, có thể thành hoặc bị thương. Thông mạch tăng cả thân thể ở mức nền; muốn hơn thì tôi luyện.

### B.5 Điều kiện đột phá và ngưỡng chỉ số [đề xuất]

Đủ tiến trình + tâm pháp + **ngưỡng chỉ số của dải** (xét một lần lúc đột phá). Ngưỡng đặt **cao hơn** mức tiến trình cho một chút, để phải bù bằng chiến đấu, tôi luyện, đan hoặc kỳ ngộ; đặt bằng đúng mức thì điều kiện thành thừa. Trang bị không tính.

**Dải Ngoại Luyện chưa có tôi luyện**, nên phần bù ở dải này chỉ còn chiến đấu, đan, kỳ ngộ. Cần cân: ngưỡng dải 1 thấp, hoặc cho dải 1 một nguồn bù.

Dải 1 đóng vai **hướng dẫn**: người chơi học rằng ngâm thuốc, mộc nhân, việc nặng làm thân khỏe lên. Dải sau, game chỉ báo «Nhục thân chưa đủ» và gợi ý nơi tôi luyện, không đặt thành thanh tu luyện nữa. Ngoại lệ: Hóa Kình vẫn có «Rèn gân», «Rèn da».

---

### B.6 Được gì, mất gì

**Được**
- Mỗi tiến trình có bản sắc: hành động, nơi chốn, chỉ số riêng; chọn luyện gì là một quyết định.
- Chỉ số có một đường chính dễ giải thích, và trần rõ.
- Mỗi dải có cấu trúc riêng; đột phá là mốc người chơi tự bấm.
- Nhiều chỗ để gắn nội dung: nơi tôi luyện, dược liệu theo tầm, thầy dạy.

**Mất**
- Nhiều luật hơn: tiến trình, tầng, chặn lệch, ba nguồn chỉ số, ngưỡng.
- Dễ kẹt: thiếu nơi hoặc thiếu tiền cho một tiến trình thì (nếu chặn lệch) các tiến trình kia cũng dừng.
- Cần nhiều nội dung hơn: mỗi tiến trình phải có nơi và cách làm ở đủ các vùng.
- Phải làm lại nhiều phần, NPC phải cân nhắc thêm, bản lưu cũ cần quy đổi.
- Chưa chơi thử.

---

## C. So nhanh

| | A (đang chạy) | B (mới) |
|---|---|---|
| Đơn vị tu | thanh theo nấc | tiến trình theo dải, 3 tầng |
| Hành động | việc nào cũng đẩy thanh đang chọn | mỗi tiến trình một kiểu |
| Chỉ số | theo thanh **và** cộng thẳng | theo tiến trình; cộng thẳng chỉ còn chiến đấu, tôi luyện |
| Luyện đầy rồi làm thêm | vẫn cộng tới trần | không tăng (trừ chiến đấu) |
| Đột phá | đầy thanh phá quan là tự lên | bấm đột phá, cần tiến trình + tâm pháp + chỉ số |
| Độ phức tạp | thấp | cao hơn |
| Công làm lại | không | `tu_hanh.js`, `cach_tu.js`, `chi_so.js`, cách tu của NPC, bộ kiểm, bản lưu cũ |

## D. Câu hỏi nên đem đi nghiên cứu

1. Tiến trình trong một dải: song song tự do, song song chặn lệch, hay tuần tự?
2. Ngưỡng chỉ số có đáng giữ, hay đủ tiến trình là đủ?
3. Trần tôi luyện 30 % có đủ để khác biệt mà không thành việc bắt buộc cày?
4. Thời gian: với tốc độ hiện tại, dồn cả tinh lực đánh mộc nhân thì riêng Ngoại Luyện (9 lượt 100 %) mất khoảng 29 tháng, chưa kể bình cảnh và việc kiếm sống. Con số này do tốc độ hiện tại, áp cho cả A lẫn B. Dài quá không?
5. Năm, sáu dải có đủ khác nhau về cách chơi không, hay chỉ đổi tên thanh?
6. NPC: cùng khung, tự cân nhắc việc nào lợi nhất; B nhiều điều kiện hơn thì NPC có bị kẹt hàng loạt không?
7. Có cách lai nào không, ví dụ giữ cách đẩy linh hoạt của A nhưng cho mỗi thanh một hành động «đúng bài» được thêm hệ số?
