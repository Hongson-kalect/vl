# 157 — Yêu thú: ổ lan dần và yếu dần, đầu ổ, mùa, thú hoạn (đặc tả, 2026-12-21)

> **Trạng thái: ĐÃ DUYỆT 2026-12-21** («Theo bạn, làm tiếp»: cả 6 câu §8 theo đề xuất, ghi ở `CAN-DUYET-LAI.md`). **Y1–Y2 đã code 2026-12-23** (bước 3.3, bản thử Đại Dực: `o_thu.js`, `dau_o.js`, `di_san.js`); **Y3 đã code 2026-12-23** (bước 3.4: `thu_hoan.js`), trừ việc chiếm nơi khi dân bỏ (chờ cơ chế đổi chủ). Bước 4 của thứ tự `153` §2. Viết trên Claude Duet (không chạy game); mọi số **tạm**. Phạm vi **Đại Dực trước**, như `156` §1.1. Câu cần chốt ở §8, mỗi câu có lựa chọn đề xuất.
> **Cập nhật 2026-12-21 (lần 3), theo hướng người dùng** («map rộng; phân bố đều cấp thấp, thưa dần cấp cao; tạo các ổ rồi để tự lan, tự cân bằng với NPC; không chỉ một boss, một loài không chỉ một nấc, một vùng nhiều loài, mỗi loài một dải; quái lan dần và yếu dần, càng sâu càng mạnh»): **bỏ 12 bãi thú cố định**, thay bằng mô hình **ổ lan dần** (§3.0–3.2); thêm đối chiếu `155` và chi phí mô phỏng; viết lại §4–§8.
> Cập nhật lần 2 (thay ở lần 3): đo khoảng cách từ bản đồ (§2), thú không xấu hẳn §3.8, quan hệ «dữ» §3.9, sự kiện §3.10 vẫn giữ.
> Nguồn: `07`, `68` §2, `69`, `106` §3, `131`; dữ liệu `vung_yeu_thu.json` (21 vùng), `vung_yeu_thu_khu.json` (23 vùng, vị trí đã chỉnh), `hung_thu.json` (18 loài, bậc 1–5), `su_kien_vung_yeu_thu.json` (75 sự kiện), `TN` (`data_tai_nguyen_game.js`: 75 nguyên liệu yêu thú); code `di_san.js` (`DSAN`), `demo/dd/san.js` (4 vùng săn đầu game), `the_luc_them.js` (treo thưởng), `154` (khung sự kiện), `155` (tài nguyên, di dân), `156` (mục tiêu «bảo hộ dân»).

## 1. Đích
Yêu thú là **áp lực sống** của thế giới tự hành: đàn thú có số thật, lớn lên khi bị bỏ mặc, tràn xuống nơi có người, và thành chuyện (dân bỏ làng, thế lực tiễu thú, treo thưởng). Đồng thời là **nguồn món dải cao** (`155`) mà chỉ võ giả lấy được.

## 2. Hiện trạng

> **Lưu ý 2026-12-21 (`161`):** số đo trong mục này lấy trên bản đồ đầy đủ (Đại Dực 58 nút). Bản thử `?dd=1` (29 nút) cho số khác (cạnh trung vị 235 km, vùng thú gần nhất trung vị 120 km); đo lại khi chốt bản đồ nền (`161` §6).


