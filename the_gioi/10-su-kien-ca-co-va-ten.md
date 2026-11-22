# Thế lực động (tầng 5): sự kiện cái cớ, bộ sinh tên, thăng cấp, soán ngôi, đồng đội

Bổ sung cho `09-the-luc-dong.md`. Sinh bởi `tools/anh/t140_the_luc_dong_data.py`. **Đề xuất, cần test; số liệu tham khảo.** Dữ liệu: `du_lieu/su_kien_ca_co.json`, `ten_the_luc_dong.json`, `the_luc_dong_quy_tac.json`.

## 1. Sự kiện cái cớ (24 sự kiện)

Mỗi sự kiện là một storylet: có điều kiện kích hoạt, **tín hiệu báo trước** (để nguy hiểm công bằng), lựa chọn của người chơi, và hệ quả nếu bỏ mặc. Nhóm: kinh tế, chính trị, chiến sự, tự nhiên, cá nhân.

| Mã | Sự kiện | Nhóm | Kiểu băng | Điều kiện | Tín hiệu báo trước | Nếu bỏ mặc |
|---|---|---|---|---|---|---|
| SK-01 | Mất mùa liên tiếp | kinh_te | tho_phi, lang_nhan | vùng nông nghiệp/làng; mùa đông hoặc hạn; ≥ 2 mùa xấu | giá lương thực tăng, dân bỏ làng | sinh băng thổ phỉ nhỏ, ở lại 1–2 năm |
| SK-02 | Thuế nặng, sưu cao | chinh_tri | tho_phi | nước có quan phủ tham nhũng (Đại Dực, Vân Thủy); nút có Tri Huyện/Thành Chủ | tin dán cáo thị tăng thuế, quan lại cưỡng đoạt | băng chống thuế, dễ được dân ủng hộ |
| SK-03 | Lính đào ngũ | chien_su | tho_phi, linh_danh_thue | quanh biên ải (Khuyết Môn) hoặc sau chiến dịch; lương quân đội bị nợ | tin lương quân bị nợ, lính gầy yếu | băng có kỷ luật, nấc đồng đều, nguy hiểm hơn thổ phỉ thường |
| SK-04 | Chiến sự kết thúc, mất hợp đồng | chien_su | linh_danh_thue | sau xung đột Khuyết Môn / hải lộ; đoàn đánh thuê không còn việc | giá thuê hạ, nhiều đao khách trên đường | đoàn thuê thành băng tự lập hoặc tản mát |
| SK-05 | Môn phái bị diệt | chinh_tri | tan_du_mon_phai | thế lực C3/C4 bị diệt (bởi thế lực lớn, nội loạn); còn ≥ 3 đệ tử sống | tin hỏa hoạn sơn môn, người chạy nạn | băng tàn dư; có thể xin quy phục hoặc lập lại phái |
| SK-06 | Bị oan án, truy nã | chinh_tri | sat_thu_luc_lam, tho_phi | NPC bị Ngân Hình Môn / Huyền Ảnh Vệ truy nã; có bạn cùng cảnh | cáo thị truy nã, người bỏ trốn | băng truy nã, quan phủ tăng áp lực |
| SK-07 | Tù binh trốn thoát | chien_su | sat_thu_luc_lam, tho_phi | nút có nhà ngục (Chiếu Ngục, đại lao); thủ lĩnh bị bắt | tin vượt ngục | băng liều mạng, nấc cao hơn trung bình khu |
| SK-08 | Thế lực lớn chèn ép bến | kinh_te | thuy_tac, lang_nhan | bến sông/hồ/cảng; thương hội hoặc thủy quân độc quyền | giá thuê thuyền tăng, ngư dân phản ứng | băng thủy tặc vùng bến |
| SK-09 | Cạnh tranh bến cảng | kinh_te | thuy_tac | giữa hai nhóm; hải lộ Đông | nhiều vụ đánh nhau ở cảng | băng tách từ bang cũ |
| SK-10 | Tách khỏi thế lực mẹ | chinh_tri | tho_phi, thuy_tac, sat_thu_luc_lam | thành viên cấp 3–4 bất mãn; thủ lĩnh yếu đi hoặc chết | tin nội bộ chia rẽ | băng con của C4/C3, quan hệ thù với mẹ |
| SK-11 | Thương nhân bị cướp liên tiếp | kinh_te | tho_phi, thuy_tac | đường thương lộ; nút có bậc ≥ 3; tiêu cục yếu | giá hộ tống tăng, tiêu sư bị thương | cảm hứng cho băng mới ở nút kề |
| SK-12 | Dịch bệnh, đói kém | kinh_te | lang_nhan, tho_phi | làng, thị trấn; sau dịch | người bệnh, giá thuốc tăng | nhóm lang thang, tan nhanh hoặc đóng thành băng |
| SK-13 | Chướng khí, cấm địa mở | tu_nhien | sat_thu_luc_lam, tho_phi | gần cấm địa (CĐ-01…06); đêm trăng khuyết | báo cáo thú lạ, người mất tích | băng nhỏ liều mạng sống quanh cấm địa |
| SK-14 | Thương hội thuê rồi bỏ | kinh_te | linh_danh_thue, tho_phi | thương hội quỵt tiền người thuê | tin quỵt lương, kiện cáo | băng thù thương hội; đánh vào hàng của họ |
| SK-15 | Thủ lĩnh cũ chết, quyền lực bỏ trống | chinh_tri | tho_phi, thuy_tac, sat_thu_luc_lam | băng C5/C4 có thủ lĩnh chết; ≥ 2 phó cạnh tranh | tin thủ lĩnh bị hại hoặc già yếu | băng tách đôi |
| SK-16 | Nợ máu chưa trả | ca_nhan | sat_thu_luc_lam, tan_du_mon_phai | NPC có thù (huyết cừu trở lên); người nhà bị giết | tin có người lùng thủ phạm | băng sát thủ nhỏ, tan khi xong thù |
| SK-17 | Khởi nghĩa nông dân | chinh_tri | tho_phi | chuỗi SK-01 + SK-02 liên tiếp; ≥ 2 nút kề | tin nổi dậy lan | băng lớn tạm thời; có thể nâng cấp lên C4 |
| SK-18 | Người ngoại quốc lưu lạc | ca_nhan | lang_nhan, linh_danh_thue | người từ nước khác (Thiết Lân, Phù Hải…) lạc sang | người lạ, tiếng lạ | nhóm nhỏ, ít gây hại |
| SK-19 | Tù nhân lưu đày | chinh_tri | sat_thu_luc_lam, lang_nhan | nút biên cương; lệnh lưu đày | đoàn lưu đày đi qua | nhóm nhỏ liều mạng |
| SK-20 | Sa mạc cạn nước | tu_nhien | tho_phi, lang_nhan | vùng Sa Đà; nguồn nước giảm | giếng cạn, đoàn lạc đà tăng giá | băng sa mạc, thù Hội Kỵ Mã |
| SK-21 | Bão lớn phá thuyền | tu_nhien | thuy_tac | ven biển, hải lộ; sau bão | bão lớn, thuyền hỏng | băng thủy tặc nhỏ, ít bền |
| SK-22 | Phát hiện mỏ / bảo vật | tu_nhien | tho_phi, sat_thu_luc_lam | vùng núi, hoang dã; có tin đồn | đồn đại, người lạ vào núi | băng giữ mỏ, thù người ngoài |
| SK-23 | Thế lực lớn sụp đổ, đệ tử tản mác | chinh_tri | tan_du_mon_phai, linh_danh_thue | thế lực C2/C3 mất thủ lĩnh hoặc bị diệt | tin biến cố nội bộ | nhiều băng nhỏ cùng lúc, cạnh tranh nhau |
| SK-24 | Người chơi bị chèn ép | ca_nhan | tho_phi, thuy_tac, sat_thu_luc_lam, linh_danh_thue, lang_nhan | người chơi có ≥ 3 NPC thân (hảo cảm ≥ 25) cùng bị đe doạ | bạn bè bị truy nã hoặc đuổi khỏi làng | mở khung "băng của người chơi" |

