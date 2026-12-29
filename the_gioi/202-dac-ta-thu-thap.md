# 202 — Đặc tả thu thập (chờ duyệt, chưa vào mã)

Người dùng chốt (2026-12-29): đan giai nào cũng tốn nhiều nguyên liệu, lên giai chỉ tốn thêm ít; thu thập chỉ có trần, không có sàn; sức mạnh và cảnh giới người thu thập phải có tác dụng, cùng trữ lượng của ô, thú, quái. Mọi số dưới đây là **tạm**.

## 1. Đan và giá

| Giai | Món một viên căn cốt / ngộ tính (nay → mới) |
|---|---|
| 1 | 2 → 40 |
| 2 | 3 → 50 |
| 3 | 5 → 60 |
| 4 | 5 → 70 |
| 5 | 5 → 80 |

- Hệ số lô = mới ÷ nay (giai 1–5: 20, 17, 12, 14, 16). Giá mỗi món chia cho hệ số này, nên một viên đan vẫn tốn tiền như cũ.
- Hệ số lô áp cho **mọi nguyên liệu** cùng giai. Vì vậy mọi chỗ đang đếm «1 món» (đột phá, bình cảnh, chế tạo, thần công, nhiệm vụ, kệ, kho, cướp) phải nhân theo. Chỗ nào sót thì chỗ đó rẻ đi 12–20 lần, nên bước đầu là rà hết danh sách này.

## 2. Hái, đào ở ô bãi

**Trần một chuyến = sức mang × tiếp cận × độ dày, không quá số đang còn.** Lấy thật = ngẫu nhiên đều từ 0 đến trần (số theo tháng, tất định).

| Phần | Cách tính | Ý nghĩa |
|---|---|---|
| Sức mang | theo cảnh giới người: giai 1–5 = 80, 120, 180, 260, 360 | cảnh giới cao đi xa, gùi nhiều |
| Tiếp cận | sức người ÷ sức thú đầu vùng (`XH.sm`), kẹp 0,2 – 1 | yếu chỉ hái được rìa, đủ mạnh mới vào ruột bãi |
| Độ dày | 0,3 + 0,7 × (đang còn ÷ trần trữ) | bãi cạn thì khó kiếm |
| Món cao hơn người | hơn 1 giai: trần ×0,5; hơn từ 2 giai: không lấy được | không nhận ra, không giữ được dược tính |

Trữ lượng ô: trần trữ và tốc độ mọc nhân hệ số lô; yêu thú càng mạnh mọc càng nhiều (như đang có). Đồ hiếm, kỳ trân vẫn đếm từng cây, không nhân.

Ví dụ món giai 1, bãi đầy (lấy trung bình bằng nửa trần):

| Người | Vùng | Trần | Trung bình | Viên đan / chuyến |
|---|---|---|---|---|
| Giai 1, ngang sức thú | yên | 80 | 40 | 1 |
| Giai 1, bằng nửa sức thú | dữ | 40 | 20 | 0,5 |
| Giai 3, áp đảo | dữ | 180 | 90 | hơn 2 |

## 3. Săn yêu thú, quái

- Số con gặp không quá số còn ở vùng; mỗi trận thắng thua theo sức (`DSAN.P`) như đang có. Thua hoặc không gặp thì về tay không.
- Mỗi con hạ được cho 0 đến trần: trần = 30 × hệ số theo bậc con so với người (con hơn người cho nhiều và quý hơn).
- Bầy đông: hạ được bao nhiêu con thì lấy bấy nhiêu; người mạnh hạ được nhiều con một chuyến.
- Đi tổ đội: cộng sức để tính tiếp cận, chiến lợi phẩm chia đầu người.
- Săn làm số con giảm, vùng bị săn nhiều thì cạn (đang có).

## 4. Mỏ

Như bãi, thay «đang còn» bằng trữ lượng mỏ. Mỏ không mọc lại, thú quanh mỏ chỉ ảnh hưởng tiếp cận và nguy hiểm.

## 5. Người chơi và NPC

- Cùng một công thức. NPC: một chuyến = một tháng. Người chơi: một lượt hái 2 giờ = 1/4 chuyến (chọn số này để hái 4 lượt bằng NPC đi một tháng).
- NPC chọn chỗ theo trung bình mong được (nửa trần) × giá thu, trừ nguy hiểm và đường xa, như đang làm.
- Nguy hiểm: thú càng mạnh so với người thì càng dễ bị thương (thay mức hiện chỉ theo mật độ thú).

## 6. Làm theo thứ tự

1. Rà và lập danh sách mọi chỗ đếm món.
2. Hệ số lô: công thức đan, giá, trần kệ, kho, dân làm.
3. Công thức thu thập (mục 2–5), dùng chung người chơi và NPC.
4. Đo ba làng (người kẹt, món bán, hỏng, bạc của NPC), ca kiểm, tất định.

