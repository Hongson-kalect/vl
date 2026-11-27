# Mị lực và đạo tâm — đề xuất cơ chế (2026-11-27)

> **Trạng thái: ĐÃ DUYỆT + ĐÃ CODE 2026-11-27** (áp dụng cả hai; đạo tâm ảnh hưởng tu luyện và đột phá) — `demo/he/mi_dao.js`. Làm M1, M3, D1–D6, hiển thị Hồ sơ; M2, M4 để sau. Chỉnh: daoF / hệ số đột phá chuẩn hoá theo gốc 70 (ở 70 = ×1), có thưởng ×1,11 khi ≥ 85 (câu mở §5 thứ hai: giữ thưởng). Mị lực NPC theo tính cách (câu mở thứ nhất: công thức M1). Số đều tạm, lấy từ bản cũ.
> Nguồn: `game/engine.js` + `game/data.js` (charmOf, daoOf/daoAdd/daoF/daoBase, W.daoFx), `thiet-ke.md` Vòng 4, 37, 40–45; A#49, 55, 56, 107, 114; KE-HOACH-AP-THIET-KE Q5 (mô phỏng không tốn đạo tâm).
> Hiện demo không có hai chỉ số này (không trùng với tâm lực = tài nguyên tiêu hao, tâm phiền = phạt tạm thời khi tĩnh toạ dồn dập, khí vận).

## 1. Mị lực — chỉ số xã giao (0–100)
**M1. Giá trị.** Người chơi: gốc theo xuất thân (bản cũ: hào môn 55, thường dân / thợ rèn 40, khất cái 35) + 3 mỗi **đại cảnh giới** đã qua (bản cũ +3 mỗi cảnh giới trên thang 7; demo 5 đại cảnh giới). NPC: bản cũ cố định từng người (30–85); demo sinh theo hồ sơ: 45 ± 12 ngẫu nhiên theo id + tính cách (hư vinh, hào phóng, cơ hội +6; tàn bạo, cô độc, khinh người −6) + 3 mỗi đại cảnh giới, kẹp 20–90 (tạm).
**M2. Không có nguồn tăng khác ở bước này** (bản cũ cũng chưa làm; ghi "Để sau": trang phục / trang sức P6, danh tiếng).
**M3. Tác dụng — làm ngay (gắn G5):** cộng (mị lực − 40)/k vào các xác suất "ăn nói":
| Việc | Bản cũ | Ở demo |
|---|---|---|
| Nói khéo khi bị rò xét | /120 | G5.6 `lua` |
| Thương lượng phí bảo kê | /100 | G5.6 `thuong_luong` |
| Biện hộ khi bị vu oan | /120 | G5.6 `bien_ho` |
| Lấp liếm khi bị nghi | /150 | G5.7 |
**M4. Tác dụng — làm sau (ghi vào bước tương ứng):** tin lan qua NPC × (0,8 + 0,4 × mị lực người kể / 100) (G9 / tin_lan); độ quen tăng khi trò chuyện × (0,8 + 0,4 × mị lực / 100) (G9.1); nghề buôn bán / chợ (G10 kinh tế); hiển thị mị lực NPC theo mức (kém / khá / cao / xuất chúng) khi đủ quen (G2.5).

## 2. Đạo tâm — vững vàng tinh thần (0–100), hồi dần về gốc
**D1. Giá trị.** Người chơi gốc 70 (bản cũ mọi xuất thân 70). NPC gốc theo tính cách (`daoBase` bản cũ): 65 + 8 × (hiếu thắng + ái kỷ + khinh người) − 15 × nhút nhát (theo trọng số tag), kẹp 40–85. Hồi mỗi ngày: người chơi +2 + 10% × (gốc − hiện tại), NPC +2 + 8%; trên gốc thì −0,7 / −0,5 mỗi ngày.
**D2. Không phải cái giá mô phỏng** (giữ Q5). Sửa ghi chú cũ trong the_gioi/31 và B_the_gioi_he_thong (đang ghi mô phỏng tốn đạo tâm).
**D3. Người chơi — giảm / tăng (bản cũ):**
- Giảm: thua trận −7; nhún nhường khi bị uy hiếp −5; nộp bảo kê −2; bị phạt vì vu oan −6; trúng độc −5; lấp liếm hỏng −2 (G5.7).
- Tăng: thắng trận +1…+4 (theo đối thủ mạnh hơn); dọa lui thành / biện hộ thành +3; lấp liếm đúng +2; điều tức (tĩnh toạ hồi phục) +7.
**D4. Người chơi — tác dụng:**
- Tỉ lệ đột phá × (0,8 + 0,2 × đạo tâm / 100) (tối đa −20%).
- Tu luyện / thuần thục × daoF: **chỉ phạt khi thấp** — ≥ 50 ×1; 25–50 ×0,85; < 25 ×0,7 (bản cũ ×0,7–1,05 cho cả hai chiều; demo đã cân G2.7 nên đề xuất không thưởng thêm khi cao).
- Dưới 25: mỗi ngày 25% tâm lực −12% (bản cũ −12 điểm). Không chết vì đạo tâm.
- Cộng (đạo tâm − 70)/200 vào nói khéo, biện hộ, lấp liếm; + 0,003 × (đạo tâm − 70) vào dọa lui (G5.6 `cung_lai`, G6).
**D5. NPC — ngưỡng hành động (bản cũ):** đạo tâm ≥ 30 mới làm kẻ đứng sau truy sát (pickSponsor) và chọn thách đấu; ≥ 35 mới gây hấn / đe doạ / chỉ điểm / trợ chiến; < 35 khi bị chế giễu thì ngã lòng (G9).
**D6. Chuỗi truy sát có lối kết tự nhiên (bản cũ V43–V44):** kẻ đứng sau mất đạo tâm khi thất bại — bị né −4, bị đánh lùi khi bảo kê −6, bị dọa lui −8, biện hộ thành (vu oan) −8, bị bắt −10. Tụt dưới 30 thì **ngã lòng, bỏ chuỗi**. Kết hợp với chuỗi tối đa 3 đợt, thắng / hoà giải / báo quan / hết tiền thuê / đi xa.
→ Đây là chỗ D có tác dụng cân bằng ngay: người chơi né khéo nhiều lần làm kẻ đứng sau nản, không chỉ chờ hết 3 đợt.

## 3. Hiển thị
Hồ sơ: thêm "Mị lực" và thanh "Đạo tâm" (bản cũ có thanh đạo tâm ở thanh trên). NPC: chỉ hiện khi đủ quen (cùng cơ chế G2.5).

## 4. Phạm vi bước này nếu duyệt
Làm: M1, M3 (ba việc G5.6), D1–D4, D5 (chỉ phần kẻ đứng sau + thách đấu), D6, hiển thị Hồ sơ. Ghi "Để sau": M2, M4, D5 phần G9. Sau đó đo lại truy sát như lần trước.

## 5. Câu hỏi mở
- Mị lực NPC sinh theo công thức M1 hay muốn gắn vào bảng thân phận (ví dụ quan lại, thương nhân cao hơn)?
- D4 có giữ thưởng ×1,05 khi đạo tâm ≥ 85 như bản cũ không?
