# Địa hình bản đồ thế giới — 2026-11-21

> **Trạng thái: [ĐỀ XUẤT, chưa duyệt].** Sinh bằng `tools/anh/t168_dia_hinh.py` (mặt nạ sinh thái), `t168c_phac_tu_nhien.py` (bản phác màu tự nhiên), `t168b_ve_ban_do.py` (vẽ ComfyUI). Dữ liệu: `du_lieu/dia_hinh.json` (sinh thái của 48 nút). Ảnh: `ban_do/dia_hinh_kiem_tra.png` (mặt nạ + nút), `ban_do/ban_do_ve_21_xem.png` (bản vẽ nháp).

## 1. Quy hoạch (suy ra từ `quoc_gia.json`, `07`, `05`)
| Vùng | Địa hình | Nút / vùng yêu thú gắn vào |
|---|---|---|
| Thiết Lân (Bắc) | thảo nguyên; dãy Thiết Lĩnh và đồi Hắc Nham; đỉnh Vân Tiêu | 14,15,16,17,18,39; VY-16,17,09 |
| Tuyết Sơn (Tây Bắc) | cao nguyên tuyết, băng nguyên cực Bắc, núi đá quanh thánh địa | 24-28,46,47; VY-07,08,20 |
| Sa Đà (Tây) | sa mạc cát, 4 ốc đảo, **núi lửa Hỏa Diệm (Hỏa Ma Tông) + mạch dung nham + 2 miệng núi lửa phía nam** | 19-23,48; VY-03,11,12,21 |
| Đại Dực (giữa) | đồng bằng phì nhiêu, sông Hoàng Thủy, **Thái Hành Sơn** làm ranh Sa Đà, Nhạn Môn hoang mạc chiến trường, rừng Thần Mộc, núi Hoàng Long/Hạo Nhạc/Thiền Sơn, bồn núi Thục Trung | 01-07,38,40-43; VY-01,06,10,14,15 |
| Vân Thủy (Đông Nam) | châu thổ sông hồ (Trường Giang, Thái Hồ, hồ Thủy Hương), rừng núi Lĩnh Nam | 08-13,44,45 |
| Vạn Diệp (Tây Nam) | rừng rậm chướng khí, Thập Vạn Đại Sơn, **đầm lầy độc** (lớn nhất giáp Vân Thủy) | 29-33; VY-02,04,13,18,19 |
| Đông Doanh (Đông) | quần đảo trên biển, 7 đảo chính + bãi san hô; Bồng Lai có đỉnh lửa, U Minh đảo núi đen | 34-37, 12 |

Rìa bản đồ: Bắc = băng; Tây = tường núi; Nam, Đông = biển (Ngoại Dương phía Đông).

## 2. Mâu thuẫn trong bản nháp cũ và đề xuất chỉnh toạ độ vùng yêu thú
- VY-02 (58,80) trùm Thủy Hương Phong Kiều → **dời (50.5,83) r7** (đúng "giáp ranh Vân Thủy–Vạn Diệp").
- VY-03 (16,44) trùm Hỏa Ma Tông → **dời (13,41)**; núi lửa Sa Đà tách riêng ở (14-20,44-53).
- VY-04 (22,90) r6 trùm Linh Nhĩ Thụ Trang → **(18,91) r5**.
- VY-05 (82,66) r8 trùm Bích Ba Đảo → **(86,64) r6**.
- VY-06 (52,25) trùm Thiền Sơn Tự → **(56,22)**; VY-15 → (60,27).
- VY-12 và VY-13 chưa có vị trí → đề xuất **VY-12 (38,66)** (hẻm nham hỏa, rìa núi lửa Sa Đà), **VY-13 (42,72)** (mê động giữa Thục Trung và Vạn Diệp).
- Vân Thủy và Đông Doanh chưa có vùng thú trong nước → đề xuất **VY-22 núi rừng Lĩnh Nam (72,90)**, **VY-23 đảo hoang U Minh (94,24)**.
- Đã làm trong `t168`: các đoạn trên mới ở mức mặt nạ địa hình; **chưa sửa `vung_yeu_thu.json` / `ban_do.json`**.

## 3. Cách vẽ bằng ComfyUI (đã thử)
1. Cố vẽ một lần từ mặt nạ màu giả: mô hình đọc sai màu (sa mạc thành rừng, băng thành nước).
2. Đổi sang **bản phác màu tự nhiên, mép mềm** rồi cắt 4 ô 1280 chồng 50%, vẽ từng ô bằng FLUX.2 klein (ảnh tham chiếu), ghép trọng số cosine: đúng bố cục gần hết, đường bờ biển và đảo chuẩn; sai ở chi tiết (đồng bằng Đại Dực lẫn rừng, Vân Thủy hơi ngả cát, đầm lầy còn nhạt).
3. Nếu vẫn lệch, phương án dự phòng: sinh **kết cấu từng sinh thái** + **sprite** (núi, cây, núi lửa) rồi rải theo mặt nạ (đúng 100%, kém liền mạch hơn).
4. Chưa làm: viền giấy cổ, nhãn tên, ghép đường nối nút.

## 4. Cần bạn chốt
- Đồng ý quy hoạch mục 1 và chỉnh vùng thú mục 2 (rồi mới ghi vào dữ liệu)?
- Hướng vẽ: tinh chỉnh tiếp bản vẽ cả bản đồ (3.2.2) hay chuyển sang kết cấu + sprite (3.3)?

## 5. Bản thủy mặc (2026-11-21)
`t168d_thuy_mac.py` vẽ 3x3 ô 1280 chồng ~70% (mực nho, giấy cổ) và hạ tần số thấp để bỏ lệch tông giữa ô; `t168e_hau_ky.py` ép tông biển theo mặt nạ, viền bờ mực, hạt giấy, kéo vùng băng/tuyết về tông giấy lạnh. Kết quả: `ban_do/ban_do_thuy_mac.png` (2048) và `_xem.png`. Còn: Tuyết Sơn hơi trống, thiếu nhãn/viền giấy.

## 6. Bản nền phẳng thống nhất (2026-11-21, thay mục 5 làm bản nền)
Bản AI (mục 5) nét chỗ mờ chỗ gắt theo từng ô nên bỏ làm nền. `t168f_nen_thuy_mac.py` vẽ **bằng thủ tục** từ mặt nạ: màu mực loãng phẳng theo sinh thái, bờ biển một nét mực, biểu tượng cùng độ dày nét (núi, núi tuyết, núi lửa chấm đỏ, cây, rừng rậm, lau sậy, cồn cát, đá, sóng, cọ ốc đảo). Ra `ban_do/ban_do_nen.png` (2048). ComfyUI chỉ còn dùng khi cần trang trí riêng (viền giấy, họa tiết). Đổi cỡ/mật độ ở hệ số `sz` và các bước `scatter`.

## 7. Bản nền thủy mặc bút lông (2026-11-21, thay mục 6)
`t168g_thuy_mac_nen.py`: màu đất chuyển mềm theo vùng (làm mờ có chuẩn hoá, giữ bờ sắc); biển đổi tông theo khoảng cách bờ và có gợn sóng theo đường đồng mức; núi vẽ bằng nét bút thon + mực loãng (nửa phải đậm) + cun pháp + sương chân núi; cây là chấm mực, rừng rậm dày hơn; núi lửa chấm chu sa. Ra `ban_do/ban_do_nen.png`. Cỡ biểu tượng chỉnh ở các dòng `scatter(...)` cuối file.
