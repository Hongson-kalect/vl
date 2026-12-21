# C10 — Dẫn truyện

> Bản giao việc cho người viết (AI máy nhà / AI miễn phí). **Đọc kèm `00-quy-uoc-chung.md`.** Sinh bởi `tools/he/x28_loi_giao_viec.py`, đừng sửa tay (sửa ở script rồi chạy lại). Mọi khoá, số câu: TẠM.

## Việc cần làm
Viết file `the_gioi/du_lieu/loi/vi/C10.json` theo định dạng ở 00 §2, `"cum": "C10"`.

- **Ai nói:** Người kể (giọng dẫn truyện, ngôi thứ hai gọi người chơi là «bạn» không cần biến; không tính cách).
- **Hiện ở đâu:** hộp thoại ngắn khi vào một nơi lần đầu, đầu tháng, đổi mùa, sự kiện bắt đầu.
- **Mục đích:** Tạo không khí, nhịp; không đưa thông tin cơ chế; có thể gợi một việc nên để ý.
- **Mỗi khoá tối thiểu:** 3 câu ở mục chung (`khi` rỗng).
- **Cờ dùng được trong `khi` (`co.<cờ>`):** `yen`, `hon_loan`, `le_hoi`, `chien_gan`, `thu_hoan`.
- **Thêm:** Tổng khoảng 100 câu. Có thể dài hơn lời nhân vật nhưng ≤ 2 câu.

## Khoá
| Khoá | Khi nào dùng |
|---|---|
| `truyen.vao_noi.thanh` | lần đầu vào một thành |
| `truyen.vao_noi.tran` | lần đầu vào một trấn |
| `truyen.vao_noi.thon` | lần đầu vào một thôn |
| `truyen.vao_noi.son_mon` | lần đầu tới một sơn môn |
| `truyen.vao_noi.hac_thi` | lần đầu vào hắc thị / sào huyệt |
| `truyen.vao_noi.vung_thu` | lần đầu vào vùng thú |
| `truyen.dau_thang` | đầu tháng |
| `truyen.doi_mua.xuan` | sang xuân |
| `truyen.doi_mua.ha` | sang hạ |
| `truyen.doi_mua.thu` | sang thu |
| `truyen.doi_mua.dong` | sang đông |
| `truyen.su_kien.dai_hoi` | đại hội mở |
| `truyen.su_kien.bi_canh` | bí cảnh mở |
| `truyen.su_kien.giao_tranh` | giao tranh nổ ra gần |
| `truyen.su_kien.thu_hoan` | thú hoạn bắt đầu |

## Câu mẫu tốt

- Cổng thành mở ra, tiếng rao lẫn tiếng vó ngựa ùa tới.
- Đường mòn tắt dần trong cỏ. Từ đây là đất của thú.
- Gió bấc tràn về. Mùa đông năm nay đến sớm.
- Trống trận dội từ phía bờ sông bên kia.

## Câu mẫu xấu (đừng viết thế này)

- Chào mừng bạn đến với Thành Trì! (hiện đại, tên loại nút)
- Tháng 3 năm 1 bắt đầu. (số, máy móc)

## Kiểm trước khi nộp
Danh sách ở 00 §9, rồi chạy:
```
node tools/he/x28_kiem_loi.js the_gioi/du_lieu/loi/vi/C10.json
```
