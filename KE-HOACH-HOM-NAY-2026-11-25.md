# Kế hoạch hôm nay 2026-11-25: MVP Đại Dực có chân dung ghép

> Mục tiêu cuối ngày: **mở được một bản Đại Dực chơi được trên trình duyệt** (thợ rèn ở làng → bản đồ → địa điểm → NPC → sự kiện / mô phỏng → **lưu và tải lại**). Mọi NPC và nhân vật chính có **chân dung ghép lớp**, dùng đúng tham số nối cổ / làm mờ như web 8765, **không cần Postgres khi chạy**.
> Gốc code: `demo/` (lát cắt Đại Dực, theo Q3 trong `KE-HOACH-PHAT-HANH.md`). Hôm nay **chưa** chuyển sang Vite / Electron. Làm ngay trong `demo/` để có bản chơi được sớm. Việc tách `app/` để G0 (S03) làm sau.
> Ứng với các bước trong kế hoạch phát hành: S01 (sao lưu), S02 (phạm vi, bản ngắn), S07 (lưu game, bản tối thiểu), S10 (xuất chân dung), S24 (chân dung NPC tự động).

---

## Hiện trạng đã kiểm (sáng 2026-11-25)

| Mảng | Có sẵn | Thiếu cho MVP |
|---|---|---|
| Dữ liệu Đại Dực trong demo | `demo/data.js` 3,7 MB: 1.148 sự kiện, 95 lặp lại, 26 chuỗi chung, 210 khu có địa điểm, 98 bảng chức vụ, 238 thế lực, bản đồ | Đủ để dựng |
| Ảnh nền | Nền điểm 51, thế lực 20, bên trong 44, vùng yêu thú 23, ghim bản đồ (`demo/anh_nen/`) | Đủ |
| NPC demo | Mỗi nút 4 người (`taoNpc`, `taoNpcNut`), có `ten, cv` (chức vụ), `k` (thế lực), `vo`, `tinh` | **Không có giới / tuổi**; chân dung là SVG vẽ tay (`chan_dung.js`, `avatarNpc` trong `start.js`) |
| Chân dung ghép (DB) | 19 mặt (nam/nữ × trưởng thành/lão/gầy), mắt 48, mày 27, mũi 72, miệng 42 đã **approved**; tóc sau 80 + tóc trước 51, trang phục 301, trang sức/trang trí đều **pending** | Chưa có file xuất; logic ghép chỉ nằm trong `tools/anh/web/index.html` |
| Tham số ghép | Riêng từng mặt trong DB: `head_scale`, `neck_side_w`, điểm `outfit_neck`. Chung: `outfitLift / outfitFade / outfitFadeT / neckLen / neckFade` **chỉ nằm trong localStorage trình duyệt của bạn** (TODO 24/11 ghi: 0.07 / 0.25 / 0.33 / 0.14 / 0) | Phải lưu tham số chung về server để xuất ra file |
| Lưu game | Demo **chưa có** | Cần |

---

## Danh sách việc (theo thứ tự làm)

### 0. Dọn và sao lưu (~20 phút) — S01
- [x] 0.1 Đổi tên `tools/anh/t182_heads_gay.py` → `t242_heads_gay.py` (trùng số với `t182_xuat_demo.py`), sửa tham chiếu trong TODO.md
- [x] 0.2 Quyết `t181_face_neck_thin.py` (nắn cổ bằng hình học, phiên trước làm dở): giữ làm công cụ hay xoá. Đề xuất giữ, ghi chú "không dùng" vì đã có mặt gầy vẽ mới
- [x] 0.3 Commit việc kiểu đầu gầy (mặt gầy, tag tuổi `gay`, lọc web, launch `anh_web`)
- [x] 0.4 `pg_dump` DB `thanhha_art` → `backup/db/thanhha_art_2026-11-25.sql.gz`
- **Xong khi:** `git status` sạch, có file dump

### 1. Chốt phạm vi MVP hôm nay (~15 phút, cần bạn trả lời) — S02 bản ngắn
- [x] 1.1 Vòng chơi: chỉ **thợ rèn làng** (nhân vật duy nhất đang mở); 3 nhân vật "sắp có" giữ khoá
- [x] 1.2 Bộ chi tiết dùng trong game: mắt/mày/mũi/miệng **approved**. Tóc và trang phục đang **pending hết**: dùng tất cả trừ `rejected` + loại theo cảnh báo, hay chỉ dùng danh sách bạn chọn nhanh? (đề xuất: dùng hết, thêm cờ `an_trong_game` để loại dần)
- [x] 1.3 Trang sức, trang trí mặt (sẹo, nốt ruồi, râu…), phụ kiện lưng: **hoãn** (pending, chưa có luật gán) hay bật ngẫu nhiên tỉ lệ thấp? (đề xuất: chỉ râu cho nam lão/trưởng thành, phần còn lại hoãn)
- [x] 1.4 Ghi quyết định vào cuối file này
- **Xong khi:** bạn trả lời 1.2 và 1.3

