# Thanh Hà Thành: ghi chú bàn giao cho phiên làm việc sau

Đây là bản nháp để thử tính khả thi của game, không phải bản hoàn chỉnh. Người làm game (tiếng Việt, không phải lập trình viên) sẽ chơi thử trước rồi mới quyết định buff thêm. Mọi con số là giá trị khởi điểm.

## 1. Game là gì
Game mô phỏng nhân sinh thời võ hiệp, lấy cảm hứng từ "Cuộc Đời Gấm Vóc" nhưng theo hướng truyện mạng hệ thống:
- Thế giới là một thành nhỏ, Thanh Hà Thành. Người mạnh nhất thành là huyện lệnh (bát phẩm). Ngoài núi có sơn tặc Hắc Phong Trại, trại chủ bát phẩm.
- Người chơi chọn 1 trong 3 xuất thân (cũng là 3 độ khó): hào môn (Dễ), thường dân con thợ rèn (Vừa), khất cái mồ côi (Khó, thuộc Cái Bang).
- Mỗi việc tốn một ngày. Hạn chót là sơn tặc công thành. Bản test này **nén còn khoảng 30 ngày** (công thành ngày 24–30, ván tối đa 45 ngày).
- **Mô phỏng**: trả bạc để chạy thử một nhánh tương lai (thực tại đứng yên, không tốn ngày). Nhận về thông tin luôn đúng và chọn MỘT phần thưởng. Trong mô phỏng chỉ có một cái giá ngoài tiền: **khí vận tụt dần** (parabol theo số ngày và theo mức bạn mạnh lên), kéo theo xui xẻo, thù hận và dễ bị ám sát.
- NPC chạy theo ngày: có tư chất, tình trạng (bệnh/khỏe/sung), mị lực, tính cách, xu hướng phát triển, mục tiêu, tham ngộ công pháp, nhân mạch có loại.
- Nhiều mối nguy chết người định sẵn (ôn dịch, côn đồ đòi tiền, lâu la lùng sục, thích khách nửa đêm, hỏa hoạn, kỳ ngộ xấu). Biết trước nhờ mô phỏng, nghe ngóng, Cái Bang thì né được. Không biết thì dễ chết.
- Chiến đấu tự động (tấn công, phòng thủ, chí mạng, xuyên giáp, hút máu...). HP không tự hồi, đan dược tự dùng sau trận.
- 11 kết cục, ví dụ: anh hùng thủ thành, thanh trừ nội quỷ, hắc đạo xưng vương, bước ra thiên hạ, diệt trại, sống dưới bóng sơn tặc, thành phá, vô danh tử.

## 1b. Tầm nhìn gameplay (đích đến) so với bản thử nghiệm hiện tại
**Bản thử nghiệm hiện tại chỉ là khung kiểm tra luật và cân bằng**: giao diện là các nút và menu theo địa điểm, mô phỏng trả về chữ. Đích đến người làm game muốn khác như sau (đã bàn từ đầu, chọn "hướng 1"):
- **Thực tại = đi trên bản đồ** dạng RPG 2D/2.5D phẳng (kiểu Zenonia, Liên Quân). Người chơi di chuyển giữa các địa điểm (chợ, võ quán, y quán, lò rèn, huyện nha, miếu, cổng thành, rừng, mỏ, sơn trại), gặp NPC thật trên đường. Các "địa điểm" và danh sách hành động theo địa điểm trong bản test chính là chỗ thay thế tạm cho bản đồ này (`W.locations` và `loc` của từng hành động trong engine).
- **Mô phỏng = visual novel**: khi vào mô phỏng thì thực tại dừng lại, người chơi đọc cảnh và chọn lựa chọn (chữ, nhân vật, hội thoại), nhận thông tin và phần thưởng. Hiện mô phỏng mới trả về bản tóm tắt chữ.
- **Chiến đấu thực tại tự động** (auto-battle), dùng công pháp trang bị, đan dược tự dùng sau trận. Chiến đấu trong mô phỏng cũng tự động hoặc bỏ qua.
- **Điểm lưu hằng ngày** (checkpoint mỗi ngày): cần cân nhắc giới hạn vì tải lại đang là "mô phỏng miễn phí".
- **NPC hành động mỗi ngày**, ảnh hưởng của người chơi lan dần ra mạng quan hệ.
- **Xuất thân quyết định độ khó**, nhiều kết cục tùy luồng. Ý tưởng tùy chọn: nhân vật chính có thể xuất hiện ở bất kỳ đâu trong thế giới.
- **Ý tưởng kiếm tiền (mới là ý tưởng):** nạp để mua vật phẩm ảnh hưởng toàn game theo phần trăm, hoặc xem quảng cáo lấy tài nguyên, hoặc bán trọn gói. Cần thận trọng vì bán bạc hoặc lượt mô phỏng là "trả tiền để thắng" phá vòng lặp thông tin.
- Đây là hướng nên xây sau khi luật đã ổn qua thử nghiệm. Nếu làm bản đồ thì engine hiện tại có thể giữ nguyên, chỉ thay lớp hiển thị và thêm di chuyển (thời gian đi đường nếu muốn).

