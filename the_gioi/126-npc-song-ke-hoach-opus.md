# 126 — NPC "sống" ở bản thử Đại Dực: kế hoạch độc lập (2026-12-15)

> Phạm vi: `demo/index.html?dd=1` (129 NPC, 29 nút). Mục tiêu: không có người chơi, thế giới vẫn tự đẻ ra nhiều chuyện **nối nhau** và **nhiều màu**.
> Tài liệu chỉ là kế hoạch, chưa sửa code. Mọi số ghi "tạm" là số đặt để đo, chưa chốt. Không đọc `125-*.md` (cố ý giữ độc lập); chỉ đối chiếu với bản tóm tắt được giao.

---

## 0. Tóm tắt

- **Kiến trúc chọn: "Nhu cầu → Mục tiêu → Bảng nhờ" (bảng đen chung), chạy theo bước tháng.**
  1. *Nhu cầu* (mở rộng `NKH`, đúng bảng 10 nhu cầu đã có ở `the_gioi/104` §2) sinh *mục tiêu* nhiều bước cho từng NPC (`p.mt`).
  2. Khi một mục tiêu cần người khác (chữa thương, xin đan, báo thù khi mình yếu, đi bí cảnh…), NPC **đăng lời nhờ** lên *bảng nhờ* (`S.nho`) ở nút / thế lực của mình. Người khác **tự kéo việc về** (pull) qua `CHON`: lời nhờ là một hành động ứng viên, nặng nhẹ theo quan hệ + tính cách. Một lời nhờ có người nhận **chính là một đoàn**.
  3. Mọi việc xảy ra ghi vào *sổ sự* (`S.su`) kèm `nguon` = sự kiện gây ra nó → đo được chuỗi nhân quả và dựng "biên niên" cho người dùng đọc.
- **Vì sao không chọn "sổ ý định + lời mời đẩy (push)"**: lời mời đẩy phải duyệt cặp (người mời × người được mời) và mỗi loại chuyện tự viết luật mời riêng; bảng nhờ thì một luật chọn chung (`CHON`), chi phí O(số lời nhờ × số người quen), tự đi xuyên nút qua tin đồn / thế lực, và **người chơi nhận được đúng cùng lời nhờ đó** về sau (móc người chơi miễn phí). Ý định và nhu cầu không tách hai hệ: ý định = mục tiêu sinh từ nhu cầu đã duyệt ở 104.
- **Thứ tự**: đo trước (bộ kiểm không-người-chơi là bước 1, không phải bước cuối) → sửa gốc (di chuyển có đích, quan hệ thế lực từ dữ liệu đã chốt, vài lỗi) → khung bảng nhờ + sổ sự → từng loại chuyện, mỗi bước chứng minh bằng chỉ tiêu.

---

## 1. Kiểm chứng hiện trạng (đọc code, 2026-12-15)

Các số đo của phiên khác khớp với code; dưới đây là **nguyên nhân gốc** (file:dòng) — quan trọng hơn số.

| # | Hiện tượng | Nguyên nhân trong code |
|---|---|---|
| H1 | NPC không đổi nút (0 đoạn `di_lai`) | Công thức `di_lai` (hanh_dong.json) chỉ có tag tính cách (`to_mo ++`, `phong_tung/co_hoi/tham_vo +`) — **không tag nhu cầu nào đẩy nó**, trong khi `ngheo 3 / yeu 2 / thieu_cong_phap 2,5` đẩy việc khác (`nhu_cau.js:20,28-30`). Thân phận ×0,3 (`chon.js:56`), chọn rồi chỉ 50% thật sự đi (`nhu_cau.js:105`), đích **ngẫu nhiên**, không có "về nhà". Ngoại lệ duy nhất: đi y quán khi bị thương (`nhu_cau.js:89-93`). |
| H2 | Có lối dịch chuyển tức thời không trả về | `XH.ngay`: kẻ thù h ≥ 60 "tìm tới" đặt `A.node = B.node` và không bao giờ về (`xa_hoi.js:174`). Khi bật di chuyển thật thì đây là đường trôi dạt — phải gộp vào luồng di chuyển mới. |
| H3 | Quan hệ khác nút 47/575 | QH chỉ ghép cặp **cùng nút** (`quan_he.js:133-151`); quan hệ khác nút chỉ là nhãn gieo lúc tạo (`demo.js:113-114`). Hệ quả trực tiếp của H1. |
| H4 | Thù trong thế lực = 0 | Đồng liêu khởi đầu a 8 f 4 (`quan_he.js:20`) + thế lực +0,5 trong độ hợp; **không có xung đột lợi ích** nào (chức vụ, chia chiến lợi phẩm, tài nguyên) — thù chỉ đến từ tính cách khắc nhau. |
| H5 | Không có quan hệ thế lực | `QH.theLuc` = 0,5 cùng thế lực, 0 khác (`quan_he.js:47`). **Nhưng dữ liệu đã có và đã chốt**: `the_gioi/du_lieu/quan_he.json` (trạng thái `da_chot_2026-11-19`): thang −3…+2, luật mặc định (nước, khối, lĩnh vực, cha–con) + 95 ngoại lệ. Chưa xuất sang `data_he.js` (`x01` không đọc file này). Có thêm `dai_cuc_phe.json` / `phe_the_luc_99.json` (phe đại kiếp) — **chưa duyệt**. |
| H6 | Giúp đỡ 3 lần / 24 tháng | `giup` chỉ là cho bạc, đòi a ≥ 45, h < 25, tag ≥ 0,45 **và** B.bac < 3 lương (`xa_hoi.js:158-159`) — mà nhu cầu `ngheo` của NKH đã đẩy ai nghèo đi làm, nên hầu như không ai nghèo. |
| H7 | "Chữa thương cho nhau" hiện vô nghĩa | Thương `p.bt` tính **ngày**, mọi nguồn thương 2–7 ngày (`npc_hq.js:16`, `xa_hoi.js:18-19`), và sang tháng trừ thẳng 30 ngày (`nhu_cau.js:150`) → **mọi vết thương tự khỏi trong tháng**. Bước thời gian tháng (the_gioi/91) làm thang thương ngày mất nghĩa. |
| H8 | "Cho đồ đột phá" chưa có nền | NPC đột phá (`NHQ.thuDotPha`, `npc_hq.js:61-76`) **không dùng vật hỗ trợ**; NPC không mua đan; `p.tui` chỉ có từ cơ duyên / bí cảnh. Người chơi thì có (`dot_pha.js:211,262`). |
| H9 | Tỉ thí 1732 / ~2400 vụ (~70%) | Điều kiện rẻ (a ≥ 45 + hiếu thắng/mơ cuồng, cảnh giới kề), xét 6 đợt mỗi tháng. **Lỗi**: tỉ thí làm `p.tv += 1` (`xa_hoi.js:133`) nhưng `NHQ.dam` xoá `p.tv` (`npc_hq.js:153`) → tỉ thí không có tác dụng gì ngoài +6 hảo cảm. |
| H10 | Kế vị không có tranh | `VD.dien` kéo chuỗi tự động: người cấp dưới gần nhất, nấc cao nhất lên thay (`vong_doi.js:49-65`). Thiết kế đã chốt khác (the_gioi/21 §9.1, 2026-11-19): **tổ chức chiến đấu** lên cấp bằng *thách đấu + điểm thành tích / cống hiến*; **tổ chức không chiến đấu** chỉ lên khi *có chỗ trống*. NPC chưa có uy tín / cống hiến. |
| H11 | Nhu cầu mới làm 5/10 | 104 §2 đã có: `chuan_bi_dot_pha`, `lanh_nan` (an toàn), `cong_hien` (địa vị), `bao_thu`, `truyen_thua`, `tham_do`. NKH mới làm `ngheo, yeu, thieu_cong_phap, tho_gia, gan_ket` (+ `bi_thuong`). 104 §3 cũng đã chốt quy tắc "**di chuyển có đích, xong thì về nơi làm**". |
| H12 | Ràng buộc tất định / mô phỏng | Mô phỏng chạy trên bản sao: `TG.chup` chỉ chụp `S, NPCS, REL, R.v, seed, TEN_USED` (`the_gioi.js:12-16`). Mọi trạng thái mới phải nằm trong `S` / `p.*`; mọi ngẫu nhiên qua `RNG.bam(... RNG.hatLech ...)` như NKH, không `Math.random`. |
| H13 | Nhịp chạy thật | QH gộp 30 ngày một lượt (`quan_he.js:16,160-165`), XH xét trong 6 đợt; `npcXH` cũ vẫn chạy mỗi ngày và còn khối "bạn chăm sóc người bị thương" (`demo.js:211-212`) chồng lên QH. Bước NPC chính: `TH.npcThang = NKH.thang` (`nhu_cau.js:157`), áp đoạn kế hoạch theo đồng hồ tinh lực (`NKH.tien`). |
| H14 | NPC không tiêu bạc sinh hoạt | Có nguồn (`lam_viec`) nhưng không có chậu tiêu thường xuyên (chỉ chữa thương, mua công pháp, bị cướp/phạt). Khi thêm cho/tặng/chuộc người, bạc sẽ dồn — cần chậu tiêu trước. |

---

## 2. Kiến trúc

### 2.1 Ba tầng, một nhịp tháng

```
Nhu cầu (NKH, mỗi tháng)  ──►  Mục tiêu p.mt (≤ 2, nhiều bước, có hạn)
        │                              │ bước cần người khác
        ▼                              ▼
   CHON chọn việc  ◄────── ứng viên ── Bảng nhờ S.nho (theo nút / thế lực, lan bằng tin)
        │                                      │ có người nhận = đoàn
        ▼                                      ▼
   NHQ.ap hệ quả  ───────────────►  Sổ sự S.su (mỗi dòng có nguon → chuỗi)
                                               │
                          QH / XH / TL / VD đọc sổ & cập nhật quan hệ, tin, kế vị
```

- **Không thêm vòng chạy mới**: mục tiêu sinh trong `NKH.lap` (đầu tháng), bước mục tiêu thành *đoạn kế hoạch* (đi tới nút X, làm việc Y, về) → áp bằng `NKH.tien` như mọi đoạn. Bảng nhờ khớp người nhận **một lần / tháng** trước `NKH.lap`.
- **Ứng viên vào CHON qua đúng hai cửa đã có**: `NHQ.dsThem` (thêm hành động `giup_nho`, `theo_muc_tieu`) và `NHQ.wThem` (tag nhu cầu mới). Thêm hành động mới = thêm dòng vào `hanh_dong.json` rồi `x01` (theo quy tắc dự án, không sửa tay `data_he.js`).
- **XH giữ nguyên vai** "va chạm khi gặp" (trộm, chế giễu, hoà giải…), nhưng các vụ nặng (giết, trọng thương, cướp) **ghi sổ sự** và **sinh nhu cầu** cho người liên quan → đó là chỗ nối chuỗi.

### 2.2 Vì sao "kéo" (bảng nhờ) tốt hơn "đẩy" (lời mời)

| Tiêu chí | Lời mời đẩy (bản tóm tắt) | Bảng nhờ kéo (đề xuất) |
|---|---|---|
| Chi phí | người mời duyệt ứng viên, mỗi loại chuyện một luật | một luật chọn chung; O(lời nhờ × người quen) |
| Xuyên nút | phải tự viết "đi mời người ở nút khác" | lời nhờ lan theo thế lực + `TL` (tin) như mọi tin |
| Đa dạng người giúp | người mời chọn "tốt nhất" → luôn cùng vài người | người giúp tự quyết theo tính cách / ân / thù → bất ngờ hơn |
| Người chơi | phải làm thêm giao diện mời người chơi | người chơi nhận cùng lời nhờ ở quán / bảng nhiệm vụ / qua người quen |
| Rủi ro | ít | lời nhờ không ai nhận → cần hạn + hậu quả (đó cũng là chuyện: "không ai giúp, hắn ôm hận") |

---

## 3. Mô hình dữ liệu (tất cả trong `S` / `p.*` để TG chụp được)

```js
// mục tiêu của NPC (≤ 2; tạm)
p.mt = [{ id, loai: 'bao_thu'|'chua_thuong'|'dot_pha'|'nang_do'|'tranh_chuc'|'bi_canh'|'truyen_thua'|'lanh_nan'|'tra_on',
          doi: idNPC|null, vat: ten|null, node: id|null, buoc: 0, han: thangIdx, nguon: idSu, nho: idNho|null }]
p.nha  = node gốc (neo; thân phận về đây sau mỗi chuyến)            // H1
p.ut   = uy tín NPC trong thế lực (thành tích + cống hiến; thang như người chơi TLC)   // H10
// bond cặp có sẵn S.bond['a>b'] = {a, h, f}; THÊM một trường:
o.n    = ân (−… +) a nợ b: >0 a mang ơn b, <0 b mang ơn a (tạm: 0–60, phai chậm)    // thay các nhãn an_nhan / no / no_mau
// bảng nhờ = đoàn
S.nho = { id: { id, loai, chu, node, k, pham: 'nut'|'the_luc'|'quen', can: {...}, thuong: {bac, vat}, nhan: [id], can_nguoi: n,
                tt: 'mo'|'du'|'dang'|'xong'|'hong'|'het', han, nguon: idSu } }
// sổ sự (vòng, giữ ≤ 3000 dòng — tạm)
S.su = [{ id, th, loai, a, b, node, k, kq, nguon }]
// quan hệ thế lực động
S.tlqh = { 'C1-01|C1-07': delta }   // điểm thật = quan_he.json (nền, −3…+2) + delta, kẹp; delta trôi về 0
```

Nguyên tắc: **không thêm nhãn REL mới** cho ân / nợ / đối thủ chức — suy ra từ số (`o.n`, `o.h`, `p.mt`). REL chỉ giữ nhãn để hiển thị (bạn, thù, thầy trò, kết nghĩa). Nhãn mới làm phình ngưỡng và lệch với bể hảo cảm / thù đã chốt (`quan_he.js:23-32`).

---

## 4. Các loại chuyện và cách chúng nối nhau

Mỗi loại: **kích** (nhu cầu / sự kiện) → **lời nhờ / mục tiêu** → **ai đáp** → **kết quả** → **móc nối** (sinh nhu cầu / mục tiêu của người khác).

