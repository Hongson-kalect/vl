# 166 — Hệ lời thoại, dẫn truyện, mô tả, nhắc nhở (đặc tả, 2026-12-21)

> **Trạng thái: bản nháp; 5 câu §6 lấy theo đề xuất, ghi ở `CAN-DUYET-LAI.md`; khung code đã có 2026-12-23 (§3.8), chưa viết nội dung; đã có bản giao việc 10 cụm ở `the_gioi/loi_thoai/`.** Mọi số **tạm**.
> Người dùng 2026-12-21: «Voice line … ý mình là lời thoại trong game, dẫn truyện. Game có nhiều sự kiện và hành động, cùng với các cụm tính cách, điều này đòi hỏi 1 lượng text khá lớn để thiết kế xuyên suốt các nhiệm vụ, cốt truyện, hành động, mô tả, cũng như lời đáp, nhắc nhở trong game».

## 1. Đích
Một **hệ văn bản** để viết được khối lượng lớn mà không vỡ: mỗi câu gắn với **ngữ cảnh**, **tính cách và thái độ người nói**, **tình hình** (cờ `165`); có biến và câu dự phòng, nên viết thêm câu nào là game dùng ngay, thiếu câu nào cũng không trống. Rồi viết nội dung **theo đợt**, bắt đầu từ chỗ người chơi đọc nhiều nhất.

## 2. Hiện trạng
| Phần | Đang có | Vấn đề |
|---|---|---|
| Nhật ký, lời đáp | **563 lệnh `log(...)`** với câu viết thẳng trong code (`demo.js`, `he/*`, `ui/*`, `dd/*`) | Một câu một chỗ, không theo tính cách, khó sửa hàng loạt, khó dịch |
| Sự kiện | 1.148 sự kiện, **4.096 bước** có lời (~1,6 MB trong `data.js`), sinh từ `the_gioi/du_lieu` | Lời gắn từng bước, không đổi theo người nói |
| Hộp thoại | `ui/hoi_thoai.js`: khung kiểu VN, chữ hiện dần, chọn Chào / Trò chuyện / Biếu quà / Nhờ giúp; thái độ 5 mức (tin cẩn → thù địch) | Lời chào, lời đáp ít và chung |
| Tính cách | 33 tag trong 6 trục: thiện ác, gan nhát, ham muốn, nhìn người, gắn bó, cách sống (`tinh_cach.json`) | Chưa dùng cho lời |
| Dẫn truyện | Thiên Cơ (`112`, `dd/dan_dat.js`) | Riêng một tuyến |

## 3. Thiết kế

### 3.1 Kho câu
Dữ liệu ở `the_gioi/du_lieu/loi/*.json` (mỗi nhóm một file), xuất qua script ra `demo/data_loi.js`. Một mục:
```
{ khoa: "quan_tro.het_cho",                 // ngữ cảnh, phân cấp bằng dấu chấm
  khi: "het_cho && ta.tham",                 // cờ 165 + điều kiện người nói / người nghe (tuỳ chọn)
  cau: [ "Hết phòng rồi {ban} à. Thêm {gia} thì {toi} dọn kho cho ngủ.", "…" ],
  nang: 1 }                                  // trọng số
```
- **Điều kiện người nói:** `ta.<tag>` (tính cách), `ta.td >= than_thien` (thái độ với người chơi), `ta.than_phan`, `ta.nghe`; người nghe: `nghe.co_danh`, `nghe.truy_na`, `nghe.cung_the_luc`…
- **Chọn câu:** lọc mục khớp → lấy mục **khớp nhiều điều kiện nhất** → chọn biến thể theo hạt (người nói, ngày, khoá: tất định) và **tránh lặp** câu vừa dùng với cùng người. Không mục nào khớp thì **lùi về khoá cha** (`quan_tro.het_cho` → `quan_tro` → `chung`), cuối cùng là câu trung tính. Không bao giờ trống.

