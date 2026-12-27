# 190 — Đặc tả giao diện tổng thể và màn hình điện thoại (phiếu D09)

> Viết 2026-12-24, theo mã ở commit `ed765773`. Chưa duyệt. Chỉ là tài liệu, chưa sửa mã.
> Nhãn nguồn: **[ND]** người dùng đã nói hoặc chốt · **[Mã]** đã đọc trong mã hoặc đo trên game chạy thật · **[Claude]** đề xuất, được sửa hoặc bác · **đoán** là chưa kiểm được.
> Mọi con số thiết kế đều là số tạm. Phong cách nhìn **chưa chốt**: §5 đưa ba hướng để người dùng chọn.
> Ảnh phác thảo chỉ nói về bố cục, không phải hình thật: `190-noi-chon-pc.svg`, `190-dien-thoai.svg`, `190-phong-cach.svg`. Chữ và số trong ảnh là ví dụ.

**Vài từ dùng trong file.** *Nút* (nơi): một làng, trấn, thành trên bản đồ. *Địa điểm*: chợ, y quán… bên trong một nút. *Ngăn*: bảng trượt ra ở mép phải. *Tinh lực*: thứ mọi việc trong tháng đều tốn. *Ngưỡng*, *phá quan*: hai lúc trong tu hành phải qua một trò nhỏ. *Mô phỏng*: nghe trước vài tháng tương lai. *Trò nhỏ* M1–M6: sáu bài ở `185`. `S` là trạng thái ván.

## 1. Đích

Người chơi mở game ra là biết: mình đang ở đâu, làm được gì, có ai ở đây, tháng này còn bao nhiêu sức. Không phải mò từng căn nhà, không phải cuộn một bảng dài để tìm nút.

Bốn điều phải đạt:
1. **Việc và người hiện sẵn** ở mọi nơi, không nằm sau một nút [ND: «list hành động bên phải, list nhân vật bên phải mỗi địa điểm»].
2. **Đọc và bấm được trên điện thoại 6 inch**: chữ nhỏ nhất 12 px, chỗ chạm nhỏ nhất 44 px.
3. **Trò nhỏ diễn ra trên không trung quanh nhân vật đang ngồi tu**, không mở bàn chơi riêng [ND, `185` §3.13].
4. **Tin tức có thứ tự**: chuyện dính tới mình trước, chuyện thiên hạ gộp lại [ND: «rất loãng và lan man»].

Ràng buộc sẵn có: màn ngang, 1280×800 và điện thoại 6" (`KE-HOACH-PHAT-HANH.md` S11); Steam và Google Play cùng lúc ở EA (`181` §7 câu 8, [ND]); chơi không cần mạng; HTML/JS bọc Electron và Capacitor.

## 2. Hiện trạng

### 2.1 Cách khung đang vẽ, và vì sao điện thoại không dùng được [Mã, đo]

`ui/khung.js` vẽ mọi thứ trong khung 1280×720 rồi **thu nhỏ cả khung** bằng `transform: scale`. Khi tỉ lệ dưới 0,7 thì lớp CSS `.nho` phóng to lại một số nút và chữ (`ui/the.css` dòng 178–180).

| Đo | 1280×800 | 812×375 |
|---|---|---|
| Tỉ lệ thu | 1 | 0,52 |
| Phần màn dùng được | bỏ trống 80 px chiều cao | bỏ trống 145 px chiều ngang (18 %) |
| Chữ thường gặp nhất (trung vị) ở phố chính | 13 px | **7,8 px** |
| Chữ nhỏ nhất | 11 px | **5,7 px** |
| Số mẩu chữ dưới 12 px, mở Hồ sơ | 6 / 109 | **100 / 109** |
| Nút có một cạnh dưới 44 px, mở Hồ sơ | 20 / 33 | 22 / 33 |

Kèm theo ở 812×375: thanh trên **chồng số lên nhau** (tinh lực, khí huyết, bạc đè một chỗ, không đọc được); nút «Hành động ở đây» đè lên nút Bản đồ.

Bản đồ ô (`ui/ban_do_o.js`) đã tự phóng ngược để dùng điểm ảnh thật nên đọc và chạm tốt ở cùng cỡ màn. Đây là bằng chứng cách sửa đúng: **giao diện xếp theo điểm ảnh thật, chỉ hình nền mới co giãn**.

### 2.2 Bảng các màn, ngăn, hộp thoại [Mã; cột «Thấy gì» là đã mở xem, trừ chỗ ghi khác]

Cao nội dung đo ở 1280×800, khung nhìn của ngăn cao 535 px. Chiều cao đổi theo tình trạng ván.

| Màn / ngăn | File | Mở từ | Thấy gì |
|---|---|---|---|
| Màn đầu, chọn xuất thân | `start.js` | mở game | Ba thẻ cùng một chân dung. Có ô «Hạt ván» và «Bản thử cũ» lẫn với nút chơi |
| Phố chính | `ui/hub.js`, `ui/canh.js`, `dd/khu.js` | vào nút | Nhật ký góc trái, bản đồ nhỏ, bảng mục tiêu **che nhà và tên nhà**. Cây tím chen với nhà. 4–33 địa điểm mỗi nút |
| Ngoại vi & nơi khác | `ui/hub.js` | nút trên phố | Thêm một lớp nữa mới tới 7–10 nơi |
| Trong một địa điểm | `ui/canh.js`, `ui/noi_canh.js` | bấm nhà | Nền rộng hơn khung, phải kéo ngang; việc giấu ở chấm sáng hoặc nút «Hành động ở đây» |
| Bảng hành động | `ui/canh.js` (`C.pop`) | nút giữa đáy | Tối đa 8 việc rồi «Việc khác». Ở phố chính chỉ có việc của phố, không có việc trong các nhà |
| Hộp thoại NPC và sự kiện | `ui/hoi_thoai.js`, `demo.js` (`renderEv`) | bấm người | 10 nút ngang hàng nhau, không nhóm. Bản đồ nhỏ đè lên chân dung. Dòng quan hệ liệt kê cả chục người lạ |
| Hộp chặn cổng, đường, gặp chuyện | `he/cong_chan.js`, `he/duong.js`, `he/gap_chuyen.js` | tự bật | Có hộp 5 nút đỏ «chính» cùng lúc, kể cả «Tấn công người gác» |
| Hồ sơ: 8 thẻ con (Chỉ số, Cảnh giới, Tư chất, Dấu ấn, Danh tiếng, Quan hệ, Gia phả, Nhà) | `ui/ngan_keo.js`, `he/dot_pha.js`, `he/nv_canh.js`… | 👤, thanh máu | Phần đầu chiếm gần hết khung, thẻ con nằm ở đáy. Cảnh giới cao 2.142 px |
| Túi | `he/hanh_trang.js` | 🎒 | Dòng chữ, không có hình; pháp bảo mở thêm ngăn khác |
| Sổ thiên cơ: 5 thẻ con (Nhật ký, Tin tức, Việc đã làm, Đạo tu, Sổ tay) | `ui/ngan_keo.js`, `he/so_tay.js` | 📖, nhật ký góc | Xem hai dòng dưới |
| — Tin tức | `ui/ngan_keo.js` | thẻ con | Sau 2 tháng có **40 tin, đều gắn «MỚI»**, xếp phẳng. Phần lớn là người lạ rời nơi này sang nơi khác |
| — Đạo tu | `DP.htmlDaoTu` | thẻ con | **3.341 px, 52 nút, 15 mục không liên quan nhau**: tu hành, chợ, bảng huyện nha, đan dược, đấu giá, đội săn, nghề phụ, ăn ở, hộ vệ, góp vốn, tiền trang, đi săn, sổ thú, luyện đan, vật quý. 17 file trong `he/` nối thêm vào cùng một chỗ |
| Mô phỏng | `he/sinh_hoat.js`, `he/mo_phong.js` | ⏳ | Mười hướng; nút «Bắt đầu» nằm dưới, phải cuộn mới thấy |
| Kĩ năng | `ui/he_ui.js` | ☯ | Mỗi môn một khối chữ dài; màu «xanh» tô xanh lá |
| Ngăn mở theo việc: Bí tịch, Mua binh khí, Trân Bảo Các, Thuốc đột phá, Pháp bảo, Chế tác, Công thức, Bán đồ chế tác, Bảng nhiệm vụ, Trong thế lực, Việc ở đây, Chuẩn bị trận | `he/*.js`, `ui/he_ui.js`, `ui/tran_ui.js` | việc ở nơi | 12 ngăn, mỗi ngăn tự vẽ một kiểu. Cùng là mua mà có bốn hình thức |
| Bản đồ lớn | `ui/ban_do_moi.js` | 🗺, bản đồ nhỏ | Là hộp giữa màn, bỏ phí hai bên; nút thử nghiệm 🛠 lộ ra |
| Bản đồ ô | `ui/ban_do_o.js` | nút trong bản đồ lớn; tự mở khi ở ngoài đường | Đọc được trên điện thoại. Hai bản đồ là hai màn rời nhau |
| Bảng ngưỡng, phá quan; bảng cải mệnh | `he/thu_thach.js`, `he/cai_menh.js` | nút báo trên thanh | Trên điện thoại phải cuộn trong hộp nhỏ. Cải mệnh chưa mở xem |
| Sáu trò nhỏ | `ui/thu_thach_ui.js`, `ui/tro/m1–m6.js` | bảng ngưỡng, phá quan, luyện hoá, lĩnh ngộ | Phủ đen cả game, bàn chơi vuông ở giữa: đúng điều người dùng chê. Mới mở xem M4 |
| Trận | `ui/tran_ui.js` | sự kiện | Diễn lại bằng chữ và thanh máu (đọc mã, chưa thấy tận mắt). Đánh người gác cổng **không mở màn nào**, chỉ hiện ba bốn thông báo. Sẽ thay bằng trận 3D (`181`) |
| Đang nghe mô phỏng, màn chết | `he/mo_phong.js`, `he/thuong.js` | tự bật | Chưa mở xem |
| Menu | `ui/ngan_keo.js` | ☰, Esc | Lưu, tải lẫn với «Sửa vị trí vật», «Giao diện cũ» |

### 2.3 Gốc của việc «xấu và rối»
1. **Che nhau.** Tám lớp nổi nằm trên cảnh, không lớp nào có chỗ riêng. Trong mã có hơn mười mức `z-index` từ 1 tới 4000.
2. **Không có danh sách.** Muốn biết ở làng làm được gì phải vào từng nhà rồi mở bảng.
3. **Đạo tu thành chỗ chứa đồ.** Cơ chế mới không có nơi đặt thì nối vào đó.
4. **Màu không có luật.** Có 128 mã màu viết cứng trong `he/`, `dd/`, `ui/`; đỏ vừa là nút chính, vừa là phẩm cao nhất, vừa là tin xấu, vừa là chấm đếm người.
5. **Biểu tượng là emoji**, mỗi máy vẽ một kiểu, lệch hẳn với tranh mực.
6. **Phông lấy của máy** (Cambria). Android không có Cambria nên chữ sẽ khác.

## 3. Sơ đồ màn mới và đường đi [Claude]

### 3.1 Năm nút chính

```
Màn đầu ─► NƠI CHỐN ◄──► BẢN ĐỒ (ô ⇄ toàn cảnh, một màn)
              │  Việc │ Người              │ gặp chuyện
              ▼                            ▼
          Hộp thoại ──► TRẬN 3D ◄──────────┘
              ▲
  Từ Nơi chốn và Bản đồ, bấm một lần là tới:
  Nhân vật │ Hành trang │ Tu hành ─► trò nhỏ │ Sổ thiên cơ
  ☰ Menu: lưu, tải, cỡ chữ, «Đã chơi rồi»
```

| Nút | Phím | Thẻ con | Lấy từ |
|---|---|---|---|
| **Bản đồ** | M | Ô, Toàn cảnh | bản đồ ô và bản đồ lớn |
| **Nhân vật** | C | Tổng quan · Quan hệ · Tiếng tăm · Nhà | Chỉ số và Tư chất gộp thành Tổng quan. Quan hệ gồm cả Gia phả. Tiếng tăm gồm Danh tiếng và Dấu ấn. Ẩn thân và Thể hiện để ở Tổng quan |
| **Hành trang** | I | Trên người · Túi · Pháp bảo · Công thức | Túi, ngăn Pháp bảo, ngăn Công thức |
| **Tu hành** | K | Cảnh giới · Công pháp · Xếp chiêu | Hồ sơ → Cảnh giới, mục Tu hành và Đan dược của Đạo tu, ngăn Kĩ năng, ngăn Chuẩn bị trận |
| **Sổ thiên cơ** | J, T | Mô phỏng · Tin · Sổ tay · Nhật ký | Mô phỏng, Tin tức, Sổ tay, Sổ thú, Nhật ký, Việc đã làm |

Phím T mở thẳng Mô phỏng. Sổ luôn mở ở Mô phỏng khi bấm nút; bấm dòng nhật ký thì mở Nhật ký, bấm thông báo tin thì mở Tin.

### 3.2 Gộp, dời, bỏ

| Hiện nay | Thành | Vì sao |
|---|---|---|
| Đạo tu, 15 mục | **Bỏ ngăn này**, chia theo bảng dưới | Không ai tìm hộ vệ hay tiền trang ở chỗ tu hành |
| Nút «Hành động ở đây», bảng nổi | Danh sách **Việc** ở bên phải | [ND] |
| Ngăn «Ngoại vi & nơi khác» | Một nhóm trong danh sách Việc, và chấm nhỏ ở mép cảnh | Bớt một lớp |
| Bí tịch, Mua binh khí, Trân Bảo Các, Thuốc đột phá, Bán đồ chế tác | Một khuôn **Cửa hàng**: trái là món, phải là chi tiết và so với đang dùng | Một cách mua cho mọi nơi. Giá và điều kiện giữ nguyên |
| Bản đồ lớn và bản đồ ô | Một màn hai mức xem | Đi đường không phải đổi màn |
| Bản đồ nhỏ | Bỏ | Che cảnh; nút Bản đồ ở ngay cạnh |
| Nhật ký góc 5 dòng | Một dòng ở đáy (máy tính), ẩn trên điện thoại | Che cảnh |
| Bảng mục tiêu Thiên Cơ | Một thẻ hai dòng, bấm để mở rộng; điện thoại thu còn một chấm ở đầu danh sách Việc | Giữ lời dẫn, bớt che |
| «Sửa vị trí vật», «Giao diện cũ», 🛠, «Hạt ván», «Bản thử cũ» | Chỉ hiện khi có `?dev=1` | Đồ của người làm game |

Chia Đạo tu:

| Mục | Về |
|---|---|
| Tu hành, Đan dược, Luyện đan tu hành | Tu hành → Cảnh giới |
| Chợ nút này, Bảng huyện nha, Tự kiếm & đấu giá, Quan tiền trang, Thịt & đi săn | Danh sách Việc của đúng địa điểm đó |
| Đội săn, Hộ vệ | Nhân vật → Quan hệ, nhóm «Người đi cùng» |
| Nghề phụ | Nhân vật → Tổng quan |
| Ăn ở, Góp vốn | Nhân vật → Nhà |
| Sổ thú | Sổ → Sổ tay |
| Vật quý | Hành trang → Túi (món đang có); chỗ tìm thì ở Sổ tay |

