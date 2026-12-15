# Phân tích hướng combat đấu tay (sub-agent, 2026-12-15)
Chỉ đọc code + số đo cũ ở 122, **không đo lại bằng bot** (máy chủ xem trước không chạy với agent). Chỗ suy luận ghi «GĐ» = giả định chưa kiểm.

**Khuyên dùng gói B — bật lùi + Thế đụng + vàng có đối trọng.** Giữ bật lùi (đã cho cảnh ra vào), chỉ vá ba lỗ.

## Chỗ hở
1. Đụng đòn trắng tốn 0 → spam an toàn; 35 đòn trắng mới đủ giết, nên trận dài 50–60 s.
2. Còn đang đánh mà đòn thường tới cũng bật → ra đòn đúng nhịp không được thưởng.
3. Vàng không ngắt được, nhưng bộ chiêu mặc định của người chơi (khí·lốc·liên) toàn xanh: chỉ địch có vàng.
4. Thế gần vô nghĩa với đánh thường (hồi 12/s, trắng 10/lần). Giáp chiêu 40 máu = 4 đòn trắng.
5. Hai chiêu xanh đụng nhau: không ai mất Thế, người tung trước thiệt (đã tốn nội lực + hồi chiêu).
6. Địch `dap` .6 đánh trả theo hướng đụng → lùi tới lùi lui (GĐ).

## Ba gói (điểm 1–5)
| | A cổ điển (giao thủ) | **B bật lùi + Thế** | C thế đỡ, chạm trước thắng |
|---|---|---|---|
| Ra vào giao tranh | 2 | 4 | 4 |
| Chiêu có sức nặng | 3 | 4 | 3 |
| Spam không thắng | 4 | 4 | 5 |
| Tránh vòng lặp | 3 | 4 | 4 |
| Đọc tình huống được thưởng | 2 | 3 | 5 |
| Chi phí | thấp | thấp | cao, chưa kiểm |

## Thay đổi nhỏ nhất cho B (tất cả «tạm»)
1. Đụng trắng: mỗi bên mất ~4 Thế.
2. Đụng chiêu xanh: mỗi bên mất ~20 Thế (`giao.theLuiChieu`), máu 0.
3. Bộ chiêu mặc định của người chơi có một đòn vàng (khí·lốc·bổ).
4. AI `dap`: thường .6→.45, khó .7→.55; đo lại.
5. Chưa đụng máu 350.

## Vòng 2 — có số đo hai hướng (2026-12-15)
Đo: giao thủ vs bật lùi, 50 trận/ô (chỉ đánh · lùi đỡ · đỡ né + chiêu), thắng/thời gian:
- Giao thủ: thường 0/29s · 18/52s · 84/31s; khó 0/21s · 8/48s · 58/35s; rất khó 0/17s · 4/40s · 36/36s.
- Bật lùi: thường 0/34s · 0/113s · 82/48s; khó 0/33s · 0/116s · 66/57s; rất khó 0/27s · 0/114s · 52/71s.
Ăn đòn đầu rồi bấm đánh (20 lần/ô, 3 s): thường giao thủ mất 44,6 (max 133) · bật lùi 44,8 (max 81); rất khó giao thủ 90,5 (max 164) · bật lùi 74,3 (max 156). Khựng liên tục dài nhất .2–.7 s. Đuôi 156–164 là địch nối chiêu `boi`, hai hướng như nhau → nỗi lo «ăn đòn đầu bị cả loạt» không do hướng.

**Kết luận sub-agent: đòn trắng quay lại GIAO THỦ (`luiTrang` 0); bật lùi chỉ giữ cho chiêu xanh (chưa đo riêng).** Lý do: bật lùi làm lùi-đỡ kéo 113 s, độ dốc 3 cấp phẳng (82→66→52 so với 84→58→36), trận 48–71 s.

| Cơ chế | Quyết định |
|---|---|
| Bật lùi trắng | THAY bằng giao thủ |
| Bật lùi chiêu xanh | GIỮ (chưa đo riêng) |
| Vàng không ngắt | GIỮ + bộ mặc định phải có một vàng |
| Đỡ ×0,6 không khựng, tự đỡ sau choáng | GIỮ |
| Lướt nháy đúp, chiêu lướt tụ lực, giáp chiêu | GIỮ (lướt chưa đo vì bot không lướt) |
| Địch nối `boi` | THAY: rất khó `boi` .45→.3, `boiNghi` 3→5 (tạm) |
| Lùi đỡ | GIỮ làm phòng thủ, không để thành lối thắng |

Bổ sung tối thiểu: tự đỡ .5 s sau khi ăn chiêu xanh mà chưa cạn Thế (`giao.thuSauChieu`, tạm); (giả định, phải đo) cho né Space khi khựng ≤ .3 s.
Đề nghị đo kế: (1) luiTrang 0 + luiChieu true; (2) thêm boi .3 + thuSauChieu .5; (3) bot biết lướt.
