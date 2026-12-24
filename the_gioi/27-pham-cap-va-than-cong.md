# Phẩm cấp và thần công (sinh bởi t153_than_cong.py; ý tưởng người dùng, 2026-11-19)

> **Hệ số tham khảo, chưa duyệt.** Dữ liệu: `du_lieu/ky_nang_than_cong.json` (16 thần công: 10 có chủ, 6 vô chủ). Hệ kĩ năng: `25`; thế lực: `26`.

## 1. Trả lời: phẩm cấp và hệ số nhân

- **Hệ cũ (`game/data.js`) có chia phẩm cấp không?** Không có trường "phẩm" riêng. Chỉ có `g` (cảnh giới gốc), độ khó `dif`, trọng số `w`, điểm `pts` và `mod` chỉnh tay. Sức mạnh = `skillScale × skillBase × gradeGrow^(cảnh giới hiệu dụng − 1)`, nên **`g` cao thì mạnh hơn**; các tầng sau yếu dần (`tierDecay` 0,8). Hai công pháp cùng `g` chỉ khác nhau ở `mod` chỉnh tay.
- **Dữ liệu mới** chưa có phẩm rõ ràng: độ mạnh nằm ngầm trong hệ số theo lớp (phổ biến, vùng, quốc gia, thế lực). Mình thêm trường **`pham_cap`** rõ ràng (hạ / trung / thượng / cực / thần) cho mọi kĩ năng.
- **Có cần hệ số riêng cho từng công pháp không?** Đề xuất **một hệ thống chung**: *độ mạnh = hệ số phẩm cấp × đường cong theo cảnh giới*, còn mỗi kĩ năng chỉ có **"hình dạng"** riêng (chia sức mạnh vào chỉ số nào: tấn công, xuyên giáp, tốc độ, hội tâm…) và **hiệu ứng riêng** (trạng thái, tiêu hao). **Hệ số riêng chỉ cho thần công và vài kĩ năng đặc biệt.** Lý do: dễ cân bằng và test, sinh dữ liệu hàng loạt, NPC mô phỏng dùng cùng công thức.

| Phẩm | Ý nghĩa | Ví dụ hiện có |
|---|---|---|
| Hạ | phổ thông, học ở đâu cũng có | 26 kĩ năng cơ bản (`25a`) |
| Trung | phổ biến bậc tinh thông, quốc gia xuất thân | tinh thông, quốc gia (`25a`, `25b`) |
| Thượng | kĩ năng vùng văn hoá, bản môn thế lực | `25b`, `26a` |
| Cực | bản môn lõi, bí truyền của C0–C2 | `26a` (`bi_truyen`) |
| Thần | thần công, rất hiếm | mục 2 |

## 2. Thần công (người dùng chốt hướng)

**Ý:** vài thần công có **ngưỡng cảnh giới rất dài**, **không yếu thế dần theo cảnh giới** so với công pháp khác, thậm chí **mạnh hơn công pháp cùng cảnh giới**; là công pháp của **thế lực lớn** hoặc **cơ duyên** mới đạt được.

**Cách thiết kế (đề xuất):**
- Dải nấc dài: bắt đầu nấc 4–7, **tối đa nấc 18**, mỗi nấc mở một tầng (`so_tang = nấc tối đa − nấc bắt đầu + 1`, khoảng 12–15 tầng), trong khi kĩ năng thường chỉ 4–6 tầng.
- **Đường cong `keo_dai`:** sức mạnh tăng liên tục tới nấc 18, **không suy theo tầng** (kĩ năng thường: `bao_hoa`, bão hoà ở nấc tối đa của nó).
- **Hệ số phẩm thần** cao hơn mọi phẩm khác ở mọi nấc (tham khảo 4.5 so với hạ phẩm = 1).
- **Cái giá:** chiếm nhiều thức hải (`trong_so_thuc_hai` = 3, gấp 3 kĩ năng thường), **độ khó học rất cao**, **yêu cầu tư chất cao**, tâm lực và nội công tiêu hao lớn.
- **Nguồn:** thế lực lớn (cần chức vụ cấp 3 trở lên hoặc công trạng, **không bán**) hoặc **cơ duyên** (chuỗi nhiệm vụ). Quy tắc nắm giữ ở mục 2b.

**Đột phá (đã làm, bước 4.4f):** mỗi mốc cần món lõi, tầng cuối có thử thách riêng từng môn. Luật và bảng 16 thử thách ở [188 §4](188-phan-bo-vat-dac-biet.md).

### Danh sách

