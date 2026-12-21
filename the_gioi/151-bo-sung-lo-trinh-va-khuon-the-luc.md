# Thế giới: lộ trình W3–W6, khung địa điểm 8 khuôn & bổ sung theo 25 lĩnh vực (2026-12-21)

> **Trạng thái:** Đã chốt 4 nguyên tắc khung (§5) ngày 2026-12-21; danh sách địa điểm bổ sung (§6) đang ở trạng thái **[ĐX]** (đề xuất, chờ phản biện); **chưa code**.
> **Tài liệu này viết độc lập để đưa AI khác đọc và phản biện, không cần mã nguồn.**
> Nhãn: **[CHỐT]** người làm game đã quyết · **[CÓ]** đã chạy trong demo · **[ĐX]** đề xuất · **[HỎI]** cần phản biện / quyết định.
> Liên quan: bản thiết kế thế giới tổng `146` (W0–W6), đặc tả `147` (W0), `148` (W1), `149` (W2), `150` (kinh tế tu luyện), danh sách nội cảnh gốc `89`.

---

## 1. Bối cảnh game (cho người / AI đọc độc lập)

- **Thể loại & nền tảng:** mô phỏng nhân sinh võ hiệp, phong cách tranh thủy mặc, HTML/JS thuần, dự định phát hành Steam và CH Play (mua đứt kèm bản mở rộng). Tiền truyện của một game tu tiên.
- **Nhân vật chính:** xuất thân thấp, tư chất kém, chỉ khí vận tốt. Có "hệ thống" cho phép **mô phỏng trước tương lai** (trên bản chụp toàn bộ trạng thái thế giới với hạt ngẫu nhiên riêng, tốn bạc và tâm lực).
- **Hai chế độ [CHỐT]:** *cốt truyện* (lớp phủ đại kiếp 5 pha: tin đồn, điềm báo, huyết tẩy, thôn tính hàng loạt, thu hoạch) và *thường* (không đại kiếp).
- **Thời gian & sức mạnh:** đơn vị thời gian là **tháng [CHỐT]**; NPC lập kế hoạch theo tháng. Có 19 nấc, 7 đại cảnh giới. Quân đông vẫn giết được cao thủ.
- **Quy mô bản đồ & thế lực:**
  - **7 nước cân bằng**, 210 nút, 312 đường (hiện mới có số km). Loại nút: trung tâm 14 · thành 30 · trấn 41 · thôn 92 · khu đặc biệt 10 · vùng yêu thú 23.
  - **99 thế lực gốc** theo tầng: C0: 8 · C1: 12 · C2: 20 · C3: 34 · C4: 25. Thuộc **25 lĩnh vực (`linh_vuc`)**, đang gom thô vào **8 khuôn (`mau`)**.
  - **139 thế lực nhỏ địa phương** độc lập (mỗi cái làm chủ 1 nút trấn/thôn, dùng sổ rút gọn).
  - **748 NPC có tên** (561 thuộc thế lực; 56/99 thế lực gốc không có NPC có tên → chạy bằng số + hồ sơ thủ lĩnh tối giản).
  - **Truyền tống [CHỐT]:** chỉ thế lực C1–C3 có, không tạo mới được; chỉ chở người và vật nhỏ quý, có hạn mỗi tháng (phong toả lương/hàng khối lớn vẫn có tác dụng).
- **Nguyên tắc thiết kế bắt buộc:**
  1. **Tự cân nhắc [CHỐT]:** so lợi − hại theo tính cách qua module chung `CN` (không cổng cứng + xúc xắc; xác suất chỉ cho kết quả).
  2. **Công bằng [CHỐT]:** người chơi và NPC dùng cùng luật. Không ai tự nhiên biết thông tin xa (tin lan theo người/kênh có trễ, có sai).
  3. **Tất định:** cùng hạt → cùng diễn biến. Mọi trạng thái mới nằm trong khối `S.tgx` được chụp/khôi phục.
  4. **Số tổng hợp:** không mô phỏng từng người dân, từng món nhỏ.
  5. **Không uỷ quyền [CHỐT]** khi người chơi quản lý.
  6. **Hệ quả tự thấy:** biến động lớn gần người chơi phải có ít nhất một dấu hiệu nhìn thấy mà không cần hỏi.
  7. **Tiền tệ & quan hệ trên–dưới [CHỐT 2026-12-21]:** tông môn/thế lực lớn trả **điểm cống hiến**; hành chính trả bạc; người với người tự định giá. **Phân đà** chuyển thu nội bộ, **không cống nạp**. **Thế lực phụ thuộc** (giữ tên riêng) **phải cống nạp** từ ngân khố/kho thật (không sinh bạc mới).
  8. **Đích kinh tế tu luyện (`150`):** *"người tu luyện gần như thiếu tiền để bung xoã, còn ăn uống thường thì dư"* — giá tu luyện neo theo `T(d)` đại cảnh giới, phòng tu trả phí (`tĩnh thất` / `linh địa`), bí tịch dùng một lần.
