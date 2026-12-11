# Đề bài: ĐÒN NỐI kiếm (keo dán giữa các đòn đơn, không gây sát thương)
Đọc trước bo/DE-BAI-KIEM.md (định dạng khung, góc, luật cơ thể, cách xem). Phần khác nhau ghi dưới đây.

## Thế neo
bo/neo.json: 6 thế lấy từ kho đòn đơn (kiếm cao / giữa / thấp × trước / sau). Mỗi thế = THE đè thêm các khoá trong file.
Mỗi đòn nối ghi "tu" và "den" (tên neo, hoặc "THE"); khung ĐẦU và CUỐI phải đúng thế đó (gx khung cuối giữ quãng đã đi; ghi đủ bộ khoá mỗi khung).

## Định dạng
{"DONG": {"kn_...": {"ten":"...","noi":true,"tien":true,"tu":"thap_truoc","den":"cao_sau","cham":[],"moc":[a,b],"k":[...]}}}
- Không có "vk". moc = [giây vào dáng đặc trưng, giây rời dáng đó].
- Đòn nối phải GỌN: đổi kiếm 0.22–0.5 s, đổi thân 0.4–1 s. Mượt, có đà, không khựng lâu; đà của đòn trước chảy tiếp (đừng quay về thế thủ ở giữa).
- "vet": 0.

## Đòn đổi THÂN phải dùng chung được cho mọi vũ khí
Tay cầm kiếm (au, af, sw) và kiếm giữ gần như THE (lệch ít, chỉ đối trọng); cái hay nằm ở chân, hông, lưng, đầu. Sau này tay sẽ được thay bằng thế cầm của vũ khí khác.

## Kiểm
`await kiemNoi()` phải trả [] (thay cho kiemKiem). Soi bằng dai() / xem().
CHỈ sửa file JSON của mình (script sinh đặt tên gen_<nhom>.js). Cố xong trong ~25 lượt công cụ. Báo cáo cuối dưới 8 dòng.
