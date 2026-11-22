# Hình nhân vật cho bản đồ và trận đánh: gộp kiểu, bộ hành động, màu thế lực — 2026-11-21

> **[ĐỀ XUẤT, đã thử nghiệm bằng ComfyUI; chưa vẽ hàng loạt].** Script: `tools/anh/t202_thu_hinh_hanh_dong.py` (thử đổi màu và pose), `t203_thu_mau_khoa.py` (thử màu khoá), `t204_kieu_nhan_vat_mau_the_luc.py` (gộp kiểu + màu 99 thế lực, 4/4 kiểm PASS). Dữ liệu: `du_lieu/kieu_nhan_vat.json`, `du_lieu/mau_the_luc.json`. Ảnh thử: `tools/anh/figure_lib/thu_hanh_dong/` (`doi_mau.jpg`, `hanh_dong_de_tu.jpg`, `hanh_dong_quan_su.jpg`, `mau_khoa.jpg`).

## 1. Trả lời: có vẽ lại không?
**Có, nhưng chỉ bộ MỚI cho bản đồ và trận đánh; 348 trang phục chân dung hiện có giữ nguyên cho hội thoại.**
- Trang phục chân dung (kế hoạch 348 ảnh, 69 role × tuổi × giới × 3–4 pose) là lớp **từ cổ đến đầu gối** ghép với đầu; không phải toàn thân, không có hành động, nhiều role trùng dáng. Không dùng làm hình trận được.
- **Hình đứng toàn thân** hiện chỉ có cho 29 NPC demo cũ (vẽ riêng từng vai), chưa gắn thế giới mới; chiến đấu thử (`game/battle.js`) mới có 2 hình đứng + hiệu ứng.
- **Không đổi màu hình hiện có được cho ra màu thế lực rõ** (xem §2A): hình toàn tối/trung tính nên chỉ ngả sắc nhẹ. Hình mới cần **màu khoá**: vẽ cùng một cách bằng 2–3 màu khoá để phần mềm tách vùng rồi đổi theo thế lực.
- **Gộp style: nên.** 69 role, 779 chức vụ, 25 lĩnh vực gộp thành **17 kiểu dáng** (§3); mỗi kiểu vẽ một lần cho mọi thế lực.

## 2. Ba thí nghiệm (ảnh trong `figure_lib/thu_hanh_dong/`)
**A. Đổi màu hình có sẵn (t103 + bảng màu t104):** `doi_mau.jpg`. Áo xám/đen của hình hiện có chỉ ngả xanh/nâu/đỏ rất nhẹ; áo trắng gần như không đổi; hình đẹp nhưng **không đọc được thế lực** ở cỡ nhỏ. Kết luận: không dùng làm gốc đổi màu.
**B. Vẽ tư thế hành động từ một hình đứng (FLUX klein, ảnh tham chiếu):** `hanh_dong_de_tu.jpg`, `hanh_dong_quan_su.jpg`. **Giữ được nhân vật, quần áo, nét mực** qua 4 tư thế (chém, đỡ, ngã, thi triển). Lỗi thấy được: (1) có tư thế tự vẽ thêm **mắt/miệng** vào mặt trống; (2) vũ khí hóa **kiếm kiểu Nhật** (cần chỉ rõ kiếm thẳng/đao theo kiểu); (3) nền trắng + bóng đất (cần nền chroma + cấm bóng); (4) "thi triển" còn đơn điệu (hai tay giang). Kết luận: **vẽ khung tư thế chính bằng AI được**, cần prompt riêng từng kiểu và lọc.
**C. Màu khoá:** `mau_khoa.jpg`. Hình gốc vẽ áo chính = xanh lam-lục phẳng, viền/đai = cam; tách vùng theo sắc; đổi sang 6 thế lực (Môn phái xanh, Quan phủ đỏ, Tà phái đen/đỏ, Tôn giáo xám/vàng, Lục lâm nâu, Y dược trắng/lục): **đổi màu sạch, giữ nét mực và bóng**, đọc thế lực ngay. Đánh đổi: tranh phẳng hơn bản thủy mặc có loang (xem §6).