- **Hiện trạng đã code [CÓ]:**
  - **W0 (`147`):** 3 lớp quyền tại nút (*hành chính / chi phối / hiện diện*), bỏ lặp mã thế lực, khung `S.tgx`, cổng chặn đọc quyền chi phối.
  - **W1 (`148`):** dân tổng hợp (vô danh tự cấp), 4 trạng thái nút (*dân, an ninh, phồn thịnh, thuế*), mức kiểm soát tính động, sổ thế lực `{bac, ty, dk, am, vat}`, đưa góp vốn/lương/thuế nút/phí điểm/treo thưởng vào ngân khố.
  - **W2 (`149`):** 99 thế lực + 8 triều đình tự cân nhắc mỗi 3 tháng qua `CN` (4 tình trạng, 8 hành động, khủng hoảng 4 bậc); vật tu hành có nguồn (đổi bằng cống hiến trong kho, người ngoài mua bạc); nhiệm vụ sinh từ hành động thế lực.
  - **Kinh tế `150` (đang dở):** giá chuẩn, ăn trọ rẻ, phòng tu trả phí, việc theo cảnh giới (chưa đạt tốc độ tu NPC 5 năm, đang chậm hiệu năng, chưa làm bí tịch 1 lần).
  - **Chưa làm:** đường & đoàn hàng cấp thế lực, thoả thuận, tin thế lực, đổi chủ nơi chốn, chiến tranh, phụ thuộc/cống nạp, thế lực tự phát, người chơi quản lý, 16/17 sự kiện thế giới (mới có bí cảnh).
- **Lỗi/hạn chế đang biết ở demo:** `đoàn kết` hầu như luôn 100; ít thế lực lâm khủng hoảng trong chạy thường; thế lực nhỏ giữ 1 nút gần như luôn mức kiểm soát «chắc»; tiền gửi tiền trang của NPC vẫn phình.

---

## 2. Đề xuất tách lại lộ trình phần Thế giới (sau W2)

Trong `146 §11`, dòng **W4** trước đây chỉ ghi *"chiều sâu thành/trấn/làng"*, khiến chiều sâu **8 khuôn / 25 lĩnh vực thế lực** (địa điểm, vận hành, tương tác, thăng tiến, sự kiện như đại tỉ / đấu giá) bị bỏ lửng. Đã thống nhất tách lại:

| Bước | Nội dung | Nguồn cũ cần rà | Trạng thái |
|---|---|---|---|
| **W0–W2** | Ba lớp quyền, `S.tgx`, dân tổng hợp, sổ thế lực, tự cân nhắc, vật tu hành, nhiệm vụ | `147`–`149` | **✅ Xong** |
| **Kinh tế `150`** | Giá chuẩn `T(d)`, ăn trọ rẻ, phòng tu trả phí, việc theo cảnh giới, bí tịch 1 lần | `150` | **⚠️ Đang dở** (trước W3) |
| **W3** | Đường, đoàn hàng theo nhu cầu, hàm quyền qua chung (L7), thoả thuận (`S.tgx.thoa`), tin thế lực (L9), truyền tống (L11), mỏ cạn 2/3 sinh mỏ mới; nền cho **thương hội & đấu giá** | `146 §5.5–5.7`, `94`, `70` (DH-05) | ⬜ Chưa làm |
| **W4a** | Chiều sâu cấp nơi chốn: trung tâm / thành / trấn / thôn / khu đặc biệt / vùng yêu thú | `146 §5.4`, `59`, `85` | ⬜ Chưa làm |
| **W4b** | **Chiều sâu 8 khuôn / 25 lĩnh vực thế lực** (chia **2 đợt**, bàn chi tiết sau): địa điểm theo khung 7+1 khe chung + khe riêng, vận hành thu–chi, tương tác người chơi ↔ NPC, thăng tiến/thách đấu/kế vị, **sự kiện nội bộ riêng** (đại tỉ, họp tộc, đấu giá...) | `89`, `08`, `19–21`, `37 §3`, `70` (DH-01..04) | ⬜ Chưa làm |
| **W5** | Đổi chủ, mở rộng lãnh thổ, đánh chiếm, chiến tranh có mục tiêu & mỏi mệt, **phụ thuộc (cống nạp) vs quy thuận/sáp nhập thành phân đà**, thế lực tự phát, đưa sổ nợ `tra_dua.js` sang `CN` | `146 §6.4–6.5`, `36 §5`, `70` (CT-01..04) | ⬜ Chưa làm |
| **W6** | Người chơi lập băng & quản lý (cấp 4 → 3 → 2–1, không uỷ quyền, thẻ tài chính khi khủng hoảng L16) + các sự kiện liên thế lực còn lại | `21`, `37 §2`, `70` | ⬜ Chưa làm |

