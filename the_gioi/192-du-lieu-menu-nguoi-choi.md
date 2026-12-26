# Dữ liệu cần có trong menu người chơi

Tài liệu này đọc được mà không cần biết gì về dự án. Mục đích: đưa cho người hoặc AI khác **thiết kế menu**.
Nó chỉ liệt kê **dữ liệu và thao tác**, không quyết định chia thẻ, bố cục hay hình thức. Cách chia mục dưới đây là theo nội dung, người thiết kế được gộp hoặc tách lại.

## 0. Bối cảnh và ràng buộc

**Game:** «Thanh Hà Thành», võ hiệp / tu hành, phong cách tranh thủy mặc, chơi một người, chạy trên trình duyệt (HTML/JS). Chữ trong game là tiếng Việt.
Người chơi là một người thường, xuất thân thấp, tư chất kém, đi lên dần. Thế giới có NPC tự sống. Thời gian tính theo **tháng**. Người chơi đi giữa các nút trên bản đồ (thôn, trấn, thành), mỗi nút có nhiều địa điểm.

**Màn hình:** PC là chính (mốc 1280×800). Điện thoại ngang (812×375) chỉ cần không vỡ.

**Ràng buộc đã chốt, thiết kế phải theo:**
1. Menu nói về **bản thân người chơi**: tôi là ai, mạnh tới đâu, đang có gì, quen ai, làm chủ gì.
2. Không liệt kê «cách tu ở nơi này». Người chơi phải tự đi tìm.
3. Vật dùng để tu hành và đồ đang trang bị chỉ nằm ở **hành trang**, không nhắc lại ở chỗ khác.
4. Mỗi dữ liệu chỉ có một chỗ ở.
5. Thông tin về người khác theo luật «quen mới biết»: không hiện nơi ở hiện tại của NPC, chỉ «gặp lần cuối ở đâu».
6. Nhiều phần **mở dần** trong lúc chơi (xem cột «Khi nào có»). Lúc đầu menu gần như trống.
7. Không có «chú tâm tu luyện» (xem §6 về cách công pháp tăng).

**Giao diện đang dùng trong game** (để hợp kiểu, không bắt buộc): khung nền vàng ngà, viền đơn đen, không bo góc, không thanh cuộn lộ ra, chữ đen; bảng đè đóng bằng ✕, Esc hoặc bấm ra ngoài.

## 1. Luôn thấy trên màn chơi (menu không cần làm lại, chỉ nhắc nếu cần)

| Dữ liệu | Ví dụ |
|---|---|
| Nơi đang đứng | Dực Kinh Hoàng Thành · phố chính |
| Tháng | Tháng 4 |
| Tinh lực (còn/tối đa) | 80/105 |
| Khí huyết | 300/450 |
| Bạc | 300 |
| Chip cảnh báo | Trọng thương · 3 tháng; Kinh mạch tắc · 2 tháng; Đang ẩn thân; Thuộc Triều Đình |
| Chip việc chờ | Có thể đột phá; Cải mệnh chờ chọn |

## 2. Con người và trạng thái

| Dữ liệu | Dạng / ví dụ | Khi nào có |
|---|---|---|
| Hình nhân vật (cả người, ghép lớp) | ảnh đứng | luôn |
| Xuất thân, dùng như tên gọi | Thợ rèn | luôn |
| Thân phận | Tội tịch; thợ săn | có thân phận |
| Thế lực đang thuộc | Triều Đình / không | luôn |
| Mị lực | số + mức: 42 (khá) | luôn |
| Đạo tâm | 60/70 (vững) + hệ số với tu và đột phá | luôn |
| Ngộ tính | số: 25 | luôn |
| Khí vận | số: 55 | luôn |
| Danh vọng | số + lời + vùng: 12, có chút tiếng ở Đại Dực | luôn |
| Sát khí | 2.0, tan sau 4 tháng; kèm số người đang lần theo | có sát khí |
| Thể hiện thực lực | chọn 1: thu liễm / bình thường / phát lực / uy áp; kèm «người ngoài thấy cảnh giới nào» | mở sau khi bị chú ý |
| Mặc đồ ẩn thân | bật/tắt, chỉ số −20% | luôn |
| Trạng thái: thương, đói, tâm trạng, bệnh, buff, debuff, thai kỳ | tên + tác dụng + còn mấy tháng | khi đang có |
| Người đời nói gì về bạn | «hào phóng (3 người tin)»; tiếng xấu theo loại: ăn chặn 3 | có người nói |
| Dấu ấn (tiểu sử) | ân nghĩa, tội, quyết định lớn: tháng + mô tả | có dấu ấn |

