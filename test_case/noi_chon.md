# Test case: nơi chốn, cờ, hành động (`165`, `159`)

## 1.1 — Bộ cờ + dọn hành động chết (2026-12-23)
Code: `demo/he/co_dich.js` (từ vựng + bộ dịch, dùng chung với `tools/he/x03`), `demo/he/co.js` (tính cờ), `tools/he/x03`, `x05`, `demo/ui/noi_canh.js`.
Chạy: `node tools/test/ca.js dot11 '?dd=1' 0` (thêm `BANG=1` để in bảng cờ). Trong console game: `CO.bang(S.node)`, `CO.xet('yen && !tung_tung')`.

| Làm gì | Mong đợi | Đã kiểm |
|---|---|---|
| Dịch biểu thức (ưu tiên, ngoặc, số, pha sự kiện) | Đúng giá trị; viết sai hoặc cờ lạ thì báo lỗi | ✅ ca `dot11` |
| Tính cờ mọi nút hai lần | Không đổi thế giới, ra y hệt | ✅ |
| So cờ với số thật (an ninh, địa hình, mùa) | Khớp ở mọi nơi có dân, bản thử và bản đầy đủ | ✅ |
| Hạ an ninh, rút cạn kho lương, khôi phục thế giới | Cờ đổi theo, khôi phục thì về theo | ✅ |
| Cờ của hệ chưa làm (chính sách, sự kiện, tình hình nơi) | Tắt, bật khi hệ đó đăng ký bằng `CO.nguon` | ✅ |
| Vào từng nơi, từng tab nội cảnh | Không còn nút «Chưa có tác dụng» | ✅ ca + bấm giao diện |
| Nút mới nối: mua dược / khoáng, bán nguyên liệu, bảng nhiệm vụ, hái thuốc, thu nguyên liệu | Bấm chạy, không lỗi JS | ✅ bấm giao diện |
| Biểu thức cờ sai trong JSON | x03 báo lỗi lúc xuất | ◐ hàm báo lỗi đã test; chưa hành động nào dùng khuôn mới (1.2) |
| Người dùng chơi thử | | ⬜ |

### Bảng 19 nơi bản thử (đầu ván, làng 0, người ngoài)
| Nơi | An ninh / phồn thịnh | Cờ đang bật | Số nơi | Số việc | Nơi trống |
|---|---|---|---|---|---|
| Dực Kinh Hoàng Thành | 80 / 84 | `yen giau do_thi dong_bang song xuan` | 33 | 64 | 8 |
| Hạc Dương Cổ Thành | 72 / 78 | `yen giau do_thi dong_bang nui ho xuan` | 22 | 65 | 3 |
| Lạc Nhạn Trấn | 88 / 91 | `yen giau do_thi dong_bang song xuan` | 25 | 52 | 7 |
| Hạc Tuyền Trấn | 80 / 84 | `yen giau dong_bang nui duong_lon suoi_nong xuan` | 16 | 55 | 1 |
| Phong Bình Trấn | 85 / 88 | `yen giau dong_bang hoang_mac song duong_lon xuan` | 20 | 52 | 3 |
| Kim Đài Trấn | 80 / 84 | `yen giau dong_bang duong_lon mo xuan` | 14 | 36 | 3 |
| Cúc Khẩu Trấn | 85 / 88 | `yen giau dong_bang song duong_lon xuan` | 14 | 41 | 3 |
| Nhạn Đài Thôn | 94 / 95 | `yen giau dong_bang rung ho xuan` | 11 | 48 | 0 |
| Hạnh Lộ Trang | 83 / 86 | `yen giau dong_bang rung dam xuan` | 11 | 41 | 1 |
| Thanh Lý Xóm | 85 / 88 | `yen giau dong_bang rung song dia_hoa xuan` | 9 | 31 | 0 |
| Nguyệt Lý Thôn | 83 / 87 | `yen giau dong_bang rung song xuan` | 10 | 35 | 1 |
| Hạo Nhạc Kiếm Phái | 79 / 83 | `yen giau rung nui xuan tac` | 27 | 39 | 7 |
| Thiền Sơn Tự | 73 / 79 | `yen giau rung nui han_dam xuan` | 23 | 40 | 6 |
| Thạch Hành Sơn Mặc Lũy | 75 / 80 | `yen giau rung nui mo xuan tac` | 16 | 24 | 6 |
| Tùng Trung Sơn Môn | 77 / 82 | `yen giau rung nui mo thac xuan` | 16 | 26 | 6 |
| Hà Bình Lò Đúc Thẩm Gia | 70 / 76 | `yen giau do_thi dong_bang hoang_mac song dia_hoa xuan` | 14 | 30 | 5 |
| Vô Ảnh Các (Hắc Thị) | 40 / 52 | `bat_on dong_bang rung nui hang hoang_mac xuan` | 10 | 14 | 4 |
| Hắc Phong Trại | 60 / 68 | `giau rung nui hang xuan` | 11 | 16 | 4 |
| Khuyết Môn Tử Vong Cốc | 52 / 62 | `rung nui hang hoang_mac xuan tac` | 17 | 28 | 0 |

### Hạn chế đã biết
- `yen` bật ở 16 / 19 nơi, `giau` ở 17–18 / 19, gần như không đổi sau 2 năm: các cờ này chưa làm nơi này khác nơi kia. Ngưỡng ở `CO.CF` là số tạm (an ninh theo `165`), chỉnh sau khi có chính sách (1.5).
- 68 / 361 nơi trống với người ngoài. Người trong môn vào thì cả 68 chỉ có thêm nút chung «Việc trong môn», không nơi nào có việc riêng → 1.2 phải lấp đủ 68.
- Chưa có nguồn, luôn tắt: `phi_hoanh`, `phien_cho`, `le_hoi`, `thu_hoan`, `dich`, `chien_gan`, cờ chính sách, sự kiện, nơi, và `co_danh` / `biet_noi:` / `quen:` / `manh_moi:` (bước làm ghi trong `CO.TU`).
