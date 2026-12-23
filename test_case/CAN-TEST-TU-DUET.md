# Cần test: việc làm trên Claude Duet (không chạy được game)

Phiên Claude trên Duet không mở được trình duyệt, không chạy bot / `DOL` / đo nhiều năm. Mỗi mục dưới đây đã code hoặc sửa tài liệu nhưng **chưa chạy trong game**. Claude Code trên PC làm theo bảng, xong thì đánh dấu ✅ / ghi kết quả vào đây và vào test case của cụm.

**Mức test** (theo độ chắc của người viết):
- **Cao** → kiểm nhanh: mở game, không lỗi JS, bấm đúng chỗ một lần.
- **Vừa** → chạy đo / bot liên quan.
- **Thấp** → đo đầy đủ (`DOL`, bot, đo nhiều năm bật / tắt) + bấm thử giao diện.

Cách tắt để so: thêm `?bt1=0` vào URL, hoặc `sessionStorage.bt10 = 1` cho các iframe đo (giống `gc0` của K1/K2).

---

## 2026-12-21 — K3: bí tịch một lần, thầy dạy trực tiếp (`the_gioi/150` §3.5, §5)

Nhánh: `duet/k3-bi-tich`. Code: `demo/he/bi_tich.js` (mới, nạp sau `nv_canh.js`), móc nhỏ trong `demo/he/npc_hq.js` (4 chỗ: `NHQ.traTL`, `NHQ.coTra`, `NHQ.tra`, `NHQ.khoaThem`), `demo/he/truyen_thu.js` (thầy chủ động truyền), `demo/he/tim_den.js` (NPC chỉ điểm ghi thầy).

Đã kiểm ở Duet: `node --check` các file; một bài giả lập nhỏ ngoài repo (nạp `data_he.js` + `ky_nang.js` + `bi_tich.js` với hàm giả) đạt cả 16 ý: giá mới, sách trưởng thôn giữ giá cũ, mua sách lĩnh hội trước 30 %, thầy dạy 30 % / tháng sau thêm 30 % / đầy thì học xong, NPC trả điểm cống hiến / bạc vào ngân khố / không đủ thì không học, NPC thầy dạy tiếp hằng tháng, thầy đi nơi khác thì thôi. **Chưa kiểm với hàm thật** của `hap_thu.js`, `KTE`, `TLV`, `GC`, `NHO`.

| # | Làm gì | Mong đợi | Mức | Đã test |
|---|---|---|---|---|
| 1 | Mở `demo`, vào ván, `?bot=7&kieu=khon&ngay=60` | 0 lỗi JS (`window.BOT_KQ.loi`) | Cao | ✅ PC 2026-12-23: bot 3 ván × 24 tháng (hạt 7, 21 bản thử; 33 bản đầy đủ), 0 lỗi JS |
| 2 | Công Pháp Các / võ quán: xem giá bí tịch | Hạ dải 1 = 300, trung dải 1 = 600, thượng dải 2 = 3.240 (gấp 6–12 lần cũ) | Cao | ✅ PC 2026-12-23 giao diện võ quán Dực Kinh: 55 cuốn 300, 5 cuốn 600; thượng dải 2 = 3.240 kiểm bằng ca tự động |
| 3 | Nhà trưởng thôn: «Xin bí kíp nhập môn» | Vẫn nửa giá cũ (25 bạc), mua được với 60 bạc khởi đầu; bước dẫn đầu game (`the_gioi/112`) không gãy | Cao | ✅ PC 2026-12-23: bấm nút, 25 bạc, còn 35/60; sửa khung nhật ký che mất nhà trưởng thôn |
| 4 | Mua một bí tịch rồi xem mục «Hấp thụ / lĩnh hội» | Nhật ký «Đọc bí tịch …: lĩnh hội x/y; sách dùng một lần, đã mất»; thanh bắt đầu ở 30 %; tĩnh toạ tiếp thì đầy và học xong, vận được trong trận | Vừa | ✅ PC 2026-12-23: 14/46 (30 %), tĩnh toạ 3 giờ ở nhà thì học xong và tự vận; bảng Kĩ năng nay có mục «Đang lĩnh hội» |
| 5 | Xin thầy truyền (hộp thoại NPC, «chỉ giáo») | Lần đầu: thanh 30 %, có ghi thầy; xin lại cùng tháng: «Tháng này ta giảng rồi»; tháng sau: +30 %; đủ thì học xong. Các phần thưởng cũ khi được truyền (chỉnh thế, `DP.biet`) vẫn có ở lần đầu | Vừa | ✅ PC 2026-12-23 bấm nút: lần đầu 30 %, xin lại cùng tháng bị từ chối (tháng sau chưa thử) |
| 6 | `BT1.dem` sau 12 tháng mô phỏng | Có `npc_sach_diem`, `npc_sach_pb`, `npc_thay`, `npc_thay_tiep`; số `npc_thieu` không áp đảo | Vừa | ⬜ |
| 7 | `DOL.chay([12,31,40,5],{thang:12})` | Tất định, nạp lưu đạt (trường mới: `p.hoc.thay`, `p.hoc.tT`, `S.kn_hoc[id].thay/.tT`) | Vừa | ⬜ |
| 8 | Đo nấc TB 5 năm và 20 năm, bật / tắt `bt1` (cùng cách đo K1/K2) | Đích `150` §4: chậm **tối đa 25 %** so với tắt cả kinh tế. K1+K2 đã chậm 25 % ở 20 năm, nên K3 **rất dễ vượt trần**. Vượt thì hạ `BT1.CF.hsGia` (giá) hoặc tăng `BT1.CF.phanSach` / `phanThay`, ghi số chọn vào `150` | **Thấp** | ⬜ |
| 9 | Tiền gửi tiền trang NPC năm 5 / 10 / 15 / 20 | Ghi lại; tiền mua sách phổ biến bị huỷ, sách bản môn trả bạc vào ngân khố, có thể giúp tiêu chí K2 «đi ngang sau năm 10» | **Thấp** | ⬜ |
| 10 | Hiệu năng: thời gian một năm mô phỏng bật / tắt `bt1` | Không chậm rõ (khoá nhớ `NHQ.timHoc` thêm điểm cống hiến và bậc bạc nên tìm học lại thường hơn) | Vừa | ⬜ |

