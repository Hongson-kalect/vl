# Test case: Tu hành

Code: `demo/he/tu_hanh.js` · Đặc tả: `the_gioi/144-quy-trinh-tu-hanh.md` (§11). Viết 2026-12-20; số đánh "tạm" trong `CF` có thể đã đổi, lấy `TUH.CF` làm chuẩn.

## Cách chạy

| Kiểu | Địa chỉ / lệnh |
|---|---|
| Chơi tay | preview `demo`, mở tab **Đạo tu** |
| Chơi tay, thử nhanh | `index.html?full=1` (vật miễn phí, có nút «Học ngay (thử)») |
| Đường cũ để so | `index.html?th=0` |
| Tự động không giao diện | `node tools/kiem_demo.mjs "<query>" "<biểu thức JS>" [giây]` (in `KET_QUA` và `LOI_JS n`) |

Đặt nhanh nấc trong console: `S.nac=5; S.th=null; S.dp=DP.moi(); S.tam=mx('tam_luc'); render()`.

Cột **Đã kiểm**: ✅ đã chạy tự động ngày 2026-12-20 · ◐ kiểm một phần · ⬜ chưa kiểm. Bấm nút trên giao diện 2026-12-23: tu hành, mài bình cảnh, mua vật, luyện hoá, thuê phòng, vượt ngưỡng, phá quan hỏng / đạt, tẩy cốt, bồi bổ — đều chạy.

## A. Thanh và lên nấc

| # | Làm | Mong đợi | Đã kiểm |
|---|---|---|---|
| A1 | Bấm «Tu hành» ở từng nấc 1 → 18 | Mỗi nấc có đúng bộ thanh (`CF.chang`), thanh tăng, tâm lực trừ 10 % | ✅ 1–19 bấm được |
| A2 | Hết tâm lực rồi bấm | Báo không đủ tâm lực, thanh không đổi | ✅ Claude 2026-12-22 (`ca.js tu_hanh`) |
| A3 | Không tâm pháp / có tâm pháp thần phẩm | Mỗi lần bấm khác nhau (nấc 5: khoảng 9 % và hơn), kẹp 0,25–2,5 lần của 10 % | ◐ |
| A4 | Đầy mọi thanh ở nấc không phải cuối đại cảnh giới | Tự lên nấc, hồi đầy, thanh về 0, phần đã mài xoá | ◐ chưa kiểm phần mài xoá |
| A5 | Sang đại cảnh giới mới | Ngộ tính +4 | ✅ 2026-12-22 (4 → 5: +4; 5 → 6: không đổi) |
| A6 | Nguồn tu vi cũ (sự kiện, hấp thụ) cộng vào `S.dp.td` | Đổ sang thanh, không vượt bình cảnh / ngưỡng | ✅ |

## B. Ngưỡng 50 % (chỉ khi bật `?full=1` hoặc `?dc=0`; bản thường xem «Bước 6.3» cuối file)

| # | Làm | Mong đợi | Đã kiểm |
|---|---|---|---|
| B1 | Thanh tới 50 % | Không tu tiếp được, hiện nút Đạt / Hỏng | ✅ |
| B2 | Bấm Đạt | Tu tiếp tới 100 %; mỗi nấc chỉ hỏi một lần | ✅ |
| B3 | Bấm Hỏng, không có đan | Thanh đang dừng −10 % | ✅ |
| B4 | Bấm Hỏng, có đan | Mất đan, không mất tiến độ | ✅ 2026-12-22 (không đan: mất 10 %) |
| B5 | Hỏng ở thanh Mạch | Có thể tắc nghẽn: thanh Mạch / Nhâm Đốc chậm một nửa | ✅ 2026-12-22 (bước 3 → 1,5) |

## C. Bình cảnh và mài

| # | Làm | Mong đợi | Đã kiểm |
|---|---|---|---|
| C1 | Căn cốt thấp so với chuẩn | Bình cảnh thấp hơn; luôn trong 50–100 | ◐ |
| C2 | Thanh chạm bình cảnh | Nút đổi thành «Mài bình cảnh» | ✅ |
| C3 | Bấm mài nhiều lần | Bình cảnh và thanh nhích cùng nhau; 100 lần (10 tháng tâm lực) ở gốc 71 % ra khoảng 78 % | ✅ |
| C4 | Bình cảnh gốc 90 / 70 / 55 | Mài khoảng 2,6 / 0,66 / 0,06 % mỗi tháng | ◐ công thức |
| C5 | Lưu rồi nạp giữa lúc đang mài | Giữ nguyên phần đã mài | ✅ 2026-12-22 (qua `LUU`) |
| C6 | Kẹt cả thanh phá quan | Cũng mài được | ✅ 2026-12-23 (`dot03`) |

## D. Vật phẩm

