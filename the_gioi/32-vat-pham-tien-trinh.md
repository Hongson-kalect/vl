# Vật phẩm tiến trình theo bản đồ (sinh bởi t157_vat_pham_tien_trinh.py, 2026-11-19)

> **Cơ chế đề xuất, chưa có số.** Dữ liệu: `du_lieu/vat_pham_tien_trinh.json`. Dựa vào `canh_gioi.json` (đột phá và tài nguyên từng nấc), võ lực từng nút (`11`), vùng yêu thú (`07`), lĩnh vực thế lực (`02`), địa tầng (`13`).

## 1. Ý chính

- **Vật phẩm rèn luyện, đột phá, cảm ngộ** lấy từ **ba nguồn**: (1) **bán** bởi NPC hoặc thế lực (theo địa tầng và lĩnh vực), (2) **trong túi NPC** (theo chức vụ), (3) **tìm ở khu nguy hiểm** (theo võ lực của nút hoặc vùng yêu thú).
- **Mỗi nấc có điều kiện đột phá riêng** (hành vi, vật phẩm hỗ trợ, địa điểm, rủi ro), lấy từ dữ liệu cảnh giới: bảng ở mục 3. Vật phẩm chỉ **hỗ trợ** (tăng tỉ lệ, giảm rủi ro); từ nấc 15 trở lên chủ yếu là **hành vi, tâm cảnh và cơ duyên**.
- **Vật phẩm cảm ngộ** (trà ngộ đạo, trầm hương, tàn quyển) **chỉ tốn thời gian và tâm lực** (đã chốt ở `25`).

## 2. Danh mục vật phẩm (30)

