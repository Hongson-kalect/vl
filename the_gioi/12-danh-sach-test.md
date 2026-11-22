# Danh sách test (cập nhật liên tục)

> **Cập nhật 2026-11-21:** đã **bỏ lớp thôn ẩn sinh sẵn** (37 §4, 38; xoá `thon_an_uoc`/`thon_an_tong` khỏi dữ liệu). Chỗ nào dưới đây nói về thôn ẩn là bản cũ; chỉ còn chuỗi cơ duyên `KD-N11` sinh thôn khi gặp sự kiện.

**Quy ước:** mỗi test có mã, mục tiêu, cách đo, tiêu chí đạt (**tham khảo, chỉnh sau khi đo**), ưu tiên (P1 làm ngay khi dựng, P2 sau, P3 cuối), trạng thái. Khi làm xong test: đổi trạng thái, ghi ngày và kết quả ở "Nhật ký" cuối file; khi có điều mới cần thử: thêm dòng. Các kiểm tra tĩnh (nhóm S) chạy tự động bằng `python tools/anh/t142_world_checks.py`, kết quả ở [12a-ket-qua-kiem-tra-tu-dong.md](12a-ket-qua-kiem-tra-tu-dong.md).

Trạng thái: ⬜ chưa làm · 🔄 đang làm · ✅ đạt · ❌ không đạt (cần sửa) · ⚠️ đạt một phần / cần quyết.

## A. Kiểm tra tĩnh dữ liệu (tự động, chạy mỗi lần đổi dữ liệu) — P1
Toàn bộ nằm ở `12a` (S01–S26): JSON đọc được, id/tên không trùng, đồ thị liên thông, thế lực có nút, cha–con hợp lệ, nấc trong trần tầng, chức vụ nhất quán, nút có chủ, vùng yêu thú có vị trí, phân bố nút theo dân số, có khu cho nấc thấp…
**Hiện tại:** PASS 17, WARN 7, FAIL 2 (xem `12a`). Hai FAIL là hai test thiết kế ở nhóm B.

