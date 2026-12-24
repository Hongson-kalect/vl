# Ghi chép bước 6.9: NPC có cải mệnh và pháp bảo (182 Đ4–Đ5, 184 P5a–P5b)

Người gộp chép các phần dưới sang `CO-CHE-GAME.md`, `test_case/`, `CAN-DUYET-LAI.md`, `TODO.md`, rồi xoá tệp này. Tới lúc đó `kiem_co_che.js` báo 2 lỗi: chưa nhắc `cai_menh_npc.js`, `phap_bao_npc.js`.

## 1. Dòng cho CO-CHE-GAME.md
- **NPC có cải mệnh** (`demo/he/cai_menh_npc.js`, CMN; tắt `?cm=0`): qua ranh đại cảnh giới thì gieo ba thẻ cùng luật với người chơi, NPC tự chọn bằng `CN` «cm_chon» (`suc_tran`, `th_tien_do`, `lay_duoc`; chỉ tính phần thêm, sau trần). Lưu `p.cm` = "1a01t.2b02h" (ranh, mã, bậc t/h/q). Xét ở `lenNpc`, cuối tháng, vào ván, và một lần khi nạp bản lưu cũ (`S.cmV`).
- **NPC có pháp bảo** (`demo/he/phap_bao_npc.js`, PBN; tắt `?pb=0`): đeo `p.pb` = "R040.3,R101.0" (mã, số màu 0–4), hộ thân `p.ht` = "R062.1.2" (mã, màu, lần còn). Món không đeo chỉ nằm trong `p.bau` kèm `mau`, không đếm trong `p.tui`. Gán một lần (`S.pbV`), đeo theo luật, ba tháng một lần cân nhắc mua (`CN` «mua_pb») ở tiệm, kho thế lực, thợ rèn NPC. Bán khi túng qua `kb_ban`.
- **Hệ số sức NPC** `TRAN.hsNpc(p)` (`tran.js`): tích hệ số cải mệnh và pháp bảo sau trần, nhớ tạm, nhân một lần trong `XH.sm`, `tranh_doat.js`, `bi_canh.js`.
- **Cứu gục của NPC** `TRAN.cuuGuc`: Bất khuất rồi hộ thân, mỗi nguồn một lần mỗi trận. Trong `NHO.gt` chỉ khi có ý giết, và ở đòn kết liễu; trong `DSAN.danh` khi sắp bị yêu thú giết.
- **Địch có tên** (`chien.js` taDich): cộng dòng chỉ số tĩnh của `p.cm`, `p.pb`.
- **Mất đồ**: tranh đoạt lấy món trong `p.bau`; thừa kế, di vật, tà đạo hút công, kết liễu lấy cả món đang đeo; hộ thân đã dùng thì vỡ. Vàng, đỏ lấy từ NPC thì vào `S.bau`.
- **Thẻ NPC**: hiện cải mệnh, đồ đeo khi đủ quen hoặc đã giao đấu (`p.gdNc`), chưa thì «chưa rõ».
- **Mô phỏng**: qua ranh thì dừng hỏi thẻ của dòng đời đó (`CM.mp`, `CM.mpHoi`), ván thật không đổi. Mọi thẻ ẩn thì bỏ qua.
- **Yếu tố CN mới** `suc_tran` (`cn_danh_muc.js`), dùng chung cho cải mệnh, pháp bảo, nhánh võ đạo.

## 2. Test case (`node tools/test/ca.js dot69 '?dd=1' 0`, `dot69 '' 3`, `dot69tat '?dd=1&cm=0&pb=0' 0`)
| Làm gì | Mong đợi | Kiểm |
|---|---|---|
| Vào ván, xem mọi NPC | Qua ranh thì có cải mệnh; không quá ô, không hai món kích, không món nghề, món ẩn | ✅ |
| NPC nấc 13, nấc 9 thiếu `p.cm` | Gán đủ 3 ranh, 2 ranh; xét lại không thêm | ✅ |
| So `XH.sm` trước và sau khi có món | Nhân đúng một lần, lên dải thì tính lại, quá trần thì bớt | ✅ |
| Trận sinh tử, dằn mặt, săn yêu thú | Bất khuất trước hộ thân, mỗi nguồn một lần; dằn mặt không kích | ✅ |
| Đánh NPC đeo Huyết Ngọc Bội | Khí huyết địch cao hơn; NPC không có gì thì y như cũ | ✅ (hàm taDich) |
| Kết liễu, lưu, nạp | Lấy đủ món đúng màu; nạp lại NPC vẫn không có đồ | ✅ |
| Thừa kế; bán khi túng | Món vàng vẫn vàng; không bán món đang đeo | ✅ |
| Món vàng: NPC cướp rồi đoạt lại; nộp khi thua rồi nhận lại; bị chặn cướp sau cơ duyên; NPC đoạt của NPC | Vẫn là vàng, không đếm trong `p.tui` | ✅ |
| Di vật thầy sang trò, tà đạo hút công và cướp một món | Chuyển kèm màu | ⬜ đã sửa mã, chưa có ca riêng |
| Đổi kho, mua ở tiệm | Trừ điểm và ngân khố; trừ đúng giá | ✅ |
| Đặt thợ rèn NPC | Thợ nhận đúng công, màu theo bậc thợ | ✅ (khoáng giả trong ca; khi đo có 23 lượt thật, 7 lượt hết khoáng) |
| Bản lưu cũ, nạp hai lần; lưu rồi chạy 2 tháng | Y hệt | ✅ |
| Mô phỏng qua ranh | Dừng hỏi, chọn xong chạy tiếp, ván thật không đổi | ✅ (hàm); ⬜ bấm nút trong giao diện |
| Thẻ NPC | Chưa quen: «chưa rõ»; giao đấu rồi: thấy | ✅ (chuỗi HTML); ⬜ nhìn trên màn hình |
| Bot trong trình duyệt, 60 ngày, đưa 2 món vào túi | Tự đeo, không lỗi JS | ✅ |
| `?cm=0&pb=0`, 8 tháng (dd) và 5 tháng (bản đồ đủ) | Băm NPCS, S, dãy chung y hệt trước bước này | ✅ |

