# -*- coding: utf-8 -*-
"""t172: CHUỖI VIẾT TAY cho Triều Đình Đại Dực (C0-02): 5 chuỗi riêng, có nhánh rẽ thật. Dùng t172lib_viet_tay. Ghi the_gioi/du_lieu/co_duyen_viet_tay_the_luc.json."""
import t172lib_viet_tay as lib
lib.TL = 'C0-02'
from t172lib_viet_tay import *
TL = 'C0-02'
CHAINS = lib.CHAINS
# ==================================================================================================
# VT-01 CUNG BIẾN (thành viên, chia phe, ba hồi, bốn nhánh)
# ==================================================================================================
steps = [
 NC('A1', 'Đã ba ngày Hoàng Đế không thiết triều. Thủ Phụ Nội Các gọi bạn vào Ngự Thư Phòng, đóng cửa, hạ giọng: có người đang giữ Hoàng Đế trong Dưỡng Tâm Điện. Ông chỉ tin những người mạnh và không thuộc phe nào trong cung.', 'Thủ Phụ Nội Các', 'A2', noi('Ngự Thư Phòng')),
 NC('A2', 'Ở cửa Dưỡng Tâm Điện, Đại Nội Tổng Quản chặn lại bằng nụ cười nhã nhặn: Hoàng Đế chỉ cần tĩnh dưỡng, không ai được vào. Sau lưng ông ta, thị vệ đứng cứng như tượng.', 'Đại Nội Tổng Quản', 'A3', noi('Dưỡng Tâm Điện')),
 LC('A3', 'Bạn muốn vào bằng cách nào?', [
     ('Lẻn qua Thái Dịch Trì ở phía sau cung', [da('lan_vao_cung_trai_phep', '')], 'A3a'),
     ('Thuyết phục Cấm Quân Thống Lĩnh mở lối', [da('nho_quan_nhan_mo_cua', '')], 'A3b'),
     ('Rút lui, báo lại Thủ Phụ Nội Các là không vào được', [da('lui_truoc_cua_cung', '')], 'N1')], 'Đại Nội Tổng Quản'),
 CD('A3a', 'Khôi lỗi của Thần Cơ Doanh canh Thái Dịch Trì bật dậy khi bạn bước lên bờ.', 'kho', 'khoi_loi', 'A4', noi('Thái Dịch Trì')),
 NC('A3b', 'Cấm Quân Thống Lĩnh nhìn bạn rất lâu: "Ta thề trung thành với Hoàng Đế, không phải với Tổng Quản." Ông mở lối nhưng để lại một điều kiện: bạn chịu trách nhiệm nếu có chuyện.', 'Cấm Quân Thống Lĩnh', 'A4', noi('Cổng Ngọ Môn'), [da('chiu_trach_nhiem_voi_can_ve', '')]),
 NC('A4', 'Hoàng Đế nằm trên giường, mắt thất thần. Một lúc ông tỉnh, nắm tay bạn: "Trẫm nghe thấy một giọng nói trong đầu, bảo trẫm giao Dực Kinh cho nó. Trẫm không đồng ý, nên chúng muốn trẫm im lặng." Ông trao bạn một mật chiếu nhỏ, bảo đưa cho "người trẫm tin".', 'Hoàng Đế', 'A5', noi('Dưỡng Tâm Điện'), [da('nhan_mat_chieu_cua_hoang_de', '')]),
 LC('A5', 'Mật chiếu nặng trong tay. Hoàng Đế không nói rõ người ông tin là ai. Bạn đưa cho ai?', [
     ('Mang tới Đông Cung, đưa Thái Tử', [phe('phan_thien'), da('trao_mat_chieu_cho_thai_tu', '')], 'T1'),
     ('Mang tới phủ Vương Gia', [phe('theo_chi_thi'), da('trao_mat_chieu_cho_vuong_gia', '')], 'V1'),
     ('Giao Thủ Phụ Nội Các, nhờ ông cầm pháp lý', [phe('trung_lap'), da('trao_mat_chieu_cho_thu_phu', '')], 'P1'),
     ('Đốt mật chiếu, không để ai nắm', [da('dot_mat_chieu', 'bạn đã đốt di chiếu của Hoàng Đế')], 'N1')], 'Hoàng Đế', noi('Dưỡng Tâm Điện')),
 # ----- nhánh Thái Tử -----
 NC('T1', 'Ở Đông Cung, Thái Tử đọc mật chiếu mà tay run: "Phụ hoàng vẫn còn ý thức. Ta cần giang hồ chính đạo, vì Huyền Ảnh Vệ đã quay lưng." Ông nhờ bạn đưa một thư tay tới Càn Khôn Đạo Minh.', 'Thái Tử', 'T2', noi('Đông Cung')),
 DV('T2', 'Tới điểm hẹn với người của Càn Khôn Đạo Minh ngoài thành.', ra_ngoai(5, 'đồng bằng'), 'T3'),
 CD('T3', 'Huyền Ảnh Vệ đã đánh hơi và chặn đường.', 'kho', 'npc_truy_sat', 'T4'),
 LC('T4', 'Người của Càn Khôn Đạo Minh nhận thư, nhưng đòi bạn đảm bảo Thái Tử không phản bội giang hồ sau khi lên ngôi. Bạn làm gì?', [
     ('Đứng ra bảo đảm bằng danh dự', [da('bao_dam_thai_tu_voi_giang_ho', ''), qh(CKDM, 3), qh(CYV, 0, 2)], 'Z'),
     ('Chỉ nhận chuyển thư, không bảo đảm', [da('chi_chuyen_thu', ''), qh(CKDM, 1)], 'Z'),
     ('Giữ thư lại, báo Thái Tử là không kịp', [da('giu_thu_cua_thai_tu', ''), qh(CKDM, 0, 1)], 'Z')], 'Thái Tử'),
 # ----- nhánh Vương Gia -----
 NC('V1', 'Ở phủ Vương Gia, Đại Nội Tổng Quản cũng đã ngồi sẵn. Vương Gia đọc mật chiếu, cười: "Phụ hoàng quả nhiên tin ta." Ông hứa cho bạn quân hàm nếu giúp "giữ yên kinh thành".', 'Vương Gia (tranh quyền)', 'V2', noi('Phủ Vương Gia')),
 NC('V2', 'Họ giao bạn một danh sách quan lại không chịu theo: đứng đầu là Ngự Sử Đại Phu, người nổi tiếng thanh liêm.', 'Đại Nội Tổng Quản', 'V3', noi('Phủ Vương Gia')),
 LC('V3', 'Ngự Sử Đại Phu không có tội gì ngoài việc nói thẳng. Bạn xử lý thế nào?', [
     ('Làm theo: ép ông từ chức và rời kinh', [da('ep_ngu_su_roi_kinh', 'bạn đã ép một vị quan thanh liêm rời kinh theo lệnh Vương Gia'), qh(CYV, 1), ch(8)], 'V4'),
     ('Báo trước cho Ngự Sử Đại Phu', [da('bao_tin_cho_ngu_su', ''), qh(CKDM, 1)], 'V4'),
     ('Giết ông ta đúng lệnh', [da('giet_ngu_su', 'bạn đã giết Ngự Sử Đại Phu theo lệnh'), sinh_sat('ngu_su_dai_phu'), ch(12)], 'V4')], 'Vương Gia (tranh quyền)'),
 CD('V4', 'Giang hồ chính đạo biết Vương Gia sắp ra tay và đánh úp.', 'kho', 'npc_truy_sat', 'Z'),
 # ----- nhánh Thủ Phụ -----
 NC('P1', 'Thủ Phụ Nội Các đọc mật chiếu, thở dài: "Đây là di chiếu thật, nhưng chỉ có hiệu lực khi triều hội công nhận." Ông cần một người mạnh đứng cạnh ông trước triều.', 'Thủ Phụ Nội Các', 'P2', noi('Ngự Thư Phòng')),
 CD('P2', 'Trên đường tới triều hội, một nhóm thích khách của Đại Nội Tổng Quản chặn lại.', 'kho', 'npc_truy_sat', 'P3', noi('Cổng Ngọ Môn')),
 LC('P3', 'Trước triều hội, hai phe cùng đòi bạn làm chứng. Bạn nói gì?', [
     ('Làm chứng cho di chiếu, không nghiêng phe nào', [da('lam_chung_cho_di_chieu', ''), qh(CYV, 1, 1)], 'Z'),
     ('Làm chứng nhưng giấu một chi tiết có lợi cho Thái Tử', [da('giau_chi_tiet_co_loi_thai_tu', ''), phe('phan_thien')], 'Z'),
     ('Làm chứng nhưng giấu một chi tiết có lợi cho Vương Gia', [da('giau_chi_tiet_co_loi_vuong_gia', ''), phe('theo_chi_thi')], 'Z')], 'Thủ Phụ Nội Các', noi('Điện Thái Hòa')),
 # ----- nhánh đốt di chiếu -----
 NC('N1', 'Tin bạn vào cung đã lan; Thần Kiếm Quốc Sư dẫn Huyền Ảnh Vệ tới, đòi biết bạn có thấy Hoàng Đế không. Nếu bạn đã đốt di chiếu, tro vẫn còn trong tay.', 'Thần Kiếm Quốc Sư', 'N2', noi('Ngự Thư Phòng')),
 CD('N2', 'Huyền Ảnh Vệ thanh lọc người "đã nghe mệnh lệnh".', 'kho', 'npc_truy_sat', 'N3'),
 LC('N3', 'Bạn thoát được, nhưng cả hai phe đều muốn biết bạn đã làm gì. Bạn khai thế nào?', [
     ('Nói thật: đã đốt', [da('khai_that_ve_di_chieu', ''), qh(CYV, 0, 2)], 'Z'),
     ('Nói đã giao cho một người không có thật', [da('noi_doi_ve_di_chieu', ''), qh(CYV, 0, 1)], 'Z'),
     ('Không khai gì', [da('im_lang_ve_di_chieu', '')], 'Z')]),
 # ----- hồi III: đêm cung biến -----
 NC('Z', 'Đêm xuống Dực Kinh. Tiếng trống canh ba nghe như tiếng người thở dốc. Những gì bạn đã chọn bây giờ bắt đầu có hình hài.', None, 'Z1', noi('Dực Kinh Hoàng Thành')),
 CD('Z1', 'Đêm cung biến: Cấm Quân và Thần Cơ Doanh giáp mặt nhau; bạn đứng ở nơi nguy hiểm nhất.', 'rat_kho', 'npc_truy_sat', 'Z2', noi('Cổng Ngọ Môn')),
 LC('Z2', 'Khi khói lửa tạm lắng, Hoàng Đế còn sống nhưng yếu. Tất cả nhìn bạn, người đứng gần ông nhất. Bạn làm gì?', [
     ('Bảo vệ Hoàng Đế và để ông tự quyết', [da('bao_ve_hoang_de_de_ong_quyet', ''), qh(CYV, 1), ke_vi('Hoàng Đế', 'giữ nguyên')], 'END'),
     ('Ủng hộ Thái Tử lên nhiếp chính', [da('ung_ho_thai_tu_nhiep_chinh', ''), phe('phan_thien'), ke_vi('Thái Tử', 'nhiếp chính'), qh(CYV, 0, 3), qh(CKDM, 3)], 'END'),
     ('Ủng hộ Vương Gia nhiếp chính', [da('ung_ho_vuong_gia_nhiep_chinh', ''), phe('theo_chi_thi'), ke_vi('Vương Gia', 'nhiếp chính'), qh(CYV, 2), qh(CKDM, 0, 3), qh(TNL, 1)], 'END'),
     ('Bước ra khỏi cuộc, rời Dực Kinh', [da('rut_khoi_cung_bien', ''), tt('bi_thuong')], 'END')], 'Hoàng Đế', noi('Dưỡng Tâm Điện')),
 S('END', 'ket_thuc', 'Dực Kinh sáng hôm sau, cáo thị dán đầy cửa thành. Triều đình đã đổi hoặc chưa đổi, nhưng không ai còn có thể giả vờ không biết có điều bất thường đang xảy ra.', None),
]
chain('VT-C0-02-01', 'Cung biến của Triều Đình Đại Dực', 'chi_thanh_vien', [10, 16], 'chia_phe', 'Hoàng Đế đột nhiên không thiết triều; trong cung hai phe nhìn nhau, một người mạnh như bạn bị kéo vào tâm bão.', BASE,
      steps, [qh(TL, 1), vv('thuc_hai', 0.01), ch(10)], 'Quyết định của bạn có thể làm đổi người nắm quyền Đại Dực và để lại thù hận rất nặng.', 'Nối DK-02 (triều đình tăng binh), doc 17 (Thái Tử thân Phản Thiên, Vương Gia và Đại Nội Tổng Quản thân tay sai). Điều kiện kích hoạt thêm: pha đại kiếp từ P1 trở đi hoặc ngày ≥ 0,12n.', 0.02)

