# 179 — Dòng tiền và tài nguyên: thế lực cần gì, có gì, mua bán với ai (phân tích + đặc tả, 2026-12-22)

> **Trạng thái: bản nháp; người dùng chốt cả 3 câu §10 theo đề xuất (2026-12-22); chưa code.** Gộp mọi nguồn và chỗ tiêu của `148` (W1b), `150`, `152`, `155`, `164`, `176`–`178`. Bước sau: đặc tả thương hội, tiêu cục (`180`). Mọi số **tạm**; số trên bản thử đếm tĩnh bằng node, phải đo lại trong trình duyệt sau 7a.
> Người dùng 2026-12-22: «Thử phân tích dòng tiền và tài nguyên đi. Mình nghĩ nó sẽ phụ thuộc vào các thế lực, họ cần gì, quy mô bao nhiêu, khả năng khai thác thế nào, vị trí địa lý và năng lực thương đoàn, quan hệ đối nội ngoại,... và sau đó sẽ phát triển rõ ràng hơn thế lực thương đoàn, tiêu cục».

## 1. Đích
Mỗi thế lực **cần hàng thật**, **có hàng thật** theo nơi nó đóng, và **phải mua bán** phần chênh. Hàng đi đường thật nên địa lý, đường, mùa, quan hệ và cướp đổi giá. Thương hội, tiêu cục, bang phái có việc vì dòng chảy đó, không vì luật viết riêng.

## 2. Hiện trạng: tiền có sổ, hàng thì chưa
- **Bạc thế lực** (`so_tl.js`, W1b, đã code): thu = thuế dân nơi mình hành chính × mức kiểm soát + bảo kê nơi mình chi phối + 60 bạc mỗi điểm tài nguyên có chủ + nghề nuôi người; chi = nhân lực × 4 + 3 mỗi nơi đóng; ngân khố trần 24 tháng chi; thiếu thì nhân lực hao, đoàn kết giảm. **Dân là nguồn sinh và chỗ huỷ bạc duy nhất** (`148`, L8). Dân theo bậc nút: 2.000 / 800 / 300 / 100, căn cứ 200; bản thử ≈ 11.700 suất.
- **Hàng thế lực:** chỉ có **một số «vật» trừu tượng** (80 mỗi điểm, trần 12 tháng chi). Không phân loại, không dải. Kho nút (`gia_vat.js`) có từng món, nhưng **thế lực không mua bán với kho nút**.
- **Đoàn hàng** (`152` W3b): đã đặc tả, **chưa code**, đang ở nhóm Hoãn của `171`.
- **Điểm tài nguyên trên bản thử:** 14 điểm ở các nút bản thử (Đại Dực đầy đủ 49), 9 có chủ. Có ở 4 thôn, 2 trấn, 2 căn cứ, 2 vùng thú. **4 sơn môn, thế gia Hà Bình và 2 thành không có điểm nào.**
- **Chỗ tiêu mới từ các đặc tả, chưa ai cộng:** phí duy trì đường (`176` ND1), dự án nâng cấp bạc + công + vật (`178` §2.3), món ngộ công pháp theo hệ (`177`), kho thế lực mua dải 1–3 (`155` §3.2c), lương thực, chế tác (luyện đan, luyện khí), triều cống, bổng lộc quan (`164` §3.4b).
- **Kết luận thẳng:** hiện nay thế lực **không cần hàng thật**, nên giữa các thế lực **không có lý do buôn**. Làm thương hội, tiêu cục trước khi sửa chỗ này thì chúng chỉ chở hàng cho có.

## 3. Mô hình: mỗi thế lực một bảng cân hàng
### 3.1 Sáu nhóm hàng × 5 dải
Gộp bảng `THANG` (`155` §3.1) thành 6 nhóm để mô phỏng rẻ; mỗi thế lực giữ tối đa 30 số (đa số bằng 0):

| Nhóm | Gồm | Dùng cho |
|---|---|---|
| Lương | lương, thịt | ăn: mỗi người 1 suất / tháng |
| Dược | dược liệu dải 1–5 | tăng tu, chữa thương, luyện đan, ngộ hệ mộc / thuỷ… |
| Khoáng | khoáng, tinh thạch | luyện khí, xây, ngộ hệ thổ / kim |
| Thú | vật rớt yêu thú | ngộ theo hệ thú (`177`), luyện đan, luyện khí |
| Vật liệu xây | gỗ, đá (mới, dải 1–3) | dự án nâng cấp, sửa sau khi bị phá |
| Thành phẩm | đan, binh khí, vải | dùng thẳng, bán |

Bạc vẫn đi theo sổ `so_tl.js`; số «vật» trừu tượng **bỏ**, thay bằng bảng này.

