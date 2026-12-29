# 204 — Đặc tả xây dựng cho gia tộc

2026-12-29. **Chưa code.** Gộp `198`, `199`, `203`; từ nay đây là gốc cho phần đất và gia tộc (`196`–`199` chỉ để tra lại, `203` giữ số đo hiện trạng).

Ký hiệu: **[CHỐT]** người làm game đã quyết · **[ĐỀ XUẤT]** Claude đề xuất, chờ duyệt · **[ĐỂ SAU]** có bước và điều kiện mở. Mọi con số là **tạm**, chưa đo.

## 1. Bối cảnh

Game võ hiệp nhập vai trên trình duyệt, một người chơi, **một lượt là một tháng**, ưu tiên máy tính. Khoảng 200 NPC tự sống và tự quyết bằng cân nhắc lợi hại theo tính cách (gọi là `CN`). Thế giới có các **thế lực** (môn phái, triều đình, thế gia…), mỗi thế lực có ngân khố, kho, thành viên, điểm cống hiến, bảng việc. Thị trường đã chạy: kệ hàng từng nơi, kho chung, mua lô, đặt hàng, ký gửi, đấu giá.

## 2. Chốt

| # | Chốt |
|---|---|
| C1 | Đất dựng như game nông trại: nhìn từ trên, lưới ô, công trình tự dời; **mỗi công trình cần người làm thật** |
| C2 | Gia tộc **định hướng giống thế gia** |
| C3 | Không bắt buộc nhiều đời; tộc lớn bằng chiêu mộ, thuê gia đinh |
| C4 | Thế gia thường nằm trong trấn, thành |
| C5 | Đất trong trấn, thành **chịu thuế đất**. Lập bên ngoài **không thuế**, giá phải trả là trộm cướp |
| C6 | Làm cơ chế xây dựng trước; **tạm bỏ qua trộm cướp** |
| C7 | Trấn, thành, làng, tông môn tạm giữ cách hiển thị hiện tại; đất riêng phải mua, đi từ nghèo tới thế gia |
| C8 | Bỏ «mỗi người một nhà»: ở chung nơi của thế lực hoặc không có nhà (thời điểm làm: §11) |
| C9 | Không phụ thuộc việc mua quán, tiệm của hệ thống; đất riêng tách riêng, không bị công trình khác chắn |
| C10 | (2026-12-29) **Màn 3D là màn của nút**, thay màn phố dạng hình xếp hàng; đất riêng nằm trên cùng bản đồ đó. Thay C7 ở phần cách hiển thị |
| C11 | Màn xây: nền trơn, đặt / dời / phá / vẽ đường là **bản nháp có ghi tiền**, bấm «Áp dụng» mới làm; đường phá được |
| C12 | Phủ NPC tạm dùng hình chung; chi tiết bên trong để tới khi có màn «vào nhà» |
| C13 | Ô lưới chia nhỏ (mỗi ô cũ thành 4): Nghèo 12×12, Trung 20×20, Giàu 26×26, Thế gia 32×32; nhà 2×2 cũ thành 4×4 |

## 3. Gia tộc là gì

### 3.1 Định nghĩa [ĐỀ XUẤT]

Gia tộc là một thế lực nhỏ do một người đứng đầu, có **tên**, **đất**, **kho chung**, **quỹ** và **người**. Khác môn phái ở ba điểm: đất là của riêng và dựng được; người vào vì gia chủ (quen, ơn, lương), không vì thi tuyển; của cải do chính người trong tộc làm ra trên đất của tộc, không thu từ dân.

### 3.2 Người trong tộc [ĐỀ XUẤT]

| Loại | Vào bằng | Quan hệ với thế lực cũ | Được | Phải |
|---|---|---|---|---|
| Người nhà | Cưới, sinh (đã có) | Giữ nguyên | Ăn, ở, thừa kế (đã có) | — |
| Gia đinh | Bảng tuyển (đã có) | Giữ nguyên | Lương, chỗ ở | Làm ở công trình được giao |
| Môn khách | Mời, người ta tự cân nhắc | **Rời thế lực cũ**, theo tộc | Được dạy, được che, chia lợi | Góp việc, ra mặt khi tộc có chuyện |