Lỗi / điểm ngờ biết trước:
- Người chơi đang lĩnh hội món của thầy A mà thầy A không còn biết món đó (đổi bộ) thì xin lại sẽ rơi về lời cũ «Ta đã truyền rồi».
- Chỉ điểm phía người chơi (`tim_den.js`, «truyền phần đầu 30 %») vẫn đi đường cũ `S.kn[id] = {tang: 0, td: 30}`, khác thanh `S.kn_hoc`. Chưa gộp.
- Sách từ bí cảnh / cơ duyên chưa cho sẵn 30 %.

## 2026-12-21 — tài liệu `146` theo `151` (không có code)

| # | Làm gì | Mong đợi | Mức | Đã test |
|---|---|---|---|---|
| 1 | Đọc `146` §6.5, §8, §11 | Thêm phụ thuộc phải cống nạp (chốt trong `151` §5), tách W4a / W4b, W3 / W5 ghi thêm nội dung theo `151` §2 | Cao (chỉ đọc lại) | ⬜ |

## 2026-12-21 — phản biện `151` (§8–§10) và lộ trình `146` §11 (không có code)

| # | Làm gì | Mong đợi | Mức | Đã test |
|---|---|---|---|---|
| 1 | Đọc `151` §8–§10, `146` §11, `150` §5, `CLAUDE.md` (dòng về file này) | Giữ 30 % đã ghi; K3b, khe nối W3, đợt 0 của W4b, tiêu chí cống nạp W5 có trong §11; 2 câu chờ chốt ở `151` §10 | Cao (chỉ đọc lại) | ⬜ |
| 2 | Kiểm lại số «99/178 hành động nội cảnh chưa chạy» (lấy từ `151` §4, chưa đo lại ở Duet) | Số khớp `data_noi_canh.js` hiện tại | Vừa | ✅ PC 2026-12-23: 178 hành động, 79 đã nối, 99 chưa |

## 2026-12-21 — đổi khuôn nội cảnh: `co_quan` → `xuong`, `linh_danh_thue` → `tieu_cuc` (`151` §10 câu 1)

Code: `tools/he/x05_noi_canh_the_luc.js` dòng 118, chạy lại script (0 lỗi kiểm) → `demo/data_noi_canh.js`, `the_gioi/du_lieu/the_luc_noi_canh.json`, `the_gioi/89`. Đếm theo khuôn sau đổi: quan_phu 8 (trước 12), xuong 15 (trước 11), bang_phai 24 (trước 25), tieu_cuc 4 (trước 3). Đã kiểm ở Duet: chạy lại script khi chưa sửa thì ra file giống hệt (dữ liệu nguồn không lệch); chỉ `ui/noi_canh.js` và `xem/xbd.js` đọc khuôn, phần tiền tệ / tranh chức đọc `linh_vuc` nên không đổi.

