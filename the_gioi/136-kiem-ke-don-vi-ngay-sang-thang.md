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

## Còn nhịp "ngày" (số học vẫn đúng vì chạy 30 vòng ngầm/tháng)
Các hook hằng ngày trong `ngayQua`: an_y, chu_y (phai chú ý 0,9/ngày), mi_dao, danh_vong, dot_pha, sinh_hoat (chán việc 5 ngày, đói 2 ngày), thong_mach, thuong, truy_sat (`due: S.ngay+30`), tim_den (`cachNpc 4`, `guideCach 6` ngày), hen, the_luc_cv. Chuyển các nhóm này = bỏ vòng 30 lần ngầm (B0.1) và viết lại từng bộ đếm sang tháng; cần đo cân bằng lại từng nhóm → làm từng nhóm theo thứ tự: tim_den + truy_sat (có `S.ngay` nhiều nhất) → chu_y/an_y → sinh_hoat/thuong → mi_dao/danh_vong/dot_pha.
