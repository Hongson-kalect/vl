# Thế giới: thế lực, lãnh thổ, kinh tế — bản 2 (2026-12-20)

> **Trạng thái: khung thiết kế và 15 luật tương tác (mục 12) người làm game đã duyệt 2026-12-20; con số chưa chốt; chưa code.** Chỗ còn ghi [ĐX] trong bài coi là đã duyệt. Thay cho bản 1 (`145`). Đọc được độc lập, không cần mã nguồn.
> Lịch sử: bản 1 `145`, đối chiếu phản biện `145a`, `146c`.
> Nhãn: **[CHỐT]** người làm game đã quyết · **[CÓ]** đã chạy trong demo · **[ĐX]** đề xuất, chưa duyệt · **[HỎI]** cần quyết.
> Cơ chế trước, con số sau. Số có mặt đều là số tạm.

## 1. Bối cảnh game

- Mô phỏng nhân sinh võ hiệp, tranh thủy mặc, HTML/JS, dự định Steam và CH Play, mua đứt kèm bản mở rộng.
- Tiền truyện một game tu tiên. "Hệ thống" trong nhân vật chính cho **mô phỏng trước tương lai** (tốn bạc và tâm lực).
- **Hai chế độ [CHỐT]:** cốt truyện (đại kiếp 5 pha: tin đồn, điềm báo, huyết tẩy, thôn tính hàng loạt, thu hoạch) và thường (không đại kiếp). Đại kiếp là lớp phủ bật/tắt.
- Người chơi xuất thân thấp, tư chất kém, chỉ khí vận tốt.
- **Đơn vị thời gian là tháng [CHỐT].** NPC lập kế hoạch theo tháng.
- 19 nấc, 7 đại cảnh giới. Quân đông vẫn giết được cao thủ.
- 7 nước cân bằng. Bản đồ: 210 nút, 312 đường (hiện chỉ có km). Nút: trung tâm 14, thành 30, trấn 41, thôn 92, khu đặc biệt 10, vùng yêu thú 23.
- Truyền tống [CHỐT]: thế lực tầng C1–C3 có, không tạo mới được.

## 2. Nguyên tắc bắt buộc

1. **Tự cân nhắc [CHỐT]:** so lợi và hại theo tính cách qua một module chung `CN` (yếu tố đăng ký một lần, hành động khai báo lợi/hại), không cổng cứng cộng xúc xắc. Xác suất chỉ dùng cho kết quả.
2. **Công bằng [CHỐT]:** người chơi và NPC cùng luật. **Không ai tự nhiên biết**, kể cả người chơi.
3. **Tất định:** cùng hạt thì cùng diễn biến. Mọi trạng thái mới phải nằm trong khối được chụp/khôi phục.
4. **Số tổng hợp:** không mô phỏng từng người dân, từng món nhỏ.
5. **Không uỷ quyền [CHỐT]** khi người chơi quản lý.
6. **[ĐX]** Mọi biến động lớn ở gần người chơi phải có **ít nhất một hệ quả nhìn thấy được mà không cần đi hỏi**.

## 3. Đã có trong demo

Đo đầu ván, một hạt: 99 thế lực lớn và vừa, 139 thế lực nhỏ địa phương (độc lập, mỗi cái làm chủ một nút); 748 NPC có tên, 561 thuộc thế lực; **56/99 thế lực không có NPC nào**; 215 điểm tài nguyên; 139/210 nút có danh sách thế lực lặp mã. Quân số dữ liệu (trung vị): C0 150.000 · C1 15.000 · C2 4.000 · C3 300 · C4 35.

