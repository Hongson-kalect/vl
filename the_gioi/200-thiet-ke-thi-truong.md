# 200 — Thị trường: hàng từ đâu, đi đâu, giá bao nhiêu (nền thế giới, chờ duyệt)

2026-12-28. Chưa code. Mọi số **tạm**. Làm **trước** đất riêng (`198`/`199`): lô chỉ là một nguồn cung và một người mua nữa trong thị trường này.

**Người dùng đã chốt:** thuế đất áp cho đất nằm trong thế lực; gác chuyện trộm; dựng nền thế giới trước, hành động là hệ quả.

## 1. Trả lời: nơi mua nguyên liệu có tự đi tìm nguồn không?

**Không.** Hàng tự mọc trong kho, tiền người mua trả thì biến mất.

| Chỗ | Đang làm gì | Mã |
|---|---|---|
| Kho mỗi nơi | Mỗi tháng tự sinh từ điểm tài nguyên; không cần ai hái, đào | `gia_vat.js` `GV.sinhThang` |
| NPC mua | Bạc vào «bạc chìm», không người bán nào nhận | `gia_vat.js` `GV.mua` |
| Người chơi bán | Đồ biến mất, bạc tự sinh (khoảng nửa giá) | `sinh_hoat.js` `SH.ban` |
| Người chơi rèn đồ sắt | Khoáng biến thành bạc ngay | `sinh_hoat.js` `SH.ren` |
| Giá | Theo tồn kho từng nơi, kẹp 0,6–2,5 lần; trần 8 món mỗi loại | `gia_vat.js`, `GV.gia` |
| Vườn | Có **mối hàng** thật, thương lái chở tới nơi thiếu | `vuon.js` |
| Lương, thịt, rượu | Đã gần khép kín: kho theo nước, thương nhân chở, bạc về người làm ra | `luong_thuc.js` |

Đã thiết kế, **chưa code**: `179` (mỗi thế lực cần hàng gì, có gì) và `180` (thương hội với sổ giá tin đến trễ, đoàn hàng, đơn đặt). `99` đã mô phỏng công thức giá cung–cầu. Bản này **ghép lại**, không dựng mới.

## 2. Hai luật nền

1. **Hàng có nguồn:** mỗi món trong chợ do một người hay một nguồn đưa vào.
2. **Bạc có chỗ đến:** mỗi lần mua, bạc vào quỹ người bán; mỗi lần bán, bạc ra từ quỹ người mua. Hết quỹ thì ngừng mua.

## 3. Chợ của một nơi

Mỗi nơi có một **sổ chợ**. Mỗi món: tồn, giá tháng này, đã bán và còn thiếu tháng trước.

| Vai | Ai | Cần gì |
|---|---|---|
| Đưa hàng vào | Người hái, đào, săn (đang có `kiem_bac`); vườn, trại, lô; thương hội chở tới; **dân thường** (phần tự sinh còn giữ, giảm dần khi có người thật cung) | — |
| Lấy hàng ra | Luyện đan (`dan_tu`), đan dược điếm (`dan.js`), phá bình cảnh (`binh_canh`), rèn (`nghe_phu`), ngộ công pháp (`tim_ngo`), thế lực (`179`) | Đây là cầu thật |
| Giữ quỹ | Dược điếm, tiệm rèn, phường thị, phân đà thế lực | Vốn, sức chứa |

**Người mua tự đi tìm nguồn.** Đầu tháng, mỗi nơi có quỹ so tồn với cầu 3 tháng. Thiếu thì cân nhắc (`CN`) theo thứ tự lời lỗ:
1. **Nâng giá thu mua** để người quanh đó đi hái, đào.
2. **Treo đơn đặt** lên bảng (đang có việc «kiếm nguyên liệu» ở `nhiem_vu.js`).
3. **Đặt thương hội** chở từ nơi khác (`180`).

Nhờ vậy việc NPC đi hái, đào, buôn là **hệ quả của giá**, không phải thói quen viết sẵn.

## 4. Giá theo tháng

- Giá mục tiêu = giá gốc × (cầu 3 tháng ÷ tồn)^0,6, kẹp 0,5–4; giá mới = nửa giá cũ + nửa giá mục tiêu (công thức đã thử ở `99`).
- Trong tháng, bán dồn một món thì giá thu mua tụt dần theo từng đơn vị.
- Hai giá: **mua vào** và **bán ra** chênh 10–30%. Uy tín ở nơi đó thu hẹp chênh lệch.
- Mùa, loạn, đói, cướp đường (`tinh_hinh`) và chính sách nơi (`chinh_sach`) đổi cầu hoặc nguồn, giá tự đổi theo.

