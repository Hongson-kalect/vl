# Danh sách 29 tư thế đánh số thứ tự (để Gemini viết prompt) — 2026-11-21

> Mỗi tư thế vẽ cho **nam** và **nữ** (cùng một mô tả). Ảnh gốc đã chốt: mặt trống (faceless), seed 102, 512×768, loang L2, 8 bước. Mỗi tư thế khác được **sửa từ ảnh gốc** (ảnh tham chiếu), mỗi lô 5 seed, người dùng chọn một. Xem thêm doc 72 (quy ước màu và phong cách).

## Quy tắc viết prompt (rút ra từ các lô đã vẽ)
1. **Mở đầu bằng khối giữ nhân vật** (cố định, không đổi): `the exact same character from the reference image, maintaining identical head size, limb proportions, scale, pale skin, blank featureless faceless face with no eyes no nose no mouth, short black cap-like hair, flat solid medium teal robe, flat solid orange trim, black boots, and ink wash painting style`.
2. **Không viết "red irises"** hay bất kỳ từ nào về mắt/mũi/miệng thật: AI sẽ vẽ lại mắt mũi, mất faceless.
3. **Tả HÌNH DÁNG (góc, vị trí, độ cao từng chi), không chỉ tả hành động.** Ví dụ tốt: `the right arm straight forward at shoulder height with the fist closed and fingers curled`. Tránh một mình các từ như "attacking", "lunging", "punching" (AI hiểu mơ hồ).
4. **Luôn ghi hướng thân:** `turned three quarters to the right` (thân và đầu hướng sang phải khung ảnh) cho mọi tư thế, trừ tư thế nằm.
5. **Ghi rõ nắm tay:** `fist closed with fingers curled` (tránh AI vẽ ngón tay duỗi chỉ trỏ).
6. **Không viết "no weapon / empty hands / zero weapons" lặp lại**: phủ định vũ khí làm AI vẽ vũ khí. Tả hình tay (nắm quyền, bàn tay mở...). Với tư thế vũ khí, tả cách cầm.
7. **Kết bằng** `perfectly uniform solid flat magenta background #ff00ff, zero text` (bóng đất không bắt buộc cấm: bước tách nền xử lý được).
8. **Không mô tả effect** (vệt chém, khí công, ánh sáng): effect do game vẽ lúc chạy.
9. Mỗi tư thế **viết một câu mô tả hình dáng tối đa 40 từ** để không loãng.

## A. Tay không (11 tư thế)
| STT | ID tư thế | Mô tả hình dáng | Trạng thái |
|---|---|---|---|
| 1 | `dung_im` | Đứng thẳng thư thái, chân ngang vai, hai tay buông nhẹ nắm hờ hai bên, thân và đầu quay ba phần tư sang phải | **CHỐT** (seed 102) |
| 2 | `tan_cong` | Tư thế thấp, gối khuỵu sâu, lưng thẳng, thân quay ba phần tư sang phải; tay phải đấm thẳng ra trước ngang vai, nắm đấm duỗi hết cỡ; tay trái nắm chặt thu về hông trái | **CHỐT** (lô v4b seed 31) |
| 3 | `phong_ngu` | Gối khuỵu, thân ngả nhẹ ra sau, hai cẳng tay bắt chéo trước ngực và dưới mặt (không che hết đầu), hai nắm tay siết, thân quay ba phần tư sang phải | chưa vẽ |
| 4 | `nga` | Nằm nghiêng một bên trên mặt đất, thân mềm nhũn, một tay duỗi ra trước, đầu nghiêng, chân co nhẹ (không có đá hay vật lạ) | chưa vẽ |
| 5 | `bo_chay` | Chạy bỏ chạy: thân chúi về trước, sải bước dài, hai tay vung (một tay trước, một tay sau), nắm hờ, hướng chạy sang phải | chưa vẽ |
| 6 | `dung` | Đứng tự nhiên thả lỏng, hai tay buông thẳng hai bên, bàn tay mở tự nhiên, thân quay ba phần tư sang phải | chưa vẽ |
| 7 | `di_1` | Bước đi: chân phải bước ra trước, tay trái vung ra trước, tay phải vung ra sau, thân thẳng | chưa vẽ |
| 8 | `di_2` | Bước đi: chân trái bước ra trước, tay phải vung ra trước, tay trái vung ra sau (đối xứng với `di_1`) | chưa vẽ |
| 9 | `noi_chuyen` | Đứng, một tay đưa lên ngang ngực với lòng bàn tay mở (cử chỉ khi nói), tay kia buông, đầu hơi nghiêng | chưa vẽ |
| 10 | `lam_viec` | Cúi nhẹ về trước, hai tay chụm lại trước bụng ở độ cao thắt lưng như đang làm việc bằng tay | chưa vẽ |
| 11 | `trung_don` | Giật người ra sau, thân nghiêng ngửa, một tay đưa lên trước ngực như đỡ, một chân lùi, hai gối hơi khuỵu | chưa vẽ |

