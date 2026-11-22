# Xoá phù, thú cưỡi, nhẫn trữ vật, ô trang bị, ẩn thân, chức vụ đặc thù — 2026-11-20

> **[CHỐT]** = lời người dùng; **[ĐỀ XUẤT]** = tôi đặt, chưa duyệt. Số tham khảo / để test. Nguyên tắc: ít cơ chế.

## 1. Xoá toàn bộ cơ chế phù — [CHỐT]
- Bỏ **mọi** phù: công kích, hộ thể, tăng tốc, giải khống, dịch chuyển; giấy phù, mực; bàn phù; tư chất phù; cooldown phù; **Phù Các** (cửa hàng bỏ).
- Nghề còn lại: **đan** và **rèn đúc** (2 tư chất).
- Ô ngoại vật trong trận chỉ còn **đan hồi HP** và **pháp bảo**.
- Dữ liệu: `cong_thuc.json` còn **81** công thức (đan 17, rèn đúc 64); `nguyen_lieu.json` còn **156** (bỏ 5 giấy + 3 mực); **78** nguyên liệu chưa công thức nào dùng (tinh thạch nguyên tố, thảo dược…, dự trữ cho công thức / cơ duyên sau). Sửa `t158`, `t158b`, 33, 34, 35, 36.
- "Hộ Mệnh Linh Phù Châu" là một **pháp bảo hộ thân** (chữ "phù" trong tên), không phải phù; đổi tên khi duyệt nếu thấy dễ nhầm.

## 2. Thú cưỡi — [CHỐT] chỉ để đi đường
- **Chỉ dùng để đi trên bản đồ lớn** (36 §6); **không** dùng trong trận, không chỉ số chiến đấu, không cho ăn, không bị thương.
- 5 dải theo cảnh giới, mua ở **Trân Bảo Các** hoặc nhận qua **sự kiện**, **không tăng cảnh giới** (`du_lieu/thu_cuoi.json`, 10 con, dải 5 chỉ qua sự kiện).
- [ĐỀ XUẤT] Cần cảnh giới ≥ nấc tối thiểu của dải (1 / 5 / 8 / 12 / 16); nhân tốc độ 1,5 / 2 / 2,5 / 3 / 4.

## 3. Nhẫn trữ vật — [CHỐT số khởi đầu, để test]
- **Túi gốc 10 ô**; **mỗi nhẫn trữ vật thêm 30 ô**. Nhẫn có **5 dải theo cảnh giới** (`du_lieu/nhan_tru_vat.json`: Sắt, Đồng, Linh Ngọc, Huyền Tinh, Hư Không).
- [ĐỀ XUẤT cách hiểu] "30 ô mỗi cảnh giới" = **mỗi dải nhẫn cho 30 ô** (bằng nhau mọi dải, để test); khi cần phân biệt thì chỉnh số theo dải. Tổng túi khi đeo nhẫn = 10 + 30 = 40.
- Mua ở Trân Bảo Các hoặc sự kiện. Cần cảnh giới ≥ nấc tối thiểu của dải để đeo [ĐỀ XUẤT].

## 4. Ô trang bị mới — [CHỐT]
- Thêm **ô thú cưỡi** và **ô nhẫn trữ vật**; **không dùng chung với ô chiến đấu** (4 ô ngoại vật ở 34 §5, ô pháp bảo hộ thân). Mỗi ô 1 món.
- Hai ô này là ô **ngoài trận** (ảnh hưởng đi đường và sức chứa túi); không tính vào bốn ô ngoại vật.

## 5. Ẩn thân — [CHỐT] + hình ảnh
- Mặc trang phục ẩn thân (che kín, mũ trùm toàn bộ, không lộ mặt hay tóc) → có **tag `an_than`**; chân dung hiện theo trang phục ẩn thân.
- **Giảm 20% chỉ số** khi ẩn thân. **Bị đánh bại thì mất ẩn thân**, hoặc **chủ động bỏ trang bị**.
- [ĐỀ XUẤT] 0,8 cho mọi chỉ số chiến đấu; ảnh ẩn thân là bán thân trọn vẹn (cả đầu trùm) dùng **thay** chân dung ghép lớp; NPC không nhận ra danh tính (hiện "người che mặt"), quan hệ / cừu hận vẫn theo người thật; mất tag thì món đồ **vẫn còn**.
- **Giữ 2 trang phục đầu** (`tools/anh/outfit_lib/an_than/`): `ao_choang_trum__nam.png`, `ao_choang_trum__nu.png` (áo choàng xám than, mũ trùm sâu). **Loại 4 trang phục sau**: hắc y bịt kín mặt (nam, nữ), nón lá rèm sa (nam, nữ), chuyển vào `an_than/loai/` (chưa xoá).
- Chưa cắt nền, chưa nạp DB.

## 6. Chức vụ đặc thù ở thế lực lớn — [CHỐT] + quyền hạn tuỳ chọn
- Thêm trường `chuc_vu_dac_thu` vào `chuc_vu_the_luc.json` cho **22 chức vụ** (C0 8 thế lực, C1 12 thế lực, và Thiền Sơn Tự C2), sinh bởi `tools/anh/t161_chuc_vu_dac_thu.py` (chạy lại được). Tổng **167 NPC cố ý tạo thêm** (cấp 3–4).
- Ví dụ: **Thập Nhị La Hán** (Thiền Sơn Tự), **Tứ Bổ Đầu** và Cửu Môn Đề Đốc (Triều Đình Đại Dực), Tứ Đại Thần Bộ (Huyền Ảnh Vệ), Thập Nhị Sát Tinh (Thiên Ngoại Lâu), Thập Nhị Thiên Nhĩ (Thiên Nhĩ Các), Cửu Đại Chưởng Quỹ (Cửu Châu Thương Minh), Thất Tinh Đảo Chủ, Thập Nhị Vạn Phu Trưởng, Bát Quái Chân Nhân…
- **Quyền hạn quản lý (`quyen_han`) tuỳ chọn** [ĐỀ XUẤT, mỗi chức vụ có hoặc không]: `chap_phap` (xử tội, ra / nhận treo thưởng), `dieu_dong` (điều động chiến đấu), `quan_ly_khu` (mỏ, lao động ở khu mình), `quan_ly_kinh_te` (bạc, cống hiến), `tin_tuc`, `giao_hoc`. Dùng vào danh sách lựa chọn quản lý của NPC thân phận (33 §2). 11/22 chức vụ có quyền hạn, phần còn lại thuần chiến đấu.
- Khi thủ lĩnh / chức vụ chết thì kế vị theo 37 §3 như chức vụ thường.

## 7. Còn việc
- Duyệt ảnh ẩn thân, rồi cắt nền và nạp DB riêng (không dùng chế độ XOÁ outfit cũ của `t123 load`).
- Bảng giá Trân Bảo Các (thú cưỡi, nhẫn, đồ ẩn thân).
- Hắc y nam: đã tạo 2 bộ bs11, bs12 (2026-11-20) và nạp DB. Giá tạm theo dải: du_lieu/gia_tam.json (t162), bot test chỉnh sau.
