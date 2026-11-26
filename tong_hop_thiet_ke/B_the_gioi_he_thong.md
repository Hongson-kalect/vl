# B. Tổng hợp cơ chế từ the_gioi/ (09, 11, 15, 16, 18–21, 24, 28–31, 33, 36–40, 54, 55, 70)

Quy ước: file = số tài liệu trong `the_gioi/`; mục = `§`. Trạng thái: **[CHỐT]** (người dùng chốt/duyệt), **[ĐX]** (đề xuất chưa duyệt, hoặc duyệt hướng nhưng số tham khảo/chờ test), **[MỞ]** (câu hỏi mở). Mọi con số là THAM KHẢO trừ khi ghi "chốt". Chỉ lấy cơ chế, bỏ cốt truyện/tên riêng.
Ưu tiên nguồn mới khi mâu thuẫn: 36–40 (2026-11-20), 70 §11 và 55 (chốt) hơn 09/16/19/30. 16 và 70 ghi "chưa duyệt" ở đầu file, nhưng 70 §11 là phần đã chốt.

---
## 1. THẾ LỰC, THÀNH VIÊN, THĂNG CẤP, NHIỆM VỤ

### 1.1 Thế lực động (băng, tầng C5)
- **Sinh thế lực động C5** — 09:§2, §0 — [CHỐT hướng] — Cần đủ 4: động cơ (nghèo, truy nã, mất chỗ dựa, thù, bị chèn ép) + chỗ đứng ("điểm hở": ít thế lực mạnh, bậc nút ≥3, gần vùng yêu thú, quân phủ yếu) + người theo (≥3 NPC cùng cảnh ngộ, thủ lĩnh tính cách cầm đầu/liều lĩnh) + cái cớ (qua sự kiện/storylet, không ngẫu nhiên thuần). — Số: ≥3 người.
- **Loại C5 và bộ chức vụ** — 09:§3 — [ĐX] — 6 loại (thổ phỉ, thủy tặc, sát thủ lục lâm, lính đánh thuê, lãng nhân/băng đường phố, tàn dư môn phái) dùng lại bộ chức vụ C4 theo lĩnh vực.
- **Giới hạn cứng C5** — 09:§4 — [ĐX, chờ demo] — Chống phình dữ liệu. — Trần/nút 1 (2 nếu điểm hở nặng); /nước 5–8; toàn thế giới 25–40; quy mô sinh 3–8, tối đa 40 (hơn thì nâng C4 hoặc bị diệt); nấc thủ lĩnh ≤ nấc trần khu.
- **Quan hệ C5: 3 hằng số + luật mặc định** — 09:§5 — [ĐX] — Thù nhẹ với quan phủ (−1→−3 theo số vụ cướp), thù −2 với thương mại/tiêu cục kề (nảy treo thưởng), hợp 0→+1 với hắc đạo cùng nước; còn lại theo `quan_he.json`. Quan hệ lưu có hạn K.
- **Vòng đời C5** — 09:§6 — [CHỐT thăng cấp; số ĐX] — Sinh → tồn tại → lớn lên (xin nâng C4) / bị diệt / tan rã / quy phục (thành chi nhánh). — Tuổi thọ 1–5 năm game.
- **Phản ứng thế giới với C5** — 09:§7 — [ĐX] — Quan phủ treo thưởng/dẹp, thương hội tăng giá hộ tống, chính đạo nhận nhiệm vụ diệt phỉ, hắc đạo chiêu mộ hoặc diệt, người chơi diệt/chiêu hàng/gia nhập.
- **Người chơi lập băng** — 09:§0.4, 37:§2 — [CHỐT] — Tìm ≥1 người rủ và được đồng ý; NPC khác tự gia nhập theo vị trí, tính cách với thủ lĩnh, danh tiếng + cảnh giới top 10. Sinh NPC thân phận theo chức vụ loại thế lực (cấp thấp trước).
  - Công thức sức hút [CHỐT 2026-11-20]: S = a·cảnh_giới_top10 + b·danh_tiếng_top10 (a=b=0,5); trần NPC/lao động = nền_loại × S, kẹp theo cấp; P(gia nhập) = gần_vị_trí × hợp_tính_cách × S, loại nếu cừu hận mạnh. Băng nhỏ là "sân tập quản lý" làm trước (21 §9.2).
- **Soán ngôi thế lực có sẵn** — 09:§0.4, 19:§5 — [CHỐT có; quy trình MỞ] — Giai đoạn 3; hậu quả chưa chi tiết. Thành viên băng theo người chơi nếu có hảo cảm, không thì rời.

### 1.2 Thành viên, cấp bậc, thăng cấp (giai đoạn 1 ĐÃ DUYỆT)
- **Ba trục: cấp × vai trò × lĩnh vực** — 19:§2 — [CHỐT] — Cấp (1–7) = quyền hạn; vai trò (13) = loại việc; lĩnh vực (32 bộ, 259 tên chức vụ) chỉ là lời văn. Bộ động từ chung ~12 có tham số theo vai trò, KHÔNG viết hành động riêng cho từng role.
- **Bộ động từ mở theo cấp** — 19:§3 — [ĐX; GĐ1 duyệt] — 7 nhận việc vặt/lương/nghe tin; 6 nhận nhiệm vụ, học công pháp thế lực; 5 dẫn nhóm nhỏ, tuyển 6–7; 4 phân công, ngân sách, bổ nhiệm 5–6; 3 biểu quyết, xử phạt, ngoại giao, bảo lãnh; 2 điều binh, thay quyền, quyết thôn tính; 1 chiến lược (chọn phe, tuyên chiến, kế vị). Mỗi cấp kế thừa động từ cấp dưới.
- **Lộ trình 3 giai đoạn** — 19:§5 — [CHỐT GĐ1; GĐ2-3 chưa duyệt] — GĐ1: gia nhập leo thang + cấp 7→4 + nhận nhiệm vụ + lương + xin thăng. GĐ2: quản lý cấp 4, thẻ quyết định. GĐ3: cấp 3→1, ngoại giao, chọn phe, soán ngôi, lập băng, kế vị.
- **Nấc tối thiểu giữ cấp** — 20:§2 — [CHỐT, số tham khảo] — Theo tầng thế lực. — C4: cấp7=1, 6=2, 5=4, 4=6; C3: 2/3/5/8; C2: 3/4/6/9; C1: 4/5/7/10; C0: 3/4/6/9.
- **Thăng cấp bằng uy tín** — 20:§2 — [CHỐT, tham khảo] — 7→6: 30 uy tín, 15 ngày, đủ nấc; 6→5: 140, 45 ngày, + người giới thiệu cấp ≥4; 5→4: 380, 100 ngày, + 1 nhiệm vụ khó + người giới thiệu cấp ≥3.
- **Lương tháng** — 20:§2 — [CHỐT, tham khảo] — 2 × hệ số tầng (C4×1, C3×2, C2×4, C1×8, C0×6) × hệ số cấp (7×1, 6×2, 5×4, 4×8).
- **Rủi ro nhiệm vụ thành viên** — 20:§2 — [CHỐT, tham khảo] — P(thất bại) = 0,12 + 0,13 × (độ khó nấc − nấc người chơi + nấc tối thiểu cấp), kẹp 0,05–0,9; thất bại mất nửa điểm + bị thương 5 ngày (cũ, nay theo 36 §3); chết 4% nếu chênh ≥3.
- **39 nhiệm vụ theo vai trò (13 vai × 3 mức)** — 20:§3 — [CHỐT] — Dễ 3 ngày / vừa 7 / khó 15. Ví dụ chiến đấu: tuần tra / hộ tống / dẹp phỉ.
- **Kết quả mô phỏng thăng cấp** — 20:§4 — [KẾT QUẢ] — Lên cấp 4 mất 218–681 ngày (tiêu chí D08 60–120 ngày không đạt); nghẽn vì ngưỡng nấc, không phải uy tín; C2+ thường không kịp trong n=540. Hướng chỉnh: hạ nấc tối thiểu cấp 5/4, tăng điểm nhiệm vụ khó, hoặc coi cấp 4 thế lực lớn là mục tiêu dài hạn. [MỞ chờ tốc độ lên nấc thật]
- **Kiểu thăng cấp theo tổ chức** — 21:§9.1 — [CHỐT] — Tổ chức chiến đấu: thách đấu + điểm thành tích/cống hiến. Tổ chức không chiến đấu: chỉ lên khi có vị trí trống. Cờ `kieu_thang_cap` ở thế lực.
- **Kế vị khi chức trống** — 37:§3.1 — [CHỐT] — Ưu tiên (1) người chức vụ gần nhất (cấp kề, cùng nhánh); (2) NPC tự do điểm cao nhất, điểm = cống hiến × cảnh giới.
- **Thách đấu thăng chức** — 37:§3.2 — [CHỐT] — Chỉ tổ chức chiến đấu; cooldown 7 ngày/vị trí; thắng thì phế truất + cừu hận với người đó và cấp dưới; người chơi bổ nhiệm bất kì ai chưa chức cùng thế lực, hoặc NPC tự vào theo 3.1; người chơi chặn được NPC vào dưới quyền. NPC cũng thách đấu cùng luật (một lựa chọn trong bộ chọn hành động).
- **Chức vụ đặc thù + quyền hạn tuỳ chọn** — 38:§4, 39:§6 — [CHỐT chức vụ; quyền hạn ĐX] — Trường `chuc_vu_dac_thu` cho 22 thế lực lớn (C0 8, C1 12, Thiền Sơn Tự), 167 NPC thêm (cấp 3–4). `quyen_han`: chap_phap, dieu_dong, quan_ly_khu, quan_ly_kinh_te, tin_tuc, giao_hoc (11/22 chức vụ có). Kế vị như chức thường.

