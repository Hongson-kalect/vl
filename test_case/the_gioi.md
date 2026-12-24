# Thế giới & thế lực (W0, W1, W2)

Chạy: cấu hình `demo` (`demo/index.html`), vào ván. Tắt để so: `?sh=0` (ba lớp quyền), `?w1=0` (dân, an ninh).

| Làm gì | Mong đợi | Đã kiểm |
|---|---|---|
| Mở bản đồ (M), bấm nơi đang đứng | Chi phối, cai quản, số thế lực khác, rồi «An ninh · Đời sống · Nắm» | ◐ Claude kiểm chữ, người dùng chưa bấm thử |
| Đi sang nơi khác, mở bản đồ, bấm nơi vừa rời | «Lần ghé trước…: …» | ✅ |
| Bấm nơi chưa từng tới | Không có dòng an ninh | ✅ |
| Qua cổng có thế lực giữ | Chủ cổng là thế lực chi phối | ◐ (W0: 9/103 cổng đổi chủ) |
| Chuyện giết / cướp / bắt cóc ở nơi đang đứng rồi mở hộp | An ninh tụt (một vụ: −0,8; dồn nhiều mới đổi chữ) | ◐ kiểm bằng lệnh, chưa gặp khi chơi |
| Lưu rồi nạp; `DOL.chay([12,31,40,5],{thang:12})` | Giống chạy thẳng | ✅ |

| Góp vốn (Sổ thiên cơ / đạo tu), chờ tới hạn khi bên rao kèo cạn quỹ | Nhận ít hơn, có dòng «cạn quỹ» | ◐ kiểm bằng lệnh |
| Lương / thưởng bằng bạc khi thế lực cạn quỹ | «… bạc (quỹ cạn, hẹn …)» | ◐ kiểm bằng lệnh |
| Chạy 30 năm | Ngân khố ngang ~1,6 triệu; 7/238 thế lực âm quỹ quá 12 tháng | ✅ |

| Sang tháng nhiều lần ở nơi có thế lực chi phối, mở hộp thông tin | Có dòng «…: mới tăng phí / cho người tuần tra…» | ◐ kiểm bằng lệnh |
| Thế lực hành động ở nơi đang đứng | Có dòng nhật ký | ◐ |
| 30 năm (`TLQY.dem`) | Nhiều loại việc, không loại nào quá nửa; người đứng đầu «tham» tăng phí nhiều hơn «nhân từ» (26 % so 11 %) | ✅ |
| Ép thiếu quỹ (`am`) | Cắt chi, bỏ cứ điểm, bán điểm, vay đều xảy ra | ✅ bằng lệnh |

| 20 năm, so nấc NPC trước / sau W2b | Chậm không quá 15 % | ✅ 14,53 → 13,00 |
| Người trong thế lực giàu vs người tự do | Người tự do chậm hẳn (6,3 → 3,2) | ✅ đo |

| Là thành viên, có cống hiến, mở mục Tu hành | Nút «Đổi N cống hiến» cạnh nút mua; bấm thì trừ điểm, được vật | ◐ kiểm bằng lệnh |
| Ngăn «Trong thế lực» khi thế lực vừa tuần tra / giữ / mở cơ sở / giành điểm | Mục «Việc đang cần người», hạn 3 tháng; tới nơi mới có nút «Làm» (mất 1 tháng) | ◐ kiểm bằng lệnh |
| Làm việc thành công | Uy tín +8, cống hiến +6, lương một tháng từ ngân khố | ◐ kiểm bằng lệnh |

Tắt W2: `?w2=0`.

## Lỗi / hạn chế đã biết
- Đoàn kết hầu như luôn 100 (tự hồi +1 mỗi tháng) nên «thưởng» và «bất ổn» ít khi có tác dụng — số tạm.
- Thế lực gần như không lâm nạn trong chạy thường, nên bậc thang khủng hoảng hiếm khi thấy.
- Tiền gửi tiền trang của NPC vẫn phình (85 triệu sau 30 năm, do lãi 0,3 %/tháng) — có sẵn từ trước, để bước riêng sau W2.
- Thế lực nhỏ chỉ ở một nơi gần như luôn «chắc» (nhân lực 10 % dân, nhu cầu dân/10) — số tạm, chỉnh sau.
- Một vụ đơn lẻ hiếm khi đổi được chữ an ninh.

## Chưa làm
- Đổi chủ khi mất kiểm soát (W5); di dân.

## Bước 3.2: khung sự kiện sinh từ áp lực (`154` E1, `su_kien_tg.js`)
Chạy: `node tools/test/ca.js dot32 '?dd=1' 0`. Tắt để so: thêm `?skt=0`. Muốn gặp nhanh: trong bảng lệnh trình duyệt đặt `S.sktg.dh['tl:C2-04'] = 30; STL.so('C2-04').dk = 20` rồi qua hai tháng ở nhà thế lực đó.

