# Kế hoạch code tới EA: tồn đọng, rồi đặc tả 153–180 (2026-12-23)

Thay thứ tự ở `the_gioi/167` §4 (phạm vi vẫn theo `the_gioi/171`). Phạm vi: Đại Dực, `?dd=1`; bản đầy đủ chỉ cần không lỗi.
«Cỡ» lấy từ `171`, chỉ để so phần nào to hơn, không phải lịch.

## 1. Đã chốt (người dùng 2026-12-23, «theo các đề xuất của bạn»)
- `171` Q2: thế lực tự bành trướng **có trong EA, bản nhỏ** (`168` X1–X2, không tông môn chiến), làm sau phần nền → chuyển từ Có 2 sang Có 1.
- `171` Q3: người chơi lập băng **hoãn** sang bản cập nhật EA đầu tiên.
- `172` câu 1: nước khác giữ thế lực mạnh ở kinh đô, chỉ hoang dã khó dần theo thứ tự mở. Câu 2: để sau. Câu 3: biên trong EA cụt, ghi rõ «chưa mở».
- Làm chức năng trước, chưa trau chuốt giao diện.

## 2. Một bước chỉ xong khi
1. Có đủ nút và thông báo để người chơi dùng được (chưa cần đẹp).
2. Đã **bấm nút thật** trên trình duyệt, không chỉ gọi hàm.
3. Có ca kiểm chạy trên nơi có thật, không giả dữ liệu đầu vào (bài học K3b).
4. `node tools/test/kiem_duet.js` đạt hết; đo 30 năm (`do_the_gioi.js`) không xấu đi so với mốc, xấu thì ghi lý do.
5. Ghi test case + `TODO.md`, đổi trạng thái ở §4, **cập nhật `CO-CHE-GAME.md`** (`kiem_duet.js` tự soát), commit (không push).

**Trước mỗi bước:** đọc đặc tả của bước, so mục «Hiện trạng» với code (đặc tả viết khi không chạy được game), rồi đưa người dùng các câu của đặc tả đó còn ⬜ trong `the_gioi/CAN-DUYET-LAI.md` (tổng khoảng 110) — chỉ nêu câu đổi cách chơi, không hỏi cả 110 một lúc.

## 3. Đợt 0 — Tồn đọng (làm trước code mới)
| # | Việc | Xong khi | TT |
|---|---|---|---|
| 0.1 | **Bản lưu quá lớn.** `demo/kho_luu.js`: IndexedDB + nén gzip (năm 10: 2,28 triệu ký tự → 0,43 MB), tự chuyển ô cũ; lên Steam / Android chỉ thay lớp `KLU_LOP`. Đo ở Edge thật: cách cũ chỉ vừa 2 ô năm 10 | 3 ô ở năm 10 lưu và tải được trên trình duyệt; bản lưu cũ vẫn đọc được | ✅ 2026-12-23 |
| 0.2 | **Đo lại mốc** sau khi sửa `p.th`: thế giới 30 năm, truy sát, quan hệ với người chơi | `so_lieu_tinh_chinh.md` có số mới, đánh dấu số cũ không còn dùng | ✅ 2026-12-23 |
| 0.3 | **Logic chưa test:** áp giải ở cổng, chuyến hàng góp vốn, chia phần tổ đội săn (bắt buộc phát sinh, không tự cho đạt), đánh khi thế lực đòi nợ, bỏ giữa chừng / tua nhanh sự kiện, nhận thưởng mô phỏng, `tu_hanh` C6, D3, căn cốt 8 mỗi dải, đạo lữ | Mỗi mục có ca trong `ca.js` hoặc đã bấm thử; lỗi thì sửa luôn | ✅ 2026-12-23 |
| 0.4 | **Bấm thử giao diện một lượt** (tìm lỗi, không chỉnh hình thức): lẻn / quay lại ở trạm, «Chỉ giáo», xin bí kíp ở nhà trưởng thôn, tiêu cục, bản đồ 7a, màn trận diễn lại, bị giam + lưu / tải lúc giam, nút tu hành, hộ vệ, góp vốn | Các dòng ⬜ tương ứng ở `test_case/` được đánh dấu | ✅ 2026-12-23 (còn: khung hồ sơ đạo lữ) |
| 0.5 | **Lỗi cũ `di_san.js:50`:** hai tài liệu ghi chưa sửa, một ghi đã hết; bot hạt 7 ngày 12-23 không gặp | Dựng lại được thì sửa, không thì đóng ở cả ba chỗ | ✅ 2026-12-23: dựng lại được và đã sửa (`dot05`) |
| 0.6 | **`user-test-feedback.txt`** (phản hồi chơi thử của người dùng): đối chiếu từng ý với bản hiện nay | Bảng: đã xong / gắn vào bước nào / để lúc làm giao diện | ✅ 2026-12-23: `test_case/PHAN-HOI-CHOI-THU.md`, sửa 6 lỗi (`dot06`) |
| 0.7 | **Dọn lệch đặc tả:** `152` §2 so với code; ghi thứ tự mới vào `167` | Không còn hai thứ tự khác nhau | ✅ 2026-12-23 |
| 0.8 | **Mô phỏng tự lo thân** (phản hồi chơi thử): hết bạc thì đi làm, kẹt cảnh giới thì tự gỡ, công tắc tự quyết theo tính cách. Kèm: «Hảo cảm khu vực» cộng thật | Ca `dot08`; mặc định vẫn dừng hỏi | ✅ 2026-12-23: `demo/he/mp_song.js` |

