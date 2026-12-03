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
| Ngộ tính là chỉ số của nhân vật theo xuất thân: mặc định ~~13–17~~ **22–28** (xem §7), thợ rèn 22–26 (bỏ hệ số ×1/3 áp cho "người chơi") | `he/npc_hq.js` |
| Tỉ lệ chuyên tâm, **nền 0,6 cho cả hai**: cần cù +0,25 · cầu đạo +0,2 · ham võ, nhẫn nại +0,1 · phóng túng −0,35 · kẹp 0,15–1 · đang bị thương ×0,3. Áp cho tinh lực dư (người chơi) và giờ nghỉ (NPC) | `he/thang.js`, `he/npc_hq.js` |
| Hấp thụ thưởng mô phỏng `hapTv` 12 → 40 → **480** (§7) để hệ thống vẫn mạnh theo thước mới | `he/hap_thu.js` |
| Sửa lỗi: trước tháng đầu ngộ tính người chơi chưa được gán (tính như 50) | `he/thang.js` |

## 3. Số đo sau khi sửa (một hạt)
> Số ở mục này đo **trước §7** (chưa nhân 12 tu vi cần, ngộ người chơi 13–17).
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
Ngộ 22–28 (đã áp, §7) · chỉ số gốc 6 thay 8 · tư chất binh khí 0–10 · ít bạc · khí vận 70–90. Luyện chỉ số không phụ thuộc ngộ; thưởng mô phỏng phải có cả chỉ số gốc.

## 7. Làm chậm tu vi: võ đạo là việc cả đời (người dùng, 2026-12-03; số tạm)
Người thường luyện cả đời mới lên cao; người chơi lên nhanh **nhờ hệ thống**, nên không cần hạ tư chất quá sâu.

| Việc | Code |
|---|---|
| Tu vi cần mỗi nấc ×12 (`DP.CF.heCan`), cho cả NPC và người chơi | `he/dot_pha.js` |
| Ngộ người chơi mặc định 13–17 → 22–28 (chậm hơn NPC ngộ 45 khoảng 1,8 lần mỗi hành động) | `he/npc_hq.js` |
| Hệ thống tinh luyện: tu vi thu trong mô phỏng ×12 (`HT.CF.heThuong`), tối đa một nấc mỗi lần | `he/mo_phong.js`, `he/hap_thu.js` |
| Hấp thụ: `hapTv` 40 → 480, `hapBiDong` 2 → 24; kĩ năng không bị làm chậm (`hapBiDongKn` 2) | `he/hap_thu.js` |

**NPC sau 36 tháng** (% số NPC theo nấc; một hạt):
| Nấc | 1–4 | 5–7 | 8–11 | 12–15 | 16–18 | 19 |
|---|---|---|---|---|---|---|
| Lúc đầu | 22 | 34 | 44 | 0 | 0 | 0 |
| Trước ×12 | 1 | 0 | 15 | 77 | 7 | 1 |
| Sau ×12 | 4 | 39 | 54 | 2 | 0 | 0 |

**Ước lượng bằng công thức (chưa đo)** cho NPC ngộ 45, chưa tính đột phá hỏng: ≈ 7 năm tới nấc 8, ≈ 17 năm nấc 12, ≈ 37 năm nấc 16, ≈ 66 năm nấc 19.

**Kiểm:** bot hạt 7, 3, 21 (60 ngày) không lỗi JS. Thưởng mô phỏng ở nấc 3: một lần cho ≈ 26 % thanh (mô phỏng 16 ngày), một lần khác đủ **trọn nấc** (45 ngày); nhận vào kho, tu thường hấp thụ thêm đúng ×24, tĩnh toạ hấp thụ ≈ 1960 tu vi / giờ tinh lực (≈ 4 giờ cho nấc 3→4). Đầu game người chơi có hệ thống vì thế có thể lên gần một nấc mỗi tháng; nút chỉnh là `heThuong`. Chưa đo ở nấc cao và chưa xem giao diện.

## 8. Trần cảnh giới theo ngộ tính: BỎ (người dùng, 2026-12-03)
Làm game phức tạp thêm nhiều, ít ai chơi lâu đến mức cần chặn. Không đóng băng NPC.

## 9. Đo: NPC sinh hoạt và thời gian một tháng (2026-12-03, pane trình duyệt, ván thợ rèn)
**NPC sinh hoạt bình thường** (6 tháng, ≈ 6,3 hành động / NPC / tháng), % hành động: làm việc 32 · tu luyện 14 · đi chợ 13 · giao du 12 · học võ 12 · nghỉ 8 · tham ngộ 7 · tuần tra 3. Nguồn tu vi (% phần thanh): tu luyện 60 · học võ 24 · nghỉ 9 · việc 5 · tuần tra 2.

**Chuyển một tháng ≈ 770–790 ms:**
| Phần | ms | Ghi chú |
|---|---|---|
| Tự lưu (`luu.js`) | ≈ 365 | ghi 30 lần, mỗi lần ≈ 1,2 MB |
| Quan hệ từng cặp (`QH.ngay`) | ≈ 290 | 30 lần, so từng cặp trong mỗi nút |
| NPC chọn và làm việc (`TH.npcThang`) | ≈ 90 | |
| Còn lại | ≈ 35 | |

Một lần mô phỏng 53 ngày ≈ 680 ms (bản sao không tự lưu). Chụp / khôi phục thế giới ≈ 18 / 15 ms.

**Hướng tăng tốc đề xuất (1 và 2 đã làm, xem §10):** 1) lưu một lần mỗi tháng; 2) quan hệ cặp tính một lần mỗi tháng với xác suất gộp; 3) «mô phỏng nhanh»: NPC xa người chơi cập nhật thưa; 4) tính ngầm trước bằng luồng nền chỉ khi 1–3 chưa đủ (đắt, dễ lệch).

## 10. Đã tăng tốc: tự lưu và quan hệ cặp theo tháng (người dùng chốt, 2026-12-03)
| Việc | Code |
|---|---|
| Trong Sang tháng / đi nhiều ngày chỉ tự lưu một lần ở cuối | `luu.js`, `he/thang.js` |
| Quan hệ từng cặp tính một lượt mỗi tháng (`QH.CF.gop` 30; đặt 1 là về tính từng ngày). Mỗi cặp cùng nút gặp ≈ 27 lần trong lượt, tổng bể cộng dồn; xét gây chuyện chia 6 đợt, xác suất gộp 1 − (1 − p)ᵐ | `he/quan_he.js`, `he/xa_hoi.js` |
| Vẫn chạy hằng ngày: hảo cảm với người chơi phai, âm mưu tới hạn, kẻ thù tìm tới | |

**Đo (pane trình duyệt):** một tháng ≈ 770 → **155 ms**; phần quan hệ ≈ 280 → 25 ms; một lần mô phỏng ≈ 680 ms (53 ngày) → 223 ms (46 ngày).

**So hai cách trên cùng một thế giới, 12 tháng (từng ngày / gộp tháng):** bạn 321 / 319 · thù 56 / 54 · trộm 275 / 288 · thách đấu 442 / 448 · chết 10 / 10.
**Lệch còn lại:** chế giễu ít hơn rõ (≈ 68 → 26 vụ / 12 tháng); tin và đổi quan hệ nay đến theo đợt đầu tháng; một đợt tối đa một vụ mỗi chiều cặp. Hệ số bù trộm `XH.CF.trom.gop` 0,7 (tạm).

Bot hạt 7, 3, 21 (60 ngày): không lỗi JS.

