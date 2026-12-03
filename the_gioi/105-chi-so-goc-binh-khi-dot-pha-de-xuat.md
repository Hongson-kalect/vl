# Chỉ số gốc, binh khí, đột phá, công pháp — ĐỀ XUẤT (2026-12-03)

> **[ĐỀ XUẤT, CHƯA CHỐT, CHƯA sửa code game. Mọi số là TẠM]** Nối: the_gioi/95 (6 chỉ số, binh khí), 96 (5 Slot, Thế), 25 §3 (tư chất), 91 (tháng, tinh lực), 76 (hành động × tag). Kiểm số: `node tools/he/x10_kiem_chi_so_goc.js`.

## 0. Nguyên tắc
1. **Cảnh giới vẫn quyết định cỡ sức mạnh** (đại cảnh giới là bước nhảy, giữ `NV.boi`). Chỉ số gốc quyết định **lối đánh**.
2. **Người có chỉ số đúng trung bình của nấc thì ra đúng số hiện nay** → không phải cân lại toàn bộ trận / NPC.
3. **Nội công là cổng thời gian, chỉ số gốc là cổng hướng đi**: không cần cày đều cả 6.
4. Tư chất chỉ ± nhỏ (95 §6).

## 1. Chỉ số

| Gốc | Tên | Dùng cho |
|---|---|---|
| STR | Sức mạnh | công vật lý, sát thương chí mạng, xuyên giáp, phá Thế |
| AGI | Thân pháp | nhịp đòn, né, một phần chính xác |
| VIT | Thể chất | khí huyết, phòng ngự, chống thương tích |
| END | Bền bỉ | Thế tối đa và hồi Thế, khí huyết phụ, hồi sau trận |
| PER | Cảm giác | chính xác, hội tâm, đọc sơ hở (Thế gây ra) |
| SPR | Tinh thần | nội lực, kháng hiệu ứng, giảm Thế nhận |

**Điểm riêng (giữ khoá đang có):** khí vận `khi_van` (may rủi, chí mạng) · ngộ tính `ngo` (tốc độ lĩnh hội, nhân điểm gốc nhận từ tham ngộ) · đạo tâm `dao_tam` · tư chất `tc` (7 binh khí + 2 nghề; nguyên tố bỏ làm tư chất theo 95 §1).

**Thang:**
- `E(n) = 12 + 3,2·(n−1)` là mức trung bình của nấc n (nấc 1: 12, nấc 8: 34, nấc 18: 66).
- Trần mỗi chỉ số `cap(n) = 1,6·E(n)`.
- Khởi đầu: 12 mỗi chỉ số, xuất thân chuyển ±3 (vd. thợ rèn: STR +3, END +2, AGI −2, PER −3; tổng không đổi).
- Đột phá thành công: +1 cả sáu, thêm +1 vào hai chỉ số của lộ đã chọn (§4).

## 2. Công thức chỉ số chiến đấu

`r(X) = X / E(n)`, kẹp 0,7–1,4. `m(a,b)` = trộn có trọng số. `curve` = giá trị hiện tại trong `NV.goc(n)`.

| Dẫn xuất | Công thức |
|---|---|
| Tấn công | curve(32·boi) × (1 + 0,6·(m(binh khí: 0,65 chính + 0,35 phụ) − 1)) × (1 + 0,15·(tc/trần − 0,5)) |
| Khí huyết | curve(290·boi) × (1 + 0,6·(m(0,75 VIT + 0,25 END) − 1)) |
| Phòng ngự | curve(18·boi) × (1 + 0,6·(m(0,7 VIT + 0,3 STR) − 1)) |
| Tốc độ | curve(10+3n) × (1 + 0,4·(r(AGI) − 1)) |
| Thời gian ra đòn | nhịp binh khí ÷ (1 + 0,25·(r(AGI) − 1)) |
| Né tránh | tốc độ × 0,8 × (1 + 0,6·(r(AGI) − 1)) |
| Chính xác | curve(60+6n) × (1 + 0,4·(m(0,7 PER + 0,3 AGI) − 1)) |
| Hội tâm | curve(10+3n) × (1 + 0,5·(m(0,6 PER + 0,4 SPR) − 1)) |
| Sát thương chí mạng | 1,5 + 0,3·(r(STR) − 1) |
| Xuyên giáp | binh khí + 0,08·(r(STR) − 1), cộng công pháp |
| Kháng hiệu ứng | 0,25·(r(SPR) − 1) + 0,15·(r(VIT) − 1) |
| Nội lực tối đa (QIC) | curve(100+40n) × (1 + 0,4·(r(SPR) − 1) + 0,2·(r(END) − 1)) |
| Thế tối đa / bắt đầu | 100 × (1 + 0,3·(r(END) − 1)) / 70 % |
| Hồi Thế mỗi giây | 4 × (1 + 0,5·(r(END) − 1)) |
| Thế gây ra | binh khí × (1 + 0,4·(m(0,6 PER + 0,4 STR) − 1)) × hệ số áp đảo |
| Thế nhận | × (1 − 0,3·(r(SPR) − 1)) |
| Thức hải | giữ curve(80+25n) × (1 + 0,25·(r(SPR) − 1)) — vẫn là tối đa tinh lực |

