# Cơ duyên cao tầng (E3 phần 4): thế lực trung và lớn — 2026-11-20

> Mở rộng 42 cho **40 thế lực tầng C2, C1, C0** (tầng theo `nguong_nguy_hiem.json`, đã tính 5 thế lực bị nâng từ C3 lên C2). **[CHỐT]** = lời người dùng trước đó; **[ĐỀ XUẤT]** = tôi đặt, chưa duyệt. Dữ liệu: `du_lieu/co_duyen_mau_cao_tang.json` (**23 mẫu tham số**, sinh bởi `tools/anh/t171_mau_cao_tang.py`); tạo ván bằng `t169` (`bake_cao`, `bake_all`); kiểm tra ở [44](44-kiem-tra-gan-co-duyen.md). Cùng nguyên tắc 42 §10: gán lúc tạo ván theo seed, **tên nhiệm vụ chỉ theo thế lực**, văn bản dùng chức vụ, không tên người; thế lực mất thì sự kiện mất.

## 1. Vì sao có bộ riêng — [ĐỀ XUẤT]
- Thế lực nhỏ có trần vùng 5–15, nên người chơi nấc 14–18 gần như không có chuyện (44 §2: nấc 14–17 chỉ còn 1 sự kiện, nấc 18 có ván không có).
- Thế lực C2, C1, C0 có trần vùng 14–18. Sự kiện "trong vùng" của chúng đã phủ nấc cao; người chơi mạnh hơn cả vùng ở cấp này không còn (nấc tối đa 18), nên **không có kiểu `vuot_vung`**; thay bằng nhóm `dinh_cao` (trần được phép cao hơn nấc cao nhất của vùng, theo quy tắc 42 §2).

## 2. Ba nhóm mẫu
| Nhóm | Số mẫu | Nấc | Nội dung |
|---|---|---|---|
| `thuong` | 12 | 8–18 | 4 mẫu thành viên (mật nghị, thăng cấp, truy nội gián, mặt trận ngoài), 4 mẫu người ngoài (đi sứ, cầu viện cấp cao, đấu danh dự, món nợ lớn), 4 mẫu bất kỳ (hội minh, kỳ ngộ ngàn năm, thiên tai, mật thất) |
| `dac_biet` | 8 | 9–18 | **chia phe** (2: thành viên bị hai phe lôi kéo, người ngoài bị hai phe thuê), **giúp thiếu chủ**, **người dẫn đường lộ mặt phản diện**, **cứu người của thế lực**, **con tin giữa hai thế lực**, **tin đại kiếp** (2) |
| `dinh_cao` | 3 | 14–18 | **người mạnh nhất nhìn xuống** (quyết sinh sát), **thách đấu thủ lĩnh** (thắng thì tha / phế / giết), **di sản của người tiền nhiệm** (truyền thừa có giá) |

## 3. Các yêu cầu đã dùng (từ cuộc trao đổi trước)
- **Chia phe (kéo vào một trong hai phe của thế lực đang chia rẽ)** [CHỐT yêu cầu]: `CP01` (thành viên), `CP02` (người ngoài). Phần thưởng mới `chon_phe` ghi người chơi theo phe nào (`chinh_thong` / `cai_to` / `trung_lap`) kèm `doi_quan_he` và `ke_vi`.
- **Giúp thiếu chủ gia tộc, gán thiện cảm** [CHỐT yêu cầu]: `CP03`. Người kế vị bị uy hiếp; chọn giao kẻ ám hại, báo thủ lĩnh hay giữ bằng chứng.
- **Người dẫn dắt mình là kẻ phản diện** [CHỐT yêu cầu]: `CP04`. Người dạy bạn nhờ giúp "vì thế lực", thực ra tranh quyền; người chơi có thể làm theo (hại người vô tội), vạch mặt hoặc rút.
- **Cứu ai đó**: `CR01` (người của thế lực bị thế lực khác giữ), `CR02` (con tin).
- **Đại kiếp** (nối doc 15 và 17: Phản Thiên và Theo chỉ thị Tu): `CD01`, `CD02`; chỉ ghi dấu ấn và quan hệ, chưa có cơ chế đại kiếp riêng.
- **Người mạnh nhất nắm sinh sát**: `CX01` (loại thưởng `quyen_sinh_sat`), `CX02` thách đấu thủ lĩnh (nối 37 §3).
- **Hậu quả có hại, dấu ấn, canh_bao**: dùng lại 41 §11; mọi mẫu nặng có `canh_bao`.