Gia chủ là người chơi. Không cần nhiều đời (C3); con cái vẫn sinh và lớn như đang có.

### 3.3 Người chơi được gì mà một mình không có

Mỗi dòng nối vào thứ đang chạy.

| Tộc cho | Chuỗi trong game |
|---|---|
| Người khác làm thay | Gia đinh trồng, rèn → hàng vào kho tộc → gia chủ bán, ký gửi, hoặc dùng để tu |
| Công pháp truyền lại | Đang có: thầy dạy thì không mất sách, người chơi học được từ thầy. **Mới:** gia chủ đã học món nào thì dạy được người trong tộc (không tốn sách); môn khách giỏi dạy lại gia chủ |
| Được hộ pháp, được trả thù | Đang có ở cấp gia đình; mở cho môn khách |
| Phá cảnh bớt khó | Tộc đặt đơn mua vật đột phá cho người sắp phá (đã có đặt hàng); thiếu thì sai người đi hái |
| Người theo mạnh dần | Môn khách được cấp đan, công pháp thì lên nấc, làm việc bậc cao hơn, ra nhiều của hơn |
| Danh phận | Đủ bậc đất và người thì thành **thế gia**, được tính như một thế lực |

Vòng chơi mong muốn: **dựng công trình → cần người → nuôi người tốn tiền → làm ra hàng → bán hoặc nuôi người mạnh lên → mở được công trình bậc cao.** Quyết định mỗi vài tháng nằm ở: giữ hàng hay bán, nuôi ai, nhận ai, xây gì vào chỗ đất còn lại.

### 3.4 Lập tộc [ĐỀ XUẤT]

Điều kiện: có một lô đất (thuê hoặc mua), đã dựng Từ đường, có ít nhất 3 người ngoài mình (gia đinh tính được). Đặt tên tộc. Lên **thế gia**: đất bậc 4 và 10 môn khách trở lên.

### 3.5 Trong mã: tộc và thế lực

- Sổ ngân khố, kho, thành viên, cống hiến đều tra theo mã thế lực nên **có thể** dùng lại. Chưa thử.
- Mã **chưa lập được thế lực mới lúc đang chơi**: danh sách thế lực là dữ liệu cố định. Cần một bản ghi `S.toc` và nạp nó vào danh sách khi mở ván lưu.
- **Không cho tộc chạy phần kinh tế thế lực hằng tháng.** Phần đó thu thuế từ dân và tính nhân lực ảo theo quy mô nơi đóng; một tộc 5 người sẽ thành hàng trăm người ảo. Quỹ tộc chỉ đổi khi có việc thật (bán hàng, trả công, nộp thuế).
- Phải kiểm ở bước đầu: chỗ nào trong mã duyệt qua mọi thế lực (chiến tranh, chiêu người, thuế, cổng chặn) có vơ cả tộc mới vào không.

## 4. Đất

| | Lô trong trấn, thành | Trại bên ngoài |
|---|---|---|
| Vị trí | Trong khu đất của nơi đó; hiện trên màn phố như một công trình | Một ô bản đồ lớn quanh nơi |
| Có được bằng | Thuê, hoặc mua của quan phủ [ĐỀ XUẤT] | Khai hoang: công và thời gian |
| Hằng tháng | **Thuế đất [CHỐT]**, nộp cho thế lực giữ nơi đó | Không thuế [CHỐT] |
| Cái giá | Tiền | Trộm cướp **[ĐỂ SAU, §11]** |
| Số lượng [ĐỀ XUẤT] | Trấn 8, thành 16; thôn 4 | 6 ô mỗi nơi |

**Mỗi lô giữ sẵn chỗ cho cỡ lớn nhất (16×16)**, mua rồi nới dần; hàng xóm không chặn đường lên bậc.

**Bậc [ĐỀ XUẤT]**

