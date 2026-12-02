# Nâng cấp khuôn địa điểm: Tab 1 / Tab 2 — kết quả — 2026-12-02

> **[SINH TỰ ĐỘNG bởi `tools/anh/t253_nang_cap_dia_diem_tab.py`; chưa duyệt]** Luồng mới bước 1. Thiết kế: `the_gioi/84` §9. Dữ liệu: `du_lieu/khuon_dia_diem.json` (`bang_tab`, `loi_ra`, 9 loại mới) và `du_lieu/dia_diem_khu.json` (`tab`, `o`, `tab1`, `tab2_so`).

Địa điểm cũ giữ nguyên: 2523 (gồm 278 đặc thù dt:*). Địa điểm mới thêm: 538. Chưa nối vào demo.

| Khuôn | Số khu | Ô cố định | Ô thế lực | Tab 1 TB / max | Tab 2 TB / max | Ô thế lực còn trống | VP thế lực dư → Tab 2 |
|---|---|---|---|---|---|---|---|
| trung_tam | 7 | 12 | 8 | 20.0 / 20 | 15.9 / 21 | 0 | 26 |
| thanh | 15 | 10 | 6 | 14.9 / 16 | 8.8 / 15 | 17 | 19 |
| the_gia | 10 | 4 | 3 | 6.9 / 7 | 11.4 / 16 | 1 | 22 |
| tong_mon | 12 | 8 | 2 | 10.0 / 10 | 12.8 / 22 | 0 | 28 |
| hac_thi | 2 | 2 | 2 | 4.0 / 4 | 5.0 / 7 | 0 | 1 |
| can_cu | 3 | 4 | 2 | 5.7 / 6 | 11.0 / 15 | 0 | 13 |
| cam_dia | 5 | 2 | 0 | 2.0 / 2 | 12.6 / 20 | 0 | 33 |
| tran | 41 | 7 | 4 | 9.0 / 9 | 6.8 / 10 | 83 | 0 |
| thon | 92 | 5 | 1 | 6.0 / 6 | 4.2 / 9 | 0 | 46 |

Kiểm tự động: 0 lỗi.

## Sai khác so với bảng §9.4 (cần biết)
- Cổng (`cong`, `cong_gia_toc`, `cua_vao_an`) và **sơn môn** (`son_mon`) là **lối ra**, không là ô → tông môn còn 8 ô cố định (bảng §9.4 ghi 9 kể cả sơn môn), thế gia 4 (bảng ghi 7: "khu nhà ở", "từ đường", phòng khách chưa là loại địa điểm — thêm sau nếu muốn), cứ điểm ngầm 4, hắc thị 2, cấm địa 2.
- Thôn: nhà thuốc (`y_quan`) và sạp chợ (`phuong_thi`) thành **luôn có** (92 thôn), cộng bãi đất luyện võ.
- Ưu tiên ô thế lực (tạm, chờ §7 câu 3): chủ khu → cấp C mạnh (C0 trước) → hạng. Thế lực không có ô: `tran_o = true`, vào Tab 2.
- `ben_nuoc` đã là loại địa điểm nhưng **chưa đặt vào khu nào** (cần địa hình theo khu).
- Chưa đụng demo: `demo/` vẫn chạy bản cũ (t186). Nối vào demo ở bước 3.
