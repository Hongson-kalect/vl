# 122 — Đấu tự điều khiển: góc nhìn, thao tác, số chiêu (2026-12-13, bước thử)

## Chốt theo người chơi (2026-12-13)
- Nhìn chéo từ trên, nhân vật nhỏ, đi tự do, **đánh được nhiều địch** (kiểu Quỷ Cốc Bát Hoang). Không làm kiểu đối kháng hai người.
- Phím: WASD đi, chuột trái đánh, chuột phải đỡ, Space né, phím chữ dùng chiêu, phím số dùng vật phẩm.

Hai bản trước (nhìn ngang; sân 3D máy quay xoay theo cặp đấu) đã bỏ.

## Cách dựng
- `thu_tran_3d/tran_vo_hiep.html?dau`: `xuong2n/dau_tay.js` (luật trên mặt đất, điều khiển, máy địch), `xuong2n/san_3d.js` (sân Three.js, máy quay, tấm ảnh từng người).
- Bộ xương 2D chỉ vẽ dáng, quay mặt trái / phải theo hướng ngắm; chỗ đứng và trúng đòn do sân quyết. Không dùng phần kịch bản hai người.
- Đòn quét theo hình quạt: mọi địch trong tầm đều chịu. Địch sắp đánh: vùng đỏ trên đất + dấu «!».

## Thao tác
| Loại | Phím | Ghi chú |
|---|---|---|
| Đi | W A S D | theo màn hình |
| Đánh thường | chuột trái | về phía con trỏ (hỗ trợ ngắm), giữ = chuỗi 3 đòn |
| Đỡ | chuột phải (giữ) | chỉ chắn phía trước (±100°); đỡ đúng lúc = phản |
| Né | Space | theo hướng đang đi, không đi thì bật lui |
| Chiêu | Q E R | Q lướt áp sát, E phá thế, R quét rộng |
| Vật phẩm | 1 2 | kim sang dược, hồi khí tán; 2 cái mỗi loại, **tạm**, chưa nối túi đồ |

Ba chiêu là đề nghị của tôi (bỏ T, chừa F cho tuyệt kĩ), chờ chơi thử.

## Luật khi tự điều khiển (số tạm, `CF` trong `dau_tay.js`)
- Đỡ mất Thế, gần như không mất máu. Đỡ đúng lúc (≤ 0,2 giây trước khi chạm): địch mất Thế.
- Hết Thế: vỡ, khựng 2 giây, ăn đòn ×1,5. Đấu tập: hết lúc khựng thì bên đó nằm ra, rời trận.
- Đấu nhiều: mỗi địch 45 % máu, đánh 40 % lực; cùng lúc một tên ra đòn (trên ba địch: hai). Người chơi vào trận đầy Thế, hồi 11/giây (địch 8).
- Đang dùng vật phẩm (0,6 giây): không đánh, không đỡ.
- Trận tự diễn (bot, mô phỏng) vẫn theo 121 §13.

## Đo bằng người chơi máy
| Địch | Bấm liên tục | Đỡ + dùng R |
|---|---|---|
| 1 | thắng 6/8 | 7/8 |
| 3 | 2/6 | 5/6 |
| 5 | — | 0/5 |

Trận 13–18 giây. Đo ở công bạn = công địch; trong thôn hiện bạn mạnh hơn (1,25 / 0,8).

## Nối với thôn
- «Võ đường họ Lôi» → «Tự tay đấu»: việc `trang_dinh` có `"tay": 3` (số địch). Trang trận mở trong khung từ cổng 8813 (preview `tran3d`), thôn ở 8810.
- Gửi sang: máu còn, công bạn / công địch, số địch. Nhận về: thắng / thua, máu còn → `TL.datKqTay` rồi chạy việc như thường.
- Mở thẳng trang trận: chọn đấu 1 / 3 / 5 địch ở bảng kết quả.

## Chưa làm / chưa kiểm
Cảm giác thời gian thực (khung xem bị ẩn), nút «Về thôn» bấm thật, âm thanh, hiệu ứng chiêu (mới có vệt quạt), chiêu theo công pháp đã học, vật phẩm lấy từ túi, địch khác loại (thú), vật cản trong sân, điện thoại (đang trỏ localhost). Three.js tải từ CDN nên cần mạng.

