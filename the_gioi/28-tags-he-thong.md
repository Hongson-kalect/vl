# Kiểm tra TAGS: hiện có, tác dụng, thiếu (sinh bởi t154_tags_audit.py, 2026-11-19)

> Phần "hiện có" **lấy tự động từ `game/data.js` và `game/engine.js`**; phần "đề xuất" chỉ là **cơ chế** (chưa có số). Dữ liệu: `du_lieu/tags_he_thong.json`.

## 1. Tóm tắt phát hiện

- Game hiện có **5 hệ "tag"**: thân phận (13), tính cách (21), mục tiêu (5), đường đi (4), cùng các thuộc tính NPC (tham vọng, thiện ác, hận…). Dữ liệu thế giới (`the_gioi/`) có thêm tag cho **thế lực, nước, địa điểm, kĩ năng**, nhưng chưa nối vào game.
- **Thân phận không có tác dụng số riêng** (chỉ có tương tác với tag khác): Bình dân, Võ nhân, Giang hồ, Sơn tặc. Chúng chỉ ảnh hưởng qua bảng hợp/khắc.
- **Phân phe đại cục** chỉ mới có cho **35/99** thế lực (Đại Chu); các nước khác chưa có.
- Tính cách **đủ cho tương tác hằng ngày** (hảo cảm, mua bán, tin tức) nhưng **thiếu tính cách cho hành vi tự hành lớn**: đồ sát, bảo vệ hay bỏ chạy, phản bội, trung thành, ham võ công.
- Thân phận **thiếu nhiều kiểu người của thế giới mới** (ma đạo, sát thủ, tăng nhân, đạo sĩ, độc sư, quân nhân, hải tặc…).
- **Trạng thái động** (đang giao chiến, bị truy nã, mang cừu hận, giữ thần công, tị nạn…) chưa là tag: chưa có cách hệ thống để mô phỏng và hiển thị.

## 2. Thân phận (hiện có)

| Tag | Tên | Tác dụng số | Cặp tương tác | Mô tả trong game |
|---|---|---|---|---|
| `khat_cai` | Khất cái | watchInfo 0.4, infoPrice 1.15, intel 1.4, tradeWatch 0.7, loan -9999 | 9 | Làm việc với tin tức rất giỏi: ít bị nghi ngờ khi bán tin (chú ý chỉ 40%), bán được giá hơn 15%, nghe ngóng nhanh hơn. Không ai cho vay bạc. Quan lại và nhà giàu coi thường. |
| `thuong_nhan` | Thương nhân | buyMul 0.92, sellMul 1.04, hold 30, tradeWatch 0.7, loan 190, loanRate 0.02, potMul 0.92 | 10 | Mua đồ rẻ hơn 8%, bán hơn 4%, chứa được nhiều hàng hơn, ít bị chú ý khi mua bán, vay bạc dễ vừa phải. Hợp với thương nhân, người phú quý; kỵ giang hồ bảo kê. |
| `cong_tu` | Công tử | loan 300, loanRate 0.01 | 5 | Vay bạc dễ và lãi thấp (nhờ nhà). Hợp người phú quý, quan lại; bị giang hồ nhòm ngó, khinh bởi khất cái. |
| `phu_quy` | Phú quý | loan 150 | 7 | Nhà giàu: hạn mức vay cao hơn, được thương nhân và quan lại nể. |
| `thu_cong` | Thợ thủ công | weaponMul 0.8 | 5 | Rèn vũ khí rẻ hơn 20%. Hợp võ nhân và bình dân. |
| `binh_dan` | Bình dân | (không) | 6 | Dân thường: dễ thân với người cùng cảnh, ít được quan lại để mắt. |
| `vo_nhan` | Võ nhân | (không) | 7 | Người luyện võ: hợp võ nhân và quan lại; kỵ sơn tặc. Cảnh giới 3 trở lên tự có. |
| `quan_lai` | Quan lại | watchInfo 0.7 | 10 | Người của nha môn (làm bổ khoái cũng có): kỵ sơn tặc, giang hồ; nể người phú quý. Ít bị nghi khi bán tin. |
| `y_gia` | Y gia | potMul 0.85 | 5 | Người làm nghề thuốc: mua đan dược rẻ hơn 15%, được đa số quý mến. |
| `giang_ho` | Giang hồ | (không) | 8 | Địa đầu xà, bảo kê chợ búa: hợp sơn tặc, kỵ quan lại và thương nhân. |
| `son_tac` | Sơn tặc | (không) | 5 | Người của Hắc Phong Trại: quan lại và võ nhân căm ghét (kể cả khi bạn quy phục). |
| `tai_mat` | Tai mắt (buôn tin) | infoPrice 1.25, intel 1.3 | 3 | Buôn tin tức: trả giá cao cho tin, giao thiệp rộng. |
| `vo_danh` | Vô danh | tradeWatch 0.8, watchInfo 0.8 | 0 | Vô danh tiểu tốt: ít ai để ý, ít bị chú ý khi mua bán và bán tin. |

