# Test case: Tương tác NPC

Tổng hợp mọi mục đã làm của phần NPC (N0–N14, quan hệ, gia đình, nhà, cân nhắc, cổng chặn). Viết 2026-12-20.
Số "tạm" nằm trong `CF` của từng module, lấy code làm chuẩn. Đặc tả gốc ghi ở đầu mỗi nhóm (đều trong `the_gioi/`). Phần tu hành: `test_case/tu_hanh.md`.

## Cách chạy

| Kiểu | Lệnh |
|---|---|
| Tự động không giao diện | `node tools/kiem_demo.mjs "<query>" "<biểu thức JS>" [giây]` |
| Kiểm tất định + nạp lưu nhiều làng | trong tab demo: `(0,eval)(await (await fetch('he/do_nhieu_lang.js',{cache:'reload'})).text()); DOL.chay([12,31,40,5],{thang:12})` rồi đọc `window._dol` |
| Đo một biểu thức sau n tháng | `await DOL.do(12, 36, "JSON.stringify(S.xh.dem)")` |
| Chơi tay | preview `demo` (8810), vào ván `#st_go` |
| Tắt một hệ để so | thêm cờ vào địa chỉ, ví dụ `?ccn=0` (cột **Tắt**) |
| Chạy tháng trong console | `for (let m=0;m<36;m++) TH.thangQua(true)` |

Sửa JS xong phải `fetch(f,{cache:'reload'})` + `location.reload()`. Đo phải **cố định làng** (`DOL` làm sẵn).

**Đọc bộ đếm:** `S.gd.dem` (gia đình, nhà, hẹn, người yêu), `S.xh.dem` (gây chuyện, nhờ, chữa, báo thù, bắt cóc), `S.hq.dem` (cân hậu quả, thang thù), `S.ccn` (cổng), `<MODULE>.dem` (ví dụ `CHH.dem`).

**Cột "Kiểm":**
- ✅ cơ chế có chạy (bộ đếm > 0) trong lượt đo 2026-12-20: làng chỉ số 12 (`PL-DR-T4-013`), 36 tháng, 0 lỗi JS. Chỉ chứng tỏ **có xảy ra**, không chứng tỏ đúng luật.
- 📄 tài liệu ghi đã kiểm lúc làm, hôm nay chưa chạy lại.
- ⬜ chưa kiểm, hoặc lượt đo không thấy xảy ra.

Phần người chơi **chưa được bấm thử lại bằng tay** trong lần tổng hợp này.

## A. Nền quan hệ, đi lại, thù (126 §8, 128)

| # | Kiểm gì | Mong đợi | Nhìn ở đâu | Tắt | Kiểm |
|---|---|---|---|---|---|
| A1 | Sổ sự | Chuyện đáng nhớ vào `S.su` kèm nguyên do; tỉ thí chỉ đếm | `S.su`, `TLQ.dem.su` | | ✅ |
| A2 | Đi có đích, định cư | NPC đi học / chữa / du / về; chỉ đổi nơi ở khi có lợi | `DCH.dem` | `?dich=0` | ✅ |
| A3 | Quan hệ thế lực | Thù, bạn xuyên thế lực có hướng theo phe | `TLQ.dem` | `?tlqh=0` | ✅ |
| A4 | Cân hậu quả trước khi gây chuyện | Một phần vụ bị bỏ hoặc hạ xuống chế giễu | `S.hq.dem` `can_bo`, `can_doi`, `ly_*` | `?hq=0` | ✅ |
| A5 | Thang xử lý thù | Có nín, giảng hoà, kiện, đánh, lánh | `r_hoa`, `hoa_ok`, `r_nha`, `r_lanh` | `?hq=0` | ✅ |
| A6 | Gây chuyện (trộm, hãm, mưu, thách, chế, bắt) | Do cân nhắc theo tính cách, không theo ngưỡng cứng | `S.xh.dem` `trom`, `ham`, `muu`, `thach`, `che`, `bat` | | ✅ |
| A7 | Hậu quả trộm | Báo quan, giam, thù nhớ lâu, tiền án có hạn | `trom_bao_quan`, `trom_ho_hoan`, `trom_danh` | | ✅ |
| A8 | NPC ước lượng sức nhau | Không biết chính xác nấc người khác (cùng luật "nhìn thấu") | `UL` | `?ul=0` | 📄 |
| A9 | Tin lan | Tiếng cướp / bắt cóc / giết / ăn chặn / vong ân lan theo tháng; không ai tự nhiên biết | `TNP.dem` | `?tnp=0` | ✅ |
| A10 | Kết nghĩa | Hình thành giữa NPC | `S.xh.dem.ket_nghia` | | ✅ (hiếm) |

