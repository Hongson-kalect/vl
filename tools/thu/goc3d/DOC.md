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

## Tóc, áo thành lớp riêng (2026-12-25)

Không tốn điểm Tripo: ảnh và lưới đều dựng tại máy bằng ComfyUI (8188).

1. `tools/anh/t310_vo_phuc_3d.py ao|toc nam|nu [hạt] [kiểu]`: klein sửa ngay trên ảnh thân gốc (trước, lưng) nên dáng và khung ảnh trùng thân. Đang dùng hạt 2 cho áo; tóc `gon` (nam), `bui` (nữ).
2. `tools/anh/t311_hy3d.py ra.glb truoc.png sau.png [giu=1] [luoi=384]`: Hunyuan3D v2 mv → lưới, ~100 giây mỗi cái. `giu=1` cho ảnh cận đầu.
3. `lam_goc.py`: thêm chia trọng số gọn quanh khuỷu, gối, cổ tay; tách xương từng ngón; ghi thuộc tính `_ID` để áo biết giấu điểm nào của thân. Đổi thân thì phải làm lại áo và tóc.
4. `lam_ao.py`: căn lưới theo khung ảnh, bỏ da và tóc, giảm mặt, đẩy vải ra ngoài thân, chiếu màu, chép trọng số; vạt áo bỏ bản quét (mép rách) và dựng hai tấm mới bám bốn xương `Vat*`.
5. `lam_toc.py`: mái + búi từ lưới; đuôi dài tự dựng theo chuỗi xương `Toc1..4`.

Lệnh mẫu (chạy trong thư mục này, `B` = Blender 5.3; `tai/` không theo dõi trong git):
```
B -b --factory-startup -P lam_goc.py -- nam nam.fbx tai/tnam.glb nam_mau.jpg
B -b tai/tnam.blend -P lam_ao.py -- nam tai/ao/nam_ao.glb ../../anh/figure_lib/goc_3d/nam_ao_2_truoc.png ../../anh/figure_lib/goc_3d/nam_ao_2_sau.png tai/ao/vo_phuc_nam.glb
B -b tai/tnam.blend -P lam_toc.py -- nam tai/ao/nam_toc_gon.glb ../../anh/figure_lib/goc_3d/nam_toc_gon_truoc.png ../../anh/figure_lib/goc_3d/nam_toc_gon_sau.png tai/ao/toc_nam_bui.glb tai/ao/toc_nam_dai.glb
```
rồi chép `.glb` sang `thu_tran_3d/nv/`. Bẫy đã gặp: đọc xương Blender sau khi vào chế độ sửa khung xương là đọc nhầm bộ nhớ, phải chép toạ độ ra trước.

Ảnh mẫu và lưới thô chỉ có trên máy này (`tools/anh/figure_lib/`, `tai/` không vào git); các file `.glb` đã dựng xong thì có trong git.

## Hướng C: ít mặt, mảng phẳng (2026-12-25, đang dùng)

Không quét từ ảnh, không ảnh màu, không Hunyuan3D. Áo quần, đầu, tóc dựng bằng số trong Python, màu ghi theo từng mặt (`COLOR_0`). Thân gốc Tripo chỉ còn dùng cho **bàn tay** (giảm mặt) và khung xương.

- `c_chung.py`: lớp `Luoi` (đỉnh, mặt, màu, trọng số), ống nhiều cạnh `tron` + `ong`, bảng màu `MAU`, xuất GLB.
- `lam_c.py`: thân áo, nẹp cổ, tay, băng tay, quần, giày, vạt dài xẻ giữa (bốn xương `Vat*`), đai và dải buông.
- `lam_c_dau.py`: mặt theo hàng điểm `H` (nửa mặt soi gương), mắt mày miệng là mảng dán, tai, cổ, tay; tóc búi và tóc dài (xương `Toc1..4`).
- `tools/anh/t314_mau_c.py`: ảnh mẫu để nhìn theo khi nặn.

Dựng lại (trong thư mục này, `B` = Blender 5.3), rồi chép vào `thu_tran_3d/nv/`:
```
B -b tai/tnam.blend -P lam_c.py -- nam tai/c/vo_phuc_c_nam.glb
B -b tai/tnam.blend -P lam_c_dau.py -- nam tai/c/goc_c_nam.glb tai/c/toc_c_nam_bui.glb tai/c/toc_c_nam_dai.glb
```
Đổi màu áo theo thế lực: sửa `MAU`, hoặc nhân màu lúc chạy.

## Nguồn động tác dùng được (tra 2026-12-25, chưa tải)

Human Studio Community (github.com/buicongnguyen/human-studio-community): nhân vật và áo của họ KHÔNG cho dùng thương mại; nhưng ghi rõ nguồn chuyển động quay từ người thật: Ohio State Open Motion Project (25 đòn đấm đá, CC BY 3.0, phải ghi tên) và CMU Mocap (kiếm: 02_07, 02_08, 02_09; dùng trong sản phẩm được, không bán lại bản ghi). Đã lấy và ghi giấy phép ở `thu_tran_3d/dong_that/NGUON.md`.
