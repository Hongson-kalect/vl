# Lộ trình trải nghiệm mức Vừa (Con thợ rèn)

Mục đích: đi hết một ván (khoảng 24 ngày game) để **thấy từng hệ thống chạy**: ngày 24 giờ, di chuyển, mô phỏng, thể hiện thực lực, tâm lực và thể lực, học công pháp, mối nguy định sẵn, thị trường. Không cần thắng. Lộ trình này đã được bot chạy thử 100 ván: kết cục tốt 28%, sống sót 24%, chết 26% (mức Vừa). Mô phỏng tốn bạc thật và không còn thưởng bạc, nên bot tự cân nhắc có mô phỏng hay không (khoảng 3 lần mỗi ván) và kiếm bạc bằng làm việc, bán tin nhỏ giọt, đầu cơ.

Muốn xem bot chơi đúng lộ trình này từng việc một, mở [nhat-ky-choi-mau/vua-con-tho-ren.md](nhat-ky-choi-mau/vua-con-tho-ren.md) (có kèm lý do từng việc). Hai file kia là mức Dễ và Khó.

Mở game: bấm đúp `game/index.html`. Chọn **Con thợ rèn (Vừa)**. Hướng đi mặc định để nguyên.

## Những điều cần biết trước khi bấm
- Mỗi việc tốn **giờ**. Muốn làm việc ở nơi khác thì ở mục **Đi đâu** bấm **Đến ...**, chọn **đi bộ** (tốn thời gian) hoặc **xe ngựa** (nhanh hơn, tốn bạc). Tới nơi mới làm được việc ở đó. Đầu trang ghi bạn đang ở đâu và đến bằng gì. Tới 22:00 nhân vật tự đi ngủ; hết giờ thì bấm "Nghỉ qua đêm".
- Việc bình thường ghi ở góc **Gần đây** (vài dòng). Qua ngày hoặc có chuyện đáng chú ý thì hiện **cửa sổ thông báo**.
- Có hai thanh **Thể lực** và **Tâm lực**. Việc chân tay tốn thể lực, việc đầu óc (luyện công, học) tốn tâm lực. Một trong hai dưới 20 thì bấm **Điều tức**.
- **Mô phỏng** không tốn ngày, chỉ tốn bạc. Tin thu được luôn đúng. Nhớ ghi lại ngày các mối nguy.
- Ngày công thành khoảng 24–30, ván kết thúc ngay khi công thành xong.

## Giai đoạn 0: mở đầu (ngày 1, khoảng 8 thao tác)
1. **Tab Hôm nay**, thẻ "Thực lực thật và thực lực thể hiện": bấm **Phô trương**. (Lý do: kẻ khinh người như đinh tuần Ngô Cẩu, hàng thịt Trương Đồ sẽ không bắt nạt người trông yếu hơn họ. Cái giá là "bị để ý" tăng dần, thỉnh thoảng bị thách đấu.)
2. **Tab Mô phỏng**: hướng **"Dò la tin tức"**, kéo độ sâu tối đa (31 ngày), thể hiện để mặc định, bấm **Chạy mô phỏng** (khoảng 50 bạc).
   - Đọc "Tin thu được" (ngày ôn dịch, côn đồ, công thành...). Cuộn "Diễn biến" và "Dòng thời gian" xem sau ngày 7 nó chỉ ghi việc quan trọng và gộp các việc lặp lại.
   - Phần thưởng chỉ còn công pháp, thuần thục, tu vi hoặc cảm ngộ bình cảnh (**không còn thưởng bạc**). Chọn công pháp mới nếu có, không thì tu vi.
   - **Có nên mô phỏng không là quyết định của bạn** (mô phỏng tốn 50 bạc trở lên). Bot chỉ mô phỏng khi giá trị ước tính của những tin chưa biết (né họa, bán tin, đầu cơ) lớn hơn giá và còn đủ bạc dự phòng để né các mối nguy đã biết.
3. **Tab Thế giới → Sổ thiên cơ**: xem tin đã biết.
4. **Đến Chợ Đông** (xe ngựa chỉ 3 bạc, 6 phút) → **Mua đan dược**: nhập số lượng (ví dụ 3) rồi bấm Làm, chỉ tốn thời gian một lần. Về **Chỗ ở**, bấm Luyện công 4 giờ vài lần rồi **Nghỉ qua đêm**.

