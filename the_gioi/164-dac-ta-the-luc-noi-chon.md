# 164 — Làng, trấn, thành là thế lực: chính sách, phe bên trong, đối nội đối ngoại (đặc tả, 2026-12-21)

> **Trạng thái: bản nháp; 4 câu §8 lấy theo đề xuất (người dùng: «Cứ làm theo đề xuất»), ghi ở `CAN-DUYET-LAI.md`; chưa code.** Phạm vi **Đại Dực bản thử `?dd=1`** (19 nơi có người, `162`, `163`). Mọi số **tạm**.
> **2026-12-23: P1–P2 đã code** (`demo/he/chinh_sach.js`, `du_lieu/chinh_sach.json`, ca `dot15`). Lệch so với bản này: (1) sổ đặt theo NƠI ở `S.tgx.cs[nút]`, không ở `S.tgx.tl[k].cs`, vì triều đình giữ nhiều thành và tên `cs` ở sổ thế lực đã dùng cho cơ sở; phe nằm cùng sổ; (2) Hà Bình lấy Thẩm Gia (C3-03), Vô Ảnh Các lấy Khất Hành Bang (C2-03) làm chủ khi chưa ai chi phối; (3) việc tăng / giảm thuế 3 mức của W2 nhường cho thanh thuế ở thế lực giữ nơi chốn. P3, P4 chưa làm.
> Sửa 2026-12-21 (lần 2): §3.2 chuyển sang thanh chỉ số theo ý người dùng.
> Người dùng 2026-12-21: «làm chi tiết các hành động thế lực (làng, trấn, thành cũng là thế lực) vì nó trực tiếp liên quan đến người chơi, ưu tiên để tự do theo chính sách của người đứng đầu và các thế lực liên quan bên trong, quan hệ đối nội ngoại».
> Nguồn: `146` §5–6, `147` (W0 quyền: cai quản / chi phối / hiện diện), `148` (W1 dân, an ninh, phồn thịnh, sổ thế lực), `149` (W2 thế lực tự cân nhắc qua `CN`), `152` (W3 phí đường), `155` §3.7 (dân theo nghề, di dân), `156` (nếp, mục tiêu, quan hệ, phụ thuộc), `158` (khu đặc thù), `159` §3.7 (luật nơi đây), `163` §3 (bản sắc 19 nơi); code `tl_quyet.js` (`TLQY`), `so_tl.js` (`STL`), `so_huu.js` (`SHU`), `tranh_chuc.js`, `nhiem_vu.js`.

## 1. Đích
Mỗi nơi có người là **một thế lực có người đứng đầu và chính sách riêng**. Người đứng đầu **tự chọn** chính sách theo tính cách, nếp của nơi đó và sức ép của các phe bên trong; chính sách quyết điều người chơi gặp ngay khi bước vào: phải nộp gì, được làm gì, ai được che chở, nơi này thân ai, ghét ai. Hai làng cạnh nhau có thể khác hẳn nhau, và khác đi theo năm tháng.

## 2. Hiện trạng
| Phần | Đang có | Thiếu |
|---|---|---|
| Ai quyền | W0: **cai quản** (triều đình Đại Dực), **chi phối** (thế lực mang tên nơi / có nút nhà), **hiện diện**. Bản thử: mỗi nơi giữ đúng **một thế lực địa phương** (Nhạn Đài Đảng, Cát Gia Trang, Y Quán Phan, Chu Thị Phong Bình, Lý Thị Kim Đài, Hạnh Lộ Thú Liệp Đội, Cúc Khẩu Bang, Hạc Tuyền Võ Quán…) | |
| Quyết định | W2: thế lực lớn cân nhắc 3 tháng / lần qua `CN` (thuế 3 mức, tuyển, thưởng, tuần tra, giữ người, mở cơ sở, giành điểm, bỏ cứ điểm, cắt chi, vay) | **Thế lực nhỏ (làng) chỉ hành động khi thiếu quỹ**: gần như đứng yên |
| Nơi chốn | W1: dân, an ninh, phồn thịnh, mức kiểm soát; luật nơi đây và bản sắc mới có ở dạng bảng (`159` §3.7, `163` §3) | Không có chính sách đổi được, không có phe bên trong, không có đối ngoại giữa các nơi |

