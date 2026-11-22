# Cơ duyên gắn thế lực (E3 phần 3): bắt đầu với thế lực nhỏ — 2026-11-20

> Mở rộng 41 cho các sự kiện **liên quan thế lực thật trên bản đồ**. **[CHỐT]** = lời người dùng; **[ĐỀ XUẤT]** = tôi đặt, chưa duyệt. Dữ liệu: `du_lieu/co_duyen_the_luc_nho.json` (mẫu) và `du_lieu/co_duyen_the_luc_viet_tay.json` (28 chuỗi viết tay, §8) (sinh bởi `tools/anh/t165_co_duyen_the_luc_nho.py`, chạy lại được): **236 chuỗi cho 59 thế lực nhỏ** (tầng C3 và C4).

## 1. Ba loại theo quan hệ người chơi – thế lực — [CHỐT]
| Loại (`thanh_vien`) | Khi nào kích hoạt | Hậu quả thường gặp |
|---|---|---|
| `chi_thanh_vien` | **chỉ khi người chơi thuộc** thế lực | điểm cống hiến, quan hệ nội bộ, nhận quyền hạn, phản bội |
| `chi_ngoai` | **chỉ khi người chơi không thuộc** thế lực | hảo cảm, lời mời gia nhập, được nhờ vả |
| `bat_ky` | **không quan trọng** người chơi có thuộc thế lực hay không | thành viên nhận cống hiến, người ngoài nhận hảo cảm |
Vẫn áp mọi yêu cầu của 41: cảnh giới x–y, khu vực, xác suất, điều kiện chỉ số, `canh_bao`, hậu quả có hại, dấu ấn.
Dữ liệu: 69 chuỗi `chi_thanh_vien`, 68 `chi_ngoai`, 99 `bat_ky`.

## 2. Điều kiện sức mạnh so với vùng — [CHỐT]
Mỗi thế lực nhỏ có **vùng** (`nguong_nguy_hiem.json`): `linh[0]` = nấc nhỏ nhất, `thu_linh` = nấc cao nhất (thủ lĩnh).
- **Sàn:** cảnh giới tối thiểu của sự kiện **không thể thấp hơn nấc nhỏ nhất của vùng** (`nac[0] ≥ linh[0]`). Đã kiểm: 0 vi phạm.
- **Trần:** có thể **cao hơn nấc cao nhất của vùng**. Khi `nac > thu_linh` ta gọi là **`vuot_vung`**: người chơi mạnh hơn cả vùng, hệ thống đổi loại sự kiện.
- Chuỗi `trong_vung`: `nac = [linh[0], thu_linh]` (177 chuỗi). Chuỗi `vuot_vung`: `nac = [thu_linh + 1, thu_linh + 5]` kẹp 18 (59 chuỗi, nấc tối thiểu 6–16).