Chi tiết mô tả và các lựa chọn của người chơi: trong `su_kien_ca_co.json`. Hai sự kiện đặc biệt:

- **SK-17 Khởi nghĩa nông dân:** chỉ kích hoạt khi SK-01 và SK-02 xảy ra liên tiếp ở ≥ 2 nút kề; cho phép nhiều băng nhỏ gộp thành một băng lớn tạm thời.
- **SK-24 Người chơi bị chèn ép:** mở khung *băng của người chơi* (mục 4).

## 2. Bộ sinh tên

Tên = ghép thành phần theo định dạng của từng kiểu băng, **không trùng 99 thế lực cố định** (kể cả tên cũ) và không trùng băng đang sống. Biệt hiệu thủ lĩnh = {tiền tố} + {con vật/vũ khí}.

| Kiểu | Số tổ hợp | Mẫu |
|---|---|---|
| tho_phi | 1155 | Báo Nguyệt Lĩnh Bang; Hắc Cốc Đường; Lang Giản Đảng; Lang Phong Đảng; Thanh Nham Doanh; Tử Khê Bang |
| thuy_tac | 540 | Bạch Bến Thủy Trại; Hải Khẩu Phỉ Đoàn; Kình Giang Bang; Xích Giang Hải Đạo Đoàn; Xích Khẩu Thủy Trại; Đằng Loan Thủy Trại |
| sat_thu_luc_lam | 432 | Hàn Huyệt Lâu; Mặc Kiếm Tổ; Mặc Nha Lâu; U Đao Tổ; Vô Thanh Huyệt Hội; Ảnh Kiếm Lâu |
| linh_danh_thue | 252 | Hồng Kiếm Binh Đoàn; Hồng Kỳ Đội; Kim Cung Đoàn; Thiên Lý Kỳ Đoàn; Thiên Lý Kỵ Đội; Thiên Lý Mâu Binh Đoàn |
| lang_nhan | 140 | Hành Lữ Quán; Hành Nhân Đoàn; Lưu Lữ Hội; Lưu Lữ Quán; Phiêu Nhân Quán; Vô Gia Bộ Quán |
| tan_du_mon_phai | = số thế lực bị diệt | "Tàn Dư " + tên phái gốc |

