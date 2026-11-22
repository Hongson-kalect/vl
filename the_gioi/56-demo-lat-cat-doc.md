# Demo lát cắt dọc: Đại Dực — 2026-11-20

Bản chạy được đầu tiên gom bản đồ, sự kiện, mô phỏng, trận và quy tắc doc 55 vào một chỗ.

## Chạy
- Cấu hình launch `demo` (`.claude/launch.json`), hoặc: `python -m http.server 8810 --directory demo` rồi mở `http://localhost:8810/`.
- Xuất lại dữ liệu: `cd tools/anh && python t182_xuat_demo.py` → `demo/data.js` (~480 KB, bake seed 1).
- Mã: `demo/index.html`, `demo/demo.js` (HTML + JS thuần, không build, không lưu localStorage).

## Có gì
- **Bản đồ:** 12 nút Đại Dực (SVG), 19 cạnh, đi lại tốn ngày = làm tròn km/80, thông tin nút (thủ lĩnh, môi trường, thế lực, tương tác).
- **Nhân vật:** nấc 9, khí huyết, nội công, thể lực, tâm lực, bạc, túi đồ, dấu ấn, danh tiếng anh hùng/tội đồ theo thế lực (từ cực tính 117 dấu ấn), quan hệ, nhật ký, tin tức.
- **Sự kiện:** 242 sự kiện nạp (121 thế lực Đại Dực đã bake, 95 lặp lại, 26 chuỗi chung), gồm chuỗi viết tay `VT-C0-02-05` Thuế lương nặng. Điều kiện nấc, nút, thành viên thế lực, nhóm loại trừ.
- **Mô phỏng:** 7 / 30 ngày, 24 NPC với 6 hành động; **không kích hoạt sự kiện mới**; "Tua nhanh" dừng ở mọi lựa chọn, máu thấp, thua trận. Không tự chọn thay người chơi.
- **Quy tắc doc 55:** khoá nhóm loại trừ khi bắt đầu; bỏ giữa chừng hoàn lại hảo cảm/tag/quan hệ, giữ dấu ấn; tag ẩn `ky_uc:<mã>`.
- **Trận:** tính nhanh tự động theo độ khó; nộp vật, mua đủ số lượng.
- **Nút thử (demo):** "Đột phá thử (+1 nấc)", chọn thành viên thế lực, thanh tần suất cơ duyên (x6).

## Kiểm thử
- Fuzz 242 sự kiện × 3 lần (726 lượt): không lỗi, mọi sự kiện đi đến hết; `tua nhanh` dừng đúng ở lựa chọn; `bo()` đánh dấu 'bo'.
- Duyệt tay chuỗi `VT-C0-02-05` từ A1 đến END: có dấu ấn và tag `ky_uc:`.
- Trình duyệt: không lỗi console.

## Bổ sung 2026-11-21: NPC, tag, phản ứng
- **Hàm `taoNpc(seed)`** (`demo/demo.js`) chạy lúc khởi tạo ván: mỗi nút 4 NPC (3 thuộc thế lực của nút, 1 người buôn), tên **không trùng** (24 họ × 18 tên đệm × 24 tên chính, kiểm tra trùng, có dự phòng), tính cách và quan hệ sinh theo seed (cùng seed ra cùng kết quả; đã thử 48/48 tên khác nhau).
- **Tag tính cách:** chính trực, tham lam, nhát gan, trọng nghĩa, đa nghi, hiếu chiến, nhân từ, tò mò (mỗi NPC 2 tag). Tag trạng thái: bị thương (vài ngày). Người buôn "không dính nhân quả": chỉ giao dịch.
- **NPC với NPC:** quan hệ bạn, thù, thầy trò, đồng liêu, xa lạ; mỗi ngày trò chuyện, cãi nhau, ẩu đả (hiếu chiến dễ đánh nhau), chăm sóc nhau, làm quen hoặc xích mích; tin hiện ở tab Tin tức.
- **Tin lan (doc 55 §4):** việc người chơi làm (dấu ấn có cực tính, hoàn tất, bỏ dở) được người cùng nút biết ngay, rồi lan dần qua cùng thế lực (6%/ngày) và người quen cùng nút (8%/ngày). Ẩn thân thì không ai biết là bạn.
- **Phản ứng:** thái độ = hảo cảm riêng + quan hệ thế lực + thành viên + điểm danh tiếng theo tính cách (chính trực ghét tội gấp đôi, tham lam bỏ qua nhiều hơn). Lời chào nhắc đúng việc đã biết; lính tuần tra nhận ra tội đồ sẽ chặn đường. Hành động: chào, trò chuyện, biếu quà, nhờ giúp, xin lỗi, ra tay (bạn bè nạn nhân ghi hận).
- **Ẩn thân:** nút bật tắt, -20% chỉ số, thua trận mất ẩn thân.
- Chưa thử tự động: chặn đường, nhờ giúp, xin lỗi.

## Về số nút bản đồ
Nút là **điểm lớn trên bản đồ người chơi đến được** (thành trì, sơn môn, căn cứ, lãnh địa), mỗi nút chứa nhiều thế lực và NPC. Bản nháp hiện có **48 nút** toàn thế giới (Đại Dực 12, Vân Thủy 8, Tuyết Sơn 7, Sa Đà 6, Thiết Lân 5, Vạn Diệp 5, Đông Doanh 4, vùng đệm 1), 99 thế lực đã gắn nút; nút 06, 17, 23, 28, 30, 39 chưa có thế lực nhà. Tài liệu chưa ghi mục tiêu số nút cho game chính. **[ĐỀ XUẤT, chưa duyệt]** khoảng 100–120 nút lớn (Đại Dực ~25, Vân Thủy ~16, Tuyết Sơn ~14, Sa Đà ~12, Thiết Lân ~10, Vạn Diệp ~10, Đông Doanh ~8, vùng đệm ~5), vì 12 nút cho một nước lớn còn thưa so với 40 thế lực cao tầng.

## Giới hạn
Chưa có chân dung/ảnh; trận và mô phỏng NPC rút gọn; bản đồ cấp nút (demo chỉ có 12 nút Đại Dực); NPC không có chân dung, lời thoại theo mẫu; chưa có canh_cua; chưa có C1 và va chạm thế lực lớn.
