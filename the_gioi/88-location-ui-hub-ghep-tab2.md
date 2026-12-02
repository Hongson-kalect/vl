# Location UI: hub ghép lớp + Tab 2 + hành động 2 nhóm (luồng mới bước 3) — 2026-12-02

> **[ĐÃ CÀI vào demo; số và giao diện TẠM — tinh chỉnh sau theo ý người dùng]** Code: `demo/ui/hub.js` (`HUB`), móc ở `demo/ui/canh.js`, `demo/nen.js`, `demo/demo.js`, `demo/he/sinh_hoat.js`, `demo/index.html`, CSS cuối `demo/ui/the.css`. Dữ liệu: `tools/anh/t254_nap_tab_vao_demo.py` (nạp `tab`/`o`/`tab1` vào `demo/data.js`) và `tools/he/x03_kiem_hanh_dong_dia_diem.js` (xuất `demo/data_hd_dd.js`). Ảnh: `tools/anh/t252_nen_hub_ghep.py` → `demo/anh_nen/hub_ghep/`.

## Phố chính (Tab 1) — ghép lớp
Nền địa hình trống (theo nước; tông môn ở đồng bằng / sông → núi) → **đường** SVG mạng cây từ quảng trường giữa tới từng ô (texture đất / lát đá, bờ lởm chởm) → **ô đất** (nền đá cho nhóm chính quyền / thế lực / tu luyện, sân lát cho còn lại, **Đất trống** cho ô thế lực chưa có thế lực) → **icon địa điểm** (bộ 44 loại có sẵn; 9 loại mới mượn icon loại gần nhất) → cây đá rải theo hạt của nút (cố định mỗi lần vào). Số ô = `tab1.tong` (≤ 20); bố cục 3 hàng (trên / hai bên / dưới; chừa góc trái dưới cho mini-map). Nút không có `tab1` (vùng yêu thú, khu sự kiện) vẫn dùng bản cũ.

## Tab 2 — ngoại vi & nơi khác
Nút "Ngoại vi & nơi khác · n" (góc phải trên) mở ngăn **thẻ ngang** cuộn ngang: icon, tên, mô tả ngắn hoặc lý do khoá, số NPC. Chỉ hiện nơi đã lộ (địa điểm ẩn chưa lộ không đếm). Bấm thẻ = vào địa điểm (như icon Tab 1).

## Hành động tại địa điểm
Popup "Hành động ở đây" chia **2 nhóm**: cơ bản / "Cần điều kiện" (theo `hanh_dong_dia_diem.json`, khoá `cu` = `DD_ACT.<khoá>`; `phat`, `gia_nhap`, `tlc`, `tham_hiem` là nhóm điều kiện). Đã mở rộng regex nơi áp dụng cho loại mới: `bai_dat` / `dau_truong` (đấu tập), `cho_den_an` (mua), `tuu_lau` / `mieu` (mua tin), `ruong_vuon` (hái / săn), `nghia_dia` (thám hiểm). **Thôn có bãi đất luyện võ**: `bai_dat` thay bản chèn tạm `bai_tap`; hướng "Luyện võ" dùng được (`/^bai_(tap|dat)/`).
17 hành động `re` và 9 `kiem` trong dữ liệu **chưa nối** (tiêu hao / kết quả chờ cơ chế tháng).

## Đã kiểm
Chạy trong trình duyệt: thôn (6 ô), trấn (11 ô, 2 đất trống, 7 thẻ Tab 2), vào địa điểm từ icon và từ thẻ, popup 2 nhóm, bãi đất luyện võ có "Đấu tập" + "Luyện tập"; 0 lỗi console. Bot 60 ngày 0 lỗi JS. Ảnh chụp màn hình thôn + trấn + Tab 2.

## Chưa làm / ghi nhớ
- 9 loại địa điểm mới **chưa có ảnh riêng** (icon + cảnh trong mượn ảnh loại gần nhất: tuu_lau→quan_tro, bai_dat→bai_tap, dau_truong→dien_vo_truong, cho_den_an→hac_thi, mieu / nghia_dia→di_tich, nha_dan→nha_truong_thon, ruong_vuon→diem_thu_thap, ben_nuoc→ben_tau).
- Nền địa hình chọn theo nước (chưa có địa hình theo khu); chỉ 1 nền / địa hình (đồng bằng 2).
- "Cổng / Lối vào" đang là một thẻ ở Tab 2 (đúng quy tắc không phải ô; nơi có lính gác / kiểm quyền).
- Chế độ "Sửa vị trí vật" ở Phố chính chưa áp cho hub ghép (bố cục sinh theo công thức).
- Hành động có cấp thấp hơn (tiêu hao, kết quả) chờ bước 0 (thời gian theo tháng).
- Nút thế lực dư vào Tab 2 dạng thẻ "Văn phòng ...".
