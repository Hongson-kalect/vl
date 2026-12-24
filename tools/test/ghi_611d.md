# Ghi 6.11 đợt T5 + T7 (the_gioi/185 §3.4, §3.12) — 2026-12-24

## 1. File

| File | Đổi |
|---|---|
| `demo/he/thu_thach.js` | bảng luyện hoá (M5), lĩnh ngộ (M6), «Luôn tự vận»; dùng lại `S.tht.dang`, khoá lưu, «Bỏ dở», sổ hỏng, `gap` |
| `demo/he/ky_nang.js` | `KN.leo(k, s, ai)`: một vòng lên tầng chung; người chơi có trò thì giữ thanh đầy, chờ chọn |
| `demo/he/hap_thu.js`, `dot_pha.js` | dùng `KN.leo`; còn chờ trò thì giữ kho hấp thụ |
| `demo/he/tu_hanh.js` | `TUH.luyenHoa` = `lhTruoc` (trừ vật, tinh lực) + `lhNap` (nạp × hệ số); `kiemLH`, `daiThanh`; nút và ô tuỳ chọn trong Đạo tu |
| `the_gioi/du_lieu/thu_thach.json`, `loi/vi/khung.json` | mục `phu`; chữ `tht.*` |
| `tools/test/ca.js`, `kiem_duet.js` | ca `dot611d` |

## 2. Dòng cho `CO-CHE-GAME.md`

- **Trò ở luyện hoá vật, lĩnh ngộ công pháp** (`he/thu_thach.js`, `he/ky_nang.js` `KN.leo`; 185 §3.12, T7): nút «Luyện hoá» mở bảng M5, thanh lĩnh hội đầy thì ra bảng M6 (cả ba đường: luyện, hấp thụ mô phỏng, vận công lâu ngày). Tự vận như cũ, không rủi ro. Vận công: luyện hoá Hỏng nạp 70 %, Đạt nạp đủ, Viên 120 %; lĩnh ngộ Hỏng thanh còn 90 %, Đạt lên tầng, Viên lên tầng và tầng sau từ 10 %. Không có trò: vật / công pháp thấp hơn người chơi quá một đại cảnh giới, tầng bình cảnh, NPC, mô phỏng, bot, `?tro=0`.
- **Luôn tự vận** (`he/thu_thach.js`, T5): ô bật trong bảng thử thách và Đạo tu, lưu cùng ván (`S.tht.tu`). Ngưỡng: tự gieo khi tới, chờ lành thương / đủ tinh lực; đan theo ô riêng (mặc định không). Phá quan luôn hỏi. Luyện hoá, lĩnh ngộ có ô riêng.

## 3. Test case (cho `test_case/tu_hanh.md`)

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

## 4. Số tạm

`thu_thach.json` `phu`: chenh 1, lh_hong 70, lh_vien 120, ln_hong 10, ln_vien 10 (theo §3.12). M5, M6 dùng thông số sẵn của trò; ở nấc thấp lấy mức đầu (M5 10 hạt tạp, M6 mức 1).

## 5. Quyết định tạm / chỗ đặc tả chưa nói

- Tải lại giữa bài = Hỏng của chỗ đó (§3.6). Tải lại khi bảng lĩnh ngộ đang chờ: bảng còn, không phạt. Bảng luyện hoá chưa bấm thì mất theo lần tải (chưa trừ gì).
- Bảng lĩnh ngộ không có «Để sau» (Tự vận không mất gì).
- **Lĩnh ngộ chỉ chờ khi trình duyệt đã có người bấm** (`navigator.userActivation`): script đo / ca kiểm gọi `KN.tu` vẫn lên tầng như cũ. Đo bằng JS trong trình duyệt muốn thấy bảng thì đặt `THT.nguoi = true`. Trình duyệt quá cũ không có `userActivation` thì không có trò lĩnh ngộ.
- Vận công lâu ngày (`DP.tuTang`) cũng lên tầng tâm pháp nên cũng chờ trò (đặc tả chỉ nêu `ky_nang`, `hap_thu`).
- Thanh đang chờ giữ cả phần thừa (> 100 %); Đạt / Tự vận chuyển sang tầng sau như cũ, Hỏng đặt về 90 % (mất phần thừa; kho hấp thụ thì không mất). Viên: tầng sau = max(10 %, phần thừa).
- Luyện hoá Hỏng / Viên: nhờn thuốc vẫn tính theo dược lực của vật (không theo phần nạp được). Trần giữ như `TUH.luyenHoa` cũ (ngưỡng); luyện hoá cũ không chặn ở bình cảnh.
- Độ chắc ở M5 / M6: ngộ tính + số lần hỏng cùng chỗ + bị thương.
- «Luôn tự vận» ngưỡng gồm cả ngưỡng thanh phá quan (`ngq`); đang giữa sự kiện thì chờ; xét ở mỗi lượt vẽ lại màn (gồm sau qua tháng). Có thêm một dòng nhật ký khi chờ lành thương.

## 6. Chỗ cần nhìn bằng mắt

1. Bảng M5 / M6 và các ô tuỳ chọn ở 360×780 và 1280×720.
2. Bảng M6 bật lên ngay sau tu luyện / sau trận / giữa hộp thoại chỉ điểm có chồng khó chịu không.
3. Ô tuỳ chọn trong Đạo tu bấm được và đổi trạng thái.
4. Tần suất gặp M5 / M6 mỗi đời (§6 mục 10) phải chơi thử mới biết.