---

## 3. Khung địa điểm chung cho thế lực **[CHỐT 2026-12-21]**

Dùng mô hình **khung khe chức năng chung + khe riêng theo khuôn/lĩnh vực**, co giãn theo quy mô — không làm một danh sách phòng cứng giống hệt nhau (vô hồn), cũng không viết 8 hệ rời (phình code, khó giữ công bằng NPC = người chơi).

### 3.1 Bộ 7 khe chung (+1 khe tuỳ chọn)

| # | Mã khe | Chức năng lõi (nối với hệ Thế giới) | Quyền vào mặc định |
|---|---|---|---|
| 1 | `cong_tiep` | **Cổng / Tiếp đón:** qua cổng (`SHU`/L7), hỏi quy củ & cấp bậc, xin gia nhập | Công khai |
| 2 | `sanh_viec` | **Sảnh chính / Bảng việc:** nhận–nộp nhiệm vụ (W2c), xem cáo lệnh, thăng chức/thách đấu ghế | Thành viên / Công khai tuỳ khuôn |
| 3 | `sinh_hoat` | **Nơi ở / Sinh hoạt:** nghỉ ngơi, gặp đồng môn/thành viên, nghe tin nội bộ, ký gửi đồ | Thành viên / Khách |
| 4 | `kho_vat` | **Kho / Hậu cần:** nối thẳng `S.tgx.tl[k].vat` & ngân khố (`STL`) — đổi vật tu hành bằng cống hiến, mua/bán, quản tài sản | Thành viên / Chức vụ |
| 5 | `tap_nghe` | **Hoạt động cốt lõi:** tập võ/tu luyện · giao dịch · chế tác · tuần tra/luật | Thành viên hoặc công khai |
| 6 | `tri_thuc` | **Tri thức / Hồ sơ:** tàng kinh, bí kíp, công thức, thư phòng, hồ sơ, tình báo | Công khai (ngoài) / Thành viên (sâu) |
| 7 | `noi_vien_kin` | **Khu lãnh đạo / Bí mật:** gặp thủ lĩnh, nghị sự, bí mật / cấm địa / mật thất | Chức vụ / Quen |
| *8* | *`ky_luat_giam`* *(tuỳ chọn)* | *Kỷ luật / Giam giữ:* nộp phạt, xét xử, thẩm vấn, thăm tù | Thành viên / Chức vụ |

### 3.2 Co giãn theo 3 mức quy mô

- **Tổng đà (nút nhà, C0–C1; gọn hơn ở C2–C3):** đủ 7 khe + kỷ luật (nếu có) + khe riêng đặc trưng + nơi tổ chức sự kiện lớn (đại tỉ, đấu giá, cấm địa/bí cảnh).
- **Chi nhánh / văn phòng ở trấn, thành (và C4):** gọn 3–4 khe (`cong_tiep`, `sanh_viec`, `tap_nghe`, `kho_vat` nhỏ).
- **139 thế lực nhỏ địa phương:** chỉ 1–2 chỗ gộp (vd *Sân nhà trưởng tộc* / *Đình làng* / *Cửa hiệu nhỏ*), không dựng 10–18 phòng.

---

## 4. Hiện trạng `data_noi_canh.js` (đo trực tiếp)

Tổng: **8 khuôn, 126 nơi (20 nơi ẩn), 178 hành động — 79 đã gắn `ref` chạy thật, 99 chưa gắn (56% đang là nút chết).**

| Khuôn (số thế lực) | Nơi (ẩn) | Hành động (chạy / chưa chạy) | Ghi chú cấu trúc |
|---|---:|---:|---|
| `tong_mon` (24) | 18 (2) | 35 (22 / 13) | Thiếu lôi đài đại tỉ, kho riêng tách biệt |
| `the_gia` (4) | 18 (4) | 24 (9 / 15) | Thiếu bảng việc gia tộc |
| `thuong_hoi` (6) | 17 (1) | 20 (**4 / 16**) | Nhiều phòng hay nhưng hầu hết chưa chạy |
| `tieu_cuc` (3) | 16 (1) | 23 (10 / 13) | Đủ khung áp tiêu; chờ nối W3 |
| `vo_quan` (14) | 17 (2) | 24 (13 / 11) | 4 khu luyện chia vụn, trùng `ref`; thiếu lễ tân đóng học phí |
| `quan_phu` (12) | 14 (2) | 16 (**4 / 12**) | **Gán nhầm 4 thế lực `co_quan` vào đây**; thiếu kho thuế/cáo lệnh |
| `bang_phai` (25) | 16 (**7**) | 22 (9 / 13) | Gần nửa nơi bị ẩn; gộp 8 lĩnh vực quá khác nhau |
| `xuong` (11) | 10 (1) | 14 (8 / 6) | Khá gọn, sát lối chơi chế tác |

