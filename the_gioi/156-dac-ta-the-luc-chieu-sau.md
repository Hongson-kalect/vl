# 156 — Thế lực: nếp, mục tiêu dài hạn, quan hệ truyền đời, người đứng đầu (đặc tả, 2026-12-21)

> **Trạng thái: bản nháp, CHỜ DUYỆT, chưa code.** Bước 3 của thứ tự `153` §2. Viết trên Claude Duet (không chạy game); mọi số **tạm**. Câu cần chốt ở §8, mỗi câu có lựa chọn đề xuất.
> Nguồn: `the_gioi/du_lieu/the_luc.json` (99 thế lực gốc: tầng, nước, lĩnh vực, quân số, thủ lĩnh, nút nhà, cha, phe), `ho_so_the_luc.json` (phân đà theo nơi), `quan_he.json` (ma trận quốc gia, luật mặc định, ngoại lệ đã chốt), `chinh_ta_the_luc.json` (`119`, đã duyệt), `17a` phe đại kiếp, `151` (25 lĩnh vực, 8 khuôn), `146` §5.1, L9, L15; code `tl_quyet.js` (W2, `TLQY.thuLinh`), `the_luc_qh.js` (`TLQ`), `tranh_chuc.js`.

## 1. Đích

Mỗi thế lực **muốn một điều gì đó lâu dài** và có **nếp** riêng, nên trong cùng một hoàn cảnh hai thế lực làm khác nhau, và việc chúng làm cộng lại thành chuyện (`154`). Mục tiêu đọc từ tài nguyên (`155`): thế lực tranh điểm vì cần món của dải mình.

## 2. Hiện trạng

| Phần | Đang có | Vấn đề |
|---|---|---|
| Số thế lực | 99 gốc + 139 nhỏ địa phương (sổ rút gọn) | |
| Hồ sơ | tầng, nước, lĩnh vực, quân số, thủ lĩnh (tên + nấc), nút nhà, cha (phân đà), phe đại kiếp, chính tà (đã duyệt), phân đà theo nơi | Không có mục tiêu, không có nếp |
| Cân nhắc (W2) | Mỗi 3 tháng qua `CN`, theo **4 tình trạng** (thiếu, bất ổn, bị doạ, cơ hội) và tính cách của **thủ lĩnh**; thế lực không có NPC lấy 2 tag ngẫu nhiên theo hạt (`TLQY.thuLinh`) | Chỉ phản ứng tình hình ngắn hạn; tính cách đổi hẳn khi đổi thủ lĩnh |
| Quan hệ | `TLQ`: điểm gốc (ma trận 7 nước, luật mặc định, ngoại lệ đã chốt) + lệch động (việc NPC hai bên làm với nhau, hai người đứng đầu, tranh tài nguyên), hồi về 0 | Thiếu kình địch / đồng minh **truyền đời** giữa thế lực cụ thể (mới có cấp nước) |
| Người | 748 NPC có tên, 561 thuộc thế lực; **56/99 thế lực gốc không có NPC có tên** (L15: chạy bằng số + hồ sơ thủ lĩnh tối giản) | Thế lực «không người» không có ai để người chơi gặp, không có ai đi dự sự kiện |

## 3. Thiết kế

### 3.1 Nếp thế lực
Mỗi thế lực có **nếp**: 2–3 tag tính cách cố định (cùng bộ tag của `CN`), suy từ lĩnh vực, chính tà, phe, rồi sửa tay chỗ cần. Ví dụ: Phật môn `nhan_tu`, `nhan_nai`; ma giáo `tan_bao`, `tham`; tiêu cục `trong_nghia`; thương hội `tham`, `nhat_gan`. Khi thế lực cân nhắc, tính cách dùng = **trộn nếp và thủ lĩnh** (§8 câu 1). Đổi thủ lĩnh đổi một phần cách làm, không đổi hết.

### 3.2 Mục tiêu dài hạn
- Mỗi thế lực gốc có **1 mục tiêu chính và 1 phụ**, thế lực nhỏ có 1. Danh mục (tạm, 10 loại):

| Mục tiêu | Thường gặp ở | Đo tiến độ bằng |
|---|---|---|
| Giữ đạo thống | tông môn, phật / đạo môn | đoàn kết, số đệ tử, công pháp giữ được |
| Mở rộng địa bàn | băng phái, thổ phỉ, man tộc | số nút chi phối |
| Độc chiếm tài nguyên dải *d* | xưởng, hào tộc khai mỏ, ngự thú | số điểm của dải đó đang giữ (`155`) |
| Làm giàu | thương hội, tiền trang, tiêu cục | ngân khố so với chi |
| Báo thù thế lực *X* | thế lực có ngoại lệ thù trong `quan_he.json` | *X* suy yếu / mất nút |
| Đứng đầu võ lâm | C1–C2 kiếm phái, tông môn | danh hiệu đại hội (`154` E2) |
| Bảo hộ dân | quan phủ, phật môn, chính phái | an ninh, dân các nút mình |
| Lật đổ / thay chủ | ma giáo, phản tặc | chi phối ở nút của bên bị nhắm |
| Truyền đạo | phật / đạo môn, giáo phái | số nút có cơ sở |
| Chuẩn bị đại kiếp | theo phe `17a`, chỉ chế độ cốt truyện | kho, nhân lực, đồng minh |

