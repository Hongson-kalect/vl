# Ghi chép bước 7.1: lõi luật trận 3D chạy không hình (181 Đ1)

Người gộp chép sang `CO-CHE-GAME.md`, `test_case/`, `TODO.md` rồi xoá tệp này. Chưa nối vào `demo/`. Mọi số **tạm**.

## 1. Kiến trúc (`thu_tran_3d/xuong2n/`)
| File | Vai |
|---|---|
| `luat_tran.js` (`LTR`) | Số (`CF`), mặt đất, đấu thủ, đòn, đỡ, né, lướt, Thế, nội lực, chiêu, người bấm (nhớ phím, hỗ trợ ngắm), bước cố định 1/60 s, lưu / nạp. Không DOM, không `Math.random` |
| `may_tran.js` | `LTR.may(T, p)`: máy điều khiển bất kì ai, nhắm bất kì ai khác phe. Chỉ gọi những thứ người cũng làm được |
| `moc_dong_tac.js` | Giây chạm, độ dài 303 động tác cho Node. **Sinh tự động** bằng `node tools/test/tran3d_moc.js`; sửa động tác xong phải chạy lại (ca `tran3d` báo nếu quên). Trang trận đọc thẳng `DONG`, không dùng file này |
| `dau_tay.js` | Chỉ còn phím / chuột / ngón, vẽ, giao diện. Vẽ nội suy chỗ đứng và giờ động tác giữa hai bước |
| `tools/test/tran3d.js`, `tran3d_moc.js` | Đo, lối chơi mẫu, ca kiểm; nạp kho động tác và trang trận bằng DOM giả |

- Trận `T` là dữ liệu thuần: `T.P[i]` đấu thủ, `T.r` trạng thái gieo, `T.gio` giờ trận, `T.n` số bước, `T.dungHinh` lúc cả trận đứng một chớp (nằm trong luật nên không phụ thuộc khung hình), `T.xong = { phe, luc }` (`phe` null: không ai còn đứng).
- Mỗi bước đổi người đi trước, để không ai lợi vì đứng đầu danh sách.
- Luật báo việc xảy ra qua `T.sk` (mã, không phải câu chữ); phần vẽ đổi thành chữ nổi, tia lửa. `T.sk = null` (mặc định) thì không ghi.

## 2. Cách gọi (cho Đ2)
```js
// trình duyệt: nạp luat_tran.js rồi may_tran.js, có sẵn LTR. Node: const LTR = require('.../may_tran.js')
LTR.datMoc(LTR.rutMoc(DONG, chamCua, dai_dong));   // Node: LTR.datMoc(require('.../moc_dong_tac.js'))
const T = LTR.taoTran({ hat: 123, dauThu: [
  { phe: 0, dk: 'tay', vk: 'kiem', cs: 1.2, luc: 1, mau: .8, nt: 'xich', chieu: ['khi', 'loc', 'bo'] },
  { phe: 1, dk: 'may', cap: 'kho', vk: 'gay' } ] });                       // x, z, chieu bỏ trống thì tự xếp, tự gieo; chieu: 'phap' = có công pháp
LTR.nhap(T, 0, { h: [1, 0], ngam: [x, z] | null }); LTR.bam(T, 0, 'nhanh', true); LTR.bam(T, 0, 'nhanh', false);  // nang ne c1 c2 c3 v0 v1
LTR.luotTay(T, 0, [1, 0]); LTR.thaHet(T, 0);
const dh = { du: 0 }; LTR.tien(T, dh, giâyKhung, trướcMỗiBước, sauMỗiBước);  // chạy đủ bước, trả phần lẻ 0..1 để nội suy
LTR.chayHet(T, 240);                               // không hình, tới khi xong hoặc hết giờ
const luu = LTR.luu(T), T2 = LTR.nap(luu);         // nạp bản khác phiên bản luật (pb) thì trả null: đổi luật nhớ tăng PB
```
- Dừng trận: thôi gọi `tien`. Chỉ định mục tiêu cho máy: `T.P[i].ai.ep = j`.
- Người bấm muốn phát lại giống hệt thì phải ghi phím theo số bước `T.n` (ca `tran3d` làm mẫu).
- Chỉ số game thật: Đ3 ghi thẳng `mauMax, cong, chiu, toc, luc, cs` của đấu thủ. Hiện lấy từ `cs`, `nt`, `luc`.

## 3. Số cũ → mới do bỏ lệch hai phe
Lấy số của người chơi làm chung, nên nhịp đánh, tầm, tốc đi của người chơi không đổi.