| # | Làm | Mong đợi | Đã kiểm |
|---|---|---|---|
| D1 | Luyện hoá vật phá bình cảnh | Thanh tăng, vượt được bình cảnh | ✅ |
| D2 | Ăn liên tục một thanh | Tác dụng giảm dần theo trần từng bậc; dưới 1 % thì vô dụng; dược lực tan 5 mỗi tháng | ◐ |
| D3 | Ăn vật bậc hiếm nhiều lần | Luôn lấp đầy được thanh | ✅ 2026-12-23 (`dot03`, 5 đại cảnh giới) |
| D4 | Ăn vật tăng căn cốt | Chọn một mặt, +3, tối đa +8 mỗi mặt mỗi dải (Đại Tông Sư: +12 mỗi hành) | ✅ 2026-12-23 (`dot03`: +8 mỗi dải, Đại Tông Sư +12, quá mức không tốn vật) |
| D5 | Dùng vật tăng căn cốt của dải khác | Không dùng được | ✅ 2026-12-22 |
| D6 | Ăn vật ngộ tính | +5, mỗi loại một đời một lần, trần 100 | ✅ 2026-12-22 |
| D7 | Vật đã quá dải | Chỉ còn nút «Bồi bổ» (tăng VIT / END) | ✅ 2026-12-22 (hàm; nút trên giao diện ✅ 2026-12-23). Chỉ số đã đầy ngưỡng thì bồi bổ không thêm gì |
| D8 | Mua ở tiệm thuốc và trong tab Đạo tu | Đủ tiền thì trừ bạc, thiếu thì báo | ◐ tiệm bán đủ 43 món |

## E. Phá quan và bán bộ (nấc 4, 7, 11, 15, 18; nút Đạt / Hỏng chỉ còn ở `?full=1`, `?dc=0`)

| # | Làm | Mong đợi | Đã kiểm |
|---|---|---|---|
| E1 | Thanh thường đầy, chưa có công pháp đòi hỏi | Ghi «chưa đủ», không phá được | ◐ |
| E2 | Đủ công pháp, bấm Đạt | Tốn một tháng bế quan, thành Bán bộ, thanh phá quan 20 % | ✅ |
| E3 | Bấm Hỏng, không đan | Bị thương | ✅ 2026-12-22 (đạt: bán bộ, thanh phá quan 20 %) |
| E4 | Đầy thanh phá quan ở trạng thái bán bộ | Lên nấc | ✅ |
| E5 | Bán bộ rồi nhận tu vi từ nguồn khác | Thanh phá quan vẫn tăng (đã từng lỗi đứng im) | ◐ NPC |
| E6 | Đại viên mãn (đầy thanh khi bán bộ) | Chỉ số +10 % | ✅ 2026-12-22 (×1,100) |

## F. NPC

Đo: rải 561 NPC đều nấc 1–18, chạy 36 tháng (`TH.thangQua(true)`), đọc `TUH.dem`.

| # | Mong đợi | Đã kiểm |
|---|---|---|
| F1 | Không lỗi JS, chạy lại cùng hạt ra đúng kết quả | ✅ |
| F2 | Có vật: nấc thấp tăng khoảng +3 đến +4, nấc 16+ gần như không (số trước khi thêm mài: +3,6 / +1,7 / +0,5 / +0,2 / +0,1) | ✅ |
| F3 | Tắt hết vật (`vatThang=0, them=0, ngoVat=[]`): vẫn nhích nhờ mài, rất chậm (+0,27 / +0,27 / +0,18 / +0,02 / 0) | ✅ |
| F4 | NPC học tâm pháp đòi hỏi, mỗi tháng tối đa một tầng | ◐ đếm số lần học |
| F5 | NPC chọn vật qua `CN` (`th_an_vat`, `th_tay_cot`, `th_an_ngo`); thanh gần đầy vẫn chịu ăn liều nhỏ (đã từng lỗi từ chối) | ✅ |
| F6 | Bật trả bạc (`TUH.CF.npc.traBac=true`): NPC nghèo không mua được | ⬜ |
| F7 | Sau 24 tháng, `p.th` của mọi NPC vẫn là số (thù hận với người chơi), không ai có `hcEff` = NaN; tiến độ tu hành nằm ở `p.thn`. Lỗi cũ 2026-12-20 → 12-23: hai thứ trùng tên `p.th`, hộp thoại hiện «♥ NaN» | ✅ Claude 2026-12-23 (bot 3 ván × 24 tháng) |
| F8 | Tải bản lưu cũ bị lỗi trên: thù hận về 0 (số cũ đã mất), tiến độ tu hành chuyển sang `p.thn` nguyên vẹn | ✅ Claude 2026-12-23 |

## H. 4.4h — vá lỗi (2026-12-24)

Chạy: `node tools/test/ca.js va44h "?dd=1" 0` (cũng làng 2, bản đầy đủ làng 3).

