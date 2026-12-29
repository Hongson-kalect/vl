# 203 — Gia tộc, đất, bản đồ và trấn: đang có gì, đặc tả tới đâu, tự phản biện

2026-12-29. Viết để đem hỏi người khác (người hay AI), đọc được mà không cần mã nguồn. Chưa đổi gì trong game. Kèm hai ảnh ở `anh_203/`.

## 1. Bối cảnh

- Game võ hiệp nhập vai trên trình duyệt, một người chơi, **mỗi lượt là một tháng**, ưu tiên màn hình máy tính.
- Bản đang thử: một nước, khoảng 200 NPC tự sống (đi làm, tu luyện, hái, săn, mua bán, cưới, chết). NPC quyết định bằng cân nhắc lợi hại theo tính cách, không theo kịch bản.
- Người chơi xuất thân thấp (60 bạc lúc đầu), đi lên nhờ một «hệ thống» trợ giúp.
- **Mục đích đã nói:** thị trường (vừa làm xong) là để **hỗ trợ việc xây dựng gia tộc**.

Người làm game đã nói về phần này (theo thời gian):

1. Đất riêng dựng như game nông trại / Clash of Clans: nhìn từ trên, công trình tự dời, mỗi công trình cần **người làm thật**, không tự chạy.
2. Bỏ «mỗi người một nhà»: ở chung nơi của thế lực hoặc không có nhà. Đất riêng phải mua, đi từ nghèo, trung, giàu tới thế gia.
3. Thế gia thường nằm **trong** trấn, thành.
4. Trong trấn có n ô đất trống để mua; ngoài trấn cũng tự dựng được nhưng không có quan phủ che, phải thuê hoặc bồi dưỡng hộ vệ.
5. Sau này người chơi có thể làm trấn chủ và xây cả trấn.
6. Thuế đất nên áp cho đất bên trong thế lực. Tạm bỏ qua trộm; dựng nền thế giới trước, hành động là hệ quả.

## 2. Đang chạy được gì

**Chưa có hệ «gia tộc».** Có các mảnh ở cấp **hộ gia đình**, và riêng một loại thế lực tên «thế gia».

| Mảnh | Đang làm được | Giới hạn |
|---|---|---|
| Gia phả, hộ | Đầu ván khoảng 1/3 NPC có người thân; cha mẹ, anh chị em, vợ chồng; người mất vẫn hiện | Ghép ngẫu nhiên giữa người cùng nơi. **Không theo họ, không gắn với thế gia** |
| Tác dụng người thân | Báo thù, chuộc, chữa; nuôi nhau khi túng; chết thì người nhà thừa kế bạc, đồ, thù | — |
| Cưới, con | NPC và người chơi cưới được; sinh con | Con chỉ là **bản ghi** (tên, tuổi); đủ 18 tuổi mới thành người |
| Nhà | Mua, nâng, bán; kho chung của nhà (**lương và bạc**; vườn có kho dược riêng); người góp quỹ; gia chủ quyết việc lớn | Nhà không có vị trí; một nơi chỉ có số nền |
| Công trình ở nhà | Vườn dược, trại, xưởng (×nhiều), trọ, phòng gác | Vườn, xưởng, gác cần nâng nhà mức 2 |
| Người làm | Treo bảng, NPC tự đến xin; người làm và hộ viện | Mỗi nhà một người làm, một hộ viện |
| Thế gia | Là **thế lực** có sẵn (ví dụ Hà Bình Thẩm Gia 9 người, có một nút lãnh địa riêng) | Thành viên không có quan hệ máu mủ trong gia phả |
| Người chơi lập tộc, lập phái, lập băng | **Không có** | Có thiết kế lập băng (`09`), chưa làm |

## 3. Số đo (bản đang thử, một hạt giống, 60 tháng, người chơi không làm gì)

