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

## Đỡ thì người đỡ khựng (2026-12-14) — thay «Đòn bị đỡ thì không bị hở»
Đòn thường bị đỡ: người đánh đi tiếp ngay; **người đỡ 0,3 s chưa đánh được** (vẫn đỡ / né / đi; `CF.khungDo`, tạm). Đòn chiêu bị đỡ vẫn hở như cũ. Máy có tỉ lệ ép tiếp `cap.ep` (.25 / .55 / .85).

Bot % thắng 1v1 (chỉ bấm đánh · đỡ rồi đánh trả · giỏi): thường ×0,7 24·53·90 · ×0,85 64·86·100 · ×1 99·100·100; khó ×0,7 1·0·0 · ×0,85 17·37·81 · ×1 54·88·100.
**«Chỉ bấm đánh» mạnh lên nhiều** (thường ×0,85: 14 → 64; khó ×1: 0 → 54): bị đỡ không mất gì mà còn ghìm người đỡ. Đề xuất, chờ chốt: nhát cuối chuỗi 3 bị đỡ thì vẫn hở.

## Khựng khi đòn chạm (2026-12-14) — thay hai mục «bị đỡ» ở trên
| Đòn chạm | Người đánh khựng | Người nhận khựng |
|---|---|---|
| Trúng người | 0,1 s | 0,38 s máy / 0,18 s bạn (như cũ) |
| Bị đỡ (bỏ phần thu đòn) | 0,3 s | 0,2 s |
| Giao thủ | 0,2 s | 0,2 s |

Đang khựng: không đánh, né, đi, giơ đỡ mới; **bị đánh thì tính như giao thủ** (lọt 25 / 35 %, trừ Thế đủ một lần giao thủ), không ăn đòn trọn. Đánh bật và tê liệt không được che. Người đánh và người đỡ đứng hình trong lúc khựng.

Bot % thắng 1v1 (chỉ bấm đánh · đỡ rồi đánh trả · giỏi): thường ×0,7 3·20·91 · ×0,85 11·78·97 · ×1 80·97·100; khó ×0,7 0·0·0 · ×0,85 0·7·61 · ×1 0·38·100.
Lưu ý: nhát thứ hai của chuỗi rơi vào lúc đối thủ còn khựng nên chỉ lọt 3 máu. Người đánh bị đỡ khựng lâu hơn người đỡ — ngược câu nói hôm trước, làm đúng số mới, chờ xác nhận.

**Đo thứ tự khựng khi đỡ, máy khó (2026-12-14, 200 trận/ô)** — người đánh / người đỡ; % bot «đỡ rồi đánh trả» · giỏi thắng:

| | 0,3 / 0,2 (đang dùng) | 0,25 / 0,25 | 0,2 / 0,3 |
|---|---|---|---|
| 1v1 ×1 | 36 · 98 | 27 · 98 | 18 · 97 |
| 1v1 ×0,85 | 6 · 60 | 3 · 70 | 4 · 67 |
| 1v3 ×1,2 | 53 · 100 | 43 · 100 | 33 · 100 |

Người dùng: đỡ khựng lâu hơn thì người thủ thiệt quá → giữ 0,3 / 0,2 (bỏ câu «người đỡ phải khựng hơn» hôm trước).

## Máy «rất khó» (2026-12-14)
Chỉ số như «khó» (máu, lực ×1,3); đánh khôn hơn: đỡ .45 · đánh đáp .4 · né .15 (đòn nào cũng đối phó), trước chiêu đỡ .45 / né .55, nghỉ .05–.17 s.
**Đính chính các bảng «máy khó» ở trên:** máy khó có máu và lực ×1,3 nên «×1» ở đó không phải ngang sức.

Bot % thắng (chỉ đánh · đỡ rồi đánh trả · giỏi), 200 trận 1v1, 60 trận 1v3:

| | rất khó, chỉ số ×1 (chỉ thử) | rất khó (đang dùng, ×1,3) |
|---|---|---|
| 1v1 ×0,85 | 2 · 56 · 92 | 0 · 7 · 43 |
| 1v1 ×1 | 54 · 96 · 100 | 1 · 40 · 98 |
| 1v1 ×1,2 | 100 · 100 · 100 | 97 · 100 · 100 |
| 1v3 ×1,2 | 98 · 88 · 100 | 63 · 43 · 100 |

