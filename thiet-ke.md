# Thanh Hà Thành — tài liệu thiết kế prototype

Bản dựng theo đúng 7 bước bạn đặt ra. Chạy thử: mở `game/index.html` (cần máy chủ tĩnh, ví dụ `python -m http.server --directory game`). Kiểm thử tự động: `node game/bot.js 80`.

## Bước 1. Thế giới, cảnh giới, địa lý, giới hạn
- **Bối cảnh:** thành nhỏ Thanh Hà, vùng núi, võ hiệp. 13 địa điểm (9 trong thành, 3 ngoài thành: rừng, mỏ cũ, sơn trại).
- **Cảnh giới (14 bậc):** Dân thường → Cường tráng → Có chút võ nghệ → Vô phẩm → Cửu phẩm (nhập lưu) → Bát phẩm → … → Nhất phẩm → Tiên thiên. Chỉ số nền tăng khoảng 1,5 lần mỗi bậc, nên chênh một bậc gần như quyết định, và công pháp, vũ khí chỉ bù được một phần.
- **Giới hạn vùng:** Bát phẩm. Chỉ có hai người đạt: huyện lệnh và trại chủ. NPC không thể vượt trần, main cũng vậy. Muốn vượt thì phải rời thành (ending "Bước ra thiên hạ").
- *Giả định cần bạn xác nhận:* mình hiểu thứ tự Cửu phẩm → Bát phẩm → … → Nhất phẩm là mạnh dần. Nếu bạn muốn khác, chỉ cần đổi bảng `realms` trong `data.js`.

## Bước 2. Thế lực
| Thế lực | Thiện/ác | Vai trò |
|---|---|---|
| Huyện nha (huyện lệnh bát phẩm, bổ đầu, sư gia) | Trung lập, hơi tham | Giữ thành. Huyện lệnh có thể ngầm bắt tay sơn trại. |
| Binh doanh (30 lính, đô đầu) | Chính | Lực lượng thủ thành. |
| Thiết Quyền Võ quán | Chính | Dạy võ, công pháp ngoại công. |
| Hồi Xuân Y quán | Trung lập | Dưỡng sinh, đan dược, nắm bí mật quan trường. |
| Triệu gia (phú hộ) | Xám | Giàu, hối lộ quan. |
| Thanh Long Hội | Ác nhẹ | Địa đầu xà, bảo kê chợ. |
| Khất cái | Trung lập | Tai mắt của thành. |
| Vạn An tiêu cục | Chính | Nạn nhân của sơn tặc. |
| Thợ rèn Lão Cố | Trung lập | Nâng cấp vũ khí, truyền Phá Giáp Thương. |
| Hắc Phong Trại (trại chủ bát phẩm, 60 lâu la) | Ác | Mối đe dọa chính, công thành khoảng ngày 66–75. |

19 NPC có tên, mỗi người có cảnh giới, công pháp, tham vọng, chính tà, và 23 quan hệ (thân/thù) làm kênh lan truyền ảnh hưởng.

## Bước 3. Công pháp áp vào thế lực
9 công pháp, mỗi nơi dạy một ít. Ví dụ Võ quán dạy Thái Tổ Trường Quyền và Thiết Bố Sam, lò rèn dạy Phá Giáp Thương, trại dạy Liệt Hỏa Đao và Hàn Băng Chưởng. 4 hợp lực (ví dụ Băng Hỏa Tương Kích). Số ô công pháp tăng theo cảnh giới (1 → 2 → 3).

**Quân bài khắc chế chính:** trại chủ luyện Kim Chung Tráo (phòng thủ rất cao). Biết điều này thì mang Phá Giáp Thương (xuyên giáp). Tin sai ("trại chủ luyện Hàn Băng") dẫn tới trang bị sai.

## Bước 4. Main ra đời, thế giới tự chạy, ảnh hưởng lan truyền
- **Ba xuất thân** (là chế độ chơi): Hào môn (dễ), Thường dân (vừa), Khất cái mồ côi (khó, bù bằng căn cốt, vô danh, tai mắt khất cái).
- **Thế giới chạy theo ngày:** NPC tu luyện, đột phá chậm hơn main nhiều, sơn trại hết lương thì đi cướp, huyện lệnh có thể bán thành, Thanh Long Hội gây áp lực. Hạt giống ngẫu nhiên được lưu trong bản lưu.
- **Lan truyền ảnh hưởng:** mỗi hành động của main tác động lên một NPC rồi lan 3 bước theo quan hệ, giảm một nửa mỗi bước, dừng dưới ngưỡng. Kết quả ghi vào "Ảnh hưởng đã lan ra". Thiện cảm và tinh thần của NPC sau đó ảnh hưởng lực lượng ở trận công thành.
- **Mô phỏng:** chụp nguyên thế giới, chạy một kế hoạch trong N ngày (N giới hạn bởi vũ khí), có nhiễu. Trả về tin che mờ: đúng, nhiễu, hoặc sai. Giá tăng theo độ sâu và số lần trong ngày. Có thể ngộ công pháp mang về thực tại.
- **Chiến đấu:** tự động theo tấn công, phòng thủ, chí mạng, xuyên giáp, tốc đánh, hút máu. Không hồi HP, dùng đan dược tự động đến khi đầy.
- **Checkpoint:** tự lưu mỗi ngày (5 bản gần nhất), lưu tay tối đa 5.
- **Chưa làm:** lớp visual novel cho mô phỏng (hiện mô phỏng trả về bản tóm tắt chữ), bản đồ 2D, âm thanh, hình ảnh.

## Bước 5. Ending theo từng luồng
11 ending, tính bằng điều kiện trạng thái thay vì kể sẵn:
`chết`, `vượt giới hạn`, `hắc đạo xưng vương`, `phản đồ bị diệt`, `diệt trại`, `thành phá`, `sống dưới bóng sơn tặc`, `thanh trừ nội quỷ`, `anh hùng thủ thành`, `phú giáp`, `sống sót`.

Bot kiểm tra: tất cả 11 ending đều đạt được qua các kế hoạch khác nhau.

**Kết quả dòng mặc định (không có main, 500 seed):** thành phá 40%, giữ được 26%, huyện lệnh bán thành 34%. Nghĩa là nếu main không làm gì thì khả năng thành sống tốt là thấp.

## Bước 6. Plot và chi tiết ẩn (đã cài)
1. **Huyện lệnh ngầm bắt tay sơn trại** (khoảng 34% thế giới). Hình thành ngày 18–30. Nếu không bị vạch trần, ngày công thành thành mở cổng nộp cống. Bằng chứng cần thu thập 3 lần, và tin có hạn dùng (điều tra sớm có thể thấy "chưa có", sau đó thỏa thuận mới hình thành). Vạch tội đúng thì mất huyện lệnh, mạnh nhất thành. Vạch sai thì bị phạt, hận.
2. **Sư gia là nội gián** cho quân sư Mạc Tiên Sinh của sơn trại.
3. **Trại chủ luyện Kim Chung Tráo** (và cả Liệt Hỏa Đao). Tin đồn có thể sai.
4. **Ngày công thành** dao động ngày 66–75 theo hạt giống. Báo đúng ngày cho bổ đầu thì phòng thủ mạnh hơn khoảng 22%, báo sai ngày chỉ tăng chút ít.
5. **Thiếu gia họ Triệu** bị Thanh Long Hội chặn đường đòi tiền (sự kiện riêng của xuất thân).
6. **Di tích mỏ Hồng Sơn:** đào nhiều lần có thể ngộ Huyết Ma Công.

## Bước 7. Nhặt sạn (bot đã bắt được, và đã sửa)
- Luyện công miễn phí chi phí cơ hội → thêm "mệt mỏi" khi luyện liên tiếp.
- Tiền đổi thẳng ra công lực qua võ quán → võ quán chỉ dạy tới Cửu phẩm.
- Trại chủ quá yếu so với main Bát phẩm → trại chủ có vũ khí danh khí.
- Tin "huyện lệnh thông đồng" bị cũ nếu điều tra quá sớm → tin có ngày, bot phải điều tra lại.
- Ending `phú giáp` không ai đạt được → thêm buôn hàng nhỏ, hạ ngưỡng.
- Khất cái mồ côi không thể thắng bằng sức → thêm "báo tin ngày công thành" làm đòn bẩy bằng thông tin (bot thông minh giảm tỷ lệ thành phá từ 33% xuống 9%).

(Danh sách sạn còn lại đã được cập nhật ở phần "Vòng 2" bên dưới.)

## Vòng 2: sửa theo phản hồi khi chơi thử

**Phản hồi:** hành động ở thực tại không có thông báo; chọn "tu luyện" mà vẫn bị ép đi kiếm tiền; qua ngày không thấy gì thay đổi; sau mô phỏng nên cho chọn phần thưởng.

**Đã làm**
- **Báo cáo ngày:** mỗi hành động đều hiện "Báo cáo ngày N → N+1": kết quả hành động, ăn uống, thu nhập, sự kiện thế giới (sơn tặc cướp, NPC đột phá...) và các chip thay đổi (Công lực, HP, Bạc, Đan dược, Quặng, Thuần thục). Ngày yên ả vẫn có một dòng "… Không có gì mới."
- **Ăn uống:** cơm 2 bạc/ngày, trả tự động. Hết tiền thì dùng **Tích cốc đan** (14 bạc, đủ 7 ngày, mua ở chợ). Không có gì ăn: đói, luyện công kém 40%, đói từ ngày thứ 3 thì mất 6% máu mỗi ngày, có thể chết đói.
- **Thu nhập thụ động theo xuất thân** (hào môn +8, thường dân +6, mồ côi +4 bạc/ngày). Nhờ vậy **chuyên tâm tu luyện không cần đi làm kiếm tiền**: kế hoạch "Chuyên tâm tu luyện" chỉ luyện công và điều tức.
- **Điều tức:** việc mới, xóa mệt mỏi. Luyện công liên tiếp giảm hiệu quả tối đa 50%, xen điều tức thì phục hồi.
- **Độ thuần thục công pháp (0–100):** công pháp mới học chỉ phát huy 60% sức mạnh, tăng dần tới 120%. Tăng khi luyện công, điều tức, thắng trận và qua thưởng mô phỏng.
- **Thưởng sau mô phỏng, chọn MỘT:** (1) công pháp học được trong mô phỏng, (2) tu vi (công lực, có thể đột phá), (3) độ thuần thục của một công pháp. Thưởng tu vi giảm 20% sau mỗi lần nhận trong cùng một cảnh giới để không thể spam mô phỏng thay cho luyện công.
- Độ sâu mô phỏng nay còn tăng theo "kinh nghiệm mô phỏng", để người nghèo có đường đi lên.

**Cân bằng đã chỉnh (bot đo)**
- Hào môn bớt dễ: bắt đầu Cường tráng (thay vì Có chút võ nghệ), 250 bạc thay vì 600.
- Thưởng tu vi từ mô phỏng từng cho phép bấm mô phỏng liên tục để lên Bát phẩm (94% rời thành). Đã giảm mạnh và cho giảm dần.
- Trại chủ có đường cong thắng/thua mượt hơn khi ngang cảnh giới (Bát phẩm, thép luyện, 4 đan): không công pháp 0%, công pháp thường 63%, công pháp khắc chế 74%, build tối ưu 99%. Còn Cửu phẩm thì 0% dù trang bị tối đa, vì chênh một cảnh giới gần như quyết định.
- Quy phục sơn trại: sức đóng góp của main khi tấn công giảm một nửa, ending "Phản đồ bị diệt" nay đạt được.
- Bot thông minh có biên an toàn khi ước lượng thắng trại chủ (tin chưa đủ nên có thể còn bất ngờ), nên không còn tự sát hàng loạt.

**Kết quả bot hiện tại (100 ván/ô, tóm tắt)**
- Dòng mặc định không có main: thành phá 40%, giữ được 26%, huyện lệnh bán thành 34%.
- Chuyên tâm tu luyện (cả ba xuất thân): sống sót khoảng 51–52% (hào môn và thường dân), 34% (mồ côi).
- Bot thông minh có dùng mô phỏng: hào môn thành quan/anh hùng 71% và mồ côi sống sót 71% (so với 61% không dùng mô phỏng).

**Sạn còn lại**
1. `vượt giới hạn` và `diệt trại` bot không đạt trong cấu hình thường. Chúng cần Bát phẩm trước ngày công thành, chỉ có khi dùng mô phỏng thật nhiều (bot thử riêng đạt khoảng 50% với hào môn). Đây là ending khó, nhưng nên người chơi thật thử xem có quá khó không.
2. Thưởng "tu vi" của mô phỏng với người chưa có công pháp gần như vô nghĩa (31 bạc đổi lấy +5 công lực). Mô phỏng chủ yếu đáng tiền vì thông tin, đúng ý, nhưng nên có thêm lý do khác để chọn.
3. Chênh một cảnh giới gần như quyết định. Cần thêm đường "vượt cấp" bằng mưu (độc dược, mai phục, kéo đồng minh) nếu bạn muốn cảm giác vượt cấp.
4. Bot còn ngây thơ. Số liệu chỉ nói được "có đạt được hay không", chưa phải "cân bằng thật". Cần người chơi thử, nhất là nhịp lên cảnh giới và giá cả.
5. Chưa có hậu quả sau công thành, game kết thúc ngay khi có kết quả.
6. Mô phỏng vẫn trả về bản tóm tắt chữ, chưa có lớp visual novel có lựa chọn.

## Vòng 3 — tiểu cảnh giới, thiên đạo, mô phỏng giá cố định

- **Ăn uống:** cơm 2 bạc/ngày; Tích cốc đan 9 bạc/7 ngày (rẻ hơn ~35%). Thu nhập theo xuất thân: hào môn +8 cố định; thường dân +5 cố định (công nhật); mồ côi ngẫu nhiên 0–8.
- **Tiểu cảnh giới:** mỗi đại cảnh giới có Sơ/Trung/Hậu kỳ (mỗi kỳ = 1/3 công lực). Qua bình cảnh nhỏ nếu thiên tư ≥ 40+6·rk+8·kỳ, hoặc dùng Tụ linh đan, hoặc chờ ngộ (4%+thiên tư/1500 mỗi lần luyện), hoặc chọn thưởng "Cảm ngộ" sau mô phỏng.
- **Đại cảnh giới:** đủ công lực chưa đủ. Cần cơ duyên (kỳ ngộ ngẫu nhiên 0.6%/ngày, hoặc "Thử luyện sinh tử" tại võ quán) hoặc Phá cảnh đan (40·1.8^rk bạc).
- **Mô phỏng:** giá cố định theo cảnh giới 10·1.55^rk bạc, số ngày tối đa 12+6·rk. Thưởng mới: "tin làm ăn" (bán thông tin, tối đa 1.6× giá, giảm 40% mỗi lần trong ngày).
- **Thiên đạo:** trong mô phỏng, nếu sức mạnh vượt hiện tại >15% thì mỗi ngày có xác suất bị sát thủ phục kích (cấp cao hơn khi vượt nhiều), kẻ thù tăng sĩ khí. Mỗi lượt mô phỏng cộng "thiên đạo chú ý" (0.8 + 3×mức vượt), giảm 0.35/ngày, ngoài đời cũng có phục kích khi cao. Chết trong mô phỏng: thưởng tu vi còn 30%, không có công pháp/cảm ngộ.
- Bot sau vòng 3 (60 ván): thường dân chuyên tu 40% sống, thong_minh+sim 62%; `vuot_gioi` và `dep_trai` vẫn bot chưa đạt. Cần người chơi thật cân lại.

## Vòng 4 — chỉ số NPC, nhân mạch có loại

- **Tình trạng** (Bệnh ×0.8 / Khỏe ×1 / Sung ×1.12 lên máu và công): NPC mỗi ngày 0.5% đổ bệnh, 4% khỏi (nhanh hơn khi y sư còn sống); sung sức 7 ngày sau đột phá. Nhân vật chính: đói ≥2 ngày thì bệnh, chữa ở y quán (15 bạc), sung 6 ngày sau đột phá. `tham_trai` cho biết tình trạng trại chủ (tin có thể sai khi qua mô phỏng).
- **Tư chất (thiên tư)**: một số duy nhất, cùng thang với nhân vật chính. Tốc độ tu luyện của NPC = thiên tư/55, của main = 0.6+thiên tư/150. Mồ côi không còn hệ số +25% riêng; bù bằng thiên tư 60–100.
- **Tư chất hệ**: 7 hệ công pháp, mỗi người một hệ số (main ngẫu nhiên 0.7–1.3 theo seed, thường dân thợ rèn lệch về binh khí). Hệ số nhân lên tốc độ thuần thục và khả năng học công pháp từ thầy; với NPC quy đổi thành độ thuần thục công pháp (66.7 là mức trung bình).
- **Mị lực**: nhân vật chính 40–55 theo xuất thân, +3 mỗi cảnh giới. Tin tốt nhân (0.7+0.6×mị lực/100), tin xấu chia cho hệ số đó. NPC mị lực cao khuếch đại ảnh hưởng lan truyền (0.8–1.2). Mị lực ≥50 mới ngỏ lời đạo lữ.
- **Hảo cảm**: mỗi ngày tăng tối đa 15 bằng tác động trực tiếp, và trôi 1%/ngày về mức khởi đầu. Đủ 55 sau kết giao thì thành hảo hữu.
- **Nhân mạch 8 loại** (data.js `relTypes`): ruột thịt, vợ chồng, thầy trò, kết nghĩa, hảo hữu, đạo lữ, thượng cấp–thuộc hạ, thù địch. Mỗi loại có 3 luật: trả thù (khi người thân bị hại), tiếp tế (mỗi 10 ngày, nhân vật chính nhận bạc từ người thân/bạn), truyền công pháp (thầy trò, NPC cũng truyền cho nhau). Quan hệ của nhân vật chính: khởi đầu theo xuất thân; hành động mới `ket_nghia`, `bai_su`, `thinh_giao`, `tro_chuyen`, `ket_duyen`, `tri_benh`. Đạo lữ Linh Nhi: luyện công +10%. Trả thù hiện chỉ kích hoạt khi huyện lệnh bị vạch tội và khi giết nhị đầu lĩnh.
- **Còn thiếu**: chưa có cặp vợ chồng nào trong NPC; NPC chưa có mục tiêu hay tham ngộ công pháp chủ động (chỉ có thầy trò truyền); chưa có vị trí theo ngày.
- Bot 60 ván: kết quả gần như không đổi so với vòng 3. `vuot_gioi` và `dep_trai` vẫn bot chưa đạt. Trại chủ nay có biến thiên do tình trạng (bệnh ~11% thời gian).

## Vòng 5 — tham ngộ công pháp và mục tiêu NPC

- **Tham ngộ:** NPC chưa có việc gì thì mỗi ngày 3% bắt đầu tham ngộ một công pháp trong danh sách thế lực của họ (`W.access`), ưu tiên hệ hợp tư chất. Tiến độ/ngày = thiên tư/55 × tư chất hệ × (bệnh 0.5) / 45. Xong thì học; nếu hết ô trang bị chỉ thay khi hệ mới hợp hơn công pháp yếu nhất. Đang tham ngộ thì tốc độ lên cảnh giới nhân 0.95–1.05.
- **Mục tiêu:** 5 loại (củng cố quyền lực, làm giàu, giữ thành, tu luyện, mở rộng thế lực), mỗi NPC một mục tiêu, tiến độ ~35 ngày/chu kỳ. Hoàn thành thì có hệ quả: làm giàu tăng tham nhũng nhẹ (và chia bạc cho bạn nếu thiện cảm ≥40), giữ thành tăng trật tự và giảm tham nhũng, mở rộng thế lực tăng quân số sơn trại hoặc làm hại chợ búa (Thanh Long Hội), tu luyện cộng công lực.
- **Hành động mới `giup_viec` (20 bạc, mỗi người 5 ngày một lần):** đẩy tiến độ mục tiêu của NPC +25 và tăng hảo cảm. Hạ lâu la ở mỏ làm tụt tiến độ mở rộng của trại chủ.
- **Cân bằng:** lần đầu cài, dòng mặc định lệch (thất thủ 64%). Đã chỉnh các hệ quả mục tiêu về mức nhẹ; dòng mặc định hiện thất thủ 37% / giữ thành 29% / quy phục 34% (trước vòng 5: 44/25/31).
- **Chưa làm:** NPC chưa tự đi tác động lên nhau (chưa có kế hoạch cấp NPC), mục tiêu chưa bị xung đột lẫn nhau, chưa có mục tiêu báo thù.

## Vòng 6 — dựng lại giao diện