### Bức tranh đầy đủ 25 lĩnh vực trong `the_luc.json` (99 thế lực)

| Khuôn hiện tại | `linh_vuc` | Số TL (phân tầng) | Ví dụ tên |
|---|---|---:|---|
| `tong_mon` (24) | `kiem_dao_phai` (C2) | 3 (C2: 3) | Hạo Nhạc Kiếm Phái |
| `tong_mon` | `doc_co_vu` | 7 (C1: 1, C2: 2, C3: 1, C4: 3) | Cổ Thần Minh, Hỏa Ma Tông |
| `tong_mon` | `ngu_thu` | 6 (C2: 1, C3: 2, C4: 3) | Phù Dung Ngự Thú Các, Khắc Liệt Huyết Lang Tộc |
| `tong_mon` | `phat_mon` | 4 (C2: 3, C3: 1) | Thiền Sơn Tự, Kim Luân Đại Thừa Tự |
| `tong_mon` | `dao_mon` | 3 (C1: 1, C2: 2) | Càn Khôn Đạo Minh, Huyền Cực Tông |
| `tong_mon` | `tu_hanh` | 1 (C4: 1) | Nguyệt Nha Khổ Hành Hội |
| `vo_quan` (14) | `kiem_dao_phai` (C3–C4) | 14 (C3: 11, C4: 3) | Bích Hồ Vấn Kiếm Các |
| `the_gia` (4) | `man_toc` | 3 (C1: 1, C2: 1, C3: 1) | Thiên Lang Minh, Hãn Hải Kỵ Đao Lũy |
| `the_gia` | `hao_toc_khai_mo` | 1 (C3: 1) | Sa Đà Kim Sa Tộc |
| `thuong_hoi` (6) | `thuong_tai_chinh` | 4 (C1: 1, C3: 3) | Cửu Châu Thương Minh, Khang Lạc Tiền Trang |
| `thuong_hoi` | `van_tai_lac_da` | 1 (C4: 1) | Hắc Thạch Lạc Đà Bang |
| `thuong_hoi` | `ngoc_trai_hai_san` | 1 (C4: 1) | Triều Tịch San Hô Phường |
| `tieu_cuc` (3) | `tieu_cuc` | 3 (C1: 1, C3: 2) | Trấn Hải Bát Phương Tiêu Cục, Long Môn Tiêu Cục |
| `quan_phu` (12) | `quan_phu` | 8 (C0: 8) | Triều Đình Đại Dực, Huyền Ảnh Vệ, Vương Đình Thiết Lân, Viện Tăng Già Tuyết Sơn, Hội Đồng Thành Bang Vân Thủy... |
| `quan_phu` | **`co_quan`** *(lỗi gán!)* | 4 (C1: 1, C2: 1, C3: 2) | Thiên Cơ Khôi Lỗi Các, Thạch Hành Mặc Môn Lũy |
| `xuong` (11) | `dan_duoc` | 7 (C1: 1, C3: 3, C4: 3) | Vạn Thảo Đan Minh, Dực Kinh Thôi Thị |
| `xuong` | `ren_binh_khi` | 3 (C3: 2, C4: 1) | Hà Bình Thẩm Gia Lò Đúc, Băng Phách Luyện Khí Trang |
| `xuong` | `det_may_am_khi` | 1 (C4: 1) | Tố Sa Dệt Phường |
| `bang_phai` (25) | `hai_tac_thuy_phi` | 8 (C1: 1, C2: 3, C4: 4) | Thất Tinh Hải Minh, Thủy Phỉ Hắc Đò Hội |
| `bang_phai` | `ma_giao_sat_thu` | 6 (C1: 2, C2: 1, C3: 3) | Thiên Ngoại Lâu, Hắc Thiên Ma Giáo |
| `bang_phai` | `tho_phi` | 5 (C2: 1, C3: 1, C4: 3) | Sa Sa Lục Đạo Khái Phỉ, Thanh Long Trại Thổ Phỉ |
| `bang_phai` | `tinh_bao` | 2 (C1: 1, C2: 1) | Thiên Nhĩ Các, U Minh Đảo |
| `bang_phai` | `linh_danh_thue` | 1 (C1: 1) | Vạn Lực Dung Binh Binh Đoàn |
| `bang_phai` | `khat_cai_bang` | 1 (C2: 1) | Khất Hành Bang |
| `bang_phai` | `sat_thu_mat_dao` | 1 (C3: 1) | Tử Vong Cốc Tuyệt Mệnh Trại |
| `bang_phai` | `lang_nhan` | 1 (C4: 1) | Xích Tiêu Lãng Nhân Quán |

