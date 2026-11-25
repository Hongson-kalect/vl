# Kế hoạch đưa các hệ thống thiết kế vào game (2026-11-25)

Nguồn: kiểm kê `the_gioi/` (82 tài liệu, 78 file dữ liệu) đối chiếu `demo/`. Mỗi phần gồm cơ chế → dữ liệu → menu → xong khi. Sau mỗi phần chạy lại bot (`demo/bot_chay.html`) để đo.
Nguyên tắc: **bàn và chốt cơ chế trước, con số sau**. Số lấy từ `gia_tam.json` và các tài liệu "tham khảo" chỉ để chơi thử.

## Làm ở đâu
- **Đề xuất:** làm trong `demo/` bằng các module riêng (`demo/he/*.js`, mỗi hệ một file, chỉ đọc/ghi `S` qua hàm). Sang S03 (`app/` Vite) chỉ cần chuyển file, không viết lại.
- Lý do: demo đã chơi được và có bot đo. Nếu dựng `app/` trước, phải chờ 2–3 tuần mới đo được độ khó.
- Đối chiếu lộ trình `KE-HOACH-PHAT-HANH.md`: các phần dưới tương ứng S13 (nhân vật), S17 (chiến đấu), S19 (đột phá + thương tích), S20 (học kĩ năng, cửa hàng), S22 (mô phỏng).

## Bản đồ hiện trạng (tóm tắt kiểm kê)

| Hệ | Thiết kế | Dữ liệu có | Demo hiện tại |
|---|---|---|---|
| Cảnh giới 19 nấc / 7 đại cảnh giới | 25 §4, 34 §1 — CHỐT | `canh_gioi` 19, `dai_canh_gioi` 7, `co_che_mo_khoa_chi_tiet` 12 | `S.nac` + `dai()` 5 dải (lệch 7 đại cảnh giới), không tên, không nấc 19 |
| Chỉ số (thức hải, hội tâm, chí mạng, khí vận, hấp thụ ẩn) | 25 §2 — CHỐT hướng | `ky_nang_khung` | 4 thanh; không có thức hải, hội tâm, né, chính xác |
| Tư chất 10 nguyên tố + 7 binh khí + 2 nghề | 25 §3, 34 §7 — CHỐT | trường `tu_chat_can` trong kĩ năng | chỉ ghi log |
| Kĩ năng: võ kĩ / công pháp / tâm pháp | 25, 25a, 25b, 26a — ĐỀ XUẤT, đã có dữ liệu | **364 kĩ năng** (52 phổ biến, 48 văn hoá, 42 quốc gia, 206 thế lực, 16 thần công) | chưa có |
| Phẩm màu 5 màu | 34 §4 — CHỐT | — | chưa có |
| Đột phá: cổng chặn, tỉ lệ, rủi ro 3 bậc, nấc 19 | 34 §1, 32 §3 — CHỐT một phần | `vat_pham_tien_trinh`: 19 điều kiện, 30 vật phẩm | nút "Đột phá thử" |
| Thương tích 3 bậc + y quán | 36 §3.1, 37 §0 — CHỐT | — | 2 bậc, −10/−25 % (thiết kế −20/−30/−50 %) |
| Chiến đấu: kĩ năng, pause, thu liễm, ≤4/bên | 25 §11, 33 §5–6 — CHỐT | `tieu_hao` từng kĩ năng | 1v1 tự động, chỉ có atk/def |
| Ô ngoại vật 4 + hộ thân | 34 §5, 39 §4 — CHỐT | — | chưa có (thuốc dùng tay ở Túi) |
| Cửa hàng theo địa tầng, thu mua | 32 §4, 36 §2, §4 — CHỐT | `gia_tam` (TẠM), `nguyen_lieu` 156 (`noi_ban`) | chỉ mua Thuốc cầm máu |
| Học võ: Công Pháp Các, thầy truyền, bí tịch | 27 §70, 36 §2 — CHỐT | hệ số giá trong `gia_tam` | "Nghe giảng" +0,3 % |
| Chế tác: luyện đan, rèn đúc | 34 §2, 35 — ĐỀ XUẤT khung | `cong_thuc` 81 | thuê lò ra Thuốc cầm máu |
| Túi 10 ô + nhẫn, thú cưỡi | 39 §2–3 — CHỐT hướng | `nhan_tru_vat` 5, `thu_cuoi` 10 | túi không giới hạn |
| Nghe ngóng 3 nguồn, bản đồ 4 tầng | 11 §4 — ĐỀ XUẤT | `nghe_ngong_mau` (3 nguồn, 5 quy tắc) | mua tin, dò hỏi; sương mù 2 tầng |
| Mô phỏng tốn bạc / chọn tag | 01, 04, 31 — ĐỀ XUẤT | — | mô phỏng miễn phí 7/30 ngày |
| Nhiệm vụ 6 loại | 40 — CHỐT loại 1–5 | `giai_doan_1`: 39 nhiệm vụ vai trò | chỉ "Làm việc vặt" |
| Thế lực: cấp 7→1, uy tín, lương | 19, 20 — giai đoạn 1 CHỐT | `giai_doan_1`, `chuc_vu_*` | gia nhập 1 bước, chưa có cấp |

