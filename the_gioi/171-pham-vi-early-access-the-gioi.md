# 171 — Phạm vi Early Access: phần thế giới (S02, 2026-12-21)

> **Trạng thái: đề xuất, chờ người làm game duyệt** (S02 «Bạn duyệt»). Viết trên Claude Duet, chỉ tài liệu. Người dùng 2026-12-21: «Làm bản phạm vi EA».
> S02 của `KE-HOACH-PHAT-HANH.md` ghi tên `the_gioi/75-pham-vi-early-access.md`, nhưng số 75 đã thành tài liệu tính cách, nên dùng số 171. Bản này **chỉ chia phần thế giới** (đặc tả `154`–`170` và phần đã code chưa test); kỹ thuật (G0), chiến đấu, chân dung, âm thanh, trang Steam vẫn theo kế hoạch phát hành.

## 1. Mục tiêu EA lấy từ kế hoạch phát hành
- **Đại Dực** là nước chơi được duy nhất (Q1); bán đứt, offline (Q6); EA Steam, Google Play sau. **Không có ngày cố định** (người dùng 2026-12-21: «ai đặt lịch bao giờ đâu? Mình định làm xong đại dực rồi xem mọi người thấy thế nào rồi mới làm tiếp»): EA là khi Đại Dực xong.
- Alpha G2: **10–20 giờ nội dung Đại Dực**.
- Vòng chơi EA (`KE-HOACH-PHAT-HANH` §5): **giai đoạn đầu** mối nguy quanh người chơi (thế lực ép thuế, cướp / thú dữ quanh làng, NPC nhắm đồ của mình) + mô phỏng; **giai đoạn giữa** phát triển, khám phá, «thế giới không chờ người chơi (NPC tự đồ nhau, thế lực tự bành trướng)».
- **Ghi rõ là sau EA:** đại cục / đại kiếp, chọn phe, **quản lý thế lực giai đoạn 2–3**, sang nước khác (§5 «Giai đoạn sau»).

## 2. Cách chia
- **Có 1:** thiếu thì vòng chơi EA không đứng được, hoặc là nỗi lo người dùng đã nêu («nơi nào cũng giống nhau, cảm giác trống rỗng»).
- **Có 2:** làm cho EA hay hơn rõ rệt; có thể đưa vào bản EA hoặc bản cập nhật EA đầu tiên.
- **Hoãn:** sau EA (cập nhật EA hoặc 1.0 / DLC).
- **Bỏ:** không làm cho Đại Dực ở bất kỳ bản nào, hoặc dọn đi.
- **Cỡ:** ngày làm trên PC (1 người + Claude, gồm test và đo), tính trên `demo/` hiện tại. Số ước lượng thô, sai được gấp rưỡi.

## 3. Bảng chia
> 2026-12-23: thứ tự làm và trạng thái ở `KE-HOACH-CODE-EA.md`. X1–X2 chuyển sang Có 1 (Có 1 ≈ 151, gồm 7 đã xong; Có 2 ≈ 154).

