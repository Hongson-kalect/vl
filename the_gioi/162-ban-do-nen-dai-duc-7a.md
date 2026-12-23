# 162 — Bước 7a: bản đồ nền Đại Dực (đã làm, chờ duyệt ảnh, 2026-12-21)

> **Trạng thái: ĐÃ LÀM trên Claude Duet, CHƯA chạy trong trình duyệt; hình, tên, vị trí đều TẠM, chờ người làm game duyệt bằng ảnh** `the_gioi/ban_do/dia_hinh_dai_duc_7a.png` (ghi ở `CAN-DUYET-LAI.md`).
> Người dùng 2026-12-21: «Cần sửa thì trực tiếp làm sau đó phân tích lại các khu vực theo bản đồ… Cứ làm theo đề xuất». Theo `161` §6: câu 1 bản thử `?dd=1` làm nền; câu 2 làm 7a trước; câu 3 vẽ lại mặt nạ Đại Dực chi tiết.

## 1. Đã làm
- **Script** `tools/anh/t257_dia_hinh_dai_duc.py` (chạy sau `t168`, tất định): đọc bản sao mặt nạ `t168` (`ban_do/dia_hinh_id_t168.png`, giữ nguyên để chạy lại), vẽ thêm chi tiết Đại Dực, ghi đè `dia_hinh_id.png` + `dia_hinh_mask.png`, ra ảnh duyệt, dữ liệu `du_lieu/dia_hinh_dai_duc.json` và `demo/dd/dia_hinh_dd.js`.
- **Sửa nút lệch** (`161` §3): núi dưới Hạo Nhạc Kiếm Phái và Thiền Sơn Tự, lõi rừng dưới Rừng Thần Mộc, Phong Bình Trấn ra khỏi cổ mộ.
- **Thêm địa hình:**
  - Sông: thượng nguồn Hoàng Thủy chảy từ Thạch Hành **qua Dực Kinh**; **Hà Bình Giang** (Tùng Trung → Thanh Lý → Hà Bình → Cúc Khẩu → Hoàng Thủy); **Nguyệt Giang** (Hắc Lĩnh → Lạc Nhạn → Nguyệt Lý → Hoàng Thủy); **suối Phong Bình** (→ Trường Vân Giang).
  - Hồ Nhạn Đài, Hồ Hạc Dương. Đầm Hạnh Lộ, Bãi Lau Nguyệt Lý (trùng tên vùng săn sẵn có).
  - Rừng Giang Cốc, rừng sườn Hạc Dương, rừng thông Tùng Trung, rừng thượng Nguyệt Giang. Đồi: Gò Nhạn Đài, đồi Hạc Tuyền, đồi mỏ Kim Đài.
- **10 điểm địa hình** (không vẽ thành vùng): Suối nóng Hạc Tuyền (Hỏa), Hàn đàm Thiền Sơn (Thủy), Thác Tùng Trung (Thủy), Thác Hắc Lĩnh (Mộc), Mỏ đồng Kim Đài (Kim), Mỏ sắt Thạch Hành (Kim), Mỏ đá Tùng Trung (Thổ), Địa hoả Hà Bình (Hỏa, cạnh lò đúc Thẩm Gia), Cổ thụ Thần Mộc (Mộc), Vách đá Thạch Hành (Thổ). Tên lấy theo địa danh đã có (Hạc **Tuyền**, **Kim** Đài, **Lò Đúc**…).
- **Nhãn nút** (`dd/dai_duc.js`, chỉ **thêm**, không bỏ nhãn cũ; tắt `?dh=0`): 20 / 29 nút có nhãn mới (sông, hồ, đầm lầy, mỏ, núi, hoang mạc); nút có `dia_hinh` (điểm trong 60 km) và `song`.
- **Đường thuỷ** (`duong.js`): khi có dữ liệu 7a, nước = bến tàu / sông / biển (hồ đứng riêng không tính) và hai đầu phải **cùng hệ sông**. Bản thử: thuỷ 7, đèo 14, bộ 25 cạnh (trước 7a: thuỷ 0, đèo 9, bộ 37).

## 2. Nút bản thử sau 7a (rút gọn)
| Nút | Đất | Nhãn thêm | Sông gần | Điểm trong 60 km |
|---|---|---|---|---|
| Dực Kinh | đồng bằng ven sông | sông | Hoàng Thủy 11 km | |
| Lạc Nhạn Trấn | đồng bằng | sông | Nguyệt Giang 15 km | |
| Hạc Tuyền Trấn | núi | núi | | Suối nóng Hạc Tuyền 11 km |
| Phong Bình Trấn | đồng bằng | hoang mạc, sông | suối Phong Bình 17 km | |
| Kim Đài Trấn | đồng bằng | mỏ | | Mỏ đồng Kim Đài 31 km |
| Cúc Khẩu Trấn | đồng bằng | sông | Hà Bình Giang 17 km | |
| Nhạn Đài Thôn | đồng bằng | hồ | | |
| Hạnh Lộ Trang | đồng bằng | đầm lầy | | |
| Thanh Lý Xóm | đồng bằng | sông | Hà Bình Giang 23 km | Địa hoả Hà Bình 48 km |
| Nguyệt Lý Thôn | đồng bằng | sông | Nguyệt Giang 23 km | |
| Hạc Dương Cổ Thành | đồng bằng | núi, hồ | | |
| Thiền Sơn Tự | núi | | | Hàn đàm 36 km |
| Thạch Hành Sơn Mặc Lũy | núi | mỏ | | Mỏ sắt 28 km |
| Tùng Trung Sơn Môn | núi | | | Thác 33 km, mỏ đá 43 km |
| Hà Bình Lò Đúc Thẩm Gia | đồng bằng | hoang mạc, sông | Hà Bình Giang 9 km | Địa hoả 32 km |
Đầy đủ: `du_lieu/dia_hinh_dai_duc.json`.

## 3. Còn để sau
- Bản đầy đủ 58 nút và 6 nước khác: chưa đụng (mặt nạ `t168` giữ nguyên ngoài Đại Dực).
- Ảnh nền thủy mặc trong game (`t168g`) chưa vẽ lại theo mặt nạ mới: chạy lại `t168g` sau khi duyệt hình.
- Ổ thú, bản sắc nút, linh địa: đặt lại ở `163` theo bản đồ này.