## 3. Người chơi mạnh hơn cả vùng — [CHỐT] ba kiểu + [ĐỀ XUẤT] kiểu khác
Người chơi mạnh hơn vùng thường dẫn tới:
- **Kiểu A, rắc rối mạnh hơn nhiều so với vùng, thường có cơ duyên** (21 chuỗi): một kẻ vượt tầm thế lực nhỏ xuất hiện; thế lực không dám động tay; người chơi giải quyết; thưởng gồm tin, vật hiếm, quan hệ tốt.
- **Kiểu B, người quyết định, nắm sinh sát** (19 chuỗi): thế lực (hoặc người chơi trong vai người quyết) phải quyết số phận một kẻ bị bắt: xử tử, tha, giữ lại có điều kiện, hoặc trả quyền. Lựa chọn tạo **dấu ấn** và **hệ quả thật** (`ke_vi` khi chức vụ trống theo 37 §3, `doi_quan_he`). Loại thành viên luân phiên: `chi_thanh_vien` (được trao quyền) hoặc `chi_ngoai` (người ngoài được mời phán quyết).
- **Kiểu C, chuỗi liên hoàn, kẻ địch mạnh hơn vùng, dẫn tới thế lực tầng cao** (19 chuỗi): điều người chơi thấy ở thế lực nhỏ chỉ là một đầu của sợi chỉ; dấu vết dẫn tới một thế lực tầng cao hơn (`the_luc_cao_lien_quan`, chọn cùng lĩnh vực và quốc gia nếu có) và mở sự kiện của thế lực đó (`mo_chuoi_cao`). Cả 59 thế lực nhỏ đã có liên kết lên tầng trên.
- **Đề xuất khác (đã làm 2026-11-20, xem §8):**
  1. **Thử lòng:** thế lực nhỏ tự đặt bẫy thử người mạnh (giả yếu, giả cầu cứu) để xem tính cách trước khi mời gia nhập.
  2. **Mời làm khách khanh / chưởng quản:** người mạnh được trao chức vụ đặc biệt (`de_nghi_chuc_vu`) vượt thứ bậc thường; nhận quyền hạn (39 §6) nhưng bị ràng buộc.
  3. **Bị lợi dụng:** thế lực nhỏ mượn sức người chơi để thôn tính thế lực láng giềng; người chơi chỉ biết sau khi xong (dấu ấn, hệ quả muộn như 41 §12).
  4. **Kẻ yếu nhìn người mạnh:** NPC nhỏ cung kính, tâng bốc, lợi dụng, hoặc sợ hãi; tuỳ tính cách NPC, mở các cuộc đối thoại khác nhau.
  5. **Hoà giải người mạnh:** hai thế lực nhỏ tranh nhau; người chơi mạnh hơn cả hai phải chọn hoặc hoà giải (nối 41 §12 hai làng tranh nước).
  6. **Ân oán cũ:** người mạnh đi qua vô tình giẫm lên một mối ân oán đã âm ỉ nhiều năm; sự hiện diện của bạn thay đổi cán cân.
  7. **Thế lực cầu viện:** thế lực nhỏ sắp diệt vong nhờ bạn cứu; cứu hay không đều đổi `doi_quan_he` và có thể gây `ke_vi`.

## 4. Cấu trúc dữ liệu và loại thưởng mới
Cùng khung bước (`noi_chuyen`, `den_vi_tri`, `chien_dau`, `lua_chon`, `cho`) như 41 §3. Bổ sung:
- **NPC thật theo chức vụ** (`npc: {chuc_vu, the_luc}`): chức vụ lấy từ `chuc_vu_the_luc.json` (có nhân quả, khác NPC không nhân quả của 41); thủ lĩnh có tên khi dữ liệu có.
- **Khu gắn thế lực:** `khu.the_luc`, `khu.noi` (tối đa 3 nơi của thế lực).
- **Thưởng thật:** `cong_hien` (điểm cống hiến), `doi_quan_he` (hảo cảm / thù hận thật với thế lực, khác khu vực), `gia_nhap` (mở thân phận), `de_nghi_chuc_vu`, `ke_vi` (kế vị khi chức vụ bị bỏ trống), `mo_chuoi_cao` (mở sự kiện thế lực tầng cao).
- **Dấu ấn:** dùng lại hệ dấu ấn của 41 §11.

## 5. Mẫu theo lĩnh vực — nói thẳng về mức độ hoàn thiện
- Các chuỗi được **sinh theo 8 kiểu mẫu theo lĩnh vực** (môn phái, dược, ma giáo / sát thủ, thổ phỉ / hải tặc, thương hội / tiêu cục, thợ rèn / cơ quan, ngự thú / độc cổ, dân nghề / man tộc), **mỗi thế lực 4 chuỗi**: 1 thành viên, 1 người ngoài, 1 bất kỳ (trong vùng) và 1 vượt vùng (A, B hoặc C luân phiên).
- **Tên thế lực, thủ lĩnh, chức vụ, địa điểm là dữ liệu thật** của từng thế lực nên đối thoại gọi đúng tên, nhưng **cốt truyện cùng lĩnh vực vẫn giống nhau** (cùng một khung). Đây là **khung để chơi thử và test**, chưa phải chuỗi viết tay.
- **Chuỗi viết tay** nên dành cho những thế lực nhỏ quan trọng (ví dụ thế lực nằm ở nút lớn hoặc dính đại kiếp); chọn danh sách khi bạn duyệt.

