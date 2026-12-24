# Ghi chú bước 4.4e0 (the_gioi/188 §3b–§6.1): đan phải luyện, vật quý, tranh vật quý

Tắt: `?dtu=0` (đan và vật quý như cũ), `?vq=0` (vật quý), `?trq=0` (tranh). Mọi số tạm, ở `DTU.CF`, `VQ.CF`, `TRQ.CF`.

## Thiết kế ngắn
- Chỉ thú đan rơi thẳng. Đan phá bình cảnh, đan căn cốt, vật ngộ tính luyện từ món chính + phụ liệu (người dùng chốt 2026-12-24).
- Vật quý là món có thật, phẩm Lam / Tím / Vàng / Đỏ. «Xanh» đổi tên hiển thị thành «Lam», mã khoá giữ `xanh`.
- Căn cốt dải 3+ và vật ngộ tính không mua thẳng bằng bạc.
- NPC biết qua tin ai giữ món rồi tự cân nhắc (`CN`): xin, mua, đổi, báo thế lực, cướp, rủ người, thôi.

## Đã xong / đang dở / bước kế
- Xong: Đ0, Đ1, Đ2, Đ2b; ca `dot44e0`; ba cảnh thử. Bước kế: 4.4e (`188` Đ3, §8b).

## Cơ chế → file, hàm
| Cơ chế | File, hàm |
|---|---|
| Công thức đan, ai luyện, luyện | `he/dan_tu.js` `DTU.ct`, `.noi`, `.luyen`, `.luyenNpc` |
| Sinh món, đưa món | `he/vat_quy.js` `VQ.tao`, `.trao`, `.tuThu` (gọi từ `dau_o.js`, `yeu_thu_o.js`) |
| Người giữ, kho, đấu giá, trần | `VQ.nguoiGiu`, `.kho`, `.doiKho`, `.chotDg`, `.banNg` |
| Lộ tin, chọn cách, cướp, người giữ phòng | `he/tranh_quy.js` `TRQ.lo`, `.can`, `.cuop`, `.phong` |
| Người chơi hỏi mua, được hỏi mua | `TRQ.muaNg`, `.banNg` |
| Dữ liệu | `du_lieu/vat_quy.json`, `du_lieu/vat_tu_hanh.json` |

Bộ nhớ: `p.bau` / `S.bau` (mục có `q`), `S.tgx.tl[k].quy`, `S.vqCho`, `S.dgq`, `S.trqMua`, `S.trqBao`.

## Số đo
Nền Đ0 (trước khi đổi). Căn cốt là số lần dùng ở dải 1-2-3-4.

| Làng | Chết (cộng) | Nấc TB | Căn cốt dải 1-2-3-4 | Ngộ tính |
|---|---|---|---|---|
| 0 | 170 | 8,36 | 19-54-75-10 | 0 |
| 1 | 195 | 7,97 | 19-47-55-17 | 0 |
| 2 | 170 | 7,99 | 18-45-88-10 | 0 |
| 3 | 168 | 8,18 | 12-59-72-17 | 0 |

SỐ SAU (24/12/2026, 10 năm, bản thử, làng 0 / 1 / 2 / 3):
- Chết 166 / 160 / 182 / 171 (tổng 679, nền 703). Nấc trung bình 7,97 / 8,33 / 7,89 / 7,80 (TB 8,00, nền 8,13). 0 lỗi JS, mọi ngưỡng đạt.
- Món quý ra 30–32 món mỗi năm (lam ~150, tím ~110, vàng ~43, đỏ ~5 trong 10 năm).
- Đổi chủ vì tranh đoạt 28 / 40 / 32 / 31 lần, trong đó cướp 9 / 16 / 15 / 17 (43,5 %, đích không quá nửa).

## Test case
Xem `test_case/vat_quy.md`. `dot44e0` đạt (làng 0, 2; tắt `vq`, `dtu`, `trq`); `canh_thu` đạt. Người dùng chưa bấm thử.

## Chỗ hở
1. Người chơi chưa bị NPC xin hoặc đổi vật quý.
2. ~~Túi đầy thì món quý từ thú hoặc đoạt được bị mất.~~ Đã sửa: món quý vẫn vào túi.
3. Người chơi khai điểm vô chủ không có nguy cơ bị thương, NPC thì có.
4. `vat_quy.json` khoá `ngo` không được mã đọc.