Bị động công pháp, `pv`, thương thế, buff **nhân thêm như hiện nay**.

**Chỉ số nâng cao, mở theo cảnh giới:**
| Chỉ số | Mở | Ý nghĩa | Công thức tạm |
|---|---|---|---|
| QIR hồi nội lực | Nội Tức (nấc 5) | % nội lực / giây trong trận | 4 % × (1 + 0,5·(r(SPR) − 1)) |
| FORCE kình lực | Hóa Kình (nấc 12) | cộng phá Thế, xuyên giáp | +15 % Thế gây ra × r(STR) |
| INTENT võ ý | Đại Tông Sư (nấc 16) | áp chế Thế theo binh khí | +10 % × tc binh khí / 100 × r(SPR) |

## 3. Binh khí: hướng đi

> **Lệch nguồn:** 95 §6 nói tới "tầm" và "thả diều"; 96 §1 chốt trận **2D tĩnh, không cự ly**. Bản này đổi "tầm" thành **đòn mở màn** và **chính xác**.

**Số gốc** (sát thương × / giây mỗi đòn / Thế gây / Thế tự tốn). DPS nằm trong 0,91–1,04; kẻ phá Thế yếu thì được bù bằng đặc hiệu.

| Binh khí | Chính / phụ | ST | Nhịp | Thế gây | Thế tốn | Riêng | Mạnh | Yếu |
|---|---|---|---|---|---|---|---|---|
| Quyền | STR / VIT | 0,82 | 0,82 | 13 | 5 | đòn trúng thứ 3 liên tiếp +50 % Thế | phá Thế nhanh nhất | chính xác −5 %, sát thương nền thấp |
| Gậy | END / STR | 1,00 | 1,08 | 15 | 7 | đỡ: Thế nhận −20 % | trụ lâu | chậm, không xuyên giáp |
| Kiếm | AGI / PER | 0,92 | 0,92 | 10 | 5 | né / đỡ thành công → đòn kế +30 % | cân, phản đòn | phá Thế vừa |
| Đao | STR / AGI | 1,30 | 1,25 | 17 | 11 | xuyên giáp 12 %; đối thủ Break: +35 % | bạo phát | tự tốn Thế nhiều, dễ sập |
| Thương | PER / AGI | 1,08 | 1,10 | 13 | 7 | đòn mở màn +50 %, ra trước 0,4 s | chiếm tiên cơ | sau 8 s mất lợi, Thế nhận +10 % |
| Cung | PER / AGI | 1,00 | 1,10 | 9 | 4 | chính xác +10 %, ra trước 0,8 s | trúng chắc, tốn Thế ít | khí huyết −8 %, Thế nhận +15 % |
| Ám khí | AGI / SPR | 0,66 | 0,72 | 6 | 3 | mỗi đòn trúng gắn 1 tầng độc / chảy máu (30 %) | bào mòn, chí mạng +8 % | xuyên giáp âm với giáp nặng, tốn ám khí |

**Hai hướng mỗi loại** (chọn khi tư chất ≥ 40, đổi được nhưng giữ tư chất):

| Binh khí | Hướng A | Hướng B |
|---|---|---|
| Quyền | **Cương quyền** (STR): Break dài hơn 25 % | **Cầm nã** (VIT / PER): đòn trúng khi đỡ được trả 40 % Thế |
| Gậy | **Trường côn** (STR): quét, trúng thêm 1 địch | **Thủ côn** (END): sau Break hồi Thế nhanh gấp rưỡi |
| Kiếm | **Khoái kiếm** (AGI): liên hoàn, nhịp −8 % mỗi đòn trúng, tối đa 3 | **Ý kiếm** (PER / SPR): phản đòn sau đỡ chắc chắn chí mạng |
| Đao | **Bá đao** (STR): tích 3 tầng rồi chém ×1,8 | **Khoái đao** (AGI): Thế tốn −30 %, sát thương −10 % |
| Thương | **Phá trận** (STR): xuyên giáp +10 % | **Du long** (AGI): đòn mở màn lặp lại sau mỗi lần địch Break |
| Cung | **Thần xạ** (PER): chí mạng gây thêm Thế | **Liên châu** (AGI): bắn đôi mỗi đòn thứ 4 |
| Ám khí | **Độc thủ** (SPR): trạng thái xấu +1 tầng | **Phi nhận** (AGI): đòn đầu sau né chí mạng |

