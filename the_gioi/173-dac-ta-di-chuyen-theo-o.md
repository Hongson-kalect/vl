# 173 — Đặc tả di chuyển theo ô trên bản đồ lớn (2026-12-22)

> **Trạng thái: người dùng đã chọn 2026-12-22: hai lớp, có trong EA. Các câu khác chốt theo đề xuất, ghi `CAN-DUYET-LAI.md`. Chưa code.** Mọi số **tạm**. Phạm vi: Đại Dực, bản thử `?dd=1`.
> Người dùng 2026-12-22: «về di chuyển ở bản đồ lớn thay vì bấm vào địa điểm rồi di chuyển thì dùng cơ chế ô như quỷ cốc bát hoang hay taiwu … cảm giác nó sẽ tốt hơn cách di chuyển hiện tại. Khi vào 1 nút nào đó thì mở không gian sandbox của nút đó ra.»
> Đã tra trùng (`167` T11): `60` §2 (khu dự trữ chọn **ô** theo sinh thái), `84` + `suong_mu.js` (sương mù theo nút), `152` + `duong.js` (loại đường, thời gian đi, trạm, tắc mùa), `157` (lan theo cạnh), `158` §3.2, `159` §3.8, `162`–`163` (bản đồ 7a, cạnh trung vị 235 km, ~1/4 tháng tinh lực mỗi cạnh), `165` (cờ), `172` (dải nền, cạnh biên), `KE-HOACH-PHAT-HANH` §2 (lớp Pixi).

> **O1 đã làm 2026-12-24 (bước 4.1).** Đổi so với bản viết: **ô 12,5 km** thay 25 km (người dùng 2026-12-24: phóng bản đồ để các điểm có khoảng cách thật; mật độ khoảng 275 ô mỗi nơi, gần Taiwu); hình tạm chỉ tô phân vùng địa hình, chi tiết vẽ sau. Đi theo cạnh nào thì tính giờ cạnh đó; bước tự do chậm hơn (đồng 2; rừng, đồi 2,5; núi, đầm 3) để không cạnh trực tiếp nào bị vượt quá 2 %. Hai nơi **không liền cạnh** thì người chơi rẽ tắt được, có thể nhanh hơn NPC: chấp nhận, 4.5 thêm đường tắt cho NPC (§4.5).

## 1. Đích
Đi trên bản đồ lớn phải **cảm thấy là đi qua đất thật**: rừng chậm, núi khó, sông phải tìm bến, ra khỏi đường lớn thì gặp thú và cũng gặp của. Trên đường thấy người, đoàn hàng, quân đi qua. Vào một nút thì mở không gian riêng của nút đó. Đây cũng là câu trả lời cho nỗi lo cũ «di chuyển quá dễ, nơi nào cũng giống nhau».

## 2. Hiện trạng
- **Đang có:** người chơi bấm nút trên bản đồ, đi theo cạnh; mỗi cạnh có km, loại (bộ / thuỷ / đèo, W3a), trạm, tắc mùa; thời gian theo giờ tinh lực (40 km / giờ, 24 giờ / tháng). Bản thử: 29 nút, 46 cạnh, cạnh trung vị 235 km (~1/4 tháng).
- **Mặt nạ địa hình 7a đã là lưới:** `dia_hinh_id.png` 2048 × 2048 ô ảnh, 17 lớp địa hình (1 ô ảnh ≈ 1,5 km). Đại Dực rộng khoảng 880 × 1.425 km.
- **Mô phỏng thế giới đều chạy trên đồ thị nút – cạnh:** NPC đi lại, đoàn hàng, quân (`168`), thú lan (`157`, mỗi cạnh giảm một bậc), tin lan (0,6 mỗi bước), sương mù theo nút.

## 3. Đánh giá thẳng
- **Hợp:** địa hình 7a đã có sẵn ở dạng lưới; dải biên của `172` vẽ thành dải ô rất tự nhiên; khu dự trữ của `60` vốn đã chọn theo ô; nơi ẩn, điểm tài nguyên vô chủ, ổ thú có chỗ đặt ngoài nút.
- **Đắt nếu làm hết:** chuyển **cả mô phỏng** (mọi NPC, đoàn hàng, quân, thú, tin) sang ô là viết lại gần như mọi hệ đã code và tốn hiệu năng trên điện thoại.
- **Cách đề xuất: hai lớp, một luật.** Người chơi đi trên ô; thế giới vẫn chạy trên đồ thị. Hai lớp khớp nhau vì **mỗi cạnh là một con đường vẽ bằng ô**, và thời gian đi cạnh = tổng thời gian các ô của con đường đó. NPC đi cạnh mất đúng thời gian người chơi đi cùng đường.

