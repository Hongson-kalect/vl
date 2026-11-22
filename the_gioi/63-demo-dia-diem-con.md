# Demo: đi trong khu (địa điểm con) — 2026-11-21

> Gắn dữ liệu 59, 61, 62 vào `demo/` (Đại Dực, 12 nút). Nạp: `tools/anh/t186_nap_dia_diem_demo.py` (chạy SAU `t182_xuat_demo.py`, ghi `DATA.dia_diem` vào `demo/data.js`); giao diện: `tools/anh/t187_patch_demo_dia_diem.py` (một lần, đã vá `demo/demo.js`, chạy lại an toàn). Chạy: `preview_start demo` (cổng 8810).

## Những gì có trong demo
- Khung **"Trong khu"** ở cột trái: khuôn của khu, địa điểm hiện tại, giờ trong ngày (x/24), các địa điểm gom theo nhóm (dịch vụ, chính quyền, thế lực, tu luyện, chế tác, di chuyển, hoang dã); nút nhỏ kèm giờ đi; ở nơi đang đứng hiện chức năng, chức vụ quầy, thế lực, quyền vào.
- **Đi trong khu** tốn giờ (đường ngắn nhất theo đồ thị nhỏ: nối hub + đường tắt); quá 24 giờ thì sang ngày (gọi `ngayQua`, có thể trigger sự kiện giống "nghỉ").
- **Quyền vào** chạy thật: `cong_khai`, `thu_han` (thù hận < 30 với thế lực chủ), `canh_gioi` (nấc ≥ 5, đề xuất), `thanh_vien`, `quen` (có NPC thân thiện trong khu), `tra_phi` (thu phí ~0,1% giá nền khi chỉ có cách trả phí), `chuc_vu` (luôn khoá vì demo chưa có chức vụ); hỗ trợ `a|b` (một trong) và `a+b` (đủ cả). Địa điểm bị khoá hiện với 🔒 và lý do khi rê chuột.
- **Địa điểm ẩn:** chỉ hiện khi bấm "Dò hỏi nơi kín", cần NPC trong khu đủ quen (cùng luật độ quen, 29 §5.7).
- **Chức năng nối sẵn:** Y quán / Y đường / Vu Y (chữa thương), Quán trọ (nghỉ 1 ngày), Phường Thị / Dược Các / Chợ / Hắc thị / Chùa nhỏ (mua Thuốc cầm máu). Các nơi khác chỉ hiện thông tin ("chức năng chưa nối vào demo").
- Đổi nút (đi giữa các nút) đưa về Phố chính.

## Đã thử trong trình duyệt
Nạp đủ 12 nút (12-29 địa điểm mỗi nút; 4 điểm ẩn, 9 điểm khoá); đi tới địa điểm mở, bị chặn ở Hoàng cung/Chiếu Ngục (cần chức vụ); trả phí ở Tiền trang (25 bạc); dò hỏi khi chưa quen bị từ chối, sau khi NPC thành "tin cẩn" thì lộ Địa đạo dưới hoàng thành; 12 chặng đi làm sang ngày 2; chuyển nút reset về Phố chính; không có lỗi console.

## Chưa làm / giới hạn
Chỉ 12 nút Đại Dực (chưa nạp 56 khu và các nước khác, 57 §3); chức vụ chưa có nên mọi nơi `chuc_vu` bị khoá; nhà lao, nhiệm vụ, tàng kinh, đấu trường... mới là thông tin chưa có hành động; NPC chưa gắn vào quầy; văn phòng thế lực giới hạn 6 mỗi khu trong demo; chưa gắn địa điểm thêm do sự kiện (60) vào demo.
