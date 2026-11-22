# Cơ chế còn thiếu (rà soát toàn bộ, 2026-11-19)

> **Phạm vi:** chỉ liệt kê **cơ chế chưa có hoặc chưa có quy trình**. **Không** liệt kê cái đã có cơ chế mà chỉ chờ con số/công thức đem test (xem mục 5). Kèm: vì sao thiếu, phụ thuộc, và **câu hỏi cơ chế** cần bạn quyết. Thứ tự đề xuất ở mục 4.

## 1. Nền mô phỏng (cần có trước)
| # | Cơ chế thiếu | Vì sao cần / hiện trạng | Câu hỏi cần quyết |
|---|---|---|---|
| A1 | **Kiến trúc mô phỏng tự hành** | Đã chốt NPC tự hành bằng tag, nhưng chưa có: **nhịp (tick)**, **mức chi tiết** (thế lực / NPC có tên / nhân lực vô danh), lịch ra quyết định, **tua nhanh khi người chơi vắng mặt** (chế độ thường chơi lâu) | Mô phỏng chi tiết tới cấp nào; ai quyết định ở mỗi cấp |
| A2 | **Bộ chọn hành động của NPC / thế lực** | Có tag, tính cách, bảng xu hướng (chỉ dấu +/−), nhưng chưa có **cách chọn một hành động** (mục tiêu → ứng viên → chọn → thực thi → hậu quả) | Chọn theo "điểm ưu tiên" hay luật if-then; có ngẫu nhiên không |
| A3 | **Vòng đời NPC** | Chưa có già, **tuổi thọ theo cảnh giới**, chết tự nhiên, **sinh NPC thay thế**, đệ tử/con cháu nối nghiệp; cần cho chế độ thường dài và cho cơ chế kế vị | NPC có tuổi thật không; có sinh dân mới không |
| A4 | **Thang thời gian và nhịp ván** | Cốt truyện dùng n ngày; chế độ thường chưa có độ dài ván, mối liên hệ giữa **tuổi**, **tu luyện** và thời gian | Một ván chế độ thường dài khoảng mấy năm game |

## 2. Chiến đấu
| # | Cơ chế thiếu | Hiện trạng | Câu hỏi cần quyết |
|---|---|---|---|
| B1 | **Trận quy mô lớn / tổng hợp** | Đã ghi "tính sau": một lượt cho n người hoặc bổ sung dần khi ngã. Chưa có cách **giải quyết trận thế lực vs thế lực, công thành, đồ** | Chọn một lượt gộp hay bổ sung dần; người chơi tham gia thế nào |
| B2 | **Thuật toán "đồ"** | Có khung (điều kiện, tag, phản ứng), thiếu **quy trình**: ai bảo vệ, ai chạy, **cái gì quyết định chạy thoát** (tốc độ? số người? địa hình?), thương vong, tha người chạy, **người sống sót → băng tầng 5 / di dân** | Chạy thoát dựa vào yếu tố nào |
| B3 | **Chọn kĩ năng trong trận** | Kĩ năng có hiệu ứng chủ động, **tiêu hao nhiều loại**, trạng thái xếp tầng; chưa rõ **tự động ưu tiên hay chọn tay**, kĩ năng nào dùng trước, hồi nội công/tâm lực | Người chơi chọn tay hay tự động; NPC dùng luật nào |
| B4 | **Trang bị và vật phẩm** | Chỉ có vũ khí (một món). Chưa có **giáp/phòng cụ, pháp bảo** (đã "để dành"), túi, quy tắc rèn/nâng, kho vật phẩm chung cho vật phẩm cảm ngộ, đan dược mới | Có giáp và pháp bảo không; vật phẩm tiêu hao theo kiểu gì |

