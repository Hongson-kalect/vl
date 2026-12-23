# 158 — Nơi ẩn, khu sự kiện, khu đặc thù (đặc tả, 2026-12-21)

> **Trạng thái: ĐÃ DUYỆT 2026-12-21** («Theo bạn, làm tiếp»: cả 5 câu §8 theo đề xuất, ghi ở `CAN-DUYET-LAI.md`), chưa code. Bước 5 của thứ tự `153` §2 (mảng H + J). Viết trên Claude Duet (không chạy game); mọi số **tạm**. Phạm vi **Đại Dực trước**, như `156` §1.1. Câu cần chốt ở §8, mỗi câu có lựa chọn đề xuất.
> Nguồn: `60` (ô trống, 3 kiểu sinh khu, 3 mức hiện), `61` / `62` (nơi đặc thù viết tay), `68` §1 (làng do sự kiện sinh), `87` (sương mù theo nút, đã cài), `151` §8 câu 3 (luật nơi ẩn 3 mức, mới là đề xuất), `146` §5.4 và §9 (khu đặc biệt, thế lực tự phát), `154` (khung sự kiện), `155` §3.7 (di dân), `157` (ổ thú); dữ liệu `DATA.dia_diem`, `DATA.khu_do_su_kien`, `dia_diem_su_kien_mau.json`; code `suong_mu.js` (`SM`), `bi_canh.js` (`BC`), `ket_tran.js`, `sinh_hoat.js`, `ui/canh.js` (`@do_hoi`).

## 1. Đích
Có những nơi **không phải ai cũng biết**, những nơi **sinh ra và mất đi theo chuyện của thế giới**, và những nơi **ngầm** nơi thế lực tà, kẻ trốn, hàng cấm sống. Ai biết nơi nào là do tin lan và quan hệ, cùng luật cho NPC và người chơi.

## 2. Hiện trạng (Đại Dực)

| Phần | Đang có | Vấn đề |
|---|---|---|
| Nơi ẩn | 733 nơi ở Đại Dực: 673 công khai, 24 `lo_khoa` (thấy, cần quyền), **36 `an`**. Trong 36 nơi ẩn có **28 «Nhà dân có chủ»**, 7 chợ đen nhỏ, địa đạo dưới hoàng thành, Tháp Lâm (Thiền Sơn Tự), lối thoát bí mật (Vô Ảnh Các), Huyết Quan (Khuyết Môn) | «Nhà dân có chủ» là nơi riêng tư chứ không phải bí mật: đang chiếm phần lớn nơi ẩn |
| Lộ nơi ẩn | Chỉ người chơi: `S.dd_lo`. Lộ bằng: «Dò hỏi nơi kín» (cần người quen), nghe ngóng mất bạc, kẻ bị bắt khai | **NPC không có sổ biết nơi ẩn**: luật không công bằng; tin không thể sai |
| Sương mù | `SM` theo nút: nghe đồn → biết đường → đã tới | Chỉ ở cấp nút, không ở cấp nơi bên trong |
| Nội cảnh thế lực | 126 nơi, 20 nơi ẩn (`151` §4) | Cùng vấn đề luật lộ |
| Khu sự kiện | Mô hình `60` (dự trữ ô lúc tạo ván, 3 kiểu sinh: trong khu / bản đồ lớn / ngoài bản đồ; 3 mức hiện). Sức chứa Đại Dực: 389 ô bí cảnh / hang, 895 ô di tích. Dữ liệu: **1 khu** (Làng tị nạn, Đại Dực). Code: chỉ bí cảnh BC-01 sinh cửa và tầng | Chưa nói khu sống bao lâu, ai biết, sinh từ áp lực nào (ngoài bí cảnh) |
| Khu đặc thù | 3 nút KDB ở Đại Dực: Vô Ảnh Các (Hắc Thị), Hắc Phong Trại, Khuyết Môn Tử Vong Cốc. 74 nơi `dt:` viết tay ở Đại Dực | Vai trò trong thế giới chưa có (ai chủ, bán gì, ai tiễu); nhiều nơi `dt:` chưa có hành động (để bước 6) |

## 3. Thiết kế