**Thao tác:** đổi mức thể hiện; mặc/bỏ đồ ẩn thân.

## 3. Cảnh giới và tu hành

Có đại cảnh giới, mỗi đại chia tầng, tổng đường đi 19 nấc. Đại cảnh giới mở thêm ô công pháp, ô ngoại vật, nội lực…

| Dữ liệu | Dạng / ví dụ | Khi nào có |
|---|---|---|
| Đại cảnh giới, tầng, nấc | Phàm Thể · Tầng 3 (nấc 3/19) | luôn (bảng này mở dần) |
| Tu vi | thanh: 120/300; bình cảnh; Đại Viên Mãn | luôn |
| Các thanh của nấc hiện tại | vài thanh, mỗi thanh có %, mốc bình cảnh (vd 45%, kẹt ở 70%) | luôn |
| Điều kiện đột phá | danh sách đạt/chưa: ✓ Thể chất 20 | gần ngưỡng |
| Tỉ lệ cộng thêm | đã hỏng 1 lần +5%; vật hỗ trợ | gần ngưỡng |
| Phá quan | môn cần học trước, bài thử, tốn 1 tháng | tới ngưỡng |
| Phần chờ hấp thụ / đang lĩnh hội | còn 120 tu vi; công pháp 30/100, ước mấy tháng | khi có |
| Đã mở được gì; đại cảnh giới sau mở gì | danh sách | luôn |
| Cải mệnh đã chọn (theo từng ranh) | 4 ranh, mỗi cái: tên, bậc, mô tả | sau khi qua ranh |
| Trần chỉ số trận theo cảnh giới | x / trần | cùng cải mệnh |

**Thao tác:** tĩnh toạ / tu; mài bình cảnh; tu dài ngày; vượt ngưỡng (chọn độ khó, chơi trò nhỏ); đột phá (chọn vật hỗ trợ, xác nhận); phá quan; chọn cải mệnh. Nút bị khoá phải ghi lý do.

## 4. Chỉ số

| Nhóm | Gồm | Ghi chú |
|---|---|---|
| Thanh chính | khí huyết, nội lực, tinh lực | nội lực mở sau |
| Chỉ số gốc (6) | Sức mạnh, Thân pháp, Thể chất, Bền bỉ, Cảm giác, Tinh thần | mỗi cái: điểm / ngưỡng đầy / trần, đánh dấu chính ◆ phụ ◇ |
| Binh khí chủ tu | quyền, gậy, kiếm, đao, thương, chuỳ, đoản | chọn được; quyết định chỉ số nào chính |
| Chỉ số trận | Tấn công, Phòng ngự, Tốc độ, Hội tâm, Chính xác, Né tránh, Xuyên giáp, Hút máu | kèm nguồn cộng (+10% từ kĩ năng); 2 cái cuối chỉ hiện khi >0 |
| Chỉ số trận thêm | trần Thế, kháng trạng thái, sát thương chuẩn, Thế đầu trận, kình | khi có |
| Thức hải | dùng / tối đa: 8/12 | giới hạn số công pháp vận cùng lúc |
| Linh Giác, Chu Thiên | số, kèm né, hội tâm, tỉ lệ phát hiện phục kích | mở sau |
| Hệ số phạt | công thủ ×0.85 vì mệt | khi <1 |

## 5. Tư chất

Hiện khi người chơi lần đầu gặp một bí tịch thiếu tư chất. Mỗi mục: số hiện tại + trần theo cảnh giới.

- **Nguyên tố:** từng hệ (vd Hoả 35, thường).
- **Binh khí:** quyền, gậy, kiếm, đao, thương, chuỳ, đoản.
- **Nghề:** luyện đan, rèn đúc.

