# 168 — Đặc tả W5: xung đột, đổi chủ, phụ thuộc, thế lực tự phát (2026-12-21)

> **Trạng thái: bản nháp; câu §8 lấy theo đề xuất (người dùng «làm theo đề xuất», ghi `CAN-DUYET-LAI.md`), chờ xem lại. Chưa code.** Mọi số **tạm**. Phạm vi: Đại Dực trên bản thử `?dd=1` (`156` §1.1).
> Nguồn: `09`, `10` (thế lực động C5), `36` §5 (bành trướng, vùng chiến), `146` §5.1, §5.6, §6.3–6.5, §9, §11 dòng W5, §12 (L4, L5, L6, L8, L9, L10, L14); `70` §4.2 và §11.4; `151` §5, §8 câu 5; `154` §3.2 và E3; `156` §3.7, §3.10, §8 câu 4–5; `158` §3.2; `164`; `167` §3 (T1, T4, T8).

## 1. Đích
Thế lực Đại Dực tranh nhau thật: có lúc căng, có lúc đánh, có lúc mất đất, quy thuận, tách ra hay mọc thêm; nhưng **cuộc nào cũng phải kết thúc** và **30 năm không ai nuốt cả nước**. NPC và người chơi cùng một luật; người chơi chen vào được ở mọi pha mà không bị ép.

## 2. Hiện trạng
**Bản thử (đo bằng `node` từ `data.js` + `dai_duc.js`):** 47 thế lực có mặt ở 29 nút; trong đó 7 thổ phỉ, 2 thủy phỉ, 5 ma giáo / sát thủ, 2 thế lực quan phủ (C0-01, C0-02). Điểm quan hệ gốc (`quan_he_tl`): **76 cặp thù** (≤ −2) và 22 cặp thân (≥ 2). **Không có phân đà (`cha`) nào, không có cặp phụ thuộc nào.**

**Code đã có, dùng lại:**
- `dan_so.js`: mức kiểm soát mỗi nút và `duoi` (12 tháng gần nhất, tháng nào chi phối dưới ngưỡng); ghi nhưng **chưa đổi chủ** (`148` §4).
- `so_huu.js`: `SHU.doiChi(nút, thế lực)` đổi chi phối.
- `tl_quyet.js`: `tl_gianh` (giành điểm tài nguyên qua `CN`, xác suất thắng a² / (a² + b²)); bậc thang khủng hoảng (cắt chi, bỏ cứ điểm, bán, vay).
- `so_tl.js`: ngân khố có trần 24 tháng chi; đoàn kết `dk`; nhân lực `ty`.
- `tra_dua.js`: sổ nợ giữa thế lực (giết, bắt, cướp người của nhau), người đứng đầu chọn bỏ qua / đòi bồi thường / giảng hoà / cảnh cáo / trả đũa; **chưa qua `CN`**.
- `tranh_chuc.js`, `vong_doi.js`: tranh ghế, kế vị khi thủ lĩnh chết.
- `the_luc_qh.js`: điểm quan hệ động giữa thế lực.

**Thiết kế đã chốt cần theo:** chiến tranh sinh từ áp lực, không có mốc cố định; **tuyên chiến cách 3 ngày** mới giao tranh (`70` §11.4); mỗi cuộc có mục tiêu, mỏi mệt, phải kết thúc (`146` §6.4, L10); phụ thuộc phải cống từ quỹ thật, phân đà không cống (`146` §6.5); thế lực tự phát cần động cơ, chỗ hở, từ 3 người, một cái cớ, có trần (`146` §9); diệt thủ lĩnh không tự thành chủ (`146` §10).

## 3. Thiết kế

### 3.1 Một khung xung đột, bốn cỡ
Mọi xung đột là **một mẫu sự kiện trong khung `154`** (`su_kien_tg.js`, lịch chung `S.sktg`), không có module chiến tranh riêng. Bốn cỡ dùng chung pha và luật, khác quy mô và mục tiêu cho phép:

