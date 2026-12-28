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
| Côn | của thương: quật cán, quét cả cây, giơ cán đỡ, đè rồi bật lên (đổi chỗ nắm vào giữa) | đâm ba nhát, hồi mã thương, đòn kiếm | ✅ lô 9: thủ thế, đánh hai đầu ba nhát, múa kín hai bên, xoay trên đầu quật ngang, thọc rồi gõ, quét chân, thọc đốc ra sau rồi bổ, chống côn đá, hất từ đất lên, gạt hai bên rồi đẩy |
| Đoản | của quyền: đấm, móc, khuỷu, né, túm áo (thay nắm đấm bằng dao); đâm giữa, đâm thấp của kiếm, rút ngắn bước | mọi nhát chém rộng, bổ, nhảy bổ, nện, hai tay | đâm liên hoàn áp sát, lách ra sau lưng cứa cổ, cầm ngược đâm xuống, lăn vào đâm chân, đỡ rồi khoá tay đâm, phóng dao; bút: điểm huyệt ba chỗ; quạt: xoè gạt rồi gập điểm |
| Chùy | nện cả cây và nện đầu xuống đất của kiếm (hợp hơn ở đây), bổ cắm đất rồi giật lên của đao, quật cán của thương | mọi đòn nhanh, đâm, đổi hướng giữa chừng | vung vòng lấy đà rồi nện, xoay cả người ném đà, hất ngược từ đất, nện đất rung, kéo lê, húc bằng đầu chùy |
| Cung | né, lộn, lùi, quỳ | mọi nhát chém | kéo bắn đứng, bắn nhanh, quỳ bắn, bật lui bắn, xoay người bắn, đánh bằng cánh cung |

## Ba loại thiên về vẻ đẹp: kiếm Nhật, quạt, song kiếm (phân tích 2026-12-28, chưa dựng)
Ba loại đẹp theo ba kiểu ngược nhau: kiếm Nhật đẹp ở chỗ **đứng yên**, quạt đẹp ở chỗ **mở ra**, song kiếm đẹp ở chỗ **không dừng**. Dựng cùng một nhịp là mất cả ba.

| | Kiếm Nhật | Quạt sắt | Song kiếm |
|---|---|---|---|
| Võ kĩ có trong game | 3, đều của Phù Hải / Hải Đạo: Cư Hợp Trảm, Cư Hợp Kiếm, Võ Sĩ Đao Pháp | 1: Thiết Phiến Công (khoa `doan`, cạnh bén, có chảy máu) | **chưa có võ kĩ nào** |
| Nhịp | nín lâu, một nhát 2–3 khung, nín lâu, tra vỏ chậm | thong thả như múa, gập «tách» một cái rồi điểm rất nhanh | đều, liền, hai tay lệch nhau nửa nhịp |
| Đường lực | hông xoay đẩy chuôi ra, tay trái kéo vỏ ngược lại | cổ tay và cẳng tay, thân xoay theo | vai và eo xoay, hai lưỡi đuổi nhau thành vòng số tám |
| Thế thủ | kiếm **trong vỏ** ở hông trái, tay phải hờ trên chuôi, hạ thấp, nhìn địch | quạt xoè che nửa mặt, hoặc gập trước ngực, tay kia sau lưng | một kiếm chĩa trước, một kiếm cao sau đầu |
| Chân | trượt sát đất, bước dài một lần | bước vòng, xoay gót | bước chéo, xoay cả người |
| Người xem phải thấy | nhát chém đã xong trước khi kịp nhìn | phong lưu mà hiểm | hoa mắt, không có chỗ chen vào |
| Dễ hỏng ở đâu | múa nhiều quá, tra vỏ nhanh quá | quạt chỉ xoè suốt, thành cầm cái đĩa | hai tay làm y hệt nhau (chèo thuyền), hai lưỡi cắt vào nhau, cắt vào thân |

