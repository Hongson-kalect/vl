# 183 — Đặc tả giờ chơi đầu và các xuất thân (phiếu D06)

> Viết 2026-12-23 trên Claude Duet, nhánh `duet/D06`. Không chạy được game: mọi chỗ ghi **[Mã]** là đã mở file đọc; chỗ ghi «chưa kiểm» là chưa mở hoặc chưa bấm thử. Mọi số và mọi tên mới là **tạm**.
> Nhãn: **[ND]** người dùng đã nói hoặc chốt · **[Claude]** đề xuất, được sửa hoặc bác · **[Mã]** đã đọc trong mã ngày 2026-12-23 (commit `d9f167b`).
> Đọc kèm: `106-xuat-than-te-va-toc-do-tu-vi`, `112`, `113`, `120`, `121`, `154`, `KE-HOACH-PHAT-HANH.md` §5 và S23, S27, S28.

## 1. Đích

Người chơi mở ván lần đầu và sau 60 phút:
- **Hiểu ba vòng lõi** mà không đọc hướng dẫn dài: tháng và tinh lực; mạnh lên (võ kĩ, tu hành, hấp thụ thưởng mô phỏng); thế giới không chờ mình (NPC tu nhanh hơn, có chuyện sắp ập tới).
- **Đã dùng mô phỏng ít nhất một lần và thấy nó cứu mình** khỏi một mối nguy có thật, không phải mối nguy dựng riêng cho hướng dẫn. Với luật mô phỏng hiện nay điều này **chưa làm được** ở Ngoại Luyện (§2.6); xem §7 câu 7.
- **Có ba mục tiêu cùng lúc**: một việc gấp (mối nguy kế), một việc dài (Thiên Cơ), một so sánh làm sốt ruột (người cùng làng đã hơn mình mấy nấc).
- **Thấy xuất thân mình chọn làm cách chơi khác**: kiếm bạc bằng gì, sợ gì, đi đâu trước. Không chỉ khác vài con số.

Làm khác đi so với bây giờ: không còn ngợp vì 6 ngăn và hàng chục hành động mở sẵn; không còn «xem xong mở đầu rồi không biết làm gì ngoài bảng Thiên Cơ»; ba thẻ «Sắp có» ở màn đầu thành xuất thân chơi được hoặc bị gỡ.

## 2. Hiện trạng

### 2.1 Màn đầu và lúc vào ván [Mã]
- `demo/start.js`: mảng `NV` có 4 thẻ. Chỉ `tho_ren` có `ok: true`; `kh1` Đệ tử tông môn, `kh2` Thương nhân lữ hành, `kh3` Thầy lang ghi «Sắp có», bấm vào không làm gì.
- `go()`: chọn **ngẫu nhiên** một nút `T4` (làng) còn đường nối; `S.nac = DD.CF.nacMin` (nấc 2 ở `?dd=1`, `dd/dai_duc.js` dòng 10), `S.bac = 60`, túi 1 «Thuốc cầm máu», `S.vai = 'Thợ rèn'`, nhà là làng vừa bốc. Dùng `Math.random()` để bốc làng: **không theo hạt ván**. Thêm nữa, hạt thế giới là **hằng số**: `demo.js` dòng 103, 121 gọi `taoNpc(1)` lúc nạp trang, `NPC_SEED = 1`, `go()` không gieo lại (phản biện P1, đã đối chiếu). Mọi ván mới vì thế cùng một thế giới NPC, chỉ khác làng. Bản lưu đã lưu `seed` (`luu.js` dòng 24, 45).
- Lời mở đầu là một câu viết thẳng trong mã (`log(\`Bạn là thợ rèn ở …\`)`), trái quy tắc mã khoá `166` §3.8 (log cũ, chưa chuyển).
- Ở bản thử Đại Dực có 4 làng (theo `106-ban-thu-dai-duc` §3: Thanh Lý Xóm, Nguyệt Lý Thôn, Hạnh Lộ Trang, Nhạn Đài Thôn; tên lấy từ tài liệu, chưa đối chiếu dữ liệu).

### 2.2 Xuất thân đang rải ở ít nhất 11 chỗ, cùng khoá `S.vai` [Mã]
| Chỗ | Nội dung cho «Thợ rèn» | Không có xuất thân thì |
|---|---|---|
| `he/chi_so.js` dòng 19 `CF.xuatThan` | lệch chỉ số gốc: STR +2, END +1, PER −1 | `CF.lechMacDinh` |
| `he/nv.js` dòng 10 `GOC_XUAT_THAN` | tư chất gốc: rèn đúc 40, hoả 30, thổ 25, quyền 25, đao 20 | rỗng |
| `he/npc_hq.js` dòng 19 `CF.xuatThan` | ngộ 22–26 | `xuatThanMacDinh` ngộ 22–28 |
| `the_gioi/du_lieu/tinh_cach.json` `nguoi_choi_xuat_than` | thân phận `thu_cong`; tính cách chính cần cù, trọng nghĩa; phụ tinh mắt | `nghe_than_phan` (đã có dòng cho Thương nhân, Thầy lang, Tiểu nhị…) rồi `binh_dan` |
| `he/than_phan.js` dòng 58 | thân phận lấy từ hai bảng trên | `binh_dan` |
| `he/sinh_hoat.js` dòng 45, 104 | nhà có «Lò rèn của bạn»; rèn bán đủ giá (người khác × `CF.renVa`) | không có lò |
| `he/mo_phong.js` dòng 27 `CF.phiXT` | không có dòng thợ rèn → hệ số mặc định 1,15 | 1,15 |
| `he/tu_hanh.js` dòng 42, 172 `CF.ngoXuatThan` | **ngộ 47 trên thang 100**, ghi đè `S.ngo` lần đầu `TUH.ngo()` chạy | `ngoMacDinh` 50 |
| `he/chu_y.js` dòng 52 `huntMul` | 0,4 (thường dân) | 0,4 |
| `he/mi_dao.js` dòng 18, 33 (theo phản biện P3) | mị lực gốc theo xuất thân | — |
| `he/tu_hanh.js` dòng 79 (theo phản biện P3) | một bảng nữa theo `S.vai` | — |

Nghĩa là **thêm một xuất thân phần lớn là thêm dữ liệu**, nhưng dữ liệu đang nằm ở ≥ 11 nơi, sửa dễ sót. Hai dòng cuối lấy từ phản biện, chưa tự mở dòng đó.

### 2.3 «Chỉ khí vận tốt» chưa đúng trong mã [Mã]
- `106` §6 đề xuất khí vận 70–90 cho xuất thân mặc định. Mã: `demo.js` dòng 14 `khi_van: 55`; `he/sinh_hoat.js` dòng 19 `kvBase: 55` (hồi về 55). Địch trong trận dùng 50 (`he/chien.js` dòng 118).
- Vậy khí vận người chơi hiện chỉ hơn trung bình 5 điểm. Lời người dùng «mọi thứ đều kém trừ khí vận» chưa thành sự thật.
- Ngộ là một thang 0–100 nhưng **hai chỗ ghi `S.ngo`**: `an_y.js` ghi 22–26 theo `npc_hq.js` khi `S.ngo` rỗng, `tu_hanh.js` dòng 172 ghi 47 lần đầu `TUH.ngo()` chạy rồi đặt cờ `S.ngoTH`. `go()` không xoá `S.ngoTH`, nên ván đầu trong một lần mở trang ra 47, ván sau ra 22–26 (phản biện Q8, chưa tự bấm thử). «Ngộ kém» vì thế đúng hay không tuỳ thứ tự chạy. Phải chọn một số: §7 câu 6.

### 2.4 Giao diện lúc mới vào [Mã]
- `ui/khung.js` dòng 40: 6 nút góc hiện ngay từ phút đầu: Bản đồ (M), Sổ thiên cơ (J), Hồ sơ (C), Túi (I), Mô phỏng (T), Kĩ năng (K). Không có cơ chế ẩn hay mở dần, không có gợi ý lần đầu, không có chế độ «đã chơi rồi».
- Số ngăn con trong Hồ sơ và Sổ thiên cơ: chưa đếm (chưa kiểm).
- Hành động ở nơi: `165` câu 3 (đã chọn theo đề xuất) giới hạn tối đa 8 theo cờ cộng nhóm lõi, có dấu «mới». Đã code tới đâu: chưa kiểm.

### 2.5 Dẫn dắt có sẵn: tuyến Thiên Cơ [Mã]
- `demo/dd/dan_dat.js`, chỉ `?dd=1`. 5 chương, mở ở nấc 2, 2, 4, 6, 8. Bảng mục tiêu góc phải, nút «Đến đó», hành động «◆ Thiên Cơ» ở nơi ngoại vi.
- Chương 0: cảnh 0a «quyển sổ nóng lên» (thưởng 120 bạc) → học và vận một võ kĩ → thắng 2 trận → thắng 2 trận ở bãi săn. Chương 1: cảnh xác rỗng máu → đạt nấc 3 → y quán → trận với địch cố định nấc 2.
- Mục tiêu rèn luyện xoay vòng khi phải chờ cảnh giới (thắng 3 trận, làm 2 việc, tới 2 nơi mới).
- Theo `112`: bot gần như không đi theo tuyến; chưa ai chơi tay trọn tuyến.

### 2.6 Mô phỏng ở đầu ván [Mã]
- `he/mo_phong.js` dòng 37: tối đa 1 lần mỗi tháng. Phí dòng 27–30: `28 × 1,55^(đại cảnh giới − 1) × hệ số xuất thân` bạc và 20 % tâm lực tối đa. Ở nấc 2 (đại 1), thợ rèn: **≈ 32 bạc** (tính tay, chưa bấm thử).
- Không bị khoá: người chơi mở được từ phút đầu, trước cả cảnh Thiên Cơ giới thiệu quyển sổ.
- **Độ sâu:** `mo_phong.js` dòng 92, 95: `20 × 1,55^đại` ngày → ở Ngoại Luyện chỉ **20 ngày** (rồi 31, 48, 74, 115). Quá mốc thì khí vận trong bản sao tụt, dãy số lệch, dễ chết (dòng 103–113). Một lần mô phỏng ở đầu ván **không nhìn tới tháng sau**. Thêm nữa, thế giới thật chỉ bước ở ranh tháng (siết nợ, thương tích, việc NPC chạy lúc sang tháng) và ở ván thật `S.ngay` đứng ở đầu tháng (phản biện Q1): mô phỏng 20 ngày **không qua ranh tháng nào**, nên không thấy được chuyện xảy ra lúc sang tháng.
- Thưởng mô phỏng mạnh: `106` §7 ước người có hệ thống «gần một nấc mỗi tháng» ở đầu game (chưa đo ở nấc cao, chưa xem giao diện).

### 2.7 Thời gian [Mã]
- `he/thang.js`: một tháng 24 giờ tinh lực; đi bộ 40 km mỗi giờ; một việc làm tối đa 4 lần / tháng / nơi, lần sau × 0,6ⁿ (`106` §4, người dùng chốt).
- Một tháng chơi thật mất bao nhiêu phút: **chưa đo**. Ước tay: 8–12 việc mỗi tháng, mỗi việc 15–30 giây đọc và bấm → khoảng 3–6 phút một tháng. 60 phút ≈ 10–15 tháng (tạm, phải đo bằng người chơi thử).

