# 200 — Thị trường: hàng từ đâu, qua tay ai, giá bao nhiêu (nền thế giới)

Cập nhật 2026-12-29. **Đã code:** T1, T2 (§2). **Phần còn lại chưa code.** Mọi số **tạm**. Làm trước đất riêng (`198`/`199`). Các bản trước còn trong lịch sử git.

## 0. Cách đọc (cho người phản biện)

**Game:** võ hiệp nhập vai trên trình duyệt, một người chơi, mỗi lượt là một tháng. Khoảng 200 NPC tự sống: đi làm, tu luyện, đi hái, săn, mua bán. **Thế lực** (môn phái, triều đình, gia tộc) giữ đất, có ngân khố, kho và người đứng đầu. **Nút** là một nơi trên bản đồ (làng, trấn, thành, sơn môn). Bản thử có 19 nơi nối với nhau.

**Dùng hàng vào việc gì:** muốn phá bình cảnh, lên nấc thì cần nguyên liệu, đan. Thiếu hàng hoặc thiếu bạc là kẹt.

**Dải** là bậc mạnh yếu của món (1–5). **Độ hiếm:** phổ thông, ít gặp, hiếm, kỳ trân.

**Nhãn trong tài liệu:** **[CÓ]** đang chạy trong game · **[CHỐT]** người làm game đã quyết · **[ĐỀ XUẤT]** ý của trợ lý, chờ duyệt · **[HỎI]** chưa quyết.

## 1. Muốn đạt gì

- Cung cầu chạy được: hàng ế thì rẻ, hàng khan thì đắt, có chỗ để người thiết kế chỉnh.
- Hàng có người làm ra, qua tay người thật, bạc đi từ người mua tới người bán.
- Thế lực mạnh được hàng tốt trước; người chơi xuất thân thấp vẫn có đường lấy (mua, đặt, buôn, tự kiếm).

## 2. Hiện trạng trong game [CÓ]

| Phần | Đang chạy thế nào |
|---|---|
| Kệ hàng | Mỗi nơi một kệ, từng món một con số. Mọi chỗ mua hàng đều đọc kệ |
| Kho chung (T1) | Hàng tự mọc từ điểm tài nguyên, dược điếm **bán tại chỗ**; vượt chỗ chứa mới vào kho chung. Nơi thiếu xin kho chung. Trần kho 6 tháng cầu, dư thì bỏ. Kỳ trân không vào |
| Vùng | Đất của một thế lực; nơi không chủ theo vùng kề gần nhất. Hiện gần như mỗi nơi một thế lực |
| Bậc nơi | Nơi cần ít nhất 6 võ giả đạt đại cảnh giới nào mới bày hàng dải ấy; dải 3 trở lên mỗi món 1 cái |
| Giá (T2) | Theo vùng, mỗi tháng: giá gốc × (cầu ÷ hàng trên kệ)^0,6, kẹp 0,5–4, đi nửa đường mỗi tháng; đường tắc cộng tới 50 % phí chở |
| Đường thông (T2) | Giảm theo số bước tới thành trấn lớn, khi từ 7 thổ phỉ tụ quanh nơi, khi loạn. Game chưa có chiến tranh, phong toả đường |
| Người buôn (T2) | NPC thương nhân (6 người) chở hàng sang nơi đắt hơn. **Lãi đang tự sinh bạc** |
| NPC bán thu hoạch | Đi hái, đào, săn được món nào **bán sạch ngay**, kể cả món họ đang cần. Bạc tự sinh |
| Săn thú | Săn trong rừng chỉ lấy thịt để ăn; da, đan và đồ lột thú chỉ người chơi nhận, không vào chợ |
| Kho thế lực | Chỉ là **giá trị quy ra bạc theo dải**, không giữ từng món. Đổ vào từ điểm đang giữ, thiếu thì mua bằng ngân khố (dải 3 có hạn mức). Môn nhỏ chỉ tới dải 2 |
| Cấp phát | Người trong môn đổi bằng **điểm cống hiến**, có suất theo cấp bậc. Ai lấy cũng trả điểm, **kể cả người đứng đầu** |
| Đấu giá | Đã có ba chỗ riêng: vật bình cảnh, vật quý, pháp bảo |
| Bí tịch | Dùng một lần, học thì mất. Sách bản môn đổi bằng cống hiến; sách phổ biến mua bằng bạc, không giới hạn số lượng, bạc mất hẳn |