### 3.1 Độ kín và sổ biết nơi (luật chung, theo `151` §8 câu 3)
- Mỗi nơi có **độ kín** thay cho `hien`: **0** công khai (có thể vẫn cần quyền vào: `lo_khoa` giữ nguyên ý); **1** người trong nghề / người quen mới biết (chợ đen, quầy mua tin, ổ thú nhỏ của `157`); **2** bí mật thật (địa đạo, mật thất, lối thoát, nơi giấu người).
- **Sửa dữ liệu:** 28 «Nhà dân có chủ» chuyển về độ kín 0, quyền vào = chủ nhà hoặc người quen (riêng tư, không bí mật).
- **Biết một nơi kín bằng:** là thành viên đủ cấp của chủ nơi; nghề hợp (thương nhân ngầm, thợ săn, kẻ trộm biết chợ đen kín 1 ở nút mình); người quen kể (tin lan / `BIET`, có trễ, **có thể sai**: nơi đã dời, đã đóng); manh mối từ nhiệm vụ, sự kiện, kẻ bị bắt khai. Kín 1 không chặn khám phá: hỏi đúng người ở nút là biết. Kín 2 cần manh mối.
- **Cùng luật cho NPC:** NPC biết phần lớn nơi kín **suy bằng luật** từ thân phận (thành viên, cấp, nghề, nút ở), không lưu; chỉ ghi sổ khi NPC được kể hoặc tự tìm ra (§8 câu 1). NPC dùng nơi kín qua `CN` như mọi hành động (kẻ trốn tìm chỗ giấu, kẻ cướp bán hàng ở chợ đen).
- **Lộ nhiều thì đổi:** đếm số người ngoài biết một nơi kín 2. Vượt ngưỡng thì chủ nơi tự cân nhắc qua `CN`: dời, đóng, canh mạnh, hay mặc kệ (§8 câu 2). Tin cũ trỏ vào nơi đã dời thành tin sai.

### 3.2 Khu sự kiện: vòng đời
Giữ khung `60` (dự trữ ô từ đầu ván, tất định theo hạt, 3 mức hiện). Thêm **khu sinh từ áp lực** (`154`) và nói rõ sống bao lâu, ai biết:

| Khu | Sinh từ | Sống | Ai biết trước |
|---|---|---|---|
| Bí cảnh (BC-01, đã có) | lịch `70` | 10–20 ngày rồi đóng | tin lan theo L9 |
| Di tích mở (BC-02) | lịch, hoặc ổ thú hộ sơn thức (`157` §3.8) | tới khi vét xong hoặc 5–10 ngày | thợ săn, người ở vùng kề |
| Làng bỏ hoang | thú hoạn kéo dài, đói, chiến (`157` §3.4, `155`) | tới khi có người về ở lại hoặc thổ phỉ / thú chiếm | mọi người ở nút kề |
| Trại tị nạn | dân chạy khỏi chiến, thú hoạn, thiên tai | tan khi hết nguyên nhân, hoặc ở lại thành thôn (§8 câu 4) | công khai |
| Sơn trại tự phát | thế lực tự phát (`146` §9: động cơ, chỗ hở, ≥ 3 người, một cái cớ) | tới khi bị tiễu hoặc lớn thành thế lực nhỏ | kín 1 (người trong nghề, nạn nhân) |
| Ổ thú mới | đàn lan xa lập ổ con (`157`) | tới khi bị phá | kín 1 (thợ săn) |

- **Trần (tạm):** Đại Dực có tối đa **6 khu sự kiện cùng lúc** ngoài bí cảnh, chung ngân sách với `154` (§8 câu 3).
- Khu sinh trên bản đồ lớn chọn ô theo sinh thái và khoảng cách như `60` §2 (cách công trình ≥ 90 km); khu sinh trong một nút dùng `o_trong` của nút đó.

### 3.3 Khu đặc thù (KDB) ở Đại Dực: vai trò
| Nút | Vai | Ai có mặt (dữ liệu) | Việc chính |
|---|---|---|---|
| Vô Ảnh Các (Hắc Thị) | **hắc thị** | Khất Hành Bang; quan phủ (Huyền Ảnh Vệ, triều đình) cũng có người | mua bán hàng cấm và hàng cướp (nối `155`, lẻn trạm W3a), mua bán tin (L9), thuê người làm việc bẩn |
| Hắc Phong Trại | **sào huyệt** | Huyết Đao Môn, Xích Phong Thảo Khấu; cả Khất Hành Bang và quan phủ | nơi giấu người bị truy nã, chia của cướp, tuyển kẻ liều |
| Khuyết Môn Tử Vong Cốc | **cấm địa trung lập** (cạnh VY-01) | 14 thế lực có người, cả chính lẫn tà | nơi gặp mặt, giao dịch ngầm giữa các nước, cửa vào vùng thú bậc 3 |

- **Bị tiễu:** quan phủ tự cân nhắc tiễu qua `CN` (lợi: an, mục tiêu «bảo hộ dân» `156`; hại: người, bạc). Chủ ngầm có thể hối lộ để quan làm ngơ (dùng lại `cg_hoi_lo`). Tiễu thắng thì khu **bị phá tạm và dời** sang chỗ khác thành một khu sự kiện mới, cùng chủ (§8 câu 5); không có bảo vệ tuyệt đối (`70` §1.6).
- Hành động cụ thể ở các nơi `dt:` và nội cảnh: bước 6 (`153`), ở đây chỉ chốt vai.

