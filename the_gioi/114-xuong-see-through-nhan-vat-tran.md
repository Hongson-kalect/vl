# 114 — Nhân vật trận: tách lớp See-through + gắn xương lưới (bản thử, 2026-12-07)

Tiếp 108 (cắt đa giác tay) và 110 (See-through cho chân dung). **Chưa nối demo / thu_tran_3d trận.**
Xem: preview `tran3d` → `/xuong2.html` (14 hành động, bật/tắt kiếm, quay chậm, hiện xương).

## Quy trình một nhân vật
1. Vẽ toàn thân 1024×1216 (`D:\AI\thu-see-through\ve_tran.py`, FLUX klein): thân 3/4 + đầu nghiêng quay phải, hai tay dang tách thân, hai chân dang, áo ngắn, tay nắm không cầm gì. 6/6 hạt đều đúng dáng; chọn k16. Bước phủ mực (`muc_tran.py`) làm áo quần thành mảng đen loang → **dùng ảnh gốc**.
2. Tách: `run_gon.py tran 30 k16.png` (9 lớp thân, NF4, ~3 phút, 6,7 GB).
3. `tools/thu/xuong2_lop.py` → `thu_tran_3d/xuong2/` (10 lớp, ~0,9 MB): lật tay cầm kiếm + ủng sau cho chĩa tới; tách hai chân; đầu / cổ lấy điểm ảnh gốc; đuôi tóc riêng; bỏ mảng áo xám lẫn trong lớp tóc sau.
4. `xuong2.js`: lưới WebGL uốn theo trọng số xương, chân giải ngược (IK), đuôi tóc lò xo, kiếm vẽ bằng code. `xuong2_dong.js`: hành động = vài khung khoá.

## Kết quả
- See-through vẽ đủ phần khuất (ống tay tới vai, quần dưới vạt áo, thân sau tay) → xoay khớp không hở; hơn hẳn cắt đa giác ở 108. Không tách khuỷu / gối nhưng lưới uốn mềm là đủ.
- Hành động: thủ thế, đi, chạy, chém vòng, bổ, đâm, phi thân trảm, song quyền, đá, đỡ, né, trúng đòn, gục, vận khí.
- Giới hạn: một góc nhìn; mặt không đổi biểu cảm; bàn tay một dáng (đá / quyền cũng là nắm đấm đó); gục là xoay cả người, chưa co duỗi tự nhiên; vũ khí mới có kiếm.
- Nhân vật mới cùng dáng đứng: chạy lại bước 2–3, **đo lại** `KHOP` (xuong2.js) + đường chia trong xuong2_lop.py (đo tay; chưa tự động — DWPose có sẵn ở `models/dwpose`, chưa dùng).

## Lượt 2 (2026-12-07): bớt đơ, đứng hiên ngang
- Góp ý: động tác cứng đơ, dáng khúm núm.
- Dáng nghỉ mới «Đứng» (thẳng lưng, ngực nở, chân gần thẳng, kiếm chúc xuống); «Thủ thế» thành nút riêng.
- Khớp lệch nhịp (hông đi trước, cẳng tay / kiếm / đầu theo sau), vặn thân giả (co / nở ngang), về chỗ hơi quá đà, nối mềm giữa hai hành động, vạt áo lò xo, 3 dải đai / dây tóc bay.
- Tra thêm (mới đọc kết quả tìm, chưa cài): Mixamo cho dùng thương mại miễn phí nhưng là 3D, cần viết bộ chiếu sang 2D; skill spine-animation-ai cần Spine, trang tổng hợp ghi giấy phép phi thương mại.