### 1.3 Quản lý thế lực (GĐ2–3, bàn cơ chế)
- **Cây đơn vị, quản lý đơn vị mình đứng đầu** — 21:§1 — [ĐX] — Thế lực → phân đà → bộ phận → nhóm. Cấp 5 thay quyền = nhóm nhỏ; cấp 4 = 1 bộ phận/chi đà; cấp 3 = phân đà; cấp 2–1 = cả thế lực.
- **Tài nguyên rút gọn** — 21:§9.3 — [CHỐT] — Nhân lực = MỘT con số (không xuất hiện bản đồ); vật tư theo loại tổ chức (băng cướp, tiêu cục, dược hiệu… mỗi loại bảng riêng). Ngân quỹ/thông tin/uy tín/truyền thụ không còn là tài nguyên phân bổ độc lập (xem lại khi thử).
- **Phân bổ hai chiều** — 21:§3 — [ĐX; MỞ "xin cấp tài nguyên từ cha" có thuộc GĐ2 không] — Chia xuống, xin cấp lên; chi cố định (lương, nuôi quân), thiếu thì cấp dưới bất mãn/bỏ đi/đổi phe.
- **Nhân sự: bổ nhiệm/điều chuyển** — 21:§4, §9.5 — [CHỐT bổ nhiệm = gán người vào vị trí] — Bổ nhiệm chức thấp hơn trong đơn vị mình; điều chuyển ngoài cây cần đồng ý đơn vị kia; NPC có tính cách/trung thành: điều chuyển trái ý giảm hảo cảm, có thể từ chối/rời; không bổ nhiệm người thế lực khác. [MỞ] mức ép cấp dưới trái ý và hậu quả.
- **Cấp trên được làm việc cấp dưới nhưng không bắt buộc** — 21:§9.5 — [CHỐT] — Bổ khoái đăng truy nã được, huyện lệnh cũng tự đăng được; việc cấp dưới vẫn chạy theo xác suất nếu người chơi không chen vào. [MỞ] chen vào có tốn hảo cảm/thời gian không.
- **Chức năng thêm theo công việc** — 21:§9.4 — [CHỐT] — Bổ đầu, quan huyện thêm nhiệm vụ treo thưởng thường kỳ (dựa bộ động từ chung).
- **KHÔNG có ủy quyền** — 21:§6 — [CHỐT, đã đảo ý] — Người chơi tự xử thẻ mỗi kỳ; thẻ không xử lý thì mặc định "giữ nguyên"; phó chỉ đề xuất/cảnh báo. [MỞ] hậu quả bỏ qua thẻ (chậm trễ, bất mãn?).
- **Thẻ quyết định mỗi kỳ** — 19:§4, 21:§5 — [ĐX] — 4 nhóm: phân bổ, nhân sự, chỉ đạo, đối ngoại (từ cấp 3); 4–5 chỉ số tổng hợp (nhân lực, ngân quỹ, uy tín, an ninh, thù hận). Cấp ≥3 mất tự do đi lại, gánh thù hận thế lực, bắt buộc chọn phe từ P2. [MỞ] tuần/tháng; số thẻ; từ cấp nào chọn phe; có lên cấp 1 thế lực có sẵn không.
- **Bành trướng thế lực (vòng lặp mỗi ~7 ngày)** — 36:§5.2 — [ĐX] — Lao động → tài nguyên → dư → giữ thêm khu (tối thiểu lao động/khu, trần theo cấp); chọn mục tiêu theo hướng phát triển + lợi ích chồng lấn; đánh bại: quy thuận / sáp nhập (thành phân đà) / diệt; ngang nhau: vùng chiến kéo dài. Bản đầu chỉ 3 trạng thái quan hệ (bình thường, thù địch, phụ thuộc/phân đà). Phân đà mới = thực thể `TL-xxx`.
- **Quy thuận/sáp nhập/phân đà, không cống nạp** — 36:§5.1 — [CHỐT] — Phạm vi mở rộng theo số lao động, trần theo cấp, có hướng phát triển. Không có cống nạp.
- **Vùng chiến / đại chiến** — 36:§5.1, §5.3 — [CHỐT hướng] — Bị tấn công sinh bản đồ vùng chiến ở nơi bị đánh, hoặc lập đại chiến trực tiếp; tăng tốc thời gian khi người chơi vắng.
- **Vai trò của trấn T3** — 18:§3–4 — [ĐX] — Chợ vùng, cổng gia nhập (chi đà), trạm tin, sân chơi nấc 6–11, chốt đại kiếp, mỏ cơ duyên nhẹ. 41 trấn có tên toàn thế giới (Đại Dực 12). Khoảng trống: không trấn độc lập sau đại kiếp → thêm 2–3 "trấn kháng cự" + 1–2 "trấn tay sai"/nước lớn; quota loại chủ khu (chợ/thương 3, võ 3, giang hồ 2, thợ 1, y/dược 1, quan ải 1, điểm nhấn 1–2); nước nhỏ ≥5–6 trấn; dãn cửa sổ thôn tính 90 ngày. [MỞ] cả 4 (phần thôn ẩn của 18 là bản cũ, đã bỏ).

