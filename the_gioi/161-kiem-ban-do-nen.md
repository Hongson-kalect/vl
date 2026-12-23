# 161 — Kiểm bản đồ nền: đã chốt chưa, thiếu gì (2026-12-21)

> **Trạng thái: ĐÃ CHỐT 2026-12-21** (người dùng: «Cứ làm theo đề xuất»: 3 câu §6 theo (a), ghi ở `CAN-DUYET-LAI.md`); 7a đã làm ở `162`. Viết trên Claude Duet theo câu hỏi người dùng 2026-12-21: «Trước đó bạn xem bản đồ nền chốt được chưa? Bao gồm cả núi, sông, biển, nơi cực hàn, núi lửa, các khu rừng…». Đo bằng `node` / Python từ `demo/data.js`, `demo/dd/dai_duc.js`, `the_gioi/ban_do/dia_hinh_id.png` (mặt nạ sinh thái 2048×2048), `du_lieu/dia_hinh.json`, `tools/anh/t168_dia_hinh.py`.

## 1. Kết luận
**Bản đồ nền chưa chốt.** `58` (địa hình) ghi «ĐỀ XUẤT, chưa duyệt», `dia_hinh.json` ghi «DE XUAT chua duyet»; hai câu ở `58` §4 (đồng ý quy hoạch, hướng vẽ) chưa có trả lời. Mặt nạ vẽ cho đồ thị cũ 48 nút (2026-11-21); 162 nút sinh sau không đọc mặt nạ, nhãn môi trường của chúng là nhãn chung.

## 2. Đang có
- **Cả thế giới** (mặt nạ, 17 loại): biển sâu, biển nông, đồng bằng, thảo nguyên, rừng ôn đới, rừng rậm chướng khí, núi, núi tuyết, băng nguyên cực Bắc, sa mạc, hoang mạc đá, ốc đảo, **núi lửa** (Hỏa Diệm Sơn ở Sa Đà, 2 miệng núi lửa phía nam, mạch dung nham, đỉnh lửa Bồng Lai), đầm lầy độc, hồ, đảo, san hô. **Sông chỉ có 3 đường** vẽ như dải hồ: Hoàng Thủy (Đại Dực), Trường Vân Giang, Hắc Thủy (Vân Thủy).
- **Đại Dực** (vùng gần nút Đại Dực nhất): đồng bằng 51 %, núi 18 %, hoang mạc 13 %, thảo nguyên 6 %, rừng 4 %, hồ 3 %, ốc đảo 1 %, núi lửa 0,4 %. Một sông (Hoàng Thủy), một khối rừng (Thần Mộc), không có bờ biển, không có đầm, không có núi tuyết.

## 3. Lệch và thiếu
- **Hai bản đồ Đại Dực:** bản đầy đủ (58 nút, 56 nơi có người) và **bản thử `?dd=1`** (`106`, người dùng chốt 2026-12-04 «giảm mạnh số nút, tăng chất… thử trọn ở Đại Dực»): 29 nút, 19 nơi có người. **Các số trong `157` và `159` §3.7–3.8 đo trên bản đầy đủ.** Trên bản thử: cạnh trung vị **235 km** (bản đầy đủ 97 km), từ nơi có người tới vùng thú gần nhất trung vị **120 km** (bản đầy đủ 335 km; 4 vùng săn đầu game ở 60 km).
- **Nút nằm trên đất gì (bản thử, 19 nơi có người):** 12 nơi trên đồng bằng thuần; chỉ Dực Kinh gần sông (56 km tới Hoàng Thủy); không nơi nào ven hồ, ven biển; chỉ Hắc Phong Trại trong rừng.
- **Nhãn nút trái mặt nạ:** Rừng Thần Mộc (VY-14) nằm trên núi chứ không trên rừng; Hạo Nhạc Kiếm Phái ghi «núi, rừng» nhưng nằm trên đồng bằng; Phong Bình Trấn ghi «đồng bằng, đường» nhưng nằm trong hoang mạc; Hạc Tuyền Trấn nằm trên núi; Thiền Sơn Tự nằm trên thảo nguyên.
- **Thiếu cho các đặc tả sau:** suối nóng, hàn đàm, thác, mỏ (cần cho `160`); nhánh sông, hồ, đầm (cần cho nghề, đường thuỷ W3a, linh địa Thủy); một nơi hỏa trong nước (hiện chỉ có Hẻm Nham Hỏa ở biên).

## 4. Phần nào dựa vào bản đồ nền
| Đặc tả | Dựa vào | Mức |
|---|---|---|
| `154` khung sự kiện, `156` thế lực, `158` nơi ẩn | gần như không | làm tiếp được |
| `155` tài nguyên | điểm tài nguyên theo địa hình | vừa |
| `157` yêu thú | ổ đặt theo địa hình; số ổ và khoảng cách đo trên bản đầy đủ | cao: đo lại |
| `159` §3.7–3.8 | địa hình thật, nghề, an ninh cạnh, điểm dừng | cao |
| `160` | linh địa năm hành, suối, thác, mỏ | cao |
| W3a (đã code) | đường thuỷ / đèo suy từ bến tàu và môi trường nút | vừa: kiểm lại khi đổi nhãn |

## 5. Đề xuất: làm **bước 7a** (bản đồ nền Đại Dực) trước 157 Y1, 159 D1, 160
1. Chốt bản đồ nào là nền (§6 câu 1).
2. Vẽ lại mặt nạ phần Đại Dực chi tiết hơn bằng `t168` (thủ tục, tất định): thêm 2–3 nhánh sông của Hoàng Thủy, 1–2 hồ, đầm ven sông, dải rừng và đồi, suối nóng / hàn đàm, thác, vài mỏ, một nơi hỏa; giữ ranh 7 nước. Ra ảnh để duyệt.
3. Script đọc mặt nạ gán **nhãn địa hình** cho từng nút (thay nhãn chung), sửa các nút lệch §3; kiểm lại loại đường W3a.
4. Rồi mới đặt ổ thú (`157`), bản sắc nút (`159` §3.7), linh địa (`160`).
`154`, `156`, `158` và phần code không đụng bản đồ vẫn làm song song được.

## 6. Cần người làm game quyết
1. **Bản đồ nào là nền cho Đại Dực từ giờ:** (a) **đề xuất:** bản thử `?dd=1` (29 nút), vì bạn đã chốt «giảm nút, tăng chất»; mình đo lại `157` và `159` theo bản này; (b) bản đầy đủ 58 nút.
2. **Đưa bước 7a lên trước:** (a) **đề xuất:** có, trước 157 Y1, 159 D1, 160; (b) giữ thứ tự cũ, sửa sau.
3. **Mức chi tiết địa hình Đại Dực:** (a) **đề xuất:** vẽ lại mặt nạ Đại Dực chi tiết (sông nhánh, hồ, đầm, rừng, đồi, suối, thác, mỏ, nơi hỏa), bạn duyệt bằng ảnh; (b) giữ mặt nạ hiện tại, chỉ sửa nhãn nút.