**Để đúng bước, không làm ở đợt 0:** sách bản môn không có cuốn cho nấc thấp, môn không có nơi giữ sách → 1.2 và 2.1; trần ngân khố, tiền gửi → `179` KT1, `155` R2; NPC tu chậm → 2.2, 3.8 rồi đo lại; thắng trận trong sự kiện quá thấp → 3.2. Chênh một nấc gần như thắng thua chắc, công pháp ít kịp ra: cân bằng trận, để sau Có 1 (người dùng đã chốt tinh chỉnh số để sau).

## 4. Có 1 — bắt buộc cho EA (còn cỡ ≈ 144)
Hai phần của `171` coi như đã có: test phần đã code (phần dư ở đợt 0) và công cụ đo 30 năm (`tools/test/do_the_gioi.js`).

### Đợt 1 — Nơi chốn khác nhau (≈ 31)
| # | Đặc tả | Làm gì | Cần trước | TT |
|---|---|---|---|---|
| 1.1 | `165` C0 + `159` D0 | Bộ tính cờ của nơi (nút, chính sách, địa lý, mùa), bộ dịch điều kiện; bỏ 29 hành động giả; nối hoặc xoá 99 hành động nội cảnh chết | đợt 0 | ✅ `he/co_dich.js`, `he/co.js`, x03, x05; ca `dot11`; `test_case/noi_chon.md` |
| 1.2 | `165` C1 + `159` D1 | Hành động sang khuôn dữ liệu; lấp nơi trống; mỗi môn có chỗ đổi sách; tiệm rèn bán binh khí (phản hồi chơi thử) | 1.1 | ✅ 2026-12-23: `he/hd_co.js`, `he/che_tac.js`, x03, x05, `ui/canh.js`; ca `dot12` |
| 1.3 | `160` T1 | Cách tu chặng 1–7 thay nút «Tu hành» chung | 1.2 | ✅ 2026-12-23: `he/cach_tu.js`, `du_lieu/cach_tu.json`; ca `dot13`; `test_case/tu_hanh.md` H |
| 1.4 | `165` C2 | Hành động theo tình hình ở nút, quán, chợ, cổng; NPC dùng chung | 1.2 | ✅ 2026-12-23: `he/tinh_hinh.js`, 14 bản ghi mới trong `hanh_dong_dia_diem.json`, dấu «mới»; ca `dot14`; `test_case/noi_chon.md` 1.4 |
| 1.5 | `164` P1–P2 | 7 thanh chính sách, phe, thẻ «Nơi này» | 1.1 | ✅ 2026-12-23: `he/chinh_sach.js`, `chinh_sach.json`; thuế, trị an, cửa, võ chạy thật; ca `dot15`; `test_case/noi_chon.md` 1.5 |
| 1.6 | `165` C3 | Hành động đổi theo chính sách, nhà lao | 1.4, 1.5 | ✅ 2026-12-23: `he/lao_cs.js`; phần cần `164` P3–P4 và 3.2 chưa làm; ca `dot16`; `test_case/noi_chon.md` 1.6 |
| 1.7 | `176` ND1 | Cấp nơi, xuống cấp, đóng cửa, sổ nơi | 1.2, 1.5 | ✅ 2026-12-23: `he/cap_noi.js`, `cap_noi.json`; phá nơi do thú, cháy, giao tranh chờ 3.2–3.3; ca `dot17`; `test_case/noi_chon.md` 1.7 |
| 1.8 | `166` L1 | `loi.js` + lời lõi (AI máy nhà viết, bộ kiểm đã có) | 1.4 | ◐ khung `he/loi.js` đã có 2026-12-23 (`166` §3.8), còn viết lời |