### 2. Lưu tham số ghép chung về server (~30 phút)
- [x] 2.1 Web 8765: nút "Lưu làm mặc định game" ghi `outfitLift, outfitFade, outfitFadeT, neckLen, neckFade, outfitOver` vào `tools/anh/outfit_lib/ghep_mac_dinh.json` (API mới `/api/compose_defaults`); khi mở web, đọc file này làm mặc định nếu localStorage trống
- [x] 2.2 **Bạn bấm nút đó trên trình duyệt đang dùng** (để lấy đúng giá trị bạn đã chỉnh). Nếu không tiện: dùng 0.07 / 0.25 / 0.33 / 0.14 / 0 theo TODO 24/11
- **Xong khi:** file JSON có đủ 6 giá trị

### 3. Xuất gói chân dung cho game (~1,5 giờ) — S10
- [x] 3.1 Script `tools/anh/t243_xuat_chan_dung.py`:
  - mặt: `_cut.png` → WebP; kèm `head_top, chin, cx, head_w, head_scale, neck_side_w, gender, age_group, shape` và **mọi điểm gán** (`face_slots`, gồm `outfit_neck`, điểm tóc, điểm skin)
  - chi tiết: mắt/mày/mũi/miệng/tóc trước/tóc sau/trang phục (+ râu nếu 1.3 đồng ý) → WebP; kèm trọng tâm, điểm riêng (`pts`), `props.scale`, `cut_top`, tag trang phục (`gioi, tuoi, role, pose, dang`)
  - tham số chung từ `ghep_mac_dinh.json`; thứ tự lớp như web
  - → `demo/chan_dung/` (ảnh) + `demo/chan_dung/goi.js` (`window.CD = {...}`, nạp không cần server)
- [x] 3.2 Đo dung lượng (mục tiêu < 25 MB; nếu quá: WebP q80, thu ảnh trang phục về chiều cao ≤ 900 px)
- **Xong khi:** mở `goi.js` trong Node đọc được, đếm đúng số mặt/chi tiết so với DB

### 4. Bộ ghép chân dung chạy độc lập (~2 giờ)
- [x] 4.1 Tách logic ghép trong `tools/anh/web/index.html` (`headK`, `outfitFit`, mặt nạ cổ áo: mờ dọc + chỉ mờ giữa cổ theo `neck_side_w`, kẹp cổ mặt `neckLen` + `neckFade`, co đầu quanh điểm cổ, đổi màu tóc bằng filter) sang `demo/ghep.js`
- [x] 4.2 Vẽ ra **canvas** (dùng `globalCompositeOperation` cho mặt nạ), trả về ảnh (dataURL / bitmap) để **nhớ đệm theo NPC**; khung: chân dung nửa người (thẻ NPC) và cả người (hộp thoại)
- [x] 4.3 Trang kiểm `demo/ghep_test.html`: cùng tổ hợp, đặt cạnh ảnh chụp từ web 8765 cho 6 trường hợp (nam/nữ × trưởng thành/lão/gầy)
- **Xong khi:** 6 cặp nhìn bằng mắt không lệch cổ, không lộ dải ngang, đầu cùng cỡ

### 5. NPC → bộ chân dung (~1,5 giờ) — S24
- [x] 5.1 Thêm `gioi` và `tuoi` (trưởng thành / lão / gầy) cho NPC lúc tạo (`taoNpc`, `taoNpcNut`), cố định theo seed; chức vụ có chữ nữ (bà, cô, nữ, y nữ, thánh nữ…) thì là nữ; trưởng lão / lão… thì là lão
- [x] 5.2 Bảng ánh xạ **chức vụ (98 bảng) → role trang phục (69 role)** `demo/chan_dung/cv_role.json`: tự động theo từ khoá + thế lực, ghi những chức vụ không khớp để bạn sửa tay; thiếu ảnh thì lùi về role gần nhất cùng giới, rồi về "dân thường"
- [x] 5.3 Chọn ổn định theo `hash(id NPC)`: mặt (đúng giới + nhóm tuổi), mắt/mày/mũi/miệng, tóc trước + sau (màu: đen cho trưởng thành, xám/bạc cho lão), trang phục (role + giới + tuổi + dáng, ưu tiên pose khoanh tay / tay buông)
- [x] 5.4 Nhân vật chính (thợ rèn): chọn role thợ rèn, cho đổi mặt/tóc ở màn bắt đầu (nút "đổi ngẫu nhiên")
- **Xong khi:** 200 NPC ngẫu nhiên đều có chân dung, không có ô trống, báo cáo số NPC phải lùi role