- Thanh trên cố định: ngày, cảnh giới, HP, bạc, chip trạng thái (đói, bệnh, thiên đạo).
- 5 tab: Hôm nay, Nhân vật, Mô phỏng, Thế giới, Nhật ký. Điện thoại: thanh tab ở đáy, mỗi lần một tab. Máy tính: "Hôm nay" luôn hiện bên trái, bốn tab còn lại bên phải.
- "Hôm nay": báo cáo ngày, 4 việc nhanh, rồi hành động gom theo địa điểm (mở/đóng được). Việc có nhiều lựa chọn gom thành một ô chọn + nút "Làm". Việc chưa làm được hiện lý do ngay bên dưới.
- Mô phỏng: thanh trượt số ngày, mô tả kế hoạch, phần thưởng là nút lớn.
- Thế giới: thẻ NPC có thanh hảo cảm, mục tiêu, tham ngộ.
- Tự lưu vào trình duyệt (nút "Tiếp tục" ở màn đầu), cửa sổ "Cách chơi", xác nhận trước khi bỏ ván.
- Engine không đổi.

## Vòng 7 — chỉnh mô phỏng và thiên đạo

- Diễn biến mô phỏng: trước đây chỉ giữ 12 dòng cuối. Giờ lưu đủ cả mô phỏng, bỏ các dòng nhiễu (ăn uống, thu nhập, "luyện công cả ngày"), hiện tóm tắt (cảnh giới, công lực, bạc, HP) và danh sách cuộn được, đánh số ngày của mô phỏng.
- Thiên đạo chỉ còn tác dụng trong mô phỏng (sát thủ phục kích khi bạn vượt hiện tại hoặc mô phỏng dồn dập). Ngoài đời thực không bị nhắm tới và sĩ khí kẻ thù không đổi vì thiên đạo.

## Vòng 8 — thiên đạo theo từng lần mô phỏng

- Mỗi lần mô phỏng thiên đạo bắt đầu từ 0, không cộng dồn từ lần trước, không ảnh hưởng ngoài đời.
- Trong mô phỏng, thiên đạo = mức bạn mạnh hơn lúc bắt đầu mô phỏng (trừ 15%). Khi đó mỗi ngày: mọi NPC bớt thiện cảm (xa lánh), kẻ thù hung hăng hơn, và có xác suất bị phục kích.
- Càng xa ngày bắt đầu, tin thu được càng kém tin: độ tin giảm 4%/ngày (sàn 25%). Đo thử 400 lần mô phỏng 30 ngày: tin quan sát ở ngày 0–5 đúng 58%, ngày 13–20 đúng 46%, ngày 21+ đúng 39%.
- Lưu ý: tin được ghi theo lần cập nhật cuối trong mô phỏng, nên nghe ngóng lặp lại sẽ đẩy ngày quan sát về cuối. Có thể đổi thành giữ lần quan sát đầu tiên nếu muốn.

## Vòng 9 — sửa hiểu lầm: tin vẫn đúng, thế giới chống lại bạn

- **Đã gỡ** việc giảm độ tin của thông tin theo ngày. Tin thu được trong mô phỏng luôn đúng với diễn biến mô phỏng (đo lại: 56–63% đúng ở mọi nhóm ngày, bằng mức gốc).
- **Nghịch vận trong mô phỏng** bắt đầu từ 0, bằng min(0.6, 0.02×số ngày đã mô phỏng) + mức bạn mạnh lên so với lúc bắt đầu (trừ 15%). Mức này làm:
  - kẻ thù mạnh hơn: công ×(1+0.5·nghịch vận), máu ×(1+0.3·nghịch vận);
  - giao thiệp khó: tác động tốt ×(1−0.7·nghịch vận) (tối thiểu 0.3), tác động xấu ×(1+0.7·nghịch vận);
  - tu luyện chậm đi tới 50% (tối đa chậm 60%);
  - nghe ngóng, thám thính, dò hồ sơ ít thành công hơn;
  - NPC xa lánh dần (hảo cảm giảm), kẻ thù thêm hung hăng, xác suất bị phục kích mỗi ngày = 0.03×(thành phần theo ngày) + 0.1×(thành phần mạnh lên), tối đa 30%.
- Đo thử nhân vật chỉ chuyên luyện công, không công pháp: mô phỏng 10 ngày chết ~3%, 20 ngày ~23%, 30 ngày ~51%, 42 ngày ~76% (Bát phẩm). Công lực/ngày giảm ~15% ở cuối. Chết trong mô phỏng chỉ mất thưởng. Có thể chỉnh các hệ số trong `heavenTick`.

## Vòng 10 — khí vận thay cho nghịch vận và thù địch

- **Khí vận** (0–100, bình thường 50; hào môn/thường dân 50, mồ côi 55). Một chỉ số dùng chung cho mọi việc may rủi: mỗi 25 điểm lệch dịch tỉ lệ thành công một bậc logit (50% → ~27% hoặc ~73%). Hàm: `lrnd` (việc tốt), `goodU` (lượng thưởng), `badRoll` (việc xấu).
- Áp vào: thám trại, nghe ngóng, cái bang, dò hồ sơ, quy phục, dự yến, đào mỏ (số quặng, gặp lâu la, di tích), săn thú (nhặt đan), làm thuê, buôn hàng, luyện công (dao động), ngộ qua bình cảnh, kỳ ngộ, chí mạng (±12%), tác động giao thiệp (±15%).
- Khí vận ngoài đời trôi về mức gốc 3%/ngày; kỳ ngộ +8, giúp việc riêng cho NPC +2.
- **Trong mô phỏng** chỉ có khí vận tụt: −0.7/ngày và −30 × mức mạnh lên so với lúc bắt đầu (tối đa −45). Đã **bỏ**: NPC xa lánh, kẻ thù hung hăng/mạnh hơn, giao thiệp xấu đi theo ngày, tu luyện chậm theo ngày. Phục kích còn, nhưng xác suất đi qua khí vận (nền 1% + 5% × mức mạnh lên) và sát thủ yếu hơn một bậc khi chưa mạnh lên nhiều.
- Đo trên nhân vật chỉ luyện công (Bát phẩm): mô phỏng 20 ngày chết 0%, 30 ngày ~20%, 42 ngày ~75%.

## Vòng 11 — chỉnh khí vận

- Khí vận khởi điểm: hào môn và thường dân 60, khất cái 65.
- Trong mô phỏng, khí vận trừ theo **parabol**: trừ = Pmax × (ngày đã mô phỏng / độ sâu tối đa của cảnh giới)² + 30 × mức mạnh lên, với Pmax = 55 − 3 × cảnh giới (cảnh giới cao thì nới hơn, vì độ sâu tối đa cũng dài hơn). Giới hạn trừ tối đa Pmax + 10.
- Phục kích: sát thủ thường yếu hơn một bậc, có xác suất (tối đa 50%, tăng theo mức mạnh lên) là cùng bậc. Thắng thì hồi máu tới ít nhất 50%.
- Đo (nhân vật chỉ luyện công): khí vận cuối mô phỏng ở 1/3, 2/3, tối đa độ sâu là 55/35/4 (Cường tráng), 55/34/7 (Vô phẩm), 52/33/14 (Bát phẩm). Chết trong mô phỏng: 0–2% ở 2/3 độ sâu, 1% / 17% / 27% ở độ sâu tối đa.

## Vòng 12 — chết trong mô phỏng không mất thưởng

- Bỏ phạt: chết trong mô phỏng vẫn nhận đủ lựa chọn thưởng (công pháp, cảm ngộ, tu vi, thuần thục, bạc).
- Để bù, thưởng mô phỏng nhỏ lại: tu vi ×0.75, thuần thục ×0.75 (0.8→0.6 điểm theo mức tăng), bạc ×0.8. Công pháp và cảm ngộ giữ nguyên.
- Kiểm tra mô phỏng liên tục tối đa độ sâu: hào môn "rời thành" mô phỏng mỗi ngày ra `vuot_gioi` 6% (trước 16%), mỗi 3 ngày 10%. Cảnh giới trung bình cuối ván giảm nhẹ (3.1→2.9 khi mô phỏng mỗi ngày). Chưa thấy quá dễ.
- Có thể thay vì giảm thưởng thì rút ngắn tiến độ ván (ngày công thành) nếu muốn.

## Vòng 13 — tin mô phỏng luôn đúng

- Mọi tin lấy từ mô phỏng luôn đúng với thế giới thật (đo: ngày công thành 100%, thỏa thuận ngầm 100%, công pháp trại chủ 100%; tình trạng trại chủ là trạng thái hiện tại nên 94% còn đúng sau 40 ngày). Độ nhạy vẫn quyết định có nắm được tin hay không. Nhãn của tin mô phỏng luôn là "rõ".
- Trong mô phỏng, nghe ngóng/cái bang không còn tạo tin đồn sai. Tin đồn sai ngoài đời vẫn còn.
- Thỏa thuận ngầm huyện lệnh–sơn trại nay có kết quả định sẵn từ đầu ván (`dealRoll`) để dự báo được.
- Cái giá còn lại: khí vận tụt (parabol), từ đó dễ gây thù (hảo cảm NPC giảm nhẹ khi khí vận dưới 50, kẻ thù hung hăng hơn, tác động giao thiệp xấu đi), và dễ bị ám sát. Chỉ trong mô phỏng.
- Bot (hào môn, `thong_minh`): ví vô hạn, kết cục tốt tăng đều theo mức mô phỏng (70% → 79%), báo bổ đầu đúng 100% khi mô phỏng nhiều. Ví thường, mô phỏng nhiều vẫn kiệt ví nên kém (9%); đây là cái hại còn lại đúng ý thiết kế (ví tiền).

## Vòng 14 — BẢN THỬ NGHIỆM NÉN (~30 ngày) và chỉnh cân bằng

Tất cả thông số nén nằm rải rác nhưng gốc là `W.pace` trong data.js (`pw 2.4`, `gold 2`, `mas 2`). Bản gốc dài nằm trong thư mục sao lưu của phiên làm việc (chưa đưa vào dự án).

- **Lịch sự kiện:** sơn tặc công thành ngày 24–30 (trước 66–75), thỏa thuận ngầm ngày 7–12, côn đồ tống tiền ngày 11–14, ván tối đa 45 ngày. Cướp thương đội thường xuyên hơn (lương thực sơn trại hao 2.2/ngày), chợ búa suy giảm mỗi 4 ngày.
- **NPC nhanh gấp ~2.4:** lên cảnh giới, tham ngộ (20 ngày), mục tiêu (chu kỳ ~14 ngày), thầy truyền trò, tiếp tế mỗi 5 ngày.
- **Thưởng và bạc:** công lực ×2.4, thuần thục ×2, mọi khoản kiếm bạc ×2, đào quặng ×2, tiền khởi đầu hào môn 450 / thường dân 160 / khất cái 80, thu nhập hằng ngày 16 / 10 / 3–17. Hào môn khởi đầu có Thép luyện và 1 đại đan. Mô phỏng sâu tối đa 10 + 4 × cảnh giới. Tin đồn ngoài đời sai lệch ±3 ngày (trước ±7).
- **Cân bằng:**
  - Hắc đạo khó hơn: sức mạnh thêm cho sơn trại giảm (0.5→0.3), phải có cảnh giới 4, hoặc được trại chủ tin (thiện cảm ≥40), hoặc may mắn mới xưng vương; không thì chỉ sống dưới bóng sơn tặc (hoặc chết nếu quá yếu).
  - Vạch tội huyện lệnh: phòng thủ thành tăng 30% (bổ đầu và binh doanh đoàn kết).
  - Anh hùng thủ thành chỉ cần Vô phẩm (trước Cửu phẩm); phú giáp cần 1100 bạc.
  - Kỳ ngộ 3%/ngày.
- **Mô phỏng thực tế (100 ván/ô), kiểu "Giỏi"** (mô phỏng có kế hoạch, báo bổ đầu, vạch tội khi biết, còn lại luyện công): kết cục tốt Dễ 67%, Vừa 46%, Khó 14%. Kiểu chỉ tu luyện: 40% / 48% / 16%. Hắc đạo (quy phục): 42% / 44% / 13%, phản đồ 31–36%.
- Ván chạy từ ngày 24 đến 30 (trung vị 27).

## Vòng 15 — mối nguy định sẵn, thiếu tin thì dễ chết

Ba mối nguy xếp lịch từ đầu ván (`s.haz`), có thể biết trước nhờ mô phỏng, nghe ngóng hay cái bang. Biết trước thì tránh được, không biết thì có thể mất mạng:
- **Ôn dịch** (ngày 8–12): không biết trước thì mất 50–75% máu, nhiễm bệnh và hao máu 10%/ngày trong 4 ngày, phải chữa (y quán 25 bạc) hoặc có đan dược. Biết trước và có 30 bạc thì mua thuốc phòng, không mất gì.
- **Côn đồ Thanh Long Hội đòi tiền** (ngày 9–13, đợt hai sau 6 ngày với giá ×1.5): giá theo xuất thân (hào môn 120, thường dân 80, khất cái 40). Chọn nộp tiền, đánh (chết nếu thua), hoặc bỏ chạy (40% + 10%/cảnh giới thoát, thua thì chết nếu bị đánh bại). Biết trước thì có thêm lựa chọn đi đường vòng.
- **Lâu la lùng sục rừng và mỏ** (4 ngày từ ngày 12–17): làm việc ngoài rừng/mỏ trong khoảng này thì gặp toán lâu la cảnh giới 3, đánh sinh tử. Biết trước thì game không cho đi.
- Công thành: bỏ chạy khi thành phá cũng có thể bị truy binh chém chết (40% − 10%/cảnh giới).
- Tin về mối nguy luôn đúng.
- Mô phỏng thực tế (100 ván/ô), tử vong: Dễ 6% / 1% / 1%; Vừa 11% / 35% / 3%; Khó 22% / 50% / 7% cho kiểu "chỉ tu luyện" / "thông minh không mô phỏng" / "giỏi có mô phỏng".

## Vòng 16 — kỳ ngộ do NPC, tin theo xuất thân, mối nguy dày hơn

**Đợt 1 — kỳ ngộ và tin theo xuất thân**
- Thêm 4 NPC phụ ở chợ (hàng thịt Trương Đồ, chủ tiệm gạo Mạc Phú, Thằng Chuột, Bà lang Hà) và hành động "Ghé chợ trò chuyện".
- 11 kỳ ngộ do NPC sinh ra, có điều kiện hảo cảm / số lần gặp / sự kiện (`ENC` trong engine.js). **Xấu:** hàng thịt đâm lén khi ghét, Lý Tam Đao trả thù, sư gia mật báo (khi bạn có 2 bằng chứng), Quan Nhị truy sát (khi giết lâu la), Mạc Phú cướp bạc khi bạn giàu. **Tốt:** Cửu Chỉ Cái truyền quyền pháp, y sư kể bí mật quan trường, bổ đầu báo ngày công thành, bà lang cho đan và báo dịch, Thằng Chuột bán tin mối nguy, thợ rèn tặng binh khí, võ quán chủ chỉ điểm công pháp.
- Kỳ ngộ xấu có dấu hiệu báo trước 2 ngày. Biết trước (nhờ mô phỏng, nghe ngóng, Cái Bang) thì có thêm lựa chọn né. Có thể dàn hòa bằng bạc (thành công 55%) hoặc bỏ chạy.
- Tin theo xuất thân: khất cái được Cái Bang truyền tin 50%/ngày, hào môn và thường dân 18%/ngày từ nguồn riêng. Hành động riêng: `xin_an` (khất cái), `hoi_lo` (hào môn), `khach_lo_ren` (thường dân). Có dòng "không có gì mới" riêng cho từng xuất thân.

**Đợt 2 — tăng tử vong khi thiếu tin**
- Thêm 2 mối nguy định sẵn: thích khách đột nhập nửa đêm (ngày 14–19, cảnh giới cao hơn bạn một bậc, vũ khí tốt) và hỏa hoạn (ngày 18–23). Ôn dịch nặng hơn. Côn đồ quay lại ba lần (giá ×1, ×1.5, ×2.2). Dàn hòa không chắc ăn, bỏ chạy khó hơn.
- Tử vong (100 ván/ô): chỉ tu luyện, không mô phỏng Dễ 50% / Vừa 100% / Khó 44%; thông minh không mô phỏng 42% / 88% / 8%; giỏi có mô phỏng 5% / 7% / 0%.
- Khất cái sống sót khá nhờ tin từ Cái Bang dù không mô phỏng; hào môn sống nhờ tiền và vũ khí.

## Vòng 17 — giảm tin miễn phí, tách rõ độ khó

- Tin tự đến mỗi ngày giảm: khất cái 50% → 15%, hào môn và thường dân 18% → 8%.
- Mỗi xuất thân có `danger` (hào môn 1.0, thường dân 1.2, khất cái 1.6): nhân lên sức đối thủ trong các mối nguy, dịch bệnh, hỏa hoạn.
- Mô phỏng: khất cái giá ×1.5 và độ nhạy −0.06; hào môn độ nhạy +0.08; thường dân giá ×1.15.
- Né mối nguy tốn tiền: đêm có thích khách (20 bạc), hỏa hoạn (15 bạc), kỳ ngộ xấu (20 bạc), thuốc phòng dịch (30 bạc). Không đủ tiền thì chỉ giảm nhẹ tác hại.
- Mối nguy mạnh hơn: thích khách nửa đêm pad 1.2, hỏa hoạn 85–115% máu.
- Tử vong (100 ván/ô): chỉ tu luyện Dễ 76% / Vừa 100% / Khó 98%; thông minh không mô phỏng 64% / 88% / 68%; giỏi có mô phỏng 5% / 5% / 5%. Kết cục tốt khi giỏi: 67% / 40% / 4%.

## Vòng 18 — tính cách, xu hướng phát triển, kẻ địch đầu game cho khất cái

- **Tính cách** (8 loại, mỗi NPC 1–3): Chính trực, Tà ác, Trung dung, Ái kỷ, Thương đệ tử, Thương gia đình, Tham lam, Hay thù vặt. Tác dụng thật:
  - Chính trực: quý việc nghĩa (báo tin, vạch tội, tuần tra +4 hảo cảm mỗi đơn vị). Tà ác: quý việc ác (quy phục, đút lót), ghét việc nghĩa (−3).
  - Ái kỷ: dễ được lấy lòng (+30% thiện cảm từ giao thiệp) nhưng mỗi ngày giảm 0.3 hảo cảm nếu bạn có cảnh giới cao hơn họ.
  - Thương đệ tử: đệ tử lên cảnh giới nhanh hơn 15%. Thương gia đình: trả thù người thân bị hại nặng hơn 1.5 lần.
  - "Ghét X": hảo cảm giảm 0.4/ngày khi bạn thân (≥30) với người họ ghét.
- **Xu hướng phát triển** (4 loại): Võ đạo (lên cảnh giới nhanh +15%), Quyền mưu (−5%), Gia đình, Tài lộc (−10%).
- Giao diện: thẻ NPC hiện tính cách và xu hướng khi bạn đã quen.
- **Kẻ địch đầu game cho khất cái:** thêm chủ quán cơm Lưu Bát và đinh tuần Ngô Cẩu (hảo cảm khởi đầu −25 / −20), cộng chủ tửu lâu −15, chủ tiệm gạo −10, hàng thịt −10. Hai kỳ ngộ xấu mới (bị đuổi đánh, bị đinh tuần gây sự); nghe ngóng ở tửu lâu có 60% bị đuổi nếu chủ ghét bạn.
- Dòng mặc định không có main: thất thủ 33% / giữ thành 27% / quy phục 39%.
- Tử vong (100 ván/ô), chỉ tu luyện / thông minh không mô phỏng / giỏi: Dễ 73% / 70% / 9%; Vừa 100% / 88% / 16%; Khó 99% / 88% / 26%. Kết cục tốt khi giỏi: 62% / 35% / 0%.

## Vòng 19 — mô phỏng đắt hơn nhưng sinh lời, đầu cơ, thực lực thể hiện, 13 tính cách mới

**Mô phỏng đắt hơn, kiếm lại được nhiều hơn**
- Giá mô phỏng: `28 × 1.55^cảnh giới × simMul` (trước là 10). Hào môn khoảng 43, thường dân khoảng 50, khất cái khoảng 65.
- Thưởng "Tin làm ăn" (bạc): `(0.55×giá + 22×số tin + 40×số tin thị trường) × 0.9`, trần 3.2×giá, giảm 40% mỗi lần nhận trong ngày.
- Hành động mới `ban_tin` (Túy Tiên Lâu): bán từng tin đã biết cho Âu Dương Tú (giá trong `W.infoPrice`, mỗi tin bán một lần). Bán tin thỏa thuận ngầm hoặc nội gián có 35% rò rỉ tới sư gia.
- Cho phép chọn cách thể hiện riêng khi chạy mô phỏng (tham số thứ 4 của `runSim`) để thử trước.