## 3. 17 kiểu dáng (gộp từ role, chức vụ, lĩnh vực)
| Kiểu | Giới | Binh khí/đạo cụ | Chiến đấu | Gồm |
|---|---|---|---|---|
| dan_thuong | nam, nữ | tay không/gậy | không | nông dân, hàng rong, người làm thuê |
| van_nhan | nam, nữ | quạt/sách | không | thư sinh, y sư, dược sư, ngoại giao |
| quan_lai | nam, nữ | ấn | không | huyện lệnh, thủ phụ, quan văn |
| binh_si | nam | thương/đao | có | quân đội, cấm quân, bổ khoái, lính thuê |
| kiem_khach | nam, nữ | kiếm thẳng | có | hiệp khách, đệ tử kiếm phái, tiêu sư, lãng nhân |
| dao_khach | nam, nữ | đao/đại đao | có | thổ phỉ, bang chúng, chiến binh |
| quyen_su | nam, nữ | tay không | có | võ tăng, La Hán, hộ pháp, giáo đầu |
| dao_si | nam, nữ | phất trần/kiếm gỗ | có | đạo môn, tu hành |
| tang_nhan | nam, nữ | thiền trượng | có | Phật môn |
| doc_su | nam, nữ | bình độc/cổ trùng | có | độc cổ vu |
| thich_khach | nam, nữ | chủy thủ/ám khí | có | sát thủ, ám nhẫn, tình báo |
| thuong_gia | nam, nữ | bàn tính | không | thương hội, hào tộc, chủ quán |
| tho_ren | nam, nữ | búa | không | lò rèn, cơ quan sư, dệt, ám khí |
| khat_cai | nam, nữ | gậy/bát | có | Cái Bang, bần cùng |
| man_toc | nam, nữ | đao cong/cung | có | Thiết Lân, Sa Đà, Bách Việt, ngự thú |
| hai_dao | nam, nữ | đao ngắn/chèo | có | thuỷ phỉ, hải sản |
| cung_nu | nữ | quạt/khay | không | ca nữ, cung nữ (NPC không nhân quả) |
Ánh xạ chức vụ → kiểu: ưu tiên theo **vai trò** (tài chính, y dược, ngoại giao, chế tác, hậu cần, tình báo) rồi **lĩnh vực**, cùng vài tên chức vụ (La Hán, Đạt Ma, Võ Sĩ, Hộ Pháp → quyền sư). **Phủ 779/779 chức vụ** của 99 thế lực, mọi kiểu đều có chức vụ dùng tới (trừ cung_nu, chỉ cho NPC không nhân quả). Phân bố: kiếm khách 122, dân thường 110, thích khách 86, thợ rèn 58, thương gia 56, văn nhân 52, quan lại 46, hải đạo 45, man tộc 39... Lão nhân là **biến thể** (tóc bạc, gậy) chứ không thêm kiểu. Không có trẻ em (chính sách 33).

## 4. Bộ hành động
- **Bản đồ/khung cảnh** (mọi kiểu): đứng (thở), đi (2 khung), nói chuyện, làm việc, nghỉ: chủ yếu **tween** (nhún, lắc, nghiêng) trên 1–2 hình.
- **Chiến đấu (11 kiểu):** đứng, đi (2), đánh nhẹ (2), đánh nặng/thi triển, đỡ, né (**tween trượt/nghiêng, không vẽ**), trúng đòn, ngã, thắng = **10 hình/giới**. **Không chiến đấu (6 kiểu):** đứng, đi (2), nói chuyện, làm việc, trúng đòn, ngã = 7 hình/giới.
- Chuyển động = **đổi hình + tween + hiệu ứng** có sẵn (`art/fx`, nhuộm theo nguyên tố, `battle.js`: rung, giật, lao tới, ngừng khung khi trúng đòn). Phong cách "bóng rối giấy" hợp tranh thủy mặc, không cần 12 khung mượt.
- **Ánh xạ vào hệ chiến đấu 25 §11:** đánh thường → danh_nhe; kĩ năng/công pháp → thi_trien; tắt kĩ năng/đỡ → do; né → ne; HP thấp → trung_don; hạ gục → nga.

## 5. Quy trình vẽ và chạy
1. **Hình gốc** mỗi (kiểu, giới) bằng màu khoá (áo chính = xanh lam-lục, viền/đai = cam, đai phụ = tím), nền chroma xanh lá (khác màu khoá và da), không bóng đất, mặt trống.
2. **Tư thế** từ hình gốc bằng klein ảnh tham chiếu (prompt riêng từng kiểu, chỉ rõ binh khí); 2 seed, chọn lọc; tự động loại ảnh có mặt (kiểm vùng mặt), nền sạch (chroma key), cùng chiều cao chân.
3. **Tách vùng** theo sắc khoá → ghi mặt nạ (áo, viền, đai) kèm ảnh.
4. **Runtime:** nạp hình + mặt nạ, đổi màu trên canvas theo **bảng màu thế lực** (`mau_the_luc.json`: main/accent/sash cho 99 thế lực, lấy kiểu thế lực t104 + dịch sắc theo nước), giữ bóng và nét mực; **cache theo (kiểu, giới, tư thế, thế lực)**; thêm **phù hiệu** (12 dấu) nhỏ trên áo hoặc khăn.
5. **Gắn NPC:** chức vụ → kiểu (bảng §3); giới, tuổi sinh theo seed (lão nếu tuổi > 60); thế lực → bảng màu; người chơi tự chọn.
6. **Kích thước:** bản đồ 96–128 px cao, trận đánh 360–480 px.

