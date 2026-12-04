# 106 — Bản thử Đại Dực riêng (2026-12-04)

Mở: `demo/index.html?dd=1`. Code: `demo/dd/dai_duc.js` (cấu hình `DD.CF`). Biến đổi dữ liệu lúc nạp, không chép `data.js`; không có `?dd=1` thì game như cũ. Ô lưu riêng.

## Người dùng chốt
- Giảm mạnh số nút, tăng chất; tăng vùng thú / rừng núi; thử trọn ở Đại Dực trước khi nhân rộng.
- **Bỏ cấp Phàm Phu:** khởi đầu và thấp nhất là Ngoại Luyện – Luyện Bì (nấc 2); số nấc bên trong giữ 2–19; chỉ áp cho bản này.
- Trận (làm sau): **nền 3D, nhân vật 2D** (nghẽn thì đổi) để tầm đánh, ám khí, trói, làm chậm có tác dụng; **trận NPC với NPC không cần đánh thật**.

## Đã làm
| Mục | Cũ (cả thế giới) | Bản thử |
|---|---|---|
| Nút | 210 (Đại Dực 58) | 29: 2 thành, 5 trấn, 4 làng, 4 sơn môn, 1 thế gia, 3 hang ổ, 10 vùng thú (4 vùng săn đầu game, §3) |
| NPC | 750 | 129 (số mỗi nút trong `CF.giu`, tạm) |
| Sự kiện | 1.148 | 219 |

- Nút dân cư bị gộp nhập vào nút dân cư gần nhất: thế lực C*, văn phòng, địa điểm đặc thù, điểm tài nguyên đi theo; mỗi nút chỉ còn 1 thế lực địa phương.
- Sự kiện: bỏ của nước khác; chuyển sự kiện của nút bị gộp sang nút nhận (đổi tên nơi, tên thế lực trong câu chữ); sự kiện địa phương trùng mẫu tại một nút chỉ giữ 1.
- Đường: giữ km của đường ngắn nhất trên bản đồ cũ; bỏ đường thẳng nếu đi vòng dài hơn ≤ 15 %.
- NPC trước đây đã từ nấc 3 trở lên; thay đổi thấy được là người chơi khởi đầu nấc 2 (cũ: 3) và kĩ năng nấc 1 chuyển lên nấc 2.

## Còn thiếu
- 4 vùng săn đầu game (§3) mượn địa điểm, cảnh và điểm tài nguyên của VY-14; chưa có sự kiện riêng.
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

## 3. Vùng săn đầu game (2026-12-04)
Cấu hình `DD.CF.vungSan / daThu / thuSau / giaDaThu / nlMoi` (dd/dai_duc.js), hành động ở `demo/dd/san.js`. **Mọi tên và số trong mục này là tạm**; thiết kế gốc chưa có loài bậc 0.

| Vùng | Cạnh làng (km) |
|---|---|
| Rừng Giang Cốc | Thanh Lý Xóm 60 |
| Bãi Lau Nguyệt Lý | Nguyệt Lý Thôn 60 |
| Đầm Hạnh Lộ | Hạnh Lộ Trang 60 |
| Gò Nhạn Đài | Nhạn Đài Thôn 60 |

| Con mồi | Nấc | Gặp ở | Sức (`daThu`) | Rớt |
|---|---|---|---|---|
| Sói Xám Rừng | 2 | vùng ngoài, điểm thu thập | 0,88 | Nanh Sói Xám, Da Thú Rừng (50 %) |
| Lợn Lòi | 2 | vùng ngoài, hang sói | 0,98 | Da Thú Rừng 2–3, Thịt Thú Rừng |
| Sói Đầu Đàn | 3 | hang sói | 0,92 | Nanh 2–3, Da, Mật Sói Đầu Đàn |
| Thiết Bì Hắc Hùng (bậc 1) | 4 | rừng sâu | như thú bậc 1 | nguyên liệu yêu thú bậc 1 |

- Dã thú bậc 0: chỉ số nhân hệ số trên, không có kĩ năng nguyên tố (`taDich`, `opt.daThu`).
- Hành động «Săn <con mồi>» (tinh lực như 4 giờ): chắc chắn giao chiến, cần khí huyết ≥ 50 %. «Hái thuốc / săn thú» trong vùng cũng gặp thú theo nơi đứng.
- Giá: hệ số riêng `da_thu` 1,2 và `da_thu_quy` 4,8 → bán 20 bạc (mật 80). Bảng nhiệm vụ không đòi các món này.

### Đo (người chơi mới, 12 tháng chỉ săn ở một vùng)
| Vùng | Tay không: trận / thắng / tháng bị thương / bạc bán | Có Thái Tổ Trường Quyền |
|---|---|---|
| Gò Nhạn Đài | 6 / 6 / 2 / 300 | 10 / 10 / 0 / 680 |
| Đầm Hạnh Lộ | 10 / 10 / 3 / 500 | 10 / 10 / 0 / 740 |
| Rừng Giang Cốc | 11 / 11 / 0 / 560 | 13 / 13 / 0 / 840 |
| Bãi Lau Nguyệt Lý | 9 / 9 / 3 / 440 | 10 / 10 / 0 / 920 |

- Khí huyết chặn nhịp săn: khoảng 1 trận / tháng → 25–77 bạc / tháng (ăn ở 18, việc vặt 40).
- Gấu rừng sâu: nấc 2–4 có quyền thắng 0 %, nấc 5 khoảng 27 %.

### Còn mở
- Nguyên liệu của kinh tế sẵn có bán chỉ 1–3 bạc (thang 1/30), thấp hơn nhiều việc vặt; chưa sửa chung.
- Chưa kiểm làng nào học được võ kĩ và giá bao nhiêu (Thanh Lý, Nguyệt Lý không thấy võ đường).
- Săn chưa là điều kiện đột phá; nguyên liệu mới chưa vào công thức chế tác.
- Bot ngẫu nhiên không bấm tới hành động săn; đã kiểm bằng đo riêng + bấm trong trình duyệt.
