# C03 — Chào hỏi

> Bản giao việc cho người viết (AI máy nhà / AI miễn phí). **Đọc kèm `00-quy-uoc-chung.md`.** Sinh bởi `tools/he/x28_loi_giao_viec.py`, đừng sửa tay (sửa ở script rồi chạy lại). Mọi khoá, số câu: TẠM.

## Việc cần làm
Viết file `the_gioi/du_lieu/loi/vi/C03.json` theo định dạng ở 00 §2, `"cum": "C03"`.

- **Ai nói:** Nhân vật (NPC) nói với người chơi; dùng `{toi}` / `{ban}`; giọng theo tính cách (00 §6).
- **Hiện ở đâu:** câu đầu tiên trong hộp thoại khi người chơi bắt chuyện.
- **Mục đích:** Cho người chơi cảm thấy ngay thái độ và tính cách người kia. Viết **mục chung cho mỗi mức thái độ** trước (5 mức × 3 khoá), rồi mục riêng cho tag, thân phận.
- **Mỗi khoá tối thiểu:** 5 câu ở mục chung (`khi` rỗng).
- **Cờ dùng được trong `khi` (`co.<cờ>`):** `hon_loan`, `le_hoi`, `thu_hoan`.
- **Thêm:** Phủ tối thiểu: mỗi khoá × mỗi mức thái độ (`td==…`) ít nhất 3 câu; mỗi trục tính cách ít nhất 2 mục riêng; các thân phận `tang_nhan`, `dao_si`, `quan_lai`, `thuong_nhan`, `ma_dao`, `khat_cai` ít nhất 1 mục riêng. Tổng khoảng 200 câu.

## Khoá
| Khoá | Khi nào dùng |
|---|---|
| `chao.lan_dau` | gặp lần đầu |
| `chao.gap_lai` | gặp lại trong vài tháng |
| `chao.lau_ngay` | lâu ngày mới gặp |

## Câu mẫu tốt

- {Ban} đi đường xa tới đây à? Ngồi đi.
- Lại là {ban}. Lần này cần gì?
- Bần tăng đợi thí chủ đã lâu… à không, chỉ là trùng hợp.
- Hừ. Đứng xa ra một chút.
- {Toi} nghe danh {ban} rồi. Rượu ở đây không ngon, nhưng uống được.
- Lâu quá không gặp. {Toi} cứ tưởng {ban} bỏ mạng ngoài kia rồi.
- Mua gì thì nói, không mua thì đừng che sạp.

## Câu mẫu xấu (đừng viết thế này)

- Xin chào bạn, tôi là người tham lam. (gọi tên tính cách, «bạn» thay cho {ban})
- Chào huynh đệ! (tự gán giới người chơi)
- Kính chào quý khách, chúc quý khách một ngày tốt lành. (hiện đại)

## Kiểm trước khi nộp
Danh sách ở 00 §9, rồi chạy:
```
node tools/he/x28_kiem_loi.js the_gioi/du_lieu/loi/vi/C03.json
```
