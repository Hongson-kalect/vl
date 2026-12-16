# 130 — Đan theo dải, liều lượng + kháng đan, chỉ số NPC thật (N9e) — BÀN 2026-12-16, CHƯA CODE

Liên quan: `129` (bình cảnh / thiên tài địa bảo), `105` (chỉ số gốc, §8 NPC), `127` (nghề phụ đan sư), `126` (N9e, N4 chậu tiêu). Ghi chú nối: binh khí / rèn **tách sau** (chốt người dùng 2026-12-16).

## 1. Đã chốt (người dùng 2026-12-16)
1. **NPC có chỉ số thật** (hướng b), không dùng băm `BNH.thieuNpc` nữa; điều kiện dùng đan đọc chỉ số đang có.
2. **Đan theo DẢI** (5 đại cảnh giới), không theo từng nấc. **Hiệu quả theo liều lượng đã dùng và chỉ số đang có.**
3. **Kháng đan** theo lượng đã dùng và chỉ số hiện tại (cùng luật cho người chơi và NPC).
4. Binh khí / rèn / nâng cấp: làm sau, không trong bước này.

**Chốt thêm (người dùng, lượt sau):** (Q1) **GIỮ đan trợ đột phá** — đính chính: Q8 của `hap_thu.js` chỉ nói về đột phá trong *mô phỏng*; đột phá thật có tỉ lệ (`DP.tiLeChung`: nền theo nấc + đan `CF.dan` 0,15/món, tối đa `danMax` 2 + chỉ số vượt ngưỡng ×0,15 + hộ pháp…) và 105 mục 4 ghi rõ "tăng tỉ lệ bằng chỉ số vượt ngưỡng, đan, hộ pháp". Đan là đường cho người chỉ số vượt ngưỡng chưa cao. (Q2) chỉ số NPC bám tiến độ `td` ở bước đầu, **chỉnh lại ở N10** (tăng theo hành động). (Q3) **NPC đột phá như người chơi**: cùng cổng chỉ số (`DP.csCong`), cùng tỉ lệ (`tiLeChung` với đan + vượt ngưỡng + hộ pháp), vì NPC đã có nhu cầu thật.

## 2. Hiện trạng cần thay (kiểm 2026-12-16)
- Đan tăng tốc (N9b): hằng số `he 0,4` một tháng, mua hay không chỉ do bạc dư ≥ 6 tháng lương → ~0,87 triệu bạc chìm / 36 tháng. Không xét chỉ số, không có liều, không có kháng.
- NPC không có chỉ số: chỉ `p.td` so `DP.can`. Hai chỉ số "thiếu" của NPC là băm (id, nấc).
- Người chơi: `S.cs` 6 chỉ số, `CS.F(n)` ngưỡng đầy, `CS.tran(n)` trần, `DP.csCong(n)` chỉ số cổng đột phá.

## 3. Đề xuất: chỉ số NPC thật (hướng b)
- `p.cs = {STR,AGI,VIT,END,PER,SPR}` (6 số, ~7 KB cho 156 NPC; chỉ lưu khi lần đầu cần, dựng theo băm để tất định).
- **Khởi tạo:** `F(nấc) × (0,85…1,15)` theo băm + thiên theo nghề / binh khí chủ tu (`CS.BK`) / thân phận (võ sĩ lệch STR–AGI, thầy lang lệch PER–SPR…) — đúng ý 105 §8 "±15 %".
- **Tăng:** theo hành động đã làm (luyện võ → chỉ số chính của binh khí; tu luyện → SPR / END; việc nặng → STR / VIT), kẹp trần `CS.tran(nấc)`. Đột phá giữ điểm, F đổi (như người chơi).
- **Cổng đột phá NPC = như người chơi** (chốt Q3): dùng `DP.csCong(nấc)` ở mọi nấc; NPC thử đột phá bằng `tiLeChung` với `dan` (đan trợ), `vuot` (từ chỉ số thật), `hoPhap`. Vì chỉ số bám `td` (Q2) nên ban đầu không làm NPC chậm hơn; đo lại 365 ngày sau khi bật, chỉnh ở N10.
- Thay `BNH.thieuNpc` bằng chỉ số thật: "thiếu" = các chỉ số của `csCong` đang dưới `dau·F`.

