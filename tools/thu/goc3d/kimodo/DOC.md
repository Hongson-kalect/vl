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
