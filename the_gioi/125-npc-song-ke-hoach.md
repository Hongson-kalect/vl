# 125 — NPC "sống": kế hoạch thiết kế (đề xuất, chờ chốt)

Mục tiêu: **tắt người chơi đi, thế giới Đại Dực vẫn tự diễn ra nhiều loại chuyện nối nhau** — người giúp người, người báo thù, người tranh chức, người rủ nhau đi bí cảnh. Người chơi vào thì chỉ là một nhân vật nữa trong mạng đó, không phải trục.
Nền: phân tích 2026-12-15 (đo 24 tháng `?dd=1`: NPC 0 lần đổi nút, quan hệ chỉ trong cùng nút, 0 thù cùng thế lực, giúp đỡ 3 vụ / tỉ thí 1732). Số đều **tạm**.

## 1. Nguyên tắc
1. **Một cơ chế chung, không viết từng vụ.** Mọi chuyện lớn (báo thù, kiếm đồ giúp, tranh chức, đi bí cảnh) là một **Ý ĐỊNH** có các bước; thêm chuyện = thêm một dòng dữ liệu mẫu, như `hanh_dong.json` hiện có.
2. **Ý định sinh từ trạng thái, không từ xác suất trần.** Cần (bị thương, kẹt đột phá, người thân chết, chức trống, bí cảnh sắp mở) + tính cách + quan hệ → mới có ý định.
3. **Chuyện phải để lại dấu**: quan hệ đổi, tin lan, thế lực đổi, vật đổi chủ. Không dấu = không tính là sống.
4. **Chạy giống người chơi**: NPC dùng đúng luật di chuyển, giờ, đột phá, trận NPC–NPC (công thức) đã có; mô phỏng gộp theo tháng như hiện nay.
5. **Không để thế giới sụp**: có van (dân số bù bằng kế vị, bạc không lạm phát, người mạnh không giết sạch). Đo bằng bộ kiểm không-người-chơi (§5).

## 2. Khung chung

### 2.1 Di chuyển (W0 — nền, làm trước)
- Gỡ chặn `di_lai` (hiện `boiNpc` ×0,3 cho người có thân phận → 0 người đi). Thay bằng **mẫu đi lại theo thân phận**: thương nhân/giang hồ/tán tu hay đi; quan lại, tuần tra, đệ tử nội môn ở cố định, ra ngoài khi có **lệnh** (ý định hoặc nhiệm vụ).
- Đi theo đường thật (`ADJ`, km, giờ) như người chơi; ở lại nút đích ≥ 1 đoạn kế hoạch; có "nhà" (`p.nha`) để quay về.
- Kiểm: 10–25 % NPC đổi nút mỗi tháng; tin lan và truy sát đo lại.

### 2.2 Sổ ý định `p.yd[]`
Mỗi NPC tối đa 2 ý định đang chạy. Một ý định:
`{ k: loại, doi: id người/vật/chức, buoc: [...], han: ngày, nong: độ quyết, dong: [id người cùng làm] }`.
- Mỗi tháng, trước khi xếp kế hoạch tháng (`NKH`), mỗi NPC **xét sinh ý định** theo bảng nguồn (§3); có ý định thì ý định cho thêm trọng số tag/hành động vào `CHON` (qua `NHQ.wThem/dsThem`, đúng chỗ bị thương đang dùng) và có thể **chỉ nút đích**.
- Bước = hành động có sẵn (đi, tìm tin, tu luyện, tham hiểm, tranh đoạt, thách đấu) + vài bước mới nhỏ (cho đồ, chữa, mời, thề). Hết hạn / hoàn tất / mục tiêu chết → đóng, ghi kết quả.

### 2.3 Lời mời & nhóm (kéo nhau đi làm)
- `moi(A, B, viec)`: A có ý định cần người (đi bí cảnh, báo thù, săn thú, thách đấu hộ). Chọn ứng viên theo bond (hảo cảm ≥ 40 hoặc cùng thế lực/thầy trò/đồng bọn), nấc hợp, **tính cách người nhận** (trọng nghĩa / hào phóng dễ nhận; cô độc / đa nghi khó).
- B nhận → B nhận ý định "theo A" cùng đích, **bị ràng** tới khi xong hoặc hết hạn; từ chối → hảo cảm đổi nhẹ. Nhóm tối đa 4 (tạm).
- Nhóm đi cùng nút, chia phần thưởng theo vai (khởi xướng nhiều, người mạnh nhiều); chết/bị thương chia theo công thức trận nhóm đơn giản (tổng sức nhóm vs sức đích), không dựng trận thật.

