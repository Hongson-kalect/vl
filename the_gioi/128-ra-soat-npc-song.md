# 128 — Rà soát hệ "NPC sống" N1–N7b (2026-12-15)

Nguồn: 7 sub-agent đọc tĩnh từng module (bắt cóc `bat_coc.js`; ám sát / thuê / giao tranh `nho.js`; thang thù `hau_qua.js`; báo thù `bao_thu.js`; chữa thương `chua_thuong.js`; di chuyển `di_chuyen.js`; thế lực + sổ sự `the_luc_qh.js`, `su.js`). **Chưa chạy đo, chưa kiểm lại từng dòng** — mục "cần xác nhận" ghi riêng. Yêu cầu người dùng: bàn **loại bỏ trước, thêm sau**.

## Quyết định đã chốt (người dùng, 2026-12-15, "chốt theo đề nghị")
1. **Bắt cóc: giữ** — viết thành mục thiết kế (126 C11b), đổi `p.bc`→`p.bcoc`, con tin không dùng `p.giam` (`p.tin`), bỏ góp từng đợt, bỏ giải cứu trực tiếp (hoặc 1 lần/vụ cùng nút), thêm phép thử bắt trượt ở bước U4.
2. **Tin NPC–NPC lan theo THÁNG** (`SU.MO`/`TH.idx`); TL cũ (ngày) chỉ phục vụ người chơi.
3. **"Người thân": làm sớm** sổ thầy trò + ơn (N10a/b) ngay sau F1/F2 và bộ đo x28; trong lúc chờ giữ tạm `a≥55`.
4. **Giết báo thù chịu luật như giết thường** (kẻ chủ động cũng bị bắt/truy nã; không còn vùng miễn luật).
Các câu riêng từng bước (C10) chốt dần, không chặn F1.
Làm F1→F7 theo 126 §8b; mỗi bước: cờ tắt, thử lưu/nạp + tick đôi, đo bạc, TODO, commit (không push).

## 0. Nhận định chung
- Nhiều module **làm cùng một việc song song, không phối hợp**: `HQ.bao`, `BTH`, `NHO` (đều ra tay / thuê giết); 3 định nghĩa "có y quán"; nhiều chỗ cùng xử lý `giam` / `bt`.
- Phần lớn quyết định là **hệ số tay không có số đo**; vài nhánh **không bao giờ chạy** (hóa trang luôn thắng, chữa sai, chết vì thương, lộ mặt, so/thoa, bắt trượt không tồn tại).
- **Một số số đo trước đó không đáng tin**: bạc (hợp đồng hết hạn tạo tiền, chuộc làm mất tiền), chuỗi sự kiện K2 (gán nguồn sai), tần suất đi lại (lập lại kế hoạch huỷ chuyến), trọng thương (cờ không giữ).
- Quan phủ chỉ là "người có mặt" và "người điều tra"; không tuần tra, không phong toả, truy nã chỉ có hiệu lực ở nút kẻ bị truy, không bắt chủ thuê.

## 1. LỖI (sửa trước; không đổi thiết kế)
| # | Lỗi (theo agent) | Module | Chắc? |
|---|---|---|---|
| L1 | Chuộc ở `bao_thu` coi con tin bắt cóc (`p.giam`) là tù nhân: bạn trả tiền, tiền biến mất, `p.bc` còn nguyên → bị đòi lần nữa | bao_thu, bat_coc | cao |
| L2 | `NHO.het_han` hoàn nửa cọc cho chủ nhưng không trừ người đã nhận → **tạo tiền** | nho | cao |
| L3 | Cờ trọng thương `nang` không giữ: `bt` vẫn bị trừ ở `nhu_cau.js:157`, `chon.js:71` → NPC "nang" đi đấu / ám sát như khoẻ; y quán chữa sai mất tiền + dừng đồng hồ chết | chua_thuong | cao (cần đo) |
| L4 | Nhận diện người đứng đầu bằng regex phân biệt hoa thường: 41/99 thế lực không khớp, nhầm phó / đường chủ → kênh "hai người đứng đầu" chết | the_luc_qh | cao (agent chạy trên dữ liệu) |
| L5 | `NKH.lap` gọi lại giữa tháng mà `dich` ghi `p.di` → chuyến đi bị huỷ; tần suất đi lại sai | di_chuyen / nhu_cau | trung bình (suy từ code) |
| L6 | `bat_coc` ghi `chet` hai lần (`XH.chet` + `SU.ghi` tay) → TLQ trừ 2×, BTH giao 6 mục tiêu | bat_coc | cao |
| L7 | `NHO.nghiNgo` bỏ qua `chu`, đẩy thù +20 lên kẻ thù cũ → thù oan; còn gọi cho án bắt cóc | nho | cao |
| L8 | `HQ`: `return QX(...)` kết thúc `XH.xet` kể cả khi bỏ; `doi` đổi thẳng sang `che` không kiểm điều kiện; `cap` không giảm; `st.tt==='so'` gần như không xảy ra; `hoa` hạn 30 ngày viết cứng; `harmIdx` không đánh dấu đã xử → kiện / bồi thường lặp; `bao()` không kiểm `giam` / `bt` / `vital(Y)` | hau_qua | cao |
| L9 | `NHO.dat`: ứng viên top bị từ chối → trả null, không thử người kế; `pn` coi `d` là xác suất; chủ tự làm (`tu`) gọi `phucKich` một lần rồi không quét lại | nho / hau_qua | cao |
| L10 | `bat_coc`: góp tiền từng đợt bị trừ ngay, không hoàn nếu không đủ | bat_coc | cao |
| L11 | `muu` bị trừ điểm thế lực lúc lên kế hoạch kể cả khi vụ không xảy ra | the_luc_qh / xa_hoi | trung bình |
| L12 | Sổ sự gán `nguon` không kiểm loại / cặp → chuỗi K2 phồng | su | cao |
| L13 | NPC đang bị giam vẫn có thể lập kế hoạch đi (`NKH.lap` không kiểm `giam`) | nhu_cau | **cần xác nhận** |
| L14 | Hợp đồng "đánh" vẫn có thể ra án mạng và vẫn được trả; không mở án | nho | cao |

## 2. LOẠI BỎ / ĐƠN GIẢN HOÁ (đề xuất)
**Hợp nhất ra tay:** một cổng duy nhất (`HQ.bao` / `HQ.can`) quyết định ra tay (đánh, sinh tử, ám sát, giết, báo thù, giải cứu); `BTH` chỉ **tạo mục tiêu + đi tìm + tu luyện chờ**, không tự `NHO.gt`/`NHO.dat`. `NHO` chỉ còn là kênh thực thi (thuê / giao tranh). Một bảng hậu quả pháp luật dùng chung (kẻ chủ động cũng bị bắt, kẻ báo thù không miễn luật).

- **HQ:** bỏ nấc `so` (gộp vào `lanh` + điểm nền), gộp `thoa` vào `hoa`; `tra` chỉ tăng `cap` khi `bao` thực sự ra tay; `cap` hồi theo thời gian; dọn biến chết (`CF.chet`, `nghiaGiam`, `chung`, dòng `cap = cap`).
- **NHO:** gộp "nhờ bạn" vào "trả phí"; tắt "treo bảng" tới khi có nhiều nút có bảng; bỏ nhánh `an=false` trong `danhGia` (21 ca thay 42); chọn một trong `maiPhuc` / nạn nhân phản đòn hiệp 1; bùa thoát thân hoặc chắc thoát hoặc bỏ; cấm `giet` trong hợp đồng "đánh".
- **BTH:** bỏ chuộc (chuộc thuộc nha môn / bắt cóc), bỏ nhánh thuê, bỏ `K.lanh` ép, bỏ +25 / −20; "người thân" dùng quan hệ thật (thầy trò, đồng môn, kết nghĩa, thương gia đình) thay `a ≥ 55`.
- **BCO:** bỏ góp từng đợt; bỏ giải cứu trực tiếp (hoặc 1 lần / vụ, cùng nút); bỏ +12 thù cho mọi nhân chứng; gộp theo dõi + `bcMuc` + `bcLan` thành một bước; `nghiCho` 6 → 9–12 tháng.
- **CTH:** bỏ nhánh "chữa sai"; 3 mức kết quả → 2 (khỏi / giảm bậc); **một nguồn sự thật** (`nang` hoặc `bt`, không cả hai); một hàm "có y quán" dùng chung; bỏ tự tăng `nang` theo `nangT`; bỏ tải 3 người / tháng nếu K3 đạt.
- **DCH:** bỏ lý do `du` (nhiễu); gộp các lý do `w:99` vào bảng ưu tiên khai báo rõ (sống sót > chữa thương > lánh > báo thù > hợp đồng > nhu cầu thường); bỏ `bang` / `chua` làm chuyến riêng (hệ ngoài tự cho đích); định cư theo 3 yếu tố thật (nơi học, chợ, bạn − thù), bỏ regex xấp xỉ `RE.cp / luyen`.
- **TLQ:** bỏ kênh "tranh chấp theo lĩnh vực"; rút `CF.su` còn vài loại thật sự (chet, muu, ket_nghia, giup); thay kênh bond hai người đứng đầu bằng **quan hệ gán trực tiếp hai người đứng đầu** (nền từ dữ liệu) + **tranh chấp tài nguyên thật** (mỏ / thương tuyến x08–x09), như người dùng đã chốt.

## 3. CẦN THÊM (tối thiểu, sau khi sửa + loại bỏ)
1. **Hậu quả pháp luật thống nhất** cho mọi đường ra tay; quan phủ thật: truy nã lan theo nút, bắt cả chủ thuê khi bị khai, mở án cho hợp đồng "đánh", NPC bị giam không đi (cổng chặn / giam áp cho NPC, chốt ở the_gioi/94 §10).
2. **Phản ứng bên bị hại**: nạn nhân sống sót biết đề phòng; người thân có đường hoà giải / thương lượng / thuê / báo quan thay vì chỉ góp tiền (đã nêu ở `bat_coc`: mô hình sợ hãi liên tục, có giá trị âm = mồi).
3. **Thế lực phản ứng thật** (trả đũa khi thành viên bị giết / bắt cóc; `HQ.can` đối xứng phía điểm âm; `hq_*` có trong `TLQ.CF.su`).

## 4. Đề xuất thứ tự làm
1. **Đợt 1 — sửa lỗi L1–L14** (không đổi thiết kế), rồi **đo lại mốc** (24 tháng × 3 hạt + một lần 60 tháng) để biết số thật: bạc, chết, chuỗi, tần suất đi lại, số ca `nang`.
2. **Đợt 2 — hợp nhất / loại bỏ** theo §2, mỗi module đo lại.
3. **Đợt 3 — thêm** theo §3 (sau khi người dùng duyệt).
Chưa làm N8 tiếp cho tới khi xong đợt 1–2.

## 5. Cần xác nhận bằng đo trước khi tin
- L3 (cờ `nang`): đo số NPC có `nang>0` nhưng `bt==0` mỗi tháng.
- L5 (huỷ chuyến): so số chuyến bắt đầu / tới nơi.
- L13 (giam vẫn đi).
- `HQ.tb` / tỉ lệ `bao_*`: `tra` có chiếm đa số, `cap` có bão hoà 5 không.

---
# Phụ lục A (2026-12-15, đợt 2 rà soát: tin lan, ma trận hệ quả, nguyên nhân, hệ cũ)
Nguồn: 4 sub-agent đọc tĩnh. Chưa đo.

## A1. Lỗi thêm (nối tiếp L1–L14)
| # | Lỗi | Chắc? |
|---|---|---|
| L15 | **Hàm `f` nằm trong `S.nho.an.ds[].manh`** → mất khi lưu/nạp ván và khi `TG.khoiPhuc` (JSON); `NHO.dieuTra` gọi `nx.f()` → TypeError với mọi án mở. Lỗi nặng nhất. Sửa: lưu manh theo tên, dựng `f` từ bảng lúc chạy | cao |
| L16 | **Tick tháng `tT` trong closure** (TLQ, NHO, CTH, BTH, BCO) không nằm trong S → sau `TG.khoiPhuc` chạy lại tháng cũ, `nangT++` và hồi điểm TLQ tăng đôi mỗi lần mô phỏng. Sửa: lưu vào S như `S.hq.thang` | cao |
| L17 | **`p.bc` đụng `bi_canh.js`** (id bí cảnh dạng chuỗi vs object bắt cóc) → NPC theo bí cảnh không bị bắt, con tin có bc object làm hỏng `theoDuoi` | cao |
| L18 | **`p.giam` ba nghĩa** (tù nha môn, con tin, nhiem_vu 'bat') → nhiệm vụ truy bắt tự kết khi X bị bắt cóc; kế vị/`truy_sat` coi con tin là tù | cao |
| L19 | `?cth=0` vẫn để `CTH.thuong` đặt `nang` → kẹt vĩnh viễn; `?nho=0` không tắt `NHO.gt/moAn`; `?dich=0` làm `hd` treo | cao |
| L20 | Nhật ký "bắt giao nha môn" dù `XH.bat` có thể trả false; giết con tin / ám sát / giết sinh tử **không trừ đạo tâm** | cao |
| L21 | `TLQ.CF.su` thiếu bat_coc, am_sat_giu, sinh_tu, danh_up, lo_chu, hq_*; ám sát thuê tính cho thế lực sát thủ, không phải chủ thuê | cao |
| L22 | Ám sát kín: thủ phạm bị truy nã nhưng người thân nạn nhân không có thù, sổ sự a=null nên báo thù bỏ qua; nạn nhân sống sót không thù kẻ ra tay/chủ thuê | cao |
| L23 | Giao tranh `giet` với người đứng đầu rơi nhánh không làm gì; hợp đồng hết hạn hoàn 50% nhưng đích chết do người khác không hoàn (không đồng nhất) | trung bình |
| L24 | Hai đường ám sát/thách đấu song song: `XH.muu/raTay` (cũ) vs `HQ.bao amSat` + `NHO`; hai đường truy nã (`truyNa` vs `toiNV`); hai đường trận (`danh()` vs `NHO.gt`) | cao |
| L25 | `S.su`, `S.hq.p`, `S.nho.an.ds`, `p.lich` tăng không giới hạn; cache module `DCH.goc` không reset khi ván mới | trung bình |

## A2. Hệ tin lan (tin_lan.js) — kết luận
- TL chỉ phục vụ **người chơi** (có méo/trễ); NPC–NPC không có kênh tin. Sự kiện mới không vụ nào gọi `TL.tao`. NPC biết sự thật vì code cho biết ("thượng đế"): `XH.chet` +40 thù cho mọi NPC có quan hệ ở bất kỳ đâu; `nghiNgo` quét toàn dân; `khai`; BTH đọc SU toàn cục; truy nã bắt khi có quan cùng nút mà quan chưa nghe tin.
- Không có danh tiếng NPC (kẻ giết 10 người chỉ bị từng cặp thù dè chừng).
- TL chạy theo **ngày**, NPC sống theo **tháng** → muốn nối phải chọn một đơn vị.