### 3.2 Nhu cầu mỗi tháng (tính từ thế lực, không đặt tay)
- **Quy mô:** số người theo nấc (phân bố nấc thành viên) → lương, và dược / khoáng theo dải «tăng tu» của từng nấc (`155` §3.1).
- **Bình cảnh, đột phá:** người đang kẹt bình cảnh cảnh giới (`dot_pha.js`) hay bình cảnh công pháp (`177`) cần món dải cao, theo **chủ tu** (`176` §15.2).
- **Đường và dự án:** phí duy trì theo cấp đường (bạc); dự án đang làm cần vật liệu xây + khoáng theo cấp.
- **Chế tác:** đường luyện đan, luyện khí đang chạy cần đầu vào.
- **Trọng tâm** (`176` §15.3) nhân nhu cầu: trọng tâm Võ thì dược, thú nhiều; Nghề thì khoáng, dược đầu vào; Người thì lương.

### 3.3 Nguồn
| Nguồn | Ra gì | Ai có |
|---|---|---|
| Thuế, bảo kê | bạc (có thể thu bằng lương ở thôn) | nơi hành chính / chi phối |
| Khai thác điểm có chủ | hàng theo điểm: dân làm dải 1–2, thành viên góp dải cao (`155` R2) | thế lực giữ điểm |
| Sản xuất của đường | dược viên ra dược theo cấp; điền trang ra lương; xưởng, luyện đan đổi đầu vào thành thành phẩm | thế lực có đường đó (`178`) |
| Đi săn | thú theo vùng (`157`) | thành viên tự đi (cân nhắc qua `CN`) |
| Dịch vụ | bạc: học phí, áp tiêu, việc thuê, quán trọ, phí đường (W3a) | tông môn, tiêu cục, võ quán, thành trấn |
| Triều cống, bổng lộc | bạc, hàng | quan phủ nhận; thế lực phụ thuộc nộp (`164` §3.4b) |
| Cướp | hàng của đoàn | bang phái (`152` §3.3) |
| Mua | mọi nhóm | chợ nút, đơn đặt thương hội, người bán tới tận nơi |

### 3.4 Cân mỗi tháng (cùng lúc với sổ bạc)
1. Lấy từ kho của mình.
2. Thiếu: mua ở **chợ nút gần nhất có hàng** (giá chợ `gia_vat.js` + phí đường + rủi ro theo đường đi), hoặc **đặt đơn** với thương hội (thoả thuận `152` §3.4), hoặc tự lập đoàn (`tl_doan`). Chọn qua `CN` (giá, quan hệ, an ninh đường, gấp hay không).
3. Vẫn thiếu: **cắt** nhu cầu theo `CN`: hoãn dự án, giảm tu, nợ lương. Đã có sẵn hậu quả của sổ bạc (nhân lực hao, đoàn kết giảm).
4. Dư: bán ra chợ nút, bán cho thương hội, hoặc tích trữ. Kho có **trần theo cấp tổng vụ**; vượt trần thì hao cuối tháng (như Taiwu).
- Mua bán **trả bạc thật**: tiền của người mua sang người bán; hàng chuyển từ kho này sang kho kia (L8, không sinh bạc).
- Mua ở chợ xa mà chưa có đoàn hàng (W3b chưa code): hàng về sau số ngày đi đường, trả thêm phí theo km. Có W3b thì phần này thành đoàn thật.

### 3.5 Địa lý, đường, quan hệ ăn vào giá
- **Khoảng cách và loại đường** (W3a: bộ, thuỷ, đèo), **mùa tắc** (thuỷ tháng 6–8, đèo 11–1): giá mua xa = giá chợ × (1 + km × hệ số loại đường) + phí các trạm.
- **An ninh đường:** cạnh có thổ phỉ kề thì thêm rủi ro; thuê tiêu cục giảm rủi ro, thêm phí.
- **Đối ngoại** (`164`): thân thì giảm phí qua, đơn đặt dài hạn rẻ hơn; thù thì không bán cho nhau (cấm vận theo khoảng thanh), chặn đường.
- **Đối nội:** chiều dân thì mua lương cứu đói khi thôn mất mùa; chuyên quyền thì thu lương bằng thuế nặng.

## 4. Bảng cân theo khuôn (dự kiến, kiểm bằng đo)
Ký hiệu: **D** dư, **Đ** tự đủ, **T** thiếu, — ít dùng.

| Khuôn | Lương | Dược | Khoáng | Thú | Vật liệu xây | Thành phẩm | Bạc |
|---|---|---|---|---|---|---|---|
| Tông môn | T (ít ruộng) | Đ dải 1–2 nhờ dược viên; T dải 3+ | T | T (đệ tử săn bù một phần) | T khi xây | Đ nếu có luyện đan, luyện khí | thu học phí, việc, cống phân đà; chi lớn cho tu |
| Bang phái | T | T | T | — | — | T binh khí | D từ bảo kê, cướp |
| Thế gia | D (điền trang) | theo sản nghiệp | D nếu giữ mỏ | — | Đ | D (cửa hiệu) | D |
| Xưởng | T | T đầu vào | T đầu vào | T đầu vào | — | D | Đ |
| Thương hội | T | buôn | buôn | buôn | buôn | buôn | D (lời chênh giá) |
| Tiêu cục | T | T (chữa thương) | — | — | — | T binh khí | thu phí áp tiêu |
| Quan phủ | Đ (thuế lương) | T | T | — | Đ | T | D thuế; chi bổng lộc |
| Thành trấn (chợ) | trung chuyển | trung chuyển dải 1–2 | trung chuyển | trung chuyển | Đ | bán | thuế chợ |

