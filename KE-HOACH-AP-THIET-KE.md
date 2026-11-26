# Kế hoạch áp thiết kế vào game (demo/) — 2026-11-26

> Tại sao có file này: thiết kế đã rất chi tiết (nhật ký `thiet-ke.md` 48 vòng, 81 tài liệu `the_gioi/` ~825 KB) nhưng nằm rải rác, vòng sau hay đảo vòng trước, nên mỗi lần áp vào demo lại thành bản rút gọn hoặc tự chế số.
> Cách sửa: **không thiết kế thêm**; gom thiết kế thành bản "quy tắc hiện hành" (`tong_hop_thiet_ke/`), rồi áp **từng bước nhỏ** theo thứ tự dưới đây.

## 0. Tài liệu tra cứu (đọc trước mỗi bước)
| File | Nội dung | Cách dẫn trong kế hoạch |
|---|---|---|
| `tong_hop_thiet_ke/A_thiet_ke.md` | 122 cơ chế trạng thái cuối của `thiet-ke.md` (game/ cũ) + mục "Đã bỏ / bị thay" | `A#33` = mục 33 |
| `tong_hop_thiet_ke/B_the_gioi_he_thong.md` | thế lực, tag/tính cách, mô phỏng & tự hành, thông tin, đồ sát, thương tích, kinh tế, sự kiện, đại kiếp | `B§3` = nhóm 3 |
| `tong_hop_thiet_ke/C_the_gioi_ky_nang.md` | kĩ năng, đột phá, chế tác, vật phẩm, cơ duyên, địa điểm, bí cảnh, mở khoá, P0–P10, M1–M6 | `C§6.3` |
| `tong_hop_thiet_ke/D_demo_hien_co.md` | demo/ đang có gì, mỏng chỗ nào, cản trở khi nhân bản thế giới | `D§12` |

Bản tổng hợp do máy đọc lại, **gốc vẫn là file nguồn** ghi trong từng mục (`thiet-ke.md` Vòng N, `the_gioi/NN §x`). Bước nào dùng số thì mở đúng mục gốc kiểm lại trước khi code.

## 1. Quy tắc làm
1. Mỗi bước ≤ 1 ngày làm, một mục tiêu, kiểm được. Không gộp bước.
2. Trước khi code: mở đúng các mục nguồn của bước. Làm theo cơ chế + số đã chốt; chỗ thiết kế để trống thì đặt số tạm vào `CF` và ghi "tạm".
3. Gặp mâu thuẫn giữa nguồn, hoặc demo khác nền tảng thiết kế → **dừng hỏi**, không tự chọn.
4. Xong bước: bot (`demo/bot_chay.html`) không lỗi JS + kiểm trình duyệt phần có giao diện; ghi 1 dòng `TODO.md`; đánh dấu ✅ ở bảng tiến độ (mục 5) kèm file code.
5. Không thêm cơ chế ngoài thiết kế. Ý mới ghi vào mục 6 "Để sau", không làm.

