# Tổng hợp cơ chế cuối cùng — thiet-ke.md (Vòng 1–49, game cũ `game/`)

Quy ước: tên — Vòng nguồn (V = Vòng; số cuối = bản chốt) — nội dung — số — hàm. Cơ chế bị đảo/thay nằm ở mục cuối.
Nền tảng: engine.js + data.js (`W`), thành Thanh Hà, 30 ngày nén (`W.pace`: pw 1.0 sau V23, gold 2, mas 2, tm 1, inc 1; công thành ngày 24–30, ván tối đa 45 ngày), 3 xuất thân = 3 độ khó (Dễ hào môn / Vừa thường dân / Khó khất cái mồ côi), 11 ending tính theo điều kiện trạng thái.

## 1. MÔ PHỎNG (nhân bản, độ sâu, giá, khí vận/thiên đạo, thưởng, tin, báo cáo, hướng/focus)
1. Bản chất mô phỏng — V1,V13 — chụp nguyên thế giới, chạy kế hoạch rồi trả tin; tin lấy từ mô phỏng luôn đúng với thực tại (nhãn "rõ", sau V29d bỏ nhãn, đọc gì nhận nấy, không tung xác suất). Mô phỏng nhìn xa còn tin đồn ngoài đời bị cắt tầm (xem mục 2).
2. Khớp thực tại bằng số ngẫu nhiên băm — V19b/c — `hash3`/`rnd` theo (seed ván, ngày, thứ tự gieo); `s.side` cho bước chỉ có trong mô phỏng. 3 ngày đầu mô phỏng `div=0` (khớp 100%); từ ngày 4 thay số với xác suất `div = 0.5×(luckPen/(pmax+10))²`, `pmax = 0.6×(55−3×cg)`. Xáo NPC (công ±5%, sĩ khí ±4%) nhân `div`. Đo: khớp bạc ngày 5: 97–98%, ngày 8: 44–52%, ngày 12: 4%.
3. Độ sâu luôn chạy tối đa — V22,V42 — `maxDepth = 20×1.55^cg` ngày (20,31,48,75,115,179); V42 bỏ thanh trượt, luôn chạy tới tối đa, nhân vật có thể chết giữa chừng vì khí vận/ác ý. Ván thực vẫn ~30 ngày.
4. Giá mô phỏng — V19,V42 — `28×1.55^cg×simMul` (khất cái ×1.5 giá, thường ×1.15); chỉ tăng theo đại cảnh giới, không theo tiểu cảnh giới/tần suất (bỏ `simFx.escal`). Hào môn ~43, thường ~50, khất cái ~65 (số V19).
5. Cái giá mô phỏng = đạo tâm — V40→V41 — mỗi lần trừ đạo tâm `4+8×độ sâu/tối đa` và 20% tâm lực; Khí vận thật KHÔNG còn bị trừ. (V40 từng trừ Khí vận `2+5×độ sâu/tối đa`; dồn dập 4 ngày +30% giá/lần — V42 bỏ phần dồn dập.) Hàm `W.simFx`, `W.daoFx`.
6. Khí vận trong mô phỏng (dùng nội bộ) — V10,V11,V22 — trừ theo parabol `Pmax×(ngày/độ sâu)²+30×mức mạnh lên`, `Pmax=55−3cg`, trần Pmax+10, nhẹ tay hơn từ V22 (50%) và V19c (60%). Hậu quả chỉ trong mô phỏng: hảo cảm NPC giảm nhẹ khi khí vận <50, kẻ thù hung hăng, dễ bị phục kích.
7. Thiên đạo phục kích — V3,V8,V10,V11,V22 — chỉ trong mô phỏng; xác suất phục kích nền 0.5%/ngày + thành phần "mạnh lên" (sát thủ yếu hơn 1 bậc, có tối đa 50% cùng bậc; thắng hồi ≥50% máu). `heavenTick`. Nghịch vận/xa lánh NPC đã bỏ (xem mục bỏ).
8. Hậu kỳ ngoài trấn — V22,V22b — mô phỏng không dừng khi `finish` mà `enterEpi`/`epiDay` chạy tới hết độ sâu. 3 nhánh: ở lại yên ổn (mời ngày 40); thành dưới tay sơn tặc (ngày 40 quân phủ diệt, chạy ngày 37: `25%+12%/cg`, bị truy nã); rời trấn (chọn tông môn/đi buôn/an nhàn/dạo du). Tông môn: tư chất ≥55 VÀ cg ≥3 (ngoại môn), tư chất ≥72 và cg ≥4 (nội môn); kẻ truy nã −25. Buôn cần 150 bạc, lãi 2%/ngày; dạo du 3%/ngày kỳ ngộ. `outDrain` tối đa 40. Địch ngoài trấn cg ≥ `4+(ngày−30)/10`.
9. Thưởng mô phỏng (chọn MỘT) — V2,V3,V12,V27,V29i,V30,V36b,V46,V48 — còn: công pháp học được, tu vi, thuần thục, cảm ngộ bình cảnh nhỏ (trả 1 Tụ linh đan `cost`, V29i), thưởng cảnh giới. Bỏ: "Tin làm ăn" (V27). Chi tiết số:
   - Tu vi = `max(30% công lực tích được, độ sâu×cần/400)×giảm dần (×0.93 mỗi lần, tối thiểu 0.6)×T (tâm pháp)`, bị giới hạn sát bình cảnh (V36b); nếu có thưởng cảnh giới thì không có thưởng tu vi cộng thêm (V46).
   - Thuần thục: nhận đủ phần đạt được tới trần cảnh giới `maxMas` (V36b), hiện "tâm pháp a → b"; bỏ công pháp đã chạm trần; không còn công pháp để rèn thì tu vi ×1.4→×1.25.
   - Thưởng cảnh giới (V30,V48): đột phá "tự" hoặc "cơ duyên" trong mô phỏng → nhận 1 bước/lần, không tốn bạc; đột phá bằng đan thì KHÔNG có thưởng. Nhận nhiều bước tối đa 1 đại cảnh giới.
   - Chết trong mô phỏng vẫn nhận đủ lựa chọn thưởng (V12); thưởng nhỏ lại: tu vi ×0.75, thuần thục ×0.75, bạc ×0.8.