| Làm gì | Mong đợi | Đã kiểm |
|---|---|---|
| Người đứng đầu một thế lực chết | Phát tang, đoàn kết −10; tháng sau làm lễ, người quen và người cùng thế lực tự cân nhắc đi viếng | ✅ ca |
| Đứng ở nơi có tang, bấm «Vào viếng» | Tốn tiền phúng, tiền vào quỹ thế lực, hảo cảm +3; mỗi đám một lần | ✅ ca |
| Sau lễ, ghế còn trống | Người trong thế lực chọn người ủng hộ, người đó thêm uy tín; bạn là người trong thế lực thì ủng hộ được, mỗi tháng một lần | ✅ ca |
| Thế lực rời rạc lâu ngày | Một tháng cãi vã, tháng sau chia phe, rồi phân thắng thua; kẻ thua bỏ đi, người chán cũng bỏ đi | ✅ ca |
| «Xen vào chuyện nội loạn» | Theo một phe thì phe đó mạnh lên; thắng được quý, thua bị thương và bị ghét. Hoà giải được thì không ai phải đi | ✅ ca, ✅ bấm thử trong trình duyệt (theo phe, thua) |
| Nơi đói, thuế nặng lâu ngày | Dân kéo sang nơi kề đỡ khổ hơn, mỗi tháng 2 %, tối đa vài tháng; tổng dân không đổi | ✅ ca |
| «Giúp dân đang bỏ đi»: phát gạo | Dân thôi đi | ✅ ca |
| «Giúp dân đang bỏ đi»: đưa dân tới nơi kề | Bạn đi cùng, tới nơi được hảo cảm của chủ nơi đó. Gặp cổng hay trạm thu phí thì dân đợi, qua được trong tháng vẫn tính | ✅ ca |
| Mọi thế lực cùng căng một lúc | Không quá 2 nội loạn cùng lúc, không quá 5 chuyện một năm | ✅ ca |
| Người dùng chơi thử | | ⬜ |

Đo 3 làng (0 / 2 / 3), 30 năm, bật so với tắt: 34 / 46 / 40 chuyện (1,1–1,5 mỗi năm); nấc trung bình người trong thế lực 9,9 / 9,5 / 9,9 so với 9,8 / 9,9 / 10,2; số thế lực còn người 43 / 44 / 42 so với 44 / 43 / 42; thời gian mỗi tháng như nhau (~545 ms khi chạy sáu ván một lúc). Không chuỗi nào quá trần, không lỗi.

Đã biết:
- Ít chuyện hơn mức 3–5 mỗi năm đã chọn, vì mới có ba loại; E2, E3 và thú hoạn (3.4) sẽ thêm.
- Nội loạn đánh nhau thật chỉ 1–4 lần trong 30 năm. Phần lớn thế lực bản thử chỉ có 1–3 người, nên thường là một người đứng ra gom người.
- Chuyện dân bỏ đi hay lặp ở vài nơi thuế nặng (Hắc Phong Trại, Hạc Tuyền…), cách nhau ít nhất 3 năm.
- Bản đồ đầy đủ: người của một thế lực ở rải rác, thường cách nhà 4–9 chặng, nên đám tang có thể không có khách. Bản thử Đại Dực thì có.
- Thế lực trống ghế từ đầu ván (khoảng 33 trong 43) không tính là khủng hoảng, chờ bước 3.7.

## Bước 3.3: ổ yêu thú, bậc của đàn, đầu ổ (`157` Y1–Y2, `o_thu.js`, `dau_o.js`)
Chạy: `node tools/test/ca.js dot33 '?dd=1' 0`. Tắt để so: thêm `?ot=0` (cả ổ) hoặc `?dauo=0` (chỉ đầu ổ). Chỉ có ở bản thử Đại Dực; bản đồ đầy đủ chạy y như trước (so từng số sau 12 tháng: trùng).

| Làm gì | Mong đợi | Đã kiểm |
|---|---|---|
| Đứng ở một thôn, mở mục Thịt & đi săn | Thôn nào cũng có thú bậc 0–1 ở ngay đó hoặc cách một cạnh; mỗi loài ghi nấc của con ở đây | ✅ ca |
| Đi từ Khuyết Môn Cổ Chiến Trường ra nơi kề | Kim Điêu yếu đi một bậc mỗi cạnh, cách hai cạnh thì không còn | ✅ ca |
| Vào vùng yêu thú, gặp thú ở vòng ngoài rồi ở ổ | Cùng loài, trong ổ mạnh hơn | ✅ ca |
| Săn con yếu hoặc mạnh hơn thường | Món có đuôi «(non)» hoặc «(lão)», giá theo dải | ✅ ca |
| Săn hết đàn ở một nơi | Điểm săn ở đó mất tới khi đàn lan lại | ✅ ca |
| Săn đầu ổ ở mục Thịt & đi săn, hoặc qua sự kiện «Săn chủ ổ» | Đánh đúng con đầu ổ; thắng được nội đan và thịt; ổ mất đầu, chưa săn lại được | ✅ ca, ✅ bấm thử trong trình duyệt (nút ở mục Thịt & đi săn) |
| Đầu ổ vừa bị hạ | Đàn không lan ra 12 tháng; 12–24 tháng sau có con thay; thú vương thì có tin | ✅ ca |
| Nạp ván lưu trước bước này | Giữ số thú ở ổ cũ, đàn đặt sai chỗ biến mất, ổ mới có thú | ✅ ca |
| Người dùng chơi thử | | ⬜ |

Đo 2 làng (0 / 2), 30 năm, bật so với tắt (`?ot=0`): không ổ nào tuyệt; 41 / 28 đàn trên 27 / 22 nơi, trong đó bậc 2 trở lên chỉ 13 / 12 đàn; người chết vì thú 32 / 30 so với 21 / 24; nấc trung bình 9,8 / 9,5 so với 9,9 / 9,5; bạc của người đứng giữa 272 / 283 so với 352 / 349. Đầu ổ bị hạ khoảng 8 con mỗi năm trên 15 ổ, thú vương khoảng 2 con mỗi năm trên 4 ổ. Thời gian mỗi tháng thêm khoảng 10 %.

Đã biết:
- Thú vương bị hạ khá dày (mỗi con khoảng hai năm một lần): số tạm, chỉnh lúc cân bằng.
- NPC nghèo đi chừng một phần năm so với khi tắt, chưa tìm nguyên nhân.
- Thú tấn công nơi có người mới chỉ ghi nhật ký và gây thương; dồn nhiều thì thành thú hoạn (bước 3.4, dưới đây).