**Lượng hàng vào chợ** (ước tính một làng, mỗi tháng):

| Độ hiếm | Số món trong game | Tự mọc (tính theo công thức) | NPC đi lấy rồi bán (đo tháng 25–36) |
|---|---|---|---|
| Phổ thông | 64 | khoảng 76 | 34 |
| Ít gặp | 49 | khoảng 11 | 22 |
| Hiếm | 86 | khoảng 1 | 5,6 |
| Kỳ trân | 30 | 0 | 0 |

Chỉ khoảng 46 / 229 món có điểm tài nguyên hoặc dược điếm ở bản thử.

## 3. Dòng chảy mới

```
Nguồn: dân, võ giả, người chơi, người buôn
   │  dân: bán tại chỗ, thừa mới đi tiếp · võ giả, người chơi: bán phần thừa
   ▼
Thị trường (kho chung, tồn từng món, giá sỉ)
   │  thế lực mua sỉ theo thứ tự trên xuống          ◄── thương nhân: mua lô, đặt hàng
   ▼
Kho thế lực (từng món)  → bán lẻ ở điểm bán · đấu giá · phần thưởng · tự dùng
   ▼
NPC, người chơi  → dùng, hoặc bán lại (giá thấp hơn)
```

## 4. Nguồn hàng

- **[CHỐT]** Hàng cấp thấp do «Dân» ảo của thế lực làm ra, hàng cấp cao do võ giả (chủ động hoặc bị động).
- **[CHỐT]** Đồ thừa mới bán vào thị trường.
- **[ĐỀ XUẤT]** NPC giữ món mình đang cần, chỉ bán phần thừa (hiện bán sạch).
- **[ĐỀ XUẤT]** Thêm nguồn hiếm trước khi làm các phần sau: thế lực cử người đi khai thác, săn; NPC săn thú được da, đan đem bán; phần thu kèm khi tuần tra, vào bí cảnh. Hiện khoảng 6–7 món hiếm mỗi tháng cho cả thế giới.

## 5. Thị trường và giá sỉ

- **[CHỐT]** Một thị trường chung cho cả game. Thị trường **bán cho các thế lực**.
- **[CHỐT]** Thế lực không bán được thì tự không mua, hàng tồn ở thị trường, giá tự rẻ.
- **[CHỐT]** Vào thị trường theo độ hiếm, không theo dải.
- **[CHỐT]** Giá bán **vào** thị trường luôn thấp hơn giá mua ra. Mua về ngồi bán lại ăn chênh là hợp lệ.
- **[ĐỀ XUẤT]** Hai tầng giá:
  - **Giá sỉ** (một giá cho cả thị trường) = giá gốc × (lượng thế lực muốn mua ÷ tồn thị trường)^0,6, kẹp 0,5–4, đổi từ từ.
  - **Giá lẻ** ở mỗi nơi = giá sỉ × mức người đứng đầu đặt × (1 + phí chở theo đường) × mức khan tại chỗ.
  - **Giá thu mua** = khoảng 0,8 × giá sỉ; không mua rồi bán lại được trong cùng tháng.
- Phần T2 đang tính giá theo hàng trên kệ: chuyển thành phần «đường và khan tại chỗ» của giá lẻ.
- **[HỎI]** Trần kho 6 tháng cầu (dư thì bỏ) còn giữ không? Giữ thì hàng không tồn mãi để giá rẻ sâu; bỏ thì dải thấp phình mãi.

## 6. Thế lực

