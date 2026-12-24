# Ghi chú bước 4.2 (the_gioi/173 O2: §4.2, §4.4, §4.6) — người chơi đi từng ô ở bản thử Đại Dực

Chỉ có ở `?dd=1`. Tắt: `?dio=0` (hoặc `?o=0`) → đi theo nút như trước; bản đồ đầy đủ không có gì đổi.

## File
| File | Việc |
|---|---|
| `demo/he/di_theo_o.js` | mới, `DIO`: vị trí, một bước, tìm đường, tự đi, trạm / tắc / cổng, sương mù ô, khoá việc ở nơi khi ở ngoài đường |
| `demo/ui/ban_do_o.js` | mới, `BDO`: màn bản đồ ô (canvas 2D), không có luật nào ở đây |
| `demo/demo.js` `di()` | nhận `DIO.vao` (vào nút bằng ô): bỏ kiểm nút kề, cổng ra, rời nút vì đã làm lúc rời |
| `demo/he/duong.js` | tách `DG.quaTram(ds, cach, k, to)` dùng chung cho bấm nút và đi ô; bảng trạm biết «đang đứng ở ô» |
| `demo/he/cong_chan.js`, `so_cho.js`, `moi_nguy.js`, `sinh_hoat.js` | đang ở ngoài đường: cổng cho qua thì bước tiếp; không cùng nơi với ai; vắng lúc gom phu; không giảm giá nhà |
| `demo/ui/ban_do_moi.js`, `demo/dd/dan_dat.js` | nút «Bản đồ ô», dấu «bạn» đúng ô; bảng mục tiêu ở ngoài đường thì đi bằng ô |
| `the_gioi/du_lieu/loi/vi/khung.json` → `demo/data_loi.js` | khoá `o.*` |
| `demo/canh_thu.js` | cảnh `o_gan`, `o_xa` (nhóm «Bản đồ ô (4.2)») |
| `tools/test/ca.js`, `kiem_duet.js` | ca `dot42` |

## Cơ chế
- **Vị trí.** `S.o = { o: ô, tu: nút vừa rời, c: [b, k] | null }` chỉ có khi ở NGOÀI nút; ở trong nút thì ô suy từ `S.node`, nên bản lưu cũ, dịch chuyển, bị giải đi đều tự đúng. `S.o_den` ô đích, `S.o_qua` trạm đã qua, `S.os` sương mù.
- **Ở ô hoang**: `S.node` giữ nút vừa rời, `S.dd = 'hub'`, cờ `DIO.ngoai()`. Không gán nút gần nhất (sương mù sẽ ghi «đã đến» sai), không tạo nút giả (NPC, truy sát, tin tra theo nút sẽ hỏng). Việc ở nơi, vào địa điểm, gặp NPC, mô phỏng, mua bán trong ngăn kéo đều bị khoá, có câu lý do.
- **Giờ**: chỉ từ `OBD.buoc / gioO / boDo`. Theo cạnh = giờ NPC; băng tự do = theo địa hình; rời cạnh giữa chừng thì bù `boDo`, nên tổng bằng đi tự do từ đầu. Đi hết cạnh bằng ô tốn đúng bằng bấm nút.
- **Hết tinh lực**: dừng tại ô, không lấn tháng sau. Sang tháng ở ô hoang thì không ai tìm tới, không gieo sự kiện (tạm, chờ 4.3).
- **Tắc**: không vào được cạnh tắc; đã lên cạnh từ trước thì đi nốt được, như NPC. Đường dự kiến tự tránh và báo.
- **Trạm**: ở ô giữa cạnh, hỏi một lần khi sắp bước vào. Băng ngoài đường trong 1 ô quanh trạm tính là lẻn, dùng luật lẻn có sẵn. **Cổng ra** hỏi lúc rời nút, cổng vào lúc vào nút.
- **Vào nút** = `di()` cũ, chạy đúng một lần. Ra một ô rồi quay lại đúng nút vừa rời thì không gieo sự kiện lần nữa (tránh bước ra bước vào để kiếm sự kiện).
- **Sương mù ô**: đang thấy 4 ô, đứng ở núi 6 ô (≈ 50 / 75 km, bằng 2 / 3 ô 25 km của 173; tạm); nhớ; chưa biết. Lưu 1 bit mỗi ô, ≈ 1,7 KB. Ô chưa biết khi tìm đường tính giờ đoán chung (`DIO.CF.cho` = 2,5, tạm), không để lộ địa hình; bước tới mới biết, là nước sâu thì tự tìm lại đường.
- **Màn hình**: 4 cỡ ô 20 / 30 / 40 / 54 điểm ảnh thật (mặc định 40). Dừng giữa đường hay đi lẻ một ô đều tự lưu.