## B. Có vũ khí (18 tư thế = 6 loại cầm × 3 tư thế)
> **Chưa chốt cách vẽ vũ khí:** (a) vẽ cầm vũ khí thật rồi xoá bằng inpaint và ghép vũ khí riêng sau (lớp vũ khí theo trang bị), hoặc (b) vẽ tay không giữ dáng cầm. Cho tới khi chốt, Gemini cứ **viết prompt cầm vũ khí** như dưới, đánh dấu phần vũ khí để tách riêng được.
> Quy ước: `dung_im` = đứng sẵn sàng cầm vũ khí thả nghiêng; `tan_cong` = đòn đánh ở đỉnh động tác; `phong_ngu` = đỡ.

| STT | Loại cầm | Tư thế | Mô tả hình dáng |
|---|---|---|---|
| 12 | kiem | `dung_im` | Đứng sẵn sàng, tay phải cầm kiếm thẳng hai lưỡi (kiếm Trung Hoa, có tua, không katana), mũi kiếm chúc xuống đất bên cạnh |
| 13 | kiem | `tan_cong` | Tư thế thấp gối khuỵu; tay phải đâm kiếm thẳng ra trước ngang vai, mũi kiếm chỉ sang phải; tay trái duỗi ra sau, hai ngón thẳng (kiếm chỉ) |
| 14 | kiem | `phong_ngu` | Gối khuỵu, hai tay giơ kiếm nằm ngang trên đầu để đỡ đòn bổ từ trên |
| 15 | dao | `dung_im` | Đứng sẵn sàng, tay phải cầm đao cong một lưỡi, sống đao dựa vai hoặc mũi chúc xuống bên hông |
| 16 | dao | `tan_cong` | Bước dài, hai tay giơ đao qua đầu rồi bổ chéo xuống về phía phải, thân nghiêng về trước |
| 17 | dao | `phong_ngu` | Gối khuỵu, đao dựng thẳng đứng trước người bằng hai tay, bản đao che thân |
| 18 | thuong | `dung_im` | Đứng thẳng, hai tay cầm cán thương/gậy dài dựng thẳng bên hông phải, mũi thương hướng lên |
| 19 | thuong | `tan_cong` | Tư thế thấp, hai tay đâm thương thẳng ra trước, cán nằm ngang ngang hông, mũi thương chỉ sang phải |
| 20 | thuong | `phong_ngu` | Gối khuỵu, hai tay giữ thương/gậy nằm ngang trước ngực để chặn |
| 21 | chuy_thu | `dung_im` | Đứng hơi khom, tay phải cầm chủy thủ ngược hướng xuống bên hông, tay trái buông |
| 22 | chuy_thu | `tan_cong` | Người thấp, lao tới, tay phải đâm chủy thủ ra trước, tay trái duỗi ra sau giữ thăng bằng |
| 23 | chuy_thu | `phong_ngu` | Co người thấp, chủy thủ giữ sát ngực, tay trái giơ trước người nhưng không che mặt |
| 24 | bua | `dung_im` | Đứng thẳng vững, hai tay cầm cán búa nặng chống đầu búa xuống đất trước người |
| 25 | bua | `tan_cong` | Bước dài, hai tay giơ búa qua đầu rồi đập mạnh xuống từ trên cao |
| 26 | bua | `phong_ngu` | Gối khuỵu, hai tay giữ cán búa nằm ngang trước ngực để chặn |
| 27 | cung | `dung_im` | Đứng nghiêng, tay trái cầm cung thả xuống bên hông, tay phải cầm hờ |
| 28 | cung | `tan_cong` | Đứng ngang, tay trái giương cung ra trước, tay phải kéo dây hết cỡ cạnh má, mũi tên đã lắp, ngắm sang phải |
| 29 | cung | `phong_ngu` | Khom người, ôm cung sát người như che chắn, ngả ra sau (không vẽ khiên) |

## C. Ghi chú sử dụng
- Tư thế `nga`, `bo_chay` dùng chung cho mọi kiểu chiến đấu (không vẽ lại theo vũ khí).
- Các tư thế 6–11 dùng cho các kiểu không chiến đấu và cũng dùng ở bản đồ cho mọi NPC.
- Sau khi chốt 29 tư thế × 2 giới, các kiểu (17) được inpaint trang phục từ khuôn này (doc 71, 72).
- ID đầy đủ của mỗi hình: `HD.<loại cầm>.<giới>.<tư thế>` (tay không dùng `tay_khong`).
