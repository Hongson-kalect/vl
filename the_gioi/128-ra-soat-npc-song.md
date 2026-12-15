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