**Thị trường đầu cơ** (tab 📈, `trade`, `mktPrice`, `mktInfo` trong engine)
- 3 mặt hàng: gạo, dược liệu, sắt thô. Giá là hàm xác định của ngày + biến cố định sẵn (ôn dịch, hỏa hoạn, ngày công thành) + nhiễu ±10%, nên mô phỏng và thực tại có cùng giá.
- Dược liệu luôn vọt quanh ôn dịch. Gạo và sắt tăng khi sơn tặc áp sát (xác suất tăng khoảng 37–39%), còn lại sụt tới −45% (được mùa, hàng ế). Nên đầu cơ mù có kỳ vọng gần 0, chỉ ai có tin mới thắng chắc.
- Tin `mkt_gao`, `mkt_thuoc`, `mkt_sat` ("tăng +X% quanh ngày N, bắt đầu từ ngày M") thấy được trong mô phỏng khi ngày bắt đầu đợt biến động nằm trong tầm mô phỏng, hoặc từ nguồn tin theo xuất thân.
- Giao dịch không tốn ngày. Chênh lệch mua-bán 4%, mua tối đa 400 bạc mỗi ngày, kho 60 mỗi loại, hỏa hoạn thiêu 30% hàng nếu không biết trước. Thể hiện thực lực cao được mặc cả khá hơn chút (1.5% mỗi bậc).
- Ending phú giáp: `bạc + 0.96 × giá trị hàng tồn ≥ 1800` (trước là 1100 bạc).
- Đo oracle: biết tin đầy đủ thì lãi khoảng 35% vốn trên 14 đơn vị mỗi loại. Bot đầu cơ theo tin: bạc cuối hào môn 180 → 1130, thường dân 145 → 660.

**Thực lực thật và thực lực thể hiện** (`m.show` từ −2 đến +2, thẻ trong tab Hôm nay, đổi một lần mỗi ngày)
- Ẩn mình −2, Kín tiếng −1, Đúng thực lực 0, Phô trương +1, Uy hiếp +2. Người ngoài thấy `rk + show`. Người có tính Tinh tường hoặc Âm hiểm, và NPC cảnh giới cao hơn bạn 3 bậc, nhìn thấu thực lực thật.
- Phô trương: tác động tốt lan ra +8% mỗi bậc, kiếm bạc +7% mỗi bậc (làm thuê, buôn, săn, tuần tra, xin ăn), côn đồ tống tiền rẻ hơn 15% mỗi bậc và có thể bỏ đi, kẻ yếu hơn bạn dịu lại (`menace`, `affH`), dễ xin bổ đầu tin / bái sư / quy phục. Cái giá: "bị để ý" tăng 4 mỗi ngày mỗi bậc, kẻ thù và thích khách chuẩn bị mạnh hơn (+8% mỗi bậc, thích khách tăng một bậc khi bị để ý ≥ 20), phục kích khi mô phỏng nhiều hơn 25%/bậc, và bị thách đấu.
- Thách đấu (`challenge`, sự kiện có lựa chọn): người hiếu chiến, khinh người, hay thù vặt, ái kỷ... đến thử khi bị để ý ≥ 25. Nhận lời thắng thì uy danh lên; thua hoặc từ chối khi đang phô trương thì bị **lật tẩy** (8 ngày coi bạn yếu hơn thật, mọi NPC mất 8 điểm hảo cảm, 12 với người chính trực). Có thể nhún nhường tặng bạc để khỏi mất mặt.
- Ẩn mình: bị để ý giảm 5 mỗi ngày, phục kích ít hơn 25%/bậc, kẻ thù yếu hơn 8% mỗi bậc, chí mạng +4%/bậc, sư gia và Quan Nhị không truy sát ở mức −2. Cái giá: kiếm bạc kém 7%/bậc, tác động tốt nhỏ đi, kẻ khinh người, tà ác, hay thù vặt mạnh hơn bạn thì hay gây sự.
- Đo bot "Giỏi" (60 ván): Dễ ẩn mình tương đương đúng thực lực; Vừa ẩn mình kém (tốt 37% so với 50%); Phô trương +1 khá tốt cả ba độ khó (Vừa 60%, Khó 17% so với 10%) nhưng ít bạc hơn; Uy hiếp +2 rủi ro cao, hay bị lật tẩy (25–42%).

**13 tính cách mới** (tổng 21, mỗi NPC có 2–4; mô tả trong `W.traitDesc`, rê chuột vào tên tính cách ở tab Thế giới)
Nhút nhát, Tinh tường, Mộ cường, Khinh người, Trọng nghĩa, Đa nghi, Hào phóng, Cơ hội, Hiếu thắng, Nhân từ, Hư vinh, Nóng nảy, Âm hiểm. Phần lớn tác dụng hằng ngày nằm ở `traitDrift`, `menace`, và `impact` (Đa nghi chậm thân 40%, Hào phóng nhanh thân 15%, Trọng nghĩa quý việc giúp 1.5×). Nhân từ cho bạc khi bạn đói. Nóng nảy ra tay sớm hơn. Âm hiểm: kẻ địch mạnh hơn 15%.

**Công cụ đo mới:** `node tools/the-hien-dau-co.js 60` (so các mức thể hiện, đầu cơ mù, đầu cơ theo tin, bán tin).
`tools/thuc-te.js` đã chỉnh bot "Giỏi" biết nhận thưởng bạc khi túng. 60 ván, bot "Giỏi": tốt Dễ 63%, Vừa 57%, Khó 3%; chết 0% / 7% / 45%.

## Vòng 19b — mô phỏng khớp thực tại những ngày đầu, lệch dần theo parabol khí vận
- Số ngẫu nhiên nay tính theo (hạt giống ván, ngày, thứ tự gieo trong ngày) thay vì một dòng chung (`hash3`/`rnd`). Cùng ngày, cùng hành động thì ra cùng kết quả.
- Trong mô phỏng, mỗi số được thay bằng số riêng của lần mô phỏng với xác suất `s.div = luckPen / (Pmax + 10)`, tức bám đúng đường parabol khí vận (theo ngày đã mô phỏng / độ sâu tối đa của cảnh giới, và việc bạn mạnh lên). Ngày đầu `div = 0`.
- Xáo trộn NPC (công lực ±5%, sĩ khí ±4% mỗi ngày) cũng nhân với `div`. Bỏ cách xáo ban đầu.
- Các bước chỉ có trong mô phỏng (thiên đạo phục kích, xáo NPC) dùng dãy số riêng (`s.side`) để không làm lệch dãy chung. Nguồn tin xuất thân trong mô phỏng vẫn gieo đủ số lần.
- Đo (làm thuê mỗi ngày, mô phỏng đủ độ sâu 14 ngày): tỉ lệ khớp tiền bạc chính xác: ngày 1 100%, ngày 2 87%, ngày 3 71%, ngày 5 23%, ngày 8 4%. Phần lệch ngày 2–3 chủ yếu do khí vận bị trừ nhẹ làm tròn khác đi.

## Vòng 19c — 3 ngày đầu mô phỏng luôn khớp, lệch nhẹ hơn
- 3 ngày đầu của mô phỏng: không trừ khí vận, không xáo trộn (`div = 0`). Từ ngày thứ 4 mới bắt đầu theo parabol, tính trên phần độ sâu còn lại.
- Cường độ trừ khí vận giảm còn 60% (`pmax = 0.6 × (55 − 3 × cảnh giới)`); `div = 0.5 × (luckPen / (pmax+10))²`.
- Sửa hai chỗ lệch dãy số: tin nguồn xuất thân (mô phỏng gieo giống thực tại và tính là có sự kiện trong ngày, để dòng "không có gì mới" không gieo thêm số).
- Đo (làm thuê mỗi ngày, độ sâu 14): khớp bạc chính xác ngày 1–3: 100%, ngày 5: 97%, ngày 8: 44%, ngày 12: 4%.

## Vòng 20 — đồng hồ 24 giờ, thời lượng việc, di chuyển, lịch NPC, hướng chính và hướng riêng
- **Một ngày 24 giờ** (`W.day`): thức dậy 6:00, tới 22:00 tự đi nghỉ (hoặc bấm việc `qua_dem`, hoặc không đủ 30 phút). Việc nào cũng tốn giờ (`W.dur`), kiểm tra không đủ giờ trước nửa đêm. Mua đồ 18 phút, bán tin 30 phút, kết giao 2 giờ, đào mỏ 10 giờ, v.v. `luyen_cong` và `lam_thue` chọn 2/4/8 giờ, hiệu quả tính theo giờ (16 giờ luyện bằng một "ngày luyện" cũ). Qua ngày (`endDay`) vẫn là lúc ăn uống, thu nhập, biến cố định sẵn, và các NPC không liên quan cập nhật.
- **Tác động tức thì:** `impact` và lan truyền 3 bước vẫn chạy ngay khi bạn làm việc, không đợi qua ngày. Mua tích cốc đan ở ngày 1 giờ vẫn là ngày 1 (mất khoảng 35 phút gồm cả đi chợ).
- **Di chuyển:** mỗi địa điểm có tọa độ (`W.locations`). Chỉ phát sinh thời gian đi khi làm việc ở chỗ khác với chỗ đang đứng. Đi bộ `4 km/giờ × (1 + 0.18 × cảnh giới)`, đường vòng ×1.3. Có thể thuê xe: nhanh gấp 3, tốn 1.6 bạc mỗi km. Giao diện hiện sẵn thời gian đi bộ, thời gian đi xe và phí.
- **Lịch NPC** (`W.routes`): sáng, chiều, tối mỗi NPC ở một địa điểm. Việc có chọn NPC (kết giao, kết nghĩa, bái sư, ghé chợ, giúp việc, gặp, điều tra) tự đi tới chỗ NPC đang ở lúc đó. Sơn trại luôn ở trại. Chưa có đường đi giữa các điểm của NPC hay gặp nhau giữa đường.
- **Hướng chính và hướng riêng:** chọn hướng chính ngay từ màn đầu (`m.plan`). Mô phỏng tự chạy theo hướng này, có tính cả thời gian di chuyển. Thêm hướng riêng tùy chọn (`focus`): tham ngộ một công pháp đã có (`tham_ngo`), hoặc điều tra rồi gặp một người đã quen (`dieu_tra`, `gap_go`). Điều tra (15 bạc) hé lộ mục tiêu và tính cách của người đó.
- **Mô phỏng khớp thực tại:** vẫn khớp 100% ba ngày đầu với cùng hành động (đo lại: ngày 1–3: 100%, ngày 5: 98%, ngày 8: 52%).
- **Cân bằng sau thay đổi** (bot, 40 ván, kiểu "Giỏi"): kết cục tốt Dễ 55%, Vừa 70%, Khó 30%; chết 20% / 23% / 40%. Bot chưa biết tối ưu đường đi (hay đi qua đi lại), nên người chơi thật có thể làm tốt hơn.
- `tools/*.js` đã chuyển sang `E.fallback` (không còn việc vừa giờ thì nghỉ qua đêm). `game/bot.js` (bot cũ) chưa cập nhật.

## Vòng 21 — thế giới chạy chậm, đột phá khó, mô phỏng dài (vài chục ngày tới gần nửa năm)
Bản trước khi làm vòng này được sao lưu ở `backup/ban-24-gio-truoc-mo-phong-dai/`.
- **Hệ số giãn thời gian `W.pace.tm = 4`:** lịch biến cố nhân 4 (công thành ngày khoảng 96–120, ôn dịch, côn đồ, thích khách, hỏa hoạn, kỳ ngộ NPC), ván tối đa 180 ngày. Tốc độ NPC theo ngày (tu luyện, tham ngộ, mục tiêu, thầy truyền trò, tiếp tế, cướp thương đội, kỳ ngộ của main) chia cho 4 để mốc cốt truyện giữ nguyên.
- **Đột phá chậm:** `pace.pw` từ 2.4 xuống 0.4, độ thuần thục 2 → 0.8, bạc 2 → 1.5, thu nhập thụ động nhân 0.5 (`pace.inc`). Bot luyện công liên tục chỉ nhích khoảng 0.3 cảnh giới sau gần 100 ngày. Các việc kiếm lợi (buôn hàng, săn, đào mỏ, học võ...) kéo dài 8–12 giờ để không làm nhiều lần mỗi ngày.
- **Mô phỏng dài:** độ sâu tối đa `20 × 1.55^cảnh giới` ngày (20, 31, 48, 75, 115, 179). Giá theo độ sâu: `giá đầy × (0.35 + 0.65 × độ sâu / tối đa)`. Giữ chọn hướng đi mô phỏng như cũ (danh sách `planList`), thêm hướng riêng là phần bổ sung.
- **Ghi chép:** 7 ngày đầu chi tiết; sau đó chỉ ghi sự kiện quan trọng (đột phá, qua bình cảnh, lĩnh ngộ, kỳ ngộ, ôn dịch, hỏa hoạn, công thành, chết, lật tẩy, thách đấu...) kèm dòng thời gian mỗi 10 hoặc 15 ngày (cảnh giới, công lực tích, bạc, HP, khí vận).
- **Chênh lệch thời gian:** thưởng tu vi = `max(35% công lực nhân vật tích được trong mô phỏng, độ sâu × cần / 600) × hệ số giảm dần (0.8 mỗi lần nhận cùng cảnh giới)`, cộng thẳng không nhân tốc độ tu luyện lần nữa (trước đây bị nhân đôi).
- **Thiên đạo nhẹ hơn:** trừ khí vận tối đa 35% mức cũ, phục kích nền 0.3% mỗi ngày (trước 1%), xa lánh NPC 0.01 (trước 0.03).
- **Đo bot (40 ván):** không mô phỏng, cảnh giới cuối ván chỉ 1.1–1.4 (bắt đầu từ 0–1). Kiểu "Giỏi" dùng khoảng 25 lần mô phỏng mỗi ván, cảnh giới 2.8–3.4, kết cục tốt Dễ 65%, Vừa 65%, Khó 55%. Tử vong Dễ 25%, Vừa 28%, Khó 3%. Khoảng thời gian dài hơn làm mối nguy chồng chất nhiều hơn với người Dễ/Vừa.
- **Chưa làm:** thế giới rộng hơn bên ngoài huyện (để main phát triển sau khi thoát ra). Hiện mô phỏng dừng khi ván kết thúc (công thành, chết). Ending "Bước ra thiên hạ" vẫn kết thúc ván. Ý định: mở rộng thành các vùng khác, khi đó thiên đạo nhắm tới theo từng vùng.

## Vòng 22 — bỏ giãn thời gian, hậu kỳ ngoài trấn trong mô phỏng, bị thèm muốn
**Đảo lại Vòng 21:** thế giới trở về nhịp 30 ngày (`W.pace = { pw 2.4, gold 2, mas 2, tm 1, inc 1 }`, công thành ngày 24–30, tối đa 45). Giá mô phỏng cố định theo cảnh giới (không theo độ sâu). Giữ lại: độ sâu tối đa `20 × 1.55^cảnh giới`, ngày đầu ghi chi tiết rồi chỉ ghi việc quan trọng (không lặp dòng), dòng thời gian, thời lượng dài hơn cho các việc kiếm lợi, thưởng tu vi tính theo công lực tích được (`max(30% tích lũy, độ sâu × cần/400) × giảm dần`). Thiên đạo vừa phải: trừ khí vận tối đa 50% mức cũ, phục kích nền 0.5% mỗi ngày.

**Hậu kỳ ngoài trấn (chỉ trong mô phỏng, mơ hồ)**
- Thực tại vẫn kết thúc khoảng ngày 30. Trong mô phỏng, khi ván lẽ ra kết thúc (`finish`) thì mô phỏng không dừng mà chuyển sang hậu kỳ (`enterEpi`, `epiDay`), chạy tiếp tới hết độ sâu. Báo cáo ghi cả kết cục ở trấn (`vEnding`) lẫn hậu kỳ (`epi`).
- Ba nhánh: **ở lại thành yên ổn** (anh hùng, thanh trừ, diệt trại, phú giáp, sống sót: tu luyện lặng lẽ, người có công được quan phủ mời ngày 40); **thành nằm dưới tay sơn tặc** (hắc đạo, bóng tối): ngày 40 quân phủ diệt cả thành, ai ở lại thì chết, ngày 37 có cơ hội chạy (`25% + 12% mỗi cảnh giới`) rồi bị truy nã; **rời trấn** (vượt giới hạn, thành phá, phản đồ).
- Rời trấn thì chọn hướng (UI: "Nếu thoát ra khỏi trấn, đi theo hướng"): tông môn, đi buôn, sống an nhàn, dạo du; mặc định theo hướng mô phỏng (rời thành → dạo du, buôn bán → đi buôn, còn lại → tông môn).
  - Tông môn: điểm `thiên tư + 12×cảnh giới + 15 (có công) + 8 (bổ đầu quý) + 8 (có sư phụ) − 40 (bị truy nã)`; ≥ 92 nhận ngoại môn, ≥ 112 nội môn và được trọng dụng; thấp hơn bị từ chối, thành dạo du. Nội môn học `Thanh Vân Kiếm Quyết` (ngày 10) và `Huyền Quy Công` (ngày 25), tu luyện nhanh, khí vận hao ít.
  - Buôn: cần vốn 150 bạc, lãi 2% mỗi ngày nhưng dễ bị cướp. An nhàn: gần như an toàn, tiến chậm. Dạo du: 3% mỗi ngày gặp kỳ ngộ (học `Du Long Bộ` hoặc ngộ ra công lực), nguy hiểm cao nhất.
  - Khí vận ngoài trấn hao mòn mỗi ngày (`outDrain` tối đa 40): nội môn 0.1, ngoại môn 0.35, an nhàn 0.25, buôn 0.6, dạo du 0.9, truy nã +0.5.
  - Gặp nạn theo xác suất ngày; kẻ địch có cảnh giới ≥ `4 + (ngày − 30)/10`, nên nhân vật chưa ra khỏi tân thủ thì chết gần hết. Tư chất bình thường không được trọng dụng thì tự ngỏm.
- Ghi chú trong mô phỏng gắn tiền tố 【ngoài trấn】, chỉ vài dòng mơ hồ mỗi 10 ngày. Bản đồ và cốt truyện chi tiết sẽ dựng khi làm game thật.

**Bị thèm muốn** (`m.covet`, 0–100): tăng khi biết trước quá nhiều: né họa nhờ tin báo (+3 đến +4), báo bổ đầu đúng ngày (+5), bán tin (+3), đầu cơ có lời (+1 mỗi 18 bạc lãi, tối đa 25). Giảm 1.2 mỗi ngày. Từ 30 trở lên có xác suất mỗi ngày bị người tham (tính cách Tham lam, Tà ác, Âm hiểm, Ái kỷ, Cơ hội; tham ≥ 0.45) chặn đường: dâng bạc, giả ngây, ra tay (kẻ tà ác/âm hiểm có thể giết), hoặc chạy. Có thanh hiển thị trong thẻ thể hiện thực lực.

**Đo (bot, 40 ván, kiểu "Giỏi"):** tốt Dễ 57%, Vừa 63%, Khó 25%; chết 5% / 25% / 55%. Khó đang rất gắt, nhất là vì tiền mô phỏng. Thử hậu kỳ (60 ván × các hướng): hầu như người yếu đều chết ngoài trấn; nhận ngoại môn ít, nội môn gần như chỉ có khất cái (thiên tư cao).

## Vòng 22b — ẩn thanh thèm muốn, tách "chú ý" và "thèm muốn", tông môn xét tư chất VÀ cảnh giới
- Bỏ thanh và chip "Bị thèm muốn" khỏi giao diện. Hai chỉ số vẫn chạy ngầm.
- **Chú ý** (`m.watch`, ẩn, hao 1.5 mỗi ngày): tăng khi mua lượng lớn vật tư (mua từ 100 bạc trở lên, +1 mỗi 12 bạc, tối đa +30 mỗi lần), và nhẹ (+2 đến +3) khi né họa nhờ tin báo, báo bổ đầu đúng ngày, bán tin. Hậu quả: người bán nâng giá thêm tới 10% khi chú ý cao, và nhân lên lượng thèm muốn.
- **Thèm muốn** (`m.covet`, ẩn, hao 1.2 mỗi ngày): chỉ sinh ra khi bán được lãi đậm (lãi trên 60 bạc, `lãi/18 × (1 + chú ý/60)`, tối đa 30). Từ 30 trở lên có xác suất bị người tham chặn đường đòi chia (sự kiện `covet` như cũ).
- **Tông môn** (hậu kỳ ngoài trấn) xét CẢ HAI: tư chất ≥ 55 và cảnh giới ≥ 3 (người có công, có bổ đầu quý, có sư phụ được cộng thêm; kẻ bị truy nã bị trừ 25). Nội môn khi tư chất ≥ 72 và cảnh giới ≥ 4. Thiếu một trong hai thì bị từ chối, với lý do khác nhau (tư chất, cảnh giới, hoặc cả hai) rồi chuyển sang dạo du.
- **Chưa làm (cố ý):** cảnh giới quá cao so với tư chất thì bị thèm muốn và chú ý ở ngoài trấn. Ý này làm người chơi khó quá, nên bỏ lại, có thể quay lại nếu muốn một cái giá nhẹ hơn cho việc lên cảnh giới nhờ mô phỏng.

## Vòng 22c — gộp hành động lặp lại trong nhật ký mô phỏng
Các việc lặp lại (luyện công, điều tức, làm thuê, đi lại) được gộp thành một dòng "Tóm tắt" với tổng giờ, số lần và tổng công lực hoặc bạc. Trong 7 ngày đầu gộp theo từng ngày; sau đó gộp cả đoạn dài giữa hai sự kiện quan trọng. Việc khác (mua bán, gặp người, sự kiện) vẫn ghi riêng. Một lần đi lại hay điều tức lẻ tẻ thì bỏ qua. Số liệu mô phỏng không đổi, chỉ đổi cách hiển thị (`ROUT`, `flush` trong `runSim`).