10. Tin vào Sổ thiên cơ — V29d,V29g,V46 — `m.known[k].st` = now/past/gone, `prev`, `od`; `refreshKnown` khi qua ngày và sau mô phỏng. Tin enc_* mô phỏng đã chạy qua mà không xảy ra → gone (gạch). Chip MỚI/cập nhật/đã qua. V46 bỏ dòng "Nắm được tin" và khối "Tin thu được", tin tự vào sổ.
11. Thời điểm biết tin — V42,V46 — tin thị trường chỉ ghi vào ngày ĐỈNH (V42); nếu mô phỏng kết thúc giữa A và B chỉ ghi "bắt đầu từ ngày A, chưa rõ đỉnh" (bot bỏ qua). Tin chôn đồ ghi vào ngày lấy B; mô phỏng ngắn hơn thì ghi ngày chôn A.
12. Báo cáo / log mô phỏng — V7,V22c,V29c,V29g,V31,V42,V46 — diễn biến có giờ `h` và địa điểm `loc`, 7 ngày đầu chi tiết rồi chỉ việc quan trọng; gộp việc lặp (`ROUT`,`flush`); V46 gộp "(lặp N lần trong ngày)" chỉ trong cùng ngày; dòng quan trọng in đậm `note.imp`; cuối có "Kết quả mô phỏng"; `m.simLog` tối đa 12 lần; lựa chọn ghi rõ chuyện gì và chọn gì. Bỏ dòng thời gian mỗi 10 ngày (V29c).
13. Nhật ký thực tại — V2,V27,V29g — Báo cáo ngày N→N+1 với chip thay đổi; V27 thông báo modal khi qua ngày/chuyện đáng chú ý; V42 bỏ thẻ "Gần đây".
14. Hướng chính/riêng — V20,V25 — `m.plan` chọn từ màn đầu (mô phỏng tự chạy theo, tính di chuyển); `focus` riêng: `tham_ngo`, `dieu_tra`+`gap_go`; kế hoạch `hoc_cong_phap` (V25). Điều tra 15 bạc hé mục tiêu và tính cách.
15. Chống chết đói trong mô phỏng — V29f — `housekeeping` ưu tiên kiếm tiền khi bạc <4 bữa và hết tích cốc đan (`NOFOOD=1` tắt).
16. Cách thể hiện riêng khi chạy mô phỏng — V19 — tham số thứ 4 của `runSim`.
17. Điểm lưu / Nghịch chuyển — V41 — mỗi ngày 1 điểm lưu tự động (lúc sang ngày và sau mỗi mô phỏng, ghi đè), giữ 4 ngày; nút ↶ tốn 1 lượt (Dễ 4/Vừa 3/Khó 2, `origins.X.rewinds`) và đạo tâm −(10+4×số lần đã dùng); RNG nằm trong trạng thái lưu nên làm lại y kết quả. Không thể quay về trước mô phỏng cùng ngày. Bản lưu `thanh_ha_save_v4` (V25).

## 2. THÔNG TIN & TIN ĐỒN
18. Tin ngoài đời có hạn dùng — V6,V26c — tin có ngày; điều tra sớm thấy "chưa có". `W.rumor = {assault:10, hazard:7, market:6}` + `rumorOK(s,khóa)`: tin đồn chỉ cho biết biến cố trong chừng đó ngày tới; áp cho `revealFrom`, `revealHazard`, nghe ngóng, Cái Bang, tin NPC; V29b thêm `W.rumor.hazard` cho kỳ ngộ xấu. Thỏa thuận ngầm chỉ nghe sau khi hình thành (ngày 7–12). Mô phỏng KHÔNG bị cắt tầm.
19. Tin theo xuất thân — V16,V17,V26,V30,V36,V40,V42 — khất cái Cái Bang truyền tin (V16 50% → V17 15% → V40 0.22 → V42 0.26 mỗi ngày; ×1.15 Khó V31, ×1.4 V36), hào môn/thường dân 8%/ngày; hành động riêng `xin_an`, `hoi_lo`, `khach_lo_ren`.
20. Tin chủ động từ NPC — V44 — `tipVisit` (`W.npcExtra.X.knows`): y sư, bổ đầu, bà lang, Thằng Chuột báo tin họ biết khi đủ thân. (Thay kỳ ngộ ENC; xem mục bỏ.)
21. Hiểu biết về NPC — V32,V39 — `m.seen`: cảnh giới cập nhật khi tới nơi họ ở; công pháp/chỉ số khi giao thủ (`markFought`) hoặc dò la; `knowLv` 0–3 (xa lạ / thế lực+thân phận / tính cách chủ đạo+mục tiêu / tính cách phụ+quan hệ); `shareSkill` cần hảo cảm ≥70 và tính cởi mở. `foeBrief` hiện khí thế đối thủ (yếu/ngang/mạnh) trước khi đánh, không hiện công pháp (V32).
22. Tin xã hội NPC — V38 — vụ việc ghi `s.soc.hist`; biết khi chứng kiến, người thân kể, nghe ngóng ở Túy Tiên Lâu. Chưa vào mô phỏng "Sổ thiên cơ" (việc còn mở), trừ tin kho giấu (mục 13).
23. Tin ngày công thành — V6,V26c — báo bổ đầu ĐÚNG ngày thì phòng thủ +22% (V6; sau V40 vào `forceScores`); mô phỏng hiện ngày công thành chính xác.
24. Dẫn lỗi tin sai — V6,V13 — tin đồn sai ngoài đời vẫn còn (sai lệch ±3 ngày V14); trong mô phỏng không có tin đồn sai.

## 3. THỊ TRƯỜNG / ĐẦU CƠ / BÁN TIN / VAY
25. Thị trường đầu cơ 3 mặt hàng — V19,V27,V29,V31,V42 — gạo, dược liệu, sắt thô; giá `mktPrice` = hàm xác định (ngày + biến cố ôn dịch/hỏa hoạn/công thành + nhiễu) nên mô phỏng = thực tại. Giá gốc V31: gạo 7, dược 13, sắt 10. Chênh mua–bán 4%, mua tối đa 400 bạc/ngày, kho 60/loại, hỏa hoạn thiêu 30% hàng nếu không biết trước (V19). V29: thêm nhiễu ±15%, cú sốc ngoài dự báo 7%, trượt giá khi mua/bán nhiều trong ngày.
26. Giới hạn hàng chợ — V28 — `mktLimit`, `W.market.supply` (gạo 120, dược 60, sắt 90/ngày lúc giá bình thường; giá cao thì hàng khan `÷ hệ số giá`); xu hướng ±1.5%/ngày định sẵn.
27. Phú giáp — V19 — `bạc + 0.96×giá trị hàng tồn ≥ 1800`; nợ trừ vào `wealthOf` (V28).
28. Bán tin — V19→V27 bỏ→V28 trở lại — `ban_tin` (arg `người:tin`): mỗi tin bán 1 lần, mỗi ngày 1 tin, giá = giá gốc × hệ số người mua × độ cũ × độ mờ × 0.85^(số tin bán trong 3 ngày) × thân phận. Thiện chí = chính/tà + 0.4×thẻ: tốt +4 thiện cảm; ác dò xét (chú ý ×2.2, thèm muốn); tin bí mật rò rỉ 35% tới sư gia; không bán tin về chính người mua. Bán tin giá (`mkt_*`): người mua cạnh tranh (nâng giá 8%, hàng ít 30%), 50%/lệnh sinh thù (−4).
29. Vay bạc — V28 — `vay_bac`/`tra_no` ở Túy Tiên Lâu: hạn mức `60+thân phận` (khất cái 0), lãi 4%/ngày (công tử 1%, thương nhân 2%), nợ chồng lãi, nợ lớn làm chủ nợ ghét; công tử +300, phú quý +150.
30. Bán tin chịu chú ý — V22b,V27 — mua lượng lớn: V31 chú ý theo số đơn vị (từ 7 đơn vị, 1.2/đơn vị, tối đa 30); người bán nâng giá tới 10%; khất cái bán tin chỉ bị chú ý 40% (tagFx).
31. Quyên góp — V40 — `quyen_gop` huyện nha, đổi bạc lấy +5 một mặt thành phòng (mục 12).

