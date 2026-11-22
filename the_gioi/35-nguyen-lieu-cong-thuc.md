# Nguyên liệu và công thức (sinh bởi t158 / t158b, 2026-11-20)

> **Dữ liệu THAM KHẢO, chưa duyệt.** Cơ chế ở `34-dot-pha-che-tac-pham-mau.md`. Dữ liệu đầy đủ: `du_lieu/nguyen_lieu.json` (156 nguyên liệu), `du_lieu/cong_thuc.json` (81 công thức). Chạy lại: `python tools/anh/t158_nguyen_lieu_cong_thuc.py` rồi `t158b_md.py`.

**Quy ước:** dải nấc 1 = nấc 1–4, 2 = 5–7, 3 = 8–11, 4 = 12–15, 5 = 16–18 (trùng bậc yêu thú 1–5). Màu và hiệu lực: Trắng 60% · Xanh 70% · Tím 80% · Vàng 90% · Đỏ 100%; vàng và đỏ có thêm công dụng bổ sung (cột cong_them_vang / cong_them_do trong JSON). Màu thành phẩm theo 34 §4.2. "Màu có thể có" của nguyên liệu theo độ hiếm: phổ thông Trắng–Tím, ít gặp Xanh–Vàng, hiếm Tím–Đỏ, kỳ trân Vàng–Đỏ.

## 1. Nguyên liệu

| Nhóm | Số | Nguồn chính |
|---|---|---|
| Dược liệu | 35 | thu hái theo môi trường; mua ở hiệu thuốc (dan_duoc) theo địa tầng |
| Thiên tài địa bảo | 12 | khu nguy hiểm, cấm địa, cơ duyên; một phần bán ở T2+ / KDB |
| Khoáng thạch + tinh thạch nguyên tố | 32 | mỏ, khu nguy hiểm; mua ở tiệm rèn / đạo môn |
| Đồ phụ vị thuốc | 2 | hiệu thuốc |
| Vật rớt yêu thú | 75 | đánh yêu thú ở vùng thú (vung_gap), không bán trực tiếp |

### 1.1 Dược liệu

