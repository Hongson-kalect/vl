# Tiếp tục phiên — cuối phiên 2026-11-28 (đọc file này trước, KHÔNG cần đọc lại lịch sử)

## Đang làm
Áp thiết kế vào `demo/` theo `LO-TRINH-SAU-G9.md` (thứ tự 10 bước **đã duyệt**). Phiên này xong **bước 1–4**: G10.2 túi / nhẫn / thú cưỡi, G10.3 chế tác, bước 3 vòng đời NPC + kế vị + bắt giam, G10.5a/b/c (cấp thế lực, bảng nhiệm vụ + treo thưởng, nhân mạch). Đã commit hết, chưa push.

## BƯỚC KẾ — Bước 5: G10.4 (P8) bản đồ 4 tầng + chốt chặn vào vùng
- Mở nguồn: B§4, `the_gioi/11` §2–4 (quyền vào nút là ĐX), `18` §3–4, `36` §6, `38` §2. Chi tiết ở `LO-TRINH-SAU-G9.md` "Bước 5".
- **Phải viết đề xuất `the_gioi/83-…md` cho người dùng duyệt trước khi code** (nút nào có chốt, phí / thuế qua ải, hàng cấm, ai canh, nối thư giới thiệu G9.2 / thân phận G8.1 / hối lộ / vũ lực / treo thưởng 4b).
- Đầu phiên: hỏi các câu chốt của bước 5.

## Chốt của phiên (đừng bàn lại)
- **Túi (G10.2):** 10 ô; 1 loại = 1 ô, chồng tối đa 9999; công pháp / vũ khí / pháp bảo / thú cưỡi / nhẫn / trang phục mỗi món 1 ô; đồ đang đeo không chiếm ô; túi đầy thì bỏ vật, mua không mất tiền. Nhẫn +30 ô; thú cưỡi ×1,5–4. **Đi đường tính theo giờ** (km/80×24 ÷ tốc). Mị lực M2 (trang phục) để sau.
- **Màu vật (G10.3):** khác màu = loại riêng (`S.tuiMau`); nguyên liệu gọi **giai** (Nhất … Ngũ giai) vì "phẩm" đã dùng cho công pháp; màu hiện bằng **nền ô** (chưa có ảnh vật / sách).
- **Chế tác:** p = 0,6 + 0,02 × (tư chất − tối thiểu), kẹp 0,5–0,95; **hỏng không ra sản phẩm**; công thức dải 1–2 mua; lò phàm / linh / bảo theo tầng; ô vũ khí (+≤25% công, cùng binh khí); pháp bảo trong trận + NPC chế tác để sau (`the_gioi/81`).
- **Vòng đời NPC:** thọ 90 / 120 / 160 / 220 / 300 (+200 nấc 19), ±8 năm; kế vị kéo chuỗi theo thứ tự danh sách chức vụ; cuối chuỗi sinh NPC 18 tuổi cùng nước, cùng nút. Thua quan binh khi thù ≥ 30 → giam 2 ngày + trọng thương, thù về 5. Trả giá khi gục: bạc / vật / tin (thần phục để sau).
- **Thế lực (4a):** chọn vai trò khi gia nhập; lương = 2 × tầng × cấp × 20 bạc; nhiệm vụ thành viên 13 vai × 3; **thăng cấp đã hạ: ngày tối thiểu 7 / 20 / 45, uy tín 20 / 85 / 230, GIỮ nấc giữ cấp** (`the_gioi/du_lieu/giai_doan_1.json`).
- **Bảng nhiệm vụ (4b):** thưởng = BASE × 0,1/0,2/0,4/0,8 × 0,4; thanh trừng yêu thú **sinh nút vùng yêu thú thật**; truy bắt NPC phạm tội (giết / mưu hại bắt trượt); người chơi thù quan phủ ≥ 40 → treo thưởng + NPC thợ săn. Loại 3 / 5 / 6 + NPC tự nhận việc + người chơi đăng việc: để sau.
- **Nhân mạch (4c, `the_gioi/82`):** kết nghĩa / bái sư / đạo lữ → tầng 4; thỉnh giáo 5 ngày; đạo lữ cùng nút ×1,1; **không tiếp tế, có xin bạc** nhiều nấc chờ + đề xuất số bạc; danh vọng bù uy tín ≤ 25% ngưỡng.

## File chính của phiên
`demo/he/`: `hanh_trang.js` (HTR: túi, màu, ô trang bị, Trân Bảo Các), `che_tac.js` (CTC), `vong_doi.js` (VD), `the_luc_cv.js` (TLC), `nhiem_vu.js` (**NVB** — không dùng `NV`, đó là hệ nhân vật), `nhan_mach.js` (NM); sửa `ket_tran.js`, `chien.js`, `bi_canh.js`, `demo.js` (gioDi / chuDuong / di, ddQuyen chuc_vu, npcAct dau), `ui/ngan_keo.js`, `ui/tran_ui.js`, `ui/hoi_thoai.js`, `ui/khung.js`, `start.js`, `index.html`. Dữ liệu: `tools/he/x01` xuất thêm `tui_goc_o`, `chuc_vu_tl`, `chuc_vu_mau`. Tài liệu mới: `the_gioi/81`, `82`; sửa `20` §2.

## Cách kiểm (quan trọng)
- Bot: `index.html?bot=7&kieu=khon&ngay=60&buoc=1200&tre=1`, đọc `window.BOT_KQ.loi`. Xoá cache `fetch(f,{cache:'reload'})` + `localStorage.clear()`; vào ván `#st_go`. Bot **không** gia nhập thế lực, không chế tác, không nhận nhiệm vụ → các hệ mới phải thử tay bằng JS (xem `TEST-TU-KIEM-2026-11-28.md`).
- Đo tăng tiến / truy sát: `tools/he/x08_do_truy_sat.js` — chép tạm vào `demo/_x08_tam.js`, `(0,eval)(await (await fetch('_x08_tam.js')).text())`, `CHAY(ten,{so:2,s0:1,ngay:120,lam:true[,mp:15]})`, **xoá file tạm sau khi đo**. Làng cố định theo hạt.
- Số đo phiên này: tự tu nấc 3 → 3 / 120 ngày; hấp thụ mô phỏng mỗi 15 ngày 3 → 7 và 3 → 10.
- Sửa JSON `the_gioi/du_lieu/*.json` bằng sửa đúng dòng (file dùng **CRLF**; `sed -i` đổi xuống dòng → diff cả file); rồi `node tools/he/x01_xuat_data_he.js`.

## Lỗi / việc còn mở
- Chưa đo lại tốc độ lên cấp 4 sau khi hạ số (ước ~100–120 ngày khi có hệ thống).
- NPC chưa có vũ khí (người chơi +≤25% công) — có thể lệch truy sát, chưa đo lại.
- Thọ cao → 10 năm đầu gần như không ai chết già; kế vị dùng thứ tự danh sách chức vụ thay vì `cap` thật (`DATA_HE.chuc_vu_tl` đã có).
- NPC tự do (không thế lực) gần như không có → chuỗi kế vị thường kết thúc bằng người mới.
- Người chơi chưa có tuổi / thọ; tầng quan hệ NPC ↔ NPC (`80` A7); thần phục khi thua; pháp bảo + ô hộ thân trong trận; NPC chế tác; công thức dải 3+; đan tiến trình chưa nhân màu.
- Cũ: `tools/anh/t251_gan_toc_chuan.py` chưa commit (không thuộc việc này); bot `kieu=ngau` kẹt bản đồ; 8 tag mô phỏng chưa có hành động.
