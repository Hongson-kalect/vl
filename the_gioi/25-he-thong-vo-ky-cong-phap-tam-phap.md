# Hệ thống võ kĩ, công pháp, tâm pháp (bản thiết kế, 2026-11-19)

> **Cập nhật 2026-12-03 (Bước 0, the_gioi/91):** thời gian theo **tháng**; thể lực + tâm lực gộp thành **Tinh lực** (khoá code `tam`, tối đa = thức hải, hồi đầy mỗi tháng); tinh lực dư khi Sang tháng đổi thành nội công. Code: `demo/he/thang.js`. Các đoạn bên dưới nói về thể lực / tâm lực riêng là bản cũ.

> **Khung đề xuất, chưa duyệt.** Mọi hệ số là **tham khảo** (cơ chế trước, con số sau). Dữ liệu sinh bởi `tools/anh/t150_ky_nang_pho_bien.py`: từ điển `du_lieu/ky_nang_khung.json`, 50 kĩ năng phổ biến `du_lieu/ky_nang_pho_bien.json`, bảng `25a-ky-nang-pho-bien.md`. Thứ tự làm theo yêu cầu: **phổ biến toàn bản đồ → đa quốc gia → một quốc gia** (hiện mới xong lớp đầu).

## 1. Ba loại kĩ năng
| Loại | Bản chất | Riêng | Vai trò trận |
|---|---|---|---|
| **Võ kĩ** | kĩ thuật dùng binh khí hoặc tay không | **tương thích binh khí** (nhiều loại, mỗi loại một hệ số) | công kích |
| **Công pháp** | pháp thuật khí lực mang nguyên tố | **nguyên tố** (hoả, thuỷ, lôi, ám, quang, phong, băng, thổ, mộc, hoặc vô hệ) | công kích |
| **Tâm pháp** | tâm pháp tu thân, có nguyên tố | **nguyên tố** tương ứng | tăng cường thể chất, buff bản thân, phòng ngự, hồi phục |

Một người trang bị kĩ năng của cả ba loại; **võ kĩ** cần binh khí hợp, **công pháp** không cần binh khí, **tâm pháp** chạy nền.

## 2. Chỉ số nhân vật (mở, có thể thêm)
Giữ tên chỉ số hiện tại, **thêm Thức hải (điểm) cùng Tâm lực (thanh)**, **đổi "sắc bén" thành Hội tâm** (điểm chí mạng).

| Chỉ số | Vai trò | Đối chiếu engine hiện tại |
|---|---|---|
| Khí huyết | máu | hp |
| Tấn công | sát thương gốc | atk |
| Phòng ngự | giảm sát thương nhận | def |
| Tốc độ | nhịp đòn theo cặp, sinh né tránh | spd |
| **Thể lực** | thanh thể chất như hệ cũ (việc chân tay tốn; cạn thì đánh yếu); scale tấn công, phòng ngự, tốc độ trong trận | `body` (giữ nguyên) |
| **Thức hải** | **điểm** thức hải: **tối đa của tâm lực** và **điểm chứa công pháp bị động** (một con số, đã chốt) | `tamHai` + max `mind` gộp |
| **Tinh lực** | ngân sách hành động trong tháng (gộp thể lực + tâm lực cũ), tối đa = điểm thức hải; thiếu thì Sang tháng; không còn scale chỉ số trong trận | `mind` (giữ lại) |
| **Hấp thụ** (**ẩn**) | hệ số tốc độ tu luyện từ độ đầy và hợp/khắc của công pháp bị động (cũ: `xinFa`); người chơi không thấy số, phải hỏi hoặc tự phát hiện | `xinFa` đổi tên |
| Chính xác | tỉ lệ trúng | acc |
| Né tránh | từ tốc độ + kĩ năng | eva |
| **Hội tâm** | **điểm chí mạng** (đã chốt): tỉ lệ chí mạng tính từ hội tâm của **cả hai bên**, nhân **khí vận**; mục 2b | thay "sắc bén" (`crit`) |
| Xuyên giáp | bỏ qua một phần phòng ngự | pen |
| Nội công | pool dùng hiệu ứng chủ động, tự hồi mỗi nhịp | nc |
| Hút máu | hồi khí huyết theo sát thương | ls |
| **Tư chất công pháp** | điểm theo từng nguyên tố (10 điểm) | thay `sch` |
| **Tư chất võ kĩ** | điểm theo từng loại binh khí (7 điểm) | mới |

