# Demo thế giới 7 nước và chi tiết vùng yêu thú — 2026-11-21

> Script: `t198_mo_rong_the_gioi_demo.py` (mở demo ra cả 7 nước), `t200_su_kien_vung_yeu_thu.py` (sự kiện theo vùng), `t194` (nạp vùng thú, khu do sự kiện, sự kiện địa phương, sự kiện vùng), `t199_patch_demo_the_gioi.py` (một lần: điều kiện quốc gia, bản đồ gần/toàn cảnh, chi tiết vùng). **Thứ tự chạy:** t182_xuat_demo → t191 → t198 → t186 → t192 → t186 → t194 (một lần: t197, t199).

## 1. Demo nay là cả thế giới
**210 khu** = 187 khu (Đại Dực 56, Vân Thủy 40, Tuyết Sơn 20, Sa Đà 18, Vạn Diệp 18, Thiết Lân 17, Đông Doanh 17, vùng đệm 1) + **23 vùng yêu thú**; 312 đường (gồm đường xuyên nước gốc), liên thông; 748 NPC (tên theo kho từng nước); **1.269 sự kiện** (thế lực 696: 518 gắn địa điểm cụ thể, chỉ còn 178 theo lĩnh vực chung; địa phương 555; vùng yêu thú 75; lặp lại và chuỗi chung 79 gắn loại). Môi trường mỗi khu lấy từ bản đồ địa hình (sa mạc, băng, đầm lầy, đảo...).
Bản đồ: mặc định **xem gần** quanh khu đang đứng, bấm "[ Toàn cảnh ]" để xem cả 210 khu; vùng thú vẽ vòng đỏ theo bán kính. Đã thử đi Biện Kinh → Thanh Diệp (Vạn Diệp) qua 5 chặng; ngẫu nhiên 220 hành động qua T1–T4, KDB: không lỗi; 14 ms/ngày với 748 NPC.

## 2. Vùng yêu thú: bên trong có gì? (trả lời)
**Có điểm bên trong.** Mỗi vùng là một khu loại "Vùng yêu thú" (không phe, không bị thôn tính, không NPC cư dân) với 4–5 địa điểm: **Vùng ngoài** (thú bậc thấp, hái thuốc), **Điểm thu thập** (thảo dược, khoáng), **Ổ thú** (chủ ổ, đồ rơi), **Vùng sâu** (thú bậc cao nhất; khoá/lưu ý khi bậc ≥ 4) và **Di tích cổ** (chỉ vùng có cơ duyên, ẩn đến khi lộ). Giữa chúng có đồ thị giờ đi (vùng ngoài → sâu 2 giờ, ngoài → ổ 1 giờ).
**Chi tiết hiển thị khi vào vùng:** loại vùng (vô chủ/trong nước), bậc, nấc khuyến nghị; mỗi loài thú: tên, bậc, **nấc tương đương**, **cảnh báo** (báo trước nguy hiểm công bằng), **nguyên liệu rơi**; tin đồn cơ duyên. Vào vùng mà còn yếu hơn 2 nấc thì nhật ký báo "rất nguy hiểm".
**Hành động trong vùng:** hái thuốc/săn thú (thú nhỏ 30%), thám hiểm (đánh đúng thú của vùng, rơi nguyên liệu theo bậc, có tin dấu vết cơ duyên).

## 3. Sự kiện liên quan
Trước đó chỉ **3** sự kiện có điều kiện vùng thú (Thần thú đi qua, Linh thú mẹ bị thương, Thần công vô chủ) và đa phần ở vùng ngoài Đại Dực. Nay thêm **75 sự kiện theo vùng** (`su_kien_vung_yeu_thu.json`, 23 vùng, mỗi vùng ≥ 3):
- **Dấu hiệu báo trước** (23): thợ săn già chỉ dấu hiệu và loài thú; có thể hỏi kĩ hoặc mua tin (nguy hiểm công bằng), ở vùng ngoài/điểm thu thập.
- **Săn chủ ổ** (23): đánh thú của vùng theo độ khó bậc; chọn lấy nguyên liệu chính, lấy hết cả phần quý (dấu ấn), hoặc rút lui; ở ổ thú.
- **Thợ săn lạc** (17, vùng bậc ≤ 4): cõng người ra (may rủi), để thuốc rồi báo, hoặc bỏ đi (dấu ấn).
- **Người sống sót kể lại** (6, vùng bậc 5): nguy hiểm cực cao, có thể liều đi theo dấu máu.
- **Di tích cổ** (6, vùng có cơ duyên VY-01..06): vật cổ, chép lại để nguyên hay phá lấy.
Sáu dấu ấn mới (`cuu_tho_san_lac`, `bo_mac_tho_san_lac`, `pha_di_tich_lay_do`...). Các sự kiện địa phương `thu_hoang`, `ngu_thu` cũng chạm vùng thú ở bãi ngoài. Kiểm tự động: đồ thị bước hợp lệ, mỗi vùng ≥ 3 sự kiện, mọi vùng có sự kiện báo trước.

## 4. Còn lại / lưu ý
- **Nội dung cơ duyên di tích mới có 6/23 vùng** (nguồn dữ liệu gốc); 17 vùng còn lại chưa có cơ duyên riêng.
- Chức năng chữa thương/mua bán trong vùng thú không có (không NPC): ý đồ thiết kế, cần quyết có điểm tiếp tế ngoài rìa hay không.
- Số liệu (nấc theo bậc, độ khó, phần thưởng, xác suất) chỉ để thử; chưa cân bằng.
- Đã sửa trong lúc làm: lần vá bản đồ đầu tiên ghi đè nhầm các hàm đi trong khu; đã khôi phục từ bản sao và vá lại chỉ đúng hàm `drawMap`.
