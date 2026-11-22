# Địa điểm sâu cho 20 thế lực C2 — 2026-11-21

> **[ĐỀ XUẤT, chưa duyệt].** Sinh/kiểm bằng `tools/anh/t188_dia_diem_c2.py`; dữ liệu `du_lieu/dia_diem_c2.json`, gộp vào `dia_diem_khu.json` (`nguon:"c2"`, id `dt:c2_<mã thế lực>_<khoá>`), đã nạp vào demo (t186). Nối tiếp 61, 62. Không đổi bậc 1/2.

## 1. Nguyên tắc
- **Cùng lĩnh vực dùng cùng form** (theo ý bạn: form giống nhau, địa điểm khác chỉ bổ sung): hàm form `f_phat`, `f_kiem`, `f_dao`, `f_thuyphi`, `f_vu`; phần riêng viết tay.
- Đặt tại **khu nhà** của thế lực (`nut_nha`); nếu trống (Huyền Cực Tông, Khất Hành Bang, Kim Luân, Sa Sa Lục Đạo) thì tại khu **tổng đàn** của phân đà (`phan_da.json`): Huyền Cực Tông → Hạo Nhạc, Khất Hành Bang → Lạc Nhạn Trấn, Kim Luân → Hỏa Diệm Lũy, Sa Sa → Hắc Thạch Dịch Trạm.
- NPC quầy là **chức vụ có thật** của thế lực; quyền vào và ẩn/lộ như 59.

## 2. Các form
| Lĩnh vực | Thế lực | Form chung | Riêng |
|---|---|---|---|
| Phật môn | Thiền Sơn Tự, Vạn Phật Tự, Kim Luân Đại Thừa Tự | Đạt Ma Viện, Giới Luật Viện, La Hán Đường, Bát Nhã Đường, Tri Khách Điện + **Dược Vương Viện, Tri Sự Đường** | Thiền Sơn: Thập Nhị La Hán trận; Kim Luân: Đại Hùng Điện |
| Kiếm đạo phái | Hạo Nhạc, Thái Hồ Vấn Kiếm Các, Băng Phách Cung | Truyền Công Đường, Chấp Pháp Đường, Hộ Sơn Điện, Ngoại Vụ Đường, Dược Đường | Băng Phách: Ngoại Vụ kín (ẩn thế) |
| Đạo môn | Huyền Cực Tông, Tùng Sinh Kiếm Đạo Quán | Chính điện đạo quán, Giám Viện, Đan Phòng, Tàng Kinh Các đạo gia, Tri Khách Đạo Nhân | — |
| Thuỷ phỉ | Hắc Đò Hội, Bích Ba Đảo, Cửu Long Hải Đạo Đoàn | Lều Quân Sư, Kho Chiến Lợi, Nhà Hoa Tiêu, Bến hạm đội | — |
| Độc cổ vu | Hỏa Ma Tông, Vạn Độc Giáo | Điện Giáo Chủ/Cổ Vương, Đàn Đại Vu Sư, Vu Y đường | — |
| Riêng | Khất Hành Bang, Sa Sa Lục Đạo, Thiết Mộc Hãn Tộc, Ma Thần Trảo Điện, Thú Vương Điện, U Minh Đảo, Linh Nhĩ Thần Mộc | mỗi thế lực 3–5 địa điểm theo chức vụ cấp 1–4 | Khất cái: Miếu hoang tin tức; Ma Thần: Sát Thủ/Mật Thám Đường; Thú Vương: Bãi huấn thú, Thú Y viện; U Minh: Kho lưu trữ, Viện Thám Tử; Linh Nhĩ: Xưởng khôi lỗi, Phòng chế tạo |

## 3. Kết quả
83 địa điểm / 19 khu (một khu có hai thế lực C2: Hạo Nhạc có thêm Huyền Cực Tông, nên chật hơn: 32 địa điểm). Kiểm tra tự động 5/5 PASS (id duy nhất; nối/quyền/hiển thị/chức vụ hợp lệ, không trùng tên; đủ 20 thế lực C2; thế lực có mặt tại khu; form đồng nhất theo lĩnh vực). Demo: 13 địa điểm khoá, thử Hạo Nhạc: Chấp Pháp/Giám Viện cần chức vụ; Dược Đường trả phí hoặc thành viên; Ngoại Vụ, Tri Khách mở; không lỗi console.

## 4. Chờ chốt
1. **Khu nhà của bốn thế lực không có `nut_nha`** là suy từ tổng đàn phân đà; có thể muốn gán nhà riêng (ví dụ Huyền Cực Tông có sơn môn riêng thay vì ở chung Hạo Nhạc).
2. Hai thế lực chung một khu (Hạo Nhạc, Thiền Sơn Tự có Huyền Cực Tông) làm khu rất đông địa điểm; cần quyết giữ hay giảm.
3. Chưa gắn NPC cụ thể vào chức vụ, chưa nối chức năng thật (Chấp Pháp, Truyền Công, Đan Phòng...) vào demo; chưa nối thêm sự kiện riêng của từng thế lực vào các địa điểm (ví dụ cơ duyên C2 gắn vào Kiếm Trủng, Tháp Lâm).