### 2.8 Mối nguy mở đầu [Mã]
- Chưa có. `KE-HOACH-PHAT-HANH.md` S23 (sinh 3–5 mối nguy theo xuất thân và vùng) và S27 (hướng dẫn qua mối nguy) đều ⬜.
- Khung sự kiện sinh từ trạng thái thế giới (`154` E1) là bước 3.2 của `KE-HOACH-CODE-EA.md`, ⬜.
- Những thứ có sẵn dùng được làm mối nguy: tiền trang vay có hạn, quá hạn thì siết bạc rồi truy nã (`he/tien_trang.js` dòng 7, 16–22); chữa thương: NPC trọng thương không tự khỏi, không ai chữa quá 9 tháng thì chết, thầy chỉ là NPC trong vòng 2 nút (`he/chua_thuong.js` dòng 2, 10, 39); nghề y bậc 3 mới «nhận nghề» nhưng người chơi chữa được NPC từ bậc 1, bậc thấp thì dễ chữa sai làm nặng thêm; tư chất `y` mà nghề đọc không có trong `nv.js` nên luôn là 15 (`he/nghe_phu.js` dòng 6, 21, 71–74; phản biện P7); thầy trọng thương ở nút có y quán và đủ bạc tự trả tiền chữa (`chua_thuong.js` dòng 19, 39–53); cấp nơi: vắng người thì đóng cửa (`he/cap_noi.js`, chưa mở file); bị chú ý khi mạnh lên nhanh (`he/chu_y.js`, chưa mở file); giấy thông hành: có giấy thì khỏi khai, cửa đóng (chính sách «cửa» ≥ 80) cũng vào được; cửa ≥ 60 thì người lạ lâu không tới phải khai lại; người có nhà ở nút được miễn (`he/lao_cs.js` dòng 5, 60–65; `he/cong_chan.js` dòng 68–80); thú ở bãi săn quanh 4 làng (`106-ban-thu-dai-duc` §3); thuế và trị an theo chính sách nơi (`he/chinh_sach.js`, chưa mở file).

### 2.9 Thôn Thanh Hà [Mã]
- `demo/thon.html` với bộ máy riêng `demo/thon/*.js` (≈ 2.300 dòng gồm `thon.js`, `ui.js`, `song.js`, `tin.js`, `dot_nhap.js`…), dữ liệu `demo/thon/data_thon.js` sinh từ `the_gioi/du_lieu/thon_lat_cat.json`. `demo/index.html` không nạp tới (`CO-CHE-GAME.md` §19).
- Thời gian theo **ngày và năm buổi**, lịch 35 ngày (`cf.so_ngay: 35`), không theo tháng.
- Nội dung đã có: 26 người có «án» (oan, tội, sinh, ngoài…), ba lớp nguy hiểm lộ dần, mạch «mỏ và phu», đột nhập trại, mô phỏng «Dò trại», đêm công, thế đỡ máu (`he/chien.js` khối `CF.theDo`, chỉ bật ở thôn) (`121` §9–§13).
- Chưa làm: đường rời thôn (`121` L4), ảnh (L5); chưa ai chơi trọn.
- **Người dùng từng nói (2026-12-05, `113` §0):** «Thanh Hà là làng đầu game, kết khoảng ngày 30–45, rồi lên Trấn». Sau đó bản thử Đại Dực ra đời (2026-12-04 trở đi) với 4 làng bốc ngẫu nhiên; chưa có câu nào chốt lại là Thanh Hà còn làm đầu game hay không. Xem §4 và §7 câu 2.

## 3. Thiết kế

### 3.1 Nguyên tắc
1. **Dạy bằng chuyện thật của thế giới, không dựng màn hướng dẫn riêng** [Claude]. Mối nguy mở đầu là sự kiện của thế giới (đi qua khung `154`), nó cũng đụng NPC ở cùng nơi. Thiên Cơ (`112`) vẫn là tuyến riêng của người chơi, không gộp.
2. **Ẩn giao diện, không ẩn luật** [Claude]. Mở dần chỉ là nút và ngăn nào hiện ra. Mọi việc người chơi làm được thì vẫn làm được (qua Menu → «Hiện đủ»), NPC không bị ảnh hưởng. Hợp `159` câu 4 (việc riêng người chơi chỉ là xem và giao diện thuần).
3. **Xuất thân là một bản dữ liệu** [Claude]. Mọi xuất thân dùng đúng các trường NPC đang có (ngộ, tư chất, chỉ số gốc, tính cách, thân phận, nghề phụ, bạc). Không thêm luật chỉ người chơi có.
4. **Mọi xuất thân đều tệ, chỉ khí vận tốt** [ND]. Khác nhau ở kiểu tệ và đường thoát.
5. **Chết theo luật chung** [ND: NPC và người chơi cùng luật]. Giờ đầu không có khiên bất tử; thay vào đó mỗi mối nguy mở đầu có ít nhất một cách qua không cần thắng trận, và mô phỏng thấy trước được (§3.4).

### 3.2 Dữ liệu xuất thân: gom về một file
Thêm `the_gioi/du_lieu/xuat_than.json`, xuất vào `demo/data_he.js` bằng `x01_xuat_data_he.js` như các bảng khác. Mọi chỗ ở §2.2 đọc từ đây; số của thợ rèn giữ nguyên.

```json
{ "tho_ren": {
    "ten_khoa": "xt.tho_ren.ten", "mo_khoa": "xt.tho_ren.mo", "vai": "Thợ rèn",
    "noi": { "loai": "T4", "can": [] },
    "bac": 60, "tui": { "Thuốc cầm máu": 1 }, "khi_van": 55,
    "ngo": [22, 26], "lech_cs": { "STR": 2, "END": 1, "PER": -1 },
    "tu_chat": { "ren_duc": 40, "hoa": 30, "tho": 25, "quyen": 25, "dao": 20 },
    "tinh_cach": { "chinh": ["can_cu", "trong_nghia"], "phu": ["tinh_mat"] }, "than_phan": "thu_cong",
    "nha": ["tiem_ren"], "nghe_phu": {}, "phi_mp": 1.15,
    "ngo_th": 47, "hunt": 0.4,
    "nguy": "tho_ren_no_lo", "ok": true } }
```
- `noi.can`: làng phải có loại địa điểm này mới được bốc. Thợ rèn để trống: lò rèn nhà tự dựng ở mọi làng (`sinh_hoat.js` dòng 45), còn tiệm rèn chỉ có ở Hạnh Lộ Trang (phản biện P2). Dược đồng `can: ['y_quan']` → 3 làng (PL-DR-T4-003, 004, 023 theo phản biện, chưa tự kiểm).
- **Hạt ván:** mỗi ván mới sinh một hạt (từ đồng hồ lúc bấm «Bắt đầu», hoặc người chơi gõ), gọi lại `taoNpc(hạt)`, đặt `R.v` và gọi `taoKhuAn(hạt)` theo cùng hạt, và trong `go()` đặt lại `S.sktg`, `S.gd`, `S.tgx`, `S.ngoTH`, `S.khi_van` (phản biện Q4, Q7, Q8); bot cũng gieo `NPC_SEED`. Bốc làng, mối nguy đều theo hạt này. Bản lưu đã chứa `seed`. Hệ quả: thế giới NPC khác nhau giữa các ván (đúng ý S23), nên số đo cũ «một thế giới» sẽ đổi.
- `ngo_th`, `hunt`: đưa hai bảng của `tu_hanh.js`, `chu_y.js` vào cùng file. Khí vận giữ 55 ở X1, đổi ở đợt riêng X8 (§5); khi đổi thì đổi cả mức hồi `kvBase` theo xuất thân, vì khí vận chỉ hồi về `kvBase` (`sinh_hoat.js` dòng 19, 67).
- `nghe_phu`: bậc nghề phụ lúc đầu. Thợ rèn để trống để giữ số cũ (người chơi đang ở bậc 0).
- `nguy`: mã mối nguy riêng của xuất thân (§3.4).
- Chữ hiển thị đi qua mã khoá `xt.<id>.<việc>` (`166` §3.8).

### 3.3 Xuất thân cho EA

Đề xuất **3 xuất thân** [Claude]. Thợ rèn giữ nguyên. Hai cái mới chọn sao cho mỗi cái dạy một đường kiếm sống và một kiểu nguy khác nhau, và dùng hệ đã chạy (✅ hoặc ◐ đủ dùng trong `CO-CHE-GAME.md`).

| | Thợ rèn làng (có) | Dược đồng (thay «Thầy lang») | Con nhà tội đày (mới, thay «Đệ tử tông môn») |
|---|---|---|---|
| **Tệ ở đâu** | ngộ kém, nghèo, nợ lò của cha | ngộ kém, sức yếu, làm công cho y quán người ta | ngộ kém, mang tội tịch: không có giấy thì không qua cổng gắt |
| **Bắt đầu ở** | một trong 4 làng, theo hạt (lò nhà tự dựng) | một trong 3 làng có y quán | một trong 4 làng, theo hạt; trấn kề làng đặt «cửa» cao lúc tạo ván (người đứng đầu vẫn tự đổi mỗi quý theo `chinh_sach.js`) |
| **Sống bằng** | rèn ở lò nhà (đã có), bán đủ giá | làm thuê y quán (`viec_thue`), hái thuốc, chữa vết thương nhẹ cho người làng (nghề y bậc 1) | việc nặng, khuân vác, săn (thân phận `toi_dan` làm hảo cảm và giá lệch như mọi thân phận; không thêm luật cấm thuê) |
| **Chỉ số, tư chất** | như hiện có | PER +1, SPR +1, STR −1; tư chất y 38 (khoá mới, §3.4), luyện đan 30, mộc 30, thuỷ 25, đoản (`doan`) 20 | VIT +2, END +1, SPR −1; tư chất thổ 30, quyền 30, thương 20 |
| **Tính cách khởi đầu** | cần cù, trọng nghĩa · tinh mắt | nhẫn nại (`nhan_nai`), nhân từ (`nhan_tu`) · tinh mắt | nhẫn nại, đa nghi (`da_nghi`) · dũng cảm (`dung_cam`) |
| **Thân phận** | `thu_cong` | `y_gia` (đã có trong `nghe_than_phan`) | mới: `toi_dan` (hảo cảm quan lại thấp, giá ở nơi quan cao) |
| **Mối nguy riêng (§3.4)** | nợ tiền trang tới hạn | thầy chủ y quán trọng thương, quán sắp đóng | lệnh bắt phu tội đày |
| **Cách chơi khác ở giờ đầu** | đánh sớm, bán đồ rèn, đi săn lấy khoáng da | ít đánh, kiếm bạc chậm, tự chữa cho người (có thể chữa sai), lo cho thầy, quen đường lên trấn | đi đường vòng, xin giấy hoặc lẻn, dựa vào sức thân thể; hiểu luật nơi chốn sớm nhất |
| **Hệ dạy sớm nhất** | trận, săn, chế tác | quan hệ, nghề phụ, chữa thương | chính sách, cổng, giấy, truy nã |

Lý do chọn [Claude]:
- **Dược đồng** dùng lại `nghe_phu.js`, `chua_thuong.js`, `viec_thue.js`, `nghe_than_phan` «Thầy lang» đều đã có; khác thợ rèn rõ nhất (yếu trận, mạnh người).
- **Con nhà tội đày** giữ ý «thôn lưu đày» người dùng đã chốt ở `121` mà không phải chuyển cả bộ máy thôn (§3.6). Dùng giấy thông hành, cổng gắt, truy nã, chính sách đã chạy (`lao_cs.js`, `cong_chan.js`, `chinh_sach.js`).
- **Đệ tử tông môn** để sau: đường trong thế lực còn lỗ «người chơi chưa lên được cấp 3» (`CAN-VIET-DAC-TA.md` S07, Có 2). Gắn một xuất thân vào chỗ đang hổng thì người mới gặp lỗ ngay giờ đầu. Nếu giữ, phải đổi thành «tạp dịch» cho đúng «xuất thân tệ».
- **Thương nhân lữ hành** để sau: cần đoàn hàng và hàng thật (`180`, `152` W3b, Có 2).
- Thẻ không chơi được thì **gỡ khỏi màn đầu**, không để «Sắp có» (§7 câu 1).

