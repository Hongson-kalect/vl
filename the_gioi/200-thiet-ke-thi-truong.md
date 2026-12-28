# 200 — Kho chung: hàng từ đâu, chia đi đâu, giá bao nhiêu (nền thế giới, chờ duyệt)

2026-12-28. Chưa code. Mọi số **tạm**. Làm **trước** đất riêng (`198`/`199`). Bản trước (mỗi tiệm một quỹ, người mua tự tìm nguồn) đã bỏ, còn trong lịch sử git.

**Người dùng đã chốt:** một kho chung cho cả game, chia về nơi bán của các thế lực; giá và số lượng theo vùng và tình trạng giao thương, thay cho mua bán từng người; người buôn bán thẳng với thị trường; hàng cấp thấp do «Dân» ảo của thế lực làm ra, hàng cấp cao do võ giả (chủ động hoặc bị động); thuế đất áp cho đất trong thế lực; gác chuyện trộm.

## 1. Vì sao làm

- Hàng tự mọc trong từng kho, không ai làm ra; tiền người mua không đến tay ai.
- Dải 1–2 thừa hàng (tồn 446 → 816 sau 36 tháng, §11); nơi khác lại thiếu món rẻ: ở làng 31, 20/55 lượt kẹt vì thiếu tiền sẽ đủ tiền nếu món rẻ có bán gần đó (§13).
- Không có chỗ nào để chỉnh cung cầu cho cả thế giới.

## 2. Ba lớp

| Lớp | Là gì | Trong mã |
|---|---|---|
| **Kho chung** | Mỗi món một con số, một **quỹ bạc** | mới: `S.chung` |
| **Vùng** | Mỗi nơi theo trấn, thành lớn gần nhất theo bước đường (khoảng 3–7 vùng) | mới |
| **Kệ hàng** | Hàng đang bày ở từng nơi | `S.kho` **giữ nguyên** |

Vì kệ vẫn là `S.kho`, các chỗ đang mua hàng (phá bình cảnh, luyện đan, dược điếm, màn chợ) không phải viết lại. Chỉ đổi **hàng lên kệ từ đâu** và **giá tính thế nào**.

Trong kho chung: nguyên liệu, dược dải 1–3 (trần chợ đang có, `cho_dai`). **Đề xuất:** dải 4–5 không vào kho, vẫn đấu giá và tự kiếm. Lương, thịt, rượu giữ hệ riêng (`luong_thuc.js`). Công pháp, vũ khí, pháp bảo, vật quý không vào.

## 3. Hàng vào kho

| Nguồn | Dải | Cách | Gắn với thế giới |
|---|---|---|---|
| **Dân** của thế lực | 1–2 | Tự sinh mỗi tháng từ điểm tài nguyên, dược điếm trong đất (lấy lại công thức `GV.sinhThang`) | Mất đất, mất dân, đói, loạn thì sinh ít |
| **Võ giả**, chủ động | 2–3 | Thế lực giao khai thác, săn; NPC tự đi hái, đào khi cần tiền (`kiem_bac`) | Thiếu người, đường nguy thì ít |
| **Võ giả**, bị động | 2–3 | Phần thu kèm khi săn, tuần tra, vào bí cảnh | Theo việc họ đang làm |
| **Người buôn, người chơi** | 1–3 | Bán thẳng cho thị trường | — |

Kho mỗi món có **trần** bằng 6 tháng cầu; dư thì hỏng, bỏ. Không có trần thì dải 1–2 phình mãi.

## 4. Chia hàng về nơi bán (đầu tháng)

1. Vùng dùng **hàng làm ra tại chỗ** trước.
2. Còn thiếu thì xin kho chung. Kho không đủ thì chia theo tỉ lệ cầu giữa các vùng.
3. Phần xin được nhân với **độ thông đường** của vùng (0–1).
4. Hàng của vùng chia lên kệ các nơi bán, nơi lớn được nhiều hơn.

**Độ thông đường** đọc từ thứ đang có: số bước đường tới vùng khác, thổ phỉ trên đường (`tinh_hinh`), thành loạn, phong cổng (`cong_chan`), chiến sự giữa thế lực. Đường bị cắt thì vùng chỉ còn hàng tại chỗ.