## 6. Câu hỏi còn mở
1. Mức độ "thế lực nhỏ" = tầng C3 và C4 (59 thế lực) đã đúng chưa? Thế lực bị hạ từ C3 xuống do dữ liệu (ví dụ Vạn Độc Giáo) hiện **bị bỏ** khỏi bộ này.
2. Chuỗi viết tay: bạn muốn chọn thế lực nào làm trước?
3. Nên có điều kiện `cap_chuc_vu` (cấp bậc của người chơi trong thế lực) cho chuỗi thành viên không (đề xuất: có, thành viên cấp thấp nhận việc nội bộ, cấp cao nhận việc quyết định)?
4. `mo_chuoi_cao` mở sự kiện nào ở thế lực tầng cao (tạm là mã chuỗi tự đặt, chưa có sự kiện thật): chốt khi làm bước C2/C1.

## 7. Việc sau
- Thế lực trung và lớn (C2, C1, C0); chuỗi đại kiếp và chia phe (doc 15, 17).
- Viết tay cho các thế lực được chọn; thay mẫu chung.
- Gắn `cap_chuc_vu`; gán `mo_chuoi_cao` tới chuỗi thật.

## 8. Bảy kiểu đề xuất khác — viết tay cho thế lực nhỏ được chọn (2026-11-20)
Theo yêu cầu: **tạo thêm theo đề xuất chưa làm** và **tự đề xuất, gán** thế lực nhỏ. Dữ liệu: `du_lieu/co_duyen_the_luc_viet_tay.json` (`tools/anh/t166_co_duyen_the_luc_viet_tay.py`): **28 chuỗi** (7 kiểu × 4 thế lực), mọi chuỗi là `vuot_vung` (nấc từ nấc thủ lĩnh vùng + 1), **viết tay, truyện riêng từng nơi**, dùng tên thủ lĩnh và chức vụ thật, nhắc quan hệ thật với thế lực (`doi_quan_he`, `gia_nhap`, `de_nghi_chuc_vu`). Loại thành viên: 18 `bat_ky`, 6 `chi_ngoai`, 4 `chi_thanh_vien`.
| Kiểu | Thế lực được gán (loại) | Ý chính |
|---|---|---|
| **Thử lòng** | Nam Viên Thiền Tự (C3-08, ngoài), Hàn Mai Kiếm Tông (C3-30, ngoài), Phù Dung Ngự Thú Các (C3-17, ngoài), Thạch Hành Mặc Môn Lũy (C3-11, bất kỳ) | thế lực giả yếu / đặt bẫy thử lòng người mạnh (hành khất, nữ tu bị thương, con thú bị trói, cửa khôi lỗi), qua thì được mời gia nhập |
| **Mời làm khách khanh / chưởng quản** | Khang Lạc Tiền Trang (C3-04, thành viên), Tứ Hải Ngân Hào (C3-37, ngoài), Hà Bình Thẩm Gia Lò Đúc (C3-03, ngoài), Kim Sa Dược Vương Các (C3-23, thành viên) | nhận quyền hạn tạm hoặc khách khanh, kèm điều khoản đen / thử thách quyền lực (cho vay, hàng cấm, đúc đao, thuốc quý) |
| **Bị lợi dụng thôn tính** | Hạc Dương Hắc Hổ Phái (C3-06, bất kỳ; nhắm C3-07), Thiết Cốt Cự Nham Môn (C3-21, thành viên), Âm Quỷ Tông (C3-31, bất kỳ), Huyết Đao Môn (C3-02, thành viên) | được nhờ việc "nhỏ", sự thật là cướp bến, thu thuế oan, lấy bia mộ tổ làng, giết theo danh sách; hệ quả muộn "Người sống sót tìm đến" (41 §12) |
| **Kẻ yếu nhìn người mạnh** | Lạc Nhạn Võ Quán (C4-02), Vân Cảng Ngô Đao Môn (C4-06), Tử Vong Hác Tiêu Tặc Trại (C4-04), Hắc Thạch Lạc Đà Bang (C4-13), đều bất kỳ | tâng bốc, sợ hãi, xin mượn danh, quỳ lạy; mỗi nơi có lựa chọn thử nhân cách |
| **Hoà giải** | Hạc Dương Hắc Hổ Phái ↔ Kim Đao Môn (C3-06 ↔ C3-07), Hãn Hải Kỵ Đao Lũy ↔ Khắc Liệt Huyết Lang Tộc (C3-19 ↔ C3-20), Sa Lạc Huyết Kiếm Môn ↔ Sa Đà Kim Sa Tộc (C3-24 ↔ C3-25), Trường Hà Thủy Hầu Bang ↔ Phong Cầu Ngư Bá Bang (C4-03 ↔ C4-07), đều bất kỳ | hai thế lực cùng nước tranh một thứ; chọn bên, chia đôi hoặc bỏ mặc, đổi quan hệ thật với cả hai |
| **Ân oán cũ** | Cô Lam Yến Gia (C3-14), Lĩnh Nam Phách Đao Môn (C3-16), Tùng Trung Ám Vũ Môn (C3-12), Bích Hải Thần Quy Môn (C3-35), đều bất kỳ | một mối thù ba đời (chiếc đàn, lời thề, chiếc áo vũ, lời nguyền mai rùa); sự hiện diện của bạn làm đổi cán cân |
| **Thế lực cầu viện** | Bách Thảo Dược Hiệu (C4-01, ngoài), Tố Sa Dệt Phường (C4-09), Triều Tịch San Hô Phường (C4-24), Nguyệt Nha Khổ Hành Hội (C4-18), phần còn lại bất kỳ | thế lực nhỏ sắp tan nhờ bạn cứu; cứu và nhận gì, hoặc mặc kệ, đều đổi quan hệ và có thể kéo theo kế vị |
- **Phạm vi:** 31 thế lực nhỏ được dùng (28 chính + 3 thế lực phụ trong cặp hoà giải). Chọn theo hai tiêu chí: có chuyện kể được (ví dụ Hạc Dương có hai môn phái cùng thành) và đa dạng lĩnh vực / quốc gia.
- **Còn lại 28 thế lực nhỏ** chỉ có chuỗi mẫu (§5). Có thể gán thêm kiểu cho từng thế lực khi bạn duyệt.
- **Các kiểu đề xuất 1–7 ở §3 đều đã có:** thử lòng, khách khanh / chưởng quản, bị lợi dụng, kẻ yếu nhìn người mạnh, hoà giải, ân oán cũ, cầu viện.
- **Rủi ro:** các kiểu này mang tính đạo đức nặng (giết theo danh sách, ép thuế oan, bỏ mặc thế lực yếu); hệ quả hiện qua `doi_quan_he` thật và hệ quả muộn (dấu ấn), không phán xét.