## Bước 3.4: thú hoạn, thế lực tiễu thú, treo thưởng (`157` Y3, `thu_hoan.js`)
Chạy: `node tools/test/ca.js dot34 '?dd=1' 0`. Tắt để so: thêm `?tho=0`. Chỉ có ở bản thử Đại Dực; bản đồ đầy đủ chạy y như trước (so từng số sau 12 tháng: trùng).

| Làm gì | Mong đợi | Đã kiểm |
|---|---|---|
| Để một nơi bị thú tấn công liên tiếp hoặc đàn quá đông | Có dấu hiệu trước một tháng, rồi thú hoạn; có tin đồn | ✅ ca |
| Nơi đang thú hoạn | Thu còn 70 %, phe dân bất mãn, dân dễ bỏ đi; hết thú hoạn thì trở lại | ✅ ca |
| Chủ nơi có tiền, coi trọng trị an và võ | Muốn tiễu hơn nơi coi nhẹ; hết quỹ thì đành chịu | ✅ ca |
| Treo thưởng | NPC, người chơi hạ con nào lĩnh con đó; cả đội chia đúng số; xong thì tiền dư về quỹ | ✅ ca |
| Phố chính, «Chuyện thú hoạn», «Đi đánh» | Ghi nấc, số con, tiền thưởng, tinh lực; thắng thì đàn bớt một con, lĩnh thưởng | ✅ ca, ✅ bấm thử trong trình duyệt |
| «Dựng rào» | Ba tháng thú khó vào hơn; còn rào thì khoá nút | ✅ ca, ✅ bấm thử |
| «Bán thuốc» khi có người bị thương ở đó | Được bạc, mất một thuốc cầm máu, người đó đỡ | ✅ ca, ✅ bấm thử |
| Vào ổ thú lúc đàn vắng | Không gặp sự kiện «Dấu hiệu ở …» | ✅ ca |
| Người dùng chơi thử | | ⬜ |

Đo 15 năm, làng 0, 2, 3: 21–32 lần thú hoạn mỗi ván. Lần nào chủ tiễu ít nhất nửa số tháng thì dài nhất 7 tháng; trừ Hắc Phong và Tử Vong Cốc, mọi nơi dài nhất 11. Tử Vong Cốc: dân bỏ đi 3 / 4 lần, tắt thú hoạn thì 0 / 0 (làng 0 / 2). Người chết vì thú 20 / 10 so với 18 / 18 khi tắt; nấc trung bình, bạc người đứng giữa gần như không đổi; thời gian chạy một tháng thêm khoảng 6 %.

Đã biết:
- Hắc Phong Trại và Tử Vong Cốc thú hoạn có lần tới 36 tháng (chạm hạn pha): chủ hai nơi này bỏ mặc phần lớn số tháng, vì coi nhẹ trị an, thường cạn quỹ, lại ít người. Thỉnh thoảng họ vẫn tiễu một đàn.
- Treo thưởng ít xảy ra (2–6 lần mỗi ván): số tạm.
- Nhân lúc dân bỏ đi mà chiếm nơi: chờ cơ chế đổi chủ. Thú triều lớn chỉ có ở cốt truyện.

## Bước 3.4b: thiên tai lũ, hạn, dịch (`70` §3, `154` E3, mẫu BD-01, `thien_tai.js`)
Chạy: `node tools/test/ca.js dot34b '?dd=1' 0`. Tắt để so: thêm `?tai=0`. Chỉ có ở bản thử Đại Dực (cần chính sách nơi); bản đồ đầy đủ chạy y như trước (so từng số sau 12 tháng: trùng).

| Làm gì | Mong đợi | Đã kiểm |
|---|---|---|
| Chơi qua nhiều năm | Hạn tháng 4–6, lũ tháng 6–8 ở nơi có nước, dịch quanh năm; mỗi lúc một trận, cách nhau ít nhất 18 tháng | ✅ ca |
| Một trận thiên tai | Dấu hiệu một tháng → cao điểm ba tháng → lắng một tháng → hết, mọi thứ trở lại | ✅ ca |
| Nơi trong vùng thiên tai | Mùa màng, thu, đời sống giảm; dân dễ bỏ đi; dịch thì nhiều người ốm | ✅ ca |
| Chủ nơi còn tiền / hết quỹ | Còn thì cân nhắc cứu tế, hết thì chịu; NPC có của tự cân nhắc góp | ✅ ca |
| Phố chính, «Cứu tế thiên tai» | Phát gạo tốn bạc, góp sức tốn tinh lực, mỗi việc một lần mỗi tháng; tháng sau nơi đó đỡ khổ | ✅ ca, ✅ bấm thử trong trình duyệt |
| Y quán lúc có dịch, «Cứu chữa khi dịch bệnh» | Chữa tối đa ba người ốm, chủ nơi quý hơn; có khi bị lây, mất khí huyết | ✅ ca, ✅ bấm thử |
| Người dùng chơi thử | | ⬜ |

Đo 15 năm, làng 0, hai hạt: 5 / 3 trận; chủ nơi cứu tế 27 / 16 lượt, bỏ mặc 37 / 8 lượt; NPC góp 24 / 10 lượt. Nấc trung bình 7,9 / 8,6 so với 8,1 / 8,7 khi tắt; bạc người đứng giữa 206 / 236 so với 200 / 229; thời gian chạy một tháng gần như không đổi.

Đã biết:
- Giá ăn gần như không tăng vì kho lương Đại Dực thường dư: chỉnh lúc cân bằng.
- Không ai có tên chết vì thiên tai (đặc tả không nêu).
- Thổ phỉ nổi lên vì đói: chờ cơ chế thế lực mới (W5).

