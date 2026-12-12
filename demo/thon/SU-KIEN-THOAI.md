# Thôn Thanh Hà: toàn bộ sự kiện và thoại

Xuất từ mã ngày 2026-12-08 để duyệt chữ. Chữ trong mã được chép nguyên văn. Chỗ ghép động ghi dạng {tên}, {số}…

**Cách đọc.** Mỗi sự kiện có mã id, file:dòng, điều kiện, mở cảnh, lựa chọn, câu đáp, hậu quả. `cờ` là biến ẩn (xem phụ lục). «Dẫn chuyện» là lời người kể, không có chân dung.

Đường dẫn: `thon_lat_cat.json`, `thon_thanh_ha.json` ở `the_gioi/du_lieu/` (sinh ra `demo/thon/data_thon.js`); `thon.js`, `song.js`, `ui.js` ở `demo/thon/`; `*.js` khác ở `demo/he/`.

## Mục lục

1. [Mở đầu ván](#mo-dau)
2. [Mạch chính](#mach-chinh): [C1](#sk-C1) [C2](#sk-C2) [C3](#sk-C3) [C4](#sk-C4) [C5](#sk-C5) [C6](#sk-C6) [C7](#sk-C7) [C10](#sk-C10)
3. [Đêm lâu la, đánh trại, đêm công, kết ván](#dem-lon): [dem](#dem) [trai](#trai) [cong](#cong) [kết](#ket)
4. [Chuyện riêng](#chuoi): [Chuyện của Linh Nhi](#chuoi-y_nu) · [Chuyện của lò rèn](#chuoi-tho_ren) · [Chuyện của võ đường](#chuoi-vo_quan_chu) · [Chuyện của đội tuần](#chuoi-bo_dau) · [Chuyện của bà lang](#chuoi-ba_lang) · [Chuyện của sư gia](#chuoi-su_gia)
5. [Sự kiện trong thôn](#su-kien):
   - [Yên](#gd1): [H14 Cơm nợ](#sk-H14) · [SG1 Chén trà của sư gia](#sk-SG1) · [H1 Sắt tốt cho lò](#sk-H1) · [T3 Tiền qua cổng](#sk-T3) · [N5 Sói xuống bìa rừng](#sk-N5) · [N1 Nước lên mất lúa](#sk-N1) · [N11 Mả không bia](#sk-N11) · [T1 Gánh rượu lên núi](#sk-T1)
   - [Siết](#gd2): [H8 Dấu dịch](#sk-H8) · [N13 Chín ngón chỉ đường](#sk-N13) · [H5 Con nợ nhà họ Lôi](#sk-H5) · [N2 Trâu bị dắt đi](#sk-N2) · [N3 Con đò thủng](#sk-N3) · [H12 Sổ nợ ông Tạ](#sk-H12) · [H2 Món nợ tới hạn](#sk-H2) · [N8 Sập mỏ](#sk-N8) · [T2 Khách trọ không ghi sổ](#sk-T2) · [SG2 Người gõ cửa đêm](#sk-SG2) · [N9 Chặn đường đoàn tiêu](#sk-N9)
   - [Rạn](#gd3): [H11 Kho gạo ở gò](#sk-H11) · [H6 Thầy thổ huyết](#sk-H6) · [H9 Người bệnh trong buồng](#sk-H9) · [H15 Lời thề chín ngón](#sk-H15) · [N4 Hàng lạ ban đêm](#sk-N4) · [N7 Cửa hầm bị lấp](#sk-N7) · [H13 Hàng thịt chỉ điểm](#sk-H13) · [N6 Cây sâm và đứa con](#sk-N6) · [H3 Lửa lò sáng đêm](#sk-H3) · [N12 Giá của sự yên ổn](#sk-N12) · [H7 Trận khoẻ lại](#sk-H7)
   - [Trước bão](#gd4): [H4 Hai người lính cũ](#sk-H4) · [H16 Phản trong bang](#sk-H16) · [H17 Cứu viện bị từ chối](#sk-H17) · [H18 Giá của một tin](#sk-H18) · [H19 Phó trại một mình](#sk-H19) · [N10 Đoàn tiêu trở lại](#sk-N10)
6. [Tai hoạ tìm đến](#tai-hoa): [Z_thu1](#sk-Z_thu1) [Z_thu2](#sk-Z_thu2) [Z_thu3](#sk-Z_thu3) [Z_dich](#sk-Z_dich) [Z_dem1](#sk-Z_dem1) [Z_luong](#sk-Z_luong) [Z_chay](#sk-Z_chay) [Z_dem2](#sk-Z_dem2) [Z_dem3](#sk-Z_dem3)
7. [Xích mích](#xich-mich)
8. [Đời sống trong xóm và người tự tìm đến](#doi-song)
9. [Thoại theo nhân vật](#nhan-vat): [Cố Thiết Chùy](#nv-tho_ren) · [Lôi Chấn Sơn](#nv-vo_quan_chu) · [Lôi Tiểu Hổ](#nv-de_tu) · [Bạch Hồi Xuân](#nv-y_su) · [Bạch Linh Nhi](#nv-y_nu) · [Bà lang Hà](#nv-ba_lang) · [Lão Phương](#nv-lao_phuong) · [Mạc Phú](#nv-lao_ban_gao) · [Trương Đồ](#nv-hang_thit) · [Ông Tạ](#nv-ta_tap_hoa) · [Bà Sáu](#nv-ba_sau) · [Cô Lan](#nv-co_lan) · [Âu Dương Tú](#nv-tuu_lau) · [Lưu Bát](#nv-chu_com) · [Thằng Chuột](#nv-chuot) · [Cửu Chỉ Cái](#nv-cai_cai) · [Lục Văn Chương](#nv-huyen_lenh) · [Tiền Bất Nhị](#nv-su_gia) · [Tần Thiết Hổ](#nv-bo_dau) · [Ngô Dũng](#nv-do_dau) · [Ngô Cẩu](#nv-tuan_dinh) · [Triệu Vạn Kim](#nv-trieu_van_kim) · [Hồ Tam](#nv-ho_tam) · [Mã Trấn Viễn](#nv-tieu_dau) · [Giang Bát](#nv-tlh_bang) · [Lý Tam Đao](#nv-tlh_dau) · [Quan Cuồng](#nv-boss) · [Quan Nhị](#nv-nhi_dau) · [Mạc Tiên Sinh](#nv-quan_su)
10. [Địa điểm và việc làm](#dia-diem): [Nhà mình (cạnh lò rèn)](#noi-nha) · [Chợ thôn](#noi-cho) · [Quán rượu Túy Tiên](#noi-quan) · [Nhà thuốc Bạch](#noi-thuoc) · [Võ đường họ Lôi](#noi-vo) · [Lò rèn lão Cố](#noi-ren) · [Nhà lý trưởng](#noi-lytruong) · [Nhà phú hộ Triệu](#noi-trieu) · [Miếu Thổ Địa](#noi-mieu) · [Cổng thôn và luỹ tre](#noi-cong) · [Ruộng lúa ven thôn](#noi-ruong) · [Bến sông](#noi-ben) · [Gò mả](#noi-go) · [Rừng Thanh Phong](#noi-rung) · [Mỏ cũ Hồng Sơn](#noi-mo) · [Đường lên Trấn](#noi-duong) · [Hắc Phong Trại](#noi-trai)
11. [Thông báo hệ thống, sổ sáng, tương tác](#he-thong)
12. [Mô phỏng và Sổ thiên cơ](#mo-phong)
13. [Chữ giao diện](#giao-dien)
14. [Chữ trong trận đánh](#tran-danh)
15. [Phụ lục: cờ ẩn](#co)
16. [Lỗi chính tả và chỗ đáng xem lại](#loi)

<a id="mo-dau"></a>

## 1. Mở đầu ván

*Nguồn:* thon_lat_cat.json:1012. Điều kiện: bấm «Vào ván». Tiêu đề hộp: «Thôn Thanh Hà».

- **Dẫn chuyện:** Thôn Thanh Hà nằm lọt giữa hai dãy núi. Luỹ tre cũ, một cái cổng gỗ, hơn hai chục nóc nhà có khói.
- **Dẫn chuyện:** Cha bạn từng quai búa ở lò rèn bên cạnh. Ông mất mùa đông trước, để lại một gian nhà, vài đấu gạo và ít bạc vụn.
- **Cố Thiết Chùy:** Dậy chưa? Nhà còn gạo không? Thiếu thì sang tao, đừng chết đói rồi bảo hàng xóm vô tâm.
- **Dẫn chuyện:** Trên núi là Hắc Phong Trại. Người lớn trong thôn không nhắc tên ấy sau lúc trời tối.
- **Dẫn chuyện:** Dưới gối cha để lại một cuốn sổ trắng. Đặt tay lên, bạn thấy được những ngày chưa tới, rồi tỉnh dậy ở đúng chỗ cũ. Mỗi lần xem đều phải trả giá.

<a id="mach-chinh"></a>

## 2. Mạch chính (C1–C10)

<a id="sk-C1"></a>
### C1 — Xác người đưa thư
*Nguồn:* thon_lat_cat.json:1123 (thoại, điều kiện) · thon_thanh_ha.json:69 (tên, thẻ, nhãn lựa chọn)
*Điều kiện:* ngày 2–6, mọi buổi trừ Đêm, tại Đường lên Trấn; người chơi bấm vào (được «Để sau»); còn mặt ở thôn, không bị giam: Thằng Chuột.
*Chữ phụ trên nút ❗:* Người đưa thư lên Trấn nằm chết cạnh đường. Túi thư rỗng. Thằng Chuột đứng nấp xem.

**Mở cảnh**

- **Dẫn chuyện:** Bên khúc đường lên Trấn có đôi chân đi giày vải thò ra khỏi bụi.
- **Dẫn chuyện:** Là anh đưa thư. Túi thư lộn ngược. Cỏ quanh đó bị giẫm nát bởi hơn một đôi giày.
- **Thằng Chuột:** (thì thào) Em thấy... nhưng em đói quá, nói không ra.

**Lựa chọn**

1. **Báo đội tuần**
   - Câu đáp:
     - **Tần Thiết Hổ:** Ngươi không đụng vào gì chứ? Tốt. Chuyện này đừng kể ngoài chợ.
   - Tóm tắt kết quả trong dữ liệu (chỉ hiện nếu không còn câu đáp nào): Tần Thiết Hổ ghi nhớ bạn là người biết điều.
   - Hậu quả: hảo cảm Tần Thiết Hổ +10 · cờ `ho_biet`
2. **Lục xác trước**
   - Câu đáp:
     - **Dẫn chuyện:** Mười hai đồng bạc, và một góc thư còn dính dấu sáp hình con hạc gãy cánh.
   - Tóm tắt kết quả trong dữ liệu (chỉ hiện nếu không còn câu đáp nào): Được ít bạc và một mảnh thư đóng dấu lạ.
   - Hậu quả: +12 bạc · cờ `manh_thu`
3. **Dỗ thằng Chuột kể**
   - Điều kiện bấm được: có ≥ 1 đấu gạo. Chữ trên nút khi khoá: «cần: 1 đấu gạo»
   - Ghi chú điều kiện trong dữ liệu (không hiện trên màn hình): cho nó một bữa
   - Câu đáp:
     - **Thằng Chuột:** Có hai người. Một ông đi dép cỏ trên núi. Một ông đi giày đen, đế còn mới, người trong thôn mình mới có.
   - Tóm tắt kết quả trong dữ liệu (chỉ hiện nếu không còn câu đáp nào): Nó thấy hai người, một người đi giày của người trong thôn.
   - Hậu quả: −1 đấu gạo · hảo cảm Thằng Chuột +18 · cờ `chuot_ke`

**Nếu bỏ lỡ quá hạn** (sổ sáng): Người ta chôn anh đưa thư ở gò mả. Không ai hỏi thêm câu nào.
- Hậu quả: không đổi gì

<a id="sk-C2"></a>
### C2 — Lệnh góp lương
*Nguồn:* thon_lat_cat.json:1598 (thoại, điều kiện) · thon_thanh_ha.json:72 (tên, thẻ, nhãn lựa chọn)
*Điều kiện:* tự ập đến ngày 12, buổi Sáng (hoặc ngay sau đó), tại Nhà lý trưởng; không hoãn được; còn mặt ở thôn, không bị giam: Tiền Bất Nhị, Lục Văn Chương, Lôi Chấn Sơn.
*Chữ phụ trên nút ❗ (kiểu này không có nút, người chơi không thấy):* Lý trưởng gọi cả thôn: nộp lương cho trại để mua bình yên. Sư gia cầm sổ đọc tên từng nhà.

**Mở cảnh**

- **Dẫn chuyện:** Kẻng gọi cả thôn ra sân nhà lý trưởng.
- **Tiền Bất Nhị:** Hắc Phong Trại có lời: mỗi nhà góp một phần lương, trại lo cho thôn yên.
- **Lục Văn Chương:** Nộp. Nhà nào cũng nộp. Không bàn.
- **Lôi Chấn Sơn:** Nộp một lần là nộp cả đời.
- **Tiền Bất Nhị:** (mở sổ) Nhà thợ rèn cũ, một người. Nộp gì?
- **Tiền Bất Nhị:** (liếc bạn, rất nhanh) Nhà này có tên trong cả sổ chính lẫn sổ phụ của ta. _[chỉ hiện khi có cờ `sg_chep` (SGC1 «Chép đúng, giữ lại một bản sao»; SGC1 «Chép đúng rồi thôi»)]_

**Lựa chọn**

1. **Nộp phần nhà mình**
   - Điều kiện bấm được: có ≥ 3 đấu gạo. Chữ trên nút khi khoá: «cần: 3 đấu gạo»
   - Ghi chú điều kiện trong dữ liệu (không hiện trên màn hình): gạo hoặc bạc
   - Câu đáp:
     - **Tiền Bất Nhị:** Biết điều.
     - **Dẫn chuyện:** Ba đấu gạo nằm trên xe. Bếp nhà bạn từ nay nấu dè.
   - Tóm tắt kết quả trong dữ liệu (chỉ hiện nếu không còn câu đáp nào): Yên được một thời gian; trại thêm lương.
   - Hậu quả: −3 đấu gạo · hảo cảm Lục Văn Chương +8, hảo cảm Lôi Chấn Sơn −8 · cờ `nop_luong` → đêm công lùi 2 ngày, đêm công hở: «trại no lương nhờ lúa của thôn»
2. **Đứng ra phản đối**
   - Ghi chú điều kiện trong dữ liệu (không hiện trên màn hình): Danh vọng hoặc cảnh giới đủ để người ta nghe
   - Câu đáp:
     - **Dẫn chuyện:** Bạn bước ra giữa sân. Im một lúc, rồi võ đường đứng ra sau bạn, rồi thêm vài nhà.
     - **Lục Văn Chương:** Được. Có chuyện gì, ngươi gánh.
   - Tóm tắt kết quả trong dữ liệu (chỉ hiện nếu không còn câu đáp nào): Một số nhà theo bạn; lý trưởng ghi hận.
   - Hậu quả: hảo cảm Lôi Chấn Sơn +15, hảo cảm Ngô Dũng +8, hảo cảm Lục Văn Chương −20, hảo cảm Tiền Bất Nhị −25 · cờ `dung_len` → đêm công sớm 3 ngày
3. **Xin chép sổ thay sư gia**
   - Điều kiện bấm được: Cảm giác ≥ 0.85 × ngưỡng cảnh giới. Chữ trên nút khi khoá: «cần: Cảm giác {số}»
   - Ghi chú điều kiện trong dữ liệu (không hiện trên màn hình): đã biết chữ hoặc Cảm giác cao
   - Câu đáp:
     - **Dẫn chuyện:** Bạn chép hộ mấy trang. Có chỗ cộng không khớp, ngay trang lý trưởng tự tay điểm chỉ.
   - Tóm tắt kết quả trong dữ liệu (chỉ hiện nếu không còn câu đáp nào): Thấy sổ có khoản không khớp.
   - Hậu quả: hảo cảm Tiền Bất Nhị +3 · manh mối mới (hiện ở bảng Bản thân): «Khoản lương lệch nằm đúng trang có dấu điểm chỉ của lý trưởng.» · cờ `so_lech`

<a id="sk-C3"></a>
### C3 — Người đi cổng sau
*Nguồn:* thon_lat_cat.json:2398 (thoại, điều kiện) · thon_thanh_ha.json:73 (tên, thẻ, nhãn lựa chọn)
*Điều kiện:* ngày 15–26, buổi Đêm, tại Cổng thôn và luỹ tre; người chơi bấm vào (được «Để sau»); có cờ `chuot_ke` (C1 «Dỗ thằng Chuột kể»); còn mặt ở thôn, không bị giam: Thằng Chuột.
*Chữ phụ trên nút ❗:* Nửa đêm, cổng sau hé. Ngô Cẩu quay mặt đi.

**Mở cảnh**

- **Thằng Chuột:** Anh ơi... đêm nay then cổng sau lại kêu.
- **Dẫn chuyện:** Nửa đêm, cổng sau hé một khe. Ngô Cẩu đứng quay lưng, huýt sáo rất khẽ.
- **Dẫn chuyện:** Phong thư bạn mang hôm nọ cũng đi đúng đường này. _[chỉ hiện khi có cờ `sg_thu` (SGC2 «Đem thư ra cổng sau, không hỏi»; SGC2 «Mở thư xem rồi gắn lại, đem ra»)]_

**Lựa chọn**

1. **Rình theo**
   - Điều kiện bấm được: Thân pháp ≥ 0.95 × ngưỡng cảnh giới. Chữ trên nút khi khoá: «cần: Thân pháp {số}»
   - Ghi chú điều kiện trong dữ liệu (không hiện trên màn hình): Thân pháp đủ để không lộ
   - Câu đáp:
     - **Dẫn chuyện:** Bạn nằm bẹp dưới rãnh. Người bước ra là sư gia Tiền Bất Nhị. Kẻ đứng đợi đi dép cỏ trên núi.
   - Tóm tắt kết quả trong dữ liệu (chỉ hiện nếu không còn câu đáp nào): Thấy sư gia gặp người của trại.
   - Hậu quả: tăng Thân pháp · cờ `bat_gap`
2. **Ép Ngô Cẩu khai**
   - Ghi chú điều kiện trong dữ liệu (không hiện trên màn hình): thắng hoặc doạ được hắn
   - Dòng phụ trên nút: «đấu Ngô Cẩu (Luyện Nhục) · bạn {đánh giá}»
   - Câu đáp khi thắng:
     - **Ngô Cẩu:** Giờ Sửu! Giờ Sửu, đêm chúng xuống! Đừng đánh nữa, tôi chỉ mở then thôi!
   - Tóm tắt kết quả trong dữ liệu (chỉ hiện nếu không còn câu đáp nào): Hắn khai giờ hẹn; từ mai hắn bị thay gác.
   - Hậu quả: vào trận với «Ngô Cẩu» (Luyện Nhục); các hậu quả còn lại chỉ áp khi THẮNG · hảo cảm Ngô Cẩu −30, hảo cảm Tần Thiết Hổ +8 · cờ `bat_gap`, `cau_doi` → Ngô Cẩu góp sức đêm công
   - Khi THUA: **Dẫn chuyện:** Bạn thua. Người ta khiêng bạn về, việc dang dở.
3. **Báo Lưu Bát để ý khách trọ**
   - Điều kiện bấm được: Lưu Bát không ghét bạn. Chữ trên nút khi khoá: «cần: Lưu Bát: lạ»
   - Ghi chú điều kiện trong dữ liệu (không hiện trên màn hình): Lưu Bát không ghét bạn
   - Câu đáp:
     - **Lưu Bát:** Được, mắt tôi tinh lắm. Nhớ trả công.
   - Tóm tắt kết quả trong dữ liệu (chỉ hiện nếu không còn câu đáp nào): Quán cơm giữ giùm một cặp mắt.
   - Hậu quả: hảo cảm Lưu Bát +5 · cờ `tro_la` → Lưu Bát góp sức đêm công

<a id="sk-C4"></a>
### C4 — Trang sổ có dấu tay
*Nguồn:* thon_lat_cat.json:2482 (thoại, điều kiện) · thon_thanh_ha.json:74 (tên, thẻ, nhãn lựa chọn)
*Điều kiện:* ngày 18–27, mọi buổi trừ Đêm, tại Miếu Thổ Địa; người chơi bấm vào (được «Để sau»); có cờ `bt_so` (SG2 «Nhận trang sổ và bạc»; SG2 «Bảo để nghĩ đã»); còn mặt ở thôn, không bị giam: Lục Văn Chương.
*Chữ phụ trên nút ❗:* Sư gia đưa bằng cớ buộc tội lý trưởng. Tin ngay, tự tìm thêm, hay bán tin.

**Mở cảnh**

- **Dẫn chuyện:** Trang sổ có dấu điểm chỉ vẫn nằm trong ngực áo. Chuyện này không giấu mãi được.
- **Tiền Bất Nhị:** (hạ giọng) Cả thôn chỉ ngươi đủ gan nói ra. Cứ nói trước mặt mọi người, ta đứng sau lưng ngươi. _[chỉ hiện khi CHƯA có cờ `sg_hua` (SGC3 «Nhận phần, làm theo ông») và CHƯA có cờ `sg_lat` (SGC3 «Đưa bản sao sổ phụ ra giữa sân») và CHƯA có cờ `sg_tu` (SGC3 «Từ chối thẳng, rời đi»)]_
- **Tiền Bất Nhị:** (thì thầm) Làm như đã hẹn. Tố lý trưởng, đừng nhắc đến ta. _[chỉ hiện khi có cờ `sg_hua` (SGC3 «Nhận phần, làm theo ông»)]_
- **Tiền Bất Nhị:** (mắt đỏ) Bản sao ở trong tay ngươi, nên ngươi nghĩ ngươi thắng? Hôm nay nói đi. Ta xem ngươi dám nói thế nào. _[chỉ hiện khi có cờ `sg_lat` (SGC3 «Đưa bản sao sổ phụ ra giữa sân»)]_
- **Tiền Bất Nhị:** (lạnh) Ngươi chê ta, nhưng trang này vẫn do ta đưa. Muốn dùng thì dùng, đừng quay lại chỗ ta. _[chỉ hiện khi có cờ `sg_tu` (SGC3 «Từ chối thẳng, rời đi») và CHƯA có cờ `sg_lat` (SGC3 «Đưa bản sao sổ phụ ra giữa sân»)]_

**Lựa chọn**

1. **Tố lý trưởng trước thôn**
   - Câu đáp:
     - **Dẫn chuyện:** Bạn giơ trang sổ giữa sân. Tiếng ồ lên. Lý trưởng nhìn dấu tay, mở miệng rồi lại ngậm.
     - **Lôi Chấn Sơn:** Khá lắm. Thôn này nợ ngươi một lần sáng mắt.
     - **Tiền Bất Nhị:** Từ nay việc thôn ta tạm lo. Đây là phần thưởng của ngươi.
     - **Dẫn chuyện:** Lý trưởng bị trói giam trong từ đường.
   - Tóm tắt kết quả trong dữ liệu (chỉ hiện nếu không còn câu đáp nào): Thôn khen bạn, sư gia thưởng bạc.
   - Hậu quả: +40 bạc · hảo cảm Tiền Bất Nhị +20, hảo cảm Lôi Chấn Sơn +10, hảo cảm Lục Văn Chương −60 · Lục Văn Chương bị trói giam · cờ `to_nham`, `cong_mo` → đêm công hở: «cổng sau mở từ trong»
2. **Gặp riêng lý trưởng, đưa trang sổ ra hỏi**
   - Điều kiện bấm được: có ít nhất 2 trong các cờ: `g_con`, `g_bac`, `bat_gap`, `sg_biet`, `sg_sao`. Chữ trên nút khi khoá: «cần: đủ 2 chỗ khiến bạn ngờ trang sổ (đang có {số})»
   - Ghi chú điều kiện trong dữ liệu (không hiện trên màn hình): đủ 2 chỗ khiến bạn ngờ trang sổ
   - Câu đáp:
     - **Lục Văn Chương:** (nhìn trang sổ rất lâu) Dấu tay này không phải của ta. Ai cho ngươi xem?
     - **Dẫn chuyện:** Bạn kể bạc lạ, kể cổng sau, kể những gì đã nghe. Ông đứng dậy đi tìm sư gia. Phòng sổ đã trống.
     - **Lục Văn Chương:** Con ta ở trên trại. Hắn ngồi ngay trong nhà ta mà canh, ta nói một câu là thằng bé mất ngón.
     - **Lục Văn Chương:** Nhà ta có một bộ khẩu quyết. Tối tối sang đây, ta hộ pháp cho ngươi. Ta cần một người đủ sức cùng lên đó.
   - Tóm tắt kết quả trong dữ liệu (chỉ hiện nếu không còn câu đáp nào): Minh oan: được tâm pháp, tối tới hộ pháp.
   - Hậu quả: hảo cảm Lục Văn Chương +48 · Lục Văn Chương nợ bạn một ân · Tiền Bất Nhị không còn ở thôn · được tâm pháp «Dưỡng Sinh Quyết» · cờ `minh_oan`, `lytruong_theo` → Lục Văn Chương góp sức đêm công, `su_gia_lo` → Tiền Bất Nhị góp sức đêm công, `ho_tin` → Tần Thiết Hổ góp sức đêm công
3. **Bán cho Âu Dương Tú**
   - Điều kiện bấm được: Âu Dương Tú không ghét bạn. Chữ trên nút khi khoá: «cần: Âu Dương Tú: lạ»
   - Câu đáp:
     - **Âu Dương Tú:** Tin này đáng giá. Đáng giá cả cho người mua thứ hai.
   - Tóm tắt kết quả trong dữ liệu (chỉ hiện nếu không còn câu đáp nào): Được bạc to; tin đến tai trại, ngày công bị dời sớm.
   - Hậu quả: +80 bạc · hảo cảm Tần Thiết Hổ −30 · cờ `ban_tin`, `cong_som` → đêm công sớm 4 ngày, đêm công hở: «chúng đến sớm, bẫy chưa xong»

**Nếu bỏ lỡ quá hạn** (sổ sáng): Sư gia vẫn giữ sổ thôn. Chuyện trang giấy không ai nhắc nữa.
- Hậu quả: không đổi gì

<a id="sk-C5"></a>
### C5 — Con tin trên trại
*Nguồn:* thon_lat_cat.json:2624 (thoại, điều kiện) · thon_thanh_ha.json:75 (tên, thẻ, nhãn lựa chọn)
*Điều kiện:* ngày 23–31, mọi buổi trừ Đêm, tại Hắc Phong Trại; người chơi bấm vào (được «Để sau»); có cờ `minh_oan` (C4 «Gặp riêng lý trưởng, đưa trang sổ ra hỏi»); còn mặt ở thôn, không bị giam: Lục Văn Chương.
*Chữ phụ trên nút ❗:* Con lý trưởng bị giữ trên trại. Cứu sớm, chuộc, hay đợi ngày đánh.

**Mở cảnh**

- **Lục Văn Chương:** Thằng bé ở gian sau bếp trại. Ta không đi được: ta vừa nhúc nhích là chúng biết.
- **Dẫn chuyện:** Cứu sớm thì trại sẽ xuống ngay. Để tới ngày đánh thì phải giữ được tới lúc đó.

**Lựa chọn**

1. **Lẻn cứu bằng đường tắt**
   - Điều kiện bấm được: Thân pháp ≥ 1 × ngưỡng cảnh giới. Chữ trên nút khi khoá: «cần: Thân pháp {số}»
   - Ghi chú điều kiện trong dữ liệu (không hiện trên màn hình): Thân pháp đủ
   - Câu đáp:
     - **Dẫn chuyện:** Bạn đưa đứa trẻ xuống bằng lối khe, vai còn đeo dây đứt.
     - **Lục Văn Chương:** (quỳ xuống giữa sân) Từ đêm nay mạng ta là của thôn.
   - Tóm tắt kết quả trong dữ liệu (chỉ hiện nếu không còn câu đáp nào): Cứu được; trại xuống ngay.
   - Hậu quả: tăng Thân pháp · hảo cảm Lục Văn Chương +20 · Lục Văn Chương nợ bạn một ân · cờ `duong_tat` → Lão Phương góp sức đêm công, `cuu_con` → trại kéo xuống gấp
2. **Thương lượng với Quan Nhị**
   - Điều kiện bấm được: (có cờ `tha_lau_la` (N2 «Đánh rồi thả người»; H9 «Giữ kín»; H9 «Hỏi gã đường lên trại»)) HOẶC (có cờ `nhi_biet` (C5 «Thương lượng với Quan Nhị»; H9 «Giữ kín»)) · có ≥ 60 bạc. Chữ trên nút khi khoá: «cần: 60 bạc»
   - Ghi chú điều kiện trong dữ liệu (không hiện trên màn hình): đã từng tha hoặc giúp người của hắn
   - Câu đáp:
     - **Quan Nhị:** Sáu chục bạc. Ta nhớ mặt ngươi.
   - Tóm tắt kết quả trong dữ liệu (chỉ hiện nếu không còn câu đáp nào): Đổi con tin bằng bạc; trại xuống ngay.
   - Hậu quả: −60 bạc · hảo cảm Quan Nhị +25, hảo cảm Lục Văn Chương +15 · cờ `nhi_biet`, `cuu_con` → trại kéo xuống gấp
3. **Dò đường, đợi ngày đánh mà đón**
   - Câu đáp:
     - **Lục Văn Chương:** Đường khe ta chỉ cho. Ngày lên đó, ta đi cùng, đón nó về một thể.
   - Tóm tắt kết quả trong dữ liệu (chỉ hiện nếu không còn câu đáp nào): Biết đường tắt; cứu con ngay trong trận.
   - Hậu quả: hảo cảm Lục Văn Chương +5 · cờ `duong_tat` → Lão Phương góp sức đêm công

**Nếu bỏ lỡ quá hạn** (sổ sáng): Lý trưởng một mình ngồi nhìn lên núi suốt đêm.
- Hậu quả: không đổi gì

<a id="sk-C6"></a>
### C6 — Họp thôn
*Nguồn:* thon_lat_cat.json:2720 (thoại, điều kiện) · thon_thanh_ha.json:76 (tên, thẻ, nhãn lựa chọn)
*Điều kiện:* ngày 25–31, buổi Sáng, tại Miếu Thổ Địa; người chơi bấm vào (được «Để sau»); còn mặt ở thôn, không bị giam: Lục Văn Chương.
*Chữ phụ trên nút ❗:* Ai cũng biết trại sắp xuống. Mỗi nhà có một điều kiện.

**Mở cảnh**

- **Lục Văn Chương:** Trại sắp xuống. Ai có gì thì nói.
- **Lôi Chấn Sơn:** Cổng chính phải có người biết võ.
- **Triệu Vạn Kim:** Nhà ta không có gì dư.

**Lựa chọn**

1. **Xin võ đường ra mặt**
   - Điều kiện bấm được: thân với Lôi Chấn Sơn từ mức «bạn». Chữ trên nút khi khoá: «cần: Lôi Chấn Sơn: bạn»
   - Ghi chú điều kiện trong dữ liệu (không hiện trên màn hình): hảo hữu với Lôi Chấn Sơn
   - Câu đáp:
     - **Lôi Chấn Sơn:** Cổng chính giao cho nhà ta.
   - Tóm tắt kết quả trong dữ liệu (chỉ hiện nếu không còn câu đáp nào): Lôi gia giữ cổng chính.
   - Hậu quả: cờ `loi_khoi` → Lôi Chấn Sơn góp sức đêm công
2. **Ép nhà Triệu mở kho**
   - Điều kiện bấm được: có cờ `trieu_thop` (N12 «Chặn xe, giữ làm chứng»). Chữ trên nút khi khoá: «cần: nắm chuyện Triệu đóng phí cho trại»
   - Câu đáp:
     - **Triệu Vạn Kim:** (mặt tím lại) Mở kho! Mở!
   - Tóm tắt kết quả trong dữ liệu (chỉ hiện nếu không còn câu đáp nào): Có bạc thuê người; Triệu oán.
   - Hậu quả: +20 bạc · hảo cảm Triệu Vạn Kim −30 · cờ `trieu_gop` → Triệu Vạn Kim góp sức đêm công
3. **Bắt tay Bang Thanh Long**
   - Điều kiện bấm được: Giang Bát không ghét bạn · có ≥ 40 bạc. Chữ trên nút khi khoá: «cần: Giang Bát: lạ · 40 bạc»
   - Ghi chú điều kiện trong dữ liệu (không hiện trên màn hình): trả giá bằng một phần chợ
   - Câu đáp:
     - **Giang Bát:** Chợ về bang. Trại để bang lo một mặt.
   - Tóm tắt kết quả trong dữ liệu (chỉ hiện nếu không còn câu đáp nào): Bang đánh trại, đổi lại thôn mất tự do.
   - Hậu quả: −40 bạc · hảo cảm Giang Bát +20 · cờ `bang_chong` → Giang Bát góp sức đêm công
4. **Gom hương dũng**
   - Điều kiện bấm được: (có cờ `dung_len` (C2 «Đứng ra phản đối»)) HOẶC (thân với Ngô Dũng từ mức «bạn») HOẶC (có cờ `dan_nho` (N1 «Xuống vác đất»; N2 «Đánh cướp lại»; N2 «Đánh rồi thả người»)). Chữ trên nút khi khoá: «cần: Ngô Dũng: bạn»
   - Ghi chú điều kiện trong dữ liệu (không hiện trên màn hình): Danh vọng đủ
   - Câu đáp:
     - **Ngô Dũng:** Trai tráng nghe ngươi thì ta cầm.
   - Tóm tắt kết quả trong dữ liệu (chỉ hiện nếu không còn câu đáp nào): Ngô Dũng có người.
   - Hậu quả: cờ `dung_du` → Ngô Dũng góp sức đêm công

<a id="sk-C7"></a>
### C7 — Đường lên trại
*Nguồn:* thon_lat_cat.json:2828 (thoại, điều kiện) · thon_thanh_ha.json:77 (tên, thẻ, nhãn lựa chọn)
*Điều kiện:* ngày 27–33, buổi Tối, tại Hắc Phong Trại; người chơi bấm vào (được «Để sau»); có cờ `duong_tat` (N2 «Bám theo»; C5 «Lẻn cứu bằng đường tắt»; C5 «Dò đường, đợi ngày đánh mà đón»; …); còn mặt ở thôn, không bị giam: Lão Phương.
*Chữ phụ trên nút ❗:* Có đường tắt. Đánh trước thì ít người, nhưng không ai ngờ.

**Mở cảnh**

- **Lão Phương:** Lối khe lên thẳng sau bếp trại. Đi đêm, đi ít người.

**Lựa chọn**

1. **Bỏ thuốc vào rượu**
   - Điều kiện bấm được: (có cờ `ruou_hen` (N4 «Hỏi thẳng»)) HOẶC (có cờ `sau_quen` (T1 «Gánh đỡ bà một đoạn»; T1 «Hỏi thẳng ai đặt rượu») · có ≥ 20 bạc). Chữ trên nút khi khoá: «cần: 20 bạc»
   - Ghi chú điều kiện trong dữ liệu (không hiện trên màn hình): Bà Sáu chịu đưa; có thang độc
   - Câu đáp:
     - **Dẫn chuyện:** Gánh rượu lên núi đúng phiên. Nửa đêm gác ngáy như sấm, trại chủ ôm bụng.
   - Tóm tắt kết quả trong dữ liệu (chỉ hiện nếu không còn câu đáp nào): Gác say, trại chủ trúng độc.
   - Hậu quả: cờ `ruou_me` → Bà Sáu góp sức đêm công, trại chủ yếu đi, `boss_yeu`
2. **Ám sát quân sư**
   - Điều kiện bấm được: cảnh giới ≥ Luyện Cốt. Chữ trên nút khi khoá: «cần: Luyện Cốt»
   - Ghi chú điều kiện trong dữ liệu (không hiện trên màn hình): Cảnh giới ngang hắn
   - Dòng phụ trên nút: «đấu quân sư Mạc Tiên Sinh (Luyện Nhục) · bạn {đánh giá}»
   - Câu đáp khi thắng:
     - **Dẫn chuyện:** Quân sư không kịp kêu.
   - Tóm tắt kết quả trong dữ liệu (chỉ hiện nếu không còn câu đáp nào): Trại mất kế.
   - Hậu quả: vào trận với «quân sư Mạc Tiên Sinh» (Luyện Nhục); các hậu quả còn lại chỉ áp khi THẮNG · Mạc Tiên Sinh chết · cờ `ke_vo` → đêm công sớm 2 ngày, Mạc Tiên Sinh góp sức đêm công, trại chủ yếu đi
   - Khi THUA: **Dẫn chuyện:** Bạn thua. Người ta khiêng bạn về, việc dang dở.
3. **Rủ Tiểu Hổ đi cùng**
   - Điều kiện bấm được: có cờ `ho_than` (H5 «Giúp trả»; H5 «Cùng nó đánh quịt»; N8 «Bới đá cứu»; …). Chữ trên nút khi khoá: «cần: đã giải nợ cờ cho nó»
   - Dòng phụ trên nút: «đấu toán gác đêm (Luyện Nhục) · bạn {đánh giá}»
   - Câu đáp khi thắng:
     - **Lôi Tiểu Hổ:** Anh đi đâu tôi đi đó.
   - Tóm tắt kết quả trong dữ liệu (chỉ hiện nếu không còn câu đáp nào): Thêm một tay đánh; nó có thể không về.
   - Hậu quả: vào trận với «toán gác đêm» (Luyện Nhục); các hậu quả còn lại chỉ áp khi THẮNG · hảo cảm Lôi Tiểu Hổ +10 · cờ `ho_theo` → Lôi Tiểu Hổ góp sức đêm công
   - Khi THUA: **Dẫn chuyện:** Bạn thua. Người ta khiêng bạn về, việc dang dở.

<a id="sk-C10"></a>
### C10 — Đốt kho lương trại
*Nguồn:* thon_lat_cat.json:4401 (thoại, điều kiện) · thon_thanh_ha.json:78 (tên, thẻ, nhãn lựa chọn)
*Điều kiện:* ngày 27–33, buổi Đêm, tại Hắc Phong Trại; người chơi bấm vào (được «Để sau»); có cờ `duong_tat` (N2 «Bám theo»; C5 «Lẻn cứu bằng đường tắt»; C5 «Dò đường, đợi ngày đánh mà đón»; …); còn mặt ở thôn, không bị giam: Lão Phương.
*Chữ phụ trên nút ❗:* Một đêm khác, mang dầu lên sườn núi đốt kho lương.

**Mở cảnh**

- **Lão Phương:** Kho lương nằm lưng chừng sườn, mái lá khô. Đi đêm, mang dầu, đừng đi cùng đêm với chuyện khác.

**Lựa chọn**

1. **Đốt kho lương trại**
   - Điều kiện bấm được: có cờ `dau_lua` (H12 «Mua lại trang sổ»; H18 «Trả nợ giùm hắn»). Chữ trên nút khi khoá: «cần: Ông Tạ cho dầu»
   - Câu đáp:
     - **Dẫn chuyện:** Kho lương cháy đỏ nửa sườn núi. Bạn chạy xuống khi tiếng la còn đuổi sau lưng.
   - Tóm tắt kết quả trong dữ liệu (chỉ hiện nếu không còn câu đáp nào): Trại đói, phải đánh khi chưa sẵn sàng.
   - Hậu quả: hao khí huyết · cờ `kho_chay` → đêm công sớm 2 ngày, trại chủ yếu đi, `boss_yeu`

<a id="dem-lon"></a>

## 3. Đêm lâu la, đánh trại, đêm công, kết ván

<a id="dem"></a>
### dem — Đêm lâu la dò thôn
*Nguồn:* thon_lat_cat.json:5536 · thon.js:554–590 · ui.js:79–86
*Điều kiện:* tự đến ngày 19, buổi Tối. Bắt buộc chọn.

**Mở cảnh**

- **Dẫn chuyện:** Đêm rằm. Chó sủa dồn từ ba phía rồi im bặt.
- **Ngô Dũng:** Chúng vào! Không đông, nhưng chia làm ba mũi: cổng, ngõ lò rèn, nhà thuốc.
- **Dẫn chuyện:** Bạn chỉ giữ được một chỗ. Hai chỗ còn lại trông vào người khác.
- Thêm nếu có cờ `tro_la` (T2 «Trả giúp một bữa rượu để ngồi cạnh»; T2 «Bắt Lưu Bát nói»; C3 «Báo Lưu Bát để ý khách trọ»): **Dẫn chuyện:** Nhớ chữ «đêm rằm», bạn đã gọi trước: kẻ trọ ở quán cơm bị trói từ chập tối, mũi nào cũng yếu đi.
- Thêm nếu có cờ `chuot_tin` (H14 «Trả cơm cho nó»): **Thằng Chuột:** Thằng Tí thở hổn hển chạy về: nó đã đếm được người đứng ở từng ngả.

Nút mỗi ngả: «Giữ: {tên ngả}», dòng phụ «đã có: {tên người}» / «chưa có ai» (nếu biết trước), hoặc «không biết ai sẽ ở đó», rồi «nếu vào trận: bạn {đánh giá}» (thêm « · ĐANG BỊ THƯƠNG: thua là chết» khi bị thương nặng).

#### Giữ: Cổng thôn (thon_lat_cat.json:5554)
Tiêu đề đoạn khi kể: «— Cổng thôn —»

- Có người giúp — Tần Thiết Hổ _[khi (có cờ `ho_biet` (C1 «Báo đội tuần»; H9 «Báo đội tuần»; H15 «Gọi đội tuần»; …)) HOẶC (thân với Tần Thiết Hổ từ mức «bạn»)]_ (còn khoẻ): Tần Thiết Hổ kéo tuần đinh chốt cổng, vì ngươi từng báo cho ông đúng việc.
- Có người giúp — Ngô Dũng _[khi (có cờ `dung_biet` (T3 «Gọi Ngô Dũng»; T3 «Giật lại gánh củi»)) HOẶC (có cờ `dung_len` (C2 «Đứng ra phản đối»))]_ (còn khoẻ): Ngô Dũng đã chịu nghe bạn, gom hương dũng sẵn sau luỹ.
- Có người giúp — Ông Tạ _[khi có cờ `dau_lua` (H12 «Mua lại trang sổ»; H18 «Trả nợ giùm hắn»)]_ (còn khoẻ): Dầu của ông Tạ cháy thành vạt lửa trước cổng.
- Có người phá — Ngô Cẩu _[khi có cờ `cau_thu` (T3 «Giật lại gánh củi»)]_: Ngô Cẩu bỏ gác đúng lúc: hắn chưa quên gánh củi.
- Vỡ ngả: Cổng bị phá, một xe gạo bị cướp, Ngô Dũng trúng đao.
- Hậu quả khi vỡ: −3 đấu gạo · Ngô Dũng bị thương nặng
- Vỡ ngả nhưng đã phòng trước: «Cổng thôn vỡ, nhưng nhờ phòng trước nên thiệt hại nhẹ hơn.»
- Giữ được (ngả bạn không đứng): «Cổng thôn giữ được.»

#### Giữ: Ngõ lò rèn và nhà bạn (thon_lat_cat.json:5622)
Tiêu đề đoạn khi kể: «— Ngõ lò rèn và nhà bạn —»

- Có người giúp — Cố Thiết Chùy _[khi (có cờ `on_co` (H1 «Cho mượn»; H1 «Ra mỏ cũ đào thay»; H2 «Đứng chắn»; …)) HOẶC (thân với Cố Thiết Chùy từ mức «bạn»)]_ (còn khoẻ): Lão Cố vác giáo đứng chắn ngõ: «Nhà mày cũng như nhà tao.»
- Có người giúp — Lôi Chấn Sơn _[khi (có cờ `dung_len` (C2 «Đứng ra phản đối»)) HOẶC (có cờ `loi_biet` (H5 «Mách cha nó»; H6 «Giữ kín, thay thầy dạy»)) HOẶC (thân với Lôi Chấn Sơn từ mức «bạn»)]_ (còn khoẻ): Lôi Chấn Sơn đến, không nói gì, đứng cạnh luỹ.
- Có người giúp — Lôi Tiểu Hổ _[khi có cờ `ho_than` (H5 «Giúp trả»; H5 «Cùng nó đánh quịt»; N8 «Bới đá cứu»; …)]_ (còn khoẻ): Tiểu Hổ nhảy qua tường: «Anh gọi thì ta tới.»
- Vỡ ngả: Nhà bạn cháy một mái, mất nửa số bạc cất.
- Hậu quả khi vỡ: mất 50% số bạc · Cố Thiết Chùy bị thương nặng
- Vỡ ngả nhưng đã phòng trước: «Ngõ lò rèn và nhà bạn vỡ, nhưng nhờ phòng trước nên thiệt hại nhẹ hơn.»
- Giữ được (ngả bạn không đứng): «Ngõ lò rèn và nhà bạn giữ được.»

#### Giữ: Nhà thuốc Bạch (thon_lat_cat.json:5684)
Tiêu đề đoạn khi kể: «— Nhà thuốc Bạch —»

- Có người giúp — Hồ Tam _[khi thân với Hồ Tam từ mức «quen mặt»]_ (còn khoẻ): Hồ Tam bỏ ngõ sau nhà Triệu, đứng trước hiên thuốc.
- Có người giúp — Lão Phương _[khi có cờ `phuong_than` (N5 «Hộ tống Lão Phương»)]_ (còn khoẻ): Lão Phương dẫn thầy trò họ Bạch qua lối vườn.
- Có người giúp — Cửu Chỉ Cái _[khi có cờ `cai_de_y` (H14 «Trả cơm cho nó»; H14 «Đánh Lưu Bát»)]_ (còn khoẻ): Lão ăn mày chín ngón ngồi ngay bậc cửa. Không đứa nào bước qua được.
- Vỡ ngả: Tủ thuốc bị đập, Linh Nhi bị bắt đi.
- Hậu quả khi vỡ: Bạch Linh Nhi không còn ở thôn
- Vỡ ngả nhưng đã phòng trước: «Nhà thuốc Bạch vỡ, nhưng nhờ phòng trước nên thiệt hại nhẹ hơn.»
- Giữ được (ngả bạn không đứng): «Nhà thuốc Bạch giữ được.»

Ngả bạn đứng: thắng «Bạn đứng được tới khi chúng rút.» / thua «Bạn bị đánh gục giữa ngả này.»

**Sau đêm** (nếu bạn còn sống)

- **Ngô Dũng:** Chúng rút rồi... Thằng chạy sau cùng ngoái lại cười.
- **Dẫn chuyện:** «Chừng nửa tháng nữa Đại trại chủ tự xuống, sớm muộn tuỳ các ngươi biết điều tới đâu. Ai không mở cổng, đếm xác.»

Dòng ghi vào Chuyện đã qua: «Đêm lâu la dò thôn.» · Sổ thiên cơ: «Đêm lâu la dò thôn: giữ {tên ngả}».

<a id="trai"></a>
### trai — Đánh lên Hắc Phong Trại
*Nguồn:* thon_lat_cat.json:7757 · thon.js:714–740 · ui.js:104–112, 243–244
*Điều kiện hiện nút ⚔:* đứng ở Cổng thôn và luỹ tre, từ ngày 26 tới trước đêm công. Nút bấm được khi đủ ba mục (hiện dấu ✔ / ✘):
- «Biết đường tắt lên trại» — có cờ `duong_tat` (N2 «Bám theo»; C5 «Lẻn cứu bằng đường tắt»; C5 «Dò đường, đợi ngày đánh mà đón»; …)
- «Cảnh giới Cảm Khí»
- «Đã làm trại chủ yếu ít nhất một việc»

**Mở cảnh**

- **Dẫn chuyện:** Đường khe tối om. Phía trên, lửa trại cháy đỏ một góc trời.
- **Dẫn chuyện:** Đã lên thì không có đường về nửa chừng.
- **Dẫn chuyện:** Đi cùng bạn: {tên, tên…}.  _hoặc_  Không ai đi cùng.

**Lựa chọn**

1. **Lên trại ngay** — dòng phụ: «lý trưởng cầm chân {kẻ chặn đầu} · » hoặc «chặn đầu: {kẻ chặn đầu}, bạn {đánh giá} · », rồi «trại chủ: bạn {đánh giá} · hai trận liền, thua là chết»
2. **Để sau** (trong mô phỏng: **Chưa đi**)

- Lý trưởng đi cùng (có cờ `lytruong_theo` (C4 «Gặp riêng lý trưởng, đưa trang sổ ra hỏi»)):
  - **Lục Văn Chương:** {ten} để ta. Ngươi lên thẳng chỗ tên trại chủ.
- Kẻ chặn đầu (Quan Nhị hoặc quân sư Mạc Tiên Sinh): thắng «{tên} ngã bên cổng trại.» / thua «{tên} chặn được bạn ngay cổng trại.»

**Thắng trại chủ**

- **Dẫn chuyện:** Trại chủ đổ xuống giữa sân trại. Đám lâu la nhìn nhau, rồi từng bóng một lủi vào rừng.
- **Dẫn chuyện:** Sẽ không còn đêm nào chúng xuống núi nữa.

Nếu đã minh oan và chưa cứu con (`minh_oan`, chưa `cuu_con`):

- **Dẫn chuyện:** Gian sau bếp trại then ngoài. Đứa nhỏ nhà lý trưởng ngồi co trong góc, còn sống.
- **Lục Văn Chương:** (bế con, không nói được câu nào)

**Thua**

- **Dẫn chuyện:** Bạn gục giữa sân trại. Dưới thôn không ai biết bạn đã đi.
- Chữ trên màn hết ván: «Bạn không trở xuống từ Hắc Phong Trại.»
- Sổ thiên cơ: «phá được trại» / «chết trên trại».

<a id="cong"></a>
### cong — Đêm công
*Nguồn:* thon_lat_cat.json:7157 · thon.js:699–766 · ui.js:113–120
*Điều kiện:* buổi Tối của ngày công (mặc định ngày 35, xê dịch trong 28–39 theo việc đã làm); không tới nếu đã phá trại.

**Mở cảnh**

- **Dẫn chuyện:** Đêm ấy đã tới. Đuốc kín chân luỹ, đỏ cả một quãng sông.
- **Quan Cuồng:** MỞ CỔNG! Hay để ta đếm xác!
- **Dẫn chuyện:** Những gì bạn đã làm, và những người còn sống, giờ đứng cả ở đây.
- **Dẫn chuyện:** Đứng cùng thôn: {Tên} ({việc người đó góp}); …  _hoặc_  Không ai đứng ra. Chỉ có tiếng khóc sau những cánh cửa cài.
- **Dẫn chuyện (nếu có chỗ hở):** Những chỗ hở: {các chỗ hở}.

**Biến thể «việc người đó góp»**

| Người | Cờ | Chữ hiện trong ngoặc |
|---|---|---|
| Cố Thiết Chùy | `lo_do_lua` | phát thương cho trai tráng giữ cổng |
| Lôi Chấn Sơn | `loi_khoi` | dẫn đệ tử giữ cổng chính |
| Lôi Tiểu Hổ | `ho_theo` | đi cùng toán đánh úp |
| Bạch Hồi Xuân | `thuoc_du` | cứu được người bị hạ trong đêm |
| Bạch Linh Nhi | `thuoc_du` | sơ cứu tại cổng |
| Bà lang Hà | `dich_chan` | giữ trẻ già trong miếu, không ai hoảng loạn |
| Lão Phương | `duong_tat` | dẫn toán đánh úp theo đường tắt |
| Mạc Phú | `gao_mo` | thôn đủ ăn, người không bỏ đi |
| Trương Đồ | `do_phuc` | cầm dao giữ ngõ chợ |
| Ông Tạ | `dau_lua` | đủ dầu cho bẫy lửa |
| Bà Sáu | `ruou_me` | gác trại say, toán đánh úp lọt vào |
| Cô Lan | `ngoc_lan` | đưa bạc thuê thêm người giữ luỹ |
| Âu Dương Tú | `tin_that` | biết trước hướng đánh |
| Lưu Bát | `tro_la` | kẻ trọ lạ bị trói trước giờ mở cổng |
| Thằng Chuột | `chuot_tin` | đưa tin giữa các toán |
| Cửu Chỉ Cái | `cai_ra_tay` | phá lời thề, chặn phó trại |
| Lục Văn Chương | `lytruong_theo` | tự cầm quân giữ cổng |
| Tiền Bất Nhị | `su_gia_lo` | bị lật mặt: cổng sau không mở |
| Tần Thiết Hổ | `ho_tin` | chỉ huy giữ cổng theo kế của bạn |
| Ngô Dũng | `dung_du` | hương dũng đủ người |
| Ngô Cẩu | `cau_doi` | bị thay gác: mất một lỗ hổng |
| Triệu Vạn Kim | `trieu_gop` | mở kho, thuê người |
| Hồ Tam | `ho_tam_giu` | giữ ngõ sau |
| Mã Trấn Viễn | `tieu_toi` | đoàn tiêu quay về kịp |
| Giang Bát | `bang_chong` | quay sang đánh trại |
| Lý Tam Đao | `dao_phan` | mở toang cửa bang, bang chia đôi |
| Quan Nhị | `nhi_quay` | kéo nửa trại đứng ngoài |
| Mạc Tiên Sinh | `ke_vo` | mất kế nội ứng |

**Biến thể «chỗ hở»** (thon.js:701)

- `cong_mo`: cổng sau mở từ trong
- `hai_linh_vo`: hai người lính cũ bỏ vị trí
- `nop_luong`: trại no lương nhờ lúa của thôn
- `cong_som`: chúng đến sớm, bẫy chưa xong
- `tin_sai`: giữ nhầm hướng
- `dich_lan`: dịch làm vắng trai tráng
- `trom_gao`: thôn thiếu ăn, lòng người rệu
- `ho_que`: Tiểu Hổ còn tập tễnh

**Lựa chọn**

1. **Giữ cổng** — «sức thôn {điểm}/8 (chưa đủ: cổng sẽ vỡ dù bạn thắng) · bạn trước tiên phong: {đánh giá} · thua là chết»
   - Thắng, đủ sức: «Trời sáng. Cổng vẫn đứng.»
   - Thắng, thiếu người: «Bạn đứng được, nhưng hai bên không còn ai. Cổng vỡ.»
   - Thua: «Cổng đổ sau lưng bạn.» → chữ hết ván «Bạn ngã ở cổng đêm trại xuống.»
2. **Đánh thẳng trại chủ** — «bạn: {đánh giá} · thua là chết»; khoá: «cần: trại chủ đã yếu, hoặc có người đủ sức đánh cùng»
   - Thắng: «Quan Cuồng đổ xuống như cây bị đốn. Đuốc dưới chân luỹ lần lượt quay lưng.»
   - Thua: «Bạn không đứng dậy nữa.» → chữ hết ván «Đại trại chủ bước qua xác bạn mà vào thôn.»
3. **Dẫn người chạy ra bến** — «mất thôn, giữ được người»; khoá: «cần: con đò đã sửa» (có cờ `do_sua` (N3 «Gom gỗ và đinh sửa»))
   - «Con đò đi ba chuyến. Từ giữa sông nhìn lại, thôn đỏ rực.»
4. **Mở cổng nộp** — «bạn sống; thôn sống dưới trại»
   - «Then cổng rút ra. Từ đêm ấy thôn có chủ mới.»

Dòng ghi Chuyện đã qua: «Đêm công.»

<a id="ket"></a>

### Chết và kết ván
*Nguồn:* thon.js:260, 349, 655, 737, 759–760, 767–773, 1021–1033 · ui.js:121–128

**Các câu chết**
- Thua trận khó khi đang bị thương nặng: «Bạn bước vào trận khi thương còn nặng, và không bước ra được. ({tên địch})»
- Đói: «Đói và thương tích. Người ta phát hiện bạn sau mấy ngày không thấy khói bếp.»
- Kẻ thù giết: «{tên kẻ thù}: {cách chết}. «{câu của hắn}»» (cách chết xem [Xích mích](#xich-mich))
- Trên trại: «Bạn không trở xuống từ Hắc Phong Trại.»
- Giữ cổng thua: «Bạn ngã ở cổng đêm trại xuống.»
- Đánh trại chủ thua đêm công: «Đại trại chủ bước qua xác bạn mà vào thôn.»

**Màn hết ván**: tiêu đề «Hết ván» (chết) / «Phá trại» / «Qua đêm công».

**Câu tổng kết theo kết cục**
- `trai`: Hắc Phong Trại bị phá trước khi chúng kịp xuống. Đêm ấy cả thôn ngủ không cài then.
- `giu`: Thôn giữ được. Sáng ra người ta gọi tên bạn trước cả tên lý trưởng.
- `vo`: Cổng vỡ vì thiếu người. Bạn sống, kéo theo được vài nhà.
- `ha`: Trại chủ chết. Hắc Phong Trại tan trong một đêm.
- `chay`: Thôn mất, người còn. Nửa thôn nợ bạn con đò.
- `nop`: Thôn còn nhà, mất chủ. Ngoài chợ có người nhổ nước bọt khi bạn đi qua.

**Các dòng tổng kết ghép**
- «Người đã mất mát: {tên} (chết / không còn ở thôn / bị giam / trọng thương), ….» hoặc «Không ai trong thôn phải đổ máu nặng.»
- «Người đứng cạnh bạn: {tên, tên}.» hoặc «Chưa ai thật sự đứng cạnh bạn.»
- «Bạn: {cảnh giới} · {số} bạc · {võ kĩ} (hoặc chưa học võ kĩ nào) · {số} manh mối.»
- (nếu hẹn với Linh Nhi, cờ `ln_hen`, còn sống): «Bạch Linh Nhi chờ đi cùng bạn lên Trấn.»
- (sau khi chọn cách đi): «Lên Trấn: {lựa chọn}. (Hết chặng thôn.)»

**Chọn cách rời thôn** (khi sống sót)
- Câu hỏi: «Ở thôn không còn ai dạy được gì thêm. Muốn đi tiếp phải lên Trấn. Đi thế nào?» (đã chọn rồi: «Ngày {ngày}.»)
1. **Đi cùng đoàn tiêu**: «lên Trấn có chỗ đứng» (cần Mã Trấn Viễn còn đó và: có `tieu_hen` hoặc `tieu_toi`, hoặc quen mặt ông)
2. **Đi một mình**: «trắng tay hơn, ít ràng buộc»
3. **Đem người theo** (kết quả ghi «Đem người theo: {tên…}»): dòng phụ là tên người đủ mức «bạn» trong Lôi Tiểu Hổ, Bạch Linh Nhi, Hồ Tam, Thằng Chuột; không có thì «chưa ai đủ thân để đi cùng»
- Nút: «Ván mới»

<a id="chuoi"></a>

## 4. Chuyện riêng theo nhân vật

Bảng nhân vật (bấm vào người) hiện: «❖ {tên chuỗi}», mỗi bước là «✔ {tên chuyện}», «▸ {gợi ý}», «✘ đã lỡ» hoặc «· ???», và «Việc thường chỉ đưa hảo cảm tới {số}.»

<a id="chuoi-y_nu"></a>
## 4.1. Chuyện của Linh Nhi (Bạch Linh Nhi)
*Nguồn gợi ý:* thon_lat_cat.json:216

- Gợi ý bước LN1 («Quyển sổ thuốc rối»): Hảo cảm 24, rồi giã thuốc phụ thầy ở nhà thuốc.
- Gợi ý bước LN2 («Nước sôi và buồng riêng»): Từ ngày 8, hảo cảm 40: lại giã thuốc.
- Gợi ý bước LN3 («Bài thở nhà Bạch»): Hảo cảm 58, cách chuyện trước ít nhất một ngày: lại giã thuốc.
- Gợi ý bước H10 («Linh Nhi muốn đi»): Cuối chặng (ngày 27–30): cô muốn đi.

<a id="sk-LN1"></a>
### LN1 — Quyển sổ thuốc rối
*Nguồn:* thon_lat_cat.json:3197 (thoại, điều kiện) · thon_thanh_ha.json:91 (tên, thẻ, nhãn lựa chọn)
*Điều kiện:* chuyện riêng: tự tới sau khi làm việc «Giã thuốc phụ thầy» (Nhà thuốc Bạch), ngày 1–35; hảo cảm Bạch Linh Nhi ≥ 24; còn mặt ở thôn, không bị giam: Bạch Linh Nhi.
*Chữ phụ trên nút ❗ (kiểu này không có nút, người chơi không thấy):* Chuỗi Linh Nhi 1: quen mặt, giã thuốc xong thì cô ôm sổ ra.

**Mở cảnh**

- **Dẫn chuyện:** Giã xong mẻ thuốc, Linh Nhi ôm ra một chồng sổ sờn gáy.
- **Bạch Linh Nhi:** Thang nào cho nợ, thang nào đã trả, vị nào sắp hết... ta cộng ba lần ra ba số. Cha lại bảo cứ nhớ trong đầu.
- **Dẫn chuyện:** Bạn nhìn trang sổ chữ chen chữ. Ở kiếp trước, đây là một buổi làm việc.

**Lựa chọn**

1. **Kẻ bảng, dạy cô tính sổ**
   - Câu đáp:
     - **Dẫn chuyện:** Bạn kẻ ba cột: vào, ra, còn. Mỗi vị thuốc một dòng, cuối trang cộng một lần.
     - **Bạch Linh Nhi:** ...Nhìn là biết thanh hao còn bốn lạng. Cái này ai dạy ngươi?
     - **Bạch Linh Nhi:** Đây là bạc thuốc người ta nợ từ vụ trước, giờ mới lòi ra. Ngươi lấy một phần, phải lẽ.
   - Tóm tắt kết quả trong dữ liệu (chỉ hiện nếu không còn câu đáp nào): Sổ khớp sau một buổi; cô chia công cho bạn.
   - Hậu quả: +25 bạc · hảo cảm Bạch Linh Nhi +6, hảo cảm Bạch Hồi Xuân +6 · mốc chuyện riêng: hảo cảm Bạch Linh Nhi lên ít nhất 40 · cờ `ln_so`
2. **Để hôm khác**
   - Câu đáp:
     - **Bạch Linh Nhi:** Ừ. Sổ thì vẫn nằm đây.
   - Tóm tắt kết quả trong dữ liệu (chỉ hiện nếu không còn câu đáp nào): Cô gấp sổ lại.
   - Hậu quả: chuyện được hoãn, quay lại sau 2 ngày · cờ `ln_hoan`

<a id="sk-LN2"></a>
### LN2 — Nước sôi và buồng riêng
*Nguồn:* thon_lat_cat.json:3265 (thoại, điều kiện) · thon_thanh_ha.json:92 (tên, thẻ, nhãn lựa chọn)
*Điều kiện:* chuyện riêng: tự tới sau khi làm việc «Giã thuốc phụ thầy» (Nhà thuốc Bạch), ngày 8–24; có cờ `ln_so` (LN1 «Kẻ bảng, dạy cô tính sổ») (đặt từ ngày trước đó); hảo cảm Bạch Linh Nhi ≥ 40 · từ ngày 8; còn mặt ở thôn, không bị giam: Bạch Linh Nhi, Bạch Hồi Xuân.
*Chữ phụ trên nút ❗ (kiểu này không có nút, người chơi không thấy):* Chuỗi Linh Nhi 2: có người sốt, cô hỏi cách giữ cho khỏi lây.

**Mở cảnh**

- **Bạch Linh Nhi:** Bảng của ngươi cho thấy một chuyện lạ: ba nhà mua thuốc hạ sốt trong bốn ngày, cùng uống một giếng.
- **Bạch Hồi Xuân:** Sốt thì cho uống thuốc. Còn muốn gì nữa?
- **Bạch Linh Nhi:** Con muốn biết làm sao cho nhà thứ tư khỏi sốt.

**Lựa chọn**

1. **Nói thẳng: đun nước, tách người bệnh, ghi từng ca**
   - Câu đáp:
     - **Dẫn chuyện:** Nước giếng đun sôi mới được uống. Người sốt nằm buồng riêng, khăn bát riêng. Mỗi ca một dòng: ngày, nhà, giếng.
     - **Bạch Hồi Xuân:** (im lặng rất lâu) Hai mươi năm quân y, ta không nghĩ tới chuyện ghi giếng.
     - **Dẫn chuyện:** Hôm sau ngoài chợ đã có người hỏi: kẻ kia học đâu ra mấy thứ ấy. Sư gia nghe, không hỏi gì.
   - Tóm tắt kết quả trong dữ liệu (chỉ hiện nếu không còn câu đáp nào): Nhà thuốc làm theo; lời đồn về bạn lan tới sư gia.
   - Hậu quả: tăng Tinh thần · hảo cảm Bạch Linh Nhi +4, hảo cảm Bạch Hồi Xuân +14, hảo cảm Tiền Bất Nhị −15 · mốc chuyện riêng: hảo cảm Bạch Linh Nhi lên ít nhất 52 · cờ `ln_sach`, `thuoc_du` → Bạch Hồi Xuân góp sức đêm công, Bạch Linh Nhi góp sức đêm công, `ln_lo`
2. **Bày y như thế, bảo là học lóm một thầy lang phương xa**
   - Điều kiện bấm được: Tinh thần ≥ 0.95 × ngưỡng cảnh giới. Chữ trên nút khi khoá: «cần: Tinh thần {số}»
   - Ghi chú điều kiện trong dữ liệu (không hiện trên màn hình): Tinh thần
   - Câu đáp:
     - **Dẫn chuyện:** Bạn kể về một ông lang du phương không tên, giọng đều đến mức chính mình cũng suýt tin.
     - **Bạch Hồi Xuân:** Người ấy giỏi. Cứ thế mà làm.
   - Tóm tắt kết quả trong dữ liệu (chỉ hiện nếu không còn câu đáp nào): Nhà thuốc làm theo, không ai sinh nghi.
   - Hậu quả: tăng Tinh thần · hảo cảm Bạch Linh Nhi +3, hảo cảm Bạch Hồi Xuân +10 · mốc chuyện riêng: hảo cảm Bạch Linh Nhi lên ít nhất 50 · cờ `ln_sach`, `thuoc_du` → Bạch Hồi Xuân góp sức đêm công, Bạch Linh Nhi góp sức đêm công
3. **Thôi, nói ra chẳng ai tin**
   - Câu đáp:
     - **Bạch Linh Nhi:** Ngươi có điều muốn nói mà lại nuốt vào.
   - Tóm tắt kết quả trong dữ liệu (chỉ hiện nếu không còn câu đáp nào): Cô chờ lúc khác.
   - Hậu quả: chuyện được hoãn, quay lại sau 2 ngày · cờ `ln_hoan`

<a id="sk-LN3"></a>
### LN3 — Bài thở nhà Bạch
*Nguồn:* thon_lat_cat.json:3366 (thoại, điều kiện) · thon_thanh_ha.json:93 (tên, thẻ, nhãn lựa chọn)
*Điều kiện:* chuyện riêng: tự tới sau khi làm việc «Giã thuốc phụ thầy» (Nhà thuốc Bạch), ngày 10–34; có cờ `ln_sach` (LN2 «Nói thẳng: đun nước, tách người bệnh, ghi từng ca»; LN2 «Bày y như thế, bảo là học lóm một thầy lang phương xa») (đặt từ ngày trước đó); hảo cảm Bạch Linh Nhi ≥ 58; còn mặt ở thôn, không bị giam: Bạch Linh Nhi.
*Chữ phụ trên nút ❗ (kiểu này không có nút, người chơi không thấy):* Chuỗi Linh Nhi 3: cô muốn trả cái ơn không trả được bằng bạc.

**Mở cảnh**

- **Dẫn chuyện:** Tối muộn, nhà thuốc đã cài một cánh cửa. Linh Nhi không đưa tiền công.
- **Bạch Linh Nhi:** Ngươi dạy ta hai thứ không sách nào có. Ta chỉ có một thứ của mẹ để lại: bài thở dưỡng khí. Cha ta cũng không biết ta thuộc.

**Lựa chọn**

1. **Học bài thở cô truyền**
   - Câu đáp:
     - **Bạch Linh Nhi:** Hít bằng bụng, giữ ba nhịp, đừng ham. Người mất máu mà thở đúng thì còn chờ được thầy thuốc.
     - **Dẫn chuyện:** Làm theo đến vòng thứ chín, lồng ngực ấm lên. Vết đau cũ dịu hẳn.
   - Tóm tắt kết quả trong dữ liệu (chỉ hiện nếu không còn câu đáp nào): Khí huyết dày hơn, đêm hồi nhanh hơn.
   - Hậu quả: mốc chuyện riêng: hảo cảm Bạch Linh Nhi lên ít nhất 70 · Bạch Linh Nhi nợ bạn một ân · được «Bài thở nhà Bạch» · cờ `ln_duong`
2. **Để hôm khác**
   - Câu đáp:
     - **Bạch Linh Nhi:** Được. Ta không quên đâu.
   - Tóm tắt kết quả trong dữ liệu (chỉ hiện nếu không còn câu đáp nào): Cô đợi.
   - Hậu quả: chuyện được hoãn, quay lại sau 2 ngày · cờ `ln_hoan`

<a id="sk-H10"></a>
### H10 — Linh Nhi muốn đi
*Nguồn:* thon_lat_cat.json:3425 (thoại, điều kiện) · thon_thanh_ha.json:109 (tên, thẻ, nhãn lựa chọn)
*Điều kiện:* ngày 27–30, mọi buổi trừ Đêm, tại Nhà thuốc Bạch; người chơi bấm vào (được «Để sau»); có cờ `thuoc_du` (H8 «Đi hái thuốc ngay»; LN2 «Nói thẳng: đun nước, tách người bệnh, ghi từng ca»; LN2 «Bày y như thế, bảo là học lóm một thầy lang phương xa»; …); còn mặt ở thôn, không bị giam: Bạch Linh Nhi.
*Chữ phụ trên nút ❗:* Linh Nhi nhờ bạn nói giúp để theo đoàn lên Trấn.

**Mở cảnh**

- **Bạch Linh Nhi:** Cha không cho. Ngươi nói thì cha nghe.

**Lựa chọn**

1. **Nói giúp**
   - Điều kiện bấm được: thân với Bạch Hồi Xuân từ mức «bạn». Chữ trên nút khi khoá: «cần: Bạch Hồi Xuân: bạn»
   - Ghi chú điều kiện trong dữ liệu (không hiện trên màn hình): thầy lang tin bạn
   - Câu đáp:
     - **Mã Trấn Viễn:** Qua mùa này ta quay lại đón. Giữ con bé sống tới đó.
   - Tóm tắt kết quả trong dữ liệu (chỉ hiện nếu không còn câu đáp nào): Mã Trấn Viễn hứa quay lại đón.
   - Hậu quả: hảo cảm Bạch Linh Nhi +30, hảo cảm Bạch Hồi Xuân −5 · cờ `tieu_hen`
2. **Khuyên ở lại**
   - Câu đáp:
     - **Bạch Linh Nhi:** ...Được. Vậy dạy ta băng vết thương cho nhanh.
   - Tóm tắt kết quả trong dữ liệu (chỉ hiện nếu không còn câu đáp nào): Cô ở lại chữa thương đêm công.
   - Hậu quả: hảo cảm Bạch Linh Nhi +5, hảo cảm Bạch Hồi Xuân +20 · cờ `thuoc_du` → Bạch Hồi Xuân góp sức đêm công, Bạch Linh Nhi góp sức đêm công
3. **Hứa sau đêm công tự đưa cô lên Trấn**
   - Điều kiện bấm được: thân với Bạch Linh Nhi từ mức «hảo hữu» · có cờ `ln_duong` (LN3 «Học bài thở cô truyền»). Chữ trên nút khi khoá: «cần: Bạch Linh Nhi: hảo hữu»
   - Ghi chú điều kiện trong dữ liệu (không hiện trên màn hình): hảo hữu, đã học bài thở
   - Câu đáp:
     - **Bạch Linh Nhi:** Ngươi hứa rồi. Ta giữ nhà thuốc qua đêm ấy, rồi mình đi.
   - Tóm tắt kết quả trong dữ liệu (chỉ hiện nếu không còn câu đáp nào): Cô ở lại giữ nhà thuốc, chờ đi cùng bạn.
   - Hậu quả: hảo cảm Bạch Linh Nhi +10, hảo cảm Bạch Hồi Xuân +5 · cờ `thuoc_du` → Bạch Hồi Xuân góp sức đêm công, Bạch Linh Nhi góp sức đêm công, `ln_hen`

<a id="chuoi-tho_ren"></a>
## 4.2. Chuyện của lò rèn (Cố Thiết Chùy)
*Nguồn gợi ý:* thon_lat_cat.json:247

- Gợi ý bước CR1 («Màu lửa và nước tôi»): Hảo cảm 30, rồi quai búa phụ lò.
- Gợi ý bước CR2 («Gập sắt, thổi hơi kép»): Từ ngày 8, hảo cảm 46: lại quai búa.
- Gợi ý bước CR3 («Chiếc chùy của lão»): Hảo cảm 62, cách chuyện trước ít nhất một ngày: lại quai búa.

<a id="sk-CR1"></a>
### CR1 — Màu lửa và nước tôi
*Nguồn:* thon_lat_cat.json:4436 (thoại, điều kiện) · thon_thanh_ha.json:94 (tên, thẻ, nhãn lựa chọn)
*Điều kiện:* chuyện riêng: tự tới sau khi làm việc «Quai búa phụ lò» (Lò rèn lão Cố), ngày 2–35; hảo cảm Cố Thiết Chùy ≥ 30; còn mặt ở thôn, không bị giam: Cố Thiết Chùy.
*Chữ phụ trên nút ❗ (kiểu này không có nút, người chơi không thấy):* Chuỗi lão Cố 1: quai búa xong, bạn nhận ra lão tôi sắt theo cảm giác.

**Mở cảnh**

- **Dẫn chuyện:** Nguội lò, lão Cố nhúng lưỡi liềm vào máng nước. Nó kêu một tiếng, nứt một đường.
- **Cố Thiết Chùy:** Lại hỏng. Sắt nào cũng lúc tốt lúc xấu, trời bắt thế.
- **Dẫn chuyện:** Bạn nhìn màu thép lúc lão rút ra. Ở kiếp trước, đó là bài «tôi» ở xưởng cơ khí.

**Lựa chọn**

1. **Dạy tôi theo màu sắt đỏ và độ lạnh của nước**
   - Câu đáp:
     - **Dẫn chuyện:** Bạn chỉ vào màu: lúc nào đỏ cam, lúc nào xuống nước, ngâm bao lâu rồi ủ lại. Lão thử thêm một mẻ.
     - **Cố Thiết Chùy:** Không nứt. Mày học ở đâu? ...Thôi, tao không hỏi.
     - **Cố Thiết Chùy:** Cầm lấy, công thêm. Lần sau lò này mày cứ đứng ngay cạnh tao.
   - Tóm tắt kết quả trong dữ liệu (chỉ hiện nếu không còn câu đáp nào): Lão thử một mẻ, lưỡi rèn không nứt; lão công nhận.
   - Hậu quả: +20 bạc · tăng Cảm giác · hảo cảm Cố Thiết Chùy +6 · mốc chuyện riêng: hảo cảm Cố Thiết Chùy lên ít nhất 48 · cờ `cr_toi`
2. **Để hôm khác**
   - Câu đáp:
     - **Cố Thiết Chùy:** Ừ. Lúc khác.
   - Tóm tắt kết quả trong dữ liệu (chỉ hiện nếu không còn câu đáp nào): Lão quay lại ống thổi.
   - Hậu quả: chuyện được hoãn, quay lại sau 2 ngày · cờ `cr_hoan`

<a id="sk-CR2"></a>
### CR2 — Gập sắt, thổi hơi kép
*Nguồn:* thon_lat_cat.json:4506 (thoại, điều kiện) · thon_thanh_ha.json:95 (tên, thẻ, nhãn lựa chọn)
*Điều kiện:* chuyện riêng: tự tới sau khi làm việc «Quai búa phụ lò» (Lò rèn lão Cố), ngày 8–32; có cờ `cr_toi` (CR1 «Dạy tôi theo màu sắt đỏ và độ lạnh của nước») (đặt từ ngày trước đó); hảo cảm Cố Thiết Chùy ≥ 46 · từ ngày 8; còn mặt ở thôn, không bị giam: Cố Thiết Chùy.
*Chữ phụ trên nút ❗ (kiểu này không có nút, người chơi không thấy):* Chuỗi lão Cố 2: sắt thô nhiều tạp; bạn gợi ý gập nhiều lớp và đổi ống thổi.

**Mở cảnh**

- **Cố Thiết Chùy:** Quặng mỏ Hồng Sơn lắm tạp. Rèn xong cứng thì giòn, mềm thì quằn.
- **Dẫn chuyện:** Bạn nhìn ống thổi đơn của lão, rồi nhìn cái búa. Có hai chỗ có thể đổi.

**Lựa chọn**

1. **Gập sắt nhiều lớp, đổi ống thổi hai chiều**
   - Câu đáp:
     - **Dẫn chuyện:** Gập sắt đỏ nhiều lớp, đập dài, gập lại. Ống thổi gắn hai chiều để lửa không ngắt.
     - **Cố Thiết Chùy:** (cầm lưỡi giáo giơ lên ánh lửa) Ba mươi năm không nghĩ ra. Mẻ này đáng cả cái lò.
     - **Cố Thiết Chùy:** Đừng nói với người ngoài. Thợ rèn trên Trấn dòm lò này lâu rồi.
   - Tóm tắt kết quả trong dữ liệu (chỉ hiện nếu không còn câu đáp nào): Sắt ra nhẹ lửa mà cứng; lão im lặng rất lâu.
   - Hậu quả: +30 bạc · tăng Sức mạnh, tăng Bền bỉ · hảo cảm Cố Thiết Chùy +4 · mốc chuyện riêng: hảo cảm Cố Thiết Chùy lên ít nhất 64 · cờ `cr_thep`
2. **Để lão tự nghĩ**
   - Câu đáp:
     - **Cố Thiết Chùy:** Ừ, để ta nghĩ.
   - Tóm tắt kết quả trong dữ liệu (chỉ hiện nếu không còn câu đáp nào): Lão lẩm bẩm rồi quay đi.
   - Hậu quả: chuyện được hoãn, quay lại sau 2 ngày · cờ `cr_hoan`

<a id="sk-CR3"></a>
### CR3 — Chiếc chùy của lão
*Nguồn:* thon_lat_cat.json:4574 (thoại, điều kiện) · thon_thanh_ha.json:96 (tên, thẻ, nhãn lựa chọn)
*Điều kiện:* chuyện riêng: tự tới sau khi làm việc «Quai búa phụ lò» (Lò rèn lão Cố), ngày 14–35; có cờ `cr_thep` (CR2 «Gập sắt nhiều lớp, đổi ống thổi hai chiều») (đặt từ ngày trước đó); hảo cảm Cố Thiết Chùy ≥ 62; còn mặt ở thôn, không bị giam: Cố Thiết Chùy.
*Chữ phụ trên nút ❗ (kiểu này không có nút, người chơi không thấy):* Chuỗi lão Cố 3: lão đem ra chiếc chùy rèn từ mẻ thép đời mình.

**Mở cảnh**

- **Dẫn chuyện:** Lão không đưa công. Lão lục dưới đáy hòm, đặt xuống đe một vật bọc vải dầu.
- **Cố Thiết Chùy:** Chùy này tao rèn từ mẻ thép đầu tiên làm đúng. Mấy chục năm không ai xứng cầm.
- **Cố Thiết Chùy:** Cầm đi. Đừng đánh người vô tội.

**Lựa chọn**

1. **Nhận chiếc chùy**
   - Ghi chú điều kiện trong dữ liệu (không hiện trên màn hình): hảo hữu
   - Câu đáp:
     - **Cố Thiết Chùy:** Nặng tay chứ? Quen rồi thì nhẹ như cái muỗng.
     - **Dẫn chuyện:** Cán chùy còn ấm hơi lò. Bạn nắm một lần là biết nó hợp tay.
   - Tóm tắt kết quả trong dữ liệu (chỉ hiện nếu không còn câu đáp nào): Đòn đánh của bạn nặng hơn.
   - Hậu quả: mốc chuyện riêng: hảo cảm Cố Thiết Chùy lên ít nhất 75 · Cố Thiết Chùy nợ bạn một ân · được «Chùy Cố gia» · cờ `cr_chuy`
2. **Từ chối, bảo lão giữ lại**
   - Câu đáp:
     - **Cố Thiết Chùy:** Hừ. Cứng đầu y như cha mày.
   - Tóm tắt kết quả trong dữ liệu (chỉ hiện nếu không còn câu đáp nào): Lão cất chùy vào hòm.
   - Hậu quả: chuyện được hoãn, quay lại sau 2 ngày · cờ `cr_hoan`

<a id="chuoi-vo_quan_chu"></a>
## 4.3. Chuyện của võ đường (Lôi Chấn Sơn)
*Nguồn gợi ý:* thon_lat_cat.json:278

- Gợi ý bước LC1 («Sổ tập và nhịp nghỉ»): Hảo cảm 22, rồi luyện ở võ đường.
- Gợi ý bước LC2 («Hơi thở trong đòn»): Từ ngày 8, hảo cảm 42: lại luyện.
- Gợi ý bước LC3 («Bài quyền của võ đường»): Hảo cảm 58, cách chuyện trước ít nhất một ngày: lại luyện.

<a id="sk-LC1"></a>
### LC1 — Sổ tập và nhịp nghỉ
*Nguồn:* thon_lat_cat.json:4637 (thoại, điều kiện) · thon_thanh_ha.json:97 (tên, thẻ, nhãn lựa chọn)
*Điều kiện:* chuyện riêng: tự tới sau khi làm việc «Đánh mộc nhân» / «Đứng tấn» (Võ đường họ Lôi), ngày 2–35; hảo cảm Lôi Chấn Sơn ≥ 22; còn mặt ở thôn, không bị giam: Lôi Chấn Sơn.
*Chữ phụ trên nút ❗ (kiểu này không có nút, người chơi không thấy):* Chuỗi Lôi Chấn Sơn 1: đứng tấn xong, bạn nhận ra họ tập không có sổ, không có nhịp nghỉ.

**Mở cảnh**

- **Dẫn chuyện:** Tập xong, Tiểu Hổ nằm vật giữa sân, hai chân run. Lôi Chấn Sơn nhìn, không nói.
- **Lôi Chấn Sơn:** Hôm qua nó đứng tấn một canh giờ. Hôm nay đứng nửa canh đã đổ.
- **Dẫn chuyện:** Bạn nhớ phòng tập thể hình kiếp trước: sổ tập, tăng dần từng tuần, có ngày nghỉ.

**Lựa chọn**

1. **Đề nghị ghi sổ tập, tăng dần, nghỉ đúng nhịp**
   - Câu đáp:
     - **Dẫn chuyện:** Bạn vẽ một cái bảng: ngày nào tấn, ngày nào đấm, ngày nào nghỉ; mỗi tuần thêm một chút. Ghi mỗi buổi một dòng.
     - **Lôi Chấn Sơn:** ...Ông nội ta dạy đứng tấn đến khi ngã. Ngươi bảo nghỉ cũng là tập?
     - **Lôi Chấn Sơn:** Thử một tuần. Nó mà khá lên thì ta nhờ ngươi vạch cho cả võ đường.
   - Tóm tắt kết quả trong dữ liệu (chỉ hiện nếu không còn câu đáp nào): Ông thử một tuần; ông thấy khác.
   - Hậu quả: tăng Bền bỉ, tăng Thể chất · hảo cảm Lôi Chấn Sơn +5, hảo cảm Lôi Tiểu Hổ +5 · mốc chuyện riêng: hảo cảm Lôi Chấn Sơn lên ít nhất 42 · cờ `lc_nhat_ky`
2. **Im lặng**
   - Câu đáp:
     - **Lôi Chấn Sơn:** Ừ.
   - Tóm tắt kết quả trong dữ liệu (chỉ hiện nếu không còn câu đáp nào): Ông không hỏi.
   - Hậu quả: chuyện được hoãn, quay lại sau 2 ngày · cờ `lc_hoan`

<a id="sk-LC2"></a>
### LC2 — Hơi thở trong đòn
*Nguồn:* thon_lat_cat.json:4709 (thoại, điều kiện) · thon_thanh_ha.json:98 (tên, thẻ, nhãn lựa chọn)
*Điều kiện:* chuyện riêng: tự tới sau khi làm việc «Đánh mộc nhân» / «Đứng tấn» (Võ đường họ Lôi), ngày 8–30; có cờ `lc_nhat_ky` (LC1 «Đề nghị ghi sổ tập, tăng dần, nghỉ đúng nhịp») (đặt từ ngày trước đó); hảo cảm Lôi Chấn Sơn ≥ 42 · từ ngày 8; còn mặt ở thôn, không bị giam: Lôi Tiểu Hổ.
*Chữ phụ trên nút ❗ (kiểu này không có nút, người chơi không thấy):* Chuỗi Lôi Chấn Sơn 2: bạn thấy ông thở cạn khi vận đòn; bạn đề nghị thở theo bước.

**Mở cảnh**

- **Dẫn chuyện:** Đang chỉ bước tấn, Lôi Chấn Sơn thở hắt ra, chống tay vào cột.
- **Lôi Tiểu Hổ:** Cha dạo này mau mệt. Cha không chịu nói.
- **Dẫn chuyện:** Bạn thấy ông nín hơi mỗi lần xuất đòn. Đó là cách làm hỏng phổi.

**Lựa chọn**

1. **Dạy thở theo bước tấn, giữ hơi giữa các đòn**
   - Câu đáp:
     - **Dẫn chuyện:** Bạn dạy thở ra khi đánh, hít khi thu; nghỉ hai nhịp giữa các đòn.
     - **Lôi Chấn Sơn:** (ngồi xuống, thở ba vòng) Ngực nhẹ hẳn. Ba mươi năm ta thở ngược.
     - **Lôi Tiểu Hổ:** Cha nghe lời anh. Lần đầu tôi thấy cha nghe lời ai.
   - Tóm tắt kết quả trong dữ liệu (chỉ hiện nếu không còn câu đáp nào): Ông thở xong ba vòng, khí thuận hơn.
   - Hậu quả: tăng Tinh thần, tăng Thể chất · hảo cảm Lôi Tiểu Hổ +8 · mốc chuyện riêng: hảo cảm Lôi Chấn Sơn lên ít nhất 58 · Lôi Chấn Sơn nợ bạn một ân · cờ `lc_nhip`
2. **Để ông tự nghĩ**
   - Câu đáp:
     - **Lôi Chấn Sơn:** Việc nhà ta, ngươi đừng lo.
   - Tóm tắt kết quả trong dữ liệu (chỉ hiện nếu không còn câu đáp nào): Ông ngồi lại một mình.
   - Hậu quả: chuyện được hoãn, quay lại sau 2 ngày · cờ `lc_hoan`

<a id="sk-LC3"></a>
### LC3 — Bài quyền của võ đường
*Nguồn:* thon_lat_cat.json:4784 (thoại, điều kiện) · thon_thanh_ha.json:99 (tên, thẻ, nhãn lựa chọn)
*Điều kiện:* chuyện riêng: tự tới sau khi làm việc «Đánh mộc nhân» / «Đứng tấn» (Võ đường họ Lôi), ngày 14–34; có cờ `lc_nhip` (LC2 «Dạy thở theo bước tấn, giữ hơi giữa các đòn») (đặt từ ngày trước đó); hảo cảm Lôi Chấn Sơn ≥ 58; còn mặt ở thôn, không bị giam: Lôi Chấn Sơn.
*Chữ phụ trên nút ❗ (kiểu này không có nút, người chơi không thấy):* Chuỗi Lôi Chấn Sơn 3: ông gọi bạn ở lại sau buổi tập, dạy riêng một bài.

**Mở cảnh**

- **Dẫn chuyện:** Tối, võ đường vắng. Lôi Chấn Sơn không đóng cửa, đứng giữa sân.
- **Lôi Chấn Sơn:** Ngươi giúp ta thở, giúp võ đường tập. Ta không có gì trả ngoài bài quyền gốc của họ Lôi, chưa dạy ai.
- **Lôi Chấn Sơn:** Ngay cả Tiểu Hổ cũng chưa.

**Lựa chọn**

1. **Ở lại học riêng**
   - Ghi chú điều kiện trong dữ liệu (không hiện trên màn hình): hảo hữu
   - Câu đáp:
     - **Lôi Chấn Sơn:** Bước chân chéo, lực đi từ gót lên vai. Nhìn kỹ, chỉ làm một lần.
     - **Dẫn chuyện:** Hai canh giờ sau, vai bạn tê nhưng hiểu được thế đi của cả bài.
   - Tóm tắt kết quả trong dữ liệu (chỉ hiện nếu không còn câu đáp nào): Bạn được dạy nốt phần ông chưa dạy ai.
   - Hậu quả: tăng Sức mạnh, tăng Thể chất, tăng Thân pháp · hảo cảm Lôi Chấn Sơn +4 · mốc chuyện riêng: hảo cảm Lôi Chấn Sơn lên ít nhất 72 · cờ `lc_cuoi`
2. **Xin để dành cho Tiểu Hổ**
   - Câu đáp:
     - **Lôi Chấn Sơn:** Biết rồi. Ngươi nghĩ cho nó.
   - Tóm tắt kết quả trong dữ liệu (chỉ hiện nếu không còn câu đáp nào): Ông gật đầu, nhưng nhìn bạn lâu.
   - Hậu quả: chuyện được hoãn, quay lại sau 2 ngày · cờ `lc_hoan`

<a id="chuoi-bo_dau"></a>
## 4.4. Chuyện của đội tuần (Tần Thiết Hổ)
*Nguồn gợi ý:* thon_lat_cat.json:309

- Gợi ý bước TH1 («Bảng ca tuần»): Hảo cảm 22, rồi đi tuần chiều cùng Tần.
- Gợi ý bước TH2 («Khám chỗ xảy ra chuyện»): Từ ngày 8, hảo cảm 46: lại đi tuần.
- Gợi ý bước TH3 («Hồ sơ không ai thấy»): Hảo cảm 62, cách chuyện trước ít nhất một ngày: lại đi tuần.

<a id="sk-TH1"></a>
### TH1 — Bảng ca tuần
*Nguồn:* thon_lat_cat.json:4852 (thoại, điều kiện) · thon_thanh_ha.json:100 (tên, thẻ, nhãn lựa chọn)
*Điều kiện:* chuyện riêng: tự tới sau khi làm việc «Đi tuần cùng Tần bổ đầu» (Cổng thôn và luỹ tre), ngày 2–35; hảo cảm Tần Thiết Hổ ≥ 22; còn mặt ở thôn, không bị giam: Tần Thiết Hổ.
*Chữ phụ trên nút ❗ (kiểu này không có nút, người chơi không thấy):* Chuỗi Tần Thiết Hổ 1: đi tuần cùng, bạn thấy đội dồn người một chỗ, bỏ trống chỗ khác.

**Mở cảnh**

- **Dẫn chuyện:** Tuần xong vòng thứ ba, ba tuần đinh cùng ngồi ngáp ở cổng. Phía chợ không ai đi qua từ chiều.
- **Tần Thiết Hổ:** Người ít. Phải dồn một chỗ cho chắc.
- **Dẫn chuyện:** Bạn nhớ bảng ca trực ở các khu ở kiếp trước: ai ở đâu, từ giờ nào, giao ca ra sao.

**Lựa chọn**

1. **Đề nghị chia ca và vòng tuần theo giờ**
   - Câu đáp:
     - **Dẫn chuyện:** Bạn chia thôn ra ba khu, mỗi khu một người, ba canh đổi vòng. Ai giao ca thì báo một câu cho người nhận.
     - **Tần Thiết Hổ:** ...Trước giờ ta chỉ biết đứng cổng. Chia như thế thì kẻ trộm biết chỗ nào có người, chỗ nào trống, đều khó tính.
     - **Tần Thiết Hổ:** Phần của ngươi. Đội ta thiếu người biết tính.
   - Tóm tắt kết quả trong dữ liệu (chỉ hiện nếu không còn câu đáp nào): Tần thử một tuần: cổng đỡ trống hơn.
   - Hậu quả: +15 bạc · tăng Cảm giác, tăng Bền bỉ · hảo cảm Tần Thiết Hổ +6 · mốc chuyện riêng: hảo cảm Tần Thiết Hổ lên ít nhất 48 · cờ `th_ca`
2. **Im lặng đi tuần**
   - Câu đáp:
     - **Tần Thiết Hổ:** Ừ.
   - Tóm tắt kết quả trong dữ liệu (chỉ hiện nếu không còn câu đáp nào): Tần không hỏi.
   - Hậu quả: chuyện được hoãn, quay lại sau 2 ngày · cờ `th_hoan`

<a id="sk-TH2"></a>
### TH2 — Khám chỗ xảy ra chuyện
*Nguồn:* thon_lat_cat.json:4923 (thoại, điều kiện) · thon_thanh_ha.json:101 (tên, thẻ, nhãn lựa chọn)
*Điều kiện:* chuyện riêng: tự tới sau khi làm việc «Đi tuần cùng Tần bổ đầu» (Cổng thôn và luỹ tre), ngày 8–32; có cờ `th_ca` (TH1 «Đề nghị chia ca và vòng tuần theo giờ») (đặt từ ngày trước đó); hảo cảm Tần Thiết Hổ ≥ 46 · từ ngày 8; còn mặt ở thôn, không bị giam: Tần Thiết Hổ.
*Chữ phụ trên nút ❗ (kiểu này không có nút, người chơi không thấy):* Chuỗi Tần Thiết Hổ 2: có vụ mất trộm; bạn thấy lính tuần giẫm nát dấu chân.

**Mở cảnh**

- **Tần Thiết Hổ:** Kho thóc nhà họ Triệu mất hai bao gạo. Lính tuần vào xem trước ta, giẫm nát hết.
- **Dẫn chuyện:** Bạn nhìn nền đất. Có một vệt bánh xe nhỏ, nửa bàn chân in sâu.

**Lựa chọn**

1. **Giữ nguyên hiện trường, ghi dấu chân, giờ giấc, vật mất**
   - Câu đáp:
     - **Dẫn chuyện:** Bạn căng dây quanh chỗ ấy, vẽ lại dấu chân, đo bước, ghi giờ và vật mất vào một tờ giấy.
     - **Tần Thiết Hổ:** (đọc xong tờ giấy) Chân trái kéo lê. Người chột chân nào ở thôn này, ta biết.
     - **Tần Thiết Hổ:** Chuyện này ta không viết vào sổ đội. Ngươi giữ giùm.
   - Tóm tắt kết quả trong dữ liệu (chỉ hiện nếu không còn câu đáp nào): Tần ghi lại theo; vụ trộm dễ lần ra.
   - Hậu quả: +25 bạc · tăng Cảm giác · hảo cảm Tần Thiết Hổ +4 · mốc chuyện riêng: hảo cảm Tần Thiết Hổ lên ít nhất 64 · cờ `th_hien`
2. **Để Tần tự xử**
   - Câu đáp:
     - **Tần Thiết Hổ:** Việc quan ta quan lo.
   - Tóm tắt kết quả trong dữ liệu (chỉ hiện nếu không còn câu đáp nào): Bổ đầu xử theo lối cũ.
   - Hậu quả: chuyện được hoãn, quay lại sau 2 ngày · cờ `th_hoan`

<a id="sk-TH3"></a>
### TH3 — Hồ sơ không ai thấy
*Nguồn:* thon_lat_cat.json:4990 (thoại, điều kiện) · thon_thanh_ha.json:102 (tên, thẻ, nhãn lựa chọn)
*Điều kiện:* chuyện riêng: tự tới sau khi làm việc «Đi tuần cùng Tần bổ đầu» (Cổng thôn và luỹ tre), ngày 14–35; có cờ `th_hien` (TH2 «Giữ nguyên hiện trường, ghi dấu chân, giờ giấc, vật mất») (đặt từ ngày trước đó); hảo cảm Tần Thiết Hổ ≥ 62; còn mặt ở thôn, không bị giam: Tần Thiết Hổ.
*Chữ phụ trên nút ❗ (kiểu này không có nút, người chơi không thấy):* Chuỗi Tần Thiết Hổ 3: Tần cho bạn xem cuốn sổ riêng của ông.

**Mở cảnh**

- **Dẫn chuyện:** Tần ngồi sau cổng, trước mặt là cuốn sổ bìa đen bạc màu.
- **Tần Thiết Hổ:** Ta ghi những chuyện quan ta không cho ghi. Ngươi là người đầu tiên ta cho xem.

**Lựa chọn**

1. **Xem sổ riêng của Tần**
   - Ghi chú điều kiện trong dữ liệu (không hiện trên màn hình): hảo hữu
   - Câu đáp:
     - **Tần Thiết Hổ:** Trang này. Tháng trước, trước ngày đứa bé biến mất.
     - **Tần Thiết Hổ:** Nét chữ nghiêng sang phải, nét sổ sách. Ta không dám nói.
     - **Dẫn chuyện:** Bạn nhớ trang này.
   - Tóm tắt kết quả trong dữ liệu (chỉ hiện nếu không còn câu đáp nào): Tần tin bạn; bạn thấy một mảng chuyện cũ về nhà lý trưởng.
   - Hậu quả: mốc chuyện riêng: hảo cảm Tần Thiết Hổ lên ít nhất 75 · Tần Thiết Hổ nợ bạn một ân · manh mối mới (hiện ở bảng Bản thân): «Tần Thiết Hổ: tháng trước nhà lý trưởng có thư nặc danh, nét chữ ông không nhận ra là của ai.» · cờ `th_tin`
2. **Bảo ông cất đi, chưa phải lúc**
   - Câu đáp:
     - **Tần Thiết Hổ:** Biết ý. Hẹn lần sau.
   - Tóm tắt kết quả trong dữ liệu (chỉ hiện nếu không còn câu đáp nào): Ông gật đầu, cất sổ.
   - Hậu quả: chuyện được hoãn, quay lại sau 2 ngày · cờ `th_hoan`

<a id="chuoi-ba_lang"></a>
## 4.5. Chuyện của bà lang (Bà lang Hà)
*Nguồn gợi ý:* thon_lat_cat.json:340

- Gợi ý bước BL1 («Nước sôi bên giường đẻ»): Hảo cảm 24, rồi theo bà đi thăm nhà (sáng, trưa).
- Gợi ý bước BL2 («Cao thuốc ủ lâu»): Từ ngày 8, hảo cảm 46: lại theo bà.
- Gợi ý bước BL3 («Chuyện bà biết»): Hảo cảm 62, cách chuyện trước ít nhất một ngày: lại theo bà.

<a id="sk-BL1"></a>
### BL1 — Nước sôi bên giường đẻ
*Nguồn:* thon_lat_cat.json:5053 (thoại, điều kiện) · thon_thanh_ha.json:103 (tên, thẻ, nhãn lựa chọn)
*Điều kiện:* chuyện riêng: tự tới sau khi làm việc «Theo bà lang đi thăm nhà» (Chợ thôn), ngày 2–35; hảo cảm Bà lang Hà ≥ 24; còn mặt ở thôn, không bị giam: Bà lang Hà.
*Chữ phụ trên nút ❗ (kiểu này không có nút, người chơi không thấy):* Chuỗi bà lang Hà 1: đi theo bà đến nhà có người đẻ khó.

**Mở cảnh**

- **Dẫn chuyện:** Nhà thứ ba bà Hà ghé hôm nay có người đẻ. Cô gái vào ngày thứ hai, vẫn chưa ra.
- **Bà lang Hà:** Đun gì thì đun lẹ, mồ hôi lạnh rồi.
- **Dẫn chuyện:** Bạn nhớ những dòng kiếp trước về nhiễm trùng hậu sản.

**Lựa chọn**

1. **Nhắc đun nước, rửa tay, đun dao kéo**
   - Câu đáp:
     - **Dẫn chuyện:** Bạn nhắc: nước sôi để nguội, rửa tay bằng xà phòng tro, dao kéo đun qua lửa trước khi dùng.
     - **Bà lang Hà:** (nhìn bạn một hồi) Ta đỡ đẻ ba mươi năm, chưa ai bảo ta rửa tay.
     - **Bà lang Hà:** Sáng mai đứa bé còn khóc thì ta xin lỗi vì đã nghi ngươi.
   - Tóm tắt kết quả trong dữ liệu (chỉ hiện nếu không còn câu đáp nào): Mẹ tròn con vuông; bà nhìn bạn khác đi.
   - Hậu quả: +10 bạc · tăng Tinh thần, tăng Cảm giác · hảo cảm Bà lang Hà +6 · mốc chuyện riêng: hảo cảm Bà lang Hà lên ít nhất 48 · cờ `bl_tay`
2. **Đứng xem**
   - Câu đáp:
     - **Bà lang Hà:** Cứ đứng xem. Học khắc biết.
   - Tóm tắt kết quả trong dữ liệu (chỉ hiện nếu không còn câu đáp nào): Bà không nhờ.
   - Hậu quả: chuyện được hoãn, quay lại sau 2 ngày · cờ `bl_hoan`

<a id="sk-BL2"></a>
### BL2 — Cao thuốc ủ lâu
*Nguồn:* thon_lat_cat.json:5124 (thoại, điều kiện) · thon_thanh_ha.json:104 (tên, thẻ, nhãn lựa chọn)
*Điều kiện:* chuyện riêng: tự tới sau khi làm việc «Theo bà lang đi thăm nhà» (Chợ thôn), ngày 8–32; có cờ `bl_tay` (BL1 «Nhắc đun nước, rửa tay, đun dao kéo») (đặt từ ngày trước đó); hảo cảm Bà lang Hà ≥ 46 · từ ngày 8; còn mặt ở thôn, không bị giam: Bà lang Hà.
*Chữ phụ trên nút ❗ (kiểu này không có nút, người chơi không thấy):* Chuỗi bà lang Hà 2: bạn gợi ý cách nấu cao để lâu không hỏng.

**Mở cảnh**

- **Bà lang Hà:** Cao ta nấu mùa này mốc cả chum. Hai lạng bạc đổ xuống sông.
- **Dẫn chuyện:** Bạn nhìn nắp chum. Hở một khe, vừa đủ cho ruồi vào.

**Lựa chọn**

1. **Chỉ cách cô cao, ủ kín, đậy nắp sạch**
   - Câu đáp:
     - **Dẫn chuyện:** Bạn chỉ cách cô cao kỹ lửa, rót nóng vào chum đã tráng, đậy nắp sạch phủ sáp.
     - **Bà lang Hà:** Bền được cả tháng. Ngươi muốn cao thì cứ tìm ta, tính giá nhà.
   - Tóm tắt kết quả trong dữ liệu (chỉ hiện nếu không còn câu đáp nào): Cao nấu ra bền hơn; bà cho bạn giá riêng.
   - Hậu quả: tăng Tinh thần · hảo cảm Bà lang Hà +4 · mốc chuyện riêng: hảo cảm Bà lang Hà lên ít nhất 64 · Bà lang Hà nợ bạn một ân · cờ `bl_cao`
2. **Để bà tự lo**
   - Câu đáp:
     - **Bà lang Hà:** Ta nấu thế mấy chục năm rồi.
   - Tóm tắt kết quả trong dữ liệu (chỉ hiện nếu không còn câu đáp nào): Bà cười rồi xua tay.
   - Hậu quả: chuyện được hoãn, quay lại sau 2 ngày · cờ `bl_hoan`

<a id="sk-BL3"></a>
### BL3 — Chuyện bà biết
*Nguồn:* thon_lat_cat.json:5189 (thoại, điều kiện) · thon_thanh_ha.json:105 (tên, thẻ, nhãn lựa chọn)
*Điều kiện:* chuyện riêng: tự tới sau khi làm việc «Theo bà lang đi thăm nhà» (Chợ thôn), ngày 14–35; có cờ `bl_cao` (BL2 «Chỉ cách cô cao, ủ kín, đậy nắp sạch») (đặt từ ngày trước đó); hảo cảm Bà lang Hà ≥ 62; còn mặt ở thôn, không bị giam: Bà lang Hà.
*Chữ phụ trên nút ❗ (kiểu này không có nút, người chơi không thấy):* Chuỗi bà lang Hà 3: bà kể điều bà chưa nói với ai.

**Mở cảnh**

- **Dẫn chuyện:** Bà Hà dừng ở đầu ngõ, nhìn trước nhìn sau, kéo bạn vào hiên.
- **Bà lang Hà:** Ta nuốt chuyện này mấy hôm rồi. Ngươi nghe thì nghe, đừng để người thứ ba biết.

**Lựa chọn**

1. **Nghe bà kể**
   - Ghi chú điều kiện trong dữ liệu (không hiện trên màn hình): hảo hữu
   - Câu đáp:
     - **Bà lang Hà:** Đêm ấy thằng bé còn sốt. Hôm sau nhà lý trưởng khóa cổng.
     - **Bà lang Hà:** Lý trưởng dặn ta: Bà chưa từng đến. Ta nghe. Giờ ta nói với ngươi.
   - Tóm tắt kết quả trong dữ liệu (chỉ hiện nếu không còn câu đáp nào): Bà kể về đêm cuối cùng trước khi thằng bé nhà lý trưởng biến mất.
   - Hậu quả: mốc chuyện riêng: hảo cảm Bà lang Hà lên ít nhất 75 · Bà lang Hà nợ bạn một ân · manh mối mới (hiện ở bảng Bản thân): «Bà Lang: bà được gọi sang cho thằng bé nhà lý trưởng uống thuốc cắt sốt, rồi lý trưởng dặn bà đừng nói ai.» · cờ `g_con`, `bl_tin`
2. **Bảo bà chớ kể kẻo mang hoạ**
   - Câu đáp:
     - **Bà lang Hà:** Ừ. Có lúc nào ngươi muốn nghe thì tìm ta.
   - Tóm tắt kết quả trong dữ liệu (chỉ hiện nếu không còn câu đáp nào): Bà thở ra, nói để lúc khác.
   - Hậu quả: chuyện được hoãn, quay lại sau 2 ngày · cờ `bl_hoan`

<a id="chuoi-su_gia"></a>
## 4.6. Chuyện của sư gia (Tiền Bất Nhị)
*Nguồn gợi ý:* thon_lat_cat.json:371

- Gợi ý bước SGC1 («Sổ phụ chép riêng»): Hảo cảm 24, rồi chép sổ thuê.
- Gợi ý bước SGC2 («Phong thư cổng sau»): Từ ngày 9, hảo cảm 44: lại chép sổ.
- Gợi ý bước SGC3 («Ăn cả hai đầu»): Hảo cảm 58, cách chuyện trước ít nhất một ngày: lại chép sổ.

<a id="sk-SGC1"></a>
### SGC1 — Sổ phụ chép riêng
*Nguồn:* thon_lat_cat.json:5251 (thoại, điều kiện) · thon_thanh_ha.json:106 (tên, thẻ, nhãn lựa chọn)
*Điều kiện:* chuyện riêng: tự tới sau khi làm việc «Chép sổ thuê» (Nhà lý trưởng), ngày 3–30; hảo cảm Tiền Bất Nhị ≥ 24; còn mặt ở thôn, không bị giam: Tiền Bất Nhị.
*Chữ phụ trên nút ❗ (kiểu này không có nút, người chơi không thấy):* Chuỗi sư gia 1: chép sổ xong, sư gia nhờ chép riêng một bản «sổ phụ».

**Mở cảnh**

- **Tiền Bất Nhị:** Xong sổ chính rồi hả. Còn một bản nữa, sổ phụ, ta không nhờ người trong nhà.
- **Tiền Bất Nhị:** Chép đúng từng số. Ta chỉ cần giấy tờ khớp khi quan trên hỏi.
- **Dẫn chuyện:** Hai cột lương gạo của thôn chênh nhau mỗi tháng một ít, đều đều. Ở kiếp trước, người ta gọi đây là sổ kép.

**Lựa chọn**

1. **Chép đúng, giữ lại một bản sao**
   - Câu đáp:
     - **Dẫn chuyện:** Bạn chép đúng, rồi chép thêm một bản thứ ba bằng nét chữ khác, giấu dưới đế giày.
     - **Tiền Bất Nhị:** Tay ngươi sạch, mắt ngươi tinh. Hiếm.
   - Tóm tắt kết quả trong dữ liệu (chỉ hiện nếu không còn câu đáp nào): Sư gia cười hiền; bạn có thêm tờ giấy trong áo.
   - Hậu quả: +20 bạc · tăng Cảm giác · hảo cảm Tiền Bất Nhị +6 · mốc chuyện riêng: hảo cảm Tiền Bất Nhị lên ít nhất 44 · cờ `sg_chep`, `sg_sao`
2. **Chép đúng rồi thôi**
   - Câu đáp:
     - **Tiền Bất Nhị:** Việc tay chân thì chớ nghĩ nhiều. Cầm đi.
   - Tóm tắt kết quả trong dữ liệu (chỉ hiện nếu không còn câu đáp nào): Sư gia gật đầu, trả công hậu.
   - Hậu quả: +25 bạc · hảo cảm Tiền Bất Nhị +8 · mốc chuyện riêng: hảo cảm Tiền Bất Nhị lên ít nhất 44 · cờ `sg_chep`
3. **Nói bận, để hôm khác**
   - Câu đáp:
     - **Tiền Bất Nhị:** Chẳng sao. Chén trà vẫn để đó.
   - Tóm tắt kết quả trong dữ liệu (chỉ hiện nếu không còn câu đáp nào): Ông không ép.
   - Hậu quả: chuyện được hoãn, quay lại sau 2 ngày · cờ `sg_hoan`

<a id="sk-SGC2"></a>
### SGC2 — Phong thư cổng sau
*Nguồn:* thon_lat_cat.json:5334 (thoại, điều kiện) · thon_thanh_ha.json:107 (tên, thẻ, nhãn lựa chọn)
*Điều kiện:* chuyện riêng: tự tới sau khi làm việc «Chép sổ thuê» (Nhà lý trưởng), ngày 9–32; có cờ `sg_chep` (SGC1 «Chép đúng, giữ lại một bản sao»; SGC1 «Chép đúng rồi thôi») (đặt từ ngày trước đó); hảo cảm Tiền Bất Nhị ≥ 44 · từ ngày 9; còn mặt ở thôn, không bị giam: Tiền Bất Nhị.
*Chữ phụ trên nút ❗ (kiểu này không có nút, người chơi không thấy):* Chuỗi sư gia 2: sư gia nhờ chuyển một phong thư kín ra cổng sau lúc chạng vạng.

**Mở cảnh**

- **Tiền Bất Nhị:** Một phong thư. Chạng vạng ra cổng sau, có người đứng đợi, đưa tận tay, đừng hỏi tên.
- **Tiền Bất Nhị:** Bốn chục bạc. Việc chỉ có thế.

**Lựa chọn**

1. **Đem thư ra cổng sau, không hỏi**
   - Câu đáp:
     - **Dẫn chuyện:** Cổng sau không đèn. Người đứng đợi kéo mũ thấp, nhận thư không nói một lời.
   - Tóm tắt kết quả trong dữ liệu (chỉ hiện nếu không còn câu đáp nào): Có người nhận thư, bạc vào túi.
   - Hậu quả: +40 bạc · hảo cảm Tiền Bất Nhị +6 · mốc chuyện riêng: hảo cảm Tiền Bất Nhị lên ít nhất 60 · cờ `sg_thu`
2. **Mở thư xem rồi gắn lại, đem ra**
   - Điều kiện bấm được: Cảm giác ≥ 0.9 × ngưỡng cảnh giới. Chữ trên nút khi khoá: «cần: Cảm giác {số}»
   - Ghi chú điều kiện trong dữ liệu (không hiện trên màn hình): đủ tinh mắt
   - Câu đáp:
     - **Dẫn chuyện:** Bạn hơ lá thư trên hơi nước, đọc, gắn lại. Lương gạo, số tuần đinh, ca gác cổng, tất cả đều ghi.
     - **Dẫn chuyện:** Người ở cổng sau không nhìn ra thư đã mở.
   - Tóm tắt kết quả trong dữ liệu (chỉ hiện nếu không còn câu đáp nào): Bạn biết thư này gửi về đâu.
   - Hậu quả: +40 bạc · hảo cảm Tiền Bất Nhị +2 · mốc chuyện riêng: hảo cảm Tiền Bất Nhị lên ít nhất 60 · manh mối mới (hiện ở bảng Bản thân): «Sư gia gửi thư ra cổng sau cho người của trại: lương gạo thôn và ca tuần đinh.» · cờ `sg_thu`, `sg_biet`, `su_gia_lo` → Tiền Bất Nhị góp sức đêm công
3. **Từ chối khéo**
   - Câu đáp:
     - **Tiền Bất Nhị:** Không sao. Nhiều người sợ việc này.
   - Tóm tắt kết quả trong dữ liệu (chỉ hiện nếu không còn câu đáp nào): Ông không nói gì thêm.
   - Hậu quả: chuyện được hoãn, quay lại sau 2 ngày · cờ `sg_hoan`

<a id="sk-SGC3"></a>
### SGC3 — Ăn cả hai đầu
*Nguồn:* thon_lat_cat.json:5417 (thoại, điều kiện) · thon_thanh_ha.json:108 (tên, thẻ, nhãn lựa chọn)
*Điều kiện:* chuyện riêng: tự tới sau khi làm việc «Chép sổ thuê» (Nhà lý trưởng), ngày 14–35; có cờ `sg_thu` (SGC2 «Đem thư ra cổng sau, không hỏi»; SGC2 «Mở thư xem rồi gắn lại, đem ra») (đặt từ ngày trước đó); hảo cảm Tiền Bất Nhị ≥ 58; còn mặt ở thôn, không bị giam: Tiền Bất Nhị.
*Chữ phụ trên nút ❗ (kiểu này không có nút, người chơi không thấy):* Chuỗi sư gia 3: sư gia đóng cửa, nói thẳng chuyện ông muốn bạn làm.

**Mở cảnh**

- **Dẫn chuyện:** Sư gia cài then cửa. Giọng ông không còn nhỏ nhẹ.
- **Tiền Bất Nhị:** Ta ăn gạo thôn, ăn cả bạc trại. Ngươi cũng đã chạm vào cả hai.
- **Tiền Bất Nhị:** Một người như ngươi đứng yên thì phí. Đi cùng ta, cả hai cùng sống.
- **Tiền Bất Nhị:** Trang sổ điểm chỉ ta đưa ngươi đêm gõ cửa ấy: thật, nhưng là ta chọn người cầm nó. Giờ ngươi cầm đủ cả hai đầu. _[chỉ hiện khi có cờ `bt_so` (SG2 «Nhận trang sổ và bạc»; SG2 «Bảo để nghĩ đã»)]_
- **Tiền Bất Nhị:** Ngươi đã mở thư. Ta nhìn nếp gắn lại là biết. Không sao: người biết mới dùng được. _[chỉ hiện khi có cờ `sg_biet` (SGC2 «Mở thư xem rồi gắn lại, đem ra»)]_

**Lựa chọn**

1. **Nhận phần, làm theo ông**
   - Câu đáp:
     - **Tiền Bất Nhị:** Biết điều. Từ nay việc nhà họ Tiền có phần ngươi.
     - **Dẫn chuyện:** Bạc trong túi nặng hơn bạn nghĩ.
   - Tóm tắt kết quả trong dữ liệu (chỉ hiện nếu không còn câu đáp nào): Bạn có bạc, bạn có một kẻ trên đầu.
   - Hậu quả: +60 bạc · hảo cảm Lục Văn Chương −6, hảo cảm Tần Thiết Hổ −8 · mốc chuyện riêng: hảo cảm Tiền Bất Nhị lên ít nhất 72 · Tiền Bất Nhị nợ bạn một ân · cờ `sg_hua`, `su_gia_lo` → Tiền Bất Nhị góp sức đêm công
2. **Đưa bản sao sổ phụ ra giữa sân**
   - Điều kiện bấm được: có cờ `sg_sao` (SGC1 «Chép đúng, giữ lại một bản sao»). Chữ trên nút khi khoá: «cần: đã giữ bản sao»
   - Câu đáp:
     - **Dẫn chuyện:** Bạn trải bản sao sổ phụ giữa sân. Tần bổ đầu bước tới, nhìn nét chữ rồi nhìn sư gia.
     - **Tiền Bất Nhị:** (giọng rất thấp) Ngươi không hiểu mình vừa làm gì.
   - Tóm tắt kết quả trong dữ liệu (chỉ hiện nếu không còn câu đáp nào): Sư gia mất bình tĩnh lần đầu.
   - Hậu quả: hảo cảm Tiền Bất Nhị −50, hảo cảm Tần Thiết Hổ +10, hảo cảm Lục Văn Chương +8 · cờ `sg_lat`, `su_gia_lo` → Tiền Bất Nhị góp sức đêm công
3. **Từ chối thẳng, rời đi**
   - Câu đáp:
     - **Tiền Bất Nhị:** Được. Ta nhớ.
     - **Dẫn chuyện:** Cửa mở. Ngoài sân, trời đã tối hẳn.
   - Tóm tắt kết quả trong dữ liệu (chỉ hiện nếu không còn câu đáp nào): Ông nhìn bạn đi và không nói gì.
   - Hậu quả: hảo cảm Tiền Bất Nhị −45 · cờ `sg_tu`, `su_gia_lo` → Tiền Bất Nhị góp sức đêm công
4. **Chưa trả lời**
   - Câu đáp:
     - **Tiền Bất Nhị:** Nghĩ kỹ đi. Ta không giục.
   - Tóm tắt kết quả trong dữ liệu (chỉ hiện nếu không còn câu đáp nào): Ông bảo bạn nghĩ kỹ.
   - Hậu quả: chuyện được hoãn, quay lại sau 2 ngày · cờ `sg_hoan`

<a id="su-kien"></a>

## 5. Sự kiện trong thôn theo giai đoạn

<a id="gd1"></a>
## 5.1. Giai đoạn «Yên» (mở từ ngày 1–9)

<a id="sk-H14"></a>
### H14 — Cơm nợ
*Nguồn:* thon_lat_cat.json:1035 (thoại, điều kiện) · thon_thanh_ha.json:113 (tên, thẻ, nhãn lựa chọn)
*Điều kiện:* ngày 1–5, mọi buổi trừ Đêm, tại Quán rượu Túy Tiên; người chơi bấm vào (được «Để sau»); còn mặt ở thôn, không bị giam: Lưu Bát, Thằng Chuột.
*Chữ phụ trên nút ❗:* Lưu Bát đánh thằng Chuột vì một bát cơm. Lão ăn mày chín ngón ngồi nhìn bạn.

**Mở cảnh**

- **Dẫn chuyện:** Trước quán cơm, Lưu Bát túm cổ một đứa nhỏ, bát cơm vỡ dưới đất.
- **Lưu Bát:** Ăn vụng của ông! Hôm nay ông đánh cho nhớ!
- **Thằng Chuột:** Em nhặt cơm thừa... em không lấy trong nồi...
- **Dẫn chuyện:** Góc tường, lão ăn mày chín ngón ngừng gõ bát. Lão nhìn bạn, không nhìn đứa nhỏ.

**Lựa chọn**

1. **Trả cơm cho nó**
   - Điều kiện bấm được: có ≥ 3 bạc. Chữ trên nút khi khoá: «cần: 3 bạc»
   - Ghi chú điều kiện trong dữ liệu (không hiện trên màn hình): vài đồng
   - Câu đáp:
     - **Lưu Bát:** Có tiền thì nói sớm.
     - **Thằng Chuột:** Em tên là Tí. Anh nhớ nhé, đừng gọi Chuột.
   - Tóm tắt kết quả trong dữ liệu (chỉ hiện nếu không còn câu đáp nào): Chuột bám theo bạn; lão cái gật đầu.
   - Hậu quả: −3 bạc · hảo cảm Thằng Chuột +20, hảo cảm Cửu Chỉ Cái +8 · cờ `chuot_tin` → Thằng Chuột góp sức đêm công, `cai_de_y`
2. **Đánh Lưu Bát**
   - Dòng phụ trên nút: «đấu Lưu Bát (Luyện Bì) · bạn {đánh giá}»
   - Câu đáp khi thắng:
     - **Lưu Bát:** Cút! Từ nay đừng hòng một hạt cơm nợ!
   - Tóm tắt kết quả trong dữ liệu (chỉ hiện nếu không còn câu đáp nào): Hả giận; mất chỗ ăn rẻ.
   - Hậu quả: vào trận với «Lưu Bát» (Luyện Bì); các hậu quả còn lại chỉ áp khi THẮNG · hảo cảm Thằng Chuột +12, hảo cảm Lưu Bát −30, hảo cảm Cửu Chỉ Cái +4 · cờ `cai_de_y`, `com_thu`
   - Khi THUA: **Dẫn chuyện:** Bạn thua. Người ta khiêng bạn về, việc dang dở.
3. **Quay đi**
   - Câu đáp:
     - **Dẫn chuyện:** Tiếng khóc theo bạn đến tận đầu ngõ.
   - Tóm tắt kết quả trong dữ liệu (chỉ hiện nếu không còn câu đáp nào): Không ai nhớ.
   - Hậu quả: hảo cảm Thằng Chuột −5 · cờ `quay_di`

**Nếu bỏ lỡ quá hạn** (sổ sáng): Hôm ấy Thằng Chuột bị đánh ngoài quán cơm. Bạn không ở đó.
- Hậu quả: hảo cảm Thằng Chuột −5 · cờ `quay_di`

<a id="sk-SG1"></a>
### SG1 — Chén trà của sư gia
*Nguồn:* thon_lat_cat.json:4262 (thoại, điều kiện) · thon_thanh_ha.json:70 (tên, thẻ, nhãn lựa chọn)
*Điều kiện:* ngày 3–9, mọi buổi trừ Đêm, tại Nhà lý trưởng; người chơi bấm vào (được «Để sau»); còn mặt ở thôn, không bị giam: Tiền Bất Nhị.
*Chữ phụ trên nút ❗:* Sư gia mời trà, cho việc.

**Mở cảnh**

- **Tiền Bất Nhị:** Con trai lão thợ rèn đấy à. Vào uống chén trà. Cha ngươi từng sửa cho ta cái khoá, không lấy tiền.
- **Tiền Bất Nhị:** Một thân một mình thì khó. Sổ sách ta đang bề bộn, chạy giùm vài chuyến giấy, ta không để thiệt.

**Lựa chọn**

1. **Nhận việc, nhận bạc**
   - Câu đáp:
     - **Tiền Bất Nhị:** Có gì khó cứ sang tìm ta. Nhà này chỉ có ta là còn nhớ mặt người nghèo.
   - Tóm tắt kết quả trong dữ liệu (chỉ hiện nếu không còn câu đáp nào): Có bạc, được sư gia quý.
   - Hậu quả: +14 bạc · hảo cảm Tiền Bất Nhị +14 · cờ `sg_than`
2. **Từ chối khéo**
   - Câu đáp:
     - **Tiền Bất Nhị:** Không sao. Chén trà vẫn để đó, lúc nào sang cũng được.
   - Tóm tắt kết quả trong dữ liệu (chỉ hiện nếu không còn câu đáp nào): Không mất lòng ai.
   - Hậu quả: hảo cảm Tiền Bất Nhị +4 · cờ `sg_giu`

<a id="sk-H1"></a>
### H1 — Sắt tốt cho lò
*Nguồn:* thon_lat_cat.json:1191 (thoại, điều kiện) · thon_thanh_ha.json:82 (tên, thẻ, nhãn lựa chọn)
*Điều kiện:* tự ập đến ngày 4, buổi Tối (hoặc ngay sau đó), tại Lò rèn lão Cố; không hoãn được; còn mặt ở thôn, không bị giam: Cố Thiết Chùy.
*Chữ phụ trên nút ❗ (kiểu này không có nút, người chơi không thấy):* Lão Cố ngập ngừng hỏi mượn bạc mua sắt khi đoàn hàng còn ở bến.

**Mở cảnh**

- **Dẫn chuyện:** Chập tối, lão Cố đứng ngoài cửa, hai tay chùi mãi vào tạp dề.
- **Cố Thiết Chùy:** Đoàn hàng còn ở bến tới mai. Có mẻ sắt tốt lắm...
- **Cố Thiết Chùy:** Vợ tao thuốc men hết cả. Mày... có dư ít bạc không? Hết mùa tao trả.

**Lựa chọn**

1. **Cho mượn**
   - Điều kiện bấm được: có ≥ 35 bạc. Chữ trên nút khi khoá: «cần: 35 bạc»
   - Ghi chú điều kiện trong dữ liệu (không hiện trên màn hình): 35 bạc
   - Câu đáp:
     - **Cố Thiết Chùy:** Tao nhớ. Mai sang đây, tao dạy mày cầm giáo. Nhà thợ rèn mà tay không thì người ta cười.
   - Tóm tắt kết quả trong dữ liệu (chỉ hiện nếu không còn câu đáp nào): Lão ghi ơn, bắt đầu rèn đồ.
   - Hậu quả: −35 bạc · hảo cảm Cố Thiết Chùy +25 · Cố Thiết Chùy nợ bạn một ân · cờ `on_co`
2. **Ra mỏ cũ đào thay**
   - Ghi chú điều kiện trong dữ liệu (không hiện trên màn hình): tốn sức
   - Câu đáp:
     - **Dẫn chuyện:** Bạn cõng quặng từ mỏ cũ về đến lúc trăng đứng đầu. Cuối đường hầm có một mảng đá xếp quá thẳng.
     - **Cố Thiết Chùy:** Mày điên à... Thôi, ngồi xuống ăn.
   - Tóm tắt kết quả trong dữ liệu (chỉ hiện nếu không còn câu đáp nào): Có sắt, lại thấy cửa hầm bị lấp.
   - Hậu quả: hao khí huyết · tăng Sức mạnh, tăng Bền bỉ · hảo cảm Cố Thiết Chùy +18 · Cố Thiết Chùy nợ bạn một ân · cờ `on_co`, `ham_mo`
3. **Từ chối**
   - Câu đáp:
     - **Cố Thiết Chùy:** Ờ. Thời buổi này... ờ.
     - **Dẫn chuyện:** Khuya, bạn thấy lão đi về phía quán rượu, nơi người của bang hay ngồi.
   - Tóm tắt kết quả trong dữ liệu (chỉ hiện nếu không còn câu đáp nào): Lão vay của bang.
   - Hậu quả: hảo cảm Cố Thiết Chùy −10 · cờ `co_no_bang`

<a id="sk-T3"></a>
### T3 — Tiền qua cổng
*Nguồn:* thon_lat_cat.json:1281 (thoại, điều kiện) · thon_thanh_ha.json:122 (tên, thẻ, nhãn lựa chọn)
*Điều kiện:* ngày 5–8, mọi buổi trừ Đêm, tại Cổng thôn và luỹ tre; người chơi bấm vào (được «Để sau»); còn mặt ở thôn, không bị giam: Ngô Cẩu.
*Chữ phụ trên nút ❗:* Ngô Cẩu giữ gánh củi của một bà già, đòi tiền qua cổng.

**Mở cảnh**

- **Ngô Cẩu:** Củi qua cổng thì phải nộp. Lệ mới.
- **Dẫn chuyện:** Bà cụ giữ chặt đòn gánh, tay run.

**Lựa chọn**

1. **Trả thay**
   - Điều kiện bấm được: có ≥ 4 bạc. Chữ trên nút khi khoá: «cần: 4 bạc»
   - Ghi chú điều kiện trong dữ liệu (không hiện trên màn hình): vài bạc
   - Câu đáp:
     - **Ngô Cẩu:** Đấy, biết điều. Lúc nào cần qua cổng muộn thì nhớ tới ta.
   - Tóm tắt kết quả trong dữ liệu (chỉ hiện nếu không còn câu đáp nào): Bà già cảm ơn; Ngô Cẩu coi bạn là mối.
   - Hậu quả: −4 bạc · hảo cảm Ngô Cẩu +10 · cờ `cau_moi`
2. **Gọi Ngô Dũng**
   - Câu đáp:
     - **Ngô Dũng:** Lệ mới? Lệ của mày hả Cẩu?
   - Tóm tắt kết quả trong dữ liệu (chỉ hiện nếu không còn câu đáp nào): Ngô Cẩu bị mắng trước đám đông.
   - Hậu quả: hảo cảm Ngô Dũng +12, hảo cảm Ngô Cẩu −10 · cờ `dung_biet`
3. **Giật lại gánh củi**
   - Ghi chú điều kiện trong dữ liệu (không hiện trên màn hình): đánh thắng hắn
   - Dòng phụ trên nút: «đấu Ngô Cẩu (Luyện Bì) · bạn {đánh giá}»
   - Câu đáp khi thắng:
     - **Ngô Cẩu:** Được lắm. Đêm nào đó ngươi gõ cổng, ta điếc.
   - Tóm tắt kết quả trong dữ liệu (chỉ hiện nếu không còn câu đáp nào): Hả lòng người; hắn ghi hận.
   - Hậu quả: vào trận với «Ngô Cẩu» (Luyện Bì); các hậu quả còn lại chỉ áp khi THẮNG · hảo cảm Ngô Dũng +8, hảo cảm Ngô Cẩu −30 · cờ `dung_biet`, `cau_thu`
   - Khi THUA: **Dẫn chuyện:** Bạn thua. Người ta khiêng bạn về, việc dang dở.

<a id="sk-N5"></a>
### N5 — Sói xuống bìa rừng
*Nguồn:* thon_lat_cat.json:1408 (thoại, điều kiện) · thon_thanh_ha.json:127 (tên, thẻ, nhãn lựa chọn)
*Điều kiện:* ngày 5–9, mọi buổi trừ Đêm, tại Rừng Thanh Phong; người chơi bấm vào (được «Để sau»); còn mặt ở thôn, không bị giam: Lão Phương.
*Chữ phụ trên nút ❗:* Một bầy sói quanh quẩn lối hái thuốc.

**Mở cảnh**

- **Lão Phương:** Đứng yên. Ba đôi mắt trong bụi.
- **Dẫn chuyện:** Bầy sói chắn đúng lối lên chỗ hái thuốc.

**Lựa chọn**

1. **Săn lấy thịt da**
   - Ghi chú điều kiện trong dữ liệu (không hiện trên màn hình): thắng sói
   - Dòng phụ trên nút: «đấu sói đầu đàn (Luyện Bì) · bạn {đánh giá}»
   - Câu đáp khi thắng:
     - **Dẫn chuyện:** Con đầu đàn gục xuống, mấy con còn lại tản đi. Bạn xẻ được tảng thịt ngon.
   - Tóm tắt kết quả trong dữ liệu (chỉ hiện nếu không còn câu đáp nào): Thịt rừng hỗ trợ đột phá; Trương Đồ thu mua.
   - Hậu quả: vào trận với «sói đầu đàn» (Luyện Bì); các hậu quả còn lại chỉ áp khi THẮNG · +8 bạc · tăng Cảm giác · hảo cảm Trương Đồ +6 · +1 thịt rừng · cờ `thit_rung`
   - Khi THUA: **Dẫn chuyện:** Bạn thua. Người ta khiêng bạn về, việc dang dở.
2. **Hộ tống Lão Phương**
   - Câu đáp:
     - **Lão Phương:** Đi chậm, đi cạnh ta... Ừ. Thằng con ta ngày trước cũng đi bên trái như thế.
   - Tóm tắt kết quả trong dữ liệu (chỉ hiện nếu không còn câu đáp nào): Lão mến bạn.
   - Hậu quả: tăng Bền bỉ, tăng Cảm giác · hảo cảm Lão Phương +22 · cờ `phuong_than`

<a id="sk-N1"></a>
### N1 — Nước lên mất lúa
*Nguồn:* thon_lat_cat.json:1352 (thoại, điều kiện) · thon_thanh_ha.json:123 (tên, thẻ, nhãn lựa chọn)
*Điều kiện:* tự ập đến ngày 6, buổi Tối (hoặc ngay sau đó), tại Ruộng lúa ven thôn; không hoãn được; còn mặt ở thôn, không bị giam: Lục Văn Chương.
*Chữ phụ trên nút ❗ (kiểu này không có nút, người chơi không thấy):* Bờ ruộng vỡ trong đêm mưa.

**Mở cảnh**

- **Dẫn chuyện:** Mưa như trút. Kẻng gõ dồn: bờ ruộng phía đông vỡ.
- **Lục Văn Chương:** Nhà nào có người khoẻ, ra hết!

**Lựa chọn**

1. **Xuống vác đất**
   - Ghi chú điều kiện trong dữ liệu (không hiện trên màn hình): Bền bỉ, Sức mạnh tăng
   - Câu đáp:
     - **Dẫn chuyện:** Gần sáng bờ đất đứng lại. Có người dúi vào tay bạn nắm xôi còn ấm.
     - **Dẫn chuyện:** Từ hôm ấy ra ngõ có người chào bạn bằng tên.
   - Tóm tắt kết quả trong dữ liệu (chỉ hiện nếu không còn câu đáp nào): Dân nhớ mặt bạn.
   - Hậu quả: hao khí huyết · tăng Bền bỉ, tăng Sức mạnh · hảo cảm Lục Văn Chương +8, hảo cảm Mạc Phú −3 · cờ `dan_nho`
2. **Ở nhà luyện võ**
   - Câu đáp:
     - **Dẫn chuyện:** Bạn điều tức trong tiếng mưa. Sáng ra, nửa cánh đồng trắng nước, tiệm gạo treo giá mới.
   - Tóm tắt kết quả trong dữ liệu (chỉ hiện nếu không còn câu đáp nào): Gạo lên giá.
   - Hậu quả: tăng Tinh thần · cờ `gao_len`

<a id="sk-N11"></a>
### N11 — Mả không bia
*Nguồn:* thon_lat_cat.json:1470 (thoại, điều kiện) · thon_thanh_ha.json:134 (tên, thẻ, nhãn lựa chọn)
*Điều kiện:* ngày 6–9, buổi Tối, tại Gò mả; người chơi bấm vào (được «Để sau»); còn mặt ở thôn, không bị giam: Hồ Tam.
*Chữ phụ trên nút ❗:* Chiều nào Hồ Tam cũng rót rượu trước một nấm mả không tên.

**Mở cảnh**

- **Dẫn chuyện:** Nắng tắt. Hồ Tam ngồi bệt trước nấm mả không bia, rót rượu xuống cỏ, rồi rót cho mình.
- **Hồ Tam:** ...

**Câu thay thế khi người nói vắng mặt**
- Vắng Bà lang Hà: Không ai kể. Người biết chuyện đã nằm ngoài gò.

**Lựa chọn**

1. **Ngồi cùng, không hỏi**
   - Câu đáp:
     - **Dẫn chuyện:** Hết hũ rượu ông mới đứng dậy, đẩy nhẹ vai bạn.
     - **Hồ Tam:** Chân sau mở thế kia, ai đẩy cũng ngã. Mai ra đây ta chỉ cho.
     - **Hồ Tam:** Thằng nằm đó giữ một bộ khẩu quyết. Chỗ cất, lão chín ngón biết.
   - Tóm tắt kết quả trong dữ liệu (chỉ hiện nếu không còn câu đáp nào): Hồ Tam bắt đầu dạy bạn đỡ đòn.
   - Hậu quả: tăng Thể chất · hảo cảm Hồ Tam +22 · manh mối mới (hiện ở bảng Bản thân): «Người nằm dưới mả không bia từng giữ một bộ tâm pháp. Lão ăn mày chín ngón biết chỗ, nếu lão đã để ý tới bạn và Hồ Tam coi bạn là bạn.» · cờ `ho_tam_tin`
2. **Hỏi bà lang**
   - Câu đáp:
     - **Bà lang Hà:** Em kết nghĩa của nó. Đi đòi nợ cho nhà chủ, bị đánh, chủ không cho người ra đón.
   - Tóm tắt kết quả trong dữ liệu (chỉ hiện nếu không còn câu đáp nào): Biết người nằm đó chết vì nhà chủ bỏ mặc.
   - Hậu quả: hảo cảm Bà lang Hà +5, hảo cảm Hồ Tam −3 · cờ `biet_mo`

<a id="sk-T1"></a>
### T1 — Gánh rượu lên núi
*Nguồn:* thon_lat_cat.json:1532 (thoại, điều kiện) · thon_thanh_ha.json:120 (tên, thẻ, nhãn lựa chọn)
*Điều kiện:* ngày 7–9, mọi buổi trừ Đêm, tại Chợ thôn; người chơi bấm vào (được «Để sau»); còn mặt ở thôn, không bị giam: Bà Sáu.
*Chữ phụ trên nút ❗:* Gánh rượu của Bà Sáu đứt quang giữa chợ. Hũ nào cũng dán giấy đỏ của người đặt trên núi.

**Mở cảnh**

- **Bà Sáu:** Chết thật, đứt quang rồi! Vỡ một hũ là mất cả tuần công.
- **Dẫn chuyện:** Trên mỗi hũ là mảnh giấy đỏ, góc vẽ một vệt gió đen.

**Lựa chọn**

1. **Gánh đỡ bà một đoạn**
   - Câu đáp:
     - **Bà Sáu:** Bán cho ai cũng là bán... có người không mua thì đến lấy, cháu hiểu không?
   - Tóm tắt kết quả trong dữ liệu (chỉ hiện nếu không còn câu đáp nào): Bà kể mình bán cho cả những người không ai muốn bán.
   - Hậu quả: tăng Sức mạnh · hảo cảm Bà Sáu +15 · cờ `sau_quen`
2. **Hỏi thẳng ai đặt rượu**
   - Điều kiện bấm được: Cảm giác ≥ 0.8 × ngưỡng cảnh giới. Chữ trên nút khi khoá: «cần: Cảm giác {số}»
   - Ghi chú điều kiện trong dữ liệu (không hiện trên màn hình): Cảm giác đủ để bắt thóp
   - Câu đáp:
     - **Bà Sáu:** Nói khẽ thôi! ... Giờ Sửu bên ấy đổi người gác. Cháu im, bà nhớ ơn.
   - Tóm tắt kết quả trong dữ liệu (chỉ hiện nếu không còn câu đáp nào): Bà tái mặt, hứa trả ơn nếu bạn im.
   - Hậu quả: hảo cảm Bà Sáu +5 · cờ `sau_quen`, `gio_gac`
3. **Mặc bà**
   - Câu đáp:
     - **Dẫn chuyện:** Bà tự nhặt từng mảnh sành, không nhìn bạn.
   - Tóm tắt kết quả trong dữ liệu (chỉ hiện nếu không còn câu đáp nào): Bà nhớ.
   - Hậu quả: hảo cảm Bà Sáu −10 · cờ `sau_lanh`

<a id="gd2"></a>
## 5.2. Giai đoạn «Siết» (mở từ ngày 10–17)

<a id="sk-H8"></a>
### H8 — Dấu dịch
*Nguồn:* thon_lat_cat.json:1696 (thoại, điều kiện) · thon_thanh_ha.json:89 (tên, thẻ, nhãn lựa chọn)
*Điều kiện:* ngày 11–13, mọi buổi trừ Đêm, tại Nhà thuốc Bạch; người chơi bấm vào (được «Để sau»); còn mặt ở thôn, không bị giam: Bà lang Hà, Bạch Hồi Xuân, Bạch Linh Nhi.
*Chữ phụ trên nút ❗:* Bà lang Hà thấy ba đứa trẻ sốt cùng một kiểu.

**Mở cảnh**

- **Bà lang Hà:** Ba đứa, ba nhà, cùng sốt về chiều, cùng nổi hạt sau tai.
- **Bạch Hồi Xuân:** (mặt tái đi) ... Thiếu thanh hao. Phải có người vào rừng hôm nay.
- **Bạch Linh Nhi:** Để con đi.
- **Bạch Hồi Xuân:** Không đi một mình.

**Lựa chọn**

1. **Đi hái thuốc ngay**
   - Ghi chú điều kiện trong dữ liệu (không hiện trên màn hình): Cảm giác tăng; vào rừng có hiểm
   - Dòng phụ trên nút: «đấu lợn rừng (Luyện Bì) · bạn {đánh giá}»
   - Câu đáp khi thắng:
     - **Dẫn chuyện:** Hai gùi thanh hao. Ba đêm sắc thuốc không tắt lửa, đứa thứ ba hạ sốt lúc gà gáy.
     - **Bạch Hồi Xuân:** Nhà này nợ ngươi.
   - Tóm tắt kết quả trong dữ liệu (chỉ hiện nếu không còn câu đáp nào): Dịch bị chặn.
   - Hậu quả: vào trận với «lợn rừng» (Luyện Bì); các hậu quả còn lại chỉ áp khi THẮNG · tăng Cảm giác · hảo cảm Bạch Hồi Xuân +20, hảo cảm Bạch Linh Nhi +20, hảo cảm Bà lang Hà +12 · Bạch Hồi Xuân nợ bạn một ân · cờ `dich_chan` → Bà lang Hà góp sức đêm công, `thuoc_du` → Bạch Hồi Xuân góp sức đêm công, Bạch Linh Nhi góp sức đêm công
   - Khi THUA:
     - **Dẫn chuyện:** Bạn được khiêng về. Thuốc đến chậm. Bà lang Hà thức bên lũ trẻ rồi nằm xuống, không dậy nữa.
   - Hậu quả khi thua: Bà lang Hà chết · cờ `dich_lan` → đêm công hở: «dịch làm vắng trai tráng»
2. **Chỉ mua phòng cho nhà mình**
   - Điều kiện bấm được: có ≥ 8 bạc. Chữ trên nút khi khoá: «cần: 8 bạc»
   - Ghi chú điều kiện trong dữ liệu (không hiện trên màn hình): bạc
   - Câu đáp:
     - **Dẫn chuyện:** Nhà bạn yên. Năm hôm sau, trước góc chợ có cái chiếu: bà lang Hà.
   - Tóm tắt kết quả trong dữ liệu (chỉ hiện nếu không còn câu đáp nào): Bạn thoát; thôn mất người.
   - Hậu quả: −8 bạc · hảo cảm Bạch Hồi Xuân −12 · Bà lang Hà chết · cờ `dich_lan` → đêm công hở: «dịch làm vắng trai tráng»

**Nếu bỏ lỡ quá hạn** (sổ sáng): Không ai đi lấy thuốc kịp. Dịch lan, bà lang Hà chết khi đang chăm trẻ.
- Hậu quả: Bà lang Hà chết · cờ `dich_lan` → đêm công hở: «dịch làm vắng trai tráng»

**Nếu bỏ lỡ nhưng có cờ `ln_sach`** (sổ sáng): Không ai đi lấy thuốc kịp, nhưng nhà thuốc đã đun nước, tách người sốt. Dịch tắt trong ba nhà, bà lang Hà qua khỏi.
- Hậu quả: cờ `dich_chan` → Bà lang Hà góp sức đêm công

<a id="sk-N13"></a>
### N13 — Chín ngón chỉ đường
*Nguồn:* thon_lat_cat.json:4215 (thoại, điều kiện) · thon_thanh_ha.json:133 (tên, thẻ, nhãn lựa chọn)
*Điều kiện:* ngày 11–19, mọi buổi trừ Đêm, tại Miếu Thổ Địa; người chơi bấm vào (được «Để sau»); có cờ `ho_tam_tin` (N11 «Ngồi cùng, không hỏi») và có cờ `cai_de_y` (H14 «Trả cơm cho nó»; H14 «Đánh Lưu Bát»); còn mặt ở thôn, không bị giam: Cửu Chỉ Cái, Hồ Tam.
*Chữ phụ trên nút ❗:* Lão ăn mày chín ngón gõ bát, bảo người nằm dưới mả không bia có để lại một thứ.

**Mở cảnh**

- **Dẫn chuyện:** Lão ăn mày chín ngón gõ bát ba tiếng rồi im, đợi bạn lại gần.
- **Cửu Chỉ Cái:** Người dưới mả không bia có để lại một thứ. Ta chỉ nói khi người rót rượu cho nó chịu đi cùng ngươi.

**Lựa chọn**

1. **Rủ Hồ Tam cùng nghe**
   - Điều kiện bấm được: thân với Hồ Tam từ mức «bạn». Chữ trên nút khi khoá: «cần: Hồ Tam: bạn»
   - Ghi chú điều kiện trong dữ liệu (không hiện trên màn hình): Hồ Tam coi bạn là bạn
   - Câu đáp:
     - **Cửu Chỉ Cái:** Sau lớp đá xếp quá thẳng. Mở nó phải đủ tinh mắt, đủ vững lòng. Đợi qua nửa tháng cho đất khô, và coi chừng cái đuôi.
     - **Hồ Tam:** Của em ta. Lấy được thì giữ lấy mà sống.
   - Tóm tắt kết quả trong dữ liệu (chỉ hiện nếu không còn câu đáp nào): Biết chỗ cửa hầm bị lấp.
   - Hậu quả: hảo cảm Cửu Chỉ Cái +6, hảo cảm Hồ Tam +6 · manh mối mới (hiện ở bảng Bản thân): «Cửa hầm bị lấp ở mỏ cũ: gian đá có phổ và đồ người chết cất. Cần Cảm giác và Tinh thần. Chỉ mở được từ ngày 20.» · cờ `ham_mo`

<a id="sk-H5"></a>
### H5 — Con nợ nhà họ Lôi
*Nguồn:* thon_lat_cat.json:1804 (thoại, điều kiện) · thon_thanh_ha.json:86 (tên, thẻ, nhãn lựa chọn)
*Điều kiện:* ngày 12–14, mọi buổi trừ Đêm, tại Võ đường họ Lôi; người chơi bấm vào (được «Để sau»); còn mặt ở thôn, không bị giam: Lôi Tiểu Hổ.
*Chữ phụ trên nút ❗:* Tiểu Hổ xin bạn giấu cha chuyện thua bạc.

**Mở cảnh**

- **Lôi Tiểu Hổ:** Này. Ra đây. Đừng để cha ta nghe.
- **Lôi Tiểu Hổ:** Ta nợ thằng Lý Tam Đao bốn chục bạc. Nó bảo ngày mốt không có thì chặt ngón.

**Lựa chọn**

1. **Giúp trả**
   - Điều kiện bấm được: có ≥ 40 bạc. Chữ trên nút khi khoá: «cần: 40 bạc»
   - Ghi chú điều kiện trong dữ liệu (không hiện trên màn hình): bạc
   - Câu đáp:
     - **Lôi Tiểu Hổ:** ...Từ nay ngươi là anh ta. Đừng bắt ta gọi.
   - Tóm tắt kết quả trong dữ liệu (chỉ hiện nếu không còn câu đáp nào): Tiểu Hổ coi bạn là anh em.
   - Hậu quả: −40 bạc · hảo cảm Lôi Tiểu Hổ +35 · Lôi Tiểu Hổ nợ bạn một ân · cờ `ho_than`
2. **Mách cha nó**
   - Câu đáp:
     - **Lôi Chấn Sơn:** Thằng nghịch tử. Còn ngươi, đa tạ.
     - **Lôi Tiểu Hổ:** Đồ mách lẻo.
   - Tóm tắt kết quả trong dữ liệu (chỉ hiện nếu không còn câu đáp nào): Lôi Chấn Sơn cảm ơn; Tiểu Hổ oán.
   - Hậu quả: hảo cảm Lôi Chấn Sơn +22, hảo cảm Lôi Tiểu Hổ −30 · cờ `loi_biet`
3. **Cùng nó đánh quịt**
   - Ghi chú điều kiện trong dữ liệu (không hiện trên màn hình): thắng Lý Tam Đao
   - Dòng phụ trên nút: «đấu Lý Tam Đao (Luyện Nhục) · bạn {đánh giá}»
   - Câu đáp khi thắng:
     - **Lý Tam Đao:** (ôm tay) Chúng mày... bang không tha đâu.
   - Tóm tắt kết quả trong dữ liệu (chỉ hiện nếu không còn câu đáp nào): Xoá nợ bằng đòn; bang trả đũa.
   - Hậu quả: vào trận với «Lý Tam Đao» (Luyện Nhục); các hậu quả còn lại chỉ áp khi THẮNG · hảo cảm Lôi Tiểu Hổ +25, hảo cảm Lý Tam Đao −40, hảo cảm Giang Bát −20 · cờ `ho_than`, `bang_thu`
   - Khi THUA: **Dẫn chuyện:** Bạn thua. Người ta khiêng bạn về, việc dang dở.

<a id="sk-N2"></a>
### N2 — Trâu bị dắt đi
*Nguồn:* thon_lat_cat.json:1882 (thoại, điều kiện) · thon_thanh_ha.json:124 (tên, thẻ, nhãn lựa chọn)
*Điều kiện:* tự ập đến ngày 13, buổi Chiều (hoặc ngay sau đó), tại Ruộng lúa ven thôn; không hoãn được; còn mặt ở thôn, không bị giam: Ngô Dũng.
*Chữ phụ trên nút ❗ (kiểu này không có nút, người chơi không thấy):* Hai lâu la dắt trâu của một nhà góa giữa ban ngày.

**Mở cảnh**

- **Dẫn chuyện:** Giữa trưa, tiếng đàn bà gào ngoài ruộng. Hai gã lạ đang dắt con trâu độc nhất của nhà goá.
- **Ngô Dũng:** Ta vắng người. Ai theo ta?

**Lựa chọn**

1. **Đánh cướp lại**
   - Ghi chú điều kiện trong dữ liệu (không hiện trên màn hình): địch Luyện Bì
   - Dòng phụ trên nút: «đấu lâu la dắt trâu (Luyện Bì) · bạn {đánh giá}»
   - Câu đáp khi thắng:
     - **Dẫn chuyện:** Trâu quay về. Gã bỏ chạy ngoái lại nhìn mặt bạn rất kỹ.
   - Tóm tắt kết quả trong dữ liệu (chỉ hiện nếu không còn câu đáp nào): Được trâu; trại ghi thù.
   - Hậu quả: vào trận với «lâu la dắt trâu» (Luyện Bì); các hậu quả còn lại chỉ áp khi THẮNG · hảo cảm Ngô Dũng +12 · cờ `dan_nho`, `trai_thu`
   - Khi THUA: **Dẫn chuyện:** Bạn thua. Người ta khiêng bạn về, việc dang dở.
2. **Đánh rồi thả người**
   - Ghi chú điều kiện trong dữ liệu (không hiện trên màn hình): thắng
   - Dòng phụ trên nút: «đấu lâu la dắt trâu (Luyện Bì) · bạn {đánh giá}»
   - Câu đáp khi thắng:
     - **Dẫn chuyện:** Bạn trả lại gã con dao, bảo đi đi.
     - **Dẫn chuyện:** Gã đứng ngẩn: «Phó trại sẽ nghe chuyện này.»
   - Tóm tắt kết quả trong dữ liệu (chỉ hiện nếu không còn câu đáp nào): Quan Nhị nghe lại chuyện này.
   - Hậu quả: vào trận với «lâu la dắt trâu» (Luyện Bì); các hậu quả còn lại chỉ áp khi THẮNG · hảo cảm Ngô Dũng +6 · cờ `tha_lau_la`, `dan_nho`
   - Khi THUA: **Dẫn chuyện:** Bạn thua. Người ta khiêng bạn về, việc dang dở.
3. **Bám theo**
   - Ghi chú điều kiện trong dữ liệu (không hiện trên màn hình): Thân pháp
   - Câu đáp:
     - **Dẫn chuyện:** Mất trâu. Nhưng bạn đã thấy chúng rẽ vào một khe đá không ai trong thôn nhắc tới.
   - Tóm tắt kết quả trong dữ liệu (chỉ hiện nếu không còn câu đáp nào): Thấy đường lên trại.
   - Hậu quả: tăng Thân pháp, tăng Cảm giác · hảo cảm Ngô Dũng −5 · cờ `duong_tat` → Lão Phương góp sức đêm công

<a id="sk-N3"></a>
### N3 — Con đò thủng
*Nguồn:* thon_lat_cat.json:2068 (thoại, điều kiện) · thon_thanh_ha.json:125 (tên, thẻ, nhãn lựa chọn)
*Điều kiện:* ngày 13–16, mọi buổi trừ Đêm, tại Bến sông; người chơi bấm vào (được «Để sau»); còn mặt ở thôn, không bị giam: Mã Trấn Viễn.
*Chữ phụ trên nút ❗:* Đò duy nhất bị đục đáy. Bến là chỗ bang muốn nuốt.

**Mở cảnh**

- **Dẫn chuyện:** Con đò duy nhất nằm nghiêng, đáy có ba lỗ đục tròn đều.
- **Mã Trấn Viễn:** Không đò thì hàng nằm đây tới mục.

**Lựa chọn**

1. **Gom gỗ và đinh sửa**
   - Điều kiện bấm được: thân với Cố Thiết Chùy từ mức «quen mặt». Chữ trên nút khi khoá: «cần: Cố Thiết Chùy: quen mặt»
   - Ghi chú điều kiện trong dữ liệu (không hiện trên màn hình): lão Cố cho đinh
   - Câu đáp:
     - **Cố Thiết Chùy:** Đinh đây. Trả tao bằng cái đò còn nổi.
   - Tóm tắt kết quả trong dữ liệu (chỉ hiện nếu không còn câu đáp nào): Còn đường thoát bằng nước.
   - Hậu quả: tăng Sức mạnh, tăng Bền bỉ · hảo cảm Mã Trấn Viễn +15 · cờ `do_sua`
2. **Rình kẻ đục**
   - Dòng phụ trên nút: «đấu người của bang (Luyện Bì) · bạn {đánh giá}»
   - Câu đáp khi thắng:
     - **Dẫn chuyện:** Gã bị bạn đè xuống bùn khai: «Bang chủ muốn không ai qua sông được.»
   - Tóm tắt kết quả trong dữ liệu (chỉ hiện nếu không còn câu đáp nào): Người của bang. Có cớ nói chuyện với chúng.
   - Hậu quả: vào trận với «người của bang» (Luyện Bì); các hậu quả còn lại chỉ áp khi THẮNG · hảo cảm Lý Tam Đao −15, hảo cảm Mã Trấn Viễn +10 · cờ `bang_thu`
   - Khi THUA: **Dẫn chuyện:** Bạn thua. Người ta khiêng bạn về, việc dang dở.

<a id="sk-H12"></a>
### H12 — Sổ nợ ông Tạ
*Nguồn:* thon_lat_cat.json:2204 (thoại, điều kiện) · thon_thanh_ha.json:111 (tên, thẻ, nhãn lựa chọn)
*Điều kiện:* ngày 13–22, mọi buổi trừ Đêm, tại Chợ thôn; người chơi bấm vào (được «Để sau»); còn mặt ở thôn, không bị giam: Ông Tạ.
*Chữ phụ trên nút ❗:* Sổ tạp hoá ghi sư gia trả nợ bằng bạc đúc lạ.

**Mở cảnh**

- **Ông Tạ:** Bạc này đúc lạ. Người mang tới trả không phải người trong chợ.
- **Ông Tạ:** Muốn biết ai thì nhìn trang này. Nét chữ ghi nợ là của người chép sổ nhà lý trưởng.

**Lựa chọn**

1. **Mua lại trang sổ**
   - Điều kiện bấm được: (thân với Ông Tạ từ mức «quen mặt» · có ≥ 8 bạc) HOẶC (có ≥ 15 bạc). Chữ trên nút khi khoá: «cần: Ông Tạ: quen mặt · 8 bạc hoặc 15 bạc»
   - Ghi chú điều kiện trong dữ liệu (không hiện trên màn hình): trả bớt nợ cho thôn
   - Câu đáp:
     - **Ông Tạ:** Trang đây. Dầu nhà ta nếu cần, cứ lấy trước.
   - Tóm tắt kết quả trong dữ liệu (chỉ hiện nếu không còn câu đáp nào): Có bằng chứng thứ hai; ông Tạ góp dầu.
   - Hậu quả: −15 bạc · hảo cảm Ông Tạ +20 · manh mối mới (hiện ở bảng Bản thân): «Bạc đúc lạ trong sổ ông Tạ do người chép sổ nhà lý trưởng mang trả.» · cờ `g_bac`, `manh_thu`, `dau_lua` → Ông Tạ góp sức đêm công
2. **Xé trộm**
   - Câu đáp:
     - **Dẫn chuyện:** Trang giấy nằm trong ngực áo. Chiều hôm ấy ông Tạ đếm lại sổ hai lần.
   - Tóm tắt kết quả trong dữ liệu (chỉ hiện nếu không còn câu đáp nào): Có bằng chứng; ông Tạ nghi bạn.
   - Hậu quả: hảo cảm Ông Tạ −25 · manh mối mới (hiện ở bảng Bản thân): «Bạc đúc lạ trong sổ ông Tạ do người chép sổ nhà lý trưởng mang trả.» · cờ `g_bac`, `manh_thu`

<a id="sk-H2"></a>
### H2 — Món nợ tới hạn
*Nguồn:* thon_lat_cat.json:1961 (thoại, điều kiện) · thon_thanh_ha.json:83 (tên, thẻ, nhãn lựa chọn)
*Điều kiện:* tự ập đến ngày 14, buổi Tối (hoặc ngay sau đó), tại Lò rèn lão Cố; không hoãn được; có cờ `co_no_bang` (H1 «Từ chối»; H1 bị bỏ lỡ); còn mặt ở thôn, không bị giam: Lý Tam Đao, Cố Thiết Chùy.
*Chữ phụ trên nút ❗ (kiểu này không có nút, người chơi không thấy):* Lý Tam Đao đạp cửa lò rèn, đòi bắt người gán nợ. Nhà bạn ngay bên cạnh.

**Mở cảnh**

- **Dẫn chuyện:** Rầm. Cửa lò rèn bị đạp. Tiếng bà Cố khóc.
- **Lý Tam Đao:** Vay tám chục, trả đâu? Không có thì con bé về hầu rượu cho bang.
- **Cố Thiết Chùy:** Còn hai ngày... mày nói còn hai ngày...

**Lựa chọn**

1. **Đứng chắn**
   - Ghi chú điều kiện trong dữ liệu (không hiện trên màn hình): chịu được đòn của hắn
   - Dòng phụ trên nút: «đấu Lý Tam Đao (Luyện Nhục) · bạn {đánh giá}»
   - Câu đáp khi thắng:
     - **Lý Tam Đao:** Nhớ mặt ngươi.
     - **Cố Thiết Chùy:** Nhà tao... còn là nhờ mày.
   - Tóm tắt kết quả trong dữ liệu (chỉ hiện nếu không còn câu đáp nào): Lò còn; bang ghi tên bạn.
   - Hậu quả: vào trận với «Lý Tam Đao» (Luyện Nhục); các hậu quả còn lại chỉ áp khi THẮNG · hảo cảm Cố Thiết Chùy +30, hảo cảm Lý Tam Đao −30, hảo cảm Giang Bát −25 · Cố Thiết Chùy nợ bạn một ân · cờ `on_co`, `bang_thu`
   - Khi THUA:
     - **Dẫn chuyện:** Bạn gục trước cửa lò. Bễ bị chém rách, lão Cố gãy tay phải.
   - Hậu quả khi thua: Cố Thiết Chùy bị thương nặng · cờ `lo_vo`, `bang_thu`
2. **Trả thay**
   - Điều kiện bấm được: có ≥ 80 bạc. Chữ trên nút khi khoá: «cần: 80 bạc»
   - Ghi chú điều kiện trong dữ liệu (không hiện trên màn hình): bạc
   - Câu đáp:
     - **Lý Tam Đao:** Thằng này có của à.
   - Tóm tắt kết quả trong dữ liệu (chỉ hiện nếu không còn câu đáp nào): Lò còn, bạn nghèo đi.
   - Hậu quả: −80 bạc · hảo cảm Cố Thiết Chùy +30 · Cố Thiết Chùy nợ bạn một ân · cờ `on_co`
3. **Đóng cửa**
   - Câu đáp:
     - **Dẫn chuyện:** Bạn cài then. Sáng ra lò nguội, bễ rách, lão Cố ngồi giữa đống than nhìn bàn tay gãy.
   - Tóm tắt kết quả trong dữ liệu (chỉ hiện nếu không còn câu đáp nào): Lò bị phá, lão Cố bỏ rèn.
   - Hậu quả: hảo cảm Cố Thiết Chùy −30 · Cố Thiết Chùy bị thương nặng · cờ `lo_vo`

<a id="sk-N8"></a>
### N8 — Sập mỏ
*Nguồn:* thon_lat_cat.json:2129 (thoại, điều kiện) · thon_thanh_ha.json:130 (tên, thẻ, nhãn lựa chọn)
*Điều kiện:* ngày 14–16, mọi buổi trừ Đêm, tại Mỏ cũ Hồng Sơn; người chơi bấm vào (được «Để sau»); còn mặt ở thôn, không bị giam: Lôi Tiểu Hổ.
*Chữ phụ trên nút ❗:* Trần mỏ sập, Tiểu Hổ đi đào quặng chui bị kẹt.

**Mở cảnh**

- **Dẫn chuyện:** Tiếng đá đổ từ phía mỏ cũ. Rồi tiếng người kêu, nghẹt.
- **Lôi Tiểu Hổ:** ...ở dưới này... đừng gọi cha ta...

**Lựa chọn**

1. **Bới đá cứu**
   - Điều kiện bấm được: Sức mạnh ≥ 0.98 × ngưỡng cảnh giới. Chữ trên nút khi khoá: «cần: Sức mạnh {số}»
   - Ghi chú điều kiện trong dữ liệu (không hiện trên màn hình): Sức mạnh; có thể bị thương
   - Câu đáp:
     - **Dẫn chuyện:** Móng tay bật máu. Hòn đá cuối nhấc lên, Tiểu Hổ thở hắt ra.
     - **Lôi Chấn Sơn:** Ta nợ ngươi một mạng.
   - Tóm tắt kết quả trong dữ liệu (chỉ hiện nếu không còn câu đáp nào): Cả hai nhà mang ơn.
   - Hậu quả: hao khí huyết · tăng Sức mạnh · hảo cảm Lôi Tiểu Hổ +30, hảo cảm Lôi Chấn Sơn +20 · Lôi Tiểu Hổ nợ bạn một ân, Lôi Chấn Sơn nợ bạn một ân · cờ `ho_than`, `loi_khoi` → Lôi Chấn Sơn góp sức đêm công
2. **Chạy về gọi người**
   - Câu đáp:
     - **Dẫn chuyện:** Người đến đủ thì đã gần tối. Nó sống, nhưng chân phải còn lâu mới đứng tấn được.
   - Tóm tắt kết quả trong dữ liệu (chỉ hiện nếu không còn câu đáp nào): Nó sống nhưng què một thời gian.
   - Hậu quả: hảo cảm Lôi Chấn Sơn +5 · Lôi Tiểu Hổ bị thương nặng · cờ `ho_que` → đêm công hở: «Tiểu Hổ còn tập tễnh»

**Nếu bỏ lỡ quá hạn** (sổ sáng): Tiểu Hổ kẹt dưới mỏ cả buổi mới có người nghe thấy. Chân nó què một thời gian.
- Hậu quả: Lôi Tiểu Hổ bị thương nặng · cờ `ho_que` → đêm công hở: «Tiểu Hổ còn tập tễnh»

<a id="sk-T2"></a>
### T2 — Khách trọ không ghi sổ
*Nguồn:* thon_lat_cat.json:2271 (thoại, điều kiện) · thon_thanh_ha.json:121 (tên, thẻ, nhãn lựa chọn)
*Điều kiện:* ngày 14–18, buổi Tối, tại Quán rượu Túy Tiên; người chơi bấm vào (được «Để sau»); còn mặt ở thôn, không bị giam: Lưu Bát.
*Chữ phụ trên nút ❗:* Trong quán cơm có hai gã ăn xong không trả tiền, Lưu Bát lại cười.

**Mở cảnh**

- **Dẫn chuyện:** Hai gã lạ ăn thịt, uống rượu, đứng dậy không trả. Lưu Bát còn rót thêm.
- **Lưu Bát:** Khách quen, khách quen...

**Lựa chọn**

1. **Trả giúp một bữa rượu để ngồi cạnh**
   - Điều kiện bấm được: có ≥ 8 bạc. Chữ trên nút khi khoá: «cần: 8 bạc»
   - Ghi chú điều kiện trong dữ liệu (không hiện trên màn hình): bạc
   - Câu đáp:
     - **Dẫn chuyện:** Bạn ngồi bàn bên đến cạn đèn. Giữa tiếng nhai, một chữ lọt ra: «...đêm chúng xuống.»
   - Tóm tắt kết quả trong dữ liệu (chỉ hiện nếu không còn câu đáp nào): Nghe được một chữ: đêm.
   - Hậu quả: −8 bạc · cờ `tro_la` → Lưu Bát góp sức đêm công
2. **Báo Ngô Cẩu**
   - Câu đáp:
     - **Dẫn chuyện:** Ngô Cẩu vào quán, cười, ngồi luôn xuống bàn hai gã. Một gã quay ra nhìn bạn.
   - Tóm tắt kết quả trong dữ liệu (chỉ hiện nếu không còn câu đáp nào): Ngô Cẩu cười, đi vào trong uống cùng.
   - Hậu quả: hảo cảm Ngô Cẩu +3 · cờ `cau_nghi`
3. **Bắt Lưu Bát nói**
   - Ghi chú điều kiện trong dữ liệu (không hiện trên màn hình): thắng hắn hoặc đã quen
   - Dòng phụ trên nút: «đấu Lưu Bát (Luyện Bì) · bạn {đánh giá}»
   - Câu đáp khi thắng:
     - **Lưu Bát:** Được, được! Chúng đưa bạc, bảo đừng ghi tên. Từ nay ta ghi, ghi cho ngươi!
   - Tóm tắt kết quả trong dữ liệu (chỉ hiện nếu không còn câu đáp nào): Hắn chịu giữ sổ cho bạn.
   - Hậu quả: vào trận với «Lưu Bát» (Luyện Bì); các hậu quả còn lại chỉ áp khi THẮNG · hảo cảm Lưu Bát −15 · cờ `tro_la` → Lưu Bát góp sức đêm công, `com_thu`
   - Khi THUA: **Dẫn chuyện:** Bạn thua. Người ta khiêng bạn về, việc dang dở.

<a id="sk-SG2"></a>
### SG2 — Người gõ cửa đêm
*Nguồn:* thon_lat_cat.json:4308 (thoại, điều kiện) · thon_thanh_ha.json:71 (tên, thẻ, nhãn lựa chọn)
*Điều kiện:* tự ập đến ngày 14, buổi Đêm (hoặc ngay sau đó), tại Nhà mình (cạnh lò rèn); không hoãn được; còn mặt ở thôn, không bị giam: Tiền Bất Nhị.
*Chữ phụ trên nút ❗ (kiểu này không có nút, người chơi không thấy):* Sư gia run sợ đưa trang sổ buộc tội lý trưởng.

**Mở cảnh**

- **Dẫn chuyện:** Có tiếng gõ cửa rất khẽ. Sư gia đứng ngoài, áo khoác trùm kín đầu, tay giữ chặt một trang giấy. _[chỉ hiện khi CHƯA có cờ `sg_hua` (SGC3 «Nhận phần, làm theo ông») và CHƯA có cờ `sg_lat` (SGC3 «Đưa bản sao sổ phụ ra giữa sân») và CHƯA có cờ `sg_tu` (SGC3 «Từ chối thẳng, rời đi»)]_
- **Tiền Bất Nhị:** Ta không dám tìm ai khác. Ngươi xem... khoản lương lệch này, chính tay lý trưởng điểm chỉ. _[chỉ hiện khi CHƯA có cờ `sg_hua` (SGC3 «Nhận phần, làm theo ông») và CHƯA có cờ `sg_lat` (SGC3 «Đưa bản sao sổ phụ ra giữa sân») và CHƯA có cờ `sg_tu` (SGC3 «Từ chối thẳng, rời đi»)]_
- **Tiền Bất Nhị:** Ta ăn cơm nhà ông ấy. Nói ra thì ta chết trước. Người ngoài như ngươi nói, thôn mới tin. _[chỉ hiện khi CHƯA có cờ `sg_hua` (SGC3 «Nhận phần, làm theo ông») và CHƯA có cờ `sg_lat` (SGC3 «Đưa bản sao sổ phụ ra giữa sân») và CHƯA có cờ `sg_tu` (SGC3 «Từ chối thẳng, rời đi»)]_
- **Dẫn chuyện:** Có tiếng gõ cửa rất khẽ. Sư gia đứng ngoài, trong tay trang giấy ông đã hẹn. _[chỉ hiện khi có cờ `sg_hua` (SGC3 «Nhận phần, làm theo ông»)]_
- **Tiền Bất Nhị:** Đúng như ta hẹn. Trang này thật. Ngươi cầm nó nói với lý trưởng, chớ nhắc tên ta. _[chỉ hiện khi có cờ `sg_hua` (SGC3 «Nhận phần, làm theo ông»)]_
- **Dẫn chuyện:** Trang giấy nằm lại trên bậc cửa, không ai đứng cạnh. Trong bóng tối có kẻ muốn bạn nhặt nó. _[chỉ hiện khi CHƯA có cờ `sg_hua` (SGC3 «Nhận phần, làm theo ông») và có cờ `sg_lat` (SGC3 «Đưa bản sao sổ phụ ra giữa sân»)]_
- **Dẫn chuyện:** Trang giấy nằm lại trên bậc cửa, không ai đứng cạnh. Trong bóng tối có kẻ muốn bạn nhặt nó. _[chỉ hiện khi CHƯA có cờ `sg_hua` (SGC3 «Nhận phần, làm theo ông») và CHƯA có cờ `sg_lat` (SGC3 «Đưa bản sao sổ phụ ra giữa sân») và có cờ `sg_tu` (SGC3 «Từ chối thẳng, rời đi»)]_

**Lựa chọn**

1. **Nhận trang sổ và bạc**
   - Câu đáp:
     - **Tiền Bất Nhị:** Cầm chút bạc phòng thân. Đừng để ai biết ta đã tới.
   - Tóm tắt kết quả trong dữ liệu (chỉ hiện nếu không còn câu đáp nào): Có bằng cớ buộc tội.
   - Hậu quả: +15 bạc · hảo cảm Tiền Bất Nhị +10 · cờ `bt_so`
2. **Bảo để nghĩ đã**
   - Câu đáp:
     - **Tiền Bất Nhị:** Được, ngươi nghĩ cho kỹ. Trang này ta để lại.
     - **Dẫn chuyện:** Trang giấy nằm trên bàn. Dấu điểm chỉ đỏ còn rõ.
   - Tóm tắt kết quả trong dữ liệu (chỉ hiện nếu không còn câu đáp nào): Trang sổ vẫn để lại.
   - Hậu quả: cờ `bt_so`

<a id="sk-N9"></a>
### N9 — Chặn đường đoàn tiêu
*Nguồn:* thon_lat_cat.json:2338 (thoại, điều kiện) · thon_thanh_ha.json:131 (tên, thẻ, nhãn lựa chọn)
*Điều kiện:* ngày 15–18, mọi buổi trừ Đêm, tại Đường lên Trấn; người chơi bấm vào (được «Để sau»); còn mặt ở thôn, không bị giam: Mã Trấn Viễn.
*Chữ phụ trên nút ❗:* Đoàn tiêu bị vây ở khúc quanh.

**Mở cảnh**

- **Dẫn chuyện:** Ngựa hí dưới khúc quanh. Đoàn tiêu bị vây, cờ đã đổ.
- **Mã Trấn Viễn:** Giữ xe! Giữ lấy người!

**Lựa chọn**

1. **Xông vào**
   - Ghi chú điều kiện trong dữ liệu (không hiện trên màn hình): đông địch; dễ thương
   - Dòng phụ trên nút: «đấu lâu la chặn đường (Luyện Nhục) · bạn {đánh giá}»
   - Câu đáp khi thắng:
     - **Mã Trấn Viễn:** Cái mạng này ta nợ ngươi. Lên Trấn ta quay lại, nghe chưa.
   - Tóm tắt kết quả trong dữ liệu (chỉ hiện nếu không còn câu đáp nào): Mã Trấn Viễn nợ mạng.
   - Hậu quả: vào trận với «lâu la chặn đường» (Luyện Nhục); các hậu quả còn lại chỉ áp khi THẮNG · hảo cảm Mã Trấn Viễn +30, hảo cảm Cô Lan +10 · Mã Trấn Viễn nợ bạn một ân · cờ `tieu_hen`, `trai_thu`
   - Khi THUA: **Dẫn chuyện:** Bạn thua. Người ta khiêng bạn về, việc dang dở.
2. **Chạy về báo**
   - Câu đáp:
     - **Dẫn chuyện:** Hương dũng ra tới nơi thì xe hàng đã mất. Đoàn tiêu còn đủ người, không còn mặt mũi.
   - Tóm tắt kết quả trong dữ liệu (chỉ hiện nếu không còn câu đáp nào): Đoàn mất hàng, còn người.
   - Hậu quả: hảo cảm Mã Trấn Viễn −5 · cờ `tieu_thiet`

**Nếu bỏ lỡ quá hạn** (sổ sáng): Đoàn tiêu bị cướp dưới khúc quanh trong khi cả thôn còn chưa hay.
- Hậu quả: cờ `tieu_thiet`

<a id="gd3"></a>
## 5.3. Giai đoạn «Rạn» (mở từ ngày 18–26)

<a id="sk-H11"></a>
### H11 — Kho gạo ở gò
*Nguồn:* thon_lat_cat.json:3495 (thoại, điều kiện) · thon_thanh_ha.json:110 (tên, thẻ, nhãn lựa chọn)
*Điều kiện:* ngày 18–25, mọi buổi trừ Đêm, tại Gò mả; người chơi bấm vào (được «Để sau»); còn mặt ở thôn, không bị giam: Thằng Chuột.
*Chữ phụ trên nút ❗:* Thằng Chuột chỉ một ngôi mộ mới không có người nằm: toàn gạo.

**Mở cảnh**

- **Thằng Chuột:** Cái mả kia mới đắp mà không ai chết. Em chọc que, toàn gạo!

**Lựa chọn**

1. **Ép Mạc Phú bán đúng giá**
   - Câu đáp:
     - **Mạc Phú:** Bán! Bán đúng giá! Đừng để ai biết chỗ này.
   - Tóm tắt kết quả trong dữ liệu (chỉ hiện nếu không còn câu đáp nào): Thôn đủ ăn; Phú oán.
   - Hậu quả: −12 bạc · +4 đấu gạo · hảo cảm Mạc Phú −25, hảo cảm Thằng Chuột +8 · cờ `gao_mo` → Mạc Phú góp sức đêm công
2. **Lấy trộm**
   - Điều kiện bấm được: Thân pháp ≥ 1 × ngưỡng cảnh giới. Chữ trên nút khi khoá: «cần: Thân pháp {số}»
   - Ghi chú điều kiện trong dữ liệu (không hiện trên màn hình): Thân pháp
   - Câu đáp:
     - **Dẫn chuyện:** Bạn vác về được tám đấu trước khi nghe tiếng ho sau gò.
   - Tóm tắt kết quả trong dữ liệu (chỉ hiện nếu không còn câu đáp nào): Bạn giàu; có người thấy.
   - Hậu quả: +8 đấu gạo · hảo cảm Mạc Phú −20 · cờ `trom_gao` → đêm công hở: «thôn thiếu ăn, lòng người rệu»
3. **Canh xem ai tới lấy**
   - Điều kiện bấm được: Cảm giác ≥ 0.9 × ngưỡng cảnh giới. Chữ trên nút khi khoá: «cần: Cảm giác {số}»
   - Câu đáp:
     - **Dẫn chuyện:** Người tới xúc gạo đi đôi giày vải của trại. Hắn gọi tên quân sư.
   - Tóm tắt kết quả trong dữ liệu (chỉ hiện nếu không còn câu đáp nào): Người tới là người của quân sư.
   - Hậu quả: tăng Cảm giác · cờ `bat_gap`, `gao_mo` → Mạc Phú góp sức đêm công

<a id="sk-H6"></a>
### H6 — Thầy thổ huyết
*Nguồn:* thon_lat_cat.json:3015 (thoại, điều kiện) · thon_thanh_ha.json:87 (tên, thẻ, nhãn lựa chọn)
*Điều kiện:* ngày 20–23, mọi buổi trừ Đêm, tại Võ đường họ Lôi; người chơi bấm vào (được «Để sau»); còn mặt ở thôn, không bị giam: Lôi Chấn Sơn.
*Chữ phụ trên nút ❗:* Đang dạy, Lôi Chấn Sơn phun máu. Ông cấm bạn nói ra.

**Mở cảnh**

- **Dẫn chuyện:** Đang dạy, Lôi Chấn Sơn ho một tiếng. Máu loang trên gạch.
- **Lôi Chấn Sơn:** Không được nói với ai. Nhất là thằng Hổ.

**Lựa chọn**

1. **Đưa thầy lang tới**
   - Điều kiện bấm được: thân với Bạch Hồi Xuân từ mức «quen mặt». Chữ trên nút khi khoá: «cần: Bạch Hồi Xuân: quen mặt»
   - Ghi chú điều kiện trong dữ liệu (không hiện trên màn hình): thân với Bạch Hồi Xuân
   - Câu đáp:
     - **Bạch Hồi Xuân:** Nội thương cũ. Kịp, nhưng ba hôm không được vận khí.
   - Tóm tắt kết quả trong dữ liệu (chỉ hiện nếu không còn câu đáp nào): Nội thương được kìm.
   - Hậu quả: hảo cảm Lôi Chấn Sơn +15 · cờ `loi_lanh`
2. **Giữ kín, thay thầy dạy**
   - Điều kiện bấm được: cảnh giới ≥ Luyện Nhục. Chữ trên nút khi khoá: «cần: Luyện Nhục»
   - Ghi chú điều kiện trong dữ liệu (không hiện trên màn hình): đạt Luyện Nhục
   - Câu đáp:
     - **Lôi Chấn Sơn:** Dạy cho thẳng lưng. Ta nghe ở trong.
   - Tóm tắt kết quả trong dữ liệu (chỉ hiện nếu không còn câu đáp nào): Đệ tử nhìn bạn khác đi.
   - Hậu quả: tăng Tinh thần, tăng Thể chất · hảo cảm Lôi Chấn Sơn +25 · Lôi Chấn Sơn nợ bạn một ân · cờ `loi_biet`

<a id="sk-H9"></a>
### H9 — Người bệnh trong buồng
*Nguồn:* thon_lat_cat.json:3128 (thoại, điều kiện) · thon_thanh_ha.json:90 (tên, thẻ, nhãn lựa chọn)
*Điều kiện:* ngày 20–23, buổi Đêm, tại Nhà thuốc Bạch; người chơi bấm vào (được «Để sau»); còn mặt ở thôn, không bị giam: Bạch Hồi Xuân.
*Chữ phụ trên nút ❗:* Đêm khuya, thầy lang giấu một gã bị thương mang dấu trại.

**Mở cảnh**

- **Dẫn chuyện:** Khuya, đèn buồng trong nhà thuốc còn sáng. Trên chõng là một gã đeo dây vải của trại.
- **Bạch Hồi Xuân:** Ta chữa người, không chữa phe.

**Lựa chọn**

1. **Giữ kín**
   - Câu đáp:
     - **Bạch Hồi Xuân:** Đa tạ.
   - Tóm tắt kết quả trong dữ liệu (chỉ hiện nếu không còn câu đáp nào): Quan Nhị biết ai đã cứu người của hắn.
   - Hậu quả: hảo cảm Bạch Hồi Xuân +15, hảo cảm Quan Nhị +20 · cờ `nhi_biet`, `tha_lau_la`
2. **Báo đội tuần**
   - Câu đáp:
     - **Tần Thiết Hổ:** Có cái miệng này là đủ.
     - **Bạch Hồi Xuân:** ...Từ nay thuốc nhà ta tính đủ giá.
   - Tóm tắt kết quả trong dữ liệu (chỉ hiện nếu không còn câu đáp nào): Có lời khai; thầy lang lạnh nhạt.
   - Hậu quả: hảo cảm Tần Thiết Hổ +15, hảo cảm Bạch Hồi Xuân −20 · cờ `ho_biet`, `bat_gap`
3. **Hỏi gã đường lên trại**
   - Điều kiện bấm được: có ≥ 8 bạc. Chữ trên nút khi khoá: «cần: 8 bạc»
   - Ghi chú điều kiện trong dữ liệu (không hiện trên màn hình): đưa thuốc
   - Câu đáp:
     - **Dẫn chuyện:** Gã uống thuốc, nói giờ đổi gác bằng giọng thều thào.
   - Tóm tắt kết quả trong dữ liệu (chỉ hiện nếu không còn câu đáp nào): Gã chỉ giờ đổi gác.
   - Hậu quả: −8 bạc · hảo cảm Quan Nhị +10 · cờ `tha_lau_la`, `gio_gac`

<a id="sk-H15"></a>
### H15 — Lời thề chín ngón
*Nguồn:* thon_lat_cat.json:3647 (thoại, điều kiện) · thon_thanh_ha.json:114 (tên, thẻ, nhãn lựa chọn)
*Điều kiện:* ngày 20–26, mọi buổi trừ Đêm, tại Miếu Thổ Địa; người chơi bấm vào (được «Để sau»); có cờ `cai_de_y` (H14 «Trả cơm cho nó»; H14 «Đánh Lưu Bát»); còn mặt ở thôn, không bị giam: Cửu Chỉ Cái, Lý Tam Đao.
*Chữ phụ trên nút ❗:* Bang đến miếu đuổi ăn mày. Lão cái không đánh trả, nhìn xem bạn làm gì.

**Mở cảnh**

- **Lý Tam Đao:** Miếu này bang thu. Cút hết!
- **Dẫn chuyện:** Lão ăn mày chín ngón không đỡ, không né. Lão nhìn bạn.

**Lựa chọn**

1. **Đỡ đòn thay lũ trẻ**
   - Điều kiện bấm được: Thể chất ≥ 0.9 × ngưỡng cảnh giới. Chữ trên nút khi khoá: «cần: Thể chất {số}»
   - Ghi chú điều kiện trong dữ liệu (không hiện trên màn hình): Thể chất; chịu thương
   - Câu đáp:
     - **Cửu Chỉ Cái:** Được. Xem cho kĩ, ta chỉ đánh một lần. Đêm họ xuống, ta trả ngươi một tay.
   - Tóm tắt kết quả trong dữ liệu (chỉ hiện nếu không còn câu đáp nào): Lão truyền một thức và hứa một lần ra tay.
   - Hậu quả: hao khí huyết · hảo cảm Cửu Chỉ Cái +30, hảo cảm Thằng Chuột +20, hảo cảm Lý Tam Đao −20 · học võ kĩ «Hồng Quyền» · cờ `cai_ra_tay` → Cửu Chỉ Cái góp sức đêm công, `truyen_quyen`
2. **Gọi đội tuần**
   - Điều kiện bấm được: thân với Tần Thiết Hổ từ mức «quen mặt». Chữ trên nút khi khoá: «cần: Tần Thiết Hổ: quen mặt»
   - Ghi chú điều kiện trong dữ liệu (không hiện trên màn hình): Tần Thiết Hổ nể bạn
   - Câu đáp:
     - **Tần Thiết Hổ:** Giải tán! Đất miếu là đất thôn.
   - Tóm tắt kết quả trong dữ liệu (chỉ hiện nếu không còn câu đáp nào): Giải được, không được truyền.
   - Hậu quả: hảo cảm Tần Thiết Hổ +5, hảo cảm Cửu Chỉ Cái +5 · cờ `ho_biet`

<a id="sk-N4"></a>
### N4 — Hàng lạ ban đêm
*Nguồn:* thon_lat_cat.json:3963 (thoại, điều kiện) · thon_thanh_ha.json:126 (tên, thẻ, nhãn lựa chọn)
*Điều kiện:* ngày 20–26, buổi Đêm, tại Bến sông; người chơi bấm vào (được «Để sau»); còn mặt ở thôn, không bị giam: Bà Sáu.
*Chữ phụ trên nút ❗:* Bà Sáu chất rượu lên thuyền lúc trăng lặn.

**Mở cảnh**

- **Bà Sáu:** Khẽ thôi... chuyến này đi rồi mới có cơm.
- **Dẫn chuyện:** Trên thuyền, hũ rượu dán giấy đỏ xếp ba hàng.

**Lựa chọn**

1. **Hỏi thẳng**
   - Điều kiện bấm được: có ≥ 15 bạc. Chữ trên nút khi khoá: «cần: 15 bạc»
   - Ghi chú điều kiện trong dữ liệu (không hiện trên màn hình): cho bà vay qua cơn túng
   - Câu đáp:
     - **Bà Sáu:** Cháu cho vay thật à... Cần bà bỏ gì vào rượu, cháu cứ nói.
   - Tóm tắt kết quả trong dữ liệu (chỉ hiện nếu không còn câu đáp nào): Bà nhận đưa rượu giúp bạn khi cần.
   - Hậu quả: −15 bạc · hảo cảm Bà Sáu +30 · Bà Sáu nợ bạn một ân · cờ `ruou_hen`, `gio_gac`
2. **Báo đội tuần**
   - Câu đáp:
     - **Tần Thiết Hổ:** Tịch thu.
     - **Bà Sáu:** (không nhìn bạn nữa)
   - Tóm tắt kết quả trong dữ liệu (chỉ hiện nếu không còn câu đáp nào): Bà mất mối, từ đó câm.
   - Hậu quả: hảo cảm Bà Sáu −40, hảo cảm Tần Thiết Hổ +10 · cờ `ho_biet`

<a id="sk-N7"></a>
### N7 — Cửa hầm bị lấp
*Nguồn:* thon_lat_cat.json:4074 (thoại, điều kiện) · thon_thanh_ha.json:129 (tên, thẻ, nhãn lựa chọn)
*Điều kiện:* ngày 20–28, mọi buổi trừ Đêm, tại Mỏ cũ Hồng Sơn; người chơi bấm vào (được «Để sau»); có cờ `ham_mo` (H1 «Ra mỏ cũ đào thay»; N13 «Rủ Hồ Tam cùng nghe»); còn mặt ở thôn, không bị giam: Cô Lan.
*Chữ phụ trên nút ❗:* Sau đá lấp là gian đá có xương người và một cuốn phổ mòn.

**Mở cảnh**

- **Dẫn chuyện:** Sau lớp đá xếp quá thẳng là một gian đá. Có xương người, một túi ngọc, một cuốn phổ mòn gáy.

**Lựa chọn**

1. **Lấy phổ**
   - Điều kiện bấm được: Cảm giác ≥ 0.9 × ngưỡng cảnh giới, Tinh thần ≥ 0.85 × ngưỡng cảnh giới. Chữ trên nút khi khoá: «cần: Cảm giác {số}, Tinh thần {số}»
   - Ghi chú điều kiện trong dữ liệu (không hiện trên màn hình): Cảm giác, Tinh thần
   - Câu đáp:
     - **Dẫn chuyện:** Chữ như giun bò. Đọc tới trang năm thì tim đập loạn, nhưng tay đã tự nhớ đường thương.
   - Tóm tắt kết quả trong dữ liệu (chỉ hiện nếu không còn câu đáp nào): Võ kĩ lạ, hại thân nếu luyện vội.
   - Hậu quả: hao khí huyết · học võ kĩ «Tam Tiêm Thương» · cờ `pho_la`
2. **Đem ngọc cho cô Lan xem**
   - Câu đáp:
     - **Cô Lan:** (ôm túi ngọc rất lâu) Của mẹ ta.
   - Tóm tắt kết quả trong dữ liệu (chỉ hiện nếu không còn câu đáp nào): Ngọc của mẹ cô; cô mang ơn.
   - Hậu quả: hảo cảm Cô Lan +35 · Cô Lan nợ bạn một ân · cờ `ngoc_lan` → Cô Lan góp sức đêm công

<a id="sk-H13"></a>
### H13 — Hàng thịt chỉ điểm
*Nguồn:* thon_lat_cat.json:3566 (thoại, điều kiện) · thon_thanh_ha.json:112 (tên, thẻ, nhãn lựa chọn)
*Điều kiện:* ngày 21–25, mọi buổi trừ Đêm, tại Chợ thôn; người chơi bấm vào (được «Để sau»); còn mặt ở thôn, không bị giam: Cô Lan.
*Chữ phụ trên nút ❗:* Đêm trước khi tiệm ngọc bị cướp, Trương Đồ đứng nhìn rất lâu.

**Mở cảnh**

- **Dẫn chuyện:** Trương Đồ đứng trước tiệm ngọc, lau dao lâu quá mức cần lau.
- **Cô Lan:** Hắn nhìn gì thế?

**Lựa chọn**

1. **Báo cô Lan trước**
   - Điều kiện bấm được: Cảm giác ≥ 0.9 × ngưỡng cảnh giới. Chữ trên nút khi khoá: «cần: Cảm giác {số}»
   - Ghi chú điều kiện trong dữ liệu (không hiện trên màn hình): Cảm giác đủ để nhận ra
   - Câu đáp:
     - **Cô Lan:** Của này của mẹ ta. Ngươi giữ hộ ta một lời: ta không quên.
   - Tóm tắt kết quả trong dữ liệu (chỉ hiện nếu không còn câu đáp nào): Cô giữ được của, mang ơn.
   - Hậu quả: hảo cảm Cô Lan +35 · Cô Lan nợ bạn một ân · cờ `ngoc_lan` → Cô Lan góp sức đêm công
2. **Bắt quả tang Trương Đồ**
   - Ghi chú điều kiện trong dữ liệu (không hiện trên màn hình): thắng hắn
   - Dòng phụ trên nút: «đấu Trương Đồ (Luyện Nhục) · bạn {đánh giá}»
   - Câu đáp khi thắng:
     - **Trương Đồ:** Thua rồi! Muốn tôi làm gì?
     - **Dẫn chuyện:** Từ nay ngõ chợ là việc của hắn.
   - Tóm tắt kết quả trong dữ liệu (chỉ hiện nếu không còn câu đáp nào): Hắn phải chọn: chuộc lỗi bằng cách giữ ngõ chợ.
   - Hậu quả: vào trận với «Trương Đồ» (Luyện Nhục); các hậu quả còn lại chỉ áp khi THẮNG · hảo cảm Trương Đồ −25, hảo cảm Cô Lan +20 · cờ `do_phuc` → Trương Đồ góp sức đêm công
   - Khi THUA: **Dẫn chuyện:** Bạn thua. Người ta khiêng bạn về, việc dang dở.
3. **Lờ đi**
   - Câu đáp:
     - **Dẫn chuyện:** Sáng sau tiệm ngọc cửa toang, cô Lan ngồi giữa mảnh vỡ.
   - Tóm tắt kết quả trong dữ liệu (chỉ hiện nếu không còn câu đáp nào): Tiệm ngọc mất, cô Lan tính bỏ thôn.
   - Hậu quả: hảo cảm Cô Lan −15 · cờ `lan_mat`

<a id="sk-N6"></a>
### N6 — Cây sâm và đứa con
*Nguồn:* thon_lat_cat.json:4024 (thoại, điều kiện) · thon_thanh_ha.json:128 (tên, thẻ, nhãn lựa chọn)
*Điều kiện:* ngày 21–27, mọi buổi trừ Đêm, tại Rừng Thanh Phong; người chơi bấm vào (được «Để sau»); có cờ `phuong_than` (N5 «Hộ tống Lão Phương»); còn mặt ở thôn, không bị giam: Lão Phương.
*Chữ phụ trên nút ❗:* Lão Phương quỳ xuống: con lão làm lâu la, muốn trốn về.

**Mở cảnh**

- **Lão Phương:** (quỳ xuống) Con ta... nó làm lâu la trên đó. Nó muốn về.

**Lựa chọn**

1. **Hẹn đón ở khe đá**
   - Ghi chú điều kiện trong dữ liệu (không hiện trên màn hình): đánh được toán đuổi
   - Dòng phụ trên nút: «đấu toán đuổi theo (Luyện Nhục) · bạn {đánh giá}»
   - Câu đáp khi thắng:
     - **Lão Phương:** Con ơi! ... Từ nay lối nào lên trại, hai cha con ta thuộc cả.
   - Tóm tắt kết quả trong dữ liệu (chỉ hiện nếu không còn câu đáp nào): Cha con đoàn tụ; có người thạo trại.
   - Hậu quả: vào trận với «toán đuổi theo» (Luyện Nhục); các hậu quả còn lại chỉ áp khi THẮNG · hảo cảm Lão Phương +35 · Lão Phương nợ bạn một ân · cờ `duong_tat` → Lão Phương góp sức đêm công, `gio_gac`
   - Khi THUA: **Dẫn chuyện:** Bạn thua. Người ta khiêng bạn về, việc dang dở.
2. **Từ chối**
   - Câu đáp:
     - **Lão Phương:** ...Ta già rồi, chân đau, đường ta quên cả.
   - Tóm tắt kết quả trong dữ liệu (chỉ hiện nếu không còn câu đáp nào): Lão không dẫn đường nữa.
   - Hậu quả: hảo cảm Lão Phương −25 · cờ `phuong_lanh`

<a id="sk-H3"></a>
### H3 — Lửa lò sáng đêm
*Nguồn:* thon_lat_cat.json:2916 (thoại, điều kiện) · thon_thanh_ha.json:84 (tên, thẻ, nhãn lựa chọn)
*Điều kiện:* ngày 22–28, buổi Đêm, tại Lò rèn lão Cố; người chơi bấm vào (được «Để sau»); có cờ `on_co` (H1 «Cho mượn»; H1 «Ra mỏ cũ đào thay»; H2 «Đứng chắn»; …) và CHƯA có cờ `lo_vo` (H2 «Đứng chắn» (thua); H2 «Đóng cửa»; H2 bị bỏ lỡ); còn mặt ở thôn, không bị giam: Cố Thiết Chùy.
*Chữ phụ trên nút ❗:* Lão Cố muốn rèn mũi giáo cho cả thôn, cần người quai búa suốt đêm.

**Mở cảnh**

- **Cố Thiết Chùy:** Sắt còn đủ chục mũi giáo. Thiếu một người quai búa tới sáng.

**Lựa chọn**

1. **Quai búa cùng**
   - Ghi chú điều kiện trong dữ liệu (không hiện trên màn hình): Sức mạnh, Bền bỉ tăng
   - Câu đáp:
     - **Dẫn chuyện:** Chục mũi giáo nằm trên nền đất lúc gà gáy.
   - Tóm tắt kết quả trong dữ liệu (chỉ hiện nếu không còn câu đáp nào): Thôn có giáo.
   - Hậu quả: hao khí huyết · tăng Sức mạnh, tăng Bền bỉ · hảo cảm Cố Thiết Chùy +15 · cờ `lo_do_lua` → Cố Thiết Chùy góp sức đêm công
2. **Hỏi chuyện cũ khi rèn**
   - Điều kiện bấm được: thân với Cố Thiết Chùy từ mức «hảo hữu». Chữ trên nút khi khoá: «cần: Cố Thiết Chùy: hảo hữu»
   - Ghi chú điều kiện trong dữ liệu (không hiện trên màn hình): tri kỷ
   - Câu đáp:
     - **Cố Thiết Chùy:** Tao... từng bỏ ngũ. Có thằng em ở lại đỡ cho tao chạy. Nó tên Hồ Tam.
   - Tóm tắt kết quả trong dữ liệu (chỉ hiện nếu không còn câu đáp nào): Lão kể từng đào ngũ; Hồ Tam là người bị bỏ lại.
   - Hậu quả: cờ `biet_dao_ngu`

<a id="sk-N12"></a>
### N12 — Giá của sự yên ổn
*Nguồn:* thon_lat_cat.json:4162 (thoại, điều kiện) · thon_thanh_ha.json:135 (tên, thẻ, nhãn lựa chọn)
*Điều kiện:* ngày 22–29, buổi Tối, tại Nhà phú hộ Triệu; người chơi bấm vào (được «Để sau»); có cờ `biet_mo` (N11 «Hỏi bà lang»); còn mặt ở thôn, không bị giam: Hồ Tam.
*Chữ phụ trên nút ❗:* Bạn thấy gia nhân nhà Triệu đánh xe lương ra hướng trại.

**Mở cảnh**

- **Dẫn chuyện:** Xe lương nhà Triệu lăn bánh lúc nhá nhem, hướng lên núi.

**Lựa chọn**

1. **Chặn xe, giữ làm chứng**
   - Ghi chú điều kiện trong dữ liệu (không hiện trên màn hình): thắng hoặc thuyết được Hồ Tam
   - Dòng phụ trên nút: «đấu gia đinh áp xe (Luyện Nhục) · bạn {đánh giá}»
   - Câu đáp khi thắng:
     - **Hồ Tam:** ...Tao chỉ đẩy xe. Mày cầm lấy cái giấy này rồi tránh ra.
   - Tóm tắt kết quả trong dữ liệu (chỉ hiện nếu không còn câu đáp nào): Nắm thóp nhà Triệu.
   - Hậu quả: vào trận với «gia đinh áp xe» (Luyện Nhục); các hậu quả còn lại chỉ áp khi THẮNG · hảo cảm Triệu Vạn Kim −30 · cờ `trieu_thop`
   - Khi THUA: **Dẫn chuyện:** Bạn thua. Người ta khiêng bạn về, việc dang dở.
2. **Đòi phần để im**
   - Câu đáp:
     - **Triệu Vạn Kim:** Cầm lấy. Và quên đi.
   - Tóm tắt kết quả trong dữ liệu (chỉ hiện nếu không còn câu đáp nào): Có bạc, mang tiếng nếu lộ.
   - Hậu quả: +45 bạc · hảo cảm Triệu Vạn Kim +10, hảo cảm Hồ Tam −10 · cờ `an_chan`

<a id="sk-H7"></a>
### H7 — Trận khoẻ lại
*Nguồn:* thon_lat_cat.json:3075 (thoại, điều kiện) · thon_thanh_ha.json:88 (tên, thẻ, nhãn lựa chọn)
*Điều kiện:* ngày 25–32, mọi buổi trừ Đêm, tại Võ đường họ Lôi; người chơi bấm vào (được «Để sau»); có cờ `loi_lanh` (H6 «Đưa thầy lang tới»); còn mặt ở thôn, không bị giam: Lôi Chấn Sơn.
*Chữ phụ trên nút ❗:* Thầy khoẻ lại, muốn truyền bộ quyền cuối và hộ pháp cho bạn đột phá.

**Mở cảnh**

- **Lôi Chấn Sơn:** Khí ta thuận rồi. Bộ cuối và phần hộ pháp, ta chỉ truyền một người.

**Lựa chọn**

1. **Đột phá Luyện Cốt**
   - Điều kiện bấm được: cảnh giới ≥ Luyện Nhục · Sức mạnh ≥ 0.92 × ngưỡng cảnh giới, Thể chất ≥ 0.92 × ngưỡng cảnh giới. Chữ trên nút khi khoá: «cần: Luyện Nhục · Sức mạnh {số}, Thể chất {số}»
   - Ghi chú điều kiện trong dữ liệu (không hiện trên màn hình): đủ chỉ số, thang dược
   - Câu đáp:
     - **Lôi Chấn Sơn:** Xương kêu đúng chỗ. Tốt.
   - Tóm tắt kết quả trong dữ liệu (chỉ hiện nếu không còn câu đáp nào): Lên nấc 4.
   - Hậu quả: hảo cảm Lôi Chấn Sơn +15 · lên Luyện Cốt · cờ `luyen_cot`
2. **Nhường cho Tiểu Hổ**
   - Câu đáp:
     - **Lôi Tiểu Hổ:** ...Anh nhường tôi thật à?
   - Tóm tắt kết quả trong dữ liệu (chỉ hiện nếu không còn câu đáp nào): Nó mạnh lên, thầy mang ơn.
   - Hậu quả: hảo cảm Lôi Tiểu Hổ +25, hảo cảm Lôi Chấn Sơn +30 · Lôi Chấn Sơn nợ bạn một ân · cờ `loi_khoi` → Lôi Chấn Sơn góp sức đêm công, `ho_than`

<a id="gd4"></a>
## 5.4. Giai đoạn «Trước bão» (mở từ ngày 27 trở đi)

<a id="sk-H4"></a>
### H4 — Hai người lính cũ
*Nguồn:* thon_lat_cat.json:2964 (thoại, điều kiện) · thon_thanh_ha.json:85 (tên, thẻ, nhãn lựa chọn)
*Điều kiện:* ngày 27–32, mọi buổi trừ Đêm, tại Nhà phú hộ Triệu; người chơi bấm vào (được «Để sau»); có cờ `biet_dao_ngu` (H3 «Hỏi chuyện cũ khi rèn»); còn mặt ở thôn, không bị giam: Hồ Tam, Cố Thiết Chùy.
*Chữ phụ trên nút ❗:* Hồ Tam nhận ra giọng người đã bỏ mình năm xưa.

**Mở cảnh**

- **Hồ Tam:** Cái giọng đó. Mười bảy năm tao nghe nó trong mơ.

**Lựa chọn**

1. **Dàn xếp cho gặp mặt**
   - Điều kiện bấm được: thân với Hồ Tam từ mức «quen mặt». Chữ trên nút khi khoá: «cần: Hồ Tam: quen mặt»
   - Ghi chú điều kiện trong dữ liệu (không hiện trên màn hình): Hồ Tam tin bạn
   - Câu đáp:
     - **Hồ Tam:** ...Giáo hắn rèn à. Đưa tao một cây. Ngõ sau để tao.
   - Tóm tắt kết quả trong dữ liệu (chỉ hiện nếu không còn câu đáp nào): Hận cũ hạ; Hồ Tam xin chủ ra giữ ngõ.
   - Hậu quả: hảo cảm Hồ Tam +20, hảo cảm Cố Thiết Chùy +10 · cờ `ho_tam_giu` → Hồ Tam góp sức đêm công
2. **Giấu đi**
   - Câu đáp:
     - **Dẫn chuyện:** Bạn kéo lão Cố đi lối khác. Hồ Tam đứng nhìn rất lâu.
   - Tóm tắt kết quả trong dữ liệu (chỉ hiện nếu không còn câu đáp nào): Về sau vỡ ra giữa trận, một trong hai bỏ vị trí.
   - Hậu quả: hảo cảm Hồ Tam −8 · cờ `hai_linh_vo` → đêm công hở: «hai người lính cũ bỏ vị trí»

<a id="sk-H16"></a>
### H16 — Phản trong bang
*Nguồn:* thon_lat_cat.json:3711 (thoại, điều kiện) · thon_thanh_ha.json:115 (tên, thẻ, nhãn lựa chọn)
*Điều kiện:* ngày 27–33, mọi buổi trừ Đêm, tại Chợ thôn; người chơi bấm vào (được «Để sau»); có cờ `bang_thu` (H5 «Cùng nó đánh quịt»; H2 «Đứng chắn»; H2 «Đứng chắn» (thua); …); còn mặt ở thôn, không bị giam: Lý Tam Đao, Giang Bát.
*Chữ phụ trên nút ❗:* Bạn biết Lý Tam Đao ăn chặn tiền bang chủ.

**Mở cảnh**

- **Dẫn chuyện:** Bạn biết Lý Tam Đao giữ riêng ba phần tiền thu của bang.

**Lựa chọn**

1. **Tố với Giang Bát**
   - Điều kiện bấm được: có cờ `manh_thu` (C1 «Lục xác trước»; H12 «Mua lại trang sổ»; H12 «Xé trộm»). Chữ trên nút khi khoá: «cần: có bằng chứng»
   - Câu đáp:
     - **Giang Bát:** (bẻ gãy đũa) Nó chết chắc. Đêm họ xuống, bang đứng về phía ngươi.
   - Tóm tắt kết quả trong dữ liệu (chỉ hiện nếu không còn câu đáp nào): Bang xử hắn, nợ bạn một lần.
   - Hậu quả: hảo cảm Giang Bát +30 · Lý Tam Đao không còn ở thôn · cờ `bang_chong` → Giang Bát góp sức đêm công
2. **Nắm thóp hắn**
   - Câu đáp:
     - **Lý Tam Đao:** Mày muốn gì... Được. Cửa bang mở khi mày gõ.
   - Tóm tắt kết quả trong dữ liệu (chỉ hiện nếu không còn câu đáp nào): Hắn mở cửa bang khi bạn cần.
   - Hậu quả: hảo cảm Lý Tam Đao −10 · cờ `dao_phan` → Lý Tam Đao góp sức đêm công

<a id="sk-H17"></a>
### H17 — Cứu viện bị từ chối
*Nguồn:* thon_lat_cat.json:3764 (thoại, điều kiện) · thon_thanh_ha.json:116 (tên, thẻ, nhãn lựa chọn)
*Điều kiện:* ngày 27–32, mọi buổi trừ Đêm, tại Cổng thôn và luỹ tre; người chơi bấm vào (được «Để sau»); có cờ `ho_biet` (C1 «Báo đội tuần»; H9 «Báo đội tuần»; H15 «Gọi đội tuần»; …); còn mặt ở thôn, không bị giam: Ngô Dũng.
*Chữ phụ trên nút ❗:* Ngô Dũng đưa bạn xem thư Trấn từ chối cứu thôn.

**Mở cảnh**

- **Ngô Dũng:** Trấn trả thư: «tự lo lấy».
- **Ngô Cẩu:** (ngáp)

**Lựa chọn**

1. **Đổi người gác cổng đêm**
   - Điều kiện bấm được: thân với Tần Thiết Hổ từ mức «quen mặt». Chữ trên nút khi khoá: «cần: Tần Thiết Hổ: quen mặt»
   - Ghi chú điều kiện trong dữ liệu (không hiện trên màn hình): Tần Thiết Hổ đồng ý
   - Câu đáp:
     - **Tần Thiết Hổ:** Từ đêm nay người của ta gác cổng sau.
   - Tóm tắt kết quả trong dữ liệu (chỉ hiện nếu không còn câu đáp nào): Lỗ hổng bị bịt.
   - Hậu quả: hảo cảm Ngô Cẩu −20 · cờ `cau_doi` → Ngô Cẩu góp sức đêm công
2. **Tự đi xin lần ba**
   - Điều kiện bấm được: có ≥ 20 bạc. Chữ trên nút khi khoá: «cần: 20 bạc»
   - Ghi chú điều kiện trong dữ liệu (không hiện trên màn hình): vắng thôn một đợt
   - Câu đáp:
     - **Dẫn chuyện:** Hai ngày đường. Đoàn tiêu gật đầu. Bạn về tới cổng thì chân phồng rộp.
   - Tóm tắt kết quả trong dữ liệu (chỉ hiện nếu không còn câu đáp nào): Đoàn tiêu hứa về kịp.
   - Hậu quả: −20 bạc · hao khí huyết · tăng Bền bỉ · hảo cảm Ngô Dũng +20 · cờ `tieu_hen`

<a id="sk-H18"></a>
### H18 — Giá của một tin
*Nguồn:* thon_lat_cat.json:3825 (thoại, điều kiện) · thon_thanh_ha.json:118 (tên, thẻ, nhãn lựa chọn)
*Điều kiện:* ngày 28–33, mọi buổi trừ Đêm, tại Quán rượu Túy Tiên; người chơi bấm vào (được «Để sau»); còn mặt ở thôn, không bị giam: Âu Dương Tú.
*Chữ phụ trên nút ❗:* Âu Dương Tú biết trại sẽ đánh hướng nào, và cũng đang nợ ông Tạ một khoản lớn.

**Mở cảnh**

- **Âu Dương Tú:** Chúng đánh ngả nào, ta biết. Ta cũng đang nợ ông Tạ một khoản đến nghẹt thở.

**Lựa chọn**

1. **Mua tin**
   - Điều kiện bấm được: có ≥ 40 bạc · Âu Dương Tú không ghét bạn. Chữ trên nút khi khoá: «cần: 40 bạc · Âu Dương Tú: lạ»
   - Ghi chú điều kiện trong dữ liệu (không hiện trên màn hình): bạc, và Tú chưa bán đứng bạn
   - Câu đáp:
     - **Âu Dương Tú:** Ngả cổng chính là giả. Chúng dồn vào cổng sau.
   - Tóm tắt kết quả trong dữ liệu (chỉ hiện nếu không còn câu đáp nào): Biết hướng đánh.
   - Hậu quả: −40 bạc · cờ `tin_that` → Âu Dương Tú góp sức đêm công
2. **Trả nợ giùm hắn**
   - Điều kiện bấm được: có ≥ 60 bạc. Chữ trên nút khi khoá: «cần: 60 bạc»
   - Ghi chú điều kiện trong dữ liệu (không hiện trên màn hình): bạc
   - Câu đáp:
     - **Âu Dương Tú:** ...Ngươi cứu ta một bàn thua.
     - **Ông Tạ:** Dầu nhà ta, cần cứ lấy.
   - Tóm tắt kết quả trong dữ liệu (chỉ hiện nếu không còn câu đáp nào): Tú nói thật; ông Tạ góp dầu.
   - Hậu quả: −60 bạc · hảo cảm Âu Dương Tú +30, hảo cảm Ông Tạ +20 · cờ `tin_that` → Âu Dương Tú góp sức đêm công, `dau_lua` → Ông Tạ góp sức đêm công
3. **Doạ hắn**
   - Điều kiện bấm được: cảnh giới ≥ Luyện Cốt. Chữ trên nút khi khoá: «cần: Luyện Cốt»
   - Ghi chú điều kiện trong dữ liệu (không hiện trên màn hình): cảnh giới hơn hắn
   - Câu đáp:
     - **Âu Dương Tú:** Cổng chính! Chúng đánh cổng chính!
   - Tóm tắt kết quả trong dữ liệu (chỉ hiện nếu không còn câu đáp nào): Hắn khai bừa; có thể giữ nhầm hướng.
   - Hậu quả: hảo cảm Âu Dương Tú −30 · cờ `tin_sai` → đêm công hở: «giữ nhầm hướng»

<a id="sk-H19"></a>
### H19 — Phó trại một mình
*Nguồn:* thon_lat_cat.json:3895 (thoại, điều kiện) · thon_thanh_ha.json:119 (tên, thẻ, nhãn lựa chọn)
*Điều kiện:* ngày 28–33, buổi Chiều, tại Rừng Thanh Phong; người chơi bấm vào (được «Để sau»); có cờ `tha_lau_la` (N2 «Đánh rồi thả người»; H9 «Giữ kín»; H9 «Hỏi gã đường lên trại»); còn mặt ở thôn, không bị giam: Quan Nhị.
*Chữ phụ trên nút ❗:* Quan Nhị hẹn gặp ở bìa rừng: anh hắn muốn đốt cả thôn, hắn thì không.

**Mở cảnh**

- **Quan Nhị:** Anh ta muốn đốt cả thôn. Ta thì không.

**Lựa chọn**

1. **Hứa chừa đường sống cho anh em hắn**
   - Điều kiện bấm được: (có cờ `nhi_biet` (C5 «Thương lượng với Quan Nhị»; H9 «Giữ kín»)) HOẶC (thân với Quan Nhị từ mức «quen mặt»). Chữ trên nút khi khoá: «cần: Quan Nhị: quen mặt»
   - Ghi chú điều kiện trong dữ liệu (không hiện trên màn hình): Quan Nhị tin lời bạn
   - Câu đáp:
     - **Quan Nhị:** Giữ lời. Nửa anh em ta sẽ đứng ngoài.
   - Tóm tắt kết quả trong dữ liệu (chỉ hiện nếu không còn câu đáp nào): Nửa trại sẽ đứng ngoài.
   - Hậu quả: hảo cảm Quan Nhị +20 · cờ `nhi_quay` → Quan Nhị góp sức đêm công, trại chủ yếu đi
2. **Bẫy bắt hắn**
   - Ghi chú điều kiện trong dữ liệu (không hiện trên màn hình): đánh thắng, hơn khó
   - Dòng phụ trên nút: «đấu Quan Nhị (Luyện Cốt) · bạn {đánh giá}»
   - Câu đáp khi thắng:
     - **Dẫn chuyện:** Quan Nhị nằm trong lưới. Trên núi đêm ấy đốt đuốc sáng rực.
   - Tóm tắt kết quả trong dữ liệu (chỉ hiện nếu không còn câu đáp nào): Trại mất phó, trại chủ đánh sớm.
   - Hậu quả: vào trận với «Quan Nhị» (Luyện Cốt); các hậu quả còn lại chỉ áp khi THẮNG · hảo cảm Tần Thiết Hổ +20 · Quan Nhị không còn ở thôn · cờ `cong_som` → đêm công sớm 4 ngày, đêm công hở: «chúng đến sớm, bẫy chưa xong», `trai_thu`
   - Khi THUA: **Dẫn chuyện:** Bạn thua. Người ta khiêng bạn về, việc dang dở.

<a id="sk-N10"></a>
### N10 — Đoàn tiêu trở lại
*Nguồn:* thon_lat_cat.json:4126 (thoại, điều kiện) · thon_thanh_ha.json:132 (tên, thẻ, nhãn lựa chọn)
*Điều kiện:* ngày 33–34, buổi Đêm, tại Đường lên Trấn; người chơi bấm vào (được «Để sau»); có cờ `tieu_hen` (N9 «Xông vào»; H10 «Nói giúp»; H17 «Tự đi xin lần ba»); còn mặt ở thôn, không bị giam: Mã Trấn Viễn.
*Chữ phụ trên nút ❗:* Giữa đêm có tiếng chuông ngựa phía đường Trấn.

**Mở cảnh**

- **Dẫn chuyện:** Giữa đêm, chuông ngựa leng keng phía đường Trấn.
- **Mã Trấn Viễn:** Còn kịp không?

**Lựa chọn**

1. **Đốt lửa hiệu**
   - Câu đáp:
     - **Dẫn chuyện:** Lửa hiệu bùng trên gò. Tiếng chuông rẽ vòng ra sau núi.
   - Tóm tắt kết quả trong dữ liệu (chỉ hiện nếu không còn câu đáp nào): Đoàn đánh vào sau lưng trại.
   - Hậu quả: hảo cảm Mã Trấn Viễn +10 · cờ `tieu_toi` → Mã Trấn Viễn góp sức đêm công, trại chủ yếu đi

<a id="tai-hoa"></a>

## 6. Tai hoạ tìm đến (Z_*)

Nhãn lựa chọn của tai hoạ nằm trong `tools/he/x16_thon_lat_cat.js` (hàm `tenZ`, `tenBiet`), không nằm trong JSON.

<a id="sk-Z_thu1"></a>
### Z_thu1 — Bang tới thu tiền (đợt 1)
*Nguồn:* thon_lat_cat.json:6289
*Điều kiện:* tự ập đến một ngày ngẫu nhiên trong 7–8, buổi Chiều (hoặc ngay sau đó), tại Nhà mình (cạnh lò rèn); không hoãn được; còn mặt ở thôn, không bị giam: Lý Tam Đao.
*Điềm (sổ sáng, 2 ngày trước; hiện dạng «Điềm: …»):* Sáng nay có người của bang đứng đếm nóc nhà.
*Tên mối nguy trong Sổ thiên cơ / lời báo tin:* Bang Thanh Long định đi thu tiền (người hay báo: Âu Dương Tú)

**Mở cảnh**

- **Lý Tam Đao:** Phí bình an. 25 bạc. Nhà mới không còn cha thì càng cần bình an.

**Lựa chọn**

1. **Nộp tiền**
   - Điều kiện bấm được: có ≥ 25 bạc. Chữ trên nút khi khoá: «cần: 25 bạc»
   - Câu đáp:
     - **Lý Tam Đao:** Biết điều. Lần sau giá khác.
   - Hậu quả: −25 bạc
2. **Chặn cửa đánh**
   - Dòng phụ trên nút: «đấu toán thu tiền (Luyện Bì) · bạn {đánh giá}»
   - Câu đáp khi thắng:
     - **Lý Tam Đao:** (ôm mạn sườn) Mày chờ đấy.
   - Hậu quả: vào trận với «toán thu tiền» (Luyện Bì); các hậu quả còn lại chỉ áp khi THẮNG · +10 bạc · hảo cảm Lý Tam Đao −15
   - Khi THUA:
     - **Dẫn chuyện:** Chúng lột sạch bạc, đá đổ chum gạo.
   - Hậu quả khi thua: mất 100% số bạc · −3 đấu gạo
3. **Chui đường sau**
   - Câu đáp:
     - **Dẫn chuyện:** Bạn chui lỗ sau mà chạy. Về thì chum vỡ, hòm cạy, vai trầy một mảng.
   - Hậu quả: mất 50% số bạc · −2 đấu gạo · hao khí huyết
4. **(Đã biết trước) Gửi của đi, lánh mặt**
   - Điều kiện bấm được: đã biết trước chuyện này (có trong Sổ thiên cơ). Chữ trên nút khi khoá: «cần: phải biết trước»
   - Câu đáp:
     - **Dẫn chuyện:** Bạn đã gửi của sang chỗ khác và đi vắng. Chúng đạp cửa một nhà rỗng.
   - Hậu quả: tăng Cảm giác

<a id="sk-Z_dich"></a>
### Z_dich — Ôn dịch
*Nguồn:* thon_lat_cat.json:6574
*Điều kiện:* tự ập đến một ngày ngẫu nhiên trong 12–13, buổi Sáng (hoặc ngay sau đó), tại Nhà mình (cạnh lò rèn); không hoãn được.
*Điềm (sổ sáng, 2 ngày trước; hiện dạng «Điềm: …»):* Hai nhà đầu ngõ cùng kêu đau họng.
*Tên mối nguy trong Sổ thiên cơ / lời báo tin:* Có dịch đang lan từ hạ lưu lên (người hay báo: Bà lang Hà)

**Mở cảnh**

- **Dẫn chuyện:** Sáng dậy cổ khô như nuốt cát. Ngoài ngõ có nhà đã treo vải trắng.

**Lựa chọn**

1. **Chạy sang nhà thuốc mua thang**
   - Điều kiện bấm được: có ≥ 25 bạc. Chữ trên nút khi khoá: «cần: 25 bạc»
   - Câu đáp:
     - **Bạch Hồi Xuân:** Uống nóng. Muộn chút nữa là khác.
   - Hậu quả: −25 bạc · hao khí huyết
2. **Gắng gượng cho qua**
   - Câu đáp:
     - **Dẫn chuyện:** Bạn nằm bẹp, đắp ba lớp chăn mà vẫn run. Dậy được thì người nhẹ bẫng.
   - Hậu quả: hao khí huyết · tăng Thể chất
3. **(Đã biết trước) Dùng thuốc phòng đã trữ**
   - Điều kiện bấm được: đã biết trước chuyện này (có trong Sổ thiên cơ). Chữ trên nút khi khoá: «cần: phải biết trước»
   - Câu đáp:
     - **Dẫn chuyện:** Thuốc phòng bạn trữ từ trước còn nguyên trong ống tre. Cơn sốt đi qua trong một đêm.
   - Hậu quả: hảo cảm Bà lang Hà +5

<a id="sk-Z_dem1"></a>
### Z_dem1 — Kẻ đột nhập ban đêm
*Nguồn:* thon_lat_cat.json:6639
*Điều kiện:* tự ập đến một ngày ngẫu nhiên trong 15–16, buổi Đêm (hoặc ngay sau đó), tại Nhà mình (cạnh lò rèn); không hoãn được.
*Điềm (sổ sáng, 2 ngày trước; hiện dạng «Điềm: …»):* Đêm qua chó sủa một hồi rồi im bặt rất lạ.
*Tên mối nguy trong Sổ thiên cơ / lời báo tin:* Có kẻ lạ dò nhà người trong thôn ban đêm (người hay báo: Tần Thiết Hổ)

**Mở cảnh**

- **Dẫn chuyện:** Then cửa nhích từng chút. Ngoài hiên có tiếng thở không phải của gió.

**Lựa chọn**

1. **Chồm dậy đánh**
   - Dòng phụ trên nút: «đấu kẻ đột nhập (Luyện Nhục) · bạn {đánh giá}»
   - Câu đáp khi thắng:
     - **Dẫn chuyện:** Bóng đen ngã ra sân, vứt lại một túi bạc vụn.
   - Hậu quả: vào trận với «kẻ đột nhập» (Luyện Nhục); các hậu quả còn lại chỉ áp khi THẮNG · +12 bạc
   - Khi THUA:
     - **Dẫn chuyện:** Bạn tỉnh dậy trong vũng máu của chính mình. Hòm bạc mở toang.
   - Hậu quả khi thua: mất 70% số bạc · −2 đấu gạo
2. **Phá vách bỏ chạy**
   - Câu đáp:
     - **Dẫn chuyện:** Bạn phá vách sau chạy trong đêm, chân trần giẫm gai.
   - Hậu quả: mất 50% số bạc · −2 đấu gạo · hao khí huyết
3. **(Đã biết trước) Giăng bẫy ngồi đợi**
   - Điều kiện bấm được: đã biết trước chuyện này (có trong Sổ thiên cơ). Chữ trên nút khi khoá: «cần: phải biết trước»
   - Dòng phụ trên nút: «đấu kẻ mắc bẫy (Luyện Nhục) · bạn {đánh giá}»
   - Câu đáp khi thắng:
     - **Dẫn chuyện:** Dây bẫy giật đúng lúc. Hắn treo lủng lẳng, bạn chỉ việc gõ.
   - Hậu quả: vào trận với «kẻ mắc bẫy» (Luyện Nhục); các hậu quả còn lại chỉ áp khi THẮNG · +20 bạc · tăng Cảm giác
   - Khi THUA: **Dẫn chuyện:** Bạn thua. Người ta khiêng bạn về, việc dang dở.
4. **(Đã biết trước) Sang lò rèn ngủ nhờ**
   - Điều kiện bấm được: đã biết trước chuyện này (có trong Sổ thiên cơ) · thân với Cố Thiết Chùy từ mức «quen mặt». Chữ trên nút khi khoá: «cần: phải biết trước · Cố Thiết Chùy: quen mặt»
   - Câu đáp:
     - **Cố Thiết Chùy:** Ngủ đây. Để tao ngồi cửa.
   - Hậu quả: hảo cảm Cố Thiết Chùy +5

<a id="sk-Z_thu2"></a>
### Z_thu2 — Bang tới thu tiền (đợt 2)
*Nguồn:* thon_lat_cat.json:6384
*Điều kiện:* tự ập đến một ngày ngẫu nhiên trong 16–18, buổi Chiều (hoặc ngay sau đó), tại Nhà mình (cạnh lò rèn); không hoãn được; còn mặt ở thôn, không bị giam: Lý Tam Đao.
*Điềm (sổ sáng, 2 ngày trước; hiện dạng «Điềm: …»):* Sáng nay có người của bang đứng đếm nóc nhà.
*Tên mối nguy trong Sổ thiên cơ / lời báo tin:* Bang Thanh Long định đi thu tiền (người hay báo: Âu Dương Tú)

**Mở cảnh**

- **Lý Tam Đao:** Lại tới phiên. Giá lên rồi: 45 bạc.

**Lựa chọn**

1. **Nộp tiền**
   - Điều kiện bấm được: có ≥ 45 bạc. Chữ trên nút khi khoá: «cần: 45 bạc»
   - Câu đáp:
     - **Lý Tam Đao:** Biết điều. Lần sau giá khác.
   - Hậu quả: −45 bạc
2. **Chặn cửa đánh**
   - Dòng phụ trên nút: «đấu toán thu tiền (Luyện Nhục) · bạn {đánh giá}»
   - Câu đáp khi thắng:
     - **Lý Tam Đao:** (ôm mạn sườn) Mày chờ đấy.
   - Hậu quả: vào trận với «toán thu tiền» (Luyện Nhục); các hậu quả còn lại chỉ áp khi THẮNG · +10 bạc · hảo cảm Lý Tam Đao −15
   - Khi THUA:
     - **Dẫn chuyện:** Chúng lột sạch bạc, đá đổ chum gạo.
   - Hậu quả khi thua: mất 100% số bạc · −3 đấu gạo
3. **Chui đường sau**
   - Câu đáp:
     - **Dẫn chuyện:** Bạn chui lỗ sau mà chạy. Về thì chum vỡ, hòm cạy, vai trầy một mảng.
   - Hậu quả: mất 50% số bạc · −2 đấu gạo · hao khí huyết
4. **(Đã biết trước) Gửi của đi, lánh mặt**
   - Điều kiện bấm được: đã biết trước chuyện này (có trong Sổ thiên cơ). Chữ trên nút khi khoá: «cần: phải biết trước»
   - Câu đáp:
     - **Dẫn chuyện:** Bạn đã gửi của sang chỗ khác và đi vắng. Chúng đạp cửa một nhà rỗng.
   - Hậu quả: tăng Cảm giác

<a id="sk-Z_luong"></a>
### Z_luong — Trại đòi lương lần nữa
*Nguồn:* thon_lat_cat.json:6743
*Điều kiện:* tự ập đến một ngày ngẫu nhiên trong 21–22, buổi Sáng (hoặc ngay sau đó), tại Nhà mình (cạnh lò rèn); không hoãn được; còn mặt ở thôn, không bị giam: Tiền Bất Nhị.
*Điềm (sổ sáng, 2 ngày trước; hiện dạng «Điềm: …»):* Sư gia đi đo chum từng nhà.
*Tên mối nguy trong Sổ thiên cơ / lời báo tin:* Trại sắp đòi thêm một đợt lương (người hay báo: Tiền Bất Nhị)

**Mở cảnh**

- **Tiền Bất Nhị:** Trại nhắn: thêm một đợt lương. Nhà nào thiếu thì người trại tự vào lấy.

**Lựa chọn**

1. **Nộp gạo**
   - Điều kiện bấm được: có ≥ 5 đấu gạo. Chữ trên nút khi khoá: «cần: 5 đấu gạo»
   - Câu đáp:
     - **Dẫn chuyện:** Xe lương lăn đi. Chum nhà bạn trơ đáy thêm một khúc.
   - Hậu quả: −5 đấu gạo
2. **Nộp bạc**
   - Điều kiện bấm được: có ≥ 45 bạc. Chữ trên nút khi khoá: «cần: 45 bạc»
   - Câu đáp:
     - **Tiền Bất Nhị:** Bạc cũng được. Hơn là gạo.
   - Hậu quả: −45 bạc
3. **Đuổi chúng đi**
   - Dòng phụ trên nút: «đấu lâu la thúc lương (Luyện Nhục) · bạn {đánh giá}»
   - Câu đáp khi thắng:
     - **Dẫn chuyện:** Hai gã lâu la nằm sõng soài trước cửa. Cả ngõ nhìn bạn.
   - Hậu quả: vào trận với «lâu la thúc lương» (Luyện Nhục); các hậu quả còn lại chỉ áp khi THẮNG · hảo cảm Lôi Chấn Sơn +10, hảo cảm Ngô Dũng +8
   - Khi THUA:
     - **Dẫn chuyện:** Chúng lấy cả gạo lẫn bạc rồi nhổ một bãi trước cửa.
   - Hậu quả khi thua: mất 50% số bạc · −8 đấu gạo
4. **(Đã biết trước) Gạo đã giấu sẵn**
   - Điều kiện bấm được: đã biết trước chuyện này (có trong Sổ thiên cơ). Chữ trên nút khi khoá: «cần: phải biết trước»
   - Câu đáp:
     - **Dẫn chuyện:** Gạo đã nằm dưới nền bếp từ hôm trước. Chúng chỉ thấy chum rỗng.
   - Hậu quả: tăng Cảm giác

<a id="sk-Z_chay"></a>
### Z_chay — Hoả hoạn
*Nguồn:* thon_lat_cat.json:6839
*Điều kiện:* tự ập đến một ngày ngẫu nhiên trong 23–25, buổi Đêm (hoặc ngay sau đó), tại Nhà mình (cạnh lò rèn); không hoãn được.
*Điềm (sổ sáng, 2 ngày trước; hiện dạng «Điềm: …»):* Trời hanh. Có người thấy kẻ lạ mua nhiều dầu.
*Tên mối nguy trong Sổ thiên cơ / lời báo tin:* Coi chừng lửa, có kẻ định đốt xóm (người hay báo: Cửu Chỉ Cái)

**Mở cảnh**

- **Dẫn chuyện:** Mùi khét. Mái nhà bên đỏ lên, gió đang quặt về phía bạn.

**Lựa chọn**

1. **Cứu chum gạo**
   - Câu đáp:
     - **Dẫn chuyện:** Bạn lao vào khói lôi chum gạo ra. Tóc cháy xém, tay phồng.
   - Hậu quả: mất 30% số bạc · −1 đấu gạo · hao khí huyết
2. **Cứu hòm bạc**
   - Câu đáp:
     - **Dẫn chuyện:** Bạn ôm hòm bạc chạy ra. Gạo thành than.
   - Hậu quả: −6 đấu gạo · hao khí huyết
3. **(Đã biết trước) Nước đã múc sẵn**
   - Điều kiện bấm được: đã biết trước chuyện này (có trong Sổ thiên cơ). Chữ trên nút khi khoá: «cần: phải biết trước»
   - Câu đáp:
     - **Dẫn chuyện:** Chum nước đầy sẵn trước hiên. Lửa chỉ liếm được một góc mái.
   - Hậu quả: tăng Bền bỉ · hảo cảm Cố Thiết Chùy +10

<a id="sk-Z_dem2"></a>
### Z_dem2 — Kẻ đột nhập ban đêm
*Nguồn:* thon_lat_cat.json:6903
*Điều kiện:* tự ập đến một ngày ngẫu nhiên trong 26–27, buổi Đêm (hoặc ngay sau đó), tại Nhà mình (cạnh lò rèn); không hoãn được.
*Điềm (sổ sáng, 2 ngày trước; hiện dạng «Điềm: …»):* Đêm qua chó sủa một hồi rồi im bặt rất lạ.
*Tên mối nguy trong Sổ thiên cơ / lời báo tin:* Có kẻ lạ dò nhà người trong thôn ban đêm (người hay báo: Tần Thiết Hổ)

**Mở cảnh**

- **Dẫn chuyện:** Then cửa nhích từng chút. Ngoài hiên có tiếng thở không phải của gió.

**Lựa chọn**

1. **Chồm dậy đánh**
   - Dòng phụ trên nút: «đấu kẻ đột nhập (Luyện Nhục) · bạn {đánh giá}»
   - Câu đáp khi thắng:
     - **Dẫn chuyện:** Bóng đen ngã ra sân, vứt lại một túi bạc vụn.
   - Hậu quả: vào trận với «kẻ đột nhập» (Luyện Nhục); các hậu quả còn lại chỉ áp khi THẮNG · +12 bạc
   - Khi THUA:
     - **Dẫn chuyện:** Bạn tỉnh dậy trong vũng máu của chính mình. Hòm bạc mở toang.
   - Hậu quả khi thua: mất 70% số bạc · −2 đấu gạo
2. **Phá vách bỏ chạy**
   - Câu đáp:
     - **Dẫn chuyện:** Bạn phá vách sau chạy trong đêm, chân trần giẫm gai.
   - Hậu quả: mất 50% số bạc · −2 đấu gạo · hao khí huyết
3. **(Đã biết trước) Giăng bẫy ngồi đợi**
   - Điều kiện bấm được: đã biết trước chuyện này (có trong Sổ thiên cơ). Chữ trên nút khi khoá: «cần: phải biết trước»
   - Dòng phụ trên nút: «đấu kẻ mắc bẫy (Luyện Nhục) · bạn {đánh giá}»
   - Câu đáp khi thắng:
     - **Dẫn chuyện:** Dây bẫy giật đúng lúc. Hắn treo lủng lẳng, bạn chỉ việc gõ.
   - Hậu quả: vào trận với «kẻ mắc bẫy» (Luyện Nhục); các hậu quả còn lại chỉ áp khi THẮNG · +20 bạc · tăng Cảm giác
   - Khi THUA: **Dẫn chuyện:** Bạn thua. Người ta khiêng bạn về, việc dang dở.
4. **(Đã biết trước) Sang lò rèn ngủ nhờ**
   - Điều kiện bấm được: đã biết trước chuyện này (có trong Sổ thiên cơ) · thân với Cố Thiết Chùy từ mức «quen mặt». Chữ trên nút khi khoá: «cần: phải biết trước · Cố Thiết Chùy: quen mặt»
   - Câu đáp:
     - **Cố Thiết Chùy:** Ngủ đây. Để tao ngồi cửa.
   - Hậu quả: hảo cảm Cố Thiết Chùy +5

<a id="sk-Z_thu3"></a>
### Z_thu3 — Bang tới thu tiền (đợt 3)
*Nguồn:* thon_lat_cat.json:6479
*Điều kiện:* tự ập đến một ngày ngẫu nhiên trong 28–30, buổi Chiều (hoặc ngay sau đó), tại Nhà mình (cạnh lò rèn); không hoãn được; còn mặt ở thôn, không bị giam: Lý Tam Đao.
*Điềm (sổ sáng, 2 ngày trước; hiện dạng «Điềm: …»):* Sáng nay có người của bang đứng đếm nóc nhà.
*Tên mối nguy trong Sổ thiên cơ / lời báo tin:* Bang Thanh Long định đi thu tiền (người hay báo: Âu Dương Tú)

**Mở cảnh**

- **Lý Tam Đao:** Trại sắp xuống, bang cần lộ phí. 70 bạc.

**Lựa chọn**

1. **Nộp tiền**
   - Điều kiện bấm được: có ≥ 70 bạc. Chữ trên nút khi khoá: «cần: 70 bạc»
   - Câu đáp:
     - **Lý Tam Đao:** Biết điều. Lần sau giá khác.
   - Hậu quả: −70 bạc
2. **Chặn cửa đánh**
   - Dòng phụ trên nút: «đấu toán thu tiền (Luyện Nhục) · bạn {đánh giá}»
   - Câu đáp khi thắng:
     - **Lý Tam Đao:** (ôm mạn sườn) Mày chờ đấy.
   - Hậu quả: vào trận với «toán thu tiền» (Luyện Nhục); các hậu quả còn lại chỉ áp khi THẮNG · +10 bạc · hảo cảm Lý Tam Đao −15
   - Khi THUA:
     - **Dẫn chuyện:** Chúng lột sạch bạc, đá đổ chum gạo.
   - Hậu quả khi thua: mất 100% số bạc · −3 đấu gạo
3. **Chui đường sau**
   - Câu đáp:
     - **Dẫn chuyện:** Bạn chui lỗ sau mà chạy. Về thì chum vỡ, hòm cạy, vai trầy một mảng.
   - Hậu quả: mất 50% số bạc · −2 đấu gạo · hao khí huyết
4. **(Đã biết trước) Gửi của đi, lánh mặt**
   - Điều kiện bấm được: đã biết trước chuyện này (có trong Sổ thiên cơ). Chữ trên nút khi khoá: «cần: phải biết trước»
   - Câu đáp:
     - **Dẫn chuyện:** Bạn đã gửi của sang chỗ khác và đi vắng. Chúng đạp cửa một nhà rỗng.
   - Hậu quả: tăng Cảm giác

<a id="sk-Z_dem3"></a>
### Z_dem3 — Thích khách
*Nguồn:* thon_lat_cat.json:7007
*Điều kiện:* tự ập đến một ngày ngẫu nhiên trong 32–33, buổi Đêm (hoặc ngay sau đó), tại Nhà mình (cạnh lò rèn); không hoãn được.
*Điềm (sổ sáng, 2 ngày trước; hiện dạng «Điềm: …»):* Đêm qua chó sủa một hồi rồi im bặt rất lạ.
*Tên mối nguy trong Sổ thiên cơ / lời báo tin:* Có kẻ lạ dò nhà người trong thôn ban đêm (người hay báo: Tần Thiết Hổ)

**Mở cảnh**

- **Dẫn chuyện:** Then cửa nhích từng chút. Ngoài hiên có tiếng thở không phải của gió.

**Lựa chọn**

1. **Chồm dậy đánh**
   - Dòng phụ trên nút: «đấu thích khách (Luyện Nhục) · bạn {đánh giá}»
   - Câu đáp khi thắng:
     - **Dẫn chuyện:** Bóng đen ngã ra sân, vứt lại một túi bạc vụn.
   - Hậu quả: vào trận với «thích khách» (Luyện Nhục); các hậu quả còn lại chỉ áp khi THẮNG · +12 bạc
   - Khi THUA:
     - **Dẫn chuyện:** Bạn tỉnh dậy trong vũng máu của chính mình. Hòm bạc mở toang.
   - Hậu quả khi thua: mất 70% số bạc · −2 đấu gạo
2. **Phá vách bỏ chạy**
   - Câu đáp:
     - **Dẫn chuyện:** Bạn phá vách sau chạy trong đêm, chân trần giẫm gai.
   - Hậu quả: mất 50% số bạc · −2 đấu gạo · hao khí huyết
3. **(Đã biết trước) Giăng bẫy ngồi đợi**
   - Điều kiện bấm được: đã biết trước chuyện này (có trong Sổ thiên cơ). Chữ trên nút khi khoá: «cần: phải biết trước»
   - Dòng phụ trên nút: «đấu kẻ mắc bẫy (Luyện Nhục) · bạn {đánh giá}»
   - Câu đáp khi thắng:
     - **Dẫn chuyện:** Dây bẫy giật đúng lúc. Hắn treo lủng lẳng, bạn chỉ việc gõ.
   - Hậu quả: vào trận với «kẻ mắc bẫy» (Luyện Nhục); các hậu quả còn lại chỉ áp khi THẮNG · +20 bạc · tăng Cảm giác
   - Khi THUA: **Dẫn chuyện:** Bạn thua. Người ta khiêng bạn về, việc dang dở.
4. **(Đã biết trước) Sang lò rèn ngủ nhờ**
   - Điều kiện bấm được: đã biết trước chuyện này (có trong Sổ thiên cơ) · thân với Cố Thiết Chùy từ mức «quen mặt». Chữ trên nút khi khoá: «cần: phải biết trước · Cố Thiết Chùy: quen mặt»
   - Câu đáp:
     - **Cố Thiết Chùy:** Ngủ đây. Để tao ngồi cửa.
   - Hậu quả: hảo cảm Cố Thiết Chùy +5

### Lâu la lùng sục (thon_lat_cat.json:7112)
- Tên: Lâu la lùng sục ngoài thôn
- Điềm: Tiều phu bảo trong rừng có dấu bếp lạ.
- Lời báo trong Sổ thiên cơ: Lâu la sắp lùng sục rừng và mỏ (người hay báo: Lão Phương)
- Hai đợt, mỗi đợt 4 ngày, bắt đầu ngẫu nhiên trong ngày 11–12 và 26–27. Địch: «toán lùng sục».
- Cướp đường ngoài luỹ: «cướp đường»; thời «Yên»: «kẻ cắp».

<a id="xich-mich"></a>

## 7. Xích mích: kẻ nhắm vào người chơi

*Nguồn:* thon_lat_cat.json:7251 · thon.js:592–697. Ai có hảo cảm ≤ -20 (hoặc ham bạc khi bạn có nhiều bạc) thì hẹn một đợt: sổ sáng báo «Điềm: {điềm}» (đợt sau thêm « Chuyện cũ chưa xong.»), hôm sau xảy ra.

### Năm kiểu đợt

#### Chặn đường thách đấu (`chan_duong`, thon_lat_cat.json:7338, buổi Chiều)
- Điềm: Có người bảo thấy ai đó thề sẽ cho bạn biết tay.
- Tên mối nguy trong Sổ: Có kẻ định chặn đường đánh bạn
- **Dẫn chuyện (mở):** Giữa đường làng, {tên} bước ra chắn lối. Người ta dạt cả sang hai bên.  _(đợt 2 trở đi thêm «Đợt {n}. » ở đầu)_

#### Cướp bạc (`cuop`, thon_lat_cat.json:7345, buổi Tối)
- Điềm: Mấy gã lạ mặt cứ lảng vảng nhìn túi bạc của bạn.
- Tên mối nguy trong Sổ: Có kẻ đang nhắm túi bạc của bạn
- **Dẫn chuyện (mở):** Chạng vạng, mấy gã bịt khăn ép bạn vào vách đất, đòi lấy túi bạc. Có người sai chúng tới.  _(đợt 2 trở đi thêm «Đợt {n}. » ở đầu)_

#### Thích khách đêm (`thich_khach`, thon_lat_cat.json:7352, buổi Tối)
- Điềm: Có kẻ lạ mặt dò hỏi chỗ ngủ của bạn khắp xóm.
- Tên mối nguy trong Sổ: Có kẻ thuê người lấy mạng bạn
- **Dẫn chuyện (mở):** Nửa đêm, then cửa bật lên không một tiếng động. Một bóng bịt mặt cầm đoản đao lách vào.  _(đợt 2 trở đi thêm «Đợt {n}. » ở đầu)_

#### Vu oan lên lý trưởng (`vu_oan`, thon_lat_cat.json:7359, buổi Sáng)
- Điềm: Nghe nói nhà lý trưởng nhận một lá thư nặc danh có tên bạn.
- Tên mối nguy trong Sổ: Có kẻ định vu tội cho bạn
- **Dẫn chuyện (mở):** Tuần đinh gõ cửa: có người tố bạn tư thông với trại. Lý trưởng gọi ra sân.  _(đợt 2 trở đi thêm «Đợt {n}. » ở đầu)_

#### Bỏ độc (`bo_doc`, thon_lat_cat.json:7366, buổi Chiều)
- Điềm: Lạ thay, có người lặng lẽ dò hỏi bạn ăn uống ở đâu.
- Tên mối nguy trong Sổ: Có kẻ định bỏ độc vào đồ ăn của bạn
- **Dẫn chuyện (mở):** Ăn được nửa bát, bụng bạn quặn lên. Cơm có mùi lạ.  _(đợt 2 trở đi thêm «Đợt {n}. » ở đầu)_

### Người có thể gây chuyện

#### Lý Tam Đao (thon_lat_cat.json:7254)
- Thứ tự đợt: Chặn đường thách đấu → Cướp bạc → Thích khách đêm → Chặn đường thách đấu
- **Lý Tam Đao** (khi ra mặt chặn đường): Mày làm tao mất mặt giữa chợ. Hôm nay tính cho xong.
- Mầm chuyện (Sổ thiên cơ, khi đã lộ mặt): Chắn lò rèn, đánh quịt nợ, chặn cửa lúc thu tiền

#### Trương Đồ (thon_lat_cat.json:7270)
- Thứ tự đợt: Bỏ độc → Thích khách đêm → Bỏ độc → Chặn đường thách đấu
- **Trương Đồ** (khi ra mặt chặn đường): Dao này mổ lợn hai mươi năm. Mổ thêm cái mồm nhiều chuyện cũng chẳng mỏi.
- Mầm chuyện (Sổ thiên cơ, khi đã lộ mặt): Bắt quả tang hắn, hoặc săn được thịt mà không bán cho hắn

#### Tiền Bất Nhị (thon_lat_cat.json:7285)
- Thứ tự đợt: Vu oan lên lý trưởng → Vu oan lên lý trưởng → Thích khách đêm → Chặn đường thách đấu
- **Tiền Bất Nhị** (khi ra mặt chặn đường): Ta vốn không thích động tay. Là ngươi ép ta.
- Mầm chuyện (Sổ thiên cơ, khi đã lộ mặt): Phản đối góp lương giữa sân lý trưởng

#### Ngô Cẩu (thon_lat_cat.json:7302)
- Thứ tự đợt: Cướp bạc → Cướp bạc → Thích khách đêm → Chặn đường thách đấu
- **Ngô Cẩu** (khi ra mặt chặn đường): Cả cái thôn này ai cũng nhìn tao như chó giữ cửa. Mày cũng thế. Rút ra.
- Mầm chuyện (Sổ thiên cơ, khi đã lộ mặt): Làm hắn mất mặt ở cổng, hoặc để hắn thấy túi bạc dày

#### Lưu Bát (thon_lat_cat.json:7319)
- Thứ tự đợt: Chặn đường thách đấu → Bỏ độc → Thích khách đêm → Chặn đường thách đấu
- **Lưu Bát** (khi ra mặt chặn đường): Mày phá chuyện làm ăn của ông. Ra đây.
- Mầm chuyện (Sổ thiên cơ, khi đã lộ mặt): Đánh hoặc ép hắn, hoặc để hắn thấy túi bạc dày

### Cảnh xảy ra đợt gây chuyện
*Nguồn:* thon.js:622–695 · ui.js:87–94. Mã `gay_{người}_{đợt}`. Tiêu đề hộp = tên kiểu đợt.

**Mở cảnh** (sau câu mở của kiểu đợt)
- Chặn đường: **{kẻ thù}** nói câu riêng (bảng trên).
- Kiểu khác: «Bạn biết ai đứng sau: {tên}.» hoặc «Bạn chưa rõ ai đứng sau.»
- Nếu có người che chở: «{tên} chạy tới đứng bên bạn.»

**Lựa chọn và kết quả**

| Nút | Kiểu đợt | Dòng phụ | Kết quả (Dẫn chuyện) |
|---|---|---|---|
| (Đã biết trước) Nhờ người che hành tung | mọi kiểu, khi đã biết trước | «{số} bạc · chưa chắc thoát» | Thoát: «Kẻ kia vồ hụt. Nhưng chuyện chưa kết thúc.» / Trúng độc: «Vẫn trúng, nhưng nhờ đề phòng nên nhẹ.» / Vu oan: như «Nộp phạt» / Còn lại: «Chúng vẫn lần ra bạn. Ít ra bạn đã sẵn thế.» rồi đánh |
| Biện hộ trước lý trưởng | Vu oan | «dựa vào Tinh thần và người quen» | Được: «Bạn nói đâu ra đấy. Lý trưởng gạt lá thư sang một bên.» / Hỏng: «Bạn bị phạt, và mang tiếng khó gỡ.» |
| Nộp phạt {số} bạc cho xong | Vu oan | «mất tiền, mang tiếng» | «Bạn bị phạt, và mang tiếng khó gỡ.» |
| Chạy sang nhà thuốc giải độc | Bỏ độc | «{số} bạc» | «Thầy Bạch đổ cho bạn một bát thuốc đắng. Nôn xong thì qua.» |
| Gắng chịu | Bỏ độc | «thể chất kém thì rất đau» | Đủ Thể chất: «Thân thể chịu được, chỉ lả đi nửa ngày.» / Kém: «Bạn nằm co quắp suốt một buổi, nôn ra mật xanh.» (có thể chết) |
| Nhận đòn với {tên} / Giữ túi bạc, đánh / Đối đầu | Chặn đường / Cướp / Thích khách | «đấu {địch} ({cảnh giới}) · bạn {đánh giá}», thêm « · ĐANG BỊ THƯƠNG: thua là chết», « · thắng là dứt chuyện» (chặn đường) hoặc « · thua mất nửa bạc» (cướp) | xem «Kết quả đánh» |
| Ném túi bạc cho chúng | Cướp | «mất hơn nửa số bạc» | «Chúng nhặt túi bạc, cười rồi đi.» |
| Dọa lui | Cướp, Thích khách | «khí thế đủ ép chúng» / «khó dọa được, hụt thì phải đánh» | Được: «Chúng nhìn thế đứng của bạn, chột dạ rút lui.» / Hụt: «Chúng không tin, xông vào.» rồi đánh |
| Bỏ chạy | Chặn đường, Cướp, Thích khách | «hụt thì phải đánh» | Thoát: «Bạn chạy thoát trong gang tấc.» / Hụt: «Bạn bị đuổi kịp.» rồi đánh |
| Dàn hoà, dâng {số} bạc | Chặn đường, Cướp, Thích khách | «chưa chắc người ta nhận» | Nhận: «{tên} nhận bạc qua tay người trung gian. Chuyện coi như bỏ.» / Từ chối: «Lời dàn hoà bị gạt đi.» rồi đánh |
| Báo Tần bổ đầu | mọi kiểu | «đã biết ai đứng sau: dễ bắt hơn» / «chưa rõ ai đứng sau: khó bắt»; khoá: «cần: bổ đầu còn đây và quen mặt bạn» | Bắt được: «Tần bổ đầu lôi {tên} về giam {số} ngày.» / Không: «Tần bổ đầu nhận lời nhưng không đủ bằng cớ để bắt ai.» |

**Kết quả đánh**
- Thắng, chặn đường: «{tên} nằm dưới đất giữa đường làng. Từ nay không dám ngẩng mặt nhìn bạn.»
- Thắng, kiểu khác: «Chúng bỏ chạy. Kẻ sai chúng tới thì vẫn còn đó.»
- Thua, cướp: «Chúng lột bạc rồi biến.»
- Thua, thích khách: «Bạn gục trong vũng máu. Tiếng chó sủa làm hắn bỏ đi.»
- Thua, chặn đường: «Bạn bị đánh ngã giữa đường, người ta đứng nhìn.»
- Bị giết: «Lần này {tên} không dừng tay.» Màn chết: «{tên}: {cách chết}. «{câu của hắn}»», cách chết: chặn đường «bị đánh đến không dậy nổi», cướp «bị đâm gục giữa đường, túi bạc bị lột sạch», thích khách «bị đoản đao đâm xuyên», bỏ độc «bị đầu độc», khác «bị giết».
- Kẻ thù nản: «Từ hôm ấy không thấy ai theo bạn nữa. Có lẽ kẻ kia đã nản.»

**Tên địch thuê**: «bọn cướp thuê», «thích khách thuê».

<a id="doi-song"></a>

## 8. Đời sống trong xóm và người tự tìm đến

### 8.1. Người tự tìm đến (`khach`)
*Nguồn:* song.js:118–204 · ui.js:96–103. Tối đa một lần mỗi ngày, ngẫu nhiên, không vào ban đêm; mỗi người cách ít nhất vài ngày mới tới lại. Tiêu đề: «{tên} {việc}». Trong mô phỏng thêm «Mô phỏng · » ở đầu.

#### xin — «{tên} xin đỡ gạo» (song.js:120, 159, 180)
Điều kiện: người đó đang đói, hết gạo, không ghét bạn; bạn còn ≥ 2 đấu.
- **{tên}:** Ta ngại mở miệng... nhưng trong nhà không còn hạt nào. Cho ta đỡ một đấu.
1. **Sẻ một đấu** («−1 đấu · người ta nhớ ơn») → **{tên}:** Ơn này ta ghi.
2. **Đưa hẳn hai đấu** («−2 đấu · ơn nặng») → **{tên}:** Ơn này ta ghi.
3. **Nhà ta cũng thiếu** («mất lòng») → **{tên}:** ...Ừ. Ai cũng khó. (hảo cảm giảm)

#### cho — «{tên} đem cho gạo» (song.js:121, 160, 183)
Điều kiện: thân từ mức «bạn», nhà họ dư gạo, bạn còn dưới 3 đấu.
- **{tên}:** Nhà ta dư ít gạo. Cầm lấy, đừng khách sáo.
1. **Nhận lấy** («+2 đấu gạo») → không có câu đáp, chỉ hiện thay đổi
2. **Cảm ơn, xin giữ lại** («người ta nể») → **{tên}:** Ngươi cũng khái tính.

#### ru — «{tên} rủ uống rượu» (song.js:122, 161, 186)
Điều kiện: quen mặt trở lên, buổi Chiều hoặc Tối.
- **{tên}:** Xong việc chưa? Làm chén cho ấm bụng.
1. **Đi** («tốn một buổi · thân hơn, hay nghe chuyện») → **{tên}:** Rượu nhạt, người không nhạt là được. (có thể thêm: **{tên}:** Tiện nói ngươi hay: {tin mối nguy})
2. **Khất lần khác** → không có câu đáp

#### tro — «{tên} ghé chuyện trò» (song.js:123, 162, 188)
Điều kiện: quen mặt trở lên, hoặc người nhiều chuyện.
- **Dẫn chuyện:** {tên} thấy bạn thì dừng chân.
- **{tên}:** Dạo này ăn ở ra sao? Ngồi nói chuyện một lát.
1. **Tiếp chuyện** («không tốn buổi») → một trong: «Tiện nói ngươi hay: {tin mối nguy}» / «Có dịp thì ghé chỗ ta. Ta còn chuyện muốn hỏi.» (nếu còn chuyện riêng) / một câu [trò chuyện thường](#nhan-vat)
2. **Đang bận** → không có câu đáp

#### nho — «{tên} nhờ một tay» (song.js:124, 163, 190)
Điều kiện: không ghét bạn, trước buổi Tối, người không giàu.
- **{tên}:** Đang có việc nặng một mình làm không xuể. Giúp ta một lúc được không?
1. **Giúp** («tốn một buổi · công và ân») → **{tên}:** Không có ngươi thì tới tối cũng chưa xong.
2. **Để lúc khác** («mất lòng») → không có câu đáp

#### ti — «{tên} đòi tỉ thí» (song.js:125, 164, 192)
Điều kiện: người biết võ, hiếu thắng, không ghét bạn; bạn đang khoẻ.
- **{tên}:** Đứng không mãi ngứa tay. Qua vài chiêu!
1. **Nhận lời** («tốn một buổi · đấu {tên} ({cảnh giới}) · bạn {đánh giá}») → thắng: **{tên}:** Được lắm! / thua: **{tên}:** Còn phải luyện.
2. **Từ chối** («bị coi là nhát») → **{tên}:** Chán thật.

#### gay — «{tên} kiếm chuyện» (song.js:126, 165, 194–197)
Điều kiện: người hay ức hiếp / khinh người, chưa quen bạn.
- **Dẫn chuyện:** {tên} chắn giữa lối, hất hàm nhìn bạn.
- **{tên}:** Thằng ở nhờ mà đi đứng nghênh ngang nhỉ?
1. **Nhịn, đi vòng** («rèn được tính») → **Dẫn chuyện:** Bạn nuốt cục tức, đi vòng. Sau lưng có tiếng cười.
2. **Đối đáp lại** («dựa vào Tinh thần») → được: **{tên}:** ...Mồm miệng khá đấy. / hỏng: **{tên}:** Nhớ lấy mặt ngươi.
3. **Ra tay** («đấu {tên} ({cảnh giới}) · bạn {đánh giá}») → thắng: **Dẫn chuyện:** {tên} lồm cồm bò dậy, lủi mất. / thua: **Dẫn chuyện:** Bạn thua, bị lục túi.
4. **Dúi 5 bạc cho yên** («mất tiền») → không có câu đáp

#### bao — «{tên} báo tin» (song.js:127, 166, 198)
Điều kiện: thân từ mức «bạn» và sắp có mối nguy.
- **{tên}:** Ta tìm ngươi nãy giờ. Có chuyện phải cho ngươi hay trước.
1. **Nghe** («thêm điều vào Sổ thiên cơ») → **{tên}:** {tin mối nguy} / hoặc: Mà thôi, giữ mình cho kỹ.

Nhật ký «Dạo này» của người đó sau mỗi lần: «{việc} (bạn: {lựa chọn viết thường})».

### 8.2. Bắt gặp cảnh vòi tiền (`canhUC`)
*Nguồn:* thon.js:87–102, 150–168 · ui.js:239. Không tốn buổi.
- Tiêu đề tại chỗ: «{kẻ} đang vòi tiền {nạn nhân}»
1. **Can: nói phải trái** («bạn nói thì có người nghe · không tốn buổi» hoặc «khó khiến hắn nghe · không tốn buổi») → được: «{kẻ} lầm bầm rồi bỏ đi.» / hỏng: «{kẻ} gạt bạn sang một bên, vẫn lấy tiền.»
2. **Can: ra tay** («đấu {kẻ} ({cảnh giới}) · bạn {đánh giá}») → thắng: «{kẻ} ôm mặt chuồn thẳng.» / thua: «Bạn bị đạp ngã trước mặt cả chợ.»
- Can được: **{nạn nhân}:** Ơn này ta không quên.
- Tiêu đề hộp kết quả: «Can chuyện». Sổ: «{kẻ} vòi tiền {nạn nhân}: nói phải trái / ra tay».

### 8.3. Lật sạp, dựng lại sạp
*Nguồn:* thon.js:118–137 · ui.js:245
- Có sạp: «{kẻ} lật tung {sạp} của {nạn nhân}. Nghỉ bán {số} ngày, giá gạo nhảy.» (vế «, giá gạo nhảy» chỉ khi là Mạc Phú)
- Không có sạp: «{kẻ} đánh {nạn nhân} phải nằm nhà {số} ngày.»
- Tên biến cố trong Sổ: «Lật sạp» / «Bị đánh»
- Nút: «Giúp {tên} dựng lại {sạp}» («{số} bạc · không tốn buổi»)
  - Tiêu đề «Dựng lại sạp». **Dẫn chuyện:** Hai người kê lại phản, nhặt từng món. Chiều đó {tên} bán được hàng.
  - **{tên}:** Ơn này ta không quên.
  - Sổ: «Dựng lại {sạp}: giúp {tên}»

### 8.4. Trộm đêm
*Nguồn:* thon.js:141–149 (hiện ở sổ sáng)
- Lão Cố tóm được: «{kẻ trộm} mò vào nhà lúc nửa đêm, bị lão Cố tóm được. Từ nay hắn có thóp trong tay bạn.»
- Mất trộm: «Sáng dậy cửa sau hé mở: mất {số} bạc.» (có thể thêm: « Có người thấy bóng {tên} đêm qua.»)

### 8.5. Người với người (cãi, chuyện trò, uống, tỉ thí)
*Nguồn:* song.js:77–116 · ui.js:240–241
- Dòng tại chỗ: «{A} và {B} {đang cãi nhau / đang rì rầm chuyện trò / đang ngồi uống với nhau / đang tỉ thí}.»
- Nút (đều «không tốn buổi»): **Can hai người** (đang cãi) · **Đứng xem, bình một câu** (đang tỉ thí) · **Góp chuyện** (còn lại). Tiêu đề hộp = tên nơi.
  - Can được: «Bạn nói vài câu phải trái. Hai người nguôi dần rồi ai về việc nấy.»
  - Can hỏng: **{A hoặc B}:** Chuyện của ta, ai mượn ngươi xen vào!
  - Xem tỉ thí: «Bạn đứng xem hết mấy hiệp, nhận ra một chỗ hở.»
  - Góp chuyện: «Bạn kéo ghế ngồi cùng, chuyện nắng mưa.» (có thể thêm: **{A}:** Nghe người ta nói: {tin mối nguy})
- Nhật ký «Dạo này»: «cãi nhau với {tên}» · «chuyện trò với {tên}» · «ngồi uống với {tên}» · «tỉ thí với {tên}»
- Tin trong xóm: «{A} và {B} to tiếng ở {nơi viết thường}.»

### 8.6. Tin trong xóm (sổ sáng, dạng «Tin trong xóm: …»)
*Nguồn:* thon.js:100–102, 345 · song.js:30–53
- «{người can} đánh {kẻ} một trận giữa {nơi}. {kẻ} nằm nhà {số} ngày.»
- «{người can} đứng ra can khi {kẻ} kiếm chuyện với {nạn nhân}.»
- «{kẻ} vòi tiền {nạn nhân} ở {nơi}.»
- (cả hai câu lật sạp / bị đánh ở 8.3)
- «{tên} ra chợ giành việc khuân vác từ sớm.»
- «{người cho} đem gạo sang cho {tên}.»
- «{nạn nhân} bắt gặp {kẻ} thò tay vào chum gạo nhà mình.»
- «Nhà {nạn nhân} kêu mất gạo.»
- «Đứt bữa mấy ngày, {tên} nằm liệt.»

### 8.7. Nhật ký «Dạo này» của từng người (dạng «N{ngày}: …»)
*Nguồn:* song.js:18, 30–54, 93
- ra chợ khuân thuê từ tờ mờ sáng
- đem gạo sang cho {tên}
- được {tên} cho gạo
- bị {tên} bắt gặp lấy trộm gạo
- bắt gặp {tên} lấy trộm gạo
- chum gạo vơi mà không rõ vì sao
- đứt bữa, nằm liệt
- hai ngày không có hạt gạo

### 8.8. Tình cảnh nhà (trên bảng nhân vật)
*Nguồn:* song.js:70–75
- Quen mặt trở lên: «Nhà còn {số} đấu gạo, {số} bạc · đã đói {số} ngày»
- Chưa quen, đang đói: «Trông gầy, như người đứt bữa.»

<a id="nhan-vat"></a>

## 9. Thoại và mô tả theo nhân vật

*Trò chuyện* (thon_lat_cat.json:749, thon.js:519–532): mỗi người có 2 câu thời «Yên» và 2 câu từ ngày 10; chọn xoay vòng theo ngày.

<a id="nv-tho_ren"></a>
### Cố Thiết Chùy (`tho_ren`)
- Chỗ ở: Lò rèn Cố · thon_thanh_ha.json:34 · mô tả lấy từ game/data.js
- Mô tả trên bảng nhân vật: Thợ rèn, từng là binh sĩ dùng thương.
- Tính nết hiện ra khi đủ quen: thương gia đình, hào phóng, đa nghi, che chở xóm giềng, cần cù
- Trò chuyện trước ngày 10 (thon_lat_cat.json:750):
  - Búa phải xuống đúng lúc sắt còn đỏ. Chậm một nhịp là phí cả lò.
  - Hồi cha mày còn sống, tao với ổng hay ngồi uống ngoài hiên.
- Từ ngày 10:
  - Sắt dạo này đắt. Đường lên Trấn có người chặn.
  - Đêm tao nghe tiếng vó ngựa ngoài luỹ. Mày có nghe không?

<a id="nv-vo_quan_chu"></a>
### Lôi Chấn Sơn (`vo_quan_chu`)
- Chỗ ở: Võ đường Lôi · thon_thanh_ha.json:35 · mô tả lấy từ game/data.js
- Mô tả trên bảng nhân vật: Chủ Thiết Quyền Võ quán.
- Tính nết hiện ra khi đủ quen: chính trực, thương đệ tử, thương gia đình, hiếu thắng, che chở xóm giềng
- Trò chuyện trước ngày 10 (thon_lat_cat.json:760):
  - Muốn học thì đứng tấn trước. Chân không vững, tay chỉ để làm cảnh.
  - Con trai ta nóng quá. Nó cần một người đánh cùng mà không nhường.
- Từ ngày 10:
  - Người trên núi không đến xin. Chúng đến lấy.
  - Bước sau Luyện Cốt, ta không dạy được. Ta cũng chưa từng bước qua.

<a id="nv-de_tu"></a>
### Lôi Tiểu Hổ (`de_tu`)
- Chỗ ở: Võ đường Lôi · thon_thanh_ha.json:36 · mô tả lấy từ game/data.js
- Mô tả trên bảng nhân vật: Con trai và đệ tử đầu của Lôi Chấn Sơn.
- Tính nết hiện ra khi đủ quen: thương gia đình, hiếu thắng, nóng nảy
- Trò chuyện trước ngày 10 (thon_lat_cat.json:770):
  - Đấu một hiệp không? Thua thì mời ta bát rượu.
  - Cha ta chỉ biết bảo đứng tấn.
- Từ ngày 10:
  - Ngươi có bạc không... à thôi.
  - Bọn bang cứ lảng vảng trước cửa võ đường.

<a id="nv-y_su"></a>
### Bạch Hồi Xuân (`y_su`)
- Chỗ ở: Nhà thuốc Bạch · thon_thanh_ha.json:37 · mô tả lấy từ game/data.js
- Mô tả trên bảng nhân vật: Y sư. Năm xưa là quân y, biết nhiều bí mật về quan trường.
- Tính nết hiện ra khi đủ quen: chính trực, thương gia đình, nhân từ, che chở xóm giềng
- Trò chuyện trước ngày 10 (thon_lat_cat.json:780):
  - Thuốc đắng mới giữ được người. Ngồi xuống, đưa tay ta bắt mạch.
  - Rừng Thanh Phong dạo này sói xuống thấp.
- Từ ngày 10:
  - Mười hai năm trước thôn này chết một phần ba vì dịch. Ta không muốn thấy lại.
  - Thang bổ huyết ta chỉ bán cho người biết dừng.

<a id="nv-y_nu"></a>
### Bạch Linh Nhi (`y_nu`)
- Chỗ ở: Nhà thuốc Bạch · thon_thanh_ha.json:38 · mô tả lấy từ game/data.js
- Mô tả trên bảng nhân vật: Con gái y sư Bạch Hồi Xuân, giỏi dược lý, tính thẳng. Nhiều người trong thành để mắt.
- Tính nết hiện ra khi đủ quen: chính trực, nhân từ, tinh tường, tò mò
- Trò chuyện trước ngày 10 (thon_lat_cat.json:790):
  - Trên Trấn có y quán ba tầng, cha ta nói đó là chuyện người khác.
  - Lá này cầm máu. Lá kia giống hệt mà làm người ta nôn.
- Từ ngày 10:
  - Có đoàn tiêu nào lên Trấn không, ngươi nghe được thì bảo ta.
  - Tối đừng ra bìa rừng một mình.

<a id="nv-ba_lang"></a>
### Bà lang Hà (`ba_lang`)
- Chỗ ở: Góc chợ · thon_thanh_ha.json:39 · mô tả lấy từ game/data.js
- Mô tả trên bảng nhân vật: Bà lang bán thuốc lá ở góc chợ, biết những bệnh dịch về trước khi quan phủ hay tin.
- Tính nết hiện ra khi đủ quen: chính trực, thương gia đình, nhân từ, đa nghi, nhiều chuyện
- Trò chuyện trước ngày 10 (thon_lat_cat.json:820):
  - Nhà nào đẻ, nhà nào ốm, ta đều qua cửa.
  - Con bé Linh Nhi khéo tay hơn cha nó.
- Từ ngày 10:
  - Trẻ con đêm hay giật mình. Điềm không lành.
  - Có nhà đóng cửa kín cả tháng nay.
- Câu riêng (từ ngày 13, thân từ «quen mặt», một lần; đặt cờ `g_con`): Lâu rồi không nghe tiếng thằng bé nhà lý trưởng. Đêm nào mẹ nó cũng khóc sau bếp.
  - Manh mối ghi lại: Bà Lang: lâu không thấy đứa con nhà lý trưởng, mẹ nó khóc hằng đêm.

<a id="nv-lao_phuong"></a>
### Lão Phương (`lao_phuong`)
- Chỗ ở: Góc chợ · thon_thanh_ha.json:40 · mô tả lấy từ game/data.js
- Mô tả trên bảng nhân vật: Thầy thuốc nam bán dược liệu và sách thuốc cũ.
- Tính nết hiện ra khi đủ quen: nhân từ, cô độc
- Trò chuyện trước ngày 10 (thon_lat_cat.json:830):
  - Rừng không giết người biết đường.
  - Sâm trên khe đá, tuổi già leo không nổi nữa.
- Từ ngày 10:
  - Con trai ta đi làm xa... đừng hỏi nữa.
  - Có lối tắt lên núi, người thường không biết.

<a id="nv-lao_ban_gao"></a>
### Mạc Phú (`lao_ban_gao`)
- Chỗ ở: Tiệm gạo · thon_thanh_ha.json:41 · mô tả lấy từ game/data.js
- Mô tả trên bảng nhân vật: Chủ tiệm gạo, giàu lên nhờ đầu cơ lương thực, thích nhìn người ta túi tiền.
- Tính nết hiện ra khi đủ quen: tham lam, ái kỷ, cơ hội, hư vinh, sợ phiền
- Trò chuyện trước ngày 10 (thon_lat_cat.json:840):
  - Gạo hôm nay giá này, mai chưa chắc.
  - Mua nhiều đi, nghe lời người buôn.
- Từ ngày 10:
  - Hết gạo rẻ rồi. Chê thì ăn đất.
  - Kho nhà ta ấy à? Trống trơn.

<a id="nv-hang_thit"></a>
### Trương Đồ (`hang_thit`)
- Chỗ ở: Hàng thịt · thon_thanh_ha.json:42 · mô tả lấy từ game/data.js
- Mô tả trên bảng nhân vật: Hàng thịt đầu chợ Đông, to xác, tính nóng, hay gây sự với người lạ mặt.
- Tính nết hiện ra khi đủ quen: ái kỷ, hay thù vặt, khinh người, nóng nảy, ức hiếp kẻ yếu
- Trò chuyện trước ngày 10 (thon_lat_cat.json:850):
  - Thịt rừng mang đến đây, ta mua.
  - Nhìn gì? Dao ta không mượn.
- Từ ngày 10:
  - Tiệm ngọc dạo này đóng cửa muộn nhỉ.
  - Nhà ai có của, người ta biết cả.

<a id="nv-ta_tap_hoa"></a>
### Ông Tạ (`ta_tap_hoa`)
- Chỗ ở: Tạp hoá · thon_thanh_ha.json:43 · mô tả lấy từ game/data.js
- Mô tả trên bảng nhân vật: Chủ tiệm tạp hóa ở chợ, bán đủ thứ lặt vặt.
- Tính nết hiện ra khi đủ quen: hào phóng, cần cù
- Trò chuyện trước ngày 10 (thon_lat_cat.json:860):
  - Dầu, dây, kim chỉ. Ghi sổ cũng được, nhưng nhớ trả.
  - Sổ ta ghi không sót đồng nào.
- Từ ngày 10:
  - Có người trả nợ bằng bạc đúc lạ quá.
  - Dầu bán chạy. Chắc đêm nhiều người thức.

<a id="nv-ba_sau"></a>
### Bà Sáu (`ba_sau`)
- Chỗ ở: Gánh rượu · thon_thanh_ha.json:44 · mô tả lấy từ game/data.js
- Mô tả trên bảng nhân vật: Bà bán rượu nấu tại nhà, lúc ở chợ lúc ở Túy Tiên Lâu.
- Tính nết hiện ra khi đủ quen: cơ hội, nhiều chuyện
- Trò chuyện trước ngày 10 (thon_lat_cat.json:870):
  - Rượu nhà nấu, một bát ấm bụng.
  - Bán cho ai cũng là bán, cháu ạ.
- Từ ngày 10:
  - Đường núi trơn, mà người đặt thì không đợi.
  - Đừng nhìn gánh rượu lâu quá.

<a id="nv-co_lan"></a>
### Cô Lan (`co_lan`)
- Chỗ ở: Tiệm ngọc · thon_thanh_ha.json:45 · mô tả lấy từ game/data.js
- Mô tả trên bảng nhân vật: Chủ tiệm ngọc nhỏ, mắt tinh, khó bị lừa.
- Tính nết hiện ra khi đủ quen: tinh tường, cần cù
- Trò chuyện trước ngày 10 (thon_lat_cat.json:880):
  - Ngọc thật thì ấm tay.
  - Ta không phải người ở đây.
- Từ ngày 10:
  - Đêm ta nghe có người gõ cửa sau.
  - Nếu phải đi, ta chỉ đem một thứ.

<a id="nv-tuu_lau"></a>
### Âu Dương Tú (`tuu_lau`)
- Chỗ ở: Quán rượu · thon_thanh_ha.json:46 · mô tả lấy từ game/data.js
- Mô tả trên bảng nhân vật: Chủ Túy Tiên Lâu, buôn tin tức.
- Tính nết hiện ra khi đủ quen: tham lam, hào phóng, cơ hội, nhiều chuyện
- Trò chuyện trước ngày 10 (thon_lat_cat.json:890):
  - Tin của ta bán theo cân.
  - Khách ngồi lâu thì tai dài.
- Từ ngày 10:
  - Tin dạo này đắt. Vì người nghe có thể mất đầu.
  - Ta bán cho người trả trước.

<a id="nv-chu_com"></a>
### Lưu Bát (`chu_com`)
- Chỗ ở: Quán cơm · thon_thanh_ha.json:47 · mô tả lấy từ game/data.js
- Mô tả trên bảng nhân vật: Chủ quán cơm gần miếu Thổ Địa, ghét khất cái đứng trước cửa quán làm mất khách.
- Tính nết hiện ra khi đủ quen: ái kỷ, hay thù vặt, khinh người, ức hiếp kẻ yếu
- Trò chuyện trước ngày 10 (thon_lat_cat.json:900):
  - Có tiền thì ngồi, không thì đứng ngoài.
  - Bọn ăn mày làm hỏng mùi quán.
- Từ ngày 10:
  - Khách trọ nhà ta, ta không hỏi tên.
  - Cơm lên giá. Đừng nhìn ta thế.

<a id="nv-chuot"></a>
### Thằng Chuột (`chuot`)
- Chỗ ở: Miếu · thon_thanh_ha.json:48 · mô tả lấy từ game/data.js
- Mô tả trên bảng nhân vật: Kẻ trộm vặt ở chợ, nghe ngóng đủ chuyện, quý ai đối xử tử tế.
- Tính nết hiện ra khi đủ quen: nhút nhát, cơ hội, táy máy, nhiều chuyện
- Trò chuyện trước ngày 10 (thon_lat_cat.json:810):
  - Cho em cái bánh, em kể chuyện cái cổng sau.
  - Em ngủ trên xà miếu, thấy hết.
- Từ ngày 10:
  - Anh ơi, mấy ông lạ ngủ ở quán cơm đó.
  - Em không sợ đâu. Em chỉ chạy nhanh thôi.
- Câu riêng (từ ngày 11, thân từ «quen mặt», một lần; đặt cờ `bt_cong`): Đêm qua em thấy ông lý trưởng đứng ở cổng sau, một mình, đợi ai.
  - Manh mối ghi lại: Chuột thấy lý trưởng đứng đợi một mình ở cổng sau lúc nửa đêm.

<a id="nv-cai_cai"></a>
### Cửu Chỉ Cái (`cai_cai`)
- Chỗ ở: Miếu · thon_thanh_ha.json:49 · mô tả lấy từ game/data.js
- Mô tả trên bảng nhân vật: Khất cái đầu, ẩn dật, thực lực vô phẩm.
- Tính nết hiện ra khi đủ quen: chính trực, tinh tường, hào phóng, che chở xóm giềng
- Trò chuyện trước ngày 10 (thon_lat_cat.json:800):
  - (Lão ăn mày chín ngón gõ bát, không nhìn bạn.)
  - Đói thì ai cũng giống nhau.
- Từ ngày 10:
  - Chó sủa nhiều đêm nay. Mà chó thôn này vốn lười.
  - Tay ta thiếu một ngón. Đừng hỏi.

<a id="nv-huyen_lenh"></a>
### Lục Văn Chương (`huyen_lenh`)
- Chỗ ở: Nhà lý trưởng · thon_thanh_ha.json:50 · thon_lat_cat.json:5
- Mô tả trên bảng nhân vật: Lý trưởng, người có quyền nhất thôn. Sợ sinh chuyện.
- Tính nết hiện ra khi đủ quen: tham lam, ái kỷ, tinh tường, sợ phiền
- Trò chuyện trước ngày 10 (thon_lat_cat.json:910):
  - Thôn yên là phúc. Đừng sinh chuyện.
  - Thuế vụ này nộp đúng hạn.
- Từ ngày 10:
  - Nộp đi. Đừng hỏi.
  - Ngươi hỏi nhiều quá.

<a id="nv-su_gia"></a>
### Tiền Bất Nhị (`su_gia`)
- Chỗ ở: Nhà lý trưởng · thon_thanh_ha.json:51 · thon_lat_cat.json:4
- Mô tả trên bảng nhân vật: Sư gia, giữ sổ sách của thôn. Nói năng nhỏ nhẹ, hay hỏi thăm người nghèo.
- Tính nết hiện ra khi đủ quen: mặt nạ «khéo miệng, hay giúp người» (khi chưa lộ); lộ rồi: tà ác, tham lam, âm hiểm, cơ hội
- Trò chuyện trước ngày 10 (thon_lat_cat.json:920):
  - Ăn gì chưa? Một thân một mình, đừng ngại, thiếu thì bảo ta.
  - Cha ngươi hiền. Ta vẫn nhớ.
- Từ ngày 10:
  - Góp lương ta cũng xót. Nhưng ta chỉ là người chép sổ.
  - Dạo này đêm ta mất ngủ. Trong nhà ấy có nhiều chuyện lạ.

<a id="nv-bo_dau"></a>
### Tần Thiết Hổ (`bo_dau`)
- Chỗ ở: Đội tuần · thon_thanh_ha.json:52 · thon_lat_cat.json:6
- Mô tả trên bảng nhân vật: Đội trưởng tuần đinh, tính cứng, ít cười.
- Tính nết hiện ra khi đủ quen: chính trực, thương đệ tử, trọng nghĩa, mộ cường, che chở xóm giềng
- Trò chuyện trước ngày 10 (thon_lat_cat.json:930):
  - Có chứng cứ thì đến. Không thì đừng đến.
  - Đội tuần được mấy người, cộng cả thằng lười ở cổng.
- Từ ngày 10:
  - Ta nghi, nhưng nghi không trói được ai.
  - Đêm nay ta đi tuần thêm vòng.

<a id="nv-do_dau"></a>
### Ngô Dũng (`do_dau`)
- Chỗ ở: Đội tuần · thon_thanh_ha.json:53 · mô tả lấy từ game/data.js
- Mô tả trên bảng nhân vật: Đô đầu binh doanh, trung với triều đình hơn là với huyện lệnh.
- Tính nết hiện ra khi đủ quen: chính trực, mộ cường, đa nghi, dũng cảm
- Trò chuyện trước ngày 10 (thon_lat_cat.json:940):
  - Cầm giáo cho chắc, đừng cầm như cầm cuốc.
  - Hương dũng thiếu người.
- Từ ngày 10:
  - Thư gửi Trấn chưa thấy hồi âm.
  - Nếu có biến, nghe kẻng là chạy ra cổng.

<a id="nv-tuan_dinh"></a>
### Ngô Cẩu (`tuan_dinh`)
- Chỗ ở: Đội tuần · thon_thanh_ha.json:54 · mô tả lấy từ game/data.js
- Mô tả trên bảng nhân vật: Đinh tuần phố chợ, quen ức hiếp người nghèo và ăn tiền của tiểu thương.
- Tính nết hiện ra khi đủ quen: tà ác, hay thù vặt, khinh người, cơ hội, ức hiếp kẻ yếu, táy máy
- Trò chuyện trước ngày 10 (thon_lat_cat.json:950):
  - Qua cổng giờ này phải có chút gì.
  - Ta gác chứ ta có ngủ đâu.
- Từ ngày 10:
  - Đêm lạnh, người gác cũng cần sưởi.
  - Biết ít thì sống lâu.

<a id="nv-trieu_van_kim"></a>
### Triệu Vạn Kim (`trieu_van_kim`)
- Chỗ ở: Nhà Triệu · thon_thanh_ha.json:55 · mô tả lấy từ game/data.js
- Mô tả trên bảng nhân vật: Phú hộ số một. Cha của thiếu gia họ Triệu.
- Tính nết hiện ra khi đủ quen: tham lam, ái kỷ, thương gia đình, hư vinh, sợ phiền
- Trò chuyện trước ngày 10 (thon_lat_cat.json:960):
  - Cần bạc? Nhà ta cho vay, lãi phải chăng.
  - Làm thuê cho ta thì siêng vào.
- Từ ngày 10:
  - Của để trong nhà mới là của.
  - Người khôn biết trả giá cho sự yên.

<a id="nv-ho_tam"></a>
### Hồ Tam (`ho_tam`)
- Chỗ ở: Nhà Triệu · thon_thanh_ha.json:56 · mô tả lấy từ game/data.js
- Mô tả trên bảng nhân vật: Hộ viện đầu của Triệu phủ.
- Tính nết hiện ra khi đủ quen: mộ cường, trọng nghĩa, trung thành
- Trò chuyện trước ngày 10 (thon_lat_cat.json:970):
  - ...
  - Chủ dặn không tiếp người lạ.
- Từ ngày 10:
  - Đỡ đòn không phải để thắng. Để người sau lưng kịp chạy.
  - Chiều ta bận.

<a id="nv-tieu_dau"></a>
### Mã Trấn Viễn (`tieu_dau`)
- Chỗ ở: Đoàn tiêu · thon_thanh_ha.json:57 · mô tả lấy từ game/data.js
- Mô tả trên bảng nhân vật: Tiêu đầu Vạn An tiêu cục.
- Tính nết hiện ra khi đủ quen: chính trực, trọng nghĩa, hào phóng, dũng cảm
- Trò chuyện trước ngày 10 (thon_lat_cat.json:980):
  - Đường lên Trấn ba ngày, nếu không ai cản.
  - Chuyến này mà mất nữa là ta bán ngựa.
- Từ ngày 10:
  - Khúc quanh dưới núi có mắt.
  - Ngươi muốn lên Trấn? Đủ sức đã.

<a id="nv-tlh_bang"></a>
### Giang Bát (`tlh_bang`)
- Chỗ ở: Bang Thanh Long · thon_thanh_ha.json:58 · mô tả lấy từ game/data.js
- Mô tả trên bảng nhân vật: Bang chủ Thanh Long Hội.
- Tính nết hiện ra khi đủ quen: tà ác, ái kỷ, âm hiểm, hư vinh, ức hiếp kẻ yếu
- Trò chuyện trước ngày 10 (thon_lat_cat.json:990):
  - Chợ này ai che mưa che nắng cho? Bang ta.
  - Người biết điều thì sống dễ.
- Từ ngày 10:
  - Thời buổi loạn, phí cũng phải lên.
  - Bến sông bỏ phí quá.

<a id="nv-tlh_dau"></a>
### Lý Tam Đao (`tlh_dau`)
- Chỗ ở: Bang Thanh Long · thon_thanh_ha.json:59 · mô tả lấy từ game/data.js
- Mô tả trên bảng nhân vật: Đầu mục của Thanh Long Hội.
- Tính nết hiện ra khi đủ quen: tà ác, nóng nảy, hiếu thắng, khinh người, ức hiếp kẻ yếu
- Trò chuyện trước ngày 10 (thon_lat_cat.json:1000):
  - Nhìn gì?
  - Cuối tuần ta qua thu.
- Từ ngày 10:
  - Lò rèn nhà bên làm ăn được chứ?
  - Thằng nhỏ võ đường nợ ta đấy.

<a id="nv-boss"></a>
### Quan Cuồng (`boss`)
- Chỗ ở: Hắc Phong Trại · thon_thanh_ha.json:60 · thon_lat_cat.json:8
- Mô tả trên bảng nhân vật: Đại trại chủ Hắc Phong Trại. Thân cứng như đồng.

<a id="nv-nhi_dau"></a>
### Quan Nhị (`nhi_dau`)
- Chỗ ở: Hắc Phong Trại · thon_thanh_ha.json:61 · thon_lat_cat.json:9
- Mô tả trên bảng nhân vật: Nhị đầu lĩnh Hắc Phong Trại, anh ruột trại chủ.

<a id="nv-quan_su"></a>
### Mạc Tiên Sinh (`quan_su`)
- Chỗ ở: Hắc Phong Trại · thon_thanh_ha.json:62 · thon_lat_cat.json:7
- Mô tả trên bảng nhân vật: Người của trại. Ít ai thấy mặt.

### Câu than khi đang bị vòi tiền (thêm sau câu trò chuyện)
*Nguồn:* thon_lat_cat.json:7744

- Hắn lại tới vòi. Sạp hàng được mấy đồng đâu.
- Hôm nọ nó lật cả sạp của ta. Chẳng ai nói được câu nào.

### Trạng thái trên thẻ nhân vật (người đang làm gì)
*Nguồn:* thon_lat_cat.json:7384

- nghỉ ở nhà
- la cà chuyện trò
- đang kể chuyện
- đi để mắt xóm giềng
- đang kiếm chuyện
- lảng vảng ngó nghiêng

### Tên sạp (dùng trong câu lật sạp / dựng lại)
- Mạc Phú: tiệm gạo
- Trương Đồ: sạp thịt
- Ông Tạ: tiệm tạp hoá
- Cô Lan: quầy ngọc
- Bà Sáu: gánh rượu
- Bà lang Hà: sạp thuốc lá

### Tên mọi nét tính cách có thể hiện
chính trực, tà ác, trọng nghĩa, nhân từ, tàn bạo, âm hiểm, dũng cảm, nhút nhát, hiếu thắng, nóng nảy, nhẫn nại, tham lam, ham võ công, hào phóng, hư vinh, ái kỷ, khinh người, mộ cường, cơ hội, đa nghi, tinh tường, hay thù vặt, trung thành, cuồng tín, bảo thủ bản môn, thương đệ tử, thương gia đình, cần cù, phóng túng, tò mò, cầu đạo, cô độc, che chở xóm giềng, nhiều chuyện, ức hiếp kẻ yếu, sợ phiền, táy máy

<a id="dia-diem"></a>

## 10. Địa điểm và việc làm

*Nguồn việc:* thon_lat_cat.json:5758 · địa điểm: thon_thanh_ha.json:14 · luật: thon.js:387–451.

<a id="noi-nha"></a>
### Nhà mình (cạnh lò rèn) (`nha`)
- Sự kiện ở đây: [SG2 Người gõ cửa đêm](#sk-SG2) · [Z_thu1 Bang tới thu tiền (đợt 1)](#sk-Z_thu1) · [Z_thu2 Bang tới thu tiền (đợt 2)](#sk-Z_thu2) · [Z_thu3 Bang tới thu tiền (đợt 3)](#sk-Z_thu3) · [Z_dich Ôn dịch](#sk-Z_dich) · [Z_dem1 Kẻ đột nhập ban đêm](#sk-Z_dem1) · [Z_luong Trại đòi lương lần nữa](#sk-Z_luong) · [Z_chay Hoả hoạn](#sk-Z_chay) · [Z_dem2 Kẻ đột nhập ban đêm](#sk-Z_dem2) · [Z_dem3 Thích khách](#sk-Z_dem3)
- **Tĩnh toạ** (`tinh_toa`, thon_lat_cat.json:5760) — mô tả: «Tinh thần, Bền bỉ»
- **Đánh bao cát sau nhà** (`dung_than`, thon_lat_cat.json:5770) — mô tả: «Sức mạnh, Thể chất (hiệu quả bằng 2/3 võ đường)» · buổi Sáng, Trưa, Chiều, Tối
- **Nằm dưỡng sức** (`nghi`, thon_lat_cat.json:5786) — mô tả: «hồi khí huyết»

<a id="noi-cho"></a>
### Chợ thôn (`cho`)
- Sự kiện ở đây: [T1 Gánh rượu lên núi](#sk-T1) · [H12 Sổ nợ ông Tạ](#sk-H12) · [H13 Hàng thịt chỉ điểm](#sk-H13) · [H16 Phản trong bang](#sk-H16) · [BL1 Nước sôi bên giường đẻ](#sk-BL1) · [BL2 Cao thuốc ủ lâu](#sk-BL2) · [BL3 Chuyện bà biết](#sk-BL3)
- **Mua một đấu gạo** (`mua_gao`, thon_lat_cat.json:5976) — mô tả: «mỗi ngày ăn một đấu» · buổi Sáng, Trưa, Chiều
- **Bán thịt rừng cho Trương Đồ** (`ban_thit`, thon_lat_cat.json:5988) — mô tả: «12 bạc» · buổi Sáng, Trưa, Chiều
- **Khuân vác thuê** (`khuan_vac`, thon_lat_cat.json:6001) — mô tả: «Sức mạnh, Bền bỉ; được công» · buổi Sáng, Trưa, Chiều
- **Theo bà lang đi thăm nhà** (`theo_ba_lang`, thon_lat_cat.json:6019) — mô tả: «Cảm giác, Tinh thần; được công nhỏ» · buổi Sáng, Trưa; cần Bà lang Hà

<a id="noi-quan"></a>
### Quán rượu Túy Tiên (`quan`)
- Sự kiện ở đây: [H14 Cơm nợ](#sk-H14) · [T2 Khách trọ không ghi sổ](#sk-T2) · [H18 Giá của một tin](#sk-H18)
- **Mua tin của Âu Dương Tú** (`mua_tin`, thon_lat_cat.json:6225) — mô tả: «nghe trước một mối nguy, rõ ngày» · buổi Trưa, Chiều, Tối, Đêm; cần Âu Dương Tú; giá 12 bạc
- **Ngồi nghe khách nói chuyện** (`nghe_quan`, thon_lat_cat.json:6240) — mô tả: «Cảm giác; may thì nghe được điềm» · buổi Trưa, Tối

<a id="noi-thuoc"></a>
### Nhà thuốc Bạch (`thuoc`)
- Sự kiện ở đây: [H8 Dấu dịch](#sk-H8) · [H9 Người bệnh trong buồng](#sk-H9) · [LN1 Quyển sổ thuốc rối](#sk-LN1) · [LN2 Nước sôi và buồng riêng](#sk-LN2) · [LN3 Bài thở nhà Bạch](#sk-LN3) · [H10 Linh Nhi muốn đi](#sk-H10)
- **Giã thuốc phụ thầy** (`gia_thuoc`, thon_lat_cat.json:5928) — mô tả: «Cảm giác, Tinh thần; được công» · buổi Sáng, Trưa, Chiều; cần Bạch Hồi Xuân
- **Nhờ chữa thương** (`chua`, thon_lat_cat.json:5951) — mô tả: «hồi đầy khí huyết» · cần Bạch Hồi Xuân; giá 8 bạc
- **Mua Cao Bổ Huyết** (`mua_cao`, thon_lat_cat.json:5960) — mô tả: «cần để đột phá» · buổi Sáng, Trưa, Chiều, Tối; giá 30 bạc

<a id="noi-vo"></a>
### Võ đường họ Lôi (`vo`)
- Sự kiện ở đây: [H5 Con nợ nhà họ Lôi](#sk-H5) · [H6 Thầy thổ huyết](#sk-H6) · [H7 Trận khoẻ lại](#sk-H7) · [LC1 Sổ tập và nhịp nghỉ](#sk-LC1) · [LC2 Hơi thở trong đòn](#sk-LC2) · [LC3 Bài quyền của võ đường](#sk-LC3)
- **Đánh mộc nhân** (`moc_nhan`, thon_lat_cat.json:5847) — mô tả: «Sức mạnh, Thể chất» · buổi Sáng, Chiều, Tối; cần Lôi Chấn Sơn; giá 2 bạc
- **Đứng tấn** (`dung_tan`, thon_lat_cat.json:5868) — mô tả: «Thể chất, Bền bỉ» · buổi Sáng, Chiều; cần Lôi Chấn Sơn; giá 2 bạc
- **Đấu tập với Tiểu Hổ** (`dau_tap`, thon_lat_cat.json:5888) — mô tả: «Thân pháp, Cảm giác» · buổi Chiều, Tối; cần Lôi Tiểu Hổ; giá 2 bạc
- **Xin học quyền** (`hoc_quyen`, thon_lat_cat.json:5909) — mô tả: «học Thái Tổ Trường Quyền» · buổi Sáng; cần Lôi Chấn Sơn; giá 35 bạc; miễn phí khi thân với Lôi Chấn Sơn từ mức «bạn»

<a id="noi-ren"></a>
### Lò rèn lão Cố (`ren`)
- Sự kiện ở đây: [H1 Sắt tốt cho lò](#sk-H1) · [H2 Món nợ tới hạn](#sk-H2) · [H3 Lửa lò sáng đêm](#sk-H3) · [CR1 Màu lửa và nước tôi](#sk-CR1) · [CR2 Gập sắt, thổi hơi kép](#sk-CR2) · [CR3 Chiếc chùy của lão](#sk-CR3)
- **Quai búa phụ lò** (`quai_bua`, thon_lat_cat.json:5795) — mô tả: «Sức mạnh, Bền bỉ, Cảm giác; được công» · buổi Sáng, Trưa, Chiều; cần Cố Thiết Chùy
- **Xin học giáo** (`hoc_thuong`, thon_lat_cat.json:5819) — mô tả: «học Hồng Anh Thương» · buổi Sáng, Chiều; cần Cố Thiết Chùy; (có cờ `on_co` (H1 «Cho mượn»; H1 «Ra mỏ cũ đào thay»; H2 «Đứng chắn»; …)) HOẶC (thân với Cố Thiết Chùy từ mức «bạn»)

<a id="noi-lytruong"></a>
### Nhà lý trưởng (`lytruong`)
- Sự kiện ở đây: [C2 Lệnh góp lương](#sk-C2) · [SG1 Chén trà của sư gia](#sk-SG1) · [SGC1 Sổ phụ chép riêng](#sk-SGC1) · [SGC2 Phong thư cổng sau](#sk-SGC2) · [SGC3 Ăn cả hai đầu](#sk-SGC3)
- **Chép sổ thuê** (`chep_so`, thon_lat_cat.json:6180) — mô tả: «Cảm giác, Tinh thần» · buổi Sáng, Trưa, Chiều
- **Lý trưởng hộ pháp, vận tâm pháp** (`ho_phap`, thon_lat_cat.json:6202) — mô tả: «chỉ buổi tối; ông ngồi canh sau lưng» · buổi Tối; cần Lục Văn Chương; có cờ `minh_oan` (C4 «Gặp riêng lý trưởng, đưa trang sổ ra hỏi») · đã có tâm pháp

<a id="noi-trieu"></a>
### Nhà phú hộ Triệu (`trieu`)
- Sự kiện ở đây: [H4 Hai người lính cũ](#sk-H4) · [N12 Giá của sự yên ổn](#sk-N12)
- **Làm thuê cho nhà Triệu** (`lam_thue`, thon_lat_cat.json:6160) — mô tả: «nhiều bạc, mất lòng người nghèo» · buổi Sáng, Chiều

<a id="noi-mieu"></a>
### Miếu Thổ Địa (`mieu`)
- Sự kiện ở đây: [C4 Trang sổ có dấu tay](#sk-C4) · [C6 Họp thôn](#sk-C6) · [H15 Lời thề chín ngón](#sk-H15) · [N13 Chín ngón chỉ đường](#sk-N13)
- **Ngồi cạnh bếp ăn mày** (`ngoi_nghe`, thon_lat_cat.json:6041) — mô tả: «Tinh thần; nghe chuyện» · buổi Tối, Đêm
- **Nấu nồi cháo cho cả miếu** (`cho_com`, thon_lat_cat.json:6061) — mô tả: «tốn một đấu gạo; lòng người» · buổi Trưa, Tối

<a id="noi-cong"></a>
### Cổng thôn và luỹ tre (`cong`)
- Sự kiện ở đây: [T3 Tiền qua cổng](#sk-T3) · [C3 Người đi cổng sau](#sk-C3) · [H17 Cứu viện bị từ chối](#sk-H17) · [TH1 Bảng ca tuần](#sk-TH1) · [TH2 Khám chỗ xảy ra chuyện](#sk-TH2) · [TH3 Hồ sơ không ai thấy](#sk-TH3)
- **Đi tuần cùng Tần bổ đầu** (`tuan_dinh_di`, thon_lat_cat.json:6258) — mô tả: «Cảm giác, Thân pháp; được công nhỏ» · buổi Chiều; cần Tần Thiết Hổ

<a id="noi-ruong"></a>
### Ruộng lúa ven thôn (`ruong`, ngoài luỹ)
- Sự kiện ở đây: [N1 Nước lên mất lúa](#sk-N1) · [N2 Trâu bị dắt đi](#sk-N2)
- **Làm đồng thuê** (`vac_dat`, thon_lat_cat.json:6078) — mô tả: «Sức mạnh, Bền bỉ; được gạo» · buổi Sáng, Chiều

<a id="noi-ben"></a>
### Bến sông (`ben`, ngoài luỹ)
- Sự kiện ở đây: [N3 Con đò thủng](#sk-N3) · [N4 Hàng lạ ban đêm](#sk-N4)
- Không có việc: «Ở đây chỉ có người để chuyện trò.» (nếu cũng không có sự kiện đang mở)

<a id="noi-go"></a>
### Gò mả (`go`, ngoài luỹ)
- Sự kiện ở đây: [N11 Mả không bia](#sk-N11) · [H11 Kho gạo ở gò](#sk-H11)
- Không có việc: «Ở đây chỉ có người để chuyện trò.» (nếu cũng không có sự kiện đang mở)

<a id="noi-rung"></a>
### Rừng Thanh Phong (`rung`, ngoài luỹ)
- Sự kiện ở đây: [N5 Sói xuống bìa rừng](#sk-N5) · [H19 Phó trại một mình](#sk-H19) · [N6 Cây sâm và đứa con](#sk-N6)
- **Hái thuốc** (`hai_thuoc`, thon_lat_cat.json:6096) — mô tả: «Cảm giác; bán được» · buổi Sáng, Trưa, Chiều
- **Đi săn** (`san`, thon_lat_cat.json:6114) — mô tả: «đánh thú; được thịt» · buổi Sáng, Chiều, Tối

<a id="noi-mo"></a>
### Mỏ cũ Hồng Sơn (`mo`, ngoài luỹ)
- Sự kiện ở đây: [N8 Sập mỏ](#sk-N8) · [N7 Cửa hầm bị lấp](#sk-N7)
- **Đào quặng** (`dao_quang`, thon_lat_cat.json:6140) — mô tả: «Sức mạnh; bán được» · buổi Sáng, Trưa, Chiều

<a id="noi-duong"></a>
### Đường lên Trấn (`duong`, ngoài luỹ)
- Sự kiện ở đây: [C1 Xác người đưa thư](#sk-C1) · [N9 Chặn đường đoàn tiêu](#sk-N9) · [N10 Đoàn tiêu trở lại](#sk-N10)
- Không có việc: «Ở đây chỉ có người để chuyện trò.» (nếu cũng không có sự kiện đang mở)

<a id="noi-trai"></a>
### Hắc Phong Trại (`trai`, ngoài luỹ)
- Sự kiện ở đây: [C5 Con tin trên trại](#sk-C5) · [C7 Đường lên trại](#sk-C7) · [C10 Đốt kho lương trại](#sk-C10)
- Không có việc: «Ở đây chỉ có người để chuyện trò.» (nếu cũng không có sự kiện đang mở)

### Tin vặt (khi nghe ngóng mà không được tin gì về mối nguy)
*Nguồn:* thon_lat_cat.json:6280

- Người ta bảo đêm rằm trại hay xuống dò.
- Bang Thanh Long cho vay không cần giấy, đòi thì cần máu.
- Thanh hao trong rừng chỉ còn ở khe tối.
- Đoàn tiêu họ Mã đang gom tiền đền, không còn người thuê thêm.
- Ngô Cẩu đêm nào cũng ngủ ở cổng, đúng canh ba.
- Nhà Triệu dạo này đánh xe đêm.

Tên mối nguy đêm công trong Sổ / lời báo tin (thon_lat_cat.json:7250): «Trại chủ sẽ tự xuống thôn»

<a id="he-thong"></a>

## 11. Thông báo hệ thống, sổ sáng, tương tác

### 11.1. Sổ sáng (hộp «Sáng ngày {ngày}»)
*Nguồn:* thon.js:342–376 · song.js:22–58 · ui.js:59–61
- Câu đầu: «Trong chum còn {số} đấu gạo.» (dưới 2 đấu thêm « Phải lo ngay.»)
- Thức khuya: «Thức tới khuya, người nặng như đeo đá.»
- Hết gạo: «Hết gạo. Bạn đi ngủ với cái bụng rỗng.»
- Đói lâu: «Đói đã nhiều ngày. Thêm một đêm nữa có thể không dậy được.»
- Tiệm gạo đóng: «Tiệm gạo không mở: chợ không có gạo mới.»
- Chợ cạn: «Chợ chỉ còn {số} đấu gạo, giá đội lên.» / «Chợ không còn hạt gạo nào.» / «Gạo ở chợ vơi dần (còn {số} đấu). Nhà lo xa đã bắt đầu trữ.»
- Đầu giai đoạn «Siết» (ngày 10): «Từ hôm nay trong thôn không ai còn cười to. Có tin lý trưởng sắp gọi họp.»
- Đầu giai đoạn «Rạn» (ngày 18): «Giá gạo lại nhảy. Nhà nào cũng cài then trước khi trời tối.»
- Ngày mở đánh trại (26): «Từ hôm nay tới trước đêm trại xuống, ai đủ sức và biết đường tắt có thể đánh lên trại trước (xem ở cổng thôn).»
- Đầu giai đoạn «Trước bão» (ngày 27): «Người già bắt đầu đưa trẻ vào miếu ngủ. Ra khỏi luỹ giờ là đánh cược.»
- «Điềm: {câu điềm}» (hai ngày trước tai hoạ / lùng sục)
- «⚠ Ngoài luỹ có dấu lâu la đi lùng.»
- «⚠ Trại đang gom người: {số} đêm nữa chúng xuống.»
- «Còn {số} đêm nữa trại xuống.»
- Chuyện bỏ lỡ: «{câu bỏ lỡ} ({các thay đổi})»
- Tên 4 giai đoạn (thanh trên): «Yên», «Siết», «Rạn», «Trước bão». Năm buổi: «Sáng», «Trưa», «Chiều», «Tối», «Đêm».

### 11.2. Dòng thay đổi hiện dưới hộp thoại
*Nguồn:* thon.js:27–36, 203–227, 434–443, 491–530, 547
- «+{số} bạc» / «−{số} bạc» · «+{số} đấu gạo» / «−{số} đấu gạo» · «−1 đấu gạo» · «−1 thịt rừng» · «+10 bạc»
- «khí huyết hồi» / «khí huyết hao»
- «{chỉ số} +{số}» (Sức mạnh, Thân pháp, Thể chất, Bền bỉ, Cảm giác, Tinh thần)
- «{tên}: muốn thân hơn phải qua chuyện riêng»
- «{tên} ▲» / «{tên} ▼» / «{tên} ▲▲», kèm « ({mức})» khi đổi mức: ghét, lạ, quen mặt, bạn, hảo hữu
- «Được «Chùy Cố gia»: đòn đánh nặng hơn»
- «Được «Bài thở nhà Bạch»: khí huyết dày hơn, đêm hồi nhanh hơn»
- «{tên} nợ bạn một ân»
- «{tên} đã chết» / «{tên} không còn ở thôn» / «{tên} bị trói giam» / «{tên} bị thương nặng»
- «+{số} thịt rừng» / «+{số} Cao Bổ Huyết» · «−1 Cao Bổ Huyết»
- «Lên {cảnh giới}» · «Học được «{võ kĩ}»» · «Được tâm pháp «{tâm pháp}»»
- «thêm một manh mối» · «ghi thêm vào Sổ thiên cơ» · «vận tâm pháp {n}/{cần}»
- «đêm công dời sang ngày {n}» / «trại sẽ kéo xuống sớm hơn» / «trại còn nán lại thêm»

### 11.3. Làm việc: câu kết quả, lý do bị khoá, dòng mô tả
*Nguồn:* thon.js:393–451

**Mức nguy ngoài luỹ** (đầu trang địa điểm, có ⚠)
- «Lâu la đang lùng: ra đây làm việc rất dễ đụng chúng.»
- Theo giai đoạn: «Đường ngoài luỹ còn tương đối yên.» · «Ngoài luỹ đã có kẻ chặn đường.» · «Ngoài luỹ nguy hiểm: cướp và thám tử trại.» · «Ra khỏi luỹ lúc này là đánh cược mạng.»

**Bị phục khi đi làm** (tiêu đề «Bị chặn đường»)
- «Toán lùng sục ập ra từ bụi rậm.» / «Có kẻ chặn đường.»
- Thua: «Bạn thua, bị lột sạch những gì mang theo.»
- Thắng khi đi săn: «Đánh lui được chúng thì cũng hết buổi.»
- Thắng: «Đánh lui được, bạn làm tiếp việc dở.»
- Sổ: «{Lâu la lùng sục ngoài thôn / Bị chặn đường}: ở {nơi}»

**Kết quả việc**
- Đi săn thua: «Bạn thua và phải bỏ chạy về.»
- Săn nhiều mà không bán cho Trương Đồ: **Trương Đồ:** Săn được mà không qua hàng ta? Được. Ta nhớ.
- Học chiêu: «Bạn học được «{võ kĩ}».»
- Hái được sâm: «Trong gùi có một củ sâm nhỏ, bán được thêm.»
- Nghe ngóng: «{mối nguy} vào ngày {n}.» (tin chắc) / «{mối nguy} quanh ngày {n}.» (tin đồn) / «Có người bảo ở {nơi} đang có chuyện.» / một câu tin vặt
- Làm xong không có gì đáng kể: hộp hiện «{tên việc}.»

**Lý do việc bị khoá**
- «sạp thịt đang nghỉ» · «cần {số} bạc» · «{tên} không còn đây» · «{tên} đang bị thương» · «{tên} không muốn thấy mặt bạn» · «cần {điều kiện}» · «đã học» · «chưa có tâm pháp» · «chỉ làm được lúc {buổi}» · «hôm nay hết suất» · «{tên} không còn bạc trả công» · «chợ hết gạo» · «Trương Đồ không mua thêm hôm nay» · «đã vận đủ» · «không đủ gạo» · «không có gì để bán» · «không bị thương» · «thương quá nặng, phải dưỡng»

**Dòng mô tả việc ghép:** «[{loại hành động}] · {mô tả} · tốn hai buổi · còn {n} suất · chợ còn {n} · tốn {n} bạc · hiệu quả ×{n} theo quan hệ · công {n} bạc · đấu {địch}: bạn {đánh giá} · không tốn buổi»
Loại hành động: Tĩnh toạ tu luyện, Luyện võ, Làm việc, Hái thuốc, Nghe ngóng tin tức, Giao du, Nghỉ ngơi.

**Đánh giá sức trận:** «chắc tay», «nhỉnh hơn nó», «ngang ngửa», «yếu thế», «gần như không có cửa».

**Chữ điều kiện «cần: …»:** «phải biết trước», «{số} bạc», «{số} đấu gạo», «{chỉ số} {số}», «{tên}: {mức}», «{cảnh giới}», «đủ {n} chỗ khiến bạn ngờ trang sổ (đang có {m})», nối bằng « hoặc » / « · ».

### 11.4. Tương tác với người
*Nguồn:* thon.js:466–517 · ui.js:259–261. Tiêu đề hộp = chỗ ở của người đó.

| Nút | Dòng phụ | Câu đáp |
|---|---|---|
| Biếu một đấu gạo | không tốn buổi | **{tên}:** Ngươi có lòng. |
| Biếu thịt rừng | không tốn buổi | **{tên}:** Ngươi có lòng. |
| Biếu {số} bạc | không tốn buổi · tuỳ người mà nhận | Thường: «Ngươi có lòng.» · Người chính trực: «Cất đi. Ta không nhận bạc không rõ cớ.» · Người tham: «(cất vội vào tay áo) Biết điều đấy.» |
| Phụ một tay | tốn một buổi · thân hơn, hay nghe được chuyện | **Dẫn chuyện:** Bạn phụ {tên} cả buổi, việc vặt không tên. (có thể thêm: **{tên}:** Tiện đây nói ngươi hay: {tin mối nguy}) |
| Xin tỉ thí | tốn một buổi · {cảnh giới} · bạn {đánh giá} | thắng: «Khá. Hôm nay ta thua.» · thua: «Còn hở sườn. Mai lại tới.» |
| Hỏi đỡ gạo | +{số} đấu · mất chút mặt mũi | **{tên}:** Cầm lấy. Nhà nào cũng có lúc. |

Lý do khoá: «lúc này không được», «đang ngủ», «khuya rồi», «hôm nay đã biếu», «hết gạo», «không đủ bạc», «người ta không muốn», «đang nằm nhà», «hôm nay đã phụ», «phải quen mặt», «đang bị thương», «hôm nay đã đấu», «phải là bạn», «nhà người ta cũng thiếu», «trong chum còn gạo», «vừa xin gần đây».

### 11.5. Trò chuyện: câu đặc biệt
*Nguồn:* thon.js:519–532
- Đang ngủ: «Cửa đã cài, trong nhà tắt đèn.»
- Bị ghét: **{tên}:** (quay mặt đi, không đáp)
- Bị thương nặng: **{tên}:** (nằm nghiêng, nói không ra hơi) ... về đi, để ta nằm.
- Báo tin: **{tên}:** Này, ta nghe được chuyện này... {tin mối nguy}

### 11.6. Đột phá
*Nguồn:* thon.js:534–552
- Điều kiện hiện ở bảng Bản thân: «{chỉ số} {số}» · «Cao Bổ Huyết hoặc thịt rừng» / «Cao Bổ Huyết» · «Có tâm pháp nhập môn (chưa ai trong thôn chịu dạy bạn)» · «Được hộ pháp vận tâm pháp {n}/{cần}» · «{tên} còn khoẻ và chịu nhìn mặt bạn (quen mặt)»
- Thành công: «Gân cốt kêu một lượt. Bạn bước vào {cảnh giới}.»
- Khi lên Luyện Cốt: **Lôi Chấn Sơn:** Bước sau ta không dạy được. Phải có tâm pháp mới giữ nổi một hơi, mà ta không có thứ ấy.
- Hụt: «Khí huyết xộc ngược. Lần này không qua được.»
- Sổ: «Đột phá: thành {cảnh giới}» / «Đột phá: hụt»

### 11.7. «Chuyện đã qua» (nhật ký ở bảng Bản thân)
*Nguồn:* thon.js:38 và các nơi gọi `nhat`. Dạng «N{ngày} {buổi}: …»
- «Thắng {địch}.» / «Thua {địch}.»
- «{tên sự kiện}: {lựa chọn}.»
- «{tên việc}.»
- «Biếu {tên} {số bạc / một đấu gạo / thịt rừng}.»
- «Phụ {tên} một buổi.»
- «Đột phá lên {cảnh giới}.» / «Đột phá hụt.»
- «Đêm lâu la dò thôn.» · «Đêm công.» · «Đánh lên Hắc Phong Trại.»
- «Đi quanh thôn chuyện trò.» (trong mô phỏng)
- «Tỉnh lại sau mô phỏng {n} ngày.» (chết trong đó thêm « (đã chết trong đó)»)
- Mọi dòng sổ sáng cũng được ghi lại.

<a id="mo-phong"></a>

## 12. Mô phỏng và Sổ thiên cơ

### 12.1. Hộp đặt mô phỏng
*Nguồn:* ui.js:134–147 · thon.js:776–797
- Tiêu đề: «Sổ thiên cơ»
- «Chạy trước tối đa {n} ngày trên một bản sao. Trong đó bạn tự sống, tự quyết theo tính cách ({tính cách}), hướng và lằn ranh đã đặt. Tỉnh lại ở đúng lúc này, giữ những điều đã biết và chọn **một** phần thưởng. Chết trong đó không mất thưởng. Đi càng xa, vận càng xấu.»
- «Giá {n} bạc · mỗi ngày một lần.»
- Mục «Hướng (tối đa ba, bấm trước là hướng chính)»: Tu luyện · Luyện võ · Hái thuốc, săn thú · Nghe ngóng · Giao du · Làm thuê · Dưỡng thương
- Mục «Lằn ranh»: «Không đánh kèo yếu» · «Giữ lại ít nhất 20 bạc» · «Không làm hại người đã là bạn»
- «Dừng ở việc lớn để tôi chọn» («chuyện riêng, việc mạch chính, đêm lâu la, đêm công, đánh trại»)
- Nút: «Bắt đầu mô phỏng» / «Chọn ít nhất một hướng» · «Thôi»
- Nút mô phỏng bị khoá: «đang mô phỏng», «lúc này không được», «hôm nay đã dùng», «cần {n} bạc»

### 12.2. Trong mô phỏng
*Nguồn:* ui.js:149–166
- Thanh trên: «MÔ PHỎNG · ngày {n} (xem tới ngày {m})» · «Khí huyết {n}%» · «{n} bạc · {m} gạo» · nút «Tỉnh lại ngay»
- Hộp «Mô phỏng · những ngày trôi qua», «…và {n} việc trước đó.», nút «Tiếp»
- Khi dừng hỏi: tiêu đề thêm «Mô phỏng · »; nút «Bỏ qua chuyện này» / «Chưa đi»

### 12.3. Lý do tự quyết (dòng «vì …» trong biến cố)
*Nguồn:* thon.js:815–897, 959
- «tính {nét}: {điều}» · «hướng {hướng}: {điều}»
- {điều}: «dám đánh», «được lòng người», «chịu làm phiền người khác», «có lợi», «không tiếc của», «rèn được mình», «biết thêm chuyện», «học được thứ mới», «người ta mang ơn», «tránh nguy», «thôn thêm sức»
- «lợi rõ», «thiệt», «cửa thắng khá», «cửa thắng thấp», «ít hại nhất», «đã biết trước», «học được thứ mới», «thôn thêm sức», «đường êm», «chỗ đó chưa có ai giữ», «đã có người giữ», «dứt được trại», «giữ được thôn», «giữ được người», «giữ được mạng», «giữ được gạo nhà», «êm chuyện», «cãi được»
- «không còn lối nào giữ được lằn ranh «{lằn ranh}»» · «lối nào cũng chạm lằn ranh «{lằn ranh}»» · «thấy không đáng một buổi»
- «cửa thắng khá, đang khoẻ» · «đang bị thương» · «tính nghĩa khí, không đứng nhìn được; chắc thắng»
- Biến cố: «chưa đi», «bỏ qua»

### 12.4. Tỉnh lại, phần thưởng
*Nguồn:* ui.js:167–177 · thon.js:905–938
- Tiêu đề «Tỉnh lại». «**Bạn đã chết trong đó:** {câu chết}» hoặc «Bạn đã sống thêm {n} ngày trong đó.»
- «Số buổi đã dùng: {liệt kê}» · mục «Biến cố» · «Không có biến cố nào.»
- «Tất cả được chép vào Sổ thiên cơ. Chọn một thứ mang về:» / «Tất cả được chép vào Sổ thiên cơ. Không mang được gì khác về.»
- Thưởng:
  - «Cảnh giới: {cảnh giới}» — «ngoài đời chưa có tâm pháp nên chỉ giữ được tới đây» / «nhận thẳng, không cần thuốc»
  - «Cảnh giới: chưa mang về được» — «phải có tâm pháp ngoài đời trước»
  - «Võ kĩ: {tên}» — «nhớ lại đường đi của chiêu»
  - «Bài thở nhà Bạch» — «khí huyết dày hơn, đêm hồi nhanh hơn»
  - «Cảm ngộ thân thể» — «{chỉ số} +{số}, …»
- Nút «Tỉnh lại» khi không có thưởng.

### 12.5. Sổ thiên cơ
*Nguồn:* ui.js:132–133, 179–191 · thon.js:40, 317–329, 696–697
- «Còn {n} đêm nữa trại xuống.» / «Đêm nay trại xuống.» / «Chưa rõ bao giờ trại xuống.»
- Mục «Sắp tới»: «Ngày {n} (hôm nay) · biết chắc / nghe đồn · ⚠ {tên} mới»
- Trống: «Chưa biết gì. Hỏi người quen, ngồi quán, ngồi miếu, hoặc chạy mô phỏng.»
- Mục «Kẻ đang nhắm bạn»: «{tên hoặc Chưa rõ ai} · đã ra tay {n} lần · đang bị giam», «Mầm chuyện: {…}»
- «Điều đã biết nay đã qua ({n})»: «bạn đã xử: {lựa chọn}», «đã trôi qua không có bạn», «không xảy ra», «đã qua»
- Tên mặc định: «Chỗ bạn đã chết trong mô phỏng»
- «Biến cố ngoài đời ({n})»: «N{ngày} {buổi} · {tên}: {lựa chọn} — thắng {địch} / thua {địch}», «vì {lý do}»; thay đổi sau khi bỏ qua: «sau đó (N{ngày}): {…}»; chọn «không ai can thiệp»
- «Những lần mô phỏng ({n})»: «Lúc ngày {n} · {hướng} · {m} ngày · chết trong đó», «Số buổi: {…}», «Mang về: {…}», «Chưa lần nào.»
- Nút «Đóng»

<a id="giao-dien"></a>

## 13. Chữ giao diện

*Nguồn:* thon.html · ui.js · thon.js:112–117, 169

### 13.1. Màn đầu
- Tiêu đề trang: «Thôn Thanh Hà — lát cắt»; trên màn: «Thôn Thanh Hà»
- «Chặng đầu: **sống tới đêm trại chủ tự xuống**, chừng ngày {35}, sớm hay muộn tuỳ chuyện trong thôn. Mỗi ngày năm buổi: sáng, trưa, chiều, tối, đêm. Việc nặng tốn hai buổi; thức làm đêm thì hồi sức kém. Tai hoạ tìm đến nhà; ra khỏi luỹ càng về sau càng dễ mất mạng.»
- «Biết trước thì có đường tránh: nghe điềm, hỏi người quen, ngồi quán, hoặc mở sổ thiên cơ chạy mô phỏng.»
- «Ăn mỗi đêm một đấu gạo. Thua trận khó khi đang bị thương nặng là chết. Số liệu và nhịp ngày đều tạm.»
- Nút «Tiếp tục (ngày {n})» · «Vào ván»

### 13.2. Thanh trên và bản đồ
- «Ngày {n} · {buổi}» · «còn {n} đêm» / «đêm nay» · «Khí huyết {n}%» · «{n} bạc» · «{n} đấu gạo» · «chợ: {n} đấu · {m} bạc» (chú giải «Gạo còn bán ở chợ»)
- Nút: «Mô phỏng · {n} bạc», «Sổ thiên cơ ({n})», «Nhân vật», «Bản thân», «Đi ngủ», «Đợi hết buổi», «Đi ngủ sớm»
- Bản đồ: «vắng», dấu «!» (có chuyện), «⚠» (nguy)

### 13.3. Trang địa điểm và hộp thoại
- «← Bản đồ thôn» · «👥 Người ở đây ({n})» · «vắng» · «👤 {tên}» + «{mức} · ❖ có chuyện riêng» · «❗ {tên sự kiện}» · «⚔ Đánh lên Hắc Phong Trại»
- Nút hộp thoại: «Tiếp ({i}/{n})», «Tiếp», «Xong», «Để sau», «Đóng»; nút khoá «cần: {…}»; câu trống «…»

### 13.4. Bảng một người
- «Tính nết: {…}» hoặc «… (chưa đủ quen)» · «Trong xóm: thân {tên, tên} · ghét {tên, tên}» · «Dạo này: {…}» · «{mức} · hảo cảm {n}»
- «Trò chuyện»: «đang ngủ» / «hôm nay đã hỏi thăm» / «không tốn buổi»

### 13.5. Danh sách nhân vật
- «Nhân vật» · «← Đóng» · «Chỉ người đang thấy» / «Xem cả thôn (để duyệt chân dung)»
- Nhóm: «Ở đây: {nơi} · bấm để trò chuyện», «Nơi khác trong thôn · bấm để đi tới», «Đang ở trong thôn · bấm để đi tới», «Vắng mặt»
- Thẻ: «đã chết», «không còn ở thôn», «bị trói giam», «bị thương», «sạp bị lật», «đang nằm nhà», «đang đói», « · …» (chưa trò chuyện), «không rõ đang ở đâu»; chú giải «Bấm để trò chuyện», «Bấm để đi tới {nơi}»

### 13.6. Bảng Bản thân
- «{cảnh giới} · {đại cảnh giới} (nấc {n})» · «Tính cách: {…}.» (con thợ rèn: cần cù, trọng nghĩa, tinh tường)
- «Sáu chỉ số» · «Vạch đỏ: ngưỡng đầy của cảnh giới ({n}).»
- «Bài thở nhà Bạch: khí huyết dày hơn, đêm hồi nhanh hơn.»
- «Tâm pháp»: «{tên} · đã vận {n}/{m}» / «Chưa có.»
- «Võ kĩ»: «Chưa học võ kĩ nào. Đánh nhau tay không rất thiệt.»
- «Đột phá»: «Ở thôn này không còn đường đi tiếp.» · nút «Đột phá lên {cảnh giới} (tốn một buổi, có thể hụt)»
- «Hành trang»: «{n} Cao Bổ Huyết · {m} thịt rừng»
- «Người trong thôn»: «{tên} — {mức / đã chết / không còn ở thôn / bị trói giam}, bị thương, đang bị giam, nợ bạn ân»
- «Manh mối»: «Chưa có gì.» · «Chuyện đã qua» · nút «Bỏ ván này»
- Cảnh giới gặp trong lát cắt: Luyện Bì, Luyện Nhục, Luyện Cốt, Cảm Khí. Võ kĩ / tâm pháp người chơi có thể được: Thái Tổ Trường Quyền, Hồng Anh Thương, Hồng Quyền (H15), Tam Tiêm Thương (N7), Dưỡng Sinh Quyết.

<a id="tran-danh"></a>

## 14. Chữ trong trận đánh

*Nguồn:* ui.js:35–42 · demo/he/chien.js:206–328 (bộ máy trận dùng chung, câu ghép tự động).
- Tiêu đề: «Thắng / Thua · {địch} · {n} giây»; hai thanh máu «Bạn» và «{địch}»; nút «Tiếp»; đoạn giữa lược bằng «…»
- «{A} đánh thường {n} đòn, {B} mất {m} khí huyết.» (không gây hại: «{A} đánh thường {n} đòn.»)
- «{A} đánh thường / dùng «{chiêu}» chí mạng, {B} mất {m} khí huyết (khắc kình) / (bị khắc kình); dính {trạng thái}.»
- «{A} ra «{chiêu}» nhưng {B} né được.»
- «{A} ra «{chiêu}» nhưng bị tê liệt, hỏng đòn.»
- «{A} vỡ Thế, khựng {n} giây.»
- «{A} vận «{chiêu}», Thế nhận −{n}% trong {m} giây.» / «{A} vận «{chiêu}», ổn định lại Thế.»
- «{A} vận Chu Thiên, hồi khí huyết và nội công.» (ghép trước câu khác)
- «{A} dùng {vật phẩm}.»
- «{B} gục.» · «{A} thu liễm, dừng tay khi {B} còn yếu.» · «Hết {n} giây: so khí huyết còn lại, {tên} hơn.»
- Tên chiêu của địch thấy được khi chạy thử: «Thạch Cốt Chưởng», «Hàn Băng Chưởng», «Cuồng Lan Ấn». Trạng thái thấy được: Nứt giáp, Rách da, Chậm, Choáng, Đóng băng, Thấm ướt.

**Tên địch trong dữ liệu:** toán thu tiền, toán lùng sục, cướp đường, kẻ cắp, thú rừng, tiên phong trại, Đại trại chủ Quan Cuồng, Quan Nhị, quân sư Mạc Tiên Sinh, sói đầu đàn, lợn rừng, lâu la dắt trâu, người của bang, lâu la chặn đường, toán gác đêm, toán đuổi theo, gia đinh áp xe, kẻ đột nhập, kẻ mắc bẫy, lâu la thúc lương, thích khách, toán lâu la, Lưu Bát, Ngô Cẩu, Lý Tam Đao, Trương Đồ, bọn cướp thuê, thích khách thuê (và tên người khi tỉ thí). Trên màn trận, chữ đầu được viết hoa.

<a id="co"></a>

## 15. Phụ lục: cờ ẩn (đặt ở đâu)

| Cờ | Đặt bởi | Ảnh hưởng đêm công |
|---|---|---|
| `an_chan` | N12 «Đòi phần để im» |  |
| `ban_tin` | C4 «Bán cho Âu Dương Tú» |  |
| `bang_chong` | C6 «Bắt tay Bang Thanh Long»; H16 «Tố với Giang Bát» | Giang Bát góp sức đêm công |
| `bang_thu` | H5 «Cùng nó đánh quịt»; H2 «Đứng chắn»; H2 «Đứng chắn» (thua); N3 «Rình kẻ đục» |  |
| `bat_gap` | C3 «Rình theo»; C3 «Ép Ngô Cẩu khai»; H9 «Báo đội tuần»; H11 «Canh xem ai tới lấy» |  |
| `biet_dao_ngu` | H3 «Hỏi chuyện cũ khi rèn» |  |
| `biet_mo` | N11 «Hỏi bà lang» |  |
| `bl_cao` | BL2 «Chỉ cách cô cao, ủ kín, đậy nắp sạch» |  |
| `bl_hoan` | BL1 «Đứng xem»; BL2 «Để bà tự lo»; BL3 «Bảo bà chớ kể kẻo mang hoạ» |  |
| `bl_tay` | BL1 «Nhắc đun nước, rửa tay, đun dao kéo» |  |
| `bl_tin` | BL3 «Nghe bà kể» |  |
| `boss_yeu` | C7 «Bỏ thuốc vào rượu»; C10 «Đốt kho lương trại» |  |
| `bt_cong` | nói chuyện với Thằng Chuột |  |
| `bt_so` | SG2 «Nhận trang sổ và bạc»; SG2 «Bảo để nghĩ đã» |  |
| `cai_de_y` | H14 «Trả cơm cho nó»; H14 «Đánh Lưu Bát» |  |
| `cai_ra_tay` | H15 «Đỡ đòn thay lũ trẻ» | Cửu Chỉ Cái góp sức đêm công |
| `cau_doi` | C3 «Ép Ngô Cẩu khai»; H17 «Đổi người gác cổng đêm» | Ngô Cẩu góp sức đêm công |
| `cau_moi` | T3 «Trả thay» |  |
| `cau_nghi` | T2 «Báo Ngô Cẩu» |  |
| `cau_thu` | T3 «Giật lại gánh củi» |  |
| `chuot_ke` | C1 «Dỗ thằng Chuột kể» |  |
| `chuot_tin` | H14 «Trả cơm cho nó» | Thằng Chuột góp sức đêm công |
| `co_no_bang` | H1 «Từ chối»; H1 bị bỏ lỡ |  |
| `com_thu` | H14 «Đánh Lưu Bát»; T2 «Bắt Lưu Bát nói» |  |
| `cong_mo` | C4 «Tố lý trưởng trước thôn» | đêm công hở: «cổng sau mở từ trong» |
| `cong_som` | C4 «Bán cho Âu Dương Tú»; H19 «Bẫy bắt hắn» | đêm công sớm 4 ngày, đêm công hở: «chúng đến sớm, bẫy chưa xong» |
| `cr_chuy` | CR3 «Nhận chiếc chùy» |  |
| `cr_hoan` | CR1 «Để hôm khác»; CR2 «Để lão tự nghĩ»; CR3 «Từ chối, bảo lão giữ lại» |  |
| `cr_thep` | CR2 «Gập sắt nhiều lớp, đổi ống thổi hai chiều» |  |
| `cr_toi` | CR1 «Dạy tôi theo màu sắt đỏ và độ lạnh của nước» |  |
| `cuu_con` | C5 «Lẻn cứu bằng đường tắt»; C5 «Thương lượng với Quan Nhị»; phá trại khi đã minh oan (nếu chưa cứu) | trại kéo xuống gấp |
| `dan_nho` | N1 «Xuống vác đất»; N2 «Đánh cướp lại»; N2 «Đánh rồi thả người» |  |
| `dao_phan` | H16 «Nắm thóp hắn» | Lý Tam Đao góp sức đêm công |
| `dau_lua` | H12 «Mua lại trang sổ»; H18 «Trả nợ giùm hắn» | Ông Tạ góp sức đêm công |
| `dich_chan` | H8 «Đi hái thuốc ngay»; H8 bị bỏ lỡ | Bà lang Hà góp sức đêm công |
| `dich_lan` | H8 «Đi hái thuốc ngay» (thua); H8 «Chỉ mua phòng cho nhà mình»; H8 bị bỏ lỡ | đêm công hở: «dịch làm vắng trai tráng» |
| `do_phuc` | H13 «Bắt quả tang Trương Đồ» | Trương Đồ góp sức đêm công |
| `do_sua` | N3 «Gom gỗ và đinh sửa» |  |
| `dung_biet` | T3 «Gọi Ngô Dũng»; T3 «Giật lại gánh củi» |  |
| `dung_du` | C6 «Gom hương dũng» | Ngô Dũng góp sức đêm công |
| `dung_len` | C2 «Đứng ra phản đối» | đêm công sớm 3 ngày |
| `duong_tat` | N2 «Bám theo»; C5 «Lẻn cứu bằng đường tắt»; C5 «Dò đường, đợi ngày đánh mà đón»; N6 «Hẹn đón ở khe đá» | Lão Phương góp sức đêm công |
| `g_bac` | H12 «Mua lại trang sổ»; H12 «Xé trộm» |  |
| `g_con` | BL3 «Nghe bà kể»; nói chuyện với Bà lang Hà |  |
| `gao_len` | N1 «Ở nhà luyện võ» |  |
| `gao_mo` | H11 «Ép Mạc Phú bán đúng giá»; H11 «Canh xem ai tới lấy» | Mạc Phú góp sức đêm công |
| `gio_gac` | T1 «Hỏi thẳng ai đặt rượu»; H9 «Hỏi gã đường lên trại»; N4 «Hỏi thẳng»; N6 «Hẹn đón ở khe đá» |  |
| `hai_linh_vo` | H4 «Giấu đi» | đêm công hở: «hai người lính cũ bỏ vị trí» |
| `ham_mo` | H1 «Ra mỏ cũ đào thay»; N13 «Rủ Hồ Tam cùng nghe» |  |
| `ho_biet` | C1 «Báo đội tuần»; H9 «Báo đội tuần»; H15 «Gọi đội tuần»; N4 «Báo đội tuần» |  |
| `ho_que` | N8 «Chạy về gọi người»; N8 bị bỏ lỡ | đêm công hở: «Tiểu Hổ còn tập tễnh» |
| `ho_tam_giu` | H4 «Dàn xếp cho gặp mặt» | Hồ Tam góp sức đêm công |
| `ho_tam_tin` | N11 «Ngồi cùng, không hỏi» |  |
| `ho_than` | H5 «Giúp trả»; H5 «Cùng nó đánh quịt»; N8 «Bới đá cứu»; H7 «Nhường cho Tiểu Hổ» |  |
| `ho_theo` | C7 «Rủ Tiểu Hổ đi cùng» | Lôi Tiểu Hổ góp sức đêm công |
| `ho_tin` | C4 «Gặp riêng lý trưởng, đưa trang sổ ra hỏi» | Tần Thiết Hổ góp sức đêm công |
| `ke_vo` | C7 «Ám sát quân sư» | đêm công sớm 2 ngày, Mạc Tiên Sinh góp sức đêm công, trại chủ yếu đi |
| `kho_chay` | C10 «Đốt kho lương trại» | đêm công sớm 2 ngày, trại chủ yếu đi |
| `lan_mat` | H13 «Lờ đi» |  |
| `lc_cuoi` | LC3 «Ở lại học riêng» |  |
| `lc_hoan` | LC1 «Im lặng»; LC2 «Để ông tự nghĩ»; LC3 «Xin để dành cho Tiểu Hổ» |  |
| `lc_nhat_ky` | LC1 «Đề nghị ghi sổ tập, tăng dần, nghỉ đúng nhịp» |  |
| `lc_nhip` | LC2 «Dạy thở theo bước tấn, giữ hơi giữa các đòn» |  |
| `ln_duong` | LN3 «Học bài thở cô truyền» |  |
| `ln_hen` | H10 «Hứa sau đêm công tự đưa cô lên Trấn» |  |
| `ln_hoan` | LN1 «Để hôm khác»; LN2 «Thôi, nói ra chẳng ai tin»; LN3 «Để hôm khác» |  |
| `ln_lo` | LN2 «Nói thẳng: đun nước, tách người bệnh, ghi từng ca» |  |
| `ln_sach` | LN2 «Nói thẳng: đun nước, tách người bệnh, ghi từng ca»; LN2 «Bày y như thế, bảo là học lóm một thầy lang phương xa» |  |
| `ln_so` | LN1 «Kẻ bảng, dạy cô tính sổ» |  |
| `lo_do_lua` | H3 «Quai búa cùng» | Cố Thiết Chùy góp sức đêm công |
| `lo_vo` | H2 «Đứng chắn» (thua); H2 «Đóng cửa»; H2 bị bỏ lỡ |  |
| `loi_biet` | H5 «Mách cha nó»; H6 «Giữ kín, thay thầy dạy» |  |
| `loi_khoi` | N8 «Bới đá cứu»; C6 «Xin võ đường ra mặt»; H7 «Nhường cho Tiểu Hổ» | Lôi Chấn Sơn góp sức đêm công |
| `loi_lanh` | H6 «Đưa thầy lang tới» |  |
| `luyen_cot` | H7 «Đột phá Luyện Cốt» |  |
| `lytruong_theo` | C4 «Gặp riêng lý trưởng, đưa trang sổ ra hỏi» | Lục Văn Chương góp sức đêm công |
| `manh_thu` | C1 «Lục xác trước»; H12 «Mua lại trang sổ»; H12 «Xé trộm» |  |
| `minh_oan` | C4 «Gặp riêng lý trưởng, đưa trang sổ ra hỏi» |  |
| `ngoc_lan` | H13 «Báo cô Lan trước»; N7 «Đem ngọc cho cô Lan xem» | Cô Lan góp sức đêm công |
| `nhi_biet` | C5 «Thương lượng với Quan Nhị»; H9 «Giữ kín» |  |
| `nhi_quay` | H19 «Hứa chừa đường sống cho anh em hắn» | Quan Nhị góp sức đêm công, trại chủ yếu đi |
| `nop_luong` | C2 «Nộp phần nhà mình» | đêm công lùi 2 ngày, đêm công hở: «trại no lương nhờ lúa của thôn» |
| `on_co` | H1 «Cho mượn»; H1 «Ra mỏ cũ đào thay»; H2 «Đứng chắn»; H2 «Trả thay» |  |
| `pha_trai` | phá được trại |  |
| `pho_la` | N7 «Lấy phổ» |  |
| `phuong_lanh` | N6 «Từ chối» |  |
| `phuong_than` | N5 «Hộ tống Lão Phương» |  |
| `quay_di` | H14 «Quay đi»; H14 bị bỏ lỡ |  |
| `ruou_hen` | N4 «Hỏi thẳng» |  |
| `ruou_me` | C7 «Bỏ thuốc vào rượu» | Bà Sáu góp sức đêm công, trại chủ yếu đi |
| `sau_lanh` | T1 «Mặc bà» |  |
| `sau_quen` | T1 «Gánh đỡ bà một đoạn»; T1 «Hỏi thẳng ai đặt rượu» |  |
| `sg_biet` | SGC2 «Mở thư xem rồi gắn lại, đem ra» |  |
| `sg_chep` | SGC1 «Chép đúng, giữ lại một bản sao»; SGC1 «Chép đúng rồi thôi» |  |
| `sg_giu` | SG1 «Từ chối khéo» |  |
| `sg_hoan` | SGC1 «Nói bận, để hôm khác»; SGC2 «Từ chối khéo»; SGC3 «Chưa trả lời» |  |
| `sg_hua` | SGC3 «Nhận phần, làm theo ông» |  |
| `sg_lat` | SGC3 «Đưa bản sao sổ phụ ra giữa sân» |  |
| `sg_sao` | SGC1 «Chép đúng, giữ lại một bản sao» |  |
| `sg_than` | SG1 «Nhận việc, nhận bạc» |  |
| `sg_thu` | SGC2 «Đem thư ra cổng sau, không hỏi»; SGC2 «Mở thư xem rồi gắn lại, đem ra» |  |
| `sg_tu` | SGC3 «Từ chối thẳng, rời đi» |  |
| `so_lech` | C2 «Xin chép sổ thay sư gia» |  |
| `su_gia_lo` | C4 «Gặp riêng lý trưởng, đưa trang sổ ra hỏi»; SGC2 «Mở thư xem rồi gắn lại, đem ra»; SGC3 «Nhận phần, làm theo ông»; SGC3 «Đưa bản sao sổ phụ ra giữa sân»; SGC3 «Từ chối thẳng, rời đi» | Tiền Bất Nhị góp sức đêm công |
| `th_ca` | TH1 «Đề nghị chia ca và vòng tuần theo giờ» |  |
| `th_hien` | TH2 «Giữ nguyên hiện trường, ghi dấu chân, giờ giấc, vật mất» |  |
| `th_hoan` | TH1 «Im lặng đi tuần»; TH2 «Để Tần tự xử»; TH3 «Bảo ông cất đi, chưa phải lúc» |  |
| `th_tin` | TH3 «Xem sổ riêng của Tần» |  |
| `tha_lau_la` | N2 «Đánh rồi thả người»; H9 «Giữ kín»; H9 «Hỏi gã đường lên trại» |  |
| `thit_rung` | N5 «Săn lấy thịt da» |  |
| `thuoc_du` | H8 «Đi hái thuốc ngay»; LN2 «Nói thẳng: đun nước, tách người bệnh, ghi từng ca»; LN2 «Bày y như thế, bảo là học lóm một thầy lang phương xa»; H10 «Khuyên ở lại»; H10 «Hứa sau đêm công tự đưa cô lên Trấn» | Bạch Hồi Xuân góp sức đêm công, Bạch Linh Nhi góp sức đêm công |
| `tieu_hen` | N9 «Xông vào»; H10 «Nói giúp»; H17 «Tự đi xin lần ba» |  |
| `tieu_thiet` | N9 «Chạy về báo»; N9 bị bỏ lỡ |  |
| `tieu_toi` | N10 «Đốt lửa hiệu» | Mã Trấn Viễn góp sức đêm công, trại chủ yếu đi |
| `tin_sai` | H18 «Doạ hắn» | đêm công hở: «giữ nhầm hướng» |
| `tin_that` | H18 «Mua tin»; H18 «Trả nợ giùm hắn» | Âu Dương Tú góp sức đêm công |
| `to_nham` | C4 «Tố lý trưởng trước thôn» |  |
| `trai_thu` | N2 «Đánh cướp lại»; N9 «Xông vào»; H19 «Bẫy bắt hắn» |  |
| `trieu_gop` | C6 «Ép nhà Triệu mở kho» | Triệu Vạn Kim góp sức đêm công |
| `trieu_thop` | N12 «Chặn xe, giữ làm chứng» |  |
| `tro_la` | T2 «Trả giúp một bữa rượu để ngồi cạnh»; T2 «Bắt Lưu Bát nói»; C3 «Báo Lưu Bát để ý khách trọ» | Lưu Bát góp sức đêm công |
| `trom_gao` | H11 «Lấy trộm» | đêm công hở: «thôn thiếu ăn, lòng người rệu» |
| `truyen_quyen` | H15 «Đỡ đòn thay lũ trẻ» |  |

<a id="loi"></a>

## 16. Lỗi chính tả và chỗ đáng xem lại

Chữ ở trên giữ nguyên như trong mã; dưới đây chỉ là đề nghị.

### Chính tả, dùng chữ không thống nhất
| Chỗ | Hiện tại | Nhận xét |
|---|---|---|
| C7, chữ khoá «Rủ Tiểu Hổ đi cùng» (thon_thanh_ha.json:77) | «đã giải nợ cờ cho nó» | Có lẽ thiếu chữ: «nợ cờ bạc» |
| H7, tên sự kiện (thon_thanh_ha.json:88) | «Trận khoẻ lại» | Nội dung là thầy khoẻ lại; tên có vẻ sai chữ |
| H14, câu bỏ lỡ (thon_lat_cat.json:1120) | «Hôm ấy Thằng Chuột bị đánh» | Chỗ khác viết «thằng Chuột» giữa câu |
| N2 (thon_thanh_ha.json:124 và thoại) | «nhà góa» / «nhà goá» | Hai cách bỏ dấu |
| H15 và vài chỗ | «kĩ» / «kỹ» | Dùng lẫn («Xem cho kĩ», «Nhìn kỹ») |
| BL3 (thon_lat_cat.json:5230) | «khóa cổng» | Chỗ khác viết kiểu «khoá» |
| H18 «Doạ hắn», thon.js:636 «Dọa lui» | «Doạ» / «Dọa» | Dùng lẫn |

### Chữ có trong dữ liệu nhưng người chơi không bao giờ thấy
- H1 «Lão Cố đợi bạn không được.» (thon_lat_cat.json:1278) và H2 «Đêm ấy lò rèn bị phá.» (thon_lat_cat.json:2065): câu bỏ lỡ của sự kiện kiểu tự ập đến, mã chỉ đọc câu bỏ lỡ của sự kiện kiểu chờ bấm.
- Quan Cuồng, «đánh khi đã kiệt hoặc trúng độc» (thon_thanh_ha.json:60): bị loại khỏi danh sách «Đứng cùng thôn».
- Phần lớn «tóm tắt kết quả» (`kq`) và «ghi chú điều kiện» (`req`) của lựa chọn: chỉ là ghi chú. Vài ghi chú nhắc thứ không có trong lát cắt («Danh vọng») hoặc viết cụt («đánh thắng, hơn khó», H19).

### Đáng xem lại về nội dung (phát hiện khi đọc, chưa chơi kiểm)
- song.js:126 «Thằng ở nhờ mà đi đứng nghênh ngang nhỉ?»: mở đầu cho biết người chơi ở nhà cha để lại, không ở nhờ.
- Z_dem1, Z_dem2, Z_dem3 dùng y hệt lời dẫn và câu đáp; Z_dem3 tên «Thích khách» nhưng chữ vẫn là kẻ đột nhập thường.
- Z_thu1–3 chỉ khác câu mở; câu đáp giống nhau.
- thon.js:681: «Thầy Bạch đổ cho bạn một bát thuốc đắng.» vẫn hiện khi thầy Bạch vắng mà chỉ còn bà lang Hà (điều kiện bấm cho phép cả hai).
- thon.js:147: «bị lão Cố tóm được» dùng cho mọi kẻ trộm; ổn, nhưng «hắn có thóp trong tay bạn» giả định kẻ trộm là đàn ông.
- thon.js:254: đánh giá «nhỉnh hơn nó» dùng cả khi đối thủ là người quen (tỉ thí).
- chien.js:256: câu trận có thể lặp trạng thái, ví dụ «dính Rách da, Rách da.»

