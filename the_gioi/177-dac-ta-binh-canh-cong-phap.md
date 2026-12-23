# 177 — Công pháp: tham ngộ, bình cảnh tầng bằng tài nguyên và tích luỹ (đặc tả, 2026-12-22)

> **Trạng thái: bản nháp; người dùng chốt cả 2 câu §8 theo đề xuất (2026-12-22); §3.7 (giới) chờ xem lại; CP1 đã code 2026-12-23 (§9), CP2 chưa.** Nối K3 (`150` §3, `bi_tich.js`), `ky_nang.js`, `155` §3.1, `157`, `176` §14–§15. Mọi số **tạm**.
> Người dùng 2026-12-22: «Công pháp có nên tốn tài nguyên để tham ngộ, đột phá không nhỉ? Hoặc theo điều kiện tích lũy như đánh gì đó, đạt gì đó,... mình nghĩ là nên có».

## 1. Đích
Lên tầng công pháp có **lý do để đi**: săn đúng loài thú, tới đúng nơi, đánh đúng người, tìm đúng món. Hiện nay tầng chỉ tăng theo giờ luyện (`KN.tu`), trần theo bậc nơi (`TRAN_TANG`), không tốn gì và không đòi gì.

## 2. Hiện trạng (đếm `DATA_HE.ky_nang`)
- 488 kỹ năng: 191 có 4 tầng, 281 có 5 tầng, 16 thần công 12–15 tầng. Có `binh_khi` (kiếm 38, đao 41, thương 37, quyền 16, gậy 12…), `nguyen_to` (hoả, thuỷ, lôi, âm, quang, phong, băng, thổ, mộc, vô), `pham` (hạ → thần), `nguon` (phổ biến, văn hoá, quốc gia, thế lực 206, thần công).
- Học mới: sách hoặc thầy cho sẵn 30 % thanh lĩnh hội, phần còn lại tĩnh toạ / tham ngộ (K3, đã code, chưa test).

## 3. Thiết kế

### 3.1 Ba phần, chỉ phần giữa có cổng
1. **Lĩnh hội** (học mới, K3): giữ như đã chốt. Không đòi thêm.
2. **Luyện tầng thường:** giữ theo giờ luyện. **Không bắt tốn tài nguyên**; tài nguyên chỉ là **trợ lực** tuỳ chọn (trà ngộ đạo, hương tĩnh tâm, đan theo dải): nhanh hơn ×1,3–1,6. Lý do: nếu mỗi giờ luyện đều tốn món thì người chơi và NPC nghèo đứng yên, đúng nỗi «khắc nghiệt» người dùng muốn bớt (`155` §3.2c).
3. **Bình cảnh tầng:** công pháp 4–5 tầng có **2 bình cảnh**: trước tầng 3 («tiểu thành») và trước tầng cuối («viên mãn»). Thần công 12–15 tầng: mỗi 4 tầng một bình cảnh. Đầy thanh tầng mà chưa qua bình cảnh thì đứng ở đó, không mất gì.

### 3.2 Qua bình cảnh: đủ 2 trong 3 đường
Mỗi bình cảnh cần **2 trong 3** thứ dưới. Không có đường cứng duy nhất, nên không ai bị kẹt vì một món không có ở vùng mình.

| Đường | Là gì | Ví dụ |
|---|---|---|
| **Tài nguyên** | Món «ngộ» theo phẩm và hệ: hạ dải 1, trung 2, thượng 3, cực 4, thần 5 (thêm một dòng «Ngộ công pháp» vào bảng `THANG` `155` §3.1, sinh bằng script) | Hoả Diễm Chưởng (hạ, hoả): một vật hệ hoả dải 1, như vật rớt thú hệ hoả |
| **Tích luỹ** | Một điều kiện theo loại kỹ năng (§3.3), đếm dần trong lúc chơi | 5 trận thắng có dùng chiêu này với đối thủ không kém mình quá một nấc |
| **Chỉ điểm** | Thầy biết công pháp này, hoặc thủ toạ phong cùng hệ (`176` §14.3), chỉ điểm một lần | Đệ tử kiếm phong được thủ toạ chỉ điểm kiếm pháp |

