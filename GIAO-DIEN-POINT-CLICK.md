# Giao diện point & click cho MVP Đại Dực (bản mô tả để duyệt)

> Lập 2026-11-25. Mục tiêu: biến `demo/` từ **bảng điều khiển nhiều khung chữ** thành **màn hình game**: cảnh vẽ chiếm cả màn hình, người chơi **bấm vào vật thể / người / địa điểm trên ảnh**, chữ chỉ hiện khi cần (hộp thoại, bảng mở ra rồi đóng).
> Ký hiệu: ⚠ = cần bạn quyết. Sau khi duyệt, giao subagent làm theo đúng file này.

---

## 1. Hiện trạng và vấn đề

Demo hiện có 3 cột luôn mở cùng lúc: **Bản đồ + danh sách nơi** | **Cảnh bên trong + Sự kiện + Trò chuyện + Mô phỏng** | **Nhân vật + 5 thẻ (Dấu ấn, Thế lực, Quan hệ, NPC, Nhật ký)**.
- Ảnh cảnh chỉ chiếm ~1/3 màn hình; mắt phải đọc 6–8 khung chữ.
- Hành động là danh sách nút chữ, không gắn với vật trên ảnh.
- Sự kiện, nhật ký, mô phỏng đều là đoạn chữ dài trong khung cố định.

Đã có sẵn để dùng lại:
- `game/` (MVP cũ): chế độ toàn màn hình, thanh trạng thái gộp 1 hàng, ngăn kéo (Hành động, Người, Hồ sơ, Sổ thiên cơ, Mô phỏng, Menu), hộp thoại kiểu VN (`vn-dialog.js`), toast, Esc đóng.
- `demo/`: dữ liệu Đại Dực, nền điểm / bên trong / ghim, NPC theo địa điểm nhỏ, chân dung ghép, lưu game.

---

## 2. Nguyên tắc

1. **Một cảnh, cả màn hình.** Luôn có đúng 1 ảnh nền lớn (bản đồ, khu, hoặc bên trong địa điểm), co theo khung 16:9, không cuộn.
2. **Bấm vào thứ trên ảnh**, không bấm danh sách: địa điểm là ghim/icon trên nền khu; NPC là chân dung đứng trên nền; vật tương tác (lò rèn, quầy, giường nghỉ) là vùng bấm sáng lên khi rê chuột.
3. **Chữ chỉ ở 3 chỗ:** hộp thoại dưới đáy (VN), bảng mở ra (ngăn kéo / cửa sổ), toast ngắn. Không có khung chữ thường trực.
4. **Tối đa 2 lớp mở cùng lúc** (cảnh + 1 hộp thoại hoặc 1 bảng). Esc / bấm ra ngoài thì đóng.
5. **Style thủy mặc:** viền giấy, mực, dấu son đỏ cho nút chính; phông có dấu tiếng Việt.

---

## 3. Bố cục màn hình chính (cảnh bên trong địa điểm)

```
┌──────────────────────────────────────────────────────────────────────────┐
│ ☰  Dực Kinh · Tiệm rèn      Ngày 12 · giờ Thìn   ♥ 470/470  ◆ 118  ⚠ nợ │ ← thanh trạng thái (1 hàng, mờ, đè lên ảnh)
│                                                                          │
│        [ ẢNH NỀN BÊN TRONG ĐỊA ĐIỂM, CHIẾM CẢ MÀN HÌNH ]                 │
│                                                                          │
│     ┌────┐         ┌────┐                                    (lò rèn) ✦  │ ← vật bấm được: sáng viền khi rê chuột
│     │ NPC│         │ NPC│        ┌────┐                                  │
│     │đứng│         │đứng│        │ NPC│      +2 người khác              │ ← NPC đứng trên nền, tối đa 5
│     └────┘         └────┘        └────┘                                  │
│  Lão Trương       Tiểu Lục       Ả Hoa                                   │ ← tên nhỏ dưới chân, hiện khi rê chuột
│                                                                          │
│ ⟵ Ra phố                                         🗺  📖  👤  🎒  ⏳      │ ← nút góc: về khu | bản đồ, sổ thiên cơ, hồ sơ, túi, mô phỏng
└──────────────────────────────────────────────────────────────────────────┘
```

- **Thanh trạng thái:** gộp 1 hàng như `game/`: tên nơi, ngày giờ, máu, bạc, chip cảnh báo (chỉ hiện khi có: bị thương, đói, nợ, bị để ý). Bấm ♥ mở Hồ sơ.
- **Nút góc phải dưới** (biểu tượng, không chữ; chữ hiện khi rê): Bản đồ (M), Sổ thiên cơ (J), Hồ sơ (C), Túi (I), Mô phỏng (T).
- **"Ra phố"** góc trái dưới: về cảnh khu (phố chính). Trên cảnh khu thì thành "Ra bản đồ".

## 4. Ba cấp cảnh