**Cầu** của một vùng = trung bình 3 tháng của số đã mua **cộng số muốn mua mà không có** (người kẹt bình cảnh cần món đó).

## 5. Giá

- Giá vùng = giá gốc × (cầu 3 tháng ÷ hàng đang có)^0,6, kẹp 0,5–4; giá mới = nửa giá cũ + nửa giá vừa tính (đã thử ở `99`). Thay cho công thức tồn kho từng nơi của `GV.gia`.
- Đường càng tắc, cộng thêm phí chở.
- Thị trường **mua vào** bằng 70–80 % giá **bán ra**.

Người buôn ăn chênh giá giữa hai vùng: mua nơi rẻ, chở đi, bán nơi đắt. Hàng họ chở tới làm vùng tắc bớt khan. Đường càng nguy, chênh càng lớn, rủi ro càng cao.

## 6. Bạc

| Lúc | Bạc đi đâu |
|---|---|
| Ai đó mua | Vào quỹ kho |
| Ai đó bán | Quỹ kho trả. Hết quỹ thì chỉ mua theo giá sàn, có hạn mức |
| Quỹ vượt mức dự trữ (6 tháng thu mua) | Phần dư chia cho **thế lực giữ đất** (thuế chợ) và **việc công** (thay `GV.chim` hiện nay) |
| Hàng của dân bán được | Như phần dư ở trên |

Nhờ vậy việc công không mất nguồn trả công, và tiền NPC bán đồ không còn tự sinh. Nhìn một con số quỹ là biết thị trường đang hút hay nhả bạc.

**Chưa đụng:** tiền công đi làm của NPC (nguồn sinh bạc lớn nhất, §12), rèn đồ sắt ra bạc (`SH.ren`).

## 7. Người chơi và NPC

| Cách | Được | Giới hạn |
|---|---|---|
| Bán ngay | Bạc liền, theo giá mua vào của vùng | Hạn mức mỗi tháng theo uy tín ở vùng |
| Ký gửi (đặt giá) | Giá cao hơn | Bán dần theo cầu; đặt càng đắt càng chậm; có phí |
| Mua | Hàng trên kệ | Dải 3 có suất tháng (đang có) |
| Đặt hàng | Món đang thiếu, giao tháng sau | Đặt cọc; kho chung phải có hàng và đường thông |

NPC cân nhắc bằng `CN` như đang làm: giá cao thì đi hái, đào, buôn; giá thấp thì làm việc khác.

Màn hình: một bảng tại phường thị: món, giá tháng này, lên hay xuống, còn bao nhiêu, đường thông hay tắc.

## 8. Bảng điều tiết

Một chỗ trong `CF`, theo nhóm hàng × dải: hệ số cung, hệ số cầu, giá sàn, giá trần, trần kho. Muốn dồn hàng cho một vùng hay siết một loại thì chỉnh ở đây.

## 9. Thứ tự làm

| Bước | Làm | Đạt khi |
|---|---|---|
| T1 | Kho chung, vùng, chia lên kệ. Giá và bạc **giữ như cũ** | Lượt kẹt vì không có hàng giảm; hàng không phình; tất định, nạp lưu đạt |
| T2 | Giá vùng, độ thông đường | Cắt đường một vùng thì giá vùng đó lên trong 2 tháng rồi NPC, người buôn phản ứng |
| T3 | Quỹ kho, thuế chợ, việc công lấy từ phần dư | Quỹ không cạn, không phình; NPC phá bình cảnh không chậm đi |
| T4 | Màn chợ, ký gửi, đặt hàng cho người chơi | Người chơi bấm thử được từ cảnh trong `thu.html` |

Sau đó mới tới `179`, `180` (thế lực cần hàng, thương hội, đoàn hàng) và đất riêng.

## 10. Chỗ cần bạn duyệt

1. Dải 4–5 **không** vào kho chung. Được không?
2. Vùng chia theo trấn, thành lớn gần nhất, hay theo đất của thế lực (hiện gần như mỗi nơi một thế lực, nên quá vụn)?
3. Phần dư của quỹ chia cho thế lực giữ đất và việc công, đúng ý chưa?

---

# Số đo nền

Các chỗ nhắc §2, §3 và «quỹ người mua» trong phần này là của bản trước.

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