## 3. Thiết kế

### 3.1 Ai đứng đầu
- **Thế lực nơi chốn** = thế lực chi phối của nơi đó (W0). Làng: thế lực địa phương (đảng làng, trang, gia tộc, hội). Trấn: trấn trưởng là người của thế lực địa phương hoặc quan phủ trấn. Thành: thành chủ hoặc quan phủ; kinh đô là triều đình.
- **Người đứng đầu** là NPC thật (bản thử có đủ NPC). Tính cách dùng khi quyết = **60 % nếp nơi đó + 40 % người đứng đầu** (`156` câu 1). Đổi người (chết, bị lật, tranh ghế `tranh_chuc`) là đổi một phần chính sách.
- **Cai quản** (triều đình) đứng trên: thu thuế, ra lệnh trưng người, phạt; nơi chốn có thể nộp đủ, nộp cầm chừng hoặc chống (§3.4).

### 3.2 Điều hành bằng thanh chỉ số (sửa 2026-12-21 theo ý người dùng)
> Người dùng: «thay vì chọn 1 hướng, sẽ là điều chỉnh các thanh chỉ số dựa vào thực trạng nút, hàng xóm, các quan hệ nội ngoại kiểu: thuế, mức trị an, mức đối nội, ngoại,... Theo cân nhắc». Thay bản «6 trục × 3 mức, mỗi 6 tháng đổi một trục».

**7 thanh, mỗi thanh 0–100** (sổ `S.tgx.tl[k].cs`):

| Thanh | 0 ↔ 100 | Tác dụng (liên tục) | Người chơi gặp |
|---|---|---|---|
| Thuế | nhẹ ↔ nặng | thu × 0,5–1,5; an ninh và phồn thịnh đích giảm khi cao | giá chợ, phí cổng, phí đò |
| Trị an | lỏng ↔ nghiêm | người đem đi tuần tra (tốn nhân lực); an ninh đích +; xáo trộn giảm nhanh | lính tuần, bị hỏi han, kẻ gian khó làm |
| Cửa | mở ↔ đóng | mức khám xét ở cổng; người lạ / người có thù / kẻ truy nã bị chặn theo ngưỡng | vào thẳng / hỏi giấy / khám / chặn |
| Võ | cấm ↔ mặc kệ | phạt đánh nhau trong nơi; có đài đấu khi ở giữa | bị phạt / có đài / không ai can |
| Hàng | tự do ↔ kiểm soát | danh sách hàng cấm dài dần, độc quyền khi rất cao | mua bán được gì, ở đâu |
| Đối nội | chiều dân ↔ chuyên quyền | chi cho dân (cứu đói, sửa đường) ↔ dồn quỹ cho thế lực; hài lòng phe | dân thân / sợ người đứng đầu |
| Đối ngoại (mỗi bên một số, −100 ↔ +100) | thù ↔ thân | lệch động của `TLQ` với từng nơi kề, thế lực lớn, cai quản; chặn / giảm phí cho người bên kia | thái độ với người của bên kia, đơn hàng, hộ tống |

