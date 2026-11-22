# Thế giới game — bối cảnh sạch (2026-11-19)

Ván bài chính (sau MVP Thanh Hà Thành). MVP đã sao lưu ở `backup/mvp_thanh_ha_2026-11-19/` (chơi được đủ, có README).

## Đọc theo thứ tự
1. [01-boi-canh.md](01-boi-canh.md) — bối cảnh sạch: tiền đề, 19 nấc, chủng tộc, 7 nước, tầng thế lực, vùng đệm, hung thú, mạch căng thẳng.
2. [02-the-luc-phan-cap.md](02-the-luc-phan-cap.md) — danh sách 99 thế lực (94 + 5 C2 đề xuất) theo 5 tầng, hợp nhất, cha–con, nút ↔ thế lực, tham chiếu treo (sinh tự động).
3. [02a-phan-tich-quan-he.md](02a-phan-tich-quan-he.md) — phân tích quan hệ + vấn đề phân cấp + mô hình đề xuất.
4. [03-doi-ten.md](03-doi-ten.md) — đề xuất đổi tên (nhân vật/chiêu thức lấy từ truyện có bản quyền, môn phái có thật, tên nhầm).
5. [04-so-lieu-can-test.md](04-so-lieu-can-test.md) — số liệu cần test + việc kỹ thuật.
6. [05-ban-do.md](05-ban-do.md) — bản đồ nháp: đồ thị liên thông, toạ độ, phân bố thế lực lên nút, nút còn thiếu (xem `ban_do/ban_do.svg`).
6. [05-ban-do.md](05-ban-do.md) — bản đồ nháp (tạm, dữ liệu chưa chốt).
7. [06-pham-vi-quan-he.md](06-pham-vi-quan-he.md) — phạm vi hoạt động theo tầng, ma trận quan hệ 7×7 nước, luật quan hệ mặc định + ngoại lệ (đã duyệt: C2 mới; phạm vi + quan hệ là bản đầu, còn rà ngoại lệ).
8. [07-vung-yeu-thu.md](07-vung-yeu-thu.md) — 21 vùng yêu thú (13 vô chủ, 8 trong nước), bản nháp. Bản đồ lớn tô màu: `ban_do/ban_do_lon.html` (chạy cấu hình `ban_do`, cổng 8801).
9. [08-chuc-vu.md](08-chuc-vu.md) — chức vụ trong thế lực (7 cấp, mẫu theo lĩnh vực, bộ riêng cho C0); chưa có NPC.
10. [09-the-luc-dong.md](09-the-luc-dong.md) — khai báo thế lực động (băng cướp, thổ phỉ do NPC tự lập), đề xuất chờ duyệt; tham số ở `du_lieu/the_luc_dong.json`.
11. [10-su-kien-ca-co-va-ten.md](10-su-kien-ca-co-va-ten.md) — thế lực động tầng 5: 24 sự kiện cái cớ, bộ sinh tên, thăng/hạ cấp, soán ngôi, đồng đội theo hảo cảm.
12. [11-nguy-hiem-thong-tin-lan-truyen.md](11-nguy-hiem-thong-tin-lan-truyen.md) — thang nấc lính/cán bộ/thủ lĩnh, dải nguy hiểm nút + vùng yêu thú (tính trên giấy), quyền hạn vào nút, thông tin/xám bản đồ, mô hình lan truyền thù hận.
13. [12-danh-sach-test.md](12-danh-sach-test.md) — **danh sách test cập nhật liên tục** (tĩnh tự động + mô phỏng + chơi thử); kết quả tự động: `12a-ket-qua-kiem-tra-tu-dong.md`.
14. [13-dia-tang-phan-da.md](13-dia-tang-phan-da.md) — địa tầng T1–T4, thế lực nhiều tầng qua phân đà, chỉ tiêu số khu theo dân số, lan thù/gia nhập theo phân đà, đề xuất giảm cấp (chờ duyệt).
15. [14-thu-nghiem-dai-duc.md](14-thu-nghiem-dai-duc.md) — thử nghiệm lớp địa tầng thấp cho Đại Dực (khu T2/T3/T4, thế lực địa phương, chi đà, mẫu nghe ngóng); dữ liệu sinh tự động, chưa duyệt.
   - 14a. [14a-lop-thap-cac-nuoc.md](14a-lop-thap-cac-nuoc.md) — nhân mô hình lớp thấp ra 6 nước còn lại (t149): khu T2/T3/T4, thế lực địa phương, chi đà, thôn ẩn, thuật ngữ gọi theo nước (lớp hiển thị).
