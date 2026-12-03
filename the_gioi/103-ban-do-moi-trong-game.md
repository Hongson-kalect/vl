# 103 — Bản đồ mới trong game (2026-12-02)

`demo/ui/ban_do_moi.js` thay `UI.bd.ve` (ngan_keo.js) bằng bản của trang xem (`xem/xbd.js`); nạp sau `ngan_keo.js`, cần `xem/data_vung.js`. Thêm `?bdcu=1` vào địa chỉ để dùng lại bản đồ cũ.

- **Có:** zoom vô cấp (cuộn / chụm / ＋－), kéo, mức hiển thị theo zoom (vùng → nút lớn → chi tiết), 19 vùng chia 7 nước (vẽ theo các nút đã biết), VY, vị trí người chơi, bấm nút → bảng thông tin + đường ngắn nhất nhiều chặng (km, giờ).
- **Giữ luật game:** sương mù theo nút (`SM.tt/vt/canh/reveal`; nút nghe đồn hiện "???"), đường chỉ đi qua cạnh đã biết; "Đi tới đây" đi từng chặng bằng `U.di` (tính giờ như cũ), sự kiện giữa đường (S.dang) dừng chuỗi.
- **Thử nghiệm (tắt mặc định; nút 🛠 hoặc `?debug=1` / `?mohet=1`; nhớ trong localStorage `thanhha_test`):** Sương mù bật/tắt (mở hết bản đồ), lớp Tài nguyên (the_gioi/97, 102), số liệu debug trong bảng nút (id, toạ độ, trạng thái sương mù, điểm tài nguyên), Dịch chuyển tức thì tới nút.
- **Chưa làm:** tâm lực / tháng (the_gioi/91, chờ nối); nút "Vào nút" trực tiếp từ bản đồ; tìm kiếm / danh sách vùng của trang xem; đường đi dùng cạnh trong game, chưa có cổng chặn (the_gioi/94).

## Kiểm nối bản đồ (2026-12-03)
**Đạt:** 210 nút liên thông (312 đường, không đường treo / một chiều); mọi địa điểm trong nút có đường từ phố chính; đi một chặng và nhiều chặng (sự kiện giữa đường dừng chuỗi); sương mù đổi trạng thái khi đi, lưu / nạp giữ nguyên; 8 mẫu cảnh thế lực (106 mục) mở được, mọi `ref` có trong `DD_ACT`.
**Đã sửa:**
- 23 vùng yêu thú không vào được địa điểm nào (Vùng ngoài, Điểm thu thập, Ổ thú, Vùng sâu): cảnh vùng không vẽ biểu tượng và đã vào cũng không hiện hành động (`ui/canh.js`, `ui/khung.js`).
- Tịnh thất ngoại thành (41 trấn) và «Nhà của bạn» không hiện trên phố chính ghép lớp: nơi không gắn tab nay vào ngăn «Ngoại vi & nơi khác» (`ui/hub.js`).
**Chưa làm (ghi nhận, không phải lỗi nối):**
- Nhiều địa điểm chưa có hành động nào: cổng khu (cổng 63, cổng sơn môn 12, cổng gia tộc 10, cửa vào ẩn 5) và phần lớn địa điểm đặc thù `dt:` (tổng 248 nơi không tính văn phòng thế lực). Cổng chặn: the_gioi/94.
- 145 đường trong nút trỏ tới địa điểm không có ở nút đó (nha_mon 91, diem_nhiem_vu 63, nha_lao 48, noi_tu_luyen 17, duoc_cac 15, tiem_ren 2 lượt đầu mút): không ảnh hưởng đi lại, nên dọn khi sinh lại dữ liệu.
