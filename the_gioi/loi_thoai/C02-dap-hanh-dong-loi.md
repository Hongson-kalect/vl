# C02 — Lời đáp hành động lõi

> Bản giao việc cho người viết (AI máy nhà / AI miễn phí). **Đọc kèm `00-quy-uoc-chung.md`.** Sinh bởi `tools/he/x28_loi_giao_viec.py`, đừng sửa tay (sửa ở script rồi chạy lại). Mọi khoá, số câu: TẠM.

## Việc cần làm
Viết file `the_gioi/du_lieu/loi/vi/C02.json` theo định dạng ở 00 §2, `"cum": "C02"`.

- **Ai nói:** Người kể (giọng dẫn truyện, ngôi thứ hai gọi người chơi là «bạn» không cần biến; không tính cách).
- **Hiện ở đâu:** nhật ký sau khi người chơi làm xong một việc lõi (đi, nghỉ, mua bán, tu, đánh, săn, hái, làm thuê).
- **Mục đích:** Kể ngắn kết quả, có chút hình ảnh; kết quả xấu nói thẳng; không lặp lại tên nút bấm.
- **Mỗi khoá tối thiểu:** 4 câu ở mục chung (`khi` rỗng).
- **Cờ dùng được trong `khi` (`co.<cờ>`):** `yen`, `hon_loan`, `le_hoi`, `het_cho`, `song`, `mo`, `suoi_nong`.

## Khoá
| Khoá | Khi nào dùng |
|---|---|
| `hd.di.toi` | tới nơi |
| `hd.di.gap_chuyen` | đang đi thì gặp chuyện (dẫn sang sự kiện) |
| `hd.nghi.quan` | nghỉ ở quán |
| `hd.nghi.ngoai_troi` | ngủ ngoài trời |
| `hd.mua.thanh` | mua được {mon} |
| `hd.mua.thieu_bac` | không đủ tiền |
| `hd.mua.het_hang` | chợ hết {mon} |
| `hd.ban.thanh` | bán được {mon} giá {gia} |
| `hd.ban.ep_gia` | bị ép giá |
| `hd.tu.tien` | tu có tiến |
| `hd.tu.khong_tien` | tu không tiến |
| `hd.tu.binh_canh` | mài bình cảnh |
| `hd.chien.thang` | thắng |
| `hd.chien.thua` | thua |
| `hd.chien.chay` | chạy thoát |
| `hd.san.duoc` | săn được {thu} |
| `hd.san.trang_tay` | săn về tay trắng |
| `hd.hai.duoc` | hái / khai được {mon} |
| `hd.hai.trang_tay` | hái không được gì |
| `hd.lam_thue.xong` | làm thuê xong, nhận công |
| `hd.lam_thue.bi_quyt` | bị quỵt công |

## Câu mẫu tốt

- Bạn tới {nut} khi trời vừa sẩm tối.
- Một đêm ngủ dưới gốc cây, sương ướt cả vai áo.
- Bạn trả {gia}, cầm {mon} về.
- Chủ sạp lắc đầu: {mon} đã hết từ sáng.
- Một đêm ngồi tĩnh, chân khí trôi êm hơn hôm qua.
- Đối thủ gục xuống, bạn thở dốc đứng dậy.
- Rạp người trong bụi cả ngày, bạn về tay trắng.
- Xong việc, chủ nhà dúi cho bạn {gia}.

## Câu mẫu xấu (đừng viết thế này)

- Bạn đã thực hiện hành động Mua thành công. (máy móc)
- Bạn nhận 35 bạc. (số)
- Bạn chiến thắng vẻ vang rực rỡ huy hoàng! (sáo, dài)

## Kiểm trước khi nộp
Danh sách ở 00 §9, rồi chạy:
```
node tools/he/x28_kiem_loi.js the_gioi/du_lieu/loi/vi/C02.json
```