**Làm trước 1.3 (2026-12-23):** kiếm bạc khi túng (`he/kiem_bac.js`), việc thuê có tên và có suất thay việc vặt (`he/viec_thue.js`), bảng hái phải nộp dược liệu, tiền công NPC cùng thang; ca `kiembac`, `viecthue`.

**Sau 1.2: 0 nơi trống** ở bản thử và bản đầy đủ. Hành động cũ mới chuyển phần khai báo (nơi, nhóm việc, thứ tự, điều kiện) sang dữ liệu, phần kết quả vẫn là hàm trong mã. Dấu «mới» ở `165` §3.3 làm cùng 1.4 (khi có hành động đổi theo tình hình). Dòng «lệ ở đây» của bản sắc chưa hiện, chờ 1.5 thi hành.

Số đo trước 1.2 (2026-12-23, nhân vật mới, không thuộc thế lực, không tính hành động giả): bản thử **68 / 361** nơi không có hành động nào, bản đầy đủ 432 / 2.614. Số 39 của `165` là đếm tĩnh. 1.1 đã tách: người trong môn vào thì cả 68 (432) nơi chỉ có thêm nút chung «Việc trong môn», không nơi nào có việc riêng → 1.2 lấp đủ.

### Đợt 2 — Vật và công pháp (≈ 14)
| # | Đặc tả | Làm gì | Cần trước | TT |
|---|---|---|---|---|
| 2.1 | `155` R1 (+ §3.2c) | Bảng tài nguyên theo dải × công dụng; kho thế lực có nguồn mua dải 1–3 | 1.2 | ✅ 2026-12-23: `vat_tu_hanh.json`, x29, `TLV.KHO`; ca `dot21`; `test_case/kinh_te_tu_luyen.md` 2.1. NPC trong thế lực hụt đích (12,8 so với 14 ± 0,5) vì kho không có nguồn dải 4 |
| 2.2 | `177` CP1 | Bình cảnh công pháp, qua bằng 2 trong 3 cách; công pháp theo giới | 2.1 | ✅ 2026-12-23: `binh_canh_cp.js`, `cong_phap_gioi.json`, x29 cột ngộ công pháp; lớp bình cảnh cũ của NPC gọn lại; ca `dot22`; `test_case/tu_hanh.md` mục I. Chờ duyệt: danh sách thế lực một giới (`CAN-DUYET-LAI.md`) |
| 2.3 | `156` §3.10b, `155` §3.2b | Dời NPC từ thành trấn về thế lực; chợ thành trấn bán dải 1–2 | 2.1 | ✅ 2026-12-23: `cho_dai.js`, `dai_duc.js` (`CF.giu`, `xep_tl`), `di_chuyen.js`; ca `dot23`; `test_case/kinh_te_tu_luyen.md` 2.3. Phân đà, tiến cử, kho theo phân đà: Có 2 |

