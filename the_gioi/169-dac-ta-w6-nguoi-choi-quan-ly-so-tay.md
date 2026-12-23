# 169 — Đặc tả W6: người chơi lập băng, quản lý, sổ tay (2026-12-21)

> **Trạng thái: bản nháp; câu §8 lấy theo đề xuất (người dùng «làm theo đề xuất», ghi `CAN-DUYET-LAI.md`), chờ xem lại. Chưa code.** Mọi số **tạm**. Phạm vi: Đại Dực, bản thử `?dd=1`.
> Nguồn đã chốt (tra theo `167` T11 trước khi viết): `09` §0, §8 và `10` §3–4 (băng C5, thăng cấp, soán ngôi); `19` (ba trục, động từ theo cấp, ba giai đoạn); `20` (giai đoạn một, đã code ở `the_luc_cv.js`); `21` (quản lý, **không ủy quyền**, tài nguyên rút gọn); `37` §2–3 (lập băng, sức hút, kế vị, thách đấu); `146` §7, §10, L14, L16; `164` §3.5 và câu 4; `15` §8.1 (nấc 19 là phá đảo, sau đó chơi tự do); `37` §7 (không có đại kết cục). Tổng hợp: `tong_hop_thiet_ke/B` §1.1–1.3, câu hỏi mở 4.

## 1. Đích
Sau khi đã mạnh, người chơi có **việc lớn để làm trong thế giới tự hành**: lập băng của mình, lớn dần thành thế lực, hoặc leo lên đầu một thế lực có sẵn, rồi tự tay điều hành, đúng luật NPC dùng. Quản lý chỉ ở mức **vài thẻ mỗi tháng**, không thành game chiến lược. Kèm một **sổ tay** gom mọi điều người chơi đã biết về thế giới.

## 2. Hiện trạng
- **Đã code:** gia nhập, cấp 7 → 4, uy tín, lương, nhiệm vụ theo vai trò (`the_luc_cv.js`, giai đoạn một `20`); kế vị khi chết (`vong_doi.js`); tranh ghế, thách đấu (`tranh_chuc.js`); sức hút người giỏi (`suc_hut.js`); nhà và quyền gia chủ (`quyen_nha.js`); Sổ thiên cơ (ngăn kéo bên phải, `ui/ngan_keo.js`): điều sắp tới, điều đã biết.
- **Chưa code:** lập băng, quản lý theo thẻ, soán ngôi, người chơi đứng đầu nơi chốn.
- **Chốt cần giữ:**
  - Lập băng: **tìm ít nhất 1 người, rủ, được đồng ý** (`37` §2.1, 2026-11-20; mới hơn mức 3 người ở `10` §4, nên theo `37`). NPC tự lập băng vẫn cần 3 người (`09` §2, `146` §9).
  - Sức hút `S = 0,5 × cảnh giới top 10 + 0,5 × danh tiếng top 10`; trần người = nền theo loại × S (`37` §2.2).
  - **Không ủy quyền:** người chơi tự xử thẻ; thẻ không xử thì **giữ nguyên**; phó chỉ đề xuất, cảnh báo (`21` §6).
  - Tài nguyên rút gọn: nhân lực là một số, vật tư theo loại tổ chức (`21` §9.3).
  - Băng của người chơi chịu hậu quả **giống băng NPC** (`10` §4): truy nã, bị tiễu, tan.
  - Làm **băng nhỏ của người chơi trước**, rồi mới tới quản lý bộ phận trong thế lực có sẵn (`21` §9.2).

## 3. Thiết kế

