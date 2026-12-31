# Bàn giao: nhân vật 3D cho trận (2026-12-27)

## BẮT ĐẦU TỪ ĐÂY (2026-12-31)
**Đã duyệt 2 đòn bám mẫu Shadow Fight:** `kd_quet_thap` (người dùng tự nắn), `kd_cheo_xuong`. Không động lại nếu người dùng không yêu cầu. **Người dùng đã nắn xong `kd_hat`** (KIEM07, 1,20 s, khung 0-85, mười mốc; nam nữ không khớp nào vượt tầm): coi như duyệt. Còn một bản nháp họ thêm mốc khung 25 sau đó, `nan/luu/cu/kd_hat_them_khung25.json` (không commit), hỏi rồi mới dùng. **Nợ:** da sườn dưới nách phải răng cưa khi tay kéo chéo qua ngực (trọng số da, `goc_vai.js`), sửa thì phải xem lại mọi động tác. Các đòn khác vẫn là bản tạm.

**Đã duyệt thêm: `kd_xoay_chem`** (KIEM06, xoay người chém ngang, 1,70 s, chạm ở 0,54 s). Người dùng duyệt tám dáng que, dáng 5 và 7 tay kiếm duỗi thẳng. Hông vươn tới xa nhất 1,67 m rồi đổi chân về, kết thúc cách chỗ cũ khoảng 1,1 m (mẫu hơn 2,3 m). Dừng ở thế thủ đảo khoảng 0,9–1,3 s, sau đó 0,4 s đổi chân về thế thủ thường; nối combo thì rời ở thế đảo. Chưa gắn vào chuỗi bấm của trang đánh.

**Vừa dựng, chờ duyệt: `kd_bo_quet`** (KIEM02, bổ xuống rồi quét ngang hai nhát, 1,95 s, chạm lần lượt ở `chams`). Mười dáng que đã duyệt, kiếm tay phải. Tiến khoảng 0,6 m (mẫu khoảng 0,9 m). Bảng số `mau/kd_bo_quet.py`; ép lại: nhịp in bằng `python mau/kd_bo_quet.py nhip`, đoạn nối `[[38,47,["R"]],[131,156,["L"]]]`.
**Chỗ cắt (`cat`, `chams`):** đòn nào có `cat` thì `goc_nga.js` (khối `CAT`) tự sinh `<đòn>_1`, `_2`, `_3` để dùng lẻ, có đoạn vào thế và thu về riêng; ghép liền nhau thì máy nối rời ở chỗ cắt, không về thế thủ. Nắn đòn gốc thì nhát lẻ đổi theo. Đã khai trong `DAM_KIEM` (đòn mới phải thêm vào đây, không thì bị coi là động tác trúng đòn). Chưa gắn vào chuỗi bấm của trang đánh.
**Góc nhìn trong trận:** địch bên phải màn hình thì các đòn này thấy lưng nhân vật (mẫu quay ngực ra vì cầm tay trái); địch bên trái thì thấy ngực.

**Bước kế:** chờ duyệt KIEM03 `kd_bo_rap`, rồi đòn kế trong `thu_tu` của `the_don.json`, gửi dáng que trước.

**Lưu bản nắn:** bấm Lưu mới ghi vào `thu_tran_3d/nan/luu/<đòn>.json` (máy chủ `may_chu.py`, đường `/luu_nan`; bản trước giữ ở `luu/cu/`; không commit). Sửa chưa lưu chỉ là nháp trong trình duyệt đó; KHÔNG tự ghi đè (người dùng dặn). Trang trên mạng lưu ở kho của trang, tách với file này. Lấy bản người dùng nắn: đọc file đó, chép `sua` vào `nan/<đòn>.json`, chạy `ghi_nan.sh`. **Sửa cả đoạn:** chọn đoạn, bật nút, sửa một dáng; «Dựng lại» nối thẳng giữa các dáng chính, «Giữ đường cũ» cộng chỗ sửa mạnh dần; «Giữ dáng này» ghim dáng giữa (cờ `n`, vạch xanh); thanh Ngực, Hông hiện khi không chọn điểm nào.

**Bàn nắn (2026-12-31):** chọn xương rồi kéo thân xương (dời cả xương) hoặc kéo một đầu mà không mất chọn; hiện góc với xương liền trước; ô giây của đoạn (đổi thì co giãn theo tỉ lệ); thanh tiến độ trên dải ảnh; «Tự mượt hai bên» (mốc tự mượt có `t:1`, vòng đỏ rỗng; mốc nắn tay không bị đụng); nền tối hơn, sàn rõ, camera không xuống dưới sàn. Thẻ đòn chưa hiện trong bàn nắn.

**Người dùng dặn:** không gọi agent soát; đòn lẻ không di chuyển nhiều; chưa đưa vào game; không sửa `demo/xem/`; hỏi trước khi tiêu điểm Tripo hoặc tải file.

**Chưa kiểm:** ba trang trên mạng sau lần cập nhật cuối (bàn nắn, thử hai người đánh, xem động tác) và điện thoại thật.
**Còn nợ:** đùi phải gập quá giới hạn ở `kd_cheo_xuong` 0,25 s (nam 129, nữ 135 / 122) và `kd_quet_thap` (126), đã duyệt nên không gấp; đòn tay không, đao, côn chưa vào danh sách bàn nắn; khoảng 14 đòn kiếm cũ lệch mẫu và 222 động tác cũ còn khớp vượt hơn 10° (`ep_mau/bo/xoan_moi_don.txt`).