| Phần | Đang có | Vấn đề |
|---|---|---|
| Vùng | 23 vùng (13 vô chủ, 10 trong nước). Đại Dực: **2 trong nước** (VY-14 Rừng Thần Mộc, bậc 1 Thiết Bì Hắc Hùng; VY-15 Vách Hoàng Long, bậc 3 Kim Điêu Liệp Phong) và **4 vô chủ giáp ranh** (VY-01 Khuyết Môn bậc 3, VY-06 Hoàng Tuyền Cổ Mộ bậc 3, VY-10 Cổ Mộ U Ám bậc 3 Huyết Bức Vương, VY-12 Hẻm Nham Hỏa bậc 2 Xích Viêm Liệp Báo) | Mỗi vùng **một loài**; Kim Điêu có ở 3 vùng quanh Đại Dực; quanh Đại Dực không có bậc 4 |
| Đàn thú (code) | `DSAN`: `S.yt[nút\|loài]` số con thật theo điểm tài nguyên; sinh lại; sức chứa giảm theo dân; vượt 1,2 × sức chứa thì tràn sang nút kề (25 %/tháng); tấn công dân (`pCong`); ổ gốc luôn hồi khi cạn | Không có ổ, không có thú vương; tràn và tấn công chỉ ghi nhật ký, chưa thành chuyện cho thế lực |
| Thú thường | `DSAN` 5 loài (thỏ, cá, hươu, lợn lòi, sói), mùa sinh sản; `dd/san.js` 4 vùng săn đầu game bậc 0 (sói xám, lợn lòi, sói đầu đàn) | Ổn, giữ |
| Nguyên liệu | 75 món yêu thú (18 loài × bộ phận), dải theo bậc; 24 điểm có món yêu thú ở Đại Dực và vùng giáp ranh | Chưa có món riêng của thú vương |
| Sự kiện | 75 sự kiện vùng yêu thú (giữ theo `154` câu 1) | Rút ngẫu nhiên theo xác suất, không đọc số thú |
| Thế lực | Đại Dực **không có thế lực ngự thú / thú liệp** (6 nước kia có) | Không ai sống bằng nghề săn yêu thú để nhận việc tiễu |
| Khoảng cách (đo bằng đường ngắn nhất trên cạnh của `DATA.ban_do`) | 56 nơi có người ở Đại Dực; tới vùng thú gần nhất: trung vị **335 km**, một phần tư số nơi xa hơn 427 km, xa nhất 1.053 km. **39/56 nơi không có vùng thú trong 170 km.** 4 vùng săn bậc 0 của bản thử (`dd/dai_duc.js`) chỉ cách 4 làng 60 km | Đi bộ 40 km mất 1 giờ tinh lực, tháng có 24 giờ: 335 km một chiều là khoảng 8 giờ, đi về ngốn **gần 3/4 tháng**. Đúng là ít vùng và xa |
| Sự kiện chủ ổ | 23 sự kiện «săn chủ ổ» (`VY-chu_o`) đã viết, mỗi vùng một | Dùng làm sự kiện thú vương (§3.2), thay vì viết mới |
| Món rớt so với `155` | 75 món yêu thú theo dải: **dải 1: 10, dải 2: 4, dải 3: 22, dải 4: 18, dải 5: 21** (tháp ngược). Ở Đại Dực chỉ có món dải 1 và 3 | Trái với hình `155` (điểm dải 1: 97, dải 2: 72, dải 3: 74, dải 4: 31, dải 5: 27: dày ở thấp, thưa ở cao). Cần món dải thấp |
| Lỗi dữ liệu | VY-06 bậc 3 nhưng khuyến nghị «Đại Tông Sư» (luật `68`: bậc 3 → nấc 10) | Sửa ở đợt Y1 |

## 3. Thiết kế

