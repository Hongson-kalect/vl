# C. Tổng hợp cơ chế: kĩ năng, chế tác, vật phẩm, cơ duyên, địa điểm, mở khoá (the_gioi/ + KE-HOACH)
Quy ước: [file:mục] — trạng thái (ĐÃ CHỐT / đề xuất / mở / ĐÃ LÀM-demo) — cốt lõi — số chính. Số đều "tham khảo, test sau".
Nguyên tắc chung: cơ chế trước, con số sau; không thêm cơ chế nếu chưa cần (34 đầu file, đã bỏ phù).

## 1. KĨ NĂNG / CÔNG PHÁP / TÂM PHÁP / PHẨM CẤP / THẦN CÔNG

### 1.1 Ba loại kĩ năng — 25:§1 — khung đề xuất, các điểm lớn ĐÃ CHỐT
- Võ kĩ (cần binh khí hợp, hệ số tương thích; công kích), Công pháp (nguyên tố, không cần binh khí; công kích), Tâm pháp (nguyên tố + vai trò: tăng cường/phòng ngự/hội tâm/tăng tốc/hồi phục/ẩn thân/thể chất; chạy nền, buff). Người trang bị cả ba.
- 10 nguyên tố: hoả thuỷ lôi ám quang phong băng thổ mộc + vô hệ; KHÔNG có Kim. 7 binh khí: quyền gậy kiếm đao thương cung ám khí (cung, ám khí tạm tắt vì chưa có khoảng cách/tầm xa; 74 lại dùng 7 loại khác: có chủy thủ, búa — lệch cần sửa).
- Khắc: thuỷ→hoả→mộc→thổ→thuỷ; lôi→băng→phong→lôi; lôi→thuỷ, thổ→lôi, hoả→băng; quang<->ám. Hợp (cộng hưởng): thuỷ-mộc, mộc-hoả, hoả-thổ, phong-lôi, thuỷ-băng, quang-hoả, ám-phong, thổ-mộc. 25:§5, 25a.
- 15 trạng thái xấu, tối đa theo tầng (thiêu đốt, thấm ướt, tê liệt, mù tối, chói sáng, rách da, chậm, đóng băng, nứt giáp, nhiễm độc, trói buộc, suy yếu, nội thương, hoảng sợ, choáng); mỗi nguyên tố một "tính cách". 25:§6. Demo P4 làm bản đầu 5.

### 1.2 Chỉ số — 25:§2 — ĐÃ CHỐT hướng
- Thể lực (thanh, scale tấn/thủ/tốc), Thức hải (ĐIỂM = tối đa tâm lực = sức chứa công pháp bị động; một con số — ĐÃ CHỐT (b)), Tâm lực (thanh, scale nội công/chính xác/hội tâm; cạn thì chỉ không làm được hành động cần tâm lực), Hấp thụ (chỉ số ẨN, tốc độ tu luyện, tính từ độ đầy + hợp/khắc công pháp bị động; hỏi người/tự phát hiện), Hội tâm (điểm chí mạng), Chính xác, Né tránh, Xuyên giáp, Nội công, Hút máu. Không có độ bền vũ khí. Vũ khí chỉ 1.
- Hội tâm/chí mạng — 25:§2b — ĐÃ CHỐT: tỉ lệ chí mạng X = hội tâm X×khí vận X / (tổng hai bên) -> hai bên bằng nhau 50%; chạy 0–100; sát thương chí mạng cố định ×2. Hàm khí vận CHƯA chốt (mốc MVP: (khí vận−50)/400 → ±12,5 điểm %).
- Thể lực/tâm lực ≥60% đầy thì không giảm, cạn còn ~75% (như MVP). Tối đa thể lực 100+4×cảnh giới.
- Loãng (25:§3c) — ĐÃ CHỐT: không giới hạn số kĩ năng học; bị động bật vượt thức hải thì mọi bị động nhân thức hải/tổng trọng số (≤1). Võ kĩ chính đầu đủ, thêm thì ×0,6. Còn mở: số võ kĩ bật cùng lúc, hệ số loãng từng ô.

### 1.3 Tư chất — 25:§3, 3b — ĐÃ CHỐT
- 10 tư chất công pháp (nguyên tố) + 7 tư chất võ kĩ (binh khí) + 2 tư chất nghề (đan, rèn đúc) = 19 điểm. Quyết định tốc độ học/thuần thục, trần tầng, điều kiện học (`tu_chat_can`).
- Tăng dần nhờ luyện/chiến đấu/tu ở nơi hợp nguyên tố/vật phẩm (đan, bảo vật, truyền thừa). TRẦN THEO CẢNH GIỚI (demo: 30+4×nấc). Gốc theo xuất thân hoặc roll. Tốc độ tăng = test.
- Vật phẩm cảm ngộ chỉ tốn thời gian + tâm lực.

