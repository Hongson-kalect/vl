# Thời gian theo THÁNG + tâm lực duy nhất (luồng mới bước 0) — 2026-12-02

> **[ĐỀ XUẤT, đang bàn cơ chế — CHƯA chỉnh số, chưa sửa code]** Theo quy tắc dự án: bàn cơ chế trước con số; chỗ mâu thuẫn với thiết kế đã chốt thì dừng hỏi. Ý người dùng (2026-12-02) ở §1; phân tích ở §2–5; câu cần chốt ở §6.

## 1. Ý người dùng
1. Đơn vị thời gian chuyển từ **ngày / giờ** (24 giờ) sang **tháng**, để thiết kế sự kiện lặp theo thời gian (tông môn đại tỉ, bí cảnh mở…) và rút ngắn thời gian trong game.
2. **Bỏ chi phí di chuyển trong nút** (đi giữa các địa điểm con không tốn gì).
3. **Gộp thể lực và tâm lực thành duy nhất "tâm lực".**
4. **Làm hành động trong nút, học công pháp, di chuyển sang nút khác → tiêu hao tâm lực.**
5. **Bấm sang tháng** → dựa vào **tâm lực còn lại** để *lĩnh hội công pháp* hoặc *tăng tu vi*.

## 2. Mô hình đề xuất (vòng một tháng)
```
Đầu tháng: tâm lực = tối đa (thức hải)  [hồi đầy — xem câu 1]
  ├─ trong nút: đi giữa địa điểm = 0; mỗi hành động tốn tâm lực (bảng chi phí: hanh_dong_dia_diem.json `chi`)
  ├─ học công pháp / nghe giảng / luyện võ: tốn tâm lực ngay, tiến độ học tính ngay
  ├─ đi sang nút khác: tốn tâm lực theo đường (km hoặc số cạnh) — không tốn tháng
  └─ hết tâm lực: không làm thêm hành động cần tâm lực; chỉ còn "Sang tháng"
Bấm "Sang tháng":
  1) tâm lực còn lại → đổi sang tiến độ: lĩnh hội công pháp đang học, hoặc tu vi (tự tu) — theo ưu tiên người chơi chọn (câu 4)
  2) tháng +1: sự kiện theo tháng, mô phỏng thế giới 1 bước, NPC 1 bước (cùng luật), hồi thương / hết hiệu ứng "n tháng"
  3) tâm lực hồi theo câu 1
```
Hệ quả hay: **làm hành động = đổi tu vi lấy việc** (chi phí cơ hội) → tự nhiên chống "spam"; **"nghỉ" = Sang tháng sớm** (không cần hành động nghỉ riêng); bỏ được cooldown theo ngày (mỗi tháng làm 1 lần = tự giới hạn bởi tâm lực).

