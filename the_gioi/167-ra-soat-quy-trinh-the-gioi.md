# 167 — Rà soát quy trình phần thế giới sau 154–166 (2026-12-21)

> **Trạng thái: chốt theo đề xuất (người dùng «làm theo đề xuất», ghi `CAN-DUYET-LAI.md`), chờ xem lại.** Viết trên Claude Duet, chỉ đọc tài liệu. Yêu cầu: «xem lại process để xem phần thế giới còn cần bổ sung thêm không».

## 1. Kết luận
- 8 bước phân tích của `153` đã đi tới bước 7a; lộ trình `146` §11 đã có đặc tả cho W0–W4 (W4a = `159` + `164` + `165`, W4b = `156` + `159` D2). **W5 và W6 chưa có đặc tả**, bước 7 còn nửa, bước 8 chưa bắt đầu.
- Lỗ lớn nhất không phải một mảng thiếu mà là **chưa có thứ tự code chung**: mỗi đặc tả tự chia đợt (E, R, F, Y, A, D, T, P, F, L), hai bộ trùng chữ F, và phiên PC không biết làm gì trước. §4 dưới đây là thứ tự gộp.
- Lỗ thứ hai: **chưa có một công cụ đo chung**. Mười đặc tả đều có mục «Đo 30 năm» nhưng mỗi cái giả định một công cụ riêng. Đề xuất làm một lệnh đo đầu tiên (§4 bước 1).
- 11 chỗ lệch giữa các đặc tả đã sửa ngay trong lần này (§2).

## 2. Lệch giữa các đặc tả (đã sửa trong commit này)
| # | Lệch | Sửa |
|---|---|---|
| 1 | `163` §2 và §6 trỏ «`157` câu 4» cho thế lực săn; đúng là câu 6 (câu 4 là tên món theo dải) | Sửa số câu ở `163` và dòng `CAN-DUYET-LAI` |
| 2 | `CAN-DUYET-LAI` còn dòng cũ đã bị thay: `164` câu 1–2 (6 tháng, 6 trục × 3 mức), `159` câu 5 (D0 → D4), `157` câu 2 (số ổ bản đầy đủ) | Ghi «thay bởi …» ở cột lý do, không xoá dòng |
| 3 | Mã đợt trùng: `156` F1–F5 và `165` F0–F3 | `165` đổi thành **C0–C3** (cờ) |
| 4 | `159` D1 còn ghi «bản sắc 56 nút» (bản đầy đủ) | Ghi chú: bản thử là 19 nơi theo `163` §3 |
| 5 | Khu sự kiện: `158` §7 nói mở rộng `bi_canh.js`, `154` §8 nói khung là `su_kien_tg.js` | Mẫu khu sự kiện đăng ký trong `su_kien_tg.js`; `bi_canh.js` chỉ giữ bí cảnh |
| 6 | Bỏ làng có ở ba chỗ: `154` E1 (đói / thuế → bỏ làng), `155` R2 (di dân), `164` P4 (bất mãn → bỏ làng) | **Một cơ chế di dân** (`155` §3.7). Thuế, trị an, hài lòng phe của `164` là yếu tố đầu vào trong `CN`; `154` chỉ sinh sự kiện người chơi thấy khi dòng đi vượt ngưỡng |
| 7 | Cống nạp có ở ba chỗ: `156` F2, `164` P3, W5 | Code một lần ở `156` F2 (`STL`); `164` P3 chỉ đọc; W5 thêm quy thuận / sáp nhập |
| 8 | Biết nơi (`158`, `biet.js`), biết hành động (`159` §3.4), cờ người (`165` §3.1b) | **Một sổ biết** (`BIET`, thêm loại «nơi», «hành động»); cờ người đọc sổ này, không lưu riêng |
| 9 | Thú hoạn: `157` Y3 có `tl_tieu_thu` riêng, `164` có thanh võ và trị an | Thanh võ / trị an là yếu tố trong `CN` của `tl_tieu_thu` (võ cao thì tiễu sớm), không thêm luật riêng |
| 10 | Số theo bản đầy đủ còn sót: `157` câu 1 dựa trên cạnh 97 km | Giữ «mỗi cạnh giảm một bậc»: `163` đã kiểm trên bản thử, 16 / 19 nơi có thú bậc 0–1 trong một cạnh. Ghi chú vào `157` |
| 11 | Bản đầu `168` §3.9 viết lại thế lực tự phát, trùng thiết kế C5 đã chốt ở `09`, `10`; §3.8 để phân đà giữ tên, lệch `36` §5.2 | Sửa `168`: dùng `09` / `10`, sáp nhập mất tên theo `36`; cống theo chốt mới `151` |