**Chỉ thêm hoặc sửa một chiêu thì đọc `HUONG-DAN-CHIEU.md` là đủ.** Việc khác: đọc file này rồi `KINH-NGHIEM.md` trước khi làm. `NHAT-KY.md` là lịch sử dài, chỉ `grep`. `DOC.md` là cách dựng thân, xương, màu. Áo: `trang_phuc/THIET-KE.md`.


**Thế thủ và kiếm (2026-12-30):** đã hạ thế thủ kiếm và tay không (đao, đi, lùi theo cùng; côn, thương giữ cũ), làm lại `kd_quet_giua`, `kd_quet_giua_t`, `kd_xoay`, `kd_xoay_t` bằng `laoQuet`, `thanXoay`, `vongXoay` trong `goc_trai.js`. Cách làm: KINH-NGHIEM.md mục cuối. **Đấm, chưởng:** 11 đòn làm lại trong `goc_dam.js`. Kế: nhóm kiếm «cần sửa», rồi động tác mới trong DANH-SACH-HOC-SF.md.

**Kiểm xương khớp (2026-12-30):** `kiem_xuong/README.md`. Khung dùng được nhưng còn hỏng: cổ chân lệch trước 3 cm, gối và khuỷu bẹp khi gập sâu, cổ tay gập quá mức ở côn/thương, hở háng khi ngồi khoanh. **Đã sửa cả nam nữ bằng `goc_khop.js` (lúc nạp), trừ cổ tay côn/thương**; làm cổ tay thì gỡ luôn khung giật ở `th_do`, `cn_chi_troi`.

**16 đòn kiếm đơn dựng lại (2026-12-30):** `goc_kiem_c.js`, mốc chạm trong trận ở `CHAM` (`goc_dau.js`), video so `tai/kiem_so_mau.mp4` (không commit). Còn: 6 đòn xoay, 3 đòn rạp `sf_`, `dam_ba`, `kk_nhe`, `kd_nen_dau`; bộ đao vẫn theo bản 2D cũ.

**Tay không đứng chân trái trước (2026-12-30):** mọi khung tay không được soi gương khi hiện (`r.guong`, `soiGuong` ở `goc_nv.js`), tay phải là tay lực như mẫu. 11 đòn ở `goc_dam.js` dựng lại theo khung mẫu dày; video so: `tai/dam_chuong_so_mau_2.mp4` (không commit). Nợ: đổi kiếm sang tay không trong trang xem bị đổi chân đột ngột; rút, cất kiếm chưa lật; «Song chưởng» mẫu là một tay.

**Chấm kho so với Shadow Fight (2026-12-30):** `CHAM-KHO.md`: 299 động tác, đạt 171, cần sửa 99, làm lại 23, bỏ 6 (chấm dáng qua 8 khung hình, chưa chấm độ mượt). Yếu nhất: thế thủ gốc `thu`/`thu_quyen` đứng thẳng chân hẹp, nhóm đấm/chưởng, quét và xoay kiếm. Sửa điểm ở `sf/cham.txt` rồi chạy `sf/cham.py`; chụp lại kho bằng `sf/chup_kho.mjs`. Chưa sửa động tác nào.

**Danh sách học từ Shadow Fight (2026-12-30):** `DANH-SACH-HOC-SF.md`, 359 dòng theo 20 nhóm, có link đúng giây, vai trong combo, dáng đầu và dáng cuối, 20 chuỗi mẫu. Bản có dải khung hình: `tai/hoc_sf.html` (chỉ ở máy). Sửa ở `sf/*.txt` rồi chạy `python sf/dung.py`. Chưa đối chiếu với kho đang có; chờ người dùng chọn loại dựng trước.

## Đang ở đâu
- Có một nam, một nữ (Tripo nguyên màu, xương Blender) và **77 động tác** trên trang xem: đòn kiếm, đỡ né, trúng đòn, ngã, dậy, đi, chạy, 20 đòn quyền cước, 10 đòn chỏ gối chưởng; thêm các chuỗi nối đòn.
- Người dùng đã xem một lượt (42 ghi chú) và một đợt góp ý nữa, đã sửa cả hai. Nhận xét sau đợt 2: **«Đã khá hơn nhiều»**. Từng đòn sửa đợt 2 chưa được đánh Đạt lại.
- 10 đòn chỏ, gối, chưởng, nhảy đấm, đấm đất, lướt đấm (2026-12-27) làm thử quy trình **có người soát** (mục dưới). Người dùng đã xem, chỏ bổ sửa xong được chốt «ổn».
- Mới là bản xem. **Chưa đưa vào game.**