Khắc chế tự nhiên: ám khí hợp đánh giáp mỏng; đao / thương xuyên giáp thắng gậy thủ; quyền / gậy ép Thế kẻ tự tốn nhiều (đao); cung / thương thắng trận ngắn, thua trận dài. Cân bằng kiểm bằng ma trận 7×7 (40–60 %) khi làm engine.

**Tư chất binh khí** (trần 30 + 4n): luyện +0,8 · thực chiến +1 (đối thủ mạnh hơn +2) · tham ngộ +1,5 · thầy +2; lặp trong tháng ×0,6^n. Tác dụng: ±7,5 % công, tốc độ lĩnh hội công pháp cùng loại ×(0,7 + tc/100), mở hướng (40) và võ ý.

## 4. Điều kiện đột phá

Thay các bộ đếm riêng ("đánh mộc nhân 6 lần"…) bằng **cổng chỉ số**. Giữ: nội công đầy, không thương tích, thức hải không quá tải.

**Cổng chung nấc đích t:** chọn **một trong hai lộ**; lộ đạt khi chỉ số chính ≥ `E(t)`, chỉ số phụ ≥ `E(t) − 4`, và **tổng sáu chỉ số ≥ 6·(E(t) − 3)**.

| Nấc | Lộ A (chính / phụ) | Lộ B | Mốc không phải số (giữ) |
|---|---|---|---|
| 2–4 Ngoại Luyện | STR / VIT | AGI / END | — |
| 5 vào Nội Tức | SPR / END | VIT / SPR | có tâm pháp |
| 6 | END / AGI | PER / AGI | — |
| 7 | SPR / END | SPR / PER | tâm pháp tầng 2 |
| 8–9 Thông Mạch | SPR / END | VIT / SPR | nội lực đầy khi xung (nấc 8) |
| 10–11 | VIT / SPR | END / STR | nấc 10: có hộ pháp thì cổng −3 |
| 12–14 Hóa Kình | chính binh khí / phụ binh khí | SPR / PER | nấc 12: hai võ công Đại Thành, tc binh khí ≥ 50; nấc 13: thắng người cao hơn |
| 15 | PER / SPR | chính binh khí / SPR | thắng một Tông Sư |
| 16–18 | SPR / PER | SPR / chính binh khí | biến cố, bí cảnh (16); tc binh khí ≥ 70 (18) |

**Tỉ lệ đột phá:** giữ công thức hiện có, thêm `+1 % mỗi điểm chỉ số chính vượt cổng` (tối đa +8 %); "tư chất TB 3 cao nhất" đổi thành tư chất binh khí cao nhất.

**Nhịp (mô phỏng x10, tập trung một lộ):** 3 buổi luyện / tháng (≈ 37 % tinh lực) → 1–4 tháng mỗi nấc; 5 buổi → 1–2 tháng. Nội công vẫn là cổng dài ở nấc cao.

## 5. Hành động tăng chỉ số và tư chất

**Điểm một lần** = +1 chỉ số chính, +0,5 phụ, × `giảm lặp 0,6^n` (trong tháng) × `(cap − X)/(cap − E)` (kẹp 0–1,5: yếu thì lên nhanh, gần trần thì chậm). Tinh lực dư lúc Sang tháng **chỉ** vào nội công (giữ chốt 91 / 95).

| Hành động | Chỉ số (chính / phụ) | Tư chất / khác |
|---|---|---|
| Tập đòn bãi tập, võ quán | STR / VIT | binh khí đang cầm +0,8 |
| Luyện thân pháp (mai hoa thung, chạy núi) — **mới** | AGI / PER | — |
| Khuân vác, vác đá | END / STR | — |
| Rèn sắt (làm nghề) | STR / END | rèn đúc +1 |
| Luyện đan, hái thuốc | PER / SPR | đan +1 |
| Tĩnh toạ tại nơi tu | SPR / END | nội công (như cũ) |
| Tu luyện nơi cực đoan (hoả sơn, hàn băng) | VIT / SPR ×1,5 | rủi ro thương |
| Tham ngộ, nghe giảng, tàng kinh | SPR / PER, × ngộ/50 | công pháp lĩnh hội; binh khí +1,5 nếu là võ kĩ |
| Săn bắn, thám hiểm, hái ngoài hoang | PER / END | cung / thương +0,3 |
| Đấu tập | AGI / VIT ×0,7 | binh khí +1 |
| Thực chiến sinh tử | chỉ số chính binh khí / phụ; đối thủ mạnh hơn ×1,5 | binh khí +1–2 |
| Thầy chỉ điểm (cần hảo cảm) | theo binh khí của thầy ×1,5, không giảm lặp | binh khí +2 |
| Chịu đòn, dưỡng thương sau trọng thương | VIT / END ×0,5 | — |
| Đàm đạo, giao du | — | đạo tâm / hảo cảm |
| Làm việc chân tay | END / STR ×0,4 | bạc |
| Làm việc đầu óc (chức phận, giao dịch) | PER / SPR ×0,4 | bạc |

