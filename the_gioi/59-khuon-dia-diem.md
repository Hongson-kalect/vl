# Khuôn địa điểm con trong nút / khu — 2026-11-21

> **Cập nhật 2026-12-03 (Bước 0, the_gioi/91):** thời gian theo **tháng**; thể lực + tâm lực gộp thành **Tinh lực** (khoá code `tam`, tối đa = thức hải, hồi đầy mỗi tháng); tinh lực dư khi Sang tháng đổi thành nội công. Code: `demo/he/thang.js`.

> **[ĐỀ XUẤT, chưa duyệt; số liệu tham khảo].** Sinh bằng `tools/anh/t182_khuon_dia_diem.py` (seed 182, chạy lại được). Dữ liệu: `du_lieu/khuon_dia_diem.json` (danh mục, khuôn, thuật ngữ theo nước) và `du_lieu/dia_diem_khu.json` (187 khu đã thể hiện: 186 khu có tên + NODE_39). Triển khai ý 57 §2.

## 1. Nguyên tắc
- Hai tầng: bản đồ lớn (nút/khu) và **đồ thị nhỏ** trong khu; mọi địa điểm nối `hub` (phố chính / quảng trường), kèm vài đường tắt (`canh_phu`). Đi trong khu **không tốn** tinh lực; đi sang nút khác tốn tinh lực theo km.
- Mỗi địa điểm có: chức năng, NPC đứng quầy (ngoài nhân quả hoặc NPC thật), **quyền vào** (công khai / thù hận ≤ n / cảnh giới / thành viên / chức vụ / trả phí / quen biết), mã doc nguồn.
- 44 loại địa điểm, 7 nhóm: dịch vụ, chính quyền/cổng, thế lực nội bộ, tu luyện, chế tác/khai thác, di chuyển, hoang dã.

## 2. Chín khuôn (loại nút → địa điểm)
| Khuôn | Dùng cho | Địa điểm cốt lõi (xác suất 1) | Có thể có |
|---|---|---|---|
| `thon` (T4) | thôn, bến, trại, bản | quán trọ, nhà trưởng thôn, bãi ngoài | phường thị, y quán, tiệm rèn, mỏ, ổ thú, điểm thu thập |
| `tran` (T3) | trấn, đồn, châu, cảng | cổng, phường thị, quán trọ, nha môn, điểm nhận nhiệm vụ, bãi ngoài | y quán .9, tiệm rèn .8, nhà lao .6, võ quán .5, xưởng chế tác, dược/công pháp các |
| `thanh` (T2) | thành, phủ | như trấn + y quán, tiệm rèn, nhà lao | dược các .9, công pháp các .8, Trân Bảo Các .5, võ quán, xưởng |
| `trung_tam` (T1) | kinh đô, thành lớn | đủ cả (cả Trân Bảo Các, Công Pháp Các) | — |
| `tong_mon` | Sơn Môn Võ Phái | cổng sơn môn, nhiệm vụ đường, y đường, tàng kinh các, điện chính, diễn võ trường, nơi tu luyện, khu đệ tử, quán trọ | kho vật tư, xưởng, hậu sơn (khu cấm) .6 |
| `the_gia` | Lãnh Địa Thế Gia | cổng gia tộc, đại sảnh, võ đường, kho, quán trọ | dược viên, xưởng, phường thị |
| `can_cu` | trại, doanh | cửa vào ẩn, sảnh chính, kho, bãi tập | khu đệ tử, nhà lao, quán |
| `hac_thi` | Hắc Thị | cửa vào ẩn, quầy hắc thị, quán trọ | sảnh chính, kho, nhà lao |
| `cam_dia` | cấm địa, hoang dã | vùng ngoài, vùng sâu | di tích .8, ổ thú .7, điểm thu thập .8 |

Thêm: **cảng** (`ben_tau`), **ốc đảo Sa Đà** (`gieng_nuoc`), **trận truyền tống** (khu T1, hoặc khu thành/tông môn/thế gia có thế lực C0–C3; không random, 38 §2), **văn phòng/phân đà thế lực** (mỗi thế lực có mặt trong khu, tối đa 8).
Cấp cơ sở chế tác tối đa theo khuôn: thôn/trấn/căn cứ 1 (phàm), thành/thế gia 2 (linh), trung tâm/tông môn 3 (bảo), cấm địa 0.

## 3. Thuật ngữ theo nước (lớp hiển thị)
Bốn loại cơ sở đổi tên: Đại Dực Huyện nha/Phủ nha, Chợ phường, Khách điếm; Vân Thủy Thành bang sảnh, Phố thương, Lữ quán ven sông; Thiết Lân Lều Đồn Trưởng, Chợ trại; Sa Đà Viện Ốc Đảo, Chợ lạc đà, Dịch quán; Tuyết Sơn Tăng viện, Chợ hành hương; Vạn Diệp Nhà Tù Trưởng, Chợ phiên, Nhà sàn trọ; Phù Hải Phủ Võ Sĩ, Chợ cảng. (Nguồn 14a; đầy đủ ở `ten_theo_nuoc`.)

## 4. Kết quả sinh và kiểm tra
187 khu: trung tâm 7, thành 15, thế gia 10, tông môn 12, hắc thị 2, căn cứ 3, cấm địa 5, trấn 41, thôn 92; trung bình ~11,8 địa điểm/khu. Kiểm tra tự động **8/8 PASS**: mọi khu có hub; có chỗ nhận nhiệm vụ; thành/trung tâm có nhà lao (37); có nơi chữa thương (36 §3); Trân Bảo Các chỉ ở thành/trung tâm; truyền tống không ở khu thuần C4; cạnh hợp lệ; 48 nút gốc đều có khuôn.

## 5. Điểm cần xem / chốt
1. **C0 có văn phòng ở khắp nơi** (dữ liệu `phan_da`): Hạo Nhạc Kiếm Phái và Vô Ảnh Các đang có văn phòng Triều Đình/Huyền Ảnh Vệ. Có nên giới hạn C0 chỉ ở khu T1/T2 và chính quyền?
2. Ý hiểu truyền tống: có ở thế lực C0–C3 (38 §2 ghi "cấp 1, 2, 3", C0 là suy diễn).
3. `nha_lao` ở trấn 60%: đủ cho SK-07 và treo thưởng (giao người ở điểm nhận nhiệm vụ)?
4. Thôn mới chỉ có bảng nhiệm vụ nhỏ ở nhà trưởng thôn; quản lý thế lực tầng thấp (21) làm ở văn phòng/phân đà.
5. Chưa làm: gắn NPC cụ thể vào quầy, quyền vào chi tiết theo chức vụ (08), bản đồ nhỏ viết tay cho nơi đặc thù (hoàng cung, Ngân Hình Môn, Thiền Sơn Tự...), hiển thị trong demo.
