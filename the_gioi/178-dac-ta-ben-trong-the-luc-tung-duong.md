# 178 — Bên trong tông môn, bang phái, thế gia: từng đường làm gì, ai làm, xây ra sao (đặc tả, 2026-12-22)

> **Trạng thái: bản nháp; người dùng chốt cả 2 câu §10 theo đề xuất (2026-12-22); chưa code.** Là phần nội dung của `176` ND5 (quản lý cấp phân đà, người dùng chốt (b)) và ND6 (khung đường, `176` §14). Mọi số **tạm**.
> Người dùng 2026-12-22: «đã chi tiết hóa các địa điểm của các loại thế lực đã chọn chưa? đặc tả các hành động, chi tiết quản lý cơ chế, những gì NPC, người chơi có thể làm, tương tác hoặc xây dựng, phát triển từng địa điểm chưa?»

## 1. Trả lời thẳng: trước file này thì chưa
- `176` §14 mới có **danh sách đường** và chúng thuộc khe nào; §13.3 có vài dòng quản lý theo khuôn. Chưa có: từng đường làm được gì, ai làm, quản thế nào, xây và phát triển ra sao.
- `x05` (dữ liệu nội cảnh đang dùng) có 6 nơi cơ bản + 12 nơi bổ sung cho tông môn, 6 + 10 cho bang phái, 6 + 12 cho thế gia, mỗi nơi 1–5 tên hành động; `151` §4 đo **56 % hành động là nút chết** (chưa gắn việc thật). Chưa có dược viên, diễn võ đài, tổng vụ, nghi sự đường ở tông môn.
- `169` §3.2–3.3 có thẻ tháng cho người đứng đầu và «giai đoạn hai: đứng đầu một bộ phận», nhưng chưa nói bộ phận là gì. File này lấp: **bộ phận = một đường**.

## 2. Luật chung cho mọi đường

### 2.1 Bốn vai (NPC và người chơi như nhau)
| Vai | Là ai | Ở đường thì |
|---|---|---|
| **K** khách | người ngoài, chưa gia nhập | chỉ dùng phần công khai (đọc theo khe `151` §3.1) |
| **Đ** thành viên | cấp 7–5 (ngoại môn, nội môn, chân truyền) | **dùng** và **góp** |
| **C** chấp sự | cấp 4–3, được giao một đường | dùng, góp, **quản** đường đó |
| **L** đứng đầu | đà chủ (phân đà) hoặc chưởng môn (tổng đà) | duyệt việc lớn của mọi đường |

Trong EA người chơi lên được tới **C** ở tổng đà và **L** ở phân đà (`176` §11 câu 3 (b)). Đứng đầu tổng đà, soán ngôi: sau EA (`169` M4).

### 2.2 Ba cách tương tác
- **Dùng:** hành động của đường (bảng §3–§5). Mỗi hành động theo khuôn `165` §3.2: nơi, vai tối thiểu, cờ hiện / ẩn, giá, kết quả. Cấp đường mở thêm hành động.
- **Góp:** làm việc cho đường mỗi ngày hoặc mỗi tuần (trồng, canh, dạy, chép kinh, tuần tra…). Trả **cống hiến** (`p.diemCH`, K3b) và **công** vào dự án đang làm của đường (§2.3). NPC thành viên tự cân nhắc góp qua `CN` như mọi việc làm.
- **Quản** (chỉ chấp sự): **một thẻ mỗi tháng** cho đường của mình, 2–3 lựa chọn là hành động `tl_*` thu nhỏ (dùng lại `169` §3.2, không có hành động riêng cho người chơi): chia việc cho thành viên của đường, xin quỹ từ đứng đầu, đề xuất nâng cấp, đổi một quy định nhỏ của đường. Không xử thì giữ như tháng trước.

### 2.3 Xây và phát triển: dự án nâng cấp
- Nâng đường lên một cấp (`176` ND1) là một **dự án**: cần **bạc** từ quỹ, **công** (người-ngày, từ góp của thành viên và thợ thuê), **vật** (gỗ, đá, khoáng theo dải của cấp, `155`), và thời gian tối thiểu (cấp 1→2: 2 tháng, 2→3: 6 tháng).
- Ai mở dự án: chấp sự **đề xuất**, đứng đầu **duyệt** qua `CN` (quỹ, trọng tâm `176` §15.3, nếp). Người chơi là đứng đầu thì duyệt bằng thẻ; người chơi là chấp sự thì đề xuất, đứng đầu NPC tự quyết.
- Đang làm dự án: đường chạy ở 70 % (một phần đóng cửa), hiện cờ `dang_xay`.
- **Phân đà mở đường mới** (đường thêm của tổng đà) cũng là dự án, chỉ khi phân đà đã có đủ đường cơ bản cấp 2 và thế lực đủ tầng.
- Xuống cấp như ND1: thiếu phí duy trì, bị phá (`168`, `157`).