---

## 5. Đã chốt (2026-12-21)

1. Dùng khung **7 khe chung (+1 khe kỷ luật tuỳ chọn) + khe riêng**, co giãn 3 mức (*tổng đà / chi nhánh / thế lực nhỏ*).
2. Tách **W4a (cấp nơi chốn)** và **W4b (8 khuôn thế lực, làm 2 đợt)**; chi tiết bàn sau.
3. **Phụ thuộc vs phân đà** (đã cập nhật vào `146 §6.5, §8`): thế lực **phụ thuộc** giữ tên riêng và **phải cống nạp** từ quỹ/kho thật; **phân đà** **không cống nạp** (chuyển thu nội bộ). *(Mở cho W5: điều kiện chuyển phụ thuộc ↔ phân đà, kỳ/tỉ lệ cống nạp, phản bội/cắt cống nạp qua thoả thuận và sổ nợ.)*
4. **Khe riêng tách theo từng lĩnh vực** (đủ 25 `linh_vuc`, không gộp cứng theo 8 khuôn thô).

---

## 6. Danh sách địa điểm bổ sung & chỉnh sửa đề xuất **[ĐX]**

> **Nguyên tắc lọc:** không thêm phòng chỉ để đổi chữ; mỗi địa điểm thêm vào phải gắn ít nhất 1 hành động hoặc tác động rõ lên hệ game. Nơi tương tự nhau thì gộp về 1 khe và đổi tên theo lĩnh vực.

### 6.1 Sửa lỗi & khe lõi thiếu ở cấp khuôn

| Khuôn | Thay đổi đề xuất | Tác động gameplay |
|---|---|---|
| **`co_quan`** | **Chuyển khỏi `quan_phu`** sang `xuong` hoặc một mẫu lai `tong_mon`/`xuong` | Đúng bản sắc khôi lỗi / cơ quan / Mặc gia |
| **`tong_mon`** | Thêm **Diễn võ đài / Đại tỉ trường**; tách **Tàng bảo khố** riêng | Tổ chức *tông môn đại tỉ*, thách đấu nội môn; nối rõ sổ vật `S.tgx.tl.vat` & cống hiến |
| **`tong_mon`, `the_gia`, `vo_quan`** | Thêm **Tĩnh thất / Linh địa** (chỉ mở ở tổng đà / nút có điểm tài nguyên) | Nối thẳng phòng tu trả phí (`150`) |
| **`the_gia`** | Thêm **Bảng việc / Phân công tộc nhân** | Lấp khe `sanh_viec` đang thiếu |
| **`quan_phu`** | Thêm **Bạc khố / Kho thuế** (chỉ xem/quản theo chức) & **Điểm tuyển binh / Cáo lệnh** | Nối ngân khố công `STL`, kênh tự thấy luật/thuế/chiến báo (`146 §10`) |
| **`vo_quan`** | Thêm **Lễ tân / Nhập quán đóng học phí**; **gộp bớt** 4 khu luyện trùng `ref` | Giảm phòng rác, rõ cửa gia nhập của người chơi mới |
| **`thuong_hoi`** | Không thêm nhiều phòng — ưu tiên **nối chạy thật** *đấu giá, giám định, đổi tiền, bến hàng, trung chuyển, tình báo giá* | Xương sống của W3 (16/20 hành động đang chết) |
| **`bang_phai`** | Rà lại 7/16 nơi `ẩn`: chỉ giữ ẩn thật với *mật thất, hầm trú*; các nơi như *chợ đen* cho mở theo cấp/người quen | Tránh việc gần nửa mẫu người chơi không bao giờ thấy |

### 6.2 Địa điểm riêng đề xuất theo 25 lĩnh vực

*(Đã có sẵn từ `89` không lặp lại hết ở đây; chỉ liệt kê phần **nên bổ sung / chỉnh** để phản biện.)*