## Xem và nhận ghi chú
- **Bàn nắn dáng** (2026-12-30): `thu_tran_3d/nan_dang.html`, trang https://claude.ai/artifact/RGGcM8PFEuwhNGQYiTbGjG (slug c47d1aa2-9ab3-437c-affd-2c609044867f). Người dùng bấm Lưu thì chỗ sửa nằm ở kho trang, tài liệu `nan/kd_quet_thap`; đọc về rồi áp bằng `khungSua` (goc_nan.js) và ghi vào goc_ep.js. Bước ghi về game chưa viết.
- **Quét sát đất đã ghi bản người dùng nắn** (2026-12-30): nguồn `thu_tran_3d/nan/kd_quet_thap.json`, ghi bằng `ep_mau/bo/ghi_nan.sh` (cách làm ở `ep_mau/bo/DOC.md`). Còn: háng phải gập 126/122 độ lúc thấp nhất.
- **Chém xả chéo đã gỡ xoắn** (2026-12-30): nguồn `thu_tran_3d/nan/kd_cheo_xuong.json`, **người dùng đã duyệt**. Bàn nắn nay có khớp háng, danh sách 30 đòn kiếm, chọn đoạn + Làm mượt. Còn: gập đùi phải 129°/122 (nữ 135) ở 0,25 s; đòn tay không, đao, côn chưa vào danh sách.
- Nợ xoắn đo bằng dây lưng: `ep_mau/bo/xoan_moi_don.txt`, 300 động tác nam, 78 sạch (mã khớp, góc lớn nhất, số khung ở 30 khung/giây).
- Trên máy: preview `tran3d`, `http://localhost:8813/xem_dong_tac.html`.
- Từ xa (riêng tư): https://claude.ai/artifact/1KtvLAAPVcP8iBmAsSA6xT, slug `02a36266-d1b0-439f-a5cc-5e847b3d8fbc`. Cập nhật bằng `publish_files`: `index.html` = `xem_dong_tac.html`, các file khác giữ nguyên đường dẫn; lấy `base_version` bằng `get_artifact` ngay trước đó.
- Ghi chú của người dùng: `db_list`, collection `nhan_xet` (id = id đòn; `d`: dat / sua, `g`: lời, `t`: giờ). **Đọc kho này đầu mỗi lượt**, người dùng hay ghi thêm mà không nhắn.
- Sửa đòn xong: thêm một dòng `[giờ ms, 'id id …']` vào danh sách `DA_SUA` trong trang để hiện «Đã sửa, xem lại».
- Không đổi id đòn và khoá `thth_nhan_xet_dong_tac_1`: ghi chú gắn vào đó.

## File (`thu_tran_3d/`)
| File | Việc |
|---|---|
| `goc_nv.js` | nạp nhân vật, `nv.giai(khung)` đặt xương |
| `goc_trai.js` | đòn kiếm lấy đà từ bên trái (`TRAI`), bảng `TRO` đòn gốc → bản trái; chỗ nối tự chọn (`ben` trong `goc_2d.js`) |
| `goc_vai.js`, `goc_tay.js` | khớp vai + chia độ xoắn; ngón tay cầm chuôi, nắm đấm, thả lỏng |
| `goc_chieu.js` | sáu đòn kiếm lớn lô 1 (`CHIEU`): đâm ba, xoay lướt, phi xoay đâm, bổ kiếm khí, gồng lực trảm, nện đầu. `hai` = tay trái nắm chung chuôi (IK trong `goc_nv.js`), `bay` = bay ngang + lăn quanh trục thân |
| `goc_2d.js` | đòn kiếm (`HAI` từ 2D, chỉnh ở `LUC`, tay ở `tay3`), nối đòn (`CUA`, `NOI`), `dienDon` |
| `goc_di.js`, `goc_nga.js`, `goc_quyen.js` | đi chạy lùi; trúng đòn, ngã, dậy; đấm đá |
| `goc_vo.js` | vỏ kiếm ở hông trái, lưỡi đi qua miệng vỏ khi rút và cất |
| `goc_can.js` | 10 đòn cận chiến đặt tay bằng mốc thời gian + kênh (đầu file ghi nghĩa từng kênh), không phải người thật quay |
| `goc_tranh.js` | miếng né để kiếm không xiên người |
| `tp_vai.js`, `goc_xuong.js`, `goc_kiem.js`, `goc_vet.js` | áo, hiện xương, kiếm, vệt kiếm |
| `do_dong_tac.html` | **soi, đo, quay** (bảng khung, cận tay, xoắn, giật chân, trượt) |
| `do_xien.html`, `do_noi.js` | đo kiếm xiên người; đo nối đòn, tốc độ tay |
| `goc.html`, `goc_don.js`, `goc_dong.js` | bản thử cũ, giữ để so |

## Quy trình soát (thử 2026-12-27; người dùng cho dừng 2026-12-28: tốn mà không ổn hơn, không dùng nữa)
1. Làm xong lô, giữ một bản đóng băng (`goc_can_v1.js`, xoá sau) để so.
2. Quay chậm 3 góc, ghép mỗi đòn mỗi góc một bảng 12 khung, giao một Sonnet xem và nhặt lỗi (kèm giây, mức nặng nhẹ).
3. Mình kiểm từng lỗi bằng số đo hoặc phóng to, chỉ sửa lỗi xác nhận. Phần Sonnet không thấy được (trượt chân, tốc độ tay, xoắn bắp) thì tự đo.
4. Cho chính Sonnet đó soát lại, xem khung liền nhau, lặp tới khi không còn lỗi nặng. **Sửa thêm sau lượt soát thì phải soát lại**, không gửi bản chưa soát. So với cả bản đầu: đòn chỏ bổ từng bị sửa tệ đi vì nghe Sonnet. Quay hai bản cạnh nhau bằng `QUAY2` trong `do_dong_tac.html`.