### 2b. Hội tâm và chí mạng (người dùng chốt, 2026-11-19)
- **Hội tâm** là điểm chí mạng. Chỉ số chí mạng **không** chỉ phụ thuộc người ra đòn mà tính từ **hội tâm của cả hai bên**, **nhân với khí vận** của mỗi bên.
- Dạng tính (cùng kiểu với chính xác / né tránh): tỉ lệ chí mạng của bên X = `hội tâm X × (khí vận X)` / (`hội tâm X × (khí vận X)` + `hội tâm Y × (khí vận Y)`). **Hai bên bằng nhau thì cả hai đều 50%.** (Đây là cách mình hiểu "scale với khí vận"; cách khí vận nhân vào chưa chốt.)
- Hệ quả: tăng hội tâm vừa **tăng chí mạng của mình** vừa **giảm chí mạng của đối thủ**; **khí vận** thành chỉ số có tác dụng trong trận.
- Không còn "hội tâm" riêng. Sát thương chí mạng hiện cố định ×2 (`critd`), để dành cho pháp bảo.
- **Tỉ lệ chí mạng chạy từ 0 đến 100** (đã chốt, không chặn như bản MVP 0–65%).
- **Công thức khí vận cần kiểm tra thực tế** (đã chốt: chưa quyết hàm). Mốc tham khảo trong MVP: cộng `(khí vận − 50) / 400` vào tỉ lệ chí mạng (±12,5 điểm %).

### 2c. Thể lực và Tâm lực scale các chỉ số (theo MVP, giữ nguyên ý)
MVP đã xác định (`combatStats` trong `game/engine.js`); mình giữ và chỉ đổi tên:
| Thanh | Scale (trong trận) | Cách |
|---|---|---|
| **Thể lực** | tấn công, phòng ngự (đầy đủ); tốc độ (nhẹ) | thanh đầy ≥ 60% thì không giảm; cạn thì còn khoảng 75% |
| **Tâm lực** | nội công (đầy đủ); chính xác (nhẹ); **hội tâm** (phần vượt gốc) | như trên |
- Tối đa **thể lực** theo cảnh giới (và lực chiến) như MVP (100 + 4 × cảnh giới, sau đổi sang thang 19 nấc); tối đa **tâm lực = điểm thức hải** (2d).
- **Cạn tâm lực:** chỉ **không làm được hành động cần tâm lực** (tu luyện, tham ngộ, đòn tốn tâm lực). Hệ số scale trong trận giữ như MVP, không thêm hình phạt khác.
- Việc chân tay tốn thể lực, tăng tâm lực; việc đầu óc tốn tâm lực, tăng thể lực; điều tức hồi cả hai (như `thiet-ke.md` vòng 25b).