## 4. CHÚ Ý / NGHI NGỜ / THÈM MUỐN / ĐỘ NÓNG / TRUY SÁT / ÁC Ý
32. Chú ý chung `m.watch` (ẩn, hao 1.5/ngày) và thèm muốn `m.covet` (ẩn, hao 1.2/ngày) — V22b — chỉ tín hiệu phụ sau V35. Thèm muốn sinh khi bán lãi >60 bạc (`lãi/18×(1+chú ý/60)`, tối đa 30); từ 30 có xác suất bị chặn đòi chia (`covet`). Thanh hiển thị đã ẩn (V22b).
33. Chú ý theo từng NPC `n.att` (0–100) — V35 — đột phá đại +18, tiểu +7 (`attend`), công pháp lên tầng +2.2/tầng, thể hiện lộ liễu +0.35×bậc/ngày. Hệ số: gần ×1, quen ×0.7, lạ ×0.4, sơn trại ×0.15; tính cách tinh ý/hay ghét/tham/hiếu thắng ×1.2–1.5; tăng tiến dồn dập ×1.35 mỗi bước (tối đa ×2.4). Phai `0.9×độ dai/(1+att/25)` (độ dai: hay ghét 0.5…, nóng nảy 1.6, dễ nghi 1.5). Hiếu thắng `att≥40` thách đấu; tham `att≥45` chặn đòi chia.
34. Tu vi tăng nhanh gây chú ý — V43 — `huntTick`, `SURGE_THR = 7%` ngưỡng cảnh giới/ngày; trung bình trượt `m.surge`; công pháp lên tầng không tính. Trung vị bot ~9%/ngày.
35. Đột phá gây chú ý — V30,V45 — `breakAttention`: tiểu +4, đại +10 nhân theo thể hiện; đột phá ≥2 lần/12 ngày thêm `covet`,`watch`; người quen (đã gặp 2 lần hoặc hảo cảm ≥25) tăng thèm muốn/nghi ngờ (lỗ hổng kết giao).
36. Nghi ngờ & thèm muốn tự tính — V44 — `susOf`/`covOf` (+ `n.susX`,`n.covX`): nghi ngờ theo bị dòm ngó, chú ý, tin đã bán × tinh tường/đa nghi/hiểm độc; thèm muốn theo của cải, vật phẩm, tiếng đồn cơ duyên × tham/cơ hội/`greed`, giảm nếu người chơi mạnh hơn.
37. Độ nóng — V43 — `heatOf` 0–100: chú ý 3 người ghét nhất + tu vi nhanh + của cải (>150 bạc) + bị dòm ngó + dần theo ngày; bổ đầu quý bạn giảm nhẹ. `huntMul`: Dễ 2.0 / Vừa 0.6 / Khó 0.4 (V43); `huntPad` theo xuất thân (V44). Bot ~4.8/3.4/2.4 đợt/ván (V43), hào môn ~7 (V44).
38. Chọn kẻ ra tay — V43,V44,V45 — `pickSponsor`: trọng số = chú ý, nghi ngờ, thèm muốn, thù ghét, tính xấu × `powerRatio` (kẻ mạnh dám hơn). V45: dùng "ác ý trừ kiềm chế" (hảo cảm + tin tưởng) — không còn loại người hảo cảm cao. Sơn trại chỉ nhắm khi `bandit.grudge`.
39. Tám kiểu ra tay — V44 — giết (thích khách, đợt sau nhiều tên), cướp, rò xét bảo vật (`do_xet`), đòi bảo kê (`bao_ke`, nộp phí yên 7 ngày), uy hiếp (`uy_hiep`), chặn đường thách đấu, vu oan (nha môn), bỏ độc. Né báo trước tốn nhiều hơn theo đợt, thoát ~80% giảm dần, đợt 3+ không né rẻ. Báo trước 1 ngày, tin vào Sổ thiên cơ.
40. Chuỗi truy sát — V43 — né được thì kẻ đứng sau thuê người mạnh hơn (cảnh giới theo sức thật +1/đợt, tối đa 4 đợt), quay lại sau 2–3 ngày, đạo tâm hắn giảm dần. Kết thúc khi hòa giải (dâng bạc), báo bổ đầu bắt hắn, đánh bại khi hắn ra mặt, hắn ngã lòng/bị giam.
41. Nghi ngờ và lấp liếm — V45 — `visit kind 'nghi'` khi `susOf ≥ 38`: lấp liếm (xác suất theo hảo cảm, mị lực, đạo tâm, tin tưởng trừ tinh mắt/đa nghi; sai thì tăng thêm), thú thật (họ biết thực lực; tốt chúc mừng, xấu thèm muốn thêm), khoe (lộ, không rút lại). Nghi ngờ ≥60 và tính xấu → phát động chuỗi ra tay.
42. Mối nguy định sẵn — V15,V16,V17 — `s.haz`: ôn dịch (ngày 8–12, mất 50–75% máu nếu không biết; thuốc phòng 30 bạc), côn đồ Thanh Long Hội (ngày 9–13, quay lại 3 lần giá ×1/×1.5/×2.2; giá 120/80/40 theo xuất thân), lâu la lùng sục rừng/mỏ (4 ngày, cg 3), thích khách nửa đêm (ngày 14–19, cg hơn 1 bậc), hỏa hoạn (ngày 18–23, 85–115% máu). `danger`: hào môn 1.0 / thường 1.2 / khất cái 1.6. Né tốn tiền: 20/15/20/30 bạc. Tin về mối nguy luôn đúng. Công thành thua bỏ chạy bị truy binh chém (40%−10%/cg).
43. Kẻ địch đầu game khất cái — V18 — Lưu Bát (−25), Ngô Cẩu (−20), chủ tửu lâu −15, tiệm gạo −10, hàng thịt −10; nghe ngóng ở tửu lâu 60% bị đuổi nếu chủ ghét.
44. Nha môn xử người chơi — V38/V39 — `playerCrime`: trộm bắt quả tang hoặc tấn công NPC có thể bị quan binh phạt. Vu oan lên nha môn: phạt bạc, tiếng xấu (V43).

## 5. THỂ HIỆN THỰC LỰC / THU LIỄM / UY ÁP
45. Bốn mức thể hiện — V36→V45 — `m.show`: Thu liễm −1 / Bình thường 0 / Phát lực 1 / Uy áp 2 (V36 3 mức 0–2, V45 thêm Thu liễm). Không giả cảnh giới, không lật tẩy, đổi tự do.
46. Cảnh giới thể hiện `m.shown` — V45 — cảnh giới người khác biết, CHỈ TĂNG không giảm; `perceivedBy`: người tinh mắt gần cảnh giới hoặc cao hơn ≥3 bậc thấy thật; người đã giao thủ biết thật. Đột phá chỉ gây động tĩnh nhỏ (thu liễm còn 25%), không cập nhật shown trừ khi đang phát lực.
47. Lộ thực lực `revealPower` — V45 — chủ động phát lực; giao thủ lúc phát lực mà đối thủ còn sống; tin đồn từ người đã giao thủ (hay nói: cơ hội, hào phóng, hư vinh); tự khoe; thú thật.
48. Tác dụng Phát lực/Uy áp — V36,V45 — nể sợ `menace` +10/+20; thu nhập bạc tối đa +7%/bậc (V45 thu nhỏ: thu liễm 30%, bình thường 60%, phát lực 100% mũ buff sức mạnh); chú ý `attend` ×1.3/×1.6; tiêu hao tâm/thể lực thu liễm ×0.8, phát lực ×1.1. Uy hiếp (dọa lui): `uyChance = 0.4+0.2×(cg − cg địch − 1)+0.14×bậc` (V36), V31 bản 0.45+0.2×…; lật tẩy bỏ. Thua khi phát lực: hảo cảm −5. Dùng `shownRk` cho tương tác thường ngày (dọa lui, nể sợ).
49. Phong thái — V37 — cảnh giới + phát lực + mị lực (chỉ số cho JOBS).