## Bước 3.4c: sự kiện viết sẵn đọc tình hình (`154` §9 câu 1, `tinh_hinh_sk.js`)
Chạy: `node tools/test/ca.js dot34c '?dd=1' 0` và `node tools/test/ca.js dot34c '' 3`. Tắt để so: thêm `?ths=0`. Có ở cả hai bản đồ. Bảng hợp / trái: `the_gioi/du_lieu/su_kien_tinh_hinh.json`, sửa xong chạy `node tools/he/x01_xuat_data_he.js` (cờ sai tên là báo lỗi ngay).

| Làm gì | Mong đợi | Đã kiểm |
|---|---|---|
| Đi qua bốn mùa | Mưa xuân chỉ có mùa xuân, mùa đông không gặp rắn | ✅ ca |
| Tới nơi đang thiên tai / yên lành | Đang thiên tai thì dễ gặp việc cứu thiên tai, yên lành thì không có; xong việc tính vào phần cứu trợ | ✅ ca |
| Tới nơi thú đông / vắng | Đông thì dễ gặp thú phá ruộng, vắng thì không; thắng trận mới bớt một con | ✅ ca |
| Thuế nặng / nhẹ | Nặng thì dễ gặp chuyện thuế mùa, nhẹ thì không | ✅ ca |
| Việc nội bộ của thế lực | Lúc thường như cũ, thế lực thiếu tiền hoặc rời rạc thì dễ gặp; giúp thì đoàn kết tăng, phá thì giảm | ✅ ca |
| Sự kiện một lần, đặc biệt, đỉnh cao, viết tay, chuỗi | Trái tình hình chỉ khó gặp hơn, không bao giờ bị khoá | ✅ ca |
| Phân xử tranh ruộng | Công bằng thì an ninh nhích lên, làm mất lòng thì giảm, bỏ dở thì không đổi | ✅ ca |
| Bản đồ đầy đủ | Không có thiên tai, ổ thú, thuế từng nơi: các luật dựa vào đó không khoá sự kiện nào | ✅ ca |
| Người dùng chơi thử | | ⬜ |

Đã biết:
- Thế lực hiếm khi thiếu tiền hay rời rạc, nên phần lớn thời gian việc nội bộ vẫn ra như cũ: chỉnh lúc cân bằng.
- Phần chưa làm và bước sẽ làm: `KE-HOACH-CODE-EA.md`, bảng «Còn thiếu sau 3.4, 3.4b, 3.4c».

## Bước 3.5: nếp, mục tiêu, chủ tu, cặp truyền đời (`156` F1, `nep_tl.js`)
Chạy: `node tools/test/ca.js dot35 '?dd=1' 0` và `node tools/test/ca.js dot35 '' 3`. Sửa dữ liệu: bảng trong `tools/he/x30_nep_the_luc.js`, chạy nó (sai là báo lỗi ngay), rồi `node tools/he/x01_xuat_data_he.js`. Bảng dễ đọc: `the_gioi/187`.

| Làm gì | Mong đợi | Đã kiểm |
|---|---|---|
| Tra 238 thế lực | Đủ nếp (2–3 nét, không khắc nhau), mục tiêu, chủ tu (số hệ theo độ lớn) | ✅ ca |
| Mục tiêu có đích | Báo thù, lật đổ nhắm thế lực có thật; độc chiếm có dải; chuẩn bị đại kiếp để riêng cho cốt truyện | ✅ ca |
| Cặp truyền đời | Mỗi cặp một lý do; kình địch điểm âm, đồng minh điểm dương; điểm đã chốt giữ nguyên | ✅ ca |
| Phụ thuộc | Đại Dực bốn cặp, chủ là thế lực lớn | ✅ ca |
| Tra dữ liệu | Không đổi thế giới | ✅ ca |
| Người dùng xem bảng `187` §1 và ba cặp «cần xem» ở §3 | | ⬜ |

Đo 6 năm, làng 0, hai hạt, so với trước: nấc trung bình 6,57 / 6,86 (trước 6,66 / 6,94), bạc người đứng giữa 219 / 173 (trước 218 / 187), số chết 80 / 80 (trước 75 / 72). Đổi vì vài cặp thế lực có điểm quan hệ mới; hai hạt chưa đủ để nói số chết tăng thật.

Trong game chưa thấy gì khác: thế lực làm theo mục tiêu ở 3.6.

## Bước 3.6: thế lực làm theo mục tiêu, cống nạp (`156` F2, §3.7)
Chạy: `node tools/test/ca.js dot36 '?dd=1' 0`, `dot36 '' 3`, `dot36tat '?dd=1&mt=0&cong=0' 0`. Tắt riêng: `?mt=0` (nếp, mục tiêu), `?cong=0` (cống).

| Làm gì | Mong đợi | Đã kiểm |
|---|---|---|
| Xem người quyết của thế lực | Nếp 60 %, thủ lĩnh 40 %; tính cách riêng của thủ lĩnh không bị sửa | ✅ ca |
| Cùng tình trạng, chỉ đổi mục tiêu | Chọn việc khác nhau; chạy lại ra y như cũ | ✅ ca |
| Báo thù, độc chiếm khi giành điểm | Báo thù chỉ tính điểm của đúng kẻ thù; độc chiếm mạnh hơn với điểm đúng dải | ✅ ca |
| Quỹ dư, quỹ hụt | Dư thì không bớt vật tu hành; vừa đổi mức thì sáu tháng sau mới đổi nữa | ✅ ca |
| Nộp cống khi đủ, thiếu, nợ, dư | Bạc chuyển đúng, tổng không đổi; thiếu ghi nợ; nợ quá ba tháng cống thì quan hệ giảm; dư thì trả dần | ✅ ca |
| Tắt cả hai | Khớp từng số với bản trước ở cả hai bản đồ (kiểm trước khi sửa lỗi phát rồi bớt vật) | ✅ đo |
| Chơi thử | Tin về thế lực ở nơi đang đứng vẫn đọc được | ⬜ người dùng |

