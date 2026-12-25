# Bàn giao: nhân vật 3D cho trận (2026-12-25)

## Đã có
- **Nhân vật ghép lớp:** thân + tóc + áo, thay được lúc chạy, bám cùng bộ xương. `thu_tran_3d/nv/`: `goc_{nam,nu}.glb` (thân, 40 xương: 24 xương thân + bốn ngón và ngón cái mỗi bàn tay hai đốt), `vo_phuc_{nam,nu}.glb` (võ phục, ~9.000 mặt), `toc_{nam,nu}_{bui,dai}.glb` (búi gọn; dài: nam nửa búi xoã lưng, nữ đuôi ngựa).
- **Bộ hướng C:** `nv/{goc,vo_phuc}_c_nam.glb`, `nv/toc_c_nam_{bui,dai}.glb`; mã `c_chung.py`, `lam_c.py` (áo quần), `lam_c_dau.py` (đầu, tay, tóc). `goc.html` mở bộ này; bộ tả thực cũ: `goc.html?kieu=cu`.
- **Mã:** `thu_tran_3d/goc_nv.js` (nạp, thay lớp, giấu phần thân bị áo che, đặt tay chân bằng IK, vạt áo + đuôi tóc có quán tính), `goc_dong.js` (động tác theo khoá thế), `goc.html` (trang xem, preview `tran3d` 8813).
- **Động tác:** đứng, thủ thế, đá cao, xuống tấn + đấm (tự dựng); đi, chạy (chép Mixamo của Xbot, bớt lắc hông, bàn chân đặt bằng IK, nền trôi đúng tốc độ chân).
- Cách làm lại: `DOC.md`. Quay video dọc: chạy nền `python tools/thu/ghi_video.py <thư mục khung MỚI> <ra.mp4> 720:1280` (script xoá mọi file trong thư mục khung), rồi `GOC.phim(kịch bản, số giây)`. Bảng ảnh kiểm: `GOC.bang(file, [[động tác, giây]], [góc])` (cần máy nhận ảnh ở cổng 8898).

## Đã kiểm / chưa kiểm
- Đã (nhìn từng khung, gần và cỡ trong trận): đứng, thủ thế, đi, chạy, đá cao, xuống tấn; không lộ da qua áo, tay nắm kín, chân bám đất (trôi ≤ 3%), không lỗi console, ~0,5 ms/khung cho hai nhân vật trên máy tính (phần CPU).
- Chưa: cầm vũ khí, nắm chuôi; nhiều nhân vật cùng lúc; điện thoại thật; ghép vào trận.

## Hạn chế
- Đá cao: trong khoảng 0,1 giây chân vọt lên, vạt trước còn bị đùi che một phần.
- Nhìn thật gần: viền cổ áo nữ hơi sờn, quần có vài vệt tối.
- Màu Tripo ở thân có bóng in sẵn; áo che gần hết nên ít thấy.
- **Giấy phép phải kiểm trước khi phát hành:** Tripo gói miễn phí (thân), Hunyuan3D bản cộng đồng của Tencent (áo, tóc), động tác Xbot/Mixamo. Tripo còn 100 điểm, chưa tiêu thêm. Không mua gói hay điểm nếu người dùng chưa bảo.

## Ý người dùng đã chốt
- Thân gốc trước, phối tóc và áo sau; sẽ có nhiều trang phục hở nên phần da phải có hình khối thật.
- Nhân vật trong trận bé, không cần quá chi tiết.
- Nhân vật 3D chỉ dùng trong chiến đấu, không cần theo nét 2D (2026-12-25).
- Tripo dựng lưới và tô màu, xương và phần còn lại làm bằng Blender.
- Động tác phát lực dứt khoát, nhanh; tay đối diện tự do, cổ tay nghỉ thẳng (memory `feedback-dong-tac-*`; `the_gioi/115`–`117`).