| Mảng | Cơ chế [CÓ] |
|---|---|
| Trong thế lực | chức vụ, cấp 7→4, lương, nhiệm vụ, tranh chức (cầu xin, mua chuộc, đe doạ, hãm hại), kế vị; thầy trò, truyền công, di vật; gia đình, gia phả |
| Giữa thế lực | quan hệ có biến động theo việc hai bên làm và quan hệ hai người đứng đầu. **Sổ nợ thế lực:** bị giết, bắt cóc, mưu hại, đánh, cướp thì ghi nợ cho tổ chức (đổi thủ lĩnh vẫn còn); người đứng đầu cân nhắc bỏ qua, đòi bồi thường, giảng hoà, cảnh cáo, trả đũa; nợ tự nguội nếu hai bên không còn tranh chấp |
| Lãnh thổ | giữ và giành **điểm tài nguyên** (người ngoài nộp phần hoặc bị cấm); cổng chặn vào/ra theo quan hệ, áp cả NPC; treo thưởng truy nã; thuế vào quỹ theo nút |
| Tin | tin sinh từ việc xảy ra, lan theo người và thế lực, có trễ, có nguồn đúng/sai (chứng kiến, quán, cái bang, hiệu bán tin, người quen); sổ sự ghi việc kèm động cơ |
| Lương thực | sản xuất và tiêu thụ lương/thịt/rượu theo nước; giá theo khan hiếm (0,8–2 lần); thương nhân chở phần dư sang nước thiếu; nhà tự dựng trại, chọn món lãi; cơ sở cùng loại cạnh tranh; 25 % tiền ăn về người sản xuất, phần còn lại rời lưu thông |
| Tiền và hợp tác | tiền trang (gửi, vay có hạn); góp vốn với thế lực (chuyến hàng lời theo chênh giá kho hai nút, có thể bị cướp; hoặc khai thác chia lời) |
| Vật tư khác | mỏ có trữ lượng; vùng dược/thú không cạn, khai thác nhiều thì giảm tạm; kho vật liệu theo nút, giá theo kho (tới 2 lần); đan dược theo dải |
| Khác | NPC đi lại có mục đích, ăn ở, nhà cửa; bí cảnh; mô phỏng tương lai trên bản chụp toàn thế giới với hạt riêng |

**Chưa có:** sổ sách và quyết định cấp thế lực; dân không tên; thương đoàn cấp thế lực (mới mô phỏng ngoài game: không có thì đáp ứng 25 % nhu cầu, có thì 76,5 %; nghẽn ở tầm với và tốc độ); đổi chủ nơi chốn; chiến tranh; thế lực tự phát; quản lý của người chơi; 16/17 loại sự kiện thế giới.

## 4. Mục tiêu [ĐX]

Thế lực là **tổ chức có sổ sách, có tình trạng, có quyết định**. Người chơi thấy giá đổi, đường nguy, nơi quen đổi chủ đều có lý do, và có việc để làm trong đó. Ngoài phạm vi: trận đánh, cân bằng số, lời văn, nội dung đại kiếp.

## 5. Thực thể

### 5.1 Thế lực [ĐX]
Đã có: tầng, lĩnh vực, nước, chính–tà, thủ lĩnh, nút nhà. Thêm: `cha`; ngân khố (tách túi thủ lĩnh); kho vật tư; **nhân lực là một số [CHỐT]** (NPC có tên chỉ là cán bộ, không cần kín mọi ghế); cứ điểm; tài sản (điểm tài nguyên, bến, tuyến); uy thế; **đoàn kết** (một số) và danh sách người tranh ghế; mục tiêu hiện tại.

Ly khai: nhóm đi mang theo một phần nhân lực, kho, cứ điểm. Thế lực không có NPC chạy bằng số, thủ lĩnh sinh sẵn. 139 thế lực nhỏ dùng sổ rút gọn (nhân lực, bạc, một mục tiêu).

**Vật tư ba loại** theo cách xử: sinh tồn (thiếu thì người bỏ đi, chết đói), vận hành (thiếu thì làm kém), tu luyện (thiếu thì cán bộ chậm tiến, bất mãn). Tên món theo lĩnh vực [CHỐT].

**Tổng nhân lực** chỉ một phần quân số dữ liệu là lao động và quân cơ động.

### 5.2 Quyền ở nơi chốn [ĐX]
Danh nghĩa:

| Lớp | Ai | Được | Lo |
|---|---|---|---|
| Hành chính | quan phủ (vùng hoang: không ai) | thuế, luật, cổng | an ninh, đường |
| Chi phối | tối đa 1 thế lực | bảo kê, ưu tiên tuyển và khai thác | che chở |
| Hiện diện | suy ra từ cứ điểm, không lưu riêng | cơ sở, tin, buôn | tài sản của mình |