| Cấp | Nền | Bấm được | Thay cho khung hiện tại |
|---|---|---|---|
| **Bản đồ thế giới** (lớp phủ, mở bằng 🗺 / M) | `ban_do_the_gioi.webp` + ghim | Ghim điểm → hộp nhỏ: tên, đường đi (ngày, nguy hiểm), nút **Đi** | Khung "Bản đồ" + danh sách nơi |
| **Khu (điểm bản đồ)** | Nền lớn của điểm (`anh_nen/nut/`) | Icon địa điểm đặt trên nền (như hiện tại nhưng to, có nhãn khi rê); số người ở mỗi nơi là chấm nhỏ; nơi khoá có 🔒 | Khung "bản đồ bên trong" |
| **Bên trong địa điểm** | Nền `trong` của loại địa điểm | NPC đứng; **vật tương tác** của loại địa điểm (xem §6) | Khung cảnh + danh sách hành động + dải NPC |

Chuyển cảnh: mờ dần 300 ms (mực loang nếu kịp). Đi đường xa: màn chuyển ngắn "Đi 3 ngày…" kèm thanh thời gian, sự kiện dọc đường bật hộp thoại.

## 5. Hộp thoại (VN)

```
┌──────────────────────────────────────────────────────────────────────────┐
│                                                                          │
│                     (cảnh mờ đi 40%)                                     │
│  ┌──────────┐                                                            │
│  │ CHÂN DUNG│                                                            │
│  │ CẢ NGƯỜI │                                                            │
│  │  (ghép)  │                                                            │
│  └──────────┘                                                            │
│ ┌──────────────────────────────────────────────────────────────── ✕ ──┐ │
│ │ Lão Trương · Thợ rèn · Thanh Hà Bang            ♥ 12  tính: thẳng    │ │
│ │ "Ngươi lại đến đòi nợ à? Lò hôm nay chưa đỏ…"                       │ │
│ │ ▸ Trò chuyện   ▸ Giao dịch   ▸ Nhờ việc   ▾ Khác (doạ, trộm, …)      │ │ ← nhóm lựa chọn, nhóm "xấu" gập sẵn
│ │                 chi phí / giờ / rủi ro dòng nhỏ dưới mỗi nút         │ │
│ └──────────────────────────────────────────────────────────────────────┘ │
└──────────────────────────────────────────────────────────────────────────┘
```
- Dùng cho **NPC** (bấm vào người) và **sự kiện / cơ duyên** (tự bật khi tới nơi hoặc qua ngày). Sự kiện: tranh minh hoạ hoặc chân dung người liên quan, đoạn mô tả, các lựa chọn; lựa chọn khoá hiện lý do (vd "cần là thành viên Huyền Ảnh Vệ").
- Chữ hiện từng đoạn, bấm để tiếp; kết quả (nhận đồ, mất máu, hảo cảm) hiện thành **toast** góc trên phải và ghi vào Nhật ký.
- Hộp thoại không che thanh trạng thái và nút góc.

## 6. Vật tương tác theo loại địa điểm

Thay danh sách nút "Làm việc / Nghỉ / Mua tin…" bằng vùng bấm trên ảnh. Mỗi loại địa điểm (44 loại) có 1–3 vật, toạ độ tỉ lệ (0–1) theo ảnh nền đã chọn:

| Loại (ví dụ) | Vật | Hành động |
|---|---|---|
| Tiệm rèn | Lò rèn, đe | Rèn / sửa đồ, làm thuê |
| Quán trọ | Giường / cầu thang, quầy | Nghỉ, thuê phòng, nghe tin |
| Phường thị | Sạp hàng | Mua bán |
| Y quán | Tủ thuốc, giường bệnh | Chữa thương, mua thuốc |
| Công pháp các | Kệ sách | Học kĩ năng |
| Nha môn | Bàn án / bảng cáo thị | Nhận việc, nộp thuế, tố cáo |

- Dữ liệu mới: `demo/anh_nen/vat.json`: `{ "<loại>": [{id, ten, x, y, w, h, hanh_dong: [...]}] }`. Hành động lấy từ bảng hành động hiện có (`demo.js` ~dòng 520–560), không viết lại luật.
- ⚠ Toạ độ vật trên 44 ảnh: subagent ước theo ảnh (nhìn từng ảnh) rồi **bạn chỉnh** bằng chế độ sửa (Shift + kéo, lưu ra JSON), như web chỉnh điểm gán. Địa điểm chưa có vật thì hiện 1 nút "Hành động ở đây" góc dưới.

## 7. Bảng (ngăn kéo bên phải, mở 1 cái một lúc)

| Bảng | Nội dung (lấy từ khung cũ) |
|---|---|
| 👤 Hồ sơ | Chân dung nhân vật chính, nấc, chỉ số (khí huyết, nội công, thể lực, tâm lực, công/thủ), thương tích; thẻ con: Dấu ấn, Thế lực, Quan hệ |
| 🎒 Túi | Đồ, bạc, nguyên liệu |
| 📖 Sổ thiên cơ | Nhật ký (lọc: sự kiện / giao dịch / chiến đấu), tin đã biết, việc đang theo |
| ⏳ Mô phỏng | Mô phỏng 7 / 30 ngày, tần suất cơ duyên; kết quả dạng **dòng thời gian** (ngày → điều xảy ra), không phải đoạn văn |
| ☰ Menu | Lưu / Tải (3 ô), Ván mới, Cách chơi, Âm lượng (sau), Giao diện cũ (giữ để so) |