## B. Phân bố sức mạnh và địa lý (theo ý "như phân bố dân số")
| Mã | Mục tiêu | Cách đo | Tiêu chí đạt | Ưu tiên | Trạng thái |
|---|---|---|---|---|---|
| B01 | Có **lớp thấp** (thị trấn, làng) ở mọi nước để người chơi phát triển nấc 1–5 | số khu có "tương đối an toàn từ ≤ nấc 6" mỗi nước | ≥ 3 khu mỗi nước, tổng ≥ 25% khu | P1 | ⚠️ Đại Dực đạt (S30, 135 khu an toàn ở nấc 11; 100 ở nấc 5), 6 nước còn lại ❌ (S17, S18) |
| B02 | Sức mạnh phân bố như dân số (hình tháp: đông ở thấp, ít ở cao) | histogram nấc của NPC sinh ra (cấp 6–7 theo phạm vi ảnh hưởng) | ≥ 70% ở nấc 1–4, ≤ 1% ở nấc ≥ 15 | P1 | ⬜ |
| B03 | Số khu mỗi nước tỉ lệ với dân số | tỉ số khu/dân số mỗi nước | trong 0,67–1,5 | P2 | ⚠️ (S16: Tuyết Sơn 3,2×; Đại Dực 0,66×) |
| B04 | Mỗi nước có kinh thành + vài thành phố + nhiều thị trấn/làng (xếp theo cỡ) | số khu theo cỡ | tháp cỡ (1 / 3–6 / 10–20 / nhiều) | P1 | ⬜ (hiện chỉ có "nút lớn") |
| B05 | Có điểm hẻo lánh rải rác ở mọi nước | số khu có ít thế lực mạnh | ≥ 2 mỗi nước | P2 | ⬜ |
| B06 | Khu nguy hiểm đóng vai "thành phố" (tập trung sức mạnh), không phải ngẫu nhiên | tương quan nguy hiểm–số thế lực mạnh | rõ rệt (r > 0,5) | P2 | ⬜ |
| B07 | Không còn nút nào "bỏ phí" (luôn quá dễ hoặc luôn quá nguy) | nấc an toàn của từng nút | mỗi nút có dải "nguy hiểm vừa" ≥ 3 nấc | P2 | ⬜ |
| B08 | Nấc cao (≥ 16) vẫn có chỗ nguy hiểm (không chỉ do thù hận) | số nút nguy hiểm ở nấc 16–18 | ≥ 5 | P2 | ✅ (5 nút; S19) |
| B09 | Phân đà: sức mạnh phân đà tỉ lệ với địa tầng nơi đóng quân × hợp địa | so nấc/quân số phân đà theo T1…T4 | phân đà T1 mạnh hơn T3 ≥ 2× cho cùng thế lực; hợp địa đúng chiều | P1 | ⬜ (đã có dữ liệu `phan_da.json`) |
| B10 | Chỉ tiêu số khu **có tên** T3/T4 theo dân số (trong game: T3 ≈ 0,5×dân, T4 ≈ 1,2×dân; phần còn lại là thôn ẩn) | đếm khu có tên | trong ±20% chỉ tiêu trong game | P1 | ⚠️ Đại Dực đạt (S27); 6 nước còn lại chưa có T3/T4 |
| B11 | Mỗi khu có đúng 1 chủ khu và ≤ 6 thế lực nhỏ | kiểm tra dữ liệu khu | đúng | P2 | ⬜ |
| B12 | Phân loại T1/T2/KDB của 48 nút có hợp lý | duyệt tay + đối chiếu chủ nút | người chơi duyệt | P2 | ⬜ |
| B13 | **Cân bằng cao tầng giữa các nước:** số thủ lĩnh nấc ≥ 16 và số C1 đặt nhà mỗi nước tương đương nhau (nước cùng tồn tại) | đếm theo nước | chênh mỗi nước 3–4 Đại Tông Sư quốc gia (Đại Dực ≤ 5), mỗi nước đặt nhà 1–2 C1 | P1 | ✅ (S34, S35: Đại Tông Sư quốc gia Đại Dực 4, Vân Thủy 4, Tuyết Sơn 4, các nước còn lại 3; C1 đặt nhà 1–2 mỗi nước). Quy ước: C1 có thủ lĩnh trùng Đại Tông Sư bảng quốc gia (`dts_quoc_gia`: Thiên Nhĩ Các, Cửu Châu Thương Minh, Thiên Lang Minh) tính vào nước nhà |
| B14 | Chi đà/điểm liên lạc của thế lực lớn **không áp đảo chủ khu** ở khu nhỏ | so nấc đà chủ với nấc chủ khu | ≤ 25% khu có chi đà mạnh hơn chủ khu | P1 | ✅ (S32). Sửa: trần đà chủ T2 13 / T3 9 / T4 5 và không vượt nấc chủ khu |
| B15 | Phân bố nấc "an toàn tương đối từ" của khu nhỏ trơn, không dồn cục | histogram | ở nấc ≥ 3 không nấc nào chứa > 25% số khu (nấc 1–2 đông là chủ ý) | P2 | ✅ (S33, tiêu chí chỉnh: ở nấc ≥ 3 không nấc nào > 25%; dồn ở nấc 1–2 là chủ ý vì hình tháp) |
| B16 | **Vai trò trấn đa dạng:** quota loại chủ khu cho trấn; không loại nào > 40% | đếm loại chủ khu T3 | ít nhất 5 loại; không loại > 40% | P2 | ❌ (Đại Dực: gia tộc 5/12 = 42%, chỉ 4 loại) |
| B17 | Sau đại kiếp còn trấn độc lập/kháng cự cho nấc 6–11 ở mỗi nước lớn | đếm trấn không bị thôn tính cuối đồng hồ | ≥ 2 mỗi nước lớn | P1 | ❌ (Đại Dực: 0; 2 được bảo vệ nhưng do ẩn thế) |