## Vòng 23 — sức mạnh đến từ công pháp và vũ khí, tu vi chậm hơn
Bản trước vòng này ở `backup/ban-truoc-doi-he-suc-manh/`. Lưu ý: bản lưu trong trình duyệt đổi sang `thanh_ha_save_v2` (bản lưu cũ không tải được).
- **Tốc độ tu vi:** `pace.pw` 2.4 → 1.0. (Khi bỏ giãn thời gian ở Vòng 22 mình đã trả `pw` về 2.4 nên tu luyện nhanh lại; nay giảm.)
- **4 ô công pháp cố định:** 1 võ kỹ chính (`role: 'main'`) + 3 công pháp buff toàn thân (`role: 'body'`). Chọn trong tab Nhân vật (võ kỹ chính chọn một, công pháp thân tối đa 3). Combos chỉ ghép được giữa võ kỹ chính với công pháp thân, hoặc giữa hai công pháp thân.
- **Loại vũ khí** (`m.wtype`): quyền thủ, gậy, kiếm, đao, thương. Mỗi võ kỹ chính có hệ số hợp (`aff`) với từng loại, ví dụ Đả Cẩu Bổng Pháp: gậy 1.2, thương 1.0, đao 0.9, kiếm 0.7, quyền 0.6. Hệ số này nhân vào sức mạnh võ kỹ trong chiến đấu. Đổi loại vũ khí ở Lò rèn (`doi_loai`, giá `25 × (tầng vũ khí + 1)` bạc, 1.5 giờ). Tầng vũ khí vẫn là độ tốt (thô sơ, sắt, thép luyện, hàn thiết, danh khí).
- **Tầng lĩnh ngộ** (`m.lv`): mỗi công pháp có tầng 0 tới `max` (công pháp cơ bản max 4 = Cửu phẩm, công pháp mạnh và ngoài trấn max 5). Lên một tầng khi đủ thuần thục (`25 + 20 × tầng`%) và tầng chưa vượt `min(max, cảnh giới + 1)`. Lên cảnh giới thì lĩnh ngộ thêm được. Tới `max` thì không thể lĩnh ngộ tiếp, cần công pháp cao hơn. Sức mạnh một công pháp: `(lvBase + (1 − lvBase) × tầng / max) × thuần thục (0.6–1.2) × độ hợp vũ khí (võ kỹ chính)`, `lvBase = 0.5`.
- **Công pháp mạnh hơn:** các số `mod` trong `W.skills` tăng khoảng 1.5–2 lần so với trước (ví dụ võ kỹ chính +0.4–0.8 công), vì nay là gốc sức mạnh. Thêm **Đả Cẩu Bổng Pháp** (Cái Bang, gậy). Khởi đầu: hào môn có Truy Phong Kiếm + kiếm thép luyện; thường dân có Phá Giáp Thương + thương; khất cái có Đả Cẩu Bổng Pháp + Dưỡng Sinh Quyết + gậy.
- **Thành tích theo sức mạnh thật** (`powerRk`): anh hùng thủ thành, tử trận khi thủ, hắc đạo xưng vương, ám sát trại chủ xét cảnh giới tương đương theo sức mạnh (công pháp, vũ khí), không chỉ cảnh giới tu vi.
- **Giảm sức mạnh trại chủ:** vũ khí danh khí → hàn thiết, hệ số `pf` (phát huy công pháp) 0.4 cho Quan Cuồng, 0.5 cho Quan Nhị, 0.6 cho Mạc Tiên Sinh. Công của trại chủ khoảng 55 (bản cũ 48.6, trước khi giảm 83.7).
- **Đo bot (60 ván, "Giỏi"):** tốt Dễ 68%, Vừa 52%, Khó 3%; chết 10% / 18% / 52%. Bot chưa tối ưu công pháp, vũ khí. **Khó đang rất gắt**: khất cái bắt đầu Dân thường nên tầng công pháp thấp, tu vi chậm, mô phỏng đắt.

## Vòng 24 — hệ công pháp, 2 ô trang bị, công pháp bị động luôn bật chiếm điểm chứa
Bản trước vòng này ở `backup/ban-truoc-he-cong-huong/`. Bản lưu trình duyệt đổi sang `thanh_ha_save_v3`.
- **Hai loại công pháp.** Võ kỹ chủ động (`role: 'main'`) cần trang bị vào **ô** (ban đầu **2 ô**, thêm 1 ô mỗi 3 cảnh giới: `2 + floor(cảnh giới / 3)`); ô đầu phát huy 100%, các ô sau 60%. Công pháp bị động (`role: 'body'`) **luôn kích hoạt**, không cần ô, nhưng chiếm **điểm chứa** (tâm hải) theo trọng số `w` của từng công pháp (1 đến 2). Sức chứa `4 + floor(cảnh giới / 2)` (`W.capBase`, hàm `tamHai`). Vượt sức chứa thì mọi công pháp bị động bị yếu đi theo tỉ lệ `sức chứa / tổng trọng số`, nên phải chọn quên bớt.
- **Hệ và quan hệ hệ** (dùng 7 hệ có sẵn). Bảng `W.schRel`: hợp (+1): quyền–ngoại, nội–ngoại, binh–nhiệt, nội–hàn, ma–ngoại, nhiệt–ma; khắc: nhiệt–hàn (−1), nội–ma (−1), hàn–ngoại (−0.5); còn lại trung tính; cùng hệ +0.5.
- **Tốc độ học theo hệ** (`synMul`): điểm nhiễm hệ của người chơi = tổng `pts × (1 + tầng)` của công pháp đã học. Học công pháp mới: nhân tốc độ `1 + 0.5 × (trung bình quan hệ theo tỉ trọng nhiễm)`, từ 0.5 tới 1.5. Tư chất hệ của người chơi (`m.sch`) vẫn nhân riêng và giữ cố định.
- **Tương tác khi cùng kích hoạt** (`statsOf`): mỗi công pháp nhân `1 + Σ` (hợp: +0.07 × quan hệ, khắc: −0.15 × |quan hệ|), kẹp 0.4–1.4. Không tương tác thì cộng thẳng. Hợp lực có tên (`W.combos`) vẫn giữ.
- **Vũ khí có hệ** (hiếm): mới có Hàn thiết mang hệ hàn; võ kỹ ô chính nhân `1 + 0.1 × quan hệ(hệ vũ khí, hệ công pháp)`.
- **Quên công pháp** (`quen_cong_phap`, 30 phút): mất tầng lĩnh ngộ nhưng giữ lại `m.mem`; học lại thì thuần thục khôi phục 60%.
- Giao diện (tab Nhân vật): võ kỹ tick vào ô, công pháp bị động hiện "luôn bật" kèm điểm chứa và nút Quên, danh sách cặp cộng hưởng / xung khắc, nhiễm hệ.
- Bot chưa dùng cơ chế mới nên số đo gần như không đổi (tốt Dễ 68%, Vừa 52%, Khó 3%).
- Việc tiếp theo có thể làm: cho NPC thầy dạy theo hệ, hiển thị xem trước tác động trước khi học, thêm ô theo thân pháp, vũ khí có hệ nhiều hơn.

## Vòng 24b — NPC và bot dùng cơ chế mới, chạy test
- **NPC** (`npcLearn`, `npcSyn`): chọn công pháp để tham ngộ theo tư chất hệ × độ hợp với những gì đã học (hợp nhanh, khắc chậm), ngại học công pháp bị động làm quá sức chứa (trọng số ×0.3). Học xong mà quá sức chứa thì bỏ công pháp bị động kém hợp nhất (tư chất hệ thấp, xung khắc, tốn nhiều điểm). Tối đa 6 công pháp. Tầng lĩnh ngộ của NPC tự bằng `min(tầng tối đa, cảnh giới)`.
- **Bot** (`housekeeping`, `bestForget`, `evalSkills`, bọc vào mọi `PLANS[...].pick`): mỗi khi bộ công pháp, cảnh giới, vũ khí đổi thì (1) đổi loại vũ khí nếu võ kỹ chính hợp loại khác hơn 25%, (2) quên công pháp nếu bỏ nó làm bộ còn lại mạnh hơn rõ rệt (xung khắc, quá sức chứa). Điểm đánh giá là logarit tỉ lệ thời gian sống / thời gian hạ gục đối thủ, có tính tốc đánh, chí mạng, xuyên giáp, hút máu. Tắt được bằng `E.setHousekeeping(false)` để so sánh.
- **Script mới** `tools/kiem-tra-cong-huong.js N [đường dẫn engine cũ]`: A) NPC trong thế giới không người chơi, B) bot với 3 kiểu (không học thêm, đi học công pháp, quy phục sơn trại) × có / không quản lý.
- **Kết quả (60–100 ván):**
  - NPC: kết cục thành gần như không đổi so với bản cũ (thất thủ/quy phục 69% so với 64%, giữ thành 31% so với 36%, trong sai số). Số công pháp TB mỗi NPC cuối ván 1.22 (bản cũ 1.12). Không NPC nào quá sức chứa, chỉ 0.2% có cặp công pháp xung khắc, vì NPC chỉ giữ 1–2 công pháp.
  - Bot: kịch bản cưỡng ép (7.5 điểm chứa trên sức chứa 5) thì bot quên đúng 2 công pháp, về 4.5/5. Trong ván tự nhiên hiếm khi chạm tới ngưỡng này (chỉ 1–4 công pháp), nên kết quả có và không quản lý giống hệt nhau.
  - Bot đi học công pháp (thái tổ quyền, dưỡng sinh, thiết bố sam): Dễ khá hơn (cảnh giới 3.0, chết 5%); Vừa xấu đi (chết 18% → 48%) và Khó sập (chết 98%) vì mỗi buổi học tốn 30 bạc và cả buổi, nên người nghèo hết tiền chạy mô phỏng và mua đan. Đây là chi phí thiết kế, không phải lỗi của cơ chế hệ.
- Rút ngắn mỗi buổi học (học võ, phụ y quán, đập sắt, học trong trại) từ 8–10 giờ xuống 6 giờ.

## Vòng 25 — tâm lực, tự học công pháp, nhờ chỉ điểm, bí tịch
Bản lưu trình duyệt đổi sang `thanh_ha_save_v4`.
- **Học công pháp không mất bạc.** Bỏ phí 30 bạc mỗi buổi của `hoc_vo`. Chỉ tốn bạc khi **mua bí tịch** (`mua_bi_tich` ở chợ, 0.5 giờ; giá `price` trong `W.skills`: thái tổ quyền 80, thiết bố sam 90, dưỡng sinh 70, truy phong kiếm 160, phá giáp thương 160). Công pháp hay vẫn chủ yếu lấy từ mô phỏng (thưởng "công pháp").
- **Tự học** (`tu_hoc`, 4 giờ, 36 tâm lực): tiến độ mỗi buổi `1/(6 × độ khó) × thiên tư/55 × tư chất hệ × tốc độ học theo hệ (synMul) × hiệu suất tâm lực`. Độ khó (`dif`) từ 1 (công pháp phổ thông) đến 3. Công pháp có `town: false` (Huyết Ma, Thanh Vân, Huyền Quy, Du Long) không tự học được trong trấn. Tiến độ lưu theo từng công pháp (`m.prog`), mục tiêu hiện tại `m.learn`.
- **Nhờ người chỉ điểm** (`hoc_thay`, 3 giờ, 15 tâm lực, cần thiện cảm ≥ 15): người biết đúng công pháp đó dạy trực tiếp (hệ số 1), người cảnh giới cao hơn có công pháp **cùng hệ hoặc hợp hệ** chỉ điểm (hệ số 0.5). Tiến độ `1/(2.5 × độ khó) × hệ số × …`, nhanh hơn tự học rõ rệt. Việc này tự tới chỗ người đó đang ở theo lịch NPC.
- **Tâm lực** (`m.mind`, tối đa `100 + 4 × cảnh giới`, `W.mind`): năng lượng tinh thần của cả ngày. Tiêu mỗi giờ: tham ngộ 10, tự học 9, nhờ chỉ điểm 5, học võ 4, luyện công 2.5, việc khác 0.8. Không đủ thì hiệu suất giảm tỉ lệ (tối thiểu 30%), tham ngộ / tự học / nhờ chỉ điểm cần có ít nhất nửa lượng. **Ngủ** hồi đầy (đói hoặc bệnh thì 70%), **điều tức** hồi 30. Tâm lực thay phần mệt mỏi cũ của luyện công liên tục (mệt mỏi cũ vẫn còn).
- Giao diện: thanh tâm lực ở đầu trang, chip "tâm lực −N" trên từng việc, mục "Đang tự học" trong tab Nhân vật.
- **Kế hoạch mới cho bot / mô phỏng:** "Chuyên tâm học công pháp" (`hoc_cong_phap`): chọn công pháp hợp hệ, dễ học, tự học hoặc nhờ người chỉ điểm, điều tức khi tâm lực thấp.
- **Đo bot (60 ván, "Giỏi"):** có đi học công pháp bằng tự học và chỉ điểm: Dễ tốt 70% chết 3% (trước đi học tốn bạc: chết 5%), Vừa tốt 65% chết 15% (trước 52% và 48% khi học tốn bạc; không học thêm: 53% và 18%), Khó tốt 0% chết 55% (cảnh giới thấp vì dành thời gian học). Bot quên công pháp khoảng 1 cái mỗi ván ở Dễ.

## Vòng 25b — tách tâm lực (tinh thần) và thể lực (thể chất), tùy công pháp, đột phá thì xung mãn
Sửa lại Vòng 25: trước đó chỉ có tâm lực. Nay có **hai thanh khác nhau** (`W.vigor`, `m.mind`, `m.body`), tối đa `100 + 4 × cảnh giới` mỗi thanh.
- **Việc chân tay** (làm thuê, đào mỏ, săn thú, đập sắt, tuần tra, xin ăn...) tốn **thể lực** nhưng làm tinh thần thư thái (**tăng** tâm lực). **Việc đầu óc** (tham ngộ, tu luyện, tự học, nhờ chỉ điểm) tốn **tâm lực** nhưng thân thể được nghỉ (**tăng** thể lực). **Điều tức** hồi cả hai (+32 tâm lực, +24 thể lực mỗi 4 giờ). **Ngủ** hồi đầy (đói hoặc bệnh thì 70%).
- **Tùy công pháp** (`W.vigor.he`): tham ngộ, tự học, nhờ chỉ điểm, luyện công **một công pháp** tốn khác nhau theo hệ của nó. Nội công tốn thần (tâm lực −10 mỗi giờ, thể lực +1.5), ngoại công tốn sức (tâm lực −3, thể lực −6), quyền và binh khí tốn cả hai (−6 / −4), nhiệt (−8 / −2), hàn (−8 / −1), ma (−7 / −4). Nhân với cường độ của việc: tham ngộ 1, tự học 0.9, nhờ chỉ điểm 0.5, luyện công 0.3 (theo hệ của võ kỹ ô chính).
- **Hiệu suất:** thanh liên quan của việc đó cạn thì kết quả giảm theo tỉ lệ (tối thiểu 30%): việc chân tay (tiền, quặng) theo thể lực; tu luyện, tham ngộ, tự học theo tâm lực; việc cần cả hai (quyền, binh khí, học võ) theo thanh thấp hơn. Cần ít nhất nửa lượng mới bắt đầu tham ngộ, tự học, nhờ chỉ điểm. **Thể lực dưới nửa thì đánh yếu đi** (công giảm tối đa 20%).
- **Đột phá:** đại cảnh giới đột phá thì cả hai thanh **xung mãn** theo mức tối đa mới; qua bình cảnh nhỏ hồi 20; lĩnh ngộ tầng công pháp mới hồi 30.
- Bỏ mệt mỏi cũ (luyện công liên tục) trong tu luyện, thay bằng hai thanh này. Bot nghỉ (điều tức) khi một trong hai thanh dưới 18.
- Giao diện: hai thanh Thể lực và Tâm lực ở đầu trang, chip trên từng việc (xanh là hồi, xanh dương là tốn), hai ô trong tab Nhân vật.
- **Đo bot (60 ván, "Giỏi", có đi học bằng tự học và chỉ điểm):** Dễ tốt 72% chết 2%; Vừa tốt 65% chết 15%; Khó tốt 0% chết 60% (không đi học: 18% và 53%). Số đo gần như không đổi so với Vòng 25.

## Vòng 26 — khởi đầu khác nhau theo độ khó, lộ trình trải nghiệm, nhật ký chơi mẫu
- **Khởi đầu tiểu cảnh giới khác nhau** (`origins[...].sub`): hào môn Cường tráng — Hậu kỳ, thường dân Cường tráng — Trung kỳ, khất cái Dân thường — Trung kỳ. Công lực khởi đầu bằng ngưỡng của kỳ đó. Bot "Giỏi" (40 ván): Dễ tốt 75% chết 8%, Vừa tốt 65% chết 20%, Khó tốt 18% chết 43% (Khó khá hơn trước).
- **Lộ trình trải nghiệm** `lo-trinh.md` (cho người chơi) và `tools/lo-trinh.js` (bot làm đúng các bước đó, 100 ván: Vừa tốt 37% / sống sót 31% / chết 3%; Dễ 39% / 29% / 6%; Khó 6% / 35% / 47%). Phát hiện khi viết lộ trình:
  - Chọn **Phô trương** từ đầu: kẻ khinh người (đinh tuần, hàng thịt, Lý Tam Đao) không còn bắt nạt, tử vong giảm từ khoảng 30% xuống 3%.
  - Tin "huyện lệnh thông đồng" từ mô phỏng là **dự đoán**: dâng cáo trạng trước khi thỏa thuận hình thành (ngày 7–12) là vu cáo (phạt 100 bạc, ghét). Lộ trình chỉ điều tra từ ngày 13 và dâng một lần.
  - Điều tra huyện nha khiến sư gia cử thích khách (kỳ ngộ xấu `su_gia`, cần bằng chứng ≥ 2): giải pháp là **Ẩn mình** trong lúc điều tra (cơ chế thể hiện thực lực có đường phòng thủ này).
- **Nhật ký chơi mẫu** `nhat-ky-choi-mau/*.md` do `tools/nhat-ky-choi.js` sinh ra: từng việc, giờ, địa điểm, kết quả, thay đổi chỉ số, lý do bot chọn, sự kiện (kèm lựa chọn), mô phỏng (tin thu được, phần thưởng), trạng thái đầu mỗi ngày. Chạy `node tools/nhat-ky-choi.js <mã_xuất_thân> [seed]` để sinh ván khác.

## Vòng 26b — bot dùng save / load (`tools/lo-trinh-save.js`)
Bot theo đúng luật điểm lưu của game: 5 điểm tự lưu gần nhất (trước mỗi việc và mỗi sự kiện) và 5 điểm lưu tay (mỗi sáng). Chết thì tải lại điểm lưu tay sớm hơn ít nhất 2 ngày. Số ngẫu nhiên theo ngày nên tải lại rồi làm y như cũ ra y kết quả cũ; bot "nhớ" và làm khác: bỏ lựa chọn đã dẫn tới chết ở đúng sự kiện đó, chạy mô phỏng ngay để biết mối nguy, giữ thêm bạc dự phòng. Đếm riêng **số lần chết ở thực tại** (mỗi cái chết, kể cả nhánh bị bỏ) và **số lần tải**. Đo 100 ván mỗi ô:
- Dễ: không tải chết 6%, tải ≤ 10 lần: chết cuối 5%, 94% ván không tải lần nào.
- Vừa: không tải chết 3%, tải ≤ 10: 1%.
- Khó: không tải chết 47%, tải ≤ 10: 35% (TB 4.1 lần chết và 3.7 lần tải mỗi ván), tải ≤ 30: vẫn 35% (TB 11 lần chết và 10.7 lần tải). Kết cục tốt không đổi (7%), sống sót 35% → 44%. Ván nào kẹt thì kẹt hết quỹ tải: người cứu được là những ván chết do may rủi; còn kẻ ra tay ở một sự kiện mà mọi lựa chọn đều thua thì bot không cứu được bằng cách đổi lựa chọn (cần đổi trạng thái từ trước: kết thân, mạnh hơn).
- Tải lại cả khi kết cục không tốt (thử đổi lựa chọn lúc công thành): không cải thiện, chỉ tốn khoảng 6 đến 9 lần tải mỗi ván.

