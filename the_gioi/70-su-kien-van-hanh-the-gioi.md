# Sự kiện vận hành của thế giới (đại hội, tông môn chiến, bí cảnh, cơ duyên toàn bản đồ) — 2026-11-21

> **[ĐỀ XUẤT thiết kế, chưa duyệt; số liệu để test].** Dữ liệu: `du_lieu/su_kien_the_gioi.json` (17 mẫu, từ vựng 24 hành động, ngân sách lịch, ràng buộc rút ra), `du_lieu/su_kien_the_gioi_mo_phong.json` (kết quả mô phỏng đầu kỳ). Sinh/kiểm: `tools/anh/t201_su_kien_the_gioi.py` (seed 201, chạy lại được, 14/14 kiểm tự động PASS sau khi chỉnh cơ chế, xem §8). **Chưa nối vào demo.**

## 1. Nguyên tắc (bám các điều đã chốt)
1. **NPC tự hành, không kịch bản cứng** (24, 33): sự kiện thế giới chỉ **thêm lựa chọn** vào bộ chọn hành động của NPC (ghi danh, đến xem, ra trận, vào bí cảnh, tranh đoạt...), chọn theo điểm ưu tiên `nền_tính_cách × áp_lực_tag × bối_cảnh`. Không NPC nào bị "buộc" tham gia, trừ chức vụ có nghĩa vụ (ví dụ Trấn Bắc Đại Tướng Quân điều quân).
2. **Người chơi công bằng như NPC** (29 §5.7): thấy tin theo **độ quen**, không có thông tin hệ thống; cùng luật ghi danh, nấc, vé, thù hận.
3. **Mô phỏng không bắt người chơi** (55 §3): tua nhanh dừng ở điểm lựa chọn (đến lượt đấu, chọn phe, vào/ra bí cảnh, chạy hay đánh). Sự kiện thế giới vẫn chạy khi người chơi vắng.
4. **Hai chế độ** (15 §8): chế độ thường chạy đủ cả nhóm (nguy hiểm vẫn có: tà phái, tranh giành), không áp lực thời gian; chế độ cốt truyện thêm hệ số theo đồng hồ đại kiếp (§6).
5. **Nơi chốn do sự kiện sinh theo cách đã chốt** (60): bí cảnh, di tích, cố đô là **khu dự trữ từ đầu ván**, vị trí chọn lúc tạo ván, ẩn đến khi đạt giai đoạn (ẩn → lộ khoá → chọn được); số lượng cố định mỗi ván.
6. **Không bảo vệ tuyệt đối** (24 §1): người nắm vật bị truy sát, người dân tản đi sinh băng, thế lực thua đổi chủ chứ không xoá; cao nhân ra tay là kết quả nổi lên, không kịch bản.

## 2. Vòng đời chung của một sự kiện thế giới
`Dự trữ` (từ lúc tạo ván: lịch, chủ thể, địa điểm, ô) → `Công bố` (tin lan theo độ quen; xuất hiện trong danh sách lựa chọn) → `Ghi danh / chuẩn bị` → `Diễn ra theo pha` (mỗi pha có **danh sách hành động cho NPC và cho người chơi**, thời lượng ngày, mức lộ tin) → `Kết thúc` (thưởng, hệ quả, tag ẩn `ky_uc:<mã>`, nhóm loại trừ vật độc nhất).

Mỗi mẫu khai: chủ thể (thế lực, liên minh, thiên nhiên, vật), lịch (số lần mỗi ván/năm, báo trước), điều kiện mở, địa điểm (loại khu + địa điểm con theo khuôn 59), pha, quy tắc tham gia (chỗ, nấc tối thiểu/tối đa, ưu tiên theo tag), cách giải quyết (NPC–NPC / người chơi), thưởng, hệ quả, chế độ (thường / cốt truyện / cả hai).

**24 hành động dùng chung** (từ vựng): ghi danh, xem, cổ vũ, đặt cược, thi đấu, tham chiến, chọn phe, hoà giải, hậu cần, hộ tống, dò thám, bảo vệ, rút lui, tiến vào, tranh đoạt, giữ vật, truy sát, bán tin, đấu giá, cứu trợ, điều tra/xử tội, thu hoạch, đứng ngoài trục lợi, canh giữ.

