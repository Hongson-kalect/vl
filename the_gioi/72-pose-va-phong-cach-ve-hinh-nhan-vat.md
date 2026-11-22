# Danh sách tư thế mỗi kiểu + phong cách vẽ (để sinh prompt) — 2026-11-21

> Tài liệu đưa cho công cụ khác (Gemini) tổng hợp prompt. Nền tảng: hình nhân vật hành động cho bản đồ và trận đánh của game võ hiệp Việt, **người trưởng thành** (không trẻ em), nam và nữ. Mỗi hình = một ảnh toàn thân; ảnh được đổi màu theo thế lực bằng **màu khoá**, nên phải tuân đúng quy ước màu bên dưới. Tham chiếu: doc 71 (17 kiểu), `tools/anh/t206_ve_hinh_hanh_dong.py` (prompt đang dùng).

## 1. Phong cách vẽ (bắt buộc cho mọi hình)
- Tranh nét mực kiểu tranh thủy mặc/truyện tranh cổ trang: nét viền đen mảnh rõ, **mảng màu phẳng**, đổ bóng nhẹ bằng loang mực cùng tông. Không tô bóng 3D, không ánh kim loại cầu kỳ.
- **Toàn thân**, từ đầu đến giày, đứng giữa khung, khung dọc (ví dụ 768×1152), chừa lề đều quanh nhân vật.
- **Nền = hồng sẫm phẳng đồng nhất `#ff00ff`** (để tách nền tự động). Không bóng đất, không sàn, không bóng đổ, không chữ, không khung, không vật phụ ngoài vũ khí/đạo cụ.
- Người **trưởng thành khoảng 30 tuổi**, thân hình cân đối, trang phục cổ trang Trung Hoa gọn gàng (áo chéo vạt, đai lưng, giày/ủng đen).
- **Hướng nhìn**: ba phần tư sang phải (nhân vật quay mặt về bên phải khung ảnh) ở mọi tư thế, để đồng bộ với bản đồ và trận đánh.
- Chiều cao nhân vật đứng: khoảng 85–90% chiều cao khung; các tư thế khác giữ **cùng tỉ lệ thân** (chân và đầu không đổi kích thước giữa các tư thế).

## 2. Quy ước MÀU KHOÁ (để phần mềm đổi màu theo thế lực)
| Vùng | Màu khoá | Ghi chú |
|---|---|---|
| Áo/áo dài chính (thân, tay, quần/váy) | **xanh lam-lục (teal) trung bình, phẳng một màu** | Không hoạ tiết, không đổi sắc giữa các phần áo. |
| Viền cổ, cổ tay áo, gấu áo, đai lưng | **cam bão hoà, phẳng một màu** | Mọi phụ kiện trang trí đều dùng cam này. |
| Đai phụ/dải thắt (nếu có) | **tím** | Chỉ khi kiểu có hai lớp đai. |
| **Đồng tử mắt** | **đỏ tươi bão hoà** | Chỉ vẽ đồng tử đỏ, có mí và lông mi đen; để đổi màu mắt. Không vẽ mống mắt khác. |
| Giày/ủng, tóc | đen | Giữ đen (tóc đổi riêng bằng lớp tóc). |
| Da | tông da bình thường, **nhạt (không cam đậm)** | Không dùng cam bão hoà cho da, để tách khỏi màu khoá cam. |
| Nền | `#ff00ff` | Xem trên. |
- **Không** dùng teal, cam, tím, đỏ bão hoà cho bất kỳ thứ gì khác (kể cả vũ khí, dây, thẻ).
- **Mặt**: có hai mắt nhỏ (đồng tử đỏ), **không vẽ miệng hay mũi chi tiết** (chỉ nét mờ), biểu cảm trung tính. Hình bỏ chạy/ngã không được há miệng.
- **Tóc**: tóc ngắn ôm sát đầu như mũ, **không có búi, đuôi ngựa, tóc dài hay phụ kiện tóc nào sau gáy** (tóc sau và búi là lớp ghép riêng, vẽ bằng mã).
- Vũ khí: tả đúng loại (xem §4); kiếm Trung Hoa thẳng hai lưỡi có tua, **không** vẽ kiểu katana Nhật; kim loại màu xám bạc, cán nâu/đen.

