# Phân tích: đưa logic game vào UI "chơi chỉ bằng màn hình bản đồ"

Ngày 2026-11-18. Mục tiêu: người chơi điều khiển toàn bộ game trên MỘT màn hình (cảnh bản đồ / bên trong địa điểm), không phải chuyển tab và đọc từng thẻ chữ. Đây là bản phân tích, chưa viết mã.

**Phạm vi đã đọc:** `game/map-data.js`, `game/map-ui.js` (đủ); `game/index.html` (các hàm render, hộp thoại, tab); danh sách API và hành động của `game/engine.js` (321 KB, chỉ xem qua API chứ không đọc hết); `HUONG-DAN-TIEP-TUC.md`. Chưa đọc kỹ từng luật trong engine.

## 1. Hiện trạng (đã xác nhận)

| Thành phần | Có gì |
|---|---|
| Engine (`engine.js`) | Chạy độc lập (UMD): `newGame, listActions, doAction, resolvePending, runSim, endDay, interactMenu, peopleHere, travelInfo, npcWhere...`. **66 hành động**, 13 địa điểm, 29 NPC, 3 xuất thân, 11 kết cục |
| Bản đồ (`map-ui.js`) | Bản đồ lớn và bản đồ trong thành, bấm công trình để đi, vào trong thấy token NPC loại 1–3 (loại 4 là danh sách), mở khóa địa điểm, nút Phóng to |
| Giao diện (`index.html`) | Vẫn là giao diện thẻ chữ: tab "Hôm nay" gồm bản đồ + 6 thẻ chữ (đồng hồ, phát lực, người ở đây, điểm bí mật, việc ở đây, đi đâu); **6 tab khác** (Nhân vật, Mô phỏng, Thị trường, Thế giới, Quan hệ, Nhật ký); **7 cửa sổ** (nói chuyện, chuyện xảy ra, thông báo ngày, đi đường, nghịch chuyển, kết thúc, hướng dẫn) |

**Kết luận chính:** bản đồ hiện chỉ là lớp điều hướng. Mọi hành động thật (làm việc, mua bán, mô phỏng, tu luyện, học công pháp...) vẫn đi qua các thẻ chữ phía dưới và các tab. Muốn "chỉ điều khiển màn hình đó" thì phải kéo từng hệ thống vào cảnh.

## 2. Hành động theo địa điểm (nguồn để gắn lên cảnh)

| Địa điểm | Hành động (\* = cần chọn NPC) |
|---|---|
| nha | luyện công, điều tức, nghỉ qua đêm, đột phá, cầm vũ khí, tự học, tham ngộ, quên công pháp, thỉnh giáo, nói chuyện, 9 tương tác NPC (phiếm, tặng, tỉ thí, xin, trộm, bí mật, chế giễu, tấn công, mua)\* |
| cho | làm thuê, mua đan, buôn hàng, hộ tống, ghé chợ\*, mua bí tịch |
| vo_quan | thử thách, học võ, tỉ thí, dạy võ |
| y_quan | phụ y, kết duyên, trị bệnh |
| lo_ren | thợ rèn, rèn vũ khí, khách lò rèn, đổi loại |
| mo / rung / trai | đào mỏ / săn thú, thăm trại / tập kích, quy phục, học công pháp trại |
| mieu | xin ăn, Cái Bang, tìm kho |
| nha_mon | hối lộ, thăm nha môn, nhập nha môn, tuần tra, cảnh báo, vạch trần, quyên góp |
| tuu_lau | nghe ngóng, kết giao/nghĩa, bái sư, giúp việc, học thầy, bán tin, vay/trả bạc, gặp gỡ, điều tra |
| trieu_phu / cong_thanh | dự yến / rời thành |

Trạng thái người chơi: đồng hồ 24 giờ (6:00 dậy, 22:00 tự ngủ), tâm lực, thể lực, HP, bạc, khí vận, đạo tâm, mức bị chú ý, cảnh giới/tiểu cảnh giới, 4 ô công pháp, vũ khí, túi đồ, danh tiếng theo thế lực.

## 3. Những phần cần bổ sung