### 1.4 Trường & phạm vi — 25:§4, §8, §8b
- Trường chung: nấc bắt đầu/tối đa (thang 19), số tầng, chỉ số bị động, hình thức tu luyện, hiệu ứng chủ động, tiêu hao (nội công/thể lực/tâm lực/khí huyết; kình lực nếu có từ Hóa Kình), trạng thái xấu, tư chất cần, độ hiếm, phạm vi.
- Phạm vi nguồn học (đề xuất, chốt hướng): phổ biến (52) -> vùng văn hoá (48, 6 vùng) -> quốc gia xuất thân (42, 7 nước) -> thế lực bản môn (206 cho 98/99 thế lực; độ kín pho_truyen/ban_mon/bi_truyen; 26a) -> thần công (16). Tổng 364. Lớp 1 cố ý không có nấc ≥12.
- Chủng tộc = huyết mạch/tư chất gốc, vài kĩ năng huyết mạch; thân phận/nghề = nguồn học dễ. Kĩ năng lai (`nguyen_to_phu`): ĐÃ CHỐT, 30 kĩ năng, khắc chỉ áp lên phần nguyên tố.
- 7 hình thức tu luyện: tĩnh toạ, luyện tập, thực chiến, tham ngộ, hấp thụ nguyên tố, thầy chỉ điểm, nhập định; nguyên tố có nơi tu hợp (hoả: lò/núi lửa; thuỷ: sông/biển; lôi: bão/đỉnh núi; ám: đêm/hang; quang: ngày/chùa; phong: đỉnh/đồng; băng: tuyết sơn; thổ: núi đá/mỏ; mộc: rừng/vườn dược) -> địa điểm có nghĩa. 25:§7.
- Quy tắc nguồn học (27:§3) — ĐÃ CHỐT: nguồn mua_cong_khai/thay_truyen/xuat_mon_hop_le/tang/co_duyen/mo_phong/hoc_lom; chỉ cần một nguồn chính đáng thì không bị cừu hận; chỉ mô phỏng/học lỏm thì có nguy cơ. Cờ `ban_cong_khai` hiếm (~1/10 bản môn).

### 1.5 Chiến đấu tuỳ chọn — 25:§11 — ĐÃ CHỐT
- Người chơi tắt/đổi kĩ năng; tạm dừng để đổi nhưng địch thấy việc đổi (còn mở: thấy kĩ năng đã tung hay sắp dùng; giới hạn số lần pause). Tiêu hao: HP, thể lực, tâm lực, nội công, kình lực. Không độ bền.

### 1.6 Phẩm cấp & phẩm màu — 27:§1; 34:§4 — ĐÃ CHỐT (màu hợp nhất phẩm)
- Phẩm: hạ/trung/thượng/cực/thần = trắng/xanh/tím/vàng/đỏ. Hiệu lực tối đa 60/70/80/90/100%. Vàng+đỏ có công dụng bổ sung nhỏ. Mọi kĩ năng/vũ khí/đan có `mau`; base lưu một lần. Công pháp: mua thường trắng–xanh, bí kíp thế lực tím–vàng, cơ duyên vàng–đỏ. Thần công chỉ đỏ. (Cần sửa 27 theo hệ số 0,6–1,0.)
- Công thức chung: độ mạnh = hệ số phẩm × đường cong theo cảnh giới; hệ số riêng chỉ cho thần công.

### 1.7 Thần công — 27 — ĐÃ CHỐT hướng, hệ số = test
- 16 thần công: 10 có chủ (thế lực lớn, theo chức vụ cấp 1–2), 6 vô chủ (TC-11..16, ở Thiền Sơn Tự, Cực Bắc Hàn Nguyên, Ma Thần Trảo Điện, Vô Ảnh Các, Thạch Hành Sơn Mặc Lũy, Thiên Lôn Tuyết Lĩnh). TC-10 Thái Hư Quan Thiên Kinh là cơ duyên (Quan Thiên Lão Nhân).
- Dải nấc dài (bắt đầu 4–7, tối đa 18; 12–15 tầng), đường cong `keo_dai` không bão hoà; hệ số phẩm thần ~4,5 (thô: mạnh hơn kĩ năng thường 2–4,6 lần, có thể quá mạnh); giá: trọng số thức hải ×3, khó học, tư chất cao, tiêu hao lớn. Không bán.
- Nắm giữ (27:§2b) ĐÃ CHỐT: tối đa 3 NPC/thần công (người chơi không tính); điều kiện là chức vụ; kế vị học nhanh ×1,5; cơ duyên mà người nắm chết không truyền thì về vô chủ.
- Vô chủ (27:§2c) ĐÃ CHỐT: NPC tự hành tìm thấy (xác suất rất thấp, số cụ thể test); người đứng đầu thế lực học nếu NPC thế lực có được; lộ tin qua người bán tin/tin đồn (đúng/sai/trễ); tranh đoạt (tag `tham_vo`, mục tiêu `san_cong_phap`); thắng thì có thể giết lấy hoặc nhận dâng/tự phế; KHÔNG có huỷ công pháp (chỉ chuyển chủ/về vô chủ).
- Mở: hệ số phẩm thần, xác suất, loại binh khí phủ/cung/ám khí, cách người nắm phản ứng khi lộ.

## 2. ĐỘT PHÁ & CHẾ TÁC