**Thực quyền** = *mức kiểm soát*, **tính ra** từ lực đặt tại đó, khoảng cách tới cứ điểm, an ninh; không lưu riêng. Thu được theo mức kiểm soát. Thấp thì có chỗ hở: thế lực khác chen vào, thổ phỉ nảy ra. Đứng tên mà không đủ người thì chỉ còn cái tên.

### 5.3 Dân tổng hợp [ĐX]
Mỗi nút có dân không tên (vài nhóm, không từng người): **lao động** (làm ruộng, mỏ, xưởng), **người mua** (cầu), **nguồn tuyển** của thế lực, **nguồn thuế và bảo kê**. Dân tăng theo phồn thịnh, giảm khi đói, chiến loạn; bỏ đi thì sang nút kề hoặc thành thổ phỉ. NPC có tên là phần nổi của lớp này.

Hiện cung cầu chỉ đếm từ NPC có tên, nên thêm lớp này phải **cân lại kinh tế lương thực đang chạy** (cầu và cung cùng tăng).

### 5.4 Trạng thái nơi chốn [ĐX]
Chỉ bốn: **dân, an ninh, phồn thịnh, thuế**. Để sau: lòng người. Đại kiếp: chừa một trường *áp lực kiếp*, chưa dùng.

| Cấp | Đứng đầu | Việc riêng | Bỏ mặc thì |
|---|---|---|---|
| Trung tâm | triều đình, đại thế lực | đại hội, đấu giá, lệnh | tranh quyền |
| Thành | tri phủ, đại gia tộc | chợ lớn, trung chuyển | giá tăng, bang hội lấn |
| Trấn | huyện lỵ; gia tộc, võ quán, bang | chợ vùng, cổng gia nhập, trạm tin | bảo kê, cướp đường |
| Thôn | lý trưởng, trưởng tộc | lương, săn, dược | đói, bỏ làng |
| Khu đặc biệt | chủ ngầm | hắc thị, giấu người | bị tiễu |
| Vùng yêu thú | không ai | săn, hái, mỏ | thú tràn |

### 5.5 Đường và đoàn hàng [ĐX]
Đường: loại, thời gian đi, độ nguy hiểm, bên kiểm soát, phí, thông/tắc.

**Qua lãnh thổ:** xét quan hệ của chủ hàng (hoặc đoàn quân) với bên hành chính và bên đang kiểm soát thực: cho qua · thu phí · chặn · đi lậu (rủi ro bị bắt).

Đoàn hàng **chỉ sinh khi có nhu cầu**: kho thiếu, có đơn đặt, hoặc chênh giá đủ bù phí và rủi ro. Đi nhiều chặng qua thành trung gian. Buôn lương thực giữa nước và chuyến hàng góp vốn đang có sẽ gộp vào đây, không chạy song song.

**Truyền tống:** xem L11.

### 5.6 Thoả thuận [ĐX]
Một thực thể chung: hai bên, điều khoản, hạn, phạt khi phá, ai biết. Dùng cho hợp đồng áp tiêu, đơn đặt, nợ bạc, liên minh, đình chiến, quyền đi qua, góp vốn. Khi một bên đổi chủ: chuyển tiếp, huỷ có đền, hoặc quỵt (sinh nợ trong sổ nợ thế lực [CÓ]).

### 5.7 Mỏ
[CHỐT] Vùng dược/thú không cạn; mỏ có trữ lượng, dùng hết 2/3 thì sinh mỏ mới ngẫu nhiên trong nước; phần 1/3 còn lại vẫn khai và tranh được.

## 6. Một tháng của thế giới [ĐX]

Sản xuất → thu → chi → vận chuyển → xét thiếu hụt → đánh giá tình trạng → chọn hành động → hậu quả và tin. Sự kiện trong một tháng được chia pha để giữ thứ tự bên trong.

### 6.1 Tình trạng
Bốn: **thiếu hụt, bị đe doạ, bất ổn, có cơ hội**. Đây là **yếu tố trong `CN`** làm nặng nhẹ các hành động, không phải cổng cứng. Không làm gì cũng có hại tăng dần (chi phí nuôi, đối thủ lớn lên), để thế giới không đứng yên.