## 3. Tác động lên hệ đã có (đo 2026-12-02)
| Hệ | Hiện tại | Phải đổi |
|---|---|---|
| Qua ngày (`ngayQua`, 32 chỗ / 16 file; `S.gio`, 22 / 7 file; `gio:` của DD_ACT) | 1 bước = 1 ngày, hành động tốn giờ | `ngayQua` → `thangQua`; bỏ `S.gio`; `gio` của hành động → `tam` (tâm lực) |
| Thể lực / tâm lực (`S.tl`, `S.tam`, `mx('the_luc')`/`mx('tam_luc')`: ~50 chỗ / 13 file: demo.js, che_tac, chien, chu_y, dot_pha, hanh_dong, hap_thu, mi_dao, mo_phong, nv, sinh_hoat, truy_sat, start) | hai thanh; luyện võ tốn thể lực, tĩnh toạ tốn tâm lực; hiệu suất theo % thanh; tâm phiền | một thanh `S.tam`; xoá `S.tl`; hiệu suất / tâm phiền viết lại theo tháng |
| Tu luyện / hấp thụ (`dot_pha.js`, `hap_thu.js`, `tu_dai.js`) | buổi 3 giờ, hấp thụ theo giờ, tu dài ngày kéo số ngày | `tu_dai` biến mất (Sang tháng chính là tu dài); `dot_pha` tính tu vi theo tâm lực dư; `hap_thu`: lĩnh hội = tâm lực dư |
| Sự kiện (`cooldown_ngay`, `xac_suat` mỗi ngày, `moi_ngay`, thời hạn "n ngày") | theo ngày | theo tháng (`cooldown_thang`, `moi_thang`); thêm **lịch**: tháng 1–12, mùa, năm; sự kiện định kỳ (đại tỉ mỗi X năm, bí cảnh mở Y tháng) |
| Mô phỏng NPC / thế giới (`mo_phong.js`, `npc_hq.js`, `chon.js`; quỹ 4 / 6 hành động mỗi ngày) | 1 bước = 1 ngày; đo "365 ngày" | 1 bước = 1 tháng, **cùng luật tâm lực với người chơi** (40 §0 "NPC cùng luật"); đo lại tốc độ lên nấc (đổi từ ngày sang tháng) — đồng thời **rẻ hơn ~30 lần** |
| Truy sát, thích khách, treo thưởng ("thoát sau 2 ngày", đuổi mỗi ngày — G5/G6, 37) | tính theo ngày | đổi đơn vị sang tháng hoặc "lượt trong tháng" — cần quyết (câu 6) |
| Cấp bậc thế lực (`ngày tối thiểu` 7/20/45, uy tín), tuổi / thọ, thời hạn nhiệm vụ | ngày | đổi sang tháng (làm tròn) |
| Chiến đấu (25 §2c: thể lực + tâm lực scale chỉ số trong trận) | hai thanh scale | **mâu thuẫn thiết kế — câu 2** |
| Dữ liệu JSON (`hanh_dong.json` mp_*, `giai_doan_1.json`, `data_he.js`, `hanh_dong_dia_diem.json`) | số theo ngày / giờ | rebase (quy đổi) khi chốt câu 3 |
| Thiết kế đã ghi: 59 (giờ đi trong khu 0,2–3 giờ), 65 (hành động "4 giờ"), 25 §2c–2d (thể lực / tâm lực / thức hải) | | sửa tài liệu: 59 bỏ giờ nội khu; 25 gộp |

## 4. Rủi ro / điểm cần cẩn thận
- **Phase 3 chiến đấu** (bước 9–12: Nội lực, Thế, Break…) đã kể thể lực / tâm lực làm "tài nguyên trận". Nếu tâm lực cũng là ngân sách hành động của tháng, vào trận khi đã tiêu hết → yếu (chọn có chủ ý hay phải tách "tâm lực trận" khỏi "tâm lực tháng"? — câu 2).
- **Thức hải** (25 §2d) đang là *một con số* = tối đa tâm lực **và** sức chứa công pháp bị động. Dùng nó làm ngân sách tháng sẽ gắn "sức chứa công pháp" với "số việc làm được mỗi tháng" — có thể muốn tách (câu 1).
- **Cân bằng**: mọi số tu vi / tháng phải làm lại; không thể quy đổi máy móc 30 ngày → 1 tháng vì bỏ chi phí giờ. Cần cơ chế đo (bot / NPC 12 tháng) trước khi chốt số (đang có `x0x_*` + bot).
- **Quy mô sửa**: ~16 file hệ + dữ liệu + bot. Đề xuất làm theo lớp (§5), mỗi lớp kiểm bot không lỗi + commit, **không làm một cú**.

## 5. Kế hoạch làm (sau khi chốt §6), mỗi bước một mục tiêu kiểm được
- **B0.1 Lịch & tháng**: `S.thang` (tháng / năm / mùa), `thangQua()` bọc `ngayQua` (tạm giữ `ngayQua` = 30 lần ngầm để hệ cũ còn chạy), nút "Sang tháng", log lịch. Kiểm: bot 24 tháng không lỗi.
- **B0.2 Tâm lực duy nhất**: gộp `S.tl` vào `S.tam` (đọc / ghi tương thích rồi xoá), thanh một, hiệu suất theo %. Kiểm: bot, không còn tham chiếu `S.tl`.
- **B0.3 Chi phí hành động & di chuyển**: `tam` cho hành động (bảng `hanh_dong_dia_diem.json`), bỏ giờ nội khu, di chuyển tốn tâm lực. Kiểm: bảng chi phí, hết tâm lực chặn đúng.
- **B0.4 Sang tháng → tu vi / lĩnh hội**: thay `tu_dai`, `hap_thu` giờ, `dot_pha` buổi. Kiểm: ước tính tu vi / tháng khớp công thức.
- **B0.5 Sự kiện & mô phỏng theo tháng**: đổi `cooldown`, `moi_ngay`, MP / NHQ 1 bước = 1 tháng, rebase `giai_doan_1` / cấp bậc. Kiểm: NPC 12 / 24 tháng tốc độ lên nấc.
- **B0.6 Truy sát / nhiệm vụ / thọ** đổi đơn vị.
- **B0.7 Tài liệu**: sửa 25, 59, 65; ghi `LO-TRINH`.