### 2d. Thức hải gộp tâm hải; tâm lực quay lại; "Hấp thụ" (người dùng chốt)
- **Thức hải chiếm luôn vai trò của "tâm hải"** (sức chứa kĩ năng bị động). Hết trùng tên "tâm hải"; không cần chữ "Điểm chứa" nữa.
- **"Tâm pháp" cũ làm gì?** (`xinFa` trong engine) là **một giá trị dẫn xuất**, không phải kĩ năng: `T = min + span × (tổng điểm công pháp bị động / sức chứa)`, **có cộng hưởng và xung khắc** giữa các công pháp (đầy không cộng hưởng ≈ 6, cộng hưởng ≈ 7,5, xung khắc ≈ 2,6). Nó quyết định **tốc độ hấp thụ tu vi** khi luyện công và **phần tu vi nhận từ mô phỏng**. Tức là đúng như bạn đoán: **merge tương tác (hợp, khắc, độ đầy) của các công pháp bị động thành một hệ số tu luyện.**
- **Đã chốt:** giữ cơ chế này (làm lựa chọn bộ kĩ năng có ý nghĩa), tên **"Hấp thụ"** để không lẫn với **tâm pháp (loại kĩ năng mới)**; sức chứa lấy từ **Thức hải**; hợp/khắc dùng **bảng nguyên tố mới** (mục 5) thay `schRel` cũ.
- **ĐÃ CHỐT (b): không chiếm lẫn nhau.** **Điểm tối đa của Thức hải chính là điểm chứa công pháp** (sức chứa kĩ năng bị động). Đó là **một con số**: tối đa thức hải (theo cảnh giới và tư chất) = tổng điểm công pháp bị động lắp được. **Tâm lực** (thanh hiện tại) hao/hồi độc lập và **không bị kĩ năng bị động trừ đi**; tối đa tâm lực = điểm thức hải. Hệ quả: tăng thức hải vừa mở thêm chỗ lắp kĩ năng vừa nới thanh tâm lực.
- **Hấp thụ là chỉ số ẩn (đã chốt tên và tính ẩn):** người chơi **không thấy số**; phải **hỏi người khác** (thầy, người cùng học, NPC có kinh nghiệm) hoặc **tự phát hiện khi học công pháp** (cảm giác trơn tru hay trì trệ). Nối vào hệ thông tin và người bán tin đã có.
- Kĩ năng tiêu hao nay dùng **`tam_luc`** thay `thuc_hai` trong trường `tieu_hao`.

## 3. Tư chất
- **Tư chất công pháp:** mỗi người một điểm cho **từng nguyên tố** (hoả, thuỷ, lôi, ám, quang, phong, băng, thổ, mộc, vô). Thay hệ số `sch` cũ (7 hệ).
- **Tư chất võ kĩ:** một điểm cho **từng loại binh khí** (quyền, gậy, kiếm, đao, thương, cung, ám khí).
- Dùng để: **tốc độ học và thuần thục**, **trần tầng lĩnh ngộ**, **điều kiện học bậc cao** (mỗi kĩ năng ghi `tu_chat_can`: loại, khoá, mức yêu cầu thấp/vừa/cao).

### 3b. Tư chất tăng được (ĐÃ CHỐT, 2026-11-19)
- **Tư chất tích luỹ dần:** tăng nhờ luyện, chiến đấu, tu ở nơi hợp nguyên tố (gắn hành vi và nơi chốn: rèn ở lò thì thiên về hoả, ở sông thì thuỷ).
- **Có thể dùng vật phẩm** để tăng (đan dược, bảo vật, truyền thừa).
- **Trần dựa vào cảnh giới** (không dựa vào tư chất gốc như mình đề xuất trước): cảnh giới cao thì tư chất tối đa cao hơn, nên tư chất là thứ lớn dần cùng người chơi và NPC (cùng quy tắc nên mô phỏng gọn).
- **Tăng nhanh hay chậm là con số → phải test** (không bàn số lúc này).
- **Vật phẩm kiểu "cảm ngộ kiếm đạo"** (thẻ ngộ, bia đá, kinh thư…): khi dùng chỉ **tốn thời gian và tâm lực**, không có đánh đổi khác.
- **Tư chất gốc** dựa vào **xuất thân khi chọn nhân vật**, hoặc cho **roll chỉ số khởi đầu**. NPC dùng cùng cách (theo xuất thân).

### 3c. Trang bị và giới hạn học (ĐÃ CHỐT, 2026-11-19)
- **Vũ khí chỉ trang bị 1.**
- **Không giới hạn số kĩ năng có thể học.** Thức hải **giới hạn hiệu quả** theo **cách cũ** (`xinFa`/`capF` trong engine): tổng trọng số các kĩ năng bị động đang bật vượt điểm thức hải thì **mọi kĩ năng bị động bị nhân hệ số `thức hải / tổng trọng số`** (≤ 1); không vượt thì giữ nguyên. Võ kĩ chính đầu tiên đầy đủ, các võ kĩ thêm giảm (cũ: ô thứ hai nhân 0,6). Học nhiều không bị cấm, chỉ **loãng**.