| Chỗ | Địch cũ | Mới (cả hai phe) |
|---|---|---|
| Tốc đi | 3,3 m/s | 4,4 |
| Nhiều địch: máu ×0,65, đánh ×0,55 | có | bỏ (×1) |
| Cầm binh khí đánh ×1,25 | có | bỏ (×1) |
| Mức máy đổi máu, lực, nhịp (chỉ «dễ» đổi máu ×0,85, lực ×0,8, nhịp 0,9; các mức khác nhịp 1,25 = bằng người) | có | bỏ |
| Chiêu của địch chạm sau | ít nhất 0,75 / 0,6 / 0,5 s theo mức | như người: 0,28–0,75 s theo chiêu (chiêu lướt thêm 0,35 tụ) |
| Thu chiêu của địch | theo độ dài động tác | như người: 0,22–0,38 s |
| Né xong đứng | 0,4 s | 0,26 |
| Trúng chiêu thì khựng | 0,55 s (người chơi 0,3) | 0,3. **Bạn đánh trúng chiêu thì địch khựng ngắn hơn trước** |
| Đánh đáp của máy | ép hai đòn chạm cùng lúc | ra đòn thật, đủ sớm thì thành giao thủ |
| `cs` của địch | luôn 1 | mỗi người một `cs` |
| Tỉ số tốc | so với địch đầu danh sách | so với người đang nhắm |
| Đỡ của người chơi | đang đi lùi khỏi người đánh | vẫn bấm lùi, nhưng vào thế đỡ và tự quay về phía đòn gần nhất; đòn từ sau lưng (ngoài ±100°) không đỡ được, như địch |
| Bỏ phần thu đòn để đỡ, né giữa đòn | người chơi luôn được | ai cũng được |

**Mức máy** (thường / khó / rất khó; bỏ «dễ», ai đang lưu «dễ» thì thành «thường»):
| Tham số | Cũ | Mới |
|---|---|---|
| Phản ứng (mới) | 0 (thấy ngay) | 0,25 / 0,18 / 0,12 s, ±20 % |
| Trước chiêu xanh: đỡ | .35 / .4 / .3 | .15 / .2 / .25 |
| Trước chiêu xanh: né | .35 / .55 / .7 | .15 / .1 / .25 |
| Ra chiêu | .3 / .4 / .55 | .2 / .28 / .4 |
| Chộp lúc địch hở | .45 / .9 / 1 | .25 / .4 / .7 (nay gồm cả xông vào khi địch loạng choạng) |
| Bồi chiêu sau đòn thường | .12 / .25 / .3 | .08 / .12 / .2 |
| Giữ Thế: sắp cạn Thế thì thôi đổi đòn (mới) | — | .1 / .2 / .5 |
| Nhận ra lối đỡ mỗi 1,2 s (mới) | — | .7 / .9 / 1 |

Tỉ lệ giảm vì máy nay làm được trọn việc: trước đây định đỡ chiêu mà đang dở đòn thì bỏ, nay cắt phần thu rồi đỡ; trước đây địch loạng choạng thì máy lại lướt lùi ra.

## 4. Phá lối «lùi đỡ»
Máy đếm đòn của mình bị đỡ và số lần vung tay thì đối thủ giơ đỡ; trúng thật thì bớt đếm. Đủ ngưỡng, nhận ra, thì: chiêu vàng (không đỡ được) tung ngay; chiêu xanh để dành lúc đối thủ hở hoặc Thế sắp cạn; đánh thường vẫn dồn để Thế không hồi; đỡ hoặc né mọi chiêu xanh thấy kịp; đối thủ loạng choạng là xông vào. Không đụng máu, lực.

Đo lại bản cũ trong Node (chạy nguyên file cũ bằng DOM giả) cho thấy chỗ mạnh là **lùi đỡ + chiêu**. Lùi đỡ thuần đã yếu sẵn ở bản cũ (7 / 1 / 0 %); số 94–97 % ở `122` là của bản cũ hơn nữa.

## 5. Bảng đo (`node tools/test/tran3d.js --tran 200 --vk …`, 1–1 cùng chỉ số; % bên trái thắng · giây)
Người mẫu mang chiêu khí, lốc, liên; máy gieo ba chiêu võ. Cột cũ: 100 trận mỗi ô, bản trước khi tách.

| Lối – máy thường / khó / rất khó | Tay không cũ → mới | Kiếm cũ → mới | Gậy cũ → mới |
|---|---|---|---|
| Chỉ đánh | 0/0/0 → 0/0/0 | 0/0/0 → 1/0/0 | 0/0/0 → 0/0/0 |
| Lùi đỡ | 7/1/0 → 3/0/0 | 2/0/0 → 4/3/0 | 1/0/0 → 11/6/2 |
| **Lùi đỡ + chiêu** | 94/84/67 → **45/35/19** | 86/69/56 → **64/61/46** | 82/65/52 → **67/55/44** |
| Đỡ né + chiêu | 54/34/20 → 56/34/15 | 53/36/22 → 71/54/37 | 59/21/7 → 53/52/19 |

