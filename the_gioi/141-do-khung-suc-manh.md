# 141 — Phân tích và đo khung sức mạnh đang chạy (2026-12-20)

> **[ĐO, chưa đổi số, chưa sửa code]** Bước T1 của `140`. Đấu thủ đo là kiểu NPC (`CHIEN.taDich`, chỉ số đầy ngưỡng, bậc `vua`), trận thuần `CHIEN.danhThuan`, mỗi cặp đổi phía. Chưa đo: người chơi có trang bị riêng, một chọi nhiều, trận 3D.

## 1. Chuỗi tính

**6 chỉ số gốc** (sức mạnh STR, thân pháp AGI, thể chất VIT, bền bỉ END, cảm giác PER, tinh thần SPR) → **chỉ số chiến đấu** = `gốc của nấc × trộn chỉ số / F(nấc)` → cộng tỉ lệ công pháp, đan, binh khí.

| Chỉ số chiến đấu | Trộn (code `he/chi_so.js`) |
|---|---|
| Khí huyết | 0,75 VIT + 0,25 END |
| Tấn công | 0,65 chính + 0,35 phụ theo binh khí, × tư chất 0,925–1,075 |
| Phòng ngự | 0,7 VIT + 0,3 STR |
| Chính xác | 0,7 PER + 0,3 AGI |
| Tốc độ | AGI |
| Hội tâm | 0,6 PER + 0,4 SPR |
| Nội lực | 0,8 SPR + 0,2 END |

Trong trận thêm: STR → sát thương chí mạng, xuyên giáp; AGI → nhịp đòn; PER, STR → Thế gây; END → Thế tối đa; SPR, VIT → kháng.

F(n) ×1,10 mỗi tiểu, ×1,25 mỗi đại. Luyện vượt ngưỡng tối đa thêm 30 % khoảng tới nấc sau.

## 2. Bảng theo nấc (đầy ngưỡng)

| Nấc | F | Hệ số | Khí huyết | Công | Thủ | Nội lực | Ô chiêu |
|---|---|---|---|---|---|---|---|
| 1 | 10 | 1 | 290 | 32 | 18 | 140 | 2 |
| 2 | 12,5 | 1,6 | 464 | 51 | 29 | 224 | 3 |
| 4 | 15,1 | 2,3 | 668 | 74 | 41 | 323 | 3 |
| 5 | 18,9 | 3,7 | 1069 | 118 | 66 | 516 | 3 |
| 8 | 28,6 | 8,5 | 2463 | 272 | 153 | 1189 | 4 |
| 12 | 47,6 | 23,5 | 6810 | 751 | 423 | 3288 | 5 |
| 16 | 79,2 | 64,9 | 18828 | 2078 | 1169 | 9090 | 5 |
| 19 | 119,7 | 149,6 | 43380 | 4787 | 2693 | 20942 | 6 |

Hệ số: ×1,2 tiểu, ×1,6 đại (`he/nv.js`). `canh_gioi.json` ghi 100.000× ở nấc 19: code không dùng cột đó.

## 3. Đo trận đầy đủ (% phía cao thắng, 100 trận mỗi ô)

| Nấc thấp | Cùng nấc | Hơn 1 | Hơn 2 | Hơn 3 |
|---|---|---|---|---|
| 1 | 49 | 100 | 100 | 100 |
| 4 (hơn 1 là qua đại) | 40 | 100 | 100 | 100 |
| 5 | 46 | 91 | 99 | 100 |
| 8 | 39 | 95 | 100 | 100 |
| 12 | 42 | 95 | 100 | 100 |
| 16 | 41 | 88 | 100 | 100 |

(Cột cùng nấc đo lại có đổi phía đúng cặp: 47–52.)

Cùng nấc 8, một bên được nhân: mọi chỉ số +5 % → thắng 66–78; +10 % → 82–90; +20 % → 97–99. Riêng +20 %: công 73, khí huyết 70, tốc 62, thủ 54.
Bậc công pháp cùng nấc (`de` / `kho` / `rat_kho` so với `vua`): 7–25 / 85–100 / 96–100.

## 4. Trận NPC ngoài đời (khác trận đầy đủ)

`XH.danh`: `sm(A) × U(0,6–1,4) > sm(B) × U(0,6–1,4)`, `sm` tỉ lệ với hệ số nấc. Tỉ lệ phía mạnh: ×1,2 (hơn 1 tiểu) **70 %**; ×1,44 (2 nấc) 84 %; ×1,6 (1 đại) **91 %**; ×1,73 (3 nấc) 94 %.

## 5. Chỗ lệch

1. **Né tránh của người chơi.** NPC / địch được né = 0,8 × tốc độ (`chien.js` `taDich`); người chơi (`taNguoiChoi`) không. Cùng chỉ số, bên không có phần này chỉ thắng 35–42 %. `105` ghi né = 0,32·AGI·S cho mọi người. **Là lỗi.** Đã sửa 2026-12-20 (`taNguoiChoi` cộng né theo tốc độ).
2. **Một nấc quá quyết định** ở trận đầy đủ (88–100 %), nên bước đại cảnh giới gần như không khác bước tiểu.
3. **Hai trận cho hai kết quả:** hơn 1 nấc là 95 % (đầy đủ) so với 70 % (NPC).
4. **Hết giờ** ở nấc cao: cùng nấc 15 là 34 %, nấc 16 là 57 % số trận.
5. **Nhẹ chênh chỉ số là thắng:** +10 % toàn bộ đã 82–90 %.

## 6. Đề xuất đích (chờ duyệt)

| Chênh | Phía mạnh thắng |
|---|---|
| Cùng nấc | 50 |
| 1 tiểu | ~70 |
| 2 nấc | ~85 |
| 1 đại (bước qua ranh) | ~90 |
| 3 nấc trở lên | ≥ 95 |

Trùng với công thức NPC đang chạy, nên chỉ phải chỉnh trận đầy đủ cho dao động hơn, không đổi hệ số nấc.
