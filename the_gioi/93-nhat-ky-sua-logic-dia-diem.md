# Nhật ký sửa logic địa điểm — 2026-12-02

> **[SINH TỰ ĐỘNG bởi `tools/anh/t255_sua_logic_dia_diem.py`]** theo phản hồi người dùng khi thử bản xem / game. Sửa trên `demo/data.js` (sau t254). Cấu hình thế lực được ở lại khu kín: `ALLOW` (kinh tế + văn hoá) đầu file.

| Luật | Nội dung | Số lần |
|---|---|---|
| R1 | Khu tông môn / thế gia là khu kín: bỏ chợ phường; tông môn bỏ thêm khách điếm và nơi tu luyện (khu đệ tử là nhà) | 16 |
| R2 | Văn phòng chính quyền / tình báo / băng nhóm / võ phái đối địch ra khỏi khu tông môn, thế gia → khu mở gần nhất cùng nước | 42 |
| R2_khong_co_cho | Văn phòng không tìm được khu mở để chuyển (giữ nguyên) | 1 |
| R3 | Văn phòng trùng chức năng thế chỗ dịch vụ (quan phủ ↔ huyện nha, rèn ↔ tiệm rèn, dược ↔ y quán) | 77 |
| R4 | Gộp loại: nhiệm vụ + nhà lao → huyện nha; xưởng → tiệm rèn; dược các → y quán | 193 |
| R5 | Đổi tên: khách điếm / tửu lâu; y quán / dược các; tiệm rèn / xưởng chế tác | 389 |

## Ví dụ R1
- Hạo Nhạc Kiếm Phái: bỏ quan_tro, noi_tu_luyen, phuong_thi (khu kín)
- Thiền Sơn Tự: bỏ quan_tro, noi_tu_luyen, phuong_thi (khu kín)
- Thạch Hành Sơn Mặc Lũy: bỏ quan_tro, noi_tu_luyen, phuong_thi (khu kín)
- Tùng Trung Sơn Môn: bỏ quan_tro, noi_tu_luyen, phuong_thi (khu kín)
- Vạn Bảo Thương Hội Tổng Đàn: bỏ phuong_thi (khu kín)
- Giang Nam Kiếm Tông: bỏ quan_tro, noi_tu_luyen, phuong_thi (khu kín)

## Ví dụ R2
- Văn phòng Huyền Ảnh Vệ & Ngân Hình Môn: Hạo Nhạc Kiếm Phái → Hạnh Phố Thành
- Văn phòng Triều Đình Đại Dực (Lục Bộ & Cấm Quân): Hạo Nhạc Kiếm Phái → Hạc Tuyền Trấn
- Văn phòng Khất Hành Bang: Hạo Nhạc Kiếm Phái → Hạc Tuyền Trấn
- Văn phòng Huyền Ảnh Vệ & Ngân Hình Môn: Thiền Sơn Tự → Kim Hương Trấn
- Văn phòng Triều Đình Đại Dực (Lục Bộ & Cấm Quân): Thiền Sơn Tự → Kim Hương Trấn
- Văn phòng Hạo Nhạc Kiếm Phái: Thiền Sơn Tự → Hạc Tuyền Trấn

## Ví dụ R2_khong_co_cho
- Văn phòng Sa Hoàng Minh Chủ Phủ (Sa Đà)

## Ví dụ R3
- Dực Kinh Hoàng Thành: nha_mon ← văn phòng Huyền Ảnh Vệ & Ngân Hình Môn
- Dực Kinh Hoàng Thành: y_quan ← văn phòng Vạn Thảo Đan Minh
- Lạc Nhạn Trấn: nha_mon ← văn phòng Huyền Ảnh Vệ & Ngân Hình Môn
- Hạc Dương Cổ Thành: nha_mon ← văn phòng Huyền Ảnh Vệ & Ngân Hình Môn
- Hạc Dương Cổ Thành: tiem_ren ← văn phòng Hà Bình Thẩm Gia Lò Đúc
- Hạnh Phố Thành: nha_mon ← văn phòng Triều Đình Đại Dực (Lục Bộ & Cấm Quân)

## Ví dụ R4
- Dực Kinh Hoàng Thành: diem_nhiem_vu → nha_mon
- Dực Kinh Hoàng Thành: nha_lao → nha_mon
- Dực Kinh Hoàng Thành: xuong_che_tac → tiem_ren
- Dực Kinh Hoàng Thành: duoc_cac → y_quan
- Lạc Nhạn Trấn: diem_nhiem_vu → nha_mon
- Lạc Nhạn Trấn: nha_lao → nha_mon

## Ví dụ R5
- quan_tro → Khách điếm / Tửu lâu
- tiem_ren → Tiệm rèn / Xưởng chế tác
- quan_tro → Khách điếm / Tửu lâu
- y_quan → Y quán / Dược các
- tiem_ren → Tiệm rèn / Xưởng chế tác
- quan_tro → Phòng khách (nghỉ chân)

## Còn lại / ghi chú
- Tab 1 đã tính lại theo `bang_tab` mới; thành: 7 ô cố định + 6 thế lực; kinh đô 8 + 8; tông môn 6 + 2.
- Văn phòng "thế chỗ" dịch vụ (R3) có `dong_vai`; mã game (`ddK`, `ddKhopD`, `npcLoc`) đã đọc `dong_vai` và `gop` để hành động / sự kiện theo loại cũ vẫn khớp.
- Văn phòng chuyển khu (R2) có `chuyen_tu`; sự kiện nội bộ của thế lực đó đã đổi `khu.noi` / `khu_demo` sang nút mới.
- Khu thế gia giữ "phòng khách" (khách điếm) vì có người ngoài vào được; nếu muốn bỏ như tông môn thì sửa R1.