| Làm gì | Mong đợi | Đã kiểm |
|---|---|---|
| Mở hộp thoại / đọc tầng quan hệ một người lạ | không ghi `p.tq` vào NPC (trước đây ghi 0, ván nạp lại lệch ván chạy thẳng) | ✅ Node (`va44h`) |
| Qua 12 tháng sau khi xem | tầng 0–4, không NPC nào có trường số NaN | ✅ Node (quét thêm 4 làng × 8 năm, bản đầy đủ 12 năm: không NaN) |
| NPC kẹt ở «Nội khí», «Dẫn khí», «Mạch», «Đoán cốt», «Nhâm Đốc», «Rèn gân», «Rèn da», được món đúng khoá | thanh tăng, tiệm báo giá | ✅ Node (trước vá: nạp 0, giá 0). «Tâm cảnh», «Thần trí» ở nấc 19 = nấc trần nên NPC không kẹt |
| Người chơi / NPC kình Âm luyện ở chợ, quán trọ, võ quán | không còn ×1,5 «nơi hợp» | ✅ Node; ⬜ trình duyệt |
| Luyện ở lò đúc (Dương), ruộng thuốc (Nhu), hầm mỏ (Cương), hang sói (Âm), bãi ngoài trên địa hình hợp | có ×1,5, nhật ký ghi «nơi hợp kình» | ✅ Node; ⬜ trình duyệt |
| Bình cảnh công pháp «luyện ở nơi hợp» hệ thổ ở «Cổng sơn môn», «Trường Mặc Môn» (làng không núi mỏ) | không tính | ✅ Node |

## G. Chạy chung (bắt buộc sau mỗi lần sửa)

| # | Lệnh | Đạt khi |
|---|---|---|
| G1 | `node --check demo/he/tu_hanh.js` | Không lỗi cú pháp |
| G2 | Bot `bot=23&kieu=khon&ngay=60&buoc=1200&tre=1` | `BOT_KQ.loi` rỗng |
| G3 | `DOL.chay([12,31,40,5],{thang:12})` (`he/do_nhieu_lang.js`) | `_dol.dat` = true |
| G4 | `?th=0` chạy bot | Đường cũ không lỗi |
| G5 | Mô phỏng (`MP.chay`) rồi nhận thưởng | Không lỗi, ngưỡng tự gieo theo ngộ tính — ✅ 2026-12-23 (`dot03`: cả 6 loại thưởng nhận được, chỉ một lần) |

## Lỗi đã biết

- `di_san.js:50` `ds.filter is not a function` (bot hạt 7): đã sửa 2026-12-23 (đợt 0.5): thịt của người chơi để ở `S.chan`, trùng cờ chặn đường của hộp thoại (số NPC / null). Chuyển sang `S.chanThit`, bản lưu cũ tự chuyển; ca `dot05`.

## Chưa làm, chưa cần test

Thức hải và kình lực (H6); trò nhỏ thật (6.11); cân tu vi theo mốc 4 / 10 / 20 / 50 năm; thế lực phát vật theo năm; đường tu ngoài võ giả.

## Mô phỏng tự lo thân (đợt 0.8, 2026-12-23)

Code: `demo/he/mp_song.js` (số tạm ở `MPS.CF`) · Ca tự động: `node tools/test/ca.js dot08 "?dd=1" 0`

| Làm gì | Mong đợi | Đã kiểm |
|---|---|---|
| Còn ít bạc, mô phỏng hướng Tĩnh toạ | Báo cáo có dòng «Kiếm bạc: …», rồi quay lại tu | ✅ ca + bấm trên giao diện |
| Hướng «Kiếm bạc» | Bạc trong bản sao tăng; bạc thật chỉ mất phí | ✅ ca |
| Kẹt bình cảnh, đủ bạc / hết bạc | Mua vật luyện hoá / ngồi mài | ✅ ca; mài cũng đã thấy trên giao diện |
| Nấc 4, thanh đầy, chưa có tâm pháp | Nơi có bán: mua sách rồi ngồi lĩnh hội. Nơi không bán: báo cáo nói rõ một lần | ✅ ca |
| Công tắc «Tự quyết theo tính cách» | Bật: không dừng ở lựa chọn, báo cáo ghi «tự chọn … vì …». Tắt: dừng hỏi | ✅ ca; nút đã bấm, chưa gặp lựa chọn nào trên giao diện |
| Đang dừng hỏi, chọn xong rồi bật công tắc | Nghe tiếp, giữ lối đã chọn | ✅ ca |
| Sự kiện thưởng «Hảo cảm khu vực» | Người ở nơi đó quý hơn, tối đa mức thân thiện; ẩn thân thì không | ✅ ca |

Giới hạn: mô phỏng chỉ xoay xở ở nơi đang đứng. Bí cảnh khi tự quyết đi theo lối mặc định có sẵn, chưa cân theo tính cách.