### 2.1 Đột phá — 34:§1 — ĐÃ CHỐT một phần (demo P5 đã làm)
- Cổng chặn (ĐÃ CHỐT): trọng thương; tổng bị động > thức hải; nội/ám thương, độc, tẩu hoả, tâm ma, kiệt sức/đói, tâm lực thấp, đang trong trận (danh sách đề xuất); chưa đủ tiến độ; chưa đúng hành vi/nơi chốn.
- Tỉ lệ (đề xuất): p = nền_nấc + đan(màu) + nơi_chốn + hộ_pháp + tư_chất − bất_lợi, kẹp [p_min,p_max]; từ nấc 8 không bao giờ 100%. Đan hỗ trợ cũng có thể hạ 1 bậc rủi ro.
- Rủi ro (ĐÃ CHỐT): thất bại KHÔNG chết, không tàn phế; tệ nhất trọng thương 7 ngày. Bậc A nhẹ (mất đan, chờ ~1 ngày; nấc 1,5,7,14,15,18), B vừa (+nội/ám thương; nấc 2,3,4,6,12 -> thành "bị thương" ở 36), C nặng (trọng thương 7 ngày; nấc 8,9,10,11,13,16,17,19; 16–17 là tâm ma 7 ngày lên thức hải).
- Nấc 19 (ĐÃ CHỐT): thử thách trong mô phỏng (người chơi tự thao tác, thiết kế chi tiết SAU); thắng -> đột phá thật thành công; thất bại ngoài thực tại -> không đột phá tiếp nữa; cho phép bỏ qua thử thách có cảnh báo. Demo: để sau.
- Điều kiện riêng từng nấc (32:§3, 19 hàng): nấc 1 lao động/võ thôn; 2 chịu đòn võ quán + Thang Dược Dục; 3 khuân vác/rèn + Cao Bổ Huyết; 4 mộc nhân/thác + Cao Dán Cốt Tủy, Tục Đoạn Tán; 5 thiền, BẮT BUỘC có tâm pháp + Dẫn Khí Đan; 6–7 vận công + Thanh Tâm Tán/Hoàng Tinh Đan/Bổ Khí Hoàn; 8–9 xung huyệt/mạch + Hành Mạch Tán, Tiểu Hoàn Đan; 10 xung Nhâm-Đốc hoặc cao thủ hộ pháp + Đại Hoàn Đan/Trúc Cơ Dịch (cửa ải sinh tử); 11 đan cực phẩm + địa điểm cực đoan (Hỏa Quật, Hàn Đàm); 12 luyện 2 bộ võ Đại Thành + thực chiến; 13 khiêu chiến cao thủ ép kình (trận sinh tử); 14 ngộ tính, tàn quyển, thiên nhiên (trà ngộ đạo, trầm hương); 15 tự sáng tạo một bộ võ học + đánh bại Tông Sư (không đan); 16 biến cố nhân sinh/tâm ma, bí cảnh di tích võ đạo + kỳ trân; 17 ẩn dật/bế quan tước giác quan + Tử Linh Chi/Ngọc Tủy; 18 quên chiêu hoa mỹ, võ kĩ cơ bản 100%, hoàn thành nhân quả; 19 Đại Tông Sư Vô Cực + Thần Công Trấn Thế + thiên thời địa lợi (một lần trong đời; Mảnh Thần Công Trấn Thế chỉ qua cơ duyên/tranh đoạt).
- Kênh biết cách đột phá (KE-HOACH-THEM-HE-THONG:P5, ĐÃ CHỐT): Sổ thiên cơ cho biết SƠ LƯỢC (mơ hồ); chi tiết (công thức, nguyên liệu, nơi lấy) phải dò la (nghe ngóng, hỏi, mua tin). Demo: tab Đạo tu.

### 2.2 Thương tích — 36:§3.1 (qua 34, KE-HOACH) — ĐÃ CHỐT
- 3 bậc: bị thương/trọng thương/đại thương = −20/−30/−50%; sau trận HP<20% lên 1 bậc; y quán chữa 1h/4h/3,5 ngày (tự khỏi chậm gấp đôi); bị thương không đột phá; đại thương >30 ngày có thể chết. Đan trong trận KHÔNG chữa thương (chữa ở y quán, tốn bạc + thời gian). Demo P2 xong.

### 2.3 Nghề chế tác — 34:§2, 35 — khung đề xuất; hai tư chất nghề ĐÃ CHỐT; PHÙ ĐÃ XOÁ
- Khung: công thức + nguyên liệu (có màu) + cơ sở (lò/đe có cấp) + kĩ năng nghề + thời gian + tâm/thể lực -> thành phẩm (nấc + màu). Học công thức: mua, thầy, bí kíp, cơ duyên. NPC chế tác theo cùng luật (nguồn kinh tế thế lực).
- Màu thành phẩm (đề xuất): min(màu nguyên liệu chính, trần cơ sở, trần nghề), rồi 1 lần tung may mắn ±1 (khí vận, tay nghề). Đỏ chỉ từ nguyên liệu đỏ + lò tốt + nghề cao. Thất bại: mất một phần nguyên liệu, ra phế phẩm trắng nấc thấp. KHÔNG đan hỏng/giả/độc ở bản đầu.
- Luyện đan: lò phàm/linh/bảo (cấp 1/2/3), nguyên liệu 1 chính + 1–3 phụ, chờ N giờ game, ra mẻ nhiều viên. Đan TRONG TRẬN chỉ hồi HP (ĐÃ CHỐT); đan ngoài trận: rèn luyện, đột phá, dưỡng thần, cảm ngộ.
- Rèn: lò + đe, 3 pha nung–rèn–tôi (tốn thể lực); 7 loại binh khí × 5 dải; không độ bền nên không sửa; nâng màu = rèn mới/trùng luyện (đề xuất).
- Pháp bảo (ĐÃ CHỐT hướng): rèn đúc làm; nằm trong ô ngoại vật; mỗi cái một hiệu ứng lớn; đề xuất tối đa 1 trong 4 ô, tự kích theo điều kiện, cooldown riêng, tốn nội công/tâm lực. Pháp bảo hộ thân: ô RIÊNG, tự kích trước đòn gây chết, không tốn gì, 1 lần/trận + tổng số lần dùng thấp (1–3).
- Ô ngoại vật (ĐÃ CHỐT): 4 ô (đổi được), chứa đan hồi HP (xếp chồng) hoặc pháp bảo; tự dùng khi HP dưới ngưỡng; 1 cooldown chung cho mọi đan; NPC tự chọn từ túi.
- Tư chất nghề tăng bằng đi làm nghề, thưởng mô phỏng, vật phẩm; cũng là "cấp nghề" (giới hạn nấc công thức).