| Mã | Thần công | Loại | Nấc | Lai | Nguồn / trạng thái |
|---|---|---|---|---|---|
| TC-01 | Hoàng Gia Long Khí Quyết | tâm pháp | 6–18 (13 tầng) |  | Triều Đình Đại Dực (Lục Bộ & Cấm Quân) (chức vụ: Hoàng Đế, Thái Tử, Thủ Phụ Nội Các) |
| TC-02 | Cửu Long Thần Kiếm | võ kĩ | 6–18 (13 tầng) | Quang | Huyền Cực Tông (chức vụ: Chưởng Giáo, Phó Chưởng Giáo) |
| TC-03 | Bích Ba Lưu Thủy Kiếm | võ kĩ | 5–18 (14 tầng) | Thủy | Hội Đồng Thành Bang Vân Thủy (chức vụ: Hội Trưởng Hội Đồng Thành Bang, Đại Thương Gia Ủy Viên) |
| TC-04 | Thần Ma Trọng Phủ Quyết | võ kĩ | 7–18 (12 tầng) |  | Vương Đình Đại Hãn (Thiết Lân) (chức vụ: Đại Hãn (Khả Hãn), Hữu Hiền Vương, Tả Hiền Vương) |
| TC-05 | Hoàn Sa Đao Quyết | võ kĩ | 5–18 (14 tầng) | Thổ | Sa Hoàng Minh Chủ Phủ (Sa Đà) (chức vụ: Sa Hoàng Minh Chủ, Quốc Vương Ốc Đảo (8 nước)) |
| TC-06 | Đại Nhật Như Lai Chưởng | công pháp | 7–18 (12 tầng) |  | Vạn Phật Tự (chức vụ: Phương Trượng, Phó Phương Trượng) |
| TC-07 | Cửu Chuyển Kim Cương Bất Hoại Thể | tâm pháp | 6–18 (13 tầng) |  | Vạn Phật Tự (chức vụ: Phương Trượng, Phó Phương Trượng) |
| TC-08 | Vạn Độc Hóa Cốt Chưởng | công pháp | 6–18 (13 tầng) |  | Cổ Thần Minh (chức vụ: Giáo Chủ / Cổ Vương, Đại Vu Sư) |
| TC-09 | Cực Ý Nhất Đao Trảm | võ kĩ | 7–18 (12 tầng) |  | Huyền Phủ Võ Sĩ Đoàn (chức vụ: Chinh Di Đại Tướng Quân, Gia Lão) |
| TC-11 | Vô Tướng Kim Quang Quyết | công pháp | 6–18 (13 tầng) |  | vô chủ: Thiền Sơn Tự |
| TC-12 | Hàn Uyên Tuyệt Thế Kiếm | võ kĩ | 6–18 (13 tầng) | Băng | vô chủ: Cực Bắc Hàn Nguyên |
| TC-13 | Phần Thiên Ma Hỏa Điển | công pháp | 7–18 (12 tầng) |  | vô chủ: Ma Thần Trảo Điện |
| TC-14 | Dạ Vô Quang Ám Hành Quyết | công pháp | 5–18 (14 tầng) |  | vô chủ: Vô Ảnh Các (Hắc Thị) |
| TC-15 | Địa Mạch Long Tượng Công | tâm pháp | 6–18 (13 tầng) |  | vô chủ: Thạch Hành Sơn Mặc Lũy |
| TC-16 | Tứ Cực Lôi Đình Kinh | công pháp | 6–18 (13 tầng) |  | vô chủ: Thiên Lôn Tuyết Lĩnh |
| TC-10 | Thái Hư Quan Thiên Kinh | tâm pháp | 4–18 (15 tầng) |  | cơ duyên (Quan Thiên Lão Nhân đang nắm) |

**10 thần công có chủ** (TC-01 đến TC-10) bao phủ cả 7 nước (Đại Dực 2, Vân Thủy, Thiết Lân, Sa Đà, Tuyết Sơn 2, Vạn Diệp, Phù Hải) và 1 cơ duyên (Quan Thiên Lão Nhân nắm). **6 thần công vô chủ** (TC-11 đến TC-16) chưa ai nắm, có thể có qua sự kiện, cơ duyên hoặc thử thách ở địa điểm riêng. Thần Ma Trọng Phủ Quyết đang ghép với đao/gậy vì chưa có loại binh khí "phủ" (cung, ám khí, phủ cần hệ khoảng cách/loại binh khí mới).

### Đối chiếu độ mạnh tương đối (**tham khảo, mô phỏng thô theo công thức chung**)

Tỉ lệ mạnh nhất của thần công so với kĩ năng thường tốt nhất cùng nấc (hệ số phẩm × 1,3^(nấc − nấc bắt đầu)); chỉ để thấy **hình dạng đường cong**, không phải số cân bằng:

| Nấc | Thường tốt nhất | Thần công tốt nhất | Tỉ lệ |
|---|---|---|---|
| 5 | 2.9 | 5.9 | 2.03 |
| 8 | 4.0 | 12.9 | 3.23 |
| 11 | 8.7 | 28.2 | 3.24 |
| 14 | 15.7 | 62.0 | 3.95 |
| 18 | 38.2 | 177.2 | 4.64 |

Hiểu: theo mô phỏng thô này thần công **mạnh hơn rõ rệt (khoảng 2 đến 4,6 lần)** kĩ năng thường cùng nấc và **khoảng cách lớn dần** ở nấc cao vì kĩ năng thường đã bão hoà. Đúng hướng "không yếu thế dần", nhưng **có thể quá mạnh**: nếu bạn muốn chỉ "nhỉnh hơn" thì giảm hệ số phẩm thần hoặc cho thần công cũng bão hoà chậm; giá trị chờ test (không chỉnh lúc này).

