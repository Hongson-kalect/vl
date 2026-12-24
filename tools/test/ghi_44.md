# Ghi chú bước 4.4 (O3 của the_gioi/173, §4.3, §4.7) — tài nguyên, ổ thú, nơi kín, cửa bí cảnh, điểm 7a trên ô

Chỉ có ở `?dd=1`. Tắt: `?och=0` → như 4.3 (riêng khu ẩn vẫn có ô thật, vì nằm trong `OBD`).

## Thiết kế ngắn
- Module `demo/he/o_chua.js` (`OCH`), nạp giữa `gap_chuyen.js` và `ui/ban_do_o.js`.
- Ô **chỉ là chỗ đứng**: trữ lượng, suất tháng, chủ, con đầu đàn vẫn ở nút. Ô tính lại được, không cất vào `S`. NPC không đổi.
- **Đặt chỗ**: quanh nút chủ 1–3 ô, theo hướng tọa độ sẵn có của điểm; chấm theo địa hình hợp loại, ngoài đường, đi bộ không quá xa. Điểm 7a dùng đúng tọa độ của 162. Cửa bí cảnh theo ván.
- **Làm tại ô** = gọi đúng hành động có sẵn (`ddChay`, `NTT.haiNg`, `DSAN.sanYt`, `DAUO.sanNg`) như đang đứng ở nơi hợp của nút chủ. Khác một điều: hái, đào chỉ tính đúng điểm đó, độ phủ 1. Ở nút không được làm thì ở ô cũng không.
- **Khớp giờ**: việc X giờ ở nút đã gồm đường ra và về. Tại ô, giờ vừa đi từ nút chủ được trừ vào công (việc luôn tốn ít nhất 1 giờ); phần chưa dùng trả lại khi về đúng nút đó. Mỗi quãng đi trừ một lần. Kết quả: ra – làm – về = X khi đường hai chiều ≤ X − 1 giờ; dài hơn thì trả phần dư. Đến từ nút khác thì không được trừ.
- **Biết mới thấy**: tài nguyên, ổ, 7a hiện khi đã thấy ô (nhớ nhờ `S.os`) hoặc được chỉ ở quán (`S.och`). Nơi kín theo `BIET.noi`: 0 không hiện, 1 «mới nghe nói» phải tìm lối vào, 2 vào được. Cửa bí cảnh khi đã nghe tin, hoặc nhìn thấy lúc cửa hiện.
- **Vào nơi kín, cửa bí cảnh** (`S.oVao`): `S.node` tạm là nút chủ nên luật vào giữ nguyên; bấm ra thì về lại ô. Không tính là đã tới nơi đó, không đi tiếp vào trong thành bằng lối này.
- **Khu ẩn** mở trong ván: `OBD` tự thêm ô và chuỗi ô (đường rẻ nhất theo địa hình), co giãn cho giờ bằng giờ bấm nút; nạp bản lưu cũ thì mất theo.

## Đã xong / đang dở / bước kế
- Xong: đủ các phần trên, ca, cảnh thử, trình duyệt. Đang dở: không. Bước kế: 4.5 (thấy NPC, đoàn, thú lang thang).

## Cơ chế → file, hàm (cho 4.5)
| Cơ chế | File, hàm |
|---|---|
| Danh sách thứ có ô; tìm theo ô, theo mã | `he/o_chua.js` `OCH.ds()`, `OCH.tai1(o)`, `OCH.lay(id)` |
| Người chơi thấy hay chưa; đánh dấu nghe nói | `OCH.thay(x)`, `OCH.nghe(id)` |
| Chữ, việc làm được, làm việc | `OCH.moTa(x)`, `OCH.viec(x)`, `OCH.lam(x, k)` |
| Ô thuộc đất của ai | `OCH.dat(o)` (thế lực chi phối nơi gần nhất trong 3 ô) |
| Vào / ra nơi kín | `OCH.dangVao()`, `OCH.don(ra)`, `S.oVao` |
| Giờ đi bộ từ nút tới ô; giờ đã đi, phần chờ trả | `OCH.gioDi(n, o)`, `S.oDi` |
| Nút, cạnh mở trong ván | `he/o_ban_do.js` `dongBo`, `OBD.ver`, `OBD.tranh`, `OBD.choNut` |
| Dấu trên bản đồ, chú giải, nút việc | `ui/ban_do_o.js` `BDO.DAU`, `dau()`, `thuDay()` |
| Còn bao nhiêu phần (chỉ xem) | `he/thu_thap.js` `THUTHAP.con(p)` |
| Phí cho chủ điểm chỉ tính đúng điểm đang đứng | `he/the_luc_them.js` |
| Tọa độ 7a | `tools/anh/t257…py` → `dd/dia_hinh_dd.js` khoá `cho` |