| Mã | Tên | Dải | Nguyên tố | Hiếm | Màu có thể có | Bán từ | Ghi chú |
|---|---|---|---|---|---|---|---|
| NL-D001 | Ngải Cứu | 1 | moc | pho_thong | Trắng/Xanh/Tím | T4 | ngâm tắm, rèn da |
| NL-D002 | Xuyên Khung | 1 | moc | pho_thong | Trắng/Xanh/Tím | T4 | hoạt huyết |
| NL-D003 | Hồng Hoa | 1 | moc | pho_thong | Trắng/Xanh/Tím | T4 | hoạt huyết |
| NL-D004 | Đương Quy | 1 | moc | pho_thong | Trắng/Xanh/Tím | T4 | bổ huyết |
| NL-D005 | Hoàng Kỳ | 1 | tho | pho_thong | Trắng/Xanh/Tím | T4 | bổ khí cơ bản |
| NL-D006 | Tục Đoạn | 1 | tho | pho_thong | Trắng/Xanh/Tím | T4 | liền xương |
| NL-D007 | Cốt Toái Bổ | 1 | moc | pho_thong | Trắng/Xanh/Tím | T4 | rèn xương |
| NL-D008 | Huyết Kiệt | 1 | hoa | it_gap | Xanh/Tím/Vàng | T3 | cầm máu, liền xương |
| NL-D009 | Gừng Núi | 1 | hoa | pho_thong | Trắng/Xanh/Tím | T4 | ấm người, đồ phụ |
| NL-D010 | Nhân Sâm Non | 2 | moc | pho_thong | Trắng/Xanh/Tím | T4 | dẫn khí |
| NL-D011 | Phục Linh | 2 | tho | pho_thong | Trắng/Xanh/Tím | T4 | an thần, dẫn khí |
| NL-D012 | Cam Thảo | 2 | tho | pho_thong | Trắng/Xanh/Tím | T4 | điều hoà vị thuốc |
| NL-D013 | Đảng Sâm | 2 | moc | pho_thong | Trắng/Xanh/Tím | T4 | bổ khí |
| NL-D014 | Bạch Truật | 2 | tho | pho_thong | Trắng/Xanh/Tím | T4 | bổ khí kiện tỳ |
| NL-D015 | Linh Chi Rừng | 2 | moc | it_gap | Xanh/Tím/Vàng | T3 | bổ khí, nâng nội công |
| NL-D016 | Hoàng Tinh | 2 | tho | pho_thong | Trắng/Xanh/Tím | T4 | tăng tiến độ tụ khí |
| NL-D017 | Liên Tử Hồ | 2 | thuy | pho_thong | Trắng/Xanh/Tím | T4 | an thần, hồi nhẹ |
| NL-D018 | Nhân Sâm 10 Năm | 3 | moc | it_gap | Xanh/Tím/Vàng | T3 | bổ khí huyết mạnh |
| NL-D019 | Đào Nhân | 3 | moc | pho_thong | Trắng/Xanh/Tím | T3 | thông mạch |
| NL-D020 | Hà Thủ Ô Đỏ | 3 | am | it_gap | Xanh/Tím/Vàng | T3 | thông xung - đới |
| NL-D021 | Băng Tâm Thảo | 3 | bang | it_gap | Xanh/Tím/Vàng | T3 | hàn dược, nguyên liệu băng |
| NL-D022 | Hỏa Tâm Thảo | 3 | hoa | it_gap | Xanh/Tím/Vàng | T3 | dương dược, nguyên liệu hỏa |
| NL-D023 | Lôi Kích Mộc Nhĩ | 3 | loi | it_gap | Xanh/Tím/Vàng | T3 | nguyên liệu lôi, mọc trên cây bị sét |
| NL-D024 | Hắc Liên Tử | 3 | am | hiem | Tím/Vàng/Đỏ | T2 | nguyên liệu ám, giải độc |
| NL-D025 | Địa Hoàng Phong | 3 | phong | it_gap | Xanh/Tím/Vàng | T3 | nguyên liệu phong |
| NL-D026 | Nhân Sâm 50 Năm | 4 | moc | hiem | Tím/Vàng/Đỏ | T1 | đại bổ, đan đại hoàn |
| NL-D027 | Thiên Sơn Tuyết Liên | 4 | bang | hiem | Tím/Vàng/Đỏ | T1 | hộ mạch, nguyên liệu băng cao |
| NL-D028 | Huyết Bồ Đề | 4 | hoa | hiem | Tím/Vàng/Đỏ | T1 | tăng công lực nhẹ, nguyên liệu hỏa cao |
| NL-D029 | Cửu Diệp Linh Chi | 4 | moc | hiem | Tím/Vàng/Đỏ | T1 | hộ mạch, bổ khí cao |
| NL-D030 | Phong Linh Thảo | 4 | phong | hiem | Tím/Vàng/Đỏ | T1 | nguyên liệu phong cao |
| NL-D031 | Tử Tâm Thảo | 4 | quang | hiem | Tím/Vàng/Đỏ | T1 | nguyên liệu quang, an thần |
| NL-D032 | Tử Linh Chi Ngàn Năm | 5 | moc | ky_tran | Vàng/Đỏ | KDB | dưỡng thần, giữ thanh tỉnh |
| NL-D033 | Hắc Liên Ngàn Năm | 5 | am | ky_tran | Vàng/Đỏ | KDB | dưỡng thần, khai ngộ |
| NL-D034 | Ngộ Đạo Trà Diệp | 5 | quang | ky_tran | Vàng/Đỏ | KDB | cảm ngộ |
| NL-D035 | Nhân Sâm Vương Ngàn Năm | 5 | moc | ky_tran | Vàng/Đỏ | KDB | đại bổ cực cao |

### 1.2 Thiên tài địa bảo

| Mã | Tên | Dải | Nguyên tố | Hiếm | Màu có thể có | Bán từ | Ghi chú |
|---|---|---|---|---|---|---|---|
| NL-T001 | Vân Mẫu Phiến | 3 | phong | it_gap | Xanh/Tím/Vàng | T3 | mảnh đá mây, nền phong và pháp bảo |
| NL-T002 | Linh Tuyền Thủy | 4 | thuy | hiem | Tím/Vàng/Đỏ | T1 | nước suối linh, nền đan cao |
| NL-T003 | Địa Tâm Nhũ | 4 | tho | hiem | Tím/Vàng/Đỏ | T1 | nhũ đá sâu lòng đất, hộ mạch |
| NL-T004 | Hỏa Tinh Chi | 4 | hoa | hiem | Tím/Vàng/Đỏ | T1 | tinh chất lửa núi |
| NL-T005 | Hàn Đàm Tinh | 4 | bang | hiem | Tím/Vàng/Đỏ | T1 | tinh chất đầm lạnh |
| NL-T006 | Huyền Băng Tủy | 5 | bang | ky_tran | Vàng/Đỏ | — | tủy băng vạn năm |
| NL-T007 | Thái Dương Tinh Hoa | 5 | quang | ky_tran | Vàng/Đỏ | — | tinh hoa ánh dương |
| NL-T008 | Thái Âm Tinh Hoa | 5 | am | ky_tran | Vàng/Đỏ | — | tinh hoa bóng tối |
| NL-T009 | Mộc Linh Tâm | 5 | moc | ky_tran | Vàng/Đỏ | — | lõi gỗ linh ngàn năm |
| NL-T010 | Ngọc Tủy | 5 | tho | ky_tran | Vàng/Đỏ | — | dưỡng thần, giữ thanh tỉnh |
| NL-T011 | Thiên Ngoại Vẫn Thiết | 5 | vo | ky_tran | Vàng/Đỏ | — | sắt từ trời rơi |
| NL-T012 | Lôi Tinh Thạch Cổ | 4 | loi | hiem | Tím/Vàng/Đỏ | T1 | đá nơi sét đánh nhiều đời |