## H. Cách tu chặng 1–7 (bước 1.3, 2026-12-23)

Code `demo/he/cach_tu.js`, dữ liệu `the_gioi/du_lieu/cach_tu.json`. Chạy: `node tools/test/ca.js dot13 "?dd=1" 0` và `node tools/test/ca.js dot13 "" 3`. Tắt để so: `?ct=0`. Chơi tay: Sổ thiên cơ, tab **Đạo tu**. A1–A3 ở trên: từ nấc 8 vẫn đúng như viết; ở nấc 1–7 nút trong tab là «Tĩnh toạ» ×0,6.

| # | Làm | Mong đợi | Đã kiểm |
|---|---|---|---|
| H1 | Mở tab Đạo tu ở nấc 2 | Mục «Cách tu ở đây» trên cùng, mỗi việc một hàng kèm hệ số và nơi; không còn nút «Tu hành» | ✅ bấm trên giao diện |
| H2 | Bấm «Làm» ở ngâm thuốc | Thanh tăng theo ×1,3, trừ bạc và tinh lực | ✅ giao diện (60 → 40 bạc, Da thịt +15,3 %) |
| H3 | Việc thuê loại nặng | Vừa có công vừa tiến ×0,8 | ✅ giao diện (40 → 75 bạc, +22,6 %) |
| H4 | «Chọn tu» một thanh | Tiến vào thanh đó, thừa thì tràn sang thanh khác | ✅ |
| H5 | Có dược liệu dải 1 trong túi rồi ngâm thuốc | Trừ 1 dược liệu, không trừ bạc | ✅ ca |
| H6 | Nghe giảng lần hai trong tháng | Chỉ như tĩnh toạ; sang tháng lại ×1,5 | ✅ ca |
| H7 | Việc bị từ chối (đã làm thuê, thiếu bạc) | Không tiến | ✅ ca |
| H8 | Để dư tinh lực cả tháng | Không hơn tĩnh toạ cơ bản | ✅ ca |
| H9 | Thuê phòng tu rồi bấm tu | Nhanh hơn ×1,3 (trước đây bấm tu không được tính) | ✅ ca |
| H10 | Mô phỏng hướng «Tĩnh toạ tu luyện» | Tự chọn cách tu ở nơi đang đứng, nơi nào cũng tiến | ✅ ca |
| H11 | NPC | Mỗi tháng tự chọn cách tu; không ai âm bạc | ✅ ca |
| H12 | Người ngoài tĩnh toạ trong khu đệ tử của một thế lực | Trả phí như tiền biếu thầy; thành viên thì ×1,2 | ⬜ |
| H13 | Nấc 5–7: tĩnh toạ ở miếu, bãi ngoài; tham ngộ ở nhà khi đã học công pháp | Có nút, tiến ×1 / ×1,2 | ◐ ca, chưa bấm giao diện |

Người dùng chưa chơi thử.

## I. Bình cảnh công pháp, công pháp theo giới (bước 2.2, 2026-12-23)
Chạy: `node tools/test/ca.js dot22 '?dd=1' 0`. Xem ở ngăn Kĩ năng (K).

| Mã | Làm gì | Mong đợi | Đã kiểm |
|---|---|---|---|
| I1 | Luyện một môn 4–5 tầng tới đầy thanh ở tầng 2 | Đứng ở 99 %, không mất tiến độ; ngăn Kĩ năng hiện «Bình cảnh tiểu thành: x / 2» và ba dòng cách qua | ✅ ca, giao diện |
| I2 | Có đủ món ngộ, bấm «Dùng …» | Trừ đúng số; nếu đã đủ 2 cách thì lên tầng ngay | ✅ ca, giao diện |
| I3 | Thắng 5 trận có dùng võ kĩ đang chú tâm hoặc đang vận | Sổ đếm tăng; đối thủ kém hai nấc không tính | ✅ ca |
| I4 | Luyện công pháp có hệ ở nơi hợp và không hợp hệ | Chỉ nơi hợp mới đếm ngày | ✅ ca |
| I5 | Hạ yêu thú đúng hệ, hoặc bấm «Hấp thụ …» món rớt từ nó, khi sắp viên mãn | Xong phần tích luỹ | ◐ hạ thú ✅ ca, hấp thụ chưa bấm |
| I6 | «Xin chỉ giáo» người đã qua tầng đó | Thân hoặc cùng môn thì được chỉ, mỗi người mỗi tháng một lần; người lạ từ chối | ◐ ca phần chỉ điểm, chưa bấm hội thoại |
| I7 | Viên mãn phẩm thượng trở lên | Cần cả 3 cách; xong thì bị động +10 % | ✅ ca |
| I8 | Nam xem công pháp «chỉ nữ đệ tử» | Không học được, nói lý do | ✅ ca |
| I9 | Nam luyện công pháp «thuần âm» | Chậm nửa, dừng trước viên mãn, có ghi rõ | ✅ ca, giao diện |
| I10 | 18 tháng thế giới tự chạy | NPC qua bằng cả ba cách, không ai học công pháp cấm giới | ✅ ca |
| I11 | Từ nấc 4, luyện tăng chỉ số | Không còn khựng ở 85 % ngưỡng như trước (lớp bình cảnh cũ đã bỏ) | ✅ ca |