### 2.4 Nguyên liệu & công thức — 35 — dữ liệu THAM KHẢO
- 156 nguyên liệu (dược liệu, thiên tài địa bảo, khoáng + tinh thạch nguyên tố, đồ phụ, vật rớt yêu thú theo họ: xà/hùng/điêu/báo hổ/giáp trùng; "Hạch" cho thú bậc ≥3, rớt 25%/8% tham khảo); 81 công thức (17 đan, 64 rèn). Dải nấc: 1=nấc1–4, 2=5–7, 3=8–11, 4=12–15, 5=16–18 (trùng bậc yêu thú).
- Tư chất đan tối thiểu theo dải 10/25/45/65/85; thời gian đan 2/4/8/16/24 giờ game. Nguyên liệu: dược liệu từ thu hái theo địa hình/hiệu thuốc, thiên tài địa bảo từ khu nguy hiểm/cấm địa/cơ duyên/hắc thị, vật thú từ vùng yêu thú, khoáng từ mỏ.
- Lỗ hổng: 78/156 nguyên liệu chưa dùng; chưa có đan tiến trình cho nấc 12–18 (đó là cảm ngộ/kỳ trân/cơ duyên); chưa có giá, tỉ lệ rớt chi tiết, tỉ lệ thành công khi chế, nguyên liệu thay thế, nơi học công thức hiếm; pháp bảo chưa có số.

## 3. VẬT PHẨM TIẾN TRÌNH — 32 — đề xuất; KE-HOACH ghi "duyệt luôn" (2026-11-25)
- 30 vật phẩm (thuốc chữa, đan rèn, đan đột phá, cảm ngộ, bí kíp, kỳ trân, nguyên liệu). Vật phẩm chỉ HỖ TRỢ (tăng tỉ lệ, giảm rủi ro); từ nấc 15 chủ yếu hành vi/tâm cảnh/cơ duyên. Vật cảm ngộ chỉ tốn thời gian + tâm lực.
- 3 nguồn: (1) BÁN theo địa tầng: T4 tới nấc 5 (phổ thông), T3 tới 8 (+ít gặp), T2 tới 11 (+hiếm), T1 tới 15, KDB tới 19 (+kỳ trân, nguy hiểm); thế lực bán theo lĩnh vực (dược hiệu/đan phòng bán đan, phật/đạo bán cảm ngộ, kiếm phái giữ bí kíp, ngư thú bán nguyên liệu thú). (2) TRONG TÚI NPC theo cấp chức vụ (cấp 1: kỳ trân, bí kíp, đan cao; cấp 7: bạc, đồ ăn); NPC tự hành cũng cần nguồn vật phẩm để đột phá. (3) KHU NGUY HIỂM: nút/vùng thú có dải nấc võ lực; vào khu võ lực cao hơn mình mới có cơ hội vật hiếm.
- Mở (32:§5): NPC nền có là nguồn vật phẩm không; đan ngẫu nhiên/rủi ro/giả (34 §7: không ở bản đầu); người chơi tự luyện hay chỉ mua.
- Kinh tế (KE-HOACH P6, ĐÃ CHỐT một phần): thu mua 50%, ngoài chuyên môn −10%; thế lực lớn trả bằng cống hiến, chính quyền bằng bạc; túi 10 ô + nhẫn +30 ô; thú cưỡi nhân tốc độ đi đường. Hạ giá học võ/công pháp (base×0,05×màu; ví dụ nấc 1: 50/75/125 bạc cho trắng/xanh/tím).

