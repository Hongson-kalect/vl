# Kiểm tra tính cách (traits) (sinh bởi t156_tinh_cach_kiem_tra.py, 2026-11-19)

> **ĐÃ DUYỆT TOÀN BỘ (2026-11-19):** 21 → 28 tính cách, bảng xu hướng hành động, bộ sinh tính cách, cặp hợp/khắc mới, cách NPC biết tính cách nhau; **bỏ trò giả vờ**; người chơi **công bằng như NPC** (mục 5.7). **21 → 28 tính cách** (thêm 7; gộp `hai_long` vào `co_hoi`, `vi_tha` vào `trong_nghia`/`nhan_tu`). Các mục 5–8 là đề xuất cơ chế kèm theo, chờ duyệt riêng. Phần "hiện có" **lấy tự động từ `game/data.js` và `game/engine.js`**; phần đề xuất chỉ là **cơ chế định tính** (chưa có số). Dữ liệu: `du_lieu/tinh_cach_kiem_tra.json`. Quyết định liên quan: **tính cách tách riêng khỏi tag**; **tính cách KHÔNG luôn hiển thị** (người dùng đổi ý: luôn hiện thì NPC dễ bắt nạt, lợi dụng nhau); tag có thuộc tính hiển thị riêng (`28`).

## 1. Cơ chế hiện có (tóm tắt)

- Mỗi NPC có **1–3 tính cách**; tính cách đầu hoặc `core` là **chủ đạo (hệ số 1,0)**, các tính cách phụ **0,45** (`trW`). Trong 29 NPC gốc: 7 NPC một tính cách, 20 hai, 2 ba.
- Tác dụng chính: **hảo cảm hằng ngày với người chơi** (`traitDrift`: mộ cường, khinh người, hư vinh, tinh mắt, nhút nhát, cơ hội…), **quà tặng ưa thích** (`traitLike`), **độ hợp / khắc giữa hai tính cách** (`traitRel` + `traitCompat`), vài tác dụng đặc biệt (xác suất thách đấu, trả thù gấp 1,5, đệ tử lên nhanh hơn, mạnh hơn khi chuẩn bị…).
- **Hiển thị hiện nay:** chỉ khi đã biết NPC ở mức `lv ≥ 1`, hoặc "dò hỏi"; bí mật (`secret`) là trường riêng.

## 2. Bảng từng tính cách

