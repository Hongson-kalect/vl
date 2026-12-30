# 205. Chơi thử đầu ván (2026-12-30)

Ván mới, xuất thân «Thợ rèn làng», màn 1280×720, bản đồ đầy đủ. Chơi bằng tay đoạn đầu, sau đó chạy tự động vài ván để đo tiền và hạn nợ. Chưa sửa gì trong game.

## 1. Lỗi

| # | Thấy gì | Ghi chú |
|---|---|---|
| L1 | «Rèn đồ sắt» khi không có khoáng: báo «Cần 2 khoáng liệu» nhưng vẫn mất 26 tinh lực, **vẫn được cộng chỉ số luyện thân**, và tính một lượt trong tháng | `he/sinh_hoat.js` bỏ qua kết quả `SH.ren()`; `he/chi_so.js` cộng chỉ số sau mọi lượt. Làm vài lượt hụt thì tháng đó hết lượt rèn |
| L2 | Cùng kiểu: bị từ chối vì thiếu bạc / chưa đủ tin vẫn mất tinh lực: nghe ngóng (13), ngâm thuốc (19), mua tin (3), xin gia nhập (6) | Xin gia nhập có thể coi là mất công đi hỏi; thiếu bạc thì không nên mất |
| L3 | Màn «Lò rèn của bạn»: nút xếp rải rác đè lên nhau, «Chữa thương» (mờ) hiện hai lần giữa lò | |
| L4 | Đói bốn tháng liền, game báo «có thể chết đói», khí huyết vẫn đứng nguyên | Cần kiểm luật đói |
| L5 | Nút tải ván ghi «Tiếp tục (ngày 31)» | Game tính theo tháng |
| L6 | Nút rèn ghi «cần 40 khoáng», thông báo ghi «Cần 2 khoáng liệu» | Hai đơn vị (món và lô) |
| L7 | Bảng điều khiển có lỗi `UI.ve ngan TypeError` (`ui/ngan_keo.js:91`), 68 lần | Xuất hiện lúc chạy kịch bản tự động, **chưa tái hiện được bằng tay** |

## 2. Bất hợp lý khi chơi

| # | Thấy gì | Đề xuất |
|---|---|---|
| B1 | Lò rèn **của mình** bán binh khí, bán pháp bảo, cho thuê thợ rèn, và cho mình «làm thuê: phụ rèn» | Lò của mình chỉ có: rèn, mua khoáng, bán đồ, luyện rèn |
| B2 | Lò rèn không có nút mua khoáng; phải biết mở «Mua đồ» | Đặt «Mua khoáng» ngay cạnh «Rèn» |
| B3 | Rèn lãi rất lớn: vốn 4 bạc, thu 55 bạc (mẻ hai 47). Làm thuê 30–36 bạc và cả tháng chỉ một việc. Ăn ở 9 bạc | Trả nợ được hay không tuỳ người chơi có tìm ra nút rèn. Cần chốt số |
| B4 | Không làm gì, chỉ bấm «Sang tháng»: tinh lực dư tự đổi thành tu vi, riêng tháng đầu da thịt +39,9 % | Nút tu gần như thừa. Cần chốt: giảm phần tự đổi, hoặc bỏ |
| B5 | Món nợ và hạn tháng 6 chỉ nằm trong nhật ký. «Nhà, tiền» không có | Hiện nợ + số tháng còn lại ở «Nhà, tiền» và cạnh ngày tháng |
| B6 | «Nhà, tiền» ghi «Vốn đã bỏ 36 vàng» cho thợ rèn có 60 bạc và đang nợ | Đổi nhãn hoặc bỏ với nhà thừa kế |
| B7 | «Tiền trang» nằm trong hành động của «Chợ phường», không có toà nhà | Cho một toà «Tiền trang» ở trấn |
| B8 | Thủ lĩnh gác cổng nấc 8 chào thợ rèn nghèo «Chào ngài» | Cách xưng hô theo chênh lệch thân phận |

Tra thêm sau khi người dùng hỏi:

| # | Thấy gì |
|---|---|
| B9 | Vỡ nợ rất rẻ: tiền trang chỉ lấy bạc và tiền gửi, bị bắt thì giam 1 tháng và nợ coi như trả. **Lò rèn không bao giờ mất** |
| B10 | Việc thuê «phụ rèn» mở ở cả lò của người chơi (tự trả công cho mình từ hư không), và NPC có thể nhận mất suất ở lò đó |
| B11 | Nằm không một tháng thì sáu chỉ số cũng lên theo thanh tu; ba tháng là các thanh chạm mốc 50 % (chờ thử ngưỡng) |

