# W1 — Dân tổng hợp, trạng thái nơi chốn, mức kiểm soát, sổ thế lực (đặc tả, 2026-12-20)

> Theo `146` §5, §11, §12. **Duyệt 2026-12-20. W1a, W1b code xong** (`demo/he/dan_so.js`, `so_tl.js`). Mọi con số là **tạm**, gom ở `CF`.
> W1 **chưa có quyết định** của thế lực (W2): chỉ dựng số và cho chúng chạy theo tháng.

## 1. Số đo nền (một hạt, 120 tháng, game hiện tại)

| Tháng | Bạc trên người NPC | Gửi tiền trang | Kho nhà | Quỹ nút |
|---|---|---|---|---|
| 0 | 0 | 0 | 0 | 0 |
| 24 | 1,50 triệu | 1,73 | 0,25 | 0,40 |
| 72 | 2,14 | 6,42 | 0,51 | 1,41 |
| 120 | 3,54 | **13,74** | 0,59 | 2,54 |

- **Tổng bạc đã phình từ 0 lên khoảng 20 triệu sau 10 năm, trước cả khi có sổ thế lực.** Nguồn chính là công việc của NPC sinh bạc nhiều hơn chỗ tiêu; lãi tiền gửi 0,3 %/tháng góp thêm.
- Thu nhập NPC giữa: khoảng 480 bạc/tháng. Điểm tài nguyên có chủ: 158–208 / 215.

→ Tiêu chí "tổng bạc không phình" ở `146` §11 **không đạt được chỉ bằng W1**. Xem §8.

## 2. Chia hai đợt

- **W1a:** dân, trạng thái nút, mức kiểm soát. Không đụng tiền.
- **W1b:** sổ thế lực, thu chi, chuyển các dòng tiền đang có vào sổ.

## 3. Dân (W1a)

- Đơn vị: **suất** = một người ăn một tháng, chung cho 7 nước (L3). Dân nút = tổng, đã gồm NPC có tên; vô danh = tổng − có tên, không âm (L1).
- Khởi đầu theo cấp: trung tâm 2.000 · thành 800 · trấn 300 · khu đặc biệt 200 · thôn 100 · vùng yêu thú 0.
- Dân vô danh **tự cấp** (L2): W1 **không đụng kinh tế lương thực**. Phần dư/thiếu ra chợ để khi có nguyên nhân (W3, W5).
- Đổi theo phồn thịnh, tối đa ±0,2 %/tháng, trong khoảng 0,3–2 lần ban đầu. Di dân giữa các nút: chưa.

## 4. Trạng thái nút và mức kiểm soát (W1a)

`S.tgx.nut[id] = { d (dân), an (an ninh 0–100), pt (phồn thịnh 0–100), x (xáo trộn gần đây), duoi (lịch sử 12 tháng dưới ngưỡng) }`. Thuế cố định mức thường ở W1.

**Mức kiểm soát** (tính ra, không lưu):
- cứ điểm của thế lực = nút nhà (trọng số 3), nút chi phối (2), nút có mặt (1);
- lực đặt tại nút = nhân lực × phần trọng số của nút;
- kiểm soát = lực × hệ số xa gần (1 / (1 + km từ nút nhà / 500)) / nhu cầu (dân / 10), kẹp 0–1;
- triều đình rải lực trên mọi nút của nước theo dân, nên thôn xa tự nhiên lỏng.

Mỗi tháng, an ninh và phồn thịnh đi 10 % về đích:
- an ninh đích = 40 + 40 × kiểm soát cai quản + 20 × kiểm soát chi phối − xáo trộn;
- phồn thịnh đích = 20 + 0,8 × an ninh;
- **xáo trộn** tăng khi ở nút có giết, cướp, bắt cóc (lấy từ sổ sự đang có), giảm dần mỗi tháng.

Ghi số tháng kiểm soát chi phối dưới ngưỡng (L4) nhưng **chưa đổi chủ** (W5).

## 5. Sổ thế lực (W1b)

`S.tgx.tl[k] = { bac, nl (nhân lực), dk (đoàn kết 0–100), am (số tháng âm liên tiếp), vat: {} }`

- Nhân lực: 2 × √quân số (C0 ~ 775, C1 ~ 245, C2 ~ 126, C3 ~ 35, C4 ~ 12); thế lực nhỏ = 10 % dân nút mình. Căn bậc hai để thế lực lớn hơn hẳn mà không gấp nghìn lần.
- Ngân khố đầu: 6 tháng chi.