| Mẫu | Ai với ai | Mục tiêu cho phép | Trần Đại Dực (tạm) |
|---|---|---|---|
| CT-02 Tranh địa bàn | bang phái, thổ phỉ, thương hội, thế gia | một điểm tài nguyên, một bến, chi phối một nút | 2 cùng lúc |
| CT-01 Tông môn chiến | tông môn, võ quán, thế gia lớn | một nút, ép phụ thuộc, một món nợ lớn | 1 cùng lúc, 2 mỗi năm |
| CT-04 Thanh trừng | quan phủ với thế lực bị coi là phản / tà | dẹp một thế lực, bắt người đứng đầu | 1 mỗi 5 năm |
| Tiễu phỉ | quan phủ hoặc thế lực chi phối với sơn trại, thổ phỉ | dẹp một sơn trại | không trần riêng, chung ngân sách `154` |

CT-03 biên chiến quốc gia: để sau (bản thử chỉ có Đại Dực). Mỗi thế lực chỉ ở **một** cuộc chiến chủ động cùng lúc (bị đánh thì vẫn phải chống).

### 3.2 Khởi phát: áp lực cặp
Đồng hồ «Tranh cùng một điểm» của `154` §3.2 mở rộng thành **áp lực cặp** cho mỗi cặp thế lực có chạm nhau (cùng nút, nút kề, cùng điểm tài nguyên). Mỗi tháng cộng từ đầu vào sẵn có, không lưu số gốc:
- điểm quan hệ `TLQ` (thù càng sâu càng tăng);
- tranh chấp thật: cùng giữ người ở một nút có điểm tài nguyên, cùng muốn một nút (`tl_gianh`);
- **sổ nợ** chưa trả (`tra_dua.js`, §3.11);
- mục tiêu dài hạn của `156` (mở rộng, báo thù, độc chiếm tài nguyên, kình địch truyền đời);
- cớ mới trong tháng: người bị giết, đả thương nặng trên đài (`156` §3.9), cướp đoàn hàng;
- trừ đi: thoả thuận đang giữ (đình chiến, liên minh, quyền đi qua), giao thương lớn giữa hai bên, cùng phụ thuộc một chủ.

Vượt ngưỡng thì gieo **pha căng thẳng**. Áp lực cặp chỉ là **mầm**; khai chiến hay không là lựa chọn của người đứng đầu qua `CN` (§3.4).

### 3.3 Mục tiêu chiến
Mỗi cuộc có đúng **một mục tiêu**, khai lúc tối hậu thư, quyết định khi nào coi là đạt:
- **Điểm:** giành một điểm tài nguyên / bến (đạt khi bên kia rút người khỏi điểm).
- **Nút:** giành chi phối một nút (đạt theo luật đổi chủ §3.6).
- **Ép phụ thuộc:** bên kia quy thuận và cống (§3.8).
- **Nợ:** bên kia đền một món nợ (bạc, giao người, xin lỗi công khai).
- **Dẹp:** chỉ CT-04 và tiễu phỉ: bên kia tan (nhân lực dưới ngưỡng) hoặc thủ lĩnh bị bắt.

### 3.4 Pha và thời gian
`căng thẳng → tối hậu thư → tuyên chiến → giao tranh → kết cục → hậu quả`.
- **Căng thẳng (1–3 tháng):** hai bên dò tin, kéo đồng minh, có thể xin hoà giải hoặc **luận võ phân xử** (`156` §8 câu 4). Tin lan theo L9.
- **Tối hậu thư:** bên mạnh hơn (hoặc bên bị nợ) cân nhắc qua `CN` hành động `tl_toi_hau`: lợi = giá trị mục tiêu × khả năng thắng, uy; hại = chi phí, rủi ro, mỏi mệt dự kiến, đồng minh của bên kia. Bên nhận chọn: chấp nhận yêu cầu, xin luận võ, hay cự tuyệt.
- **Tuyên chiến:** giao tranh bắt đầu sớm nhất **3 ngày** sau tuyên chiến (`70` §11.4). Ở lớp số (tháng), trận đầu tính ở lượt tháng kế tiếp; ở nút người chơi đang đứng hoặc ở gần (hai mức chi tiết, `146` §10) thì dựng cảnh theo ngày và giữ đúng 3 ngày chờ.
- **Giao tranh:** mỗi tháng một **lượt giao tranh** (§3.5) cho tới khi có kết cục.
- **Trần cứng 24 tháng** giao tranh: hết hạn thì tự thành hoà trắng có đình chiến. *Luật cứng có lý do:* bảo đảm mọi cuộc có điểm dừng (L10) kể cả khi hai bên ngang sức và cân nhắc mãi chọn «đánh tiếp».

