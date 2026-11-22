# Đại kiếp ở Đại Dực (thử nghiệm): chuỗi sự kiện, ẩn thế cao nhân, lịch thôn tính

> Sinh bởi `tools/anh/t146_dai_kiep_dai_duc.py` (seed 146). **Nội dung thử nghiệm, chưa duyệt.** Dữ liệu: `du_lieu/dai_duc_dai_kiep.json`. `n` (tổng số ngày từ lúc tin đồn tới đại kiếp) hiện đặt **540** làm tham số, tuỳ độ khó. Bối cảnh tổng: `15-dai-cuc-dai-kiep.md`.

## 1. Các pha

| Pha | Tên | Ngày |
|---|---|---|
| P0 | Tin đồn | 0–54 |
| P1 | Điềm báo | 54–162 |
| P2 | Huyết tẩy khởi phát | 162–297 |
| P3 | Thôn tính hàng loạt | 297–432 |
| P4 | Thu hoạch và đại kiếp | 432–540 |

## 2. Chuỗi sự kiện (15)

| Mã | Pha | Ngày ≈ | Sự kiện | Điều kiện | Hệ quả chính |
|---|---|---|---|---|---|
| DK-00 | P0 | 0 | Hệ thống nhập vào | mở ván | mở các tính năng mô phỏng tương lai; bắt đầu đồng hồ n ngày |
| DK-01 | P0 | 11 | Tin lạ từ Dực Kinh | ngày 0.02n | mở chuỗi nghe ngóng; kích hoạt Thiên Nhĩ Các |
| DK-02 | P1 | 65 | Triều đình tăng binh | DK-01 hoặc ngày ≥ 0.12n | sinh băng tầng 5 (SK-02); giá hàng tăng; thù với Triều đình theo hành vi |
| DK-03 | P1 | 97 | Người mất tích ở các thôn | ngày ≥ 0.18n | mở các ẩn thế (AT-DC-03 nhìn thấy người trống đầu tiên) |
| DK-04 | P1 | 130 | Thiên Nhĩ Các bán bản đồ "điểm bất thường" | DK-01 | mở nhãn bản đồ về khu bị nhắm; vài thế lực săn bản đồ |
| DK-05 | P2 | 173 | Đại hội phòng thủ chính đạo | ngày ≥ 0.32n | sáp nhập phòng thủ bắt đầu; liên minh mới; vài chủ khu mất chỗ dựa |
| DK-06 | P2 | 205 | Huyết tẩy khởi phát | ngày ≥ 0.38n | thù cấp cao với hắc đạo nếu ngăn; mở nhánh gia nhập phân đà hắc đạo (đường tắt tăng nấc, nhưng mất đạo nghĩa) |
| DK-07 | P2 | 243 | Manh mối đầu tiên: kinh cổ | AT-DC-04 phát hiện | mở chuỗi bằng chứng (1/3); Thiền Sơn Tự truy tìm kinh |
| DK-08 | P2 | 219 | Khu thôn đầu tiên bị thôn tính | ngày đầu trong lịch | mở cơ chế thôn tính: khu đổi chủ thành điểm liên lạc/chi đà; băng tầng 5 sinh ra |
| DK-09 | P3 | 313 | Sứ giả không phàm | ngày ≥ 0.58n | mở chuỗi bằng chứng (2/3); đánh dấu thế lực tay sai |
| DK-10 | P3 | 351 | Huyền Ảnh Vệ thanh lọc | ngày ≥ 0.65n | mở chuỗi bằng chứng (3/3) nếu Cô Nguyệt sống; thù với Triều đình |
| DK-11 | P3 | 389 | Phản bội: một chính phái thành tay sai | ngày ≥ 0.72n | thế lực đổi khối: quan hệ mặc định đổi theo (xem quan_he.json) |
| DK-12 | P3 | 421 | Cao nhân ra tay | AT-DC-07 chọn | mở nhánh kết cục; Đại Tông Sư thứ 5 của Đại Dực xuất hiện |
| DK-13 | P4 | 459 | Thu hoạch | ngày ≥ 0.85n | quyết định kết cục Đại Dực (xem phần kết) |
| DK-14 | P4 | 513 | Đại kiếp đỉnh điểm | ngày ≥ 0.95n | kết thúc thử nghiệm Đại Dực; chuyển sang pha tiếp theo (các nước khác, chưa thiết kế) |