## B. Nhờ giúp, ám sát, chữa thương, báo thù, bắt cóc (126 §14, 128 C)

| # | Kiểm gì | Mong đợi | Nhìn ở đâu | Tắt | Kiểm |
|---|---|---|---|---|---|
| B1 | Tự làm hay nhờ | Chọn tự làm / nhờ bạn / thuê / treo bảng; thù lao bạc, vật, nợ ơn; cọc 30 % | `NHO.dem` `tu_lam`, `nhan`, `dat_phi`, `dat_bang`, `tra_du` | `?nho=0` (tắt cả cụm B) | ✅ |
| B2 | Giao tranh nhiều hiệp | Bỏ chạy, truy đuổi, dùng thuốc / độc / bùa, xin tha; thắng chọn tha / giết / bắt / cướp | `giao_tranh`, `bo_chay`, `truy_duoi`, `tha`, `giet` | | ✅ |
| B3 | Ám sát kín | Theo dõi rồi chọn ca vắng; không lộ mặt thì không sinh thù trực tiếp, chỉ bị ngờ | `theo_doi`, `ra_tay_kin`, `nghi_ngo`, `go_nghi_oan` | | ✅ |
| B4 | Án và nha môn | Mở án, quan điều tra theo tháng, truy nã, khai chủ | `mo_an`, `xac_dinh_thu_pham`, `bat_theo_truy_na`, `khai_chu` | | ✅ |
| B5 | Trọng thương, chữa | Nặng thì không tự khỏi; tìm thầy; thầy kém chữa hỏng; lâu không chữa thì chết | `CTH.dem` | `?cth=0` | ✅ |
| B6 | Báo thù | Người thân cân giữa đánh công khai / ám sát / chờ (`bt_*`); yếu thì tu chờ hoặc lánh | `BTH.dem` | `?bth=0` | ✅ |
| B7 | Chuộc người bị giam | Bạn thân giàu bỏ bạc chuộc | `BTH.dem.chuoc` | | ✅ |
| B8 | Bắt cóc tống tiền | Góp chuộc / giải cứu / hết hạn; kẻ giữ con tin bị chặn ở cổng thế lực con tin | `BCO.dem` | `?bco=0` | ✅ (phần chặn cổng 📄) |
| B9 | Hộ thân khi thấy án | Hộ vệ, quan là chức trách; người khác cân nhắc theo quý và sức | `trom_ho_hoan`, hộ vệ chặn bắt cóc | | ✅ |

## C. Thầy trò, chí hướng, tà đạo (128 T–AS, AT, AU)

