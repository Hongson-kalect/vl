# 200 — Thị trường: hàng từ đâu, đi đâu, giá bao nhiêu (nền thế giới, chờ duyệt)

2026-12-28. Chưa code. Mọi số **tạm**. Làm **trước** đất riêng (`198`/`199`): lô chỉ là một nguồn cung và một người mua nữa trong thị trường này.

**Người dùng đã chốt:** thuế đất áp cho đất nằm trong thế lực; gác chuyện trộm; dựng nền thế giới trước, hành động là hệ quả.

## 1. Trả lời: nơi mua nguyên liệu có tự đi tìm nguồn không?

**Không.** Hàng tự mọc trong kho, tiền người mua trả không đến tay người bán nào.

| Chỗ | Đang làm gì | Mã |
|---|---|---|
| Kho mỗi nơi | Mỗi tháng tự sinh từ điểm tài nguyên; không cần ai hái, đào | `gia_vat.js` `GV.sinhThang` |
| NPC mua | Người bán không nhận; bạc vào «bạc chìm», sau được phát lại làm tiền công việc công | `gia_vat.js` `GV.mua`, `nv_canh.js` |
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
| Đưa hàng vào | Người hái, đào, săn (đang có `kiem_bac`); vườn, trại, lô; thương hội chở tới; **dân ảo** và **võ giả** của thế lực (§3.1) | — |
| Lấy hàng ra | Luyện đan (`dan_tu`), đan dược điếm (`dan.js`), phá bình cảnh (`binh_canh`), rèn (`nghe_phu`), ngộ công pháp (`tim_ngo`), thế lực (`179`) | Đây là cầu thật |
| Giữ quỹ | Dược điếm, tiệm rèn, phường thị, phân đà thế lực | Vốn, sức chứa |

**Người mua tự đi tìm nguồn.** Đầu tháng, mỗi nơi có quỹ so tồn với cầu 3 tháng. Thiếu thì cân nhắc (`CN`) theo thứ tự lời lỗ:
1. **Nâng giá thu mua** để người quanh đó đi hái, đào.
2. **Treo đơn đặt** lên bảng (đang có việc «kiếm nguyên liệu» ở `nhiem_vu.js`).
3. **Đặt thương hội** chở từ nơi khác (`180`).

Nhờ vậy việc NPC đi hái, đào, buôn là **hệ quả của giá**, không phải thói quen viết sẵn.

### 3.1 Nguồn cung theo dải (người dùng chốt 2026-12-28)

| Dải | Ai làm ra | Cách |
|---|---|---|
| 1–2 *(mốc dải là tạm, khớp trần chợ `cho_dai`)* | **Dân ảo của mỗi thế lực** | Tự sinh mỗi tháng theo số dân và điểm tài nguyên trong đất thế lực đó (`148`: 2.000 / 800 / 300 / 100 dân theo bậc nơi). Mất đất, mất dân thì hàng giảm |
| 3–5 | **Võ giả của thế lực** | *Chủ động:* thế lực giao việc khai thác, săn, treo nhiệm vụ. *Bị động:* phần thu kèm khi đi săn, tuần tra, vào bí cảnh. Người thật, có đi, có rủi ro |

Hàng dải 3 trở lên vào **kho thế lực** trước, dư mới ra chợ. Câu hỏi §9.1 như vậy đã trả lời: dải thấp giữ tự sinh, nhưng **có chủ**, không còn mọc trong kho chợ vô danh.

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
| T2 | Người mua tự tìm nguồn; nguồn gắn vào dân và võ giả của thế lực (§3.1) | Không món thiết yếu nào hết quá 3 tháng |
| T3 | Màn chợ cho người chơi: bán, ký gửi, mua, đặt | Thử trong trình duyệt; bỏ `SH.ban`, `SH.ren` kiểu sinh bạc |
| T4 | Thương hội và đoàn hàng (`180`) | Giá hai nơi xích lại khi đường thông |
| Sau | Đất riêng (`198`/`199`) nối vào chợ | — |

**Rủi ro lớn nhất:** đổi nguồn mà đặt sai số thì chợ rỗng, NPC kẹt bình cảnh cả loạt. Vì vậy đo trước (§11) và so sau mỗi bước.

## 9. Chờ người dùng