## 6. TÍNH CÁCH & THÂN PHẬN TAGS
50. 21 tính cách — V18,V19 — 8 gốc (Chính trực, Tà ác, Trung dung, Ái kỷ, Thương đệ tử, Thương gia đình, Tham lam, Hay thù vặt) + 13 (Nhút nhát, Tinh tường, Mộ cường, Khinh người, Trọng nghĩa, Đa nghi, Hào phóng, Cơ hội, Hiếu thắng, Nhân từ, Hư vinh, Nóng nảy, Âm hiểm); `W.traitDesc`, `traitDrift`, `menace`, `impact`. Số: chính trực +4/đơn vị việc nghĩa; tà ác −3 việc nghĩa; ái kỷ +30% từ giao thiệp, −0.3/ngày nếu bạn cao hơn; thương đệ tử +15% tốc độ đệ tử; thương gia đình trả thù ×1.5; "ghét X" −0.4/ngày nếu bạn thân (≥30) người họ ghét; đa nghi chậm thân 40%, hào phóng nhanh 15%, trọng nghĩa quý việc giúp ×1.5; âm hiểm địch mạnh +15%.
51. Xu hướng phát triển — V18 — Võ đạo +15% tốc độ cảnh giới, Quyền mưu −5%, Gia đình, Tài lộc −10%.
52. Tính cách chủ đạo `core` — V38 — mỗi NPC 1 chủ đạo (trọng số 1.0), phụ 0.45 trong tương tác NPC–NPC (`trW`,`trSum`); hiệu ứng với người chơi vẫn dùng toàn bộ (`hasT`). `W.traitRel`, `W.facRel` (cùng thế lực +0.5).
53. Thân phận tags — V28 — `W.tagNames/tagDesc/tagFx/tagRel`, `NTAG`. Người chơi theo xuất thân (+quan lại khi làm bổ khoái, +sơn tặc khi quy phục, +võ nhân khi cg ≥3). `tagFx`: khất cái (bán tin chú ý 40%, giá +15%, nghe ngóng ×1.6, không vay), thương nhân (mua rẻ 8%, bán +4%, kho +30, đan rẻ), công tử (vay +300, lãi 1%), phú quý (+150), thợ thủ công (rèn rẻ 20%), y gia (đan rẻ 15%). `tagRel` −1…+1: ảnh hưởng ×`1±0.25×rel`, lan truyền giữa NPC ×`1+0.3×rel`, thiện chí người mua tin +0.4×rel. Tắt `NOTAGS=1` đo được.
54. Khởi đầu theo xuất thân — V26,V29e,V31,V36,V41 — Dễ: Cường tráng Hậu→V31 Trung kỳ, khí vận 55, vốn 350; Vừa: Cường tráng Trung kỳ, vốn 150, thụ động 45/tuần (`incEvery:7`); Khó: Dân thường Trung kỳ, tư chất 45–85, khí vận 55→60 (V36), vốn 60. `origins.X.{sub,dao,rewinds,assaultD,huntMul}`. Đạo tâm gốc theo xuất thân.

## 7. XÃ HỘI NPC (quan hệ cặp, rương, NPC tìm đến, chỉ điểm, trộm)
55. Nhân mạch 8 loại — V4 — ruột thịt, vợ chồng, thầy trò, kết nghĩa, hảo hữu, đạo lữ, thượng cấp–thuộc hạ, thù địch (`relTypes`); 3 luật: trả thù, tiếp tế (mỗi 10 ngày; 5 ngày ở V14 nén), truyền công pháp. Hành động `ket_nghia`, `bai_su`, `thinh_giao`, `tro_chuyen`, `ket_duyen`, `tri_benh`. Hảo cảm +15/ngày tối đa, trôi 1%/ngày; 55 sau kết giao = hảo hữu; đạo lữ luyện công +10%; mị lực ≥50 ngỏ lời đạo lữ.
56. Lan truyền ảnh hưởng — V4,V20 — hành động tác động 1 NPC rồi lan 3 bước giảm nửa mỗi bước; `impact` chạy ngay không đợi qua ngày; mị lực NPC khuếch đại 0.8–1.2; main mị lực 40–55 +3/cg, tin tốt ×(0.7+0.6×mị lực/100).
57. Quan hệ từng cặp NPC — V38,V39 — `s.soc.b['a>b'] = {a hảo cảm, h thù hận}`; thù hận phai 0.6/ngày; độ quen `f` (V39): chỉ biết nhau qua quan hệ định sẵn/đồng nghiệp, chưa đủ quen thì không ra tay.
58. Hồ sơ NPC — V38 — `W.npcExtra[id]`: `core`, `likes`, `dislikes`, `secret`, `need`, `chest` (bạc+vật phẩm), `vital` (không chết vì NPC khác); chỉ số `trust`, `fear`, `mem`; người chơi: `rep`, `fame[thế lực]` (trôi 0.01/ngày), `secrets`, `needKnown`, `pref`, `chestSeen`. Vật phẩm `W.itemDefs`: rượu, trà, dược liệu, sách, ngọc bội, bánh, đao nhỏ.
59. NPC tự gây chuyện — V38,V40,V41 — `socTick` mỗi ngày, `socAct`: ám sát (`actPlot`→2 ngày `strikeResolve`; tà ác/âm hiểm, thù ≥68, mục tiêu không `vital`), thách đấu, hãm hại, trộm rương, giúp đỡ, tỉ thí, kết nghĩa, hòa giải, tranh chấp (nhờ phân xử), chế giễu `che` (V41). Cùng chỗ theo buổi gặp 30%/cặp/buổi. Người chết (`npcDie`): kẻ giết lấy 60% rương, người thân tăng thù. RNG `hr` riêng nên mô phỏng khớp thực tại.
60. NPC tìm đến — V38 — `visitTick` tối đa 1/ngày, mỗi NPC cách 4 ngày: trò chuyện, biếu quà, báo tin, nhờ vả, tỉ thí, rủ uống rượu, đe dọa đòi tiền. Sự kiện `s.pending` kiểu `witness`/`visit` (báo trước ám sát, mất trộm, tranh chấp).
61. Hộp tương tác — V38,V41 — thanh hảo cảm/tin tưởng/sợ, trí nhớ, nhu cầu, bí mật, rương (xem đầy đủ khi hảo cảm ≥60 & tin tưởng ≥40); hành động `tt_phiem`, `tt_tang`, `tt_titthi`, `tt_xin`, `tt_trom`, `tt_bimat`, `tt_tancong`, `tt_che`, `tt_mua`.
62. Chỉ điểm tự sinh — V30,V44 — `guideVisit`: NPC quen, đạo tâm vững, cg hơn ≥2 bậc (chỉ điểm vận khí, tăng công lực), hoặc có công pháp bạn học được / thuần thục hơn bạn (tăng thuần thục). V30 kỳ ngộ `day_<npc>`: hảo cảm ≥10 và gặp ≥1 lần, tự học +40% — đã thành `guideVisit`.
63. Trộm và phản ứng — V38,V44 — `tt_trom`; bị bắt quả tang `theftReaction`: tha (nhân từ/trọng nghĩa/yếu hơn), công kích (hiếu thắng/nóng nảy/mạnh hơn), nén giận (đa nghi/hiểm độc, ghi hận truy đuổi sau), lăng mạ (khinh người/hư vinh, đạo tâm người trộm tụt). Áp cho NPC trộm NPC.
64. Nha môn bắt NPC — V39 — `policeCheck`: trộm/thách đấu 2 ngày, ám sát 5, giết 8 ngày giam, phạt rương; khả năng phát hiện tăng khi trật tự cao, nơi đông; huyện lệnh/sư gia/bổ đầu/đô đầu miễn. Báo bổ đầu âm mưu ám sát → chủ mưu bị giữ.
65. NPC dịch vụ — V39 — `svc:true` + `shop {sell,buy}`: Ông Tạ, Bà Sáu, Lão Phương, Cô Lan; chỉ mua bán với người chơi, không xã hội.
66. Kho giấu bí mật — V39,V46 — `stashTick`/`tim_kho`/`W.stashSpots`: NPC tham/cơ hội/tà ác chôn rương ban đêm ở miếu đổ, gốc cây, hốc đá; chủ quay lại vài ngày sau; chỉ mô phỏng mới thấy tin (khóa `stash_...`); đào trước thì lấy được, chủ có thể nghi và hận.
67. Mục tiêu NPC — V5,V14 — 5 loại (củng cố quyền lực, làm giàu, giữ thành, tu luyện, mở rộng); chu kỳ ~35 ngày (V14 14 ngày); hành động `giup_viec` (20 bạc, mỗi người 5 ngày/lần) +25 tiến độ.
68. Tình trạng NPC — V4 — Bệnh ×0.8 / Khỏe ×1 / Sung ×1.12; mỗi ngày 0.5% đổ bệnh, 4% khỏi; sung 7 ngày sau đột phá.
69. NPC học công pháp — V5,V24b,V34 — tham ngộ 3%/ngày bắt đầu, tiến độ `thiên tư/55×tư chất hệ×(bệnh 0.5)/45`; `npcLearn`/`npcSyn` chọn theo hệ hợp, ngại quá sức chứa, tối đa 6 công pháp; lĩnh ngộ NPC `55+12×cg` (V34).
70. Đồng minh thủ thành — V40 — `allyList`: Lôi Chấn Sơn, Hồ Tam, Lôi Tiểu Hổ, Mã Trấn Viễn, Cửu Chỉ Cái, Cố Thiết Chùy, Bạch Hồi Xuân đứng về phía thành nếu hảo cảm ≥30; chết/bị giam thì không; yếu đi theo đạo tâm (V41).
71. Tương tác kẻ bại / thắng kẻ địch — V29,V29b — xem mục 10.

