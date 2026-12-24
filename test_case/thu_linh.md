# Test case: Thủ lĩnh, thú vương sinh từ đàn; suy diễn, Sổ thú (4.4e)

Code: `demo/he/khi_the.js`, `yeu_thu_o.js`, `dau_o.js`, `vat_quy.js`, `demo/ui/ban_do_o.js` · Đặc tả: `the_gioi/188-phan-bo-vat-dac-biet.md` §8b, `173` §4.12. Viết 2026-12-24; mọi số tạm, lấy `KHT.CF`, `YTO.CF`, `VQ.CF` làm chuẩn.

## Cách chạy

| Kiểu | Địa chỉ / lệnh |
|---|---|
| Chơi tay | preview `demo`, `index.html?dd=1`, Bản đồ ô; Sổ thiên cơ → **Đạo tu** (mục Sổ thú) |
| Cảnh dựng sẵn | `demo/thu.html`, nhóm «Thủ lĩnh thú (4.4e)»: `t_linh`, `t_di`, `t_suy` |
| Tắt để so | `?kht=0` (thủ lĩnh theo lịch cũ, không suy diễn), `?yto=0`, `?dauo=0` |
| Tự động | `node tools/test/ca.js dot44e '?dd=1' 0`; `node tools/test/ca.js canh_thu '?dd=1' 0` |

Cột **Đã kiểm**: ✅ đã chạy tự động 2026-12-24 (ca `dot44e`, làng 0) · ◐ kiểm một phần · ⬜ chưa kiểm. **Người dùng chưa bấm thử cảnh nào.**

## A. Sinh và lớn lên

| # | Làm | Mong đợi | Đã kiểm |
|---|---|---|---|
| A1 | Bắt đầu ván | Có ổ sẵn thủ lĩnh, có ổ chưa | ✅ |
| A2 | Để đàn đông, không săn | Vài tháng sau sinh thủ lĩnh; đàn thưa thì lâu hơn; đàn dưới 40 % sức chứa thì không sinh | ✅ |
| A3 | Săn đàn | Khí thế tăng chậm lại | ✅ |
| A4 | Tinh anh sống đủ lâu | Chính con đó lên thủ lĩnh | ✅ |
| A5 | Hạ thủ lĩnh | Con sau cách ít nhất 3 tháng | ✅ |
| A6 | Thủ lĩnh ổ bậc 3 sống đủ lâu | Thành thú vương, mạnh hơn, có tên riêng; ổ bậc thấp thì không | ✅ |

## B. Đi về nơi có dân

| # | Làm | Mong đợi | Đã kiểm |
|---|---|---|---|
| B1 | Thủ lĩnh ở ổ đủ lâu | Kéo một phần đàn, mỗi tháng một chặng, tổng số con không đổi | ✅ |
| B2 | Tới nơi có dân | Có tin; thú hoạn ở đó tăng | ✅ |
| B3 | Xem Bản đồ ô | Có dấu riêng ở nơi nó đang đứng, chưa thấy thì ẩn | ✅ hàm |
| B4 | Người chơi ở đó, hạ nó | Thủ lĩnh hết | ✅ hàm (trận giả) |
| B5 | Không ai hạ 4 tháng | Về ổ | ✅ |
| B6 | Cảnh `t_linh`, `t_di`: bấm nút săn trên màn hình | Vào trận, chữ dễ hiểu | ◐ dựng đúng; ⬜ bấm nút |

## C. NPC đi săn

| # | Làm | Mong đợi | Đã kiểm |
|---|---|---|---|
| C0 | So sức con thường, tinh anh, thủ lĩnh, thú vương ở 15 ổ | Mỗi lớp mạnh hơn lớp dưới rõ | ✅ |
| C1 | NPC chưa nghe tin | Không đi | ✅ |
| C2 | Nghe tin, đủ người | Đi | ✅ |
| C3 | NPC đánh thua thủ lĩnh | Nghỉ 3 tháng (`KHT.CF.lai`) mới thử lại; đi mà không gặp thì không tính là thua | ✅ |

## D. Tinh anh và đồ rơi

| # | Làm | Mong đợi | Đã kiểm |
|---|---|---|---|
| D1 | Đàn đông dần | Sói, lợn, dê tới 3 tinh anh; gấu 1; mỗi con một ô | ✅ |
| D2 | Hạ một con | Con khác đứng nguyên ô | ✅ |
| D3 | Hạ tinh anh mới và già nhiều lần | Ra món quý khoảng 35 % và 70 % | ✅ |
| D4 | Người chơi hạ tinh anh | Có thêm một nguyên liệu chính của loài | ⬜ |

## E. Suy diễn, Sổ thú

| # | Làm | Mong đợi | Đã kiểm |
|---|---|---|---|
| E1 | Suy diễn ở vùng có thú | Trừ bạc; ghi số tinh anh, thủ lĩnh, số tháng nữa sinh | ✅ |
| E2 | Đàn giữ nguyên | Thủ lĩnh sinh đúng số tháng đã báo | ✅ |
| E3 | Xem kết quả | Có hướng, số ô, km, dấu trên bản đồ | ✅ |
| E4 | Hỏi lại cùng tháng cùng ô; không đủ bạc | Không mất bạc; không làm | ✅ |
| E5 | Sổ thú; lưu rồi nạp | Còn ghi chép | ✅ |
| E6 | Cảnh `t_suy`: bấm nút trên Bản đồ ô và trong Đạo tu | Chữ dễ đọc, đúng bạc | ◐ dựng đúng; ⬜ bấm nút |

## F. Chung

| # | Làm | Mong đợi | Đã kiểm |
|---|---|---|---|
| F1 | Nạp ván lưu cũ; chạy lại từ cùng một chỗ | Không lỗi; ra như cũ | ✅ |
| F2 | 30 tháng | Không lỗi, có sinh có hạ, không thiếu khoá chữ | ✅ |
| F3 | `?kht=0` | Đầu ổ theo lịch cũ | ✅ |

## Lỗi đã biết (theo đọc mã, chưa thử trên màn hình)
- Thủ lĩnh về ổ sau 4 tháng nhưng phần đàn đã kéo đi vẫn ở lại nơi đến.

## Chưa làm
- Tinh anh, thủ lĩnh chưa có ngoại hình riêng.
