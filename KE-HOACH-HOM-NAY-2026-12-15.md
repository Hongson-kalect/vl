# Bàn giao phiên 2026-12-15 — NPC sống (rà soát + sửa nền + hợp nhất)

Bàn giao cho phiên sau. Gốc kế hoạch: `the_gioi/126-npc-song-ke-hoach-opus.md` (§8b là bảng tiến độ F/U/A/N), rà soát: `the_gioi/128-ra-soat-npc-song.md` (lỗi L1–L25, phụ lục A–C). Nguyên tắc người dùng: bớt hơn thêm; mọi hành động NPC phải phân tích nhân quả trước khi code (memory `feedback-nghien-cuu-hanh-dong-nhan-qua`); hành động theo **nhu cầu → khả thi → chọn**; thời gian theo tháng; NPC mới 18 tuổi, không có trẻ em.

## Đã xong hôm nay (đều commit, chưa push)
- Rà soát: `128` (25 lỗi) + 14 phân tích sâu bằng subagent; chốt 4 quyết định đầu file 128 (giữ bắt cóc, tin NPC–NPC theo tháng, N10a/b làm sớm, giết báo thù chịu luật).
- **F1–F7** (nền): lưu/nạp + tick tháng vào `S.tk`; tách `p.bcoc`; sửa bạc (hoàn cọc, chuộc); sổ sự (`SU.nguon` chặt, TLQ nghe loại mới); pháp luật tối thiểu + cờ `?nho/?dich/?cth=0`; thù oan theo quan hệ, người đứng đầu theo dữ liệu cap 1 (`XH.dau`); trọng thương giữ `bt`.
- **Đo 1b** + **x28** (`DO.nhieuHat([1..5],24)`, `DO.kiemTra(12)` trong `demo/he/do_npc.js`): tất định, lưu/nạp, tick, S≈100 KB đều đạt. Mốc 5 hạt ghi dưới bảng §8b.
- **N10a/b**: `NHO.on` (ơn `o.n`), `S.thay` sổ thầy trò, `NHO.than`.
- **U1** cổng ám sát duy nhất `NHO.amSat` + `T.nham`; **U1b** ám sát tự tay khả thi; **U2** `p.mt` (mới BTH); **U3/U3b/U3c/U3d** báo thù theo nhu cầu→khả thi→chọn, tính thương hai bên, cần biết chỗ kẻ thù (`NHO.nguonTin`, tạm), chớp thời cơ khi kẻ thù bị thương.

## Việc kế (thứ tự đã thoả thuận)
1. ~~U4 bắt cóc~~ ✅ 2026-12-16 (bắt trượt, `bcoc.noi`, giải cứu 1 lần/vụ, 126 C11b).
2. ~~U5 HQ rút gọn~~ ✅ 2026-12-16 (còn: `tra` vẫn dẫn đầu, chỉnh số để sau).
3. ~~U6 DCH~~ ✅ 2026-12-16 (còn: định cư 3 yếu tố), ~~U7 TLQ~~ ✅ 2026-12-16.
4. **A1–A6** (thêm tối thiểu): ~~`ly` chuẩn~~ ✅ 2026-12-16 (án / `nghiNgo` đọc `ly` → A4), ~~`p.tieng`~~ ✅ A2, ~~tin lan NPC–NPC theo tháng~~ ✅ 2026-12-16 (A3), ~~pháp luật thống nhất~~ ✅ A4 (còn: truy nã theo tin → N12; ám sát đi tới nút thật → N8), ~~đạo tâm~~ ✅ A5, ~~nạn nhân sống sót có thù~~ ✅ A4, ~~nhu cầu `ngheo`~~ ✅ A6. **A1–A6 xong.** Mỗi mục qua "cổng phân tích trước" B3.
5. **Thứ tự mới (2026-12-16, chốt Q5):** ~~N8~~ ✅ 2026-12-16 (N8.1–N8.3; N8.4 người chơi trong đoàn → sau N9) → N9a–d → N10c–e → N4 (chậu tiêu hoãn sau mua sắm + gia đình) → N11 → N12 → ~~N13c~~ ✅ đo 2026-12-16 (128 phụ lục G) → N14 → N15 → N16. Ghi cũ: N4.0 ✅ đo (sinh bù là chủ ý; bạc 0,7→3,0 M/60 tháng, K7 trượt) — (N4.0–N4.5 chậu tiêu NPC; nhớ xác nhận **sinh bù** — `song` luôn 156 dù chết 20–29 — và **bạc tổng +913k/24 tháng**) → N8 → N9 → N11 → N12 → N13c → N14 tối thiểu → N15 → N16. Còn lại của N10: c–e (chọn trò, trả ơn, di vật, gia phả) sau N4/N9.