## 7. Chỗ cần bạn xem

- Có nhân hệ số lô cho **mọi** nguyên liệu, hay chỉ nguyên liệu làm đan?
- «0 đến trần»: người mạnh vẫn có chuyến gần trắng tay. Giữ đúng như vậy chứ?
- Người chơi một lượt = 1/4 chuyến của NPC có ổn không?

## 8. Người dùng chốt thêm (2026-12-29) — thay chỗ khác ở trên

- **Trọng số món:** mỗi nguyên liệu có trọng số; «sức mang» tính bằng trọng số chứ không bằng số món. Món thường trọng số 1, món quý, ít thì trọng số lớn.
- **Hệ số lô** áp cho phần lớn nguyên liệu. Không áp cho vật bậc cao, quý: nội đan, xương, công pháp, linh tuyền, nước quý và các món cùng loại.
- «0 đến trần»: giữ đúng.
- Còn mở: tâm lực một chuyến (đang: người chơi trả đường đi theo ô + công cố định, hái 30, săn 45 / 70 / 100; NPC không trả, mỗi tháng một chuyến).

## 9. Đã vào mã (2026-12-29): cách đi thu thập

- Công thu thập và săn cố định (hái 30, săn 45), cộng đường đi. NPC đi nhiều chuyến mỗi tháng tới khi hết tâm lực (tối đa 5).
- Trần = sức mang (4, 6, 9, 13, 18 theo giai, tính trọng số) × (0,5 + cường độ thú) × tiếp cận × độ dày; lấy thật 0..trần. Trọng số: thường 1, ít gặp 2, hiếm 5, kỳ trân 10. Món hơn người một giai được nửa, hơn hai giai không lấy được. So với mục 2 mình giữ thêm (0,5 + cường độ thú), vì người dùng đã duyệt «vùng dữ nhiều hơn».
- Người chơi hái ở ô và «lùng» ở bãi dùng chung công thức.
- Đo ba làng (mỗi tháng), so với trước: chuyến 36–38 → 44–46 (13–14 chuyến là chuyến thêm); món bán 67–77 → 60–64; giai 1 26–28 → 18–20; người kẹt 21,8–23,1 → 20,3–22,7; hỏng 6–7 → 4–6.
- **Chưa làm:** chia nhỏ nguyên liệu (hệ số lô) và bảng đan 40–80; người chơi đào mỏ, săn vẫn lấy số như cũ; hái ở điểm không phải bãi của người chơi vẫn tối đa 2.


## 10. Rà soát chia nhỏ (2026-12-29) — chưa đổi mã, chờ chốt giá

- **Chỗ tiêu nguyên liệu:** khoảng 70 dòng trong hơn 30 file: luyện đan (`dan_tu`), chế tạo (`che_tac`, `nguon_phap_bao`, `nghe_phu`), bình cảnh (`binh_canh`, `binh_canh_cp`), nhiệm vụ và việc nhờ (`nhiem_vu`, `nho_toi`, `nv_canh`, `mo_phong`, `demo.js`), công pháp và tu (`than_cong`, `cai_menh`, `cach_tu`, `tu_hanh`), sinh hoạt (`sinh_hoat`, `tu_tim`), bán và cướp (`kiem_bac`, `tranh_doat`, `vat_quy`).
- **Giá quá nhỏ để chia:** món giai 1 thường giá gốc 10 bạc, giá thu mua 5. Chia 20 còn 0,5 và 0,25 bạc, trong khi bạc là số nguyên và giá tối thiểu 1. Chia thẳng thì món rẻ thành đắt gấp 2–4 lần.
- **Giai 4–5:** mọi nguyên liệu đều thuộc loại hiếm, kỳ trân, tức là vật quý không nhân. Bảng 70 và 80 món vì vậy không có chỗ áp; thực tế chỉ giai 1–3 (40, 50, 60).

## 11. Đã vào mã: chia nhỏ, mua bán theo bó (2026-12-29, người dùng chốt)

- Đếm, thu thập, luyện theo món; mua bán, kho, kệ theo bó 20 món, giá bó bằng giá một đơn vị cũ, bạc giữ nguyên. Món lẻ chưa đủ bó nằm riêng (`ai.le`). Không chia: hiếm, kỳ trân, xương. Tắt: `?lo=0`.
- Vì một bó bằng một đơn vị cũ, mọi chỗ mua bán, chế tạo, nhiệm vụ không phải sửa; chúng tiêu theo bó.
- Đan căn cốt, ngộ tính giai 1–3: 40, 50, 60 món. So với trước, giai 1 như cũ (2 bó), giai 2 rẻ hơn chút (2,5 so với 3), giai 3 rẻ hơn (3 so với 5).
- Đo ba làng, bật so với tắt (mỗi tháng): bó NPC bán 51–54 so với 56–58; giai 1 13–19 so với 18–21; người kẹt 21,2–25,5 so với 20,9–22,9.
- Còn hở: hành trang không hiện món chỉ có lẻ (chưa đủ một bó); màn cửa hàng, chế tạo vẫn ghi số mà không ghi chữ «bó»; đồ rơi từ sự kiện, đánh nhau vẫn rơi nguyên bó.