## C. Mô phỏng không giao diện (headless)
| Mã | Mục tiêu | Cách đo | Tiêu chí đạt | Ưu tiên | Trạng thái |
|---|---|---|---|---|---|
| C01 | **Đi từ nấc 1→19 trên giấy**: khu nào mở ở nấc nào; khoảng trống | bảng nấc × số khu theo dải | không có đoạn 3 nấc liên tiếp thiếu khu "nguy hiểm vừa" | P1 | ⚠️ (đã có bảng thô, `11` mục 4; kết quả: nấc 1–5 trống) |
| C02 | Nhịp tăng nấc thật: thời gian (năm game) để lên mỗi đại cảnh giới | chạy N ván bot, đo năm/nấc | 1–2 năm/ván nhưng mỗi ván lên ≥ 1 đại cảnh giới? (chưa chốt) | P1 | ⬜ |
| C03 | Kinh tế: Bạc vào–ra, giá mô phỏng so với thu nhập | bot sống 5 năm; đo số lần mô phỏng mua được | người chơi bình thường mô phỏng được ≥ 1 lần/tháng ở cấp 1–2 | P1 | ⬜ |
| C04 | Thù hận: thời gian leo từ cấp 1 lên 6 theo bảng điểm hành vi | script hành vi cố định | cấp 5–6 chỉ đạt sau nhiều hành vi nặng, không sau 1 lần | P1 | ⬜ (chưa có bảng điểm hành vi) |
| C05 | **Cái chết đọc được:** mọi cái chết có tín hiệu báo trước và lý do | log chết: có `tin_hieu`, có cách né (dù tốn) | ≥ 95% chết có báo trước | P1 | ⬜ |
| C06 | Hồ sơ độ khó: bảng nhân hệ số (tần suất tập kích, đội truy sát, giá mô phỏng, tốc độ tích thù, mất khi chết…) | chạy 3 mức độ khó | tỉ lệ sống qua 5 năm khác nhau rõ (ví dụ 80/50/25%) | P2 | ⬜ |
| C07 | Cân bằng nấc: kết quả giao đấu theo chênh nấc, kỹ thuật, khắc chế | trận mô phỏng N×N | ý chí "không tuyến tính": chênh 2 nấc vẫn có thể thắng nếu có lợi thế, nhưng chênh ≥ 5 hầu như không | P2 | ⬜ |
| C08 | Thế lực động: trần 25–40, vòng đời, tỉ lệ lớn lên / bị diệt / tan | chạy 20 năm game | số băng sống ổn định, không tràn trần liên tục | P1 | ⬜ (cần bản demo) |
| C09 | Thăng/hạ cấp thế lực (C5→C4…) | chạy 50 năm | ≥ 1 băng lên C4 mỗi 5–10 năm; không có C3 lên C2 tự động | P2 | ⬜ |
| C10 | Hiệu năng: thời gian một lượt mô phỏng toàn thế giới | đo ms với 1.000 / 5.000 NPC | ≤ 50 ms/lượt trên máy trung bình; ≤ 200 ms trên điện thoại | P1 | ⬜ |
| C11 | Hiệu năng quan hệ: giới hạn K/NPC, xoá theo điểm | đo bộ nhớ và thời gian | tuyến tính theo số NPC, không O(N²) | P1 | ⬜ |
| C12 | Tính xác định (seed): cùng seed → cùng kết quả | chạy 2 lần so sánh | giống nhau | P2 | ⬜ |
| C13 | **Thôn tính vùng sức mạnh thấp theo thời gian:** tốc độ, lý do đọc được, tín hiệu báo trước | chạy toàn đồng hồ n ngày, đếm khu đổi chủ / bị nuốt | không có khu đổi chủ không báo trước; tỉ lệ bị nuốt chấp nhận được (thử nghiệm Đại Dực đang 77% khu có tên) | P1 | 🔄 lịch đã sinh cho Đại Dực (`16`); chưa chạy mô phỏng |
| C14 | **Sàn cho nấc thấp:** sau thôn tính vẫn còn chỗ phát triển cho nấc 1–5 (nơi sinh, điểm nhấn được bảo vệ, tái sinh qua thế lực tầng 5) | đếm khu an toàn nấc ≤ 5 theo năm | ≥ 8 khu mỗi nước lớn ở mọi thời điểm (tham khảo) | P1 | ⬜ |
| C15 | Thôn tính không phá tháp dân số: khu đổi chủ thành chi đà/điểm liên lạc của bên thắng, không biến mất | so sánh số khu trước/sau | số khu tồn tại không giảm quá 10%; số chủ khu độc lập giảm | P2 | ⬜ |
| C16 | **Nhịp đồng hồ đại kiếp:** n ngày so với độ dài ván; mỗi pha có đủ sự kiện, không có đoạn trống dài | rải sự kiện theo ngày | khoảng cách giữa hai sự kiện chính ≤ 0,1n | P1 | ⬜ (n = 540 chỉ là giả định) |
| C17 | **Chuỗi bằng chứng 3/3 (AT-DC-02, 04, 05 → AT-DC-07)** khả thi: người chơi kịp gom đủ trước ngày 0,78n | bot đi theo chuỗi | ≥ 50% bot hoàn thành đúng hạn | P2 | ⬜ |
| C18 | Kết cục thôn tính: tỉ lệ bị diệt / đổi chủ / thành ổ hợp lý; ổ lớn tạo thế lực thật (có chức vụ, quân đồn trú) | đếm sau toàn đồng hồ | cả ba kiểu xảy ra; không có khu biến mất không dấu vết | P1 | 🔄 thử nghiệm Đại Dực: 8 diệt, 15 đổi chủ, 11 thành ổ (`16`) |
| C19 | Hai chiều combat: phe ảnh hưởng quan hệ (±1,5), không làm thế giới thù khắp nơi | đếm cặp thù trước/sau lộ phe | thù không tăng quá 40% | P1 | ⬜ |
| C20 | Thái độ 7 nước tạo đủ 4 kiểu phản ứng và các kiểu thật sự khác nhau trong chơi | chơi thử mỗi nước | người chơi nhận ra khác biệt | P2 | ⬜ (S42 đạt về dữ liệu; bảng thái độ đã duyệt 2026-11-19) |

