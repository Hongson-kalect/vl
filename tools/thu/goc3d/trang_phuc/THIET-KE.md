# Trang phục cho nhân vật 3D trong trận (2026-12-25)

Người thiết kế: tác tử phụ. Trạng thái: **đã may thử một kiểu (Trường bào xẻ vạt) cho nam và nữ, chờ người dùng xem**. Năm kiểu còn lại mới có ảnh ý tưởng.

- Ảnh ý tưởng 6 kiểu: `anh/bang_y_tuong.jpg`
- Áo thử trên người, 12 dáng: `anh/bang_ao_thu_nam.jpg`, `anh/bang_ao_thu_nu.jpg`
- Xem động: http://localhost:8813/tp_xem.html (thêm `?ai=nu` cho nữ; kéo để xoay)

## 1. Yêu cầu rút ra
1. Kiểu phân biệt bằng **hình dáng** (độ dài vạt, bề rộng tay, vai, lớp ngoài), không bằng màu. Màu lấy theo thế lực.
2. Võ hiệp chín chắn, vải có sức nặng, có nếp thật. Bớt anime. Không cần theo nét 2D.
3. Giữ nguyên thân Tripo. Không nắn bóp lưới, không tô màu tay (hai thứ này đã bị chê).
4. Chịu được đá cao, xuống tấn, xoay, lộn, nằm đất mà không lộ da, không xuyên vải.
5. Trong trận nhân vật bé: ưu tiên bóng dáng và nếp lớn, bỏ hoa văn nhỏ.

## 2. Sáu kiểu
| Kiểu | Lớp áo | Vạt | Tay | Đai | Chân | Ai mặc | Vải động | Rủi ro khi đánh |
|---|---|---|---|---|---|---|---|---|
| **1. Võ phục gọn** | áo giao lĩnh ngắn + quần | tới hông | bó, quấn băng | đai vải bản rộng, không đầu thừa | quần túm, xà cạp, giày vải | võ quán, tiêu cục, đệ tử phái | gần như không | thấp nhất; vạt ngắn dễ vểnh khi nằm |
| **2. Trường bào xẻ vạt** (đã may) | áo lót trắng + bào giao lĩnh | ngang gối, xẻ hai bên | phồng nhẹ, túm vào bao tay da | đai vải, hai đầu buông | quần chùng trong ủng cao | kiếm khách, chính phái, nhân vật chính | vạt trước, vạt sau, hai đầu đai | đá cao: vạt phải trượt trên đùi; nằm ngửa: vạt đổ sang bên |
| **3. Đạo bào tay rộng** | bào dài + áo khoác không tay (nữ: áo + váy xếp cạp cao) | mắt cá | loe rộng tới gối | đai mềm có tua | che kín, giày vải | đạo sĩ, văn nhân, trưởng lão, y sư | vạt, hai ống tay, áo khoác | **cao nhất**: đá cao phải kéo cả váy; tay áo quét qua kiếm, qua mặt |
| **4. Giáp phiến** | áo trong + giáp ngực + giáp vai + tấm giáp hông | gối | vừa, bao tay đinh | da bản lớn | ủng, ốp ống chân | quan binh, tướng, hộ vệ | không phải vải: tấm giáp hông xoay theo bản lề | giáp vai chọc vào mặt khi giơ tay; ngực giáp phải cứng khi gập người |
| **5. Áo cánh vải thô** | áo cộc không tay (nữ có áo lót kín) + quần ống rộng | hông, gấu rách | để trần | dây thừng | quần lửng, dép rơm | thợ, sơn tặc, hải tặc, khất cái, dân lưu đày | gấu quần, đầu dây thừng | lộ nách và vai: da và áo phải khít |
| **6. Dạ hành, áo choàng** | áo bó + khăn trùm cổ + nửa áo choàng lệch vai | áo tới hông, choàng tới gối | bó, quấn băng | hai đai mảnh, túi | quần bó, ủng mềm | thích khách, trinh sát, tà phái | áo choàng (tấm lớn nhất) | lộn, nằm: áo choàng quấn dưới lưng; dễ che mất động tác |

