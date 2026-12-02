# Phân bổ tài nguyên trên bản đồ: điểm, phạm vi, cường độ, chợ từng nút — 2026-12-02

> **[ĐỀ XUẤT, SINH TỰ ĐỘNG bởi `tools/he/x08_phan_bo_tai_nguyen.js`; chưa duyệt; chưa nối vào game]** Theo yêu cầu người dùng: phân tài nguyên (dược liệu, khoáng vật, yêu thú, mỏ…) ra toàn bản đồ theo độ phổ biến, quốc gia, môi trường; mỗi điểm có phạm vi và cường độ; chúng quy định chợ làng / trấn / thành, trao đổi giữa các khu vực, vũ khí / công pháp đặc sản, đồn điền, nuôi trồng, đánh chiếm. Dữ liệu: `du_lieu/tai_nguyen_phan_bo.json`; CSV: `the_gioi/xuat/tai-nguyen-diem.csv`, `cho-nut.csv`; xem trên `demo/xem_ban_do.html` (nút "Tài nguyên").

## 1. Nguồn và nguyên tắc
- **Nguồn**: 156 nguyên liệu (`nguyen_lieu.json`: dược liệu 35, địa bảo 12, khoáng 32, phụ liệu 2, vật rớt yêu thú 75; có độ hiếm, dải 1–5, nguyên tố, môi trường, nơi bán, bán từ tầng nào); 210 nút (môi trường, quốc gia, thế lực); các địa điểm "mỏ / ruộng vườn" sẵn có; vùng yêu thú 23.
- **Độ phổ biến → số điểm**: phổ thông 7–10 điểm, ít gặp 3–5, hiếm 1–3, kỳ trân 1 (khoáng ×0,8; địa bảo ×0,7). **Yêu thú**: đặt đúng vùng yêu thú trong `vung_gap` (không random).
- **Môi trường**: bảng ánh xạ môi trường nguyên liệu ↔ môi trường nút (rừng, núi, tuyết, đầm lầy, sa mạc…); nút có địa điểm "mỏ" được ưu tiên ×3 cho khoáng.
- **Quốc gia**: thiên lệch theo nguyên tố (Vạn Diệp: mộc / độc; Tuyết Sơn: băng; Sa Đà: hỏa / thổ; Thiết Lân: kim / phong; Vân Thủy và Phù Hải: thủy…) — **mềm** (×1,1–2), không cấm.
- **Nguy hiểm**: dải cao ở vùng nguy hiểm (vùng yêu thú, cấm địa, thôn xa); thành lớn (T1, T2) **không** có điểm hoang dã (chỉ nhập hàng).
- **Điểm gom** theo (nút, loại): `mỏ`, `vùng dược liệu`, `điểm địa bảo`, `bãi yêu thú`; mỗi điểm có **phạm vi** (bán kính, đơn vị bản đồ 0–100), **cường độ** từng nguyên liệu, **quy mô** (lognormal) → mỏ có **trữ lượng**, **người khai thác min–max**; **mỏ mới sinh khi mỏ dùng hết 2/3** (the_gioi/38 §1; ở đây chỉ có bảng khởi đầu theo hạt).
- **Sở hữu / chiếm**: điểm gán thế lực cấp C3–C4 (hoặc C2) của nút gần; vùng yêu thú vô chủ; `chiem_duoc` = có chủ và không phải vùng yêu thú (nối the_gioi/36 §4.3, §5).
- **Cơ sở**: `khai_thac` (mỏ), `thu_hai`, `don_dien` (vùng dược có nguyên liệu trồng được: phổ thông / ít gặp, dải ≤ 3), `san`, `nuoi` (bãi thú bậc ≤ 2), `thu_thap`. **Đồn điền khởi đầu**: nút T4 / T3 có ruộng / vườn dược.