### 3.0 Mô hình: ổ lan dần, yếu dần
- **Ổ** là nguồn duy nhất của một đàn: một loài, một **bậc ổ**, đặt ở một nút (vùng yêu thú, hoặc vùng hoang quanh một thôn có rừng / núi / hang). Ổ không bao giờ tuyệt hẳn: cạn thì hồi về mức tối thiểu (code đã có `ytHoi` ở nút gốc).
- **Đàn lan theo cạnh đường** khi đông quá sức chứa (code đã có, `lanTu`, `pLan`), và **yếu đi một bậc mỗi cạnh** rời ổ: ổ bậc 3 thì nút kề có con bậc 2, kề nữa bậc 1. Tới dưới dải của loài thì loài không lan tiếp. Nên **càng đi sâu về ổ càng mạnh**, và quanh mọi vùng dữ luôn có một vành thú yếu để người mới săn.
- **Mỗi loài một dải** 2–3 bậc (ví dụ sói 0–1, hắc hùng 1–3, kim điêu 2–4). Một loài có **nhiều ổ ở nhiều bậc**, nên có nhiều đầu ổ, ở nhiều nấc. Một nút có thể có **nhiều loài** cùng lúc (từ nhiều ổ lan tới).
- **Tự cân bằng với NPC và dân:** sức chứa mỗi nút giảm theo số dân (đã có, `danK`) và theo khoảng cách tới ổ; NPC và người chơi săn thì vơi; không ai săn thì đông lên, lan xa hơn, sinh thú hoạn (§3.4); thế lực tiễu thì lùi lại. Không cần đặt tay «bãi thú»: nơi nào có thú là do đàn lan tới.
- **Dày thấp, thưa cao:** ổ bậc thấp nhiều và rải đều, ổ bậc cao ít và ở biên, núi, vùng yêu thú. Đại Dực (tạm, script chọn ở Y1, bạn sửa tay): khoảng **16 ổ bậc 0–1** ở thôn có rừng / núi / hang (Đại Dực có 39 nút có rừng, 9 có núi, 3 có hang), **6 ổ bậc 2**, **6 ổ bậc 3** (các vùng yêu thú hiện có và giáp ranh), **2 ổ bậc 4** ở lõi vùng xa nhất (§8 câu 2).
- **Khoảng cách:** mỗi cạnh trung vị 97 km. Ổ bậc 1 lan được tới 1–2 cạnh, nên với ~16 ổ thấp gần như mọi thôn có thú bậc 0–1 cách một cạnh, thay cho 335 km hiện nay. Con dải cao vẫn phải đi xa: đó là điều dải cao đáng giá.

### 3.1 Tầng trong vùng yêu thú
Vùng yêu thú lớn là nơi ổ bậc cao nằm: vùng ngoài = bậc ổ − 2, vùng sâu = bậc ổ − 1, ổ = bậc ổ (cùng luật yếu dần, chỉ là bên trong một nút). Khớp các nơi đã có tên trong `103` (vùng ngoài, điểm thu thập, vùng sâu, ổ thú).

### 3.2 Đầu ổ và thú vương
- **Mọi ổ có một đầu ổ** ở bậc ổ: đánh thật, không phải đàn. Hạ được thì rớt món riêng, đàn mất đầu: không lan trong 12 tháng, sau 12–24 tháng một con lên thay (tất định theo hạt).
- Ổ bậc 3 trở lên thì đầu ổ là **thú vương** có tên, tin lan theo L9, người hạ có danh (thế lực của người đó được danh như `156` §3.9). Một loài có thể có vài thú vương ở vài ổ.
- Dùng 23 sự kiện `VY-chu_o` sẵn có làm sự kiện săn đầu ổ.

### 3.2b Món rớt theo bậc con bị hạ
Con ở bậc nào thì món rớt **ở dải đó** (bậc 0–1 → dải 1, bậc 2 → dải 2, …; bậc 0 là thịt, da thường). Lượng món ra thế giới vì thế tự đi theo số con mỗi bậc: dày ở thấp, thưa ở cao, cùng hình với `155`. Cách đặt tên món theo dải ở §8 câu 4.

### 3.3 Mùa
- Xuân: đàn sinh nhiều hơn (dùng `CF.mua` đã có).
- Đông: thiếu mồi, **lan xa hơn và tấn công nhiều hơn** (× 1,5, tạm). Hợp với áp lực thiếu lương của dân mùa đông (`155`).