### 1.4 Hệ thống nhiệm vụ thường xuyên (40)
- **Khung chung** — 40:§0 — [ĐX] — Hai loại thực thể: thật (có nhân quả) vs nhiệm vụ (tạo khi nhận, xoá khi xong, không nhân quả/cừu hận). Bảng nhiệm vụ mỗi thế lực ở điểm nhận nhiệm vụ; loại 1–5 mọi thế lực, loại 6 theo vai trò. Trạng thái: treo → nhận → làm → xong/thất bại/hết hạn (hết hạn đã nhận = thất bại, mất ít hảo cảm). NPC làm nhiệm vụ như một lựa chọn bộ chọn hành động. Trần treo theo tầng, làm mới mỗi ngày.
- **Độ khó và thưởng** — 40:§0 — [CHỐT độ khó; thưởng ĐX] — nấc địch = ngưỡng_vùng + {dễ −1, vừa 0, khó +1, rất khó +2}, kẹp 1–18. Thưởng = BASE[dải] × {0,1; 0,2; 0,4; 0,8} + cống hiến + chút hảo cảm.
- **L1 Thanh trừng yêu thú** — 40:§1 — [CHỐT] — Nhận thì vùng yêu thú xuất hiện gần khu treo; dọn hết đàn; thú nhiệm vụ vẫn rớt vật liệu như thật.
- **L2 Bắt/giết kẻ địch** — 40:§2 — [CHỐT] — Chỉ biết vị trí cấp địa danh (làng/trấn/thành) lúc nhận; mục tiêu NPC thật, có thể đã đi nơi khác; chọn bắt (thưởng cao) hoặc giết (thưởng thấp, gây cừu hận); mục tiêu chết/bị bắt trước thì hết hạn; không giới hạn cảnh giới ("như cơ duyên"); nhận là mục tiêu tăng LỚN thù hận với người nhận, đồng đội có hảo cảm với mục tiêu tăng nhẹ.
- **L3 Cứu đồng đội** — 40:§3 — [CHỐT 2 kiểu] — A: NPC thật nhờ cứu đồng đội thật (có thể ẩn danh; người chơi đăng được khi đủ danh tiếng + hảo cảm, ký quỹ = thưởng; hết hạn thì mô phỏng quyết số phận). B: hệ thống tạo dòng nhiệm vụ, mọi thực thể là thực thể nhiệm vụ.
- **L4 Kiếm nguyên liệu** — 40:§4 — [CHỐT] — Nhận trước, gom sau, nộp tại điểm nhận; UI bấm vật phẩm xem số đang có; thưởng ≈ giá thị trường ×1,2.
- **L5 Cùng thảo phạt** — 40:§5 — [CHỐT] — Người ra (NPC hoặc người chơi) rủ đi thảo phạt; lập đội đôi + sinh khu vực; có bảo vật thì chia đôi hoặc cướp (cướp: bên kia ứng chiến hoặc đưa thưởng; cả hai chiến thì vào trận). Quyết định NPC theo tính cách, hảo cảm, chênh lệch sức. Bảo vật từ bảng rớt chung + bảng riêng. Là loại duy nhất có phản bội.
- **L6 Nhiệm vụ theo vai trò thế lực** — 40:§6 — [CHỐT hướng; chi tiết ĐX] — Bản đầu 4: chap_phap = đi tuần; van_chuyen = vận tiêu (có thể bị phục kích); che_tac = đặt hàng chế tác; tinh_bao = thám/giao tin. Vai khác để sau. Thêm: `nhiem_vu_dac_thu` (theo thế lực), `nhiem_vu_chuc_vu` (người chơi giữ chức vụ thì có thêm).
- **Treo thưởng bắt người** nối 37 — 40:§7 — là trường hợp của L2.

---
## 2. TAG VÀ TÍNH CÁCH

- **Hiện trạng tag** — 28:§1–4 — [HIỆN CÓ] — 5 hệ trong game MVP: thân phận (13), tính cách (21), mục tiêu (5), đường đi (4), thuộc tính NPC; dữ liệu thế giới còn tag thế lực/nước/địa điểm/kĩ năng chưa nối game.
- **Thân phận không bắt buộc có số** — 28:§7.2 — [CHỐT] — Số hiện có (giá, vay, chú ý) là lợi thế nghề của người chơi; thân phận chủ yếu để hợp/khắc, nguồn học kĩ năng, truy cập. Chỉ thêm số khi có cơ chế dùng. [MỞ] thân phận nào cần số (ví dụ tốc độ học kĩ năng theo thân phận ưu tiên).
- **Duyệt 51 tag đề xuất** — 28:§5, §7.1 — [CHỐT] — Thân phận +13 (quan_nhan, tang_nhan, dao_si, ma_dao, sat_thu, doc_su, tho_san, thuyen_nhan, hai_tac, nho_si, hoang_toc, lang_nhan, co_quan_su), tính cách +9, mục tiêu +5 (tra_thu, san_cong_phap, an_dat, sinh_ton, dai_nghia), trạng thái động +8, thế lực +7, nước +4, địa điểm +5.
- **Tag trạng thái động chỉ trên NPC, hết thì xoá** — 28:§7.4 — [CHỐT] — dang_giao_chien, bi_truy_na, mang_cuu_han, giu_than_cong, dang_ti_nan, da_xuat_mon, da_ha_hang, ke_vi_cho (+ `bi_bat`, `bi_thuong`, `an_than` ở 36/38/39). Trạng thái thế lực suy ra từ NPC, không lưu. `dang_giao_chien` là thứ DUY NHẤT người chơi thấy trước một vụ đồ.
- **Tag thế lực/nước/địa điểm** — 28:§5 — [CHỐT duyệt] — `kieu_thang_cap`, `thai_do_dai_cuc` (phe + động cơ), `xu_huong_gay_chien`, `do_cua_ngoai`, `muc_bao_thu` (0–5), `ban_cong_khai`, `giu_than_cong_the_luc`; nước: `thai_do_dai_kiep`, `doi_the`, `ap_luc_dai_kiep`, `chinh_sach_dan`; địa điểm: `trang_thai_khu` (bình thường/bị nhắm/giao tranh/đổi chủ/thành ổ/bị diệt), `co_nguoi_ban_tin`, `chien_truong`, `co_di_tich_vo_chu`, `can_quyen_han`.
- **Phân phe đại cục cho cả 99 thế lực** — 28:§7.3 — [CHỐT] — Phe theo thế lực (17a), không theo NPC; NPC thế lực chia rẽ chọn phe theo tag/tính cách. [MỞ] công thức chọn (đề xuất trung_thanh, hai_long, cuong_tin, vi_tha, tan_bao + cấp bậc).
- **Tách tag và tính cách; không luôn hiển thị** — 28:§7.5, §8; 29:§5.1 — [CHỐT] — Lý do: nếu luôn hiện, NPC/bot bắt nạt, lợi dụng nhau. Hiện theo mức hiểu biết `lv`, dò hỏi, quan sát. Vòng đời: thân phận đổi được; tính cách bền; mục tiêu đổi theo hoàn cảnh; trạng thái tạm.
- **21 → 28 tính cách** — 29:§4 — [CHỐT] — Thêm tan_bao, dung_cam, trung_thanh, cuong_tin, tham_vo, bao_thu, nhan_nai; gộp hai_long vào co_hoi (dễ đổi phe khi thế đổi), vi_tha vào trong_nghia/nhan_tu.
- **Hệ số tính cách 1,0 chủ đạo / 0,45 phụ** — 29:§1 — [HIỆN CÓ] — 1–3 tính cách mỗi NPC (cấp 1–5: 2–3).
- **Bảng xu hướng hành động +/++/−/−−** — 29:§6 — [CHỐT làm nền; số MỞ] — 10 hành động tự hành: ra tay đồ, tha người chạy, ở lại bảo vệ, bỏ chạy, đổi phe, tranh đoạt công pháp, truy cứu bản môn, báo/bán tin, soán ngôi, giúp người nạn.
- **Cặp hợp/khắc mới** — 29:§7 — [CHỐT] — 17 cặp bổ sung (ví dụ dung_cam–nhat_gan −, tan_bao–nhan_tu −).
- **Bộ sinh tính cách** — 29:§8 — [CHỐT] — Theo thân phận (26 bảng) + cộng theo phe đại cục + `muc_bao_thu ≥4` thì dễ có bao_thu; chọn chủ đạo = trọng số cao nhất.
- **Độ quen: biết tính cách nhau** — 29:§5.1, 5.7 — [CHỐT cơ chế; công thức MỞ] — Chỉ biết khi đủ quen (cùng thế lực, hảo cảm, từng giao tranh, tin đồn), chưa quen thì đoán (có thể sai). **Bỏ trò giả vờ** (tính cách trong dữ liệu là thật). **Người chơi công bằng NPC**: không thấy tính cách/cảnh giới thật nhờ "hệ thống"; thấy cảnh giới thể hiện (thu liễm/bình thường/phát lực), trừ người tinh_mat. Lợi thế hệ thống chỉ là mô phỏng.
- **Tính cách bền; biến cố đi qua trạng thái động** — 29:§5.5 — [CHỐT].

---
## 3. MÔ PHỎNG VÀ NPC TỰ HÀNH

