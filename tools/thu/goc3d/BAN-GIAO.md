# Bàn giao: nhân vật 3D cho trận (2026-12-25)

Đọc file này rồi `KINH-NGHIEM.md` trước khi làm. `NHAT-KY.md` là lịch sử dài, chỉ `grep`. `DOC.md` là cách dựng thân, xương, màu. Áo: `trang_phuc/THIET-KE.md`.

## Đang ở đâu
- Có một nam, một nữ (Tripo nguyên màu, xương Blender) và **64 động tác** trên trang xem: đòn kiếm, đỡ né, trúng đòn, ngã, dậy, đi, chạy, 20 đòn quyền cước; thêm các chuỗi nối đòn.
- Người dùng đã xem một lượt (42 ghi chú) và một đợt góp ý nữa, đã sửa cả hai. Nhận xét sau đợt 2: **«Đã khá hơn nhiều»**. Từng đòn sửa đợt 2 chưa được đánh Đạt lại.
- Mới là bản xem. **Chưa đưa vào game.**

## Xem và nhận ghi chú
- Trên máy: preview `tran3d`, `http://localhost:8813/xem_dong_tac.html`.
- Từ xa (riêng tư): https://claude.ai/artifact/1KtvLAAPVcP8iBmAsSA6xT, slug `02a36266-d1b0-439f-a5cc-5e847b3d8fbc`. Cập nhật bằng `publish_files`: `index.html` = `xem_dong_tac.html`, các file khác giữ nguyên đường dẫn; lấy `base_version` bằng `get_artifact` ngay trước đó.
- Ghi chú của người dùng: `db_list`, collection `nhan_xet` (id = id đòn; `d`: dat / sua, `g`: lời, `t`: giờ). **Đọc kho này đầu mỗi lượt**, người dùng hay ghi thêm mà không nhắn.
- Sửa đòn xong: thêm một dòng `[giờ ms, 'id id …']` vào danh sách `DA_SUA` trong trang để hiện «Đã sửa, xem lại».
- Không đổi id đòn và khoá `thth_nhan_xet_dong_tac_1`: ghi chú gắn vào đó.

## File (`thu_tran_3d/`)
| File | Việc |
|---|---|
| `goc_nv.js` | nạp nhân vật, `nv.giai(khung)` đặt xương |
| `goc_vai.js`, `goc_tay.js` | khớp vai + chia độ xoắn; ngón tay cầm chuôi, nắm đấm, thả lỏng |
| `goc_2d.js` | đòn kiếm (`HAI` từ 2D, chỉnh ở `LUC`, tay ở `tay3`), nối đòn (`CUA`, `NOI`), `dienDon` |
| `goc_di.js`, `goc_nga.js`, `goc_quyen.js` | đi chạy lùi; trúng đòn, ngã, dậy; đấm đá |
| `goc_tranh.js` | miếng né để kiếm không xiên người |
| `tp_vai.js`, `goc_xuong.js`, `goc_kiem.js`, `goc_vet.js` | áo, hiện xương, kiếm, vệt kiếm |
| `do_dong_tac.html` | **soi, đo, quay** (bảng khung, cận tay, xoắn, giật chân, trượt) |
| `do_xien.html`, `do_noi.js` | đo kiếm xiên người; đo nối đòn, tốc độ tay |
| `goc.html`, `goc_don.js`, `goc_dong.js` | bản thử cũ, giữ để so |

## Còn sót (đã biết)
- Chạy: chân phải trượt tới 56 mm trong một khung lúc chạm đất (nam).
- Tiến / lùi thủ thế: gối nam còn nhấp 1–2 khung. Người dùng nói trong game chỉ cần thế thủ gốc cộng di chuyển chân.
- Kiếm chạm người một khung: `noi_5` nam 49 mm, `noi_9` nam 28, `noi_4` nữ 22, `di_kiem` nữ 8.
- Áo: người dùng chê to so với người, đã may lại nhưng chưa duyệt; chưa đo lưỡi kiếm với vạt áo. Còn 5 kiểu áo chưa may.
- Khớp ngón trỏ nữ hơi mẻ khi nhìn gần.

## Việc tiếp
1. Chờ góp ý từng đòn của đợt 2, sửa theo kho ghi chú.
2. Áo: người dùng chưa chọn hướng; hỏi khi tới lượt.
3. Quyền cước còn thiếu so với 2D: chỏ, gối, chưởng, nhảy đấm bổ, đấm đất, lướt đấm. Rồi vũ khí khác.
4. Đưa vào trận 3D và đo trên điện thoại thật: **chỉ khi người dùng bảo.**

## Người dùng đã chốt
- 3D chỉ dùng trong chiến đấu, không cần theo nét 2D. Nhân vật trong trận bé, không cần quá chi tiết.
- Dùng bản Tripo nguyên màu, không tự nặn hay tô lại.
- Làm nhiều động tác rồi nhận xét dồn trên trang xem.
- Tripo còn 100 điểm: hỏi trước khi tiêu, không mua gói hay điểm. Tải file mới cũng hỏi.
- Không sửa màn 2D (`demo/xem/`), phiên khác đang làm.
- Mỗi việc xong: gửi video kèm GIF, cập nhật trang, tài liệu, `TODO.md`, commit và push, rồi dừng chờ góp ý. Chỉ commit file mình đổi.

## Giấy phép phải kiểm trước khi phát hành
Tripo gói miễn phí (thân); Universal Animation Library 2 (CC0); Ohio State mocap (CC BY 3.0, phải ghi tên). Nguồn: `thu_tran_3d/dong_that/NGUON.md`.