### A. Kiến trúc màn hình (nền tảng, làm trước)
1. **Khung một màn hình:** thanh trạng thái cố định (ngày, giờ, bạc, thanh HP, tâm lực, thể lực; chip khí vận, đạo tâm, mức chú ý), vùng cảnh ở giữa, **bảng ngữ cảnh** theo cảnh hiện tại (việc làm được ở đây, người ở đây), và nút mở ngăn kéo (Nhân vật, Túi đồ, Công pháp, Sổ thiên cơ, Quan hệ, Thị trường, Mô phỏng, Nhật ký, Nghịch chuyển).
2. **Bỏ tab, đổi thành ngăn kéo hoặc lớp phủ** mở từ thanh trạng thái hoặc từ vật thể trong cảnh. Tab hiện có không bỏ logic, chỉ đổi cách mở.
3. **Bố cục cho điện thoại trước** (tap lớn, không cuộn ngang), vì game hướng point and click.
4. **Tách `index.html` (116 KB) thành module:** thanh trạng thái, cảnh, bảng ngữ cảnh, ngăn kéo, hộp thoại, bộ vẽ chân dung. Hiện mọi thứ nằm trong một file nên khó sửa.

### B. Gắn hành động lên cảnh (khoảng cách lớn nhất)
5. **Dữ liệu "vật thể tương tác" cho từng cảnh bên trong** (13 địa điểm): mỗi hành động trong bảng ở mục 2 gắn vào một vật thể trên ảnh `in_<id>.png` (quầy hàng, bàn trọng tài, lò rèn, bàn thuốc...), kèm toạ độ, biểu tượng, nhãn. **Chưa có file dữ liệu này.** Cần quyết định: dùng vật thể bấm được trên ảnh, hay thanh hành động (action dock) ở cạnh cảnh. Đề xuất hybrid: vật thể cho việc đặc trưng của nơi đó, dock cho việc chung (nghỉ, luyện công, điều tức).
6. **Hành động chung ở mọi nơi** (điều tức, luyện công, nghỉ, tự học...): hiện thuộc `nha` nhưng người chơi muốn làm ở nơi khác. Cần quy tắc rõ: dock "Bản thân" luôn có, hiện theo `listActions`.
7. **Hành động có tham số** (chọn món hàng, chọn công pháp, nhập số lượng mua): hiện là ô chọn, ô số trong thẻ. Cần cửa sổ nhỏ nổi ngay trên vật thể.
8. **Lý do bị khoá** (`it.why`): hiện tooltip chữ. Cần hiển thị trực quan (vật thể mờ, biểu tượng khóa, nhãn lý do).

### C. Thời gian và di chuyển
9. **Đồng hồ trong cảnh:** đổi tông màu ảnh nền theo giờ (sáng, trưa, chiều, tối), thanh tiến độ khi làm việc (việc tốn từ vài phút đến cả buổi), hiệu ứng qua ngày.
10. **Di chuyển có hình:** hiện bấm công trình thì mở hộp chọn đi bộ hoặc xe ngựa. Cần token nhân vật chạy dọc đường đã vẽ, thời gian đi hiện trên đường. Đường nối đã có trong `map-data.js`.
11. **NPC đi lại theo buổi** (`npcWhere`): token xuất hiện hoặc biến mất theo giờ; hiện chỉ cập nhật khi vẽ lại.
12. **Thông báo qua ngày** (`makeNotice`): cần chuyển thành màn chuyển ngày gọn thay vì cửa sổ chữ dài.