Khoản nợ tiền trang phải luôn thấy được từ xa (lý do `183` §3.6 cho Đạo tu mở từ đầu): để ở Nhân vật → Nhà và ở dòng mục tiêu khi gần hạn.

### 3.3 Mở dần
Giữ luật `183` §3.6: hiện nút theo việc đã làm, lời dẫn nhắc tới nút nào thì nút đó hiện. Chỉ đổi chỗ đặt.

| Lúc đầu | Thêm khi |
|---|---|
| Bản đồ, Nhân vật, Hành trang | — |
| Sổ (Mô phỏng, Nhật ký) | điều kiện `so`, `mp` như hiện nay |
| Sổ → Tin | tin đầu tiên của mối nguy |
| Tu hành | một trong hai điều kiện `kn`, `canh_gioi` như hiện nay |
| Tu hành → Công pháp | điều kiện `kn` |
| Tiếng tăm, phần Tư chất, Thể hiện | như hiện nay |

Chỗ của nút chưa mở để trống, các nút khác **không dồn sang**, để tay quen vị trí.

### 3.4 Số lần chạm
Đếm từ phố chính của nút, ngăn đang đóng, đã có đủ điều kiện. «Trước» đếm theo đường bấm trong mã và các màn đã mở; không phải mọi dòng đều đã bấm thử hết. Không tính cuộn và kéo.

| # | Việc | Trước | Sau | Ghi chú |
|---|---|---|---|---|
| 1 | Sang tháng | 1 | 1 | Trước nằm trong ô tinh lực, dễ bấm nhầm. Sau là nút riêng có chữ |
| 2 | Làm một việc trong nhà (ví dụ rèn, làm thuê) | 3 | 1 | nhà → bảng → việc; sau bấm thẳng ở danh sách |
| 3 | Mua một món ở cửa hàng | 4 | 3 | việc «Mua…» → món → Mua |
| 4 | Nói chuyện với người đang ở trong một nhà | 3 và phải dò từng nhà | 3 | thẻ Người → tên → Trò chuyện |
| 5 | Chữa thương ở y quán | 2 | 1 | |
| 6 | Đi tới nơi kề bên | 3 | 3 | Bản đồ → nơi → Đi |
| 7 | Tới chỗ mục tiêu đang nhắc | 1 | 1 (điện thoại 2) | điện thoại phải mở thẻ mục tiêu trước |
| 8 | Vận một công pháp mới học | 2 | 3 | Tu hành → Công pháp → Vận. **Tăng một** |
| 9 | Vượt ngưỡng 50 % | 2 | 2 | nút báo → Vận công |
| 10 | Phá quan | 3 và cuộn trong 2.142 px | 2 | nút báo mở thẳng bảng phá quan |
| 11 | Nghe mô phỏng theo hướng khác | 3 và cuộn | 3, không cuộn | nút «Bắt đầu» ghim ở đáy |
| 12 | Xem tin dính tới mình | 3 | 2 | Sổ → Tin, nhóm đầu |
| 13 | Dùng thuốc cầm máu | 2 | 3 | Hành trang → Túi → Dùng, **tăng một** nếu mở ở thẻ Trên người. Cách bù: khi máu dưới 35 %, danh sách Việc có dòng «Dùng Thuốc cầm máu» (1 chạm) |
| 14 | Lưu tay | 2 | 2 | |

Tổng: 34 xuống 30 trên máy tính, và bỏ được các lần dò, cuộn. Cái lợi chính không nằm ở số chạm mà ở chỗ không phải nhớ việc nào ở nhà nào.

## 4. Bố cục từng màn [Claude]

### 4.0 Bản 4 [ND 2026-12-24] — thắng mọi chỗ khác, kể cả bản 2, bản 3 ngay dưới
Mẫu bấm được: `demo/xem/mau_giao_dien.html` (cảnh `mau_2d.js`, menu `mau_menu.js`). Bản 3D cũ còn trong git (`246e8160`).

**Màn gốc.** Phải trên: chân dung, ba thanh, bạc, tinh lực; nút Sang tháng ở **bên trái cụm đó**; tháng ở **ngay dưới**. Dưới chân dung là cột dọc ba nút: Menu, Thiên cơ, Nhiệm vụ. Cả ba mở cùng một menu lớn, chỉ khác thẻ mở sẵn. Trái trên: bản đồ nhỏ, Tuỳ chọn, Bản đồ, Danh sách nơi. Phải dưới: toạ độ.

**2D, không 3D [ND].** Phố, bản đồ, trận đều là tranh mực vẽ bằng canvas 2D, cùng góc nghiêng 0,72 rad, không phối cảnh. Bỏ ý «bản đồ ô dùng three.js» của bản 2.
- *Trong nơi:* mỗi địa điểm là một lô có sân, tường rào, cổng, mái. Dựng khối thô đúng góc rồi cho máy vẽ tô (`tools/anh/t299`), nên mọi nhà cùng góc và thay được từng cái.
- *Nơi có nhiều địa điểm:* hàm `xep()` chia thành khu × dãy phố, chọn lô vừa khít, dư thì chia làm khe. Kéo để xem; bấm bản đồ nhỏ để nhảy; **Danh sách nơi** xếp theo nhóm (có việc cho bạn, mua bán, chế tác, ăn ở, quyền thế), bấm thì nhảy tới và mở hộp của nơi đó. Mẫu thử 40 địa điểm; nơi đông nhất trong dữ liệu là 33.
- *Bản đồ lớn:* địa hình vẽ nhạt (trong tầm 62 %, rìa 40 %, ngoài 20 %, tạm), không phủ tối. Nơi chốn vẽ to hơn cụm ô 1,4–1,9 lần. Ô có người: có người thân thì vẽ người **cảnh giới cao nhất** trong số người thân [Claude hiểu chữ «cao nhất»], kèm «+n»; không có người thân thì chỉ một vòng tròn ghi số người.
  > Đổi 2026-12-27 (người dùng): bản đồ ô phủ sương xám kín chỗ chưa thấy như Quỷ Cốc Bát Hoang; trên ô chỉ vẽ người chơi, người khác là chấm số; HUD đè lên bản đồ, dải chân dung ở đầu (`demo/ui/ban_do_ve.js`).
- *Trận:* nhân vật nhỏ, quái nhỏ nhưng đông, con chúa to; thanh máu, nội lực, thuốc, chiêu gom một thanh dưới giữa. Cần sửa hướng của 7.2: xem «Kéo theo».

### 4.0a26 Bản 31 [ND 2026-12-25]: thử phương án đen trắng (chờ người dùng so)

Người dùng: khung đã khá ổn, còn lại là hình ảnh và tiểu tiết; muốn thử giao diện đen trắng là chính, hình vẫn có màu nhưng nhạt. Bật bằng `&dt=1` (`demo/xem/den_trang.css`), không có `dt` thì vẫn là bản 30. Nhà, nền, chân dung, icon còn khoảng 20–30 % màu; khung trắng viền mực; mục đang chọn và nút chính nền đen; đỏ son trầm chỉ cho báo việc, tấn công, khí huyết.

**Lượt 2 [ND 2026-12-25]:** đen trắng theo mức: cảnh và nhà nhạt nhất, chân dung và điểm nhấn (khí huyết, tinh lực, nội lực, đỏ son) giữ nhiều màu hơn. Nút góc, «người», «Sang tháng» bỏ nền và viền (chữ có quầng trắng); hàng tab chỉ tô tab đang xem.

**Lượt 3 [ND 2026-12-25]:** «Sang tháng» thành nút nền đen chữ trắng (thay cho «nút sang tháng không thành trọng tâm» ở bản đen trắng); tên công trình bỏ nền; bỏ đường kẻ dưới hàng tab.

**Lượt 5 [ND 2026-12-25]:** «Vừa màn» trên điện thoại chỉ hiện khi đã phóng to, thu nhỏ. Trả màu dần theo bốn nấc `&dt=1`…`&dt=4` (nấc 4 gần đủ màu, «Sang tháng» nền đỏ son); giữ nguyên bố cục và việc bỏ nền. **Chờ người dùng chọn nấc.**

**Chốt [ND 2026-12-25]:** **nấc màu 3** là mặc định của mẫu (không cần `&dt`; `&dt=0` xem bản 30, `&dt=1|2|4` để so). Bỏ quầng trắng dưới chữ. Các thanh máu, tinh lực, nội lực chỉ viền đen mảnh 1 px.

**Sửa nhóm A [ND 2026-12-25]** (từ nhận xét của hai Sonnet): số trên thanh 11 px, thanh cao 13 px; trong nhà phủ mờ nền; nút hồ sơ cao 44 px, «Tấn công» tách riêng, nút đóng 40 px; bản đồ điện thoại lùi máy quay, chân dung 78×100; trận có vòng vàng dưới chân mình. Nằm ở `demo/xem/sua_a.css`, `sua_a.js`. **Bản cũ:** thêm `&cu=1` (hoặc commit `ef168cde`).

**[ND 2026-12-25]:** thanh chỉ số giữ cỡ cũ (bỏ phần làm to), hạ xuống gần sát mép dưới.

**Nhóm B:** nền trận giấy ngà, mảng mực loang, cỏ nét bút, dải núi mờ; hồ sơ, túi đồ, hộp trong nhà, bảng trận nền giấy ngà, núi mờ ở góc; icon nút hành động thành nét mực một màu; chấm số bản đồ thành cờ son. Nằm ở `demo/xem/sua_b.css` cùng cờ `SUA_B` trong `mau_2d.js`, `tt_trong.js`. **Xem không có B:** `&cu=b`; không có cả A lẫn B: `&cu=1`. **Chờ người dùng xem.**

**Duyệt [ND 2026-12-25]:** nhận nhóm B, trừ bản đồ: giữ chấm số (không dùng cờ), nhỏ và mờ hơn; đám có người quen viền **xanh lá**, có kẻ thù viền **đỏ** (mẫu dùng dữ liệu giả; khi vào game cần chốt ưu tiên khi đám có cả hai). Nút hành động trong hồ sơ thấp 30 px, chữ nhỏ, viền mảnh mờ (dưới mức 44 px dễ bấm, người dùng chọn).

**[ND 2026-12-25]:** nhãn số người trên nhà dùng chung luật chấm bản đồ (chỉ số, nhỏ, mờ, viền xanh / đỏ), không áp phần vẽ hình người; số người ở góc trên bọc nền; chân dung tan mép hai bên và đáy.

**Vào game, đợt 1 [2026-12-25]:** `demo/ui/gd.js` + `gd.css`, mặc định bật, `?gd=cu` giữ bản cũ. Mới đổi khung màn chính và màu bảng; vẫn dùng khung 1280×720 co giãn (chưa phải khung hai khuôn của U1). Test: `test_case/giao_dien.md`.

### 4.0a25 Bản 30 [ND 2026-12-25]: thu gọn (thắng §4.0a24 và các mục cũ ở chỗ này)

- Nút góc ghi tên **bên trong nút** (đóng mục «chưa xử lý» ở §4.0a24).
- Thanh máu mỏng hơn (góc trái dưới và trong trận); bản đồ nhỏ trên điện thoại 82×55.
- Hàng tab trên có nền riêng, chữ nhỏ hơn. Icon món trong túi còn 52 % ô.
- Trong một nơi: **bỏ cột lọc** «Tất cả / Có việc / Quen» cạnh hàng người. Cảnh giới trên thẻ người chữ nhỏ, nền nhạt.

### 4.0a24 Bản 29: rà theo plugin Game UI Design (2026-12-25, chờ người dùng xem)

- **Trận trên điện thoại:** thanh giữa đáy tách thành hai cụm ở hai góc (trái: khí huyết + thuốc; phải: nội lực + chiêu), chừa mép, giữa màn trống. Ô 52 px, chiêu 58 px (đúng §5.5). Chiêu ghi tên dưới icon, đang hồi thì hiện số giây.
- **Máu dưới 25 %:** viền son nhấp nháy + «Máu thấp: uống thuốc» (xem thử bằng `&hp=60`).
- **Ta và địch khác bằng hình, không chỉ màu:** dưới chân mình có vòng, thanh máu của mình dày hơn và có mũi nhọn.
- **Túi:** phẩm đếm được bằng 1–5 chấm; món đang đeo có nhãn «đeo» và nút «Tháo»; món mặc được so với món đang cầm (thêm một thanh kiếm giả để xem).
- **Không đủ bạc:** việc bị khoá, ghi «thiếu N» (§5.4).
- Số người bằng 0 không tô đỏ; mở menu thì tab đang xem nhận tiêu điểm sẵn (tay cầm, bàn phím).
- **Chưa xử lý:** tên cho nút góc (chờ người dùng chọn); bản đồ còn vài tên nơi bị chân dung và thanh chỉ số che, kéo bản đồ thì thấy.

### 4.0a23 Bản 28: rà theo skill frontend-design (2026-12-25)

- **Màu:** giấy lạnh `#eff1eb`, mực xanh xám `#1f2928`, chữ phụ `#505b59`; đỏ son chỉ để đánh dấu (tab đang chọn, dấu báo, nút chính nguy hiểm). Thay bộ kem + đỏ gạch của bản 25 vì đó là kiểu mặc định hay gặp, không riêng của thủy mặc.
- **Đọc được:** chữ trên điện thoại từ 11 px; phần trống của thanh chỉ số tối lại để số luôn rõ; chữ mục không chọn, mục «?» đậm hơn.
- **Bấm được:** nút nhìn vẫn nhỏ nhưng vùng nhận bấm nới thêm. Đo ở 812×375: nút góc 43×35 (cũ 32×30), sang tháng 107×40, dấu ✕ 43×42, «18 nơi» cao 41 (cũ 17), tab túi đồ cao 37 (cũ 21).
- Có viền chọn khi dùng bàn phím; tắt chuyển động khi máy đặt giảm chuyển động.
- **Chưa xử lý:** nút tròn hai bên chỉ có tên khi rê chuột, điện thoại không rê được nên người mới không biết nút nào là gì.

### 4.0a22 Bản 26: chỉnh theo người dùng (2026-12-25)

- Menu trái: icon nằm ngang hàng với tên (cột 112 px, điện thoại 87 px). Mọi icon nhỏ đi khoảng 20 %.
- Bản 27: menu trái thoáng hơn (cột 136 px, điện thoại 104 px, cách mép rộng hơn); icon trang nhân vật còn 14 px, điện thoại 12 px, tức cỡ chữ.
- Hình nhân vật lớn trở lại góc trái dưới, không khung, đứng cạnh thanh chỉ số; bấm vào vẫn mở menu. Thay ô chân dung nhỏ của bản 25.

### 4.0a21 Bản 25: giao diện nhẹ (2026-12-25, chờ người dùng xem)