Nhìn bóng đen vẫn phân biệt được: 1 ngắn gọn, 2 chữ A ngang gối, 3 cột dài có hai cánh tay loe, 4 vuông vai, 5 tay trần quần rộng, 6 lệch một bên.

Nên may theo thứ tự 2 (xong), 1 (lấy lại kiểu 2, cắt vạt), 5, 6, 4, 3. Kiểu 1 và 2 đủ cho phần lớn người đánh nhau; kiểu 3 khó nhất nên để cuối.

## 3. Cách đưa áo lên thân
| Cách | Được | Mất | Kết luận |
|---|---|---|---|
| Quét từ ảnh (Hunyuan3D), bộ `vo_phuc_*` cũ | nhanh | mép rách, nếp dính vào ảnh, vạt phải dựng lại | đã làm, bị chê |
| Nặn bằng số, tô màu tay (hướng C) | nhẹ, sạch | cứng, giống đồ chơi | đã làm, bị chê |
| Tripo dựng cả người mặc đồ | đẹp ở tư thế đứng | tốn điểm, áo dính liền thân nên vạt không bay, không thay áo được | không dùng |
| Asset mở (Sketchfab CC-BY, Quaternius CC0) | có sẵn | phải tải và xin phép; thân khác số đo; ít đồ Á Đông | để dự phòng |
| **Cắt từ chính thân, mô phỏng vải, nướng nếp vào ảnh; vạt chạy vải thật lúc đánh** | khít số đo, nếp thật, không tốn điểm, không vướng giấy phép ngoài, chạy lại cho nữ và kiểu khác | phải viết và chỉnh mã | **chọn** |

### Các bước (tự động, khoảng 4 phút mỗi người)
1. `may.py`: phình thân ra thành vỏ rộng, làm mượt cho mất múi cơ, chia ô đều, cắt mép (cổ chữ V, eo, cửa tay, gấu). Cho vải dư 6% rồi thả rơi bằng bộ mô phỏng vải của Blender: nếp gấp là do vải rũ thật, không vẽ. Nẹp cổ, đai, nút, bao tay, ủng dựng bám lên đó.
2. `nuong.py`: nướng màu, bóng khuất, chiều nếp từ lưới mịn xuống lưới gọn; chép trọng số xương từ thân; ghi danh sách điểm da bị che; xuất GLB.
3. `thu_tran_3d/tp_vai.js`: phần ôm người theo xương. Hai vạt và hai đầu đai là lưới hạt nối dây, đụng đùi, ống chân, mặt đất. Hình khối va chạm đo thẳng từ ống quần.

Chạy lại: `./chay.sh nam` hoặc `./chay.sh nu`; thêm màu áo: `./chay.sh nam 0.30,0.05,0.04` (đỏ, hệ tuyến tính). Cần `../tai/tnam.blend`, `tnu.blend` do `lam_goc.py` sinh. Ảnh ý tưởng: `ve_y_tuong.py`. Nhận ảnh chụp từ trang thử: `nhan_anh.py`.

| | nam | nữ |
|---|---|---|
| tam giác (phần theo xương + phần vải) | 12.820 + 2.448 | 10.438 + 2.448 |
| file GLB | 863 KB | 754 KB |

## 4. Đã kiểm
- Nam và nữ: chạy 56 động tác và chuỗi nối có trong `goc_dong.js`, mỗi cái 110 khung: vải không nổ, không văng xa quá 0,75 m khỏi hông, không lỗi số. Phép đo này **không** bắt được chỗ vải xuyên nhẹ; phần đó chỉ xem bằng mắt ở các dáng trong bảng ảnh.
- Phần vải tốn khoảng 1,5–2,2 ms mỗi khung cho một người, đo trên máy tính. **Chưa đo trên điện thoại.** Xa máy quay hoặc máy yếu thì phải giảm số bước hoặc tắt vải.