## 6. Cần người dùng chốt (cơ chế, chưa số)
1. **Tâm lực mỗi tháng**: (a) **hồi đầy** mỗi tháng (ngân sách tháng, thức hải = tối đa); (b) thanh **giữ lại** qua tháng, chỉ hồi một phần mỗi tháng (+ tâm lực dư đã đổi sang tu vi nên không tồn)?  Gợi ý (a) vì khớp "bấm sang tháng dùng phần còn lại".
2. **Thể lực trong chiến đấu** (25 §2c: scale chỉ số): (a) bỏ hẳn, trận chỉ dùng **Nội lực** / tâm lực trận riêng (Phase 3); (b) giữ `tâm lực` làm scale (tiêu nhiều trước trận thì yếu); (c) trận dùng thanh tạm riêng, không nối với tâm lực tháng.
3. **Một tháng bằng bao nhiêu ngày cũ** để rebase số liệu (cấp bậc 7/20/45 ngày, tuổi, nhiệm vụ…): 30 ngày, hay tính lại hoàn toàn theo tháng (không quy đổi)?
4. **Tâm lực dư → đi đâu**: (a) người chơi **chọn** tỉ lệ giữa lĩnh hội công pháp đang học / tu vi / kĩ năng chú tâm; (b) ưu tiên cố định (công pháp đang học trước, dư thì tu vi); (c) mỗi công pháp / kĩ năng có "tiến độ cần", dư tràn sang cái kế.
5. **Di chuyển giữa nút**: tốn tâm lực theo **km** hay theo **số cạnh / tầng nút**? Đi xa quá ngân sách thì (a) không cho, (b) đi nhiều tháng (mỗi tháng đi một đoạn)?
6. **Việc cần "nhịp ngắn hơn tháng"** (truy sát, thích khách, treo thưởng thoát sau 2 ngày, thương thế "1 giờ / 4 giờ"): (a) đổi hết sang tháng; (b) giữ khái niệm **lượt** trong tháng (sự kiện xảy ra giữa tháng theo lượt tâm lực).
7. **NPC**: cùng luật tâm lực tháng (đề xuất, 40 §0) hay mô phỏng đơn giản hơn (một số hành động / tháng, không tâm lực)?
8. Gọi tên: giữ "tâm lực" (đề xuất) hay đổi tên cho rõ nghĩa ngân sách (vd. "tinh lực")?

## 7. Đã chốt 2026-12-02 (4 câu đầu §6)
1. **Tâm lực hồi đầy mỗi tháng** (ngân sách tháng; tối đa = thức hải). "Nghỉ" = Sang tháng sớm.
2. **Trận dùng Nội lực riêng** (Phase 3 bước 10); bỏ scale chỉ số theo thể lực; tâm lực tháng không ảnh hưởng trận. → sửa 25 §2c khi làm.
3. **Tính lại số theo tháng**, không quy đổi 30 ngày → 1 tháng; đặt số mới rồi đo bằng bot / NPC 12–24 tháng.
4. **Tâm lực dư lúc Sang tháng: người chơi chọn tỉ lệ** giữa lĩnh hội công pháp đang học / kĩ năng chú tâm / tu vi (mặc định gợi ý theo việc đang làm).
Còn chờ: câu 5 (di chuyển tốn tâm lực theo km hay số cạnh; quá ngân sách), 6 (nhịp ngắn hơn tháng: truy sát, thương thế), 7 (NPC cùng luật tâm lực), 8 (tên "tâm lực").