## 3. Tính cách (hiện có)

| Tag | Tên | Số NPC gốc | Dùng trong engine | Tác dụng |
|---|---|---|---|---|
| `chinh_truc` | Chính trực | 8 | 16 | Quý việc nghĩa (báo tin, vạch tội, tuần tra), ghét kẻ bị vạch trần là giả danh. |
| `ta_ac` | Tà ác | 7 | 28 | Quý việc ác (quy phục, đút lót), ghét việc nghĩa. |
| `trung_dung` | Trung dung | 9 | 8 | Không thiên lệch. |
| `ai_ky` | Ái kỷ | 8 | 40 | Dễ lấy lòng (+30% thiện cảm ban đầu), nhưng ghen với kẻ có cảnh giới cao hơn mình. |
| `thuong_de_tu` | Thương đệ tử | 2 | 8 | Đệ tử của họ lên cảnh giới nhanh hơn 15%. |
| `thuong_gia_dinh` | Thương gia đình | 7 | 8 | Người thân bị hại thì trả thù nặng gấp 1,5 lần. |
| `tham` | Tham lam | 5 | 55 | Mê bạc, dễ bị mua chuộc. |
| `hay_ghet` | Hay thù vặt | 3 | 34 | Ghét bạn của kẻ họ ghét; hay kiếm chuyện với người họ không ưa. |
| `nhat_gan` | Nhút nhát | 0 | 16 | Thấy bạn mạnh hơn mình thì sợ, nịnh nọt và không dám ra tay hại bạn. |
| `tinh_mat` | Tinh tường | 1 | 28 | Nhìn thấu thực lực thật, không bị phô trương đánh lừa; ghét kẻ giả vờ mạnh. |
| `mo_cuong` | Mộ cường | 0 | 14 | Kính trọng kẻ mạnh: bạn thể hiện thực lực ngang hoặc hơn họ thì hảo cảm tăng dần. |
| `khinh_nguoi` | Khinh người | 0 | 29 | Khinh kẻ yếu: bạn tỏ ra yếu hơn họ thì họ ghét dần và hay gây sự. |
| `trong_nghia` | Trọng nghĩa | 0 | 24 | Quý việc nghĩa và việc giúp riêng (giúp việc +50% hảo cảm). |
| `da_nghi` | Đa nghi | 0 | 30 | Khó kết thân: hảo cảm tăng chậm (chỉ 60%). |
| `hao_phong` | Hào phóng | 1 | 31 | Dễ kết giao (+15%), tiếp tế bạn nhiều hơn. |
| `co_hoi` | Cơ hội | 1 | 24 | Gió chiều nào che chiều ấy: quý kẻ có vẻ mạnh, lạnh nhạt với kẻ có vẻ yếu. |
| `hieu_thang` | Hiếu thắng | 0 | 34 | Thích tỉ thí: hay thách đấu kẻ vừa phô trương. |
| `nhan_tu` | Nhân từ | 1 | 27 | Thương người khốn khó: cho bạn miếng ăn khi bạn đói. |
| `hu_vinh` | Hư vinh | 0 | 18 | Thích người phô trương (hảo cảm tăng khi bạn thể hiện thực lực cao). |
| `nong_nay` | Nóng nảy | 0 | 26 | Dễ nổi giận: ra tay hại bạn ngay cả khi mới hơi bất hòa. |
| `am_hiem` | Âm hiểm | 0 | 30 | Hiểm độc, mưu sâu: không bị phô trương đánh lừa, ra tay chuẩn bị kỹ (mạnh hơn 15%). |