Người dùng chê bản 22–24: trẻ con, menu trái dày, nền nhân vật như game thiếu nhi, quá nhiều chi tiết tranh chú ý, lạm dụng chấm nền. **Mục này thay phần khung của 4.0a18 và phần lớn trang trí của 4.0a20.** Kiểu mới ở `demo/xem/nhe.css`, nạp sau cùng.

- Giấy trơn, viền 1 px nhạt, góc bo 7–10 px, bóng mềm. **Bỏ:** chấm in, tia nắng, nút nghiêng, bóng cứng, nhãn đen nghiêng, hồi văn góc, khung tranh lấp chỗ trống, ánh lướt món đồ, cánh hoa, lá, chim, bong bóng thoại.
- Nút góc, sang tháng, danh sách người nhỏ đi khoảng 10 %. Tab đang chọn chỉ có gạch chân son; bỏ icon trước tên tab.
- Menu trái 92 → 66 px (điện thoại 64 → 50 px), nền giấy thay nền đen, mục không chọn nhạt màu. Các ô trong menu bỏ hộp, chỉ còn tiêu đề và một nét kẻ.
- Nền nhân vật: núi mực nhạt (`cd3/nen_ng.webp`, ma đạo `nen_ma.webp`), hình nhỏ thì nền xám giấy. Chân dung viền mảnh hơn, màu dịu hơn (`t313`). Icon và cảnh giảm độ đậm màu.
- Giữ: nền trôi khi vuốt, khói lò, thanh chỉ số có vệt mất/hồi, bảng bung ra, vào/ra địa điểm.

### 4.0a20 Bản 24: trang trí và hiệu ứng (2026-12-25, chờ người dùng xem)

Bốn mảng, mỗi mảng một file, tắt để so bằng `&tt=0`. Không lớp nào phủ lên UI; hoạt ảnh tắt khi máy đặt giảm chuyển động.

- `tt_canh.js`: nền trôi chậm hơn nhà khi vuốt, bóng đất, nhà nảy + vạch nhấn khi chọn, khói ở lò rèn, đèn lồng lay, vật trôi khác nhau theo tab.
- `tt_khung.js`: tab có vệt son, biển tên treo dây, bảng nơi chốn bung từ nhà vừa bấm, thanh chỉ số có vệt mất/hồi + viền son khi dưới 25 %, tờ lịch lật trong nút sang tháng.
- `tt_menu.js`: nền chân dung theo tính chất (chính / ma / dân, đang xếp tay), phần trống của mỗi tab thành khung tranh dùng lại dữ liệu có sẵn, màu phẩm, bong bóng thoại + chữ hiện dần.
- `tt_trong.js` + `tools/anh/t314_nen_trong.py`: 9 nền trong nhà, 26 hình vật cho bản đồ và trận, chữ hiệu ứng trong trận.
- Số giả chỉ để xem phản hồi: chỉ số đổi khi sang tháng, mức đổi hảo cảm trong trò chuyện. Không phải cơ chế.
- Khi vào game: `mau_2d.js` phải trỏ thẳng sang hình mới (mẫu đang ghi đè lệnh vẽ canvas, không mang sang); tính chất người lấy từ dữ liệu.

### 4.0a19 Bản 23: chân dung ghép lớp theo nét truyện tranh (2026-12-25)

- **Chốt của người dùng:** NPC rất nhiều nên chân dung phải ghép từ lớp See-through, không vẽ liền từng người. Bộ 29 hình liền (`cd2`) chỉ để so (`&cd=2`).
- Hình ghép trước hiệu ứng bản mộc vốn đã là nét truyện. `tools/anh/t313_net_truyen_lop.py` chỉ chỉnh màu **từng điểm** (`tong`), nên áp cho từng lớp trước hay cả hình sau khi ghép đều như nhau (đo lệch trung bình 0,06/255): xử lí kho lớp một lần rồi ghép tự do. Viền mực quanh người (`vien`) làm sau cùng.
- Đã thử lọc mảng phẳng kiểu poster: hỏng, bệt và lem.
- Kho nữ bỏ (`"bo": true` trong `tags.json`, không xoá ảnh): áo và tóc tn14, áo tn06, tóc tn05.
- Vẽ bù 8 người có mặt khác hẳn nhau và tuổi trung niên: nm32–nm37, tn43, tn44 (`D:/AI/thu-see-through/ve_them3.py`), tách bằng `chay_loat.py`.

### 4.0a18 Bản 22: một kiểu khung truyện tranh, font, icon, chân dung mới (2026-12-25, chờ người dùng duyệt)

Người dùng báo: nút lạc quẻ với cảnh, avatar và hiệu ứng cũ, viền menu + cỡ + bố cục menu không hợp game, cần chọn font.

- **Font (Claude khuyên, chờ chốt):** Alegreya cho chữ lớn (tên nơi, tiêu đề, tab, nút góc), Alegreya Sans cho chữ nhỏ và số, số kiểu thẳng hàng. Đã kiểm ở kho Google Fonts: giấy phép OFL, có bộ dấu tiếng Việt. So năm cặp bằng `&ft=1..5`. Mẫu đang tải font từ Google; vào game thì phải đóng gói file font (chưa tải).
- **Khung chung:** nét mực 2–3 px, bóng cứng lệch góc, giấy phẳng có chấm in, một màu son, nút nghiêng 7 độ (người dùng chốt font và khung 2026-12-25). Bỏ viền cọ, vệt mực, gỗ nâu của bản 8–9.
- **Icon:** 83 hình cùng nét với nhà cửa, `demo/xem/truyen/ic_*.webp`, vẽ bằng `tools/anh/t312_icon_truyen.py`. Dùng cho nút góc, tab menu, mọi chỉ số, hành, binh khí, nghề, hành động với người, việc ở nơi chốn, món đồ (bỏ emoji). Khí huyết là giọt máu; tim đỏ giữ cho hảo cảm. Icon của việc đang dò theo chữ (`ICV`), vào game thì mỗi việc tự khai.
- **Chân dung:** vẽ lại 29 người, `demo/xem/cd2/`, nền tia thay giấy cũ. Đây là hình liền, chưa phải bộ ghép lớp: nhân vật đổi áo, đổi tóc thì cần cách khác.
- **Người chơi:** ô tranh có tia, người nhô khỏi ô; ba thanh có icon, số nằm trong thanh; bạc có icon.
- **Menu:** trang truyện chia ô. Cột icon bên trái, người chiếm trọn một cột, bên phải là các ô có nhãn; chỉ số = icon + số to + tên nhỏ; mục danh sách là thẻ hiện luôn dòng giải thích. Điện thoại thì chiếm cả màn. Ô đeo nằm dưới ngực, không che mặt.
- **Bố cục nơi chốn:** hai bên chỉ cần đủ cặp cột, mỗi nơi giữ bề rộng tự nhiên (thay ý «rộng bằng nhau» của 4.0a17).
- Còn lệch kiểu: tranh nền khi vào trong một nơi vẫn là tranh mực cũ; màn trận và bản đồ của mẫu chưa sửa icon.

### 4.0a17 Bản 21: canh đúng tâm màn hình (2026-12-25; người dùng báo tâm lệch sang phải)

- Cột giữa nằm đúng tâm **màn hình**, không phải tâm phần trống bên phải bản đồ nhỏ. Hai bên luôn cùng số cột, từng cặp trái, phải rộng bằng nhau.
- Hai cột ngoài cùng né bản đồ nhỏ và chân dung bằng cách lùi xuống, co lại; cả hai bên lùi như nhau. Cột ngoài vì vậy tối đa 2 ô ở điện thoại, 3 ở máy tính, 4 ở màn rộng (thay số của 4.0a16).
- Số nơi lẻ: trang không có nơi lớn thì cột giữa nhận số lẻ; trang có nơi lớn thì tách một cột cho đủ cặp. Chỉ có hai nơi thì canh giữa cả nhóm.
- Kéo hoặc lăn chuột rồi thả thì cảnh tự về đúng một trang, không dừng lưng chừng.
- Đã đo 812×375, 1280×800, 1920×1080, 2560×1440, đủ năm tab ở thôn và thành: lệch tâm không quá 2 px, không trang nào tràn.

### 4.0a16 Bản 20: khung tràn ngang, dải mũi tên mảnh (2026-12-25; người dùng ĐÃ CHỐT kiểu ô lớn ở giữa)

- **Chốt:** màn nơi chốn dùng kiểu «ô lớn ở giữa» chia trang (4.0a15). Kiểu ba hàng chỉ còn để so (`&kx=hang`), đã bỏ khỏi thanh xem mẫu.
- Cảnh chiếm hết chiều ngang màn hình, trôi tới sát mép khi vuốt (trước đây bị cắt ở lề trái).
- Mũi tên thành dải mảnh dưới cảnh, mờ, không nổi bật: `← 4 nơi ————  ———— 8 nơi →`. Bên nào hết nơi thì ẩn bên đó.
- Màn máy tính rộng (tỉ lệ phóng trên 1,16): hình trong khung nhỏ lại tương ứng để thêm chỗ, cột giữa 2 ô, kế 4 ô, ngoài 5 ô, thêm cột hai bên. 1920×1080: Khu phố thành lớn 23 nơi vừa một màn, Nhà võ giả 26 + 14. Phần này Claude tự cân, người dùng chưa xem trên máy tính.

### 4.0a15 Bản 19: ô theo trang, chỉ vuốt sang phải (2026-12-25; đã chốt, xem 4.0a16)

Người dùng góp ý bản 18: một màn thì ổn, nhưng khi phải cuộn thì người chơi tìm bên trái rồi lại tìm bên phải; xếp giảm dần từ trái sang phải thì dễ dùng mà xấu; «Nhà của bạn» không phải nơi đặc biệt, để bé.

- Chia nơi chốn thành trang vừa một màn, trang đầu là nơi quan trọng nhất; mở ra ở mép trái, chỉ có một hướng để tìm. Trong mỗi trang vẫn là ô lớn ở giữa, nhỏ ra rìa. Trang cuối ít nơi thì xếp lớn trước nhỏ sau.
- Máy tính: Khu phố thành lớn 23 nơi = 16 + 7; Nhà võ giả 40 = 17 + 23; các tab khác vừa một màn. Điện thoại nằm ngang: Khu phố 5 + 11 + 7.
- Nút sang trang ở dải dưới, không đè lên nhà: «Còn 7 nơi ›», «‹ 7».
- «Nhà của bạn» cỡ nhỏ ở mọi tab.

### 4.0a14 Bản 18: kiểu «ô lớn ở giữa» (2026-12-25; người dùng góp ý tiếp, xem 4.0a15)

Người dùng vẽ phác: nơi lớn ở giữa, càng ra rìa ô càng nhỏ và nhiều ô hơn trên cùng chiều cao; so với kiểu ba hàng.

- Cột giữa 2 ô lớn; hai cột kế 3 ô; ngoài cùng 4 ô nhỏ. Điện thoại nằm ngang: 1 / 2 / 3. Mở màn đứng ở giữa, vuốt sang hai bên.
- Ai vào giữa: nơi thế lực, có quy mô; không đủ thì lấy nơi thường lớn nhất. Trên 12 nơi: thế lực còn lại vào cột 3 ô, nơi thường vào cột 4 ô. Tab Nhà võ giả: nhà mình ở giữa, người quen kế bên, người lạ ra ngoài. Hai bên còn từ 6 nơi trở xuống thì gộp vào hai cột.
- Đổi kiểu ở dòng «Cách xếp» của thanh xem mẫu, hoặc `&kx=hang`. Ảnh so: `tools/thu/so_sanh_xep_o.jpg`.
- Đổi lại: thứ tự không còn theo loại (chợ cạnh chợ, y quán cạnh đan phường); ở Lối tắt, nơi «có việc» không còn đứng đầu mà chỉ có chấm than.

### 4.0a13 Bản 17: tối đa ba hàng, vuốt ngang (2026-12-25, chờ người dùng xem)

Người dùng chốt: bố cục thoáng như tab Khu phố của thôn; không dồn thành bốn hàng nhỏ; bỏ icon trước tên; bỏ nhãn nhóm («Mua bán», «Ăn ở, nghe chuyện»); lấy khung đó làm khung tên địa điểm; số người hiện giữa hình.

- Máy tính tối đa 3 hàng, điện thoại nằm ngang tối đa 2. Vừa màn thì phóng hình to nhất có thể; không vừa thì giữ cỡ theo chiều cao, chia đều các hàng rồi vuốt ngang (kéo, lăn chuột, hoặc mũi tên hai bên; mũi tên chỉ hiện khi bên đó còn nơi).
- Tên nằm trong khung nghiêng dưới hình; chấm than ở góc khung khi có việc. Số người ở giữa hình; nơi không có ai thì không ghi; nhà vắng ghi «đi vắng»; nền trống ghi giá.
- Mở bảng chi tiết: các nơi giữ nguyên chỗ, chỉ dời cảnh để thấy nơi vừa bấm (thay cách xếp lại của bản trước).
- Ba bậc cỡ hình (người dùng góp ý: «sàn sàn như nhau cả»; nơi thường giảm 10–20%): **lớn** = thế lực, quan phủ, nơi có quy mô (thương hội, đấu giá hội, Vạn Bảo tiền trang, tửu lâu, Thần Binh phường, Kiếm Các, võ quán, chùa, đình làng, bến tàu; Hoàng thành lớn nhất); **nhỏ** = Hắc thị, trà quán, nhà trọ rẻ, lò rèn nhỏ, bãi hái, nghĩa địa, nhà ở; còn lại **thường**. Cỡ tính theo diện tích hình. Danh sách đang đặt tay trong mẫu; vào game thì lấy theo thế lực và cấp của nơi đó.
- Thứ tự vẫn theo nhóm cũ, chỉ không ghi nhãn. Dạng danh sách rút gọn vẫn còn nhãn nhóm và icon.

### 4.0a12 Bản 16: trọn bộ kiểu truyện tranh (2026-12-25; người dùng góp ý tiếp, xem 4.0a13)

Người dùng: «kiểu truyện tranh trông khá ổn. thử bổ sung nền, trang trí xoay quanh loại đó».

- **Một bộ hình cùng nét** (`tools/anh/t308_truyen_tranh.py` → `demo/xem/truyen/`, 4,4 MB, 107 hình): 57 nơi chốn thôn và thành, 30 món đồ nghề, 10 tranh nền (mỗi tab một cảnh, thôn và thành khác nhau), 5 cành góc, 5 biểu tượng tab. Vẽ bằng Krea 2.
- **Nền** có màu thật, phủ sương màu giấy 30–46 % để nhà và chữ nổi lên; chữ tên có quầng sáng.
- **Nhãn nhóm** («Mua bán», «Rèn, thuốc»…) thành ô chú thích nghiêng viền mực kiểu khung truyện; dưới chân nhà là bóng mềm thay nét gạch.
- **Lời tả chia ba mức**: nhà ngói thường, nơi có màu mái riêng, nơi mộc (nhà tranh, lều, chuồng ngựa); dùng chung một câu thì nhà tranh bị kéo thành nhà ngói. Từ «camera», «photograph» trong lời tả làm hình ra ảnh chụp.
- Hàng «Kiểu hình» trong mẫu còn «Màu nước (cũ)» để so; sáu kiểu thử ở bản 15 giữ trong `demo/xem/kieu_nha/`, không nạp nữa.
- Đã xem 1280×800, 1920×1080, 812×375 (giả lập), năm tab × thôn/thành: đủ hình, bảng chi tiết và ngăn người chạy.