## Vòng 26c — tin đồn chỉ nhìn được vài ngày tới
Phát hiện khi chơi thử: ngày 2–3 đã nghe tin đồn về ngày 24 và 26. Nguyên nhân: nghe ngóng, Cái Bang, nguồn tin theo xuất thân (tiệc quan trường, khách lò rèn, đút lót), và các kỳ ngộ báo tin (bổ đầu, bà lang, Thằng Chuột, y sư) đều trả về ngày thật của biến cố, dù còn rất xa (đo: ngày công thành biết trước tới 29 ngày, hỏa hoạn 22, thích khách 18).
- Thêm `W.rumor = { assault: 10, hazard: 7, market: 6 }` và `rumorOK(s, khóa)` trong engine: tin đồn chỉ cho biết biến cố nằm trong chừng đó ngày tới (ngày công thành 10 ngày, ôn dịch, côn đồ, lâu la, thích khách, hỏa hoạn 7 ngày, giá thị trường 6 ngày). Thỏa thuận ngầm huyện lệnh chỉ nghe được sau khi đã hình thành (ngày 7–12).
- Áp dụng cho `revealFrom` (mọi nguồn tin theo xuất thân), `revealHazard` (nghe ngóng, Cái Bang), nhánh "ngày công thành" của nghe ngóng và Cái Bang, và điều kiện các kỳ ngộ tin tức (bổ đầu báo ngày công thành, bà lang báo dịch, y sư kể thỏa thuận ngầm, Thằng Chuột chỉ kể những chuyện trong tầm). Mô phỏng thì **không đổi**: vẫn nhìn xa và luôn đúng (đó là cái người chơi trả bạc để có).
- Đo: 6 ngày đầu, tin đồn xa nhất còn 7 ngày (trước đó: công thành 29, hỏa hoạn 22, thích khách 18). Bot "Giỏi" gần như không đổi vì chủ yếu dùng mô phỏng.

## Vòng 27 — bỏ thưởng bạc của mô phỏng và bán tin, giao diện đi lại, thông báo, nhập số lượng
- **Bỏ phần thưởng "Tin làm ăn" của mô phỏng và hành động `ban_tin`** (bán tin cho Âu Dương Tú): mô phỏng luôn đúng nên bán tin là bất hợp lý và khiến mô phỏng gần như miễn phí. Bạc nay đến từ làm việc và **thị trường đầu cơ** (tin giá từ mô phỏng, mua nhỏ dần để khỏi bị chú ý và bị nâng giá). Thưởng mô phỏng còn: công pháp, thuần thục, tu vi, cảm ngộ bình cảnh.
- **Tác động lên cân bằng (bot lộ trình, 100 ván):** Dễ tốt 38% chết 12% (không đổi nhiều, hào môn đủ vốn đầu cơ: 6–10 lệnh mỗi ván, bạc cuối TB 680); Vừa tốt 25% chết 29% (trước 37% và 3%); Khó tốt 1% chết 62% (trước 6% và 47%). Người nghèo không có vốn để đầu cơ và để chạy mô phỏng đều đặn (Vừa chạy TB 2.6 lần, Khó 0.7 lần mỗi ván so với 7 lần trước), mà ít mô phỏng thì chết nhiều hơn. Nếu muốn nới: tăng bạc khởi đầu, giảm giá mô phỏng cho Vừa và Khó, hoặc cho một thu nhập đầu cơ nhỏ ngay từ đầu.
- **Gợi ý "thầy hứa"** (`hint` của hành động): Dưỡng Sinh Quyết sau 4 buổi phụ việc y quán là kịch bản có sẵn từ thiết kế đầu (`study.yq === 4` trong engine) nhưng người chơi không có cách biết. Nay nút việc ghi rõ ("buổi 2/4: giúp đủ 4 buổi, Bạch Hồi Xuân sẽ truyền Dưỡng Sinh Quyết"); tương tự học võ, đập sắt, học trong trại.
- **Đi lại:** `travelTo(s, nơi, xe?)` và `m.arrive`. Giao diện chỉ cho làm việc tại nơi đang đứng; bấm "Đến ..." mở cửa sổ chọn **đi bộ** (thời gian) hay **xe ngựa** (thời gian và bạc). Header ghi nơi đang ở và cách đến. Việc có chọn người (ghé chợ, kết giao...) chỉ liệt kê những người đang có mặt ở đó. Engine vẫn cho `doAction` tự đi (cho bot).
- **Thông báo:** việc bình thường ghi ở góc "Gần đây" (6 dòng); **qua ngày** hoặc **chuyện đáng chú ý** (dòng kiểu 'world') thì hiện cửa sổ thông báo, kèm tổng kết cả ngày (bạc, HP, công lực).
- **Nhập số lượng** khi mua (đan dược: `doAction(..., { qty })`, thời gian chỉ tính một lần; chợ đầu cơ có ô số lượng cạnh Mua, Bán). Danh sách người trong thành xếp theo |thiện cảm| giảm dần.

## Vòng 28 — thân phận (tags), bán tin trở lại, giới hạn hàng chợ, vay bạc, bot tự cân nhắc mô phỏng
Bản trước vòng này ở `backup/ban-truoc-than-phan/`.
- **Thân phận (tags)** cho người chơi (theo xuất thân, thêm khi làm bổ khoái = quan lại, quy phục = sơn tặc, cảnh giới ≥ 3 = võ nhân) và mọi NPC (`W.tagNames`, `W.tagDesc`, `W.tagFx`, `W.tagRel`, `NTAG`). Hiệu ứng riêng (`tagFx`): khất cái (bán tin chỉ bị chú ý 40%, giá +15%, nghe ngóng ×1.6, không vay được), thương nhân (mua rẻ 8%, bán +4%, kho +30, ít chú ý, đan dược rẻ), công tử (vay +300 bạc, lãi 1% mỗi ngày), phú quý (vay +150), thợ thủ công (rèn vũ khí rẻ 20%), y gia (đan dược rẻ 15%), vô danh... Tương tác (`tagRel`, từ −1 đến +1): ảnh hưởng của bạn tới một NPC được nhân `1 ± 0.25 × tương tác thẻ`, lan truyền giữa các NPC cũng nhân `1 + 0.3 × tương tác thẻ` của hai người; thiện chí của người mua tin cộng `0.4 × tương tác thẻ`.
- **Bán tin** (`ban_tin`, arg `người:tin`): bán được mọi tin đã biết (từ mô phỏng hoặc ngoài đời), **mỗi tin một lần, mỗi ngày một tin** ("nhỏ giọt"), giá `giá gốc × hệ số người mua × độ cũ × độ mờ × 0.85^số tin vừa bán trong 3 ngày × thân phận`. Thái độ người mua `thiện chí = chính/tà + 0.4 × thẻ`: tốt thì quý bạn thêm (+4 thiện cảm, ít chú ý), trung tính, **ác thì dò xét (chú ý ×2.2, thèm muốn)**; tin bí mật (thỏa thuận ngầm, nội gián) rò rỉ 35% tới sư gia; không bán tin về chính người mua. Bán tin giá (`mkt_*`) đánh dấu người mua: nếu bạn tự đầu cơ theo thì **họ cạnh tranh** (mua nâng giá 8%, hàng chợ ít hơn 30%) và 50% mỗi lệnh **sinh thù** (−4 thiện cảm).
- **Giới hạn hàng chợ** (`mktLimit`, `W.market.supply`): mỗi ngày chợ chỉ bán cho bạn một lượng nhất định (gạo 120, dược liệu 60, sắt 90 khi giá bình thường); giá cao thì hàng khan (`÷ hệ số giá`), thêm xu hướng **tăng hoặc giảm dần** theo ngày (±1.5% mỗi ngày, định sẵn từng mặt hàng).
- **Vay bạc** (`vay_bac`, `tra_no` ở Túy Tiên Lâu): hạn mức `60 + thân phận` (khất cái 0), lãi 4% mỗi ngày (công tử 1%, thương nhân 2%), nợ chồng lãi, nợ lớn kéo dài làm chủ nợ ghét; tính vào tài sản (`wealthOf`) khi xét phú giáp.
- **Bot tự cân nhắc mô phỏng** (`simValue`, `reserveFor` trong `tools/lo-trinh.js`): mô phỏng khi `giá trị ước tính của tin chưa biết ≥ giá` và còn đủ bạc dự phòng cho các mối nguy đã biết. Bot bán tin nhỏ giọt khi túng bạc (chọn người cho giá tốt mà ít nghi nhất, tránh kẻ ác và gián điệp), vay bạc nếu thân phận cho vay rẻ, trả nợ trước công thành. Khoảng 3 lần mô phỏng mỗi ván.
- **Đo (bot lộ trình, 100 ván):** Dễ tốt 38% / sống sót 29% / chết 8%; Vừa 28% / 24% / 26%; Khó 10% / 54% / 23% (trước khi có bán tin: Khó chết 62%). Tắt hiệu ứng thân phận (`NOTAGS=1`) thì Khó chết 42% (so với 17 đến 23%), Dễ 11%, Vừa 23%: thân phận khất cái (bán tin an toàn, nghe ngóng nhanh) là thứ cứu mức Khó.

## Vòng 29 — Thắng kẻ địch, sức mạnh ảnh hưởng thu nhập, đầu cơ có rủi ro hơn

- **Thắng kẻ địch có tên** (kỳ ngộ xấu của Trương Đồ, Thanh Long Hội, đinh tuần, Nhị Đầu, chủ cơm; kẻ chặn đường do thèm muốn): hiện lựa chọn `victory`: *giết + lục soát* (nhiều bạc, có thể có đan, kích hoạt `slain` nên người thân/phe thề báo thù; giết người nha môn hoặc Thanh Long Hội thì bổ đầu/huyện lệnh/bang chủ ghi hận và tăng chú ý), *tha + bồi thường* (bạc, hận tăng nhất là người hiếu thắng), *tha không đòi gì* (người chính trực quý trọng, +1 khí vận). Côn đồ vô danh thì tự động lục túi.
- **Sức mạnh → tiền:** `powerMul` nhân thu nhập mọi việc dùng `gm` (+18% mỗi cảnh giới trên 1, tối đa +72%); chiến lợi phẩm theo cảnh giới và độ tham của đối thủ (`lootOf`).
- **Đầu cơ:** đo trên bot: xuất thân giàu lãi ~+545 bạc/ván, nghèo ~+110, gần như không lỗ, covet hiếm. Thêm rủi ro: nhiễu giá ±15% và cú sốc ngoài dự báo (7%), trượt giá khi mua/bán nhiều trong ngày.
- **Bot:** `simValue` cộng giá trị tăng trưởng (công lực, thuần thục) giảm dần theo số lần nhận công lực; số mô phỏng TB: giàu 9, nghèo 3–4 (bị giới hạn bởi bạc).

### Vòng 29b — sửa theo thử nghiệm
- Tin đồn kỳ ngộ xấu (Trương Đồ, Thanh Long Hội...) cũng bị giới hạn tầm nhìn `W.rumor.hazard` (7 ngày); trước đó không giới hạn nên ngày 2 đã biết chuyện ngày 14.
- Tin phiếm lặp lại trong cùng một ngày gộp thành một dòng "(×n)" (hàm `L`).
- Mô phỏng: ngày xa vẫn tóm tắt một dòng nhưng bỏ tiền tố "Tóm tắt trong ngày:" (chỉ giữ tiền tố ở 7 ngày đầu); cái chết/kết cục luôn được ghi lại kể cả ngày xa.
- Thắng kẻ địch: kẻ bại tự quyết thái độ (`plea`): kiêu hãnh → thà chết không van xin (chỉ còn: kết liễu / tha); tham → xin tha và dâng bạc (nhận bồi thường / tha / kết liễu); còn lại quỳ xin tha (tha / kết liễu). Tha không còn cộng khí vận.

### Vòng 29c — báo cáo mô phỏng
- Ghi chép mô phỏng bỏ qua phần di chuyển. Mỗi tin thu được đều có dòng "Nắm được tin ..." trong diễn biến (trừ khi dòng cùng ngày đã nói rõ ngày đó). Bỏ "Dòng thời gian mỗi 10 ngày"; cuối diễn biến có dòng "Kết quả mô phỏng" (kết cục, cảnh giới, công lực, bạc, HP, khí vận).

### Vòng 29d — tin hiện tại và log mô phỏng
- Bỏ nhãn rõ/mờ ở giao diện. Mọi tin trong diễn biến mô phỏng đều vào sổ (không tung xác suất): đọc gì nhận nấy. Hệ quả cân bằng: bot nhận ~2 lần lượng tin nên chết giảm (giàu 20%, thường 23%, mồ côi 10%).
- `m.known[k].st`: `now` (hiện tại) / `past` (quá ngày) / `gone` (mối hiềm khích nguôi, hoặc mô phỏng mới cho thấy không xảy ra); `prev` giữ giá trị cũ khi cập nhật. `refreshKnown` chạy khi qua ngày và sau mô phỏng.
- `m.simLog`: log từng lần mô phỏng (tối đa 12) để xem lại trong Sổ thiên cơ. Sổ: tin hiện tại xếp theo ngày biết giảm dần; vùng thu gọn "đã qua / không còn đúng" (gạch ngang với tin không còn); vùng thu gọn log từng lần mô phỏng.

### Vòng 29e — giảm tiền xuất thân thường và mồ côi
- Vốn đầu: thường 160→120, mồ côi 80→60. Thu nhập thụ động trả **mỗi tuần** (`incEvery: 7`, ngày 7/14/21/28): thường 35/tuần, mồ côi 15–55/tuần (tổng bằng nửa tổng 7 ngày cũ). Hào môn giữ nguyên 16/ngày.
- Bot 100 ván: thường tốt/sống/chết 27/28/29, mồ côi 13/47/24, hào môn 28/25/20.

### Vòng 29f — bộ chơi tự động trong mô phỏng không còn chết đói
- Các hướng đi của mô phỏng (vo_quan, tham_do, vach_tran…) trước đây không lo tiền ăn: hết bạc là đói, mất máu rồi chết. `housekeeping` giờ ưu tiên kiếm tiền (xin ăn / làm thuê / đập sắt) khi bạc dưới 4 bữa ăn và không còn tích cốc đan. Thử 40 mô phỏng mỗi hướng: chết đói từ 32/40 (tham_do, thường) xuống 0. Báo cáo mô phỏng có thêm `rep.hungry`. Biến môi trường `NOFOOD=1` tắt phần này để so sánh.

### Vòng 29g — tin cũ tự gạch, làm nổi bật mới/cũ, diễn biến theo giờ
- Mỗi dòng nhật ký có giờ (`h`); dòng sinh ra lúc qua ngày tính 06:00 ngày mới (`s._eod`). Diễn biến mô phỏng xếp theo (ngày, giờ) và hiện giờ; tin "Nắm được tin" mang giờ lúc thấy.
- Tin cũ tự gạch: sau mô phỏng mới, tin kỳ ngộ (enc_*) mà mô phỏng đã chạy qua ngày đó nhưng chuyện không xảy ra (hoặc hiềm khích nguôi) → `st='gone'`, `od` = ngày bị gạch.
- Sổ thiên cơ: tin mới trong ngày nổi nền kèm chip MỚI; tin đổi giá trị có chip "cập nhật" và giá trị cũ gạch ngang; tin vừa bị gạch/vừa qua có chip đỏ và vùng "tin đã qua" tự mở.

### Vòng 29h — sức mạnh theo tiểu cảnh giới
- `W.realmX {hp:1.15, atk:1.5, def:1.5}` nhân thêm mỗi đại cảnh giới, nên sức mạnh (√(máu×công)) gấp ~2 lần cảnh giới trước (bát phẩm ≈ 2× cửu phẩm). `W.subPow [1, 1.2, 1.4]`: sơ/trung/hậu kỳ nhân sức mạnh; `W.fullBonus 1.07`: công lực đã đầy mà chưa qua bình cảnh thì thêm ~7%. Áp dụng trong `statsOf` (`u.sub`, `u.full`; đối thủ không khai báo coi như trung kỳ).
- Đột phá tiểu cảnh giới (tự qua, dùng Tụ linh đan, hoặc thưởng mô phỏng "bình cảnh") hồi 1/3 máu, tâm lực và thể lực (đại cảnh giới hồi đầy); chỉ số tăng theo công thức trên.
- Bot 100 ván (tốt/sống sót/chết): giàu 52/0/15 (phần còn lại là kết cục phụ), thường 46/0/27, mồ côi 34/17/23.

### Vòng 29i — chạm giới hạn cảnh giới, thưởng mô phỏng
- `tham_ngo` bị chặn khi công pháp đã chạm giới hạn cảnh giới (phải tăng công lực / đột phá). Thưởng thuần thục bỏ qua công pháp đã chạm giới hạn, ghi bằng % và tầng như lúc lĩnh ngộ: "Thuần thục 【X】: 30% → 61% (+31%), tầng 1/4 → lĩnh ngộ lên tầng 2/4".
- Thưởng "phá bình cảnh nhỏ" từ mô phỏng phải trả giá một Tụ linh đan (`cost`), vì trong mô phỏng nhân vật có thể đã dùng đan; không đủ bạc thì không nhận được (`rep.claimErr`). Bot chỉ chọn khi còn dư ≥ 40 bạc.

### Vòng 30 — Cố gắng đột phá, thưởng mô phỏng theo cách đột phá, kỳ ngộ chỉ điểm
- **Bỏ tự đột phá** (khi đạt công lực / thiên tư đủ cao / 3% cơ duyên mỗi ngày). Đủ công lực thì dừng ở bình cảnh; hành động mới `dot_pha` ("Cố gắng đột phá", chọn 2/4/8 giờ): tỉ lệ `chanceBreak = (0.10 + 0.32·tư chất/100) × (đại cảnh giới ×0.55; tiểu cảnh giới ×(1 − 0.1·sub)) × giờ/4`, trần 92%. Có đan (Tụ linh đan cho tiểu cảnh giới; Phá cảnh đan / cơ duyên cho đại cảnh giới) thì chắc chắn. `doBreak(s, how, kind)` dùng chung.
- **Chú ý và thèm muốn:** `breakAttention`: đột phá làm `notice` tăng (tiểu 4, đại 10; nhân theo thể hiện: che giấu ×0.25, phô trương ×1.4–1.8); đột phá ≥2 lần trong 12 ngày thì thêm `covet` và `watch`.
- **Thưởng mô phỏng:** nếu nhân vật trong mô phỏng tự đột phá (kind 'self') thì thưởng `canh_gioi` nhận thẳng cảnh giới; nếu dùng đan / cơ duyên thì không có lựa chọn này. Thưởng công lực bị giới hạn tới sát bình cảnh. (Bỏ cơ chế quy đổi giá đan ở Vòng 29i.)
- **Kỳ ngộ chỉ điểm:** mỗi NPC biết công pháp (ngoài sơn trại) có một kỳ ngộ `day_<npc>`: thiện cảm ≥10 và đã gặp ≥1 lần thì chủ động chỉ điểm (tiến độ tự học +40%). Bot trung bình ~2.7 lần mỗi ván.
- Bot 100 ván (tốt/sống/chết): giàu 64/0/4, thường 47/0/31, mồ côi 47/3/20.

### Vòng 30b — Học võ tốn bạc, xin giảng pháp
- `hoc_vo`: học phí 10 + 4·cảnh giới bạc mỗi buổi; công lực mỗi buổi tính như luyện công (theo giờ) ×1.5 thay vì 12% ngưỡng cảnh giới (trước đây gấp ~10 lần luyện công và hoãn học càng lâu càng lợi).
- `hoc_thay` ("Xin người giảng pháp, chỉ điểm công pháp"): người thân (ruột thịt, thầy trò, vợ chồng, đạo lữ, kết nghĩa) và sư phụ giảng miễn phí nhưng hỏi quá 2 lần trong 7 ngày thì thiện cảm −3 mỗi lần thêm; người khác thì phải biếu 12 + 6·cảnh giới bạc (không mất thiện cảm; người tham lam nhận bạc thì quý bạn thêm +3). Không có công pháp đang tự học thì được giảng để tăng thuần thục công pháp trùng. Cố Thiết Chùy có thêm công pháp Phá Giáp Thương để giảng.

### Vòng 31 — địa điểm trong diễn biến, thuần thục khi chiến đấu, uy hiếp, giá đầu cơ, bảng cân bằng mới
- Nhật ký có địa điểm (`loc`); diễn biến mô phỏng và log từng lần mô phỏng hiện chip địa điểm (Chỗ ở, Chợ Đông…).
- Chiến đấu (`duel`) tăng thuần thục cho các võ kỹ đang trang bị: thắng +1+1.5·tỉ lệ sức mạnh đối thủ, thua/chạy +0.8·tỉ lệ (nhân hệ hợp/ hệ số tốc độ học); có dòng báo.
- Cảnh giới thể hiện (`shownRk` = cảnh giới thật + bậc thể hiện) mở thêm lựa chọn **uy hiếp** khi cao hơn đối thủ: kỳ ngộ xấu và côn đồ đòi bảo kê. Tỉ lệ `uyChance = 0.45 + 0.2·(shown − rk đối thủ − 1)`, 0 nếu bị lật tẩy. Bot dùng khi ≥60%.
- Đầu cơ: giá gốc gạo 10→7, dược 18→13, sắt 14→10; chú ý khi mua theo số đơn vị (từ 7 đơn vị, 1.2/đơn vị, tối đa 30) thay vì theo giá trị.
- Bảng cân bằng: Dễ (hào môn) Trung kỳ, khí vận 55, vốn 350; Vừa (thường) vốn 150, thụ động 45/tuần; Khó (mồ côi) tư chất 45–85, khí vận 55, tin Cái Bang ×1.15. Tích cốc đan 9→18; Tụ linh đan ×2 (24·1.5^cg), Phá cảnh đan ×2 (80·1.8^cg); làm thuê và xin ăn +30%.
- Bot 100 ván (tốt/sống sót/chết): Dễ 57/0/13, Vừa 49/0/26, Khó 27/15/43.

