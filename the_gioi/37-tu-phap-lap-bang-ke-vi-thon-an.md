# Tư pháp, lập băng, kế vị và thách đấu, thôn ẩn (E1, F1, F2, D6) — 2026-11-20

> Trả lời mục E1, F1, F2, D6 của `30-co-che-con-thieu.md`; kèm sửa nhỏ ở `36` §3 (đại thương). **[CHỐT]** = lời người dùng; **[Ý HIỂU]** = tôi diễn giải; **[ĐỀ XUẤT]** = chưa duyệt. Số là THAM KHẢO. Nguyên tắc: ít cơ chế.

## 0. Sửa ở thương tích (36 §3.1) — [CHỐT]
**Đại thương quá 30 ngày thì chết luôn.** **[CHỐT 2026-11-20]** "quá 30 ngày" = thời gian hiệu ứng còn lại vượt 30 ngày (công thức `max(7, hiện tại + 3,5)` không có trần, nên dính trận liên tiếp mà không chữa sẽ vượt). Áp dụng cho cả người chơi và NPC (người chơi chết thuộc kết cục F4, chưa chốt). Chữa ở y quán trước khi vượt ngưỡng thì khỏi.

## 1. Tư pháp, truy nã, treo thưởng (E1)

### 1.1 Chốt
- **Cừu hận với chính quyền của khu vực đủ cao → khu vực ra nhiệm vụ treo thưởng** truy bắt người đó.
- **Đánh bại mục tiêu → cơ chế bắt.** Người bị bắt giữ ở trạng thái **trọng thương** (khi nhân vật bị đánh bại rồi được tha thì là trọng thương).
- **Quá 2 ngày bị bắt giữ mà chưa giao thì mục tiêu thoát**, vẫn trọng thương.
- **Giao nộp:** trong lúc đang bắt giữ, tới **điểm nhận nhiệm vụ** có thể **trả nhiệm vụ (giao người)** để nhận thưởng.
- **Không có xử án, không có giảm án.**

### 1.2 Câu "người chơi trong tù thì có thao tác của tù nhân không, hiện có role tù nhân không?"
Kiểm tra dữ liệu và engine hiện có:
- **Không có role / tag "tù nhân"** trong `the_gioi/` (chức vụ, tags, vai trò). Có sự kiện SK-07 "tù binh trốn thoát" (cần nút có nhà ngục) nhưng chưa có trạng thái tù.
- **Engine MVP** có cờ `n.jail` (ngày ra) cho **NPC** bị nha môn bắt giam (2 / 5 / 8 ngày tuỳ tội), NPC giam thì ở "nha môn". **Người chơi chưa có trạng thái bị giam**, chưa có thao tác tù nhân.

### 1.3 Đề xuất cho "bị giam / bị bắt" của người chơi — [ĐỀ XUẤT, tối thiểu]
- Dùng lại khoá thao tác của "đang chữa thương" (36 §3.1): **không thao tác, thời gian trôi**, không thêm "thao tác tù nhân".
- Hai kết cục sau một lần bắt: **được giao nộp** (mất tự do một khoảng cố định, đề xuất 2 ngày, rồi ra) hoặc **tự thoát sau 2 ngày** (không bị giao). Cả hai ra ở trạng thái **trọng thương**.
- Sau khi bị giao nộp: **cừu hận với chính quyền khu vực hạ về mức thấp** (đã trả giá), nhiệm vụ treo thưởng đóng.
- Không thêm role tù nhân; "bị bắt" chỉ là một trạng thái có đồng hồ trên nhân vật (gắn với tag "bị bắt" như tag bị thương).
- **[CHỐT 2026-11-20]** Sau khi giao nộp, mục tiêu **bị giam 2 ngày**. **Người thực hiện nhiệm vụ nhận thêm một chút hảo cảm khu vực** (ngoài tiền thưởng).

## 2. Lập băng của người chơi (F1)

### 2.1 Chốt
- Người chơi **cần tìm ít nhất 1 người, rủ lập băng, và được đồng ý**.
- **NPC khác có thể gia nhập**, quyết định dựa vào: **vị trí NPC**, **tính cách của NPC với người có chức vụ cao nhất**, **danh tiếng của 10 người có danh tiếng cao nhất**, **cảnh giới của 10 người cao nhất**.
- Từ đó ra **trần lượng NPC** và **lượng lao động**; tuỳ **loại thế lực**, sinh ra **các NPC thân phận theo chức vụ** của thế lực đó.