## 3. Danh mục 17 mẫu và ngân sách lịch (mỗi 365 ngày game)
| Nhóm | Mẫu | Lần/năm | Chỗ | Ý chính |
|---|---|---|---|---|
| Đại hội | **DH-01 Thiên Hạ Võ Lâm Đại Hội** | 1 (ván; chu kỳ 3 năm) | 64 | liên minh C0/C1 chủ trì; báo trước 40 ngày; danh hiệu + thần binh |
| | DH-02 Đại hội tỉ thí quốc gia | 7 | 32 | C0 mỗi nước; chọn đại diện/tuyển lính |
| | DH-03 Hội luận võ/đạo/kinh | 6 | 16 | C2 theo lĩnh vực; điểm, không giết; đổi công pháp bản môn hợp lệ |
| | DH-04 Võ quán tỉ thí địa phương | 24 | 8 | khu T2/T3; thử sức, kiếm bạc |
| | DH-05 Hội đấu giá thiên hạ | 4 | 40 | thương hội; người trúng vật bị theo dõi |
| Chiến tranh | **CT-01 Tông môn chiến** | 2–4 (đồng thời ≤ 3) | thành viên | căng thẳng → tối hậu thư → giao tranh → kết cục |
| | CT-02 Bang hội tranh địa bàn | 8–12 | băng | mỏ, bến, đường buôn |
| | CT-03 Biên chiến quốc gia | 1–3 | quân | Khuyết Môn, hải lộ, Tơ Lụa; theo mùa |
| | CT-04 Thanh trừng giang hồ | 1–2 | bất đối xứng | Huyền Ảnh Vệ/Huyền Phủ truy diệt thế lực bị coi là phản |
| Bí cảnh | **BC-01 Bí cảnh định kỳ** | 4–6 (≤ 3 mở cùng lúc) | 24 | thiên tượng mở 10–20 ngày; nấc 5–14; kẹt khi đóng cửa |
| | BC-02 Di tích cổ mở | 6–10 | 12 | vùng yêu thú có di tích (68), 5–10 ngày |
| | BC-03 Cố đô ngoài đại lục | 0–1 | 16 | chỉ chế độ cốt truyện, nấc ≥ 12 |
| Cơ duyên | **CD-01 Thần công/thần binh xuất thế** | 3–5 (≥ 40 ngày giữa hai lần) | tự do | 6 thần công vô chủ TC-11..16; tin lan, tranh đoạt, truy sát |
| | CD-02 Linh dược chín muồi | 8–12 | tự do | theo mùa, thú canh giữ |
| | CD-03 Truyền thừa cao nhân | 1–2 | 8 | chọn theo tâm tính, không theo sức mạnh |
| Biến động | BD-01 Thiên tai/dịch bệnh | 2–4 | vùng | cứu trợ, di cư, sinh băng |
| | BD-02 Đại lễ/tang lễ chấn động | 3–5 | khách | kế vị, liên minh; dễ phát sinh tập kích |

## 4. Thiết kế từng nhóm
### 4.1 Đại hội tỉ thí
- **Chia hạng theo cảnh giới** (5–8, 9–12, 13–15, 16–18): mỗi hạng một bảng loại trực tiếp; **chung kết** giữa các nhà vô địch hạng, hệ số nén mạnh hơn. Hai loại danh hiệu: danh hiệu **hạng** (nhiều người có cơ hội) và "Thiên hạ đệ nhất".
- Tỉ thí **không giết**; chết ngoài ý muốn ≤ 1–2% mỗi trận khi chênh lệch lớn (mô phỏng: ~0,03 người mỗi đại hội).
- Ghi danh: thế lực cử đại diện (không bắt buộc) + tự do qua vòng loại; NPC chọn theo tag (hiếu chiến, danh vọng, tham lam). Người chơi dự thật (trận thật theo hàng đợi, 24 §3); NPC–NPC giải quyết bằng công thức có phương sai (25 §11).
- Xung quanh đại hội có chợ, cá cược, đấu giá, tin; người thắng nhận thưởng và **ân oán** (thù hận khi gây thương nặng); chức vụ trống có thể do người thắng lấp (37 §3.1).

