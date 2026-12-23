# C07 — Lời đáp hành động theo cờ

> Bản giao việc cho người viết (AI máy nhà / AI miễn phí). **Đọc kèm `00-quy-uoc-chung.md`.** Sinh bởi `tools/he/x28_loi_giao_viec.py`, đừng sửa tay (sửa ở script rồi chạy lại). Mọi khoá, số câu: TẠM.

## Việc cần làm
Viết file `the_gioi/du_lieu/loi/vi/C07.json` theo định dạng ở 00 §2, `"cum": "C07"`.

- **Ai nói:** Người kể (giọng dẫn truyện, ngôi thứ hai gọi người chơi là «bạn» không cần biến; không tính cách).
- **Hiện ở đâu:** nhật ký khi người chơi làm một nhánh hành động hiện theo tình hình (`165` §3.5).
- **Mục đích:** Kể kết quả đúng nhánh; nhánh «xấu» (hôi của, cướp ngục) giữ giọng khách quan, không khuyến khích.
- **Mỗi khoá tối thiểu:** 3 câu ở mục chung (`khi` rỗng).
- **Cờ dùng được trong `khi` (`co.<cờ>`):** `het_cho`, `hon_loan`, `thu_hoan`, `cua_gat`, `thue_nang`, `phien_cho`, `le_hoi`, `doi_kem`, `chien_gan`, `song`, `mo`, `suoi_nong`, `han_dam`, `thac`, `dam`.
- **Thêm:** Mỗi khoá: câu kết quả tốt và câu kết quả xấu (ghi rõ trong `ghi_chu`: `tot` / `xau`), ít nhất 3 mỗi loại. Tổng khoảng 220 câu.

## Khoá
| Khoá | Khi nào dùng |
|---|---|
| `hd.nghi_dem.chuong_ngua` | ngủ chuồng ngựa |
| `hd.nghi_dem.tra_gap_doi` | trả gấp đôi giành phòng |
| `hd.nghi_dem.ngu_nho` | ngủ nhờ nhà dân |
| `hd.nghi_dem.ham_quan` | trốn trong hầm quán |
| `hd.loan.hoi_cua` | hôi của |
| `hd.loan.dep_loan` | giúp dẹp loạn |
| `hd.loan.lanh_nan` | lánh nạn |
| `hd.loan.bao_ke` | bảo kê thương nhân |
| `hd.cho.dat_hang` | đặt hàng trước |
| `hd.cho.buon_lau` | buôn lậu ngoài cổng |
| `hd.cho.mua_chui` | mua chui |
| `hd.cho.bay_sap` | bày sạp bán |
| `hd.cho.phat_chan` | phát chẩn |
| `hd.cong.xin_giay` | xin giấy thông hành |
| `hd.cong.hoi_lo` | hối lộ lính gác |
| `hd.cong.len_tuong` | lẻn qua tường |
| `hd.cong.cai_trang` | cải trang |
| `hd.thu.nhan_thuong` | nhận thưởng tiễu thú |
| `hd.thu.dung_rao` | dựng rào cùng dân |
| `hd.song.thue_do` | thuê đò |
| `hd.song.danh_ca` | đánh cá |
| `hd.song.dai_cat` | đãi cát |
| `hd.dia.ngam_suoi` | ngâm suối nóng |
| `hd.dia.ngoi_han_dam` | ngồi hàn đàm |
| `hd.dia.nen_kinh_thac` | nén kình dưới thác |
| `hd.mo.lam_phu` | làm phu mỏ |
| `hd.mo.mua_quang` | mua quặng tận mỏ |
| `hd.dam.hai_lau` | hái lau, bắt ếch |
| `hd.chinh.dua_thu_hoa_giai` | đưa thư hoà giải |
| `hd.chinh.kien_nghi` | kiến nghị cùng dân |
| `hd.chien.tong_quan` | tòng quân |
| `hd.lao.tham_tu` | thăm tù |
| `hd.lao.chuoc_nguoi` | chuộc người |
| `hd.lao.cuop_nguc` | cướp ngục |

## Câu mẫu tốt

- (tốt) Chuồng ngựa hôi, nhưng rơm khô và ấm; bạn ngủ một mạch tới sáng.
- (xấu) Sáng ra, túi tiền bên hông đã nhẹ đi.
- (tốt) Lính gác liếc quanh rồi đút bạc vào tay áo, đứng nghiêng sang một bên.
- (xấu) Lính gác cười khẩy, gọi thêm hai người tới.
- (tốt) Nước suối nóng thấm vào kinh mạch, người nhẹ hẳn.

## Câu mẫu xấu (đừng viết thế này)

- Bạn hôi của thành công, thật tuyệt! (khuyến khích việc xấu)
- Bạn nhận +5 an ninh. (số, cơ chế)

## Kiểm trước khi nộp
Danh sách ở 00 §9, rồi chạy:
```
node tools/he/x28_kiem_loi.js the_gioi/du_lieu/loi/vi/C07.json
```