Bình cảnh viên mãn của công pháp phẩm thượng trở lên cần **cả 3**.

### 3.3 Điều kiện tích luỹ theo loại (sinh bằng luật từ dữ liệu, không viết tay từng môn)
| Loại | Tiểu thành | Viên mãn |
|---|---|---|
| Võ kỹ (có `binh_khi`) | Thắng 5 trận có dùng chiêu, đối thủ ≥ nấc mình − 1 | Thắng một người dùng **cùng binh khí** mạnh hơn mình, hoặc 3 trận sinh tử |
| Công pháp (có `nguyen_to`) | Luyện 10 ngày ở nơi hợp hệ (hoả: địa hoả, núi lửa; băng: hàn đàm; thuỷ: sông hồ; mộc: rừng; lôi: núi cao, mùa bão…, đọc cờ địa lý `165` §3.1) | Hạ một yêu thú cùng hệ ở bậc tương ứng (`157`) hoặc hấp thụ vật rớt của nó |
| Tâm pháp | Đạt nấc cảnh giới bắt đầu của tầng sau | Qua một biến cố tâm cảnh: sống sót trận sinh tử, đột phá đại cảnh giới, mất người thân (đã có trong sổ sự) |
| Không hệ, không binh khí | Luyện 30 ngày | Thắng một trận đại tỉ hoặc tỉ võ có ghi danh (`156` §3.8, `154` E2) |

Bộ đếm gọn: mỗi người chỉ giữ đếm cho **kỹ năng đang chú tâm** và các kỹ năng đang vận (`S.kn_tu`, `S.kn_van`), không đếm mọi kỹ năng.

### 3.4 Đột phá viên mãn có gì
Qua bình cảnh viên mãn: công pháp đạt tầng cuối như hiện nay, cộng một hiệu ứng nhỏ cố định của môn. Chọn hướng chính / nghịch (`175` TQ4) và mini game lưới (TQ12) **không làm ở đây**, để sau EA.

### 3.5 NPC cùng luật
- NPC có cùng bộ đếm và cùng 2 trong 3. Khi bình cảnh chặn, `CN` cân nhắc đi tìm đường dễ nhất với mình: mua hoặc đổi cống hiến món ngộ (kho thế lực có món theo **chủ tu** của thế lực, `176` §15.2), đi săn đúng hệ, xin thầy / thủ toạ, đến nơi hợp hệ. Dùng lại hành động `tham_ngo` đã có ở `chon.js`; không viết công thức riêng.
- **Chưa chắc:** trận của NPC ngoài màn hình có ghi đủ «thắng, dùng chiêu gì, đối thủ nấc nào» chưa. Nếu chưa, đếm thô theo kết quả các việc đã có (săn, tỉ thí, tranh đoạt, sinh tử). PC kiểm.

### 3.6 Người chơi thấy gì
Ở công pháp đang chú tâm: «Bình cảnh tiểu thành: 1 / 2», ba dòng đường với trạng thái (có món / thiếu món; 3 / 5 trận; chưa có thầy). Gợi ý nơi theo điều đã biết (`158`).

### 3.7 Công pháp theo giới (người dùng 2026-12-22)
- Dữ liệu chưa có thẻ giới (tên kỹ năng không cho biết). Thêm trường `gioi` sinh bằng luật:
  - **`chi:nam` / `chi:nu`:** công pháp riêng (`rieng`) của thế lực có luật tổ chỉ nhận một giới (`176` §15.1). Người khác giới **không lĩnh hội được**.
  - **`nghieng:nam` / `nghieng:nu`** («thuần dương», «thuần âm»): khoảng 5 % công pháp và tâm pháp phẩm trung trở lên, chọn bằng script và sửa tay tên khi viết nội dung. Người khác giới học được nhưng chậm ×0,5 và **dừng ở tiểu thành**.
  - Còn lại không giới hạn.
