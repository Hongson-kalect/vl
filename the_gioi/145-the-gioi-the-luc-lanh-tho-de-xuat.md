# Thế giới: thế lực, lãnh thổ, kinh tế (thiết kế đề xuất, 2026-12-20)

> **Trạng thái: ĐỀ XUẤT, chưa duyệt, chưa có code.** Tài liệu viết để đọc độc lập: người đọc (người hoặc AI khác) không cần thấy mã nguồn.
> Nhãn dùng trong bài: **[CHỐT]** người làm game đã quyết · **[CÓ]** đã chạy trong bản demo · **[ĐX]** đề xuất mới của tài liệu này · **[HỎI]** cần người làm game quyết.
> Bài này bàn **cơ chế trước, con số sau**. Số nào có mặt đều là số tạm.

## 0. Gửi người phản biện

Mục tiêu nhờ phản biện: **tìm thiếu sót ngay từ đầu**, tránh phải bổ sung cơ chế giữa chừng khi đã code.

Xin trả lời theo đúng thứ tự:
1. **Thiếu gì?** Thực thể, dòng chảy, sự kiện, trường hợp biên nào chưa có mà sớm muộn cũng phải thêm, và thêm muộn thì phải đập phần nào.
2. **Vòng lặp nào sẽ hỏng?** Lạm phát, thế lực giàu càng giàu, sụp dây chuyền, thế giới đứng yên, người chơi không thấy được gì.
3. **Chỗ nào thừa hoặc quá phức tạp** so với giá trị người chơi nhận được.
4. **Trả lời các câu [HỎI]** ở mục 12, kèm lý do.
5. **Thứ tự làm** ở mục 11 có hợp lý không.

Ràng buộc khi góp ý: không đề nghị đổi các mục [CHỐT] trừ khi chỉ ra được lỗi cụ thể; không đề nghị mô phỏng từng người dân; không đề nghị con số chi tiết.

## 1. Bối cảnh game

- **Thể loại:** mô phỏng nhân sinh võ hiệp, tranh thủy mặc, HTML/JS, dự định bán trên Steam và CH Play (mua đứt, thêm bản mở rộng).
- **Tiền đề:** tiền truyện của một game tu tiên. Tu Chân giới thao túng phàm giới. "Hệ thống" trong người nhân vật chính cho phép **mô phỏng trước tương lai** (tốn bạc).
- **Hai chế độ [CHỐT]:** *cốt truyện* (có đại kiếp, 5 pha: tin đồn, điềm báo, huyết tẩy, thôn tính hàng loạt, thu hoạch) và *thường* (không đại kiếp, thế lực vẫn cạnh tranh, vẫn nguy hiểm). Cùng một thế giới, đại kiếp là **lớp phủ bật/tắt**. Hệ thế lực phải chạy được cả hai.
- **Người chơi:** xuất thân thấp, tư chất kém, chỉ khí vận tốt. Đi lên nhờ hệ thống.
- **Thời gian [CHỐT]:** đơn vị là **tháng**. Mỗi tháng người chơi tiêu tâm lực cho hành động rồi "sang tháng". NPC lập kế hoạch theo tháng.
- **Sức mạnh:** 19 nấc, 7 đại cảnh giới (Phàm Phu, Ngoại Luyện, Nội Tức, Thông Mạch, Hóa Kình/Tông Sư, Đại Tông Sư, Cực Cảnh). Quân đông vẫn giết được cao thủ.
- **Thế giới:** 7 nước cân bằng (Đại Dực, Vân Thủy, Thiết Lân, Sa Đà, Tuyết Sơn, Vạn Diệp, Phù Hải), không nước nào nuốt nổi nước khác.
- **Bản đồ [CÓ]:** 210 nút, 312 đường (hiện chỉ có số km). Cấp nút: T1 trung tâm 14, T2 thành 30, T3 trấn 41, T4 thôn 92, KDB khu đặc biệt 10 (hắc thị, cấm địa), VY vùng yêu thú 23.
- **Truyền tống [CHỐT]:** chỉ thế lực tầng C1–C3 có (C0 chưa xác nhận), không tạo mới được.

## 2. Nguyên tắc bắt buộc