## A3. Nguyên nhân hành động — kết luận
- `p.mt` (126 §3) **chưa từng được code**; mỗi module một kiểu mục tiêu (`bm`, `bcMuc/bcTien/theo/bcLan/bcT`, `hd`, `nang/nangT/chuaDen`, `di`, `lanh`, `S.hq.p`, `D.muu`).
- Thù phai ~18/tháng → 100 về 0 trong ~5,5 tháng; chỗ dồn duy nhất = `cap` HQ và `bm` 24 tháng. Thù do chết +45 cộng BTH +25 cộng thang HQ → ba hệ cùng kích một cặp.
- Bắt cóc **không có gốc trong 75/76/126** (chỉ do người dùng yêu cầu thử). Người nhận hợp đồng và trộm không đọc nhu cầu `ngheo` của NKH. Chuyến `bang` w:99 đè nhu cầu.
- Sổ sự không có trường `ly` chuẩn → `nghiNgo`/án không truy được động cơ.

## A4. Ma trận hệ quả: ô thiếu quan trọng (đã gộp vào L21–L23) và CỐ TÌNH KHÔNG LÀM
Không làm: bộ đếm dân riêng; nhóm trả thù cho đồng bọn kẻ ra tay; cột chứng kiến cho trộm/thách đấu; tin lan cho mọi vụ (chỉ chết + bắt cóc có người đứng đầu); quan hệ thế lực chủ thuê (chỉ khi lộ).

## A5. Đề xuất điều chỉnh thứ tự làm (thay §4)
**Đợt 1a — sửa lỗi chắc chắn, không đổi thiết kế:** L15, L16, L17+L18 (tách bắt cóc khỏi `giam`/`bc`), L1, L2, L6, L7, L10, L19, L20, L9; xong đo mốc.
**Đợt 1b — cần đo trước khi sửa:** L3, L5, L13, tỉ lệ `bao_*`.
**Đợt 2 — hợp nhất (người dùng duyệt từng mục):**
 1. Một cổng "đích đã có kế hoạch giết" (`T.nham`) cho XH.muu / HQ.bao / BTH; bỏ ám sát cũ XH.muu, giữ đường qua NHO.
 2. BTH chỉ tạo mục tiêu + đi tìm + tu luyện chờ; bỏ chuộc, thuê, ép lánh, +25/−20.
 3. Một nguồn `nang`/`bt`; một hàm "có y quán"; bỏ nhánh chữa sai.
 4. Bắt cóc: **hoặc** bỏ, **hoặc** viết gốc thiết kế (126 C11b), đổi `p.bc`→`p.bcoc`, bỏ góp từng đợt, bỏ giải cứu trực tiếp.
 5. DCH bảng ưu tiên khai báo, bỏ `du`, `bang` w:99 → thường.
 6. TLQ: sửa nhận diện người đứng đầu (data `cap===1`), rút `CF.su`, thêm các loại sự kiện còn thiếu.
**Đợt 3 — thêm (tối thiểu):** `p.mt` tối giản + `ly` chuẩn trong SU; tiếng xấu `p.tieng` (1 số) đọc ở `HQ.can`; tin lan chỉ cho giết lộ mặt + bắt cóc (thay +40 thượng đế, truy nã theo tin); hậu quả pháp luật thống nhất; nạn nhân sống sót có thù/đề phòng.

---
# Phụ lục B (2026-12-15): hổng chi tiết → bước sửa → nối vào N4, N8–N16

## B0. Trả lời: các bước tiếp theo đã phân tích sâu chưa?
**Chưa.** 14+11 lỗi ở trên chỉ rà các bước ĐÃ làm (N1–N7b). Các bước N4, N8, N9, N10, N11, N12, N13, N15, N14, N16 trong the_gioi/126 §8 mới có **một dòng bảng** (việc, file, tiêu chí), chưa có sub-agent nào đọc để kiểm: (a) phụ thuộc vào lỗi nào, (b) trùng hệ cũ nào, (c) hệ quả (chứng kiến/tin/thế lực/nguyên nhân) theo ma trận A4, (d) cái gì nên bỏ. §15 (thế lực xí chỗ theo lưu lượng + tiêu thụ vật phẩm) mới là thiết kế, chưa vào lộ trình. Phần B4 dưới đây là **đánh giá sơ bộ từ đọc bảng**, không phải phân tích sâu; mỗi bước phải qua cổng "phân tích trước" (B3) trước khi code.

## B1. Hổng, nhóm theo gốc (để sửa một lần cho cả nhóm)
| Nhóm | Hổng gốc | Lỗi liên quan | Ảnh hưởng tới bước sau |
|---|---|---|---|
| G-LUU | Dữ liệu lưu/nạp: hàm trong `S`, tick tháng trong closure, tăng không giới hạn, cache module | L15, L16, L25 | Mọi bước sau dựa `TG.chụp/khôi phục` (mô phỏng, đo N13) → số đo sai |
| G-TRUONG | Trường trùng nghĩa: `giam` ×3, `bc`, `nang`/`bt`, `lanh` 4 nơi, `truyNa`/`toiNV` | L17, L18, L19 | N8–N12 đều thêm trường mới → phải có quy ước trước (`p.mt`) |
| G-TIEN | Bạc sinh/mất sai: hợp đồng hết hạn, chuộc, góp đợt, thù lao | L1, L2, L10, L23 | N4 (chậu tiêu), N9 (cho đồ), K7 (bạc ổn) đo sai |
| G-SU | Sổ sự: ghi đôi, gán `nguon` sai, thiếu `ly`, TLQ không nghe loại mới | L6, L12, L21 | K2 (chuỗi), N12 (thế lực trả đũa) cần sổ đúng |
| G-LUAT | Hậu quả pháp luật không đối xứng; truy nã chỉ ở nút; NPC bị giam đi; nhật ký nói dối | L8, L13, L14, L20, L22 | N11 (tranh chức), N12 cần nha môn/thế lực thật |
| G-BIET | Thượng đế: +40 thù toàn cục, nghiNgo, khai, truy nã không cần tin; không có tiếng xấu | L7, A2 | N8 (đoàn), N10 (trả ơn), N12 cần "ai biết gì" |
| G-NGUYEN | Nhiều đường cùng kích một cặp (XH.muu/HQ.bao/BTH; thù 3 hệ); `p.mt` chưa có; hành động không đọc nhu cầu | L24, A3 | N5 khung bảng nhờ chưa thực sự có; N8–N10 cần mục tiêu thống nhất |
| G-DONGHO | Ghép với hệ cũ: đạo tâm/mị lực/thanh danh không móc; KTE giá cố định bị bỏ qua; `p.vat` hệ thứ ba | L20, A1 | N9 (vật phẩm đột phá) buộc phải dùng KTE/hanh_trang |
| G-DO | Số đo/hệ số tay chưa kiểm; nhánh không chạy | L3, L5, L13, §5 | N13 cần mốc đúng |

## B2. Bước sửa (mỗi bước nhỏ, kiểm được, commit riêng; chưa làm)
**Đợt 1a — sửa chắc chắn, không đổi thiết kế**
- **F1 Lưu/nạp (G-LUU):** `manh` lưu theo tên + dựng `f` từ bảng khi chạy; chuyển `tT` các module vào `S` (`S.tlqh.t`, `S.nho.t`, `S.cth.t`, `S.bth.t`, `S.bco.t`); reset cache `DCH.goc` khi ván mới. Kiểm: lưu → nạp giữa lúc có án mở, không TypeError; chụp/khôi phục 3 lần liền không đổi `nangT`/điểm TLQ.
- **F2 Tách trường bắt cóc (G-TRUONG):** `p.bc`→`p.bcoc`; con tin không dùng `p.giam` (dùng `p.tin={ke,han}`), BTH/nhiem_vu/vong_doi/truy_sat không thấy con tin là tù. Kiểm: NPC theo bí cảnh vẫn bị bắt được; BTH không chuộc con tin.
- **F3 Bạc (G-TIEN):** `het_han` trừ người nhận hoặc bỏ hoàn; bỏ góp từng đợt (đủ cả mới trừ); chuộc nha môn chuyển bạc vào quỹ nha môn (hoặc bỏ). Kiểm: tổng bạc toàn dân 24 tháng chỉ đổi do nguồn/chìm đã khai.
- **F4 Sổ sự (G-SU):** bỏ `SU.ghi('chet')` thừa ở bat_coc; `SU.nguon` kiểm loại + cùng cặp; thêm loại mới vào `TLQ.CF.su`. Kiểm: chuỗi ≥3 đo lại (số sẽ giảm, đó là đúng).
- **F5 Pháp luật tối thiểu (G-LUAT):** nhật ký "bắt" chỉ ghi khi `XH.bat` true; NPC `giam` không lập chuyến; `?cth=0` làm `CTH.thuong` no-op, `?dich=0`/`?nho=0` tắt sạch. (Đạo tâm khi giết: chốt ở F7.)
- **F6 Thù oan + nhận diện (G-BIET/TLQ):** `nghiNgo` dùng `c.chu`/manh mối, không quét toàn dân; nhận diện người đứng đầu theo `cap===1` trong dữ liệu; `muu` không trừ điểm thế lực khi huỷ.
- **F7 Vặt trọng thương:** (sau khi đo L3) một nguồn `nang`/`bt`; cờ có hiệu lực chặn đi đấu/ám sát.
Sau F1–F7: **đo mốc lại** (24 tháng × 3 hạt + 60 tháng ×1), ghi vào 126; so với mốc cũ để biết số nào trước kia giả.

**Đợt 1b — đo rồi mới quyết:** L3, L5 (chuyến bị huỷ), L13, `HQ.tb` (tỉ lệ `tra`, cap bão hoà), tần suất bắt cóc (≈1/tháng).

**Đợt 2 — hợp nhất (người dùng duyệt từng mục)**
- **U1 Cổng đích** `T.nham={chu,loai,han}`: XH.muu / HQ.bao amSat / BTH thuê dùng chung; bỏ ám sát cũ `XH.muu→raTay`.
- **U2 `p.mt` tối giản** `{loai,tieu,han,ly}` thay `bm/bcMuc/hd/di…` từng bước (BTH trước, rồi BCO, CTH).
- **U3 BTH:** chỉ tạo mục tiêu + đi tìm + chờ; ra tay đi qua `HQ.bao`; bỏ chuộc/thuê/ép lánh/+25/−20.
- **U4 Bắt cóc: quyết định giữ hay bỏ** (xem hỏi người dùng); nếu giữ: viết 126 C11b, thêm phép thử bắt trượt, gắn nơi giữ với nút.
- **U5 HQ rút gọn:** bỏ nấc `so`, gộp `thoa`→`hoa`, `tra` chỉ cộng cap khi ra tay, cap hồi theo thời gian, guard `giam/bt/vital` trong `bao()`, đánh dấu vụ đã xử (`nha`, `boi`).
- **U6 DCH:** bảng ưu tiên khai báo, bỏ `du`, `bang` w:99→thường, `NKH.lap` thuần (không ghi `p.di` giữa tháng).
- **U7 TLQ:** thu `CF.su`, gán trực tiếp quan hệ hai người đứng đầu (nền dữ liệu), tranh chấp tài nguyên thật (x08/x09).

**Đợt 3 — thêm tối thiểu**
- **A1** `ly` chuẩn trong `SU.ghi`; **A2** `p.tieng` (1 số) đọc ở `HQ.can`; **A3** tin lan chỉ cho giết lộ mặt + bắt cóc (thay +40 thượng đế; truy nã theo tin; chốt đơn vị: tin NPC lan theo **tháng**); **A4** hậu quả pháp luật thống nhất + nạn nhân sống sót có thù/đề phòng; **A5** đạo tâm khi giết (qua `XH.chet`); **A6** nhu cầu `ngheo` → `timViec`/trộm.

## B3. Cổng "phân tích trước" cho mọi bước tiếp theo (rút từ sai sót lần này)
Trước khi code mỗi bước N: giao sub-agent đọc (song song, ≤700 từ mỗi báo cáo) theo 5 mặt: (1) **dòng chảy + nguyên nhân** (kích bởi gì, có khớp 75/76/126); (2) **hệ quả ma trận** 12 cột (A4) gồm chứng kiến, người thân, nha môn, thế lực, tin, kinh tế, dân số; (3) **tin/ai biết gì** (có thượng đế không); (4) **trùng/đụng hệ cũ + lưu nạp** (trường mới, hàm trong S, cờ tắt); (5) **loại bỏ/gộp trước, thêm tối đa 3**. Rồi người dùng duyệt, sau đó mới code; mỗi bước kèm: lưu/nạp thử, cờ `?x=0` tắt sạch, đo bạc.

## B4. Các bước tiếp theo — đánh giá SƠ BỘ (chưa phân tích sâu), phụ thuộc, cần hỏi
| Bước | Chặn bởi | Hổng dự đoán (từ bảng, chưa kiểm) | Việc phân tích cần làm |
|---|---|---|---|
| **N4** chậu tiêu sinh hoạt | F3 (bạc), K7; sau Q5 | Bạc sinh/mất sai thì chậu tiêu cân sai; trùng `nhu_cau` ăn ở? | Đo dòng bạc sau F3 trước; agent kinh tế: nguồn/chìm hiện có, KTE |
| **N8** đoàn + chia phần + bí cảnh theo đoàn | F2 (`bc`), U2 (`p.mt`), G-BIET | Đụng `bi_canh.js` (`p.bc`); chia phần = bạc/đồ → tiền; thù trong đoàn; đoàn tách theo thế lực? | 5 mặt B3; đọc `bi_canh.js`, `co_duyen.js`; nhóm là thực thể mới → lưu/nạp |
| **N9** hộ đạo, cho đồ đột phá, kiếm đồ cho người yếu (sau Q2) | G-DONGHO (KTE/hanh_trang), `p.vat` thứ ba | NPC chưa có kho/giá vật → phải nối `KTE.giaVat`, `hanh_trang`; đột phá `npc_hq.js` | Agent vật phẩm + kinh tế; hỏi Q2 |
| **N10** truyền thụ + trả ơn + gia phả | G-BIET (tin), U2, quan hệ "thân" thật | "Người thân" hiện = `a≥55`; cần thầy trò/đồng môn/gia phả thật; trả ơn đòi biết ai giúp ai | Agent quan hệ/gia phả; `vong_doi.js` |
| **N11** tranh chức (`p.ut`) (sau Q3) | F6 (đầu thế lực), U7, G-LUAT | Nhận diện người đứng đầu đang sai; hậu quả pháp luật; kế vị dùng `giam` | Agent `vong_doi`, `the_luc_cv`; hỏi Q3 |
| **N12** thế lực trả đũa | F4, U7, A2–A3 (tin, tiếng), TLQ yếu | TLQ ≈ điểm trang trí, chưa gây hành vi; thiếu nạn nhân → thế lực | Agent thế lực + hệ quả cột 7–8; thiết kế hành vi cấp thế lực (§15) |
| **N13** đo bền 60 tháng ×560 NPC | Đợt 1a–2, F1 (mô phỏng tick đôi) | Mốc cũ không đáng tin; dân số/ms | Chạy sau đợt 2; bộ đo thêm bạc, `nang`, án mở |
| **N15 / §15** thế lực xí chỗ + tiêu thụ vật phẩm | N4, N9, KTE | Mới là thiết kế; chưa vào lộ trình | Đọc §15, đánh giá sau N4/N9 |
| **N14** móc người chơi (bảng nhờ, quán) | cổng chặn NPC (94 §10), TL | `TL` chỉ cho người chơi sẵn | Bàn thiết kế trước |
| **N16** (xem 126 §8) | — | chưa mở đọc | — |

## B5. Thứ tự đề xuất
F1 → F2 → F3 → F4 → F5 → F6 → (đo 1b) → F7 → **đo mốc lại** → U1–U7 (từng mục, duyệt) → A1–A6 → *cổng B3 cho N4* → N4 → *cổng B3* → N8 → N9 → N10 → N11 → N12 → N13 → §15 → N14. Không đi N8 trở đi khi F1–F6 chưa xong.