## Giai đoạn 1: xây nền (ngày 2–9)
Mỗi ngày làm theo thứ tự, bỏ việc nào không đủ giờ:
- **Đến Chợ Đông → Ghé chợ trò chuyện**: Trương Đồ, Thằng Chuột, Bà lang Hà (3 bạc, 1 giờ mỗi người). Làm vài ngày đầu. Khi họ thân, Thằng Chuột bán tin mối nguy, Bà lang cho Tụ linh đan và báo ôn dịch.
- **Đến Hồi Xuân Y quán → Phụ việc** đủ **4 buổi** (6 giờ mỗi buổi): nút việc ghi "giúp đủ 4 buổi, Bạch Hồi Xuân sẽ truyền Dưỡng Sinh Quyết", buổi 4 học **Dưỡng Sinh Quyết** (công pháp bị động tăng máu), mỗi buổi tặng 1 đan dược. Xem tab Nhân vật: nó nằm ở mục "bị động", **luôn bật**, chiếm điểm chứa.
- **Đến Thiết Quyền Võ quán → Học võ** đủ **3 buổi** (miễn phí): nút việc ghi Lôi Chấn Sơn truyền **Thái Tổ Trường Quyền** sau buổi 3. Để ý tab Nhân vật: nó vào ô trang bị thứ hai (phát huy 60%). Nhìn độ hợp với vũ khí đang cầm (thương).
- Khi đã biết ngày công thành: **Huyện nha → Kết giao** bổ đầu Tần Thiết Hổ (đến khi thiện cảm đủ 10), rồi **Báo bổ đầu ngày công thành**.
- Thấy tâm lực hoặc thể lực dưới 20: **Điều tức**. Cứ 3 ngày (ngày 4, 7, 10, ...) chạy thêm một mô phỏng; khi đã biết đủ tin chính thì đổi hướng sang **"Chuyên tâm tu luyện"** để xem trước nhịp tiến bộ.
- Còn thời gian: **Luyện công 4 giờ**. Túng bạc (dưới 60): **Chợ → Làm thuê 4 giờ**.

## Giai đoạn 2: mối nguy (ngày 9–23)
Các sự kiện hiện thành hộp thoại. Quy tắc đơn giản:
- **Côn đồ Thanh Long Hội đòi tiền** (ngày ~9–14, lặp lại 2 lần với giá tăng): nếu có nút "Đi đường vòng tránh mặt (đã biết trước)" thì chọn nó. Không có thì nộp tiền nếu đủ.
- **Kỳ ngộ xấu** (Trương Đồ, Lý Tam Đao, đinh tuần...): có lựa chọn "Đã biết trước, trả 20 bạc nhờ người dẫn lối" thì chọn. Không có thì "Nhượng bộ, tặng bạc để dàn hòa".
- **Kỳ ngộ tốt** (Thằng Chuột, Bạch Hồi Xuân, Cửu Chỉ Cái...): luôn "Đón nhận".
- **Lâu la lùng sục rừng và mỏ**, **ôn dịch**, **thích khách đêm**, **hỏa hoạn**: nếu đã biết ngày thì game tự đưa lựa chọn né (tốn 15–30 bạc). **Luôn giữ ít nhất khoảng 60 bạc** từ ngày 9 trở đi.
- **Thách đấu** (khi đang Phô trương, bị để ý nhiều): nhận lời nếu tự tin, không thì "nhún nhường tặng bạc". Thua khi đang phô trương sẽ bị lật tẩy.
- **Điều tra huyện lệnh** (chỉ từ ngày 13, vì thỏa thuận ngầm với sơn trại hình thành ngày 7–12): lúc đi điều tra, đổi thể hiện sang **Ẩn mình** (nếu không, sư gia đánh hơi và cử thích khách). Lẻn dò hồ sơ 3 lần. **Chỉ dâng cáo trạng khi tin xác nhận "có thông đồng"**, dâng sớm hay sai là vu cáo, bị phạt 100 bạc.