| Mã | Tên | Loại | Nấc dùng | Hiếm | Tác dụng | Nơi bán chính |
|---|---|---|---|---|---|---|
| IT-001 | Thuốc cầm máu | thuoc_chua | 1–6 | pho_thong | cầm máu, giảm thương tích nhẹ | dan_duoc, thuong_tai_chinh |
| IT-002 | Thang Dược Dục | dan_ren | 2–4 | pho_thong | ngâm tắm rèn da; thiếu thì tích ám thương (rủi ro) (ngải cứu, xuyên khung, hồng hoa, rượu trắng) | dan_duoc |
| IT-003 | Cao Bổ Huyết | dan_ren | 3–5 | pho_thong | rèn cơ; cần No Đủ cao (đương quy, hoàng kỳ, xương thú) | dan_duoc |
| IT-004 | Cao Dán Cốt Tủy | dan_ren | 4–5 | pho_thong | rèn xương; tốn bạc nhất giai đoạn | dan_duoc |
| IT-005 | Tục Đoạn Tán | dan_ren | 4–6 | pho_thong | liền xương, giảm thương khi luyện cốt (tục đoạn, cốt toái bổ, huyết kiệt) | dan_duoc |
| IT-006 | Dẫn Khí Đan | dan_dot_pha | 5–6 | pho_thong | tăng tỉ lệ cảm khí (nấc 5) (nhân sâm non, phục linh, cam thảo) | dan_duoc |
| IT-007 | Thanh Tâm Tán | thuoc_chua | 5–8 | pho_thong | giải tẩu hỏa nhẹ, trấn tâm | dan_duoc |
| IT-008 | Hoàng Tinh Đan | dan_ren | 6–8 | pho_thong | tăng tiến độ tụ khí | dan_duoc |
| IT-009 | Bổ Khí Hoàn | dan_ren | 6–9 | it_gap | bổ khí, rèn nội công (đảng sâm, bạch truật, linh chi rừng) | dan_duoc |
| IT-010 | Hành Mạch Tán | dan_dot_pha | 8–9 | it_gap | hỗ trợ xung kích chính kinh, giảm rủi ro rách mạch (xuyên sơn giáp, đào nhân, hồng hoa, nhân sâm 10 năm) | dan_duoc |
| IT-011 | Tiểu Hoàn Đan | dan_dot_pha | 9–10 | it_gap | hỗ trợ thông xung – đới mạch (hà thủ ô đỏ, lộc nhung, kỳ xà) | dan_duoc |
| IT-012 | Đại Hoàn Đan | dan_dot_pha | 10–11 | hiem | hỗ trợ xung Nhâm – Đốc (cửa ải sinh tử) (thiên sơn tuyết liên, nhân sâm 50 năm, mật gấu đen) | dan_duoc |
| IT-013 | Trúc Cơ Dịch | dan_dot_pha | 10–11 | hiem | thay Đại Hoàn Đan, nền cho kỳ kinh bát mạch | dan_duoc |
| IT-014 | Cửu Chuyển Hộ Mạch Đan | dan_dot_pha | 11–12 | hiem | hỗ trợ thông kỳ kinh bát mạch; phải kết hợp địa điểm cực đoan (dùng ở Hỏa Quật, Hàn Đàm) | dan_duoc |
| IT-015 | Thuốc trị nội thương chuyên sâu | thuoc_chua | 12–15 | it_gap | chữa nội thương nặng khi đối đầu cao thủ | dan_duoc |
| IT-016 | Dược liệu dưỡng tạng phủ | nguyen_lieu | 13–15 | it_gap | dưỡng tạng phủ khi thực chiến sinh tử | dan_duoc |
| IT-017 | Trà Ngộ Đạo | cam_ngo | 14–15 | hiem | tăng tốc tích điểm lĩnh ngộ (tốn thời gian + tâm lực) | phat_mon, dao_mon, tu_hanh |
| IT-018 | Trầm Hương Tĩnh Tâm | cam_ngo | 14–15 | hiem | tĩnh tâm, tăng tích điểm lĩnh ngộ | phat_mon, dao_mon |
| IT-019 | Tàn quyển bí kíp cổ | bi_kip | 13–16 | hiem | đọc để ngộ; nguồn mảnh kĩ năng (nằm ở di tích, túi cao thủ) | — |
| IT-020 | Bí kíp nội gia thượng thừa | bi_kip | 13–14 | hiem | nâng ám kình (thế lực lớn giữ) | kiem_dao_phai |
| IT-021 | Kỳ trân dưỡng thần | ky_tran | 16–17 | ky_tran | dưỡng thần trước khi vào bí cảnh (cơ duyên ngộ đạo tại cấm địa) | — |
| IT-022 | Tử Linh Chi Ngàn Năm | ky_tran | 17–18 | ky_tran | dưỡng thần, giữ thanh tỉnh khi bế quan | — |
| IT-023 | Ngọc Tủy | ky_tran | 17–18 | ky_tran | dưỡng thần, giữ thanh tỉnh | — |
| IT-024 | Mảnh Thần Công Trấn Thế | bi_kip | 18–19 | ky_tran | ghép đủ mảnh thất truyền để lên nấc 19 (gắn thần công, `27`) (không bán; chỉ qua cơ duyên / tranh đoạt) | — |
| IT-025 | Nhân sâm non | nguyen_lieu | 5–8 | pho_thong | nguyên liệu luyện Dẫn Khí Đan | dan_duoc |
| IT-026 | Nhân sâm 10 năm | nguyen_lieu | 8–10 | it_gap | nguyên liệu Hành Mạch Tán | dan_duoc |
| IT-027 | Nhân sâm 50 năm | nguyen_lieu | 10–12 | hiem | nguyên liệu Đại Hoàn Đan | dan_duoc |
| IT-028 | Thiên sơn tuyết liên | nguyen_lieu | 10–12 | hiem | nguyên liệu Đại Hoàn Đan; mọc ở núi tuyết (Tuyết Sơn, Thiên Lôn) | — |
| IT-029 | Mật gấu đen | nguyen_lieu | 8–11 | it_gap | nguyên liệu; từ hung thú | ngu_thu |
| IT-030 | Thịt thú rừng | nguyen_lieu | 2–5 | pho_thong | ăn bổ; nấu cao bổ huyết | ngu_thu |