### Vòng 32 — khí thế đối thủ, túi đồ, đan theo cảnh giới, trò chuyện, lương, thông tin NPC, đột phá
- Trước khi chọn đánh: sự kiện có chiến đấu hiện "[Nhìn khí thế X: cảnh giới, yếu/ngang/mạnh hơn bạn]" (`foeBrief`); không hiện công pháp.
- Hoạt động mới nhất ở trên. Túi đồ (tab Nhân vật) + hành động `dung_dan` (hồi huyết, tích cốc đan, ở mọi nơi); tích cốc đan 18 bạc / 10 ngày, không còn tự dùng; có thể tắt tự dùng đan hồi huyết khi chiến đấu (`m.autoPot`).
- Đan đột phá đổi tên theo cảnh giới (`W.misc.pillTier`: Tụ khí tán … Thông huyền đan; Phá chướng đan … Phá hư đan; phẩm Ngũ → Nhất). Lên đại cảnh giới thì đan cũ hết tác dụng (`m.junkPills`).
- `noi_chuyen`: trò chuyện với người đang ở cùng địa điểm; kỳ ngộ tốt đã báo "có chuyện muốn nói" xảy ra ngay lúc gặp (`meetHook`, cả `gap_go`, `ghe_cho`).
- Lương/thu: tuần tra `(12+6·cg)·2`, đập sắt `(9+2·cg)·2`, lương ngày bổ khoái `(5+3·cg)·2` phát cuối ngày kèm dòng thông báo; việc mới theo cảnh giới: `ho_tong` (cg ≥ 2), `day_vo` (cg ≥ 3).
- NPC (`m.seen`): cảnh giới chỉ cập nhật khi tới nơi họ ở; công pháp và chỉ số chỉ khi giao thủ (`markFought`) hoặc dò la; thông báo công pháp mới của NPC chỉ khi hảo cảm ≥ 70 và tính cách cởi mở (`shareSkill`).
- Thưởng mô phỏng: nhận nhiều bước đột phá tự thân, tối đa một đại cảnh giới; giảm tu vi khi nhận nhiều đổi từ ×0.8 mỗi lần sang ×0.93 (tối thiểu 0.6). Đột phá có modal chiến lực / tâm lực / thể lực; tâm lực, thể lực sắp cạn (dưới 20%) có thông báo.
- So sánh chiến lược bot (STRAT): xem báo cáo trong phiên; công pháp bị giới hạn theo cảnh giới nên "học sâu công pháp" không thể đi trước cảnh giới.

### Vòng 32b — sửa lỗi hiệu chỉnh `powerRk`
- `powerRk` (cảnh giới tương đương theo sức mạnh thật) dùng hằng số cũ (10.58, cơ số 1.525) nên sau khi sức mạnh theo cảnh giới nhân ~2 mỗi bậc (Vòng 29h) nó bị thổi phồng (cảnh giới 1 ra 2–3, cảnh giới 5 ra 8). Ảnh hưởng: hệ số thu nhập theo sức mạnh, kết cục Anh hùng thủ thành / thách đấu / hắc đạo, quyết định của bot. Đã hiệu chỉnh lại: `floor(log2(sức mạnh / 12.7))`.
- Sau sửa, bot 100 ván (tốt/sống sót/chết): hào môn 58/2/10, thường 18/42/31, mồ côi 0/56/41. Các số cân bằng ở Vòng 31–32 từng bị thổi phồng "tốt" và cần cân lại.

### Vòng 33 — Tâm pháp
- `xinFa(m, mode)`: `T = clamp(0.8 + 0.95·S/ref, 0.7, 1.8)`, `S = Σ trọng số × sức công pháp (tầng × thuần thục) × tương tác sinh/khắc × (ô chính 1 / ô phụ 0.6 / bị động × sức chứa)`, `ref = sức chứa + 1.5`. Mode 'tinh' (tĩnh tọa, tham ngộ) không nhân độ hợp vũ khí của võ kỹ; mode 'vo' (luyện võ: học võ, tỉ thí, săn thú, tuần tra, học công pháp trại) có nhân độ hợp vũ khí và hệ số vũ khí đang dùng (1 + 0.5·atk vũ khí). Nguồn tu vi khác nhận √T.
- `gainPw(s, amt, raw, mode)`. Học võ bỏ hệ số ×1.5 cố định (tính như luyện công theo giờ rồi nhân tâm pháp luyện võ × vũ khí).
- Trọng số công pháp mạnh tăng: Liệt Hỏa / Hàn Băng / Kim Chung / Huyết Ma 1.5→2, Huyền Quy 1.5→2.5, Thanh Vân 2→3 (công pháp khởi đầu giữ 1) để dãn khoảng.
- Rèn công pháp nhanh hơn: tĩnh tọa tăng thuần thục ×2 (h/16 → h/8), tham ngộ 2.5 → 4. Thưởng mô phỏng thuần thục hiện "tâm pháp a → b"; không còn công pháp để rèn thì thưởng tu vi ×1.4.
- Thẻ "Tâm pháp" ở tab Nhân vật (ô ghi chú liệt kê từng công pháp đóng góp).
- Đo: T khởi đầu ≈ 0.88–0.97, đầy đủ công pháp ở cảnh giới 3 ≈ 1.7; hai hệ khắc nhau ≈ 1.23. Tĩnh tọa 16 giờ/ngày đầy một tiểu cảnh giới ≈ 8–9 ngày ở T ≈ 0.9.
- Đã sửa `powerRk` (Vòng 32b). Bot 100 ván (tốt/sống sót/chết) xem log chạy cuối.
- Sức mạnh NPC đầu map: lúc công thành người chơi đứng ở cảnh giới 1–3 (hào môn 3 sơ–hậu kỳ, thường 2, mồ côi 1) và thắng tay đôi trại chủ / huyện lệnh 0%.

### Vòng 33b — hạ cảnh giới NPC đầu map, tâm pháp rộng hơn
- Hạ 1 bậc: trại chủ, huyện lệnh Bát→Cửu phẩm (cảnh giới 5→4); nhị đầu, quân sư, bổ đầu, đô đầu, võ quán chủ, Giang Bát Cửu→Vô phẩm (4→3). Điều chỉnh theo: vũ khí NPC, `believedBoss` (cg 4, vũ khí 3), ngưỡng thách đấu / tập kích / hắc đạo / hết bài học (hạ 1), `evalSkills`.
- Tâm pháp: `T = clamp(0.8 + 1.2·S/ref, 0.7, 2.6)`, tương tác sinh/khắc khuếch đại ×1.8 trong `T`. Đo: công pháp đầy không cộng hưởng ≈ 2.0, cộng hưởng ≈ 2.34, khắc nhau ≈ 1.27. Luyện võ nhân vũ khí 1 + 0.8·atk (tối đa ≈ +48%).
- Thưởng tu vi mô phỏng nhân `T` (công pháp ổn thì nhận nhiều hơn); không còn công pháp để rèn thì thêm ×1.25.
- Đo tay đôi trước ngày công thành: hào môn thắng trại chủ 14% (4/34 ván ≥ 50%), huyện lệnh 7%, nhị đầu/quân sư/bổ đầu ~80%; thường và mồ côi ≈ 0–8%.
- Bot 100 ván (tốt/sống sót/chết): hào môn 64/0/10, thường 20/24/32, mồ côi 0/49/42.

### Vòng 34 — công pháp liên tục theo % lĩnh ngộ, tâm pháp ×0.5–10
- Bỏ mốc cứng theo cảnh giới: `skillPower` tăng LIÊN TỤC theo % thuần thục (`0.35 + 0.65·%`), không dùng tầng; `lvCap = skMax` (không còn chạm giới hạn cảnh giới); tầng chỉ là nhãn (mỗi tầng = 100/số tầng %). NPC cảnh giới cao lĩnh ngộ sâu hơn (`55 + 12·cg`).
- Tâm pháp `W.xinFa {min 0.5, span 5.5, max 10}`: khởi đầu ≈ 1–1.8, công pháp đầy không cộng hưởng ≈ 6, cộng hưởng ≈ 7.5, khắc nhau ≈ 2.6. Rèn công pháp chậm lại: tĩnh tọa +h/16 (trước h/8), tham ngộ 2·ef (trước 4).
- Bot 100 ván (tốt/sống sót/chết): hào môn 87/0/5, thường 54/3/17, mồ côi 9/27/46; hào môn đứng ở cảnh giới ≈ 3.7 lúc công thành, thắng tay đôi trại chủ 54%, huyện lệnh 47%. Tốc độ lên cảnh giới nhanh, cần cân lại ngưỡng tu vi / nhịp.

### Vòng 34b — trần công pháp theo cảnh giới gốc, công pháp mạnh lên, thu nhập
- Trả lại **trần theo cảnh giới**, kiểu mới: mỗi công pháp có cảnh giới gốc `g` (`W.skills[id].g`: khởi đầu 1–2, trung 3, cao 4). Tầng t chỉ đạt khi cảnh giới ≥ g + t − 1 (`capTier`); trần độ thuần thục = 100·trần tầng / số tầng (`maxMas`). `tham_ngo` lại báo chạm giới hạn cảnh giới.
- Sức mạnh công pháp theo cảnh giới hiệu dụng `e = g − 1 + Σ d^i` (d = `tierDecay` 0.8, các tầng sau kém dần): `skillScale × 0.6 × 1.3^(e − 1)`. Công pháp gốc cửu phẩm đạt tầng 2 yếu hơn công pháp gốc bát phẩm tầng 1 khoảng 5% (đo: 3.25 so với 3.43). Tăng liên tục theo % lĩnh ngộ, không chia mốc.
- Hiệu chỉnh `skillScale = 2.0`: bộ công pháp đủ ô, thuần thục tới trần: ≈ ×2.0–2.8 so với không công pháp cùng cảnh giới (bộ khởi đầu ≈ 2.4 ở cảnh giới 3; bộ cao cấp 3–4×). Một bậc cảnh giới ≈ ×2, nên đủ công pháp có thể vượt cấp.
- Tâm pháp tính theo mức lấp đầy trần cảnh giới hiện tại. Luyện võ tăng thuần thục đều cho mọi công pháp nhưng dàn trải (tổng 2.4 điểm chia đều); công pháp dễ thành thục hơn một chút (tĩnh tọa h/12, tham ngộ 2.5, chiến đấu ×1.2).
- Thu nhập theo sức mạnh thật liên tục: `1 + 0.35·clamp(log2(sức mạnh/12.7) − 1, 0, 5)`; đủ công pháp làm việc nhận nhiều hơn khoảng 18–22%.
- Bot 100 ván (tốt/sống sót/chết): hào môn 91/0/8, thường 50/0/37, mồ côi 29/8/43. Hào môn thắng tay đôi trại chủ ≈ 79%, huyện lệnh ≈ 52%.

### Vòng 35 — chú ý theo từng NPC
- `n.att` (0–100) cho mỗi NPC. Đột phá cảnh giới: đại +18, tiểu +7 (`attend`); công pháp lên tầng +2.2 mỗi tầng (nhẹ); thể hiện thực lực lộ liễu mỗi ngày +0.35·bậc. Hệ số: người ở gần ×1, người quen ×0.7, người lạ ×0.4, sơn trại ×0.15; tính cách tinh ý / hay ghét / tham / hiếu thắng nhân 1.2–1.5; che giấu ×0.3, phô trương ×1.3–1.6; tăng tiến dồn dập trong 12 ngày nhân thêm (×1.35 mỗi bước trước, tối đa ×2.4).
- Phai dần mỗi ngày: `0.9 × độ dai / (1 + att/25)`: càng cao càng phai chậm; độ dai theo tính cách (hay ghét 0.5, tinh mắt 0.55, tham 0.6, hiếu thắng 0.6, nóng nảy 1.6, dễ nghi 1.5…).
- Hệ quả: người hiếu thắng có `att ≥ 40` thì thách đấu; người tham lam có `att ≥ 45` thì chặn đòi chia (`covetEvent`). Thanh "bị để ý" chung vẫn còn nhưng chỉ là tín hiệu phụ. Thẻ NPC hiện "Chú ý đến bạn" khi đã biết họ.
- Đo: đột phá đại ở thế che giấu → chú ý đỉnh 3; bình thường ≈ 14; phô trương ≈ 30; đột phá tiểu cảnh giới mỗi 3 ngày → 100, mỗi 6 ngày → 46, mỗi 10 ngày → 21.

### Vòng 36 — bỏ "ẩn mình / phô trương", thay bằng "Phát lực"
- Lý do: ẩn mình / phô trương giả cảnh giới nên phi logic (hôm qua phô trương mạnh, hôm nay dè dặt mà không ai ý kiến). Thay bằng **Phát lực** (`m.show` 0–2: Bình thường / Phát lực / Uy áp): chỉ là mức độ "hổ báo", **không giả cảnh giới**, không còn bị lật tẩy (`expose` bỏ), không giới hạn đổi mỗi ngày.
- Tác dụng: nể sợ người yếu hơn hoặc ngang (`menace` +10/+20), côn đồ lùi bước, thu nhập +7%/bậc, thêm lựa chọn uy hiếp (`uyChance = 0.4 + 0.2·(cg − cg đối thủ − 1) + 0.14·bậc`, dọa được cả người cùng cảnh giới khi phát lực); đổi lại chú ý của từng NPC tăng (`attend`: ×1.3 / ×1.6) và kẻ hiếu thắng, tham lam dễ tìm đến. Thách đấu và thua khi đang phát lực: mất mặt (hảo cảm −5), không còn lật tẩy.
- Mất "ẩn mình khi điều tra" nên sát thủ của sư gia giờ theo chú ý của sư gia: mỗi lần lẻn dò hồ sơ +9 (nhân 1.6 mỗi lần dồn dập trong 4 ngày); `att ≥ 32` và đã có ≥ 2 bằng chứng thì cử người; giãn nhịp điều tra thì an toàn. Bot giãn ≥ 4 ngày giữa các lần.
- `believedBoss` của bot mặc định coi trại chủ có 2 công pháp (trước đây bot quá tự tin khi chưa biết, thách đấu rồi chết).
- Khất cái bù lại: tin Cái Bang ×1.4, khí vận 60.
- Bot 100 ván (tốt/sống sót/lép vế/chết): hào môn 79/0/16/2, thường 56/0/7/19, mồ côi 28/2/13/53.

### Vòng 36b — sửa thưởng thuần thục từ mô phỏng, lĩnh ngộ nhanh hơn
- Lỗi: thưởng thuần thục chỉ lấy 60% phần đạt được trong mô phỏng (đạt tầng 1 / 25% trong mô phỏng nhưng thưởng 18% → 22%, vẫn tầng 0) và lúc nhận còn bỏ qua trần cảnh giới. Nay nhận đủ phần mô phỏng đạt được, tối đa tới trần cảnh giới (`maxMas`).
- Lĩnh ngộ nhanh hơn: tĩnh tọa +h/7 (trước h/12), tham ngộ 4.5 (trước 2.5), luyện võ dàn trải 3.6 (trước 2.4).
- Thưởng công lực từ mô phỏng vẫn giới hạn tới sát bình cảnh (còn 15 điểm nếu đang 39/54); muốn vượt bình cảnh phải đột phá bằng năng lực trong mô phỏng (thưởng cảnh giới).

### Vòng 37 — thu nhập theo bộ chỉ số riêng của từng việc
- `JOBS`: mỗi việc scale theo bộ chỉ số riêng so với người cùng cảnh giới "tay không": bốc vác (`lam_thue`) Công 0.5 + Phòng ngự 0.45; đập sắt Công + Tư chất; tuần tra Công + Phòng ngự + Phong thái; săn thú Công + Nhanh nhẹn; hộ tống Phòng ngự + Công + Phong thái; dạy võ Tư chất + Phong thái + Tâm pháp; buôn hàng Mị lực + Tư chất; xin ăn Mị lực + Nhanh nhẹn. Luôn nhân thêm Khí vận (0.8–1.2) cùng cú tung xúc xắc `goodU` vốn đã nghiêng theo khí vận.
- Chỉ số mới: Nhanh nhẹn (`spd`), Mị lực (`charmOf`), Phong thái (cảnh giới + phát lực + mị lực), Tư chất, Tâm pháp; Công / Phòng ngự / Sinh lực / Nhanh nhẹn bị nén `1 + 0.85·log2(x)` để không phình. `gm(s, g, job)`, `jobMul`, `jobRatios`; nút việc có gợi ý "Thu nhập theo … hiện ×k"; thẻ "Kiếm sống" ở tab Nhân vật.
- Đo: cảnh giới 3, bốc vác tay không ×1.77, đủ công pháp ×4.13; buôn hàng và xin ăn ít phụ thuộc công pháp (theo mị lực, tư chất).


## Vòng 38: Xã hội NPC (tính cách chủ đạo, quan hệ giữa NPC, rương đồ, hộp tương tác, NPC tìm đến)

Bản trước vòng này ở `backup/ban-truoc-xa-hoi-npc/`. Toàn bộ code mới nằm trong khối "XÃ HỘI NPC" của `game/engine.js` (ngay trước `doAction`) và khối `npcExtra` / `traitRel` / `facRel` / `itemDefs` trong `game/data.js`.

### Dữ liệu
- **Tính cách chủ đạo** (`core`): mỗi NPC có 1 tính cách chủ đạo (trọng số 1.0), các tính cách còn lại là phụ (0.45) khi tính tương tác giữa NPC với nhau (`trW`, `trSum`). Các hiệu ứng cũ với người chơi (`hasT`) giữ nguyên.
- **Hợp / khắc**: `W.traitRel` (giữa hai tính cách) và `W.facRel` (giữa hai thế lực, cùng thế lực mặc định +0.5). `traitCompat`, `facCompat` trong engine.
- **Quan hệ từng cặp NPC** (`s.soc.b['a>b'] = {a: hảo cảm, h: thù hận}`): khởi tạo từ thế lực + tính cách + `W.rels` (loại `thu` thành thù hận, còn lại thành hảo cảm) + `hates`. Tạo lười khi cần, thù hận phai 0.6 mỗi ngày.
- **Hồ sơ riêng** (`W.npcExtra[id]`): `core`, `likes`, `dislikes`, `secret`, `need` (nhu cầu), `chest` (rương: bạc + vật phẩm), `vital` (người quan trọng của cốt truyện, không chết vì NPC khác; cũng gồm các NPC có trong `ENC`).
- **Vật phẩm** (`W.itemDefs`): rượu, trà, dược liệu, sách, ngọc bội, bánh, đao nhỏ. Người chơi có `m.items`; NPC có `n.chest = {gold, items}`.
- **Chỉ số mới cho NPC**: `trust` (tin tưởng), `fear` (sợ bạn), `mem` (trí nhớ vài sự kiện gần nhất). **Cho người chơi**: `rep` (tiếng tăm chung), `fame[thế lực]` (danh tiếng theo thế lực, trôi vào thiện cảm 0.01 mỗi ngày), `secrets`, `needKnown`, `pref` (sở thích đã thấy), `chestSeen`.

### NPC tự gây chuyện với nhau (`socTick`, mỗi ngày)
NPC cùng chỗ theo buổi (`W.routes`) gặp nhau (30% mỗi cặp mỗi buổi): hợp thì tăng hảo cảm, khắc thì tăng thù hận. Thù hận cao cộng tính cách hợp thì ra tay (`socAct`, ngưỡng và xác suất ghi ngay trong hàm):
- **Ám sát** (`actPlot` → 2 ngày sau `strikeResolve`): tà ác / âm hiểm, thù ≥ 68, mục tiêu không `vital`. Có thể bị báo trước (xem dưới).
- **Thách đấu** (nóng nảy / hiếu thắng / khinh người), **hãm hại** (lan lời xấu, giảm hảo cảm người khác dành cho mục tiêu), **trộm rương** (tham / cơ hội), **giúp đỡ** (tặng đồ / bạc), **tỉ thí thân thiện**, **kết nghĩa** giữa NPC, **hòa giải**, **tranh chấp** (nhờ người chơi phân xử).
- Người chết (`npcDie`): kẻ giết lấy 60% rương; người thân tăng thù hận với kẻ giết (theo hệ số `revenge` của `relTypes`). Vụ việc ghi vào `s.soc.hist`; người chơi biết khi chứng kiến, được người thân kể, nghe ngóng ở Túy Tiên Lâu, hoặc NPC kể lại.
- Dùng bộ ngẫu nhiên băm (`hr`) không dùng chung `s.rng`, nên mô phỏng và thực tại khớp nhau khi trạng thái giống nhau.