### 3.5 Lượt giao tranh (theo số)
- **Lực mỗi bên** = nhân lực đưa vào × chất (trung bình nấc cán bộ có tên tham chiến, 0,6–1,6) × hậu cần × sĩ khí.
  - Nhân lực đưa vào: người đứng đầu chọn mức dốc sức (ít / vừa / dốc hết) qua `CN`; dốc nhiều thì phần giữ nhà và thu tháng đó giảm.
  - **Hậu cần:** theo đường W3a từ cứ điểm gần nhất tới nơi giao tranh; mỗi cạnh qua đất thù hoặc an ninh thấp trừ thêm; đường bị chặn (§3.12) thì tụt mạnh.
  - **Sĩ khí:** đoàn kết `dk` và mỏi mệt (§3.7).
- **Kết quả tháng:** p = a² / (a² + b²) như `tl_gianh`, rút bằng `RNG.bam` theo hạt (kết quả thế giới, giữ xác suất).
  - Bên thua tháng mất 4–8 % nhân lực đưa vào, bên thắng 2–4 %; kiểm soát ở nút mục tiêu dịch về phía bên thắng.
  - Mỗi lượt có thể có **sự cố** (`70` §4.2): cán bộ có tên bị thương / bị bắt / tử trận, tiếp viện đến, phản bội. NPC có tên chết thật đi qua `KT.choChet` → kế vị như cũ.
- **Tiền và vật:** mỗi tháng chiến trừ ngân khố và kho thật của hai bên (lương, thuốc men); không đủ thì tụt sĩ khí, không sinh bạc mới (L8).

### 3.6 Đổi chủ (luật L4, dùng `duoi` sẵn có)
- **Mất chi phối:** trong 12 tháng gần nhất có **quá nửa** (≥ 7) tháng chi phối dưới **ngưỡng giữ** thì thế lực chi phối mất nút, không đòi liên tiếp.
- **Giành chi phối:** chỉ thế lực có kiểm soát ở nút đó ≥ **ngưỡng giành** (cao hơn ngưỡng giữ) mới nhận; không ai đủ thì nút **không ai chi phối** (chỗ hở cho thế lực tự phát §3.9).
- **Không tự thừa hưởng** (`146` §10): giết thủ lĩnh hay thắng một trận không chuyển nút; phải có người ở lại giữ đủ tháng.
- **Hành chính** (quan phủ) không đổi qua W5 trên bản thử: triều đình Đại Dực giữ thuế, luật, cổng mọi nút có người. Thế lực chỉ tranh **chi phối** (bảo kê, ưu tiên tuyển và khai thác).
- Khi đổi chủ: thoả thuận của chủ cũ ở nút đó **chuyển tiếp, huỷ có đền, hoặc bị quỵt** (sinh nợ L6), chủ mới chọn qua `CN`. Thanh chính sách của thế lực nơi chốn (`164`) không đổi ngay, nhưng phe «người của chủ cũ» bất mãn.

### 3.7 Mỏi mệt và kết cục
- **Mỏi mệt** (0–100) chỉ tăng trong một cuộc chiến (L10): + tổn thất tháng / nhân lực, + chi tháng / ngân khố, + 2 mỗi tháng. Là **yếu tố hại mới** `tl_moi` trong `CN`.
- Mỗi tháng sau lượt giao tranh, người đứng đầu mỗi bên cân nhắc: **đánh tiếp** (`tl_tiep`), **đề nghị hoà** (`tl_hoa`, kèm điều kiện), **quy thuận** (`tl_quy`), **rút** (`tl_rut`). Bên nhận đề nghị hoà cân nhắc `tl_nhan_hoa`.
- **Kết cục và thoả thuận** (dùng thực thể thoả thuận của `152` §3.4, thêm hai loại W5):
  - đạt mục tiêu → thoả thuận **đình chiến** 3 năm kèm điều khoản (nhường điểm, nộp nợ, cống);
  - hoà có điều kiện → đình chiến 3 năm;
  - quy thuận → quan hệ **phụ thuộc** (§3.8) + đình chiến;
  - rút → bên rút mất uy, đình chiến 2 năm;
  - sụp (bên nào nhân lực dưới ngưỡng tan) → không cần thoả thuận.
