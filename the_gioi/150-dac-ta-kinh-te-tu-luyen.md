# Kinh tế tu luyện: giá chuẩn, chỗ tiêu, công pháp dùng một lần (đặc tả, 2026-12-20)

> **K1, K2 đã code (duyệt 2026-12-20; sửa lỗi và đo 2026-12-21, `test_case/kinh_te_tu_luyen.md`). K3 đã code 2026-12-21 theo chốt §5 câu 1 (`demo/he/bi_tich.js`), CHƯA chạy trong trình duyệt, chưa đo.** Số là **tạm**. Đo: nấc TB chậm 9–11 % sau 5 năm, 25 % sau 20 năm. **Chưa đạt:** tiền gửi vẫn tăng sau năm 10 (1,45 → 5,26 triệu ở năm 20).

## 1. Đích (chốt 2026-12-20, lời người làm game)

«Tiền của người tu luyện gần như thiếu để bung xoã, còn để ăn uống như người thường thì dư.» Kèm: nguyên liệu tu luyện tăng mạnh, sinh hoạt giữ rẻ, nơi tu luyện tốt phải trả phí, công pháp dùng một lần.

## 2. Hiện trạng (đo 10 năm, một hạt)

| Đại cảnh giới | Thu nhập / tháng | Cơm nhà | Quán | Của dành (trung vị: túi + gửi) |
|---|---|---|---|---|
| 1 | 150 | 18 | 38 | 1.234 |
| 2 | 270 | 33 | 68 | 3.093 |
| 3 | 480 | 58 | 120 | 11.002 (~23 tháng thu) |
| 4 | 870 | 105 | 218 | 10.890 |
| 5 | 1.575 | 189 | 395 | 15.396 |

Tiêu trong 10 năm: ăn 11,1 triệu · nguyên liệu 6,6 · phí tu 2,6 · thuế 1,4. Tiền gửi còn đọng 12,2 triệu.

**Vì sao phình:**
- **Giá ăn tính theo thu nhập** (0,2–2,5 lần), nên lên cảnh giới thì ăn đắt theo, và NPC ăn xa hoa rất nhiều.
- **Chỗ tiêu cho tu luyện bị trần**: vật tu hành tối đa 1 món mỗi thanh mỗi tháng, giá thấp (dải 3: 160 bạc món thường, thu 480). Có tiền cũng không tiêu thêm được.
- **Không có nơi tu tốn tiền.** Công pháp NPC tự học không mất gì.
- **Ít nhất bốn hệ giá rời nhau:** đan (`dan.js`), vật tu hành (`tu_hanh.js`), nguyên liệu theo kho (`gia_vat.js`), vật hỗ trợ đột phá (`dot_pha.js`), cộng tiệm ở địa điểm.

## 3. Thiết kế

### 3.1 Một thước giá
Mọi giá tu luyện tính bằng **số tháng thu nhập của dải** `T(d)`: giá = hệ số × T(d). Một bảng duy nhất `GIA` (dải × công dụng × phẩm), các hệ trên đọc từ đó; chênh theo kho giữ nguyên biên đang có.

| Món | Phổ thông | Ít gặp | Hiếm | Rất hiếm |
|---|---|---|---|---|
| đan tăng tu, vật phá bình cảnh | 0,5 T | 1 T | 3 T | 8 T |
| tăng căn cốt, ngộ tính | | | 6 T | 12 T |
| đan đột phá đại cảnh giới | | | 6 T | 18 T |
| bí tịch công pháp | 2 T | 4 T | 12 T | 36 T |

### 3.2 Sinh hoạt rẻ
Giá ăn, trọ **không nhân theo thu nhập nữa**: cố định theo mức sống (bằng giá dải 1 hiện nay: cơm nhà 18, quán 38, tửu lâu 75, xa hoa 190), chỉ đổi theo khan hiếm lương thực. Linh thực của tu sĩ cao (có tác dụng tu) tính vào bảng §3.1, không tính là ăn thường.

### 3.3 Muốn tiêu là tiêu được
- Bỏ trần «1 món mỗi tháng»; giới hạn bằng **đan độc / nhờn thuốc** đang có (dược lực hấp thụ, trần M) và bằng tiền.
- Nhịp đích: tu hết sức cần **khoảng 2–3 lần thu nhập**; tu chay (không tiền) vẫn tiến, chậm bằng khoảng một nửa.

