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
- Giá: hệ số riêng `da_thu` / `da_thu_quy` (số hiện tại ở §4). Bảng nhiệm vụ không đòi các món này.

### Đo (người chơi mới, 12 tháng chỉ săn ở một vùng; theo giá trước §4)
| Vùng | Tay không: trận / thắng / tháng bị thương / bạc bán | Có Thái Tổ Trường Quyền |
|---|---|---|
| Gò Nhạn Đài | 6 / 6 / 2 / 300 | 10 / 10 / 0 / 680 |
| Đầm Hạnh Lộ | 10 / 10 / 3 / 500 | 10 / 10 / 0 / 740 |
| Rừng Giang Cốc | 11 / 11 / 0 / 560 | 13 / 13 / 0 / 840 |
| Bãi Lau Nguyệt Lý | 9 / 9 / 3 / 440 | 10 / 10 / 0 / 920 |

- Khí huyết chặn nhịp săn: khoảng 1 trận / tháng → 25–77 bạc / tháng (ăn ở 18, việc vặt 40).
- Gấu rừng sâu: nấc 2–4 có quyền thắng 0 %, nấc 5 khoảng 27 %.

### Còn mở
- Săn chưa là điều kiện đột phá; nguyên liệu mới chưa vào công thức chế tác.
- Bot ngẫu nhiên không bấm tới hành động săn; đã kiểm bằng đo riêng + bấm trong trình duyệt.

## 4. Võ kĩ và giá đầu game (2026-12-04)

### Học võ kĩ (đã kiểm, không sửa)
- Cả 4 làng: «Xin bí kíp nhập môn (trưởng thôn)», 4 cuốn nửa giá = **25 bạc**; Nhạn Đài và Hạnh Lộ thêm võ đường (50 bạc). Người chơi khởi đầu 60 bạc.
- Mua xong phải lĩnh hội 46 điểm (1–2 giờ tĩnh toạ ở nhà / nơi tu).
- Do chỉ số gốc, người chơi mới chỉ học được 1–3 trong 4 cuốn của làng.
- Có một võ kĩ nhập môn: Sói Đầu Đàn từ 5 % thắng (tay không) lên 100 %, khí huyết còn 27–45 %.

### Giá (người dùng chọn hướng «hạ việc vặt + nâng yêu thú»; số tạm, chỉ `?dd=1`)
Code `demo/dd/gia.js`, cấu hình `DD.CF.viecHe / heYeuThu / giaDaThu`. Bảng giá gốc `gia_tam` không đổi.

| Mục | Trước | Sau |
|---|---|---|
| Việc vặt (lượt đầu trong tháng) | 40 bạc | 20 bạc |
| Nguyên liệu yêu thú bán, dải 1 / 2 / 3 | 3 / 13 / 63 | 25 / 63 / 156 (giá mua nhân cùng hệ số) |
| Dã thú: món thường / Mật Sói Đầu Đàn | 20 / 80 | 12 / 48 |
| Thiết Bì Hắc Hùng rớt | 1 món | đủ 4 bộ phận (≈ 100 bạc) |

Đo trung bình một lượt (120 lần): việc vặt 20; hái thuốc ở 4 làng 9–13; nhặt khoáng 8; săn thắng có Thái Tổ Trường Quyền — Sói Xám 30, Lợn Lòi 41, Sói Đầu Đàn 97 (nấc 2), Gấu 100 (nấc 5, thắng 68 %).

### Còn mở
- Hái thuốc vẫn chỉ bằng khoảng nửa việc vặt (dược liệu, khoáng dải thấp giữ giá cũ 1–4 bạc một món).
- Treo thưởng gom nguyên liệu yêu thú tính theo giá vật nên tăng theo cùng hệ số.
- Chưa đo lại cả ván dài (tiền có thiếu hay dư sau 12 tháng).