## Còn sót (đã biết)
- Chỏ và gối: cổ tay chậm hơn mốc 30 m/s là đúng (khuỷu, gối mới là chỗ đánh). Chưởng 21, song chưởng 16, lướt đấm 19 m/s: vẫn chậm hơn đấm thường.
- Tay lật nhanh (trên 45 độ trong 1/120 giây, đo nam 2026-12-27) ở đòn cũ: đá liếm bắp trái 117, đâm cắm tay phải 165, nhảy hất 134, trúng đòn lộn 125, bật dậy 100. Chưa xem từng cái: có cái chỉ là vung kiếm nhanh. Cách chữa: `muot` trong `goc_can.js`.
- Gối bay: bàn chân trái trượt 21 mm trong một khung.
- Lướt đấm: nắm đấm nhìn hơi lỏng ở góc chéo trước.
- Chạy: chân phải trượt tới 56 mm trong một khung lúc chạm đất (nam).
- Tiến / lùi thủ thế: gối nam còn nhấp 1–2 khung. Người dùng nói trong game chỉ cần thế thủ gốc cộng di chuyển chân.
- Kiếm chạm người một khung: `noi_5` nam 49 mm, `noi_9` nam 28, `noi_4` nữ 22, `di_kiem` nữ 8.
- Áo: người dùng chê to so với người, đã may lại nhưng chưa duyệt; chưa đo lưỡi kiếm với vạt áo. Còn 5 kiểu áo chưa may.
- Khớp ngón trỏ nữ hơi mẻ khi nhìn gần.

## Việc tiếp
1. Chờ góp ý từng đòn của đợt 2, sửa theo kho ghi chú.
2. Áo: người dùng chưa chọn hướng; hỏi khi tới lượt.
3. Lô 1 xong 2026-12-27 (4 đòn trái + 6 đòn kiếm). Lô 2 xong cùng ngày: nện cả cây, xoay chéo liên hoàn, xoay né, hai thế thở cầm kiếm (`goc_chieu.js`); hai thế thở tay không, vận khí, xoay đấm lưng tay, chưởng một tay (`goc_can.js`, `lap` = đoạn lặp, `xo()` = xoay cả tư thế). Lô 3 xong cùng ngày: đi hùng hổ (`goc_di.js`); rút, cất kiếm (`goc_can.js` + vỏ ở `goc_vo.js`, vỏ hiện chỉ có trong hai động tác này); chưởng hai tay, kết ấn, điểm chỉ, ôm quyền chào, quỳ thở dốc, uống đan, ngồi vận công (`goc_can.js`). Phần 1 đủ. Lô 4 xong cùng ngày: trúng đòn từ trái, phải, sau, vào bụng, đầu, chân; hất tung rồi rơi; bị phá thủ; đỡ nặng trượt lùi; đứng khi máu thấp (`goc_nga.js`, mã `tr_*`, chạy được cả khi cầm kiếm lẫn tay không). Lô 5 xong cùng ngày: quay người, phóng ám khí, túm áo, đầu hàng, lộn tới, lộn sang bên, bị quật (`goc_nga.js`); quật qua vai (`goc_can.js`, tay không); bỏ chạy (`khungBoChay` trong `goc_nga.js`, ghép dáng chạy sẵn có); gạt phản đòn, thắng thu kiếm (ghép từ động tác có sẵn, `NOI` có `ghep: 1` trong `goc_2d.js`). Phần 2 đủ, trang xem 128 động tác. Lô 6 xong cùng ngày: đao đủ 27 động tác (`goc_dao.js`). Mỗi đòn đao lấy một đòn kiếm đã duyệt làm gốc, `lucDao()` đổi nhịp và dồn thân; hình đao ở `lamDao()` trong `goc_kiem.js`; `vuKhi(id)` trong `goc_2d.js` cho biết cầm gì (động tác chung giữ vũ khí đang cầm). Làm lại cùng ngày cho nặng (người dùng: «gần như không khác kiếm»): `goc_nang.js` tính lực kéo từ vận tốc quay của lưỡi (`nang`: vặn ngược trước nhát chém, bị kéo theo sau nhát chém), thế vác đao bên vai (`theVac`), tấn rộng và thấp hơn, lưỡi to hơn, thêm 3 đòn riêng (`dao_quan_dau`, `dao_cuon`, `dao_keo`). Chỉnh từng đòn bằng `nang: {...}` trong `goc_dao.js`. Lô 7 xong cùng ngày (người dùng hỏi «đao chỉ là đòn nhặt lại của kiếm?»): 8 đòn đao dựng từ đầu trong `goc_dao_rieng.js` (bảng khung 3D, tay đặt bằng hướng, `ti` = tay trái tì sống đao, `hai`, `lat`), bỏ 6 đòn không hợp. Bài đo dùng lại ở `do_phu.js`. Lô 8 xong 2026-12-28: sửa chỗ yếu của đao (kéo đao chạy thật, số tám, bớt đứng khựng cuối đòn bằng `giu`), chốt phong cách từng binh khí ở `PHONG-CACH-VU-KHI.md` (đọc trước khi dựng vũ khí mới), vẽ thương, côn, chùy, chủy thủ, bút, quạt, cung ở `goc_vukhi.js`, 10 động tác thương hai tay ở `goc_can_dai.js` (đặt bằng chỗ hai tay nắm P, G; `goc_nv.js` lo phần còn lại). Trang xem 170 động tác. Kế: côn (đổi chỗ nắm vào giữa cán, đánh hai đầu), rồi đoản, chùy, cung. Làm tiếp theo lô 10, thứ tự và quy trình hai Sonnet ở `DANH-SACH.md`.
Lô 9 xong 2026-12-28: 10 động tác côn (`goc_con.js`), hai Sonnet soát hai lượt; phân tích kiếm Nhật, quạt, song kiếm ở `PHONG-CACH-VU-KHI.md` (chưa dựng, chờ người dùng chọn thứ tự; song kiếm chưa có võ kĩ nào). Còn yếu ở côn: đuôi côn lướt chạm người 1 đến 2 khung ở múa, xoay trên đầu; điểm côn và thọc sau nối thẳng sang trúng đòn thì chân trượt 17 đến 26 cm.
Lô 10 và 11 xong 2026-12-28: 19 đòn đá (`goc_da.js`, `goc_da_b.js`), số 1 đến 19 trong danh sách 120 ở `HOC-SHADOW-FIGHT.md` mục 0.7; hai Sonnet soát hai lượt. Người dùng đã chốt: dựng lần lượt theo lô 10 ở mục 4, không chờ duyệt. Còn yếu ở đá: đang quét hai vòng mà trúng đòn nhẹ thì chân trượt 60 cm; đá hai chân nằm sấp dậy hơi chậm; tay chống lúc trượt sàn còn cách đất 12 đến 15 cm.