Khôn hơn mà không thêm chỉ số thì vẫn dễ; độ khó chủ yếu do chỉ số.

## Bản thử «lối theo phim» (2026-12-14) — thay các mục luật ở trên
**Điều khiển:** chuột trái đòn ngang · chuột phải bổ / đâm (chậm hơn, xa hơn, mạnh hơn) · giữ chuột: gồng · **lùi ra xa địch là tự đỡ** (bỏ nút đỡ) · Space né · Q E R chiêu.

| Tình huống | Kết quả (số tạm) |
|---|---|
| Trúng người | đau (ngang sức 22 / 28 trên 100 máu), trừ Thế 18; các nhát sau trong chuỗi ăn đủ; nhát thứ 3 đẩy xa và được che 0,4 s |
| Đỡ đòn thường | lọt 10 %, Thế −11; người đánh khựng 0,3 · người đỡ 0,2 |
| Đỡ chiêu xanh | lọt 25 %, Thế −24, **loạng choạng 0,45 s** |
| Đòn vàng (gồng, Nhảy bổ) | không đỡ được; né, hoặc đánh chặn |
| Giao thủ (hai đòn chạm lệch ≤0,25 s) | không bật lùi, chuỗi đánh tiếp; lọt 10 %, mỗi bên Thế −18 × chênh chỉ số |
| Cạn Thế khi đỡ / giao thủ | loạng choạng 0,8 s |
| Gồng (giữ ≥0,6 s) | lực ×1,35, hất văng, đối thủ khựng 0,6; khi gồng chịu đòn trắng như đỡ, chiêu thì phá được |
| Hết chuỗi 3 nhát | 0,45 s không đánh thường được; vẫn đỡ, né, bồi chiêu |

Bỏ: trụ vững, nút đỡ đứng yên, phản kích. Máy: địch cùng nhịp đòn với bạn (mức thường), đỡ / đánh đáp nhiều hơn, biết gồng và phá gồng.

Bot % thắng (chỉ bấm đánh · lùi đỡ rồi đánh · đỡ né chiêu · chỉ gồng), 1v1 100 trận:

| | dễ | thường | khó |
|---|---|---|---|
| ×0,85 | 99 · 99 · 100 · 62 | 53 · 70 · 49 · 13 | 19 · 33 · 30 · 0 |
| ×1 | 100 · 100 · 100 · 98 | 98 · 100 · 100 · 47 | 87 · 96 · 91 · 3 |

Còn mở: máy thường vẫn thua «chỉ bấm đánh» khi ngang sức (bot luôn đánh trúng trước); gồng không quá mạnh.

## Trúng đòn thường không khựng (2026-12-14) — sửa dòng «Trúng người» và «Hết chuỗi» ở trên
Trúng đòn thường: mất máu và Thế, đang vung dở thì bị cắt, **không khựng** — đánh trả ngay thì vào giao thủ với phần Thế đã hụt. Nhát thứ 3 chỉ đẩy xa hơn. Chiêu (.38 / .18 s) và gồng (0,6 s, hất văng) vẫn làm khựng.
Sửa lỗi: địch không nối được nhát tiếp (cờ `noi` bị xoá trước khi ra đòn) — số đo trước đó địch yếu hơn thực.

Bot (`tools/thu/bot_dau_tay.js`) % thắng (chỉ đánh · lùi đỡ · đỡ né chiêu · chỉ gồng), 1v1 100 trận:

| | dễ | thường | khó |
|---|---|---|---|
| ×0,85 | 86 · 94 · 85 · 42 | 8 · 34 · 18 · 5 | 0 · 2 · 5 · 0 |
| ×1 | 100 · 100 · 100 · 90 | 88 · 99 · 96 · 25 | 24 · 63 · 37 · 0 |

## Đòn thường bị chặn thì dừng (2026-12-14, người chơi chốt)
Quét từ người gần nhất; đòn thường bị đỡ hoặc giao thủ thì dừng ở đó, không trúng người phía sau. Người đứng gần hơn kẻ đỡ vẫn trúng. Chiêu và gồng vẫn quét tiếp.
Bot 1v3 ×1,2 (60 trận; chỉ đánh · lùi đỡ · đỡ né chiêu · chỉ gồng): thường 98 · 100 · 100 · 8, khó 62 · 95 · 90 · 0 — gần như không đổi.

