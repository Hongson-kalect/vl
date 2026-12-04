# 109 — Asset tái dùng cho bộ xương nhiều khớp, và phần cần vẽ

Ngày 2026-12-04. Tra mạng + kiểm ảnh đã vẽ. Tìm chưa vét hết; giấy phép cần đọc lại ở trang gốc trước khi dùng.

## 1. Hình vẽ có sẵn trên mạng — chưa thấy bộ nào dùng thẳng
| Nguồn | Giấy phép / giá | Vì sao không dùng |
|---|---|---|
| [RGS_Dev vector modular](https://rgsdev.itch.io/free-cc0-modular-animated-vector-characters-2d) | CC0 | hoạt hình phương Tây, 1 bàn tay, 1 bàn chân, không tách đốt |
| [Px2d Wuxia pack 002](https://px2d.itch.io/px2d-wuxia-theme-character-expansion-pack-002) | 3,99 $, **không ghi giấy phép** | pixel art, là DLC của game khác |
| [Octolust 2D Fantasy](https://octolust.itch.io/2d-fantasy-character) | từ 8 $, người bán ghi royalty-free | PSD tách lớp nhưng lệch hẳn nét; chỉ đáng xem cách họ chia bộ phận |

## 2. Công cụ
- [See-through](https://github.com/shitagaki-lab/see-through): code Apache-2.0; trọng số cho dùng thương mại kèm hạn chế OpenRAIL. Tách 1 ảnh anime thành ≤ 23 lớp và **vẽ bù phần bị che**; VRAM ~12–16 GB. Lớp theo nghĩa (tóc, mặt, topwear, handwear, legwear, footwear…), **không tách khuỷu, gối, ngón**. Ảnh nhìn nghiêng chưa rõ. [Nút ComfyUI](https://github.com/jtydhr88/ComfyUI-See-through) (MIT). Chưa cài, chưa tải.
- [StretchyStudio](https://github.com/MangoLion/stretchystudio) (MIT): gắn xương + uốn lưới trên trình duyệt (khuỷu/gối uốn mềm, không cần cắt rời), xuất JSON Spine 4.0.
- Spine: cần mua giấy phép khi phát hành kèm runtime. DragonBones: runtime Pixi mã mở, dự án gốc gần như bỏ.

## 3. Chuyển động có sẵn (mocap 3D, phải chiếu xuống 2D nhìn nghiêng — chưa viết)
- [CMU mocap](https://mocap.cs.cmu.edu/resources.php): theo nguồn thứ cấp dùng thương mại được; không có đánh kiếm.
- [MoCap Online gói miễn phí](https://mocaponline.com/pages/free-animations) có gói kiếm: người bán nói dùng thương mại được, chưa đọc giấy phép.
- Bandai Namco dataset: phi thương mại — không dùng.

## 4. Ảnh bộ phận đã vẽ bằng ComfyUI (`thu_tran_3d/hinh/bo_phan/`, bảng `_bang_nhap.webp`)
| Bộ phận | Tình trạng |
|---|---|
| Đầu: thường, hét, đau | dùng được |
| Vạt áo trước + sau | dùng được |
| Hai chân quần + ủng | dùng được (cắt đùi / ống / bàn chân) |
| Bàn tay xoè | dùng được (cắt ngón) |
| Thân bỏ tay | còn vết tay áo → vẽ lại |
| Cánh tay duỗi | đẹp nhưng cụt phần vai → vẽ lại |
| Nắm cầm kiếm, bàn hờ, kiếm quyết | hỏng (đều ra ngón chỉ) → vẽ lại, có lẽ cần hình phác dẫn |
| Cổ, ngực / bụng tách, đai + dải đai, miếng che khớp vai | chưa vẽ |
| Kiếm | đang vẽ bằng code, đủ dùng |

Ngón tay: ở cỡ trong trận (người cao cỡ 150–200 px) một ngón chỉ vài px; đổi cả bàn tay theo dáng thấy rõ hơn xoay từng đốt.