- **Hướng "đồ" + NPC tự hành thay kịch bản cứng** — 24:§0 — [CHỐT] — Cốt truyện không viết cứng; tag + áp lực + NPC tự hành; bản 5 hồi chỉ là khung nhịp.
- **Nhịp tick** — 33:§1 — [CHỐT] — NPC tự do 1 hành động/ngày; NPC thân phận 2/ngày; người chơi theo 24 giờ. Giữ "số hành động/ngày" và "đơn vị thời gian" là tham số.
- **Bộ chọn hành động** — 33:§2 — [CHỐT danh sách; công thức ĐX] — Danh sách = cơ bản + trong khu vực + thế lực + quản lý. Điểm = nền_tính_cách × (1 + áp_lực_tag) × bối_cảnh + nhiễu. Áp lực tag tăng dần (tốc độ ∝ nền), được chọn thì giảm còn ~40%, có trần; bối cảnh (bị đồ, bị truy, HP thấp) át áp lực; hành động nhiều tag chia theo liên quan; hành động thứ 2/ngày tính lại. Người chơi tự hành dùng cùng bộ. Test: 100 NPC × 365 ngày.
- **Mô phỏng hiện nay (MVP)** — 31:§1 — [HIỆN CÓ] — Chụp thế giới, chạy kế hoạch N ngày trên bản nhân bản có nhiễu theo khí vận, báo cáo che mờ (đúng/nhiễu/sai); chi phí bạc, đạo tâm, tâm lực; chạy quá sức thì thiên đạo chú ý; lệch dần sau những ngày đầu; bot cũng dùng test 100 ván.
- **Mô phỏng theo kho tag** — 31:§2–3 — [CHỐT hướng] — Thay kế hoạch cứng bằng chọn tag từ kho (rò la, tìm bảo vật, nghe ngóng, kết giao, thăm dò thị trường, tu luyện, thực chiến, tìm thầy, hái thuốc/săn thú, làm thuê, buôn bán, tuần tra, điều tra, giữ khu, trốn tránh…); kế hoạch cũ = preset; kho mở rộng theo thế lực/vai trò người chơi. Một bot dùng chung cho NPC tự hành và mô phỏng người chơi. [MỞ] tối đa mấy tag/trọng số; xử tag đối nghịch; độ tin cậy kết quả; chi phí; NPC có dùng mô phỏng không.
- **Mô phỏng không kích hoạt sự kiện mới; dừng ở lựa chọn** — 55:§3 — [CHỐT] — Tua nhanh bước không cần quyết định (đi, chờ, thu thập, nộp, nói chuyện, trận tính nhanh), dừng hỏi ở mọi lựa chọn; không tự chọn thay; dừng cả khi máu thấp, phục kích, bị thương nặng. Bỏ "bước trọng yếu"/"chọn an toàn mặc định". Có thể thêm chế độ tuỳ chọn "hệ thống chọn an toàn" sau.
- **Vòng đời NPC** — 33:§3 — [CHỐT] — Có tuổi + thọ nguyên theo cảnh giới; cha/mẹ–con cách ≥20 tuổi (chưa có cơ chế sinh con); NPC chết → NPC mới sinh cùng quốc gia, tuổi 18; NPC thân phận chết thì NPC tự do (cấp kề, cảnh giới + tính cách hợp) được gán thân phận, chuỗi trống kéo xuống, cuối chuỗi sinh người mới. **Loại trẻ em khỏi game** (rủi ro chính sách; dọn tài sản chân dung; không có NPC <18).
- **Thang thời gian ván** — 33:§4 — [MỞ] — Tuỳ tốc độ tăng cảnh giới và độ khó; làm khi test. 70:§11.6: dự kiến tăng thời gian tiêu hao hành động; giãn cách gác sau.
- **Thứ tự ra đòn** — 33:§6b — [CHỐT] — Người phát động luôn đánh 1 đòn thường trước; công pháp/pháp bảo tấn công chỉ kích hoạt sau cooldown đánh thường đầu; phòng thủ/hồi không bị ràng buộc.
- **Chọn kĩ năng trong trận** — 33:§6 — [CHỐT] — Người chơi chọn trước trận, trong trận đổi khi tạm dừng; tự động 2 kiểu: bình thường (dùng toàn bộ tốt nhất) / thu liễm (ước lượng địch, không toàn lực nếu không sinh tử/thù lớn); đánh giá sai thì xét quan hệ rồi đổi; chỉ biết kĩ năng địch sau khi địch tung ≥3 lần (bị động: đánh địch ≥3 lần; số 3 là tham số).
- **Thứ tự vào trận** — 33:§5 — [CHỐT] — Ngẫu nhiên theo seed; tối đa 4 vị trí mỗi bên (tham số).
- **Thuật toán đồ: Pha 1 giữ thành** — 24:§3 — [CHỐT khung; số MỞ] — Bên giữ xếp hàng đợi; người đánh ngã thì sau n giây người khác vào thế; lặp đến hết người chịu đánh hoặc bên đồ rút.
- **Thuật toán đồ: Pha 2 bỏ chạy/truy sát** — 24:§3 — [CHỐT khung; số MỞ] — Sống sót phụ thuộc: tỉ lệ dừng lại ngáng chân, số người chạy, tốc độ, vận may, tính cách, so với số người/sức/tốc độ đuổi; bên đồ gây sát thương x trên y% người chạy theo máu/giáp từng người. Sống sót → `dang_ti_nan`, có thể sinh băng C5. [MỞ] n giây, x, y, trọng số; cách người chơi chen vào trận tổng hợp.
- **NPC có tên đánh trận thật; nhân lực vô danh tính gộp** — 24:§3, §4 — [CHỐT].

---
## 4. THÔNG TIN, LAN TRUYỀN, BẢN ĐỒ XÁM

- **Bản đồ xám theo trạng thái biết** — 11:§4 — [ĐX; người dùng chốt hướng] — Chưa biết (xám, không nhãn) / nghe đồn (khoảng rộng, có thể sai) / đã mô phỏng (dải hẹp, trả Bạc) / đã đến (chính xác theo thời điểm, cũ dần).
- **Nguồn tin** — 11:§4 — [ĐX] — Khất Hành Bang (rộng, rẻ, thô), tửu quán/dịch trạm (theo nút, trễ thấp), Thiên Nhĩ Các (đắt, chính xác, có thể bán tin người chơi), NPC quen. Mỗi nguồn có độ tin cậy và độ trễ.
- **Không có bảng "nấc bị truy sát" cố định** — 11:§0 — [CHỐT] — Ngưỡng thuộc hệ thù hận (6 cấp điểm 1–2.001+) và lan truyền tự kích phát; nấc chỉ làm độ mạnh lực lượng phản ứng.
- **Lan truyền thù hận** — 11:§5 — [ĐX, số cần test] — lan(NPC) = điểm × w_chức_vụ × w_vai_trò × w_quan_hệ × 0,6^bước_bản_đồ × độ_tin_nguồn. w_chức_vụ cấp 1..7 = 1,0/0,9/0,7/0,5/0,3/0,15/0,05; w_vai_trò: tinh_bao 1,3, chap_phap 1,2, ngoai_giao/chi_huy/chinh_tri 1,1, chien_dau 1,0, tai_chinh/giao_hoc/van_chuyen/nghi_le 0,9, hau_can 0,8, y_duoc/che_tac 0,7; w_quan_hệ: cha–con 1,0, đồng minh 0,7, cùng khối 0,5, kẻ thù của kẻ thù 0,4, trung lập 0,1, đối địch −0,3. Giới hạn: ≤4 bước (0,6⁴≈0,13); phải có người kể/chứng kiến; <1 điểm bỏ. Hạ lính nhiều người điểm thấp, hạ cán bộ điểm lớn lan nhanh, hạ thủ lĩnh nhảy thẳng cấp thù cao. Về sau không giới hạn theo khu vực (40:§10).
- **Độ nguy hiểm theo nút** — 11:§2 — [DỮ LIỆU THAM KHẢO] — Mỗi nút có "chết nhanh dưới / an toàn tương đối từ" theo lính/cán bộ/thủ lĩnh chủ nút + thú vùng. Cảnh báo: nút thiếu thế lực chủ/thú hiện "an toàn nấc 0" = thiếu dữ liệu. Nguy hiểm môi trường luôn có; nguy hiểm con người chỉ khi có thù hận/quyền hạn. Thang nấc thủ lĩnh (trung vị): C0 16, C1 18, C2 16, C3 13, C4 6. 21 vùng yêu thú; bậc thú → nấc (1=2–4, 2=5–7, 3=8–11, 4=12–15, 5=16–18, 6=19). [MỞ] hai nguồn nấc (khung chức vụ vs bảng truy sát) cần chọn chuẩn khi test.
- **Quyền hạn vào nút** — 11:§3 — [ĐX] — Cách vào: lệnh bài, thư giới thiệu, thân phận, hối lộ, vũ lực. Đánh canh cửa gây thù cấp 3–4 lan mạnh; cấm địa môi trường (Khuyết Môn, Vân Tiêu…) không có thù hận. Tag `can_quyen_han`.
- **Thử nghiệm cần làm** — 11:§6 — [MỞ] — Mô phỏng nấc 1→19 (tìm khoảng trống nguy hiểm vừa), vòng chơi thu nhỏ, chỉnh 0,6/bước.
- **Thông tin về đại kiếp** — 15:§4 — [ĐX] — Tin đại kiếp chỉ qua người bán tin, ẩn thế; khu bị nhắm hiện nhãn "thiếu hụt" khi có bản đồ.
- **Tag ẩn `ky_uc:<mã>` và cực tính dấu ấn** — 55:§4–5 — [CHỐT tag ẩn; cực tính ĐX] — Hoàn tất hoặc bỏ sự kiện: gắn tag ẩn lên người chơi; NPC/thế lực liên quan (cùng thế lực/gia tộc/khu) nhận ra ("ân nhân"/"kẻ phản bội"). 117 dấu ấn hạng nặng gán cực tính: 67 `tan_nhan`, 15 `nhan_hau`, 35 `phuc_tap` (710 mã dấu ấn). Danh tiếng theo thế lực/khu = nhan_hau − tan_nhan, vượt ngưỡng → "anh hùng"/"tội đồ". [MỞ] ngưỡng, phản ứng NPC, lan sang thế lực khác; cần duyệt đạo đức từng nhóm.

