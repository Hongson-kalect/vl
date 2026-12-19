# 139 — Rà soát: chỗ nào bot đang bị luật áp, chỗ nào tự cân nhắc (2026-12-19)

**Nguyên tắc chốt (người dùng 2026-12-19):** luôn ưu tiên cơ chế để bot TỰ CÂN NHẮC (lợi/hại cùng đơn vị, theo tính cách + hoàn cảnh, chọn điểm cao nhất, nhiễu nhỏ tất định như `hau_qua.js`) thay vì luật. Luật chỉ để test hoặc khi (a) kết quả quá rõ ràng, (b) khó cân nhắc, (c) hiệu năng bị ảnh hưởng lớn. Chấp nhận tốn tài nguyên hơn; mục tiêu là hợp lý, chiều sâu, tự do của bot.
Phân biệt: **quyết định của bot** (nên cân nhắc) ≠ **kết quả của thế giới** (bắt được trộm không, thương nặng không, tin sai lệch: xác suất là hợp lý, giữ).
Phạm vi rà: grep các module quyết định (`RNG.bam`/`rr`/ngưỡng `CF`) ở nha_den, nha_h2, nguoi_quen, nho_toi, tim_den, hen, xa_hoi, truy_sat, hau_qua, nho, yeu_doi, chon, tin_lan, cong_chan, bi_canh, tranh_doat, doan, nhu_cau, tu_tim. Chưa đọc kĩ toàn bộ ~120 file `he/`: mục "chưa rà" cuối file.

## A. Đã cân nhắc thật (giữ, dùng làm mẫu)
- `DEN.can / muon / chapNhan` (nha_den): chủ và khách tính lợi (ân, phí, phần hầu) − hại (cơm, rủi ro trộm) theo tag.
- `NHO.dat` (nho.js): chủ chọn tự làm / nhờ / thuê / treo bảng theo điểm.
- `hau_qua.js`: chọn phản ứng theo điểm + nhiễu 0,12 tất định.
- `CHON` + `yeu_doi.js`: hành động theo công thức tag (áp lực), người yêu tự hình thành.
- Thuê hầu / mở nhà trọ / xây phòng (`nha_h2`): so lợi nhuận kì vọng với giá.

## B. NÊN ĐỔI sang cân nhắc (xếp theo ưu tiên)
| # | Chỗ | Hiện là | Đổi thành |
|---|---|---|---|
| 1 | `nguoi_quen.js` 6 loại (xin ở nhờ, xin hầu, vay, đáp ơn, mời cơm, mời ở nhờ) | cổng cứng (hảo cảm ≥ x, bạc < k·lương) + trọng số hằng `w·hc·(1+tag)` + trần/cooldown | Điểm lợi−hại từng bên: người xin so phương án (thuê trọ, tự kiếm việc, vay người khác, đi tiếp) theo thiếu hụt thật; chủ nhà tính cơm/rủi ro/ơn/an toàn nhà. Số vay = phần thiếu thật, người cho vay đánh giá khả năng trả + tin cậy. |
| 2 | Khách ở nhờ thò tay (8 %/tháng), quỵt nợ (luật trả/gia hạn/quỵt) | xúc xắc + luật thang | Lợi (số lấy được/nợ) − hại (bị lộ, mất chỗ ở, tiếng xấu, hận) theo tham/liều/chính trực; trả nợ theo sức + giá phải trả. |
| 3 | `nha_den`: `pXin` 0,5, `pTrom` 0,1, ngưỡng `aMoi 50`, `hMax 30` | tung xu + ngưỡng cứng | Xin khi lợi > hại (bỏ pXin); trộm theo điểm; ngưỡng thành một phần điểm. |
| 4 | `xa_hoi.js` (trộm, âm mưu ám sát, hãm hại, chế giễu, thách đấu) | ngưỡng thù h ≥ 25/36/40/68 + tag ≥ tagXau + xúc xắc | Điểm: lợi (của, hả giận, địa vị) − hại (bị bắt: coQuan, phạt, tiếng, trả thù) theo tính cách. Giữ xác suất cho kết quả (lấy được, bị phát hiện, ra tay thành). |
| 5 | `truy_sat.js` chọn loại truy sát (sát thủ/độc/vu oan/đo xét/bảo kê/uy hiếp) | `tr(tag) ≥ N` + `rr < xs` | Điểm theo mục tiêu, tài lực, rủi ro bị lần ra. |
| 6 | `tim_den.js` `TIM.trongSo` + `nho_toi` `NTD.them` | trọng số hằng W.*, ngưỡng A.* | Mỗi NPC có nhu cầu thật (túng, bị ức hiếp, cần đồ) → điểm; tận dụng `NHO.dat`. Giữ phần chọn tần suất hiển thị. |
| 7 | `cong_chan.js` lính gác nhận hối lộ / bỏ qua (`xsHoiLo`, `xsLan`) | xác suất công thức | Gác tính lợi (bạc) − hại (bị phạt, tiếng) theo tham/chính trực. Thấp, làm sau. |