| Tính cách | Tên | NPC gốc | Cặp hợp/khắc | Quà thích | Chỗ xử lý trong engine | Tác dụng |
|---|---|---|---|---|---|---|
| `chinh_truc` | Chính trực | 8 | 9 | sach, tra | 8 | Quý việc nghĩa (báo tin, vạch tội, tuần tra), ghét kẻ bị vạch trần là giả danh. |
| `ta_ac` | Tà ác | 7 | 8 | ruou | 10 | Quý việc ác (quy phục, đút lót), ghét việc nghĩa. |
| `trung_dung` | Trung dung | 9 | 1 | tra | 3 | Không thiên lệch. |
| `ai_ky` | Ái kỷ | 8 | 6 | ngoc, ruou | 15 | Dễ lấy lòng (+30% thiện cảm ban đầu), nhưng ghen với kẻ có cảnh giới cao hơn mình. |
| `thuong_de_tu` | Thương đệ tử | 2 | 0 | — | 4 | Đệ tử của họ lên cảnh giới nhanh hơn 15%. |
| `thuong_gia_dinh` | Thương gia đình | 7 | 2 | banh | 4 | Người thân bị hại thì trả thù nặng gấp 1,5 lần. |
| `tham` | Tham lam | 5 | 7 | ngoc | 16 | Mê bạc, dễ bị mua chuộc. |
| `hay_ghet` | Hay thù vặt | 3 | 4 | — | 13 | Ghét bạn của kẻ họ ghét; hay kiếm chuyện với người họ không ưa. |
| `nhat_gan` | Nhút nhát | 0 | 2 | banh | 8 | Thấy bạn mạnh hơn mình thì sợ, nịnh nọt và không dám ra tay hại bạn. |
| `tinh_mat` | Tinh tường | 1 | 3 | sach | 13 | Nhìn thấu thực lực thật, không bị phô trương đánh lừa; ghét kẻ giả vờ mạnh. |
| `mo_cuong` | Mộ cường | 0 | 6 | dao | 7 | Kính trọng kẻ mạnh: bạn thể hiện thực lực ngang hoặc hơn họ thì hảo cảm tăng dần. |
| `khinh_nguoi` | Khinh người | 0 | 7 | ngoc | 11 | Khinh kẻ yếu: bạn tỏ ra yếu hơn họ thì họ ghét dần và hay gây sự. |
| `trong_nghia` | Trọng nghĩa | 0 | 7 | ruou | 12 | Quý việc nghĩa và việc giúp riêng (giúp việc +50% hảo cảm). |
| `da_nghi` | Đa nghi | 0 | 4 | tra | 14 | Khó kết thân: hảo cảm tăng chậm (chỉ 60%). |
| `hao_phong` | Hào phóng | 1 | 7 | ruou | 15 | Dễ kết giao (+15%), tiếp tế bạn nhiều hơn. |
| `co_hoi` | Cơ hội | 1 | 5 | — | 11 | Gió chiều nào che chiều ấy: quý kẻ có vẻ mạnh, lạnh nhạt với kẻ có vẻ yếu. |
| `hieu_thang` | Hiếu thắng | 0 | 5 | dao, ruou | 14 | Thích tỉ thí: hay thách đấu kẻ vừa phô trương. |
| `nhan_tu` | Nhân từ | 1 | 7 | thuoc, banh | 13 | Thương người khốn khó: cho bạn miếng ăn khi bạn đói. |
| `hu_vinh` | Hư vinh | 0 | 4 | ngoc | 9 | Thích người phô trương (hảo cảm tăng khi bạn thể hiện thực lực cao). |
| `nong_nay` | Nóng nảy | 0 | 4 | ruou | 10 | Dễ nổi giận: ra tay hại bạn ngay cả khi mới hơi bất hòa. |
| `am_hiem` | Âm hiểm | 0 | 4 | ngoc | 12 | Hiểm độc, mưu sâu: không bị phô trương đánh lừa, ra tay chuẩn bị kỹ (mạnh hơn 15%). |

## 3. Phát hiện

1. **9 tính cách không có NPC gốc nào** (engine có xử lý nhưng dữ liệu gốc chưa dùng): `nhat_gan`, `mo_cuong`, `khinh_nguoi`, `trong_nghia`, `da_nghi`, `hieu_thang`, `hu_vinh`, `nong_nay`, `am_hiem`. Khi tạo hàng nghìn NPC cần **bộ sinh tính cách** (mục 5.4) để mọi tính cách xuất hiện.
2. **Ma trận `traitRel` thưa:** chỉ **51 cặp trên 231 cặp có thể** được định nghĩa (22%); tính cách không có cặp nào: `thuong_de_tu`.
3. **3 tính cách không có quà ưa thích**: `thuong_de_tu`, `hay_ghet`, `co_hoi`.
4. **Xử lý riêng trong engine:** cả 21 tính cách đều có ít nhất một chỗ xử lý; tức là **đã được dùng thật**, nhưng chủ yếu ở hảo cảm và quà tặng.
5. **Tính cách chỉ tác động tới hảo cảm với người chơi**; chưa tác động **hành vi NPC với nhau** (đồ, bảo vệ, bỏ chạy, đổi phe, tranh đoạt công pháp, kế vị, soán ngôi). Đây là chỗ thiếu lớn nhất cho hệ NPC tự hành.
6. **Tính cách tĩnh:** không đổi theo thời gian (đúng ý "bền"); biến cố lớn nên đi qua **trạng thái động** (tag tạm), không đổi tính cách.
7. **Hiển thị:** giữ như hiện nay (mở bằng `lv ≥ 1`, dò hỏi, quan sát); **không luôn hiển thị**. Vấn đề mới: khi NPC tự hành, **NPC không được biết tính cách của nhau một cách toàn tri** (mục 5.1).

## 4. Đề xuất bổ sung và gộp

**Thêm (7):**

