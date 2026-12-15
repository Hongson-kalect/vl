# 128 — Rà soát hệ "NPC sống" N1–N7b (2026-12-15)

Nguồn: 7 sub-agent đọc tĩnh từng module (bắt cóc `bat_coc.js`; ám sát / thuê / giao tranh `nho.js`; thang thù `hau_qua.js`; báo thù `bao_thu.js`; chữa thương `chua_thuong.js`; di chuyển `di_chuyen.js`; thế lực + sổ sự `the_luc_qh.js`, `su.js`). **Chưa chạy đo, chưa kiểm lại từng dòng** — mục "cần xác nhận" ghi riêng. Yêu cầu người dùng: bàn **loại bỏ trước, thêm sau**.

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
