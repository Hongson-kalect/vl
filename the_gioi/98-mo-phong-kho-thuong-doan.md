# Mô phỏng kho nút + thương đoàn + mỏ (chạy thử, không giao diện) — 2026-12-02

> **[KẾT QUẢ CHẠY THỬ; SỐ TẠM; chưa nối game]** Sinh bởi `tools/he/x09_mo_phong_kho_thuong_doan.js` trên phân bổ của `x08` (the_gioi/97). 36 tháng, bỏ 12 tháng khởi động khi đo, 3 hạt (11, 22, 33), so **không thương đoàn** với **có thương đoàn**.

## 1. Mô hình
- **Cung**: mỗi điểm sinh `cường_độ × quy_mô × K_món × mùa × ngẫu nhiên(±20%)` / tháng, chia cho các nút trong phạm vi theo (1 − d/phạm vi) (bảo toàn; điểm không có nút trong phạm vi thì chia cho 2 nút gần nhất). Mùa chỉ áp dụng cho dược liệu / địa bảo / phụ liệu hệ mộc (cao tháng 3), thủy (6), hỏa (7), băng (12). **Vùng không cạn**: sản lượng chỉ lên xuống theo mùa / ngẫu nhiên.
- **Mỏ**: sinh trong "vùng khoáng" (điểm loại mỏ của x08), có trữ lượng; dùng hết 2/3 thì sinh mỏ mới; hết trữ lượng thì nghỉ; vùng khoáng hết mỏ có 15% / tháng sinh mỏ mới (khoáng mạch lộ ra).
- **Cầu**: mỗi nút tiêu thụ các món nó **bán** (x08): `cầu cấp (T4 2, T3 4, T2 8, T1 15) × hệ số dải (1; 0,6; 0,3; 0,1; 0,03)` / tháng. Kho đầu = 2 tháng cầu; trần kho 12 tháng cầu (dư bỏ).
- **Hiệu chỉnh**: K từng món đặt sao cho **tổng cung toàn cục = 1.2 × tổng cầu** → bài kiểm chỉ đo **phần địa lý** (hàng có nằm đúng chỗ cần và vận chuyển đến kịp không), không đo tổng lượng.
- **Thương đoàn** (gộp, không từng người): nút có kho < 2 tháng cầu đặt hàng đến mức 3 tháng cầu từ nút thừa gần nhất (> 3 tháng cầu + 0,5); vận tốc 400 km / tháng (tối thiểu 1 tháng); hao 3%. 4 loại theo thứ tự ưu tiên: địa phương (≤ 200 km, cap 12) → hoàng triều (cùng nước, một đầu T1 / T2, ≤ 1200, cap 60) → thương hội (≤ 900, một đầu T1–T3, cap 40) → tiêu cục (dải ≥ 3, ≤ 1800, cap 15). Nút cấm địa / hắc thị / vùng yêu thú không tham gia.

## 2. Kết quả — tỉ lệ đáp ứng cầu (tháng 13–36, trung bình 3 hạt)
| Nhóm | Không thương đoàn | Có thương đoàn |
|---|---|---|
| Cấp T1 | 8.6% | 74.9% |
| Cấp T2 | 23.6% | 78.4% |
| Cấp T3 | 34.0% | 78.8% |
| Cấp T4 | 44.4% | 72.7% |
| Dải 1 | 28.4% | 76.9% |
| Dải 2 | 25.5% | 75.0% |
| Dải 3 | 11.3% | 77.6% |
| Dải 4 | 2.8% | 75.5% |
| Dải 5 | 0.0% | 84.0% |
| Quốc gia Đại Dực | 29.2% | 80.7% |
| Quốc gia Phù Hải | 24.5% | 68.2% |
| Quốc gia Sa Đà | 20.5% | 71.0% |
| Quốc gia Thiết Lân | 18.9% | 72.2% |
| Quốc gia Tuyết Sơn | 22.8% | 74.4% |
| Quốc gia Vạn Diệp | 26.7% | 80.4% |
| Quốc gia Vân Thủy | 23.6% | 78.3% |
| **Tổng** | 24.8% | 76.5% |

