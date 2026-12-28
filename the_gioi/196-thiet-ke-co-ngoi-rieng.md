# 196 — Cơ ngơi riêng: dựng đất của mình, người thật làm (NHÁP, chờ duyệt)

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

## 3. Luật cốt lõi (đề xuất)

**Chiếm đất**
- Đứng tại một ô ngoài đồng, không có nơi nào sẵn, không phải ổ thủ lĩnh yêu thú → «Dựng cơ ngơi» (tạm 500 bạc).
- Ô thuộc điểm tài nguyên đang có thế lực giữ thì theo luật hiện có: nộp phần, thù sâu thì bị cấm (`the_luc_them.js`).
- Đợt đầu **chỉ một cơ ngơi**.

**Màn ô**
- Lưới 16 × 16; công trình chiếm 2×2 hoặc 3×3; đặt, dời tự do, dời không mất tiền.
- **Sảnh** đặt trước, cấp sảnh quyết số công trình và cỡ đất dùng được.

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

- Hiện mỗi người **một nhà** (`S.nhaO`) và **một người làm** cho cả nhà (`h.lam`). Cơ ngơi là bản ghi riêng (`S.gd.coNgoi`), công trình là danh sách có toạ độ, mỗi cái có chỗ làm. Nhà trong trấn giữ nguyên.
- Phần tính vườn, xưởng, lương đang gắn với bản ghi nhà: tách thành hàm nhận «công trình» để dùng chung.
- Màn mới: lưới ô nhìn từ trên, kéo để dời; điện thoại kéo cả bản đồ. Tranh công trình có sẵn trong `demo/anh_nen/dd/`.
- NPC chưa lập cơ ngơi ở đợt đầu.

## 7. Chia bước

| Bước | Làm | Thử được |
|---|---|---|
| C1 | Chiếm ô, màn ô, đặt và dời Sảnh, Nhà ở, Kho | Dựng, dời, lưu rồi nạp lại đúng chỗ |
| C2 | Người làm + Vườn, Ruộng, Xưởng | Thuê, qua vài tháng có sản lượng; cắt lương thì bỏ đi |
| C3 | Phòng gác, trộm, thú | Ô dữ bị phá nhiều hơn |
| C4 | Lập thế lực (thiết kế riêng) | — |

## 8. Bốn câu chờ quyết

| # | Câu | Mình đề xuất |
|---|---|---|
| 1 | Xây có mất thời gian không? | Có, 1–3 tháng, cần thợ |
| 2 | Nhà trong trấn còn giữ song song? | Giữ, làm chỗ ở khi xuống trấn |
| 3 | Điều kiện dựng cơ ngơi? | Chỉ cần bạc; khó nằm ở nuôi người |
| 4 | Được mấy cơ ngơi? | Một; chi nhánh để khi có thế lực |

Màn «Cơ nghiệp» (U6, `docs/superpowers/plans/2026-12-28-co-nghiep.md`) dùng tiếp được: bấm vào công trình nào thì mở nó.
