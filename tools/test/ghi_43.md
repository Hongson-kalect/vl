# Ghi chú bước 4.3 (đợt B2 của the_gioi/172; 159 §3.8; 173 §4.3) — an ninh cạnh, gặp chuyện trên đường, báo trước

Chỉ có ở `?dd=1`. Tắt: `?gch=0` → mọi thứ như 4.2.

## Thiết kế ngắn
- Module mới `demo/he/gap_chuyen.js` (`GCH`), nạp ngay sau `di_theo_o.js`.
- **An ninh cạnh** tính đầu mỗi tháng, cất `S.gch` (để lưu / nạp giữa tháng không lệch): thú ở hai đầu (`DSAN.day`, thú hoạn `THO`), sơn trại gần, tuần tra của chủ, an ninh nút, chiến sự. Ra **khả năng gặp mỗi giờ** λ (thú, cướp).
- **Mỗi bước** gặp với `1 − e^(−λ·giờ)`: cỡ ô đổi thì tổng cả chặng không đổi; bấm nút kề tính cả chặng một lần, cùng tổng. Tất định: `RNG.bam` + số đếm bước lưu trong `S.gch`.
- Xét **trước khi bước** (sau trạm, cổng), không phải ở `DIO.moc` (gọi sau bước): bước cuối vào nút cũng phải chịu khả năng gặp, mà vào nút rồi thì đã có sự kiện của nút.
- Sức thứ gặp: rút trong `dai` của vùng (đầu cạnh gần hơn; ngoài đường: nút gần nhất), lệch về phía sàn.
- Chọn: đánh (`battle`), chạy, ẩn (công thức lẻn có sẵn), đưa bạc.
- NPC: gặp chuyện khi đi thật (`nhu_cau.js` đoạn `di_lai`), giải bằng `DSAN.danh`; đi xa hay không, đường nào: `CN` với yếu tố nguy có sẵn.

## Phần việc
1. An ninh cạnh + λ + gặp chuyện của người chơi (ô, bấm nút) + bảng chọn
2. Truy sát, đòi nợ, sự kiện, ngủ ngoài trời khi ở ô hoang
3. NPC cân nhắc, gặp chuyện; đo 10 năm
4. Báo trước theo tin đã nghe; biên cụt
5. Ca `dot43`, cảnh thử, các ca cũ, trình duyệt

## Đã xong / đang dở / bước kế
- Xong cả 5 phần. Đang dở: không. Bước kế: 4.4 (tài nguyên, ổ thú hiện trên ô).

## Cơ chế → file
| Cơ chế | File |
|---|---|
| An ninh cạnh, gặp chuyện, bảng chọn, NPC, báo trước (`GCH`; số ở `GCH.CF`, đều tạm) | `demo/he/gap_chuyen.js` |
| Móc bước ô, khoá khi đang chờ chọn; `DIO.khoaNguoi` (kẻ lần theo tìm ra người ở ngoài đường, 60 % mỗi mối mỗi tháng) | `demo/he/di_theo_o.js` |
| Bấm nút kề: xét cả chặng một lần (`GCH.chanDi`) | `demo/demo.js` `di()` |
| Ngoài đường: truy sát (chỉ cướp, chặn đường, thích khách), thợ săn thưởng, trừ ma, đòi nợ | `truy_sat.js`, `nhiem_vu.js`, `ta_dao.js`, `the_luc_them.js` |
| Sang tháng ngoài đường: ngủ ngoài trời; sự kiện `duong_di` thay sự kiện của nút | `nha_h2.js`, `di_theo_o.js` |
| Sàn dải nền cho gặp thú trong sự kiện ở nơi hoang (3.1 để lại) | `dai_nen.js` |
| NPC cân nhắc chuyến đi (CN `di_xa`: `can_qua` ↔ `nguy_cong`), chọn đường, gặp chuyện khi đi thật | `di_chuyen.js`, `nhu_cau.js`, `doan.js` |
| Biên cụt (`DD.cut`), dòng báo trước | `dai_duc.js`, `ban_do_o.js`, `ban_do_moi.js`, `hd_co.js` |
| Chết rồi tải bản tự lưu: bỏ cuộc gặp đang chờ, để không kẹt ở kết quả đã định | `thuong.js` |

Bộ nhớ: `S.gch` (theo ván, có lưu), `S.gchCho` (cuộc gặp đang chờ chọn).