## 5. Người chơi (làm tại phường thị, tiệm trên bản đồ)

| Cách | Được | Giới hạn |
|---|---|---|
| **Bán ngay** | Có bạc liền | Giá mua vào; quỹ tiệm; hạn mức theo uy tín |
| **Ký gửi** (đặt giá, bán dần) | Giá cao hơn | Mỗi tháng bán được theo cầu và độ đắt so giá chợ; phí ký gửi; bạc về sau |
| **Mua** | Có hàng liền | Chỉ món đang tồn; dải cao có suất tháng (`cho_dai` đang có) |
| **Đặt mua** (treo giá) | Có món đang thiếu | Đặt cọc; có người cung mới được |

Màn hình: một bảng, mỗi dòng món, giá tháng này, mũi tên so tháng trước, tồn, «đang cần».

**Biết giá nơi khác:** chỉ biết giá cũ, từ lần mình tới, người đi về kể, hoặc mua tin của thương hội. Buôn chuyến có rủi ro vì tin trễ.

## 6. Thuế (trong đất của thế lực)

| Khoản | Mức | Về đâu |
|---|---|---|
| Thuế đất lô riêng | Thôn 5, trấn 15, thành 30 bạc mỗi tháng (mức cũ ở `132`) | Ngân khố thế lực giữ nơi đó |
| Thuế chợ | % trên giá bán, theo thanh thuế của `chinh_sach` | Như trên |
| Ngoài đất thế lực | Không thuế, không chợ: phải chở tới chợ | — |

## 7. Không qua chợ

Công pháp (học một lần, do thế lực giữ), vật quý phẩm cao (đấu giá, `vat_quy`), đồ cốt truyện.

## 8. Thứ tự làm

| Bước | Làm | Cổng kiểm |
|---|---|---|
| T0 | **Chỉ đo**, không đổi gì: 36 tháng, mỗi món mỗi nơi sinh bao nhiêu, bị mua bao nhiêu, ai thiếu | Có bảng số để đặt hệ số |
| T1 | Sổ chợ, quỹ người mua, giá theo tháng; phần dân thường còn nguyên | Tổng bạc không phình; NPC phá bình cảnh không chậm đi |
| T2 | Người mua tự tìm nguồn; giảm dần phần dân thường | Không món thiết yếu nào hết quá 3 tháng |
| T3 | Màn chợ cho người chơi: bán, ký gửi, mua, đặt | Thử trong trình duyệt; bỏ `SH.ban`, `SH.ren` kiểu sinh bạc |
| T4 | Thương hội và đoàn hàng (`180`) | Giá hai nơi xích lại khi đường thông |
| Sau | Đất riêng (`198`/`199`) nối vào chợ | — |

**Rủi ro lớn nhất:** bỏ hàng tự sinh quá sớm thì chợ rỗng, NPC kẹt bình cảnh cả loạt, thế giới đứng. Vì vậy có T0 và phần dân thường giảm dần.

## 9. Chờ người dùng

1. Giữ phần «dân thường» tự cung rồi giảm dần *(đề nghị)*, hay cắt hẳn từ đầu?
2. Người chơi có cả bán ngay lẫn ký gửi *(đề nghị)*, hay một?
3. Làm chợ (T0–T3) trước đất riêng *(đề nghị)*?

## 10. Tham khảo game khác

Chỉ đọc qua tóm tắt tìm kiếm, nhiều ý kiến người chơi, không phải tài liệu thiết kế chính thức.
- [Bannerlord, blog phát triển](https://gamebanshee.com/k4cr3): giá theo cung cầu từng loại hàng ở từng thành; tiêu dùng và xưởng kéo giá lên, tồn kho kéo giá xuống.
- [Patrician III, diễn đàn](https://steamcommunity.com/app/33570/discussions/0/135507855755812062): người chơi cho rằng giá bám theo mức tiêu thụ của thành; có người chê quản lý quá vụn vặt. Bài học: ít dòng, ít thao tác.
- Taiwu, Quỷ Cốc: lần tìm này không ra thông tin về cách làm giá.