Mô tả, tín hiệu báo trước và lựa chọn đầy đủ: trong json. Sự kiện cái cớ đã có (`10`: SK-01…SK-24) vẫn dùng làm nền; chuỗi này là dòng chính phủ lên chúng.

## 3. Bảy ẩn thế cao nhân

Điều kiện thiết kế: tối đa nấc 15, **trừ Quan Thiên Lão Nhân (nấc 16)** được tính là Đại Tông Sư thứ 5 của Đại Dực (cap 5). Mỗi người có công pháp riêng, **duy nhất trên thế giới**, thử thách, tin đồn để phát hiện, và số phận nếu bỏ mặc.

| Mã | Tên (hiệu) | Nấc | Khu | Chủ khu | Công pháp | Phát hiện qua |
|---|---|---|---|---|---|---|
| AT-DC-01 | Hà Lão Hán (lão nông ẩn cư) | 14 | Cúc Lý Xóm | Ngô Gia Trang | Quy Tức Công | ngón nghề cũ: cầm cuốc đúng thế sơn bộ pháp, thương tích kiếm cũ; Khất Hành Bang đồn "lão Hà làm ruộng mà chẳng bao giờ bị cướp" |
| AT-DC-02 | Mặc Lão Thiết (thợ rèn già) | 13 | Ninh Hà Điếm | Lò Rèn Âu | Phá Kiếp Thiết (chế binh khí) | binh khí từ lò này lạ: không chất thép thường; Thạch Hành Mặc Môn Lũy từng tìm không thấy |
| AT-DC-03 | Bạch Y Bà Bà (thầy lang ở y quán) | 13 | Nguyệt Lý Thôn | Y Quán Phan | Cứu Huyết Thuật | đồn thầy lang này cứu được ca nào cũng sống; thương lái thuốc thấy "người mất tích" kéo tới y quán trốn |
| AT-DC-04 | Tịnh Không Đại Sư (tăng nhân quét lá) | 15 | Hạc Tuyền Trấn | Hạc Tuyền Võ Quán | Kim Thân Quy Nguyên Công | tăng nhân quét lá "không bao giờ chạm đất": lá rơi không dính; Thiền Sơn Tự cấm nhắc đến |
| AT-DC-05 | Cô Nguyệt (kiếm khách mù) | 15 | Liễu Giản Xóm | Liễu Giản Lãng Hội | Tâm Kiếm | đồn có kiếm khách mù đánh bại cả tiêu sư; Ngân Hình Môn ngầm hỏi thăm |
| AT-DC-06 | Cửu Chỉ Lão Ăn Mày (trưởng lão Khất Hành Bang về hưu) | 14 | Nhạn Đài Thôn | Nhạn Đài Đảng | Bách Bộ Thần Hành | ăn mày ở vùng này tin nhau lạ; Khất Hành Bang không thừa nhận ông còn sống |
| AT-DC-07 | Quan Thiên Lão Nhân (ẩn thế Đại Tông Sư (tính vào Đại Tông Sư quốc gia của Đại Dực: thứ 5)) | 16 | Hưng Tuyền Trấn | Hưng Tuyền Kiếm Đường | Quan Thiên Pháp | võ quán của ông "chưa từng nhận môn sinh"; chỉ có tin đồn "thầy xem sao", Thiên Nhĩ Các từng tìm không ra |

### AT-DC-01 Hà Lão Hán

- **Tiểu sử:** Từng là Chưởng Quản Hộ Sơn Trưởng Lão của Huyền Cực Tông, rời tông sau một mối thù chưa trả; giả làm lão nông gần Hạo Nhạc.
- **Thử thách:** Giúp ông xong việc đồng áng trong 7 ngày mà không dùng võ; ông thử xem người chơi có chịu nhẫn không.
- **Biết về đại kiếp:** Biết các môn phái lớn đã nhận được "lệnh" lạ từ trên cao trước đại kiếp; chỉ nói khi tin người chơi.
- **Số phận nếu bỏ mặc / nếu bảo vệ:** bị Thiên Ngoại Lâu hoặc Hắc Thiên Ma Giáo săn (để hút tinh huyết) ở pha P3; nếu người chơi bảo vệ thì sống và truyền Quy Tức Công

### AT-DC-02 Mặc Lão Thiết