Người dùng chưa chơi thử. Chưa đo người chơi thật kẹt bao lâu ở một bình cảnh.

## Bước 3.8: NPC tự qua bình cảnh công pháp (`177` CP2, `tim_ngo.js`)
Chạy: `node tools/test/ca.js dot38 '?dd=1' 0`. Tắt: `?cp2=0`.

| Làm gì | Mong đợi | Đã kiểm |
|---|---|---|
| NPC kẹt, không cách nào hợp | Mài như cũ, không đi đâu | ✅ ca |
| Thiếu ngày luyện, có nơi hợp hệ gần | Lên đường, tới nơi | ✅ ca |
| Người biết môn là người lạ, hoặc chưa tới tầng đó | Không tìm tới | ✅ ca |
| Thú kém quá một nấc | Không tính; người gan đi săn nhiều hơn người nhát | ✅ ca |
| Kho trống, quỹ đầy | Món hợp chủ tu đặt mua được, trừ đúng ngân khố; lệch hệ thì không | ✅ ca |
| Người chơi bấm «Đổi … ở kho» trong ngăn Kĩ năng | Trừ cống hiến, món vào túi; không đổi được thì nút tắt, nói lý do | ✅ ca, ⬜ người dùng |

Đo 10 năm, 3 làng: công pháp viên mãn 51 → 151 lần, võ kĩ tiểu thành 232 → 303; **võ kĩ viên mãn gần như không đổi (47 → 54)**.

## Bước 6.3 (`185` T0–T1): độ chắc chung, «Tự vận», phá quan hai bước
Chạy: `node tools/test/ca.js dot63 '?dd=1' 0`. Tắt: `?dc=0`.

| Làm gì | Mong đợi | Đã kiểm |
|---|---|---|
| Tới ngưỡng 50 % (nấc 2–19), mở Đạo tu | nút «Vượt ngưỡng», không có nút Đạt / Hỏng | ✅ `dot63` |
| Ngộ 47: thường / bị thương / hỏng 1 lần / hỏng 4 lần / dùng đan | 69 / 59 / 74 / 84 / 79 %; NPC cùng cảnh ra cùng số | ✅ `dot63` |
| Tự vận ở ngưỡng | tốn 10 % tinh lực một lần; hỏng thì −10 % thanh đang dừng; có đan thì mất đan, giữ tiến độ | ✅ `dot63` |
| Nấc 4, 7, 11, 15, 18 | ô đan tắt sẵn, nhắc đan dùng chung với bài phá quan | ✅ `dot63` (nấc 4) |
| Lưu, nạp lại 5 lần, làm việc khác rồi mới bấm | cùng kết quả | ✅ `dot63` |
| Chạm ngưỡng bằng cách tu khác | nhật ký báo một lần, thanh trên có nút «Vượt ngưỡng» | ✅ `dot63` (nhật ký), ✅ trình duyệt (nút) |
| Bấm «Phá quan» | trôi đúng một tháng, hiện bảng, bấm lại không bế quan nữa | ✅ `dot63`, trình duyệt |
| Tải lại trang khi bảng phá quan đang hiện | bảng hiện lại, không phạt, cùng kết quả | ✅ `dot63`, trình duyệt |
| Bế quan bị quấy | mất một tháng, giữ đan, không tính là hỏng | ✅ `dot63` |
| Mô phỏng tháng kế có phá quan | cùng kết quả với ván thật; qua thì thưởng trải nghiệm, không thưởng lên cảnh giới | ✅ `dot63` (6 cảnh) |
| `?dc=0` | hai nút cũ; thế giới NPC y như trước (dấu băm tháng 24 trùng, 2 làng) | ✅ `dot63tat` + đo |
| Điện thoại, màn nhỏ; người dùng tự chơi | — | ⬜ |

## Bước 6.4 (`182` Đ1–Đ2): cải mệnh, bảng trần chung
Chạy: `node tools/test/ca.js dot64 '?dd=1' 0`. Tắt: `?cm=0`.

