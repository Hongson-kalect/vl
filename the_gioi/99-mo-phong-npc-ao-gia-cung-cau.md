# Mô phỏng NPC ảo tiêu thụ + giá cung–cầu + phẩm chất — 2026-12-02

> **[CHẠY THỬ; SỐ TẠM; chưa nối game]** Sinh bởi `tools/he/x10_mo_phong_npc_ao_gia_cung_cau.js`, mở rộng x09 (the_gioi/98). 36 tháng, bỏ 12 tháng khởi động, 3 hạt, 4 kịch bản.

## 1. Mô hình
- **Dân ảo** (37584 người trên 177 nút): theo cấp T4 ~30, T3 ~120, T2 ~400, T1 ~1200 (±30%); tầng giàu (nghèo / trung / giàu) T4 0.8/0.2/0, T1 0.25/0.45/0.3. **Cường độ tiêu thụ** mỗi món = dân × 0.07 × hệ số dải (1; 0.6; 0.3; 0.1; 0.03) / tháng; chia theo phẩm: nghèo dùng phẩm thấp, trung 40% thấp + 60% trung, giàu 10/30/60. Chỉ tiêu thụ món nút **bán** (S3 thêm 0,4× cho món nút **tự sản**).
- **Phẩm chất 3 bậc** (thấp / trung / cao): sản lượng điểm chia cho nút theo vị trí: x = độ gần lõi × (0,3 + 0,4 × cường độ, tối đa 1); phần phẩm thấp / trung / cao = (1−x)² / 2x(1−x) / x². Nút ở rìa hoặc điểm yếu ⇒ chủ yếu phẩm thấp.
- **Giá** = chỉ số cung–cầu theo phẩm: `(3 tháng cầu / độ phủ kho)^0.6`, kẹp 0.5–4, làm mượt 50%; nhân hệ số phẩm 1 / 2.2 / 5 khi so giá giữa các cấp.
- **Thương đoàn theo cầu / giá** (S2, S3): nút thiếu sắp theo **giá cao trước**; chỉ chuyển nếu giá đích ≥ giá nguồn × (1 + 0,0004 × km); **sức chở tăng theo cường độ cầu** (× √(cầu / 2), kẹp 1–6). Phẩm vận chuyển riêng từng bậc; phẩm cao hơn có thể thay thế phẩm thấp khi tiêu thụ.

## 2. Đáp ứng cầu theo cấp nút (tháng 13–36)
| Cấp | Dân TB | Số nút | S0 | S1 | S2 | S3 | S4 |
|---|---|---|---|---|---|---|---|
| T4 | 30 | 92 | 46.2% | 69.1% | 71.6% | 72.4% | 77.6% |
| T3 | 123 | 41 | 35.5% | 74.0% | 74.1% | 73.9% | 79.0% |
| T2 | 413 | 30 | 22.8% | 72.3% | 71.4% | 71.6% | 78.2% |
| T1 | 1241 | 14 | 6.4% | 64.5% | 65.5% | 65.4% | 75.5% |

## 3. Phẩm chất: các nút thấp còn hàng phẩm thấp không?
### Đáp ứng cầu từng phẩm (thấp / trung / cao, theo S0 / S1 / S2 / S3)
| Cấp | Phẩm thấp | Phẩm trung | Phẩm cao |
|---|---|---|---|
| T4 | 46.2% / 70.1% / 72.7% / 73.5% / 79.0% | 45.6% / 61.9% / 63.5% / 64.6% / 67.2% | 0.0% / 0.0% / 0.0% / 0.0% / 0.0% |
| T3 | 36.1% / 77.7% / 78.1% / 77.9% / 83.6% | 33.8% / 64.1% / 63.4% / 63.3% / 66.8% | 31.3% / 56.2% / 55.3% / 55.2% / 56.4% |
| T2 | 24.9% / 79.3% / 78.8% / 78.9% / 86.2% | 20.3% / 64.8% / 63.3% / 63.5% / 69.9% | 17.8% / 52.6% / 51.0% / 51.2% / 55.0% |
| T1 | 9.8% / 76.4% / 77.6% / 77.6% / 88.7% | 4.8% / 59.0% / 59.9% / 59.5% / 70.3% | 0.8% / 45.3% / 45.9% / 45.7% / 52.2% |

### Phần cầu phải dùng hàng phẩm cao hơn thay thế (S3)
| Cấp | Phẩm thấp dùng hàng cao hơn | Phẩm trung dùng hàng cao |
|---|---|---|
| T4 | 3.9% | 0.0% |
| T3 | 10.1% | 2.4% |
| T2 | 19.2% | 7.7% |
| T1 | 30.6% | 15.8% |

### Cơ cấu kho cuối tháng theo phẩm (S3)
| Cấp | Thấp | Trung | Cao |
|---|---|---|---|
| T4 | 41.4% | 34.6% | 24.0% |
| T3 | 55.1% | 29.6% | 15.3% |
| T2 | 48.4% | 38.9% | 12.7% |
| T1 | 54.1% | 31.4% | 14.4% |

- Cung / cầu theo phẩm toàn bản đồ (S3, 24 tháng đo): cung thấp 917025, trung 809300, cao 343502 (44.3% / 39.1% / 16.6%); cầu thấp 803202, trung 447060, cao 171942 (56.5% / 31.4% / 12.1%).