## 4. Trường chung của mọi kĩ năng
| Trường | Ý nghĩa |
|---|---|
| `nac_bat_dau`, `nac_toi_da` | **cảnh giới bắt đầu và tối đa** (thang 19 nấc) |
| `so_tang` | số tầng lĩnh ngộ (độ thuần thục) |
| `chi_so_bi_dong` | chỉ số tăng khi tu luyện (bị động, luôn bật khi trang bị) |
| `hinh_thuc_tu_luyen` | cách tu luyện (mục 7) |
| `hieu_ung_chu_dong` | hiệu ứng dùng chủ động: hệ số sát thương, mục tiêu, **tiêu hao (có thể nhiều loại)** |
| `tieu_hao` | nội công, thể lực, thức hải, khí huyết (một hay nhiều) |
| `trang_thai_xau` | hiệu ứng xấu gây cho đối thủ (trạng thái, xác suất, số tầng) |
| `tu_chat_can`, `do_hiem`, `pham_vi` | yêu cầu tư chất, độ hiếm, lớp phạm vi |

**Trường riêng:** võ kĩ có `tuong_thich_binh_khi` (map binh khí → hệ số, có thể nhiều) và `nguyen_to_phu` (tuỳ chọn, cho kĩ năng lai như Liệt Hỏa Đao); công pháp và tâm pháp có `nguyen_to`; tâm pháp thêm `vai_tro` (tăng cường, phòng ngự, hội tâm, tăng tốc, hồi phục, ẩn thân, thể chất).

## 5. Nguyên tố: khắc và hợp (tham khảo)
- **Khắc** (mạnh → yếu): thuỷ→hoả→mộc→thổ→thuỷ (chu trình tự nhiên); lôi→băng→phong→lôi (chu trình trời); lôi→thuỷ, thổ→lôi, hoả→băng; **quang ↔ ám** khắc lẫn nhau.
- **Hợp** (cộng hưởng khi trang bị cùng): thuỷ–mộc, mộc–hoả, hoả–thổ, phong–lôi, thuỷ–băng, quang–hoả, ám–phong, thổ–mộc.
- **Vô hệ:** trung tính. **Không có Kim** (kim loại thuộc binh khí và ngoại công thân thể).
- Thay `schRel` cũ (7 hệ) cho việc **cộng hưởng / xung khắc** khi trang bị nhiều kĩ năng, và là hệ số khắc trong trận.

## 6. Trạng thái xấu (15 loại, tối đa theo tầng)
Thiêu đốt, thấm ướt, tê liệt, mù tối, chói sáng, rách da, chậm, đóng băng, nứt giáp, nhiễm độc, trói buộc, suy yếu, nội thương, hoảng sợ, choáng. Mỗi nguyên tố có "tính cách" riêng: **hoả** gây thiêu đốt, **thuỷ** làm thấm ướt (địch chịu thêm lôi, băng), **lôi** xuyên giáp và tê liệt, **ám** mù tối và hoảng sợ (giảm hội tâm), **quang** chói sáng, **phong** nhanh và rách da, **băng** chậm rồi đóng băng, **thổ** nứt giáp và choáng, **mộc** độc và trói. Định nghĩa đầy đủ ở `ky_nang_khung.json`.

## 7. Hình thức tu luyện (gắn vào bản đồ)
Tĩnh toạ, luyện tập, thực chiến, tham ngộ, **hấp thụ nguyên tố tự nhiên**, thầy chỉ điểm, nhập định (tâm pháp). Nguyên tố có **nơi tu luyện hợp** nên **địa điểm trên bản đồ có ý nghĩa**: hoả (lò lửa, lò rèn, núi lửa), thuỷ (sông hồ, biển, mưa), lôi (bão giông, đỉnh núi), ám (ban đêm, hang động), quang (ban ngày, chùa miếu, đỉnh cao), phong (đỉnh núi, đồng trống), băng (tuyết sơn, hang lạnh), thổ (núi đá, mỏ), mộc (rừng, vườn dược). Hợp với các vùng/địa điểm đã có (Tuyết Sơn cho băng, Sa Đà cho phong/thổ…).

