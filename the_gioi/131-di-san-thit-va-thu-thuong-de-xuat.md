# 131 · Đi săn, thịt, thú thường (ĐÃ LÀM 2026-12-16: `demo/he/di_san.js`)

Người dùng hỏi 2026-12-16: săn quái cho thịt được không, có thú bên cạnh quái không; nếu chưa thì cân nhắc vùng phân bố, đi săn như đi hái nhưng cần tốc độ, sức mạnh…

## 1. Hiện có

| | Demo chính (`demo/he`) | Bản thử Đại Dực (`demo/dd`, 106 §3) |
|---|---|---|
| Thú thường | NPC không có | 4 vùng săn: Sói Xám Rừng, Lợn Lòi, Sói Đầu Đàn (người chơi săn) |
| Thịt | không | «Thịt thú rừng» (IT-030, 32): hỗ trợ đột phá nấc thấp, nấu cao |
| Thịt ăn no | không | không |
| Yêu thú rơi | vảy, mật, huyết, hạch… không có thịt | như demo chính |
| NPC săn | chỉ yêu thú, chỉ để bán lấy bạc; 15 % bị thương | — |

## 2. Đề xuất

**Thịt là thức ăn.**
- 1 «Thịt thú rừng» = 1 tháng ăn mức cơm nhà (dải 1–2).
- Yêu thú săn được rơi thêm «Thịt yêu thú» theo **dải** (5 món, không chia theo loài), tính là **linh thực** (bỏ được "chỉ có cơm thường, tu chậm" từ đại cảnh 3).
- Săn được thì ăn trước, dư mới bán.
- Thịt hỏng sau 1 tháng (tạm); ướp muối giữ 3 tháng (để sau, cần muối).

**Vùng phân bố.** Dùng lại cơ chế điểm tài nguyên (lượt mỗi tháng, không cạn hẳn), đặt cạnh thôn / trấn theo địa hình:

| Con mồi | Địa hình | Cần | Bị thương | Thịt |
|---|---|---|---|---|
| Thỏ, gà rừng | đồng, ven làng | tốc (AGI), tinh (PER) | không | 1 |
| Hươu, nai | rừng, thảo nguyên | tốc, bền (END) | hiếm | 2 |
| Lợn lòi | rừng, núi | sức (STR), bền | có | 3 |
| Sói (đàn) | rừng sâu | sức, tốc; nên đi đội | có | 2 |
| Cá (đầm, sông) | thủy | tinh | không | 1 |

**Săn = hái lượm + chỉ số.** Xác suất bắt = f(chỉ số NPC `NCS.cs` / ngưỡng con mồi). Thú hiền không gây thương.

**Gắn với đói.** Người đói được đi săn **thú hiền** (hiện đang cấm mọi kiểu săn, vì bị thương là chết đói — xem tag đói).

## 3. Nhân quả cần nhìn trước (128)

- Ăn thịt tự săn → ít tiêu bạc mua ăn → NPC giàu hơn, tiền ra khỏi thế giới ít hơn (giảm một chỗ tiêu).
- Đói hầu như biến mất ở nút có đồng / rừng → nạn đói chỉ còn khi vùng săn cạn lượt hoặc mùa đông → cần lượt theo mùa nếu muốn còn sức ép.
- Thêm người đi săn → tranh lượt, giành phần (cơ chế giành đã có).
- Người chơi: thêm một đường sống không cần tiền.

## 4. Thứ tự làm (nếu chốt)

1. Thịt ăn được + NPC săn thú hiền ở điểm cạnh làng (dùng lại lượt tài nguyên, đói được đi).
2. Thú dữ + đội săn (dùng lại `doi_san`), thịt yêu thú = linh thực.
3. Mùa, ướp muối, nghề hàng thịt.

## 5. Đã chốt và đã làm

Người dùng: làm cả ba bước; thịt yêu thú là linh thực, tác dụng tuỳ cấp và chủng loại. Thịt hỏng sau 1 tháng (theo đề xuất), ướp muối thêm 3.

- Thịt yêu thú giữ theo **loài** (thay cho 5 món theo dải ở §2). Ăn một phần: chỉ số của loài +1 % mức nấc hiện tại × min(1,5; dải thú / dải người); thú thấp hơn 2 bậc: không tăng, không tính linh thực.
- Loài → chỉ số: bảng `DSAN.LOAI`. Con mồi thường: `DSAN.CON`. Số tạm: `DSAN.CF`.
- Nguồn thịt yêu thú: NPC săn (viec, tự tìm vật, đội săn), người chơi thắng trận với thú.
- Hàng thịt: mỗi nút một người (ưu tiên người có nghề đồ tể / thợ săn), không cần học nghề.

Nhân quả đã đo (the_gioi/128): NPC giàu hơn (bạc trung vị 3,0 → 3,6 tháng thu nhập, 156 người 60 tháng); ép nạn đói 603 người: lượt đói 1238 → 434, chết 15 → 0.

Còn hở: hàng thịt ít việc (vài chục lần mua bán); «Thịt thú rừng» trong túi (bản Đại Dực) vẫn là vật đột phá, không tự ăn.

## 6. Siết đi săn (chốt và làm 2026-12-16, thay các con số ở §5)

Chốt: săn tốn công và tinh lực; đánh quái thú là đánh thật; gặp nhiều ít theo số còn lại thật; không bị săn thì đông lên, lan ra, tấn công người (người dùng «đang cân nhắc», đã làm bản đơn giản, chỉnh được ở `DSAN.CF.pLan`, `pCong`, `lanXa`); vùng có quái thì ít thú; không lấy thịt dễ như thò tay vào túi.

- Đàn thú: sức chứa theo loài × 20/(20 + dân) × (1 − 0,6 × độ đầy yêu thú). Sinh lại 10–30 % sức chứa mỗi tháng (mùa đông chậm hơn).
- Yêu thú: theo điểm tài nguyên, sức chứa 8/6/4 theo dải 1–3, đầu ván 60 %, sinh 1 con mỗi 3 tháng tới 150 %, quá 120 % thì tràn sang nút kề (cách gốc ≤ 2).
- Gặp = số còn / sức chứa. Bầy: thỏ 1–2, hươu 2–5, sói 3–6, yêu thú đa số đơn độc.
- NPC đánh thú dữ / yêu thú: so sức như đội săn (chưa phải trận từng chiêu). Người chơi: vào trận thật.
- Người có việc đi săn mất phần lớn tu tháng sau. Tinh lực người chơi: 45 / 70 / 100.
- Linh thực cùng loài ăn dồn thì tăng ít dần (giảm ngấy 0,5 mỗi tháng).
- Dã thú bậc 0 của Đại Dực tính vào đàn thú (NPC được thịt, người chơi săn thì đàn vơi).

Đo (bản thử Đại Dực): 603 người 36 tháng, bữa ăn từ săn 8 % (trước 18 %), thịt yêu thú 113 phần (trước 400), chết 5 (tắt săn 0), nấc 5 trở lên 527 (tắt săn 556) vì vật từ yêu thú còn 172 lần lấy được (tắt săn 460). Ép đói 603 người 24 tháng: lượt đói 716, chết 2. 156 người 150 tháng: yêu thú dừng ở khoảng 285 con trên 39 điểm (đầu ván 10 điểm), 297 lần tấn công người, 19 người chết vì săn hoặc bị tấn công; thịt mỗi năm ổn định.

Chưa làm: yêu thú tấn công người chơi; cảnh báo / treo thưởng dẹp đàn khi tràn vào chỗ đông người.