Ngăn kéo rộng ~38% màn hình, cảnh vẫn thấy bên trái.

## 8. Màn bắt đầu

Nền một cảnh Đại Dực + tên game + 4 thẻ xuất thân (chân dung ghép to). Chọn thợ rèn → "Đổi ngẫu nhiên" chân dung → Bắt đầu. Có ván lưu thì nút **Tiếp tục (ngày N)** đứng đầu. (Đã có phần lớn trong `start.js` + `luu.js`, chỉ đổi khung.)

## 9. Kích thước và điện thoại

- Khung chuẩn 1280×720 (16:9), co theo cửa sổ giữ tỉ lệ, dải viền giấy ở hai bên nếu màn khác tỉ lệ.
- Điện thoại ngang (≥ 640×360): nút góc to ≥ 44 px, ngăn kéo chiếm 70%, hộp thoại cao ≤ 45%. Màn dọc: báo "xoay ngang". (UI điện thoại đầy đủ là S32, hôm nay chỉ cần không vỡ.)

## 10. Kỹ thuật

- Giữ JS thuần + DOM (chưa Pixi). Tách file: `demo/ui/khung.js` (khung 16:9, thanh trạng thái, nút góc), `ui/canh.js` (3 cấp cảnh, vật, NPC đứng), `ui/hoi_thoai.js` (chép từ `game/vn-dialog.js` rồi nối dữ liệu demo), `ui/ngan_keo.js`, `ui/the.css`.
- Logic hiện có (`demo.js`: sự kiện, NPC, ngày, mô phỏng, hành động) **giữ nguyên**, chỉ thay các hàm vẽ (`drawMap`, `drawHere`, `drawNpc`, `renderEv`, `drawSim`, `drawSt`, `drawPn`) bằng lời gọi UI mới.
- Bản cũ giữ được bằng `?ui=cu` để so sánh; sao lưu trước khi sửa vào `backup/demo_truoc_point_click/`.

## 11. Xong khi

1. Màn hình chính không còn khung chữ thường trực; ảnh cảnh chiếm ≥ 85% diện tích.
2. Chơi trọn 1 vòng **chỉ bằng chuột**: bắt đầu → vào tiệm rèn bấm lò rèn làm việc → ra phố → vào quán trọ nói chuyện 1 NPC → mở bản đồ đi sang trấn khác → gặp 1 sự kiện chọn lựa → mô phỏng 7 ngày → lưu → tải lại.
3. Esc đóng mọi lớp; không có lớp nào kẹt.
4. Console không lỗi; 1280×720 và 1920×1080 đều không vỡ, điện thoại ngang không tràn.
5. Ảnh chụp 5 màn: bắt đầu, khu, bên trong, hộp thoại NPC, bảng Hồ sơ.

## 12. ĐÃ CHỐT (2026-11-25, người dùng)

1. **Vật tương tác:** theo đề xuất (8 loại hay gặp có vật, còn lại nút "Hành động ở đây"). Thêm: cảnh bên trong được **rộng hơn màn hình** — sang phần khác của cảnh bằng **nút mũi tên hai bên hoặc vuốt/kéo ngang**; nơi có nhiều khu nhỏ thì chia **tab** (vd quầy / sân sau). Nền hiện 16:9 thì vẫn cho kéo khi phóng cảnh lớn hơn khung; nền rộng (panorama) làm sau.
2. **NPC trong cảnh:** dùng **hình nhỏ faceless toàn thân đã vẽ theo style trang phục** (không dùng chân dung ghép), cỡ theo chiều sâu cảnh (xa nhỏ, gần to) + bóng chân. Chân dung ghép chỉ dùng trong hộp thoại / thẻ.
3. **Bản đồ thế giới:** lớp phủ mờ trên cảnh. Khi mở một điểm, **ảnh mở rộng (nền lớn) của điểm là nền** của bản đồ địa điểm bên trong.
4. **Nhật ký:** luôn hiện ở **một góc nhỏ, chữ nhỏ** (3–5 dòng mới nhất, mờ dần); bấm vào mở Sổ thiên cơ.

## 12b. Câu hỏi gốc (đã trả lời ở trên)

1. **Vật tương tác (§6):** làm hôm nay cho ~8 loại địa điểm hay gặp nhất (tiệm rèn, quán trọ, phường thị, y quán, nha môn, công pháp các, võ quán, nhà trưởng thôn), còn lại dùng nút "Hành động ở đây"? (đề xuất: có)
2. **NPC đứng trong cảnh:** dùng chân dung ghép **cả người** đứng thẳng (có sẵn) hay chỉ **bán thân** trong khung tròn nổi trên nền? (đề xuất: cả người, cỡ theo chiều sâu cảnh)
3. **Bản đồ thế giới:** mở thành lớp phủ (đề xuất) hay là một cảnh riêng có nút quay lại?
4. **Nhật ký:** chỉ trong Sổ thiên cơ + toast (đề xuất), hay giữ 2–3 dòng nhật ký mờ ở góc dưới trái?