## 6. Số lượng, công sức, rủi ro
- **287 hình** cần vẽ (17 kiểu, 1–2 giới; né bằng tween). Ước ~2 giờ GPU nếu 2 seed; công sức chính là chọn lọc.
- **Màu thế lực:** 99 bảng màu, 4/4 kiểm PASS. **Thế lực tà/ma giáo toàn đen** (5 thế lực cùng `#1f1f1f`): phải phân biệt bằng màu phụ và phù hiệu; chỉ 2 cặp cùng nước va chạm và đã đổi phù hiệu.
- **Mất nét thủy mặc:** màu khoá làm tranh phẳng hơn hình cũ. Cách giảm: prompt "ink wash shading in the same hue", chồng thêm kết cấu giấy/loang nhẹ ở runtime; cần thử so sánh bản phẳng với bản có loang.
- **Mặt:** hình trận nhỏ nên mặt trống ổn; phải lọc tự động ảnh tự thêm mắt miệng.
- **Đồng nhất vũ khí và chiều cao:** một kiểu mỗi loại binh khí, chuẩn hoá chiều cao chân và điểm neo (chân, tay cầm) để ghép FX.
- **Lão nhân:** dùng biến thể (tóc bạc, gậy) chứ không vẽ lại cả bộ.

## 7. Cần bạn chốt
1. Đồng ý vẽ bộ MỚI theo **17 kiểu** (và giữ 348 trang phục chân dung cho hội thoại)?
2. **Màu khoá** (tranh phẳng hơn) có chấp nhận, hay muốn thử bản có loang nhẹ trước khi vẽ hàng loạt?
3. Danh sách 17 kiểu và binh khí (đặc biệt: man tộc gồm ngự thú; hải đạo gộp Đông Doanh; có cần kiểu riêng cho võ sĩ Đông Doanh/Mạc Phủ, kỵ binh thảo nguyên, khôi lỗi?)
4. Thế lực đen cả loạt: dùng phù hiệu và màu phụ phân biệt, hay chỉnh bảng màu riêng cho tà phái từng nước?

## 8. Bước làm kế (đề xuất)
Làm **hai kiểu mẫu đầy đủ** (kiem_khach nam và dan_thuong nữ): đủ hành động, mặt nạ, đổi màu; nối vào demo (bản đồ và một trận) để xem trước khi vẽ 17 kiểu.

## 9. ĐÃ CHỐT (2026-11-21) — trả lời §7
1. **Hai bộ hình riêng:** các kiểu **chân dung** (348 trang phục) hiển thị khi mở hộp thoại hoặc hồ sơ nhân vật; **chiến đấu và bản đồ** hiển thị bằng **17 kiểu** đang vẽ (doc 72).
2. **Màu khoá phẳng hay có loang:** chưa chốt, người dùng muốn **xem nhiều mẫu hơn giữa hai loại** để chọn (xem ảnh so sánh `figure_lib/thu_hanh_dong/so_sanh_phang_loang.jpg`).
3. **Kiểu riêng** (võ sĩ Đông Doanh/Mạc Phủ, kỵ binh thảo nguyên, khôi lỗi): nên có nhưng **hiện tại chưa làm**.
4. **Thế lực đen cả loạt:** phân biệt bằng **bảng profile** (tên, phù hiệu, thông tin), **không cần phân biệt rạch ròi bằng trang phục**.
5. **Chọn kiểu B (loang thủy mặc)** (2026-11-21). Thử 4 mức loang bằng prompt (t212, `muc_loang.jpg`): L0 phẳng (độ lệch sáng trong áo 0,07–0,08), L1 nhẹ (0,09–0,10), L2 vừa (0,18), L3 đậm (0,16–0,17, lỗ mặt nạ 1–3%, viền chưa đổi màu). **Cách loang = AI vẽ nhiều sắc độ cùng một sắc (tối/sáng) trong áo với mực loang ở nếp gấp;** khi đổi màu, phần sáng tối đó được giữ lại và nhân vào màu mới (`recolor`: màu mới × độ sáng điểm ảnh/mức tham chiếu), nên vân loang hiện ra bằng màu thế lực. Khuyến nghị **L1–L2**; L3 làm vân tối đọng ở viền, mặt nạ hở và sai nét giữa các hình.