## 1c. Cập nhật Vòng 19 (xem `thiet-ke.md`)
Mô phỏng đắt hơn (~28×1.55^cảnh giới) nhưng thưởng bạc và bán tin lớn hơn; thị trường đầu cơ (gạo, dược liệu, sắt) giá chạy theo biến cố sắp tới, ai có tin mô phỏng thì có lời; chọn **thực lực thể hiện** (ẩn mình … uy hiếp) với lợi ích (nể trọng, dễ kiếm bạc) và cái giá (bị để ý, bị thách đấu, bị lật tẩy); thêm 13 tính cách mới (tổng 21). Chạy `node tools/the-hien-dau-co.js 60` để đo.

## 1d. Cập nhật Vòng 20 (xem `thiet-ke.md`)
Thời gian là đồng hồ 24 giờ (không còn một việc một ngày): việc có thời lượng, đi sang chỗ khác tốn thời gian (có thể thuê xe), NPC đi lại theo buổi, hướng chính chọn từ đầu ván và hướng riêng (tham ngộ, điều tra) trong mô phỏng. Núm vặn: `W.dur`, `W.travel`, `W.routes`, `W.day` trong data.js.

## 1e. Cập nhật Vòng 21–22 (xem `thiet-ke.md`)
Thế giới trở lại nhịp 30 ngày. Mô phỏng chạy được cả sau ngày 30 vào hậu kỳ ngoài trấn mơ hồ (thành bị diệt ngày 40 nếu theo phản loạn, thoát ra thì đi tông môn, đi buôn, sống an nhàn, dạo du; tư chất thường thì khó được trọng dụng, vận xui tăng dần, dễ chết). Có thanh "bị thèm muốn": biết trước quá nhiều thì kẻ tham chặn đường đòi chia. Bản trước vòng 21 ở `backup/ban-24-gio-truoc-mo-phong-dai/` (chưa có phần chọn hướng khôi phục). Việc tiếp theo: dựng bản đồ ngoài trấn khi làm game thật.

## 1f. Cập nhật Vòng 23 (xem `thiet-ke.md`)
Sức mạnh chủ yếu đến từ công pháp và vũ khí: 4 ô cố định (1 võ kỹ chính hợp loại vũ khí + 3 công pháp buff thân), tầng lĩnh ngộ theo cảnh giới (công pháp cơ bản tối đa Cửu phẩm), tu vi chậm hơn (`pace.pw` 1.0), trại chủ yếu hơn. Bản trước ở `backup/ban-truoc-doi-he-suc-manh/`. Núm vặn: `W.skills` (mod, aff, max), `W.lvBase`, `W.pace.pw`, `pf` của NPC.

## 1g. Cập nhật Vòng 24 (xem `thiet-ke.md`)
Công pháp có hệ (7 hệ sẵn có) với quan hệ hợp, trung tính, khắc: ảnh hưởng tốc độ học và tương tác khi cùng kích hoạt. 2 ô trang bị cho võ kỹ (thêm theo cảnh giới); công pháp bị động luôn bật, chiếm điểm chứa (tâm hải); có thể quên công pháp. Vũ khí có thể mang hệ. Núm vặn: `W.schRel`, `W.capBase`, `w` và `pts` của từng công pháp trong data.js; `synMul`, `statsOf` trong engine.js.

## 1h. Cập nhật Vòng 25 (xem `thiet-ke.md`)
Học công pháp không mất bạc: tự học (tốn thời gian và tâm lực), nhờ người chỉ điểm (người biết đúng công pháp, hoặc người cảnh giới cao hơn có công pháp cùng hệ hay hợp hệ), hoặc mua bí tịch (mất bạc). Có "tâm lực" là năng lượng tinh thần của một ngày. Có hai thanh: tâm lực (tinh thần) và thể lực (thể chất): việc chân tay tốn thể lực, tăng tâm lực; việc đầu óc ngược lại; tùy hệ công pháp; đột phá thì xung mãn. Núm vặn: `W.vigor` (profile từng việc, `he` theo hệ), `dif` và `price` của công pháp, `teachPower` trong engine.