### 6.2 Hành động

| Nhóm | Hành động |
|---|---|
| Kinh tế | khai thác, buôn chuyến, mở cơ sở, đổi thuế/phí |
| Nhân sự | tuyển, đào tạo, phát vật tu hành, thưởng |
| Lãnh thổ | đặt người giữ, giành điểm, giành chi phối, lập phân đà, bỏ cứ điểm |
| Đối ngoại | liên minh, hoà, tối hậu thư, khai chiến, quy thuận |
| Trị an | tuần tra, tiễu phỉ, treo thưởng |
| Ngầm | dò tin, mua chuộc, ám toán, cướp đoàn |

Việc cần người thì sinh nhiệm vụ cho thành viên. Thủ lĩnh đổi thì tính cách, do đó hướng đi, đổi.

### 6.3 Khủng hoảng: bậc thang trước khi tan
Cắt chi → bỏ cứ điểm xa → bán tài sản, vay → cầu viện hoặc quy thuận → tan rã. Thiếu hụt làm suy **dần**, kho đệm vài tháng, được hành động khẩn ngay trong tháng, để một đường tắc không quét sạch cả cụm.

### 6.4 Chiến tranh phải kết thúc được
- Khởi phát từ áp lực, có khoảng chờ sau tuyên chiến [CHỐT]; nơi bị đánh thành vùng chiến người chơi vào được.
- Mỗi cuộc có **mục tiêu** (một điểm, một nơi, một món nợ). **Mỏi mệt** tăng dần theo tổn thất và chi phí.
- Kết: đạt mục tiêu · hoà có điều kiện · quy thuận · rút. Kết thúc sinh một thoả thuận đình chiến.

### 6.5 Chống quả cầu tuyết
Chi phí giữ tăng theo số cứ điểm và khoảng cách; kiểm soát loãng khi trải rộng; đoàn kết giảm khi lớn quá nhanh; liên minh chống kẻ mạnh **có giá** (người, bạc, mất mối làm ăn, bị kéo vào chiến).

Kết cục thế lực: lớn lên, suy yếu, quy thuận, sáp nhập thành phân đà [CHỐT], tan rã, bị diệt, đổi chủ.

**Phụ thuộc vs phân đà [CHỐT 2026-12-21, `151` §5]:** thế lực **phụ thuộc** giữ tên riêng và **phải cống nạp** từ ngân khố / kho thật (không sinh bạc mới); **phân đà** không cống nạp, chỉ chuyển thu nội bộ. Điều kiện chuyển qua lại, kỳ và tỉ lệ cống nạp, cắt cống nạp: để W5. (2026-12-21: `156` §3.7 làm trước dòng cống hằng tháng với tỉ lệ tạm; phần còn lại vẫn W5.)

## 7. Tổ chức

Cây đơn vị: thế lực → phân đà → bộ phận → nhóm. Cấp 1–7. 13 vai trò giữ làm **tên gọi**; tính toán gộp **4 nhóm năng lực**: chiến và trị an · kinh tế và vận chuyển · tình báo và ngoại giao · chuyên môn (tu hành, chế tác, y dược). Lên cấp [CHỐT]: tổ chức trọng thực lực thì thách đấu, còn lại chờ ghế trống. Người chơi quản lý [CHỐT thứ tự]: băng nhỏ của mình trước, rồi cấp 4, 3, 2–1; mỗi kỳ vài thẻ (chia nhân lực và vật tư, nhân sự, chỉ đạo, đối ngoại).

| Khuôn (số) | Nguồn thu | Vai trò trong game | Đứt nguồn thì |
|---|---|---|---|
| Quan phủ (12) | thuế, phí ải | luật, truy nã, giữ đường | phỉ lộng |
| Tông môn (24) | điểm tài nguyên, dân che chở | dạy võ, giữ bí cảnh | đệ tử bỏ |
| Bang phái (25) | bảo kê, cướp, tin, đánh thuê | mối nguy, chợ đen | nội chiến |
| Thương hội (6) | chênh giá, đấu giá, cho vay | chuyển hàng | giá vùng tăng |
| Tiêu cục (3) | phí hộ tống | việc áp tiêu | hàng đi trần |
| Xưởng (11) | chế tác | đan, khí, vải | hết đan, khí |
| Thế gia (4) | mỏ, ruộng, thông gia | chiếm tài nguyên | phân nhà |
| Võ quán (14) | học phí, cho thuê người | cửa vào võ học | đóng cửa |