## 9. Gán cố định vào thế lực hay theo điều kiện? — [CHỐT 2026-11-20: lai ba tầng]
**Hiện trạng:** cơ duyên chung (41, 175 cái) **không gán cố định**, chỉ cần thoả điều kiện (nấc, khu, loại thế lực…). Cơ duyên thế lực (42, 264 cái) **gán cố định** vào từng thế lực thật. Câu hỏi: có nên để sự kiện thế lực cũng chỉ cần thoả điều kiện?
**Đề xuất: lai ba tầng + gán theo seed.**
1. **Khung theo điều kiện (không gán):** mẫu theo lĩnh vực (236 chuỗi của §5) đổi sang **mẫu tham số** (`{thế_lực}`, `{thủ_lĩnh}`, `{chức_vụ}`): xuất hiện ở **bất kỳ thế lực nào thoả** loại / tầng / lĩnh vực / nước / quan hệ trạng thái. Chơi lại thấy khác, vì sự kiện rơi vào thế lực khác.
2. **Câu chuyện viết tay gắn cố định (chốt chặt thế giới):** 28 chuỗi của §8 nếu bị gán lỏng sẽ **vỡ chuyện** (ví dụ "Hắc Hổ nhờ đánh Kim Đao Môn" đòi cả hai thế lực cùng ở Hạc Dương, còn sống). Giữ **gắn cố định**, nhưng điều kiện kích hoạt thêm **trạng thái thế giới** (cả hai thế lực còn tồn tại, thủ lĩnh còn sống, quan hệ chưa đổi), không phải lúc nào cũng xuất hiện.
3. **Gán theo seed ván chơi:** khi tạo thế giới, mỗi **kiểu** (thử lòng, khách khanh, hoà giải…) **chọn ngẫu nhiên theo seed** thế lực nào nhận, trong số thế lực đủ điều kiện; mỗi thế lực nhận **tối đa 1–2 kiểu** mỗi ván. Chơi lại **khác thế lực, khác kiểu**, nhưng trong ván vẫn **nhất quán** và test lặp lại được (cùng seed ra cùng kết quả).
**Vì sao không gán hoàn toàn tự do (bất kỳ nơi nào thoả điều kiện):**
- Câu chuyện nhắc **NPC thật, quan hệ thật, thế lực thật** (đổi hảo cảm, kế vị, gia nhập) cần nhất quán; gán lỏng dễ mâu thuẫn trạng thái mô phỏng (thủ lĩnh đã chết, thế lực đã diệt, hai thế lực đã liên minh).
- Khó test: không biết sự kiện nào đã có thể gặp ở đâu.
**Vì sao không gán hoàn toàn cố định:** chơi lại gặp đúng cùng một chuyện ở cùng một nơi, mất bất ngờ.
**Cách tính với dữ liệu hiện có:** thêm trường `che_do_gan`: `dieu_kien` (cơ duyên chung, mẫu tham số), `seed` (28 chuỗi viết tay gán theo seed vào thế lực đủ điều kiện), `co_dinh` (chuyện trọng yếu, ví dụ gắn nhân vật chính / đại kiếp, sau này). `the_luc` trong dữ liệu hiện tại là **thế lực gợi ý mặc định**.