### 3.4 Thú hoạn: từ tràn thành chuyện (khung `154`)
- Mỗi nút có người, đếm **số lần bị thú tấn công trong quý** và số đàn đang tràn vào. Vượt ngưỡng thì nút ở trạng thái **thú hoạn** (một tình trạng của `154`).
- **Hậu quả:** an của nút giảm; dân cân nhắc dời đi (sức đẩy di dân `155` §3.7); thu thuế, khai điểm ở nút giảm; tin lan.
- **Phản ứng của thế lực chi phối** (qua `CN`, không cổng cứng): hành động mới `tl_tieu_thu` (cử người tiễu) và dùng lại treo thưởng (`the_luc_them.js` f). Lợi: an, dân giữ lại, mục tiêu «bảo hộ dân» (`156`). Hại: mất người, bạc. Thế lực tà hoặc nếp tham có thể **mặc kệ** hoặc nhân lúc dân bỏ làng để chiếm.
- **NPC và người chơi** săn lấy thưởng, cùng luật (yếu tố `can_qua`, `nguy_cong` đã có).
- **Thú triều lớn** (nhiều vùng cùng tràn): chỉ ở chế độ cốt truyện (`15`), không chạy ở chế độ thường (§8 câu 2).

### 3.5 Tài nguyên và quyền vào vùng
- Vùng yêu thú **không ai chi phối** (`146` §5.4): không thu phí vào. Món lấy được đi vào kho người săn rồi ra chợ (`155`), theo nhóm như `155` câu 1.
- Dân thường không vào vùng sâu và ổ (`155` câu 4).

### 3.6 Thế lực sống bằng săn ở Đại Dực
Xem §8 câu 4. **Sửa 2026-12-21 (`163` §2):** bản thử `?dd=1` đã có «Hạnh Lộ Thú Liệp Đội» (ngự thú) ở Hạnh Lộ Trang: dùng thế lực này, không thêm thế lực mới. Số ổ trên bản thử: `163` §2.

### 3.7 Người chơi thấy gì
Dấu hiệu ở làng (thợ săn kể, dấu chân, gia súc mất: dùng các sự kiện `dau_hieu` sẵn có nhưng **đọc số thú thật**), cáo thị treo thưởng, tin «thú vương Rừng Thần Mộc bị hạ». Vào vùng: cảnh báo theo tầng như hiện nay.

### 3.8 Yêu thú không hoàn toàn xấu
Mặc định là thú dữ. Thêm 4 kiểu, mỗi kiểu ít chỗ, đều chạy bằng cùng luật đàn:
- **Linh thú hiền:** không tấn công người, sống ở vài bãi / vùng; cho món khi được để yên (rụng sừng, lông, nhả châu theo mùa), giết thì ít món và mang tiếng ác (danh vọng, thôn gần đó ghét). Kẻ tham vẫn có thể săn trộm.
- **Thú hộ sơn:** canh một di tích, cửa bí cảnh hoặc cơ duyên (nối `70` CD-03, BC-02, sự kiện `VY-di_tich` sẵn có). Muốn vào phải đánh, hoặc được cho qua theo tâm tính người tới, không theo sức (như truyền thừa CD-03).
- **Thú được thờ:** một thôn hoặc thế lực coi một đàn / thú vương là thần núi. Đàn ít đánh người của thôn đó; giết nó thì thôn và thế lực ấy thù kẻ giết (nối `TLQ`, `QH`).
- **Thuần thú:** bắt được thú con (sự kiện thú con lạc), nuôi thành thú cưỡi hoặc thú đồng hành; dùng 10 loại thú cưỡi đã có trong `thu_cuoi.json`. Thế lực săn (§8 câu 4) mua bán thú con.

### 3.9 Quan hệ yêu thú (đơn giản)
- Mỗi đàn có **một số «dữ» 0–100** (tạm): tăng khi bị săn nhiều, ổ bị phá, thú vương bị hạ (tháng sau tràn và tấn công nhiều hơn: trả đũa); giảm dần khi được để yên. Không có quan hệ với từng người.
- Chỉ **hai mối với người**: (1) thôn / thế lực thờ hoặc ngự thú (§3.8): đàn nương tay với họ, họ thù kẻ giết thú; (2) kẻ đã hạ thú vương hoặc phá ổ: đàn «nhận mặt», nhắm vào người đó trong 12 tháng (tạm).
- Yêu thú vẫn không phe, không hoá hình, không bị thôn tính (`68`).