| # | Kiểm gì | Mong đợi | Nhìn ở đâu | Tắt | Kiểm |
|---|---|---|---|---|---|
| C1 | Bái sư, đổi thầy | NPC chủ động; thầy có thể từ chối | `TRT.dem` `bai_su`, `bai_tu_choi`, `doi_thuan` | `?tt2=0`, `?bs=0` | ✅ |
| C2 | Truyền công, di vật | Thầy truyền bộ; chết để lại di vật | `truyen_phai`, `truyen_tro`, `di_vat` | `?tt2=0` | ✅ |
| C3 | Chỉ điểm NPC | Có tác dụng thật; dạy đạo lữ không tính lượt năm | `S.gd.dem` `chi_diem_*` | `?cdi=0` | ✅ |
| C4 | Ơn nhớ | Cứu, chữa, dạy, luyện đan sinh ơn | `NHO.dem` `on_*` | | ✅ |
| C5 | Chí hướng 1 chính + 2 phụ | Hình thành từ quan hệ, đổi theo trải nghiệm; là tag của CHON | `CHH.dem` `hinh_thanh`, `doi_chi`, `doi_phu` | `?chh=0` | ✅ |
| C6 | Bỏ chí khi thiếu xa | Sau 6 tháng tự cân tiếp tục / đổi cách / bỏ | `xa_tiep`, `doi_cach`, `bo_chi` | | ✅ |
| C7 | Người giỏi thu hút | Làm thân, thỉnh giáo, bái sư, ganh đua | `SH2.dem` | `?hut=0` | ✅ |
| C8 | Tà tu, cướp công | Chỉ người có tính tương ứng; chính phái truy | `TA.dem` `san`, `cuop`, `sat_nghiep` | `?ta=0` | ✅ |
| C9 | Sát khí | Chỉ có sau giết người, phai 0,5/tháng; người nhà / quan rò la tích tiến độ mới tìm tới | `p.sk`, `q.dtr` | `?ta=0` | 📄 |
| C10 | Tán Sát Đan | Hiếm (kho dược điếm); NPC tự cân uống | `uong_tan_sat`, `S.danTS` | | 📄 |

## D. Người yêu, hẹn, gia đình (132, 137)

| # | Kiểm gì | Mong đợi | Nhìn ở đâu | Tắt | Kiểm |
|---|---|---|---|---|---|
| D1 | Gặp nhau theo giờ trùng | Chỉ người trùng giờ cùng chỗ mới gặp | `SC` | `?socho=0` | 📄 |
| D2 | Lập lại kế hoạch khi bị tác động | Dây chuyền tối đa 2 tầng | `CKE.dem` | `?cke=0` | 📄 (lượt đo: `cham` = 0) |
| D3 | Người yêu tự hình thành | Ở bên → tỏ tình → nhận / từ chối; từ chối thì nghỉ 12 tháng | `yd_o_ben`, `yd_to_tinh`, `yd_thanh`, `yd_tu` | `?yd=0` | ✅ |
| D4 | Việc đôi | Cùng luyện, cùng ngộ, rủ đi, song tu (chỉ yêu / vợ chồng) | `yd_luyen`, `yd_ngo`, `yd_ru`, `yd_song_tu` | | ✅ |
| D5 | Hẹn nhau, chia điểm | Đoạn chung trong kế hoạch; người được nhiều tự chọn chia hay giữ | `yd_hen`, `yd_chia`, `yd_giu` | | ✅ |
| D6 | Lỡ hẹn | Bỏ qua hoặc giận, nhớ 3 tháng | `yd_lo_hen`, `yd_gian_hen`, `yd_bo_qua_hen` | | ✅ |
| D7 | Ra mắt người yêu chưa cưới | Yêu ≥ 2 tháng, mỗi đôi một lần | `ra_mat` | `?qhn=0` | ✅ |
| D8 | Cưới, con | Vợ chồng về chung nhà; con là bản ghi, đủ 18 mới thành NPC, không hành động nào nhắm con nhỏ | `cuoi`, `ve_chung`, `sinh`, `nuoi_con`, `lon` | `?qhn=0`, `?tre_nho=0` | ✅ |
| D9 | Thăm, chăm, goá | Thăm và chăm khi ốm; goá rồi có thể tái hợp | `tham`, `cham_soc`, `goa` | | ✅ |
| D10 | Gia phả, thừa kế, nuôi | Một gia phả theo liên kết người; ra ở riêng vẫn trong phả | `thua_ke`, `nuoi` | `?gd=0` | ✅ |
| D11 | Gia phả kéo theo | Thù / ơn lan, tìm nhà, phá nhà, cho đồ | `thu_lan`, `on_lan`, `tim_nha_han`, `cho_do` | `?gpk=0` | ✅ |
| D12 | Gia đình xấu đi | Nhiều đạo lữ, ghen, cãi, lên tiếng, chia tay / ly, từ mặt; hảo cảm tụt khi giải trừ | `them_dl`, `cai`, `len_tieng`, `ly`, `tu_mat` | `?gdx=0` | ✅ |
| D13 | Giới thiệu, cha mẹ áp đặt | Người nhà mai mối / ép | `gioi_thieu`, `ap_dat`, `cai_cha_me` | | ✅ |
| D14 | Dân số | Dưới MIN thì bù người, quá MAX thì thôi sinh | `NPCS.length` | | 📄 |