## B6. Hỏi người dùng
1. **Bắt cóc (U4):** giữ (viết thiết kế C11b + sửa) hay bỏ hẳn?
2. Tin NPC–NPC lan theo **tháng** (đề nghị) hay ngày?
3. "Người thân" (báo thù/chuộc/góp tiền): giữ `a≥55` tạm tới N10 (gia phả) hay làm quan hệ thật trước?
4. Giết báo thù có chịu luật như giết thường (đề nghị: có) không?

---
# Phụ lục C (2026-12-15): phân tích sâu các bước sau — N4, N8, N9, N10, N11, N12, N13–N16
Nguồn: 7 sub-agent đọc tĩnh, 5 mặt (nguyên nhân, ma trận hệ quả, tin, trùng hệ cũ + lưu/nạp, loại bỏ trước thêm sau). Chưa đo. Mọi số "ước" suy từ code/dữ liệu.

## C0. Phát hiện chung
1. **Không bước nào làm được khi F1–F6 chưa xong** (lưu/nạp, tách `bc`/`giam`, bạc, sổ sự, nhận diện người đứng đầu).
2. **Thiếu nền chung 5 thứ** mà gần như mọi bước cần: (a) "người thân thật" (thầy trò/kết nghĩa/ơn) thay `a≥55`; (b) `p.mt` mục tiêu thống nhất; (c) tin NPC–NPC (tháng); (d) kho đồ + giá cho NPC (`p.tui` + `KTE`); (e) nhận diện "đầu thế lực" một nguồn.
3. **Thứ tự cũ (N4→N8→N9→N10→N11→N12) cần đổi** vì N10a/b (ơn + sổ thầy trò) cấp dữ liệu cho báo thù/chữa/cho đồ/đoàn; bộ đo x28 phải có TRƯỚC mọi bước sau.
4. **Tên bước rối:** N16 không có dòng trong bảng; N15 có 3 nghĩa. Đề xuất: **N15 = tầng NPC nông + chạy ngầm (hiệu năng), N16 = thế lực xí chỗ (§15).**

## C1. N13 → làm sớm: bộ đo x28 (K1–K12)
- `do_npc.js` (40 dòng) thiếu: tỉ lệ từng loại (K1), `S.su` ring 3000 làm K2 cắt đuôi ở 560×60 tháng, K3/K9–K11 không đo, bạc theo nguồn/chìm, chết/năm, kiểm tất định, kiểm lưu/nạp (JSON round-trip giữa lúc có án), kiểm tick đôi (khôi phục 3 lần không đổi), `nang>0&&bt==0` (L3), án mở (L25), `giam` đa nghĩa (L18), **K12 = kích thước save** (24 tháng/516 NPC = 1469 KB → 60 tháng có thể chạm 5 MB localStorage). Không cố định làng theo hạt.
- 560 NPC chỉ có qua `?dd=1&nx≈4,3` ("bản thường không dd" bỏ). Hiệu năng: nay 112–149 ms/~200 NPC; ngoại suy 560 ≈ 450–700 ms (chưa đo) so ngân sách 200. Hàm O(N) mỗi lần gọi: `NHO.dat` (không `break` khi >60), `phucKich/danhGia` (lọc lại NPCS), `trungGian`, `thuN`, `nghiNgo`, `baoTruyNa`, TLQ quét tháng; `S.su` `splice` O(3000).
- Bước: **N13a** x28 node/headless, hạt+làng cố định, 24 tháng ×3 hạt; **N13b** kiểm lưu/nạp + tick đôi + tất định (sau F1); **N13c** 60 tháng ×560 NPC, ghi ms theo hàm, bộ đếm cuộc gọi, lấy mẫu cặp.
- Hỏi: N15/N16 chốt tên; đo ở `?dd=1&nx=4.34`; chấp nhận >200 ms nếu bật tầng nông?

## C2. N4 chậu tiêu sinh hoạt NPC
- **Hiện:** NPC không có ăn ở (chỉ người chơi, `sinh_hoat.js`); không thuế/quỹ thế lực/giá nút cho NPC; KTE chỉ cho người chơi; mỏ/kho/thương đoàn chưa vào game; `S.cau/luuLuong/tieuThu` chưa có. Q5 chưa chốt.
- **Hổng nặng:** nhu cầu `ngheo` đã lệch — ngưỡng 96 lương, `bacDau` 20 lương → NPC mới sinh đã nghèo ≈0,8, bị đẩy `lam_viec`; chậu tiêu mà không dịch ngưỡng → mọi NPC "nghèo", ngược chốt "NPC nhanh hơn". Sao chép công thức người chơi ≈ 45–60 lương/tháng > thu tối đa ≈ 96. Đơn vị K7 (tháng-lương) ≠ `ngheoGio` (lương).
- **Hệ quả:** nạn nhân/kẻ ra tay: túng chưa kích trộm/hợp đồng; thế lực: không quỹ; dân số: hết bạc không hậu quả; tin/chứng kiến/đồng bọn: KHÔNG CẦN.
- **Bỏ/gộp:** bỏ tiêu thụ vật phẩm khỏi N4 bản đầu; gộp chi `di_cho` vào chậu tiêu; hoãn §15.
- **Thêm ≤3:** chậu tiêu tháng (ở nhà ×0,5, sàn 0, cờ `tung`); một hậu quả túng (tăng `lam_viec`, tăng xác suất hợp đồng/trộm); bộ đếm cầu nút nhẹ (chỉ đo).
- **Bước:** N4.0 đo nền dòng bạc → N4.1 sửa tiền (F3) → N4.2 chỉnh ngưỡng nghèo + `bacDau` → N4.3 chậu tiêu (cờ `?an=0`; tick `p.anT` trong NPC, nhân F ở `tang_npc`) → N4.4 hậu quả túng → N4.5 đo "nóng" nút quyết §15. K7: bạc/lương ∈ [3,30] sau 60 tháng.
- **Hỏi:** Q5 (≤35 % lương?); hết bạc chỉ "túng" hay có đói/rời nút/chết; đơn vị K7; nấc cao tiêu nhiều hơn?; §15 chỉ cho người chơi thấy hay thế lực đổi quan hệ?; thuế nha môn vào bản đầu?

## C3. N8 đoàn (C5 + C7)
- **Hiện:** chưa có đoàn. `S.nho.ds` một chủ–một người nhận; bí cảnh/cơ duyên solo (`S.co_chu` một `npc`); vật độc nhất thuộc người đổ xúc xắc đầu tiên; đóng cửa ai kẹt chết, không hệ quả cho người đi cùng; suất = mảng id, có "suất ma".
- **Phát hiện:** phản bội trong đoàn gần như miễn phí: `bcv_` đã `biet=[chu]+b.ra`, kẻ `tham` ở nút kề tự có mục tiêu `tranh_doat` → chỉ cần chặn đúng chỗ. **Không dùng `XH.chet` cho phản bội** (+40 thượng đế, L6/L21). Không đặt tên trường `bc` (L17).
- **Bỏ/gộp:** bỏ C5 ngoài hiểm (săn, áp tiêu, đòi nợ, đoàn báo thù → N12); bỏ đoàn cho cơ duyên; bỏ đường nhờ qua NHO (L2, L9, L10) — rủ qua quan hệ trực tiếp.
- **Thêm ≤3:** `S.doan={t,n,ds}` + `p.doan` (≤4 người, đóng xoá sau 3 tháng); chia vật độc nhất bằng người giữ bù bạc (chuyển, không sinh tiền), kẻ tham không trả → thù trong đoàn; một dòng sổ sự/đoàn, `biet`=thành viên.
- **Bước:** N8.0 đo (sau F1/F2: NPC có suất thật? kế hoạch tháng kéo về nhà trước `mo_cua`? ngày đóng cửa trượt khi bước tháng?) → N8.1 `he/doan.js` (`?doan=0`) → N8.2 nối bí cảnh (giữ/trả suất, dọn suất ma) → N8.3 chia vật + thù. Tiêu chí: C7 ≥ 3, K5 ≥ 3 cặp thù trong thế lực, đoàn ≤15 % NPC, bạc chỉ đổi do nguồn/chìm.
- **Hỏi:** có người chơi trong đoàn (→N14)?; đoàn tan khi vật độc nhất ra đời?; bỏ cơ duyên ổn không?; chia = bù bạc theo giá hay chỉ ghi thù/ơn?; giữ suất cho đoàn có đẩy NPC lẻ không?

## C4. N9 hộ đạo / cho đồ / kiếm đồ
- **Hiện:** nhu cầu `chuan_bi_dot_pha`, `truyen_thua`, `nang_do` chỉ có trong tài liệu. Đột phá NPC chỉ cần `td` đủ + chờ; điều kiện nấc bỏ (`boDk`); `dan` không vào `tiLeChung`. NPC thuộc thế lực đã +0,1 "hộ pháp" miễn phí (`p.k`). Vật hỗ trợ: 28 món, tối đa 2 × +0,15 = +0,30; nấc ≥12 nền ≈0,2–0,3 → gần nhân đôi tỉ lệ (rủi ro K7 chính). NPC chết: `p.tui/bau` biến mất. Ba hệ vật (`p.tui+bau`, `p.vat`, `S.tui+HTR`) + hai công thức giá (`DP.giaMua` dùng `S.nac` người chơi; `KTE.giaVat` trả 0 cho đan đột phá).
- **Hệ quả:** hỏng đột phá cho `bt` 3–7 → có thể sinh `nang` (L3); vật đã dùng phải mất kể cả hỏng (NPC chưa); vật "đang mang/cho" không bị cướp (chưa trạng thái).
- **Tin:** quét NPCS lọc `DP.du` = thượng đế; chỉ đọc qua REL/thế lực/cùng nút; vật quý dùng kênh `TL.tao` sẵn.
- **Bỏ/gộp:** gộp "hộ pháp" thành một hàm đọc thật (thầy/thế lực/bond cùng nút hơn ≥2 nấc); không thêm hành động đi canh; hoãn C3 sau N8/N10, bỏ đăng bảng; dùng duy nhất `p.tui`; dùng `doiVat` chuyển đồ.
- **Thêm ≤3:** nhu cầu `chuan_bi_dot_pha`; truyền `dan` vào `tiLeChung` + trừ vật khi thử (hộ pháp thật); `SU.ghi('cho_do'/'dot_pha')` + ơn, tin chỉ người liên quan.
- **Bước:** N9a giá + kho (tham số hoá `giaMua`, nhu cầu, mua bằng bạc) → N9b tiêu vật khi đột phá (đo K7 phân bố nấc) → N9c cho đồ qua `p.tui` (≥5 chuỗi, không tạo đồ) → N9d hộ pháp thật.
- **Hỏi (Q2 đã "Có", thiếu mức):** nguồn đan NPC: mua vô hạn / `p.tui` hữu hạn / theo `dan_duoc` ở nút?; NPC có +0,30 như người chơi hay hạ hệ số?; bỏ hay giữ hộ pháp `p.k`?; đồ NPC chết → di vật?; "người thân" dùng `a≥55` tạm?; tin theo tháng?

## C5. N10 truyền thụ / trả ơn / gia phả
- **Hiện:** thầy trò = nhãn REL đối xứng, gieo tĩnh một chỗ (`demo.js:113`, ~9 cặp/28 nút), không bao giờ mất, không biết ai là thầy; đồng môn = cùng `p.k`; không gia đình; **`o.n` chưa tồn tại**, "ơn" = +15 hảo cảm rải 4 nơi (chữa, chuộc, nhờ bạn, giải cứu), hảo cảm phai nên ơn bốc hơi. Truyền thụ đã "nửa có": `NHQ.nguon` trò học công pháp thầy không cần thầy đồng ý/cùng nút/ghi sổ. Di vật: chưa có chỗ chứa.
- **Hệ quả:** thầy bị giết nhưng trò không có thù riêng (chỉ qua `a≥55`); vong ơn chưa có `p.tieng`.
- **Bỏ/gộp:** bỏ khối `demo.js:213`; gom các +15 thành một hàm `NHO.on`; gộp `NHQ.nguon` vào C8 (chỉ học khi đã nhận đệ tử, cùng nút, thầy đồng ý); bỏ REL `thay_tro` gieo tĩnh (→ `S.thay`); hoãn gia phả.
- **Thêm ≤3:** `S.thay[tro]={thay,ngay,hoc,on}` (thầy ≤3 trò); `o.n` ≥0 một chiều (bond người nhận ơn > ân nhân) phai riêng; `p.tieng` chỉ chạm khi vong ơn.
- **Bước:** **N10a** (ngay sau F1/F2) hàm ơn + `o.n` + phai → **N10b** `S.thay` → N10c chọn trò, `SU thu_do` → N10d trả ơn trong `NHO.xet` → N10e thầy chết/di vật nhỏ + nối BTH `NHO.than`. **Nên làm N10a/b trước N8/N9** vì cấp "người thân thật" cho U3 (báo thù), chữa thương, cho đồ.
- **Hỏi:** `S.thay` thay hẳn REL tĩnh hay giữ 9 cặp?; học trò tốn gì, thầy được từ chối?; truyền ra ngoài thế lực?; gia phả hoãn hay "sổ thầy trò"?; di vật chỉ tâm pháp hay cả đồ vật?; ơn có lộ ra tin?

## C6. N11 tranh chức
- **Hiện:** kế vị cơ học (`VD.dien`: người cấp thấp hơn gần nhất, nấc cao nhất, ưu tiên cùng nút), chỉ kích bởi chết (giết/già); không ứng viên/động cơ/tính cách; `p.ut` NPC chưa có; cờ "kiểu thăng cấp" không có trong dữ liệu (chỉ `linh_vuc` 25 loại); chuc_vu không có min/max → "chỗ trống" chỉ cho cap 1.
- **Nền đầu thế lực gần như không có** (mô phỏng node trên bản gốc 210 nút, **chưa đo ?dd=1**): 14/98 thế lực có người đúng chức đầu, 28 có NPC mà không có đầu, 5 có >1 đầu; 11 thế lực "không người cầm đầu" từ gốc. Ba định nghĩa "đầu" khác nhau (`XH.CF.vital` che 60/99, `TLQ.dau_cv` 41/99, dữ liệu cap===1).
- **Đụng:** `VD.dien` loại ứng viên theo `giam` → loại oan con tin/tù người chơi bắt (L18).
- **Bỏ/gộp:** gộp thủ đoạn hãm hại vào vế lợi của `HQ.can` (không thêm đường ám hại thứ ba); gộp ba định nghĩa "đầu" = `TG.dau` đọc cap===1 (chính là F6); chỉ làm cho nhóm thực lực (kiếm đạo/quân sự/bang hội) trước.
- **Thêm ≤3:** `p.ut` (1 số); cờ `kieu_thang` theo `linh_vuc` (bảng ~25 dòng, xuất qua x01); SU `tranh_chuc` có `ly`.
- **Bước:** N11a `TG.dau` + xuất min/max, đo số thế lực có đầu trên dd → N11b `VD.dien` bỏ `giam`, thêm `p.ut` → N11c hai nhánh (thực lực/chờ chỗ trống) khi chức trống → N11d SU + thù người thua + tin một dòng. Phe cánh/ám hại để sau.
- **Hỏi:** Q3a gán kiểu theo `linh_vuc` hay tay; Q3b NPC được hãm hại trong kỳ xét?; thế lực có NPC mà thiếu đầu: sinh người cap 1 hay "chưa có chủ"?; thua có rời thế lực (Q6)?; chỉ cap 1 hay cả thấp hơn?

