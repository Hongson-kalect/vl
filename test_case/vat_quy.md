# Test case: Vật quý, đan phải luyện (4.4e0)

Code: `demo/he/dan_tu.js`, `vat_quy.js`, `tranh_quy.js` · Đặc tả: `the_gioi/188-phan-bo-vat-dac-biet.md` (§3b, §5, §6.1). Viết 2026-12-24; mọi số tạm, lấy `DTU.CF`, `VQ.CF`, `TRQ.CF` làm chuẩn.

## Cách chạy

| Kiểu | Địa chỉ / lệnh |
|---|---|
| Chơi tay | preview `demo`, `index.html?dd=1`, Sổ thiên cơ → **Đạo tu** (mục luyện đan, mục Vật quý) |
| Cảnh dựng sẵn | `demo/thu.html`, nhóm «Vật quý (4.4e0)»: `q_luyen`, `q_kho`, `q_tranh` |
| Tắt để so | `?dtu=0` (tắt luyện đan và vật quý), `?vq=0`, `?trq=0` |
| Tự động | `node tools/test/ca.js dot44e0 '?dd=1' 0`; `node tools/test/ca.js canh_thu '?dd=1' 0` |

Cột **Đã kiểm**: ✅ đã chạy tự động 2026-12-24 (ca `dot44e0`, làng 0 và 2) · ◐ kiểm một phần · ⬜ chưa kiểm. **Người dùng chưa bấm thử cảnh nào.**

## A. Đan phải luyện

| # | Làm | Mong đợi | Đã kiểm |
|---|---|---|---|
| A1 | Có nguyên liệu thô (vd Đào Nhân), xem chỗ phá bình cảnh | Không ăn thẳng được | ✅ |
| A2 | Tinh anh, thủ lĩnh, thú vương, điểm quý ra món (thử nhiều lần) | Không lần nào ra viên đan | ✅ |
| A3 | Có một Hà Thủ Ô Đỏ thường, định luyện Dịch Cân Đan | Chưa đủ số món nên không luyện được; đủ số cùng phẩm thì được | ✅ |
| A4 | Có một món quý, đủ phụ liệu, bấm «Nhờ luyện» | Mất món, phụ liệu, phí; thành thì đan giữ phẩm, đôi khi hỏng | ✅ hàm |
| A5 | NPC cần nguyên liệu để phá bình cảnh | Nhờ thầy luyện, thầy nhận phí; không ai luyện thì giữ món | ✅ |
| A6 | Đủ nghề đan, đứng nơi có lò, bấm tự luyện | Có nút kèm phần trăm, tốn tinh lực | ⬜ |
| A7 | Cảnh `q_luyen`: bấm «Nhờ luyện» trên màn hình | Như A4, chữ dễ hiểu | ◐ dựng đúng; ⬜ bấm nút |

## B. Vật quý, kho, đấu giá

| # | Làm | Mong đợi | Đã kiểm |
|---|---|---|---|
| B1 | Tìm đan căn cốt dải 3+ ở tiệm thuốc đột phá | Không bán | ✅ |
| B2 | Gửi đấu giá món quý; bấm «Bán nguyên liệu» | Món rời túi vào sổ đấu giá; bán nguyên liệu chừa món quý lại | ✅ |
| B3 | Đổi ở kho khi thiếu / đủ cống hiến | Thiếu thì không được; đủ thì nhận món, trừ cống hiến, kho bớt | ✅ |
| B4 | Lưu rồi nạp | Món quý vẫn còn | ✅ |
| B5 | Đứng ở điểm quý vô chủ có món, bấm khai | Tốn tinh lực, nhận món | ⬜ |
| B6 | Ra giá món đấu giá của người khác, sang tháng | Trúng thì trả bạc nhận món; trượt thì không mất | ⬜ |
| B7 | Hạ tinh anh, thủ lĩnh trong lúc chơi | Đôi khi có dòng nhận món quý | ⬜ |
| B8 | Cảnh `q_kho` | Món tím đổi được, món vàng nút mờ | ◐ dựng đúng; ⬜ bấm nút |

## C. Tranh vật quý

| # | Làm | Mong đợi | Đã kiểm |
|---|---|---|---|
| C1 | Món sang tay ai đó | Có tin, người cùng chỗ biết, người ở xa chưa biết; kín thì không ai hay | ✅ |
| C2 | Kẻ tham ác không tiền / người chính trực có tiền biết tin | Kẻ ác nghiêng về cướp, người chính trực không; đồng môn không cướp nhau | ✅ |
| C3 | NPC cướp NPC | Món chỉ đổi chủ, bên thua bị thương, sinh thù | ✅ |
| C4 | Nghe tin, đứng cùng chỗ, hỏi mua | Trả bạc thật, nhận món | ✅ hàm |
| C5 | NPC hỏi mua món của mình, bấm bán | Nhận bạc, món sang người đó | ✅ hàm |
| C6 | Cảnh `q_tranh`: gặp người giữ, bấm «Đoạt» | Vào trận, thắng thì lấy món, sinh thù | ◐ có vật để đoạt; ⬜ bấm |
| C7 | Chạy lại từ cùng một chỗ; chơi 18 tháng | Ra đúng như cũ; không lỗi, không vượt trần 300 món | ✅ |
| C8 | Tắt `vq`, `dtu`, `trq` | Không lỗi JS, qua tháng bình thường | ✅ (làng 0) |

## Lỗi đã biết
- Theo đọc mã (chưa thử): túi đầy lúc nhận món quý từ thú, hoặc đoạt được, thì món bị bỏ lại và mất (có dòng báo «Túi đầy»).

## Chưa làm
- Người chơi bị NPC xin hoặc đổi vật quý (mới có hỏi mua và cướp).
- Món lõi chưa dùng để đột phá thần công (4.4f).
- NPC chưa chủ động đi săn tinh anh để lấy món quý.
- Chưa đo tổng món ra mỗi năm so với §5.1.

## Đoàn đi xa của thế lực (thêm ở 4.4f)
| Làm | Mong đợi | Đã kiểm |
|---|---|---|
| Thế lực từ 3 người, đủ bạc | Mỗi năm cân nhắc một lần, cử thì tốn bạc | ✅ `dot44e0` |
| Đoàn về sau 3 tháng | Được thì món vào kho thế lực | ✅ |
| Hết bạc | Không cử | ✅ |