**Cân nhắc (qua `CN`, tự do theo người đứng đầu):**
- Mỗi **quý**, người đứng đầu xét từng thanh: thử 5 điểm (0, 25, 50, 75, 100) bằng `CN.xet` với các yếu tố đã có (tiền theo số tháng chi, an ninh, đoàn kết, mục tiêu `156`) cộng **hài lòng phe** (§3.3) và **tình hình** (thực trạng nút: thiếu quỹ, thú hoạn, phỉ, mất mùa; hàng xóm: thuế và cửa nơi kề, dân đang chảy đi đâu; quan hệ nội ngoại). Điểm tốt nhất là **đích**.
- **Quán tính:** thanh chỉ đi về đích tối đa **10 điểm / quý**, và chỉ đi khi lợi hơn ngưỡng nhỏ, để không giật qua lại. Chuyện lớn (thủ lĩnh mới, chiến, thú hoạn) cho đi **25 điểm** một lần.
- Tính cách quyết hệ số: tham ưu tiền (thuế lên), nhân từ ưu dân (thuế xuống, đối nội chiều dân), đa nghi ưu cửa đóng và trị an nghiêm, hiếu chiến ưu võ mặc kệ, ngoại giao thân nơi kề. Nếp chiếm 60 %, người đứng đầu 40 % (`156` câu 1).
- **Hàng xóm tác động qua lại:** nơi kề hạ thuế thì dân và thương nhân chảy sang (`155`), nơi này chịu sức ép hạ theo; nơi kề đóng cửa với mình thì thanh đối ngoại với nơi đó đi xuống.

**Người chơi thấy chữ, không thấy số:** mỗi thanh chia 5 khoảng có tên (thuế: «rất nhẹ · nhẹ · vừa · nặng · rất nặng»; cửa: «bỏ ngỏ · dễ · có kiểm · gắt · đóng»…), theo điều đã biết (nghe đồn có thể cũ); cáo thị khi một thanh vượt sang khoảng khác.

**Ban đầu:** suy từ nếp và bảng `163` §3 (Dực Kinh: cửa «có kiểm», võ «cấm», hàng «gắt» với binh khí; Kim Đài: hàng «độc quyền mỏ»; Cúc Khẩu: thuế «nặng» ở đò).

### 3.3 Phe bên trong (đối nội)
- Mỗi nơi có **2–4 phe tính bằng số**, không thành NPC riêng: (a) **dân theo nghề chính** (`155` §3.7: thợ mỏ, dân chài, nông, thợ thuốc…); (b) **các thế lực có mặt khác** (thương minh, tiêu cục, bang, sơn môn có văn phòng); (c) **người có tên** của nơi đó (phú hộ, bô lão: NPC thật, theo hảo cảm với người đứng đầu).
- Mỗi phe có **hài lòng 0–100**, đổi theo chính sách (dân ghét thuế nặng và cửa đóng; thương nhân ghét cấm hàng, thích độc quyền nếu là nhà được độc quyền; bang thích mặc kệ võ…) và theo chuyện (thú hoạn, cướp, mất mùa).
- **Phe bất mãn sinh áp lực, không phải cổng:** thành yếu tố hại trong `CN` của người đứng đầu. Bất mãn kéo dài sinh sự kiện qua khung `154`: **kiến nghị**, **đình công / bỏ làng** (di dân `155`), **ủng hộ người khác tranh ghế** (`tranh_chuc`), **mời thế lực ngoài vào** (đổi chi phối: bản rút gọn trước, đầy đủ ở W5).
- Người đứng đầu chuyên quyền có thể mặc kệ phe; hậu quả tự nổi lên, không có luật cấm.

### 3.4 Đối ngoại
- **Với nơi kề** (láng giềng trên đồ thị): điểm quan hệ = `TLQ` của hai thế lực nơi chốn + **tranh chấp chung** (cùng sông, cùng mỏ, cùng bãi săn, `163` §3) + **giao thương** (đặc sản bên này là thứ bên kia thiếu, `163` §3). Hành động: giao hảo (cam kết không chặn hàng, giảm phí cho nhau), đổi hàng định kỳ, **cùng tuần tra** cạnh chung (an ninh cạnh `159` §3.8), tranh chấp (kiện lên cai quản, hoặc xô xát nhỏ CT-02 của `154`), cấm vận (đóng cửa với người bên kia).
- **Với thế lực lớn** (sơn môn, thương minh, tiêu cục, thế gia): nương tựa → **phụ thuộc có cống nạp** (`156` §3.7); thuê bảo hộ; nhường độc quyền đổi lấy tiền.
- **Với cai quản:** nộp đủ / nộp cầm chừng (giấu dân) / xin giảm / chống lệnh; triều đình cân nhắc phạt, cử quan, thay người đứng đầu (`CN` của triều đình). Kinh đô là chính cai quản.
- Ví dụ sẵn có trong bản thử: Thanh Lý (quặng) – Hà Bình Lò Đúc (cần quặng) giao thương hoặc bị ép giá; Cúc Khẩu Bang thu tiền đò của cả Hà Bình Giang; Lạc Nhạn có bốn bên giành bến.