### 4.0a11 Bản 15: bảy phong cách nhà để chọn, trang trí tab bản đồ, «Sang tháng» lên trên (2026-12-25; người dùng chọn truyện tranh, xem 4.0a12)

Người dùng: «đẩy nút sang tháng lên trên, vẽ lại mấy tòa nhà theo nhiều phong cách, từ cổ trang, anime, chân thực, phác họa… hiện tại nhìn vẫn đang khá xấu, kiểu trung cổ thì cũng không nên cổ quá»; «nút sang tháng đang chiếm quá nhiều trọng tâm chú ý»; «ý mình là trang trí các tab bản đồ».

- **Bảy phong cách, cùng sáu nơi của Khu phố thôn:** cổ trang, anime, chân thực, phác hoạ, game vẽ tay, truyện tranh, phẳng. Đổi ngay trong mẫu ở hàng «Kiểu nhà» góc phải dưới (`&kn=co_trang|anime|thuc|phac|game|truyen|phang`); bảng so `demo/xem/kieu_nha/bang_so.jpg`. Kiến trúc chung: gỗ sáng, tường trắng, ngói xanh xám, đèn ấm trong cửa, còn mới. Vẽ bằng Krea 2, riêng anime bằng Anima (`tools/anh/t306_kieu_nha.py`). Giấy phép cần kiểm lại trước khi phát hành (Krea 2: miễn phí thương mại khi doanh thu dưới 1 triệu USD một năm).
- **Chưa đồng góc nhìn:** vài hình nhìn chếch chứ chưa chính diện; chọn kiểu xong thì vẽ lại cho cùng góc và vẽ đủ khoảng 60 hình còn lại.
- **Trang trí tab bản đồ:** mỗi tab có biểu tượng (cuộn bản đồ, đèn lồng, ấn ngọc, song kiếm, núi sông) và một cành ở góc cảnh (mai, dây đèn lồng, tùng, trúc, liễu với én); tab đang mở có hoa văn mây dưới tên, dưới hàng tab là dải hồi văn. Không rải hoa văn sang bảng và khung khác (`t307_hoa_van.py`, `demo/xem/net/hv_*`).
- **«Sang tháng»** ở góc phải trên, nền giấy viền mảnh, ngày tháng ghi nhỏ bên dưới; hết màu son. Số bạc chuyển về khung chỉ số. Nút gạt ▦/☰ xuống cạnh cụm phóng (điện thoại dùng nút danh sách bên trái).
- Đã xem 1280×800, 1920×1080, 812×375 (giả lập), đổi đủ bảy kiểu, năm tab, bảng chi tiết, ngăn người, vào trong, bản đồ, trận: không lỗi console, không thiếu hình.

### 4.0a10 Bản 14: nền cho mọi tab, hàng nhân vật thành nút «Người» (2026-12-25; người dùng góp ý tiếp, xem 4.0a11)

Người dùng: «bờ sông là 1 nút tương tự 1 địa điểm bình thường, hình sông kia có thể để thành nền ảnh… bổ sung nền cho các tab khác»; «mấy khung nhân vật chiếm diện tích thế nhỉ? đưa cho các sonnet ko context phản biện».

- **Bờ sông** là một nơi trong tab Ngoại vi (thôn: câu cá, qua sông, luyện võ trên cát; thành có thêm Bến tàu). Ngoại vi bày hàng như mọi tab.
- **Nền:** mỗi tab một tranh riêng, thôn và thành khác nhau (10 tranh, `mat_tien/nen_*.webp`, `t305 --nen`, `--nen_xuat`). Pha về màu giấy, nét đậm nhất còn khoảng 1/5, đứng yên khi kéo và phóng cảnh.
- **Ba Sonnet không biết ngữ cảnh** (người chơi mới, nhà thiết kế giao diện, người soát điện thoại; chỉ xem 5 ảnh bản 13). Cả ba: hàng nhân vật (918×98, khoảng 9 % màn máy tính, cao 78/375 trên điện thoại) lấy quá chỗ, mặt na ná nhau, không tên. Hai người muốn cất vào ngăn phải ở mọi cỡ; một người muốn cất trên điện thoại, máy tính thì giữ và cho thu gọn.
- **Đã làm theo:**
  - Nút «Người 30» góc phải trên, số đỏ là số người có việc; máy tính có thêm tối đa ba mặt đang có việc, bấm là gặp. Bấm nút mở ngăn phải: có tên, lọc (tất cả, có việc, quen, ngoài phố), xếp theo hảo cảm / cảnh giới / tên, ô tìm không cần dấu. Vào trong một nơi thì vẫn là hàng người ở đó.
  - Tab lên sát đỉnh; vùng nơi chốn cao thêm khoảng 100 px trên máy tính, 72 px trên điện thoại.
  - Mở bảng chi tiết thì cảnh xếp lại vào phần còn trống, không bị che hay cắt (điện thoại chỉ dời cảnh).
  - Nhãn nhóm chỉ ghi một lần, ưu tiên giữ một nhóm trên cùng hàng; bỏ số đỏ ở Lối tắt vì cộng trùng; điện thoại mở ở cỡ chữ đọc được, bỏ nút − +, còn «Vừa màn».
- **Phản biện nêu, chưa làm, cần người dùng quyết:** ghi rõ mỗi việc tốn bao nhiêu tinh lực; tách bạc khỏi ngày tháng; thêm chữ cho các nút tròn; thu nhỏ chân dung của mình; bỏ bản đồ nhỏ vì trùng nút bản đồ; dời «Sang tháng» sang góc phải dưới và hỏi lại khi còn nhiều tinh lực.
- Đã xem 1280×800, 1920×1080, 812×375 (giả lập); bấm hết mọi nơi, ngăn người (lọc, tìm, Esc, bấm ra ngoài), hồ sơ, vào trong rồi ra; không lỗi console, không thiếu hình. Chưa thử điện thoại thật.

### 4.0a9 Bản 13: tab Ngoại vi, tab Nhà võ giả (2026-12-25; người dùng sửa cách bày Ngoại vi, xem 4.0a10)

Người dùng: «thêm tab ngoại vi»; «không lẽ cho npc đi trộm mà người chơi lại không thể, nhưng chắc cho nhà của Võ giả với nhau thôi»; «mình nhớ có giới hạn số ô đất có thể thuê của từng vùng»; «Đất đai có thể để vào ngoại vi bên cảnh bờ sông, các bờ bãi». Thay hai tab Nhà dân và Đất đai của bản 12.

- **Ngoại vi:** một tranh cảnh ngoài thôn / ngoài thành có sông; ruộng, bãi hái, mỏ, nghĩa địa, bến đò (thành là bến tàu), bãi cát ven sông đứng đúng chỗ trên tranh. Kéo, phóng, bảng chi tiết, dạng rút gọn như các tab khác.
- **Nhà võ giả:** chỉ nhà có người luyện võ mới ghé, xin ở nhờ, lẻn vào trộm được. Dân thường không có nhà để bấm, chỉ tính vào số dân. Dòng «Lẻn vào trộm» ghi rõ có người ở nhà hay đang vắng.
- **Giới hạn nền nhà lấy đúng game** (`demo/he/nha_cua.js` `CF.nen`): thôn 8, trấn 20, thành 40; thế gia, chợ đen, căn cứ 8. Thuế đất mỗi tháng thôn 5 / trấn 15 / thành 30 bạc (`the_gioi/132`). Tab ghi «Nền nhà 6/8 đã có chủ», nền trống và nhà bỏ trống nằm cuối để mua. Giá nền trong mẫu 3600 bạc theo `NHA.gia()`; số hộ và nhà bỏ trống là giả.
- **Chưa tìm thấy giới hạn riêng cho ruộng đất:** giới hạn hiện có là cho nền nhà, và nền là mua rồi đóng thuế đất hằng tháng.
- **Khi đưa vào game phải làm thêm:** người chơi hiện CHƯA trộm nhà NPC được (`XH.trom` chỉ được gọi từ NPC, qua `DEN.tromNha`). Cần cho người chơi dùng chung luật đó, chỉ với nhà võ giả; NPC đi trộm cũng cần soát xem có nhắm nhà dân thường không.
- Hình thêm: `ben_do, ben_tau, bai_cat`, hai tranh nền `canh_thon, canh_thanh` (`t305 --canh`, `--canh_chon`).
- Đã xem 1280×800, 1920×1080, 812×375 (giả lập); bấm thử hết mọi nơi trong 5 tab × thôn và thành × hai dạng, không lỗi console, không thiếu hình. Chưa thử điện thoại thật.

### 4.0a8 Bản 12: khung A chia theo tab chức năng, có dạng rút gọn (2026-12-25; người dùng đổi hai tab cuối, xem 4.0a9)

Người dùng: «Theo khung A nhưng chia theo tab chức năng… đi trong nút không mất tâm lực… mỗi tab đều có thể kéo vuốt, phóng to nhỏ, hoặc thêm tab gần đây»; «có thể làm cả C toggle như hình thức rút gọn». Thay kiểu A–D của bản 11 (mã cũ ở commit `2db68761`).

- **Vì sao chia theo chức năng:** đổi khu không tốn tinh lực (`demo/dd/khu.js`), nên phường nào không ảnh hưởng quyết định. Tên phường chỉ còn là một dòng trong mô tả.
- **Năm tab, thứ tự cố định ở mọi nút:** Lối tắt (có việc, nhà bạn, đã ghim, vừa ghé) · Khu phố (mua bán; rèn, thuốc; ăn ở, nghe chuyện; luyện võ, tĩnh tâm) · Quan phủ & thế lực (hai nhóm) · Nhà dân (mỗi hộ một căn, mặt người trong nhà, người đi vắng thì mờ, người quen xếp trước) · Đất đai (lô thật trên lưới 14 × 7 ô: ruộng, bãi hái, mỏ, nghĩa địa, lô trống có giá). Số đỏ trên tab là số nơi có việc.
- **Số nơi thật (210 nút, phân nhóm thô; giữa / cao nhất):** thôn đất 4/7, phố 4/5, hành chính 2/2; trấn 1/3, 6/8, 5/7; thành 2/4, 8/13, 10/15. Nhà riêng của hộ chưa tính, nhiều nhất trong các tab.
- **Kéo, phóng:** mở tab ra là vừa màn (riêng Nhà dân ở cỡ đọc được, kéo để xem thêm). Chuột kéo, lăn để phóng; điện thoại một ngón kéo, hai ngón phóng; nút −, +, «Vừa màn». Phóng từ 145 % thì hiện thêm việc làm được dưới mỗi nơi. Vuốt không đổi tab, để khỏi nhầm.
- **Bấm một nơi:** bảng chi tiết bên phải (việc, người ở đó, ghim, vào trong); cảnh tự dịch sang trái nếu bảng che nơi vừa bấm. Esc hoặc bấm chỗ trống thì đóng.
- **Rút gọn:** nút gạt cạnh các tab (và nút danh sách góc trái) đổi sang danh sách + chi tiết, giữ nguyên tab.
- Mã: `demo/xem/mau_khu.js`; hình thêm `dan1–5, mo, nghia, hai` (`t305`). Mở thẳng: `?che=pho|thanh&tab=tat|pho|quan|dan|dat&gon=1`.
- Đã xem 1280×800, 1920×1080, 812×375 (giả lập, hai ngón giả lập), không lỗi console. Chưa thử điện thoại thật, chưa nối vào game.
- Còn phải bàn: giá, lưới lô và việc ở nhà dân trong mẫu là số giả; hỏi mua ruộng, thắp hương, rình trộm chưa chắc đã có cơ chế, kiểm trước khi đưa vào game.

### 4.0a7 Bản 11: nơi chốn là danh sách mặt tiền, bốn kiểu sắp xếp (2026-12-25; người dùng chọn A, đổi sang tab chức năng, xem 4.0a8)

Người dùng: «thử làm theo kiểu liệt kê đi. chia khu ra, khi bấm vào thì hiển thị list theo dạng chính diện. trực quan hóa nếu được, kiểu nhà thợ rèn thì hiện cái đe, nhà đan sư thì hiện cái lò, icon nhỏ nhỏ thôi», kèm hình các khung to nhỏ; sau đó «tự nghĩ vài phương án sắp xếp, hiển thị khác đảm bảo UI UX».

- Bỏ phố xiên 45° của bản 10. Mỗi nơi một mặt tiền nhìn thẳng riêng (48 hình) và một món đồ nghề nhỏ (29 hình): `tools/anh/t305_mat_tien.py` → `demo/xem/mat_tien/`. Không vẽ người trong cảnh, người chỉ ở hàng trên.
- Thôn chỉ còn một màn 12 nơi; thành 6 khu, 36 nơi. Dấu «!» son là nơi có việc.
- Bốn kiểu, đổi ở thanh «Xem mẫu» hoặc `?kieu=a|b|c|d` (`demo/xem/mau_khu.js`):

| Kiểu | Cách bày | Bấm tới nơi (trong thành) | Hợp / dở |
|---|---|---|---|
| A Khung theo khu | Tranh toàn thành → chọn khu → các khung to nhỏ, tự xếp vừa màn | 2, đổi khu bằng hàng thẻ | Đúng hình người dùng vẽ, dễ nhìn; phải nhớ nơi nằm ở khu nào |
| B Dãy phố | Một phố dài, nhà chung vạch đất, kéo ngang hoặc bấm thẻ khu | 1 và kéo | Có cảm giác đi phố, hình to; tìm nơi chậm nhất |
| C Danh sách | Trái: mọi nơi, theo khu hoặc theo việc; phải: hình, việc, người | 1, việc hiện luôn, không cần vào trong | Nhanh nhất khi quen; ít không khí nhất |
| D Cả nơi một màn | Mọi khu cùng lúc, hình nhỏ | 1 | Thấy hết nơi có việc; hình nhỏ, điện thoại phải cuộn dọc |

- Điện thoại nằm ngang: khung chỉ số ép thành thanh mỏng sát đáy (tên ẩn, ba thanh nằm ngang), nếu không sẽ che hàng nơi dưới.
- Đã xem 1280×800, 1920×1080, 812×375 (giả lập), không lỗi console; chưa thử điện thoại thật; chưa nối vào game.

### 4.0a6 Bản 10 [ND 2026-12-24: «map to còn ngợp», «thôn cũng ngợp, quá nhiều chi tiết thừa, đường nhỏ», «cây, nhà dồn tất một kiểu»] (thay cả cách bày phố của bản 5–9)