## C7. N12 thế lực trả đũa
- **Hiện:** `TLQ.diem` chỉ 2 chỗ dùng (hệ số 0,25 sinh hảo cảm/thù khi gặp; `HQ.can` cộng giá chỉ khi >0,5, âm không làm gì). Không agent thế lực; không `pham:'the_luc'`; `NHO.dat` chỉ nhận chủ một người, chặn cùng thế lực. 99 thế lực / ~200 NPC → nhiều thế lực 0–3 người. Thế lực biết mọi thứ ngay (SU.hook), kể cả `muu` chưa nổ.
- **Ma trận:** cảnh cáo/trả đũa/đình chiến/leo thang: THIẾU toàn bộ; cảnh cáo có thể gộp vào "nấc nhẹ"; dân số cần van trần chết liên thế lực.
- **Thiết kế tối thiểu:** người đứng đầu quyết theo hảo cảm với nạn nhân + tính cách + sức hai thế lực + điểm âm; dùng `HQ.can` + `chon()` + `NHO.dat` (`ly:'the_luc'`), không máy trạng thái mới, không đường ra tay thứ tư; chỉ phản ứng khi đầu "biết" (trễ 1–2 tháng); thế lực ≤2 người không trả đũa (đề xuất).
- **Bỏ/gộp:** bỏ kênh tranh chấp lĩnh vực; rút `CF.su`; đầu theo `cap===1`.
- **Thêm ≤3:** `S.tlqh.tru[a|b]` (nợ chưa trả đũa, hạn tháng, cờ đã đáp); cổng tháng `TLQ.dap` (≤1 hành động/cặp/6 tháng khi điểm ≤ −1 và có nợ); cửa thù thế lực trong XH (điểm ≤ −1,5 → giảm giá pháp luật).
- **Bước:** N12a sửa L4+L21, đo số thế lực có đầu hợp lệ → N12b ghi nợ (chưa hành vi) → N12c hành vi đáp, đo 60 tháng ×3 hạt (không cặp xuống sàn −2 >3 lần liên tiếp, không diệt môn) → N12d lưu/nạp + `?tlqh=0`.
- **Hỏi:** nợ còn khi đầu chết/kế vị?; thế lực ≤2 người có trả đũa?; đình chiến do đầu quyết hay tự hồi?; NPC trả đũa lên người chơi (→N14)?

## C8. N14 móc người chơi
- `XH.moNC` chỉ 3 loại, ô đơn `S.ay` dùng chung nhiều hệ (K9 ≥20/24 tháng, hiện 3); trong mô phỏng người chơi nhận lời nhờ tự động; bảng nhờ không có giao diện; người chơi không có trong `NPCS` → `NHO.dat` không chọn được; cổng chặn chỉ người chơi (bất đối xứng); không có kênh tin NPC→người chơi.
- Chặn bởi: F2, F5, pháp luật thống nhất (U), tin lan (A3).
- Tối thiểu: hàng đợi `moNC` thay ô đơn; 2–3 loại lời nhờ từ `S.nho`; khoá lời nhờ khi hiện; hoãn bảng nhiệm vụ ở quán.
- Hỏi: người chơi nhận hợp đồng đánh/ám sát chịu luật + đạo tâm như NPC?; NPC làm việc cho người chơi có bị cổng chặn?; đơn vị tin NPC→người chơi (tháng).

## C9. N15 tầng nông / N16 xí chỗ (§15)
- N15: không phụ thuộc lỗi nhưng đổi chi phí; bạc vùng xa lệch +13…25 %, hãm hại/hoà giải thiếu 10–34 % chưa sửa; cần hàng đợi lưu được + tất định trước khi dùng thật.
- N16: phụ thuộc N4, N9, N3✅, F6/L4, U7; `S.cau` chưa tồn tại; chưa số đo "nút nóng". Hoãn tới sau N9 và số đo N4.5; chưa code.

## C10. Danh sách câu hỏi cần người dùng chốt (gộp)
**Đợt 1–2:** (1) bắt cóc: giữ (viết 126 C11b) hay bỏ; (2) tin NPC–NPC theo tháng?; (3) "người thân": giữ `a≥55` tạm hay quan hệ thật trước (đề xuất làm N10a/b sớm); (4) giết báo thù chịu luật như giết thường?
**N4:** Q5 ăn ở NPC (%, đề xuất ≤35); hết bạc hậu quả gì; đơn vị K7; nấc cao tiêu nhiều hơn?; thuế nha môn?; §15 chỉ cho người chơi thấy?
**N8:** người chơi trong đoàn?; tan khi có vật độc nhất?; bỏ cơ duyên?; chia vật bằng bạc hay ơn?; giữ suất đẩy NPC lẻ?
**N9:** nguồn đan NPC; +0,30 hay hạ hệ số; hộ pháp `p.k`; di vật; người thân.
**N10:** `S.thay` thay hẳn REL?; học phí/từ chối; truyền ngoài thế lực?; gia phả?; di vật; ơn có lộ tin?
**N11:** Q3a, Q3b, thế lực thiếu đầu, rời thế lực (Q6), chỉ cap 1?
**N12:** nợ khi đầu đổi; thế lực ≤2 người; đình chiến; trả đũa lên người chơi.
**N13–N16:** tên N15/N16; đo ở `nx≈4,3`, ngân sách >200 ms; N14 như trên.

## C11. Thứ tự đề xuất mới (thay B5)
F1 → F2 → F3 → F4 → F5 → F6 → (đo 1b) → F7 → **N13a/b (x28, đo mốc)** → **N10a/b (ơn + sổ thầy trò)** → U1–U7 (duyệt từng mục) → A1–A6 → [cổng] N4.0–N4.5 → N8 → N9 → N11 → N12 → N13c → N14 tối thiểu → N15 → N16.
Mỗi bước: cờ `?x=0` tắt sạch, kiểm lưu/nạp + tick đôi, đo bạc, qua cổng B3.

---

# Phụ lục D (2026-12-16): N11 tranh chức — đã chốt và đã làm

Chốt: kiểu thăng cấp theo lĩnh vực; thủ đoạn gồm cả trao đổi, mua chuộc, đe doạ, cầu xin; thế lực thiếu đầu thì người trong tranh lên; tranh chức ít sinh thù trừ khi xấu tính; người thua bỏ đi ít; cân nhắc ám toán để lên chức.

Code: `demo/he/tranh_chuc.js` (tắt `?tc=0`), sửa `vong_doi.js` (chức chết không còn tự đôn, người mới vào chức thấp nhất), `hau_qua.js` (`HQ.can` nhận thêm lợi của ghế). Số tạm ở `TCHUC.CF`.

Đo (bản thử Đại Dực, 60 tháng): 156 người — thế lực có người đứng đầu 7 → 15, 163 lần lên chức, chết 3 (tắt: 5), cặp thù sâu 17 (tắt: 12). 503 người — đầu 16 → 28, 187 lần lên, 89 thách đấu, 3 vụ ám toán để giành ghế, chết 6.

Hở: cầu xin / mua chuộc / đe doạ rất hiếm (ít khi có từ hai người cùng tranh, và điều kiện chặt); người chơi chưa tranh chức với NPC và ghế người chơi đang giữ chưa tính vào; chưa có phe cánh vận động.

---

# Phụ lục E (2026-12-16): N12 thế lực trả đũa — đã chốt và đã làm

Chốt: nợ còn khi đổi người đứng đầu, đầu mới xét lại; thế lực 1–2 người phản ứng nhẹ; người đứng đầu quyết giảng hoà / bồi thường, **hai bên đang tranh chấp thì nợ không tự nguội**; trả đũa người chơi, treo thưởng truy nã, chiếm điểm tài nguyên: làm cả ba, sau bước này (N12e–g).

Code: `demo/he/tra_dua.js` (tắt `?td=0`), nợ ở `S.noTL['A>B']`. Tính vào nợ: giết, bắt cóc, mưu hại, thuê ám sát (lộ 40 %), đánh, cướp đồ, bắt nộp quan. «Tranh chấp» = điểm gốc ≤ −1, hoặc cùng nghề và cùng có người ở một nơi.

Đo (bản thử Đại Dực): 603 người 60 tháng tự nhiên — không có vụ giết người khác thế lực; 31 vụ cướp + 20 đánh sinh ra 20 lần đánh trả, 8 cảnh cáo, 11 bỏ qua, 45 món nợ nhạt đi; không cặp thế lực nào xuống đáy, không thế lực nào mất. Dàn dựng 12 vụ giết (804 người, 36 tháng): 2 ám sát, 7 đánh, 3 giảng hoà, 1 bồi thường, chết 7 (tắt: 4), lắng sau một năm.

Hở: bồi thường ít thành (1/9); 156 người thì hệ gần như không chạy (quá ít xung đột khác thế lực); đo bằng `TH.npcThang` không chạy bước tháng của `the_luc_qh.js` (gọi từ `QH.truoc`).

---

# Phụ lục F (2026-12-16): N12e–g — đã làm (`demo/he/the_luc_them.js`)

- **N12e trả đũa người chơi** (`?tdnc=0`): hạ rồi giết / tống tiền / lấy đồ / tha người có thế lực thì ghi nợ `S.noNc` (đầu thế lực nặng gấp đôi). Người đứng đầu bỏ qua, cảnh cáo, hoặc cử người chặn đường: đền bạc, đấu, hoặc lánh. Hiềm khích hết thì nợ nhạt.
- **N12f treo thưởng** (`?tna=0`): người bị truy nã ở nơi có quan thì nha môn trích quỹ thuế treo thưởng; thế lực không đủ sức trả nợ máu thì trích túi người đứng đầu. NPC cùng nút đã nghe tin, đủ mạnh, thì đi bắt. Người chơi hạ đích: trói nộp hoặc giết đều lĩnh thưởng.
- **N12g giữ điểm tài nguyên** (`?cd=0`): phe có ≥2 người quanh điểm có thể dựng cọc giữ; người ngoài nộp 20 % (người chơi nộp khi đi ngoại vi, thiếu bạc thì ghi nợ); thù sâu thì bị cấm; phe mạnh hơn hẳn đang tranh chấp hoặc tham thì giành.
- Sửa lỗi có sẵn lộ ra khi đo: `nhu_cau.js` không lập lại danh sách thầy sau khi nạp → lưu/nạp lệch.

Đo (603 người, 48 tháng): 65/65 điểm đều có chủ, 40 lần tranh, 23 lần đổi chủ, không lỗi. Truy nã tự nhiên không xảy ra trong 48 tháng; dựng tay 10 đích thì 10 treo, 10 bắt được. Lưu/nạp, tất định, bot 60 ngày đạt.

Chốt 2026-12-16: điểm bị phe chiếm hết thì để vậy, không chừa đất trống. Hở: thế lực treo thưởng chưa thấy xảy ra; chưa có nhiệm vụ truy nã người chơi ngoài `bang_huyen` cũ.

---

# Phụ lục G (2026-12-16): N13c đo bền 60 tháng (`?dd=1`)

Sửa trong khi đo: dọn `S.bond` mỗi tháng (`quan_he.js`: người chết quá 60 ngày; mối nhạt < 5, không ơn, không nhãn, > 360 ngày không gặp — số tạm); vòng lan tin ở `tin_npc.js` viết lại, cùng kết quả.

| | 560 NPC trước | 560 NPC sau | 201 NPC (mặc định) sau |
|---|---|---|---|
| ms / tháng cuối | 1 990 | 1 180 | 250 |
| file lưu (KB) | 5 340 | 3 915 | 1 286 |
| mối quan hệ | 58 835 | 26 106 | 3 358 |

Ở cỡ mặc định: lưu/nạp, tất định, tick mỗi mốc đạt; bot 60 ngày 0 lỗi.

Chấm mốc (mặc định): K2, K6 (166), K7 (dân 156 giữ nguyên, ~7 chết/năm) đạt. **Chưa đạt:** K1 tỉ thí ~3/4 số việc; K3 giúp đỡ vài phần trăm; K4 ~26 % người đi trong 6 tháng (cần 50 %); K5 bạn khác nút 8 % (cần 25 %), không bạn 13 % (cần ≤ 5 %); K8 ms (250 > 200; 560 người gấp ~6 lần). K9–K11 bộ đo chưa đo.

Hở: 560 NPC phần lớn thời gian ở cân nhắc gây chuyện (`XH.xet` / `HQ.can`, quét cả thế giới mỗi lần) — muốn về 200 ms phải chia việc qua khung hình (126 §13) hoặc lập chỉ mục; 3 ô lưu ở 560 người vượt 5 MB localStorage.

---

# Phụ lục H (2026-12-16): kéo mốc N13c, thử giảm thời gian

**Sửa (giữ):**
- `xa_hoi.js`: tỉ thí có giá — mỗi người ≤ 1 lần / tháng, chỉ khi tháng đó có giờ `hoc_vo` / `tu_luyen` (`?ttl=0` tắt). Trước đó tỉ thí không tốn gì (~1,2 lần / người / tháng), cho thêm tu vi.
- `xa_hoi.js`: chế giễu `xs` 0,2 → 0,09; giúp: hảo cảm 45 → 35, đích < 6 lương (trước 3). `di_chuyen.js`: `xs` 0,14 → 0,32. Số tạm.
- `xa_hoi.js`: tính `nhuCau` sau các điều kiện rẻ; `tim_den.js`: lan lời đồn gom theo nút (trước đây O(N²) mỗi ngày). Kết quả không đổi.

**Đo mặc định (156 người, 3 hạt × 36 tháng):** loại đông nhất 71 % → 41 %; giúp ~1–2 % (không đổi rõ); đi xa / 6 tháng 26–27 → 36 %; bạn khác nút 16 → 17 %; không bạn ~11–15 %; nấc TB 6,65 → 6,59; chết 18 → 21 / 36 tháng. Mỗi tháng ~250 → 140–180 ms. Lưu/nạp, tất định đạt; bot 0 lỗi.

**Đã thử, không dùng:**
- Mô phỏng quý cho vùng xa (`?tang=1`, có sẵn): không nhanh hơn rõ, lệch lớn (chết 15 → 6 / 12 tháng ở 560 người).
- Ít đợt xét hơn (`QH.CF.vong` 3 / 2): chênh trong mức nhiễu.
- Chỉ mục người theo nút / sổ sự theo cặp: kết quả giống hệt, không nhanh hơn → gỡ.

**Ở 560 người:** vẫn ~0,8–1,3 giây / tháng (đo trong khung ẩn, dao động lớn). Khoảng một nửa là xét gây chuyện từng cặp (~60 000 lượt / tháng); muốn giảm nữa phải giảm số cặp (người đông một nút) hoặc chạy qua khung hình.

**Chưa đạt:** giúp đỡ (≥ 15 %), đi xa (≥ 50 %), bạn khác nút (≥ 25 %), không bạn (≤ 5 %), loại đông nhất (≤ 30 %).

---

# Phụ lục I (2026-12-16): gặp gỡ theo việc từng người, tỉ thí có giá