Lô 12 và 13 xong 2026-12-28: 14 đòn kiếm (số 37 đến 50, `goc_kiem_a.js`, `goc_kiem_b.js`) và 6 thân pháp (30 đến 34, 36, cầm vũ khí nào cũng dùng được); hai Sonnet soát hai lượt. Số 28, 29, 35 cần đạp tường: làm khi có tường trong cảnh. Số 36 mới bay với kiếm trong tay; kiếm lơ lửng hai bên chờ máy «rời tay». Còn yếu: cổ tay vong_dau, quy_hat xoay 65 đến 80 độ trong 1/120 giây; bước xoay sát đất chân lướt 8 đến 13 cm mỗi khung; lộn trên không bị trúng đòn giữa chừng thì chân trượt 16 đến 30 cm. 
Lô 14 và 15 xong 2026-12-28: 10 đòn đao (51 đến 60, `goc_dao_sf.js`), 10 đòn thương (61 đến 70, `goc_thuong_sf.js`). Lô 16: phóng thương (71) và 11 đòn côn (72 đến 82, `goc_con_sf.js`), có **máy rời tay**: kênh `roi` (0..1 cây tự bay), `ox oy oz` = tâm cây tính từ chỗ đứng, `oe oa` = góc, `wp` / `wl` = tay phải / tay trái có bám không; `goc_can_dai.js` tạo `r.roi`, `goc_nv.js` đặt cây, `goc_2d.js` trộn khi nối đòn. Còn yếu: cẳng, bàn tay trái lật hơn 100 độ trong 1/120 giây ở vài đòn giơ cao rồi bổ (cam_xuong, dap_nay, nhay_dam); chân đao, thương trượt 7 đến 11 cm lúc xoay. **Kế: vật, quật 20 đến 27, rồi đoản 83 đến 92.**

Lô 17 đến 20 xong 2026-12-28, hết phần vũ khí trong danh sách 120: 10 đòn song chủy (`goc_ngan.js` máy vũ khí ngắn và đôi, `goc_doan_sf.js`), 7 đòn chùy (`goc_chuy.js`, dùng máy cán), 7 đòn song kiếm và 5 đòn song phiến (`goc_doi_sf.js`), 4 đòn kiếm Nhật có vỏ và 3 đòn phi đao (`goc_nhat_am.js`, `goc_vo_nhat.js`), mỗi loại một thế thủ. Không qua Sonnet soát, chỉ đo bằng máy; chờ người dùng xem. Người dùng bỏ số 74, 75, 81 (tung côn, đá côn dưới đất, bổ ra sau); mình bỏ thêm 108, 114, 120 vì cùng lý do. Tốc độ trận chốt 100%. Đã sửa gối cho đao `dao_bo_rap`, `dao_bo_dai`, `dao_moc_chan`. **Còn yếu:** lúc nhảy vung chùy (`cy_nhay_vung`) cán sát người một khung ở giây 0,73. 

Lô 21 xong 2026-12-28: 8 đòn vật, quật hai người (20 đến 27, `goc_vat.js`), trang xem tự hiện người thứ hai. Trong danh sách 120 chỉ còn 28, 29, 35 (cần tường). **Còn yếu:** bàn tay người bị xoay nhanh một khung lúc chạm đất; đưa vào trận phải truyền `r.cap` cho đối thủ; bị quật ra sau lưng thì đứng dậy còn quay lưng lại người đánh, trận phải cho quay người. **Đứng dậy (người dùng chốt 2026-12-28): do người điều khiển chọn, không gắn theo đòn.** Không làm gì thì nằm im; vuốt lùi: lăn lui `tr_lan_lui`; vuốt tới: lăn tới `tr_lan_toi`; bấm hành động: bật dậy `tr_bat`; để yên `DOI_DAY` giây (tạm 2) thì tự dậy `tr_day`. Bảng `DAY` ở `goc_nga.js`; người đang đánh: `dienDon().day(h)`; người bị quật: `theoBi`, `khungBi` (`goc_2d.js`). Bấm sớm lúc còn rơi thì nhớ, chạm đất mới dậy. Vuốt tính theo hướng trên màn hình nên lăn đúng phía ngón tay dù đang quay mặt hướng nào. `tr_guc` (gục hẳn) không tự dậy. Nằm sấp tạm chỉ có `tr_chong` cho cả bốn cách. **Kế tiếp:** chờ người dùng xem và ghi nhận xét.
Đang chờ người dùng chọn tốc độ cả trận: video thử 100 / 80 / 65% (`tai/thu_toc_do.mp4`, không commit).
4. Đưa vào trận 3D và đo trên điện thoại thật: **chỉ khi người dùng bảo.**