### 6.1 Mua sỉ
- **[CHỐT]** Thế lực cân nhắc mua theo sức mua của nút, gồm cả món hiếm.
- **[CHỐT]** Ưu tiên bán lần lượt từ trên xuống; hết hàng thì nơi cấp thấp không có.
- **[ĐỀ XUẤT]** Thứ tự ưu tiên chỉ áp cho **hàng hiếm**; hàng phổ thông dân làm ra vẫn bán tại chỗ (nếu không, người mới kẹt bình cảnh, càng yếu càng nghèo).
- **[ĐỀ XUẤT]** Thế lực muốn mua = số đã bán, đã dùng 3 tháng gần đây trừ số còn trong kho. Đi qua module cân nhắc chung (lợi, hại theo tính cách người đứng đầu).
- **[HỎI]** «Trên xuống» xếp theo gì: tầng thế lực, ngân khố, võ lực, hay quan hệ với thương đoàn?

### 6.2 Kho và người đứng đầu
- **[CHỐT]** Thế lực có kho của mình.
- **[CHỐT]** Người đứng đầu tự do sử dụng, cấp phát, gửi đấu giá, tăng giảm mức giá và điểm cống hiến của **toàn kho**.
- **[CHỐT]** NPC khác biết người đứng đầu có quyền này.
- Đổi so với hiện tại: kho phải giữ **từng món** (ít nhất món hiếm); người đứng đầu không còn phải trả điểm.
- **[ĐỀ XUẤT]** Mức giá kẹp 0,5–2. NPC biết quyền ấy nên xin, lấy lòng, bất mãn khi giá cao, hoặc tranh ghế.
- **[HỎI]** Người đứng đầu lấy kho dùng riêng thì ai bị thiệt, có hệ quả gì (bất mãn, ly khai)? Người chơi làm đứng đầu thấy màn gì?

### 6.3 Đầu ra của kho
- **[CHỐT]** Bán ở các điểm bán những món muốn bán; còn lại để đấu giá, làm phần thưởng hoặc tự dùng.
- **[ĐỀ XUẤT]** Đấu giá dùng lại cơ chế đang có, gộp ba chỗ làm một nếu được.

## 7. Thương nhân

- **[CHỐT]** NPC và người chơi tìm thương nhân mua lô lớn, rẻ hơn. Số lượng hoặc tiền nhỏ thì không mua được, hoặc mua giá thường.
- **[CHỐT]** Đặt được hàng hiếm; có hàng thì có thư báo. Đặt được nhiều nơi.
- **[CHỐT]** Khi nhiều bên đặt: xét uy tín, danh vọng, sức mạnh, tiền đặt cọc, giá đưa ra, quan hệ với thương đoàn.
- **[ĐỀ XUẤT]** Chỗ đặt: mua lô ở thành lớn có trụ sở thương hội; đặt hàng ở mọi thành, trấn. Chờ càng lâu càng được cộng. Thương nhân tự cân theo tính cách (kẻ tham chuộng giá, người trọng nghĩa chuộng quan hệ). Đơn có hạn; hết hạn trả cọc.
- **[HỎI]** «Lô lớn» là bao nhiêu (số món hay số bạc)? Rẻ hơn bao nhiêu? «Thư» là tin trong nhật ký hay một hộp thư riêng (game chưa có hộp thư chung)? Thương đoàn là một thế lực hay chỉ là người buôn?

## 8. Công pháp, võ kĩ, đồ khác

- **[CHỐT]** Công pháp, võ kĩ vào lại thị trường được (thay cho «bán xong biến mất»). Học thì mất sách.
- **[CHỐT]** Công pháp của thế lực không bán ra ngoài được, chỉ bán lại cho thế lực ấy.
- **[HỎI]** Sách phổ biến đang mua không giới hạn: chuyển sang lấy từ tồn thị trường thì ai chép ra sách mới?
- **[HỎI]** Vũ khí, pháp bảo, đồ khác không phải nguyên liệu: bán xong biến mất như đã chốt trước, hay cũng vào lại thị trường?
- **[HỎI]** Kỳ trân và vật quý (mỗi món có phẩm, là món duy nhất) có đi qua thế lực mua sỉ không, hay vẫn chỉ đấu giá, bí cảnh, tự kiếm?

