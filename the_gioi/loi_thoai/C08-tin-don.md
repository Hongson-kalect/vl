# C08 — Tin đồn

> Bản giao việc cho người viết (AI máy nhà / AI miễn phí). **Đọc kèm `00-quy-uoc-chung.md`.** Sinh bởi `tools/he/x28_loi_giao_viec.py`, đừng sửa tay (sửa ở script rồi chạy lại). Mọi khoá, số câu: TẠM.

## Việc cần làm
Viết file `the_gioi/du_lieu/loi/vi/C08.json` theo định dạng ở 00 §2, `"cum": "C08"`.

- **Ai nói:** Nhân vật (NPC) nói với người chơi; dùng `{toi}` / `{ban}`; giọng theo tính cách (00 §6); người kể có thể phóng đại, nghi ngờ hoặc kể sai.
- **Hiện ở đâu:** khi trò chuyện, ở quán; tin có thể đã cũ.
- **Mục đích:** Đưa tin về thế giới qua miệng người, đúng tính cách người kể (tham thì nhắc lợi, nhút nhát thì sợ, đa nghi thì «chưa chắc»).
- **Mỗi khoá tối thiểu:** 4 câu ở mục chung (`khi` rỗng).
- **Cờ dùng được trong `khi` (`co.<cờ>`):** `hon_loan`, `chien_gan`, `thu_hoan`.
- **Thêm:** Mỗi khoá: mục chung + mục cho `ta.da_nghi` (kể kèm nghi ngờ), `ta.nhat_gan` (sợ), `ta.tham` hoặc `ta.co_hoi` (nhắc lợi), `ta.to_mo` (hỏi thêm). Tổng khoảng 150 câu.

## Khoá
| Khoá | Khi nào dùng |
|---|---|
| `tin.thu_tran` | {thu} tràn về {nut} |
| `tin.cuop_duong` | cướp trên đường tới {nut_ke} |
| `tin.thu_linh_chet` | {nguoi} của {the_luc} chết |
| `tin.doi_thue` | {nut} tăng / giảm thuế |
| `tin.dai_hoi` | {su_kien} sắp mở |
| `tin.bi_canh` | bí cảnh xuất hiện |
| `tin.gia_tang` | giá {mon} tăng |
| `tin.gia_giam` | giá {mon} giảm |
| `tin.mat_mua` | mất mùa |
| `tin.chien` | {the_luc} sắp đánh nhau |
| `tin.ve_ban` | kể lại việc người chơi đã làm (`{ten_ban}`) |
| `tin.thu_vuong` | thú vương bị hạ / xuất hiện |
| `tin.cao_thi` | cáo thị mới ở {nut} |

## Câu mẫu tốt

- Nghe nói {thu} đã xuống tới {nut}, cắn chết hai con trâu.
- Người ta đồn thế, chứ {toi} chưa thấy tận mắt.
- Giá {mon} lên rồi. Ai còn trong kho là phát tài.
- Ai đó tên {ten_ban} mới hạ được con thú ở bãi sau. Có phải {ban} không?

## Câu mẫu xấu (đừng viết thế này)

- Sự kiện TH-01 đã được kích hoạt. (cơ chế)
- Tin chính xác 100 %: … (số)

## Kiểm trước khi nộp
Danh sách ở 00 §9, rồi chạy:
```
node tools/he/x28_kiem_loi.js the_gioi/du_lieu/loi/vi/C08.json
```