| Làm gì | Mong đợi | Đã kiểm |
|---|---|---|
| Đạo tu ở nấc 4, 7, 11, 15, 18 | dòng «Căn cơ dự tính», tỉ lệ ba bậc | ✅ `dot64` |
| Lên đại cảnh giới bằng tu, hấp thụ, nút thử; nhảy hai ranh | đúng một mục chờ mỗi ranh; hai ranh hai mục; tiểu nấc không có | ✅ `dot64` |
| Hộp ba thẻ: Chọn → hỏi lại → Chắc chắn; Để sau | chỉ nhận sau khi chắc chắn; để sau không mất gì; không chọn lại được | ✅ `dot64` (logic), ⬜ nhìn trên trình duyệt |
| Thẻ chỉ có tác dụng trong trận | ẩn, không chọn được, nên hộp thường có hai thẻ; `CM.hienTran = true` thì hiện lại | ✅ `dot64`, ✅ nhìn ở 812×375 |
| Nạp lại, làm việc khác rồi mới lên | cùng ba thẻ | ✅ `dot64` |
| Chọn Cường huyết thường | khí huyết +8 % ở Hồ sơ và trong trận, không +16 % | ✅ `dot64` |
| Các món chỉ số và đời sống | tăng đúng số, mỗi món một lần | ✅ `dot64` |
| Vượt trần | thẻ báo «chỉ được thêm …», chỉ số dừng ở trần | ✅ `dot64` |
| Bản lưu cũ ở nấc 9 | hai mục chờ; nạp hai lần y hệt | ✅ `dot64` |
| Mô phỏng qua ranh | ván thật không có mục chờ, thẻ thật không đổi | ✅ `dot64` |
| `?cm=0` | không thẻ, không nút, không tác dụng | ✅ `dot64tat` |
| Màu khung, xếp ba thẻ, điện thoại, chip trên thanh trên | — | ⬜ |

## Bước 6.11: trò nhỏ, Luôn tự vận, luyện hoá, lĩnh ngộ

Ca: `dot611`, `dot611b` (M2, M6), `dot611c` (M4, M5), `dot611d` (Luôn tự vận, luyện hoá, lĩnh ngộ), `dot611tat` (`?tro=0`). Claude đã nhìn cả sáu trò ở 812×375, kéo nối thử một cặp ở M4, tải lại trang giữa bài M1 (tính Hỏng, đúng). Người dùng chưa chơi thử; độ khó mới đo bằng người chơi giả.

### Khung, M1, M3

| Làm gì | Mong đợi | Kiểm |
|---|---|---|
| Nấc 3 tới 50 %, mở bảng lần đầu | có «Thử tay», «Tự vận», chưa có «Vận công»; dòng «vùng đúng rộng × …» | ✅ Node; ⬜ trình duyệt |
| Thử tay, hoặc bấm Thôi | không tốn tinh lực, thanh y nguyên, về bảng thấy «Vận công» | ✅ Node; ⬜ trình duyệt |
| Vận công, độ khớp ≥ 90 / 60–89 / < 60 | thanh 55 % / 50 % / 40 %; tinh lực trừ một lần | ✅ Node |
| Có đan, Vận công | đan mất ngay, hỏng thì giữ tiến độ | ✅ Node |
| Phá quan 4→5, Vận công | 7 nhịp; Viên 30 %, Đạt 20 %, Hỏng bị thương | ✅ Node |
| Tải lại trang giữa bài | Hỏng, có dòng «Bỏ dở…», tải lần nữa không phạt lần hai | ✅ Node (qua `LUU.load`); ⬜ trình duyệt thật (F5) |
| Tải lại khi bảng phá quan vừa hiện | bảng còn, không phạt | ✅ Node |
| Đang dở mà lưu ô 1, 2 | bị từ chối | ✅ Node |
| Nấc 8 (M2 chưa có) | chỉ có Tự vận | ✅ Node |
| `?tro=0` | bảng như trước, không khoá lưu | ✅ Node |
| Điện thoại 360×780, một ngón | trang không cuộn, giữ lâu không ra trình đơn, ngón thứ hai không ảnh hưởng | ◐ sự kiện giả trong Node; ⬜ trình duyệt |

### M2, M6

| Làm gì | Mong đợi | Kiểm |
|---|---|---|
| M2: kéo đúng đường từ huyệt đỏ tới huyệt đen | Viên | ✅ Node; ⬜ trình duyệt |
| M2: nhảy thẳng tới đích, kéo thẳng đầu → cuối | Hỏng | ✅ Node |
| M2: ra ngoài hay nhấc ngón 0,3 s rồi quay lại chỗ cũ / 0,6 s | đi tiếp / đứt, điểm = chỗ đã tới | ✅ Node (nhấc ngón); ⬜ trình duyệt |
| M2: vẽ bậy khắp khung | Hỏng (trúng may ≤ 2 %; đo 3 000 lượt: ≤ 0,6 %) | ✅ Node |
| M2: tay run ±0,02 bề rộng | còn Đạt trở lên | ✅ Node |
| M6: vẽ lại đúng hình, nhỏ hơn / lệch chỗ / ngược chiều | Viên | ✅ Node |
| M6: chấm, đường thẳng, vòng tròn, hình của mẫu khác | Hỏng | ✅ Node |
| M6: vẽ khi nét còn đang hiện | không tính | ✅ Node |
| Độ chắc cao | M2 hành lang rộng hơn; M6 nét hiện lâu hơn (1,2 → 2,0 s), sai số rộng hơn | ✅ Node |