---
## 5. ĐỒ SÁT, TRUY NÃ, TÙ, ẨN THÂN

- **Hành động "đồ" làng/trấn/thành** — 24:§1–2 — [CHỐT] — Cần năng lực (vượt trần cục bộ chủ khu + người bảo vệ), động cơ (tag), cơ hội (gần, không bên mạnh hơn bảo vệ, đủ thông tin); giá: thù hận lan, phản ứng phe đối nghịch, danh tiếng. T1 chỉ là chiến dịch lớn. Thế lực lẫn NPC mạnh đơn độc đều đồ được.
- **Không bảo vệ tuyệt đối (nơi sinh, ẩn thế, cơ duyên)** — 24:§1.3, 1.5 — [CHỐT] — Khu bảo vệ ở 16 chỉ là mốc tham khảo.
- **Cao nhân đứng ra cản là hợp lệ** — 24:§1.6 — [CHỐT] — Kết quả nổi lên, tự quyết theo tag, không kịch bản.
- **Kết quả vụ đồ** — 24:§2.3 — [CHỐT] — Bị diệt / đổi chủ / thành ổ thế lực lớn; người sống sót tản đi, có thể sinh băng C5; cơ duyên/ẩn thế mất, dời hoặc ra tay; phe đối nghịch kéo tới; người bán tin bị diệt khẩu thì nhãn xám quay lại.
- **Phản ứng người trong khu** — 24:§2.4 — [CHỐT khung] — Bảo vệ / bỏ chạy / trốn / hàng theo tag/tính cách/chức vụ (dung_cam, trung_thanh ở lại; nhat_gan, sinh_ton chạy; vi_tha che chở).
- **Người chơi trong vụ đồ** — 24:§1.2, 1.7, 2.4b — [CHỐT] — Được đồ (hậu quả: thù lan, truy nã, phe đối nghịch săn); khi là bên đồ chọn **đánh hoặc tha** người chạy, chọn đánh vẫn có tỉ lệ chạy thoát. Cũng có thể báo trước/bảo vệ/dẫn người chạy/chạy một mình. [MỞ] người chơi đồ thì quan hệ với thế lực mình đang thuộc thế nào.
- **Không nhìn trước vụ đồ** — 24:§5.3 — [CHỐT] — Chỉ biết trạng thái chiến đấu hiện tại (`dang_giao_chien`); game tự chạy, người chơi có thể mô phỏng.
- **Chế độ thường vs cốt truyện** — 24:§3 — [CHỐT] — Cùng một cỗ máy, đổi mức áp lực; thường: tà phái vẫn đồ nhưng hiếm, có giá.
- **NPC bất khả kháng / người bán ngoài nhân quả** — 24:§4, 30:§D7, 36:§2.1 — [CHỐT] — Chủ tiệm/quán, y quán, tiệm rèn, người giao nhiệm vụ/bán sách trong tông: không chiến đấu, không giết được, không phe; khu sụp đổ thì biến mất (không tị nạn, không sinh băng); ngoại hình giống nhau ở mọi làng. Hành động duy nhất: dò tin phổ thông, mua, bán, giao nhiệm vụ. Cờ `bat_kha_khang`. [MỞ] cách hồi phục dịch vụ khi khu đổi chủ.
- **Truy nã/treo thưởng** — 37:§1 — [CHỐT] — Cừu hận với chính quyền khu đủ cao → khu ra nhiệm vụ treo thưởng. Đánh bại mục tiêu → bắt giữ (trọng thương). Quá 2 ngày chưa giao thì thoát (vẫn trọng thương). Giao tại điểm nhận nhiệm vụ → bị giam 2 ngày; người làm nhiệm vụ nhận thưởng + chút hảo cảm khu vực. Không xử án, không giảm án.
- **Tag `bi_bat` (đồng hồ)** — 38:§3, 37:§1.3 — [CHỐT] — Khoá thao tác như chữa thương, thời gian trôi; không thêm role tù nhân; NPC có tag này rơi vào "chờ/thoát" trong bộ chọn hành động. [ĐX] sau giao nộp cừu hận với chính quyền hạ về thấp, nhiệm vụ đóng.
- **Ẩn thân** — 39:§5 — [CHỐT, số ĐX] — Trang phục che kín → tag `an_than`, chân dung thay bằng ảnh bán thân; giảm 20% chỉ số chiến đấu; bị đánh bại hoặc tự bỏ đồ thì mất; NPC hiện "người che mặt", quan hệ/cừu hận vẫn theo người thật. 2 trang phục giữ (áo choàng trùm nam/nữ); hắc y nam bs11, bs12 đã tạo.
- **Quy tắc giết người** — 40:§10 — [CHỐT hướng; số ĐX] — Thù hận/hảo cảm KHÔNG giới hạn theo khu, truyền theo lan truyền tin. Thù hận của người có hảo cảm với nạn nhân tăng tỉ lệ với hảo cảm; hảo cảm của kẻ thù nạn nhân với kẻ giết tăng ≈25% mức thù hận cùng cường độ.
- **Giết khi ẩn thân** — 40:§10 — [CHỐT] — Không sinh thù hận/hảo cảm; NPC trong khu có thể đứng ra vây công (trước hoặc sau khi giết; theo tính cách + cảnh giới; trước khi giết không biết thực lực, sau khi giết đã biết); đánh bại hết hoặc chạy khỏi vùng thì xong, quay lại cũng không thù.
- Lan thù hận khi gây thù với thế lực: xem §4 (11:§5).

---
## 6. THƯƠNG TÍCH, Y QUÁN