Đo: mục tiêu làm đổi lựa chọn ở 74 trong 714 lần quyết (10 %, Đại Dực 6 năm), 176 trong 733 (24 %, bản đồ đầy đủ 2 năm). Đếm «bao nhiêu việc hợp mục tiêu» không thấy khác (48 % so với 47 %), vì việc nào cũng có hạn mức nên lâu dài thế lực nào cũng làm gần hết. Phát và bớt vật trong 8 năm: 549 lần trước khi sửa, 228 lần sau.

Chưa làm: bản thử Đại Dực chỉ có một cặp phụ thuộc có mặt; trong lúc đo chưa cặp nào phải nợ cống, nên nhánh nợ chỉ mới kiểm bằng ca. Vào, ra phụ thuộc, cắt cống để ở `168`.

## Bước 3.7: người đứng đầu, cán bộ (`156` F4, `nguoi_dau.js`)
Chạy: `node tools/test/ca.js dot37 '?dd=1' 0`. Tắt: `?dau=0`. Chỉ bản thử Đại Dực, chỉ áp vào ván mới.

| Làm gì | Mong đợi | Đã kiểm |
|---|---|---|
| Vào ván mới, xem 36 thế lực có trụ sở ở đây | Thế lực nào cũng có người đứng đầu, nấc theo dữ liệu gốc; thế lực gốc có ít nhất ba cán bộ | ✅ ca |
| Chi nhánh của thế lực nước khác | Không sinh người đứng đầu ở đây | ✅ ca |
| Người đứng đầu gặp thú, việc thuê, tai nạn bí cảnh | Đại thương một tháng, không chết; người thường vẫn chết | ✅ ca |
| Người đứng đầu bị giết thật | Chết, có tang lễ | ✅ ca |
| Thế lực nhỏ mất người đứng đầu | Tháng sau người giỏi nhất lên thay | ✅ ca |
| Chơi thử: tới sơn môn, gặp người đứng đầu, xin bái kiến | Có người thật để nói chuyện | ⬜ người dùng |

Đo 4 năm, hai hạt: số người 151 → 201; số chết trên đầu người không đổi (0,38); giá lương 0,80 → 0,84–0,87; mỗi tháng chạy lâu hơn khoảng 40 %.

## Lưới ô Đại Dực (4.1, 2026-12-24)
Chạy: `node tools/test/ca.js dot41 '?dd=1' 0`. Đổi nút, cạnh, km ở `dai_duc.js` thì chạy lại `tools/anh/t297_luoi_o.py`. Bảng cạnh, bảng nơi đã dời: `tools/test/ghi_41.md`.

| Làm gì | Mong đợi | Kiểm |
|---|---|---|
| Ca `dot41` `?dd=1` | 46 chuỗi liền mạch, đúng đầu cuối, nút cách nhau ≥ 50 km, thuỷ theo sông và đầm, lệch ≤ 20 % | ✅ Node |
| Người chơi đi các cạnh không bị tắc | giờ trừ đúng bằng tổng ô | ✅ Node, 44 / 46 cạnh (2 cạnh tắc mùa lúc thử) |
| NPC đi lại 6 tháng | 451 / 515 đoạn đúng bằng tổng ô, còn lại ngắn hơn (cuối tháng), không đoạn nào dài hơn | ✅ Node |
| Đi theo ô bằng mọi lối (Dijkstra trên cả lưới, kể cả đi nhờ cạnh) | không nhanh hơn cạnh trực tiếp quá 2 %, trừ lối NPC cũng đi được qua các cạnh | ✅ Node, sát nhất 0,996 (Dực Kinh – Nguyệt Lý) |
| Rời đường giữa chừng | phần đã đi tính lại như bước tự do | ✅ Node (hàm; chưa có thao tác) |
| Trận truyền tống (cạnh tạm 1 km) | không dùng chuỗi ô | ✅ Node (`DG.hs`); ⬜ bấm thật |
| `?o=0`, bản đồ đầy đủ | không có `OBD`, thời gian cạnh như cũ | ✅ Node |
| Chạy lại `t297` | `o_dd.js` y hệt | ✅ |
| Ảnh lưới + chuỗi | đường không qua biển, thuỷ theo sông | ✅ xem mắt |
| Màn chuyển cảnh khi đi (trình duyệt) | tinh lực hiện trước khi đi bằng số trong nhật ký, không lỗi JS | ✅ một cạnh thuỷ (Nguyệt Lý → Bãi Lau, 5 tinh lực) |
| Mở bản đồ `?dd=1` sau khi dời nút (trình duyệt) | không lỗi JS, vùng săn đứng chỗ mới | ◐ mở được, không lỗi, toạ độ mới đã nạp; chưa nhìn hình |
| Thẻ nơi trên bản đồ, đi nhiều chặng, thẻ dẫn dắt (trình duyệt) | số giờ như trên | ⬜ |

## Đi từng ô, sương mù (4.2, 2026-12-24)
Chạy: `node tools/test/ca.js dot42 '?dd=1' 0` (làng 0–3), bản tắt `'?dd=1&dio=0'`, `'?dd=1&o=0'`, `'' 3`. Bấm tay: `thu.html`, nhóm «Bản đồ ô (4.2)».