## 4. CƠ DUYÊN — 41, 42, 45 (dữ liệu sinh bởi t163…t171; mục lục 43 tự sinh bởi t167)
### 4.1 Hai loại — 41:§1 — ĐÃ CHỐT. CHỈ người chơi gặp.
- Lặp lại (kì ngộ): 1 bước, thưởng nhỏ (hồi, buff, tăng vĩnh viễn ±0,3–0,5%, kì ngộ lựa chọn theo khí vận), có cooldown; ~4% xác suất. Không lặp lại (chuỗi): nhiều bước + nhánh, thưởng lớn (công thức, thần công, thú cưỡi, nhẫn trữ vật, tư chất, nguyên liệu hiếm), một lần/người chơi, 0,3–2%. Dữ liệu 41: 95 lặp lại + 80 chuỗi (14 gốc + 42 không gắn thế lực + 24 nhân văn/giá trị quan…).
- Điều kiện kích: nấc [x,y]; khu (địa tầng, loại nút, môi trường, vùng thú, loại thế lực); xác suất; điều kiện chỉ số (HP<30%…); thời điểm (vao_khu, moi_ngay, sau_tran, duong_di, dang_bi_thuong); tối đa 1 cơ duyên mới/ngày, ưu tiên chuỗi hiếm.
- Bước chuỗi: noi_chuyen, den_vi_tri (sinh vị trí ngẫu nhiên gần, không trùng công trình, biến mất khi xong), nop_vat, chien_dau (thực thể nhiệm vụ không nhân quả, rớt vật liệu), lua_chon (kiểm tra khí vận), cho, thu_thap, sinh_khu/mo_khu; nhánh lấy vật rồi quay về. Bỏ dở 30 ngày thì mất.
- Kì ngộ: xác suất thắng = cơ sở + hệ số×khí vận; bại trừ chỉ số hồi dễ hoặc debuff, không chết; luôn có lựa chọn an toàn; không dùng bạc làm phạt. Tăng vĩnh viễn: trần +5%/chỉ số cả game (ĐÃ CHỐT).
- Hậu quả có hại (41:§11, ĐÃ CHỐT): thương tích (bị/trọng thương, không đại thương/chết), mất vật, phục kích, mất ẩn thân; hại tăng theo nấc (≥8 mất vật, ≥12 thương, 15+ trọng thương); `canh_bao` cho chuỗi nấc 12+/thưởng hiếm; 25 cơ duyên tai ương với `phong_ngua`.
- DẤU ẤN (`dau_an`): không có thanh thiện/ác; lựa chọn ghi dấu ấn (52 mục) để điều kiện hoá sự kiện sau + NPC phản ứng; 4 chuỗi hệ quả muộn. Game không phán xét.
- NPC không nhân quả: không đời sống mô phỏng, không bị giết, không quan hệ; 32 NPK; hình dùng chung theo chức năng/role (ghép lớp ngẫu nhiên). Còn pending duyệt mắt 291 ảnh trang phục.
- Mở/đề xuất chưa làm (41:§13): cám dỗ sức mạnh, lời hứa nhỏ, kẻ thù cũng có gia đình, gian lận có lợi, chứng kiến bất công, gương soi, người dẫn đường phản bội, chuỗi nhiều lượt chọn. Còn thiếu: cơ duyên nấc 15–18, nấc 1 trong thành lớn, cơ duyên nhiều người, theo sự kiện thế giới (đại kiếp, thành bị đồ).
### 4.2 Cơ duyên thế lực nhỏ — 42 — ĐÃ CHỐT khung, mẫu tham số
- 3 loại theo quan hệ: chi_thanh_vien / chi_ngoai / bat_ky (thưởng thật: cong_hien, doi_quan_he, gia_nhap, de_nghi_chuc_vu, ke_vi, mo_chuoi_cao). Sàn: nấc ≥ nấc nhỏ nhất của vùng; trần có thể vượt (vuot_vung = nấc thủ lĩnh+1…+5).
- 3 kiểu vượt vùng: A rắc rối mạnh có cơ duyên; B người quyết định sinh sát (xử/tha/giữ; kế vị); C chuỗi liên hoàn dẫn tới thế lực cao. 7 kiểu viết tay (28 chuỗi, 31 thế lực): thử lòng, khách khanh/chưởng quản, bị lợi dụng thôn tính, kẻ yếu nhìn người mạnh, hoà giải, ân oán cũ, cầu viện.
- Gán (42:§9–10, ĐÃ CHỐT lai): lúc TẠO VÁN gán theo seed rồi điền chỗ trống; tên nhiệm vụ theo THẾ LỰC không theo tên người (thế lực mất thì sự kiện mất); 35 mẫu tham số (co_duyen_mau_the_luc.json); mỗi thế lực nhỏ 3 sự kiện trong vùng + 1–3 vượt vùng; ~294 sự kiện/ván, ~32 ms; seed -> cùng kết quả. Hai bộ cũ (236 mẫu, 28 viết tay) chỉ để tham khảo. Lỗ hổng: trong-vùng quá đồng dạng (cần 5–8 mẫu mỗi loại).
### 4.3 Cơ duyên cao tầng — 45 — đề xuất (đã sinh dữ liệu)
- 40 thế lực C2/C1/C0; 23 mẫu: thuong 12 (thành viên/ngoài/bất kỳ), dac_biet 8 (chia phe CP01-02, giúp thiếu chủ, người dẫn đường phản diện, cứu người/con tin, tin đại kiếp), dinh_cao 3 (nhìn xuống quyết sinh sát, thách đấu thủ lĩnh, di sản tiền nhiệm). Thưởng mới `chon_phe` (chinh_thong/cai_to/trung_lap), `quyen_sinh_sat`. Mỗi thế lực 5–6 sự kiện, ~513 sự kiện/ván cùng thế lực nhỏ; nấc 18 còn mỏng (tối thiểu 5).
- Mở: kết cục chia phe do mô phỏng hay quy định; thách đấu thủ lĩnh 1 lần/thế lực/người; viết tay thêm cho 8 thế lực C0; đại kiếp mới chỉ là dấu ấn, chưa cơ chế thật.
- Chưa có chuỗi "người chơi bị kéo vào thế lực lớn" mặc định ngoài mẫu 45 (41:§10).