1. **NPC tự cân nhắc [CHỐT]:** mọi hành động do người/thế lực tự so lợi và hại theo tính cách, không dùng cổng cứng cộng xúc xắc. Xác suất chỉ dùng cho **kết quả** (bị bắt, bị thương, tin sai). Mọi cân nhắc đi qua một module chung (`CN`): yếu tố lợi/hại đăng ký một lần, hành động chỉ khai báo danh sách lợi, hại, hệ số. Đơn vị quy đổi là bạc.
2. **Công bằng:** người chơi và NPC cùng luật. Người chơi chỉ biết điều đã nghe (tin lan theo độ quen), không có bảng thông tin toàn thế giới.
3. **Tất định:** cùng hạt ván thì thế giới diễn biến giống nhau (cần cho tính năng mô phỏng tương lai, chạy trên bản sao thế giới).
4. **Số tổng hợp:** không mô phỏng từng người dân, từng món hàng nhỏ.
5. **Không uỷ quyền [CHỐT]:** khi người chơi quản lý đơn vị, họ tự quyết các thẻ; không xử lý thì giữ nguyên.
6. **Không thêm cơ chế ngoài thiết kế** khi code; ý mới ghi lại để bàn.

## 3. Hiện trạng (đo trên demo đầu ván, một hạt)

| Mục | Số đo |
|---|---|
| Thế lực lớn và vừa (C0–C4) | 99 |
| Thế lực nhỏ địa phương (gia tộc, võ quán làng…) | 139, chưa có quan hệ cha–con |
| NPC có tên | 748, trong đó 561 thuộc một thế lực |
| Trong 99 thế lực | **56 không có NPC nào**, 11 có 1–2, 24 có 3–9, 8 có từ 10 |
| Điểm tài nguyên (mỏ, vùng dược, địa bảo, bãi thú) | 215 |
| Nút có danh sách thế lực bị lặp mã | 139 / 210 |
| Nút không có thế lực nào | 23; nhiều nhất một nút 20 thế lực |

Quân số ghi trong dữ liệu (trung vị theo tầng): C0 150.000 · C1 15.000 · C2 4.000 · C3 300 · C4 35. Mỗi thế lực còn có lĩnh vực, thủ lĩnh, nút nhà, điểm chính–tà [CHỐT], quan hệ với thế lực khác.

**Đã chạy:** vào thế lực; chức vụ, cấp 7→4, lương, nhiệm vụ; tranh chức; kế vị; quan hệ thế lực có biến động; trả đũa; treo thưởng truy nã; cổng chặn; giữ và giành điểm tài nguyên; thuế dồn vào quỹ theo nút; kho vật liệu theo nút; lương thực theo nước; NPC đi lại có mục đích; bí cảnh.

**Chưa có:** ngân khố / kho / mục tiêu của thế lực (tiền trả đũa hiện lấy từ túi người đứng đầu); thương đoàn (mới mô phỏng ngoài game); đánh chiếm nơi chốn; thế lực tự phát; quản lý của người chơi; 16/17 loại sự kiện thế giới; trạng thái của thành, trấn, làng.

## 4. Mục tiêu và ngoài phạm vi

**Mục tiêu [ĐX]:** thế lực là **tổ chức có sổ sách và quyết định**, không chỉ là nhãn của NPC. Người chơi thấy được: giá đổi có lý do, đường thành nguy hiểm có lý do, nơi quen đổi chủ có lý do, và có việc để làm trong đó.

**Ngoài phạm vi bài này:** trận đánh, cân bằng số, lời văn, giao diện chi tiết, nội dung đại kiếp (chỉ chừa chỗ cắm).

## 5. Mô hình thực thể

### 5.1 Thế lực (99 + 139 địa phương) [ĐX]
| Trường | Nghĩa |
|---|---|
| Danh tính (đã có) | tầng, lĩnh vực, nước, chính–tà, thủ lĩnh, nút nhà |
| `cha` | thế lực mẹ (phân đà, thế lực phụ thuộc); rỗng nếu độc lập |
| Ngân khố | bạc của tổ chức, tách khỏi túi người đứng đầu |
| Kho vật tư | 2–4 loại theo lĩnh vực [CHỐT 21 §9.3: vật tư theo loại tổ chức] |
| Nhân lực | **một con số** [CHỐT]: người không tên; NPC có tên là cán bộ |
| Cứ điểm | danh sách nút đặt cơ sở |
| Tài sản | điểm tài nguyên, đường / bến đang kiểm soát |
| Uy thế | ảnh hưởng tuyển người, đòi phần, ngoại giao |
| Mục tiêu | 1–2 hướng hiện tại (mở rộng, giữ, báo thù, tích luỹ, chiêu đồ) |