- **Phá đình chiến** = nợ một gốc (L6) + mất uy với mọi thế lực biết tin.
- **Liên minh** (loại thoả thuận thứ hai của W5): hai thế lực cùng sợ một bên thứ ba hoặc thân lâu năm; điều khoản: tham chiến khi bị đánh. Có giá (`146` §6.5): nghĩa vụ kéo vào chiến, mất mối làm ăn với bên bị chống.

### 3.8 Phụ thuộc, quy thuận, sáp nhập, ly khai
- **Lệch nguồn đã có lời giải:** `36` §5.1 (chốt 2026-11-20) ghi «không có cống nạp»; `151` §5 (chốt 2026-12-21, mới hơn) cho thế lực **phụ thuộc** phải cống. Theo chốt mới: quy thuận = phụ thuộc, giữ tên, chia phe, **có cống**; sáp nhập = phân đà, không cống.
- **Dòng cống** đã làm ở `156` F2 (`STL`, tỉ lệ tạm 10 % thu tháng, nợ cống). W5 thêm các lối vào và ra:
- **Vào phụ thuộc:** (a) quy thuận sau chiến; (b) tự xin, ở bậc «cầu viện hoặc quy thuận» của bậc thang khủng hoảng (`146` §6.3) khi bị đe doạ; (c) được che chở bởi thế lực lớn ở nút mình (`164` §3.4, nương tựa).
- **Cắt cống:** mỗi quý bên phụ thuộc cân nhắc `tl_cat_cong`: lợi = giữ bạc, uy; hại = sức trừng phạt của chủ × khoảng cách gần, nợ cống. Chủ biết tin thì cân nhắc: cảnh cáo, tăng người giữ, hay mở cuộc chiến mục tiêu «ép phụ thuộc».
- **Sáp nhập thành phân đà:** bên chủ cân nhắc `tl_sap_nhap` khi bên phụ thuộc ≥ 3 năm, hoặc thua chiến mất thủ lĩnh; điều kiện mềm qua `CN`: cùng phe chính / tà, bên nhỏ ≤ 1 / 3 quy mô, đoàn kết bên nhỏ thấp. Bên nhỏ **mất tên, thành phân đà** của bên chủ (`36` §5.2), khu và nhân lực chuyển sang, thôi cống, thu chuyển nội bộ; cán bộ bên nhỏ thành cán bộ phân đà (bất mãn tăng một thời gian).
- **Ly khai** (`146` §5.1): khi thủ lĩnh chết và người thua tranh ghế còn đủ người theo, hoặc phân đà xa, đoàn kết thấp: cân nhắc `tl_ly_khai`. Nhóm đi mang theo một phần nhân lực, kho, một cứ điểm; thành thế lực nhỏ mới (sổ rút gọn) hoặc quay về tên cũ nếu là phân đà sáp nhập.