**Đã áp vào dữ liệu (2026-11-20):** trường `che_do_gan` trên mọi cơ duyên.
- **`dieu_kien` (411):** cơ duyên chung (175) và **236 chuỗi mẫu** thế lực nhỏ. Chuỗi mẫu nay là **mẫu tham số**: văn bản dùng chỗ trống `{the_luc}`, `{thu_lanh}`, `{chuc_vu_thu_linh}`, `{chuc_vu_giao}`, `{chuc_vu_thieu_chu}`, `{chuc_vu_phan}`, `{the_luc_cao}`, `{su_vat}`, `{bi_mat}`, `{ke_gay_roi}`, `{ke_manh}`, và id `{the_luc_id}`, `{the_luc_cao_id}`. `dieu_kien_the_luc` (tầng C3/C4 + lĩnh vực cùng kiểu) chọn thế lực nào thoả; `the_luc_goi_y` và `tham_so_mac_dinh` là giá trị mặc định (thế lực cũ), `dieu_kien_trang_thai` kiểm trạng thái (thế lực còn tồn tại, chức vụ có người, thế lực cao còn tồn tại).
- **`seed` (28):** chuỗi viết tay. Có `xac_suat_kich_hoat_van` (0,75: seed quyết định ván nào kích hoạt), `gioi_han_moi_the_luc_moi_van` (2), `dieu_kien_trang_thai` (thế lực còn, thủ lĩnh còn sống, cặp hoà giải chưa liên minh).
- **`co_dinh` (0):** dành cho chuyện trọng yếu về sau (nhân vật chính, đại kiếp).
**Điều chỉnh so với đề xuất, nói thẳng:** đề xuất "28 chuỗi viết tay gán theo seed vào thế lực khác" không làm trọn, vì chuyện mang tên riêng (Hành khất Nam Viên, chiếc đàn Yến Gia, Hắc Hổ ↔ Kim Đao…). Đổi nơi là phải viết lại truyện. Nên **seed chỉ quyết định ván nào kích hoạt** (`ung_vien_the_luc` để trống). **Tính ngẫu nhiên khi chơi lại** nằm ở 236 chuỗi mẫu tham số (rơi vào thế lực khác nhau mỗi ván). Nếu muốn viết tay cũng đổi nơi được, cần chuyển từng chuỗi viết tay sang mẫu tham số ít tên riêng hơn.