> Người dùng 2026-12-21: «vậy các quan huyện, thành chủ thì sao nhỉ? họ cũng cần tài nguyên tu luyện chứ? và các tán tu thì có thể coi là đi đánh bên ngoài rồi. Họ lấy bổng lộc từ thế lực “Triều đình” à, từ các thế lực, thế gia giao hảo, vậy Triều đình sẽ khá khủng bố đấy bởi còn các tam pháp ti các bộ nữa, hoặc các thế lực có tên có thể tự cung tự cấp thậm chí cống nạp lên triều đình».

### 3.4b Triều đình, quan lại, tán tu (sửa 2026-12-22)
**Nguyên tắc cân bằng:** triều đình **giàu bạc và người, nghèo tài nguyên tu luyện cao**. Thuế của khoảng 25 triệu dân (`01`) và quân số 500.000 (`02`) cho triều đình bạc và quân hơn hẳn mọi thế lực. Nhưng món dải 3–5 không mua được ở chợ (`155` §3.5) và phần lớn nằm trong đất thế lực (`155` §3.2b), nên bạc không đổi thẳng thành cao thủ. Triều đình mạnh về quân, giang hồ mạnh về cao thủ: thế giằng co tự nhiên, không cần luật kìm.

- **Quan lại là cán bộ của triều đình** (C0-02 Lục Bộ & Cấm Quân; C0-01 Huyền Ảnh Vệ & Ngân Hình Môn lo bắt bớ, xét án). Phủ / huyện nha ở mỗi thành, trấn là **phân đà của triều đình** theo `156` §3.10b; quan huyện, thành chủ, trấn trưởng là người đứng đầu phân đà đó. Lên chức theo kiểu chờ ghế trống (`21` §9.1) và tiến cử; võ cử đi qua đại hội quốc gia DH-02 (`70`).
- **Bổng lộc của quan** có ba nguồn, đều từ quỹ thật (L8):
  1. **Lương bạc** từ ngân khố triều đình (đã có: lương theo tầng trong `the_luc_cv.js`), lấy từ thuế (`so_tl.js`).
  2. **Suất tu luyện từ kho triều đình**, đổi bằng điểm cống hiến như mọi thế lực (`149` §6, chốt 2026-12-20). Kho triều đình đầy lên từ: vài điểm của hoàng gia (ngự dược viên, mỏ quan), **triều cống** của thế lực (dưới đây), đồ tịch thu (thanh trừng CT-04, án phạt), và mua dải 1–3 ở chợ.
  3. **Lộc ngoài:** quà, phần chia của thế lực, thế gia nơi mình cai quản. Đây là hối lộ (`cg_hoi_lo`, §3.5): quan tham nhận nhiều, quan thanh liêm từ chối, đều qua `CN` theo tính cách; nhận thì nợ ơn, thiên vị khi thu thuế, xử án.