## E. Nhà, người làm, đến nhà nhau (132, 135, 138)

| # | Kiểm gì | Mong đợi | Nhìn ở đâu | Tắt | Kiểm |
|---|---|---|---|---|---|
| E1 | Mua, bán, xây, nâng nhà | Theo cân lời lỗ; kho ăn chung | `mua_nha`, `ban_nha`, `xay_*`, `nang_nha`, `an_kho` | `?nha=0`, `?nha2=0` | ✅ |
| E2 | Quyền quyết định | Gia chủ duyệt, người nhà đề xuất, quỹ chung | `nha_chu_quyet`, `de_duoc`, `de_bi_tu`, `con_gop` | `?qn=0` | ✅ |
| E3 | Thuê người | Hầu, tuỳ tùng, gia sư, người làm; công chào tăng khi không ai nhận | `thue_hau`, `thue_tt`, `thue_su`, `chao_tang`, `nghi_viec`, `sa_*` | | ✅ |
| E4 | Hầu bị thương | Chủ an ủi / cho nghỉ / quát; hận cao thì hầu bỏ | `hau_bi_quat`, `hau_nghi_khong_cong` | | ✅ |
| E5 | Tinh lực | Mọi người 24 giờ; hầu giảm hao, không tăng thanh; ngủ ngoài hao +10 % | `NHA.hao(p)`, `o_ngoai` | | ✅ (con số 📄) |
| E6 | Mời ăn cơm | Chỉ khi kho đủ; ân khách → chủ | `den_com`, `yd_hen_nha` | `?den=0` | ✅ |
| E7 | Ở nhờ | Chủ cân lợi hại, khách cân mang ơn; hạn 3 tháng | `den_o_nho`, `den_o_nho_het`, `den_chu_tu` | `?den=0` | ✅ |
| E8 | Gặp người trong nhà, khách trộm chủ | Ân / hận theo hợp; trộm bị lộ thì nặng hơn trộm thường | `den_gap`, `den_khong_hop`, `XH.trom` | `?den=0` | ✅ (trộm chủ 📄) |
| E9 | Nhà trọ, phòng riêng | Đầy thì xây thêm phòng; phòng riêng cần hầu | `o_tro`, `thu_tro`, `dong_tro`, `xay_tro` | | ✅ |
| E10 | Trộm theo chỗ ngủ | Ngủ ngoài bị nhắm nhiều; có chỗ ngủ chỉ bị khi đột nhập | so tỉ lệ theo `p.oDau` | | 📄 |
| E11 | Cạnh tranh kinh doanh | Hợp tác / ganh đua / hãm hại theo quan hệ | `canh_tranh.js` | `?ctr=0` | 📄 |
| E12 | Vườn, mối hàng | Vườn ra dược; bên mua quyết mối | `vuon_*`, `moi_hang` | `?vuon=0` | ✅ |

## F. Thế lực với người (128 D–F, 139)