| Bậc | Lưới | Người làm tối đa | Nâng khi |
|---|---|---|---|
| Nghèo | 6×6 (12×12 ô nhỏ) | 3 | Có đất |
| Trung | 10×10 | 6 | Đủ tiền, 6 tháng không lỗ (lỗ = giá trị hàng làm ra theo giá chợ tháng đó nhỏ hơn công + tô, thuế; cất hàng không tính là lỗ) |
| Giàu | 13×13 | 10 | Đủ tiền, có Từ đường |
| Thế gia | 16×16 | 15 | Đủ tiền, 10 môn khách |

Trần người làm hạ so với `198` (30) vì cả thế giới chỉ khoảng 200 NPC.

## 5. Chế độ xây dựng

- Bấm lô trên màn phố (hoặc ô trại trên bản đồ lớn) → màn lưới nhìn từ trên (C1).
- Xem: thấy công trình, người đang làm, cái gì đang đứng vì thiếu người.
- Sửa: bấm nhấc, bấm đặt, Esc huỷ; **dời miễn phí**; công trình không chồng nhau.
- Xây mất 1 tháng, trả tiền lúc đặt. Huỷ trong tháng thì hoàn.
- **Luật đường** [ĐỀ XUẤT, thay «vị trí chỉ để nhìn»]: nhà và xưởng chỉ hoạt động khi **mặt trước (phía nam) chạm đường nối tới cổng**; ruộng, vườn chạm cạnh nào cũng được. Đường 5 bạc một ô nhỏ. Luật «gác che kho» của `198` thuộc phần trộm nên để sau.
- Xây, dời, phá, vẽ đường làm trên **bản nháp**, hiện tổng tiền; «Áp dụng» mới trừ tiền (C11). Dời miễn phí; huỷ công trình đang dựng thì hoàn đủ, phá công trình đã xong không hoàn.
- Mua, xây, thuê làm tại chỗ; sổ tay chỉ để xem.

```
Bản đồ lớn ─┬─► Trấn (màn phố như cũ) ──► «Đất của bạn» ──► lưới ô
            └─► Ô trại ─────────────────────────────────► lưới ô
```

Sau này làm trấn chủ thì mở cùng chế độ lưới cho cả khu đất. Dữ liệu vì vậy lưu theo «khu đất của một nơi → danh sách lô», không lưu gắn vào người.

## 6. Công trình

Tiền tính bằng **L** = một tháng lương người bậc thấp (khoảng 150 bạc). Giá `198` tính theo giá nhà (3.600 bạc) nên quá cao so với thu nhập đo được ở `203`.

**Đợt một**

| Công trình | Ô | Giá | Người làm | Ra gì | Dùng lại |
|---|---|---|---|---|---|
| Nhà ở | 2×2 | 2 L | — | Chỗ ở 3 người; hết chỗ thì không nhận thêm người ở lại | chỗ ngủ |
| Kho | 2×2 | 2 L | — | Sức chứa thêm (lô nào cũng có sẵn chỗ chứa nhỏ, không bắt buộc dựng Kho); đầy thì người làm nghỉ tay | — |
| Vườn dược | 2×2 | 3 L | 1 người trồng | Dược liệu vào kho | vườn dược |
| Ruộng | 3×3 | 2,5 L | 1–3 | Lương ăn cho người trong đất, dư thì bán | trại |
| Từ đường | 2×2 | 4 L | — | Lập tộc; chỗ nhận môn khách | — |

**Đợt hai**

| Công trình | Ô | Giá | Người làm | Ra gì | Dùng lại |
|---|---|---|---|---|---|
| Xưởng rèn | 3×2 | 6 L | thợ rèn + phụ | Vũ khí, pháp bảo vào kho | thợ rèn |
| Đan phòng | 3×2 | 6 L | đan sư | Đan vào kho | luyện đan |
| Tĩnh thất | 2×2 | 4 L | — | Tu và phá cảnh ở nhà, tin không lộ ra | phòng tu, nơi kín |
| Võ trường | 3×3 | 8 L | võ sư | Môn khách lên nấc nhanh hơn | chỉ điểm |
| Tiệm | 2×2 | 6 L | chưởng quỹ | Bán hàng trong kho giá lẻ | chợ, ký gửi |
| Nhà trọ | 3×3 | 5 L | tiểu nhị | Tiền phòng; khách quen thành môn khách | nhà trọ |