### D. Chân dung nhân vật vào game (liên kết với phần đã làm)
13. **Thông số ngoại hình cho NPC.** `data.js` chưa có giới, tuổi, dạng người, dáng mặt, màu tóc, màu da, kiểu thế lực. Cần trường `look` cho từng NPC, hoặc sinh theo hạt giống từ (thế lực, thân phận, giới, tuổi, dạng người) đã có trong bảng đăng ký. NPC loại 1–3 vẽ riêng, loại 4 sinh ngẫu nhiên có cố định theo ID.
14. **Bộ vẽ chân dung trong game** (`portrait.js`): lắp lớp mặt, skin, mắt/mày/mũi/miệng, tóc sau/trước, trang phục, trang sức theo thứ tự lớp đã chốt, tỉ lệ đầu (`head_scale`), điểm neo, đổi màu. Logic hiện nằm trong `tools/anh/web/index.html`, cần tách thành thư viện dùng chung.
15. **Đường xuất tài nguyên:** DB → `game/art/portrait/` chỉ gồm ảnh đang dùng, kèm JSON công thức, ảnh nén. Hiện có hơn 700 trang phục, hàng trăm chi tiết, 32 mặt; không nên đưa nguyên vào game.
16. **Nhân vật chính:** màn tạo nhân vật (chọn giới, mặt, tóc, thân hình) ngay sau chọn xuất thân; chưa có. Ảnh đại diện nằm ở thanh trạng thái và mở được trang nhân vật.
17. **Tóc và trang phục còn thiếu cho vài dạng:** tóc trước/sau mới chỉ có cho nữ trưởng thành; mặt thiếu niên, trẻ em, lão chưa có tóc phù hợp, chưa kiểm ghép mắt mũi miệng trên mặt mới.

### E. Hội thoại và tương tác
18. **Hộp nói chuyện kiểu visual novel:** chân dung lớn, tên, tâm trạng (hảo cảm, tin tưởng, sợ), lời thoại; lựa chọn (`interactMenu`) hiện đang là danh sách nút chữ dài kèm xác nhận rủi ro.
19. **Chuyện xảy ra** (`S.pending`, nhiều loại: mối nguy, kỳ ngộ xấu, âm mưu): hiện chỉ có chữ và nút. Cần cảnh minh hoạ và nhận diện loại sự kiện. Thư viện cảnh kỳ ngộ dùng chung (sơn dầu nét đậm, bóng lướt qua) **chưa vẽ**.
20. **Chiến đấu tự động:** hiện là kết quả chữ. Cần màn xem trận: hai chân dung, thanh HP, nhật ký phát lại nhanh, kết quả.

### F. Mô phỏng (visual novel)
21. **Cảnh mô phỏng:** `runSim` trả về báo cáo chữ. Cần dựng thành chuỗi cảnh: chọn hướng đi, xem diễn biến theo cảnh (chân dung, nền, hộp thoại), chọn một phần thưởng. Cần khuôn mẫu cảnh theo loại sự kiện. Đây là phần nặng và phụ thuộc thư viện cảnh ở mục 19.

### G. Các hệ thống phụ trong ngăn kéo
22. Nhân vật (chỉ số, đột phá, ô công pháp, học công pháp); Túi đồ (đan dược tự dùng, tặng quà); Thị trường (giá, hạn mức, đầu cơ); Sổ thiên cơ (tin hiện tại, đã qua, log mô phỏng); Quan hệ và Thế giới; Thành phòng (`defHtml`); Nghịch chuyển (điểm lưu mỗi ngày, tốn lượt). Cần thiết kế lại từng cái cho ngăn kéo, nhưng logic engine giữ nguyên.
23. **Thông tin lên bản đồ:** điểm bí mật (`stashHere`), nơi săn thú, nơi có việc gấp, mối nguy đã biết nhờ mô phỏng; hiện chỉ hiện trong thẻ chữ. Nên có huy hiệu trên công trình, đường bị cảnh báo.
24. **Tìm một người** (`findNpc`): chọn NPC rồi đi tới chỗ họ; cần chuyển thành danh sách ở ngăn kéo Quan hệ, bấm là đi.

### H. Mở khóa, nhịp truyện và kết cục
25. **Mở khóa theo sự kiện** (hiện chỉ theo đã tới và ngày): cần gắn với tin từ mô phỏng và biến cố.
26. **Sự kiện công thành** (ngày 24–30) và **11 kết cục:** cần màn đặc biệt (thành phòng, trận, kết cục có ảnh), không dùng cửa sổ chữ chung.
27. **Hướng dẫn trong game:** `showHelp` là danh sách chữ dài, cần hướng dẫn theo ngữ cảnh khi gặp lần đầu.