**Nhóm A — Đông thế lực / ảnh hưởng lớn (nên làm kỹ):**
- **`kiem_dao_phai` (17):** *Kiếm trủng / Đài thử kiếm* (cầu kiếm ý, thách đấu kiếm).
- **`hai_tac_thuy_phi` (8):** *Bến thuyền / Ụ đóng thuyền*, *Phòng chia chiến lợi phẩm*, *Đài canh luồng nước* (tách hẳn khỏi sơn trại lục địa của `tho_phi`; nối phong toả đường thuỷ W3).
- **`doc_co_vu` (7):** *Độc thất / Ao nuôi cổ*, *Bàn luyện độc*, *Khu thử thuốc / giải độc* (khác hẳn dược phòng chữa thương).
- **`dan_duoc` (7):** *Vườn linh dược riêng*, *Phòng đan hỏa*, *Phòng thử đan*.
- **`ngu_thu` (6):** *Thú uyển / Chuồng yêu thú*, *Bãi huấn thú*, *Khu ấp / trị thú*.
- **`ma_giao_sat_thu` (6) & `sat_thu_mat_dao` (1):** *Bảng treo lệnh ám sát / Mật nhận uỷ thác* (ẩn), *Phòng dịch dung / Chuẩn bị độc–ám khí*; riêng ma giáo: *Tế đàn / Giáo điện*.
- **`tho_phi` (5):** *Trạm gác đèo / Chặn đường* (gắn thẳng phí qua đường & cướp đoàn W3), *Kho tang vật*.
- **`co_quan` (4):** *Xưởng lắp khôi lỗi*, *Bãi thử cơ quan / Bẫy*, *Phòng bản vẽ*.
- **`phat_mon` (4):** *Thiền đường / Tĩnh tâm* (bồi đạo tâm, giải tẩu hoả), *Đàn giảng kinh*, *Tháp xá lợi*.
- **`dao_mon` (3):** *Đàn tế / Xem tinh tượng* (đoán điềm báo, cơ duyên, lớp phủ đại kiếp), *Phù lục phòng*.
- **`man_toc` (3):** *Đại trướng / Bếp lửa bộ tộc*, *Bãi săn / Diễn võ ngựa*.
- **`ren_binh_khi` (3):** *Lò cao / Hồ tôi kiếm* (nâng phẩm rèn), *Kho phôi / quặng*.
- **`quan_phu` (8, tất cả C0):** về dài hạn nên có **1 phòng biểu tượng riêng cho mỗi cơ quan C0** (vd *Hình đường/Mật lao* cho Huyền Ảnh Vệ, *Vương trướng* cho Thiết Lân, *Điện tăng già* cho Tuyết Sơn, *Hội đồng thương nghị* cho Vân Thủy...) thay vì nha môn giống nhau.

**Nhóm B — Lĩnh vực nhỏ (1–2 thế lực; giữ gọn 1–2 nơi đặc trưng):**
- **`tinh_bao` (2):** *Quầy mua/bán tin*, *Kho mật thư / Mạng truyền tin* (cốt lõi L9/L14).
- **`khat_cai_bang` (1):** *Chợ tin đầu hẻm / Trạm hành khất* (tin bình dân giá rẻ, che giấu người bị truy nã).
- **`linh_danh_thue` (1, C1):** *Bảng thuê quân / Lập hợp đồng chiến* (rất hợp W5).
- **`hao_toc_khai_mo` (1):** *Trạm kiểm quặng / Khu mỏ riêng* (gắn cơ chế mỏ `146 §5.7`).
- **`det_may_am_khi` (1):** *Khung cửi / Phòng chế áo giáp & ám khí*.
- **`van_tai_lac_da` (1):** *Trạm lạc đà / Điểm nước sa mạc* (tuyến vận tải sa mạc W3).
- **`tu_hanh` (1):** *Bãi khổ tu / Thạch thất* (tu kham khổ, không cần phòng sang).
- **`ngoc_trai_hai_san` (1):** *Bến lặn ngọc / Xưởng mài trai*.
- **`lang_nhan` (1):** *Quán rượu lãng nhân / Bảng thách đấu tự do*.

*(Hai lĩnh vực `thuong_tai_chinh` và `tieu_cuc` đã có danh sách phòng khá đầy đủ trong `89`, trọng tâm là nối code chạy thật.)*

---

## 7. Câu hỏi nhờ AI khác phản biện

1. **Rủi ro phình phạm vi:** Với đội ngũ nhỏ (một người + AI), mô hình *7+1 khe chung + riêng cho 25 lĩnh vực* có đang quá rộng không? Nên cắt/gộp những lĩnh vực nào có 1–2 thế lực mà không làm mất bản sắc?
2. **Rà lại phân loại 8 khuôn:** Ngoài lỗi `co_quan` bị nhét vào `quan_phu`, có lĩnh vực nào khác đang xếp sai khuôn gốc không (ví dụ: `tinh_bao`, `khat_cai_bang`, `linh_danh_thue`, `lang_nhan` đang ở `bang_phai`; `van_tai_lac_da`, `ngoc_trai_hai_san` đang ở `thuong_hoi`; `man_toc` đang ở `the_gia`)?
3. **Nơi ẩn & khả năng khám phá:** `bang_phai` hiện ẩn 7/16 nơi. Quy tắc nào cân bằng tốt nhất giữa *"không ai tự nhiên biết"* (L9/L14) và việc người chơi vẫn khám phá ra được địa điểm hay?
4. **Thứ tự W3 ↔ W4a ↔ W4b ↔ W5:** Nên gộp một phần W4b (ví dụ `thuong_hoi`, `tieu_cuc`, `tho_phi`, `hai_tac_thuy_phi`) vào ngay W3 không? Hai đợt của W4b nên chia thế nào để mỗi đợt tạo ra vòng chơi hoàn chỉnh nhất?
5. **Phụ thuộc (có cống nạp) vs phân đà (không cống nạp):** Cơ chế này tạo ra những rủi ro gì về **quả cầu tuyết**, **sụp dây chuyền**, và **tổng bạc** khi kết hợp với bậc thang khủng hoảng W2 và chiến tranh W5? Nên đặt ràng buộc nào?
6. **Liên kết sự kiện ↔ địa điểm:** Có sự kiện đặc trưng nào (như *tông môn đại tỉ*, *phiên đấu giá*, *hội chư hầu*, *vây tiễu sơn trại*, *nguyệt tế / lễ bái tổ*, *tranh chức gia chủ*) đang thiếu chỗ tổ chức hoặc thiếu tác động ngược lại lên thế giới?

