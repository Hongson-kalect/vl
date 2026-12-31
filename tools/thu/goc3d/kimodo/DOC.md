# Thử Kimodo (NVIDIA) cho động tác, 2026-12-31
Cài ở `D:/AI/kimodo` (1,2 GB: `ma/` mã, `mau/` mô hình Kimodo-SOMA-RP-v1.2). Chạy bằng python của ComfyUI (`D:/AI/A/ComfyUI/venv`), không cài thêm gì vào đó. Không dùng bộ đọc chữ (Llama 3 phải xin quyền): câu tả là vectơ 0.
1. `diem_ra.js` chép vào `ep_mau/bo/`, `TEN=_d node chay.mjs <ra> nam _diem_ra.js <id>`: vị trí khớp từng khung của đòn đang có (`nam_d.json`).
2. `dung.py <nam_d.json> <k.npz>`: đổi sang xương SOMA (30 khớp), ghim vị trí khớp ở các mốc `KB` (đang ghi riêng cho kd_bo_rap), dựng 8 bản mỗi kiểu.
3. `ve.py` (ảnh que), `video.py` (video so ba bản).
## Kết quả trên kd_bo_rap
- 5 giây động tác dựng trong 4,5 giây, 1,2 GB VRAM.
- Đòn game nhanh hơn người thật (tay 49 m/s): ghim thẳng thì lệch 10 đến 30 cm. Phải giãn thời gian tới khoảng 2 đến 3 m/s rồi nén lại đúng nhịp (`gian` trong dung.py): lệch ở mốc còn 5 đến 6 cm.
- Ghim 4 dáng: 16 bản không bản nào xoay người (chỉ xoay khoảng 10 độ); muốn xoay phải ghim dáng quay lưng (7 dáng: 14/16 bản xoay đủ vòng).
- Ghim 10 dáng: gần bản hiện tại (lệch trung bình 9 cm) nhưng chân trượt 86 cm so với 23 cm, tức không hơn bản đã làm.
- Không biết có kiếm; kiếm trong video lấy góc từ bản hiện tại. Chưa ép lên nhân vật, mới xem dạng que.
## Ghép que vào nhân vật kiểu mới (2026-12-31)
Lỗi cũ: `ep1.js` dịch que sang bảng kênh rồi dò gần đúng, nhân vật lệch que 15 đến 30 độ (có khung 155). Cách mới (`thu_tran_3d/goc_que.js`): hướng xương lấy thẳng từ que; độ xoắn hai tay lấy từ Kimodo; gối, bàn chân tự xoay nhẹ quanh trục cho hết xoắn.
1. `python ep_mau/bo/nom1.py <id> <ra>` ra `nom.json`.
2. `D:/AI/A/ComfyUI/venv/Scripts/python.exe D:/AI/kimodo/tu_que.py <ra>/nom.json <ra>/km.json` (que -> Kimodo -> góc xoay xương).
3. Trong `ep_mau/bo`: `KM=<ra>/km.json DOAN=2 TEN=_sq2 node chay.mjs <ra> nam so_que.js <id>` (đo và ảnh chồng que; `DOAN=0` = bản đang có). Video: `vid_que.py`, chụp từng 16 khung (`video:[a,b]` trong nom.json), quá 40 khung một lượt thì trình duyệt ẩn treo.
Kết quả kd_bo_rap (nam): tay lệch que giữa 1 độ (cũ 8 đến 18), đùi 7 đến 11 (cũ 26 đến 30); vượt tầm nhiều nhất 8 độ; xương quay nhiều nhất 52 độ/khung.
Còn: hướng kiếm sai lúc xoay người (khung 10 đến 18) vì que đòi cổ tay bẻ tới 147 độ, phải sửa ở que; chưa thử nữ; chưa ghi vào kho động tác, bàn nắn chưa sửa được loại này.
## Sửa độ xoắn tay: bỏ Kimodo, tính theo giải phẫu (2026-12-31, thay cách trên)
Người dùng chê độ xoắn và tay sau. Nguyên nhân: (1) lấy góc Kimodo rồi bẻ lại theo hướng que làm mặt phẳng gập khuỷu lệch khỏi trục bản lề; (2) dáng que sai khuỷu tay trái ở khung giữa mốc (khung 5 gập 133 độ, khung 15 khuỷu cao hơn vai). Ép Kimodo theo hướng nắm kiếm còn quay loạn hơn (101 đến 177 độ/khung).
Cách đang dùng: `tayKhop` trong `goc_que.js`: giữ vị trí bàn tay của que, tìm hướng khuỷu + cách nắm cả đòn bằng quy hoạch động; khuỷu là bản lề, xoay vai -80..40, sấp ngửa 75, cổ tay chặn 60 (số tạm). Chạy `DOAN=3 TEN=_sq3 node chay.mjs <ra> nam so_que.js <id>`, không cần km.json.
Kết quả kd_bo_rap nam: vượt tầm nhiều nhất 12 độ, kiếm lệch giữa 6. Còn: tay phải quay nhanh ở khung 13 đến 20 (nhất 69 độ/khung) vì que đưa kiếm từ sau lưng lên đầu trong 0,1 giây; chưa thử nữ; chưa ghi vào kho động tác.
## Soát delta góc (2026-12-31)
`python ep_mau/bo/soat_delta.py <ra>/nom.json [<ra>/nam_sq3.json]`: ba phép TẦM (vượt giới hạn), NHANH (đổi quá nhiều một khung), GAI (vọt ra rồi quay lại trong 8 khung). Ngưỡng tạm. Chạy trên QUE trước khi ghép, rồi trên bản đã ghép. kd_bo_rap: que 108 chỗ báo, bản ghép 21, còn lại ở tay phải khung 11 đến 20 và 45 đến 47.
Hạ tay sau: `doiTrai` trong nom.json `{tu:[38,50],ve:[72,84],den:[.1,-.32,-.33]}` (cổ tay trái so với vai, hướng thế giới).
## Nối tay bằng góc khớp, sửa gối (2026-12-31, cách đang dùng)
`tayMoc` trong `goc_que.js` (chạy `DOAN=4 TEN=_sq4`): chọn dáng tay hợp khớp ở từng MỐC, rồi nối góc vai, gập khuỷu, sấp ngửa, cổ tay; khung nào cũng kẹp trong tầm; mốc nào ép tay vọt thì tự bỏ (kd_bo_rap: phải 13, 17, 42; trái 7, 10; muốn giữ thì ghi khung vào `giu`). Chân vẫn nối vị trí bàn chân.
nom.json cần thêm `moc` (khung các mốc = t*60), `giu`, `doiTrai`.
Gối: ghi `GOI` (mốc: chân trụ, góc gập muốn có) trong `mau/<id>.py` rồi chạy `python nang_hong.py <id> <ra>`, máy tính độ nâng hông `NANG`.
kd_bo_rap nam: soát delta 21 -> 5 chỗ báo, xương đổi nhanh nhất 75 -> 28 độ/khung; gối đạp 27, tiếp đất 36 đến 42. Kiếm lệch que tới 83 độ ở khung 15 vì đường vòng qua lưng do máy tự chọn. Chưa thử nữ, chưa vào kho.
## Quy trình dựng đòn mới (2026-12-31, đã chạy trọn với KIEM14 = kd_bo_quet_vai)
Trong `ep_mau/bo`: (1) chụp mẫu dày 0,045 giây, lưu `tai/<đòn>/mau0.png, mau1.png` + `mau.json`; (2) ghi `mau/<id>.py` (bảng mốc; `nom`: muon, phai, giu, traiTheo; `nhip`) rồi chạy; (3) `python chuan_nom.py <id> <ra>`; (4) `python soat_delta.py <ra>/nom.json` và `python ve_que.py`; (5) `DOAN=4 TEN=_sq4 node chay.mjs <ra> nam so_que.js <id>`; (6) `bash quay.sh <id> <ra>`; (7) `python vid_mau.py <id> <ra> <thư mục mẫu> <mp4>`. Khoảng 3 phút máy một lượt. Lệnh cần GOC và đường dẫn <ra> tuyệt đối.
Tay trái cầm chuôi: `traiTheo` {vao, ra, lui}: máy đo khoảng hụt trên nhân vật rồi bù (còn dưới 0,5 cm). Kiểm bằng mắt cẳng tay trái có chui qua bụng không, chưa có phép đo.
Đếm token: `python dem_token.py <transcript.jsonl> [giờ UTC]`.
## Ghép tay bằng mink (thử 2026-12-31 trên KIEM14)
Cài ở `D:/AI/mink/env` (mink 1.5.0, mujoco 4.2.0, daqp; 9,6 MB). Sau bước chuan_nom.py: `bash ghep_mink.sh <id> <ra>` rồi `DOAN=5 bash quay.sh <id> <ra>/mink`, `python vid_mau.py <id> <ra> <mẫu> <mp4> <ra>/mink`. Khoảng 3 phút máy. `LAI=1`: dùng lại dáng đã chọn.
Cách làm (`mink_tay.py`): thử nhiều dáng khởi đầu mỗi 3 khung, quy hoạch động chọn chuỗi liền cho cả đòn, rồi mink giải từng khung (xuôi và ngược, lấy giữa) với giới hạn góc, giới hạn tốc độ, tránh va đầu, ngực, bụng, đùi; cuối cùng làm mượt góc khớp và đưa tay trái về chuôi. Chỉ giải hai tay và kiếm, thân và chân vẫn như cũ. mink dùng một mình KHÔNG đủ: từng khung rẽ nhầm nhánh, đi xuôi và ngược ra hai dáng khác hẳn.
`mink_tay.py do <xuat.json> <nom.json> <tên>`: đo tầm góc, lệch kiếm, trục nắm tay trái, giật, lún thân; dùng được cho mọi cách ghép DOAN>3.
Chưa có: tránh kiếm chạm bắp tay trái, khối va chạm cho nữ (đang đo theo nam).
Đã có tránh kiếm chạm bắp tay trái và ngực (2026-12-31). `traiTheo.chat`: tay trái nắm đúng trục chuôi chặt tới đâu (mặc định .06; .15 cho đòn đâm). Video riêng bản mink: truyền `<ra>/mink` làm thư mục ra của vid_mau.py.