| # | Làm gì | Mong đợi | Mức | Đã test |
|---|---|---|---|---|
| 1 | Vào trụ sở Thiên Cơ Khôi Lỗi Các (C1-02) hoặc Thạch Hành Mặc Môn Lũy (C3-11) | Cảnh bên trong là xưởng (phòng chế…), không còn nha môn; không lỗi JS | Cao | ✅ PC 2026-12-23 (hạt `xuong_thien_co`: hiện Xưởng chính, Kho nguyên liệu, Phòng học nghề) |
| 2 | Vào trụ sở Vạn Lực Dung Binh Binh Đoàn (C1-12) | Cảnh tiêu cục; không lỗi JS | Cao | ✅ PC 2026-12-23: cảnh tiêu cục, đổi được các khu, khu khoá báo lý do, 0 lỗi JS |
| 3 | Nạp một bản lưu cũ đang đứng trong nội cảnh của một trong 3 thế lực trên | Không lỗi; nơi cũ không còn thì rơi về cảnh chung | Vừa | ⬜ |

## 2026-12-21 — K3b: người chơi đổi sách bản môn bằng cống hiến, cùng thước NPC (`150` §3.5)

Code: `demo/he/bi_tich.js` (bọc `KN.hang`, `KN.mua`, ngăn `UI.them.cpc.ve`). Đã kiểm ở Duet bằng giả lập nhỏ: không phải thành viên thì không thấy sách kín; thành viên thấy, nút ghi «Đổi N cống hiến» và bật dù 0 bạc; đổi trừ đúng điểm theo `TLV.diem`, lĩnh hội trước 30 %. Chưa kiểm với `KTE.dd` thật (địa điểm có `the_luc` hay không).

| # | Làm gì | Mong đợi | Mức | Đã test |
|---|---|---|---|---|
| 1 | Gia nhập một tông môn, đến tàng kinh / Công Pháp Các của chính môn đó, mở «Xem bí tịch» | Thấy thêm sách bản môn không công khai; nút «Đổi N cống hiến»; không lỗi JS | Vừa | ✅ PC 2026-12-23 (hạt `de_tu_tang_kinh`, bấm nút thật: −72 cống hiến, bạc giữ nguyên, lĩnh hội 68/225) |
| 2 | Đổi một cuốn khi đủ cống hiến; rồi thử khi thiếu cống hiến nhưng đủ bạc | Trừ cống hiến (cùng số NPC phải trả); thiếu thì nút thành «Mua … bạc», bạc vào ngân khố thế lực | Vừa | ◐ PC 2026-12-23: đủ cống hiến ✅ giao diện; thiếu cống hiến trả bạc mới kiểm bằng ca `k3b` |
| 3 | Ở Công Pháp Các của thế lực mình không theo | Như cũ (chỉ sách công khai, giá theo `KTE`) | Cao | ✅ ca `k3b_that` (người ngoài không thấy sách kín, vẫn bị cửa nấc) |
| 4 | Nếu mục 1 không thấy sách thêm | Có thể địa điểm không mang `the_luc` trong `KTE.dd()`: ghi lại id địa điểm để sửa `tlNoi` | — | ✅ đã sửa 2026-12-23, xem dưới |

**Sửa 2026-12-23 (PC):** ở bản thử chỉ 1/12 nơi xem bí tịch ghi `the_luc`, nên đệ tử không đổi được sách nào; ca `k3b` vẫn đạt vì giả cả địa điểm lẫn điều kiện học. Đã sửa trong `bi_tich.js`:
- `BT1.chuNoi`: tàng kinh các / truyền công đường / bát nhã đường… không ghi `the_luc` thì thuộc bên chi phối nút (`SHU.chi`); Công Pháp Các công khai không thuộc môn nào.
- Người trong môn không bị cửa cảnh giới dành cho khách mua (nấc 3 / 5 / 8), như NPC; thù với chính môn đó quá 10 thì vẫn không cho đổi.
- Sách bản môn đứng đầu danh sách (ngăn Bí tịch chỉ vẽ 60 cuốn đầu).
- Ca mới `k3b_that` chạy trên địa điểm thật.

Còn biết trước: sách bản môn thấp nhất ở nấc 3 (24 thế lực), 5 (34), 8 (28), 9 (12), nên đệ tử nấc thấp của Hạo Nhạc, Thiền Sơn… vào tàng kinh các chỉ học được sách phổ biến. Môn không có nơi giữ sách riêng thì người chơi chưa có chỗ đổi, còn NPC đổi ở đâu cũng được.

## 2026-12-21 — đặc tả W3 `the_gioi/152` (bản nháp, không có code)