### 5.2 Nơi chốn (nút) [ĐX]
**Ba lớp sở hữu**, thay cho danh sách phẳng hiện nay:

| Lớp | Ai | Được gì | Phải lo gì |
|---|---|---|---|
| Hành chính | quan phủ (vùng hoang: không ai) | thuế, luật, cổng | an ninh, đường |
| Chi phối | tối đa 1 thế lực | bảo kê, ưu tiên tuyển người và khai thác | che chở, giữ địa bàn |
| Hiện diện | nhiều thế lực | cơ sở, tin, buôn bán | chỉ tài sản của mình |

Trạng thái của nút: **an ninh, phồn thịnh, dân (theo dải), mức thuế, lòng người**, chợ (đã có kho).

| Cấp | Người đứng đầu | Việc riêng | Chỗ hỏng khi bị bỏ mặc |
|---|---|---|---|
| T1 trung tâm | triều đình, đại thế lực | đại hội, đấu giá, ban lệnh | tranh quyền |
| T2 thành | tri phủ / đại gia tộc | chợ vùng lớn, trung chuyển hàng | giá tăng, bang hội lấn |
| T3 trấn | huyện lỵ; chủ trấn là gia tộc, võ quán, bang | chợ vùng, cổng gia nhập, trạm tin | bảo kê, cướp đường |
| T4 thôn | lý trưởng, trưởng tộc | sản xuất lương, thợ săn, dược | đói, bỏ làng, sinh thổ phỉ |
| KDB | chủ ngầm | hắc thị, nhận thuê, giấu người | bị tiễu |
| VY | không ai | săn, hái, mỏ | thú tràn ra |

### 5.3 Đường [ĐX]
Loại (quan đạo, đường mòn, sông, biển, núi) · thời gian đi · **độ nguy hiểm** · bên kiểm soát · phí · trạng thái (thông, tắc, bị chặn). Phương tiện: đi bộ, ngựa, xe, thuyền [ĐX cũ].

### 5.4 Đoàn hàng [ĐX]
Nguồn, đích, chặng, loại hàng, lượng, sức hộ tống, chủ hàng. Hàng đi **nhiều chặng qua thành trung gian**: mô phỏng ngoài game cho thấy không có thương đoàn chỉ đáp ứng 25 % nhu cầu, có thương đoàn lên 76,5 %; giới hạn là tầm với và tốc độ, không phải sức chở.

### 5.5 Mỏ và vùng tài nguyên
[CHỐT]: vùng dược / thú **không cạn**, chỉ dao động mùa và bị khai thác quá thì giảm tạm; mỏ có trữ lượng, số người khai thác tối thiểu và tối đa, dùng hết 2/3 thì sinh mỏ mới ngẫu nhiên trong nước.

## 6. Một tháng của thế giới [ĐX]

1. **Sản xuất:** điểm tài nguyên, ruộng, xưởng ra hàng theo nhân lực được phân bổ.
2. **Thu:** thuế, bảo kê, bán hàng, học phí, phí hộ tống.
3. **Chi:** nuôi người, lương, vật tư tiêu hao, vật tu hành cho môn đồ.
4. **Vận chuyển:** đoàn hàng đi một chặng, xét cướp.
5. **Thiếu hụt:** không đủ chi thì cán bộ bất mãn, nhân lực giảm, có người bỏ đi.
6. **Quyết định:** người đứng đầu chọn 1–2 hành động cho tháng sau.
7. **Hậu quả:** nút đổi an ninh và phồn thịnh, quan hệ đổi, tin được sinh và lan.

Cân nhắc của thế lực dùng tính cách **người đứng đầu** (thủ lĩnh đổi thì hướng đổi). Thế lực không có NPC nào vẫn chạy bằng tính cách mặc định theo lĩnh vực và chính–tà; khi người chơi tới gần thì mới sinh người.

### 6.1 Hành động cấp thế lực