| Máy – máy | Tay không | Kiếm | Gậy |
|---|---|---|---|
| thường – thường | 50 · 50 s | 53 · 45 s | 50 · 51 s |
| khó – thường | 60 · 50 s | 65 · 48 s | 56 · 54 s |
| khó – khó | 47 · 52 s | 57 · 49 s | 56 · 57 s |
| rất khó – thường | 70 · 51 s | 71 · 47 s | 67 · 55 s |
| rất khó – khó | 63 · 55 s | 64 · 51 s | 63 · 58 s |
| rất khó – rất khó | 52 · 60 s | 47 · 56 s | 51 · 63 s |

- Nhiều người (mức thường, 60 trận): 1 chọi 2 và 1 chọi 3 thua 100 % (18 s, 14 s); 3 – 3 dài 39 s; 6 – 6 (khó) 36 s. Không trận nào treo.
- Tốc độ Node: 1–1 khoảng 4 ms một trận, 3–3 khoảng 13 ms, 6–6 khoảng 24 ms.
- **Còn hở:** phá lối đỡ dựa nhiều vào chiêu vàng. Lùi đỡ + chiêu (tay không) đấu máy thường / rất khó: máy có «bổ» 28 / 5 %; máy mang lướt, xoay, khí 80 / 54 %; máy mang đúng bộ khí, lốc, liên 75 / 40 %. Gồng (cách phá đỡ cho mọi người) đang tắt ở `CF.gong.bat`. Nên cho NPC luôn có một chiêu vàng khi dựng bộ chiêu ở Đ3, hoặc bật lại gồng (cần người dùng quyết).

## 6. Test case (`node tools/test/ca.js tran3d`, khoảng 45 s)
| Làm gì | Mong đợi | Kiểm |
|---|---|---|
| Cùng hạt chạy hai lần (1–1, 3–3, ba phe, người bấm – 2 máy) | Giống hệt từng số | ✅ |
| Nhịp khung 30, 60, 144, thất thường có quãng dừng | Cùng kết quả | ✅ |
| Lưu ra chuỗi, nạp lại ở 12 chỗ mỗi trận | Chạy tiếp y hệt | ✅ |
| Quét mã luật và máy; chạy khi `Math.random` ném lỗi | Không gọi | ✅ |
| Cùng mức, 500 trận mỗi mức | Bên đứng trước thắng 43–57 % | ✅ 49,6 / 48,6 / 47,8 |
| Hai người khác nhau đổi chỗ; bốn phe như nhau | Không ai lợi vì thứ tự | ✅ |
| 100 trận nhiều người (tới 12) | Không treo, không NaN, không ra khỏi sân | ✅ |
| Một chọi ba cùng mức thường | Thua ≥ 80 % (K9) | ✅ 25/25 |
| Mức máy, lối lùi đỡ | Khó > thường, rất khó > thường; lùi đỡ dưới ngưỡng | ✅ (ngưỡng đo tay không) |
| Trang trận bằng DOM giả: vòng lặp, bấm phím, nạp giữa trận, đổi mức / binh khí / số địch | Không lỗi; ba nhịp khung cùng kết quả | ✅ |
| Trang trận trong trình duyệt thật | Vẽ đúng, tay cảm như cũ | ⬜ |

## 7. Cần nhìn bằng mắt (`tran_vo_hiep.html?dau&n=1`)
- Người đi, lướt, chuyển động tác có mượt không (nay nội suy); đứng hình lúc trúng đòn còn đã không.
- Chữ nổi, tia lửa, kình khí, vòng dưới đất đúng người, đúng lúc.
- Địch nhanh hơn trước (4,4 m/s, chiêu ra sớm hơn), địch khựng ngắn hơn khi trúng chiêu: cảm giác có gắt quá không.
- Lùi đỡ khi con trỏ chỉ chỗ khác: người phải tự quay về phía đòn.
- `n=3` nay **khó hơn hẳn** vì mỗi địch đủ máu, đủ lực. «Tự tay đấu» 3 tráng đinh ở `thon.html` cũng vậy: phía gọi cần gửi `giap` thấp hơn hoặc ít người hơn.

## 8. Chưa làm, để lại
- Chưa mở trình duyệt, chưa thử cảm ứng.
- Gạt và gồng giữ mã nhưng vẫn tắt. Bật thử cả hai trong Node (60 trận, máy khó, tay không): không lỗi, lùi đỡ + chiêu còn 23 % (tắt: 35 %), đỡ né + chiêu 18 % (tắt: 34 %).
- Chiêu không ghi `ra` riêng (công pháp; lướt, xoay, bổ của kiếm, gậy) lấy giờ ra theo **ô** Q / E / R (0,5 / 0,6 / 0,75 s), y như bản cũ. Đ3 nên ghi giờ theo chiêu.
- Lúc đứng hình cả trận cùng dừng, kể cả người ở xa; đông người thì Đ4 xét lại.
- `tools/thu/bot_dau_tay.js` (dán console) vẫn chạy được với trang mới.