| Chỉ số | Đầu ván | Sau 5 năm |
|---|---|---|
| NPC | 201 | 201 |
| Người có gia đình | 50 | 51 |
| Người có cha hoặc mẹ còn trong gia phả | 5 | 5 |
| Nhà có người ở / nhà bỏ trống | 19 / 0 | **9 / 10** |
| Nhà nâng được mức 2 | 0 | **0** (nên không vườn, không xưởng, không gác) |
| Trại | 0 | 8 |
| Người làm / hộ viện đang làm | 0 / 0 | 4 / 1 |
| Bạc NPC: trung vị / nhóm 10% giàu / cao nhất | 0 / — / 200 | 286 / 714 / 3.897 |
| **Giá một căn nhà** | **3.600** | 3.600 |
| NPC mua thêm nhà trong 5 năm | — | **0** |
| Trong 5 năm: cưới / sinh / người mới thay người chết | — | 6 / **1** / 83 |

Giá nhà = 24 tháng lương. NPC chỉ mua khi có đủ giá cộng vài tháng dự phòng, nên gần như không ai mua được.

## 4. Bản đồ và trấn hiện nay

```
Bản đồ lớn (lưới ô 83 × 127, mỗi ô 12,5 km: địa hình, sương mù, tài nguyên, thú)
  └─ Nút (thành, trấn, thôn, sơn môn, thế gia…) chiếm một khối ô
       └─ Trong nút: KHÔNG phải bản đồ. Màn phố chia thẻ, mỗi thẻ một hàng tranh công trình
            └─ Trong công trình: người đứng quầy, hành động
```

![Bản đồ lớn](anh_203/ban_do.jpg)

![Trong một trấn](anh_203/tran.jpg)

| Loại nút (bản đang thử) | Số nút | Số địa điểm mỗi nút |
|---|---|---|
| Trung tâm | 1 | 33 |
| Thành | 2 | 22–25 |
| Trấn | 4 | 14–20 |
| Thôn | 4 | 9–15 |
| Sơn môn | 4 | 16–27 |
| Thế gia | 1 | 14 |
| Vùng yêu thú | 10 | 4–8 |

Trong trấn, công trình **không có toạ độ, không có đường, không có đất trống**. Trấn trên bản đồ lớn là một bức tranh thành có tường, không khớp với bên trong (chia thẻ). Bản đầy đủ có vài trăm nút.

## 5. Đặc tả đang có

| File | Nội dung | Tình trạng |
|---|---|---|
| `132` | Gia đình, gia đinh, quyền gia chủ | Đã code phần lớn |
| `178` §5 | Bên trong thế gia: chính đường, từ đường, các chi, võ trường, sản nghiệp, tàng thư, liên hôn | **Chưa code** |
| `196` | Cơ ngơi riêng ngoài đồng, lưới ô | Đã bị `197` thay |
| `197` | Trong trấn giữ màn phố; thêm lô của mình, bấm vào mới mở lưới ô; bốn bậc | Chờ duyệt |
| `198` | Lô trong trấn **hoặc** trại ngoài; bảng công trình; người làm; cướp | Chờ duyệt, có chỗ sai |
| `199` | Sửa chỗ sai của `198`; lõi mới «người biết chuyện thì chuyện ra ngoài» (người làm bán tin, kẻ gian tới cướp kho); thuê lô nộp tô | Chờ duyệt |
| `200` | Thị trường | Đã code T1–T7; sạp, cửa tiệm chờ có đất riêng |

Tóm tắt thiết kế đất (`198` + `199`): lô 6×6 → 10×10 → 13×13 → 16×16; công trình Sảnh, Nhà ở, Kho, Vườn, Ruộng, Xưởng, Đan phòng, Tiệm, Trọ, Phòng gác, Tĩnh thất; giá lô = 1 / 2 / 3 lần giá nhà theo thôn / trấn / thành; lên bậc 1 / 3 / 8 lần giá nhà; thôn 4, trấn 8, thành 16 lô.

**Chỗ đang mâu thuẫn:**

| Đang chạy hoặc đã viết | Lời mới hơn | 
|---|---|
| Không thu thuế đất (chốt 2026-12-17, đang trong mã) | Thuế đất nên áp cho đất bên trong thế lực |
| `199` lấy trộm, cướp kho làm lõi của đất riêng | Tạm bỏ qua trộm, dựng nền thế giới trước |
| `198` chưa sửa theo `199` (hai file nói khác nhau về gác, thuế, cách vào) | — |

## 6. Tự phản biện

Xếp theo mức nặng. Đây là ý của Claude, người viết `196`–`199`.