> **Người dùng KHÔNG duyệt bản 10** (2026-12-24): nhà quay xéo 45° trong khi đường nằm ngang nên hướng nhà sai; quá đồng điệu; các phường giống hệt thôn. Người dùng đang nghiên cứu tiếp. **Hướng tách khu** (thành chia phường, thôn chia màn) thì người dùng thấy «khá đáng cân nhắc»: giữ lại để bàn tiếp, chưa chốt. Bản sau: mỗi khu một bố cục và nét riêng, nhà cùng hướng với đường. Chưa đưa vào game, chưa làm bản 11 khi chưa có hướng của người dùng.

- **Mỗi màn một con đường rộng, tối đa 7 nơi, vừa trọn màn hình, không kéo, không phóng.** Hàng trên nhiều nhất 4 nhà, hàng dưới nhiều nhất 3 nhà, góc trái dưới để trống cho khung người chơi. Mỗi nhà hàng trên có lối nhỏ nối ra đường.
- **Bỏ hết thứ chỉ để trang trí:** nhà dân phụ, ruộng, xe hàng, quảng trường, suối, tường thành. Chỉ còn nhà bấm được, 6–9 cây ở khe trống và nhiều nhất 6 người đứng ngoài đường (ưu tiên người có việc, rồi người quen).
- **Nơi đông thì chia nhiều màn.** Thôn 12 nơi: Đầu thôn, Xóm dưới. Thành 36 nơi: Hoàng thành, Phường Chợ, Phường Hoa Nguyệt, Phường Bách Nghệ, Phường Võ, Phường Dân. Các ngõ, xóm nhỏ trong thành gộp bớt. Hai đầu đường có nút sang màn bên cạnh.
- **Tranh toàn thành** là màn đầu khi vào thành: sáu phường, mỗi phường ghi số người và số việc, bấm để vào. Về lại bằng nút «Toàn thành», bản đồ nhỏ hoặc Esc.
- **Danh sách «Nơi ở đây»** gồm mọi nơi của cả nút, xếp theo màn, bấm là vào thẳng, khỏi qua tranh.
- **Hàng người** ở cạnh trên chỉ gồm người của màn đang xem; ở tranh toàn thành thì đủ cả thành.
- **Mỗi loại vật một mảng màu:** đất và đường gần như trơn, cây là mảng xanh lá mềm ít nét, mái ngói xanh chàm, mái tranh vàng, tường trắng. Nhà đã gộp bớt nét ngói nhỏ. Đường rộng gấp khoảng ba lần bản 9 (7,6 ô).
- **Điện thoại:** tháng, bạc, «Sang tháng» nằm ngay trên khung người chơi để không che nhà.
- Hình: `t303` (tranh toàn thành, `toan_thanh.webp`), `t304` (cây `c_*`, nhà `n_*` từ `x_*`).
- **Khi đưa vào game:** số màn của một nút tính từ số địa điểm (7 nơi một màn); cần quy tắc xếp địa điểm vào phường theo loại, chỗ cho nơi mới xây và nơi bị phá. Mỗi thành hoặc kiểu thành cần một tranh toàn thành; trong mẫu mới có một tranh.

### 4.0a5 Bản 9 [ND 2026-12-24, theo nhận xét của Gemini do người dùng gửi, và «nhà đang to quá»] (thắng các bản trước ở các chỗ này)

- **Cỡ nhà:** cỡ phóng mặc định của thôn từ 27 xuống 38 ô phố mỗi bề ngang, thành lớn từ 30 xuống 42 (điện thoại 33), số tạm. Nhà nhỏ đi khoảng 3/10, một màn thấy gần cả thôn. Người vẽ cao thêm so với nhà (1,25 → 1,42 ô) để vẫn nhìn ra.
- **Tách lớp cảnh:** đất hạ một nấc màu, đường giữ sáng; chân nhà, tường, cây, người có bóng tiếp đất. Vẽ thẳng vào nền đất, không phải lớp phủ màn hình.
- **Dấu nhận ra địa điểm:** mỗi loại nơi có một chữ và một màu, dùng chung cho cờ hiệu treo trước nhà, ô dấu trên nhãn và bản đồ nhỏ (`CANH.HIEU`). Lò rèn có khói. Nhà dân, ruộng, đất trống không treo cờ.
- **Nhãn nơi** là biển gỗ sẫm: ô dấu, tên, số người, chấm đỏ nếu có việc. Nhìn xa thì chỉ còn ô dấu và số người, rê chuột mới hiện tên.
- **Khung điều khiển nền gỗ sơn sẫm** (hàng người, khung người chơi, thời gian, toạ độ, viền bản đồ nhỏ). Hồ sơ, menu, trò chuyện, khung việc trong địa điểm vẫn là giấy và nét cọ của bản 8.
- **Hàng người** có lọc «Tất cả / Có việc / Quen» kèm số; người có việc mang dấu «!» đỏ. Thứ tự vẫn là hảo cảm, cảnh giới, tên. Vào hoặc ra địa điểm thì trở về «Tất cả».
- **Người chơi:** mỗi chỉ số một dòng gồm tên, thanh mảnh, số; tách khỏi chân dung. «Sang tháng» bớt gắt.
- **Người ngoài phố** (hình tạm): người quen giữ màu, người lạ áo nâu nhạt, khách giang hồ áo sẫm. Tên và vòng mực dưới chân chỉ hiện khi rê chuột; người chơi luôn có vòng son.
- **Không theo nhận xét:** NPC có động tác nhàn rỗi và bớt tim đỏ (người dùng đã chốt đứng yên, tim đỏ và song kiếm); thanh «Thôn / Thành lớn / …» là nút chuyển màn của bản mẫu, không có trong game, nay ghi rõ «Xem mẫu».
- **Khi đưa vào game:** phố đứng yên nên vẽ sẵn cảnh ra một ảnh đệm rộng hơn màn hình, kéo thì chỉ dời ảnh. Mẫu đang vẽ lại cả cảnh: thành lớn 1920×1080 khoảng 40 ms một khung, kéo còn khựng.
- **Còn để khi làm nhân vật mới:** dáng, mũ, vũ khí, vạt áo khác nhau theo vai trò và cảnh giới. Chân dung còn 29 mặt nên thành đông vẫn lặp.

### 4.0a4 Bản 8 [ND 2026-12-24]: một kiểu thủy mặc, người đứng yên, việc ở giữa màn hình (thắng các bản trước ở các chỗ này)

- **Người ngoài phố đứng yên**, rải dọc đường, quanh quảng trường và ngã phố. Không còn ai đi lại nên phố chỉ xếp lớp một lần.
- **Thời gian, bạc và «Sang tháng»** nằm cạnh khung người chơi, trái dưới. Phải trên chỉ còn ba nút menu. **Hàng người canh giữa** cạnh trên.
- **Bên trong địa điểm:** không vẽ người trong cảnh, chỉ có hàng người lọc theo nơi ở cạnh trên. Tên nơi, các việc (kèm giá) và «Ra phố» nằm trong một khung **giữa màn hình**.
- **Một kiểu hình cho mọi màn:** mực, giấy, một màu son. Khung là nét cọ trên nền giấy; mục đang chọn và nút chính là vệt mực; nút nguy hiểm hoặc quan trọng («Tấn công», «Sang tháng») là vệt son; nút tròn là vòng mực. Không bo góc, không khối tối trong suốt. Đường phố là nền đất vẽ mực, mép khô không đều; thành có thêm nét phiến đá. Cảnh phố và cảnh bên trong dùng chung một bộ lọc màu.
- **Không phủ lớp nào lên toàn màn hình** (giấy, mờ mép): cảnh phải hiện rõ, nền giấy chỉ nằm trong khung và menu. Lớp mờ sau menu và khung trò chuyện vẫn giữ.
- Hình: `tools/anh/t302_net_muc_giao_dien.py` → `demo/xem/net/`.
- Chưa theo kiểu này: hình món đồ trong túi (biểu tượng màu), hình người xanh, nền cỏ của trận.

### 4.0a3 Bản 7 [ND 2026-12-24]: góc màn hình, xếp lớp, người ngoài phố, bên trong địa điểm (thắng các bản trước ở các chỗ này)

- **Góc màn hình:** bản đồ nhỏ trái trên, tuỳ chọn xếp dọc ngay dưới bản đồ. Hàng người chạy từ mép phải bản đồ, cao bằng bản đồ, **không ghi tên** (rê chuột mới hiện; tên có trong bảng người, hồ sơ). Người chơi ở **trái dưới**, hình tràn khỏi khung, cạnh là tên, cảnh giới, khí huyết, tinh lực, nội lực, bạc; bấm hình mở menu. Phải trên chỉ còn tháng, «Sang tháng», ba nút menu. Toạ độ phải dưới. Lúc trò chuyện thì khung người chơi ẩn, người nói chuyện cao khoảng nửa màn.
- **Xếp lớp người và nhà:** không so với trọng tâm nhà, vì nhà dài hoặc sân rộng sẽ sai ở hai đầu. So theo **nền nhà** (hình chữ nhật trên mặt đất): A nằm sau B khi A kết thúc trước chỗ B bắt đầu, xét trên trục x hoặc trục y của phố. Người là một điểm. Nhà và cây xếp một lần lúc dựng phố; người đi lại chỉ chèn vào giữa, ngay sau vật cuối cùng nằm sau lưng họ. Luống rau, đường là mặt phẳng, luôn nằm dưới. Người không đi vào nền nhà. Tên người vẽ trên cùng nên không bị mái che.
- **Người ngoài phố:** mỗi người thuộc một địa điểm; khoảng 27 % (số tạm) đang ở ngoài, chọn theo tháng nên trong tháng không đổi. Ba phần tư số đó đi dọc đường, còn lại đứng ở quảng trường và ngã phố. Đây chỉ là **chỗ đứng để hiển thị và gặp mặt**: luật thế giới vẫn tính họ ở địa điểm của mình. Số ghi cạnh tên địa điểm là số người đang ở trong. Chỉ người quen hiện tên ngoài phố.
- **Bên trong địa điểm:** bấm nhà hoặc nhãn thì vào thẳng, không qua hộp nhỏ. Nền là cảnh có sẵn của game (`anh_nen/trong/`, 44 cảnh), người ở đó đứng hàng dưới, thanh đáy có tên nơi, các việc làm được, «Ra phố» (Esc cũng ra). **Hàng người ở cạnh trên và bảng người chỉ còn người ở nơi đó**; ra phố thì lại đủ cả nút. Ngoài phố, bảng người có thêm bộ lọc «Đang ngoài phố». Bản đồ lớn vẫn dùng hộp nhỏ.

### 4.0a2 Bản 6 [ND 2026-12-24]: cỡ chữ, chân dung mộc, hồ sơ trước trò chuyện (thắng §4.0, §4.0a, §4.0b ở các chỗ này)

- **Bấm vào người** (ở hàng trên, trong bảng người, ngoài phố) thì mở **hồ sơ**. Nút «Trò chuyện» trong hồ sơ mới mở khung trò chuyện; từ khung đó bấm hình hoặc «Xem hồ sơ» để quay lại.
- **Khung trò chuyện** trải hết bề ngang ở đáy. Người đứng bên trái, hiện tới thắt lưng, tràn lên khỏi khung; cảnh phía sau tối và nhoè. Bấm ra ngoài, nút «Thôi» hoặc Esc thì đóng.
- **Thẻ người** (hàng trên và bảng người) chỉ gồm ảnh nửa người và tên ở dưới. Hảo cảm ghi góc trái trên ảnh: **tim đỏ kèm số**; cừu hận: **song kiếm đen kèm số**; người lạ ghi «lạ». Cảnh giới ghi ở đáy ảnh, chưa biết thì «chưa rõ». Nghề và nơi ở chuyển vào hồ sơ.
- **Chân dung mộc:** bỏ ảnh nền từng nơi, mọi người dùng chung một nền giấy cũ có núi mực rất nhạt. Hình lọc bớt bóng, gộp mảng màu, hạ màu, thêm thớ giấy, giữ nét mực (`tools/anh/t301_chan_dung_moc.py`, ra `demo/xem/cd/`, lấy từ lớp gốc nên dài tới thắt lưng). `demo/thon/cd/` giữ nguyên.
- **Cỡ:** chữ trong hồ sơ 14,5–17 px (điện thoại 14–15 px). Màn lớn hơn 1280×760 thì khung, chữ, hình phóng theo, tối đa 1,7 lần. Điện thoại: hồ sơ cuộn dọc, hàng nút cuộn ngang, «Tấn công» ghim bên phải.

### 4.0a Bản 5 [ND 2026-12-24]: phố góc xiên, hàng người, chân dung nét mới (thắng bản 4 ở ba chỗ này)

**Phố bên trong nút.** Bản 4 mọi nhà quay một hướng, xếp như khay nên trông dị. Cách bố cục rút từ phố chéo của Kiếm Hiệp Tình Duyên, Kiếm Võng 2 và các bản đồ cổ trấn vẽ tay (chỉ học cách xếp, không chép hình):
- Góc xiên 45°, đường chạy theo hai trục xiên, cắt nhau ở quảng trường có giếng. Mỗi khu là một ô phố giữa bốn đường.
- Nơi bấm được đứng ở hai mép khu nhìn thấy được, cửa quay ra đường của mép đó. Mép dưới phải dùng hình lật gương, nên hai hướng mái đan nhau.
- Phía trong khu lấp bằng nhà dân phụ, vườn rau, xe hàng, cây; chỗ lấp không có nhãn, không bấm được. Mỗi nơi lùi vào một khoảng khác nhau để mép phố không thẳng tắp.
- Thôn: 4 khu, sông và cầu ở rìa, ngoài khu là nhà lẻ, ruộng rau, cụm cây. Thành: 12 khu, có tường và cổng ở mỗi đầu đường, chứa đủ 40 nơi. Nơi đông hơn thì tăng số khu, không dồn nhà nhỏ lại; hết chỗ thì mã báo lỗi chứ không lặng lẽ bỏ sót.
- Hình: `tools/anh/t300_nha_xien_2d.py` dựng khối thô rồi máy vẽ tô, 20 hình `demo/xem/hinh2d/x_*`. Hiện mỗi nhà có một hướng gốc và một hướng lật gương, cửa luôn ở mặt nhìn thấy. Muốn đủ bốn hướng cho cùng một nhà thì dựng mô hình 3D rồi chụp [ND gợi ý]; game vẫn chỉ vẽ ảnh nên nhẹ như nhau.

**Hàng người ở đây** (cạnh trên, chỉ khi đứng trong nút): một hàng mặt nhỏ, số người còn lại nằm ở nút cuối, bấm thì sổ bảng đủ người. Xếp theo hảo cảm, rồi cảnh giới, rồi tên; trong bảng đổi được cách xếp và lọc «chỉ người quen». Người chưa rõ cảnh giới xếp sau người đã rõ, ghi «chưa rõ», để thứ tự không làm lộ. Vạch màu dưới mặt cho biết quen, bạn hay ghét. Bấm mặt thì mở hộp nói chuyện.