## 2. Đã chốt (không bàn lại)
- **Mô phỏng luôn là bản độc lập với thực tại** (2026-11-26): như nghe "radio tương lai" rồi nhận thưởng. Chạy trên bản sao thế giới, thực tại không đổi (A#1, A#9, B§3 mục 31).
- Trong mô phỏng: ngoài sự kiện/bí cảnh thì **không có lựa chọn**, nhân vật tự hành theo tag như NPC (the_gioi/31, 33 §2). **Sự kiện và bí cảnh: dừng cho người chơi chọn lựa chọn quan trọng** (55 §3, 70 §11.8).
- Chết trong mô phỏng không giảm thưởng; không kiếm bạc từ mô phỏng (A#9, Vòng 12, 27). Xem thêm Q1–Q8 ở mục 3.
- Mô phỏng: giá tăng theo cảnh giới, tối đa 1 lần/ngày (KE-HOACH-THEM-HE-THONG, 2026-11-25).
- Các chốt cũ trong `KE-HOACH-THEM-HE-THONG.md` và `KE-HOACH-MO-KHOA-DAI-CANH-GIOI.md` §6 vẫn giữ.
- **Hành động theo công thức tag, áp lực trên tag (cách A, 2026-11-26):** tag là bộ cố định (tính cách, thân phận, mục tiêu…); hành động bổ sung dần, mỗi hành động = một công thức tag xác định. Mỗi người có vài tag chính + nhiều tag phụ, mỗi tag có tốc độ tăng áp lực riêng; làm một hành động thì giảm áp lực các tag trong công thức theo hệ số. Dựng bộ tính cách trước, rồi dựng hành động.

## 3. Câu đã chốt (người dùng, 2026-11-26)
| # | Câu hỏi | CHỐT |
|---|---|---|
| Q1 | Thị trường có biến động giá không? | **Không.** Giá cố định như `the_gioi/36 §4.1`. Ở bản game cũ giá biến động vì map nhỏ; map lớn thì đầu cơ mất ý nghĩa. Có thể thêm sau nếu kinh tế người chơi khó phát triển → G7 chuyển sang "Để sau"; gỡ `he/thi_truong.js`. |
| Q2 | Trong bản sao, sự kiện mới có được kích hoạt không? | **Có**, để mô phỏng đúng với thực tế. |
| Q3 | "Lựa chọn quan trọng" là gì? | **Mọi lựa chọn khi game yêu cầu chọn** (bước lựa chọn của sự kiện/bí cảnh, kẻ ra tay đòi chọn cách đáp…). Việc đi lại giữa địa điểm thì nhân vật tự đi theo tag hoặc ngẫu nhiên. |
| Q4 | Độ dài mô phỏng | **Thử nghiệm trước.** Nếu áp lực sinh tồn trong mô phỏng đủ lớn thì cho mô phỏng chạy tới khi chết. Nếu quá dễ thì nghiên cứu giới hạn thời gian theo cảnh giới. |
| Q5 | Cái giá mô phỏng | **Chỉ bạc + tâm lực.** Khí vận chỉ giảm bên trong mô phỏng, không ảnh hưởng thực tế. Không thêm đạo tâm. |
| Q6 | Theo giờ hay theo ngày | **Theo giờ** (như người chơi). Báo lại nếu có vấn đề hiệu năng. |
| Q7 | Tính cách người chơi | **Theo xuất thân.** Giao diện tạo nhân vật để sau (không phải core). NPC lên bộ 28 tính cách theo 29 §4. |
| Q8 | Thưởng có nhỏ lại không | **Trước mắt không giảm**; cân nhắc nếu quá dễ. Đột phá trong mô phỏng **không dùng đan** thì nhận thẳng cảnh giới đó (thay vì thưởng tu vi). |

## 4. Các bước (theo thứ tự phụ thuộc)

### G0 — Nền để chạy bản sao (bắt buộc trước G1)
- **G0.1 Chụp/khôi phục thế giới.** Nguồn: D§19. Làm `demo/he/the_gioi.js`: `TG.chup()` / `TG.khoiPhuc()` gồm S, NPCS, REL, R.v, NPC_SEED, TEN_USED, khu ẩn đã mở (tái dùng `LUU.snap/load` bỏ DOM). Xong khi: chụp → chạy 10 ngày → khôi phục cho S giống hệt (so JSON).
- **G0.2 Chế độ ngầm (headless).** Nguồn: D§19 mục 6. Cờ `TG.ngam`: `render/log/toast` không chạm DOM, `LUU.save` không chạy, `TT.chet` không dựng overlay, log ghi vào bộ đệm. Xong khi: chạy 30 ngày ngầm không đổi màn hình, ô tự lưu không đổi.
- **G0.3 Sự kiện không đột biến dữ liệu gốc.** Nguồn: D§19 mục 4. `S.dang` giữ `id` + trạng thái riêng (tien_do, qh_gan), không `Object.assign` vào TOAN; `moKhu` dựng lại được từ `S.khu_an`. Xong khi: lưu/tải giữa sự kiện vẫn đúng; bản sao mở khu không rò sang thật.
- **G0.4 Số ngẫu nhiên theo ngày.** Nguồn: A#2 (V19b/c). Các hệ thế giới (npcSim, npcXH, tinLan, thuTrigger, thị trường) dùng `hash(seed, ngày, kênh, thứ tự)` thay `rnd()` chung; trận vẫn dùng rnd riêng. Xong khi: cùng hành động thì thực tại và bản sao khớp 100% ngày 1–3.

### G1 — Mô phỏng độc lập ("radio tương lai")
- **G1.1 Chạy trên bản sao.** Nguồn: A#1, A#3, B§3 (31 §1). `MP.chay()`: chụp → bật ngầm → chạy (Q4: bản đầu chạy tới khi chết, có trần an toàn kĩ thuật) → lấy báo cáo → khôi phục. Nhân vật trong bản sao hành động **theo giờ** (Q6), sự kiện mới được kích hoạt (Q2); đo thời gian chạy, chậm thì báo. Thực tại chỉ đổi: bạc + tâm lực (Q5) và thưởng đã chọn. Thay `SH.bat/ngay/xong` (thời gian thật). Xong khi: sau mô phỏng ngày, bạc, NPC, HP thật không đổi (trừ phí).
- **G1.2 Khí vận nội bộ + thiên đạo phục kích.** Nguồn: A#6, A#7 (V10, V11, V19c, V22). Parabol `Pmax×(ngày/độ sâu)²`, 3 ngày đầu không trừ, phục kích nền 0,5%/ngày; chỉ trong bản sao. Khí vận thật không đổi (Q5). **Thử nghiệm Q4:** đo số ngày sống trung bình theo nấc; nếu sống quá lâu (quá dễ) thì đề xuất giới hạn thời gian theo cảnh giới rồi hỏi.
- **G1.3 Báo cáo.** Nguồn: A#12, A#11 (V22c, V42, V46). Diễn biến có giờ + nơi; gộp việc lặp; dòng quan trọng in đậm; tin thị trường ghi đúng ngày đỉnh. Giữ lớp phủ đồng hồ hiện có làm phần "đang nghe".
- **G1.4 Tin vào Sổ thiên cơ.** Nguồn: A#10, A#24. Tin từ mô phỏng luôn đúng, tự vào sổ với trạng thái mới/đang/đã qua. (Cần G4.1 tin có cấu trúc — làm G4.1 ngay trước bước này.)
- **G1.5 Thưởng chọn một.** Nguồn: A#9 (V12, V30, V36b, V46, V48) + Q8. Tích luỹ đột phá, thuần thục kĩ năng, kĩ năng học được trong mô phỏng, cảm ngộ. Nếu trong mô phỏng **đột phá không dùng đan** thì nhận thẳng cảnh giới đó (thay thưởng tu vi). Không có bạc. Chết vẫn nhận đủ, **không giảm thưởng** (cân nhắc lại nếu quá dễ).
- **G1.6 Cái giá.** Nguồn: A#4 (V19, V42) + Q5. Bạc theo đại cảnh giới + tâm lực (V41: 20% tâm lực), tối đa 1 lần/ngày. Không đạo tâm, không trừ khí vận thật.
- **G1.7 Dọn bản cũ.** Bỏ hướng mô phỏng thời gian thật, `SH.apLuc` chạy thật, nút 3/7/14/30. Gỡ `he/thi_truong.js` (Q1) và các chỗ gọi TTR (an_y.js, sinh_hoat.js nghe ngóng). Giữ phần sinh hoạt ngoài mô phỏng (ăn ở, nhà, chợ nguyên liệu, rèn).

### G2 — Bộ chọn hành động theo tag (dùng chung NPC và nhân vật trong mô phỏng)
- **G2.1 Công thức chọn.** Nguồn: B§3 (33 §2). `điểm = nền_tính_cách × (1 + áp_lực) × bối_cảnh + nhiễu`; áp lực tăng ∝ nền, được chọn còn 40%, có trần; bối cảnh (HP thấp, bị truy, bị thương) át áp lực. Thay `npcSim` và `SH.chonViec`. Xong khi: đo 100 NPC × 365 ngày — cùng tính cách cùng "gu", khác lịch.
- **G2.2 Bộ tính cách (làm trước).** Nguồn: B§2 (29 §4, §6, §8) + chốt cách A. Phân tích thừa/thiếu của bộ 28 khi tính cách là tag sinh áp lực cho hành động hằng ngày; bổ sung trục còn thiếu; hồ sơ tag chính/phụ; bộ sinh theo thân phận + phe; người chơi theo xuất thân (Q7; thợ rèn); thay 8 tính cách tạm của demo và tính cách bốc ngẫu nhiên của an_y.js. Tài liệu: the_gioi/75.
- **G2.3 Dựng hành động.** Chốt cách A. Bảng hành động × công thức tag (hằng ngày + tự hành 29 §6); nền hành động = Σ hệ số × trọng số tag của người đó; áp lực trên tag, tốc độ tăng theo trọng số tag; chọn hành động thì giảm áp lực các tag theo hệ số. Bộ chọn he/chon.js đọc công thức. Đo lại 100 NPC × 365 ngày.
- **G2.4 Kho tag mô phỏng + hướng = tag mạnh.** Nguồn: 31 §2. Hướng = tăng tốc áp lực tạm thời cho tag; hướng cũ = preset; thêm tag theo thế lực/vai trò khi có G10.
- **G2.5 Biết tính cách khi đủ quen.** Nguồn: 29 §5.1, §5.7. NPC chưa quen chỉ hiện "đoán"; người chơi không thấy tính cách thật nhờ hệ thống.
- **G2.6 NPC hành động có hệ quả.** Nguồn: D§7 (nay `p.hanh` chỉ là nhãn). Tối thiểu: tu luyện → nấc NPC tăng chậm; bị thương → tới y quán (36 §3.1); làm việc → bạc NPC. Cần cho G5 (kẻ ra tay mạnh dần) và G1 (bản sao có thế giới sống).

- **G2.7 NPC phát triển (thêm 2026-11-26, làm trước G3.1).** Nguồn: A#68, A#69, A#54 + đề xuất 2026-11-26. Cùng một bộ luật cho người chơi và NPC (29 §5.7): ngộ tính là chỉ số từng người, phân bố không đều (đa số thường, ít thiên kiêu ở tông môn tinh anh / thế gia; người chơi thợ rèn thường hoặc hơi thấp); NPC có lợi thế cấu trúc (sư phụ, tài nguyên tông môn, thời gian, 2 hành động/ngày), người chơi có lợi thế hệ thống (mô phỏng). Gồm: ngộ tính/thiên tư · NPC học công pháp thật (A#69; nguồn tông môn / sư phụ / mua) · tình trạng NPC (A#68) · NPC đi bí cảnh, nhặt cơ duyên, tranh với người chơi · đo đường cong cảnh giới theo thời gian: người chơi không/có hệ thống, NPC thường, thiên kiêu (33 §4). Thiết kế: the_gioi/77 (C1–C5 đã duyệt 2026-11-26). **G2.7e (chốt 2026-11-26, the_gioi/77 §6):** giảm mạnh hệ số tu luyện gốc người chơi; thưởng mô phỏng vào kho hấp thụ — chủ động (tĩnh toạ chọn số giờ) và bị động (cộng khi tu luyện); hệ số hấp thụ ∝ hệ số tu luyện (tăng theo công pháp, tâm pháp ×T); mô phỏng tiếp thì bỏ thưởng cũ; học công pháp mới (mọi nguồn) tốn thời gian theo điểm lĩnh ngộ / cấp độ công pháp ÷ hệ số hấp thụ; lĩnh ngộ công pháp tương tự. Thứ tự: G2.7a → b → c → e → d (đo cuối).
### G3 — Sự kiện và bí cảnh trong mô phỏng
- **G3.1 Sự kiện trong bản sao.** Nguồn: 55 §3 + Q2, Q3. Bước không cần quyết định thì tua; **mọi lúc game yêu cầu chọn** (Q3) thì dừng nghe radio, hỏi người chơi, chọn xong chạy tiếp. Đi lại giữa địa điểm: tự đi theo tag hoặc ngẫu nhiên. Dừng cả khi máu thấp/trọng thương.
- **G3.2 Bí cảnh BC-01 bản đầu.** Nguồn: C§6.3, B§8 (70 §4.3, §11.5, §11.8). Khu dự trữ từ đầu ván → xuất hiện → chờ 3 ngày → suất vào (số người tối đa cứng; đoạt suất bằng tỉ thí không chết) → vào thế giới bên trong (khu → địa điểm → hành động, dùng lại cấu trúc có sẵn), nhiều tầng, thời hạn, kẹt khi đóng cửa, vật độc nhất (người nắm bị truy sát). Có thể chết.
- **G3.3 Bí cảnh trong mô phỏng.** Như G3.1: NPC tự chọn theo bộ chọn, lựa chọn quan trọng hỏi người chơi. Đo tỉ lệ chết so mốc ≈43%.

### G4 — Thông tin
- **G4.1 Tin có cấu trúc.** Nguồn: A#10, A#18, A#24, D§14. `S.tin` thành `{khoá, giá trị, ngày, nguồn, trạng thái}`; tin đồn ngoài đời có tầm (V26c: biến cố trong 6–10 ngày tới) và có thể sai ±; tin mô phỏng luôn đúng. Sổ thiên cơ hiện mới/cũ/gạch.
- **G4.2 Nguồn tin theo người.** Nguồn: A#20 (tipVisit), B§4 (11 §4). NPC biết chuyện, đủ thân thì tự báo; quán/khất cái/người bán tin có độ tin và độ trễ khác nhau.

### G5 — Chú ý, nghi ngờ, thèm muốn, ác ý (thay `he/an_y.js`)
- **G5.1 Chú ý theo từng NPC.** Nguồn: A#33, A#35 (V30, V35, V45). `n.att`: đột phá đại +18, tiểu +7 (quy về 19 nấc: sang đại cảnh giới = "đại"); gần ×1 / quen ×0,7 / lạ ×0,4; tính cách ×1,2–1,5; dồn dập trong 12 ngày ×1,35/bước (tối đa ×2,4); phai `0,9×độ dai/(1+att/25)`.
- **G5.2 Tiến nhanh gây chú ý.** Nguồn: A#34 (V43). Ngưỡng 7%/ngày (quy về tích luỹ đột phá của demo); công pháp lên tầng không tính.
- **G5.3 Nghi ngờ, thèm muốn tính tại chỗ.** Nguồn: A#36 (V44). `susOf`, `covOf` + `susX/covX`.
- **G5.4 Độ nóng + kẻ đứng sau.** Nguồn: A#37, A#38. `heatOf`, `pickSponsor` (ác ý − kiềm chế, × tỉ số sức mạnh).
- **G5.5 Ba kiểu ra tay đầu + chuỗi.** Nguồn: A#39, A#40. Chặn đường thách đấu, cướp, thích khách; báo trước 1 ngày (vào Sổ thiên cơ → mô phỏng nghe được); né được thì đợt sau mạnh hơn (+1 nấc, tối đa 4 đợt); kết thúc khi hoà giải / báo quan / đánh bại kẻ đứng sau.
- **G5.6 Năm kiểu còn lại.** Rò xét, đòi bảo kê, uy hiếp, vu oan, bỏ độc.
- **G5.7 Nghi ngờ & lấp liếm.** Nguồn: A#41 (V45). ≥38 tới dò hỏi: lấp liếm / thú thật / khoe; ≥60 + tính xấu → phát động chuỗi.
- **G5.8 Kết trận: giết / tha / bồi thường.** Nguồn: A#98 (V29) + KE-HOACH-MO-KHOA §7h (đang chờ chốt — hỏi trước bước này).

### G6 — Thể hiện thực lực
- **G6.1** Nguồn: A#45–48 (V36, V45). Thu liễm / bình thường / phát lực / uy áp; `shown` chỉ tăng; lộ thực lực khi phát lực, giao thủ, tin đồn, tự khoe; nối vào chú ý (G5.1) và Uy Áp (M4).

### G7 — Thị trường biến động — ĐỂ SAU (Q1: giá cố định; chỉ làm nếu kinh tế người chơi khó phát triển)
- **G7.1 Giá tất định theo ngày + biến cố.** Nguồn: A#25, A#26 (V19, V28, V29, V31). 3 hàng gạo/dược liệu/sắt; giá = hàm của ngày + biến cố định sẵn + nhiễu ±15% + sốc 7%; chênh 4%; mua tối đa 400 bạc/ngày (quy theo dải giá); kho 60/loại; hàng chợ có hạn; trượt giá.
- **G7.2 Tin giá từ mô phỏng.** Nguồn: A#11. Ghi ngày đỉnh; đầu cơ theo tin → nghi ngờ/thèm muốn (G5).
- **G7.3 Bán tin.** Nguồn: A#28 (V28). Mỗi tin 1 lần, 1 tin/ngày, thái độ người mua, rò rỉ, người mua tin giá thì cạnh tranh.
- **G7.4 Vay bạc.** Nguồn: A#29.

### G8 — Thân phận (tags)
- **G8.1** Nguồn: A#53 (V28), B§2 (28 §7). Thân phận người chơi + NPC; `tagFx` chỉ khi có cơ chế dùng (28 §7.2); `tagRel` nhân ảnh hưởng và lan truyền.

### G9 — Xã hội NPC
- **G9.1 Quan hệ từng cặp + độ quen.** Nguồn: A#57 (V38, V39). `a` hảo cảm / `h` thù hận mỗi cặp, thù phai 0,6/ngày. **Ghi chú 2026-11-26 (đừng quên):** hiện demo tính cách gần như KHÔNG gây hợp/khắc giữa NPC — quan hệ NPC–NPC là nhãn gán lúc tạo thế giới (`REL`), `npcXH` chỉ có luật "hai người hiếu thắng gặp nhau → thù", còn lại gần như luôn thành bạn. Bước này phải: dùng bảng `DATA_HE.tinh_cach.hop_khac` (65 cặp = traitRel game cũ + 29 §7, gom ở G2.3) theo kiểu `traitCompat` của game cũ (Σ hệ số cặp × trọng số tag hai bên, dùng `tag_w` chính/phụ của G2.2) + hợp/khắc thế lực (`facRel`, cùng thế lực +0,5); mỗi lần gặp cộng hảo cảm / thù hận theo độ hợp × độ quen (`f`); ái kỷ ghét kẻ cảnh giới cao hơn; thay luật cứng trong `npcXH`. Xem the_gioi/76 §4. **Gộp thêm (chốt 2026-11-26): tách "quen" và "biết" tính cách + lan truyền.** `quen` = tiếp xúc trực tiếp (độ tin, nhờ vả, chịu kể); `biết` = hiểu tính cách từng tag kèm độ chắc + nguồn, có thể có mà không quen. Nguồn biết: trực tiếp (quen đủ) · qua mối quan hệ (A kể về X: độ chắc theo quan hệ A–X, giảm mỗi bước; A chịu kể tuỳ hảo cảm/quen với người chơi + tính cách A) · tiếng đồn từ việc NPC làm (cần G2.6). Hiển thị 3 mức: biết / nghe nói (theo A, vào Sổ thiên cơ, sai thì gạch khi gặp trực tiếp) / đoán. Kẻ thù kể có thể bôi xấu, người âm hiểm nói sai. Đối xứng: NPC cũng suy ra tính cách người chơi từ việc làm + lời kể. **Chốt 2026-11-26:** không có NPC tìm đến chỉ để kể tính cách; "biết" tăng trong nền chỉ khi gắn với hành động người chơi đang làm + lọc NPC liên quan, ghi vào sổ không bật thông báo, có trần/ngày; NPC tìm đến (G9.2) chỉ khi tin tính cách đi kèm hệ quả (cảnh báo kẻ đang nhắm mình, giới thiệu thầy hợp); kênh chính là hành động "dò hỏi về X" (29 §5.6) khi người chơi cần. **Còn mở:** có kể nhầm vô tình không.
- **G9.2 NPC tìm đến.** Nguồn: A#60, A#62. Trò chuyện, biếu quà, nhờ vả, chỉ điểm (`guideVisit`), rủ uống rượu, đe doạ.
- **G9.3 NPC gây chuyện với nhau.** Nguồn: A#59, A#63, A#64. Thách đấu, trộm và phản ứng theo tính cách, nha môn bắt.

### G10 — Phần còn dở của kế hoạch cũ (giữ thứ tự cũ)
- Kinh tế giá cố định theo `the_gioi/36` (B§7): cơ sở bán, thu mua 50%, ngoài chuyên môn −10%, cống hiến/bạc.
- P6 túi 10 ô + nhẫn + thú cưỡi (B§7, 39); P7 chế tác đan/rèn thật (C§2.3); P8 bản đồ 4 tầng (B§4, 11 §4); P10 nhiệm vụ + cấp thế lực GĐ1 (B§1.2, 1.4); M4 Hóa Kình, M5 Đại Tông Sư (C§7, cần chốt §7).

**Thứ tự đề xuất:** G0 → G4.1 → G1 → G2 (gồm G2.7) → G3.1 → G5.1–5.5 → G3.2–3.3 → G5.6–5.8 → G6 → G8 → G9 → G10 (G7 để sau).

## 5. Tiến độ
| Bước | Trạng thái | File code | Ghi chú |
|---|---|---|---|
| G0.1 | ✅ 2026-11-26 | `demo/he/the_gioi.js` (TG.chup/khoiPhuc/van), nạp sau luu.js | snapshot ~490 KB; khôi phục 5 ms; 10 ngày thế giới 16 ms; kiểm 3 ca (10 ngày; sự kiện + mở khu ẩn; chạy lại tất định) đều khớp |
| G0.2 | ✅ 2026-11-26 | `demo/he/the_gioi.js` (TG.batNgam/tatNgam/chayNgam, TG.buf), `demo/luu.js` (save bỏ qua khi TG.ngam) | 30 ngày + sự kiện + trận + chết trong ngầm: 0 thay đổi DOM, ô tự lưu giữ nguyên, 21 ms |
| G0.3 | ✅ 2026-11-26 (subagent sonnet + kiểm lại) | `demo/demo.js` (TOAN_ID, evCua, evDang; S.dang = {id, step, queue, bat, tien_do, qh_gan}), `luu.js` (chuyển save cũ có S.dang.ev), `he/the_gioi.js` (bỏ vá TOAN), `he/sinh_hoat.js`, `ui/hoi_thoai.js`, `ui/ngan_keo.js`, `bot.js` | sửa thêm lỗi sót `devCua(d)` ở SH.evNgay; kiểm: TOAN không bị ghi, lưu/tải giữa sự kiện, save cũ, bỏ sự kiện hoàn tác, bản sao khớp, mô phỏng theo sự kiện + lặp lại; bot 60 ngày 0 lỗi |
| G0.4 | ✅ 2026-11-26 (subagent sonnet + kiểm lại) | `demo/he/rng.js` (rK/rKint/rKpick theo seed+ngày+kênh+khoá+thứ tự, bộ đếm S._rk; rS dãy riêng mô phỏng; móc RNG.lech/hatLech cho G1.2), nạp sau demo.js; đổi nguồn số ở tinLan, ghiTin, npcXH, npcSim, thuTrigger, AY.chon, TTR.tinGia, SH | kiểm: 2 nhánh (đứng yên / đánh 10 trận + đi nút khác) thế giới NPC khớp 5/5 ngày; chạy lại tất định; lưu/tải; bot 60 ngày 0 lỗi. Để G1/G2: AY.tuChon, chonViec, chonLC → rS() |
| G1.1 | ✅ 2026-11-26 | `demo/he/mo_phong.js` (MP.chay/kiem/phi/html; nạp sau the_gioi.js), `he/sinh_hoat.js` (ngăn Mô phỏng gọi MP), `index.html` | trừ phí thật (bạc SH.phi tạm + 20% tâm lực) → chụp → ngầm → vòng theo giờ (thức 16 h, việc theo SH.chonViec + đi tới nơi làm trong khu, sự kiện kích hoạt thật, tua bước không cần chọn) → dừng khi chết / lựa chọn / kẻ tìm tới / máu thấp trong sự kiện / trần 400 ngày / 6 s → khôi phục; báo cáo S.mp_bao + S.mp_ls (12). Kiểm: thế giới sau mô phỏng chỉ lệch bạc/tâm lực/báo cáo; ô lưu không đổi; đang có sự kiện giữ nguyên; ~2,5–5 ms/ngày (400 ngày ≈ 2 s); bot 60 ngày 0 lỗi |
| G1.2 | ✅ 2026-11-26 | `demo/he/mo_phong.js` (MP.TD, thienDao, MP.sau; tuỳ chọn đo `o.do`) | theo heavenTick0 bản cũ: 3 ngày đầu không trừ; pen = min(pmax+10, pmax×((ngày−3)/(sâu−3))² + 25×mạnh lên), pmax = 0,5×(55−3cg), sâu = 20×1,55^cg (cg = đại−1, tạm); RNG.lech = 0,5×(pen/(pmax+10))²; khí vận <50 → hảo cảm NPC giảm; phục kích (0,5%+5%×mạnh lên) qua badRoll theo khí vận, thua = chết. Chưa áp: xáo sức/sĩ khí NPC (NPC demo chưa có sức liên tục). Đo Q4 (12 lần/nấc, bỏ qua lựa chọn): nấc 1 sống 15–203 ngày (trung vị ~27, sâu 20); nấc 3: 28–46 (sâu 20); nấc 5: 32–127 (sâu 31); nấc 8: 50–400 (sâu 48, 9/12 chết); nấc 12: 35–170 (sâu 74) → áp lực đủ, giữ "chạy tới khi chết". Khí vận thật không đổi; bot 60 ngày 0 lỗi |
| G1.3 | ✅ 2026-11-26 (subagent sonnet + kiểm lại) | `demo/he/mo_phong.js` (baoCao, moLC, MP.html, MP.nghe), `he/the_gioi.js` (buf có node/dd), `he/sinh_hoat.js` (nút bắt đầu → MP.chay + MP.nghe) | diễn biến theo canh giờ + nơi; gộp "(lặp N lần trong ngày)"; 7 ngày đầu chi tiết (≤14 dòng), sau đó chỉ dòng đậm (a/b/►); khối "Kết quả mô phỏng"; dừng ở lựa chọn ghi chuyện + các lựa chọn; "Các lần trước" (≤12); lớp phủ "Đang nghe" phát lại báo cáo (~8 s, Nhanh hơn/Bỏ qua). Sửa thêm: trần 400 dòng giữ 150 đầu + 250 cuối (bản subagent cắt mất ngày chết); phát lại 150 ms/dòng quá lâu → tự co. Báo cáo 7–11 KB; bot 60 ngày 0 lỗi. Tin thị trường bỏ (Q1) |
| G1.4 | ✅ 2026-11-26 | `demo/he/mo_phong.js` (gomTin trong bản sao trước khi khôi phục, vaoSo), `ui/ngan_keo.js` (nhãn nguồn mo_phong: "mô phỏng" thay "tin đồn") | tin vào sổ với nguon 'mo_phong', ro=true, tối đa 10/lần: sự kiện xảy ra (ngày + nơi, khoá mp_ev:id), kẻ tìm tới ở chỗ dừng (mp_ay:npc), tin sinh trong bản sao (chứng kiến/lan truyền có ngày → tự gạch khi qua; tin dò hỏi không hết hạn; tin lan từ nơi xa ≤3; bỏ trùng; bỏ tin giá — Q1). Lần sau chạy qua ngày đó mà sự kiện không xảy ra → gạch kèm "mô phỏng sau (hướng): không xảy ra" (A#10 gone). Không ghi thiên đạo phục kích (chuyện riêng của mô phỏng). Bot 60 ngày 0 lỗi |
| G1.5 | ✅ 2026-11-26 | `demo/he/mo_phong.js` (tuDP: bản sao tự đột phá khi tích luỹ đầy + qua cổng chặn, không dùng đan; thuongTu/hieuLuc/MP.nhan; khối "Thưởng (chọn một)"; MP.kiem chặn mô phỏng mới khi chưa chọn thưởng), `he/sinh_hoat.js` (data-mpth), `bot.js` (trọng số nút thưởng) | chốt: tự đột phá (người dùng 2026-11-26). Thưởng: cảnh giới (mỗi lần thành = 1 bước, tối đa 1 đại cảnh giới; có thì không có tích luỹ) · tích luỹ (đỉnh đạt được ở nấc cũ, trần 100) · thuần thục · từng kĩ năng học được. Còn: "cảm ngộ bình cảnh nhỏ" chưa làm (cần Tụ linh đan, demo chưa có); bản sao kẹt ở nấc 4→5 nếu chưa có tâm pháp (cổng chặn) |
| G1.6 | ✅ 2026-11-26 | `demo/he/mo_phong.js` (MP.phi = 28×1,55^(đại−1)×hệ số xuất thân + 20% tâm lực; S.mp_ngay chặn quá 1 lần/ngày; số ở CF.phiGoc/phiMu/phiXT) | phí: đại 1 = 32, đại 2 = 50, đại 3 = 77, đại 4 = 120, đại 5 = 186 bạc (thường dân ×1,15; demo mới có vai "Thợ rèn"). Hết lỗi 74 > 60 bạc khởi đầu và 20160 bạc ở nấc 16. Không đạo tâm, không khí vận thật (Q5) |
| G1.7 | ✅ 2026-11-26 | gỡ `demo/he/thi_truong.js` + thẻ script; `he/sinh_hoat.js` (bỏ SH.bat/apLuc/ngay/xong/chay/chayDong/evNgay/chonLC, nút 3/7/14/30, báo cáo cũ, hệ số CF mô phỏng cũ; nghe ngóng hết tin giá; ngăn Mô phỏng chỉ còn bản MP), `he/an_y.js` (bỏ tự chọn theo SH.mp; bí cảnh "không ai tìm tới" theo TG.ngam + hướng), `bot.js`, `ui/khung.js`, `ui/ngan_keo.js`, `demo.js` (nút 7/30 ngày giao diện cũ) | sinh_hoat.js 353 → 182 dòng. Giữ: ăn ở, nhà, chán việc, chợ nguyên liệu, rèn, HUONG + SH.chonViec (G2.1 thay). Save cũ có S.hang (hàng đầu cơ) bỏ qua, vô hại |
| G2.1 | ✅ 2026-11-26 | `demo/he/chon.js` (MỚI: CHON.chon, CHON.nen, nenNpc, npcNgay), `demo.js` (npcSim dùng CHON; NPC thân phận 2 hành động/ngày p.hanh/p.hanh2; chặn đường tuần tra xét cả hai), `he/sinh_hoat.js` (SH.chonViec dùng CHON, áp lực S.ap_viec, SH.boi), `index.html` | Nền NPC theo vai trò + tính cách (chủ đạo 1,0 / phụ 0,45, riêng ±10%) thay nền ngẫu nhiên (save cũ tự đổi, p.nv=2). **Lệch đề xuất:** áp lực tăng đều (0,3/lượt, trần 10) thay vì ∝ nền — tăng ∝ nền + điểm × nền cho tần suất ≈ nền² (đo: lặp 28 ngày, 100/100 NPC có việc không bao giờ làm); tăng đều thì phần điểm vẫn tăng ∝ nền và tần suất ≈ nền (đúng ý 33 §2). Đo 100 NPC × 365 ngày: độ giống phân bố–nền 0,99; cùng tính cách cos 0,93 vs khác 0,86; lịch cùng tính cách khác nhau 75% số ngày; chuỗi lặp TB 6,6; bị thương nghỉ 100%; thân phận đi lại 1%. Chưa: hành động nhiều tag chia giảm (demo mỗi hành động 1 khoá) |
| G2.2 | ✅ 2026-11-26 | `the_gioi/75` (duyệt toàn bộ), `the_gioi/du_lieu/tinh_cach.json` (+ bảng suy thân phận: lĩnh vực thế lực / chức vụ / nghề), `tools/he/x01_xuat_data_he.js` → `DATA_HE.tinh_cach`, `demo/he/tinh_cach.js` (MỚI: TCG.thanPhan, hoSo, nguoiChoi, chuan, dam, nhan; nạp trước demo.js), `demo.js` (TINH 32, taoNpc/taoNpcNut sinh hồ sơ p.tinh + p.tag_w + p.tp), `he/an_y.js` (người chơi theo xuất thân, bỏ bốc ngẫu nhiên), `he/chon.js` + `he/sinh_hoat.js` (đọc tag_w; bảng tạm cho tag mới), `ui/hoi_thoai.js`, `start.js`, `he/mo_phong.js` (AY.bom trước khi chạy) | 748 NPC: 1–3 tag chính, 2–5 tag phụ, 0 cặp loại trừ, 21 thân phận. Thợ rèn = cần cù + trọng nghĩa (+ tinh tường, phụ ngẫu nhiên). Save cũ tự đổi khoá (tham_lam→tham, hieu_chien→hieu_thang). Đo lại 100×365: cùng chủ đạo cos 0,90 vs khác 0,87, lịch khác 75%. Còn: `cuong_tin`, `thuong_de_tu` chưa là tag chính của ai (cuong_tin cần phe đại cục cho NPC; thuong_de_tu không có trong bảng thân phận nào); "Chỉ Huy Đồng Tri"… suy ra quan_lai (regex chức vụ thô); nhiều tính cách (ta_ac, ai_ky, hu_vinh…) chưa đẩy việc hằng ngày — G2.3 |
| G2.3 | ✅ 2026-11-26 | `the_gioi/76`, `the_gioi/du_lieu/hanh_dong.json` (10 hành động × công thức tag, tag nhu cầu), `tinh_cach.json` (+ hop_khac 65 cặp cho G9), `tools/he/x01_xuat_data_he.js`, `demo/he/chon.js` (viết lại: điểm = Σ c×w×(1+x) × Π(1+c⁻w) × bối cảnh + nhiễu; áp lực x trên tag p.x / S.x_tag; chọn thì giảm theo hệ số), `he/sinh_hoat.js` (SH.ct, SH.chonViec; hướng = tag ảo _huong) | đo 100×365: cùng/khác tính cách 0,79/0,48 (G2.1: 0,93/0,86), lịch khác 86%, chuỗi 5,2, bị thương nghỉ 100%. Thêm tag nhu cầu rèn thân/giao tế 0,2 (không có thì 70% NPC không bao giờ tu luyện). Còn: hành động xung đột 29 §6 (G5/G9); NPC thân phận gần như không đi vùng khác |
| G2.4 | ✅ 2026-11-26 | `the_gioi/du_lieu/hanh_dong.json` (tag_mo_phong 16 tag, huong preset, hành động tham_hiem, hệ số tag mô phỏng), `tools/he/x01_xuat_data_he.js`, `demo/he/sinh_hoat.js` (SH.PRESET, SH.tagHuong, SH.tenTag; bỏ tag ảo _huong; bí cảnh thành việc thường có khongNguoi; nút hướng hiện tên tag), the_gioi/76 §6 | tag mạnh 2,5 (1,4 thì hướng chỉ 24–73%). Hướng Bí cảnh nay làm việc bí cảnh thật. Mở: 31 §4 câu 1 (chọn mấy tag / tự ghép bộ tag); 8 tag chưa có hành động |
| G2.5 | ✅ 2026-11-26 | `demo/he/tinh_cach.js` (S.quen, TCG.themQuen, doQuen, doan, thay, htmlThay, nhin), `demo.js` (npcAct cộng độ quen; bảng NPC giao diện cũ), `ui/hoi_thoai.js` (nhãn tính cách theo độ quen), `he/sinh_hoat.js` (giao du / nghe ngóng / nghe kể cộng độ quen), `start.js`; the_gioi/75 §9 | ngưỡng 8 / 18 / 35 (5/12/25 thì 2 lần trò chuyện đã lộ chủ đạo — quá nhanh). Đoán theo thân phận trúng chủ đạo 59%, trúng ≥1 tag 81%. Bot 60 ngày chỉ quen 3 NPC, chưa biết tính cách ai. Mở: dò hỏi riêng tính cách (29 §5.6) |
| G2.6 | ✅ 2026-11-26 | `demo/he/npc_hq.js` (MỚI: NHQ.ap/dam/luong/can/wThem/dsThem), `he/chon.js` (npcNgay áp hệ quả sau từng hành động; tag trạng thái + hành động chỉ-khi-được-phép), `demo.js`, `index.html`, `the_gioi/du_lieu/hanh_dong.json` (chua_thuong, tag_trang_thai bi_thuong, he_qua_npc), the_gioi/76 §7 | 365 ngày: nấc +0,5/năm (hiếu thắng +1,8), bị thương TB 2,8 ngày (55% đi y quán), bạc ×10–28/năm. Sửa trong lúc làm: chữa thương bị tính 2 lần/ngày (áp hệ quả trước việc thứ hai); chua_thuong lọt vào danh sách thường; buôn bán làm người tham lam phá sản. Còn: giao du chưa hệ quả (G9.1), bạc NPC ít chỗ tiêu |
| G2.7a | ✅ 2026-11-26 | `he/dot_pha.js` (DP.tiLeChung, hsNgo, heSoChamNac; ngộ tính người chơi), `he/npc_hq.js` (NPC tích luỹ + thử đột phá theo luật người chơi, quy đổi hành động NPC ra buổi 3 giờ, ngộ tính, tình trạng A#68), `he/chon.js`, `he/an_y.js`, `start.js`; the_gioi/77 §7 | 7 thiên kiêu / 561; NPC +3,2 nấc/năm (quá nhanh — chờ G2.7e giảm gốc, G2.7d đo). Chưa: nấc 5 cần tâm pháp cho NPC (G2.7b) |
| G2.7b | ✅ 2026-11-26 | `he/npc_hq.js` (p.kn thật, knDau, chonHoc thế lực → sư phụ → mua, tham ngộ, luyện tầng, chặn nấc 5 thiếu tâm pháp), `he/ky_nang.js` (KN.diemHoc, KN.tienDo, cuaNpc trả công pháp thật), `he/chon.js` (tham_ngo chỉ-khi-được-phép, ưu tiên khi thiếu tâm pháp), `hanh_dong.json` (tham_ngo); the_gioi/77 §8–9 | đo: NPC thường +2,4 / khá +3,2 / thiên kiêu +5,7 nấc/năm; người chơi cày liên tục nấc 3→18 trong 346 ngày. Nguyên nhân gốc: luật đột phá chung quá rộng tay (100 tích luỹ, 6/buổi, chậm theo nấc rất nhẹ, không bước nhảy đại cảnh giới) |
| G2.7e-1 | ✅ 2026-11-26 | `he/dot_pha.js` (thanh tu vi DP.can, tuBuoi × T tâm pháp, bình cảnh, Đại Viên Mãn ×1,1, bảng điều kiện DKN 19 nấc, DP.ghi, hộ pháp), `he/npc_hq.js` (NHQ.EV, NHQ.tuVi, cùng luật), `he/nv.js` (gocTa), `he/mo_phong.js` (D5, thưởng tu vi), `an_y.js`, `chon.js`, `bot.js`; the_gioi/77 §10–12 | chốt D5, D6 (e → c → d), D4 + T1–T4. Đo (số tạm): người chơi cày, ép đủ điều kiện, nấc 3→18 trong 782 ngày; NPC +0,78 nấc/năm; 111 NPC kẹt điều kiện (nấc 4, 12, 5). Các mục "tạm": 77 §11 |
| G2.7e-1b | ✅ 2026-11-26 | `hanh_dong.json` (hoc_vo cho NPC), `he/chon.js` (CF.soHd 4/4), `he/npc_hq.js` (deTu, NHQ.qua tâm/thể/tâm phiền, bỏ điều kiện phụ CF.boDk), `he/dot_pha.js` (tâm lực / thể lực / điều tức / tâm phiền, A#106), `demo.js` (tĩnh toạ không hồi tâm); the_gioi/77 §13–14 | NPC +1,20 nấc/năm (4 hđ); số hành động không đổi thời gian tu. Người chơi: spam tĩnh toạ hiệu suất 0,24, xen kẽ 0,85 |
| G2.7e-1c | ✅ 2026-11-26 | `he/dot_pha.js` (học phí luyện võ / nghe giảng, miễn bãi tập làng / nhà / thế lực mình), `he/chon.js` (nguongTu 2,6: rảnh thì đi tu); the_gioi/77 §15 | NPC +2,06 nấc/năm (tu + luyện võ 33%) |
| G2.7e-2 | chưa | | kho hấp thụ thưởng mô phỏng (chủ động / bị động), học công pháp tốn thời gian (77 §6) |
| G2.7c, d | chưa | | c NPC bí cảnh / cơ duyên → d đo cuối (4 đường, 77 §10.5) |
| G3.1–G3.3 | chưa | | |
| G4.1 | ✅ 2026-11-26 (subagent sonnet + kiểm lại) | `demo/demo.js` (themTin, tinHien, tinChuan, tinDaXem, tinChu; tin = {id,t,ngay,ve,khoa,nguon,ro,st,node}), `luu.js`, `he/sinh_hoat.js`, `he/thi_truong.js`, `ui/ngan_keo.js` (tab Tin: ngày·nguồn, MỚI, gạch, SAI) | sửa thêm: nguồn 'mo_phong' bị gắn nhầm cho tin đồn (đổi 'nghe_ngong'), chip MỚI không bao giờ hiện (đánh dấu đã xem khi rời tab/đóng ngăn). Còn: báo cáo mô phỏng đếm tin sai khi đủ 40 (thay ở G1.3) |
| G4.2 | chưa | | |
| G5.1–G5.8 | chưa | | thay `he/an_y.js` (bản tự chế 2026-11-26) |
| G6.1 | chưa | | |
| G7.1–G7.4 | để sau (Q1) | | `he/thi_truong.js` gỡ ở G1.7 |
| G8.1 | chưa | | |
| G9.1–G9.3 | chưa | | |
| G10 | chưa | | |

**Hiện trạng cần biết:** `he/an_y.js`, `he/thi_truong.js` và phần mô phỏng mới trong `he/sinh_hoat.js` (2026-11-26, chưa commit) là bản tự chế lệch thiết kế. Giữ tạm cho game chạy; mỗi cái bị thay ở bước tương ứng (G1.7, G5, G7).

## 6. Để sau (không làm trong kế hoạch này)
Thị trường biến động/đầu cơ (Q1), giao diện tạo nhân vật (Q7), thế lực GĐ2–3, đồ sát/đại chiến, đại kiếp, chuỗi Mệnh lệnh, vòng đời NPC (tuổi/thọ), nấc 19, M6 dung hợp võ học — xem câu hỏi mở cuối `B_the_gioi_he_thong.md`.