### Đợt 3 — Thế giới tự chuyển động (≈ 46)
| # | Đặc tả | Làm gì | Cần trước | TT |
|---|---|---|---|---|
| 3.1 | `172` B1 | Dải nền theo vùng (trần ổ thú, băng, việc treo thưởng) | 2.1 | ✅ 2026-12-23: `dai_nen.json`, `he/dai_nen.js`, `dai_duc.js`; ca `dot31`; `test_case/noi_chon.md` 3.1. Game chưa có băng C5 nên trần băng mới có hàm `DN.tran`, nối khi làm băng |
| 3.2 | `154` E1 | Khung sự kiện, đồng hồ áp lực | 1.5 | ✅ 2026-12-23: `he/su_kien_tg.js`, `su_kien_ap_luc.json`, `DS.diDan`; ca `dot32`; `test_case/the_gioi.md` 3.2. Đo 30 năm: 1,1–1,5 chuyện mỗi năm. E2, E3 và móc sự kiện cũ: xem ghi chú đầu `154` |
| 3.3 | `157` Y1–Y2 | Loài, ổ, lan, đầu ổ | 3.1 | ✅ 2026-12-23: `o_thu.json`, `dd/o_thu.js`, `he/dau_o.js`, `he/di_san.js`; chỉ bản thử `?dd=1`; danh cho thế lực của người hạ thú vương chờ `156` (3.5–3.8); ca `dot33`; `test_case/the_gioi.md` 3.3 |
| 3.4 | `157` Y3 | Thú hoạn, thế lực tiễu thú | 3.2, 3.3 | ✅ 2026-12-23: `he/thu_hoan.js`, mẫu BD-05, `he/su_kien_tg.js` mở chỗ cho mẫu ở tệp khác; chỉ bản thử `?dd=1`; chiếm nơi khi dân bỏ chờ cơ chế đổi chủ; ca `dot34`; `test_case/the_gioi.md` 3.4 |
| 3.4b | `154` E3 (phần thiên tai BD-01) | Thiên tai trong khung sự kiện; thêm sau khi người dùng chốt 2026-12-23 | 3.2, 3.4 | ✅ 2026-12-23: `he/thien_tai.js`, mẫu BD-01, việc `cuu_te`, `phuc_vu_dich`; chỉ bản thử `?dd=1`; thổ phỉ chờ W5; ca `dot34b`; `test_case/the_gioi.md` 3.4b |
| 3.4c | `154` §9 câu 1 | 1.148 sự kiện cũ đọc tình hình nơi (chốt 2026-12-23, mọi nhóm): hợp thì dễ gặp hơn, trái hẳn thì không ra, còn lại như cũ; nhóm một lần, đặc biệt, chuỗi không khoá chặt; hậu quả ghi vào `S.tgx` | 3.2 | ✅ 2026-12-23: `he/tinh_hinh_sk.js`, bảng `su_kien_tinh_hinh.json`; cả hai bản đồ; ca `dot34c`; `test_case/the_gioi.md` 3.4c |
| 3.5 | `156` F1 | Nếp, mục tiêu của thế lực, **kèm trường chủ tu** | 1.5 | ✅ 2026-12-23: `x30_nep_the_luc.js` → `the_luc_nep.json`, `he/nep_tl.js`; bảng xem `the_gioi/187`; ca `dot35`; `test_case/the_gioi.md` 3.5 |
| 3.6 | `156` F2 | Thế lực cân nhắc theo mục tiêu; cống nạp | 3.5 | ✅ 2026-12-23: `tl_quyet.js` (`Q.nguoi`, `tl_muc_tieu`), `so_tl.js` (`congNap`); ca `dot36`, `dot36tat`; `test_case/the_gioi.md` 3.6 |
| 3.7 | `156` F4 | Người đứng đầu 16 thế lực Đại Dực | 3.5 | ✅ 2026-12-23: `he/nguoi_dau.js`; ca `dot37`; `test_case/the_gioi.md` 3.7 |
| 3.8 | `177` CP2 | NPC tự tìm cách qua bình cảnh; kho theo chủ tu | 2.2, 3.5 | ✅ 2026-12-23: `tim_ngo.js`; ca `dot38`; `test_case/tu_hanh.md` |
| 3.9 | `158` A1–A2 | Độ kín, sổ biết (`BIET`, một sổ chung) | 1.4 | ✅ 2026-12-23: `noi_kin.js`, `biet.js`; ca `dot39`; `test_case/noi_chon.md` |
| 3.10 | `169` M3 | Sổ tay trong Sổ thiên cơ; điều đã biết về từng người, lọc tin (phản hồi chơi thử) | 3.9 | ✅ 2026-12-23: `so_tay.js`; ca `dot310`; `test_case/so_tay.md` |

**Còn thiếu sau 3.4, 3.4b, 3.4c, 3.5** (ghi 2026-12-23; tới bước ở cột phải thì làm):

