# Ép dáng theo mẫu (thay cách nhìn rồi đoán góc)

1. Mở clip trên YouTube trong trình duyệt, đọc TÊN GỐC ở góc phải khung hình (vd `one_handed_sword_slash`). Mẫu là gốc, tên mình đặt sau; không ghép mẫu vào tên có sẵn. Chọn đúng loại vũ khí.
2. Chụp mỗi 1/30 s, chờ sự kiện `seeked` rồi mới vẽ (không thì ra khung cũ). Mẫu cầm tay trái thì lật gương thành tay phải và **nhìn từ bên trái nhân vật** (máy ở +x).
3. Chấm điểm: hông, cổ, đầu, tay kiếm, mũi kiếm, tay kia, gối trước, gối sau; ghi thêm hướng ngực (ny) ước lượng. Xem `mau_chem_xa_cheo.js`.
4. Ghép `mau_*.js` + `ep.js`, chạy bằng `chay.mjs <thư mục ra> nam <file>` (`GOC` = thư mục mã): máy tìm góc khớp, in sai lệch từng điểm (đơn vị 1 % chiều dài chân).
5. `do_bong.py`: chồng bóng mẫu với bóng mình, ra % trùng. Đường dẫn ảnh mẫu trong file phải sửa theo máy.
6. `ghi.cjs`: ghi khung vào `goc_kiem_c.js` với cờ `thuc: 1` (không qua `haY`).

Đo lô đầu (chém xả chéo): trùng bóng 26 % lên 55 %; mẫu mặc giáp, kiếm to nên không thể tới 100 %.

## Giới hạn khớp (`GH` trong `ep.js`)
Mẫu chỉ có một góc nhìn, nên trùng bóng vẫn có thể sai khớp. `ep.js` phạt khi vượt: gập khuỷu 5–142°, xoay bắp tay −85 đến 60°, bắp tay đưa ngang qua ngực hoặc ra sau quá 0,55, cổ tay cầm kiếm −5 đến 115°, đầu lệch ngực tối đa 66°; phạt tay và kiếm xuyên thân, xuyên đùi. Tay mẫu dài hơn tay mình nên điểm với xa phải kéo lại, đừng cố trùng.
Luôn xem ảnh `can` (hai phía) và chạy `kiem_gioi_han.js` (đo mọi khung, kể cả khung giữa hai mốc) trước khi gửi.