Mục tiêu NPC: `quyen` (2), `tien` (11), `bao_ve` (8), `tu_luyen` (4), `mo_rong` (4). Đường đi: `quyen_muu` (4), `vo_dao` (10), `gia_dinh` (4), `tai_loc` (11).

## 4. Tags trong dữ liệu thế giới (đã có, chưa nối vào game)

- **Thế lực:** tầng C0, C1, C2, C3, C4; 25 lĩnh vực; phe gốc; cờ `dts_quoc_gia`, `trung_voi`; hồ sơ (`26`): kiểu cấp, mức bảo thủ, tầm ảnh hưởng.
- **Nước:** thái độ đại cục (4 kiểu), chủng tộc chủ đạo, vùng văn hoá (6), thể chế.
- **Địa điểm:** địa tầng T1–T4/KDB; nơi tu luyện hợp (am_uot, ban_dem, ban_ngay, bao_giong, bien, chua_mieu, dinh_cao, dinh_nui, dong_bang, dong_trong, hang_dong, hang_lanh, ho_bang, lo_lua, lo_ren, mo, mua, nui_da, nui_lua, rung, song_ho, tuyet_son, u_coc, ven_bien, vuon_duoc); 21 vùng yêu thú.
- **Kĩ năng:** loại, nguyên tố (10), phẩm cấp (5), 15 trạng thái xấu, độ kín, lai, bán công khai, huyết mạch, thân phận ưu tiên, trạng thái sở hữu.

## 5. Đề xuất bổ sung (cơ chế)

### Thân phận (thêm) (13)

| Tag | Tên | Tác dụng (cơ chế) |
|---|---|---|
| `quan_nhan` | Quân nhân | binh sĩ, tướng; hợp quan lại, võ nhân; kỵ sơn tặc; dễ bị trưng binh khi đại kiếp; tham gia phòng thủ thành |
| `tang_nhan` | Tăng nhân / tu sĩ phật môn | khó bị mua chuộc; dễ nhận việc cứu người; hợp y gia, bình dân; học kĩ năng quang, thổ dễ hơn |
| `dao_si` | Đạo sĩ | hợp tăng nhân, y gia; học kĩ năng lôi, phong dễ; bị ma đạo thù |
| `ma_dao` | Ma đạo / tà phái | kỵ chính phái (võ nhân, quan lại, tăng nhân, đạo sĩ); hợp sơn tặc, giang hồ, sát thủ; dễ thuộc phe huyết tẩy |
| `sat_thu` | Sát thủ | ẩn mình; học kĩ năng ám dễ; bị quan lại truy; dễ nhận việc thuê |
| `doc_su` | Độc / cổ sư | học kĩ năng mộc/ám độc dễ; hợp y gia (đối nghịch), ma đạo; mua bán độc có chú ý cao |
| `tho_san` | Thợ săn | hợp bình dân; săn thú ít tốn thể lực; bán thảo dược, thú; ít bị nghi |
| `thuyen_nhan` | Dân sông biển | hợp thương nhân, bình dân; học kĩ năng thuỷ dễ; thạo đường thuỷ |
| `hai_tac` | Hải tặc | kỵ quan lại, quân nhân; hợp giang hồ, sơn tặc; học đao, thuỷ |
| `nho_si` | Nho sĩ / thư sinh | hợp quan lại, công tử; giá tin cao khi biết chữ; kém võ ban đầu |
| `hoang_toc` | Hoàng tộc / quý tộc | vay dễ; hợp quan lại; là mục tiêu của kẻ cướp, phe nội chiến |
| `lang_nhan` | Lãng nhân / tán tu | không thuộc thế lực, không phe; dễ bị chiếm bí kíp; hợp nhiều nơi nhưng không ai bảo hộ |
| `co_quan_su` | Cơ quan sư / thợ máy | hợp thợ thủ công; học cơ quan, thổ dễ; làm bẫy (trận phòng thủ) |

