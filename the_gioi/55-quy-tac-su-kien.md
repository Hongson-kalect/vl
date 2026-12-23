# Quy tắc sự kiện: loại trừ thưởng, từ chối, mô phỏng, tag ẩn, cực tính — 2026-11-20

> **[CHỐT]** các mục 1–4 (người dùng duyệt 2026-11-20). Dữ liệu: `du_lieu/quy_tac_su_kien.json` (sinh bởi `tools/anh/t181_quy_tac_su_kien.py`), `du_lieu/cuc_tinh_dau_an.json` (mục 5, **[ĐỀ XUẤT]** gán tay, cần duyệt). `t169` gắn `nhom_loai_tru`, `tag_an_khi_xong`, `mo_phong` lên mọi instance.

## 1. Nhóm loại trừ theo thưởng độc nhất / cuối cùng — [CHỐT]
- **Tạm thời không kích hoạt sự kiện khác có chung thưởng độc nhất hoặc thưởng cuối cùng** (thú cưỡi, nhẫn trữ vật, thần công, công thức).
- **Khoá khi sự kiện BẮT ĐẦU** (không đợi nhận thưởng), để hai sự kiện cùng nhóm không chạy song song. **Bỏ giữa chừng → mở lại; trả lại thưởng → mở lại; hoàn tất → đóng hẳn.** Không đổi sang thưởng bù (đề xuất bù bằng bạc trước đây bỏ).
- **Sửa dữ liệu theo quy tắc này:** ban đầu có nhóm rất lớn (Thiên Ưng `TCU-10` ở 6 chuỗi, `NH-4` ở 5 chuỗi); khi một sự kiện khoá, 15 sự kiện đỉnh cao khác sẽ biến mất (mỗi ván còn thêm 11 phiên bản của `CX01`). Tôi đã **đổi thưởng cuối của các chuỗi đỉnh cao** sang thứ không độc nhất (nguyên liệu kỳ trân dải 5, hoặc công thức riêng từng chuỗi: Thiên Lôi Châu, Phản Chấn Kính, Thúc Phong Phiến) trong `t171`, `t173`–`t180`.
- **Hiện còn 7 nhóm, mỗi nhóm đúng 2 sự kiện** (`KD-N05`/`KD-N23` với `NH-3`; `KD-N07`/`KD-N12` với `TC-10`; `KD-N22`/`KD-N67` với `CT-D007`; `KD-N26`/`KD-N38` với `NH-5`; `KD-N32`/`VT-C0-03-05` với `CT-R042`; `KD-N36`/`KD-N47` với `CT-R057`; `KD-N55`/`VT-C0-02-04` với `NH-4`). Mỗi người chơi chỉ làm một trong hai. Mỗi ván: 4 nhóm, 4 trên 567 sự kiện thuộc nhóm (sau khi đổi thưởng cuối các chuỗi đỉnh cao).

## 2. Từ chối sự kiện — [CHỐT]
| Giai đoạn | Quy tắc |
|---|---|
| Chưa bắt đầu | bỏ tự do, không mất gì |
| Đang làm (từ chối giữa chừng, kể cả trong mô phỏng) | **xoá hảo cảm, tag ẩn và quan hệ mà sự kiện đã gắn lên người chơi**; **giữ dấu ấn** (hành vi đã xảy ra) và thêm dấu ấn "bỏ giữa chừng"; giữ thưởng từng bước đã nhận, **trả lại vật ứng trước**; **thù hận nhẹ chỉ khi bên kia đã đầu tư** (nhận lời nhờ có hạn, người cần cứu, vật ứng), mức tăng theo tiến độ (40 §0) |
| Đã hoàn tất | không từ chối được; chỉ có thể **trả lại thưởng** (mất thưởng và quan hệ đi kèm, nhóm loại trừ mở lại) |

