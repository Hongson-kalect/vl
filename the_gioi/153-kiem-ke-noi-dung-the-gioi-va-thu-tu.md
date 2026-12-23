# 153 — Kiểm kê nội dung thế giới và thứ tự phân tích (2026-12-21)

> **Trạng thái: thứ tự ĐÃ DUYỆT 2026-12-21** (người làm game: «Đưa tài nguyên lên trước»: tài nguyên thành bước 2, thế lực bước 3). Viết trên Claude Duet, chỉ đọc tài liệu và dữ liệu (không chạy game). Số đếm lấy bằng `node` từ `demo/data.js`, `demo/data_tai_nguyen_game.js`, `demo/data_noi_canh.js`.
> Yêu cầu (2026-12-21): game **ưu tiên tự hành**, nhưng vẫn cần sự kiện thế lực, sự kiện thế giới, cốt truyện nhỏ, tài nguyên theo nấc, đi sâu vào thế lực, địa điểm bên trong, hành động (cả hành động ẩn), khu ẩn, khu sự kiện, vị trí yêu thú, khu đặc thù, bản đồ. «Viết thứ tự phân tích trước rồi mới phân tích các mục nhỏ.»

## 1. Hiện có, theo mảng

| # | Mảng | Đã có (tài liệu · dữ liệu · code) | Thiếu chính | Nối với tự hành |
|---|---|---|---|---|
| A | **Sự kiện thế giới** | `70` (17 mẫu: đại hội, tông môn chiến, bí cảnh, cơ duyên toàn bản đồ, biến động; đã chốt §11), `15`/`16` đại kiếp, `54` chuỗi Mệnh lệnh, `23` cốt truyện chính (khung nhịp). Code: chỉ **bí cảnh** (`bi_canh.js`) | 16/17 mẫu chưa chạy; chưa có «sinh từ áp lực» (`146` §9) | NPC và thế lực phải tham gia và chịu hậu quả, không chỉ người chơi |
| B | **Sự kiện thế lực** | `65` (C2 gắn địa điểm), `42`/`45` cơ duyên thế lực, `46`–`53` chuỗi viết tay 8 thế lực C0, `10` thế lực động (cái cớ, soán ngôi), `tranh_chuc.js` (tranh chức). Dữ liệu `DATA.su_kien` **1.148 sự kiện** (555 địa phương, 120 thường, 75 vùng yêu thú, 62 đặc biệt, 42 không lặp, 13 đỉnh cao…), 95 lặp lại, 26 chuỗi chung | Gần như tất cả là **việc giao cho người chơi** theo mẫu tham số; ít cái do trạng thái thế lực (khủng hoảng W2, thiếu, tranh chấp) sinh ra | Cần nối với `S.tgx` (W1–W2): sự kiện đọc trạng thái thật và ghi ngược lại |
| C | **Cốt truyện nhỏ** | `41` cơ duyên (lặp / không lặp), `55` quy tắc sự kiện (đã chốt 1–4), `67` sự kiện chung theo loại địa điểm, `68` sự kiện địa phương, `112` Thiên Cơ, `113`/`120`/`121` thôn Thanh Hà (đề xuất) | Chuỗi nhỏ có nhân vật thật, nhánh rẽ, hậu quả lâu dài; phần lớn chưa duyệt | Nên dựng trên khung sự kiện của A/B để NPC cũng đi được tuyến |
| D | **Tài nguyên theo nấc** | `97` phân bổ (215 điểm tài nguyên), `100`–`102` công thức, tiêu thụ, thu thập; `32` vật phẩm tiến trình, `35` nguyên liệu, `129`/`143` thiên tài địa bảo. Code: `thu_thap.js`, kho nút `gia_vat.js`, giá `gia_chuan.js` (150). 156 nguyên liệu theo dải 1–5 (dải 5 chỉ có hiếm / kỳ trân) | Bảng một chỗ: mỗi dải cần gì, lấy ở đâu, ai giữ, cạn thì sao; mỏ có trữ lượng (W3c) | Nguồn cung của kinh tế tu luyện (150) và đoàn hàng (W3b) |
| E | **Danh sách thế lực** | 99 gốc + 139 nhỏ (`02`, `13`, `14`, `26`, `17a` phe, `119` chính tà, `151` 25 lĩnh vực / 8 khuôn); 238 hồ sơ trong `thu_the_luc`; 98 bộ chức vụ | Mục tiêu dài hạn, tính cách thế lực, quan hệ mặc định giữa thế lực; 56/99 thế lực chưa có NPC có tên | W2 thế lực tự cân nhắc đang dùng hồ sơ thủ lĩnh tối giản |
| F | **Địa điểm bên trong** | 2.571 địa điểm trong 210 nút (469 dạng tab), 278 nơi đặc thù `dt:` (`61`, `62`, `64`), khuôn `59`, `84`–`89` (126 nơi nội cảnh thế lực, 8 khuôn). `92`: khoảng 248 nơi chưa có hành động | Nơi trống hành động; nội cảnh 99/178 hành động chết (`151` §4) | Nơi chốn là chỗ NPC làm việc theo kế hoạch tháng (`nhu_cau.js`) |
| G | **Hành động (cả ẩn)** | `85` (73 hành động: 32 chạy, 20 thêm được ngay, 9 cần kiểm, 12 cần cơ chế mới), `76` hành động × tag, `92` danh sách nút → nơi → hành động | Hành động ẩn (mở theo điều kiện, tin, người quen) chưa có luật chung | Mọi hành động phải dùng được cho cả NPC (luật công bằng) |
| H | **Khu ẩn, khu sự kiện** | `60` (ô trống, 3 mẫu khu sinh theo sự kiện), `68` khu do sự kiện sinh (làng tị nạn…), `87` sương mù (đã cài); 112 nơi gắn cờ ẩn | Luật lộ nơi ẩn thống nhất (`151` §8 câu 3 mới là đề xuất); khu sự kiện sống bao lâu, ai biết | Tin lan (L9, L14) quyết ai biết nơi nào |
| I | **Yêu thú** | `07`, `68`, `69`: 23 vùng yêu thú, mỗi vùng có loài, bậc, nấc khuyến nghị, nguyên liệu; 75 sự kiện vùng yêu thú; `131` đi săn (code `di_san.js`) | Đàn thú sống theo số (tăng, tràn khi bỏ mặc, `146` §5.4 «thú tràn»), vị trí ổ / trùm, mùa | Thú tràn là áp lực sinh sự kiện (A) |
| J | **Khu đặc thù** | 10 nút KDB; `61`/`62` nơi đặc thù viết tay (bậc 1, 2); hắc thị, giấu người (`146` §5.4) | Phần lớn nơi `dt:` chưa có hành động; vai trò của KDB trong thế giới (chủ ngầm, bị tiễu) | Ngầm: nơi thế lực tà, sát thủ, tình báo hoạt động (W4b đợt 2, W5) |
| K | **Bản đồ** | 210 nút, 312 cạnh, 7 nước, 19 vùng; `05`, `58` địa hình, `90`/`103` trang bản đồ (zoom, vùng), `111` đánh giá; W3a thêm loại đường (bộ 211, thuỷ 33, đèo 68) | Cạnh mới chỉ có km; nút thiếu nhãn địa hình rõ cho một số vùng; chưa có lớp «điều người chơi đã biết» trên bản đồ ngoài sương mù | Nền cho W3 (đường, đoàn hàng) và W5 (chiến tranh) |

