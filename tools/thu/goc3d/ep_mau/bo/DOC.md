# Bộ ép đòn dùng chung (2026-12-30), thay các script rời trong `../nom/`
Đọc trước: «Sổ lỗi khi dựng theo mẫu» cuối `../../KINH-NGHIEM.md`. Mỗi đòn chỉ cần một bảng số `mau/<id>.json`.
1. Trên tab YouTube gọi `LUOI(ts, cột, [x,y,w,h])` có thêm lưới 100 px (gốc x .2, y .12, 1044,25 px mỗi bề ngang khung hình). Đọc 15 đến 20 mốc: ngực, hông, cổ, tay, khuỷu, mũi kiếm, chân. `x` dương là phía người xem (bên trái nhân vật); chân sau trượt thì ghi `chan_sau` để mọi thứ tính theo chân sau.
2. `python nom1.py <id> <ra>` rồi `python ve_que.py <id> <ra>`: xem que trùng mẫu chưa.
3. `bash ep.sh <id> <ra>`: ép thân, rồi hai tay song song (khoảng một phút). Sai số dưới 20 độ là ổn; chỗ quay nhanh lệch tạm được.
4. `node ghi.cjs <id> <ra>`: ghi vào `thu_tran_3d/goc_ep.js` (đè đòn cũ cùng tên). `"bo"` trong bảng số: khung bỏ, nối thẳng, dùng khi có một khung giật lẻ.
5. `bash kiem.sh <id> <ra>`: đo bản phát lại nam và nữ; `python bang.py <ra> nam 2` ghép ảnh xem.
6. `node chay.mjs <ra> nam the.js id1,id2`: đo thẻ và chỗ nối; chữ ở `the_don.json`; `python the_don.py <ra>` ra `THE-DON.md`.
7. `DOAN=0..3 node chay.mjs <ra> nam chuoi.js a,b,c`: chạy chuỗi qua máy nối của game (chụp từng đoạn 40 khung, chụp hết một lần thì treo). `python vid.py` ra video.
## Bài học quét sát đất
- Tay phụ hay kẹt: cho nghiệm trực tiếp từ hướng xương làm điểm bắt đầu, góc không giới hạn vòng, phạt quay nhanh theo đường thẳng thay vì bình phương.
- Chân trước đưa xa quá (hông tới cổ chân gần bằng chiều dài chân) thì gối lật; kéo chân lại 10 đến 25 px.
- Mũi kiếm trên 60 m/s là quá nhanh: giãn các mốc quanh đó 0,01 đến 0,03 giây.
## Cổng trước khi gửi
`kiem.sh <id> <ra>` rồi `xem.sh <id> <ra>`, mở xem ảnh phóng to. Chi tiết: mục «CỔNG BẮT BUỘC» trong KINH-NGHIEM.md. Chỉ sửa tay thì chạy `GIUTHAN=1 bash ep.sh` (bỏ bước thân). `dotay.py <ra> <khung>...` dò vị trí tay phụ.
## Bàn nắn dáng và dây lưng
- `thu_tran_3d/nan_dang.html`: kéo điểm, ghim, chặn góc, gỡ xoắn từng khung; lưu vào kho trang, tài liệu `nan/<id>` trường `sua` (JSON). `goc_nan.js` là bộ giải (`khungSua(C, sua, i)` trả kênh khung i đã sửa), `goc_day.js` là dây lưng (`doKhop`, `lamDay`, tầm khớp ở `TAM`).
- Ảnh mẫu `thu_tran_3d/nan/mau_<id>.jpg` không commit (cắt từ clip).
- `thu_nan.js`: tự thử bộ giải. `day.js`: đo xoắn một đòn + ảnh có dây. `day_het.js` (DOAN 0..3): quét mọi đòn.
- Dây tay chân nối thẳng qua các khớp (theo nét người dùng vẽ), gai chỉ về cùi chỏ, đầu gối để thấy vặn; sống lưng vẫn dán trên da. Kênh `xr` `xl` = vặn thêm cẳng tay phải, trái (độ). Thanh Xoắn và bảng Xoắn chỉnh theo khớp (`XOAN` trong `goc_nan.js`); mũi tên ba trục đỏ x, xanh lá y, xanh dương z.
- Mốc dáng (2026-12-30): bàn nắn chia đòn thành khoảng 9 mốc (`chonMoc`: hai đầu, lúc chạm, rồi khung bị đoán sai nhiều nhất). `sua` giờ là danh sách mốc `{i, k, h}`, mốc chưa sửa thì rỗng; `khungSua` nối phần chênh giữa các mốc (nội suy giữ đơn điệu), không còn bán kính `r`. «Các mốc sau», «Cả đòn» dùng `themSua` (xoay chỗ sửa theo thân), chừa hai thế thủ đầu, cuối.
- Khoá và xoắn (2026-12-30, người dùng chốt): khớp ghim nằm phía trước điểm đang kéo thì từ nó trở về trước đứng yên hẳn (`khoaTruoc`, `chonKhoa`: chỉ cho đổi các đoạn nằm giữa). «Xoắn» là lăn MỘT đoạn xương quanh trục của nó (`N.xoan`, danh sách `DOAN`): hai đầu đoạn đứng yên, phần ngoài quay theo; bàn tay, bàn chân đang ghim thì khuỷu, gối đi vòng. Kênh `rk` `lk` = xoay gối quanh trục háng - cổ chân (độ).
- Chỗ đặt bàn chân trong đòn gốc có khi xa quá tầm với, kéo sẽ bị nuốt: `chanThat` đưa về chỗ đứng thật trước khi giải.
- Bản nháp của trang nằm ở khoá `nan2_<id>`; khoá `nan_<id>` cũ đã xoá theo lời người dùng.
- Nhìn góc xoay (2026-12-30): dải dẹt hai mặt dọc xương (mặt màu về phía cùi chỏ, đầu gối; mặt kia xanh dương), chọn đoạn thì khung nhỏ thành đồng hồ góc kéo được. Bản chạy trên máy lưu ở localStorage `nan2_<id>` (không có kho trang); thử thì mở `?thu=1` để không đụng bản của người dùng.
- Không còn khung ẩn (2026-12-30): đòn ép mẫu có dáng ở mọi khung 1/60 giây, cộng chỗ sửa lên trên thì giữa hai mốc đường gốc vẫn lộ ra (khuỷu nhảy 8 cm ở 0,38 s). `khungSua` giờ xét theo nhóm (thân, từng chân, từng tay): nhóm nào đã sửa ở một trong hai mốc bên cạnh thì đoạn đó nối thẳng dáng mốc với dáng mốc, tay nối trong hệ của ngực; nhóm chưa sửa giữ nguyên gốc.