### 2.4 Chấp sự là ai
Đứng đầu bổ nhiệm qua `CN`: năng lực hợp đường (võ cho diễn võ đài, nghề y cho dược viên, `chi_so_npc`), trung thành, phe (phong) của người đó. Chấp sự giỏi thì đường ra nhiều hơn (×0,8–1,3). Người chơi muốn làm chấp sự: xin qua thẻ hoặc được bổ nhiệm khi đủ cấp và cống hiến.

## 3. Tông môn (phân đà: đường cơ bản; tổng đà: thêm đường, phong)
| Đường | Dùng (vai) | Góp | Chấp sự quản | Cấp 1 → 3 mở thêm |
|---|---|---|---|---|
| Sơn môn, đại điện | xin gia nhập, hỏi quy củ (K); tiếp khách, canh cổng (Đ) | canh cổng | mức khám người lạ (theo thanh cửa `164`) | 2: đón khách quý, nhận thư bái thiếp; 3: lễ nhập môn lớn mỗi năm |
| Nhiệm vụ đường | nhận / nộp việc, đổi thưởng cống hiến (Đ) | chép sổ, giao việc | chọn loại việc ưu tiên tháng này | 2: việc dải cao hơn; 3: việc ngoài địa bàn, hộ tống |
| Khu đệ tử | nghỉ, gặp đồng môn, ký gửi đồ (Đ) | quét dọn, nấu ăn | sắp chỗ ở, phạt nhẹ | 2: phòng riêng cho nội môn; 3: đón đệ tử từ phân đà khác tới học |
| Tổng vụ | lĩnh lương, mua đổi bằng cống hiến, xem sổ quỹ (C) | kiểm kho, khuân vác | chia quỹ giữa các đường, đặt giá đổi cống hiến | 2: kho dải cao hơn; 3: buôn với thương hội, đặt hàng từ xa |
| Khu tu luyện | tu luyện theo chặng `160`, tĩnh toạ (Đ) | giữ yên, tưới linh điền nhỏ | mở / đóng giờ cho ngoại môn | 2: tĩnh thất (×1,2); 3: tu ở nơi đặc biệt của nút (suối nóng, hàn đàm) |
| Diễn võ đài | luận võ, đấu tập, xem đấu (Đ); thách đấu ghế (Đ, `37` §3.2) | làm trọng tài, sửa đài | tổ chức đại tỉ nội bộ (`156` §3.8), chọn người đi đại hội | 2: đài lớn, khách xem; 3: mời môn khác giao lưu |
| Dược viên | hái thuốc (Đ), mua dược dải thấp (K nếu mở bán) | trồng, nhổ cỏ, đuổi thú | chọn cây trồng theo nhu cầu, bán dư | 1: dược dải 1; 2: dải 2; 3: một cây hiếm dải 3 theo địa hình |
| Tàng kinh | đọc công khai (K, Đ); tầng sâu theo cấp bậc (Đ, C) | chép kinh, giữ sách | ai được lên tầng nào, mua thêm sách | 2: thêm tầng, bí tịch phẩm trung; 3: phẩm thượng của chủ tu |
| Nghi sự đường | dự họp (C); nghe công bố (Đ) | — | đưa đề xuất ra họp | 2: họp với phân đà khác; 3: tiếp sứ thế lực khác (`168` đối ngoại) |
| Khu chưởng môn / đà chủ | xin gặp (C, Đ được gọi), nhận chỉ điểm | hầu cận | — (đứng đầu dùng) | 2: phòng riêng luyện công đứng đầu; 3: mật thất |
| Giới luật đường | nộp phạt, xin giảm (Đ); xét xử (C) | canh ngục nhỏ | mức phạt theo luật `176` §15.1 | 2: giam giữ; 3: truy bắt phản đồ ngoài địa bàn |
| *Tổng đà thêm:* truyền công viện | xin thầy dạy trực tiếp (K3), chỉ điểm bình cảnh (`177`) | dạy đệ tử thấp hơn | xếp lịch dạy | 2: dạy công pháp phẩm thượng; 3: dạy thần công của môn (chỉ chân truyền) |
| Luyện đan phòng | thuê lò, luyện đan (Đ) | canh lửa | ưu tiên đan nào | 2: đan dải 3; 3: đan đột phá (`155` hàng «Đột phá») |
| Luyện khí đường | thuê lò rèn, sửa binh khí (Đ) | quạt lò, khuân quặng | ưu tiên rèn gì | 2: binh khí dải 3; 3: binh khí chủ tu riêng |
| Tổ sư đường | bái tổ (Đ), lễ lớn | quét dọn | — | 2: lễ tổ mỗi năm (+ đoàn kết); 3: di vật tổ sư (cơ duyên một lần) |
| Hậu sơn | tu luyện hẻo lánh, quán tưởng (C, chân truyền) | tuần núi | — | 2: động phủ; 3: lối vào cấm địa / bí cảnh truyền thừa |
| Phong (mỗi hệ chủ tu) | luyện hệ của phong, xin thủ toạ chỉ điểm (Đ của phong) | góp như khu tu luyện | thủ toạ là chấp sự của phong | phong mạnh lên theo cấp: thêm đệ tử, thêm công pháp hệ đó |

