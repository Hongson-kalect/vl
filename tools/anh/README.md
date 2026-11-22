# Đồ họa chân dung ghép chi tiết: tổng kết phiên 2026-11-16

Mọi thứ trong `tools/anh/` nằm ngoài `game/`, chưa nối vào game. Mục tiêu: chân dung NPC ghép từ chi tiết lên khuôn mặt trống; NPC có Thân phận thì vẽ riêng. Ảnh dùng cho hộp Tương tác và ảnh 2D khi kể chuyện.

> **Cuối phiên (2026-11-16) người làm game yêu cầu xoá chi tiết và base đã tách.** Đã xoá: toàn bộ `adult/out/` (lớp chi tiết, khung mặt tách, số đo), ảnh chi tiết trong `adult/tool/assets/`, `manifest.json`, `chinh_trong_tam.html`, các bảng xem thử, và 24 chi tiết + 48 ảnh chi tiết trong DB. **Còn lại:** 8 ảnh gốc `concept` (ngoài dự án, không đụng), `adult/faceless*.png` (3 khuôn mặt trống) và `faceless3.*.json` (toạ độ điểm gán), script, DB (3 khuôn mặt, 33 điểm gán). Tạo lại chi tiết từ ảnh được chọn bằng `t7_adult.py` rồi `t10_shade.py`, `t17_tool.py`. Các mục 2, 4, 5 dưới đây mô tả trạng thái trước khi xoá.

## 1. Kết luận đã chốt