## Người dùng đã chốt
- 3D chỉ dùng trong chiến đấu, không cần theo nét 2D. Nhân vật trong trận bé, không cần quá chi tiết.
- Dùng bản Tripo nguyên màu, không tự nặn hay tô lại.
- Làm nhiều động tác rồi nhận xét dồn trên trang xem.
- Tripo còn 100 điểm: hỏi trước khi tiêu, không mua gói hay điểm. Tải file mới cũng hỏi.
- Không sửa màn 2D (`demo/xem/`), phiên khác đang làm.
- Mỗi việc xong: gửi video kèm GIF, cập nhật trang, tài liệu, `TODO.md`, commit và push, rồi dừng chờ góp ý. Chỉ commit file mình đổi.

## Giấy phép phải kiểm trước khi phát hành
Tripo gói miễn phí (thân); Universal Animation Library 2 (CC0); Ohio State mocap (CC BY 3.0, phải ghi tên). Nguồn: `thu_tran_3d/dong_that/NGUON.md`.

## Trang thử hai người đánh (2026-12-28)

`thu_tran_3d/dau_2nguoi.html` (hình, thao tác) + `goc_dau.js` (máy trận, luật; không đụng giao diện). Chưa nối game. Mở `http://localhost:8813/dau_2nguoi.html`.

- **Hệ toạ độ:** máy khung không chịu được người đã xoay sẵn, nên mỗi người giải khung ở gốc rồi mới đặt ra sân bằng `{ x, z, h }`; `neo()` đặt lại hệ sau khi quay người, bị quật xong. Vật: tính người bị trong hệ người đánh (`neoCap`) rồi đưa cả hai ra sân.
- **Trúng đòn đo bằng hình:** lưỡi kiếm, bàn tay, bàn chân đi đủ nhanh và quét trúng thân. Phải quét cả đoạn đường giữa hai lát: mũi kiếm có lúc đi 0,5 m mỗi lát nên xét từng điểm thì xuyên qua. Tên đòn có đuôi `_t` (bản lấy đà trái) phải bỏ đuôi trước khi tra bảng `DON`.
- **Giữ đỡ** = dừng đồng hồ của riêng người đó ở `GIU` giây. Hình khựng lúc trúng = dừng đồng hồ cả hai.
- **Số tạm (chưa chốt):** `CF`, bảng `DON` (máu, Thế, kiểu ngã). Trúng đòn thường có giật người; luật ở the_gioi/122 chốt cho trận nhìn từ trên là không khựng, phải hỏi khi nối game.
- **Máy đối thủ:** `mayNghi` chấm điểm từng việc rồi chọn, không qua `CN` vì là phản xạ trong trận.
- **Còn thiếu:** đòn của các vũ khí khác, bước ngang, hai người cùng túm nhau, áo, tiếng; đứng dậy sát người kia thì hai bên trượt nhẹ ra.

### Tầng khinh công và hiệu ứng (2026-12-28, bản hai)

Người dùng xem bản đầu: «khá thường dân»; muốn bay nhảy như chim, đòn nhanh mạnh, đánh bay xa, lướt đi lướt đến, nhảy cao vút, có effect. Nhảy đá xấu nên đã bỏ khỏi bộ đòn (`da_bay_thang`, `q_goi_bay`, `q_da_ngang`).

- **Không dựng động tác mới**: `goc_dau.js` thêm độ cao `y`, `vy` và quãng `v` cho cả người, dáng lấy từ kho. `CHAM` = giây chạm của từng đòn; `nhipDon()` chỉnh vận tốc mỗi lát để đúng giây đó thì vừa tầm, địch chạy hay bay thì bám theo; còn xa thì giữ dáng bay (nhịp .12).
- **`KHONG`** = đoạn rời đất của động tác: còn trên cao thì động tác chậm lại, vừa kịp lúc đáp. Nhờ vậy `tr_van`, `tr_khong`, `tp_khong_sau`, `kn_nhay` dùng được với mọi độ cao.
- **`bay: [ngang, lên]`** trong `DON`: vận tốc đánh bay. Địch đang bị hất tung thì bấm tiếp là bay theo, đập xuống đất.
- `dienDon().cat(id)`: cắt ngang sang động tác khác ngay (đang trên không thì bổ xuống, thu đòn thì chuyển sang đỡ).
- **`goc_hieu_ung.js`**: hạt, vòng sóng khí, chớp, vệt khí (đường cong Catmull-Rom qua mốc 1/120 s), tàn ảnh (chụp ma trận xương), nứt đất, rung và nhấn máy quay. Chỉ vẽ, không biết luật.
- Áo `tp_truong_bao`: `n.vai()` phải gọi SAU khi đặt người ra sân, gọi ở gốc thì vạt áo nằm lại giữa sân.
- Số tạm mới trong `CF`: g, nhay, voi, luot, xaLao, masat, nhanh.

