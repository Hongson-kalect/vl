# Phần cần viết đặc tả (phiếu giao việc cho Claude Duet)

> Lập 2026-12-23. Người dùng mở Duet và nói «làm phiếu D01». Phiên PC tiếp tục code theo `KE-HOACH-CODE-EA.md` (đang ở 2.3), **không chờ** các phiếu này.
> Nhãn trong phiếu: **[ND]** người dùng đã nói hoặc chốt; **[Claude]** mới là đề xuất, được sửa hoặc bác; **[Mã]** đã kiểm trong mã ngày 2026-12-23.

## 0. Luật chung

**Đọc trước:** `CLAUDE.md`, `CO-CHE-GAME.md` (game đang có gì), phiếu mình làm và các file phiếu đó liệt kê. Game hiện tại lấy theo `CO-CHE-GAME.md`, không lấy theo tài liệu cũ.

**Mỗi phiếu ra một file** `the_gioi/<số>-dac-ta-<tên>.md`, số bắt đầu từ 181, làm trên nhánh `duet/<mã phiếu>`. Chỉ viết tài liệu, không sửa `demo/`, không sửa số trong mã.

**Khung file:**
1. Đích: người chơi cảm thấy gì, làm gì khác đi.
2. Hiện trạng: mã đang làm gì, kèm tên file và hàm. Chỗ nào chưa mở file ra kiểm thì ghi «chưa kiểm».
3. Thiết kế: luật cho người chơi và NPC, dữ liệu cần thêm, màn hình thấy gì.
4. Đụng gì với luật đã chốt. Có mâu thuẫn thì nêu ra, không tự bỏ luật cũ.
5. Chia đợt code, mỗi đợt kiểm được, ước lượng công.
6. Đo và ca kiểm: điều gì đúng thì coi là đạt.
7. Câu cần người dùng quyết: mỗi câu 2–3 lựa chọn, có đề xuất kèm lý do.
8. Phản biện (để trống, xem §3).

**Luật chung của game [ND]:**
- Thời gian tính theo tháng, không dùng ngày lẻ. Mọi việc của người chơi tốn tinh lực.
- NPC và người chơi cùng luật. NPC tự cân nhắc lợi hại qua `CN` (`can_nhac.js`, `cn_danh_muc.js`), dùng lại yếu tố có sẵn; không dùng cổng cứng cộng xúc xắc để quyết hành động.
- Kết quả tất định theo hạt của ván: lưu rồi nạp lại không đổi được kết quả.
- Người chơi xuất thân tệ, ngộ tính kém, đi lên nhờ hệ thống mô phỏng. NPC tu nhanh hơn rõ.
- Tu luyện không gắn chiến đấu; đại đột phá không đòi thắng giao đấu (`144` §1).
- Bàn cơ chế trước, số để tạm và ghi «tạm». Không thêm cơ chế ngoài phiếu; ý mới ghi vào mục «Để sau».
- Chữ trong game viết theo mã khoá (`166` §3.8), không viết câu thẳng trong mã.
- Phạm vi: Đại Dực, bản thử `?dd=1`.

## 1. Phiếu viết đặc tả mới

