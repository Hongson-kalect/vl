# Tiếp tục phiên — 2026-11-26 (đọc file này trước)

## Đang làm
Áp thiết kế vào `demo/` theo **`KE-HOACH-AP-THIET-KE.md`** (G0–G10, bước nhỏ; bảng tiến độ ở mục 5). Tra cứu thiết kế đã gom: `tong_hop_thiet_ke/A–D` (A = thiet-ke.md 122 cơ chế; B = the_gioi hệ thống; C = kĩ năng/bí cảnh/P0–P10; D = demo hiện có). Câu đã chốt Q1–Q8 ở mục 3 kế hoạch.

**Xong hôm nay:** G0.1 chụp/khôi phục thế giới · G0.2 chế độ ngầm · G0.3 sự kiện không sửa TOAN · G0.4 số ngẫu nhiên theo ngày · G4.1 tin có cấu trúc.
**Xong thêm:** G1.1 mô phỏng chạy trên bản sao (`demo/he/mo_phong.js`).
**Xong thêm:** G1.2 khí vận nội bộ + thiên đạo phục kích (đo Q4: mọi nấc đều chết sau ~1,2–2× độ sâu → giữ chạy tới khi chết).
**Xong thêm:** G1.3 báo cáo mô phỏng + lớp phủ "Đang nghe".
**Xong thêm:** G1.4 tin mô phỏng vào Sổ thiên cơ.
**Bước kế:** G2.7 NPC phát triển (thêm 2026-11-26, trước G3.1) — chờ duyệt the_gioi/77 §4 (C1–C5), rồi làm G2.7a ngộ tính + NPC đột phá theo luật người chơi → b công pháp NPC → c bí cảnh/cơ duyên → d đo đường cong. Phát hiện: người chơi lên nấc nhanh hơn NPC ~10 lần (2 tuần vs 170 ngày) ngay cả khi không dùng hệ thống.

## Chốt quan trọng (đừng bàn lại)
- Mô phỏng = bản độc lập với thực tại ("radio tương lai"): chụp → chạy ngầm → báo cáo → khôi phục; thực tại chỉ trừ **bạc + tâm lực** và nhận thưởng chọn một. Khí vận chỉ giảm bên trong.
- Trong bản sao: sự kiện được kích hoạt; nhân vật tự hành **theo giờ** theo tag; **mọi lúc game yêu cầu chọn thì dừng hỏi người chơi**; đi lại theo tag/ngẫu nhiên.
- Độ dài: bản đầu chạy tới khi chết (có trần kĩ thuật), đo số ngày sống theo nấc; quá dễ thì đề xuất giới hạn theo cảnh giới rồi hỏi.
- Thưởng không giảm khi chết; không có bạc; đột phá không dùng đan trong mô phỏng → nhận thẳng cảnh giới.
- Giá thị trường CỐ ĐỊNH (đầu cơ để sau). Tính cách người chơi theo xuất thân.

## Gợi ý làm G1.1 (đã nghĩ sẵn)
- File mới `demo/he/mo_phong.js` (`MP`): `MP.chay(huong)` = `c = TG.chup()` → `TG.batNgam()` → đặt `RNG.hatLech` (số riêng mỗi lần) → vòng theo giờ: mỗi bước chọn 1 việc (tạm dùng `SH.chonViec`/HUONG cho tới G2.1), gọi `ddTroiGio(gio)` để thời gian/ngày trôi → dừng khi chết / trần ngày / có `S.dang` cần lựa chọn (G3.1 sau) → gom báo cáo từ `TG.buf` + chênh lệch trạng thái → `TG.tatNgam()` → `TG.khoiPhuc(c)` → trừ phí → lưu báo cáo `S.mp_bao`.
- Thưởng (G1.5) lấy từ chênh lệch trước/sau trong bản sao (tích luỹ `S.dp.td`, tầng kĩ năng `S.kn`, nấc nếu đột phá không đan).
- `SH.mp` đang được AY/SH dùng để biết "đang mô phỏng" → đổi sang kiểm `TG.ngam` khi viết MP.
- Đo thời gian chạy (yêu cầu Q6: báo nếu chậm). Tham chiếu: 10 ngày thế giới ~16 ms, chụp ~490 KB, khôi phục 5 ms.
- G1.7 sau đó: gỡ mô phỏng thời gian thật trong `he/sinh_hoat.js` (SH.bat/ngay/xong/apLuc, nút 3/7/14/30), gỡ `he/thi_truong.js` + chỗ gọi TTR.