| # | Làm gì | Mong đợi | Mức | Đã test |
|---|---|---|---|---|
| 1 | Đối chiếu bảng hiện trạng `152` §2 với code (`luong_thuc.js` dòng 89, `gop_von.js` cướp / lời, `gia_vat.js` thang giá, `cong_chan.js`) | Mô tả khớp code; sai chỗ nào thì sửa `152` trước khi duyệt | Vừa | ⬜ |
| 2 | Kiểm giả định loại đường: đếm cạnh có hai đầu đều có `ben_tau` | Duet đã đếm: 23 nút có bến, 11 cạnh thuỷ (ghi ở `152` §9 câu 1). Chỉ cần xem lại nếu dữ liệu bản đồ đổi | Cao | ◐ |

## 2026-12-21 — W3a: đường, phí, tắc, quyền qua cạnh (`the_gioi/152` §3.1–3.2, §3.9)

Nhánh `duet/k3-bi-tich`. Code: `demo/he/duong.js` (mới, nạp sau `bi_tich.js`), `demo/he/nhu_cau.js` (thời gian đi của NPC nhân hệ số loại đường). Tắt để so: `?w3=0` hoặc `sessionStorage.w30 = 1`.
Đã kiểm ở Duet: `node --check`; giả lập nhỏ với **dữ liệu bản đồ thật** (`data.js`) và hàm giả cho `SHU`, `STL`, `CN`, `CC`, đạt 18/18 ý: đếm loại đường bộ 211 / thuỷ 33 / đèo 68, tắc đúng mùa và tất định, phí hai đầu hai chủ, thành viên miễn, NPC nộp / quay lại / lẻn, người chơi gặp trạm thì dừng và hiện bảng, nộp thì đi, đường tắc thì không đi, thế lực chọn phí cao khi đông người và bỏ trạm khi vắng. **Chưa chạy với `CN` thật** (điểm thật của `tl_phi_*`, `dg_tra_phi`, `cg_lan`), chưa chạy trình duyệt.

| # | Làm gì | Mong đợi | Mức | Đã test |
|---|---|---|---|---|
| 1 | Bot `?bot=7&kieu=khon&ngay=60` | 0 lỗi JS | Cao | ✅ PC 2026-12-23: bot 3 ván × 24 tháng (hạt 7, 21 bản thử; 33 bản đầy đủ), 0 lỗi JS |
| 2 | `DOL.chay([12,31,40,5],{thang:12})` | Tất định, nạp lưu đạt (trường mới: `S.tgx.tl[k].phi/.lu/.lf`, `S.dgCho`, `S.dgQua`) | Vừa | ⬜ |
| 3 | Người chơi đi một cạnh thuỷ và một cạnh đèo | Thời gian đi ×0,67 / ×1,6 so với cạnh bộ cùng km (nhật ký «Đi …» vẫn ghi giờ theo km: biết trước) | Vừa | ⬜ |
| 4 | Đặt tay `S.tgx.tl[<chủ nút kề>].phi = 2`, rồi đi sang nút đó | Bảng «Trạm thu phí» hiện: nộp (trừ bạc, ngân khố thế lực tăng), lẻn (qua / phạt ×2 / bị đuổi), quay lại; là thành viên thế lực đó thì không hiện | **Thấp** (giao diện chưa ai bấm) | ✅ PC 2026-12-23 (hạt `tram_phi`): nộp, quay lại, lẻn đủ ba kết cục (thoát / phạt gấp đôi / thiếu bạc bị đuổi lui) |
| 5 | Chạy 1 năm, đọc `DG.dem` | Có `npc_tra`, `npc_lui`, `npc_lan…`; có thế lực đổi mức phí (`tl_phi_1`, `tl_phi_2`) nhưng không phải tất cả | Vừa | ⬜ |
| 6 | Tháng 6–8 và 11–1 | Một số cạnh thuỷ / đèo báo tắc; NPC không qua (`npc_tac`), người chơi nhận dòng «đang tắc» | Vừa | ⬜ |

**Tiêu chí đo W3a cho phiên PC** (bật / tắt `w3`, cùng hạt, như cách đo K1/K2):
- **Tốc độ tu và số chết:** nấc TB 5 năm không chậm thêm quá 3 % so với tắt `w3` (W3a chỉ đổi đi lại và phí, không nên đụng tu luyện nhiều). Vượt thì xem NPC kẹt vì bị quay lại ở trạm.
- **Bị chặn:** phần lượt NPC bị quay lại (`npc_lui + npc_lan_lui + npc_tac`) / tổng lượt qua cạnh có phí: dưới 20 %. Cao hơn thì hạ `DG.CF.muc[2]` hoặc `oan`.
- **Tiền:** tổng phí vào ngân khố mỗi năm (cộng `STL.thu` từ `duong.js`) so với thu thuế nút: nhỏ hơn rõ (đề xuất < 15 %); tổng bạc thế giới không đổi hướng so với tắt `w3`.
- **Thế lực thu phí:** số thế lực ở mức thấp / cao sau 3 năm: có người thu, có người miễn (không phải 0 % hay 100 %).
- **Hiệu năng:** thời gian một năm mô phỏng bật / tắt `w3`: chậm thêm dưới 5 %.

