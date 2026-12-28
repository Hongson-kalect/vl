# Phong cách từng loại binh khí (2026-12-28)

Đọc trước khi dựng đòn cho một vũ khí. Trình tự mỗi loại: chốt phong cách → lọc đòn đang có → dựng đòn riêng → đòn chung lấy sau.
Người dùng yêu cầu (2026-12-28): «xác định style của từng loại vũ khí, để từ đó có thể dùng lại cái nào từ animation đang có, và thêm animation đặc trưng hoặc vẽ thêm nếu style các loại đang có không phù hợp».

## Binh khí có trong game
Đếm võ kĩ theo `tu_chat_can.khoa` trong `the_gioi/du_lieu/ky_nang_*.json` (159 võ kĩ).

| Loại | Võ kĩ | Vài tên | Hình 3D |
|---|---|---|---|
| Đao | 41 | Phách Phong Đao, Bá Hải Đao, Sơn Tặc Đao, Huyết Sát Đao | ✅ |
| Kiếm | 38 | Thanh Phong Kiếm, Linh Xà Kiếm, Cửu Cung Kiếm | ✅ |
| Thương | 37 | Quân Trận Thương, Hộ Tiêu Thương, Săn Thú Thương, Mã Thương | ✅ |
| Quyền | 16 | La Hán Quyền, Bát Cực Quyền, Phục Hổ Quyền | không cần |
| Côn (`gay`) | 12 | Tề Mi Côn, Phục Ma Côn, Khất Hành Bổng Pháp | ✅ |
| Chùy | 8 | Chấn Địa Chùy, Liên Hoàn Chùy, Thần Ma Trọng Phủ Quyết | ✅ (chưa có rìu) |
| Đoản (`doan`) | 7 | Linh Xà Chủy, Phán Quan Bút Pháp, Thiết Phiến Công | ✅ chủy thủ, bút, quạt |
| Cung | 0 | chưa có võ kĩ | ✅ hình, chưa có tên bắn |

Vì vậy thứ tự làm đổi thành: **thương → côn → đoản → chùy → cung** (trước là đoản đầu tiên).

Biến thể thấy trong tên võ kĩ, chưa vẽ: loan đao lưỡi cong (Sa Hành Loan Đao, Hải Đạo Loan Đao), đao võ sĩ (Võ Sĩ Đao Pháp), kiếm rút nhanh (Cư Hợp Trảm), tam tiêm thương, lang nha, trọng phủ (rìu lớn), phân thủy thứ, ngân châm.

## Phong cách
| | Tầm | Nhịp | Đường lực | Tay | Thế thủ | Chân | Người xem phải thấy |
|---|---|---|---|---|---|---|---|
| Kiếm | vừa | nhanh, liền, không khựng | mũi dẫn, cổ tay đổi hướng | một tay, tay kia giữ thăng bằng | mũi chĩa địch, đứng cao | bước nhẹ, lướt, nhảy | nhanh và chính xác |
| Đao | vừa | lấy đà chậm, nhát nhanh, trôi theo đà | cạnh sắc, vai và hông kéo, bị đao lôi đi | một tay, hai tay khi bổ | vác bên vai | tấn rộng, thấp | nặng, dữ |
| Thương | dài nhất | rút ngắn, lao một nhịp, rút ngay | thẳng theo cán, từ chân sau qua tay sau | hai tay, cán trượt qua tay trước | nghiêng người, đốc ở hông, mũi chĩa địch | lết nửa bước, bước dài lúc đâm | giữ địch ở xa |
| Côn | dài | dồn dập, hai đầu thay nhau | vòng tròn, đầu này kéo đầu kia | hai tay nắm giữa, đổi đầu | côn chéo trước người | đổi chân trái phải | kín, không hở bên nào |
| Chùy | vừa | chậm nhất, có quãng gồng | đầu chùy kéo cả người, dừng khi chạm đất | hai tay, tay phải trượt từ gần đầu chùy xuống đốc | đầu chùy chống đất hoặc tựa vai | tấn rất rộng, xoay cả người | mỗi đòn là một lần nện |
| Đoản: chủy thủ | ngắn nhất | nhanh nhất, nhiều nhát ngắn | khuỷu và hông, tay không vung rộng | một tay, tay kia túm, gạt | thấp, tay kia che trước, dao giấu sau | áp sát, lách ra hông, sau lưng | liều, áp sát |
| Đoản: bút | ngắn | chấm, dừng, chấm | mũi bút vào huyệt | một tay, tay kia kiếm chỉ | thẳng lưng, bút trước ngực | bước nhỏ, vòng quanh | điềm tĩnh, đúng điểm |
| Đoản: quạt | ngắn | thong thả rồi bất ngờ | xoè để gạt, gập để điểm, cạnh nan để cắt | một tay | quạt che nửa mặt hoặc trước ngực | xoay người | phong lưu mà hiểm |
| Quyền | sát người | liên hoàn | hông và vai | hai tay | tay che mặt | trụ, đá | đã có |
| Cung | rất xa | kéo căng, nín, buông | lưng và vai mở ra | tay trái giữ cung, tay phải kéo dây | nghiêng người, cung hạ | lùi, xoay, quỳ bắn | căng rồi buông |

