# Nền mô phỏng tự hành (A1–A4, B1–B3) — chốt 2026-11-20

> Trả lời mục A1–A4, B1–B4 của `30-co-che-con-thieu.md`. Mọi con số là THAM KHẢO, đem test sau. Mục "Đề xuất" chưa được duyệt.

## 1. Nhịp (A1) — ĐÃ CHỐT
- **NPC tự do:** nhịp theo NGÀY, mỗi ngày 1 hành động.
- **NPC có thân phận:** mỗi ngày 2 hành động.
- **Người chơi (tự hành / mô phỏng):** theo cơ chế 24 giờ như game hiện tại.
- **Ghi vào test sau:** thử NPC cũng chạy theo giờ (full 24h) nếu sau này cần; kiến trúc nên để "số hành động mỗi ngày" và "đơn vị thời gian" là tham số, không đóng cứng.

## 2. Bộ chọn hành động (A2)
**Danh sách lựa chọn (ĐÃ CHỐT)** = lựa chọn cơ bản + lựa chọn cho phép bên trong khu vực + lựa chọn thế lực + lựa chọn quản lý. Sau đó dựa vào tag, tính cách, bảng xu hướng rồi chọn theo **điểm ưu tiên**.

**Vấn đề (người dùng nêu):** hướng ưu tiên của NPC gần như không đổi nên hành vi một màu.

**Đề xuất của người dùng:** khi một hành động liên quan tag được chọn, trọng số tag đó giảm; trọng số mọi tag luôn tăng dần → tag nào cũng sẽ có lúc được dùng.

**Đánh giá:** hướng đúng (giống mô hình "nhu cầu" của The Sims: mỗi nhu cầu tích áp lực, thoả mãn thì tụt). Cần thêm 4 chốt để không mất cá tính:
1. **Tách hai phần:** `điểm = nền_tính_cách × (1 + áp_lực_tag) × bối_cảnh + nhiễu nhỏ`. Nền (từ tính cách/tag/xu hướng) cố định; chỉ `áp_lực_tag` biến động. Nếu để mọi thứ trôi về bằng nhau, NPC mất tính cách.
2. **Tốc độ tăng áp lực tỉ lệ với nền** (tag hợp tính cách tăng nhanh hơn). Khi được chọn thì áp lực giảm một phần (ví dụ còn 40%), không về 0. Dài hạn tần suất mỗi hành vi ≈ tỉ lệ với nền, nhưng có chu kỳ đổi màu.
3. **Trần áp lực** để tag bị bỏ rơi lâu không vọt lên áp đảo mọi thứ.
4. **Bối cảnh vẫn thắng áp lực:** bị đồ, bị truy sát, HP thấp → hệ số bối cảnh át hết (không đi "luyện công vì đến lượt").
- Hành động chạm nhiều tag: giảm chia theo mức liên quan.
- NPC thân phận (2 hành động/ngày): hành động thứ hai nên tính lại sau khi áp lực đã giảm ở hành động thứ nhất.
- Người chơi tự hành dùng đúng bộ này (công bằng như NPC).
- Test: đo phân bố hành vi 100 NPC × 365 ngày; NPC cùng tính cách phải cùng "gu" nhưng khác lịch.

## 3. Vòng đời NPC (A3)
**Đã chốt:**
- NPC có **tuổi** và **thọ nguyên theo cảnh giới**.
- Khi tạo thế giới tạo quan hệ **cha con / mẹ con** cho một phần NPC có tuổi hợp lý, **con cách phụ huynh ≥ 20 tuổi**.
- Chưa làm cơ chế sinh con. Một NPC chết → **một NPC ngẫu nhiên sinh ra** thay.
- NPC thân phận chết, thế lực chưa diệt → **NPC tự do gần chức vụ đó được nâng lên** thành NPC có thân phận.

**Trả lời "gán thân phận vào là được đúng không?":** đúng về dữ liệu (thêm thân phận/chức vụ vào NPC có sẵn là xong), nhưng nên kèm:
- Chọn ứng viên: cùng thế lực/khu, cấp kề dưới, ưu tiên cảnh giới + tính cách hợp (không nhất thiết "gần" về địa lý).
- Thăng lên để trống chỗ cấp dưới → chuỗi trống kéo xuống; **chỗ trống cuối chuỗi** là nơi NPC mới sinh ra bù (giữ tổng số cân bằng).
- Chia lại số hành động (1 → 2/ngày), gắn lại tag thân phận, tính lại quan hệ cấp trên/dưới, và thần công: kế vị học nhanh (27 §2b).
- Nếu không có ứng viên thích hợp: để trống tạm rồi mới sinh người, hoặc thế lực suy yếu.