## 10. Gán lúc tạo ván, tên theo thế lực — [CHỐT 2026-11-20] và kết quả kiểm tra khả thi
**Chốt:** (1) khi bắt đầu ván, **gán sự kiện vào thế lực theo seed rồi điền chỗ trống / sinh tên luôn**, để lúc chơi không phải tính nhiều; (2) **tên nhiệm vụ chỉ theo thế lực, không theo tên người** (người đứng đầu đầu game có thể chết; thế lực thì còn; **thế lực mất thì sự kiện cũng mất**); (3) tên riêng nằm ở **tham số** (đổi được theo thế lực), nên viết tay cũng đổi nơi được (rút lại lời "đổi nơi là phải viết lại truyện" ở §8).
**Cách làm (đã chạy):**
- `t168` (+`t168b`): **35 mẫu tham số** (`du_lieu/co_duyen_mau_the_luc.json`): 7 mẫu gốc (nội bộ, nhờ vả, biến cố, vượt A, vượt B thành viên / người ngoài, vượt C) và 28 mẫu từ chuỗi viết tay (đã bỏ tên người; chỗ trống `{the_luc}`, `{the_luc_phu}`, `{the_luc_cao}`, `{chuc_vu_*}`, `{su_vat}`, … và kho giá trị riêng của mẫu).
- `t169`: **tạo ván theo seed**: mỗi thế lực nhỏ nhận 3 sự kiện trong vùng (thành viên, người ngoài, bất kỳ) và 1–3 sự kiện vượt vùng (rút theo trọng số, không trùng kiểu), điền chỗ trống, chọn thế lực láng giềng cho mẫu cần (chung nút bản đồ, không có thì chung nước). Người chơi gặp qua **chức vụ**, không qua tên người.
- `t170`: kiểm tra khả thi; kết quả đầy đủ ở [44](44-kiem-tra-gan-co-duyen.md).
**Kết quả tóm tắt (30 ván):** tạo một ván trung bình ~32 ms, ~294 sự kiện, ~760 KB; **0 chỗ trống chưa điền; 0 rò tên người; cùng seed cho cùng kết quả**; 11% trùng sự kiện vượt vùng giữa hai ván liền nhau; mọi mẫu đều được dùng; thế lực chết trước ván thì không có sự kiện nhắc nó; thế lực chết sau ván thì lọc một lượt theo id (0,04 ms); tra theo thế lực 0,24 µs, theo (nước, nấc) 3 µs. **Khả thi.**
**Lỗ hổng tìm thấy khi kiểm tra** (cần xử lý, chưa làm):
1. **Độ phủ nấc cao mỏng:** tối thiểu 3 sự kiện mỗi nấc ở nấc 1–12 cho mọi nước, nhưng chỉ còn 2 ở nấc 13, **1 ở nấc 14–17 và có ván không có sự kiện nào ở nấc 18** (Vạn Diệp). Lý do: thế lực nhỏ có trần vùng 5–15, nên vượt vùng chỉ tới nấc 18 ở một ít thế lực. Chốt hướng: nấc cao dành cho cơ duyên của thế lực trung và lớn (C2, C1, C0) ở bước sau, và cơ duyên chung (41) cũng có chuỗi nấc 15–18; cần thêm chuỗi nấc 16–18.
2. **Sự kiện trong vùng quá đồng dạng:** mỗi thế lực luôn nhận đúng 3 mẫu M01–M03 (60% sự kiện mỗi ván), chỉ khác chỗ trống. Chơi lại thấy cùng khung. Nên thêm nhiều mẫu trong vùng (mỗi loại thành viên 5–8 mẫu) để rút ngẫu nhiên.
3. **Hai bộ cũ** (`co_duyen_the_luc_nho.json` 236, `co_duyen_the_luc_viet_tay.json` 28) nay là bản **tham khảo**, thay bằng 35 mẫu; mục lục 43 đã ghi.
