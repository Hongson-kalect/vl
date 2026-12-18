# 137 — Sổ chỗ: NPC gặp NPC theo giờ trùng trong kế hoạch tháng (B1, 2026-12-18)

Thiết kế (chốt với người dùng): nhân vật hiện theo đúng đoạn kế hoạch của họ theo ngưỡng tinh lực; ai ở cùng nút và trùng giờ thì "gặp nhau"; người chơi tác động lên NPC thì kế hoạch NPC lập lại và kéo theo hiệu ứng. B1 = nền gặp gỡ; B2 (`NKH.cham`, chỉ mục ngược, lập lại khi vượt ngưỡng quan hệ) và B3 (tối ưu thêm) còn lại.

## Cách làm (he/so_cho.js, SC; tắt bằng ?socho=0)
- Ghi: `nhu_cau.js` `ap` ghi mỗi đoạn đã áp vào `p.lg = {th, s:[[nút,t0,t1,việc]]}`; `NKH.lap` ghi phần đoạn dở bị cắt khi lập lại giữa tháng. Đoạn đi đường (`di_lai`) không tính là ở lại.
- Dựng sổ (một lần mỗi lần gộp quan hệ, tại ranh tháng): từ `p.lg` + phần còn lại `p.kh.seg[kh.i..]` → `nut[nút] = [[id,t0,t1]]`. Không lưu sổ chung.
- Cặp: quét theo thời gian trong từng nút (sắp theo t0, dừng khi hết trùng), cộng giờ trùng cả các đoạn, ≥ `gioToiThieu` (1 giờ), mỗi người tối đa `capNguoi` (8) cặp mạnh nhất.
- `quan_he.js` `gopKy`: nút có sổ → số lần gặp trong tháng n = ceil(giờ trùng × `gapGio` 3), trần `gapMax` 27 (thay cho 27 lần cố định + "việc chung/người cùng nút lúc cuối tháng"); thù phai chia theo n của cặp; `ky.m` (gây chuyện) theo n của cặp. Nút / người không có sổ (NPC xa hoãn kế hoạch, mốc xa lùi S.ngay) → cách cũ `capViec`. `QH.ngay` thêm các nút có sổ vào `g` kể cả khi cuối tháng đã đi hết.
- Kiểm: dựng sổ thủ công từ `p.lg`/`kh.seg` so với `SC.capNut`: 455 cặp, 0 sai. Lưu/nạp + tất định đạt; Đại Dực 45 tháng 0 lỗi; bot 7 nước 0 lỗi. Chi phí sổ: dựng 12 ms + quét cặp 48 ms cho 45 tháng (~1,3 ms/tháng). `p.lg` thêm ~170 B/NPC vào save.
- Khác bản cũ (12 tháng, cùng cấu hình): thù giữ ≥70: 97 vs 143 (kẻ thù không trùng giờ thì không gặp, thù không tự tăng), bạn a≥50: 546 vs 476. Số `gapGio`, `capNguoi` là TẠM.

## Tối ưu tốc độ (đo `TH.thangQua(true)`, Đại Dực, trung bình ms/tháng)
Trước ~330 → sau ~170–195 (tháng 20–45; cùng thế giới không so được tuyệt đối vì chạy nhiều tháng).
1. `themTam` (npc_hq.js) sao chép cả NPC `Object.assign({}, p, {nac})` hàng nghìn lần/tháng; `DP.TKn/ghep` của NPC chỉ đọc `ai.nac` → dùng `{nac}`: `timHoc` 128 → 24 ms, `NKH.lap` 103 → 27 ms, `npcThang` 197 → 99 ms. Nhờ đo hàm cấp cao ít lần gọi (đo từng lời gọi nhỏ làm sai số: chi phí đo > chi phí hàm).
2. `DP.TKn` của NPC nhớ chung theo (nấc + các bộ tâm pháp + tầng): 88 % trúng, kiểm 4000 mẫu 0 sai; mẫu số `TKn(q, cu)` tính một lần cho mỗi lượt `timHocMoi`. (Gần như không đổi thời gian thực — chủ yếu nhờ mục 1; giữ vì rẻ, tắt bằng `?tkm=0`.)
3. `HQ.can`: `thuN` quét cả sổ NPC với chuỗi `A.id>q.id` → dùng chỉ mục `QH.ra(id)` (kiểm 210 NPC 0 sai); `choDua` bỏ tra bond với người xa không phải người nhà: 25 → 12 ms.
- Thử khoá nhớ `timHoc` bỏ tầng bộ: chỉ 83 / ~2000 lượt khác khoá, 14 kết quả khác → không đáng, đã bỏ.
- Còn lại (đo): `npcXH` ~56 ms (QH.chiaKy 34, trong đó XH.xet 23 ms / 2700 lời gọi; QH.truoc 21), `NHQ.ap` 48, `NKH.lap` 27, `timHoc` 24, LUU.save 13.