## 8. Ba lớp phạm vi (thứ tự làm)
| Lớp | Nội dung | Tình trạng |
|---|---|---|
| **1. Phổ biến toàn bản đồ** | kĩ năng nhập môn và trung (nấc 1–11) mà ở đâu cũng có thể học: 14 võ kĩ (7 binh khí × 2 bậc, **cung và ám khí tạm tắt**), 20 công pháp (10 nguyên tố × 2 bậc), 18 tâm pháp | **đã sinh** (52 kĩ năng) |
| **2. Đa quốc gia** | bậc cao hơn, kĩ năng theo **vùng văn hoá** (6 vùng, mỗi vùng có thể trải nhiều nước) | **đã sinh** (48 kĩ năng, 6 vùng; `25b`), tổ chức ở mục 8b |
| **3a. Quốc gia xuất thân** | kĩ năng nhập môn (nấc 1–8) mang màu sắc từng nước, người sinh ở đó học dễ | **đã sinh** (42 kĩ năng, 7 nước; `25b`) |
| **3b. Thế lực / tông môn** | kĩ năng **bản môn** của thế lực (nấc 3–18 theo tầng, độ kín `pho_truyen` / `ban_mon` / `bi_truyen`), nhiều kĩ năng lai | **đã sinh** (206 kĩ năng cho 98 trong 99 thế lực; `26`, `26a`) |
| **Thần công** | 16 kĩ năng rất hiếm (10 có chủ, 6 vô chủ): ngưỡng nấc dài (tối đa nấc 18), đường cong kéo dài, thuộc thế lực lớn hoặc cơ duyên; phẩm cấp rõ (hạ/trung/thượng/cực/thần) | **đã sinh** (`27`) |

### 8b. Tổ chức lớp 2–3 (đề xuất, chờ chốt)
Dữ liệu thế giới đã có **5 chủng tộc** (Nhân Tộc, Cự Cốt/Man, Linh Nhĩ/Dạ Hành, Hải Du, Bán Huyết), **6 vùng văn hoá** (Trung Thổ–Giang Nam gồm Đại Dực và Vân Thủy; Thảo Nguyên; Tây Cương; Tuyết Sơn; Nam Cương; Hải Đảo) và **13 thẻ thân phận** (khất cái, thương nhân, võ nhân, quan lại…). Đề xuất **không làm ba cây kĩ năng riêng** mà dùng **ba trục** trên cùng một danh sách kĩ năng:
- **Phạm vi (nguồn học):** phổ biến → **vùng văn hoá (lớp 2, đa quốc gia)** → **quốc gia / thế lực (lớp 3)**. Mỗi kĩ năng ghi `pham_vi` và nơi học được.
- **Chủng tộc = huyết mạch / thiên phú**, không phải cây kĩ năng riêng: ảnh hưởng **tư chất gốc** (xuất thân) và vài kĩ năng **huyết mạch** (có `chung_toc_yeu_cau`, người khác học khó hoặc không học được). Số kĩ năng huyết mạch ít.
- **Loại người = thân phận / nghề:** quyết định **nguồn học dễ** (khất cái dễ học gậy, thợ rèn dễ học hoả, quan lại dễ học kĩ năng triều đình), thêm `than_phan_uu_tien`, không thêm kĩ năng mới.
Lớp 2 làm trước theo **6 vùng văn hoá** (vì ánh xạ gọn vào bản đồ và hợp với nơi tu luyện hợp nguyên tố), lớp 3 làm sau theo từng nước và thế lực.

Lớp 1 cố ý **không có nấc ≥ 12**: để dành chiều sâu cho lớp 2–3, và tạo khoảng "phổ biến học được ở khắp nơi, cao hơn phải vào thế lực". **Quang và ám như các hệ khác** (đã chốt), có đủ bản cơ bản và tinh thông.

