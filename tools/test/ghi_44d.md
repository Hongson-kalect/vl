# Ghi chú bước 4.4d (the_gioi/173 §4.11): yêu thú trên ô

Chỉ có ở `?dd=1`. Tắt: `?yto=0` → như 4.4b. Mọi số tạm, ở `YTO.CF`.

## Thiết kế ngắn
- **Tinh anh** là một con trong chính đàn của nơi đó, có khi đàn còn từ 2 con. Không sinh thêm thú.
  - Nấc: hơn con thường một nấc, không vượt quá đầu ổ trừ một nấc. Người chơi đánh ở mức trận «khó» (con thường: «vừa»). NPC: sức × 1,08 (đầu ổ × 1,15).
  - Ở ổ bậc thấp, đầu ổ chỉ hơn con thường một nấc, nên tinh anh cùng nấc với con thường và chỉ hơn về sức.
  - Mỗi con một ô quanh nơi đàn ở, tất định theo hạt ván, đổi chỗ mỗi 3 tháng. Hiện khi ô đang trong tầm nhìn, hoặc đã nghe tin (đầu tháng 25 %, nghe ngóng 35 %, trong một chặng đường).
  - Hạ được: đàn vơi một con, thịt và một món theo bậc như luật săn sẵn có, 4–8 tháng sau có con khác.
- **NPC** không đi tìm tinh anh riêng. Khi đang săn đàn đó theo lối sẵn có (`DSAN.danhYt`), có phần 1 / số con là gặp đúng nó, rồi cân nhắc (`CN` `san_tinh_anh`, khả năng thắng `ATG`). Không dám thì săn con thường như cũ.
- **Chạm chán**: khả năng theo đàn yêu thú đang có, cộng sói và lợn lòi thật của nơi đó. Không có con nào thì bằng 0. Con gặp được là loài có thật ở đó; hạ được thì đàn ở đó vơi. NPC đi đường dùng chung bảng khả năng này, còn sức con thú NPC gặp vẫn rút theo dải nền như 4.3.
- **Sàn vùng**: con gặp ngoài đường không yếu hơn sàn dải nền của vùng (luật 4.3), trừ khi như thế nó bằng đầu ổ của chính đàn.
- **Chênh nấc**: thấp hơn thú từ 1 nấc: đúng tỉ lệ trần của vùng. Bằng nấc × 0,85, mỗi nấc cao hơn nhân thêm 0,85.
- **Hiếu chiến** (`hung` trong `o_thu.json`): Thanh Phong Lang, Hàn Đàm Ngạc, Xích Viêm Liệp Báo, Huyết Bức Vương. Mức × 0,5 lúc đầu, thêm 0,17 mỗi giờ chưa gặp, trần × 2. Về gốc khi gặp, ra khỏi khu, hoặc vào nơi. Khu = vùng của nơi gần nhất (trên đường: nửa chặng về phía nơi đó). Tính bằng tích phân theo giờ, nên chia thành bao nhiêu ô tổng cũng vậy.
- **Tìm yêu thú**: 60 tinh lực; khả năng = mật độ đàn × đuổi kịp (55 % khi ngang nấc, ± 6 % mỗi nấc, trong 10–95 %). Ở ô ổ thì tìm đúng đàn của ổ và thay nút «Săn con thường».

## Đã xong / đang dở / bước kế
- Xong: đủ điểm 1–5, hàm để sẵn cho điểm 6, ca, bốn cảnh thử, trình duyệt, đo. Đang dở: không. Bước kế: 4.5 (biểu tượng NPC đánh thú).

## Cơ chế → file, hàm (chép vào CO-CHE-GAME.md)
| Cơ chế | File, hàm |
|---|---|
| Tinh anh: có hay không, nấc, sức, ô | `he/yeu_thu_o.js` `YTO.co`, `.nac`, `.suc`, `.ds` |
| Mọi tinh anh, đầu ổ và ô của nó (cho 4.5); ô của một đàn | `YTO.cho()`, `YTO.oCua(nút, loài)` |
| NPC đang săn gặp tinh anh | `YTO.npcGap`, gọi từ `he/di_san.js` `danhYt` |
| Mức thú của nơi; khả năng gặp của người chơi; chọn con | `YTO.muc`, `YTO.xet(z, giờ)`, `YTO.chonThu`; gọi từ `he/gap_chuyen.js` `noiSo`, `GCH.doan` |
| Chênh nấc; hiếu chiến | `YTO.chenh`, `YTO.tichHung`, `YTO.daQua` |
| Tìm yêu thú | `YTO.coTim(ô)`, `YTO.tim()`, `YTO.chuTim(ô)` |
| Chỗ móc thêm loại thứ trên ô | `he/o_chua.js` `OCH.cho`, `OCH.viecThem`, `OCH.khoaCho` |
| Dấu ba vết vuốt, nút tìm | `ui/ban_do_o.js` |
| Loài hiếu chiến | `the_gioi/du_lieu/o_thu.json` khoá `hung` |