## 8. TU LUYỆN / ĐỘT PHÁ / BÌNH CẢNH / TƯ CHẤT
72. 14 cảnh giới, giới hạn vùng — V1,V33b — Dân thường…Tiên thiên; trần vùng Bát phẩm (V33b hạ trại chủ/huyện lệnh Bát→Cửu phẩm cg 5→4, nhị đầu/quân sư/bổ đầu/đô đầu/võ quán chủ → Vô phẩm cg 3). Vượt giới hạn = ending "Bước ra thiên hạ".
73. Tiểu cảnh giới — V3,V29h — Sơ/Trung/Hậu kỳ mỗi 1/3 công lực; `W.realmX {hp 1.15, atk 1.5, def 1.5}` mỗi đại cảnh giới (sức mạnh ~×2/bậc); `W.subPow [1,1.2,1.4]`; `W.fullBonus 1.07` khi đầy công lực chưa qua bình cảnh. Đột phá tiểu hồi 1/3 máu/tâm/thể lực; đại hồi đầy.
74. Cố gắng đột phá — V30 — BỎ tự đột phá; `dot_pha` (2/4/8 giờ): `chanceBreak=(0.10+0.32×tư chất/100)×(đại ×0.55; tiểu ×(1−0.1×sub))×giờ/4`, trần 92%; đan (Tụ linh đan tiểu; Phá cảnh đan/cơ duyên đại) thì chắc chắn; `doBreak(s,how,kind)`. Đạo tâm làm tỉ lệ giảm tới −20% (V41).
75. Đan đột phá — V3,V31,V32 — Tụ linh đan `24×1.5^cg`×2 (V31), Phá cảnh đan `80×1.8^cg`×2; V32 đổi tên theo cảnh giới (`W.misc.pillTier`: Tụ khí tán … Thông huyền đan; Phá chướng đan … Phá hư đan); lên đại cảnh giới đan cũ vô dụng (`m.junkPills`).
76. Tư chất (thiên tư) — V4 — 1 số duy nhất; tốc độ NPC = thiên tư/55, main = 0.6+thiên tư/150. Tư chất hệ `m.sch` (7 hệ, 0.7–1.3 theo seed) nhân tốc độ thuần thục/học.
77. Luyện công theo giờ — V20,V25b,V47 — `luyen_cong` 2/4/8h, 16h = 1 "ngày luyện" cũ. Tĩnh tọa tăng thuần thục +h/7 (V36b), tham ngộ 4.5. Bỏ mệt mỏi cũ thay bằng thể/tâm lực.
78. Công lực theo giờ — V48 — mọi việc quy về ~1.2–1.5× luyện công cùng giờ: tuần tra, tỉ thí, săn thú, thỉnh giáo, học công pháp trong trại, học võ (`hoc_vo`: học phí `10+4cg`; V30b). Sửa lỗi 2–5× trước đó.
79. Chán việc `jobFatigue` — V40 — làm lặp 1 việc liên tiếp thu nhập giảm tới −40%.
80. Kỳ ngộ cảnh giới — V3,V14 — kỳ ngộ ngẫu nhiên 0.6%→3%/ngày, "Thử luyện sinh tử" ở võ quán (V3); bỏ tự đột phá V30.
81. Ngộ qua bình cảnh nhỏ — V3 — thiên tư ≥ 40+6rk+8kỳ, Tụ linh đan, ngộ 4%+thiên tư/1500 mỗi lần luyện, hoặc thưởng "Cảm ngộ".