| Phần còn thiếu | Vì sao chưa làm được | Làm ở |
|---|---|---|
| 3.4: nhân lúc dân bỏ đi mà chiếm nơi | Chưa có cơ chế đổi bên chi phối | 5.2 (`168` X2) |
| 3.4: danh cho thế lực của người hạ thú vương | Thế lực chưa có danh, mục tiêu | 3.5–3.8 (`156`) |
| 3.4b: thổ phỉ nổi lên vì đói | Chưa sinh được thế lực mới | Có 2 mục 5 (`168` X4, thế lực tự phát) |
| 3.4, 3.4b, 3.4c: bản đồ đầy đủ chưa có thú hoạn, thiên tai, thuế từng nơi, nên luật sự kiện dựa vào đó (cứu thiên tai, thú phá ruộng, thuế nặng) chỉ chạy ở bản thử | Ổ thú (`OT`) và chính sách nơi (`CSN`) mới có dữ liệu Đại Dực | Khi viết dữ liệu ổ, chính sách cho sáu nước còn lại (sau EA) |
| 3.4c: thăng cấp, sứ giả, di sản, nợ lớn… mới nhìn thế lực thiếu tiền, tang, tranh ghế, nội loạn; chưa nhìn mục tiêu và giao tranh | Chưa có mục tiêu thế lực, giao tranh | 3.6 (`156` F2) và 5.1 (`168` X1): thêm cờ vào `co_dich.js` rồi thêm vào bảng |
| 3.4c: «biên giới», «chiến tranh», «con tin» như cũ hoặc chỉ nhìn thù / thân | Chưa có giao tranh giữa thế lực | 5.1 |
| 3.4c: hậu quả chưa đổi quỹ thế lực, người đứng đầu, bên thắng khi hai phe tranh nhau (chỉ đổi đoàn kết) | Lựa chọn trong sự kiện viết sẵn không ghi theo phe nào; phải thêm trường vào từng sự kiện | 5.1 (cần biết bên nào thắng; người đứng đầu thật đã có từ 3.7) |
| 3.4c: chữ trong sự kiện chưa nhắc tình hình đang có (đang lũ, đang tang) | Chưa có mô tả nơi theo cờ | 5.3 (`166` L2) |
| 3.5: đổi mục tiêu, tin đồn về mục tiêu, người chơi thấy nếp và mục tiêu (`156` F3) | Chưa có thế lực làm theo mục tiêu; tin phải lọc theo điều đã biết. **F3 chưa có dòng riêng trong kế hoạch** | Sau 3.6 và 3.9, làm cùng 3.10 |
| 3.5: danh của thế lực, thưởng đấu nội bộ, đấu môn phái (`156` F5) | Chưa có đại hội. **F5 chưa có dòng riêng** | Cùng `154` E2 (Có 2 mục 5) |
| Số: treo thưởng ít xảy ra; Hắc Phong, Tử Vong Cốc thú hoạn tới 36 tháng; giá ăn gần như không tăng khi mất mùa vì kho lương dư; thế lực hiếm khi thiếu tiền nên việc nội bộ hiếm khi «hợp» | Cân bằng, không phải cơ chế | Lần đo lại sau đợt 3 |

`177` CP2 (Có 1) cần chủ tu ở `176` ND7 (Có 2): lấy riêng trường chủ tu lên 3.5, phần còn lại của ND7 giữ ở Có 2.

### Đợt 4 — Đi theo ô (≈ 33)
| # | Đặc tả | Làm gì | Cần trước | TT |
|---|---|---|---|---|
| 4.1 | `173` O1 | Lưới ô từ bản đồ 7a, thời gian cạnh tính từ ô | — | ✅ 2026-12-24 |
| 4.2 | `173` O2 | Người chơi đi từng ô, tự đi, sương mù | 4.1 | ✅ 2026-12-24 |
| 4.3 | `172` B2 | An ninh cạnh, gặp chuyện theo dải, báo trước; biên cụt «chưa mở» | 3.1, 4.1 | ✅ 2026-12-24 |
| 4.4 | `173` O3 | Tài nguyên, ổ thú, nơi kín trên ô | 3.3, 3.9, 4.2, 4.3 | ✅ 2026-12-24 |
| 4.4b | `173` §4.9 | Tốc độ theo cảnh giới, đường, địa hình, mức thú; địa hình trừ máu / nội lực khi chưa đủ nấc; bỏ hệ số riêng của cạnh (chốt 2026-12-24) | 4.4 | ✅ 2026-12-24: `dia_hinh.js`; ca `dot44b` |
| 4.4c | `173` §4.10 | Chỗ hái lẻ theo địa hình; việc riêng cho các điểm 7a (chốt 2026-12-24) | 4.4b | ✅ 2026-12-24: `hai_le.js`; ca `dot44c` |
| 4.4d | `173` §4.11 | Yêu thú trên ô: thú mạnh hiện trên bản đồ, thú thường chạm chán theo bước, nút tìm yêu thú; biểu tượng NPC đang đánh làm ở 4.5 | 4.4b | ✅ 2026-12-24: `yeu_thu_o.js`; ca `dot44d` |
| 4.4e0 | `188` Đ0–Đ2b | Vật quý có thật: sổ món, kho ghi tên, điểm quý sinh món, căn cốt dải 3+ và ngộ tính dùng món thật; NPC biết tin ai giữ rồi cân nhắc xin, mua, đổi, cướp (§6.1) | — (chốt đủ 2026-12-24) | ✅ 2026-12-24: `dan_tu.js`, `vat_quy.js`, `tranh_quy.js`; ca `dot44e0` |
| 4.4e | `188` Đ3, §8b, `173` §4.12 | (a) tinh anh → thủ lĩnh → thú vương sinh từ đàn, tiến về dân cư, NPC săn chậm lại; (b) đồ rơi theo bậc; (c) suy diễn bằng bạc, sổ thú. Ngoại hình riêng làm khi có hình | 4.4d, 4.4e0 | ✅ 2026-12-24: `khi_the.js`, `yeu_thu_o.js`, `dau_o.js`, `vat_quy.js`, `ban_do_o.js`; ca `dot44e` |
| 4.4f | `188` Đ4 | Thần công đột phá bằng món lõi, thử thách riêng, Mảnh Thần Công | 4.4e0 | ✅ 2026-12-24: `than_cong.js`, `binh_canh_cp.js`, `tim_ngo.js`, `vat_quy.js`; ca `dot44f` |
| 4.4g | `189` | Màu theo từng bản công pháp, tách khỏi phẩm | 4.4f | ✅ 2026-12-24: `mau_ban.js`, `bi_tich.js`; ca `mau189` |
| 4.4h | — | Vá lỗi: `tq` NaN, thanh «Mạch», «Đoán cốt», «Nhâm Đốc», `KN.hopNoi` nhận nhầm kình Âm | 4.4g | ✅ |
| 4.5 | `173` O4 | Thấy NPC, đoàn, thú đang đi trên đường; việc ngoài đường trên ô; NPC đi lối tắt | 4.4 | ✅ 2026-12-24: `the_gioi_o.js`; ca `dot45`. Đoàn hàng chờ `180`, vùng chiến và quân chờ 5.1 |
| 4.6 | `173` O5 | Lớp Pixi, chạm, tô địa hình | 4.5 | ⬜ |

