# P4 — Đặc tả chiến đấu theo công pháp (bản đầu, 2026-11-25)

> **Từ 2026-12-03 (the_gioi/105 §9f): trận chạy theo 5 Slot + Thế (the_gioi/96). §2, §3 và §10 dưới đây là mô hình E cũ, đã thay; §4–§6 còn đúng trừ khắc hệ (nay là khắc kình).**

Nguồn: `the_gioi/25` §1–6, `DATA_HE.ky_nang_khung` (khac, hop, trang_thai_xau, chi_mang). Người dùng chốt: theo hệ công pháp + tương sinh tương khắc; không đặt mục tiêu tỉ lệ thắng cứng; nhân vật "xịn" có nhiều công pháp, công pháp tốt hơn ở cùng cảnh giới. Mọi con số dưới đây là **tạm**, gom trong hằng `CF` để chỉnh.

## 1. Đấu thủ (fighter)
`{ ten, ben:'ta'|'dich', hp, hpMax, nc, ncMax, tl, tam, cs:{tan_cong, phong_ngu, toc_do, hoi_tam, chinh_xac, ne_tranh, xuyen_giap, hut_mau}, khi_van, he (nguyên tố chủ, có thể null), ky:[{k (kĩ năng DATA_HE), tang, so_tang, cd:0}], tt:{} (trạng thái xấu: id → {tang, con}), buff:[{cs, v, con}], thanh: 0 }`
- **Người chơi:** chỉ số = `NV.chiSo()` × `mod()` của demo (thương thế, ẩn thân, buff); HP = min(S.hp, TT.hpMaxHd()); NC = S.nc; khí vận = S.khi_van. Kĩ năng = những kĩ năng **đang vận** (`S.kn_van`) có `hieu_ung_chu_dong`, theo thứ tự ưu tiên `S.kn_uu` (nếu có).
- **Hệ chủ** = nguyên tố của công pháp/tâm pháp đang vận có tầng cao nhất (không tính "vo"); không có → null (trung tính).
- **Hai trục kĩ năng (chốt 2026-11-25):** trục 1 = **dải = đại cảnh giới** chứa nấc bắt đầu (`KN.dai`; nấc là tiểu cảnh giới: Phàm Phu 1, Ngoại Luyện 2–4, Nội Tức 5–7, Thông Mạch 8–11, Hóa Kình 12–15, Đại Tông Sư 16–18, Cực Cảnh 19); trục 2 = **phẩm/màu trong dải**. Địch luôn dùng kĩ năng đúng dải của nấc mình (`KN.daiNac(lv)`, thiếu thì lùi dải); bậc địch chọn **vị trí phẩm** trong các phẩm có ở dải đó: thường = 2 phẩm thấp nhất, tinh anh = phẩm 2–3, thủ lĩnh = 2 phẩm cao nhất. Nguồn: thế lực mình → phổ biến → mọi nguồn cùng dải. Yêu thú: đòn theo hệ, đúng dải, phẩm thấp nhất.
- **Kẻ địch (mô hình E):** 1 võ kĩ (đánh thường) + công pháp theo bậc (thường 1, tinh anh 2, thủ lĩnh 3–4) + 1 tâm pháp (tinh anh, thủ lĩnh); công pháp/tâm pháp chỉ khi địch đại ≥ 2. Bảng số kĩ năng bên dưới là bản cũ (ATB); số công pháp theo `CF.bac[...].cp`.
- **Kẻ địch (chỉ số):** `NV.goc(lv)` × `CF.dichGoc` (0.9) × hệ số bậc. Bậc địch theo độ khó:
  | độ khó | bậc | số kĩ năng | phẩm | tầng | hệ số chỉ số |
  |---|---|---|---|---|---|
  | de | thường | 1 | ha | 1 | 0.95 |
  | vua | thường | 2 | ha/trung | 1–2 | 1.0 |
  | kho | tinh anh | 3 | trung | 2–3 | 1.08 |
  | rat_kho | thủ lĩnh | 4 | trung/thuong | 3–max | 1.15 |
  Kĩ năng địch lấy từ: kĩ năng của thế lực (`k.the_luc === theLuc`) nếu đủ, rồi bù `pho_bien`; điều kiện `nac_bat_dau ≤ lv`, `kich_hoat !== false`, có `hieu_ung_chu_dong`, không lấy phẩm `than`. Mỗi kĩ năng địch cộng chỉ số bị động như người chơi (`chi_so_bi_dong × heSoTang`). Yêu thú: không có kĩ năng người; có 1 "đòn thú" theo hệ ngẫu nhiên (seed theo tên) dùng kĩ năng công pháp cùng hệ hạ phẩm làm khuôn.
