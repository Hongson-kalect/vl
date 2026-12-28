# 195 — Kho cải mệnh theo lưu phái (bản nháp chờ duyệt, 2026-12-28)

Thay phần **danh mục và cách ra thẻ** của `182` (§3.4, §3.5). Giữ nguyên của `182`: lúc nào được chọn (§3.1), phá quan (§3.2), căn cơ (§3.3), chọn rồi không đổi, NPC đi cùng luật, bảng trần (§3.6). **Chưa có dòng mã nào theo tài liệu này.** Mọi con số là tạm.

## 1. Vì sao

Người dùng (2026-12-28): muốn nhiều cải mệnh hơn và mỗi món có tác dụng lớn, như Quỷ Cốc Bát Hoang; chọn «kho lớn theo lưu phái, phối bộ, gieo lại».

Hiện trạng [mã, `he/cai_menh.js`, `du_lieu/cai_menh.json`]:
- 45 món: 14 chỉ số (A), 18 cơ chế trận (B), 13 đời sống (C). Mỗi ranh ra 3 thẻ (mỗi loại một), 5 ranh: rời nấc 4, 7, 11, 15, 18.
- **18 món B đang ẩn** (`CM.an`: món không có phần `gia`) vì `182` đợt Đ3 hoãn tới trận 3D. Người chơi thực tế chỉ thấy 2 thẻ.
- Phần còn lại chủ yếu cộng 6–15 % một chỉ số, bị trần cắt.

## 2. Đích và không làm

**Đích:** tới ranh thứ hai, hai người cùng nấc đã đánh khác nhau thấy được; chọn thẻ là phải nghĩ; chơi lại ra lối khác.

**Không làm:** thẻ tu tiên (bay, pháp thuật); đổi số lần chọn (vẫn 5); đổi lại thẻ đã chọn; thẻ làm người chơi bất tử hay một đòn chết mọi đối thủ cùng nấc.

**Đo đạt** (chạy `ai_thang` / trận tự diễn, cùng nấc, cùng công pháp):
- Người có bộ 3 thắng người không có cải mệnh 70–80 %.
- Người lấy 5 chân mệnh thắng người lấy 5 thẻ hiếm không quá 75 %.
- Giữa sáu lưu phái, mọi cặp nằm trong 35–65 %.
- Trong một trận, mỗi thẻ đổi luật hiện ít nhất một dòng nhật ký khi nó chạy.

## 3. Cách đã cân

| Cách | Được | Mất | |
|---|---|---|---|
| 1. Mở 18 thẻ trận, tăng số | ít việc | vẫn là cộng phần trăm | không chọn |
| 2. Thêm ~15 thẻ quý đổi luật | vừa việc | không có lối xây dựng | không chọn |
| 3. Lưu phái, phối bộ, gieo lại | mỗi đời một lối | nhiều việc, khó cân bằng | **người dùng chọn** |

## 4. Luật mới

### 4.1 Ba hạng thẻ
- **Thường:** các món A, C hiện có (cộng số). Không thuộc phái nào.
- **Phái (hiếm):** đổi một luật nhỏ hoặc mạnh có điều kiện. Gồm 18 món B cũ chia vào phái (§5.7) và món mới.
- **Chân mệnh (quý):** đổi lối đánh, **mạnh thuần, không có giá phải trả** (người dùng chốt 2026-12-28). Không giới hạn số lượng, lấy bao nhiêu cũng cộng được; thẻ này không làm thẻ khác mất tác dụng.

### 4.2 Ra thẻ
- Mỗi ranh hiện **6 thẻ** (2 hàng), chọn **1**: 4 thẻ phái hoặc chân mệnh, 2 thẻ thường.
- Hạng quý gieo theo căn cơ như `182` §3.4 (3 % → 20 % mỗi ô phái). Chân mệnh chỉ ra từ ranh 2.
- Trọng số phái: phái đang có thẻ ×2 mỗi thẻ; phái hợp binh khí chủ tu ×1,5.
- Gieo bằng băm `RNG.bam(hạt, người, ranh, ô, lần)`, lưu ngay, nạp lại không đổi.

### 4.3 Bộ
| Số thẻ cùng phái | Được |
|---|---|
| 2 | hiệu ứng «nhị» của phái |
| 3 | thêm hiệu ứng «tam» |

Năm lần chọn: tối đa một bộ 3 và một bộ 2.

### 4.4 Gieo lại
- Tốn một **Tẩy Mệnh Đan**: gieo lại cả 6 thẻ của ranh đang chờ. Mỗi ranh tối đa **2** lần.
- Nguồn đan: luyện từ vật quý (`188`) hoặc mua ở thành với giá cao (tạm 600 bạc × ranh). Không rơi ngẫu nhiên.
- NPC không gieo lại (tạm), trừ người đứng đầu thế lực: 1 lần.

