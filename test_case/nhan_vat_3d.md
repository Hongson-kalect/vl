# Nhân vật 3D: thân, tóc, áo (chưa vào game)

**Cách chạy:** preview `tran3d` (8813), mở `goc.html`; dưới màn có nút động tác, Áo, Tóc, Cỡ trong trận, Chậm 1/4.

| Làm gì | Mong đợi | Đã kiểm |
|---|---|---|
| Bấm Đứng, Thủ thế, Đi, Chạy, Đá cao, Xuống tấn | da không lòi qua áo, vạt áo theo đùi | ✅ soi từng khung, nam và nữ, gần và cỡ trong trận |
| Đi, Chạy | chân trụ đứng yên trên nền | ✅ lệch ≤ 3% |
| Tóc: đổi kiểu | đổi hai kiểu, động tác không ngắt | ✅ đứng, thủ thế, chạy · ⬜ đá, xuống tấn với kiểu búi gọn |
| Bật tắt Áo | thân hiện đủ, mặc lại không hở | ◐ |
| Mở trên điện thoại | mượt | ⬜ |

**Bản Tripo nguyên màu (mặc định khi mở `goc.html`):**

| Làm gì | Mong đợi | Đã kiểm |
|---|---|---|
| Sáu động tác, nam và nữ | màu như Tripo, không áo tóc thêm | ✅ |
| Đá cao | co gối, bật cẳng, thu gối rồi mới hạ; tay giữ thế | ✅ ảnh chín thời điểm, hai góc (nam) |
| Xuống tấn | chân bật mở, không trượt; nắm tay thu hông, đấm thẳng trước mặt | ✅ ảnh, nam và nữ |
| Nắm tay | không rách lưới, ngón gập vào lòng | ✅ tay trái nam, nữ; ◐ nắm chưa thật kín khi soi gần |
| Bấm các nút «(thật)» | thân thẳng, chân không trượt, đòn hướng ra trước | ✅ ảnh; ◐ mỗi động tác mới soi kỹ ở một trong hai người |
| Kiếm 1, Kiếm 2 | tay phải nắm đúng chuôi, kiếm theo tay | ✅ soi gần bốn góc, nam và nữ |
| Bổ kiếm, Hất chéo, Quét trả | co lại lấy đà, bước vào, kiếm đi một mạch rồi về thế thủ; vệt kiếm chỉ hiện lúc đánh | ✅ ảnh tám thời điểm, nam và nữ; mũi kiếm đỉnh 27–37 m/s ở 0,31–0,38 s; chân trên đất xê dịch 5–12 cm mỗi vòng (gồm xoay mũi chân) |
| Xoay quanh nữ | hai tay đồng màu da, không còn đường đen | ✅ sáu góc mỗi tay |

**Bộ hướng C (nam, `?kieu=c`, đã ngừng):**

| Làm gì | Mong đợi | Đã kiểm |
|---|---|---|
| Sáu động tác, tóc dài | vạt mở theo chân, quần áo không hở da | ✅ ảnh gần và cỡ trong trận, hai góc |
| Tóc búi gọn | đứng, đá, xuống tấn không hở da đầu | ✅ nhìn từ sau |
| Bấm tắt Áo | bộ C chưa có thân dưới áo: chỉ còn đầu và tay | ⬜ chưa làm thân |
| `?kieu=cu` | mở lại bộ tả thực, bảng trên | ✅ thủ thế, đá cao |

**Lỗi đã biết của bộ C:** hai mẩu áo xanh nhỏ lộ ở chân cổ khi nhìn gần.

**Lỗi đã biết (bộ cũ):** lúc chân vọt lên trong cú đá, vạt trước bị đùi che một phần; nhìn thật gần thì viền cổ áo nữ hơi sờn.
**Chưa làm:** cầm kiếm, ghép vào trận.