Mọi số trong bảng là tạm. Trần tư chất là `30 + 4 × nấc` (`nv.js` dòng 5) → 38 ở nấc 2; thợ rèn đang có rèn đúc 40, vượt trần (đã có từ trước, chưa kiểm có bị kẹp không). Tư chất nghề trong `nv.js` chỉ có `dan`, `ren_duc` (dòng 8), mà nghề y lại đọc `S.tc.y` (luôn 15): dược đồng cần thêm khoá `y` vào danh sách nghề của `nv.js` (sửa nhỏ, nằm trong X3). Tính cách và binh khí dùng khoá có sẵn trong `tinh_cach.json` và `ky_nang_khung`.

### 3.4 Mối nguy mở đầu
**Là gì** [Claude, dựa S23]: lúc tạo ván, gieo mối nguy vào `S.sktg.lich` (chỗ chứa sự kiện của `154` §3.1) hoặc vào trạng thái đầu, tất định theo hạt ván (§3.2). Vì đã có sẵn trong thế giới nên **mô phỏng thấy được** khi nó nằm trong tầm.

**Tầm mô phỏng chỉ 20 ngày và không qua ranh tháng** (§2.6). Với luật mô phỏng hiện nay, ở Ngoại Luyện mô phỏng **không thấy được** mối nguy nào ập lúc sang tháng. Vì vậy:
- Đường báo chính ở giờ đầu là **tin trong làng** (1–2 tháng trước) và **dấu hiệu** (trong tháng ngay trước: người đòi nợ ghé, thầy ho ra máu, văn thư dán ở cổng).
- Mô phỏng ở giờ đầu cho thưởng tu vi và cho thấy NPC quanh mình làm gì trong tháng; muốn nó **thấy trước mối nguy** thì phải đổi luật mô phỏng chung: §7 câu 7 (chỗ còn cãi sau hai vòng phản biện).
- Bảng §3.5 và ca kiểm §6 viết theo phương án đề xuất ở §7 câu 7 (A); nếu chọn khác thì bỏ các dòng ghi «(nếu §7.7 A)».

**Ba mối, ba nhịp:**
| Mối | Gieo từ | Ập tới (tạm) | Báo trước bằng | Dạy |
|---|---|---|---|---|
| 1. Riêng của xuất thân | `xuat_than.json` → `nguy` | lúc sang tháng 6 (dược đồng: 5–6) | tin trong làng 1–2 tháng trước; dấu hiệu trong tháng ngay trước; mô phỏng tháng ngay trước (nếu §7.7 A) | đọc tin, mô phỏng, chuẩn bị |
| 2. Của làng (EA: chỉ «thuế nặng, thiếu ăn») | đồng hồ «Đói, thuế nặng ở nút» (`154` §3.2). Lúc tạo ván đặt thuế cao **và** chọn theo hạt một người đứng đầu có tính cách kéo thuế lên (ví dụ `tham`), vì thuế trôi về mức đích của người đứng đầu tối đa 10 điểm mỗi quý (`chinh_sach.js`, phản biện Q10). Đồng hồ còn tích từ thiếu lương, không chỉ từ thuế | tháng 7–9 | tin lan, dấu trên bản đồ | kinh tế, đi khỏi làng |
| 3. Của người | một NPC có thật thèm muốn người chơi theo bạc đang giữ và món đồ, công pháp lộ ra (`CY.cov` trong `chu_y.js`, ngưỡng thèm muốn ở `an_y.js`; phản biện Q6). Đường `SH.chanDuong` của `sinh_hoat.js` tắt khi có `AY` nên không dùng | khi đủ điều kiện | người lạ dò hỏi, mô phỏng | thu liễm, hộ vệ, thế lực |

Mối 3 không gieo trước, không có hệ số theo tháng: dựa vào bạc đang giữ và đồ lộ ra, vì giờ đầu người chơi kiếm bạc nhiều hơn là đột phá (đột phá nhỏ chỉ +7 điểm chú ý và phai 0,9 mỗi ngày, `chu_y.js` dòng 9, 16; phản biện P11). Rèn một mẻ (≈ 55 bạc) chưa đủ gây thèm muốn; bán nguyên liệu yêu thú hay giữ nhiều bạc trước khi trả nợ thì có thể đủ (chưa kiểm số). Đo xem có tự đến trong 12 tháng không; không đến thì không ép, ghi lại để cân bằng sau.

**Mối riêng của từng xuất thân:**
- **Thợ rèn — nợ lò.** Lúc tạo ván người chơi đã có một khoản vay ở tiền trang của trấn gần nhất, ghi như vay cách đây 8 tháng (`S.vayT = { no, t: −8 }`): luật tiền trang có sẵn siết khi `idx − t > 12` (`tien_trang.js` dòng 19, tháng đếm từ 0 theo `thang.js` dòng 32) → tới hạn **tháng 6**. Quá hạn bị siết bạc, còn thiếu thì mang tiếng gian tham và bị truy nã (dòng 16–22). Lãi 2 %/tháng cộng dồn. **Chỉ trả được ở trấn** (tiền trang chỉ có ở trấn, thành), nên mối này đẩy người chơi đi trấn lần đầu. Không thêm luật, chỉ thêm trạng thái đầu. Cách qua: trả đủ ở trấn (rèn, săn, bán); bị siết rồi chịu tiếng; bỏ trốn khỏi vùng (truy nã thật). Vỡ nợ rồi vay lại được ngay (luật chung): người chơi lách được, nhưng phải mang tiếng và truy nã; chấp nhận. Số nợ tạm: hạn mức `TTR.hanMuc` (3 × mức sống tháng). Dấu hiệu tháng 5: người của tiền trang ghé làng nhắc hạn.
- **Dược đồng — thầy chủ y quán trọng thương.** Lúc tạo ván, thầy (NPC thật) đang trọng thương **mức 2** (`p.nang = 2`; mức 3 thì người chơi cần nghề y bậc 3, mất 6–10 tháng, phản biện Q2), đã hết bạc vì vay tiền trang (để không tự trả tiền chữa, `chua_thuong.js` dòng 19), `p.nangT` đặt để không ai chữa thì chết ở tháng 5–6. Chỉ là trạng thái đầu; luật có sẵn quyết phần còn lại, kể cả việc thầy tự đi tìm thầy khác trong 2 nút. **Ca kiểm bắt buộc:** không có người chơi can thiệp thì thầy chết ở ≥ 80 % hạt; không đạt thì bỏ mối này, dùng mối 2 làm mối 1 cho dược đồng.
  - Cách qua **trong luật có sẵn**: (1) lên nghề y bậc 2 rồi tự chữa (bậc 1 sức 2,5 dễ chữa sai làm nặng thêm, `nghe_phu.js` dòng 62, 71–74); (2) chịu mất, sống bằng hái thuốc và lên trấn sớm. Mã **không có** việc đưa bạc cho NPC hay đưa người đi chữa (phản biện Q2), nên đó là hai cách, chưa đủ ba.
  - Cách thứ ba cần **luật nhỏ mới, chung người và NPC**: «Biếu bạc» (đưa bạc cho người quen; NPC cũng làm được qua `CN` với yếu tố hảo cảm, nghĩa vụ có sẵn). Ghi ở §4; nếu không duyệt thì mối này chỉ có hai cách qua và §7 câu 1 nên cân nhắc lại.
  - Thầy mất thì người khác trông quán (`cap_noi.js` dòng 7): người chơi mất người dạy và chỗ làm quen, không mất quán. Dấu hiệu tháng 4–5: thầy ho ra máu, bỏ buổi khám.
- **Con nhà tội đày — bắt phu.** Tháng 5–6, người đứng đầu làng ra lệnh gom người tội tịch đi phu một mùa. Cần **mẫu sự kiện mới** «gom phu» trong khung `154` (pha: công bố → điểm danh → giải đi). Bị giải đi thì mất 3 tháng ở công trường (vẫn luyện thân thể được, thế giới vẫn chạy). Cách qua: nộp bạc chuộc; có giấy trước; trốn lên núi (đào phạm, truy nã); làm thân người giữ sổ.
  - **NPC cũng mang tội tịch:** lúc tạo ván, gán `toi_dan` theo hạt cho một phần dân làng đầu (tạm 20–30 %, ưu tiên người đã có án hay truy nã), nên lệnh gom phu đụng NPC thật. Sửa cả đường cổng của NPC (`npcCua`, `cong_chan.js` dòng 269–278), không chỉ `CC.lyDo` của người chơi.
  - **Cổng:** hiện nay cửa 60–79 không giấy chỉ phải khai báo, cửa ≥ 80 mới chặn người lạ (`cong_chan.js` dòng 76–78). Luật mới: người `toi_dan` không có giấy **bị chặn từ cửa ≥ 60** (như cửa đóng với người lạ), áp ở cả `CC.lyDo` và `npcCua` (dòng 275–276).
  - **Giấy khó hơn cho người tội tịch** (giữ ý `121`: ra được là khó): người `toi_dan` không mua giấy thường ở `xin_giay`; cần **bảo lãnh** của một người trong thế lực chủ cổng, hoặc trả giá ×3 (tạm). Bảo lãnh cho người chơi: tầng «bạn» trở lên (`tang_qh.js`); cho NPC: quan hệ NPC–NPC `NHO.bd(...).a ≥ 50` như `chua_thuong.js` dòng 41 (phản biện Q5). Bỏ miễn «đã qua một lần» (`cong_chan.js` dòng 77) cho người tội tịch. Cửa vẫn trôi theo chính sách mỗi quý: cái khổ dài ngắn tuỳ người đứng đầu, ghi rõ là chấp nhận. Đây là luật nhỏ mới, áp chung cho người và NPC mang `toi_dan`.
  - Dấu hiệu tháng 5: văn thư điểm danh dán ở cổng làng.

**Để sau (cần nền chưa có):** mẫu «thú xuống làng» (cần `157` Y1–Y4, bước 3.3–3.4) và «sơn trại thu phí đường» (cần cướp trên cạnh W3b).

**Luật chung cho mọi mối:**
- Mỗi mối có **≥ 3 cách qua**, trong đó **≥ 1 cách không cần thắng trận**.
- NPC ở cùng làng bị đụng như người chơi (gom phu, thuế) hoặc là bên trong chuyện (tiền trang, thầy, kẻ thèm muốn). NPC quyết qua `CN`, dùng yếu tố có sẵn; chỉ mẫu «gom phu» khai báo hành động mới.
- Lời đi qua mã khoá `nguy.<mã>.<pha>`.

### 3.5 Sáu mươi phút đầu

Thời gian thật là ước lượng, cột «tháng» mới là thứ đo được bằng bot. Mỗi mốc ghi người chơi làm gì, cái gì mở ra, và Thiên Cơ ở đâu.