**Gặp gỡ (`quan_he.js`, `?gap=0` = cũ):** không xét mọi cặp cùng nơi. Mỗi người, mỗi việc trong tháng (`p.ls`): 1 bạn cùng việc quen mặt (cố định) + 2 người bất kỳ cùng việc (đổi mỗi tháng, `?la=`); thêm kẻ thù (hận ≥ 25) và bạn thân (hảo cảm ≥ 60) cùng nơi. Xét gây chuyện 3 đợt (trước 6). Chi phí ~ người × việc, không còn người². Lan lời đồn hằng ngày trong `tim_den.js` là chuyện khác (đã gom theo nơi ở).

**Tỉ thí (`xa_hoi.js`):** tốn 2 giờ (trừ vào kế hoạch tháng sau); người chưa thân vẫn đấu được nhưng tỉ lệ ×0,2; cùng cặp cách ≥ 3 tháng; người thua có thể không phục (20 %, dễ hơn nếu hiếu thắng / hay ghét / nóng nảy) → hận +8, hảo cảm −4. Số tạm.

**Đo (3 hạt × 36 tháng, 156 người, so `gap=0`):** sự việc / tháng 118 → 78; loại đông nhất 36 % → 28 % (đạt mốc ≤ 30 %); mỗi tháng 169 → 109 ms; mối quan hệ 3829 → 2646; bạn 293 → 232; bạn khác nút 15 → 11 %; đi xa 32 → 28 %; không bạn 12 → 14 %. Ở 560 người: ~1,2 s → 0,54 s / tháng, lưu 4,2 → 2,9 MB. Lưu/nạp, tất định đạt; bot 0 lỗi.

---

# Phụ lục J (2026-12-16): lời đồn về người chơi đi chung đường với tin NPC

`tim_den.js lanBnc` chạy mỗi THÁNG, cùng kênh với `tin_npc.js` (`TNP.banThan`, `TNP.xa`): người quen cùng nơi (≤ 3), bạn thân hai chiều (càng thân càng dễ), cùng thế lực (≤ 3). Hệ số theo số chặng 1 / 0,7 / 0,5 / 0,35, xa hơn 0,2; áp cả cho tin NPC (trừ kênh cùng nơi). Mỗi lần chuyền độ chắc ×0,5 (bạn / thế lực xa thì thấp hơn nữa), dưới 0,04 thì thôi. Số tạm.

Đo (156 người, 3–5 người chứng kiến một nét 0,6): 6 tháng 53 người ở 8 nơi biết (cách cũ: 40 người / 6 nơi, nhưng lần đo đó chỉ có 3 người chứng kiến so với 5 lần này, không so thẳng được), 12 tháng 97 người / 15 nơi. Lưu/nạp, tất định đạt; bot 0 lỗi.

Cặp gặp nhau (156 người, 20 nơi): trước 730 cặp × 6 đợt / tháng; nay ~477 cặp × 3 đợt.

Thua tỉ thí không phục: chốt GANH ĐUA riêng (phụ lục K).

---

# Phụ lục K (2026-12-16): ganh đua (chốt người dùng)

Một chiều, `S.xh.gd[người ganh][người bị ganh]` = 0–100 (`xa_hoi.js`, `CF.ganh`, số tạm). Thua tỉ thí mà không phục → +35 (nhiều hơn nếu hiếu thắng / đố kỵ), không cộng hận, không trừ hảo cảm. Mỗi tháng −4. Từ 25 trở lên: tìm gặp đối thủ cùng nơi, tỉ lệ đòi đấu lại 0,5 (vẫn giữ giãn cách 3 tháng, 1 lần / người / tháng), tập chăm hơn (thêm trọng số nhu cầu `yeu`). Thắng lại → hết. Chỉ người xấu tính (hay ghét / âm hiểm / tà ác) ganh ≥ 80 mới thành thù (+10 hận).

Đo (156 người, 36 tháng): ~6,5 lần không phục / tháng, 93 lần gỡ lại, lúc nào cũng khoảng 45–55 mối ganh, thành thù 4 lần. Lưu/nạp, tất định đạt; bot 0 lỗi.

---

# Phụ lục L (2026-12-16): N14a — hàng đợi người tìm tới (`demo/he/hen.js`)

**Trước đó:** một ô `S.ay`; đang bận thì lời nhờ bị bỏ; không đáp thì sang ngày sau tính là TỪ CHỐI (phạt hảo cảm / tiếng).

**Chốt người dùng:** xếp hàng, hiện lần lượt; tối đa n (mặc định 5, chỉnh ở Menu); ưu tiên thân > quan hệ > khoảng cách; quá n là không gặp được; người của sự kiện luôn hiện, không tính vào n.

**Đã làm, còn là tạm chờ duyệt:** không gặp được = không phạt gì; Sang tháng khi còn người chờ, hoặc quá 30 ngày, cũng là không gặp được; người tới tận nơi mà bạn đã đi nơi khác cũng vậy; đóng hộp thoại = từ chối (như cũ). "Thân" = tầng quen, "quan hệ" = hảo cảm. Mô phỏng không xếp hàng, đáp theo tính cách như cũ.

Lưu/nạp, tất định đạt; bot 0 lỗi. **Còn lại của N14:** lời nhờ đánh hộ (hợp đồng NHO) và chữa thương; người lạ nghe đồn tìm tới; hậu quả nhận việc (luật, đạo tâm, quá hạn).

---

# Phụ lục M (2026-12-16): N14b — nhờ đánh dằn mặt hộ (`demo/he/nho_toi.js`)

Người đang thù một người (hận ≥ 50, đích không yếu hơn mình) và quen đủ thân (hảo cảm ≥ 10) hoặc đã nghe đồn bạn hiếu thắng / tàn bạo (≥ 0,3) có thể tìm tới (cùng nơi, qua TIM, xếp hàng ở HEN). Thù lao như hợp đồng 'đánh' giữa NPC: lương × 1,6, cọc 30 %, hạn 4 tháng. Xong = thắng đích một trận; hậu quả là của hành hung sẵn có. Từ chối: người thân −3 hảo cảm, người lạ không. Quá hạn: −6, không thêm loại tiếng xấu. Việc đã nhận xem ở Sổ thiên cơ → Việc đã làm. Số tạm.

Chữa thương / xin thuốc không thêm mới: lời mời `nho_va` sẵn có đã lo khi người tới bị thương.

Đo thử: nhận → cọc, thắng → nhận đủ, quá hạn, từ chối đều đúng; lưu/nạp, tất định đạt; bot 0 lỗi. Chưa đo: tần suất thật trong một ván chơi dài.

---

# Phụ lục N (2026-12-16): N14c — nhờ kiếm đồ, rủ đi săn; đo tần suất

Đã có sẵn: tỉ thí, giới thiệu thầy / bạn, nói xấu, cảnh báo, người quen ghé báo tin, mượn bạc / xin thuốc, chỉ điểm, uống rượu, biếu quà.
Thêm (`nho_toi.js`): **kiếm đồ** (nguyên liệu cùng dải, 2–4 món, giá × 1,2, cọc 30 %, hạn 4 tháng, nút «Giao» ở Sổ khi cùng nơi) và **rủ đi săn** (vùng thú thật ≤ 3 chặng, họ đi theo, trận thú ở đó địch −1 nấc, thắng 2 trận, hạn 2 tháng). Một người cách 3 tháng mới nhờ lại. Số tạm.

Đo 24 tháng, người chơi ngồi một chỗ đông (~22 người), số người tới theo loại:
| | ván mới | quen cả chỗ (hảo cảm 30, có tiếng) |
|---|---|---|
| trò chuyện | 0 | 111 |
| chỉ điểm | 0 | 77 |
| rủ tỉ thí | 34 | 56 |
| nhờ kiếm đồ | 0 | 47 |
| rủ đi săn | 0 | 25 |
| mượn bạc / xin thuốc | 4 | 18 |
| nhờ phân xử | 0 | 11 |
| đánh hộ · giới thiệu · báo tin | 0 | 2 · 3 · 3 |
| nói xấu · cảnh báo | 0 | 0 · 0 |
| **mỗi tháng** | ~1,6 | ~15 |

Người gây sự phụ thuộc tiền / chú ý / thù của người chơi nên dao động 0 → ~190 / 24 tháng giữa các lần đo. Ở mức ~15 người / tháng, hàng đợi 5 chỉ giữ được 1/3 nếu người chơi chỉ Sang tháng.

---

# Phụ lục O (2026-12-16): trần theo loại, điểm thứ tự; không ép quay lại

**Chốt người dùng:** không gặp được thì không trừ gì, không cần cố ý cho quay lại (họ vẫn sống tháng của mình, có thể tự tìm tới lần nữa theo công thức). Giới hạn theo loại, chỉ điểm 1 / tháng. Thứ tự = tỉ trọng loại × độ thân.

`hen.js`: `CF.tran` (chỉ điểm 1, trò chuyện 2, tỉ thí 2, mượn bạc 2, kiếm đồ 2, đi săn 1, đánh hộ 1, rượu 1, quà 1 — số tạm), `CF.trong` (âm mưu / cảnh báo 5 … trò chuyện 0,5), độ thân = 1 + min(3, quen / 5). `nho_toi.js`: chỉ khi đã gặp mới giãn 3 tháng.

Đo 24 tháng, quen cả chỗ ~22 người: ~15 → 8,3 người / tháng; chỉ điểm 77 → 16. Ván mới 1,4. Lưu/nạp, tất định đạt; bot 0 lỗi.

Điều kiện chỉ điểm hiện có: quen ≥ 3, đạo tâm ≥ 35, và (hơn bạn ≥ 2 nấc HOẶC là thầy có công pháp bạn chưa học được). Không xét tầng công pháp.

---

# Phụ lục P (2026-12-16): chỉ điểm chỉ nhận một trong ba; đo tốc độ NPC và người chơi

**Chốt người dùng:** từ chối lời mời vẫn miễn phí. Chỉ điểm chỉ nhận MỘT trong: tu vi · lĩnh ngộ công pháp (giảm cường độ) · được dạy công pháp (chỉ một phần, đủ tầng 1 mới vận được, hiếm khi là bộ xịn).

Số tạm (`TIM.CF`): dạy 30% × phẩm (hạ 1 / trung 0,3 / thượng 0,1 / cao hơn 0,03), được 30% của tầng 1; không dạy thì 50/50 lĩnh ngộ (~28% một tầng ở tầng 1, trước 86%) hoặc tu vi (~3,4% nấc kế, trước 7–9%). Bộ học dở (tầng 0) không tính là "có tâm pháp" khi đột phá.

**Đo (156 NPC, 60 tháng):** nấc tăng trung bình 0,17 năm đầu, 0,97 sau 5 năm; người bắt đầu nấc 3–4: 1,56 nấc / 5 năm. Công pháp: tổng tầng tăng p50 3 ở năm đầu (chia ~3 bộ), 8 sau 5 năm.
**Người chơi nghỉ không 12 tháng:** tu vi dư tinh lực 2552 / 3600 ≈ 0,7 nấc / năm ở nấc 2. Luyện công pháp chủ động: một lần 3 giờ × gioTu 16 ≈ 2 tầng ở tầng 1. Vậy NPC KHÔNG nhanh 2–3 nấc / năm; phía người chơi mới nhanh. Chưa sửa tốc độ chung — chờ mốc đích.

---

# Phụ lục Q (2026-12-16): chỉ điểm báo trước món; người chơi ngang NPC

**Chốt người dùng:** người chỉ điểm chủ động quyết trước một món và người chơi biết sẽ nhận gì; NPC cũng theo; tinh lực để dành là tu vi (NPC cũng vậy); chỉ số ngang nhau thì người chơi chỉ ngang NPC.

**Chỉ điểm:** món chọn lúc mở lời (`o.qua`), ghi trên nút. NPC: cặp thầy trò trong `npcXH` gọi `TIM.chiDiemNpc` (1 lần / tháng; học dở dùng `p.hoc`).
**Tinh lực để dành:** NPC đã hoá tu vi ở đoạn `nghi` cùng tỉ lệ chuyên tâm; đo ngộ 50, T bằng nhau: 747 (NPC) / 762 (người chơi) mỗi tháng nghỉ. Việc chọn hành động của NPC chưa cân giá trị này bằng số.
**Đã cân:** tập võ tu vi 1 → 0,7 buổi (như `hoc_vo`); tĩnh toạ chỉ luyện công pháp nhẹ (như `tu_luyen` NPC); bỏ ×1,5 thầy giảng; đúng cách ×1,2 → ×1, sai 0,7 → 0,6; NPC được ×1,5 nơi hợp kình.
**Đo 24 tháng NPC:** nấc +0,40 (trước 0,45), tầng tb +5,08 (trước 5,24): gần như không đổi.
**Còn khác (cố ý / chưa xét):** hấp thụ từ mô phỏng (hệ thống của người chơi), thuần thục trong trận, thỉnh giáo sư phụ, hội thoại xin truyền thụ.

---

# Phụ lục R (2026-12-16): tâm pháp gánh toàn bộ tốc độ tu — GHI CHÚ, CHƯA CODE

**Đã chốt:** bỏ hẳn phần tốc độ tự tăng theo nấc (`CF.tuTi`); tâm pháp gánh toàn bộ; sau này làm "phế võ công" (mất tâm pháp là mất tốc độ). Trần giống nhau ở mọi cảnh giới. Tốc độ luyện công pháp để lúc cân bằng.
**Đề xuất cộng dồn (chờ chốt):** CỘNG, không nhân: `T = nền + đóng góp bộ chính + 0,5 × Σ đóng góp bộ phụ`, chỉ tính bộ đang vận (nhân 5 bộ ×1,7 ≈ ×14, cộng ≈ ×4,5). Tạm: nền 0,3; hạ phẩm +0,7.
**Đề xuất khác (chờ chốt):** dưới Nội Tức (chưa có ô tâm pháp) tu tốc độ bình thường.
**Phải làm kèm:** tính lại tu vi cần mỗi nấc (`can`, `heCan`) theo số ô tâm pháp ở nấc đó; đo số NPC không có tâm pháp; NPC biết đi tìm (thầy, thế lực, mua, nhờ); kiểm chỗ dùng `tuBuoi` (hấp thụ, mô phỏng, bí cảnh); đo lại nấc / năm.
**Hiện trạng code:** `DP.T` lấy một bộ tốt nhất, không cần đang vận; `tuBuoi` × 1,75 mỗi nấc.
**Cũng để ngỏ:** chí hướng NPC (một chính, thù mới được chen ngang?).


**Chốt thêm (2026-12-16):** các buff tâm pháp **CỘNG** (không nhân). Chủ ý để người đủ bộ tốt **bỏ xa**; hệ số mỗi bộ sẽ **lớn hơn nhiều** so với 1,7 (số cụ thể chưa chốt; bộ phụ tính một nửa hay đủ cũng chưa chốt).

---

# Phụ lục S (2026-12-17): thử công thức tâm pháp (ghi đè trong trình duyệt, KHÔNG sửa code game)

**Ý người dùng:** bộ phụ tính 50 % phần tăng thêm (tạm), rồi nhân với bộ chính.
**Đã thử:** `T = (1 + b_chính) × (1 + 0,5 × Σ b_phụ)`; b: hạ 1, trung 2, thượng 3,5, cực 6, thần 10 (tạm), × (1 + 0,1·(tầng−1)). Số bộ theo ô `MK` (nấc 1–4: 0, 5–7: 1, 8–15: 3); người chơi chỉ tính bộ đang vận. Bỏ ×1,75 mỗi nấc; tu vi cần = cũ × R / (T cũ × 1,75^(n−1)), R chuẩn: 1 · 2 · 6 · 18 theo dải (tạm).

