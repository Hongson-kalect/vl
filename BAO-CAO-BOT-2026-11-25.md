# Bot chơi thử demo Đại Dực — 2026-11-25

## Cách chạy
- Một ván: `http://localhost:8810/?bot=SEED&kieu=khon&ngay=120&buoc=5000` (preview `demo`). Kết quả: `window.BOT_KQ`, console `BOT_KQ`, localStorage `bot_kq_<seed>_<kieu>`.
- Nhiều ván song song: `http://localhost:8810/bot_chay.html?seed=1-8&kieu=khon,ngau&ngay=120&ss=4` → bảng tổng + JSON lỗi.
- `kieu=khon`: ưu tiên đi tiếp sự kiện, nghỉ/chữa khi máu < 40 %, hay đi đường; `kieu=ngau`: bấm ngẫu nhiên mọi nút. `dp=1` cho bấm "Đột phá thử".
- Bot chỉ bấm nút **nhìn thấy và không bị che** (elementFromPoint), như người chơi. Save của bot dùng khoá riêng, không đè save thật.
- Code: `demo/bot.js`, `demo/bot_chay.html`; `index.html` chỉ nạp bot khi có `?bot=`.

## Đã chạy
32 ván: 20 ván bot khôn × 120 ngày, 12 ván bấm ngẫu nhiên. Tổng khoảng 60 000 lần bấm.

## Lỗi kỹ thuật: không thấy
Không có lỗi JS hay promise, không có chữ NaN/undefined trên màn hình, không có ảnh 404, không có chỉ số NaN hay bạc âm, ngày không bị lùi. Lưu và tải giữa ván chạy ổn.
→ **Demo chơi được liên tục 120 ngày, không crash.**

## Vấn đề độ khó (của bản demo, KHÔNG phải của thiết kế)
> Ghi chú sau khi người dùng nhắc: thiết kế đã có công pháp, vượt cấp, đột phá từng nấc (tin qua nghe ngóng/sổ thiên cơ), mua dược liệu, học võ, mô phỏng tốn bạc — xem the_gioi/25, 34, 36. Các điểm dưới đây là **phần thiết kế đó chưa nối vào demo**: demo chỉ có mua Thuốc cầm máu, "Nghe giảng" +0,3 % một chỉ số (trần 5 %), mô phỏng miễn phí, chưa có đột phá thật và công pháp chưa vào trận (data.js có dữ liệu công pháp nhưng demo.js không dùng).

1. **Không có tiến triển thật.** Nấc chỉ tăng bằng nút demo "Đột phá thử". Cả 20 ván đều kết thúc ở nấc 3.
   - Các phần thưởng `tu_chat`, `hao_cam`, `hoc_cong_thuc`, `hoc_than_cong`, `thu_cuoi`, `nhan_tru_vat`, `de_nghi_chuc_vu`, `cong_diem_then` chỉ ghi nhật ký, không đổi trạng thái (`demo.js` hàm `ap`).
2. **Chiến đấu là "vách đá"** (tự động, người chơi không quyết gì). Mô phỏng công thức `battle()`, tỉ lệ thắng khi đủ máu:

   | Ta nấc n vs địch | không suy giảm | ×0,9 (1 vết thương) | ×0,81 (2 vết / ẩn thân) |
   |---|---|---|---|
   | cùng nấc | 100 % | ~95 % | ~12 % |
   | địch +1 nấc | 0 % (n=3) · 39 % (n=6) · 91 % (n=10) | 0–8 % | 0 % |
   | địch +2 nấc | 0–6 % | 0 % | 0 % |

   - Bot thực tế: 43 trận, thắng 37 %. Thắng 0/7 trận "vừa", vì ở nấc 3 kẻ địch "vừa" là nấc 4.
   - **Vòng xoáy thua:** thua → máu còn 20 % + bị thương 7 ngày (×0,9) → trận sau gần như chắc thua.
   - "Mặc đồ ẩn thân (−20 %)" tương đương thua chắc mọi trận cùng nấc.
3. **Kinh tế đứng yên.** Bắt đầu với 60 bạc, cuối ván trung bình ~65 bạc (từ 0 đến 150).
   - Thu nhập chính: việc vặt (+440 cộng dồn 8 ván) và một vài sự kiện.
   - Chi tiêu chính: chữa thương ở y quán (−460), xưởng, thuê lò.
   - Không có gì đáng mua để mạnh lên, nên bạc không có mục đích.
4. **Nhịp sự kiện.** Trung bình ~32 sự kiện mỗi 120 ngày (1 sự kiện / 4 ngày), 50 sự kiện khác nhau trên tất cả các ván.
   - Hay lặp lại: "Lửa trại", "Thương nhân lạc đường", "Tiều phu hỏi đường".
   - Thử vận may thắng ~75 %.
   - Sự kiện nộp vật (vd. "Lò Rèn Mạc thiếu quặng") dễ kẹt: không biết kiếm vật ở đâu, chỉ còn cách bỏ.
5. **Giao diện.**
   - Chấm nút kề trên bản đồ chỉ r=3 (~8 px): khó bấm trên điện thoại.
   - Phần bấm được của nút bản đồ lệch khỏi tâm hộp (do ghim/nhãn).
   - Nút "Đi tới đây" vẫn bấm được khi đang có sự kiện, chỉ ghi một dòng nhật ký nhỏ. Nên khoá nút hoặc nhắc rõ.
   - Bot bấm ngẫu nhiên đi rất chậm: mỗi lần bấm có hàng chục nút tab/menu/hồ sơ để chọn, ít nút "chơi" thật. Gợi ý: màn chính cần ít nút phụ hơn.

## Gợi ý (chưa sửa: đây là cơ chế, cần bàn)
- Có đường lên nấc tự nhiên: tu luyện tốn ngày/tài nguyên, cơ duyên cho điểm tu vi; `tu_chat` cần có tác dụng thật.
- Chiến đấu: làm dốc mềm hơn. Ví dụ chênh 1 nấc ≈ 25–35 % thắng chứ không phải 0 %. Cho người chơi chọn trước trận (đánh / né / dùng thuốc / chạy).
- Thua không nên đẩy vào vòng xoáy: hoặc giảm máu ít hơn, hoặc gợi ý rút lui trước trận (đã có cảnh báo nguy hiểm ở vùng yêu thú; nên có cho cả sự kiện).
- Kinh tế: chỗ tiêu bạc có nghĩa (đồ, thuốc tốt, bí kíp). Khi đó y quán là lựa chọn, không phải khoản chi bắt buộc.
