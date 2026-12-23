# C09 — Cáo thị và tiếng dân về chính sách nơi chốn

> Bản giao việc cho người viết (AI máy nhà / AI miễn phí). **Đọc kèm `00-quy-uoc-chung.md`.** Sinh bởi `tools/he/x28_loi_giao_viec.py`, đừng sửa tay (sửa ở script rồi chạy lại). Mọi khoá, số câu: TẠM.

## Việc cần làm
Viết file `the_gioi/du_lieu/loi/vi/C09.json` theo định dạng ở 00 §2, `"cum": "C09"`.

- **Ai nói:** Cáo thị: giọng văn bản quan; tiếng dân: NPC nói.
- **Hiện ở đâu:** cổng, chợ, quán khi một thanh chính sách nơi đó đổi (`164`); tiếng dân khi trò chuyện.
- **Mục đích:** Cho người chơi biết chính sách vừa đổi và dân nghĩ gì; cáo thị trang trọng, tiếng dân đời thường.
- **Mỗi khoá tối thiểu:** 3 câu ở mục chung (`khi` rỗng).
- **Cờ dùng được trong `khi` (`co.<cờ>`):** `thue_nang`, `cua_gat`, `hon_loan`, `doi_kem`.
- **Thêm:** `cao_thi.*`: giọng cáo thị (mở đầu kiểu «Phụng lệnh…», «Nay…»), không `{toi}`/`{ban}`. `dan.*`: lời NPC. Tổng khoảng 120 câu.

## Khoá
| Khoá | Khi nào dùng |
|---|---|
| `cao_thi.thue.tang` | tăng thuế |
| `cao_thi.thue.giam` | giảm thuế |
| `cao_thi.cua.gat` | siết cửa, cần giấy |
| `cao_thi.cua.mo` | nới cửa |
| `cao_thi.vo.cam` | cấm đánh nhau trong nơi |
| `cao_thi.vo.dai_dau` | mở đài đấu có luật |
| `cao_thi.hang.cam` | cấm buôn {mon} |
| `cao_thi.gioi_nghiem` | giới nghiêm |
| `cao_thi.treo_thuong` | treo thưởng diệt {thu} / bắt {nguoi} |
| `cao_thi.tuyen_nguoi` | tuyển người |
| `cao_thi.cuu_doi` | phát chẩn |
| `dan.than_phien.thue` | dân kêu thuế |
| `dan.than_phien.cua` | dân kêu cửa gắt |
| `dan.khen` | dân khen người đứng đầu |
| `dan.kien_nghi` | rủ nhau kiến nghị |

## Câu mẫu tốt

- Phụng lệnh trấn trưởng: kể từ đầu tháng, mỗi sạp nộp thêm {gia} tiền chợ.
- Nay ban lệnh: người ngoài vào {nut} phải trình giấy thông hành.
- Thuế thế này thì bán con mà nộp à?
- Người đứng đầu năm nay được, có cháo phát mỗi sáng.

## Câu mẫu xấu (đừng viết thế này)

- Thanh thuế tăng từ 50 lên 60. (số, cơ chế)

## Kiểm trước khi nộp
Danh sách ở 00 §9, rồi chạy:
```
node tools/he/x28_kiem_loi.js the_gioi/du_lieu/loi/vi/C09.json
```