### 3.1 Lập băng
- **Điều kiện:** có một **chỗ đứng** ở một nút (nhà của mình, nơi thuê, hoặc một chỗ hoang như hang, trại cũ) và rủ được **ít nhất 1 NPC** đồng ý.
- **NPC đồng ý hay không** là cân nhắc của chính NPC qua `CN` (không phải ngưỡng hảo cảm cứng của `10` §4): lợi = hảo cảm với người chơi, sức hút S, lương hứa, chỗ dựa (đang không thế lực, bị truy nã, mất chỗ); hại = rủi ro theo người bị truy nã / thế lực thù, bỏ chỗ cũ, khác nếp (tính cách hợp hay ghét người chơi, bảng `29`). Ngưỡng 25 / 0 / −25 của `10` §4 chỉ dùng làm số kiểm tra khi đo.
- **Băng sinh ra** là thế lực **C5** như băng NPC (`09`): mã riêng, tên do người chơi đặt (gợi ý từ bộ sinh tên `10` §2), loại theo việc chính người chơi chọn (`09` §3), bộ chức vụ C4 theo loại. Người chơi là thủ lĩnh cấp 1.
- **NPC khác tự xin vào** theo `37` §2.2: gần chỗ đứng, hợp tính với thủ lĩnh, sức hút S; mỗi người tự cân nhắc qua `CN`, có trần người = nền × S, tối đa 40 người như mọi C5.
- **Ở lại hay rời:** mỗi tháng NPC trong băng cân nhắc ở / rời qua `CN` (hảo cảm, chia chiến lợi phẩm, bị bỏ mặc, trái đạo nghĩa của họ, `10` §4). Rời vì thù có thể thành đối thủ.
- **Lớn lên:** băng của người chơi thăng C5 → C4 → C3 theo đúng bảng `10` §3 như băng NPC; hạ cấp cũng vậy.

### 3.2 Một tháng của người chơi làm thủ lĩnh: thẻ
- **Kỳ = một tháng** (khớp lượt thế giới). Đầu tháng hiện **2–3 thẻ** cho băng C5, 3–4 cho C4, tối đa 5 cho C3 trở lên (`21` §6: số thẻ vừa phải cả ở cấp cao).
- **Bốn nhóm thẻ** (`21` §5): phân bổ (nhân lực, vật tư, bạc), nhân sự (thu nhận, bổ nhiệm, xử phạt), chỉ đạo (việc chính tháng này: làm ăn, cướp, thu phí, tu luyện, tiễu, mở cơ sở), đối ngoại (từ cấp 3 của thế lực có sẵn, hoặc khi băng của mình đã là C4: hoà, liên minh, cống, tối hậu thư `168`).
- **Lựa chọn trên thẻ là đúng các hành động `tl_*`** mà người đứng đầu NPC cân nhắc trong `tl_quyet.js` và `168`. Không có hành động riêng cho người chơi (`159` câu 4). Thẻ chỉ hiện 2–3 hành động hợp tình hình nhất.
- **Phó đề xuất:** trên mỗi thẻ đánh dấu lựa chọn mà phó (NPC cấp 2) sẽ chọn, tính bằng `CN` theo tính cách phó, kèm một câu lý do. Đây là đề xuất, không tự làm (`21` §6).
- **Không xử lý thẻ** = giữ nguyên như tháng trước; hậu quả tự nhiên của sổ thế lực vẫn chạy (thiếu bạc thì nhân lực hao, đoàn kết giảm, `so_tl.js`). Không thêm phạt riêng.
- **Thẻ khủng hoảng** (L16): chỉ khi thiếu hụt, hiện thêm một thẻ cắt chi / vay / bán / đền.
- **Chỉ số hiện trên băng** (`21` §5, chữ chứ không số chính xác): nhân lực, ngân quỹ, uy tín, an ninh nơi đứng, thù hận với bên ngoài.
- **Phải ở đâu để xử thẻ:** thẻ phân bổ, nhân sự, chỉ đạo xử ở bất cứ đâu khi tin từ băng đã tới; thẻ đối ngoại và chiến cần có mặt ở nút nhà. **Tin về băng** tới người chơi qua cán bộ mang tin (L14), trễ theo đường đi (0–3 ngày ở bản thử).

