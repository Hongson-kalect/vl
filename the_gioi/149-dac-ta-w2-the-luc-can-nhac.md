# W2 — Thế lực tự cân nhắc, bậc thang khủng hoảng, vật tu hành, nhiệm vụ (đặc tả, 2026-12-20)

> Theo `146` §2, §6, §7, §11, §12. **Duyệt 2026-12-20, vật tu hành theo (a). W2a, W2b, W2c code xong** (`demo/he/tl_quyet.js`). Số là **tạm**, gom ở `CF`.
> Nền: W1 (`148`) — sổ thế lực `{bac, ty, dk, am}`, trạng thái nút `{d, an, pt}`, mức kiểm soát.

## 1. Chia ba đợt

| Đợt | Nội dung | Người chơi thấy |
|---|---|---|
| W2a | tình trạng, hành động, khủng hoảng | nơi đang đứng: thuế đổi, tuần tra, rút người |
| W2b | vật tu hành có nguồn | cán bộ thế lực giàu tiến nhanh hơn thế lực cạn |
| W2c | nhiệm vụ sinh từ hành động | việc mới trên bảng, thưởng trả từ ngân khố |

## 2. Ai quyết

- Người quyết = người đứng đầu (NPC cấp cao nhất). Thế lực không có NPC dùng **hồ sơ thủ lĩnh tối giản** (L15): tag tính cách suy tất định từ mã thế lực; không thành NPC trên bản đồ.
- 99 thế lực lớn, vừa và 8 triều đình: cân nhắc **3 tháng một lần**, so le, mỗi lần một hành động.
- 139 thế lực nhỏ: chỉ hành động khi thiếu quỹ (sổ rút gọn, §5.1 của `146`).
- Chỉ dùng điều mình biết (L9): sổ của mình, trạng thái các cứ điểm của mình, nợ thế lực của mình.

## 3. Bốn tình trạng (yếu tố trong `CN`, không phải cổng)

| Tình trạng | Đọc từ | Nặng thêm cho |
|---|---|---|
| thiếu hụt | ngân khố < 3 tháng chi, `am` | cắt chi, tăng thuế, bán, vay |
| bị đe doạ | có nợ thế lực đang đòi mình; cứ điểm có đối thủ cùng nghề | đặt người giữ, tuyển |
| bất ổn | `dk` < 40; an ninh cứ điểm thấp | thưởng, tuần tra, hạ thuế |
| có cơ hội | dư quỹ; điểm tài nguyên trống hoặc giữ yếu gần cứ điểm | tuyển, giành điểm, mở cơ sở |

Độ lớn mọi khoản quy ra **số tháng chi của chính thế lực đó**, để thế lực to và nhỏ cân như nhau. «Không làm gì» là một lựa chọn, giá của nó tăng theo tình trạng.

## 4. Hành động W2a

| Hành động | Lợi | Hại |
|---|---|---|
| tăng / hạ thuế, phí (3 mức, theo thế lực) | tăng: thu +25 % | tăng: an ninh và phồn thịnh đích giảm |
| tuyển người | nhân lực +10 % (trần 130 %) | tiền tuyển, nuôi thêm |
| thưởng | đoàn kết + | 1 tháng chi |
| tuần tra một cứ điểm (3 tháng) | an ninh nơi đó + | người bị rút khỏi nơi khác, tốn thêm |
| đặt người giữ (3 tháng) | kiểm soát nơi đó + | như trên |
| mở cơ sở ở nơi có mặt | nghề nơi đó + | vốn lớn, thu hồi chậm |
| giành điểm tài nguyên | thu hằng tháng | người, rủi ro thua, sinh nợ |
| bỏ cứ điểm xa | bớt phí giữ | mất thu, mất uy |

- **Giành điểm** thay hai xác suất chiếm / giành đang có (`the_luc_them.js`): thế lực tự quyết có đi giành không, kết quả đánh vẫn theo sức và xác suất.
- **Nợ thế lực** (`tra_dua.js`) giữ nguyên ở W2. Đổi nó sang `CN` làm cùng W5, vì lựa chọn nặng nhất (khai chiến) chưa có.
- Chưa làm vì thiếu nền: liên minh (cần thoả thuận, W3), giành chi phối và lập phân đà (W5), tiễu phỉ (cần thổ phỉ, W5), dò tin và mua chuộc (cần tin của thế lực, W3).

## 5. Bậc thang khủng hoảng

Đang có: thiếu quỹ thì nhân lực tự hao. W2 thêm các bậc **do thế lực tự chọn** trong tập mở được:

| Bậc | Mở khi | Lựa chọn |
|---|---|---|
| 1 | thiếu 1 tháng | cắt chi (nuôi người ×0,8, đoàn kết giảm) |
| 2 | thiếu 3 tháng | bỏ cứ điểm xa nhất |
| 3 | thiếu 6 tháng | bán điểm tài nguyên cho bên quan hệ tốt; vay tiền trang |
| 4 | thiếu 12 tháng | đánh dấu **suy tàn**: không tuyển, không giành |

Quy thuận, sáp nhập, tan rã đổi chủ nơi chốn nên nằm ở **W5**; điều kiện mở: có đổi chủ. Tới đó thế lực suy tàn vẫn tồn tại với nhân lực ở sàn.

## 6. Vật tu hành (W2b)

**Hiện nay:** NPC gặp vật mỗi tháng không tốn gì (`tu_hanh.js`, `npc.traBac = false`), ghi chú trong code là chờ phần Thế giới.

**Sau W2b:**
- Sổ thế lực thêm `vat` = số **suất tu hành** theo dải. Sinh từ điểm tài nguyên đang giữ, hoặc thế lực mua bằng ngân khố.
- Hành động «phát vật»: chọn cấp suất cho cán bộ (nhiều hơn → đoàn kết và tu vi, tốn hơn).
- NPC cần vật: lấy suất của thế lực; không có thì **mua bằng bạc của mình** theo giá tiệm; không đủ thì chờ.
- Không thêm món đồ mới; suất là số, tên theo lĩnh vực chỉ để hiển thị.

**Rủi ro:** NPC có thể chậm hẳn. Đo nấc trung bình sau 20 năm, trước và sau.

**Đổi khi code (W2b):** kho vật ghi theo giá trị quy ra bạc (không đếm suất theo dải; giá món đã theo dải). Kho sinh từ điểm đang giữ; thiếu thì mua bằng ngân khố, mức phát do thế lực cân nhắc (3 mức).

**Đo 20 năm (một hạt):** nấc trung bình 14,53 → 13,00 (−10 %). Người không thế lực (15 người) 6,3 → 3,2.

**Chốt thêm 2026-12-20:** lấy vật trong kho phải đổi bằng **điểm cống hiến**, kể cả người đứng đầu. Giá: phổ thông 3, ít gặp 6, hiếm 12, rất hiếm 24. NPC được điểm mỗi tháng theo cấp (3–18, giữ tối đa 72, lưu `p.diemCH`); người chơi ở tông môn dùng cống hiến sẵn có, nơi trả bạc thì được thêm điểm cùng mức. Thiếu điểm thì vẫn mua bằng bạc như người ngoài. Đo 20 năm: nấc TB 13,05.

## 7. Nhiệm vụ (W2c)

- Hành động cần người (tuần tra, đặt người giữ, giành điểm) sinh một việc ở cứ điểm đó.
- Người chơi là thành viên thì thấy trong danh sách việc của thế lực; làm xong thì phần hành động đó mạnh hơn (×1,5), không làm vẫn chạy bằng số.
- Thưởng trả từ ngân khố; dùng khung việc và trả công đang có, không dựng bảng mới.

## 8. Người chơi thấy gì

- Hộp thông tin nút đang đứng: một dòng việc mới nhất của thế lực ở đây («Cát Gia Trang tăng phí», «… cho người tuần tra», «… rút người khỏi đây»).
- Việc xảy ra ở nơi đang đứng thì có dòng nhật ký. Chuyện xa đi theo đường tin đang có.

## 9. Code

`demo/he/tl_quyet.js` (W2a); yếu tố và hành động đăng ký ở `cn_danh_muc.js` hoặc file riêng theo `CN`; sửa `so_tl.js`, `the_luc_them.js`; W2b sửa `tu_hanh.js`. Tắt: `?w2=0`.

## 10. Đạt khi

- Tất định, nạp lưu, chụp/khôi phục đạt ở 4 làng; bot không lỗi.
- 30 năm: mỗi loại hành động xảy ra, không loại nào quá nửa; hai thế lực khác tính cách làm khác nhau trong cùng tình trạng (đo theo tag người đứng đầu).
- Dưới 10 % thế lực ở bậc 4; an ninh trung bình không lệch quá 15 điểm so với W1.
- W2b: nấc trung bình NPC sau 20 năm không thấp hơn trước quá 15 %.
- Thời gian mỗi tháng tăng dưới 10 %; bản lưu thêm dưới 30 KB.

## 11. Cần người làm game quyết

**Vật tu hành (§6):**
- (a) **đề xuất:** như trên — cán bộ lấy của thế lực, người ngoài tự mua; chỉnh giá và lượng suất để NPC chậm không quá 15 %.
- (b) giữ NPC được vật miễn phí như cũ, chỉ cho cán bộ thêm suất: an toàn hơn, nhưng nghèo giàu không khác nhau mấy và người chơi (phải trả tiền) vẫn bị bất công.