| Phút (tạm) | Tháng | Người chơi làm | Mở ra (§3.6) | Thiên Cơ | Đạt khi |
|---|---|---|---|---|---|
| 0–3 | — | Màn đầu: chọn 1 trong 3 xuất thân (mỗi thẻ hai dòng: sống bằng gì, khổ ở đâu), chọn mặt, vào ván | — | — | vào ván dưới 3 phút |
| 3–8 | 1 | Đọc mở đầu 3–4 câu theo xuất thân. Làm việc sinh kế một lần ở nhà (rèn / phụ y quán / khuân vác) | Bản đồ, Hồ sơ, Túi; thanh tinh lực có chữ «tháng này còn X» | bảng mục tiêu hiện bước 0a | thấy tinh lực tụt sau một việc |
| 8–15 | 1 | Cảnh 0a «quyển sổ nóng lên» ở nơi vắng, nhận 120 bạc. Bấm ⏭ sang tháng lần đầu | Sổ thiên cơ, Mô phỏng | 0a xong | đã sang tháng 1 lần |
| 15–25 | 2 | Mua và lĩnh hội võ kĩ đầu (25 bạc ở trưởng thôn), trận đầu (đấu tập / sói xám). Nghe tin đầu tiên của mối 1 | Kĩ năng; ngăn «Chuẩn bị trận» | 0b, 0c | thắng 1 trận, nghe tin mối 1 |
| 25–35 | 2–3 | **Mô phỏng lần đầu** (≈ 32 bạc + 20 % tâm lực, sâu 20 ngày). Nhận thưởng tu vi; thấy NPC quanh mình làm gì. Tin làng nói mối 1 «sắp tới» | ngăn «Nhận thưởng» trong Mô phỏng | 0d | đã mô phỏng 1 lần, đã nhận thưởng |
| 35–45 | 3–6 | Hấp thụ thưởng, lên nấc 3. Dấu hiệu mối 1 hiện ở tháng 5; mô phỏng tháng 5 thấy cú ập lúc sang tháng 6 (nếu §7.7 A); chọn cách qua | Hồ sơ → Cảnh giới; Đạo tu | chương 1 | qua mối 1 còn sống, nấc 3 |
| 45–55 | 6–8 | Thấy so sánh «người cùng làng»: một NPC cùng tuổi đã hơn 2–3 nấc. Tin mối 2 bắt đầu lan | Tin tức (Sổ thiên cơ); dấu trên bản đồ | 1a–1b | đã mở Tin tức ít nhất 1 lần |
| 55–60 | 8–10 | Lựa chọn lớn đầu tiên: ở lại đối mặt mối 2 hay đi khỏi làng (trấn đầu tiên, chương 2 cần nấc 4) | — | 1c | có đích đi tiếp, rõ ràng |

**Thiên Cơ theo xuất thân** [Claude, phản biện P13]: bước 0c «Thắng 2 trận» và mục tiêu rèn luyện «Thắng 3 trận» đọc thêm một trường `xt` của bước: dược đồng và tội đày đạt bằng «Làm 2 việc kiếm bạc» (bộ đếm `viec` có sẵn trong `dan_dat.js`; phản biện Q3: «chữa 2 người» không đạt được ở bậc 1, «việc nặng» chưa có bộ đếm). 0d (bãi săn) và các trận truyện 1c trở đi giữ cho mọi xuất thân vì là cốt truyện. Chỉ là dữ liệu bước trong `dan_dat.js`, không đổi luật.

**Tốc độ lên nấc cần canh:** `106` §7 ước người có hệ thống «gần một nấc mỗi tháng» ở đầu. Theo bảng trên, mục tiêu hết giờ đầu là **nấc 3–4**, chưa phá quan đầu tiên (cuối nấc 4, `CF.quan`). Nếu đo ra nấc 6+ sau 10 tháng thì giờ đầu quá dễ, phải chỉnh `HT.CF.heThuong`; việc chỉnh số để cho đợt cân bằng, không làm ở đây.

**So sánh «người cùng làng»** [Claude]: một dòng trong Hồ sơ → Cảnh giới, «Người cùng làng tuổi gần bạn: X nấc 5, Y nấc 4». Chỉ đọc NPC thật trong làng. Nếu người chơi đã vượt thì dòng đổi thành «bạn đã hơn …». Đây là chữ giao diện, không là cơ chế (đúng `159` câu 4).

### 3.6 Mở dần giao diện
**Luật** [Claude]: mỗi nút góc và ngăn con có một **điều kiện hiện** bằng việc người chơi đã làm, không theo phút hay tháng. Chưa đạt thì nút không hiện. Phím tắt vẫn mở được trên máy tính, nhưng điện thoại không có phím (phản biện P16), nên thêm hai luật: (1) **lời dẫn nhắc tới nút nào thì nút đó hiện ngay** (bảng mục tiêu Thiên Cơ, gợi ý, «Mở bản đồ (M)»…); (2) mọi lối vào phụ (bấm thanh máu mở Hồ sơ, bấm nhật ký mở Sổ thiên cơ, `ui/khung.js` dòng 37, 50) đi theo cùng điều kiện hiện của nút đích hoặc luôn hiện nút đích khi được bấm.

| Hiện | Khi |
|---|---|
| Bản đồ, Hồ sơ (ngăn Chỉ số), Túi | từ đầu |
| Sổ thiên cơ, Mô phỏng | xong cảnh 0a, **hoặc** sang tháng 2 (để người bỏ qua Thiên Cơ không bị kẹt) |
| Kĩ năng | có bí tịch đầu tiên trong túi hoặc đang lĩnh hội |
| Ngăn «Chuẩn bị trận» | trước trận đầu tiên |
| Hồ sơ → Đạo tu | từ đầu (có dòng nợ tiền trang và nút tự luyện nghề phụ, phản biện Q9) |
| Hồ sơ → Cảnh giới | tu vi đạt 50 % nấc 2 lần đầu, hoặc có thưởng mô phỏng |
| Hồ sơ → Tư chất, Thể hiện, Danh tiếng | lần đầu bị một NPC «để ý», lần đầu muốn học bộ không đủ tư chất, lần đầu có danh |
| Sổ thiên cơ → Tin tức | tin đầu tiên của mối 1 |
| Hành động ở nơi | giữ luật `165` câu 3 (≤ 8 theo cờ + nhóm lõi, dấu «mới»); mỗi hành động đã làm thì mất dấu «mới» |

- **Gợi ý lần đầu:** khi một nút vừa hiện, một dòng chữ khung (mã khoá `hd.mo.<nút>`) ở chỗ nút, tắt sau lần bấm đầu. Không có hộp thoại chặn.
- **«Đã chơi rồi»:** công tắc ở màn đầu và ở Menu. Bật thì hiện đủ mọi nút từ đầu, tắt gợi ý; Thiên Cơ vẫn chạy (là truyện, không phải hướng dẫn).
- Lưu trong `S.hd = { mo: {nút: tháng}, du: bool }`, đi theo bản lưu. Mô phỏng không đụng tới (trong bản sao không có giao diện).

### 3.7 Thôn Thanh Hà
Đề xuất [Claude]: **không đưa bộ máy thôn vào game chính cho EA**; giữ `demo/thon.html` làm bản thử. Lấy ba thứ sang:
1. Ý «thôn lưu đày, tội tịch, cổng cần giấy» → xuất thân Con nhà tội đày (§3.3), bằng hệ cổng và giấy đã có.
2. Thế đỡ máu (`chien.js CF.theDo`) → để phiếu D01 (chiến đấu) quyết, không làm ở đây.
3. Chất liệu người và án (`121` §3) → sau EA, nếu muốn một làng viết tay trong Đại Dực thì lấy từ đây, đổi sang luật tháng.

Lý do:
- Thôn chạy theo **ngày và buổi**, luật chung đã chốt là **tháng** [ND]. Chuyển 35 ngày thành tháng thì mất gần hết nhịp đã dựng (điểm danh, đêm công).
- Thôn là chuyện **viết tay khoá cứng** (lịch, 26 người cố định, sự thật A/B/C). Đại Dực đi theo hướng thế giới tự hành, sự kiện sinh từ trạng thái (`154`, `170`). Đặt một khối viết tay 35 ngày ở đầu thì giờ đầu dạy người chơi một kiểu game khác kiểu họ sẽ chơi sau đó.
- Công chuyển: ≈ 2.300 dòng bộ máy riêng + dữ liệu; lớn hơn cả phần còn lại của phiếu này.

Mâu thuẫn với lời 2026-12-05 «Thanh Hà là làng đầu game» (§2.9) đưa lên §7 câu 2, không tự bỏ.

### 3.8 NPC
- Xuất thân: chỉ người chơi chọn, nhưng mọi trường là trường NPC đang có. NPC không cần «xuất thân» riêng (đã có nghề, thân phận, tư chất từ hạt).
- Mối nguy: NPC là người cùng chịu (gom phu, thú, thuế) hoặc bên gây (tiền trang, kẻ để ý), hoặc là người trong chuyện (thầy trọng thương), quyết qua `CN`.
- Mở dần giao diện: không liên quan NPC.

### 3.9 Màn hình
- **Màn đầu:** 3 thẻ xuất thân, mỗi thẻ: chân dung, tên, hai dòng «Sống bằng … / Khổ ở …», một dòng «Bắt đầu ở: làng có …». Công tắc «Đã chơi rồi». Bỏ thẻ «Sắp có».
- **Lúc vào ván:** 3–4 câu mở đầu theo xuất thân (mã khoá `xt.<id>.mo_dau.1..4`), rồi vào cảnh nhà.
- **Bảng mục tiêu:** giữ của Thiên Cơ; thêm một dòng nhỏ dưới bảng khi có tin mối nguy: «Sắp có chuyện: … (tháng X, nghe từ …)». Chỉ hiện điều người chơi đã biết (tin lan hoặc mô phỏng), không lộ điều chưa biết.

### 3.10 Để sau
- Đệ tử (tạp dịch) tông môn, Thương nhân lữ hành (§3.3).
- Độ khó theo xuất thân và tuỳ chọn chết vĩnh viễn (S28).
- Một làng viết tay lấy chất liệu thôn Thanh Hà.
- Chọn làng bắt đầu bằng tay thay vì bốc theo hạt.
- Khoá hay giới hạn nạp lại bản lưu theo độ khó (S28), để mô phỏng giữ giá.
- Mẫu mối 2 «thú xuống làng» và «sơn trại thu phí đường».
- Người chơi chữa NPC ngoài vòng `chua_thuong.js` (bệnh nhân tự tìm tới người chơi).

## 4. Đụng gì với luật đã chốt