| Nhóm | Hành động | Lợi chính | Hại chính |
|---|---|---|---|
| Kinh tế | khai thác; buôn chuyến; mở cơ sở; đổi mức thuế / phí | bạc, vật tư | vốn, rủi ro đường, lòng người |
| Nhân sự | tuyển; đào tạo; phát vật tu hành; phát lương thêm | nhân lực, trung thành | chi phí |
| Lãnh thổ | cử đội giữ; giành điểm; giành quyền chi phối nút; lập phân đà; bỏ cứ điểm | nguồn thu lâu dài | tổn thất, thù, tiếng xấu |
| Đối ngoại | liên minh; hoà giải; tối hậu thư; khai chiến; quy thuận | an toàn, đồng minh | mất tự chủ, bị kéo vào chiến |
| Trị an | tuần tra; tiễu phỉ; treo thưởng | đường thông, uy tín | nhân lực, ngân quỹ |
| Ngầm | dò tin; mua chuộc; ám toán; cướp đoàn | thông tin, lợi nhanh | bị lộ, bị trả đũa |

Mỗi hành động cần người thì **sinh nhiệm vụ** cho thành viên (NPC và người chơi). Không ai nhận thì làm bằng nhân lực, kết quả kém hơn.

### 6.2 Kết cục của thế lực
Lớn lên · suy yếu (mất cứ điểm) · quy thuận · sáp nhập thành phân đà [CHỐT 36 §5.1] · tan rã · bị diệt · **đổi chủ, không xoá** (nguyên tắc sự kiện 70). Cần chặn một thế lực nuốt hết: chi phí giữ tăng theo số cứ điểm và khoảng cách, trần theo tầng [ĐX 36 §5.2], các thế lực khác liên minh chống kẻ mạnh [ĐX].

## 7. Cơ cấu tổ chức bên trong

- **Cây đơn vị [ĐX cũ 21]:** thế lực → phân đà (theo nơi) → bộ phận (theo vai trò) → nhóm.
- **Cấp bậc 1–7:** thủ lĩnh, phó, trưởng lão, trưởng bộ phận, cốt cán, chính thức, ngoại vi.
- **13 vai trò:** chỉ huy, chiến đấu, hậu cần, chính trị, tình báo, chế tác, tài chính, chấp pháp, y dược, giáo học, nghi lễ, ngoại giao, vận chuyển.
- **Lên cấp [CHỐT]:** tổ chức trọng thực lực thì thách đấu và đủ điểm; tổ chức khác thì chờ ghế trống.
- **Người chơi quản lý [CHỐT thứ tự]:** làm **băng nhỏ của người chơi trước**, rồi cấp 4 (một bộ phận), cấp 3 (phân đà, đối ngoại), cấp 2–1 (cả thế lực). Mỗi kỳ vài thẻ: phân bổ, nhân sự, chỉ đạo, đối ngoại. Cấp ≥ 3 mất tự do đi lại, gánh thù của thế lực.

### 7.1 Tám khuôn thế lực

| Khuôn (số) | Nguồn thu | Cần | Vật tư riêng | Hành động hay làm | Sự kiện riêng | Đứt nguồn thì |
|---|---|---|---|---|---|---|
| Quan phủ (12) | thuế, phí ải | dân yên, lương | lương thảo, quân khí | tuần tra, tiễu phỉ, treo thưởng, đổi thuế | giới nghiêm, tăng thuế, trưng binh | mất kiểm soát, phỉ lộng |
| Tông môn (24) | điểm tài nguyên, dân che chở | đệ tử, linh dược | dược, công pháp | thu đồ, khai thác, giữ bí cảnh | đại tỉ, tranh tài nguyên, tông môn chiến | đệ tử bỏ, mất truyền thừa |
| Bang phái (25) | bảo kê, cướp, tin, đánh thuê | địa bàn | binh khí, tin | thu phí, cướp đoàn, mở chợ đen | tranh địa bàn, thanh trừng | nội chiến, tan rã |
| Thương hội (6) | chênh giá, đấu giá, cho vay | đường thông, vốn | hàng hoá | chuyển hàng, ép giá, thuê hộ tống | đấu giá, cạnh tranh, vỡ nợ | giá vùng tăng vọt |
| Tiêu cục (3) | phí hộ tống | người giỏi, uy tín | xe, ngựa | nhận tiêu, mở tuyến | mất tiêu, đền nợ | hàng đi không hộ tống |
| Xưởng (11) | chế tác | nguyên liệu | quặng / dược / vải | mua nguyên liệu, nhận đơn | thiếu nguyên liệu, ra món quý | hết đan, hết khí |
| Thế gia (4) | mỏ, ruộng, thông gia | con cháu, đất | lương, khoáng | mở rộng đất, liên hôn | tranh gia sản, liên hôn đổ vỡ | phân nhà |
| Võ quán (14) | học phí, thuê người | danh tiếng | dược thường | dạy, tỉ võ | phá quán | đóng cửa |