## Số đo
- Khả năng gặp mỗi giờ, trung bình cạnh: lõi 0,012; biên 0,070.
- Sống chết, tự chọn cách xử, làng 0: nấc 5 đi 6 chặng biên chết 13/60 chuyến; nấc 12 chết 2/60; nấc 2 đi 240 chặng lõi gặp 11 lần, chết 3. Máu đầy lại trước mỗi chặng nên thật ra có thể chết nhiều hơn.
- NPC 24 tháng, làng 0: 2.727 lượt đi, gặp 476 lần, 3 người chết trên đường (30 người chết chung), 34 lần thôi không đi.
- Thế giới 10 năm (`do_the_gioi.js`), tắt → bật:

| Làng | Chết cộng dồn | Sống | Nấc TB | Dân | An ninh | Tiền gửi |
|---|---|---|---|---|---|---|
| 0 | 112 → 172 | 202 → 202 | 8,5 → 7,86 | 13948 → 13913 | 79,8 → 79,2 | 319 k → 328 k |
| 2 | 164 → 164 | 202 → 202 | 7,93 → 8,25 | 13894 → 13915 | 78,7 → 77,4 | 254 k → 196 k |
| 5 | 145 → 156 | 202 → 202 | 8,34 → 8,37 | 13933 → 13946 | 78,3 → 79,8 | 266 k → 244 k |

  Mọi ngưỡng của bài đo đều đạt. Khi tắt, số chết giữa các làng đã lệch 112–164; làng 0 bật lên 172, cao hơn khoảng đó một chút. Tiền gửi giảm 8–23 % ở hai làng. Ba làng chưa đủ để kết luận là do đường nguy hay do dao động.

## Test case
| Làm gì | Mong đợi | Kiểm |
|---|---|---|
| Đi ô hoặc bấm nút kề, gặp chuyện | chưa đi, hiện bảng chọn; xong thì đi tiếp đúng bước | ✅ ca + trình duyệt |
| Đưa bạc, đánh thắng (bấm trên bảng) | đi tiếp; mất bạc / được thịt | ✅ trình duyệt |
| Chạy, ẩn | chạy thoát thì ở lại chỗ cũ; ẩn được thì qua | ✅ ca |
| F5 khi đang có bảng chọn | bảng vẫn còn | ✅ trình duyệt |
| Thua chết rồi «Tải ô tự lưu» | sống lại đúng ô, không còn bảng chọn | ✅ trình duyệt |
| Đường qua vùng nguy đã nghe / chưa nghe | có một dòng báo / không báo, không chặn | ✅ ca + trình duyệt |
| Nơi có đường sang nước khác | ghi «chưa mở trong bản này» | ✅ ca + trình duyệt |
| Sang 6 tháng ngoài đường | không lỗi, tính là ngủ ngoài | ✅ ca |
| Kẻ truy sát, chủ nợ tới thật giữa đường, hộp thoại chạy hết | tới được, giải quyết được | ◐ mới kiểm khả năng tìm ra |
| Bot trong trình duyệt (60 ngày; 400 ngày với mức nguy ×20) | không lỗi JS | ✅ |
| Người chơi tự thử ba cảnh «Bản đồ ô (4.3)» | | ⬜ |

Ca đạt: dot43 (làng 0, 2, 5; đầy đủ; gch=0; dio=0), dot42 (0, 2; đầy đủ; dio=0; o=0), dot41 (0; đầy đủ; o=0), canh_thu, tatdinh (dd 0, 5; đầy đủ 3), batbien (dd 0; đầy đủ 12), w3a, dot69. dot41 và dot42 tắt gặp chuyện (`GCH.im`) vì chỉ kiểm giờ đi và lưới ô. Chưa chạy trọn `kiem_duet.js`.

## Khác đặc tả, chỗ hở
- Chiến sự: chưa có hệ nào để lấy, nên chưa tính vào an ninh cạnh.
- Xét gặp chuyện trước khi bước, không phải sau bước như 173 §4.3.
- Người quen, khách, hẹn vẫn không tìm tới người ở ngoài đường.
- NPC chỉ gặp chuyện ở ba lối đi thật (tự đi, theo chuyến, theo đoàn thám hiểm). Nơi khác dời NPC thẳng thì không.
- Trận dùng `gaySu` / `battle` tính ngay, chưa mở trận 3D.