## 2026-12-21 — Đặc tả 159 cần một lần đếm trong trình duyệt (chưa có code)

Duet đếm tĩnh được ~80 nơi ở Đại Dực chắc chắn không có hành động, nhưng không tách được 19 hành động viết điều kiện bằng hàm. Trước khi duyệt / làm D0 của `the_gioi/159`, phiên PC chạy trong tab demo (đã vào ván):

```js
(() => { const o = {}; for (const nid in DATA.dia_diem) { const n = DATA.ban_do.nut.find(x => x.id === nid); if (!n || n.quoc_gia !== 'dai_duc') continue;
  for (const d of DATA.dia_diem[nid].dia_diem) { const that = DD_ACT.filter(a => { try { return !String(a.k).startsWith('x_') && a.ok(d); } catch (e) { return false; } }).length;
    const t = String(d.id).replace(/^(dt|vp):.*/, '$1:').replace(/_\d+$/, ''); o[t] = o[t] || [0, 0]; o[t][0]++; if (!that) o[t][1]++; } }
  return window._dd_dem = Object.entries(o).filter(([, v]) => v[1]).sort((a, b) => b[1][1] - a[1][1]); })()
```

| # | Làm gì | Mong đợi | Mức | Đã test |
|---|---|---|---|---|
| 1b | Chạy lại đoạn trên với `?dd=1` (bản thử, `165` §2): ghi số chính xác cho `vp:` và `dt:` | Duet đếm tĩnh 313 nơi, 141 không khớp, 39 chắc chắn trống | Vừa | ◐ PC 2026-12-23 (Node): 361 nơi, 68 trống, `dt:` chiếm 29; chưa tách nơi chỉ thành viên dùng được |
| 1 | Chạy đoạn trên, ghi bảng (loại nơi → tổng, số nơi trống) vào `159` §2 | Có số chính xác cho `vp:` và `dt:`; các loại cổng, nhà dân, trận truyền tống… khớp đếm tĩnh | Vừa | ◐ PC 2026-12-23 (Node): 2.614 nơi, 432 trống (`dt:` 143, nhà dân 73, cổng 63, trận truyền tống 44) |

## 2026-12-21 — Bước 7a: bản đồ nền Đại Dực (`the_gioi/162`)

Code: `demo/dd/dia_hinh_dd.js` (mới, sinh bởi `tools/anh/t257_dia_hinh_dai_duc.py`, nạp trước `dd/dai_duc.js`), `demo/dd/dai_duc.js` (thêm nhãn môi trường + `n.dia_hinh`, `n.song`; tắt `?dh=0`), `demo/he/duong.js` (đường thuỷ theo hệ sông khi có 7a). Đã kiểm ở Duet: `node --check`; nạp `dai_duc.js` trong node với `data.js` thật: 29 nút, 46 cạnh, 20 nút có nhãn thêm, loại đường thuỷ 7 / đèo 14 / bộ 25 (tắt `dh`: 0 / 9 / 37).

| # | Làm gì | Mong đợi | Mức | Đã test |
|---|---|---|---|---|
| 1 | Bot `?dd=1&bot=7&kieu=khon&ngay=60` | 0 lỗi JS | Cao | ✅ PC 2026-12-23: bot 3 ván × 24 tháng (hạt 7, 21 bản thử; 33 bản đầy đủ), 0 lỗi JS |
| 2 | `?dd=1`, mở bản đồ, bấm Dực Kinh, Lạc Nhạn, Hà Bình | Bảng nút hiện môi trường mới (sông / mỏ / hồ…); đường Dực Kinh – Lạc Nhạn là đường thuỷ | Vừa | ✅ PC 2026-12-23: bảng nút trước không hiện địa hình lẫn loại đường, đã thêm hai dòng; Dực Kinh – Lạc Nhạn là đường thuỷ |
| 3 | So sự kiện địa phương bật / tắt `dh` (cùng hạt, 1 năm) | Có thêm sự kiện cần «sông» / «hồ» / «đầm lầy» ở các nút mới có nhãn; không lỗi | Vừa | ⬜ |
| 4 | Không `?dd=1` | Bản đầy đủ như cũ (không đổi loại đường, không nhãn thêm) | Cao | ⬜ |
| 5 | Xem ảnh `the_gioi/ban_do/dia_hinh_dai_duc_7a.png` | Người dùng duyệt hình (việc của người dùng) | — | ⬜ |