## 5. ĐỊA ĐIỂM & SỰ KIỆN GẮN ĐỊA ĐIỂM
### 5.1 Địa điểm thêm theo sự kiện — 60 — ĐỀ XUẤT dựa lời chốt
- Cùng loại + cùng nước dùng MỘT khuôn (59); địa điểm khác bổ sung vào khuôn. Số sự kiện sinh khu CỐ ĐỊNH lúc tạo ván; khu chưa tồn tại tới khi sự kiện đạt giai đoạn.
- 3 kiểu: `trong_khu` (điền vào ô trống `o_trong` của khuôn: thôn1 trấn2 thành3 trung tâm4 tông môn3 thế gia2 căn cứ2 hắc thị1 cấm địa2; tổng 321 ô/187 khu), `ban_do_lon` (chọn ô lưới hợp lệ lúc trigger bằng băm xác định theo seed; cách mọi công trình ≥3 đơn vị ~90 km), `ngoai_ban_do` (đồ thị nhỏ riêng, không toạ độ, cửa vào là địa điểm ẩn trong khu thật).
- Hiển thị 3 mức: ẩn -> lộ_khoá (cần quyền vào) -> chọn_được; theo giai đoạn sự kiện/tin đồn/độ quen (NPC cũng thấy cùng luật). Có thể hết hạn (bí cảnh đóng sau N ngày).
- Sinh thái: bí cảnh/hang (núi, rừng, hoang mạc, băng, tuyết, đầm lầy…; 2.943 ô), di tích 3.405, căn cứ 2.821, thôn mới 1.790, đảo hoang 157; Vân Thủy ít bí cảnh (104), Phù Hải 12. 3 mẫu: mật thất dưới tàng kinh, bí cảnh sau thác, cố đô ngoài đại lục. Thử đề xuất 30 sự kiện trong khu + 12 bản đồ lớn (chưa chốt).
- Mở: chọn vị trí lúc trigger (đề xuất) hay lúc tạo ván (60:§6.1); khuôn nào nhận loại nào; nối đường cho khu sinh mới (57 §3). Lưu ý 68/70 nói "vị trí chọn lúc tạo ván" cho khu dự trữ -> lệch nhỏ với đề xuất 60.
### 5.2 Sự kiện C2 + hành động tại địa điểm — 65 — đề xuất, ĐÃ LÀM trong demo
- Bảng gán độc lập seed cho 20 thế lực C2: chức vụ -> địa điểm -> vai trò -> chính; 78% bước theo chức vụ, 22% theo vai trò. Trigger `dd_vao`: sự kiện kích khi người chơi VÀO đúng địa điểm; nếu cần chức vụ để vào thì bắt đầu ở cửa mở (Tri Khách/Ngoại Vụ) rồi bước 1 mời vào (bỏ qua quyền vào).
- 13 hành động địa điểm (66 địa điểm demo): chữa thương, nghỉ, mua thuốc, mua tin, nghe giảng (+0,3%, trần 5%), tu luyện (20% cảm ngộ; nơi hiểm có thể phản phệ), đấu tập, việc vặt, nộp phạt, xin gia nhập, thuê lò, hái thuốc/săn thú (30% gặp thú), thám hiểm. Mỗi hành động tốn giờ, thường 1 lần/ngày/địa điểm.
- Chưa: chỉ C2-01..04 có sự kiện trong demo; chức vụ để vào Chính điện chưa có; số liệu chỉ để thử.
### 5.3 Sự kiện chung gắn LOẠI địa điểm — 67 — đề xuất, ĐÃ LÀM
- `dd_loai` khớp chuỗi con id địa điểm; nếu khu có địa điểm đúng loại, hiện, công khai thì kích khi vào đúng loại đó; không có -> rơi về kích theo khu. 79 sự kiện chung đã gắn; 42 giữ kích theo đường đi/ngày/trận/thương. Luật: từ khoá tên -> bộ lọc khu (lĩnh vực, môi trường) -> địa tầng. Heuristic, chỉnh được bảng KW/LV/MT.
- Việc cần để ý: KD-N11 (đã chuyển sang mo_khu, xem 68).

## 6. BÍ CẢNH / VÙNG YÊU THÚ / KHU DO SỰ KIỆN SINH
### 6.1 Vùng yêu thú — 68:§2 — đề xuất, ĐÃ LÀM demo (6/23 vùng)
- 23 vùng (13 vô chủ, 10 trong nước): loài thú thật, bậc 1–5 (nấc tương đương 4/7/10/13/17), sinh thái, địa điểm con (vùng ngoài, điểm thu thập, ổ thú, vùng sâu, di tích), nguyên liệu, cảnh báo, nấc khuyến nghị. Quy tắc: yêu thú KHÔNG hoá hình, không phe, không bị thôn tính; vùng trong nước bậc ≤4, bậc 5 chỉ vô chủ. 7 khu sinh tự động nằm trong lõi vùng thú đã đẩy ra ngoài.
- Demo: khu loại Vùng yêu thú (nút đỏ + vòng bán kính); vào cảnh báo bậc/loài; yếu hơn 2 nấc báo rất nguy hiểm; hái/săn/thám hiểm đánh đúng loài + rớt nguyên liệu theo bậc. 17 vùng còn lại chưa nạp.
### 6.2 Khu do sự kiện sinh — 68:§1, 60 — ĐỀ XUẤT, 1 khu làm trong demo
- Chỉ có KS-KD-N11 (Làng tị nạn trong núi, thôn_moi T4, 373 ô hợp lệ): chọn ô theo seed lúc tạo ván (ẩn, không hiện); bước S4 `mo_khu` hiện khu, nối 2 khu gần nhất, dựng địa điểm theo khuôn thôn + 4 NPC thật. Thôn ẩn sinh sẵn (37 §4) vẫn bỏ.
- Chưa có sự kiện thật cho mật thất / bí cảnh / cố đô (3 mẫu ở 60).
### 6.3 Bí cảnh — 70:§4.3, §11.5, §11.8 (ngoài danh sách file được giao nhưng là thiết kế bí cảnh duy nhất) — ĐÃ CHỐT các điểm sau
- Là khu do sự kiện sinh (60): ô dự trữ ngoài bản đồ lớn hoặc cửa ẩn gắn vào khu thật; NHIỀU TẦNG (vùng ngoài, vùng sâu, di tích); có vé/giới hạn nấc/SỐ NGƯỜI TỐI ĐA CỨNG/thời hạn. Người chưa ra khi cửa đóng bị kẹt (chết hoặc mất vật); đóng rồi khu biến mất.
- Quy trình (ĐÃ CHỐT): xuất hiện -> 3 ngày chờ -> đến theo thứ tự để có tư cách (suất) -> người chưa có suất khiêu chiến người có tư cách đoạt suất (dùng hệ tỉ thí, không chết) -> đến giờ chọn tiến vào, mở vùng chi tiết hoặc "thế giới bên trong" (các điểm, mỗi điểm có khu nhỏ + hành động; dùng lại cấu trúc khu->địa điểm->hành động).
- Vật độc nhất mỗi bí cảnh (nhóm loại trừ BC-VAT); sau khi ra, người nắm vật bị truy sát. Biết cửa theo độ quen. BC-01 instance bằng khu dự trữ (mục tiêu demo của 70); BC-02 neo vùng thú có di tích; BC-03 cố đô gắn cốt truyện đại kiếp (pha P1 đại kiếp bật BC-03).
- BÍ CẢNH CÓ THỂ CHẾT (ĐÃ CHỐT 2026-11-21): mô phỏng như các sự kiện khác (NPC tự chọn hành động theo bộ chọn; lựa chọn quan trọng người chơi chọn, mô phỏng dừng hỏi); tỉ lệ chết mô phỏng ≈43% (t201) là mốc tham chiếu, chỉnh theo hạng cảnh giới/hạng bí cảnh sau.
- Gắn đột phá: nấc 16 "vào bí cảnh di tích võ đạo + kỳ trân dưỡng thần" (32:§3).
- Vẫn mở: tần suất/giãn cách thời gian (hành động bí cảnh dự kiến tốn nhiều thời gian); CHƯA có bí cảnh nào chạy trong demo; ảnh nền/icon bí cảnh (24 scene) đã vẽ và áp vào demo (TODO 2026-11-22), chỉ là hình.
### 6.4 Sự kiện địa phương — 68:§3 — đề xuất, ĐÃ LÀM
- 555 sự kiện/139 khu tự sinh (6 mẫu chung: thuế mùa, thú phá ruộng, người lạ bị thương, chợ phiên, tranh ruộng, lễ mùa; 7 mẫu theo lĩnh vực DP-*), gắn `dd_loai`, có lựa chọn đạo đức + 15 dấu ấn, hiệu ứng `tru_bac`. Demo nạp 178 sự kiện Đại Dực. Mở: mẫu mới 13, NPC cư dân khu mới còn "Dân làng".

