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
- **[người dùng]** Ví dụ Ngoại Luyện: luyện bì, luyện cốt và một thứ nữa; đủ ba + chỉ số = **viên mãn** → học tâm pháp, học xong + đủ chỉ số = **bán bộ** → đủ điều kiện thì **bấm đột phá** sang dải sau. *(Sau đó người dùng chốt: thanh đầy là đại viên mãn, không xét chỉ số riêng.)*
- **[người dùng]** Hành động làm tăng **tiến trình**, chỉ số tăng theo tiến trình. Tiến trình đầy thì làm thêm hành động đó không tăng chỉ số nữa.
- **[người dùng]** **Đánh nhau tăng cả hai: thanh tu luyện và mức thành thạo công pháp.** Tôi luyện cũng đẩy thanh. Không việc nào cộng chỉ số riêng. Người đánh nhiều hơn người chỉ ngồi tu là ở **công pháp và mức thành thạo**, không ở cảnh giới.
- **[người dùng]** Tinh lực cố định 100. Buff tinh lực đổi thành giảm tiêu hao, các nguồn nhân với nhau. (Đã làm trong game, sàn ×0,5 tạm.)
- **[người dùng]** Về sức mạnh chỉ **dải** là quan trọng. Công pháp yêu cầu thuần theo **chỉ số** và **điều kiện nêu rõ** nếu có (ví dụ «đã đả thông Nhâm Đốc»), không theo nấc.
- **[người dùng]** Ví dụ dải sau mạnh gấp đôi dải trước (1,0 → 2,0): các thanh chia nhau 0,6; luyện bán bộ 0,2; đột phá 0,2.
- **[người dùng]** Các thanh phải tách riêng, phân biệt rạch ròi để hệ cảnh giới không sát và nhàm.

### B.2 Sức mạnh trong một dải

Lấy sức đầu dải là 1,0, đầu dải sau là 2,0.

| Đoạn | Làm gì | Được thêm | Sức lúc xong |
|---|---|---|---|
| 1. Các tiến trình | luyện từng thanh, thứ tự tùy ý | 0,6 chia đều (ba thanh thì mỗi thanh 0,2) | 1,6 |
| 2. **Đại viên mãn** | mọi thanh đầy (đã qua hết bình cảnh) | mở đoạn 3 | 1,6 |
| 3. Luyện bán bộ | học tâm pháp dải sau, luyện một thanh riêng; quá nửa thì được gọi là **bán bộ** | tăng dần tới 0,2 | 1,8 |
| 4. Đột phá | luyện thành thì bấm đột phá | 0,2 | 2,0 |

- Thanh tăng 1 % thì sức tăng 1 % phần của thanh đó. Không nhảy bậc trong dải.
- Kìm lại chưa đột phá thì giữ 1,8.
- Đột phá chỉ bấm được khi thanh bán bộ đầy.
- Mỗi dải chỉ có **một lượt** thanh, không chia tầng: Ngoại Luyện là ba thanh, rồi thanh bán bộ, rồi đột phá.
- **Không có điều kiện chỉ số riêng.** Thanh đầy thì chỉ số của dải đã đủ.

**Nấc** không còn là bậc sức mạnh. NPC, yêu thú và các chỗ đang đọc số nấc nhận một con số suy ra từ tiến độ; chỉ dùng nội bộ hoặc làm tên gọi (sơ, trung, hậu kỳ). Cải mệnh trong game đã cho theo đại cảnh giới nên khớp sẵn.

**Công pháp** yêu cầu chỉ số và điều kiện nêu rõ (đã đả thông Nhâm Đốc, đã bán bộ Thông Mạch…). [đề xuất] Môn nào không được để người dải dưới học thì ghi thẳng điều kiện dải, vì chỉ xét chỉ số thì người tôi luyện nhiều có thể với tới.

### B.3 Thanh phải khác nhau [đề xuất]

| | Luyện bì | Luyện cốt | Luyện lực |
|---|---|---|---|
| Làm gì | ngâm thuốc: tốn tiền | mộc nhân: tốn công, cần chỗ tập | việc nặng: kiếm được tiền |
| Chỉ số chính | thể chất | sức mạnh | bền bỉ |
| Đặc tính mở dần | khó chảy máu | đòn nặng hơn | lâu đuối sức |
| Gỡ kẹt | dược liệu tốt | thầy chỉnh tư thế | nghỉ, ăn đủ chất |

- Đặc tính mở khi thanh đầy: ba thanh là ba lần trong một dải.
- Không cần chặn lệch: dồn một thanh thì có đặc tính sớm, muốn đại viên mãn vẫn phải làm đủ.
- **Đã có trong game:** bình cảnh riêng từng thanh, gỡ bằng mài hoặc vật theo hành; mini game ở 50 %. **Chưa có:** đặc tính khi đầy thanh, cách gỡ kẹt khác nhau về kiểu.

### B.3b Một đường chỉ số duy nhất

- Chỉ số của cảnh giới chỉ đến từ **thanh, bán bộ, đột phá**.
- Chiến đấu, tôi luyện (dược cấp cao, thác nước, hiểm địa), việc nặng… đều là **cách đẩy thanh** của dải đang ở. Thanh đầy thì các việc đó không tăng chỉ số nữa.
- Các việc đang cộng thẳng chỉ số ở A (bao cát, đứng tấn, mai hoa thung, chạy núi, quán tưởng, luyện nơi cực đoan, được thầy chỉ điểm) phải được gán vào một thanh hoặc bỏ.
- **Khác nhau giữa người cùng cảnh giới** nằm ở công pháp, mức thành thạo, cải mệnh, trang bị. Game đã có sẵn: công pháp dùng trong trận được cộng thành thạo.