## Nhịp chậm lại (2026-12-14, người chơi yêu cầu vì trận cùng cảnh giới quá nhanh) — số tạm
| | trước | sau |
|---|---|---|
| Ra đòn ngang · bổ · chiêu 1-2-3 (s) | .22 · .32 · .32-.38-.5 | .32 · .46 · .42-.5-.65 (hoạt hoạ vung chậm theo) |
| Thu đòn · nghỉ sau chuỗi (s) | .22 · .45 | .32 · .6 |
| Đi khi đang đỡ (so với thường) | 60 % | 40 % |
| Đi khi gồng | 40 % | đứng yên |
| Giao thủ: máu · Thế | 10 % · 18 | 6 % · 12 |
| Khoảng tính giao thủ (s) | .25 | .35 |

Bot 1v1 cùng cảnh giới, thắng % · giây một trận (chỉ đánh / lùi đỡ / đỡ né chiêu / chỉ gồng):
- thường: trước 88·10 s / 96·11,5 s / 92·7,5 s → sau 82·13,3 s / 94·15,7 s / 89·10,8 s / 34·7,9 s
- khó: trước 25·8,8 s / 63·13,3 s / 38·8,4 s → sau 10·10,1 s / 52·17 s / 21·9,8 s / 1·4,7 s

## Đi lên «không nhận» + chém chậm thêm (2026-12-14)
Lỗi: chỉ cần đi ra xa địch trong 3,6 m là vào thế đỡ (đứng tư thế thủ, đi 40 %), dù địch không đánh. Sửa: chỉ vào thế đỡ khi địch đang vung đòn / gồng. Luật đỡ lúc chạm không đổi.
Ra đòn (s): ngang .4 · bổ .58 · gồng .34 · chiêu .5 / .6 / .75; thu .38; nghỉ sau chuỗi .7; khoảng giao thủ .4.
Bot 1v1 thường (chỉ đánh · lùi đỡ · đỡ né · gồng): 69·16 s / 94·19 s / 82·12 s / 44·10 s; khó: 5·12 s / 55·20 s / 17·11 s / 3·7 s.
Bá thể khi gồng: chỉ với đòn thường của địch (mất máu như đỡ, không bị ngắt); chiêu và đòn gồng vẫn ngắt. Chiêu vàng khi vận không có giáp.

## Giảm sức đòn gồng (2026-12-14, người chơi chốt) — thay các dòng «gồng» ở trên
| Đòn gồng | trước | sau |
|---|---|---|
| Vào người đang đỡ | ăn đủ, hất văng | phá thế đỡ, máu chỉ lọt như đỡ, mất Thế ×1,5 (27), khựng .25 s |
| Trúng người không đỡ | ×1,35, khựng .6 s, văng 1,2 m | ×1,15, khựng .3 s, đẩy .35 m |
| Màu | vàng | cam (vàng để riêng cho chiêu) |

Bot 1v1 (chỉ đánh · lùi đỡ · đỡ né · chỉ gồng): thường 65·17 s / 97·18 s / 91·12 s / 46·11 s; khó 9·12 s / 52·19 s / 14·11 s / 1·6 s.

## Máy trâu hơn, chiêu nặng hơn, phím W (2026-12-14) — số tạm
- Phím W trễ ~1 s: nghi bộ gõ Telex biến W thành «ư» (e.code rỗng). Game nhận cả ký tự «ư»/«w». Chờ người chơi xác nhận.
- Địch máu ×2 (`CF.dich.hp`). Thế 100 → 150 (chiêu trừ 60, sau loạng choạng còn 90). Nội lực hồi 6 → 3 /s.
- Chiêu: lực ×1,4, địch khựng .55 s (bạn .3), đứng hình .15 s, đẩy xa. Chiêu tay không: ra .34 / .4 / .52 s, thu ngắn.
Bot 1v1 (chỉ đánh · lùi đỡ · đỡ né chiêu): thường 2·16 s / 55·32 s / 38·17 s; khó 0 / 2·23 s / 0 — địch gấp đôi máu nên cùng cảnh giới nay bất lợi rõ.