### Tính cách (thêm, cho hành vi tự hành) (9)

| Tag | Tên | Tác dụng (cơ chế) |
|---|---|---|
| `trung_thanh` | Trung thành | ít đổi phe, bám chức vụ, không phản chủ; ở lại bảo vệ |
| `hai_long` | Hai lòng / phản trắc | dễ đổi phe khi thế bất lợi hoặc có lợi lớn; khác "cơ hội" (cơ hội chỉ ảnh hưởng hảo cảm) |
| `tan_bao` | Tàn bạo / khát máu | sẵn sàng đồ sát, không tha người chạy, thù hận nặng; dễ thuộc phe huyết tẩy |
| `cuong_tin` | Cuồng tín | theo phe tuyệt đối, khó lay chuyển; đẩy thế lực sang tay sai hoặc phản thiên cực đoan |
| `dung_cam` | Dũng cảm | đối lập nhút nhát: ở lại bảo vệ khi bị đồ, thách đấu kẻ mạnh |
| `tham_vo` | Ham võ công | muốn chiếm bí kíp, thần công; có thể đánh chiếm người giữ |
| `bao_thu` | Bảo thủ bản môn | truy cứu người ngoài dùng bản môn mạnh hơn mức thế lực |
| `nhan_nai` | Nhẫn nại | chịu nhục chờ thời, lập kế dài; khó bị khiêu khích |
| `vi_tha` | Vị tha / đại nghĩa | dễ gia nhập Phản Thiên, cứu người, che chở người chạy |

### Mục tiêu (thêm) (5)

| Tag | Tên | Tác dụng (cơ chế) |
|---|---|---|
| `tra_thu` | Trả thù | ưu tiên báo thù; dễ đi theo kẻ thù của thù |
| `san_cong_phap` | Săn công pháp | tìm kiếm bí kíp, thần công vô chủ; có thể thành kẻ chiếm đoạt |
| `an_dat` | Ẩn dật | tránh thế sự, ẩn thế; giữ bí mật |
| `sinh_ton` | Sinh tồn | sống sót trong đại kiếp; sẵn sàng chạy hoặc quy thuận |
| `dai_nghia` | Bảo vệ phàm giới | chống huyết tẩy; chủ động đến cứu khu bị đồ |

### Trạng thái động (mới) (8)

| Tag | Tên | Tác dụng (cơ chế) |
|---|---|---|
| `dang_giao_chien` | Đang giao chiến | thế lực hoặc NPC đang trong trận: **đây là thứ duy nhất người chơi nhìn thấy trước vụ đồ** (đã chốt) |
| `bi_truy_na` | Bị truy nã | bị nha môn hoặc thế lực săn; ảnh hưởng đi lại, trọ, tin |
| `mang_cuu_han` | Mang cừu hận | có thù với một thế lực (kèm mức, nhân chứng, lan truyền) |
| `giu_than_cong` | Đang giữ thần công | là mục tiêu của kẻ ham võ; nếu bị lộ thì lan truyền qua người bán tin |
| `dang_ti_nan` | Đang tị nạn / chạy trốn | người sống sót vụ đồ; có thể sinh băng tầng 5 |
| `da_xuat_mon` | Đã xuất môn | rời thế lực hợp lệ: được dùng bản môn, nhưng không còn quyền lợi |
| `da_ha_hang` | Đã hàng | đầu hàng, giao nộp; có thể bị giữ hoặc tha |
| `ke_vi_cho` | Đang chờ kế vị | được chọn kế vị chức vụ giữ thần công |