### 3.10 Sự kiện yêu thú (qua khung `154`, đọc số thú thật)
| Sự kiện | Khởi phát từ | Đã có |
|---|---|---|
| Dấu hiệu (thợ săn kể, gia súc mất) | số đàn ở nút kề tăng | 23 `VY-dau_hieu` |
| Thú hoạn | tấn công trong quý vượt ngưỡng (§3.4) | mới |
| Săn chủ ổ / thú vương | thú vương sống lâu, đàn đông | 23 `VY-chu_o` |
| Thú vương thay ngôi | con cũ bị hạ, hồi xong | mới |
| Tranh xác thú vương | thú vương vừa bị hạ: nhiều người tranh món (`tranh_doat`) | mới, dùng luật tranh đoạt |
| Thợ săn lạc, người sống sót | người vào vùng chưa về | 17 `VY-lac`, 6 `VY-song_sot` |
| Thú con lạc | mùa xuân, đàn đông | mới (§3.8) |
| Săn trộm linh thú | linh thú ở gần, NPC tham | mới (§3.8) |
| Thú hộ sơn thức | di tích / bí cảnh sắp mở | 6 `VY-di_tich` |
| Đàn di trú mùa đông | đông, sức chứa vượt | mới (§3.3) |

### 3.11 Chi phí mô phỏng
- Trạng thái là ô (nút, loài): số con + bậc (bậc tính sẵn từ khoảng cách tới ổ gần nhất của loài, BFS một lần khi tạo ván, đồ thị 210 nút). Đại Dực ~58 nút, bậc nút trung bình 3, mỗi nút ≤ 3–4 loài: **khoảng 250 ô**, mỗi tháng vài nghìn phép tính. Rất nhẹ so với vòng NPC. Cả bản đồ ~1.000 ô, vẫn nhẹ.
- Săn của NPC vẫn giải bằng công thức như `di_san.js`, không thêm trận thật cho NPC.
- Lưu ván thêm ~250 cặp số. Tất định (`RNG.bam`), chạy lại cùng hạt thì cùng kết quả.

## 4. Chia đợt

| Đợt | Nội dung | Đạt khi |
|---|---|---|
| Y1 | Dữ liệu: dải cho 18 loài cũ, 6–8 loài mới bậc 0–2, món theo dải (§8 câu 4), ổ Đại Dực (vị trí, loài, bậc) bằng script; sửa VY-06 | Mỗi thôn Đại Dực có thú bậc 0–1 trong một cạnh; kiểm tự động bậc ổ ≤ trần (`68`) |
| Y2 | Code trong `DSAN`: ô (nút, loài, bậc), lan yếu dần, sức chứa theo khoảng cách ổ, đầu ổ (đánh, rớt, mất đầu, hồi), mùa đông lan xa | 30 năm: không ổ nào tuyệt, thú không phủ kín Đại Dực, đầu ổ có bị hạ và có hồi |
| Y3 | Thú hoạn: tình trạng nút, hậu quả, `tl_tieu_thu`, treo thưởng; sự kiện dấu hiệu đọc số thú | Có nút bị bỏ vì thú khi thế lực mặc kệ; không nút nào thú hoạn quá 12 tháng liền khi có thế lực bảo hộ |
| Y4 | Thế lực săn (§8 câu 6) | Có người nhận việc tiễu thú ở Đại Dực |
| Y5 | Thú không xấu hẳn, quan hệ «dữ» (§3.8–3.9), sự kiện mới §3.10 | Mỗi kiểu thú có ít nhất một chỗ chạy thật |

> Sửa 2026-12-21 (`167` §2): Y3 `tl_tieu_thu` đọc thanh võ, trị an của `164` làm yếu tố `CN`. Câu 1 (một bậc mỗi cạnh) tính trên cạnh 97 km của bản đầy đủ; trên bản thử cạnh trung vị 235 km nhưng `163` §2 đã kiểm vẫn đạt (16 / 19 nơi có thú bậc 0–1 trong một cạnh), nên giữ.