## 4. Đề xuất: đan theo dải
**Bốn loại đan** mỗi dải (5 dải × 4 = 20 mẫu, phẩm hạ / trung / thượng = vị trí nấc trong dải, hiệu lực +15 % mỗi bậc):
| Loại | Tác dụng | Chỉ số chính (điều kiện) |
|---|---|---|
| Tăng tốc | tu vi ×(1+he) trong tháng dùng | SPR + END |
| Bồi chỉ số | cộng điểm bình cảnh (129) / đẩy chỉ số cổng qua dải | chỉ số đích theo hồ sơ nguyên liệu |
| Dưỡng | hồi thương, nới ngưỡng chịu liều tháng sau | VIT |
| Trợ đột phá | +`CF.dan` (0,15) tỉ lệ đột phá mỗi viên, tối đa 2 viên khi xung (`danMax`); mất nếu bế quan bị phá / hỏng | đã đạt cổng chỉ số đột phá (không đòi thêm) |
- **Công thức:** nguyên liệu dải d, một vị chủ (nguyên tố ứng chỉ số đích) + một vị dẫn (dược liệu cùng dải); tận dụng `BNH.hoSo` / `TN.nl`. Giá `KTE.gia('dan_*', dải) × phẩm`.
- **Nguồn đan:** mua dược điếm / thương nhân (`TN.dd`), nhờ / thuê đan sư (bảng huyện nha, N9d), tự luyện (nghề phụ 127 khi có), đấu giá, được cho.

**Hiệu quả = nền × H(chỉ số) × K(liều):**
- `H = clamp((cs_chính/F(nấc) − 0,6) / 0,4, 0, 1)`: dưới 60 % F đan không thấm ("hư bất thụ bổ"), đầy F thì trọn.
- `liều` `p.lieu[loại]` cộng 1 mỗi viên (×phẩm), **tan 30 %/tháng**.
- `chịu = chiu0 · cs_chính/F(nấc)` (chỉ số cao chịu được nhiều hơn; đan dưỡng nới thêm).
- `K = 1/(1 + liều/chịu)`: kháng đan. Quá liều (`liều > 2·chịu`) → độc: bị thương nhẹ, `K = 0` tháng đó.
- Đan trợ đột phá nhân thêm `K(liều)`: viên thứ hai trong cùng đợt xung có liều cao hơn nên kém hơn; cùng luật kháng.
- **Lợi / hại hai đường nâng tỉ lệ:** *chỉ số vượt ngưỡng* — bền, không tốn bạc, nhưng phải luyện lâu, tối đa +0,15 (kẹp ở trần `CS.tran`); *đan* — nhanh, tối đa +0,30 (2 viên), người chỉ số vừa đủ vẫn dùng được, nhưng tốn bạc (sink), mất khi hỏng, bị kháng theo liều. Hai đường cộng dồn trong `tiLeChung`, tổng bị kẹp `tran` (0,95 / 0,9).
- Mọi số (`chiu0`, 0,6, 30 %…) là TẠM, chỉnh ở đợt chỉnh số cuối (không chỉnh khi đang bàn cơ chế).

## 5. Cổng B3 (mọi hành động mới)
| Hành động | Nguyên nhân | Hệ quả | Tin ai biết | Trùng hệ cũ / lưu nạp |
|---|---|---|---|---|
| NPC mua / dùng đan | kẹt chỉ số / bình cảnh, đủ bạc, `H > 0`, liều dưới chịu (tính cách liều lĩnh `mo_cuong` bỏ qua một phần) | bạc chìm, tu vi / điểm bình cảnh tăng, liều tăng | chỉ người liên quan | thay `BNH.danNpc`; `p.lieu`, `p.cs` lưu trong NPC |
| Quá liều | cố dùng khi liều ≥ chịu | thương nhẹ, mất đan | không | dùng `p.bt` có sẵn |
| Nhờ / thuê luyện đan | thiếu đan, có nguyên liệu | phí chuyển cho đan sư, ơn | cả hai + nha môn | N9d, bảng huyện nha |

## 6. Q1–Q3: ĐÃ CHỐT (xem §1). Bước kế: N9e-1 chỉ số NPC thật + cổng đột phá NPC; N9e-2 đan theo dải + liều / kháng.

## 7. Bổ sung của người dùng (2026-12-16, khi giao N9e-1) — áp cho N9e-2
- **Đan đột phá chỉ có tác dụng trong tháng hiện tại** (dùng trước khi xung; hết tháng là mất tác dụng).
- **Còn nhiều loại đan khác** dùng ngoài đột phá, dùng "ingame" hoặc **trước khi vào trận**: buff hồi phục, **tích cốc đan** (thay ăn uống — nối N4), đan tăng tu vi, đan tăng công / thủ, hồi nội công… Bảng 4 loại ở §4 chỉ là khung đầu; N9e-2 phải mở rộng thành họ đan: *hồi phục · tích cốc · tăng tu vi · bồi chỉ số · trợ đột phá (trong tháng) · buff trận (công, thủ, hồi nội công; hiệu lực theo trận / theo thời gian)*, vẫn cùng luật liều + kháng.

