# Đề bài: kho ĐÒN ĐƠN găng (đánh tay chân, nhân vật xương 2D, nhìn ngang, quay mặt sang phải)

Viên gạch để ghép combo: mỗi đòn ĐÚNG MỘT chạm, gọn, đọc ra ngay.

## Người dùng đã chốt
Võ hiệp: phát lực rõ, dứt khoát, nhanh (đỉnh tốc đến sớm rồi giảm đều, khựng ngắn sau chạm) nhưng không nhanh quá mắt. Chân, tay, trọng tâm phải hợp lý.

## Cơ thể phải đúng (bị soát kỹ nhất)
- Chuỗi lực: chân đạp -> hông -> thân (xoay đổi dấu) -> vai -> tay. Hông và thân đi trước tay 1-2 mốc.
- Lấy đà đi NGƯỢC hướng đánh; đánh ra dồn sang chân trước (dx +). Đấm xuống thì gối chùng, hất lên thì duỗi chân bật. Thấp: gập gối hạ hông, không chỉ còng lưng.
- Tay không đánh che mặt / thu hông, đi ngược tay đánh. Hai tay đều dùng được: au/af và bu/bf là hai tay, tự mở trang xem để biết tay nào gần màn hình, và CHỌN tay cho đúng đòn.
- Tay đấm khi chạm vươn hết, nắm tay xa hơn mặt và gối trước.
- Trọng tâm trên chân đế. Chân đứng KHÔNG trượt: toạ độ chân trên sân là nx+gx / xx+gx, chân trụ giữ nguyên tổng này; muốn bước thì NHẤC chân (ny/xy <= 1130) khi dời rồi đặt (đất: dùng đúng ny/xy của thế thủ). Trên không gy < 0. Đá / gối: chân trụ đứng yên, thân ngả làm đối trọng.
- Không lật khuỷu / gối, không khung nào trông như ngã.

## Định dạng (file của bạn: thu_tran_3d/bo/<nhom>.json)
{"DONG": {"gd_dam_truoc": {"ten":"Đấm thẳng tay trước","tien":true,"tay_khong":true,"cham":[0.2],"moc":[0.1,0.3],"dau":"giua-sau","cuoi":"giua-truoc","k":[[0,{...}],[0.1,{...},"tron"],[0.2,{...},"thang"],[0.3,{...},"ra"],...]}}}
- moc = [giây hết lấy đà, giây hết theo đà (trước khi thu về)]. Ghép combo sẽ cắt theo hai mốc nên tư thế tại đó phải vững.
- dau / cuoi = tay đánh ở đâu tại hai mốc: "<cao|giua|thap>-<sau|truoc>".
- Khung đầu và cuối = ĐÚNG thế thủ `thu_quyen` khung 0 (in ra: mở http://localhost:8813/xem_bo.html rồi `await san; JSON.stringify(f.contentWindow.eval("tuThe('thu_quyen',0)"))`); gx khung cuối giữ quãng đã tiến. Mỗi khung ghi đủ bộ khoá.
- Dài 0.5-1.2 s (đòn nhảy / gồng tới 1.6). Chạm khoảng 0.18-0.5.
- Góc tuyệt đối: 0 = tới trước, 90 = xuống, 180 = ra sau, âm = lên. au/af, bu/bf = bắp / cẳng tay. Khuỷu một chiều. dx hông ngang, dy + là thấp, sp lưng (+ chúi), hd đầu, xoay -1..0.9 vặn thân, gx tiến cả người, gy - bay, nx,ny,na / xx,xy,xa cổ chân sau / trước, ku/kf < 1 co ngắn tay khi chĩa vào / ra màn hình (móc ngang cần).
- "vet": 1 lúc đang quất, 0 chỗ khác. Được dùng "nhay" 0..0.5, "khi" 0..1. Không viết mã hiệu ứng.
Học nhịp từ: `dm_quyen_chieu0..6` (xuong2n/dong_tac.json). Mẫu quyền cũ có thể trượt chân, đừng chép lỗi đó.

## Xem và kiểm
http://localhost:8813/xem_bo.html?f=bo/<nhom>.json (máy chủ chạy sẵn). `await dai([...ids])` mỗi đòn một hàng 8 khung (* = chạm). `await xem([[id,giay],...],4)` soi khung to. `await kiemQuyen()` và `await kiemCan([...ids])` phải trả [] (kiemCan còn báo ở khung đang nhấc chân thì ghi rõ trong báo cáo). Dùng mcp__Claude_Browser__*, tự mở tab bằng tabs_create và LUÔN truyền tabId.
Tự soi trước khi nộp: (1) khung lấy đà, chạm, theo đà đều vững; (2) bốn đòn của bạn khác nhau rõ ngay cả khi xem ảnh nhỏ.

## Luật
CHỈ tạo/sửa file JSON của mình (script sinh nếu có đặt tên gen_<nhom>.js, đừng dùng tên chung). Không sửa file khác, không POST /luu, không commit. Cố xong trong ~30 lượt công cụ; trước khi grep/đọc mã lần đầu chạy `graphify query "<câu hỏi>"` (ở D:\Code\Game).
Báo cáo cuối dưới 8 dòng: mỗi đòn 1 dòng diễn biến + chỗ còn yếu.
