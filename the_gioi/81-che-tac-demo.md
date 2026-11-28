# Chế tác trong demo (G10.3 / P7) — 2026-11-28

> **Trạng thái: ĐÃ CODE 2026-11-28** — `demo/he/che_tac.js`, màu túi ở `demo/he/hanh_trang.js`.

> Áp `34` §2, §4, §5 và `35` vào demo. **[CHỐT]** = người dùng chốt 2026-11-28; **[TẠM]** = số / cách tôi đặt (đề xuất gọn, người dùng cho làm luôn), nằm trong `CTC.CF` / `HTR.CF`.

## 1. Màu vật phẩm và cách gọi — [CHỐT]
- Vật có màu (trắng / xanh / tím / vàng / đỏ = phát huy 60–100%, 34 §4.1). Một vật khác màu là **một loại riêng, ô riêng** trong túi.
- **Nguyên liệu gọi theo "giai"** (Nhất giai = trắng … Ngũ giai = đỏ; giai càng cao càng tốt). Lý do: "phẩm" đã dùng cho công pháp (hạ … thần = màu), "giai" chưa dùng.
- Thành phẩm (đan, vũ khí, pháp bảo) gọi theo màu. Công pháp: màu sơn trên vỏ sách (khi có hình); demo chưa có hình vật → **hiện màu bằng nền ô**.
- [TẠM] Nguyên liệu mua ở chợ / tiệm = giai thấp nhất của loại đó (`mau_co_the_co[0]`); nhặt / săn / thu hái (ddLoot) tung giai trong `mau_co_the_co` (70% / 25% / 5%). Vật cũ trong túi không ghi màu = màu thấp nhất.
- [TẠM] Giá bán theo màu: × hệ số màu `gia_tam` so với màu thấp nhất của loại.

## 2. Học công thức — [TẠM, đề xuất gọn]
- Công thức dải 1–2 **mua** ở Dược Các (đan) / Tiệm Rèn, Xưởng chế tác (rèn), trong tầm hàng của khu; giá = 0,6 × giá công pháp cùng dải (dải 1 ≈ 30 bạc, dải 2 ≈ 150). Điều kiện mua + tiền theo bên như G10.1.
- Dải 3+ chỉ qua thế lực / thầy / cơ duyên — **để sau** (bước 4, 6).
- Biết công thức: `S.ct[id]`.

## 3. Lò — [TẠM]
- Lò đan: Dược Các, Dược viện, Đan phòng, Lò đan, Hoả luyện. Lò rèn: Tiệm rèn, Xưởng chế tác, Lò đúc, Lò dung nham, lò rèn nhà thợ rèn.
- Cấp lò: khu T4 / T3 = 1 (phàm), T2 / T1 / KĐB = 2 (linh), cơ sở thế lực có lò lớn (`lo_dan_lon`, `lo_duc_chinh`, `lo_dung_nham`, `hoa_luyen`) = 3 (bảo); cơ sở thế lực khác = 2.
- Trần màu theo lò: phàm → tím, linh → vàng, bảo → đỏ. Thuê lò: 2 × cấp² bạc mỗi mẻ; lò nhà mình miễn phí. Lò thế lực chỉ cho người trong môn (như cơ sở G10.1).

## 4. Làm một mẻ
- Điều kiện: biết công thức, tư chất nghề ≥ `tu_chat_nghe_toi_thieu`, cấp lò ≥ `co_so_cap`, đủ nguyên liệu, đủ tâm lực (đan) / thể lực (rèn).
- [TẠM] Lượng: nguyên liệu chính × 3, mỗi phụ × 2. Tốn 6% tâm lực (đan) / 8% thể lực (rèn) mỗi giờ của `thoi_gian_gio`; trôi đúng số giờ đó.
- [CHỐT] Tỉ lệ thành công p = 0,6 + 0,02 × (tư chất − tối thiểu), kẹp 0,5–0,95. **Thất bại không ra sản phẩm**: mất hết phụ liệu, nguyên liệu chính mất một nửa (làm tròn lên).
- Màu (34 §4.2): min(giai nguyên liệu chính, trần lò, trần nghề), tung một lần ±1 bậc (lên 15% + khí vận, xuống 15%), vẫn kẹp dưới hai trần. [TẠM] Trần nghề theo tư chất: < 25 trắng, 25 xanh, 45 tím, 65 vàng, 85 đỏ (khớp tư chất tối thiểu theo dải 10/25/45/65/85).
- Ra mẻ: đan `so_vien_moi_me` × (1 + (tư chất − tối thiểu) / 100); rèn 1 món.
- Tư chất nghề +1 khi thành, +0,5 khi hỏng (trần theo cảnh giới, `NV.themTc`).

## 5. Thành phẩm dùng vào đâu
- **Đan hồi HP** → ô ngoại vật trong trận: hồi `tham_khao_pct_hp`% × phát huy màu (Tiểu Hồi Huyết Đan trắng = 12% × 0,6 ≈ 7%). Trận dùng viên màu cao nhất trước.
- **Đan rèn luyện / đột phá** → chính là vật tiến trình `thay_cho` (IT-xxx, cùng tên), dùng như hiện tại ở đột phá (chưa nhân màu — để sau).
- **Vũ khí** → **ô vũ khí** (ngoài 4 ô ngoại vật, 1 món, không độ bền). Cần nấc ≥ `nac_toi_thieu_dung`. [TẠM] Chỉ có tác dụng khi võ kĩ đang dùng cùng binh khí (`con` của công thức = `gay` của kĩ năng): công × (1 + 0,25 × phát huy màu × hệ số dải), hệ số dải = 1 nếu dải vũ khí ≥ dải cảnh giới, mỗi dải thấp hơn × 0,6. NPC chưa có vũ khí.
- **Pháp bảo, pháp bảo hộ thân**: rèn được, bán được; **chưa có tác dụng trong trận** (bước riêng, 34 §7a còn mở).
- Bán đồ chế tác: ở Tiệm rèn / Dược Các / phường thị, 50% giá (`KTE.gia(loai, dải, màu)`).

## 6. Bỏ / giữ trong demo
- "Thuê lò chế Thuốc cầm máu" (ra thuốc không cần nguyên liệu) → đổi thành mở bảng chế tác ở lò.
- "Rèn đồ sắt bán" (việc làm thuê, sinh hoạt bản cũ) giữ nguyên như một việc kiếm sống.

## 7. Để sau
- NPC chế tác (nguồn hàng kinh tế thế lực) → bước 6. Công thức dải 3+ qua thế lực / thầy / cơ duyên → bước 4. Pháp bảo trong trận + ô hộ thân. Đan tiến trình nhân màu. Lò tự chạy khi có đệ tử.