Đọc ra dòng chính: **thôn, thế gia, điểm khai thác → chợ thành trấn → tông môn, xưởng, bang phái**; thương hội chở, tiêu cục giữ đường, bang phái lấy bớt, quan phủ thu phí.

## 5. Trên bản thử: ai dư, ai thiếu
- **Thiếu nặng:** 4 sơn môn (Hạo Nhạc Kiếm Phái, Thiền Sơn Tự, Thạch Hành Sơn Mặc Lũy, Tùng Trung Sơn Môn): không có điểm nào, đông người tu. 2 thành: đông dân, không có điểm.
- **Dư:** 4 thôn (dược dải 1, lương), Kim Đài (mỏ, độc quyền theo `163`), vùng thú (thú), Khuyết Môn Tử Vong Cốc và Vô Ảnh Các (địa bảo dải 4–5, hắc thị).
- **Tuyến tự nhiên:** thôn → trấn gần → sơn môn; Kim Đài → thành, luyện khí của sơn môn; căn cứ hoang → hắc thị → bang phái và người dám mua. 3 tiêu cục và 2 thương hội có việc ngay trên các tuyến này.
- **Rủi ro đã thấy:** dải 3+ ở bản thử chỉ có 8 điểm, nên tông môn thiếu dải 3+ kéo dài. Kho mua trừu tượng `155` §3.2c (dải 1–2 đủ, dải 3 có hạn) đỡ phần này; dải 4–5 vẫn phải tranh (đúng ý «đỉnh vẫn khan»).

## 6. Vai của thương hội, tiêu cục rút ra (đặc tả ở `180`)
- **Thương hội:** bên duy nhất có **mạng chi nhánh ở nhiều thành trấn**, **biết giá nhiều nơi** (tin trễ theo đường, L14), **vốn lớn** và **kho trung chuyển**. Lời = chênh giá − phí đường − rủi ro − phí tiêu cục. Nhận đơn đặt dài hạn của tông môn, xưởng.
- **Tiêu cục:** bán **an toàn**: phí theo giá trị hàng × nguy hiểm đường, bồi thường theo thoả thuận, sống bằng **danh tiếng** (đoàn mất nhiều thì ít người thuê).
- **Ba bên quanh một đoàn:** chủ hàng, tiêu cục, bang phái (cướp hay thu mãi lộ), cộng quan phủ (phí đường, tiễu phỉ khi an ninh thấp).

## 7. Hiệu năng
Mỗi thế lực 30 số hàng + bạc, xét một lần mỗi tháng cùng sổ bạc. Mua xa trước W3b là một dòng «hàng đang về» có ngày tới. Đoàn thật (W3b) giữ trần 40 đoàn cả thế giới (`152`).

## 8. Đo (DOL, 30 năm)
- Không thế lực nào chạm trần ngân khố quá 30 % thời gian (hiện tượng «tiền đọng» của `150` §2).
- Tông môn đáp ứng 60–90 % nhu cầu tu dải của mình; không thế lực nào dưới 40 % quá 2 năm liền.
- Món thiếu ở nơi xa đắt hơn nơi sản xuất 1,2–2 lần; giá về gần như cũ trong 3–6 tháng sau khi đường thông lại.
- Bang phái có 20–40 % thu từ cướp, mãi lộ; cướp giảm rõ khi tiêu cục mạnh.
- Tất định, nạp lưu giống hệt.

## 9. Chia đợt
| Đợt | Việc | Phụ thuộc | Cỡ (ngày) |
|---|---|---|---|
| KT1 | Bảng cân 6 nhóm × 5 dải thay số «vật»; nhu cầu và nguồn theo §3.2–3.3; cân tháng; bỏ «vật» trừu tượng | `155` R1, `176` ND1 | 5 |
| KT2 | Mua bán với chợ nút và giữa thế lực; mua xa có ngày về và phí theo km; đơn đặt (thoả thuận) | KT1, W3a | 4 |
| KT3 | Nối W3b: đoàn hàng thật, cướp, hộ tống (thay phần mua xa của KT2) | KT2, `152` W3b, `180` | theo `180` |

## 10. Cần người làm game quyết (✅ người dùng 2026-12-22: «Mình theo cả 6»)
1. **Bỏ số «vật» trừu tượng, thay bằng bảng 6 nhóm × 5 dải cho mỗi thế lực?** Đề xuất: **có**. Không có thì thế lực không cần buôn.
2. **KT1–KT2 vào Có 1 hay Có 2?** Đề xuất: **Có 2** (+9 ngày); Có 1 vẫn chạy với kho mua trừu tượng `155` §3.2c.
3. **Đoàn hàng thật W3b** (đang Hoãn) **kéo lên Có 2** để thương hội, tiêu cục có việc thật? Đề xuất: **có, bản nhỏ** (đoàn, cướp, hộ tống; chưa có đấu giá DH-05). Cỡ ghi ở `180`.
