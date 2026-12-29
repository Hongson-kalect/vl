# 196 — Cơ ngơi riêng: dựng đất của mình, người thật làm (NHÁP, đã sửa theo góp ý 2026-12-28)

> **Đã gộp vào `204` (2026-12-29).** Đọc `204`; file này chỉ để tra lại.

> **Đã thay bằng `197`** (2026-12-28): không đặt đất riêng ngoài đồng; đất là một lô trong trấn, thành.

2026-12-28. Chưa code. Mọi con số là **tạm**.

## 1. Muốn gì

Người chơi chiếm một ô hoang ngoài bản đồ lớn, dựng cơ ngơi trên một màn ô vuông nhìn từ trên xuống (kiểu Clash of Clans, game nông trại): tự đặt, tự dời công trình; có nhà sản xuất, nhà kho. Khác các game đó: **không công trình nào tự chạy**, mỗi nhà cần người lao động thật (NPC có tính cách, đòi công, nghỉ việc). Về sau cơ ngơi là gốc để **mở thế lực riêng**.

**Không làm:** đồng hồ thời gian thực, trả tiền để nhanh, người chơi khác đánh phá; không biến trấn, thành hiện có thành bản đồ ô (người dùng: mọi nơi đều vậy thì ngợp).

## 2. Các hướng đã xét

| Hướng | Được | Mất | Chốt |
|---|---|---|---|
| 1. Cơ ngơi riêng trên ô hoang | Tự do dựng, hợp mở thế lực, không đụng trấn thành | Xa người, phải lo ăn ở cho người làm | **Làm trước** |
| 2. Lô trong trấn | Gần chợ, gần người | Chật, đụng cách vẽ phố hiện có | Bỏ |
| 3. Dựng cả trấn (khi làm chủ) | Tầm chơi lớn | Cần luật làm chủ trấn | Để sau, dùng lại màn ô của hướng 1 |

## 3. Luật cốt lõi

### 3.1 Chỗ ở (người dùng chốt 2026-12-28)

- **Bỏ «mỗi người một nhà».** Áp cho cả người chơi và NPC.
- Người thuộc thế lực nào thì ở **nơi ở chung** của thế lực đó. Làng, trấn, thành, tông môn đều tính là thế lực.
- Không thuộc đâu thì **không có nhà** (ngủ trọ, ngủ ngoài trời theo luật hiện có).
- Thành, trấn, làng, tông môn **tạm giữ cách hiển thị như hiện tại**.

### 3.2 Đất riêng (người dùng chốt)

- Muốn có đất riêng thì **tự mua**, rồi phát triển dần qua bốn bậc.
- Các **thế gia** đang có cũng là cơ ngơi cùng kiểu màn ô (đã dựng sẵn, chủ là NPC).

| Bậc | Lưới (tạm) | Có gì (tạm) |
|---|---|---|
| Nghèo | 8 × 8 | lều, một mảnh ruộng |
| Trung | 12 × 12 | nhà ở, kho, vườn |
| Giàu | 16 × 16 | xưởng, phòng gác, thêm người |
| Thế gia | 20 × 20 | võ trường, môn khách; mở được thế lực (mục 5) |

Lên bậc cần đủ bạc, đủ người, đủ công trình (ngưỡng viết ở kế hoạch bước đó).

**Mua đất** (đề xuất): mua một ô ngoài đồng từ thế lực đang giữ vùng ấy, sau đó nộp thuế hằng tháng. Ô của điểm tài nguyên có thế lực giữ thì theo luật hiện có (`the_luc_them.js`). Không mua được ổ thủ lĩnh yêu thú.

**Màn ô**
- Lưới theo bậc (bảng trên); công trình chiếm 2×2 hoặc 3×3; đặt, dời tự do, dời không mất tiền.
- **Sảnh** đặt trước; bậc của cơ ngơi quyết số công trình và cỡ đất.

**Công trình đợt đầu**

| Công trình | Việc | Người cần | Lấy từ cơ chế sẵn có |
|---|---|---|---|
| Sảnh | cấp cơ ngơi | — | mới |
| Nhà ở | chỗ ngủ, quyết số người ở được | — | mức chỗ ngủ, hao tinh lực |
| Kho | sức chứa lương, bạc, nguyên liệu | 1 thủ kho (không có thì dễ mất trộm) | kho nhà, trộm (`nha_h2.js`) |
| Vườn dược | trồng theo ô | 1–2 | `vuon.js` |
| Ruộng | ra lương ăn | 1–3 | `luong_thuc.js` |
| Xưởng | chế đồ, thu bạc | 1–3 | xưởng nhà |
| Phòng gác | bớt trộm, chống thú | 1–2 hộ viện | phòng gác, hộ viện |

Đợt sau: lò mỏ, bãi gỗ (theo tài nguyên của ô và ô kề), võ trường, phòng tàng công, quán trọ.

