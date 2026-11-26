# Tiếp tục phiên — cập nhật cuối phiên 2026-11-26 (đọc file này trước, KHÔNG cần đọc lại lịch sử)

## Đang làm
Áp thiết kế vào `demo/` theo **`KE-HOACH-AP-THIET-KE.md`** (bảng tiến độ ở mục 5 — chỉ `grep "^| G"` khi cần). Tra cứu thiết kế đã gom: `tong_hop_thiet_ke/A–D`. Tài liệu mới của phiên: `the_gioi/75` (bộ 32 tính cách), `76` (hành động × công thức tag), `77` (NPC phát triển + hấp thụ thưởng + đo tốc độ).

**Xong (đều đã commit, mỗi bước G một commit):** G0, G4.1, G1.1–G1.7, G2.1–G2.6, G2.7a, G2.7b, G2.7e (1, 1b, 1c, 2), G2.7c (1–3), G2.7d, G3.1, G3.0 + G3.2.

## BƯỚC KẾ — chờ người dùng: chọn thang thời gian C3 (the_gioi/77 §21) và chơi thử; sau đó G3.3 (bí cảnh trong mô phỏng) → G5.1–5.5
Xong trong phiên (mỗi bước một commit): G2.7e (1, 1b, 1c, 2), G2.7c (1, 2, 3), G2.7d (đo), G3.1, G3.0 + G3.2. Chi tiết + số đo: the_gioi/77 §10–22; mục "tạm": §11.
Module mới: `he/hap_thu.js` (HT), `he/co_duyen.js` (CD), `he/tin_lan.js` (TL, S.tin_tg), `he/tranh_doat.js` (window.TDO), `he/bi_canh.js` (BC, S.sktg). Mọi số trong CF là tạm (T3).
Lưu ý tên toàn cục đã trùng: `S.tl` là thể lực, `TD` là bảng thái độ (demo.js) — đừng dùng lại.

## Chốt quan trọng của phiên (đừng bàn lại)
- **Mô phỏng** = bản sao độc lập ("radio tương lai"); phí bạc 28×1,55^(đại−1)×xuất thân + 20% tâm lực, 1 lần/ngày; bản sao **tự đột phá** khi tích luỹ đầy; thưởng chọn một (cảnh giới ≤1 đại / tích luỹ / thuần thục / kĩ năng học được); chưa chọn thì không mô phỏng tiếp. Giữ "mỗi hướng = một bộ tag dựng sẵn" (31 §4 câu 1).
- **G2.7e (the_gioi/77 §6):** giảm mạnh hệ số tu luyện gốc; thưởng mô phỏng vào kho hấp thụ — **chủ động** (tĩnh toạ chọn số giờ) + **bị động** (cộng khi tu luyện); hệ số hấp thụ ∝ hệ số tu luyện (tâm pháp ×T); mô phỏng tiếp thì bỏ thưởng cũ; học công pháp mới (mọi nguồn) tốn thời gian = điểm lĩnh ngộ (`KN.diemHoc`) ÷ hệ số hấp thụ; lĩnh ngộ tương tự; cảnh giới hấp thụ xong chắc chắn lên.
- **Cách A:** tag cố định, hành động = công thức tag (`du_lieu/hanh_dong.json`), áp lực trên tag tăng đều (không ∝ nền — đo: ∝ nền cho tần suất ≈ nền²). Bộ chọn chung `demo/he/chon.js` cho NPC + nhân vật mô phỏng.
- **Tính cách:** 32 tag (`du_lieu/tinh_cach.json`), trung_dung là nhãn, bao_thu→giu_mon, hồ sơ tag chính/phụ (`p.tag_w`), người chơi thợ rèn = cần cù + trọng nghĩa. Biết tính cách khi đủ quen (`S.quen`, ngưỡng 8/18/35), chưa quen chỉ "đoán".
- **G9.1 đã gộp sẵn (ghi chú trong kế hoạch):** hợp/khắc tính cách (`tinh_cach.json → hop_khac`, 65 cặp); tách "quen" và "biết"; lan truyền tính cách qua quan hệ; không NPC tìm đến chỉ để kể; biết tăng nền gắn hành động + lọc liên quan + vào sổ; kênh chính "dò hỏi về X". Mở: kể nhầm vô tình?
- **Một bộ luật người chơi/NPC (29 §5.7):** ngộ tính từng người (thiên kiêu hiếm: 7/561), NPC đột phá như người chơi (`DP.tiLeChung`; hành động NPC = 16 giờ / số hành động/ngày quy ra buổi 3 giờ), hỏng mất **một phần** tích luỹ (30/50/60%) + bị thương. NPC có công pháp thật (`p.kn`, tham ngộ: thế lực → sư phụ → mua), thiếu tâm pháp không lên nấc 5. Lợi thế riêng người chơi = mô phỏng.