Bộ nhớ: `S.tinhAnh` (tháng hạ, tháng có lại), `S.gch.k` (khu, giờ chưa gặp), `S.gch.v[nút][2]` (thú dữ thường), `S.ytoN`, `S.ytoNg` (số đếm), `S.och['ta:…']` (đã nghe).

## Số đo
- Mức thú mỗi giờ, trung bình 29 nơi, tháng đầu: 0,0209 → 0,0196; trung bình cạnh 0,0155 → 0,0152. 3 nơi không có thú dữ thường.
- Hiếu chiến, trung bình mọi con đường ở nấc 2 (mỗi khu nửa chặng): 0,98 lần mức không hiếu chiến. Đi một mạch 2 / 4 / 6 / 8 / 12 giờ trong khu: 0,67 / 0,84 / 1,01 / 1,18 / 1,45. Đi lang thang lâu ngoài đường thì vì thế cao hơn mức cũ.
- Thế giới 10 năm (`do_the_gioi.js`), tắt → bật:

| Làng | Chết (cộng) | Sống | Nấc TB | Dân | Yêu thú TB (con) | Hạ yêu thú | Tháng có thú hoạn | NPC gặp thú trên đường | Tinh anh bị NPC hạ |
|---|---|---|---|---|---|---|---|---|---|
| 0 | 189 → 173 | 202 → 202 | 7,93 → 8,14 | 13911 → 13871 | 62 → 61 | 743 → 656 | 1 → 0 | 942 → 686 | 92 |
| 2 | 174 → 182 | 202 → 202 | 8,18 → 8,00 | 13890 → 13937 | 58 → 53 | 771 → 639 | 3 → 2 | 970 → 623 | 110 |
| 5 | 184 → 195 | 202 → 202 | 7,97 → 7,97 | 13950 → 13873 | 64 → 61 | 775 → 676 | 1 → 2 | 1047 → 660 | 92 |

  Chết cộng ba làng 547 → 550. Yêu thú trung bình giảm 5 %. «Hạ yêu thú» chưa gồm cột tinh anh; cộng cả hai thì gần bằng cũ. NPC gặp thú trên đường giảm 27–37 %: đàn thưa thì đường vắng thú, trước đây luôn có phần nền. Mọi ngưỡng của bài đo đều đạt, không lỗi JS. Thời gian chạy không đổi (khoảng 80 giây mỗi làng).

## Test case
| Làm gì | Mong đợi | Đã kiểm |
|---|---|---|
| Ca `dot44d` làng 0, 2; bản đầy đủ; tắt `yto`, `och`, `gch`, `dhn`, `dio`, `o` | đạt | ✅ |
| `dot44`, `dot43` (làng 0, 2; `yto=0`; bản tắt riêng), `dot44b` (0, 2; `dhn=0`), `dot42`, `dot41`, `dot33`, `dot34`, `tatdinh` (dd 0, 2; đầy đủ 12), `batbien` (dd 0; đầy đủ 12), `canh_thu` | đạt | ✅ |
| Cảnh `y_tinhanh`: đi tới, đánh | có dấu, tới ô mới có nút; hạ thì dấu mất, đàn 5 → 4 | ✅ trình duyệt 1024×620 |
| Cảnh `y_hung`: đi vài ô | bị sói tìm ra, có bảng chọn; số giờ về gốc | ✅ trình duyệt 1024×620 (chưa bấm lựa chọn trên bảng) |
| Cảnh `y_tim_thap`, `y_tim_cao` | 34 % so với 48 % (sau khi đã hạ một con); hụt mất 60; thiếu tinh lực thì báo | ✅ trình duyệt 812×375 |
| Người dùng tự bấm thử bốn cảnh | | ⬜ |

`dot44` đổi một bài: ổ có nút tìm yêu thú thay nút săn con thường.
`do_the_gioi.js`: ghi thêm số thú, thú hoạn, tinh anh; nhân vật chết giữa chừng thì cho sống lại (trước đây thế giới đứng yên từ lúc đó, số 10 năm bị cụt).

## Chỗ hở
1. Tinh anh rớt món như con thường (đúng lời đặc tả), nên lợi của người chơi chỉ là chắc chắn gặp. Trận khó hơn mà được bằng nhau.
2. Sức thú NPC gặp trên đường chưa theo đàn thật.
3. Sói, lợn lòi thường không có cờ hiếu chiến (không nằm trong `o_thu.json`) và không nằm trong nút tìm.
4. Màn 812 px: số ở thanh trên chồng lên nhau, lỗi có từ trước (ghi_44b, chỗ hở 7).
