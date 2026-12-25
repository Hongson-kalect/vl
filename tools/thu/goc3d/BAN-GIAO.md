# Bàn giao: nhân vật 3D cho trận (2026-12-25)

## Đã có
- Hai thân gốc, tóc sát đầu: nam cởi trần, nữ đồ bơi liền thân, cả hai mặc quần soóc. `thu_tran_3d/nv/goc_nam.glb` (8.104 mặt, 1,76 m), `goc_nu.glb` (7.874 mặt, 1,66 m), màu 1024 px do Tripo tô, 28 xương tên Mixamo do Blender đặt. `goc_*_cu.glb` = bản màu tự chiếu, chỉ để so.
- Trang xem `thu_tran_3d/goc.html` (preview `tran3d`, cổng 8813): đứng, đi, chạy (động tác từ `vrm/Xbot.glb`), ba thế tĩnh (Bổ kiếm, Đá cao, Xuống tấn), viền mực, cỡ trong trận; `?cu=1` xem bản cũ.
- Cách làm lại: `DOC.md` cùng thư mục; `lam_goc.py` chạy bằng Blender 5.3; nguồn `nam.fbx`, `nu.fbx`, `nam_mau.jpg`, `nu_mau.jpg`.
- Quay video dọc: chạy nền `python tools/thu/ghi_video.py <thư mục khung MỚI> <ra.mp4> 720:1280` (script xoá mọi file trong thư mục khung), rồi gọi `GOC.phim()` trong trang xem.

## Đã kiểm / chưa kiểm
- Đã: đứng, đi, chạy, ba thế nặng không rách lưới, mọi điểm đều có xương, không lỗi console.
- Chưa: cầm vũ khí, nắm chuôi; đòn đánh thật; nhiều nhân vật cùng lúc; điện thoại thật; ghép vào trận.

## Hạn chế
- Bốn ngón tay chung một chuỗi xương (ngón cái riêng), nên bàn tay cứng.
- Màu Tripo có bóng in sẵn: lưng và gan bàn chân hơi tối; chưa thử «Remove Lighting».
- Tripo gói miễn phí: còn 100 điểm; tải file có xương phải trả phí; quyền dùng thương mại chưa xác nhận, phải kiểm trước khi phát hành. Không mua gói hay điểm nếu người dùng chưa bảo.

## Ý người dùng đã chốt
- Thân gốc trước, phối tóc và áo sau; sẽ có nhiều trang phục hở nên phần da phải có hình khối thật.
- Nhân vật trong trận bé, không cần quá chi tiết.
- Tripo dựng lưới và tô màu, xương và phần còn lại làm bằng Blender.
- Động tác phát lực dứt khoát, nhanh; tay đối diện tự do, cổ tay nghỉ thẳng (memory `feedback-dong-tac-*`; `the_gioi/115`–`117`).

## Việc tiếp (người dùng chưa chọn thứ tự)
1. Phối tóc và áo: 1–2 kiểu tóc, 1 bộ võ phục mỗi giới, là lưới riêng bám cùng bộ xương, thay được. Xong khi đứng, đi, chạy, đá cao, xuống tấn không xuyên da rõ ở cỡ trong trận.
2. Cầm kiếm đánh thử: gắn kiếm vào tay phải, 2–3 đòn đơn lấy từ kho đòn đã có. Xong khi có video đòn đánh, tay nắm đúng chuôi.
3. Sau cả hai: thử đưa vào trận 3D, đo số khung hình trên điện thoại.