- Khí vận địch = 50.

## 2. Thời gian (mô hình E, chốt 2026-11-25; mô phỏng gốc `tools/he/x07_thoi_gian_thuc.js`)
- Trận chạy theo **thời gian thực**: bước `CF.dt` = 0,05 giây, tối đa `CF.tMax` = 90 giây; hết giờ → so % khí huyết trận còn lại, bên cao hơn thắng.
- **Khí huyết trận** = khí huyết thật × `CF.hpTran` theo nấc của ta (nấc ≤ 5: 5,4; nấc 6: 6,0; nấc ≥ 7: 6,6), cả hai bên, để trận kéo dài đủ thấy nhịp chiêu. Khí huyết thật sau trận = % khí huyết trận còn lại × khí huyết thật (thương thế ngoài bản đồ không đổi thang). Mọi con số hiển thị (sát thương, hpTa/hpDich) quy về thang thật.
- Mỗi giây, mỗi bên: DoT tick mỗi `CF.dotTick` = 1 s; trạng thái và buff đếm ngược theo giây (trạng thái 3 s, gây lại làm mới); hồi nội công `CF.hoiNcGiay` = 4 %/s (nhiễm độc, nội thương giảm 30 %/tầng); Chu Thiên 2 % khí huyết **gốc** + 3 % nội công mỗi giây (không nhân `hpTran`).
- **Tốc độ** chỉ làm hồi chiêu và nhịp đánh thường chạy nhanh/chậm: tiến độ mỗi giây = `toc_do_hiệu_dụng / tocChuan`, với tocChuan = tốc độ gốc `NV.goc(nấc)` của chính đấu thủ. Tốc độ bằng tốc độ gốc → 1 giây thật = 1 giây hồi chiêu.
- Choáng / đóng băng: dừng mọi hồi chiêu + đánh thường 1 giây (`CF.stun`). Tê liệt: 12 %/tầng làm hỏng một lần ra đòn (tốn tài nguyên, hồi chiêu vẫn về 0). Chậm giảm tốc độ như cũ (đủ 3 tầng → đóng băng 1 giây). Hai bên cùng hành động trong một bước → bên có tốc độ cao hơn trước.

## 3. Chọn đòn
- **Đánh thường**: chiêu `hieu_ung_chu_dong[0]` của **võ kĩ** đang vận, hệ số = `he_so_sat_thuong × CF.thuongHs` (0,5) × hệ số tầng như cũ, **giữ xuyên giáp và trạng thái xấu** của chiêu (xác suất trạng thái × `CF.thuongTT` 0,5), **không nguyên tố**, không tốn tài nguyên. Không vận võ kĩ → "Tay không" hệ số `CF.tayKhong` 0,4. Nhịp `CF.nhipThuong` = 1,0 s × tocChuan / toc_do. Đánh thường **không bao giờ chặn chiêu** và **không tạo trễ**; chỉ không chạy khi đang bị choáng, đang trễ chung hoặc đang dùng ngoại vật.
- **Công pháp = kĩ năng**: mỗi công pháp đang vận tự ra khi hết hồi chiêu riêng `cd = (CF.cdA × he_so_sat_thuong + CF.cdB) × tocChuan / toc_do` (2,5 × hs + 1 giây), bắt đầu trận ở `CF.cdDauTi` = 50 % hồi chiêu. Sau mỗi kĩ năng có **trễ chung** `CF.gcd` = 0,2 s (không đánh thường, không kĩ năng khác). Nhiều chiêu cùng sẵn → theo thứ tự ưu tiên `S.kn_uu`. Thiếu nội công: vẫn ra với uy lực × max(0,3; NC còn / NC cần), không gây trạng thái.
- **Tâm pháp**: chỉ số bị động như cũ + chiêu chủ động (buff bản thân) tự ra theo hồi chiêu `(thoi_gian_nhip + 2) × tocChuan / toc_do` giây, **không chiếm ô công pháp**; buff kéo dài `thoi_gian_nhip` giây (mặc định 4), chỉ số buff = `chi_so_bi_dong × 0,5 × heSoTang`.
- **Ngoại công**: bị động như cũ. **Trước Nội Tức (đại < 2)**: chỉ có đánh thường + ngoại công bị động.
- **Ngoại vật**: khí huyết < ngưỡng → dùng 1 vật (tối đa 4 lần/trận), khoá hành động `CF.vatKhoa` = 0,5 s.
- **Phát hiện phục kích (Linh Giác)**: ta bắt đầu với mọi hồi chiêu và nhịp đánh thường đã sẵn.
- **Thu liễm** (`opt.thuLiem`): người chơi không dùng công pháp có hệ số > 1,2, sát thương ×0,85; địch còn ≤ 15 % khí huyết → thắng, địch không chết (`kq.thuLiem = true`).
- **Nhật kí**: kĩ năng ghi từng dòng (có mốc giây); đánh thường được gộp: chỉ ghi riêng khi chí mạng hoặc gây trạng thái, còn lại cộng dồn thành dòng "x đòn thường, tổng y" mỗi ~`CF.gopLog` = 3 s.