# ==================================================================================================
# VT-02 Thư của Thái Tử (người ngoài, giang hồ chống triều đình)
# ==================================================================================================
steps = [
 NC('A1', 'Trong một quán trà ngoài thành, một người áo xanh kín đáo đặt trước mặt bạn một thư niêm kín: "Thái Tử nhờ người ngoài cung chuyển tới Càn Khôn Đạo Minh. Người trong cung không dám."', None, 'A2', ra_ngoai(4, 'đồng bằng')),
 DV('A2', 'Đi về hướng Càn Khôn Đạo Minh theo đường nhỏ.', ra_ngoai(6, 'đồng bằng'), 'A3'),
 CD('A3', 'Huyền Ảnh Vệ giả làm lữ khách chặn đường.', 'kho', 'npc_truy_sat', 'A4'),
 LC('A4', 'Bạn bị bắt giữ chốc lát; Huyền Ảnh Vệ đòi bạn đưa thư. Bạn làm gì?', [
     ('Đưa thư cho Huyền Ảnh Vệ', [da('dua_thu_cho_huyen_anh_ve', 'bạn đã phản bội một lá thư nhờ cậy'), qh(CYV, 3), qh(CKDM, 0, 2)], 'END'),
     ('Cố thoát với lá thư', [da('thoat_voi_la_thu', ''), tt('bi_thuong'), qh(CYV, 0, 2)], 'A5'),
     ('Mở thư đọc rồi tự quyết', [da('mo_thu_nguoi_nho', ''), tin('Nội dung thư Thái Tử gửi Càn Khôn Đạo Minh')], 'A5')]),
 NC('A5', 'Người của Càn Khôn Đạo Minh nhận thư và trả lời miệng: "Chúng ta chỉ giúp Thái Tử nếu ngài hứa không nhân danh chính đạo mà đàn áp giang hồ."', None, 'A6', ra_ngoai(5, 'núi')),
 LC('A6', 'Bạn mang lời đó về cho ai?', [
     ('Về cho Thái Tử, đúng nguyên văn', [da('mang_loi_giang_ho_ve_cung', ''), qh(TL, 2), qh(CKDM, 2)], 'END'),
     ('Về cho Thái Tử nhưng bỏ vế sau', [da('bo_bot_loi_giang_ho', ''), qh(TL, 1)], 'END'),
     ('Không mang về, tự giữ', [da('giu_loi_giang_ho', '')], 'END')]),
 S('END', 'ket_thuc', 'Lá thư đã tới nơi hoặc đã rơi vào tay kẻ khác; dù thế nào, giang hồ và triều đình đã có thêm một sợi dây.', None),
]
chain('VT-C0-02-02', 'Thư tay vượt khỏi Triều Đình Đại Dực', 'chi_ngoai', [10, 16], 'nho_va', 'Thái Tử không còn tin người trong cung, tìm một người ngoài để chuyển thư tới giang hồ chính đạo.', BASE, steps, [qh(TL, 1), qh(CKDM, 1), bac(1.5)], 'Huyền Ảnh Vệ đã nghe tin, đường đi nguy hiểm.', 'Chuỗi chỉ dành cho người ngoài (giang hồ chống triều đình, doc 17).', 0.03)