- **Ba bậc thương tích** — 36:§3.1 — [CHỐT] — Debuff trong trận không mang ra ngoài. Sau trận HP < 20% HP tối đa hiệu dụng (đã trừ thương thế) thì lên bậc: Bị thương −20% mọi chỉ số chiến đấu → Trọng thương −30% → Đại thương −50%. Cả 3 bậc chặn đột phá. NPC có thân phận mỗi lần lên bậc cần 2 trận. Người chơi cùng luật.
- **Thời gian & chữa** — 36:§3.1 — [CHỐT] — Cả 3 bậc hiệu ứng 7 ngày, đếm lùi tự khỏi; chữa y quán: bị thương 1 giờ, trọng thương 4 giờ, đại thương 3,5 ngày (mất bạc + thời gian). Đang chữa thì khoá thao tác, thời gian trôi. Đại thương dính thêm trận: thời gian còn lại = max(7, hiện tại + 3,5), bậc giữ nguyên.
- **Đại thương > 30 ngày thì chết** — 37:§0 — [CHỐT 2026-11-20] — "Quá 30 ngày" = thời gian còn lại vượt 30 (không trần cộng dồn); chữa trước ngưỡng thì khỏi; áp cho cả người chơi và NPC. (36 §3.1 viết "không dẫn đến mất mạng"; 37 §0 sửa lại bằng ngưỡng 30 ngày.)
- **Chết trong trận như MVP** — 36:§3.1 — [CHỐT] — Đối phương giết hoặc tha; thương tích tự nó không gây chết (ngoài ngưỡng 30 ngày).
- **NPC tự đến y quán** — 36:§3.1 — [CHỐT] — Tag bị thương có trọng số mạnh trong bộ chọn hành động.
- **Quan hệ đột phá** — 36:§3.1 — [CHỐT] — Đột phá hỏng bậc B → bị thương, bậc C → trọng thương; không còn nội thương/ám thương/độc/tẩu hỏa ngoài trận; tâm ma nấc 16–17 = trọng thương.
- Tù/bắt = trọng thương: xem §5. Tỉ thí không chết: xem §8.
- **Tàn phế vĩnh viễn** — 30:§C4 — [MỞ] — Câu hỏi gốc "có tàn phế vĩnh viễn không"; 36 chỉ chốt 3 bậc tạm thời.

---
## 7. KINH TẾ, CỬA HÀNG, THÚ CƯỠI, TÚI

- **Giá cố định, tiền tệ theo bên** — 36:§4.1 — [CHỐT] — Không biến động thị trường. Tông môn/thế lực lớn dùng điểm cống hiến; đơn vị hành chính quốc gia dùng bạc; người với người: NPC tự đánh giá giá trị.
- **Các loại cơ sở** — 36:§2.1 — [CHỐT] — Công Pháp Các (kĩ năng công khai vùng), Dược Các, Tiệm Rèn (vũ khí, pháp bảo, khoáng), Trân Bảo Các (đồ rơi yêu thú, công pháp/đan đến phẩm vàng, thú cưỡi, nhẫn, trang phục ẩn thân; hàng phẩm thấp đắt hơn bên ngoài chút; phẩm đỏ chỉ qua cơ duyên/thế lực), Phường Thị (gộp quán, làng/thế lực nhỏ). Các thường tối đa phẩm Tím. Phù Các BỎ (39:§1).
- **Thu mua** — 36:§2.1b — [CHỐT] — Mọi điểm mua mọi thứ trong tầm nấc khu vực; hàng ngoài chuyên môn rẻ hơn 10%; đồ rơi yêu thú không giảm.
- **Điều kiện mua** — 36:§2.2 — [CHỐT] — Thù hận với quản lý khu ≤ n; cảnh giới người mua cao hơn mức tối thiểu khu.
- **Thầy truyền công pháp** — 36:§2.3 — [CHỐT] — Người nhận học ngay, thầy mất đúng 1 quyển; thầy chưa có thì mua rồi trao; NPC không tự truyền; người chơi truyền được, người nhận từ chối được.
- **Mỏ và tài nguyên vùng** — 36:§4.3 — [CHỐT] — Mỗi mỏ có trữ lượng + min/max người khai thác; thế lực phân bổ "số lao động" (số, không phải NPC) đi lấy dược liệu/bạc/khoáng/tài nguyên thú. Kho vùng có ngưỡng: dưới ngưỡng nạp từ trữ lượng, đầy thì không làm mới; bản đầu trừ lượng cố định mỗi lần. Thế lực có thể ngó 1 vùng (tranh chấp nhỏ) hoặc ngó toàn cầu (cướp).
- **Mỏ tự sinh** — 38:§1 — [CHỐT] — Mỗi khi mỏ dùng hết 2/3 trữ lượng thì sinh mỏ mới: vị trí random trong nước, loại + độ lớn random theo seed. Tổng số mỏ ổn định.
- **Nhiệm vụ tự phát thưởng theo bên** — 36:§4.2 — [CHỐT] — Mọi vùng tự phát nhiệm vụ; nhận thì bản đồ sinh vùng nhiệm vụ; thế lực lớn thưởng cống hiến, đơn vị hành chính thưởng bạc.
- **Di chuyển bản đồ lớn** — 36:§6 — [CHỐT] — Như MVP; một chặng có thể tốn cả ngày; nhiều phương tiện (đi bộ, ngựa, xe, thuyền). [MỞ] gặp gỡ ngẫu nhiên trên đường.
- **Truyền tống** — 38:§2 — [CHỐT] — Thế lực C1–C3 có, C4 không (C0 cần xác nhận); không random, KHÔNG tạo mới được ("đồ tu chân giới để lại"); bỏ phù dịch chuyển; cờ `co_truyen_tong` theo tầng. Làng và thế lực tự phát không có.
- **Thú cưỡi** — 39:§2 — [CHỐT] — Chỉ để đi đường (không trận, không chỉ số, không ăn, không bị thương); 5 dải; mua ở Trân Bảo Các hoặc sự kiện. [ĐX] cần nấc ≥ 1/5/8/12/16, nhân tốc 1,5/2/2,5/3/4.
- **Nhẫn trữ vật** — 39:§3 — [CHỐT số khởi đầu, test] — Túi gốc 10 ô, mỗi nhẫn +30 ô; 5 dải nhẫn. [ĐX] cách hiểu: mọi dải đều +30 ô; cần nấc đeo.
- **Ô trang bị mới** — 39:§4 — [CHỐT] — Thêm ô thú cưỡi, ô nhẫn trữ vật (ngoài trận), không dùng chung 4 ô ngoại vật/ô pháp bảo hộ thân.
- **Xoá cơ chế phù** — 39:§1 — [CHỐT] — Bỏ mọi phù; chỉ còn nghề đan và rèn đúc; ô ngoại vật trận chỉ còn đan hồi HP và pháp bảo; 81 công thức, 156 nguyên liệu.
- **Trang bị không độ bền** — 30:§B4, 33:§7 — [CHỐT]; giáp/pháp bảo [MỞ].
- **Kinh tế thế lực** — 30:§D2 — [MỞ → một phần ở 36 §5.2] — nguồn thu/chi, sinh nhân lực.
- **Tạo nhân vật** — 36:§1 — [CHỐT] — Chọn nhân vật có sẵn, thuộc tính ban đầu có sẵn; không roll/không chọn chủng tộc; mở rộng sau.

---
## 8. SỰ KIỆN VÀ QUY TẮC SỰ KIỆN

### 8.1 Quy tắc sự kiện (55)
- **Nhóm loại trừ theo thưởng độc nhất** — 55:§1 — [CHỐT] — Khoá khi sự kiện BẮT ĐẦU các sự kiện khác chung thưởng độc nhất/cuối (thú cưỡi, nhẫn, thần công, công thức); bỏ giữa chừng hoặc trả thưởng thì mở lại; hoàn tất thì đóng hẳn; không thưởng bù. Hiện 7 nhóm × 2 sự kiện; đã đổi thưởng cuối chuỗi đỉnh cao sang vật không độc nhất.
- **Từ chối sự kiện** — 55:§2 — [CHỐT] — Chưa bắt đầu: bỏ tự do. Đang làm: xoá hảo cảm/tag ẩn/quan hệ sự kiện gắn, giữ dấu ấn + thêm "bỏ giữa chừng", giữ thưởng từng bước đã nhận, trả vật ứng trước, thù hận nhẹ chỉ khi bên kia đã đầu tư (theo tiến độ). Đã hoàn tất: không từ chối, chỉ trả thưởng (mất thưởng + quan hệ kèm, mở lại nhóm loại trừ).
- Mô phỏng + sự kiện: xem §3 (55:§3). Tag ẩn `ky_uc` + cực tính dấu ấn: xem §4 (55:§4–5).
- **Gợi ý bước tiếp** — 55:§6 — [ĐX] — Nhật ký người chơi; demo lát cắt dọc (Đại Dực + 48 nút + ~20 NPC + 1 chuỗi cấp thấp + 1 cơ duyên lặp + trận + mô phỏng dừng ở lựa chọn). Nội dung đủ (cơ duyên 175, chuỗi mẫu 264, viết tay 47; ~567 sự kiện/ván); điểm nghẽn là động cơ chạy được.