### Thế lực (chuẩn hoá thành tag) (7)

| Tag | Tên | Tác dụng (cơ chế) |
|---|---|---|
| `kieu_thang_cap` | Kiểu thăng cấp | thực lực (thách đấu + điểm) hoặc chờ vị trí trống (đã chốt cơ chế, chưa có tag) |
| `thai_do_dai_cuc` | Phe và động cơ đại cục | Phản Thiên / theo chỉ thị / trung lập / chia rẽ + động cơ; **hiện chỉ có cho 35 thế lực Đại Chu**, cần cho cả 99 |
| `xu_huong_gay_chien` | Xu hướng gây chiến / đồ | mức sẵn sàng đồ khi có cơ hội (hung hăng ↔ phòng thủ) |
| `do_cua_ngoai` | Độ mở với người ngoài | cởi mở (bán công pháp, nhận người) ↔ khép kín (chỉ thành viên) |
| `muc_bao_thu` | Mức bảo thủ bản môn | 0–5: đã có trong hồ sơ thế lực (`26`) nhưng chưa là tag dùng chung |
| `ban_cong_khai` | Có bán công pháp công khai | cờ ở mức kĩ năng (đã có), thêm cờ mức thế lực cho dễ lọc |
| `giu_than_cong_the_luc` | Có thần công | thế lực đang có người nắm thần công (vị thế, mục tiêu bị săn) |

### Nước (4)

| Tag | Tên | Tác dụng (cơ chế) |
|---|---|---|
| `thai_do_dai_kiep` | Thái độ đại kiếp | nội chiến / ngoài cuộc / thuần phản / quy thuận (đã duyệt, có ở `17`) |
| `doi_the` | Đổi thế theo pha | ví dụ Tuyết Sơn ở P3; cần là cờ chung |
| `ap_luc_dai_kiep` | Áp lực đại kiếp | giá trị theo đồng hồ n ngày, nâng xác suất đồ (đã chốt cơ chế) |
| `chinh_sach_dan` | Chính sách với dân thấp | bảo vệ ↔ giao nộp (tay sai) ↔ mặc kệ; quyết định nước có tự đồ hay không |

### Địa điểm (5)

| Tag | Tên | Tác dụng (cơ chế) |
|---|---|---|
| `trang_thai_khu` | Trạng thái khu | bình thường / bị nhắm / đang giao tranh / đổi chủ / thành ổ / bị diệt |
| `co_nguoi_ban_tin` | Có người bán tin | Khất Hành Bang, tửu quán, Thiên Nhĩ Các (độ phủ, độ trễ) |
| `chien_truong` | Chiến trường / tuyến giao tranh | đi lại nguy hiểm, đồ có thể xảy ra |
| `co_di_tich_vo_chu` | Có di tích / thần công vô chủ | điểm cơ duyên có thể bị NPC săn |
| `can_quyen_han` | Cần quyền hạn | nơi cửa quan (đã có ở `11`, chưa là tag) |

## 6. Cách nối với hệ tự hành "đồ"

- **Quyết định đồ** của một NPC hoặc thế lực: dựa trên `tan_bao`, `tham_vo`, `cuong_tin`, `xu_huong_gay_chien`, phe và động cơ, áp lực đại kiếp.
- **Phản ứng của dân:** `dung_cam` / `trung_thanh` (ở lại bảo vệ), `nhat_gan` / `sinh_ton` (chạy), `vi_tha` (che chở); sống sót thành `dang_ti_nan` và có thể sinh băng tầng 5.
- **Thần công vô chủ:** NPC có `tham_vo` hoặc mục tiêu `san_cong_phap` có thể tìm; thế lực của họ thành `giu_than_cong_the_luc`; lộ thì lan qua `co_nguoi_ban_tin`; kẻ khác `tham_vo` đến đánh chiếm.
- **Bản môn:** `bao_thu`, `muc_bao_thu`, `da_xuat_mon`, `ban_cong_khai` quyết định có cừu hận hay không (`26`).