| Bộ đang vận | T |
|---|---|
| không có | 1 |
| 1 hạ / thượng / thần | 2 / 4,5 / 11 |
| hạ + 2 hạ | 4 |
| thượng + 2 hạ | 9 |
| thần + 2 thượng | 49,5 |
| thần + 4 cực | 143 |

**Đo 156 NPC, 60 tháng, cùng ảnh chụp:** nấc tăng tb cũ 0,91 → mới 0,79 (năm 1: 0,17 → 0,10). T nấc 8–11: p50 3,8 · p90 13,7 · max 41 (cũ p50 1,7 · max 4,2).
**Thấy thêm:** nấc 1–4 mất phần tâm pháp vì chưa có ô (năm 1: 0,38 → 0,15); ở nấc 5–7 người không tâm pháp chỉ chậm 2× so với chuẩn (chưa "cực chậm"); NPC đa số 1 bộ hạ / trung và chưa biết đi tìm thêm.

---

# Phụ lục T (2026-12-17): đưa công thức tâm pháp vào game; NPC tự cân học hay để dành tu

**Code:** `dot_pha.js` `DP.TKn/T` (công thức phụ lục S; nấc 1–4 tính 1 bộ), bỏ ×1,75 mỗi nấc, `DP.can` chia lại (chuanT 1·1·2·6·6·18·22,5), đổi save cũ theo % (`o.v`/`tdV` 3).
**NPC:** `npc_hq.js` chọn công pháp cộng điểm phần tốc độ tu được thêm (`giaToc` 2), bỏ lựa chọn làm tu chậm đi; `NHQ.loiTam`: tháng hoàn vốn = tinh lực học / (phần thêm × 12); đáng học nếu dưới tầm nhìn 24 tháng × (1 + ham võ). `nhu_cau.js`: đáng → tăng nhu cầu học, không đáng → 0 (để dành tu). Số đều tạm.
**Đo 156 NPC, 60 tháng:** đầu ván 129 người thấy đáng học tâm pháp, 9 không; sau năm 1 có 95 người thêm tâm pháp; T trung bình 3,07 → 6,56 → 8,45; nấc tăng tb 1,01 (mức cũ 0,91). Lưu/nạp, tất định đạt; bot 0 lỗi.
**Còn:** năm đầu học ồ ạt (có thể quá nhanh); người không tâm pháp nấc 5–7 chỉ chậm 2×; mục hấp thụ lưu sẵn trong save cũ chưa đổi đơn vị.

---

# Phụ lục U (2026-12-17): 4 ô tâm pháp, nấc 1–4 rèn thân, học khó hơn, NPC bỏ qua bộ kém

**Chốt người dùng:** làm khó hơn; ô tâm pháp ban đầu thành 4 với các bộ trung; nấc 1–4 chỉ rèn thân (tu vi cần giảm mạnh, chính là thể chất và phá cảnh); NPC biết mức tăng thêm, thấp thì ngó lơ. **Để sau:** mỗi tầng có nét riêng, tránh chỉ là vòng lặp.
**Đã làm (số tạm):** ô tâm pháp Nội Tức trở lên 4 (Đại cuối 5); thức hải tâm pháp × 0,5 (vận đủ 4 trung ở nấc 5); chuẩn T dải 2–4 = 12 (4 trung) nên thiếu bộ thì chậm hẳn; nấc 1–4: T = 1, `can` × 0,2; học tâm pháp × 40 điểm, giá × 3; NPC bỏ bộ tăng thêm < 20 % (`gToiThieu`), ưu tiên theo mức tăng.
**Đo 156 NPC:** sau 1 năm 98 người học thêm được tâm pháp, 125 còn đang học; sau 5 năm 137. Nấc tăng 5 năm: bắt đầu nấc 1–4 +1,61 · nấc 5–7 +0,76 · nấc 8+ +0,31. Lưu/nạp, tất định đạt; bot 0 lỗi.
**Cần chỉnh sau:** tu vi cần nhảy rất gắt ở mốc Nội Tức (lên nấc 5: 717 · lên nấc 6: 48 852). Save tạo sáng 2026-12-17 không đổi theo mức mới.

---

# Phụ lục V (2026-12-17): chuẩn tăng dần ở nấc 5–7; so năm hướng tu từ nấc 5

**Chốt:** `chuanDan` — đang ở nấc 5/6/7 thì mức chuẩn gồm 1/2/3 bộ trung (3 · 6 · 9), từ nấc 8 đủ 4 (12). `can`: lên 5 = 717, 6 = 12 213, 7 = 29 910, 8 = 54 692, 9 = 74 926.
**Phép so (mô hình rút gọn, dùng công thức của game):** nấc 5, ngộ 50, cùng 4 bộ trung, 12 giờ tinh lực/tháng chia học và tu, học trước tu sau. Chỉ tính tu vi, chưa tính chỉ số cổng, điều kiện đột phá, bạc.

| Hướng | T cuối | Tu vi 1 / 3 / 5 / 10 năm | Đạt đủ tu vi nấc 6 / 7 / 8 (tháng) |
|---|---|---|---|
| Không tâm pháp | 1 | 3 015 / 9 044 / 15 074 / 30 148 | 49 / 168 / quá 240 |
| 1 chính | 3 | 4 773 / 22 862 / 40 950 / 86 172 | 22 / 62 / 135 |
| 1 chính 1 phụ | 6 | 251 / 36 177 / 72 354 / 162 797 | 21 / 40 / 77 |
| Đủ 4 (vừa thức hải) | 12,8 | 251 / 32 873 / 110 051 / 302 996 | 30 / 39 / 56 |
| Tự cân nhắc (chọn 3) | 9,6 | 251 / 46 691 / 104 574 / 249 283 | 22 / 35 / 57 |

Học một bộ trung mất khoảng 6 tháng dồn hết tinh lực (4 bộ ~25 tháng).

---

# Phụ lục W (2026-12-17): so lại năm hướng CÓ lên nấc và tầng; lỗ hổng cách NPC thay tâm pháp

**Đo (20 năm, từ nấc 5, 4 bộ trung 5 tầng):** nấc sau 20 năm: khổ tu 7 · 1 chính 9 · 1+1 11 · đủ 4 14 · tự cân nhắc (3 bộ) 13. T cuối 1 · 3,6 · 9,1 · 19,8 · 14,4. Tự cân nhắc dẫn đến nấc 8, từ nấc 9 thua đủ 4.
**Chốt ý người dùng:** không nới tầm nhìn cho người ham võ / thiên kiêu (đã lợi sẵn ở ngộ và tần suất tu).
**Lỗ hổng (chưa sửa, chờ chốt):** (1) `themTam` tính bộ mới ở tầng 1 nên bộ thượng thay bộ trung tầng 5 chỉ +18 % → bị ngó lơ; (2) chỉ thay khi hết chỗ, bỏ đúng 1 bộ yếu nhất mọi loại, không chọn riêng tâm pháp yếu; (3) thức hải NPC tính theo tầng 1 (người chơi theo tầng đang vận); (4) công thức T không giảm khi bộ lạc hậu so với nấc.

---

# Phụ lục X (2026-12-17): sửa NPC thay tâm pháp; tâm pháp đẩy nhanh lĩnh hội; điểm cần tăng theo nấc

**Chốt người dùng:** bộ cũ giữ nguyên tác dụng (tu vi cần tăng nên tự chậm); tâm pháp đang có đẩy nhanh việc học / luyện tầng như đẩy tu vi; điểm lĩnh hội tăng theo nấc.
**Công thức:** tốc độ lĩnh hội × `KN.hsLinh` = T(người) / `DP.chuan(nấc của tầng)` (chuẩn: nấc ≤5 là 1 · 6 là 3 · 7 là 6 · 8 là 9 · 9+ là 12 …). Áp cho mọi công pháp, người chơi, NPC, hấp thụ.
**NPC:** đánh giá bộ tâm pháp ở tầng với tới được (nấc + 3, tạm); đủ 4 thì thay tâm pháp yếu nhất; thiếu chỗ bỏ thêm tối đa 3 bộ đánh nhưng giữ ≥1; T tính theo tầng vận được trong thức hải như người chơi; công pháp đánh không đẩy tâm pháp đi.
**Đo:** bộ thượng thay bộ trung: thấy lợi +53 % (trước +18 %, bị ngó lơ). Từ nấc 5, 20 năm: khổ tu nấc 7 · 1 chính 9 · 1+1 11 · đủ 4 15 · tự cân nhắc 14 (học đủ 4). Đến nấc 9 (tháng): – · 210 · 103 · 53 · 61. 156 NPC 5 năm: không ai mất công pháp đánh cuối cùng. Lưu/nạp, tất định đạt; bot 0 lỗi.
**Còn:** NPC hành động tu luyện chỉ cộng tu vi, không cộng tầng tâm pháp (chỉ tham ngộ / đệ tử làm việc) — chờ chốt. 43 NPC vốn không có công pháp đánh từ đầu.

---

# Phụ lục Y (2026-12-17): tu luyện cộng nhẹ tầng tâm pháp; ĐANG BÀN: tương thích tâm pháp phụ, võ kĩ theo vũ khí

**Đã làm:** mỗi buổi tu cộng tầng bộ tâm pháp tốt nhất đang vận chưa viên mãn (`DP.tuTang`, `tuTang` 0,05 giờ — tạm), người chơi và NPC. Lưu/nạp, tất định đạt; bot 0 lỗi.
**Hiện trạng trận:** tâm pháp (141) đều có chiêu buff bản thân + bị động + quyết kình; võ kĩ (159) và công pháp (188) đều là chiêu đánh đơn mục tiêu; 1 ô võ kĩ = đánh thường; loại binh khí trong trận suy từ võ kĩ; vũ khí rèn chỉ cộng công khi cùng binh khí; dữ liệu chưa có `tuong_thich_binh_khi` (thiết kế 25 §4 có).
**Bàn, chưa code:** (1) T = (1 + b_chính) × (1 + 0,5 × Σ b_phụ × h), h theo kình + nguyên tố với bộ chính; không tính vũ khí vào tốc độ tu. (2) võ kĩ có dải binh khí hỗ trợ (map hệ số), đổi vũ khí thì đổi đòn đơn/tên chiêu; ngoài dải không dùng được.

---

# Phụ lục Z (2026-12-17): phân tích sinh / khắc tâm pháp phụ — CHƯA CODE

**Chốt người dùng:** khắc thì giảm; T = tác dụng bộ chính × điểm sinh | khắc của các bộ phụ, scale theo cấp bộ phụ.
**Đề xuất:** T = (1 + b_chính) × max(0,5; 1 + Σ h × b_phụ), h: sinh 0,75 · thường 0,5 · khắc −0,5 (4 trung: cả sinh 16,5 · cả thường 12 = chuẩn hiện tại · 1 khắc 6 · cả khắc 1,5).
**Đo dữ liệu (141 tâm pháp):** kình trung 68, nguyên tố vô 68; cặp ngẫu nhiên sinh 9 % · thường 85 % · khắc 6 %; 68 bộ chính không đủ 3 bộ hạ/trung sinh. Võ kĩ không có kình / nguyên tố.
**Mâu thuẫn trong 25 §5 (chờ chốt):** mộc–hoả, thổ–mộc, phong–lôi vừa "hợp" vừa nằm trong vòng khắc.
**Tốc độ tu từ công pháp / võ kĩ:** hiện không; công pháp chỉ ảnh hưởng qua kình (cộng hưởng ×1,1, xung khắc ×0,85).

---

# Phụ lục AA (2026-12-17): ngũ hành và sức mạnh tâm pháp — ĐỀ XUẤT, chờ chốt

**Đo:** tổng bị động hạ/trung/thượng — võ kĩ 0,28 / 0,37 / 0,50 · công pháp 0,18 / 0,21 / 0,26 · tâm pháp 0,57 / 0,74 / 0,90; chiêu tâm pháp cộng thêm 50 % bị động, tốn nội công ít hơn; 4 ô, thức hải ×0,5, lại quyết tốc độ tu. Điểm yếu: học lâu, giá cao.
**Đề xuất 1:** đổi 10 nguyên tố → ngũ hành + vô (thêm Kim, trái 25 §5 "không có Kim"): quang→hoả, băng·ám→thuỷ, lôi·phong→kim; chia bớt tâm pháp vô (68) để mỗi hành ~22–26. Phụ sinh chính hoặc cùng hành = sinh; phụ khắc chính = khắc; còn lại thường. Hiệu ứng riêng (băng chậm, lôi tê…) giữ.
**Đề xuất 2:** chỉ tâm pháp chính cho đủ bị động + chiêu buff; bộ phụ chỉ tính tốc độ tu + 1/3 bị động.

---

# Phụ lục AB (2026-12-17): đã làm ngũ hành + sinh khắc + bộ phụ (chốt "làm cả 2")

**Code:** `x01` sinh thêm `hanh` (kim mộc thuỷ hoả thổ vô) cho công pháp / tâm pháp, `nguyen_to` giữ cho hiệu ứng, tư chất, nơi luyện; `DP.ghep/quanHe` T = (1+b chính) × max(0,5; 1 + Σ h×b phụ), h sinh 0,75 · thường 0,5 · khắc −0,5 (cộng điểm kình và hành); bộ chính = bộ ưu tiên của người chơi, không có thì cách ghép cao nhất; NPC không vận bộ khắc. Bộ phụ: ⅓ bị động, không chiêu (người chơi, địch).
**Đo:** NPC phụ sinh ~53 %, thường ~47 %, khắc 0; T trung vị tăng nhẹ so với trước. Lưu/nạp, tất định đạt; bot 0 lỗi.
**Bàn để sau (lúc làm công pháp / cảnh giới):** vai trò ngoài trận của võ kĩ, công pháp (điều kiện đột phá, năng lực ngoài trận); cộng hưởng kình ×1,1 còn cộng chồng với sinh.

---

# Phụ lục AC (2026-12-17): bộ phụ giữ chiêu; chỉ số theo sinh khắc, gốc 1/2

**Chốt người dùng (thay phụ lục AB phần bộ phụ):** bộ phụ giữ chiêu; chỉ số của nó (bị động + phần buff của chiêu) = 1/2 × sinh khắc với bộ chính: sinh 75 % · thường 50 % · khắc 25 % (tạm). Lưu/nạp, tất định đạt; bot 0 lỗi.
**Bàn, làm sau (phần công pháp):** chiêu võ kĩ scale theo công pháp chính; nhiều võ kĩ + kĩ năng → nhiều kiểu xây dựng; khi đó thêm tâm pháp vô hệ (đa dụng, không có sinh nên tự yếu hơn).

---

# Phụ lục AD (2026-12-17): sinh khắc năm mức; đo tu luyện so với tinh lực dư

**Năm mức (chốt):** điểm kình + hành −2…+2 → hệ số tốc độ tu −1 · −0,5 · 0,5 · 0,75 · 1; chỉ số bộ phụ 10 · 25 · 50 · 75 · 100 %.
**Đo (156 NPC, 12 tháng):** NPC tự chọn tu luyện 4,3 % số hành động nhưng ra 47 % tu vi (học võ 25 %, làm việc 13 %, nghỉ 11 %). Sang tháng ~250 ms. Cùng lượng tinh lực, để dư = tĩnh toạ × chuyên tâm (0,15–1, nền 0,6), không có thưởng nơi, không ghi điều kiện đột phá.
**Đính chính phụ lục X/Y:** NPC hành động tu luyện vốn đã luyện nhẹ tâm pháp (`danh_muc.js`), `tuTang` cộng thêm một phần nhỏ.