1. ~~Giữ phần «dân thường» tự cung?~~ Đã chốt ở §3.1.
2. Người chơi có cả bán ngay lẫn ký gửi *(đề nghị)*, hay một?
3. Làm chợ (T0–T3) trước đất riêng *(đề nghị)*?

## 10. Tham khảo game khác

Chỉ đọc qua tóm tắt tìm kiếm, nhiều ý kiến người chơi, không phải tài liệu thiết kế chính thức.
- [Bannerlord, blog phát triển](https://gamebanshee.com/k4cr3): giá theo cung cầu từng loại hàng ở từng thành; tiêu dùng và xưởng kéo giá lên, tồn kho kéo giá xuống.
- [Patrician III, diễn đàn](https://steamcommunity.com/app/33570/discussions/0/135507855755812062): người chơi cho rằng giá bám theo mức tiêu thụ của thành; có người chê quản lý quá vụn vặt. Bài học: ít dòng, ít thao tác.
- Taiwu, Quỷ Cốc: lần tìm này không ra thông tin về cách làm giá.

## 11. T0 — đo cung cầu (2026-12-28)

Cách đo: `demo/he/do_cung_cau.js`, bản `?dd=1`, 36 tháng, bỏ 12 tháng đầu, ba làng (12, 31, 5), khoảng 200 NPC, 27–28 nơi có chợ. Không đổi luật game. Phần hàng không rõ đường đi gần bằng 0, nên không sót đường nào.

**Hàng vào, ra chợ mỗi tháng** (cả thế giới, ba làng gần như nhau; lấy làng 12):

| Dải | Tự sinh | NPC đem bán | NPC mua | Dược điếm lấy | Tồn đầu → cuối (24 tháng) |
|---|---|---|---|---|---|
| 1 | 35,5 | 15,8 | 21,5 | 14,3 | 446 → 816 |
| 2 | 19,8 | 3,6 | 16,5 | 3,1 | 97 → 188 |
| 3 | 0,4 | 1,4 | 1,5 | 0 | 12 → 18 |
| 4–5 | — | — | — | — | không có hàng |

**NPC đang kẹt bình cảnh** (trung bình mỗi tháng, làng 12; ước lượng: chỉ xét đường mua chợ, trong 3 chặng):

| Đại cảnh giới | Kẹt | Không có món | Không đủ tiền | Mua được |
|---|---|---|---|---|
| 1 | 8 | 2,5 | 2,2 | 3,3 |
| 2 | 9,8 | 0,2 | 7,6 | 2 |
| 3 | 4,8 | 0 | 3,5 | 1,3 |
| 4 | 1,2 | 0 | 1 | 0,1 |

**Bạc:** xem §12. *(Đính chính: bản trước viết khoảng 15.000 bạc mỗi tháng biến mất. Sai: phần «bạc chìm» được `nv_canh` phát lại làm tiền công việc công.)*

**Kho thế lực** dải 3–4 dồn tới 50.000–110.000 (tính bằng bạc) sau 36 tháng và không ai dùng hết.

**Rút ra:**
1. Dải 1–2 **đang thừa**: tồn gấp đôi sau hai năm. Số dân ảo phải đặt thấp hơn mức tự sinh hiện nay, hoặc tăng nơi tiêu.
2. Người đại cảnh giới 1 vẫn thiếu món dù tổng tồn cao. Đoán là thừa sai món, chưa kiểm.
3. Từ đại cảnh giới 2, kẹt chủ yếu vì **thiếu tiền**, không phải thiếu hàng.
4. Dải 3 dòng chảy rất mỏng (khoảng 1–2 món mỗi tháng cả thế giới): đúng chỗ để võ giả thế lực làm nguồn.
5. Quỹ người mua và giá (T1) phải đi cùng việc đóng vòng bạc (§12).

## 12. Dòng bạc (2026-12-28)

Cách đo: `demo/he/do_dong_bac.js`, cùng ba làng, 36 tháng, tính 24 tháng cuối. Mỗi lần một túi bạc đổi số dư thì ghi file và dòng mã gây ra. Phần không ghi được khoảng 200–350 bạc mỗi tháng trên hơn 100.000 luân chuyển. Số là trung bình mỗi tháng, làng 12 (hai làng kia chênh dưới 15%).

| Nhóm | Bạc / tháng | Mã | Bản chất |
|---|---|---|---|
| NPC đi làm, đi chợ | **+24.000** | `npc_hq.js` 242–243, trừ bớt ở `viec_thue.js` 29, `viec.js` 27 | **Sinh từ hư không:** không ai trả công |
| Thế lực thu của dân, trừ chi | **+11.500** | `so_tl.js` 33, 42, 43 | Sinh có chủ ý: dân ảo là nguồn (`148`) |
| Việc công phát lại «bạc chìm» | +14.800 | `nv_canh.js` 29, 33, 56 | Quay vòng, bằng đúng phần bạc chìm |
| Bán đồ, bán nguyên liệu | **+5.300** | `kiem_bac.js` 46, 53; `viec.js` 32 | **Sinh từ hư không:** không ai mua |
| Mua đan, nguyên liệu | −14.400 | `dan.js` 97, `gia_vat.js` 44 | Vào bạc chìm, rồi quay vòng |
| Bí tịch | −11.900 | `bi_tich.js` 129 | Mất hẳn |
| Thế lực mua vật, mở rộng | −10.900 | `tl_quyet.js`, `cho_dai.js` | Phần lớn mất hẳn |
| Ăn uống | −6.200 | `sinh_ke.js` 51 (một phần về người làm ra lương) | Phần lớn mất hẳn |
| Phí tu hành | −5.500 | `gia_chuan.js`, `tu_hanh.js` 471 | Mất một phần, một phần về thế lực |
| Khác | −1.700 | chữa thương, bị phạt, việc thưởng | — |
| **Cộng** | **+5.000** | | Tổng bạc thế giới **tăng** |

**Bạc đọng ở đâu sau 24 tháng:** ngân khố thế lực 190.000 → 272.000; tiền gửi tiền trang 33.000 → 67.000; người đã chết còn giữ 900 → 6.300; bạc NPC đang cầm giảm nhẹ (76.000 → 63.000).

**Hệ quả cho T1:**
1. Nếu trả tiền mua cho người bán thật, «bạc chìm» cạn và **việc công mất nguồn tiền**. Cần nguồn thay: thuế chợ, thuế đất (đã chốt) vào ngân khố rồi ngân khố trả việc công.
2. «Đi làm» phải có người trả: chủ tiệm, quỹ nơi, ngân khố thế lực. Đây là chỗ sinh bạc lớn nhất.
3. Bán đồ phải có quỹ người mua (đúng §2), hết quỹ thì ngừng mua.
4. Bạc đọng ở ngân khố và tiền trang cần chỗ tiêu: thu mua, đơn đặt, đoàn hàng (`180`) chính là chỗ đó.
5. Sửa nhỏ, chưa làm: bạc của người chết không về ai.

## 13. Đo thu chi người kẹt đại cảnh giới 3 (2026-12-28, chưa sửa luật)

Cách đo: hai làng (12, 31), tháng 25–36. Đầu mỗi tháng chọn người đại 3 đang kẹt bình cảnh mà món rẻ nhất **đang có hàng trong 3 bước đường** đắt hơn bạc trừ 3 tháng cơm; ghi mọi lần cộng, trừ bạc của họ trong tháng đó theo dòng mã.

| | Làng 12 | Làng 31 |
|---|---|---|
| Lượt người·tháng / số người | 47 / 17 | 55 / 22 |
| Số tháng kẹt, trung vị | 2 | 2 |
| Bạc trong túi, trung vị | 117 | 157 |
| Giá món rẻ nhất có hàng | 179 | 835 |
| Đủ tiền nếu món rẻ nhất (mọi loại) có hàng | 7 / 47 | 20 / 55 |

Mỗi người mỗi tháng (bạc, khoảng theo hai làng):

| Thu | | Chi | |
|---|---|---|---|
| Đi làm (sau hệ số 0,45) | 140–175 | Ăn, ở | 60–85 |
| Bảng việc | 130–175 | Mua vật, đan | 45–100 |
| Bán đồ hái săn | 30–55 | Phòng tu | 37–42 |
| Khác | khoảng 25 | Chữa thương và khác | 30–50 |

Ròng dương khoảng 125–135 bạc mỗi tháng.

Đọc ra: phần lớn là đang để dành, không phải túng kéo dài. Ở làng 31, hơn một phần ba lượt kẹt là do món rẻ không có hàng quanh đó (vấn đề nguồn cung), đẩy giá phải trả lên nhiều lần. Con số «khoảng 1.000 bạc» ở lần đo trước không lặp lại ở làng 12; lần đó đo trước khi có mức độ cần tiền.