## Chỗ móc cho 4.3–4.5
- `DIO.moc.push(f)`: gọi sau mỗi ô, `f({ tu, o, gio, canh, nut, duong })`; trả `{ t: 'câu' }` hoặc `true` thì chuyến dừng (4.3 gặp chuyện, 4.5 gặp NPC trên đường).
- `DIO.o()`, `DIO.ngoai()`, `DIO.lop()` (0 chưa biết, 1 nhớ, 2 đang thấy), `DIO.nutO(i)`, `OBD.dia(i)` cho 4.4 (tài nguyên, ổ thú); vẽ thêm trong hàm `ve` của `ban_do_o.js`, trước đoạn «đường».
- 4.3 cần gỡ phần «không ai tìm tới khi ở ô hoang» trong `di_theo_o.js` khi đã có luật gặp ở ô.

## Test case
Chạy: `node tools/test/ca.js dot42 '?dd=1' 0` (làng 0–3), bản tắt `'?dd=1&dio=0'`, `'?dd=1&o=0'`, `'' 3`. Bấm tay: `thu.html`, nhóm «Bản đồ ô (4.2)».

| Làm gì | Mong đợi | Kiểm |
|---|---|---|
| Đi 46 cạnh × 2 chiều bằng từng ô | giờ bằng cách bấm nút | ✅ ca |
| Rẽ khỏi đường giữa chừng | tổng giờ bằng đi tự do từ đầu | ✅ ca |
| Tự đi tới 28 nơi, biết và chưa biết bản đồ | tới được; giờ báo trước đúng khi không qua ô lạ | ✅ ca |
| Vào nút bằng ô | tin, cổng, rời nút, sự kiện chạy đúng một lần | ✅ ca |
| Hết tinh lực, lưu, nạp, đi tiếp | y như chạy thẳng | ✅ ca + trình duyệt (F5 giữa đường) |
| Cạnh tắc; mọi cạnh tắc | tránh; không đi được | ✅ ca |
| Trạm: nộp, lẻn, lui, né ngoài đường | hỏi một lần, đúng ô | ✅ ca; nộp ✅ trình duyệt |
| Cổng ra | giữ, cho qua thì đi tiếp | ✅ ca |
| Mô phỏng, bản sao | không lệch vị trí, sương mù | ✅ ca |
| Chuột, kéo, phím mũi tên, S, Enter, bản đồ lớn, chú giải | đúng như ghi trên màn | ✅ trình duyệt 1024×620 và 812×375 |
| Cuộn đổi cỡ; chụm hai ngón | đổi mức quanh chỗ chạm | ◐ cuộn đã thử, chụm chưa |
| Người dùng tự chơi hai cảnh | | ⬜ |

## Chỗ hở
- Né trạm từ 2 ô trở lên thì không bị xét. Đèo tắc vẫn vòng được qua núi bên cạnh (chậm hơn).
- Khu mở trong ván (khu ẩn) không có chuỗi ô, nên tới đó là đi tự do, giờ khác cách bấm nút.
- Truy sát, đòi nợ tạm hoãn khi đang ở ô hoang (chờ 4.3): có thể trốn ngoài đường. Tin hằng tháng vẫn theo nút vừa rời.
- Rời cạnh giữa chừng trả phần bù `boDo` dồn vào một bước; chưa đo mức lớn nhất.
- Có cạnh thẳng chậm hơn đi vòng, vd Nhạn Đài Thôn → Dực Kinh 7,29 giờ, qua Gò Nhạn Đài 7,07 giờ. Do số km cạnh có sẵn; đường tự tìm sẽ chọn đi vòng.
- Màn 812×375: chữ tinh lực / máu / bạc trên thanh đầu đè nhau (thanh cũ, không thuộc bước này).
- Máy chủ `python -m http.server` đôi khi từ chối kết nối lúc trang tải nhiều script: báo «… is not defined» thì tải lại trang.