### 3.1 Có 1 (bắt buộc cho EA)
| Phần | Đợt | Vì sao | Cỡ |
|---|---|---|---|
| Test phần đã code | 7a, K3, K3b, W3a | Đã viết, chưa chạy lần nào | 3 |
| Công cụ đo thế giới 30 năm | `167` §4 bước 1 | Mọi phần sau đo bằng nó | 4 |
| Cờ và hành động theo nơi | `165` C0–C3, `159` D0–D1 | Trị đúng nỗi «nơi nào cũng giống nhau»; lấp 39 nơi trống | 12 |
| Tu luyện theo nấc, chặng 1–7 | `160` T1 | Thay nút «Tu hành» chung ở chặng người chơi EA chắc chắn đi qua | 4 |
| Thanh chính sách, phe | `164` P1–P2 | Hai làng khác nhau về cổng, giá, luật; nguồn của mối nguy «ép thuế» | 7 |
| Bảng tài nguyên theo dải; kho thế lực có nguồn mua dải 1–3 (`155` §3.2c, thêm 2026-12-22) | `155` R1 | Bỏ vật «tạm» trong code; NPC trong thế lực tu bình thường | 7 |
| Khung sự kiện, đồng hồ áp lực | `154` E1 | Xương sống «thế giới không chờ người chơi»; khu sự kiện, thú hoạn, chuyện đều cần | 10 |
| Nếp, mục tiêu, người đứng đầu thế lực | `156` F1, F2, F4 | Thế lực làm khác nhau; người chơi có người thật để gặp | 10 |
| Yêu thú ổ, lan, thú hoạn | `157` Y1–Y3 | «Thú dữ quanh làng», săn là vòng chơi đầu; nguồn nguyên liệu | 12 |
| Độ kín, sổ biết | `158` A1–A2 | Nền cho hành động ẩn và sổ tay; sửa 28 nhà dân bị tính là bí mật | 5 |
| Lời thoại lõi | `166` L1–L3 (`loi.js`, C01–C07 do AI viết, kiểm) | Game có chữ; chữ đi qua khoá (Q7) | 6 |
| Chuyển log ra khoá | `166` L5 | Q7 «hệ key ngay từ đầu»; việc máy móc, giao trợ lý | 6 |
| Sổ tay trong Sổ thiên cơ | `169` M3 | Người chơi thấy mình đã biết gì (tin trễ, tin sai) | 4 |
| Dải nền theo vùng, an ninh cạnh biên (thêm 2026-12-21) | `172` B1–B2 | Đường tiến rõ kiểu «mỗi vùng 2 cảnh giới»; gộp phần an ninh cạnh của `159` §3.8 | 6 |
| Dời NPC từ thành trấn về thế lực, chợ thành trấn bán dải 1–2 (thêm 2026-12-21) | `156` §3.10b, `155` §3.2b | Ý người dùng; chỉ sửa số và bảng, đo lại bằng DOL | 2 |
| Di chuyển theo ô trên bản đồ lớn, việc ngoài đường hiện trên ô (người dùng chọn 2026-12-22) | `173` O1–O5 | Cách chơi cốt lõi; đổi sau phát hành tốn hơn | 30 |
| Nơi đổi theo thời gian: cấp nơi, xuống cấp, sổ nơi (người dùng chốt 2026-12-22) | `176` ND1 | Nơi chốn sống theo năm; nền cho nhà, sản nghiệp, đường của phân đà | 6 |
| Bình cảnh công pháp 2 trong 3, công pháp theo giới (người dùng chốt 2026-12-22) | `177` CP1–CP2 | Lý do đi săn, đi nơi, vào thế lực từ giờ chơi đầu | 7 |
| **Cộng** | | | **≈ 141** |

