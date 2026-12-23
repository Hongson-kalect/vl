# 174 — Đặc tả bản đồ bên trong bí cảnh (2026-12-22)

> **Trạng thái: bản nháp, chờ người làm game chọn §6. Chưa code.** Mọi số **tạm**.
> Người dùng 2026-12-22: «Bản đồ phần bí cảnh thì bạn có tính toán như thế nào? nó vẫn là 1 nút ngoài bản đồ lớn, khi vào trong thì là sanbox như cách nút khác? các bí cảnh sẽ có 1 bản đồ ẩn, người chơi có thể chọn rẽ trái, phải, đi thẳng … khi đến sông hồ gì đó thì các hành động như men theo bờ sông, nhảy xuống vực … hay là 1 bản đồ khác?»
> Đã tra: `70` §4.3, §11.5 (chốt: số suất cứng, 3 ngày chờ, khiêu chiến đoạt suất, **thế giới bên trong dùng lại cấu trúc khu → địa điểm → hành động**), §11.8 (bí cảnh có thể chết; lựa chọn quan trọng người chơi tự chọn), `bi_canh.js` (BC-01 đã code: 3 tầng vùng ngoài / vùng sâu / di tích, vật độc nhất, kẹt khi đóng cửa), `158` §3.2 (sống 10–20 ngày), `165` (hành động theo cờ), `173` (bản đồ lớn theo ô).

## 1. Đề xuất ngắn
**Ngoài:** bí cảnh vẫn là một khu trên bản đồ lớn, cửa nằm ở một ô (`173`). **Trong:** không dùng lưới ô như bản đồ lớn, cũng không làm một bản đồ vẽ riêng, mà là **mạng phòng ẩn**: mỗi chỗ là một phòng, giữa các phòng là **lối đi**, và lối đi chính là hành động địa hình («men bờ sông ngầm», «nhảy xuống vực», «leo vách», «lẻn qua ổ thú»). Người chơi chỉ thấy các lối ra từ phòng đang đứng; đi rồi mới lộ thêm.

**Vì sao:** đúng ý chọn rẽ trái, phải, đi thẳng; khớp chốt `70` (khu → địa điểm → hành động); viết nội dung theo khuôn dễ hơn vẽ bản đồ; dễ bấm trên điện thoại; NPC đi được cùng mạng đó.

## 2. Mạng phòng
- **Tầng → phòng → hành động:** 3 tầng như BC-01 (vùng ngoài, vùng sâu, di tích), mỗi tầng 4–7 phòng (tạm, cả bí cảnh 12–20 phòng). Vật độc nhất ở phòng sâu nhất.
- **Sinh từ khuôn theo sinh thái** (hang, núi, rừng, đầm, băng, di tích, như `60`), tất định theo hạt: cùng một bí cảnh thì ai vào cũng cùng mạng.
- **Phòng** có: địa hình, thứ ở đó (thú, dược, mỏ, cơ quan, xác người vào trước, manh mối), hành động tại chỗ (hái, đánh, nghỉ, tu luyện nếu linh khí đậm).
- **Lối đi** có: điều kiện (nấc, kỹ năng như khinh công, bơi, trận pháp, vật như đuốc, dây), thời gian, nguy, theo cú pháp điều kiện của `165`. Ví dụ:

| Lối | Tới | Giá |
|---|---|---|
| Men bờ sông ngầm | phòng kế cùng tầng | chậm, an toàn |
| Bơi qua dòng nước | phòng bên kia | nhanh; thể lực thấp thì có thể mất đồ, bị thương |
| Nhảy xuống vực | thẳng xuống tầng dưới | rất nhanh; thương nặng nếu không có khinh công |
| Leo vách | phòng trên cao, có khi có của ẩn | cần thể lực, rơi thì thương |
| Qua hang tối | lối tắt | cần đuốc; không có thì gặp chuyện nhiều hơn |
| Phá trận pháp / cơ quan | phòng khoá | cần hiểu trận, sai thì dính bẫy |
| Lẻn qua ổ thú | đi tiếp không phải đánh | thất bại thì thành trận |

- **Lối ẩn:** một số lối chỉ hiện khi có manh mối (bia khắc, xác người trước, tin mua ngoài), như hành động ẩn của `165` §3.1b.

## 3. Đi trong bí cảnh
- Thời gian trong bí cảnh tính theo **giờ**, cửa đóng sau 10–20 ngày (BC-01). Đi chậm an toàn thì có thể không kịp tới di tích; đi tắt thì nguy.
- **Sương mù theo phòng:** phòng đã tới nhớ rõ; phòng nghe kể chỉ biết đại khái; còn lại chưa biết. Bản đồ phòng hiện như sơ đồ vẽ tay dần ra khi đi.
- **NPC cùng luật:** NPC có suất cũng đi mạng phòng ở lớp số, mỗi ngày chọn lối qua `CN` (lợi: tới gần vật, của trong phòng; hại: nguy so với sức). Người chơi gặp NPC khi cùng phòng: nói chuyện, liên thủ, tranh, đánh. Lối «nhảy vực» NPC liều cũng dùng.
- Lựa chọn quan trọng thì dừng hỏi người chơi (`55` §3, `70` §11.8). Kẹt khi cửa đóng giữ luật cũ của BC-01.

## 4. Nối với cái đã có
- `bi_canh.js`: 3 tầng hiện nay thành 3 tầng của mạng phòng; vật độc nhất, suất, kẹt giữ nguyên.
- BC-02 di tích (`158`): cùng khuôn, nhỏ hơn (1–2 tầng).
- Nơi kín trong nút có thể dùng cùng khuôn mạng phòng nhỏ về sau (mật thất, địa đạo), không bắt buộc.

## 5. Chia đợt, cỡ
| Đợt | Nội dung | Cỡ (ngày PC) |
|---|---|---|
| BK1 | Khuôn mạng phòng, sinh theo hạt, đi phòng, lối có điều kiện; thay 3 tầng của BC-01 | 5 |
| BK2 | NPC đi mạng phòng qua `CN`, gặp nhau trong phòng | 3 |
| BK3 | Sơ đồ phòng hiện dần, lối ẩn theo manh mối, 4–5 khuôn sinh thái | 3 |
| **Cộng** | | **≈ 11** |

Theo `171`: đề xuất **Có 2** (BC-01 đã chạy được với 3 tầng; mạng phòng làm bí cảnh hay hơn rõ rệt).

## 6. Chờ người làm game chọn
1. **Kiểu bên trong:** (a) **đề xuất:** mạng phòng ẩn với lối là hành động địa hình; (b) lưới ô như bản đồ lớn nhưng nhỏ hơn (sát cảm giác đi thật, tốn công vẽ và khó bấm hơn); (c) một bản đồ vẽ riêng cho từng bí cảnh (đẹp nhất, tốn nhất, không sinh tự động được).
2. **Lộ bản đồ:** (a) **đề xuất:** ẩn, đi tới mới lộ, mua được tin một phần; (b) thấy hết từ đầu.
3. **Cỡ:** đề xuất 12–20 phòng một bí cảnh, 3 tầng.