## Ghi bản nắn vào đòn (2026-12-30)
- `thu_tran_3d/nan/<id>.json` = `goc` (đòn trước khi nắn, bàn nắn dùng làm nền) + `sua` (các mốc; `v` = đoạn sau mốc chạy nhanh gấp mấy lần). `bash ghi_nan.sh <id> <ra>` dựng khung dày, ghi `goc_ep.js`, in góc nhảy giữa hai mốc và khớp vượt tầm. Sau đó sửa `CHAM` trong `goc_dau.js` theo `cham` mới, chạy `kiem.sh`, `xem.sh`. Đòn đã nắn KHÔNG chạy lại `ghi.cjs`, mất chỗ nắn.
- Nối giữa hai mốc theo góc khớp: hướng bắp tay + phía gập khuỷu là một góc xoay so với ngực, độ gập khuỷu, góc vặn cẳng tay ĐO TRÊN XƯƠNG. Nối phần vặn thêm (xr, xl) là sai: cổ tay trái tự xoay theo lòng bàn tay có chỗ lật phía, từng giật 90 độ một khung.
- Kênh `vl` = góc vặn cẳng tay trái ghi thẳng (độ), bỏ cách tự xoay; nhờ vậy nam nữ giống nhau. Phải kiểm cả nữ: nam đạt mà nữ giật 48 độ.
- Nhịp: chỉ tăng tốc nhát đánh. Tăng cả đoạn hãm thì tay không cầm kiếm quay 43 độ mỗi khung; sau tay phụ dưới 30.