| Tính cách | Tên | Vai trò |
|---|---|---|
| `tan_bao` | Tàn bạo / khát máu | sẵn sàng đồ sát, không tha người chạy; khác `ta_ac` (ta_ac là thiên ác về việc làm, tan_bao là mức tàn nhẫn khi ra tay) |
| `dung_cam` | Dũng cảm | ở lại bảo vệ khi bị đồ, thách đấu kẻ mạnh; đối lập `nhat_gan` |
| `trung_thanh` | Trung thành | ít đổi phe, không phản chủ, giữ chức vụ tới cùng; đối lập `co_hoi` ở mặt phe |
| `cuong_tin` | Cuồng tín | theo phe tuyệt đối, khó lay chuyển (cả huyết tẩy lẫn phản thiên) |
| `tham_vo` | Ham võ công | muốn chiếm bí kíp, thần công; khác `tham` (tham = tiền bạc) |
| `bao_thu` | Bảo thủ bản môn | truy cứu người ngoài dùng bản môn; giữ truyền thống |
| `nhan_nai` | Nhẫn nại | chịu nhục chờ thời, lập kế dài; đối lập `nong_nay` |

**Gộp, không thêm riêng (2):** so với 9 tính cách đề xuất ở `28`, mình **bỏ 2** để tránh trùng:

- `hai_long`: gộp vào `co_hoi`. `co_hoi` hiện chỉ đổi hảo cảm theo thế mạnh yếu; mở rộng thêm: **dễ đổi phe khi thế cục đổi**. Không cần tính cách `hai_long` riêng.
- `vi_tha`: gộp vào `trong_nghia` (+ `nhan_tu`). `trong_nghia` (quý việc nghĩa) và `nhan_tu` (thương người) đã phủ ý "đại nghĩa, che chở"; mở rộng chúng cho hành vi gia nhập Phản Thiên, cứu người.

Kết quả: **21 → 28 tính cách**.

## 5. Đề xuất thay đổi cơ chế

1. **Không luôn hiển thị** (đã đổi): tính cách hiện theo mức hiểu biết với người đó. **Với NPC tự hành**, mỗi NPC chỉ biết tính cách người khác khi **đủ quen** (cùng thế lực, hảo cảm đủ, từng giao tranh, hoặc nghe đồn); chưa đủ thì **đoán qua vẻ ngoài và tin đồn (có thể sai)**. Nếu không, bot sẽ biết hết điểm yếu của nhau và dễ bắt nạt, lợi dụng nhau. **Không có trò giả vờ** (đã bỏ): không có tính cách biểu hiện khác tính cách thật; tính cách trong dữ liệu là thật, người ta chỉ **chưa biết** hoặc **đoán sai** do thiếu thông tin.
2. **Bảng xu hướng hành động (định tính)**: mỗi tính cách thêm `+ / ++ / − / −−` cho các hành động tự hành (xem mục 6). Dùng cho đồ, bảo vệ, bỏ chạy, đổi phe, tranh đoạt công pháp, truy cứu bản môn, soán ngôi, giúp người nạn. Cùng quy tắc chủ đạo 1,0 / phụ 0,45.
3. **Hoàn thiện `traitRel`:** thêm các cặp còn thiếu (mục 7), ưu tiên cặp đối lập rõ và cặp hợp theo phe.
4. **Bộ sinh tính cách** cho NPC tạo ra (khoảng 1.100 NPC cố ý tạo và NPC sinh theo phạm vi): chọn **tính cách theo thân phận** (mục 8) và **theo phe** (cộng thêm), rồi **chọn chủ đạo** là tính cách trọng số cao nhất; mỗi NPC 1–3 tính cách (NPC cấp 1–5: 2–3). Mức bảo thủ thế lực ≥ 4 thì thành viên dễ có `bao_thu`.
5. **Tính cách bền; biến cố đi qua trạng thái động** (tag tạm trên NPC, hết thì xoá).
6. **Dò hỏi:** giữ như hiện nay (lộ tính cách, mục tiêu); không đổi sang chỉ lộ bí mật.
7. **Người chơi công bằng như NPC (đã chốt):** người chơi **không** được hiển thị tính cách hay cảnh giới thật của NPC nhờ "hệ thống"; dùng **cùng cơ chế độ quen** (chưa quen thì đoán; quen dần thì hiện qua `lv`, dò hỏi, quan sát, tin đồn). **Cảnh giới tu vi** dùng cơ chế đã có: người chơi thấy **cảnh giới thể hiện** (thu liễm / bình thường / phát lực), không thấy thực lực thật, trừ người **tinh mắt**. **Lợi thế của hệ thống chỉ là mô phỏng** (đã tốn bạc, tâm lực, đạo tâm). Lý do: một bộ luật chung cho người chơi và NPC; nếu cho thấy miễn phí thì `thu_lien`, lấp liếm, `tinh_mat`, tính cách đều vô nghĩa.