### 1.3 Khoáng thạch + tinh thạch nguyên tố

| Mã | Tên | Dải | Nguyên tố | Hiếm | Màu có thể có | Bán từ | Ghi chú |
|---|---|---|---|---|---|---|---|
| NL-K001 | Sắt Thô | 1 | vo | pho_thong | Trắng/Xanh/Tím | T4 | kim loại rèn binh khí / pháp bảo |
| NL-K002 | Đồng Thau | 1 | vo | pho_thong | Trắng/Xanh/Tím | T4 | kim loại rèn binh khí / pháp bảo |
| NL-K003 | Đá Mài | 1 | vo | pho_thong | Trắng/Xanh/Tím | T4 | kim loại rèn binh khí / pháp bảo |
| NL-K004 | Thép Tinh | 2 | vo | pho_thong | Trắng/Xanh/Tím | T4 | kim loại rèn binh khí / pháp bảo |
| NL-K005 | Bạc Ròng | 2 | vo | pho_thong | Trắng/Xanh/Tím | T4 | kim loại rèn binh khí / pháp bảo |
| NL-K006 | Thanh Đồng Cổ | 2 | vo | it_gap | Xanh/Tím/Vàng | T3 | kim loại rèn binh khí / pháp bảo |
| NL-K007 | Huyền Thiết | 3 | vo | it_gap | Xanh/Tím/Vàng | T3 | kim loại rèn binh khí / pháp bảo |
| NL-K008 | Ô Kim | 3 | vo | it_gap | Xanh/Tím/Vàng | T3 | kim loại rèn binh khí / pháp bảo |
| NL-K009 | Tinh Cương | 3 | vo | it_gap | Xanh/Tím/Vàng | T3 | kim loại rèn binh khí / pháp bảo |
| NL-K010 | Mặc Thiết | 4 | vo | hiem | Tím/Vàng/Đỏ | T1 | kim loại rèn binh khí / pháp bảo |
| NL-K011 | Xích Tinh Kim | 4 | vo | hiem | Tím/Vàng/Đỏ | T1 | kim loại rèn binh khí / pháp bảo |
| NL-K012 | Thanh Cương Cổ | 4 | vo | hiem | Tím/Vàng/Đỏ | T1 | kim loại rèn binh khí / pháp bảo |
| NL-K013 | Kim Cang Tinh | 5 | vo | ky_tran | Vàng/Đỏ | KDB | kim loại rèn binh khí / pháp bảo |
| NL-K014 | Hỗn Nguyên Tinh Kim | 5 | vo | ky_tran | Vàng/Đỏ | KDB | kim loại rèn binh khí / pháp bảo |
| NL-K015 | Hỏa Tinh Thạch | 3 | hoa | it_gap | Xanh/Tím/Vàng | T3 | đá nguyên tố Hỏa: rèn vũ khí, pháp bảo nguyên tố |
| NL-K016 | Hỏa Tinh Phách | 5 | hoa | ky_tran | Vàng/Đỏ | — | tinh phách nguyên tố Hỏa: bản cao |
| NL-K017 | Thủy Tinh Thạch | 3 | thuy | it_gap | Xanh/Tím/Vàng | T3 | đá nguyên tố Thủy: rèn vũ khí, pháp bảo nguyên tố |
| NL-K018 | Thủy Tinh Phách | 5 | thuy | ky_tran | Vàng/Đỏ | — | tinh phách nguyên tố Thủy: bản cao |
| NL-K019 | Lôi Tinh Thạch | 3 | loi | it_gap | Xanh/Tím/Vàng | T3 | đá nguyên tố Lôi: rèn vũ khí, pháp bảo nguyên tố |
| NL-K020 | Lôi Tinh Phách | 5 | loi | ky_tran | Vàng/Đỏ | — | tinh phách nguyên tố Lôi: bản cao |
| NL-K021 | Ám Tinh Thạch | 3 | am | it_gap | Xanh/Tím/Vàng | T3 | đá nguyên tố Ám: rèn vũ khí, pháp bảo nguyên tố |
| NL-K022 | Ám Tinh Phách | 5 | am | ky_tran | Vàng/Đỏ | — | tinh phách nguyên tố Ám: bản cao |
| NL-K023 | Quang Tinh Thạch | 3 | quang | it_gap | Xanh/Tím/Vàng | T3 | đá nguyên tố Quang: rèn vũ khí, pháp bảo nguyên tố |
| NL-K024 | Quang Tinh Phách | 5 | quang | ky_tran | Vàng/Đỏ | — | tinh phách nguyên tố Quang: bản cao |
| NL-K025 | Phong Tinh Thạch | 3 | phong | it_gap | Xanh/Tím/Vàng | T3 | đá nguyên tố Phong: rèn vũ khí, pháp bảo nguyên tố |
| NL-K026 | Phong Tinh Phách | 5 | phong | ky_tran | Vàng/Đỏ | — | tinh phách nguyên tố Phong: bản cao |
| NL-K027 | Băng Tinh Thạch | 3 | bang | it_gap | Xanh/Tím/Vàng | T3 | đá nguyên tố Băng: rèn vũ khí, pháp bảo nguyên tố |
| NL-K028 | Băng Tinh Phách | 5 | bang | ky_tran | Vàng/Đỏ | — | tinh phách nguyên tố Băng: bản cao |
| NL-K029 | Thổ Tinh Thạch | 3 | tho | it_gap | Xanh/Tím/Vàng | T3 | đá nguyên tố Thổ: rèn vũ khí, pháp bảo nguyên tố |
| NL-K030 | Thổ Tinh Phách | 5 | tho | ky_tran | Vàng/Đỏ | — | tinh phách nguyên tố Thổ: bản cao |
| NL-K031 | Mộc Tinh Thạch | 3 | moc | it_gap | Xanh/Tím/Vàng | T3 | đá nguyên tố Mộc: rèn vũ khí, pháp bảo nguyên tố |
| NL-K032 | Mộc Tinh Phách | 5 | moc | ky_tran | Vàng/Đỏ | — | tinh phách nguyên tố Mộc: bản cao |