| Thu | Cách tính |
|---|---|
| Thuế (cai quản) | dân × 1 × kiểm soát |
| Bảo kê, địa tô (chi phối) | dân × 0,6 × kiểm soát |
| Điểm tài nguyên đang giữ | giá trị theo cường độ điểm |
| Nghề (thương hội, tiêu cục, xưởng, võ quán) | theo phồn thịnh nơi có mặt |

| Chi | Cách tính |
|---|---|
| Nuôi nhân lực | 4 / đơn vị |
| Giữ cứ điểm | tăng theo số cứ điểm và khoảng cách |

- **Dân là nguồn sinh và chỗ huỷ bạc duy nhất** của hệ thế lực: thuế do dân làm ra, tiền nuôi người trả về dân.
- Ngân khố trần 24 tháng chi; phần vượt huỷ (W2 mới có chỗ tiêu).
- Âm quỹ: nhân lực −5 %/tháng, đoàn kết giảm; dư thì hồi dần. W1 chưa tan rã.
- Kho vật tư ba loại: chỉ dựng chỗ, **để W2** (lúc đó mới có người lấy ra).

## 6. Dòng tiền đang có được chuyển vào sổ (W1b, L8)

| Hiện nay | Sau W1 |
|---|---|
| Góp vốn: tiền lời tự sinh, vốn góp biến mất | vốn vào ngân khố bên rao kèo; lời trả từ đó; không đủ thì trả được bao nhiêu trả bấy nhiêu |
| Lương, thưởng nhiệm vụ thành viên của người chơi | trừ ngân khố thế lực |
| Thuế NPC nộp vào quỹ nút | vào ngân khố bên cai quản; treo thưởng nha môn rút từ đó |
| Phí lấy đồ ở điểm có chủ (vào túi người đứng đầu) | vào ngân khố |
| Treo thưởng của thế lực (rút túi người đứng đầu) | rút ngân khố |

Không đổi: tiền công NPC tự làm, ăn ở, tiền trang, mua bán giữa người với người.

**Đổi khi code:** «nghề» áp cho mọi thế lực trừ triều đình (theo nhân lực và phồn thịnh nơi đóng), không riêng thương hội, tiêu cục, xưởng, võ quán — nếu không, thế lực chỉ «có mặt» sẽ vỡ quỹ hàng loạt. Sổ lưu `ty` (phần nhân lực còn lại) thay cho `nl`.

## 7. Người chơi thấy gì

- Hộp thông tin nút, **khi đang đứng đó**: an ninh (yên · bất an · loạn), đời sống (khấm khá · thường · tiêu điều), thế lực chi phối nắm (chắc · lỏng · chỉ còn tên).
- Nút từng tới: ghi "lần ghé trước" (L14, không có tin thì không biết).
- Góp vốn: thế lực cạn quỹ thì trả thiếu, có dòng báo.

## 8. Cần người làm game quyết

1. **Bạc phình có sẵn.**
   - (a) **đề xuất:** W1 chỉ bảo đảm hệ thế lực không làm phình thêm (ngân khố có trần, so với số nền ở §1); phần công việc NPC sinh bạc làm thành một bước riêng sau W2, khi thế lực và dân đã có thể là người trả công.
   - (b) sửa luôn trong W1: phải đổi cách mọi NPC kiếm tiền, W1 to gấp đôi.

## 9. Code

`demo/he/dan_so.js` (W1a), `demo/he/so_tl.js` (W1b), `so_huu.js` thêm mức kiểm soát; chạy theo tháng; không dùng ngẫu nhiên; tắt bằng `?w1=0`. Sửa nhỏ: `gop_von.js`, `the_luc_cv.js`, `the_luc_them.js`, `sinh_ke.js`, hai hộp thông tin bản đồ.

## 10. Đạt khi

- Tất định, nạp lưu, chụp/khôi phục đạt ở 4 làng; bot không lỗi; `?dd=1` chạy.
- Chạy **30 năm**: dưới 10 % thế lực âm quỹ kéo dài quá 12 tháng; tổng ngân khố đi ngang; an ninh không dồn hết về 0 hay 100; dân trong khoảng cho phép.
- Tổng bạc ngoài ngân khố không tăng nhanh hơn số nền.
- Thời gian mỗi tháng tăng dưới 10 %; bản lưu thêm dưới 60 KB.
- Một vụ giết hoặc cướp ở nút đang đứng làm an ninh hiển thị đổi được.
