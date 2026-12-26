# 191 — Menu người chơi dựng mới (đề xuất, chờ duyệt)

Mẫu bấm được: `demo/xem/menu_nguoi_choi.html` (`http://localhost:8810/xem/menu_nguoi_choi.html`). Số trong mẫu là giả, chưa nối vào ván chơi.
Nguồn dữ liệu: bản kiểm kê `190-kiem-ke-menu.md` §1 và §4 (tên biến, hàm, file từng dòng), soát lại trên ván chạy thật 2026-12-26.

## 1. Ranh giới: cái gì thuộc menu người chơi

Menu trả lời: **tôi là ai, mạnh tới đâu, đang có gì, quen ai, làm chủ gì.**

| Không nằm trong menu | Để ở đâu | Vì sao |
|---|---|---|
| Khí huyết, tinh lực, bạc, tháng | thanh trên màn chơi (menu chỉ nhắc lại một dòng) | xem liên tục |
| Chợ, đấu giá, tiền trang, thuê phòng, luyện đan, săn, bảng nhiệm vụ, mua bí tịch, mua thú cưỡi | hộp của địa điểm | chỉ làm được tại chỗ |
| Mô phỏng, Thiên Cơ, nhật ký, tin tức, sổ tay, sổ thú | màn «Sổ thiên cơ» (nút đáy cột trái) | là «hệ thống» và chuyện thiên hạ, không phải thông tin bản thân |
| Lưu, tải, ván mới, tuỳ chọn | phím Esc / nút góc | việc của phần mềm |
| «Đột phá thử», chọn thành viên thế lực tức thì, tag mã thô, sửa vị trí vật | chế độ `?dev=1` | công cụ thử, đang lẫn trong Hồ sơ |

## 2. Sáu thẻ

| Thẻ | Hiện ngay | Mở thành bảng đè (pop-up) |
|---|---|---|
| **Nhân vật** | hình; khí huyết, nội lực; cảnh giới + % tu hành; thân phận, thế lực, mị lực, đạo tâm, ngộ tính, khí vận, danh vọng, sát khí; thể hiện (thu liễm…uy áp); trạng thái (thương, đói, bệnh, buff, thai); cải mệnh | **Thuộc tính** (sáu chỉ số gốc + binh khí chủ tu; chỉ số trận kèm nguồn cộng; tư chất hành, binh khí, nghề; Linh Giác) · **Tiểu sử** (dấu ấn, lọc theo loại) |
| **Tu hành** | các thanh của nấc; tĩnh toạ, tu dài ngày, vượt ngưỡng, phá quan; phần đang hấp thụ; đã mở gì, đại cảnh giới sau mở gì | **Vượt ngưỡng / Tự vận / trò vận công** · **Phá quan + chọn cải mệnh** · **Đường 19 nấc** (bảng mở khoá, lịch sử cải mệnh, bảng trần) |
| **Công pháp** | ô đang vận theo loại, thức hải, kình; danh sách đã học (lọc loại); chi tiết môn đang chọn (nút **Tham ngộ** cho đúng môn đó), đang lĩnh hội, bình cảnh công pháp | **Chuẩn bị trận** (thứ tự chiêu, giữ Thế, ngưỡng dùng thuốc, hướng binh khí) · **Đổi bản / món ngộ** |
| **Hành trang** | vũ khí, thú cưỡi, nhẫn, pháp bảo, hộ thân, ngoại vật; lưới túi (lọc loại); chi tiết món đang chọn | **Công thức đã biết** · **Tự luyện** (khi đứng nơi có lò) |
| **Nhân mạch** | người quen (tầng quan hệ, nơi gặp lần cuối); lọc người nhà, thầy và kết nghĩa, ân oán, thế lực; lời hẹn, việc nhờ; người đời nói gì | bấm người → **menu người** (đã có) · **Gia phả** · **Danh tiếng** |
| **Gia nghiệp** | nhà, kho, mức ăn; công trình; người làm, quỹ chung; nghề đang làm; gửi, nợ, cho vay, góp vốn; thu chi tháng | **Dựng / nâng công trình** · **Thuê người** · **Vườn** (theo ô) |