## 4. Trúng, chí mạng, sát thương
- Trúng = `chinh_xac / (chinh_xac + ne_tranh × 0.5)`, kẹp [0.35, 0.97]. Trượt → không sát thương, không trạng thái.
- Chí mạng (the_gioi/25): `p = H_a·KV_a / (H_a·KV_a + H_d·KV_d)` với `KV = 1 + (khi_van − 50)/200` (kẹp ≥ 0.5); rồi × `CF.critScale` (0.5) → cân bằng ~25 %. Chí mạng ×1.5.
- Sát thương = `atk × hs × (0.9..1.1) × atk / (atk + def_hd)` với `def_hd = def × (1 − xuyen_giap_kĩ_năng − xuyen_giap_cs)` (kẹp ≥ 0). Công thức tỉ lệ, không có sàn "def trừ thẳng" → không có vách đá cứng.
- **Khắc hệ:** đòn có hệ A, bị đánh có hệ chủ D: A khắc D → ×1.3; D khắc A → ×0.8. Hệ null/vo → ×1.
- **Hợp (cộng hưởng):** trong bộ kĩ năng đang vận, mỗi cặp hệ hợp (bảng `hop`) +4 % tấn công; mỗi cặp khắc nhau trong bộ −4 % (tối đa ±12 %). Áp cho cả địch.
- Thấm ướt: đòn lôi/băng +15 %/tầng; đòn hỏa −10 %/tầng.
- `ti_le_sat_thuong_nguyen_to` (kĩ năng lai): phần đó tính hệ `nguyen_to_phu`, phần còn lại không hệ.
- Hút máu: hồi `sát thương × hut_mau`.

## 5. Trạng thái xấu (cả 15)
Gây theo `trang_thai_xau` của hiệu ứng: xác suất `xac_suat`, cộng `tang` (tối đa `toi_da_tang`), `con = 3` lượt (gây lại làm mới).
| id | tác dụng / tầng |
|---|---|
| thieu_dot, nhiem_doc, chay_mau | DoT đầu lượt = 4 % / 3 % / 3 % HP tối đa của bên bị (hoặc 0.15 × atk người gây, lấy cái nhỏ) |
| te_liet | 12 % mất lượt |
| choang | mất 1 lượt rồi hết |
| cham | −10 % tốc độ; đủ 3 tầng → thêm dong_bang |
| dong_bang | mất 1 lượt rồi hết |
| mu_toi | −10 % chính xác |
| choi_sang | −12 % né tránh |
| nut_giap | −10 % phòng ngự |
| suy_yeu | −10 % tấn công |
| troi_buoc | −8 % tốc độ, −10 % né |
| hoang_so | −15 % hội tâm |
| noi_thuong | −30 % hồi NC |
| am_uot | xem §4 |

## 6. Ngoại vật và hộ thân
- 4 ô ngoại vật (`S.chuan_bi.ngoai`: mảng tên vật phẩm trong `S.tui`, mặc định `['Thuốc cầm máu']`): khi HP < ngưỡng (`S.chuan_bi.nguong`, mặc định 35 %), dùng 1 vật ở ô đầu còn hàng, tối đa 4 lần/trận, thay cho lượt đánh. Thuốc cầm máu hồi 25 % HP; Rượu Thuốc hồi 15 % HP + 20 % NC. Trừ thật trong `S.tui`.
- Hộ thân: chưa có vật phẩm (P6), để ô trống.

## 7. Kết quả trả về
`{ win, lv, ten, giay (thời gian trận), luot (số đòn của ta), hetGio, nhip:[{l (số đòn ta đã ra), t (giây), ai:'ta'|'dich', don (tên đòn), dmg, crit, truot, khac:'khac'|'bi_khac'|null, tt:[tên trạng thái mới], hpTa, hpDich, ghi (câu tiếng Việt)}], ta:{hp,hpMax,nc,ten,ky:[tên]}, dich:{hp,hpMax,ten,he,bac,ky:[tên]}, thuLiem, dungVat:[tên], luot }`
Sau trận ghi lại S.hp, S.nc, S.tl, S.tam. Thuần thục: mỗi kĩ năng người chơi đã dùng ≥ 1 lần cộng `KN.tu(id, 0.5, 'thuc_chien')` (nếu có).