## 1i. Cập nhật Vòng 26 (xem `thiet-ke.md`)
Khởi đầu tiểu cảnh giới khác nhau theo độ khó. Có `lo-trinh.md` (lộ trình trải nghiệm mức Vừa cho người chơi), `tools/lo-trinh.js` (bot chạy lộ trình), `tools/nhat-ky-choi.js` và thư mục `nhat-ky-choi-mau/` (nhật ký chi tiết bot chơi 3 độ khó, kèm lý do từng việc).

## 1j. Cập nhật Vòng 27 (xem `thiet-ke.md`)
Mô phỏng không còn thưởng bạc, bỏ bán tin; bạc đến từ làm việc và đầu cơ nhỏ dần. Giao diện: bấm "Đến" chọn đi bộ hay xe ngựa rồi mới làm việc, cửa sổ thông báo khi qua ngày, góc "Gần đây", nhập số lượng khi mua. Các việc học có gợi ý "thầy hứa".

## 1k. Cập nhật Vòng 28 (xem `thiet-ke.md`)
Thân phận (tags) cho người chơi và NPC, tương tác giữa các thân phận; bán tin trở lại (mỗi tin một lần, mỗi ngày một tin, người mua tà thì dò xét, đầu cơ theo tin đã bán thì bị cạnh tranh và sinh thù); giới hạn hàng chợ mỗi ngày; vay bạc (công tử dễ, khất cái không). Bot tự cân nhắc có mô phỏng không. Núm vặn: `W.tagFx`, `W.tagRel`, `W.infoPrice`, `W.buyerPay`, `W.market.supply`.

## 2. Cấu trúc thư mục
```
HUONG-DAN-TIEP-TUC.md   <- file này
thiet-ke.md             <- nhật ký thiết kế theo từng vòng (1 đến 28), ghi mọi quyết định
game/
  index.html            <- giao diện (5 tab: Hôm nay, Nhân vật, Mô phỏng, Thế giới, Nhật ký)
  engine.js             <- toàn bộ luật chơi (UMD, chạy được cả Node lẫn trình duyệt)
  data.js               <- dữ liệu thế giới: cảnh giới, công pháp, NPC, quan hệ, xuất thân, kết cục
  bot.js                <- bot kiểm thử cũ (ma trận xuất thân x kế hoạch)
tools/                  <- các script đo cân bằng (xem mục 5)
backup/ban-dai-truoc-khi-nen-30-ngay/   <- bản game dài (khoảng 160 ngày) trước khi nén. Chưa có các mối nguy mới.
```

## 3. Phiên mới nên đọc file nào, theo thứ tự
1. **HUONG-DAN-TIEP-TUC.md** (file này): bức tranh tổng thể, quyết định đã chốt, việc dang dở.
2. **thiet-ke.md**: đọc các mục "Vòng 10" đến "Vòng 18" nếu cần hiểu các quyết định gần nhất. Các vòng đầu là nền (7 bước thiết kế, thế giới, cốt truyện).
3. **game/data.js**: toàn bộ số liệu và nội dung (NPC, quan hệ, xuất thân, kết cục). Không cần đọc hết, chỉ cần xem `pace`, `origins`, `npcs`, `rels`.
4. **game/engine.js**: chỉ đọc khi cần sửa luật. Các hàm quan trọng: `newGame`, `worldTick`, `endDay`, `doAction`, `runSim`, `resolveAssault`, `heavenTick`, `encTick`, `gates` (đột phá), `impact` (lan truyền ảnh hưởng).
5. **tools/thuc-te.js**: chạy để thấy cân bằng hiện tại trước khi sửa.
6. **game/index.html**: chỉ khi cần sửa giao diện.

Phiên mới không cần đọc backup trừ khi muốn quay lại bản dài.