| Mã | Phần | Ưu tiên | Cần trước | TT |
|---|---|---|---|---|
| D01 | Chiến đấu | cao | — | ✅ `181` bản 2 (trận 3D), đã phản biện 2 vòng, người dùng đã chọn đủ §7 (2026-12-23); đã xếp vào `KE-HOACH-CODE-EA.md` đợt 6–7 (2026-12-23) |
| D02 | Phá quan và cải mệnh | cao | — | ✅ `182` bản 2, người dùng đã chốt cả §7; đã xếp vào `KE-HOACH-CODE-EA.md` đợt 6–7 (2026-12-23) |
| D03 | Pháp bảo và ô trang bị | cao | D01 (phần chỉ số) | ✅ 2026-12-23 `184`, qua 2 vòng phản biện, người dùng đã chốt cả §7; đã xếp vào `KE-HOACH-CODE-EA.md` đợt 6–7 (2026-12-23) |
| D04 | Nhánh võ đạo, phế và dựng lại | vừa | D02, D03 | ⬜ |
| D05 | Thử thách tu hành thay nút Đạt / Hỏng | vừa | D02 | ✅ `185` bản 4, người dùng đã chốt cả §7; đã xếp vào `KE-HOACH-CODE-EA.md` đợt 6–7 (2026-12-23) |
| D06 | Giờ chơi đầu và các xuất thân | cao | — | ✅ `183`, đã chốt §7 2026-12-23; đã xếp vào `KE-HOACH-CODE-EA.md` đợt 6–7 (2026-12-23) |
| D07 | Chặng cuối: nấc 8 tới 19, đại kiếp, kết ván | vừa | D02 | ⬜ |
| D08 | Cơ chế mở theo cảnh giới còn thiếu | thấp | D01, D02 | ⬜ |
| D09 | Giao diện tổng thể, màn hình điện thoại | vừa | — | ◐ `190` bản 30 (§4.0, §4.0a25, §4.0a24, §4.0a23, §4.0a22, §4.0a21, §4.0a20, §4.0a19, §4.0a18, §4.0a17, §4.0a16, §4.0a15, §4.0a14, §4.0a13, §4.0a12, §4.0a11, §4.0a10, §4.0a9, §4.0a8, §4.0a7, §4.0a6, §4.0a5, §4.0a4, §4.0a3, §4.0a2, §4.0a, §4.0b, mẫu `demo/xem/mau_giao_dien.html`), chờ người dùng xem bản 30 |
| D10 | Âm thanh | thấp | D09 | ⬜ |

D02, D03, D04 cùng cộng vào sức mạnh, nên dùng chung một bảng «tổng cộng thêm» theo từng cảnh giới. Bảng đó đặt ở D02, hai phiếu kia trỏ về.

**Hướng về độ lớn của chỉ số [ND, 2026-12-23], thay đề xuất «đặt trần chặt» cũ của Claude:** mỗi nhánh được cho nhiều chỉ số, vì đối thủ cũng mạnh lên theo. Người dùng thấy hai hệ quả: chênh lệch giữa các cảnh giới ngày càng lớn; ngược lại, người cảnh giới thấp có đồ xịn dễ thắng người cảnh giới cao hơn trước. Đặc tả phải:
- **Bảo đảm NPC có thật cả ba thứ** (tự chọn cải mệnh, tự luyện nhánh, tự kiếm pháp bảo). Nếu chỉ người chơi có thì tiền đề «đối thủ cũng mạnh lên» sai.
- **Cho bảng số thắng thua** của bốn cặp: cùng cảnh giới; hơn một nấc; hơn một đại cảnh giới; thấp hơn một nấc nhưng pháp bảo hơn hẳn. Hiện nay chênh một nấc đã gần như định thắng thua.
- **Nói rõ điều kiện dùng pháp bảo theo cảnh giới:** đòi quá gắt thì đồ xịn không bù được cảnh giới.
- Trần chỉ còn dùng cho chỉ số tỉ lệ dễ hỏng trận khi cộng quá cao (né, chí mạng, tỉ lệ đánh bay), không dùng để ghìm máu và công [đề xuất của Claude].

### D01 — Chiến đấu
- **Thiếu gì [Mã]:** trận tự diễn 1 đấu 1 (`demo/he/chien.js`, `tran_ui.js`), không đổi chiêu hay bỏ chạy giữa trận. Chênh một nấc gần như định thắng thua. Trận giữa NPC dùng bộ tính khác (`nho.js`).
- **Đã nói [ND]:** 2026-12-13 thử hướng tự điều khiển, nhìn chéo từ trên, đánh được nhiều địch (`122`); thế đỡ máu. Tinh chỉnh số để sau khi xong Có 1.
- **Đọc:** `96`, `105`, `122`, `123`, `124`, `demo/he/chien_dac_ta.md`.
- **Phải trả lời:** bản EA dùng trận tự diễn có quyết định giữa trận, hay đấu tay, hay cả hai; chuyển từ cái đang có sang thế nào; nhiều địch và đồng đội; bỏ chạy, xin tha giữa trận; trận NPC với NPC và người chơi với NPC cho kết quả có khớp nhau không; chênh nấc nên ảnh hưởng tới đâu.
- **Ngoài phiếu:** vẽ động tác, dựng cảnh 3D.