Đan dược, cơ duyên: cộng thẳng điểm gốc hoặc nâng trần +1–2 (hiếm).

## 6. Công pháp yêu cầu chỉ số và tư chất

Ngoài `nac_bat_dau`, **sinh bằng công thức** (không gán tay 477 bộ):
- Chỉ số yêu cầu: chính ≥ `E(nac_bat_dau) + d(phẩm)`, phụ ≥ chính − 4. `d`: hạ −3, trung 0, thượng +3, cực +6, thần +9.
- Hai chỉ số lấy theo: tâm pháp → SPR / END (hệ thổ, mộc, vô: END / SPR) · võ kĩ → chính / phụ của binh khí · công pháp → theo nguyên tố (hoả STR/SPR, thổ VIT/STR, phong AGI/PER, lôi AGI/STR, thuỷ SPR/AGI, băng PER/SPR, mộc END/VIT, quang PER/VIT, ám PER/AGI, vô VIT/END). Nguyên tố chỉ là nhãn để chọn chỉ số.
- Tư chất (võ kĩ): hạ 0, trung 15, thượng 30, cực 45, thần 60 (kẹp ≤ trần nấc bắt đầu − 5). Bỏ yêu cầu tư chất nguyên tố cũ (328 bộ).
- **Thiếu ≤ 4 điểm:** vẫn học được, hiệu lực 70 %, lĩnh hội chậm một nửa. Thiếu hơn: không học.
- Kiểm x10: 0 bộ đòi vượt trần; chỉ số chính phân bố END 129, PER 92, AGI 84, STR 72, SPR 68, VIT 32 (VIT hơi ít, chỉnh bảng nguyên tố nếu cần). Bí tịch đặc biệt có thể ghi đè bằng tay.

## 7. NPC
Không lưu thêm cho 561 NPC: chỉ số = `E(nac)` × (1 ± 0,15 theo binh khí + ±0,05 theo tính cách) + nhiễu theo hạt; chỉ ghi `p.cs` khi NPC lệch (cơ duyên, thương tật). NPC không phải qua cổng chỉ số (giữ tốc độ đã đo); tư chất binh khí sinh cùng cách.

## 8. Ảnh hưởng tới việc sửa hành động
Mỗi hành động (kể cả cảnh thế lực) cần ba trường mới: `cs: [chính, phụ, hệ số]`, `tc: [loại, mức]`, `yc` (yêu cầu chỉ số / tư chất để làm). Đưa vào `hanh_dong_dia_diem.json` rồi mới nối hành động cảnh thế lực.

## 9. Thứ tự làm (sau khi chốt)
1. `he/chi_so.js`: 6 gốc, E / cap, dẫn xuất (khớp số cũ khi trung bình) + Hồ sơ hiển thị; ván cũ khởi tạo bằng E(nấc).
2. Hành động cộng gốc / tư chất (bảng §5).
3. Cổng đột phá mới (§4), yêu cầu công pháp (§6).
4. Nối hành động cảnh thế lực.
5. Engine 5 Slot + Thế + binh khí (§3) ở bước 10.

## 10. Cần chốt
1. **Thanh thể lực trận (Stamina)**: bảng của bạn giao cho END. Đề xuất **không thêm thanh thứ ba**, END đi vào Thế. Hay vẫn muốn thanh riêng?
2. **SPR = Tinh thần** (theo bảng; lời nhắn cũ ghi "nhanh nhẹn").
3. **Cổng đột phá**: bỏ hẳn bộ đếm cũ như §4, hay giữ vài việc làm mốc kể chuyện?
4. **Học công pháp thiếu chỉ số**: cho học giảm hiệu lực (đề xuất) hay cấm?
5. **Hướng binh khí**: chọn một lần có đổi được (đề xuất) hay khoá?
6. Hành động mới "luyện thân pháp" (AGI chưa có nguồn luyện riêng) — đồng ý thêm?