### I. Kỹ thuật và dữ liệu
28. **Phân loại NPC** (`tier`) mới suy ra trong `map-data.js`; cần thêm `tier` vào dữ liệu NPC và luật chết, tấn công theo loại (đã ghi trong `TODO.md`).
29. **Hợp đồng giữa engine và UI:** engine trả chữ (`S.report.lines`), UI phải đoán. Cần sự kiện có cấu trúc (loại, nhân vật, địa điểm, vật phẩm) để làm hiệu ứng. Không đổi luật, chỉ thêm đầu ra.
30. **Kiểm thử:** có bot kiểm cân bằng cho engine (`tools/*.js`), chưa có kiểm thử UI. Cần một bộ chạy tự động qua trình duyệt cho luồng cơ bản (mở ván, đi, làm việc, qua ngày, mô phỏng).
31. **Hiệu năng:** ghép lớp ảnh theo thời gian thực cho nhiều NPC; cần vẽ ra canvas một lần rồi lưu bộ nhớ đệm.
32. **Lưu trữ:** lưu nhân vật chính (ngoại hình) và công thức NPC ngẫu nhiên vào trạng thái lưu để ván tải lại không đổi mặt.

## 4. Thứ tự đề xuất

| Giai đoạn | Nội dung | Mục |
|---|---|---|
| 0 | Chốt các quyết định ở mục 5 | |
| 1 | **Khung một màn hình** (thanh trạng thái, bảng ngữ cảnh, ngăn kéo), gắn đủ 66 hành động qua dock và vật thể, di chuyển có hình, đồng hồ trong cảnh. Dùng chân dung giữ chỗ (chữ cái) như hiện tại | 1–12, 22–24, 29 |
| 2 | **Chân dung vào game:** thông số ngoại hình, bộ vẽ, xuất tài nguyên, tạo nhân vật, hộp nói chuyện VN | 13–18, 31–32 |
| 3 | **Sự kiện, mô phỏng, trận đấu, kết cục** có cảnh | 19–21, 25–27 |
| 4 | Nội dung nghệ thuật còn thiếu (kỳ ngộ, chân dung NPC loại 1–3, tóc cho dạng khác, biểu tượng) và kiểm thử UI | 17, 30 |

Giai đoạn 1 chạy được mà không cần ảnh mới, nên là bước hợp lý để thử cảm giác chơi trước khi đầu tư nghệ thuật.

## 5. Cần bạn quyết định trước khi làm

1. **Hành động đặt ở đâu trong cảnh:** vật thể bấm được trên ảnh (đẹp, nhưng phải đặt toạ độ cho 13 cảnh × nhiều hành động), thanh hành động bên cạnh (nhanh, ít đẹp), hay kết hợp (đề xuất).
2. **Chân dung chạy lúc nào:** ghép trực tiếp lúc chơi (linh hoạt, cần cho NPC vãng lai sinh ngẫu nhiên) hay xuất sẵn mỗi NPC một ảnh (đơn giản, chỉ hợp NPC cố định). Đề xuất ghép trực tiếp có bộ nhớ đệm.
3. **Mô phỏng:** giữ dạng chữ tóm tắt ở giai đoạn 1, hay làm luôn dạng cảnh (cần thư viện cảnh, nặng)? Đề xuất giữ chữ ở giai đoạn 1.
4. **Điện thoại hay máy tính là chính?** Quyết định cỡ tap và bố cục.
5. **Tab hiện tại:** giữ lại bản giao diện cũ làm bản "chế độ nhà phát triển" song song (đã có `backup/ban-text-truoc-map/`), hay thay hẳn?

## 6. Rủi ro

- `index.html` đang ghép chuỗi HTML ở mọi nơi; đổi sang khung mới dễ gãy luồng cũ. Nên giữ nguyên engine, dựng khung mới song song rồi chuyển từng thẻ.
- Số hành động theo địa điểm không đều (tửu lầu 11, nhà 20, mỏ 1). Nếu dùng vật thể thì cảnh ít hành động sẽ trống, cảnh nhiều thì chật.
- Chân dung NPC ngẫu nhiên phụ thuộc kho chi tiết đã duyệt: mắt mày mũi miệng đã chốt, nhưng tóc, trang sức, trang trí và 32 mặt mới đều `pending`.