### 8.2 Chuỗi xuyên nước "Mệnh lệnh" (54)
- **Sự kiện thế giới 6 then** — 54:§1–3 — [ĐX, chưa duyệt] — 6 nước mỗi nước 1 người giữ then; 46 bước. Kích hoạt: nấc ≥14, ≥3/6 mạnh mối (dấu ấn từ chuỗi C0 nước đó), pha đại kiếp ≥P2, còn ≥3/6 thế lực C0 liên quan; 5%/ngày khi đủ, một lần mỗi người chơi. Hồi I người xem sao; II sáu chặng (rẽ theo mạnh mối; củng cố/tháo/để nguyên); III quyết (để các then quyết: đóng ≥4 / mở ≥4 / hé; phá cửa; công bố). Chặng của thế lực đã mất bị bỏ qua.
- **Kết cục = đổi trạng thái thế giới, không phải đại kết cục** — 54:§4 — [ĐX] — Khoá `canh_cua` (đóng vĩnh viễn, mở hợp tác, mở kháng cự, liên minh giữ cửa…); trò chơi tiếp tục. [MỞ] có cho kết cục hợp tác với kẻ bên kia (phe phản diện) không; `canh_cua` cần cơ chế mô phỏng thật (độ hiếm thú, tần suất truy sát, thái độ thế lực); nhánh cho ván sau; viết C1 hay duyệt văn C0 trước.

### 8.3 Sự kiện vận hành thế giới (70)
- **Nguyên tắc** — 70:§1 — [ĐX; §11 CHỐT] — Sự kiện chỉ THÊM lựa chọn vào bộ chọn hành động NPC; không ai bị buộc (trừ chức vụ có nghĩa vụ); người chơi công bằng; chế độ thường chạy đủ không áp lực; bí cảnh/di tích/cố đô là khu dự trữ từ đầu ván (ẩn → lộ khoá → chọn được); không bảo vệ tuyệt đối.
- **Vòng đời chung** — 70:§2 — [ĐX] — Dự trữ → công bố (tin lan theo độ quen) → ghi danh/chuẩn bị → diễn ra theo pha (mỗi pha có danh sách hành động) → kết thúc (thưởng, hệ quả, tag `ky_uc`, nhóm loại trừ). 24 hành động dùng chung.
- **17 mẫu và ngân sách lịch/năm** — 70:§3 — [ĐX] — Đại hội (DH-01 thiên hạ 1/ván chu kỳ 3 năm 64 chỗ báo trước 40 ngày; DH-02 quốc gia 7; DH-03 hội luận 6; DH-04 võ quán 24; DH-05 đấu giá 4), chiến tranh (CT-01 tông môn 2–4, đồng thời ≤3; CT-02 bang hội 8–12; CT-03 biên chiến 1–3; CT-04 thanh trừng 1–2), bí cảnh (BC-01 4–6, ≤3 mở cùng lúc; BC-02 di tích 6–10; BC-03 cố đô 0–1 chỉ cốt truyện), cơ duyên (CD-01 thần công 3–5, ≥40 ngày giữa hai lần; CD-02 linh dược 8–12; CD-03 truyền thừa 1–2), biến động (BD-01 thiên tai/dịch 2–4; BD-02 đại lễ/tang lễ 3–5).
- **Đại hội tỉ thí** — 70:§4.1, §11 — [CHỐT các điểm §11] — Chia 4 hạng cảnh giới (5–8, 9–12, 13–15, 16–18) loại trực tiếp + chung kết nhà vô địch hạng; hệ số nén (mũ 0,4; chung kết 0,22) + nhiễu để người yếu còn cơ hội. Ghi danh: thế lực cử đại diện + vòng loại tự do. **Tỉ thí không có chết** (chỉ thua/bị thương, không tỉ thí sinh tử). **Danh hiệu theo hạng**; vượt hạng thì mất danh hiệu hạng đó; một người giữ nhiều danh hiệu; không bảng duy nhất. Người chơi dự thật (trận theo hàng đợi), NPC–NPC giải bằng công thức có phương sai. Chủ trì được (khi đủ chức vụ) hoặc quan chiến (khán giả: xem, nhận tin, không ảnh hưởng).
- **Tông môn chiến** — 70:§4.2, §11 — [ĐX; khởi phát CHỐT] — áp_lực += thù hận × a + tranh chấp tài nguyên/khu kề × b + cớ × c − hoà giải × d; vượt ngưỡng bùng nổ thì **tuyên chiến, cách 3 ngày** mới giao tranh (CHỐT). Pha: căng thẳng → tối hậu thư (chọn phe/rút) → giao tranh theo ngày (sức mạnh gộp, sĩ khí, cao thủ đầu lĩnh, sự cố: tướng bị hạ/tiếp viện/phản bội/thiếu lương) → kết cục (thua mất khu/chi đà, chức trống, đệ tử tản sinh băng C5, thù lan). Không mốc cố định bắt buộc (CHỐT). Người chơi: lính, hậu cần/hộ tống, dò thám/bán tin, hoà giải, chọn phe, trục lợi; chủ trì được.
- **Bí cảnh** — 70:§4.3, §11.5, §11.8 — [CHỐT] — Số người tối đa CỨNG. Quy trình: xuất hiện → 3 ngày chờ → đến theo thứ tự để có suất → người chưa có suất khiêu chiến (dùng hệ tỉ thí, không chết) người có suất để đoạt → đến giờ chọn tiến vào; bên trong là vùng chi tiết hoặc một thế giới (khu → địa điểm → hành động). Nhiều tầng, vé/giới hạn nấc, thời hạn, kẹt khi đóng cửa; vật độc nhất mỗi bí cảnh (nhóm `BC-VAT`) rồi người nắm vật bị truy sát. Bí cảnh CÓ THỂ CHẾT; mô phỏng chạy như sự kiện khác (NPC tự chọn, lựa chọn quan trọng dừng hỏi người chơi); tỉ lệ chết hiện ≈43% làm mốc, chỉnh theo hạng.
- **Cơ duyên toàn bản đồ** — 70:§4.4 — [ĐX] — Tin lan qua bán tin/độ quen (thần thoại 0,25/liên hệ/ngày ≈25% dân biết sau 10 ngày; tin thường ~1%); trần 40 NPC theo đuổi mỗi cơ duyên; tối đa 3 NPC nắm thần công (người chơi không tính); không có cơ chế huỷ công pháp; người thua có thể dâng và tự phế.
- **Biến động** — 70:§4.5 — [ĐX] — Thiên tai/dịch/đại lễ/tang lễ làm nền cho sự kiện địa phương và cớ chiến tranh/kế vị.
- **Hệ số theo pha đại kiếp** — 70:§6, §11.7 — [CHỐT hướng] — Chế độ thường giữ ngân sách, không BC-03; cốt truyện: P1 bật BC-03, tăng CD; P2 tăng CT-01/04, giảm DH-02/03; P3 CT-03 thành chiến dịch cấp nước, đại hội huỷ ở nước bị thôn tính; P4 chỉ còn bí cảnh/cửa lên + cơ duyên cuối. Mục tiêu: tạo thù địch lớn giữa thế lực, ưu tiên tăng va chạm hơn cân bằng.
- **Tải mô phỏng** — 70:§7–8 — [ĐX, kết quả đo] — ~4,2% ngày-NPC/365 ngày (mục tiêu ≤8%); lần chạy đầu thất bại (đại hội người mạnh nhất thắng 75% → 39% sau nén; chiến tranh bên yếu thắng 2% → 39,5% khi cân sức). Cần sửa t201: bỏ tham số chết ngoài ý muốn.
- **Bước kế** — 70:§10 — [ĐX] — Scheduler thế giới + DH-04 + CT-02 chạy thật với 748 NPC; BC-01; CD-01 với 6 thần công; chuỗi viết tay DH-01/CT-01.
- **Tần suất, giãn cách thời gian** — 70:§11.6 — [MỞ] — Gác sau.

---
## 9. ĐẠI KIẾP / ĐẠI CỤC