## 4. Thiết kế

### 4.1 Lưới
- **Ô vuông 25 km** (tạm): Đại Dực khoảng 35 × 57 ô, phần đất liền ít hơn. Mỗi ô lấy địa hình chủ đạo từ mặt nạ 7a.
- **Ô đường:** mỗi cạnh của đồ thị được vẽ thành một chuỗi ô (tìm đường rẻ nhất trên địa hình; cạnh thuỷ đi theo sông). Ô đường mang loại đường của cạnh (W3a).
- **Ô nút:** nút chiếm một ô (thành lớn có thể 2 × 2).

### 4.2 Đi
- **Mỗi bước một ô**, tốn giờ tinh lực theo cùng hàm `gioDi` hiện có: trên đường như hệ số loại đường W3a; **ngoài đường** nhân theo địa hình (tạm: đồng 1,5; rừng, đồi 2; núi, đầm 3; nước sâu không đi được nếu không có thuyền).
- **Tự đi tới đích:** chạm một ô hay một nút thì nhân vật tự tìm đường và đi (quan trọng trên điện thoại); chuyện trên đường làm dừng lại.
- Trạm, cổng, tắc mùa vẫn là của cạnh (W3a, `cong_chan.js`), đặt ở ô đường tương ứng. Đi vòng ngoài đường để né trạm là **lẻn** (`cg_lan`), chịu nguy của ô hoang.

### 4.3 Ô chứa gì
- **Địa hình, mùa** (mùa đông tuyết phủ đèo, mùa mưa nước dâng).
- **Thuộc ai:** ô gần nút thuộc vùng ảnh hưởng của thế lực chi phối nút đó (W0); dùng để biết đang ở đất ai.
- **Thứ đặt ngoài nút:** điểm tài nguyên (`155`, nhất là vô chủ), ổ thú (`157`), nơi kín (`158`, phải biết mới thấy), khu sự kiện (`158` §3.2), điểm đặc biệt 7a (suối nóng, hàn đàm, mỏ, cổ thụ…), điểm dừng dọc đường (`163` §4).
- **Gặp chuyện:** mỗi bước có khả năng gặp chuyện theo **an ninh của ô** = an ninh cạnh gần nhất (`159` §3.8) trên đường, hoặc dải nền của vùng (`172` §3.1) ngoài đường; sức thứ gặp rút trong dải nền (`172` §3.3), tất định theo hạt.

### 4.4 Sương mù theo ô
- Ô đã đi qua và ô trong bán kính nhìn (tạm 2 ô, núi cao 3) thì **thấy**; ô đã từng thấy nhưng đang xa thì **nhớ** (thấy địa hình, không thấy người); còn lại **chưa biết**. Trạng thái nút của `suong_mu.js` (nghe đồn / đã biết / đã đến) giữ nguyên cho nút.
- Tin đồn mở ô theo vùng (biết đại khái), như bản đồ xám `11` §4.

### 4.5 Thấy thế giới chạy
- NPC, đoàn hàng, quân đang đi một cạnh có **vị trí trên chuỗi ô của cạnh** theo tiến độ đi của họ (lớp số đã biết họ đi tới đâu). Ô trong tầm nhìn thì hiện dấu: người đi đường, đoàn hàng, toán quân, thú.
- Người chơi đuổi theo, đi cùng, tránh, chặn được. Gặp trên ô thì vào tương tác như khi gặp ở nút.
- NPC không đi từng ô ngoài đường: lối tắt, đường mòn của NPC là một **biến thể cạnh** có thời gian và nguy riêng, chọn qua `CN` (cùng luật, chỉ khác mức chi tiết).

### 4.5b Việc ngoài đường hiện trên ô (người dùng 2026-12-22: «cái này cũng có thể thể hiện việc NPC đi săn hay gì đó, các khu vực chiến đấu cảm giác thể hiện rõ ràng hơn»)
Mô phỏng đã biết mỗi NPC đang làm gì, ở nút nào, trong khoảng giờ nào của tháng (kế hoạch tháng `nhu_cau.js`, sổ chỗ `so_cho.js`). Lớp ô chỉ **đặt việc đó lên ô hợp lý quanh nút**, không đổi chỗ thật của NPC:

| Việc trong mô phỏng | Hiện trên ô |
|---|---|
| Săn ở vùng yêu thú, tổ đội săn (`di_san.js`, `to_doi.js`) | người ở ô ổ thú hoặc ô rừng của vùng đó; trận với thú hiện như một chỗ đang đánh |
| Hái, khai ở điểm tài nguyên (`thu_thap.js`, `155`) | người ở ô của điểm đó |
| Thú hoạn, thú lan (`157` Y2–Y3) | dấu thú lan ra các ô quanh nút; càng đông càng dày |
| Giao tranh, tiễu phỉ (`168`) | **vùng chiến**: các ô quanh nút / cạnh đang đánh tô màu, có trại hai bên, toán quân trên ô đường; cờ `chien_gan` (`165`) |
| Sơn trại, khu sự kiện (`158`, `168` §3.9) | trại ở ô của khu |
| Đoàn hàng, người đi đường | trên chuỗi ô của cạnh (§4.5) |

- **Chọn ô tất định** (`RNG.bam` theo người, việc, tháng) trong các ô hợp của nút, để nạp lưu và mô phỏng «radio tương lai» thấy cùng một chỗ.
- **Gặp trên ô = gặp ở nút:** người chơi tới ô đó thì gặp đúng NPC mà mô phỏng đang để ở nút này, trong đúng khoảng giờ đó; ngoài khoảng giờ thì dấu biến mất. Không có NPC «chỉ để trang trí».
- **Chen vào:** tới ô đang săn thì nhập đội hay tranh mồi; tới vùng chiến thì chọn phe, làm hậu cần, hay tránh (`168` §3.13); tới ô đang hái thì mua lại, hỏi đường, hoặc cướp.
- **Tầm nhìn và tin:** chỉ hiện trong tầm nhìn (§4.4); ngoài tầm thì vùng chiến lớn hiện theo **tin đã nghe** (vd «nghe nói Cúc Khẩu đang đánh nhau»), có trễ, có sai.

### 4.6 Vào nút
- Bước vào ô nút thì mở **không gian của nút** = màn nơi chốn hiện nay (địa điểm, hành động theo cờ `165`, người ở đó).
- Bản đồ đi lại trong nút (như lát cắt `demo/thon`) để sau; khuôn dữ liệu nơi chốn không đổi.

### 4.7 Đồng bộ với các đặc tả
| Đặc tả | Đổi |
|---|---|
| `152` W3a, `duong.js` | Thời gian cạnh tính từ chuỗi ô (thay km × hệ số); trạm, tắc mùa đặt ở ô |
| `157` | Ổ thú hiện trên ô; luật lan theo cạnh giữ nguyên |
| `158` | Nơi kín, khu sự kiện ngoài nút đặt ở ô |
| `159` §3.8, `172` | An ninh cạnh thành an ninh ô đường; dải biên là dải ô |
| `163` §4 | Điểm dừng là ô đường có quán, trạm |
| `165` | Thêm cờ địa lý theo ô cho hành động ngoài nút (hái, săn, cắm trại) |
| `169` §3.5 | Sổ tay ghi ô đã biết có gì |

### 4.8 Hiệu năng và giao diện
- Lưới vài nghìn ô vẽ bằng lớp Pixi đã định trong kế hoạch phát hành; ô ngoài màn hình không vẽ.
- Mô phỏng không đổi, nên không tốn thêm trên điện thoại ngoài phần vẽ.
- Ảnh: bản đầu tô màu theo địa hình 7a cùng nền thủy mặc hiện có; ô vẽ tay để sau.

### 4.9 Tốc độ và địa hình nguy hiểm (người dùng 2026-12-24: «làm theo đề xuất ngay sau 4.4»)
Làm ở bước **4.4b**. Một công thức cho mọi ô, người chơi và NPC cùng dùng:

> giờ đi một ô = quãng đường × hệ số (loại đường, hoặc địa hình nếu không có đường) × mức thú ÷ tốc độ của người đi

- **Tốc độ người đi:** cảnh giới, chỉ số tốc độ, thú cưỡi. Cảnh giới cao còn bớt phần chậm do địa hình.
- **Đường cái** nhanh nhất; đường núi chậm hơn; băng núi không có đường chậm nhất. Đường trong khu yêu thú tính cả mức thú.
- **Mức thú:** thú càng đông đi càng chậm (dò đường); dọn bớt thì nhanh lại.
- **Địa hình đòi nấc: phạt, không cấm.** Chưa đủ nấc vẫn vào được, chậm hơn và mất sức mỗi giờ:

| Địa hình | Chưa đủ sức thì |
|---|---|
| Núi tuyết, băng nguyên | mất nội lực (chống lạnh) |
| Núi lửa | mất máu và nội lực |
| Sa mạc | mất máu, tốn thêm tinh lực |
| Đầm lầy | rất chậm, dễ trúng độc |
| Sông | lội được, chậm, dễ trôi mất đồ; có cầu, bến thì bình thường |
| Nước sâu, biển | cấm nếu không có thuyền; cảnh giới rất cao mới lướt qua |