## 2. Thứ tự phân tích đề xuất

Nguyên tắc xếp: (1) cái gì là **khung** mà các mảng khác dựng lên trên thì làm trước; (2) ưu tiên phần **tự hành** (NPC và thế lực cùng dùng); (3) không đợi W3b–W6 mới làm được; (4) nội dung viết tay (cốt truyện) làm sau khi khung đã chắc.

| Bước | Mảng | Vì sao ở đây |
|---|---|---|
| **1** | **A + B: khung sự kiện sinh từ trạng thái thế giới** (thế giới và thế lực chung một khung) | Là xương sống của «tự hành có chuyện»: sự kiện đọc `S.tgx` (khủng hoảng, thiếu, tranh chấp, thủ lĩnh chết) rồi ghi hậu quả ngược lại; NPC tham gia như người chơi. Quyết luôn số phận 1.148 sự kiện cũ (giữ, đổi thành móc, hay bỏ) |
| **2** | **D: tài nguyên theo nấc** | Mục tiêu của thế lực và nhiều sự kiện xoay quanh tài nguyên; kinh tế tu luyện (150) và đoàn hàng (W3b) cần một bảng «dải → món → nơi → ai giữ → cạn» |
| **3** | **E: đi sâu danh sách thế lực** | Sự kiện thế lực cần biết thế lực muốn gì: mục tiêu dài hạn (đọc từ bảng tài nguyên bước 2), tính cách thế lực, quan hệ mặc định, 56 thế lực không NPC |
| **4** | **I: yêu thú** | Đàn thú theo số, ổ, trùm, mùa, thú tràn: vừa là áp lực sinh sự kiện, vừa là nguồn tài nguyên dải cao |
| **5** | **H + J: khu ẩn, khu sự kiện, khu đặc thù** | Luật lộ nơi ẩn và vòng đời khu sự kiện dùng chung; KDB là nơi ngầm của thế lực tà |
| **6** | **F + G: địa điểm bên trong và hành động (cả ẩn)** | Khối lượng lớn nhất nhưng máy móc: lấp nơi trống, nối hành động chết (đợt 0 của W4b), luật hành động ẩn. Làm sau khi các bước trên đã nói mỗi nơi cần phục vụ việc gì |
| **7** | **K: bản đồ** | Bổ sung nhãn địa hình, lớp tin trên bản đồ, chỗ đặt khu mới do các bước 4–5 sinh ra |
| **8** | **C: cốt truyện nhỏ** | Viết tay trên khung đã chắc (bước 1), có nhân vật thật của thế lực (bước 2), nơi chốn (bước 5–6) |

## 3. Cách phân tích từng mảng

Mỗi bước ra một tài liệu đánh số tiếp (154, 155, …), theo mẫu 147–152:
1. Kiểm kê sâu: đọc lại tài liệu gốc ghi ở bảng §1 và dữ liệu, ghi điều gì đã chốt, điều gì chỉ là đề xuất, điều gì đã chạy trong code.
2. Chỉ ra chỗ hở và chỗ mâu thuẫn giữa các nguồn.
3. Đề xuất thiết kế, chia đợt, tiêu chí đạt, rủi ro.
4. Câu hỏi thật sự cần người làm game chốt (không hỏi điều đã chốt hay chi tiết đặt số tạm được).
5. Đánh dấu **chờ duyệt**; không code cho tới khi duyệt.

Trên Duet chỉ làm phần thiết kế và dữ liệu đọc được; phần code (nếu sau này làm ở đây) ghi vào `test_case/CAN-TEST-TU-DUET.md` như các bước trước.
