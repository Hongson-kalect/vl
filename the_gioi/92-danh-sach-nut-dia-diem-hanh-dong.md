# Danh sách nút → địa điểm → hành động — 2026-12-02

> **[SINH TỰ ĐỘNG bởi `tools/he/x07_xuat_danh_sach_nut.js`; chưa duyệt]** Dữ liệu sau khi sửa logic (the_gioi/93). Đề xuất bổ sung là **gợi ý**, chưa phải hành động trong game.

## File xuất (mở bằng Excel, UTF-8)
| File | Nội dung |
|---|---|
| **Theo LOẠI NÚT → LOẠI ĐỊA ĐIỂM** (thôn, trấn, thành; vùng yêu thú một dòng) | |
| `the_gioi/xuat/loai-nut_loai-dia-diem_hanh-dong.csv` | Mỗi dòng một hành động của một **loại địa điểm** trong một **loại nút**: số nút có / %, Tab, quyền vào, nhóm, nguồn mở, mở khoá, điều kiện làm, trạng thái, số sự kiện TB, đề xuất. Văn phòng thế lực gộp theo lĩnh vực; địa điểm đặc thù gộp theo loại |
| `the_gioi/xuat/loai-nut_loai-dia-diem_tong-hop.csv` | Mỗi dòng một loại địa điểm trong một loại nút: số nút có, số hành động (cơ bản / điều kiện / để sau), sự kiện TB, mức, đề xuất |
| **NÚT ĐẶC THÙ — riêng từng nút** (kinh đô / Triều Đình, tông môn, thế gia, căn cứ ngầm, hắc thị, cấm địa, vùng yêu thú) | |
| `the_gioi/xuat/nut-dac-thu_dia-diem_hanh-dong.csv` | Mỗi dòng một hành động của một địa điểm trong từng nút đặc thù |
| `the_gioi/xuat/nut-dac-thu_dia-diem_tong-hop.csv` | Mỗi dòng một địa điểm trong từng nút đặc thù |
| **Bản đủ 210 nút, từng nút** | |
| `the_gioi/xuat/theo-nut/*.csv` | Ba file theo từng nút (nut-dia-diem-hanh-dong, dia-diem-tong-hop, nut-tong-hop) |

## Số liệu: 210 nút · 2473 địa điểm · 9531 cặp (địa điểm, hành động) · 676 địa điểm có < 2 hành động (không tính "để sau")

**Nút ít hành động / chưa có địa điểm con (28):** Khuyết Môn Tử Vong Cốc, Rừng Thần Mộc & Rặng Hắc Lĩnh, Vách Hoàng Long & Bắc Dực Sơn Lăng, Đảo hoang U Minh (hang dơi), Cổ Tháp Hoang Mạc, Dãy Thiết Lĩnh, Thảo nguyên biên thùy, Băng Phong Cổ Huyệt, Cực Bắc Hàn Nguyên, Đỉnh Vạn Tuyết, Đầm Vạn Độc nội cảnh, Đầm Lầy Tử Vong Cấm Địa, Rừng rậm Dạ Tộc U Cốc, Núi rừng Lĩnh Nam, Hẻm Núi Nham Hỏa (Sa Đà–Vân Thủy), Hoàng Tuyền Phong Ma Cổ Mộ (Hoàng Long), Khuyết Môn Huyết Quan Cổ Chiến Trường, Cổ Mộ U Ám & Hang Động biên cương Đại Dực–Vân Thủy, Ma Quỷ Tiêu Thất Tinh Hải Vực, Tử Vực Bão Cát Vàng Cổ Thành, Miệng núi lửa ranh giới Sa Đà–Vạn Diệp, Tuyệt Đỉnh Vân Tiêu Cực Cảnh, Cực Bắc Vô Chủ Cấm Địa, Động Băng Vĩnh Cửu (vùng đệm Thiết Lân–Tuyết Sơn), Vạn Kiếp Tuyệt Bích Hạp Cốc (Thập Vạn Đại Sơn), Hắc Thủy Độc Chướng Đầm Lầy, Vô Cực Phong – Mê Động Hắc Cương, Tuyệt Đỉnh Vân Tiêu Cực Cảnh

