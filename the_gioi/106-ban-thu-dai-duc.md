# 106 — Bản thử Đại Dực riêng (2026-12-04)

Mở: `demo/index.html?dd=1`. Code: `demo/dd/dai_duc.js` (cấu hình `DD.CF`). Biến đổi dữ liệu lúc nạp, không chép `data.js`; không có `?dd=1` thì game như cũ. Ô lưu riêng.

## Người dùng chốt
- Giảm mạnh số nút, tăng chất; tăng vùng thú / rừng núi; thử trọn ở Đại Dực trước khi nhân rộng.
- **Bỏ cấp Phàm Phu:** khởi đầu và thấp nhất là Ngoại Luyện – Luyện Bì (nấc 2); số nấc bên trong giữ 2–19; chỉ áp cho bản này.
- Trận (làm sau): **nền 3D, nhân vật 2D** (nghẽn thì đổi) để tầm đánh, ám khí, trói, làm chậm có tác dụng; **trận NPC với NPC không cần đánh thật**.

## Đã làm
| Mục | Cũ (cả thế giới) | Bản thử |
|---|---|---|
| Nút | 210 (Đại Dực 58) | 28: 2 thành, 5 trấn, 4 làng, 4 sơn môn, 1 thế gia, 3 hang ổ, 9 vùng thú (3 mới) |
| NPC | 750 | 129 (số mỗi nút trong `CF.giu`, tạm) |
| Sự kiện | 1.148 | 228 |

- Nút dân cư bị gộp nhập vào nút dân cư gần nhất: thế lực C*, văn phòng, địa điểm đặc thù, điểm tài nguyên đi theo; mỗi nút chỉ còn 1 thế lực địa phương.
- Sự kiện: bỏ của nước khác; chuyển sự kiện của nút bị gộp sang nút nhận (đổi tên nơi, tên thế lực trong câu chữ); sự kiện địa phương trùng mẫu tại một nút chỉ giữ 1.
- Đường: giữ km của đường ngắn nhất trên bản đồ cũ; bỏ đường thẳng nếu đi vòng dài hơn ≤ 15 %.
- NPC trước đây đã từ nấc 3 trở lên; thay đổi thấy được là người chơi khởi đầu nấc 2 (cũ: 3) và kĩ năng nấc 1 chuyển lên nấc 2.

## Còn thiếu
- 3 vùng thú mới (Rừng Giang Cốc, Đồi Kim Uyển, Đầm Hạnh Lộ) mượn thú, địa điểm, sự kiện của vùng sẵn có.
- Vùng thú thấp nhất khuyến nghị nấc 4, người chơi khởi đầu nấc 2: chưa có vùng săn đầu game.
- Nút nhận chưa được biên tập bản sắc riêng; Dực Kinh còn 33 địa điểm.
- Chữ "Phàm Phu" vẫn nằm trong bảng cảnh giới của dữ liệu; chưa rà hết giao diện.
- Số đo cũ (kho, thương đoàn, mỏ) chưa chạy lại cho bản này.

## 2. Dực Kinh chia khu + thế lực gắn vào dịch vụ (2026-12-04, dựng thử)
Cấu hình `DD.CF.khu / gan / ngam / tenMoi` (dd/dai_duc.js), giao diện `demo/dd/khu.js`. Đổi khu không tốn tinh lực.

| Khu | Nơi trên phố |
|---|---|
| Phường thị | chợ, tửu lâu, y quán, tiệm rèn, Trân Bảo Các, tiền trang Khang Lạc |
| Quan khu | huyện nha / phủ nha, nội các, hoàng cung, phủ Đô Đốc, chiếu ngục |
| Võ phường & phủ đệ | võ quán, Công Pháp Các, đấu trường, phủ Thôi Thị, phủ Thái Tử, vương phủ |
| Ngoại thành | cổng, bãi ngoài, trận truyền tống, nghĩa địa (+ nơi ẩn khi đã dò ra) |

- Gắn vào dịch vụ (không còn cửa trên phố; vào từ nơi chủ, người của họ đứng ở nơi chủ): Thương Minh → chợ; Tiêu cục → tửu lâu; Bách Thảo Dược Hiệu → y quán; Thiên Cơ → tiệm rèn; Khang Lạc → tiền trang; Triều đình → nội các; Kim Đao Môn → võ quán.
- Ngầm (ẩn tới khi dò ra bằng «Dò hỏi nơi kín»): Thiên Ngoại Lâu, Thiên Nhĩ Các.
- Nơi chủ và nơi gắn không bắt khai báo «lần đầu»; thù hận, truy nã, ẩn thân vẫn chặn.
- Chưa làm: hành động của thế lực gắn chưa gộp vào bảng hành động của nơi chủ (phải bấm sang); các thành / trấn khác chưa chia khu; bản đồ nhỏ góc trái vẫn là kiểu cũ; số khu và cách xếp là tạm.