- Tỉ lệ (nút, món, tháng) bị **thiếu hàng**: không thương đoàn **72.4%** → có thương đoàn **34.9%**.
- Số cặp (nút, món) đáp ứng < 30% (hạt đầu, có thương đoàn): **628 / 4871** (12.9%).
- Lượng hàng bỏ do trần kho (tb mỗi chuỗi 36 tháng): 369089.2 đơn vị.
- Món có cầu nhưng **không có nguồn** (không điểm nào sinh): không có.

### Thương đoàn (có thương đoàn, tb mỗi chuỗi trong 24 tháng đo)
| Loại | Số chuyến | Hàng chuyển | Km TB / chuyến |
|---|---|---|---|
| Địa phương (≤200 km) | 5609 | 16733.2 | 139.2 |
| Hoàng triều (cùng nước, từ/đến T1–T2, ≤1200) | 26063 | 132549.2 | 603.2 |
| Thương hội (≤900, có thành/trấn) | 16118 | 52917.8 | 604.7 |
| Tiêu cục (dải ≥3, ≤1800) | 7468.7 | 17052.7 | 1364 |

### Cặp (nút, món) đáp ứng < 30%: khoảng cách tới nút sản xuất gần nhất
- ≤200 km: 6
- 200–900 km: 123
- 900–1800 km: 450
- >1800 km hoặc không có: 49

### Nút kém nhất (hạt đầu, có thương đoàn)
- Nguyệt Giản Cảng (T3, Phù Hải): 9 món — Xuyên Khung, Hoàng Kỳ, Gừng Núi, Đồng Thau
- Tang Đảo Cảng (T3, Phù Hải): 9 món — Hồng Hoa, Huyết Kiệt, Rượu Thuốc, Đảng Sâm
- Triều Nguyên Thôn (T4, Phù Hải): 9 món — Gừng Núi, Ngải Cứu, Xuyên Khung, Hồng Hoa
- Sa Lạc Thành Ốc Đảo (T1, Sa Đà): 8 món — Ngải Cứu, Cốt Toái Bổ, Huyết Kiệt, Gừng Núi
- Hắc Thạch Dịch Trạm (T2, Sa Đà): 8 món — Ngải Cứu, Huyết Kiệt, Gừng Núi, Rượu Thuốc
- Kim Sa Gia Tộc Lãnh Địa (T2, Sa Đà): 8 món — Ngải Cứu, Cốt Toái Bổ, Huyết Kiệt, Gừng Núi
- Thanh Diệp Trại Bản Doanh (T1, Vạn Diệp): 8 món — Ngải Cứu, Linh Chi Rừng, Thanh Đồng Cổ, Huyền Thiết
- Xích Xá Trấn (T3, Vân Thủy): 8 món — Hồng Hoa, Hoàng Kỳ, Huyết Kiệt, Rượu Thuốc
- Hồ Khẩu Cảng (T3, Phù Hải): 8 món — Xuyên Khung, Gừng Núi, Đồng Thau, Đá Mài
- Hồ Giản Đảo (T4, Phù Hải): 8 món — Xuyên Khung, Gừng Núi, Đồng Thau, Đá Mài
- Lang Đồ Đằng Thần Điện (T2, Thiết Lân): 7 món — Cốt Toái Bổ, Huyết Kiệt, Mật Ong Rừng, Phục Linh
- Vạn Phật Tự Sơn Môn (T1, Tuyết Sơn): 7 món — Ngải Cứu, Huyết Kiệt, Gừng Núi, Rượu Thuốc