## 5. Chỗ còn xấu
- Mỗi vạt chỉ 13 x 9 hạt nên đùi có lúc đội vạt lên thành vòm, và ở thế thủ quần lộ ra khá nhiều (nữ rõ hơn).
- Vài vệt đen nhỏ trên lưng, tay áo khi nhìn gần: nếp vải tự cắt nhau lúc mô phỏng.
- Đầu đai hơi nhẹ, hay bay; có lúc xuyên qua nút hoặc chui vào vạt (thấy ở xuống tấn, xoay người).
- Cúi sâu: đai hở khỏi lưng, nhìn từ sau thấy khe.
- Xoay nhanh, chạy: mép vạt gấp góc nhọn, có lúc trông như giấy. Cổ lót của nữ nhô lên khi giơ tay chém xoay.
- Nằm ngửa: vạt trước đổ sang bên, lộ cả quần. Đúng vật lý nhưng chưa chắc đẹp.
- Nhìn thật gần: đáy cổ chữ V có vài răng cưa ở lớp lót; ủng trơn, thiếu chi tiết; mép dưới đai hơi sứt.
- Đầu húi cua của thân gốc không hợp áo cổ trang. Tóc là việc riêng, chưa làm ở đây.
- Áo không đổ bóng lên thân và ngược lại, vì trang trận chưa bật bóng đổ.

## 6. Đề xuất ghép vào mã chính (chưa sửa file nào của phiên chính)
`goc_nv.js` không phải sửa. Trang nào cần áo thì thêm:
```js
import { macTP } from './tp_vai.js';
await macTP(S, n, `nv/tp_truong_bao_${n.ai}.glb`);   // sau napNV; macTP(S, n, null) = cởi
// mỗi khung: n.giai(...) rồi n.vai(dt) như cũ. Nhảy cóc động tác thì gọi n.datLaiVai().
```
Màu theo thế lực: hiện phải nướng lại (75 giây). Khi có nhiều thế lực nên nướng thêm một kênh mặt nạ «vải chính» rồi nhuộm lúc chạy, dùng chung một file.

## 7. Cần người dùng quyết
1. Bộ thử này có đạt không, trước khi may năm kiểu kia.
2. Vải lúc đánh: để bay như hiện tại, hay nặng và ít bay hơn.
3. Nằm ngửa: để vạt đổ tự nhiên, hay giữ vạt phủ trên đùi.

Ghi chú: file nam may trước khi sửa một ngưỡng ở eo (`may.py`, 0,28 m thành 0,212 m; lỗi chỉ thấy ở nữ). Chạy lại `./chay.sh nam` sẽ ra bản hơi khác bản trong ảnh.

## 8. Sửa theo góp ý (2026-12-25, chiều)
Người dùng: «vai đang có vấn đề, áo quá to so với nhân vật». Đo ra:
- Đai nằm ở hông trên chứ không ở eo (nữ: nửa rộng thân 148 mm so với eo 113 mm), cộng các lớp thành 175 mm. Nay đai ở eo (`zd`), nửa rộng khoảng 140 mm.
- Vỏ áo cách thân 16-38 mm, bước làm mượt lấp hõm nách nên tay dính vào sườn, vai mất hình. Nay cách 8,5-20 mm; `keo_vao` kéo vải về sát ở chỗ lõm.
- Vạt: bớt xoè; hạt ghim theo xương `Spine` (eo) thay cho hông; vải nặng hơn (`NANG`, `CAN`, `TRAN` trong `tp_vai.js`); khoảng cách với đùi chỉ nới khi chân co (`k.co`); đầu đai mỗi khung tìm lại chỗ vạt dưới nó (`timLai`).
- Sau khi xoay người, vạt trước từng mắc bên đùi và không tự về. `goKet`: chỉ khi vừa xoay (`vuaXoay` > 1,3 rad), hạt lệch ngang quá 11 cm lúc chân đã yên thì tạm bỏ va chạm đùi và trượt về chỗ. Không gỡ ở thế tấn, vì chân dang rộng cũng lệch như vậy.
- Còn xấu: đầu đai quăn ở vài khung (rõ nhất ở nữ lúc ngã ngửa), vạt còn hở một phần đùi ngay sau cú xoay.
- Nằm ngửa: vạt nay phủ đùi (nữ còn lộ một phần quần). **Bài học khi may bộ sau: luôn đo `do_rong.py` (lớp nào rộng hơn thân bao nhiêu) và chụp cạnh thân trần trước khi báo đạt.**