## Lời thoại 166: bản giao việc + bộ kiểm (2026-12-21, chưa có code game)
| # | Làm gì | Mong đợi | Mức | Kết quả |
|---|---|---|---|---|
| 1 | `python tools/he/x28_loi_giao_viec.py` | In «10 cụm, 165 khoá»; `git diff the_gioi/loi_thoai` trống (file sinh lại giống hệt) | Thấp | ⬜ |
| 2 | Giao `00` + `C01` cho AI máy nhà, lưu `the_gioi/du_lieu/loi/vi/C01.json`, chạy `node tools/he/x28_kiem_loi.js the_gioi/du_lieu/loi/vi/C01.json` | Bộ kiểm báo đúng chỗ sai (nếu có); sửa xong thì 0 lỗi | Vừa | ⬜ |
| 3 | Đọc lướt 20 câu C03 do AI viết | Xưng hô qua `{toi}`/`{ban}`, không «bạn», không hiện đại | Vừa | ⬜ |

## 2026-12-22 — Kết quả chạy tự động trên Duet (Node, không trình duyệt)

Máy cloud không tải được trình duyệt, nên chạy **game thật trong Node** với DOM giả: `tools/test/moi_truong.js` nạp mọi `<script>` của `demo/index.html` theo thứ tự (cả đoạn nội tuyến `DD.sauTN()`, `DD.sauVung()`), bấm «Bắt đầu» như `DOL`, rồi gọi hàm game. Không vẽ, không bấm giao diện. Chạy: `node tools/test/kiem_duet.js` (32 ca, khoảng 5 phút, 4 ca song song; `--nhanh` bỏ bớt ca tất định; `--du` in mọi ý). Một ca: `node tools/test/ca.js <ca> [tham số]`. Kết quả ghi `tools/test/ket_qua.json`.

**Lỗi tìm ra và đã sửa:** bản đầy đủ (không `?dd=1`) **lưu / nạp giữa chừng lệch** ở cả 4 làng 12, 31, 40, 5 (20–41 NPC khác bạc sau 6–12 tháng). Nguyên nhân: khoá nhớ `NHQ.khoaThem` của K3 (`bi_tich.js`) chia bạc theo log2, nên kết quả nhớ của `NHQ.timHoc` khác kết quả tính lại sau khi nạp. Sửa (bản cuối): `npc_hq.js` nhớ **danh sách ứng viên** đã xếp theo lợi, không phụ thuộc tiền, và mỗi lần gọi `NHQ.timHoc` lấy ứng viên đầu tiên trả nổi (`NHQ.coTra`); bỏ `NHQ.khoaThem`. Cho đúng kết quả như trước (băm trạng thái NPC sau 1 năm giống hệt, cả bật lẫn tắt K3) và nhanh hơn. Sau sửa 17/17 ca đạt.