### 1.4 Đồ phụ vị thuốc

| Mã | Tên | Dải | Nguyên tố | Hiếm | Màu có thể có | Bán từ | Ghi chú |
|---|---|---|---|---|---|---|---|
| NL-P001 | Rượu Thuốc | 1 | vo | pho_thong | Trắng/Xanh/Tím | T4 | đồ phụ vị thuốc |
| NL-P002 | Mật Ong Rừng | 1 | vo | pho_thong | Trắng/Xanh/Tím | T4 | đồ phụ vị thuốc |

### 1.5 Vật rớt yêu thú

Mỗi thú có các bộ phận theo họ (xà: vảy / mật / huyết / nọc; hùng: bì / mật / cốt / chưởng; điêu: vũ / trảo / nhãn; báo hổ: bì / cốt / tâm / vuốt; giáp trùng: giáp / nọc / dịch; khác: bì / cốt / huyết) và **Hạch** cho thú bậc ≥ 3. Công dụng: mật, tâm, chưởng, dịch, nhãn → đan; huyết, nọc → đan phụ; bì, vũ → pháp bảo hộ; cốt, trảo, vuốt, vảy, giáp → lõi vũ khí / pháp bảo; hạch → pháp bảo và đan cao.

| Thú (bậc) | Họ | Nguyên tố | Vùng gặp | Bộ phận | Màu |
|---|---|---|---|---|---|
| Xích Lân Cự Mãng (4) | xa | hoa | VY-02 | Vảy, Mật, Huyết, Nọc, Hạch | Tím/Vàng/Đỏ |
| Băng Tinh Mãng Xà (3) | xa | bang | VY-07 | Vảy, Mật, Huyết, Nọc, Hạch | Xanh/Tím/Vàng |
| Thiết Bì Hắc Hùng (1) | hung | vo | VY-14 | Bì, Mật, Cốt, Chưởng | Trắng/Xanh/Tím |
| Băng Phách Huyền Hùng (4) | hung | bang | VY-20 | Bì, Mật, Cốt, Chưởng, Hạch | Tím/Vàng/Đỏ |
| Thương Ưng Móng Thép (1) | dieu | phong | VY-16 | Vũ, Trảo, Nhãn | Trắng/Xanh/Tím |
| Kim Điêu Liệp Phong (3) | dieu | quang | VY-01, VY-06, VY-15 | Vũ, Trảo, Nhãn, Hạch | Xanh/Tím/Vàng |
| Kim Sí Điêu Hoàng (5) | dieu | quang | VY-09 | Vũ, Trảo, Nhãn, Hạch | Vàng/Đỏ |
| Xích Viêm Liệp Báo (2) | bao_ho | hoa | VY-12 | Bì, Cốt, Tâm, Vuốt | Xanh/Tím |
| U Ảnh Báo Ma (3) | bao_ho | am | VY-18 | Bì, Cốt, Tâm, Vuốt, Hạch | Xanh/Tím/Vàng |
| Bạch Hổ Thú Vương (5) | bao_ho | phong | VY-08 | Bì, Cốt, Tâm, Vuốt, Hạch | Vàng/Đỏ |
| Cửu Tiết Thiết Ngô Công (1) | giap_trung | tho | VY-19 | Giáp, Nọc, Dịch | Trắng/Xanh/Tím |
| Hắc Giáp Địa Tích (3) | giap_trung | tho | VY-03, VY-21 | Giáp, Nọc, Dịch, Hạch | Xanh/Tím/Vàng |
| Huyết Chu Độc Tướng (4) | giap_trung | am | VY-02, VY-13 | Giáp, Nọc, Dịch, Hạch | Tím/Vàng/Đỏ |
| Huyết Bức Vương (3) | khac | am | VY-10 | Bì, Cốt, Huyết, Hạch | Xanh/Tím/Vàng |
| Thiết Lân Cự Tê (4) | khac | vo | VY-17 | Bì, Cốt, Huyết, Hạch | Tím/Vàng/Đỏ |
| Cự Thể Kình Ngư (5) | khac | thuy | VY-05 | Bì, Cốt, Huyết, Hạch | Vàng/Đỏ |
| Bạch Mao Viễn Cổ Viên (5) | khac | phong | VY-04 | Bì, Cốt, Huyết, Hạch | Vàng/Đỏ |
| Viêm Nham Cự Quy (5) | khac | hoa | VY-03, VY-11 | Bì, Cốt, Huyết, Hạch | Vàng/Đỏ |