16. [15-dai-cuc-dai-kiep.md](15-dai-cuc-dai-kiep.md) — **đại cục**: tiền truyện tu tiên, Tu Chân giới nuôi nhốt phàm giới, huyết tẩy, Thiên Đạo = hệ thống, đồng hồ n ngày; kết cục chưa chốt.
17. [16-dai-kiep-dai-duc.md](16-dai-kiep-dai-duc.md) — thử nghiệm Đại Dực: 15 sự kiện, 7 ẩn thế cao nhân, lịch thôn tính 44 khu (thử, chưa duyệt).
18. [17-hai-phe-va-thai-do-cac-nuoc.md](17-hai-phe-va-thai-do-cac-nuoc.md) — hai phe (Phản Thiên / Theo chỉ thị), thái độ 7 nước (**đã duyệt**), phân phe Đại Dực (thử), hung thú ngoài đại cục.
19. [18-vai-tro-tran.md](18-vai-tro-tran.md) — số lượng và vai trò của trấn (T3); khoảng trống (không trấn nào độc lập sau đại kiếp, loại chủ khu đồng đều).
20. [19-nguoi-choi-trong-the-luc.md](19-nguoi-choi-trong-the-luc.md) — người chơi trong thế lực: động từ chung theo cấp, quản lý theo kỳ, lộ trình 3 giai đoạn (đề xuất).
21. [20-giai-doan-1-thanh-vien.md](20-giai-doan-1-thanh-vien.md) — giai đoạn một (đã duyệt): gia nhập, cấp 7→4, 39 nhiệm vụ theo vai trò, lương, thăng cấp, mô phỏng headless.
22. [21-quan-ly-giai-doan-2-3.md](21-quan-ly-giai-doan-2-3.md) — bàn cơ chế quản lý (giai đoạn 2–3): quản lý theo đơn vị, 6 loại tài nguyên, phân bổ hai chiều, nhân sự, ủy quyền; chưa có con số.
23. [23-cot-truyen-chinh.md](23-cot-truyen-chinh.md) — cốt truyện chính (chế độ cốt truyện): năm hồi, ảnh hưởng lên bản đồ và thế giới, mạch từng nước (suy diễn của Claude, chưa duyệt).
24. [24-co-che-do-sat-tu-hanh.md](24-co-che-do-sat-tu-hanh.md) — cơ chế "đồ" làng/trấn/thành và NPC tự hành bằng tag (thay kịch bản cứng); đã chốt: cả thế lực và NPC đơn lẻ đồ được, người chơi cũng đồ được, nơi sinh không được bảo vệ, dân bỏ chạy được và có thể sinh tầng 5.
25. [25-he-thong-vo-ky-cong-phap-tam-phap.md](25-he-thong-vo-ky-cong-phap-tam-phap.md) — hệ võ kĩ / công pháp / tâm pháp (chỉ số, nguyên tố, tư chất, trạng thái, ba lớp phạm vi); [25a](25a-ky-nang-pho-bien.md) = 50 kĩ năng phổ biến toàn bản đồ (t150). Chưa duyệt.
   - 25b. [25b-ky-nang-van-hoa-quoc-gia.md](25b-ky-nang-van-hoa-quoc-gia.md) — 48 kĩ năng theo 6 vùng văn hoá (lớp 2) + 42 kĩ năng theo 7 quốc gia xuất thân (lớp 3a) (t151). Chưa duyệt.