| Phần | Mục | Kết quả | Mức |
|---|---|---|---|
| Nền | Nạp trang, vào ván, qua 60 ngày + 12 tháng (bản thử và bản đầy đủ) | 0 lỗi JS, 0 `console.error` | ✅ (thay một phần bot; bot bấm giao diện chưa chạy) |
| Nền | `DO.kiemTra(12)` làng 0–3 bản thử, làng 12, 31, 40, 5 bản đầy đủ | Tất định, lưu / nạp, tick đôi, không có hàm trong S: đạt cả 8 (sau sửa) | ✅ |
| 7a | Bản thử: 29 nút, 46 cạnh, 9 nút có `dia_hinh`; Dực Kinh – Lạc Nhạn là đường thuỷ; bản thử có bộ 25 / thuỷ 7 / đèo 14 | Đúng | ✅ (#2 phần bảng nút trên giao diện: ◐) |
| 7a | Không `?dd=1`: không có `dia_hinh`; loại đường bộ 211 / thuỷ 33 / đèo 68 | Đúng | ✅ (#4) |
| K3 | Giá: hạ dải 1 = 300, trung dải 1 = 600, thượng dải 2 = 3.240; nhà trưởng thôn 25 bạc | Đúng | ✅ (#2, #3; bước dẫn đầu game `112` chưa kiểm) |
| K3 | Mua sách: trừ bạc, thanh 14/46 (30 %) | Đúng | ✅ (#4; tĩnh toạ tới đầy chưa kiểm) |
| K3 | Thầy: lần đầu 30 %, xin lại cùng tháng bị từ chối, tháng sau 28/46 | Đúng | ✅ (#5) |
| K3 | `BT1.dem` 12 tháng bản thử: `npc_sach_pb` 550, `npc_sach_diem` 7, `npc_thay` 3, `npc_thay_tiep` 12, `npc_thieu` 9 | Đủ loại, thiếu không áp đảo | ✅ (#6) |
| K3 | Nấc TB NPC 5 năm, làng 12 bản đầy đủ: tắt cả kinh tế 6,40 · chỉ K1+K2 6,02 · K1+K2+K3 5,99 | K3 chậm thêm 0,5 %; cả kinh tế chậm 6,4 % (trần 25 %). Số tuyệt đối thấp hơn lần đo trong trình duyệt (7,37 / 8,24) vì cách đếm khác: chỉ so tương đối | ◐ (#8: chưa đo 20 năm) |
| K3 | Hiệu năng một năm bản đầy đủ (làng 12) | Trước sửa: bật K3 chậm thêm 35–50 % (NPC không trả nổi sách thì tìm học lại liên tục, mỗi lần tính lại cả danh sách). Sau sửa: tắt 9,2 s, bật 10,8 s (thêm khoảng 17 %), kết quả mô phỏng giữ nguyên | ◐ (#10: còn chậm thêm 17 %) |
| K3b | Thành viên thấy thêm sách bản môn; đổi trừ đúng cống hiến; thiếu điểm thì bạc vào ngân khố đúng giá; không là thành viên thì không thấy | Đúng (ca bỏ điều kiện tư chất để thử đường đổi) | ✅ (#2, #3; #1 giao diện ◐) |
| Khuôn | `C1-02` → xưởng, `C1-12` → tiêu cục trong `NOI_CANH` | Đúng (dữ liệu; cảnh trong giao diện chưa xem) | ✅ PC 2026-12-23 (xem cả hai cảnh trên giao diện) |
| W3a | Hệ số thuỷ ×0,67, đèo ×1,6; tắc tất định, chỉ trong mùa | Đúng | ✅ (#3 phần hệ số, #6) |
| W3a | `DG.dem` 1 năm bản thử có `npc_tra`, `npc_lan`, `npc_lan_lui`, `npc_tac`, `tl_phi_*`; phí: miễn 46 / ×1 2 / ×3 5 | Đúng | ✅ (#5) |
| W3a | 5 năm bản đầy đủ: nấc TB bật 5,99 / tắt 5,88; phần bị quay lại 13 %; hiệu năng bật / tắt như nhau | Đạt 3 tiêu chí (không chậm tu, < 20 %, < 5 %) | ✅ (tiêu chí «phí so với thuế» chưa đo) |
| W3a | Bảng «Trạm thu phí» trên giao diện | Chưa (cần giao diện) | ✅ PC 2026-12-23 (#4) |
| Lưu nạp | `ca.js luu3` (`test_case/kiem_tu_dong.md` 1c): 3 ô, chạy tiếp khớp chạy thẳng (cả sau khi mở lại trang), bản lưu hỏng / khác phiên bản / thiếu / ô trống / bộ nhớ đầy đều giữ ván, khu ẩn đúng theo ô | Đạt sau khi sửa 2 lỗi: `GV.chim` ngoài S; tải giữa ván giữ phần DATA thêm sau lúc lưu (khu ẩn mở sau vẫn hiện) | ✅ (nút trên thanh lưu ⬜) |
| Sự kiện | `ca.js su_kien`: 340 sự kiện chạy bằng nút thật của bảng sự kiện, lựa chọn đầu và cuối, 2 bản đồ | Xong cả 340, không kẹt, không thiếu bước, không lỗi; đi qua 999/1031 bước | ✅ (`test_case/chien_dau.md` B; kích hoạt tự nhiên ⬜) |
| Chiến đấu | `ca.js chien`: tất định, luật mỗi trận, thắng giảm theo nấc / độ khó, ngoại vật, thu liễm, yêu thú | Đạt; công pháp tốn Thế 18–27 % ít khi ra chiêu (cần bàn) | ◐ (`test_case/chien_dau.md` A) |
| Tu hành | `ca.js tu_hanh`: 11 mục ⬜ ở `tu_hanh.md` | Đạt cả 14 ý | ✅ (nút trên giao diện: PC 2026-12-23) |
| Tương tác NPC | `ca.js npc_ng`, `cong`, `ts_tl` (2 bản đồ): trò chuyện, nhân mạch, hộ vệ, góp vốn, qua cổng, truy sát, thế lực đòi nợ, tổ đội săn | Đạt; sửa 3 chỗ gắn sai thứ tự nạp và gợi ý hối lộ lệch kết quả; thêm trạng thái đang bị giam (không ai tìm tới); truy sát chỉnh số: tà ác thích khách, âm hiểm bỏ độc, tham cướp | ✅ / ◐ (`tuong_tac_npc.md` F, G, H) |

**Công cụ đo thế giới nhiều năm** (`167` §4 bước 1): `node tools/test/do_the_gioi.js [năm] [search] [làng]`, ngưỡng ở `tools/test/nguong.json` (đa số là **tạm**, người làm game chỉnh). Bản thử 30 năm chạy 98 giây; kết quả ở `tools/test/do/`. Lần đầu (2026-12-22, `?dd=1`, làng 0): 0 lỗi JS; **lệch 3 tiêu chí**: NPC có từ đầu ván chỉ lên 0,47 nấc sau 10 năm (6,42 → 6,89; 8,84 sau 30 năm), thế lực chạm trần ngân khố 40 % thời gian (`179` §8 đòi ≤ 30 %), tiền gửi năm 30 gấp 4,9 lần năm 10 (`150` K2 «đi ngang» chưa đạt). Đáng chú ý: nấc cao nhất cả thế giới chỉ 11–12 trong 30 năm, P90 đứng ở 10.

> **Tạm để (người dùng 2026-12-22):** «về npc tu chậm tạm để đó đã vì còn chưa áp thế lực, hệ tài nguyên mới». Đo lại bằng `do_the_gioi.js` sau khi code `176`, `179`, `155` R1.

**Hạt lưu cho phần giao diện còn ⬜** (2026-12-22, `test_case/kiem_tu_dong.md`): W3a #4 → `?dd=1&hat=tram_phi`; K3 #5 → `hat=thay_than`; K3b #1 → `hat=de_tu_tang_kinh`; khuôn nội cảnh → `hat=xuong_thien_co`, `hat=tieu_cuc_van_luc`; 7a #2 → `hat=duc_kinh`. Code: `demo/nap_hat.js` (chỉ nạp khi có `?hat=`), 1 dòng ở `demo/index.html`, `demo/luu.js` (khoá riêng cho phiên hạt).

## 2026-12-22 — Trạng thái đang bị giam (người dùng chốt «Thêm trạng thái bị giam»)

| # | Làm gì | Mong đợi | Mức | Kết quả |
|---|---|---|---|---|
| 1 | `node tools/test/ca.js cong ?dd=1 0` và `'' 12` | Thua ở cổng quan: giam một tháng, 0 người tìm tới, 0 trận trong lúc giam; ra tù thì có người tìm tới như cũ | cao | ✅ Claude 2026-12-22 (Node) |
| 2 | Chơi tay: đánh cổng quan khi yếu, để bị bắt | Nhật ký chỉ có lúc bị giải đi và lúc mãn hạn, không có «… tìm tới bạn» ở giữa | vừa | ✅ PC 2026-12-23: bị giải đi, mãn hạn, ở giữa không ai tìm tới; đã bị giam thì không cộng thù thêm sau khi thả |
| 3 | Lưu lúc đang giam (tự lưu giữa tháng giam) rồi tải | Không kẹt; `S.giam_den` hết hiệu lực khi tới ngày | thấp | ✅ PC 2026-12-23: tải bản giữa tháng giam rồi sang hai tháng, không kẹt; tự lưu gộp một lần (trước 30 lần mỗi tháng giam) |

## 2026-12-22 — Truy sát: chỉnh số để mỗi tính cách một kiểu (người dùng «chỉnh luôn»)

| # | Làm gì | Mong đợi | Mức | Kết quả |
|---|---|---|---|---|
| 1 | `node tools/test/ca.js ts_tl ?dd=1 0` và `'' 12` | Thù sâu: tà ác → thích khách, âm hiểm → bỏ độc, tham (đang thèm của) → cướp, hiếu thắng → chặn đường | cao | ✅ Claude 2026-12-22 (Node) |
| 2 | Chơi tay vài tháng, gây thù với NPC tham khi đang giàu | Có lúc bị cướp; nhật ký báo trước đúng kiểu | vừa | ⬜ |
| 3 | Xem `CN.giai(p, ['ts_sat_thu','ts_doc','ts_cuop'], ctx)` có `ctx.hd` không làm lệch hành động khác | Các hành động không khai báo `giamTag` vẫn như cũ (bộ kiểm tất định đạt) | thấp | ✅ (kiem_duet) |