- **Model:** FLUX.2 klein 4B fp8 (ComfyUI, RTX 5060 Ti 16GB). Bám prompt tốt, 4–8 giây/ảnh. Hassaku (Illustrious) đẹp ở phong cảnh nhưng bỏ qua mô tả nhân vật; Anima và các model còn lại thiên chân thực. Hai LoRA FLUX.2 klein có sẵn (Outlined, SimpleFineVector) gần như không đổi ảnh nên không dùng.
- **Style không đều giữa các ảnh:** do model chưng cất 4 bước. Cách đỡ: dùng chung seed cho một loạt; hoặc người làm game tự tạo khuôn mặt (đang làm: `girl-adult/concept`). Chưa có LoRA thủy mặc cho 4B. Có LoRA ink wash cho Klein 9B ([nnegret](https://comfy.icu/models/2406995/nnegret-Klein9b-ink-wash-painting-styles/2706362/v1-0)) nhưng 9B cần ~17GB tải và sát giới hạn 16GB VRAM; chưa thử. Hướng khác: tự huấn luyện LoRA cho 4B.
- **Inpaint:** vùng nhỏ (mắt–mũi–miệng) không dùng ảnh tham chiếu thì vẽ được và giữ nguyên điểm ảnh ngoài vùng; vùng lớn (cả đầu) hỏng. Dùng ảnh tham chiếu thì model chép bố cục, các khuôn mặt giống nhau.
- **Khuôn mặt thiếu nữ:** 6 dáng (xoan, tròn, nhọn, vuông, dài, kim) khác nhau yếu khi sửa ảnh; sinh mới từng ảnh cùng seed cho dáng mặt khác rõ hơn (`faces/cand5`, `cand6`).
- **Nguyên tắc ghép (quan trọng):** chi tiết là cá thể độc lập; vị trí do **khuôn mặt nhận** quyết định; điểm neo (chữ thập xanh) của chi tiết luôn đặt khít chữ thập đỏ của mặt. Định nghĩa điểm neo: cặp mắt đi song song, neo giữa hai lòng đen (có tuỳ chọn giãn / kéo lên xuống); mũi = chóp mũi giữa hai lỗ mũi; miệng = trung điểm hai khoé môi (biểu cảm dùng điểm neo của bản trung tính vì khoé môi di chuyển khi cười). Co chi tiết theo (bề rộng đầu mặt nhận) ÷ (bề rộng đầu mặt nguồn).

## 2. Dữ liệu đầu vào / đầu ra chính

| Thứ | Vị trí |
|---|---|
| 8 mặt do bạn tạo | `C:\Users\mouse\Downloads\face\girl-adult\concept` (`base`, `base+1`, `base+2`, `base3`…`base7`) |
| 3 khuôn mặt trống mặc định | `adult/faceless.png`, `faceless2.png`, `faceless3.png` (landmarks mặt 3: `faceless3.*.json`) |
| Lớp đã cắt (mắt, mũi, miệng, lõi mực + bóng riêng, ửng đỏ, bóng má) | `adult/out/` (`eyes_core`, `nose_core`, `mouth_core`, `*_shade2`, `blush`, `shade`...) |
| Gói cho trang chỉnh | `adult/tool/` (`chinh_trong_tam.html`, `manifest.json`, `assets/`) |
| Ứng viên khuôn mặt thiếu nữ + prompt | `faces/cand5`, `faces/cand6` (`prompts.json`) |
| Prompt mẫu dạng trường (face, style, color, hair, pose, wear...) | trong trả lời cuối phiên; mẫu chính ở `faces/cand5/prompts.json` |

## 3. Script (thứ tự thời gian; bản mới thay bản cũ)

- `comfy.py`: thư viện gọi ComfyUI (`gen`, `edit` bằng ReferenceLatent, `inpaint` bằng SetLatentNoiseMask). `so-sanh-anh.js`, `so-sanh-anh2.js` ở `tools/`: so sánh model.
- `lora_list.py`: liệt kê LoRA (336 cái, không có thủy mặc).
- `t1*`, `t6*`: sinh mặt gốc / dáng mặt. `t2`, `t2b`, `t3`, `t3b`, `t4_compose`: quy trình đầu (sửa ảnh rồi tách lớp từ mặt do AI sinh); **đã thay** bằng mặt do bạn tạo. `t5*`: thử inpaint.
- `t7_adult.py` + `t7_sheet.py`: từ 8 mặt `concept`, xoá mày/mắt/mũi/miệng (nội suy da) để còn khung mặt + cổ; tách lớp mắt, mũi, miệng trong suốt; khớp sáng/màu theo `base` bằng Lab. Hộp từng bộ phận đo tay trong `BOX`.
- `t9_layers2.py`: tách lõi mực / phần bóng mờ, ửng đỏ, bóng má. `t10_shade.py`: bóng **riêng** của chi tiết (bọng và bóng dưới mắt, sống mũi + bóng sống mũi, bóng dưới môi), bỏ phần loang.
- `t8_apply`, `t11_flat`, `t12_anchor`, `t13_centroid`, `t14_pair`, `t15_landmark`, `t16_cross`: các bước tiến hoá cách đặt (theo mặt nguồn → neo → trọng tâm → cặp mắt song song → điểm mốc giải phẫu → chữ thập đỏ/xanh). Chạy được nhưng chỉ cần `t15` làm tham khảo.
- `t17_tool.py` + `chinh_trong_tam.template.html`: sinh trang chỉnh điểm neo kéo thả (xuất `anchors_user.json`). **Chưa thử kéo thả trong trình duyệt thật** (trình duyệt tích hợp không mở được file này; mới kiểm cú pháp JS). `t18_apply_user.py`: ráp lại theo `anchors_user.json`.
- `db/`: Postgres trong Docker (xem mục 4).

## 4. Cơ sở dữ liệu (Postgres trong Docker)

```bash
cd tools/anh/db
docker compose --env-file .env up -d          # bật (cổng 127.0.0.1:5433, volume thanhha_pgdata)
python db_seed.py                             # nạp / nạp lại (không tạo trùng)
docker exec -it thanhha-pg psql -U thanhha -d thanhha_art
docker compose down                           # tắt (dữ liệu vẫn giữ trong volume)
```

Mật khẩu ở `db/.env` (đã `.gitignore`). Cần `pip install "psycopg[binary]"`. Dùng image `postgres:15` có sẵn, không đụng các container khác.

Bảng: `image_assets` (ảnh trong thư mục), `face_location_types` (loại điểm gán, thêm bằng INSERT: ngoài `eyes`, `nose`, `mouth` đã có `forehead_wrinkle`, `brow_furrow`, `anger_vein_forehead`, `anger_vein_chin`, `cheek_blush`, `eye_bag`, `nasolabial`, `sweat`), `faces` + `face_slots`, `details` (có `status`: pending / approved / rejected, `expression`, `variant_of`), `placements` (chỉnh riêng cặp chi tiết–mặt: dx, dy, scale, rotation, spread), `combos` + `combo_items` (khoá ngoại ép chi tiết đúng loại), `history`. Đã thử: gán chi tiết mũi vào chỗ miệng bị từ chối.

Hiện có: 52 ảnh, 3 khuôn mặt (11 loại điểm gán mỗi mặt; 3 điểm chính đã hiệu chỉnh, 8 chấm biểu cảm là **ước lượng**), 24 chi tiết **rejected** (8 mặt nguồn × mắt/mũi/miệng).

## 5. Chi tiết hôm nay không đạt vì

- Mũi chỉ còn cánh mũi và chóp, **mất sống mũi** (cần mở rộng vùng tách lên giữa hai mắt).
- Vệt lẻ: chân mày `base+1`, vệt sáng trên môi `base+2`, nét dọc cạnh mũi `base3`, đỏ mặt lem ở mép hàm `base+2` / `base6`.
- Trọng tâm: khối mực lệch so với điểm mốc (mũi tới ±15 px, mắt ±10 px, miệng 3–5 px). Đã chuyển sang điểm neo do người dùng chỉnh.
- Bóng riêng dựng từ nền da thô nên đôi chỗ bậc thang khi phóng to.

## 6. Việc ngày mai (người làm game chọn ảnh, lọc chi tiết)

1. Duyệt các mặt `concept`, chọn mặt đạt; lọc lại chi tiết (đổi `status` trong DB thành `approved` / `rejected`).
2. Sửa mũi (lấy lại sống mũi); dọn vệt lẻ; nếu cần dựng lại lớp từ mặt được chọn.
3. Server Python (FastAPI hoặc tương đương) + trang web theo thiết kế của bạn:
   - **Chức năng 1:** đặt điểm gán lên khuôn mặt mặc định, hiển thị nhiều khuôn mặt cùng lúc (ít mặt), bấm vào mặt để chọn.
   - **Chức năng 2:** chọn chi tiết (cùng lúc 3 chi tiết, mỗi loại một cái; về sau thêm loại).
   - **Hai khối chỉnh:** (a) 3 chi tiết, mỗi chi tiết có 4 nút lên xuống trái phải, mắt thêm nút giãn, có nút lưu; (b) khuôn mặt: các vị trí gán, 4 nút lên xuống trái phải, nút lưu. Lưu vào DB.
   - Đề xuất thêm (chưa chốt): co và nghiêng, phím tắt + hoàn tác, bước chỉnh 1/2/5 px, cờ "đạt / chưa đạt" và ghi chú cho tổ hợp, xuất JSON cho game, lệnh quét thư mục ảnh vào `image_assets`.
4. Chi tiết còn vài trăm: cần phân trang / lọc theo `face_location_type`, `status`, `source_face`, `tags` trên trang.
5. Mở rộng: chấm biểu cảm (gân giận cằm / trán, nếp nhăn trán, đỏ mặt...) dùng chung cơ chế `face_location_types`; biến thể biểu cảm của mắt / miệng đặt `variant_of` bản trung tính và dùng chung điểm neo.
6. Cân nhắc: có LoRA thủy mặc cho 4B hay không (xem mục 1); nhóm tuổi (trẻ con, thanh niên, trung niên, già) và nam đều chưa làm.

## 7. Lưu ý

- Chưa kiểm tra giấy phép model / LoRA cho mục đích thương mại; cần tự xác minh (FLUX.2 klein 4B ghi Apache 2.0 theo nguồn tìm được, chưa tự đối chiếu).
- Các script Python đọc ảnh trực tiếp từ `C:\Users\mouse\Downloads\face\girl-adult\concept`; di chuyển thư mục thì sửa `SRC`.
- Một số ảnh trung gian (`adult/f*_*.png`, `out*`, `faces/cand*`) chỉ để xem, có thể xoá để gọn.
