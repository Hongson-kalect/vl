# Luồng mới — 3 phase, 12 bước (chốt hướng 2026-12-02)

Thay "Bước 5 — G10.4 bản đồ 4 tầng" của `LO-TRINH-SAU-G9.md`. Bước 1–4 của lộ trình cũ (đã xong) giữ nguyên.
Mỗi bước: một mục tiêu, kiểm được. Xong bước → bot không lỗi JS + kiểm trình duyệt phần có giao diện → ghi `TODO.md`, ✅ bảng dưới, tự commit (không push).
Quy tắc cũ vẫn áp: làm theo cơ chế + số đã chốt; chỗ trống đặt số tạm vào `CF` ghi "tạm"; lệch thiết kế → dừng hỏi; ý mới ghi §6 "Để sau".

## Tiến độ
| # | Bước | Trạng thái | File code |
|---|---|---|---|
| 1 | World Map & Node System | ✅ 2026-12-02 (dữ liệu; chưa nối demo) | tools/anh/t253_nang_cap_dia_diem_tab.py, du_lieu/khuon_dia_diem.json, dia_diem_khu.json, the_gioi/86 |
| 2 | Fog of War & Exploration | ✅ 2026-12-02 | demo/he/suong_mu.js, ui/ngan_keo.js, index.html, the_gioi/87 |
| 3 | Location UI | ✅ 2026-12-02 (giao diện tạm) | demo/ui/hub.js, ui/canh.js, nen.js, data.js, the_gioi/88 |
| 4 | Faction & Internal Scenes | ✅ 2026-12-02 (giao diện tạm; hành động chưa có tác dụng) | demo/ui/noi_canh.js, data_noi_canh.js, tools/he/x05_noi_canh_the_luc.js, the_gioi/89 |
| 0 | Thời gian theo tháng + tinh lực (the_gioi/91) | B0.1–B0.6 ✅ 2026-12-03; NPC dùng tinh lực + nhu cầu ✅; còn B0.7, đổi hạn ngày→tháng, sự kiện sinh vai (104 §5) | demo/he/thang.js, demo/he/nhu_cau.js |
| 5 | World State & Time | | |
| 6 | NPC Life Cycle | | |
| 7 | Faction & Economy Simulation | | |
| 8 | Event System | | |
| 9 | Character Stats & Basic Combat | | |
| 10 | Combat Engine | | |
| 11 | Advanced Combat | | |
| 12 | Cultivation & Martial Arts Balance | | |

---
## Phase 1 — World Foundation (người chơi đi lại, kiểm hành động; chưa chạy mô phỏng mới)

### 1. World Map & Node System
- Làm: schema node + đồ thị toàn Đại Dực; script xuất từ `the_gioi/du_lieu/*` (`ban_do.json`, `dia_diem_*.json`, `khu_*.json`…) ra `demo/data_node.js` (kiểu `x01_xuat_data_he.js`: sửa JSON → xuất lại, không sửa tay).
- Node: `id` ổn định, `loai` (Thành/Trấn/Làng/Tông môn/Hiểm địa/Cảng/Ngoại vi…), `vung`, `toa_do` (lưới, chỉ để vẽ), `the_luc_chu`, `canh[]` (nối + số ngày + loại đường), `nguy_hiem`, `cho[]` (5 cố định + lô đất động), `tag`.
- Di chuyển: **đồ thị cạnh–ngày** (khớp `ngayQua` + mô phỏng 1 lần/ngày). Toạ độ chỉ để vẽ.
- Màn địa điểm tối thiểu (danh sách nút hành động) để kiểm hành động; bỏ khi xong bước 3. Chế độ "mở hết bản đồ" cho bước này.
- Kiểm: đồ thị liên thông; mọi node đến được từ điểm xuất phát; mỗi loại node có bộ hành động tối thiểu; bot đi hết node không lỗi JS.
- Cần chốt trước: số node ước lượng (nếu hàng trăm → chia theo vùng); node hiện có ở demo (`dia_diem_*`) giữ id cũ hay đổi.