### 2.2 Cách ghép các yếu tố — [ĐỀ XUẤT]
- **Sức hút** `S = a × cảnh_giới_top10 + b × danh_tiếng_top10` (mỗi cái chuẩn hoá 0–1, trung bình 10 người; a, b tham số, đề xuất a = b = 0,5).
- **Trần NPC** và **trần lao động** = `nền_theo_loại_thế_lực × S`, kẹp theo cấp thế lực (`36` §5.2 và `ho_so_the_luc.json`); vượt ngưỡng thì lên cấp (băng nhỏ → thế lực nhỏ).
- **Xác suất một NPC gia nhập** = `gần_vị_trí × hợp_tính_cách_với_thủ_lĩnh (bảng traitRel / 29) × S`, kèm điều kiện NPC không bị cừu hận mạnh với băng.
- **Thân phận sinh theo loại thế lực:** dùng khung chức vụ có sẵn (`chuc_vu_the_luc.json`): băng sinh dần các chức vụ cấp thấp trước, cấp cao khi đạt ngưỡng.

## 3. Kế vị và thách đấu (F2)

### 3.1 Kế vị khi chức vụ trống — [CHỐT]
Khi chức vụ **chết** hoặc **bị phế truất**: thứ tự ưu tiên
1. **Người có chức vụ gần nhất** (cấp kề, cùng nhánh).
2. Nếu không có: **NPC tự do có điểm cao nhất**, `điểm = cống hiến × cảnh giới`.
(Khớp với `33` §3: NPC tự do được nâng lên bằng cách gán thân phận.)

### 3.2 Thách đấu — [CHỐT]
- **Chỉ ở tổ chức thiên về chiến đấu.**
- **Cooldown: mỗi 7 ngày thách một vị trí.**
- **Thách đấu thắng:** phế truất người đó, **gây cừu hận với người đó và cấp dưới của họ**.
- **Sau khi thắng, người chơi có thể bổ nhiệm bất kì ai chưa có chức vụ và cùng thế lực** vào vị trí. Nếu không bổ nhiệm, **NPC tự vào** (theo 3.1).
- **Người chơi có thể chặn** không cho NPC vào dưới quyền mình.
- Áp dụng cho người chơi; **NPC cũng thách đấu theo cùng quy tắc [CHỐT 2026-11-20]** (thành một lựa chọn trong bộ chọn hành động 33 §2, chịu cùng cooldown 7 ngày).

## 4. Thôn ẩn (D6) — [CHỐT]
- **Bỏ thôn ẩn** như một lớp dân cư sinh sẵn (70 thôn không tên của Đại Dực ở `13`, `14`).
- **Loại này không tự sinh, chỉ sinh khi gặp sự kiện** (ví dụ tị nạn lập làng, cơ duyên, truy đuổi).
- Hệ quả cần sửa sau: tài liệu `12` (B10), `13`, `14`, `14a`, `18` còn nhắc "thôn ẩn" như phần dân số còn lại; dân số khu thành số liệu, không còn thôn gắn vào trấn mẹ. Cơ chế sinh khi có sự kiện (D6 gốc) chỉ làm khi viết sự kiện.

## 5. Câu hỏi còn mở (ngắn)
Đã chốt cả 1, 2, 4 (xem 0, 1.3, 3.2). Còn mở:
3. Công thức sức hút lập băng (2.2): **[CHỐT 2026-11-20] đã duyệt** (a = b = 0,5, test số sau).

## 6. Việc kĩ thuật sau khi duyệt
- Thêm tag "bị bắt", trạng thái bị bắt (đồng hồ 2 ngày) và nhiệm vụ treo thưởng vào khung nhiệm vụ (`30` E3).
- Bảng chức vụ theo loại thế lực cho bước "sinh NPC thân phận khi lập băng".
- Rà các tài liệu nhắc thôn ẩn (mục 4).

## 7. F3, F4 — [CHỐT 2026-11-20]
- **F3 (hệ thống Thiên Đạo ngoài mô phỏng):** hiện chỉ có mô phỏng. Mức nói chuyện, lộ thông tin, nâng cấp, mất/còn sẽ nghiên cứu khi xây dựng tuyến nhiệm vụ và cơ duyên.
- **F4 (kết cục):** **không có đại kết cục.** Chỉ có trạng thái "mạnh nhất". Người chơi thâu tóm thế lực hay làm gì tiếp là tuỳ người chơi, **không phái sinh thêm cơ chế**. Chết, quay lại, đổi chế độ giữa chừng: không làm thêm (chưa có chốt nào khác; người chơi chết theo luật trận như MVP).