## 8. Đã chốt thêm 2026-12-02 (câu 5–8)
5. **Di chuyển tốn tâm lực theo km**, đi theo **đường cạnh ngắn nhất** (đường dài nhất theo bản đồ nút, không phải đường chim bay). Đi xa vượt tâm lực tháng: **qua thêm tháng**, mỗi tháng thêm coi như tiêu **toàn bộ** tâm lực để đi đường; tháng cuối còn dư bao nhiêu thì giữ.
   Công thức: chi phí C = Σ km × `tamKm`; nếu C ≤ tâm lực còn → trừ; nếu không: phần thiếu R = C − còn; tháng thêm = ⌈R / tâm lực tối đa⌉; tâm lực sau = tháng thêm × tối đa − R. (`tamKm`, tối đa: số TẠM, đo sau.)
6. **Các mục nhịp ngắn đổi sang tháng** (truy sát, thích khách, treo thưởng, thương thế, thời hạn). **Trọng thương càng nặng, trị thương càng tốn tâm lực**; không đủ tâm lực thì **chuyển tháng** (tiếp tục trị).
7. **NPC dùng cùng luật tâm lực tháng**, nhưng tính toán **gọn để không tốn hiệu năng** (đề xuất: mỗi NPC mỗi tháng chỉ một phép tính ngân sách tổng — chọn vài hành động theo tag đến khi hết ngân sách — không lưu thanh tâm lực từng hành động; người ở xa người chơi mô phỏng thô theo cụm).
8. **Tên chỉ số**: người dùng hỏi tên khác. Đề xuất **"Tinh lực"** (tinh thần + sức, hợp tinh–khí–thần của võ hiệp, không gợi "chỉ tinh thần" như "tâm lực"); phương án: "Thần lực", "Tâm sức". **Chưa chốt** — trong code giữ khoá `tam` cho tới khi chốt.

## 9. Quy tắc phát sinh khi sửa logic địa điểm (2026-12-02; chi tiết the_gioi/93)
- **Ký gửi kho đồ**: chỉ ở nơi bản thân nghỉ ngơi được (khách điếm, nhà / khu đệ tử trong tông môn), **miễn phí**, sức chứa tạm vô hạn (255 ô).
- **Khu đệ tử** thay "nơi tu luyện" ở tông môn (nhà: nghỉ = Sang tháng, học và tham ngộ công pháp, ký gửi). Bỏ "tu luyện" và "tu luyện dài ngày" khi làm B0.4 (tu vi tăng theo tâm lực dư). Tông môn là khu kín: không khách điếm, không chợ phường.
- **Đột phá và tin tức**: đột phá ở khu đệ tử / nơi đông người thì những người có mặt biết; ở ngoại vi, hậu sơn mà không có ai thì không ai biết (chú ý theo người có mặt — nối `chu_y.js` khi làm B0.4).
- **Tàng kinh các**: đổi (bằng cống hiến) hoặc mua công pháp.
- **Sự kiện**: tần suất demo mặc định `S.mult` 6 → 1; mỗi (kích hoạt, nút, địa điểm) chỉ tung xác suất **một lần mỗi kì** (kì = ngày, sẽ là tháng); thoát ra vào lại cùng kì không tính lại.

## 10. Cập nhật 2026-12-02 (xem the_gioi/95)
- **Đổi tên hiển thị**: "tu vi" → **nội công** (tích luỹ để đột phá, quyết định QIC / QIR); thanh "nội công" hiện tại → **nội lực** (QI, tài nguyên trận). Đổi nhãn trước, khoá `td` / `noi_cong` giữ.
- **Tâm lực dư lúc Sang tháng chỉ vào nội công và lĩnh hội công pháp** (không vào tư chất, không vào kĩ năng chú tâm — cần xác nhận). Tư chất binh khí tăng nhẹ qua **hành động luyện võ** (theo loại binh khí), thực chiến, tham ngộ, thầy.
- **Spam một việc trong tháng giảm dần** (đếm theo hành động và đối tượng, đặt lại khi sang tháng); hành động lần đầu hiệu quả cao hơn phần dư, lặp vài lần thì thấp hơn.

## 11. Cập nhật 2026-12-02 (câu 4 chốt lại)
**Tâm lực dư lúc Sang tháng chỉ tăng nội công.** Lĩnh hội công pháp là **hành động** tiêu hao tâm lực, lặp được và **giảm dần hiệu quả** trong tháng (the_gioi/95 §4). Thay các ghi chú trước (§7 câu 4, §10) cho phần "chia tỉ lệ".