Còn lại khoảng **U4–U7 (4) + A1–A6 (6) + N4 (6 bước con), N8, N9, N11, N12, N13c, N14, N15/16 (~9 nhóm)**; lớn nhất là N4, N8, N9, N11. Việc nhỏ nhất làm trước: U4, U5.

## Lưu ý kỹ thuật
- Kiểm: trang `?dd=1`, nạp `he/do_npc.js` (`(0,eval)(await (await fetch('he/do_npc.js',{cache:'reload'})).text())`), rồi `DO.nhieuHat([1,2,3,4,5],24)`, `DO.kiemTra(12)`. Xoá cache từng file `fetch(f,{cache:'reload'})` + `/index.html` + `localStorage.clear()`; `S` là `const` (dùng thẳng `S.`).
- Lỗi hay gặp khi sửa bằng script: chú thích `//` cuối dòng nuốt dấu `}` của hàm một dòng → dùng `/* */`.
- Số liệu thay đổi sau F4/U1/U3: chuỗi≥3 từ 1003→~404; chết TB 23→~16 (đã bỏ đường ám toán `XH.muu` cũ); không so với mốc trước F4/U1.
- Ghi chú hổng còn mở: `NHO.nguonTin` là tạm; ám sát tự tay đi tới nút thật của đích (omniscient) sau khi đã biết chỗ; `p.mt` mới có BTH; hợp đồng "đánh" chưa có án/nhân chứng; L5 chưa thấy (chuyến huỷ 0) cần theo dõi ở x28.
- Preview 8810 (serverId 819b5317…) do tôi bật, vẫn chạy; `git status` còn nhiều file ảnh/`thu_tran_3d` không thuộc việc này, đừng gom vào commit.

## SỔ VIỆC CÒN LẠI (soát 2026-12-16) — nguồn duy nhất, đọc trước bảng "Việc hoãn" cũ bên dưới

**Luật (người dùng 2026-12-16):** không ghi "để sau" trống. Cuối mỗi bước, mỗi phần còn thiếu phải là một trong ba: (A) làm ngay · (B) gắn vào bước cụ thể + nói rõ điều gì chặn · (C) chờ người dùng quyết.

**Thứ tự mới:** ~~V1~~ ✅ → ~~V2 (N8.4)~~ ✅ → ~~N10~~ ✅ → ~~V3 tổ đội săn + tách loại tiếng xấu~~ ✅ → ~~Nghề phụ 127~~ ✅ → ~~N4~~ ✅ → ~~N4b hộ vệ + góp vốn~~ ✅ → ~~tiền trang + việc / tài nguyên có hạn~~ ✅ → khai hoang (thế giới, để sau theo người dùng) → ~~N11~~ ✅ 2026-12-16 → ~~N12~~ ✅ 2026-12-16 → ~~N12e trả đũa người chơi, N12f treo thưởng, N12g chiếm điểm tài nguyên~~ ✅ 2026-12-16 (`he/the_luc_them.js`, 128 phụ lục F) (người dùng chốt làm cả ba sau N12) → N13c → N14 → N15 → N16 → đợt chỉnh số cuối.

