# 136 — Kiểm kê đơn vị "ngày" → tháng (2026-12-18)

Nguyên tắc (the_gioi/91): mọi tốc độ, hạn, hồi chiêu, phai theo **THÁNG**. `S.ngay` chỉ còn là đồng hồ nội bộ (1 tháng = 30 ngày, `TH.CF.ngayThang`), không dùng làm đơn vị thiết kế.

## Đã chuyển (số tính theo tháng, tạm)
| Chỗ | Trước | Nay |
|---|---|---|
| `quan_he.js` thù phai `thuPhai` | 0,6/ngày (= 18/tháng, thù 100 hết sau ~5 tháng) | **2/tháng** (~4 năm; hoà giải / sàn mới đổi nhanh) |
| sàn thù `sanPhai` | 0,03/ngày | 0,5/tháng |
| hảo cảm phai `phai` / `phaiSau` | 1%/ngày sau 10 ngày không gặp | 3%/tháng sau 1 tháng không gặp |
| số lần gặp `pGap` | 0,9 lần/ngày | `gapThang` 27 lần/tháng |
| dọn sổ `donNgay`/`donChet` | 360 / 60 ngày | `donThang` 12 / `donChetThang` 2 |
| hảo cảm, ân/oán với người chơi | phai mỗi ngày | phai 1 lần/tháng (`S.qh_hcT`) |
| `tang_qh.js` ân/oán `phai` | 0,05/ngày | 1,5/tháng |
| `thu_thap.js` áp lực vùng | ×0,97/ngày | ×0,4/tháng; mỏ hồi 0,3%/ngày → 9%/tháng |
| `tin_lan.js` nguội / hết / nhớ | 0,97/ngày, 45 ngày, 150 ngày | 0,4/tháng, 1,5 tháng, 5 tháng |

Đo Đại Dực 60 tháng: 0 lỗi, lưu/nạp + tất định đạt, bot 7 nước 0 lỗi. Số mối thù ≥70 còn ~190 (không còn tan nhanh), phá nhà/tìm nhà vẫn chạy.

## Đã là tháng từ trước (không cần sửa)
`SU.MO(n)` (giam, nho, nho_toi, the_luc_them…), `nhiem_vu` (hạn B0.7), `demo.js` cooldown sự kiện (làm tròn lên tháng), `bi_canh` (pha theo tháng), `cong_chan`, `tin_npc` (`TH.idx`), dữ liệu JSON `cooldown_ngay` (làm tròn tháng ở demo.js:335), `moi_ngay` (kích hoạt 1 lần/tháng, `heSkThang`).

## Bước tháng một lần (2026-12-18, thay vòng 30 lần ngầm)
`TH.thangQua` không còn gọi `ngayQua(1)` 30 lần. Nó đặt `TH._buoc = n` (số ngày tới ranh tháng) rồi gọi `ngayQua(n)` MỘT lần; `demo.js` cộng `S.ngay += n` một lần, hồi phục ×n, `npcSim` một lần; các hook bọc `ngayQua` (an_y, chu_y, danh_vong, hen, mi_dao, sinh_hoat, tim_den, truy_sat) có nhánh `n === TH._buoc` chạy đúng một lần. Rồi `thangMoi` (NPC tháng) như cũ. Đi ngày lẻ do sự kiện (`ngayQua(k)`) vẫn chạy từng ngày.
- `TH.K()` = số ngày gộp (30 khi sang tháng, 1 khi lẻ). Số học: mi_dao (đạo tâm hồi K vòng), sinh_hoat (khí vận, chú ý, thèm ×K), chu_y (phai chú ý K vòng, nghi che ×K, phát lực ×K), tin_lan (lan ×K, độ nóng giữa kỳ).
- `TH.xs(p)` = 1−(1−p)^heGap, `CF.heGap` = 4 (tạm): xác suất NPC tìm tới / ra tay (AY, TIM, TS săn) là MỘT lượt mỗi tháng thay vì kiểm mỗi ngày. Đo 36 tháng: bản cũ ≈ 12 lần AY, heGap 6 → 28, 2,5 → 5 (nhiễu theo hạt thế giới lớn) → chọn 4.
- Khác trước: nếu có người tìm tới giữa tháng thì không còn dừng giữa chừng; sự kiện hiện ra ở CUỐI bước tháng (người chơi xử lý rồi mới sang tháng sau).
- Cách đo: `toc(n)` trong harness (ms mỗi lần `TH.thangQua(true)`): Đại Dực 36 tháng, trước 340 ms/tháng (trung vị 343), sau 325–336 ms/tháng. Vòng ngày chỉ chiếm ~5 % — chi phí chính nằm ở NPC tháng (`NHQ.timHoc`, `DP.TKn/ghep`, `NKH.nhuCau`, `QH.ngay`): muốn nhanh hơn phải tối ưu các hàm đó, không phải vòng ngày.