## 3. 17 kiểu và vũ khí chính
| Mã kiểu | Giới | Vũ khí/đạo cụ | Chiến đấu | Loại cầm (xem §4) |
|---|---|---|---|---|
| dan_thuong | nam, nữ | tay không/gậy | không | tay_khong |
| van_nhan | nam, nữ | quạt/sách | không | tay_khong (đạo cụ cầm một tay) |
| quan_lai | nam, nữ | ấn | không | tay_khong |
| binh_si | nam | thương/đao | có | thuong |
| kiem_khach | nam, nữ | kiếm thẳng | có | kiem |
| dao_khach | nam, nữ | đao/đại đao | có | dao |
| quyen_su | nam, nữ | tay không | có | tay_khong |
| dao_si | nam, nữ | phất trần/kiếm gỗ | có | kiem |
| tang_nhan | nam, nữ | thiền trượng | có | thuong |
| doc_su | nam, nữ | bình độc/cổ trùng | có | chuy_thu |
| thich_khach | nam, nữ | chủy thủ/ám khí | có | chuy_thu |
| thuong_gia | nam, nữ | bàn tính | không | tay_khong |
| tho_ren | nam, nữ | búa | không | bua |
| khat_cai | nam, nữ | gậy/bát | có | thuong |
| man_toc | nam, nữ | đao cong/cung | có | cung |
| hai_dao | nam, nữ | đao ngắn/chèo | có | dao |
| cung_nu | nữ | quạt/khay | không | tay_khong |
Ghi chú trang phục theo kiểu (dùng để inpaint áo sau này): dân thường = áo ngắn vải thô; văn nhân = áo dài tay rộng; quan lại = quan phục + mũ; binh sĩ = giáp nhẹ; đạo sĩ = đạo bào + mũ đạo; tăng nhân = cà sa, đầu trọc; thợ rèn = tạp dề da, tay áo xắn; khất cái = áo vá; man tộc = áo da/lông, đai hoa văn; hải đạo = áo gọn, khăn trùm; cung nữ = váy cung đình.

## 4. Tư thế mỗi kiểu cần có
Mỗi tư thế vẽ cho cả nam và nữ (trừ cung_nu chỉ nữ). Mã tư thế dùng trong ID: `HD.<loại cầm>.<giới>.<tư thế>`.

### 4.1. Kiểu CHIẾN ĐẤU (11 kiểu): 5 tư thế mỗi giới
| Mã tư thế | Mô tả | Vũ khí |
|---|---|---|
| dung_im | Đứng thẳng thư thái, tư thế sẵn sàng, hai chân ngang vai, mặt nhìn sang phải. Biến thể thở nhẹ chỉ là tween, không vẽ thêm. | cầm theo loại, thả nghiêng xuống |
| tan_cong | Lao tới tấn công, một chân khuỵu trước (bước dài), thân nghiêng về phía trước, đòn đang ở đỉnh động tác. | xem 4.3 |
| phong_ngu | Đỡ đòn: gối hơi khuỵu, thân ngả nhẹ ra sau, đưa vũ khí/hai tay chặn trước người. | xem 4.3 |
| nga | Bị đánh gục: nằm nghiêng trên đất, mềm nhũn, mắt nhắm, **tay không** (vũ khí rơi, không vẽ). | không |
| bo_chay | Bỏ chạy hoảng loạn: thân chúi về phía trước, bước chạy dài, hai tay vung, miệng **khép**. | không (tay không) |
(Né = trượt/nghiêng bằng mã; trúng đòn = nháy trắng và rung bằng mã; thắng = dùng lại dung_im. Không vẽ thêm.)

### 4.2. Kiểu KHÔNG chiến đấu (6 kiểu): 6 tư thế mỗi giới, tay không hoặc đạo cụ nhỏ
| Mã tư thế | Mô tả |
|---|---|
| dung | Đứng thẳng tự nhiên, hai tay buông, mặt sang phải. |
| di_1, di_2 | Hai khung bước đi: chân trước/chân sau đổi nhau, tay đánh nhẹ ngược chân. |
| noi_chuyen | Đứng, một tay đưa ra cử chỉ khi nói, đầu hơi nghiêng. |
| lam_viec | Cúi nhẹ làm việc bằng hai tay (nhặt, nấu, mài, viết… tuỳ kiểu; đạo cụ nhỏ theo kiểu). |
| trung_don | Giật người ra sau, nhăn mặt (mắt vẫn mở, **không há miệng**), một tay đưa lên. |
| nga | Như tư thế nga ở trên. |
(Tổng 7 khung vì đi có 2 khung.)

### 4.3. Tư thế riêng theo loại cầm (tấn công / phòng ngự)
| Loại cầm | tan_cong | phong_ngu |
|---|---|---|
| tay_khong | Đấm thẳng tay phải ra hết tầm, tay trái kéo về, bước dài. | Hai cẳng tay bắt chéo trước ngực và mặt, gối khuỵu, ngả sau. |
| kiem | Đâm thẳng kiếm ra phía trước, mũi kiếm chỉ sang phải, tay trái trỏ kiếm chỉ ra sau, bước dài. | Giơ kiếm nằm ngang trên đầu bằng hai tay để đỡ đòn bổ từ trên. |
| dao | Bổ đao từ trên xuống chéo về phía phải bằng hai tay, bước dài. | Dựng đao thẳng đứng, bản đao che thân, gối khuỵu. |
| thuong (thương/gậy) | Đâm thương thẳng ra trước bằng hai tay, thương nằm ngang, bước thấp. | Cầm thương/gậy nằm ngang trước người bằng hai tay để chặn. |
| chuy_thu | Đâm chủy thủ, thân thấp, nắm ngược, tay kia duỗi ra sau để giữ thăng bằng. | Co người thấp, chủy thủ sát ngực, tay kia giơ che mặt (**tay không được che kín mặt/mắt**). |
| bua | Đập búa xuống từ trên cao bằng hai tay, bước dài. | Cầm cán búa nằm ngang trước ngực bằng hai tay để chặn. |
| cung | Giương cung hết cỡ, mũi tên đã lắp, ngắm sang phải, đứng ngang. | Ôm cung sát người như khiên nhỏ, khom người, ngả sau (**không vẽ khiên**). |

