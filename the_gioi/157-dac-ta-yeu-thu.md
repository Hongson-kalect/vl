# 157 — Yêu thú: tầng vùng, ổ và thú vương, mùa, thú hoạn (đặc tả, 2026-12-21)

> **Trạng thái: bản nháp, CHỜ DUYỆT, chưa code.** Bước 4 của thứ tự `153` §2. Viết trên Claude Duet (không chạy game); mọi số **tạm**. Phạm vi **Đại Dực trước**, như `156` §1.1. Câu cần chốt ở §8, mỗi câu có lựa chọn đề xuất.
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
| Lỗi dữ liệu | VY-06 bậc 3 nhưng khuyến nghị «Đại Tông Sư» (luật `68`: bậc 3 → nấc 10) | Sửa ở đợt Y1 |

## 3. Thiết kế

### 3.1 Tầng trong vùng
Mỗi vùng chia 3 tầng (khớp các nơi đã có tên trong `103`: vùng ngoài, điểm thu thập, vùng sâu, ổ thú):
- **Vùng ngoài:** thú thường và yêu thú dưới bậc vùng 1 bậc; hái thuốc dải thấp.
- **Vùng sâu:** loài chính của vùng.
- **Ổ:** nơi sinh của đàn, có **thú vương** (§3.2). Đàn hồi từ ổ (code đã có `ytHoi` ở nút gốc).

Loài phụ lấy từ 18 loài sẵn có cùng môi trường, bậc ≤ bậc vùng, không viết loài mới (§8 câu 3).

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

## 4. Chia đợt

| Đợt | Nội dung | Đạt khi |
|---|---|---|
| Y1 | Dữ liệu: tầng, loài phụ, thú vương, món riêng cho 6 vùng Đại Dực và giáp ranh; sửa VY-06 | Mỗi vùng có 3 tầng, có thú vương; kiểm tự động bậc ≤ trần |
| Y2 | Code trong `DSAN`: thú vương (đánh, rớt, mất đầu đàn, hồi), mùa đông tràn nhiều hơn | 30 năm: không vùng nào tuyệt đàn, thú vương có bị hạ và có hồi |
| Y3 | Thú hoạn: tình trạng nút, hậu quả, `tl_tieu_thu`, treo thưởng; sự kiện dấu hiệu đọc số thú | Có nút bị bỏ vì thú khi thế lực mặc kệ; không nút nào thú hoạn quá 12 tháng liền khi có thế lực bảo hộ |
| Y4 | Thế lực săn theo §8 câu 4 | Có người nhận việc tiễu thú ở Đại Dực |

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
3. **Loài trong vùng:** (a) **đề xuất:** 2–3 loài mỗi vùng theo tầng, lấy từ 18 loài sẵn có cùng môi trường; (b) giữ một loài mỗi vùng như hiện nay.
4. **Thế lực săn ở Đại Dực:** (a) **đề xuất:** thêm **một thế lực nhỏ** (sổ rút gọn như 139 thế lực nhỏ) kiểu thú liệp doanh cạnh Rừng Thần Mộc, sống bằng bán món yêu thú và nhận thưởng tiễu; (b) không thêm, việc tiễu do tiêu cục, võ quán và quan phủ nhận.