## 9. Người chơi và NPC

| Cách | Được | Giới hạn |
|---|---|---|
| Mua ở điểm bán | Hàng thế lực bày | Hàng hiếm có suất; người ngoài môn giá cao hơn |
| Đổi cống hiến trong môn | Vật, sách của kho | Suất theo cấp bậc |
| Đấu giá | Món hiếm thế lực, người khác đem ra | Phí; phải ở trong tầm |
| Mua lô, đặt hàng ở thương nhân | Giá rẻ, hàng hiếm | §7 |
| Bán ở «Cửa hàng» **[CHỐT]** | Bạc liền | Giá thấp hơn giá mua |
| Buôn giữa các nơi | Lãi chênh giá | Đường nguy thì mất hàng |

- **[HỎI]** Người chơi muốn tự ngồi bán thì cần sạp, cửa tiệm riêng (liên quan đất riêng `198`/`199`) hay ký gửi?
- NPC quyết mua, bán, đi hái, đi buôn bằng module cân nhắc chung, không dùng cổng cứng.

## 10. Dòng bạc

- **[CHỐT]** Quỹ thị trường cứ tích, không chia phần dư, không thuế chợ.
- **[CHỐT]** Thuế đất áp cho đất trong thế lực. Tạm gác chuyện trộm.
- **[ĐỀ XUẤT]** Thế lực mua sỉ trả vào quỹ; người mua lẻ trả vào ngân khố thế lực (thế lực ăn chênh); người bán vào thị trường được quỹ trả; lãi người buôn lấy từ người mua, không tự sinh.
- Ngân khố thế lực đang phình (190.000 → 272.000 sau 24 tháng), mua sỉ là chỗ tiêu.
- **Vướng phải đặc tả:** bảng việc công đang trả công bằng «bạc chìm» (khoảng 14.800 mỗi tháng), nguồn của nó là tiền NPC mua đan, nguyên liệu (khoảng 14.400). Đổi tiền mua lẻ về ngân khố thì bảng việc hết tiền. **[HỎI]** Bảng việc do ngân khố thế lực đăng việc trả, hay do quỹ thị trường?
- **[HỎI]** Quỹ cạn thì sao: ngừng thu mua, hay mua giá sàn (lại tự sinh bạc)?
- Chưa đụng: tiền công đi làm của NPC (nguồn sinh bạc lớn nhất), rèn đồ sắt ra bạc.

## 11. Sạn đã thấy và cách xử

| Sạn | Hậu quả | Cách xử | Trạng thái |
|---|---|---|---|
| Hàng hiếm quá ít | Ưu tiên, đấu giá, đặt hàng gần như không chạy | Làm nguồn hiếm trước (§4) | đề xuất |
| Chỗ mạnh mua hết | Nơi yếu đói cả hàng thường | Ưu tiên chỉ áp cho hàng hiếm (§6.1) | đề xuất |
| Bạc mua lẻ về ngân khố | Quỹ cạn, bảng việc hết tiền | §10 | chưa quyết |
| Giá tính theo kệ, không theo tồn thị trường | Ế ở thị trường không làm giá rẻ | Giá hai tầng (§5) | đề xuất |
| Kho thế lực không giữ món | Không thưởng, đấu giá món cụ thể được | Giữ từng món (§6.2) | cần làm |
| Công pháp bán lại | Một sách dạy được nhiều người | Học thì mất sách (đã vậy) | đã xử |
| Mua lô rồi bán ngược | In tiền | Thu mua thấp hơn giá sỉ, không quay vòng trong tháng | đề xuất |
| Đặt hàng chỉ xét thế lực, uy tín | Người chơi không bao giờ tới lượt | Cọc, giá đưa ra, quan hệ, chờ lâu được cộng | chốt một phần |

