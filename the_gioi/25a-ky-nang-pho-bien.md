# Kĩ năng phổ biến toàn bản đồ (sinh bởi t150_ky_nang_pho_bien.py)

> **Khung mẫu, hệ số tham khảo, chưa duyệt.** Dữ liệu: `du_lieu/ky_nang_pho_bien.json`, từ điển: `du_lieu/ky_nang_khung.json`. Thiết kế hệ thống: `25-he-thong-vo-ky-cong-phap-tam-phap.md`.

Tổng **52** kĩ năng: võ kĩ 14, công pháp 20, tâm pháp 18. Bậc: cơ bản (nấc 1–6), tinh thông (nấc 5–11). Phần cao hơn (nấc 11+) để dành cho đa quốc gia / một quốc gia.

## Võ kĩ (theo binh khí)

| Binh khí | Cơ bản | Tinh thông | Gây trạng thái |
|---|---|---|---|
| Quyền thủ | Thái Tổ Trường Quyền | Thiết Quyền Phá Thạch | Choáng |
| Gậy | Mộc Côn Pháp | Hàng Long Côn | Chậm |
| Kiếm | Tam Tài Kiếm Pháp | Truy Phong Kiếm | Rách da |
| Đao | Phách Phong Đao | Bá Đao Trảm | Rách da |
| Thương | Hồng Anh Thương | Phá Giáp Thương | Nứt giáp |
| Cung (mới) | Xạ Tiễn Cơ Bản | Liên Châu Tiễn | — |
| Ám khí (mới) | Phi Tiêu Thủ Pháp | Mãn Thiên Hoa Vũ | Nhiễm độc |

*Cung và ám khí đang **tạm tắt** (`kich_hoat: false`) vì chưa làm khoảng cách / tầm xa (chiến đấu đứng im).*

## Công pháp (theo nguyên tố)

| Nguyên tố | Hiếm | Cơ bản | Tinh thông | Trạng thái gây | Nơi tu luyện hợp |
|---|---|---|---|---|---|
| Hỏa | pho_thong | Hỏa Diễm Chưởng | Liệt Diễm Ấn | Thiêu đốt | lo_lua, lo_ren, nui_lua |
| Thủy | pho_thong | Lưu Thủy Chưởng | Cuồng Lan Ấn | Thấm ướt | song_ho, bien, mua |
| Lôi | it_gap | Dẫn Lôi Chỉ | Kinh Lôi Ấn | Tê liệt | bao_giong, dinh_nui |
| Ám | pho_thong | Ám Ảnh Chỉ | Huyền Ám Ấn | Mù tối | ban_dem, hang_dong, u_coc |
| Quang | pho_thong | Thánh Quang Chỉ | Phá Tà Quang Ấn | Chói sáng | ban_ngay, chua_mieu, dinh_cao |
| Phong | pho_thong | Phong Nhận Chưởng | Toàn Phong Ấn | Rách da | dinh_nui, dong_trong, ven_bien |
| Băng | it_gap | Hàn Sương Chưởng | Băng Tinh Ấn | Chậm | tuyet_son, hang_lanh, ho_bang |
| Thổ | pho_thong | Hoàng Thổ Chưởng | Địa Chấn Ấn | Nứt giáp | nui_da, mo, dong_bang |
| Mộc | pho_thong | Thanh Đằng Chỉ | Cổ Mộc Ấn | Nhiễm độc | rung, vuon_duoc, am_uot |
| Vô hệ | pho_thong | Phá Khí Chưởng | Liệt Không Chỉ | — | — |

## Tâm pháp

| Nguyên tố | Tên | Vai trò | Chỉ số bị động (tham khảo) | Hiệu ứng chủ động | Bản tinh thông |
|---|---|---|---|---|---|
| Hỏa | Xích Dương Tâm Pháp | tang_cuong | Tấn công +0.3, Nội công +0.1 | Dương Hoả Quán Thể: tăng tấn công, kháng thiêu đốt | — |
| Thủy | Chỉ Thủy Tâm Quyết | phuc_hoi | Nội công +0.35, Thức hải +0.2 | Tĩnh Thủy Hộ Thần: hồi nội công nhanh trong vài nhịp | có |
| Lôi | Lôi Tức Tâm Pháp | tang_toc | Tốc độ +0.25, Chính xác +0.15 | Lôi Quang Bộ: tăng tốc độ ngắn, tăng nhịp đòn | — |
| Ám | Ẩn Tức Tâm Pháp | an_than | Né tránh +0.25, Hội tâm +0.1 | Ám Ảnh Liễm Tức: né tránh cao, giảm bị để ý; chiêu sau dễ chí mạng | — |
| Quang | Thanh Minh Tâm Pháp | hoi_tam | Hội tâm +0.35, Thức hải +0.15 | Thanh Minh Tụ Tâm: giải trạng thái xấu, tăng hội tâm một lúc | có |
| Phong | Ngự Phong Tâm Pháp | tang_toc | Tốc độ +0.3, Né tránh +0.15 | Ngự Phong Hành: tăng tốc độ và né tránh | — |
| Băng | Hàn Tâm Quyết | hoi_tam | Hội tâm +0.3, Phòng ngự +0.15 | Hàn Tâm Bất Động: tăng hội tâm và phòng ngự, kháng chậm và hoảng sợ | — |
| Thổ | Hậu Thổ Tâm Pháp | phong_ngu | Phòng ngự +0.4, Khí huyết +0.2 | Hậu Thổ Hộ Thể: tăng phòng ngự, kháng nứt giáp | có |
| Mộc | Hồi Xuân Tâm Pháp | phuc_hoi | Khí huyết +0.35, Nội công +0.15 | Xuân Hồi Đại Địa: hồi khí huyết dần theo nhịp, giải độc | — |
| Vô hệ | Dưỡng Sinh Quyết | the_chat | Khí huyết +0.45, Nội công +0.35 | Trường Sinh Tức: tăng tối đa khí huyết và nội công | — |
| Vô hệ | Thiết Bố Sam | phong_ngu | Phòng ngự +0.5, Khí huyết +0.15, Nội công +0.1 | Thiết Bố Phòng Thân: giảm sát thương nhận bằng nội công | có |
| Vô hệ | Định Thần Quyết | hoi_tam | Thức hải +0.4, Hội tâm +0.2 | Định Thần Thủ Tâm: tăng thức hải tối đa và hội tâm, kháng hoảng sợ | — |
| Vô hệ | Tụ Khí Quyết | phuc_hoi | Nội công +0.45 | Tụ Khí Quy Nguyên: tăng nội công tối đa, hồi nhanh | — |
| Vô hệ | Du Bộ Pháp | tang_toc | Tốc độ +0.3, Né tránh +0.2 | Du Thân Bộ: tăng tốc độ và né tránh | — |

## Quan hệ nguyên tố (tham khảo)

- **Khắc** (mạnh → yếu): Thủy→Hỏa, Hỏa→Mộc, Mộc→Thổ, Thổ→Thủy, Lôi→Băng, Băng→Phong, Phong→Lôi, Lôi→Thủy, Thổ→Lôi, Hỏa→Băng, Quang→Ám, Ám→Quang.
- **Hợp** (cộng hưởng khi cùng trang bị): Thủy–Mộc, Mộc–Hỏa, Hỏa–Thổ, Phong–Lôi, Thủy–Băng, Quang–Hỏa, Ám–Phong, Thổ–Mộc.
- **Vô hệ**: trung tính, không khắc không bị khắc.