## Khớp háng, danh sách đòn, làm mượt (2026-12-30)
- **Háng** (`haR`, `haL`): kéo điểm háng thì hông dời, chân ghim đứng yên; đồng hồ chọn Gập / Dang / Xoay (`N.gocHang`, `N.xoan`).
- **Danh sách đòn**: `DON_NAN`, `gocDon(id)` trong `goc_nga.js` (30 đòn kiếm không soi gương; dáng khớp bản trong trận, lệch xa nhất 3,7 cm, đo bằng `nan_khop.js`). Đòn đã có tệp thì thêm id vào `nan/ds.json` (`don`, `mau`). `?don=<id>` mở thẳng.
- **Chọn đoạn + Làm mượt** thay cho «Sửa cho»: kéo chuột qua dải ảnh, Shift + bấm, hoặc «Chọn đoạn» rồi chạm hai khung. `lamMuot(C,sua,a,b,nhóm,N)`: hai đầu giữ nguyên, mốc giữa đi nửa đường về đường cong nối các mốc bên cạnh; chỉ làm phần đang chọn (chọn khớp tay trái thì chỉ tay trái). Đoạn đã làm ghi `m` ở mốc đầu đoạn. Nhịp cũng áp cho cả đoạn chọn.
- **Gỡ xoắn cả đòn**: `chay.mjs <ra> nam go_xoan.js <id>`: đưa từng mốc về trong tầm khớp rồi CỘNG phần gỡ vào đường gốc, nên giữ đường kiếm (chém xả chéo: mũi kiếm dời tối đa 7 cm). `ghi_nan.cjs` nay thêm được đòn chưa có trong `goc_ep.js`.
- Bài học: ngực quay ~120° trong nhát chém thì nối thẳng tay không cầm kiếm theo góc so với ngực làm tay văng nhanh hơn (58°/khung); để theo đường gốc rồi làm mượt nhẹ + giảm nhịp thì còn ~40°.
## Đủ một đòn, từ mẫu tới bàn nắn (mẫu: `kd_hat`, 2026-12-31)
1. Đọc mẫu 1/30 giây một khung, ghi bảng (`mau/kd_hat.py` sinh `kd_hat.json`). Mẫu đi tới nhiều thì thêm cột dời để chân trước đứng yên; chân sau bước thì đặt `bx` (px chân sau lúc đầu): cả hai chân được dời theo mẫu, thiếu `bx` thì chân sau đứng im như trước.
2. `nom1.py`, `ve_que.py`, `ep.sh`, `ghi.cjs`.
3. `TEN=_go node chay.mjs <ra> nam go_xoan.js <id>` rồi `node go_ghi.cjs <id> <ra>`: gỡ xoắn bằng bộ giải của bàn nắn, ghi `nan/<id>.json` và `ds.json`.
4. Tay phụ quay quá 40 độ một khung: bỏ bớt mốc ở đoạn đó rồi `lamMuot` nhóm `L` giữa hai mốc sạch (kd_hat: mốc 12, 21, 28; 78 còn 23 độ).
5. Đặt nhịp `v` từng đoạn, `ghi_nan.sh`, `CHAM` ở `goc_dau.js`, `kiem.sh`, `xem.sh`, bài kiểm trận.
6. Ảnh mẫu `nan/mau_<id>.jpg` + `.json` (`ty` = 1 / px một chiều dài chân, `x0`, `y0` là mép trái và mép trên tính bằng chiều dài chân).
7. Người vặn quá 55 độ hông hoặc 100 độ ngực: đặt `hgmax`, `bi` trong bảng số (xem `mau/kd_hat.py`); cột `dau`, `la`, `ra` từng mốc = hướng mặt, mũi chân trái, mũi chân phải (độ).
8. **Đòn quay trọn vòng, đòn có bước tới** (mẫu `mau/kd_xoay_chem.py`): bảng ghi thẳng `p` bằng đơn vị dài chân; `vong` = phần cộng thêm ở cuối đòn (`ra`, `la`, `qg` −360; `z`, `rz`, `lz` quãng tới). Nhát quay quá 22 độ một khung thì giãn thời gian đoạn đó khi ép, trả nhịp bằng `v`.
9. Cả chuỗi một lệnh: `bash dung.sh <id> <ra> '[[26,60,1.75]]' '[[63,79,["R"]]]'` (nhịp; đoạn nối thẳng theo khớp). `GIUEP=1` chỉ ghi lại, `GIUTHAN=1` chỉ ép lại hai tay.
10. Xem nhanh hai góc (vài giây): `TEN=_luoi node chay.mjs <ra> nam luoi.js <id>; python luoi.py <ra>`. Khung cho video: `vid_chup.js` bốn phần song song.
11. Đòn nhiều nhát: `cat` (giây cắt) và `chams` (giây chạm từng nhát) trong EP; `goc_nga.js` tự sinh `<id>_1, _2, _3` dùng lẻ.
12. Ghi bản người dùng nắn: chép `sua` từ `nan/luu/<id>.json` vào `nan/<id>.json`, rồi `bash ghi_nan.sh <id> <ra>`. Có điểm nhịp «Ra đòn» thì giây chạm lấy theo điểm đó (số điểm phải bằng số nhát thì `chams` mới đổi).
## 13. Trọng số khi dựng, video canh theo khung
- `node dat_w.cjs <id> '{"0":1,"35":0.55,"50":2.4}' '{"35":"tu","50":"danh"}'` sau `go_ghi.cjs`, trước `ghi_nan.sh`.
- `TEN=_v$d DOAN=$d node chay.mjs <ra> nam vid_chup.js <id>` (d = 0..3), `TEN=_vc node chay.mjs <ra> nam vid_canh.js <id>`, rồi `LAT=1 python vid_canh.py <id> <ra> <mp4>`: mẫu, nhìn ngang, nhìn trước, canh đúng khung. Cần `nan/mau_<id>.jpg` trước (`mau/anh_<id>.py`).
