# 103 — Bản đồ mới trong game (2026-12-02)

`demo/ui/ban_do_moi.js` thay `UI.bd.ve` (ngan_keo.js) bằng bản của trang xem (`xem/xbd.js`); nạp sau `ngan_keo.js`, cần `xem/data_vung.js`. Thêm `?bdcu=1` vào địa chỉ để dùng lại bản đồ cũ.

- **Có:** zoom vô cấp (cuộn / chụm / ＋－), kéo, mức hiển thị theo zoom (vùng → nút lớn → chi tiết), 19 vùng chia 7 nước (vẽ theo các nút đã biết), VY, vị trí người chơi, bấm nút → bảng thông tin + đường ngắn nhất nhiều chặng (km, giờ).
- **Giữ luật game:** sương mù theo nút (`SM.tt/vt/canh/reveal`; nút nghe đồn hiện "???"), đường chỉ đi qua cạnh đã biết; "Đi tới đây" đi từng chặng bằng `U.di` (tính giờ như cũ), sự kiện giữa đường (S.dang) dừng chuỗi.
- **Thử nghiệm (tắt mặc định; nút 🛠 hoặc `?debug=1` / `?mohet=1`; nhớ trong localStorage `thanhha_test`):** Sương mù bật/tắt (mở hết bản đồ), lớp Tài nguyên (the_gioi/97, 102), số liệu debug trong bảng nút (id, toạ độ, trạng thái sương mù, điểm tài nguyên), Dịch chuyển tức thì tới nút.
- **Chưa làm:** tâm lực / tháng (the_gioi/91, chờ nối); nút "Vào nút" trực tiếp từ bản đồ; tìm kiếm / danh sách vùng của trang xem; đường đi dùng cạnh trong game, chưa có cổng chặn (the_gioi/94).