## 5. Sáu phái

«Hiếm» ghi là H, «chân mệnh» ghi là Q. Cột «Móc» là chỗ có sẵn trong `he/chien.js` hay hệ ngoài trận; **mới** là phải viết.

### 5.1 Kim Thân — đứng chịu đòn
Nhị: Thế đầu trận +20 điểm. Tam: khi còn Thế trên nửa, miễn chí mạng.

| Món | Hạng | Tác dụng | Móc |
|---|---|---|---|
| Thiết Bố | H | cơ hội đỡ được đòn +20 điểm | đường đỡ Thế |
| Phản Chấn | H | 20 % sát thương bị đỡ dội lại người đánh | **mới** |
| Trụ Địa | H | không bị đẩy lùi, choáng giảm một nửa | `khang` |
| Hậu Phát | H | 4 giây đầu không đánh; sau đó tấn công +35 % tới hết trận | **mới** |
| Kim Chung | Q | phòng ngự +50 % | chỉ số |
| Bất Khuất (cũ) | Q | về 0 khí huyết một lần thì còn 25 %, Thế hồi nửa | **mới** |

### 5.2 Huyết Sát — càng nguy càng mạnh
Nhị: hút máu +5 %. Tam: hạ một người thì sát khí thành 1 % tấn công mỗi 10 điểm trong 6 tháng (trần 15 %).

| Món | Hạng | Tác dụng | Móc |
|---|---|---|---|
| Huyết Chiến (cũ) | H | dưới 30 % khí huyết: tấn công +40 % | chỉ số có điều kiện |
| Ẩm Huyết (cũ) | H | hút máu +8 % | `hut_mau` |
| Liệt Sang | H | đòn chí mạng gây chảy máu 3 giây | trạng thái `dot` |
| Truy Mệnh | H | địch dưới 25 % khí huyết: đòn chắc trúng | `chac` |
| Huyết Đổi Kình | Q | mỗi đòn đánh trúng thêm sát thương bằng 2 % khí huyết tối đa của mình | **mới** |
| Tử Đấu | Q | tấn công tăng theo khí huyết đã mất, tới +40 % | **mới** |

### 5.3 Phong Ảnh — nhanh, né, phản
Nhị: nhịp đánh nhanh 8 %. Tam: né được thì đòn kế chắc chí mạng.

| Món | Hạng | Tác dụng | Móc |
|---|---|---|---|
| Tiên Phát (cũ) | H | hai đòn đầu chắc trúng, chắc chí mạng | `chac` |
| Lưu Ảnh Bộ | H | 3 giây đầu né tránh gấp đôi | chỉ số có giờ |
| Liên Hoàn | H | đánh trúng liền 3 đòn thì ra thêm một đòn thường | **mới** |
| Thoát Thân | H | thua trận thì thoát đi được, không phải xin tha; bị truy sát luôn lẩn được | `ket_tran`, `truy_sat.js` |
| Vô Ảnh | Q | né tránh +25 % giá trị đang có; né được thì 30 % đánh trả ngay | **mới** |
| Khoái Đao Loạn Ma | Q | nhịp đánh nhanh 20 % | nhịp |

### 5.4 Phá Thế — đập vỡ thế đỡ
Nhị: đòn của mình khó bị đỡ hơn 10 điểm. Tam: địch vỡ Thế bị choáng thêm 1 giây.

| Món | Hạng | Tác dụng | Móc |
|---|---|---|---|
| Chấn Thoái (cũ) | H | 15 % đòn đẩy lùi: chậm nhịp, mất 8 % Thế | **mới** |
| Xuyên Tâm (cũ) | H | 15 % sát thương bỏ qua phòng ngự | `xuyen_giap` |
| Đoạt Khí (cũ) | H | địch vỡ Thế vì mình: hồi 12 % khí huyết | `brkT` |
| Thừa Hư | H | đánh người đang vỡ Thế: sát thương +50 % | `brkT` |
| Nhất Lực Giáng Thập Hội | Q | 35 % đòn của mình không đỡ được | đường đỡ Thế |
| Trấn Sơn | Q | đầu trận địch mất 30 % Thế | `batDau` |

### 5.5 Nội Tức — dùng công pháp
Nhị: nội lực tối đa +20 %. Tam: chiêu đầu tiên mỗi trận không tốn gì.