26. [26-the-luc-chi-tiet.md](26-the-luc-chi-tiet.md) — thế lực chi tiết: hồ sơ 99 thế lực (phân đà theo nước/vùng, NPC thân phận cố ý tạo, trần NPC tự do, tầm ảnh hưởng, mức bảo thủ bản môn), quy tắc cừu hận khi người ngoài dùng bản môn (đề xuất), kĩ năng lai; [26a](26a-ky-nang-ban-mon.md) = 206 kĩ năng bản môn (t152). Chưa duyệt.
27. [27-pham-cap-va-than-cong.md](27-pham-cap-va-than-cong.md) — phẩm cấp (hạ/trung/thượng/cực/thần) với hệ thống hệ số chung, 16 thần công (10 có chủ + 6 vô chủ; nấc dài, đường cong kéo dài; tối đa 3 NPC nắm, kế vị học nhanh), bán công khai và nguồn học (t153). Chưa duyệt.
28. [28-tags-he-thong.md](28-tags-he-thong.md) — **đã duyệt 51 tag** — kiểm tra tags: 13 thân phận (4 chưa có tác dụng số), 21 tính cách, mục tiêu, thế lực/nước/địa điểm/kĩ năng; đề xuất thêm 51 tag (thân phận, tính cách, mục tiêu, trạng thái động, thế lực, nước, địa điểm) (t154). Chưa duyệt.
   - 29. [29-tinh-cach-kiem-tra.md](29-tinh-cach-kiem-tra.md) — kiểm tra 21 tính cách (traits): cơ chế hiện có, phát hiện, đề xuất 21→28 tính cách, bảng xu hướng hành động cho NPC tự hành, cặp hợp/khắc còn thiếu, bộ sinh tính cách theo thân phận/phe (t156). Chưa duyệt.
   - 30. [30-co-che-con-thieu.md](30-co-che-con-thieu.md) — rà soát cơ chế còn thiếu (trừ cái đã có cơ chế chỉ chờ số/test): nền mô phỏng tự hành, chiến đấu (đồ, trận lớn, chọn kĩ năng, trang bị), tiến trình (19 nấc, tạo nhân vật, học kĩ năng), thế giới (kinh tế, chiến tranh, di chuyển, di dân), xã hội, người chơi; thứ tự đề xuất.
   - 31. [31-mo-phong-theo-tag.md](31-mo-phong-theo-tag.md) — mô phỏng hiện nay (clone thế giới, kế hoạch bot) và hướng mới: chọn tag mô phỏng, mở theo thế lực, một bộ điều khiển bot cho NPC và người chơi.
   - 32. [32-vat-pham-tien-trinh.md](32-vat-pham-tien-trinh.md) — vật phẩm rèn luyện / đột phá / cảm ngộ (30 món), điều kiện đột phá 19 nấc, nguồn: bán theo địa tầng và lĩnh vực, túi NPC, khu nguy hiểm theo bản đồ (t157).
   - 33. [33-nen-mo-phong-tu-hanh.md](33-nen-mo-phong-tu-hanh.md) — nhịp NPC (1-2 hành động/ngày, người chơi 24h), bộ chọn hành động + áp lực tag, vòng đời NPC/kế vị, thứ tự vào trận, chọn kĩ năng tự động (thu liễm/bình thường).
   - 34. [34-dot-pha-che-tac-pham-mau.md](34-dot-pha-che-tac-pham-mau.md) — đột phá 19 nấc (cổng chặn, trần rủi ro = trọng thương 7 ngày), ba nghề luyện đan / chế phù / rèn vũ khí, phẩm 5 màu 60–100%, 4 ô ngoại vật tự động dùng, cooldown chung đan / phù.
   - 35. [35-nguyen-lieu-cong-thuc.md](35-nguyen-lieu-cong-thuc.md) — 164 nguyên liệu (dược liệu, thiên tài địa bảo, khoáng, phụ liệu, vật rớt 18 thú) + 130 công thức đan / phù / vũ khí / pháp bảo (t158, t158b).
   - 36. [36-nhan-vat-cho-hoc-thuong-tich-kinh-te-the-luc.md](36-nhan-vat-cho-hoc-thuong-tich-kinh-te-the-luc.md) — tạo nhân vật (chọn sẵn), các "Các" bán kĩ năng/đan/khí/phù + truyền công, thương tích (bị thương <50% HP, −20%), giá cố định + điểm cống hiến/bạc, mỏ + lao động, bành trướng thế lực + vùng chiến, di chuyển + truyền tống.
   - 37. [37-tu-phap-lap-bang-ke-vi-thon-an.md](37-tu-phap-lap-bang-ke-vi-thon-an.md) — đại thương >30 ngày chết, treo thưởng + bắt giữ 2 ngày, lập băng (sức hút), kế vị + thách đấu 7 ngày, bỏ thôn ẩn.
   - 17a. [17a-phan-phe-99-the-luc.md](17a-phan-phe-99-the-luc.md) — phân phe đại cục cho cả 99 thế lực (phe theo thế lực; 35 Đại Dực giữ từ 17, 64 sinh theo thái độ nước) (t155). Chưa duyệt.