## 9. CÔNG PHÁP / TÂM PHÁP / THUẦN THỤC / Ô TRANG BỊ
82. Hai loại công pháp & ô — V24 — `role:'main'` (võ kỹ chủ động) cần ô: `2+floor(cg/3)` ô, ô đầu 100%, các ô sau 60%; `role:'body'` (bị động) luôn bật, chiếm điểm chứa `4+floor(cg/2)` (`tamHai`) theo trọng số `w`; vượt thì yếu theo tỉ lệ `sức chứa/tổng w`. (Thay "1 main + 3 body" của V23.)
83. Hệ quan hệ — V24 — `W.schRel`: hợp +1 (quyền–ngoại, nội–ngoại, binh–nhiệt, nội–hàn, ma–ngoại, nhiệt–ma), khắc nhiệt–hàn −1, nội–ma −1, hàn–ngoại −0.5, cùng hệ +0.5; tương tác `1+Σ` (hợp +0.07×rel, khắc −0.15×|rel|) kẹp 0.4–1.4 (`statsOf`); tốc độ học `synMul` 0.5–1.5. Vũ khí có hệ (hàn thiết = hàn): võ kỹ chính ×`1+0.1×rel`.
84. Loại vũ khí & hợp — V23,V47 — `m.wtype`: quyền thủ/gậy/kiếm/đao/thương, hệ số `aff` mỗi võ kỹ; `doi_loai` giá `25×(tầng+1)`; V47 túi vũ khí `m.arms` mỗi loại một món, `cam_vu_khi` 6 phút, đúc thêm không mất cũ.
85. Công pháp liên tục & trần theo cảnh giới gốc — V34,V34b — sức mạnh tăng liên tục theo % thuần thục (`0.35+0.65×%`); mỗi công pháp có cảnh giới gốc `g` (khởi đầu 1–2, trung 3, cao 4); tầng t chỉ đạt khi cg ≥ g+t−1 (`capTier`), trần `maxMas=100×trần tầng/số tầng`; sức mạnh theo `e=g−1+Σd^i` (`tierDecay` 0.8), `skillScale 2.0 × 0.6×1.3^(e−1)`. Bộ đủ ô thuần thục tối đa ≈ ×2.0–2.8 so với không công pháp; một bậc cg ≈ ×2. Thuần thục 0.6–1.2 (V23).
86. Tâm pháp — V33,V33b,V34 — `xinFa(m,mode)`: `T=clamp(min + span×S/ref)`, `W.xinFa {min 0.5, span 5.5, max 10}`; khởi đầu ≈ 1–1.8, đầy không cộng hưởng ≈ 6, cộng hưởng ≈ 7.5, khắc ≈ 2.6. Mode 'tinh' (tĩnh tọa, tham ngộ) vs 'vo' (luyện võ, nhân độ hợp và vũ khí `1+0.8×atk`, tối đa +48%). Trọng số: Liệt Hỏa/Hàn Băng/Kim Chung/Huyết Ma 2, Huyền Quy 2.5, Thanh Vân 3. `gainPw(s,amt,raw,mode)`; nguồn tu vi khác nhận √T. Thưởng tu vi mô phỏng nhân T.
87. Học công pháp — V25,V30,V30b,V46 — không tốn bạc buổi học; bí tịch `mua_bi_tich` (thái tổ quyền 80, thiết bố sam 90, dưỡng sinh 70, truy phong kiếm 160, phá giáp thương 160); `tu_hoc` (4h, 36 tâm lực): tiến độ `1/(6×dif)×thiên tư/55×tư chất hệ×synMul×hiệu suất tâm lực`; V46 chỉ tự học tiếp công pháp ĐÃ có tiến độ (`m.prog`) — đầu game không có danh sách tự học. `hoc_thay`/"xin giảng pháp" (V25→V30b): người biết đúng dạy hệ số 1, cùng/hợp hệ cg cao hơn hệ số 0.5; người thân/sư phụ miễn phí nhưng hỏi quá 2 lần/7 ngày −3 thiện cảm; người khác biếu `12+6cg`. `town:false` (Huyết Ma, Thanh Vân, Huyền Quy, Du Long) không tự học trong trấn.
88. Quên công pháp — V24 — `quen_cong_phap` 30 phút; mất tầng, giữ `m.mem`; học lại thuần thục khôi phục 60%.
89. Thuần thục khi chiến đấu — V31 — `duel`: thắng +`1+1.5×tỉ lệ sức mạnh địch`, thua/chạy +0.8×tỉ lệ; ×hệ hợp.
90. Khởi đầu công pháp — V23 — hào môn Truy Phong Kiếm + kiếm thép luyện; thường Phá Giáp Thương + thương; khất cái Đả Cẩu Bổng Pháp + Dưỡng Sinh Quyết + gậy.
91. Hợp lực (combo) — V3,V23,V24 — `W.combos` (4 cái, vd Băng Hỏa Tương Kích) giữ nguyên.
92. Giới hạn thuần thục khi chạm trần — V29i,V34b — `tham_ngo` bị chặn khi chạm giới hạn cảnh giới; thưởng bỏ công pháp chạm trần.

## 10. CHIẾN ĐẤU / ĐA ĐẤU / TRỢ CHIẾN / KẾT TRẬN (GIẾT / THA)
93. Chỉ số chiến đấu — V45 — Tấn công, Phòng ngự, HP, Nội công, Tốc độ, Chính xác, Sắc bén, Xuyên giáp. Tốc độ: nhịp chung `T=tempoCap×S/(S+tempoK)`, nhịp mỗi bên `T×(tốc độ/S)` kẹp 0.4–2.5. Trúng = chính xác/(chính xác+né), 0.1–0.97. Chí mạng quy từ `mod.crit`, sát thương ×2 (`W.combat.critd`). Hút máu/độc/làm chậm là hiệu ứng công pháp. Ai ra đòn trước ngẫu nhiên.
94. Nội công — V45 — pool theo cg và công pháp nội, hồi 5%/nhịp; `fx on:'atk'/'def'`, mạnh dần theo lĩnh ngộ (0.5–1). Phá Giáp Thương +30% sát thương +15% xuyên giáp −phòng ngự địch ≤3 tầng; Liệt Hỏa +30% thiêu có tầng; Hàn Băng −tốc độ ≤4 tầng; Đả Cẩu làm chậm nhẹ; Thanh Vân +40%; Kim Chung khi bị đánh −40%; Huyền Quy −25%. Debuff có tầng/`dur`, thiêu theo % máu tối đa.
95. Chiến đấu theo tâm/thể lực — V25b,V45 — thể lực dưới nửa thì công giảm tới 20% (V25b); V45 `combatStats`: thể lực → công/thủ/tốc, tâm lực → nội công/chính xác/sắc bén; ≥60% đủ, cạn còn 75%. Đan hồi huyết tự dùng tùy `m.autoPot`.
96. Chiến đấu cơ bản — V1,V31 — tự động; không hồi HP, dùng đan tự động (V32 bỏ tự dùng tích cốc đan). Chênh 1 cg gần như quyết định ban đầu; sau V34b đủ công pháp có thể vượt cấp.
97. Đa đấu & trợ chiến — V44 — `teamFight`/`assistants`: mỗi đòn nhắm kẻ địch đầu còn sống; `aoe {n,f}` (Liệt Hỏa n=3 f=0.55, Hàn Băng n=2 f=0.6, Đả Cẩu n=2 f=0.45, Thanh Vân n=2 f=0.5). Trợ chiến theo tính cách (trọng nghĩa/nhân từ/hào phóng/thương gia đình dễ; nhút nhát/đa nghi khó), hô hoán (người ít thân, xác suất thấp), tối đa 3/bên. V45: 1v1 gọi cùng `teamFight`. Chưa: lập đội tấn công, chọn mục tiêu theo đòn.
98. Thắng kẻ địch có tên — V29,V29b — lựa chọn `victory`: giết + lục soát (bạc nhiều, đan; kích hoạt `slain` báo thù; giết người nha môn/Thanh Long Hội bổ đầu/huyện lệnh/bang chủ ghi hận, tăng chú ý), tha + bồi thường, tha không đòi gì (người chính trực quý, V29 +1 khí vận → V29b bỏ). Kẻ bại tự quyết `plea`: kiêu hãnh (chỉ kết liễu/tha), tham (xin tha dâng bạc: nhận bồi thường/tha/kết liễu), còn lại quỳ xin tha. Côn đồ vô danh tự động lục túi. `lootOf` theo cg và tham.
99. Sức mạnh → tiền — V29,V34b,V37 — thu nhập nhân theo sức mạnh thật liên tục `1+0.35×clamp(log2(sức mạnh/12.7)−1,0,5)` (V34b); V37 mỗi việc scale bộ chỉ số riêng (xem mục 12).
100. `powerRk` — V23,V32b — cg tương đương theo sức mạnh thật, `floor(log2(sức mạnh/12.7))` (V32b sửa lỗi phình).
101. Công thành — V1,V6,V40 — `forceScores`: sức quan quân = quan chức + đồng minh × `dBase 0.6` × nhiễu × `prepMul` (thành phòng tối đa ×(1+`prepW`)); người chơi thủ thêm `mainPower×pW(0.35)×prepMul`; `assaultD` Khó 1.25. Anh hùng thủ thành cần đánh bại hẳn sơn tặc (hoặc sức mạnh rất cao); sát nút chỉ "bình dị". Vạch tội huyện lệnh: phòng thủ +30% (V14).
102. Plot ẩn — V6,V13 — huyện lệnh bắt tay sơn trại (ngày 7–12, `dealRoll` định sẵn, cần 3 bằng chứng, vu cáo trước khi hình thành phạt 100 bạc V26); sư gia nội gián; trại chủ Kim Chung Tráo + Liệt Hỏa Đao; thiếu gia Triệu; di tích Hồng Sơn đào ngộ Huyết Ma Công.
103. Sư gia cử sát thủ — V26,V36 — theo chú ý của sư gia (không còn theo "ẩn mình"): mỗi lần dò hồ sơ +9 (×1.6 dồn dập 4 ngày), `att≥32` và ≥2 bằng chứng thì cử người; giãn ≥4 ngày an toàn.
104. Kết cục tốt/chết — V5–V48 — 11 ending; bot báo cáo mới nhất V48: chết 32/24/47% (Dễ/Vừa/Khó). Sức mạnh NPC đầu map: hào môn thắng tay đôi trại chủ ≈79%, huyện lệnh ≈52% (V34b).