## 3. Mô phỏng và sự kiện — [CHỐT]
- **Mô phỏng không kích hoạt sự kiện mới.**
- Khi bạn đi theo một tuyến nhiệm vụ, mô phỏng **tua nhanh** các bước không cần quyết định (đi tới vị trí, chờ, thu thập, nộp vật, nói chuyện, trận tính nhanh theo 33 §5) và **dừng hỏi bạn ở mọi bước lựa chọn**; bạn chọn ngay tại chỗ.
- **(2026-12-23, đợt 0.8: có thêm công tắc «Tự quyết theo tính cách», mặc định tắt nên vẫn đúng mục này.)**
- **Không tự chọn thay người chơi.** Bỏ khái niệm "bước trọng yếu" và "tự chọn an toàn mặc định" đề xuất trước; lựa chọn đạo đức là phần cốt lõi.
- Dừng cả khi máu tụt thấp, bị phục kích, bị thương nặng.
- Có thể thêm chế độ tuỳ chọn "hệ thống chọn an toàn" sau này, không mặc định.

## 4. Tag ẩn theo mã sự kiện — [CHỐT hướng, người dùng đề xuất]
- Khi **hoàn tất hoặc bỏ** một sự kiện, gắn tag ẩn **`ky_uc:<mã sự kiện>`** lên người chơi (đã ghi vào mọi instance: `tag_an_khi_xong`).
- NPC và thế lực liên quan (cùng thế lực, cùng gia tộc, cùng khu) **nhận ra người chơi** qua tag và các dấu ấn cùng sự kiện, ví dụ sau chuỗi giúp thiếu chủ, người trong thế lực gặp lại gọi bạn là "ân nhân" hoặc "kẻ phản bội".

## 5. Cực tính dấu ấn: "anh hùng" hay "tội đồ" — [ĐỀ XUẤT, cần duyệt]
Để NPC nhận ra được, mỗi dấu ấn cần một **cực tính**. Tôi **gán tay cho 117 dấu ấn hạng nặng** (có mô tả đi kèm): **67 `tan_nhan`** (người ngoài cuộc coi là tội: cướp, phản bội, ép cung, giết theo lệnh, bán tin, tống tiền, giúp kẻ ác, nhận hối lộ, hợp tác với kẻ bên kia), **15 `nhan_hau`** (anh hùng, ân nghĩa: chặn triều bằng thân, cứu người trước của, giúp làng tránh kiểm đinh, không đốn cây cuối, ở bên người hấp hối, niêm phong cánh cửa), **35 `phuc_tap`** (quyết định lớn không phán xét: đóng hoặc mở, tách thế lực, quyết sinh sát, quy thuận hay kháng cự). Dấu ấn thường mặc định trung tính. Cả bộ dấu ấn là 710 mã.
- **Thang danh tiếng** theo thế lực hoặc khu: `nhan_hau − tan_nhan` trong dấu ấn gắn thế lực / khu đó; vượt ngưỡng dương → "anh hùng", ngưỡng âm → "tội đồ"; NPC cùng thế lực phản ứng đúng.
- **Chưa làm:** ngưỡng, cách NPC phản ứng (lời thoại, thái độ, giá cả), có hay không hệ quả lan sang thế lực khác (tin tức, doc 11).
- **Lưu ý:** gán cực tính là **đánh giá đạo đức** của tôi; nên bạn duyệt lại từng nhóm (đặc biệt nhóm `tan_nhan` có ranh giới mờ: bắt kẻ trộm lương nuôi dân, đốt di chiếu, giết Thú Vương để cứu bản).

## 6. Đề xuất khác và bước tiếp
- **Nhật ký người chơi** (xem lại dấu ấn và sự kiện đã làm, theo nước và thế lực) giúp người chơi tự thấy hệ quả.
- **Kiểm tra nhất quán tự động:** mỗi lần sửa dữ liệu chạy `t181`, `t167`, `t170`; đã có.
- **Nên chuyển sang dựng bản đồ và demo?** Có. Nội dung sự kiện đã đủ (cơ duyên 175, chuỗi mẫu 264, viết tay 47, thế giới 1; mỗi ván ~567 sự kiện, độ phủ nấc đủ). **Điểm nghẽn hiện nay không phải nội dung mà là động cơ chạy được**: chưa có gì chơi thử các sự kiện, mô phỏng, chiến đấu và bản đồ cùng nhau. Đề xuất **demo lát cắt dọc**: một nước (Đại Dực) + bản đồ nháp 48 nút + khoảng 20 NPC + một chuỗi cấp thấp (`VT-C0-02-05` Thuế lương nặng) + một cơ duyên lặp lại + trận + mô phỏng dừng ở lựa chọn, tái dùng `game/` (engine MVP) khi được.
