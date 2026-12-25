# Thân gốc 3D nam, nữ (2026-12-25)

Người dùng: nam cởi trần, nữ đồ bơi liền thân, quần soóc, tóc sát đầu; làm thân gốc để phối tóc, áo sau (nhiều áo hở). Nhân vật trong trận bé nên ít mặt là đủ.

1. `tools/anh/t309_mau_goc_3d.py 2`: ảnh mẫu dáng chữ A (Krea 2) → `figure_lib/goc_3d/{nam,nu}_2.png`; ảnh lưng `{nam,nu}_sau.png` sửa từ ảnh trước bằng klein (`comfy.edit`).
2. Tripo Studio, Image to 3D: **H2.5** (gói miễn phí chỉ xuất được bản này), tắt Texture, Quad, 8000 mặt = 20 điểm. Xuất FBX (Blender). Hình ở chế độ Public.
3. Lưới gốc giữ ở `nam.fbx`, `nu.fbx`. `lam_goc.py`: cỡ thật (nam 1,76 m, nữ 1,66 m), UV, chiếu màu trước + lưng (1024 px), 28 xương tên Mixamo (bốn ngón chung một chuỗi hai đốt + ngón cái), trọng số → GLB. Nam có mép ống quần chồng lên đùi nên gán trọng số qua bản sao liền khối.
4. Xem: máy chủ `tran3d` (8813), `goc.html`: động tác Mixamo của Xbot + ba thế thử nặng.

| | nam | nữ |
|---|---|---|
| mặt (tứ giác) | 8.104 | 7.874 |
| file GLB (màu Tripo) | 876 KB | 821 KB |

Lưu ý: thân gốc đứng chữ A, Xbot đứng chữ T; `goc.html` xoay tay chân cho khớp rồi mới chép động tác. Chưa kiểm: cầm vũ khí thật, nắm tay sát chuôi, chạy trong trận có nhiều người. Giấy phép: chưa xác nhận gói miễn phí của Tripo cho dùng thương mại; phải kiểm trước khi phát hành (hoặc dựng lại bằng gói trả phí).

## Màu do Tripo tô (2026-12-25, đang dùng)

- Tripo Texture 2K = 10 điểm mỗi người, xuất FBX kèm ảnh màu được ở gói miễn phí. Lưới, ảnh màu giữ ở `nam.fbx`, `nu.fbx`, `nam_mau.jpg`, `nu_mau.jpg`; chạy `lam_goc.py -- nam nam.fbx ra.glb nam_mau.jpg` (thu còn 1024 px, xương vẫn do Blender).
- Tripo Rig (20 điểm) đặt xương Mixamo đẹp, có từng ngón tay, nhưng **tải file có xương phải trả phí**; chỉ thử ở bản nam, không làm bản nữ. Còn 100 điểm.
- So hai cách: `so_sanh_mau.jpg` (trên: tự chiếu bằng Blender; dưới: Tripo); xem trực tiếp bản cũ bằng `goc.html?cu=1`. Tripo sạch hơn ở mặt nghiêng, gáy, lưng; bù lại bóng in sẵn làm lưng và gan bàn chân tối (chưa thử nút «Remove Lighting»).