## Sửa khựng + bộ kiếm (2026-12-13)
Người chơi thử: trận khựng. Khung vẽ ~5 ms nên không do máy, mà do luật điều khiển. Đã sửa (số tạm trong `CF`):
- Đòn thường bấm → chạm 0,2 s (trước ~0,39 s). Chiêu 0,24–0,38 s.
- Lệnh bấm sớm được giữ 0,35 s. Sau khi chạm thì nối được đòn mới / đỡ. Né cắt được đòn bất kỳ lúc nào.
- Đi chậm được khi đang đánh thường. Trúng đòn choáng 0,18 s (trước 0,3). Chạm thì khựng hình 0,055 s.
- Kiếm trước đây bị lùi về quyền (thế `thu` không có trong `DONG`). Trang thử mặc định cầm kiếm; thôn giữ `a=quyen`.
- Chiêu kiếm: Q lướt chém · E xoay người chém (quét 360°) · R nhảy bổ (lao tới mục tiêu).

## Tam giác khắc chế (tham khảo Naraka, làm 2026-12-13, số tạm trong `CF`)
| Loại | Cách ra | Thắng | Thua |
|---|---|---|---|
| Đòn thường (kể cả chiêu Q E R) | chuột trái | phản kích | tụ lực |
| Tụ lực (sáng xanh) | giữ chuột trái ≥0,16 s; tụ 0,45–1,4 s, thả là đánh | đòn thường (không bị ngắt), đỡ (phá đỡ) | phản kích, né |
| Phản kích | F, hoặc hai nút chuột | tụ lực | đòn thường (phản hụt, đứng 0,6 s) |

- Đỡ chỉ chặn đòn thường. Bỏ «đỡ đúng lúc thì phản đòn» cũ.
- Phản trúng: địch **vỡ Thế**. Bạn bị phản: mất 45 Thế, choáng 1,1 s (không vỡ ngay, vì đấu tập vỡ là thua), **rơi vũ khí** đánh tay không, lại gần để nhặt hoặc 6 s tự có lại.
- Địch: 35 % lượt đánh là tụ lực; thấy bạn tụ thì 30 % phản, 30 % né. Ăn liền quá 2 nhát trong 1 s thì **trụ vững**, không bị ngắt (tránh bấm liên tục khoá chết địch).
- Địch mạnh lại vì bạn đã nhanh hơn: nhịp .85, máu nhóm .65, lực nhóm .55.

Bot (20 ván, thắng): bấm liên tục 1 địch 20/20, 3 địch 20/20 (còn ~72–79 máu) · chỉ đỡ 3 địch ~10/20 · biết phản 20/20 (còn ~81–93). Bot ngắm chuẩn và phản ứng tức thì nên người chơi sẽ khó hơn; bấm liên tục vẫn còn mạnh.

## Đòn nặng hơn, né hồi chiêu, địch cầm vũ khí (2026-12-13)
Người chơi thử: đánh nhanh quá («chém như chuối»), địch đứng chịu đòn khi tụ, né ra là xong, quá dễ. Đã đổi (số tạm):
- Bấm → chạm 0,3 s (chiêu 0,32–0,46), nối đòn chậm hơn; nhát cuối chuỗi 3 thu lâu thêm 0,3 s, không nối.
- **Đòn bị đỡ thì người đánh bật tay, đứng 0,5 s** (cả hai bên).
- **Né hồi 1 s** cho mọi người.
- Địch né chéo khi bị đánh (đòn thường 45 %, đòn tụ 55 %); đang tụ bị đánh thì né (70 %) hoặc thả đổi đòn; chờ bạn né xong mới thả; đòn tụ của địch lao 2,2 m.
- Địch cầm **tay không / kiếm / gậy** (nút trên màn đấu thử, hoặc `&b=kiem`); có vũ khí thì lực ×1,25. Thôn vẫn tay không.

Bot 20 ván, số ván thắng (3 địch): bấm liên tục tay không 6 · kiếm 3 · gậy 2; chỉ đỡ 9 · 6 · 5; biết phản 18 · 19 · 18.