| Luật | Phiếu này | Cách giữ |
|---|---|---|
| Thời gian theo tháng, mọi việc tốn tinh lực [ND] | Thôn dùng ngày, buổi | Không đưa thôn vào (§3.7) |
| NPC và người chơi cùng luật, quyết qua `CN` [ND] | Mở dần giao diện chỉ người chơi; mối nguy riêng xuất thân | Giao diện thuần (`159` câu 4). Mối nguy là trạng thái đầu + luật chung (tiền trang, chữa thương, cấp nơi) hoặc sự kiện của cả làng (gom phu). Không có miễn chết riêng (§3.1 ý 5) |
| Tất định theo hạt [ND] | `start.js` bốc làng bằng `Math.random()`; hạt thế giới là hằng số 1 | Mỗi ván một hạt mới, lưu trong bản lưu; bốc làng và mối nguy theo hạt (§3.2) |
| Xuất thân tệ, chỉ khí vận tốt [ND] | Mã khí vận 55 (§2.3) | Đặt 70–90 ở **đợt riêng X8**, có đo. Khí vận dùng ở chí mạng, «việc xấu» và mức phạt quá sâu trong mô phỏng (`mo_phong.js` dòng 99, 103–104), chế tác, điểm trận: từ 80 thì mô phỏng sống lâu hơn và thưởng nhiều hơn rõ (phản biện P5) |
| NPC tu nhanh hơn rõ [ND] | Dòng «người cùng làng» | Chỉ hiện, không đổi tốc độ |
| Tu luyện không gắn chiến đấu, đại đột phá không đòi thắng (`144` §1) [ND] | Mối nguy có trận | Mối nguy không là điều kiện đột phá; luôn có cách qua không cần thắng |
| Không thêm cơ chế ngoài phiếu [ND] | Mẫu «gom phu», thân phận `toi_dan`, luật cổng và giấy cho người tội tịch, khoá tư chất `y`, hành động «Biếu bạc» (tuỳ chọn, §3.4) | Nằm trong phiếu (xuất thân, mối nguy). Luật cổng và giấy cho `toi_dan` là **luật nhỏ mới**, áp chung người và NPC; ghi rõ để duyệt |
| Chữ theo mã khoá (`166` §3.8) [ND] | Lời mở đầu đang viết thẳng | Chuyển sang `xt.*`, `nguy.*`, `hd.*` |
| Thiên Cơ tách khỏi thế giới (`112`) [ND] | Mốc giờ đầu dùng Thiên Cơ | Không gộp mối nguy vào Thiên Cơ; chỉ xếp nhịp cho khớp |
| Người chơi lặp việc 0,6ⁿ, tối đa 4 / tháng / nơi (`106` §4) [ND] | Sinh kế giờ đầu | Giữ; xuất thân nào cũng phải có ≥ 2 việc kiếm bạc khác nhau ở làng đầu |
| `113` §0 (2026-12-05): «Thanh Hà là làng đầu game» [ND] | Đề xuất không đưa thôn vào EA | **Mâu thuẫn, chưa tự bỏ** → §7 câu 2 |
| `121` §0 (2026-12-13): thôn là nơi lưu đày [ND] | Lấy ý sang xuất thân tội đày | Giữ ý, đổi chỗ chứa |
| `106` §8: bỏ trần cảnh giới theo ngộ [ND] | — | Không đụng |
| Mô phỏng thay cho nạp lại bản lưu (`KE-HOACH-PHAT-HANH.md` §5) | Lưu, nạp tự do (một ô tự lưu, hai ô tay) làm «mô phỏng cứu mình» mất giá: lưu trước mối nguy, thử, nạp lại (phản biện P17) | Không giải ở phiếu này; để độ khó S28 quyết (§3.10). Ghi để người chơi thử để ý |

## 5. Chia đợt code

Cỡ tính bằng **phiên PC** (một phiên ≈ một bước cỡ như 2.2). Ước tay, chưa kiểm.

| Đợt | Làm gì | Cần trước | Kiểm được bằng | Cỡ |
|---|---|---|---|---|
| X1 | Hạt ván mới mỗi ván (`taoNpc`, `R.v`, `taoKhuAn` theo hạt; `go()` đặt lại `S.sktg`, `S.gd`, `S.tgx`, `S.ngoTH`); `xuat_than.json`, mọi chỗ §2.2 đọc từ đó (≥ 11 chỗ); bốc làng theo hạt; lời mở đầu sang mã khoá; bot nhận `xt=` và bật «Đã chơi rồi» | — | thợ rèn ra đúng số nhân vật cũ; cùng hạt ra cùng làng và cùng NPC; hai hạt khác ra hai thế giới khác; `kiem_duet.js` đạt | 2–3 |
| X2 | Màn đầu mới (3 thẻ, bỏ «Sắp có», công tắc «Đã chơi rồi»); mở dần giao diện §3.6, kể cả lối vào phụ và luật «lời dẫn nhắc thì hiện»; gợi ý lần đầu | X1 | bấm thật: ván mới thấy 3 nút góc; bảng mục tiêu nhắc bản đồ thì bản đồ hiện; xong 0a thấy thêm 2; «Đã chơi rồi» thấy đủ 6 | 1–2 |
| X3 | Xuất thân Dược đồng: dữ liệu, nhà có tủ thuốc (như lò rèn nhà), khoá tư chất `y` trong `nv.js`, nghề y bậc 1; bước Thiên Cơ «chữa 2 người» | X1 | chơi được 3 tháng không lỗi; kiếm bạc ≥ 70 % thợ rèn cùng hạt | 1 |
| X4 | Xuất thân Con nhà tội đày: thân phận `toi_dan` cho người chơi và 20–30 % dân làng đầu; chặn từ cửa ≥ 60 ở cả `CC.lyDo` và `npcCua`; giấy cần bảo lãnh (người chơi theo tầng, NPC theo `NHO.bd`) hoặc giá ×3; bỏ miễn «đã qua» | X1 | người chơi và NPC tội tịch cùng bị chặn ở cổng cửa ≥ 60; có bảo lãnh thì lấy được giấy; số NPC mang `toi_dan` ở làng đầu > 0 | 2 |
| X5 | Mối 1 của thợ rèn (nợ lò, `t: −8`) và dược đồng (thầy `nang 2`): trạng thái đầu + luật có sẵn; dấu hiệu tháng trước; «Biếu bạc» nếu được duyệt | X1, X3 | ca kiểm §6; thầy chết ở ≥ 80 % hạt khi không can thiệp | 1 |
| X6 | Mẫu «gom phu» (mối 1 tội đày) và mẫu «thuế nặng» (mối 2) trong khung `154` | **3.2 (`154` E1)**, X4 | gieo đúng tháng theo hạt; NPC tội tịch cũng bị gom | 2 |
| X7 | Dòng «người cùng làng»; dòng «sắp có chuyện» dưới bảng mục tiêu; đo mối 3 (giàu nhanh) | X2 | 40 hạt mỗi xuất thân: đếm ván có mối 3 trong 12 tháng, ghi lại (không có ngưỡng ép) | 1 |
| X8 | Khí vận 70–90 và `kvBase` theo xuất thân | X1 | đo trước và sau: số tháng sống trung bình trong một lần mô phỏng, thưởng nhận được, nấc ở tháng 10; xấu hơn mức §6 thì chỉnh hoặc hạ | 1 |

X1–X5, X7, X8 làm được trước 3.2. X6 phải chờ khung sự kiện. Tổng ≈ 11–13 phiên.

## 6. Đo và ca kiểm

**Đo bằng bot** (`?dd=1&bot=…&xt=…`, «Đã chơi rồi» bật, 40 hạt mỗi xuất thân, tới tháng 12). Bot bấm ngẫu nhiên nên chỉ đo được lỗi, tốc độ, chết, bạc; **cách qua mối nguy đo bằng hạt lưu dựng sẵn** (`?hat=`), mỗi mối một hạt ngay trước lúc ập tới (phản biện P12):
| Đo | Đạt (tạm) |
|---|---|
| Không lỗi JS | 0 lỗi |
| Chết trước tháng 6 | ≤ 5 % (bot `khon`); nếu cao hơn thì xem lại cách qua mối 1, không thêm miễn chết |
| Nấc ở tháng 10 | trung vị 3–4; nấc 6+ ở ≥ 20 % ván là quá nhanh |
| Mối 1 ập tới đúng khoảng | 100 % ván, tháng 5–6 (dược đồng: thầy chết hoặc được chữa) |
| Có tin hoặc dấu hiệu mối 1 trước khi ập tới ≥ 1 tháng | 100 % |
| Mô phỏng ở tháng ngay trước thấy cú ập (chỉ khi §7.7 chọn A) | 100 % |
| Dược đồng, không can thiệp: thầy chết | ≥ 80 % hạt |
| Mỗi mối, từ hạt lưu: thử từng cách qua đã kê | mỗi cách ra đúng kết quả đã tả |
| Mối 2 có tin trước khi ập tới ≥ 1 tháng | ≥ 90 % |
| Cùng hạt, nạp lại bản lưu tháng 3 | mối 1, 2 ra y hệt (`DOL.chay`) |
| Bạc kiếm được 6 tháng đầu, ba xuất thân | xuất thân thấp nhất ≥ 60 % xuất thân cao nhất |

**Ca kiểm bấm tay** (ghi vào `test_case/khoi_dau.md`, cụm mới):
1. Ván mới, chưa bật «Đã chơi rồi»: thấy đúng 3 nút góc; phím J vẫn mở Sổ thiên cơ.
2. Làm xong 0a: hiện Sổ thiên cơ và Mô phỏng, mỗi cái một dòng gợi ý, bấm xong thì tắt.
3. Bỏ qua 0a, sang tháng 2: hai nút vẫn hiện.
4. Thợ rèn: Đạo tu cho thấy nợ tiền trang và tháng tới hạn (tháng 6); tháng 5 có người tiền trang ghé; mô phỏng tháng 5 thấy siết nợ (nếu §7.7 A); lên trấn trả đủ thì hết nợ.
5. Tội đày: tới cổng cửa ≥ 60 không có giấy bị chặn (người dân thường ở cùng cổng chỉ phải khai báo); xin giấy thường bị từ chối; có người bảo lãnh tầng «bạn» thì được giấy và qua; một NPC tội tịch cũng bị chặn ở cổng đó.
6. Dược đồng: thầy chủ y quán trọng thương mức 2, hết bạc; chữa ở bậc 1 có lúc làm nặng thêm; lên bậc 2 rồi chữa thì thầy giảm một bậc; không làm gì thì tháng 5–6 thầy chết, người khác trông quán.
7. Nạp lại bản lưu đầu tháng 3 hai lần: mối nguy ra cùng tháng, cùng người.

**Người chơi thử** (người dùng, sau X2): bấm đồng hồ 60 phút, ghi phút lúc qua từng mốc §3.5 và chỗ nào thấy lạc. Đây là phép đo duy nhất cho cột «phút».

## 7. Câu cần người dùng quyết

1. **EA có mấy xuất thân, cái thứ ba là gì?**
   - A. Ba: Thợ rèn, Dược đồng, Con nhà tội đày; gỡ thẻ «Sắp có». **Đề xuất**: ba đường kiếm sống và ba kiểu nguy khác nhau, đều dùng hệ đã chạy; tội đày giữ ý thôn lưu đày.
   - B. Ba: Thợ rèn, Dược đồng, Tạp dịch tông môn. Gần tên cũ hơn, nhưng đi vào đúng lỗ «người chơi chưa lên cấp 3 trong thế lực» (S07).
   - C. Hai: Thợ rèn, Dược đồng. Ít việc nhất, nhưng ván thứ hai đã hết cái mới.
2. **Thôn Thanh Hà có vào game chính không?** (Bạn từng nói 2026-12-05 «Thanh Hà là làng đầu game».)
   - A. Không đưa vào EA; giữ bản thử; lấy ý lưu đày cho xuất thân tội đày, thế đỡ máu để D01 quyết. **Đề xuất**: thôn chạy theo ngày và viết tay khoá cứng, trái luật tháng và hướng tự hành; chuyển tốn hơn cả phiếu này.
   - B. Đưa vào làm mở đầu riêng của xuất thân tội đày: chuyển bộ máy sang tháng, 35 ngày thành khoảng 2–3 tháng. Có chuyện viết tay sâu ở giờ đầu, nhưng ≈ 6–10 phiên và mất nhịp điểm danh, đêm công.
   - C. Bỏ hẳn bản thử thôn, không giữ code.
