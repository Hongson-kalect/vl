# 157 — Yêu thú: tầng vùng, ổ và thú vương, mùa, thú hoạn (đặc tả, 2026-12-21)

> **Trạng thái: bản nháp, CHỜ DUYỆT, chưa code.** Bước 4 của thứ tự `153` §2. Viết trên Claude Duet (không chạy game); mọi số **tạm**. Phạm vi **Đại Dực trước**, như `156` §1.1. Câu cần chốt ở §8, mỗi câu có lựa chọn đề xuất.
> **Cập nhật 2026-12-21 (lần 2), theo câu hỏi người dùng** («ít vùng quá? thêm vùng nhỏ cho đỡ đi xa / nhiều độ khó; quan hệ yêu thú đơn giản; sự kiện; yêu thú có hoàn toàn xấu?»): thêm khoảng cách đo từ bản đồ (§2), §3.0 bãi thú nhỏ và thang độ khó, §3.8 thú không xấu hẳn, §3.9 quan hệ yêu thú, §3.10 sự kiện yêu thú; sửa câu 3, thêm câu 5–6.
> Nguồn: `07`, `68` §2, `69`, `106` §3, `131`; dữ liệu `vung_yeu_thu.json` (21 vùng), `vung_yeu_thu_khu.json` (23 vùng, vị trí đã chỉnh), `hung_thu.json` (18 loài, bậc 1–5), `su_kien_vung_yeu_thu.json` (75 sự kiện), `TN` (`data_tai_nguyen_game.js`: 75 nguyên liệu yêu thú); code `di_san.js` (`DSAN`), `demo/dd/san.js` (4 vùng săn đầu game), `the_luc_them.js` (treo thưởng), `154` (khung sự kiện), `155` (tài nguyên, di dân), `156` (mục tiêu «bảo hộ dân»).

## 1. Đích
Yêu thú là **áp lực sống** của thế giới tự hành: đàn thú có số thật, lớn lên khi bị bỏ mặc, tràn xuống nơi có người, và thành chuyện (dân bỏ làng, thế lực tiễu thú, treo thưởng). Đồng thời là **nguồn món dải cao** (`155`) mà chỉ võ giả lấy được.

## 2. Hiện trạng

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
| Lỗi dữ liệu | VY-06 bậc 3 nhưng khuyến nghị «Đại Tông Sư» (luật `68`: bậc 3 → nấc 10) | Sửa ở đợt Y1 |

## 3. Thiết kế

### 3.0 Bãi thú nhỏ và thang độ khó (Đại Dực)
- **Hai cỡ vùng.** *Vùng lớn* (6 vùng hiện có): ba tầng, thú vương, món dải cao. *Bãi thú nhỏ* (mới): một tầng + một ổ nhỏ có **đầu đàn** (không phải thú vương), 1–2 loài, sức chứa nhỏ, đi về trong vài ngày. Bãi thú là nút loại vùng yêu thú như hiện nay, gắn vào một nơi có người, cách ≤ 60 km.
- **Số lượng (tạm): 12 bãi.** Đo bằng phủ tham lam: chọn nơi neo sao cho mỗi nơi có người có bãi hoặc vùng trong khoảng 120 km đường đi; 12 bãi phủ được 51/56 nơi, còn 5 nơi lẻ ở xa (chấp nhận, hoặc thêm sau). Nơi neo dự kiến (script chọn ở Y1, bạn sửa tay): Phong Điếm Thôn, Tùng Pha Thôn, Hạc Sa Xóm, Hưng Tuyền Trấn, Hạc Tuyền Trấn, Cúc Khẩu Trấn, Phong Pha Trấn, Kim Đài Trấn, Kim Hương Trấn, Đào Lý Thôn, Ninh Hà Điếm, Lạc Phố Trang.
- **Thang độ khó theo khoảng cách tới kinh thành** (gần trung tâm thì hiền, ra biên thì dữ):

| Bậc | Đang có | Thêm (tạm) | Nơi |
|---|---|---|---|
| 0 (dã thú) | 4 vùng săn bản thử | 5 bãi | gần làng đông, < 470 km tới kinh thành (Hưng Tuyền, Ninh Hà, Hạc Sa, Kim Hương, Phong Điếm) |
| 1 | VY-14 Rừng Thần Mộc | 4 bãi | trung gian (Hạc Tuyền, Cúc Khẩu, Tùng Pha, Phong Pha) |
| 2 | VY-12 Hẻm Nham Hỏa (giáp ranh) | 3 bãi | xa, > 600 km (Kim Đài, Đào Lý, Lạc Phố) |
| 3 | VY-01, 06, 10, 15 | 0 | biên, núi |
| 4 | không | thú vương của các vùng bậc 3 (§3.2) | ổ trong vùng lớn |

- Bãi thú cũng có đàn số thật, tràn và thú hoạn như vùng lớn (§3.4), nhưng nhỏ nên ít hại, dễ dọn, hồi nhanh: là chỗ người mới và thợ săn làng kiếm sống.

### 3.1 Tầng trong vùng lớn
Mỗi vùng lớn chia 3 tầng (khớp các nơi đã có tên trong `103`: vùng ngoài, điểm thu thập, vùng sâu, ổ thú):
- **Vùng ngoài:** thú thường và yêu thú dưới bậc vùng 1 bậc; hái thuốc dải thấp.
- **Vùng sâu:** loài chính của vùng.
- **Ổ:** nơi sinh của đàn, có **thú vương** (§3.2). Đàn hồi từ ổ (code đã có `ytHoi` ở nút gốc).

Loài phụ: bậc 3 trở lên lấy từ 18 loài sẵn có cùng môi trường; bậc 0–2 cần loài mới vì 18 loài gần như không có (bậc 1 có 3, bậc 2 chỉ có 1), xem §8 câu 3.