- **Đại cục tiền truyện tu tiên** — 15:§1 — [CHỐT] — Phàm gian bị Tu Chân giới nuôi nhốt; hệ thống = Thiên Đạo phàm gian (nền cho mô phỏng, nhân quả, lan truyền); kết đầu game: lên Tu Chân giới. (37:§7 F4: không có đại kết cục.)
- **Động lực thế giới** — 15:§2 — [CHỐT] — Cao tầng huyết tẩy người thấp hoặc làm tay sai thu hoạch; vùng nấc thấp bị thôn tính theo thời gian (đổi chủ, không biến mất).
- **Đồng hồ n ngày, 5 pha** — 15:§3, 16:§1 — [ĐX] — P0 tin đồn 0–10%, P1 điềm báo 10–30%, P2 huyết tẩy 30–55%, P3 thôn tính hàng loạt 55–80%, P4 thu hoạch 80–100%; thử n=540 ngày. Mỗi pha đổi sự kiện, hành vi thế lực, tốc độ thôn tính, giá thông tin. [MỞ] n và nhịp.
- **Hai chế độ chơi** — 15:§8 — [CHỐT hướng] — Cốt truyện: đồng hồ + phe + thôn tính + ẩn thế rời đi. Thường: không đại cục, tồn tại nguyên làng/cơ duyên/ẩn thế, thế lực vẫn cạnh tranh, tà phái vẫn tấn công, thù lan truyền, hung thú, băng C5; áp lực thấp. Đại cục là lớp phủ bật/tắt. [MỞ] đổi chế độ giữa chừng.
- **Chế độ thường: đích nấc 19 = phá đảo** — 15:§8.1 — [CHỐT] — Sau đó có thể mở "trùm bản đồ" (chơi tự do, quản lý thế lực). [MỞ] điều kiện "trùm bản đồ", tiếp tục thế giới cũ hay trạng thái sau phá đảo. (37:§7: không có đại kết cục, chỉ trạng thái "mạnh nhất".)
- **Hai phe + thái độ các nước** — 15:§7 — [CHỐT 2026-11-19, chi tiết ở 17] — Phản Thiên vs Theo chỉ thị Tu Chân (kèm trung lập, chia rẽ); nước: nội chiến / ngoài cuộc / thuần phản / quy thuận. Nhịp 1 chỉ hé một phần.
- **Hung thú không tham gia đại cục** — 15:§7 — [CHỐT] — Không phe, không bị Tu Chân điều khiển, vùng yêu thú không bị thôn tính.
- **Ẩn thế cao nhân (7 tại Đại Dực)** — 16:§3 — [ĐX thử nghiệm] — Tối đa nấc 15 (trừ 1 người nấc 16 = Đại Tông Sư thứ 5), công pháp duy nhất toàn thế giới, có thử thách, tin đồn phát hiện, biết một phần sự thật; số phận nếu bỏ mặc/bảo vệ; khi khu bị thôn tính thì về chính vị hoặc rời. Chuỗi bằng chứng 3/3 mở kết cục. (24:§1.5: không còn bảo vệ tuyệt đối.)
- **Chuỗi sự kiện đại kiếp DK-00..14** — 16:§2 — [ĐX thử nghiệm] — 15 sự kiện neo theo ngày (0,02n … 0,95n): hệ thống nhập, tin lạ, tăng binh, mất tích, bản đồ điểm bất thường, đại hội phòng thủ, huyết tẩy, kinh cổ, khu đầu tiên bị thôn tính, sứ giả, thanh lọc, chính phái thành tay sai, cao nhân ra tay, thu hoạch, đỉnh điểm.
- **Lịch thôn tính** — 16:§4 — [ĐX thử nghiệm] — 34/44 khu có tên (≈77%) bị thôn tính; theo pha P2 8, P3 24, P4 12; lý do: phòng thủ 20, huyết tẩy 12, tay sai 7, mua đứt 5; kết cục: diệt 8, đổi chủ 15, thành ổ 11; báo trước 14 và 7 ngày; khu mất thì cơ duyên khu mất. [MỞ] 77% có quá cao, cửa sổ 90 ngày dồn, chuỗi bằng chứng khả thi.
- **Quản lý ở đại kiếp** — 19:§4, 21:§7 — [ĐX] — Cấp ≥3 bắt buộc chọn phe từ P2 (cho phép "lách" có giá); phân bổ thành lựa chọn đạo đức/sống còn (nộp dân, che giấu, huyết tẩy hay cứu); cấp trên ra lệnh trái ý.
- **Hệ thống Thiên Đạo ngoài mô phỏng (F3)** — 37:§7 — [MỞ/hoãn] — Làm khi dựng tuyến nhiệm vụ/cơ duyên.
- **Câu hỏi mở đại cục** — 15:§6 — [MỞ] — Tu Chân giới hiện diện thế nào (sứ giả hay nhân vật); vai trò các nước khác; Thiên Đạo nói chuyện tới mức nào.

---
## 10. KHÁC

- **Danh sách cơ chế còn thiếu và thứ tự** — 30 — [THAM KHẢO] — Thứ tự đề xuất: A1–A2 nền tự hành → B2/B1 đồ + trận lớn → E3, C1–C3 → B3–B4 → D4, D1–D3, D5–D6 → E1, F1–F2, A3–A4, C4, F3, F4. Phần lớn đã trả lời ở 33 (A, B), 36 (C2–D4), 37 (E1, F1, F2, D6), 38, 39, 40.
- **Còn MỞ theo 30**: C1 đột phá 19 nấc ánh xạ vào engine (dữ liệu điều kiện ở 32 §3); C3 chợ công pháp (một phần ở 36 §2); D5 dân số/di dân/tị nạn; F3 hệ thống Thiên Đạo; B4 giáp/pháp bảo; E3 nhiệm vụ cơ duyên/thế giới viết tay (hoãn).
- **Thôn ẩn BỎ** — 37:§4, 38:§6 — [CHỐT] — Không còn lớp thôn ẩn sinh sẵn; chỉ sinh khi gặp sự kiện (tị nạn lập làng, cơ duyên, truy đuổi); dân số khu là số liệu; cần rà 12, 13, 14, 14a, 18.
- **F4 kết cục** — 37:§7 — [CHỐT] — Không đại kết cục, chỉ trạng thái "mạnh nhất"; chết theo luật trận như MVP; không làm thêm cơ chế quay lại/đổi chế độ giữa chừng.
- **Chênh lệch cần lưu ý**: 36 §3.1 "đại thương không chết" vs 37 §0 "quá 30 ngày thì chết" (dùng 37); 09/16/18 còn nhắc thôn ẩn (đã bỏ); 11 §1 hai nguồn nấc lính C3 lệch nhau.

---
## CÂU HỎI MỞ QUAN TRỌNG NHẤT
1. Tốc độ lên nấc thật chưa có → thăng cấp thế lực (20) lệch tiêu chí 60–120 ngày; hạ ngưỡng nấc cấp 5/4 hay coi cấp 4 là mục tiêu dài hạn.
2. Thuật toán đồ: n giây hàng đợi, x/y sát thương, trọng số chạy thoát (24 §3); người chơi chen vào trận quy mô lớn.
3. Độ quen (NPC biết tính cách nhau) và hệ số bảng xu hướng hành động (29): thiếu thì bot dễ "toàn tri" hoặc một màu.
4. Quản lý GĐ2–3: xin cấp tài nguyên, hậu quả bỏ thẻ, mức ép cấp dưới, tuần/tháng, từ cấp nào chọn phe, có lên cấp 1 thế lực có sẵn không (19, 21); soán ngôi chưa có quy trình.
5. Đại cục: n và nhịp pha, tỉ lệ thôn tính 77%, vai trò Tu Chân giới, đổi chế độ giữa chừng, điều kiện "trùm bản đồ" (15, 16).
6. Trấn kháng cự/tay sai và quota loại chủ khu, số trấn nước nhỏ (18); rà tài liệu còn nhắc thôn ẩn.
7. Chuỗi Mệnh lệnh (54): kết cục hợp tác phe phản diện và cơ chế mô phỏng thật cho `canh_cua`.
8. Dịch vụ hồi phục sau đồ (NPC bất khả kháng biến mất), giáp/pháp bảo, tàn phế vĩnh viễn, di dân/tị nạn.
9. Hai nguồn nấc lực lượng (khung chức vụ vs bảng truy sát, 11 §1) và dữ liệu nguy hiểm nút thiếu thế lực chủ.
10. Tần suất/nhịp sự kiện thế giới và giãn cách thời gian hành động (70 §11.6).