## 7. MỞ KHOÁ THEO ĐẠI CẢNH GIỚI — KE-HOACH-MO-KHOA-DAI-CANH-GIOI.md
Nguyên tắc: mỗi đại cảnh giới mở 1 thanh/cơ chế trận + ô/hệ thống kĩ năng + hồi phục. Thức hải vẫn sức chứa chung; ô là chỗ cắm theo loại.
- ĐÃ CHỐT (2026-11-25): (1) trước Nội Tức không nội công, chiêu chỉ tốn thể lực; kĩ năng cũ kéo dài tới Nội Tức thì lúc vào Nội Tức sinh phần nội công; (2) công pháp nguyên tố KHÔNG học được trước Nội Tức; (3) giữ cả ô và thức hải, 2–3 ô ban đầu; (4) Uy Áp bị động ở Hóa Kình, Võ Ý ở Đại Tông Sư; (5) hồi phục theo số tạm n=3 ngày/m=6 giờ (Hóa Kình), a=1 ngày/b=2 giờ/x=3 ngày/y=12 giờ (Đại Tông Sư); (6) ngoại công Ngoại Luyện = tâm pháp hệ Vô thể chất/phòng ngự; trưởng thôn không bán tâm pháp.
- Bảng mở khoá (đề xuất, theo đại cảnh giới nấc): Phàm Phu(1): khí huyết+thể lực, không nội lực, 2 ô võ kĩ, 1 ô ngoại vật. Ngoại Luyện(2–4): Ám Thương (luyện quá sức giảm tạm tối đa), 3 ô võ kĩ, ngoại công 1 chính+2 phụ, ô dược dục, chỉ số Ngạnh công. Nội Tức(5–7): mở thanh Nội lực, công pháp nguyên tố, 1 ô tâm pháp chính, tương sinh/khắc, tẩu hoả nhập ma, 4 ô ngoại vật. Thông Mạch(8–11): Chu Thiên (hồi KH+nội lực mỗi lượt), +2 ô tâm pháp phụ, ngoài bản đồ tự hồi liên tục khi không thương, Linh Giác, tắc nghẽn kinh mạch khi xung thất bại. Hóa Kình(12–15): Thế (tích mỗi lượt -> tuyệt kỹ hoặc hoá giải 1 đòn), Uy Áp, Dung hợp võ học + ô võ học tự sáng tạo, Hoá giải/Phản chấn, Xuyên thấu nội tạng, điều tức (hành động mới), không gãy vũ khí. Đại Tông Sư(16–18): Võ Ý/Uy Áp so đầu trận, Vạn Pháp Quy Tông (bỏ xung khắc, nới ô), ô Di sản/Kỳ thư, Cảm Thiên, Ẩn Khí, thọ nguyên +200. Cực Cảnh(19): Thiên Mệnh/Nhân Quả, hợp nhất thành Đạo riêng (ngoài demo).
- ĐỀ XUẤT ĐANG CHỜ CHỐT (§7): (a) thiếu nội công vẫn ra chiêu, uy lực × (có/cần) tối thiểu 30%, hiệu ứng phụ chỉ khi đủ (demo đã làm: "thiếu NC vẫn ra chiêu yếu"); (b) tuyệt kỹ sinh từ kĩ năng tầng cao, hệ số ×2,5, chắc gây trạng thái, chỉ tung bằng Thế (tuyệt kỹ riêng/bí truyền để sau); (c) Thế tích khi đánh trúng/bị đánh, đầy tự chọn tuyệt kỹ hoặc hoá giải; (d) Võ Ý là đối chọi đầu trận, bên thua giảm chỉ số k lượt, có thể mất lượt đầu + sát thương xuyên phòng ngự tuyệt đối; (e) Cảm Thiên miễn phục kích, bóng tối/sương mù, nhìn thấu ẩn thân; (f) Ẩn Khí giấu cảnh giới (NPC đánh giá sai, Uy Áp tắt); (g) Uy Áp: trong trận giảm chỉ số địch thấp cảnh giới (trần ~30%), ngoài trận địch thấp hơn 2 đại cảnh giới bỏ chạy/NPC e sợ/cộng danh vọng; (h) KẾT TRẬN KHÔNG LẤY MẠNG: bỏ công tắc thu liễm, đánh tới khi một bên gục; bên gục chọn cầu xin/chịu chết/trả giá (bạc, vật, tin, thần phục), bên thắng chọn kết liễu/tha/nhận giá; kết liễu -> thù hận thế lực + dấu ấn; người chơi gục: địch chọn theo tính cách.

