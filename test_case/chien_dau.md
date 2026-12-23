# Test case: Chiến đấu và sự kiện

Code: `demo/he/chien.js` (CHIEN.danh, 5 Slot + Thế), `demo/demo.js` (`battle`, bảng sự kiện `renderEv` / `bindStep`) · Đặc tả: `demo/he/chien_dac_ta.md`, `the_gioi/96`, `the_gioi/105`. Viết 2026-12-22 (Duet, chạy trong Node, không giao diện).

## Cách chạy

| Kiểu | Lệnh |
|---|---|
| Chiến đấu | `node tools/test/ca.js chien ?dd=1 0 <nấc>` (bản đầy đủ: `'' 12 <nấc>`) |
| Sự kiện | `node tools/test/ca.js su_kien ?dd=1 0 <dau\|cuoi> [từ] [đến] [nấc]` |
| Cả bộ | `node tools/test/kiem_duet.js` |

Mỗi trận thử dùng hạt `R.v` trộn kiểu băm (`hat(j)`): hạt liền nhau cho số ngẫu nhiên đầu gần như bằng nhau, 30 trận sẽ như một. Nấc đặt bằng `datNac`: chỉ số gốc `S.cs` đầy ngưỡng của nấc, như người đã luyện tới đó. Chỉ đổi `S.nac` thì chỉ số vẫn ở mức nấc khởi đầu, nhân vật yếu bằng nửa (lỗi của cách thử, không phải của game).

## A. Chiến đấu

| # | Làm gì | Mong đợi | Đã kiểm |
|---|---|---|---|
| A1 | Cùng thế giới, cùng `R.v`, đánh hai lần | Hai trận giống hệt từng nhịp | ✅ Claude 2026-12-22 |
| A2 | Mỗi trận: thời gian, nhịp, khí huyết, nội công sau trận | Không NaN, không âm, ≤ 90 giây, khí huyết sau trận trong [1, tối đa] | ✅ (393 trận × nấc 3, 6, 9, 12, 2 bản đồ) |
| A3 | Tay không, địch nấc −3 … +3, độ khó vừa | Thắng giảm dần khi địch mạnh lên | ✅ |
| A4 | Cùng nấc, độ khó dễ → rất khó | Thắng giảm dần; dễ thắng 100 % | ✅ |
| A5 | Học võ kĩ + công pháp + tâm pháp tầng 1 | Vào trận đúng ô (võ kĩ = đánh thường, tâm pháp thể chất chỉ bị động); thắng nhiều hơn tay không | ✅ |
| A6 | Chiêu tự thân (tâm pháp buff, không tốn Thế) | Có ra trong trận | ✅ |
| A7 | Công pháp tốn Thế | Có ra trong trận | ◐ ít khi ra: trong 20 trận cùng nấc, tốn 27 % Thế ra ở 0/20, 26 % ở 4/20, 18 % ở 3/20, 11 % ở 19/20 (xem «Cần bàn») |
| A8 | Ngoại vật: 10 Thuốc cầm máu, ngưỡng 90 % | Dùng 1–4 lần, trừ đúng túi | ✅ |
| A9 | Thu liễm, địch yếu hơn | Thắng thì không lấy mạng | ✅ 20/20 mỗi nấc |
| A10 | Yêu thú | Chạy được, không lỗi | ✅ |
| A11 | Xem màn trận diễn lại, tốc ×1/×2/×4 | Đúng nhịp, không treo | ✅ 2026-12-23 giao diện: 1,5 giây thật chạy 1,6 / 3,0 / 6,0 giây trận; «Xem ngay» đúng. Thanh khí huyết trên cùng lộ kết quả trước khi diễn xong (để lúc làm giao diện) |

## B. Sự kiện

| # | Làm gì | Mong đợi | Đã kiểm |
|---|---|---|---|
| B1 | Chạy lần lượt 340 sự kiện (TOAN) từ cùng thế giới gốc, bấm đúng nút của bảng sự kiện, luôn chọn lựa chọn đầu | Mọi sự kiện kết thúc «xong»; không kẹt, không thiếu bước, không lỗi JS | ✅ 340/340, 2 bản đồ |
| B2 | Như B1, luôn chọn lựa chọn cuối | Như trên | ✅ 340/340 |
| B3 | Độ phủ bước | Đi qua gần hết bước | ✅ 999/1031 bản thử, 1472/1501 bản đầy đủ (phần sót là nhánh thiếu vật phẩm, thu thập) |
| B4 | Bước «Đi tới», «Chờ», «Mở khu», «Nộp vật» | Ngày trôi, khu mở, vật trừ khỏi túi | ✅ |
| B5 | Sự kiện kích hoạt tự nhiên khi chơi (đi, sang tháng) | Có sự kiện xảy ra | ✅ 2026-12-23 (`dot03`: đi đường, vào khu, sang tháng) |
| B6 | Bỏ giữa chừng, tua nhanh | Xoá quan hệ do sự kiện, giữ dấu ấn | ✅ 2026-12-23 (`dot03`: 340 sự kiện; bỏ giữa chừng gỡ cả tag; tua nhanh gặp phục kích thì đánh ngay) |

## Cần bàn (số liệu ở `so_lieu_tinh_chinh.md`)
- Công pháp tốn Thế gần như không ra: đánh thường làm Thế tụt, mà chiêu chỉ ra khi Thế còn ≥ ngưỡng 30 % sau khi trừ (tức cần ≥ 56 % với chiêu tốn 26 %). Đo 20 trận: chiêu tốn 18–27 % Thế ra ở 0–4 trận, tốn 11 % ra ở 19 trận. Người chơi có thể hạ ngưỡng ở Chuẩn bị trận; NPC và mặc định thì không.
- Chênh một nấc là gần như thua chắc (nấc −1: 100 %, cùng nấc vừa: 0–13 %).
- Nhân vật mới (chỉ số gốc 80 % ngưỡng) thua gần hết trận trong sự kiện.