## Việc tiếp
1. Phối tóc và áo: bộ tả thực đầu tiên bị chê xấu, người dùng **chốt hướng C (ít mặt, mảng phẳng)** 2026-12-25. Đã dựng xong NAM hướng C (thân + võ phục + 2 kiểu tóc, ~3.200 mặt, không ảnh màu), đã gửi ảnh, **chờ duyệt**. Duyệt rồi thì dựng NỮ (`lam.sh nu`: số đo nữ có sẵn trong mã nhưng chưa chạy lần nào).
   - **Người dùng chê bộ nam C nặn tay là "nhìn sợ" (2026-12-25).** Bản nặn lại theo số đo (`lam_c.py`, `lam_c_dau.py`, `c_chung.py`, `goc_nv.js`, `goc.html`, GLB C) còn lỗi vệt mặt, bóng nẹp cổ, đã ngừng làm.
   - Đưa thẳng ảnh mẫu C (cả người mặc đồ) cho máy dựng một khối: sát mẫu hơn hẳn (`ca_nguoi.py`, ảnh `tai/nam_ca_nguoi.jpg`). Chưa gắn xương; tóc, áo dính liền thân. Tripo làm việc tương tự tốn 30 điểm / người, **chưa được phép tiêu**. Đang chờ người dùng chọn.
   - **Người dùng chốt (2026-12-25): tạm dùng BẢN TRIPO nguyên màu**, không áo tóc tự làm. Hình bị chê là do phần tự tô, tự nắn, không phải bản Tripo. `goc.html` mặc định mở bản này (`?kieu=cu` áo tóc tả thực, `?kieu=c` nặn tay, đã bỏ).
   - Đã xoá đường đen ở hai tay nữ: `va_tay_nu.py` → `nu_mau_sua.jpg` (ảnh gốc `nu_mau.jpg` giữ nguyên). Dựng lại nữ thì dùng `nu_mau_sua.jpg`.
   - **Đá cao, xuống tấn bị chê (2026-12-25): xương tay chân ổn, lỗi ở động tác.** Bẻ riêng từng khớp hông, gối đều đẹp. Đã viết lại: chân đá đi theo góc khớp (`cp.w`, `cp.k` trong `goc_dong.js`), tấn bật nhẹ mở chân thay vì trượt. Lỗi xương thật chỉ có ở bàn tay: ngón cái tay trái nữ bị đặt vào ngón giữa (đã sửa trong `lam_goc.py`); bốn ngón nay ba đốt để nắm kín.
   - Bộ xương nay 50 xương (thêm đốt thứ ba cho 8 ngón).
   - **Động tác quay từ người thật (2026-12-25):** `bvh_doc.py` đổi BVH thành `thu_tran_3d/dong_that/*.json`, `nv.chep(F, t)` gắn lên người. Đã có: đá trước, đá vòng, đá ngang, đấm thẳng (Ohio State), hai đoạn kiếm (CMU). Nguồn, giấy phép: `thu_tran_3d/dong_that/NGUON.md`. File gốc tải về ở `tai/mocap/` (không commit). Bộ Ohio State phải kèm `Male2_A1_Stand.bvh` làm mốc, thiếu thì gập lưng. Chờ người dùng so với bản tự dựng.
   - Kiếm tạm đã gắn tay phải (`n.kiem` trong `goc.html`), tay nắm đúng chuôi.
   - **Người dùng chốt: dựng đòn từ bản quay người thật, theo 12 nguyên tắc hoạt hình.** Ba đòn kiếm đầu: bổ kiếm (CMU 02_07), hất chéo (02_08), quét trả (02_09). `goc_don.js`: thân và tay lấy từ người thật, lớp chỉnh thêm lấy đà, nhịp, bước chân, trọng tâm, trễ từng khớp, tay đối trọng; nam nặng, nữ nhanh hơn 10%. `goc_vet.js`: vệt kiếm. Thêm đòn: cắt khung bằng `FPS=60 python bvh_doc.py xuat ...`, khai báo trong `DON`. Đang chờ góp ý.
   - Quay 60 khung/giây: thêm `60` cuối lệnh `ghi_video.py` và tham số thứ ba của `GOC.phim`.
2. Cầm kiếm đánh thử: gắn kiếm vào tay phải, 2–3 đòn đơn lấy từ kho đòn đã có. Xong khi có video đòn đánh, tay nắm đúng chuôi, đòn dứt khoát và nhanh. Ngón tay đã có xương riêng; `the(P)` nhận khoá thế, cần thêm hướng lưỡi kiếm.
3. Sau cả hai: thử đưa vào trận 3D, đo số khung hình trên điện thoại.
