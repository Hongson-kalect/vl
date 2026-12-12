# 115 — Sổ tay động tác (rút từ mẫu, 2026-12-07)

Dùng khi dựng / sửa động tác cho bộ xương (114). Số là **một mẫu tham khảo**, không phải chuẩn.

## Nguồn (ngoài repo, `D:\AI\mau-xuong`)
- `spine/hero-pro.json`, `spineboy-pro.json` — mẫu của Spine. **Chỉ xem học**: không chép khoá / hình vào game. Đọc: `python -I -X utf8 doc_spine.py spine/*.json`.
- `touche/` — Touché sword fighting, Univ. of Bath, DOI 10.15125/BATH-00754, CC BY 4.0 (dùng được, phải ghi công). 31 khớp, 30 khung/giây, ~14 phút, nhãn gần như chỉ «block». Đọc: `D:/AI/thu-see-through/venv/Scripts/python doc_do.py` (cần numpy).

## Đòn chém 2D (hero «attack», 0,40 s)
| Pha | Thời lượng | Việc xảy ra |
|---|---|---|
| Lấy đà | 0,07 s | tay vung ngược, thân ngả ngược, hông lùi + hạ |
| Quất | 0,07 s | bắp tay đạt đỉnh tốc (~2000°/s) |
| Theo đà | 0,13 s | tay và thân **vẫn đi tiếp cùng chiều**, không đảo, không khựng |
| Thu | 0,13 s | một đoạn thẳng về dáng đầu |

- Lệch nhịp: bắp tay đỉnh ở 0,04 s; cẳng tay, thân, đầu ở 0,09 s (sau ~50 ms). Tay không cầm vũ khí và tóc đỉnh ở 0,26–0,35 s.
- Biên: bắp tay ~150°, cẳng tay ~90°, thân ~45°, cổ tay chỉ ~30°.
- Đầu xoay ngược thân để mắt giữ mục tiêu. Hai chân đứng yên.

## Khác (spineboy)
- Đứng thở 1,67 s, biên ≤ ~17°, tóc động nhiều nhất; 3/4 số khoá dùng đường cong.
- Đi 1,0 s; chạy 0,67 s; chuyển chạy → đứng 0,27 s.

## Đỡ kiếm (Touché, trung vị 324 cú; người thật, nhịp chậm hơn game)
- Đưa kiếm tới thế đỡ 0,77 s (tăng tốc 0,40, hãm 0,37), rồi giữ 0,53 s.
- Cổ tay đi ~50 cm, kiếm quay ~64°; hông đi ~7 cm, đầu ~12 cm: cả người cùng đỡ, không chỉ tay. Hông gần như không đổi độ cao.
- Game nên rút ngắn thời gian, giữ tỉ lệ tăng / hãm gần bằng nhau (khác đòn đánh).
- Chưa tìm được dữ liệu đòn chém người thật.

## Soi bản hiện tại (`xuong2_dong.js`)
- «Chém vòng»: sau điểm chạm, bắp tay 20° → 62°, cẳng tay 5° → 55° — **đảo chiều** so với cú quất (205° → 20°). Nghi là chỗ gây khựng.
- «Chém vòng» dài 0,9 s (lấy đà 0,22 · quất 0,10 · theo đà 0,20 · thu 0,38), mẫu 0,40 s.

## Nguyên tắc người dùng dạy (2026-12-07)
- **Tay tự do đối tay hành động** (đối xứng qua thân): tay kiếm giơ cao thì tay kia thường buông xuống; tay kiếm vươn trước thì tay kia ra sau; chém xuống thì vai bên kia có xu hướng đẩy lên.
- Đó là **phản xạ**: biên độ nhẹ, vô lực, đi sau tay vận động một nhịp. Đừng cho tay tự do vung mạnh ngang tay đánh.
- Dáng nghỉ cầm kiếm: cổ tay gần thẳng, lưỡi chỉ hơi chúc. Đi bộ phải mềm (không "dậm chân"), người không được ngả sau.