### NPC tìm đến người chơi (`visitTick`, tối đa 1 lần mỗi ngày, mỗi NPC cách nhau 4 ngày)
Xác suất theo hảo cảm, mị lực của bạn, danh tiếng thế lực, tính cách: **trò chuyện** (kể tin đồn, tin tưởng thì kể bí mật), **biếu quà**, **báo tin**, **nhờ vả** (cần bạc / vật phẩm, giúp thì có bí mật), **tỉ thí**, **rủ uống rượu**, **đe dọa đòi tiền** (kẻ ác ghét bạn, không sợ bạn).

### Sự kiện có người chơi tham gia (`s.pending` kiểu `witness` / `visit`)
Báo trước ám sát (báo nạn nhân, báo bổ đầu, giúp kẻ ám sát, mặc kệ), mất trộm (dò la hộ), tranh chấp (bênh bên nào, hòa giải), cùng các lời nhờ vả ở trên. `choose` đã có lựa chọn mặc định cho bot.

### Hộp tương tác (giao diện)
Thẻ **Người ở đây** (tab Hôm nay) và nút **Tương tác** (tab Quan hệ, ô "Tìm một người khác") mở hộp: thanh hảo cảm / tin tưởng / sợ, trí nhớ, nhu cầu, bí mật, sở thích đã thấy, ai thân / thù với họ, **rương đồ** (xem đầy đủ khi hảo cảm ≥ 60 và tin tưởng ≥ 40, hoặc ngay sau khi trộm; thân vừa thì chỉ biết giàu nghèo). Các hành động: nói chuyện phiếm, tặng quà (vật phẩm / bạc), tỉ thí, kết giao, kết nghĩa, kết bái (bái sư), giúp việc riêng, xin giảng pháp, bán tin, điều tra, dò bí mật và nhu cầu, xin đồ, trộm cắp, tấn công. Các hành động NPC cũ (`npcArg`) được gom vào hộp, không còn nằm trong "Việc ở đây". Hành động mới: `tt_phiem`, `tt_tang`, `tt_titthi`, `tt_xin`, `tt_trom`, `tt_bimat`, `tt_tancong` (tự đi tới chỗ NPC, tốn thời gian).

### Núm vặn
`W.traitRel`, `W.facRel`, `W.npcExtra`, `W.itemDefs`, `W.traitLike`; ngưỡng và xác suất trong `socAct`; trọng số trong `visitTick`; `chestAccess` (điều kiện xem rương); công thức thành công trong `tt_trom` và `tt_xin`.

### Số đo
Bot lộ trình 100 ván: Hào môn Tốt 81 / Chết 5, Thường 55 / 23, Mồ côi 38 / 44 (trước vòng này: 88 / 1, 55 / 19, 31 / 46), nằm trong sai số.
Một ván chạy tay 30 ngày sinh khoảng 2–3 vụ hãm hại, 3 trộm, 3 tỉ thí, 3–4 giúp đỡ, 0,2–0,4 ám sát; Triệu Vạn Kim (không phải `vital`) chết khoảng 13–38% số ván.

### Việc còn mở
- Giao diện mới chỉ chạy thử một lượt qua trình duyệt tích hợp (mở hộp, các hành động chạy không lỗi); chưa thử hết các cửa sổ sự kiện tìm đến.
- Cặp vợ chồng NPC, báo thù chủ động giữa NPC ngoài ám sát, chuỗi mục tiêu nhiều bước (ý 6 trong đề xuất), tin xã hội chưa vào mô phỏng "Sổ thiên cơ".


## Vòng 39: NPC buôn bán, nha môn bắt NPC, thông tin không công khai, kho giấu bí mật

- **NPC dịch vụ** (`svc: true`, kèm `shop: { sell: {món: số lượng mỗi ngày}, buy }` trong `W.npcs` + `W.routes`): chỉ tương tác với người chơi (mua bán), không tham gia ân oán giữa các NPC, không tự tìm đến. Có sẵn 4 người mẫu: Ông Tạ (tạp hóa), Bà Sáu (rượu), Lão Phương (thuốc nam), Cô Lan (ngọc). Muốn thêm người thì chép đúng mẫu đó. Hành động `tt_mua`, hàng tái nạp mỗi ngày. Nhóm boss (thế lực `trai`) vẫn như cũ, không dính xã hội NPC.
- **Nha môn xử NPC** (`policeCheck`): trộm, thách đấu, ám sát, giết người bị phát hiện thì bị bắt giam (2 / 2 / 5 / 8 ngày) và phạt phần bạc trong rương. Người bị giam xuất hiện ở nha môn, không đi lại, không tìm đến bạn. Khả năng bị phát hiện tăng khi trật tự thành cao, nơi đông người, còn bổ đầu. Huyện lệnh, sư gia, bổ đầu, đô đầu không bị bắt. Báo bổ đầu về một âm mưu ám sát thì kẻ chủ mưu bị giữ vài ngày. Tỉ lệ ra tay và gây chết người đã hạ xuống. Người chơi trộm bị bắt quả tang hoặc tấn công NPC cũng có thể bị quan binh phạt (`playerCrime`).
- **Thông tin không công khai:**
  - Người chơi: mức hiểu biết về NPC (`knowLv`): 0 xa lạ, 1 biết thế lực và thân phận, 2 biết tính cách chủ đạo và mục tiêu, 3 biết cả tính cách phụ và ai thân / thù với họ. Mở theo hảo cảm, tin tưởng, quan hệ, hoặc điều tra. Lực chiến và công pháp vẫn chỉ biết qua giao thủ hoặc dò la như cũ.
  - NPC với nhau: mỗi cặp có độ quen (`f`). Ban đầu chỉ biết nhau qua quan hệ định sẵn và đồng nghiệp; hợp / khắc theo thế lực và tính cách chỉ phát huy dần khi gặp nhau nhiều; chưa đủ quen thì không ra tay với nhau.
- **Kho giấu bí mật** (`stashTick`, `tim_kho`, `W.stashSpots`): ban đêm có NPC tham lam / cơ hội / tà ác (hoặc người Thanh Long Hội) chôn một phần rương ở điểm ngoài bản đồ (miếu đổ, gốc cây cổ, hốc đá cửa mỏ), đôi khi kèm vật phẩm hoặc trang bí tịch; vài ngày sau chủ nhân quay lại lấy. Ở thực tại không có dấu hiệu gì. Chỉ khi chạy mô phỏng, diễn biến ghi "Đêm ngày N, một gia nhân họ Triệu lén chôn một bọc bạc ở...", tin vào Sổ thiên cơ (khóa `stash_...`), và thẻ "Điểm bí mật ở đây" (tab Hôm nay) mới xuất hiện khi bạn đứng ở nơi đó. Đào trước khi chủ nhân tới thì lấy được; chủ có thể nghi ngờ và ghi hận. Mô phỏng và thực tại khớp 60/60 lần thử.
- **Mô phỏng có nặng không:** chạy một lần mô phỏng 30 ngày mất khoảng 12 ms (trước vòng 38: khoảng 5 ms), không đáng kể. Trạng thái xã hội làm bản sao mô phỏng lớn hơn khoảng ba lần nhưng vẫn nhỏ.


## Vòng 40: Tối ưu lõi (điểm 1–5)

Bản trước vòng này nằm ở `backup/ban-truoc-xa-hoi-npc/` (trước vòng 38). Công cụ đo: `node tools/lo-trinh.js 100 <xuất_thân>` (bot đã học việc chuẩn bị thủ thành; biến môi trường `ASSAULT='{"dBase":..}'`, `PACE`, `PREP` để thử núm vặn).

### Chẩn đoán trước khi sửa (bot 100 ván)
- Người sống tới ngày công thành gần như luôn thắng: sức chiến thực tế của Hào môn ≈ cảnh giới 5–6 so với trại chủ Cửu phẩm; Hào môn thắng trại chủ tay đôi 96%.
- Thủ thành thì thành không bao giờ mất: tỉ số lực sơn tặc / quan quân khi có người chơi ≈ 0.5–0.6, nên kết cục "anh hùng thủ thành" gần như tự động. Làm chậm tu vi (`pace.pw` 1.0 → 0.5) gần như không đổi kết quả vì sức mạnh đến từ công pháp và vũ khí.
- Chỉ ngày công thành quyết định kết cục; việc hằng ngày và quan hệ NPC không ảnh hưởng.

### Điểm 1: phân hóa việc làm
- **Thành phòng** (`s.city.def`: binh khí, quân lương, y dược, dân binh, mỗi mặt 0–100): mỗi việc góp vào một mặt, nên việc nào cũng có "đầu ra riêng" ngoài bạc: đập sắt và đào mỏ → binh khí; săn thú, hộ tống, buôn hàng, làm thuê → quân lương; phụ việc y quán → y dược; dạy võ, tuần tra, học võ, tỉ thí → dân binh. Việc thất bại thì không góp. Bảng `PREP` trong engine.js.
- **Quyên góp** ở huyện nha (`quyen_gop`): đổi bạc lấy +5 một mặt, bạc có chỗ tiêu.
- **Chán việc**: làm lặp lại cùng một việc liên tiếp thì thu nhập giảm dần tới −40% (`jobFatigue`), đổi việc là hết.
- Nút việc hiện "Góp thành phòng: …" trong ghi chú.

### Điểm 2: nối việc hằng ngày và NPC vào ngày công thành
- `forceScores`: sức quan quân = quan chức + đồng minh, nhân hệ số quân đội `W.assault.dBase`, độ nhiễu, và `prepMul` (thành phòng đầy tối đa ×(1 + `prepW`)). Người chơi thủ thành thêm `mainPower × pW × prepMul`.
- **Đồng minh sát cánh** (`allyList`): Lôi Chấn Sơn, Hồ Tam, Lôi Tiểu Hổ, Mã Trấn Viễn, Cửu Chỉ Cái, Cố Thiết Chùy, Bạch Hồi Xuân đứng về phía thành nếu hảo cảm với bạn ≥ 30 (Lôi Chấn Sơn, Hồ Tam luôn có một phần). NPC chết hoặc bị giam thì không tham chiến. Nhờ vậy tặng quà, giúp việc, kết giao, bảo vệ họ khỏi ám sát đều có tác dụng thật.
- Kết cục "anh hùng thủ thành" cần đánh bại hẳn sơn tặc (hoặc sức mạnh rất cao), giữ thành sát nút chỉ là "bình dị".
- Tab Thế giới có thẻ **Thành phòng**: bốn thanh, tổng, và những người biết chắc sẽ sát cánh.

### Điểm 3: cái giá của mô phỏng (`W.simFx`)
- Mô phỏng dồn dập trong 4 ngày càng đắt (+30% mỗi lần gần đây).
- Mỗi lần còn trừ **Khí vận thật** (2 + 5 × độ sâu / tối đa) và 20% tâm lực. Khí vận thấp làm thu nhập, may rủi và an toàn xấu đi.
- Bot tính cả Khí vận vào quyết định mô phỏng.

### Điểm 4: cân bằng ba độ khó
- Thêm `assaultD` trong `W.origins` (Dễ 1.0, Vừa 1.0, Khó 1.25) để chỉnh độ khó của ngày công thành theo xuất thân.
- Tin tự đến của khất cái tăng từ 0.15 lên 0.22 mỗi ngày (mồ côi chết nhiều nhất do mối nguy mà không biết trước).

### Điểm 5: nhịp cảnh giới / công thành thành bài kiểm tra
- Không đổi `pace.pw` (không hiệu quả). Thay vào đó: quan quân yếu hơn (`dBase` 0.98 → 0.6 so với 1.25 cũ), sức người chơi khi thủ thành giảm còn 35% (`pW`), nên thành tự không giữ được; người chơi phải chuẩn bị. Thời gian đầu tư cho thành phòng và mô phỏng làm cảnh giới lúc công thành giảm tự nhiên (Hào môn 4.0 → 3.0).

### Số đo cuối (bot 100 ván, lộ trình có chuẩn bị)
| Xuất thân | Tốt | Chết | Thành phá | Cảnh giới TB |
|---|---|---|---|---|
| Hào môn (Dễ) | 69% | 9% | 1% | 3.0 |
| Thường (Vừa) | 45% | 33% | 7% | 2.9 |
| Mồ côi (Khó) | 13% | 45% | 8% | 1.7 |

Chuẩn bị thành phòng giảm tỉ lệ thành phá của người Thường từ khoảng 25% xuống 12% (so sánh `PREP=0` và `PREP=60`).

### Việc còn mở
- Bot chơi kém hơn người thật; "Tốt" của Mồ côi (13%) thấp vì bot chưa tối ưu. Cần người chơi thật thử.
- Các kết cục lép vế do huyện lệnh thông đồng (khoảng 14–21%) vẫn phụ thuộc việc điều tra và vạch tội đủ 3 bằng chứng.
- Chưa có sự kiện xấu lấy thành phòng làm cái giá (ví dụ cướp lương, đốt kho).


## Vòng 41: Đạo tâm, lưu / nghịch chuyển

### Đạo tâm (người chơi và NPC, 0–100; `W.daoFx`)
- **Thay Khí vận làm cái giá của mô phỏng.** Mỗi lần mô phỏng trừ đạo tâm (4 + 8 × độ sâu / tối đa) và 20% tâm lực; Khí vận thật không còn bị trừ. Mô phỏng dồn dập vẫn đắt dần bằng bạc.
- **Hồi khá nhanh:** mỗi ngày hồi 2 + 10% khoảng cách tới mức gốc (70, đổi theo xuất thân qua `origins.X.dao`); điều tức +7. Đạo tâm tụt 12 thì khoảng 4 ngày là về lại mức gốc. Trên mức gốc thì giảm nhẹ 0.7 mỗi ngày.
- **Giảm khi:** thua trận (−7, tỉ thí thân thiện chỉ 30% mức đó), nuốt giận khi bị châm chọc, đáp trả vụng, mô phỏng, nghịch chuyển. **Tăng khi:** thắng trận (+1 đến +4 tùy mạnh yếu), đáp trả sắc sảo, điều tức, nghỉ ngơi qua ngày.
- **Ảnh hưởng người chơi:** tốc độ tu vi và thuần thục (×0.7 đến ×1.05), tỉ lệ đột phá (tới −20%), tỉ lệ dọa lui (±0.3% mỗi điểm lệch), dưới 25 thì mỗi ngày có 25% tâm thần bất ổn (tâm lực −12). Không bao giờ chết vì đạo tâm.
- **NPC có đạo tâm riêng** (mức gốc theo tính cách: hiếu thắng, ái kỷ, khinh người cao; nhút nhát thấp): thua trận, bị bắt giam (−12), ám sát bất thành (−12), bị hãm hại, bị chế giễu thì giảm. Dưới 35 thì không gây hấn, không thách đấu, không đe dọa bạn; dưới 30 không thách đấu người chơi; đồng minh thủ thành yếu đi theo đạo tâm.
- **Chế giễu, nhục mạ:** hành động mới trong hộp tương tác (`tt_che`): làm NPC ngã lòng nhưng giảm thiện cảm, dễ bị đánh trả, mang tiếng xấu nếu họ là người ngay. NPC tự chế giễu nhau (`che`) khi khinh người / hay thù vặt. NPC kiêu ngạo ghét bạn tìm đến châm chọc: nuốt giận, đáp trả, hoặc nhận thách đấu.
- Thanh **Đạo tâm** ở thanh trên; hộp tương tác hiện đạo tâm NPC khi hiểu họ đủ (mức 2 trở lên).

### Lưu / nghịch chuyển (thay hệ thống lưu cũ)
- **Vấn đề cũ:** tự lưu trước MỌI thao tác (5 điểm) + 5 điểm lưu tay, nút tải nằm sâu trong tab Nhật ký, nên mô phỏng xong tải lại là miễn phí (nhìn thiên cơ rồi hoàn tác cả bạc lẫn cái giá).
- **Mới:** mỗi ngày **một** điểm lưu, tự động lúc sang ngày mới và sau mỗi lần mô phỏng (ghi đè điểm của ngày đó); giữ 4 ngày gần nhất. Không còn lưu tay. Không còn lưu trước mỗi thao tác; trang vẫn tự giữ tiến độ khi tải lại trình duyệt.
- **Nút ↶ Nghịch chuyển** ở thanh trên (và ở màn hình kết thúc). Về một điểm lưu tốn **một lượt** (Dễ 4, Vừa 3, Khó 2, `origins.X.rewinds`) và **đạo tâm −(10 + 4 × số lần đã dùng)**; số lượt và cái giá được giữ qua lần tải. Làm lại y như cũ thì kết quả may rủi cũng y như cũ (bộ ngẫu nhiên nằm trong trạng thái lưu).
- Vì điểm lưu của ngày bị ghi đè sau mô phỏng, không thể quay về trước lần mô phỏng trong cùng ngày; muốn hoàn tác phải về ngày trước và trả giá.
- Chưa làm: chế độ "sắt đá" tùy chọn (0 lượt), chặn đổi trạng thái lưu trong localStorage.


## Vòng 42: Chỉnh theo phản hồi (giá mô phỏng, tâm lực / thể lực, giao diện, tin thị trường)

- **Giá mô phỏng** chỉ tăng theo đại cảnh giới; bỏ phần tăng theo tần suất dùng (`simFx.escal`). Chưa bao giờ tăng theo tiểu cảnh giới.
- **Độ dài mô phỏng không còn chọn được:** luôn chạy tới tối đa (`maxDepth`), nhân vật tự chết vì khí vận và ác ý nếu đi quá sâu. Bỏ thanh trượt và tile "Tối đa". Hao đạo tâm tính theo mức tối đa.
- **Tâm lực / thể lực** (`W.vigor`): qua ngày chỉ hồi `wake` = 50% mức tối đa (không đầy, tính cộng dồn từ mức cuối ngày; đói / bệnh còn 70% của mức đó); mọi tiêu hao nhân `costMul` = 2.5; điều tức hồi nhân `restMul` = 1.3. Bot: khoảng 22% số ngày có lúc xuống dưới 30, nên cần điều tức xen kẽ.
- **Diễn biến mô phỏng:** gộp dòng giống nhau (bỏ qua số, kể cả bản tóm tắt theo ngày) thành một dòng "(lặp N lần, tới ngày X)". Dòng quan trọng (đột phá, lĩnh ngộ, chết, công thành, tin nắm được) không gộp.
- **Tin thị trường** chỉ ghi vào diễn biến và sổ thiên cơ vào đúng ngày đỉnh của biến động, không còn ghi ở ngày bắt đầu (ngày 16 báo chuyện ngày 28).
- **Giao diện:** bỏ thẻ "Gần đây" ở tab Hôm nay; gạch chữ nhỏ dưới tên việc chuyển thành ô ⓘ; lý do không làm được thành ô "!" cạnh nút; mô tả Phát lực gộp vào ô ⓘ của thẻ; tab Mô phỏng gộp bốn đoạn chữ nhỏ vào ô ⓘ cạnh nhãn.
- **Cân bằng** (bot 100 ván): chết Dễ 9% / Vừa 32% / Khó 43%. Tin tự đến của khất cái 0.26 mỗi ngày.


## Vòng 43: Truy đuổi dồn dập, tu vi nhanh gây chú ý

Vấn đề: người chơi chỉ gặp 1–2 mối nguy rời rạc rồi yên ổn cho tới ngày công thành; né được là hết.

- **Tu vi tăng nhanh gây chú ý** (`huntTick`, `SURGE_THR` = 7% ngưỡng cảnh giới mỗi ngày): tu vi nhích hơn mức đó thì mỗi ngày mọi người quanh bạn chú ý thêm (`attend`), và trung bình trượt `m.surge` góp vào độ nóng. Công pháp lên tầng không bị tính theo cách này, nên chuộng công pháp, tham ngộ sẽ ít bị để ý hơn tu luyện thô. Trung vị tu vi bot hiện khoảng 9% mỗi ngày, nên tu luyện hết công suất là bị để ý.
- **Độ nóng** (`heatOf`, 0–100): chú ý của 3 người ghét bạn nhất + tu vi tăng nhanh + của cải (trên 150 bạc) + bị để ý, bị dòm ngó, tham lam + dần theo ngày; có bổ đầu quý bạn thì giảm nhẹ. Độ nóng càng cao thì mỗi ngày càng dễ có đợt truy sát (`W.origins.X.huntMul`: Dễ 2.0, Vừa 0.6, Khó 0.4).
- **Kẻ đứng sau** (`pickSponsor`): NPC ghét bạn, có chú ý cao, tính cách hiểm độc / tham / hiếu thắng / khinh người, đạo tâm còn vững; sơn trại chỉ nhắm bạn khi bạn giết lâu la hay gây thù (`bandit.grudge`).
- **Năm kiểu đợt**: thích khách ban đêm (tà ác, âm hiểm), chặn đường thách đấu (hiếu thắng, nóng nảy; chính NPC đó ra tay), cướp bạc (tham), vu oan lên nha môn (phạt bạc, tiếng xấu), bỏ độc (mất máu, bệnh, tâm lực). Mỗi đợt báo trước một ngày (tin vào Sổ thiên cơ khi có mô phỏng, nên mô phỏng thấy được và có lựa chọn "đã biết trước").
- **Chuỗi dồn dập:** né được một đợt thì kẻ đứng sau đổi cách, thuê người mạnh hơn (cảnh giới lấy theo sức thật của bạn, +1 mỗi đợt, tối đa 4 đợt), quay lại sau 2–3 ngày, đạo tâm của hắn giảm dần mỗi lần thất bại. Chuỗi chỉ kết thúc khi bạn **hòa giải** (dâng bạc, chưa chắc), nhờ **bổ đầu** bắt hắn (khó nếu không biết hắn là ai; dễ hơn khi đã điều tra hắn hoặc hắn tự ra mặt), **đánh bại** hắn khi hắn ra mặt, hoặc hắn ngã lòng / bị giam.
- Lựa chọn của người chơi tùy kiểu đợt: đối đầu, dọa lui, bỏ chạy, hòa giải, báo bổ đầu, biện hộ, nộp phạt, giải độc, hoặc né nếu đã biết trước.
- **Số đo** (bot): khoảng 4.8 / 3.4 / 2.4 đợt mỗi ván (Dễ / Vừa / Khó), 50/60 ván Dễ có chuỗi từ 2 đợt trở lên. Chết 9% / 36–43% / 47%. Người chơi có tin từ mô phỏng thường né được, nên Dễ ít chết; người không biết trước (Vừa, Khó) chết nhiều hơn.