B2 làm sau O1 để an ninh tính một lần trên ô, khỏi viết theo cạnh rồi viết lại.

**Thứ tự còn lại (người dùng duyệt 2026-12-24):** 4.4h → 4.5 → 7.2 → 7.3 → 5.1 → 5.2 → 7.4–7.6, 7.8 (5.3, 5.4 xen vào) → 4.6, 7.7 sau khi D09 được duyệt.

### Đợt 5 — Thế lực bành trướng, lời (≈ 20)
| # | Đặc tả | Làm gì | Cần trước | TT |
|---|---|---|---|---|
| 5.0 | `181` §3.6 (T0 tạm) | Một hàm chung «ai thắng» cho NPC, tạm khớp với `chien.js`; thay các chỗ đang tự so sức riêng (bảng soát 181–185 bên dưới, dòng 1) | — | ✅ 2026-12-24: `ai_thang.js`; ca `dot50` |
| 5.1 | `168` X1 | Tranh địa bàn, tiễu phỉ, đình chiến; **gộp giao tranh `154` E3 (CT-02)**, chốt 2026-12-23 | 3.2, 3.6, 5.0 | ⬜ |
| 5.2 | `168` X2 | Đổi bên chi phối, chặn đường | 5.1 | ⬜ |
| 5.3 | `166` L2–L3 | Mô tả nơi theo cờ, lời đáp hành động | 1.6, 1.8 | ⬜ |
| 5.4 | `166` L5 | Chuyển log còn lại sang khoá (file nào sửa ở các đợt trước thì chuyển luôn) | 1.8 | ⬜ |

### Đợt 6 — Giờ chơi đầu, tu hành, pháp bảo (`182`–`185`, phần không cần trận 3D; ≈ 46)
Xếp 2026-12-23 sau khi soát chéo năm đặc tả với nhau và với mã hiện nay. Cỡ theo đơn vị của từng đặc tả, chỉ để so.