## 3. Tiến trình, thế giới, xã hội, người chơi
| # | Cơ chế thiếu | Hiện trạng | Câu hỏi cần quyết |
|---|---|---|---|
| C1 | **Đột phá trên thang 19 nấc** | Game cũ dùng 14 phẩm × 3 kỳ; thế giới dùng 19 nấc / 7 đại cảnh giới (test H01 chưa làm). Chưa có **bình cảnh, tiểu/đại đột phá, điều kiện, rủi ro** ở thang mới | Giữ kiểu tiểu/đại cảnh giới như cũ không |
| C2 | **Tạo nhân vật** | Chưa có: **xuất thân + chủng tộc + roll tư chất**; người chơi chọn chủng tộc nào (chỉ Nhân Tộc?); chọn chế độ khi bắt đầu | Người chơi có chủng tộc nào |
| C3 | **Học kĩ năng đầu–cuối** | Nguồn học đã nêu (thầy, mua công khai, bí tịch, cơ duyên, mô phỏng) nhưng **chưa có chợ công pháp** (ai bán gì, ở đâu, điều kiện, giá), quy trình thầy truyền | Mua công pháp ở đâu; thầy truyền thế nào |
| C4 | **Thương tích, bệnh, độc ngoài trận** | Có nội thương, độc trong trận; chưa có **trạng thái kéo dài ngoài trận**, chữa trị, tàn phế (ví dụ "tự phế công pháp") | Có tàn phế vĩnh viễn không |
| D1 | **Kinh tế liên vùng** | Game cũ chỉ có thị trường một thị trấn. Chưa có **giá theo vùng, thương lộ, tiêu cục / vận tải, thuế, thiên tai** | Mô phỏng kinh tế tới mức nào |
| D2 | **Kinh tế thế lực** | Quản lý có "nhân lực, vật tư" nhưng chưa có **nguồn thu/chi, sinh nhân lực, hao tổn, suy thoái/tăng trưởng** | Thế lực sinh nhân lực/vật tư ra sao |
| D3 | **Chiến tranh và ngoại giao** | Có quan hệ tĩnh và phe; chưa có **tuyên chiến, đình chiến, liên minh, cống nạp**, **chiếm khu bằng chiến tranh** (khác đồ), cai trị sau khi chiếm | Chiến tranh có do NPC tự hành khởi xướng không |
| D4 | **Di chuyển trên bản đồ lớn** | Bản đồ 48 nút + khu thấp chưa có luật đi: **thời gian, chi phí, nguy hiểm, gặp gỡ trên đường, quyền hạn cửa quan, phương tiện** | Có gặp gỡ ngẫu nhiên không |
| D5 | **Dân số và di dân** | Chưa có cách **dân số khu đổi** sau đồ/chiến tranh, người tị nạn đến đâu, thôn ẩn thay đổi | Dân tị nạn tính thế nào |
| D6 | **Sinh nội dung thủ tục** | "Thôn ẩn" (không đặt tên) và NPC vô danh cần **sinh ra khi người chơi đến**; chưa có quy trình | Sinh theo mẫu nào, giữ nhất quán ra sao |
| E1 | **Tư pháp, truy nã, treo thưởng** | Đã có ý bổ đầu/quan huyện thêm nhiệm vụ treo thưởng; chưa có **bounty, bắt giữ, giam, xử, giảm án** | Bị bắt thì sao |
| E3 | **Khung nhiệm vụ / cơ duyên (storylet)** | Cần cho cơ duyên **thần công vô chủ**, thử thách ẩn thế, **39 nhiệm vụ vai trò**, treo thưởng; chưa có **mẫu chung**: điều kiện kích hoạt, trạng thái, phần thưởng, lặp lại | Một mẫu chung hay nhiều loại |
| F1 | **Lập băng của người chơi** | Đã chốt làm băng nhỏ trước, chưa có **điều kiện lập, tuyển, nâng cấp thành thế lực, trụ sở** | Cần "cơ sở" không (bạn đã gạt loại tài nguyên đất đai) |
| F2 | **Kế vị và soán ngôi (quy trình)** | Có ý "kế vị học thần công nhanh", thách đấu thăng cấp; chưa có **quy trình kế vị khi chủ chết** (chỉ định, bầu, đấu), **soán ngôi** hợp lệ và hậu quả | Kế vị theo luật nào |
| F3 | **Hệ thống Thiên Đạo ngoài mô phỏng** | Chức năng của "hệ thống" mới chỉ có mô phỏng; chưa có **mức nói chuyện, lộ thông tin, nâng cấp, mất/còn** | Hệ thống làm gì ngoài mô phỏng |
| F4 | **Kết cục và chuyển trạng thái** | Story: ba hướng kết cục **chưa chốt**; thường: "trùm bản đồ" chưa có điều kiện/chuyển trạng thái; chưa rõ **chết, quay lại (rewind)**, **đổi chế độ giữa chừng** | Chết có quay lại không |

## 4. Thứ tự đề xuất (theo phụ thuộc)
1. **A1, A2** (nền tự hành) → là điều kiện cho gần như mọi thứ khác.
2. **B2, B1** (đồ và trận quy mô lớn) → vì đã chốt là hạt nhân của cốt truyện tự hành.
3. **E3** (khung nhiệm vụ / cơ duyên), **C1, C2, C3** (đột phá 19 nấc, tạo nhân vật, học kĩ năng) → để người chơi bắt đầu và đi được đường dài.
4. **B3, B4** (chọn kĩ năng trong trận, trang bị) → để hệ kĩ năng mới chạy được.
5. **D4, D1, D2, D3, D5, D6** (bản đồ lớn, kinh tế, chiến tranh, di dân, sinh nội dung).
6. **E1, F1, F2, A3, A4, C4, F3, F4** (tư pháp, lập băng, kế vị, vòng đời, thời gian, thương tích, hệ thống, kết cục).