| Làm gì | Mong đợi | Kiểm |
|---|---|---|
| Đi 46 cạnh × 2 chiều bằng từng ô | giờ bằng cách bấm nút | ✅ ca |
| Rẽ khỏi đường giữa chừng | tổng giờ bằng đi tự do từ đầu | ✅ ca |
| Tự đi tới 28 nơi, biết và chưa biết bản đồ | tới được; giờ báo trước đúng khi không qua ô lạ | ✅ ca |
| Vào nút bằng ô | tin, cổng, rời nút, sự kiện chạy đúng một lần | ✅ ca |
| Hết tinh lực, lưu, nạp, đi tiếp | y như chạy thẳng | ✅ ca + trình duyệt (F5 giữa đường) |
| Cạnh tắc; mọi cạnh tắc | tránh; không đi được | ✅ ca |
| Trạm: nộp, lẻn, lui, né ngoài đường | hỏi một lần, đúng ô | ✅ ca; nộp ✅ trình duyệt |
| Cổng ra | giữ, cho qua thì đi tiếp | ✅ ca |
| Mô phỏng, bản sao | không lệch vị trí, sương mù | ✅ ca |
| Chuột, kéo, phím mũi tên, S, Enter, bản đồ lớn, chú giải | đúng như ghi trên màn | ✅ trình duyệt 1024×620 và 812×375 |
| Cuộn đổi cỡ; chụm hai ngón | đổi mức quanh chỗ chạm | ◐ cuộn đã thử, chụm chưa |
| Người dùng tự chơi hai cảnh | | ⬜ |

**Chỗ hở**
- Né trạm từ 2 ô trở lên thì không bị xét. Đèo tắc vẫn vòng được qua núi bên cạnh (chậm hơn).
- Khu mở trong ván (khu ẩn) không có chuỗi ô, nên tới đó là đi tự do, giờ khác cách bấm nút.
- Tin hằng tháng vẫn theo nút vừa rời.
- Rời cạnh giữa chừng trả phần bù `boDo` dồn vào một bước; chưa đo mức lớn nhất.
- Có cạnh thẳng chậm hơn đi vòng, vd Nhạn Đài Thôn → Dực Kinh 7,29 giờ, qua Gò Nhạn Đài 7,07 giờ. Do số km cạnh có sẵn; đường tự tìm sẽ chọn đi vòng.
- Màn 812×375: chữ tinh lực / máu / bạc trên thanh đầu đè nhau (thanh cũ, không thuộc bước này).
- Máy chủ `python -m http.server` đôi khi từ chối kết nối lúc trang tải nhiều script: báo «… is not defined» thì tải lại trang.

## An ninh đường, gặp chuyện (4.3, 2026-12-24)
Chạy: `node tools/test/ca.js dot43 '?dd=1' 0`. Bấm tay: `thu.html`, nhóm «Bản đồ ô (4.3)». Số đo: `tools/test/ghi_43.md`.

| Làm gì | Mong đợi | Kiểm |
|---|---|---|
| Đi ô hoặc bấm nút kề, gặp chuyện | chưa đi, hiện bảng chọn; xong thì đi tiếp đúng bước | ✅ ca + trình duyệt |
| Đưa bạc, đánh thắng (bấm trên bảng) | đi tiếp; mất bạc / được thịt | ✅ trình duyệt |
| Chạy, ẩn | chạy thoát thì ở lại chỗ cũ; ẩn được thì qua | ✅ ca |
| F5 khi đang có bảng chọn | bảng vẫn còn | ✅ trình duyệt |
| Thua chết rồi «Tải ô tự lưu» | sống lại đúng ô, không còn bảng chọn | ✅ trình duyệt |
| Đường qua vùng nguy đã nghe / chưa nghe | có một dòng báo / không báo, không chặn | ✅ ca + trình duyệt |
| Nơi có đường sang nước khác | ghi «chưa mở trong bản này» | ✅ ca + trình duyệt |
| Sang 6 tháng ngoài đường | không lỗi, tính là ngủ ngoài | ✅ ca |
| Kẻ truy sát, chủ nợ tới thật giữa đường, hộp thoại chạy hết | tới được, giải quyết được | ◐ mới kiểm khả năng tìm ra |
| Bot trong trình duyệt (60 ngày; 400 ngày với mức nguy ×20) | không lỗi JS | ✅ |
| Người chơi tự thử ba cảnh «Bản đồ ô (4.3)» | | ⬜ |

**Chỗ hở**
- Chiến sự: chưa có hệ nào để lấy, nên chưa tính vào an ninh cạnh.
- Xét gặp chuyện trước khi bước, không phải sau bước như 173 §4.3.
- Người quen, khách, hẹn vẫn không tìm tới người ở ngoài đường.
- NPC chỉ gặp chuyện ở ba lối đi thật (tự đi, theo chuyến, theo đoàn thám hiểm). Nơi khác dời NPC thẳng thì không.
- Trận dùng `gaySu` / `battle` tính ngay, chưa mở trận 3D.
- Cần xem lúc cân số: nấc 5 qua sáu chặng biên chết 13/60; nấc 2 gặp chuyện ở vùng lõi chết 3/11; làng 0 sau 10 năm số chết 112 → 172.

## Tài nguyên, ổ thú, nơi kín trên ô (4.4, 2026-12-24)
Chạy: `node tools/test/ca.js dot44 '?dd=1' 0`. Bấm tay: `thu.html`, nhóm «Bản đồ ô (4.4)». Số đo: `tools/test/ghi_44.md`.