Địa điểm và hành động bên trong từng khuôn (đại điện, nhiệm vụ đường, khu luyện võ, tàng kinh, dược phòng, kho, hậu sơn, cấm địa…) đã có thiết kế riêng và đã vào demo; bài này chỉ cần nối chúng với sổ thế lực (ví dụ mua ở dược phòng trừ kho thế lực).

## 8. Kinh tế và dòng vật tư

- **Tiền [CHỐT]:** tông môn / thế lực lớn trả bằng **điểm cống hiến**; hành chính trả **bạc**; người với người tự định giá.
- **Giá:** xem [HỎI] 1.
- **Nguồn cung vật tu hành:** hiện NPC lấy miễn phí. [ĐX] vật phải đến từ kho thế lực, chợ, hái / săn, hoặc cướp.
- **Chỗ tiêu bạc** (chống lạm phát): nuôi người, học phí, thuế, hao hụt đường; cần đo tổng bạc thế giới mỗi năm.
- **Người chơi kiếm lời từ buôn:** bán lại cho tiệm chỉ được 50 % nên lời thật đến từ đặt hàng, thương hội, áp tiêu; hàng quý thì dễ bị nhòm ngó.

## 9. Sự kiện: sinh từ áp lực, không theo kịch bản

| Áp lực tích tụ | Sự kiện có thể sinh |
|---|---|
| hai thế lực cùng cần một điểm, thù tăng | tranh chấp nhỏ → tối hậu thư → giao tranh |
| đói, thuế nặng, mất chỗ dựa | bỏ làng, sinh thổ phỉ (thế lực tự phát) |
| đường nhiều hàng, ít tuần tra | cướp đoàn → treo thưởng → tiễu phỉ |
| kho cạn | giá tăng, thương hội đổ về, thế lực nhắm nguồn mới |
| thủ lĩnh chết | tranh ghế, ly khai, kẻ ngoài nhân cơ hội |
| người chơi / NPC lấy được vật quý | đồn đại, truy sát |

- **Chiến tranh [CHỐT 70]:** khởi phát từ áp lực, không có mốc cứng; có khoảng chờ sau tuyên chiến để phản ứng; một nơi bị đánh thì thành vùng chiến người chơi vào được.
- **Sự kiện theo lịch** (đại hội, đấu giá, bí cảnh) giữ lịch riêng, thế lực là chủ trì.
- **Thế lực tự phát (tầng C5) [CHỐT hướng]:** đủ bốn điều kiện: động cơ, nơi có điểm hở, từ 3 người cùng cảnh, một cái cớ; có trần số lượng theo nút / nước / thế giới.
- **Đại kiếp** chỉ thêm áp lực và đổi trọng số (chọn phe, huyết tẩy, thu hoạch), không viết luật riêng.

## 10. Người chơi, hiệu năng, lưu ván

- **Thấy thế giới qua:** tin đồn, người bán tin, giá chợ, cổng bị chặn, bảng nhiệm vụ. Phải có **lý do đọc được** cho mỗi thay đổi lớn ở gần.
- **Tác động được:** làm nhiệm vụ (đẩy cán cân), buôn, hộ tống, cướp, báo tin, gia nhập, lập băng.
- **Hai mức chi tiết [ĐX]:** mọi thế lực chạy bằng số; chỉ nơi người chơi ở gần hoặc quen mới có người và cảnh cụ thể. Kết quả hai mức không được mâu thuẫn.
- **Lưu ván:** chỉ lưu trạng thái thay đổi so với dữ liệu gốc; cần phiên bản hoá để ván cũ nạp được.