| # | Chuyện | Kích | Ai đáp (trọng số) | Kết quả | Móc nối sang |
|---|---|---|---|---|---|
| C1 | **Chữa thương / cứu người** | trọng thương (cần thang mới, xem Q1); không đủ bạc hoặc không tự đi được | thầy, bạn, người thân, đồng môn cùng / kề nút; tag `nhan_tu`, `trong_nghia`, `thuong_gia_dinh`; thân phận `y_gia` được ưu tiên và lấy phí | người giúp trả bạc / cõng tới y quán / tự chữa; `o.n` += | C9 trả ơn; không ai giúp → `h` với người thân bỏ mặc, "lòng nguội" |
| C2 | **Hộ đạo / cho đồ đột phá** | nhu cầu `chuan_bi_dot_pha` (tu vi đầy, đứng bình cảnh lâu) | thầy (thay_tro), trưởng bối cùng thế lực, bạn có `p.tui` vật hợp nấc; kẻ `tham` đòi giá | cho / bán vật; hộ pháp → giảm rủi ro thương khi hỏng (cần Q2) | thành → danh vọng, đồng môn `ai_ky` ghen (h); hỏng → C1 |
| C3 | **Kiếm đồ cho người yếu** | mục tiêu `nang_do` của người mạnh có đệ tử / người thân yếu hơn ≥ 3 nấc (hoặc nhu cầu `truyen_thua`) | chính người mạnh, có thể đăng nhờ "đi săn cùng" | đi vùng thú / bí cảnh lấy vật → tặng; có thể bị thương / bị cướp đường | C4 nếu bị cướp; C2 cho người nhận |
| C4 | **Báo thù (chuỗi thù)** | người thân / thầy / bạn / đồng môn bị giết hoặc trọng thương; bị cướp vật quý | chính người bị hại (mục tiêu nhiều bước: dò tin → tìm tới → ra tay); yếu hơn thì **tu luyện chờ** (hạn dài) hoặc **đăng nhờ** (đồng môn, bạn, kết nghĩa) | trận; thắng → kẻ thù chết / tàn; thua → C1 và hận sâu hơn | người thân kẻ bị giết có C4 mới; quan hệ thế lực hai bên tụt (C10); người hoà giải chen vào (XH `hoa` có sẵn) |
| C5 | **Rủ nhau làm một việc** (đoàn) | việc nguy hiểm / cần người: thám hiểm vùng sâu, săn hung thú, áp tiêu, đòi nợ, bí cảnh | bạn, đồng môn, kẻ `tham` vì chia phần; `nhat_gan` tránh | tỉ lệ thành tăng theo đoàn (trần — tạm); **chia chiến lợi phẩm** | kẻ `tham` ăn chặn → thù **trong đoàn / trong thế lực** (sửa H4); bỏ rơi đồng đội → thù |
| C6 | **Tranh chức** | chỗ trống (chết, già, bị giam, lên cấp, rời thế lực) | ứng viên = cấp ngay dưới, đủ nấc giữ cấp; theo *kiểu thăng cấp* của thế lực (21 §9.1) | chiến đấu: luận võ + điểm thành tích/cống hiến; không chiến đấu: xét uy tín + tiến cử (hảo cảm người đứng đầu) | người thua: `h` với người thắng (thù nội bộ); bè cánh (bạn ứng viên vận động); tính xấu → **thủ đoạn trước kỳ xét** (XH `ham`, `muu` nhắm đối thủ) |
| C7 | **Đi bí cảnh theo đoàn** | BC có tin + đủ nấc (đã có `den_bi_canh`) | trưởng đoàn đăng nhờ; đồng môn, bạn | giữ suất cho nhau, đoàn này tranh suất đoàn kia (BC đã có cơ chế suất `bi_canh.js:119-124`) | vật độc nhất → TDO tranh đoạt (đã có); kẹt cửa → C1/chết → C4 |
| C8 | **Truyền thụ / thu đồ đệ** | `tho_gia` hoặc `truyen_thua` (104 #9); người trẻ `thieu_cong_phap` | người già chọn người trẻ hợp (độ hợp + ngộ) → REL `thay_tro` (nguồn học `NHQ.nguon` đã đọc thầy, `npc_hq.js:93-97`) | đồ đệ học được công pháp thầy | thầy chết → **di vật / tâm pháp** → tranh giữa các đồ đệ (C6 thu nhỏ) hoặc C4 nếu thầy bị giết |
| C9 | **Trả ơn / đòi nợ** | `o.n` đủ lớn và ân nhân đang có lời nhờ | người mang ơn được cộng trọng số lớn khi xét lời nhờ của ân nhân | giúp → `o.n` về 0 | từ chối trả ơn → mất hảo cảm, tiếng "vong ân" (danh tiếng ác — DV có sẵn) |
| C10 | **Thế lực trả đũa** | thành viên bị người thế lực khác giết, hai thế lực điểm ≤ −1 | lời nhờ cấp thế lực (`pham: 'the_luc'`), người đứng đầu / chấp pháp đăng | đoàn trả đũa sang nút đối phương | `S.tlqh` tụt; đủ thấp → chạm trán gặp là đánh (XH thêm cửa thù thế lực) |
| C11 | **Chuộc / bảo lãnh** | bị nha môn giam (`XH.bat`, `p.giam`) | người thân / thầy / thế lực nộp bạc | ra sớm; `o.n` += | không ai chuộc → hận thế lực mình → *rời thế lực* (cần Q6) |
| C12 | **Lánh nạn / bỏ xứ** | `lanh_nan` (104 #6): kẻ thù mạnh hơn rõ cùng nút đang có mục tiêu C4 nhắm mình | tự đi; có thể nhờ thế lực che | đổi nút tạm (vài tháng) | kẻ thù phải dò tin (TL) để tìm → chuỗi truy đuổi |

**Chuỗi mẫu** (để đo và để người dùng duyệt "có giống võ hiệp không"):
`C5 đoàn săn hung thú → chia phần, A tham ăn chặn → B thù A (cùng môn) → kỳ xét chức B hãm hại A (C6) → A thua chức, mưu hại B → B trọng thương (C1, bạn C cứu, C mang ơn… ) → đệ tử của B báo thù (C4) → hai phe trong môn`.

**Vai của tỉ thí**: giữ nhưng hạ xác suất, có tác dụng thật (sửa H9), và trở thành *cửa* cho C6 (luận võ tranh chức) và C8 (thầy thử trò).

---

## 5. Chống sụp đổ / lạm phát

| Rủi ro | Van |
|---|---|
| Dân số sụp (chuỗi thù giết dây chuyền) | `vital` giữ người đứng đầu (đã có `xa_hoi.js:27`); trần chết do NPC mỗi nút / năm (tạm 2); C4 chỉ giết khi kẻ báo thù **mạnh hơn hoặc có đoàn**, còn lại phần lớn ra trọng thương; người chết được `VD.dien` + `VD.sinh` bù (đã có) |
| Chuỗi thù vô tận | mỗi mục tiêu C4 có hạn (tạm 24 tháng), hết hạn thù phai như cũ; "thù kế thừa" chỉ truyền 1 lớp (người thân trực tiếp) và giảm 50% mỗi lớp (tạm); người `nhan_tu / trung_dung` có xác suất buông |
| Bạc dồn (cho / chuộc / thưởng) | **trước tiên thêm chậu tiêu sinh hoạt NPC** theo đại cảnh giới (H14, cần Q5); cho / tặng là chuyển giao, không sinh bạc; thưởng lời nhờ trích từ người nhờ |
| Nấc lạm phát (C2, C3, C8 làm NPC nhanh hơn) | so phân bố nấc 24 tháng với mốc trước khi làm (N0); giới hạn hộ đạo: chỉ giảm *rủi ro*, không tăng tu vi; vật hỗ trợ tính theo luật người chơi (cùng trần) |
| Quan hệ bùng nổ khi NPC đi lại | bể hảo cảm / thù đã có (`QH.be`); thêm: tỉa bond `a = h = 0, f ≤ 2, không gặp > 6 tháng` (tạm); ghép cặp ở nút đông lấy mẫu ≤ 8 người / NPC / tháng (tạm) |
| Đoàn / lời nhờ treo mãi | mỗi NPC ≤ 1 lời nhờ mở; mỗi nút ≤ 6 (tạm); hạn 1–3 tháng; người nhận bị "ràng" tối đa tới hạn rồi tự tan |
| NPC bỏ chức trách (ai cũng đi giúp) | thân phận có `p.nha` + hệ số neo (104 §3.3, §3.6 đã chốt); người canh giữ chỉ nhận lời nhờ ở nút mình / kề nút |
| Một loại chuyện át hết (như tỉ thí hiện nay) | chỉ tiêu K1 (§7) chặn trên tỉ lệ mỗi loại; sửa ở dữ liệu xác suất, không thêm luật |

---

## 6. Hiệu năng (129 → ~560 NPC)

- Nhịp: mọi thứ mới chạy **một lần mỗi tháng** (khớp NKH / QH gộp tháng). Không thêm việc vào `npcXH` hằng ngày; ngược lại, nên **gỡ khối cũ** "bạn chăm sóc người bị thương / thầy chỉ điểm" ở `demo.js:205-216` khi C1/C8 thay thế (tránh hai nguồn).
- Khớp lời nhờ: với mỗi lời nhờ mở, ứng viên = `IDX[chu]` (bond đi ra, đã có ở `quan_he.js:63`) ∪ đồng môn cùng / kề nút → O(R × độ quen), R ≤ 6 × số nút.
- Ghép cặp QH: nút đông (thành 14 người + khách) lấy mẫu; với 560 NPC dự kiến ≤ 8 × 560 cặp / tháng.
- Sổ sự vòng ≤ 3000 dòng; bond tỉa định kỳ → kích thước save ổn.
- Ngân sách đo (tạm): bước tháng ≤ 50 ms với 129 NPC, ≤ 200 ms với 560 NPC (máy hiện tại), ghi vào bộ kiểm K8.

---

## 7. Bộ kiểm không-người-chơi

**Cách chạy**: harness node trong `tools/he/` (số mới = lớn nhất + 1, hiện tới `x27`) nạp demo như các `x2*` đo thôn, hoặc bot trình duyệt `?dd=1&bot=…` với người chơi **đứng yên** (không nhận lời nhờ, không đánh). 3 hạt × 24 tháng (nhanh) và 1 hạt × 60 tháng (bền). Cố định làng theo hạt (memory "đo phải cố định làng"). Xuất: bảng chỉ tiêu (JSON) + **biên niên** văn bản (một dòng mỗi việc đáng kể, nhóm theo chuỗi) để người dùng đọc và chấm "có sắc màu không" — chỉ tiêu số không thay được phán đoán này.

| Mã | Chỉ tiêu (24 tháng, 129 NPC; ngưỡng đều **tạm**) |
|---|---|
| K1 Đa dạng | mỗi loại C1–C8 xảy ra ≥ 5 lần; không loại nào (kể cả tỉ thí) > 30% tổng việc; entropy loại việc tăng so với mốc N0 |
| K2 Chuỗi | ≥ 10 chuỗi dài ≥ 3 bước, ≥ 2 chuỗi ≥ 5 bước (đi theo `S.su[].nguon`); ≥ 3 chuỗi đi qua ≥ 2 nút |
| K3 Giúp đỡ | giúp đỡ các loại (C1, C2, C3, C9, C11) ≥ 15% số việc giữa NPC (hiện 3 / ~2400) |
| K4 Di chuyển | ≥ 50% NPC rời nhà ít nhất 1 chuyến / 6 tháng; NPC thân phận ở nhà ≥ 70% thời gian; 0 NPC "trôi" (ngoài nhà > 6 tháng không mục tiêu) |
| K5 Quan hệ | quan hệ có nhãn khác nút ≥ 25%; quan hệ khác thế lực ≥ 20%; ≥ 3 cặp thù cùng thế lực; NPC không bạn ≤ 5% |
| K6 Chức vụ | ≥ 3 lần đổi người giữ chức qua tranh (≥ 2 ứng viên), không chỉ kế vị chuỗi |
| K7 Ổn định | dân số ±10%; chết do NPC / năm trong [2, 12]; bạc trung vị / lương ở [3, 30] tháng; phân bố nấc không lệch quá 1 nấc trung vị so với mốc N0 (trừ khi người dùng muốn NPC nhanh hơn) |
| K8 Kỹ thuật | 0 lỗi JS; cùng hạt → cùng sổ sự (tất định); mô phỏng bản sao chụp / khôi phục đúng; ms / tháng trong ngân sách §6 |
| K9 Người chơi | số tình huống có thể mời người chơi chen vào (lời nhờ người chơi thấy được) ≥ 20 / 24 tháng (hiện 3) |
| K10 Hậu quả | ≥ 30% vụ định gây chuyện bị bỏ / đổi cách sau cân nhắc; mọi vụ thù có ≥ 1 lối kết thoát (không chỉ mới thêm thù); vụ thù kéo > 6 tháng ≤ 20% |
| K11 Nhờ giúp | ≥ 40% việc "cần nhờ" kết thúc bằng nhờ (không tự làm một mình); cả 3 đường (trực tiếp, trả phí, bảng) ≥ 5 lần / 24 tháng; không ai bị nhờ > 3 việc / tháng |

---

## 8. Lộ trình bước nhỏ (mỗi bước kiểm được, xong thì ghi TODO + commit)

**Thứ tự làm (sắp lại 2026-12-15; giữ nguyên mã bước để các mục khác còn trỏ đúng):**
`N0 ✅` → `N1` (sổ sự + sửa tithi) → `N2` (di chuyển có đích; mốc K4 hiện = 0 người đổi nút nên mọi chuyện nhờ / báo thù / lánh đều chờ bước này) → `N3` (quan hệ thế lực) → `N4b` (hậu quả + thang thù) → `N5` + `N5b` (khung nhờ + quyết định nhờ, làm liền một đợt) → `N6` (chữa thương) → `N7` (báo thù, lánh nạn, chuộc) → `N4` (chậu tiêu, trước N9 vì N9 cần vật / bạc có thật) → `N9` → `N8` → `N10` → `N11` → `N12` → `N13` (đo bền) → `N15` (tầng NPC nông + chạy ngầm, §13: làm SAU khi hành vi ổn vì nó đổi chi phí; bản thử đã có `demo/he/tang_npc.js`) → `N14` (móc người chơi).
Nguyên tắc: mỗi bước xong là chạy lại `DO.chay(24)` ở **mốc 200 NPC** (`?dd=1`, mặc định `nx=1.58`) so với mốc N0 dưới đây; chỉ số nào tụt ngoài nhiễu nền thì dừng sửa.

**Mốc N0 (200 NPC, 24 tháng, 2026-12-15, `demo/he/do_npc.js`, cùng hạt lặp lại 100 % giống nhau; nhiễu nền = đổi `RNG.hatLech` 7 và 13):**
| Chỉ số | Mốc | Nhiễu nền |
|---|---|---|
| NPC sinh / sống / nút | 206 / 156 / 19 | — |
| K1 sự kiện (bắt, chế giễu, chết, giúp, hãm, hoà, mưu, thách, tỉ thí, trộm) | 27 / 58 / 5 / **14** / 170 / 84 / 8 / 48 / **4640** / 69 | giúp 11–13, hãm 93–163, hoà 84–100 |
| K1 kết nghĩa | 0 | 0–3 |
| K3 giúp đỡ trên tổng việc xã hội | 14 / ~5 000 ≈ **0,3 %** (tỉ thí chiếm 93 %) | — |
| K4 người đổi nút | **0 (0 %)** | — |
| K5 quan hệ: bạn / thù / thầy trò | 313 / 38 / 5; bạn TB 4,1 / người (4 người không bạn); thù TB 0,5 (108/156 không thù) | bạn 312–318, thù 34–35 |
| K5 bạn khác nút | **0,6 %** | — |
| K5 bạn khác thế lực | 56 %; thù trong cùng thế lực 2/38 | — |
| K6 lượt đổi chức | 25 (đều do chết già / thế chỗ, chưa có tranh) | 25 |
| K7 chết / dân / bạc trung vị | 5 / 156→156 / 0→3 300 | chết 5, bạc 3 222–3 328 |
| Nấc cuối | nấc 3–11, phân bố 9/29/12/17/28/18/19/11/13 | — |
| Thời gian | TB 111 ms / tháng, p90 131, lớn nhất 162 ms | — |
Điểm đáng ghi: tỉ thí 4 640 mà giúp chỉ 14 — "xã hội" của NPC gần như là đánh nhau tập; không ai rời nút; bạn gần như chỉ trong cùng nút (cỡ nút đông → nhiều bạn). Những số này là gốc cho K1–K7, K10, K11.

**N1 xong 2026-12-15** (`demo/he/su.js` mới, nạp trước `xa_hoi.js`; `XH.dem(loai, A, B, node)` ghi `S.su`): sổ sự lưu `{id, ngay, loai, a, b, node, nguon}`, tithi chỉ đếm không vào sổ; `nguon` = chuyện trước mà người bị hại ra tay lại (hoặc hoà / bắt cùng cặp). **Sửa lỗi tithi**: `p.tv` bị xoá ở `NHQ.dam` nên "cả hai đều tiến bộ" không có tác dụng → nay cộng tu vi 0,25 buổi (`CF.tiThi.buoi`, tạm) qua `DP.tuBuoi × DP.hsNgo`. Mốc K2 trên code hiện tại (200 NPC, 24 tháng): **506 chuyện, 108 chuỗi ≥ 3 bước, 81 chuỗi ≥ 5, dài nhất 15** — nhưng gần như toàn là cặp thù qua lại hãm / chế giễu (vòng thù không lối thoát), không phải chuỗi giúp đỡ; K2 "≥ 10 chuỗi ≥ 3" đạt về số lượng mà sai về chất → chuỗi cần phân loại (có ≥ 1 chuyện loại giúp / hoà / nhờ). Kết quả chạy sau sửa: bạc 3 279, chết 5, nấc / sự kiện nằm trong nhiễu nền (tiThi 4 616).

**N2 xong 2026-12-15** (`demo/he/di_chuyen.js` mới, nạp sau `nhu_cau.js`; móc 3 dòng trong `NKH.lap`; tắt bằng `?dich=0`). Cách làm: mỗi NPC có nhà `p.nha`; mỗi tháng (một lần) xác suất `CF.xs` 0,14 (×0,4 nếu có thân phận) đi một chuyến `p.di = {den, ly, pha}`: **hoc** (còn yếu / thiếu công pháp, nút nhà chưa có võ quán / sơn môn), **cho** (túng, nút nhà không có chợ), **thu** (có thù ≥ 60 ở nút khác trong 2 bước → đi tới gặp, thay cú dịch chuyển tức thời cũ `XH.CF.tim.xs = 0`), **du** (tò mò, nút kề không phải vùng thú), rồi ở đích 1–2 tháng với hành động theo lý do được nhấc (`CF.boi`), rồi về nhà; lạc xa nhà thì tự về. Mỗi bước đi là một đoạn `di_lai` thật trong kế hoạch tháng (tốn giờ tinh lực). Nơi học / chợ tra theo id địa điểm của nút (`DM.coNoi` chỉ có cho y quán).
Kết quả 24 tháng, 200 NPC (3 hạt) so mốc N0:
| Chỉ số | N0 | N2 | Nhiễu nền |
|---|---|---|---|
| K4 người đổi nút | 0 % | **76–80 %** (~400 lượt, 229 chuyến; hoc 28, du 198, thu 3, cho 0–2) | — |
| K5 bạn khác nút | 0,6 % | **13–18 %** | — |
| bạn TB / người; người không bạn | 4,1; 5 | 3,5; 6–8 | ±0,05 |
| thù | 36 | 29–35 | 34–36 |
| K1 giúp / chế giễu / tỉ thí | 11 / 57 / 4 616 | **4–8** / 24–68 / ~3 450–3 750 | giúp 11–13 |
| K2 chuỗi ≥ 3 / ≥ 5 / dài nhất | 108 / 81 / 15 | 135–184 / 41–123 / 9–12 | — |
| bạc TV, chết, đổi chức | 3 279, 5, 25 | 2 670–2 960, 5–6, 22–29 | 3 222–3 328, 5, 25 |
| Chi phí | 76 ms / tháng (đo lẻ) | 2 087 ms / 24 tháng so 2 008 (+4 %) khi đo cùng lượt; `NKH.dich` 24 ms tổng | — |
Nhận xét: (1) di chuyển có tác dụng đúng hướng (quan hệ liên nút xuất hiện, bạn bè hết nằm trọn một nút); (2) **tác dụng phụ: sự kiện xã hội giữa các cặp giảm** (giúp −45…−65 %, tỉ thí −20 %) vì người vãng lai ở nút lạ chỉ là người xa lạ, hảo cảm thấp — đây chính là chỗ N5 (nhờ giúp) và N6 phải lấp, không chỉnh số cho nó ở N2; (3) chuyến `thu` chỉ 3 vì thù hiện sinh ra trong cùng nút (đợi N3 / N7 mới có thù xuyên nút); (4) `cho` gần 0 vì chỉ ~9/156 NPC túng — chợ đa số nút đã có; (5) bạc trung vị tụt ~8 % (chi phí di chuyển + bớt làm việc), theo dõi ở N4.
Thử bản số liệu: 19 nút / ~10 NPC mỗi nút đủ để thấy tác dụng, nên không cần tăng nút hay NPC.

**N2b định cư (2026-12-15, theo hỏi của người dùng; chốt: chỉ chuyển khi CÓ LỢI, không theo xác suất):** hết kỳ ở đích, NPC so `lợi(đích)` với `lợi(nhà) + quán tính 0,6`; đổi nhà khi hơn ≥ `CF.loi.nguong` 0,5 và đích chưa vượt `CF.tran` = 1,6 × dân gốc. `lợi(nút)` = chỗ học × max(yếu, thiếu công pháp) 1,5 + công pháp các × thiếu công pháp 2 + chợ × túng 1,5 + chỗ tu luyện 0,5 + bạn thân (hảo cảm ≥ 55, tối đa 4) × 0,4 − thù (h ≥ 60) × 0,8. Ghi `p.nhaCu`, sổ sự `dinh_cu` kèm `{tu, lo, lc}` để đọc được lý do. 24 tháng, 2 hạt: **14–17 NPC (~10 %) đổi nhà**, chủ yếu từ làng / nơi hoang lên trấn có võ quán + công pháp các + chợ; K4 76–80 %, bạn khác nút 7–16 %, chi phí không đổi đáng kể. Nhớ rằng chuyến đi thăm dò vẫn có phần ngẫu nhiên (`CF.xs`), nhưng QUYẾT ĐỊNH ở lại là theo lợi. Chưa làm: nhà thứ hai / nơi làm (`p.nha2`), dời theo nghề / thế lực (vào tông thì nhà = sơn môn), dời do thù (N7 lánh nạn), dời có gia đình.

**N3 xong 2026-12-15** (`demo/he/the_luc_qh.js` mới = `TLQ`; `tools/he/x01_xuat_data_he.js` xuất thêm `DATA_HE.quan_he_tl` = điểm gốc 4 332 cặp thế lực −3…+2 từ luật mặc định t137 + 95 ngoại lệ đã chốt + bảng nước; `su.js` thêm `SU.hook`; tắt bằng `?tlqh=0`). Điểm(a,b) = gốc + lệch động `S.tlqh['a|b']` (−2…+1,5) đổi bởi: (1) việc NPC hai thế lực làm với nhau (trộm −0,08, hãm −0,04, thách đấu −0,1, mưu hại −0,25, giết −0,5; giúp +0,1, hoà +0,12, kết nghĩa +0,3; người đứng đầu ×2); (2) mối hảo cảm / thù giữa hai **người đứng đầu** kéo điểm mỗi tháng (±0,15); (3) **tranh chấp tài nguyên**: hai thế lực cùng lĩnh vực cùng có người ở một nút → −0,05 / tháng (tạm); (4) hồi ×0,9 / tháng. Dùng ở `QH.theLuc` (khác thế lực: điểm × 0,25 thay cho 0 → tốc độ sinh hảo cảm / thù khi gặp). Ghi chú: `DP-DR-*` (thế lực địa phương dd) không có trong bảng nên gốc = 0, chỉ có lệch động.
24 tháng, 200 NPC, tắt / bật (cùng hạt) và 1 hạt khác: thù xuyên thế lực **28 → 41–41**, bạn xuyên thế lực 151 → 198–211, thù tổng 31 → 42–44, vụ mưu hại 9 → 13–15, hãm 264 → 218–338 (nhiễu lớn), chết 6, chuỗi ≥ 3 119 → 132–151, chi phí không đổi (113–120 ms). Có hướng: trong thù xuyên thế lực, **16/41 nằm ở cặp gốc âm** (cặp âm chiếm ~29 % bảng), 6 ở cặp dương; bạn xuyên thế lực **145/211 ở cặp gốc dương**, 2 ở cặp âm. 46–56 cặp thế lực có lệch động sau 24 tháng, thấp nhất ≈ −1,6 (triều đình – C1-02).
Còn lại cho các bước sau: thù TRONG thế lực (chỉ 0–2, cần N11 tranh chức); thế lực trả đũa theo điểm (N12); thang xử lý cấp thế lực (§14.2); người chơi thấy quan hệ thế lực qua tin lan (N14).

**N4b xong 2026-12-15** (`demo/he/hau_qua.js` mới = `HQ`; `xa_hoi.js` thêm `QX` bọc 5 vụ thù địch; `di_chuyen.js` thêm chuyến `lanh`; tắt bằng `?hq=0`). Theo §14.1–14.2:
- **Cân nhắc hậu quả** `HQ.can(loai, A, B, node)` → `cho` / `doi` (hạ xuống chế giễu) / `bo`. Lợi = muốn (tag tính cách) + hả giận + túng; giá = phản đòn (nấc đích hơn + đồng minh đích trong nút) + pháp luật (nút có quan thì nặng, 0,4× nếu không) + số thù đã mang + thế lực thân / nội bộ + sợ vụ chết gần đây; hệ số giá theo tính cách (phóng túng / nóng nảy ×0,7–0,75, cẩn thận / nhẫn nại / sợ hại ×1,25–1,3). Lý do ghi vào sổ sự (`can_bo`, `can_doi` kèm `{loai, ly, net}`).
- **Thang xử lý** `HQ.thang()` mỗi tháng cho mỗi cặp có thù (h ≥ 40): mỗi bên chọn nấc có điểm cao nhất trong `so` (nín), `hoa` (giảng hòa, nhờ trung gian: bạn chung hảo cảm ≥ 35 với cả hai, thù < 30), `thoa` (cần cả hai cùng chọn; chặn việc thù địch 3–6 tháng), `boi` (bồi thường bạc theo thiệt hại), `nha` (kiện: gọi `XH.bat`), `tra` (trả thù: mở việc thù địch, `cap` +1), `lanh` (bên yếu đánh dấu `p.lanh` → chuyến đi `lanh` của DCH, rồi định cư theo lợi nếu nhà cũ có thù). Trần leo `cap` 0–5: ≥ 3 giảng hòa cần trung gian, ≥ 4 trả thù nản. Trạng thái cặp ở `S.hq.p[a|b]` chặn / mở `HQ.can`.
Kết quả 24 tháng, 200 NPC, 3 hạt, so tắt `HQ` cùng hạt:
| Chỉ số | Tắt | Bật (3 hạt) |
|---|---|---|
| **K10** vụ định gây chuyện bị bỏ / đổi | 0 % | **23–51 %** (TB ~37 %, mục tiêu ≥ 30 %) |
| hãm hại | 338 | 122–189 |
| mưu hại / chết | 15 / 6 | 10–14 / 3–6 |
| chế giễu (đổi từ vụ nặng) | 36 | 82–134 |
| hoà giải (sự kiện XH) | 52 | 63–121 |
| thù (nhãn) / thù TB | 42 / 0,54 | 36–42 / ~0,45 |
| bạc TV, chi phí | 2 835, 112 ms | 2 690–3 000, 116–130 ms |
| nấc chọn mỗi tháng (tỉ lệ) | — | tra ~47 %, thoa ~18 %, so ~12 %, hoa ~5 %, boi ~4 %, nha ~1 %, lanh ~1,5 % |
Giảng hòa thành công khoảng 30–50 % số lần thử; kiện nha môn thắng 20–35 %. Còn lại: (1) số "tra" còn đông nhất (đa số vì tag hay ghét / nóng nảy phổ biến) — cân bằng sau khi N5b có nhờ giúp; (2) chuỗi sổ sự bị thổi (≥ 3 bước ~500) vì `hq_*` làm nguồn — K2 phải đếm riêng chuỗi có chuyện giúp / hoà; (3) chưa đo "vụ thù kéo > 6 tháng ≤ 20 %" (cần theo từng cặp từ lúc sinh thù); (4) `nha` chỉ ~1 % vì chỉ nút có quan; (5) thang cấp thế lực dùng lại ở N12.

**N4b+ hướng bạo lực của thang thù (2026-12-15, theo nhận xét của người dùng: "mới chỉ đi theo hướng tốt")** — nấc `tra` nay không chỉ mở việc thù địch mà tạo hành vi cụ thể (`HQ.bao`, mỗi cặp tối đa một vụ / 60 ngày, cap ≥ ngưỡng, điểm theo tính cách − luật): **đánh tiếp** (`XH.thach`), **đấu sinh tử** (cap ≥ 2, hai bên sức gần nhau, thù ≥ 55; bên kia **nhận** nếu hiếu thắng / dũng cảm / mạnh hơn, không thì mất danh −15 và bỏ đi lánh; thua thì chết trừ người trọng yếu), **ám sát** (cap ≥ 1, thù ≥ 55: đặt âm mưu `XH.muu`, nổ sau 30 ngày, có thể bị lộ / phản đòn như cũ), **đánh úp giết** (cap ≥ 2, mình mạnh hơn rõ, ác / tàn bạo; 35–75 % thành, nha môn xét `XH.bat(giet)`), hoặc **ngấm ngầm** (không làm gì thêm). Hậu quả đi theo cơ chế sẵn: `chet()` đẩy thù của người thân / bạn nạn nhân sang kẻ giết, `TLQ` trừ điểm thế lực (giết −0,5; đầu lĩnh ×2), `HQ.can` của những vụ sau thấy `so_tan`. Kết quả 24 tháng, 200 NPC, 3 hạt: chết **9–12** (trước 3–6; mục tiêu K7 2–12 / năm đạt), mưu hại 20–37, thách đấu 75–91, ám sát thành công 5–9, đấu sinh tử nhận 2–4 (**từ chối 23–36**, người bị thách nhiều lần chọn lánh), đánh úp 0–1; thù tổng 27–34 (giết kết thúc thù), dân 156 → 156 (sinh bù), bạc TV −10…−15 %, chi phí không đổi. Chưa làm: thuê sát thủ (đường trả phí ở N5b), diệt môn / thế lực trả đũa (N12), kẻ sống sót báo thù về sau (N7 `p.mt`).

**N5 + N5b khung nhờ giúp, thuê sát thủ thật, giao tranh nhiều hiệp (2026-12-15, theo yêu cầu: "ám sát phải thuê được NPC sát thủ… treo thưởng… thù lao không chỉ bạc… bỏ chạy, truy đuổi, dùng vật phẩm")** — `demo/he/nho.js` (NHO, tắt bằng `?nho=0`), nối vào `HQ.bao` (nấc ám sát, đánh, sinh tử) và `DCH`.
- **Chủ cân nhắc** (`NHO.dat`): tự làm (chỉ khi cùng nút) / nhờ trực tiếp (bạn thân, trả bằng nợ ơn + ít bạc) / trả phí (NPC có nghề: sát thủ 0,8, ma đạo 0,4, giang hồ/sơn tặc/hải tặc 0,25, võ nhân 0,08) / treo bảng (nút có `bang_hac_nhiem|hac_thi`, đánh thì thêm `nhiem_vu_duong`). Điểm = xác suất xong × xác suất họ nhận − giá/bạc chủ − khoảng cách − rủi ro lộ.
- **Thù lao** gồm bạc, vật phẩm (`p.vat` = thuốc / bùa thoát thân / độc, sinh lười theo nghề + bạc), nợ ơn; cọc 30 %, phần còn lại trả khi xong; chủ không đủ thì người nhận ghi thù (`no_thu_lao`).
- **Người nhận là NPC thật**: tự cân nhắc (lợi/lương, xác suất thắng, luật, tính cách tham/trọng nghĩa, bạn của đích thì từ chối), đi tới nút của đích qua `DCH` (`hop_dong`; người rảnh đi tới nút có bảng: `bang`), rồi giao tranh. Hết hạn 120 ngày hoàn nửa cọc.
- **Giao tranh `NHO.gt`** tối đa 5 hiệp: bên máu <45 % chọn đánh tiếp / bỏ chạy (xác suất thoát theo chênh nấc) / uống thuốc / tung độc / bùa thoát / xin tha. Người thắng chọn tha / giết / bắt giao nha môn / lột bạc; kẻ chạy thì thắng chọn truy đuổi hay không. Kẻ sống sót bị bắt có thể khai chủ thuê (→ thù 70 với chủ). Đấu sinh tử của `HQ.bao` cũng đi qua `NHO.gt`.
- **Đo 24 tháng × 3 hạt (0/7/13), ~200 NPC:** hợp đồng 16–19/lần (trả phí 8–16, nhờ trực tiếp 3–7, treo bảng 0–1), xong 4–11, hoàn tất trả đủ 4–11; thù lao bạc 15–19, vật 1–11, ơn 3–7; bỏ chạy 0–2, truy đuổi 0–2, thoát nạn 0–1; dùng thuốc 3–8, độc 0–1, bùa 0–1; khai chủ 1–2; chết 12–19 (ám sát 8–12, sinh tử 4–7) so với 9–12 trước đó; 118–129 ms/tháng. Dân số 156 và bạc trung vị ổn.
- **Còn lệch / để sau:** ám sát đã thành nguyên nhân chết lớn nhất (cần hạ qua giá + luật ở N12); "tha" gần như không bao giờ được chọn (điểm tha thấp hơn giết, cần chỉnh với tính cách nhân từ); treo bảng ít vì ít nút có bảng; xin tha chưa xuất hiện; chưa có đo K11 đầy đủ (≥40 % việc kết thúc bằng nhờ) vì mới nhờ cho ám sát/đánh, chưa cho chữa thương, tìm đồ.


**N5c chỉnh ám sát: canh người có mặt, ẩn thân, giấu danh (2026-12-15, theo nhận xét của người dùng)** — trước đó sát thủ đến nơi là đánh luôn, mọi người đều biết và sinh thù. Nay `NHO.phucKich` (cả sát thủ thuê lẫn chủ tự làm):
- Sát thủ đếm người có mặt ở nút của đích và chọn **ra tay thường** (lộ mặt: mỗi người có mặt nhận ra 22 % × tinh mắt; có quan thì bị nha môn bắt dễ hơn) / **ẩn thân** (không ai nhận ra, nhưng người có mặt rất dễ để ý — 40 % × mức "hộ thân": quan, bạn đích, người chính trực — và ngăn, **giữ chân** làm hỏng lượt, có quan còn bị bắt) / **chờ vắng** (tối đa 3 tháng). Tính cách dũng cảm/tàn bạo chịu lộ hơn.
- Ra tay kín mà đích chết: **không sinh thù với kẻ ra tay**, không lấy của; chỉ bạn của nạn nhân **ngờ** kẻ thù cũ nhất của nạn nhân (h +20, tối đa 3 người, `nghi_ngo`); nha môn điều tra 15 % nếu nút có quan. Đích sống sót mà không biết ai: cũng ngờ kẻ thù cũ. Lộ mặt: người có mặt ghi thù, 30 % / có quan bị bắt, bị bắt có thể khai chủ.
- `XH.chet(B, A, ly, an)`: `an` bỏ cướp bạc + thù lan + không ghi sự kiện cho thế lực (TLQ).
- Xin tha: nay có điểm khi máu <30 % / chênh lực lớn, sát thủ ít xin.
- **Đo 3 hạt:** ra tay trọn vẹn chỉ 1–4/24 tháng (chờ vắng 12–31 lượt, ẩn thân 2–5, giữ chân 1), ám sát gây chết 3–5 (trước 8–12), tổng chết 9–10, xin tha 1–3, ngờ nhầm 0–1, 136–149 ms/tháng. Trung bình có ~9–11 người ở nút của đích nên "vắng" hiếm — đúng ý "phải canh".
- Còn lệch: chưa có chỗ con (khu vực nhỏ trong nút) nên "vắng" chỉ đếm theo nút; chưa có đồ hoá trang là vật phẩm thật (đang tính ẩn thân miễn phí); điều tra nha môn mới là xác suất cố định.

**N5d ám sát theo khu nhỏ + lịch sinh hoạt + hồ sơ án (2026-12-15, thay phần xác suất của N5c theo nhận xét: "vắng nên làm khu nhỏ bên trong… manh mối, nha môn phân bổ trong tháng, hô hoán… thay vì tính ngẫu nhiên")**
- **Khu nhỏ:** mỗi nút chia theo các địa điểm của nó (`DATA.dia_diem[nút].dia_diem`); mỗi NPC có **lịch tuần 7 ngày × 3 ca (sáng / chiều / đêm)** sinh một lần theo nghề (thương nhân ở chợ, võ nhân ở võ quán, hắc đạo ở bang / chợ đen…), đêm về nhà (hắc đạo 45 % đêm đi chỗ khác), quan **tuần tra luân phiên** các khu, đêm về nha môn. Lịch cố định, không tung xúc xắc theo lần.
- **Phục kích xác định:** sát thủ **theo dõi 1 tháng** để nắm lịch của đích, rồi quét 21 ca × 2 cách (hóa trang / không): với mỗi người cùng khu, người đó **thấy** nếu `tinh mắt(w) (+0,25 nếu hóa trang: rất dễ bị chú ý; −0,2 ban đêm) > ẩn mình(q)` (ẩn mình theo nghề + nấc). Người thấy mà là **hộ thân** (quan, bạn đích, người chính trực) → **hô hoán**; nếu sức những người hộ thân ×0,6 ≥ sức sát thủ → bị **giữ chân** (hỏng lượt, có quan thì bị bắt). Chọn ca/cách điểm thấp nhất (ít người thấy, không hô hoán); chưa có ca tốt thì chờ.
- **Hồ sơ án `S.nho.an`:** mỗi vụ ra tay (đích chết hoặc có người thấy) mở án: **danh sách người có mặt trong nút lúc đó** (trừ quan), cộng **manh mối** — nhân chứng: dáng (nấc ±1), nghề (nhóm); **pháp y** (chỉ khi nút có thầy thuốc): vết thương → môn phái; độc → độc sư. Lộ mặt trước người khác thì thu hẹp luôn còn 1 người.
- **Nha môn phân bổ theo tháng:** mỗi quan còn rảnh nhận 2–3 án/tháng theo ưu tiên (nạn nhân quan trọng, án mạng, án mới); hiệu suất mỗi lần ∝ tính cách (tinh mắt, cẩn cù, chính trực); đủ 1 điểm thì **mở một manh mối** → lọc danh sách; hết manh mối thì tra **người hưởng lợi** (kẻ thù cũ của nạn nhân → bạn nạn nhân ngờ, thù +20). Danh sách chỉ còn thủ phạm → **truy nã**; nơi nào có quan đủ sức (sức tổng ×0,6 ≥ sức thủ phạm) thì bắt, bắt rồi khai chủ nếu lòng trung thành thấp (ngưỡng, không tung xúc xắc). Nút không có quan thì án để nguội (`an_khong_quan`). Án quá 240 ngày hoặc quá 4 tháng bỏ lỡ → nguội.
- **Đo 3 hạt 24 tháng:** theo dõi 6–9, ra tay kín 2–5 (luôn tìm được ca vắng, không hô hoán, chưa lần nào lộ mặt), mở án 2–5, xác định thủ phạm 1–3, bắt theo truy nã 1–2, khai chủ 1–4, xin tha 1–3, án nguội do không quan 1–10, chết 9–15, 114–129 ms/tháng.
- **Nhận xét:** khu nhỏ khiến "vắng" gần như luôn có (ít người trên mỗi khu) nên sát thủ ít khi phải chờ hay bị giữ chân; manh mối nhân chứng gần như không phát sinh, án thường giải được nhờ loại trừ danh sách người có mặt. Muốn khó hơn: tăng số người theo nghề tụ ở khu chung (chợ, quán), thêm nhân chứng gián tiếp (hàng xóm, đồ vật), và để khu có người canh. Chưa làm.

**N6 chữa thương / cứu người (2026-12-15)** — `demo/he/chua_thuong.js` (CTH, `?cth=0` tắt), Q1 đã chốt "có trọng thương nhiều tháng".
- **Trọng thương** `p.nang` 1–3 (bt ≥ 6): **không tự khỏi** (bt bị giữ), đếm `nangT`; không ai chữa 9 tháng thì chết vì thương (trừ người đứng đầu), tháng thứ 6 nặng thêm một bậc. Nguồn: người thua giao tranh (`NHO.gt`) còn <20 % máu, người thua tỉ thí bị chênh sức ≥1,4×, bí cảnh nặng. `danh_muc.js`: hành động chữa tự động cũ chỉ còn cho thương nhẹ (bt < 6).
- **Tìm người chữa:** thầy thuốc (`y_gia`) hoặc người nhân từ (nhan_tu ≥0,55) cùng nút hoặc cách ≤2 nút (đi tới qua `DCH` lý do `chua`); đường nhờ: bạn (miễn phí, ghi ơn +15) / trả phí (giá chữa × bậc) / y quán không có thầy NPC (chữa tới sức nấc 3); người thù (h ≥ 40) không chữa; mỗi thầy tối đa 3 người/tháng.
- **Kết quả xác định theo sức thầy** (nấc + nghề + tinh mắt/nhan_tu) so với bậc: đủ → khỏi; thiếu ≤2 → giảm 1 bậc; thiếu hơn → chữa sai, nặng thêm.
- **Đo 24 tháng × 3 hạt:** trọng thương mới 6–19, chữa khỏi 4–10 (trả phí 4–10, bạn 0–1), đi tìm thầy 6–11, chết vì thương 0, cuối kỳ còn nặng 0–2, 115–125 ms/tháng, dân số / bạc không đổi. Chưa thấy ca chữa giảm / chữa sai vì thầy đủ nấc — cần thêm thương nặng từ chuỗi thù mới thấy.
- **Còn lệch:** nhờ bạn ít (ít bạn là thầy); C1 mới đi đường trả phí / bạn, chưa qua `NHO.dat` treo bảng; người chơi chưa dùng bậc mới.

**Nghề phụ y / đan / rèn (bàn 2026-12-15):** xem `the_gioi/127-nghe-phu-y-dan-ren.md` — để sau N7–N13, làm cùng N4 / N9.

**N7 báo thù / chuộc / lánh nạn (2026-12-15)** — `demo/he/bao_thu.js` (BTH, `?bth=0` tắt), nối `di_chuyen.js` (lý do `bao_thu`).
- **Mục tiêu báo thù:** quét sổ sự, ai bị giết (có kẻ ra tay, không phải giết kín) → tối đa 3 người thân thiết nhất (bạn a ≥55, cộng trọng nghĩa / thương gia đình) mang `p.bm`, thù với kẻ giết +25, hạn 24 tháng.
- **Quyết định xác định theo cân sức** (nấc/sức so kẻ giết): đủ sức (≥1,0) → đi tìm (DCH) rồi đấu sinh tử `NHO.gt` (mỗi người một lần / 90 ngày); kẻ giết yếu hơn ≥1,3× thì bị săn nên **lánh** (`K.lanh`); thiếu sức → có bạc (≥3 lương kẻ giết) thì **thuê** (`NHO.dat` ám sát), không thì **tu luyện chờ** (tu_luyen ×1,8) tới hạn rồi nguôi (thù −20). Không săn người đứng đầu.
- **Chuộc:** người bị giam còn >30 ngày được bạn thân giàu nhất (a ≥50, không thù, đủ 3 lương) bỏ bạc chuộc, ghi ơn +15.
- **Đo 24 tháng × 3 hạt:** mục tiêu báo thù 5–16, ra tay 2–9, báo xong 2–4, người báo thù chết 0–1, thuê 2–10, tu luyện chờ 1–17, chuộc 2–4, nguôi 0–1; chết tổng 14–20 (trước N7: 9–15), dân số 156, 112–123 ms/tháng, không lỗi. Chuỗi sự kiện ≥3 nối: 557–784.
- **Chưa làm:** gia phả (cha mẹ / con) — NPC mới vào 18 tuổi nên chưa có thù cha; đoàn báo thù (rủ bạn đi cùng); báo thù cho thầy trò theo thế lực; chuộc người bị bắt cóc.

**N7b bắt cóc tống tiền — bản thử (2026-12-15, theo yêu cầu "thử cho bắt cóc tống tiền xem sao")** — `demo/he/bat_coc.js` (BCO, `?bco=0` tắt).
- **Kẻ bắt:** nghề hắc đạo (sát thủ, ma đạo, sơn tặc, hải tặc, giang hồ), tham / tàn / thâm hiểm, ít trọng nghĩa, túng bạc hoặc rất tham. Chọn con tin cùng nút, không phải quan / người đứng đầu / cùng thế lực / bạn; tiền chuộc khả thi = 60 % bạc của người thân (bạn a ≥50, không thù) tối đa 25 lương kẻ bắt, tối thiểu 4 lương; sức nhóm (kẻ bắt + tối đa 2 đồng bọn cùng thế lực) ≥ sức con tin.
- **Ra tay:** theo dõi 25 ngày, quét 21 ca như ám sát (`NHO.danhGia`); có người hộ thân hô hoán đủ sức thì giữ chân (3 lần thì bỏ). Con tin bị giữ (`p.giam`, `p.bc`) 60 ngày; mở án (`NHO.moAn`) → nha môn điều tra / truy nã; kẻ bắt bị giam thì con tin được thả. Người thấy ghi thù.
- **Phản ứng của người thân:** góp tiền chuộc tới đủ (ơn +15 với từng người góp), hoặc người thân mạnh hơn nhóm bắt ≥1,1× đang cùng nút thì đi giải cứu (`NHO.gt`); không ai lo thì hết hạn: kẻ bắt thả (nhân hậu) hoặc giết (tàn bạo, không phải người đứng đầu). Chuộc xong: con tin thù kẻ bắt +40.
- **Đo 24 tháng × 3 hạt (sau khi giãn nghỉ 180 ngày giữa hai vụ):** bắt cóc 17–22, chuộc xong 9–13, giải cứu 1–2, giết con tin 0–2, án mở 17–22, chết tổng 12–22, dân số 156, bạc trung vị không đổi (2176–2482), 113–123 ms/tháng.
- **Nhận xét / chỉnh sau:** cứ ~1 vụ/tháng với 200 NPC là hơi nhiều và đa số được chuộc; chưa có chỗ giam riêng (con tin vẫn ở nút cũ, giam bằng `giam`); chưa có thương lượng giá (kẻ bắt đòi cố định), chưa có thuê giải cứu qua bảng, thế lực chưa chuộc cho thành viên; chuộc xong chưa kích HQ / báo thù cho kẻ bắt trừ qua thù +40.

**Quy ước đơn vị thời gian (sửa 2026-12-15 theo nhận xét "đơn vị hiện tại là tháng"):** mọi hạn / nghỉ / theo dõi / thời gian giam của các module mới (`su`, `hau_qua`, `nho`, `chua_thuong`, `bao_thu`, `bat_coc`) tính bằng **THÁNG**, không dùng số ngày lẻ. Đổi sang đồng hồ `S.ngay` chỉ ở `SU.MO(tháng)`; so sánh mốc bằng `TH.idx()`. Đã đổi: theo dõi 25 ngày → 1 tháng; hợp đồng 120 ngày → 4 tháng; bắt cóc giam 60 ngày → 2 tháng, nghỉ 180 → 6 tháng; báo thù nghỉ 90 → 3 tháng; án nguội 240 ngày → 8 tháng; cửa sổ nguồn sổ sự 90 → 3 tháng, hậu quả "tan" 120 → 4 tháng, vụ gần 90 → 3 tháng, nghỉ giữa hai vụ bạo lực 60 → 2 tháng; chuộc giam >30 ngày → >1 tháng. Chạy lại 3 hạt: không lỗi, dân số 156, số vụ cùng bậc (bắt cóc 17–22, chuộc 9–13, chết 12–22).

| Bước | Mục tiêu | File đụng tới | Xong khi |
|---|---|---|---|
| **N0** ✅ | Bộ đo + biên niên, chạy trên code **hiện tại** để có mốc (xong 2026-12-15: `demo/he/do_npc.js`, nạp tay, không nằm trong index.html; mốc ở trên. Biên niên đọc được cần `S.su` nên sang N1) | `demo/he/do_npc.js`, `demo/dd/dai_duc.js` (nx mặc định 1,58 → ~200 NPC) | in K1–K9 mốc; biên niên 24 tháng đọc được |
| **N1** ✅ | Sổ sự `S.su` + `nguon`; XH / TDO / BC / VD ghi sổ; sửa lỗi tỉ thí (H9) | `demo/he/su.js` (mới, nhỏ), `xa_hoi.js`, `tranh_doat.js`, `bi_canh.js`, `vong_doi.js`, `index.html` (thứ tự nạp) | K2 đo được (dù còn thấp); tỉ thí có tác dụng thật; K8 xanh |
| **N2** ✅ | Di chuyển có đích + `p.nha` + về nhà; gộp "kẻ thù tìm tới" (H2) vào đoạn di chuyển; thêm tag nhu cầu cho `di_lai` có đích (chợ thành, y quán, thầy, tông) | `nhu_cau.js`, `chon.js`, `xa_hoi.js`, `hanh_dong.json` + `x01` | K4 đạt; K5 quan hệ khác nút tăng rõ; không NPC trôi |
| **N3** ✅ | Quan hệ thế lực từ `quan_he.json` (đã chốt) vào `QH.theLuc` và XH; `S.tlqh` động | `tools/he/x01_xuat_data_he.js` (xuất thêm), `quan_he.js`, `xa_hoi.js` | K5 khác thế lực ≥ 20%; thù sinh có hướng (đối địch nhiều hơn đồng minh) |
| **N4** | Chậu tiêu sinh hoạt NPC (H14) — **sau Q5** | `npc_hq.js` / `nhu_cau.js` | K7 bạc ổn 60 tháng trước khi thêm chuyển giao |
| **N4b** ✅ | **Cân nhắc hậu quả** khi gây chuyện (§14.1) + **thang xử lý** (§14.2): hàm `HQ.can(kẻ, đích, loại)` thay cho xác suất cố định ở `XH.xet` | `demo/he/hau_qua.js` (mới), `xa_hoi.js`, `quan_he.js`, `tranh_doat.js` (nha môn), `data_he` (tham số) | thù không tự leo mãi: số vụ hãm hại / thù mới ≤ mốc N0; có đủ 6 lối kết (sợ, giảng hòa, nha môn, thoả hiệp, bồi thường, trả thù); K10 |
| **N5** ✅ | Khung bảng nhờ + mục tiêu `p.mt` (chưa loại chuyện nào ngoài 1 mẫu) | `demo/he/nho.js` (mới), `nhu_cau.js` (sinh mục tiêu từ nhu cầu), `npc_hq.js` (dsThem/wThem), `hanh_dong.json` (`giup_nho`, `theo_muc_tieu`) | 1 lời nhờ mẫu chạy trọn: đăng → lan → nhận → xong / hết hạn; K8 xanh |
| **N5b** ✅ (một phần: ám sát/đánh) | **Quyết định nhờ giúp** (§14.3): `NHO.xet(p, việc)` = cần nhờ không → danh sách người nhờ được (trực tiếp / trả phí / treo bảng) → chọn phương án tối ưu; dùng chung cho C1–C12 | `nho.js`, `nhu_cau.js`, `npc_hq.js` (trả phí, treo bảng), `tin_lan.js` (bảng lan tin) | 1 việc đi đủ 3 đường nhờ; K11 |
| **N6** ✅ | C1 chữa thương / cứu người — **sau Q1** | `nho.js`, `nhu_cau.js`, gỡ khối chăm sóc ở `demo.js:211-212` | C1 ≥ 5; K3 tăng |
| **N7** ✅ | C4 báo thù + lánh nạn (C12) + C11 chuộc | `nho.js`, `xa_hoi.js`, `tin_lan.js` (dò tin kẻ thù) | K2 ≥ 5 chuỗi ≥ 3; K7 dân số ổn |
| **N8** | C5 đoàn + chia phần + C7 bí cảnh theo đoàn | `nho.js`, `bi_canh.js`, `co_duyen.js` (thám hiểm đoàn) | thù trong thế lực ≥ 3 cặp (K5); C7 ≥ 3 |
| **N9** | C2 hộ đạo / cho đồ đột phá + C3 kiếm đồ cho người yếu — **sau Q2** | `npc_hq.js` (thuDotPha dùng vật), `nho.js` | C2, C3 ≥ 5; K7 nấc không lạm phát |
| **N10** | C8 truyền thụ + C9 trả ơn (`o.n`) | `nho.js`, `quan_he.js`, `vong_doi.js` (di vật) | K1 đủ loại |
| **N11** | C6 tranh chức theo 21 §9.1 + `p.ut` NPC — **sau Q3** | `vong_doi.js`, `the_luc_cv.js`, dữ liệu cờ "kiểu thăng cấp" cho thế lực | K6 ≥ 3 |
| **N12** | C10 thế lực trả đũa | `nho.js`, `quan_he.js` | `S.tlqh` có đổi, có hồi; không leo thang tới diệt môn trong 60 tháng |
| **N13** | Đo bền 60 tháng + 560 NPC (bản thường, không dd) | harness | K1–K8 đạt; ms trong ngân sách |
| **N14** | Móc người chơi (để sau, cần bàn): bảng nhờ hiện ở quán / bảng nhiệm vụ / người quen tới nhờ (`XH.moNC` sẵn) | — | — |

---

## 8b. Hổng đã rà (2026-12-15) và bước sửa — **CHƯA LÀM** (chi tiết: the_gioi/128 + phụ lục A, B)
Đã chốt 2026-12-15: giữ bắt cóc (sửa), tin NPC–NPC theo tháng, N10a/b làm sớm, giết báo thù chịu luật (xem 128 đầu file).
Quy tắc từ nay: mỗi hành động mới phải qua **cổng phân tích trước** (128 phụ lục B3): nguyên nhân, ma trận hệ quả 12 cột (nạn nhân / kẻ ra tay / chứng kiến / người thân / đồng bọn / nha môn / thế lực / tin-danh tiếng / kinh tế / dân số / sổ sự), tin (ai biết gì), trùng hệ cũ + lưu/nạp, loại bỏ trước thêm sau. N1–N7b đã code khi chưa qua cổng này → 25 lỗi (L1–L25).

| Bước | Việc | Trạng thái | Chặn |
|---|---|---|---|
| **F1** | Lưu/nạp: `manh` lưu theo tên (bỏ hàm trong S); tick tháng vào `S`; reset cache `DCH.goc` (L15, L16, L25) | ✅ 2026-12-15: manh theo tên+giá trị (`manhKhop`), tick vào `S.tk.{bth,bco,cth,hq,nho,tlqh}`, `S.dch` thay cache module, án đóng >13 tháng bị dọn. **Còn lại của L25:** `S.hq.p`, `p.lich`, `S.su` copy mỗi lần chụp — để bộ đo x28 (K12) | — |
| **F2** | Tách bắt cóc khỏi `p.bc`/`p.giam` (L1, L17, L18) | ✅ 2026-12-15: `p.bc`→`p.bcoc` (hết đụng bí cảnh); con tin vẫn dùng `p.giam` (để mọi hệ coi là không tự do) nhưng có cờ `p.bcoc`: BTH không chuộc, nhiệm vụ truy bắt không tự kết, `thaCon` chỉ gỡ giam khi còn là hạn của kẻ bắt. Đổi so với kế hoạch (`p.tin`) vì ~20 chỗ đọc `giam` để chặn hành động — không phải sửa hết. Đo: BTH chuộc nhầm con tin 0 (trước ~17/23), chuộc cóc 10 | F1 |
| **F3** | Bạc: `het_han`, bỏ góp từng đợt, chuộc vào quỹ (L2, L10, L23) | ✅ 2026-12-15: `hoanCoc` chuyển nửa cọc từ người nhận về chủ (hết hạn VÀ đích chết do người khác — thống nhất, không sinh bạc); bắt cóc chỉ trừ tiền khi người thân góp ĐỦ; bảo lãnh nha môn (BTH) vào tay quan ở nút, không có quan thì khoản chìm có đếm `chuoc_chim`. Kiểm bảo toàn bằng ca thử (1500→1500); 24 tháng không lỗi | — |
| **F4** | Sổ sự: bỏ ghi đôi `chet`, `SU.nguon` kiểm loại+cặp, `TLQ.CF.su` thêm loại mới (L6, L12, L21) | ✅ 2026-12-15: bỏ `SU.ghi('chet')` thừa ở bắt cóc; `nguon` chỉ cho đánh trả đúng cặp (hoặc cùng cặp với hoà/bắt/chuộc/cứu), không lấy ý định/dịch chuyển làm nguồn, báo thù trỏ tường minh tới vụ chết; TLQ nghe thêm bat_coc, hq_am_sat (tính cho CHỦ thuê), am_sat_giu, danh_up, sinh_tu, giai_cuu, hq_hoa/thoa/boi. **Mốc K2 đổi:** chuỗi ≥3 từ 1003→428, dài nhất 55→24 (số cũ phồng) | — |
| **F5** | Pháp luật tối thiểu (L13, L14, L19, L20) | ✅ 2026-12-15: nhật ký "bắt" chỉ khi `XH.bat` thật (`bat_truot` khi hụt); NPC đang `giam` không lập chuyến, bỏ chuyến dở; **giết báo thù/sinh tử chịu luật** (kẻ chủ động thắng-giết bị `XH.bat 'giet'` như giết thường, trừ ám sát vì có hồ sơ án) + trừ đạo tâm (−10, sinh tử −5; giết con tin −12); hợp đồng/giải cứu kiểu `danh` không còn ra án mạng; `?nho=0`/`?dich=0` tắt cả cụm NHO+CTH+BTH+BCO, `?cth=0` chỉ còn `bt` (không cờ nang). **Còn lại của L14:** mở án cho hợp đồng "đánh" (A4). Đo 24 tháng: giết 19, bị bắt 5, không lỗi JS; 3 cờ tắt chạy sạch | F2 |
| **F6** | Thù oan + nhận diện đầu (L3, L8, L11) | ✅ 2026-12-15: `nghiNgo` theo từng người thân (a≥50) chỉ ngờ kẻ thù họ **có quan hệ**, chỉ án có người chết, ghi `ca.ngo`; khi truy ra thủ phạm thật thì gỡ −15 thù oan (`go_nghi_oan`); người đứng đầu = chức cap 1 trong `DATA_HE.chuc_vu_tl` (`XH.dau`, `vital` và `TLQ.dau` dùng chung, thay regex khớp 41/99); `muu` không trừ điểm TLQ lúc lập kế, chỉ `muu_ra_tay` (−0,25) khi nổ thật. Đo 24 tháng: không lỗi, 15 mưu / 14 ra tay, 3 lần gỡ oan | F5 |
| **Đo 1b** | L3, L5, L13, `HQ.tb`, tần suất bắt cóc | ✅ 2026-12-15 (24 tháng, 1 hạt, sau F6) — xem kết quả dưới bảng | F6 |
| **F7** | Trọng thương: một nguồn `nang`/`bt` (L3) | ✅ 2026-12-15 (bản nhỏ): khi `nang>0` thì `bt` không bị trừ ở bước tháng (`nhu_cau.js`, `chon.js`) → NPC trọng thương luôn mang `bt>0` nên các lựa chọn hành động có `bt` (nghỉ/chữa, bỏ đấu/tu luyện) tự chặn đi đấu; chỉ thầy chữa mới khỏi. Đo 24 tháng: `nang` có `bt=0` 46/46 → 0/48, TB 1,9 người/tháng, không lỗi JS | đo 1b |
| **ĐO** | Đo mốc lại sau F1–F7 (24 tháng × 3 hạt + 60 tháng): bạc, chết, chuỗi, đi lại, `nang`, án mở | ⬜ | F1–F7 |

**x28 — bộ đo mới (`demo/he/do_npc.js`, 2026-12-15):** `DO.nhieuHat([1..5], 24)` (đổi `NPC_SEED` thật — `RNG.hatLech` chỉ có tác dụng khi `lech>0`, nên cách cũ cho kết quả giống nhau) và `DO.kiemTra(12)` (tất định, lưu/nạp giữa chừng, tick tháng, kích thước S).
- **Kiểm:** tất định ✅ (2 lần cùng hạt y hệt); lưu/nạp giữa chừng = chạy thẳng ✅; tick tháng `S.tk` đều = chỉ số tháng ✅; `S` không chứa hàm ✅; **kích thước S ~100 KB** (bond 57, _rk 17, tin 8, su 7) — an toàn.
- **Mốc 5 hạt × 24 tháng (TB [min–max]):** chết 23,2 [20–29] · giết 14,2 [10–21] · bị bắt vì giết 5,2 [4–7] · bắt cóc 19 [17–21] · chuộc xong 9,2 [7–11] · hoàn cọc 7,6 [4–17] · mưu ra tay 15,6 [11–22] · chuỗi≥3 404 [326–555], dài nhất 31 [21–39] · lượt đi 497 [482–525] · người đổi nút 141 · nang cuối 2 [1–5] · giam 4,6 [2–8] · án mở 2,2 · gỡ oan 1,2 · ms/tháng 118 · lỗi 0.
- **Lưu ý:** tổng bạc NPC tăng ~+913k/24 tháng (đây là mốc, chưa phải lỗi; kiểm bảo toàn riêng ở A/N4); `song` luôn 156 dù chết 20–29 → có sinh bù (cần xác nhận ở N4).

**Kết quả đo 1b (24 tháng, ~200 NPC, sau F6):**
- **L3 xác nhận một phần:** 46/46 lượt-người `nang>0` đều có `bt==0` (cờ nặng không còn đi cùng thương). Nhưng mỗi tháng chỉ 1–8 người `nang` (TB ~3), và **0/27** vụ giao tranh, 0 mưu do người `nang` khởi → tác động thực rất nhỏ ở mức ?dd=1 thường. F7 hạ xuống việc nhỏ: khi `nang>0` thì giữ `bt≥1` (hoặc `act` chặn tag đánh), không cần viết lại cơ chế.
- **L5 chưa thấy:** chuyến `huy` = 0; đi 335 / về 281 / lánh 76 / dinhCu 19 → không có chuyến bị huỷ giữa chừng. Giữ lại theo dõi ở x28 (K4), chưa sửa.
- **L13:** sau F5, NPC giam có `p.di` = 0/54 lượt; chưa đo bản trước F5 nên coi như đã chặn.
- **`HQ.tb` (hành vi trả đũa):** trong 1220 lượt đánh giá, `tra`/`so`/`thoa` dương **100%**, TB tra 0,53 > so 0,37 > thoa 0,22 > hoa 0,15 > boi 0,18 > lanh 0,10 > nha 0,07 → ba lựa chọn đầu luôn đủ điều kiện, phân biệt chỉ nhờ độ lớn; chưa thấy "bão hoà cứng" nhưng `tra` luôn dẫn trước (→ N-bước HQ nên xét hạ nền `tra` hoặc thêm điều kiện).
- **Bắt cóc:** 19 vụ / 24 tháng ≈ 0,8/tháng (≈ mục tiêu 1/tháng), chuộc xong 11.
| **U1** | Cổng đích ám sát `T.nham` (XH.muu / HQ.bao / BTH) | ✅ 2026-12-15: `NHO.amSat(X,Y,ly)` là cổng duy nhất — đích chỉ bị MỘT mưu cùng lúc (`T.nham={chu,han,hd?}`, tự dọn khi đích/chủ chết, hết hạn, hợp đồng kết thúc); `XH.muu` (có NHO) chỉ gọi cổng, **bỏ đường ám toán `raTay` cũ** (còn khi `?nho=0`); HQ và BTH cùng gọi cổng. Sửa 2 lỗi: BTH nhận `{cach:'tu'}` mà không làm gì nhưng vẫn đếm "thuê"; HQ cách `tu` chỉ gọi `phucKich` 1 lần (mới theo dõi, không bao giờ ra tay) → nay `X.tu` chạy mỗi tháng trong `NHO.thang` (cách `tu` hiếm chọn: 0/24 tháng). Đo 5 hạt × 24 tháng: lỗi 0; tất định + lưu/nạp đạt; chết TB 23→16; ám sát xong ~6 | F6 |
| **U1b** | Ám sát tự tay (người dùng nhắc 2026-12-15) | ✅ cách `tu` trước đó gần như không bao giờ được chọn (điểm âm vì rủi ro luật −0,5 và chỉ khi cùng nút) → nay: không tốn thù lao, đi tới nút đích (`NHO.muc` trả đích cho `X.tu` để DCH dẫn đi), rủi ro luật nhẹ hơn thuê, người ta ác / tàn bạo / dũng cảm / hiếu thắng thích tự tay, báo thù +0,15. Đo 5 hạt × 24 tháng: tự làm 12–27 lần chọn, xong 2–9, hụt 0–3; thuê ~7–9; chết TB ~16; lỗi 0; tất định + lưu/nạp đạt | U1 |
| **U2** | `p.mt` tối giản `{loai,tieu,han,ly,…}` | ✅ 2026-12-15 (bước 1/3: BTH): báo thù `p.bm` → `p.mt={loai:'bao_thu',tieu,nan,ngay,han,ly,ra,di}` (chỉ BTH dùng `bm` nên đổi gọn; save cũ tự đổi). **Chưa chuyển** `bcMuc/bcTien/theo` (BCO), `hd` (NHO), `nang/chuaDen` (CTH), `di` (DCH) — làm khi từng mô-đun đụng tới (N8/N9), quy ước: `p.mt` luôn là một mục tiêu, `loai` quyết định ai đọc. 3 hạt × 24 tháng không lỗi, tất định + lưu/nạp đạt | U1 |
| **U3** | BTH chỉ tạo mục tiêu + đi tìm + chờ | ✅ 2026-12-15: BTH bỏ tự đấu sinh tử, thuê, ép lánh, +25/−20 hận; còn: tạo `p.mt` (nền hận ≥ 60 để vào vòng HQ.thang, không cộng dồn), ghi `bao_thu` có `nguon`=vụ chết, đi tìm khi đủ sức, tu luyện chờ khi yếu, hết hạn 24 tháng thì thôi; **chuộc người bị giam giữ lại** (khác ý ghi ở 128: không phải báo thù). Ra tay do HQ.bao. **Hệ quả đo (5 hạt × 24 tháng):** 29 mục tiêu báo thù, chỉ **1** vụ giết đúng kẻ giết (trước U3: BTH tự ra tay 3–9/hạt) → báo thù hoàn tất rất hiếm vì HQ.bao có cooldown/cấp leo thang; cần xem ở U5 (HQ rút gọn) có cho `mt` đi nhanh hơn không | U2 |
| **U3b** | Báo thù theo nhu cầu → khả thi → chọn (người dùng nhắc 2026-12-15) | ✅ `bao_thu.js`: **nhu cầu** = hận nền × tính cách (hay ghét/tàn bạo/trọng nghĩa/hiếu thắng) × nợ ơn với nạn nhân × nguôi theo tuổi mục tiêu; **khả thi** = không giam/trọng thương, sức hiệu dụng **có tính thương cả hai bên** (`nang`×0,5, `bt>3`×0,75…); **chọn** giữa chờ / đấu công khai (cùng nút, đủ sức) / ám sát (qua cổng `NHO.amSat`, dễ hơn khi kẻ thù yếu hoặc bị thương); cách 3 tháng. `HQ.sucRatio` nay trừ thương (`thuongHs`) và `bao()` chặn người đang giam/trọng thương. 5 hạt × 24 tháng: giết đúng kẻ thù 4 / ~29 mục tiêu (trước 1), lỗi 0, tất định + lưu/nạp đạt | U3 |
| **U3c** | Báo thù chỉ biết chỗ kẻ thù khi có tin (hổng người dùng chỉ ra) | ✅ bản tối giản `NHO.nguonTin(p,K)` + `m.vt` (nút biết cuối): thấy tận mắt, đồng môn (50%/tháng), bạn ở nơi kẻ thù và quen kẻ thù (50%), từng quen + ở gần (30%); chưa biết thì không đi/không ám sát; tới nơi `vt` mà không thấy thì **mất dấu** (`mat_dau`). **Chỗ nối cho A3** (tin lan NPC–NPC theo tháng) thay hàm này. Ám sát tự tay vẫn dùng đường tới nút thật của đích sau khi đã biết (ghi nhận hổng nhỏ). 5 hạt × 24 tháng: hoàn tất 5/39, lỗi 0, tất định + lưu/nạp đạt | U3b |
| **U3d** | Thừa nước đục thả câu (người dùng nhắc): kẻ thù bị thương → người hận sâu / tâm địa xấu ưu tiên ra tay | ✅ `coHoi` = (nang 0,4 / bt 0,2) × (tính ám hiểm·ta ác·tàn bạo·hay ghét + hận sâu − nhân từ·chính trực) → nâng nhu cầu và điểm công khai / ám sát. Thử ép mục tiêu bị thương: giết 8/42 (19%) so 5/30 (17%) → hiệu ứng nhỏ, giới hạn chính vẫn là biết chỗ + cách 3 tháng; lỗi 0 | U3c |
| **U4–U7** | ✅ 2026-12-16 (xong) · Hợp nhất: cổng đích `T.nham`, `p.mt` tối giản, BTH chỉ tạo mục tiêu, bắt cóc giữ/bỏ, rút gọn HQ, DCH bảng ưu tiên, TLQ (L8, L9, L24, A3) | ✅ 2026-12-16 (chi tiết các mục U / A bên dưới) | ĐO, người dùng duyệt từng mục |
| **A1–A6** | ✅ 2026-12-16 (xong) · Thêm tối thiểu: `ly` chuẩn, `p.tieng`, tin lan giết lộ mặt + bắt cóc, pháp luật thống nhất, đạo tâm khi giết, nhu cầu `ngheo` | ✅ 2026-12-16 (chi tiết các mục U / A bên dưới) | U1–U7 |
| **N13a/b** | Bộ đo x28 (K1–K12, hạt+làng cố định, kiểm lưu/nạp + tick đôi + tất định) — làm TRƯỚC mọi bước sau (128 C1) | ✅ 2026-12-15 (`DO.nhieuHat`, `DO.kiemTra` trong `do_npc.js`; mốc 5 hạt ghi dưới bảng) | F1 |
| **N10a/b** | Hàm ơn `NHO.on` + `o.n`; sổ thầy trò `S.thay` + `NHO.than` | ✅ 2026-12-15: 4 chỗ "+15 hảo cảm" (chuộc, chữa, trả thù lao, góp chuộc) đi qua `NHO.on` (ghi thêm `o.n` một chiều, phai 0,5/tháng, tính sự kiện `nho_on_*`); `S.thay[trò]={thay,ngay}` dựng một lần từ REL `thay_tro` (thầy = nấc cao hơn, ≤3 trò), thầy/trò chết thì xoá (`thay_chet`/`tro_chet`); `NHO.than(f,T)` = thầy-trò hoặc `n≥20` hoặc (a≥50 & h<30 tạm) dùng cho chuộc con tin, nghi ngờ, hộ thân, tìm người chuộc; `NHQ.nguon` học công pháp chỉ từ thầy trong `S.thay`. **Chưa làm** (N10c–e): chọn trò mới, trả ơn trong xét, di vật, gia phả. Đo: 3 hạt × 24 tháng không lỗi; tất định + lưu/nạp đạt; 32 bond có ơn sau 24 tháng | F1, F2 |
| **N4.0–N4.5** | Chậu tiêu NPC: đo nền → sửa tiền → ngưỡng nghèo + bạc đầu → chậu tiêu → hậu quả túng → đo nút nóng (128 C2) | ⬜ | F3, N13a |
| **N8.0–N8.3** | Đoàn (`S.doan`, `p.doan`), bí cảnh theo đoàn, chia vật (128 C3) | ⬜ | F1, F2, F4 |
| **N9a–N9d** | Giá + kho NPC, tiêu vật đột phá, cho đồ, hộ pháp thật (128 C4) | ⬜ | F3, F4, N4, N10a |
| **N11a–N11d** | `TG.dau`, `VD.dien` bỏ `giam` + `p.ut`, tranh chức, SU + thù (128 C6) | ✅ 2026-12-16 (`he/tranh_chuc.js`, 128 phụ lục D) | F6, F2 |
| **N12a–N12d** | Nợ thế lực, hành vi đáp qua `HQ.can` + `NHO.dat`, đo 60 tháng (128 C7) | ✅ 2026-12-16 (`he/tra_dua.js`, 128 phụ lục E) | F4, F6, N11a, A3 |
| **N13c** | 60 tháng × 560 NPC (`?dd=1&nx≈4,3`) | ✅ 2026-12-16 đo (128 phụ lục G; K1, K3–K5, ms chưa đạt) | các bước trên |
| **N14** | Móc người chơi tối thiểu: hàng đợi `moNC`, lời nhờ từ `S.nho` (128 C8) | ✅ `he/hen.js`, `he/nho_toi.js` (128 L, M) | F5, A3 |
| **N15 / N16** | N15 = tầng NPC nông + ngầm (hiệu năng); N16 = thế lực xí chỗ §15 (chốt tên, 128 C9) | ⬜ | N4.5, N9 |

Mỗi bước qua cổng phân tích trước; phân tích sâu từng bước đã có ở 128 phụ lục C (2026-12-15), cần người dùng chốt các câu hỏi ở C10.

Không làm N8 trở đi khi F1–F6 chưa xong. N5/N5b/N6/N7/N7b ở §8 giữ ✅ nhưng "✅ code, chưa đạt cổng phân tích" cho tới khi F-bước xong.

## 9. Rủi ro

1. **Thang thương / thời gian tháng (Q1)** là chốt chặn của C1, C4, C7. Làm C1 trước khi chốt sẽ phải đập lại.
2. **NPC dùng vật đột phá (Q2)** đụng chốt "NPC phát triển cùng luật người chơi" (the_gioi/77) và "người chơi xuất thân tệ, NPC nhanh hơn rõ" (2026-12-03): làm thì NPC lại càng nhanh — phải đo K7 phân bố nấc.
3. **Bước tháng làm truyện "nhòe"**: một tháng gói nhiều bước (dò → tìm → đánh) thì biên niên đọc như danh sách. Bước mục tiêu nên tối đa 1 bước / tháng (tạm) để chuyện "kéo dài" có nhịp.
4. **Mô phỏng (radio tương lai)** chạy cùng luật: chuỗi dài làm kết quả mô phỏng nhạy với hạt → người chơi thấy tương lai "không ổn định". Chấp nhận được (thiết kế đã nói mô phỏng có thể khác thực tại) nhưng cần ghi.
5. **Cộng dồn hệ cũ**: `npcXH` cũ, `an_y.js` (tạm), `truy_sat` (người chơi) và C4 (NPC) là ba đường thù khác nhau. Không hợp nhất thì sẽ lệch luật giữa "thù với người chơi" và "thù với NPC".
6. **Ưu tiên**: memory 2026-12-11 ghi người dùng ưu tiên thôn Thanh Hà (`demo/thon.html`). Kế hoạch này nhắm `?dd=1` — cần xác nhận không giẫm lên thôn (Q7).

---

## 10. Phải hỏi người dùng (không tự quyết)

1. **Q1 — Thương tích theo tháng**: hiện thương tính ngày và tự hết trong tháng. Có thêm bậc **trọng thương nhiều tháng** (không tự khỏi nếu không chữa / chữa sai chỗ thì nặng thêm) cho NPC không? Có áp cho người chơi luôn không (liên quan "Thế đỡ máu" chốt 2026-12-13)?
2. **Q2 — NPC đột phá có dùng vật hỗ trợ / mua đan như người chơi không?** Nếu không thì "cho đồ đột phá" chỉ còn "hộ pháp" (giảm rủi ro).
3. **Q3 — Tranh chức**: dùng đúng 21 §9.1 (chiến đấu: thách đấu + thành tích/cống hiến; không chiến đấu: chờ chỗ trống). Cần cờ "kiểu thăng cấp" cho từng thế lực (chưa có dữ liệu) — gán theo `linh_vuc` hay người dùng chọn tay? NPC có thủ đoạn (hãm hại đối thủ) trong kỳ xét được không?
4. **Q4 — Quan hệ thế lực**: lấy `quan_he.json` (−3…+2, đã chốt) làm nền, cho **đổi động** theo sự kiện (trôi về nền) được không? Phe đại kiếp (`dai_cuc_phe`, `phe_the_luc_99`, chưa duyệt) có đưa vào bây giờ không hay để sau?
5. **Q5 — NPC tiêu bạc sinh hoạt** hằng tháng (như người chơi ăn ở) để có chậu tiêu?
6. **Q6 — Rời thế lực / phản đồ**: NPC có được bỏ thế lực (không ai chuộc, thua tranh chức, bị đồng môn hại) và gia nhập nơi khác không? Hệ quả (truy sát phản đồ) có làm không?
7. **Q7 — Ưu tiên**: làm trên `?dd=1` bây giờ hay sau thôn Thanh Hà? Có cần chạy cả bản 560 NPC không hay chỉ dd?
8. **Q8 — Mức chết**: chấp nhận NPC có tên chết bao nhiêu / năm trong một bản đồ 129 người (K7 tạm 2–12)?

---

## 11. Khác biệt so với bản tóm tắt

### Đồng ý
- Cần NPC **di chuyển** trước (W0) — đúng gốc của H1/H3.
- Ghép người thành nhóm ≤ 4 (tạm), có ràng buộc tới khi xong; van chống sụp (kế vị, người đứng đầu không chết vô cớ); kiểm 2–5 năm với chỉ tiêu đo được; 9 loại chuyện về cơ bản trùng ý.
- Tranh chức cần phe / bè cánh và thủ đoạn.

### Không đồng ý / SAI
1. **Bảng quan hệ thế lực "5 mức" là làm lại thứ đã chốt.** `quan_he.json` đã có thang 6 mức −3…+2, luật mặc định + 95 ngoại lệ, trạng thái `da_chot_2026-11-19`. Phải nạp file này (qua `x01`), không đặt thang mới.
2. **Tranh chức bằng "điểm uy tín / phe / thủ đoạn" chung cho mọi thế lực** lệch với 21 §9.1 đã chốt (hai kiểu thăng cấp theo loại tổ chức). Soán ngôi là giai đoạn 3 (19, 21) — không nên kéo vào.
3. **Bộ kiểm để cuối (W8)**: sai thứ tự. Không có mốc đo thì không chứng minh được bước nào làm tăng "sống"; quy tắc dự án yêu cầu mỗi bước kiểm được. Bộ kiểm là N0.
4. **"Ý định" là hệ song song với nhu cầu**: 104 đã có bảng 10 nhu cầu (gồm `bao_thu`, `lanh_nan`, `chuan_bi_dot_pha`, `truyen_thua`, `cong_hien`) và NKH đã là đường ống nhu cầu → CHON. Ý định nên là *mục tiêu sinh từ nhu cầu* trong NKH, không phải sổ thứ hai.
5. **Lời mời đẩy** thay vì bảng nhờ kéo: đắt hơn, kém xuyên nút, và không cho người chơi lối vào tự nhiên (xem §2.2).

### THỪA
- **Nhãn mới `an_nhan, no, no_mau, doi_thu_chuc, dong_bon`**: suy ra được từ số (`o.n` ân, `o.h` thù, `p.mt` mục tiêu, `S.nho` đoàn). Nhãn REL nên chỉ để hiển thị; thêm 5 nhãn sẽ đụng luật đổi nhãn theo ngưỡng và bể đã chốt.
- **Trần/sàn bạc cứng**: thay bằng chậu tiêu sinh hoạt (cơ chế giống người chơi) — trần cứng là "số ma", khó giải thích trong thế giới.

### THIẾU (bản tóm tắt không nêu)
1. **Thương tự khỏi trong tháng** (H7) — "chữa thương cho nhau" không có nghĩa nếu không đổi thang; phải hỏi trước.
2. **NPC đột phá không dùng vật** (H8) — "cho đồ đột phá" thiếu nền.
3. **Lỗi tỉ thí vô tác dụng** (H9) và **tỉ thí chiếm ~70%** — sửa trước khi thêm chuyện mới, không thì chuyện mới chìm.
4. **"Kẻ thù tìm tới" dịch chuyển tức thời không về** (H2) — phải gộp vào di chuyển có đích, không thì W0 tạo trôi dạt.
5. **Sổ sự có `nguon`** — chỉ tiêu "chuỗi ≥ 3 bước" không đo được nếu không ghi nguyên nhân từng việc.
6. **Ràng buộc mô phỏng bản sao / tất định** (H12) — trạng thái mới phải nằm trong `S`/`p`, RNG theo hạt.
7. **Chậu tiêu bạc NPC** (H14) trước khi thêm chuyển giao.
8. **Gỡ khối cũ trong `npcXH`** (chăm sóc / chỉ điểm ngẫu nhiên) để không trùng nguồn.
9. **Bước mục tiêu ≤ 1 bước / tháng** để chuyện có nhịp, đọc được.
10. **Biên niên văn bản cho người dùng chấm** — "sắc màu" là phán đoán của người dùng, chỉ tiêu số chỉ là sàn.
11. Chuyện **lánh nạn / bỏ xứ**, **trả ơn**, **thế lực trả đũa** — chính các chuyện này nối các chuyện khác thành chuỗi.

### Bổ sung khác
- Hai thứ "bảo lãnh" và "chuộc người" gộp làm một (C11) gắn vào `XH.bat` sẵn có.
- Ưu tiên thôn Thanh Hà (memory 2026-12-11) — hỏi trước khi bắt tay (Q7).

---

## 12. Người dùng chốt 2026-12-15 (trả lời §10)
1. **Có** thêm bậc trọng thương kéo dài nhiều tháng (chi tiết áp cho người chơi: bàn khi làm N6).
2. **Có** NPC đột phá dùng vật hỗ trợ / mua đan như người chơi.
3. **Có** quan hệ thế lực đổi theo sự kiện quanh nền `quan_he.json`. **Quan hệ hai thế lực chủ yếu dựa vào quan hệ giữa hai người đứng đầu và tranh chấp tài nguyên** (không phải sự kiện rời rạc). Chưa nói phe đại kiếp và thứ tự `?dd=1` / thôn Thanh Hà → còn hỏi.

---

## 13. Tầng NPC (người dùng đồng ý 2026-12-15) + thử mô phỏng nông theo khoảng cách

### 13.1 Hai trục, năm tầng
Tách **nội dung** (có viết tay hay không) khỏi **độ phân giải mô phỏng**. Bộ điều phối sự kiện không phải một tầng NPC mà là hệ chạy ngang (≈ bảng nhờ + sổ sự §2–3).

| Tầng | Là gì | Nhịp mặc định |
|---|---|---|
| 0 | **Thế lực** là một tác nhân (người đứng đầu, tài nguyên, chính sách; quan hệ thế lực tính từ hai người đứng đầu + tranh chấp tài nguyên, chốt §12) | tháng / quý |
| 1 | Nhân vật viết tay (tiểu sử, bí mật, sự kiện riêng) | tháng, đầy đủ |
| 2 | NPC mô phỏng đầy đủ | tháng |
| 3 | NPC mô phỏng nông (cùng luật, bước thời gian lớn, bảng kết quả tóm tắt thay vì từng bước) | quý / năm |
| 4 | Dân số thống kê theo nút (số người, nghề, bạc, phân bố nấc), chưa có danh tính | năm |

- **Thăng**: người chơi quan tâm (quen, có quan hệ, được tin nhắc); dính tranh chấp / ý định / chuỗi sự kiện; thắng tranh chức; nấc cao; **người đứng đầu thế lực luôn ghim ≥ tầng 2**. Từ tầng 4 lên: sinh chi tiết tất định theo `id` (hạt `RNG.bam`) để cùng một người luôn cùng tiểu sử.
- **Giáng**: lâu không liên quan **và không còn ơn thù / nợ máu / ý định dang dở** (cấm giáng nếu còn). Giáng giữ bản tóm tắt: quan hệ chính, mục tiêu, nợ.
- Chọn tầng theo **tầm quan trọng với thế giới**, không chỉ theo sự chú ý người chơi (nếu không, thế giới chỉ sáng nơi người chơi nhìn → trái mục tiêu "không người chơi vẫn sống"). Bộ đo N0 phải kiểm: người chơi đứng im vẫn có tầng 1–2 tự đi.
- Tầng thấp thắng tranh chấp thì lên tầng tương ứng (luật thắng thua giống mọi tầng, không đường tắt).

### 13.2 Mô phỏng nông kiểu "lan" (ý người dùng 2026-12-15)
Mỗi NPC có **đồng hồ cục bộ** `p.tl` (tháng đã mô phỏng tới). Người xa chạy theo quý. Khi NPC A (đồng hồ tháng) có tương tác tới B (đồng hồ quý):
1. B **bắt kịp** tới mốc thời gian của A (bước gộp F tháng đã bỏ qua);
2. tương tác diễn ra theo mốc A, B nhận kết quả (kế hoạch của B bị lập lại);
3. hết liên quan thì B về nhịp quý.
Đây là đồng bộ lười (lazy catch-up). Nguồn "chạm" dự kiến: quan hệ mạnh với người gần, bị ý định / lời nhờ / lệnh truy bắt nhắm tới, kẻ thù tìm tới, tin lan nhắc tên, chức trống / tranh chức, bí cảnh, người chơi đi tới (bắt kịp rồi lên tầng).

### 13.3 Bản thử đã dựng (tắt mặc định, `?tang=1`; số NPC nhân bằng `?nx=4` → 516 NPC)
File: `demo/he/tang_npc.js` (mới); `nhu_cau.js` (`NKH.thang(sel, F)` chạy một nhóm với F tháng gộp; `NKH.tien` bỏ qua người đang hoãn), `quan_he.js` (`QH.chiaKy`, `gopKy(g, so, boPhai)`), `dd/dai_duc.js` (`nx`), `index.html`. Không bật thì hành vi cũ.
- Gần = nút trong 1 bước từ nút người chơi. Người xa: **kế hoạch NPC + hệ quả cá nhân gộp F tháng, chạy mỗi 3 tháng**; **gây chuyện / quan hệ cặp vẫn theo mốc tháng** (F kỳ 30 ngày liên tiếp, `S.ngay` lùi về đúng mốc). Nút xa có người bị "chạm" chạy theo tháng.
- Đo 24 tháng, cùng `NPC_SEED`, người chơi đứng im, 2 vị trí; đối chứng: chạy lại cùng hạt (giống 100 %) và hạt khác (nhiễu nền). Bộ đếm lệnh bọc `CHON.chon`, `QH.cap`, `RNG.bam`.
- Bản v1 (gộp cả gây chuyện thành một kỳ `so × F`) sai: vụ thù địch vùng xa −35…−70 %, kết nghĩa ×4. Phát hiện thêm lỗi: `NKH.tien` (gọi mỗi lần đồng bộ giờ) vẫn lập lại kế hoạch người bị hoãn → không tiết kiệm; đã chặn.

### 13.4 Kết quả v2
**Nhiễu nền** (hạt khác, đầy đủ): nấc bằng 85,3 %, |Δnấc| 0,149, bạc lệch 34 %, nha môn bắt −3 %, chết 12→9, thách đấu −5 %, chế giễu −36 %, hãm hại −12 %.

| Độ lệch so với đầy đủ | Người chơi ở Dực Kinh (233 gần / 283 xa) | Người chơi ở làng (102 gần / 414 xa) |
|---|---|---|
| Nấc bằng (nhiễu 85,3 %) | **84,3 %** (gần 85,4 / xa 83,4) | **83,3 %** (gần 92,2 / xa 81,2) |
| Sống/chết bằng (nhiễu 98,6 %) | 97,7 % | 97,9 % |
| Thách đấu / mưu hại / chết / tỉ thí | +11 % / −12 % / 0 / +5 % | +9 % / +8 % / +8 % / +7 % |
| Nha môn bắt / hãm hại / hoà giải | −18 % / −17 % / −10 % | 0 / −34 % / −22 % |
| Kết nghĩa / thù (nhãn) / bạn | 4→4 / 149→150 / 1069→1125 | 4→2 / 149→143 / 1069→1155 |
| **Bạc trung bình (đầy đủ 8145, nhiễu 8243)** | **9139 (+12 %)** | **9618 (+18 %)** |

→ Vụ thù địch, kết nghĩa, thù nhãn nay **nằm trong nhiễu nền** (trừ hãm hại / hoà giải thiếu 10–34 %). Còn lệch: **bạc ở vùng xa +18 % (kinh thành) / +25 % (làng); vùng gần ±2 %**.

**Nguyên nhân bạc** (đo dòng bạc theo hành động, nhóm xa, kinh thành): đầy đủ → nông: `lam_viec` thu 2,10M → 2,49M (+19 %: chọn làm việc nhiều hơn vì bộ nhớ "tháng trước làm gì" `p.ls` chỉ cập nhật mỗi quý, nên phạt lặp yếu đi), `NHQ.ngay` +35 %, **phí học công pháp** (`tham_ngo`) −295k → −230k (phí tính một lần mỗi hành động, không nhân F). Tức mô phỏng nông có thiên lệch hệ thống ở **kinh tế**, không do đoán sai số. Cần hiệu chỉnh (xem 13.5).

### 13.4b Tiêu hao tài nguyên hệ thống (24 tháng, 516 NPC, trình duyệt; đầy đủ → nông kinh thành / làng)
| Chỉ số | Đầy đủ | Nông kinh thành | Nông làng |
|---|---|---|---|
| Quyết định chọn việc `CHON.chon` | 58 622 | 37 040 (**−37 %**) | 27 752 (**−53 %**) |
| Lần gieo RNG `RNG.bam` | 794 587 | 588 356 (−26 %) | 493 805 (−38 %) |
| Đánh giá cặp quan hệ `QH.cap` | 2 660 156 | 2 624 679 (−1 %) | 2 569 629 (−3 %) |
| NPC-bước kế hoạch (ước) | ~9 800 | 5 907 (~60 %) | 4 451 (~45 %) |
| Thời gian 24 tháng (có bộ đếm) | 6,4–9,4 s | 5,2 s (−19…−45 %) | 4,6 s (−30 %) |
| Kích thước lưu (JSON S+NPCS+REL) | 1469 KB | 1377 KB (−6 %) | 1370 KB (−7 %) |
| Số mối quan hệ `S.bond` | 9 521 | 9 475 | 9 593 |
- Thời gian dao động ±20 % giữa các lần chạy (lần đầu có khởi động), nên tin bộ đếm hơn giây. Heap JS không đo tin được (GC; 32–128 MB dao động giữa các lần, 16 MB lúc nạp).
- Cơ cấu một tháng đầy đủ: kế hoạch NPC 47 %, quan hệ + gây chuyện 42 %, còn lại 11 %. Mô phỏng nông chỉ cắt phần kế hoạch (−37…−53 %); phần quan hệ **cố ý giữ nguyên** để không mất kịch tính, nên tổng tiết kiệm chỉ ~20–45 %.
- **Quan hệ cặp tăng siêu tuyến tính**: 129 NPC ≈ 47 ms / tháng; 516 NPC ≈ 270–390 ms / tháng (×4 NPC → ×6–8 thời gian) vì nút đông nhất tới 56 người (1540 cặp). Muốn lên ~560 NPC thật hoặc hơn cần **lấy mẫu cặp** (≤ k cặp mỗi người mỗi tháng, hệ số bù xác suất), không chỉ chia tầng kế hoạch.
- Móc "lan": vẫn **0 lần kích** (NPC chưa đi lại, chưa có quan hệ xuyên nút).

### 13.5 Đánh giá và việc kế
- **Dùng được cho** tiến trình cá nhân và vụ việc kịch tính (nằm trong nhiễu nền), giảm ~20–45 % tải. **Chưa dùng được cho** kinh tế vùng xa (+18…25 % bạc) và còn thiếu hãm hại / hoà giải 10–34 %.
- **Sửa kinh tế (đề xuất):** (a) cập nhật `p.ls` đúng F bước khi gộp (hoặc phạt lặp nhân F); (b) phí theo hành động (học, chữa) tính theo số tháng gộp; (c) nhân `NHQ.ngay` theo F đúng từng thành phần. Đo lại bằng bộ đo này, mục tiêu bạc vùng xa ±5 %.
- **Sửa tải:** lấy mẫu cặp ở nút đông (đặt cùng lúc với N0 để có mốc).
- **Kiểm "lan":** chờ W0 / N2 (NPC đi lại).
- Nên đưa bộ đo (`run` / `so` / đếm lệnh, đang là mã trong phiên) thành `tools/he/x28_do_tang_npc.js` khi làm N0.

### 13.5b Chạy ngầm kiểu lazy (ý người dùng 2026-12-15) — bản thử `?tang=1&nen=1`
Cách làm: qua tháng, phần **gần** (nút quanh người chơi + người bị chạm) chạy ngay; phần **xa** xếp vào hàng đợi theo từng nút (một việc cho kế hoạch NPC của nút, một việc cho quan hệ / gây chuyện của nút) rồi chạy ngầm trong tháng người chơi đang chơi, mỗi ngày một lượt có ngân sách 6 ms (và 60 ms một lần khi rảnh). Mỗi việc chạy với `S.ngay` đặt về **mốc lúc xếp hàng** nên `idx()` và hạt ngẫu nhiên giống hệt chạy ngay; người xa bị chặn lập lại kế hoạch trong lúc chờ.
Đo 24 tháng, 516 NPC, cùng hạt, trong trình duyệt (người chơi không bấm gì). A = đầy đủ; B = gộp quý chạy ngay; C = gộp quý + chạy ngầm; C0 = như C nhưng "gần" chỉ là nút người chơi (bán kính 0).

| | Người chơi ở kinh thành | Người chơi ở làng |
|---|---|---|
| **Tổng CPU 24 tháng**: A / B / C | 9,2 s / 5,3 s / 5,3 s | 6,0 s / 4,8 s / 4,7 s |
| **Chặn lúc qua tháng** (trung bình / lớn nhất một lần): B | 193 / 128 ms | 170 / 158 ms |
| **Chặn lúc qua tháng**: C (gần 1 bước) | **116 / 91 ms** | **62 / 54 ms** |
| **Chặn lúc qua tháng**: C0 (gần 0 bước) | **45 / 40 ms** | **21 / 31 ms** |
| Việc ngầm 24 tháng (C0): tổng / số việc / việc dài nhất | 3,0 s / 295 / 27 ms | 3,4 s / 293 / 55 ms |
| Việc còn dở cuối mỗi tháng (headless, quay liên tiếp) | 5–9 (C), 9–14 (C0) | 9–12 (C), 9–14 (C0) |
Một tháng đầy đủ (A) chặn khoảng 220–360 ms; C0 chặn 21–45 ms (**giảm 85–90 %**), C giảm 50–70 %. Phần còn lại của tháng (30 ngày thường) ≈ 28 ms.
- Kết quả mô phỏng: nấc bằng A 82–86 % (nhiễu nền 85,3 %), B so với C 93 % (lazy chỉ làm lệch thêm ít), vụ việc cùng mức như B. Bạc vùng xa vẫn +13…+18 % (lỗi kinh tế ở 13.5, chưa sửa).
- **Tổng CPU không giảm so với B** — lazy chỉ dời việc ra khỏi lúc qua tháng. Chia: ~35–40 % thời gian là ngầm.
- Hàng đợi tồn ở mức 5–14 việc, không phình ra qua 24 tháng. Khi người chơi chơi thật (một tháng ≥ vài chục giây), bơm 6 ms mỗi 60 ms sẽ xả hết trong ~1–2 giây thực. Chỉ khi bấm "Sang tháng" liên tục mới thấy tồn.
- **Rủi ro cần xử lý trước khi dùng thật:** (1) **tất định**: bơm theo ms thật làm kết quả phụ thuộc tốc độ máy → phải xếp mỗi việc vào một **ô ngày cố định** của tháng sau (bơm chỉ để bắt kịp, không đổi thứ tự / ngày chạy); (2) **lưu game**: `LUU.save('auto')` chạy cuối tháng khi còn việc dở → hàng đợi phải là **dữ liệu** `{loại, nút, F, mốc}` lưu được (hiện là hàm); (3) việc nút đông nhất dài tới 27–55 ms, vượt ngân sách một khung hình → chia nhỏ theo nhóm cặp; (4) NPC xa mà người chơi bước vào trước khi việc xong phải **chạy gấp** (bắt kịp rồi mới hiện).

### 13.6 Câu mở
- **Trẻ em / huyết thống: ĐÃ CHỐT 2026-12-15 — NPC mới 18 tuổi** (giữ nguyên quy tắc cũ); thêm gia phả (cha mẹ, thù cha, nợ thầy) khi làm N7/N10, không có thực thể trẻ em.
- Ngưỡng "xa" (1 bước) và nhịp quý có chỉnh theo kích thước bản đồ không (bản thử chỉ 29 nút, 2 bước đã phủ 22 nút từ kinh thành).

---

## 14. Cân nhắc hậu quả, thang xử lý thù hận, và quyết định nhờ giúp (yêu cầu 2026-12-15)

Gốc vấn đề: hiện NPC gây chuyện theo xác suất theo tag (`XH.xet`), không nhìn ai sẽ hứng hậu quả; thù một khi có thì chỉ chờ phai. Cần ba thứ nối nhau: **định gây chuyện → cân nhắc → (nếu đã có thù) thang xử lý**, và ở mọi bước "tự làm hay nhờ" dùng chung một hàm nhờ giúp.

### 14.1 Cân nhắc hậu quả (trước khi gây chuyện)
Mỗi vụ định làm (trộm, ám sát, hãm hại, chế giễu, thách đấu thù, báo thù) đi qua `HQ.can(kẻ, đích, loại)` trả về `{cho, doi, bo}`: **cho** (làm), **đổi** (đổi sang cách nhẹ hơn / đổi người), **bỏ**. Điểm = lợi − giá, mỗi vế là tổng các số có tên:

| Vế | Thành phần (đo từ dữ liệu có sẵn) |
|---|---|
| **Lợi** | muốn (tag nhu cầu `ngheo`, `thu_han`, `ham_ho`), tài vật có thể có, hả giận (thù đang đo `b.h`), danh (thắng người nổi) |
| **Giá: bị phản đòn** | sức đích so kẻ (nấc, tu vi, võ kĩ), **đồng minh của đích** trong nút (bạn a ≥ 55 cùng nút, người cùng thế lực, đệ tử / thầy), kẻ bị nhìn thấy ở đâu |
| **Giá: pháp luật** | nơi xảy ra (có nha môn / quan binh, mức trị an của nút), tiền án (`p.an`), tội nặng nhẹ (giết > hại > trộm > chế giễu) |
| **Giá: danh tiếng** | `danh` / `tiengXau` cũng lan ra (tin lan `TL`); thế lực kẻ thuộc có luật cấm không; mất bạn thân nếu đích là người quen chung |
| **Giá: vòng thù** | số thù đã có (thêm một kẻ thù có đáng không), đích có con cháu / thầy / thế lực trả đũa (`o.n`, `S.tlqh`) |
| **Giá: sợ** | thấy ai bị trả thù tàn trong nút vài tháng qua (`S.su` loại `tra_thu`) → `hoang` tăng, hạ muốn gây chuyện |

Tính cách quyết định **hệ số**, không đổi công thức: `phong_tung` / `nong_nay` / `ham_ho` nhẹ tay về giá; `can_cu` / `nhan_nai` / `so_hai` nặng tay; `tham_lam` nhân lợi tài vật; `bao_thu` nhân vế hả giận. Ngưỡng cho: `lợi − giá ≥ ngưỡng` + nhiễu nhỏ (rng theo ngày); trong khoảng `[ngưỡng−k, ngưỡng)` thì **đổi** (lời nhẹ hơn, nhờ người khác, đợi lúc khác). Mọi quyết định ghi sổ `S.su` kèm `lyDo` (3 thành phần lớn nhất) để biên niên đọc được "A định hại B nhưng sợ nha môn".

### 14.2 Thang xử lý khi đã có thù (leo thang ⇄ hạ nhiệt)
Một mối thù (`b.h ≥ nguong`, hoặc một vụ vừa xảy ra) vào **máy trạng thái**, mỗi tháng mỗi bên (nạn nhân và kẻ gây, độc lập) chọn một nấc theo cùng cơ chế chọn điểm của CHON (tag: `thu_han`, `so_hai`, `hoa_khi`, `mat_mat`…). Nấc xếp theo mức leo, nhưng **không phải tuần tự**: chọn cái điểm cao nhất trong những cái làm được.

| Nấc | Điều kiện làm được | Hiệu ứng (đều có số chỉnh trong `CF.hq`) | Kết quả có thể |
|---|---|---|---|
| **Nín / sợ** (`so`) | yếu hơn rõ, hoặc đích có người chống lưng | `b.h` giảm chậm; bên sợ **tránh** nút của bên kia (hoãn đi), `hoang` +; bên mạnh có `uy` + | thù **ngủ** (không hết); dậy lại nếu bên sợ mạnh lên (nấc ≥ ngang) hoặc có chỗ dựa |
| **Giảng hòa** (`hoa`) | thù không quá nặng (chưa đổ máu / chưa quá `b.h` trần), có người trung gian hoặc tự đến | mời trung gian (bạn chung, trưởng thế lực, thầy) qua `NHO` (14.3); thành thì `b.h` ↓↓, `b.a` ↑ nhẹ | **hòa** (nhãn thù xoá) hoặc **rạn** (còn dè) |
| **Thoả hiệp** (`thoa`) | cả hai bên cùng không muốn đánh (giá > lợi cả hai chiều) | chia nhau: cấm đụng nhau trong X tháng (`hanThoa`), mỗi bên giữ một phần (địa bàn, chức, tài) | thù **đóng băng** đến hết hạn; phá thoả thuận → mất thêm danh, thù nổ lại mạnh hơn |
| **Bồi thường** (`boi`) | kẻ có tiền / vật; nạn nhân đòi được | chuyển bạc / vật theo mức thiệt (`mucThiet`), kèm xin lỗi ngoài đường thì `danh` tụt nhưng thù ↓ | **xong** nếu đủ; không đủ → nạn nhân giữ phần còn hận |
| **Nha môn** (`nha`) | nạn nhân có chứng (tin lan, nhân chứng, vật), nha ở nút | bên nào có chứng kiện tới nha; nha xử theo luật + quan hệ thế lực + hối lộ; phạt (tiền / giam / đày) hoặc phe bị kiện thắng | kẻ gây **mang án** (`p.an`); **hoặc** nạn nhân bị phạt vì vu → thù đảo chiều |
| **Trả thù** (`tra`) | đủ sức / có người nhờ, hoặc hết đường khác | đánh thường / thách đấu sinh tử / thuê người / ám sát (nhờ qua 14.3); lan tới thân thuộc nếu `thuc_hien` quá đà | leo thang: đối phương có thể trả đũa; chết thì **huyết thù** cho người thân |
| **Bỏ đi / lánh** (`lanh`) | không thắng nổi mà không thoả được | rời nút (`p.nha` đổi, N2), mang ý định báo thù (`p.mt`) về sau | thù tạm ngưng; gặp lại ở nơi khác |

Quy tắc chặn vòng chết:
1. **Trần leo**: mỗi cặp có `cap` (0–5) tăng mỗi lần chọn trả thù / leo, giảm mỗi lần hòa. `cap ≥ 3` thì giảng hòa / bồi thường cần **người trung gian có uy**; `cap ≥ 4` chỉ nha môn hoặc thế lực trưởng can thiệp mới hạ được.
2. **Mỏi**: mỗi vòng trả thù cả hai bên mất tâm lực / bạc, nên mỏi dẫn tới thoả hiệp (không cần luật cứng).
3. **Nhân chứng sợ**: thấy trả thù tàn lan ra nút → `hoang` tăng cho cả nút, hạ tần suất gây chuyện mới (đã có ở §14.1 vế "sợ").
4. **Hồi sau chết**: nạn nhân chết trong vòng này thì nấc `hoa` / `thoa` khoá với người ấy, chỉ còn `tra` / `nha` / `lanh` cho người thân.
Mối quan hệ thế lực dùng cùng thang (người đứng đầu thay mặt; nấc `thoa` / `boi` là hiệp ước, `tra` là xung đột thế lực — khớp §12).

### 14.3 Quyết định nhờ giúp (dùng chung mọi việc)
Một hàm cho mọi chuyện (chữa thương, đột phá, kiếm đồ, báo thù, đòi nợ, giảng hòa, thám hiểm…): `NHO.xet(p, việc)`.

1. **Cần nhờ không?** — `năng lực tự có` (võ, y thuật, tiền, uy, thời gian tinh lực) so với `yêu cầu của việc` (mức khó, rủi ro, số người cần). Đủ → tự làm. Thiếu → vào bước 2. Tính cách chỉnh: `kieu_hanh` / `tu_ai` ngại nhờ (nặng điểm nợ ơn), `than_thien` dễ nhờ.
2. **Ai nhờ được?** Tạo danh sách ứng viên theo ba **đường**:

| Đường | Ai | Giá | Chắc / nhanh | Ghi chú |
|---|---|---|---|---|
| **Nhờ trực tiếp** | bạn / thầy trò / cùng thế lực (từ `S.bond`, lọc `a ≥ 45` trong tầm đi), kèm đối tượng nợ ơn (`o.n`) | **nợ ơn** (ghi `o.n`, trả bằng việc khác sau), không tốn bạc | chắc nếu thân; chậm nếu xa | người nhận quyết định theo cùng cơ chế "có nên giúp" (hảo cảm, nợ ơn, giá việc, đang bận không) |
| **Trả phí** | người có tay nghề (thầy lang, lính đánh thuê, tiêu cục, thám tử) ở thành gần — danh bạ theo nghề + `tag` | **bạc** (bảng giá theo mức khó × uy người nhận) | nhanh, ổn định; cần có bạc | tiền chảy thật giữa hai bên (không thổi tiền ra); người nhận cũng cân nhắc (§14.1) với việc bẩn |
| **Treo bảng** | ai đọc được: bảng nhiệm vụ ở nha / quán / hội quán, tin lan | **thưởng** (bạc / vật) + chậm | không chắc, chậm hơn, nhưng chạm người lạ; người **chơi** thấy được (N14) | bảng có hạn, có người nhận thì bốc; hạn qua thì rút hoặc nâng thưởng |

3. **Chọn phương án tối ưu** — điểm = `xác suất xong × giá trị việc − giá phải trả − mất thời gian × hệ số gấp − rủi ro lộ ý định`, tính cho **từng ứng viên** và cho **"tự làm"**; chọn điểm cao nhất, điểm bằng nhau thì ưu tiên nợ ơn (hợp tính cách) hoặc phí (hợp người giàu). Có `quyetSach` (ngân sách thử tối đa bao nhiêu lần / việc) để không nhờ mãi; nhờ thất bại thì thử ứng viên kế (ghi sổ), hết thì tự làm hoặc bỏ.
4. **Nhận lời** — ghi `S.nho` (bảng nhờ, đã có trong §3): `{ai nhờ, ai nhận, đường, giá, hạn, mục tiêu}`; người nhận có việc (`p.mt`) kéo theo hành động ngắn (`theo_muc_tieu`) trong kế hoạch tháng.
5. **Trả giá** — xong thì thanh toán đúng đường (ghi nợ / chuyển bạc / trả thưởng), ghi `S.su` với `nguon`; thất bại thì phạt nhẹ (mất hảo cảm với người ném việc quá khó, mất phí đặt cọc).

Dùng lại ở thang §14.2: `giảng hòa` nhờ trung gian (đường trực tiếp / phí), `trả thù` nhờ người đánh thuê hoặc bạn, `nha môn` thuê tụng sư (phí), treo bảng "truy nã" / "tìm đồ" là bảng.

### 14.4 Móc vào cái đã có
`XH.xet` (xác suất → thêm bước `HQ.can`), `QH.gopKy` (thù/ơn thêm trường `cap`), `tranh_doat.js` (nha môn dùng cho nấc `nha`), `tin_lan.js` (tin thành bảng / chứng cứ), `XH.moNC` (cửa người chơi chen vào làm trung gian / người nhận treo bảng), `NHQ.dsThem/wThem` (hành động `giup_nho`, `theo_muc_tieu`, `dang_ban`), `p.ls` (trí nhớ tháng trước). Không thêm thực thể mới ngoài `S.nho`, `p.an`, `p.mt`, `cap` trong bond.

### 14.5 Số chờ chốt (đặt tạm vào `CF.hq`, ghi "tạm")
`ngưỡng cho` (bắt đầu 0), `k đổi` (0,25 × ngưỡng), `hanThoa` (3–6 tháng), `mucThiet` (theo loại vụ), `cap` bậc (0–5), `quyetSach` (3 lần). Không chỉnh trước khi N0 đo mốc.

### 14.6 Cách kiểm
Biên niên 24 tháng ở `?dd=1`: đếm riêng từng nấc (so, hoa, thoa, boi, nha, tra, lanh); đo vụ thù nào kết thúc trong ≤ 6 tháng, tỉ lệ vụ định gây chuyện bị bỏ / đổi (K10); tỉ lệ việc cần nhờ kết thúc bằng nhờ + 3 đường (K11). Mốc cần so: hiện chỉ có 1 "lối thoát" là phai theo thời gian + hoà giải rất ít (hoa 406 / 24 tháng ở 516 NPC, đa số tự hoà không qua trung gian).

---

## 15. Thế lực "xí chỗ" theo lưu lượng người và tiêu thụ vật phẩm (ý người dùng 2026-12-15 — thiết kế, CHƯA làm, đưa vào lộ trình khi tới lượt)

Ý: nơi nào người qua lại nhiều và vật phẩm tiêu thụ nhiều thì thế lực sẽ tới **chiếm chỗ / lập cơ sở**, kéo theo người, tiền, xung đột. Cân nhắc thứ tự: làm SAU N3 (quan hệ thế lực) và N4 (chậu tiêu vật phẩm), vì cần hai thứ đó làm đầu vào; đặt tạm là **N16**.
- **Đo cầu của nút** (`S.cau[nút]`, cộng dồn theo tháng, phai 0,8/tháng): `luuLuong` = số lượt NPC (và người chơi) tới / ở; `tieuThu[loại]` = vật phẩm mua / dùng tại nút (thuốc, đồ ăn, vật liệu rèn…); `an ninh` = số vụ trộm / ám sát / thù. Nguồn có sẵn: `DCH` (chuyến), `NHQ.ap` (mua, dùng), `S.su` (vụ).
- **Mỗi thế lực chấm nút** theo `nhu cầu thế lực` × cầu tại nút (ví dụ thương hội: tiêu thụ + lưu lượng; môn phái: có công pháp / linh mạch + dân tư chất; triều đình: an ninh kém + thuế; hắc đạo: lưu lượng cao + canh gác mỏng) trừ `phản ứng` của thế lực đang ở đó (`S.tlqh` đối địch) và chi phí xa trụ sở.
- **Hành động thế lực** (một nấc mỗi quý, dùng tầng NPC quý — §13): `dò` (cử người tới) → `mở điểm` (cơ sở nhỏ: quầy, võ đường, trạm) → `chiếm` (đẩy thế lực khác, xung đột đi qua thang §14.2 với người đứng đầu hai bên) → `rút`. Cơ sở mới tạo **việc làm / chỗ ở / chỗ học** ở nút → vào `loiTai()` của `DCH` nên NPC tự kéo tới (định cư theo lợi), không cần bơm người.
- **Kéo theo:** (1) người thế lực dời nhà tới (`p.nha` đổi, có thể thêm `p.nha2` = cơ sở); (2) giá vật phẩm nút đổi (vào N4); (3) thù / hợp tác với thế lực cũ (N3, §14); (4) nút đổi nhãn (làng → thị trấn nhỏ), có sự kiện cho người chơi (N14); (5) nút đông quá thì `CF.tran` nâng theo cơ sở (tạm: 1,6 → theo số cơ sở).
- **Số cần đo trước khi làm:** có thật tồn tại nút "nóng" không (đo `luuLuong`, `tieuThu` ở N4); nếu mọi nút gần như bằng nhau thì xí chỗ chỉ thành trang trí.
- **Nhà thứ hai (`p.nha2`)** cho người có thế lực / chức: `nha2` = trụ sở hoặc nơi làm; kế hoạch tháng chia theo `CF.chia` (nhà 70 %, nha2 30 %, tạm). Làm cùng N16.

**C11b Bắt cóc tống tiền (chốt thiết kế U4, 2026-12-16)** — `bat_coc.js`. Nhu cầu: kẻ hắc nghề tham/tàn/túng. Khả thi: con tin cùng nút, yếu hơn nhóm bắt (kẻ bắt + tối đa 2 đồng bọn), người thân đủ bạc chuộc, theo dõi 1 tháng, ca không bị hô hoán. **Phép thử bắt:** thành công = clamp(0,5 + 0,25×(sức nhóm/sức con tin − 1), 0,5, 0,9); trượt → không có con tin, kẻ bắt nghỉ 6 tháng, con tin hận kẻ bắt (+25 hận, −20 thân), sổ sự `bat_truot`. **Nơi giữ:** `p.bcoc.noi` = nút bắt; giải cứu chỉ khi người thân cùng nút đó, mạnh ≥1,1× lực canh (kẻ bắt ở lại = cả nhóm; kẻ bắt đi vắng = 0,4× sức kẻ bắt) và **chỉ 1 lần/vụ**. Chuộc: người thân góp đủ cả mới trả (không góp từng đợt). Hết hạn 2 tháng: thả hoặc giết (kẻ tàn, không nhân từ). Mở án qua NHO.moAn.

**C11b sửa lại 2026-12-16 (người dùng: "đâu ai bị bắt mà lại không cho hành động"):** bỏ phép thử xúc xắc, con tin là một bên của giao tranh.
- **A. Trước (hết 1 tháng theo dõi):** đích phát hiện với xác suất `perc(T) − steal(k) + 0,3`. Nếu phát hiện, đích chọn theo tính cách: *đánh trước* (`gt(T,k)`), *báo quan* (quan cảnh cáo, kẻ bắt bỏ), *tránh* (đổi lịch, kẻ bắt theo dõi lại, 3 lần thì bỏ), *làm ngơ*. Không phát hiện: kẻ bắt phục kích (`mai`).
- **B. Hộ vệ:** người hộ thân có mặt mà chưa đủ ngăn (`danhGia`) giao đấu trước, đồng bọn đỡ cho kẻ bắt (không có thì kẻ bắt tự đỡ). Kẻ bắt bên thua / hoà → bỏ, án mở có người thấy.
- **C. Bắt:** `NHO.gt(k,T,{loai:'bat_coc'})`; đích có đủ lựa chọn của gt (đánh, chạy, xin, thuốc, bùa). Kẻ bắt thắng → bị giữ (`settle` thêm nhánh `batCoc`, không giết/tha/cướp). Đích thắng → kẻ bắt chịu hậu quả theo `settle` thường; đích chạy thoát → hận +25 và án mở. Sau khi bị giữ giữ nguyên chuộc / giải cứu 1 lần.
- Đo 5 hạt × 24 tháng: bắt 82, bị phát hiện 24 (đánh trước 6, báo quan 5, tránh 13), đích thắng 25, đích thoát 15; không lỗi JS, tất định, lưu/nạp đạt.

**U5 HQ rút gọn (2026-12-16)** — `hau_qua.js`: bỏ nấc `so` (kẻ yếu đã có `lanh`), gộp `thoa`→`hoa` (hoà có hạn 3 tháng, thêm điểm cho cân sức / `can_cu`); `tra` chỉ leo `cap` khi thật sự ra tay (`bao()` trả đã ra tay), nền `tra` bỏ 0,05 và ×0,5 khi 2 người không có vụ mới trong 3 tháng; `cap` hồi 1 bậc mỗi 6 tháng không động; `bồi`/`kiện` đánh dấu vụ đã xử (`st.xu`) nên không xử lại; `bao()` không ra tay với người đã chết / đang bị giam. Đo 5 hạt × 24 tháng: không lỗi, tất định, lưu/nạp đạt; chết TB 11,8 (trước ~16), chuỗi≥3 434, dân số 156. **Còn:** `tra` vẫn khả thi 100% cặp và dẫn đầu điểm (0,50 so hoà 0,23), bạo lực `danh` 532 lần/5 hạt — chỉnh số để sau.

**U6 DCH (2026-12-16)** — `di_chuyen.js`, `nhu_cau.js`: chuyến ưu tiên theo **bảng khai báo `CF.uuTien`** = lánh (sống sót) > chữa thương > báo thù > hợp đồng, đi ngay không qua xác suất; còn lại là chuyến thường (học / chợ / thù / bảng treo thưởng `bang`, w 1,5 — hết `w:99`) qua xác suất tháng. **Bỏ `du`** (tò mò, nhiễu): số người đi 135→47 / 5 hạt, lượt đi 502→135. **L5:** `NKH.lap` lập lại giữa tháng khôi phục `p.di/diXet/lanh` về đầu tháng (`kh.dv`) trước khi lập, nên lần lập lại không ghi đè / huỷ chuyến. Thêm đếm `huy_<lý do>`: 3 hạt huỷ 15/289 (lánh 8, về 5, chữa 2). Không lỗi JS, tất định, lưu/nạp đạt. **Chưa làm:** định cư theo 3 yếu tố thật (thay `RE.cp/luyen` xấp xỉ) — để sau.

**U7 TLQ (2026-12-16)** — `the_luc_qh.js`: (1) bỏ kênh tranh chấp theo lĩnh vực; (2) `CF.su` còn 9 loại thật (chet, muu_ra_tay, bat_coc, hq_am_sat, giup, hoa, hq_hoa, ket_nghia, giai_cuu); (3) bỏ kênh kéo điểm từ bond hai người đứng đầu, thay bằng **gán thẳng**: cặp thế lực có |điểm gốc| ≥ 2 thì lần đầu hai người đứng đầu có mặt, bond giữa họ được nâng tới `gốc × 20` (thù → `h`, đồng minh → `a`), mỗi cặp người đúng một lần (`S.tlqg`); (4) **tranh chấp tài nguyên thật**: nút có điểm tài nguyên (`TN.diem`, trọng theo loại mỏ/địa bảo 1, vùng dược 0,5, bãi thú 0,3 × quy mô) mà ≥ 2 thế lực có người → hai thế lực mạnh nhất ở nút bị trừ −0,05 × min(2, trọng). Đo 5 hạt × 24 tháng: không lỗi, tất định, lưu/nạp đạt, S 98 KB, chết TB 10, chuỗi≥3 396. **Hạn chế:** dữ liệu runtime `TN.diem` chưa có chủ sở hữu (chu_so_huu không xuất ra), nên "tranh chấp" hiện là *cùng có mặt ở nút có tài nguyên*, chưa phải chiếm / giữ mỏ — làm thật ở N4/N12 (xem bảng "Việc hoãn" ở file bàn giao).

**A3 tin lan NPC–NPC theo tháng (2026-12-16)** — `demo/he/tin_npc.js` (TNP, `?tnp=0` tắt), nạp sau `bat_coc.js`. **Cổng B3:** nguyên nhân = có vụ giết **lộ mặt** (SU `chet` có `a`; chết không rõ nguyên do `a = null` → không tin) hoặc bắt cóc; chỉ hai loại này (128 A4 cố tình không làm cho mọi vụ). **Ai biết:** người cùng nút lúc xảy ra + kẻ ra tay. **Lan mỗi tháng** (người đã biết từ trước tháng → người chưa biết, lấy xác suất cao nhất, mỗi người một lần/tháng): cùng nút 0,35 · bạn hai chiều a ≥ 50 0,4 · cùng thế lực 0,25 · người thân của nạn nhân báo tang 0,5; hết sức sau 6 tháng, tối đa 60 tin (`S.tnp`). **Dùng:** `NHO.nguonTin(p, K)` = `TNP.noiBiet` = nơi xảy ra vụ gần nhất p biết có K là kẻ ra tay (tin cũ, đến nơi không thấy → mất dấu, đã có ở BTH). Bỏ 3 nguồn tin tối giản cũ (đồng môn / bạn ở chỗ kẻ thù / hàng xóm). **Đo 5 hạt × 24 tháng:** tin tạo 82 (bắt cóc 70, giết lộ mặt 12), lan 5384 lượt (≈ 65 người biết / tin — đại trà, số tạm), báo thù: mục tiêu 10, chưa biết chỗ 10, mất dấu 10; không lỗi, tất định, lưu/nạp đạt, S 98 KB. **Chưa làm (xếp):** truy nã theo tin (A4 pháp luật thống nhất); thế lực nghe tin để trả đũa (N12); ám sát tự tay vẫn đi tới nút thật sau khi biết chỗ (A4/N8); người chơi nghe tin NPC (đã có TL riêng, không gộp).

**A1 `ly` chuẩn trong sổ sự (2026-12-16)** — `su.js`: mỗi dòng sổ có thêm `e.ly` = **động cơ của kẻ ra tay**, tập kín `SU.LY` = tra_thu · tham · muu_loi · hieu_thang · bao_ve · nghia · thue · luat; không rõ thì để trống (không đoán). Suy ra theo: `ex.ly` hợp lệ (vd. `tra_thu` từ `NHO.dat`) → bảng theo loại (trộm / bắt cóc / cướp = tham; hãm = muu_loi; thách / chế / sinh tử = hieu_thang; hq_tra / di_thu / bao_thu = tra_thu; chuộc / giải cứu = bao_ve; giúp / kết nghĩa / chữa = nghia; nhận việc = thue; bắt / truy nã / kiện = luat) → riêng `muu` / `chet` / `danh_up` / `hq_am_sat`: nạn nhân vừa hại kẻ ra tay (`nguon`) hoặc hận ≥ 40 → tra_thu, ám sát thuê (`cach` ≠ tu) → thue, `muu` còn lại muu_loi, `chet` còn lại trống. Khác `ex.ly` của `can_*` (lý do KHÔNG làm). Đo 5 hạt: không lỗi, tất định, lưu/nạp đạt; phần lớn dòng hành vi có `ly` (thach / che hieu_thang, ham muu_loi, trom tham, hq_tra tra_thu…); `chet` đa số trống (ẩn danh hoặc không rõ). **Chưa dùng:** `nghiNgo` / án đọc `ly` để truy động cơ — xếp ở A4 (pháp luật thống nhất + nạn nhân sống sót có thù); `HQ.can` đọc `ly` — không cần.

**A2 tiếng xấu `p.tieng` (2026-12-16)** — một số 0–100 trên NPC (không thêm hệ mới). **Cổng B3:** nguyên nhân = vụ lộ mặt đã thành tin A3 (giết lộ mặt +12, bắt cóc +10 cho kẻ ra tay, `tin_npc.js`); hồi −0,5/tháng (xoá khi 0). **Đọc:** `HQ.can` — kẻ ra tay mang tiếng xấu thêm giá `min(0,4, tieng/100×0,8)` (lý do `tieng_xau`: ai cũng sẵn sàng ra tay với mình, không ai che); đích mang tiếng xấu bớt giá `min(0,3, tieng/100×0,6)` (đánh kẻ ác được thông cảm). **Không làm:** tiếng của người chơi (đã có `DV` danh vọng); tiếng tốt; tiếng lan riêng (đã theo tin A3); vong ơn (N10c). Đo 5 hạt: tiếng cao nhất 22,5, nhiều nhất 8 người cùng mang tiếng; không lỗi, tất định, lưu/nạp đạt; chết TB 9,6, chuỗi≥3 396 (gần như không đổi — tác động nhỏ, số tạm, chỉnh ở đợt cuối).

**A4 pháp luật thống nhất + nạn nhân sống sót (2026-12-16)** — `nho.js`. **Làm:** (1) *nạn nhân sống sót* sau đòn chủ động (ám sát / hợp đồng đánh): đề phòng 6 tháng (`p.dp`; `danhGia` coi đích đề phòng như tự hộ thân, cộng sức đích vào lực giữ chân) + thù kẻ ra tay (+30 hận, −20 thân) nếu biết mặt (ám sát kín chỉ đề phòng, không thù); (2) *hợp đồng "đánh"* mở án (đích biết mặt kẻ đánh, không biết chủ) → kẻ đánh có thể bị truy nã; (3) *chủ thuê bị khai* (`NHO.khai`) → nơi chủ có quan, 50% bị bắt (`chu_bi_bat`); (4) `nghiNgo` đọc sổ `ly`: ai trong 6 tháng gần đây có việc hại nạn nhân với động cơ tra_thu / tham / muu_loi / hieu_thang thì +30 điểm đáng ngờ. Đo 5 hạt: đề phòng 18, thù do sống sót 11, hợp đồng đánh mở án 2, chủ bị bắt 2; không lỗi, tất định, lưu/nạp đạt; chết TB 10,2. **Xếp (chưa làm):** truy nã lan theo tin (quan ở nút khác nghe tin A3 rồi truy) → N12 (nha môn / thế lực thật); ám sát tự tay đi tới nút thật của đích sau khi biết chỗ → N8 (hành động thống nhất `p.mt`); `p.dp` chưa dọn khi hết hạn (nhỏ, dọn ở đợt tinh gọn S).

**A5 đạo tâm khi giết (2026-12-16)** — gom về **một chỗ**: `XH.chet` (`xa_hoi.js`) trừ đạo tâm của kẻ giết theo lý do: phản đòn tự vệ −3 · đấu sinh tử −5 · có tính toán (ám sát / bắt cóc / đánh úp) −12 · còn lại −10; tính cả ám sát kín (đạo tâm là nội tâm, không cần ai biết). Bỏ hai chỗ trừ riêng (`NHO.settle` giết, `bat_coc` giết con tin) để không trừ đôi; người chết thương / không có kẻ giết thì không trừ. Sửa L20 (giết con tin / ám sát / sinh tử không trừ). Đo 5 hạt: 37 vụ có kẻ giết, tổng đạo tâm −371 (TB −10); không lỗi, tất định, lưu/nạp đạt; chết TB 10,2 (không đổi). **Chưa làm:** đạo tâm thấp có tác động ngược lên hành vi giết (kẻ đạo tâm thấp càng dễ giết) — đã có `MD.f / dpHs` ảnh hưởng tu luyện; hành vi thì để N8.

**A6 nhu cầu `ngheo` → trộm / nhận việc (2026-12-16)** — `xa_hoi.js`, `nho.js`. **Nguyên nhân:** `NKH.nhuCau(p).ngheo` đã có nhưng trộm chỉ khi có hận ≥ 25 + tính tham, nhận hợp đồng không đọc nhu cầu. **Làm:** (1) trộm: kẻ túng (`ngheo` ≥ `CF.trom.tung` 0,6, bạc dưới 30 tháng lương, đích giàu gấp đôi, không trọng nghĩa / chính trực / nhân từ) trộm được cả khi không có thù, xác suất ×1,3, vẫn qua `HQ.can` và luật; (2) `NHO.diemNhan` cộng 0,7 × `ngheo`; `NHO.timViec` cho người túng nặng (≥ 0,6) đi xem bảng dù không thuộc nghề đen / không tham. Đo 5 hạt: trộm 985→1170, nhận việc 22→24, bị bắt 412→483, chết TB 10,2→11,4; không lỗi, tất định, lưu/nạp đạt. Trộm tăng ~19% (số tạm, chỉnh ở đợt cuối); `bacDoi` tổng 1,06 triệu (không đổi bậc).

**N4.0 đo nền dòng bạc (2026-12-16, 1 hạt × 60 tháng, sau A1–A6)** — kết luận hai điều nghi ngờ: (1) **`song` luôn 156 là CHỦ Ý, không phải lỗi**: `vong_doi.js` (chốt 2026-11-28) cho NPC 18 tuổi cùng nước thay chỗ người chết; sau 60 tháng `NPCS.length` 201→220 (19 người chết, 19 người mới), 156 người sống. (2) **Bạc không có chậu tiêu**: tổng bạc NPC sống 0 → 0,70 M (12 th) → 1,11 M (24) → 1,56 M (36) → 2,19 M (48) → 3,03 M (60), tăng ngày càng nhanh; bạc / lương (tháng) trung vị 228 → 331, p10 93 → 97, p90 351 → 1172, p99 961 → 2299. **K7 (bạc / lương ∈ [3, 30] sau 60 tháng) trượt hẳn**: ngay người nghèo nhất (p10) cũng giữ ~90 tháng lương, nên nhu cầu `ngheo` (A6) gần như không bao giờ bật về sau, và bạc dồn vào người giàu (p99 / trung vị ≈ 7). Kết luận: **cần chậu tiêu**, nhưng số và hậu quả phụ thuộc Q5 (cần người dùng chốt) — N4.1 trở đi chưa code.

**N4 — người dùng chốt Q5 (2026-12-16):** (1) **Không dựng chậu tiêu theo % lương chung chung.** Bạc NPC phải tiêu vào các khoản có thật: *gia đình, mua sắm, ăn uống*; những phần này NPC chưa có (gia phả = N10e; mua sắm = N9a giá + kho NPC; ăn uống chưa có) nên **N4.1–N4.5 hoãn đến sau N9 và N10c–e**, dựng chậu tiêu bằng chính các khoản đó. (2) Hết bạc để ăn ở → **có thể chết đói** (khắc nghiệt; cần tuỳ mức thiếu / số tháng liền, tránh sụp dân số — kiểm K7 và dân số khi làm). (3) **Phí tu luyện theo nấc** (nấc cao tốn thêm bạc mua dược / vật tu luyện) — khớp N9 (vật phẩm đột phá). (4) **Thuế nha môn thấp vào bản đầu** (nộp về quan ở nút → nguồn bạc cho bảo lãnh / thưởng truy nã; thế lực thật ở N12). **Thứ tự mới:** N8 → N9a–d → N10c–e → **N4** → N11 → N12 → N13c → N14 → N15 → N16. Bạc tiếp tục dồn đến khi N4 xong (đã biết, không phải lỗi mới; mốc N4.0 ở trên).

**N8.0 đo nền bí cảnh với NPC (2026-12-16, 1 hạt, 18 tháng, bước tháng `TH.thangQua(true)`)** — câu hỏi 128 C3: "NPC có suất thật? ngày đóng cửa trượt khi bước tháng?". **Kết quả: NPC KHÔNG tham gia bí cảnh nào.** 5 bí cảnh trong lịch (mở ngày 91 / 181 / 271 / 331 / 451, mỗi lần chỉ mở 1–2 ngày: `BC.CF.han = [1,2]`, chờ 3 ngày) đều đi thẳng tới pha `het` khi thời gian trôi theo tháng; suất tối đa 0, người trong cửa 0, `p.bc` 0, `theoDuoi` 0. Nguyên nhân: vòng đời bí cảnh tính theo NGÀY (xuất hiện → chờ 3 ngày → mở 1–2 ngày), còn thế giới NPC chạy theo THÁNG (chốt 2026-12-02), nên cửa mở và đóng nằm lọt giữa hai lần tick. Hệ quả: C7 (bí cảnh theo đoàn) hiện = 0 tuyệt đối, và vật độc nhất không bao giờ có chủ NPC (liên quan tranh đoạt `tranh_doat`, TDO). **Đính chính + nguyên nhân thật (cùng ngày):** bí cảnh mở 1–2 THÁNG (không phải ngày; `han = 30 × [1,2]` ngày). Nguyên nhân 0 NPC: từ 2026-12-03 `nhu_cau.js` gán `TH.npcThang = NKH.thang`, bước tháng không còn qua `npcSim` nên **`BC.ngay` và `TL.ngay` không bao giờ chạy** (cả cho người chơi): không có tin bí cảnh, không suất, không đóng cửa. Lỗi L26.

**N8.1–N8.3 đoàn + bí cảnh NPC theo tháng (2026-12-16; người dùng chốt: giải quyết gộp theo tháng, có cả người chơi trong đoàn — phần người chơi xếp N8.4)** — `demo/he/doan.js` (`DOAN`, `?doan=0` tắt, nạp sau `tang_npc.js`), `tin_lan.js` tách `TL.lanNpc`. **Cổng B3:** nguyên nhân = có cửa bí cảnh (tin) + NPC đủ nấc, biết, ở gần, khoẻ, tính cách (tò mò / tham / hiếu thắng / mơ cường, trừ nhát gan); hệ quả: giữ suất (thiên hạ thiếu suất → người yếu trọng thương nhẹ), bị thương bên trong, vật độc nhất có chủ (TL tin `bcv_` → tranh đoạt TDO có sẵn), kẹt khi đóng cửa (`VD.ketBiCanh`), thù trong đoàn khi ăn chặn. **Làm:** (1) `TH.npcThang` bọc: mỗi tháng `BC.ngay()` + `TL.lanNpc()` + `DOAN.ve()` + `DOAN.trong()` (8 bước nhỏ / tháng, đoàn bị thương ×0,5); (2) dân quanh vùng (≤ 2 nút) nghe đồn thiên tượng (xs 0,5/(1+h) mỗi tháng) vì nút bí cảnh thường không có NPC; (3) quyết đi theo tính cách, dịch chuyển tới nút, giữ suất; đoàn ≤ 4 (người mạnh nhất rủ bạn a ≥ 50 hai chiều cũng đi), giữ suất cả đoàn hoặc không; (4) chia vật: người giữ bù 40 tháng lương chia đều cho đồng đoàn (chuyển, không sinh bạc, `NHO.on` +8); kẻ tham / thiếu bạc không trả → đồng đoàn thù (+30 hận, −25 thân), sổ sự `doan_chia` / `doan_an_chan`. **Đo 5 hạt × 24 tháng:** 25 lượt bí cảnh, giữ suất 277, đoàn 27, chia vật 3, vật độc nhất có chủ trong đa số cửa; không lỗi, tất định, lưu/nạp đạt; chết TB 10,6, chuỗi≥3 347. **Chưa làm (đã xếp):** N8.4 người chơi vào / được rủ vào đoàn (giao diện) — sau N9; `TL.ngay` phần người chơi (nghe phiếm, người quen ghé báo, Thiên Nhĩ Các bán tin) vẫn không chạy ở bước tháng — **cần người dùng quyết** có khôi phục không (xếp N14 móc người chơi); hành động `den_bi_canh` của NKH giờ thừa (bí cảnh đi theo `DOAN.ve`) — gỡ ở đợt tinh gọn; K5 (≥ 3 cặp thù trong thế lực) chưa đo.

**N9 đổi hướng (người dùng 2026-12-16):** đột phá từ nấc `N0` phải có **thiên tài địa bảo** mở bình cảnh (hồ sơ nhiều chỉ số, không 1 vật – 1 chỉ số), nguồn: chợ / giao dịch NPC / bảng huyện nha / tự hái, săn, cướp; cùng luật người chơi. Thiết kế + 5 câu hỏi mở: `the_gioi/129-binh-canh-thien-tai-dia-bao.md`. Chưa code; chờ chốt Q1–Q5. Định giá vật theo nhu cầu + độ quý (chia / cướp) làm trong N9a.
**N9 chốt Q2–Q5 (2026-12-16):** bình cảnh là một dải, vật đưa chỉ số qua dải mới đột phá được, đột phá xong mới luyện tiếp; số món theo nấc + phẩm; bảng huyện nha cho cả người chơi (phí nhỏ, giá ngưỡng, thương lượng); đan dược thuê / nhờ / tự luyện / đấu giá / được cho. Q1 tạm nấc 5. Xem 129 §6. Bước kế: N9a giá + kho + chợ.

**N9a giá + kho nút + định giá + cổng lợi–hại chia / cướp (2026-12-16)** — `demo/he/gia_vat.js` (`GV`, `?gv=0` tắt; nạp SAU `data_tai_nguyen_game.js`), sửa `doan.js` (`chiaVat`) và `tranh_doat.js` (`TD.muc`). **Cổng B3:** nguyên nhân = vật có giá + người cần; hệ quả = kho nút giảm, bạc chìm (chưa có người bán nhận → chậu tiêu N4), giá theo kho; tin: không thêm (kho là số liệu nút). **Làm:** (1) `S.kho[nút][mãNL]` ≤ 8 món/loại, sinh mỗi tháng từ `TN.diem` + dược điếm `TN.dd` theo hiếm (phổ thông 1, ít gặp 0,5, hiếm 0,12, kỳ trân 0 = không ra chợ); (2) `GV.gia(mã, nút)` = giá KTE × √((khoRef+1)/(kho+1)) kẹp 0,6–2,5; (3) `GV.giaTri(giá, người)` = giá × (1 + Σ `GV.nhuCau`) — N9b thêm nhu cầu "kẹt bình cảnh"; (4) `GV.mua(p, mã, số)` trừ kho + bạc (dùng ở N9b); (5) `GV.chia`: lợi ăn chặn vs hại (sức đồng đoàn / người giữ, thân thiết, tiếng xấu, tính nghĩa) → chia đủ / chia thiếu (trả theo bạc có) / ăn chặn; giá vật theo `GV.giaBau` (công pháp theo dải ×3 thần; nguyên liệu theo giá); (6) `GV.cuop` vào `TD.muc`: lợi (giá trị theo nhu cầu × xác suất thắng × tham) phải hơn hại (thương, thù, tiếng xấu, bạn của người giữ ở nút). **Đo 5 hạt × 24 tháng:** không lỗi, tất định, lưu/nạp đạt, S ≈ 100 KB (kho ≈ 1,7 KB / 21 nút / 118 loại); chia: chia 3 + ăn chặn 1; cướp thử cặp ngẫu nhiên: 8 % qua cổng. **Chưa làm (xếp):** NPC mua thật (không có người tiêu thụ vật cho tới N9b); kho không có người bán / người nhận bạc (N4, N12); người chơi mua theo giá kho (sau N9c, KTE vẫn giá cố định); đo K7 sau N9b.

**N9b bình cảnh + thiên tài địa bảo + đan tăng tốc (2026-12-16; Q1 giữ nấc 5)** — `demo/he/binh_canh.js` (`BNH`, `?bnh=0` tắt, nạp sau `gia_vat.js`), `gia_vat.js` (`GV.mua` nhận nút + phụ phí, `GV.idTheoTen`). **Cổng B3:** nguyên nhân = đột phá lên nấc đích ≥ 5 chạm dải bình cảnh (tu vi NPC > 85 % mức đủ; chỉ số người chơi `DP.csCong` > 0,85·F); hệ quả = NPC nghèo / vắng chợ kẹt (K7), bạc chìm, kho giảm, vật có giá (cướp / chia của N9a có việc thật); tin: chưa thêm (N9c bảng huyện). **Làm:** (1) điểm cần mở theo dải nấc đích (2:1 · 3:1,5 · 4:2 · 5:3, +0,5 đại cảnh giới); món = nguyên liệu ít gặp 0,3 / hiếm 0,7 / kỳ trân 1,5, thiên tài địa bảo ×1,5, dải thấp hơn 1 bậc ×0,4; (2) hồ sơ 1–3 chỉ số (nguyên tố + băm theo mã): người chơi cộng +8 % F cho chỉ số trùng chỉ số cần; NPC không có chỉ số → "thiếu" 2 chỉ số theo băm, món lệch ×0,4; (3) NPC mỗi tháng nếu chạm dải: dùng vật trong túi, rồi mua ở nút mình / nút khác (thương nhân chở, +25 % mỗi bước, ≤ 3 bước) chọn điểm/giá tốt nhất ≤ 70 % bạc; (4) `NHQ.thuDotPha` bị chặn tới khi mở; người chơi `BNH.dung(tên)` + nút trong tab Đạo tu (chưa có mua theo giá kho: đang nhặt / mua ở chỗ cũ); (5) đan tăng tốc: NPC nấc ≥ 2 dư ≥ 6 tháng lương mua đan 6×giá (chìm), tu vi ×1,4 trong tháng. **Đo (36 tháng, 1 hạt; 5 hạt × 24 tháng không lỗi, tất định, lưu/nạp đạt, S ≈ 100 KB):** nấc 4: 47 người kẹt (baseline 19; mức nhất = NPC nghèo, bạc ~5), nấc 5–6 ít hơn, nấc ≥ 6 gần như như cũ; 69 NPC đã mở bình cảnh, 483 lần dùng vật, 1278 lần không có vật; đan 2762 lần (≈ 0,87 triệu bạc chìm — quá nặng, cần hạ khi N4). **Chưa làm / xếp:** rèn + nâng cấp binh khí = **N9e** (NPC chưa có trạng thái binh khí, cần thiết kế riêng + cổng B3), đan tăng tốc cho người chơi (có `dan_ren` trong hàng đan; nối giá kho ở N9c), bảng huyện nha + thương lượng + đấu giá = N9c, tự hái / săn / cướp có chủ đích = N9d, người chơi mua theo giá kho = N9c, chỉnh số bình cảnh (kẹt nấc 4) và hạ lượng đan = đợt chỉnh số cuối + N4.

**N9c (2026-12-16) — xong:** `demo/he/bang_huyen.js` (BHN, `?bhn=0` tắt). Bảng huyện nha `S.bang`; NPC kẹt bình cảnh mà chợ hết vật thì đăng (phí 5 % ngưỡng chìm); người nhận = NPC có vật dư trong túi hoặc thương nhân / thầy lang mua hộ ở chợ trong 3 bước (đòi ×1,2 chi phí); thương lượng: đòi ≤ ngưỡng lấy đòi, ≤ ngưỡng×1,3 lấy trung điểm, quá thì treo tới hạn (4 tháng). Người chơi: mua chợ theo giá kho, đăng tìm, chào → đồng ý / trả giá một lần −15 % / bỏ, mua đan tăng tốc (`S.dan`). Đo 5 hạt×24 tháng: 1118 tin đăng, 19 giao, 2111 lệch giá (cung vật hiếm còn mỏng — tự hái N9d sẽ thêm cung). **Chưa:** đấu giá, thuê / nhờ luyện đan (nghề phụ 127), người chơi nhận tin của NPC.

**N9e đổi hướng (2026-12-16):** không làm binh khí trước; làm đan theo dải + liều / kháng đan + chỉ số NPC thật. Thiết kế + 3 câu hỏi: `the_gioi/130`. Binh khí / rèn tách sau (N9f).

**N9e-1 (2026-12-16) — xong:** `chi_so_npc.js`; chi tiết `the_gioi/130` §8. Bước kế N9e-2 (họ đan, liều / kháng, đan đột phá trong tháng).

**N9e-2 (2026-12-16) — xong:** `dan.js`; chi tiết `the_gioi/130` §9. Bước kế: N9d (tự hái / săn / cướp + đấu giá + thuê luyện đan), N10 (chỉ số NPC theo hành động), rồi N4.

**N9d (2026-12-16) — xong:** `tu_tim.js`; chi tiết `the_gioi/129` §7. Bước kế: N10 (chỉ số NPC theo hành động + N10c–e), rồi N4.

**Soát việc còn lại (2026-12-16):** danh sách và thứ tự mới ở `KE-HOACH-HOM-NAY-2026-12-15.md` mục "SỔ VIỆC CÒN LẠI": V1 (vá N9) → V2 (N8.4) → N10 → N4 → …

**V1 (2026-12-16) — xong:** vá N9 + khôi phục tin người chơi; chi tiết `KE-HOACH-HOM-NAY-2026-12-15.md` mục SỔ VIỆC. Đo 3 hạt×24 tháng: hái 60 / săn 37 / cướp 3 / đấu giá 16 / nhờ luyện 58 / ám sát đi tới đích 15 chuyến; bắt theo truy nã 14, thoát 31. Bước kế: V2 (N8.4) → N10.

**N8.4 / V2 (2026-12-16) — xong:** `demo/he/doan.js`. Người chơi xin vào đoàn khi trò chuyện với NPC đang giữ suất (cần thiện cảm ≥ thân thiện, đúng nấc, đoàn < 4, còn suất) hoặc được bạn tin cậy rủ (ở trong 5 nút; nhận ở cửa bí cảnh hay khi gặp). Đoàn: giữ chung suất; thua ở di tích có đồng đoàn khoẻ bên trong thì 50 % thoát chết; chia vật hai chiều — người chơi giữ vật thì bấm chia, để sang tháng = ăn chặn (thù +30); NPC giữ vật chia / ăn chặn theo `GV.chia` có tính người chơi. Số tạm: ngưỡng thiện cảm, tỉ lệ cứu = `giamThuong`.

**N10 (2026-12-16) — xong.** Người dùng chốt: thầy chọn trò, miễn phí; truyền cho bất kỳ ai, ưu tiên học trò, cùng thế lực, hảo cảm cao; di vật = công pháp + đồ; từ chối trả ơn = mất thân + tiếng xấu (câu hỏi tách loại tiếng xấu để V3 bàn).
- Chỉ số NPC (`chi_so_npc.js`): lưu `p.cs`, tăng theo hành động (luyện võ → hai chỉ số binh khí; tĩnh toạ → SPR, END; làm việc → STR, VIT; hái → PER, AGI); đầy tu vi mà thiếu chỉ số cổng thì ưu tiên hành động rèn đúng chỉ số.
- `truyen_thu.js` (`?tt2=0` tắt): thầy nấc ≥ 5 thu trò (≤ 3), truyền công cho người cùng nút; thầy chết → trò thân nhất giữ bạc + đồ, học một công pháp thiếu. Tự học từ công pháp của thầy giờ cần cùng nút.
- N10d (`nho.js`): mang ơn (n ≥ 10) thì dễ nhận lời ân nhân, làm xong thì hết ơn; từ chối → ân nhân −10 thân, có người chứng kiến thì +5 tiếng xấu.
- Đo 1 hạt × 36 tháng: đột phá 138 (trước 143), chặn vì thiếu chỉ số 209 lượt (trước 0), không ai kẹt sau thêm 30 tháng; thu trò 19, truyền 25 (ngoài phái 12), di vật 2; trả ơn / vong ân chưa xảy ra trong lần đo (lời nhờ hiếm). 3 hạt × 24 tháng không lỗi, tất định, lưu/nạp đạt, 104 KB. Số trong CF là tạm.

**V3 (2026-12-16) — xong** (người dùng chốt theo đề xuất).
- **Tiếng xấu 4 loại** (`tin_npc.js`): `tx = {sat_nhan, bat_nhan, vong_an, gian_tham}` cho NPC và người chơi; `p.tieng` = tổng (hệ cũ vẫn đọc). Nguồn: giết lộ mặt, bắt cóc, cướp, ăn chặn, vong ân; phai 0,5/tháng. Phản ứng chỉ khi đã nghe tin (`TNP.muc`): thầy chọn trò / truyền công, lời nhờ, lập đội, đoàn bí cảnh. Danh vọng giữ nguyên.
- **Tổ đội săn** (`to_doi.js`, `?doisan=0` tắt): vật yêu thú ngang / hơn dải → rủ ≤ 4; NPC gộp theo tháng (sức đội / sức yêu thú); người chơi rủ hoặc được rủ, đánh trận thật, đồng đội hạ nấc yêu thú (≤ 4); người cần lấy trước + bù bạc theo giá chợ; nuốt riêng được; thua → người yếu nhất bị thương / hiếm khi chết, kẻ nhát chạy bị ghi hận. Số tạm trong CF.
- Đo 3 hạt × 24 tháng: lập đội 44, thắng 24, thua 15, chết 1, chia 14, ăn chặn 1, cướp ghi tiếng 8; không lỗi, tất định, lưu/nạp đạt, 104 KB.

**N4 — ĐÃ LÀM (2026-12-16)** `demo/he/sinh_ke.js` (`?sk=0` tắt), `demo/he/gia_goc.js`.
Chốt người dùng: lương theo việc của từng đại cảnh (10/18/32/58/105 mỗi việc, thu nhập tháng ≈ ×15); giá gốc mỗi dải gấp đôi (1k/2k/4k/8k/16k, sửa `gia_tam.json`, áp cả người chơi); 4 mức sống + tâm trạng; linh thực từ đại cảnh 3; đói: liền 2 × đại cảnh tháng thì có thể chết, ăn lại giá × (1 + tháng đói) tối đa 4; tích cốc đan cùng cảnh 3 tháng, thấp 1 bậc 1 tháng, không chồng, chỉ tự uống khi không ăn được, tháng hiệu lực vẫn trừ dù có ăn; đánh bạc / mời rượu / thanh lâu; thuế thấp (gom `S.quy[nút]`); phí tu luyện từ nấc 5. Người chơi cùng luật.
Đo 1 hạt × 60 tháng: bạc / thu nhập tháng p10 1,2 · trung vị 4 · p90 6–7 · p99 12 (trước: trung vị 331 lương việc, tăng mãi); 3 hạt × 24 tháng: chết đói NPC 0, không lỗi, tất định, lưu/nạp đạt, S 146 KB.
Sửa kèm: bộ đếm ngày đói cũ của người chơi trùng tên `S.doi` với đội săn.
Để đợt chỉnh số: đan rẻ đi nhiều nên NPC dùng đan tăng tu dày hơn trước.

**N4b — ĐÃ LÀM (2026-12-16)** `demo/he/ho_ve.js` (`?hv=0`), `demo/he/gop_von.js` (`?von=0`).
Hộ vệ: NPC thật, đi cùng (×1,5 thu nhập tháng của họ, có thể làm kẻ gây sự rút) hoặc ẩn (×3, đánh úp, 80% tới kịp); giao đấu đỡ trước, thua thì người chơi đánh kẻ đã hao sức; hộ vệ có thể bị thương / chết / bỏ đi khi bị nợ / phản bội. NPC giàu cũng thuê (NHO.hoThan coi là người hộ thân). Gắn vào: an_y, truy sát, chặn đường, phục kích. Chưa gắn: cổng chặn, tranh suất bí cảnh, tỉ thí.
Góp vốn: kèo theo nút + tháng; chuyến hàng (lời theo chênh giá kho thật, có thể bị cướp) và khai thác điểm tài nguyên (chia lời 12 tháng, tranh chấp thì hụt, có thể sập). Tăng thiện cảm thế lực. NPC chưa góp vốn. Số tạm.
Gia đinh: để sau, xem sổ việc.

**Tiền trang + việc / tài nguyên có hạn — ĐÃ LÀM (2026-12-16)** `demo/he/tien_trang.js` (`?ttr=0`), `demo/he/viec.js` (`?viec=0`).
Kiểm phân bố: 65 điểm tài nguyên ở 21 nút; dược liệu dải 1–4 (14/9/5/3 nút), yêu thú dải 1/2/3 (5/1/4 nút), không có dải 4–5; 156 NPC ở 19 nút.
Tiền trang (trấn / thành / trung tâm): gửi 0,3 %/tháng, vay ≤ 3 tháng thu nhập lãi 2 % hạn 12 tháng, quá hạn siết rồi truy nã (tiếng gian tham). NPC cùng luật.
Việc: chỗ làm thôn 6 / trấn 9 / thành 12 / phái 7 / trung tâm 14 / khác 5; hết chỗ thu 1/4 và săn / hái đem bán, giành phần, đi nơi khác. Mỗi điểm tài nguyên q×4 lượt / tháng, dùng chung.
Đo 36 tháng: thất nghiệp 6–15 / 156, 317 chuyến săn hái, vay 118 / trả 96 / siết 4 / quỵt 7, không ai chết đói; thôn 28 → 18 người, phái 28 → 32, trung tâm 17 → 22 (chưa tách được phần do định cư có sẵn). Thử siết còn nửa chỗ làm: thất nghiệp 52, săn hái ~1.770 chuyến, chết 4, không chết đói, gần như không ai phải đổi nơi. Tất định, lưu/nạp đạt. Số tạm.

**Chỉnh suất làm + tài nguyên theo số người (2026-12-16, tạm)** `he/viec.js`: suất = dân gốc của nút × tỉ lệ theo loại (0,75–0,9, tối thiểu 3); lượt tài nguyên mỗi điểm = q × 1,5 × dân thế giới / 156. Đo 36 tháng: thất nghiệp 8–13, săn hái ~327 chuyến, không chết đói.
Số liệu quy mô: Đại Dực 29 nút / 156 NPC; bản đủ 210 nút / 748 NPC (4 / nút), một tháng mô phỏng ~0,44 s, NPCS ~1,2 MB.