| Làm gì | Mong đợi | Kiểm |
|---|---|---|
| Đi tới vùng dược, hái, lùng kỹ, về làng | tổng tinh lực bằng hái ở làng; hết lượt thì nút mờ | ✅ ca + trình duyệt |
| Điểm có chủ | nộp bạc như ở nút, bảng ghi đúng chủ | ✅ ca |
| Đào ở ô mỏ | chỉ mỏ đó vơi | ✅ ca |
| Tới ổ, săn đầu đàn | đánh thật; hạ xong thì hết nút; vẫn ở ô | ✅ ca + trình duyệt |
| Nơi kín: chưa nghe / nghe / tìm / vào / ra / tải lại lúc ở trong | không hiện / hiện / tìm được / vào / về ô / vẫn ở trong | ✅ ca + trình duyệt |
| Địa đạo hoàng thành khi không có người quen | bị từ chối, có lý do | ✅ ca |
| Cửa bí cảnh: tới nơi, vào khu cửa, cửa tan | thấy, vào được, về ô | ✅ ca |
| Vào hẳn bí cảnh từ ô, đi các tầng rồi rút ra | về ô | ⬜ |
| Hỏi sản vật ở quán | chỗ được chỉ hiện trên bản đồ ô | ✅ ca |
| Khu ẩn mở ra | có ô, có đường, giờ khớp bấm nút | ✅ ca |
| Bot 120 ngày trong trình duyệt | không lỗi JS | ✅ |
| Người chơi tự thử ba cảnh «Bản đồ ô (4.4)» | | ⬜ |

**Chỗ hở**
- Khu sự kiện (158 §3.2): trong mã mới có bí cảnh. Làng hoang, trại tị nạn, sơn trại tự phát, ổ mới chưa có nên chưa đặt.
- Chợ đen, quầy tin, văn phòng kín nằm trong nơi, không có ô.
- Chỗ hái lẻ theo địa hình: 155 và 173 chưa định, nên không thêm. Ngoài đường hiện chỉ có lợi nhờ các điểm này.
- Trộm và xin phép: người chơi chưa có luật riêng ở nút, nên ở ô cũng chưa có. Chỉ hành động hái / săn 4 giờ phải nộp cho chủ; đào, leo núi, lùng kỹ thì không, y như ở nút.
- Điểm 7a: chỉ suối nóng có việc (ngâm). Mỏ 7a không nối với mỏ tài nguyên.
- Vô Ảnh Các không có bãi ngoài nên điểm quanh đó chỉ «lùng kỹ» được.
- Màn 812×375: bảng ở ổ thú phải cuộn mới thấy hết nút. Các số ở thanh trên cùng đè lên nhau ở cỡ này, không phải do phần 4.4.

## Tốc độ đi, địa hình nguy hiểm (4.4b, 2026-12-24)
Chạy: `node tools/test/ca.js dot44b '?dd=1' 0`. Bấm tay: `thu.html`, nhóm «Bản đồ ô (4.4b)». Số đo, giờ 46 cạnh: `tools/test/ghi_44b.md`.

| Làm gì | Mong đợi | Đã kiểm |
|---|---|---|
| Ca `dot44b` làng 0, 2; tắt bằng `dhn=0`, `o=0`, bản đồ đầy đủ | đạt | ✅ |
| Ca `dot41`–`dot44`, bản tắt `dhn=0`; `dio=0`; `dot33`, `dot34`, `dot39`, `tatdinh`, `batbien`, `canh_thu` | đạt | ✅ |
| Cảnh `h_thap`, `h_cao` | cùng đích: nấc 2 tốn gần 1/3 thanh, nấc 16 khoảng 1/10 | ✅ trình duyệt 1024×620 |
| Cảnh `h_lua` | mất đúng số đã báo (276 máu, 213 nội lực) | ✅ trình duyệt |
| Cảnh `h_an` | hai nét, hai nút, hai dòng dự tính | ✅ trình duyệt, cả 812×375 |
| Người dùng tự bấm thử bốn cảnh | | ⬜ |

**Chỗ hở** (1, 2 đang sửa ở 4.4c)
1. Còn 3–4 cạnh có lối đi từng ô nhanh hơn bấm nút (tới 17 % ở nấc 2: Khuyết Môn Tử Vong Cốc – Thạch Hành Sơn; Vô Ảnh Các – Tùng Trung Sơn). Cách sửa gốc: vẽ lại các con đường đó.
2. Dực Kinh – Lạc Nhạn 6,7 → 11,4 giờ: đường thuỷ vẽ vòng xa. Đề xuất vẽ lại đường, hoặc thêm một đường bộ thẳng.
3. Rừng Giang Cốc – Phong Bình 3,0 → khoảng 6 giờ. Thanh Lý ở gần hơn (2,3 giờ) nên đầu game vẫn đi săn được.
4. Bản đồ Đại Dực chưa có ô núi tuyết, băng, biển: luật đã có, ca kiểm trên ô dựng tạm.
5. Trong mã chưa có thuyền của người chơi: nước sâu ngoài đường thuỷ chỉ qua được bằng nấc.
6. NPC chỉ đi theo đường nên hiện không bao giờ chịu địa hình hiểm.
7. Màn 812 px: số tinh lực, máu, bạc ở thanh trên chồng lên nhau. Thanh này bước 4.4b không sửa.

## Yêu thú trên ô (4.4d, 2026-12-24)
Chạy: `node tools/test/ca.js dot44d '?dd=1' 0`. Bấm tay: `thu.html`, nhóm «Bản đồ ô (4.4d)». Số đo: `tools/test/ghi_44d.md`.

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