## 2. Luyện đan

Cơ sở: lò đan cấp 1 phàm (dải 1–2), 2 linh (3–4), 3 bảo (5). Tư chất đan tối thiểu theo dải: 10 / 25 / 45 / 65 / 85. Thời gian: 2 / 4 / 8 / 16 / 24 giờ game. **Đan trong trận chỉ có đan hồi HP** (34); đan tiến trình dùng ngoài trận. Chưa có đan cho nấc 12 trở lên ngoài đan hồi HP (32: nấc 13–18 dùng cảm ngộ, kỳ trân, không đan); đan thuốc chữa đã bỏ (chữa ở y quán).

### 2.1 Đan hồi HP (ô ngoại vật)

| Mã | Tên | Dải | Nguyên liệu | Hồi | Viên / mẻ |
|---|---|---|---|---|---|
| CT-D001 | Tiểu Hồi Huyết Đan | 1 | Đương Quy (chính), Hồng Hoa | 12% HP | 8 |
| CT-D002 | Hồi Huyết Đan | 2 | Nhân Sâm Non (chính), Huyết Kiệt | 20% HP | 6 |
| CT-D003 | Đại Hồi Huyết Đan | 3 | Nhân Sâm 10 Năm (chính), Mật Thiết Bì Hắc Hùng | 28% HP | 5 |
| CT-D004 | Thiên Hồi Đan | 4 | Nhân Sâm 50 Năm (chính), Mật Xích Lân Cự Mãng | 36% HP | 4 |
| CT-D005 | Sinh Cơ Hoàn Đan | 5 | Tử Linh Chi Ngàn Năm (chính), Hạch Kim Sí Điêu Hoàng | 45% HP | 3 |

### 2.2 Đan tiến trình (từ 32)

| Mã | Tên | Loại | Nấc dùng | Nguyên liệu |
|---|---|---|---|---|
| CT-D006 | Thang Dược Dục (IT-002) | dan_ren | 2–4 | Ngải Cứu (chính), Xuyên Khung, Hồng Hoa, Rượu Thuốc |
| CT-D007 | Cao Bổ Huyết (IT-003) | dan_ren | 3–5 | Đương Quy (chính), Hoàng Kỳ, Cốt Thiết Bì Hắc Hùng |
| CT-D008 | Cao Dán Cốt Tủy (IT-004) | dan_ren | 4–5 | Cốt Toái Bổ (chính), Tục Đoạn, Huyết Kiệt |
| CT-D009 | Tục Đoạn Tán (IT-005) | dan_ren | 4–6 | Tục Đoạn (chính), Cốt Toái Bổ, Huyết Kiệt |
| CT-D010 | Dẫn Khí Đan (IT-006) | dan_dot_pha | 5–6 | Nhân Sâm Non (chính), Phục Linh, Cam Thảo |
| CT-D011 | Hoàng Tinh Đan (IT-008) | dan_ren | 6–8 | Hoàng Tinh (chính), Phục Linh, Mật Ong Rừng |
| CT-D012 | Bổ Khí Hoàn (IT-009) | dan_ren | 6–9 | Đảng Sâm (chính), Bạch Truật, Linh Chi Rừng |
| CT-D013 | Hành Mạch Tán (IT-010) | dan_dot_pha | 8–9 | Nhân Sâm 10 Năm (chính), Đào Nhân, Hồng Hoa |
| CT-D014 | Tiểu Hoàn Đan (IT-011) | dan_dot_pha | 9–10 | Hà Thủ Ô Đỏ (chính), Linh Chi Rừng, Mật Băng Tinh Mãng Xà |
| CT-D015 | Đại Hoàn Đan (IT-012) | dan_dot_pha | 10–11 | Nhân Sâm 50 Năm (chính), Thiên Sơn Tuyết Liên, Mật Thiết Bì Hắc Hùng |
| CT-D016 | Trúc Cơ Dịch (IT-013) | dan_dot_pha | 10–11 | Linh Tuyền Thủy (chính), Nhân Sâm 50 Năm, Địa Tâm Nhũ |
| CT-D017 | Cửu Chuyển Hộ Mạch Đan (IT-014) | dan_dot_pha | 11–12 | Cửu Diệp Linh Chi (chính), Địa Tâm Nhũ, Mật Xích Lân Cự Mãng |