## Menu sau khi xong
Ngăn kéo hiện có: Hồ sơ · Túi · Sổ thiên cơ · Mô phỏng · Menu · Bản đồ. Thêm và đổi:
- **Hồ sơ** thêm 4 tab:
  - Chỉ số: cảnh giới + tiến độ, bảng chỉ số.
  - Tư chất: 19 điểm.
  - Thương thế.
  - Thế lực: cấp, uy tín, lương.
- **Kĩ năng (ngăn mới, phím K):**
  - đã học: tầng, phẩm màu;
  - lắp bị động theo thức hải ("đã dùng/tối đa"), chọn võ kĩ chủ động;
  - mỗi kĩ năng có nút "Tu luyện".
- **Trang bị / Chuẩn bị trận (ngăn mới):**
  - vũ khí (1 ô), 4 ô ngoại vật, ô hộ thân;
  - nhẫn, thú cưỡi;
  - chế độ trận: bình thường / thu liễm.
- **Túi:** giới hạn ô; nhóm theo loại (đan, nguyên liệu, vật phẩm tiến trình); hiện màu và nấc từng vật.
- **Sổ thiên cơ** thêm 3 tab:
  - **Đạo tu**: điều kiện đột phá nấc kế, những gì đã biết, độ chắc chắn.
  - **Nhiệm vụ** đang nhận.
  - **Nơi đã biết** (theo nguồn tin).
- **Mô phỏng:** chọn số ngày + tag/kế hoạch + hình thức tu luyện; hiện giá bạc/tâm lực trước khi chạy.
- **Màn tại địa điểm** (bật từ "Hành động ở đây"):
  - Cửa hàng: Dược Các, Tiệm Rèn, Trân Bảo Các, Công Pháp Các, Phường Thị, gồm mua, bán, thu mua;
  - Lò/đe chế tác;
  - Bảng nhiệm vụ;
  - Y quán theo 3 bậc;
  - Người bán tin.
- **Màn trận (mới):** thanh máu/nội công 2 bên, nút Tạm dừng (đổi kĩ năng), nhật ký đòn; sau này nối hình chiến đấu (74).

## Thứ tự làm (theo phụ thuộc)

### P0 — Nền dữ liệu (1 ngày)
- **Việc:** script xuất `the_gioi/du_lieu` → `demo/data_he.js`. Gồm: canh_gioi, dai_canh_gioi, ky_nang_* (gọn trường), vat_pham_tien_trinh, cong_thuc, nguyen_lieu, gia_tam, thu_cuoi, nhan_tru_vat, nghe_ngong_mau, giai_doan_1. Sửa `dai()` cho khớp; hiện tên cảnh giới.
- **Xong khi:** demo hiện "Luyện Cốt (nấc 4)"; cỡ file < 1 MB.