## Quyết định đã chốt (người chơi)
1. Dùng hệ cảnh giới mới (7 đại / 19 nấc).
2. Phân tích thế lực trước, **sau đó** mới tạo và phân bố bản đồ.
3. Gộp các chi tiết trùng lặp: **đã duyệt** (11 gộp, cha–con, thêm 5 thế lực từ nút + 6 cơ quan thể chế).
4. Giữ MVP trong backup (xong).
5. Mọi con số chỉ tham khảo; chốt sau khi test.
6. Không bắt buộc luôn có lối thoát: độ khó điều chỉnh bằng xuất thân + tuỳ chọn độ khó (bảng hệ số).
7. Cảm giác phát triển phải thử thật; game dài không phải điều xấu.
8. Đổi tên: **đã duyệt** (`03-doi-ten.md`; dữ liệu sạch dùng tên mới, tên cũ lưu trong `ten_cu`).
9. Đại kiếp: thái độ 7 nước đã duyệt (Đại Dực, Vạn Diệp nội chiến; Vân Thủy, Tuyết Sơn không quan tâm; Thiết Lân thuần phản; Sa Đà, Phù Hải quy thuận). Thái độ 7 nước đại kiếp xem `17`. Hung thú thuần là kẻ địch nhân giới, không tham gia đại cục.

## Cấu trúc
- `du_lieu_goc/` — trích nguyên văn từ 4 xlsx (tên gốc).
- `phan_tich/` — sổ hợp nhất 94 mục, cụm lĩnh vực, đồ thị quan hệ, tóm tắt.
- `du_lieu/` — dữ liệu sạch: `the_luc`, `quoc_gia`, `chung_toc`, `van_hoa`, `canh_gioi`, `dai_canh_gioi`, `co_che_mo_khoa_chi_tiet`, `hung_thu`, `vung_dem_cam_dia`, `nut_ban_do_goc_chua_phan_bo`, `doi_ten`, `tham_chieu_treo`.
- Tái tạo: `tools/anh/t128_xlsx_dump.py` → `t129_world_extract.py` → `t130_world_analyze.py` → `t131_world_build.py` (hợp nhất + đổi tên: sửa bảng trong file rồi chạy lại) → `t132_world_data.py` → `t134_world_rename.py` (áp bảng đổi tên lên dữ liệu sạch) → `t133_world_doc.py` → `t136_world_add.py` (thêm/nâng C2) → `t145_balance.py` (cân bằng cao tầng giữa nước; chạy trước t133) → `t135_map_build.py` (bản đồ nháp) → `t137_scope_relations.py` (phạm vi + quan hệ; 62 ngoại lệ đã chốt) → `t138_beast_zones_bigmap.py` (vùng yêu thú + bản đồ lớn).