## Dùng lại, bỏ, thêm
Động tác thân dùng chung cho mọi vũ khí: đi, chạy, lùi, trúng đòn, ngã, dậy, lộn, né. Đao có thế vác, vũ khí cán có `theCan` tự đổi sang hai tay ở đầu và cuối.

| Loại | Dùng lại được | Không hợp, bỏ | Đòn riêng |
|---|---|---|---|
| Đao | bổ, chéo xuống, chéo lên, quét ngang, hất, nhảy bổ | đâm từ trái, nện cả cây, nhảy chém lên, gạt cổ tay | ✅ 8 đòn (lô 7) |
| Thương | chỉ bước chân: chạy của «kéo đao quay chém», bước dài | mọi nhát chém một tay của kiếm, đao; xoay tròn lướt chém | ✅ lô 8: thủ thế, đâm giữa, gạt vòng rồi đâm, đâm ba nhát, đè rồi bật lên, quật cán, quét cả cây, hồi mã thương, ngồi thụp đâm chân, giơ cán đỡ. Còn nên có: nhảy đâm xuống, đâm xoay cán, đánh đốc, múa thương |
| Côn | của thương: quật cán, quét cả cây, giơ cán đỡ, đè rồi bật lên (đổi chỗ nắm vào giữa) | đâm ba nhát, hồi mã thương, đòn kiếm | múa côn hai bên, đánh hai đầu liên hoàn, quét chân rồi xoay, chống côn đá, thọc đốc ra sau, điểm côn |
| Đoản | của quyền: đấm, móc, khuỷu, né, túm áo (thay nắm đấm bằng dao); đâm giữa, đâm thấp của kiếm, rút ngắn bước | mọi nhát chém rộng, bổ, nhảy bổ, nện, hai tay | đâm liên hoàn áp sát, lách ra sau lưng cứa cổ, cầm ngược đâm xuống, lăn vào đâm chân, đỡ rồi khoá tay đâm, phóng dao; bút: điểm huyệt ba chỗ; quạt: xoè gạt rồi gập điểm |
| Chùy | nện cả cây và nện đầu xuống đất của kiếm (hợp hơn ở đây), bổ cắm đất rồi giật lên của đao, quật cán của thương | mọi đòn nhanh, đâm, đổi hướng giữa chừng | vung vòng lấy đà rồi nện, xoay cả người ném đà, hất ngược từ đất, nện đất rung, kéo lê, húc bằng đầu chùy |
| Cung | né, lộn, lùi, quỳ | mọi nhát chém | kéo bắn đứng, bắn nhanh, quỳ bắn, bật lui bắn, xoay người bắn, đánh bằng cánh cung |

## Cách dựng vũ khí cán (`goc_can_dai.js`)
- Đặt bằng chỗ hai tay nắm (P tay phải trước, G tay trái sau), không đặt bằng góc khớp. Cán luôn đi qua hai tay, nên không thể hở tay.
- Hai tay chụm lại là cán lao ra, tách xa là cán rút về. Khi quét, chụm hai tay gần đốc để lấy tầm.
- `goc_nv.js` tự đẩy cán ra khỏi bụng, ngực, đùi và giữ hai đầu cán trên mặt đất.
- Quay người khi cầm thương: giữ mũi chĩa về địch, người quay quanh cây thương. Để cả cây quay theo người thì mũi đi 90 m/s, mắt không theo kịp.
- Hình và số đo ở `goc_vukhi.js` (`VK`): `dai`, `s` đốc tới tay phải lúc thủ, `trai` đốc tới tay trái.