### A. V1 — ✅ 2026-12-16 (10/10 + tin người chơi)
Hái/săn đi thật (chuyến `hai`) và ăn 60 % tu tháng kế; vật hái / cướp giữ tới tháng sau; thầy lang hái dược liệu, nhờ luyện dùng được dược liệu của thầy (phí ×1,5); kháng đan hiện khi trò chuyện NPC; NPC dùng đan buff khi có đích / đoàn / mưu; người chơi giao vật cho tin NPC trên bảng; ám sát tự tay đi tới đích (chuyến `am_sat`); quan chỉ bắt truy nã khi đã nghe tin (`TNP` loại `truy`, 12 tháng); `TL.ngay` chạy lại mỗi tháng (phiếm / người quen / Thiên Nhĩ Các).
**Khác với ghi trước:** `den_bi_canh` không thừa hẳn — còn là đường NPC tranh suất với người chơi, nên chỉ giữ khi người chơi đang giữ suất và đã hết chỗ (không gỡ).
**Còn lại phát sinh:** V2 (N8.4) · tần suất nghe phiếm giờ 1 lần / tháng thay vì mỗi ngày (chỉnh số cuối).

### B. Gắn vào bước, có điều kiện chặn
| Bước | Việc | Chặn bởi |
|---|---|---|
| Chuyển mục tiêu các module N9 sang `p.mt` | N10 chưa làm (không đổi hành vi) | làm trong N4 (đụng tới nhu cầu mua sắm) |
| N4 | ăn uống + tích cốc đan; cân đan sink (~1,3M bạc / hạt-24th) với thu nhập + phí tu luyện; định cư theo chợ / nơi học thật | gia đình (N10e) |
| N12 | thế lực trả đũa; chủ sở hữu điểm tài nguyên (chiếm / giữ mỏ) | N4, N11 |
| N14 | bảng nhờ / người quen tới nhờ người chơi | N12 |
| Chỉnh số cuối | `tra` / `danh` nhiều; lan tin; kẹt bình cảnh nấc 4; bảng huyện nha lệch giá; đấu giá / cướp / luyện thưa; mức đi lại | người dùng chốt chỉnh số sau cùng |

### C. Chờ người dùng quyết
| Việc | Đề nghị |
|---|---|

| Thân phận thế lực cho nghề (127 §5: hội nghề, đặc quyền, nghĩa vụ) | ngoài 4 câu đã chốt; cần thiết kế riêng | bàn cùng N12 (thế lực) |

| Khai hoang thành nút mới (trại → xóm → thôn) | cần việc làm có hạn (đã có) và đo nơi thừa người; bản đồ hiện cố định: thêm nút, đường, lưu/nạp | làm được, bàn thiết kế trước (ai đi, mất gì, thế lực chiếm) |
| Yêu thú dải 4–5 và dải 2 hiếm, dược liệu dải 5 chưa có điểm | dữ liệu phân bổ x08 → x14 | chỉnh ở đợt số hoặc cùng khai hoang (vùng hoang sinh thêm) |
| Suất làm thêm do người giàu thuê (người ở, xưởng, gia đinh) — người dùng chốt thêm sau (2026-12-16); nay suất chỉ theo nút | cần NPC có cơ sở / gia đinh | cùng bước gia đinh |
| Mật độ dân: gộp bớt địa điểm và / hoặc tăng NPC (bản đủ 210 nút / 748 NPC, người dùng thấy thưa) | chờ người dùng chốt số | đang bàn |
| Mô phỏng tháng khi đông: chia nhiều khung hình, NPC ở xa chạy thưa, tối ưu NHQ.ap / NKH.nhuCau | chỉ cần khi tăng NPC | sau khi chốt mật độ |
| Gia đinh / gia nhân (hộ viện, trồng trọt, dược viên, cung phụng, người hầu, …) — nhiều loại việc, hiện chưa có tác dụng nào | cần nhà riêng / cơ sở / điền, vườn để họ làm việc; người dùng chốt để sau (2026-12-16) | khi có nhà riêng / cơ sở (cùng N12 sở hữu điểm tài nguyên hoặc bước nhà cửa riêng); bàn thiết kế từng loại trước |
| Gia đình (nuôi người thân) | người dùng chốt làm sau | cần bàn thiết kế |
| Thưởng truy nã / bảo lãnh trả từ thuế nút `S.quy` | N4 mới chỉ gom | N12 |