**Lao động**
- Mỗi công trình có chỗ làm riêng (thẻ người trên màn «Cơ nghiệp» đang làm).
- Tuyển bằng treo bảng hiện có: NPC tự cân nhắc (mô-đun `CN`), mặc cả công. Thêm một yếu tố hại: **xa quê, đường dữ**.
- Người làm ở lại cơ ngơi: cần chỗ trong Nhà ở, ăn lương trong Kho, nhận công hằng tháng. Thiếu một trong ba thì cân nhắc bỏ đi.
- Không người thì công trình **đứng yên**. Sản lượng theo bậc nghề người làm.

**Xây**
- Đề xuất: xây mất 1–3 tháng và cần thợ, có thanh tiến độ (câu hỏi 1).

**Nguy hiểm**
- Ô càng dữ thì tài nguyên càng nhiều, thú và cướp càng hay tới. Đợt đầu chỉ có trộm và thú phá một công trình (hỏng, tốn bạc sửa). Thế lực kéo tới đánh: để sau.

## 4. Đi xa thì sao

Cơ ngơi chạy theo tháng dù người chơi ở đâu, miễn có người làm và Kho còn lương, bạc. Xem được từ menu (chỉ xem); đặt, dời, thuê phải về tận nơi — theo lệ «menu chỉ xem, việc ra bản đồ».

## 5. Đường tới thế lực (chưa thiết kế)

Sảnh đủ cấp và đủ người → đặt tên, xin lập môn hoặc bang → người làm, người ở thành môn đồ → nối vào hệ thế lực sẵn có (quan hệ, mục tiêu, giành điểm). Viết riêng sau đợt 2.

## 6. Đụng gì trong mã

Bỏ nhà riêng là thay đổi **lớn**: khoảng 40 file `demo/he`, `demo/ui` đang đọc nhà (`nhaO`, `S.gd.nha`, `NHA.`), nhiều nhất là `nha_h2.js`, `nha_cua.js`, `thue_bang.js`, `vuon.js`. Những thứ đang treo vào nhà và phải chuyển chỗ:

| Đang treo vào nhà | Chuyển sang |
|---|---|
| Chỗ ngủ, hao tinh lực | nơi ở chung của thế lực, quán trọ, ngoài trời |
| Kho lương, bạc; trộm | người không đất: đeo theo người; có đất: Kho của cơ ngơi |
| Vợ chồng, con nhỏ chung nhà | ở chung nơi của thế lực hoặc cơ ngơi |
| Vườn, xưởng, trọ, trại của người chơi và NPC | câu hỏi 1 |
| Người làm, hộ viện, gia sư, tuỳ tùng | công trình trên cơ ngơi |
| Màn «Cơ nghiệp» (U6 bước 1) | mở khi bấm công trình trên cơ ngơi |

Phần tính vườn, xưởng, lương tách thành hàm nhận «công trình» để dùng chung. Cơ ngơi là bản ghi riêng (`S.gd.coNgoi`). Ván lưu cũ: nhà đổi ra bạc (bán theo giá hiện có).

## 7. Chia bước

| Bước | Làm | Thử được |
|---|---|---|
| C1 | Mua đất, màn ô, đặt và dời công trình (bậc nghèo) | Mua, dựng, dời, lưu rồi nạp lại đúng chỗ. Nhà cũ **chưa** bỏ |
| C2 | Người làm + ruộng, vườn, xưởng; lên bậc | Thuê, qua vài tháng có sản lượng; cắt lương thì bỏ đi |
| C3 | Bỏ nhà riêng: nơi ở chung, chuyển các thứ ở mục 6 | Bot chạy không lỗi; NPC không kẹt chỗ ngủ, không đói hàng loạt |
| C4 | NPC mua đất; thế gia có sẵn cơ ngơi | Sau vài năm có cơ ngơi mới của NPC |
| C5 | Trộm, thú; rồi lập thế lực (thiết kế riêng) | — |

Làm cơ ngơi chạy được trước, rồi mới gỡ nhà cũ, để game không gãy giữa chừng.

## 8. Câu chờ quyết

| # | Câu | Mình đề xuất |
|---|---|---|
| 1 | Vườn, xưởng, quán, trọ **trong trấn thành** của người và NPC đi đâu? | Vườn, xưởng chỉ còn trên đất riêng; quán, trọ trong trấn thuộc thế lực, người ta vào làm thuê |
| 2 | Xây có mất thời gian không? | Có, 1–3 tháng, cần thợ |
| 3 | Được mấy cơ ngơi? | Một; chi nhánh để khi có thế lực |

Đã chốt: cơ ngơi riêng trước (hướng 1); bỏ mỗi người một nhà; đất phải tự mua; bốn bậc nghèo → thế gia; trấn, thành, làng, tông môn giữ hiển thị.