**Đợt trộm cướp (để sau):** phòng gác, hộ viện, tường cổng.

Lô nghèo 36 ô: Nhà ở, Kho, Vườn hết 12 ô; thêm Ruộng 9 và Từ đường 4 thì còn 11 ô, chưa đủ cho Xưởng cùng Đan phòng. Phải chọn.

## 7. Người làm

- **Tuyển** qua bảng tuyển đang có: gia chủ treo vai và mức công, sang tháng người rảnh quanh đó tự cân nhắc đến xin, gia chủ chọn.
- **Cân nhắc** dùng yếu tố đã có (`cong_viec`, `quy_nguoi`, hợp tay nghề); thêm khi cần: xa nơi quen, thế của gia chủ.
- **Sản lượng** = mức gốc × (1 + 0,15 × bậc nghề). Không người thì công trình **đứng**.
- **Hằng tháng** cần đủ ba thứ: công (quỹ), ăn (ruộng hoặc mua), chỗ ở (nếu ở lại). Thiếu thì người làm cân nhắc bỏ; báo trước một tháng.
- **Lên môn khách:** gia đinh làm lâu, hảo cảm cao, được dạy → tự xin, hoặc gia chủ mời và họ cân nhắc.

## 8. Tiền và hàng

```
Người làm ─► hàng vào KHO TỘC ─┬─► dùng (tu, phá cảnh, luyện đan, nuôi người)
                               ├─► bán / ký gửi ở chợ nơi đó ─► QUỸ TỘC
                               └─► cất chờ giá
QUỸ TỘC ─► công, giống, sửa ─► người làm
        ─► thuế đất ─► thế lực giữ nơi (hoặc quỹ thị trường nếu nơi không chủ)
```

- **Không có đường nào trả bạc thẳng cho chủ.** Hàng phải bán được mới ra tiền, giá theo chợ. (Trại và vườn ở nhà hiện đang trả thẳng hoặc tự bán; đất riêng không theo.)

| Khoản [ĐỀ XUẤT] | Mức tạm |
|---|---|
| Thuê lô | cọc 1 L, tô 0,2 L mỗi tháng (đã gồm thuế); **lô thuê chỉ ở bậc Nghèo**, muốn nâng phải mua |
| Mua lô thôn / trấn / thành | 12 / 24 / 36 L |
| Thuế đất lô đã mua | 0,1 L mỗi tháng × 1, 2, 3, 5 theo bậc |
| Công một người | theo bảng tuyển đang có |

**Chưa tính được có lãi hay không.** Trước khi code phải tính một lô nghèo (1 trồng, 1 làm ruộng) theo giá chợ thật: thu trừ công, tô phải dương sau khi bán, và hoàn vốn trong khoảng 1–2 năm trong game.

## 9. NPC

- **Thế gia sẵn có:** có lô dựng sẵn, người chơi vào xem được. Kinh tế của họ vẫn chạy như thế lực hiện tại.
- **NPC tự mua đất, tự lập tộc: [ĐỂ SAU]** — mở khi số đo cho thấy NPC khá giả mua nổi. Hiện nhà 3.600 bạc, trung vị 286, năm năm không ai mua.
- NPC làm gia đinh, môn khách: có từ đợt đầu.

## 10. Bước làm