## File chính đã tạo / sửa trong phiên
`demo/he/`: `mo_phong.js` (MP), `chon.js` (CHON), `tinh_cach.js` (TCG, nạp trước demo.js), `npc_hq.js` (NHQ), `dot_pha.js` (tiLeChung, hsNgo), `ky_nang.js` (diemHoc, tienDo, cuaNpc), `sinh_hoat.js` (gọn: không còn mô phỏng cũ), `an_y.js`; `thi_truong.js` đã gỡ. Dữ liệu: `the_gioi/du_lieu/{tinh_cach,hanh_dong}.json` → xuất bằng `node tools/he/x01_xuat_data_he.js` (→ `demo/data_he.js`).

## Cách kiểm (quan trọng)
- Cổng 8810 hay bị phiên khác chiếm → thêm tạm `demo_b` (python http.server 8812 --directory demo, autoPort false) vào `.claude/launch.json` bằng script python, `preview_start demo_b`; xong `git checkout .claude/launch.json` + `preview_stop`.
- Xoá cache: `for (f of [...]) await fetch(f,{cache:'reload'}); localStorage.clear(); location.reload()`. Vào ván: `#st_go`.
- Bot: `index.html?bot=7&kieu=khon&ngay=60&buoc=1200&tre=1`, đọc `window.BOT_KQ.loi`.
- **Đo NPC 365 ngày:** sao chép `NPCS.filter(p=>!p.vo)` bằng JSON, đặt `p.nv=0; p.x={}; p.bt=0; delete p.kn; NHQ.dam(p)`, lặp `CHON.npcNgay(p, lcg(p.id+7))`; lưu/khôi phục `S.tin`.
- **Đo người chơi cày:** `TG.chup()` + `TG.batNgam()`, học 1 tâm pháp (`KN.hoc(id,'thử',true)`), lặp: đủ 100 và `!DP.chan().length` thì `DP.thu([])`; quá 16 giờ thì `ddTroiGio(24-S.gio)`; còn lại `DD_ACT.find(x=>x.k==='luyen').run({id:'noi_tu_luyen',ten:'Nhà',nhom:'tu'})` rồi `ddTroiGio(3)` (run KHÔNG tự cộng giờ); cuối `TG.tatNgam(); TG.khoiPhuc(c)`.
- Gói mỗi bài kiểm vào 1 lệnh JS trả object; xong mỗi bước G: ghi TODO, bảng tiến độ, "Bước kế" ở file này, **tự commit** (không push).

## Lỗi / việc còn mở
- `cuong_tin`, `thuong_de_tu` chưa là tag chính của NPC nào (cần phe đại cục; bảng thân phận thiếu). Suy thân phận theo chức vụ còn thô.
- Bạc NPC chỉ tăng (ít chỗ tiêu). Giao du NPC chưa hệ quả (G9.1). Người chơi chưa có tình trạng bệnh/sung.
- 8 tag mô phỏng chưa có hành động (tìm thầy, rò la, làm thuê, buôn bán, tuần tra, điều tra, giữ khu, trốn tránh).
- Bot `kieu=ngau` kẹt bản đồ thế giới (lỗi cũ, BAO-CAO-LOI-2026-11-26.md). `tools/anh/t251_gan_toc_chuan.py` chưa commit (không thuộc việc này).