### P1 — Nhân vật: chỉ số + tư chất (1–2 ngày)
- **Cơ chế:**
  - thêm thức hải, hội tâm, chính xác, né tránh, xuyên giáp; khí vận dùng cả trong trận; hấp thụ là chỉ số ẩn;
  - tư chất 10 + 7 + 2, có gốc theo xuất thân, trần theo cảnh giới;
  - phần thưởng `tu_chat` trong sự kiện phải cộng thật.
- **Menu:** Hồ sơ, tab Chỉ số và Tư chất.
- **Xong khi:** bot đọc được các chỉ số mới, không có NaN.

### P2 — Thương tích 3 bậc + y quán theo thiết kế (½ ngày, đã CHỐT)
- **Cơ chế:** −20 / −30 / −50 %. Sau trận còn HP < 20 % thì lên 1 bậc. Chữa ở y quán mất 1 giờ / 4 giờ / 3,5 ngày; tự khỏi chậm gấp đôi. Bị thương thì không đột phá được.
- **Xong khi:** bot ghi được số trận vào từng bậc.

### P3 — Kĩ năng: học và lắp (2–3 ngày)
- **Cơ chế:**
  - học từ 7 nguồn: mua, thầy, xuất môn, tặng, cơ duyên, mô phỏng, học lỏm. Bản đầu làm 3 nguồn: **Công Pháp Các**, **thầy truyền**, **cơ duyên**;
  - điều kiện học: tư chất, nấc; muốn mua ở Công Pháp Các thì thù hận với chủ khu ≤ n;
  - tu luyện kĩ năng lên tầng theo đường cong;
  - bị động vượt thức hải thì loãng, không bị cấm.
- **Dữ liệu:** 52 kĩ năng phổ biến + 42 kĩ năng quốc gia Đại Dực + kĩ năng thế lực Đại Dực.
- **Menu:** ngăn Kĩ năng; màn Công Pháp Các (giá = 1,5 × base dải × màu, tối đa phẩm Tím).
- **Xong khi:** học được, lắp được và thấy chỉ số trong Hồ sơ đổi.

### P4 — Chiến đấu dùng kĩ năng (3–4 ngày) — sửa "vách đá"
- **Cơ chế:**
  - sát thương theo kĩ năng (hệ số, xuyên giáp, tiêu hao nội công/tâm lực);
  - chí mạng = hội tâm × khí vận so với đối thủ;
  - nguyên tố khắc/hợp; 15 trạng thái xấu (bản đầu làm 5);
  - đòn thường trước, kĩ năng chờ hồi chiêu;
  - tạm dừng để đổi kĩ năng; chế độ thu liễm;
  - 4 ô ngoại vật tự dùng khi HP dưới ngưỡng, ô hộ thân;
  - kẻ địch (NPC, yêu thú) có bộ kĩ năng theo thế lực/loài.
- **Menu:** màn trận; ngăn Chuẩn bị trận.
- **Mục tiêu độ dốc (cần bạn chốt):** cùng nấc ~70–85 % thắng; địch +1 nấc ~25–40 %; địch +2 nấc ~5–10 %; kĩ năng tốt hoặc khắc hệ có thể lật được 1 nấc.
- **Xong khi:** bot 100 ván cho đường cong đúng mục tiêu, không còn vòng xoáy thua.

### P5 — Đột phá thật (2 ngày)
- **Cơ chế:**
  - **Cổng chặn:** bị thương, bị động vượt thức hải, trạng thái xấu, chưa đủ tiến độ, chưa đúng hành vi/nơi chốn.
  - **Tỉ lệ:** `p = nền + đan + nơi chốn + hộ pháp + tư chất − bất lợi`, từ nấc 8 không bao giờ 100 %.
  - **Rủi ro:** A/B/C theo nấc; tệ nhất là trọng thương 7 ngày.
  - **Điều kiện riêng từng nấc:** theo `vat_pham_tien_trinh`. Ví dụ nấc 2: chịu đòn ở võ quán + Thang Dược Dục; nấc 5: cần tâm pháp + Dẫn Khí Đan.
  - **Nấc 19:** thử thách trong mô phỏng (để sau).