## Bỏ gồng, đánh liên tục, giao thủ dày (2026-12-14, người chơi yêu cầu) — số tạm
- Tắt gồng (`CF.gong.bat: false`, code giữ lại). Hết chuỗi không nghỉ; chuỗi 6 đòn mỗi nút, lặp vòng.
- Đi 3,4 → 4,4 (địch 2,5 → 3,3), đi khi đang đánh đòn ngang 35 → 50 %.
- Giao thủ: khoảng tính .45 s, khựng .13 s, địch ép và đánh đáp nhiều hơn; chớp lớn + tia văng + vòng sáng + rung mạnh.
- Khựng khi trúng .1 → .05. Né hồi 2 s; né giữa lúc đang đánh tốn 15 nội lực, thiếu thì không né.
Bot 1v1 (chỉ đánh · lùi đỡ · đỡ né chiêu): thường 8·24 s / 99·17 s / 47·18 s; khó 0 / 97·21 s / 1. **Lùi đỡ đang quá mạnh** (không còn gồng để phá).

## Combo, chiêu mới, tầm xa hơn (2026-12-14) — số tạm
- Đánh thường kiếm: trái = chém liền 6 đòn; phải = liên hoàn đâm (gạt, đâm giữa / cao / thấp, thúc chuôi). Tay không: trái = liên hoàn quyền; phải = chỏ, gối, đạp, xoay, bổ, song chưởng. Địch dùng cùng bộ.
- Ba chiêu mới (mặc định Q E R): kình bay xa (Bổ kiếm khí / Phách không chưởng, 7 m, rộng 1,8 m) · xoay quét quanh 3 nhát (Thanh Phong kiếm / Toàn phong cước) · nhiều nhát (Cửu Cung kiếm 9 mốc / Liên hoàn quyền 5 đòn). Côn có bộ tương ứng. Ba chiêu cũ vẫn chọn được trong «Chiêu & nội tại»; địch lấy ngẫu nhiên 3 trong 6.
- Tầm đánh tăng ~30–40 % (kiếm ngang 2,5 m, đâm 3 m).
Bot 1v1 (chỉ đánh · lùi đỡ · đỡ né chiêu): thường 7·22 s / 67·26 s / 88·13 s; khó 0 / 15·22 s / 7·11 s.

## Địch khôn hơn, không cộng chỉ số ngầm (2026-12-14)
- Khó / rất khó bỏ máu ×1,3, lực ×1,3, nhịp nhanh hơn 12 % — bốn mức chỉ khác độ khôn (dễ vẫn yếu hơn). Máu địch ×2 giữ theo yêu cầu. Giáp khi vận chiêu tính theo máu gốc (trước đó địch được gấp đôi).
- Địch: đánh thường trúng thì có lúc nối chiêu (`boi`, cách nhau `boiNghi`); bị đỡ thì ưu tiên chiêu vàng; thấy bạn tung chiêu thì né / đỡ, khó trở lên bỏ cả đòn đang đánh để né (tốn nội lực); chiêu ra nhanh hơn theo mức (`raDich` .85 → .5 s).
Bot 1v1 (chỉ đánh · lùi đỡ · đỡ né chiêu): dễ 100 · 100 · 100; thường 8 · 65 · 80; khó 0 · 8 · 32; rất khó 0 · 3 · 13.

## Gạt (parry) + máu cao (2026-12-14) — bản thử, số tạm (`CF.gat`, `L.gat`)
- Phím F. Bấm trong .25 s trước khi đòn chạm, quay mặt về phía đòn: không mất gì; người đánh khựng .5 s, mất 40 Thế, bị đẩy. Trong lúc khựng được che (đòn bồi ăn như giao thủ: ít máu, nhiều Thế). Hụt: đứng trơ .4 s. Hồi 1,2 s. Không gạt được đòn vàng. Đòn bay xa hơn 3,5 m chỉ chặn được.
- Địch gạt: dễ 5 %, thường 15 %, khó 30 %, rất khó 45 %.
- Máu gốc 100 → 250 (địch 500); giáp chiêu .25 → .12; kim sang 60.
Bot 1v1 (chỉ đánh · lùi đỡ · đỡ né gạt): thường 0 · 33 · 58 (29–59 s); khó 0 · 3 · 10; rất khó 0 · 0 · 0.