### 3.9 Thế lực tự phát (theo `09`, `10` đã có, không viết lại)
Thiết kế «thế lực động» tầng **C5** đã có ở `09` (chốt 2026-11-19) và `10` (24 sự kiện cái cớ, bộ sinh tên, thăng / hạ cấp, băng người chơi). W5 chỉ nối nó vào khung mới:
- **Bốn điều kiện** (`09` §2, `146` §9): động cơ; chỗ đứng hở (kiểm soát thấp, nút không ai chi phối §3.6, gần đường nhiều hàng, vùng thú vô chủ); **từ 3 NPC** cùng cảnh ngộ; một **sự kiện cái cớ** trong 24 cái của `10` §1, chạy qua khung `154`.
- **Nguồn người** thêm từ hệ mới: dân lưu tán (`155` §3.7), đệ tử tản sau khi thế lực thua / tan (`70` §4.2), nhóm ly khai (§3.8).
- **Loại** theo `09` §3 (thổ phỉ, thủy tặc, sát thủ lục lâm, đánh thuê tự lập, băng đường phố, tàn dư môn phái); thủ lĩnh có nấc không vượt trần khu (`09` §6).
- **Vòng đời:** sinh ra kèm một **khu sự kiện «sơn trại tự phát»** (`158` §3.2) làm chỗ đứng; lớn lên, bị diệt, tan, quy phục theo `09` §6. **Thăng C5 → C4** theo bảng `10` §3 (20 người, thủ lĩnh nấc 5, giữ một nút ≥ 1 năm, thắng ≥ 3 lần đụng độ); hạ cấp theo cùng bảng.
- **Trần trên bản thử (tạm, trong khoảng `09` §4):** 1 mỗi nút, **5 ở Đại Dực**; quy mô lúc sinh 3–8 người, tối đa 40. Khu sơn trại tính chung ngân sách 6 khu sự kiện của `158`.
- Phản ứng của thế giới theo `09` §7 (quan phủ treo thưởng và tiễu, thương hội thuê hộ tống, chính đạo nhận diệt phỉ, hắc đạo chiêu mộ hoặc diệt), mỗi phản ứng là hành động `CN` của bên đó, không cổng cứng.

### 3.10 Chống quả cầu tuyết (`146` §6.5)
- **Chi giữ** tăng theo số cứ điểm và khoảng cách tới nút nhà (đã có `heXa` trong `dan_so.js`; W5 thêm hệ số theo số nút chi phối).
- **Kiểm soát loãng:** nhân lực chia đều cho các nút (đã có).
- **Đoàn kết giảm khi lớn nhanh:** mỗi nút mới trong 12 tháng trừ đoàn kết (tạm −4).
- **Liên minh chống kẻ mạnh:** yếu tố mới `tl_so_manh` (sợ kẻ mạnh) = phần sức của bên mạnh nhất trong vùng; đẩy các bên nhỏ liên minh, có giá như §3.7.
- **Triều đình đo riêng** (`164` §3.4b): không tính vào trần ngân khố dưới đây; đo bằng phần tài nguyên dải cao trong kho và số lần thanh trừng thành công.
- **Trần ngân khố:** `STL` đã có trần 24 tháng chi; W5 đo ngân khố thế lực giàu nhất so với tổng (`151` §8 câu 5) và chỉ thêm luật nếu số đo vượt (tạm: không quá 25 % tổng bạc các thế lực Đại Dực).

### 3.11 Sổ nợ sang `CN`
`tra_dua.js` giữ phần **ghi nợ** (ai nợ ai, mã gốc L6, tự nguội). Phần **quyết** (bỏ qua, đòi bồi thường, giảng hoà, cảnh cáo, trả đũa) chuyển thành năm hành động `CN` của người đứng đầu, yếu tố mới `tl_no` (nợ chưa trả, nặng theo loại việc). Nợ lớn không trả cộng vào áp lực cặp (§3.2) và có thể thành mục tiêu chiến «Nợ» (§3.3).

### 3.12 Nơi chốn, dân và đường khi có chiến
- **Cờ** (`165` §3.1): nút có giao tranh hoặc kề nút giao tranh bật cờ `chien_gan`; nút đổi chủ trong 3 tháng bật `vua_doi_chu`. Hành động theo cờ: chiêu mộ, bán lương giá cao, chạy loạn, nhận việc hậu cần.
- **Thế lực nơi chốn** (`164`): thanh trị an, cửa, thuế tự cân nhắc theo cờ chiến (đóng cửa, tăng thuế chiến), không có luật riêng.
- **Dân** (`155` §3.7): chiến làm giảm hấp dẫn của nút → dòng di dân; vượt ngưỡng thì `158` sinh **trại tị nạn** ở nút yên gần nhất.
- **Đường** (bước 7 còn lại, `167` T4): cạnh qua nút đang giao tranh bị **chặn có điều kiện** (hàm «quyền qua» L7: bên chiếm cho qua, thu phí, chặn, lẻn). Cạnh dài > 400 km (7 cạnh trên bản thử, `163` §4) có **điểm dừng** dọc đường (trạm, quán ven đường) là chỗ hậu cần và chỗ chặn; điểm dừng là dữ liệu cạnh, không thành nút.

