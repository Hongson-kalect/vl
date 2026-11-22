# Thế lực chi tiết: phân đà, NPC thân phận, bản môn (sinh bởi t152_the_luc_chi_tiet.py)

> **Khung mẫu, số liệu tham khảo, chưa duyệt.** Dữ liệu: `du_lieu/ho_so_the_luc.json` (99 thế lực), `du_lieu/ky_nang_the_luc.json` (206 kĩ năng bản môn, 22 kĩ năng lai). Bảng kĩ năng: `26a-ky-nang-ban-mon.md`. Quy tắc cừu hận bản môn và kĩ năng lai: xem mục 3–4 dưới.

## 1. Hồ sơ mỗi thế lực gồm gì

| Mục | Ý nghĩa |
|---|---|
| `phan_da` | các nơi có phân đà / chi đà / điểm liên lạc: tên nơi, nước, địa tầng, nấc đà chủ (gồm nút lớn và khu thấp T2–T4 đã sinh ở `14`, `14a`) |
| `npc_co_y_tao` | NPC **cố ý tạo, có thân phận** (người đứng đầu, phó, trưởng lão, chấp pháp…): số tối thiểu và tối đa theo cấp 1–5, lấy từ khung chức vụ (`08`) |
| `npc_tu_do_sinh_theo_pham_vi_toi_da` | **trần NPC tự do** (cấp 6–7) sinh theo phạm vi: quân số / 200, kẹp theo tầng (sàn–trần: C0 40–300, C1 30–200, C2 20–120, C3 8–60, C4 4–30) |
| `tam_anh_huong` | **tầm ảnh hưởng** suy từ bản đồ phạm vi (`06`): số nút chi phối, số nút hiện diện, số nước; mức `diem` / `vung` / `quoc_gia` / `da_quoc_gia` |
| `ban_mon` | danh sách kĩ năng bản môn |
| `muc_bao_thu_ban_mon` | 0–5, mức thế lực giữ kín và truy cứu người ngoài dùng bản môn (mục 3) |

**Cách mình hiểu "npc tự do":** là NPC sinh theo phạm vi ảnh hưởng (cấp 6–7, vô danh hoặc ít tên) đứng ngoài nhóm NPC cố ý tạo; bạn sửa nếu ý khác.

## 2. Tổng quan theo tầng

| Tầng | Số thế lực | Phân đà trung bình | NPC cố ý tạo (min–max, trung bình) | Trần NPC tự do (trung bình) | Bản môn (trung bình) |
|---|---|---|---|---|---|
| C0 | 8 | 10.1 | 20–33 | 259 | 3.0 |
| C1 | 12 | 14.1 | 12–21 | 56 | 2.7 |
| C2 | 20 | 5.8 | 12–18 | 29 | 2.9 |
| C3 | 34 | 1.2 | 7–12 | 8 | 2.0 |
| C4 | 25 | 1.1 | 3–6 | 4 | 1.0 |

### Đại Dực (chi tiết thử nghiệm, vì lớp thấp Đại Dực đã đầy đủ)

| Thế lực | Tầng | Phân đà (nước) | NPC cố ý tạo | Trần NPC tự do | Tầm ảnh hưởng | Bản môn |
|---|---|---|---|---|---|---|
| Huyền Ảnh Vệ & Ngân Hình Môn | C0 | 18 (Đại Dực 18) | 19–32 | 150 | quoc_gia | 3 |
| Triều Đình Đại Dực (Lục Bộ & Cấm Quân) | C0 | 17 (Đại Dực 17) | 27–40 | 300 | vung | 3 |
| Càn Khôn Đạo Minh | C1 | 12 (Tuyết Sơn 4, Vân Thủy 3, Đại Dực 2) | 12–15 | 30 | da_quoc_gia | 3 |
| Thiên Ngoại Lâu | C1 | 15 (Đại Dực 4, Vân Thủy 3, Thiết Lân 2) | 18–24 | 30 | da_quoc_gia | 3 |
| Huyền Cực Tông | C2 | 6 (Đại Dực 6) | 11–14 | 40 | vung | 3 |
| Hạo Nhạc Kiếm Phái | C2 | 5 (Đại Dực 5) | 13–16 | 20 | vung | 3 |
| Khất Hành Bang | C2 | 8 (Đại Dực 5, Sa Đà 2, Vân Thủy 1) | 18–22 | 50 | vung | 3 |
| Thiền Sơn Tự | C2 | 4 (Đại Dực 3, Vùng đệm 1) | 13–16 | 20 | quoc_gia | 3 |
| Dực Kinh Thôi Thị | C3 | 2 (Đại Dực 2) | 6–10 | 8 | vung | 2 |
| Huyết Đao Môn | C3 | 1 (Đại Dực 1) | 8–11 | 8 | vung | 2 |
| Hà Bình Thẩm Gia Lò Đúc | C3 | 2 (Đại Dực 2) | 5–8 | 8 | vung | 2 |
| Khang Lạc Tiền Trang | C3 | 1 (Đại Dực 1) | 10–20 | 8 | vung | 2 |
| Long Môn Tiêu Cục | C3 | 1 (Đại Dực 1) | 10–17 | 8 | vung | 2 |
| Hạc Dương Hắc Hổ Phái | C3 | 1 (Đại Dực 1) | 6–8 | 8 | vung | 2 |
| Hạc Dương Kim Đao Môn | C3 | 1 (Đại Dực 1) | 6–8 | 8 | vung | 2 |
| Nam Viên Thiền Tự | C3 | 1 (Đại Dực 1) | 7–10 | 8 | vung | 2 |
| Thanh Loan Phái | C3 | 1 (Đại Dực 1) | 6–8 | 8 | vung | 2 |
| Thanh Long Trại Thổ Phỉ | C3 | 1 (Đại Dực 1) | 7–11 | 8 | vung | 2 |
| Thạch Hành Mặc Môn Lũy | C3 | 1 (Đại Dực 1) | 7–12 | 8 | vung | 2 |
| Tùng Trung Ám Vũ Môn | C3 | 1 (Đại Dực 1) | 6–8 | 8 | vung | 2 |
| Bách Thảo Dược Hiệu | C4 | 1 (Đại Dực 1) | 3–7 | 4 | diem | 1 |
| Lạc Nhạn Võ Quán | C4 | 1 (Đại Dực 1) | 2–2 | 4 | diem | 1 |
| Trường Hà Thủy Hầu Bang | C4 | 1 (Đại Dực 1) | 4–8 | 4 | diem | 1 |
| Tử Vong Hác Tiêu Tặc Trại | C4 | 1 (Đại Dực 1) | 4–8 | 4 | diem | 1 |
| Xích Phong Thảo Khấu | C4 | 1 (Đại Dực 1) | 4–8 | 4 | diem | 1 |

