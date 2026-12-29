# 197 — Bản đồ và đất riêng: đề xuất, phản biện, hướng chốt (chờ người dùng duyệt)

> **Đã gộp vào `204` (2026-12-29).** Đọc `204`; file này chỉ để tra lại.

2026-12-28. Chưa code. Ba agent đề xuất độc lập rồi phản biện chéo một vòng. **Thay cho `196`** ở chỗ đặt đất riêng ngoài đồng (người dùng: thế gia nằm trong trấn, thành; 196 đi lệch).

## 1. Hiện trạng

| Tầng | Đang là gì |
|---|---|
| Bản đồ ngoài | Đã là lưới ô (83 × 127, mỗi ô 12,5 km): địa hình, sương mù, tài nguyên, thú. Mỗi nút chiếm một khối ô |
| Trong nút | Không phải bản đồ: màn phố chia tab, mỗi tab một hàng tranh công trình (`ui/gd_pho.js`) |
| Số địa điểm một nút (bản Đại Dực) | Thành 22–33; trấn 14–25; thôn 9–15; sơn môn 16–27; thế gia 14; vùng thú 4–8 |
| Thế gia | Đại Dực có một nút lãnh địa (NODE_41, Thẩm Gia), thế gia đó còn có tiệm trong thành. `data.js` còn các nút khuôn thế gia của nước khác |
| Nhà | Mỗi người một nhà; vườn, xưởng, trọ, trại, gác (xưởng xây được nhiều, còn lại một); một người làm chung. Khoảng 40 file dựa vào nhà |

Người dùng đã nói: công trình tự dời kiểu game nông trại, mỗi nhà cần người làm thật; bỏ mỗi người một nhà, ở chung nơi của thế lực hoặc không nhà; đất riêng tự mua, phát triển từ nghèo, trung, giàu đến thế gia; **trấn, thành, làng, tông môn tạm giữ nguyên**.

## 2. Đề xuất vòng 1

| | A — lối chơi: «Phủ trong phố» | B — trải nghiệm: «Phố là sa bàn» | C — kỹ thuật: «Lô đất trong nút» |
|---|---|---|---|
| Trong nút | Giữ màn phố | Đổi sang sa bàn nhìn từ trên, bố cục cố định | Giữ màn phố |
| Đất riêng | Một lô trong nút, lô hiếm | Lô trong khu phố | Một lô trong nút, hạn theo số nền nhà (8/20/40) |
| Lưới ô | Chỉ trong lô | Chỉ trong lô | Chỉ trong lô; vị trí chỉ để nhìn |
| Sản xuất lớn | Ruộng, mỏ, vườn lớn thành thẻ ngoại vi | Trong lô | Trong lô |
| Luật vị trí | Ba luật kề (kho–xưởng, gác–cổng, vườn–giếng) | Không | Không |
| Bắt đầu từ | Lát mỏng: một trấn, một lô, chơi 12 tháng | Lưới, rồi lô, rồi sa bàn | Tách chủ khỏi người ở, rồi lưới cho nhà hiện có |

Cả ba tự đi tới cùng một lõi: **đất riêng (kể cả phủ thế gia) là một lô trong nút; chỉ bên trong lô mới là bản đồ ô.**

## 3. Phản biện và trả lời

