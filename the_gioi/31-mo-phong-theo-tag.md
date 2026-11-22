# Mô phỏng: hiện nay và hướng mới theo tag (2026-11-19)

> **Hướng người dùng đề xuất, chưa có số.** Trả lời câu hỏi "hiện tại mô phỏng đang dùng kiểu gì" và ghi cơ chế mới: **chọn tag từ kho tag mô phỏng, để bot tự hành và ghi lại**; kho tag **mở rộng theo thế lực của người chơi**.

## 1. Hiện nay (game MVP, `game/engine.js`)
- **Chụp nguyên thế giới** (nhân bản trạng thái), rồi **chạy một "kế hoạch" trong N ngày** trên bản nhân bản, có **nhiễu** theo khí vận. Người chơi không bị ảnh hưởng thật; chỉ nhận **báo cáo**.
- **Kế hoạch (`PLANS`)** là các **bot theo danh sách ưu tiên** (mỗi giờ chọn việc đầu tiên khả thi): `tu_luyen`, `vo_quan`, `tham_do`, `dep_trai`, `quy_phuc`, `vach_tran`, `phu_ho`, `roi_thanh`, `hoc_cong_phap`, `thong_minh`. Có thêm **trọng tâm (`focus`)** chọn một việc cụ thể.
- **Độ sâu N** bị giới hạn bởi cảnh giới; **giá** tăng theo cảnh giới (bạc), và tốn **đạo tâm**, **tâm lực**; **khí vận** hao theo đường parabol; chạy quá sức thì **thiên đạo chú ý** (bị phục kích). Thế giới con có **số ngẫu nhiên riêng**, nên mô phỏng chỉ **khớp những ngày đầu** rồi lệch dần.
- **Kết quả:** nhật ký gộp, **tin che mờ** (đúng / nhiễu / sai), thưởng tu vi (không thưởng bạc); tin bán được cho người mua tin. Cùng bộ bot này dùng để **test tự động** (100 ván).
- **Cái cũ cứng ở đâu:** kế hoạch là **vài bộ có sẵn**; muốn việc khác phải viết thêm bộ mới trong code.

## 2. Cơ chế mới (người dùng đề xuất)
- Thay "chọn một kế hoạch cứng" bằng **chọn các tag từ kho tag mô phỏng**. Bot tự hành theo tag (ưu tiên và ràng buộc), **ghi lại nhật ký**.
- **Kho tag mô phỏng riêng** (đề xuất, mở rộng được): *rò la kẻ thù, đi tìm bảo vật, nghe ngóng, kết giao, thăm dò thị trường, tu luyện, luyện võ, thực chiến, tìm thầy, hái thuốc / săn thú, làm thuê, buôn bán, tuần tra, điều tra vụ án, huấn luyện, giữ khu, trốn tránh, kiếm ăn…*
- **Theo thế lực bản thân:** người chơi thuộc thế lực nào, vai trò nào thì **thêm tag mô phỏng tương ứng** (từ 13 vai trò và 39 nhiệm vụ ở `20`): bổ khoái có *tuần tra, điều tra vụ án*; thương hội có *thăm dò thị trường, đi tiêu*; y quán có *hái thuốc, chữa bệnh*; cấp cao có *điều binh, họp bàn*…
- **Tương thích:** mỗi **kế hoạch cũ** thành **một bộ tag có sẵn (preset)**, ví dụ `tham_do` = {rò la kẻ thù, nghe ngóng}; `tu_luyen` = {tu luyện}.

## 3. Một bộ điều khiển cho cả hai (hợp với "NPC tự hành")
- **Bot điều khiển theo tag** dùng cho **hai việc**: (a) **NPC tự hành** ngoài đời (tag, tính cách, mục tiêu quyết định hành động), (b) **mô phỏng của người chơi** (bot điều khiển nhân vật trong thế giới nhân bản theo tag người chơi chọn). Một cơ chế, nên tính cách và tag của người chơi cũng làm bot "có cá tính".
- Việc này **gộp hai mục** trong `30`: A2 (bộ chọn hành động) có **khung**; còn lại A1 (nhịp, mức chi tiết, tua nhanh).

## 4. Câu hỏi cơ chế còn mở
1. Mỗi lần mô phỏng **chọn tối đa mấy tag**; có **thứ tự ưu tiên / trọng số** không.
2. **Tag đối nghịch** (mạo hiểm và an toàn) xử lý ra sao khi chọn cùng lúc.
3. Độ **tin cậy** của kết quả vẫn **che mờ** như cũ (đúng / nhiễu / sai) hay đổi theo số tag và độ quen vùng.
4. Chi phí vẫn **bạc, đạo tâm, tâm lực** hay theo tag.
5. NPC có **dùng mô phỏng** không (hay bot của NPC chạy thật theo tag, không cần mô phỏng).