## D. Vòng chơi thu nhỏ (chơi thật, ngắn)
| Mã | Mục tiêu | Cách đo | Tiêu chí đạt | Ưu tiên | Trạng thái |
|---|---|---|---|---|---|
| D01 | Xuất thân ở làng nhỏ; đi qua 3–4 nút; có hỏi tin, gặp thế lực, một sự kiện cái cớ, một lần gây thù | chơi 3 người thử | hoàn thành vòng trong 20–30 phút; hiểu được mình đang ở đâu và nguy hiểm gì | P1 | ⬜ (cần có lớp thấp, xem B01) |
| D02 | Độ ngợp thông tin (xám bản đồ, người bán tin) | khảo sát: có thấy ngợp? | ≤ 2/10 người nói ngợp; hiểu bản đồ xám | P1 | ⬜ |
| D03 | Thông tin sai/cũ có công bằng | log: bao nhiêu cái chết do thông tin cũ | < 10% và đều có cách phát hiện | P2 | ⬜ |
| D04 | Cảm giác tiến triển (lên nấc, mở khu mới) | khảo sát | người chơi nói "thấy mình mạnh lên" ở ≥ 2 mốc | P1 | ⬜ |
| D05 | Quay lại khu cũ ở nấc cao thấy khác (không "bỏ phí") | chơi đến nấc 8+ rồi quay về | khu cũ vẫn có việc (nhiệm vụ, quan hệ) | P2 | ⬜ |
| D06 | **Quy tắc ý nghĩa:** mỗi khu có tên phải có ít nhất một trong {dịch vụ riêng, ẩn thế/điểm nhấn, chuỗi nhiệm vụ, tài nguyên} | duyệt dữ liệu | 100% khu có tên | P2 | ⬜ |
| D07 | Ẩn thế chỉ được phát hiện qua tin đồn/thành tích (không hiện sẵn); người chơi bình thường tìm ra ≥ 3 trong 7 ở Đại Dực | chơi thử | đúng | P2 | ⬜ |
| D08 | Leo thang trong thế lực: thời gian (ngày game) để lên cấp 6→5→4 | bot nhận nhiệm vụ (`t148`) | cấp 4 trong 60–120 ngày (tham khảo, phỏng đoán); không lên cấp bằng spam | P1 | ⬜ chưa chỉnh: mọi con số (ngưỡng, 60–120 ngày, tốc độ lên nấc) chỉ là chỗ giữ chỗ cho tới khi chốt cơ chế; kết quả mô phỏng thô chỉ để tham khảo |
| D09 | Quản lý theo kỳ: số thẻ mỗi kỳ và thời gian ra quyết định | chơi thử | ≤ 5 phút/kỳ; người chơi nói không ngợp | P2 | ⬜ |
| D10 | Ràng buộc cấp cao (mất tự do đi lại, gánh thù, chọn phe) có tạo đánh đổi thật | khảo sát | người chơi cân nhắc trước khi lên cấp 3 | P2 | ⬜ |