## 11. TÂM LỰC / THỂ LỰC / ĐẠO TÂM / ĂN UỐNG
105. Ăn uống — V2,V3,V31,V32 — cơm 2 bạc/ngày; đói: luyện kém 40%, từ ngày 3 mất 6% máu/ngày; tích cốc đan 9→18 bạc / 10 ngày (V32), không tự dùng; `dung_dan`.
106. Tâm lực & thể lực — V25,V25b,V42,V47 — hai thanh `m.mind`/`m.body`. V25b: việc chân tay tốn thể lực tăng tâm lực; việc đầu óc ngược lại; điều tức hồi cả hai; tùy hệ công pháp (`W.vigor.he`: nội tốn tâm −10/giờ thể +1.5; ngoại tâm −3 thể −6; quyền/binh −6/−4; nhiệt −8/−2; hàn −8/−1; ma −7/−4) × cường độ (tham ngộ 1, tự học 0.9, chỉ điểm 0.5, luyện 0.3). Hiệu suất giảm khi cạn (tối thiểu 30%); cần ≥ nửa lượng để bắt đầu tham ngộ/tự học/chỉ điểm. Đột phá đại xung mãn, qua bình cảnh nhỏ +20, lĩnh ngộ tầng +30.
   V42: qua ngày chỉ hồi `wake` 50% mức tối đa (đói/bệnh 70% của đó), `costMul 2.5`, `restMul 1.3`. V47: tối đa `vigMax = 100×(sức mạnh trần cg & tiểu cg / Có chút võ nghệ trung kỳ)` (×2/đại, ×0.83/1/1.16/tiểu); `VCS` 0.85–3; thể lực ×1.1, tâm lực ×2.2 (thay 2.5); tĩnh tọa không tốn thể lực; `restMul 2.3`, điều tức làm ở mọi nơi. Hiển thị "Lực chiến" = √(HP×ATK).
107. Đạo tâm — V41 — 0–100, mức gốc 70 (`origins.X.dao`); hồi `2+10%` khoảng cách, điều tức +7, trên gốc giảm 0.7/ngày. Giảm: thua trận (−7, tỉ thí 30%), nuốt giận, đáp trả vụng, mô phỏng, nghịch chuyển; tăng: thắng (+1 đến +4), đáp trả sắc, điều tức. Ảnh hưởng: tu vi/thuần thục ×0.7–1.05, đột phá tới −20%, dọa lui ±0.3%/điểm, <25 → 25%/ngày tâm thần bất ổn (tâm lực −12). NPC có đạo tâm riêng: <35 không gây hấn/đe dọa, <30 không thách đấu người chơi; bị bắt giam/ám sát hụt −12.
108. Chế giễu — V41 — `tt_che`: NPC ngã lòng, giảm thiện cảm, dễ đánh trả; NPC kiêu ngạo ghét bạn tìm đến châm chọc (nuốt giận / đáp trả / nhận thách đấu).
109. Tình trạng người chơi — V4 — đói ≥2 ngày thì bệnh; chữa y quán 15 bạc; sung 6 ngày sau đột phá.
110. Khí vận — V10,V11,V36,V40,V41 — 0–100 (khởi điểm V11: hào môn/thường 60, khất cái 65; V31 55; V36 khất cái 60); dịch tỉ lệ thành công 1 bậc logit/25 điểm (`lrnd`,`goodU`,`badRoll`); ảnh hưởng chí mạng ±12%, giao thiệp ±15%; V37 nhân thu nhập 0.8–1.2. Trôi về gốc 3%/ngày; kỳ ngộ +8, giúp việc riêng +2. Hiện chỉ giảm trong mô phỏng (parabol); không còn là cái giá mô phỏng (V41).

## 12. THỜI GIAN 24H / DI CHUYỂN / LỊCH NPC / KINH TẾ VIỆC LÀM
111. Đồng hồ 24 giờ — V20 — thức 6:00, tự nghỉ 22:00 (hoặc `qua_dem`, hoặc <30 phút); mọi việc tốn giờ `W.dur` (mua 18 phút, kết giao 2h, đào mỏ 10h…); `endDay` lo ăn, thu nhập, biến cố; thu nhập thụ động mỗi tuần (V29e).
112. Di chuyển — V20,V27 — tọa độ `W.locations`; đi bộ `4km/h×(1+0.18cg)`, đường vòng ×1.3; xe ngựa ×3, 1.6 bạc/km; `travelTo(s,nơi,xe?)`, `m.arrive`; giao diện chỉ cho làm việc tại nơi đang đứng, cửa sổ chọn đi bộ/xe; engine `doAction` vẫn tự đi (cho bot).
113. Lịch NPC — V20 — `W.routes` (sáng/chiều/tối mỗi NPC một địa điểm); việc có chọn NPC tự đi tới; sơn trại luôn ở trại; chưa có đường đi giữa điểm.
114. Thu nhập theo bộ chỉ số — V37 — `JOBS`: bốc vác (Công 0.5+Thủ 0.45), đập sắt (Công+Tư chất), tuần tra (Công+Thủ+Phong thái), săn (Công+Nhanh nhẹn), hộ tống (Thủ+Công+Phong thái), dạy võ (Tư chất+Phong thái+Tâm pháp), buôn (Mị lực+Tư chất), xin ăn (Mị lực+Nhanh nhẹn); × Khí vận 0.8–1.2; chỉ số nén `1+0.85×log2(x)`; `gm(s,g,job)`, `jobMul`, `jobRatios`. Số: bốc vác cg3 tay không ×1.77, đủ công pháp ×4.13.
115. Thành phòng — V40 — `s.city.def` 4 mặt (binh khí, quân lương, y dược, dân binh) 0–100, `PREP`: đập sắt+đào mỏ→binh khí; săn, hộ tống, buôn, làm thuê→quân lương; phụ y quán→y dược; dạy võ, tuần tra, học võ, tỉ thí→dân binh; thất bại không góp. Giảm thành phá của người Thường 25%→12% (PREP=60 vs 0).
116. Lương/thu và việc mới — V32 — tuần tra `(12+6cg)×2`, đập sắt `(9+2cg)×2`, lương bổ khoái `(5+3cg)×2`; `ho_tong` (cg≥2), `day_vo` (cg≥3). Thu nhập làm thuê/xin ăn +30% (V31). Việc kiếm lợi kéo dài 8–12 giờ (V21 giữ).
117. Thu nhập thụ động — V2,V3,V29e,V31 — hào môn 16/ngày; thường 35→45/tuần; mồ côi 15–55/tuần.
118. Gợi ý "thầy hứa" — V27 — `hint`: Dưỡng Sinh Quyết sau 4 buổi phụ y quán (`study.yq===4`); tương tự học võ, đập sắt, học trong trại. Học tốn 6 giờ (V24b).