| # | Đặc tả | Làm gì | Cần trước | TT |
|---|---|---|---|---|
| 6.1 | `183` X1 | Hạt ván mới, xuất thân về một file dữ liệu | — | ✅ 2026-12-23: `van_moi.js`, `xuat_than.js`; ca `dot61`; `test_case/khoi_dau.md` |
| 6.2 | `183` X9 | Mô phỏng bước theo tháng | 6.1 | ✅ 2026-12-23: `mo_phong.js`; ca `dot62`; `test_case/mo_phong.md` |
| 6.3 | `185` T1 (kèm T0 đo mốc) | Độ chắc chung NPC và người chơi, «Tự vận» thay hai nút Đạt / Hỏng, phá quan tách hai bước | 6.2, 3.8 | ✅ 2026-12-23: `thu_thach.js`; ca `dot63`; `test_case/tu_hanh.md` |
| 6.4 | `182` Đ1–Đ2 | Cải mệnh khi qua đại cảnh giới, bảng trần chung `TRAN` | 6.3 | ✅ 2026-12-23: `cai_menh.js`, `tran.js`; ca `dot64`; `test_case/tu_hanh.md` |
| 6.5 | `184` P0–P2 | Rèn theo băm; dữ liệu, ô pháp bảo và hộ thân, phần bị động | 6.4 (dùng chung `TRAN`) | ✅ P0–P1 2026-12-23, P2 2026-12-24 (`phap_bao.js`; ca `dot65`, `dot65b`, `dot65tat`). Phần kích và hộ thân trong trận ở 7.5 |
| 6.6 | `183` X3–X4 | Xuất thân Dược đồng, Con nhà tội đày | 6.1 | ✅ 2026-12-23: `xuat_than.json`, `van_moi.js`, `than_phan.js`; ca `dot66`; `test_case/khoi_dau.md` |
| 6.7 | `183` X5–X8 | Mối nguy đầu ván, gom phu, thuế nặng, người cùng làng, khí vận | 6.2, 6.6 | ✅ 2026-12-23: `moi_nguy.js`; ca `dot67`; `test_case/khoi_dau.md`; bản đồ đầy đủ mới có nợ lò |
| 6.8 | `183` X2 | Màn đầu ba thẻ, mở dần giao diện | 6.6 | ✅ 2026-12-23: `mo_dan.js`, `start.js`; ca `dot68`; `test_case/khoi_dau.md` |
| 6.9 | `182` Đ4–Đ5, `184` P5a–P5b | NPC có cải mệnh và pháp bảo, cùng một hệ số `TRAN.hsNpc` | 6.5 | ✅ 2026-12-24 (`cai_menh_npc.js`, `phap_bao_npc.js`) |
| 6.10 | `184` P6 | Nguồn pháp bảo cho người chơi | 6.5 | ✅ 2026-12-24 (`nguon_phap_bao.js`) |
| 6.11 | `185` T2–T7 | Sáu trò nhỏ, trò ở luyện hoá và lĩnh ngộ. **Làm chức năng trước** (luật, điểm, ảnh hưởng tu hành, ca kiểm) với hình tạm đơn giản; hình thức chỉ làm sau khi chốt phong cách giao diện (người dùng 2026-12-24) | 6.3 | ✅ 2026-12-24 chức năng (`tro_nho.js`, `he/tro/`, `ui/tro/`); hình thức và luật chơi mới chờ D09 (`185` §3.13) |

### Đợt 7 — Trận 3D (`181`; ≈ 69, thêm phần trong trận của `182`, `184` ≈ 9)
| # | Đặc tả | Làm gì | Cần trước | TT |
|---|---|---|---|---|
| 7.1 | `181` Đ1 | Tách luật trận 3D khỏi phần vẽ, máy đấu máy chạy trong Node | — (làm sớm được, xem thứ tự) | ✅ 2026-12-24 |
| 7.2 | `181` Đ2 | Nối trận 3D vào game, đổi mọi nơi gọi `battle` | 7.1 | ⬜ |
| 7.3 | `181` Đ3 | Chỉ số, 7 binh khí, kĩ năng thành đòn 3D | 7.2 | ⬜ |
| 7.4 | `181` Đ4–Đ5 | Đồng đội, bầy thú; dừng trận, xin tha, Hạ sát chiêu, cứu gục | 7.3 | ⬜ |
| 7.5 | `182` Đ3, `184` P3–P4 | Cải mệnh, hộ thân, món kích trong trận 3D (làm một lần, không làm tạm trong `chien.js`) | 7.4, 6.5 | ⬜ |
| 7.6 | `181` Đ6, `182` Đ6, `184` P7 | Khớp lại T0 với máy đấu máy, đo hệ số NPC và cân đỉnh | 7.4, 7.5, 6.9 | ⬜ |
| 7.7 | `181` Đ7 | Điện thoại, hiệu năng | 7.3 | ⬜ |
| 7.8 | `181` Đ8 | Gỡ trận `chien.js` khỏi người chơi | 7.5, 7.6 | ⬜ |

**Thứ tự giữa các đợt (Claude đề xuất, chờ người dùng):** xong đợt 3 → đợt 6 → 7.1 → đợt 4 → đợt 5 → phần còn lại của đợt 7. Lý do: đợt 6 không chờ gì ở đợt 4–5; 7.1 là chỗ rủi ro nhất của phần lớn nhất nên thử sớm để biết có chạy được không hình hay không. Nếu 7.1 xong trước 5.0 thì 5.0 khớp thẳng với trận 3D.