## Giai đoạn 3: công thành (ngày 24–30)
- 3 ngày trước ngày công thành: dừng việc mạo hiểm, luyện công, giữ đủ đan dược.
- Chạy một mô phỏng ngay trước đó để **xem hậu kỳ ngoài trấn** (sau ngày 30 mô phỏng vẫn tiếp, mơ hồ). Thử đổi ô "Nếu thoát ra khỏi trấn, đi theo hướng" để thấy tông môn từ chối người tư chất thường hoặc cảnh giới thấp.
- Khi công thành xảy ra: **Thủ thành cùng quan quân** nếu bạn đã khá mạnh (công lực đã đột phá, đủ đan dược); nếu yếu thì **Bỏ chạy**. Thách đấu trại chủ chỉ khi chắc chắn thắng.

## Thử thêm khi có thời gian (mỗi thứ vài phút)
- **Đầu cơ** (tab Thị trường) là nguồn bạc chính khi có tin giá từ mô phỏng: mua **nhỏ dần** mỗi ngày (mỗi lô dưới 100 bạc), bán dần gần đỉnh, nhập số lượng ngay trên ô. Mua lượng lớn làm người ta để ý và nâng giá, bán lãi đậm làm kẻ tham thèm muốn.
- **Tự học công pháp**: Hôm nay → Chỗ ở → "Tự học một công pháp" (không mất bạc, tốn tâm lực). Đọc chip trên nút để biết việc đó tốn thể lực hay tinh thần theo hệ công pháp. Sau đó "Nhờ người chỉ điểm" ở Túy Tiên Lâu (cần thiện cảm ≥ 15).
- **Đổi vũ khí**: Lò rèn → "Đổi loại vũ khí", xem độ hợp trong tab Nhân vật thay đổi.
- **Quên một công pháp** ở tab Nhân vật để thấy điểm chứa và cộng hưởng thay đổi.

## Kiếm bạc: bán tin, đầu cơ, vay
- **Bán tin** (tin từ mô phỏng hoặc nghe ngóng đều bán được; mỗi tin một lần, **mỗi ngày một tin cho khỏi nghi**): đến nơi người mua đang ở (Túy Tiên Lâu, chợ, miếu...) → Làm "Bán tin" → chọn người ← tin (giá hiện sẵn). Người thiện chí quý bạn thêm; kẻ ác (như Lý Tam Đao, sư gia) trả giá cao nhưng dò xét bạn, sinh chú ý và nghi ngờ; tin bí mật có thể bị rò rỉ. **Đừng bán tin giá hàng rồi tự đầu cơ theo**: người mua sẽ cạnh tranh và sinh thù.
- **Thân phận** (tab Nhân vật): khất cái bán tin ít bị nghi, giá hơn 15%, nghe ngóng nhanh hơn, nhưng không ai cho vay; công tử vay bạc dễ, lãi thấp (Túy Tiên Lâu → Vay bạc); thương nhân mua đồ rẻ, chứa nhiều hàng; thợ thủ công rèn vũ khí rẻ. Thân phận hợp với thân phận của người khác thì dễ thân hơn.
- **Chợ đầu cơ** có giới hạn lượng hàng mỗi ngày (khan khi giá cao).

## Nên nhìn vào đâu để biết game chạy đúng
| Muốn kiểm tra | Nhìn ở đâu |
|---|---|
| Giờ và đi lại | Đầu trang, nút "Làm (đi bộ N phút)" / "Đi xe" |
| Tâm lực, thể lực | Hai thanh đầu trang và chip trên từng việc |
| Công pháp, hệ, độ hợp vũ khí | Tab Nhân vật |
| Tin về tương lai | Tab Thế giới → Sổ thiên cơ |
| Mô phỏng khớp thực tại 3 ngày đầu | So kết quả mô phỏng với việc làm thật (cùng việc, cùng ngày) |
| Việc bạn làm lan sang người khác | Tab Thế giới → "Ảnh hưởng bạn đã gây ra" |
| Chuyện đã xảy ra | Tab Nhật ký (có điểm tự lưu để quay lại) |

Gặp chỗ nào vô lý hay khó hiểu, chụp ảnh hoặc chép lại đoạn chữ cho mình.