### D02 — Phá quan và cải mệnh
- **Thiếu gì [Mã]:** phá quan ở cuối nấc 4, 7, 11, 15, 18 (`tu_hanh.js`, `CF.quan`) chỉ là một tháng bế quan với hai nút Đạt / Hỏng. Lên đại cảnh giới không có lựa chọn nào.
- **Đã nói [ND, 2026-12-23]:** sau đột phá được chọn một hiệu quả buff hoặc một cơ chế trong nhiều cái, tuỳ cảnh giới. Ví dụ vào Thông Mạch: tốc đánh +10 %; máu +10 %; đòn đánh có tỉ lệ đánh bay; chịu đòn chí tử thì không chết mà hồi 20 % máu; tăng ngộ tính; tăng tỉ lệ luyện đan. Áp dụng cho cả NPC và người chơi. **Không chọn lại được.** Game là võ giả, không phải tu tiên.
- **Đề xuất [Claude]:** giữ một khung 19 nấc chung; ba cách phá quan (Tĩnh: chậm, an toàn; Dược: nhanh, tốn tiền, để lại dược độc; Hiểm: tới nơi khắc nghiệt, dễ bị thương); căn cơ ba phẩm (thô, vững, viên mãn) quyết định số lựa chọn và độ hiếm; mỗi lần ra 3 lựa chọn thuộc ba loại khác nhau (chỉ số, cơ chế trận, đời sống), sinh từ cách đã sống chứ không bốc ngẫu nhiên.
- **Đọc:** `144` (§2 mục 6, §3, §11), `142`, `34` §1, `105`, `175` §6 và TQ12. Tham khảo: Quỷ Cốc Bát Hoang, Mịch Trường Sinh.
- **Phải trả lời:** danh sách lựa chọn cho cả 5 lần (tên, loại, tác dụng, điều kiện ra, độ hiếm); mỗi cơ chế trận quy ra hệ số sức mạnh bao nhiêu cho trận giữa NPC; NPC chọn bằng yếu tố `CN` nào; bảng «tổng cộng thêm» chung với D03, D04 (theo hướng ghi ngay trên D01); ván lưu cũ đã qua cảnh giới thì xử lý ra sao.
- **Để ý:** mã trận đã có tốc độ, máu, chí mạng, xuyên giáp, né, hút máu; chưa có đánh bay, sát thương chuẩn, thoát chết. Bên thua đã có luật cầu xin, trả giá (`ket_tran.js`), nên «thoát chết» phải nói rõ xảy ra trước hay sau bước đó.

### D03 — Pháp bảo và ô trang bị
- **Thiếu gì [Mã]:** 29 pháp bảo rèn được (24 món thuộc 6 loại, 5 món hộ thân) nhưng chưa món nào có tác dụng trong trận.
- **Đã nói [ND]:** vật phẩm tăng năng lượng, máu, tỉ lệ chí mạng, tỉ lệ sát thương chuẩn, né tránh… chuyển thành **pháp bảo**; người chơi tự do phối. NPC cùng dùng. Ô hộ thân riêng, cứu trước đòn gây tử vong, mỗi trận một lần (`34` §5, đã chốt).
- **Đề xuất [Claude]:** khoảng 3 ô pháp bảo riêng, mỗi món một dòng bị động, vài món quý có thêm một hiệu ứng tự kích hoạt. Mỗi trận chỉ được cứu chết một lần, tính cải mệnh trước để không hao pháp bảo.
- **Đọc:** `34` §2.4, §5, §7; `39`, `81`, `35`, `155` §3.2; `che_tac.js`; công thức ở `DATA_HE.cong_thuc`.
- **Phải trả lời:** `34` đề xuất tối đa 1 pháp bảo trong 4 ô ngoại vật: giữ hay thay; danh sách dòng bị động và giá trị theo dải, theo màu; nguồn lấy ngoài rèn; NPC mua, cướp, đổi món thế nào; màn so sánh hai món.