3. **Mở dần giao diện thế nào?**
   - A. Mở theo việc đã làm, phím tắt vẫn mở được, có «Đã chơi rồi». **Đề xuất**: không ai bị kẹt, người cũ không phải đợi.
   - B. Hiện đủ từ đầu, chỉ thêm gợi ý lần đầu. Ít công nhất, vẫn ngợp.
   - C. Mở theo tháng cố định (tháng 1: 3 nút, tháng 2: 5, tháng 3: đủ). Dễ làm, nhưng người làm nhanh bị bắt chờ.
4. **Chết trong giờ đầu?**
   - A. Cùng luật NPC, chết là hết ván; bù bằng mỗi mối nguy có cách qua không cần thắng và mô phỏng thấy trước. Đo: chết trước tháng 6 ≤ 5 %. **Đề xuất**: giữ đúng luật «cùng luật» đã chốt; nếu đo ra cao thì sửa mối nguy, không sửa luật.
   - B. 6 tháng đầu người chơi không chết: thua nặng nhất là đại thương và mất đồ. Dễ cho người mới, nhưng là luật riêng người chơi.
   - C. Để độ khó (S28) quyết khi tạo ván. Đúng hướng lâu dài, nhưng S28 chưa có đặc tả.
5. **Nợ lò của thợ rèn tới hạn tháng mấy?** (Hạn 12 tháng chung của tiền trang giữ nguyên, chỉ đổi lúc khoản vay bắt đầu.)
   - A. Tháng 6 (`t: −8`). **Đề xuất**: có 5 tháng chuẩn bị, vẫn nằm trong 60 phút nếu một tháng ≈ 4–6 phút; trùng nhịp mối 1 của hai xuất thân kia.
   - B. Tháng 4 (`t: −10`). Gấp hơn, người mới dễ vỡ nợ và bị truy nã trước khi hiểu luật.
6. **Ngộ của người chơi lúc đầu là bao nhiêu?** Một thang 0–100, nhưng hai chỗ ghi đè nhau: `an_y.js` ghi 22–26, `tu_hanh.js` ghi 47 (mặc định 50), ra số nào tuỳ thứ tự chạy (§2.3).
   - A. Một số trong `xuat_than.json`, đặt 22–28, cả hai chỗ đọc từ đây. **Đề xuất**: đúng lời «ngộ tính kém» (NPC thường 35–55); phải đo lại tốc độ tu giờ đầu ở X1.
   - B. Một số, đặt 47: giữ tốc độ tu đang chạy ở ván đầu, coi phần «kém» đã nằm ở việc NPC tu nhanh hơn. Ít đổi số, nhưng ngộ gần trung bình.
   - C. Để phiếu tu hành (D02) quyết số; D06 chỉ gom về một chỗ. Ít việc ở đây, nhưng giờ đầu chưa đo được.
7. **Mô phỏng ở đầu game có nên thấy được chuyện xảy ra lúc sang tháng không?** (Chỗ còn cãi sau hai vòng phản biện.) Hiện tầm ở Ngoại Luyện là 20 ngày, thế giới chỉ bước lúc sang tháng, nên mô phỏng giờ đầu không thấy mối nguy nào (§2.6, §3.4).
   - A. Đổi tầm mô phỏng sang đơn vị tháng: ít nhất qua một ranh tháng ở mọi cảnh giới (Ngoại Luyện ≈ 1 tháng, rồi tăng như cũ). **Đề xuất**: game đã theo tháng, mô phỏng «mỗi tháng một lần» mà không thấy hết tháng là lệch; không thì lời hứa «mô phỏng cứu mình» của S22 không thành ở giờ đầu. Là luật chung, mọi cảnh giới thay đổi theo, phải đo lại thưởng mô phỏng.
   - B. Giữ 20 ngày; cho mối nguy ập **trong tháng** khi người chơi làm một việc (tới tiền trang, ra cổng, vào y quán), mô phỏng chạy việc theo ngày nên thấy được. Không đổi luật mô phỏng, nhưng mối nguy thành sự kiện theo nơi, không còn là luật chung lúc sang tháng.
   - C. Giữ như cũ: giờ đầu báo trước chỉ bằng tin và dấu hiệu, mô phỏng chỉ để lấy thưởng. Ít việc nhất, nhưng mất chỗ game chứng minh hệ thống của nó sớm nhất.

## 8. Phản biện

### Vòng 1