### 3.4 Nơi tu luyện trả phí
| Nơi | Tốc độ | Phí / tháng |
|---|---|---|
| ở nhà, chỗ thường | ×1 | 0 |
| tĩnh thất (trấn trở lên, võ quán, tông môn) | ×1,3 | 0,3 T |
| linh địa (điểm tài nguyên đang có chủ) | ×1,7 | 1 T |

Chủ là thế lực, phí vào ngân khố; thành viên trả bằng cống hiến. Chỗ có hạn suất. «Phí tu» 5 % hiện nay bỏ, thay bằng khoản này. NPC tự cân nhắc qua `CN`.

### 3.5 Công pháp dùng một lần
- Bí tịch / ngọc giản là **món**, một người học xong thì mất.
- NPC học công pháp mới phải **có bí tịch hoặc có thầy**, như người chơi; không còn tự học không mất gì.
- Công pháp đã học vẫn giữ, luyện lên tầng không cần lại bí tịch.
- **Chốt 2026-12-21 (lời người làm game):** «Thầy có thể dạy trực tiếp. Cơ chế cửa hàng cũng là mua sau đó lĩnh hội thì tăng 1 chút thanh lĩnh hội, cuốn sách cũng mất, khi lĩnh hội đủ thì có thể trang bị trong chiến đấu. Thầy cũng tương tự, cũng sẽ tăng 1 chút thanh lĩnh hội tương tự như dùng vật phẩm cửa hàng.»
- **Đã code (K3, `bi_tich.js`, tắt `?bt1=0`; số tạm):**
  - Giá bí tịch theo bảng §3.1 (hạ 2T, trung 4T, thượng 12T, cực 36T; T theo dải của sách). Sách nhập môn của trưởng thôn giữ nửa giá cũ (người chơi khởi đầu 60 bạc).
  - Dùng sách (mua xong là đọc) cho sẵn **30 %** (chốt giữ 30 %) thanh lĩnh hội, sách mất; thầy dạy lần đầu cũng **30 %**, mỗi tháng sau dạy tiếp thêm 30 % (người chơi xin lại thầy; NPC: thầy cùng nút tự dạy). Phần còn lại lĩnh hội như cũ (tĩnh toạ / tham ngộ). Đủ thanh mới thành công pháp, vận được trong trận.
  - NPC: sách bản môn không còn miễn phí: đổi bằng điểm cống hiến (`p.diemCH`, cùng thước vật tu hành), thiếu thì trả bạc vào ngân khố thế lực; sách phổ biến trả bạc. Trả bạc phải chừa 3 tháng cơm. Thầy dạy không mất gì.
  - Giữ nguyên: di vật khi thầy chết (trò học ngay một món, chốt 2026-12-16), chỉ điểm (30 %), cơ duyên / bí cảnh, công pháp sẵn có lúc sinh NPC.

## 4. Thứ tự làm

| Đợt | Nội dung | Đạt khi |
|---|---|---|
| K1 | bảng giá chuẩn, sinh hoạt cố định | mọi món đọc một bảng; ăn thường ≤ 15 % thu nhập dải 1 |
| K2 | bỏ trần mua, nơi tu trả phí | của dành trung vị ≤ 3 tháng thu; tiền gửi đi ngang sau năm 10 |
| K3 | bí tịch một lần, NPC phải mua hoặc bái thầy | không còn đường học không mất gì |

Mọi đợt: tất định, nạp lưu, bot không lỗi; đo nấc trung bình sau 20 năm.

**Rủi ro:** NPC chậm hẳn (nhiều người kẹt cảnh giới thấp). Đề xuất chấp nhận **chậm tối đa 25 %** so hiện nay; vượt thì hạ hệ số §3.1.

## 5. Cần người làm game quyết

1. ~~**Truyền thụ trực tiếp** (thầy, chỉ điểm) khi công pháp dùng một lần~~ **Đã chốt 2026-12-21:** thầy dạy trực tiếp được; mỗi lần dạy tăng một phần thanh lĩnh hội như dùng sách (xem §3.5). Chốt thêm 2026-12-21: **giữ 30 %** mỗi cuốn / mỗi buổi dạy, phần còn lại tự lĩnh hội. **K3b đã code 2026-12-21** (`bi_tich.js`): ở cơ sở thế lực mình (Công Pháp Các / tàng kinh, không phải võ quán hay trưởng thôn), người chơi là thành viên thấy cả sách bản môn không công khai, đổi bằng cống hiến theo cùng thước NPC (`TLV.diem`), thiếu điểm thì trả bạc vào ngân khố. Sách khác mua ở đó cũng theo thước này (trước đó dùng `KTE.chQuy`).
2. Mức chậm chấp nhận được (đề xuất 25 %).