| Món | Hạng | Tác dụng | Móc |
|---|---|---|---|
| Tụ Khí (cũ) | H | hồi nội lực trong trận gấp đôi | `hoiNcHs` |
| Liên Chiêu | H | dùng chiêu xong 30 % không phải chờ hồi | `cd` |
| Kình Thấu | H | chiêu cùng hành với tâm pháp: sát thương +30 % | `kinh` |
| Hộ Thể Chân Khí | H | nội lực đỡ thay 25 % sát thương | **mới** |
| Chu Thiên Bất Tận | Q | hồi chiêu công pháp giảm 25 % | `cd` |
| Tán Công Nhất Kích | Q | chiêu đầu mỗi trận thêm sát thương theo nội lực đang có, tới +50 % | **mới** |

### 5.6 Giang Hồ — mạnh ngoài trận
Nhị: mị lực +8. Tam: mỗi 6 tháng tự biết một tin mật quanh nơi đang ở.

| Món | Hạng | Tác dụng | Móc |
|---|---|---|---|
| Trộm Quyền | H | thắng một người: 20 % học được một chiêu của họ tới tầng 1 | `ky_nang.js`, **mới** |
| Ngộ Đạo (cũ, nâng) | H | ngộ tính +10, lĩnh hội nhanh 30 % | `ngo`, `linh_hoi` |
| Đan Thánh | H | luyện đan thành +20 %, có 15 % ra hai viên | `che_tac.js` |
| Lục Lâm Bằng Hữu | H | qua ổ cướp, cổng chặn không mất tiền | `cong_chan.js`, **mới** |
| Thiên Sát Cô Tinh | Q | đánh một mình: mọi chỉ số +12 % | **mới** |
| Danh Chấn | Q | địch yếu hơn hẳn thì tự xin tha; việc thuê trả thêm 30 % | `ket_tran`, `viec_thue.js` |

### 5.7 Món cũ còn lại
- A, C giữ làm thẻ thường. Món R (riêng ranh), Q cảnh giới giữ, xếp vào Nội Tức hoặc Phá Thế theo tác dụng; chia cụ thể lúc làm đợt 1.

## 6. Trần và NPC

- Phần **cộng phần trăm** vẫn đi qua bảng trần `182` §3.6. Phần **đổi luật** và thẻ chân mệnh không qua trần; cân bằng giữ bằng con số vừa phải, vì năm lần chọn có thể ra cả năm chân mệnh. Các phần trăm cùng loại **cộng**, không nhân.
- NPC chọn qua `CN` như `182` §3.7, thêm lợi khi hoàn thành bộ. Mỗi món khai một hệ số sức cho trận NPC (`ai_thang.js`), đo bằng trận tự diễn chứ không đặt tay.
- Người chơi xem được thẻ của đối thủ khi đã biết người đó đủ rõ.

## 7. Chia đợt

Người dùng chốt: **phần trận đợi trận 3D**; thẻ trận tiếp tục ẩn tới lúc đó.

| Đợt | Khi nào | Làm |
|---|---|---|
| 1 | làm được ngay | Dữ liệu phái, hạng, bộ; ra 6 thẻ; màn chọn (cùng màn đột phá U5); gieo lại, Tẩy Mệnh Đan |
| 2 | làm được ngay | Giang Hồ và các món ngoài trận |
| 3 | cùng trận 3D | Kim Thân, Phá Thế, Huyết Sát |
| 4 | cùng trận 3D | Phong Ảnh, Nội Tức |
| 5 | sau đợt 4 | NPC chọn, hệ số sức, đo cân bằng §2 |

Trước đợt 3 chỉ ra được thẻ Giang Hồ và thẻ thường; thiếu thẻ phái thì **bù thẻ thường cho đủ 6** (người dùng duyệt 2026-12-28). Đợt 1 đã code (2026-12-28); trọng số hợp binh khí chưa làm; Tẩy Mệnh Đan mới chỉ mua được.

Cột «Móc» ở §5 đang chỉ vào `he/chien.js`; khi làm đợt 3 phải ghi lại theo trận 3D.

Ván đang lưu: thẻ đã chọn giữ nguyên; món bị đổi số thì lấy số mới.

## 8. Đã chốt và còn chờ (2026-12-28)

1. Trận: **đợi trận 3D**.
2. Chân mệnh: **không giới hạn lẫn nhau** → bỏ «tối đa một». **Bỏ giá phải trả**, chân mệnh mạnh thuần, cộng được hết; số đã hạ (§5).
3. 6 thẻ chọn 1, gieo lại 2 lần mỗi ranh: **được**.
4. Phái và món: **nghiên cứu thêm sau**, danh sách §5 chưa chốt.