---

# Phụ lục AE (2026-12-17): NPC ước lượng sức người khác (`demo/he/uoc_luong.js`, tắt `?ul=0`)

**Luật (số tạm):** biết đúng khi cùng thế lực, quen thân / có quan hệ, nhìn thấu (luật V45 đang áp cho người chơi), đã giao thủ (nhớ nấc lúc đó, có thể cũ) hoặc ở gần nơi vừa đánh công khai (12 tháng). Người lạ: cùng đại cảnh giới coi là ngang mình, khác đại lấy nấc giữa đại; công pháp, đồ tính mức thường 1,15.
**Áp vào quyết định:** thách đấu / tỉ thí, cân nhắc hậu quả, ghen ghét người hơn mình, báo thù, chọn người trả đũa, cướp, tranh đoạt. Thắng thua vẫn theo sức thật.
**Đo 156 NPC, 36 tháng (tắt → bật):** thách đấu 290 → 335, tỉ thí 435 → 417, chết 18 → 17, sang tháng 336 → 342 ms. Lưu/nạp, tất định đạt; bot 60 ngày 0 lỗi. Cặp cùng nút có nấc đoán lệch 4 %.
**Chưa làm:** mạnh / công pháp hay làm người khác muốn kết giao, bái sư (chưa có trong thiết kế NPC–NPC, cần chốt); tin đồn về sức lan xa như tin sự việc; NPC tự thu liễm; phe (thế lực) vẫn so sức thật.

---

# Phụ lục AF (2026-12-17): NPC chủ động bái sư, đổi thầy (`demo/he/truyen_thu.js`, tắt `?bs=0`)

**Chốt:** đang thiếu tâm pháp hoặc bình cảnh thì đi xin; thầy nấc ≥ 5, được ước lượng hơn một đại cảnh giới, cùng nơi hoặc nơi kề; đã có thế lực chỉ bái trong phe; thầy xét như khi tự chọn trò; từ chối thì 6 tháng sau mới xin. **Đổi thầy:** được, khi đã theo thầy cũ ≥ 24 tháng và người mới hơn thầy cũ một đại cảnh giới; thầy cũ biết: đồng ý (thành bạn) hoặc không (người trọng nghĩa ở lại, người khác vẫn đi, thầy cũ oán). Số tạm ở `TRT.CF.bai`.
**Sửa lỗi:** trò nhận trong lúc chơi không có quan hệ `thay_tro` (không được chỉ điểm, vẫn thách đấu thầy); câu chỉ điểm có thể ghi trò dạy thầy; tag `ham_vo`/`kien_tri` không tồn tại → `tham_vo`/`nhan_nai`. Thầy tự nhận trò cũng theo luật cùng phe.
**Đo 156 NPC (84 tháng):** 52 lần bái sư, 65 lần bị từ chối, 4 lần đủ điều kiện đổi thầy (1 thuận, 1 trái ý, 2 ở lại), 57 đang có thầy. Sang tháng ~340 ms. Lưu/nạp, tất định đạt; bot 60 ngày 0 lỗi.
**Còn mở:** `ham_vo` còn ở `gia_vat.js`; nhiều chỉ điểm hơn làm công pháp NPC lên nhanh hơn — xét lúc cân bằng.

---

# Phụ lục AG (2026-12-17): chí hướng và sở nguyện của NPC (`demo/he/chi_huong.js`, tắt `?chh=0`)

**Chốt:** khung đề xuất + người dùng thêm ngao du, kết giao, vào thế lực; sở nguyện nhỏ: bồi dưỡng đệ tử, tìm đạo lữ, thám hiểm bí cảnh, sát sinh, diệt yêu thú.
**Đã làm (số tạm ở `CHH.CF`):** 1 chí hướng + ≤2 sở nguyện theo tính cách, hoàn cảnh. Báo thù / lên chức: thiếu vừa thì tập dồn, thiếu xa thì giao du, nhờ. Ngao du, diệt yêu thú có chuyến đi riêng. Kết giao chủ động tăng thân. Vào thế lực: người tự do được nhận chức thấp nhất. Đạo lữ NPC–NPC (nhãn `dao_lu`, khác giới, thân ≥55 hai chiều). Bồi dưỡng ×3 thu trò / truyền công; bí cảnh ×2,5 lập đoàn; sát sinh ×2 thách đấu / ám sát.
**Đo 156 NPC, 36 tháng:** an cư 60 · cầu đạo 32 · kết giao 25 · lên chức 24 · ngao du 12 · vào thế lực 3; 5 đôi đạo lữ; 1 người vào thế lực. Tỉ lệ lượt tập: an cư 5 %, ngao du 6 %, cầu đạo 21 %, báo thù 53 %. Sang tháng ~360 ms. Lưu/nạp, tất định đạt; bot 0 lỗi.
**Chưa làm:** người chơi chưa xem được chí hướng của NPC; thiếu xa mà "bỏ cuộc"; đạo lữ chưa có tác dụng riêng (sống chung, hộ pháp); NPC chưa tự nói ra chí hướng.

---

# Phụ lục AH (2026-12-17): chí hướng 1 chính + 2 phụ (thay cách chia của AG)

**Chốt:** một danh sách chung; chính mức 1, phụ mức 0,4 (tối đa 2); thêm làm giàu, tinh thông nghề, hành hiệp, dương danh; gán theo trọng số tính cách + hoàn cảnh; cặp khắc không đi cùng; hệ số cộng phần chênh rồi chặn 0,3–3; thiếu quá xa thì đi bước đệm (bái sư / tìm thế lực); vào thế lực xong dễ chuyển sang lên chức; có đạo lữ thì dễ thêm che chở.
**Đo 156 NPC, 36 tháng:** chính đông nhất an cư 28, lên chức 26, làm giàu 16; TB 1,37 phụ / người; 8 người đang đi bước đệm; 3 đôi đạo lữ; thách đấu 223 (trước 290), bắt theo truy nã 4. Sang tháng ~355 ms. Lưu/nạp, tất định đạt; bot 0 lỗi.
**Chờ chốt:** chí hướng ác (xưng bá, cướp đoạt); chí hướng tự hình thành cho người mới / đổi theo trải nghiệm.

---

# Phụ lục AI (2026-12-17): chí hướng ác, tà tu, sát nghiệp, đổi theo trải nghiệm

**Chốt:** thêm xưng bá, cướp đoạt, tà tu. Tà tu giết người thì tăng tu vi + chỉ số (kiểu ăn linh thực), lấy đồ trên người. Có điểm sát nghiệp; đánh quái không tính; giết người chỉ làm tăng tiếng giết chóc; chính phái tự tìm tới ngăn. Làm cả đổi theo trải nghiệm.
**Cơ chế (demo/he/ta_dao.js, chi_huong.js; số tạm):**
- Sát nghiệp p.satn +1 mỗi mạng người. Không tính: quái, phản đòn tự vệ, trừ kẻ đã có ≥3.
- Hút công: 0,25 nấc × (nấc nạn nhân / nấc mình), trần 0,375; phụ ×0,4. Lấy bạc, đồ.
- Sát khí: người nhìn thấu thấy được; người khác biết qua tin lan. Chính đạo, triều đình, người hành hiệp biết thì tìm tới (≤3 chặng), đủ sức thì trừ.
- Cướp đoạt: đánh người yếu hơn, lấy 30 % bạc + một món, mang tiếng bất nhân.
- Trải nghiệm (p.kl, phai dần): thua thách đấu, bị cướp, được giúp, mất bạn, túng thiếu làm đổi trọng số, đủ nặng thì đổi chí. Người mới vào đời "chưa rõ" 6 tháng.
**Đo 156 NPC:** 5 năm chết 32 (tắt tà đạo 26). 3 năm: nhiều nhất 5 người theo tà tu, 14 lần hút, 2 lần bị chính đạo trừ. Ép 6 người nấc 5 làm tà tu: cả 6 chết trong 5 năm. Lưu/nạp, tất định đạt; bot 0 lỗi; sang tháng ~390–400 ms (trước ~355).
**Còn:** người chơi chưa có sát nghiệp; chưa đo lại độ tăng trung bình sau khi đổi hút sang tỉ lệ thẳng.

---

# Phụ lục AJ (2026-12-17): đường hình thành từ quan hệ, sát nghiệp cho người chơi

**Đường từ quan hệ (p.kl, hằng tháng hoặc theo việc):** có thầy → tinh nghề; có trò → bồi dưỡng, che chở; bạn thân cùng nơi → kết giao, đạo lữ; không bạn không thầy → ngao du, an cư; bạn đã có thế lực → vào thế lực; lây chí của thầy / bạn thân; thắng thách → dương danh, xưng bá; được vật bí cảnh → bí cảnh, diệt yêu; giết người → sát phạt, tà tu, cướp đoạt; bị ám hại → sát phạt, an cư; bị thương → an cư, diệt yêu.
Người không sẵn ác tính vẫn sa ngã được khi trải đủ nhiều (p.kl ≥ 0,5; chính trực / nhân từ thì không).
**Người chơi:** kết liễu người → sát nghiệp +1, mang tiếng sát nhân; từ 3 thì người chính đạo biết được sẽ tìm tới (Ứng chiến / Bỏ chạy 50 %; thua thì đại thương), cách nhau ≥3 tháng.
**Đo 156 NPC, 5 năm, không ép:** cả 20 chí hướng đều có người theo từ đầu và có người chuyển sang sau (trừ báo thù: chỉ hình thành sau). Chết 51 (tắt tà đạo 32): tà đạo làm tăng khoảng 19 mạng, chờ cân bằng. Tà tu đi săn cách nhau ≥12 tháng. Lưu/nạp, tất định đạt; bot 0 lỗi.
**Còn:** người chơi chưa hút công (chưa chốt); nhánh người chơi thắng chính đạo và dòng sát khí khi nói chuyện chưa xem trên màn hình.

---

# Phụ lục AK (2026-12-17): người chơi hút công, siết tà tu, đo có / không chí hướng

**Chốt:** người chơi hút công được (lựa chọn «Kết liễu và hút công»); sau này cân nhắc đòi công pháp riêng. NPC: chỉ người có tính tà ác / tàn bạo (không chính trực, nhân từ, không chính phái) mới theo tà tu; bỏ đường sa ngã vào tà tu.
**Đo 156 NPC, 5 năm, mỗi kiểu 1 lần (tắt = ?chh=0&ta=0 → bật):** sang tháng 384 → 378 ms · chết 46 → 40 · nấc tăng 0,65 → 0,69 · đổi nút 945 → 1369 · thách 593 → 462 · tỉ thí 790 → 639 · trộm 1354 → 1170 · giúp 187 → 96 · bắt theo truy nã 7 → 19 · cặp thân 506 → 425 · cặp thù 36 → 30 · bạc giữa 1062 → 890 · đạo lữ 0 → 7 · tà tu 4 (đủ tính cách: 27 người).
**Cần xem:** đổi chí theo trải nghiệm 329 lần (~2 lần / người / 5 năm): tín hiệu quan hệ hằng tháng (bạn thân, ở một mình) tự dồn qua ngưỡng đổi → đề xuất chỉ việc đã xảy ra mới làm đổi giữa chừng, quan hệ chỉ tính khi chọn lại. Giúp nhau giảm một nửa: chưa rõ nguyên do.

---

# Phụ lục AL (2026-12-17): quan hệ hằng tháng chỉ tác động chí phụ

**Chốt:** tín hiệu trạng thái hằng tháng (thầy trò, bạn thân, ở một mình, bạn có thế lực, bị thương, túng thiếu, lây chí của thầy / bạn) dồn vào p.kqh, chỉ thêm hoặc thay chí PHỤ. Chí chính chỉ đổi giữa chừng do biến cố (p.kl). Khi chọn chí mới, chí chính vẫn bốc theo tính cách + biến cố.
**Đo 156 NPC, 5 năm:** đổi chí chính vì trải nghiệm 329 → ~110; đổi chí phụ ~235. Phần chí hướng tốn 3,3–3,8 ms / tháng, tà đạo 0,25 ms, trên tổng 340–395 ms. Cùng cấu hình chạy hai lần ra kết quả khác nhau (chết 41 / 37, giúp 136 / 83, ms 378 / 343) nên chênh lệch tốc độ có / không chí hướng nằm trong dao động. Giúp nhau: bật 83–136, tắt 187–198 (thấp hơn thật, chưa rõ nguyên do).

---

# Phụ lục AM (2026-12-17): vì sao có chí hướng thì NPC giúp nhau ít đi

Đo 156 NPC, 36 tháng. «Giúp» cần: bạn thân (hảo cảm ≥35) ở cùng nơi + người giúp tốt bụng + người kia đang túng (bạc < 6 tháng lương).
- Số lượt người túng như nhau (259 / 279), số bạn mỗi người như nhau (1,68 / 1,82).
- Bạn ở cùng nơi: 0,92 (bật) / 1,35 (tắt); bạn tốt bụng cùng nơi 0,16 / 0,32. Giúp 51–59 / 102.
- Bật chí hướng nhưng tắt chuyến đi theo chí hướng (CHH.chuyen, CHH.hsDi): bạn cùng nơi 1,34, tốt bụng 0,29, giúp 77 (phần còn chênh đi theo số lượt túng ít hơn trong lần chạy đó).
**Kết luận:** do NPC đi xa bạn hơn (ngao du, diệt yêu, đi nhiều hơn), không phải lỗi. Chưa chỉnh.

---

# Phụ lục AN (2026-12-17): túng quá thì tới tìm bạn ở nút khác; soát việc trộm

**Đã làm (`di_chuyen.js`, tắt `?xg=0`; số tạm):** bạc dưới 3 tháng lương, có bạn thân tốt bụng có của ở nút khác ≤3 chặng → chuyến `xin`; bạn đi nơi khác thì tìm theo; tới nơi được giúp luôn; 6 tháng một lần. Đo 36 tháng: 3–6 chuyến trên 156 người (hiếm), lần cuối 3/3 được giúp. Lưu/nạp, tất định đạt; bot 0 lỗi.
**Trộm (đo 36 tháng):** ý định 6 210 → bỏ 75 %, đổi sang chế giễu 15 %, trộm thật 10 % (627). Bị bắt 129 (20 %): giam 1 tháng, phạt 30 % bạc; nạn nhân nghi thì sinh thù. Lỗ hổng: trộm KHÔNG sinh tiếng xấu; 67 kẻ trộm, 10 kẻ đứng đầu làm 49 % số vụ (đứng đầu 38 vụ), hầu như không ai thù. **Đề xuất, chờ chốt:** bị bắt thì mang tiếng bất nhân; tái phạm giam lâu hơn; HQ tính cả tiền án của mình.

---

# Phụ lục AO (2026-12-17): hậu quả cho việc trộm