## 5. Hợp lý hoá địa điểm (người dùng chốt 2026-12-04)
- Làng không có địa điểm lớn. Triều đình chỉ có một, ở kinh thành, không chia phân đà.
- Code `demo/dd/dai_duc.js` (`CF.motCho / khongQuan / lang`), chỉ `?dd=1`.
- Làng giữ: quán trọ, nhà trưởng thôn, chợ làng, y quán, tiệm rèn, miếu, bãi, ruộng, nhà dân, võ đường làng, thế lực của chính làng. Bỏ: văn phòng thế lực lớn, nha môn, trang viện, hang ổ, Bộ Đầu.
- Thanh Lý Xóm: văn phòng Thôi Thị đang đứng thay y quán → trả thành «Y quán» thường.
- `Triều Đình Đại Dực` chỉ còn ở Dực Kinh (Nội Các). Huyền Ảnh Vệ giữ ở thành và trấn, bỏ ở làng, hắc thị, trại cướp, cấm địa (người dùng xác nhận 2026-12-04: thế lực riêng vẫn được ở thành và trấn).
- Đại sảnh Bộ Đầu + 3 nơi kèm theo dời từ Nguyệt Lý sang Lạc Nhạn Trấn (sự kiện còn dùng). Sự kiện của thế lực bị bỏ chuyển tới nơi thế lực đó còn đứng.
- NPC làng: 2 người thuộc thế lực làng, còn lại dân thường (`lang.nguoiTL`, tạm).
- Gỡ 38 địa điểm; kiểm: 219 sự kiện đều còn nút và địa điểm yêu cầu; bot dd (60 và 90 ngày) + bản thường (30 ngày) không lỗi JS.

## 6. Hiển thị bản đồ lớn (2026-12-04, `demo/ui/ban_do_moi.js`)
- Bản ít nút (≤ 60): nút đã biết vẽ ở mọi mức zoom; đường chỉ vẽ khi hai đầu đều hiện (áp cả bản thường).
- Tên nơi thử 4 vị trí (phải, trái, dưới, trên) trước khi ẩn.
- ⌂ vừa khít các nơi đã biết.
- Vùng yêu thú tô theo bậc (0 lục, 1 vàng, 2 cam, 3+ đỏ sẫm), tên kèm «nấc N+» khi zoom gần; bảng nơi đến ghi vừa sức / hơi quá sức (thiếu ≤ 2 nấc) / rất nguy hiểm.
- Chú giải góc dưới trái, bấm để gập (màn hẹp gập sẵn).
- Chưa làm: cảnh báo chuyến đi dài hơn tinh lực còn lại.

## 4b. Công thức đồ dã thú (2026-12-04, người dùng chọn nhóm A; số tạm, `DD.CF.ctDaThu` / `vatDaThu`)
Tư chất nghề tối thiểu 5 (ai cũng vào nghề được), dải 1, chính x3 + phụ x2. Chỉ `?dd=1`.

| Công thức | Nguyên liệu | Ra | Tác dụng |
|---|---|---|---|
| Nanh Sói Tiêu (rèn) | Nanh Sói Xám + Đá Mài | 5 | ám khí như Thiết Phi Tiêu; tiệm không bán sẵn |
| Cao Thịt Rừng (đan) | Thịt Thú Rừng + Ngải Cứu | 3 | hỗ trợ đột phá nấc 2–4, +7,5% (thuốc thường +15%; thêm trường `he` cho vật hỗ trợ); không bán sẵn |
| Mật Sói Hoàn (đan) | Mật Sói Đầu Đàn + Đương Quy | 8 | đan hồi HP 18% (Tiểu Hồi Huyết Đan 12%) |

Còn mở:
- Làng không có lò đan; trấn chỉ bán công thức / cho thuê lò từ nấc 3, nên hai món đan chỉ làm được từ nấc 3. Lò rèn có ở Hạnh Lộ Trang, Thanh Lý Xóm.
- Bán thành phẩm lỗ so với bán nguyên liệu thô (như công thức dải 1 sẵn có): chế để dùng.
- Đã gộp (người dùng chọn 2026-12-04): Lợn Lòi rơi đúng IT-030 «Thịt thú rừng»; ăn sống hỗ trợ đột phá nấc 3 +4,5% (`DD.CF.thitHe` 0,3, yếu hơn cao +7,5%). Dược quán vẫn bán món này theo thiết kế (40 bạc ở nấc 2; bán lại 12). Ván lưu cũ còn tên «Thịt Thú Rừng» thì món đó không dùng được nữa.
- Da Thú Rừng vẫn chỉ để bán.