### 4.2 Tông môn chiến
- **Khởi phát bằng áp lực căng thẳng** giữa cặp thế lực (không kịch bản): `áp_lực += thù hận thế lực × a + tranh chấp tài nguyên/khu kề × b + cớ (giết đệ tử, cướp bí kíp, đại hội) × c − hoà giải × d`; vượt ngưỡng thì chuyển sang pha căng thẳng. Chức vụ cao có tag chủ chiến/chủ hoà làm lệch hệ số.
- **Pha:** căng thẳng (dò thám, kéo đồng minh, hoà giải) → tối hậu thư (chọn phe/rút lui) → giao tranh (trận quy mô lớn theo ngày: sức mạnh gộp theo cảnh giới, sĩ khí, cao thủ đầu lĩnh, **sự cố**: tướng bị hạ, tiếp viện, phản bội, thiếu lương) → kết cục.
- **Kết cục:** bên thua mất khu/chi đà (đổi chủ, 14a), chức vụ trống, đệ tử tản đi sinh băng tầng 5; thù hận mới lan sang người ngoài đã chọn phe; bên thắng kiệt quệ.
- **Người chơi:** làm lính, hậu cần/hộ tống, dò thám/bán tin, hoà giải, chọn phe, hoặc đứng ngoài trục lợi; nhận trận thật ở vùng chiến (36 §5.3). Biên chiến quốc gia dùng cùng khung, quy mô nước.

### 4.3 Bí cảnh
- Là **khu do sự kiện sinh** (60): ô dự trữ ngoài bản đồ lớn hoặc cửa ẩn gắn vào khu thật; có **nhiều tầng** (khuôn vùng yêu thú mở rộng: vùng ngoài, vùng sâu, di tích), **vé/giới hạn nấc/số người**, **thời hạn**; người chưa ra khi cửa đóng bị **kẹt** (tử vong hoặc mất vật); bí cảnh đóng rồi khu biến mất.
- Vật độc nhất mỗi bí cảnh (nhóm loại trừ `BC-VAT`); sau khi ra, người nắm vật bị truy sát (pha "sau bí cảnh").
- Biết cửa theo độ quen; BC-02 neo vào vùng thú có di tích; BC-03 cố đô gắn cốt truyện đại kiếp.

### 4.4 Cơ duyên toàn bản đồ
- **Tin lan** qua bán tin và độ quen: vật thần thoại lan nhanh (mô phỏng: 0,25 xác suất kể mỗi liên hệ mỗi ngày → ~25% dân biết sau 10 ngày), tin thường lan chậm (~1%).
- **Tranh đoạt:** NPC tham lam/hiếu chiến theo đuổi; **trần 40 NPC** theo đuổi mỗi cơ duyên để không nuốt cả mô phỏng; người nắm vật hiển thị khi dùng; người thua có thể xin dâng và tự phế (27 §2c); **không có cơ chế huỷ công pháp**; tối đa 3 NPC nắm thần công, người chơi không tính.
- Nguồn tin chéo: đấu giá, bí cảnh, chiến tranh (thần binh lộ ra giữa trận) mở thêm cơ duyên.

### 4.5 Biến động
Thiên tai/dịch bệnh và đại lễ/tang lễ làm "nền" cho sự kiện địa phương (68 §3: thuế mùa, người lạ, chợ phiên) và tạo cớ cho chiến tranh, kế vị.

## 5. Tích hợp với hệ đã có
- **Bộ chọn hành động NPC (33 §2):** thêm lựa chọn của sự kiện đang công bố; áp lực tag giảm khi dùng; NPC thân phận 2 hành động/ngày, tự do 1.
- **Chức vụ/kế vị/thách đấu (37):** thắng đại hội hoặc lập công chiến tranh dẫn tới đề nghị chức vụ; chết thì kế vị; cooldown thách đấu 7 ngày vẫn áp.
- **Khu và địa điểm (59–62, 68):** mỗi mẫu dùng địa điểm con có sẵn (Luận Kiếm Đài, đấu giá, Khuyết Môn Quan, vùng sâu...).
- **Thế lực, quan hệ (02a, 17a):** nguồn thù hận cho chiến tranh; phe đại kiếp ảnh hưởng chọn phe.
- **Tag/dấu ấn (28, 41 §11):** `ky_uc:<mã>`; hành vi trong sự kiện sinh dấu ấn đạo đức (hộ tống, bỏ rơi, giết kẻ chạy...).