### 3.2 Bảy loại lời
| Loại | Ví dụ khoá | Người đọc thấy ở |
|---|---|---|
| Lời thoại NPC | `chao`, `tro_chuyen`, `tu_choi`, `dong_y`, `mac_ca`, `de_doa`, `cam_on`, `xin_giup` | hộp thoại |
| Dẫn truyện | `vao_noi.<nút>`, `doi_mua`, `su_kien.<mã>.mo` | hộp thoại, đầu tháng |
| Mô tả | `noi.<nút>` theo bản sắc `163` + cờ (`yen` / `hon_loan` / `le_hoi`…), `nguoi` theo điều đã biết | thẻ nơi, thẻ người |
| Lời đáp hành động | `hd.<id>.thanh` / `.bai` / `.mot_phan` (theo nhánh cờ `165`) | nhật ký |
| Nhắc nhở | `nhac.doi`, `nhac.thuong`, `nhac.binh_canh`, `nhac.tin_moi`, `nhac.het_bac` (giọng người kể, không hiện số) | nhật ký, thông báo |
| Tin đồn | `tin.<loai>` theo người kể (tính cách đổi cách kể, có thể sai) | trò chuyện, quán |
| Nhiệm vụ, cốt truyện | bước sự kiện giữ như cũ; câu mới cho sự kiện sinh từ áp lực `154` | hộp thoại sự kiện |

### 3.3 Giọng theo tính cách và xưng hô
- **Mỗi trục tính cách một nét giọng** (bản hướng dẫn viết): chính trực nói thẳng, tà ác mỉa, âm hiểm vòng vo, nhút nhát ngập ngừng, hiếu thắng khoe, tham lam nhắc tiền, hào phóng mời, khinh người trịch thượng, đa nghi hỏi lại, tò mò hỏi han… Câu viết cho tag cụ thể khi cần; không có thì dùng câu theo thái độ.
- **Xưng hô tính tự động** (`{toi}`, `{ban}`): theo tuổi, giới, thân phận, nấc, thái độ, quan hệ (đồng môn, thầy trò, người nhà): ta / ngươi, tại hạ / các hạ, lão phu, tiểu nữ, sư huynh, cô nương, tiểu tử, đạo hữu, đại nhân… Bảng xưng hô là một file dữ liệu riêng, sửa một chỗ đúng cả game.

### 3.4 Biến
`{ten}`, `{toi}`, `{ban}`, `{noi}`, `{nut}`, `{mon}`, `{gia}` (đọc ra chữ: «vài đồng», «một nén bạc»), `{the_luc}`, `{mua}`, `{nguoi:<id>}`… Biến thiếu thì câu bị loại khi chọn (kiểm khi xuất).

### 3.5 Viết theo đợt (người chơi đọc nhiều nhất trước)
| Đợt | Nội dung | Ước lượng |
|---|---|---|
| L1 | Nhắc nhở; lời đáp nhóm lõi (đi, nghỉ, mua bán, tu, chiến); chào / trò chuyện / từ chối theo 5 thái độ × 6 trục | ~60 khoá, ~700 câu |
| L2 | Mô tả 19 nơi bản thử theo bản sắc `163` × cờ (yên / bất ổn / loạn / lễ hội / thú hoạn / mùa) | ~120 khoá, ~500 câu |
| L3 | Lời đáp hành động theo cờ (`165` §3.5) | ~80 khoá, ~400 câu |
| L4 | Tin đồn theo người kể; sự kiện sinh từ áp lực (`154`), thú (`157`), nơi chốn (`164`: cáo thị đổi chính sách, kiến nghị) | ~100 khoá |
| L5 | Chuyển dần 563 `log(...)` sang khoá (file nào sửa thì chuyển file đó); bước sự kiện cũ giữ nguyên | dần dần |