- **Biết cách đột phá:** ⚠ thiết kế chưa có kênh. Đề xuất ghi vào Sổ thiên cơ, tab Đạo tu:
  - tự biết điều kiện của nấc kế tiếp ở mức mơ hồ;
  - hỏi thầy, NPC cao nấc quen, hoặc đọc bí tịch → rõ hơn;
  - nghe ngóng, mua tin → biết nơi chốn và vật phẩm hỗ trợ;
  - mô phỏng → thấy trước tỉ lệ.
- **Menu:** Hồ sơ: nút "Đột phá" mờ, có ghi lý do; hộp xác nhận tỉ lệ và chọn đan hỗ trợ. Bỏ nút "Đột phá thử" (chỉ giữ khi `?dev=1`).
- **Xong khi:** bot lên nấc 3 → 6–7 trong 180 ngày bằng chơi thật (đích của S19).

### P6 — Kinh tế: cửa hàng, túi, thú cưỡi (2 ngày)
- **Cơ chế:**
  - giá cố định; hàng bán theo địa tầng: T4 tới nấc 5, T3 tới 8, T2 tới 11, T1 tới 15, hắc thị tới 19;
  - thu mua 50 %, ngoài chuyên môn −10 %;
  - thế lực lớn trả bằng cống hiến, chính quyền trả bằng bạc;
  - túi 10 ô, nhẫn +30 ô; thú cưỡi nhân tốc độ đi đường;
  - nguyên liệu bán ở đâu đã có trong `nguyen_lieu.noi_ban`.
- **Menu:** màn cửa hàng có tab Mua / Bán; Túi có ô.
- **Xong khi:** bot có chỗ tiêu bạc, và đường bạc theo ngày có dốc lên chứ không phẳng.

### P7 — Chế tác: luyện đan, rèn đúc (2 ngày)
- **Cơ chế:**
  - đầu vào: công thức + nguyên liệu (có màu) + cơ sở (cấp lò/đe) + tư chất nghề + thời gian;
  - màu thành phẩm = min(màu nguyên liệu, trần cơ sở, trần nghề), sau đó thử vận may ±1;
  - thất bại thì ra phế phẩm.
- **Dữ liệu:** 81 công thức (17 đan, 64 rèn).
- **Menu:** màn lò/đe tại tiệm rèn, dược các, nơi thuê lò; tab nghề trong Hồ sơ.
- **Xong khi:** tự luyện Tiểu Hồi Huyết Đan, lắp vào ô ngoại vật và dùng được trong trận.

### P8 — Thông tin: nghe ngóng 3 nguồn, bản đồ 4 tầng (2 ngày)
- **Cơ chế:**
  - bản đồ 4 tầng: chưa biết / nghe đồn (dải nguy hiểm rộng, có thể sai) / đã mô phỏng / đã đến (cũ dần);
  - 3 nguồn tin:
    - Khất Hành Bang: rẻ, phủ rộng, thô;
    - tửu quán: chỉ tại chỗ;
    - Thiên Nhĩ Các: đắt, chính xác, có thể bán tin về người chơi;
  - tin có tuổi và độ tin.
- **Menu:** bản đồ xám nhiều tầng + chú thích; Sổ thiên cơ, tab Nơi đã biết; màn người bán tin.
- **Xong khi:** người chơi biết trước vùng nào nguy hiểm, nên số lần bot thua ở vùng yêu thú giảm.

### P9 — Mô phỏng tốn phí + tu luyện (2 ngày)
- **Cơ chế:**
  - giá: bạc (thiết kế mốc 50 → 5 000 bạc theo cấp; cần chốt) + tâm lực;
  - chọn tag/kế hoạch (preset như dò thám, tu luyện, buôn bán);
  - chọn 1 trong 7 hình thức tu luyện: tĩnh toạ, luyện tập, thực chiến, tham ngộ, hấp thụ, thầy chỉ điểm, nhập định. Tu ở nơi hợp nguyên tố thì nhanh hơn;
  - kết quả che mờ 3 mức: đúng / nhiễu / sai.