## E. Thông tin, bản đồ xám, quyền hạn
| Mã | Mục tiêu | Cách đo | Tiêu chí đạt | Ưu tiên | Trạng thái |
|---|---|---|---|---|---|
| E01 | Nút/vùng chưa biết hiển thị xám, không lộ nhãn nguy hiểm | kiểm tra giao diện | đúng | P1 | ⬜ |
| E02 | Hỏi người bán tin (Khất Hành Bang, tửu quán, Thiên Nhĩ Các): độ tin cậy, độ trễ, giá | gọi 100 lần, so với sự thật | sai số đúng theo cấu hình; Thiên Nhĩ Các chính xác hơn Khất Hành Bang | P1 | ⬜ |
| E03 | Mô phỏng (trả Bạc) làm thông tin chính xác hơn nghe đồn | so sánh dải | dải hẹp hơn | P1 | ⬜ |
| E04 | Thông tin hết hạn (thế lực đổi chủ nút, thú di chuyển) | đổi dữ liệu, hỏi lại | thông tin cũ bị đánh dấu "cũ" | P2 | ⬜ |
| E05 | Nút có quyền hạn: vào hợp lệ (lệnh bài, thư giới thiệu, thân phận, hối lộ) | thử từng cách | mỗi cách đúng điều kiện | P1 | ⬜ |
| E06 | Đánh canh cửa gây cừu hận lan mạnh trong khu | gây sự, đo lan | cấp thù ≥ 3 với thế lực nhà trong ≤ 1 tuần game | P1 | ⬜ |
| E07 | Nhịp 1 chỉ lộ phe của vài thế lực chính; còn lại phải qua người bán tin | đếm thế lực lộ phe lúc đầu | ≤ 5 | P2 | ⬜ |

## F. Thù hận lan truyền
| Mã | Mục tiêu | Cách đo | Tiêu chí đạt | Ưu tiên | Trạng thái |
|---|---|---|---|---|---|
| F01 | Lan theo chức vụ (cấp 1–7), vai trò, quan hệ, số bước | gây thù với 1 NPC mỗi cấp, đo ai biết | cấp cao được nghe hơn; tình báo/chấp pháp lan nhanh hơn | P1 | ⬜ |
| F02 | Giới hạn lan: tối đa 4 bước, ngưỡng nhỏ bị bỏ | đo số NPC bị ảnh hưởng | ≤ 30% NPC trong 4 bước với thù cấp 1–2 | P1 | ⬜ |
| F03 | Thù cấp cao kích hoạt đội truy sát theo quy mô thế lực (không bảng ngưỡng riêng) | gây thù với từng tầng | nấc đội truy sát phù hợp bảng thù hận | P1 | ⬜ |
| F04 | Nhất quán nấc: đội truy sát (tài liệu thù hận) vs khung chức vụ | so hai nguồn | chênh ≤ 1 nấc | P1 | ⚠️ (C3 lệch 2–4 nấc; xem `11` mục 1) |
| F05 | Van an toàn: không bị "vòng xoáy chết" ở thù cấp 5–6 | chơi bot ở thù cấp 5–6 | còn cách thoát (dù tốn) hoặc hết hạn | P1 | ⬜ |
| F06 | Tác nhân giảm thù (bồi thường, hoà giải, chuộc tội) hoạt động | thử từng cách | thù giảm đúng | P2 | ⬜ |

## G. Thế lực động, soán ngôi, đồng đội
| Mã | Mục tiêu | Cách đo | Tiêu chí đạt | Ưu tiên | Trạng thái |
|---|---|---|---|---|---|
| G01 | Điều kiện sinh (động cơ, chỗ, người theo, cái cớ) hoạt động | log sinh băng | không sinh khi thiếu điều kiện | P1 | ⬜ |
| G02 | Trần mỗi nút/nước/toàn thế giới | chạy dài | không vượt trần | P1 | ⬜ |
| G03 | Phản ứng của thế giới (treo thưởng, hộ tống tăng giá, nhiệm vụ diệt phỉ) | gây ra băng, quan sát | có phản ứng ≤ 1 tháng game | P2 | ⬜ |
| G04 | Người chơi lập băng; soán ngôi 5 cách | từng cách | điều kiện/hậu quả đúng | P2 | ⬜ |
| G05 | Đồng đội theo/rời theo hảo cảm (≥ 25 vào, < 0 cảnh báo, < −25 đi ngay) | giả lập thay đổi hảo cảm | đúng ngưỡng | P1 | ⬜ |
| G07 | Lan thù theo phân đà: đắc tội chi đà nhỏ chỉ lan nhẹ; đắc tội tổng đàn lan xuống mọi phân đà | gây thù từng hạng phân đà, đo điểm các phân đà khác | đúng hệ số (lên 0,5ⁿ, xuống 0,7, anh em 0,2) | P1 | ⬜ |
| G08 | Gia nhập leo thang: vào phân đà thấp dễ, thăng điều dễ hơn vào thẳng phân đà lớn | thử nấc tối thiểu từng hạng | đúng bảng | P1 | ⬜ |
| G06 | Tên băng không trùng, tự nhiên | sinh 1.000 tên, đọc mẫu | không trùng; ≤ 10% gượng | P3 | ⬜ (đã thấy vài tổ hợp gượng) |