### Độ nhạy (có thương đoàn, tổng 3 hạt)
| Kịch bản | Đáp ứng | Thiếu (nút,món,tháng) | Hàng bỏ |
|---|---|---|---|
| Cơ sở (như mô tả) | 76.5% | 34.9% | 369089 |
| Thương hội đi tới 1800 km | 82.3% | 31.0% | 336454 |
| Sức chở ×3 | 76.5% | 35.0% | 369196 |
| Hội 1800 km + sức chở ×3 | 82.3% | 31.0% | 336462 |
| Hội 1800 km + sức chở ×3 + tốc 600 km/tháng | 87.8% | 24.8% | 303092 |

## 3. Mỏ (hạt đầu, 36 tháng)
- 63 vùng khoáng; mỏ mới sinh: **298**; mỏ hết trữ lượng: **248**; tỉ lệ vùng-tháng không có mỏ nào hoạt động: **0.0%**.

## 4. Đánh giá
1. **Thương đoàn là bắt buộc, không phải phụ.** Không thương đoàn chỉ đáp ứng 24.8% cầu (thành lớn T1 chỉ 8.6%, vì nơi sinh hàng là vùng hoang, nơi tiêu thụ là thành); có thương đoàn lên 76.5% (T1 74.9%). Nhiều thế lực đang sống nhờ chợ ⇒ khớp ý đồ "tài nguyên di chuyển giữa các khu vực".
2. **Giới hạn chính là tầm với và tốc độ, không phải sức chở.** Tăng sức chở ×3 gần như không đổi (76.5%); cho thương hội đi tới 1800 km lên 82.3%; thêm tốc 600 km / tháng lên 87.8%. Phần lớn cặp (nút, món) còn thiếu có nút sản xuất gần nhất ở 900–1800 km ⇒ cần **chuyển tiếp qua thành trung gian** (hàng đi nhiều chặng, mỗi chặng ≤ 900 km) hơn là tăng số xe.
3. **Nửa lượng cung bị bỏ phí (~50.2%) vì lệch địa lý**: hàng dồn ở nút sản xuất không có cầu (làng hoang, khu mỏ) và kho tràn. Cần (a) **cầu nội địa** cho món nút tự sản (dân dùng, chế biến) và (b) **thu mua / xưởng chế biến** tại nút sản xuất (đan dược, rèn) để hàng hóa có đầu ra — hợp với ý đồ cơ sở của thế lực (đồn điền, xưởng).
4. **Phân bổ ban đầu cần phủ đều**: lần đầu món phổ thông chỉ có 7–10 điểm rải ngẫu nhiên, nhiều nước trắng (đáp ứng 67%); sau khi thêm **phủ mọi quốc gia + giãn cách** lên 77% (x08). Món ít gặp (dải 3+) vẫn nên tập trung để có nhu cầu đi buôn.
5. **Mỏ**: 63 vùng khoáng, 298 mỏ mới / 248 mỏ cạn trong 36 tháng (~4.7 mỏ mới mỗi vùng); luôn có mỏ hoạt động (tỉ lệ rỗng 0.0%). Nhịp sinh phụ thuộc tuổi thọ tạm (trữ lượng / 250, 6–72 tháng) — chưa có số thật; muốn nhịp chậm thì tăng tuổi thọ hoặc hạ xác suất. Vùng dược / thú không cạn, chỉ dao động mùa, đúng quy ước.
6. **Chưa mô phỏng**: thị phần thế lực + nhân lực (công thức thu nhập), phẩm chất theo cường độ, giá / khan hiếm, cướp / thuế đường, đồn điền, chợ quan hệ giữa thế lực với phân đà. Thương đoàn công thức (nguồn → đích, sức chở, tốc, hao) dùng lại được cho **vận chuyển nội bộ thế lực (phân đà → tổng đà)**: chỉ đổi nguồn / đích là các nút của thế lực và bỏ phí.

**Đề xuất bước sau (cần duyệt)**: (1) thêm chuyển tiếp qua thành trung gian + cầu nội địa nút sản xuất, chạy lại; (2) công thức thu nhập theo thế lực (the_gioi/97 đề xuất); (3) phẩm chất; (4) nối vào `kinh_te.js` / thời gian theo tháng.