### 3.3 Trong thế lực có sẵn (giai đoạn hai và ba của `19`)
- **Giai đoạn hai, cấp 4** (đứng đầu một bộ phận / chi đà): thẻ phân bổ trong bộ phận, nhân sự cấp 5–6, chỉ đạo việc bộ phận; **xin cấp tài nguyên từ đơn vị cha** là một thẻ, cấp trên (NPC) cân nhắc qua `CN` cho hay không (trả lời câu mở `21` §8.2).
- **Giai đoạn ba, cấp 3 → 1:** biểu quyết việc lớn, xử phạt, ngoại giao, kế vị (`37` §3.1), thách đấu (`37` §3.2, chỉ tổ chức chiến đấu), **soán ngôi** theo 5 cách của `10` §4. **Lên được cấp 1** của thế lực có sẵn, qua kế vị, thách đấu hoặc soán ngôi, không có đường riêng.
- **Ép cấp dưới trái ý** (câu mở `21` §8.5): được ra lệnh; NPC nhận lệnh vẫn tự cân nhắc qua `CN` nhận / từ chối / rời, ép thì hảo cảm giảm. Không có lệnh nào chắc chắn được làm.
- **Đi xa khi đã ở cấp cao:** không cấm đi lại (khác đề xuất cũ `19` §4); thẻ đối ngoại và chiến chờ tới khi về nút nhà, giữ nguyên trong lúc chờ.
- **Chọn phe đại kiếp:** chỉ ở chế độ cốt truyện, để sau (`167` T7).

> Người dùng 2026-12-21: «tài nguyên chủ yếu trong thế lực riêng, còn thành trấn sẽ tương đối ít, và võ giả cũng vậy … khi có thế lực thì có các phân đà, khi người đủ mạnh thì sẽ giới thiệu đi lên phân đà cao hơn … các thế lực ngoài thành trấn sẽ có cơ chế tự thu thập hoặc đi mua nguyên liệu từ trấn, thành hoặc người bán sẽ đến những nơi đó bán».

### 3.3b Mạnh hơn cả thế lực mình: lên nơi mới (sửa 2026-12-21)
- Khi người chơi ở cấp cao nhất có thể của một thế lực nhỏ (không còn phân đà nào cao hơn để tiến cử, `156` §3.10b), có hai đường: **sang thế lực lớn hơn** (rời, xin vào nơi khác), hoặc **cùng thế lực lên nơi mới**.
- **Lên nơi mới** là hành động thế lực `tl_doi_tru_so`: chọn một nút tốt hơn (tài nguyên, kiểm soát được), **mang theo một phần người** (người chịu đi tự cân nhắc qua `CN`), **nơi cũ thành phân đà**. Dùng điều kiện thăng tầng `10` §3 (đủ người, nấc thủ lĩnh, giữ được nút) để thế lực lên C3 / C2.
- **Ai quyết:** người đứng đầu. Người chơi là đứng đầu (băng của mình, kế vị, thách đấu) thì là một thẻ; người chơi là cán bộ cấp cao thì là **thẻ đề xuất**, người đứng đầu NPC cân nhắc qua `CN`. NPC đứng đầu cũng tự làm khi thế lực đủ sức.
- Phân biệt với ly khai (`168` §3.8): ly khai là tách ra chống lại; lên nơi mới là cả thế lực cùng đi, giữ tên, nơi cũ vẫn là của mình.
### 3.4 Người chơi đứng đầu nơi chốn (`164` câu 4)
- Khi băng hay thế lực của người chơi **chi phối** một nơi (theo luật đổi chủ `168` §3.6), người chơi giữ ghế người đứng đầu nơi đó, hoặc bổ nhiệm một cán bộ giữ.
- Mỗi quý hiện thẻ **«Nơi này»**: kéo mỗi thanh chính sách `164` §3.2 tối đa **±5** (cùng bước NPC thử), quán tính như NPC. Phe bên trong phản ứng như với người đứng đầu NPC (`164` §3.3).
- Không xử thẻ thì thanh giữ nguyên. Triều đình vẫn đứng trên (thuế, lệnh trưng người, phạt) như mọi nơi.

### 3.5 Sổ tay người chơi (`167` T3)
Thêm các mục vào **Sổ thiên cơ** có sẵn, không mở màn hình mới. Mỗi dòng ghi **nghe từ ai, khi nào**; tin cũ có thể sai (L14) và hiện gạch khi đã bị bác (như `tin_lan.js`).

