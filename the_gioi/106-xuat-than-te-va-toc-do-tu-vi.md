# Xuất thân tệ, đi lên bằng hệ thống — tốc độ tu vi (2026-12-03)

> **[Định hướng đã chốt theo người dùng; §2–3 ĐÃ ÁP vào demo (số tạm).]** Nối: the_gioi/77, 105.

## 1. Định hướng
Xuất thân mặc định của người chơi **thật tệ**: lĩnh ngộ cực kém so với xung quanh, mọi thứ đều kém **trừ khí vận**; ngẫu nhiên có được hệ thống rồi dùng mô phỏng để đi lên. Không có hệ thống thì phải tụt lại rõ. Xuất thân khác (dễ hơn) có thể thêm.

## 2. Đã chốt và đã làm (2026-12-03)
**Nguyên tắc:** game lấy **chỉ số** làm chuẩn, không chia NPC / người chơi / thân phận.
| Việc | Code |
|---|---|
| Bỏ phần bù ×5 của riêng người chơi. Một thước chung `TH.CF.gioTu = 16` giờ tu mỗi giờ tinh lực cho cả hai (NPC vốn đã dùng 16) | `he/thang.js`, `he/nhu_cau.js` |
| Tu vi theo **việc** (trận, sự kiện, bí cảnh) không nhân thước giờ (trước người chơi ×5); NPC ở bí cảnh nay cũng tính ngộ tính | `he/thang.js`, `he/bi_canh.js` |
| Ngộ tính là chỉ số của nhân vật theo xuất thân: mặc định 13–17, thợ rèn 13–15 (bỏ hệ số ×1/3 áp cho "người chơi") | `he/npc_hq.js` |
| Tỉ lệ chuyên tâm, **nền 0,6 cho cả hai**: cần cù +0,25 · cầu đạo +0,2 · ham võ, nhẫn nại +0,1 · phóng túng −0,35 · kẹp 0,15–1 · đang bị thương ×0,3. Áp cho tinh lực dư (người chơi) và giờ nghỉ (NPC) | `he/thang.js`, `he/npc_hq.js` |
| Hấp thụ thưởng mô phỏng `hapTv` 12 → 40 để hệ thống vẫn mạnh theo thước mới | `he/hap_thu.js` |
| Sửa lỗi: trước tháng đầu ngộ tính người chơi chưa được gán (tính như 50) | `he/thang.js` |

## 3. Số đo sau khi sửa (một hạt)
Một hành động tĩnh toạ 3 giờ, cùng điều kiện, % thanh lên nấc kế:
| Nấc | Người chơi (ngộ 14–17) | NPC ngộ 45 | NPC / người chơi |
|---|---|---|---|
| 3 | 7,84 | 24,7 | 3,2 |
| 5 | 4,80 | 15,2 | 3,2 |
| 8 | 2,65 | 10,0 | 3,8 |

Một tháng (đã chặn đột phá khi đo để không cắt số):
| Nấc | NPC trung bình / giữa / mức 90 % | Người chơi để dư cả tháng | Hấp thụ mô phỏng cả tháng (khi kho còn) |
|---|---|---|---|
| 3 | 127 / 133 / 284 | 53 | 560 |
| 5 | 86 / 84 / 148 | 33 | 343 |
| 8 | 59 / 57 / 106 | 18 | 189 |
| 11 | 31 / 30 / 59 | 10 | 108 |

**Đính chính:** phép đo bản trước của tài liệu này loại NPC đã đột phá trong tháng nên báo tốc độ NPC thấp hơn thật nhiều ("nhanh hơn ≈ 2 lần"). Thực tế trước khi sửa NPC nhanh hơn ≈ 6–9 lần (127 / 86 / 59 so với 19,6 / 12 / 6,6). Đề xuất "×5 → ×2" cũ vì thế bỏ.

Bot hạt 7, 3, 21 (60 ngày): không lỗi JS.

## 4. Khác biệt người chơi / NPC
- **Giữ (người dùng chốt):** người chơi bị giới hạn làm lặp (0,6ⁿ, tối đa 4 lần / tháng / nơi), NPC không.
- **Đã bỏ:** luyện tầng và lĩnh hội công pháp của người chơi nay dùng cùng thước 16 giờ tu (`he/ky_nang.js`, `he/hap_thu.js`; thuần thục trong trận và chỉ điểm không nhân). Hấp thụ kĩ năng từ mô phỏng `hapKn` 12 → 40.
- **Còn, chờ 105:** NPC bỏ qua điều kiện đột phá; đệ tử NPC "làm việc" được tu theo chức vụ; cộng tag cầu đạo vào tu vi chỉ tính cho NPC.

## 5. NPC có tư chất và tự tìm công pháp tốt hơn (đã làm)
Trước: NPC lên tầng bộ đang có và học thêm ngẫu nhiên khi còn chỗ; hết thức hải thì không đổi được bộ, bộ cấp thấp giữ mãi.
| Việc (`he/npc_hq.js`, `he/nhu_cau.js`; số tạm) | Cách |
|---|---|
| Tư chất NPC theo loại | ngộ × 0,7 ± 20, suy từ hạt (không lưu); học mới phải đạt mức tư chất như người chơi |
| Giá trị một bộ | (bị động + 0,3 × hệ số chiêu) × độ hợp tư chất × giảm khi quá cảnh giới của bộ |
| Học thêm | còn ô và thức hải: lấy bộ giá trị cao nhất (thế lực → thầy → mua, mua phải đủ bạc) |
| Đổi bộ | hết chỗ: bộ mới hơn bộ yếu nhất ≥ 25 % thì học, xong bỏ bộ yếu (không học lại); giữ tâm pháp duy nhất |
| Nhu cầu | biết có bộ đáng đổi → nảy nhu cầu tham ngộ |

Đo 561 NPC sau 36 tháng, hai hạt, trước → sau:
| | Trước | Sau |
|---|---|---|
| Tổng bị động trung bình | 2,9 | 5,6 |
| Bộ đã quá cảnh giới của nó | 85 % | 34 % |
| Số bộ trung bình | 5,2 | 3,9 |
| Số lần đổi bộ / NPC (36 tháng) | 0 | ≈ 5,6 |
| Cảnh giới trung bình | 13,5 | 13,2 |
| Thời gian chạy cả phép đo (headless) | ≈ 39 s | ≈ 41 s |

**Cần canh:** bị động NPC gần gấp đôi → NPC mạnh hơn rõ trong trận. Chưa làm: NPC đi tới nơi khác để tìm học (chỉ dùng ba nguồn sẵn có).
Ghi nhận (có từ trước): NPC trung bình đi từ nấc 7 lên nấc 13 trong 3 năm.

## 6. Xuất thân mặc định (đề xuất cho 105)
Ngộ 13–17 (đã áp) · chỉ số gốc 6 thay 8 · tư chất binh khí 0–10 · ít bạc · khí vận 70–90. Luyện chỉ số không phụ thuộc ngộ; thưởng mô phỏng phải có cả chỉ số gốc.