## 6. Hai chế độ và đồng hồ đại kiếp
Chế độ thường: ngân sách §3 giữ nguyên, không BC-03, không leo thang. Chế độ cốt truyện (pha P0–P4, 15 §3): **P1** bật BC-03 và tăng CD-03/CD-01; **P2** tăng CT-01/CT-04 (huyết tẩy tạo thù hận), giảm DH-02/DH-03 (thế lực lo phòng thủ); **P3** CT-03 thành chiến dịch quy mô nước, đại hội bị huỷ ở nước bị thôn tính; **P4** chỉ còn bí cảnh/cửa lên và cơ duyên cuối. (Hệ số cụ thể chờ test.)

## 7. Tải lên mô phỏng
Mỗi 365 ngày, sự kiện thế giới dùng ước **~4,2% ngày-NPC** (11.395 / 273.020 với 748 NPC), mục tiêu tối đa 8%. Hai chốt giữ tải thấp: **trần 40 NPC theo đuổi mỗi cơ duyên**; người tham dự thật chỉ tính theo `min(ứng viên, chỗ)`, khán giả chỉ cộng một phần của khu.

## 8. Kết quả mô phỏng đầu kỳ (trung thực: lần chạy đầu thất bại, phải đổi cơ chế)
Quần thể 748 NPC giả lập (62% nấc 1–6, 26% nấc 7–11, 9,5% nấc 12–15, 2,5% nấc 16–18; tag theo 9 tính cách), seed 201.

| Hạng mục | Lần chạy đầu (cơ chế thô) | Sau khi chỉnh | Chỉnh gì |
|---|---|---|---|
| Đại hội thiên hạ | người mạnh nhất thắng **75%**, top 4 thắng 99%, nấc ≤ 11 không bao giờ thắng: nhàm | người mạnh nhất toàn đại hội thắng **39%**; trong hạng 5-8: 22%, 9-12: 10%, 13-15: 28%, 16-18: 54% | hệ số cảnh giới (1→100.000) quá dốc: **chia hạng + nén hệ số (số mũ 0,4) + nhiễu**, chung kết nén mạnh hơn (0,22) |
| Chiến tranh | bên yếu thắng **2%**, quá định đoạn | cân sức (< 1,5 lần) yếu thắng **39,5%**; chênh 1,5–3 lần **17,5%**; chênh > 3 lần **3,3%**; kéo dài 13 ngày, NPC chết 0,93/cuộc | thêm sĩ khí, cao thủ đầu lĩnh, **sự cố** (tướng hạ, tiếp viện, phản bội, thiếu lương); đánh giá theo tỉ lệ sức mạnh |
| Cơ duyên | tin lan **3%** dân sau 10 ngày: chẳng ai biết | thần thoại 25%, tin thường 1% | xác suất truyền 0,25 cho vật thần thoại; trần 40 người theo đuổi |
| Bí cảnh | — | lấp đầy 100% (24 chỗ), tử vong 43%, người giữ vật nấc ~12 | giữ nguyên |
| Tải | 10,2% ngày-NPC (> 8%) | 4,2% | giảm DH-04 (48 → 24), trần theo đuổi, đếm người tham dự thật |

**Lưu ý trung thực:** các ngưỡng "đạt" do mình tự đặt; một ngưỡng được nới lúc chỉnh (người mạnh nhất mỗi hạng thắng từ 15–50% xuống 8–60% vì hạng đông người khó đoán hơn). Quần thể NPC giả lập chưa gắn thế lực, địa lý, thù hận thật; chiến tranh dùng quân số thế lực từ `ho_so_the_luc.json` ghép cặp ngẫu nhiên (cặp chênh quân số > 8 lần bị bỏ).

