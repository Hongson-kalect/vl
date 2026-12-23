# Đặc tả W3: đường, đoàn hàng, qua lãnh thổ, thoả thuận (2026-12-21)

> **Trạng thái: DUYỆT 2026-12-21 (người làm game: «Duyệt, code W3a»). W3a đã code và test đạt (`demo/he/duong.js`, ca `w3a`); W3b chưa code, bản làm trước cho EA là `180`.** Mọi số là **tạm**. Thứ tự làm: chỉ theo `KE-HOACH-CODE-EA.md`. Câu cần người làm game quyết ở §9.
> Nguồn: `146` §5.5–5.7, §8, §11 dòng W3, §12 (L2, L6, L7, L8, L9, L11, L13, L14); `151` §2, §8 câu 4, §10 câu 2; `94` (cổng chặn); `70` (DH-05 đấu giá); `149` §4 (việc chờ thoả thuận).

## 1. Đích

Hàng và tin đi trên đường thật, có giá, có rủi ro, có người kiểm soát. **Đứt đường thì giá đổi, không sụp dây chuyền** (146 §11). Người chơi thấy được: giá chợ lên xuống theo đường, đoàn hàng đi qua nút, trạm thu phí, tin đường bị chặn.

## 2. Hiện trạng (đối chiếu lại với code, 2026-12-23)

| Phần | Đang có | Còn thiếu cho W3b |
|---|---|---|
| Đường | `DATA.ban_do.canh`: bản đầy đủ 312 cạnh (30–1.122 km, trung vị 119; 38 qua biên giới), bản thử `?dd=1` 46 cạnh (47–588 km, trung vị 235; 6 qua biên giới). `duong.js` (`DG`) suy ra loại, thời gian đi, bên kiểm soát, phí, tắc theo mùa. Bản đầy đủ: bộ 211, đèo 68, thuỷ 33; bản thử: bộ 25, đèo 14, thuỷ 7 | Mức nguy hiểm của cạnh; phong toả (`S.tgx.duong`, W5) |
| Lương thực | `luong_thuc.js`: cân theo nước; thương nhân chở giữa các nước (`buon` 12 / tháng, lãi `buonLai`) | Vẫn chạy riêng, không đi trên đường, không đọc `DG` |
| Góp vốn | `gop_von.js`: lời theo chênh kho hai nút, bị cướp theo xác suất. Tiền lời lấy từ ngân khố thế lực rao kèo (`STL.lay`), cạn quỹ thì trả thiếu: **không còn tự sinh** | Chuyến hàng chỉ là con số, chưa gắn đoàn thật |
| Kho nút | `gia_vat.js` `S.kho[nút][mã]`: sinh từ điểm tài nguyên; giá theo kho (trống ×2, đầy ×0,6); NPC mua thì bạc chìm, phần tăng làm quỹ việc công (`nv_canh.js`) | Hàng không chuyển giữa nút |
| Cổng, quyền qua | `cong_chan.js`: chặn **cả người chơi và NPC** (`CC.npcDi`, `CC.npcDiDoan`). `duong.js` xét phần cạnh trước, cùng luật cho hai bên | Cổng và cạnh vẫn là hai hàm; gộp khi đoàn hàng cần qua cả hai (L7) |
| Áp tiêu | `nv_canh.js`: «áp tiêu» là một việc theo cảnh giới (tiền công, có địch) | Không gắn với hàng thật |
| Thoả thuận | `S.tgx.thoa = []` chừa sẵn (`so_huu.js`) | Chưa hệ nào dùng |
| Tin | `tin_lan.js`: tin lan theo người, có trễ, có sai | Thế lực chưa có «điều đã biết» riêng (L9) |
| Truyền tống | Hành động `x_truyen_tong` bấm được nhưng chỉ báo «chưa có tác dụng» | Toàn bộ tác dụng |
| Mỏ | Điểm tài nguyên `TN.diem` (loại, vị trí, chất lượng, nguyên liệu) | Không có trữ lượng |