## Gạt chỉ ăn đòn xanh (2026-12-14, người chơi chốt) — thay dòng «không gạt được đòn vàng»
Gạt đòn trắng hay vàng: không chặn gì, ăn trọn sát thương và đứng trơ (.4 s), để không spam F được. Địch cũng vậy, chỉ gạt chiêu của bạn.
Thử: trắng mất 20 máu · vàng mất 63 · xanh mất 0, người đánh mất 40 Thế.
Bot 1v1 (chỉ đánh · lùi đỡ · đỡ né gạt, 40 trận): thường 0 · 50 · 40; khó 0 · 8 · 25; rất khó 0 · 0 · 3.

## Đánh thường nhanh, nhẹ, ít khựng; cạn Thế choáng lâu (2026-12-14, người chơi yêu cầu) — số tạm
Ra đòn ngang .4 → .23 s, bổ .58 → .35; thu .2 (riêng đòn thường), nối .09. Sát thương: ngang 20 → 10, bổ 26 → 15 (kiếm 11 / 16). Thế mỗi đòn 18 → 10, giao thủ 12 → 7 (đánh dày gấp rưỡi nên trừ ít đi). Khựng các loại giảm ~40 %. Cạn Thế loạng choạng .8 → 2 s. Giáp chiêu .12 → .07 (để vẫn ~3–4 đòn thường là vỡ). Chiêu giữ nguyên.
Bot 1v1 (chỉ đánh · lùi đỡ · đỡ né gạt): thường 68 · 28 · 98; khó 10 · 13 · 70; rất khó 0 · 0 · 20.

## Choáng không nối vòng, đang đánh thì luôn giao thủ, gạt hai chuột (2026-12-14, người chơi chốt)
- Loạng choạng: Thế nằm ở 0, không trừ thêm, hết 2 s mới hồi 90. Sửa lỗi: đòn trúng thẳng làm cạn Thế trước đó không gây choáng.
- Còn đang đánh (đòn đang ra, đang thu, hoặc vừa dứt .15 s), quay mặt về phía đòn: đòn thường tới luôn thành giao thủ. Đỡ chỉ khi đã dừng tay.
- Giáp chiêu .07 → .16 (tay không: đòn nhẹ thứ 4, đòn nặng thứ 3 mới ngắt). Chiêu ×1,4 → ×1,8.
- Gạt: hai chuột trong .2 s (hoặc F), ngắt cả đòn / chiêu đang ra, hồi .5 s; hụt vẫn đứng trơ .4 s.
Bot 1v1 (chỉ đánh · lùi đỡ · đỡ né gạt + chiêu): thường 0 · 0 · 55; khó 0 · 0 · 35; rất khó 0 · 0 · 18. **Chỉ đánh thường không còn thắng được** (địch máu gấp đôi, giao thủ bào hai bên như nhau).

## Máu hai bên bằng nhau 350 (2026-12-14, người chơi chốt)
`CF.mau` 350, `CF.dich.hp` 1; giáp chiêu .115 (vẫn 40). Thay mọi mục «địch máu ×2» ở trên.
Bot 1v1 (chỉ đánh · lùi đỡ · đỡ né gạt + chiêu): dễ 68 · 100 · 100; thường 0 · 43 · 100; khó 3 · 10 · 90; rất khó 0 · 15 · 83. **Lối dùng chiêu thắng rất khó quá dễ** — độ khôn của địch chưa đủ.

## Để lại (người chơi, 2026-12-14)
Chặn được nối choáng trong lúc choáng, nhưng **canh lúc địch vừa hồi Thế (90) rồi tung chiêu** thì vẫn ra choáng tiếp, hiệu quả gần như cũ (một chiêu 3 nhát trừ đúng 90). Chưa sửa.

## Đỡ chiêu không khựng, hết choáng tự đỡ, bỏ parry (2026-12-15) — sửa lỗ hổng «canh hồi Thế»
- Đỡ chiêu: không còn khựng .45 s, chỉ tụt Thế ×0,6 và máu lọt 25 % — mọi nhát của chiêu nhiều nhát đều tính là đỡ.
- Loạng choạng 2 → 1,2 s (một lần phá Thế ≈ một chiêu). Hết choáng tự đỡ 1 s, mọi hướng; ra đòn / chiêu / né thì mất. Lệnh bấm trong lúc choáng bị bỏ. Địch giữ đỡ ít nhất .6 s.
- Parry tắt (`CF.gat.bat: false`, code giữ lại).
Thử từ 90 Thế, địch đang tự đỡ: kiếm khí còn 54 · Thanh Phong 36 · Cửu Cung 30 → không chiêu nào choáng lại.
Bot 1v1 (chỉ đánh · lùi đỡ · đỡ né + chiêu): thường 3 · 65 · 95; khó 0 · 18 · 58; rất khó 0 · 3 · 48.