## 4. Giá cung–cầu
### Chỉ số giá có trọng số theo cầu và phẩm (S1 / S2 / S3; 1,0 = cân bằng)
| Cấp | S1 | S2 | S3 |
|---|---|---|---|
| T4 | 1.92 | 1.81 | 1.77 |
| T3 | 2.15 | 2.15 | 2.15 |
| T2 | 2.79 | 2.84 | 2.83 |
| T1 | 4.09 | 4.03 | 4.04 |

- Tỉ lệ (nút, món, phẩm, tháng) giá **đắt** (> 2): S1 22.4% · S2 22.9% · S3 21.9%; **rẻ** (< 0,7): S1 20.6% · S2 20.6% · S3 24.5%.

### Chỉ số giá theo quốc gia (không nhân phẩm) và đáp ứng (S3)
| Quốc gia | S1 | S2 | S3 | Đáp ứng S3 |
|---|---|---|---|---|
| Đại Dực | 1.45 | 1.45 | 1.46 | 79.1% |
| Phù Hải | 2.33 | 2.28 | 2.29 | 56.5% |
| Sa Đà | 1.99 | 2.01 | 2.01 | 61.9% |
| Thiết Lân | 1.84 | 1.84 | 1.83 | 66.6% |
| Tuyết Sơn | 2.06 | 2.05 | 2.05 | 62.7% |
| Vạn Diệp | 1.98 | 1.95 | 1.95 | 68.2% |
| Vân Thủy | 1.61 | 1.59 | 1.59 | 74.2% |

## 5. Thương đoàn (chuyến, km TB)
| Loại | S1 | S2 | S3 |
|---|---|---|---|
| local | 16559 chuyến / 135.2 km | 15966 chuyến / 136.7 km | 16244 chuyến / 136.7 km |
| trieu | 106457 chuyến / 592.6 km | 107708 chuyến / 598.8 km | 107231 chuyến / 597.6 km |
| hoi | 38398 chuyến / 653.5 km | 39334 chuyến / 664.2 km | 39376 chuyến / 664.6 km |
| tieu | 19423 chuyến / 1400.4 km | 19952 chuyến / 1407 km | 20182 chuyến / 1409.1 km |

- Hàng bỏ do trần kho (tb mỗi chuỗi): S0 2529541 · S1 1502186 · S2 1495686 · S3 1501956 · S4 1338500.

## 6. Đánh giá
1. **NPC ảo cho đúng chiều giá và thiếu hàng.** Dân thành lớn (T1 ~1241) tiêu thụ nặng, nên thành thiếu hàng nhất và **giá cao nhất** (chỉ số T1 4.04 so với T4 1.77); làng giá thấp nhất. Đáp ứng chung 17.7% (không thương đoàn) → 68.9% (S3) → 77.0% (S4 mở tầm với).
2. **Nút thấp vẫn còn hàng phẩm thấp: có.** Phẩm thấp ở T4 được đáp ứng 73.5%; chỉ 3.9% cầu phẩm thấp ở T4 phải dùng hàng phẩm cao hơn; còn thành T1 phải dùng hàng cao thay tới 30.6%. Nhưng **kho T4 vẫn chứa ~24.0% phẩm cao** (tồn, vì dân nghèo không mua): nếu muốn "nút yếu chỉ chứa phẩm yếu" thì cần quy tắc **chợ niêm yết phẩm tối đa theo cấp** (T4: ≤ trung) và hàng phẩm cao ở nút nhỏ phải đi qua thương đoàn.
3. **Lệch phẩm giữa cung và cầu:** cung 44.3% / 39.1% / 16.6% so với cầu 56.5% / 31.4% / 12.1% (thấp / trung / cao). Phẩm cao nằm ở lõi vùng (thường xa thành) nên đáp ứng phẩm cao ở thành chỉ 45.7% (S3) 52.2% (S4): đây là chỗ **thương đoàn tiêu cục / hoàng triều có giá trị**; giá phẩm cao ở thành tăng tự nhiên.
4. **Giá cung–cầu hoạt động nhưng chưa làm thương đoàn phân phối tốt hơn.** Chạy theo giá + sức chở theo cầu (S2) gần bằng chạy theo thiếu hàng (S1): 68.9% so với 68.6%; nút thắt vẫn là **tầm với và tốc độ** (S4 77.0%). Giá hữu ích ở **tín hiệu cho người chơi và thế lực** (mua rẻ ở nơi dư, bán đắt ở nơi thiếu) hơn là để mô phỏng. Chỉ số giá trung bình ≥ 1 vì kho thực tế dưới mục tiêu 3 tháng cầu → khi nối game nên **chuẩn hoá theo độ phủ trung bình** hoặc dùng giá tham chiếu thấp hơn.
5. **Cầu nội địa** (dân dùng món nút tự sản) giảm hàng bỏ chỉ -0.4%: cung bỏ chủ yếu do **vận chuyển và thiếu xưởng chế biến**, không phải do nút sản xuất thiếu người dùng.
6. **Việc nên làm tiếp (cần duyệt):** (a) chuyển tiếp qua thành trung gian + xưởng chế biến tại nút sản xuất; (b) quy tắc chợ niêm yết phẩm tối đa theo cấp; (c) giá chuẩn hoá để nối `kinh_te.js` (giá hiện cố định, chỉ đổi hệ số 0,5–2 quanh giá gốc); (d) công thức thu nhập theo thế lực; (e) nối thời gian theo tháng.