## 3. Thiết kế

### 3.1 Đường
- Mỗi cạnh có trạng thái trong `S.tgx.duong[id]` (chỉ ghi khi khác mặc định): `{ tac: tháng hết tắc, phi: phí đang thu, k: thế lực đang thu }`. Nguy hiểm **tính ra** khi cần (không lưu): trung bình an ninh hai đầu (`DS`) + thổ phỉ / hải tặc có cứ điểm kề.
- **Loại đường suy từ dữ liệu** [CHỐT §9 câu 1]: thuỷ nếu hai đầu đều có `ben_tau`, hoặc cạnh được đánh dấu tay thuỷ (danh sách nhỏ trong dữ liệu, thêm khi làm W3a để hải tặc có luồng nước); đèo nếu một đầu là vùng yêu thú hoặc khu núi; còn lại là đường bộ. Thời gian đi = km / tốc độ của loại (tạm: bộ 40 km / ngày, thuỷ 60, đèo 25).
- **Người kiểm soát** cạnh = bên có quyền chi phối ở đầu cạnh (`SHU`); hai đầu khác chủ thì mỗi bên giữ nửa của mình.
- **Phí** [CHỐT §9 câu 2]: thế lực kiểm soát tự cân nhắc mức phí qua `CN` (hành động `tl_phi`): phí cao thu nhiều nhưng đoàn đi vòng, quan hệ xấu đi.
- **Tắc:** bão / lũ theo mùa (tạm, tất định theo hạt), chiến sự (W5), bị phong toả (thế lực chọn), trạm thổ phỉ chặn.

### 3.2 Quyền qua (L7)
Một hàm `QQ.xet(ai, canh | cong)` trả **cho qua · thu phí · chặn · lẻn được**. Dùng chung cho cổng chặn (`cong_chan.js`, thay phần xét của nó) và cho người / đoàn đi trên cạnh. Xét quan hệ của người đi (hoặc chủ đoàn) với bên hành chính và bên kiểm soát thực, cộng truy nã, hàng cấm. Người đi **tự cân nhắc qua `CN`**: trả phí, đi vòng, lẻn (rủi ro bị bắt là xác suất kết quả), quay về. Đã trả phí hoặc lẻn được thì cổng ở đầu kia không chặn lần nữa.

### 3.3 Đoàn hàng theo nhu cầu
- Thực thể gộp `S.tgx.doan[]`: `{ id, chu (thế lực), hang {mã: số}, von, tu, den, lo (các nút đi qua), o (nút đang ở), t (tháng tới chặng kế), ho (tiêu cục hộ tống | null), thoa (mã thoả thuận) }`. Số đoàn có hạn (tạm ≤ 40 cả thế giới) để giữ hiệu năng và kích thước lưu ván.
- **Chỉ sinh khi có nhu cầu:** kho nút trống món đang có người cần (L13 «quầy trống»), có đơn đặt (thoả thuận), hoặc chênh giá giữa hai nút đủ bù phí + rủi ro + thời gian. Thương hội và thế lực có lĩnh vực buôn được ưu tiên rao; thế lực khác cũng tự cân nhắc được (`CN`, hành động mới `tl_doan`).
- **Đi nhiều chặng qua thành trung gian** (tìm đường ngắn theo thời gian + phí + nguy hiểm). Đến nơi: hàng vào kho nút đích, chủ đoàn nhận bạc từ **người mua thật** (quỹ chợ / ngân khố nơi đến), không sinh bạc mới (L8).
- **Gộp hệ cũ** [CHỐT §9 câu 3, làm trong W3b]: thương nhân chở lương giữa nước (`luong_thuc.js`) và chuyến hàng góp vốn (`gop_von.js`) chuyển thành đoàn hàng. Góp vốn = góp vào một đoàn cụ thể; lời lỗ theo đúng đoàn đó, tiền lời lấy từ bạc đoàn bán được (người mua thật), hết tự sinh bạc (L8). Khai thác điểm tài nguyên trong `gop_von.js` (chia lời hằng tháng) cũng phải lấy từ sổ thế lực rao kèo.
- **Cướp:** ở cạnh có thổ phỉ / hải tặc kề, bên cướp **tự cân nhắc** (lợi: giá trị hàng; hại: sức hộ tống, thù với chủ đoàn, an ninh, bị tiễu). Kết quả trận là xác suất theo lực hai bên. Bị cướp thì hàng sang kho bên cướp (bán ra chợ đen, giá thấp), chủ đoàn mất vốn, sinh nợ (L6).
- **Hộ tống:** chủ đoàn thuê tiêu cục bằng thoả thuận áp tiêu; tiêu cục nhận phí từ quỹ chủ đoàn, gánh một phần mất mát theo điều khoản.