### D04 — Nhánh võ đạo, phế và dựng lại
- **Đã nói [ND]:** nhánh kĩ năng theo hướng tấn công, phòng ngự, tiền vàng và level (lấy ý từ Hero's Quest). Phải luyện theo thời gian; có thể tự phế và dùng tài nguyên dựng lại. Áp dụng cho cả NPC.
- **Đề xuất [Claude]:** ba nhánh Công, Thủ, Sinh. Công pháp cho chiêu và chỉ số, nhánh cho luật chơi, để hai hệ không trùng nhau. Tốn tinh lực mỗi tháng, cả đời chỉ đủ khoảng một nhánh rưỡi. Tự phế: mất một tháng và một món quý, giữ khoảng nửa công luyện.
- **Mâu thuẫn phải nêu:** nhánh «level» tăng tốc độ tu thì đụng luật «tâm pháp gánh toàn bộ tốc độ tu» (`128` phụ lục R). Claude đề xuất đổi thành lĩnh hội nhanh hơn, bình cảnh nhẹ hơn; **người dùng chưa trả lời**, đưa vào §7 của đặc tả.
- **Đọc:** `25`, `105`, `128` phụ lục R, `177`, `27` (tự phế công pháp), `ky_nang.js`, `tu_hanh.js`.
- **Phải trả lời:** từng nút của ba nhánh; mở từ nấc nào; người chơi ngộ kém có bị thiệt quá không; phế nhánh với phế công pháp khác nhau chỗ nào; NPC lưu gọn bằng gì để khỏi nặng.

### D05 — Thử thách tu hành
- **Thiếu gì [Mã]:** ở 50 % mỗi thanh và lúc phá quan là nút Đạt / Hỏng tạm.
- **Đã nói [ND]:** sáu trò nhỏ M1–M6 đã chốt danh sách (`144` §6). NPC không chơi trò nhỏ, gieo theo tư chất.
- **Phải trả lời:** một vòng tu cả đời gặp bao nhiêu lần, có chán không; trò nào giữ cho EA, trò nào bỏ; tự động bỏ qua được không và mất gì; chơi bằng một ngón trên điện thoại; so với phương án lưới ô của `175` TQ12 và phương án không có trò nhỏ, kết quả đến từ chuẩn bị (D02).

### D06 — Giờ chơi đầu và các xuất thân
- **Thiếu gì [Mã]:** chỉ «Thợ rèn làng» chơi được; Đệ tử tông môn, Thương nhân lữ hành, Thầy lang ghi «Sắp có». Chưa có hướng dẫn người mới ngoài tuyến Thiên Cơ (`demo/dd/dan_dat.js`, `112`).
- **Đã nói [ND]:** người chơi xuất thân tệ, chỉ khí vận tốt. Thôn Thanh Hà là thôn lưu đày (`121`), hiện ở bản thử riêng `demo/thon.html`.
- **Đọc:** `112`, `113`, `120`, `121`, `106-xuat-than-te-va-toc-do-tu-vi`, `KE-HOACH-PHAT-HANH.md` S23, S27.
- **Phải trả lời:** 60 phút đầu theo từng mốc 5–10 phút; mở nút nào vào lúc nào để khỏi ngợp; EA cần mấy xuất thân, mỗi cái khác nhau ở cách chơi chỗ nào; mối nguy mở đầu; thôn Thanh Hà có đưa vào game chính không.

### D07 — Chặng cuối
- **Thiếu gì [Mã]:** từ nấc 8 vẫn một nút «Tu hành»; truyện dẫn dắt tới nấc 8; người chơi chưa có thọ nguyên (luật đã chốt ở `160` §3.3b); chưa có cách kết ván.
- **Đọc:** `160` §3.1 và T2 (đã có thiết kế, chỉ soát), `15`, `16`, `17`, `112`, `144` §4, `34` §1.4 (nấc 19).
- **Phải trả lời:** người chơi nấc 8–19 làm gì khác nấc thấp; đại kiếp vào EA tới đâu; chết già, thua, thắng thì ván kết ra sao, có đời sau không; vùng Đại Dực đủ việc cho nấc nào, trần nấc của EA là bao nhiêu.

### D08 — Cơ chế mở theo cảnh giới còn thiếu
- **Thiếu gì [Mã]:** ám thương, Uy Áp trong trận, dung hợp, Cảm Thiên, Vạn Pháp Quy Tông; trùng tu (`144` §11.5 để sau).
- **Phải trả lời trước tiên:** cái nào còn cần sau khi có D02 và D04, cái nào nên bỏ hoặc gộp. Chỉ viết đặc tả cho cái giữ lại.
- **Đọc:** `105`, `25`, `78`, `128`.

### D09 — Giao diện tổng thể, điện thoại
- Gồm cả làm lại sáu trò nhỏ: chơi trên không trung quanh nhân vật đang tu, không màn riêng (`185` §3.13, người dùng 2026-12-24).
- **Thiếu gì:** màn hình đang thêm dần theo từng cơ chế, chưa có sơ đồ chung; bản điện thoại chưa thiết kế (`KE-HOACH-PHAT-HANH.md` S11, G2).
- **Phải trả lời:** sơ đồ mọi màn hình và đường đi giữa chúng; việc hay làm cần mấy lần chạm; gộp hoặc bỏ ngăn nào; bố cục màn ngang 1280×800 và điện thoại 6"; quy ước chữ, màu, biểu tượng, trạng thái khoá. Không chạy được game thì đọc `demo/index.html`, `demo/ui/*`, và ghi rõ chỗ đoán.

### D10 — Âm thanh
- **Thiếu gì:** chưa có file âm thanh nào.
- **Phải trả lời:** danh sách nhạc nền theo nơi và tình huống, tiếng thao tác, tiếng trận; thứ tự cần cho EA; nguồn có giấy phép dùng thương mại; cách nạp cho nhẹ trên điện thoại.

## 2. Phiếu soát đặc tả đã có (không viết lại)
Đọc bản đã có, đối chiếu mã hiện tại và các bước đã xong (đợt 0 tới 2.2), ghi sai lệch vào cuối chính file đó theo khung §3. Theo thứ tự phiên PC sẽ code:

| Mã | Đặc tả | Bước code | TT |
|---|---|---|---|
| S01 | `172` B1, `154` E1 | 3.1, 3.2 | ⬜ |
| S02 | `157` yêu thú, thú hoạn | 3.3, 3.4 | ⬜ |
| S03 | `156` F1, F2, F4; `176` §15 trường chủ tu | 3.5–3.8 | ⬜ |
| S04 | `158`, `169` sổ biết, sổ tay | 3.9, 3.10 | ⬜ |
| S05 | `173` đi theo ô, `172` B2 | đợt 4 | ⬜ |
| S06 | `168` tranh địa bàn, đổi chủ | 5.1, 5.2 | ⬜ |
| S07 | `176` ND5–ND7, `178` trong thế lực; **kèm lỗ hổng: người chơi chưa lên được cấp 3 trở lên** | Có 2 | ⬜ |
| S08 | `155` R2, `179`, `180` kinh tế, thương hội | Có 2 | ⬜ |
| S09 | `174` bí cảnh, `170` cốt truyện nhỏ | Có 2 | ⬜ |

**Viết lời (bước 1.8):** phiếu C01–C10 đã có ở `the_gioi/loi_thoai/`, Duet làm được ngay, không cần đặc tả thêm.

## 3. Phản biện
Người phản biện là một phiên khác với người viết, chỉ đọc đặc tả, mã và tài liệu gốc.

1. Ghi vào §8 của đặc tả, mỗi lỗi một dòng: `mã | mức (chặn / nặng / nhẹ) | lỗi | bằng chứng (file, dòng hoặc số) | đề xuất sửa`. Không có bằng chứng thì ghi là «câu hỏi».
2. Soát đủ sáu mặt: đụng luật đã chốt; đụng mã đang chạy; NPC có dùng được không; người chơi có lách được không; công làm; có thật sự vui và khác đi không.
3. Người viết trả lời từng dòng: **nhận** (đã sửa ở mục nào) hoặc **bác** (lý do).
4. Tối đa hai vòng. Chỗ còn cãi chuyển lên §7 cho người dùng quyết, và ghi vào `CAN-DUYET-LAI.md`.
5. Người dùng duyệt xong mới đưa vào `KE-HOACH-CODE-EA.md`.
