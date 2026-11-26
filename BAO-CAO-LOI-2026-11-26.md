# Báo cáo lỗi demo (bot + chơi thử) — 2026-11-26

Cách kiểm: chơi tay trên preview `demo` 8810 (thợ rèn, Phù Phố Bản), đo bằng JS (`DEMO.*`, DOM), quét `data.js` bằng node, bot `bot_chay.html?seed=1-6&kieu=khon,ngau&ngay=60&dp=1` (không lỗi JS / NaN / ảnh hỏng; chỉ có lỗi "kẹt" ở mục B1).
Chưa sửa gì; chờ người dùng chốt thứ tự.

## A. 7 lỗi người dùng nêu — đều xác nhận

| # | Lỗi | Bằng chứng | Gốc / hướng sửa |
|---|---|---|---|
| 1 | Hình NPC, vật tương tác quá lớn | NPC trong nhà cao 20–34 % khung (`canh.js` `npcHtml`: `ht = trong ? 20+14t : 15+11t`), cao hơn cả cửa nhà; ngoài phố 15–26 % (to bằng cả căn nhà). Vật "Lò rèn" vùng bấm 415×311 px / khung 1024×576; icon địa điểm khu cũng lớn, chồng nhau | Giảm còn ~11–18 % trong nhà, 6–11 % ngoài phố; thu `w,h` trong `vat.json` (lò 0,30×0,40 → ~0,18×0,24); icon khu thu ~70 % |
| 2 | Nhân vật quá trắng | Mặt hình NPC faceless đo ≈ RGB(245,238,221)–(252,252,249) (gần trắng, nên trông như "mặt nạ trắng"); chân dung ghép dùng một da chuẩn #f7e8dc, không có chọn da | Thêm 5–6 tông da (xem đề xuất dưới), mỗi NPC/nhân vật cố định theo hash; hình NPC tô tông da bằng mặt nạ vùng mặt/tay, chân dung ghép nhân màu lớp mặt/cổ/tay |
| 3 | Mô phỏng không chọn hướng đi | `moPhong(n)` chỉ gọi `ngayQua(n, true)`; không có lựa chọn nào (tu luyện/làm việc/đi đường/nghỉ...) | Thêm "kế hoạch ngày": chọn hướng (tu luyện, làm việc, hái thuốc, buôn bán, nghỉ, đi tới nơi X) trước khi mô phỏng |
| 4 | Mô phỏng không tốn bạc, không tốn thời gian thực | Chạy 30 ngày: 122 ms, bạc 60→60, khí huyết 557→557, giờ trong ngày không đổi; log toàn "A và B ngồi uống trà bàn chuyện …" lặp | Chi phí sống/ngày (ăn ở, thuê lò, thuốc); mô phỏng chạy từng ngày có hoạt ảnh/đồng hồ, dừng được; kết quả là thu/chi + tiến bộ theo hướng đã chọn; bỏ tin "uống trà" giả |
| 5 | Không có nhà, nơi luyện công, nơi mua vật liệu | Làng bắt đầu (khuôn `thon`) chỉ có: khách điếm, chợ, nhà trưởng thôn, bãi ngoài, tiệm rèn, điểm thu thập, văn phòng. Quét dữ liệu: **92 thôn: 0 nơi tu luyện, 0 nơi học, 0 nơi đấu tập, 0 nhà ở**; 41 trấn: 0 nơi tu luyện; tu luyện chỉ ở 12 tông môn + 3 thế gia. "Mua" trong demo chỉ bán Thuốc cầm máu (không có quặng/than/thảo dược/sắt dù có 19 loại nguyên liệu); thợ rèn không rèn được vũ khí. Tiệm Rèn và Nhà trưởng thôn **0 NPC** | Thêm nhà riêng của nhân vật (nghỉ miễn phí, kho, luyện tĩnh toạ), sân luyện/bãi tập ở làng, chợ/tiệm rèn bán nguyên liệu theo loại (`nguyen_lieu`), NPC chủ tiệm/trưởng thôn cố định |
| 6 | Sự kiện nhỏ nhặt NPC cũng nói, gượng | `KD-L072` (rắn cắn), `KD-L032` (rương) và ~40 cơ duyên môi trường (mưa, sét, cầu mục, ong...) đều mở **hộp thoại VN đầy đủ** (khung giấy, nút Tiếp tục/Tua nhanh/Bỏ sự kiện) dù không có người nói; thêm: bấm "Mở rương" ra cả khung kết quả. Lại xảy ra **trong nhà** (rắn trong khách điếm) vì sự kiện môi trường kích hoạt không xét đang ở hub hay trong nhà | Sự kiện vặt: chỉ hiện dòng toast/nhật ký + 1 nút (hoặc hiệu ứng nhỏ trên cảnh), không hộp thoại, không chân dung; chỉ sự kiện có `npc` mới dùng hộp thoại; môi trường (rắn, đá lăn, rương) chỉ ở ngoài trời/bãi/đường |
| 7 | Nền bản đồ quá rõ nét, rối | Nền khu (anh_nen) nét mực đậm, độ tương phản cao, đè lên icon + nhãn nhỏ; bản đồ thế giới: texture núi + vùng yêu thú đỏ + 100+ nhãn chữ chồng lên nhau (không đọc được), khung nhỏ chỉ ~55 % màn hình | Phủ lớp mờ/giảm tương phản nền (ví dụ `filter: contrast(.7) brightness(1.08) saturate(.7)` + lớp kem 35–45 %), nhãn chỉ hiện cho nơi quan trọng/gần, bật dần theo zoom; bản đồ thế giới mở rộng toàn khung |