### Đòn đề xuất
**Kiếm Nhật (10).** 1. thế nín, tay hờ trên chuôi; 2. rút chém ngang (cư hợp); 3. rút hất chéo từ dưới lên; 4. rút ngang rồi bổ hai tay; 5. lướt qua người địch, dừng, tra vỏ, lúc «cách» địch mới trúng; 6. bổ hai tay từ trên đầu; 7. đỡ bằng kiếm rút nửa chừng rồi chém trả; 8. quay người rút chém ra sau; 9. dùng đốc chuôi thúc bụng rồi rút chém; 10. vẩy máu, tra kiếm vào vỏ (đoạn kết ghép được sau mọi đòn trên).

**Quạt (10).** 1. thủ thế che mặt; 2. bật xoè; 3. gập điểm huyệt; 4. cạnh nan cứa ngang cổ; 5. xoè gạt rồi gập gõ cổ tay; 6. xoay người cứa hai vòng; 7. quạt che mắt địch rồi đá; 8. phất quạt đẩy kình; 9. tung quạt xoay đi rồi bắt lại; 10. hất cằm từ dưới lên bằng quạt gập.

**Song kiếm (10).** 1. thủ thế; 2. chém chéo hai tay nối nhau; 3. cắt kéo từ hai bên vào; 4. một gạt một đâm; 5. vòng số tám tiến ba bước; 6. xoay người hai lưỡi cùng quét; 7. nhảy bổ hai kiếm; 8. bắt chéo đỡ rồi tách ra chém; 9. đâm luân phiên bốn nhát; 10. quỳ xoay quét thấp rồi hất lên.

### Có sẵn gì, thiếu gì
| | Dùng lại được | Phải làm thêm |
|---|---|---|
| Kiếm Nhật | `rut_kiem`, `cat_kiem` và cái vỏ của hai động tác đó; bước lướt; bổ hai tay của đao | hình kiếm cong một lưỡi, chuôi dài; vỏ nằm lại ở hông suốt trận, tay trái giữ vỏ; trạng thái kiếm trong / ngoài vỏ ở đầu và cuối mỗi đòn (nối đòn phải biết); hai tay cùng chuôi |
| Quạt | hình quạt xoè đã vẽ; điểm chỉ, chưởng, đá của quyền; xoay người của kiếm | quạt gập xoè được theo thời gian (kênh 0..1, các nan xoay quanh chốt); quạt rời tay rồi về tay; ngón tay cầm nan |
| Song kiếm | bước chân, xoay, nhảy của kiếm; tay phải của vài đòn chém | vũ khí thứ hai ở tay trái. Bộ cầm kiếm, giữ lưỡi khỏi thân, vệt chém, đo xiên người và nối đòn hiện chỉ biết **một** vũ khí ở tay phải, nên phải mở cả năm chỗ; thêm phép đo hai lưỡi không cắt nhau |

### Thứ tự nên làm
**Kiếm Nhật → quạt → song kiếm.** Kiếm Nhật có sẵn ba võ kĩ, rút và tra vỏ đã có, ít việc máy nhất mà khác hẳn các loại kia. Quạt cần một kênh gập xoè, và làm cùng lô đoản binh được. Song kiếm tốn việc máy nhất và chưa có võ kĩ nào dùng tới; làm khi đã quyết thêm võ kĩ.
Chỗ cần người dùng quyết: có thêm võ kĩ song kiếm vào game không (nội dung mới, chưa có trong thiết kế).

## Cách dựng vũ khí cán (`goc_can_dai.js`)
- Đặt bằng chỗ hai tay nắm (P tay phải trước, G tay trái sau), không đặt bằng góc khớp. Cán luôn đi qua hai tay, nên không thể hở tay.
- Hai tay chụm lại là cán lao ra, tách xa là cán rút về. Khi quét, chụm hai tay gần đốc để lấy tầm.
- `goc_nv.js` tự đẩy cán ra khỏi bụng, ngực, đùi và giữ hai đầu cán trên mặt đất.
- Quay người khi cầm thương: giữ mũi chĩa về địch, người quay quanh cây thương. Để cả cây quay theo người thì mũi đi 90 m/s, mắt không theo kịp.
- Hình và số đo ở `goc_vukhi.js` (`VK`): `dai`, `s` đốc tới tay phải lúc thủ, `trai` đốc tới tay trái.