| mã | mức | lỗi | bằng chứng | đề xuất sửa | trả lời |
|---|---|---|---|---|---|
| P1 | chặn | «Hạt ván» hiện là hằng số: mọi ván mới cùng `NPC_SEED = 1`. Bốc làng «theo hạt» thì ván nào cũng ra cùng một làng; ba mối nguy cũng ra y hệt mỗi ván, trái đích của S23. 40 ván bot ở §6 thật ra chỉ là một thế giới. | `demo.js` dòng 103, 121 (`taoNpc(1)` lúc nạp trang); `start.js` `go()` dòng 29–36 không gieo lại; `bot.js` dòng 112 chỉ đặt `R.v`; `KE-HOACH-PHAT-HANH.md` dòng 184 «mỗi ván mới có mối nguy khác nhau» | X1 thêm bước sinh hạt mới cho mỗi ván, lưu vào bản lưu, gọi lại `taoNpc(hạt)` trước `go()`. Ghi rõ hệ quả: NPC khác nhau theo ván, thợ rèn không còn «đúng số cũ» về thế giới. Cộng công vào X1. | **Nhận.** Đã đối chiếu `demo.js` dòng 103, 121. §2.1, §3.2 (hạt ván mới mỗi ván), §4, X1 (cỡ 2–3). |
| P2 | nặng | `noi.can: ['tiem_ren']` làm thợ rèn luôn bắt đầu ở một làng. Sau khi gộp nút chỉ Hạnh Lộ Trang có tiệm rèn. Trong khi đó `bomNha` đã tự dựng «Lò rèn của bạn» ở bất kỳ làng nào, nên `can` thừa, còn `nha` thì trùng. | Đọc `data.js` + `dd/dai_duc.js` bằng node: tiệm rèn chỉ có ở PL-DR-T4-004; y quán có ở 003, 004, 023. `sinh_hoat.js` dòng 45 | Bỏ `can` cho thợ rèn (giữ bốc 4 làng như bây giờ). Dược đồng `can: y_quan` thì còn 3 làng. Ghi danh sách làng hợp lệ của từng xuất thân vào §3.3. | **Nhận.** Thợ rèn `can: []`, dược đồng `can: [y_quan]` 3 làng (§3.2, §3.3). Giữ `nha` vì là chỗ khai lò nhà theo xuất thân. |
| P3 | nặng | Xuất thân nằm rải ở ít nhất 11 chỗ chứ không phải 7. §2.2 bỏ sót `tu_hanh.js` `ngoXuatThan` ('Thợ rèn': 47): chỗ này ghi đè `S.ngo` lần đầu `TUH.ngo()` được gọi, và giá trị đó dùng cho tốc độ tu. Vậy câu «ngộ đã kém đúng ý 22–28» ở §2.3 là sai. Còn sót `huntMul`, `miGoc`, `bam32` theo `S.vai`. | `tu_hanh.js` dòng 42, 172, 280; `chu_y.js` dòng 52; `mi_dao.js` dòng 18, 33; `tu_hanh.js` dòng 79 | Kê đủ vào §2.2 và thêm các trường vào `xuat_than.json`. Hỏi người dùng ngộ nào là thật (thang 22–28 của `npc_hq` hay thang 47/100 của `tu_hanh`), vì hai thang đang đè nhau. | **Nhận.** §2.2 kê ≥ 11 chỗ (hai dòng lấy theo phản biện, ghi rõ); §2.3 sửa câu ngộ; thêm `ngo_th`, `hunt` vào JSON; hai thang ngộ đưa lên §7 câu 6. |
| P4 | nặng | Không có mô phỏng «≥ 4 tháng» ở nấc 2. Độ sâu ở đại cảnh giới 1 là 20 ngày. Quá mốc đó, khí vận trong bản sao tụt tới −37,5, dãy số lệch khỏi thực tại tới 50 %, và thiên đạo phục kích dễ làm chết. Mối 1 (tháng 4–8) nằm ngoài tầm của lần mô phỏng tháng 1–3, nên ca «100 %» ở §6 khó đạt. | `mo_phong.js` dòng 92, 95, 103–105, 108–113; `106` dòng 90 (các lần đo dài 16–45 ngày) | Cho mối 1 có dấu hiệu trong vòng 20 ngày đầu (người đòi nợ ghé, thầy ho ra máu, có văn thư điểm danh). Ca kiểm đổi thành «mô phỏng ở tháng ngay trước khi mối ập tới thì thấy nó». Muốn đổi `TD.sauA` thì đó là luật chung: đưa lên §7. | **Nhận.** Đã đối chiếu `mo_phong.js` dòng 92, 95. §2.6 ghi tầm 20 ngày; §3.4 thêm dấu hiệu 20 ngày, mô phỏng thấy cú ập khi chạy ở tháng đó; §3.5, §6 đổi ca kiểm. Không đổi `TD.sauA`. |
| P5 | nặng | Khí vận 70–90 làm yếu chốt độ sâu của mô phỏng ngay từ X1. Bắt đầu từ 55 thì sau mức phạt tối đa còn ≈ 17; bắt đầu từ 80 vẫn còn ≈ 42, mà việc xấu tính theo (50 − khí vận). Kết quả: mô phỏng dài hơn, thưởng nhiều hơn, chí mạng cao hơn. Tất cả đi vào X1 mà không có bước đo. | `mo_phong.js` dòng 99, 103–104; `chien.js` dòng 249 | Tách khí vận ra một đợt riêng, kèm đo độ dài mô phỏng trung bình và nấc ở tháng 10. X1 giữ 55. | **Nhận.** X1 giữ 55; khí vận thành đợt X8 có đo (§3.2, §4, §5). |
| P6 | nặng | Mối 1 của dược đồng tự tan theo luật có sẵn. Thầy trọng thương ở nút có y quán và đủ bạc sẽ tự trả tiền quán để chữa (giảm 1 bậc mỗi tháng), mà làng của dược đồng thì buộc phải có y quán. Thầy còn tự đi tìm thầy khác trong vòng 2 nút. Người trông quán mất thì dân làng khác thay, quán không đóng. | `chua_thuong.js` dòng 19, 39–53; `cap_noi.js` dòng 7 | Đặt trạng thái đầu chặn các lối tự cứu bằng luật có sẵn (thầy hết bạc vì đã vay, `nang` 3), hoặc chọn mối khác. Thêm ca kiểm: không có người chơi thì thầy chết ở ≥ 80 % hạt. | **Nhận.** §3.4: thầy `nang 3`, hết bạc vì nợ; ca kiểm «không can thiệp thì chết ≥ 80 % hạt», không đạt thì bỏ mối; bỏ câu «quán đóng». |
| P7 | nặng | Đặc tả mô tả mã sai: người chơi đã chữa được cho NPC từ nghề y bậc 1. Ở bậc 1, sức 2,5 < 3 nên «chữa sai», thầy nặng thêm; ở bậc 2 thì giảm được 1 bậc. `nghe_phu` đọc tư chất `S.tc.y`, nhưng `nv.js` không có khoá `y` nên giá trị luôn là 15. | `nghe_phu.js` dòng 6, 21, 71–74; `nv.js` dòng 8, 18 | Sửa §3.4. Lấy «tự chữa» (lên bậc 2 trong 4 tháng) làm cách qua chính, cảnh báo rủi ro chữa sai. Quyết có thêm khoá tư chất `y` cho dược đồng hay không. | **Nhận.** §2.8, §3.4: tự chữa là cách qua chính, có rủi ro chữa sai; thêm khoá tư chất `y` trong `nv.js` ở X3. |
| P8 | nặng | Tội đày thành luật riêng của người chơi. Thân phận `toi_dan` là mới và không NPC nào được sinh ra mang nó, nên «NPC tội tịch cũng bị gom» không có ai. X4 chỉ sửa `CC.lyDo` (chỉ đọc `S`), còn NPC qua cổng đi đường `npcCua`. | `tinh_cach.json` `than_phan` (26 khoá, không có `toi_dan`); `cong_chan.js` dòng 68–81 và 269–278 | Gán `toi_dan` theo hạt cho một phần dân làng (hoặc người có án hay truy nã sẵn), sửa cả `npcCua`. Ca kiểm: số NPC mang `toi_dan` > 0 ở làng đầu. | **Nhận.** §3.4, X4: gán `toi_dan` cho 20–30 % dân làng đầu theo hạt; sửa cả `npcCua`; ca kiểm số NPC tội tịch > 0. |
| P9 | nặng | Giấy thông hành xoá gần hết cái khổ của tội đày, trái `121`. Ai cũng mua được giấy với giá 4 × phí cổng, dùng 12 tháng. «Cửa đóng» chỉ chặn lần đầu (đã qua một lần thì thôi). Cửa còn tự trôi về đích mỗi quý, nên «trấn kề đặt cửa cao lúc tạo ván» sẽ tự hạ dần. | `lao_cs.js` dòng 15, 63; `cong_chan.js` dòng 77 (`!da`); `chinh_sach.js` dòng 6; `121` §1 và §6 («Giấy xá: công lớn… khó nhất») | Người `toi_dan` không mua được giấy thường, mà cần bảo lãnh hoặc văn thư (dùng quan hệ có sẵn) hay giá nhân nhiều lần. Bỏ miễn «đã qua» cho `toi_dan`. Nếu giữ như cũ thì ghi rõ cái khổ chỉ kéo dài vài tháng. | **Nhận.** §3.4, X4: người tội tịch cần bảo lãnh tầng «bạn» hoặc giá ×3, bỏ miễn «đã qua». Cửa trôi theo quý: giữ, ghi là chấp nhận. |
| P10 | nhẹ | Nợ của thợ rèn tới hạn tháng 8, không phải tháng 6: tháng đếm từ 0, siết khi idx − (−6) > 12. Lãi 2 %/tháng cộng dồn, và chỉ trả được ở trấn trở lên. Vỡ nợ xong thì vay lại được ngay. | `thang.js` dòng 32; `tien_trang.js` dòng 7, 9, 14, 19 | Tính lại `t` (−8 cho hạn tháng 6). Ghi rõ phải lên trấn trả nợ. Sửa §7 câu 5 và §6. | **Nhận.** `t: −8` cho hạn tháng 6; ghi phải lên trấn trả; vỡ nợ rồi vay lại là luật chung, chấp nhận vì có truy nã và tiếng (§3.4, §6, §7 câu 5). |
| P11 | nặng | Mối 3 khó tự đến với nhịp lên nấc đặc tả muốn. Mỗi tiểu đột phá chỉ +7 điểm chú ý, phai 0,9 mỗi ngày; nấc 3–4 ở tháng 10 nghĩa là chỉ 1–2 lần đột phá, phai hết trong vài tuần. Cách chữa «tăng `CY.CF.tieu` trong 12 tháng đầu» lại là luật theo thời gian, trái «không thêm luật». | `chu_y.js` dòng 9, 16; §6 (nấc trung vị 3–4) | Cho mối 3 đi qua «giàu nhanh» (`sinh_hoat.js` dòng 22: `chuMua`, `themLai`) hoặc qua tin lan. Bỏ hệ số theo tháng. | **Nhận.** Mối 3 đi qua «giàu nhanh» (`sinh_hoat.js` dòng 22, đã đối chiếu) và tin lan; bỏ hệ số theo tháng; X7 chỉ đo, không ép. |
| P12 | nặng | Bot không đo được những gì §6 cần. Bot bấm ngẫu nhiên các nút đang hiện, không chọn được xuất thân và dừng ở chương 0. Khi mở dần giao diện, bot thấy ít nút hơn nên độ phủ giảm. Các số «chết trước tháng 6», «bạc theo xuất thân» không phản ánh cách qua. | `bot.js` dòng 1–3, 112; `112` dòng 27 | Thêm tham số bot `xt=`, cho bot bật «Đã chơi rồi». Đo cách qua bằng hạt lưu dựng sẵn (`?hat=`) cho từng mối. | **Nhận.** §6: bot `xt=`, bật «Đã chơi rồi», chỉ đo lỗi, tốc độ, chết, bạc; cách qua đo bằng hạt lưu `?hat=` mỗi mối. Đưa vào X1. |
| P13 | nặng | Giờ đầu của cả ba xuất thân đi chung một tuyến Thiên Cơ, mà chương 0–1 đòi ≥ 5 trận. Dược đồng «ít đánh» vẫn bị kéo vào trận, nên khác biệt ở §3.3 nhạt đi ngay trong 60 phút. | `dan_dat.js` dòng 130–137 (0c, 0d, 1c) | Cho bước «thắng» của 0c/0d có cách đạt khác theo xuất thân (chữa, hái, việc nặng), hoặc viết bảng §3.5 riêng cho từng xuất thân. | **Nhận một phần.** §3.5: bước 0c và mục tiêu «thắng 3 trận» có cách đạt theo xuất thân (chữa 2 người / 2 việc nặng). Giữ 0d và trận truyện 1c trở đi chung, vì là cốt truyện. |
| P14 | nặng | Công bị ước thấp. X1 phải gom ≥ 11 chỗ và thêm hạt ván (P1, P3). X4 phải sửa cả hai đường cổng và cách NPC mang tội tịch (P8). X6 phụ thuộc 3.2; «thú xuống làng» cần `157` (3.3–3.4, ⬜); «sơn trại thu phí đường» cần cướp trên cạnh W3b. | `KE-HOACH-CODE-EA.md` dòng 67–69; `154` §3.2 (bảng «Cần nền») | X1 2–3 phiên, X4 2 phiên. Cho EA chỉ giữ một mẫu mối 2 đã có nền (thuế nặng), hai mẫu kia để sau. | **Nhận.** §5: X1 2–3, X4 2, thêm X8; mối 2 cho EA chỉ giữ «thuế nặng», hai mẫu kia sang «Để sau». Tổng ≈ 11–13 phiên. |
| P15 | nhẹ | Dùng khoá không có. Tính cách «nhân hậu», «liều lĩnh» không có trong 33 khoá. Nguyên tố «kim» không có; «chuỷ thủ» phải là `doan`. Tư chất 40 vượt trần nấc 2 (38). Đặt `nghe_phu: {ren: 1}` cho thợ rèn làm đổi số cũ (người chơi hiện ở bậc 0). | `tinh_cach.json` `tags`; `data_he.js` `ky_nang_khung`; `nv.js` dòng 25; `nghe_phu.js` dòng 24 | Dùng khoá có sẵn (`nhan_tu`, `dung_cam`, `doan`…), ghi trần tư chất. Bỏ `nghe_phu` khỏi thợ rèn, hoặc ghi đó là một thay đổi. | **Nhận.** §3.3 dùng `nhan_tu`, `da_nghi`, `dung_cam`, `doan`; bỏ «kim»; ghi trần tư chất 38 và việc thợ rèn đang 40; bỏ `nghe_phu` của thợ rèn. |
| P16 | nhẹ | Mở dần giao diện dựa vào phím tắt, nhưng bản Google Play chạy trên điện thoại, không có phím. Thanh máu cũng mở Hồ sơ, và các lời dẫn («Mở bản đồ (M)», «Hồ sơ → Cảnh giới → Đột phá») trỏ tới nút có thể đang ẩn. | `ui/khung.js` dòng 37, 80; `dan_dat.js` dòng 16, 110 | Bảng mục tiêu nhắc tới nút nào thì hiện nút đó. Kê các lối vào phụ. | **Nhận.** §3.6: lời dẫn nhắc nút nào thì nút đó hiện; lối vào phụ theo cùng điều kiện; không dựa vào phím trên điện thoại. |
| P17 | nhẹ | Lưu và nạp tự do làm «mô phỏng cứu mình» mất giá: người chơi lưu trước mối nguy, thử, rồi nạp lại. | `start.js` dòng 25 (`st_old`, nhiều ô lưu); `KE-HOACH-PHAT-HANH.md` dòng 128 | Nêu trong §4 và §7 (hoặc chuyển cho S28): chế độ thường khoá nạp lại trong giờ đầu, hay chấp nhận. | **Nhận một phần.** Ghi vào §4 và «Để sau» (độ khó S28). Không thêm câu §7, vì khoá nạp lại là việc của S28, không riêng giờ đầu. |

Sáu mặt đã soát: (1) luật đã chốt: P9 (trái `121`), P11 (luật theo tháng), P17; (2) mã đang chạy: P1, P2, P3, P4, P6, P7, P10, P15 (P3, P7 là chỗ đặc tả mô tả mã sai); (3) NPC: P8 (tội đày chỉ người chơi có), P6 (NPC tự gỡ mối); (4) lách: P9 (giấy, «đã qua»), P10 (vỡ nợ rồi vay lại), P17 (nạp lưu), P5 (khí vận kéo dài mô phỏng); (5) công: P14, P12; (6) vui và khác đi: P13, P6, P4 (mô phỏng không cứu được ở lần đầu).

### Vòng 2