- **Tiểu sử:** Tàn dư Mặc Môn (liên quan Thạch Hành Mặc Môn Lũy): giữ bản vẽ "Phá Kiếp Thiết", thứ kim loại có thể gây thương cho thể xác bị luyện hoá.
- **Thử thách:** Mang khoáng hoặc xương thú từ VY-14 về; ông kiểm tra nguồn gốc.
- **Biết về đại kiếp:** Nhận ra loại thép lạ từ "sứ giả" (có hoa văn không thuộc phàm gian)
- **Số phận nếu bỏ mặc / nếu bảo vệ:** bị Thiên Cơ Khôi Lỗi Các hoặc Huyền Ảnh Vệ thu hồi bản vẽ ở P3; nếu bảo vệ thì cho phép chế binh khí cho cả phe người chơi

### AT-DC-03 Bạch Y Bà Bà

- **Tiểu sử:** Từng là Trưởng Lão Vạn Thảo Đan Minh, rút khỏi Minh vì không chịu thí nghiệm sống.
- **Thử thách:** Cứu một bệnh nhân nguy kịch đúng cách, không bỏ ai.
- **Biết về đại kiếp:** Đã chứng kiến người "trống huyết" đầu tiên (triệu chứng huyết tẩy)
- **Số phận nếu bỏ mặc / nếu bảo vệ:** y quán bị Vạn Thảo Đan Minh (nhánh phục tùng) hoặc hắc đạo xâm chiếm; nếu bảo vệ thì y quán thành nơi trú ẩn

### AT-DC-04 Tịnh Không Đại Sư

- **Tiểu sử:** Phương trượng cũ của một chùa nhỏ ở sườn Thiền Sơn; nhường chức rồi ở ẩn sau khi đọc một quyển kinh cổ về "nuôi người như nuôi cỏ".
- **Thử thách:** Hỏi 3 câu về nhân quả; trả lời bằng việc làm, không bằng lời.
- **Biết về đại kiếp:** Có quyển kinh cổ mô tả "khi mây mưa đổi dòng, thế gian bị gặt hái"; đây là manh mối lớn đầu tiên về nuôi nhốt
- **Số phận nếu bỏ mặc / nếu bảo vệ:** bị Thiền Sơn Tự thủ phái hoặc Triều Đình truy tìm kinh cổ; nếu bảo vệ thì đưa người chơi manh mối đại kiếp

### AT-DC-05 Cô Nguyệt

- **Tiểu sử:** Từng là Kim Bài Bộ Đầu số một, bị mù trong một vụ án oan, sống lang bạt.
- **Thử thách:** Minh oan cho ông (liên kết SK-06 Bị oan án).
- **Biết về đại kiếp:** Nghe thấy tiếng "mệnh lệnh" lạ trong cung (vụ án oan có liên quan)
- **Số phận nếu bỏ mặc / nếu bảo vệ:** bị Huyền Ảnh Vệ diệt khẩu ở P3; nếu bảo vệ, ông làm chứng và đưa bằng chứng

### AT-DC-06 Cửu Chỉ Lão Ăn Mày

- **Tiểu sử:** Từng là Tứ Đại Trưởng Lão Khất Hành Bang, rời bang để giữ đường dây tin tức riêng.
- **Thử thách:** Giúp nhóm ăn mày giữ nơi trú trong mùa đông (liên kết SK-12).
- **Biết về đại kiếp:** Biết ở đâu có "người mất tích"; bản đồ tin của ông chính xác hơn bình thường
- **Số phận nếu bỏ mặc / nếu bảo vệ:** nhóm ăn mày bị Thiên Ngoại Lâu thanh trừng; nếu bảo vệ thì nâng độ chính xác nghe ngóng

### AT-DC-07 Quan Thiên Lão Nhân

- **Tiểu sử:** Quan sát thiên tượng và nhân quả; đã dự đoán đại kiếp 30 năm trước và rút lui tránh cuộc chiến giữa các môn phái; thiên đạo "nhìn" ông nên ông là mắt xích để hệ thống gặp người chơi.
- **Thử thách:** Mang đến ba bằng chứng của đại kiếp (từ AT-DC-02, AT-DC-04, AT-DC-05).
- **Biết về đại kiếp:** Biết gần như toàn bộ: Tu Chân giới nuôi nhốt, huyết tẩy là cách cao tầng tăng cơ hội sống; cũng nói tới Thiên Đạo (hệ thống)
- **Số phận nếu bỏ mặc / nếu bảo vệ:** nếu 3 bằng chứng chưa đủ: ông chọn đi một mình, mất manh mối; nếu đủ: giúp người chơi chống lại hoặc rời khỏi đại kiếp