Biệt hiệu thủ lĩnh (mẫu): Cửu Chỉ Kiếm, Nhị Ưng, Thiết Chưởng Xà, Hắc Diện Báo, Phi Lang, Thiết Chưởng Quy. Số tổ hợp từ 140 (lãng nhân) đến 1.155 (thổ phỉ): đủ cho trần 25–40 băng cùng lúc. Một vài tổ hợp nghe gượng (ví dụ "Bạch Bến Thủy Trại"), nên cần lọc tay bảng thành phần khi duyệt.

## 3. Thăng cấp / hạ cấp (mọi tầng, tuỳ chọn)

Thống kê hiện có (từ dữ liệu 99 thế lực):

| Tầng | Số thế lực | Quân số (min / trung vị / max) | Nấc thủ lĩnh |
|---|---|---|---|
| C1 | 5 | 100 / 15000 / 50000 | 17–18 |
| C2 | 15 | 240 / 4000 / 18000 | 13–18 |
| C3 | 34 | 150 / 300 / 1200 | 9–15 |
| C4 | 25 | 20 / 35 / 60 | 5–7 |

**Điều kiện thăng (đề xuất):**

| Từ → lên | Quân số tối thiểu | Nấc thủ lĩnh tối thiểu | Nút kiểm soát | Thành tích | Xác suất/năm khi đủ điều kiện |
|---|---|---|---|---|---|
| C5 → C4 | 20 | 5 | 1 | giữ ≥ 1 năm, thắng ≥ 3 lần đụng độ, không bị diệt | 0.15 |
| C4 → C3 | 120 | 9 | 1 | giữ ≥ 3 năm, có 3 cấp 3 (trưởng lão) đạt nấc ≥ 8, có công pháp riêng hoặc truyền thừa | 0.04 |
| C3 → C2 | 1500 | 13 | 2 | giữ ≥ 8 năm, thủ lĩnh nấc ≥ 13, có ≥ 1 chi nhánh ngoài nút nhà (rất hiếm; nên mở như sự kiện lớn, không tự động) | 0.01 |
| C2 → C1 | 8000 | 17 | 3 | xuyên quốc: có mặt ở ≥ 2 nước (chỉ qua sự kiện kịch bản, không tự động) | 0.0 |

