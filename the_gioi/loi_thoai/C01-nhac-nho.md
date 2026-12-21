# C01 — Nhắc nhở

> Bản giao việc cho người viết (AI máy nhà / AI miễn phí). **Đọc kèm `00-quy-uoc-chung.md`.** Sinh bởi `tools/he/x28_loi_giao_viec.py`, đừng sửa tay (sửa ở script rồi chạy lại). Mọi khoá, số câu: TẠM.

## Việc cần làm
Viết file `the_gioi/du_lieu/loi/vi/C01.json` theo định dạng ở 00 §2, `"cum": "C01"`.

- **Ai nói:** Người kể (giọng dẫn truyện, ngôi thứ hai gọi người chơi là «bạn» không cần biến; không tính cách).
- **Hiện ở đâu:** dòng nhật ký, thông báo nhỏ khi một trạng thái của nhân vật hoặc thế giới vừa đổi.
- **Mục đích:** Báo cho người chơi biết điều cần để ý, **không hiện số**, không giải thích cơ chế; gợi việc nên làm khi tự nhiên.
- **Mỗi khoá tối thiểu:** 4 câu ở mục chung (`khi` rỗng).
- **Cờ dùng được trong `khi` (`co.<cờ>`):** `thu_hoan`, `hon_loan`, `cua_gat`, `thue_nang`, `le_hoi`, `phien_cho`.

## Khoá
| Khoá | Khi nào dùng |
|---|---|
| `nhac.doi.nhe` | bắt đầu đói |
| `nhac.doi.nang` | đói lả, sức giảm |
| `nhac.het_luong_thuc` | túi hết đồ ăn |
| `nhac.het_bac` | hết tiền |
| `nhac.no_den_han` | khoản nợ sắp tới hạn |
| `nhac.bi_thuong.nhe` | bị thương nhẹ |
| `nhac.bi_thuong.nang` | trọng thương |
| `nhac.tam_luc_can` | tâm lực cạn, khó tu |
| `nhac.tinh_luc_can` | mệt, hết sức đi lại trong tháng |
| `nhac.binh_canh` | tu hành chạm bình cảnh |
| `nhac.ban_bo` | vừa đạt bán bộ cảnh giới mới |
| `nhac.len_nac` | vừa lên một nấc |
| `nhac.tin_moi` | có tin mới nghe được |
| `nhac.thu_lan_toi` | thú dữ tràn về gần {nut} |
| `nhac.phi_gan` | có thổ phỉ quanh đây |
| `nhac.tac_duong` | đường tới {nut_ke} đang tắc (bão, tuyết) |
| `nhac.bi_truy_na` | bạn đang bị truy nã |
| `nhac.tui_day` | túi đầy |
| `nhac.do_sap_hong` | đồ ăn tươi sắp hỏng |
| `nhac.cao_thi_moi` | {nut} vừa dán cáo thị mới |
| `nhac.su_kien_sap_toi` | {su_kien} sắp diễn ra |
| `nhac.doi_mua` | sang {mua} |

## Câu mẫu tốt

- Bụng bắt đầu cồn cào.
- Túi lương khô đã trống trơn.
- Vết thương rỉ máu, nên tìm thầy thuốc.
- Chân khí đi tới đây thì nghẽn lại, như gặp vách đá.
- Nghe đâu {thu} đã tràn về gần {nut}.
- Đường sang {nut_ke} đang tắc vì bão.
- Cổng {nut} vừa dán cáo thị mới.
- Gió đã chuyển, trời sang {mua}.

## Câu mẫu xấu (đừng viết thế này)

- Thanh đói của bạn còn 20 %. (hiện số, nói cơ chế)
- Bạn ơi bạn đói rồi đó nha! (giọng trẻ con, hiện đại)
- Tâm lực < 10, hãy dùng đan. (số, lệnh)

## Kiểm trước khi nộp
Danh sách ở 00 §9, rồi chạy:
```
node tools/he/x28_kiem_loi.js the_gioi/du_lieu/loi/vi/C01.json
```
