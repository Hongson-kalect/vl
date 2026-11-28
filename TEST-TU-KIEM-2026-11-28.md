# Tự kiểm và chơi thử — các hệ mới 2026-11-28

Bật demo: `python -m http.server 8810 --directory demo` → http://127.0.0.1:8810 → **Ctrl+F5** (tải bản mới) → bắt đầu ván. Ván cũ lưu trước hôm nay vẫn tải được, nhưng nên chơi **ván mới** cho sạch.
Mẹo thử nhanh: F12 → Console, gõ lệnh (ví dụ `S.bac = 5000; render()`).

## A. Túi, nhẫn, thú cưỡi (G10.2)
| # | Làm | Mong đợi |
|---|---|---|
| A1 | Mở **Túi** (nút dưới phải) | Dòng "Túi x/10 ô"; ô Vũ khí / Thú cưỡi / Nhẫn trữ vật đều "trống" |
| A2 | Nhặt / mua nguyên liệu tới khi đủ 10 loại, rồi nhặt loại thứ 11 | Nhật ký "Túi đầy… bỏ lại …"; mua ở chợ khi túi đầy thì **không mất bạc** |
| A3 | Cùng một loại nhặt nhiều lần | Vẫn 1 ô (x2, x3…) |
| A4 | Tới thành có **Trân Bảo Các** → "Xem thú cưỡi, nhẫn trữ vật" | Danh sách ngựa / nhẫn theo tầm khu; mua được, đủ nấc thì tự đeo / cưỡi |
| A5 | Đeo nhẫn | Túi thành x/40 ô. Túi > 10 ô thì **không tháo được nhẫn** |
| A6 | Cưỡi thú chưa đủ nấc | Báo "Cần … trở lên mới cưỡi được" |
| A7 | Đi một chặng ngắn khi đi bộ, rồi khi cưỡi ngựa | Thông báo tính giờ ("22 giờ, cưỡi Ngựa Thồ"); cưỡi ngựa ít giờ hơn đi bộ (×1,5) |

## B. Chế tác (G10.3)
| # | Làm | Mong đợi |
|---|---|---|
| B1 | Túi: nguyên liệu ghi "· Nhất giai / Nhị giai…", **nền màu** khác nhau | Cùng tên khác giai = 2 dòng, 2 ô |
| B2 | Dược Các → "Mua công thức luyện đan" → mua Tiểu Hồi Huyết Đan | Trừ bạc; mục "Đã biết" |
| B3 | Có 3 Đương Quy cùng giai + 2 Hồng Hoa, tới Dược Các → "Luyện đan" | Bảng Chế tác hiện tỉ lệ thành, nút "Luyện · <giai>"; xong ra ~8 viên, màu ≤ trần lò / tư chất |
| B4 | Thợ rèn: lò nhà → mua công thức Thiết Quyền Thủ ở Tiệm Rèn → rèn | Ra vũ khí, nút "Cầm"; ô Vũ khí ghi "công +x% khi đánh bằng võ kĩ Quyền thủ" |
| B5 | Vào trận: ô ngoại vật | Có thêm đan vừa luyện; dùng viên màu cao trước |
| B6 | Tiệm rèn / Dược Các → "Bán đồ chế tác" | Bán từng món theo màu |

## C. Vòng đời NPC, bị bắt, trả giá (bước 3)
| # | Làm | Mong đợi |
|---|---|---|
| C1 | Đánh thắng một NPC có chức rồi chọn "Kết liễu" | Nhật ký "Sau cái chết của X: Y lên …; người mới Z (…)" |
| C2 | Đánh thắng một NPC tham lam | Lựa chọn: nhận bạc / nhận món quý / bắt khai tin / tha / kết liễu |
| C3 | Tự gây trận với NPC tham rồi thua | Hắn đòi: trả bạc / đưa món quý / kể tin / không đưa |
| C4 | (Console) `S.qh[NODE[S.node].the_luc[0]] = {hc:0, th:35}` rồi đánh thua lính tuần tra | Bị giải về nha môn, trôi 2 ngày, trọng thương, thù còn 5 |

## D. Thế lực, nhiệm vụ, treo thưởng (4a, 4b)
| # | Làm | Mong đợi |
|---|---|---|
| D1 | Gia nhập một thế lực (nơi Tri khách / Ngoại vụ) | Bảng "Trong thế lực" mở, chọn vai trò; tên chức theo vai |
| D2 | "Việc trong môn" → nhận việc dễ | Trôi 3 ngày; thành công: uy tín + bạc/cống hiến; hỏng: nửa uy tín, bị thương |
| D3 | Đủ 20 uy tín + 7 ngày ở cấp → "Xin thăng cấp" | Lên cấp 6; cấp 6→5 cần người giới thiệu cấp ≥ 4 (hảo cảm ≥ 20) |
| D4 | Ở thế lực 30 ngày | Nhật ký "Lương tháng …" |
| D5 | Nhà trưởng thôn / nha môn → "Bảng nhiệm vụ" → nhận "Thanh trừng …" | **Một nút "Ổ …" mới hiện trên bản đồ** cạnh nút hiện tại; tới đó "Truy diệt đàn" từng con, có rơi nguyên liệu; dọn xong về bảng "Trả việc" → nút biến mất |
| D6 | Nhận "Gom N …" → gom đủ → trả | Trừ nguyên liệu, nhận thưởng |
| D7 | Nha môn: việc "Truy bắt …" → tìm mục tiêu, đánh thắng | Có lựa chọn "Trói lại giải về nha môn"; giao ở bảng trong 2 ngày |
| D8 | (Console) `S.qh['C0-01'] = {hc:0, th:50}` rồi nghỉ vài ngày | "… treo thưởng truy bắt bạn"; vài ngày sau thợ săn tìm tới: ra tay / chịu trói / đút lót / bỏ chạy |
| D9 | Lưu ván khi đang có ổ thú nhiệm vụ → tải lại | Ổ thú vẫn còn trên bản đồ |

## E. Nhân mạch (4c)
| # | Làm | Mong đợi |
|---|---|---|
| E1 | Làm thân một NPC tới mức "bạn" (thẻ tầng trong hộp thoại) | Hộp thoại có "Xin ít bạc", "Đề xuất số bạc", "Kết giao sâu" |
| E2 | Xin bạc 2 lần liền | Lần 2: "Mới đây ngươi vừa hỏi rồi" (hảo cảm −2) |
| E3 | Đề xuất số bạc rất cao | Có thể bị từ chối + mất hảo cảm |
| E4 | Hảo cảm ≥ 70 → Kết nghĩa | Lên tầng 4 (tri kỷ), trừ lễ |
| E5 | Bái sư một người hơn mình 1 đại cảnh giới → "Thỉnh giáo sư phụ" | Học công pháp hoặc được chỉ điểm; hỏi lại trong 5 ngày bị nhắc chờ |
| E6 | Có danh vọng (Hồ sơ) khi xin thăng cấp | "uy tín X (+Y nhờ danh vọng)" |

## F. Ghi lại khi chơi
Ghi vào cuối file này: số thấy quá dễ / quá khó (giá, thưởng, tỉ lệ hỏng, tốc độ đi, số ngày lên cấp), lỗi (chụp màn hình + nhật ký), chỗ giao diện khó hiểu.