## 12. Bỏ đơn vị «bó», tiền có đồng và vàng (2026-12-29, người dùng chốt)

- Người chơi thấy mọi thứ theo **món**, giá theo món; không còn chữ «bó». Bên trong một đơn vị cũ vẫn = 20 món (`lo.js`), nên giá trị kinh tế không đổi và chế tạo, nhiệm vụ, kho không đổi cách đếm.
- Tiền: 1 vàng = 100 bạc, 1 bạc = 100 đồng; bên trong vẫn một số bạc, lẻ tới đồng. Chữ «… bạc» trên màn được đổi tự động.
- Mua được từng món ở chợ; bán được cả món lẻ.
- Còn hở: NPC vẫn giao dịch theo 20 món một; màn kệ, kho thế lực, vườn và vài dòng nhật ký còn ghi số đơn vị cũ; số bạc đứng một mình (không kèm chữ «bạc») ở vài màn chưa đổi.

## 13. NPC bán từng món (2026-12-29)

- NPC bán đúng số món đang có, không đợi đủ 20; kho và kệ chứa được số lẻ (bước 1/20). Chỗ mua đã đầy thì giữ lại. Bạc NPC vẫn làm tròn tới bạc một lần bán, nên lô quá nhỏ (dưới nửa bạc) thì chờ gom thêm.
- Người mua (NPC, người chơi mua ở kệ có chủ) chỉ lấy khi còn đủ 20 món.

## 14. Màn bán, mua bán không tốn tinh lực (2026-12-29, người làm game chốt)

- Nút «Bán nguyên liệu» mở màn bán (`demo/ui/ban_man.js`): bấm một ô → hỏi số lượng (để trống = hết); «Chọn nhanh» hoặc nhấn giữ một ô → tích nhiều ô → bán hết số đang có của các ô đã tích.
- Mua và bán đồ không tốn tinh lực (mua lẻ, mua lô, mua thuốc, khoáng liệu, áo cải trang, bán nguyên liệu). Mua tin giữ nguyên.
- Món lẻ bán ra trả đúng tới đồng (trước làm tròn lên bạc).

## 15. Màn mua (2026-12-29)

- Ở mỗi nơi bán, các nút mua lẻ / mua lô / mua thuốc gộp thành một nút «Mua đồ»: bấm món → chọn số (để trống = tối đa theo bạc, hàng chợ, sức chứa túi). Bot và phần mô phỏng vẫn dùng các hành động cũ.
- Sửa lỗi: mua lẻ trước đây không trừ vào số hàng chợ có trong ngày và không gây chú ý; nay tính như mua lô.

## 16. Số trên màn đều theo món (2026-12-29)

- Kho vườn, kệ «Chợ nút này», kho nộp tông môn, túi đồ, việc nhờ, nhiệm vụ gom, nộp dược liệu, vật đột phá, nhật ký nhận / lột / nộp / lấy kho: đổi sang số món (`slMon`, `slTui` trong `demo/demo.js`). Luật bên trong không đổi.

## 17. Lưu lẻ tới từng món, không còn nhóm 20 (2026-12-29, người dùng chốt)

Thay §12–13 ở chỗ «bên trong một đơn vị = 20 món» theo nghĩa gom nhóm.
- Số lượng lưu như tiền lưu đồng: số thập phân bước một món (một món = 0,05 đơn vị). Không có túi lẻ riêng, không làm tròn lên 20 ở mua, bán, chợ, kệ, kho, thu hoạch, hàng dân làm ra.
- Công thức (đan, chế tác, pháp bảo, bình cảnh), món dùng để tu, việc gom, việc nhờ, việc nộp ở bảng, phần thưởng, chiến lợi phẩm, hàng chợ có số món riêng (`LO.le`, 0,65–1,35 lần mức cũ, cố định theo khoá nên bản sao và nạp lưu ra cùng số). Công thức vẫn cần nhiều món một lần.
- Chỗ lấy nguyên một đơn vị (20 món: tiệm tin, đặt hàng xa, người khác dùng đan, điểm cống hiến) chỉ lấy khi còn đủ, để kho không âm.
- Ván lưu cũ: số món lẻ từng để riêng (`S.le`, `p.le`) không chuyển sang.