**Chốt:** người bị trộm ghi thù; bắt quả tang thì chọn tấn công / bỏ qua / hô hoán; không bắt tại trận thì có tỉ lệ phát hiện và báo quan; án quan phủ lan khắp nút; kẻ bị bắt mang tiếng bất nhân; tái phạm giam lâu hơn, dễ bị nghi hơn, nên tự e dè.
**Số tạm (`XH.CF.hauTrom`, `HQ.CF.anTrom`):** phát hiện 60 % → báo quan; tiền án `p.tienAn`: giam ×(1 + 0,6 × án, trần 4), dễ bị bắt +40 %, bị nghi +15 % mỗi án; giá pháp luật khi cân nhắc ×(1 + 0,35 × án); hô hoán: cả nút biết, khả năng bắt ×2. Án trộm và mưu hại đều mang tiếng bất nhân.
**Đo 36 tháng (trước → sau):** vụ trộm 627 → 359; kẻ đứng đầu 38 → 33 vụ; 10 kẻ đầu chiếm 49 % → 41 %; 114 vụ báo quan, hô hoán 78, đánh 41, bỏ qua 50; 24 người bị bắt từ 2 lần. Lưu/nạp, tất định đạt; bot 0 lỗi.
**Còn:** vài kẻ trộm quen tay vẫn làm hàng chục vụ (người đứng đầu mới bị bắt 2 lần), ít ai còn thù nặng với họ; tiền án chưa có thời hạn xoá.

---

# Phụ lục AP (2026-12-17): siết án trộm thêm; lùi N15, N16

Trộm: giam gốc 3 tháng (trước 1), mỗi tiền án ×+1,5 (trần ×12), dễ bị bắt +80 %, phạt 30 % bạc + 20 % mỗi án (trần 90 %), giá cân nhắc ×(1 + 0,6 × án). Đo 36 tháng: 359 → 282 vụ; người đứng đầu 33 → 20 vụ; lưu/nạp, tất định đạt; bot 0 lỗi.
**Người dùng 2026-12-17:** lùi N15 và N16. Việc đang bàn: gia đình, người mới, gia đinh (the_gioi/132).

---

# Phụ lục AQ (2026-12-17): đợt 3 quan hệ — thù kẻ trộm nhớ lâu, tiền án có hạn

- Người bị trộm mà biết kẻ nào (trừ khi bỏ qua) thêm mức sàn thù `o.san` +25 (trần 60), phai ~11/năm thay vì 0,6/ngày.
- Tiền án: cứ 36 tháng không tái phạm thì xoá một án (`XH.tienAn`).
- Đo 36 tháng (bật / tắt): vụ trộm 278 / 300; số người còn thù (≥ 20) với 10 kẻ trộm nhiều nhất 17 / 14. Lưu/nạp, tất định đạt; bot 0 lỗi.
- **Tác dụng còn nhỏ:** phần lớn vụ trót lọt người mất không biết kẻ nào, nên không có gì để nhớ.

---

# Phụ lục AR (2026-12-17): người giỏi thu hút người khác (`demo/he/suc_hut.js`; tắt `?hut=0`)

- Giỏi hơn hẳn = hơn một đại cảnh giới hoặc chiến lực ≥ 1,5 lần; phải biết: cùng nơi, hoặc nơi kề mà đã nghe tiếng.
- Người có chí cầu đạo / kết giao / dương danh chủ động làm thân → bái sư (chưa có thầy, cùng phái hoặc không phái) hoặc thỉnh giáo (được một buổi tu luyện). Người hay ghen thì ganh đua.
- Người giỏi được từ chối; mỗi người chỉ nhận 3 người một năm.
- Đo 60 tháng: làm thân 91 lần, thỉnh giáo 21, ganh đua 42, bái sư qua đường này 1. Số bái sư chung 45 (bật) / 45 (tắt): đường bái sư cũ đã làm gần hết phần này, nên cái mới là làm thân, thỉnh giáo và ganh đua.
- Lưu/nạp, tất định đạt; bot 0 lỗi.


---

# Phụ lục AS (2026-12-19): chí hướng thành TAG của CHON

**Chốt:** chí hướng tác động hành động qua tag (đồng nhất với CHON), không qua hệ số nhân riêng. `CF.boi[chí][việc] = m` giờ nạp vào công thức việc thành tag `ch_<chí>`: m<1 → (m−1) (đúng bằng nhân m khi mức 1; phụ 0,4 cũng khớp), m>1 → (m−1)·`CF.kTag` (2,5, tạm; cộng điểm). Trọng số tag `ch_<chí>` = mức (1 chính, 0,4 phụ) qua `CHH.wThem` móc vào `NHQ.wThem`. Áp lực tag tăng đều và giảm sau khi làm → việc theo chí tự xoay vòng, không chiếm hết giờ. `p.chf` chỉ còn bối cảnh khoảng cách sức (bảo thù / lên chức) qua `CHON.boiNpc`.
**Đo 12 tháng làng 013 (cũ → mới):** nấc TB 6,898 → 6,872; bạc TB 2099 → 2000; nội công TB −1,3 %. Hình dạng giờ từng chí cùng hướng: cầu đạo tu luyện 3,1 → 5,2; kết giao giao du 4,3 → 7,7; làm giàu đi chợ 7,7 → 5,4 (còn cao hơn 4× người khác). DOL 4 làng: 0 lỗi, tất định, lưu/nạp đạt. Cân số `kTag` để lúc cân bằng.

---

# Phụ lục AT (2026-12-19): bỏ cuộc khi thiếu xa (B3) + đạo lữ có tác dụng riêng (B4)

**B3 — chí thiếu xa, cân nhắc qua CN** (`chi_huong.js` `CHH.xaChi`; `cn_danh_muc.js` hd `ch_tiep` / `ch_buoc` / `ch_bo`, yếu tố `hy_vong`, `het_hy_vong`, `nhe_nhom`, `ngai_bo`): báo thù / lên chức mà sức < nửa người phải vượt → đếm tháng `p.xaT`; từ tháng `CF.xaCho` (6) mỗi tháng tự cân nhắc: tiếp tục (lợi = giá trị chí × khả năng với tới; hại = nỗi khổ tăng theo tháng), đổi cách (bái sư / tìm thế lực, hy vọng ×1,8), bỏ (lợi = nhẹ người; hại = tiếc chí). Bền chí / trung thành tin hơn và tiếc hơn; da nghi / nhạt gắn buông dễ. Bỏ → nghỉ `CF.nghiBo` (36) tháng không chọn lại chí đó (`p.nghi`), báo thù thì bỏ mục tiêu. Đo 36 tháng làng 013: đổi cách 14, tiếp tục 8, bỏ 4 (ít vì ít người thiếu xa: 3–5 / lúc). Số tạm: `valThu` 10, `valChuc` 6, `cucThang` 0,5.
**B4a — bảo vệ**: `gd_xau.js` ra mặt khi thấy người quý bị hại: hd CN `bv_ra_tay` / `bv_len_tieng` / `bv_binh_yen` (lợi: quý nạn nhân + nghĩa vụ người nhà / đạo lữ; hại: ngại sức kẻ kia, bị thương ngại gấp đôi), cổng cuối `HQ.can` giữ. Đạo lữ chưa ở chung cũng ra mặt. (Hộ vệ `bat_coc.js` và hô hoán `nho.js` còn là luật, để lượt rà toàn bộ hành động.)
**B4b — song tu**: `yeu_doi.js` hành động đôi `gd_song_tu` chỉ cho người yêu / vợ chồng, công hai bên × thêm `CF.nSong` (1,2); người cô độc / nhạt gắn / dè dặt ít chọn (`mo`). Đo 24 tháng: song tu 29 / cùng luyện 75. **Chưa làm: "giảm cooldown tu luyện"** (chưa thấy cooldown tu luyện nào để giảm; cần người dùng nói rõ).
**B4c — ở nhà đối phương**: đạo lữ ở nhà nhau gần như không tốn (cơm, hầu loãng, nguy trộm × 0,15; mang ơn × 0,1); người nhà × 0,6. Ghi chú: hiện không có đường "ở nhờ làm giảm hảo cảm" nào; phần này là khoản hại trong cân nhắc của chủ / khách.
**B4d — giải trừ**: `boNhau` hạ hảo cảm hai chiều `CF.giamBo` 30 (chia tay) / `CF.giamLy` 50 (ly hôn), cộng hận +15 như cũ.
**B4e — ra mắt**: cưới đã có `QHN.giaPha` (hai bên gia phả quen và quý nhau thêm) — coi là ra mắt; chưa thêm sự kiện riêng cho người yêu chưa cưới.
**Kiểm:** DOL 4 làng 0 lỗi, tất định, lưu/nạp đạt. Chat riêng: để sau.
**Bổ sung AT (chỉ điểm đạo lữ):** `chi_diem_npc.js` — dạy đạo lữ không tính vào `CF.moiNam` (12 lượt/năm), được thêm 1 suất ngoài `toiDa`/tháng, đạo lữ xếp ưu tiên đầu và tự là đối tượng hợp lệ. Đo 24 tháng làng 013: 15 lần dạy đạo lữ. Cùng luyện / hẹn: đã sẵn `henMaxDoi` 2 (người thường `henMax` 1) và hạn giờ 10 giờ/tháng; không có khoảng cách "n tháng" nào giữa hai lần cùng luyện trong code.

---

# Phụ lục AU (2026-12-19): sát khí thay sát nghiệp (B6)

**Chốt người dùng:** bỏ sát nghiệp vĩnh viễn; danh tiếng xấu và tốt chạy song song, không bù trừ, lan theo tin đồn (đã có: `tin_npc.js` tiếng xấu theo loại `p.tx` + tin lan; `danh_vong.js` độ nổi tiếng `p.nd`; hai hệ riêng, không trừ nhau). Sát khí chỉ có sau giết người, giảm dần về 0 trong tháng giết + hết tháng sau, giết tiếp thì cộng thêm; tác dụng chính là cho người nhà nạn nhân và quan phủ rò la; đan dược (khó kiếm) tiêu sát khí.
**Cơ chế (`ta_dao.js`, `dan.js`; số tạm ở `TA.CF`):** `p.sk` (người chơi `S.sk`) +`skMoi` 1 mỗi mạng (trần 5), −`skGiam` 0,5 mỗi tháng; `p.skNan` = ≤5 nạn nhân gần nhất. Không tính: quái, phản đòn tự vệ, nạn nhân đang có sát khí ≥ `skMien` 1. `TA.roLa(q, X)`: quan phủ (phe triều đình) hoặc người nhà của một nạn nhân trong `skNan` → tìm tới (≤3 chặng) trừ (NPC và người chơi dùng chung đường `tru` / `nc`). Bỏ vai trò "mọi người chính đạo tự tìm tới". Tán Sát Đan (`dan.js` `tan_sat`, mở dải 2, giá ×8): tiêu `he`·hiệu quả sát khí.
**Kiểm:** giết 2 mạng → sk 2 → phai 1,5 / 1 / 0,5 / 0 qua 4 tháng; `roLa` đúng với người nhà và quan; đan tiêu 1,05 từ 3; DOL 4 làng đạt (không lỗi, tất định, lưu/nạp đạt).
**Chưa làm:** quan phủ rò la bằng điều tra thực (hiện = người có sẵn trong 3 chặng); đan vào danh sách bán / mức hiếm riêng (hiện theo luật chung dược điếm); NPC tà tu tự uống đan.
**Bổ sung AU (3 phần còn lại, 2026-12-19):**
- **Rò la điều tra thật** (`ta_dao.js` `TA.dieuTra`): người nhà nạn nhân / quan phủ trong tầm phải tích tiến độ `q.dtr[kẻ giết]` — mỗi tháng `dtMoi` 0,5 × (0,6 + 0,8·tinh mắt / đa nghi) × (cùng nút 1, khác nút `dtXa` 0,5) × sát khí (≤1); đủ 1 mới tìm tới; hết sát khí thì xoá tiến độ. Đo: quan cùng nút 0,3 → 0,45 → 0,6 (có người truy từ tháng 3).
- **Tán Sát Đan hiếm riêng** (`dan.js` `DAN.tsKho`): mỗi dược điếm giữ tối đa `tsCap` 2 viên, bù 1 viên mỗi `tsHoi` 6 tháng (`S.danTS`); hết thì người chơi / NPC không mua được.
- **NPC tự uống đan** (`cn_danh_muc.js` hd `dung_tan_sat`, yếu tố `tru_sat`; gọi ở `ta_dao.js` `uongDan`): lợi = nguy bị truy (2·sát khí + 4 × số người đang truy), hại = tiếc bạc (`giu_tien`); điểm > 0 và mua được (`DAN.thu`, cần nấc ≥ 5 vì đan mở dải 2) thì uống. Đo: NPC sát khí 3 uống ở dược điếm, hết sát khí sau 3 tháng.
- DOL 4 làng đạt.

---

# Phụ lục AV (2026-12-19): hiển thị cho người chơi (B7)

- **Chí hướng NPC:** NPC tự nói khi trò chuyện đã có (`QHN.keChuyen`: đủ thân thì kể chí chính + một chí phụ). Mới: lần nào người chơi nghe được thì ghi `S.nghe[id] = {ch, sn, t}`; hồ sơ NPC có mục «▾ Tâm nguyện» (chính / phụ, nghe cách bao nhiêu tháng, «có thể đã đổi» nếu ≥ 6 tháng mà NPC đã đổi chí). Chỉ hiện điều đã nghe, không lộ thẳng `p.ch`.
- **Đạo lữ:** hồ sơ đạo lữ có dòng «Người yêu / Vợ / Chồng · song tu cách đây n tháng · có con: bật/tắt · thai kỳ tháng k/9».
- **Người chơi:** bảng danh vọng (`DV.html`) thêm dòng sát khí (còn khoảng mấy tháng, bao nhiêu người đang tìm tới / dò la, nhắc Tán Sát Đan) và dòng thai kỳ.
- Kiểm: dữ liệu chuỗi nút / bảng đúng (đạo lữ ép tay); DOL 2 làng đạt. **Chưa xem trực tiếp khung hồ sơ NPC trên màn hình** (chưa mở được qua thao tác chuột). Console có vài lỗi `ghiTin` ở các trang kiểm tay cũ (trạng thái ép tay); các lần DOL sạch không lỗi.

---

# Phụ lục AW (2026-12-19): nguồn không tất định (B8) — kết luận

**Ghi chú cũ ở AK** («cùng cấu hình chạy hai lần ra kết quả khác nhau: chết 41 / 37, giúp 136 / 83») **không phải lỗi của mô phỏng.** Đo lại: hai iframe sạch, cùng làng (ép `Math.random` lúc bấm vào ván), 20 ngày + 24 tháng: băm trạng thái NPC (nấc, bạc, tu vi, chết, nút, đạo lữ) **trùng khít** (chết 58, 3000 sự kiện cả hai); 12 tháng cũng trùng. Đếm gọi `Math.random` trong cả đường tháng và đường ngày: **0 lần** — mọi đường đều qua `RNG.bam` / `rK`. Hai lần đo cũ khác nhau là vì mỗi lần vào ván là làng và khởi tạo khác (không ép hạt), không phải mô phỏng.
**Còn dùng `Math.random` thô:** chỉ ở nhánh dự phòng khi `rK` chưa có (`tin_lan.js`, `suong_mu.js`, `bi_canh.js`, `ket_tran.js`, `mi_dao.js`, `truy_sat.js`, `cong_chan.js`, `biet.js`; không chạy vì `rK` luôn có) và một chỗ thật: hái / săn của người chơi `tu_tim.js` `haiNg` — đã đổi sang `rK('ntt', ngày, …)` (tất định theo ngày). Mặc định `CHON.chon` / `npc_hq.js` (`r || Math.random`) luôn được truyền `r` từ đường thật.
**Cách kiểm lại:** hai iframe cùng làng, so băm; xem script ở phiên 2026-12-19 (có thể thêm vào `do_nhieu_lang.js` nếu cần). DOL 2 làng đạt sau sửa.