### 3.4 Thoả thuận (`S.tgx.thoa`)
Một thực thể chung `{ id, a, b, loai, dk (điều khoản), han, phat, biet [ai biết] }`. W3 chỉ dùng 4 loại: **áp tiêu**, **đơn đặt hàng**, **quyền đi qua** (miễn / giảm phí cho bên kia), **góp vốn**. Liên minh, đình chiến để W5. Phá thoả thuận → nợ một gốc trong sổ nợ thế lực (L6). Khi một bên đổi chủ: chuyển tiếp, huỷ có đền, hoặc quỵt (W5 làm đủ, W3 chỉ cần quỵt sinh nợ).

### 3.5 Tin của thế lực (L9)
`S.tgx.tl[k].biet = { nút: [tháng, giá chỉ số, an ninh, đường tắc] }`. Cập nhật từ cứ điểm của mình (đúng, ngay) và **từ đoàn hàng về tới** (đúng lúc đoàn rời nút đó, nên trễ). Thế lực cân nhắc đoàn hàng, phí, phong toả theo điều đã biết, có thể sai. Đoàn hàng cũng mang tin cho người ở nút nó dừng (L14): người chơi ở thôn xa biết giá, biết đường tắc qua đoàn đi ngang.

### 3.6 Truyền tống (L11)
Chỉ thế lực C1–C3 có, không tạo mới. Mỗi trận có **suất / tháng** (tạm 6 lượt người) và phí; chỉ chở người + vật nhỏ quý, không chở hàng khối, không chở quân. Thành viên dùng bằng cống hiến, người ngoài trả bạc nếu chủ cho. NPC tự cân nhắc khi chuyến đi xa (`CN`: tiết kiệm tháng đi đường so với phí). Nối hành động `x_truyen_tong` đang có trong dữ liệu.

### 3.7 Mỏ (146 §5.7, đã chốt)
Điểm tài nguyên loại mỏ có trữ lượng (tạm: 20 năm khai đều). Vùng dược / thú không cạn. Dùng hết 2/3 thì sinh một mỏ mới trong cùng nước, chọn tất định theo hạt; phần 1/3 còn lại vẫn khai và tranh được. Tin «mỏ mới» lan theo người.

### 3.8 Bốn khe nối (chốt `151` §10 câu 2)
Chỉ thêm đúng một nơi cho mỗi khuôn, nối thẳng vào W3 (sinh qua `x05`, không làm cả khung W4b):

| Khuôn | Khe | Làm gì |
|---|---|---|
| `thuong_hoi` | Bến hàng / trung chuyển | Xem đoàn sắp đi, đặt hàng (thoả thuận đơn đặt), góp vốn vào đoàn, xem giá các nút thương hội đã biết |
| `tieu_cuc` | Quầy nhận áp tiêu | Nhận hộ tống một đoàn thật (thay việc «áp tiêu» trừu tượng trong `nv_canh.js` khi có đoàn) |
| `tho_phi` | Trạm gác đèo | Thu phí qua đường; người chơi trong băng chọn chặn / cướp một đoàn đi qua |
| `hai_tac_thuy_phi` | Đài canh luồng nước | Như trạm gác nhưng cho cạnh thuỷ; phong toả đường thuỷ |

