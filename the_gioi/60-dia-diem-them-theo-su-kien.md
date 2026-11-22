# Địa điểm thêm theo sự kiện (ẩn, lộ theo giai đoạn, ngoài bản đồ) — 2026-11-21

> **[ĐỀ XUẤT dựa trên lời chốt của bạn; số liệu tham khảo].** Sinh/kiểm bằng `tools/anh/t183_o_trong_va_cho_dat.py`. Dữ liệu: `du_lieu/dia_diem_khu.json` (thêm `o_trong`), `du_lieu/dia_diem_su_kien_mau.json` (3 mẫu + sức chứa). Nền: 59 (khuôn địa điểm con).

## 1. Chốt từ bạn
1. Mọi đơn vị cùng loại và cùng nước dùng **một form** (khuôn, 59); địa điểm khác thì **bổ sung vào form**, không đổi form.
2. **Số sự kiện sinh khu là cố định** (định lúc tạo ván); khu **chưa tồn tại**, chỉ biết chắc sẽ có; **khởi tạo khi sự kiện đạt giai đoạn đã định**.
3. Vị trí khi khởi tạo: **bản đồ lớn** = nơi không trùng công trình đang có; **trong đơn vị nhỏ** = một trong các **ô còn trống xác định** của đơn vị đó.
4. Địa điểm ẩn có thể lộ theo giai đoạn thành lựa chọn; sự kiện có thể sinh điểm mới trong thế lực hoặc **ngoài bản đồ thế giới**.
5. Người chơi và NPC thấy địa điểm ẩn theo **cùng luật độ quen** (29 §5.7); địa điểm thêm có thể nằm chung khu có NPC khác (mỗi điểm là một nút).
6. (Ý 1 trước của mình về giới hạn khi người chơi đi tới đâu sinh tới đó **bỏ**; không cần trần sinh lúc chạy vì số sự kiện đã cố định.)

## 2. Mô hình
- **Lúc tạo ván:** chọn các sự kiện sinh khu (cố định số lượng), ghi `kho_dat` cho mỗi sự kiện: kiểu sinh (`trong_khu` / `ban_do_lon` / `ngoai_ban_do`), gắn vào khuôn/thế lực/nước. Chưa có toạ độ, chưa có tên địa điểm.
- **Dự trữ ô trong khu:** mỗi khu có sẵn `o_trong` (số ô theo khuôn: thôn 1, trấn 2, thành 3, trung tâm 4, tông môn 3, thế gia 2, căn cứ 2, hắc thị 1, cấm địa 2; tổng 321 ô / 187 khu). **Lúc tạo ván phải gán đủ ô** cho các sự kiện `trong_khu` (kiểm tra: số sự kiện ≤ số ô của khuôn phù hợp).
- **Lúc đạt giai đoạn:** sinh bản ghi địa điểm:
  - `trong_khu`: điền vào ô đã gán (nối `hub` với giờ của ô).
  - `ban_do_lon`: chọn ô lưới hợp lệ **tại lúc đó** bằng `chon_o_ban_do(seed, mã sự kiện, kiểu khu, các khu đã sinh)` (băm xác định: cùng seed và cùng trạng thái → cùng ô). Hợp lệ = sinh thái cho phép + cách mọi công trình ≥ 3 đơn vị (~90 km) + cách khu mới khác ≥ 3.
  - `ngoai_ban_do`: khu có đồ thị nhỏ riêng, không toạ độ; cửa vào là địa điểm ẩn trong một khu có thật.
- **Hiển thị 3 mức** (mỗi địa điểm thêm): `an` (có tồn tại nhưng không thấy) → `lo_khoa` (thấy, cần điều kiện: quyền vào của 59) → `chon_duoc` (hiện trong danh sách di chuyển). Giai đoạn sự kiện hoặc tin đồn/tag chuyển mức; theo độ quen, NPC cũng được lộ.
- **Hết hạn** (tuỳ sự kiện): có thể đóng lại (bí cảnh đóng sau N ngày).

## 3. Sinh thái cho phép trên bản đồ lớn (nối với t168 địa hình)
| Kiểu khu mới | Sinh thái | Sức chứa (ô lưới 1 đơn vị) |
|---|---|---|
| bí cảnh / hang | núi, rừng, rừng rậm, hoang mạc, băng, tuyết, đầm lầy, sa mạc | 2.943 |
| di tích | hoang mạc, sa mạc, núi, rừng, thảo nguyên, đồng bằng | 3.405 |
| căn cứ mới | đồng bằng, thảo nguyên, rừng, hoang mạc, núi | 2.821 |
| thôn mới | đồng bằng, thảo nguyên | 1.790 |
| đảo hoang | đảo | 157 (hầu hết Đông Doanh; Vân Thủy chỉ 1) |
Đa số nước có chỗ; **Vân Thủy ít bí cảnh (104)**, Đông Doanh chỉ 12, nên sự kiện bí cảnh ở hai nước này cần chọn kiểu khác (di tích, đảo hoang).

## 4. Kiểm tra (t183) — 5/5 PASS
Đủ ô cho 30 sự kiện trong khu (321 ô); đặt được 12 khu mới trên bản đồ lớn; khu mới không trùng nhau; chọn xác định theo seed; đổi trạng thái vẫn chọn được ô hợp lệ. (30 và 12 là số **đề xuất** để thử, chưa chốt.)

## 5. Ba mẫu sự kiện (trong `dia_diem_su_kien_mau.json`)
- **DD-MAU-01 Mật thất dưới tàng kinh:** `trong_khu` (khuôn tông môn), giai đoạn 2 lộ khoá, giai đoạn 3 chọn được.
- **DD-MAU-02 Bí cảnh sau thác:** `ban_do_lon` (bí cảnh), cửa vào ẩn gắn vào khu thật gần vị trí sinh.
- **DD-MAU-03 Cố đô ngoài đại lục:** `ngoai_ban_do`, cửa vào ẩn trong khu thật, đồ thị riêng.

## 6. Chờ chốt
1. **Vị trí chọn lúc trigger (đề xuất) hay lúc tạo ván?** Chọn lúc trigger tránh trùng với khu mới sinh sau; cái giá là lời đồn "ở đâu đó phía Bắc" chỉ có thể chỉ tới nước/vùng sinh thái chứ chưa tới toạ độ. Nếu cần chỉ chính xác từ đầu thì chọn lúc tạo ván.
2. Số sự kiện sinh khu cố định bao nhiêu (đề xuất thử: 30 trong khu, 12 bản đồ lớn).
3. Cách gắn vào khuôn: khuôn nào được phép nhận loại địa điểm nào (ví dụ mật thất chỉ ở tông môn/thế gia).
4. Đường nối một khu mới trên bản đồ lớn với mạng đường hiện có (đến nay các khu sinh tự động cũng chưa có đường nối, 57 §3).
