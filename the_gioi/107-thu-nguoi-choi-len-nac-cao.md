# Người chơi có lên được nấc cao không (thử 2026-12-03)

> Thử bằng bot trong trình duyệt ẩn, **một hạt**, không sửa code game: xoá hết NPC (`NPCS.length = 0`, tắt mô phỏng NPC), bạc không giới hạn, tự chữa thương, người chơi ngộ 14, tư chất cao nhất 40/30/25, tự học Cường Thân Quyết + 2 bộ kiếm phổ biến, mỗi tháng làm đúng việc điều kiện đòi rồi tu và Sang tháng, mua tối đa 2 thuốc đột phá. Điều kiện "sự kiện" được ghi giả 1 lần / tháng. Kẹt quá 120 tháng thì ép lên để thử đoạn sau.

## 1. Trả lời
**Không. Hiện người chơi chỉ lên được tối đa nấc 14.** Ba điều kiện bị khoá cứng trong `he/dot_pha.js` ("chưa mở trong bản này"):
| Bước | Điều kiện chưa mở |
|---|---|
| 14 → 15 | tự sáng tạo một bộ võ học |
| 17 → 18 | võ kĩ cơ bản 100 % + hoàn thành nhân quả |
| 18 → 19 | thử thách trong mô phỏng |

NPC bỏ qua điều kiện đột phá (`NHQ.CF.boDk`) nên vẫn lên tới 15–19: người chơi bị chặn ở chỗ NPC đi qua.
Mô phỏng chạy cùng luật nên theo code cũng không vượt được (chưa chạy thử riêng).

## 2. Phụ thuộc vào gì
1. **Tu vi** đầy (đường tăng ×1,75 mỗi nấc, tốc độ theo ngộ tính và tâm pháp).
2. **Điều kiện đếm việc** ở đúng loại địa điểm (làm được hết, không cần NPC).
3. **Thắng trận**: 11→12 thắng 8 trận ngang nấc trở lên (5 × 1,5 khi sang đại cảnh giới) (+ 2 bộ võ đại thành) · 12→13 thắng 4 trận người cao nấc hơn · 14→15 thắng 3 trận.
4. **Tỉ lệ đột phá** 20–30 % ở nấc cao, hỏng thì mất 60 % tu vi.
5. **Chỉ số gốc:** chưa có (105 chưa làm); hiện chỉ có tư chất.
6. Tuổi thọ: chỉ NPC chết già (đọc code).

## 3. Số đo
| Đoạn | Tháng | Ghi chú |
|---|---|---|
| 3 → 11 | ≈ 65 | đi trơn, mỗi nấc 2–14 tháng |
| 11 → 12 | kẹt 120 | mới thắng 2/8 trận ngang nấc |
| 12 → 14 | ≈ 20 | |
| 14 → 15 | **khoá** | |
| 15 → 16 | 18 | khi ép qua 14 |
| 16 → 17 | kẹt 120 | tu vi đầy, thử 12 lần đều hỏng |
| 17 → 18 | **khoá** | |
Kể cả ép qua chỗ khoá, tới nấc 18 mất ≈ 586 tháng (≈ 49 năm).

Kiểm riêng:
- Tỉ lệ đột phá thật khớp tỉ lệ báo (150 lần: nấc 5: 48 / 49 %, 13: 23 / 19 %, 16: 23 / 27 %) → chuỗi hỏng ở 16→17 nhiều khả năng do xui, chưa loại trừ lỗi hạt ngẫu nhiên theo ngày.
- Đánh thú, **không công pháp** (40 trận): ngang nấc 11: 55 %, nấc 14: 33 %; cao hơn 1–2 nấc: 0 %. Có 3 bộ phổ biến thì cao hơn 1 nấc cùng đại cảnh giới thắng được một phần (nấc 12: 4/10), vượt đại cảnh giới gần 0 (0/114 ở nấc 11).

## 4. Va chạm khi bỏ NPC
- Không lỗi JS. Chỉ đánh dấu chết thì thế giới sinh NPC thay thế → phải làm rỗng danh sách.
- Mất: đối thủ người (chỉ còn thú hoang), thầy / thế lực dạy công pháp, hộ pháp (+10 % đột phá, thay điều kiện nấc 10).
- Các bước 3 → 11 không phụ thuộc NPC.

## 5. Hướng sửa (đề xuất)
105 đã chốt **bỏ bộ đếm, đột phá theo chỉ số**: làm 105 bước 1–3 là gỡ cả ba chỗ khoá lẫn điều kiện thắng trận, và áp được cùng cổng cho NPC. Nếu cần chơi thử ngay: tạm bỏ ba điều kiện "chưa mở".