## 3. Bán công khai và nguồn học (ngoại lệ cừu hận, đã chốt 2026-11-19)

- Thế lực **bán công pháp công khai, bán thật** (không phải bán chui) thì người ngoài dùng không bị cừu hận. **Hiếm** (cờ `ban_cong_khai`, khoảng một phần mười kĩ năng bản môn); bỏ cơ chế này cũng được.
- **Học qua mô phỏng nhưng đã mua công pháp thì vẫn ổn:** quy tắc nguồn học: mỗi người nắm một kĩ năng có danh sách **nguồn** (`mua_cong_khai`, `thay_truyen`, `xuat_mon_hop_le`, `tang`, `co_duyen`, `mo_phong`, `hoc_lom`). **Chỉ cần có một nguồn chính đáng** (mua công khai, thầy truyền, xuất môn, tặng, cơ duyên trong ân hạn) thì không bị tính cừu hận; học chỉ bằng mô phỏng hoặc học lỏm thì vẫn có nguy cơ.
- **Thần công không bán** (không có `ban_cong_khai`).

## 2b. Nắm giữ, kế vị và thần công vô chủ (người dùng chốt, 2026-11-19)

- **Giới hạn nắm giữ:** **tối đa 3 NPC** cùng nắm một thần công; **người chơi không tính vào giới hạn** (người chơi vẫn cần đủ điều kiện nguồn học).
- **Điều kiện là chức vụ:** với thần công của thế lực, NPC chỉ nắm được khi giữ **một chức vụ điều kiện** (cấp 1–2: người đứng đầu, phó, thái thượng trưởng lão…; tối đa 3 chức vụ khớp với giới hạn). Danh sách chức vụ ở `chuc_vu_dieu_kien`.
- **Kế vị:** nếu người nắm **tử trận hoặc qua đời**, **người kế vị chức vụ đó bắt đầu học** thần công, **nhanh hơn bình thường** (hệ số tham khảo 1,5, cần test). Số người nắm không vượt 3.
- **Cơ duyên và vô chủ:** thần công nắm theo cơ duyên (không theo chức vụ) mà người nắm chết không truyền thì **trở lại vô chủ** (bí tịch tái xuất, có thể thành mục tiêu tranh đoạt).
- **6 thần công vô chủ** (TC-11 đến TC-16): chưa ai nắm, nằm ở địa điểm hoặc sự kiện riêng (kinh cổ Thiền Sơn Tự, di tích Cực Bắc, Ma Thần Trảo Điện, Vô Ảnh Các, Thạch Hành Sơn Mặc Lũy, Thiên Lôn Tuyết Lĩnh). Người chơi **có thể có được** qua sự kiện, cơ duyên, thử thách. NPC tự hành cũng có thể tìm thấy (xác suất rất thấp, chờ chốt).

## 2c. Thần công vô chủ: tìm thấy, lộ tin, tranh đoạt (người dùng chốt, 2026-11-19)

- **NPC tự hành có thể tìm thấy** thần công vô chủ (xác suất rất thấp).
- **Người đứng đầu thế lực sẽ học nó** nếu một NPC của thế lực có được (người tìm thấy dâng lên; người đứng đầu nắm theo quy tắc chức vụ ở 2b).
- **Lộ tin:** nếu bị lộ thì **lan truyền theo cơ chế game**: qua người bán tin (Khất Hành Bang, tửu quán, Thiên Nhĩ Các) và tin đồn, **không phải sự kiện lan truyền bắt buộc**; tin có thể đúng, sai, trễ.
- **Tranh đoạt:** NPC khác **không sợ** thì có thể **đến đánh chiếm** (tag `tham_vo`, mục tiêu `san_cong_phap`, thế lực hiếu chiến). Người chơi cũng có thể.
- **Khi đánh bại người cầm:** kẻ thắng có thể **giết và lấy công pháp**. Người thua có thể **xin dâng và tự phế công pháp** đó (tự quên, giao lại), **kẻ thắng có thể từ chối và giết**.
- **Không có cơ chế huỷ công pháp** (đã cân nhắc rồi bỏ): thần công chỉ **chuyển chủ** hoặc **trở lại vô chủ**, không bao giờ biến mất khỏi thế giới.

## 4. Câu hỏi còn mở
1. ~~Giới hạn số người nắm~~ → **tối đa 3 NPC, người chơi không tính**, kế vị học nhanh (mục 2b).
2. **Hệ số phẩm thần** (và cả bảng hạ/trung/thượng/cực) cần test thực tế.
3. ~~NPC tự hành có tìm thấy thần công vô chủ không~~ → **có, rất hiếm** (mục 2c); còn mở: xác suất cụ thể (cần test) và cách người nắm giữ phản ứng khi bị lộ.
4. Cần thêm loại binh khí **phủ**, **cung**, **ám khí** khi có hệ khoảng cách.