## 6. Xu hướng hành động theo tính cách (định tính)

| Tính cách | ra tay đồ | tha người chạy | ở lại bảo vệ | bỏ chạy | đổi phe | tranh đoạt công pháp | truy cứu bản môn | báo/bán tin | soán ngôi | giúp người nạn |
|---|---|---|---|---|---|---|---|---|---|---|
| `chinh_truc` | -- |  |  |  | - |  | + | + |  | + |
| `ta_ac` | + | - |  |  | + |  |  |  |  | -- |
| `trung_dung` |  |  |  |  |  |  |  |  |  |  |
| `ai_ky` |  |  |  |  |  |  |  |  | + |  |
| `thuong_de_tu` |  |  | + |  |  |  |  |  |  | + |
| `thuong_gia_dinh` |  |  | + | - |  |  |  |  |  |  |
| `tham` |  |  |  |  | + | + |  | + |  |  |
| `hay_ghet` | + |  |  |  |  |  | + |  |  |  |
| `nhat_gan` | - |  | -- | ++ | + |  |  |  |  |  |
| `tinh_mat` |  |  |  | + | - |  |  |  |  |  |
| `mo_cuong` |  |  |  |  | + |  |  |  |  |  |
| `khinh_nguoi` | + | - |  |  |  |  |  |  |  |  |
| `trong_nghia` | -- |  | ++ |  | - |  |  | + |  | ++ |
| `da_nghi` |  |  |  |  | - |  |  | - |  |  |
| `hao_phong` |  |  |  |  |  |  |  |  |  | + |
| `co_hoi` |  |  |  | + | ++ |  |  |  | + |  |
| `hieu_thang` |  |  | + |  |  | + |  |  |  |  |
| `nhan_tu` | -- | ++ |  |  |  |  |  |  |  | ++ |
| `hu_vinh` |  |  |  |  |  | + |  |  | + |  |
| `nong_nay` | + | - |  |  |  |  |  |  |  |  |
| `am_hiem` | + |  |  |  |  | + |  |  | ++ |  |
| `tan_bao` | ++ | -- |  |  |  |  |  |  |  | -- |
| `dung_cam` |  |  | ++ | -- |  | + |  |  |  |  |
| `trung_thanh` |  |  | + |  | -- |  |  |  | -- |  |
| `cuong_tin` | + (nếu phe huyết tẩy) |  | + (nếu phe phản thiên) |  | -- |  |  |  |  |  |
| `tham_vo` |  |  |  |  |  | ++ | + |  |  |  |
| `bao_thu` |  |  |  |  |  |  | ++ |  |  |  |
| `nhan_nai` | - |  |  |  |  |  |  |  | + |  |

## 7. Cặp hợp / khắc còn thiếu (chỉ dấu; đề xuất)

| Tính cách A | Tính cách B | Dấu |
|---|---|---|
| `dung_cam` | `nhat_gan` | - |
| `dung_cam` | `trong_nghia` | + |
| `trung_thanh` | `trong_nghia` | + |
| `trung_thanh` | `co_hoi` | - |
| `tan_bao` | `ta_ac` | + |
| `tan_bao` | `nhan_tu` | - |
| `tan_bao` | `trong_nghia` | - |
| `cuong_tin` | `cuong_tin` | + |
| `cuong_tin` | `co_hoi` | - |
| `tham_vo` | `hieu_thang` | + |
| `tham_vo` | `tham_vo` | - |
| `bao_thu` | `bao_thu` | + |
| `tinh_mat` | `da_nghi` | + |
| `nhan_nai` | `nong_nay` | - |
| `thuong_gia_dinh` | `thuong_gia_dinh` | + |
| `hao_phong` | `tham` | - |
| `nhat_gan` | `mo_cuong` | + |