## 3. Chưa có đặc tả
| # | Thiếu | Ai đang chờ | Đề xuất |
|---|---|---|---|
| T1 | **W5**: đổi chủ, chiến tranh, thế lực tự phát, quy thuận / sáp nhập, tông môn chiến đầy đủ, sổ nợ `tra_dua.js` sang `CN` | `154` E3 và «Sau», `156` §3.10, `158` sơn trại lớn, `164` P4 | Đặc tả kế tiếp (`168`) |
| T2 | **W6**: người chơi lập băng, quản lý, làm người đứng đầu nơi chốn | `164` câu 4 | Sau W5 |
| T3 | **Sổ tay người chơi**: chỗ chung cho những gì người chơi biết (nơi kín, hành động ẩn, bãi săn đã nghe, chính sách nơi, tin đồn) | `157`, `158`, `164`, `165` đều có «người chơi thấy» nhưng mỗi cái một chỗ | Gộp vào đặc tả W6 |
| T4 | **Bước 7 còn lại**: điểm dừng 7 cạnh > 400 km, thuộc tính cạnh (an ninh `159` §3.8), biểu tượng trên bản đồ, nền thủy mặc vẽ lại | `159` câu 7–8, `163` §4 | Làm cùng W5 (chiến tranh cần cạnh, điểm dừng) |
| T5 | **Bước 8 cốt truyện nhỏ** | — | Sau W5 / W6, khi khung sự kiện và nơi chốn đã chắc |
| T6 | **Lời cho sự kiện**: `166` chưa có cụm cho từng mẫu sự kiện (`154`, `157` §3.10, `158` §3.2) | Bộ lời giao AI | Thêm cụm C11 khi mẫu sự kiện chốt (sau `154` E1) |
| T7 | **Chế độ cốt truyện** (đại kiếp `15`, `16`, `23`) trên hệ mới: đại kiếp đè lên thanh chính sách, cờ, đồng hồ áp lực thế nào | — | Để sau, tới khi chế độ thường chạy được |
| T8 | **NPC thay người**: `vong_doi.js` sinh NPC 18 tuổi «cùng nước» với người chết; nên đặt theo chỗ trống của thế lực và dân nút (L1, `156` F4) | `156` F4 | Một dòng sửa trong W5 hoặc `156` F4 |
| T9 | **Ngân sách mô phỏng tổng và kích thước lưu**: mỗi đặc tả có chi phí riêng, chưa ai cộng | Mọi đặc tả | Công cụ đo §4 bước 1 in cả hai |
| T10 | **Mở rộng ra nước khác**: khi nào, bằng cách nào (chạy lại luật sinh của `156`, `157`, `158`, `164` trên nước khác) | Phạm vi «Đại Dực trước» | Để sau; ghi điều kiện: bản thử đạt mọi số đo 30 năm |
| T11 | **Quy trình: tài liệu cũ đã chốt (`01`–`145`) dễ bị bỏ sót** khi viết đặc tả mới (lệch 11) | Mọi đặc tả sau | Trước khi viết, tra `tong_hop_thiet_ke/B` (và A, C) theo chủ đề; mục «Hiện trạng» ghi rõ tài liệu cũ đã chốt gì |
| T12 | **Cách làm đặc tả (người dùng 2026-12-22):** «làm thật chi tiết từng phần có thể làm trong game (thứ có tác dụng thật, những phần ít ảnh hưởng đến: cơ chế, gameplay, hiệu năng thì sẽ làm đơn giản) sau đó sẽ tinh gọn dần … nhìn vào cái đang có và xóa bỏ luôn dễ hơn tưởng tượng cái mới» | Mọi đặc tả sau | Phần người chơi thấy và chạm được: đặc tả đủ chi tiết. Phần nền ít ảnh hưởng: bản đơn giản nhất chạy được. Sau khi có số đo và chơi thử thì cắt bớt; ghi cái cắt vào `171` §3.3 |