## 9. Cần bạn chốt
1. **Tỉ thí có được giết không?** Đề xuất: không (chết ngoài ý muốn ≤ 2%), người thua có thể bị thương nặng; có thêm "tỉ thí sinh tử" tự nguyện không?
2. **Danh hiệu theo hạng + danh hiệu thiên hạ** (4 hạng cảnh giới) có hợp không, hay muốn một bảng duy nhất?
3. **Người chơi có thể chủ trì** đại hội/chiến tranh (khi làm đến chức vụ phù hợp) hay chỉ tham dự? (37, 21)
4. **Mức "nổi lên" so với kịch bản:** chiến tranh khởi phát hoàn toàn từ áp lực tích tụ, hay có vài mốc cố định (Khuyết Môn mùa đông) bắt buộc mỗi ván?
5. **Bí cảnh có số người tối đa cứng** hay mềm? Người chơi được giữ chỗ không?
6. **Ngân sách tần suất** ở §3 (ván khoảng 1–2 năm game) có hợp nhịp bạn muốn không.
7. Hệ số theo pha đại kiếp (§6) chỉ là hướng.

## 10. Bước làm kế
(a) Scheduler thế giới trong demo + **một đại hội (DH-04) và một chiến tranh (CT-02)** chạy thật với 748 NPC; (b) bí cảnh BC-01 instance bằng khu dự trữ (60); (c) CD-01 với 6 thần công vô chủ; (d) sau khi chốt §9 thì viết các chuỗi viết tay cho DH-01 và CT-01 giữa các thế lực lớn.

## 11. ĐÃ CHỐT (2026-11-21) — trả lời §9
1. **Tỉ thí không có chết**, thay vào đó chỉ có thua/bị thương (không có tỉ thí sinh tử). Bỏ tham số "chết ngoài ý muốn ≤ 2%": cần sửa mô phỏng t201 và mô hình thương tích (bị thương nặng là kết cục tối đa).
2. **Danh hiệu theo hạng cảnh giới**; khi người giữ vượt hạng thì mất danh hiệu hạng đó (vẫn giữ các danh hiệu hạng đã đạt khi còn trong hạng); **một người có thể sở hữu nhiều danh hiệu** (nhiều hạng, nhiều giải). Không có bảng duy nhất.
3. **Người chơi có thể chủ trì** (khi đủ chức vụ) đại hội/chiến tranh; **không tham gia vẫn có thể quan chiến** (chế độ khán giả: xem diễn biến, nhận tin, không ảnh hưởng kết quả).
4. **Chiến tranh khởi phát từ áp lực tích tụ**, không có mốc cố định bắt buộc. Khi áp lực vượt ngưỡng bùng nổ thì **tuyên chiến, cách 3 ngày** mới giao tranh (cửa sổ phản ứng cho người chơi và NPC).
5. **Bí cảnh có số người tối đa cứng.** Quy trình: xuất hiện, **3 ngày** chờ bắt đầu; đến theo thứ tự để có **tư cách** (suất); người chưa có suất **khiêu chiến người đang có tư cách để đoạt suất**; đến giờ thì **chọn tiến vào** và mở các vùng chi tiết bên trong, hoặc mở **một thế giới bên trong** (chọn các điểm, mỗi điểm có khu vực nhỏ hơn và hành động). Cần: cơ chế khiêu chiến đoạt suất (dùng hệ tỉ thí, không chết), thế giới bên trong dùng lại cấu trúc khu → địa điểm → hành động.
6. **Tần suất chưa chốt.** Hiện người chơi chạy theo 24 giờ/ngày; dự kiến **tăng thời gian tiêu hao của hành động** (dẫn tiêu, tu luyện cao cấp, thời gian trong bí cảnh) vì một ngày khó xảy ra nhiều việc. Gác việc **giãn cách thời gian** để tính sau.
7. **Hệ số theo pha đại kiếp chỉ là hướng**: mục tiêu là tạo **thù địch lớn giữa các thế lực**, đẩy xung đột mạnh (ưu tiên tăng áp lực va chạm hơn là cân bằng).
8. **Bí cảnh có thể chết** (chốt 2026-11-21). Mô phỏng bí cảnh chạy **giống các sự kiện khác**: NPC tự chọn hành động theo bộ chọn hành động (từ vựng doc 70 §2), còn **lựa chọn quan trọng thì người chơi tự chọn** (mô phỏng dừng hỏi ở mọi lựa chọn, doc 55). Tỉ lệ chết hiện mô phỏng ≈ 43% (t201) là mức tham chiếu, cần chỉnh theo hạng cảnh giới và hạng bí cảnh sau.