## 3. Rèn đúc

Lò rèn + đe cấp 1 (dải 1–2), 2 (3–4), 3 (5). Một nghề, một tư chất rèn đúc cho vũ khí và pháp bảo.

### 3.1 Vũ khí (7 loại binh khí × 5 dải)

| Mã | Tên | Loại | Dải | Nguyên liệu |
|---|---|---|---|---|
| CT-R001 | Thiết Quyền Thủ | quyen | 1 | Sắt Thô (chính), Đá Mài |
| CT-R002 | Tinh Cương Quyền Thủ | quyen | 2 | Thép Tinh (chính), Đá Mài, Cốt Xích Viêm Liệp Báo |
| CT-R003 | Huyền Thiết Quyền Thủ | quyen | 3 | Huyền Thiết (chính), Cốt U Ảnh Báo Ma, Vân Mẫu Phiến |
| CT-R004 | Mặc Thiết Quyền Thủ | quyen | 4 | Mặc Thiết (chính), Cốt Băng Phách Huyền Hùng, Lôi Tinh Thạch Cổ |
| CT-R005 | Kim Cang Quyền Thủ | quyen | 5 | Kim Cang Tinh (chính), Cốt Bạch Hổ Thú Vương, Thiên Ngoại Vẫn Thiết |
| CT-R006 | Thiết Côn | con | 1 | Sắt Thô (chính), Đá Mài |
| CT-R007 | Tinh Cương Côn | con | 2 | Thép Tinh (chính), Đá Mài, Cốt Xích Viêm Liệp Báo |
| CT-R008 | Huyền Thiết Côn | con | 3 | Ô Kim (chính), Cốt Huyết Bức Vương, Vân Mẫu Phiến |
| CT-R009 | Mặc Thiết Côn | con | 4 | Thanh Cương Cổ (chính), Cốt Thiết Lân Cự Tê, Lôi Tinh Thạch Cổ |
| CT-R010 | Kim Cang Côn | con | 5 | Kim Cang Tinh (chính), Cốt Cự Thể Kình Ngư, Thiên Ngoại Vẫn Thiết |
| CT-R011 | Thiết Kiếm | kiem | 1 | Sắt Thô (chính), Đá Mài |
| CT-R012 | Tinh Cương Kiếm | kiem | 2 | Thép Tinh (chính), Đá Mài, Cốt Xích Viêm Liệp Báo |
| CT-R013 | Huyền Thiết Kiếm | kiem | 3 | Tinh Cương (chính), Trảo Kim Điêu Liệp Phong, Vân Mẫu Phiến |
| CT-R014 | Mặc Thiết Kiếm | kiem | 4 | Mặc Thiết (chính), Giáp Huyết Chu Độc Tướng, Lôi Tinh Thạch Cổ |
| CT-R015 | Kim Cang Kiếm | kiem | 5 | Hỗn Nguyên Tinh Kim (chính), Trảo Kim Sí Điêu Hoàng, Thiên Ngoại Vẫn Thiết |
| CT-R016 | Thiết Đao | dao | 1 | Sắt Thô (chính), Đá Mài |
| CT-R017 | Tinh Cương Đao | dao | 2 | Thép Tinh (chính), Đá Mài, Vuốt Xích Viêm Liệp Báo |
| CT-R018 | Huyền Thiết Đao | dao | 3 | Huyền Thiết (chính), Trảo Kim Điêu Liệp Phong, Vân Mẫu Phiến |
| CT-R019 | Mặc Thiết Đao | dao | 4 | Xích Tinh Kim (chính), Cốt Thiết Lân Cự Tê, Lôi Tinh Thạch Cổ |
| CT-R020 | Kim Cang Đao | dao | 5 | Hỗn Nguyên Tinh Kim (chính), Trảo Kim Sí Điêu Hoàng, Thiên Ngoại Vẫn Thiết |
| CT-R021 | Thiết Thương | thuong | 1 | Sắt Thô (chính), Đá Mài |
| CT-R022 | Tinh Cương Thương | thuong | 2 | Thép Tinh (chính), Đá Mài, Cốt Xích Viêm Liệp Báo |
| CT-R023 | Huyền Thiết Thương | thuong | 3 | Tinh Cương (chính), Cốt U Ảnh Báo Ma, Vân Mẫu Phiến |
| CT-R024 | Mặc Thiết Thương | thuong | 4 | Thanh Cương Cổ (chính), Cốt Băng Phách Huyền Hùng, Lôi Tinh Thạch Cổ |
| CT-R025 | Kim Cang Thương | thuong | 5 | Kim Cang Tinh (chính), Cốt Bạch Hổ Thú Vương, Thiên Ngoại Vẫn Thiết |
| CT-R026 | Thiết Cung | cung | 1 | Đồng Thau (chính), Đá Mài |
| CT-R027 | Tinh Cương Cung | cung | 2 | Thanh Đồng Cổ (chính), Đá Mài, Vuốt Xích Viêm Liệp Báo |
| CT-R028 | Huyền Thiết Cung | cung | 3 | Ô Kim (chính), Vũ Kim Điêu Liệp Phong, Vân Mẫu Phiến |
| CT-R029 | Mặc Thiết Cung | cung | 4 | Mặc Thiết (chính), Cốt Băng Phách Huyền Hùng, Lôi Tinh Thạch Cổ |
| CT-R030 | Kim Cang Cung | cung | 5 | Kim Cang Tinh (chính), Vũ Kim Sí Điêu Hoàng, Thiên Ngoại Vẫn Thiết |
| CT-R031 | Thiết Phi Tiêu | am_khi | 1 | Đồng Thau (chính), Đá Mài |
| CT-R032 | Tinh Cương Phi Tiêu | am_khi | 2 | Bạc Ròng (chính), Đá Mài, Cốt Xích Viêm Liệp Báo |
| CT-R033 | Huyền Thiết Phi Tiêu | am_khi | 3 | Tinh Cương (chính), Vũ Kim Điêu Liệp Phong, Vân Mẫu Phiến |
| CT-R034 | Mặc Thiết Phi Tiêu | am_khi | 4 | Xích Tinh Kim (chính), Giáp Huyết Chu Độc Tướng, Lôi Tinh Thạch Cổ |
| CT-R035 | Kim Cang Phi Tiêu | am_khi | 5 | Hỗn Nguyên Tinh Kim (chính), Vũ Kim Sí Điêu Hoàng, Thiên Ngoại Vẫn Thiết |

