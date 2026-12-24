# 189 — Màu của từng bản công pháp (4.4g)

Người dùng chốt 2026-12-24: tách phẩm và màu. Con số do Claude đặt, đều là **số tạm** (`MB.CF`).

## 1. Hai trục
| | Phẩm (hạ, trung, thượng, cực, thần) | Màu (trắng, xanh, tím, vàng, đỏ) |
|---|---|---|
| Thuộc về | tên công pháp, cố định | từng bản chép, là độ trọn vẹn của bản đó |
| Quyết định | khung uy lực, loại món ngộ hay món lõi | uy lực trong khung, giá sách, số món ngộ |
| Đổi được | không | được, giữ nguyên tầng |

Thần công chỉ có bản đỏ. Vẫn giữ phẩm cực.

## 2. Số
| Màu | Uy lực | Giá sách | Số món ngộ |
|---|---|---|---|
| Trắng | ×0,90 | ×0,6 | ×0,5 |
| Xanh | ×0,95 | ×0,8 | ×0,75 |
| Tím | ×1 | ×1 | ×1 |
| Vàng | ×1,05 | ×1,3 | ×1,5 |
| Đỏ | ×1,10 | ×1,7 | ×2 |

- Đỏ hơn trắng 22 %. Mỗi bậc phẩm liền nhau chênh 6–16 % ở chiêu, nên bản đỏ của phẩm dưới có thể bằng hoặc hơn bản trắng của phẩm trên.
- Tím bằng mức trước khi có màu. Ván cũ coi mọi môn đã học là bản tím.
- Uy lực gồm chiêu và bị động. Màu không đổi tốc độ tu, thức hải, điểm lĩnh hội.
- Số món ngộ làm tròn, ít nhất một. Món lõi của thần công và phẩm cực không đổi theo màu.

## 3. Bản ở đâu, màu gì
| Nguồn | Trắng / xanh / tím / vàng / đỏ (%) |
|---|---|
| Võ quán, Công Pháp Các: mỗi cuốn một bản, sáu tháng thay một lần | 35 / 35 / 20 / 8 / 2 |
| Nhà trưởng thôn | 70 / 30 / 0 / 0 / 0 |
| Tàng thư của môn: một bản cố định cả ván | 5 / 20 / 40 / 25 / 10 |
| Cơ duyên, bí cảnh, mô phỏng | 0 / 10 / 35 / 35 / 20 |
| Người có sẵn lúc tạo thế giới | 15 / 25 / 30 / 20 / 10 |
| Thầy dạy, đoạt của người khác, di vật của thầy | đúng màu của người đó |

## 4. Đổi bản
- Ở nơi bán hoặc tàng thư có bản tốt hơn môn mình đã học: trả phần chênh giá giữa hai màu.
- Thầy có bản tốt hơn: xin chỉ giáo, đủ thân thì được chép, mất 2 giờ.
- NPC: thầy ở cạnh có bản tốt hơn thì chép luôn (không mất gì nên không cần cân nhắc). Muốn mua thì cân nhắc `mb_nang`: mạnh thêm bao nhiêu phần trăm khi giao đấu (hàm sức chung, tính ở tầng với tới được) so với tiếc tiền; mỗi người sáu tháng xem một lần.

## 5. Đo (bản thử)
- Cùng nấc, cả bộ đỏ gặp cả bộ trắng: đỏ thắng 64 / 83 / 84 / 70 % ở Ngoại Luyện, Nội Tức, Thông Mạch, Hóa Kình.
- Thế giới 10 năm, làng 0 / 1 / 2 / 3: chết 148 / 186 / 135 / 146 (615; trước 4.4g 664), nấc trung bình 8,47 / 7,92 / 8,66 / 8,39, 0 lỗi JS, mọi ngưỡng đạt, món quý 31–33 mỗi năm. Số này gồm cả bản sửa lỗi NPC mất chuyến đi tìm cách ngộ (`tim_ngo.js`); chỉ riêng màu thì chết 655.
- NPC rất ít đổi bản: bốn năm mỗi làng 2–3 lần chép của thầy, 0–1 lần mua. Phần lớn thấy không đáng tiền.

## 6. Để ngỏ
- Tu ở bản rẻ cho đỡ tốn món ngộ rồi mới đổi bản tốt vẫn có lợi. Tạm chấp nhận, vì vẫn phải trả tiền chênh.
- Kẻ địch lạ (không phải NPC có tên) chưa có màu, tính như bản tím.
- Chưa hiện màu công pháp của NPC trong Sổ tay.