## 3. Cừu hận khi người ngoài dùng kĩ năng bản môn (đề xuất, chờ chốt)

**Mình nghĩ nên có**, nhưng có điều kiện để không phạt oan người chơi và NPC học bằng cách chính đáng.

| Khâu | Quy tắc đề xuất |
|---|---|
| Khi nào tính | người **không thuộc thế lực** và **không được phép** thi triển bản môn **trước mắt người thế lực biết nó** (nhận ra chiêu) |
| Mức nặng | `do_kin` của kĩ năng × `muc_bao_thu` của thế lực. `pho_truyen` (mức 0–1) không gây cừu hận; `ban_mon` gây cừu hận; `bi_truyen` (kĩ năng lõi của C0–C2) gây cừu hận nặng, có thể bị truy sát |
| Ai nhận ra | người thế lực có mặt, hoặc có bản môn cùng nhánh; xác suất nhận ra theo cấp và độ thuần thục của người dùng; **dùng nơi vắng thì không bị phát hiện** |
| Lan truyền | **chỉ lan nếu nhân chứng còn sống và báo về** (đúng ý bạn); dùng mô hình thù hận lan truyền đã có (`11`): theo cấp, vai trò, phân đà, 0,6 mỗi bước |
| Ngoại lệ (không cừu hận) | **thế lực bán công khai** (`ban_cong_khai`, bán thật chứ không bán chui; hiếm), được **truyền hợp lệ** (có thầy bảo lãnh, thành viên truyền), **xuất môn hợp lệ**, **tặng bởi chủ môn**, biến thể đã đổi chiêu (không còn là bản môn) |
| Cơ duyên (nhặt bí tịch) | có **thời gian ân hạn**, người chơi chọn: **xin phép / trả giá / gia nhập / giấu không dùng nơi công cộng**; không phạt ngay |
| Lựa chọn của người chơi | thu liễm (không dùng), xin truyền, trả nợ bằng nhiệm vụ, gia nhập; hoặc chấp nhận bị truy |

**Lý do nên làm:** tạo nguy cơ thật cho việc "học lén", làm thế giới giang hồ có luật; tận dụng mô hình thù hận và thông tin đã có; mỗi thế lực khác nhau (bảo thủ khác nhau). **Rủi ro:** phạt người chơi nhặt bí tịch cơ duyên; tránh bằng ân hạn và ngoại lệ. Mức bảo thủ theo lĩnh vực: ma giáo, sát thủ 5; kiếm phái, đạo môn, quan phủ, cơ quan, độc cổ, hào tộc 4; phật môn, dược, rèn, man tộc, thổ phỉ, hải tặc, tình báo, dệt may 3; thương, tiêu cục, khất cái, tu hành, ngọc trai, thuê 2; vận tải, ngư thú 1; lãng nhân 0 (không có bản môn).

## 4. Kĩ năng lai (đã chốt: có, phủ cả ba lớp, chủ yếu ở thế lực)

- Một **võ kĩ có `nguyen_to_phu`**: sát thương vật lý theo võ kĩ, **thêm trạng thái xấu của nguyên tố** (xác suất tham khảo 25%) và **một phần sát thương nguyên tố** (`ti_le_sat_thuong_nguyen_to`, tham khảo 25%), tốn thêm nội công.
- Khắc nguyên tố chỉ áp lên **phần nguyên tố** (không nhân cả đòn).
- Hiện có **22** kĩ năng lai ở lớp thế lực; thêm vài cái ở lớp vùng văn hoá và quốc gia (xem `25b`).