## C. GIỮ nguyên (có lý do)
- **Kết quả thế giới, không phải quyết định:** bắt được trộm (`rr('bat')`), phát hiện/nghi (`trp`,`trn`), thắng thua giao đấu (`danh`), thương tích bí cảnh/tranh đoạt (`pThuongNpc`, `CF.thuong`), tin sai lệch/trễ (`tin_lan` `saiHoa`), hoà giải thành (`mc`), thành bại nhờ che giấu/bảo kê (`truy_sat` phản ứng người chơi `tr/bq/hg`).
- **Hiệu năng:** `tin_lan` lan tin theo xác suất gộp kỳ `1−(1−q)^K` cho mọi NPC mỗi tháng; `mo_phong`/`nhu_cau` tick hằng ngày cho cả làng; cắt trần hàng đợi `HEN`.
- **Cơ học/giới hạn cấu trúc:** sức chứa (tối đa 2 khách, ô hầu, số phòng), hạn ở nhờ/nợ, cooldown giữa các lần xin (chống spam giao diện), `RNG.bam` tất định (kiểm lặp được).
- **Dữ liệu thiết kế đã chốt** (G0–G9: công thức tu luyện, đột phá, hấp thụ…): không áp quy tắc này lại, theo bảng số của thiết kế.

## D. Chi phí tính toán (ước, chưa đo riêng)
Cân nhắc nhân thêm một hàm điểm mỗi (người × phương án), cùng bậc với luật. Nguy cơ thật chỉ là bùng nổ cặp O(N²) nếu không lọc. Cách giữ nhẹ: chỉ xét ứng viên cùng nút/có giờ trùng (`SC.capNut`), cắt sớm khi điểm đầu đã âm, cache điểm trong tháng, nhiễu tất định thay `Math.random`. Mỗi bước đổi sẽ đo `DOL` (giây/làng) trước–sau.

## E. Cách đổi (đề xuất, một hàm lõi dùng chung)
`CN.diem(npc, phuongAn, boiCanh)` = Σ lợi·(trọng tag) − Σ hại·(trọng tag) + nhiễu nhỏ tất định; mỗi loại hành động chỉ khai báo danh sách lợi/hại (đơn vị bạc quy đổi như `DEN.can`). Bước 1: viết lõi + chuyển nhóm B#1–2; kiểm `DOL` + đếm tần suất 60 tháng; sau đó B#3 → #4 → #5 → #6 → #7.

## F. Chưa rà
Các file không nằm trong danh sách phạm vi ở đầu mục (vd. `sinh_hoat`, `di_san`, `che_tac`, `vuon`, `luong_thuc`, `ky_nang`, `chi_huong`, `dan`…): cần rà sau, cùng tiêu chí A/B/C.