## 7. Đã chốt (người dùng, 2026-11-19)

1. **Duyệt hết 51 tag đề xuất** (mục 5).
2. **Thân phận không bắt buộc có tác dụng số:** số hiện có (giá, vay, chú ý) chỉ là **lợi thế nghề/xuất thân của người chơi** trong kinh tế và tin tức; thân phận chủ yếu dùng để **hợp/khắc, nguồn học kĩ năng, truy cập**. Giữ 4 thân phận không số (bình dân, võ nhân, giang hồ, sơn tặc); chỉ thêm số khi có cơ chế dùng nó (mục 8).
3. **Phân phe đại cục cho tất cả 99 thế lực** (phe theo thế lực, không theo từng NPC vì quá nhiều); xem `17a-phan-phe-99-the-luc.md`. NPC theo phe thế lực; NPC của thế lực chia rẽ chọn phe theo tag và tính cách.
4. **Tag trạng thái động chỉ nằm trên NPC**, **hết trạng thái thì xoá tag**. Trạng thái "của thế lực" (ví dụ đang giao chiến) là **suy ra** từ NPC của thế lực, không lưu trên thế lực.
5. **Tính cách (`traits`) tách riêng khỏi tag; tính cách KHÔNG luôn hiển thị** (người dùng đổi ý 2026-11-19: luôn hiện thì NPC dễ lợi dụng, bắt nạt nhau): hiện theo mức hiểu biết (`lv`), dò hỏi, quan sát. Tag cũng có thuộc tính hiển thị riêng (luôn / khi tìm hiểu / ẩn). Kiểm tra tính cách: `29-tinh-cach-kiem-tra.md`.
6. **Chấp nhận phe sinh tự động cho các thế lực** (`17a`).

## 8. Tag khác gì xu hướng tính cách?

Trong **code game**, tag (thân phận) và tính cách (`traits`) là **hai trường riêng**; về **bản chất đều là nhãn gắn vào NPC có tác dụng**. Khác nhau ở **vai trò và vòng đời**:

| Loại nhãn | Trả lời câu hỏi | Vòng đời | Tác dụng chính | Ví dụ |
|---|---|---|---|---|
| **Thân phận** (tag) | "người này là ai trong xã hội" | đổi được khi đổi nghề, gia nhập, xuất môn | hợp/khắc giữa nhóm; lợi thế nghề (giá, vay, tin); nguồn học kĩ năng | thương nhân, quân nhân, ma đạo |
| **Tính cách** (traits) | "người này thường hành xử thế nào" | **bền**, gần như cố định | hảo cảm, gây sự, báo tin, phản ứng khi bị đồ | tham, dũng cảm, tàn bạo |
| **Mục tiêu / đường đi** | "người này đang theo đuổi gì" | đổi theo hoàn cảnh | chọn hành động tự hành | trả thù, săn công pháp |
| **Trạng thái động** | "người này đang ở tình trạng gì" | **tạm thời**, có thời hạn, **xoá khi hết** | điều kiện cho hành động và hiển thị | đang giao chiến, bị truy nã |

Với **thế lực và nước** thì "tính cách" là các tag như `xu_huong_gay_chien`, `do_cua_ngoai`, `muc_bao_thu` và thái độ đại kiếp (tính cách ở cấp tổ chức). **Đã chốt: tách riêng.** Cả tính cách lẫn tag đều **không luôn hiển thị**; mỗi nhãn có mức hiển thị riêng (xem `29` về cách NPC biết tính cách nhau).

## 9. Còn mở
1. ~~Hợp nhất `tags` và `traits`~~ → **giữ tách riêng** (đã chốt).
2. Thân phận nào cần tác dụng số: đề xuất chỉ khi có cơ chế dùng (ví dụ tốc độ học kĩ năng theo thân phận ưu tiên).
3. NPC thế lực **chia rẽ** chọn phe theo công thức nào (đề xuất: `trung_thanh`, `hai_long`, `cuong_tin`, `vi_tha`, `tan_bao` và cấp bậc).