## Chiêu là đòn xanh, ba mức máy, tắt gợi ý (2026-12-13) — thay phần «giữ chuột để tụ lực» ở trên
- **Bỏ gồng chuột.** Ba chiêu Q E R là đòn xanh: thân sáng xanh, đòn thường không ngắt được, đỡ không chặn được, phản và né thắng. Địch ra chiêu chậm hơn (≥0,55 s) để kịp phản.
- **Mức máy** (nút trên đầu màn, `&cap=de|thuong|kho`, nhớ trong trình duyệt; mặc định thường). Số ở `CF.cap`: máu, trụ vững, đỡ / phản / né, nghỉ giữa lượt, tỉ lệ ra chiêu, tốc độ, lực, chộp lúc bạn thu đòn.
- **Phản trúng:** mức dễ địch vỡ Thế ngay; thường và khó địch choáng + mất 45 Thế (đấu tập trước đây một lần phản là thắng).
- **Gợi ý đòn bật / tắt:** vùng đỏ, vệt xanh dưới đất, dấu «!», tên chiêu của địch, dòng nhắc luật. Thân địch sáng xanh luôn giữ.

Bot 30 ván 1v1, thắng (địch tay không / kiếm): bấm liên tục dễ 30/30, thường 26/27, khó 17/11. Biết phản vẫn thắng 27–30 ở mọi mức (bot phản không bao giờ lỡ).

## Chọn chiêu, nội tại, đo chênh lệch (2026-12-13)
- **Bỏ rơi vũ khí.** Đấu tới hết máu: vỡ Thế chỉ choáng rồi hồi 40 Thế (bỏ `tap`). Thay các đoạn trên nói «rơi vũ khí» / «đấu tập vỡ là thua».
- **7 chiêu, chọn 3 cho Q E R** (nút «Chiêu & nội tại»): lướt · xoay · nhảy bổ (theo binh khí) và Hỏa Diễm Chưởng (bỏng) · Dẫn Lôi Chỉ (tầm 6,5 m, tê liệt) · Hàn Sương Chưởng (làm chậm) · Phong Nhận Chưởng (quanh người, hất lùi, rách da). Tên và trạng thái theo `25a`; chưa tính nội lực.
- **Nội tại** (tâm pháp, dùng đúng `chi_so_bi_dong` trong dữ liệu) cho bạn và địch: Xích Dương · Thiết Bố Sam · Dưỡng Sinh · Du Bộ · Tụ Khí.
- **Chỉ số ×0,7 / 1 / 1,5 / 2** (chỉ trang thử): nhân công, thủ, máu và lực đánh Thế (theo `96`: trên cơ đánh văng Thế kẻ dưới).

Bot mức thường, % thắng. «Kém» = chỉ bấm đánh và chiêu, «giỏi» = thêm phản đúng lúc.

| Chỉ số bạn | kém 1v1 | giỏi 1v1 | kém 1v3 | giỏi 1v3 |
|---|---|---|---|---|
| ×0,7 | 28 | 48 | 0 | 0 |
| ×1 | 95 | 100 | 0 | 54 |
| ×1,5 | 100 | 100 | 100 | 100 |
| ×2 | 100 | 100 | 100 | 100 |

→ Tay chơi chỉ lật được trận khi chỉ số xấp xỉ; hơn kém 1,5 lần thì chỉ số quyết định.

Nội tại (giỏi 1v3 thường · kém 1v1 khó): không 40 · 54; Thiết Bố Sam 89 · 84; Dưỡng Sinh 89 · 66; Xích Dương 70 · 69; Du Bộ 36 · 44; Tụ Khí 36 · 50. **Nội tại thủ / máu quá mạnh, nhanh và hồi chiêu gần như vô dụng** — chưa chỉnh.
Chiêu (cùng cách đo): lướt+xoay+bổ 45 · 44; các bộ có công pháp 28–39 · 15–25. Công pháp yếu hơn, một phần do bot đứng gần mà tung.

**Mô phỏng (người dùng nghiêng về, chưa làm):** mô phỏng chỉ so chỉ số, vì nhân vật trong mô phỏng tự ý thức, không phải người chơi.

## Chốt: mô phỏng chỉ so chỉ số (2026-12-13)
Thao tác chỉ có ở trận người chơi tự đánh. Công thức so chỉ số cho mô phỏng phải gồm cả tốc độ nếu tốc độ được đưa vào trận.