## 5. Đo (Đại Dực, 30 năm)
- Số ô có thú theo bậc mỗi năm: hình phải dày ở bậc 0–1, thưa ở 3–4, không trôi về một phía.
- Món yêu thú ra chợ theo dải so với hình `155` (không làm giá dải cao sập).
- Khoảng cách trung vị từ thôn tới thú bậc 0–1, bậc 2, bậc 3 (mục tiêu tạm: 1 cạnh, 2–3 cạnh, xa).
- Số thú hoạn mỗi năm; số nút bị bỏ vì thú; số đầu ổ bị hạ, ai hạ.

## 6. Đổi được gì, mất gì
- **Được:** không đặt tay bãi thú; thú tự đi theo dân và người săn; thang độ khó liền mạch từ thôn ra biên; món dải thấp dày đúng chỗ cần; nhiều đầu ổ, nhiều nấc.
- **Mất / rủi ro:** khó đoán trước thú ở đâu (cần dấu hiệu, tin, bãi săn ở mỗi nút cho người chơi đọc); lan mất kiểm soát khi không ai săn (giữ trần lan theo khoảng cách ổ và trần thú hoạn của `154`); ổ cao gần làng làm làng đó rất nguy (là chuyện, nhưng không đặt ổ bậc ≥ 3 trong một cạnh của thành, trấn); cần thêm loài và món dải thấp (Y1).

## 7. Code dự kiến
Dữ liệu ổ và dải loài vào `the_gioi/du_lieu/` (mới hoặc `vung_yeu_thu_khu.json`), món theo dải qua `x14`; mở rộng `di_san.js` (ô có bậc, lan yếu dần, đầu ổ, mùa); hành động `tl_tieu_thu` đăng ký qua `CN` trong `tl_quyet.js`; nối treo thưởng `the_luc_them.js`. Người chơi: mỗi nút có «bãi săn» liệt kê loài và bậc **đã nghe nói**.

## 8. Cần người làm game quyết

1. **Yếu dần theo gì:** (a) **đề xuất:** giảm một bậc mỗi cạnh đường rời ổ (cạnh trung vị 97 km, đơn giản, đọc được trên bản đồ); (b) giảm theo km (mịn hơn, khó đọc hơn).
2. **Số ổ ở Đại Dực:** (a) **đề xuất:** khoảng 16 ổ bậc 0–1, 6 ổ bậc 2, 6 ổ bậc 3, 2 ổ bậc 4; script đặt theo địa hình, bạn sửa tay; (b) ít hơn chừng một nửa (thú thưa, đi xa hơn).
3. **Dải loài và loài mới:** (a) **đề xuất:** mỗi loài dải 2–3 bậc quanh bậc gốc; viết thêm 6–8 loài bậc 0–2 hợp Đại Dực; (b) không viết loài mới, kéo dải 18 loài cũ xuống tới bậc 0 (một loài bậc 5 cũng có con bậc 1: nghe lạ).
4. **Tên món theo dải:** (a) **đề xuất:** cùng tên món, mang dải theo con bị hạ (script sinh biến thể, giá theo dải `GC`); (b) mỗi loài giữ món cố định một dải, con yếu chỉ rớt ít hoặc rớt món thường.
5. **Phạm vi lan:** (a) **đề xuất:** Đại Dực và các vùng giáp ranh trước, nước khác giữ vùng tĩnh như hiện nay; (b) cả bản đồ ngay (vẫn nhẹ, nhưng phải đặt ổ cho 6 nước chưa làm).
6. **Giữ từ bản trước:** thú triều lớn chỉ ở chế độ cốt truyện; một thú liệp doanh nhỏ cạnh Rừng Thần Mộc; 4 kiểu thú không xấu hẳn, mỗi kiểu vài chỗ. (a) **đề xuất:** giữ cả ba; (b) bạn chọn bỏ bớt.

## 9. Đã chốt 2026-12-21
Người làm game: «Theo bạn, làm tiếp». Cả 6 câu §8 lấy theo lựa chọn (a) đề xuất; xem lại sau ở `CAN-DUYET-LAI.md`.