## Công cụ kéo xương (`thu_tran_3d/xuong2_sua.js`)
- Nút «✎ Kéo xương» → chọn động tác ở hàng trên → chọn mốc → kéo chấm (đỏ: tay kiếm / chân sau; xanh dương: tay kia / chân trước; cam: hông, ngực, đầu; tím: mũi kiếm; lục: dời / xoay cả người). Ctrl+Z hoàn tác.
- «Đứng» / «Thủ thế» khi đang kéo = sửa dáng nghỉ. Đi / chạy là công thức, chưa kéo được.
- Tự lưu trong trình duyệt (khoá `xuong2_dong`). Chốt vào dự án: «Chép JSON» hoặc «Tải dong_tac.json» → ghi vào `thu_tran_3d/xuong2/dong_tac.json`.

## Lượt dựng lại động tác (2026-12-07)
- Đòn đánh theo sổ tay 115: quất ngắn, theo đà cùng chiều; kiểu êm mới «nối liền» (Hermite đơn điệu) làm mặc định; bắp tay dẫn, thân / cẳng tay / đầu theo sau.
- Video mọi động tác: `thu_tran_3d/xuong2_dong_tac.mp4`. Ghi lại: `python tools/thu/ghi_video.py <thư_mục_tạm> <ra.mp4>` rồi `await import('/xuong2_ghi.js')` trong console trang.

## Sửa chân khom / tay xa (2026-12-07)
- Nguyên nhân: thiếu 2% tầm với là gối đã gập ~25°; mốc đòn hạ hông quá nhiều; mốc nằm vẫn hạ hông; tay xa có mốc bẻ ngược khuỷu.
- Sửa: gối nghỉ nằm trên đường hông–cổ chân; gần hết tầm thì duỗi thẳng (giãn ≤ 4%); hông đặt cao nhất mà chân vẫn chạm đất; khuỷu chặn 0..155°. Khi viết mốc mới: cẳng tay ≤ bắp tay (góc), chân trụ để gần thẳng.

## Lượt sửa theo góp ý + thử dáng ngang (2026-12-07)
- Đi / chạy: thân phải chồm trước và hông đi trước điểm giữa hai bàn chân, nếu không trông như chân đi trước người.
- Ảnh gốc là thân nghiêng ba phần tư còn mặt ngang. FLUX edit từ k16 ra dáng ngang hoàn toàn giữ đúng mặt, đồ (vaotran/ngang1-3.png); chưa tách lớp.

## Bản nhìn ngang (`xuong2.html?ngang`, 2026-12-07)
- Ảnh ngang2: See-through kiểu tran 30 bước (174 s) ra lớp sạch; ủng nằm trong lớp quần, áo liền vạt, tay gần đủ cả tay áo.
- Cắt: `tools/thu/xuong2n_lop.py` (tách hai chân, kẻ viền mép cắt, phóng cho hai chân dài bằng nhau; tay xa = bản sao tay gần). Khớp: `xuong2n/cau_hinh.js`.
- Mốc động tác dùng chung, chỉ dời chân / hông (`CH.doi`). Công cụ kéo xương ở chế độ ngang lưu riêng (`xuong2n_dong`).

## Đổi sang ngang 1 (2026-12-07)
- Người dùng thấy ngang 1 tốt hơn ngang 2; tay không cầm kiếm không được lùi sâu sau thân, và khi dùng vũ khí thì thu gọn lại.
- `xuong2n_lop.py` + `cau_hinh.js` giờ đo theo ngang1; số đo ngang2 đã bị thay.

## Góp ý bản ngang 1 (2026-12-07)
- Tay xa phải thấy lòng bàn tay (không dùng bản sao tay gần cho phần cẳng); khi dùng kiếm thì thu sát thân, ra sau (`CH.thu_tay`).
- Lỗi hiển thị: điểm vai của xương tay xa vẽ theo thân, không theo `VAI_XA` (đã sửa).
- Nằm: cổ chân gần ngang hông (`CH.nam`), nếu không chân dốc xuống dưới sàn.