### B.4 Ba dải đầu [đề xuất]

**Dải Ngoại Luyện** (chưa có nội công)

| Tiến trình | Hành động | Nơi | Chỉ số chính |
|---|---|---|---|
| Luyện bì | ngâm thuốc | hiệu thuốc, nhà | thể chất, bền bỉ |
| Luyện cốt | đánh mộc nhân | võ quán, sân nhà | sức mạnh |
| Luyện lực | việc nặng | chỗ thuê, ruộng, mỏ | bền bỉ, sức mạnh |

Luận võ, săn tính tiến độ cho cả ba, mỗi thứ một ít. Đủ ba thanh → **đại viên mãn** → học tâm pháp đầu tiên, luyện thanh «Cảm khí» (bán bộ) → đầy thì đột phá.

**Dải Nội Tức**

| Tiến trình | Hành động | Được |
|---|---|---|
| Nội khí | nút «Tu luyện» (vận tâm pháp) | nội lực |
| Thức hải | tham ngộ, nghe giảng | chỗ giữ công pháp, tinh thần |
| Dẫn khí | luyện võ kĩ có vận khí | công, hiệu quả chiêu |

Đại viên mãn → tâm pháp lên tầng 2, luyện thanh «Thông mạch đầu» → đột phá.

**Dải Thông Mạch** (đề xuất **tuần tự**)

Mỗi mạch một chặng, thông xong mới sang mạch kế, Nhâm Đốc sau cùng: (1) tích nội khí bằng nút «Tu luyện»; (2) chuẩn bị đan, thuốc dẫn mạch; (3) **xung mạch**, có thể thành hoặc bị thương. Thông mạch tăng cả thân thể, không chỉ nội lực và tinh thần.

### B.5 Hệ quả cần biết

- Hai người cùng đại viên mãn một dải có **chỉ số cảnh giới như nhau**.
- Giữa dải, họ khác nhau theo thanh nào đầy trước (chỉ số và đặc tính).
- Dải 1 đóng vai **hướng dẫn**. Hóa Kình vẫn có «Rèn gân», «Rèn da» như thanh tu luyện.

### B.6 Được gì, mất gì

**Được**
- Sức mạnh dễ giải thích: mỗi % tiến trình là một phần sức; không còn cảnh luyện nhiều mà vẫn đứng nấc thấp.
- Mỗi tiến trình có bản sắc: hành động, nơi chốn, chỉ số riêng; chọn luyện gì là một quyết định.
- Mỗi dải có cấu trúc riêng; đột phá là mốc người chơi tự bấm.
- Nhiều chỗ để gắn nội dung: nơi tôi luyện, dược liệu theo tầm, thầy dạy.

**Mất**
- Nhiều luật hơn: tiến trình, đặc tính, bán bộ, bán bộ.
- Ít bậc lớn (5 dải có tiến trình), một dải kéo dài nhiều chục tháng.
- Đại viên mãn đòi đủ mọi thanh: thiếu nơi hoặc thiếu tiền cho một thanh thì không đi tiếp được.
- Cần nhiều nội dung hơn: mỗi tiến trình phải có nơi và cách làm ở đủ các vùng.
- Phải làm lại nhiều phần, NPC phải cân nhắc thêm, bản lưu cũ cần quy đổi.
- Chưa chơi thử.

---

## C. So nhanh

| | A (đang chạy) | B (mới) |
|---|---|---|
| Đơn vị tu | thanh theo nấc | tiến trình theo dải |
| Bậc sức mạnh | 19 nấc | dải; trong dải tăng liên tục |
| Công pháp đòi | nấc | chỉ số + điều kiện nêu rõ |
| Hành động | việc nào cũng đẩy thanh đang chọn | mỗi tiến trình một kiểu |
| Chỉ số | theo thanh **và** cộng thẳng, lấy giá trị lớn hơn | chỉ theo thanh, bán bộ, đột phá |
| Chiến đấu cho gì | đẩy thanh, cộng chỉ số, thành thạo công pháp | đẩy thanh, thành thạo công pháp |
| Luyện đầy rồi làm thêm | vẫn cộng tới trần | không tăng chỉ số |
| Đột phá | đầy thanh phá quan là tự lên | đại viên mãn (đủ thanh) → bán bộ → bấm đột phá |
| Độ phức tạp | thấp | cao hơn |
| Công làm lại | không | `tu_hanh.js`, `cach_tu.js`, `chi_so.js`, cách tu của NPC, bộ kiểm, bản lưu cũ |

## D. Câu hỏi nên đem đi nghiên cứu

1. Tiến trình trong một dải: song song tự do (đang đề xuất) hay tuần tự (mạch có thể tuần tự)?
2. Ba thanh một dải có đủ nội dung cho một dải dài không?
3. Bỏ đường cộng thẳng chỉ số thì chiến đấu và các việc rèn thân còn đủ đáng làm khi thanh đã đầy không?
4. Thời gian: một dải dài bao lâu? Theo tốc độ hiện tại (dồn cả tinh lực đánh mộc nhân, mỗi thanh 100 %), ba thanh cộng thanh bán bộ khoảng 13 tháng, chưa kể bình cảnh và việc kiếm sống. Độ dài thanh là con số chỉnh được.
5. Năm, sáu dải có đủ khác nhau về cách chơi không, hay chỉ đổi tên thanh?
6. NPC: cùng khung, tự cân nhắc việc nào lợi nhất; B nhiều điều kiện hơn thì NPC có bị kẹt hàng loạt không?
7. Có cách lai nào không, ví dụ giữ cách đẩy linh hoạt của A nhưng cho mỗi thanh một hành động «đúng bài» được thêm hệ số?