---

## 8. Phản biện của Claude (Duet, 2026-12-21) **[ĐX]**

> Trả lời 6 câu §7, đối chiếu dữ liệu thật (`tools/he/x05_noi_canh_the_luc.js`, `demo/he/*`). Phần đã đưa vào lộ trình ghi ở §9; phần cần người làm game chốt ghi ở §10.

**Câu 1 — phình phạm vi.** Có, 25 lĩnh vực × khe riêng là quá rộng cho một người. Đề xuất ba luật lọc:
- **Sửa trước, thêm sau:** 99/178 hành động nội cảnh chưa chạy (56 %). W4b mở bằng một đợt 0: nối hoặc xoá các hành động chết; chưa xong thì không thêm nơi mới.
- **Khe riêng chỉ khi có cơ chế riêng chạy thật** (đúng nguyên tắc lọc §6). Đổi tên khe chung theo lĩnh vực thì làm bằng dữ liệu (bảng tên), không phải nơi mới.
- **Nhóm B (9 lĩnh vực, 1–2 thế lực):** mỗi lĩnh vực tối đa 1 khe riêng, và ưu tiên dùng lại khe đã có ở khuôn gần (vd `van_tai_lac_da` dùng bến hàng của thương hội, `lang_nhan` dùng bảng thách đấu của võ quán). Chỉ làm riêng khi nó là chỗ nối W3 / W5 (vd `linh_danh_thue` → hợp đồng thuê quân cho W5, `hao_toc_khai_mo` → mỏ).

**Câu 2 — xếp khuôn.** Trong `x05` dòng 118, `co_quan` được gán `quan_phu` có chủ đích nhưng sai bản sắc. Việc gán này chỉ ảnh hưởng nơi chốn (nội cảnh); phần tiền tệ (`tl_quyet.js` `tongMon`) đọc `linh_vuc`, không đọc khuôn, nên sửa không làm lệch kinh tế. Đề xuất: `co_quan` → `xuong`; `linh_danh_thue` → `tieu_cuc` (cùng bán sức mạnh có hợp đồng, sát W3 / W5 hơn băng phái). Các lĩnh vực còn lại giữ chỗ cũ, khác biệt lo bằng khe riêng. `man_toc` ở `the_gia` hợp (tộc ≈ dòng họ, có tộc lão, kế vị).

**Câu 3 — nơi ẩn.** Đề xuất luật chung, NPC cùng luật:
- Mỗi nơi có **độ kín** 0–2: 0 công khai; 1 «người trong nghề / người quen mới biết» (chợ đen, quầy mua tin); 2 bí mật thật (mật thất, hầm trú, bảng ám sát).
- Biết một nơi kín bằng: là thành viên đủ cấp; người quen kể (đi qua tin lan / `BIET`, có trễ, có thể sai); manh mối từ nhiệm vụ, sự kiện. Đã biết thì ghi vào sổ biết của người đó (người chơi và NPC như nhau).
- Độ kín 1 không chặn khám phá: hỏi đúng người ở nút là biết. Chỉ độ kín 2 mới cần manh mối. Như vậy `bang_phai` chỉ còn 2–3 nơi thật sự ẩn thay vì 7.

**Câu 4 — thứ tự W3 / W4.** Nên kéo vào W3 **đúng một khe nối** của 4 khuôn mà vòng chơi chính là đường và đoàn hàng: thương hội (bến hàng, trung chuyển, giá), tiêu cục (nhận áp tiêu = đoàn hàng), thổ phỉ (trạm gác đèo = phí qua đường, cướp đoàn), hải tặc (đài canh = phong toả đường thuỷ). Không kéo cả khung 7 khe. Chia W4b:
- **Đợt 1 (vòng tu luyện, chế tác):** `tong_mon`, `vo_quan`, `the_gia`, `xuong`: nối tĩnh thất / linh địa (`150` K2), tàng kinh các đổi bí tịch bằng cống hiến (`150` K3), diễn võ đài / đại tỉ (nối `tranh_chuc.js`).
- **Đợt 2 (vòng quyền lực, ngầm):** `quan_phu`, phần còn lại của `bang_phai` (ma giáo, tình báo, cái bang), nối luật, thuế, cáo lệnh, tin (L9 / L14) và W5.

