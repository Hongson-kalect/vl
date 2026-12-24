# Ghi 6.11b — M2 «Kéo theo đường», M6 «Vẽ lại nét» (the_gioi/185 §3.3) — 2026-12-24

Khung vuông (`ti_le` 1), khung nhỏ nhất 330 px mỗi cạnh. Không sửa `tro_nho.js`, `thu_thach.js`, `thu_thach_ui.js`.

## File
`demo/he/tro/m2.js`, `m6.js` (luật) · `demo/ui/tro/m2.js`, `m6.js` (vẽ tạm) · bộ mẫu và số trong `the_gioi/du_lieu/thu_thach.json` · 4 khoá chữ `tht.ten|hd.m2|m6` · ca `dot611b` (`tools/test/ca.js`, `kiem_duet.js`).

## Dòng cho `CO-CHE-GAME.md` (thêm vào mục «Trò nhỏ ở thử thách tu hành»)
M2 «Kéo theo đường» (`he/tro/m2.js`, `ui/tro/m2.js`: ngưỡng thanh phá quan và phá quan 7→8, ngưỡng nấc 8–11) và M6 «Vẽ lại nét» (`he/tro/m6.js`, `ui/tro/m6.js`: ngưỡng thanh phá quan 16–18, phá quan 18→19, ngưỡng nấc 19).
Câu «chỗ khác chỉ Tự vận» nay chỉ còn đúng với chỗ dùng M4, M5 (nếu chưa gộp).

## Test case (cho `test_case/tu_hanh.md`)
| Làm gì | Mong đợi | Kiểm |
|---|---|---|
| M2: kéo đúng đường từ huyệt đỏ tới huyệt đen | Viên | ✅ Node; ⬜ trình duyệt |
| M2: nhảy thẳng tới đích, kéo thẳng đầu → cuối | Hỏng | ✅ Node |
| M2: ra ngoài hay nhấc ngón 0,3 s rồi quay lại chỗ cũ / 0,6 s | đi tiếp / đứt, điểm = chỗ đã tới | ✅ Node (nhấc ngón); ⬜ trình duyệt |
| M2: vẽ bậy khắp khung | Hỏng (trúng may ≤ 2 %; đo 3 000 lượt: ≤ 0,6 %) | ✅ Node |
| M2: tay run ±0,02 bề rộng | còn Đạt trở lên | ✅ Node |
| M6: vẽ lại đúng hình, nhỏ hơn / lệch chỗ / ngược chiều | Viên | ✅ Node |
| M6: chấm, đường thẳng, vòng tròn, hình của mẫu khác | Hỏng | ✅ Node |
| M6: vẽ khi nét còn đang hiện | không tính | ✅ Node |
| Độ chắc cao | M2 hành lang rộng hơn; M6 nét hiện lâu hơn (1,2 → 2,0 s), sai số rộng hơn | ✅ Node |

## Số tạm
- M2: `rong` 0,16 (× hệ số vùng) · `san` 0,134 (= 44 px ở khung 330; `cham_min` 0,13 chỉ ra 43 px) · `giay` 9 / 12 / 16 theo mức · `dut` 400 · `dan` 0,12 · `nhay` 0,08 · `lui` 0,2 · `quanh` [1,3; 0,3] · mức 1 ở nấc ≤ 7, mức 2 ở 8–9 và phá quan, mức 3 ở 10–11 · 9 mẫu thật (3 mỗi mức) + 2 mẫu thử.
- M6: `xem` 1500 · `ss` 0,24 · `san` 0,7 (sàn hệ số vùng) · `giay` 9 (mức 3: 10) · `ngan` 0,25 · `co` 0,8 · mức 1 ở nấc ≤ 17, mức 2 ở 18, mức 3 ở 19 và phá quan · 10 mẫu thật (4/3/3) + 2 mẫu thử. Điểm: khoảng cách 0 → 100, = `ss` → 60, = 2 × `ss` → 0.

## Chỗ thêm so với đặc tả (cần người dùng biết)
- M2 có luật chống vẽ bậy: quãng ngón đã đi quá 1,3 × chỗ đang tới + 0,3 bề rộng thì đứt. Không có luật này thì quệt lung tung cũng tiến được.
- M2 ngoài lật còn xoay theo góc vuông (cần đủ biến thể để hai bài liền nhau ít trùng). Vì xoay nên bỏ hình thân người, nền là một vòng tròn mờ.
- M6 làm mượt nét người chơi trước khi chấm; nhấc ngón là chấm ngay (nét quá ngắn thì bỏ qua).
- M6 không chuẩn hoá góc xoay.

## Chỗ cần nhìn bằng mắt
1. M2: hành lang ở độ chắc cao rộng 0,21 khung, gần đỉnh gấp thì hai nhánh dính nhau — có rối không, nhất là mức 3.
2. M2: chấm dẫn (đỏ) và huyệt đầu (đỏ) cùng màu; lúc đầu dễ lẫn.
3. M2: 0,4 s ngoài đường và thanh đếm đỏ ở đáy có đủ thấy.
4. M6: 1,5 s xem nét mức 3 (7 điểm) có quá ngắn; độ khó thật phải người chơi thử. Cách chấm có thể chặt hoặc lỏng hơn cảm giác mắt.
5. Chữ «Sẵn sàng…», «Độ khớp …» ở đỉnh khung có thể đè huyệt hoặc nét.