## 5. Cố ý loại khỏi danh sách
- **Đã có cơ chế, chỉ cần con số / test:** hội tâm và khí vận, hệ số phẩm cấp và thần công, tốc độ tăng tư chất, độ quen (NPC biết tính cách nhau), xu hướng hành động, hệ số kế vị học nhanh, số thẻ quản lý mỗi kỳ, tỉ lệ thôn tính / đồ, xác suất NPC tìm thần công vô chủ, trần NPC tự do.
- **Hoãn có chủ ý:** khoảng cách và tầm xa (cung, ám khí), loại binh khí "phủ"; cơ chế huỷ công pháp (đã bỏ), trò giả vờ tính cách (đã bỏ).
- **Không phải cơ chế nhưng cần làm** (kĩ thuật/UI): nối dữ liệu `the_gioi/` vào game, đổi 14 phẩm → 19 nấc trong engine, UI bản đồ xám lộ dần, thẻ quyết định quản lý, chân dung NPC sinh theo thuộc tính, bố cục điện thoại, nối trận với `engine.fight`, bot 100 ván để kiểm thử.

## 6. Cập nhật sau trả lời của người dùng (2026-11-19)
| Mục | Tình trạng mới |
|---|---|
| A1, A2 (nền tự hành, bộ chọn hành động) | **Có khung:** bot điều khiển theo **tag**, dùng chung cho NPC tự hành và mô phỏng của người chơi (`31`). Còn **nhịp, mức chi tiết, tua nhanh** (A1) |
| B1, B2 (trận lớn, đồ) | **Có khung thuật toán** (`24` §3): hàng đợi thay người sau n giây; pha chạy theo tỉ lệ ngáng chân, số người chạy, tốc độ, vận may, tính cách; sát thương `x` trên `y%`. Còn **số** (đi vào test) |
| B3 (chọn kĩ năng trong trận) | **Đã chốt** (`25` §11): tắt kĩ năng, đổi công pháp, pause để đổi (địch thấy), tiêu hao HP / thể lực / tâm lực / nội công / kình lực. Còn: ý nghĩa "địch thấy" |
| B4 (trang bị) | **Không có độ bền** (đã chốt). Còn: giáp, pháp bảo có không |
| C1 (đột phá 19 nấc) | **Dữ liệu điều kiện có** (`32` §3: hành vi, vật phẩm, nơi chốn, rủi ro từng nấc). Còn: **ánh xạ vào engine** (thay 14 phẩm × 3 kỳ) |
| C3 (học kĩ năng) | Vật phẩm tiến trình đã dựng (`32`); còn **chợ công pháp** (ai bán kĩ năng nào) |
| **E3 (nhiệm vụ, cơ duyên)** | **Chuyển sang "thiếu nhưng sau đó"**; hướng (người dùng): nhiệm vụ **tự sinh từ NPC và vai trò thế lực** (NPC cần tài nguyên, cứu người, truy sát → **treo thưởng** hoặc **người quen nhờ**; NPC quen có thể **truyền công hoặc tấn công**); **chuỗi nhiệm vụ thế giới viết tay**; **cơ duyên lấy công pháp, kỳ ngộ** để bước sau, dựng chơi thử, chưa gấp |
| **D7 (mới): NPC không thể công kích theo khu vực** | **Thiếu hẳn**: cần quy tắc **loại NPC nào bất khả công kích ở khu vực nào** (ví dụ chủ quán, quan trọng cho kinh tế và nhiệm vụ). Câu hỏi: có bị đồ không; có ngoại lệ khi người chơi hoặc phe tay sai ra tay |

### D7 đã chốt (người dùng, 2026-11-19): NPC bất khả kháng
- **Là ai:** người **bán hàng cho người chơi** (chủ tiệm, chủ quán…), **y quán**, **tiệm rèn**; **trong tông môn**: người **giao nhiệm vụ**, người **bán sách** và các vai phục vụ tương tự.
- **Không tham gia thế sự** (không phe, không chọn bên, không đánh nhau, không bị truy sát).
- **Khi thành bị đồ: họ biến mất** (không chết, không thành người tị nạn, không sinh băng tầng 5). Sau đó chức năng của họ không còn ở nơi đó (người chơi mất chỗ mua bán, chữa bệnh, nhận nhiệm vụ ở khu bị đồ).
- Hệ quả thiết kế: cần cờ `bat_kha_khang` cho vai trò; đồ một khu **làm mất dịch vụ** của khu đó, và khu cần có cách **hồi phục dịch vụ** (khi đổi chủ hoặc thành ổ thế lực) — chưa quyết (còn mở).


> **2026-11-20 cập nhật (lượt 3):** D7 **giữ nguyên** cho người bán hàng (NPC ngoài nhân quả, không giết được, biến mất khi khu vực sụp đổ); các NPC khác đều giết được. Xem `36` mục 2.1.

> 2026-11-20: F3 hoãn tới lúc làm tuyến nhiệm vụ/cơ duyên; F4 chốt không có đại kết cục (xem 37 §7).