| Mục | Đọc từ | Ghi chú |
|---|---|---|
| Nơi đã biết | sổ biết `BIET` loại «nơi» (`158`), sương mù `S.sm` | nơi kín 1 / 2 đã biết; nơi đã dời hiện «có thể không còn» |
| Hành động đã mở | cờ người (`165` §3.1b) | hành động ẩn đã mở ở đâu, nhờ ai |
| Thế lực và nơi chốn | thẻ «Nơi này» lần cuối thấy (`164`), quan hệ đã nghe, chiến sự (`168`) | chính sách theo điều đã biết |
| Bãi săn | điều đã nghe về ổ và loài (`157` §7) | loài, bậc, mùa |
| Người | quen, `BIET` về người | đã có một phần ở Hồ sơ NPC |
| Băng của mình | sổ thế lực của băng | các thẻ đang chờ, tin mới nhất từ cán bộ |

Sổ tay **chỉ đọc** từ các sổ đã có, không lưu thêm trạng thái riêng.

### 3.6 Sự kiện còn lại (dòng W6 của `146` §11)
Rà 17 mẫu của `70` §3 xem mẫu nào đã có chỗ:

| Mẫu | Ở đâu |
|---|---|
| DH-02, DH-03, DH-04 đại hội; BD-02 đại lễ, tang lễ | `154` E1–E2 |
| CT-01, CT-02, CT-04 chiến; tiễu phỉ | `168` |
| CT-03 biên chiến; BC-03 cố đô | để sau (chỉ có Đại Dực; chế độ cốt truyện) |
| BC-01 bí cảnh | đã code (`bi_canh.js`) |
| BC-02 di tích | `158` §3.2 |
| BD-01 thiên tai, dịch | `154` E3 |
| CD-02 linh dược chín | `155` R3, `154` §3.2 |
| **DH-01 thiên hạ võ lâm đại hội** | **chưa có chỗ:** bản thử chỉ Đại Dực, đề xuất chạy như DH-02 phóng to (mời thế lực C1 Đại Dực chủ trì, 3 năm một lần) |
| **DH-05 hội đấu giá** | **chưa có chỗ:** cần W3b (thương hội, đoàn hàng); đặc tả cùng đợt W3b |
| **CD-01 thần công xuất thế** | đã có code tranh đoạt vật (`tranh_doat.js`) và cơ duyên không lặp (`co_duyen.js`) nhưng chưa vào khung `154`: chuyển sang mẫu của khung, giữ luật cũ |
| **CD-03 truyền thừa cao nhân** | bước 8 cốt truyện nhỏ (`170`) |

### 3.7 NPC cùng luật
Mọi thứ người chơi làm ở đây NPC đều làm được và ngược lại: NPC tự lập băng (`09`, `168` §3.9), NPC được thẻ ngầm là chính các hành động `tl_*` qua `CN`. Chỗ khác duy nhất là **giao diện thẻ** và **sổ tay**, đều chỉ là xem.

### 3.8 Sau phá đảo
Chế độ thường: nấc 19 là phá đảo (`15` §8.1), không có đại kết cục (`37` §7). W6 là vòng chơi chính sau đó: giữ và lớn băng, thâu tóm, đứng đầu nơi chốn. Không thêm cơ chế riêng cho «trùm bản đồ».

## 4. Chia đợt
Mã **M** (quản lý). Đứng sau W5 (`168`) trong thứ tự `167` §4.