## 4. Thứ tự code gộp (CŨ, không dùng để chọn việc)
> **Thay bằng `KE-HOACH-CODE-EA.md` (2026-12-23).** Bảng dưới giữ để tra lý do.

Mỗi bước chỉ bắt đầu khi bước trước đạt số đo của nó. Mã đợt giữ theo từng đặc tả.

| Bước | Gồm | Vì sao ở đây |
|---|---|---|
| 0 | **Test phần đã code**: 7a, K3, K3b, W3a (`test_case/CAN-TEST-TU-DUET.md`) | Đặc tả đang đi xa hơn phần đã test |
| 1 | **Công cụ đo thế giới**: một lệnh chạy ngầm 30 năm trên `?dd=1` (mở rộng `DOL`), in số đo của mọi đặc tả đã bật, thời gian mỗi tháng mô phỏng và kích thước lưu | Mọi bước sau đều đo bằng nó |
| 2 | `165` C0 + `159` D0: kiểm kê hành động, bộ tính cờ, bộ dịch biểu thức | Nền cho hành động, lời, nơi chốn |
| 3 | `164` P1–P2: thanh chính sách, phe | Cờ chính sách, di dân, thú hoạn đọc thanh |
| 4 | `155` R1–R2: bảng `THANG`, dân, nghề, di dân (gồm bỏ làng, lệch #6) | Nguồn cung của mọi thứ sau |
| 5 | `154` E1: khung sự kiện, đồng hồ áp lực | Khu sự kiện, thú hoạn, bất mãn đều sinh qua đây |
| 6 | `165` C1–C3 + `159` D1 + `160` T1; `166` L1 (`loi.js`, `x28_xuat_loi.js`, cụm C01–C03 do AI viết) | Người chơi thấy nơi khác nhau, có lời |
| 7 | `157` Y1–Y3: ổ, lan, đầu ổ, thú hoạn | Cần 7a và E1 |
| 8 | `156` F1–F4 + `164` P3: nếp, mục tiêu, cống nạp, người đứng đầu | Cần thanh, kho, sự kiện |
| 9 | W3b đoàn hàng (`152`), khi W3a đã test đạt | Đồng hồ «kho cạn», «đường nhiều hàng» cần đoàn hàng |
| 10 | `158` A1–A3 + `159` D4 (theo `165` §3.1b): độ kín, sổ biết, hành động ẩn, khu sự kiện | Cần sổ biết chung (lệch #8) và E1 |
| 11 | `159` D2 + `160` T2 + `156` F5 + `154` E2: nội cảnh, tu chặng 8–19, đại tỉ, đại hội | Cần thế lực có mục tiêu và người |
| 12 | `155` R3, `154` E3, `164` P4, `158` A4, `157` Y4–Y5, `159` D3; `166` L2–L4 | Phần sâu, cần các bước trên |
| 13 | W5 (`168`), rồi W6 | Chưa có đặc tả |

## 5. Đặc tả tiếp theo (thứ tự đề xuất)
1. `168` **W5** (đã viết 2026-12-21): đổi chủ, chiến tranh, thế lực tự phát, quy thuận / sáp nhập; kèm điểm dừng và thuộc tính cạnh (T4), NPC thay người (T8).
2. `169` **W6** + sổ tay người chơi (T2, T3) (đã viết 2026-12-21).
3. `170` **Bước 8 cốt truyện nhỏ** (T5), kèm cụm lời C11 cho sự kiện (T6) (đã viết 2026-12-21).
4. Để sau: chế độ cốt truyện trên hệ mới (T7), mở rộng nước khác (T10).

## 6. Đã chốt theo đề xuất (2026-12-21, chờ xem lại)
1. Sửa 10 chỗ lệch §2 ngay.
2. ~~Thứ tự code gộp §4~~ → theo `KE-HOACH-CODE-EA.md` (2026-12-23); vẫn giữ công cụ đo chung.
3. Đặc tả kế tiếp: W5 (`168`), rồi W6, rồi cốt truyện nhỏ.
4. Chế độ cốt truyện và mở rộng nước khác để sau, tới khi chế độ thường đạt số đo 30 năm trên bản thử.