## Việc tiếp
Duyệt bản đồ nháp (48 nút: đã thêm 9 nút đề xuất 40–48, 94/99 thế lực (94 + 5 C2 đề xuất) có nhà; toạ độ và tỉ lệ km vẫn là giả định; nút 06, 17, 23, 28, 30, 39 chưa có thế lực nhà) → bảng ánh xạ cảnh giới MVP → 19 nấc trong engine → thử số liệu bằng mô phỏng không giao diện.
- [38](38-mo-truyen-tong-tag-bi-bat-chuc-vu.md) — mỏ tự sinh, truyền tống, tag bị bắt, chức vụ đặc thù (2026-11-20)
- [39](39-thu-cuoi-an-than-bo-phu-chien-dau.md) — thú cưỡi, ẩn thân, bỏ phù tấn công (2026-11-20)
- [40](40-he-thong-nhiem-vu.md) — hệ thống nhiệm vụ thường xuyên: 6 loại (2026-11-20)
- [41](41-co-duyen.md) — cơ duyên lặp lại / không lặp lại + dữ liệu co_duyen.json (2026-11-20)
- [42](42-co-duyen-the-luc.md) — cơ duyên gắn thế lực nhỏ: 3 loại thành viên, vượt vùng A/B/C, 236 chuỗi cho 59 thế lực (2026-11-20)
- [43](43-muc-luc-co-duyen.md) — mục lục kiểm tra mọi cơ duyên (sinh bởi t167)
- [44](44-kiem-tra-gan-co-duyen.md) — kiểm tra khả thi gán cơ duyên lúc tạo ván (t168–t170)
- [45](45-co-duyen-cao-tang.md) — cơ duyên thế lực trung và lớn (C2, C1, C0): 23 mẫu, chia phe, thiếu chủ, thách đấu thủ lĩnh (2026-11-20)
- [46](46-viet-tay-trieu-dinh-dai-duc.md) — chuỗi viết tay đầu tiên: Triều Đình Đại Dực (5 chuỗi, có nhánh rẽ; t172)
- [47](47-viet-tay-huyen-anh-ve.md) — chuỗi viết tay: Huyền Ảnh Vệ & Ngân Hình Môn (6 chuỗi; t173, lib t172lib)
- [48](48-viet-tay-van-diep.md) — chuỗi viết tay: Hội Tù Trưởng Vạn Diệp (6 chuỗi; t174)
- [49](49-viet-tay-van-thuy.md) — chuỗi viết tay: Hội Đồng Thành Bang Vân Thủy (6 chuỗi; t175); doc 49 §0 giải thích C0 = tầng cao nhất cả thế giới, 8 thế lực
- [50](50-viet-tay-thiet-lan.md) — chuỗi viết tay: Vương Đình Đại Hãn, Thiết Lân (6 chuỗi; t176)
- [51](51-viet-tay-sa-da.md) — chuỗi viết tay: Sa Hoàng Minh Chủ Phủ, Sa Đà (6 chuỗi; t177)
- [52](52-viet-tay-tuyet-son.md) — chuỗi viết tay: Viện Tăng Già Tuyết Sơn (6 chuỗi; t178); §3 tuyến "mệnh lệnh" xuyên 5 nước
- [53](53-viet-tay-huyen-phu.md) — chuỗi viết tay: Huyền Phủ Võ Sĩ Đoàn, Phù Hải (6 chuỗi; t179); §5 tổng kết 47 chuỗi viết tay cho cả 8 thế lực C0
- [54](54-chuoi-menh-lenh.md) — chuỗi xuyên nước "Mệnh lệnh" (sự kiện thế giới, 46 bước; t180)
- [55](55-quy-tac-su-kien.md) — quy tắc sự kiện: nhóm loại trừ, từ chối, mô phỏng dừng ở lựa chọn, tag ẩn ky_uc, cực tính dấu ấn (t181)

- [56 Demo lát cắt dọc](56-demo-lat-cat-doc.md) — bản chạy được: bản đồ Đại Dực, 242 sự kiện, mô phỏng dừng ở lựa chọn

- [57](57-ban-do-con-ghi-chu.md) — bản đồ con bên trong nút: hiện trạng, đề xuất khuôn theo loại nút, việc tồn (đề xuất chưa duyệt)