## 4. Quyết định thiết kế đã chốt (người làm game đã yêu cầu rõ)
- Mô phỏng **không tốn ngày**. Chỉ tốn bạc. Giá cố định theo cảnh giới, số ngày tối đa tăng theo cảnh giới.
- Tin từ mô phỏng **luôn đúng**. Độ nhạy chỉ quyết định có nắm được tin hay không.
- Cái giá của mô phỏng là **khí vận** tụt theo đường parabol (nới dần theo cảnh giới). Khí vận ảnh hưởng tỉ lệ thành công của mọi việc may rủi, và xác suất bị phục kích trong mô phỏng.
- Mỗi lần mô phỏng thiên đạo tính riêng, ngoài đời không bị thiên đạo nhắm tới. Chết trong mô phỏng **không mất thưởng**.
- Không dùng "NPC xa lánh hàng loạt" làm cái giá của mô phỏng, vì sợ làm mất niềm tin vào NPC.
- Cảnh giới có tiểu cảnh giới (Sơ/Trung/Hậu). Qua bình cảnh nhỏ bằng thiên tư, Tụ linh đan, chờ ngộ hoặc thưởng cảm ngộ. Đại cảnh giới cần cơ duyên (kỳ ngộ, thử luyện) hoặc Phá cảnh đan.
- Khất cái thuộc Cái Bang: tin tự đến nhiều nhất và có hành động riêng. Mỗi xuất thân có hành động và nguồn tin riêng. Khất cái bị nhiều NPC ác cảm từ đầu game.
- Người không biết thông tin phải dễ chết, nhất là chế độ nghèo. Người chơi giỏi (dùng mô phỏng và tin) sống tốt.

## 5. Cách chạy và đo
Chạy game: mở thư mục `game/` bằng máy chủ tĩnh, ví dụ `python -m http.server --directory game` rồi vào địa chỉ in ra. Game tự lưu trong trình duyệt.

Script đo (chạy trong thư mục `tools/`, mỗi script nhận số ván mỗi ô làm tham số):
- `node thuc-te.js 100`: **script chính**. 6 kiểu người chơi x 3 độ khó, in tỉ lệ kết cục, tử vong, cảnh giới TB. Kiểu "Giỏi" là mô phỏng có kế hoạch, báo bổ đầu, vạch tội khi biết.
- `node so-sanh-muc-mo-phong.js 100`: so sánh không / ít / vừa / nhiều mô phỏng.
- `node nguyen-nhan-chet-nguoi-luoi.js` và `node nguyen-nhan-chet-nguoi-gioi.js`: thống kê nguyên nhân chết.
- `node chi-phi-mo-phong-khi-van.js`: tỉ lệ chết và khí vận cuối mô phỏng theo độ sâu.
- `node ../game/bot.js 60`: bot cũ.

Lưu ý khi dùng bot: bot rất đơn giản, kết quả chỉ nói được "đạt được hay không" và xu hướng, không phải cân bằng thật. Sai số khoảng ±5% với 100 ván.

## 6. Các núm vặn để buff / nerf
| Muốn chỉnh | Chỗ chỉnh |
|---|---|
| Tốc độ tu luyện, bạc kiếm được, thuần thục (bản nén) | `W.pace` trong data.js: `pw`, `gold`, `mas` |
| Tiền khởi đầu, thu nhập, độ nguy hiểm, giá mô phỏng, độ nhạy theo xuất thân | `origins` trong data.js: `gold`, `inc`, `danger`, `simMul`, `fidBonus`, `luck`, `extort` |
| Ngày công thành, ngày các sự kiện | `newGame` trong engine.js: `sched`, `haz` |
| Độ chết của các mối nguy | `dichEvent`, `chayEvent`, `demEvent`, tống tiền trong `worldTick`, và danh sách `ENC` trong engine.js |
| Thị trường (giá gốc, kho, hạn mức, xác suất tăng/giảm) | `W.market` trong data.js; `mktMult` và `s.sched.mktCfg` trong engine.js |
| Thể hiện thực lực (lợi ích, bị để ý, thách đấu) | `effDelta`, `menace`, `moneyMul`, `stanceTick`, `challenge` trong engine.js |
| Hệ số mô phỏng (giá, độ sâu, khí vận tụt, phục kích) | `simCost`, `maxDepth`, `heavenTick` trong engine.js |
| Phần thưởng mô phỏng | cuối `runSim` (tu vi, thuần thục, bạc) |
| Tần suất tin tự đến theo xuất thân | `originIntel` (xác suất 0.15 khất cái, 0.08 còn lại) |
| Điều kiện kết cục | `resolveAssault` và `startAssault` |
| Tính cách, xu hướng NPC | `traits`, `path`, `hates` trong data.js; hệ số ở `PATHMUL`, `ALIGN`, `worldTick` |

