# 198 — Đất riêng: công trình, người làm, cơ chế (chờ duyệt)

> **Đã gộp vào `204` (2026-12-29).** Đọc `204`; file này chỉ để tra lại.

> Chỗ sai và cơ chế bổ sung: xem `199` (2026-12-28).

2026-12-28. Tiếp `197`, thay `196`. Chưa code. **Mọi con số là tạm** (vào `CF` khi làm), trừ số ghi «đang có».

## 1. Chốt nền

1. **Quán, tiệm, công đường của hệ thống không mua được.** Người chơi, NPC, việc và đường đi đang dựa vào chúng; đổi chủ là đổi cả trấn.
2. Vì vậy mỗi trấn, thành, thôn có **khu đất riêng**, tách khỏi phần công trình hệ thống. Không công trình nào chắn lô.
3. **Mỗi lô giữ sẵn chỗ cho cỡ lớn nhất** (16×16), mua rồi nới dần. Hàng xóm không bao giờ chặn đường lên bậc.
4. Muốn chen vào buôn bán thì **mở tiệm, trọ của mình** trên đất mình, giành khách với quán hệ thống.
5. **Hai nơi đặt được đất:** lô trong trấn, hoặc trại tự khai ngoài trấn. Được có cả hai *(Claude đề nghị, chưa hỏi lại)*.

```
Bản đồ lớn ─┬─► Trấn (màn phố như cũ)
            │      ├─ công trình hệ thống: giữ nguyên, không sửa
            │      └─ Khu đất: lô 1 · lô 2 · … ──► bấm lô ──► lưới ô của lô
            └─► Trại ngoài (một ô bản đồ lớn) ──► lưới ô của trại
```

Sau này làm trấn chủ: chế độ xây mở rộng ra cả khu đất rồi cả trấn. Để sau.

## 2. Đất

| | Lô trong trấn | Trại ngoài trấn |
|---|---|---|
| Có được bằng | Mua của quan phủ, giá = 1 / 2 / 3 lần giá nhà theo thôn / trấn / thành | Khai hoang: 2 tháng công + 0,3 lần giá nhà |
| Số lượng | Thôn 4, trấn 8, thành 16 lô | Mỗi nút tối đa 6 ô lân cận |
| Hằng tháng | Thuế đất + thuế công trình (đang có) | Không thuế |
| Nguy hiểm | Trộm (đang có) | Trộm ×2,5 (đang có), thú, **cướp** (mới) |
| Người làm | Công thường, có thể ở nhà mình | Công +30%, **bắt buộc có chỗ ở tại trại** |
| Lợi | Gần chợ, khách, quan hệ | Gần nguyên liệu, địa hình ô cho thêm sản lượng |

**Bốn bậc** (cả hai nơi dùng chung):

| Bậc | Lưới | Người làm tối đa | Điều kiện nâng |
|---|---|---|---|
| Nghèo | 6×6 | 3 | Mua đất |
| Trung | 10×10 | 8 | 1 lần giá nhà + 6 tháng không lỗ |
| Giàu | 13×13 | 15 | 3 lần + có Sảnh + 8 người làm |
| Thế gia | 16×16 | 30 | 8 lần + danh vọng + quan phủ công nhận (trong trấn) hoặc đủ hộ vệ đánh lui cướp (ngoài) |

## 3. Công trình

Ô = rộng×sâu. «Phí» tính theo giá nhà (G). Xây mất 1 tháng; dời miễn phí.

| Công trình | Ô | Phí | Từ bậc | Số tối đa (4 bậc) | Người làm | Việc làm ra |
|---|---|---|---|---|---|---|
| Sảnh | 2×2 | 0,5 G | Trung | 0/1/1/1 | Quản sự (không bắt buộc) | Tiếp khách; quản sự tự phân việc, mua giống |
| Nhà ở | 2×2 | 0,3 G | Nghèo | 1/3/5/10 | — | Chỗ ở 3 người; hết chỗ thì không tuyển thêm được người ở lại |
| Kho | 2×2 | 0,3 G | Nghèo | 1/2/3/4 | — | Sức chứa; đầy thì hàng mới bỏ |
| Vườn dược | 2×2 | 0,5 G *(đang có)* | Nghèo | 1/3/6/10 | 1 người trồng | Dược liệu (dùng lại `vuon.js`) |
| Ruộng | 3×3 | 360 bạc *(đang có, «trại»)* | Nghèo | 1/2/4/8 | 1–3 nông | Lương thực, nuôi người làm trước, dư thì bán |
| Xưởng rèn | 3×2 | 0,5 G | Nghèo | 1/1/2/3 | 1 thợ rèn + phụ | Sửa, rèn binh khí |
| Đan phòng | 3×2 | 0,5 G | Trung | 0/1/2/3 | 1 đan sư | Luyện đan |
| Tiệm | 2×2 | 0,5 G | Trung, chỉ trong trấn | 0/1/2/4 | 1 chưởng quỹ | Bán hàng trong kho, giá cao hơn bán sỉ |
| Nhà trọ | 3×3 | 0,5 G | Trung | 0/1/1/2 | 1 tiểu nhị | Tiền phòng (đang có) |
| Phòng gác | 1×2 | 0,5 G | Nghèo | 1/2/4/6 | 1–2 hộ vệ mỗi phòng | Chặn trộm, chống cướp |
| Sân luyện *(đợt sau)* | 3×3 | 1 G | Giàu | 0/0/1/2 | 1 võ sư | Bồi dưỡng đệ tử, gia đinh thành hộ vệ |
| Tường, cổng | viền | theo bậc | — | tự có | — | Trông khác theo bậc |