### M4, M5

| Làm gì | Mong đợi | Kiểm |
|---|---|---|
| M4: nối đủ năm cặp, phủ kín | độ khớp 100, bài dừng ngay | ✅ Node; ⬜ trình duyệt |
| M4: nối đủ năm cặp, còn ô trống | 70 = Đạt | ◐ công thức; ⬜ trình duyệt |
| M4: chạm lại điểm của đường đã vẽ | xoá đường, −5 | ✅ Node |
| M4: lùi ngón trong nét; nhấc rồi vẽ tiếp từ ô cuối | không bị trừ | ✅ Node |
| M4: vẽ đè đường khác, đi qua điểm khác hành | bị chặn | ✅ Node (bừa 300 bài) |
| M4: độ chắc thấp / vừa / cao | 0 / 1 / 2 đường vẽ sẵn, giờ 12 / 15,4 / 20 s | ✅ Node |
| M5: chạm nửa có hạt tạp / nửa trống | tan hạt gần giữa nhất / −5 | ✅ Node; ⬜ trình duyệt |
| M5: không chạm; chạm liên tục | Hỏng | ✅ Node |
| M4, M5 trên điện thoại một ngón | kéo không cuộn trang | ⬜ |

### Luôn tự vận, luyện hoá, lĩnh ngộ

| Làm gì | Mong đợi | Kiểm |
|---|---|---|
| Bấm «Luyện hoá» vật cùng dải | bảng M5, chưa trừ gì; «Để sau» không mất gì | ✅ Node; ⬜ trình duyệt |
| Lần đầu gặp M5 / M6 | phải «Thử tay» rồi mới có «Vận công» | ✅ Node (M5) |
| Tự vận ở bảng M5 / M6 | y như nút cũ | ✅ Node |
| Vận công luyện hoá ≥ 90 / 60–89 / < 60 | 120 % / 100 % / 70 %; vật và tinh lực trừ một lần | ✅ Node |
| Tải lại giữa bài M5 / M6 | tính Hỏng, một lần | ✅ Node (qua `LUU.load`); ⬜ F5 thật |
| Thanh lĩnh hội đầy (cùng dải) | bảng M6 tự hiện, chưa lên tầng | ✅ Node; ⬜ trình duyệt |
| Công pháp / vật thấp hơn quá một đại cảnh giới | làm như cũ, không bảng | ✅ Node |
| Bật «Luôn tự vận» ngưỡng | tự gieo, ghi nhật ký, không bảng; bị thương / thiếu tinh lực thì chờ, báo một dòng | ✅ Node |
| Phá quan khi đang bật | vẫn hỏi | ✅ Node |
| `?tro=0` | luyện hoá nạp ngay, lên tầng ngay | ✅ Node (`dot611tat`) |

## 195 đợt 1: sáu thẻ, phái, bộ, gieo lại (2026-12-28)

Cách chạy: cảnh `cai_menh` ở `demo/thu.html`; tự động: `node tools/test/ca.js dot195 '?dd=1' 0`.

| Làm gì | Mong đợi | Đã kiểm |
|---|---|---|
| Mở bảng cải mệnh | sáu thẻ, không trùng, không thẻ trận; thẻ phái ghi tên phái và bộ sẽ thành | ✅ ca `dot195` |
| Gieo lại khi có đan | tốn 1 đan, thẻ đổi; tối đa 2 lần; nạp lại rồi gieo ra cùng thẻ | ✅ ca `dot195` |
| Mua Tẩy Mệnh Đan ở y quán trong thành | trừ 600 × ranh; ở thôn hoặc thiếu bạc thì không mua được | ✅ ca `dot195`; bấm tay trên y quán trong thành |
| Đủ 2 thẻ Nội Tức hoặc Giang Hồ | nội lực +20 % hoặc mị lực +8; Hồ sơ ghi bộ | ◐ ca kiểm ép phái; trong ván chưa ra được vì thẻ trận còn ẩn |

Chưa làm: trọng số phái hợp binh khí, luyện đan từ vật quý, bộ 3, thẻ trận (đợi trận 3D), NPC tính bộ.