## 7. Trạng thái cân bằng hiện tại (bot, 100 ván mỗi ô, bản test nén 30 ngày)
Tử vong, theo kiểu chơi (chỉ tu luyện / thông minh không mô phỏng / giỏi có mô phỏng):
- Dễ (hào môn): 73% / 70% / 9%, kết cục tốt khi giỏi khoảng 62%.
- Vừa (thường dân): 100% / 88% / 16%, kết cục tốt khi giỏi khoảng 35%.
- Khó (khất cái): 99% / 88% / 26%, kết cục tốt khi giỏi **0%** (có thể quá gắt, người thật khéo hơn bot).
- Hắc đạo (quy phục) khoảng 42–44% ở Dễ/Vừa. Chính đạo (vạch tội huyện lệnh) có đường thắng, khoảng 28% ở Dễ.
- Dòng mặc định không có người chơi: thất thủ 33%, giữ thành 27%, quy phục 39%.

## 8. Việc chưa làm và ý tưởng
- **Chờ người làm game chơi thử** rồi quyết định buff. Đây là việc đầu tiên của phiên sau.
- Giới hạn tải điểm tự lưu (hiện tải lại miễn phí nên là "mô phỏng miễn phí" cho người muốn né mối nguy). Chưa quyết.
- **Bản đồ thực tại dạng RPG phẳng** (thay các menu theo địa điểm) và **lớp visual novel cho mô phỏng** (hiện chỉ là bản tóm tắt chữ). Xem mục 1b.
- Đường "vượt cấp" bằng mưu (độc dược, mai phục, kéo đồng minh).
- NPC tác động lẫn nhau, mục tiêu xung đột, mục tiêu báo thù.
- Cặp vợ chồng giữa các NPC (có luật nhưng chưa có nội dung).
- Hậu quả sau công thành (ván kết thúc ngay khi công thành xong).
- Nội dung còn mỏng: số kỳ ngộ, số mối nguy, số NPC (khoảng 27), số khu vực. Nếu muốn game dài thì nội dung phải tăng nhiều.
- Khoản tiền thật (nạp, quảng cáo, phần trăm sức mạnh toàn game) mới là ý tưởng, chưa làm gì.

## 9. Lời nhắc mẫu để dán vào phiên mới
> Mình đang làm game "Thanh Hà Thành" (xem HUONG-DAN-TIEP-TUC.md trong thư mục dự án). Hãy đọc file đó trước, rồi `thiet-ke.md` mục "Vòng 18". Sau đó chạy `node tools/thuc-te.js 100` để xem cân bằng hiện tại. Mình đã chơi thử và có phản hồi như sau: ...

## 10. Lưu ý kỹ thuật
- Engine dùng bộ ngẫu nhiên xác định (mulberry32) lưu trong trạng thái, tải lại bản lưu không quay lại kết quả.
- Mô phỏng là clone trạng thái rồi chạy tiếp (`runSim`). Nhiều quy tắc kiểm tra `s.sim` để khác nhau giữa mô phỏng và thực tại.
- Thông tin ("sổ thiên cơ") là `main.known`. Giá trị mô phỏng tính qua hàm `actual()` nên luôn đúng với thế giới thật.
- Thứ tự thay đổi lớn: xem `thiet-ke.md`, mỗi "Vòng" là một đợt thay đổi.
- Trên Windows, khi chạy script Node từ bash, dùng `__dirname` như các script trong `tools/`.

## 1l. Phiên Vòng 28 → 37 (xem `nhat-ky-phien-lam-viec.md` và `thiet-ke.md`)
Phiên dài: mô phỏng không còn thưởng bạc, tin hiện tại / đã qua, thắng kẻ địch, đột phá chủ động, tâm pháp, công pháp theo cảnh giới gốc và trần, chú ý theo từng NPC, Phát lực thay ẩn mình / phô trương, thu nhập theo bộ chỉ số từng việc. Đọc `nhat-ky-phien-lam-viec.md` trước để nắm trạng thái và việc còn mở; số cân bằng cuối phiên nằm trong bảng ở đó. Lưu ý: giao diện chưa được thử trên trang thật ở nhiều lượt.