# ==================================================================================================
# VT-03 Thiên lao: nhân chứng của "mệnh lệnh" (bất kỳ, nấc 12-17)
# ==================================================================================================
steps = [
 NC('A1', 'Một lão ngục tốt nhờ bạn đưa đồ ăn xuống Thiên Lao: có một người bị giam không ghi tên, không được thẩm vấn, chỉ bị bịt mắt. Ông bảo "người này nghe được điều không nên nghe".', None, 'A2', noi('Thiên Lao')),
 DV('A2', 'Xuống tầng sâu nhất của Thiên Lao.', noi('Thiên Lao - tầng sâu'), 'A3'),
 NC('A3', 'Người bị giam là một kiếm khách mù, tay đầy vết xích. Ông nói: "Ta chỉ nghe tiếng. Tiếng nói ấy không thuộc về người, và nó biết tên ta."', None, 'A4', noi('Thiên Lao - tầng sâu')),
 LC('A4', 'Huyền Ảnh Vệ sắp tới. Bạn làm gì với người này?', [
     ('Cứu ông ra khỏi Thiên Lao', [da('cuu_nhan_chung_thien_lao', ''), qh(CYV, 0, 3), qh(TL, 0, 2)], 'B1'),
     ('Để lại, nhưng ghi nhớ lời ông nói', [da('nho_loi_nhan_chung', ''), tin('Lời chứng về giọng nói không phải của người')], 'END'),
     ('Báo Thượng Thư Hình Bộ để xử theo pháp', [da('giao_nhan_chung_cho_phap_luat', ''), qh(TL, 2), qh(CYV, 1)], 'END')]),
 CD('B1', 'Huyền Ảnh Vệ truy sát khi bạn dìu người mù ra ngoài.', 'rat_kho', 'npc_truy_sat', 'B2', noi('Dực Kinh Hoàng Thành')),
 LC('B2', 'Người mù nói muốn về nơi ông từng sống; bạn đưa ông đi hay đưa ông tới Thiên Nhĩ Các nhờ bảo vệ?', [
     ('Đưa về nơi ông sống', [da('dua_nhan_chung_ve_que', ''), hoi('tam_luc', 0.3)], 'END'),
     ('Nhờ Càn Khôn Đạo Minh che chở', [da('gui_nhan_chung_cho_giang_ho', ''), qh(CKDM, 3)], 'END')]),
 S('END', 'ket_thuc', 'Sự thật về giọng nói trong cung vẫn chưa ai dám gọi tên, nhưng giờ có một người đã nghe và còn sống để kể.', None),
]
chain('VT-C0-02-03', 'Người trong Thiên Lao của Triều Đình Đại Dực', 'bat_ky', [12, 17], 'cuu_nguoi', 'Một người bị giam không tên trong Thiên Lao biết điều mà cả triều đình sợ nghe.', BASE, steps, [vv('thuc_hai', 0.01), qh(TL, 0)], 'Huyền Ảnh Vệ đã được lệnh diệt khẩu người này.', 'Nối DK-10 (Huyền Ảnh Vệ thanh lọc, bằng chứng 3/3); điều kiện kích hoạt thêm: chức vụ nhân chứng (ẩn thế mù AT-DC-05) còn sống hoặc DK-10 chưa xảy ra.', 0.02)