- Hết nội lực thì mới bắt đầu mất máu nặng.
- **Báo trước:** đường dự kiến ghi giờ, máu, nội lực sẽ mất; chỉ tính phần người chơi đã biết.
- **Bỏ hệ số riêng của cạnh** (`OBD.CF.rieng`, 9 cạnh): giờ mọi cạnh tính thẳng từ ô, nên thay điều kiện «lệch không quá 20 %» của O1. NPC đổi theo; đo lại thế giới 10 năm trước / sau.
- Mọi con số tạm.

### 4.10 Hái lẻ và chỗ đặc biệt (người dùng chốt 2026-12-24) — bước 4.4c
- **Chỗ hái lẻ** rải theo địa hình (nấm trong rừng, thuốc trên núi…): mỗi chỗ ít, mọc lại chậm, để băng rừng có lợi hơn đi đường cái. Tất định theo hạt; không sinh thêm trữ lượng lớn ngoài `155`.
- **Điểm 7a** mỗi loại một việc hợp với nó, đi qua hệ sẵn có: hàn đàm, địa hoả tu luyện công pháp hợp hành; thác, cổ thụ, vách đá, mỏ: chọn khi làm, ghi rõ trong `ghi_44c.md`.

### 4.11 Yêu thú trên ô (người dùng đề xuất 2026-12-24) — bước 4.4d
- **Thú mạnh (tinh anh, thủ lĩnh)** hiện hẳn trên bản đồ, đứng ở ô của nó; người chơi và NPC phải tới ô đó để đánh. Đầu ổ, thú vương (`157` §3.2) đã có là «thủ lĩnh»; **tinh anh** là lớp giữa đàn thường và đầu ổ, lấy từ chính đàn đang có, không sinh thêm nguồn.
- **Thú thường** không hiện: mỗi bước ô có tỉ lệ chạm chán (`GCH`, 4.3), theo số thú thật của vùng; vùng không có thú thì không gặp.
- **Chênh cảnh giới** (người dùng chốt 2026-12-24): có **tỉ lệ trần**. Người chơi thấp hơn yêu thú từ 1 nấc trở xuống thì dùng tỉ lệ trần; bằng nấc hoặc cao hơn thì giảm dần theo số nấc cao hơn.
- **Thú hiếu chiến:** tỉ lệ tăng dần theo số ô đã đi trong khu vực mà chưa gặp; gặp rồi, hoặc ra khỏi khu vực, thì về mức gốc. Có trần. *Claude:* tính theo giờ như 4.3 để ô nhanh hay chậm đều công bằng; bù mức gốc để trung bình không tăng.
- **Tìm yêu thú:** nút trên ô, tốn tinh lực, có tỉ lệ vào trận; nấc càng cao so với thú càng dễ đuổi kịp. Hụt vẫn mất tinh lực. *Claude:* thay chỗ hành động săn thường khi đứng ở ô; săn ở nơi giữ cho NPC.
- **NPC đang đánh thú:** biểu tượng giao chiến ở góc ô (cùng luật §4.5b: chỉ đặt việc mô phỏng đã có lên ô, không có NPC trang trí). Làm chung với 4.5.
- Mọi con số tạm.

### 4.12 Đồ rơi theo bậc yêu thú (người dùng 2026-12-24) — bước 4.4e, cần viết đặc tả ngắn trước khi code
- **Ba lớp cách nhau rõ:** quái thường đánh theo đàn (ít hay nhiều con tuỳ loài), từng con yếu hơn tinh anh và thủ lĩnh rất nhiều. Tinh anh, thủ lĩnh có **ngoại hình khác** quái thường.
- **Quái thường:** chỉ rơi thịt, da, nguyên liệu thường; không có đồ có phẩm.
- **Tinh anh:** có khả năng rơi đồ hoặc nguyên liệu chế đồ **phẩm thấp**. **Thủ lĩnh (đầu ổ, thú vương):** có khả năng rơi **phẩm cao**, nhiều món hơn, chất lượng hơn.
- **Loại đồ:** vật tăng căn cốt, vật phá bình cảnh, trang bị, pháp bảo, nguyên liệu hiếm. **Không rơi công pháp.**
- **Mỗi loài có bảng rơi riêng** 1 hoặc vài loại; hạ một con không chắc rơi món nào.
- Phẩm: **lam, tím, vàng, đỏ** (người dùng chốt 2026-12-24). Lượng và bảng rơi lấy từ bảng phân bổ chung `188`.
- Phải xem khi viết đặc tả: chênh sức tinh anh ở ổ bậc thấp (đầu ổ hiện chỉ hơn con thường 1 nấc), nguồn đồ hiếm đang có (`dau_o.js` nội đan, `129`, `186`), NPC cũng hạ khoảng 90–110 tinh anh mỗi 10 năm nên lượng đồ ra thế giới phải đo.