## B. Lỗi tìm thêm

| # | Mức | Lỗi | Bằng chứng / gốc |
|---|---|---|---|
| B1 | **Cao** | Sự kiện bắt đầu khi **bản đồ thế giới đang mở** → hộp thoại bị ẩn (`#u-hoi` 0 vùng hiển thị), chỉ còn nút nhỏ; bấm bản đồ để đi thì báo "Đang trong sự kiện" → người chơi như bị kẹt | Bot: 4/6 ván khôn kẹt 8–9 lần (`ket`), ví dụ "Đá lăn trên đèo", "Lũ quét ven sông", "Bà lão bán rau đưa quả", "Tỉ thí Kiếm Đường"; tái hiện bằng `startEvent` lúc bản đồ mở. Sửa: đóng bản đồ tự động khi có sự kiện (hoặc đưa hộp thoại lên trên) |
| B2 | Cao | Tên địa điểm lộ mã: "Văn phòng DP-VD-012" (và 11 "Văn phòng C?-??" ở khuôn trung tâm) | Dữ liệu `ten` = "Văn phòng " + mã thế lực; cần tra tên thế lực thật (`DATA.thu_the_luc`) |
| B3 | Trung | Sự kiện phạt quá nặng so với độ nhỏ: "Đá lăn trên đèo" lấy 251/557 khí huyết (45 %) | Thử trực tiếp; nên giảm hoặc cho né theo chỉ số |
| B4 | Trung | Nhiều sự kiện lặp đi lặp lại, kể cả đứng yên 1 làng; cơ duyên "Thương nhân lạc đường", "Lửa trại" lặp (báo cáo bot hôm qua) | Cần cooldown dài hơn/theo vùng, tránh trùng liền nhau |
| B5 | Trung | Làng chỉ 4 NPC: 3 "Dân làng" + 1 thương nhân; không có trưởng thôn, thợ rèn, chủ quán dù địa điểm có | NPC sinh ngẫu nhiên theo nút, không gắn theo địa điểm (`NenAPI.npcAt`: tiệm rèn 0, nhà trưởng thôn 0, điểm thu thập 0) |
| B6 | Thấp | Tên NPC kỳ: "Xà Cốc Lâm Thanh", "Thạch Khê Thủy Lục", "Thục Độc Du" (ghép từ địa danh/họ) | Bộ sinh tên lẫn địa danh; nên dùng họ + đệm + tên Việt/Hán |
| B7 | Thấp | Bot ngẫu nhiên 62 ngày chỉ đi 0 lần, bạc 60 đứng yên, "không có nút bấm được >12 s" 3 lần (`null@null@hub`): có lúc cảnh không có nút nào nhìn thấy được | Kiểm lại lúc chuyển cảnh/đóng ngăn kéo |
| B8 | Thấp | Chữ nhật ký góc trái (vàng nhạt, nhỏ) chồng lên nền sáng nên khó đọc; toast + nhật ký trùng nội dung | Chụp màn hình |
| B9 | Thấp | Nền "Phố chính/khu" nhãn địa điểm font ~9–10 px, bị nền nét nuốt (liên quan #7) | Chụp màn hình |

Không có lỗi: JS, NaN, ảnh 404, bạc âm, ngày lùi, lưu/tải (bot 5 ván).

## C. Đề xuất tông da (cho #2, chờ chọn)

6 tông (nhân lên lớp mặt/cổ/tay; chuẩn cũ giữ làm "trắng"):
`#f3dcc8` ngà sáng · `#e8c8a4` vàng nhạt · `#d9b28a` rám nhẹ · `#c4916a` nâu mật · `#a8714c` nâu đồng · `#8a5a3c` nâu sẫm.
Phân bố đề xuất: người làm ruộng/thợ/tiêu sư thiên về 3–5, tiểu thư/cung nữ/tu sĩ thiên về 1–2, vẫn có ngoại lệ.

## D. Thứ tự sửa đề xuất

1. B1 (kẹt) + B2 (tên lộ mã) — nhanh, ảnh hưởng chơi được.
2. #1, #7 (kích cỡ, nền mờ) — chỉ chỉnh số/CSS, thử trực tiếp.
3. #6 (sự kiện vặt → toast) + môi trường theo trong/ngoài nhà.
4. #2 (tông da).
5. #5 (nhà, bãi luyện, mua nguyên liệu, NPC gắn địa điểm) — cần bàn cơ chế trước (xem memory "bàn cơ chế trước con số").
6. #3, #4 (kế hoạch mô phỏng + chi phí) — bàn cơ chế cùng #5.

---
## E. Đã sửa (cùng ngày, phiên sau) — áp cơ chế từ bản `game/` (Thanh Hà Thành cũ)

Lấy từ `thiet-ke.md` Vòng 19–28 và `game/engine.js`: ăn ở hằng ngày (`upkeep`), đồng hồ ngày + thời lượng việc, chọn hướng cho mô phỏng (`planList`), báo cáo mô phỏng có dòng thời gian, chán việc lặp lại (`jobFatigue`), thị trường theo ngày + giới hạn hàng chợ (`mktNoise`, `mktLimit`). Mã mới: `demo/he/sinh_hoat.js` (SH); mọi số tạm ở `SH.CF`.

| Mục | Cách sửa |
|---|---|
| #1 cỡ hình | NPC trong nhà cao 11–18 % (trước 20–34), ngoài phố 7–12 %; vùng bấm của vật ×0,62 (`vat.json`, bản sửa tay cũ trong localStorage được cất sang `thanhha_vat_sua_cu`); icon địa điểm ~70 %; chân dung hộp thoại 176×290 |
| #2 da | 6 tông (`Ghep.DA`: trắng sứ, ngà, vàng nhạt, rám nắng, nâu mật, nâu đồng): chân dung ghép nhân màu lớp mặt+cổ; hình NPC nhỏ tô lại phần đầu; NPC chọn theo hash + nhóm nghề; nhân vật chính chọn ở màn bắt đầu |
| #3 #4 mô phỏng | Ngăn Mô phỏng chọn **hướng** (tĩnh toạ / làm thuê / hái thuốc / luyện võ / dưỡng thương / nghe ngóng) + 3/7/14/30 ngày, ước tính chi; chạy theo từng ngày có lớp phủ đồng hồ (sáng→tối, nút Nhanh/Dừng); **ăn ở hằng ngày** (gia_base×0,003, ở nhà ½, phòng khách điếm ×2, đói thì mất máu); dừng khi máu <30 % / hết bạc; báo cáo thu-chi, kĩ năng, tích luỹ, vật phẩm, tin, từng ngày. `moPhong(n, huong)` vẫn gọi được (bot) |
| #5 nơi chốn | **Nhà của bạn** (nghỉ miễn phí, tĩnh toạ), **Lò rèn của bạn** ở làng xuất phát, **Bãi tập võ** ở mọi thôn, **Tịnh thất** ở mọi trấn, **Chợ làng** nếu thôn thiếu; mua dược liệu/khoáng liệu theo giá ngày (giới hạn 6/loại/ngày), bán nguyên liệu (55 %), **rèn đồ sắt** (tốn 2 khoáng, thợ rèn kiếm hơn), chán việc lặp lại; Trưởng thôn + Thợ rèn là NPC thật gắn đúng địa điểm |
| #6 sự kiện vặt | Cơ duyên không người nói → thẻ gọn ở đáy, không chân dung/nút Tua nhanh/Bỏ; môi trường (rắn, đá lăn, mưa…) chỉ xảy ra ngoài trời (hub, bãi ngoài, hang…), không trong nhà; trừ máu tối đa 25 %; cách nhau ≥ 2 ngày, hồi chiêu ≥ 12 ngày; bỏ tin "ngồi uống trà" |
| #7 nền | Lớp kem 46 % phủ nền cảnh, bản đồ thế giới giảm bão hoà/tương phản + lớp kem, ghim nhỏ lại, nhãn chỉ cho nơi quan trọng và không chồng nhau |
| B1 | Có sự kiện thì tự đóng bản đồ/ngăn; không mở bản đồ khi đang sự kiện; nút "Sự kiện đang diễn ra" nổi trên mọi lớp |
| B2 | Tên văn phòng lấy tên thế lực thật (95 chỗ) |
| B3 B4 | Xem cột #6 |
| B5 | Trưởng thôn, thợ rèn có NPC |
| B8 | Nhật ký góc trái có nền tối |
| Chưa sửa | B6 tên NPC lạ; bàn tay/trang phục chân dung chưa nhân màu da; hình NPC nhỏ chỉ tô phần đầu; toạ độ vật mới (bia tập, cửa nhà, bồ đoàn, giá khoáng) là ước, chỉnh bằng Menu > Sửa vị trí vật |

**Lỗi tìm thêm khi kiểm lại bằng bot (đã sửa):** nút "Tiếp tục" của trận trong hộp thoại bị đẩy xuống dưới nhật ký trận (phải cuộn mới thấy; nhật ký nay cao tối đa 96 px); chữ hiện dần của đoạn dài (nhật ký trận) mất hàng chục giây và giấu nút (nay luôn gõ xong trong ~2 giây). Bot chạy song song 4 iframe trong tab nền cho kết quả "kẹt" giả vì hẹn giờ bị hãm — chạy từng ván ở tab nổi: seed 2 (60 ngày) và seed 4 (40 ngày) không lỗi JS, không kẹt. Bot khôn không biết kiếm bạc nên cuối ván bạc về 0 (ăn ở có thật) — người chơi cần làm việc/rèn/hái thuốc.
