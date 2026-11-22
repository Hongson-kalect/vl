# Số liệu cần test + việc kỹ thuật (2026-11-19)

Nguyên tắc (theo người chơi): **mọi con số trong tài liệu gốc chỉ để tham khảo**, chốt sau khi chơi thử cảm giác phát triển và áp lực. Bảng dưới liệt kê *nhóm số liệu*, giá trị tham khảo, rủi ro, và cách thử. Dữ liệu sạch (`du_lieu/*.json`) đều gắn cờ `so_lieu_tham_khao`.

## A. Nhóm số liệu
| Nhóm | Giá trị tham khảo (gốc) | Nghi vấn / rủi ro | Cách thử |
|---|---|---|---|
| Hệ số cơ bản theo nấc | 1x, 3x, 6x, 12x, 20x, 35x, 60x, 100x, 160x, 260x, 420x, 700x, 1.200x, 2.000x, 3.500x, 7.000x, 15.000x, 35.000x, 100.000x | Tăng ~1,6–1,75 lần mỗi nấc (giữa), nhảy 2–2,9 lần ở đầu và cuối | Vẽ đường cong; chạy trận mô phỏng 1v1 mỗi cặp nấc kề nhau |
| "Tỷ lệ chấp" | nấc kề: 1 chấp 3–5 (giữa), 5–8 (đầu), "cả một triều đại" (nấc 18) | So với hệ số: nếu sức mạnh nhóm theo luật bình phương (N chấp ≈ tỷ số²) thì 1,67–1,75² ≈ 2,8–3,1; bảng ghi 4–5 ở nấc 7, 8, 10, 11, 12, 14 → lệch 1,3–1,8 lần (ước tính thô của mình, chưa mô phỏng) | Mô phỏng nhóm N đấu 1 để xem N thật sự bằng bao nhiêu |
| Lực thực chiến sơ nhập / viên mãn | 10→25 (nấc 1) … tới hàng triệu | Phải khớp HP, sát thương, phòng thủ của engine | Quy đổi sang HP/ATK/DEF rồi so với engine hiện tại |
| Chi phí mô phỏng tương lai | 50 Bạc (cấp 1) → 5.000 Bạc (cấp 6 diệt môn); mô phỏng chiến lược 3.000–90.000 | Vốn đầu chỉ 150 Bạc: chưa có đường cong thu nhập nối hai đầu | Đo thu nhập/ngày theo nghề ở từng nấc; đặt chi phí = % thu nhập tháng |
| Thù hận 6 cấp | ngưỡng 1–100 / 101–300 / 301–600 / 601–1.000 / 1.001–2.000 / 2.001+ | Cộng điểm từ hành vi nào, bao nhiêu mỗi lần? chưa có | Bảng điểm hành vi → thù hận; thử một ván xem leo bao lâu |
| Tập kích khi di chuyển / nghỉ | 5%, 15%, 35%, 60%, 85%, 100%; tái phục kích 48h → 6h | Cấp 5–6: không thể thuê trọ + tập kích dồn dập; dễ thành vòng xoáy chết | Tuỳ chọn độ khó nhân hệ số; chạy 100 ván không giao diện đo tỉ lệ chết |
| Thuế, giá dịch vụ nút bản đồ | thuế 5–8%, giá hàng 1.500–90.000 Bạc (hung thú) | Chưa đối chiếu giá sinh hoạt | Bảng giá hàng hoá cơ bản trước, rồi suy ra |
| Quân số, cảnh giới thủ lĩnh thế lực | C4 20–60 người nấc 5–7; C3 100–1.200 nấc 9–15; C2 3.000–18.000 nấc 14–18 | Thủ lĩnh nhóm FAC cao hơn thế gia cùng quy mô (xem `02a`) | Đặt trần nấc theo tầng rồi rà lại từng thế lực |
| Thời gian đột phá, thọ mệnh, tốc độ tu | (gốc không có) | Cần để chỉnh "game dài" cho cảm giác phát triển | Đo trên bản thử: mỗi nấc bao nhiêu ngày game tốn |
| Cơ chế mở khoá theo đại cảnh giới | Thanh trạng thái, ô tâm pháp (1 chính + 2 phụ từ Thông Mạch), ô võ học tự sáng tạo (Tông Sư)… | Phụ thuộc quyết định có làm hệ trang bị/slot không | Chốt phạm vi tính năng trước khi cân số |

## B. Hồ sơ độ khó (đề xuất, để tinh chỉnh)
Tuỳ chọn độ khó (ngoài xuất thân) chỉ nên là **bảng nhân hệ số**, không phải nội dung khác: tần suất tập kích, sức mạnh đội truy sát, chi phí mô phỏng, tốc độ tích thù hận, mức mất khi chết (mất cảnh giới / mất đồ / chết thật), độ trễ tin tức, mức báo trước. Giữ nguyên tắc: *cái chết có lý do đọc được*.

## C. Việc kỹ thuật phát sinh
1. **Đổi hệ cảnh giới trong `engine.js`:** từ 14 phẩm × 3 kỳ (`rk`, `sub`) sang 19 nấc. Gợi ý: một biến `nac` (1–19) + tiến độ trong nấc (0–1); bảng ánh xạ MVP→mới; sửa mọi chỗ dùng `W.realms`, `SUBN`, `cap`, thang giá đan dược, độ khó NPC.
2. **Chuyển 4 xlsx + dữ liệu sạch vào game:** thế lực (94), quốc gia (7), hung thú (18) làm file dữ liệu; thêm kiểm tra tự động (khoá ngoại, đồ thị liên thông, trần nấc theo tầng).
3. **Bản đồ:** phân bố 39 nút sau khi duyệt thế lực; sửa Bách Việt cô lập, kết nối hai chiều, toạ độ + khoảng cách (km) cho thời gian đi đường.
4. **Trang phục / chủng tộc:** trục `culture` (6 cộng đồng) + chi tiết chủng tộc (tai, sừng, vây) vẽ sau; yêu thú dạng thú vẽ riêng.
5. **Quan hệ NPC giới hạn K** và quan hệ thế lực theo luật mặc định + ngoại lệ (xem `02a`).