## Việc hoãn — đã xếp vào đâu (cập nhật 2026-12-16)
| Việc hoãn | Từ | Xếp vào | Điều kiện |
|---|---|---|---|
| Chỉnh số: `tra` luôn khả thi 100% và dẫn đầu, bạo lực `danh` nhiều | U5 | Đợt chỉnh chỉ số cuối (sau N16), cùng đo K2 | Người dùng đã chốt tinh chỉnh số để sau |
| Định cư theo 3 yếu tố thật (bỏ `RE.cp/luyen` xấp xỉ) | U6 | Làm cùng N4 (chậu tiêu NPC) vì cần dữ liệu chợ / nơi học thật | Có số đo N4.5 |
| Mức đi lại sau khi bỏ `du` (135→47 người đi) có thấp quá không | U6 | Xem ở lần đo N13c; nếu thấp thì nâng `CF.xs`, không thêm lại `du` | Người dùng xem ý |
| ~~`NHO.nguonTin` tạm~~ ✅ A3; còn: ám sát tự tay đi tới nút thật của đích; truy nã theo tin; thế lực nghe tin | A3 | Truy nã → N12; ám sát → N8; thế lực → N12 | — |
| Lan tin đại trà (~65 người biết/tin) — hạ xác suất? | A3 | Đợt chỉnh số cuối | — |
| Chủ sở hữu điểm tài nguyên (chiếm / giữ mỏ) cho tranh chấp thật | U7 | N4 (chậu tiêu) rồi N12 (thế lực trả đũa) | `TN.diem` thêm `chu_so_huu` ở x14 |
| `p.mt` mới có BTH; BCO/NHO/CTH/DCH chuyển dần | U2 | Chuyển khi đụng tới từng module (A4, N8–N10) | — |
| ~~Hợp đồng "đánh" chưa có án~~ ✅ A4; truy nã lan theo tin | A4 | N12 | nha môn / thế lực thật |
| Ám sát tự tay đi tới nút thật của đích | A4 | N8 (hành động thống nhất `p.mt`) | — |
| `TL.ngay` phần người chơi (nghe phiếm, người quen ghé báo, Thiên Nhĩ Các) không chạy ở bước tháng từ 2026-12-03 (L26) | N8 | N14 (móc người chơi) — cần người dùng quyết khôi phục hay thiết kế lại theo tháng | — |
| Hành động `den_bi_canh` của NKH thừa | N8 | Đợt tinh gọn cuối | — |
| ✅ 2026-12-16 (N9a) NPC định giá vật theo **nhu cầu + độ quý** rồi chọn chia công bằng / chia thiếu / ăn chặn / cướp có cân nhắc lợi hại (hiện `chiaVat` giá cố định 40 × lương, quyết theo tính tham; `TDO` chỉ cần tham / hiếu thắng + mục tiêu không quá mạnh, `quy` chỉ đổi độ lan tin) | N8 (người dùng hỏi 2026-12-16) | **N9a** (giá + kho + nhu cầu vật): viết hàm giá trị `NHO/ KTE`, rồi nối `DOAN.chiaVat` và `TDO` qua cổng lợi / hại kiểu `HQ.can` | chờ người dùng duyệt thiết kế |
| Rèn + nâng cấp binh khí làm chỗ tiêu bạc (người dùng 2026-12-16) | N9b | **N9e**: cần trạng thái binh khí cho NPC (`p.vk`) + cổng B3 | chưa thiết kế |
| Đan tăng tốc cho người chơi + hạ lượng đan NPC (872k bạc chìm / 36 tháng) | N9b | N9c (giá kho) + N4 | — |
| Chỉnh số bình cảnh (47 NPC kẹt nấc 4 vs 19) | N9b | Đợt chỉnh số cuối | — |

- N9c ✅ (bang_huyen.js). Còn: đấu giá + thuê/nhờ luyện đan + người chơi nhận tin NPC → N9d cùng tự hái; chỉnh số (19 giao/1118 đăng) ở đợt cuối.