| Bước | Làm | Cổng kiểm |
|---|---|---|
| X0 | Tính kinh tế lô nghèo bằng số thật; thử lập một thế lực mới trong mã xem vướng gì | Có bảng thu chi; danh sách chỗ mã vơ nhầm |
| X1 | Một trấn sau cờ thử: thuê lô 6×6, màn lưới, Nhà ở + Kho + Vườn + Ruộng, người làm thật, thuế | Chơi 12 tháng; phần lớn tháng có việc đáng quyết, không thì dừng và sửa |
| X2 | Mua đất, bậc, Từ đường, lập tộc, môn khách | Lưu, nạp, tất định đạt; môn khách rời thế lực cũ không làm hỏng gì |
| X3 | Công trình đợt hai, lên thế gia | Một ván đi được từ lô nghèo tới thế gia trong thử tự động |
| X4 | Trại bên ngoài **cùng với** trộm cướp, gác, hộ viện | Trại không gác bị đánh, có gác giữ được |
| X5 | Bỏ «mỗi người một nhà» (C8) | Chỉ làm khi X2 đã chơi ổn; bot không lỗi, không ai đói hàng loạt |
| X6 | NPC mua đất, lập tộc | Sau vài năm có tộc mới của NPC |

Trại bên ngoài đặt ở X4 vì **thiếu trộm cướp thì ngoài trấn chỉ có lợi** (không thuế, không rủi ro).

## 11. Để sau

| Việc | Mở ở | Ghi chú |
|---|---|---|
| Trộm cướp, hộ viện, gác; bán tin kho, lịch chủ (lõi của `199`) | X4 | [CHỐT] tạm bỏ |
| Đơn đặt có hạn, bảo kê, người bị truy xin nương thân, thợ ra riêng, chủ nợ (`199` §3) | sau X3 | Mỗi thứ một thiết kế riêng |
| Nhiều đời, truyền ngôi, người chơi già | chưa hẹn | C3 |
| Trấn chủ xây cả trấn | sau X6 | Dùng lại chế độ lưới |
| Bên trong thế gia theo `178` §5 (các chi, nội viện, liên hôn) | sau X3 | |

## 12. Tự phản biện

1. **Chưa chắc có lãi.** Mọi giá đều tạm và chưa đối chiếu giá chợ. X0 có thể làm đổi cả bảng §6, §8.
2. **Lập thế lực mới có thể đắt.** Mã viết với giả định danh sách thế lực cố định; đây là rủi ro kỹ thuật lớn nhất.
3. **Lưới ở đợt đầu gần như trang trí:** vị trí chưa có tác dụng, chỉ có sức chứa. Nếu X1 thấy nhàm, phải thêm luật vị trí hoặc coi lưới là phần cho đẹp.
4. **Lượt một tháng:** xếp xong có thể chỉ còn bấm qua. Cổng kiểm X1 chính là để bắt chỗ này.
5. **Môn khách rời môn phái cũ** làm thế giới đổi: môn phái mất người. Cần trần số môn khách và cân nhắc «bỏ môn» đủ nặng.
6. **Tộc giống môn phái nhỏ.** Ba điểm khác ở §3.1 có đủ để người chơi thấy khác không thì chưa biết.
7. **Phạm vi:** bảy bước, 11 công trình. Nếu chỉ làm được một phần thì X1–X2 đã là một trò chơi trọn: đất, người, hàng, tộc.

## 14. Phản biện 2026-12-29 và cách xử lý

| Điểm | Xử lý |
|---|---|
| Nhảy từ danh sách sang màn lưới | Hết: C10, đất nằm ngay trên bản đồ nút |
| Vị trí chỉ để trang trí | Luật đường ở §5 |
| Thuê lợi hơn mua ở bậc cao (thuê 0,2 L, thuế lô mua bậc Giàu 0,3 L) | Lô thuê chỉ ở bậc Nghèo (§8) |
| Tộc nhét vào danh sách thế lực (≈97 dòng ở 33 file đụng tới) | Giữ `S.toc` tách riêng; chỉ đăng ký thành thế lực khi lên Thế gia |
| Môn khách làm rỗng môn phái | Số NPC hiện là tạm; đếm số người bị rút, chưa đặt trần |
| Vốn đầu quá cao (ván mới 300 bạc, lô đủ đồ ≈ 1.575) | Chỗ chứa sẵn (không bắt buộc Kho); vào bằng cọc + Vườn, gia chủ tự làm thay |
| Trại ngoài chưa mở | Trước X4 không có nút khai hoang ô ngoài |
| Trang 3D tải thư viện từ mạng | Đóng gói `demo/lib/three/` (0.160.0, MIT). Phát hành: Electron (Steam), Capacitor (Android) |
| Máy yếu / điện thoại | Chưa đo: đóng APK thử trước khi coi là xong |

