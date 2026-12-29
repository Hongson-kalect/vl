# Cơ chế của game

> File này trả lời: **game đang có cơ chế gì, tới đâu, nằm ở file nào.** Lấy từ mã đang chạy trong `demo/`, đối chiếu với `test_case/`. Lập 2026-12-23, tới hết bước **4.4f**.
> Muốn biết *làm tiếp gì*: [KE-HOACH-CODE-EA.md](KE-HOACH-CODE-EA.md). Muốn biết *luật chi tiết*: mở đặc tả ở cột cuối. Muốn *chơi thử*: mở test case.

**Tình trạng:** ✅ đang chạy · ◐ chạy một phần, phần thiếu ghi ngay trong dòng · ⬜ mới có trên giấy
**NPC:** «chung» = NPC và người chơi cùng luật · «riêng» = NPC có luật riêng, hoặc chỉ NPC làm · «không» = chỉ người chơi · «—» = không áp dụng
✅ nghĩa là cơ chế có trong game và đang chạy, **không** có nghĩa là đã cân bằng số hay bạn đã chơi thử. Mức kiểm từng việc xem ở test case; dòng không có link test case là lấy theo mã và ghi chú đầu file, chưa kiểm riêng khi lập file này.
**ĐD** = chỉ chạy ở bản thử Đại Dực (`index.html?dd=1`). Các số cân bằng gần như đều là số tạm.