## 8. CÁC BƯỚC P0–P10 (KE-HOACH-THEM-HE-THONG.md; mục "Tiến độ" của file chỉ ghi tới P3, phần sau lấy từ TODO.md + git log)
Làm trong demo/ theo module demo/he/*.js (ĐÃ CHỐT). Thứ tự lõi: P0 -> P2 -> P1 -> P3 -> P4 -> P5.
- P0 Nền dữ liệu (data_he.js, tên cảnh giới 7 đại): XONG 2026-11-25.
- P1 Nhân vật: chỉ số + tư chất (he/nv.js): XONG.
- P2 Thương tích 3 bậc + y quán (he/thuong.js): XONG. (Còn: giá y quán trọng thương dải 1 = 60 bạc ngang vốn đầu.)
- P3 Kĩ năng học/lắp: bản đầu XONG (3 nguồn: Công Pháp Các, thầy truyền, cơ duyên; tu luyện 3 hành động; ngăn Kĩ năng phím K; làng T4 khởi đầu không có chỗ học).
- P4 Chiến đấu theo công pháp (he/chien.js, tran_ui.js): XONG bản đầu rồi chuyển sang MÔ HÌNH E (thời gian thực, 1 võ kĩ = đánh thường ×0,5, công pháp hồi chiêu riêng, tâm pháp tự buff, HP trận ×5,4/6,0/6,6; diễn lại ×1/×2/×4). Còn mở: độ khó (bộ hạ phẩm nấc 9 thua nặng, bộ thượng phẩm nấc 9 quá mạnh), tạm dừng chưa làm; ô ngoại vật + hộ thân chưa thấy ghi xong (cần kiểm lại).
- P5 Đột phá thật (he/dot_pha.js, tab Đạo tu + Cảnh giới): XONG (tích luỹ, cổng chặn, tỉ lệ, rủi ro, mua thuốc; nấc 19 để sau); tốc độ tích luỹ bot ngẫu nhiên ~0,5–0,8/ngày, chờ người dùng thử chỉnh.
- P6 Kinh tế: cửa hàng/túi/thú cưỡi: CHƯA XONG rõ (TODO ghi sinh_hoat.js có mua-bán-rèn nguyên liệu, chợ làng; thi_truong.js 4 hàng; chưa thấy túi 10 ô/nhẫn/thú cưỡi hoàn tất).
- P7 Chế tác luyện đan/rèn đúc: CHƯA (demo mới có thuê lò ra Thuốc cầm máu; sinh_hoat.js có "rèn" nguyên liệu, chưa thấy hệ chế tác đủ).
- P8 Thông tin 3 nguồn + bản đồ 4 tầng: CHƯA rõ (có mua tin, dò hỏi, sương mù 2 tầng, tin giá ở thi_truong).
- P9 Mô phỏng tốn phí + tu luyện: ĐANG làm (sinh_hoat.js: phí một lần theo cảnh giới, chế độ "Đến khi gục", tối đa 1 lần/ngày chốt, mô phỏng theo hướng/tag, báo cáo); chưa thấy chọn 7 hình thức tu luyện + che mờ 3 mức.
- P10 Nhiệm vụ + cấp bậc thế lực giai đoạn 1: CHƯA (chỉ "Làm việc vặt").
- Đã chốt thêm 2026-11-25: Sổ thiên cơ = "hệ thống" (thực thể trong truyện) với 6 tab (Nhật ký, Tin tức, Việc đã làm, Đạo tu, Nhiệm vụ, Nơi đã biết); mô phỏng giá tăng theo cảnh giới, tối đa 1 lần/ngày; dữ liệu vat_pham_tien_trinh/thu_cuoi/khung kĩ năng duyệt luôn; chiến đấu theo hệ công pháp + ngũ hành, KHÔNG đặt mục tiêu tỉ lệ thắng cứng, nhân vật "xịn" có nhiều/tốt công pháp hơn cùng cảnh giới.
- Bổ sung sau (TODO 2026-11-26): an_y.js (tính cách người chơi; mỗi NPC có chú ý/nghi ngờ/thèm muốn/thù hận; NPC tự ra tay), thi_truong.js (4 hàng, sóng giá/26 ngày), sinh_hoat.js. Chờ chốt thứ tự sửa lỗi ở BAO-CAO-LOI-2026-11-26.md.

## 9. M1–M6 (KE-HOACH-MO-KHOA §4)
- M1 Khung mở khoá `CG.mo(n)` + tab Cảnh giới (he/mo_khoa.js): XONG.
- M2 Phàm Phu–Nội Tức (ô võ kĩ/ngoại công/tâm pháp, khoá nội lực, trưởng thôn, tẩu hoả nhập ma): XONG (cùng P5). Sau mô hình E còn 1 ô võ kĩ (MK.diTru).
- M3 Thông Mạch (Chu Thiên trong trận + hồi ngoài bản đồ 3%/giờ, Linh Giác, tắc nghẽn; he/thong_mach.js): XONG, kiểm trình duyệt OK.
- M4 Hóa Kình (Thế, Uy Áp, điều tức, hồi phục theo bậc thương): CHƯA (đề xuất chi tiết ở §7).
- M5 Đại Tông Sư (Võ Ý đối chọi đầu trận, Vạn Pháp Quy Tông): CHƯA.
- M6 Dung hợp võ học + Di sản/Kỳ thư: CHƯA (hệ thống lớn, có thể sau demo).
- Còn chờ chốt: các đề xuất §7 ở mục 7 trên, nhất là "kết trận gục/tha/kết liễu".