**Chỗ hở**
1. Tinh anh rớt món như con thường (đúng lời đặc tả), nên lợi của người chơi chỉ là chắc chắn gặp. Trận khó hơn mà được bằng nhau.
2. Sức thú NPC gặp trên đường chưa theo đàn thật.
3. Sói, lợn lòi thường không có cờ hiếu chiến (không nằm trong `o_thu.json`) và không nằm trong nút tìm.
4. Màn 812 px: số ở thanh trên chồng lên nhau, lỗi có từ trước (ghi_44b, chỗ hở 7).

## Hái lẻ và việc ở điểm đặc biệt (4.4c, 2026-12-24)
Chạy: `node tools/test/ca.js dot44c '?dd=1' 0`. Bấm tay: `thu.html`, nhóm «Bản đồ ô (4.4c)». Số đo: `tools/test/ghi_44c.md`.

| Làm gì | Mong đợi | Kiểm |
|---|---|---|
| Cảnh `hl_rung`: đi tới dấu lá, bấm «Hái» | trừ đúng tinh lực, nhận món, dấu mất | ✅ ca + trình duyệt 1024×620 |
| Cảnh `hl_dam`: tĩnh tu ở hàn đàm | đúng công pháp hợp nơi, còn 2 lượt | ✅ ca + trình duyệt 812×375 |
| Cảnh `hl_vach`: leo vách | 2–3 món, nút mờ sau khi hết lượt | ✅ ca + trình duyệt 1024×620 |
| Sáu tháng sau | mọc lại, mục cũ được dọn | ✅ ca |
| Lưu / nạp, đổi hạt ván | nhớ ô đã hái; ván khác thì chỗ khác | ✅ ca |
| Địa hoả, thác, cổ thụ, mỏ | có việc, đúng hệ số, có hạn lượt | ✅ ca, ⬜ trình duyệt |
| Người dùng tự bấm ba cảnh | | ⬜ |

**Chỗ hở**
1. Kênh Dực Kinh – Lạc Nhạn trên hình là nét xanh đứt chạy qua đất liền, chưa vẽ thành sông.
2. Lỗi có từ trước, chưa sửa: `KN.hopNoi` tìm chữ đầu của tên nơi, trong đó «u_coc» thành «u», nên công pháp kình Âm được tính là hợp ở gần như mọi nơi có chữ «u» (vd `vo_quan`). Vì vậy ở hàn đàm môn kình Âm thực tế chỉ hơn các nơi đó ×1,1, không phải ×1,65.
3. Chưa đo lại thế giới 10 năm sau khi ba con đường ngắn đi.
4. Lưới có 19 ô rừng rậm, ở ván đã đo không ô nào có chỗ hái.
5. Màn 812×375: số ở thanh trên vẫn chồng nhau (có từ trước).
- (2026-12-24) Sửa khi gộp: mở lại trang rồi tải thì đường tới nơi kín mở trong ván bị tính như băng đồng (giờ đi gấp đôi); lỗi có từ 4.4b, sửa ở `o_ban_do.js` `dongBo`, ca `luu3` làng 0–2 đạt.

## Người trên ô, việc ngoài đường, lối tắt (4.5, 2026-12-24)
Code: `demo/he/the_gioi_o.js`, `demo/ui/ban_do_o.js` · Đặc tả: `the_gioi/173` §4.5, §4.5b · Chạy: `node tools/test/ca.js dot45 '?dd=1' 0`; cảnh `tg_duoi`, `tg_san` · Tắt: `?tgo=0`

| # | Làm | Mong đợi | Đã kiểm |
|---|---|---|---|
| T1 | Xem bản đồ ô ở nhiều giờ trong tháng | Người đi đường ở đúng ô theo số giờ đã đi; chưa rời nơi thì chưa hiện | ✅ |
| T2 | «Đuổi theo» một người đang đi | Đích là chỗ chặn được; gặp thì tự dừng; họ vào nơi trước, hoặc bạn tới trước, thì có chữ báo | ✅ |
| T3 | «Gặp»: chào, trò chuyện, biếu quà | Như ở nơi; đóng lại vẫn đứng ở ô cũ | ✅ |
| T4 | Ra tay, đoạt vật ở ngoài đường | Đánh như ở nơi, thua có thể bị bắt | ◐ đã bấm: đánh thắng, chọn cách xử lý, vẫn ở ô cũ; ⬜ thua, đoạt vật |
| T5 | «Đi cùng» | Đích là nơi người đó tới | ✅ |
| T6 | Tới ô săn, ô hái trong khoảng giờ đó | Gặp đúng người mô phỏng đã cho săn, hái; ngoài giờ thì dấu mất | ✅ |
| T7 | «Nhập đội săn», «Cùng đội … săn» | Theo luật rủ đội có sẵn; săn được thì chia phần | ✅ nhập đội; ◐ săn cùng (ca, chưa bấm) |
| T8 | Đứng trong nơi | Người đang ở ngoài đường không có trong danh sách người của nơi | ◐ ca, chưa bấm |
| T9 | NPC đi cạnh có lối tắt | Cân nhắc giờ và nguy; đi tắt thì giờ, thú gặp, vị trí đều theo lối đó | ✅ |
| T10 | Tìm mọi cạnh người chơi rẽ tắt nhanh hơn 2 % | NPC cũng có lối đó | ✅ |
| T11 | Đàn lan, thú hoạn, sơn trại | Có dấu chân quanh nơi; hết đàn thì hết; cờ ở nơi có thổ phỉ | ✅ (thú hoạn ◐) |
| T12 | Lưu rồi nạp, F5, chạy lại | Mọi người ở đúng ô cũ | ✅ |
| T13 | `?tgo=0` | Như 4.4: số đo bốn làng trùng số nền | ✅ |

Chưa làm: đoàn hàng (`180`), vùng chiến và quân (5.1), mua lại, hỏi đường.