- **Menu:** ngăn Mô phỏng: chọn kế hoạch và hiện giá trước khi chạy.
- **Xong khi:** mô phỏng là lựa chọn có giá; bot dùng nó khoảng ≥1 lần/tháng (test C03).

### P10 — Nhiệm vụ + cấp bậc thế lực giai đoạn 1 (3 ngày)
- **Cơ chế:**
  - bảng nhiệm vụ tại điểm nhận, loại 1–5 luôn có;
  - nấc địch = ngưỡng vùng + {dễ −1, vừa 0, khó +1, rất khó +2}; thưởng = base × {0,1; 0,2; 0,4; 0,8};
  - 39 nhiệm vụ theo vai trò;
  - thăng cấp 7→6→5→4 theo uy tín + số ngày + người giới thiệu; có lương.
- **Menu:** bảng nhiệm vụ; Sổ thiên cơ, tab Nhiệm vụ; Hồ sơ, tab Thế lực.
- **Xong khi:** bot gia nhập, nhận việc, lên cấp 6 trong 60 ngày.

**Tổng ước tính:** ~20–24 ngày làm. Thứ tự P0 → P2 → P1 → P3 → P4 → P5 là lõi tiến triển (~10 ngày); P6–P10 có thể xen kẽ.

## ĐÃ CHỐT (người dùng, 2026-11-25)
1. **Làm trong `demo/`**, chia module.
2. **Hạ giá** học võ / công pháp ở dải thấp cho hợp thu nhập đầu game (không đổi đường thu nhập).
3. **Chiến đấu theo hệ công pháp**, có ngũ hành tương sinh tương khắc. Không đặt mục tiêu tỉ lệ thắng cứng: sức mạnh tuỳ cảnh giới + công pháp. Nhân vật "xịn" (thân phận cao, thế lực lớn) có nhiều công pháp và công pháp tốt hơn người cùng cảnh giới. → Kẻ địch được sinh bộ kĩ năng theo độ xịn (thân phận / thế lực / loài).
4. **Sổ thiên cơ là "hệ thống"** (thực thể trong truyện), có 3 việc:
   - chạy mô phỏng;
   - ghi lại sự kiện chính;
   - cho biết **sơ lược** cách đột phá: cách làm mơ hồ, thành phẩm đan dược cần có.

   Muốn biết chi tiết (công thức đan, nguyên liệu cụ thể, lấy ở đâu) thì phải **dò la** (nghe ngóng, hỏi, mua tin).
5. Sổ thiên cơ trước mắt có 6 tab: Nhật ký, Tin tức, Việc đã làm, Đạo tu, Nhiệm vụ, Nơi đã biết.
6. **Mô phỏng:** giá tăng theo cảnh giới, **mỗi ngày tối đa 1 lần**.
7. **Duyệt luôn** dữ liệu còn đề xuất: `vat_pham_tien_trinh`, `thu_cuoi`, khung kĩ năng.