## 8. Đường cong cảnh giới và tầng lĩnh ngộ (chốt 2026-11-25)
- Nấc = tiểu cảnh giới; 7 đại cảnh giới. **Đại cảnh giới là bước nhảy**: khí huyết/tấn công/phòng ngự × `NV.BUOC.tieu` (1,2) mỗi tiểu cảnh giới, × `NV.BUOC.dai` (1,6) khi sang đại mới → lực chiến ~×1,5 / ~×2,7. Tốc độ, hội tâm, chính xác, nội công, thể lực, thức hải vẫn tuyến tính.
- Công pháp trải nhiều đại cảnh giới (`nac_bat_dau`–`nac_toi_da`); bị động là % nên tự lớn theo chỉ số gốc.
- Tầng lĩnh ngộ theo cấp số nhân: hệ số bị động `0,4 × 2,5^((tầng−1)/(số tầng−1))` (0,4 → 1); đòn chủ động × `0,6 + 0,4 × hệ số tầng`.

## 9. Thông Mạch (đại cảnh giới 3, nấc 8–11; M3, số tạm trong `CHIEN.CF.tm` và `TM.CF` ở `he/thong_mach.js`)
- **Chu Thiên (trong trận)**: đấu thủ đại ≥ 3 (người chơi không tắc nghẽn; địch luôn có) mỗi giây hồi 2 % KH gốc + 3 % NC tối đa (cộng vào 4 %/s NC sẵn có) — xem §2; nhịp chỉ ghi "vận Chu Thiên" lần đầu. `kq.chuThien` = tổng KH ta hồi.
- **Ngoài bản đồ**: bọc `ddTroiGio(h)`: đại ≥ 3, không thương, không tắc nghẽn → mỗi giờ +3 % KH (≤ hpMaxHd) và +6 % NC tối đa.
- **Linh Giác** `LG = 10 + 4×(nấc−8)`: né tránh += LG, hội tâm += 0,5×LG (cả địch đại ≥ 3). Phục kích: xác suất `min(0,6, LG/100)` phát hiện → `opt.tienCong` (ta bắt đầu với mọi hồi chiêu đã sẵn). TODO: tin ẩn của mô phỏng chưa có.
- **Tắc nghẽn kinh mạch** `S.tac_nghen = {ngay:3}`: đột phá thất bại với nấc đích ≥ 8 → 50 %. Tắt Chu Thiên (trận + bản đồ), NC tối đa −20 %, tỉ lệ đột phá −15 %; −1 ngày mỗi ngày qua; y quán chữa (giá như trọng thương, 4 giờ).
- Mô phỏng: `tools/he/x06_thong_mach.js`.

## 10. Chia kĩ năng theo ô (mô hình E, chốt 2026-11-25)
| Nhóm | Ô | Vai trò trong trận |
|---|---|---|
| Võ kĩ | **1 ô** (mọi đại cảnh giới) | Đánh thường: lấy chiêu đầu của võ kĩ đang vận (hệ số × 0,5, giữ trạng thái xấu/xuyên giáp) |
| Ngoại công | 0 / 3 theo đại | Chỉ bị động |
| Công pháp | từ Nội Tức (2 → 6 ô) | Kĩ năng: tự ra khi hết hồi chiêu riêng (2,5×hs+1 s) |
| Tâm pháp | từ Nội Tức (1 → 5 ô) | Bị động + chiêu buff bản thân tự ra theo hồi chiêu thoi_gian_nhip+2 s |
- Ván cũ đang vận > 1 võ kĩ: khi nạp, giữ cái đầu trong `S.kn_uu`/`S.kn_van`, thôi vận phần còn lại (`MK.diTru`, gọi từ `NV.dam`).
- Giao diện: ngăn Kĩ năng ghi "Võ kĩ (đánh thường) 1 ô", nhãn "đánh thường ×…" / "hồi chiêu ~x s"; ngăn Chuẩn bị trận: mục Đánh thường, thứ tự ưu tiên chỉ cho công pháp. Màn trận diễn lại theo thời gian thật (×1/×2/×4, ⏭ xem ngay).
- Sắp có: tạm dừng, đổi công pháp, bỏ chạy giữa trận.
- Mô phỏng: `tools/he/x02_mo_phong_chien.js`, `x06_thong_mach.js` (dùng `CHIEN.danh`); `x07_thoi_gian_thuc.js` giữ làm bản so sánh/hiệu chỉnh.