| # | Kiểm gì | Mong đợi | Nhìn ở đâu | Tắt | Kiểm |
|---|---|---|---|---|---|
| F1 | Tranh chức | Chọn thủ đoạn theo lợi hại; tỉ thí / thách; có khi bỏ đi | `TCHUC.dem` | `?tc=0` | ✅ |
| F2 | Đòi nợ giữa thế lực | Bỏ qua / cảnh cáo / bồi thường / thuê đánh / ám sát | `TLD.dem` | `?td=0` | ✅ |
| F3 | Thế lực đòi người chơi | Hạ / cướp người của họ → cảnh cáo, cử người tới | `TLT.dem` `nc_*` | `?tdnc=0` | ✅ Claude 2026-12-22 (`ca.js ts_tl`: ghi nợ → 3 tháng sau có người chặn đường; đền thì xoá nợ, lánh thì nợ nặng thêm + thù 5; 2026-12-23 `dot03`: đấu thắng nợ vơi 1,5, đấu thua mất 30 % bạc và hết nợ) |
| F4 | Treo thưởng truy nã | Nha môn / thế lực treo, người săn lấy thưởng | `treo_quan`, `treo_tl`, `san_duoc` | `?tna=0` | ✅ |
| F5 | Giữ điểm tài nguyên | Người ngoài nộp phần; phe mạnh giành lại | `chiem`, `thue`, `gianh`, `doi_chu` | `?cd=0` | ✅ |
| F6 | Đoàn, bí cảnh | Lập đoàn, chia phần, ăn chặn, cứu nhau | `DOAN.dem` | `?doan=0` | ✅ (chỉ 1 đoàn / 36 tháng) |
| F7 | Tổ đội săn | Rủ, chia phần | `DOISAN.dem` | `?doisan=0` | ✅ 2026-12-22 (`ts_tl`: người chưa thân từ chối, người thân vào đội; có đồng đội yêu thú yếu đi; thua thì cả đội chạy, người yếu nhất bị thương. 2026-12-23 `dot03`: chia đúng phần từng người, hảo cảm +8; nuốt riêng hoặc để sang tháng thì đồng đội thù +30, mang tiếng gian tham) |
| F8 | Góp vốn | Trừ bạc, vào quỹ thế lực, hảo cảm +2; tối đa 3 kèo; chuyến hàng về / bị cướp, khai thác chia lời 12 tháng / sập | `VON.dem` | `?von=0` | ✅ 2026-12-22 (`npc_ng`: kèo khai thác, chia lời 12 tháng; 2026-12-23 `dot03`: chuyến hàng về đúng tháng và đúng lời đã báo, bị cướp thì mất vốn; nút góp vốn bấm được) |

## G. Người chơi (bấm tay)