**Loại:** `thuoc_chua` thuốc chữa, cầm máu, giải nội thương; `dan_ren` thuốc / đan rèn luyện (tăng tiến độ trong nấc); `dan_dot_pha` đan hỗ trợ đột phá (tăng tỉ lệ, giảm rủi ro); `cam_ngo` vật cảm ngộ (trà, hương, tàn quyển): tốn thời gian + tâm lực, không tiêu hao khác; `nguyen_lieu` nguyên liệu (dược liệu, kỳ trân) dùng luyện đan hoặc làm hàng; `bi_kip` bí kíp / tàn quyển (nguồn học kĩ năng, nối với 25–27); `ky_tran` kỳ trân hiếm (ít khi bán).

## 3. Điều kiện đột phá theo nấc (từ dữ liệu cảnh giới)

| Nấc | Cần làm | Vật phẩm hỗ trợ | Nơi chốn | Rủi ro |
|---|---|---|---|---|
| 1 | lao động, học quyền cước ở thôn | — | — | ít |
| 2 | đánh bao cát, chịu đòn ở võ quán, nắng gắt gió lạnh | Thang Dược Dục | vo_quan | ám thương nếu thiếu thuốc |
| 3 | khuân vác, đốn củi, rèn sắt, vác đá chạy bộ | Cao Bổ Huyết, Thịt thú rừng | ben_tau, lo_ren | kiệt sức |
| 4 | đánh mộc nhân, luyện dưới thác, chịu đòn binh khí cùn | Cao Dán Cốt Tủy, Tục Đoạn Tán | thac_nuoc, vo_quan | tốn bạc, gãy xương |
| 5 | ngồi thiền, vận Tâm Pháp Nhập Môn (bắt buộc có tâm pháp) | Dẫn Khí Đan, Nhân sâm non | — | tỉ lệ thành công mặc định thấp |
| 6 | vận công hằng ngày, luyện chiêu kết hợp điều tức | Thanh Tâm Tán | — | sai nhánh thì thổ huyết |
| 7 | cày thuần thục tâm pháp, dùng dược thiện bổ khí | Hoàng Tinh Đan, Bổ Khí Hoàn | — | ít |
| 8 | tích đầy nội lực rồi xung kích huyệt đạo | Hành Mạch Tán, Nhân sâm 10 năm | — | rách kinh mạch nếu xung kích chay |
| 9 | xung kích mạch kết hợp luyện công cường độ cao | Tiểu Hoàn Đan | — | rủi ro cao |
| 10 | xung Nhâm – Đốc, hoặc nhờ cao thủ cảnh giới cao hơn truyền công hộ pháp | Đại Hoàn Đan, Trúc Cơ Dịch, Nhân sâm 50 năm, Thiên sơn tuyết liên | nhờ_cao_thu | cửa ải sinh tử |
| 11 | đan dược cực phẩm + tu luyện ở địa điểm cực đoan | Cửu Chuyển Hộ Mạch Đan | hoa_quat, han_dam | cần địa điểm đặc biệt |
| 12 | luyện tối thiểu 2 bộ võ công lên Đại Thành, rèn qua thực chiến | Thuốc trị nội thương chuyên sâu | — | đan dược tăng lực mất tác dụng |
| 13 | khiêu chiến cao thủ, ép kình lực qua trận sinh tử | Dược liệu dưỡng tạng phủ, Bí kíp nội gia thượng thừa | — | có thể chết |
| 14 | tăng ngộ tính, đọc tàn quyển cổ, quan sát thiên nhiên | Trà Ngộ Đạo, Trầm Hương Tĩnh Tâm, Tàn quyển bí kíp cổ | thac, dinh_nui | tốn thời gian |
| 15 | tự sáng tạo một bộ võ học và đánh bại một Tông Sư | — | — | không cần đan; cần danh vọng và thực chiến đỉnh |
| 16 | trải biến cố nhân sinh / tâm ma lớn, vào bí cảnh di tích võ đạo | Kỳ trân dưỡng thần | bi_canh, cam_dia | tâm ma |
| 17 | sống ẩn dật hoặc bế quan, tước bỏ giác quan | Tử Linh Chi Ngàn Năm, Ngọc Tủy | hang_toi | tâm ma, thức hải loạn |
| 18 | quên chiêu hoa mỹ, đưa võ kĩ cơ bản lên 100%, hoàn thành nhân quả | — | — | không dùng vật phẩm ngoài |
| 19 | Đại Tông Sư Vô Cực + Thần Công Trấn Thế + thiên thời địa lợi | Mảnh Thần Công Trấn Thế | — | duy nhất một lần trong đời |