## 9. Ánh xạ từ hệ cũ (`game/data.js`, 14 kĩ năng)
| Kĩ năng cũ | Loại mới (đề xuất) |
|---|---|
| Thái Tổ Trường Quyền | võ kĩ quyền (đã vào lớp 1) |
| Truy Phong Kiếm, Phá Giáp Thương | võ kĩ kiếm / thương, tinh thông (đã vào lớp 1) |
| Đả Cẩu Bổng Pháp | võ kĩ gậy (thế lực Cái Bang, lớp 3) |
| Liệt Hỏa Đao | võ kĩ đao + `nguyen_to_phu` hoả (lớp 3, thế lực) |
| Hàn Băng Chưởng | công pháp băng (lớp 2/3) |
| Thanh Vân Kiếm Quyết | võ kĩ kiếm cao (lớp 3) |
| Thiết Bố Sam, Kim Chung Tráo | tâm pháp phòng ngự (Thiết Bố Sam đã vào lớp 1) |
| Dưỡng Sinh Quyết, Huyền Quy Công | tâm pháp thể chất (Dưỡng Sinh đã vào lớp 1) |
| Huyết Ma Công | tâm pháp ám/ma (hút máu; lớp 3) |
| Du Long Bộ | tâm pháp tăng tốc (bản phổ biến Du Bộ Pháp đã vào lớp 1) |
Cũng cần đổi **thang cảnh giới** từ 14 phẩm × 3 kỳ sang **19 nấc** (test H01 đã có trong `12`).

## 10. Câu hỏi cơ chế
**Đã chốt (2026-11-19):**
1. Hội tâm = điểm chí mạng (mục 2b); tỉ lệ chí mạng 0–100; khí vận cần test thực tế.
2. Công pháp **không cần binh khí**; tốc độ học dựa vào tư chất.
3. **Chưa làm khoảng cách và tấn công tầm xa** (chiến đấu đứng im): cung và ám khí tạm tắt.
4. **Quang và ám như các hệ khác**, không đề cao.
5. **Tâm lực trở lại** (thanh), tối đa = điểm thức hải; cạn thì không làm được hành động cần tâm lực.
6. Hấp thụ là chỉ số ẩn: hỏi người khác hoặc tự phát hiện khi học công pháp.

**Còn mở:**
1. ~~Tư chất có tăng được không~~ → **tích luỹ dần, có dùng vật phẩm, trần theo cảnh giới** (mục 3b).
2. ~~Kĩ năng lai~~ → **đã chốt: có, phủ khắp 3 lớp, chủ yếu ở lớp thế lực** (võ kĩ có `nguyen_to_phu`: sát thương vật lý theo võ kĩ, thêm trạng thái và một phần sát thương nguyên tố; khắc chỉ áp lên phần nguyên tố). Hiện 30 kĩ năng lai: 22 thế lực, 6 vùng văn hoá, 2 quốc gia.
3. ~~Số ô trang bị~~ → vũ khí 1, kĩ năng không giới hạn số học, thức hải làm loãng hiệu quả (mục 3c). Còn mở: số võ kĩ đang bật cùng lúc và hệ số loãng cho từng ô.
4. **Khí vận** nhân vào hội tâm theo hàm nào (cần test).

## 11. Chiến đấu: tuỳ chọn kĩ năng và tiêu hao (người dùng chốt, 2026-11-19)
- **Tuỳ chọn kĩ năng:** người chơi **chỉnh được kĩ năng**: **tắt kĩ năng không muốn thi triển**, **đổi công pháp**.
- **Tạm dừng khi đang đánh:** có thể bấm **pause để đổi kĩ năng**, nhưng **kẻ địch sẽ thấy được** việc đổi (lộ thông tin, có thể phản ứng).
- **Tiêu hao (nhiều loại, không mang tính debuff trong trận):** **khí huyết (HP), thể lực, tâm lực, nội công, kình lực (nếu có)** và các điểm tiêu hao khác không phải debuff. **Kình lực** là ứng viên tài nguyên mới, hợp với cảnh giới **Hóa Kình** (nấc 12 trở lên); *nếu có* thì thêm vào khoá tiêu hao (`kinh_luc`).
- **Không có độ bền** (vũ khí và trang bị không hao mòn).
- Còn mở: kẻ địch "thấy" nghĩa là biết kĩ năng sắp dùng hay chỉ biết kĩ năng đã đổi; có hạn chế số lần pause không.

> **Cập nhật 2026-12-02 (the_gioi/95):** nguyên tố hướng A — hoãn (không bánh xe khắc chế 10 nguyên tố); tư chất võ kĩ theo 7 loại binh khí là trục chính, tư chất công pháp theo nguyên tố tạm bỏ; "tu vi" → "nội công", thanh "nội công" → "nội lực"; tư chất tăng nhẹ qua luyện võ, không qua tâm lực dư.