### Chiêu «Lướt chém ba nhát» và dải kiếm khí lớn (2026-12-29)
- Cầm kiếm, nút «Chiêu» hoặc phím I. Lướt xuyên qua địch ba lần: quét ngang, chém lên hất tung, bổ từ trên xuống. Hồi 8 giây, tổng 33 máu (số tạm: `CF.tamChieu, qua`, bảng `CHIEU`).
- Địch đỡ được nhát đầu thì phá chiêu, né kịp thì hụt và hết chiêu. Đang ra chiêu thì không bị đánh trúng.
- `goc_dau.js`: `raChieu, nhat, buocChieu`. Mỗi nhát là một động tác có sẵn, chia ba đoạn thu thế, lướt, đà cuối; vị trí đặt thẳng theo đường tính sẵn nên không qua `nhipDon` và `bayRoi`. Thêm chiêu mới: thêm một mục vào `CHIEU`, gọi bằng `raChieu(f, mã)`, thêm lệnh ở `lenh()`.
- `goc_dai_khi.js`: dải khí. Lưới 128 x 10 ô mọc theo giây, tâm nằm giữa hai người, một lớp vẽ, nhiễu từ một ảnh tự sinh. `vong` trong `CHIEU` chỉnh độ nghiêng, bán kính, bề rộng, góc cung.
- Cảnh tối đi khi ra chiêu (`HU.toi`). Trang mở sẵn ở vũ khí Kiếm.

### Tuyệt chiêu «Cự kiếm» (2026-12-30, thay «Mưa kiếm»; mã vẫn là `mua_kiem`, lệnh 'mua')
- Nút «Cự kiếm» hoặc phím O, hồi 15 giây. Giơ kiếm chỉ trời 0,62 giây, một thanh kiếm 4,3 m hiện dần trên đầu địch, kèm vòng báo trên đất; chém tay xuống là CHỐT chỗ rơi, 0,3 giây sau kiếm rời chỗ treo, rơi 0,18 giây, cắm lún 0,42 m, đứng yên 0,35 giây rồi tan từ chuôi. Trúng một lần 30 máu, 60 Thế, văng xa (số tạm, bảng `CHIEU.mua_kiem`).
- Đỡ: mất 60 Thế, lọt 4–5 máu, bị đẩy lùi. Lộn né hay lao ra tới khoảng 0,1 giây sau lúc chém tay thì thoát; bán kính trúng 0,9 m. Đánh trúng người đang tụ thì vỡ chiêu, kiếm tan. Địch đang nằm thì không trúng.
- `goc_dau.js`: `vaoMua, buocMua` quyết chỗ rơi, giờ rơi, sát thương. `goc_mua_kiem.js`: chỉ vẽ (thanh kiếm kèm quầng, vệt rơi, vòng báo), mỗi người một thanh; sóng, nứt, bụi ở `goc_hieu_ung.js` (`kiemCham`). Máy quay chừa chiều cao theo `HU.kiemCao`.
- Hồi chiêu nay riêng từng chiêu: `f.hoi[mã]`. Đòn có `day`, `khung` thì đẩy nhẹ và khựng ít (dùng cho đòn trúng liên tiếp).

### Chiêu «Chưởng» tay không (2026-12-30)
- Nút «Chưởng» (chỉ khi tay không) hoặc phím I, hồi 8 giây. Dồn khí ở hông 0,42 giây, đẩy hai chưởng (động tác sẵn `q_chuong_hai`, bảng `CHIEU.chuong.nhip` ép giờ), luồng bay 20 m/s, xa 7 m. Trúng 22 máu, đánh văng; đỡ thì mất 32 Thế, bị đẩy lùi, lọt ít máu (số tạm).
- Né, nhảy sớm (khoảng 0,25 giây đầu khi đứng gần) hoặc địch đang nằm thì luồng lọt. Bị đánh trúng trong lúc ra chiêu thì vỡ; luồng đã rời tay vẫn bay (`Tran.dan`).
- `goc_dau.js`: `buocChuong, bayChuong`. `goc_chuong.js`: chỉ vẽ (khối khí trong tay, luồng đầu to đuôi thuôn). Video `tai/chuong.mp4`, `chuong.gif`.

## Chém xả chéo qua hình nộm khớp cầu (2026-12-30)
`kd_cheo_xuong` dựng lại theo mẫu `one_handed_sword_slash` qua hình nộm có giới hạn góc (`tools/thu/goc3d/ep_mau/nom/DOC.md`). Kiếm cách trục chân tối thiểu 18 cm. Tay kiếm ép riêng bằng `ep_tay_kiem.js` (giới hạn xoắn); đo giật bằng `kt6.sh`. 15 đòn kiếm kia vẫn cần làm lại theo cách này, chờ người dùng xem đòn này.