Lô nghèo 36 ô: Nhà ở, Kho, Vườn, Xưởng, Gác hết 20 ô, còn 16 ô mà ruộng cần 9: **không đủ chỗ cho tất cả**, phải chọn.

**Một luật vị trí duy nhất** *(chờ bạn duyệt)*: Phòng gác che các ô cách nó tối đa 2. Kho được che thì xác suất mất đồ giảm nửa. Ngoài ra vị trí chỉ để nhìn. NPC dùng bố cục mẫu.

## 4. Người làm

**Chỉ số dùng lại, không thêm thanh mới:**

| Chỉ số | Nguồn đang có | Ảnh hưởng |
|---|---|---|
| Nghề (y, đan, rèn) bậc 0–5 | `nghe_phu.js` | Được làm việc gì; bậc đồ tối đa |
| Tư chất nghề | `nghe_phu.js` | Tốc độ lên nghề |
| Tu vi (nấc) | NPC | Sức hộ vệ; mức công đòi |
| Tính cách | `tinh_cach.js` | Ăn bớt, bỏ việc, chịu nguy hiểm |
| Quan hệ với chủ | quan hệ NPC | Lòng trung; bị lôi kéo khó hay dễ |
| Công một tháng | `luong`, `thue_bang.js` | Chi phí; thấp quá thì bỏ |

**Mới, một chỉ số:** «quen tay» của trồng trọt, buôn bán, coi trọ (bậc 0–5, lên theo số tháng làm), dùng chung cách tính bậc với ba nghề đang có.

**Sản lượng tháng** = mức gốc công trình × (1 + 0,15 × bậc nghề hoặc quen tay). Không có người làm thì công trình **đứng**.

**Việc người làm tự cân nhắc** (đều qua `CN`, không xúc xắc cổng):

| Hành động | Lợi | Hại |
|---|---|---|
| Nhận việc | Công, chỗ ở, học nghề | Đường xa, nguy hiểm, làm thuê người thấp hơn |
| Đòi tăng công | Thêm bạc | Mất lòng chủ, mất việc |
| Bỏ việc | Chỗ khác trả hơn | Mất chỗ ở |
| Ăn bớt | Bạc | Bị bắt, mất quan hệ |
| Ở lại đánh khi bị cướp | Ơn với chủ | Thương, chết |

## 5. Cơ chế liên quan

1. **Mua, khai, nâng bậc:** làm tại chỗ trên bản đồ («menu chỉ xem, việc ra bản đồ»). Sổ Cơ nghiệp chỉ xem.
2. **Tuyển người:** bảng treo sẵn có (`thue_bang`). Trại ngoài treo bảng ở trấn gần nhất.
3. **Ăn, ở:** người ở lại ăn từ Kho; thiếu thì trừ công bằng tiền ăn.
4. **Bán hàng:** bán sỉ cho tiệm hệ thống (giá thấp) hoặc qua Tiệm của mình. Cầu mỗi vùng có hạn, nhiều tiệm thì chia khách (cách `suc` đang dùng).
5. **Trộm:** dùng `NHA.chan` sẵn có.
6. **Cướp (mới, chỉ trại ngoài):** toán cướp, NPC xấu **cân nhắc** của trong kho với sức hộ vệ rồi mới đến. Thủ được hay mất là kết quả có xác suất. Người chơi ở tại trại thì tự đánh.
7. **Nơi ở:** lô của mình, lô của chủ, chỗ ở chung của thế lực, hoặc không nhà. Bỏ phát nhà cho mọi hộ.
8. **NPC mua đất:** người đủ bạc tự cân nhắc (lợi: thu, danh, chỗ ở; hại: vốn chôn, thuế, cướp). Thế gia trong trấn là lô bậc Thế gia có sẵn.
9. **Chủ chết hoặc bỏ:** lô về người thừa kế, không có thì về quan phủ; trại thành đất hoang, công trình hỏng dần.

## 6. Thứ tự làm

| Bước | Làm | Cổng kiểm |
|---|---|---|
| K0 | Tách chủ nhà khỏi người ở (`chuNha`) | Mô phỏng y hệt trước |
| K1 | Một trấn sau cờ thử: một lô 6×6; Nhà ở, Kho, Vườn, Xưởng, Gác; người làm thật; một phủ thế gia chỉ xem | Chơi 12 tháng, phần lớn tháng phải có việc đáng quyết, không thì dừng |
| K2 | Bốn bậc, đủ công trình, bỏ phát nhà | Bot không lỗi, NPC không đói hàng loạt |
| K3 | NPC mua đất, nâng bậc | Sau vài năm có lô NPC mới |
| K4 | Trại ngoài, cướp, hộ vệ, Sân luyện | Trại không hộ vệ bị đánh, có hộ vệ giữ được |

Chưa làm: trấn chủ xây cả trấn, mua ép lô của người khác, môn phái riêng từ sơn trại, lợi khi đặt công trình kề nhau.

## 7. Chờ người dùng

1. Luật «gác che kho» (§3).
2. Có cả lô trong trấn và trại ngoài cùng lúc (§1.5).
3. Số lô mỗi nơi và bốn cỡ đất (§2).