### Số phận ẩn thế khi khu bị thôn tính

| Ẩn thế | Số phận | Về chính vị |
|---|---|---|
| Hà Lão Hán | về Huyền Cực Tông làm Hộ Sơn Trưởng Lão (chính vị cũ), nếu không bị săn trước | Huyền Cực Tông |
| Mặc Lão Thiết | về Thạch Hành Mặc Môn Lũy làm Đại Sư Phụ, mang bản vẽ | Thạch Hành Mặc Môn Lũy |
| Bạch Y Bà Bà | đưa dân trốn đi nơi khác; có thể theo người chơi nếu hảo cảm ≥ 25 | — |
| Tịnh Không Đại Sư | về Thiền Sơn Tự (chính vị Phương Trượng cũ) để bảo vệ kinh cổ | Thiền Sơn Tự |
| Cô Nguyệt | bị Huyền Ảnh Vệ diệt khẩu nếu người chơi không bảo vệ | — |
| Cửu Chỉ Lão Ăn Mày | về Khất Hành Bang làm Tứ Đại Trưởng Lão (nối lại mạng tin) | Khất Hành Bang |
| Quan Thiên Lão Nhân | rời Đại Dực một mình nếu bằng chứng chưa đủ; ở lại nếu đủ | — |

## 4. Lịch thôn tính 44 khu có tên của Đại Dực

- **Bị bảo vệ:** 3 nơi sinh (chọn 1 khi bắt đầu; bảo vệ đến ngày 486) và 7 khu của ẩn thế (đến khi chuỗi xong hoặc ngày 459). **34 khu còn lại đều bị thôn tính** (tổng 34/44 khu có tên, khoảng 77%) theo áp lực (gần cứ điểm bạo lực, kinh đô, có chi đà thế lực lớn).
- Số khu bị thôn tính theo pha: P2 8, P3 24, P4 12.
- Lý do: trung_binh_phong_thu 20, huyet_te 12, tay_sai_thu_hoach 7, mua_dut 5.
- **Kết cục từng khu:** bị diệt hoàn toàn 8, đổi chủ 15, thành ổ thế lực lớn hơn 11. Khi khu bị thôn tính, **cơ duyên của khu mất** (dịch vụ riêng, nhiệm vụ nhỏ, tài nguyên; thêm chuỗi gắn khu nếu là khu điểm nhấn); ẩn thế rời đi hoặc về chính vị (bảng ở mục 3).