## 4. Bang phái (phân đà: đường khẩu; tổng đà: tổng đường)
| Đường | Dùng (vai) | Góp | Chấp sự quản | Cấp 1 → 3 mở thêm |
|---|---|---|---|---|
| Cửa vào, cứ điểm | hỏi địa bàn, xin vào (K) | canh gác | ai được vào, giá vào | 2: trạm gác ngoài; 3: mật khẩu, lối thoát |
| Hương đường (đại sảnh) | gặp anh em, nhận lệnh (Đ) | — | đưa việc ra bàn | 2: tiếp bang khác; 3: lễ kết nghĩa (gắn quan hệ) |
| Quầy việc | nhận việc: đòi nợ, áp hàng, đánh thuê (Đ) | ghi sổ | chọn loại việc | 2: việc lớn; 3: việc ở nút khác |
| Sân tập | luyện, đấu tập (Đ) | — | — | 2: đấu có cược; 3: lôi đài công khai kiếm bạc |
| Kho tang vật | nộp chiến lợi phẩm, lĩnh phần (Đ) | kiểm kho | tỉ lệ chia, bán ra chợ đen | 2: chứa hàng cấm; 3: tiêu thụ đồ trộm lớn |
| Địa bàn, điểm bảo kê | thu phí (Đ), xem địa bàn | đi thu, giữ trật tự | mức bảo kê (theo an ninh nơi đó), giữ hay nới | Không phải phòng: là **các nơi ở nút bang chi phối** (`168`); cấp là số nơi đóng phí |
| Nhà giam, tra hỏi | thăm, tra hỏi (C) | canh | thả / giữ / chuộc | 2: đổi tù lấy chuộc; 3: giam người quan trọng |
| Chợ đen, hàng lậu | vào chợ đen (K quen), đi hàng lậu (Đ) | bốc hàng | món bán, tuyến đi | 2: hàng dải 3; 3: tuyến qua biên (`172`) |
| Hình đường (tổng đà) | xử phản đồ (C) | — | mức phạt | 2: truy sát; 3: thích khách riêng |
| Mật thất thủ lĩnh | xin gặp (C) | — | — | 2: két giấu; 3: mật đạo |