## 15. X0: tính thử lô nghèo (2026-12-29)

Giá đọc từ game đang chạy: L = 150 bạc; dược liệu phổ thông phẩm 1 giá gốc 10, chợ làng 5, chợ trấn đang cạn 25, hiệu thu mua 2; phẩm 2 giá gốc 24; vườn một lứa phẩm 1: 20 đơn vị mỗi ô mỗi 3 tháng, giống bằng 25% giá lứa; lương thực: trại có người làm 90 đơn vị mỗi 4 tháng, giá 6.

Một lô: Vườn 4 ô + Ruộng, 2 người làm, thuê đất (bạc mỗi tháng):

| Bán ở đâu | Thu vườn | Thu ruộng | Công 0,45 L ×2 + tô | Lãi | Công 1 L ×2 + tô | Lãi |
|---|---|---|---|---|---|---|
| Hiệu thu mua | ~40 | ~50 | 166 | **−76** | 330 | **−240** |
| Chợ làng đã đầy | ~100 | ~99 | 166 | +33 | 330 | **−131** |
| Chợ theo giá gốc | ~200 | ~99 | 166 | +133 | 330 | −31 |
| Chợ trấn đang thiếu | ~500 | ~99 | 166 | +433 | 330 | +269 |

Kết luận (tính tay từ giá thật, chưa đo bằng cách chạy nhiều tháng):
1. Lô nghèo **chỉ có lãi khi bán ra chợ** (không bán cho hiệu thu mua) **và công người làm khoảng 0,45 L** (cùng thang tiền công NPC `THUE.CF.npc`). Vốn vào 975 (cọc + Vườn + Ruộng) thu về sau khoảng 7–30 tháng tuỳ chợ.
2. Công đề nghị ghi vào X1: 0,45 L mỗi người (tạm); hàng của đất riêng ra chợ nơi đó như kho chung.
3. Cảnh báo: hàm ước lãi của vườn hiện tại (`VUON.uocLai`) cho khoảng 2.200 bạc mỗi tháng với vườn 4 ô khi được chọn giống phẩm cao. Đợt một nên giới hạn đất riêng ở phẩm 1–2, nếu không vườn lấn hết mọi công trình khác.
4. Phần «thử lập thế lực mới»: đã chốt giữ `S.toc` tách riêng (§14), chưa cần thử.

## 16. X1 đã làm trong game, và điều đo được (2026-12-29)

- Thuê lô → xây → treo bảng → người tự cân nhắc đến xin → Vườn / Ruộng ra hàng → bán ở chợ. Sau cờ `?3d=1`.
- **Công 0,45 L hầu như không ai nhận ở trấn:** phần lớn người quanh đó là người đang tu, mất giờ tu tính đắt. Có người đến khi treo 150–220.
- **Ở 150–220 thì lô phẩm 1 lỗ:** vườn khoảng 130 bạc mỗi tháng theo giá chợ, ruộng khoảng 100.
- Hướng sửa (chưa làm): người làm thuê là dân thường không tu (thêm vào thế giới), hoặc đất riêng ra hàng quý hơn khi có người tay nghề cao. Không nâng giá bán.

## 13. Chờ chốt

1. **Gia tộc = định nghĩa và ba loại người ở §3** có đúng ý không? Nhất là môn khách phải rời thế lực cũ.
2. **Thôn** có tính là «bên trong» (chịu thuế) như trấn, thành không?
3. **Thuê lô trước khi mua** (để người chơi nghèo vào sớm): giữ không?
4. **Đợt đầu vị trí công trình chỉ để nhìn:** được không?