## 4. Loại thưởng mới
`chon_phe` (phe người chơi theo), `quyen_sinh_sat` (đối tượng người chơi quyết sinh sát), cùng các loại đã có: `doi_quan_he`, `de_nghi_chuc_vu`, `ke_vi`, `gia_nhap`, `cong_hien`, `dau_an`, `thuong_tich`, `phuc_kich`.

## 5. Kết quả tạo ván và kiểm tra (30 ván, xem 44)
- Mỗi thế lực cao tầng nhận **3 sự kiện thường** (thành viên, người ngoài, bất kỳ) + **1–2 đặc biệt** + **1 đỉnh cao** = 5–6 sự kiện; **~222 sự kiện / ván** cho 40 thế lực. Tổng một ván: **~513 sự kiện** (nhỏ + cao tầng).
- **Độ phủ nấc nâng lên:** trước khi có cao tầng, nấc 14–17 chỉ có 1 sự kiện, nấc 18 có ván không có. Nay **tối thiểu 5 sự kiện mỗi nấc, ở cả 7 nước** (0 trên 144 ô (nước, nấc) bị trống).
- Chỗ trống chưa điền: **0**. Rò tên thủ lĩnh: **0 ván / 30**. Cùng seed cùng kết quả. Tạo ván (nhỏ + cao tầng) trung bình ~50 ms, ~1,3 MB.
- Sửa trong lúc làm: quy tắc "trần cao hơn nấc cao nhất của vùng" (42 §2) cho nhóm `dinh_cao`; trước khi sửa, nấc 18 ở Vạn Diệp vẫn trống vì không thế lực Vạn Diệp nào có nấc thủ lĩnh 18.

## 6. Hạn chế nói thẳng
- Mẫu cao tầng chỉ **23**; một số mẫu có thế lực phụ (`CT05`, `CT09`, `CR01`, `CR02`) chọn láng giềng cùng nước hoặc cùng nút, có thể ghép thế lực nhỏ với thế lực lớn.
- Cốt truyện **cùng khung giữa các thế lực**; chỉ khác tên, chức vụ, kho giá trị, nên cần viết thêm mẫu hoặc chuỗi viết tay cho thế lực quan trọng (Triều Đình Đại Dực, Huyền Ảnh Vệ, Hắc Thiên Ma Giáo, Thiên Ngoại Lâu…).
- Nội dung đại kiếp mới là bề mặt: không có cơ chế chọn phe đại kiếp thật, chỉ dấu ấn.
- Mẫu có chức vụ tên cụ thể (ví dụ "Hoàng Đế", "Đại Nội Tổng Quản") do bảng chức vụ quyết; một số thế lực ít chức vụ (C0 có 9–20, C1 7–13) có thể trùng chức vụ giữa các vai.
- Nấc 18: 5 sự kiện tối thiểu, đủ để người chơi đỉnh cao vẫn có chuyện, nhưng khá ít so với nấc 10–13 (6–7).

## 7. Câu hỏi còn mở
1. Chia phe: kết cục (thế lực tan, đổi chủ, thành hai thế lực) do mô phỏng hay do bạn quy định?
2. Thách đấu thủ lĩnh: có cho tối đa 1 lần / thế lực / người chơi (đề xuất có), tránh cày kế vị?
3. Có muốn viết tay thêm chuỗi riêng cho 8 thế lực C0 (mỗi nước một thế lực lớn nhất) không?