**Chân dung** dùng bộ nét mới của thôn Thanh Hà (`demo/thon/cd/`: người nền trong đặt lên nền nơi ở) ở hàng người, góc nhân vật, hộp nói chuyện, menu lớn. Hiện có 29 mặt nên thành đông phải lặp mặt; vào game cần bộ ghép lớp nét mới (nguồn lớp: `tools/anh/ghep_thu/xuat_thon.py`) thay `ghep.js`. Hình người đứng ngoài phố là hình tạm, chờ nhân vật dựng 3D.

### 4.0b Menu lớn cho người chơi và NPC [ND phác, Claude nhóm]
Nguồn: `190-kiem-ke-menu.md` (105 thông tin người chơi, 36 thông tin NPC, 62 dòng hành động với NPC, 69 dòng hành động của mình).

**Khung chung.** Trái: các thẻ; đáy cột trái là một ô riêng: người chơi thì **Mô phỏng**, NPC thì **Tỉ thí**. Phải trên: hình người, tính cách, thế lực hoặc thân phận, định hướng, danh tiếng, trạng thái (cải mệnh, đan, thương, mang ơn), tin. Phải dưới: chỉ số sáu cột. Đáy: hàng hành động; NPC có **Tấn công** tách ở góc phải.

| Thẻ người chơi | Gom gì (số dòng ở bản kiểm kê, bảng 1 và 4) |
|---|---|
| Nhân vật | 14–28, 29–44, 53–59, 98; Thể hiện, ẩn thân, binh khí chủ tu |
| Túi đồ | 72–76; đeo, tháo, dùng, pháp bảo |
| Công pháp | 77–80; vận, chú tâm, bình cảnh, xếp trận |
| Tu hành | 45–52, 89–90, 102; tu, phá quan, luyện hoá, cải mệnh |
| Quan hệ | 60–62, 81, 97; người, thù, lời hẹn, thế lực |
| Nhà, tiền | 63–71, 91, 93–96; nhà, mức ăn, nợ, vốn, hộ vệ, nghề |
| Nhiệm vụ | 13, 82; Thiên Cơ, việc đã nhận, việc có thể nhận |
| Nhật ký | 83–88, 101; nhật ký, tin, sổ biết |

**Đạo tu bị xoá.** Việc phải làm ở một chỗ (chợ, đấu giá, tiền trang, thuê phòng, luyện đan, săn, bảng huyện nha) dời về hộp của địa điểm đó; phần còn lại vào các thẻ trên.

| Thẻ NPC | Gom gì |
|---|---|
| Nhân vật | hình, tính, thân phận, chí hướng, nơi ở, trạng thái, chỉ số. Chưa biết thì «?»; biết qua lời đồn ghi «nghe nói», ước lượng ghi «~» |
| Công pháp · Đồ mang | chỉ phần đã biết và nguồn |
| Quan hệ | người nhà, thái độ với người khác |
| Chuyện cũ | việc giữa hai người và điểm từng lần (`p.qhL`), tin về họ |

| Nhóm hành động | Gồm |
|---|---|
| Nói chuyện | mở hộp nhỏ: chào, hỏi thăm, dò hỏi, xin lỗi |
| Tặng | biếu quà, mời rượu |
| Kết duyên | kết nghĩa, bái sư, đạo lữ, cầu hôn; đã thành đôi thì song tu, có con |
| Hẹn gặp | hẹn tháng sau |
| Nhờ | chỉ giáo, thỉnh giáo, học nghề, rủ săn, đi bí cảnh, hộ vệ, xin bạc, chữa thương |
| Giúp họ | chữa, rèn, luyện đan, giao đồ |
| Ám muội | đoạt vật, mê dược, rắc hương |

**Nói chuyện thường** là hộp nhỏ dưới màn hình, 2–5 câu chọn; **bấm hình người để mở menu lớn**. NPC tự tìm tới, chặn đường, sau trận cũng dùng hộp này và chỉ hiện các câu trả lời của việc đó. Hành động chưa làm được thì mờ và ghi lý do; lý do không được lộ điều chưa biết (nút Bái sư nay chỉ hiện khi họ hơn một đại cảnh giới, tức là lộ cảnh giới).

**Chưa có trong game mà phác có:** người chơi chủ động tỉ thí (nay chỉ NPC rủ), truyền công, chiêu mộ, giới thiệu người, hỏi mua đồ của NPC. Tỉ thí nên thêm khi làm menu vì nó có ô riêng; bốn việc kia cần bàn cơ chế.

**Phải làm trong mã:** một sổ đăng ký hành động chung `{nhóm, thứ tự, điều kiện, lý do khoá, giá, chạy}`. Nay nút gắn bằng ba đường (chuỗi cố định, `NM.nut` bọc chồng, khoảng tám `MutationObserver`).

**Thấy khi kiểm kê, chưa sửa:** mục «Hấp thụ / lĩnh hội» có thể không bao giờ hiện (`tu_hanh.js:609` chỉ giữ phần sau tiêu đề «Đột phá»; suy từ mã, chưa chạy thử); ô đổi thế lực, nút «Đột phá thử», tag ẩn dạng mã thô còn trong Hồ sơ.

**Kéo theo [Claude, chờ duyệt]:** 7.2 đang định đưa trận 3D vào game. Nếu trận cũng nhìn 2D thì giữ luật và máy quay của trận 3D, thay nền và vật bằng tranh; phải thử xem bộ động tác xương có hợp không trước khi làm 7.2.

### 4.0c Bản 2, bản 3 (cũ; còn dùng chỗ nào không trái bản 4)
**Bản mẫu bấm được:** `demo/xem/mau_giao_dien.html` (dữ liệu giả, không nối luật). Ba ảnh SVG và cỡ ghi ở §4.1–§4.3, §5.5 là bản 1, đã bị chê quá to; chỗ nào khác mục này thì bỏ.

| Người dùng nói | Bản mẫu làm |
|---|---|
| Item, nút quá to | Thanh trên 28 px; nút góc 34 px (điện thoại 38); dòng danh sách khoảng 23 px (điện thoại khoảng 31); chữ 12–13 px |
| Mục menu nằm trong menu, chỉ hiện sau khi bật lên, không nằm ở màn gốc | Màn gốc chỉ có cảnh, thanh trên, cột năm biểu tượng, nút Sang tháng. Bỏ danh sách Việc / Người thường trực: bấm một địa điểm thì hộp nhỏ hiện Việc và Người của nơi đó |
| Bản đồ ô nhìn chéo như trận, để dễ tả vị trí, thay vì mái nhà | Phố, bản đồ ô, trận dùng chung máy quay của trận 3D (`thu_tran_3d/ve.js`: nghiêng 0,72, ống kính 36). Có công tắc so «chỉ bãi đất» và «có nhà» |
| Địa điểm kẻ ô vuông, đường vuông vắn, bãi đất xây nhà rõ | Phố trên lưới ô; đường chính, đường ngang thẳng; mỗi nhà một lô có tường, cổng quay ra đường; còn lô trống |
| Ô hành trang quá to; chất lượng là nền nhẹ | Ô 42 px (điện thoại 44), sáu ô một hàng; nền màu nhạt theo bậc, bỏ viền và chấm |
| Thông tin để bên trái; bình thường hiện đủ dạng danh sách, bấm mới bật chi tiết | Ngăn mở bên trái, danh sách đủ; bấm một dòng hoặc món thì hộp nhỏ bật cạnh nó |
| Vật phẩm có «Tất cả» rồi mới chia mục | «Tất cả» đứng đầu và mở sẵn |
| Nhân vật trong trận thu nhỏ bớt | Cao 1,7 thay 2,5 (nhỏ đi khoảng 1/3), có nút so với cỡ cũ |

**Bản 3 — chỗ đặt trên màn gốc [ND 2026-12-24], thay cột năm biểu tượng và thanh trên của bản 2**

| Góc | Có gì |
|---|---|
| Phải trên | Chân dung tròn, tên, cảnh giới, ba thanh (khí huyết, tinh lực, tu vi), bạc. **Bấm chân dung mới mở menu Nhân vật** (Tổng quan, Quan hệ, Tiếng tăm, Nhà) |
| Dưới chân dung | Hàng nút tròn nhỏ, mỗi nút một menu riêng: Hành trang, Công pháp, Tu hành, **Sổ thiên cơ**, **Nhiệm vụ**. Chấm đỏ là có cái mới |
| Trái trên | Bản đồ nhỏ (bấm để qua lại phố và bản đồ ô), nút Tuỳ chọn, nút Bản đồ |
| Phải dưới | Toạ độ, tên nơi, tháng; nút Sang tháng ngay trên |
| Trái | Ngăn thông tin, chỉ khi đã mở |

Nhiệm vụ là nút mới, chỉ gom việc đã có (mục tiêu Thiên Cơ, việc đã nhận, nợ), không thêm cơ chế. Bản đồ nhỏ giữ lại, trái với §3.2 ghi bỏ.

**Địa điểm chiếm nhiều ô [ND]:** trong mẫu thôn 2×2, trấn 3×3, thành 5×4 (tạm); có tường bao, cổng, nhà bên trong. Bước vào ô nào của cụm cũng là tới nơi [Claude]. Mã hiện nay một nơi một ô, nên khi làm phải: xếp cụm không đè nhau, không đè sông và đường của nơi khác; giữ nguyên giờ đi giữa các nơi; ổ thú, điểm tài nguyên đang nằm trên ô bị chiếm thì dời. Mã 4.5 (`he/the_gioi_o.js`) cũng coi mỗi nơi là một ô (`OBD.nut`, `OBD.nutO`): sửa cả chỗ tìm lối tắt, chặn đường, đặt dấu quanh nơi.

**Tham khảo** (xem ảnh chụp, không chép hình):
- *Quỷ Cốc Bát Hoang:* bản đồ kẻ ô, vùng nhìn thấy sáng, ngoài tầm xám; thông tin nằm ở góc, giữa màn trống; bấm mới mở bảng lớn kiểu cuộn giấy; đường sẽ đi vẽ thành vạch vàng. Mẫu đã lấy phần sáng và xám; vạch đường đi nên lấy khi làm bản đồ.
- *Võ Lâm Truyền Kỳ 1 Mobile:* chân dung và thanh ở một góc, bản đồ nhỏ có toạ độ ở góc đối diện, nút kĩ năng tròn ở phải dưới.

**Kéo theo [Claude, chờ duyệt]:**
- Bản đồ ô vẽ bằng three.js như trận, **không dùng Pixi**; bước 4.6 đổi theo. Three.js phải kèm trong game, không tải từ mạng.
- Câu 3 (danh sách Việc ở phố chính) và câu 4 (hình phố) ở §9 coi như đã trả lời theo bảng trên. Số lần chạm ở §3.4 phải đếm lại: làm một việc trong nhà là 2 chạm (nơi → việc).
- Nền nhạt thay viền và chấm thì người mù màu khó phân biệt bậc; tên bậc luôn ghi trong hộp chi tiết.
- Nút và dòng trên điện thoại (38 px, 31 px) nhỏ hơn mức 44 px ở §5.5; phải thử tay trên máy thật rồi mới chốt.
- Bố cục phố từng nơi sinh từ danh sách địa điểm đang có: chia lô trên lưới, tất định theo mã nơi; hoàng thành nhiều địa điểm thì chia khu.

### 4.1 Hai khuôn, một mã
Chọn khuôn theo **chiều cao điểm ảnh thật**, không theo loại máy.

| | Rộng (cao ≥ 600) | Hẹp (cao < 600) |
|---|---|---|
| Dùng cho | 1280×800, 1920×1080, Steam Deck | 812×375, 800×360, 915×412 |
| Thanh trên | 48 px | 40 px |
| Năm nút | hàng dưới, 94×72 | cột phải, 72×67 |
| Danh sách bên phải | rộng 388 | rộng 298 |
| Ngăn | trượt ra 480–640, cảnh vẫn thấy | chiếm hết trừ thanh trên và cột nút |
| Chữ thân bài | 15–16 | 14–15 |

- Màn hẹp thấp hơn 375 (800×360): năm nút co còn 64 px mỗi nút, danh sách cuộn. Đây là cỡ nhỏ nhất phải chạy được.
- Chừa mép an toàn cho tai thỏ và thanh cử chỉ bằng `env(safe-area-inset-*)`.
- Màn rộng hơn 16:10: cảnh nở ra, danh sách giữ bề rộng.
- Cỡ chữ có ba mức ở Menu: 90 %, 100 %, 120 %.

### 4.2 Nơi chốn

![nơi chốn trên máy tính](190-noi-chon-pc.svg)

Điện thoại: khung **A** của ảnh dưới.

- **Cảnh** ở trái: nhà, tên nhà, người đứng ngoài phố. Bấm nhà là vào. Không còn gì đè lên trừ thẻ mục tiêu (máy tính).
- **Việc**: ở phố chính, xếp nhóm theo địa điểm; trong một nhà thì chỉ việc của nhà đó. Mỗi dòng: tên việc, một câu tả, giá và tinh lực. Việc khoá xếp cuối nhóm, nói rõ lý do.
- Bấm một việc của nhà khác = đi tới nhà đó bằng `ddDi` rồi mới làm bằng `ddChay`. Mọi luật cửa, phí vào, bị chặn cổng giữ nguyên. Nơi có phí vào thì dòng việc ghi «vào cửa N bạc». Bị chặn giữa chừng thì dừng, không làm việc.
- **Người**: nhóm «Người quen», «Ở phố», «Trong các nhà». Người chưa quen ở trong nhà chỉ hiện số («Chợ làng: 3 người lạ»), không lộ tên. Mã hiện cũng đã cho thấy số người ở mỗi nhà.
- Nút **Sang tháng** ở đáy danh sách, ghi số tinh lực còn dư.
- Nút có tới 33 địa điểm: nhóm gập lại; chỉ mở sẵn nơi đang đứng, nơi có việc mới và nơi mục tiêu nhắc. Thành chia khu thì theo khu đang xem.

### 4.3 Các màn điện thoại

![sáu màn điện thoại](190-dien-thoai.svg)

**Bản đồ (B).** Kín màn. Hai mức xem trong một màn: ô và toàn cảnh. Chọn nơi thì thẻ ở đáy ghi số ô, tinh lực, tin về đường đi; nút «Đi». Khi đang đi, «Đi» thành «Dừng». Chạm và chụm như `ui/ban_do_o.js` đang có. Lớp vẽ Pixi làm ở bước 4.6 (`173` O5). Máy tính: cùng bố cục, thẻ chọn nằm ở cột phải.

**Tu hành.** Phía sau là nhân vật ngồi thiền giữa cảnh nơi đang tu, luôn thấy. Lúc không có bài: bên phải là ba thẻ Cảnh giới, Công pháp, Xếp chiêu; bên trái là nhân vật, cảnh giới và các thanh tu vi. Lúc vào bài: bảng bên phải và năm nút **lui đi**, cảnh tối xuống, trò hiện quanh nhân vật (§4.4).

**Hành trang (D).** Lưới món ở trái, chi tiết ở phải. Mỗi ô có viền màu phẩm và 1–5 chấm. Chi tiết luôn so với món đang dùng, ghi cảnh giới đeo được, nơi bán.