## 3. Giao diện

- Bấm ✕ ở nhà thì ra bản đồ thế giới; muốn vào lại làng phải bấm «Trở lại» ở bản đồ nhỏ góc phải. Ô thông tin làng không có nút «Vào làng».
- Bản đồ thế giới: một hình chữ nhật hồng nằm chéo sau làng; chữ «nút lớn» đứng trơ cạnh thanh công cụ.
- Nhà: hai mục «Tĩnh toạ» (một ở ngoài, một trong «Việc khác»).
- Nhãn «tu ×0,6», «tu ×1,3» khó hiểu với người mới. Chỗ ghi «tinh lực», chỗ ghi «tâm lực».
- Màn làng 3D: nhà đứng trên nền cát trơn, không có đường; nhãn bên trái bị cắt («ngoài · 1»).
- Nút «Thuê lô đất» nổi đè lên cả bảng chặn cổng.
- Màn «Hệ thống»: chữ dày đặc.

## 4. Chạy đúng

- Chuỗi nợ: nhắc ở tháng 2 và 4, người tiền trang tới lò, tháng 6 siết sạch bạc rồi truy nã, người tới bắt.
- Cả 14 làng đều kề một trấn có tiền trang; vào «Chợ phường → Tiền trang» thì có nút «Trả nợ».
- Bị chặn cổng ở trấn lạ: nhiều cách qua, rõ giá.
- Trò chuyện, hồ sơ NPC.

## 5. Chưa thử

Đánh trận, đột phá, xây nhà 3D, lập đội, bảng nhiệm vụ, chơi dài quá một năm, điện thoại.

**2026-12-30:** người dùng bỏ nợ lò, nên B5, B9 và phần nợ ở mục 4 không còn áp dụng cho thợ rèn.

## 6. Bước kế đề xuất

1. Sửa lỗi L1–L3, L5, L6 (việc nhỏ, không cần chốt).
2. Làm rõ đầu ván: B1, B2, B5, B7 (lò rèn đúng là lò của mình, nợ nhìn thấy được).
3. Chốt số rồi mới sửa: B3 (rèn so với làm thuê), B4 (tu khi bỏ không), L4 (đói).
4. Sau đó mới quay lại gia tộc (X2 trong đặc tả 204).

## 7. Tình trạng (2026-12-30)

- Đã sửa (ecda190d, aaa338e5): L1, L2, L3, L5, L6, L7, B1, B2, B10, nút «Thuê lô đất» ngoài cổng; B5, B9 hết vì bỏ nợ lò; B6 sửa nhãn giá trị nhà.
- Còn mở: L4 (đói không tụt khí huyết, chưa kiểm luật), B3 (rèn so với làm thuê, đo lại vì rèn đã đổi), B4 và B11 (tu khi bỏ không), B7, B8, các mục giao diện ở §3.

## 8. Đo rèn và tu (2026-12-30, thợ rèn đầu ván, chưa đổi số)

**Tiền một tháng**

| Cách kiếm | Tinh lực (tối đa 130) | Được |
|---|---|---|
| Làm thuê (một việc một tháng) | 39 | 30–35 bạc |
| Rèn một món (vốn khoảng 9–11 bạc, bán 17) | 11 | lãi khoảng 6–8 bạc |
| Rèn cả tháng (chợ khoáng chỉ đủ 1–2 món, tháng đầu 3) | 11–33 | lãi khoảng 8–25 bạc |

Ăn cơm nhà và thuế: khoảng 9–11 bạc. B3 cũ (rèn lãi 55 mỗi mẻ) không còn; giờ rèn kém làm thuê.

**Tu (thanh luyện thể, trần mỗi thanh 50 % ở bình cảnh đầu)**

| Cách | Tinh lực | Tiến |
|---|---|---|
| Không làm gì, «Sang tháng» | 130 dư tự đổi | khoảng 48 mỗi tháng (chuyên tâm 60 %) |
| Bấm «Tĩnh toạ» 10 lần | 117 | 50 (chạm trần; tính ra khoảng 56) |

Ba tháng bỏ không là ba thanh chạm 50 %. Nút tu hiện gần như không hơn gì bấm «Sang tháng».

**Đang chờ chốt:** nút «Tu luyện» riêng (người dùng nêu 2026-12-30), giá rèn / trữ lượng khoáng.

**Đã chốt và làm (2026-12-30):** nút «Tu luyện» kéo lượng tinh lực, hỏi khi sang tháng, bỏ tự tu, tu còn 1/3, tinh lực cố định 100. Giá rèn chưa chốt.