| # | Làm | Mong đợi | Tắt | Kiểm |
|---|---|---|---|---|
| G1 | Trò chuyện, tặng, giúp | Tầng quen (xa lạ → tri kỷ), ân / oán phai theo tháng | | ✅ 2026-12-22 (`npc_ng`: chuyện + quà 3 ngày lên «bạn»; chỉ trò chuyện thì kẹt ở «quen mặt» vì trần hảo cảm của chuyện / chào thấp hơn mức cần; nhờ chữa thương; ân −1,5 mỗi tháng) |
| G2 | Kết nghĩa / bái sư / đạo lữ / thỉnh giáo / xin bạc | Đủ điều kiện hảo cảm, có lễ; mỗi bên một đạo lữ | | ✅ 2026-12-22 (`npc_ng`: thiếu điều kiện thì nêu lý do; kết nghĩa / bái sư trừ lễ, tầng 4; người thứ hai bị từ chối; thỉnh giáo một lần mỗi tháng; xin bạc đủ → từ chối → nửa → đủ; phản bội mất quan hệ (đã sửa); đạo lữ kẹt mị lực 40/50 nên chưa kết được) |
| G3 | Hàng đợi người tìm tới | Trần mỗi loại; từ chối người lạ không phạt | | 📄 |
| G4 | Nhờ đánh dằn mặt / kiếm đồ / rủ đi săn | Xong thì NPC mang ơn | | 📄 |
| G5 | Đáp ơn (NPC tặng quà) | Khi ân ≥ 15 và họ dư bạc | `?nq=0` | 📄 |
| G6 | Xin ở nhờ / xin làm hầu / vay bạc | Cần có nhà; vay có hạn, có thể quỵt | `?nq=0` | 📄 (khách thò tay: ⬜) |
| G7 | NPC mời cơm / mời ở | Hảo cảm cao, kho đủ; ở nhờ chỉ khi đang ngủ ngoài | `?nq=0` | 📄 |
| G8 | Hẹn tháng sau (cả hai chiều) | NPC chờ tại nút; trễ thì giận theo mức; lỡ có tin; hiện ở Sổ thiên cơ | `?hnc=0` | 📄 |
| G9 | Cầu hôn → cưới → song tu → có con | Hảo cảm ≥ 80; bật «Có con» mới mang thai, sinh sau 9 tháng | `?qhn=0` | 📄 |
| G10 | Làm chủ nhà / làm người nhà / làm hầu | Duyệt hoặc đề xuất việc nhà; làm hầu bấm «Làm việc» (−30 % tinh lực) | `?qn=0` | 📄 |
| G11 | Thuê phòng trọ / phòng riêng | Trừ bạc, hết tháng hết hiệu lực, thuê lần hai bị từ chối | `?nha2=0` | 📄 |
| G12 | Hộ vệ đi cùng / ẩn | Tối đa một mỗi kiểu, trả theo tháng | `?hv=0` | ✅ 2026-12-22 (`npc_ng`: thuê trừ tháng đầu, người thứ hai bị từ chối, có cả đi cùng và ẩn; bị gây sự thì hộ vệ mạnh đỡ 20/20; trả lương hằng tháng; hết bạc thì thôi việc; giao diện 2026-12-23: thuê trong hộp thoại, trừ lương tháng, cho thôi) |
| G13 | Nghe tâm nguyện NPC, xem hồ sơ đạo lữ | Chỉ hiện điều đã nghe | | ◐ 2026-12-23: tâm nguyện hiện đúng trên màn hình; **khung hồ sơ đạo lữ chưa xem** (cần kết đạo lữ thật) |
| G14 | Bảng danh vọng: sát khí, thai kỳ | Đúng số tháng còn lại | | 📄 |
| G15 | Truy sát người chơi | Kiểu ra tay chọn theo tính cách kẻ chủ mưu | | ✅ 2026-12-22 (`ts_tl`: thù sâu thì tà ác thích khách, âm hiểm bỏ độc, tham cướp, hiếu thắng chặn đường; xử đợt không lỗi, né thì đợt sau mạnh hơn 1 nấc) |
| G16 | Thù với người chơi phai | Phai 2 / tháng như thù giữa NPC; không dưới sàn oán; giết người thân của họ thì thành huyết thù 45, không phai, chỉ hoá giải mới giảm | `p.th`, `p.huyet` | | ✅ 2026-12-23 (`dot03`) |

## H. Cổng chặn (94 §10–§11)