### 3.4 Người chơi thấy gì
- Bản đồ: sương mù theo nút như cũ. Trong nút: nơi đã biết hiện bình thường, nơi kín đã nghe đồn hiện «nghe nói có…» (có thể sai), nơi chưa biết không hiện.
- Khu sự kiện: tin đến theo độ quen; khi tới nơi có thể thấy khu đã tan.

### 3.5 Chi phí mô phỏng
Sổ biết nơi của người chơi như `S.dd_lo` hiện nay. NPC suy bằng luật, chỉ vài chục mục sổ thật mỗi năm. Khu sự kiện ≤ 6 cùng lúc. Rất nhẹ.

## 4. Chia đợt

| Đợt | Nội dung | Đạt khi |
|---|---|---|
| A1 | Dữ liệu: `kin` 0–2 cho mọi nơi Đại Dực (thay `hien`), sửa 28 nhà dân; vai 3 KDB | Không còn nơi riêng tư bị tính là bí mật; kiểm tự động mỗi nơi kín 2 có ít nhất một đường biết |
| A2 | Code: luật biết nơi cho NPC và người chơi; tin nơi có thể sai | NPC dùng được chợ đen, chỗ giấu; người chơi biết qua người quen, nghề, manh mối |
| A3 | Khu sự kiện sinh từ áp lực (§3.2) trên khung `154`; trần | 30 năm: có làng bỏ hoang, trại tị nạn, sơn trại tự phát sinh và tan / ở lại |
| A4 | KDB: tiễu, hối lộ, dời; nơi bị lộ thì đổi (§3.1) | Có hắc thị bị tiễu rồi mở lại chỗ khác |

## 5. Đo (Đại Dực, 30 năm)
- Số nơi kín 2 bị lộ rộng và bị dời; số tin nơi sai người chơi gặp.
- Số khu sự kiện mỗi loại sinh ra, sống bao lâu, bao nhiêu ở lại thành nút thật.
- Số lần KDB bị tiễu, bao nhiêu lần quan bị hối lộ làm ngơ.

## 6. Rủi ro
- Nơi ẩn lộ quá nhanh qua tin lan thì không còn ẩn: kín 2 chỉ lan qua người quen gần, không qua tin đồn chung.
- Khu sự kiện ở lại thành nút thật làm bản đồ đổi: cần nối cạnh mới và kiểm đường đi (`duong.js`).

## 7. Code dự kiến
Trường `kin` trong `DATA.dia_diem` qua script xuất; luật biết nơi trong `biet.js` (thêm loại «nơi»; một sổ biết dùng chung với hành động ẩn `165` §3.1b); lọc nơi ở `sinh_hoat.js`, `mo_phong.js`, `ket_tran.js` đổi từ `hien !== 'an'` sang luật biết; khu sự kiện là mẫu đăng ký trong `su_kien_tg.js` của `154` (lịch chung `S.sktg`; `bi_canh.js` chỉ giữ bí cảnh, sửa theo `167` §2); KDB qua `tl_quyet.js` (`tl_tieu`, hối lộ).

## 8. Cần người làm game quyết

1. **NPC biết nơi ẩn:** (a) **đề xuất:** suy bằng luật từ thân phận, chỉ ghi sổ khi được kể hoặc tự tìm ra; (b) mỗi NPC một sổ đầy đủ (nặng, gần như không thêm gì người chơi thấy).
2. **Nơi bị lộ nhiều:** (a) **đề xuất:** chủ nơi tự cân nhắc dời, đóng, canh mạnh hay mặc kệ; tin cũ thành tin sai; (b) nơi ẩn cố định, lộ rồi thì thôi.
3. **Trần khu sự kiện ở Đại Dực:** (a) **đề xuất:** tối đa 6 cùng lúc ngoài bí cảnh, chung ngân sách `154`; (b) không trần riêng, chỉ theo ngân sách `154`.
4. **Trại tị nạn, sơn trại tự phát ở lại:** (a) **đề xuất:** ở lại thành nút thật khi đủ dân và đã qua 12 tháng (có cạnh đường mới); (b) luôn tan khi hết sự kiện.
5. **Khu đặc thù bị tiễu:** (a) **đề xuất:** bị phá thì dời sang chỗ khác, cùng chủ, thành một khu sự kiện mới; (b) có thể bị xoá hẳn.

## 9. Đã chốt 2026-12-21
Người làm game: «Theo bạn, làm tiếp». Cả 5 câu §8 lấy theo lựa chọn (a) đề xuất; xem lại sau ở `CAN-DUYET-LAI.md`.