### 3.2 Có 2 (nên có)
| Phần | Đợt | Vì sao | Cỡ |
|---|---|---|---|
| Tu luyện chặng 8–19 | `160` T2 | Người chơi giỏi sẽ vượt chặng 7 trong 10–20 giờ; thiếu thì quay về nút chung | 6 |
| Dân, nghề, di dân; khai thác cần người | `155` R2 | Ý người dùng (dân thường làm món thấp); kinh tế bớt tự sinh | 8 |
| Đại hội võ quán, quốc gia | `154` E2 | Chuyện lớn đều đặn, có thưởng, NPC tự ghi danh | 6 |
| Thế lực săn | `157` Y4 | Nhỏ, dùng thế lực sẵn có | 2 |
| Nội cảnh thế lực đợt 1 | `159` D2 | Người chơi gia nhập được (đã code giai đoạn một); vào trong phải có việc | 7 |
| Hành động ẩn (vài cái mỗi trấn) | `159` D4 bản nhỏ | Lý do đi hỏi chuyện, kết thân | 4 |
| Tranh địa bàn, đổi chi phối | `168` X1–X2 | «Thế lực tự bành trướng» của §5; bản nhỏ: không tông môn chiến. **Chuyển lên Có 1** (2026-12-23) | 10 |
| Băng C5 tự phát | `168` X4 | Cướp quanh làng tự sinh; bản thử đã có 7 thổ phỉ nên không bắt buộc | 6 |
| Cốt truyện nhỏ, 3 khuôn đầu | `170` TN1 + phần C11 cho 3 khuôn | Chuyện có người thật, chống cảm giác trống | 8 |
| Các cách qua biên, mở đường (thêm 2026-12-21) | `172` B3–B4 | Giấy, hối lộ, lẻn, dẫn đường, hộ tống; nhiệm vụ mở đường | 8 |
| Mạng phân đà, tiến cử lên; thế lực mua ở trấn, người bán tới tận nơi (thêm 2026-12-21) | `156` §3.10b, `155` §3.2b | Dẫn đường người chơi; nguyên liệu chảy giữa thành trấn và thế lực | 7 |
| Bổng lộc quan, kho triều đình, triều cống (thêm 2026-12-22) | `164` §3.4b | Quan có nguồn tu luyện thật; thế lực chọn tự cấp hay triều cống | 4 |
| Mạng phòng bên trong bí cảnh (thêm 2026-12-22, chờ chọn) | `174` BK1–BK3 | Bí cảnh hay hơn rõ; BC-01 vẫn chạy với 3 tầng nếu chưa làm | 11 |
| Khung đường tổng đà / phân đà, phong (người dùng đưa hướng 2026-12-22) | `176` ND6 | Thế lực có cơ ngơi thật; nền cho quản lý | 4 |
| 4 thế lực tiêu biểu + 11 nơi có tên (người dùng chốt) | `176` ND2 | Chiều sâu làm tay dồn vào nơi người chơi gắn bó | 14 |
| Cơ ngơi nhà chung (người dùng chốt) | `176` ND4 | Nhà có công trình, người làm có việc thật | 6 |
| Quản lý thế lực cấp phân đà cho tông môn, bang phái, thế gia (người dùng chốt (b)); nội dung từng đường ở `178` | `176` ND5, `178`, kéo một phần `169` M2, M4 | Người chơi tham gia quản lý thật | 20 |
| Luật (cả luật về giới), chủ tu, 5 trọng tâm phát triển (đề xuất) | `176` ND7 | Mỗi thế lực, thành trấn có bản sắc và hướng đi riêng | 4 |
| Bảng cân hàng của thế lực, mua bán giữa thế lực (người dùng chốt 2026-12-22) | `179` KT1–KT2 | Thế lực cần hàng thật nên có lý do buôn | 9 |
| Đoàn hàng thật bản nhỏ, thương hội, tiêu cục (người dùng chốt 2026-12-22; kéo W3b từ Hoãn lên) | `180` W3b nhỏ, TH1, TC1 | Thương hội, tiêu cục, bang phái có việc thật | 20 |
| **Cộng** | | | **≈ 164** |

> `176` §11 (2026-12-22): người dùng chốt cả 4 câu; ND1 ở Có 1, ND2, ND4–ND7 ở Có 2 (đã cộng). `177` người dùng chốt vào Có 1 (đã cộng). `178` là nội dung của ND5, người dùng chốt cả 2 câu.

### 3.3 Hoãn (sau EA)
| Phần | Đợt | Vì sao |
|---|---|---|
| Đấu giá; tiền trang | DH-05; `180` TT | W3b bản nhỏ đã lên Có 2 (`180`, 2026-12-22); tiền trang để sau theo người dùng chốt |
| Tranh điểm có giao tranh, thiên tai | `154` E3 | Phần chiến đã gộp vào `168` X1 |
| Cạn và sinh lại, tranh điểm quý | `155` R3 | Cần 30 năm mới thấy; EA chơi vài năm game |
| Đổi mục tiêu, thưởng đại tỉ | `156` F3, F5 | Tinh chỉnh |
| Yêu thú không xấu hẳn, quan hệ «dữ» | `157` Y5 | Hương vị |
| Khu sự kiện từ áp lực, KDB tiễu / dời | `158` A3–A4 | Cần E1 chạy ổn trước |
| Nơi `dt:`, quan phủ, bang ngầm | `159` D3 | Khối lượng lớn, nội dung viết tay |
| Đối ngoại nơi chốn, sự kiện bất mãn | `164` P3–P4 | Cần `154` và `168` |
| Tông môn chiến, thanh trừng, quy thuận, sáp nhập, ly khai, liên minh | `168` X3 | Lớn, nhiều rủi ro cân bằng |
| Người chơi vào vùng chiến | `168` X5 | Cần X3 |
| Lập băng, thẻ quản lý, giai đoạn 2–3, đứng đầu nơi chốn | `169` M1, M2, M4 | Kế hoạch phát hành §5 đã đặt quản lý thế lực 2–3 sau EA |
| Sự kiện còn lại | `169` M5 (DH-01, CD-01 vào khung) | DH-01 cần nhiều nước |
| Khuôn chuyện 4–12 | `170` TN2–TN3 | Thêm dần trong cập nhật EA |
| Tin đồn, cáo thị đủ bộ | `166` C08–C10 phần còn lại | EA dùng mục chung |
| Chế độ cốt truyện, đại kiếp trên hệ mới | `167` T7 | §5: sau EA |
| Biên chiến, nước khác | CT-03, `167` T10 | Chỉ Đại Dực |
| Mở nước thứ hai, dời món `tam_dd` | `172` B5 | Chỉ Đại Dực |
| Cùng thế lực lên nơi mới | `169` §3.3b | Cần người chơi ở cấp cao hoặc đứng đầu (W6) |
| Phe bên trong triều đình | `164` §3.4b | Cần `164` P3 và chế độ cốt truyện mới thấy rõ |

