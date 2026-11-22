# Vùng yêu thú, khu do sự kiện sinh, sự kiện địa phương — 2026-11-21

> **[ĐỀ XUẤT, đã chạy trong demo].** Script: `t193_vung_yeu_thu.py`, `t196_khu_do_su_kien.py`, `t195_su_kien_dia_phuong.py`, `t194_nap_vung_thu_su_kien_dia_phuong.py` (nạp demo), `t197_patch_demo_vung_thu_khu_an.py` (vá `demo.js`). **Thứ tự chạy:** t193 → t196 → t195 → t191 → t186 → t192 → t186 → t194. (Một lần: t197.)

## 1. Thôn do sự kiện sinh: chuyển sang cách mới (doc 60)
- Chỉ có **một** sự kiện sinh khu trong dữ liệu: `KD-N11` ("Thôn ẩn trong núi", nay **"Làng tị nạn trong núi"**). Bước S4 từ `sinh_khu` đổi thành **`mo_khu`** với `khu_do_su_kien: KS-KD-N11`; nguồn `t163`, `t163b` đã sửa, `co_duyen.json` đã cập nhật.
- `du_lieu/khu_do_su_kien.json`: **chỗ dự trữ** `KS-KD-N11` (kiểu `thon_moi`, T4, khuôn thôn, ẩn ban đầu) kèm quy tắc vị trí (đồng bằng, thảo nguyên, rừng; cách công trình ≥ 3 đơn vị; không đè vùng thú) và **373 ô hợp lệ** trong vùng Đại Dực.
- Demo: **lúc tạo ván** chọn ô theo seed (chỉ là toạ độ ẩn, không hiện trên bản đồ); khi sự kiện đến bước S4, `moKhu` hiện khu: nối 2 khu gần nhất, dựng địa điểm theo khuôn thôn và **4 NPC thật**. Đã thử: 62 → 63 khu, đường nối NODE_38/NODE_05, địa điểm quán, nhà trưởng thôn, bãi ngoài, điểm thu thập; đi tới được.
- "Thôn ẩn sinh sẵn" (doc 37 §4) vẫn bỏ; đây là khu do sự kiện sinh, số lượng cố định từ đầu ván.

## 2. Vùng đất yêu thú
- `du_lieu/vung_yeu_thu_khu.json`: **23 vùng** (13 vô chủ, 10 trong nước): 21 vùng gốc với **vị trí đã chỉnh theo doc 58 §2** (VY-02/03/04/05/06/15/12/13) + **VY-22 Núi rừng Lĩnh Nam** (Vân Thủy) + **VY-23 Đảo hoang U Minh** (Đông Doanh). Mỗi vùng: loài thú thật (`hung_thu.json`), bậc, nấc tương đương (bậc 1→4, 2→7, 3→10, 4→13, 5→17), sinh thái, địa điểm con (vùng ngoài, điểm thu thập, ổ thú, vùng sâu, di tích nếu có cơ duyên), nguyên liệu, cảnh báo, nấc khuyến nghị.
- Quy tắc: yêu thú không hóa hình, không phe, không bị thôn tính; vùng trong nước bậc ≤ 4, bậc 5 chỉ vô chủ (kiểm tự động).
- Xung đột phát hiện: **7 khu sinh tự động nằm trong lõi vùng thú** (một trấn Đại Dực `PL-DC-T3-005` trong cổ mộ VY-10, và các khu Vân Thủy, Sa Đà, Vạn Diệp) → đã **đẩy ra ngoài** bán kính vùng, ghi `khu_da_day` và cập nhật `dai_chu_khu.json`, `khu_cac_nuoc.json`.
- **Demo: 6 vùng** (VY-01, 06, 10, 13, 14, 15) thành khu loại **Vùng yêu thú**: nút đỏ có vòng bán kính trên bản đồ, nối 2 khu gần nhất, không NPC cư dân; vào vùng: cảnh báo bậc, loài, nấc khuyến nghị (còn yếu hơn 2 nấc thì báo rất nguy hiểm). Hành động hái thuốc/săn và thám hiểm đánh đúng **loài thú của vùng** (nấc theo bậc) và rơi nguyên liệu theo bậc. Sự kiện có điều kiện `vung_yeu_thu` (Linh thú mẹ bị thương, Thần công vô chủ, Thần thú đi qua...) giờ kích được trong vùng.

## 3. Sự kiện địa phương
- `du_lieu/su_kien_dia_phuong.json`: **555 sự kiện / 139 khu tự sinh, cả 7 nước** (Đại Dực 178). Mỗi khu 3 sự kiện chung theo địa tầng (+1 chung cho T2) và 1 sự kiện theo lĩnh vực thế lực địa phương `DP-*`.
- **Mẫu chung (6):** thuế mùa nặng, thú hoang phá ruộng, người lạ bị thương ở quán, chợ phiên, tranh chấp ruộng, lễ mùa. **Mẫu theo lĩnh vực (7):** hào tộc nhờ dẹp kẻ ngáng đường (lựa chọn đạo đức), thợ săn nhờ bắt sống thú, băng chặn đường thu phí, lãng nhân thử tay, lò thiếu quặng, môn tỉ thí, dược quán thiếu thuốc.
- Gắn **loại địa điểm** (`dd_loai`, như 67): ví dụ thuế mùa ở nhà trưởng thôn/nha môn, thú hoang ở bãi ngoài, người lạ ở quán trọ/y quán; khu không có thì kích theo khu.
- Có lựa chọn đạo đức và dấu ấn mới (15 dấu ấn: `giup_dan_nop_thue`, `tha_thu_ve_rung`, `nhan_qua_xu_thien_vi`...) đã thêm vào `cuc_tinh_dau_an.json`. Hiệu ứng mới `tru_bac` (trừ bạc theo giá nền); hệ số bạc nhỏ hơn các cơ duyên khác (việc nhỏ). Kiểm tự động: đồ thị bước hợp lệ, hiệu ứng nằm trong danh sách demo, dấu ấn đã khai, không từ về trẻ em, mỗi khu ≥ 3 sự kiện.
- Demo nạp 178 sự kiện Đại Dực (tổng sự kiện trong demo 420). Đã thử: "Thú hoang phá ruộng" kích ở Bãi ngoài, chạy hết bước.

## 4. Thử trong trình duyệt
62 → 63 khu, 224 NPC, vào vùng thú, hái thuốc và thám hiểm đánh đúng thú của vùng; KD-N11 mở được khu mới; sự kiện địa phương chạy hết bước; ngẫu nhiên 400 hành động trên mọi loại khu (T1-T4, KDB, VY) trong 2,9 giây, không lỗi.

## 5. Còn lại
1. 17 vùng thú còn lại (ngoài Đại Dực) chưa nạp demo; VY-12 (hẻm núi nham hỏa) nằm ngoài vùng demo.
2. Mẫu sự kiện địa phương mới 13; lời văn và số liệu chỉ để thử; chưa có sự kiện riêng cho từng loại thế lực địa phương (tông, gia tộc, đội săn, lò rèn...).
3. NPC cư dân của khu mới vẫn là "Dân làng" (chưa có chức vụ cho thế lực địa phương).
4. Các khu sinh khác do sự kiện (ví dụ 3 mẫu ở doc 60: mật thất, bí cảnh, cố đô) chưa có sự kiện thật; chỉ KS-KD-N11 hoạt động.