## H. Kỹ thuật engine
| Mã | Mục tiêu | Cách đo | Tiêu chí đạt | Ưu tiên | Trạng thái |
|---|---|---|---|---|---|
| H01 | Chuyển engine từ 14 phẩm × 3 kỳ sang 19 nấc | bảng ánh xạ + test hồi quy | MVP vẫn chơi được; số liệu giữ chiều | P1 | ⬜ |
| H02 | Tải dữ liệu `the_gioi/du_lieu` vào game | đọc JSON | không lỗi, tải ≤ 1 s | P1 | ⬜ |
| H03 | Lưu/nạp ván: tương thích sau khi đổi dữ liệu | lưu rồi đổi dữ liệu | có phiên bản + di chuyển hoặc báo cũ | P2 | ⬜ |
| H04 | Gắn trận (battle prototype) vào event chiến đấu | gọi từ engine.fight | hoạt ảnh khớp kết quả | P2 | ⬜ |

## I. Giao diện và thiết bị
| Mã | Mục tiêu | Cách đo | Tiêu chí đạt | Ưu tiên | Trạng thái |
|---|---|---|---|---|---|
| I01 | Bản đồ lớn dùng được trên điện thoại ngang (kéo, phóng, bấm) | thử máy thật | mượt ≥ 30 fps | P1 | ⬜ |
| I02 | Lỗi bố cục mobile (dải đen dưới cảnh, HUD) | thử máy thật | không lỗi | P2 | ⬜ (đã biết có lỗi) |
| I03 | Trận đấu (Canvas) trên điện thoại | thử máy thật | ≥ 30 fps, không hỏng bộ nhớ | P2 | ⬜ |
| I04 | Dung lượng tải: ảnh nhân vật/trang phục, FX | đo MB | ≤ ngưỡng đóng gói (chưa chốt) | P3 | ⬜ |