## Phương án B: mỗi dải một bộ thanh (2026-12-30, thay luật theo nấc)
Đặc tả `the_gioi/206` §B, chốt `the_gioi/207`. Chạy: `node tools/test/ca.js tu_hanh '?dd=1' 0` và `canh_thu`. **Mục cũ bên dưới nói về phá quan theo nấc, +10 % Đại Viên Mãn, chỉ số cộng thẳng từ việc luyện, thanh phá quan 20 % là luật đã bỏ.**
Cảnh thử: `demo/thu.html` → «Nút Tu luyện…», «Đột phá lên Nội Tức…».

| Làm gì | Mong đợi | Đã kiểm |
|---|---|---|
| Đầy thanh một dải, rồi bán bộ | sức đi 0 → 0,6 → 0,8 quãng tới dải sau, đột phá lấy nốt | ✅ |
| Ở Ngoại Luyện bấm «Tu luyện» | ba thanh luyện thân khoá, bảng ghi việc luyện từng thanh | ◐ máy kiểm luật, chưa bấm ở Ngoại Luyện |
| Ngâm thuốc, mộc nhân, chạy núi, việc nặng | mỗi việc đẩy đúng một thanh | ✅ luật; ⬜ bấm thử từng việc |
| Đánh nhau | mọi thanh thường tiến, bán bộ đứng yên | ✅ luật |
| Thông Mạch | thanh sau chờ thanh trước đầy | ✅ |
| Đầy thanh, chưa học tâm pháp | báo đại viên mãn, chưa mở bán bộ | ✅ |
| Đột phá hỏng / đạt | hỏng bị thương, giữ bán bộ; đạt sang dải, thanh mới trống, ngộ +4 | ✅ |
| Vật quá dải, thịt yêu thú | đẩy thanh, không cộng thẳng chỉ số | ✅ vật; ⬜ thịt |
| Bản lưu cũ | giữ sức gần đúng nấc cũ, thanh đắp đủ | ⬜ |
| Chơi dài: mấy tháng một dải | — | ⬜ chưa đo |

## Màn đột phá (194 U5, 2026-12-28)

Cách chạy: cảnh `pha_quan` ở `demo/thu.html`. Chỉ có ở giao diện mới nên bộ kiểm `ca.js` không phủ, kiểm trên trình duyệt.

| Làm gì | Mong đợi | Đã kiểm |
|---|---|---|
| Bấm «Phá quan» | màn tối, người ngồi thiền, ba thanh đầy quanh người, cửa ải viền đứt, độ chắc và nút như cũ | ✅ |
| Tự vận đạt / hỏng | tiêu đề đổi, màn sáng vàng / tối đỏ; bấm «Xong» thì đóng | ✅ (hỏng: ép gieo) |
| «Thử tay» | trò nhỏ mở đè lên, thôi thì về lại màn | ✅ |
| Lên đại cảnh giới | màn «Thăng cảnh» ghi phần được cộng; «Chọn cải mệnh» mới mở sáu thẻ | ✅ gọi thẳng `TUH.lenNac` |
| «Để sau» | đóng màn, còn nút chọn cải mệnh | ✅ |
| Bảng «Kết quả» khi màn đang mở | không bật; số thay đổi nằm trong bảng chữ của màn (phá quan giữ thêm dòng nhật ký chưa có trên màn) | ✅ đạt và thăng cảnh |
| Việc làm ngoài màn đột phá | bảng «Kết quả» vẫn bật như cũ | ✅ |
| Điện thoại nằm ngang (812 × 375) | hình trái, bảng chữ phải, không đè nhau | ✅ ảnh mô phỏng cỡ màn |
| Nạp lại ván giữa lúc bảng phá quan đang chờ | màn hiện lại, không phạt | ⬜ |

Chưa làm: hình ngồi đổi theo trang phục; 

## Nút «Tu luyện», bỏ tự tu (2026-12-30)

Cảnh thử: `demo/thu.html` → «Nút Tu luyện…».

| Làm gì | Mong đợi | Đã kiểm |
|---|---|---|
| Bấm «Tu luyện», chọn thanh, kéo, xác nhận | tốn đúng số tinh lực đã kéo, thanh tăng đúng số ghi trước; bỏ cả 100 đầu ván được khoảng 19 % | ✅ trình duyệt (40 tinh lực → +7,5 %) |
| «Sang tháng» | lần nào cũng hỏi; «Thôi» thì không qua tháng; còn tinh lực thì báo sẽ mất | ✅ trình duyệt (nút góc dưới) |
| Sang tháng khi còn tinh lực | không thanh nào tăng | ✅ |
| Tu tới ngưỡng 50 % | khoảng 3 tháng một thanh (trước 1 tháng); thanh tới ngưỡng thì bảng báo phải vượt ngưỡng | ✅ 9 tháng đầy ba thanh |
| Thanh kẹt bình cảnh | bảng ghi phần bình cảnh mài thêm | ⬜ |
| Tinh lực tối đa | luôn 100 ở mọi nấc | ◐ đầu ván |
| Màn điện thoại | bảng không tràn | ⬜ |
