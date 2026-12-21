# C05 — Đáp lời yêu cầu

> Bản giao việc cho người viết (AI máy nhà / AI miễn phí). **Đọc kèm `00-quy-uoc-chung.md`.** Sinh bởi `tools/he/x28_loi_giao_viec.py`, đừng sửa tay (sửa ở script rồi chạy lại). Mọi khoá, số câu: TẠM.

## Việc cần làm
Viết file `the_gioi/du_lieu/loi/vi/C05.json` theo định dạng ở 00 §2, `"cum": "C05"`.

- **Ai nói:** Nhân vật (NPC) nói với người chơi; dùng `{toi}` / `{ban}`; giọng theo tính cách (00 §6).
- **Hiện ở đâu:** khi người chơi nhờ, mặc cả, biếu quà, đe doạ; NPC đáp.
- **Mục đích:** Đáp đúng kết quả (đồng ý / từ chối / ra giá…) mà vẫn đúng tính cách; câu từ chối nên có lý do khác nhau.
- **Mỗi khoá tối thiểu:** 4 câu ở mục chung (`khi` rỗng).
- **Cờ dùng được trong `khi` (`co.<cờ>`):** `hon_loan`, `doi_kem`, `thue_nang`.
- **Thêm:** Mỗi khoá có mục chung + ít nhất 3 mục riêng theo tính cách hợp nhất (ví dụ `dap.tu_choi.doi_them` cho `ta.tham`, `ta.co_hoi`). Tổng khoảng 200 câu.

## Khoá
| Khoá | Khi nào dùng |
|---|---|
| `dap.dong_y` | nhận lời |
| `dap.tu_choi.khong_tin` | từ chối vì chưa tin |
| `dap.tu_choi.ban` | từ chối vì bận |
| `dap.tu_choi.so` | từ chối vì sợ |
| `dap.tu_choi.doi_them` | đòi thêm mới chịu |
| `dap.mac_ca.len` | ra giá cao hơn |
| `dap.mac_ca.xuong` | chịu bớt |
| `dap.mac_ca.dut` | không bớt nữa |
| `dap.cam_on` | cảm ơn |
| `dap.xin_loi` | xin lỗi |
| `dap.qua.thich` | nhận quà, thích |
| `dap.qua.khong_thich` | nhận quà, không thích |
| `dap.qua.tu_choi` | không nhận quà |
| `dap.de_doa.so` | bị doạ, sợ |
| `dap.de_doa.khong_so` | bị doạ, không sợ |
| `dap.cau_xin` | NPC cầu xin |

## Câu mẫu tốt

- Được, chuyện nhỏ. Mai {toi} làm.
- Ta với {ban} chưa đến mức ấy.
- Thêm {gia} nữa thì {toi} tính.
- Giá đó là giá chót, không mua thì thôi.
- Thứ này… {toi} giữ, coi như nhớ ơn.
- Doạ ai? Rút đao ra xem nào.
- Xin {ban} tha cho, nhà {toi} còn mẹ già.

## Câu mẫu xấu (đừng viết thế này)

- Tôi từ chối vì độ thiện cảm chưa đủ 40. (số, cơ chế)
- Không!!! (cụt, không lý do)
- Ta là người nhút nhát nên ta sợ. (gọi tên tính cách)

## Kiểm trước khi nộp
Danh sách ở 00 §9, rồi chạy:
```
node tools/he/x28_kiem_loi.js the_gioi/du_lieu/loi/vi/C05.json
```
