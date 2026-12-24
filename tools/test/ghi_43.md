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
- Đã viết (chưa kiểm hết): phần 1 (`gap_chuyen.js`, móc trong `di()`, `DIO.buoc`, bảng chọn), phần 2 (`DIO.khoaNguoi`: truy sát, thợ săn thưởng, đòi nợ máu, trừ ma lần ra được; `NHA.choNC` = ngủ ngoài; sự kiện `duong_di` khi sang tháng ngoài đường), phần 3 mã (`nhu_cau`, `di_chuyen`, `doan`), phần 4 (báo trước, `DD.cut`).
- Bước kế: đo NPC 10 năm (gốc = `?dd=1&gch=0`), ca `dot43`, sửa ca `dot42` (tắt gặp chuyện), cảnh thử, trình duyệt.