## 3. Số đo, 36 tháng
| | Bản đồ đủ, làng 12 (561 người) | Đại Dực, làng 0 (201 người) |
|---|---|---|
| Có ít nhất một món: Nội Tức / Thông Mạch / Hoá Kình | 72 % / 99,5 % / chỉ 2 người | 68 % / 98,5 % / 100 % |
| Số món trung bình | 0,72 / 1,74 / – | 0,68 / 1,67 / 2,58 |
| Trắng / xanh / tím / vàng / đỏ | 48 / 17 / 22 / 12 / 1,8 % | 16 / 40 / 32 / 11 / 0,9 % |
| Hộ thân: Ngoại Luyện / Nội Tức / Thông Mạch | 21 / 26 / 49 % | 28 / 32 / 48 % |
| Món công trên tổng công + giữ mình: ham võ, hiếu thắng / nhút nhát, đa nghi | 68,5 % / 44 % (gấp 1,56; mốc 1,5) | 70 % / 29 % (gấp 2,4; nhóm nhút nhát chỉ 14 món) |
| Cải mệnh A / B / C | 39 / 36,5 / 24,5 % (A + B = 75,5 %, mốc 55–75, **quá nửa điểm**) | 39 / 32 / 29 % (71 %) |
| Bậc thường / hiếm / quý | 30 / 43,5 / 27 % | 30 / 45 / 25 % |
| Căn cơ trung vị ranh 1 / 2 / 3 | 51 / 39 / 28 (2 người) | 53 / 41 / 32 |
| Hệ số sức trung bình: Nội Tức / Thông Mạch / Hoá Kình | 1,07 / 1,14 / 1,20 (cao nhất 1,26) | 1,07 / 1,14 / 1,21 (cao nhất 1,38) |
| Mua: kho / tiệm / thợ | 111 / 4 / 16 | 32 / 5 / 7 |
| Gượng dậy giữa trận / thoát chết / hộ thân dùng | 10 / 5 / 22 | 6 / 3 / 13 |
| Ngân khố thấp nhất | 2, không âm | 0, không âm |

- Gieo 10 000 lần, căn cơ 0 / 50 / 100: 80,1–16,9–3,0 / 57,8–30,6–11,6 / 34,8–45,6–19,6 %; khớp bảng trong ±1 điểm.
- Ở ranh 1–3 (có đủ người) không món nào quá 20 %. Ranh 4 chỉ có 9 người nên r4b 22 % chưa nói được gì. Mốc «mỗi món ≥ 1 %» chưa xét từng món.
- Bậc quý 25–27 % cao hơn tỉ lệ gieo vì NPC chọn thẻ mạnh nhất trong ba thẻ.
- Dữ liệu thêm khoảng 8 KB cho 561 người.

## 4. Quyết định tạm cần người dùng duyệt
1. Hệ số pháp bảo NPC (`phap_bao.json` `npc_hs`) đặt tay: bị động 1,01–1,05, món kích 1,05–1,06 ở màu đỏ. Chưa đo bằng trận.
2. Ước lợi món C (`cai_menh.json` `uoc`): đã nâng một lần vì lần đo đầu A + B = 86 %.
3. NPC ít khi mua ở tiệm (4–5 lượt trong 36 tháng): giá thường cao hơn lợi tính theo `suc_tran`; phần lớn đổi ở kho thế lực. Hạ giá, hay để pháp bảo là đồ của thế lực?
4. Người thua chưa dùng lần cứu mà bị kết liễu (xin tha, bị đuổi kịp) thì gượng dậy chạy thoát, không đánh tiếp.
5. Đổi kho thế lực: điểm cống hiến quy ra nửa giá bạc khi cân nhắc (`kho_quy` 0,5).
6. Mị lực, nghề đan, nghề rèn: NPC có ước lợi khi chọn nhưng thẻ chưa có tác dụng thật với họ.

## 5. Chưa làm, lệch đặc tả
- `DSAN.danh` vẫn dùng `XH.sm` có hệ số 1,12 của Bất khuất, cộng thêm lần cứu: lợi hơn một chút so với `NHO.gt`.
- Hộ thân và món kích của địch chưa có tác dụng trong trận với người chơi (chờ 7.5).
- Tranh đoạt chỉ với tới món không đeo: NPC cướp được món hợp dải thì đeo ngay, muốn lấy lại phải kết liễu (đúng bảng 184 §3.7).
- Bảng tìm vật (`bang_huyen.js`) không dùng `p.bau`, nên pháp bảo chưa qua đấu giá.
- Đo hệ số bằng 400 trận mỗi món (182 §6 mục 4, 184 K7) chưa làm, chờ bộ máy trận mới.
- Mô phỏng tự quyết (`S.mp_tc`) lấy thẻ đầu còn hiện, chưa cân nhắc theo tính cách.