### 3.9 Đổi khi code W3a (2026-12-21, `demo/he/duong.js`; đã chạy và đo, xem `test_case/CAN-TEST-TU-DUET.md`)
- **Loại đường:** ngoài bến tàu, nút có môi trường sông / hồ / bờ biển / đảo cũng tính là có nước. Ra **bộ 211, thuỷ 33, đèo 68** (đèo khi cả hai đầu là núi / tuyết / băng), nên chưa cần đánh dấu tay; `DG.TAY` để sửa sau.
- **Phí lưu theo thế lực** (`S.tgx.tl[k].phi` 0 / 1 / 2) thay vì theo từng cạnh: thế lực quyết một mức cho mọi cạnh mình kiểm soát, mỗi 3 tháng, dựa trên số người đã qua quý trước. Mức: miễn / ×1 / ×3 phí gốc (phí gốc = cỡ phí cổng). Thế lực chưa có sổ thu chi thì không thu.
- **Tắc theo mùa tính ra, không lưu:** thuỷ tháng 6–8, đèo tháng 11–1, mỗi cạnh 15 % mỗi tháng trong mùa, tất định theo hạt. `S.tgx.duong` để dành cho phong toả (W5).
- **Quyền qua:** cổng nút giữ nguyên `cong_chan.js`; phần cạnh xét trước (bọc `CC.npcDiDoan` cho NPC, bọc `di()` cho người chơi). Chưa gộp phần xét cổng vào cùng một hàm: để W3b khi đoàn hàng cần qua cả hai.
- **Chưa làm ở W3a:** phí cao làm xấu quan hệ (mới chỉ là yếu tố khi thế lực cân nhắc); nhãn thời gian ở danh sách «Đi tới» chưa nhân hệ số loại đường; NPC tìm đường chưa tránh trạm thu phí (bị chặn thì tháng sau lập lại kế hoạch).

## 4. Người chơi thấy gì (hệ quả tự thấy)
- Giá chợ ở nút đổi khi đường tắc hoặc đoàn tới (đã có thang giá theo kho; nay kho đổi theo đoàn).
- Dòng nhật ký khi một đoàn tới / rời nút đang đứng, khi bị chặn phí, khi nghe tin đường tắc.
- Trên bản đồ: cạnh đang tắc, cạnh có trạm thu phí đã biết (chỉ điều người chơi đã biết).
- Việc mới: hộ tống, theo đoàn buôn, cướp đoàn (phe tà), góp vốn vào đoàn thật. Người chơi **chưa tự lập đoàn** ở W3 [CHỐT §9 câu 4]; để W6 cùng lập băng.

## 5. Chia đợt

| Đợt | Nội dung | Đạt khi |
|---|---|---|
| W3a | Đường (trạng thái, loại, thời gian, kiểm soát), hàm quyền qua dùng chung với cổng chặn | Cổng cũ chạy y như trước qua hàm mới; NPC và người chơi cùng luật qua cạnh; tất định, nạp lưu |
| W3b | Đoàn hàng + thoả thuận áp tiêu / đơn đặt; gộp buôn lương giữa nước và góp vốn; cướp, hộ tống; 4 khe nối | Đứt một cạnh thì giá hai đầu đổi trong biên (0,8–2) và không nút nào trống lương quá N tháng chỉ vì đứt; tổng bạc không phình (góp vốn hết tự sinh) |
| W3c | Tin thế lực (L9), truyền tống (L11), mỏ cạn sinh mỏ mới | Thế lực ra quyết định khác nhau khi tin sai; 30 năm có mỏ mới, không nước nào hết mỏ |

Mọi đợt: tất định, nạp lưu giống hệt, bot không lỗi, `DOL` đạt, đo hiệu năng một năm mô phỏng bật / tắt.