## 8. Bộ sinh tính cách (trọng số cao → thấp, đề xuất)

**Theo thân phận:**

| Thân phận | Tính cách hay gặp |
|---|---|
| `ma_dao` | `ta_ac`, `tan_bao`, `am_hiem`, `tham_vo`, `hieu_thang` |
| `sat_thu` | `am_hiem`, `tinh_mat`, `nhan_nai`, `ta_ac` |
| `quan_nhan` | `trung_thanh`, `dung_cam`, `chinh_truc`, `hieu_thang` |
| `tang_nhan` | `nhan_tu`, `trong_nghia`, `nhan_nai`, `chinh_truc` |
| `dao_si` | `tinh_mat`, `nhan_nai`, `trung_dung`, `bao_thu` |
| `doc_su` | `am_hiem`, `tham_vo`, `da_nghi`, `ta_ac` |
| `tho_san` | `dung_cam`, `tinh_mat`, `hao_phong`, `trung_dung` |
| `thuyen_nhan` | `hao_phong`, `trong_nghia`, `nong_nay` |
| `hai_tac` | `tan_bao`, `hieu_thang`, `tham`, `nong_nay` |
| `nho_si` | `hu_vinh`, `da_nghi`, `chinh_truc` |
| `hoang_toc` | `hu_vinh`, `khinh_nguoi`, `ai_ky` |
| `lang_nhan` | `trung_dung`, `da_nghi`, `co_hoi`, `trong_nghia` |
| `co_quan_su` | `tinh_mat`, `da_nghi`, `ai_ky` |
| `khat_cai` | `nhan_tu`, `trong_nghia`, `co_hoi`, `da_nghi` |
| `thuong_nhan` | `tham`, `co_hoi`, `hao_phong`, `da_nghi` |
| `cong_tu` | `hu_vinh`, `ai_ky`, `khinh_nguoi` |
| `phu_quy` | `tham`, `hu_vinh`, `khinh_nguoi` |
| `thu_cong` | `trong_nghia`, `tinh_mat`, `trung_dung` |
| `binh_dan` | `trung_dung`, `nhat_gan`, `thuong_gia_dinh`, `nhan_tu` |
| `vo_nhan` | `hieu_thang`, `mo_cuong`, `dung_cam`, `trong_nghia` |
| `quan_lai` | `chinh_truc`, `tham`, `ai_ky`, `co_hoi` |
| `y_gia` | `nhan_tu`, `chinh_truc`, `thuong_gia_dinh` |
| `giang_ho` | `hieu_thang`, `hay_ghet`, `co_hoi`, `nong_nay` |
| `son_tac` | `tham`, `ta_ac`, `nong_nay`, `tan_bao` |
| `tai_mat` | `tinh_mat`, `tham`, `da_nghi`, `co_hoi` |
| `vo_danh` | `trung_dung`, `nhat_gan` |

**Theo phe đại cục (cộng thêm):** `phan_thien`: `trong_nghia`, `dung_cam`, `nhan_tu`; `tuan_chi_thi`: `cuong_tin`, `tham`, `ta_ac`, `tan_bao`; `trung_lap`: `co_hoi`, `da_nghi`, `tham`; `chia_re`: `trung_thanh`, `co_hoi`, `cuong_tin`; `muc_bao_thu>=4`: `bao_thu`.

## 9. Việc cần quyết
1. ~~Chấp nhận 21 → 28 tính cách~~ → **đã chấp nhận**.
**Đã duyệt toàn bộ:** (1) 21 → 28 tính cách; (2) **không có trò giả vờ**; (3) bảng xu hướng hành động làm nền cho NPC tự hành; (4) cách NPC biết tính cách nhau theo độ quen; (5) bộ sinh tính cách, cặp hợp/khắc mới; (6) người chơi công bằng như NPC.
**Còn mở:** công thức cụ thể của độ quen (cần test); số và hệ số của bảng xu hướng hành động (chờ cơ chế).