## Câu hỏi đã hỏi (giữ để tra)
1. Làm trong `demo/` bằng module (đề xuất), hay dựng `app/` (S03–S05) trước?
2. **P3:** bản đầu dùng 3 nguồn học (Công Pháp Các, thầy, cơ duyên) được chưa? Học phí: dùng tạm `gia_tam` (công pháp dải 1 trắng = 1 500 bạc), trong khi bạc khởi đầu là 60. Cần chọn: hạ giá công pháp dải 1, hay đổi đường cong thu nhập.
3. **P4:** mục tiêu độ dốc thắng/thua ở trên; giới hạn số lần tạm dừng; "địch thấy" là chỉ thấy kĩ năng đã tung (33 §6 gợi ý).
4. **P5:** kênh biết cách đột phá (đề xuất ở P5); có hiện tỉ lệ cho người chơi không, hay chỉ ghi "chắc / khá chắc / mạo hiểm"?
5. **"Sổ thiên cơ"** hiện mới chỉ là tên ngăn trong demo, thiết kế chưa định nghĩa. Có ghi vào thiết kế với các tab: Nhật ký, Tin tức, Việc đã làm, Đạo tu, Nhiệm vụ, Nơi đã biết?
6. **P9:** mô phỏng tốn bạc + tâm lực hay tốn theo tag; giá ở nấc thấp phải đủ rẻ để chạy được ≥1 lần/tháng.
7. **Dữ liệu còn ở trạng thái ĐỀ XUẤT:** `vat_pham_tien_trinh`, `thu_cuoi`, khung kĩ năng (25). Duyệt luôn để đưa vào game, hay đưa vào ở dạng tạm?

## Lệch cần sửa (không cần bàn)
- Demo: thương tích −10/−25 % → −20/−30/−50 %; thêm bậc đại thương.
- `dai()` 5 dải và 7 đại cảnh giới đang dùng song song. Giữ 5 dải cho giá và vật phẩm (`gia_base`, nguyên liệu); hiển thị theo 7 đại cảnh giới.
- `tags_he_thong.json` vẫn ghi "chưa duyệt" dù 28 nói đã duyệt hết 51 tag.
- Tài liệu 25 ghi 50 kĩ năng phổ biến, dữ liệu có 52.
- 74 dùng 7 loại vũ khí khác 7 binh khí của 25 (có chủy thủ, búa; thiếu gậy, ám khí).

## Tiến độ
- 2026-11-25 **P0 xong**: `demo/data_he.js` (tools/he/x01_xuat_data_he.js), tên cảnh giới (`demo/he/canh_gioi.js`).
- 2026-11-25 **P2 xong**: thương tích 3 bậc (`demo/he/thuong.js`). Giá y quán tạm hạ còn 1 / 3 / 8 % base dải.
- 2026-11-25 **P1 xong**: `demo/he/nv.js`.
  - Chỉ số mới: thức hải, tốc độ, hội tâm, chính xác, né tránh, xuyên giáp, hút máu.
  - Thể lực/tâm lực thấp kéo giảm chỉ số.
  - Tư chất 19 điểm, gốc theo xuất thân (thợ rèn: Rèn đúc 40, Hỏa 30), trần = 30 + 4 × nấc.
  - Phần thưởng `tu_chat` của sự kiện đã cộng thật.
  - Hồ sơ có tab Chỉ số và Tư chất.
- 2026-11-25 **P3 bản đầu xong**: `demo/he/ky_nang.js`, `demo/he/hanh_dong.js`, `demo/ui/he_ui.js`.
  - Học: Công Pháp Các / Tàng Kinh Các; võ quán (chỉ phổ biến hạ/trung phẩm); thầy truyền ("Xin chỉ giáo", NPC võ, cần thân thiện, võ bản môn cần tin cẩn); cơ duyên `hoc_than_cong`.
  - Giá đã hạ: base × 0,05 × màu. Ví dụ nấc 1: trắng 50, xanh 75, tím 125 bạc.
  - Vận theo thức hải: chi phí = 40 + 8 × nấc bắt đầu; quá tải thì loãng.
  - Tu luyện tầng qua 3 hành động: "Tu luyện" (tĩnh toạ), "Luyện tập" (võ quán), "Nghe giảng" (thầy chỉ điểm ×1,5). Nơi hợp nguyên tố ×1,5. Lên tầng cộng tư chất.
  - Ngăn Kĩ năng (phím K).
  - Bị động cộng thẳng vào tấn công/phòng ngự; phần chủ động chờ P4.
  - **Lưu ý:** làng T4 nơi khởi đầu không có chỗ học. Phải lên trấn T3 (27 võ quán) hoặc T2/T1 (Công Pháp Các). Gợi ý: Sổ thiên cơ nên chỉ đường (P5).