Số ở `OCH.CF`, đều tạm. Bộ nhớ trong ván: `S.och`, `S.oDi`, `S.oVao`.

## Số đo
90 thứ tĩnh: 35 vùng dược, 16 mỏ, 4 địa bảo, 4 bãi thú, 15 ổ, 6 nơi kín, 10 điểm 7a. Xa nút nhất 3,2 ô. 4 thứ sai địa hình vì quanh nút không có ô hợp (3 mỏ, địa đạo hoàng thành). 56 điểm tài nguyên có việc trọn công: 40 khớp hẳn công ở nút, còn lại dư nhiều nhất 2,2 giờ.

## Test case
| Làm gì | Mong đợi | Kiểm |
|---|---|---|
| Đi tới vùng dược, hái, lùng kỹ, về làng | tổng tinh lực bằng hái ở làng; hết lượt thì nút mờ | ✅ ca + trình duyệt |
| Điểm có chủ | nộp bạc như ở nút, bảng ghi đúng chủ | ✅ ca |
| Đào ở ô mỏ | chỉ mỏ đó vơi | ✅ ca |
| Tới ổ, săn đầu đàn | đánh thật; hạ xong thì hết nút; vẫn ở ô | ✅ ca + trình duyệt |
| Nơi kín: chưa nghe / nghe / tìm / vào / ra / tải lại lúc ở trong | không hiện / hiện / tìm được / vào / về ô / vẫn ở trong | ✅ ca + trình duyệt |
| Địa đạo hoàng thành khi không có người quen | bị từ chối, có lý do | ✅ ca |
| Cửa bí cảnh: tới nơi, vào khu cửa, cửa tan | thấy, vào được, về ô | ✅ ca |
| Vào hẳn bí cảnh từ ô, đi các tầng rồi rút ra | về ô | ⬜ |
| Hỏi sản vật ở quán | chỗ được chỉ hiện trên bản đồ ô | ✅ ca |
| Khu ẩn mở ra | có ô, có đường, giờ khớp bấm nút | ✅ ca |
| Bot 120 ngày trong trình duyệt | không lỗi JS | ✅ |
| Người chơi tự thử ba cảnh «Bản đồ ô (4.4)» | | ⬜ |

Ca đạt: dot44 (làng 0, 2, 5; och=0; dio=0; o=0; đầy đủ), dot41 (0, 2; đầy đủ), dot42 (0; och=0; dio=0; o=0), dot43 (0, 2; gch=0), canh_thu, tatdinh (dd 0, 5; đầy đủ 3), batbien (dd 0; đầy đủ 12), dot33, dot34, dot39, dot05, dot69, kiembac, luunap. Chưa chạy trọn `kiem_duet.js`. Trình duyệt xem ở 1024×620 và 812×375.

## Khác đặc tả, chỗ hở
- Khu sự kiện (158 §3.2): trong mã mới có bí cảnh. Làng hoang, trại tị nạn, sơn trại tự phát, ổ mới chưa có nên chưa đặt.
- Chợ đen, quầy tin, văn phòng kín nằm trong nơi, không có ô.
- Chỗ hái lẻ theo địa hình: 155 và 173 chưa định, nên không thêm. Ngoài đường hiện chỉ có lợi nhờ các điểm này.
- Trộm và xin phép: người chơi chưa có luật riêng ở nút, nên ở ô cũng chưa có. Chỉ hành động hái / săn 4 giờ phải nộp cho chủ; đào, leo núi, lùng kỹ thì không, y như ở nút.
- Điểm 7a: chỉ suối nóng có việc (ngâm). Mỏ 7a không nối với mỏ tài nguyên.
- Vô Ảnh Các không có bãi ngoài nên điểm quanh đó chỉ «lùng kỹ» được.
- Màn 812×375: bảng ở ổ thú phải cuộn mới thấy hết nút. Các số ở thanh trên cùng đè lên nhau ở cỡ này, không phải do phần 4.4.