### 2. Fog of War & Exploration
- 4 trạng thái: Unknown → Rumored → Discovered → Visited. Rumored nhận từ tin lan (`tin_lan.js`) / lời kể; Discovered khi thấy từ node kề / bản đồ; Visited khi đặt chân.
- Mini-map góc trái; công tắc debug "mở hết".
- Kiểm: bot đi → trạng thái đổi đúng; lưu / nạp ván giữ trạng thái.

### 3. Location UI
- Tab 1: layout point&click — 5 điểm cố định + 4 lô đất động (Trấn/Thành). Tab 2: danh sách thẻ ngang cho Ngoại vi. Làng: bản rút gọn.
- Kiểm: duyệt từng loại node trong trình duyệt; lô đất động sinh / mất theo thế lực + sự kiện (số lô tạm).
- Cần đối chiếu: "5 cố định + 4 lô động" có trong thiết kế gốc? (`tong_hop_thiet_ke`, `the_gioi/`). Nếu chưa → hỏi, ghi §6.

### 4. Faction & Internal Scenes
- Cảnh con trong thế lực: Tông môn, Thế gia, Thương hội, Tiêu cục, Võ quán, Quan phủ; tab ngang theo loại.
- Gắn vào hệ có sẵn: `the_luc_cv.js` (chức vụ, uy tín, lương), `nhiem_vu.js` (bảng nhiệm vụ). Không làm lại.
- Kiểm: mỗi loại thế lực mở được cảnh con; hành động trong cảnh gọi đúng hệ cũ.

---
## Phase 2 — World Simulation (đa số hệ đã có từ G0–G10: bước này là **gắn vào node mới**, không viết lại)

### 5. World State & Time
- Trạng thái node (yên / loạn / dịch / phong toả…), chuyển trạng thái theo ngày; ghép `the_gioi.js` (TG), `rng.js`, `mo_phong.js` (MP, bản sao độc lập với thực tại).
- Kiểm: 365 ngày mô phỏng không lỗi; trạng thái node đổi có nhân quả ghi lại được.

### 6. NPC Life Cycle
- NPC có chỗ đứng = node; di chuyển theo cạnh–ngày; mục tiêu / nhu cầu / hành vi dùng `chon.js`, `tinh_cach.js`, `npc_hq.js`, `dot_pha.js`, `hap_thu.js`.
- Mở từ lộ trình cũ: NPC tự nhận việc trên bảng; tầng quan hệ NPC↔NPC (`80` A7); kế vị dùng cấp thật.
- Kiểm: đo tốc độ lên nấc NPC 365 ngày (cách đo: file bàn giao), làng cố định hạt.

### 7. Faction & Economy Simulation
- Thương đoàn chạy hàng giữa node, giá theo vùng, sơn tặc cướp tuyến, tranh chấp thế lực (`tranh_doat.js`). Thang giá đã chốt 1/30 (G10.1).
- Kiểm: giá chênh vùng có ý nghĩa; tuyến bị cướp thì giá đổi; không lạm phát trong 365 ngày.

### 8. Event System
- Sự kiện phát sinh theo node + điều kiện + hậu quả; người chơi can thiệp có lựa chọn quan trọng (`co_duyen.js`, `bi_canh.js` + 439 cơ duyên).
- Kiểm: sự kiện kích đúng điều kiện; hậu quả ghi vào trạng thái node / thế lực.

---
## Phase 3 — Character & Combat (⚠ cần đối chiếu thiết kế đã chốt trước khi làm)

### 9. Character Stats & Basic Combat
- Chỉ số, sát thương, cảnh giới, công / thủ trên nền "2 trục + bước nhảy đại cảnh giới" (memory: chiến đấu hai trục).

### 10. Combat Engine
- 5 Slot, GCD, Nội lực, Thế, Break, Safety Threshold.
- ⚠ Lệch với thiết kế đã chốt ("Trận mô hình E": thời gian thực, 1 võ kĩ = đánh thường, công pháp hồi chiêu riêng). **Dừng hỏi** trước khi làm: thay hẳn mô hình E hay chung sống.