### 3.13 Người chơi
- **Thấy:** cáo thị chiêu mộ, giá lương tăng, đường bị chặn, người tị nạn, tin lan (L14); ở xa thì nghe qua người mang tin, có trễ, có sai.
- **Chen vào** (`70` §4.2): làm lính, hậu cần / hộ tống, dò thám / bán tin, hoà giải, đứng ra luận võ, chọn phe, đứng ngoài trục lợi. Mỗi vai là hành động theo cờ của nơi đó (`165`), NPC dùng cùng hành động.
- **Trận thật:** người chơi tham chiến ở nút giao tranh thì vào **bản đồ vùng chiến** sinh ở nơi bị đánh và nhận trận thật theo hàng đợi, tối đa 4 vị trí mỗi bên cho phần người chơi (`36` §5.3); vắng thì thời gian chạy nhanh, kết quả theo lớp số; kết quả trận của người chơi cộng vào lực bên mình trong lượt tháng đó (có trần, để một người không lật cả cuộc chiến).
- **Chủ trì:** khi có chức vụ đủ cao (`70` §11.3); người chơi làm người đứng đầu: W6.

### 3.14 NPC thay người (`167` T8)
`vong_doi.js` hiện sinh NPC 18 tuổi «cùng nước» với người chết. Đổi: đặt người mới ở **nút có dân lớn nhất trong các nút của thế lực còn ghế trống**, nếu người chết có thế lực; không thì ở nút có dân lớn nhất trong nước (L1: người mới nằm trong số dân nút). Thế lực tan thì không sinh thay cho thế lực đó.

### 3.15 Chi phí mô phỏng
Áp lực cặp chỉ tính cho cặp có chạm nhau (bản thử ước dưới 200 cặp), mỗi tháng một lần; lượt giao tranh chỉ cho cuộc đang sống (≤ 3 cùng lúc). Không tính theo ngày ngoài nút người chơi đang ở.

## 4. Chia đợt
Mã **X** (xung đột). Đứng ở bước 13 của thứ tự gộp `167` §4, sau khi `154` E1–E3, `156` F2, `164` P2, `158` A3 đã chạy.

| Đợt | Nội dung | Đạt khi |
|---|---|---|
| X1 | Áp lực cặp; mẫu CT-02, tiễu phỉ; pha đủ; lượt giao tranh; mỏi mệt; kết cục, đình chiến; trần 24 tháng | 30 năm: có tranh địa bàn mỗi vài năm, cuộc nào cũng kết thúc, không thế lực nào sụp chỉ vì một trận |
| X2 | Đổi chủ theo `duoi` (§3.6), chuyển tiếp / huỷ / quỵt thoả thuận; cờ `chien_gan`, `vua_doi_chu`; chặn đường | Có nút đổi chi phối; có nút không ai chi phối một thời gian; đứt đường làm giá đổi |
| X3 | CT-01, CT-04; quy thuận, cắt cống, sáp nhập, ly khai, liên minh (§3.7–3.8); sổ nợ sang `CN` (§3.11) | Có cặp phụ thuộc mới sinh và có cặp tan; không chư hầu nào sụp chỉ vì cống |
| X4 | Thế lực tự phát C5 theo `09` / `10` (§3.9); NPC thay người (§3.14); điểm dừng cạnh dài | Có băng C5 sinh rồi tan, có băng lên C4; số NPC có tên giữ ổn |
| X5 | Người chơi chen vào (§3.13), trận thật cộng lực, sổ tay ghi chiến sự (gộp W6) | Người chơi đổi được kết cục một cuộc nhỏ, không lật được cuộc lớn một mình |

## 5. Đo (bản thử, 30 năm, công cụ đo chung `167` §4 bước 1)
- Số cuộc mỗi loại mỗi năm; độ dài trung vị; tỉ lệ kết cục (đạt / hoà / quy thuận / rút / sụp); **không cuộc nào quá 24 tháng**.
- Thế lực mạnh nhất: phần nút chi phối và phần ngân khố; **không ai chi phối quá nửa số nút có người** (`146` §11 «không ai nuốt một nước» trên bản thử).
- Tỉ lệ thế lực sụp vì đói so với vì thua trận (`146` §11).
- Số cặp phụ thuộc theo năm; **không chư hầu nào sụp chỉ vì cống** (nợ cống không tự kéo tới tan).
- Số băng C5 sinh / lên C4 / tan; số NPC có tên đầu và cuối.
- Thời gian một tháng mô phỏng và kích thước lưu trước / sau W5.