## 4. Nguồn có được

**4.1 Bán theo địa tầng và lĩnh vực:** nơi bán càng lớn thì mặt hàng càng cao và hiếm.

| Địa tầng | Mặt hàng tới nấc | Độ hiếm có thể bán |
|---|---|---|
| T4 | 5 | pho_thong |
| T3 | 8 | pho_thong, it_gap |
| T2 | 11 | pho_thong, it_gap, hiem |
| T1 | 15 | pho_thong, it_gap, hiem |
| KDB | 19 | pho_thong, it_gap, hiem, ky_tran |

Thế lực bán theo **lĩnh vực** (cột "nơi bán chính" ở mục 2): dược hiệu và đan phòng bán thuốc, đan; phật môn và đạo môn bán vật cảm ngộ; kiếm phái giữ bí kíp thượng thừa; ngư thú bán nguyên liệu thú. **Nơi chợ đen (KDB)** bán cả kỳ trân nhưng nguy hiểm.

**4.2 Trong túi NPC (theo cấp chức vụ):**

| Cấp chức vụ | Hay mang |
|---|---|
| 1 | kỳ trân, bí kíp, đan cao nhất (theo nấc thủ lĩnh) |
| 2 | đan cao, bí kíp |
| 3 | đan cao, bí kíp nhỏ |
| 4 | đan trung, thuốc chữa |
| 5 | đan thường, bạc |
| 6 | thuốc chữa, bạc |
| 7 | bạc, đồ ăn |

(Dùng khi đánh bại hoặc kết giao NPC; NPC cũng dùng vật phẩm của mình để đột phá, tức **NPC tự hành cũng cần nguồn vật phẩm**.)

**4.3 Khu nguy hiểm:** mỗi nút và vùng yêu thú có **dải nấc võ lực** (từ "chết nhanh dưới" tới nấc thủ lĩnh). Đi vào khu có võ lực cao hơn mình mới có cơ hội tìm vật phẩm hiếm. Ví dụ vài nút:

| Nút | Địa tầng | Võ lực (chết nhanh dưới → thủ lĩnh) | Có thể bán | Có thể tìm ở nguy hiểm |
|---|---|---|---|---|
| Dực Kinh Hoàng Thành | T1 | 8 → 16 | 22 món | 17 món |
| Thiền Sơn Tự | T1 | 9 → 15 | 19 món | 16 món |
| Vô Ảnh Các (Hắc Thị) | KDB | 8 → — (không có thủ lĩnh cố định) | 16 món | 10 món |
| Khuyết Môn Tử Vong Cốc | KDB | 11 → 18 | 20 món | 16 món |
| Cực Bắc Hàn Nguyên | KDB | 6 → 12 | 21 món | 11 món |

Vùng yêu thú (21): ví dụ Khuyết Môn Huyết Quan Cổ Chiến Trường (nấc 8–11); Hắc Thủy Độc Chướng Đầm Lầy (nấc 12–15); Tử Vực Bão Cát Vàng Cổ Thành (nấc 12–15).

## 5. Việc cần quyết
1. **NPC không tương tác** (nền khu vực: dân thường, lính gác…) có là **nguồn vật phẩm** không, hay chỉ là nền tạo võ lực khu vực.
2. Vật phẩm có **tác dụng ngẫu nhiên / rủi ro** (đan hỏng, đan giả) không.
3. Người chơi **tự luyện đan** từ nguyên liệu hay chỉ mua; thợ y dược NPC luyện thế nào (liên hệ kinh tế thế lực, `30` D2).