**Câu 5 — phụ thuộc có cống nạp.** Ba rủi ro và ràng buộc đề xuất:
- *Quả cầu tuyết:* cống nạp chảy về kẻ mạnh. Ràng buộc: cống nạp tính theo **phần trăm thu ròng**, không theo ngân khố; mỗi chư hầu làm tăng **chi phí giữ** của bá chủ (146 §6.5); bá chủ có **nghĩa vụ che chở**, bỏ mặc khi chư hầu bị đánh thì chư hầu được cân nhắc cắt cống nạp.
- *Sụp dây chuyền:* cống nạp lúc khủng hoảng đẩy chư hầu xuống bậc thang W2. Ràng buộc: từ khủng hoảng bậc 2 trở lên, cống nạp tạm dừng hoặc chư hầu tự cân nhắc (`CN`) có cắt không, kèm hậu quả quan hệ.
- *Tổng bạc:* cống nạp là chuyển, không sinh bạc mới; chỉ cần đo. Thêm vào tiêu chí W5: không chư hầu nào sụp chỉ vì cống nạp; phần ngân khố của thế lực giàu nhất có trần.

**Câu 6 — sự kiện ↔ nơi.** Mỗi sự kiện nội bộ phải khai đủ ba thứ: **nơi tổ chức**, **ghi vào trạng thái nào**, **dấu hiệu người chơi thấy**. Ví dụ: đại tỉ → diễn võ đài → uy tín, chức (`tranh_chuc.js`) → cáo thị kết quả; đấu giá → sảnh đấu giá thương hội (cần hàng về từ W3) → ngân khố, vật hiếm đổi chủ → tin lan; hội chư hầu → điện C0 → quan hệ phụ thuộc (W5); vây tiễu sơn trại → cáo lệnh tuyển binh quan phủ + trạm gác thổ phỉ → an ninh nút, nhiệm vụ W2c; bái tổ / nguyệt tế → từ đường thế gia → đoàn kết; tranh chức gia chủ → nội viện thế gia → kế vị. Sự kiện thiếu một trong ba thứ thì chưa đưa vào.

**Một lỗ hổng mới do K3:** NPC trong môn đổi được mọi bí tịch bản môn bằng cống hiến, còn người chơi ở Công Pháp Các chỉ thấy sách bản môn «công khai», và đổi cống hiến theo một tỉ giá khác (`KTE.chQuy`, NPC dùng `TLV.diem`). Trái luật công bằng (§1 nguyên tắc 2). Đưa vào lộ trình là **K3b** (§9).

## 9. Đã đưa vào lộ trình (`146` §11)

- **K3b** (trước W3): người chơi là thành viên đổi được sách bản môn ở tàng kinh các bằng cống hiến, cùng tỉ giá với NPC.
- **W3:** thêm một khe nối W3 cho thương hội, tiêu cục, thổ phỉ, hải tặc (chỉ khe nối, không làm cả khung).
- **W4b:** đợt 0 nối / xoá hành động chết trước khi thêm nơi; đợt 1 và 2 theo §8 câu 4; mỗi sự kiện nội bộ khai nơi + trạng thái + dấu hiệu.
- **W5:** thêm tiêu chí đạt về cống nạp (§8 câu 5).

## 10. Cần người làm game chốt

> **Chốt 2026-12-21 (người làm game: «cứ theo đề xuất»):** câu 1 và câu 2 theo đề xuất. Câu 1 đã làm (`x05` dòng 118, sinh lại `data_noi_canh.js`, `89`, `the_luc_noi_canh.json`); câu 2 ghi vào `146` §11 dòng W3. Câu 3 vẫn là đề xuất cho đặc tả W4b / W5.

1. Đổi khuôn: `co_quan` → `xuong`, `linh_danh_thue` → `tieu_cuc` (đề xuất). Đồng ý thì sửa `x05` dòng 118 và sinh lại `data_noi_canh.js`.
2. Kéo một khe nối của 4 khuôn (thương hội, tiêu cục, thổ phỉ, hải tặc) vào W3 như §8 câu 4, hay để nguyên W4b.
3. Luật nơi ẩn 3 mức (§8 câu 3) và ràng buộc cống nạp (§8 câu 5): giữ làm đề xuất cho đặc tả W4b / W5, chưa cần chốt bây giờ.