- **Ai viết:** Claude viết nháp từng đợt theo hướng dẫn giọng; bạn đọc, sửa, đánh dấu câu hỏng. Kiểm tự động khi xuất: biến lạ, câu quá dài, câu trùng, khoá không có câu dự phòng.
- **Văn phong:** võ hiệp thuần Việt, câu ngắn, không hiện số trong lời nhân vật, không dùng tên riêng có thật (theo quy tắc đổi tên đã có).

### 3.6 Đa ngôn ngữ
Khoá giống nhau, mỗi ngôn ngữ một bộ file (`loi/vi/…`, sau này `loi/en/…`). Chưa dịch; chỉ chừa chỗ cho bản Steam.

### 3.7 Code dự kiến
`demo/he/loi.js` (mới): `LOI.noi(khoa, nguCanh)` → câu đã thay biến; `LOI.xung(a, b)` → cặp xưng hô. `log`, hộp thoại, thẻ nơi gọi `LOI`. Công cụ (số 28): `tools/he/x28_loi_giao_viec.py` sinh bản giao việc `the_gioi/loi_thoai/Cxx-*.md` + `khoa.json` (**đã làm**); `tools/he/x28_kiem_loi.js` kiểm file lời AI viết (**đã làm**); `tools/he/x28_xuat_loi.js` gom `the_gioi/du_lieu/loi/vi/*.json` + `xung_ho.json` ghi `demo/data_loi.js` (**đã làm**). Viết lời giao AI máy nhà / AI miễn phí theo `the_gioi/loi_thoai/README.md` (ý người dùng 2026-12-21).

### 3.8 Khung đã dựng (2026-12-23; người dùng: «ghi theo mã có nghĩa như i18n… biết khung và chưa cần ghi chi tiết»)
- **Chữ giao diện, nhãn, nhật ký:** `the_gioi/du_lieu/loi/vi/khung.json` (`"thue.khoa.het_suat": "Tháng này nơi đây đã đủ người làm"`), gọi `LOI.t(khoa, bien)`. Được có số và biến tự do.
- **Lời nhân vật:** `vi/Cxx.json` theo quy ước chung, gọi `LOI.noi(khoa, { p, bien })`. Chưa có câu nào.
- **Quy tắc từ nay:** cơ chế mới không viết câu thẳng trong mã, chỉ gọi mã khoá và ghi một câu khung ngắn vào `khung.json`. Tên khoá: `<cụm>.<việc>.<nhánh>`, không dấu, phân cấp bằng dấu chấm.
- Xuất: `node tools/he/x28_xuat_loi.js`; mã gọi khoá chưa có thì báo lỗi, không ghi.

## 4. Đo
- Phần câu người chơi gặp đến từ kho (so với chuỗi cứng) theo đợt.
- Số lần lùi về khoá cha / câu trung tính trong một năm chơi bot (khoá nào lùi nhiều là chỗ cần viết thêm).
- Câu lặp với cùng một NPC trong 12 tháng.

## 5. Rủi ro
- Khối lượng lớn, chất lượng không đều: hướng dẫn giọng + đợt nhỏ + bạn duyệt từng đợt.
- Tính cách quá lộ qua lời làm mất phần «đoán người» (`biet.js`): lời chỉ gợi nét, không gọi tên tính cách.

## 6. Đã chốt theo đề xuất (2026-12-21, chờ xem lại)
1. **Lời nằm ở dữ liệu** (JSON → `data_loi.js`), không viết trong code nữa (chuyển dần).
2. **Chọn câu:** khớp nhiều điều kiện nhất → biến thể theo hạt, tránh lặp → lùi khoá cha → câu trung tính.
3. **Xưng hô tự động** theo tuổi, giới, thân phận, nấc, thái độ, quan hệ, bằng một bảng dữ liệu.
4. **Thứ tự đợt** L1 → L5 như §3.5; Claude viết nháp, bạn sửa.
5. **Chừa chỗ tiếng Anh** (cùng khoá, file riêng), chưa dịch.