## 13. KHÁC
119. Ending (11) — V5 — chết, vượt giới hạn, hắc đạo xưng vương, phản đồ bị diệt, diệt trại, thành phá, sống dưới bóng sơn tặc, thanh trừ nội quỷ, anh hùng thủ thành, phú giáp, sống sót. Hắc đạo cần cg 4 hoặc trại chủ tin (hảo cảm ≥40) (V14).
120. Chân dung ghép — V49 — tools/anh/: ghép chi tiết (mắt+mày, mũi, miệng, chấm biểu cảm) lên khuôn mặt trống theo tuổi×giới×dáng mặt; FLUX.2 klein 4B; Postgres Docker cổng 5433 (`slot_types`, `faces`, `face_slots`, `details`, `placements`, `combos`). Không đổi engine.
121. Công cụ đo — V19,V24b,V26,V40 — `tools/the-hien-dau-co.js`, `tools/thuc-te.js`, `tools/kiem-tra-cong-huong.js`, `tools/lo-trinh.js` (`ASSAULT`, `PACE`, `PREP`, `NOTAGS`, `NOFOOD`), `tools/lo-trinh-save.js`, `tools/nhat-ky-choi.js`; `E.setHousekeeping(false)`.
122. UI — V6,V27,V32,V42 — 5 tab (Hôm nay, Nhân vật, Mô phỏng, Thế giới, Nhật ký); thanh trên đạo tâm/tâm/thể/lực chiến; Túi đồ; Sổ thiên cơ.

## ĐÃ BỎ / BỊ THAY (kèm vòng thay)
- Giãn thời gian `tm=4`, ván 180 ngày, đột phá cực chậm `pw 0.4`, giá mô phỏng theo độ sâu `(0.35+0.65×độ sâu/tối đa)` — V21 → V22 đảo về nhịp 30 ngày (`tm 1`, pw 2.4, giá cố định theo cg); độ sâu `20×1.55^cg` giữ; V23 pw 2.4→1.0.
- Giảm độ tin tin tức theo ngày (4%/ngày, sàn 25%) — V8 → V9 gỡ; V13 tin mô phỏng luôn đúng.
- Thiên đạo "chú ý" cộng dồn — V3 → V8 theo từng lần mô phỏng; V9 "nghịch vận" (kẻ thù mạnh, giao thiệp xấu, tu luyện chậm, NPC xa lánh) → V10 thay bằng khí vận; nhiều phần bỏ (NPC xa lánh/kẻ thù hung hăng/giao thiệp xấu/tu luyện chậm theo ngày).
- Thiên đạo tác dụng cả ngoài đời — V3 → V7 chỉ trong mô phỏng.
- Khí vận là cái giá mô phỏng thật — V40 → V41 thay bằng đạo tâm.
- Thanh trượt độ dài mô phỏng — V3–V41 → V42 bỏ (luôn tối đa); giá tăng dồn dập theo tần suất — V40 → V42 bỏ `escal`.
- Mô phỏng "Tin làm ăn"/`ban_tin` đầu tiên — V19 → V27 bỏ; V28 bán tin trở lại (nhỏ giọt, mỗi tin một lần, không thưởng mô phỏng).
- Thưởng mô phỏng chết mất thưởng (30% tu vi) — V3 → V12 bỏ, đủ lựa chọn nhưng nhỏ lại.
- Thưởng tu vi 20%/lần giảm dần — V2 → V21/V22 công thức tích lũy → V32 ×0.93 min 0.6.
- Mệt mỏi luyện công liên tục — V2 → V25 tâm lực → V25b thể/tâm lực riêng (bỏ mệt mỏi cũ).
- Tự đột phá (đủ công lực / thiên tư cao / 3% cơ duyên) — V3,V14 → V30 bỏ, thay `dot_pha`.
- Thưởng "phá bình cảnh nhỏ" quy đổi giá đan — V29i → V30 bỏ; V48 bỏ cả bản "bước dùng đan thì bạn trả tiền đan".
- Ẩn mình / Phô trương +1/+2 giả cảnh giới, bị lật tẩy (`expose`), thách đấu → thua bị lật tẩy mất 8–12 hảo cảm — V19 → V36 bỏ, thay Phát lực/Uy áp không giả cảnh giới; V45 thêm Thu liễm.
- Thanh "Bị thèm muốn" và chip — V22 → V22b ẩn; V35 chú ý theo từng NPC làm thanh chung chỉ phụ; V44 thèm muốn/nghi ngờ tính tại chỗ (`covOf`,`susOf`).
- Kỳ ngộ theo từng nhân vật (`ENC` 11 kỳ ngộ: hàng thịt đâm lén, Lý Tam Đao trả thù, sư gia mật báo, Quan Nhị truy sát, Mạc Phú cướp; bổ đầu báo ngày, bà lang, Thằng Chuột, thợ rèn, võ quán chủ…) — V16 → V44 `ENC` rỗng, thay bằng hành vi tự sinh (`pickSponsor`, `guideVisit`, `tipVisit`).
- "Kỳ ngộ chỉ điểm `day_<npc>`" — V30 → V44 thành `guideVisit`.
- Ngày công thành 66–75 / ván dài — V1 → V14 nén 24–30.
- Sức mạnh đến từ cảnh giới nhân 1.5/bậc — V1 → V29h (`realmX`, ~×2/bậc) → V34b công pháp theo cg gốc.
- Công pháp: 1 main + 3 body cố định (V23) → V24 `main` cần ô (2 + cg/3) và `body` luôn bật chiếm điểm chứa; mốc tầng cứng theo cg (V23) → V34 liên tục theo % → V34b trần theo cg gốc `g`.
- Tâm pháp `T` 0.7–1.8 (V33) → 0.7–2.6 (V33b) → `W.xinFa {0.5–10}` (V34).
- Bộ hệ thống lưu: 5 tự lưu + 5 lưu tay (V1/V26b) → V41 chỉ 1 điểm/ngày + ↶ Nghịch chuyển (tốn lượt và đạo tâm).
- Học võ phí 30 bạc (V24b) → V25 bỏ, V30b lại `10+4cg`; học công pháp đầu game có danh sách tự học (V25) → V46 phải có nguồn.
- Thưởng bạc từ khí vận khất cái: tin Cái Bang 50% → 15% → 22% → 26% (+×1.15/×1.4).
- "Giải đáp" kết thúc thắng: tha không đòi gì +1 khí vận (V29) → V29b bỏ.
- Tin tức: Tin ngày công thành biết trước 29 ngày — V26c cắt tầm 10 ngày (mô phỏng không bị cắt).
- Vào chiến đấu: bắt đầu chỉ ATK/DEF/HP/crit/pierce/speed/lifesteal (V1) → V45 8 chỉ số, hút máu/độc/làm chậm thành hiệu ứng công pháp; mỗi đòn chỉ nhắm đầu tiên (V44) → V45 gộp 1v1 vào `teamFight`.
- Kết thúc ván khi thành phá (V2 sạn 5) → V22 hậu kỳ trong mô phỏng; thực tại vẫn kết thúc.