## 5. Thế gia (chính trang; biệt trang = phân đà)
| Nơi | Dùng (vai) | Góp | Chấp sự quản | Cấp 1 → 3 mở thêm |
|---|---|---|---|---|
| Chính đường | gặp gia chủ, trưởng bối (K, Đ); việc lớn (L) | — | — | 2: tiệc đãi khách (quan hệ); 3: tiếp quan lớn |
| Từ đường, mộ tổ | thắp hương, tế lễ (Đ) | quét dọn | — | 2: lễ tộc mỗi năm (+ đoàn kết); 3: gia phả công khai (danh tiếng tộc) |
| Khu ở các chi | gặp người nhà, sinh hoạt (Đ) | — | trưởng chi (chi = phe, `176` §14.4) | mỗi chi là một nơi có cấp; chi mạnh thì đông người |
| Võ trường | luyện, đấu tập (Đ) | — | chọn người giữ nhà | 2: mời võ sư ngoài; 3: võ học gia truyền dạy ở đây |
| Tổng quản, nhà kho | lĩnh phần, xem sổ (C) | kiểm kho | chia quỹ giữa sản nghiệp | 2: kho dải cao; 3: tiền trang riêng |
| Sản nghiệp (điền trang, mỏ, cửa hiệu) | xem, giao người làm (C) | làm thuê | ai quản, bán hay giữ hàng | Không phải phòng: là **các nơi có cấp trong nút** thuộc tộc (ruộng, mỏ, cửa hiệu), dùng ND1 |
| Dược viên, xưởng | hái, làm (Đ) | trồng, làm | ưu tiên làm gì | như tông môn, quy mô nhỏ |
| Tàng thư | đọc sách gia truyền (Đ) | chép | ai được đọc | 2: sách phẩm trung; 3: võ học gia truyền |
| Hộ viện | thuê, cho tuần (C) | đi tuần | số hộ viện, lương | 2: chặn trộm, ám sát (`132` «Người làm có tác dụng thật»); 3: đội hộ tống tộc |
| Nội viện, khuê phòng | gặp riêng (quen) | — | — | — |
| Thông gia | thăm nhà thông gia (quen) | — | — | Liên hôn là việc của gia chủ: cân nhắc qua `CN` (lợi tài, lợi thế, hảo cảm), gắn quan hệ hai tộc |

**Nhà của người chơi** dùng tập con của thế gia (chính sảnh, kho, vườn, xưởng, phòng luyện công, hộ viện) với cùng dự án nâng cấp §2.3; người chơi là gia chủ thì tự duyệt (`176` §13.4, `quyen_nha.js`).

## 6. NPC làm gì trong thế lực (cùng luật)
- Thành viên NPC chọn trong ngày giữa dùng và góp ở các đường qua `CN` (cần tu thì vào khu tu luyện, thiếu tiền thì nhận việc, hợp nghề thì góp dược viên). Không có lịch cứng.
- Chấp sự NPC xử thẻ đường của mình mỗi tháng như người chơi; đứng đầu NPC duyệt dự án mỗi quý cùng thanh `164` và trọng tâm.
- Người chơi đi qua sẽ thấy ai đang làm gì ở mỗi đường (đã có lịch sinh hoạt), và sổ nơi ghi dự án xong, chấp sự đổi.

## 7. Người chơi thấy gì
- Ở mỗi đường: chấp sự là ai, cấp bằng chữ, dự án đang làm (bao lâu nữa, thiếu gì), hành động theo vai.
- Là chấp sự: một thẻ đường mỗi tháng trong sổ, không màn quản lý riêng (`175` §12).

## 8. Chi phí
- Dữ liệu: sửa `x05` (thêm đường, gắn vai, cấp mở gì) và sinh lại `data_noi_canh.js`; gắn nốt các hành động chết bằng `ref` có sẵn khi được.
- Hành động mới cần viết: khoảng 15 (góp công, dự án nâng cấp, đề xuất / duyệt, bổ nhiệm chấp sự, thu bảo kê, chia chiến lợi phẩm, liên hôn, chỉ điểm bình cảnh…). Còn lại dùng hành động đã có.
- Ước: ND5 tăng từ 16 lên **≈ 20 ngày**, ND6 giữ 4.

## 9. Đo (DOL, 30 năm)
- Mỗi tổng đà có ít nhất 2 đường đổi cấp; phân đà yếu không quá nửa đường ở cấp 0.
- Thành viên NPC góp vào ít nhất 3 đường khác nhau trong năm (không dồn một chỗ).
- Bot người chơi lên chấp sự được trong 1–2 năm game ở thế lực C3–C4.

## 10. Cần người làm game quyết
1. ✅ **Người dùng chốt: có.** **Bộ phận ở `169` giai đoạn hai = một đường, chấp sự quản bằng một thẻ tháng, nâng cấp là dự án (bạc + công + vật + thời gian)?** Đề xuất: **có**.
2. ✅ **Người dùng chốt: cả 3.** **Bảng hành động §3–§5 làm cho cả 3 khuôn trong EA, hay tông môn trước rồi bang phái, thế gia sau?** Đề xuất: **cả 3** (≈ 20 ngày đã gồm), vì 4 thế lực tiêu biểu thuộc đủ 3 khuôn.

## 11. Để sau
- Cải trang giới tính để vào môn chỉ nhận một giới.
- Đứng đầu tổng đà, soán ngôi (`169` M4 phần còn lại).