## 6. Công pháp

Bốn loại ô: **võ kĩ, ngoại công, công pháp, tâm pháp**. Tâm pháp có một cái **chính** và các cái **phụ**.

**Cách công pháp tăng (chốt 2026-12-26; chưa có trong game):**

| Việc | Cái gì tăng |
|---|---|
| Tham ngộ | người chơi tự chọn công pháp để tham ngộ |
| Tu luyện | tâm pháp chính tăng nhẹ; các tâm pháp phụ tăng một tẹo |
| Chiến đấu | tâm pháp chính tăng rất nhẹ; tâm pháp phụ tăng một tẹo |
| Dùng chiêu, võ kĩ | tăng theo số lần dùng |

| Dữ liệu | Dạng / ví dụ |
|---|---|
| Ô đã mở và đang dùng theo loại | võ kĩ 1/1, công pháp 0/1… |
| Danh sách đã học | tên, màu (phẩm chất), loại, tầng |
| Chi tiết một môn | phẩm, kình, hành, binh khí hợp, tầng 2/9 và %, uy lực, thức hải tốn, điều kiện lên tầng, bị động, chủ động, bình cảnh của môn |
| Kình trong trận, tâm pháp chính/phụ | Kình: Cương |
| Cảnh báo | nghịch kình; cộng hưởng |
| Hệ số tu vi do tâm pháp | ×1.1 |
| Đang lĩnh hội môn mới | 30/100, ước giờ |

**Thao tác:** vận / thôi vận; đặt tâm pháp chính; tham ngộ; phá bình cảnh công pháp (bằng cách dùng môn hoặc hấp thụ vật); vào chuẩn bị trận.

### Chuẩn bị trận

Trận đấu chạy thời gian thực, chiêu tự ra theo thiết lập trước.

| Thiết lập | Ghi chú |
|---|---|
| Võ kĩ làm đòn đánh thường | 1 cái |
| Thứ tự chiêu | theo ô; mỗi chiêu có Thế, nội lực tốn, hồi chiêu |
| Ám khí | đặt / bỏ |
| Hướng binh khí A/B | cần đủ tư chất |
| Ngưỡng giữ Thế | số |
| Ô ngoại vật, pháp bảo mang vào trận | số ô theo đại cảnh giới |
| Ngưỡng tự dùng thuốc | % khí huyết |

## 7. Hành trang

| Dữ liệu | Dạng / ví dụ |
|---|---|
| Số ô túi | 5/20 (tăng nhờ nhẫn trữ vật) |
| Đang trang bị | vũ khí, thú cưỡi, nhẫn trữ vật |
| Pháp bảo đang đeo | ô 1..n, dòng tác dụng, ô khoá theo đại cảnh giới |
| Hộ thân | số lần còn (●●○) |
| Danh sách vật | tên, màu/giai, số lượng, loại (đan, dược liệu, khoáng, thịt, bí tịch, pháp bảo, đồ nhiệm vụ…) |
| Chi tiết một vật | tác dụng, điều kiện dùng («cần Luyện Khí») |
| Đan | liều đan đang tích / sức chịu đan |
| Công thức đã biết | đan, rèn |

**Thao tác:** dùng; cầm / cưỡi / đeo; tháo; so sánh pháp bảo rồi đeo vào ô; dùng vật bổ tư chất, ngộ tính; tự luyện (khi đứng nơi có lò).

## 8. Người quen và gia đình

| Dữ liệu | Dạng / ví dụ |
|---|---|
| Người đã biết bạn | chân dung, tên, chức vụ, thái độ (tin cẩn / thân thiện / trung lập / lạnh nhạt / thù địch), tầng quan hệ (xa lạ / quen mặt / bạn / hảo hữu / tri kỷ), nơi gặp lần cuối |
| Quan hệ đặc biệt | đạo lữ / vợ chồng, sư phụ, kết nghĩa, người mang ơn, người oán |
| Gia phả | cha mẹ, anh em, vợ/chồng, con; người đã mất |
| Thai kỳ, con nhỏ | tháng 3/9 |
| Lời hẹn | ai, ở đâu, tháng nào |
| Việc đã nhận lời | kiếm đồ / đi săn / đánh hộ: còn mấy tháng, tiền công |
| Đồng hành | đội săn tháng này; hộ vệ đang thuê (đi cùng hay đi ẩn, tiền/tháng) |
| Kẻ đang lần theo dấu | tên, nơi |