## 11. Thứ tự làm và cách kiểm [ĐX]

| Bước | Nội dung | Đạt khi |
|---|---|---|
| W0 | Dọn dữ liệu: ba lớp sở hữu, bỏ mã lặp, nối thế lực nhỏ với thế lực mẹ | mỗi nút có đúng chủ, không lặp |
| W1 | Sổ thế lực, thu chi tháng, chưa có quyết định | chạy 30 năm: không sụp hàng loạt, tổng bạc không phình |
| W2 | Người đứng đầu cân nhắc; phát vật tu hành; sinh nhiệm vụ | thế lực tính cách khác làm khác; NPC hết được vật miễn phí |
| W3 | Đường có thuộc tính, đoàn hàng nhiều chặng, cướp, hộ tống | hàng tới được thành; đứt đường thì giá đổi |
| W4 | Trạng thái thành / trấn / làng | mất an ninh thì dân, chợ đổi thật |
| W5 | Lãnh thổ đổi chủ, chiến tranh, thế lực tự phát | 30 năm không thế lực nào nuốt một nước |
| W6 | Người chơi: băng nhỏ, rồi quản lý theo cấp; sự kiện còn lại | chơi thử |

Kiểm chung: tất định (cùng hạt cùng kết quả), nạp lưu giống hệt, không lỗi khi chạy tự động.

## 12. Mâu thuẫn và câu hỏi cần quyết [HỎI]

| # | Vấn đề | Đề xuất |
|---|---|---|
| 1 | Giá cố định [CHỐT 36 §4.1] trái với giá vật liệu theo kho đã làm sau đó | một công thức: giá bảng × hệ số khan hiếm có biên hẹp |
| 2 | [CHỐT 21 §9.3] ngân quỹ không còn là tài nguyên người chơi phân bổ, còn bài này cho thế lực ngân khố | giữ ngân khố trong sổ để chạy kinh tế; thẻ người chơi chỉ chia nhân lực và vật tư |
| 3 | [CHỐT 36 §5.1] không có cống nạp, trong khi bản bàn quản lý (21 §3) liệt kê cống nạp từ cấp dưới | theo 36: phân đà nộp thu là chuyển nội bộ, không có cống nạp giữa hai thế lực |
| 4 | Sự kiện thế giới viết theo **ngày** (bí cảnh mở 10–20 ngày, tuyên chiến cách 3 ngày), game nay theo **tháng** | quy ra tháng; khoảng chờ tối thiểu 1 tháng |
| 5 | Nhịp bành trướng đề xuất cũ là 7 ngày | mỗi tháng một lần, lệch pha giữa các thế lực |
| 6 | 56 thế lực không có người: sinh sẵn thủ lĩnh và cán bộ, hay chạy bằng số tới khi người chơi tới | chạy bằng số, thủ lĩnh sinh sẵn |
| 7 | 139 thế lực nhỏ có chạy sổ đầy đủ không | sổ rút gọn (nhân lực, bạc, một mục tiêu) |
| 8 | Quân số dữ liệu (tới 500.000) và nhân lực làm kinh tế | tách: chỉ một phần là lao động / quân cơ động |
| 9 | Quan phủ có phải thế lực như mọi thế lực, hay là lớp luật riêng | là thế lực, thêm quyền hành chính |
| 10 | Người chơi phá được cân bằng tới đâu (diệt đại thế lực, đổi chủ thành) | được, nếu đủ lực; thế giới tự lấp chỗ trống |

## 13. Rủi ro đã thấy trước

- **Người chơi không cảm nhận được** thế giới dù mô phỏng đúng: mỗi bước phải có chỗ người chơi nhìn thấy.
- **Quả cầu tuyết** hoặc **đứng yên** (ai cũng tính thấy hại lớn hơn lợi).
- **Đè lên hệ cũ:** tranh điểm tài nguyên, trả đũa, treo thưởng, thuế nút đang chạy riêng; phải gộp vào sổ thế lực, không chạy song song.
- **Mô phỏng tương lai** phải chụp được toàn bộ trạng thái thế giới; thêm trường mới mà quên thì kết quả sai.
- **Kích thước lưu ván** trên trình duyệt và điện thoại.