## Tay đối trọng + đi chạy (2026-12-07)
- Người dùng vẽ phác: tay kiếm vươn trước thì tay sau vung ra sau. Bản ngang giờ tính tay xa mỗi khung theo tay kiếm (`CH.doi_trong`), nên kéo tay xa bằng công cụ ở các động tác kiếm không có tác dụng.
- Đi / chạy: độ cao hông `CH.di.dyDi/dyChay`, gối chân trụ gần 0°.

## Kiếm theo cổ tay (2026-12-07)
- Lưỡi kiếm luôn vuông góc nắm tay (phía ngón cái). Mốc `sw` nay là hướng MUỐN so với cẳng tay; cổ tay gập để đạt, trong tầm `CO_TAY` = -30..80°, nên kiếm không bao giờ thẳng hàng hẳn hay chúc dưới cẳng tay.
- Đi / chạy: mũi kiếm chĩa trước. Tay sau khi tấn công: `CH.doi_trong.vung` [130,100], `vai_lui` 40.

## Gối giật + ngực ưỡn (2026-12-07)
- IK chân không được có ngưỡng bật thẳng; kiểm bằng độ nhảy góc gối giữa hai khung 30 fps (đi nên dưới ~16°).
- Ngả người khi đi thì nghiêng cả thân (`than`), đừng xoay lưng (`sp`) quanh eo vì thành ưỡn ngực.

## Giao đấu thử + quay trái (2026-12-07)
- Quay trái không phải làm lại: lật gương (`Ve.bat` có `lat`). Hệ quả: thành thuận tay trái và cổ áo đổi chiều vạt; muốn đúng vạt áo thì vẽ riêng miếng cổ áo cho chiều trái.
- `dau.html`: kịch bản soạn tay (KICH, CHAM), chưa nối luật trận.

## Thế phòng thủ + thuận tay phải khi quay trái (2026-12-07)
- Thân trên đi trước thân dưới (phòng ngự); ngả ra sau trông sơ hở, chỉ để khi trúng đòn / ngã.
- `nv.doiTay = true`: tay kiếm đứng ở vai xa, vẽ sau thân.
- Lỗi đã gặp: khi thay khối trong `cau_hinh.js` làm mất `CH.nam` mà không có lỗi JS nào báo; sửa cấu hình xong nên kiểm khoá còn đủ.

## Trượt chân + tay sau (2026-12-07)
- Đi / chạy trong cảnh: dời người đúng tốc độ bàn chân đạp đất (`TOC` trong dau.html), lệch là thấy "dậm chân" dù động tác đúng.
- Tay tự do giữ khuỷu gập (~25-60 độ), không buông thõng.

## Loạt di chuyển (2026-12-07)
Đi / chạy của bản ngang tính theo tham số trong `thu_tran_3d/xuong2n/di_chuyen.js` (thêm kiểu mới = thêm một dòng). Gối gập lớn nhất: đi thong thả 43°, đi 48°, đi gấp 53°, chạy chậm 67°, chạy 80°, tiến/lùi thủ thế 48–49°; bàn chân không lệch đích. Tốc độ đất cuộn và tốc độ thân ở `dau.html` lấy từ bước chân.

## Tám kiểu đi để chọn (2026-12-07)
Mẫu Spine (hero, spineboy; chỉ xem tỉ lệ) mỗi bộ một kiểu đi: sải 1,2–1,5 lần chiều dài chân, chu kỳ 1,0–1,1 s; Touché chỉ có đứng đấu. Bản trước của ta sải 0,34 nên trông rón rén. Kiểu A–H sải 0,67–0,93, gối `mem: 1` (không ép thẳng, hết giật 25°/khung), `go: .6` nhấc gót sớm. Tay vung đã đúng pha đối chân.

## Biến thể A chân thẳng (2026-12-08)
Người dùng chọn hướng A, muốn chân thẳng hơn. Gối chân trụ trung bình: A0 (cũ) 29°, A1 19°, A2/A4 10°, A3 14°, A5 12°, A6 9°, A7 11°. Cách làm: hông cao hơn ở giữa nhịp chống, nhấp nhô để chân không với quá 1–2%, nhấc gót muộn hơn (go .76).