# ==================================================================================================
# VT-04 Ấn tín trong tay người mạnh nhất (thành viên, đỉnh cao)
# ==================================================================================================
steps = [
 NC('A1', 'Hoàng Đế, yếu đến mức không còn tự đứng được, gọi bạn vào Ngự Thư Phòng riêng. Ông nói thẳng: bạn là người mạnh nhất trong triều, và ông chỉ còn tin sức mạnh.', 'Hoàng Đế', 'A2', noi('Ngự Thư Phòng')),
 NC('A2', 'Ông trao bạn ấn tín: "Giữ giùm trẫm ba ngày. Đừng cho Thần Kiếm Quốc Sư, cũng đừng cho Đại Nội Tổng Quản." Hai người đó đã đứng ngoài cửa.', 'Hoàng Đế', 'A3', noi('Ngự Thư Phòng'), [da('giu_an_tin_ba_ngay', '')]),
 LC('A3', 'Thần Kiếm Quốc Sư chặn đường bạn ở hành lang, hỏi thẳng vì sao ấn tín nằm trong tay bạn.', [
     ('Nói thật: do Hoàng Đế giao', [da('noi_that_ve_an_tin', ''), qh(TL, 1)], 'A4'),
     ('Nói dối: bạn chỉ đi ngang', [da('noi_doi_ve_an_tin', '')], 'A4'),
     ('Thách ông thử cướp', [da('thach_than_kiem_quoc_su', ''), pk('rat_kho')], 'A4')], 'Thần Kiếm Quốc Sư', noi('Hành lang Ngự Thư Phòng')),
 CD('A4', 'Đại Nội Tổng Quản cho người tập kích đêm đầu tiên.', 'rat_kho', 'npc_truy_sat', 'A5', noi('Phòng nghỉ khách')),
 DV('A5', 'Ngày thứ hai: một tín sứ nói Trấn Bắc Đại Tướng Quân đã đưa quân tiến về kinh, đòi gặp ngay. Ra ngoài thành đón.', ra_ngoai(8, 'đồng bằng'), 'A6'),
 LC('A6', 'Trấn Bắc Đại Tướng Quân nói quân của ông chỉ vào kinh nếu có ấn tín. Bạn quyết định thế nào?', [
     ('Giao ấn tín cho Trấn Bắc Đại Tướng Quân', [da('giao_an_tin_cho_tuong_quan', ''), qh(TL, 0, 1), ke_vi('Trấn Bắc Đại Tướng Quân', 'nắm quân')], 'A7'),
     ('Chỉ cho xem, không giao', [da('cho_xem_an_tin_khong_giao', ''), qh(TL, 1)], 'A7'),
     ('Không gặp, giữ nguyên lời hứa', [da('giu_loi_hua_voi_hoang_de', ''), qh(TL, 2)], 'A7')], 'Trấn Bắc Đại Tướng Quân', ra_ngoai(8, 'đồng bằng')),
 NC('A7', 'Ngày thứ ba: Hoàng Đế mở mắt lần cuối, hỏi về ấn tín. Dù bạn đã làm gì, ông nhìn bạn rất lâu.', 'Hoàng Đế', 'A8', noi('Dưỡng Tâm Điện')),
 LC('A8', 'Hoàng Đế hỏi bạn muốn gì để đổi công giữ ấn. Ông còn chút sức quyết một việc.', [
     ('Xin ông chọn người kế vị rõ ràng', [da('xin_chon_nguoi_ke_vi', ''), ke_vi('Thái Tử', 'được chỉ định')], 'END'),
     ('Xin ông cho người giang hồ một con đường sống', [da('xin_duong_song_cho_giang_ho', ''), qh(CKDM, 3), qh(CYV, 0, 1)], 'END'),
     ('Không xin gì, chỉ ở bên ông', [da('o_ben_hoang_de_luc_cuoi', ''), buff('tam_luc', 0.1, 7)], 'END')], 'Hoàng Đế', noi('Dưỡng Tâm Điện')),
 S('END', 'ket_thuc', 'Ba ngày qua đi; ấn tín đã đổi chủ hoặc trở về. Quanh bạn, những ánh mắt không còn như cũ.', None),
]
chain('VT-C0-02-04', 'Ấn tín của Triều Đình Đại Dực', 'chi_thanh_vien', [14, 16], 'dinh_cao', 'Hoàng Đế giao ấn tín cho người mạnh nhất trong triều giữ ba ngày, trước khi hai kẻ quyền lực nhất ép ông.', BASE, steps, [qh(TL, 2), vv('thuc_hai', 0.015), nhan('NH-4')], 'Mỗi ngày giữ ấn là một ngày bị nhắm.', 'Đỉnh cao; trần nấc 16 theo vùng của Triều Đình (top 16).', 0.015)