## Nhật ký
| Ngày | Việc | Kết quả |
|---|---|---|
| 2026-11-19 | Thêm mô hình địa tầng/phân đà (`13`, `t143`): sinh 326 phân đà cho 99 thế lực; thêm test B09–B12, G07–G08 | Chưa chạy; dữ liệu phân đà mới có ở nút T1/T2/KDB, chưa có T3/T4 |
| 2026-11-19 | Tạo danh sách; chạy kiểm tra tĩnh lần đầu (`t142`) | PASS 17 · WARN 7 · FAIL 2. FAIL: không có khu cho nấc thấp (B01); ở nấc ≤ 5 chỉ 1/48 nút tương đối an toàn. WARN: 11 thế lực chưa có người cầm đầu, 3 nút không có chủ, 9 nút thiếu biên độ gốc, 2 vùng yêu thú chưa có vị trí, phân bố nút/dân số lệch (Tuyết Sơn 3,2×, Đại Dực 0,66×), nút do thế lực nhỏ làm chủ 0/48. |
| 2026-11-19 | Thử nghiệm Đại Dực (`14`, `t144`): sinh 2 T2 + 25 T3 + 100 T4, 127 thế lực địa phương, 86 chi đà/điểm liên lạc có trần cục bộ; thêm S27–S31; sửa sức mạnh phân đà chỉ theo địa tầng (phân đà kinh thành luôn mạnh hơn phân đà làng) | PASS 22 · WARN 7 · FAIL 2 (S17/S18 vẫn FAIL vì 6 nước chưa có lớp thấp). Đại Dực: khu tương đối an toàn ở nấc 5 từ 0 lên 100; đối tượng đắc tội được ở nấc 5 từ 5 lên 172 |
| 2026-11-19 | Đánh giá cách chia mới của Đại Dực và cân bằng cao tầng giữa các nước; thêm B13–B15 | B13 ❌: nước không cân bằng ở cao tầng (Đại Dực 6 thủ lĩnh nấc ≥ 16 so với 2 ở bốn nước khác). B14 ❌ và B15 ❌: chi đà có trần cục bộ nhưng vẫn áp đảo chủ khu ở 20/25 trấn và 49/55 thôn có chi đà, vì trần cao hơn nấc chủ khu điển hình |
| 2026-11-19 | Chỉnh theo đánh giá: hạ trần chi đà (T3 9, T4 5, không vượt chủ khu) và cân bằng cao tầng (`t145`): nâng Bích Ba Đảo và Hỏa Ma Tông lên C2, chỉnh nấc thủ lĩnh theo bảng quốc gia, hạ Đô Đốc Trấn Quốc 16→15, chuyển nhà Thiên Nhĩ Các → Vân Thủy và Thiên Cơ Khôi Lỗi Các → Sa Đà; chạy lại toàn chuỗi; thêm S32–S35, sửa S10 | PASS 27 · WARN 6 · FAIL 2 (S17/S18: 6 nước chưa có lớp thấp). B13–B15 ✅. Đại Dực: khu an toàn ở nấc 5 = 112, đối tượng đắc tội được ở nấc 5 = 184 |
| 2026-11-19 | Giảm số khu có tên trong game (Đại Dực: T3 25→12, T4 100→30; 70 thôn ẩn gắn vào trấn/thành mẹ) vì quá nhiều khu nhỏ vô nghĩa; thêm mục 7 ở `13` (số lượng theo sức mạnh và diện tích). Ghi chú: Đại Dực có nhiều khu hơn nước khác vì đang thử nghiệm trước | PASS 27 · WARN 6 · FAIL 2. Đại Dực: 44 thế lực địa phương, 39 chi đà; khu an toàn nấc 5 = 34, đối tượng đắc tội được nấc 5 = 64 |
| 2026-11-19 | Ghi đại cục (`15`): tiền truyện tu tiên, huyết tẩy, thôn tính; thử nghiệm Đại Dực (`16`, `t146`): 15 sự kiện, 7 ẩn thế cao nhân, lịch thôn tính 44 khu (34 bị nuốt, 10 được bảo vệ); thêm S36–S40, C16–C17, D06–D07 | PASS 32 · WARN 6 · FAIL 2. Đại Dực: ẩn thế nấc ≤ 15 trừ Quan Thiên Lão Nhân (16, Đại Tông Sư thứ 5, đúng trần 5); không khu nào bị thôn tính trước pha P2 |
| 2026-11-19 | Thêm kết cục khu bị thôn tính (diệt/đổi chủ/thành ổ), số phận ẩn thế (rời đi / về chính vị) ở `16`; hai phe + thái độ 7 nước + phân phe Đại Dực (`17`, `t147`); thêm S41–S43, C18–C20, E07 | PASS 35 · WARN 6 · FAIL 2. Đại Dực phân phe: Phản Thiên 10, Theo chỉ thị 13, Trung lập 9, Chia rẽ 3 (35 thế lực). Kết cục khu: 8 diệt, 15 đổi chủ, 11 thành ổ, 10 chưa rõ (được bảo vệ) |
| 2026-11-19 | Duyệt thái độ 7 nước; chốt hung thú thuần là kẻ địch nhân giới, ngoài đại cục; thêm S44 | PASS 36 · WARN 6 · FAIL 2 |
| 2026-11-19 | Đánh giá số lượng và vai trò trấn (`18`); thêm B16–B17 | B16 ❌ (4 loại, gia tộc 42%), B17 ❌ (không trấn nào độc lập sau đại kiếp). Chưa sửa dữ liệu |
| 2026-11-19 | Đánh giá người chơi trong thế lực (`19`): bộ động từ chung theo cấp, quản lý theo kỳ, 3 giai đoạn; thêm D08–D10 | chưa chạy |
| 2026-11-19 | Duyệt giai đoạn một (`19`); triển khai dữ liệu + mô phỏng (`20`, `t148`): 39 nhiệm vụ, ngưỡng thăng cấp, lương, rủi ro | D08: cấp 6 sau 21–341 ngày, cấp 5 sau 111–569, cấp 4 sau 218–681 (tuỳ tầng và tốc độ lên nấc); thế lực C2/C1 với tốc độ lên nấc chậm không lên cấp 4 trong 720 ngày. Nấc là nút thắt, không phải uy tín |
