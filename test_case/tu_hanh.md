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

## B. Ngưỡng 50 % (mini game tạm)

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

## E. Phá quan và bán bộ (nấc 4, 7, 11, 15, 18)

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

Thức hải và kình lực (H6); mini game thật và thưởng mô phỏng (H7); cân tu vi theo mốc 4 / 10 / 20 / 50 năm; thế lực phát vật theo năm; đường tu ngoài võ giả.

## Mô phỏng tự lo thân (đợt 0.8, 2026-12-23)

Code: `demo/he/mp_song.js` (số tạm ở `MPS.CF`) · Ca tự động: `node tools/test/ca.js dot08 "?dd=1" 0`

| Làm gì | Mong đợi | Đã kiểm |
|---|---|---|
| Còn ít bạc, mô phỏng hướng Tĩnh toạ | Báo cáo có dòng «Làm thuê kiếm bạc», rồi quay lại tu | ✅ ca + bấm trên giao diện |
| Hướng «Làm thuê kiếm bạc» | Bạc trong bản sao tăng; bạc thật chỉ mất phí | ✅ ca |
| Kẹt bình cảnh, đủ bạc / hết bạc | Mua vật luyện hoá / ngồi mài | ✅ ca; mài cũng đã thấy trên giao diện |
| Nấc 4, thanh đầy, chưa có tâm pháp | Nơi có bán: mua sách rồi ngồi lĩnh hội. Nơi không bán: báo cáo nói rõ một lần | ✅ ca |
| Công tắc «Tự quyết theo tính cách» | Bật: không dừng ở lựa chọn, báo cáo ghi «tự chọn … vì …». Tắt: dừng hỏi | ✅ ca; nút đã bấm, chưa gặp lựa chọn nào trên giao diện |
| Đang dừng hỏi, chọn xong rồi bật công tắc | Nghe tiếp, giữ lối đã chọn | ✅ ca |
| Sự kiện thưởng «Hảo cảm khu vực» | Người ở nơi đó quý hơn, tối đa mức thân thiện; ẩn thân thì không | ✅ ca |

Giới hạn: mô phỏng chỉ xoay xở ở nơi đang đứng. Bí cảnh khi tự quyết đi theo lối mặc định có sẵn, chưa cân theo tính cách.