**Chốt của người dùng 2026-12-26:**
- Không liệt kê «cách tu ở nơi này»: người chơi tự đi tìm (nơi đã biết thì tra ở Sổ tay).
- Vật tu hành trong người và đồ đang trang bị chỉ ở **Hành trang**, không nhắc lại ở Nhân vật, Tu hành.
- **Bỏ «chú tâm»**: tham ngộ công pháp thì người chơi tự bấm chọn môn.
- **Đồ ẩn thân là trang bị**, mặc / tháo ở Hành trang như món khác, không có nút riêng. Mã hiện vẫn là nút bật/tắt (`#b_at`, tag `an_than`, `demo.js`): chưa sửa; còn thiếu món đồ thật và chuyện thua trận thì mất hay chỉ tuột. **Nơi kiếm (chốt 2026-12-26):** chỉ được phát khi gia nhập thế lực ám sát (vd Thiên Ngoại Lâu).

## 3. Luật lồng

1. **Thẻ**: thứ xem thường xuyên và có việc bấm riêng.
2. **Bảng đè**: (a) xem sâu một thứ, ít khi cần (Thuộc tính, Tiểu sử, Gia phả); (b) một quyết định phải dừng lại (Phá quan, Vượt ngưỡng); (c) cài đặt trước một việc (Chuẩn bị trận).
3. Chỉ một tầng bảng đè; không mở bảng từ trong bảng. Đóng bằng ✕, Esc, hoặc bấm ra ngoài.
4. Chi tiết môn, món: **cột bên phải** ngay trong thẻ, không bật bảng (đỡ một lần bấm, so sánh nhanh).
5. Mỗi dữ liệu chỉ có một chỗ ở (nay khí vận, đạo tu, thức hải hiện hai, ba chỗ).
6. Ô chưa mở: để mờ kèm tên nơi sẽ mở. Người mới vào chưa có nhà thì «Gia nghiệp» chỉ còn tiền và nghề.

## 4. Khác với phác ngày 2026-12-24 (`190-dac-ta-giao-dien.md` §4.0b)

| Phác cũ | Đề xuất này | Lý do |
|---|---|---|
| Thẻ «Nhiệm vụ», «Nhật ký» trong menu | dời sang màn Sổ thiên cơ | menu chỉ nói về bản thân |
| Ô «Mô phỏng» ở đáy cột trái | ô «Sổ thiên cơ» ở đó, Mô phỏng nằm trong | một lối vào cho «hệ thống» |
| Hàng hành động ở đáy | nút nằm cạnh thứ nó tác động | người chơi không phải dò nút nào cho mục nào |

## 5. Chỗ phải để ý khi làm thật

- Nhân mạch không được hiện vị trí NPC theo thời gian thực (nay Hồ sơ → Quan hệ đang hiện): ghi «gặp lần cuối».
- Mục «Hấp thụ / lĩnh hội» trong Đạo tu nghi không bao giờ hiện (`190-kiem-ke-menu.md`, «Điều đáng chú ý» 2): kiểm khi nối thẻ Tu hành.
- Cần thêm (chưa có trong mã): nơi gặp lần cuối, thu chi tháng trước (nếu chưa ghi thì bỏ ô này), lý do khoá cho từng nút.
- Điện thoại ngang 812×375: khung vẫn vừa, cột phải phải cuộn (PC là chính).

- Bỏ «chú tâm» là đổi cơ chế, không chỉ đổi giao diện: `S.kn_tu` đang được tĩnh toạ, luyện tập, nghe giảng (`hanh_dong.js`), mô phỏng (`sinh_hoat.js`), bình cảnh công pháp, chỉ điểm (`tim_den.js`), `hai_le.js`, `chi_so.js` dùng để biết luyện môn nào. **Đã chốt 2026-12-26** (chưa sửa mã): tham ngộ thì tự chọn công pháp; tu luyện: tâm pháp chính tăng nhẹ, phụ tăng một tẹo; chiến đấu: chính tăng rất nhẹ, phụ một tẹo; chiêu, võ kĩ tăng theo số lần dùng. Danh sách dữ liệu cho người thiết kế: `192-du-lieu-menu-nguoi-choi.md`.

## 6. Thứ tự làm (nếu duyệt)

Mỗi bước một thẻ, nối dữ liệu thật, giữ `?gd=cu`: Nhân vật + Thuộc tính → Hành trang → Công pháp → Tu hành → Nhân mạch → Gia nghiệp → gỡ ngăn Hồ sơ, Túi cũ.