- **Quan nhỏ yếu, quan lớn mạnh:** kho triều đình có hạn nên suất dồn cho người ở kinh thành (Cấm Quân, Huyền Ảnh Vệ, đại thần). Quan huyện phần lớn ở Ngoại Luyện, Nội Tức; muốn mạnh hơn thì dựa vào thế gia giao hảo hoặc tự tìm.
- **Thế lực có tên với triều đình**, mỗi thế lực tự cân nhắc qua `CN`, đổi được theo thời thế:
  - **Tự cung tự cấp:** chỉ nộp thuế phần dân của mình qua nơi chốn, như hiện nay.
  - **Triều cống:** dâng định kỳ **vật tu luyện** (không phải bạc) đổi lấy đặc quyền: giữ đất và điểm tài nguyên yên ổn, giảm thuế, danh hiệu «hộ quốc», người của mình được làm quan, không bị nhắm khi thanh trừng. Coi là **phụ thuộc nhẹ vào triều đình** (giữ tên, không chịu điều quân) để đúng chốt `151` §5: chỉ bên phụ thuộc mới cống.
  - **Né hoặc chống:** giấu cao thủ, giấu điểm; nặng thì thành đích của thanh trừng CT-04 (`168`).
- **Triều đình không phải một khối:** `01` và `17` ghi nội cục tranh quyền (Thái tử, Vương gia, hoạn quan; Lục Bộ, Ngự Sử, Huyền Ảnh Vệ). Triều đình quyết như mọi thế lực nhưng có **phe bên trong** như §3.3: Lục Bộ (thuế, đường), Ngự Sử (bắt quan tham), Huyền Ảnh Vệ (an ninh, thanh trừng), Cấm Quân, và hai phe tranh ngôi. Phe kéo nhau làm triều đình chậm và lệch, có lúc tự đánh nhau (chế độ cốt truyện đẩy chuyện này lên, `17`).
- **Tán tu:** võ giả có tên không thế lực. Sống bằng săn và khai ở vùng vô chủ, nhất là dải biên (`172`); bán ở chợ, nhận treo thưởng, làm thuê, làm khách khanh cho nơi chốn hay thế gia, đổi đồ với thế lực. Không có kho để lĩnh nên chậm hơn người có thế lực (`149` §6 đã đo: người không thế lực tụt nấc mạnh nhất) trừ khi gặp may; đó là lý do nhiều người tìm chỗ gia nhập. Không thêm cơ chế, dùng các hệ đã có.

**Có quá mạnh không:** về bạc và quân thì có, và nên thế. Ba thứ giữ triều đình khỏi nuốt cả nước: (1) thiếu tài nguyên cao; (2) phe bên trong làm chậm; (3) chi giữ khắp các nút nặng (`146` §6.5). Triều đình **không tính vào** trần ngân khố 25 % của `168` §3.10 (khác loại: lớp hành chính, L12); đo riêng bằng hai số: phần món dải 3 trở lên trong kho triều đình so với các tông môn lớn, và số lần thanh trừng thành công trong 30 năm. Lệch hẳn về triều đình thì chỉnh tỉ lệ triều cống, không thêm cổng.

### 3.5 Người chơi
- **Gặp:** cổng, giá, luật võ, việc làm thuê, bảng nhiệm vụ của nơi đó (tiễu thú, hộ tống, đòi nợ làng bên, gác cạnh chung: nối `nhiem_vu.js`), thái độ với người lạ / người có danh / người của bên bị ghét.
- **Tác động:** làm việc cho một phe (hài lòng phe đó lên), vận động hoặc hối lộ người đứng đầu (`cg_hoi_lo`), ủng hộ người tranh ghế, nhận làm khách khanh bảo hộ, làm cầu nối giao hảo hai nơi. Về sau (W6): làm người đứng đầu một nơi.
- **Thấy:** thẻ «Nơi này»: người đứng đầu, chính sách **theo điều đã biết** (nghe đồn trước, tới rồi mới chắc), phe nào đang bất mãn (khi quen người), cáo thị khi đổi chính sách.

### 3.6 NPC cùng luật
NPC chịu đúng chính sách đó: kẻ truy nã tránh nơi cửa kiểm, thương nhân về nơi hàng tự do / thuế nhẹ, dân bỏ nơi thuế nặng mà an ninh thấp (`155`), võ giả hiếu chiến tìm nơi mặc kệ võ. Đây là cách chính sách «trả lời» người đứng đầu qua dân số và thu.