## Mục lục
1. [Khung ván chơi](#1-khung-ván-chơi)
2. [Nhân vật](#2-nhân-vật)
3. [Tu hành và công pháp](#3-tu-hành-và-công-pháp)
4. [Chiến đấu và thương tích](#4-chiến-đấu-và-thương-tích)
5. [Kinh tế, sinh kế, tài nguyên](#5-kinh-tế-sinh-kế-tài-nguyên)
6. [Chế tác, đan dược, nghề phụ](#6-chế-tác-đan-dược-nghề-phụ)
7. [Nơi chốn](#7-nơi-chốn)
8. [Bản đồ và di chuyển](#8-bản-đồ-và-di-chuyển)
9. [Thế lực](#9-thế-lực)
10. [NPC tự sống](#10-npc-tự-sống)
11. [Quan hệ và nhân mạch](#11-quan-hệ-và-nhân-mạch)
12. [Tình cảm, gia đình, nhà cửa](#12-tình-cảm-gia-đình-nhà-cửa)
13. [Thù hận, truy sát, tội phạm](#13-thù-hận-truy-sát-tội-phạm)
14. [Tin tức và danh tiếng](#14-tin-tức-và-danh-tiếng)
15. [Sự kiện, cơ duyên, bí cảnh, cốt truyện](#15-sự-kiện-cơ-duyên-bí-cảnh-cốt-truyện)
16. [Mô phỏng (Sổ thiên cơ)](#16-mô-phỏng-sổ-thiên-cơ)
17. [Giao diện và lời](#17-giao-diện-và-lời)
18. [Nền kĩ thuật và công cụ kiểm](#18-nền-kĩ-thuật-và-công-cụ-kiểm)
19. [Bản thử riêng, chưa nằm trong game](#19-bản-thử-riêng-chưa-nằm-trong-game)
20. [Chỗ cần rà lại](#20-chỗ-cần-rà-lại)
21. [Cách cập nhật file này](#21-cách-cập-nhật-file-này)

**Quy mô nội dung** (đếm lúc vào ván, 2026-12-23):

| | Bản đầy đủ | Bản thử Đại Dực |
|---|---|---|
| Nút bản đồ / đường nối | 210 / 312 | 29 / 46 |
| Người (gồm cả người buôn) | 748 | 201 |
| Sự kiện | 1269 | 340 |
| Điểm tài nguyên | 215 | 65 |

Dùng chung hai bản: 488 kĩ năng (188 công pháp, 159 võ kĩ, 141 tâm pháp), 19 nấc cảnh giới.

---

## 1. Khung ván chơi

| Cơ chế | Làm gì | Người chơi thấy ở | NPC | Tình trạng | File mã | Đặc tả / test |
|---|---|---|---|---|---|---|
| **Thời gian theo tháng, tinh lực duy nhất** | Mỗi tháng có một thanh tinh lực, làm gì cũng tốn; hết thì sang tháng, dư thì hoá nội công. Tuổi, thương, giá, thế giới đều chạy theo tháng | Thanh trên cùng, nút ⏭ | chung | ✅ | `thang.js` | [91](the_gioi/91-thoi-gian-thang-va-tam-luc-duy-nhat.md) |
| **Bắt đầu ván** | Chọn nhân vật, màu da; mỗi ván một hạt nên người, khu ẩn, lịch bí cảnh, làng đầu đều khác (cùng hạt ra y hệt). Ba xuất thân chơi được: thợ rèn làng, dược đồng (nhà có tủ thuốc, nghề y bậc 1), con nhà tội đày; hai xuất thân kia ghi «Sắp có» | Màn đầu | — | ◐ | `start.js`, `van_moi.js`, `xuat_than.js` | [106b](the_gioi/106-xuat-than-te-va-toc-do-tu-vi.md) |
| **Mở dần giao diện** | Người mới chỉ thấy Bản đồ, Hồ sơ, Túi; phần khác hiện theo việc đã làm, kèm dòng gợi ý; phím tắt vẫn mở được. Màn đầu có ba thẻ xuất thân, ô gõ hạt ván, công tắc «Đã chơi rồi» (hiện đủ ngay) | Màn đầu, Menu | — | ✅ | `mo_dan.js`, `start.js` | [183](the_gioi/183-dac-ta-gio-choi-dau-xuat-than.md) §3.6, [test: khoi_dau](test_case/khoi_dau.md) |
| **Mối nguy đầu ván** | Tháng 6 mỗi xuất thân gặp một chuyện riêng: thợ rèn bị siết nợ lò 450 bạc, con nhà tội đày bị bắt phu (chuộc, nhờ gạch tên, trình giấy, trốn), dược đồng gặp thuế nặng (ván mới tránh làng mà nơi kề đã khổ sẵn, để dân có chỗ bỏ đi). Thợ rèn và tội đày còn gặp thuế nặng ở tháng 7–9. Có tin báo trước, dòng «Sắp có chuyện», mô phỏng thấy trước một tháng. Khí vận đầu ván 70–90; Hồ sơ nêu hai người cùng làng để so. Bản đồ đầy đủ mới có nợ lò | Bảng mục tiêu; bảng «Chuyện bắt phu» | dân tội tịch cùng làng tự cân nhắc | ◐ | `moi_nguy.js`, `van_moi.js` | [183](the_gioi/183-dac-ta-gio-choi-dau-xuat-than.md) §3.4, [test: khoi_dau](test_case/khoi_dau.md) |
| **Bản thử Đại Dực** | Thu thế giới còn một nước, bỏ cấp Phàm Phu, bắt đầu ở nấc 2 | `?dd=1` | — | ✅ | `dai_duc.js`, `dia_hinh_dd.js` | [106](the_gioi/106-ban-thu-dai-duc.md), [162](the_gioi/162-ban-do-nen-dai-duc-7a.md) |
| **Lưu / tải** | Một ô tự lưu, hai ô tay; nén trong IndexedDB | Menu (Esc) | — | ✅ | `luu.js`, `kho_luu.js` | [test: kiem_tu_dong](test_case/kiem_tu_dong.md) |
| **Tội tịch** | Con nhà tội đày và một phần dân làng cùng mang tội tịch: cổng gắt chặn nếu không có giấy, giấy cần người bảo lãnh hoặc đắt gấp ba, quan và quân khó ưa, mua đồ ở nơi quan cai quản đắt hơn | Xin giấy ở nha môn, làm quen người bảo lãnh | có, cùng luật (chỉ sinh trong ván tội đày) | ✅ chỉ bản thử Đại Dực | `than_phan.js`, `cong_chan.js`, `lao_cs.js` | [183](the_gioi/183-dac-ta-gio-choi-dau-xuat-than.md) X4, [test: khoi_dau](test_case/khoi_dau.md) |

## 2. Nhân vật

| Cơ chế | Làm gì | Người chơi thấy ở | NPC | Tình trạng | File mã | Đặc tả / test |
|---|---|---|---|---|---|---|
| **Sáu chỉ số gốc** | Sức mạnh, thân pháp, thể chất, bền bỉ, cảm giác, tinh thần. Mỗi nấc có ngưỡng đầy; khí huyết, công, thủ, nội lực suy ra từ đây | Hồ sơ (C) | chung | ✅ | `chi_so.js`, `chi_so_npc.js`, `nv.js` | [105](the_gioi/105-chi-so-goc-binh-khi-dot-pha-de-xuat.md), [130](the_gioi/130-dan-theo-dai-chi-so-npc.md) |
| **Tư chất** | 10 nguyên tố, 7 binh khí, 2 nghề; quyết tốc độ học và điều kiện học | Hồ sơ → Tư chất | chung | ✅ | `nv.js` | [25](the_gioi/25-he-thong-vo-ky-cong-phap-tam-phap.md) |
| **19 nấc, 7 đại cảnh giới** | Phàm Phu → Ngoại Luyện → Nội Tức → Thông Mạch → Hóa Kình → Đại Tông Sư → Cực Cảnh | Hồ sơ → Cảnh giới | chung | ✅ | `canh_gioi.js` | [142](the_gioi/142-khung-tu-luyen-19-nac.md) |
| **Mở khoá theo đại cảnh giới** | Số ô võ kĩ, ngoại công, công pháp, tâm pháp, ngoại vật tăng dần. **Chưa có:** ám thương, Uy Áp trong trận, dung hợp, Cảm Thiên, Vạn Pháp Quy Tông | Hồ sơ → Cảnh giới | chung | ◐ | `mo_khoa.js` | [105](the_gioi/105-chi-so-goc-binh-khi-dot-pha-de-xuat.md) |
| **Tính cách** | 32 tag; mỗi người 1–3 tag chính và vài tag phụ; ảnh hưởng mọi lựa chọn của NPC | Thấy dần khi quen | chung | ✅ | `tinh_cach.js` | [75](the_gioi/75-bo-tinh-cach-tag-hanh-dong.md) |
| **Mị lực, đạo tâm** | Mị lực giúp nói khéo, mặc cả, biện hộ. Đạo tâm ảnh hưởng tốc độ tu và tỉ lệ đột phá | Hồ sơ | chung | ✅ | `mi_dao.js` | [79](the_gioi/79-mi-luc-dao-tam.md) |
| **Thân phận** | «Là ai trong xã hội», tách khỏi tính cách; làm hảo cảm và giá mua bán lệch đi | Hồ sơ | chung | ◐ vay, bán tin, mua binh khí chưa xét | `than_phan.js` | [28](the_gioi/28-tags-he-thong.md) |
| **Thu liễm / phát lực / uy áp** | Giấu hay lộ thực lực; người tinh mắt vẫn nhìn thấu | Hồ sơ → Thể hiện | riêng | ✅ | `chu_y.js`, `uoc_luong.js` | [78](the_gioi/78-thu-liem-the-hien-thuc-luc.md) |
| **Hành trang** | Túi 10 ô, nhẫn trữ vật thêm ô, thú cưỡi, màu vật (mỗi màu một ô) | Túi (I), Trân Bảo Các | không | ✅ | `hanh_trang.js` | [39](the_gioi/39-thu-cuoi-an-than-bo-phu-chien-dau.md) |
| **Vòng đời** | Tuổi, thọ nguyên theo cảnh giới, chết già, người mới thay. Người chơi chưa có thọ nguyên | Thẻ NPC | riêng | ◐ | `vong_doi.js` | [33](the_gioi/33-nen-mo-phong-tu-hanh.md) |

## 3. Tu hành và công pháp

| Cơ chế | Làm gì | Người chơi thấy ở | NPC | Tình trạng | File mã | Đặc tả / test |
|---|---|---|---|---|---|---|
| **Thanh tu hành** | Mỗi nấc có bộ thanh riêng (da thịt, gân cốt, mạch, ngũ hành…); đầy hết thì lên nấc. Tới 50 % có một ngưỡng thử (xem «Độ chắc») | Sổ thiên cơ (J) → Đạo tu | chung | ◐ | `tu_hanh.js` | [144](the_gioi/144-quy-trinh-tu-hanh.md), [test: tu_hanh](test_case/tu_hanh.md) |
| **Độ chắc, Tự vận** | Ở ngưỡng 50 % và khi phá quan, NPC và người chơi gieo cùng một công thức: 50 % + 0,4 × ngộ tính, cộng khi đã hỏng ở đúng chỗ đó, dùng đan, có trải nghiệm mô phỏng; trừ khi đang bị thương; kẹp 10–95 %. Phá quan gồm hai bước: bế quan một tháng, rồi bảng Tự vận. Nạp lại không đổi được kết quả. **Trò nhỏ «Vận công» chưa có** (6.11) | Đạo tu, nút «Vượt ngưỡng», «Phá quan» | chung | ◐ | `thu_thach.js`, `tu_hanh.js` | [185](the_gioi/185-dac-ta-thu-thach-tu-hanh.md), [test: tu_hanh](test_case/tu_hanh.md) |
| **Cải mệnh** | Mỗi lần qua đại cảnh giới, chọn **một trong sáu** thẻ, cả đời không đổi; bậc thường, hiếm, quý theo căn cơ. Thẻ có thể thuộc một trong 6 lưu phái; đủ 2, 3 thẻ cùng phái thành bộ. Gieo lại tối đa 2 lần mỗi ranh bằng Tẩy Mệnh Đan (mua ở mục Đan dược tại thành). Được để sau. **Thẻ chỉ có tác dụng trong trận đang ẩn** tới khi trận 3D xong (bật lại: `CM.hienTran`), nên hiện mới thấy một thẻ phái, còn lại là thẻ thường | Nút «Chọn cải mệnh», Đạo tu, Hồ sơ → Cảnh giới | chưa | ◐ bộ chỉ Nội Tức, Giang Hồ có tác dụng | `cai_menh.js`, `dan.js` | [182](the_gioi/182-dac-ta-pha-quan-cai-menh.md), [195](the_gioi/195-dac-ta-kho-cai-menh-luu-phai.md), [test: tu_hanh](test_case/tu_hanh.md) |
| **Màn đột phá** | Lớp hiển thị, không đổi cơ chế: phá quan và thăng cảnh hiện trên nền tối, người chơi ngồi thiền. Phá quan khoác lên bảng thử thách (thanh đã đầy quanh người, đạt thì sáng, hỏng thì tối). Bước vào đại cảnh giới mới thì hiện phần được cộng, bấm mới mở bàn cải mệnh. Hình ngồi vẽ sẵn, chưa đổi theo trang phục | Tự hiện | chưa | ✅ giao diện mới; bot và giao diện cũ không đổi | `dot_pha_man.js` | [194](the_gioi/194-tham-khao-giao-dien-qcbh-taiwu.md), [test: tu_hanh](test_case/tu_hanh.md) |
| **Bảng trần chung** | Cải mệnh, pháp bảo, nhánh võ đạo cộng thẳng vào chỉ số; mỗi hệ có mức tối đa riêng, tổng dừng ở trần chung. Cải mệnh và pháp bảo của người chơi đã đăng ký; dòng trừ của món đổi chác không vào trần | Hồ sơ → Cảnh giới | — | ✅ | `tran.js` | [182](the_gioi/182-dac-ta-pha-quan-cai-menh.md) §3.6 |
| **Pháp bảo** | Đeo 1 món ở Nội Tức, 2 ở Thông Mạch, 3 từ Hoá Kình; đeo tốn 1 giờ tinh lực, tháo miễn; chỉ một món kích. Màu càng cao càng mạnh, món thấp dải thì yếu đi, hai món cùng dòng chính thì món sau còn nửa. **Hiệu ứng kích và ô hộ thân chưa có tác dụng** (7.5); NPC chưa đeo (6.9) | Túi → Xem; Hồ sơ → Cảnh giới | chưa | ◐ | `phap_bao.js` | [184](the_gioi/184-dac-ta-phap-bao.md) §3; [test](test_case/che_tac.md) |
| **Nguồn pháp bảo** | Tiệm rèn bán món dải 2 trắng, xanh; kho thế lực đổi bằng cống hiến; công thức dải 3 trở lên học ở thế lực giữ nó; thuê thợ rèn làm hộ; đấu giá món vàng, đỏ (gửi bạc, sang tháng chốt); vùng sâu, di tích bí cảnh và cơ duyên quý có thể rớt món vàng, đỏ. Kẹt trong bí cảnh thì mất món lấy ở đó, đang đeo cũng mất. Món vàng, đỏ trong túi vào danh sách bảo vật, có thể bị cướp. Hộ thân chưa bán ở đâu | Tiệm rèn, chợ, Kho thế lực, bí cảnh | riêng (dòng dưới) | ✅ số tạm; tắt `?pb=0` | `nguon_phap_bao.js`, `phap_bao.json` | [184](the_gioi/184-dac-ta-phap-bao.md) §3.8, [test](test_case/che_tac.md) |
| **NPC có cải mệnh, pháp bảo** | NPC qua ranh đại cảnh giới thì tự chọn thẻ, ba tháng một lần cân nhắc sắm pháp bảo (chủ yếu ở kho thế lực). Hai thứ nhân chung một hệ số vào sức. Bất khuất, hộ thân cứu gục mỗi nguồn một lần. Kết liễu thì lấy được cả món đang đeo, giữ đúng màu | Thẻ NPC (đủ quen hoặc đã giao đấu) | chỉ NPC | ✅ hệ số tạm, chưa đo bằng trận; tắt `?cm=0`, `?pb=0` | `cai_menh_npc.js`, `phap_bao_npc.js`, `tran.js` (`TRAN.hsNpc`, `TRAN.cuuGuc`) | [182](the_gioi/182-dac-ta-pha-quan-cai-menh.md), [184](the_gioi/184-dac-ta-phap-bao.md), [test](test_case/che_tac.md) |
| **Trò nhỏ tu hành** | Ở ngưỡng 50 % và phá quan, ngoài Tự vận có nút Vận công: chơi tay dưới 20 giây, sáu trò theo nấc (vòng sáng, kéo theo đường, giữ và nhả, nối điểm màu, đánh tan hạt, vẽ lại nét). Khớp dưới 60 là Hỏng, từ 60 Đạt, từ 90 Viên (được thêm). Luyện hoá vật và lĩnh ngộ công pháp cũng có trò, Tự vận ở đó không rủi ro; bỏ trò khi vật, công pháp thấp hơn quá một đại cảnh giới. Có ô «Luôn tự vận» riêng cho ngưỡng và cho luyện hoá, lĩnh ngộ. Tải lại giữa bài tính là Hỏng | Bảng thử thách, Đạo tu, Kĩ năng | không (NPC, bot, mô phỏng luôn Tự vận) | ✅ hình tạm, độ khó chưa thử với người thật; tắt `?tro=0` | `thu_thach.js`, `tro_nho.js`, `m1.js`, `m2.js`, `m3.js`, `m4.js`, `m5.js`, `m6.js` (luật ở `he/tro/`, vẽ ở `ui/tro/`), `thu_thach_ui.js` | [185](the_gioi/185-dac-ta-thu-thach-tu-hanh.md) §3.3, §3.12, [test](test_case/tu_hanh.md) |
| **Bình cảnh, mài** | Căn cốt thấp thì kẹt sớm; vượt bằng vật tu hành hoặc mài rất chậm | Đạo tu | chung | ✅ | `tu_hanh.js` | [144](the_gioi/144-quy-trinh-tu-hanh.md) |
| **Phá quan, bán bộ** | Cuối mỗi đại cảnh giới cần đủ công pháp, bế quan một tháng, thành bán bộ rồi mới lên | Đạo tu | chung | ✅ | `tu_hanh.js`, `dot_pha.js` | [144](the_gioi/144-quy-trinh-tu-hanh.md) |
| **Vật tu hành** | Mỗi thanh có ba bậc đan, mỗi đan luyện từ một nguyên liệu riêng (nguyên liệu thô không ăn thẳng được, xem «Đan phải luyện»); ăn nhiều thì nhờn. Đan căn cốt, vật ngộ tính riêng: căn cốt dải 3 trở lên và vật ngộ tính không mua bằng bạc hay cống hiến thường | Đạo tu, tiệm thuốc | chung | ✅ | `tu_hanh.js` | [155](the_gioi/155-dac-ta-tai-nguyen-theo-nac.md), [test: kinh_te_tu_luyen](test_case/kinh_te_tu_luyen.md) |
| **Cách tu gắn nơi chốn** | Nấc 1–7: ngâm thuốc, việc nặng, đấu tập, săn, tĩnh toạ, nghe giảng… mỗi việc một hệ số. Từ nấc 8 vẫn là nút «Tu hành» chung | Đạo tu → Cách tu ở đây | chung | ◐ | `cach_tu.js` | [160](the_gioi/160-dac-ta-tu-luyen-theo-nac-gan-the-gioi.md), [test: tu_hanh](test_case/tu_hanh.md) |
| **Kĩ năng** | Học, vận vào ô theo thức hải, luyện từng tầng; hợp nơi (theo kình: chỗ đúng loại như lò đúc, miếu, hầm mỏ, ruộng thuốc, hang, hoặc chỗ ngoài trời trên địa hình hợp) và hợp hệ thì nhanh | Kĩ năng (K) | chung | ✅ | `ky_nang.js`, `hanh_dong.js`, `he_ui.js` | [25](the_gioi/25-he-thong-vo-ky-cong-phap-tam-phap.md), [105](the_gioi/105-chi-so-goc-binh-khi-dot-pha-de-xuat.md) |
| **Màu của từng bản** | Phẩm theo tên công pháp; màu theo từng bản chép: trắng tới đỏ, uy lực ×0,9–1,1, bản màu cao đắt hơn và tốn nhiều món ngộ hơn. Có bản tốt hơn thì đổi, giữ tầng, chỉ trả phần chênh; thầy thân cho chép. Thần công chỉ có bản đỏ. NPC cùng luật, tự cân nhắc. Tắt: `?mb=0` | Kĩ năng (K), ngăn Bí tịch, xin chỉ giáo | chung | ✅ số tạm | `mau_ban.js`, `bi_tich.js`, `he_ui.js` | [189](the_gioi/189-mau-cua-ban-cong-phap.md), [test: mau_ban](test_case/mau_ban.md) |
| **Nguồn học** | Bí tịch dùng một lần, thầy dạy trực tiếp mỗi tháng, đổi sách bản môn bằng cống hiến, cơ duyên. Học xong phải lĩnh hội | Công Pháp Các, võ quán, thầy | chung | ✅ | `bi_tich.js`, `hap_thu.js` | [150](the_gioi/150-dac-ta-kinh-te-tu-luyen.md) |
| **Tu dài ngày** | Kéo thanh chọn số ngày hoặc lượng tu, dừng khi có chuyện | Hành động ở nhà / nơi tu | không | ✅ | `tu_dai.js` | [77](the_gioi/77-npc-phat-trien.md) |
| **Thông Mạch** | Nấc 8–11: Chu Thiên hồi khí huyết, Linh Giác né và phát hiện phục kích, có thể tắc nghẽn kinh mạch | Hồ sơ | không | ✅ | `thong_mach.js` | [105](the_gioi/105-chi-so-goc-binh-khi-dot-pha-de-xuat.md) |
| **Phòng tu trả phí, linh địa** | Thuê tĩnh thất ở trấn trở lên, tu nhanh ×1,3; linh địa ở nơi có điểm tài nguyên, ×1,7 | Đạo tu | chung | ◐ linh địa chưa bấm thử | `gia_chuan.js` | [150](the_gioi/150-dac-ta-kinh-te-tu-luyen.md) |
| **Bình cảnh công pháp, công pháp theo giới** | Đầy thanh trước tầng 3 và tầng cuối thì phải qua bằng 2 trong 3 cách: món ngộ, tích luỹ, chỉ điểm; viên mãn phẩm thượng trở lên cần cả 3; viên mãn phẩm cực thì đường món ngộ đổi thành món lõi. Có công pháp chỉ nam, chỉ nữ, hoặc khác giới khó thành | Kĩ năng (K) | chung | ◐ thế lực chưa có luật nhận người theo giới | `binh_canh_cp.js` | [177](the_gioi/177-dac-ta-binh-canh-cong-phap.md), [test](test_case/tu_hanh.md) |
| **Thần công: món lõi, thử thách riêng** | Ba mốc đều bắt buộc một món lõi đúng hệ: tầng 4 dải 3 từ tím, tầng 8 dải 4 từ vàng, tầng cuối dải 5 đỏ; không lấy vô hệ thay hệ thiếu (môn binh khí dùng vô hệ, môn lai nhận thêm hệ phụ). Tầng cuối phải xong thử thách riêng của môn thay cho phần tích luỹ; Mảnh Thần Công Trấn Thế (ra ở cơ duyên lớn) thay được món lõi ở tầng cuối. NPC kẹt mốc giữ và tự dùng món lõi, tự đi nơi luyện, đi săn cho thử thách. Người chơi xong cơ duyên lớn cũng được một món quý | Kĩ năng (K) | chung | ◐ người dùng chưa bấm thử; bản thử chưa NPC nào có thần công | `than_cong.js`, `binh_canh_cp.js`, `tim_ngo.js`, `vat_quy.js` | [188](the_gioi/188-phan-bo-vat-dac-biet.md) §4, [27](the_gioi/27-pham-cap-va-than-cong.md), [test](test_case/than_cong.md) |

## 4. Chiến đấu và thương tích

| Cơ chế | Làm gì | Người chơi thấy ở | NPC | Tình trạng | File mã | Đặc tả / test |
|---|---|---|---|---|---|---|
| **Trận tự diễn** | Thời gian thực, đòn thường từ võ kĩ, chiêu ở 5 Slot theo thứ tự ưu tiên, thanh Thế để đỡ và ra chiêu. **Chỉ 1 đấu 1; chưa đổi chiêu hay bỏ chạy giữa trận được** | Màn trận, ngăn «Chuẩn bị trận» | riêng | ◐ | `chien.js`, `tran_ui.js` | [96](the_gioi/96-dac-ta-engine-chien-dau-5-slot-the-va-phan-tich.md), [test: chien_dau](test_case/chien_dau.md) |
| **NPC đánh nhau: ai thắng** | Một hàm chung cho mọi trận NPC tính nhanh (người, thú, cả nhóm): sức theo nấc, bộ công pháp, cải mệnh, pháp bảo, đói, bệnh, thương; tỉ lệ thắng khớp với trận tự diễn. Lúc cân nhắc dùng cùng số, theo điều NPC biết về đối thủ. Khớp lại với trận 3D ở 7.6. Tắt: `?atg=0` | không hiện | chính nó | ✅ | `ai_thang.js` | [181](the_gioi/181-dac-ta-chien-dau.md) §3.6, [test: chien_dau](test_case/chien_dau.md) |
| **Khắc hệ, trạng thái xấu** | Khắc kình, choáng, chậm, độc, nội thương… | Màn trận | không | ✅ | `chien.js` | [105](the_gioi/105-chi-so-goc-binh-khi-dot-pha-de-xuat.md) |
| **Ngoại vật trong trận** | Tối đa 4 ô thuốc / vật, tự dùng khi máu dưới ngưỡng | Chuẩn bị trận | riêng | ✅ | `chien.js` | [39](the_gioi/39-thu-cuoi-an-than-bo-phu-chien-dau.md) |
| **Kết trận không lấy mạng** | Bên thua cầu xin, trả giá hoặc chịu chết; bên thắng chọn giết, tha, nhận giá, bắt trói | Hộp thoại sau trận | riêng | ✅ | `ket_tran.js` | [37](the_gioi/37-tu-phap-lap-bang-ke-vi-thon-an.md) |
| **Giao tranh giữa NPC** | Nhiều hiệp; giữa trận tự chọn đánh tiếp, chạy, dùng thuốc, xin tha. Không dùng bộ máy trận của người chơi | Tin tức | riêng | ✅ | `nho.js` | [126](the_gioi/126-npc-song-ke-hoach-opus.md) |
| **Thương tích ba bậc** | Bị thương, trọng thương, đại thương; giảm chỉ số, chữa ở y quán | Thanh trạng thái | riêng | ✅ | `thuong.js` | [36](the_gioi/36-nhan-vat-cho-hoc-thuong-tich-kinh-te-the-luc.md) |
| **Chữa thương, cứu người** | NPC trọng thương phải tìm thầy, không ai chữa thì chết | Tin tức | riêng | ✅ | `chua_thuong.js` | [126](the_gioi/126-npc-song-ke-hoach-opus.md), [test: tuong_tac_npc](test_case/tuong_tac_npc.md) |

## 5. Kinh tế, sinh kế, tài nguyên

| Cơ chế | Làm gì | Người chơi thấy ở | NPC | Tình trạng | File mã | Đặc tả / test |
|---|---|---|---|---|---|---|
| **Giá** | Giá gốc theo dải × loại × màu; mỗi bên nhận loại tiền riêng (bạc hoặc cống hiến) | Mọi cửa hàng | chung | ✅ | `kinh_te.js`, `gia_goc.js`, `gia_chuan.js`, `gia.js` | [36](the_gioi/36-nhan-vat-cho-hoc-thuong-tich-kinh-te-the-luc.md), [150](the_gioi/150-dac-ta-kinh-te-tu-luyen.md) |
| **Kho chợ, cung cầu** | Mỗi nút có kho nguyên liệu; hết hàng thì đắt, đầy thì rẻ | Chợ | chung | ◐ kho nút còn tự sinh, chờ người khai thác thật | `gia_vat.js` | [129](the_gioi/129-binh-canh-thien-tai-dia-bao.md) |
| **Nguồn hàng hiếm, giữ món cần** | Thế lực giữ điểm có món hiếm cử người đi lấy (người được cử tự cân công với nguy), ngân khố trả công. NPC đi hái giữ món hợp 3 nấc tới và món ngộ công pháp đang tu. Đếm «cần dùng» từng món (`KC.canDung`). Tắt `?khh=0` | Chợ (hàng hiếm nhiều hơn) | chung | ✅ số tạm | `khai_hiem.js` | [200](the_gioi/200-thiet-ke-thi-truong.md), [test: kinh_te](test_case/kinh_te_tu_luyen.md) |
| **Mua sỉ, giá hai tầng** | Thế lực giữ nơi mua sỉ từ thị trường; giá sỉ theo cung cầu chung, giá lẻ theo sỉ, mức người đứng đầu đặt, đường và khan tại chỗ; hàng hiếm chia từng vòng; món hiếm vào kho thế lực, người trong môn đổi cống hiến. Tiền phần hàng dân trả về thế lực. Tắt `?ktl=0` | Chợ, cửa hàng | chung | ◐ kho thế lực chưa đem đấu giá, làm thưởng; người chơi chưa thấy trên màn | `kho_the_luc.js` | [200](the_gioi/200-thiet-ke-thi-truong.md), [test: kinh_te](test_case/kinh_te_tu_luyen.md) |
| **Sổ bạc** | Mua hàng, đan: bạc về ngân khố thế lực giữ nơi. Bán hàng và việc công: ngân khố trả, không sinh bạc, giữ lại một tháng chi; ngân khố mỏng thì bảng việc ít suất, thù lao thấp. Quỹ thị trường gom phí lẻ, bù khi thiếu. Bạc người chết về ngân khố. Tắt `?qt=0` | Cửa hàng, bảng việc | chung | ◐ công đi làm, bí tịch, ăn uống, rèn sắt chưa vào sổ | `so_bac.js` | [200](the_gioi/200-thiet-ke-thi-truong.md), [test: kinh_te](test_case/kinh_te_tu_luyen.md) |
| **Kho chung** | Hàng quá trần kệ, hàng dải cao nơi chưa đủ bậc, hàng chợ không nhận vào một kho chung (kỳ trân không vào); đầu tháng chia về kệ nơi thiếu: lấy hàng thừa trong vùng trước, rồi xin kho, thiếu thì theo tỉ lệ cầu. Vùng = đất thế lực; nơi có ít nhất 6 võ giả bậc cao thì kệ mở tới dải 3–5, mỗi món 1 cái. **Giá theo vùng** mỗi tháng theo cầu so kệ (×0,5–4, đi nửa đường mỗi tháng), đường tắc cộng phí chở; **độ thông đường** mỗi nơi (xa thành trấn, thổ phỉ quanh đó, loạn) giảm hàng từ kho về; **người buôn** (thương nhân) chở hàng sang nơi đắt ăn lãi. Bạc chưa đổi. Tắt `?kc=0` | Chợ | chung | ◐ xong T1, T2; chờ quỹ kho (T3), màn chợ (T4) | `kho_chung.js` | [200](the_gioi/200-thiet-ke-thi-truong.md) |
| **Chợ bán theo dải** | Thôn, trấn, sơn môn bán tới dải 2; thành và hắc thị có ít dải 3; dải 4–5 không ra chợ. Món dải cao đem bán thì thế lực mua vào kho bằng quỹ | Tiệm thuốc, ngăn Tu hành | chung | ✅ | `cho_dai.js` | [155](the_gioi/155-dac-ta-tai-nguyen-theo-nac.md) §3.2b, [test: kinh_te_tu_luyen](test_case/kinh_te_tu_luyen.md) |
| **Bảng tài nguyên theo dải** | 156 nguyên liệu đều có công dụng và nguồn trên bản đồ | Rê chuột vào tên vật | chung | ✅ | `tu_hanh.js` | [155](the_gioi/155-dac-ta-tai-nguyen-theo-nac.md) |
| **Thu thập** | Hái thuốc, tìm khoáng, khai mỏ, leo núi. Vùng không cạn hẳn nhưng hái nhiều thì ít; mỏ có trữ lượng | Hành động ở điểm tài nguyên | chung | ✅ | `thu_thap.js`, `data_tai_nguyen_game.js` | [102](the_gioi/102-thu-thap-tai-nguyen-trong-game.md) |
| **Đi săn, thịt** | Thú có số con thật, đi theo bầy, bị săn thì vơi. Yêu thú không ai săn thì tràn sang nơi bên, không vào vùng có trần dải nền thấp hơn nó | Vùng thú | chung | ✅ | `di_san.js`, `san.js` | [131](the_gioi/131-di-san-thit-va-thu-thuong-de-xuat.md) |
| **Ổ yêu thú, bậc của đàn** | Bản thử Đại Dực: 15 ổ, 11 loài. Đàn sinh từ ổ, yếu một bậc mỗi cạnh rời ổ, quá dải của loài thì hết; đông dân, xa ổ thì ít thú. Xuân sinh nhiều, đông lan và tấn công nhiều. Trong vùng yêu thú: vòng ngoài yếu hơn ổ hai bậc, vùng sâu một bậc. Món theo bậc con hạ được: «(non)», tên thường, «(lão)». Điểm săn là nơi đang có đàn thật. Bản đồ đầy đủ vẫn mỗi loài một bậc | Vùng thú, thôn, trấn | chung | ✅ | `o_thu.js`, `di_san.js`, `o_thu.json` | [157](the_gioi/157-dac-ta-yeu-thu.md), [163](the_gioi/163-do-lai-theo-ban-do-7a.md) |
| **Thủ lĩnh, thú vương (đầu ổ)** | Bản thử: con thường, tinh anh, thủ lĩnh, thú vương cách nhau 1 nấc mỗi lớp, thêm hệ số sức. thủ lĩnh sinh từ đàn khi khí thế của ổ đầy (đàn đông thì tăng, bị săn thì giảm), hoặc một tinh anh sống đủ lâu tự lên. Mỗi ổ một con. Ổ bậc 3: thủ lĩnh sống đủ lâu thành thú vương. Ở ổ lâu thì kéo một phần đàn, mỗi tháng một chặng, tới nơi có dân gần nhất và đẩy thú hoạn ở đó; không ai hạ thì về ổ. NPC phải nghe tin, đủ người mới đi săn; hụt thì tháng sau mới thử lại. Người chơi săn ở ổ hoặc ở nơi nó tới. Hạ được thì có nội đan, có thể có vật quý, đàn không lan một thời gian. Tắt `?kht=0`: về lịch cũ 12–24 tháng | Ổ thú, Bản đồ ô, tin tức | chung | ✅ số tạm | `dau_o.js`, `khi_the.js` | [188](the_gioi/188-phan-bo-vat-dac-biet.md) §8b, [test](test_case/thu_linh.md) |
| **Suy diễn dấu thú, Sổ thú** | Bản thử: đứng ở vùng có thú, trả bạc theo dải của ổ. Biết mỗi loài có mấy tinh anh, có thủ lĩnh hay thú vương không, chưa có thì mấy tháng nữa sinh, con đang có ở hướng nào, mấy ô, mấy km, và đánh dấu lên bản đồ. Hỏi lại cùng tháng cùng ô không mất bạc. Sổ thú giữ kết quả và tin đã nghe, ghi biết từ lúc nào | Đạo tu → Sổ thú, nút ở Bản đồ ô | không | ✅ số tạm; tắt `?kht=0` | `khi_the.js`, `ban_do_o.js` | [188](the_gioi/188-phan-bo-vat-dac-biet.md) §8b, [test](test_case/thu_linh.md) |
| **Tổ đội săn** | Rủ tối đa 4 người, chia phần | Vùng thú | chung | ◐ hiếm khi xảy ra | `to_doi.js` | [128](the_gioi/128-ra-soat-npc-song.md) |
| **Ăn uống, mức sống** | Bốn mức ăn; đói thì tu chậm rồi có thể chết; nấc cao cần linh thực; tích cốc đan | Hồ sơ, quán | chung | ✅ | `sinh_ke.js`, `doi.js` | [128](the_gioi/128-ra-soat-npc-song.md) |
| **Lương thực theo vùng** | Lương, thịt, rượu do dân làm ra; thiếu thì có người không mua được | Quán, chợ | chung | ✅ | `luong_thuc.js` | [134](the_gioi/134-ho-dan-theo-canh-gioi-de-xuat.md) |
| **Việc thuê có tên, có suất** | 11 việc theo loại nơi, NPC và người chơi giành chung suất; hết suất thì khuân vác. Tiền kiếm được (việc thuê, đi làm, bán đồ hái săn) hơn 10% mỗi đại cảnh giới, giá cơm không đổi (`GC.heCong`) | Hành động ở nơi | chung | ✅ | `viec_thue.js`, `viec.js` | [test: kinh_te_tu_luyen](test_case/kinh_te_tu_luyen.md) |
| **Việc theo cảnh giới** | Việc trả cao hơn cho người nấc cao | Tiệm, bảng nhiệm vụ | chung | ✅ | `nv_canh.js` | [150](the_gioi/150-dac-ta-kinh-te-tu-luyen.md) |
| **Kiếm bạc khi túng** | Tự cân nhắc làm thuê, săn, hái, đào, bán đồ. **Mức độ cần tiền** 0–1 (`KB.canTien`): thiếu bao nhiêu so với ba tháng cơm + thứ đang nhắm (vật gỡ bình cảnh hoặc phí phòng tu), kẻ tham luôn còn muốn thêm; còn > 0 thì NPC tự cân đi hái, săn, đào, làm thuê (không còn cổng «dưới ba tháng cơm») | (NPC, mô phỏng) | riêng | ✅ | `kiem_bac.js` | [test: kinh_te_tu_luyen](test_case/kinh_te_tu_luyen.md) |
| **Tiền trang** | Gửi lấy lãi, vay có hạn | Trấn, thành | chung | ✅ tiền gửi còn phình | `tien_trang.js` | [128](the_gioi/128-ra-soat-npc-song.md) |
| **Góp vốn** | Góp vào chuyến hàng hoặc điểm khai thác | Thế lực rao kèo | không | ◐ hiếm khi có kèo | `gop_von.js` | [128](the_gioi/128-ra-soat-npc-song.md) |
| **Đấu giá, bảng tìm vật** | Người kẹt bình cảnh treo bảng mua, đồ hiếm đem đấu giá | Huyện nha, tin tức | chung | ✅ | `bang_huyen.js`, `tu_tim.js` | [129](the_gioi/129-binh-canh-thien-tai-dia-bao.md) |
| **Vật quý** | Bản thử Đại Dực: món chính luyện đan căn cốt, vật ngộ tính, món lõi, pháp bảo tốt là từng món một, phẩm Lam, Tím, Vàng, Đỏ. Ra từ thú tinh anh (con càng già càng dễ ra, nhiều tím hơn), thủ lĩnh, thú vương, điểm quý dải 4–5, bí cảnh, cơ duyên lớn; không nguồn nào rơi thẳng viên đan. NPC giữ món thì tự cân nhắc dùng, giữ, nộp kho, bán. Kho thế lực ghi tên từng món, đổi bằng cống hiến; người đứng đầu cân nhắc ban, giữ, bán. Có đấu giá riêng. Trần 300 món. **Món lõi chưa dùng để làm gì (4.4f)** | Đạo tu → Vật quý | chung | ✅ số tạm; tắt `?vq=0` | `vat_quy.js`, `vat_quy.json` | [188](the_gioi/188-phan-bo-vat-dac-biet.md), [test](test_case/vat_quy.md) |
| **Tranh vật quý** | Ai giữ món gì lộ ra qua tin (phẩm càng cao càng dễ lộ). Người biết tin ở gần cân nhắc một cách: xin, mua, đổi, báo thế lực, cướp, rủ người cướp, hoặc thôi. Người giữ giấu, nhờ người hộ, trốn, cho, bán. Thế lực đòi nộp, mua, cử người đi lấy. Người chơi nghe tin thì hỏi mua hoặc đoạt, NPC hỏi mua món của người chơi. **Chưa có NPC xin, đổi với người chơi** | Đạo tu → Vật quý, hộp thoại NPC | chung | ◐ số tạm; tắt `?trq=0` | `tranh_quy.js` | [188](the_gioi/188-phan-bo-vat-dac-biet.md) §6.1, [test](test_case/vat_quy.md) |
| **Hộ vệ** | Thuê người thật đi cùng hoặc đi ngầm | Hộp thoại NPC | chung | ✅ | `ho_ve.js` | [128](the_gioi/128-ra-soat-npc-song.md) |
| **Dân khai thác, nghề, di dân** | Thay kho tự sinh (`155` R2) | — | — | ⬜ | — | [155](the_gioi/155-dac-ta-tai-nguyen-theo-nac.md), [179](the_gioi/179-phan-tich-dong-tien-va-tai-nguyen.md) |

## 6. Chế tác, đan dược, nghề phụ

| Cơ chế | Làm gì | Người chơi thấy ở | NPC | Tình trạng | File mã | Đặc tả / test |
|---|---|---|---|---|---|---|
| **Luyện đan, rèn đúc** | Học công thức, thuê lò, thành bại theo tư chất và đã định sẵn trong tháng (nạp lại rồi rèn lại ra y như cũ). 52 công thức pháp bảo mới đã bán, trừ Ưng Nhãn Châu, Lưu Vân Đai và nhóm hộ thân (chờ hệ trận mới) | Dược Các, tiệm rèn | không (NPC làm qua nghề phụ) | ◐ | `che_tac.js` | [81](the_gioi/81-che-tac-demo.md) |
| **Mua binh khí** | Tiệm rèn bán binh khí theo dải của nơi | Tiệm rèn | không | ✅ | `che_tac.js` | [test: noi_chon](test_case/noi_chon.md) |
| **Họ đan** | Tăng tu, bồi chỉ số, đột phá, hồi phục, tích cốc, tăng sức trong trận; uống nhiều thì nhờn rồi độc | Dược điếm | chung | ✅ | `dan.js` | [130](the_gioi/130-dan-theo-dai-chi-so-npc.md) |
| **Đan đặc biệt** | Ngộ Đạo, Tĩnh Tâm, Bạo Khí, Mê Hồn, Dịch Dung, Truy Tung | Dược điếm | chung | ✅ | `dan2.js` | [134](the_gioi/134-ho-dan-theo-canh-gioi-de-xuat.md) |
| **Nghề phụ** | Y, đan, rèn; năm bậc; học thầy hoặc tự luyện; nhận khách thật | Hồ sơ, hộp thoại | chung | ✅ | `nghe_phu.js` | [127](the_gioi/127-nghe-phu-y-dan-ren.md) |
| **Đan phải luyện** | Đan phá bình cảnh, đan căn cốt, vật ngộ tính luyện từ món chính và phụ liệu; chỉ thú đan (nội đan yêu thú) rơi thẳng. Luyện ở thầy đan, dược điếm (tới dải 3), đan phòng thế lực, hoặc tự luyện ở nơi có lò khi đủ nghề; hỏng thì mất đồ. Một món quý đủ một viên căn cốt, ngộ tính; hàng thường cùng tên phải gom 2–5 món cùng phẩm. Đan giữ phẩm món chính | Đạo tu → mục luyện đan | chung | ✅ số tạm; tắt `?dtu=0` | `dan_tu.js`, `vat_tu_hanh.json` | [188](the_gioi/188-phan-bo-vat-dac-biet.md) §3b, [test](test_case/vat_quy.md) |

## 7. Nơi chốn

| Cơ chế | Làm gì | Người chơi thấy ở | NPC | Tình trạng | File mã | Đặc tả / test |
|---|---|---|---|---|---|---|
| **Hành động theo cờ của nơi** | Việc hiện ra hay khoá theo tình trạng thật của nơi (an ninh, mùa, nghèo giàu…), khai báo bằng dữ liệu | Nút «Hành động ở đây» | một phần | ✅ | `co_dich.js`, `co.js`, `hd_co.js`, `danh_muc.js` | [165](the_gioi/165-hanh-dong-theo-co.md), [test: noi_chon](test_case/noi_chon.md) |
| **Bên trong nơi của thế lực** | Tab các phòng theo loại thế lực; mỗi phòng có việc riêng | Văn phòng thế lực | — | ✅ | `noi_canh.js`, `data_noi_canh.js` | [159](the_gioi/159-dac-ta-dia-diem-ben-trong-va-hanh-dong.md) |
| **Tình hình của nơi** | Phiên chợ, lễ hội, quán hết phòng, chợ thiếu hàng, loạn, đói, cướp đường | Dấu «mới» | chung | ✅ | `tinh_hinh.js` | [165](the_gioi/165-hanh-dong-theo-co.md), [test: noi_chon](test_case/noi_chon.md) |
| **Chính sách (ĐD)** | 7 thanh chính sách và các phe ở 19 nơi, người đứng đầu tự đổi mỗi quý. Đang tác dụng: thuế, trị an, cửa, võ. **Hàng, đối nội, đối ngoại chưa tác dụng** | Thẻ «Nơi này» | chung | ◐ | `chinh_sach.js` | [164](the_gioi/164-dac-ta-the-luc-noi-chon.md), [test: noi_chon](test_case/noi_chon.md) |
| **Việc theo chính sách** | Buôn lậu, giấy thông hành, cải trang ở cửa gắt, kiến nghị cùng dân | Cổng, nha môn | chung | ◐ hàng cấm, cấm vận chưa có | `lao_cs.js` | [165](the_gioi/165-hanh-dong-theo-co.md) |
| **Nhà lao** | Thăm tù, chuộc người, cướp ngục | Nha môn, cơ sở giam | chung | ✅ | `lao_cs.js` | [165](the_gioi/165-hanh-dong-theo-co.md), [test: noi_chon](test_case/noi_chon.md) |
| **Cấp nơi (ĐD)** | Quán, chợ, tiệm có cấp 0–3; chủ nâng hoặc bỏ phí; vắng người thì đóng cửa; có sổ nơi. **Chưa bị thú, cháy, giao tranh phá** | Thẻ «Nơi này» | chung | ◐ | `cap_noi.js` | [176](the_gioi/176-dac-ta-do-sau-noi-chon.md), [test: noi_chon](test_case/noi_chon.md) |
| **Dân, an ninh, đời sống** | Mỗi nút có số dân, an ninh, phồn thịnh, mức kiểm soát | Thẻ «Nơi này», bản đồ | — | ✅ | `dan_so.js` | [148](the_gioi/148-dac-ta-w1-dan-so-so-the-luc.md), [test: the_gioi](test_case/the_gioi.md) |
| **Truyền tống** | Suất mỗi tháng của từng trận, dùng chung | Nơi có trận | chung | ✅ | `hd_co.js` | [152](the_gioi/152-dac-ta-w3-duong-doan-hang.md) |
| **Thành chia khu (ĐD)** | Thành lớn gồm nhiều khu, đổi khu không tốn tinh lực | Cảnh trong thành | — | ✅ giao diện còn thô | `khu.js` | [106](the_gioi/106-ban-thu-dai-duc.md) |
| **Phòng riêng từng đường trong thế lực** | — | — | — | ⬜ | — | [178](the_gioi/178-dac-ta-ben-trong-the-luc-tung-duong.md) |
| **Nơi kín** | Chợ đen, quầy tin (kín 1), mật đạo, lối thoát (kín 2) không tự hiện; người trong nghề, trong phe thì biết sẵn. Nghe đồn thì hiện «Nghe nói có …», tới tìm mới biết thật hay đã đóng; nơi kín 2 chỉ người tin cậy mới chỉ | Nghe ngóng, dò hỏi, mua tin | có: kẻ bị truy nã hỏi ra chỗ giấu, khó bị bắt hơn; kẻ cướp bán đồ ở chợ đen | ✅ chỉ nút Đại Dực | `biet.js`, `noi_kin.js` | [158](the_gioi/158-dac-ta-khu-an-su-kien-dac-thu.md) A1–A2, [test: noi_chon](test_case/noi_chon.md) |

## 8. Bản đồ và di chuyển

| Cơ chế | Làm gì | Người chơi thấy ở | NPC | Tình trạng | File mã | Đặc tả / test |
|---|---|---|---|---|---|---|
| **Bản đồ thế giới** | Phóng to, kéo; 19 vùng, 7 nước; tìm đường ngắn nhất | Bản đồ (M) | — | ✅ | `ban_do_moi.js`, `data_vung.js` | [103](the_gioi/103-ban-do-moi-trong-game.md) |
| **Sương mù** | Nút: chưa biết → nghe đồn → biết → đã tới | Bản đồ | không | ✅ | `suong_mu.js` | [84](the_gioi/84-tab-dia-diem-va-hanh-dong-danh-gia-chatgpt.md) |
| **Đường và phí** | Đường bộ, thuỷ, đèo; thời gian khác nhau, tắc theo mùa; thế lực đặt phí qua đường, lẻn được | Khi đi đường | chung | ✅ | `duong.js` | [152](the_gioi/152-dac-ta-w3-duong-doan-hang.md) |
| **Dải nền theo vùng (ĐD)** | Mỗi vùng có dải nấc: lõi 2–7, trung du 5–11, biên 8–15. Thú không lan vào vùng quá sức vùng đó; việc ở bảng, thú và đồ nhặt ngoài hoang dã nằm trong dải; món dải 4–5 ở dải biên. Không kẹp người có tên, thế lực lớn. **Chưa có nguy trên đường, báo trước (4.3), băng cướp nhỏ** | Bảng nhiệm vụ, ngoài hoang dã | chung | ◐ | `dai_nen.js`, `dai_duc.js` | [172](the_gioi/172-dac-ta-cua-bien-mem.md), [test: noi_chon](test_case/noi_chon.md) |
| **Cổng chặn** | Gác xét người lạ, ẩn thân, truy nã; nói khéo, hối lộ, lẻn, đánh. Chặn cả lúc ra | Hộp thoại ở cổng | riêng | ✅ | `cong_chan.js` | [94](the_gioi/94-cong-chan-kiem-tra-vao-ra.md), [test: tuong_tac_npc](test_case/tuong_tac_npc.md) |
| **Người ở đâu (ĐD)** | Gần nửa NPC có tên ở sơn môn, thế gia, quá nửa là người nhà; thành trấn ít võ giả. Khi cân nhắc dời chỗ ở, nhà thế lực mình có lợi thêm. **Chưa có phân đà, tiến cử** | Gặp ai ở mỗi nơi | — | ◐ | `dai_duc.js`, `di_chuyen.js` | [156](the_gioi/156-dac-ta-the-luc-chieu-sau.md) §3.10b, [test: noi_chon](test_case/noi_chon.md) |
| **NPC đi lại** | Đi học, đi chợ, tìm thù, lánh nạn, về nhà; mất thời gian thật | Thấy họ ở nơi khác | riêng | ✅ | `di_chuyen.js` | [126](the_gioi/126-npc-song-ke-hoach-opus.md) |
| **Lưới ô Đại Dực** | Mỗi cạnh của bản thử là một chuỗi ô 12,5 km (83 × 127 ô) theo địa hình 7a. Thời gian cạnh = tổng ô, vào `DG.hs`, nên người chơi và NPC cùng giờ. Ba nơi dời chỗ đứng để cách nhau ít nhất 4 ô. Có sẵn cách tính giờ từng bước, chưa có đi từng ô. Tắt: `?o=0`; bản đồ đầy đủ không có | (ngầm) | chung | ✅ | `o_ban_do.js`, `o_dd.js` | [173](the_gioi/173-dac-ta-di-chuyen-theo-o.md), [test: the_gioi](test_case/the_gioi.md) |
| **Đi từng ô, sương mù ô** | Bản thử: chạm ô hay nơi thì thấy đường, giờ, điều chặn rồi tự đi; hết tinh lực dừng tại ô, sang tháng đi tiếp. Theo cạnh thì bằng giờ NPC, băng ngoài đường chậm hơn; né sát trạm là lẻn. Thấy 4 ô, ở núi 6 ô. Ở ngoài đường thì khoá việc ở nơi; kẻ truy sát, chủ nợ vẫn lần ra được (4.3). Tắt: `?dio=0` | Bản đồ → «Bản đồ ô» | NPC đi theo cạnh | ✅ | `di_theo_o.js`, `ban_do_o.js` | [173](the_gioi/173-dac-ta-di-chuyen-theo-o.md), [test: the_gioi](test_case/the_gioi.md) |
| **Bản đồ ô vẽ tranh, là bản đồ chính** | Giao diện mới: nút Bản đồ mở bản đồ ô, HUD màn chính đè lên. Trong tầm thấy sáng, đã thấy thì xám nhẹ, chưa thấy phủ xám kín (nơi, đường đã biết vẫn hiện mờ). Nơi chốn vẽ to theo cỡ thế lực (làng khoảng 4×3 ô, kinh thành 8×6, trại 3×2, nơi hoang 2×2), tranh chính diện nhìn từ trên cao (`?noi=cheo`, `?noi=thang`: bộ khác để so); nơi chiếm trọn khổ đất đó (`OBD.vung`): tài nguyên, ổ thú, nơi kín, cửa bí cảnh, thảo dược lẻ chỉ đặt bên ngoài, cách mép khổ 1–3 ô; bấm vào đâu trong khổ đất cũng chọn nơi đó. Trên ô chỉ vẽ người chơi (hình thử, cao một ô rưỡi); người khác là chấm số (viền xanh có người quen, đỏ có kẻ thù). Đầu màn: dải chân dung người quanh đây, bấm để nói chuyện (đang ngoài đường thì chọn ô của họ). Mở ra phóng to sẵn (màn cao khoảng chín ô). «Bản đồ lớn» mở toàn cảnh. Tắt: `?bdo=cu` | Nút Bản đồ | — | ✅ | `ban_do_ve.js`, `ban_do_o.js` | [190](the_gioi/190-dac-ta-giao-dien.md), [test: giao_dien](test_case/giao_dien.md) |
| **Thẻ thông tin ô và vật, icon vật** | Bản thử: rê chuột (chỉ PC) vào ô thì viền ô sáng và hiện thẻ: tên, đất, tài nguyên còn mấy kèm icon, vật quý còn mấy tháng, nguy hiểm, chủ đất, người, tốn bao nhiêu tâm lực để tới. Chỉ nói điều bảng chọn ô đã nói. Túi đồ: vật có icon riêng (96 icon; phần yêu thú chung icon theo bộ phận). Rê vật trong túi: thẻ công dụng, giá, so với món đang dùng; viền ô theo phẩm. Tắt: `?the=0`, `?thevat=0` | Bản đồ ô; Túi đồ | không | ✅ | `the_o.js`, `the_vat.js`, `gd_ngan.js`, `ban_do_o.js` | [194](the_gioi/194-tham-khao-giao-dien-qcbh-taiwu.md) U1–U2, [test: giao_dien](test_case/giao_dien.md) |
| **Bảng Nhiệm vụ** | Góc trái bản đồ (trong nơi thì ẩn): đột phá nấc kế (việc chính, tự có) + nợ tiền trang + việc đã nhận ở bảng treo. Chọn việc thì bản đồ vẽ đường, bảng ghi số ô và tinh lực; đột phá thì mở Đạo tu. Chỉ đọc thứ đang có. Tắt: `?nvb=0` | Bảng «Nhiệm vụ» | không | ✅ | `nhiem_vu_bang.js` | [194](the_gioi/194-tham-khao-giao-dien-qcbh-taiwu.md) U3, [test: giao_dien](test_case/giao_dien.md) |
| **An ninh đường, gặp chuyện** | Bản thử: mỗi đường có mức nguy theo thú, thổ phỉ, an ninh hai đầu, thú hoạn, tính lại mỗi tháng; băng ngoài đường theo vùng, nhiều thú hơn. Đi (ô hay bấm nút) có thể gặp thú, cướp, sức theo dải nền của vùng: đánh, chạy, ẩn, đưa bạc. Đã nghe đồn thì có một dòng báo trước, không chặn. Đường sang nước khác ghi «chưa mở». NPC cân nhắc nguy khi đi xa. Tắt: `?gch=0` | Bản đồ, Bản đồ ô, bảng gặp chuyện | cùng khả năng gặp, giải bằng công thức | ✅ | `gap_chuyen.js` | [172](the_gioi/172-dac-ta-cua-bien-mem.md) §3.3, [test: the_gioi](test_case/the_gioi.md) |
| **Tài nguyên, ổ thú, nơi kín trên ô** | Bản thử: điểm hái, mỏ, ổ thú, lối vào nơi kín, cửa bí cảnh, chỗ đặc biệt có ô riêng ngoài nơi; đi tới thì làm đúng việc như làm ở nơi, giờ đi từ nơi ra được trừ vào công. Thấy ô hoặc nghe chỉ thì mới hiện. Khu ẩn mở trong ván cũng có ô và đường. Tắt: `?och=0` | Bản đồ ô: dấu, chú giải, nút việc | làm qua nơi như cũ | ✅ | `o_chua.js`, `o_ban_do.js`, `ban_do_o.js` | [173](the_gioi/173-dac-ta-di-chuyen-theo-o.md) §4.3, [test: the_gioi](test_case/the_gioi.md) |
| **Tốc độ đi, địa hình nguy hiểm** | Bản thử: giờ mỗi ô = quãng đường × loại đường hoặc địa hình × mức thú ÷ tốc độ người đi (nấc, thân pháp, thú cưỡi); bấm nút, đi ô và NPC cùng công thức. Sa mạc, đầm, sông cần nấc 5, tuyết 8, núi lửa 12: thiếu thì chậm và mất máu, nội lực, trúng độc hoặc trôi đồ; nước sâu cần nấc 16. Đường cái không mất gì. Báo trước hao, chọn đường nhanh hay an toàn. Tắt: `?dhn=0` | Bản đồ ô: dòng dự tính, hai nút đường | cùng giờ đi; đèo hiểm có thể bị thương nhẹ | ✅ | `dia_hinh.js`, `o_ban_do.js`, `di_theo_o.js` | [173](the_gioi/173-dac-ta-di-chuyen-theo-o.md) §4.9, [test: the_gioi](test_case/the_gioi.md) |
| **Yêu thú trên ô** | Bản thử: tinh anh (rút từ đàn đang có; đàn đông thì có nhiều con, sói, lợn, dê tối đa 3) và thủ lĩnh đứng ở ô riêng, thủ lĩnh đã rời ổ có dấu riêng ở nơi đang đi qua; tới ô mới đánh. Hạ tinh anh thì chắc có thêm một nguyên liệu chính của loài. Thú thường không hiện, gặp ngẫu nhiên khi đi theo số thú thật của vùng; vùng không có thú thì không gặp; bạn thấp hơn thú từ 1 nấc thì tỉ lệ ở trần, bằng hoặc cao hơn thì giảm dần. Thú hiếu chiến: đi càng lâu trong khu càng dễ gặp, có trần. Nút «Tìm yêu thú» tốn tinh lực, nấc càng cao càng dễ đuổi kịp. Tắt: `?yto=0` | Bản đồ ô: dấu, nút việc | gặp tinh anh khi săn đàn, tự cân nhắc đánh hay né | ✅ | `yeu_thu_o.js`, `gap_chuyen.js`, `khi_the.js` | [173](the_gioi/173-dac-ta-di-chuyen-theo-o.md) §4.11, [test: the_gioi](test_case/the_gioi.md), [test: thu_linh](test_case/thu_linh.md) |
| **Bãi tài nguyên có tồn** | Vùng dược, địa bảo là bãi ngoài nơi: mọc theo tháng (nơi thú càng mạnh càng nhiều), yêu thú ăn đồ bậc thấp, héo dần; bậc 3 trở lên cần thú đủ mạnh; vật quý mọc hiếm, sống 24 tháng. Đủ 3 vật mới hiện dấu. Hái ở ô: công đi và công hái tính riêng; không còn hái, đào trong nơi. NPC dùng chung tồn. Tắt: `?bai=0` | Bản đồ ô: dấu, thẻ ô | chung | ✅ | `bai.js`, `o_chua.js`, `tools/he/x14` | [193](the_gioi/193-dac-ta-tai-nguyen-tren-o.md) |
| **Hái lẻ, việc ở điểm đặc biệt** | Chỗ hái lẻ ngẫu nhiên đã bỏ (193; còn ở `?bai=0`). Hàn đàm, địa hoả luyện công pháp hợp hệ; thác luyện võ kĩ; cổ thụ tham ngộ; vách đá leo tìm dược liệu; mỏ đào vỉa; mỗi nơi có hạn lượt mỗi tháng. NPC không hái lẻ. Tắt: `?hl=0` | Bản đồ ô: dấu lá, nút việc | không | ✅ | `hai_le.js`, `o_chua.js` | [173](the_gioi/173-dac-ta-di-chuyen-theo-o.md) §4.10, [test: the_gioi](test_case/the_gioi.md) |
| **Thấy người trên ô** | Bản thử: trong tầm nhìn thấy NPC đang đi đường (vị trí theo số giờ đã đi trong kế hoạch tháng), NPC đang săn, hái ở ô quanh nơi, dấu giao chiến khi đánh thú, dấu chân đàn đã lan hoặc nơi có thú hoạn, cờ sơn trại (nơi có từ 5 thổ phỉ). Đuổi theo, chặn đường, đi cùng; tới ô thì gặp đúng người, nói chuyện, biếu, ra tay như ở nơi; nhập đội săn rồi săn chung. Người đang ở ngoài đường thì không hiện trong nơi. Chỉ tính để vẽ, không đổi chỗ thật. Chưa có đoàn hàng, vùng chiến. Tắt: `?tgo=0` | Bản đồ ô: hình người, nút «Đuổi theo», «Gặp», «Đi cùng», «Nhập đội săn» | có vị trí thật theo giờ | ✅ | `the_gioi_o.js`, `ban_do_o.js` | [173](the_gioi/173-dac-ta-di-chuyen-theo-o.md) §4.5, [test: the_gioi](test_case/the_gioi.md) |
| **NPC đi lối tắt** | Bản thử: cạnh nào băng đồng nhanh hơn đường từ 2 % thì NPC cũng có lối đó, theo nấc và tháng; cân nhắc giờ đỡ được với nguy thêm (thú, địa hình của chính lối đó). Vẫn trả phí trạm như đi đường. Hiện chỉ có ở ba cạnh. Tắt: `?tgo=0` | Bản đồ ô: người đi ngoài đường | `CN` hành động `di_tat` | ✅ | `the_gioi_o.js`, `gap_chuyen.js`, `dia_hinh.js`, `nhu_cau.js` | [173](the_gioi/173-dac-ta-di-chuyen-theo-o.md) §4.5 |
| **Thương hội, tiêu cục chở hàng thật** | — | — | — | ⬜ | — | [180](the_gioi/180-dac-ta-thuong-hoi-tieu-cuc.md) |

## 9. Thế lực

| Cơ chế | Làm gì | Người chơi thấy ở | NPC | Tình trạng | File mã | Đặc tả / test |
|---|---|---|---|---|---|---|
| **Gia nhập, thăng cấp** | Cấp 7 → 4, chọn vai trò, uy tín, lương tháng, nhiệm vụ môn. **Cấp 3 trở lên người chơi chưa lên được** | Văn phòng thế lực | riêng | ◐ | `the_luc_cv.js` | [20](the_gioi/20-giai-doan-1-thanh-vien.md) |
| **Sở hữu nơi chốn** | Ba lớp: hành chính, chi phối, hiện diện | Thẻ «Nơi này» | — | ◐ đổi chủ chưa làm | `so_huu.js` | [147](the_gioi/147-dac-ta-w0-so-huu.md) |
| **Ngân khố, nhân lực** | Thu từ dân và điểm tài nguyên, trả lương; thiếu tiền thì rút dần | Bảng thế lực | — | ✅ | `so_tl.js` | [148](the_gioi/148-dac-ta-w1-dan-so-so-the-luc.md), [test: the_gioi](test_case/the_gioi.md) |
| **Thế lực tự quyết** | Cân nhắc thuế, tuyển người, tuần tra, giành điểm, vay, cắt chi. Người quyết là nếp thế lực 60 % trộn tính cách người đứng đầu 40 %; việc đẩy mục tiêu dài hạn thì được cộng thêm, không ép. Đổi mức phát vật thì giữ ít nhất 6 tháng | Tin tức | — | ✅ | `tl_quyet.js` | [149](the_gioi/149-dac-ta-w2-the-luc-can-nhac.md), [156](the_gioi/156-dac-ta-the-luc-chieu-sau.md), [test: the_gioi](test_case/the_gioi.md) |
| **Kho vật tu hành** | Dải 1–2 mua đủ, dải 3 có hạn mức, dải 4 chỉ từ điểm đang giữ; có suất mỗi tháng, trả bằng cống hiến | Bảng thế lực, Đạo tu | chung | ◐ triều cống, cướp, bí cảnh chưa vào kho; chưa chia theo phân đà | `tl_quyet.js` | [155](the_gioi/155-dac-ta-tai-nguyen-theo-nac.md), [test: kinh_te_tu_luyen](test_case/kinh_te_tu_luyen.md) |
| **Quan hệ giữa thế lực** | Điểm gốc cộng lệch theo việc người hai bên làm và quan hệ hai người đứng đầu. Có cặp kình địch, đồng minh, nợ cũ truyền đời, mỗi cặp một lý do | Bảng thế lực | — | ✅ | `the_luc_qh.js` | [126](the_gioi/126-npc-song-ke-hoach-opus.md) |
| **Nếp, mục tiêu, chủ tu của thế lực** | Mỗi thế lực có 2–3 nét tính cách cố định, mục tiêu dài hạn (thế lực gốc một chính một phụ, thế lực nhỏ một), 1–4 hệ chủ tu theo độ lớn; vài thế lực nhỏ phụ thuộc thế lực lớn. Thế lực dùng nếp và mục tiêu khi tự quyết. **Người chơi chưa thấy trong game; chủ tu chưa dùng (3.8)** | — | — | ◐ | `nep_tl.js`, `the_luc_nep.json` | [156](the_gioi/156-dac-ta-the-luc-chieu-sau.md), [bảng 187](the_gioi/187-nep-muc-tieu-the-luc-bang.md), [test: the_gioi](test_case/the_gioi.md) |
| **Cống nạp** | Thế lực phụ thuộc nộp 10 % thu mỗi tháng cho thế lực chủ, bạc thật. Thiếu thì ghi nợ, dư thì trả dần; nợ quá ba tháng cống thì hai bên xấu đi. Bản thử Đại Dực chỉ có một cặp. Chưa có vào, ra phụ thuộc, cắt cống (5.1 trở đi, `168`) | — | — | ◐ | `so_tl.js` | [156](the_gioi/156-dac-ta-the-luc-chieu-sau.md) §3.7, [test: the_gioi](test_case/the_gioi.md) |
| **Người đứng đầu, cán bộ** | Mọi thế lực đặt trụ sở ở Đại Dực có người đứng đầu thật để gặp, thế lực gốc có thêm ít nhất ba cán bộ. Khó chết: thú, việc thuê, tai nạn bí cảnh chỉ làm đại thương một tháng; vẫn chết khi có người giết thật, đói, tuổi già. Thế lực nhỏ mất người đứng đầu thì người giỏi nhất lên thay | — | — | ✅ chỉ bản thử Đại Dực | `nguoi_dau.js`, `dai_duc.js` | [156](the_gioi/156-dac-ta-the-luc-chieu-sau.md) F4, [test: the_gioi](test_case/the_gioi.md) |
| **Đòi nợ, trả đũa** | Người bị hại thì thế lực ghi nợ, đòi bồi thường hoặc trả đũa; áp cả lên người chơi | Người tới đòi | chung | ✅ | `tra_dua.js`, `the_luc_them.js` | [128](the_gioi/128-ra-soat-npc-song.md) |
| **Truy nã, giữ điểm tài nguyên** | Treo thưởng; người ngoài tới lấy phải nộp phần | Nha môn, điểm tài nguyên | chung | ✅ | `the_luc_them.js` | [128](the_gioi/128-ra-soat-npc-song.md) |
| **Tranh chức, kế vị** | Ghế trống thì tranh bằng tỉ thí hoặc tiến cử, có thể chơi xấu; người chết thì chuỗi kế vị | Tin tức | riêng | ✅ | `tranh_chuc.js`, `vong_doi.js` | [128](the_gioi/128-ra-soat-npc-song.md), [37](the_gioi/37-tu-phap-lap-bang-ke-vi-thon-an.md) |
| **Bảng nhiệm vụ** | Thanh trừng yêu thú (sinh ổ thật), treo thưởng bắt / giết, kiếm nguyên liệu | Bảng nhiệm vụ | chung | ✅ | `nhiem_vu.js` | [40](the_gioi/40-he-thong-nhiem-vu.md) |
| **Nếp, mục tiêu, cống nạp, tranh địa bàn, đổi chủ** | Đợt 3 và 5 | — | — | ⬜ | — | [156](the_gioi/156-dac-ta-the-luc-chieu-sau.md), [168](the_gioi/168-dac-ta-w5-xung-dot-doi-chu.md) |
| **Thế lực đổi mục tiêu** | Đạt mục tiêu, hoặc mười năm không tiến được, thì thủ lĩnh cân nhắc mục tiêu mới. Người ngoài chỉ nghe đồn, có thể sai; thành viên biết đúng | Nghe ngóng, dò tin | có | ✅ | `so_tay.js`, `nep_tl.js` | [156](the_gioi/156-dac-ta-the-luc-chieu-sau.md) F3, [test: so_tay](test_case/so_tay.md) |

## 10. NPC tự sống

| Cơ chế | Làm gì | Người chơi thấy ở | NPC | Tình trạng | File mã | Đặc tả / test |
|---|---|---|---|---|---|---|
| **Lõi cân nhắc (CN)** | Mọi quyết định so lợi với hại theo tính cách, quy ra bạc; khoảng 150 hành động đang khai báo | (ngầm) | — | ✅ | `can_nhac.js`, `cn_danh_muc.js`, `cn_gd.js` | [139](the_gioi/139-ra-soat-luat-va-can-nhac.md) |
| **Nhu cầu và kế hoạch tháng** | Nghèo, đói, bị thương, sợ chết già… đẩy thành việc phải làm; có chuyện thì lập lại kế hoạch | Thấy họ làm gì, ở đâu | riêng | ✅ | `nhu_cau.js`, `chon.js`, `cham_ke.js`, `npc_hq.js` | [104](the_gioi/104-nhu-cau-npc-de-xuat.md), [76](the_gioi/76-hanh-dong-cong-thuc-tag.md) |
| **Sổ chỗ** | Biết ai ở đâu giờ nào; hai người chỉ gặp khi trùng nơi và trùng giờ | (ngầm) | riêng | ✅ | `so_cho.js` | [137](the_gioi/137-so-cho-gap-nhau-theo-gio.md) |
| **NPC tu luyện, đột phá** | Cùng luật tu với người chơi, tự học công pháp | Thẻ NPC | chung | ✅ | `npc_hq.js`, `tu_hanh.js` | [77](the_gioi/77-npc-phat-trien.md), [test: tu_hanh](test_case/tu_hanh.md) |
| **Tự tìm vật bình cảnh** | Khi mọi thanh tu hành đều kẹt: mua ở chợ nếu rẻ hơn tiệm, hái, săn, cướp có chủ đích, đấu giá, nhờ luyện; vật vào đúng thanh đang kẹt; mua nguyên liệu thì tính cả phí luyện | Tin tức | riêng | ✅ | `binh_canh.js`, `tu_tim.js` | [129](the_gioi/129-binh-canh-thien-tai-dia-bao.md) |
| **Chí hướng** | Mỗi người một chí hướng chính, tối đa hai phụ: báo thù, cầu đạo, làm giàu, hành hiệp… | Thẻ NPC | — | ✅ | `chi_huong.js` | [128](the_gioi/128-ra-soat-npc-song.md) |
| **Tà đạo, sát khí** | Giết người hút tu vi, cướp đoạt; chính phái hợp nhau đi trừ | Tin tức, nhìn thấu | chung | ✅ | `ta_dao.js` | [128](the_gioi/128-ra-soat-npc-song.md) |
| **Đoàn đi bí cảnh** | Rủ nhau tối đa 4 người, chia vật | Cửa bí cảnh | chung | ◐ hiếm khi đi | `doan.js` | [126](the_gioi/126-npc-song-ke-hoach-opus.md) |
| **Sổ sự** | Ghi chuyện của NPC, nối chuỗi nguyên nhân | (ngầm) | — | ✅ | `su.js` | [126](the_gioi/126-npc-song-ke-hoach-opus.md) |
| **Tầng NPC nông** | NPC xa chạy thưa hơn cho nhẹ. Bản thử, **đang tắt** (`?tang=1`) | (ngầm) | — | ◐ | `tang_npc.js` | [126](the_gioi/126-npc-song-ke-hoach-opus.md) |
| **Tìm cách qua bình cảnh** | NPC kẹt bình cảnh công pháp tự cân nhắc: đi săn, tìm thầy hay đồng môn, tới nơi hợp hệ, đi chợ xa mua món ngộ; không cách nào đáng thì mài tiếp. Kho thế lực đặt mua thêm món hợp chủ tu | Người chơi đổi món ngộ ở kho trong ngăn Kĩ năng | có | ✅ | `tim_ngo.js` | [177](the_gioi/177-dac-ta-binh-canh-cong-phap.md) CP2, [test: tu_hanh](test_case/tu_hanh.md) |

## 11. Quan hệ và nhân mạch

| Cơ chế | Làm gì | Người chơi thấy ở | NPC | Tình trạng | File mã | Đặc tả / test |
|---|---|---|---|---|---|---|
| **Quan hệ từng cặp NPC** | Hảo cảm, thù, độ quen riêng mỗi chiều; độ hợp theo thế lực, tính cách, thân phận | Thẻ NPC | — | ✅ | `quan_he.js` | [76](the_gioi/76-hanh-dong-cong-thuc-tag.md), [test: tuong_tac_npc](test_case/tuong_tac_npc.md) |
| **Tầng quan hệ với người chơi** | Xa lạ → quen → bạn → hảo hữu → tri kỷ; có ân, có oán, phản bội, hoá giải | Thẻ NPC, Hồ sơ → Quan hệ | không | ✅ | `tang_qh.js` | [80](the_gioi/80-tang-quan-he-danh-vong.md) |
| **Quen khác với biết** | Tiếp xúc nhiều mới rõ tính cách; nghe kể có thể sai | Thẻ NPC | chung | ✅ | `biet.js` | [29](the_gioi/29-tinh-cach-kiem-tra.md) |
| **Kết nghĩa, bái sư, đạo lữ, xin bạc** | Có điều kiện, có lễ; thỉnh giáo thầy | Hộp thoại NPC | riêng | ✅ mị lực khởi đầu thấp nên cưới rất muộn | `nhan_mach.js` | [82](the_gioi/82-ket-nghia-danh-vong-uy-tin.md) |
| **Thầy trò giữa NPC, truyền công** | Thu trò, truyền công, để lại di vật cho trò thân nhất | Tin tức | riêng | ✅ | `truyen_thu.js` | [128](the_gioi/128-ra-soat-npc-song.md) |
| **Chỉ điểm giữa NPC** | Người giỏi dạy người thân | (ngầm) | riêng | ✅ | `chi_diem_npc.js` | [132](the_gioi/132-gia-dinh-gia-dinh-nhan.md) |
| **Người giỏi thu hút người khác** | Kẻ mạnh được xin bái sư, làm thân, hoặc bị ganh | Tin tức | riêng | ✅ | `suc_hut.js` | [128](the_gioi/128-ra-soat-npc-song.md) |
| **NPC tìm tới người chơi** | Trò chuyện, biếu quà, rủ rượu, tỉ thí, cảnh báo, giới thiệu, nói xấu | Hộp thoại | — | ✅ | `tim_den.js`, `hen.js` | [138](the_gioi/138-tien-do-quan-he-npc.md) |
| **Người quen nhờ vả** | Xin ở nhờ, xin làm hầu, vay bạc, đáp ơn | Hộp thoại | — | ✅ | `nguoi_quen.js` | [138](the_gioi/138-tien-do-quan-he-npc.md) |
| **NPC nhờ người chơi** | Đánh hộ, kiếm nguyên liệu, rủ đi săn | Sổ thiên cơ → Việc | — | ✅ | `nho_toi.js` | [128](the_gioi/128-ra-soat-npc-song.md) |
| **Nhờ và thuê giữa NPC** | Tự làm, nhờ bạn, thuê người, treo bảng; có cọc, có nợ ơn | Tin tức | riêng | ✅ | `nho.js` | [126](the_gioi/126-npc-song-ke-hoach-opus.md) |

## 12. Tình cảm, gia đình, nhà cửa

| Cơ chế | Làm gì | Người chơi thấy ở | NPC | Tình trạng | File mã | Đặc tả / test |
|---|---|---|---|---|---|---|
| **Gia phả** | Khoảng 1/3 NPC có người thân từ đầu ván; người mất vẫn trong gia phả | Hồ sơ → Gia phả | chung | ✅ | `gia_dinh.js` | [132](the_gioi/132-gia-dinh-gia-dinh-nhan.md), [test: tuong_tac_npc](test_case/tuong_tac_npc.md) |
| **Yêu, cưới, sinh con** | Gặp nhau thật mới thành đôi, cưới rồi mới có con | Hộp thoại, tin tức | chung | ✅ | `yeu_doi.js`, `quan_he_nha.js` | [137](the_gioi/137-so-cho-gap-nhau-theo-gio.md), [132](the_gioi/132-gia-dinh-gia-dinh-nhan.md) |
| **Con nhỏ** | Chỉ là bản ghi, không ai nhắm tới được; đủ 18 tuổi mới thành người thật | Gia phả | chung | ✅ | `tre_nho.js` | [132](the_gioi/132-gia-dinh-gia-dinh-nhan.md) |
| **Hẹn gặp** | Hẹn nơi và tháng; lỡ hẹn thì giận | Hộp thoại | chung | ✅ | `hen_nc.js` | [137](the_gioi/137-so-cho-gap-nhau-theo-gio.md) |
| **Gia đình xấu đi** | Ghen, cãi vã, bỏ nhau, ép cưới, từ mặt | Tin tức | chung | ✅ | `gd_xau.js` | [132](the_gioi/132-gia-dinh-gia-dinh-nhan.md) |
| **Thù và ơn kéo theo gia đình** | Hại một người thì cả nhà ghi thù | Thẻ NPC | riêng | ✅ | `gia_pha_keo.js` | [132](the_gioi/132-gia-dinh-gia-dinh-nhan.md) |
| **Nhà cửa** | Mua, nâng, bán nhà; kho lương và bạc; xưởng, nhà trọ, phòng gác, gia đinh | Làm ở địa điểm (nhà mình, chợ, quán trọ); xem và quản người ở Hồ sơ → Nhà | chung | ✅ | `nha_cua.js`, `nha_h2.js`, `nha_so.js`, `nha_ngoai.js` (ui: bảng việc nhà ở địa điểm) | [132](the_gioi/132-gia-dinh-gia-dinh-nhan.md), [135](the_gioi/135-nha-cua-kinh-te-quan-he.md) |
| Việc ở địa điểm, không ở menu | Nút của tab «Đạo tu» cần tới nơi (mua vật, đan, bảng tìm mua, đấu giá, đổi cống hiến, đi hái / săn, luyện nghề, mức ăn, góp vốn, tiền trang, phòng tu) mở ở địa điểm trên bản đồ; tĩnh toạ, chọn thanh, luyện hoá, phá quan làm ở nhà (không có nhà thì quán trọ); «Đạo tu» nằm trong menu Nhân vật, chỉ để xem; bỏ «Cách tu ở đây» | `viec_ngoai.js` |
| Hỏi xác nhận, bảng kết quả | Việc hệ trọng hoặc tốn ≥ 100 bạc / 20 % số bạc (tạm), sang tháng khi còn nửa tinh lực: hỏi Đồng ý / Thôi; việc làm đổi bạc, tinh lực, đồ, tiến độ thì hiện bảng «Kết quả» | `xac_nhan.js` |
| Sổ thiên cơ tách ra (giao diện mới) | Nút «Nhật ký» mở Nhật ký + Tin tức; «Việc đã làm», «Sổ tay» là mục của menu chính; bỏ nút «Hệ thống», Mô phỏng có nút riêng; Nhật ký luôn mở được | `gd_ngan.js`, `ngan_keo.js`, `hud_qc.js` |
| Bảng tuyển gia đinh (treo bảng, không thuê ngay) | Chủ (người chơi / NPC) treo vai + mức công ×1–2; sang tháng người quanh đó tự cân nhắc (CN `xin_viec_nha_*`: công theo độ túng, mất 30 % tinh lực (người đang tu tính ×`giaTu`), đổi chỗ ở, rủi ro, ngại đứng dưới người thấp đại cảnh giới) và nộp đơn kèm giá mong muốn (mặc cả: người tham thách giá, quá 1,5× giá treo thì không nộp), mỗi người một nơi; chủ chọn, trả đúng giá đòi. NPC không ai xin thì tăng công, quá 6 tháng gỡ. Người chơi cũng ghi tên vào bảng nhà NPC. Tắt `?bang=0` | `thue_bang.js` |
| **Vườn dược, người hầu** | Trồng theo ô, bán chợ hoặc luyện đan; sai hầu đi hái | Ở nhà: màn «Cơ nghiệp» (thẻ ô đất, người làm) | chung | ✅ | `vuon.js`, `co_nghiep.js` | [132](the_gioi/132-gia-dinh-gia-dinh-nhan.md) |
| **Quỹ nhà, quyền gia chủ** | Con lớn góp tiền; việc lớn do gia chủ quyết | Bảng nhà | chung | ✅ | `quy_gia_dinh.js`, `quyen_nha.js` | [132](the_gioi/132-gia-dinh-gia-dinh-nhan.md) |
| **Đến nhà nhau** | Mời cơm, ở nhờ; khách có thể trộm | Bảng nhà | riêng | ✅ | `nha_den.js` | [138](the_gioi/138-tien-do-quan-he-npc.md) |
| **Cạnh tranh kinh doanh** | Chủ cơ sở cùng loại hợp tác hoặc chèn ép nhau | Tin tức | chung | ✅ | `canh_tranh.js` | [132](the_gioi/132-gia-dinh-gia-dinh-nhan.md) |

## 13. Thù hận, truy sát, tội phạm

| Cơ chế | Làm gì | Người chơi thấy ở | NPC | Tình trạng | File mã | Đặc tả / test |
|---|---|---|---|---|---|---|
| **Bị chú ý** | Mạnh lên nhanh, giàu, lộ công pháp thì có người để ý, thèm muốn, nghi ngờ | Sổ thiên cơ | không | ✅ | `chu_y.js`, `an_y.js` | [78](the_gioi/78-thu-liem-the-hien-thuc-luc.md) |
| **Truy sát người chơi** | Rò xét, đòi bảo kê, vu oan, chặn đường, cướp, bỏ độc, thích khách; né nhiều lần thì leo thang | Hộp thoại chặn đường | không | ✅ | `truy_sat.js` | [test: CAN-TEST-TU-DUET](test_case/CAN-TEST-TU-DUET.md) |
| **NPC gây chuyện với nhau** | Trộm, thách đấu, mưu hại, hãm hại, chế giễu, hoà giải, giúp đỡ | Tin tức, nhờ phân xử | riêng | ✅ | `xa_hoi.js` | [126](the_gioi/126-npc-song-ke-hoach-opus.md) |
| **Cân hậu quả** | Nín, giảng hoà, bồi thường, kiện, trả thù, lánh đi | (ngầm) | riêng | ✅ | `hau_qua.js` | [126](the_gioi/126-npc-song-ke-hoach-opus.md) |
| **Báo thù** | Người thân nạn nhân theo đuổi tới 24 tháng, yếu thì tu luyện chờ | Tin tức | riêng | ✅ | `bao_thu.js` | [126](the_gioi/126-npc-song-ke-hoach-opus.md) |
| **Bắt cóc, chuộc** | Theo dõi, bắt, đòi tiền người thân, có thể giải cứu | Tin tức | riêng | ✅ | `bat_coc.js` | [126](the_gioi/126-npc-song-ke-hoach-opus.md) |
| **Bị giam** | Người chơi hoặc NPC phạm tội bị bắt; trong lúc giam không ai tới gây sự | Nha môn | chung | ✅ | `vong_doi.js`, `xa_hoi.js` | [37](the_gioi/37-tu-phap-lap-bang-ke-vi-thon-an.md), [test: CAN-TEST-TU-DUET](test_case/CAN-TEST-TU-DUET.md) |
| **Cướp vật** | Ai có món quý mà lộ tin thì bị nhắm (vật quý giữa NPC: xem «Tranh vật quý») | Tin tức, hộp thoại | chung | ✅ | `tranh_doat.js` | [70](the_gioi/70-su-kien-van-hanh-the-gioi.md) |

## 14. Tin tức và danh tiếng

| Cơ chế | Làm gì | Người chơi thấy ở | NPC | Tình trạng | File mã | Đặc tả / test |
|---|---|---|---|---|---|---|
| **Tin lan theo người** | Không ai tự nhiên biết: tận mắt, nghe kể, mua tin; có trễ, có sai | Sổ thiên cơ → Tin tức | chung | ✅ | `tin_lan.js`, `tin_npc.js` | [70](the_gioi/70-su-kien-van-hanh-the-gioi.md) |
| **Danh vọng** | Độ nổi tiếng, tăng theo số người biết chuyện; tách khỏi thiện ác | Hồ sơ → Danh tiếng | không | ✅ | `danh_vong.js` | [80](the_gioi/80-tang-quan-he-danh-vong.md) |
| **Sổ biết chung, độ kín, sổ tay** | Đợt 3 | — | — | ⬜ | — | [158](the_gioi/158-dac-ta-khu-an-su-kien-dac-thu.md), [169](the_gioi/169-dac-ta-w6-nguoi-choi-quan-ly-so-tay.md) |
| **Sổ tay, điều đã biết, lọc tin** | Sổ thiên cơ có ngăn Sổ tay: nơi, thế lực (nếp, mục tiêu đã nghe), bãi săn, người; mỗi dòng ghi nghe từ đâu, tháng nào, tin sai bị gạch. Cảnh giới và công pháp của người khác chỉ hiện khi đã biết (đủ quen, giao thủ, dò hỏi; lời kể có thể nhầm) | Mở Sổ thiên cơ; tab Tin tức lọc theo người quen, thế lực, nơi mình ở | — | ✅ | `so_tay.js`, `ngan_keo.js` | [169](the_gioi/169-dac-ta-w6-nguoi-choi-quan-ly-so-tay.md) §3.5, [test: so_tay](test_case/so_tay.md) |

## 15. Sự kiện, cơ duyên, bí cảnh, cốt truyện

| Cơ chế | Làm gì | Người chơi thấy ở | NPC | Tình trạng | File mã | Đặc tả / test |
|---|---|---|---|---|---|---|
| **Sự kiện theo nơi** | Lựa chọn, nộp vật, đánh, đi tới, chờ, mở khu mới; để lại dấu ấn, kí ức. Mỗi nơi mỗi tháng chỉ thử một lần. **Chưa do thế giới hay NPC gây ra** | Hộp thoại sự kiện | không | ◐ | `demo.js`, `xs_su_kien.js` | [55](the_gioi/55-quy-tac-su-kien.md), [test: chien_dau](test_case/chien_dau.md) |
| **Cơ duyên** | Không lặp lại; NPC có thể lấy trước | Nơi hiểm | chung | ✅ | `co_duyen.js` | [77](the_gioi/77-npc-phat-trien.md) |
| **Đối thủ sinh từ cơ duyên** | Người thật quanh đó chặn cướp khi bạn vừa xong cơ duyên | Hộp thoại | — | ✅ | `sinh_vai.js` | [104](the_gioi/104-nhu-cau-npc-de-xuat.md) |
| **Bí cảnh định kỳ** | Có tin → giữ suất, khiêu chiến giành suất → vào ba tầng → đóng cửa. Bên trong chưa có bản đồ riêng | Cửa bí cảnh | chung | ◐ | `bi_canh.js` | [70](the_gioi/70-su-kien-van-hanh-the-gioi.md) |
| **Tuyến Thiên Cơ (ĐD)** | Dẫn dắt người chơi: 5 chương, mở theo cảnh giới (nấc 2, 2, 4, 6, 8) | Bảng mục tiêu, nút ◆ | không | ◐ truyện mới tới nấc 8 | `dan_dat.js` | [112](the_gioi/112-thien-co-tuyen-dan-dat-nguoi-choi.md) |
| **Khung sự kiện sinh từ áp lực** | Thế giới tự sinh chuyện khi căng lâu: người đứng đầu chết → tang lễ → tranh ghế; thiếu tiền, rời rạc, ghế trống lâu → chia phe nội loạn; đói, thuế nặng, loạn → dân bỏ sang nơi kề. Có trần mỗi năm, hồi chờ, trần độ sâu chuỗi. Hậu quả vào đoàn kết, quỹ, nhân lực, an ninh, dân. **Chưa có đại hội (E2), giao tranh (E3)** | Phố chính lúc có chuyện: viếng, ủng hộ người tranh ghế, theo phe hoặc hoà giải, phát gạo hoặc đưa dân đi; thẻ «Nơi này», tin đồn | chung, tự cân nhắc | ◐ | `su_kien_tg.js`, `dan_so.js` | [154](the_gioi/154-dac-ta-khung-su-kien-ap-luc.md), [test: the_gioi](test_case/the_gioi.md) |
| **Thú hoạn (ĐD)** | Nơi bị thú tấn công nhiều trong ba tháng, hoặc đàn quanh đó quá đông, thì có dấu hiệu rồi thành thú hoạn: an ninh và thu giảm, nhà cửa có thể bị phá, dân dễ bỏ đi. Chủ nơi mỗi tháng tự cân nhắc cử người tiễu, treo thưởng hay mặc kệ (theo tính người đứng đầu, thanh trị an, võ và quỹ). Thưởng trả theo con, ai hạ cũng được. **Chưa có chiếm nơi nhân lúc dân bỏ đi** | Phố chính lúc thú hoạn, «Chuyện thú hoạn»: đánh thú lấy thưởng, dựng rào, bán thuốc | chung, tự cân nhắc | ✅ số tạm | `thu_hoan.js`, `su_kien_tg.js`, `di_san.js` | [157](the_gioi/157-dac-ta-yeu-thu.md), [test: the_gioi](test_case/the_gioi.md) |
| **Thiên tai (ĐD)** | Lũ, hạn, dịch đánh vào một vùng, theo mùa và địa hình; dịch hay đến sau lũ. Có dấu hiệu → cao điểm ba tháng → lắng. Mùa màng kém nên giá ăn dễ tăng, thu và đời sống giảm, lũ làm hỏng nhà, dịch làm người ốm, dân dễ bỏ đi. Chủ nơi tự cân nhắc có cứu tế không; NPC có của tự cân nhắc góp tiền; càng được cứu thì càng đỡ. **Chưa có thổ phỉ nổi lên vì đói** | Phố chính «Cứu tế thiên tai»: phát gạo, góp sức; y quán «Cứu chữa khi dịch bệnh» | chung, tự cân nhắc | ✅ số tạm | `thien_tai.js`, `su_kien_tg.js`, `luong_thuc.js` | [70](the_gioi/70-su-kien-van-hanh-the-gioi.md), [154](the_gioi/154-dac-ta-khung-su-kien-ap-luc.md), [test: the_gioi](test_case/the_gioi.md) |
| **Sự kiện viết sẵn đọc tình hình** | Các sự kiện nhiều bước, cơ duyên lặp lại và chuỗi chung nhìn nơi đó và thế lực đang ra sao: hợp thì dễ gặp hơn (việc nội bộ khi thế lực thiếu tiền, rời rạc; trộm cướp khi loạn; mưa xuân mùa xuân), trái hẳn thì không ra (cứu thiên tai lúc yên lành). Sự kiện một lần, đặc biệt, đỉnh cao, viết tay, chuỗi chỉ khó gặp hơn, không bị khoá. Làm xong thì đổi an ninh nơi đó, đoàn kết thế lực, quan hệ hai thế lực, đỡ thiên tai, bớt thú; dấu theo cách người chơi xử, bỏ dở thì không đổi. **Bản đồ đầy đủ chưa có thiên tai, ổ thú, chính sách nơi nên các luật dựa vào đó chưa chạy** | Gặp sự kiện như thường; không có nút riêng | chung: NPC theo cơ duyên một lần cũng nhân hệ số này | ✅ số tạm | `tinh_hinh_sk.js`, `su_kien_tinh_hinh.json`, `co_dich.js` | [154](the_gioi/154-dac-ta-khung-su-kien-ap-luc.md), [test: the_gioi](test_case/the_gioi.md) |
| **Cốt truyện nhỏ** | Đợt 3 và sau | — | — | ⬜ | — | [170](the_gioi/170-dac-ta-cot-truyen-nho.md) |

## 16. Mô phỏng (Sổ thiên cơ)

| Cơ chế | Làm gì | Người chơi thấy ở | NPC | Tình trạng | File mã | Đặc tả / test |
|---|---|---|---|---|---|---|
| **Mô phỏng tương lai** | Nghe trước 1, 2, 2, 4, 6 tháng theo đại cảnh giới trên bản sao thế giới, mỗi tháng một lần, trả bạc và tinh lực; thực tại không đổi. Tháng đầu đúng như sẽ xảy ra nếu không can thiệp, từ tháng thứ hai lệch dần. Gặp lựa chọn lớn thì dừng hỏi | Mô phỏng (T) | không | ✅ | `mo_phong.js`, `sinh_hoat.js` | [31](the_gioi/31-mo-phong-theo-tag.md), [test: mo_phong](test_case/mo_phong.md) |
| **Nhận thưởng** | Chọn một phần thưởng, rồi hấp thụ dần vào người thật | Mô phỏng (T), nơi tu | không | ✅ | `hap_thu.js` | [77](the_gioi/77-npc-phat-trien.md) |
| **Tự lo thân** | Hết bạc thì đi làm, kẹt cảnh giới thì tự gỡ; có công tắc tự quyết theo tính cách | Mô phỏng (T) | không | ✅ | `mp_song.js` | [test: tu_hanh](test_case/tu_hanh.md) |

## 17. Giao diện và lời

| Cơ chế | Làm gì | Người chơi thấy ở | NPC | Tình trạng | File mã | Đặc tả / test |
|---|---|---|---|---|---|---|
| **Khung point & click** | Cảnh khu, cảnh trong nhà, ngăn kéo, phím tắt | Toàn game | — | ✅ | `khung.js`, `canh.js`, `hub.js`, `ngan_keo.js`, `nen.js` | [84](the_gioi/84-tab-dia-diem-va-hanh-dong-danh-gia-chatgpt.md) |
| **Giao diện mới, đợt 1** | Khung màn chính theo mẫu đã duyệt: nút hai bên, «Sang tháng», chân dung và chỉ số sát đáy, bảng giấy ngà; khung bằng đúng màn (điện thoại, máy tính), chỉ lớp cảnh co giãn; chấm số người trên nhà viền đỏ (có người thù) / xanh (có người quen), ngưỡng tạm; hộp thoại, ngăn, bản đồ, trận, màn đầu theo nền giấy; `?gd=cu` về bản cũ. Màn trận, bản đồ, nhãn số người chưa làm | Toàn game | — | ◐ | `gd.js`, `gd.css`, `gd_ngan.js` | [190](the_gioi/190-dac-ta-giao-dien.md), [test: giao_dien](test_case/giao_dien.md) |
| **Phố theo mẫu (đợt 2)** | Phố chính là năm tab theo chức năng (Lối tắt, Khu phố, Quan phủ & thế lực, Nhà võ giả, Ngoại vi); mặt tiền truyện tranh, nơi lớn giữa, chia trang vuốt ngang; bấm một nơi mở các nút việc nổi trên cảnh (không khung bọc, không nút đóng, bấm ra ngoài là tắt; nút ở giữa màn, tên việc + giá; tên nơi và dấu ghim ở đáy màn; không «Vào trong», trừ nơi không có việc nào hoặc mục tiêu đang chỉ tới) và dải chân dung người ở đó trên đầu màn (bấm là nói chuyện), bấm việc là tự đi tới rồi làm; bảng việc không có «Sang tháng» (nút góc phải dưới lo, ở nhà mình vẫn được lợi «nghỉ ở nhà») (luật cũ `ddDi`, `ddChay`); nút «Người» liệt kê người trong nút; ghim, vừa ghé nhớ ở máy (không vào bản lưu). Nhà hộ võ giả chỉ xem người. `?pho=cu` về phố cũ | Phố chính | — | ◐ | `gd_pho.js`, `gd_pho.css`, `nut_hd.js`, `nut_hd.css`, `canh.js`, `demo/xem/truyen/` | [190](the_gioi/190-dac-ta-giao-dien.md), [test: giao_dien](test_case/giao_dien.md) |
| **Người đứng quầy, hỏi thăm** | Bấm một nơi trên phố: người đứng quầy theo loại nơi (16 loại: tiểu nhị, chủ sạp, thầy thuốc, thợ rèn, lính gác, thư lại, chấp sự…; không chỉ số, không phải NPC, hình nửa người vẽ một lần) sát đáy góc phải, thay tạm các nút HUD. «Hỏi thăm» (danh sách trên đầu người, có lớp phủ; chọn câu thì danh sách ẩn, đáp từng phần «Tiếp»/«Xong») trả lời miễn phí: câu giải thích cơ chế và chuyện vùng tính từ dữ liệu đang chạy (dải nấc, sản vật, yêu thú, tình hình nút kề, đường đi, hàng đang bán, việc thuê, cao thủ, bí cảnh). Mỗi loại người một bộ câu, vài câu cơ bản ai cũng có. Nơi có người trông (`ND.o`, mục cấp nơi) thì chính người đó đứng (cả người tới gối: `ghep2.js` kiểu `toan`, phần thân dưới do `tools/anh/t318_than_duoi.py` xuất vào `chan_dung2/*/duoi`; trang tương tác và «Xem» cũng dùng hình này, danh sách người vẫn chân dung), thêm «Tương tác» mở menu người; nơi «của bạn» không có ai đứng. Tắt `?hoi=0` | Phố → bấm một nơi | — | ◐ nơi ở trấn, thành chưa xem | `hoi_tin.js`, `hoi_tham.js` | [test: giao_dien](test_case/giao_dien.md) |
| **Bố cục nút tròn + xem người** | Chân dung tròn trái dưới cùng ba thanh; hàng nút phải dưới, «Sang tháng» và «Mô phỏng» nút to; nhật ký thu vào một nút; `?hud=cu` về bố cục trước. Màn xem người: dải người cùng nơi, mục Thông tin / Công pháp / Quan hệ, chỉ hiện điều đã biết, «Thuộc tính» bật riêng | Màn chính; nút «Xem» trong hộp nói chuyện | người chơi | ✅ | `hud_qc.js`, `hud_qc.css`, `xem_nguoi.js`, `xem_nguoi.css` | [test: giao_dien](test_case/giao_dien.md) |
| **Menu cuộn tranh + cảnh địa điểm** | Ngăn menu là cuộn tranh (cột mục bảng gỗ, tiêu đề vệt mực): Nhân vật toàn thân, Cảnh giới có cột đại cảnh giới, Công pháp là vòng ô vận + thư khố (bấm một môn hiện chi tiết), Túi đồ lưới ô có biểu tượng theo tên món, Quan hệ là thẻ chân dung (bấm mở menu người). Mở một địa điểm thì nền thành cảnh trong nơi đó (chọn theo id / tên), đèn lồng tên, người đón khách sau quầy. Nhà ở phố thu còn 83% và giãn ra. Chỉ đổi phần vẽ. Hình: `tools/anh/t318_da_menu.py` → `demo/ui/da/` | Giao diện mới | người chơi | ◐ | `cuon.css`, `cuon_kn.js`, `cuon_cg.js`, `cuon_canh.js`, `gd_ngan.js` | [test: giao_dien](test_case/giao_dien.md) |
| **Gặp người, Công pháp, Cảnh giới (giao diện mới)** | Bấm người → hồ sơ; «Tương tác» → popup nút biểu tượng (chính là các nút hộp thoại cũ); chọn việc → khung thoại hai chân dung, bấm hộp lời để về hồ sơ; kính lúp soi hồ sơ (ẩn «Tương tác»). Công pháp: ô võ kĩ giữa, vòng ô theo tab (số ô theo đại cảnh giới), chi tiết popup. Gia phả nằm ở Nhà, tiền. Công pháp, Cảnh giới (tab ngang Cảnh giới | Đột phá), Hệ thống (Thiên cơ, Mô phỏng) là menu riêng mở bằng nút góc phải dưới; nút Cảnh giới hiện khi mục đó đã mở dần. «Tuỳ chọn» mở bằng nút bánh răng. Chỉ đổi phần vẽ | Giao diện mới | người chơi | ◐ | `cuon_noi.js`, `cuon_kn.js`, `cuon_cg.js`, `gd_ngan.js`, `hud_qc.js`, `cuon_start.js` (màn chọn xuất thân), `cuon.css` | [test: giao_dien](test_case/giao_dien.md) |
| **Chân dung lớp mới** | Ghép lớp See-through nét truyện (23 bộ nam, 40 bộ nữ), trang phục theo chức vụ, mũ khăn theo thân phận, râu, sẹo, khuyên; người già và người đứng đầu dùng ảnh nguyên (15 ảnh); cố định theo người. Chưa có: tông da, đổi màu áo. `?cd=cu` về bộ cũ | Mọi chỗ có mặt người | dùng chung | ✅ | `ghep2.js`, `demo/chan_dung2/d.js`, `npc_cd.js` | [test: giao_dien](test_case/giao_dien.md) |
| **Hộp thoại** | Chân dung ghép lớp, chữ hiện dần | Hộp thoại | — | ✅ | `hoi_thoai.js`, `ghep.js`, `npc_cd.js`, `chan_dung.js` | [test: PHAN-HOI-CHOI-THU](test_case/PHAN-HOI-CHOI-THU.md) |
| **Chữ theo mã khoá** | Khung đã có, cơ chế mới đã dùng. **Lời nhân vật chưa viết (bước 1.8)**, log cũ còn viết thẳng trong mã | Toàn game | — | ◐ | `loi.js` | [166](the_gioi/166-dac-ta-he-loi-thoai.md) |

## 18. Nền kĩ thuật và công cụ kiểm

| Cơ chế | Làm gì | Người chơi thấy ở | NPC | Tình trạng | File mã | Đặc tả / test |
|---|---|---|---|---|---|---|
| **Chụp / khôi phục thế giới** | Nền cho mô phỏng và kiểm tất định | (ngầm) | — | ✅ | `the_gioi.js` | [test: kiem_tu_dong](test_case/kiem_tu_dong.md) |
| **Ngẫu nhiên tất định** | Cùng ván, cùng ngày thì ra cùng kết quả | (ngầm) | — | ✅ | `rng.js` | [test: kiem_tu_dong](test_case/kiem_tu_dong.md) |
| **Bộ kiểm tự động** | `node tools/test/kiem_duet.js`: chạy mọi ca, kèm soát file này | — | — | ✅ | — | [test: kiem_tu_dong](test_case/kiem_tu_dong.md) |
| **Cảnh thử** | Trang `thu.html`: bấm vào thẳng tình huống cần thử, có việc cần làm và mong đợi; `?canh=MÃ` | (trang riêng) | — | ✅ | `canh_thu.js` | [test: kiem_tu_dong](test_case/kiem_tu_dong.md) |
| **Bot chơi thử, hạt lưu** | `?bot=7…` tự bấm và bắt lỗi; `?hat=TÊN` nạp tình huống dựng sẵn | — | — | ✅ | `bot.js`, `nap_hat.js`, `info_hd.js` | [test: kiem_tu_dong](test_case/kiem_tu_dong.md) |

---

## 19. Bản thử riêng, chưa nằm trong game
Mở được nhưng `demo/index.html` không dùng tới:
- **Thôn Thanh Hà** (`demo/thon.html`): lát cắt một thôn, thôn lưu đày, thế đỡ máu. Đặc tả [120](the_gioi/120-thon-thanh-ha-huong-di-cot-truyen-de-xuat.md), [121](the_gioi/121-thon-luu-day-de-xuat.md).
- **Trận 3D** (`thu_tran_3d/`): sân 3D, nhân vật 2D có xương, kho đòn đơn. Luật đã tách khỏi phần vẽ (7.1): `luat_tran` (luật, bước cố định, gieo theo hạt, lưu / nạp giữa trận), `may_tran` (máy chung cho mọi đấu thủ, ba mức chỉ khác hành vi), `moc_dong_tac` (sinh bằng `node tools/test/tran3d_moc.js`, sửa động tác xong phải chạy lại). Hai phe cùng luật. **Chưa nối vào game** (7.2). Test: [chien_dau](test_case/chien_dau.md). Đặc tả [114](the_gioi/114-xuong-see-through-nhan-vat-tran.md), [122](the_gioi/122-dau-tay-doi-thao-tac.md).

## 20. Chỗ cần rà lại
Thấy khi lập file này, chưa sửa:
- **`an_y.js` vốn là bản tạm**, nay `chu_y.js` và `truy_sat.js` đã thay phần lớn nhưng vẫn mượn hộp thoại của nó.
- Đoàn bí cảnh, tổ đội săn, góp vốn có đủ luật nhưng ít khi xảy ra ([test: tuong_tac_npc](test_case/tuong_tac_npc.md)).

## 21. Cách cập nhật file này
Xong bước nào có thêm / đổi / bỏ cơ chế thì sửa ngay trong cùng commit:
1. Cơ chế mới: thêm **một dòng** vào mục lớn phù hợp. Cơ chế đổi: sửa dòng cũ, không thêm dòng thứ hai.
2. Dòng ⬜ làm xong thì đổi thành ✅ hoặc ◐, điền file mã. Ở ◐ phải ghi phần còn thiếu.
3. Mỗi dòng chỉ nói nó làm gì và thấy ở đâu. Số liệu, công thức để ở đặc tả; kết quả kiểm để ở test case.
4. Sửa «tới hết bước …» ở đầu file.
5. Chạy `node tools/test/kiem_co_che.js`: báo file mã game có nạp mà chưa có ở đây, tên file sai, link hỏng.