## 1m. Vòng 38 (xem `thiet-ke.md`)
Xã hội NPC: tính cách chủ đạo, hợp/khắc giữa tính cách và thế lực, hảo cảm + thù hận từng cặp NPC, NPC tự ám sát / thách đấu / hãm hại / trộm / giúp đỡ / kết nghĩa, rương đồ, bí mật, nhu cầu, NPC chủ động tìm đến, hộp tương tác trong tab Hôm nay và Quan hệ. Bản trước ở `backup/ban-truoc-xa-hoi-npc/`. Giao diện mới thử một lượt, cần thử bằng tay thêm.

## 1n. Vòng 39 (xem `thiet-ke.md`)
NPC buôn bán (svc + shop), nha môn bắt NPC phạm tội, mức hiểu biết về NPC (tính cách / phe phái chỉ mở khi thân), NPC với nhau cần đủ quen, kho giấu bí mật chỉ mở khóa qua mô phỏng. Giao diện mới thử một lượt qua trình duyệt tích hợp.

## 1o. Vòng 40 (xem `thiet-ke.md`)
Tối ưu lõi: thành phòng (việc hằng ngày góp binh khí / quân lương / y dược / dân binh), đồng minh sát cánh theo hảo cảm, công thành thành bài kiểm tra thật, mô phỏng hao Khí vận thật và tâm lực, chán việc lặp lại, cân bằng độ khó (bot: chết 9 / 33 / 45).

## 1p. Vòng 41 (xem `thiet-ke.md`)
Đạo tâm cho người chơi và NPC (thay Khí vận làm cái giá mô phỏng, hồi khá nhanh, chế giễu / nhục mạ). Lưu mới: mỗi ngày một điểm tự lưu, không lưu tay, nút ↶ Nghịch chuyển có số lượt theo xuất thân và tốn đạo tâm.

## 1q. Vòng 43 (xem `thiet-ke.md`)
Truy đuổi dồn dập: tu vi nhanh gây chú ý, độ nóng, kẻ đứng sau phái người hại liên tiếp, mạnh dần cho tới khi hòa giải / bắt / dẹp.

## 1r. Vòng 44 (xem `thiet-ke.md`)
Bỏ kỳ ngộ theo từng nhân vật; NPC tự ra tay ác (giết, cướp, rò xét, bảo kê, uy hiếp) hoặc chỉ điểm / báo tin theo tu vi, tính cách, chú ý, nghi ngờ, thèm muốn; trộm bị bắt có 4 phản ứng; đa đấu thử nghiệm (lần lượt, công pháp phạm vi, trợ chiến, hô hoán).

## 1s. Vòng 45 (xem `thiet-ke.md`)
Chỉ số chiến đấu mới (Tấn công, Phòng ngự, HP, Nội công, Tốc độ theo cặp, Chính xác / Né, Sắc bén, Xuyên giáp), hiệu ứng nội công có tầng, tâm lực / thể lực scale chiến đấu; cảnh giới thể hiện không giảm, thu liễm, lộ thực lực, lấp liếm; kết giao không đến nơi đến chốn thì vẫn bị tấn công.

## 1t. Vòng 46–48 (xem `thiet-ke.md`)
Mô phỏng gọn hơn và thời điểm biết tin (46); tâm lực / thể lực tối đa theo lực chiến, bớt tốn thể lực, túi vũ khí (47); sửa công lực trong mô phỏng (các việc ngoài luyện công quy về theo giờ), thưởng cảnh giới chỉ khi đột phá tự nhờ nỗ lực hoặc cơ duyên, **không** thưởng khi dùng đan (48). Bot 100 ván: chết khoảng 32 / 24 / 47% (nhiễu ±8%). Còn mã chết `breakAttentionOld` trong `engine.js` chưa xoá.

## 1u. Vòng 49: đồ họa chân dung ghép chi tiết (xem `thiet-ke.md` và `tools/anh/README.md`)
Làm hoàn toàn ngoài `game/`: ComfyUI (FLUX.2 klein 4B) sinh khuôn mặt, script Python cắt chi tiết (cặp mắt, mũi, miệng) và ghép lên khuôn mặt trống theo điểm neo; Postgres trong Docker (`tools/anh/db/`) lưu khuôn mặt, chi tiết, vị trí gán, tổ hợp. Chi tiết hôm 2026-11-16 chưa đạt và đã bị xoá cuối phiên theo yêu cầu (DB còn 3 khuôn mặt + 33 điểm gán; ảnh gốc `concept` còn nguyên). Việc ngày mai: chọn ảnh, tách lại và lọc chi tiết, sửa mũi (lấy lại sống mũi), làm server Python + trang chỉnh. Chưa nối vào game.