### 3.4 Bỏ
| Phần | Vì sao |
|---|---|
| 29 hành động giả (`hd_dia_diem.js`) | Nút bấm không có tác dụng; `159` câu 2 đã chốt bỏ |
| Hành động nội cảnh chết không nối được (trong 99 cái) | Nối cái nào được ở D0; còn lại xoá thay vì để chết |
| 41 nguyên liệu không gán được vai (`155` §3.6) | Vật không ai cần làm loãng túi đồ; gán được thì giữ |
| Sự kiện cũ ngoài Đại Dực trong bản EA | Không có nước đó; giữ trong `the_gioi`, không xuất vào pack EA |
| Thú triều lớn, cố đô BC-03 ở chế độ thường | Đã chốt chỉ ở chế độ cốt truyện |

## 4. Đánh giá thẳng
- **Có 1 ≈ 141 ngày** (gồm di chuyển theo ô `173`, nơi đổi theo thời gian `176` ND1, bình cảnh công pháp `177`), **Có 2 ≈ 164 ngày** (đã cộng `174`, `172`, phần phân đà, tài nguyên ở thế lực và `176` ND2, ND4–ND7), chỉ cho phần thế giới, làm trên PC. Chưa tính nền kỹ thuật (Electron, Android, lưu game), chiến đấu mới, chân dung động, âm thanh, UI điện thoại.
- Không có ngày EA, nên con số này dùng để **xếp thứ tự** (Có 1 trước) và biết Đại Dực còn bao xa, không phải để cắt theo hạn.
- Sửa 2026-12-22: bỏ mốc G4 07–09/2027 và câu «lịch hay phạm vi»; mốc trong `KE-HOACH-PHAT-HANH` §6 là ước lượng cũ do Claude viết, không phải lịch người dùng đặt.

## 5. Chỉ người làm game quyết
1. ~~Lịch hay phạm vi~~: bỏ (2026-12-22), không có ngày EA; EA là khi Đại Dực xong.
2. **Thế lực tự bành trướng có trong EA không** (`168` X1–X2, đang ở Có 2): §5 của kế hoạch phát hành coi đó là điểm khác của game so với Quỷ Cốc Bát Hoang. Đề xuất: **có, bản nhỏ** (tranh địa bàn, đổi chi phối, không tông môn chiến), đưa lên Có 1 nếu chọn hướng (c). **✅ Người dùng chốt 2026-12-23: có, bản nhỏ; X1–X2 chuyển lên Có 1, làm sau phần nền.**
3. **Lập băng của người chơi có trong EA không** (`169` M1–M2, đang Hoãn theo §5): đề xuất **hoãn**; là mục tiêu tốt cho cập nhật EA đầu tiên. **✅ Người dùng chốt 2026-12-23: hoãn sang bản cập nhật EA đầu tiên.**

## 6. Việc kéo theo khi duyệt
- Ghi lại thứ tự code `167` §4 theo nhóm ở đây (Có 1 trước, bỏ các bước Hoãn khỏi trước EA).
- Sửa dòng S02 của `KE-HOACH-PHAT-HANH.md` trỏ sang tài liệu này.