## 8. N9e-1 ĐÃ LÀM (2026-12-16): `demo/he/chi_so_npc.js` (NCS, `?ncs=0` tắt)
- Chỉ số NPC suy ra (không lưu) từ tiến độ tu vi: `x = đầu + (cuối − đầu)·tiến + thưởng`; `thưởng` = `p.csB` từ thiên tài địa bảo, xoá khi đột phá. v_b theo băm, +0,35 cho hai chỉ số của binh khí chủ tu (băm theo id).
- Cổng đột phá NPC = người chơi: `NCS.du(p)` (mọi chỉ số `DP.csCong`) đứng trước `NHQ.thuDotPha`; `vuot` chỉ số vượt ngưỡng đưa vào `DP.tiLeChung` (npc_hq.js). Các điều kiện nấc khác (tâm pháp, thắng người, thiên kiêu…) vẫn `CF.boDk` (NPC chưa theo dõi được).
- `BNH.thieuNpc` = chỉ số cổng chưa đầy (thay băm): vật bình cảnh phải khớp chỉ số cổng của nấc → vật khớp hiếm hơn, NPC kẹt bình cảnh nhiều hơn.
- Đo 1 hạt × 36 tháng (cùng hạt, `?ncs=0` so với bật): đột phá thành 90 → 79 (−12 %); gọi thử 1195 → 862; chặn vì thiếu chỉ số 0 lần (vì chỉ số bám tu vi, đúng Q2). `DO.nhieuHat` khôi phục trạng thái sau mỗi hạt nên không đo nấc trung bình được sau chạy — đo bằng đếm trong lúc chạy. Chỉnh số để đợt cuối / N10.

## 9. N9e-2 ĐÃ LÀM (2026-12-16): `demo/he/dan.js` (DAN, `?dan=0` tắt)
- **Họ đan:** tang_tu · boi_cs · dot_pha · hoi_phuc · tich_coc · buff_cong / buff_thu / buff_noi, mỗi dải 1–5 × phẩm hạ / trung / thượng; tên vật `Đan … <phẩm> (dải d)`; mua ở dược điếm (`TN.dd`, 43 nút) giá `KTE.gia('dan_hoi_hp', dải) × hệ số loại × phẩm`, bạc chìm.
- **Hiệu quả = phẩm × H(chỉ số) × K(liều)**: H = (x/F − 0,6)/0,4 kẹp 0–1; liều tan 30 %/tháng; chịu = 3·x/F; K = 1/(1+liều/chịu); liều > 2·chịu → độc (bị thương 2, hiệu quả 0). Đan dải cao hơn dải đang đứng: không thấm; dải thấp: ×0,4. Cùng luật cho người chơi (`S.cs`) và NPC (`NCS.cs`).
- **Tác dụng trong tháng:** tang_tu (`p.dan`), dot_pha (+0,15 tỉ lệ mỗi viên, tối đa `danMax` 2; NPC qua `DP.tiLeChung` `dpNpc`, người chơi qua `DP.tiLe`), buff trận người chơi dùng `S.buff` sẵn có (hết hạn sau 1 tháng), boi_cs cộng điểm bình cảnh (+ thưởng chỉ số), hoi_phuc giảm thương, tich_coc đặt `coc.den` (chờ N4). NPC mua / dùng tang_tu, boi_cs, dot_pha, hoi_phuc (buff trận, tích cốc NPC: chưa — cần trận / ăn uống thật).
- **Giờ NPC:** đan NPC mua SAU khi mô phỏng tháng vừa qua nên `den` = tháng kế (`idx()+1`); người chơi `den = idx()`.
- **Sửa lỗi nền (N9b):** `dN` trong binh_canh.js dùng `CG.dai` trả TÊN đại cảnh giới → so sánh số hỏng, kiểm dải vật bình cảnh không chạy, `BNH.can` luôn 1. Đã đổi sang `dai(n)` số. Từ nay vật mở bình cảnh phải đúng dải, `can` 1 / 1,5 / 2 / 2,5 / 3,5.
- **Đo (1 hạt × 36 tháng):** đột phá thành 77 (không đan) → 135 (có đan); đan chìm ~1,3 triệu bạc / hạt-24 tháng: NPC nhanh hơn rõ nhưng sink quá nặng (chờ N4: thu nhập + phí tu luyện) → chỉnh ở đợt cuối. Chưa làm: kháng đan hiển thị cho NPC, đan buff cho NPC trong trận, người chơi nhờ / thuê luyện (N9d + nghề 127), đan trợ đột phá hiển thị trong màn đột phá cũ.