| Đề xuất bị bắt bẻ | Ai bắt | Lý do | Kết quả |
|---|---|---|---|
| B: sa bàn thay phố | A, C | Trái lời «tạm giữ nguyên»; 22–33 địa điểm cộng lô trên một hình là đúng cái ngợp; phải viết lại phố | **B rút**, để sau |
| C: hạn lô 8/20/40 | A | Đó là hạn của thời mỗi người một nhà; nhiều thế thì đất không khan | Số lô phải ít hơn, đo sau |
| C: làm lưới cho nhà hiện có trước | A, B | Xây trên mô hình sắp bỏ, người chơi thử đúng thứ đã bảo bỏ | **C nhận**: gộp lô đầu tiên với người làm thật |
| C: thế gia để tới bước cuối | A, B | Người dùng vừa bắt lỗi đúng chỗ thế gia | Một phủ thế gia phải có từ lát đầu |
| C: vị trí chỉ để nhìn | C tự nhận | Chỉ 5 loại công trình, lưới thành trang trí | C đề xuất **một** luật: gác che kho |
| A: ba luật kề | B, C | Không ai yêu cầu; chưa có giếng, cổng; NPC cũng phải biết xếp | **A rút** |
| A: ruộng, vườn lớn thành thẻ | B, C | Đẩy đúng phần sản xuất ra khỏi bản đồ, lô chỉ để ngắm | Vườn, ruộng nằm trong lô |
| A: hết lô thì ép mua | C | Mã chỉ bán lại nhà bỏ trống; ép mua là cơ chế mới | Hoãn |
| A: bậc nghèo không có đất | B | «Không nhà» khác «nghèo»; người dùng nói đất phải mua, bắt đầu từ nghèo | Nghèo là một lô nhỏ đã mua |
| B: lô tới 20 × 20 | C | Chỉ 5 loại công trình, lô trống hoác | 6 / 10 / 14, bậc thế gia chốt sau |

Rủi ro A nêu, không ai bác: **lượt là một tháng, xếp xong thì chỉ còn bấm qua lượt.** Chiều sâu phải đến từ người làm (công, tay nghề, lòng trung, bị lôi kéo), nguyên liệu và sức chứa.

Cảnh báo mã C nêu (đã thấy đúng ở `vuon.js`): hàm `chuNha` coi mọi người trong `h.ds` là chủ. Cho người ở chung vào `ds` thì họ thành đồng chủ; phải tách trước.

## 4. Hướng chốt đề nghị

1. **Màn phố giữ nguyên.** Thêm vào đó lô của mình (ghim ở «Lối tắt») và phủ thế gia, hiện như một công trình.
2. **Bấm vào lô mới mở bản đồ ô** nhìn từ trên. «Sửa bố cục»: bấm nhấc, bấm đặt, Esc huỷ, dời miễn phí.
3. **Bốn bậc**: nghèo 6×6, trung 10×10, giàu 14×14 (tạm), thế gia chốt sau. Lô ít hơn số nền nhà hiện nay.
4. **Sản xuất, kho, gác đều nằm trong lô**, mỗi công trình một người làm thật. Mỏ, ruộng lớn ngoài ô: để sau.
5. **NODE_41 vẫn là nút** (thế gia ở quê).

| Bước | Làm | Cổng kiểm |
|---|---|---|
| K0 | Tách chủ khỏi người ở | Kết quả mô phỏng y hệt trước |
| K1 | Lát mỏng sau cờ thử: một trấn, một lô 6×6, vườn, xưởng, kho, gác, người làm riêng; một phủ thế gia chỉ xem | Người dùng chơi 12 tháng; phần lớn tháng không có gì đáng quyết thì **dừng**, chưa bỏ nhà |
| K2 | Đất, bốn bậc, ở chung thế lực, bỏ nhà đại trà | Bot không lỗi; NPC không đói hàng loạt |
| K3 | NPC mua đất, lên bậc; thế gia có phủ trong trấn thành | Sau vài năm có phủ mới của NPC |

## 5. Còn để người dùng quyết

**Vị trí công trình trong lô có tác dụng gì không?**

| Lựa chọn | Được | Mất |
|---|---|---|
| Chỉ để nhìn (B) | Dời thoải mái, rẻ, NPC khỏi phải biết xếp | Lưới dễ thành trang trí |
| Một luật: gác che kho (C) — *đề nghị* | Xếp có ý nghĩa mà vẫn đơn giản | Thêm một luật; NPC dùng bố cục mẫu |
| Nhiều luật kề (A cũ) | Sâu nhất | Thành giải đố, NPC thiệt, tốn công |

Chưa ai kiểm: tranh công trình hiện có hợp góc nhìn từ trên tới đâu.