| mã | mức | lỗi | bằng chứng | đề xuất sửa | trả lời |
|---|---|---|---|---|---|
| Q1 | chặn | (tiếp P4, P10) Mô phỏng vẫn không thấy được cú ập của mối 1. Thế giới chỉ bước ở ranh tháng: siết nợ chạy lúc vào tháng 6, thầy chết lúc đổi tháng. Trong ván thật `S.ngay` đứng ở ngày đầu tháng, nên cú ập luôn cách lúc bắt đầu mô phỏng ≥ 30 ngày, ngoài tầm 20 ngày. Tới ranh tháng thì khí vận bản sao đã ở đáy, lệch 50 %. Ca 4 «mô phỏng đầu tháng 6 thấy siết nợ» là không thể: đầu tháng 6 nợ đã bị siết. | `tien_trang.js` dòng 19, 31 (siết trong `TH.npcThang`; idx 5 − (−8) = 13 > 12); `thang.js` dòng 73, 81–83, 105 (NPC và tiền trang chạy khi qua ranh tháng); `chua_thuong.js` dòng 52, 56; `mo_phong.js` dòng 66 (`ngu` = `TH.thangQua`, nhảy thẳng tới ranh tháng), 95, 101–105 (rel 30: pen = 37,5, lệch 0,5) | Cho cú ập và dấu hiệu là việc **trong tháng**, ở ngày ≤ 20 (pha theo ngày như `bi_canh.js` `ngayDau/ngayXH`), không đặt ở ranh tháng. Hoặc nhận rằng mô phỏng tháng trước chỉ thấy cú ập khi đã lệch, rồi đổi ca §6 thành «thấy đúng ở ≥ X % hạt» và đo. Sửa ca 4 và chữ «tới hạn tháng 6» thành «hạn cuối tháng 5». |  **Chưa giải được trong phiếu này, đưa lên §7 câu 7 và `CAN-DUYET-LAI.md`.** Nhận phần sự thật: §1, §2.6, §3.4, §3.5, §6 đã sửa, bỏ mọi chỗ nói mô phỏng giờ đầu thấy mối nguy, trừ khi chọn §7.7 A. Ca 4 sửa thành mô phỏng tháng 5. |
| Q2 | nặng | (sửa sinh lỗi mới, tiếp P6, P7) Đặt thầy `nang 3` chặn luôn các cách qua đã kê. Người chơi cần sức ≥ 5: bậc 2 chỉ có 4, nên vẫn chữa sai; phải bậc 3 (36 điểm), tự luyện ≈ 3–4,7 điểm/tháng thì mất 6–10 tháng, quá tháng 5–6. Chữa ở quán vô danh sức 3 cũng chữa sai. Không có hành động đưa bạc cho NPC hay đưa NPC lên trấn. Thực tế còn một cách: chịu mất. | `nghe_phu.js` dòng 10 (`nguong`, `ngThang 2`), 62, 72; `chua_thuong.js` dòng 10 (`cap [0,3,5,7]`), 27, 48; grep `he/`, `dd/`: không có việc tặng bạc hay hộ tống NPC | Đặt thầy `nang 2` (bậc 2 chữa được, quán vẫn sai được nếu cần) và chặn tự cứu bằng cách khác; hoặc thêm hai hành động «đưa bạc», «đưa người đi chữa» và ghi là luật mới chung người và NPC. Sửa câu «lên bậc 2 là cách an toàn». Ca 6 phải kiểm từng cách. |  **Nhận.** §3.4: thầy `nang 2`; cách qua trong luật có sẵn chỉ còn hai (lên bậc 2 rồi chữa, chịu mất); cách thứ ba «Biếu bạc» ghi là luật nhỏ mới, chung người và NPC, kê ở §4, X5. Ca 6 sửa. |
| Q3 | nặng | (tiếp P13) Bước 0c «chữa 2 người» của dược đồng gần như không đạt ở tháng 2. Bệnh nhân hợp lệ chỉ là người trọng thương; trọng thương mới luôn từ bậc 2. Ở nghề y bậc 1 sức 2,5 chỉ chữa được người bậc 1, còn lại đều chữa sai. «Làm 2 việc nặng» của tội đày chưa có đếm nào trong mã. | `nghe_phu.js` dòng 71–72 (`co: p.nang > 0`); `chua_thuong.js` dòng 24, 33 (thương mới `nang` 2–3); `dan_dat.js` dòng 130 (`DEM('0c','thang',…)`) | Cho dược đồng đạt 0c bằng việc làm được từ đầu (làm thuê y quán, hái thuốc, «chữa vết thương nhẹ» có thật trong mã), hoặc dùng bậc nghề y làm mục tiêu. Định nghĩa «việc nặng» bằng khoá việc có sẵn. |  **Nhận.** §3.5: dược đồng và tội đày đạt 0c bằng «Làm 2 việc kiếm bạc» (bộ đếm `viec` có sẵn). |
| Q4 | nặng | (tiếp P1) X1 chỉ gọi lại `taoNpc(hạt)`. Còn nhiều thứ gieo cố định lúc nạp trang hoặc không đặt lại trong `go()`: `R.v = 1`, khu ẩn `taoKhuAn(1)`, và các trạng thái dựng từ NPC (`S.sktg`, `S.gd`, `S.tgx`, `S.ngoTH`). Ván mới sẽ nửa theo hạt mới, nửa theo hạt 1, và ca «cùng hạt ra cùng thế giới» không chắc đạt. Bot đang gieo `R.v` và `Math.random`, không gieo `NPC_SEED`. | `demo.js` dòng 4, 121, 152; `start.js` dòng 31–32; `bi_canh.js` dòng 44; `gia_dinh.js` dòng 30; `bot.js` dòng 110–112 | X1 kê đủ mọi trạng thái suy từ hạt và đặt lại cả (hoặc nạp lại trang với `?hat_van=`). Bot truyền hạt ván từ `SEED`. Thêm ca: hai ván liền nhau trong một lần mở trang, cùng hạt, ra `TG.van()` giống hệt. |  **Nhận.** §3.2, X1: thêm `R.v`, `taoKhuAn(hạt)`, đặt lại `S.sktg`, `S.gd`, `S.tgx`, `S.ngoTH`, `S.khi_van` trong `go()`; bot gieo `NPC_SEED`. |
| Q5 | nặng | (tiếp P8, P9) Luật cổng của tội đày chưa khớp ca kiểm. Ở cửa 60–79, không giấy chỉ phải khai báo (`lan_dau`), không bị chặn; chặn chỉ ở cửa ≥ 80. Luật mới ở §3.4 không đổi điều này, mà X4 và ca 5 ghi «bị chặn ở cửa ≥ 60». «Bảo lãnh tầng bạn» dùng `p.tq`, chỉ có giữa người chơi và NPC: NPC tội tịch không có đường bảo lãnh. «Không được thuê ở nơi có quan» là luật mới chưa kê. | `cong_chan.js` dòng 76–78, 275–276; `tang_qh.js` dòng 2; `viec_thue.js` (không đọc thân phận); §4 dòng «Không thêm cơ chế» | Chọn một: chặn `toi_dan` từ cửa ≥ 60 (ghi là luật mới), hoặc sửa ca về ≥ 80. Bảo lãnh cho NPC dùng `NHO.bd(...).a ≥ 50` như `chua_thuong.js` dòng 41. Kê luật thuê vào §4 và X4, hoặc bỏ. |  **Nhận.** §3.4, X4: ghi rõ luật mới «`toi_dan` không giấy bị chặn từ cửa ≥ 60» ở cả hai đường; bảo lãnh NPC dùng `NHO.bd(...).a ≥ 50`; bỏ luật cấm thuê (không thêm). Ca 5 sửa. |
| Q6 | nhẹ | (tiếp P11) Mối 3 trỏ sai đường. `SH.chanDuong` (kẻ vô danh) tắt khi có `AY`, mà `AY` luôn nạp. Đường NPC thật là `CY.cov` theo bạc đang giữ. Rèn một mẻ 55 bạc chưa tới ngưỡng `themLai` 60, nên rèn không tăng thèm muốn. X7 đếm «trước tháng 14», còn bot chạy tới tháng 12 và §3.4 nói 12 tháng. | `sinh_hoat.js` dòng 58, 69, 104; `index.html` dòng 121; `chu_y.js` dòng 46, 118–125; `demo.js` dòng 238; `data.js` `gia_base[1] = 1000` | Trỏ mối 3 vào `CY.cov` và `an_y.js` (ngưỡng thèm muốn ≥ 25, `ke.loc`). Thống nhất mốc 12 tháng. |  **Nhận.** §3.4: mối 3 trỏ `CY.cov` và ngưỡng ở `an_y.js`, bỏ `SH.chanDuong`; ghi rèn một mẻ chưa đủ; X7 thống nhất 12 tháng. |
| Q7 | nhẹ | (tiếp P5) X8 đặt khí vận 70–90 nhưng khí vận chỉ hồi về `kvBase` 55. Lỡ tụt một lần thì không bao giờ về lại 70–90. `go()` cũng không đặt `S.khi_van`. | `sinh_hoat.js` dòng 19, 67; `start.js` dòng 31; `demo.js` dòng 14 | X8 đọc `kvBase` từ `xuat_than.json` và đặt `S.khi_van` trong `go()`. |  **Nhận.** §3.2, X8: đổi cả `kvBase` theo xuất thân; `go()` đặt `S.khi_van`. |
| Q8 | nhẹ | (tiếp P3) §2.3 và §7 câu 6 nói «hai thang». Thật ra chỉ một thang 0–100 (cùng dải 35/55/75), nhưng có hai chỗ ghi `S.ngo`: `an_y.js` ghi 22–26 khi `S.ngo` rỗng, `tu_hanh.js` ghi 47 khi chưa có `S.ngoTH`. `go()` xoá `ngo` mà không xoá `ngoTH`, nên ván thứ hai trong cùng lần mở trang ra 22–26, ván đầu ra 47. | `an_y.js` dòng 32; `tu_hanh.js` dòng 42, 172; `dot_pha.js` dòng 376; `npc_hq.js` dòng 17–19; `start.js` dòng 32 | Viết lại câu 6: một thang, hai chỗ ghi; chọn một chỗ. X1 đặt lại `S.ngoTH`. |  **Nhận.** §2.3 và §7 câu 6 viết lại: một thang, hai chỗ ghi; X1 đặt lại `S.ngoTH`. |
| Q9 | nhẹ | Mở dần ẩn ngăn Đạo tu tới khi tu vi 50 % nấc 2. Nhưng dòng nợ tiền trang (hạn còn mấy tháng) và nút tự luyện nghề phụ đều nằm trong Đạo tu. Thợ rèn không thấy nợ, dược đồng không luyện được nghề y ở giờ đầu. | `tien_trang.js` dòng 32–34; `nghe_phu.js` dòng 84–88; `ui/ngan_keo.js` dòng 18; §3.6 bảng | Thêm điều kiện hiện Đạo tu: «xuất thân có nợ hoặc nghề phụ lúc đầu», hoặc đưa dòng nợ sang Hồ sơ → Chỉ số. |  **Nhận.** §3.6: Đạo tu hiện từ đầu; chỉ ngăn Cảnh giới mở sau. |
| Q10 | nhẹ | Mối 2 đặt thuế làng cao lúc tạo ván, nhưng người đứng đầu kéo thuế về đích mỗi quý (tối đa 10 điểm). Tới tháng 7–9 đã qua hai quý. Đặc tả chỉ ghi chuyện trôi cho cửa, chưa ghi cho thuế. | `chinh_sach.js` dòng 6 | Đặt cả đích thuế (nếp hoặc người đứng đầu) cho làng đầu, hoặc ghi mức thuế còn lại ở tháng 7 và đo. |  **Nhận.** §3.4: đặt cả thuế và người đứng đầu kéo thuế lên theo hạt; ghi đồng hồ còn tích từ thiếu lương. |

Ghi chú (đã sửa sau vòng 2): bảng Vòng 1 có 7 ô mỗi dòng (thừa `||` trước «trả lời»), trong khi tiêu đề có 6 cột. Khi hiện bảng, ô thừa bị bỏ, nên cột «trả lời» trông như trống. Nên bỏ một dấu `|`.

Sáu mặt đã soát (vòng 2): (1) luật đã chốt: Q2 (cách qua cần luật mới), Q5 (luật thuê chưa kê), Q10; (2) mã đang chạy: Q1, Q2, Q3, Q4, Q6, Q7, Q8; (3) NPC: Q5 (bảo lãnh không có cho NPC), Q4 (thế giới nửa hạt cũ); (4) lách: không thấy lối lách mới, P17 vẫn để S28; (5) công: Q4 (X1 thêm phần đặt lại trạng thái), Q2 (có thể thêm hai hành động); (6) vui và khác đi: Q1 (mô phỏng chưa cứu được ở mối 1), Q2 và Q3 (dược đồng gần như không có lựa chọn ở giờ đầu), Q9.

**Kết phản biện:** hai vòng. Vòng 1: 17 dòng, nhận 15, nhận một phần 2 (P13, P17). Vòng 2: 10 dòng, nhận 9; Q1 (mô phỏng không qua ranh tháng) không giải được mà không đổi luật mô phỏng chung, đã đưa lên §7 câu 7 và `CAN-DUYET-LAI.md`.