| Đợt | Nội dung | Đạt khi |
|---|---|---|
| M1 | Lập băng (§3.1): chỗ đứng, rủ người qua `CN`, băng C5, xin vào, ở / rời | Bot người chơi lập được băng; 30 năm băng NPC và băng người chơi theo cùng số đo |
| M2 | Thẻ tháng (§3.2): bốn nhóm, phó đề xuất, giữ nguyên khi bỏ, thẻ khủng hoảng, tin về băng | Một tháng không quá 3 thẻ ở C5; bỏ thẻ 12 tháng liền thì băng vẫn chạy theo luật sổ thế lực |
| M3 | Sổ tay (§3.5) trong Sổ thiên cơ | Mỗi mục đọc đúng sổ gốc; tin sai hiện gạch |
| M4 | Giai đoạn hai, ba trong thế lực có sẵn (§3.3); soán ngôi 5 cách; đứng đầu nơi chốn (§3.4) | Người chơi lên được cấp 1 qua ít nhất hai đường; thẻ «Nơi này» đổi thanh đúng bước |
| M5 | Sự kiện còn lại: DH-01 thu nhỏ, CD-01 vào khung `154`; DH-05 cùng W3b | Mỗi mẫu có chỗ chạy thật |

## 5. Đo
- Thời gian người chơi bỏ cho thẻ: số thẻ mỗi tháng, số lựa chọn mỗi thẻ (mục tiêu ≤ 3 thẻ, ≤ 3 lựa chọn).
- Băng người chơi so với băng NPC cùng cỡ: tỉ lệ sống 5 năm, tốc độ lên C4 (không chênh quá 1,5 lần theo mỗi chiều: người chơi không được ưu ái, cũng không bị thiệt vì giao diện).
- Bot «bỏ mặc»: lập băng rồi không xử thẻ 2 năm: băng suy theo luật, không lỗi.

## 6. Rủi ro
- **Thành game quản lý:** giữ trần thẻ; mọi chi tiết khác tự chạy theo sổ.
- **Người chơi quá mạnh:** băng của người chơi có thủ lĩnh nấc cao hút người nhanh. Sức hút đã kẹp trần theo cấp; luật thăng cấp `10` §3 giữ nhịp.
- **Lệch nguồn:** `37` (1 người) và `10` (3 người) khác nhau về số người lúc lập băng; đặc tả theo `37` vì mới hơn và có chữ chốt (ghi ở §2).

## 7. Code dự kiến
- `demo/he/bang_nc.js` (mới): lập băng, sổ băng (dùng chung `S.tgx.tl` như thế lực khác), xin vào / ở / rời qua `CN`.
- `demo/he/the_quyet.js` (mới): sinh thẻ tháng từ danh sách hành động `tl_*` của `tl_quyet.js`, phó đề xuất, áp lựa chọn bằng cùng đường áp (`lam`) trong `tl_quyet.js` (cần mở ra ngoài).
- `ui/ngan_keo.js`: thêm mục sổ tay vào Sổ thiên cơ; thẻ hiện ở hộp riêng đầu tháng.
- Hành động mới trong `CN`: `np_vao_bang`, `np_o_lai`, `np_roi_bang` của NPC; **tra `CN.yt` trước**, dùng lại yếu tố hảo cảm, rủi ro, nghĩa vụ đang có.

## 8. Đã chốt theo đề xuất (2026-12-21, chờ xem lại)
1. **Lập băng:** 1 NPC đồng ý là đủ (theo `37`); NPC đồng ý, xin vào, ở, rời qua `CN`, không ngưỡng hảo cảm cứng.
2. **Kỳ quản lý:** một tháng; 2–3 thẻ ở C5, tối đa 5 ở cấp cao; lựa chọn là các hành động `tl_*` của NPC; phó đề xuất; bỏ thẻ thì giữ nguyên, không phạt thêm.
3. **Thế lực có sẵn:** xin cấp tài nguyên từ cha là một thẻ; lên được cấp 1 qua kế vị, thách đấu, soán ngôi; ra lệnh trái ý được nhưng NPC vẫn tự cân nhắc; không cấm đi lại ở cấp cao.
4. **Đứng đầu nơi chốn:** khi băng chi phối nơi đó; thẻ «Nơi này» mỗi quý, mỗi thanh ±5 như NPC.
5. **Sổ tay:** mục mới trong Sổ thiên cơ, chỉ đọc từ các sổ đã có, ghi nguồn và ngày.
6. **Sự kiện còn lại:** DH-01 chạy thu nhỏ ở Đại Dực; DH-05 đặc tả cùng W3b; CD-01 chuyển vào khung `154`; CD-03 sang bước 8.
