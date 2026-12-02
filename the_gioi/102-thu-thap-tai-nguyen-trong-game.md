# 102 — Thu thập tài nguyên trong game (2026-12-02, mọi số "tạm")

Nối phân bổ tài nguyên (97) vào hành động người chơi. Dữ liệu: `demo/data_tai_nguyen_game.js` (sinh bởi `tools/he/x14_xuat_tai_nguyen_game.js` từ x08). Code: `demo/he/thu_thap.js`. Không thêm cơ chế: dùng lại điểm tài nguyên đã phân bổ.

## Hành động
| Hành động | Nơi | Lấy từ | Ghi chú |
|---|---|---|---|
| Hái thuốc / săn thú (`ngoai`, giữ hàm cũ, chuyển hướng ddLoot) | ngoại vi, bãi ngoài, điểm thu thập… | vùng dược, bãi thú | 3 lần thử; 30% gặp thú nhỏ (hàm cũ) |
| Thám hiểm (`tham_hiem`, giữ hàm cũ) | vùng nguy hiểm | địa bảo, bãi thú, mỏ | 2 lần thử, cho phép nguyên liệu quý |
| Tìm khoáng lộ thiên (`tn_tim_khoang`) | ngoại vi / hậu sơn, có mỏ trong 14 đơn vị | vùng khoáng | 2 lần, hệ số 0.7; 20% gặp thú |
| Khai khoáng (`khai_mo`, thay stub) | địa điểm `mo` | mỏ gần nhất | 4 lần, hệ số 1.6; 15% gặp thú, 7% sụp hầm (−10% HP) |
| Leo núi tìm báu (`tn_leo_nui`) | hậu sơn / vùng sâu / ngoại vi, môi trường núi-hang-tuyết-núi lửa | địa bảo + dược | 6 giờ, khí huyết ≥50%, 20% trượt chân (−10% HP); cho quý |
| Hỏi thăm sản vật (`tn_hoi_san_vat`) | quán trọ, tửu lâu, quầy tin | — | ghi tin: loại điểm gần nhất, hướng, cách bao xa, 2 món chính |

## Tung
Mỗi lần thử: w = phủ × cường độ × mùa × (1 − áp lực) × dải × quý. Phủ = 1 − khoảng cách / (1.5 × phạm vi). Mùa: dược / địa bảo theo nguyên tố (sung 1, kề 0.75, đối 0.5). Dải: món vượt dải người chơi +1 ×0.2. Quý (dải ≥4 & hiếm/kỳ trân): ×0.15, trừ thám hiểm / leo núi. P(ra) = 1 − e^(−0.9·Σw); chọn món theo w; số 1–3 (mỏ 2–4 × √trữ lượng còn). Phẩm 3 bậc: x = phủ × (0.3 + 0.4·min(1, cường độ)); thấp/trung/cao = (1−x)², 2x(1−x), x² → màu `mau_co_the_co`. Hạt `rK('thu_thap', nút, kiểu, …)`.

## Cạn / hồi
- Vùng KHÔNG cạn: mỗi món lấy +0.06 áp lực (≤0.9), phục hồi ×0.97/ngày. Đo: 8 lượt liên tiếp 10 lần thử ở một vùng: 24→13–21 món (ổn ở ~18).
- Mỏ hữu hạn: 1 đơn vị lấy = 20 trữ lượng; hồi 0.3% trữ lượng/ngày; <5% thì "mỏ gần cạn". Mỏ mới sinh (x09) chưa nối vào game.

## Để sau
Phí / quyền vào mỏ của thế lực (59); thu hoạch đồn điền (cần bàn: lấy của thế lực = trộm?); thám hiểm bí cảnh nối cơ duyên; mỏ sinh mới trong game.

## 41 nguyên liệu chưa có công thức (hỏi 2026-12-02)
Dược 12, địa bảo 4, khoáng 18 (Tinh Thạch / Tinh Phách 9 hệ), còn lại gồm các món kỳ trân dải 5. Vai trò đề xuất (chưa duyệt): (a) Tinh Thạch dải 3 và dược dải 1–3 thường: bán chợ + dùng trực tiếp (ăn / ngâm / phụ liệu chung), hệ nguyên tố là nguyên liệu phụ khi thêm công thức ngũ hành; (b) dải 4–5 hiếm / kỳ trân (Tinh Phách, Hắc Liên Ngàn Năm, Ngộ Đạo Trà Diệp, Nhân Sâm Vương, Huyền Băng Tủy, Thái Dương Tinh Hoa, Mộc Linh Tâm): chỉ qua đấu giá / thưởng / bí cảnh / tự kiếm, dùng cho phần thưởng sự kiện và công thức dải 5 sau này (không bán chợ).