**1. Đang thiết kế «đất», không phải «gia tộc».** Cả `196`–`199` nói về mảnh đất, công trình, người làm thuê. Không file nào trả lời: gia tộc cho người chơi thứ gì mà một mình không có? Ai được tính là người trong tộc? Tộc mạnh lên đo bằng gì? Không trả lời được thì đất riêng chỉ là một trại kinh doanh, và gia đinh làm thuê không phải người nhà.

**2. Không có trục thời gian của một tộc.** Người chơi **không già, không chết vì tuổi** (chỉ NPC), nên không có truyền ngôi. Con sinh ra phải qua 18 năm = **216 lượt** mới thành người. Một lượt chơi khó tới đó. «Gia tộc» theo nghĩa nhiều đời hiện không chơi được.

**3. NPC không sinh ra dòng tộc.** Năm năm: 1 đứa trẻ, 6 đám cưới, 83 người mới thay người chết mà số người có cha mẹ không tăng. Gia phả đầu ván sẽ mỏng dần rồi mất. Nếu muốn thế giới có thế gia lên xuống, phần này chưa chạy.

**4. Kinh tế không cho ai dựng cơ nghiệp.** Nhà 3.600 bạc trong khi trung vị 286. Năm năm không NPC nào mua nhà, hơn nửa nhà bỏ trống. `198` đòi bậc thế gia thêm 8 lần giá nhà (khoảng 29.000). Bước «NPC tự mua đất, lên bậc» sẽ không xảy ra. **Phải sửa giá và thu nhập trước khi làm lô**, không thì xây xong không ai dùng.

**5. Thị trường chưa nối vào nhà.** Kho chung của nhà chỉ chứa lương và bạc; vườn có tự bán dược lên chợ (hoặc luyện đan) nhưng theo luật tự động, chủ chỉ chọn được «giữ lại»; trại trả bạc thẳng cho chủ, không qua chợ; không có đơn mua cấp «nhà»; không nhà nào cần gì cho con cháu (công pháp gia truyền, đan phá cảnh cho người trong tộc). Đã làm xong thị trường nhưng gia tộc chưa phải người mua hay người bán.

**6. Hai thứ cùng tên «thế gia» không nối nhau.** Thế gia đang là thế lực dựng sẵn, người trong đó không cùng huyết thống. Đất bậc «Thế gia» trong `198` là một lô to. Không có đường nào từ hộ → tộc → thế lực.

**7. Ba cấp hình ảnh khác nhau.** Bản đồ lớn là lưới ô, trấn là màn chia thẻ, lô lại là lưới ô. «Lô trong trấn» không có chỗ đứng trong trấn (trấn không có toạ độ), nên chỉ là một nút bấm. «Thế gia nằm trong trấn» sẽ không nhìn thấy được. Làm trấn chủ xây cả trấn thì phải viết lại màn trấn. Tranh công trình hiện vẽ nhìn ngang, lưới nhìn từ trên cần tranh mới (chưa ai kiểm). `197` không xét phương án rẻ hơn: lô là màn thẻ ô đất như màn «Cơ nghiệp» đang có, không cần lưới.

**8. Lưới dễ thành trang trí.** Lượt là một tháng; xếp một lần rồi bấm qua lượt. Quyết định lặp lại phải đến từ người, hàng, tiền, không từ vị trí công trình.

**9. Phạm vi quá rộng.** `198` + `199` khoảng 11 công trình, 11 cơ chế, hai nơi đặt đất; bỏ «mỗi người một nhà» đụng khoảng 40 file. Số trần người làm (30) và số lô (hơn 150) không hợp với 200 NPC.

**10. Số đo còn mỏng.** Một hạt giống, người chơi đứng yên. Đủ để thấy giá nhà lệch, chưa đủ để chỉnh số.

## 7. Đề xuất (chưa duyệt)

Đổi thứ tự: **định nghĩa tộc → người của tộc → tiền → đất.**

