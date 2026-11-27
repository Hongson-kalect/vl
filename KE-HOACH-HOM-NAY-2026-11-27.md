# Tiếp tục phiên — cập nhật cuối phiên 2026-11-27 (đọc file này trước, KHÔNG cần đọc lại lịch sử)

## Đang làm
Áp thiết kế vào `demo/` theo **`KE-HOACH-AP-THIET-KE.md`** (bảng tiến độ §5 — chỉ `grep "^| G"` hoặc grep tên bước). Tra cứu thiết kế đã gom: `tong_hop_thiet_ke/A–D`. Bàn giao phiên trước: `KE-HOACH-HOM-NAY-2026-11-26.md` (G0–G4.2, cách đo NPC / người chơi cày).

**Xong trong phiên 2026-11-27 (mỗi bước một commit, chưa push):** G5.1–G5.8, G6.1, thu liễm the_gioi/78 (L1–L7), truy sát a–c, mị lực + đạo tâm (the_gioi/79), CLAUDE.md (quy tắc giao việc cho subagent sonnet).

## BƯỚC KẾ — G10.2 P6 túi 10 ô + nhẫn trữ vật + thú cưỡi (G10.1 ✅)
Đã xong phiên này: G8.1 thân phận (`he/than_phan.js`), G9.1a quan hệ từng cặp NPC (`he/quan_he.js`). Người dùng chốt: mức truy sát hiện tại ổn; G9.1 tách 9.1a/9.1b; độ hợp NPC–NPC = (thế lực + tính cách + thân phận)/3; nhãn REL đổi theo ngưỡng.
Xong G10.1 (`he/kinh_te.js`). Kế: G10.2 P6 (B§7, the_gioi/39: túi gốc 10 ô, nhẫn +30 ô 5 dải, thú cưỡi chỉ để đi đường 5 dải nhân tốc 1,5–4, ô trang bị mới; bán ở Trân Bảo Các theo KTE.gia). Câu hỏi người dùng đang mở: kinh tế liên vùng / thế lực sinh đổi giá (không ngẫu nhiên) và đấu giá ở Trân Bảo Các — đã trả lời ý kiến, chờ chốt (G7 đang "để sau" theo Q1). Xong G9.3 (`he/xa_hoi.js`, xem dòng G9.3 bảng §5). Kế: G10 theo KE-HOACH §G10 (kinh tế giá cố định the_gioi/36, P6 túi + nhẫn + thú cưỡi, P7 chế tác, P8 bản đồ 4 tầng, P10 nhiệm vụ + cấp thế lực, M4/M5) — hỏi người dùng thứ tự trước. Còn mở G9.3: NPC chết không có kế vị (để sau, như G5.8); kết nghĩa NPC gần như không xảy ra (a ≥ 80 / 70 khó đạt với bể hảo cảm); tỉ thí / hãm hại nhiều (≈ 2 / 1,3 lần mỗi NPC mỗi năm) — chờ người dùng đánh giá. Xong thêm (the_gioi/80, duyệt): tầng quan hệ người chơi ↔ NPC (`he/tang_qh.js`: xa lạ → tri kỷ, ân nghĩa / oán, phản bội / hoá giải) và danh vọng (`he/danh_vong.js`). Để sau: kết nghĩa / bái sư (lên tri kỷ), tầng cho NPC ↔ NPC, danh vọng dùng cho lập băng / nhiệm vụ / uy tín / nấc 15. Xong G9.2 (`he/tim_den.js`, xem dòng G9.2 bảng §5). Kế: G9.3 NPC gây chuyện với nhau (A#59, A#63, A#64: thách đấu, trộm và phản ứng theo tính cách, nha môn bắt; ám sát, hãm hại, chế giễu…) — dùng S.bond (G9.1a: thù ≥ 68 mới ám sát, độ quen f đủ mới ra tay), p.bnc (G9.2) và BIET.su (tiếng đồn). Sau đó G10. Đã chặn trần hảo cảm với người chơi (±100, trần theo hành động, +15/ngày). Danh vọng: demo chỉ có thang danh tiếng anh hùng / tội đồ theo thế lực từ cực tính dấu ấn (55 §4) + NPC biết việc người chơi làm (S.viec / p.biet); thiết kế có fame[thế lực] V38 (A#58, trôi, cộng vào hảo cảm NPC) và nhiều chỗ dùng 'danh tiếng' (37 lập băng, 40 đăng nhiệm vụ, 20/21 uy tín, 32 nấc 15) nhưng chưa có bước G và công thức chung — chờ người dùng chốt.
G9.1a+ bể hảo cảm / thù đã làm theo đề xuất người dùng (xem dòng G9.1a+ bảng §5). Đã đo lại truy sát sau bể/phai: gần như không đổi (không hệ thống 0–9 đợt, mô phỏng 9–32 đợt, 1/6 chết không do bước này — code trước phiên f9c87a0 cũng chết y hệt ở hạt 1 ngày 64; còn mở: thích khách bị chọn hoà giải vẫn giết người chơi). Mẹo đo: chép x08 vào demo/ tạm rồi eval(fetch) thay vì dán; xoá file tạm sau khi đo.
Còn mở từ G8.1/G9.1a: Dân làng thuộc thế lực lấy thân phận theo lĩnh vực thế lực; tagFx vay / bán tin / mua vũ khí / nghe ngóng chờ cơ chế; số hợp/khắc 13 thân phận mới tạm (`TP.CF.rel`); quan hệ thế lực khác nhau = 0 vì demo chưa có phe đại cục; thù định sẵn hay gặp nhau phai sau 2–3 tháng (bản cũ cũng vậy) — người dùng chưa đánh giá; bạn bè tăng đều (hảo cảm cặp không trôi).

## Chốt của phiên (đừng bàn lại)
- **Chú ý (G5.1):** đại cảnh giới +18 / tiểu +7 / tầng công pháp +2,2, dồn dập ×1,35 (≤ ×2,4). Không thu liễm: cùng nút ×1, nút kề quen ×0,7 / lạ ×0,4; người quen ở xa chỉ biết khi gặp lại (p.bn) hoặc nghe tin lan (sang đại cảnh giới = tin thế giới).
- **Ác ý cần lý do:** kẻ đứng sau phải có chú ý ≥ 40 / thèm muốn ≥ 25 / nghi ngờ ≥ 38 / thù (hảo cảm ≤ −10); tính xấu chỉ tăng động cơ. Bỏ độ nóng +0,5/ngày (ván 30 ngày bản cũ). Cao nhân hơn ≥ 2 đại cảnh giới: chú ý ×0,2.
- **Bị săn khi lạm dụng hệ thống là hệ quả có chủ ý**, không giảm quá mạnh.
- **Truy sát:** chuỗi tối đa 3 đợt; chỉ ≥ 2 đợt bạo lực (cướp / chặn đường / thích khách) bị né mới leo thang thành thích khách; thua thích khách = đại thương, chết chỉ khi đang đại thương; vu oan (người không tà ác / âm hiểm) cần hảo cảm < 0; kẻ thuê theo cảnh giới THỂ HIỆN, trần nấc thật + 2; lối thoát: đi xa > 2 bước, hết tiền thuê, hoà giải, báo quan, kẻ đứng sau nản (đạo tâm < 30).
- **Thu liễm (the_gioi/78 L1–L7):** tu luyện ×0,8; che tiểu cảnh giới / tầng công pháp hoàn toàn, đại cảnh giới / tu vi vọt còn 25%; cảnh giới thể hiện S.lo chỉ tăng; che sâu người quen nghi; lộ khi bỏ thu liễm, phát lực, khoe, đánh mà đối thủ còn sống; công theo cảnh giới thể hiện.
- **Phát lực / uy áp (G6.1):** chỉ ảnh hưởng quan hệ bên ngoài, **không ảnh hưởng tu luyện**: lộ cảnh giới, chú ý ×1,3 / ×1,6 + nền mỗi ngày, công ×1,07 / ×1,14, dọa lui dễ hơn, sinh thù với hiếu thắng / ái kỷ / khinh người / hay ghét, khiêu chiến nhiều hơn. Nể sợ chỉ làm DỊU ác ý (menace bản cũ là code chết; phần âm không sinh thù).
- **Kết trận (G5.8, hướng 1):** bỏ công tắc thu liễm trong trận; đánh tới khi gục; kẻ gục chịu chết / trả giá / cầu xin → kết liễu / tha / nhận giá; NPC bị giết rời thế giới (p.chet, kế vị để sau); bạn gục trước kẻ ác ghét bạn → đại thương.
- **Mị lực + đạo tâm (áp cả hai; đạo tâm ảnh hưởng tu luyện + đột phá):** daoF và hệ số đột phá chuẩn hoá ở gốc 70 = ×1. Tên trường `S.dao_tam` / `p.dt` (S.tc.dao là tư chất đao), `p.mi`.
- **Subagent:** việc máy móc (đo, sửa theo mẫu, đọc rộng) giao sonnet; phiên chính kiểm kết quả + diff (CLAUDE.md).

## File chính của phiên
`demo/he/`: `chu_y.js` (CY: chú ý, thu liễm / mức thể hiện, nghi ngờ / thèm muốn, độ nóng, kẻ đứng sau, nể sợ, lộ thực lực), `truy_sat.js` (TS: 8 kiểu ra tay + chuỗi, dò hỏi / lấp liếm G5.7), `ket_tran.js` (KT, G5.8), `mi_dao.js` (MD), sửa `an_y.js` (chỉ còn thách đấu / đòi chia tự chế), `hap_thu.js` (sửa lỗi kho báo xong không lên nấc do số lẻ), `tin_lan.js` (TL.tao ncBiet), `thuong.js` (TT.chet(lý do)). UI: `ui/ngan_keo.js` (4 nút mức thể hiện + dòng mị lực / đạo tâm ở Hồ sơ), `ui/hoi_thoai.js` (kẻ bịt mặt ẩn danh, lời kẻ gục), `ui/tran_ui.js` (bỏ ô thu liễm). Tài liệu: `the_gioi/78`, `the_gioi/79`.

## Cách kiểm (quan trọng)
- Bot: `index.html?bot=7&kieu=khon&ngay=60&buoc=1200&tre=1`, đọc `window.BOT_KQ.loi`. Xoá cache: `fetch(f,{cache:'reload'})` + `localStorage.clear()`; vào ván `#st_go`.
- **Đo truy sát / tăng tiến:** `tools/he/x08_do_truy_sat.js` — dán nguyên file sau khi vào ván, `CHAY(ten, { so: 3, s0, ngay: 120, mp: 15, lam: true, thu, the, cp })`. Mỗi lệnh ≤ 3 hạt (javascript_tool cắt ~30 s và để trang hỏng → tải lại). **Làng xuất phát cố định theo hạt** — start.js chọn làng ngẫu nhiên, đo không cố định làng thì không so được.
- Lưu ý khi thử trên bản sao: `TG.khoiPhuc` thay đối tượng NPC → lấy lại `NPCS[id]` sau khi khôi phục.
- Số đo cuối (làng cố định, có làm việc): không hệ thống 0–9 đợt / 120 ngày; hấp thụ mô phỏng 11–35 đợt; tổng 1/36 hạt chết. Chi tiết: KE-HOACH §5 các dòng G5.x, G6.1, "Mị lực + đạo tâm".

## Lỗi / việc còn mở
- Chưa đo lại tốc độ lên nấc của NPC sau đạo tâm (NPC gốc 40–85).
- Người chơi chỉ làm việc vẫn bị săn vài lần vì giàu (≈ 3.000 bạc) — đúng bản cũ, chờ người dùng đánh giá.
- Thu liễm lâu: 3/6 hạt hết bạc (công theo cảnh giới thể hiện + tiền phạt).
- Để sau: trả giá bằng vật / tin / thần phục, bắt giam, NPC kế vị; mị lực M2 / M4 (tin lan, độ quen, buôn bán).
- Cũ từ phiên trước: `cuong_tin`, `thuong_de_tu` chưa là tag chính của ai; bạc NPC ít chỗ tiêu; 8 tag mô phỏng chưa có hành động; bot `kieu=ngau` kẹt bản đồ. `tools/anh/t251_gan_toc_chuan.py` chưa commit (không thuộc việc này).