- NPC cùng luật: `CN` không chọn học công pháp mình không lĩnh hội được; thầy không dạy cho người khác giới khi công pháp `chi:`.
- Người chơi thấy trên sách và ở tàng kinh: «chỉ nữ đệ tử», «thuần dương, nữ tu khó thành».

## 4. Chia đợt
| Đợt | Việc | Phụ thuộc | Cỡ (ngày) |
|---|---|---|---|
| CP1 | Bình cảnh 2 mốc, 2 trong 3, bộ đếm, sinh điều kiện theo luật, dòng `THANG` «Ngộ công pháp», giao diện công pháp | K3 test xong, `155` R1 | 5 |
| CP2 | NPC đi tìm đường qua `CN`; kho thế lực theo chủ tu | CP1, `176` §15 | 2 |

## 5. Đo (DOL)
- Người chơi bot cày: bình cảnh không chặn quá 20–40 ngày game với kỹ năng phẩm hạ / trung.
- NPC 30 năm: tỉ lệ kỹ năng viên mãn ở NPC không giảm quá một nửa so với trước (không làm NPC tụt hẳn).
- Ít nhất 30 % lần qua bình cảnh dùng đường tích luỹ (để đường đi săn, đi nơi có ý nghĩa).

## 6. Rủi ro
- Cày trận dễ để đếm: điều kiện đòi đối thủ không kém quá một nấc.
- Món ngộ hệ hiếm ở Đại Dực: mỗi hệ phải có ít nhất một nguồn dải 1–3 ở bản thử (`172` `tam_dd` cho dải cao).

## 7. Code dự kiến
`ky_nang.js` (`KN.tu` dừng ở mốc), mới `he/binh_canh_cp.js` (bộ đếm, xét 2 trong 3), dữ liệu sinh ở `tools/he/x01`.

## 8. Cần người làm game quyết
1. ✅ **Người dùng chốt 2026-12-22: «Theo đề xuất».** Luyện tầng thường không bắt tốn tài nguyên, chỉ bình cảnh mới đòi (2 trong 3).
2. ✅ **Người dùng chốt: Có 1** (+7 ngày): người chơi gặp nó từ giờ chơi đầu, và nó cho lý do đi săn, đi nơi, gia nhập thế lực.

## 9. CP1 đã làm (2026-12-23)
- Code: `demo/he/binh_canh_cp.js` (`BCP`, tắt bằng `?bcp=0`), chặn ở một chỗ `KN.duTang`; món ngộ do `tools/he/x29_thang_tai_nguyen.js` sinh vào `DATA_HE.thang.ngo_cp`; giới ở `the_gioi/du_lieu/cong_phap_gioi.json`, gắn vào kĩ năng lúc chạy x01. Ca `dot22`.
- Chỗ đặc tả để trống, đặt tạm: «trận sinh tử» của người chơi = thắng đối thủ hơn nấc, hoặc thắng khi máu còn ≤ 30 %; viên mãn thưởng +10 % bị động của môn; hệ không có món nào trên bản đồ của ván thì nhận thêm món vô hệ (bản thử Đại Dực: âm, phong, băng dải 1; thuỷ, băng dải 3).
- Chưa có phong và thủ toạ (`176` §14.3) nên thay bằng người trên cùng thế lực, hơn 2 nấc, giỏi môn cùng hệ.
- Chưa làm: trợ lực tuỳ chọn (Trà Ngộ Đạo, Trầm Hương) chưa có tác dụng.
- Đo 3 làng bản thử, 360 tháng: NPC viên mãn 45,6 / 45,5 / 47,9 % số bộ (trước: 59,9 / 57,7 / 56,9 %; đích: không giảm quá nửa); khoảng 60 % lần qua có dùng tích luỹ (đích ≥ 30 %). Đích «người chơi không kẹt quá 20–40 ngày» **chưa đo**, chờ chơi thử.
- Võ kĩ và công pháp viên mãn hiếm hơn hẳn (khoảng 15–20 % so với tâm pháp 50 %), vì NPC chưa tự đi tìm trận hay thú hợp hệ: việc của CP2.
