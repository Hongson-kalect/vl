# Danh sách động tác 3D và thứ tự lô (2026-12-27)

Đã có 74 (xem `DON_NOI` trong `goc_2d.js`). Nguồn 2D: `thu_tran_3d/xuong2n/danh_muc.js`, `the_gioi/116`, `117`. Mã trong ngoặc là id 2D.
46 chiêu theo công pháp không dựng riêng: ghép từ đòn đơn + nhịp + hiệu ứng.

Không làm lại: lùi gấp, áp nhanh, tiến thủ thế (người dùng đã bỏ); đi vòng, bước ngang (game không dùng); đòn 2D trùng đòn đã có (chém vòng, bổ xuống, phi thân trảm, đấm / chưởng / đá cơ bản).

## Phần 1. Còn thiếu so với 2D, kiếm và chung (26)
- **Kiếm (12):** nện đầu xuống đất (kd_nen_dau), nện cả cây (kd_nen_ca), xoay tròn lướt chém (xoay_toi), xoay chéo liên hoàn (thanh_phong), phi xoay đâm ngang (phi_xoay_dam), đâm ba nhát (dam_ba), bổ kiếm khí (kk_nhe), gồng lực trảm (kk_manh), vòng kiếm qua đầu (kn_vong_dau), thu về hông (kn_thu_hong), hạ kiếm kéo sau (kn_ha_keo), xoay vòng lấy đà (kn_xoay_da).
- **Chung (14):** đứng nghỉ và thủ thế có nhịp thở, kiếm và tay không (tho, thu, tho_quyen, thu_quyen); đi hùng hổ (di_hung); xoay né (ne_xoay); vận khí (van_khi); rút kiếm; cất kiếm; xoay người đấm lưng tay (gd_xoay_lung); chưởng công pháp một tay, hai tay (cp_chuong_mot, cp_chuong_hai); kết ấn (cp_an); điểm chỉ (cp_chi).

## Phần 2. Đề xuất bổ sung (25), CHỜ NGƯỜI DÙNG DUYỆT
- **Từ `117` mục B (13):** bị phá thủ; đỡ đòn nặng trượt lùi; trúng đòn trên không rồi rơi; quỳ một gối thở dốc; dáng đứng khi máu thấp; quay người đổi hướng; phóng ám khí; ôm quyền chào; thắng và thu kiếm; đầu hàng; quay lưng bỏ chạy; uống đan dược; ngồi vận công trị thương.
- **Riêng cho 3D (12):** trúng đòn theo hướng (từ trái, từ phải, từ sau, vào bụng, vào đầu, vào chân); lộn vòng tới; lộn vòng sang bên; gạt rồi phản đòn; túm áo; quật qua vai; bị quật.

## Phần 3. Vũ khí khác (137), cần dựng hình vũ khí 3D trước
| Vũ khí | Đòn đơn | Nối riêng | Đứng, thủ | Đỡ | Tổng | Ghi chú |
|---|---|---|---|---|---|---|
| Đao | 17 | 4 | 2 | 1 | 24 | trùng tên đòn kiếm, lấy đòn kiếm làm gốc rồi đổi nhịp |
| Đoản | 14 | 4 | 2 | 1 | 21 | như trên, tầm ngắn hơn |
| Thương | 16 | 4 | 2 | 1 | 23 | cầm hai tay |
| Côn | 18 | 4 | 2 | 1 | 25 | cầm hai tay |
| Chùy | 16 | 4 | 2 | 1 | 23 | cầm hai tay, nặng |
| Cung | 18 | 0 | 2 | 1 | 21 | dây co, mũi tên |

## Thứ tự
Phần 1 (3 lô) → phần 2 nếu duyệt (3 lô) → đao, đoản → thương, côn → chùy → cung (14 lô). Mỗi lô khoảng 10.

## Mỗi lô (người dùng chốt 2026-12-27)
1. Làm 10 động tác, tự đo: `LAT`, trượt chân, tay với đầu, kiếm xiên người.
2. **Hai Sonnet** soát độc lập, xem khung liền nhau; không cho biết báo cáo của nhau.
3. Hai bên cùng báo thì kiểm nhanh rồi sửa; **bất đồng thì phiên chính duyệt chi tiết** (phóng to, đo).
4. Sửa xong so với cả bản đầu, soát lại đúng bản cuối. Xong lô làm lô kế, không đợi duyệt từng đòn.