## Hàm nền đã có (dùng lại)
- `he/the_gioi.js`: `TG.chup()`, `TG.khoiPhuc(c)`, `TG.van()` (dấu vân tay để so), `TG.batNgam()/tatNgam()/chayNgam(fn)`, `TG.buf` (nhật ký khi ngầm: {n, g, t, c}), `TG.ngam`.
- `he/rng.js`: `rK(kenh, ...khoa)`, `rKint`, `rKpick`, `rS()` (dãy riêng mô phỏng), `RNG.lech`/`RNG.hatLech` (móc cho G1.2: lệch dần theo khí vận). Hành động người chơi vẫn dùng `rnd()`.
- `demo.js`: `evCua(d)`, `evDang()` (S.dang = {id, step, queue, bat, tien_do, qh_gan}); `themTin(o)`, `tinHien()`, `tinChu(x)` (tin = {id,t,ngay,ve,khoa,nguon,ro,st,node}; nguồn 'mo_phong' DÀNH cho tin từ mô phỏng, ro=true).

## Cách kiểm (quan trọng)
- Cổng 8810 thường bị phiên khác chiếm → thêm tạm cấu hình `demo_b` (python http.server 8812 --directory demo, autoPort false) vào `.claude/launch.json`, `preview_start demo_b`, xong thì `git checkout .claude/launch.json`.
- Trình duyệt cache JS mạnh: `for (f of [...]) await fetch(f,{cache:'reload'}); localStorage.clear(); location.reload()`. Vào ván: `document.querySelector('#st_go').click()`.
- Gói cả bài kiểm vào 1 lệnh JS trả về object kết quả; chỉ chụp/zoom khi có giao diện.
- Bot: `index.html?bot=SEED&kieu=khon&ngay=60&buoc=1200&tre=1`, đọc `window.BOT_KQ` (loi, nan, ket, su_kien).

## Cách giao subagent (đã dùng, hiệu quả)
- Sonnet cho bước máy móc có số chốt; brief: đọc mục 1 kế hoạch + nguồn cụ thể (A#…, Vòng N), file được sửa, điều kiện xong, luật "không thêm cơ chế, mâu thuẫn thì dừng báo, không chạy trình duyệt, không commit, không sửa TODO/kế hoạch", báo cáo ≤20 dòng.
- Sau đó CHỈ grep điểm rủi ro (hàm mới, tên đổi, giá trị gán) + kiểm trình duyệt + bot. Mỗi lần đều bắt được 1–2 lỗi subagent sót (devCua(d); nguồn 'mo_phong' gắn nhầm; chip MỚI không hiện).
- Tự làm: bước nhỏ, hoặc bước cốt lõi (G1.1, G1.5, G2.1, G3.1).

## Trạng thái git
Chưa commit gì từ đầu phiên. File mới: `KE-HOACH-AP-THIET-KE.md`, `KE-HOACH-HOM-NAY-2026-11-26.md`, `tong_hop_thiet_ke/`, `demo/he/{the_gioi,rng,an_y,thi_truong,sinh_hoat}.js`. Sửa: `demo/{demo,luu,bot,start,index.html}`, `demo/ui/{hoi_thoai,ngan_keo,...}`, `TODO.md`. (Một số thay đổi `ghep.js, nen.js, npc_cd.js, canh.js, the.css, vat.json` có từ phiên trước.) `an_y.js`, `thi_truong.js` và mô phỏng thời gian thật trong `sinh_hoat.js` là bản tự chế lệch thiết kế — giữ tạm, sẽ thay ở G1.7/G5.

## Lỗi còn mở
- Báo cáo mô phỏng cũ đếm tin mới bằng độ dài danh sách → sai khi đủ 40 tin (thay ở G1.3).
- Bot ngẫu nhiên (`kieu=ngau`) vẫn kẹt ở bản đồ thế giới (lỗi cũ trong BAO-CAO-LOI-2026-11-26.md).