| # | Kiểm gì | Mong đợi | Nhìn ở đâu | Tắt | Kiểm |
|---|---|---|---|---|---|
| H1 | Khai báo, nộp phí | Lần đầu mỗi cổng; thành viên qua thẳng; phí vào quỹ nút | `S.ccn` `khai_bao`, `nop_phi` | `?ccn=0` | ✅ |
| H2 | Bị chặn | Truy nã hoặc thù thế lực (≤ −2) | `ly_truy_na`, `ly_thu`, `ly_thieu_phi` | | ✅ |
| H3 | Xử khi bị chặn | Tự cân hối lộ / lẻn / quay lại; không đánh cổng; truy nã hỏng thì có thể bị bắt | `hoi_lo`, `lan`, `quay_lai`, `bi_bat` | | ✅ |
| H4 | Đi theo đoàn / hộ tống | Cả đoàn qua hoặc ở lại; người của chủ cổng hộ tống thì qua thẳng | ép đoàn đi bí cảnh | | 📄 |
| H5 | Đường đi khác | Tranh đoạt, dọn nhà, được thuê, ở nhờ đều hỏi cổng | | | 📄 |
| H6 | Quyền vào khu trong | Chỉ thành viên / chức / nấc ≥ 5 / thù; làm việc tại đó thì luôn được | `CC.npcVao` | | 📄 |
| H7 | Người chơi qua cổng | Chặn, hối lộ, lẻn, ẩn thân, áp giải | | | ✅ 2026-12-22 (`ca.js cong`: lần đầu khai báo + phí, lần sau / thành viên qua thẳng; thù / truy nã bị chặn cả lối vào lẫn lối ra; hối lộ, lẻn khi ẩn thân, tấn công; thua ở cổng quan thì bị giam, trong lúc giam không ai tìm tới; 2026-12-23 `dot03`: áp giải người của chủ cổng bị giữ ở lối ra. **Trước đó chưa từng chạy**, cổng đọc nhầm `S.nvb` thay vì `S.nv`) |

## I. Đời sống đi kèm (ảnh hưởng tới tương tác)

| # | Kiểm gì | Nhìn ở đâu | Tắt | Kiểm |
|---|---|---|---|---|
| I1 | Ăn, đói, thuế, tiêu khiển, chết đói; túng thì tìm bạn / trộm | `SK.dem` | `?sk=0` | ✅ |
| I2 | Lương thực, buôn | `LT.dem` | `?lt=0` | ✅ |
| I3 | Gửi, vay, siết nợ | `TTR.dem` | `?ttr=0` | ✅ |
| I4 | Hái, săn, việc có hạn lượt | `VIEC.dem`, `DSAN.dem` | `?viec=0`, `?disan=0` | ✅ |
| I5 | Nghề y / đan / rèn, đan theo dải, giá và kho | `NGHE.dem`, `DAN.dem`, `GV.dem`, `BHN.dem` | `?nghe=0`, `?dan=0`, `?gv=0`, `?bhn=0` | ✅ |

## J. Cân nhắc (CN) — chung cho mọi quyết định (139)

| # | Kiểm gì | Mong đợi | Kiểm |
|---|---|---|---|
| J1 | Tính cách đổi quyết định | Cùng tình huống, người chính trực / tham chọn khác nhau (`CN.giaiThich`) | 📄 |
| J2 | Không quay về luật cứng | Quyết định mới đi qua `CN`; xúc xắc chỉ cho dịp và kết quả | đọc code |
| J3 | Nhóm `gd_*` | Đi qua `CNG.chon` (`cn_gd.js`) | 📄 |

## K. Chạy chung (sau mỗi lần sửa)

| # | Lệnh | Đạt khi |
|---|---|---|
| K1 | `node --check demo/he/<file>.js` | Không lỗi cú pháp |
| K2 | Bot `bot=7&kieu=khon&ngay=60&buoc=1200&tre=1` | `BOT_KQ.loi` rỗng |
| K3 | `DOL.chay([12,31,40,5],{thang:12})` | `_dol.dat` = true (tất định, lưu/nạp, không lỗi) |
| K4 | Đo 36 tháng, so bộ đếm trước / sau | Không hành động nào tụt về 0 hoặc tăng vọt mà không rõ lý do |
| K5 | Không `Math.random` mới trong đường tháng; bộ đếm, bộ nhớ nằm trong `S` | Hai lần chạy trùng khít |

**Mốc số để so K4** (36 tháng, làng 12, 2026-12-20, 815 NPC cuối kỳ): trộm 385 · hãm 517 · thách 390 · giết 23 · bắt cóc 33 · người yêu thành 14 · cưới 9 · sinh 17 · hẹn 541 (lỡ 43) · ở nhờ 235 · thuê hầu 39 · cổng: nộp phí 780, chặn vì thù 544. Chỉ là mốc để thấy lệch, không phải số đúng.