### 11. Advanced Combat
- Nộ, tuyệt kỹ, can thiệp, khắc chế, điều kiện kỹ năng (nối `the_gioi/` kĩ năng + khắc chế hợp / khắc).

### 12. Cultivation & Martial Arts Balance
- Cảnh giới, công pháp, võ học, tiến triển, cân bằng build. Giữ các số chờ đánh giá ở `LO-TRINH-SAU-G9.md` §3.

---
## Việc cũ tạm gác (không mất)
Xem `LO-TRINH-SAU-G9.md` §2–3 (việc để sau, số chờ đánh giá). Mỗi mục gắn vào bước mới tương ứng khi tới lượt.

## Chờ người dùng trước khi code bước 1
1. Ước lượng số node toàn Đại Dực; giữ id địa điểm hiện có không.
2. Phase 3 bước 10 vs "Trận mô hình E" (hỏi khi tới).
3. "Lỗi vụn vặt" trong `user-test-feedback.txt` (thư mục gốc): xếp từng lỗi vào bước nào hoặc bỏ (chưa đọc).

## Ghi chép bổ sung (2026-12-02)
`the_gioi/84-tab-dia-diem-va-hanh-dong-danh-gia-chatgpt.md`: đối chiếu 3 file ChatGPT với dữ liệu có sẵn; chỉnh bước 1 (thêm `tab`, `o`, cờ da_lo/vao_duoc), bước 3 (hub ghép ô đất + bảng hành động dữ liệu thay `DD_ACT` regex), bước 4 (trần ô thế lực, dư vào Tab 2). Còn 6 câu chờ chốt ở §7 của file đó.

## Cập nhật 2026-12-02 (sau khi người dùng chốt thời gian theo THÁNG)
- Luồng 3 phase / 12 bước **vẫn đúng**; không lỗi thời. Chỉ thêm **Bước 0 (quyết định thiết kế): thời gian theo tháng** — ảnh hưởng `ngayQua`, mô phỏng 1 lần/ngày (MP), chi / kq / lap của hành động địa điểm, tốc độ NPC. Bước 0 phải xong trước bước 5 và trước khi cập nhật số trong `hanh_dong_dia_diem.json`. Bước 1–4 không phụ thuộc (chỉ dùng điều kiện hiển thị).
- Đã xong ngoài bảng: dữ liệu hành động địa điểm (`hanh_dong_dia_diem.json`, the_gioi/85), bộ ảnh ghép hub (`t252_nen_hub_ghep.py`).
- Kế: **Bước 1** = script nâng cấp khuôn địa điểm (thêm `tab`, `o`, loại `bai_dat` + 8 loại mới, trần 20 ô; không chạy lại t182 nguyên trạng).
- 2026-12-02: **Bước 1 xong (dữ liệu)** — t253 thêm `tab` / `o` / `tab1` cho 187 khu, 9 loại địa điểm mới, +538 địa điểm (bãi đất luyện võ mọi thôn, tửu lâu trấn / thành / kinh đô…), 0 địa điểm cũ mất, chạy lại cho kết quả giống nhau. Kế: **Bước 2 — Fog of War** (4 trạng thái Unknown / Rumored / Discovered / Visited trên nút + mini-map), hoặc **Bước 0 — thời gian theo tháng** nếu muốn chốt trước.
- 2026-12-02: thêm **trang xem bản đồ tự do** `demo/xem_ban_do.html` (the_gioi/90): zoom, vùng, vào nút / địa điểm, hành động + sự kiện.

## Ghi trước, CHƯA làm (2026-12-02)
- **Cổng chặn vào / ra** (the_gioi/94): lần đầu / ẩn thân / thiếu điều kiện bị giữ ở cổng nút, địa điểm, thế lực; ra cũng bị giữ khi ẩn thân, bị đuổi, mang vật quan trọng; mỗi loại cổng có tuỳ chọn riêng (hối lộ, thuyết phục, lẻn, tấn công…). Gợi ý làm sau bước 0 hoặc cùng bước 8 (Event System).