## Lướt và chiêu lướt tụ lực (2026-12-15) — ra vào giao tranh
- Nháy đúp hướng (trong .28 s): lướt 3 m trong .16 s, hồi .9 s, không né được đòn. Đánh ngay trong lúc lướt thì theo đà.
- Chiêu lướt: đứng tụ .35 s + phần ra đòn, rồi phóng tối đa 6 m (trước 3,6 m), tới nơi là chém. Hướng chốt lúc phóng. Phá giáp lúc tụ thì ngắt.
- Địch: lướt áp vào khi cách > 4 m, rút ra sau chuỗi (dễ .25 · thường .5 · khó .65 · rất khó .8) và khi Thế < 50.
Bot 1v1 (chỉ đánh · lùi đỡ · đỡ né + chiêu): thường 5 · 58 · 90; khó 0 · 40 · 63; rất khó 3 · 23 · 48. Bot chưa biết dùng lướt.

## Chiêu đụng chiêu thì bật nhau, đòn vàng không gì cản được (2026-12-15, bản thử)
- Chiêu xanh đụng chiêu xanh (cùng đang ra, chạm cách nhau ≤ .45 s): huỷ cả hai, lùi 2,4 m, khựng .35 s; không mất máu, không mất Thế (tạm). Cờ `CF.giao.luiChieu`.
- Đòn vàng đang ra: trúng đòn vẫn ăn đủ máu + Thế nhưng không bị cắt, không khựng, không lùi, không choáng giữa chừng. Chỉ tự né mới huỷ. Vàng gặp vàng: cả hai cùng ăn. Cờ `CF.giao.vangKhongNgat`.
- Địch gặp đòn vàng của bạn: né (.8), thôi đánh chặn.
Bot 1v1 (chỉ đánh · lùi đỡ · đỡ né + chiêu, 60 trận): thường 0 · 17 · 68; khó 0 · 2 · 42; rất khó 0 · 3 · 43. Lối lùi đỡ tụt mạnh vì không còn đánh ngắt được đòn vàng. Bộ chiêu mặc định của bạn (khí · lốc · liên) không có đòn vàng, địch thì có thể rút trúng.

## Đòn trắng đụng đòn trắng cũng bật lùi (2026-12-15) — thay «giao thủ»
Hai đòn thường cùng đang ra (hoặc bạn còn đang đánh mà đòn thường tới): mỗi bên lùi 1,2 m, khựng .25 s, không mất máu, không mất Thế (tạm). Cờ `CF.giao.luiTrang` (0 = quay lại giao thủ).
Bot 1v1 (chỉ đánh · lùi đỡ · đỡ né + chiêu, 60 trận): thường 5 · 0 · 78; khó 0 · 0 · 65; rất khó 0 · 0 · 62. Trận dài hơn rõ: 46–63 s (lùi đỡ tới 110 s). Đánh thường đụng nhau nay không tốn gì.

## Áp gói B của sub-agent (2026-12-15)
Đòn trắng về giao thủ (`luiTrang` 0); chiêu xanh đụng nhau vẫn bật lùi; ăn chiêu xanh mà chưa cạn Thế → hết khựng tự đỡ thêm .5 s (`giao.thuSauChieu`); rất khó `boi` .45→.3, `boiNghi` 3→5. Chưa đổi bộ chiêu mặc định (chưa có vàng cho người chơi).
Bot 1v1 (50 trận; chỉ đánh · lùi đỡ · đỡ né + chiêu): thường 0/27s · 10/47s · 76/31s; khó 0/21s · 10/44s · 42/34s; rất khó 0/19s · 0/43s · 36/39s.
Ăn đòn đầu rồi đánh trả (20 lần, 3 s): thường mất 61 (max 135), khựng dài nhất .4 s; rất khó mất 79,5 (max 155), khựng dài nhất .6 s. Đuôi ~155 ở rất khó **chưa giảm** → `boi` không phải nguồn duy nhất.
