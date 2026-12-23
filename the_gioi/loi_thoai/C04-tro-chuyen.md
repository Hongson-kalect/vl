# C04 — Trò chuyện, tán gẫu

> Bản giao việc cho người viết (AI máy nhà / AI miễn phí). **Đọc kèm `00-quy-uoc-chung.md`.** Sinh bởi `tools/he/x28_loi_giao_viec.py`, đừng sửa tay (sửa ở script rồi chạy lại). Mọi khoá, số câu: TẠM.

## Việc cần làm
Viết file `the_gioi/du_lieu/loi/vi/C04.json` theo định dạng ở 00 §2, `"cum": "C04"`.

- **Ai nói:** Nhân vật (NPC) nói với người chơi; dùng `{toi}` / `{ban}`; giọng theo tính cách (00 §6).
- **Hiện ở đâu:** khi người chơi chọn «Trò chuyện»; NPC nói một câu về chủ đề hợp với mình.
- **Mục đích:** Cho người chơi thấy người này sống thế nào, nghĩ gì về nơi đó, có chuyện gì đang xảy ra; đôi khi hỏi ngược người chơi.
- **Mỗi khoá tối thiểu:** 5 câu ở mục chung (`khi` rỗng).
- **Cờ dùng được trong `khi` (`co.<cờ>`):** `yen`, `bat_on`, `hon_loan`, `thu_hoan`, `doi_kem`, `le_hoi`, `phien_cho`, `chien_gan`, `thue_nang`, `cua_gat`, `song`, `mo`.
- **Thêm:** Khoá `tro_chuyen.noi_nay` phải có mục riêng cho các cờ trong danh sách. Tổng khoảng 200 câu.

## Khoá
| Khoá | Khi nào dùng |
|---|---|
| `tro_chuyen.thoi_tiet` | mùa, trời |
| `tro_chuyen.cong_viec` | việc làm theo `{nghe}` / thân phận |
| `tro_chuyen.noi_nay` | nhận xét về {nut} theo tình hình (cờ) |
| `tro_chuyen.than_than` | than thở (tiền, vợ con, võ công, chủ trên) |
| `tro_chuyen.hoi_ban` | hỏi người chơi một câu |
| `tro_chuyen.khuyen` | khuyên một câu theo tính cách |
| `tro_chuyen.ke_chuyen_cu` | kể chuyện cũ, giang hồ xưa |

## Câu mẫu tốt

- Mùa này mưa dầm, đường lên núi trơn như mỡ.
- Rèn kiếm cả đời, {toi} vẫn chưa rèn được thanh nào vừa ý.
- Thuế má dạo này nặng quá, làm cả tháng chẳng còn mấy.
- Từ khi thú tràn về, chẳng ai dám ra bãi sau làng nữa.
- {Ban} từ đâu tới? Giọng nghe lạ tai.
- Đi đường thì đi ban ngày. Ban đêm ngoài kia không phải chỗ của người.
- Hồi {toi} còn trẻ, giang hồ chưa loạn như bây giờ.

## Câu mẫu xấu (đừng viết thế này)

- Thời tiết hôm nay có nhiệt độ 25 độ. (số, hiện đại)
- Tôi là thợ rèn, nghề của tôi là rèn. (vô vị)
- Theo cơ chế, thuế tăng làm phồn thịnh giảm. (nói cơ chế)

## Kiểm trước khi nộp
Danh sách ở 00 §9, rồi chạy:
```
node tools/he/x28_kiem_loi.js the_gioi/du_lieu/loi/vi/C04.json
```