1. **Gia tộc là gì:** một nhóm người chung **kho, tàng thư gia truyền và tên tuổi**, có một gia chủ. Người chơi được thứ một mình không có: người khác đi hái, tu, buôn cho mình; con cháu, môn đệ dùng lại công pháp mình để lại; bị đánh thì có người đứng ra.
2. **Người vào tộc không cần đợi 18 năm:** nhận **nghĩa tử, môn đệ** (đã trưởng thành), **ở rể / cưới về**, gia đinh lâu năm được nhận họ. Ai vào cũng tự cân nhắc (lợi: được dạy, được che, chia lợi; hại: ràng buộc, thù của tộc).
3. **Nối vào thị trường:** kho tộc chứa được nguyên liệu và sách; tộc đặt đơn mua cho người sắp phá cảnh; hàng dư ký gửi. Cái này dùng lại T6, T7.
4. **Sửa tiền trước đất:** đo thu nhập, đặt giá để NPC khá giả mua được sau vài năm.
5. **Đất sau cùng, lát mỏng:** một trấn, một lô, màn thẻ (chưa lưới). Chơi 12 tháng thấy có quyết định đáng nghĩ thì mới làm lưới.

Phản đề cho chính đề xuất này: người làm game muốn lưới kiểu Clash of Clans rõ ràng, lùi lưới lại có thể làm mất đúng cảm giác đang muốn; «nghĩa tử, môn đệ» làm tộc giống môn phái nhỏ, mất vị máu mủ.

## 8. Câu hỏi cho người phản biện

1. Trong game một lượt một tháng, một người chơi, «xây gia tộc» nên cho người chơi **quyết định gì mỗi vài tháng**?
2. Không có thế hệ (người chơi không già, con 216 lượt mới lớn): nên thêm già và truyền ngôi, rút thời gian lớn, hay để tộc lớn bằng nghĩa tử, môn đệ, thông gia?
3. Gia tộc khác môn phái ở chỗ nào về luật chơi, ngoài cái tên?
4. Trấn nên giữ màn chia thẻ và thêm lô, hay đổi cả trấn thành lưới ô ngay từ đầu (vì sau này làm trấn chủ)?
5. Lô đất có cần lưới không, hay màn thẻ là đủ? Vị trí công trình nên có tác dụng gì?
6. Thị trường nên phục vụ gia tộc qua đâu: nguyên liệu tu luyện cho người trong tộc, sạp của tộc, hay đơn hàng lớn?
7. Game tương tự nào làm «gia tộc theo lượt» tốt, học được gì cụ thể?

## Phụ lục: chỗ xem trong mã

`demo/he/gia_dinh.js`, `quan_he_nha.js`, `tre_nho.js`, `nha_cua.js`, `nha_h2.js`, `vuon.js`, `thue_bang.js`, `quyen_nha.js`, `quy_gia_dinh.js`, `vong_doi.js`, `ui/gd_pho.js` (màn trấn). Đặc tả: `the_gioi/132`, `178` §5, `196`–`200`.

## 9. Chốt của người làm game sau khi đọc (2026-12-29)

1. **Gia tộc định hướng giống thế gia.**
2. **Nhiều đời để xem sau.** Tộc lớn bằng chiêu mộ, thuê gia đinh; không bắt buộc thế hệ.
3. Về nhà: người làm game cho rằng NPC không nhất thiết muốn mua nhà, họ tập trung thứ khác. *(Ghi chú: số đo ở §3 cho thấy hiện gần như không NPC nào đủ tiền để mua, nên chưa biết được họ muốn hay không.)*
4. **Thuế đất áp cho nhà, đất bên trong trấn, thành. Lập bên ngoài thì không có.** Giá của bên ngoài là trộm cướp. Thay chốt «không thuế đất» ngày 2026-12-17.
5. **Làm cơ chế xây dựng trước, tạm bỏ qua trộm cướp.** Phần cướp kho ở `199` để sau.

**Hệ quả của chốt 1 cần kiểm khi viết đặc tả:** thế gia trong game là một **thế lực**. Sổ ngân khố, kho, thành viên, cống hiến, bảng việc đều tra theo mã thế lực nên nhiều phần có thể dùng lại (chưa thử). Nhưng thế lực hiện lấy từ dữ liệu có sẵn; **chưa có chỗ nào trong mã lập thêm một thế lực khi đang chơi**, và một tộc mới chưa có cơ sở, địa bàn.