| Ngày | Khu | Địa tầng | Bên thôn tính | Lý do | Kết cục | Báo trước (14 và 7 ngày) |
|---|---|---|---|---|---|---|
| 219 | Hạnh Phố Thành | T2 | Triều Đình Đại Dực (Lục Bộ & Cấm Quân) | trung_binh_phong_thu | bi_diet | quan phủ dán cáo thị trưng binh; tăng thuế lương thảo |
| 231 | Đông Kiều Trấn | T3 | Cửu Long Hải Đạo Đoàn | huyet_te | doi_chu | bóng áo đen ở nghĩa địa; người mất tích ban đêm, xác "trống" không có vết thương |
| 234 | Tinh Lĩnh Thành | T2 | Triều Đình Đại Dực (Lục Bộ & Cấm Quân) | trung_binh_phong_thu | doi_chu | lính lạ hỏi số đinh; tăng thuế lương thảo |
| 237 | Cúc Khẩu Trấn | T3 | Cửu Châu Thương Minh | mua_dut | doi_chu | giá lương thực tăng; thương nhân hỏi mua ruộng, lò rèn, y quán |
| 269 | Phong Bình Trấn | T3 | Thiên Lang Minh | tay_sai_thu_hoach | thanh_o | chủ khu nhận quà hậu hĩnh; người lạ ghi chép số dân |
| 273 | Kim Hương Trấn | T3 | Huyền Ảnh Vệ & Ngân Hình Môn | trung_binh_phong_thu | doi_chu | lính lạ hỏi số đinh; tăng thuế lương thảo |
| 284 | Bắc Đài Trấn | T3 | Hắc Thiên Ma Giáo | huyet_te | thanh_o | bóng áo đen ở nghĩa địa; người mất tích ban đêm, xác "trống" không có vết thương |
| 292 | Kim Đài Trấn | T3 | Trấn Hải Bát Phương Tiêu Cục | mua_dut | doi_chu | giá lương thực tăng; tiền trang đòi nợ gấp |
| 310 | Phong Pha Trấn | T3 | Cổ Thần Minh | tay_sai_thu_hoach | bi_diet | chủ khu nhận quà hậu hĩnh; chợ bị cấm bán thuốc bổ |
| 313 | Dương Kiều Trấn | T3 | Huyền Ảnh Vệ & Ngân Hình Môn | trung_binh_phong_thu | thanh_o | lính lạ hỏi số đinh; tăng thuế lương thảo |
| 314 | Cúc Quan Trấn | T3 | Triều Đình Đại Dực (Lục Bộ & Cấm Quân) | trung_binh_phong_thu | thanh_o | tăng thuế lương thảo; lính lạ hỏi số đinh |
| 319 | Phúc Cảng Trấn | T3 | Triều Đình Đại Dực (Lục Bộ & Cấm Quân) | trung_binh_phong_thu | doi_chu | tăng thuế lương thảo; lính lạ hỏi số đinh |
| 354 | Nam Lĩnh Thôn | T4 | Thiên Ngoại Lâu | huyet_te | bi_diet | bóng áo đen ở nghĩa địa; trẻ khoẻ mạnh bỗng suy nhược |
| 354 | Lạc Phố Trang | T4 | Thiên Cơ Khôi Lỗi Các | tay_sai_thu_hoach | bi_diet | chủ khu nhận quà hậu hĩnh; người lạ ghi chép số dân |
| 356 | Giang Lộ Thôn | T4 | Huyền Ảnh Vệ & Ngân Hình Môn | trung_binh_phong_thu | thanh_o | quan phủ dán cáo thị trưng binh; tăng thuế lương thảo |
| 357 | Kim Hà Thôn | T4 | Triều Đình Đại Dực (Lục Bộ & Cấm Quân) | trung_binh_phong_thu | doi_chu | lính lạ hỏi số đinh; quan phủ dán cáo thị trưng binh |
| 357 | Tùng Pha Thôn | T4 | Cổ Thần Minh | tay_sai_thu_hoach | thanh_o | chợ bị cấm bán thuốc bổ; chủ khu nhận quà hậu hĩnh |
| 357 | Cúc Cốc Thôn | T4 | Hắc Thiên Ma Giáo | huyet_te | bi_diet | người mất tích ban đêm, xác "trống" không có vết thương; trẻ khoẻ mạnh bỗng suy nhược |
| 363 | Kim Uyển Thôn | T4 | Cổ Thần Minh | tay_sai_thu_hoach | doi_chu | người lạ ghi chép số dân; chợ bị cấm bán thuốc bổ |
| 363 | Tây Châu Trang | T4 | Thiết Mộc Hãn Tộc | tay_sai_thu_hoach | doi_chu | người lạ ghi chép số dân; chợ bị cấm bán thuốc bổ |
| 371 | Bình Khẩu Trang | T4 | Cửu Long Hải Đạo Đoàn | huyet_te | thanh_o | trẻ khoẻ mạnh bỗng suy nhược; bóng áo đen ở nghĩa địa |
| 375 | Hạnh Lộ Trang | T4 | Triều Đình Đại Dực (Lục Bộ & Cấm Quân) | trung_binh_phong_thu | thanh_o | lính lạ hỏi số đinh; quan phủ dán cáo thị trưng binh |
| 375 | Thanh Lý Xóm | T4 | Huyền Ảnh Vệ & Ngân Hình Môn | trung_binh_phong_thu | thanh_o | quan phủ dán cáo thị trưng binh; tăng thuế lương thảo |
| 376 | Khánh Kiều Điếm | T4 | Thiên Nhĩ Các | mua_dut | doi_chu | thương nhân hỏi mua ruộng, lò rèn, y quán; giá lương thực tăng |

(Hiển thị 24/44 khu đầu tiên theo ngày; toàn bộ trong json.)

## 5. Điều đã kiểm và chưa kiểm

- Đã tự kiểm (`t142`): mọi ngày thôn tính nằm trong [0, n]; mọi khu bảo vệ hợp lệ; ẩn thế không vượt trần Đại Tông Sư của Đại Dực.
- Chưa kiểm: nhịp thôn tính có hợp với độ dài ván không (n = 540 ngày là giả định); tỉ lệ khu bị nuốt (khoảng 77% số khu có tên) có quá cao không; chuỗi bằng chứng 3/3 có khả thi.