**Trạng thái 2026-12-24 (4.4e, `188` §8b):** đã làm ba lớp, tinh anh nhiều con và món theo tuổi, thủ lĩnh sinh từ đàn, suy diễn, Sổ thú (`khi_the.js`, [test](../test_case/thu_linh.md)). Chưa làm: ngoại hình riêng (chờ có hình).

## 5. Chia đợt
Mã **O** (ô).

| Đợt | Nội dung | Đạt khi | Cỡ (ngày PC) |
|---|---|---|---|
| O1 | Script sinh lưới từ 7a + chuỗi ô cho 46 cạnh; thời gian cạnh tính từ ô | Thời gian các cạnh lệch không quá 20 % so với hiện nay; bot không lỗi | 4 |
| O2 | Người chơi đi từng ô, tự đi tới đích, vào nút, sương mù ô | Đi hết bản thử bằng ô; nạp lưu đúng vị trí | 7 |
| O3 | Ô chứa điểm tài nguyên, ổ thú, nơi kín, điểm 7a; gặp chuyện theo an ninh ô | Ra khỏi đường thấy có lợi và có nguy | 6 |
| O4 ✅ (đoàn hàng chờ `180`, vùng chiến và quân chờ 5.1) | Hiện NPC, đoàn, quân, thú đang đi trên đường; việc ngoài đường (săn, hái, thú lan, vùng chiến, trại) theo §4.5b | Thấy người đi lại và đang săn, đánh; đuổi kịp được một NPC; tới ô săn gặp đúng người mô phỏng để ở đó | 7 |
| O5 | Lớp Pixi, điều khiển chạm, tô địa hình | Điện thoại tầm trung đi mượt | 6 |
| **Cộng** | | | **≈ 30** |

## 6. Rủi ro
- **Đi lâu thành việc vặt:** bắt buộc có tự đi tới đích; chỉ dừng khi có chuyện.
- **Hai lớp lệch nhau:** người chơi nhanh hơn NPC trên cùng đường là phá luật chung. Kiểm tự động: thời gian cạnh từ ô bằng thời gian NPC dùng.
- **Thêm việc:** khoảng 30 ngày vào phần thế giới; người dùng đã chọn đưa vào EA (EA là khi Đại Dực xong, không có ngày cố định).

## 7. Code dự kiến
- `tools/anh/t258_luoi_o.py` (mới): đọc `dia_hinh_id.png`, sinh lưới ô Đại Dực và chuỗi ô của từng cạnh, ghi `demo/dd/o_dd.js`.
- `demo/he/o_ban_do.js` (mới): vị trí ô của người chơi `S.o`, đi từng bước, tự tìm đường, sương mù ô, gặp chuyện; nạp lưu cùng `S`.
- `duong.js`: thời gian cạnh lấy từ chuỗi ô.
- `ui/` bản đồ lớn: lớp Pixi vẽ ô và dấu người đi đường; nút giữ màn nơi chốn hiện có.

## 8. Chốt và câu hỏi

**Đã chốt theo đề xuất (2026-12-22, chờ xem lại):**
1. **Hai lớp, một luật:** người chơi đi trên ô; mô phỏng giữ đồ thị nút – cạnh; mỗi cạnh là một con đường bằng ô, thời gian hai lớp bằng nhau.
2. **Ô vuông 25 km**, địa hình từ 7a; ngoài đường đi chậm theo địa hình.
3. **Tự đi tới đích** khi chạm ô hoặc nút; chuyện trên đường làm dừng.
4. **Thấy NPC, đoàn, quân** đi trên đường trong tầm nhìn.
5. **Vào nút** mở màn nơi chốn hiện có; bản đồ đi lại trong nút để sau.

**Người làm game đã quyết (2026-12-22): «Hai lớp, có trong EA».**
1. **Hai lớp hay làm hết:** chọn hai lớp. (a) **đề xuất:** hai lớp như trên; (b) cả NPC cũng đi từng ô (sát thật hơn, nhưng viết lại gần hết mô phỏng và nặng trên điện thoại).
2. **Có vào bản EA không:** chọn có (khoảng 30 ngày, gồm §4.5b), nằm trong Có 1 của `171`.
