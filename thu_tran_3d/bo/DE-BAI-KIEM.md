# Đề bài: kho ĐÒN ĐƠN kiếm (nhân vật xương 2D, nhìn ngang, quay mặt sang phải, kiếm một tay)

Đây là viên gạch để sau này ghép thành chiêu: mỗi đòn ĐÚNG MỘT nhát, gọn, đọc ra ngay.

## Người dùng đã chốt
Võ hiệp: phát lực rõ, dứt khoát, nhanh (đỉnh tốc đến sớm rồi giảm đều, khựng ngắn sau chạm) nhưng không nhanh quá mắt. **Khi vung kiếm, chân, tay và trọng tâm phải hợp lý.**

## Cơ thể phải đúng (bị soát kỹ nhất)
- Chuỗi lực: chân đạp -> hông -> thân -> vai -> tay -> mũi kiếm; hông và thân đi trước tay 1-2 mốc.
- Lấy đà đi NGƯỢC hướng đánh: trọng tâm dồn chân sau, vai vặn mở (xoay âm); đánh ra thì dồn sang chân trước (dx +, xoay +).
- Chém xuống: người hạ theo, gối chùng. Hất lên: từ thấp duỗi chân bật lên. Đâm: chân trước bước dài, chân sau duỗi, thân và tay kiếm một đường. Thấp: gập gối hạ hông, không chỉ còng lưng.
- Tay không cầm kiếm làm đối trọng, đi ngược tay kiếm.
- Trọng tâm nằm trên chân đế. Chân đang đứng KHÔNG trượt: toạ độ chân trên sân là nx+gx / xx+gx, chân trụ phải giữ nguyên tổng này (gx tăng thì nx/xx giảm tương ứng); muốn bước thì NHẤC chân (ny/xy <= 1130) trong lúc di chuyển rồi đặt xuống (1148). Trên không thì gy < 0.
- Không lật khuỷu / gối, kiếm và tay không che mặt, không khung nào trông như ngã.

## Định dạng (file của bạn: thu_tran_3d/bo/<nhom>.json)
{"DONG": {"kd_bo": {"ten":"Bổ dọc","tien":true,"cham":[0.31],"moc":[0.2,0.4],"dau":"cao-sau","cuoi":"thap-truoc","k":[[0,{...}],[0.12,{...},"tron"],[0.31,{...},"thang"],[0.4,{...},"ra"],...]}}}
- KHÔNG có "vk" (mặc định là kiếm).
- moc = [giây hết lấy đà (kiếm sẵn sàng phát lực), giây hết theo đà (trước khi thu về)]. Sau này ghép chuỗi sẽ cắt theo hai mốc này nên tư thế tại hai mốc phải vững, tự nhiên.
- dau / cuoi = kiếm ở đâu tại hai mốc đó: "<cao|giua|thap>-<sau|truoc>" (vd "cao-sau").
- Khung đầu và cuối = ĐÚNG thế thủ THE (in ra: mở http://localhost:8813/xem_bo.html rồi chạy `await san; JSON.stringify(f.contentWindow.eval('THE'))`); gx khung cuối giữ quãng đã tiến (nx, xx trở về như THE). Mỗi khung ghi đủ bộ khoá (khung rỗng sẽ bị hiểu thành dáng đứng).
- Dài 0.6-1.3 s (đòn gồng / nhảy được tới 1.6). Chạm ở khoảng 0.25-0.55.
- Kiểu chuyển: "tron" mượt qua mốc, "thang" đều (đoạn phát lực), "ra" nhanh rồi chậm, "vao" chậm rồi nhanh, "muot".
- Góc tuyệt đối: 0 = tới trước, 90 = xuống, 180 = ra sau, âm = lên. au/af = bắp/cẳng tay cầm kiếm, HƯỚNG KIẾM = af + sw; sw CHỈ trong -120..-10 (cổ tay bị kẹp). bu/bf = tay kia. Khuỷu một chiều: au - af từ 0 đến 155. dx hông ngang, dy + là thấp, sp lưng (+ chúi), hd đầu, xoay -1..0.9 vặn thân, gx tiến cả người, gy - bay, nx,ny,na / xx,xy,xa cổ chân sau / trước. ku/kf/ngan < 1: co ngắn tay / kiếm khi chĩa vào / ra màn hình. Muốn vung vòng qua đầu mà góc đi sai chiều: hai mốc sát nhau cùng dáng, au/af lệch 360.
- "vet": 1 đoạn lưỡi đang chém, 0 chỗ khác. Được dùng "nhay" 0..0.5, "khi", "mo_anh": true. Không viết mã hiệu ứng.
- Quét ngang: ở góc nhìn bên phải đọc ra là ĐI VÒNG, không phải đâm: tay gập ngang ngực kéo ra sau, thu ngắn kiếm (ngan 0.35..0.6) khi lưỡi hướng ra / vào màn hình, vặn thân đổi từ -1 sang 0.9, tay kia mở ngược.
Mẫu đã duyệt để học nhịp: `chem`, `bo`, `dam_kiem`, `chem_len`, `chem_da` (xuong2n/dong_tac.json). Mẫu cũ còn trượt chân, đừng chép lỗi đó.

## Xem và kiểm
http://localhost:8813/xem_bo.html?f=bo/<nhom>.json (máy chủ chạy sẵn). `await dai([...ids])` mỗi đòn một hàng 8 khung (* = chạm), chụp một lần. `await xem([[id,giay],...],4)` soi khung to. `await kiemKiem()` phải trả []. Dùng mcp__Claude_Browser__*, tự mở tab bằng tabs_create và LUÔN truyền tabId.
Tự soi trước khi nộp: (1) khung lấy đà, khung chạm, khung theo đà đều vững như người thật đứng được; (2) chạm: tay kiếm vươn, mũi kiếm xa hơn mặt và gối; (3) bốn đòn của bạn khác nhau rõ.

## Luật
CHỈ tạo/sửa file JSON của mình (script sinh nếu có đặt tên gen_<nhom>.js, đừng dùng tên chung). Không sửa file khác, không POST /luu, không commit. Cố xong trong ~30 lượt công cụ; trước khi grep/đọc mã lần đầu chạy `graphify query "<câu hỏi>"` (ở D:\Code\Game).
Báo cáo cuối dưới 8 dòng: mỗi đòn 1 dòng diễn biến + chỗ còn yếu.