## 2. Từ điểm suy ra chợ (mỗi nút)
1. **Sản xuất** = Σ cường độ × (1 − khoảng cách / phạm vi) của mọi điểm phủ tới nút; ≥ ngưỡng 0,12 thì nút "sản xuất" món đó.
2. **Bán** = món có **cơ sở dịch vụ** hợp (`noi_ban`: hiệu thuốc / tiệm rèn / thương hội / đạo môn; cơ sở lấy từ địa điểm của nút), **đủ tầng** (`ban_tu_dia_tang`), và **có nguồn**: sản tại chỗ, hoặc **nhập** từ nút sản xuất gần nhất theo **đường cạnh ngắn nhất** (≤ 6 chặng, ≤ 1800 km).
3. **Thiếu** = món phổ thông / ít gặp cơ sở cần mà không có nguồn trong tầm. **Xuất** = nút nguồn gần nhất của các nút nhập (danh sách nơi nhận).
4. **Vũ khí đặc sản** (đề xuất): khoáng → kiếm / đao / thương; vùng rừng + vật rớt thú → cung / gậy / quyền (găng); độc dược + khoáng → ám khí. **Hướng công pháp** = nguyên tố sản xuất nhiều nhất (nhãn; nguyên tố không tính khắc chế — hướng A, the_gioi/95).
5. **Giá giữ cố định** (kinh_te.js G10.1); chợ quyết **bán gì** và **luồng hàng**, không quyết giá (sau này có thể thêm hệ số khan hiếm).

## 3. Kết quả (hạt 20261203)
- **205 điểm** (Vùng dược liệu 112 · Điểm địa bảo 15 · Mỏ 57 · Bãi yêu thú 21); **43 đồn điền khởi đầu**. Kiểm: mọi nguyên liệu đều có điểm, mọi vùng yêu thú đều có nút.
- Nút (không tính vùng yêu thú) không sản xuất gì: 7; không có mặt hàng bán: 6. Số mặt hàng bán trung bình: 26.4 (theo cấp: T1 43.4, T2 33.7, KDB 10.7, T3 35.5, T4 17.3, VY 0).

| Quốc gia | Mỏ | Vùng dược liệu | Điểm địa bảo | Bãi yêu thú |
|---|---|---|---|---|
| Vân Thủy | 12 | 24 | 1 | 0 |
| Đại Dực | 13 | 32 | 2 | 2 |
| Vạn Diệp | 3 | 12 | 2 | 2 |
| Tuyết Sơn | 7 | 11 | 3 | 1 |
| Thiết Lân | 8 | 11 | 1 | 2 |
| Sa Đà | 7 | 10 | 3 | 1 |
| Phù Hải | 3 | 9 | 0 | 0 |
| Vô chủ | 4 | 3 | 3 | 13 |

## 4. Móc nối sau (chưa làm)
- **Game**: `kinh_te.js` / `sinh_hoat.js` đọc `cho[nút].ban` thay bảng bán theo dải; thương đoàn (Phase 2 bước 7) chạy theo `xuat` → `nhập`; hái thuốc / khai thác theo `san_xuat` và cường độ; mỏ có trữ lượng giảm và sinh mỏ mới khi dùng hết 2/3.
- **Thế lực**: đánh chiếm điểm (`chiem_duoc`), lao động min–max (the_gioi/36 §4.3), thế lực suy khi mất mỏ.
- **Đồn điền / nuôi trồng**: thế lực hoặc người chơi xây ở điểm `co_so: don_dien / nuoi`; sản lượng theo cường độ × nhân công; nối thời gian theo tháng (the_gioi/91).
- **Vũ khí / công pháp đặc sản**: dùng làm trọng số cho tiệm rèn bán loại binh khí nào và công pháp nào truyền ở nút (nhãn nguyên tố).
- **Cần chốt**: số điểm / độ hiếm, phạm vi, ngưỡng sản xuất, ngưỡng nhập (chặng, km), có thêm hệ số khan hiếm lên giá hay không.