## Loại địa điểm theo số hành động trung bình (thấp → cao)
| Loại | Số địa điểm | Hành động TB | Địa điểm chưa có hành động nào | Đề xuất bổ sung |
|---|---|---|---|---|
| `cong` | 63 | 0.0 | 63 | Hỏi lính gác tin an ninh; Nộp thuế / xin giấy thông hành khi qua cổng; Bị khám xét khi đang bị truy nã |
| `son_mon` | 12 | 0.0 | 12 | Xin bái kiến / báo danh; Gửi thư xin nhập môn |
| `cua_vao_an` | 5 | 0.0 | 5 | Đọc mật hiệu / dùng người giới thiệu; Dò canh gác |
| `cong_gia_toc` | 10 | 0.0 | 10 | Đưa thiếp xin yết kiến gia chủ; Nhờ người giới thiệu |
| `đặc thù (dt:)` | 278 | 0.5 | 185 | Theo chức năng từng nơi (xem CSV): gặp người phụ trách, nhận việc, xin vào khi cần chức vụ, mua tin, học / đổi công pháp ở nơi truyền thụ |
| `tran_truyen_tong` | 44 | 1.0 | 0 |  |
| `tran_bao_cac` | 15 | 1.0 | 0 | Thẩm định vật phẩm; Đấu giá; Mua vật hiếm |
| `y_duong` | 12 | 1.0 | 0 | Chữa thương theo cống hiến; Mua thuốc môn phái |
| `hau_son` | 5 | 1.0 | 0 | Tu luyện yên tĩnh (không ai biết khi đột phá); Thám hiểm khu cấm (chức vụ cao) |
| `kho_vat_tu` | 24 | 1.0 | 0 | Đổi vật phẩm bằng cống hiến; Nộp vật tư |
| `nha_dan` | 73 | 1.0 | 0 | Giúp việc nhà dân; Tìm vật giấu (khi có manh mối) |
| `ruong_vuon` | 43 | 1.0 | 0 | Thu hoạch nông sản / dược liệu; Giúp mùa vụ |
| `mo` | 32 | 1.0 | 0 | Khai khoáng (trả phí / thành viên); Nhận việc thợ mỏ |
| `nghia_dia` | 27 | 1.0 | 0 | Tế bái; Tìm vật giấu / cơ duyên |
| `o_thu` | 20 | 1.0 | 0 | Truy diệt đàn thú (nhiệm vụ); Săn thú |
| `vung_sau` | 5 | 1.0 | 0 | Thăm dò rồi rút lui; Săn thú bậc cao; Thám hiểm tầng sâu |
| `di_tich` | 5 | 1.0 | 0 | Giải cơ quan; Thám hiểm tầng; Tìm manh mối truyền thừa |
| `ben_tau` | 23 | 1.0 | 0 | Thuê thuyền; Nhận giao hàng đường thủy; Hỏi lịch thuyền |
| `gieng_nuoc` | 13 | 1.0 | 0 | Lấy nước; Nghe tin lữ khách; Nghỉ chân |
| `cong_phap_cac` | 31 | 2.0 | 0 | Mua công pháp; Xem công pháp theo phẩm; Hỏi thầy giảng |
| `van_phong_the_luc` | 442 | 2.0 | 0 | Xin gia nhập; Nhận nhiệm vụ thế lực; Việc trong môn; Mua tin thế lực |
| `cho_den_an` | 24 | 2.0 | 0 | Mua hàng hiếm; Mua tin ngầm |
| `dien_chinh` | 12 | 2.0 | 0 | Xin gặp trưởng lão; Dự họp môn phái; Xin thăng cấp |
| `dien_vo_truong` | 12 | 2.0 | 0 | Thi đấu nội bộ; Xin chỉ điểm; Xem bảng xếp hạng đệ tử |
| `nha_truong_thon` | 92 | 2.0 | 0 | Hỏi chuyện làng, nhận việc cho làng (đã có bảng nhiệm vụ nhỏ); Xin ngủ nhờ / xin lương thực; Xin bí kíp sơ cấp (đã có) |
| `bai_dat` | 92 | 2.0 | 0 | Luyện võ cùng dân làng; Dạy võ cho trẻ làng (nhận thêm hảo cảm) |
| `diem_thu_thap` | 38 | 2.0 | 0 | Thu thập theo mùa; Hái dược liệu hiếm |
| `sanh_chinh` | 4 | 2.0 | 0 | Gặp thủ lĩnh; Nhận việc |
| `bai_tap` | 3 | 2.0 | 0 | Luyện võ; Đấu tập |
| `vung_ngoai` | 5 | 2.0 | 0 | Cắm trại nghỉ; Theo dấu thú |
| `dai_sanh` | 10 | 2.0 | 0 | Gặp gia chủ / trưởng bối; Xin hỗ trợ; Dự họp gia tộc |
| `hac_thi` | 2 | 2.0 | 0 | Mua hàng cấm; Bán đồ lạ; Mua tin |
| `duoc_vien` | 4 | 2.0 | 0 | Hái thuốc; Nhờ chế dược |
| `mieu` | 60 | 3.0 | 0 | Thắp hương, tĩnh tâm; Quyên góp; Xin chỉ dẫn |
| `bai_ngoai` | 163 | 3.0 | 0 | Cắm trại nghỉ; Theo dấu thú / người; Đặt bẫy; Câu cá |
| `tang_kinh_cac` | 12 | 3.0 | 0 | Đổi công pháp bằng cống hiến; Mua công pháp; Đọc kinh công khai |
| `phuong_thi` | 155 | 4.0 | 0 | Mặc cả; Đặt hàng; Xem giá theo vùng; Thuê người vận chuyển |
| `nhiem_vu_duong` | 12 | 4.0 | 0 | Nhận / nộp nhiệm vụ; Đổi cống hiến; Xem bảng nhiệm vụ cấp cao |
| `xuong_che_tac` | 18 | 4.0 | 0 | Chế tác; Mua công thức dải thấp |
| `y_quan` | 155 | 4.5 | 0 | Giải độc thường; Khám bệnh nghiên cứu độc lạ; Mua thuốc theo mùa; Cứu chữa khi dịch |
| `dau_truong` | 14 | 5.0 | 0 | Đăng ký tỉ võ; Thách đấu; Xem bảng xếp hạng |
| `vo_duong` | 10 | 5.0 | 0 | Luyện võ; Đấu tập; Xin chỉ điểm |
| `tiem_ren` | 86 | 5.2 | 0 | Sửa / mài trang bị; Đặt rèn theo mẫu; Thẩm định trang bị cổ |
| `khu_de_tu` | 14 | 6.0 | 0 | Nghỉ ngơi (sang tháng); Ký gửi đồ; Học và tham ngộ công pháp; Gặp đồng môn |
| `nha_mon` | 63 | 6.6 | 0 | Báo án / tố giác; Xin giấy phép; Thăm tù, nộp đồ; Xem cáo thị / truy nã |
| `vo_quan` | 63 | 8.0 | 0 | Xin võ sư chỉ điểm; Thuê phòng luyện riêng; Khiêu chiến chủ quán; Xem bảng xếp hạng |
| `quan_tro` | 168 | 11.0 | 0 | Làm thêm bưng bê; Mời NPC ăn uống; Nghe kể chuyện; Ký gửi đồ (miễn phí, 255 ô) |

## Đề xuất chung
- Cổng, sơn môn, cổng gia tộc, cửa vào ẩn: cho vài hành động nhẹ (hỏi lính gác, nộp thuế, mật hiệu) — hiện chỉ là lối đi / kiểm quyền.
- Thôn nhỏ (92 nút): bổ sung việc giúp dân làng, hỏi thăm, ngủ nhờ, săn / hái theo mùa để mỗi thôn có ≥ 8 loại hành động.
- Vùng yêu thú (23): thêm địa điểm con (lối vào, bãi thú theo bậc, điểm thu thập, trại nghỉ, truy diệt đàn).
- Khu đệ tử: bỏ tu luyện / tu luyện dài ngày khi sang thời gian theo tháng; thay bằng học / tham ngộ công pháp, nghỉ (sang tháng), ký gửi đồ.
- Cột "Trạng thái": đa số hành động mới là "chỉ hiển thị"; nối tác dụng sau khi chốt cơ chế tháng (the_gioi/91).
