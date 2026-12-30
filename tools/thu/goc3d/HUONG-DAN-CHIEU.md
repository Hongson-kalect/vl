# Thêm một chiêu 3D (đọc mỗi file này là đủ)

Trang thử: `thu_tran_3d/dau_2nguoi.html`. Chưa nối vào game. Không đọc cả `BAN-GIAO.md`, `KINH-NGHIEM.md`: chỉ `grep` khi vướng.

## Người dùng muốn gì
- Võ hiệp: nhanh, có lực, trúng thì văng xa. **Một hình chính to, rõ**, khoảng 3 lớp hiệu ứng, ít hạt. Đàn kiếm 56 thanh bị chê «xấu và rườm rà»; một thanh kiếm lớn cắm thẳng thì được làm thay.
- Co khuỷu khi lấy đà, vung ra mới thẳng; thân và hông đi cùng tay; cổ tay không cứng. Ưu tiên động tác có sẵn trong kho, đừng dựng mới.
- Mỗi chiêu phải có cách chống: đỡ, né, hoặc phá lúc đang tụ.

## Sửa ở đâu (`thu_tran_3d/`)
| Việc | Chỗ |
|---|---|
| Số của chiêu | `goc_dau.js`, bảng `CHIEU`: `ten, hoi, D: d_(máu, Thế, {diem, nga:'tr_van', nang:1, bay:[ngang, lên]})`; `tay: 1` nếu dùng tay không |
| Ra chiêu | `raChieu(f, mã)` kiểm điều kiện, đặt `f.chieu = { C, t, ... }`; thêm lệnh ở `lenh()` |
| Chạy từng lát | `buocChieu` rẽ sang hàm riêng (mẫu gọn: `buocChuong`, `bayChuong`; mẫu rơi từ trên: `buocMua`). Hết chiêu đặt `f.chieu = null` |
| Trúng | `this.an(f, k, C.D, 'nguc', điểm)`; đỡ, mất Thế, văng do `an` lo |
| Bị phá lúc tụ | `f.chieu.ho = 1` thì đánh trúng được và vỡ chiêu |
| Máy biết dùng và chống | `mayNghi` |
| Hình | một file riêng `goc_<tên>.js` (mẫu `goc_chuong.js`), gọi từ `goc_hieu_ung.js`; nhớ nối vào `xoa()`, `khung()` và chỗ vỡ chiêu |
| Nút, phím, hồi chiêu, hướng dẫn | `dau_2nguoi.html`: `#nut`, bảng phím, danh sách ở `ve()`, sự kiện truyền vào `new Tran` |

Trục: +x trái nhân vật, +y trên, +z phía địch; máy quay nhìn từ phía x âm. Trộn màu nhân sẵn alpha (One, OneMinusSrcAlpha). Đồng hồ hiệu ứng chạy theo `lat(d)` để lúc khựng hình thì hiệu ứng cũng khựng. Vị trí người khi ra chiêu: `f.z += muốn - f.hz`. Vào giữa động tác: `f.d.cat(id); f.d.buoc(u)`.

## Thử (một lệnh, không cần mở trình duyệt)
```
node tools/thu/goc3d/thu_chieu.mjs kiem  <mã>       # ~40 giây: trúng, đỡ, né, phá, mép sân, nằm, đổi vũ khí, chiêu khác, 6 trận máy, nút màn dọc, tốc độ, 2 ảnh ghép
node tools/thu/goc3d/thu_chieu.mjs anh   <mã> --tu 20 --buoc 3 --so 12     # soi kỹ một đoạn; --doc màn dọc; --may do|danh; --luc 30:B:ne
node tools/thu/goc3d/thu_chieu.mjs video <mã>       # mp4 + gif: trúng, đỡ, máy đấu máy
node tools/thu/goc3d/thu_chieu.mjs tran  kiem|tay --so 6
node tools/thu/goc3d/thu_chieu.mjs js    <file.js>  # đoạn thử riêng, có sẵn THU, DAU; dùng return
```
- Mã hiện có: `chuong`, `luot_ba`, `mua_kiem` (tên hiện là «Cự kiếm»). Kết quả nằm ở `tools/thu/goc3d/tai/` (không vào git).
- `OK` đạt, `HỎNG` phải sửa (lệnh trả mã lỗi 1), `--` chỉ là số liệu, tự xét có hợp không.
- Lệnh tự mở máy chủ và Chrome ẩn, xong tự tắt. Trang lấy three.js từ mạng. Nút bấm thử bằng chuột giả; điện thoại thật thì chưa.
- Vũ khí mới: sửa `vkCua` và `dat` trong `thu_trang.js`.

## Quy trình cho đỡ tốn
1. Mở phiên mới cho mỗi chiêu. Viết hết mã một lượt rồi mới chạy `kiem`.
2. Xem một ảnh ghép, gom hết chỗ cần sửa, sửa một lần. Tối đa 2 vòng.
3. `video`, thêm một mục ngắn vào `BAN-GIAO.md`, dòng cuối `TODO.md`, bảng `test_case/nhan_vat_3d.md`; commit đúng file mình đổi, push.
4. Cập nhật link: `publish_files` slug `5ca63a06-9e1c-4f81-85b6-ade784f7c6bb`, `index.html` = `dau_2nguoi.html`, kèm các file js đã đổi; lấy `base_version` bằng `get_artifact` ngay trước đó.