## 5. Khuôn prompt đang dùng (làm mẫu cho bộ sinh prompt)
Prompt hình gốc (đứng): `full body figure of {an adult man|an adult woman} in his/her thirties, ancient Chinese wuxia fighter, standing calmly in a ready stance, facing three quarters to the right, {mô tả vũ khí}, ink wash and brush line illustration, flat solid colors with subtle ink shading, the long robe is entirely one flat solid medium teal color, the sash belt, cuffs and collar trim are one flat solid saturated orange color, black boots, the face has two small eyes with pure saturated red irises and black eyelash lines, no mouth, no nose detail, short cropped black hair close to the head like a cap, NO topknot, NO bun, NO ponytail, NO long hair, nothing behind the head, solid flat magenta background #ff00ff, no shadow on the ground, no text, full body`.
Prompt tư thế khác (sửa từ hình đứng, ảnh tham chiếu): `the same character {mô tả tư thế}, same face with red eyes, same clothes with teal robe and orange sash, same ink wash style, solid flat magenta background #ff00ff, no shadow, no text, full body`.
Mô tả vũ khí (tiếng Anh) đang dùng: kiếm = slim straight double-edged Chinese jian sword with a tassel, not a katana; đao = single-edged curved Chinese dao broadsword; thương = long wooden staff spear; chủy thủ = short dagger; búa = heavy war hammer; cung = recurve bow.

## 6. Các lỗi AI hay gặp (đưa vào phần "tránh" của prompt)
1. Vẽ **búi tóc/đuôi ngựa/tóc dài** dù đã cấm → nhắc lại "short cropped hair like a cap, nothing behind the head".
2. **Bóng đất** dưới chân (đặc biệt tư thế bỏ chạy) → "no shadow on the ground, no floor".
3. Vẽ **miệng há/nhăn** ở tư thế chạy, trúng đòn → "mouth closed, neutral face".
4. **Vũ khí kép/thừa** (hai lưỡi kiếm chồng, thừa vỏ kiếm) → "exactly one sword".
5. Kiếm hoá **katana Nhật** → "Chinese jian, straight, symmetric blade, tassel".
6. Tư thế **phòng ngự không khác tư thế đứng** → mô tả phải cụ thể (xem 4.3).
7. **Che mặt** (tay chặn che kín mặt/mắt) ở phòng ngự bằng chủy thủ → "face and red eyes remain fully visible".
8. **Khiên to** tự xuất hiện ở phòng ngự cung → "no shield".
9. Hình **nữ trông như nam** → ghi rõ "an adult woman, feminine face, slender shoulders, narrower waist".
10. Quần áo **đổi màu/hoa văn** giữa các tư thế, màu teal-cam bị trôi sang xanh lá/vàng → "flat solid teal robe, flat solid orange trim, no patterns".
11. **Tỉ lệ/chiều cao khác nhau** giữa các tư thế → "same body proportions and same size as the reference".
12. Đồng tử mắt **không đỏ** hoặc quá nhỏ → "two small eyes with bright pure red irises, clearly visible".
13. Nền không phải hồng đồng nhất (gradient, tối ở góc) → "perfectly uniform solid magenta #ff00ff background".

## 7. Định dạng đầu ra mong muốn từ bộ sinh prompt
Một dòng JSON mỗi hình, để nạp vào hàng đợi:
`{"id": "HD.<loại cầm>.<giới>.<tư thế>" hoặc "HD.<kiểu>.<giới>.<tư thế>", "kieu": "...", "gioi": "nam|nu", "tu_the": "...", "prompt": "...", "negative": "...", "seed": N, "tham_chieu": "<id hình đứng cùng loại, nếu là tư thế sửa từ hình đứng>", "kich_thuoc": [768, 1152]}`
- Hình `dung_im` sinh trước (không có `tham_chieu`); các tư thế khác dùng `dung_im` cùng (kiểu, giới) làm tham chiếu.
- Số lượng: 11 kiểu chiến đấu × 5 tư thế × 2 giới + 6 kiểu không chiến đấu × 7 khung × 2 giới (cung_nu chỉ nữ) ≈ 110 + 80 = 190 hình (nếu tách theo loại cầm thì 46 hình thân đã có).