### 2.4 Quan hệ nâng cấp (W1)
- **Bảng quan hệ thế lực** `quan_he_the_luc[a|b]` 5 mức: đồng minh · hữu hảo · trung lập · đối địch · thù truyền kiếp (+ ghi lý do). Vào `QH.theLuc` (thay 0,5/0), vào xác suất tranh đoạt, mời nhóm, báo thù liên đới.
- **Nhãn mới**, mỗi nhãn kèm số + sự kiện: `an_nhan` (được cứu/giúp lớn → nợ ân, trả bằng giúp lại), `no` (nợ bạc/vật, hạn), `tinh_dich` / `doi_thu_chuc` (cùng ứng cử một chức), `no_mau` (người thân bị giết, nặng hơn `thu`, thành ý định báo thù), `dong_bon` (cùng nhóm đã hoàn tất việc chung).
- Thù **trong cùng thế lực** được sinh khi tranh chức / chia chiến lợi phẩm lệch.

## 3. Các chuyện cần có

| # | Chuyện | Nguồn sinh ý định | Các bước | Dấu để lại |
|---|---|---|---|---|
| a | **Chữa thương cho nhau** | B bị thương nặng, A có hảo cảm ≥ 45 (hoặc nhãn thầy/bạn/ân nhân), A biết y thuật hoặc có thuốc / đủ bạc | A đi tới B (hoặc đưa B tới y quán) → trả phí hoặc dùng thuốc → B khỏi sớm | `an_nhan` +, hảo cảm +, tin "A cứu B" |
| b | **Cho đồ đột phá** | B kẹt bình cảnh (`DP.du` đủ tu vi, thiếu vật hỗ trợ), A có vật trong `bau` hoặc làm được (`che_tac`), A trọng nghĩa/nhân từ/thầy B | A đưa vật (hoặc luyện cho) → B tự thử đột phá với bonus vật | `an_nhan`, B lên nấc, tin |
| c | **Kiếm đồ cho người yếu** | A (thầy, trưởng nhóm, người thương gia đình, hào phóng) thấy B/đệ tử **thiếu** (nguyên liệu công thức, công pháp, thuốc) mà A mạnh hơn | A đi vùng thú / điểm thu thập / chợ / bí cảnh nhẹ tìm → quay về trao | đồ chuyển chủ, hảo cảm, chuỗi (A đi săn → gặp thú → bị thương → cần chữa = chuyện a) |
| d | **Báo thù** | `no_mau` hoặc thù ≥ 60 + động cơ (người thân chết, bị cướp, bị hãm hại thua) + đủ sức hoặc có viện | tìm tin nơi ở kẻ thù (qua `TL`) → so sức (`danh()`) → thiếu sức thì **mời nhóm** hoặc luyện tới đủ → tới ra tay (ám sát / thách đấu / phục kích theo tính cách) | kẻ thù chết/bị thương, thù lan sang người thân của bên thua → **chuỗi thù** |
| e | **Rủ nhau làm việc** | xem §2.3 | gồm đi bí cảnh, săn thú hiếm, tỉ thí nhóm, bảo kê thương đoàn | `dong_bon` |
| f | **Tranh chức vụ** | chức trống (chết / giam / thăng / về hưu) hoặc cấp trên yếu đi | mở **cuộc đua** (§4) | người đứng đầu đổi, thế lực đổi hướng |
| g | **Đi bí cảnh** | tin bí cảnh sắp mở (`TL`) + đủ nấc + tham/tò mò | đi (một mình hoặc theo lời mời) → trận trong BC theo công thức → chia đồ, chết/thương | đồ quý chuyển tay → kéo theo tranh đoạt (`TDO`) |
| h | **Truyền thụ / nhận đệ tử** | người nổi trội thiếu thầy, thầy thiếu truyền nhân | thử, nhận (`thay_tro`), dạy mỗi tháng | nấc đệ tử tăng nhanh, thầy được tiếng |
| i | **Giải oan / bảo lãnh** | người thân hoặc ân nhân bị giam | nộp bạc / nhờ quan / cướp ngục (hiếm) | người được thả, quan hệ với nha môn đổi |

Tính cách quyết **ai** làm và **cách** làm (nhân từ cứu, nóng nảy xông, âm hiểm đầu độc, tham giữ lại phần). Dùng lại `tag_w`, `trS`, `phanUng` kiểu `xa_hoi.js`.

## 4. Tranh chức vụ (f) — chi tiết
1. **Mở cuộc đua**: khi chức trống hoặc cấp trên ≥ N tháng bất lực. Ứng viên = người cùng thế lực cấp kề dưới (đủ nấc tối thiểu) + tham/hiếu thắng từ ngoài (nếu thế lực mở).
2. **Điểm** = uy tín (nấc, công trạng, danh vọng `DV`) + phe (số người thân/bạn trong thế lực) + thủ đoạn.
3. **Thủ đoạn là hành động thật** NPC làm trong kỳ: hãm hại bằng lời / vu oan (`ham`, đã có) · hối lộ (mất bạc, đổi phiếu) · kéo phe (mời, hứa) · thách đấu ứng viên khác (`thach`) · ám toán (tà ác). Người chơi cũng làm được một số việc này (bước sau).
4. **Chốt** sau 1–3 tháng: điểm cao nhất lên; người thua: ghen (`doi_thu_chuc`), bỏ đi, hoặc lập phe → nội chiến nhỏ (thù trong thế lực, §2.4).
5. Dùng lại chuỗi kế vị `vong_doi.js` làm **mặc định khi không ai tranh**.