Bấm vào một người thì mở **màn thông tin người đó** (màn này đã có, không cần thiết kế).
**Thao tác:** cho hộ vệ nghỉ; chia phần săn đang nợ.

## 9. Thế lực và danh tiếng

| Dữ liệu | Dạng / ví dụ |
|---|---|
| Danh tiếng theo thế lực | Triều Đình: anh hùng (2) |
| Quan hệ thế lực | hảo cảm 5, thù hận 0, cống hiến |
| Nợ máu | thế lực ghi nợ bạn: nhẹ / nặng / máu; treo thưởng |
| Chức vụ trong thế lực | chưa hiện ở menu cá nhân, nên thêm |

## 10. Nhà và sản nghiệp (chỉ khi đã có nhà hoặc đang thuê / làm thuê)

| Dữ liệu | Dạng / ví dụ |
|---|---|
| Nhà | nơi, nền, mức, người cùng nhà |
| Kho | lương, bạc cất ở nhà |
| Mức ăn | đang chọn, tiền mỗi tháng |
| Công trình | phòng trọ 2/3, vườn, xưởng, gác; vốn, thuế kinh doanh, khách |
| Người làm | người làm, hộ viện, gia sư, tuỳ tùng, người hầu: tên, lương |
| Vườn | theo ô: giống, còn mấy tháng; kho dược, đất, mối hàng |
| Trại | lúa / chăn nuôi / rượu, còn mấy tháng |
| Quỹ chung | số dư, người góp, đề xuất chờ duyệt, gia chủ |
| Khách ở nhờ | tên |
| Đang thuê trọ / làm gia đinh | chỗ, tiền/tháng |

**Thao tác:** cất / rút; nâng mức nhà; xây công trình; bán nhà; thuê / cho nghỉ người; trả lương khi họ xin; trồng và thu vườn; dựng trại; đồng ý / từ chối đề xuất; dọn đi.

## 11. Tiền, nợ, nghề

| Dữ liệu | Dạng / ví dụ |
|---|---|
| Tiền gửi tiền trang | số |
| Nợ tiền trang | đang nợ 120, hạn 3 tháng |
| Cho vay | ai, bao nhiêu |
| Góp vốn đang chạy | còn 2 tháng |
| Nghề phụ | y thuật, luyện đan, rèn: bậc, thầy đang theo, lượt còn trong tháng |

Gửi, rút, vay, trả, mua bán chỉ làm được **tại địa điểm**, menu chỉ xem.

## 12. Không đưa vào menu người chơi

| Thứ | Để ở đâu |
|---|---|
| Chợ, đấu giá, tiền trang, thuê phòng tu, nơi luyện đan, săn, bảng nhiệm vụ, mua bí tịch, mua thú | bảng của địa điểm |
| Nhật ký, tin tức (đúng/sai/cũ), sổ tay nơi chốn và người, sổ thú, mục tiêu cốt truyện, mô phỏng tương lai | màn riêng «Sổ thiên cơ» (menu chỉ cần một lối vào) |
| Lưu, tải, ván mới, tuỳ chọn | phím Esc |
| Công cụ thử của người làm game | chế độ dev |

## 13. Điều người thiết kế cần trả lời

1. Chia mấy thẻ, thẻ nào đứng đầu.
2. Thứ gì hiện ngay, thứ gì lồng vào bảng đè.
3. Phần chưa mở hiện thế nào (ẩn hẳn hay mờ kèm chỗ mở).
4. Đầu game (gần như không có gì) trông ra sao mà không trống trải.
5. Cuối game (hàng chục người quen, nhiều môn, túi đầy) lọc và xếp thế nào.

Số trong các ví dụ chỉ để minh hoạ.