## Đề xuất hướng trận mới (2026-12-13, CHƯA chốt, chưa code)
Ý người dùng: bỏ phản (hoặc phải đủ chỉ số), đỡ được nhưng tốn, chỉ số tốc độ vào trận 3D, nhanh hơn thì thấy đòn, cân nhắc bỏ Thế, chiêu có giáp ảo khi vận.
- **Bỏ Thế** ở trận tự điều khiển; chỉ còn máu. Đỡ: nhận 25 % sát thương, người đánh bật tay. Chiêu đánh vào đỡ: 60 %.
- **Bỏ hẳn phản kích.** Muốn hoá giải về sau thì làm thành một chiêu / tâm pháp có đòi chỉ số.
- **Giáp chiêu:** đang vận thì đòn trúng chỉ trừ máu như đỡ và trừ giáp; hết giáp thì ăn đủ và bị ngắt. Giáp theo máu + chỉ số người vận, nên kẻ yếu khó phá.
- **Chiêu** mạnh ~3 lần đòn thường, hồi 8–12 s, tốn nội lực.
- **Khắc chế:** đỡ lợi trước đòn thường · chiêu phá đỡ · đánh dồn phá giáp ngắt chiêu · né tránh được cả hai (hồi 1 s).
- **Tốc độ:** r = tốc mình / tốc địch, kẹp 0,8–1,25, nhân vào ra đòn, đi, hồi né. r ≥ 1,15 thấy vùng đòn và «!»; thấp hơn chỉ thấy người sáng xanh khi vận chiêu.
- Máu: ngang chỉ số thì ~6–8 đòn thường trúng thẳng là gục.
- Còn để ngỏ: trận tự động ở thôn (`cf.the_do`) giữ hay bỏ Thế; cộng dồn công + thủ + máu + tốc có làm chênh quá gắt không (đo lại).

## Sửa điều khiển (2026-12-13)
Hai phím đi đối nhau: phím bấm sau thắng. Chiêu ngắt được đòn thường ở mọi lúc; bấm đánh thường không xoá chiêu đang chờ.

## Bản thử giao thủ (2026-12-13) — thay các luật phản / tam giác / Thế đỡ máu ở trên (chỉ trận tự điều khiển)
| Tình huống | Kết quả (số tạm) |
|---|---|
| Đỡ đòn thường / chiêu | nhận 25 % / 35 %; người đánh không bị bật |
| Đỡ đúng nhịp đòn thường (bấm ≤0,18 s trước khi chạm) | vẫn nhận 25 %, người đánh bị bật 0,4 s |
| Hai bên cùng đánh, cùng loại (chạm lệch ≤0,15 s) | mỗi bên nhận như đỡ, trừ 34 Thế (chiêu 60) × chênh chỉ số; hết Thế trước thì bật 0,25 s, Thế về 60 |
| Trúng mà không đỡ, không đánh trả | ăn đủ, khựng như cũ |
| Vận chiêu | giáp = 25 % máu; đòn trúng chỉ nhận 25 % và trừ giáp; hết giáp ăn đủ, bị ngắt |

- **Bỏ phản kích.** Thế chỉ còn dùng cho giao thủ. Chiêu tốn **nội lực**, mạnh ~2–3 lần đòn thường, hồi 8–12 s.
- **Tốc độ:** tỉ số tốc hai bên, kẹp 0,8–1,25, vào ra đòn, đi, hồi né. Chỉ số ×N nâng cả tốc.
- **Thấy đòn:** mặc định theo tốc độ (tỉ số ≥1,15 mới thấy vùng đỏ, «!»); có thể để luôn / tắt.
- Đánh nhanh hơn: bấm → chạm 0,22 s, giữ chuột trái thì đánh liền. Máy có «đánh đáp» để sinh giao thủ.

Bot mức thường, % thắng (kém = chỉ bấm đánh · đỡ = đỡ khi địch ra đòn · giỏi = đỡ sát nhịp, né chiêu, dùng chiêu):

| Chỉ số | kém 1v1 | đỡ 1v1 | giỏi 1v1 | kém 1v3 | giỏi 1v3 |
|---|---|---|---|---|---|
| ×0,7 | 0 | 55 | 55 | 0 | 21 |
| ×0,85 | 3 | 93 | 95 | 0 | 83 |
| ×1 | 90 | 100 | 100 | 29 | 100 |
| ×1,2 trở lên | 100 | 100 | 100 | 100 | 100 |

