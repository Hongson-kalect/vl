# Sự kiện C2 gắn địa điểm và hành động tại địa điểm — 2026-11-21

> **Cập nhật 2026-12-03 (Bước 0, the_gioi/91):** thời gian theo **tháng**; thể lực + tâm lực gộp thành **Tinh lực** (khoá code `tam`, tối đa = thức hải, hồi đầy mỗi tháng); tinh lực dư khi Sang tháng đổi thành nội công. Code: `demo/he/thang.js`.

> **[ĐỀ XUẤT, đã chạy trong demo].** Script: `t188` (thêm địa điểm cho đủ chức vụ đầu), `t189_gan_su_kien_dia_diem.py` (bảng gán), `t186` (nạp demo + gán sự kiện), `t190_patch_demo_hanh_dong.py` (vá `demo/demo.js`, chạy lại an toàn). Dữ liệu: `du_lieu/gan_su_kien_dia_diem.json`.

## 1. Gán sự kiện C2 vào địa điểm
- **Bảng tra độc lập seed** cho 20 thế lực C2: `chức vụ → địa điểm`, `vai trò → địa điểm`, `chính`. Bước sự kiện có NPC `{chức vụ, thế lực}` được gán: (1) nơi chức vụ đó đứng quầy (so khớp mềm: "Giáo Chủ" khớp "Giáo Chủ / Cổ Vương"); (2) nếu chưa có thì địa điểm của **vai trò** chức vụ (chấp pháp, giáo học, ngoại giao...); (3) cuối cùng địa điểm chính của thế lực.
- Để chức vụ đầu mỗi thế lực có chỗ, bổ sung vào bậc 64: **Chưởng Môn Điện** (3 kiếm phái), **Phương Trượng Viện** (2 chùa; Kim Luân đã có Đại Hùng Điện), **Lầu Các Chủ** (Linh Nhĩ Thần Mộc). C2 nay 89 địa điểm.
- Độ phủ trên 333 sự kiện C2 bake (seed 1, 2, 3): mọi sự kiện gắn được ít nhất một bước; bước NPC C2 giải theo chức vụ **78%**, theo vai trò **22%**, rơi về "chính" **0%**.

## 2. Trigger theo địa điểm (demo)
- Sự kiện C2 có `dd_vao`: chỉ kích hoạt khi **người chơi vào đúng địa điểm đó** (kích `vao_dia_diem`), không còn kích khi mới vào khu. Điều kiện cũ (nấc, thành viên/ngoài, loại trừ, trạng thái) vẫn áp dụng.
- Địa điểm bắt đầu phải **vào được**: nếu bước đầu ở nơi cần chức vụ (Chính điện, Chưởng Môn Điện, Phương Trượng Viện...) thì sự kiện bắt đầu ở **cửa mở của thế lực** (Tri Khách / Ngoại Vụ...), rồi bước 1 **đưa người chơi vào trong** như được mời, bỏ qua quyền vào (có log).
- Bước có `dd` hiện "📍 địa điểm"; sự kiện chạy thì không đi lại được trong khu.

## 3. Hành động tại địa điểm (13 loại, 66 địa điểm demo)
| Hành động | Nơi | Hiệu ứng |
|---|---|---|
| Chữa thương | y quán/y đường/vu y/dược vương/dược đường | dùng cơ chế y quán sẵn có, mất bạc |
| Sang tháng | quán trọ / nút trên thanh trên | thay "nghỉ 1 ngày" |
| Mua Thuốc cầm máu | phường thị, dược các, hắc thị, chợ, kho, tiền trang | trừ bạc, +1 thuốc |
| Mua tin | quầy tin, mật thám, miếu hoang, thám tử, kho lưu trữ, bảng nhiệm vụ ngầm | trả bạc: lộ một nơi kín hoặc tin về người trong khu; lặp trong tháng giảm dần |
| Nghe giảng / học | truyền công, bát nhã, tàng kinh, kiếm đường | +0,3% một chỉ số vĩnh viễn (trần 5%), lặp trong tháng giảm dần |
| Tu luyện | nơi tu luyện, Kiếm Trủng, miệng núi lửa, băng quật, đàn sói, động cự nham, tĩnh xá, Đạt Ma | hồi nội công; 20% cảm ngộ (+5% nội công 3 ngày); nơi hiểm có thể phản phệ |
| Đấu tập / thách đấu | diễn võ trường, Luận Kiếm Đài, La Hán, võ đường, doanh, hộ sơn | trận thật (cần khí huyết > 50%); thắng: hảo cảm +1, cống hiến +2 nếu là thành viên |
| Làm việc vặt | nhiệm vụ đường, nha môn, nội các, bảng treo, trưởng thôn... | tốn tinh lực: bạc, hảo cảm, cống hiến |
| Nộp phạt | chấp pháp, giám viện, giới luật | giảm thù hận với thế lực |
| Xin gia nhập | văn phòng, tri khách, ngoại vụ, cúng dường | cần thù hận thấp, hảo cảm hoặc người quen, nấc 3+; thành viên mở các nơi khoá |
| Thuê lò | đan phòng, lò, xưởng, chuồng, bãi huấn thú | ra 2 Thuốc cầm máu |
| Hái thuốc / săn thú | bãi ngoài, điểm thu thập, vùng ngoài, chiến trường | nguyên liệu; 30% gặp thú |
| Thám hiểm | vùng sâu, di tích, Huyết Quan, Tháp Lâm, tâm đầm | trận khó, nguyên liệu quý, dấu vết cơ duyên |
Mỗi hành động tốn tinh lực (quy từ số giờ: giờ/24 × tối đa); lặp cùng việc trong tháng giảm hiệu quả (tối đa 4 lần).

## 4. Thử trong trình duyệt (không lỗi console)
- Hạo Nhạc: xin gia nhập ở Ngoại Vụ Đường thành công khi NPC thân thiện; Luận Kiếm Đài thắng đấu tập (+2 cống hiến); Truyền Công Đường học +0,3% phòng ngự, lần hai báo "hôm nay đã làm rồi"; Kiếm Trủng tu luyện.
- Sự kiện "Mặt trận ngoài của Hạo Nhạc" kích hoạt khi vào Luận Kiếm Đài (bước Đại Sư Huynh, có 📍).
- "Mật nghị của Huyền Cực Tông" kích hoạt ở Tri Khách rồi bước 1 đưa người chơi vào Chính điện đạo quán (nơi cần chức vụ).
- Sửa trong lúc thử: Chưởng Môn Điện không còn nhận nhầm hành động "thuê lò"; HP sau đấu hết số lẻ.

## 5. Chưa làm / chờ chốt
Chỉ C2-01..04 có sự kiện trong demo (Đại Dực); 16 thế lực C2 khác mới có bảng gán, chưa có địa điểm nào trong demo; sự kiện C0/C1/C3/C4 vẫn kích theo khu; chức vụ (để vào Chính điện) chưa có trong demo; số liệu hành động (bạc, +0,3%, 30% gặp thú) chỉ để thử; hành động Chấp Pháp chưa nối nhà lao/truy nã; "Mua tin" chưa gắn độ quen NPC; cần quyết bước sự kiện có luôn bỏ qua quyền vào hay chỉ khi nhân vật được mời.
