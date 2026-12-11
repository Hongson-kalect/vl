# Đề bài: dựng quyền pháp (nhân vật xương 2D, nhìn ngang, quay mặt sang phải, tay không)

## Người dùng đã chốt (bắt buộc)
Võ hiệp: phát lực rõ, dứt khoát, nhanh — đỉnh tốc đến sớm rồi giảm đều, khựng ngắn sau chạm — nhưng không nhanh đến mức không kịp nhìn. Có lấy đà thấy được (cả hông, thân, chân, không chỉ co tay). Hông và thân đi trước, tay theo. Tay không đánh làm đối trọng, chuyển ngược chiều tay đánh, phản xạ nhẹ. Khớp tự nhiên: không lật khuỷu/gối, tay không gập ngang che mặt. Cổ tay lúc nghỉ thẳng. Chân trụ không trượt vô lý; muốn tiến thì nhấc chân rồi đặt xuống.

## Định dạng (file của bạn: thu_tran_3d/bo/<nhom>.json)
{"DONG": {"dm_quyen_chieu0": {"ten":"...","tien":true,"tay_khong":true,"cham":[0.31],"k":[[0,{...}],[0.14,{...},"tron"],[0.31,{...},"thang"],[0.37,{...},"ra"],...]}}}
- Kiểu chuyển (phần tử thứ 3): "tron" mượt qua mốc, "thang" đều (dùng cho đoạn phát lực), "ra" nhanh rồi chậm dần, "vao" chậm rồi nhanh, "muot".
- Khung đầu và khung cuối = ĐÚNG khung đầu của `thu_quyen` trong xuong2n/dong_tac.json (in đúng mục đó ra rồi chép); riêng gx khung cuối được giữ quãng đã tiến. Mỗi khung ghi đủ bộ khoá như thu_quyen để khỏi bị trộn giá trị ngoài ý.
- cham: giây các lần trúng đòn, trùng đúng một mốc khoá. Tổng 0.6–1.8 s.
- Góc tuyệt đối: 0 = tới trước, 90 = xuống, 180 = ra sau, âm = lên. au/af = bắp/cẳng tay GẦN (phía người xem), bu/bf = tay XA. Khuỷu chỉ gập một chiều: (au - af) từ 0 đến 155; (bu - bf) cũng vậy. dx dời hông ngang, dy+ hạ thấp, sp nghiêng lưng (+ = chúi trước), hd đầu, xoay -1..0.9 vặn thân, gx dời cả người (tiến), gy- bay lên. nx,ny,na / xx,xy,xa = cổ chân sau / trước + góc bàn chân (đất ở y ≈ 1148–1165 theo thu_quyen; nhấc chân thì y nhỏ lại). ku/kf/ngan < 1: co ngắn bắp/cẳng khi tay chĩa vào màn hình.
- Luôn "sw": -90, "aw": 0 (cổ tay gần thẳng). Tay xa: bw 0.
- Trang trí được phép: "nhay": 0..0.5 (loé trắng lúc chạm), "khi": 0..1 (hào quang gồng), thuộc tính động tác "mo_anh": true (bóng mờ khi lướt). Không viết mã hiệu ứng.
Mẫu đã duyệt để học nhịp: `chem_len` (kiếm). Đòn quyền cơ bản cũ: dm_quyen_don0..2 trong xuong2n/vu_khi.js (chỉ tham khảo, thế nền cũ khác).

## Xem và kiểm
http://localhost:8813/xem_bo.html?f=bo/<nhom>.json (máy chủ chạy sẵn). Trong trang: `await dai(['dm_quyen_chieu0','dm_quyen_chieu4'])` vẽ mỗi đòn một hàng 8 khung (dấu * = mốc chạm), rồi chụp một lần; `await kiemQuyen()` phải trả []. Dùng mcp__Claude_Browser__*, tự mở tab bằng tabs_create và LUÔN truyền tabId (nhiều agent dùng chung). Sửa file thì tải lại trang.
Tự soi trước khi nộp: mỗi đòn nhìn dải khung có nhận ra đang làm gì không, mốc chạm có thấy tay/chân vươn hết lực không, các đòn có khác nhau không.

## Luật
CHỈ tạo/sửa file JSON của mình. Không sửa file khác, không POST /luu, không commit. Cố xong trong ~25 lượt công cụ; trước khi grep/đọc mã lần đầu chạy `graphify query "<câu hỏi>"` (ở D:\Code\Game).
Báo cáo cuối dưới 8 dòng: mỗi đòn 1 dòng diễn biến + chỗ còn yếu.