Nhận xét: chỉ cần đỡ đã gần bằng chơi giỏi — **đỡ đang rẻ** (không tốn gì ngoài phần máu lọt).

## Luật Thế + bỏ đánh bật khi đỡ (2026-12-13) — sửa bảng «Bản thử giao thủ»
- Đỡ không còn đánh bật người đánh (bỏ «đỡ đúng nhịp»). Đỡ: chỉ mất phần máu lọt, giữ nguyên Thế.
- Trúng đòn trọn: mất máu **và Thế** bằng một lần giao thủ (34, chiêu 60, × chênh chỉ số). Thế cạn không bật ngay, chỉ bật ở lần giao thủ sau.
- Trúng đòn hoặc giao thủ xong thì Thế ngừng hồi 2 s.

Bot mức thường, % thắng (kém · đỡ · giỏi): 1v1 ×0,85 23 · 100 · 100; ×1 97 · 100 · 100. 1v3 ×0,85 4 · 83 · 83; ×1 50 · 100 · 100.
**Đỡ rồi đánh trả đang bằng chơi giỏi nhất** — chưa chỉnh.

## Khung trận đề xuất chốt (chờ người dùng)
Chốt: đi tự do · đánh thường · đỡ · né · 3 chiêu · giao thủ · Thế · giáp chiêu · tốc độ theo chỉ số · không phản kích · mô phỏng chỉ so chỉ số.
Để mở: mọi con số, kiểu chiêu (liên hoàn, hất tung, lướt xuyên, đạn bay, vùng tồn tại), giá của việc đỡ, trận tự động ở thôn (còn luật Thế cũ), điện thoại.

## Đỡ cũng tụt Thế (2026-12-13)
Đỡ mất Thế bằng nửa một lần giao thủ (17, chiêu 30; `CF.doThe`), Thế ngừng hồi 2 s; **cạn Thế khi đỡ thì người đỡ bị bật 0,25 s**, Thế về 60.
Bot «đỡ rồi đánh trả» vẫn mạnh: 1v1 ×0,85 thắng 97 % (giỏi 100), 1v3 ×0,85 75 % (giỏi 90), trước đó 100 và 83. Muốn yếu hơn nữa thì tăng `doThe` hoặc phần máu lọt.
Khung combat: người dùng cho commit; chưa nói «chốt khung».

## Đòn bị đỡ thì không bị hở (2026-12-13)
Đòn **thường** bị đỡ: người đánh thôi thu đòn, **đỡ / né / đi được ngay nhưng 0,35 s chưa đánh lại** (`CF.biDo`, tạm). Đòn chiêu bị đỡ và đòn đánh hụt vẫn hở như cũ. Máy đang bị chặn tay thì ưu tiên đỡ (`cap.doLai` dễ .4, thường .7, khó .9).

Bot % thắng 1v1 (kém · đỡ rồi đánh trả · giỏi): thường ×0,7 2·64·87 · ×0,85 14·96·100 · ×1 90·100·100; khó ×0,7 0·0·0 · ×0,85 0·41·74 · ×1 0·88·97.
So trước: khó ×0,85 «đỡ» 59 → 41; máy thường gần như không đổi (vì ít khi đỡ, bot vẫn đánh trước được).

## Để mai (chốt phiên 2026-12-13)
1. Người dùng chơi tay: giao thủ, đỡ, đòn bị đỡ có ra đúng cảm giác không.
2. Máy thường còn hiền (bot yếu hơn 15 % vẫn thắng ~96 %): cho đỡ / đánh đáp nhiều hơn. Mốc đề xuất, chưa chốt: ngang ~80 %, ×0,85 ~40 %, ×0,7 gần 0.
3. Chốt khung combat (chưa trả lời), rồi làm 5 kiểu chiêu: liên hoàn, hất tung, lướt xuyên, đạn bay, vùng tồn tại.
4. Sau đó: trận tự động ở thôn còn luật Thế cũ; điện thoại chưa thử.

Chạy: preview `tran3d` (8813) → `tran_vo_hiep.html?dau&n=1`. Hàm bot đo nằm trong sessionStorage của tab (mất khi đóng tab), phải viết lại.