### 3.7 Chi phí mô phỏng
19 nơi × 7 thanh × 5 điểm thử mỗi quý (~700 lần `CN.xet` / quý) + 2–4 số hài lòng mỗi nơi: nhẹ.

## 4. Chia đợt
| Đợt | Nội dung | Đạt khi |
|---|---|---|
| P1 | Dữ liệu: 7 thanh ban đầu 19 nơi (từ nếp + `163` §3), phe bên trong (nghề + thế lực có mặt + người có tên) | Mỗi nơi có 7 thanh và 2–4 phe; không hai làng kề nhau giống hệt |
| P2 | Code: thế lực nơi chốn cân nhắc các thanh mỗi quý (quán tính 10 / quý); thanh thuế, trị an, cửa, võ; hài lòng phe; thẻ «Nơi này» (chữ, không số) | 10 năm: có nơi đổi chính sách, có phe bất mãn; người chơi thấy cổng / giá / luật khác nhau giữa các nơi |
| P3 | Thanh hàng, đối nội, đối ngoại; láng giềng và cai quản; phụ thuộc có cống (`156` §3.7) | Có cặp nơi giao hảo, có cặp tranh chấp; có nơi nộp cầm chừng bị phạt |
| P4 | Sự kiện từ bất mãn qua `154`: kiến nghị, bỏ làng, tranh ghế, mời thế lực ngoài | Có người đứng đầu bị thay sau bất mãn kéo dài; không nơi nào sụp chỉ vì một lần đổi |

> Sửa 2026-12-21 (`167` §2 lệch 6–7): bỏ làng đi qua cơ chế di dân `155` §3.7 (thuế, trị an, hài lòng phe là yếu tố đầu vào); cống nạp code một lần ở `156` F2, P3 chỉ đọc. Thanh võ, trị an là yếu tố trong `CN` của `tl_tieu_thu` (`157` Y3), không luật riêng.

## 5. Đo (bản thử, 30 năm)
- Đường đi của từng thanh mỗi nơi; phân bố các thanh (không dồn hết về một kiểu, không giật qua lại).
- Số sự kiện bất mãn; số lần thay người đứng đầu; dân di theo chính sách.
- Chênh giá / thuế / luật giữa các nơi người chơi gặp trong một năm.

## 6. Rủi ro
- Thanh giật qua lại làm người chơi rối: quán tính 10 điểm / quý, ngưỡng lợi tối thiểu; người chơi chỉ thấy khi thanh qua khoảng khác.
- Nơi bị bỏ mặc chuyên quyền rồi sụp dây chuyền: giữ trần sự kiện `154`, không đổi chủ thật trước W5.

## 7. Code dự kiến
`tl_quyet.js`: mỗi quý xét 5 điểm mỗi thanh bằng `CN.xet` (hành động `tl_cs` với tham số thanh) (yếu tố mới «hài lòng phe» đăng ký một lần trong `cn_danh_muc.js`); sổ `S.tgx.tl[k].cs` (7 thanh, số 0–100; đối ngoại là bảng theo bên) và `S.tgx.nut[id].phe` (hài lòng); cổng / giá / luật đọc chính sách (`cong_chan.js`, `gia_vat.js`, `duong.js`); thẻ «Nơi này» trong UI nút.

## 8. Đã chốt theo đề xuất (2026-12-21, chờ xem lại)
1. **Làng cân nhắc định kỳ:** thế lực nơi chốn ở Đại Dực cân nhắc mỗi quý (trước đây chỉ khi thiếu quỹ).
2. **Chính sách:** ~~6 trục × 3 mức~~ → **7 thanh liên tục 0–100, cân nhắc mỗi quý, quán tính 10 điểm / quý, người chơi thấy chữ** (người dùng đổi hướng 2026-12-21, §3.2).
3. **Phe bên trong:** 2–4 phe tính bằng số mỗi nơi, không thành NPC riêng (trừ người có tên vốn là NPC).
4. **Người chơi làm người đứng đầu:** để W6.