### 3.2 Pháp bảo ô ngoại vật (6 hiệu ứng × dải 2–5)

Cooldown riêng, tối đa 1 trong 4 ô (đề xuất, 34 §2.4).

| Mã | Tên | Hiệu ứng | Dải | Nguyên liệu | Tiêu hao |
|---|---|---|---|---|---|
| CT-R036 | Hộ Thể Chung (Sơ) | hap_thu | 2 | Thanh Đồng Cổ (chính), Cốt Xích Viêm Liệp Báo, Linh Chi Rừng | noi_cong |
| CT-R037 | Hộ Thể Chung (Trung) | hap_thu | 3 | Ô Kim (chính), Hạch Băng Tinh Mãng Xà, Vân Mẫu Phiến | noi_cong |
| CT-R038 | Hộ Thể Chung (Cao) | hap_thu | 4 | Xích Tinh Kim (chính), Hạch Xích Lân Cự Mãng, Địa Tâm Nhũ | noi_cong |
| CT-R039 | Hộ Thể Chung (Chân) | hap_thu | 5 | Kim Cang Tinh (chính), Hạch Kim Sí Điêu Hoàng, Địa Tâm Nhũ | noi_cong |
| CT-R040 | Phản Chấn Kính (Sơ) | phan_don | 2 | Thanh Đồng Cổ (chính), Vuốt Xích Viêm Liệp Báo, Linh Chi Rừng | noi_cong |
| CT-R041 | Phản Chấn Kính (Trung) | phan_don | 3 | Ô Kim (chính), Hạch Kim Điêu Liệp Phong, Vân Mẫu Phiến | noi_cong |
| CT-R042 | Phản Chấn Kính (Cao) | phan_don | 4 | Xích Tinh Kim (chính), Hạch Băng Phách Huyền Hùng, Tử Tâm Thảo | noi_cong |
| CT-R043 | Phản Chấn Kính (Chân) | phan_don | 5 | Kim Cang Tinh (chính), Hạch Bạch Hổ Thú Vương, Tử Tâm Thảo | noi_cong |
| CT-R044 | Trấn Hồn Linh (Sơ) | tran_ap | 2 | Thanh Đồng Cổ (chính), Cốt Xích Viêm Liệp Báo, Linh Chi Rừng | tam_luc |
| CT-R045 | Trấn Hồn Linh (Trung) | tran_ap | 3 | Ô Kim (chính), Hạch U Ảnh Báo Ma, Vân Mẫu Phiến | tam_luc |
| CT-R046 | Trấn Hồn Linh (Cao) | tran_ap | 4 | Xích Tinh Kim (chính), Hạch Huyết Chu Độc Tướng, Hỏa Tinh Chi | tam_luc |
| CT-R047 | Trấn Hồn Linh (Chân) | tran_ap | 5 | Kim Cang Tinh (chính), Hạch Cự Thể Kình Ngư, Thái Âm Tinh Hoa | tam_luc |
| CT-R048 | Thúc Phong Phiến (Sơ) | tang_toc | 2 | Thanh Đồng Cổ (chính), Vuốt Xích Viêm Liệp Báo, Linh Chi Rừng | tam_luc |
| CT-R049 | Thúc Phong Phiến (Trung) | tang_toc | 3 | Ô Kim (chính), Hạch Hắc Giáp Địa Tích, Vân Mẫu Phiến | tam_luc |
| CT-R050 | Thúc Phong Phiến (Cao) | tang_toc | 4 | Xích Tinh Kim (chính), Hạch Thiết Lân Cự Tê, Vân Mẫu Phiến | tam_luc |
| CT-R051 | Thúc Phong Phiến (Chân) | tang_toc | 5 | Kim Cang Tinh (chính), Hạch Bạch Mao Viễn Cổ Viên, Vân Mẫu Phiến | tam_luc |
| CT-R052 | Thiên Lôi Châu (Sơ) | sat_thuong | 2 | Thanh Đồng Cổ (chính), Cốt Xích Viêm Liệp Báo, Linh Chi Rừng | noi_cong_va_tam_luc |
| CT-R053 | Thiên Lôi Châu (Trung) | sat_thuong | 3 | Ô Kim (chính), Hạch Huyết Bức Vương, Vân Mẫu Phiến | noi_cong_va_tam_luc |
| CT-R054 | Thiên Lôi Châu (Cao) | sat_thuong | 4 | Xích Tinh Kim (chính), Hạch Xích Lân Cự Mãng, Lôi Tinh Thạch Cổ | noi_cong_va_tam_luc |
| CT-R055 | Thiên Lôi Châu (Chân) | sat_thuong | 5 | Kim Cang Tinh (chính), Hạch Viêm Nham Cự Quy, Lôi Tinh Thạch Cổ | noi_cong_va_tam_luc |
| CT-R056 | Tụ Linh Bình (Sơ) | hoi_diem | 2 | Thanh Đồng Cổ (chính), Vuốt Xích Viêm Liệp Báo, Linh Chi Rừng | khong_tinh |
| CT-R057 | Tụ Linh Bình (Trung) | hoi_diem | 3 | Ô Kim (chính), Hạch Băng Tinh Mãng Xà, Vân Mẫu Phiến | khong_tinh |
| CT-R058 | Tụ Linh Bình (Cao) | hoi_diem | 4 | Xích Tinh Kim (chính), Hạch Băng Phách Huyền Hùng, Linh Tuyền Thủy | khong_tinh |
| CT-R059 | Tụ Linh Bình (Chân) | hoi_diem | 5 | Kim Cang Tinh (chính), Hạch Kim Sí Điêu Hoàng, Linh Tuyền Thủy | khong_tinh |