### 6. Gắn vào giao diện demo (~1 giờ)
- [x] 6.1 `avatarNpc` (thẻ NPC ở địa điểm, dải NPC) dùng ảnh ghép thay SVG; giữ SVG làm dự phòng khi gói chưa tải
- [x] 6.2 Hộp thoại / bảng NPC: chân dung cả người bên trái
- [x] 6.3 Màn bắt đầu: chân dung nhân vật chính
- [x] 6.4 Cảnh bên trong địa điểm: NPC đứng trên nền (cỡ theo khung), tối đa 5 như bản MVP cũ
- **Xong khi:** đi 3 nơi (làng, trấn, kinh đô), mọi NPC có chân dung, console không lỗi

### 7. Lưu game tối thiểu (~1 giờ) — S07 bản nhỏ
- [x] 7.1 Tuần tự hoá `S` + `NPCS` + seed + phiên bản (`v: 1`) → localStorage (ván lớn thì IndexedDB); 1 ô tự lưu (mỗi lần qua ngày) + 2 ô tay
- [x] 7.2 Màn bắt đầu: "Tiếp tục" / "Ván mới"; save hỏng hoặc khác phiên bản thì báo, không treo
- **Xong khi:** chơi 5 ngày, tải lại trang, Tiếp tục đúng nơi, đúng ngày, NPC giữ đúng chân dung

### 8. Kiểm tra cuối ngày (~45 phút)
- [x] 8.1 Chạy qua bằng preview `demo` (8810): chọn thợ rèn → đi 3 nơi → nói chuyện 3 NPC → 1 sự kiện → mô phỏng 7 ngày → lưu → tải lại
- [x] 8.2 Đo: thời gian mở game, số ảnh tải, thời gian ghép 1 chân dung (mục tiêu < 30 ms sau khi ảnh đã tải)
- [x] 8.3 Chụp màn hình gửi bạn; ghi TODO.md; đánh dấu S01/S10/S24 (một phần) trong `KE-HOACH-PHAT-HANH.md`; commit

---

## Để sau (không làm hôm nay)
- Tách `app/` (Vite, i18n `t()`, pack `dai_duc`) — S03 đến S05; chuyển `demo/data.js` thành pack
- Electron / Android — S08, S09
- Chiến đấu hệ mới + cảnh Pixi — S17, S18
- Chân dung động (thở, tóc lay), đổi màu áo theo thế lực (`t103`) — G2
- Trang sức / trang trí mặt theo luật (thân phận, giàu nghèo, thương tích)
- Duyệt tóc + trang phục (đang pending) — bạn duyệt dần trên web, gói xuất lại bằng `t243`

## Rủi ro trong ngày
| Rủi ro | Cách giảm |
|---|---|
| Ghép trên canvas lệch so với CSS mask của web | Bước 4.3 so cạnh nhau trước khi gắn vào game |
| Gói ảnh quá nặng cho trình duyệt | WebP + thu nhỏ trang phục + tải lười theo NPC đang hiện |
| Chức vụ không khớp role → NPC mặc sai | Bảng `cv_role.json` có cột "tự đoán" để bạn sửa; mặc định về dân thường |
| Tham số ghép chung lấy sai (localStorage khác trình duyệt) | Bước 2.2 bạn bấm lưu từ trình duyệt thật |

## Quyết định (điền khi bạn trả lời)
- 1.1 Chỉ thợ rèn làng.
- 1.2 Tóc / trang phục pending: dùng hết (trừ `rejected`), thêm cờ `props.an_trong_game` (không có = hiện); gói xuất bỏ cái có cờ.
- 1.3 Trang sức / trang trí: chỉ râu (`face_beard`) cho nam trưởng thành/lão (~25%), còn lại hoãn.
- (cập nhật) 1.2: loại nhóm 'gầy yếu' (2 mặt age_group=gay + 28 trang phục dang=gay) khỏi gói và khỏi NPC hôm nay, hằng LOAI_NHOM trong t243; người dùng tối nay tự kiểm. Nếu ý là 'già yếu' thì đổi LOAI_NHOM={'lao'}.
- (cập nhật) Tham số ghép chung = giá trị cache web của người dùng: outfitLift 0.1, outfitFade 0.22, outfitFadeT 0.6, neckLen 0.2, neckFade 0.12, outfitOver 0; thanh chung tự lưu vào ghep_mac_dinh.json (debounce 0.3 s), mở web ưu tiên file.
- 2.2 (số cũ, đã thay bằng dòng trên) Chưa bấm lưu: dùng mặc định outfitLift 0.07, outfitFade 0.25, outfitFadeT 0.33, neckLen 0.14, neckFade 0, outfitOver 0; người dùng bấm nút lưu sau rồi chạy lại t243.