**Đã chốt (2026-11-20):** NPC mới sinh ra **cùng quốc gia** với người chết, **tuổi 18** (tuổi nhỏ nhất trong game). Khu cụ thể trong nước chưa chốt (mặc định: khu cùng loại/tầng với người chết).

**Đã chốt: LOẠI TRẺ EM KHỎI GAME** (lý do: rủi ro chính sách nội dung). Hệ quả:

> **Sửa 2026-12-17 (người dùng):** con nhỏ được tồn tại CHỈ dạng bản ghi trong hộ (không phải NPC, không chân dung, không hành động nào nhắm tới); đủ 18 mới thành nhân vật. Xem 132.
- Không có NPC dưới 18 tuổi; quan hệ cha/mẹ–con chỉ giữa hai người trưởng thành (cách ≥20 tuổi vẫn giữ).
- Không còn cơ chế lớn lên từ nhỏ; "sinh NPC" = xuất hiện ở tuổi 18.
- Cần dọn tài sản chân dung (xem TODO 2026-11-20): nhóm trẻ em (bé gái/bé trai: 6 mặt `base_pick_v2/`, dạng người `tre_em`, `head_scale` 0.92) bỏ khỏi DB/game; nhóm "thiếu nữ/thiếu niên" (4+4 mặt, trang phục `h01-h10`, nhãn `thieu_nu`) đổi tên thành "thanh niên 18+" và duyệt lại bằng mắt để không trông như trẻ vị thành niên; không ghép kiểu trang phục ít vải (`g01-g10`) với mặt/dáng trông trẻ.

## 4. Thang thời gian (A4)
Nhịp ván tuỳ **tốc độ tăng cảnh giới** và **độ khó**; làm khi test, chưa quyết số.

## 5. Trận / đồ (B1, B2) — bổ sung
- Giữ khung ở `24` §3 và `25` §11.
- **Thứ tự vào trận:** chọn **ngẫu nhiên theo seed game** thứ tự nhân vật hai bên; người chơi cũng vào theo thứ tự đó. **Tối đa 4 vị trí mỗi bên** (tham số, đổi sau).

## 6. Chọn kĩ năng trong trận (B3) — ĐÃ CHỐT
- **Người chơi:** chọn ở ngoài thế giới, trước trận đổi kĩ năng được; trong trận đổi lại khi bấm tạm dừng.
- **Tự động có hai kiểu:**
  - **Bình thường:** dùng toàn bộ kĩ năng tốt nhất.
  - **Thu liễm:** ước lượng sức mạnh kẻ địch rồi dùng kĩ năng tương xứng; nếu không phải sinh tử và không có thù hận lớn thì không dùng toàn lực.
- **Đánh giá sai lực chiến** mà còn kĩ năng tốt hơn: NPC xét quan hệ với kẻ địch rồi chọn đổi kĩ năng.
- **Hiểu biết về kĩ năng địch:** NPC chỉ biết kĩ năng của địch sau khi địch tung ra **≥ 3 lần**; kĩ năng bị động thì phải **đánh địch ≥ 3 lần**. Số 3 là tham số.
- Ý nghĩa "địch thấy khi pause" (còn mở ở `30` B3) nay có thể hiểu theo hướng này: địch chỉ thấy kĩ năng ĐÃ tung.

## 6b. Thứ tự ra đòn — ĐÃ CHỐT (2026-11-20)
- **Người phát động tấn công luôn đánh một đòn thường trước**, rồi mới tính cooldown đánh thường.
- Mọi công pháp hoặc cơ chế **mang tính tấn công** (kĩ năng chủ động, pháp bảo tấn công; phù công kích đã bỏ 2026-11-20) **chỉ kích hoạt được sau cooldown đánh thường lần đầu**. Cơ chế phòng thủ / hồi (đan, phù hộ thể, pháp bảo hộ thân) không bị ràng buộc này.
- Hệ quả: bên chủ động có lợi thế một đòn mở màn; người ngoài giao chiến thường được bên bị tấn công né / đáp trả theo cooldown của mình (chi tiết khi có engine).

## 7. Trang bị (B4)
Hệ thống vật phẩm chưa xác định, nhưng chắc chắn sẽ có. Không độ bền (đã chốt trước).