## 8. Kinh tế

- **Tiền [CHỐT]:** tông môn/thế lực lớn trả **điểm cống hiến**; hành chính trả bạc; người với người tự định giá.
- **Chống rò giữa hai loại tiền [ĐX]:** đồ đổi bằng cống hiến không bán được, hoặc tiền thu mua lấy từ quỹ người mua, không sinh bạc mới.
- **Dòng tiền khép kín [ĐX]:** dân trả thuế/bảo kê/mua hàng → thế lực trả lương, mua vật tư → tiền về dân và người sản xuất. Mọi chỗ sinh và huỷ bạc phải liệt kê và đo (hiện 75 % tiền ăn bị huỷ).
- **Phân đà chuyển thu là chuyển nội bộ [ĐX]**; giữa hai thế lực ngang hàng không có cống nạp [CHỐT]. **Ngoại lệ [CHỐT 2026-12-21, `151`]:** thế lực phụ thuộc phải cống nạp từ quỹ / kho thật (§6.5).
- **Giá:** giá bảng × hệ số khan hiếm có biên [ĐX]; xem L13.
- **Vật tu hành:** hiện NPC lấy miễn phí; phải đến từ kho thế lực, chợ, hái/săn, cướp.

## 9. Sự kiện sinh từ áp lực

| Áp lực | Sự kiện |
|---|---|
| hai bên cần cùng một điểm | tranh chấp → tối hậu thư → giao tranh |
| đói, thuế nặng | bỏ làng, thổ phỉ |
| đường nhiều hàng, ít tuần | cướp → treo thưởng → tiễu phỉ |
| kho cạn | giá tăng, thương hội đổ về |
| thủ lĩnh chết | tranh ghế, ly khai, kẻ ngoài lợi dụng |

Đại hội, đấu giá, bí cảnh giữ lịch riêng. **Thế lực tự phát [CHỐT hướng]:** đủ động cơ, chỗ hở (kiểm soát thấp), từ 3 người, một cái cớ; có trần số lượng. Sự kiện cũ viết theo ngày thì quy ra tháng, chờ tối thiểu 1 tháng.

## 10. Người chơi, hiệu năng

- **Kênh tự thấy** (không cần hỏi): giá ở chợ, hàng vắng quầy, cổng bị chặn, cáo thị, lời phàn nàn khi gặp, người bảo hộ biến mất. **Kênh hỏi:** quán, cái bang, hiệu bán tin, người quen.
- Tác động: làm nhiệm vụ, buôn, hộ tống, cướp, báo tin, gia nhập, lập băng.
- **Không tự thừa hưởng:** diệt thủ lĩnh không thành chủ; muốn giữ phải có người và đủ kiểm soát.
- Hai mức chi tiết: mọi thế lực chạy bằng số; nơi người chơi ở gần hoặc quen mới dựng người và cảnh, hai mức không mâu thuẫn.
- Lưu ván có phiên bản; chỉ lưu phần đổi.

## 11. Thứ tự làm [ĐX]

> Cập nhật 2026-12-21 theo `151` §2 và §9: tách W4 thành W4a / W4b; trước W3 làm kinh tế tu luyện `150` (K1–K3) và **K3b** (người chơi đổi sách bản môn bằng cống hiến, cùng tỉ giá NPC). `151` §10 câu 1–2 đã chốt. Đặc tả W3: `152` (bản nháp, chờ duyệt).

Mọi bước: tất định, nạp lưu giống hệt, chạy tự động không lỗi, và **có ít nhất một hệ quả người chơi nhìn thấy**.

