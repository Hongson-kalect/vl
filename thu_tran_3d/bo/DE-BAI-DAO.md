# Đề bài: dựng đao pháp (nhân vật xương 2D, nhìn ngang, quay mặt sang phải, cầm đao một tay)

## Người dùng đã chốt (bắt buộc)
Võ hiệp: phát lực rõ, dứt khoát, nhanh — đỉnh tốc đến sớm rồi giảm đều, khựng ngắn sau chạm — nhưng không quá nhanh. Có lấy đà thấy được (hông, thân, chân). Hông và thân đi trước, tay theo. Tay không cầm đao đánh ngược chiều làm đối trọng. Khớp tự nhiên: không lật khuỷu/gối, tay và đao không gập ngang che mặt. Chân trụ không trượt vô lý. Đao nặng: vung rộng, theo đà quá điểm chạm rồi mới ghìm lại.

## Định dạng (file của bạn: thu_tran_3d/bo/<nhom>.json)
{"DONG": {"dm_dao_chieu0": {"ten":"...","tien":true,"vk":"dao","cham":[0.31],"k":[[0,{...}],[0.14,{...},"tron"],[0.31,{...},"thang"],[0.38,{...},"ra"],...]}}}
- Kiểu chuyển: "tron" mượt qua mốc, "thang" đều (đoạn phát lực), "ra" nhanh rồi chậm, "vao" chậm rồi nhanh, "muot".
- Khung đầu và cuối = ĐÚNG khung đầu của `thu_dao` trong xuong2n/dong_tac.json (in mục đó ra rồi chép); gx khung cuối giữ quãng đã tiến. Mỗi khung ghi đủ bộ khoá.
- Góc tuyệt đối: 0 = tới trước, 90 = xuống, 180 = ra sau, âm = lên. au/af = bắp/cẳng tay cầm đao, HƯỚNG ĐAO = af + sw. sw CHỈ trong -120..-10 (cổ tay bị kẹp). bu/bf = tay kia. Khuỷu một chiều: au - af từ 0 đến 155. dx hông ngang, dy+ thấp, sp lưng (+ chúi), hd đầu, xoay -1..0.9 vặn thân, gx tiến cả người, gy- bay, nx,ny,na / xx,xy,xa cổ chân sau / trước. ku/kf/ngan < 1: co ngắn tay / đao khi chĩa vào màn hình. Muốn vung vòng qua đầu mà góc đi sai chiều: chèn hai mốc sát nhau cùng dáng, lệch 360° ở au, af.
- "vet": 1 ở đoạn lưỡi đang chém (vẽ vệt đao), 0 chỗ khác. Được dùng "nhay" 0..0.5, "khi" 0..1, thuộc tính "mo_anh": true, "luong_bong": true. Không viết mã hiệu ứng.
- Muốn cầm hai tay ở đòn nặng: "hai": 40 (tay kia nắm sau, giải tự động); nếu dùng thì cho đổi 0 → 40 → 0 mượt.
Mẫu đã duyệt để học nhịp: `chem_len`, `chem`. Đòn đao cơ bản cũ: dm_dao_don0..2 trong xuong2n/vu_khi.js (tham khảo, thế nền cũ khác).

## Xem và kiểm
http://localhost:8813/xem_bo.html?f=bo/<nhom>.json (máy chủ chạy sẵn). Trong trang: `await dai([...ids])` mỗi đòn một hàng 8 khung (* = chạm), chụp một lần; `await kiemDon('thu_dao')` phải trả []. Dùng mcp__Claude_Browser__*, tự mở tab bằng tabs_create và LUÔN truyền tabId (nhiều agent dùng chung).
Tự soi trước khi nộp: (1) tại khung chạm, tay đao vươn gần hết, lưỡi đao ở phía trước, xa hơn mặt và gối; (2) mỗi đòn nhìn dải khung nhận ra ngay, các đòn của bạn khác nhau rõ về quỹ đạo và thế chân; (3) nhiều chạm thì giữa hai chạm có nhịp thu đà khác hẳn hình; (4) không có khung nào trông như ngã hay nằm.

## Luật
CHỈ tạo/sửa file JSON của mình. Không sửa file khác, không POST /luu, không commit. Cố xong trong ~25 lượt công cụ; trước khi grep/đọc mã lần đầu chạy `graphify query "<câu hỏi>"` (ở D:\Code\Game).
Báo cáo cuối dưới 8 dòng: mỗi đòn 1 dòng diễn biến + chỗ còn yếu.
