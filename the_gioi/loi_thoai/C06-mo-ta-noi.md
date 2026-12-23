# C06 — Mô tả nơi (19 nơi bản thử Đại Dực)

> Bản giao việc cho người viết (AI máy nhà / AI miễn phí). **Đọc kèm `00-quy-uoc-chung.md`.** Sinh bởi `tools/he/x28_loi_giao_viec.py`, đừng sửa tay (sửa ở script rồi chạy lại). Mọi khoá, số câu: TẠM.

## Việc cần làm
Viết file `the_gioi/du_lieu/loi/vi/C06.json` theo định dạng ở 00 §2, `"cum": "C06"`.

- **Ai nói:** Người kể (giọng dẫn truyện, ngôi thứ hai gọi người chơi là «bạn» không cần biến; không tính cách).
- **Hiện ở đâu:** thẻ nút khi người chơi tới hoặc mở bản đồ; đổi theo tình hình.
- **Mục đích:** Cho mỗi nơi một **bản sắc** dễ nhớ (địa hình, nghề, đặc sản, chuyện đang âm ỉ), và cho thấy nơi đó đang yên hay đang loạn.
- **Mỗi khoá tối thiểu:** 2 câu ở mục chung (`khi` rỗng).
- **Cờ dùng được trong `khi` (`co.<cờ>`):** `yen`, `bat_on`, `hon_loan`, `le_hoi`, `phien_cho`, `thu_hoan`, `doi_kem`.
- **Thêm:** Mỗi nơi: 1 mục chung (khi rỗng, 2–3 câu biến thể) + 1 mục cho mỗi cờ hợp với nơi đó (ít nhất `co.hon_loan`, `co.le_hoi` hoặc `co.phien_cho`, `co.thu_hoan` nếu gần thú). Tổng khoảng 250 câu. Tên riêng trong bảng là tên trong game, dùng được.

## Khoá
| Khoá | Khi nào dùng |
|---|---|
| `noi.duc_kinh` | Dực Kinh: kinh đô ven sông Hoàng Thủy; quan lại, buôn bán; cửa có kiểm; các phe trong triều và tổ chức ngầm giành ảnh hưởng |
| `noi.hac_duong` | Hạc Dương Cổ Thành: thành cổ buôn dược (linh chi, nhân sâm), cạnh Hồ Hạc Dương, rừng sườn tây; bang thổ phỉ ăn chia trong thành |
| `noi.lac_nhan` | Lạc Nhạn Trấn: bến thuyền Nguyệt Giang; cá sông; bốn phe giành bến |
| `noi.hac_tuyen` | Hạc Tuyền Trấn: trấn trên đồi, suối nóng; thuốc ngâm; võ quán giữ trật tự; người man tộc qua lại |
| `noi.phong_binh` | Phong Bình Trấn: rìa cổ mộ hoang, suối Phong Bình; rượu thuốc, mật ong; hào tộc Chu Thị đặt giá |
| `noi.kim_dai` | Kim Đài Trấn: mỏ đồng của Lý Thị trên đồi; người ngoài không được vào mỏ |
| `noi.cuc_khau` | Cúc Khẩu Trấn: ngã sông Hà Bình Giang; đò, dược quý; bang thu tiền đò |
| `noi.nhan_dai` | Nhạn Đài Thôn: làng ven Hồ Nhạn Đài, cạnh Gò Nhạn Đài; đánh cá, săn gò; «đảng làng» thổ phỉ |
| `noi.hanh_lo` | Hạnh Lộ Trang: làng săn cạnh Đầm Hạnh Lộ; đội săn thú; mỏ bạc gần đầm |
| `noi.thanh_ly` | Thanh Lý Xóm: xóm quặng ven Hà Bình Giang, gần địa hoả; Cát Gia Trang giữ quặng |
| `noi.nguyet_ly` | Nguyệt Lý Thôn: làng trồng thuốc ven Nguyệt Giang, cạnh Bãi Lau; thú bãi lau hay phá ruộng |
| `noi.ha_binh_lo_duc` | Hà Bình Lò Đúc Thẩm Gia: lò đúc bên địa hoả, khói suốt ngày; cần quặng làng bên |
| `noi.hao_nhac` | Hạo Nhạc Kiếm Phái: kiếm phái trên núi Hạo Nhạc |
| `noi.thien_son` | Thiền Sơn Tự: chùa trên núi, có hàn đàm |
| `noi.thach_hanh` | Thạch Hành Sơn Mặc Lũy: lũy cơ quan trên núi đá, cạnh mỏ sắt |
| `noi.tung_trung` | Tùng Trung Sơn Môn: sơn môn trong bồn núi thông, có thác và mỏ đá |
| `noi.vo_anh_cac` | Vô Ảnh Các: hắc thị, hàng cấm và tin |
| `noi.hac_phong_trai` | Hắc Phong Trại: sào huyệt trong rừng, chỗ giấu kẻ truy nã |
| `noi.khuyet_mon` | Khuyết Môn Tử Vong Cốc: cấm địa trung lập cạnh cổ chiến trường; giao dịch ngầm giữa các nước |

## Câu mẫu tốt

- Dực Kinh: tường thành xám chạy dọc sông Hoàng Thủy, thuyền chở lúa nối nhau vào bến.
- Lò đúc Thẩm Gia đỏ lửa cả đêm, mùi sắt nung theo gió bay sang tận xóm bên.
- (cờ hỗn loạn) Cửa hàng ở Lạc Nhạn đóng im, bến vắng thuyền, chỉ còn mấy gã cầm gậy đi lại.
- (cờ phiên chợ) Phiên chợ Cúc Khẩu, đò chở hàng chen kín ngã sông.

## Câu mẫu xấu (đừng viết thế này)

- Đây là thành phố lớn với dân số 10.000 người. (số, hiện đại)
- Nơi này đẹp và thú vị. (rỗng)
- Hạc Tuyền là trấn có suối nóng giúp tăng 30 % tốc độ tu luyện. (cơ chế)

## Kiểm trước khi nộp
Danh sách ở 00 §9, rồi chạy:
```
node tools/he/x28_kiem_loi.js the_gioi/du_lieu/loi/vi/C06.json
```