**Soát 181–185 với mã `294881c` và với nhau (2026-12-23):**
| # | Lệch hoặc trùng | Cách xử lý |
|---|---|---|
| 1 | Đặc tả viết trên mã `d9f167b`. Từ đó có thêm chỗ tự so sức NPC ngoài danh sách của `181` §3.6: thú hoạn (`thu_hoan.js`), đầu ổ (`dau_o.js`), thêm chỗ ở `di_san.js`; cùng `the_luc_them.js`, `tl_quyet.js` | 5.0 và 7.6 gom hết. Các chỗ dùng `XH.sm` thì tự hưởng hệ số cải mệnh, pháp bảo |
| 2 | Cứu gục, hộ thân của NPC (`182`, `184`) chỉ móc ở `NHO.gt`; thú hoạn, đầu ổ, săn thì chết ở `DSAN.danh` (`di_san.js`) | 6.9: móc cứu gục ở cả `NHO.gt` và `DSAN.danh` |
| 3 | Số lời gọi `battle` tăng từ 27 lên 30 dòng (đếm bằng grep, `181` đếm theo «nơi» là 22) | 7.2: đếm lại lúc làm |
| 4 | `182` Đ5 làm tạm phần gieo phá quan rồi `185` T1 thay | Làm `185` T1 trước (6.3), bỏ phần tạm |
| 5 | `182` Đ2 và `184` P2 cùng tạo bảng trần `TRAN` | Tạo một lần ở 6.4 |
| 6 | `184` P3–P4 có thể làm tạm trong `chien.js` rồi làm lại ở trận 3D | Chỉ làm một lần ở 7.5 |
| 7 | `183` X9 và `185` T1 cùng sửa mô phỏng | X9 trước |
| 8 | `183` X6 chờ khung sự kiện 3.2 | Đã có, không còn chặn |
| 9 | `181` đặt tên script `x30_…`, số 30 đã dùng cho nếp thế lực | Đổi thành `x31_…` trong `181` |

Mức soát: phần chia đợt, các hàm và trường mà đặc tả móc vào, chỗ trùng giữa năm bản. **Chưa** đọc lại từng dòng §3; mỗi bước vẫn đọc kĩ đặc tả trước khi làm.

**Cuối Có 1:** người dùng chơi thử cả vòng, chỉnh số tồn, rồi mới quyết phần nào của Có 2 vào EA.

**Đặc tả còn thiếu:** D04 nhánh võ đạo, D07 chặng cuối và kết ván, D08 cơ chế mở theo cảnh giới, D09 giao diện, D10 âm thanh (phiếu ở `the_gioi/CAN-VIET-DAC-TA.md`); duyệt xong mới xếp vào kế hoạch này. D01–D03, D05, D06 đã xếp ở đợt 6–7.

## 5. Có 2 — nên có (≈ 154), thứ tự theo phụ thuộc
1. Kinh tế: `155` R2 (dân, nghề, di dân) → `179` KT1–KT2 → `164` §3.4b bổng lộc quan, triều cống.
2. Trong thế lực: `176` ND6, ND7 còn lại → `159` D2 + `160` T2 → `156` §3.10b mạng phân đà.
3. Hàng thật: `180` W3b nhỏ → TH1 → TC1 (cần KT2; TH1 cần ND6).
4. Quản lý: `176` ND4 → ND5 (`178`) → ND2 nơi làm tay.
5. Chuyện: `154` E2, `157` Y4, `168` X4, `170` TN1, `159` D4 nhỏ, `172` B3–B4; `186` YD1–YD3 sự kiện do ý định của NPC (**mới có bản ngắn**; viết bản chi tiết và chốt `186` §7 trước khi code; YD1 làm được ngay, YD2 cần 3.7 và 3.9, YD3 cần 3.6 và 3.9).
6. `174` BK1–BK3 mạng phòng bí cảnh.

Hoãn và bỏ: giữ theo `171` §3.3–3.4 (X1–X2 đã chuyển lên Có 1).

## 6. Câu còn chờ người dùng (chưa chặn bước nào của Có 1)
- `174` §6: ba câu về bí cảnh (kiểu bên trong, lộ bản đồ, cỡ). Cần trước mục 6 của Có 2.
- `175` TQ12: đột phá bằng lưới ô có ô đặc biệt hay không. Không làm nếu chưa chọn.
- Số chết của NPC sau khi thù hận chạy đúng (`test_case/so_lieu_tinh_chinh.md`): người dùng chốt 2026-12-23: **tạm giữ, xong đợt 2 và 3 thì đo lại** rồi mới quyết.
- Mị lực cần cho đạo lữ là 50, thợ rèn khởi đầu 40 và chỉ +3 mỗi đại cảnh giới, nên tới Đại Tông Sư mới cưới được. Để lúc cân bằng số.
- `172` câu 2: nước mở sau Đại Dực. Cần khi làm nước thứ hai.