- N9 (a–e) ✅ tới 2026-12-16. Bước kế: N10 (chỉ số NPC theo hành động) → N4. Việc hoãn mới: đan sink nặng (~1,3M/hạt-24th), hái chưa tốn giờ, cướp/đấu giá thưa.

## Nhánh gia đình — quan hệ (2026-12-17) · chi tiết: the_gioi/132
| Việc | Trạng thái |
|---|---|
| Gia phả, hộ; nuôi, thừa kế, báo thù; nền nhà, mua nhà, kho (H1) | ✅ |
| Quan hệ đợt 1: người yêu → vợ chồng → con; thăm, chăm, đi tìm, hộ pháp; goá tái hợp | ✅ |
| Đợt 2: NPC nói chí hướng và chuyện nhà khi trò chuyện đủ thân | **bước kế** |
| Sau đó: người giỏi thu hút kết giao / bái sư (cần chốt); thù kẻ trộm, thời hạn tiền án | chờ |
| H2 thuế đất, mang ít bạc, vườn/xưởng, gia đinh; H3 nhà trọ; H4 hỏng/bồi thường; H5 cảnh trong nhà | lùi — làm sau đợt quan hệ (người dùng 2026-12-17) |
- 2026-12-17: ✅ đợt 2 (NPC nói chí hướng, chuyện nhà). **Bước kế:** chờ người dùng chốt "con nhỏ được bao bọc" (132, mục cuối).
- 2026-12-17: ✅ con nhỏ dạng bản ghi (132, `demo/he/tre_nho.js`). **Bước kế:** đợt 3 quan hệ (người giỏi thu hút kết giao / bái sư — cần chốt; thù kẻ trộm, thời hạn tiền án) rồi mới H2.
- 2026-12-17: ✅ đợt 3 phần đã rõ (thù kẻ trộm nhớ lâu, tiền án có hạn — 128 AQ). **Bước kế:** chờ chốt "người giỏi thu hút kết giao / bái sư", sau đó H2. Tăng sinh đẻ: để đợt cân bằng số (người dùng 2026-12-17).
- 2026-12-17: ✅ người giỏi thu hút kết giao / bái sư (128 AR, `demo/he/suc_hut.js`). Đợt 3 xong. **Bước kế:** H2 (thuế đất, ít mang bạc, vườn/xưởng, gia đinh).
- 2026-12-17: ✅ H2 nhà cửa (132, `demo/he/nha_h2.js`). **Bước kế:** H3 (nhà trọ kinh doanh, không nhà bất lợi, thuế kinh doanh).
- 2026-12-17: ✅ H3 (bỏ thuế đất, nhà trọ, thuế kinh doanh, bán nhà 75 %). Tổng kết toàn bộ: `the_gioi/133`. **Bước kế:** H4 (nhà hỏng, bồi thường).
- 2026-12-17: ✅ vườn dược, tuyển gia đinh nút kề, người hầu (`demo/he/vuon.js`, 132). Còn: rèn ở xưởng nhà; nhà trọ đóng nhiều (đợt chỉnh số). **Bước kế:** H4 (nhà hỏng, bồi thường).

## Bàn giao 2026-12-17 (đọc trước khi làm tiếp)
- Đã xong hôm nay: đan 134 đợt 1–2; hãm vườn; lương thực, trại, giá khan hiếm, buôn; NPC cân lời lỗ; cạnh tranh công trình; hồ sơ nhà. Tổng hợp: `the_gioi/135` (nhà, kinh tế, quan hệ), số đo: `the_gioi/134` §9–18.
- **Bước kế:** quan hệ NPC (135 §4) — chờ người dùng chọn: «gia đình xấu đi» (đề xuất trước) hay «dạm hỏi, cưới».
- Chờ chốt khác: công thức đan theo phẩm (135 §2). Hoãn có điều kiện: quán ăn; thừa / thiếu giữa 7 nước; H4, H5.
- Chưa đo lại: xưởng sau khi sửa ước lãi; số lỗ khi công trình quá đông mới tính công thức. Số đều tạm.