## 6. Rủi ro
- **Chiến liên miên:** 76 cặp thù trên bản thử. Giữ bằng trần mẫu, hồi chờ cặp (đình chiến 2–3 năm), mỗi thế lực một cuộc chủ động, và mỏi mệt.
- **Thế giới đứng yên:** ngược lại, cân nhắc quá thận trọng thì không ai đánh. Đo số cuộc mỗi năm; chỉnh ngưỡng áp lực, không thêm cổng.
- **Người chơi bị kéo vào ép buộc:** không có; mọi vai là lựa chọn. Chỉ khi người chơi là thành viên có nghĩa vụ thì có yếu tố nghĩa vụ trong `CN` của chính NPC đồng môn, người chơi vẫn tự chọn.
- **Lệch số tạm:** tỉ lệ tổn thất, ngưỡng giữ / giành ảnh hưởng mạnh; chỉnh sau khi đo.

## 7. Code dự kiến
- Mẫu CT-01/02/04, tiễu phỉ, sơn trại tự phát, 24 cái cớ của `10` §1: dữ liệu trong `the_gioi/du_lieu/su_kien_the_gioi.json`, chạy trong `demo/he/su_kien_tg.js` (`154`).
- `demo/he/xung_dot.js` (mới, nhỏ): áp lực cặp, lượt giao tranh, mỏi mệt, đổi chủ theo `duoi`; gọi `SHU.doiChi`.
- `tl_quyet.js`: hành động `tl_toi_hau`, `tl_chien`, `tl_tiep`, `tl_hoa`, `tl_nhan_hoa`, `tl_quy`, `tl_rut`, `tl_lien`, `tl_cat_cong`, `tl_sap_nhap`, `tl_ly_khai`, `tl_luan_vo`; **trước khi viết tra `CN.yt`**, dùng lại `tl_thu`, `tl_ton`, `tl_rui_ro`, `tl_suc`, `tl_uy`, `tl_doan_ket`; chỉ đăng ký mới `tl_moi` (mỏi mệt), `tl_no` (nợ), `tl_so_manh` (sợ kẻ mạnh) trong `cn_danh_muc.js`.
- `tra_dua.js`: giữ ghi nợ, bỏ phần quyết (chuyển sang `CN`).
- `vong_doi.js`: chỗ đặt NPC thay người (§3.14).
- Thoả thuận: thêm loại «đình chiến», «liên minh» vào thực thể của `152` §3.4.

## 8. Đã chốt theo đề xuất (2026-12-21, chờ xem lại)
1. **Khung:** xung đột là mẫu sự kiện trong `154`, bốn cỡ (CT-02, CT-01, CT-04, tiễu phỉ); CT-03 để sau.
2. **Thời gian:** giữ 3 ngày chờ sau tuyên chiến (`70` §11.4) ở nút người chơi đang ở; lớp số tính trận ở lượt tháng kế tiếp; trần cứng 24 tháng giao tranh.
3. **Đổi chủ:** chỉ chi phối đổi trên bản thử; hành chính (triều đình) không đổi qua W5. Mất khi ≥ 7 / 12 tháng dưới ngưỡng giữ; nhận khi ≥ ngưỡng giành, không ai đủ thì nút không ai chi phối.
4. **Phân đà và phụ thuộc:** sáp nhập khi phụ thuộc ≥ 3 năm hoặc thua mất thủ lĩnh; cắt cống xét mỗi quý; liên minh là thoả thuận có giá.
5. **Thế lực tự phát:** dùng thiết kế C5 của `09` / `10` (đã chốt), nối vào khung `154` và khu sơn trại `158`; trần bản thử 1 mỗi nút, 5 ở Đại Dực; thăng C4 theo bảng `10` §3.
6. **Người chơi:** chen vào bằng hành động theo cờ; trận thật cộng lực có trần; làm người đứng đầu để W6.