## Quy trình đòn theo mẫu (2026-12-30, người dùng chốt)
Dựng theo mẫu trước, đặt tên và ghi thẻ sau (`THE-DON.md`, Claude viết sẵn, người dùng sửa). Mỗi đòn có quãng bắt đầu, quãng kết thúc; khớp dáng thì nối thẳng, không khớp thì qua dáng trung gian. Làm trước các đòn giống đòn đã xong. Công cụ: `ep_mau/bo/DOC.md`. Xong: chém xả chéo, quét sát đất. Kế: KIEM07 hất lên trời. Chỗ nối máy tìm được chưa gắn vào `dienDon` (vẫn dùng mốc vao/ra).
## Bàn nắn dáng, cập nhật 2026-12-31
- Đã có: xương bàn tay, bàn chân, kiếm, giữa lưng, đỉnh đầu; bẻ góc và đĩa bốn màu; dòng «Chặn: …»; đường nhịp (Tụ lực, Ra đòn, điểm tự do); Ctrl kéo riêng; xoay quá tầm sang khớp trước; camera tự do.
- `kd_bo_quet` (KIEM02) đã là bản người dùng nắn, 16 mốc, 2,25 s; người dùng bảo ổn. Bước kế: KIEM03 (xoay người bổ rạp sát đất), gửi dáng que trước.
- **Trọng số theo mốc (thử nghiệm, người dùng chốt 2026-12-31):** thử trên KIEM03 trước, ổn mới áp cho đòn cũ. Bật bằng `trong: 1` trong `nan/<id>.json`. `sangTrong` đổi nhịp cũ: bốn đòn lệch tối đa 8 đến 20 ms, `kd_bo_quet` lệch 148 ms ở cuối (nhanh chậm đổi gấp giữa các mốc sát nhau), lúc áp phải thêm mốc hoặc chỉnh tay.
- **KIEM03 `kd_bo_rap` đã dựng, chờ duyệt** (1,68 s, chạm 0,79 s, tiến 1,81 m bằng mẫu, tầm 3,57 m). Bảng số `mau/kd_bo_rap.py`: `TAM_` = tay kiếm được với xa bao nhiêu theo thời gian (co lúc tụ, duỗi lúc chạm). Nhịp đặt bằng `dat_w.cjs` (tụ lực ,55 ở khung 35, ra đòn 2,4 ở khung 50, ghìm ,5 ở khung 60). Khác mẫu có chủ ý: tay trái giữ co ngang ngực, không giơ lên tai, không văng thẳng ra sau (người dùng dặn giữ vai trái). Video so mẫu: `vid_canh.js` + `vid_canh.py`.
- 2026-12-31: bàn nắn kéo mũi kiếm hoặc thân kiếm thì cổ tay bẻ trước, cánh tay chỉ theo khi cổ tay kịch tầm (hàm `giai` trong `goc_nan.js`); muốn dời cả tay thì kéo điểm bàn tay. Còn yếu: kéo quá khoảng 60 cm ở vài dáng, lúc cánh tay bắt đầu theo có thể nhảy một bước.
- 2026-12-31: thử Kimodo (AI dựng chuyển động từ dáng ghim) trên kd_bo_rap, xem `kimodo/DOC.md`. Hợp để phác nhanh đòn mới từ 4 đến 10 dáng, chưa hơn bản dựng tay; chờ người dùng quyết có dùng cho KIEM14 không.
- 2026-12-31: cách ghép que vào nhân vật kiểu mới (`goc_que.js` + Kimodo cho độ xoắn), mới thử trên kd_bo_rap nam, chờ người dùng duyệt; xem cuối `kimodo/DOC.md`.
- 2026-12-31: ghép que vào nhân vật dùng `tayKhop` (giải phẫu, bỏ Kimodo cho tay), đã gửi video lần 2 của kd_bo_rap, chờ duyệt; xem cuối `kimodo/DOC.md`.
- 2026-12-31: kd_bo_rap đã hạ tay sau lúc bổ (video lần 3, chờ duyệt); thêm `ep_mau/bo/soat_delta.py`, bắt buộc chạy trên que trước khi ghép.
- 2026-12-31: kd_bo_rap nối tay bằng góc khớp (`tayMoc`) và sửa gối (`nang_hong.py`), video lần 4 chờ duyệt. Bảng mốc đã đổi, kho động tác CHƯA cập nhật.
- 2026-12-31: KIEM14 `kd_bo_quet_vai` dựng xong bản nam, video `tai/kiem14/bo_quet_vai.mp4`, chờ duyệt; chưa vào kho. `kd_bo_rap` người dùng tự tinh chỉnh sau (bàn nắn CHƯA mở được bản nối góc khớp).
- 2026-12-31: thử mink ghép tay KIEM14, video so `tai/kiem14/so_mink.mp4`, chờ người dùng chọn cách ghép. Cách chạy ở `kimodo/DOC.md`.
- 2026-12-31: người dùng chọn mink cho các đòn sau. KIEM08 phần đầu `kd_giau_dam` dựng xong bản nam, video `tai/kiem08/giau_dam.mp4`, chờ duyệt; chưa vào kho. KIEM14 chưa ghép lại sau khi thêm tránh chạm bắp tay.
- 2026-12-31: KIEM08 phần đầu đã duyệt. Phần sau `kd_xoay_chem_rap` có bảng mốc và bản nháp, giao Sonnet hoàn thiện theo `BAN-GIAO-KIEM08B.md`; quy trình chung gọn ở `QUY-TRINH-DON.md`, chạy bằng `ep_mau/bo/lam.sh`.