### 3.3 Pháp bảo hộ thân (ô riêng)

Tự kích hoạt trước đòn gây tử vong, không tốn gì, 1 lần mỗi trận, giới hạn tổng số lần dùng (thấp).

| Mã | Tên | Dải | Nguyên liệu | Hiệu quả | Số lần dùng tối đa |
|---|---|---|---|---|---|
| CT-R060 | Bùa Hộ Mệnh Gỗ | 1 | Đồng Thau (chính), Cốt Thiết Bì Hắc Hùng | giữ 3% HP | 1 lần |
| CT-R061 | Hộ Mệnh Bội Đồng | 2 | Thanh Đồng Cổ (chính), Cốt Xích Viêm Liệp Báo | giữ 5% HP | 1 lần |
| CT-R062 | Hộ Mệnh Ngọc Bội | 3 | Ô Kim (chính), Hạch Băng Tinh Mãng Xà | giữ 8% HP | 2 lần |
| CT-R063 | Hộ Mệnh Linh Phù Châu | 4 | Xích Tinh Kim (chính), Hạch Xích Lân Cự Mãng, Địa Tâm Nhũ | giữ 12% HP | 2 lần |
| CT-R064 | Hộ Mệnh Thần Châu | 5 | Kim Cang Tinh (chính), Hạch Kim Sí Điêu Hoàng, Ngọc Tủy | giữ 15% HP | 3 lần |

## 4. Kiểm tra và lỗ hổng

- Tham chiếu nguyên liệu trong công thức: không lỗi.
- **78 / 156 nguyên liệu chưa được công thức nào dùng** (chủ yếu bộ phận thú phụ, thảo dược nguyên tố, tinh hoa kỳ trân): dự trữ cho công thức biến thể, hàng bán, cơ duyên.
- Đan tiến trình phủ nấc 2–11 (từ 32). Nấc 12–18 không có đan tiến trình chế được; theo 32 là thuốc chữa (đã bỏ), cảm ngộ (mua), kỳ trân (cơ duyên).
- Chưa có: giá bán, tỉ lệ rớt chi tiết (chỉ 25% và 8% cho hạch, tham khảo), tỉ lệ thành công khi chế, nguyên liệu thay thế trong công thức, nơi học / thế lực giữ công thức hiếm.
- Pháp bảo ô ngoại vật và hộ thân chưa có số (chỉ mô tả hiệu ứng).