| Bước | Nội dung | Đạt khi |
|---|---|---|
| W0 | ba lớp quyền, bỏ mã lặp, **khung trạng thái được chụp** (đặc tả `147`; kiểm soát chuyển sang W1) | mỗi nút đúng chủ, không lặp |
| W1 | dân tổng hợp, trạng thái nút, sổ thế lực, thu chi (chưa quyết định) | chạy 30 năm không sụp hàng loạt, tổng bạc không phình |
| W2 | tình trạng + cân nhắc + bậc thang khủng hoảng; vật tu hành; nhiệm vụ | thế lực làm khác nhau; đo số hành động mỗi năm |
| W3 | đường, đoàn hàng theo nhu cầu, qua lãnh thổ, thoả thuận; tin thế lực (L9), truyền tống (L11), mỏ cạn sinh mỏ mới; nền cho thương hội và đấu giá (`151` §2); **[CHỐT 2026-12-21, `151` §10 câu 2]** mỗi khuôn thương hội, tiêu cục, thổ phỉ, hải tặc thêm đúng một khe nối W3 (bến hàng / trung chuyển, nhận áp tiêu, trạm gác đèo, đài canh luồng nước), không làm cả khung | đứt đường thì giá đổi, không sụp dây chuyền |
| W4a | chiều sâu cấp nơi chốn: trung tâm / thành / trấn / thôn / khu đặc biệt / vùng yêu thú (tách theo `151` §2) | mỗi cấp nơi có việc riêng |
| W4b | chiều sâu 8 khuôn / 25 lĩnh vực thế lực, 2 đợt: khung 7 khe chung + khe kỷ luật tuỳ chọn + khe riêng theo lĩnh vực, co giãn 3 mức (`151` §3, §5); vận hành, thăng tiến, sự kiện nội bộ (đại tỉ, đấu giá…). **Đợt 0:** nối hoặc xoá 99 hành động nội cảnh chưa chạy trước khi thêm nơi. Đợt 1 / 2 theo `151` §8 câu 4. Mỗi sự kiện khai nơi tổ chức + trạng thái ghi vào + dấu hiệu người chơi thấy | mỗi lĩnh vực có ít nhất một nơi và một việc chạy thật; không còn hành động nội cảnh chết |
| W5 | đổi chủ, chiến tranh, thế lực tự phát, phụ thuộc (cống nạp) vs quy thuận / sáp nhập thành phân đà, đưa sổ nợ `tra_dua.js` sang `CN` | 30 năm không ai nuốt một nước; đo tỉ lệ sụp vì đói so với vì thua trận; không chư hầu nào sụp chỉ vì cống nạp; phần ngân khố của thế lực giàu nhất có trần (`151` §8 câu 5) |
| W6 | người chơi lập băng rồi quản lý; sự kiện còn lại | chơi thử |

## 12. Luật tương tác giữa các hệ [CHỐT 2026-12-20]

Khi luật ở đây khác với mô tả ở mục trên thì theo luật ở đây.