## Lỗi và lệch đã ghi

- Thù tăng nhanh hơn bạn nhiều lần (đo 60 tháng, 138); chờ đợt cân số.
- `di_san.js:50` `ds.filter is not a function` (bot hạt 7): đã sửa 2026-12-23 (đợt 0.5): thịt của người chơi để ở `S.chan`, trùng cờ chặn đường của hộp thoại (số NPC / null). Chuyển sang `S.chanThit`, bản lưu cũ tự chuyển; ca `dot05`.
- Đoàn đi bí cảnh, tổ đội săn, góp vốn gần như không xảy ra.
- **Đã sửa 2026-12-22 (thứ tự nạp):** `nhan_mach.js`, `dan2.js`, `hen_nc.js` bọc / chỉnh `TQ`, `HEN` lúc nạp, nhưng hai file đó nạp sau, nên phần bọc không bao giờ gắn: phản bội không xoá kết nghĩa / sư phụ / đạo lữ, không giữ tầng 4; dịch dung không che oán; số lời hẹn `hen`, `hen_gap` không áp. Nay gắn qua hàng chờ `CHO_TQ`, `CHO_HEN`.
- **Đã sửa 2026-12-22:** gợi ý «gác có vẻ dễ nói chuyện / cứng» ở cổng tính theo bạc 0 của người gác chưa đặt bạc, còn lúc hối lộ (sau khi trôi một giờ) theo bạc thật, nên gợi ý dễ mà bị hô hoán.
- **Đã làm 2026-12-22 (người dùng chốt «Thêm trạng thái bị giam»):** trước đây bị giam một tháng vẫn có người tìm tới đánh (bản thử 10 lần, 8 trận, có lần chết trong tù). Nay `VD.bat` đặt `S.giam_den` trong lúc giam; an_y, tim_den, truy_sat, the_luc_them (đòi nợ), nhiem_vu (thợ săn), ta_dao, bi_canh (giành suất), hen bỏ qua người chơi tới khi ra tù. Kiểm: 0 lần tìm tới trong lúc giam, ra tù thì như cũ.
- **Đính chính 2026-12-22:** lần đo đầu ghi «135 lần chưa có thích khách» là lỗi của ca kiểm: `TG.khoiPhuc` thay đối tượng NPC bằng bản sao, ca giữ đối tượng cũ nên đặt thù vào người không còn trong thế giới. Đo lại đúng: thù sâu (≥ 70) thì tà ác / tham đều thuê thích khách; thù nhẹ thì tà ác chặn đường, tham vu oan (nghèo) hoặc đòi bảo kê / rò xét (giàu); hiếu thắng gần như luôn chặn đường. Cướp và bỏ độc không lần nào thắng: cả nhóm dùng chung một danh sách tính cách làm nhẹ lương tâm, nên bỏ độc là thích khách thu nhỏ, còn người tham thấy giết cũng dễ như cướp. **Đã chỉnh (người dùng «chỉnh luôn»):** mỗi kiểu có danh sách riêng (`CN.xet` đưa khai báo hành động vào `ctx.hd`), giết nặng lương tâm hơn cướp. Còn lại: đợt 3 gần như luôn vu oan vì tiền thuê tăng gấp ba.

## Chưa làm, không cần test

Nhiều nhà cùng họ / trưởng tộc (chốt chỉ một gia phả); chat riêng đạo lữ; giảm cooldown tu luyện cho đạo lữ; N15 tầng NPC nông (`?tang=1` chỉ là bản thử, tắt); N16 thế lực xí chỗ; nhà hỏng vì giao đấu; vào bên trong nhà NPC; NPC áp giải; người chơi nhận hậu quả khi nhận việc nhờ; sự kiện đặc biệt bỏ qua cổng (bàn ở phần Thế giới).