- **Nối `CN`:** mục tiêu thành một **yếu tố lợi** cho các hành động W2 đang có (giành điểm, mở cơ sở, tuyển, phát vật…) theo mức hành động đó đẩy mục tiêu lên. Không thêm cổng cứng.
- **Đổi mục tiêu:** khi đạt, khi thất bại kéo dài, khi thủ lĩnh mới lên (một sự kiện của `154`). Tin về mục tiêu lan theo L9: người ngoài chỉ **đoán**, có thể sai.

### 3.3 Quan hệ truyền đời
Thêm vào điểm gốc của `TLQ` các cặp **kình địch / đồng minh / nợ cũ** giữa thế lực cụ thể, lấy từ: ngoại lệ đã có trong `quan_he.json`, ghi chú trong `the_luc.json`, chuỗi viết tay `46`–`53`, quan hệ cha / phân đà; luật thêm: cùng lĩnh vực cùng vùng thì cạnh tranh, chính với tà thì xấu. Mỗi cặp có lý do một dòng để người chơi đọc được khi đã biết. Lệch động và hồi về 0 giữ nguyên.

### 3.4 Người đứng đầu cho 56 thế lực «không người»
Xem §8 câu 3. Dù chọn cách nào, L15 vẫn giữ: không có người thì chạy bằng số.

### 3.5 Thế lực nhỏ (139)
Giữ sổ rút gọn; thêm 1 mục tiêu từ danh mục ngắn (giữ làng, làm giàu, mở rộng) và nếp lấy từ lĩnh vực.

### 3.6 Người chơi thấy gì
Ở mục thế lực: nếp và mục tiêu **theo điều đã biết** (nghe đồn, là thành viên thì biết đúng), kình địch / đồng minh đã nghe nói. Thế lực làm việc hợp mục tiêu tạo dấu hiệu ở nơi chốn (mở cơ sở mới, tuyển người, treo thưởng kẻ thù).

## 4. Chia đợt

| Đợt | Nội dung | Đạt khi |
|---|---|---|
| F1 | Dữ liệu: nếp, mục tiêu, cặp truyền đời cho 99 + 139, sinh bằng script từ luật §3.1–3.3 rồi sửa tay | Mỗi thế lực có nếp + mục tiêu; mỗi cặp truyền đời có lý do |
| F2 | Nối `CN`: tính cách trộn, yếu tố mục tiêu | Cùng tình trạng, hai thế lực khác mục tiêu chọn khác nhau; đo số hành động theo mục tiêu mỗi năm |
| F3 | Đổi mục tiêu và tin mục tiêu (L9), sự kiện thủ lĩnh mới (`154` E1) | 30 năm có thế lực đổi mục tiêu; người chơi đoán sai được |
| F4 | Người đứng đầu cho 56 thế lực theo §8 câu 3 | Mỗi thế lực có người để gặp khi cần |

## 5. Đo
- Số hành động W2 mỗi năm theo mục tiêu; phần thế lực tiến được về mục tiêu sau 10 / 30 năm.
- Phân bố tình trạng (thiếu, bất ổn…) không tệ đi so với tắt mục tiêu; số thế lực sụp không tăng.
- Đếm `đoàn kết` còn gần như luôn 100 không (lỗi đã biết ở `151` §1): nếp và mục tiêu có làm nó dao động hơn không.

## 6. Rủi ro
- Mục tiêu «mở rộng» / «báo thù» làm chiến tranh dày lên khi chưa có W5: giữ trần sự kiện của `154`.
- Viết tay 238 thế lực tốn công: luật sinh trước, chỉ sửa tay nhóm quan trọng.

## 7. Code dự kiến
Script sinh `nep`, `muc_tieu`, cặp truyền đời vào `the_gioi/du_lieu/` rồi xuất qua `x01` (`data_he.js`); `tl_quyet.js` (tính cách trộn, yếu tố mục tiêu), `the_luc_qh.js` (điểm gốc thêm cặp truyền đời).

## 8. Cần người làm game quyết

1. **Tính cách khi thế lực quyết:** (a) **đề xuất:** trộn **nếp cố định 60 %** với **tính cách thủ lĩnh 40 %**, nên đổi thủ lĩnh chỉ đổi một phần cách làm; (b) chỉ theo thủ lĩnh như hiện nay; (c) chỉ theo nếp.
2. **Ai viết mục tiêu:** (a) **đề xuất:** luật sinh cho cả 238, rồi bạn sửa tay khoảng 20 thế lực C0–C1 quan trọng; (b) viết tay cả 99 thế lực gốc.
3. **56 thế lực không NPC có tên:** (a) **đề xuất:** sinh người đứng đầu và vài cán bộ **khi cần** (người chơi tới nút nhà, hoặc thế lực vào một sự kiện), tất định theo hạt, rồi giữ luôn; (b) sinh đủ cán bộ ngay từ đầu ván (nặng mô phỏng và lưu ván hơn); (c) giữ chạy bằng số như hiện nay.