## 5. Cái giữ thế giới không sụp & kiểm "không người chơi"
- **Van**: bạc NPC có trần/sàn (lương, trộm chỉ chuyển không in thêm); `vital` mở dần (lãnh đạo chết được nếu bị nhóm đông đánh, kế vị ngay); NPC mới sinh bù (đã có); thù có phai, hoà giải, trọng tài (nha môn, sư môn).
- **Bộ kiểm** `tools/he/x28_do_npc_song.js` (hoặc harness trình duyệt): người chơi **không hành động**, chạy 2–5 năm × nhiều hạt, báo:
  1. đa dạng: số loại chuyện khác nhau / tháng, không loại nào > 40 %.
  2. chuỗi nhân quả ≥ 3 bước (vd: cứu → đi săn giúp → bị thương → được cứu) đếm được ≥ X chuỗi / năm.
  3. đổi chức vụ ≥ 1 / năm cho vài thế lực, không thế lực nào "đứng yên" 5 năm.
  4. dân số + nấc trung bình ổn định; không NPC nào kẹt cô lập; số chết/năm trong khoảng.
  5. quan hệ xuyên nút ≥ 30 % mối; có thù cùng thế lực; kết nghĩa/đệ tử > 0.
  6. nhật ký "tin" đọc được thành chuyện (đọc mẫu 30 dòng bằng mắt).

## 6. Lộ trình (mỗi bước một mục tiêu, kiểm được, xong tự commit)
| Bước | Việc | Xong khi |
|---|---|---|
| W0 | Di chuyển NPC (gỡ ×0,3, mẫu đi lại theo thân phận, nhà) | 10–25 % đổi nút/tháng, bot không lỗi |
| W1 | Quan hệ thế lực + nhãn `an_nhan`, `no`, `no_mau`, `doi_thu_chuc` + dữ liệu | bảng có số, `QH.theLuc` đọc được; thù cùng thế lực > 0 |
| W2 | Khung Ý ĐỊNH `p.yd` + lời mời/nhóm + nhật ký (chưa có chuyện cụ thể) | chạy rỗng không lỗi; thêm 1 mẫu thử qua dữ liệu |
| W3 | Giúp nhau: chữa (a), cho đồ đột phá (b), kiếm đồ (c) | đo 12 tháng: ≥ X vụ mỗi loại; đột phá NPC nhanh hơn rõ khi có người giúp |
| W4 | Báo thù (d) + chuỗi thù + mời nhóm | chuỗi 2 thế hệ xuất hiện trong 3 năm; không giết sạch |
| W5 | Tranh chức (f) | ≥ 1 cuộc đua có phe, có thủ đoạn, có người thua đi tiếp |
| W6 | Đi bí cảnh theo nhóm (g) + chia đồ → `TDO` | NPC vào BC thật, có chết / thương / đồ đổi chủ |
| W7 | Truyền thụ (h), giải oan (i) | thầy–trò tự hình thành |
| W8 | Bộ kiểm §5 + cân bằng + người chơi chen vào (nhận lời mời, làm chứng, mua chuộc) | đạt cả 6 chỉ tiêu §5 |

Ước lượng: W0–W2 là nền (không có chuyện nhìn thấy); từ W3 mỗi bước thêm một loại chuyện thấy được.

## 7. Cần chốt trước khi làm (hỏi người dùng)
1. **Nhịp**: mô phỏng gộp theo tháng giữ nguyên (chạy được nhưng chuyện lớn xảy ra "trong một tháng" không thấy chi tiết) hay thêm lượt theo tuần cho chuyện có ý định? Đề xuất: giữ tháng, ghi bước vào nhật ký.
2. **Cái chết**: cho phép lãnh đạo (`vital`) chết bởi NPC không? Đề xuất: có, nhưng chỉ khi nhóm ≥ 3 + thế lực thù; thế lực luôn có người kế.
3. **Nhóm có bị ràng**: đã nhận lời mời thì bỏ giữa chừng có hậu quả (mất hảo cảm)? Đề xuất: có, nhẹ.
4. **Giao diện**: các chuyện này thấy ở đâu — Sổ thiên cơ (nghe tin theo nguồn) hay thêm "Tin giang hồ" tổng? Đề xuất: dùng `TL` hiện có, không thêm màn.
5. **Số NPC**: hiện 129; chuyện nhóm cần đủ người. Giữ 129 hay tăng ở thành/sơn môn? Đề xuất: đo xong W0–W2 rồi quyết.
6. **Ngoài Đại Dực**: bản này chỉ trong nước; thương nhân/bí cảnh vượt biên có tính không? Đề xuất: chưa.