**Điều kiện hạ:** C4→C5 khi quân số < 12 hoặc mất cơ sở và thủ lĩnh; C3→C4 khi quân số < 60 hoặc thủ lĩnh chết không người kế thừa nấc ≥ 9; C2→C3 khi quân số < 800 hoặc mất ≥ 2 nút nhà.

Chú ý: hai bậc cao (C3→C2, C2→C1) **rất hiếm** và nên là sự kiện lớn, không phải tự động; thăng C5→C4 và C4→C3 có thể tự động. Khi thăng, thế lực nhận mẫu chức vụ của tầng mới (`08-chuc-vu.md`), mở thêm vị trí cho NPC.

## 4. Băng của người chơi và soán ngôi

**Lập băng:** khi SK-24 hoặc khi người chơi chủ động đủ điều kiện (≥ 3 NPC theo, có chỗ đứng). Người chơi là thủ lĩnh (cấp 1) của một thế lực tầng 5 và chịu hậu quả giống băng NPC.

**Đồng đội theo hay rời:**

- Gia nhập khi hảo cảm ≥ 25 (ngưỡng "quen biết" của engine, thang −100…100).
- Ở lại khi hảo cảm ≥ 0.
- Rời đi khi hảo cảm < 0 (kiểm tra mỗi tuần): −1…−24 cảnh báo, rời sau 1–2 kỳ; < −25 rời ngay, có thể thành đối thủ.
- Tăng hảo cảm: cứu mạng, chia chiến lợi phẩm, trả thù cho họ, cho chỗ nương thân. Giảm: bỏ mặc khi bị truy nã, chia không công bằng, đưa vào trận nguy hiểm mà không cứu, trái đạo nghĩa của họ.

**Soán ngôi:** người chơi hoặc thủ lĩnh khác có thể thay thủ lĩnh một thế lực có sẵn (mọi tầng) nếu đủ khả năng. Năm cách, mỗi cách hợp với một số lĩnh vực:

| Cách | Hợp với | Điều kiện |
|---|---|---|
| Tỷ võ đoạt chức | kiem_dao_phai, dao_mon, khat_cai_bang, man_toc | thắng thủ lĩnh trong thách đấu; nấc ≥ nấc thủ lĩnh − 1; cấp 2–3 chấp nhận |
| Ám sát, đảo chính | ma_giao_sat_thu, hai_tac_thuy_phi, tho_phi, sat_thu_mat_dao | hạ thủ lĩnh; ≥ 50% cấp 3–4 theo; cấp 2 bị khống chế |
| Kế vị chính thống | hao_toc_khai_mo, thuong_tai_chinh, phat_mon | được thủ lĩnh chọn hoặc có quan hệ huyết thống/thầy trò; cần ≥ 2 trưởng lão ủng hộ |
| Mua lại / cổ phần | thuong_tai_chinh, tieu_cuc, dan_duoc | trả ≥ giá trị thế lực; hội đồng đồng ý |
| Chiêu an, nhập vào | tho_phi, linh_danh_thue, lang_nhan | thế lực yếu quy phục thế lực mạnh, thủ lĩnh cũ chuyển thành cấp 2–3 |

Hậu quả: thế lực cha/con phản ứng (cha_chua_duyet → quan hệ cha–con có thể đứt); quan hệ theo luật mặc định tính lại theo khối của thủ lĩnh mới; thủ lĩnh cũ nếu còn sống: mối thù hoặc quy phục; thế lực cùng khối: hảo cảm đổi theo "chính thống" (soán đoạt thì giảm, kế vị chính thống thì tăng); người chơi mất tự do nếu giữ chức: phải gánh nhiệm vụ thủ lĩnh.

Giới hạn: người chơi chỉ soán thế lực có nấc thủ lĩnh ≤ nấc người chơi + 2 (tham khảo); C0/C1 chỉ qua kịch bản hoặc điều kiện rất cao.

## 5. Việc còn lại

- **Bản demo** để đo số lượng (trần 25–40) và cảm giác sinh/diệt băng (bạn đã nêu cần demo).
- Soạn chi tiết lời văn và hệ quả từng sự kiện (hiện mới ở mức khung).
- Rà tay danh sách "điểm hở" của bản đồ trước khi gắn sự kiện theo vùng.
- Quyết giá trị `xac_suat_moi_nam` sau khi chạy mô phỏng.
