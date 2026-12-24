# Test case: Thần công đột phá bằng món lõi, thử thách riêng, Mảnh Thần Công (4.4f)

Code: `demo/he/than_cong.js`, `binh_canh_cp.js`, `tim_ngo.js`, `vat_quy.js` · Thử thách: `the_gioi/du_lieu/thu_thach_than_cong.json` · Đặc tả: `the_gioi/188-phan-bo-vat-dac-biet.md` §4. Viết 2026-12-24; mọi số tạm, lấy `TCO.CF` làm chuẩn.

## Cách chạy

| Kiểu | Địa chỉ / lệnh |
|---|---|
| Chơi tay | preview `demo`, `index.html?dd=1`, ngăn Kĩ năng (K) |
| Cảnh dựng sẵn | `demo/thu.html`, nhóm «Thần công (4.4f)»: `tc_loi`, `tc_cuoi` |
| Tắt để so | `?tco=0` (thần công theo luật bình cảnh chung) |
| Tự động | `node tools/test/ca.js dot44f '?dd=1' 0`; `node tools/test/ca.js canh_thu '?dd=1' 0` |

Cột **Đã kiểm**: ✅ đã chạy tự động 2026-12-24 (ca `dot44f` hoặc `canh_thu`, làng 0) · ◐ kiểm một phần · ⬜ chưa kiểm. **Người dùng chưa bấm thử cảnh nào.**

## A. Món lõi

| # | Làm | Mong đợi | Đã kiểm |
|---|---|---|---|
| A1 | Xem 16 thần công ở ba mốc | Đều cần món lõi dải 3 tím, 4 vàng, 5 đỏ | ✅ |
| A2 | Xem hệ của món | Đúng hệ môn; môn binh khí dùng vô hệ; môn lai thêm hệ phụ | ✅ |
| A3 | Đủ hai đường khác, thiếu món lõi | Đứng yên ở tầng cũ | ✅ |
| A4 | Dùng món lam, món sai hệ | Không được | ✅ |
| A5 | Dùng món tím đúng hệ ở tầng 4 | Lên tầng, mất đúng một món | ✅ |
| A6 | Chưa tới mốc; đổi món ngộ ở kho thế lực cho mốc này | Không được | ✅ |
| A7 | Viên mãn phẩm cực; phẩm thượng trở xuống | Cực cần món dải 4 từ tím; thượng trở xuống như cũ | ✅ |
| A8 | Cảnh `tc_loi`: bấm nút trên ngăn Kĩ năng | Chữ dễ hiểu, lên tầng 4 | ✅ Claude đã bấm trên trình duyệt |

## B. Tầng cuối

| # | Làm | Mong đợi | Đã kiểm |
|---|---|---|---|
| B1 | Dùng Mảnh ở tầng cuối | Tính là đã có món lõi; mốc giữa không dùng được Mảnh | ✅ |
| B2 | Luyện sai nơi; thắng trận thường khi cần trận sinh tử | Không tính | ✅ |
| B3 | Làm đủ các phần thử thách | Qua tầng cuối | ✅ |
| B4 | 16 môn làm đủ phần | Môn nào cũng xong được, có chữ mô tả | ✅ |
| B5 | Cảnh `tc_cuoi`: đọc thử thách, dùng Mảnh | Vẫn ở tầng 11; dòng món lõi ghi đã dùng | ✅ Claude đã bấm trên trình duyệt |

## C. NPC, cơ duyên

| # | Làm | Mong đợi | Đã kiểm |
|---|---|---|---|
| C1 | NPC kẹt mốc thấy món lõi đúng hệ | Có giá, giữ hơn bán; chưa tới mốc thì để dành | ✅ |
| C2 | NPC có món | Tự dùng, qua mốc | ✅ |
| C3 | NPC kẹt thử thách, đứng ở nơi không hợp | Cân nhắc đi tới nơi luyện hợp | ✅ (phần đi săn: ⬜) |
| C4 | Cơ duyên lớn ra Mảnh; lưu rồi nạp | Còn nguyên | ✅ gọi hàm |
| C5 | Người chơi xong cơ duyên lớn | Được một món quý | ✅ |

## D. Chung

| # | Làm | Mong đợi | Đã kiểm |
|---|---|---|---|
| D1 | 12 tháng; chạy lại từ cùng một chỗ | Không lỗi, ra y hệt | ✅ |
| D2 | `?tco=0` | Theo luật chung | ✅ |

## Lỗi đã biết

## Chưa làm
- Ở bản thử chưa có NPC nào có thần công hay công pháp phẩm cực, nên chưa đo được phần NPC trong ván thật.
