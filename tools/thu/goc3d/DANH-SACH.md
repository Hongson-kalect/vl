# Danh sách động tác 3D và thứ tự lô (2026-12-27)

Đã có 74 (xem `DON_NOI` trong `goc_2d.js`). Nguồn 2D: `thu_tran_3d/xuong2n/danh_muc.js`, `the_gioi/116`, `117`. Mã trong ngoặc là id 2D.
46 chiêu theo công pháp không dựng riêng: ghép từ đòn đơn + nhịp + hiệu ứng.

Không làm lại: lùi gấp, áp nhanh, tiến thủ thế (người dùng đã bỏ); đi vòng, bước ngang (game không dùng); đòn 2D trùng đòn đã có (chém vòng, bổ xuống, phi thân trảm, đấm / chưởng / đá cơ bản).

## Phần 1. Còn thiếu so với 2D, kiếm và chung (22) + lấy đà từ trái (7)
- **Lấy đà từ trái (7, thêm 2026-12-27):** ✅ chém lên, ✅ chéo xuống, ✅ quét ngang, ✅ quét sát đất, ✅ đâm giữa, ✅ nhảy chém lên, ✅ xoay người chém ngược chiều (`goc_trai.js`).
- **Kiếm (8):** ✅ nện đầu xuống đất (kd_nen_dau), ✅ xoay tròn lướt chém (xoay_toi), ✅ phi xoay đâm ngang (phi_xoay_dam), ✅ đâm ba nhát (dam_ba), ✅ bổ kiếm khí (kk_nhe), ✅ gồng lực trảm (kk_manh) (`goc_chieu.js`, lô 1); ✅ nện cả cây (kd_nen_ca), ✅ xoay chéo liên hoàn (thanh_phong) (lô 2). Đủ.
- **Chung (14):** ✅ đứng nghỉ và thủ thế có nhịp thở, kiếm và tay không (tho, thu, tho_quyen, thu_quyen), ✅ xoay né, ✅ vận khí, ✅ xoay người đấm lưng tay (q_xoay_lung), ✅ chưởng công pháp một tay (q_chuong_mot) (lô 2). ✅ đi hùng hổ (di_hung), ✅ rút kiếm, ✅ cất kiếm (rut_kiem, cat_kiem), ✅ chưởng công pháp hai tay (q_chuong_hai), ✅ kết ấn (ket_an), ✅ điểm chỉ (diem_chi) (lô 3). Đủ.

## Nối đòn: không làm động tác nối riêng
Chỗ nối do máy trộn từ thế cuối đòn trước sang thế lấy đà đòn sau (`moiNoi`, 0,13 đến 0,26 giây). Cái quyết định dài hay ngắn là đòn sau **lấy đà ở bên nào**. Vì vậy mỗi đòn cần thì có hai bản, từ phải (bản gốc) và từ trái (`TRO` trong `goc_trai.js`); máy đo rồi chọn bản gần kiếm hơn.
- Kết thúc bên trái: bước lên chém, chéo xuống, chéo lên, quét ngang, quét cao, quét sát đất, xoay người chém. Kết thúc bên phải: ba đòn từ trái. Còn lại kết thúc ở giữa, nối bên nào cũng gần.
- Bốn động tác nối 2D (vòng qua đầu, thu về hông, hạ kéo sau, xoay vòng lấy đà) vì vậy không cần để nối; chỉ làm nếu cần điệu gồng lực cho chiêu lớn. Vũ khí khác cũng thế: 4 động tác nối trong bảng đổi thành đòn từ trái.

## Phần 2. Bổ sung (25), người dùng duyệt 2026-12-27
- **Từ `117` mục B (13):** ✅ bị phá thủ (tr_pha); ✅ đỡ đòn nặng trượt lùi (tr_truot); ✅ trúng đòn trên không rồi rơi (tr_khong); ✅ quỳ một gối thở dốc (quy_tho); ✅ dáng đứng khi máu thấp (tr_yeu); ✅ quay người đổi hướng (quay_nguoi); ✅ phóng ám khí (phong_am); ✅ ôm quyền chào (chao); ✅ thắng và thu kiếm (thang_thu); ✅ đầu hàng (dau_hang); ✅ quay lưng bỏ chạy (bo_chay); ✅ uống đan dược (uong_dan); ✅ ngồi vận công trị thương (toa_cong).
- **Riêng cho 3D (12):** ✅ trúng đòn theo hướng (tr_trai, tr_phai, tr_sau, tr_bung, tr_dau, tr_chan); ✅ lộn vòng tới (lon_toi); ✅ lộn vòng sang bên (lon_ngang); ✅ gạt rồi phản đòn (gat_phan); ✅ túm áo (tum_ao); ✅ quật qua vai (quat_vai); ✅ bị quật (bi_quat).

## Phần 3. Vũ khí khác (137), cần dựng hình vũ khí 3D trước
| Vũ khí | Đòn đơn | Nối riêng | Đứng, thủ | Đỡ | Tổng | Ghi chú |
|---|---|---|---|---|---|---|
| Đao | 17 | 4 | 2 | 1 | 24 | ✅ xong lô 6 (`goc_dao.js`): 17 đòn, đỡ, 2 thế đứng, 7 đòn từ trái thay cho 4 đòn nối, thêm 3 đòn riêng (quấn đầu chém, quét rồi xoay chém, bổ rồi kéo hất). Lô 7 (`goc_dao_rieng.js`): 8 đòn dựng mới; bỏ đâm từ trái, nện cả cây, nhảy chém lên (2 bản), gạt cổ tay, xoay chém bản cũ |
| Đoản | 14 | 4 | 2 | 1 | 21 | như trên, tầm ngắn hơn |
| Thương | 16 | 4 | 2 | 1 | 23 | ◐ lô 8 (`goc_can_dai.js`): 10 động tác hai tay dựng mới; bảng 2D chỉ để tham khảo, đòn còn thiếu ở `PHONG-CACH-VU-KHI.md` |
| Côn | 18 | 4 | 2 | 1 | 25 | ◐ lô 9 (`goc_con.js`): 10 động tác hai đầu dựng mới; bảng 2D chỉ để tham khảo |
| Chùy | 16 | 4 | 2 | 1 | 23 | cầm hai tay, nặng |
| Cung | 18 | 0 | 2 | 1 | 21 | dây co, mũi tên |

## Thứ tự
Phần 1 (3 lô) → phần 2 (3 lô) → đao → **thương → côn → đoản → chùy → cung** (đổi 2026-12-28 theo số võ kĩ: thương 37, côn 12, đoản 7, chùy 8, cung 0; phong cách từng loại: `PHONG-CACH-VU-KHI.md`). Mỗi lô khoảng 10.

## Mỗi lô (người dùng chốt 2026-12-27)
1. Làm 10 động tác, tự đo: `LAT`, trượt chân, tay với đầu, kiếm xiên người.
2. **Hai Sonnet** soát độc lập, xem khung liền nhau; không cho biết báo cáo của nhau.
3. Hai bên cùng báo thì kiểm nhanh rồi sửa; **bất đồng thì phiên chính duyệt chi tiết** (phóng to, đo).
4. Sửa xong so với cả bản đầu, soát lại đúng bản cuối. Xong lô làm lô kế, không đợi duyệt từng đòn.

## Phần thêm: 120 động tác học từ Shadow Fight
Danh sách và số thứ tự ở `HOC-SHADOW-FIGHT.md` mục 0.7, thứ tự lô ở mục 4. Đá 1 đến 19: ✅ (lô 10, 11). Kiếm 37 đến 50: đang làm.