**Công pháp.** Cùng khuôn với Hành trang: danh sách chia ba loại (tâm pháp, công pháp, võ kĩ); chi tiết có tầng, bản màu gì, hồi chiêu, xung khắc, và nút Vận, Chú tâm. Phẩm (thuộc về tên) ghi bằng **chữ**, màu chỉ nói về **bản** đang có, theo `189`.

**Sổ, thẻ Tin (E).** Bốn nhóm, từ gần tới xa:
1. *Dính tới bạn*: tin có tên bạn, người quen, kẻ thù, thế lực của bạn, việc đang nhận. Mỗi tin một nút «Xem người», «Xem nơi» hoặc «Xem việc».
2. *Nơi đang ở*: gộp theo loại, ví dụ «3 người rời làng».
3. *Thế lực*: tranh địa bàn, đổi chủ.
4. *Thiên hạ*: gộp, đóng sẵn.

Dấu «MỚI» chỉ có ở hai nhóm đầu. Tin sai, tin cũ vẫn gạch như hiện nay. Đây chỉ là cách xếp: không bỏ tin, không đổi luật lan tin. Dùng lại bộ lọc `STY.locTin`.

**Sổ tay.** Tìm theo người, nơi, thế lực, thú. Chỉ hiện điều đã biết.

**Trận (F).** D09 chỉ giữ chỗ và quy ước cỡ, màu; luật và nút theo `181` §3.8, làm ở đợt 7. Khác các màn khác: không có thanh trên và năm nút. Cần gạt trái, cụm nút phải, nút dừng góc trên phải. Bảng dừng có bốn lựa chọn.

**Hộp thoại.** Chân dung trái, lời nói và lựa chọn phải; năm nút và danh sách lui đi. Lựa chọn chia nhóm: *Trò chuyện* (chào, chuyện, dò hỏi), *Giúp nhau* (quà, nhờ, mời rượu, thuê, hẹn), *Gây hấn* (gập sẵn). Mỗi hộp tối đa **một** nút đỏ; việc không quay lại được dùng viền đứt và chữ nói rõ hậu quả. Quan hệ của người này với người khác chuyển vào Sổ tay, hộp thoại chỉ giữ người mà bạn quen.

### 4.4 Sáu trò nhỏ quanh nhân vật

Khung **C** của ảnh trên, theo phác thảo của người dùng (`185-phac-thao-noi-mau.png`).

**Khung chơi.** Vùng chơi 16:9 đặt giữa màn, trong suốt, không viền; nhân vật ngồi ở giữa. Máy tính và điện thoại dùng cùng một vùng 16:9 nên cùng một đề. Trên màn 812×375 vùng này là 667×375. Mã hiện dùng khung gần vuông (`TRO.D.ti_le`), nên phải đổi tỉ lệ và sinh lại đề; ca kiểm cũ của trò sẽ đổi mốc.

**Trong lúc chơi** chỉ còn ba thứ của giao diện: vạch thời gian ở mép trên, tên bài, số khớp. «Thôi» chỉ có ở lượt thử tay, như mã hiện nay.

**M4 nối màu** [ND phần luật chính; số là Claude]
- Cặp nút hiện lần lượt theo nhịp người dùng tả: đỏ, 2 giây sau vàng, 1 giây xanh lá, 2 giây hồng, 1 giây lam hiện và đỏ mất.
- Nét vẽ tự do, mảnh 3 px. Nét đang vẽ cắt qua dây còn tồn tại thì tan thành mực, phải vẽ lại từ đầu nút.
- Dây đã nối ở lại tới khi cặp của nó hết giờ. Cặp hết giờ mà chưa nối thì mất phần điểm của cặp đó, không trừ thêm.
- Nút vẽ 40 px, vùng chạm 48 px. Mỗi màu đi với một hình (thoi, vuông, tam giác, tròn, lục giác) vì đỏ và xanh lá khó phân biệt với người mù màu.
- Trước khi cho cặp mới hiện, máy dò trên lưới thô xem còn đường nối không; không còn thì đổi chỗ. Người chơi vẽ dây vòng vèo vẫn có thể tự chặn mình, đó là phần khó của bài.

**M6 vẽ theo nét** [ND phần luật chính]
- Nét được vẽ ra trong thoáng chốc bên trái hoặc phải nhân vật, người chơi vẽ lại đè lên chỗ đó khi nét đang tan. Hết nét này tới nét khác, 4–6 nét (tạm). Điểm là trung bình.

**M1, M2, M3, M5** [Claude, `185` §3.13, chưa duyệt]

| Trò | Quanh nhân vật |
|---|---|
| M1 vòng sáng | Vòng co về đan điền, có lúc hai vòng chồng nhịp |
| M2 kéo theo mạch | Đường mạch sáng dần trên thân, tắt sau tay kéo. Hình ngồi phải cao ít nhất 300 px để hành lang 44 px không chồng nhau; bài này phóng hình to hơn bốn bài kia |
| M3 giữ và nhả | Khí dâng hạ quanh thân thay thanh đo |
| M5 đánh tan hạt | Hạt bay từ khắp màn, chạm thẳng vào hạt. Luật cũ là chạm nửa màn (`185` §3.3 «không nhấn trúng vật nhỏ»), nên vùng chạm mỗi hạt phải từ 56 px |

Luật chấm, cách tính độ chắc, tất định theo băm, khoá lưu trong bài: giữ như `185`.

## 5. Quy ước [Claude]

### 5.1 Chữ
| Dùng cho | Rộng | Hẹp |
|---|---|---|
| Tên màn | 20 | 16 |
| Tên việc, tên người | 15 đậm | 14 đậm |
| Thân bài, lời thoại | 16–17 | 15 |
| Phụ (giá, nguồn, lý do khoá) | 13 | 12–13 |

Không có chữ nào dưới 12 px. Phông nhúng sẵn trong gói, giấy phép OFL, đủ dấu tiếng Việt; phải thử các chữ như «ẵ, ỡ, ự, Ỷ» trước khi chốt. Mọi chữ mới theo mã khoá (`166` §3.8). Thống nhất «tinh lực», bỏ «tâm lực» trên màn hình.

### 5.2 Màu
**Năm màu phẩm** (thứ tự trắng, lam, tím, vàng, đỏ). Sửa chỗ mã đang lệch: `ui/he_ui.js` tô bậc hai màu xanh lá `#2f7a46`, `he/hanh_trang.js` cũng nền xanh lá, trong khi tên là «Lam».

| Bậc | Chữ trên giấy | Viền trên giấy | Trên nền tối |
|---|---|---|---|
| Trắng | `#6f6a60` | như chữ | `#e8e4da` |
| Lam | `#1f5f9e` | như chữ | `#6fb1ee` |
| Tím | `#7a3d9a` | như chữ | `#c79af0` |
| Vàng | `#8a6200` | `#b57f00` | `#f0c04a` |
| Đỏ | `#b0281c` | như chữ | `#ff7a66` |

Đã tính tương phản: chữ trên giấy sáng `#fbf6ea` đạt 5,0–6,6; trên giấy ngả `#f1e6cb` đạt 4,3–5,7 (trắng và vàng hơi dưới 4,5, nên chữ phẩm nhỏ chỉ đặt trên nền sáng); trên nền tối đạt 6,1–14. Màu vàng hiện nay chỉ đạt 2,6 trên giấy.

Khi mô phỏng mù màu, lam với tím và vàng với đỏ gần như một. Vì vậy **phẩm không bao giờ chỉ dùng màu**: luôn kèm 1–5 chấm hoặc tên bậc.

**Màu trạng thái** phải khác màu phẩm bằng **hình dạng**, không cố tìm thêm sắc màu:

| Ý | Cách vẽ |
|---|---|
| Phẩm | **viền** và **chấm**, không tô kín |
| Nút chính | khối tô kín màu son; mỗi màn tối đa một |
| Được, tăng | dấu ▲ và chữ xanh lá `#2f6b3a` |
| Mất, giảm | dấu ▼ và chữ `#8c3a12` |
| Nguy cấp (sắp chết, bị truy) | dải tô kín nâu đỏ ở mép, có biểu tượng tam giác |
| Mới | chấm tròn tô kín cạnh chữ |
| Khoá | viền đứt, chữ nhạt, biểu tượng khoá |

Thanh khí huyết xanh lá, tinh lực vàng nâu (hiện là tím, trùng phẩm tím), nội lực lam. Mỗi thanh luôn có số hoặc tên.

### 5.3 Biểu tượng
Bộ SVG nét đơn, một màu, lưới 24 px, thay hết emoji. Năm nút chính **luôn có chữ** ở dưới. Ước lượng 40 biểu tượng: 5 nút, 8 loại địa điểm, 10 trạng thái, 7 binh khí, 10 việc hay gặp.

### 5.4 Khoá và lý do khoá
- Việc **sắp làm được** hoặc người chơi **đã biết** thì hiện dạng khoá kèm một câu: thiếu gì, có bao nhiêu, kiếm ở đâu. Ví dụ: «Khoá: cần 2 khoáng, đang có 0».
- Việc mà để lộ ra là mất bí mật (nơi kín, người giấu nghề) thì không hiện.
- Bấm vào việc khoá thì mở câu giải thích, không im lặng.
- Nhiều lý do thì ghi lý do gần giải được nhất.

### 5.5 Chạm
Chỗ chạm ít nhất 44×44 px, cách nhau 6 px; nút trong trận ít nhất 52 px. Không có thứ gì **chỉ** hiện khi rê chuột. Nhấn giữ là lối tắt, luôn có đường khác. Kéo xuống để đóng ngăn; nút Quay lại của Android đóng lớp trên cùng giống Esc.

### 5.6 Thông báo
| Mức | Ví dụ | Cách hiện |
|---|---|---|
| Chặn | sự kiện, gặp cướp | hộp thoại |
| Quan trọng | bị đòi nợ, bị thương, đột phá được | thẻ ở trên cùng, ở lại tới khi bấm |
| Thường | +5 hảo cảm, mua xong | dòng ngắn 3 giây; các dòng cùng một việc gộp thành một |
| Vặt | đi trong khu, sang tháng | chỉ vào nhật ký |

Không quá hai thông báo cùng lúc (hiện nay tối đa bốn, che giữa màn). Sang tháng có nhiều chuyện thì hiện **một** bảng tổng kết tháng, không bắn từng dòng.

## 6. Phong cách nhìn: ba hướng, chưa chốt

![ba phong cách cùng một màn](190-phong-cach.svg)

| | **A. Giấy, mực, dấu son** | **B. Đêm mực** | **C. Sổ tay phẳng** |
|---|---|---|---|
| Tả | Cảnh như tranh thuỷ mặc trên giấy ngà. Bảng là tờ giấy sáng, đặc, không nhìn xuyên. Một màu son cho việc chính | Nền mực đen nâu, cảnh như soi đèn. Chữ và vật phát sáng nhẹ, phẩm nổi rõ | Như một cuốn sổ hiện đại: nền xám sáng, khối phẳng, cảnh chỉ là dải nhỏ, chữ là chính |
| Màu | giấy `#e9dfc8`, bảng `#fbf6ea`, mực `#2a2016`, son `#a8321f` | nền `#1c1712`, bảng `#2a221a`, chữ `#efe6d2`, son `#a8321f` | nền `#eef0ee`, bảng trắng, chữ `#16211f`, xanh cổ `#14594f` |
| Phông (đều OFL, phải kiểm dấu) | Noto Serif; tên màn có thể dùng Alegreya | Noto Serif | Be Vietnam Pro |
| Ưu | Dùng lại được 27 MB nền và hình người đang có. Đúng chất võ hiệp thuỷ mặc. Ảnh trang Steam có bản sắc | Đẹp nhất cho tu hành, trận, bản đồ sương mù. Che bớt chỗ hình chưa đều tay. Đỡ chói ban đêm | Rõ nhất, nhanh nhất, nhẹ nhất trên điện thoại. Ít phụ thuộc hình |
| Nhược | Dễ cũ và rối nếu không dọn cây, nhà cho đều. Vàng, trắng khó nổi trên giấy | Hình người nét đen chìm trên nền tối, phải thêm viền sáng. Khó đọc ngoài nắng. Dễ giống game khác | Mất không khí. Ảnh trang Steam yếu. Gần kiểu ứng dụng hơn là game |
| Công vẽ (đoán) | Dọn nền phố, 40 biểu tượng, 2 hình ngồi thiền: 8–10 ngày | Như A, thêm bản tối của mọi nền và viền sáng cho người: 12–15 ngày | 40 biểu tượng, 20 dải cảnh nhỏ: 4–6 ngày |

**Đề xuất: A cho mọi màn, riêng tu hành và trận dùng bảng màu của B.** Hai màn đó cần nền tối để đường sáng và hiệu ứng nổi lên; đi từ giấy sáng sang tối cũng báo cho người chơi là đang vào việc hệ trọng. Phần còn lại giữ được hình đã có. Cái chê «rất xấu» phần lớn đến từ che nhau, emoji, màu lung tung (§2.3), sửa được mà không phải bỏ phong cách; còn hình nhân vật xấu là việc của đợt chân dung, không giải quyết ở đây.

**Nhà trên phố** [ND đang cân nhắc]: nền chỉ vẽ tường, cây, ô đất, rồi đặt biểu tượng địa điểm lên ô. Đề xuất làm theo, vì tên và chỗ chạm rõ hơn, và cùng một nền dùng được cho nhiều nơi. Xem §9 câu 4.

## 7. Tách phần vẽ khỏi luật

### 7.1 Ai vẽ gì [Claude]
| Phần | Vẽ bằng | Lý do |
|---|---|---|
| Thanh trên, năm nút, danh sách, ngăn, hộp thoại, cửa hàng, sổ | **DOM + CSS** | Chữ nhiều, cần cuộn, cần dịch; bot và ca kiểm đang bấm nút DOM |
| Cảnh nơi chốn | DOM + ảnh như hiện nay | Đủ dùng |
| Trò nhỏ | **canvas 2D** như hiện nay, nền trong suốt | Ít nét, không cần thêm thư viện. Chỉ đổi sang Pixi nếu đo trên điện thoại dưới 50 khung hình một giây |
| Bản đồ ô | **Pixi** ở bước 4.6 | Đã có trong `173` O5 |
| Hiệu ứng lớn (đột phá, mực loang) | Pixi, dùng chung lớp với bản đồ | Sau |
| Trận | Three.js (`181`) | Đã chốt |

Điện thoại không nên giữ hai cảnh WebGL cùng lúc: vào trận thì tháo Pixi, ra trận thì dựng lại. Thư viện phải nằm trong gói, không tải từ mạng.

### 7.2 Chỗ dính hiện nay [Mã]
- 58 file trong `he/` và `dd/` tự viết HTML có nút (134 nút, 221 chỗ `style=` kể cả `ui/`).
- 17 file bọc nhau quanh `DP.htmlDaoTu`; đổi thứ tự nạp là đổi thứ tự mục.
- `he/mo_dan.js`, `ui/he_ui.js` tìm nút theo thuộc tính trong HTML (`data-hs`, `data-na`), đổi khung là gãy.
- `bot.js` bấm mọi `button` và một số thuộc tính (`data-np`, `data-dd`, `data-lc`…).
- Thứ tốt sẵn có: `render()` là cửa vẽ duy nhất, và `UI.them[mã]` cho mỗi ngăn hai hàm `ve()`, `gan()`.