### 3.2 Thú vương
- Mỗi vùng một con, **bậc vùng + 1** (trần bậc 4 với vùng trong nước, 5 với vô chủ, theo luật `68`). Là một đơn vị đánh thật, không phải đàn.
- Giết được thì rớt **một món riêng** (dải theo bậc, hiếm) và đàn **mất đầu đàn**: số tối đa giảm, tràn ít hơn trong 12 tháng; sau đó một con trong đàn **lên thay** (hồi sau 12–24 tháng, tất định theo hạt).
- Tin có thú vương lan theo L9; người hạ được có **danh** (cá nhân; thế lực của người đó được danh như `156` §3.9).

### 3.3 Mùa
- Xuân: đàn sinh nhiều hơn (dùng `CF.mua` đã có).
- Đông: thiếu mồi, **tràn ra và tấn công nhiều hơn** (× 1,5, tạm). Hợp với áp lực thiếu lương của dân mùa đông (`155`).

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
Xem §8 câu 4.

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

## 4. Chia đợt

| Đợt | Nội dung | Đạt khi |
|---|---|---|
| Y1 | Dữ liệu: 12 bãi thú (nơi neo, bậc, loài), loài mới bậc 0–2, tầng + thú vương + món riêng cho 6 vùng lớn; sửa VY-06 | Mỗi nơi có người có bãi / vùng trong 120 km (trừ 5 nơi lẻ); kiểm tự động bậc ≤ trần |
| Y2 | Code trong `DSAN`: thú vương (đánh, rớt, mất đầu đàn, hồi), mùa đông tràn nhiều hơn | 30 năm: không vùng nào tuyệt đàn, thú vương có bị hạ và có hồi |
| Y3 | Thú hoạn: tình trạng nút, hậu quả, `tl_tieu_thu`, treo thưởng; sự kiện dấu hiệu đọc số thú | Có nút bị bỏ vì thú khi thế lực mặc kệ; không nút nào thú hoạn quá 12 tháng liền khi có thế lực bảo hộ |
| Y4 | Thế lực săn theo §8 câu 4 | Có người nhận việc tiễu thú ở Đại Dực |
| Y5 | Thú không xấu hẳn và quan hệ đàn (§3.8–3.9), các sự kiện mới §3.10 | Mỗi kiểu thú có ít nhất một chỗ chạy thật; số «dữ» đổi theo việc người làm |

## 5. Đo (Đại Dực, 30 năm)
- Số lần thú hoạn mỗi năm; số nút bị bỏ vì thú; số tháng thú hoạn dài nhất.
- Số thú vương bị hạ, ai hạ (NPC / người chơi / thế lực); số đàn còn lại mỗi vùng.
- Lượng món yêu thú ra chợ theo dải so với `155` (không làm giá dải cao sập).

## 6. Rủi ro
- Tràn quá dày làm làng chết hàng loạt khi chưa có W5: giữ trần thú hoạn theo ngân sách sự kiện `154`.
- Thú vương quá dễ thì thành nguồn món hiếm đều đặn: hồi chậm, bậc + 1.

## 7. Code dự kiến
Dữ liệu thêm vào `vung_yeu_thu_khu.json` (tầng, loài phụ, thú vương) rồi xuất qua `x14` / `x01`; mở rộng `di_san.js` (thú vương, mùa đông, đếm tấn công theo nút); hành động `tl_tieu_thu` đăng ký qua `CN` trong `tl_quyet.js`; nối treo thưởng `the_luc_them.js`.

## 8. Cần người làm game quyết

1. **Thú vương:** (a) **đề xuất:** mỗi vùng một con bậc vùng + 1, hạ được thì rớt món riêng, con khác lên thay sau 12–24 tháng; (b) thú vương viết tay cố định, hạ rồi là hết; (c) không có thú vương.
2. **Thú triều lớn:** (a) **đề xuất:** chế độ thường chỉ có thú hoạn từng nút; thú triều nhiều vùng chỉ ở chế độ cốt truyện; (b) có thú triều định kỳ cả ở chế độ thường (mỗi vài năm).
3. **Loài trong vùng:** (a) **đề xuất:** vùng lớn 2–3 loài theo tầng (bậc ≥ 3 lấy từ 18 loài sẵn có); viết thêm **khoảng 6–8 loài bậc 0–2** hợp Đại Dực (rừng, đầm, sông, đồi) cho bãi thú; (b) không viết loài mới, bãi thú dùng dã thú bậc 0 và 3 loài bậc 1 sẵn có (lặp nhiều).
4. **Thế lực săn ở Đại Dực:** (a) **đề xuất:** thêm **một thế lực nhỏ** (sổ rút gọn như 139 thế lực nhỏ) kiểu thú liệp doanh cạnh Rừng Thần Mộc, sống bằng bán món yêu thú và nhận thưởng tiễu; (b) không thêm, việc tiễu do tiêu cục, võ quán và quan phủ nhận.
5. **Số bãi thú nhỏ ở Đại Dực:** (a) **đề xuất:** 12 bãi, phủ 51/56 nơi có người trong 120 km; (b) 6 bãi, chỉ quanh các trấn (phủ ít hơn, đi xa hơn); (c) mỗi thôn một bãi (khoảng 30, nặng mô phỏng và dữ liệu).
6. **Thú không xấu hẳn:** (a) **đề xuất:** làm cả 4 kiểu ở §3.8 nhưng ít chỗ (Đại Dực: 1–2 bãi linh thú, thú hộ sơn ở các di tích sẵn có, 1 thôn thờ thú cạnh Rừng Thần Mộc, thuần thú con qua thế lực săn); (b) chỉ làm thuần thú con, các kiểu khác để sau.