**Chốt kiểu đi (2026-12-08):** A2 = di chuyển bình thường (`di`), A5 = kiểu hùng hổ (`di_hung`).

## Biến thể chạy (2026-12-08)
Bản chạy cũ gần như không rời đất và hông cao đúng lúc chống (ngược). Thêm cho diChuyen: `bay` (hông thấp giữa lúc chống), `cao` (cả người bổng khi không chân nào chạm đất), `som` (gót đá lên sớm). R1–R7: không chân chạm đất 26–50% thời gian (bản cũ 11%).

**Chốt kiểu chạy (2026-12-08):** R4 (hùng hổ lao tới) = `chay`. Biến thể bước thủ thế T1–T7 trong kieu_di_thu.js; thêm `lech` (lệch pha hai chân, .32 = chân trước bước, chân sau theo).

## Chiều sâu giả cho kiếm (2026-12-08)
`ngan` (mặc định 1) co lưỡi dọc theo trục của nó quanh tay nắm: nhìn như kiếm chĩa vào / ra màn hình. Vệt chém đi theo mũi đã co. `kn` cho khuỷu tay tự do gập "ngược" (khuỷu giơ ra ngoài mặt phẳng). Động tác thử: `do_dung`, `quet_z` (so với `quet_phang`).

## Đỡ đòn hai nhịp (2026-12-08)
do1–do6: nhịp thủ (kiếm dựng xa trước mặt, tay sau hờ) rồi nhịp chạm (kiếm lui, tay sau đỡ lưỡi). `cham` = thời điểm đòn chạm (di_chon.html vẽ tia). Co cánh tay: `ku`, `kf` (mtCo ở xuong2.js). Người dùng nghiêng về hạn chế giả chiều sâu, chỉ xoay phẳng.

## Đỡ tấn thấp, bàn tay xoè (2026-12-08)
Lớp `tay_xa_mo` = tay xa ghép bàn tay vẽ bằng ComfyUI edit (tools/thu/xuong2n_ban_tay_mo.png), bật bằng `xoe: 1`. e1–e3: lúc thủ tâm bàn tay cách lưỡi ~187 đơn vị, lúc chạm ~22 (sát mặt bàn tay), không khung nào lưỡi lùi quá tay.

**Sửa (2026-12-08):** bàn tay mở dùng hình nhìn nghiêng (không phải lòng bàn tay). Hai chân là hai lớp rời nên dang rộng hở đũng: thêm lưới `dang` vẽ sau hai chân. `hg` dời khớp háng chân gần.

- 2026-12-07: xương thêm `*4` (mũi chân, tham số nt/xt), co dãn nk1/nk2/xk1/xk2/bku/bkf; trang kéo vẽ đường xương; tay_xa_mo lật gương qua trục cẳng tay.

- 2026-12-07: nhìn ngang quay phải thì bên gần = bên cầm kiếm → thế thủ đưa CHÂN GẦN lên trước (đổi chỗ cuối xuong2_dong.js). Cảnh dau.html (đối thủ quay trái, đổi tay) chưa xem lại.

- 2026-12-07: chân gần = hình chân TRƯỚC của ảnh gốc (xuong2n_lop.py đảo, KHOP cg/cx trong cau_hinh.js đảo theo).

- 2026-12-07: ủng lấy từ ảnh mẫu người dùng (xuong2n_lop.py ung()); đổi ảnh gốc thì đo lại toạ độ trong hàm.

- 2026-12-07: đi / chạy nay là mốc xương (10–12 mốc mỗi vòng), sửa và lưu trong công cụ kéo xương; bản lưu ở xuong2n/dong_tac.json đè lên mốc gốc trong code. "Trả về gốc" rồi Lưu để bỏ bản sửa.