| # | Cặp hệ | Luật |
|---|---|---|
| L1 | Dân ↔ NPC có tên | dân nút = tổng, **đã gồm NPC**; vô danh = tổng − có tên (không âm). Quân và người tuyển là tập con. NPC đi xa: tính dân, tuyển, thuế ở nơi cư trú; ăn ở nơi đang đứng |
| L2 | Dân ↔ lương thực đang chạy | **dân vô danh mặc định tự cấp**, chỉ phần dư hoặc thiếu (mất mùa, chiến loạn, bị hút lao động) mới ra chợ. Lương thực giữ cân ở cấp nước qua W1–W2, chỉ xuống cấp nút khi đã có đường và trung chuyển (W3) |
| L3 | Đơn vị dân | **một đơn vị chung** cho cả 7 nước (di dân không phình hay bốc hơi) |
| L4 | Kiểm soát ↔ chi phối | hai ngưỡng (giữ thấp hơn giành). Đổi chủ khi **quá nửa số tháng trong một cửa sổ** ở dưới ngưỡng, không đòi liên tiếp. Tụt tạm chỉ làm giảm thu, an ninh |
| L5 | Đoàn kết ↔ kiểm soát | hai biến riêng; mất một nút không tự trừ đoàn kết, chỉ qua hậu quả (thiếu lương, chết người) |
| L6 | Thoả thuận ↔ sổ nợ | thoả thuận giữ cam kết; sổ nợ chỉ giữ hệ quả xung đột. Mỗi món nợ mang **mã gốc** (sự kiện hoặc thoả thuận): một gốc một nợ |
| L7 | Cổng chặn ↔ qua lãnh thổ | **một hàm "quyền qua"** dùng cho cả hai: cho qua, thu phí, chặn, lẻn. Đã trả phí hoặc lẻn được thì cổng không chặn lần nữa |
| L8 | Bạc | mọi khoản trả ra phải lấy từ một quỹ có thật. **Góp vốn hiện đang tự sinh bạc** (tiền lời cộng thẳng cho người góp): chuyển sang quỹ thế lực rao kèo, lỗ lãi vào sổ đó |
| L9 | Tin ↔ quyết định | thế lực chỉ cân nhắc theo điều đã biết: sổ mình đúng; chi nhánh có thể trễ, sai; bên ngoài theo nguồn. Thế lực không NPC nghe tin ở cứ điểm. Niềm tin của thế lực nằm trong khối được chụp, **mô phỏng và thật dùng cùng luật** (quy ước "mô phỏng: tin luôn đúng" chỉ áp cho tin người chơi đọc) |
| L10 | Chiến tranh ↔ hậu cần | mỏi mệt chỉ tăng trong một cuộc chiến (bảo đảm có điểm dừng); `CN` tính cả khả năng đạt mục tiêu và việc bỏ lỡ. Sụp cũng là một cách kết thúc |
| L11 | Truyền tống | chở người và vật nhỏ quý, **có hạn mỗi tháng**; không chở hàng số lượng, xe, quân. Phong toả vẫn có tác dụng vì nhắm lương và hàng khối lớn |
| L12 | Quốc gia | không thành thực thể: là lớp địa lý và thị trường; triều đình C0 đại diện, ra quyết định như quan phủ |
| L13 | Giá khi cạn | dùng biên đang chạy (lương thực 0,8–2); cạn hẳn thì **quầy trống**, thương hội bị kéo bởi đơn đặt chưa đáp ứng chứ không chỉ bởi giá |
| L14 | Người chơi ↔ tin | thay đổi tại chỗ tự thấy; thay đổi xa chỉ tới qua người mang tin (thương nhân, khách, người lánh nạn, người quen) |
| L15 | Thủ lĩnh | 56 thế lực không người vẫn sinh sẵn hồ sơ thủ lĩnh tối giản |

**Thẻ tài chính (L16):** người chơi không phân bổ bạc thường kỳ; **chỉ khi khủng hoảng** mới có thẻ cắt chi, vay, bán, đền.

**Bài kiểm dài hạn:** kinh tế sụp · giá chạm trần kéo dài · chiến tranh không dứt · chi phối dao động hoặc đóng băng · người chơi ở thôn xa không nhận ra thế giới đổi · tổng bạc phình hay teo.

## 13. Rủi ro

- Mô phỏng đúng mà người chơi không cảm thấy gì.
- Quả cầu tuyết, sụp dây chuyền, hoặc đứng yên.
- Hệ mới chạy song song hệ cũ (nợ thế lực, giữ điểm, lương thực, góp vốn, thuế nút) thay vì gộp.
- Dân tổng hợp làm lệch kinh tế lương thực đã cân.
- Quá nhiều phần mới cùng lúc ở W1–W2.
- Kích thước lưu ván trên trình duyệt, điện thoại.

## 14. Đổi so với bản 1

Bổ sung cơ chế đã có (sổ nợ thế lực, tin, lương thực, tiền trang, góp vốn). Thêm kiểm soát thực tế, dân tổng hợp, thoả thuận, đoàn kết và ly khai, bốn tình trạng, bậc thang khủng hoảng, kết thúc chiến tranh, qua lãnh thổ, chống rò tiền. Vai trò gộp 4 nhóm tính toán. Trạng thái nút còn 4. Đảo thứ tự: dân và trạng thái nút làm trước đoàn hàng.