### 7.3 Cách chuyển mà game vẫn chạy [Claude]
1. **Khung mới bọc ngăn cũ.** Dựng khung, năm nút và thẻ con mới; ruột vẫn gọi `ve()` và `gan()` cũ. Chưa file luật nào phải sửa.
2. **Sổ đăng ký chỗ đặt.** Thay việc bọc `htmlDaoTu` bằng một lời gọi `UI.muc({ o: 'nhan_vat/nha', ma, thu_tu, hien, ve, gan })`. Chuyển từng file trong 17 file; file chưa chuyển vẫn hiện trong một thẻ tạm «Khác». Thẻ này rỗng thì xoá.
3. **Dữ liệu thay HTML.** Với màn hay dùng (Việc, Người, Cửa hàng, Hành trang, Công pháp, Tin), file luật trả danh sách `{ ten, ta, gia, tinh, khoa, ly_do, pham, lam }`, một hàm vẽ chung cho cả hai khuôn. Màn ít dùng giữ HTML cũ, chỉ thay lớp CSS.
4. **Công tắc theo phần:** `?gd=cu` về hết giao diện hiện nay, `?gd=noi,ngan,so…` bật từng phần. Bật mặc định khi phần đó qua ca kiểm; giữ đường cũ một đợt rồi xoá, để không nuôi hai bản.

**Luật cho phần vẽ:** vẽ không được đổi `S`, không gieo số. Một chỗ phải canh: `THI.xem` và `THI.moi` (dấu «mới» của hành động) **có ghi vào `S`**, nên danh sách ở phố chính không được gọi chúng cho nơi chưa vào; cần một hàm chỉ đọc. Điều kiện của hành động có thể đọc `S.dd` (nơi đang đứng): phải soát 105 hành động trước khi hỏi điều kiện của nhà khác.

## 8. Đụng gì với luật đã chốt

| Luật | Nguồn | Đụng | Cách xử |
|---|---|---|---|
| Tối đa 8 việc theo cờ mỗi nơi, còn lại sau «Việc khác» | `165` câu 3 | Người dùng muốn thấy **đủ** việc trong khu | Ở phố chính: mỗi nhà vẫn theo giới hạn cũ. Trong nhà: hiện đủ, cuộn. Hỏi ở §9 câu 3 |
| Mở dần theo việc đã làm | `183` §3.6 | Sáu nút thành năm, Đạo tu bị chia | Giữ điều kiện, đổi chỗ (§3.3) |
| Trò ≤ 20 giây, không nhấn trúng vật nhỏ | `185` §3.3 | M4, M6, M5 kiểu mới | `185` §3.13 nói mục đó thắng khi khác nhau; độ dài hỏi ở §9 câu 5 |
| Luật vào cửa, phí, cổng | `94`, `152` | Bấm việc của nhà khác từ phố | Luôn đi qua `ddDi`, `CC.chanDd` |
| Bản làng `thon.html` chạy riêng | `183` §3.7 [ND] | — | D09 **không** đụng bản làng |
| Trận 3D | `181` [ND] | Chỉ giữ chỗ | Nút trận làm ở 7.7 |

## 9. Câu cần người dùng quyết

1. **Phong cách nhìn** (§6)? (a) Giấy, mực, dấu son; tu hành và trận nền tối. (b) Đêm mực cho cả game. (c) Sổ tay phẳng. → *Đề xuất (a)*: dùng lại hình đã có, vẫn nổi ở hai màn cần nổi.
2. **Sáu nút góc thành năm, bỏ ngăn Đạo tu** (§3.1, §3.2)? (a) Đồng ý. (b) Giữ sáu nút, Mô phỏng đứng riêng, vẫn chia Đạo tu. (c) Giữ như cũ, chỉ sửa hình thức. → *Đề xuất (a)*: năm nút vừa cột phải điện thoại ở cỡ chạm đủ lớn.
3. **Danh sách Việc ở phố chính** (§4.2)? (a) Hiện việc của mọi nhà, gập theo nhà; vào trong nhà thì hiện đủ, bỏ giới hạn 8. (b) Như (a) nhưng giữ giới hạn 8 và «Việc khác» ở mọi chỗ. (c) Phố chính chỉ liệt kê nhà, vào nhà mới thấy việc. → *Đề xuất (a)*: đúng ý «hiển thị full action trong khu».
4. **Hình phố chính**? (a) Nền sạch (tường, cây, ô đất) và biểu tượng địa điểm đặt lên ô. (b) Giữ nhà vẽ như nay, chỉ bớt cây và lớp che. → *Đề xuất (a)*, nhưng làm sau khi bố cục mới đã chạy; trong lúc chờ dùng (b).
5. **Trò nhỏ dài bao lâu**, và có duyệt hướng cho M1, M2, M3, M5 (§4.4) không? (a) Vẫn tối đa 20 giây. (b) M4 và M6 tới 30 giây, bốn trò kia 20 giây. (c) Không đặt trần. → *Đề xuất (b)* và duyệt bốn hướng: nhịp nối màu người dùng tả đã mất 6 giây mới ra đủ năm cặp, 20 giây hơi gấp.
6. **Làm lúc nào** so với kế hoạch đang có? (a) Làm U1–U3 ngay sau 4.5, trước trận 3D (7.2); phần còn lại sau 7.3. (b) Làm hết một lượt sau 7.3. (c) Để tới khi xong đợt 5. → *Đề xuất (a)*: ba bước đầu giúp mọi cơ chế thêm sau có chỗ đặt, và chơi thử đỡ mệt. Đổi lại trận 3D chậm khoảng 15 ngày công.

## 10. Chia đợt code

Ngày công tính theo «ngày PC» như `173`, là ước lượng. Chưa gồm công vẽ hình ở §6.

| Đợt | Nội dung | Đạt khi | Cỡ |
|---|---|---|---|
| **U1** | Khung hai khuôn theo điểm ảnh thật; phông nhúng; biến màu, cỡ chữ; thanh trên không chồng; công tắc `?gd=` | Ngăn cũ mở được trong khung mới ở 1280×800 và 812×375; đo Đ1, Đ2 đạt ở khung và thanh trên | 5 |
| **U2** | Nơi chốn: danh sách Việc, Người; Sang tháng; bỏ bản đồ nhỏ, nhật ký góc | K1–K4 | 5 |
| **U3** | Năm nút, sổ đăng ký chỗ đặt, chia Đạo tu, mở dần theo chỗ mới | K5, K6; thẻ «Khác» rỗng | 5 |
| **U4** | Hành trang, Cửa hàng, Công pháp cùng một khuôn; sửa màu lam | K7; mua, đeo, vận chạy ở cả hai khuôn | 5 |
| **U5** | Sổ: tin xếp nhóm, sổ tay, bảng tổng kết tháng, luật thông báo | K8 | 4 |
| **U6** | Màn tu hành có nhân vật ngồi; khung trò 16:9; M4 và M6 theo luật mới | K9, K10 | 6 |
| **U7** | M1, M2, M3, M5 theo hướng đã duyệt | K10 cho từng trò | 5 |
| **U8** | Hộp thoại, bảng chặn cổng, gặp chuyện; màn đầu | Mỗi hộp nhiều nhất một nút đỏ | 3 |
| **U9** | Thử trên máy Android thật, tai thỏ, nút Quay lại, cỡ chữ; xoá đường cũ | Đ1–Đ4 trên máy thật | 4 |
| | **Cộng** | | **≈ 42** |

Bản đồ Pixi (4.6) và nút trận điện thoại (7.7) đã có công riêng, không cộng ở đây; cả hai dùng quy ước §5. U1 phải xong trước mọi đợt khác; U2–U8 có thể đổi thứ tự, trừ U7 sau U6.

Mỗi đợt thêm cảnh vào `demo/canh_thu.js`, cập nhật `CO-CHE-GAME.md` mục 17 và `test_case/`.

## 11. Đo và ca kiểm

**Đo tự động** (một đoạn mã duyệt các phần tử đang hiện, chạy ở 1280×800, 812×375, 800×360):

| Mã | Đo | Đạt |
|---|---|---|
| Đ1 | Chữ nhỏ nhất, điểm ảnh thật | ≥ 12 ở mọi màn |
| Đ2 | Cạnh nhỏ nhất của chỗ chạm | ≥ 44, trừ chữ liên kết trong đoạn văn |
| Đ3 | Phần tử bấm được bị phần tử khác che ở tâm (`elementFromPoint`) | 0 |
| Đ4 | Thời gian dựng danh sách Việc ở nút đông nhất (33 địa điểm) | ≤ 16 ms trên PC, ≤ 50 ms trên điện thoại tầm trung (tạm) |

**Ca kiểm**

| Mã | Làm gì | Mong đợi |
|---|---|---|
| K1 | Ở phố chính, so danh sách Việc với bảng hành động của từng nhà | Cùng việc, cùng điều kiện, cùng giá |
| K2 | Bấm một việc của nhà có phí vào hoặc bị cấm | Trả phí đúng một lần, hoặc bị chặn; việc không chạy khi bị chặn |
| K3 | Vẽ lại danh sách 100 lần, so `S` trước và sau | Không đổi |
| K4 | Người lạ trong nhà | Chỉ thấy số, không thấy tên |
| K5 | Ván mới, đi theo lời dẫn | Nút hiện đúng lúc như `183` §3.6; nút không nhảy chỗ |
| K6 | Lần lượt tìm 15 mục của Đạo tu | Mỗi mục có đúng một chỗ, nút chạy như cũ |
| K7 | Đủ năm bậc phẩm ở túi, cửa hàng, công pháp | Cùng màu, cùng số chấm ở mọi nơi; ảnh chuyển xám vẫn đọc được bậc |
| K8 | Chạy 6 tháng rồi mở Tin | Tin về mình ở đầu; tổng số tin bằng bản cũ |
| K9 | Phá quan từ nút báo tới lúc xong | Không có màn đen phủ kín hay bàn chơi; nhân vật luôn thấy |
| K10 | Cùng hạt, cùng bài, ở hai cỡ màn | Cùng đề, cùng điểm với cùng một chuỗi chạm đã chuẩn hoá. M4: 1.000 đề đều có lời giải khi vẽ đường ngắn nhất |

Sau mỗi đợt: chạy bot không lỗi JS và bộ kiểm tất định `DOL.chay` nếu có đụng `he/`. **Người dùng chơi thử** sau U2, U3 và U6 vì đây là chuyện cảm giác, máy không đo được.

## 12. Rủi ro

| Rủi ro | Chặn bằng |
|---|---|
| Nuôi hai giao diện quá lâu | Mỗi phần chỉ giữ đường cũ một đợt |
| Bot thấy nhiều nút hơn nên chơi khác, số đo cũ không so được | Đo lại mốc sau U2, ghi rõ ngày đổi |
| Danh sách làm cảnh thành thừa, game giống bảng tính | Bấm nhà trên cảnh vẫn là đường chính thức; rê hoặc chạm một nhóm thì nhà đó sáng lên. Hỏi cảm giác khi chơi thử U2 |
| Việc hiện sẵn hết làm mất thú khám phá | Nơi kín và việc ẩn vẫn ẩn (§5.4) |
| Nhân vật ngồi thiền chưa có hình | Tìm theo tên file không thấy hình nào; U6 dùng bóng mực vẽ tạm, có hình thật thì thay |
| Ngón tay che nút và nét trên điện thoại | Chỗ nút đích có vòng sáng khi ngón tới gần; thử trên máy thật ở U9, nên mượn máy thử sớm từ U6 |
| Đường băng ngang nhân vật khó nhìn | Thân nhân vật tối đi khi đang vẽ |
| Các phiên khác thêm mục vào Đạo tu trong lúc chuyển | Sau U3, ca kiểm báo lỗi khi có file mới bọc `htmlDaoTu` |

## 13. Để sau
- Tay cầm và bộ phím đủ cho Steam Deck (`KE-HOACH-PHAT-HANH.md` S32, S43). U1 giữ thứ tự ô chọn hợp lý để làm sau dễ hơn.
- Màn dọc trên điện thoại.
- Chân dung thở, tóc bay; hiệu ứng mực loang.
- Áp giao diện mới cho bản làng `thon.html`.
- Cho người chơi tự ghim việc hay làm.
- Âm thanh khi chạm và khi khớp nhịp trò nhỏ (phiếu D10).
- Ba chân dung khác nhau ở màn đầu (đợt chân dung).

## 14. Điều chưa kiểm được
- Chưa chạy trên điện thoại thật; 812×375 là giả lập trong trình duyệt trên máy tính.
- Chưa mở xem: màn chết, bảng cải mệnh, màn trận trong sự kiện, lớp «Đang nghe», năm trò ngoài M4.
- Chưa tải và thử dấu tiếng Việt của các phông nêu ở §6.
- Chưa soát điều kiện của 105 hành động có phụ thuộc nơi đang đứng hay không.
- Công vẽ hình là đoán.

## 15. Phản biện

### Vòng 1: người viết tự soát (2026-12-24)
| # | Điểm yếu tìm thấy | Đã sửa |
|---|---|---|
| 1 | Bảng số chạm ban đầu chỉ kể việc giảm | Thêm hai việc **tăng** (vận công pháp, dùng thuốc) và cách bù |
| 2 | Danh sách việc ở phố có thể lộ người và nơi chưa biết | Người lạ chỉ hiện số; việc bí mật không hiện; ca K4 |
| 3 | Vẽ danh sách làm đổi trạng thái ván vì dấu «mới» ghi vào `S` | Nêu ở §7.3, thêm ca K3 |
| 4 | Năm màu phẩm chọn bằng mắt; khi tính thì lam với tím, vàng với đỏ trùng nhau ở người mù màu | Bắt buộc có chấm; trạng thái phân biệt bằng hình dạng |
| 5 | Trái luật «tối đa 8» của `165` mà không nói | Đưa vào §8 và câu 3 |
| 6 | Trò đổi sang 16:9 làm hỏng đề và mốc kiểm cũ | Ghi rõ ở §4.4, thêm ca K10 |
| 7 | Chia Đạo tu làm khoản nợ bị giấu, trong khi `183` cố ý cho thấy từ đầu | Đặt ở Nhà và ở dòng mục tiêu khi gần hạn |
| 8 | Khẳng định Pixi cho mọi hiệu ứng | Trò nhỏ giữ canvas 2D, chỉ đổi khi đo thấy chậm |

### Vòng 2: người dùng (2026-12-24)
Chê bản 1 quá to, bày menu ra màn gốc, phố không thật. Sửa ở §4.0. Sau bản 3: chuyển 3D sang tranh 2D, dời Sang tháng và tháng, gom menu thành một màn lớn, xử lý nơi đông địa điểm, bản đồ nhạt nét. Sửa ở bản 4.

### Vòng 3 (người hoặc AI khác)
*(để trống)*