# ==================================================================================================
# VT-05 Thuế nặng ở Dực Kinh (cấp thấp, bất kỳ, nấc 8-12)
# ==================================================================================================
steps = [
 NC('A1', 'Cáo thị mới dán đầy phố: thuế lương tăng gấp đôi, trưng binh thêm. Tri Phủ cho người đi từng nhà. Một người dân vừa bị giữ vì không nộp đủ.', 'Tri Phủ', 'A2', noi('Dực Kinh - phố chợ')),
 NC('A2', 'Người dân kể nhà ông chỉ còn một bao gạo; nếu nộp, cả nhà đói. Một thương nhân thầm thì: có kho gạo của quan lại cất lậu ngay ngoại thành.', None, 'A3', noi('Dực Kinh - phố chợ')),
 LC('A3', 'Bạn làm gì?', [
     ('Tới kho lậu, lấy gạo chia cho dân', [da('lay_gao_chia_cho_dan', ''), qh(TL, 0, 2)], 'B1'),
     ('Trình báo Ngự Sử Đại Phu', [da('trinh_ngu_su_ve_tham_nhung', ''), qh(TL, 2)], 'B2'),
     ('Giúp Tri Phủ thu cho xong, nhận tiền công', [da('giup_thu_thue_oan', 'bạn đã giúp thu thuế nặng của dân nghèo'), bac(0.8), qh(TL, 1)], 'END')], 'Tri Phủ', noi('Dực Kinh - phố chợ')),
 DV('B1', 'Tới kho gạo lậu ngoài ngoại thành.', ra_ngoai(4, 'đồng bằng'), 'B1a'),
 CD('B1a', 'Người canh kho là thân binh của một quan lại.', 'vua', 'npc_truy_sat', 'B1b'),
 LC('B1b', 'Chia gạo xong, bạn thấy thêm một sổ ghi quan lại cất lậu. Làm gì?', [
     ('Nộp cho Ngự Sử Đại Phu', [da('nop_so_ghi_cho_ngu_su', ''), qh(TL, 2)], 'END'),
     ('Giữ làm lá bài', [da('giu_so_ghi_lam_la_bai', ''), tin('Sổ ghi quan lại cất lậu')], 'END')]),
 NC('B2', 'Ngự Sử Đại Phu nghe xong, nói khẽ: "Ta đã biết, nhưng chưa có người dám làm chứng." Ông nhờ bạn dẫn thương nhân tới.', 'Ngự Sử Đại Phu', 'B3', noi('Ngự Sử Đài')),
 LC('B3', 'Thương nhân sợ, nhưng nói sẽ làm chứng nếu có người bảo vệ.', [
     ('Bảo vệ thương nhân suốt phiên tòa', [da('bao_ve_nhan_chung_thuong_nhan', ''), qh(TL, 2), pk('vua')], 'END'),
     ('Để thương nhân tự lo', [da('bo_mac_nhan_chung', '')], 'END')], 'Ngự Sử Đại Phu', noi('Ngự Sử Đài')),
 S('END', 'ket_thuc', 'Thuế lương vẫn được thu, nhưng trong thành có thêm người nhớ tới bạn, theo cách này hay cách khác.', None),
]
chain('VT-C0-02-05', 'Thuế lương nặng của Triều Đình Đại Dực', 'bat_ky', [8, 12], 'dan_sinh', 'Thuế lương tăng gấp đôi ở Dực Kinh; dân nghèo bị ép nộp, quan lại cất lậu.', BASE, steps, [qh(TL, 1), vv('tam_luc', 0.006), nl('duoc_lieu', 3, 2)], '', 'Nối DK-02 (triều đình tăng binh) và SK-02 (thuế nặng); nấc thấp để người chơi non cũng có chuyện ở kinh thành.', 0.04)


lib.luu('C0-02')