## 6. Đo
- Giá lương và một món mỏ ở 5 nút trong 10 năm, có và không cắt một cạnh chính.
- Số đoàn / năm, phần bị cướp, phần có hộ tống; tổng bạc của cả thế giới theo năm.
- Bài kiểm dài hạn của `146` §12: kinh tế sụp, giá chạm trần kéo dài, người chơi ở thôn xa không nhận ra thế giới đổi.

## 7. Rủi ro
- **Hiệu năng:** tìm đường cho đoàn mỗi tháng. Giữ số đoàn có trần, nhớ đường theo cặp nút, chỉ tính lại khi đường đổi.
- **Kích thước lưu ván:** đoàn, thoả thuận, tin thế lực đều nằm trong `S.tgx`; dọn mục hết hạn.
- **Hai hệ chạy song song:** buôn lương giữa nước, góp vốn, áp tiêu trừu tượng phải được thay, không để cùng chạy.
- **Lệch kinh tế lương thực** đang cân ở cấp nước (L2): W3b mới cho lương xuống cấp nút, cần đo lại tiêu chí của `148`.
- Việc tiền gửi NPC còn tăng sau năm 10 (`150` K2) chưa xong; đoàn hàng thêm chỗ tiêu, nhưng không thay được bước chống bạc phình.

## 8. Code dự kiến
`demo/he/duong.js` (W3a: trạng thái cạnh, loại, thời gian, `QQ`), `demo/he/doan_hang.js` (W3b), `demo/he/thoa_thuan.js` (W3b), phần tin thế lực trong `so_tl.js` hoặc file riêng (W3c). Mọi cân nhắc mới qua `CN` (`tl_doan`, `tl_phi`, `tl_phong_toa`, `qua_duong`, `cuop_doan`, `thue_ho_tong`), tra `CN.yt` trước để dùng lại yếu tố có sẵn.

## 9. Cần người làm game quyết

> **Chốt 2026-12-21 (người làm game: «Theo đề xuất, câu 3 có»):** câu 1 (a) suy từ nút + đánh dấu tay vài cạnh thuỷ; câu 2 (a) thế lực kiểm soát tự cân nhắc phí qua `CN`; câu 3 có, gộp ngay trong W3b; câu 4 (a) người chơi chưa tự lập đoàn, để W6. Đã sửa §3.1, §3.3, §4 theo chốt.

1. **Loại đường:** (a) **đề xuất:** suy từ nút như §3.1 (thuỷ / đèo / bộ), sai thì sửa tay vài cạnh sau; (b) thêm cột loại cho cả 312 cạnh bằng tay trước khi code. Lưu ý: đếm bằng `node` thì chỉ 23 nút có bến tàu và **11 cạnh** có bến ở cả hai đầu, nên đường thuỷ suy ra rất ít; hải tặc có thể cần thêm luật «cạnh ven biển / ven sông» (một đầu có bến là đủ) hoặc vài cạnh thuỷ đánh dấu tay.
2. **Ai đặt phí qua đường:** (a) **đề xuất:** thế lực kiểm soát tự cân nhắc qua `CN` (cao thì thu nhiều nhưng đoàn đi vòng, mất lòng); (b) phí cố định theo loại nút, chỉ miễn / tăng theo quan hệ.
3. **Gộp hệ cũ vào đoàn hàng:** buôn lương giữa nước và chuyến hàng góp vốn đổi sang đoàn hàng thật (146 §5.5 đã ghi hướng này). Người chơi sẽ thấy góp vốn khác đi: góp vào một đoàn cụ thể, lời lỗ theo đoàn đó. Đồng ý làm luôn trong W3b?
4. **Người chơi có tự lập đoàn hàng ở W3 không:** (a) **đề xuất:** chưa, W3 người chơi chỉ góp vốn, hộ tống, cướp, đặt hàng; tự lập đoàn để W6 cùng lập băng; (b) có ngay từ W3b.