## Vòng 44: Ác ý tự sinh, chỉ điểm tự sinh, trộm bị bắt, đa đấu thử nghiệm

- **Bỏ kỳ ngộ theo từng nhân vật:** `ENC` giờ rỗng (bản cũ ở `backup/` và `/tmp` không còn). Hành vi ác và thiện đều sinh từ trạng thái, không có kịch bản riêng của một người.
- **Nghi ngờ và thèm muốn** (`susOf`, `covOf`, tính tại chỗ, cộng thêm `n.susX`, `n.covX`): nghi ngờ tăng theo bị dòm ngó, chú ý, tin đã bán, nhân với tính cách tinh tường / đa nghi / hiểm độc; thèm muốn tăng theo của cải, vật phẩm, tiếng đồn về cơ duyên, nhân với tham / cơ hội, `greed`, và giảm nếu người chơi mạnh hơn họ.
- **Chọn kẻ ra tay** (`pickSponsor`): trọng số = chú ý, nghi ngờ, thèm muốn, thù ghét, tính cách xấu, nhân tỉ số sức mạnh NPC / người chơi (`powerRatio`): kẻ mạnh hơn dám ra tay hơn. **Tám kiểu ra tay:** giết (thích khách, có thể nhiều tên ở đợt sau), cướp, rò xét bảo vật (`do_xet`), đòi bảo kê (`bao_ke`, nộp phí được yên bảy ngày), uy hiếp (`uy_hiep`), chặn đường thách đấu, vu oan, bỏ độc. Né báo trước giờ tốn nhiều hơn theo đợt và chỉ thoát khoảng 80% (giảm dần), và đợt 3 trở đi không còn né rẻ được.
- **Chỉ điểm tự sinh** (`guideVisit`): NPC đã quen biết, đạo tâm vững, tính cách rộng lượng hoặc đủ thân, mà cảnh giới cao hơn bạn từ 2 bậc (chỉ điểm vận khí, tăng công lực), hoặc có công pháp bạn học được, hoặc thuần thục hơn bạn trong công pháp bạn đang luyện (tăng thuần thục), thì chủ động tới chỉ điểm. **Báo tin** (`tipVisit`, `W.npcExtra.X.knows`): y sư, bổ đầu, bà lang, Thằng Chuột báo tin họ biết (thỏa thuận ngầm, ngày công thành, ôn dịch, mối nguy) khi đủ thân.
- **Trộm bị bắt quả tang:** người bị trộm chọn phản ứng theo tính cách và thế lực (`theftReaction`): **tha** (nhân từ, trọng nghĩa, hoặc yếu hơn), **công kích** (hiếu thắng, nóng nảy, mạnh hơn), **nén giận** (đa nghi, hiểm độc: ghi hận, quay lại sau bằng một chuỗi truy đuổi), **lăng mạ** (khinh người, hư vinh: đạo tâm người trộm tụt mạnh, mất tiếng). Áp dụng cho cả NPC trộm NPC.
- **Đa đấu thử nghiệm** (`teamFight`, `assistants`): hai bên nhiều người, mỗi đòn chỉ nhắm kẻ địch đầu tiên còn sống (lần lượt); công pháp có `aoe: {n, f}` (Liệt Hỏa Đao n=3 f=0.55, Hàn Băng Chưởng n=2 f=0.6, Đả Cẩu Bổng n=2 f=0.45, Thanh Vân Kiếm Quyết n=2 f=0.5) còn trúng thêm tối đa n−1 kẻ kế tiếp với sát thương ×f. **Trợ chiến:** người thân thiết ở cùng nơi tự cân nhắc theo tính cách (trọng nghĩa, nhân từ, hào phóng, thương gia đình dễ giúp; nhút nhát, đa nghi khó giúp). **Hô hoán:** cả người ít thân đứng gần cũng có thể tự nguyện nếu bản tính nghĩa hiệp (xác suất thấp hơn nhiều). Tối đa 3 người trợ chiến mỗi bên. Dùng ở: người chơi tấn công NPC (hộp thoại chọn nhờ người thân đang ở đó hay đi một mình; bên bị đánh cũng có thể được hô hoán giúp), thách đấu giữa NPC, các đợt chặn đường và thích khách (kẻ đứng sau có thể mang theo người, người thân của bạn ở gần có thể nghe động chạy ra).
- **Số đo (bot 100 ván):** chết Dễ 11% / Vừa 38% / Khó 48%. Hào môn khoảng 7 đợt truy sát mỗi ván; Vừa và Khó ít hơn (`huntMul`, `huntPad` theo xuất thân).
- **Chưa làm:** lập đội đi tấn công theo kế hoạch (hiện chỉ trợ chiến tại chỗ); trợ chiến cho người khác khi NPC khác bị tấn công mà người chơi đứng ngoài; chọn mục tiêu theo từng đòn (hiện luôn đánh người đầu tiên).


## Vòng 45: Chỉ số chiến đấu mới, nội công, cảnh giới thể hiện, thu liễm, nghi ngờ và lấp liếm

### Chỉ số chiến đấu (`statsOf`, `teamFight`, `W.combat`)
Tấn công, Phòng ngự, HP, **Nội công**, **Tốc độ**, **Chính xác**, **Sắc bén**, Xuyên giáp. Hút máu, độc, làm chậm không còn là chỉ số chính mà là hiệu ứng của công pháp.
- **Tốc độ** tính theo cặp: nhịp chung T = `tempoCap` × S / (S + `tempoK`) với S là trung bình tốc độ hai bên, nên hai bên cùng 100 nhanh hơn hai bên cùng 50 (có trần); nhịp mỗi bên = T × (tốc độ mình / S) giới hạn 0.4–2.5. Trong đa đấu thì tính theo cặp (người ra đòn, mục tiêu hiện tại).
- **Chính xác / Né tránh:** tỉ lệ trúng = chính xác / (chính xác + né tránh), giới hạn 0.1–0.97. Né tránh suy ra từ tốc độ (cùng mức, công pháp Du Long Bộ cộng thêm).
- **Sắc bén:** quy đổi từ `mod.crit` của công pháp thành tỉ lệ chí mạng; sát thương chí mạng cố định ×2 (`W.combat.critd`), để dành cho pháp bảo sau này.
- **Nội công:** pool theo cảnh giới và công pháp nội (Dưỡng Sinh, Huyền Quy, Kim Chung...), tự hồi 5% mỗi nhịp. Công pháp có `fx`: `on: 'atk'` (khi ra đòn tiêu nội công để tăng sát thương, xuyên giáp, gây suy yếu có tầng) hoặc `on: 'def'` (khi bị đánh tiêu nội công để giảm sát thương nhận). Mạnh dần theo lĩnh ngộ (hệ số 0.5 đến 1).
  - Phá Giáp Thương: +30% sát thương, +15% xuyên giáp, giảm phòng ngự địch mỗi tầng (tối đa 3).
  - Liệt Hỏa Đao: +30% sát thương, thiêu đốt có tầng. Hàn Băng Chưởng: giảm tốc độ địch tối đa 4 tầng. Đả Cẩu Bổng: làm chậm nhẹ. Thanh Vân Kiếm Quyết: +40% sát thương.
  - Kim Chung Tráo: khi bị đánh tiêu nội công giảm 40% sát thương. Huyền Quy Công: giảm 25%.
- **Debuff** có tầng và thời gian (`dur`), thiêu đốt tính theo % máu tối đa mỗi nhịp mỗi tầng.
- **Tâm lực / thể lực scale khi chiến đấu** (`combatStats`, chỉ người chơi): thể lực → công, thủ, tốc độ; tâm lực → nội công, chính xác, sắc bén. Đủ từ 60% thanh trở lên, cạn còn 75%.
- 1 đấu 1 và đa đấu dùng chung một bộ máy (`fight` gọi `teamFight`); ai ra đòn trước là ngẫu nhiên (cùng cấp thắng khoảng 47–50%).

### Lỗ hổng kết giao
Người quen nhiều (`n.met`) nhìn ra bạn tiến bộ: nghi ngờ và thèm muốn nhân theo độ quen. Khi bạn đột phá, người quen biết bạn (đã gặp 2 lần hoặc hảo cảm từ 25) tăng thèm muốn và nghi ngờ theo tính cách (`breakAttention`). `pickSponsor` không còn loại người có hảo cảm cao: kẻ ra tay nếu **ác ý (chú ý, nghi ngờ, thèm muốn, thù ghét, tính cách) trừ đi kiềm chế (hảo cảm và tin tưởng)** còn đủ lớn. Kết giao với người xấu mà không đến nơi đến chốn thì họ vẫn ra tay, và vì họ biết rõ bạn nên càng nguy hiểm.

### Cảnh giới thể hiện, thu liễm, lộ thực lực
- `m.shown` = cảnh giới người khác biết về bạn, **chỉ tăng, không giảm**. `perceivedBy` dùng nó (người tinh mắt cảnh giới gần bạn hoặc cao hơn bạn từ 3 bậc thì thấy thật; người đã giao thủ với bạn thì biết thật).
- Bốn mức: **Thu liễm** (-1), **Bình thường** (0), **Phát lực** (1), **Uy áp** (2).
- **Đột phá** chỉ gây động tĩnh chung nhỏ (thu liễm còn 25% mức đó); không cập nhật cảnh giới thể hiện, trừ khi đang phát lực.
- **Thực lực bị lộ** (`revealPower`) khi: chủ động phát lực, giao thủ lúc đang phát lực mà đối thủ còn sống, tin đồn từ người đã giao thủ (hay nói: cơ hội, hào phóng, hư vinh), tự khoe, thú thật. Lúc đó cảnh giới thể hiện cập nhật lên thật; lan truyền và chú ý tính theo độ lệch (cảnh giới bị che) và mức vượt trội (sức mạnh thật so với người cùng cảnh giới, do công pháp và vũ khí).
- **Tương tác thường ngày** chỉ dùng cảnh giới thể hiện: dọa lui (`uyChance`), nể sợ (`menace`). **Buff bạc từ sức mạnh** thu nhỏ: thu liễm 30%, bình thường 60%, phát lực 100% (mũ trên hệ số kiếm bạc). **Tiêu hao tâm lực và thể lực:** thu liễm ×0.8, phát lực ×1.1.

### Nghi ngờ và lấp liếm (`visit kind 'nghi'`)
Người có nghi ngờ đủ cao (`susOf` ≥ 38) tới dò hỏi. Ba cách đáp: **lấp liếm** (xác suất theo hảo cảm, mị lực, đạo tâm, tin tưởng, trừ tính tinh mắt / đa nghi; đúng thì giảm chú ý và nghi ngờ, sai thì tăng thêm), **thú thật** (họ biết thực lực thật; người tốt thì chúc mừng và quý bạn hơn, người tính xấu thì thèm muốn thêm), **khoe** (lộ ra ngoài, không rút lại). Nghi ngờ từ 60 trở lên mà người đó tính xấu thì họ phát động chuỗi ra tay.

### Số đo (bot 100 ván)
Chết Dễ 16–22% / Vừa 23–34% / Khó 48–49% (tùy mức thể hiện mặc định của bot). Cần cân lại `huntMul` sau khi người chơi thật thử.


## Vòng 46: Chỉnh theo phản hồi (mô phỏng gọn hơn, thời điểm biết tin, tự học có nguồn)

- **Gộp diễn biến mô phỏng theo từng ngày:** dòng giống nhau chỉ gộp trong cùng một ngày ("(lặp N lần trong ngày)"), không gộp xuyên ngày.
- **Bỏ dòng "Nắm được tin" và khối "Tin thu được"** ở tab Mô phỏng: tin tự vào Sổ thiên cơ. Diễn biến quan trọng (đột phá, lĩnh ngộ, chết, chôn / đào đồ, truy sát, bị lộ...) in đậm (`note.imp`).
- **Thời điểm biết tin:**
  - Tin chôn đồ (chôn ngày A, lấy ngày B): ghi vào diễn biến và sổ thiên cơ vào ngày B. Mô phỏng kết thúc trước ngày B thì bỏ dữ kiện ngày lấy, ghi vào ngày A (chỉ biết chỗ và ngày chôn).
  - Tin thị trường (bắt đầu ngày A, đỉnh ngày B): ghi vào ngày B. Mô phỏng kết thúc giữa A và B thì bỏ dữ kiện đỉnh và mức, ghi vào ngày A ("bắt đầu tăng / giảm mạnh từ ngày A, chưa rõ đỉnh"). Bot bỏ qua tin chưa rõ đỉnh.
- **Lựa chọn trong mô phỏng ghi rõ chuyện gì xảy ra và bạn chọn gì** (trước đây chỉ có kết quả như "Bạn từ chối Trương Đồ"). Lời từ chối khi bị nhờ vả nói rõ từ chối chuyện gì.
- **Tự học công pháp phải có nguồn:** đầu game ở Chỗ ở không còn danh sách công pháp để tự học. Chỉ tự học tiếp được công pháp đã có tiến độ (mua bí tịch ở chợ, được người chỉ điểm hoặc giảng, nhặt được trang bí tịch). "Xin giảng pháp" giờ tự chọn công pháp người đó dạy được, không cần chọn tự học trước.
- **Thưởng mô phỏng:** có thưởng đột phá thì bỏ thưởng tu vi cộng thêm.


## Vòng 47: Thể lực / tâm lực theo lực chiến, bớt tốn thể lực, túi vũ khí

- **Tối đa tỉ lệ thuận lực chiến:** `vigMax` = 100 × (sức mạnh trần của cảnh giới và tiểu cảnh giới hiện tại / của Có chút võ nghệ trung kỳ). Mỗi đại cảnh giới ×2, tiểu cảnh giới sơ / trung / hậu ×0.83 / 1 / 1.16 trong cảnh giới đó (Mồ côi ở Dân thường trung kỳ khoảng 50, hào môn lúc đầu 100). Mức tiêu hao tăng theo căn bậc hai tỉ lệ này (`VCS`, 0.85–3) để việc nặng vẫn tốn tương xứng.
- **Hiển thị Lực chiến** (căn bậc hai của máu × tấn công, đã tính công pháp và vũ khí) ở thanh trên và tab Nhân vật, kèm tooltip cho biết thể lực / tâm lực tối đa.
- **Bớt tốn thể lực:** tiêu hao thể lực nhân 1.1, tâm lực nhân 2.2 (trước chung 2.5); **tĩnh tọa luyện công không còn tốn thể lực**; **điều tức hồi nhanh hơn** (`restMul` 2.3) và làm được ở bất cứ đâu.
- **Bỏ "Dùng đan dược" khỏi danh sách "Việc ở đây"** (đã có trong Túi đồ).
- **Túi vũ khí:** `m.arms` giữ mỗi loại một món (kèm bậc). "Đúc thêm một loại vũ khí" ở lò rèn không còn mất vũ khí cũ; hành động `cam_vu_khi` đổi vũ khí tại chỗ (6 phút); Túi đồ liệt kê vũ khí, độ hợp với công pháp chính và nút Cầm. Rèn nâng cấp vẫn áp dụng cho món đang cầm.
- Bot: chết 23 / 24 / 47%.


## Vòng 48: Sửa công lực trong mô phỏng, thưởng cảnh giới

- **Lỗi công lực (đột phá quá nhanh):** các việc ngoài luyện công cho công lực theo "một phần ngưỡng cảnh giới mỗi lần" (tỉ thí ≈ 12.5%, tuần tra ≈ 8.3%, đi săn ≈ 7%, thỉnh giáo ≈ 6.7%), gấp 2–5 lần luyện công cùng số giờ. Mô phỏng "Theo võ quán và bổ đầu" (tuần tra liên tục) cho tới +349 công lực trong 17 ngày, lên 2 cảnh giới. Nay quy về theo số giờ (khoảng 1.2–1.5 lần luyện công cùng số giờ, giống học võ): tuần tra, tỉ thí, săn thú, thỉnh giáo, học công pháp trong trại. Cùng kế hoạch đó giờ cho trung bình +24, cao nhất +36.
- **Thưởng cảnh giới:** trước đây chỉ tính chuỗi đột phá "tự nhờ nỗ lực" từ đầu mô phỏng; chỉ cần bước đầu là cơ duyên hay dùng đan thì không có thưởng cảnh giới, chỉ còn thưởng tu vi. Nay đột phá nhờ **tự đột phá hoặc cơ duyên** thì nhận được thưởng cảnh giới (**1 bước mỗi lần nhận**, không tốn bạc; 3 bước làm bot hào môn tới cảnh giới 4.6), còn bước **dùng đan thì không có thưởng này** (đan chỉ là thuốc, không phải cảm ngộ). Bản trước của dòng này từng ghi "bước dùng đan thì bạn trả tiền đan": đã bỏ.
- Còn nhận được thưởng cảnh giới thì không có thưởng tu vi cộng thêm (đã làm ở Vòng 46).
- Bot 100 ván (nhiễu khoảng ±8%): chết 32 / 24 / 47%.


## Vòng 49: Đồ họa chân dung ghép chi tiết (không đổi engine; làm trong `tools/anh/`)

Phiên 2026-11-16. Chi tiết đầy đủ, danh sách script và việc ngày mai: `tools/anh/README.md`.

- **Hướng đã chốt:** thế giới có thể rất rộng nên chân dung NPC thường **ghép từ chi tiết** (cặp mắt + mày, mũi, miệng, và sau này chấm biểu cảm: gân giận ở cằm / trán, nếp nhăn trán, đỏ mặt...) lên **khuôn mặt trống** theo nhóm tuổi × giới × dáng mặt; NPC có "Thân phận" thì vẽ ảnh riêng. Dùng cho (1) ảnh khi bấm Tương tác, (2) ảnh 2D khi kể chuyện thay hoạt ảnh. 3D để sau.
- **Model:** FLUX.2 klein 4B (ComfyUI) bám prompt tốt nhất và nhanh (4–8 giây/ảnh); Hassaku (Illustrious) hợp phong cảnh nhưng bỏ qua mô tả nhân vật; các model Anima và còn lại thiên về chân thực. Chưa có LoRA thủy mặc cho 4B (có bản cho Klein 9B và Flux.1); 9B (~17GB tải, sát giới hạn 16GB VRAM) chưa thử.
- **Bài học kỹ thuật:** (a) model chưng cất 4 bước không giữ style đều giữa các seed → dùng chung seed và khuôn mặt do người làm game tạo; (b) inpaint vùng nhỏ (mắt-mũi-miệng) không dùng ảnh tham chiếu thì vẽ được, vùng lớn (cả đầu) hỏng; (c) bộ phận là cá thể độc lập, vị trí do **khuôn mặt nhận** quyết định (điểm neo xanh của chi tiết luôn đặt khít chữ thập đỏ của mặt); (d) cách định nghĩa "tâm" quan trọng: mắt = cặp song song neo giữa hai lòng đen, mũi = chóp mũi giữa hai lỗ mũi, miệng = trung điểm hai khoé môi (biểu cảm dùng điểm neo của bản trung tính).
- **Dữ liệu:** Postgres tạm trong Docker (`tools/anh/db/`, cổng 5433), schema mở rộng được: `slot_types` (loại điểm gán, thêm bằng INSERT), `faces` + `face_slots`, `details` (trạng thái pending / approved / rejected), `placements` (chỉnh riêng theo cặp chi tiết–mặt), `combos`. 24 chi tiết cắt hôm nay không đạt (mũi mất sống mũi, vệt lẻ, trọng tâm chưa chuẩn) và **đã bị xoá cuối phiên theo yêu cầu** (cùng các lớp tách trong `adult/out/`); ảnh gốc `concept` và 3 khuôn mặt trống còn nguyên. Ngày mai chọn ảnh rồi tách lại.
- **Việc kế tiếp:** server Python + trang web có 2 chức năng (đặt điểm gán lên nhiều khuôn mặt cùng lúc; chọn 3 chi tiết mỗi loại một cái và chỉnh bằng nút lên/xuống/trái/phải, mắt có giãn, lưu vào DB). Chưa nối gì vào `game/`.