## 12. Nhờ người phản biện bổ sung

1. Các câu **[HỎI]** ở §5–§10.
2. Công thức cụ thể: giá sỉ, lượng thế lực muốn mua, thứ tự ưu tiên, điểm xếp đơn đặt, mức lợi hại để người đứng đầu quyết dùng, bán hay đấu giá.
3. Vòng nào làm giá hoặc bạc chạy tới cực đoan (mọi thứ rẻ sàn, mọi thứ đắt trần, một thế lực gom hết)? Đo bằng gì?
4. Người chơi nhìn thấy cung cầu ở đâu, bấm được gì mỗi tháng?
5. Cái gì thừa, nên bỏ cho gọn?

## 13. Thứ tự làm

| Bước | Làm | Đạt khi | Trạng thái |
|---|---|---|---|
| T1 | Kho chung, vùng, chia lên kệ | Kẹt vì không có hàng giảm; hàng không phình | xong |
| T2 | Giá vùng, đường thông, người buôn | Cắt đường thì giá lên trong 2 tháng | xong |
| T3 | Nguồn hàng hiếm; NPC giữ món cần | Hàng hiếm đủ để chia; NPC không bán rồi mua lại | đề xuất |
| T4 | Quỹ bạc, bảng việc có nguồn trả | Quỹ không cạn không phình; phá bình cảnh không chậm đi | đề xuất |
| T5 | Kho thế lực giữ món; mua sỉ; giá hai tầng; quyền người đứng đầu | Ế thì rẻ, khan thì đắt; thế lực yếu vẫn có hàng thường | đề xuất |
| T6 | Thương nhân: mua lô, đặt hàng; màn chợ cho người chơi | Người chơi bấm thử được từ cảnh trong `thu.html` | đề xuất |
| T7 | Công pháp, võ kĩ quay lại thị trường | Sách không bị nhân bản | đề xuất |

Sau đó mới tới `179`, `180` (thế lực cần hàng, thương hội, đoàn hàng) và đất riêng.

---

# Phụ lục: số đo

### A1. Cung cầu trước khi sửa (2026-12-28)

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

**Kho thế lực** dải 3–4 dồn tới 50.000–110.000 (tính bằng bạc) sau 36 tháng và không ai dùng hết.

**Rút ra:**
1. Dải 1–2 thừa hàng: tồn gấp đôi sau hai năm.
2. Người đại cảnh giới 1 vẫn thiếu món dù tổng tồn cao. Đoán là thừa sai món, chưa kiểm.
3. Từ đại cảnh giới 2, kẹt chủ yếu vì thiếu tiền, không phải thiếu hàng.
4. Dải 3 dòng chảy rất mỏng.

### A2. Dòng bạc (2026-12-28)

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

### A3. Thu chi người kẹt đại cảnh giới 3 (2026-12-28)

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

Đo trước khi có kho chung.

### A4. Sau T1 (2026-12-28)

Hai làng (12, 31), tháng 25–36, trung bình mỗi tháng, trước kho chung → sau (đã siết kệ): kẹt bình cảnh 31 → 33 và 39 → 35; không có hàng trong 3 bước 1,5 → 2,9 và 8 → 2; có hàng mà thiếu tiền 21 → 21 và 24 → 25. Hàng trên kệ sau 36 tháng 1.182–1.198 (trước 1.116–1.130). Bản T1 đầu (kệ nhiều hơn 40 %) giảm kẹt rõ hơn, phần lớn chỉ nhờ kệ đầy.

### A5. Sau T2 (2026-12-29)

Ép một nơi tắc (đường thông 0,2): sau 2 tháng giá ở đó lên trung vị 1,33 lần; hàng trên kệ không tụt vì phần lớn làm tại chỗ. Giá trung vị 1,52 × giá gốc, biên 0,51–3,0. Người buôn chở 53–84 món trong 36 tháng. Kẹt bình cảnh 38 và 33. Người buôn không đi theo hàng.
