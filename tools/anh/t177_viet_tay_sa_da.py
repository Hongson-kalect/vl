# -*- coding: utf-8 -*-
"""t177: CHUỖI VIẾT TAY cho Sa Hoàng Minh Chủ Phủ (Sa Đà Bát Quốc, C0-05): 6 chuỗi riêng, nhánh rẽ thật. Liên minh 8 quốc ốc đảo; Hội Kỵ Mã Sa Mạc và Đao Khách Độc Hành thao túng ngầm;
nước là sinh mệnh; quy thuận Tu Chân giới để đổi nước và bảo hộ; Hắc Thiên Ma Giáo, Hỏa Ma Tông làm tay sai; Kim Luân Đại Thừa Tự và Thánh Nữ có thể phản (doc 17).
Dùng t172lib_viet_tay; chức vụ, không tên người."""
import t172lib_viet_tay as lib
lib.TL = 'C0-05'
from t172lib_viet_tay import *
TL = 'C0-05'
CHAINS = lib.CHAINS
HTMG, HMT, KLD, SSL, CCT, TCK, NSO, TLAN, DCH = 'C1-07', 'C3-22', 'C2-07', 'C2-08', 'C1-05', 'C1-02', 'C0-03', 'C0-04', 'C0-02'
# Hắc Thiên Ma Giáo, Hỏa Ma Tông, Kim Luân Đại Thừa Tự, Sa Sa Lục Đạo Khái Phỉ, Cửu Châu Thương Minh, Thiên Cơ Khôi Lỗi Các, Hội Đồng Thành Bang Vân Thủy, Vương Đình Đại Hãn, Triều Đình Đại Dực
SHM, QV, HKM, TLN, TQ, DK, KX, AN = 'Sa Hoàng Minh Chủ', 'Quốc Vương Ốc Đảo', 'Hội Trưởng Hội Kỵ Mã Sa Mạc', 'Thủy Lệnh', 'Tổng Quản Thương Lộ', 'Đao Khách Độc Hành', 'Thống Lĩnh Kỵ Xạ Lạc Đà', 'Ám Nhẫn Bão Cát Đội Trưởng'
BASE = ['the_luc_con_ton_tai', 'chuc_vu_con_nguoi:' + SHM, 'chuc_vu_con_nguoi:' + QV, 'chuc_vu_con_nguoi:' + TLN, 'chuc_vu_con_nguoi:' + HKM]

# ==================================================================================================
# 01  NƯỚC ĐỔI LẤY NGƯỜI (thành viên, nấc 10-15): quy thuận Tu Chân
# ==================================================================================================
steps = [
 NC('A1', 'Thủy Lệnh gọi bạn vào hầm nước sâu nhất ở Sa Lạc Thành Ốc Đảo: mực nước đã xuống thấp hơn bất kỳ năm nào. "Nếu mạch ngầm cạn, tám ốc đảo chết khát trong ba năm." Ông chỉ nói ngắn: sứ giả từ "trên cao" đã đưa ra điều kiện.', TLN, 'A2', noi('Sa Lạc Thành Ốc Đảo', 'NODE_19')),
 NC('A2', 'Sa Hoàng Minh Chủ nhận bạn trong im lặng. Điều kiện của sứ giả: mỗi mùa, Sa Đà cống nạp một số người trẻ khỏe làm "lao dịch" và một lượng lớn khoáng. Đổi lại, nguồn nước được "mở" và quân trên cao sẽ bảo hộ.', SHM, 'A3', noi('Sa Lạc Thành Ốc Đảo', 'NODE_19')),
 LC('A3', 'Sa Hoàng Minh Chủ giao bạn hộ tống đoàn cống nạp đầu tiên. Bạn làm gì?', [
     ('Nhận và hộ tống đúng lệnh', [da('ho_tong_doan_cong_nap', 'bạn đã hộ tống đoàn người bị cống nạp'), qh(TL, 2)], 'B1'),
     ('Nhận nhưng ngầm tìm cách giải thoát', [da('ngam_giai_thoat_doan_cong_nap', '')], 'C1'),
     ('Từ chối, tìm nguồn nước khác', [da('tu_choi_cong_nap_tim_nuoc_khac', '')], 'D1'),
     ('Báo cho Hội Kỵ Mã Sa Mạc', [da('bao_hoi_ky_ma_ve_cong_nap', '')], 'E1')], SHM, noi('Sa Lạc Thành Ốc Đảo', 'NODE_19')),
 # B hộ tống
 DV('B1', 'Dẫn đoàn người tới ranh sa mạc theo lệnh.', ra_ngoai(10, 'sa mạc'), 'B2'),
 CD('B2', 'Một nhóm cướp sa mạc tấn công đoàn.', 'kho', 'npc_truy_sat', 'B3'),
 LC('B3', 'Một người trong đoàn quỳ trước bạn, xin được thả. Người cầm đầu đoàn nói thả thì cả ốc đảo chịu hậu quả.', [
     ('Làm ngơ, đưa họ đi', [da('lam_ngo_tieng_van_xin', 'bạn đã làm ngơ lời xin của một người bị cống nạp'), qh(TL, 2), qh(HTMG, 3)], 'Z'),
     ('Lén thả một vài người', [da('len_tha_mot_vai_nguoi', ''), qh(TL, 0, 1)], 'Z'),
     ('Thả cả đoàn', [da('tha_ca_doan_cong_nap', ''), qh(TL, 0, 3), qh(HTMG, 0, 3), pk('rat_kho')], 'Z')], None, ra_ngoai(10, 'sa mạc')),
 # C giải thoát ngầm
 NC('C1', 'Bạn bí mật gặp Thống Lĩnh Kỵ Xạ Lạc Đà, người có nhiều dũng sĩ nhưng không dám công khai chống lệnh.', KX, 'C2', noi('Sa Lạc Thành Ốc Đảo', 'NODE_19')),
 LC('C2', 'Ông đề nghị một kế: giả vờ bị cướp giữa đường để đoàn "biến mất". Cái giá là một số dũng sĩ phải chết thật.', [
     ('Đồng ý', [da('dong_y_ke_gia_bi_cuop', ''), qh(TL, 1), qh(HTMG, 0, 2)], 'C3'),
     ('Tìm kế khác ít máu hơn', [da('tim_ke_it_mau_hon', ''), qh(TL, 0, 0)], 'D1')], KX, noi('Sa Lạc Thành Ốc Đảo', 'NODE_19')),
 DV('C3', 'Thực hiện kế giữa đường sa mạc.', ra_ngoai(10, 'sa mạc'), 'C4'),
 CD('C4', 'Sứ giả Tu Chân giới bất ngờ giám sát đoàn, và đánh trả.', 'rat_kho', 'npc_truy_sat', 'Z'),
 # D nguồn nước khác
 NC('D1', 'Một Thủy Lệnh già nhớ có một mạch nước cổ ở sâu dưới Thiên Quan Ốc Đảo, đã bị lấp cả ngàn năm. Nếu mở lại được, Sa Đà có thể không cần quy thuận.', TLN, 'D2', noi('Thiên Quan Ốc Đảo', 'PL-SD-T3-001')),
 DV('D2', 'Xuống tìm mạch nước cổ.', ra_ngoai(6, 'sa mạc'), 'D3'),
 CD('D3', 'Cơ quan và vật canh giữ mạch nước.', 'rat_kho', 'khoi_loi', 'D4'),
 LC('D4', 'Mạch nước còn, nhưng mở nó sẽ làm đổ một ngôi đền cổ của Kim Luân Đại Thừa Tự trên mặt đất.', [
     ('Mở mạch nước', [da('mo_mach_nuoc_co', 'bạn đã mở mạch nước cổ, làm đổ đền Kim Luân'), qh(TL, 3), qh(KLD, 0, 3)], 'Z'),
     ('Không mở, tìm cách khác', [da('khong_mo_mach_nuoc_co', ''), qh(KLD, 2)], 'Z')], None, ra_ngoai(6, 'sa mạc')),
 # E báo Hội Kỵ Mã
 NC('E1', 'Hội Trưởng Hội Kỵ Mã Sa Mạc lắng nghe bạn xong, cười không vui: "Ta biết từ lâu. Hội Kỵ Mã chưa dám lên tiếng vì nếu lên tiếng, sa mạc không còn nước cho ngựa uống."', HKM, 'E2', noi('Hắc Thạch Dịch Trạm', 'NODE_20')),
 LC('E2', 'Hội Kỵ Mã đề nghị bạn làm "tai mắt" để họ có lý do hành động. Bạn làm gì?', [
     ('Nhận làm tai mắt cho Hội Kỵ Mã', [da('lam_tai_mat_hoi_ky_ma', ''), qh(TL, 0, 1)], 'Z'),
     ('Từ chối, không muốn dính vào quyền lực ngầm', [da('tu_choi_lam_tai_mat', '')], 'Z')], HKM, noi('Hắc Thạch Dịch Trạm', 'NODE_20')),
 NC('Z', 'Đêm xuống trên Sa Lạc Thành: gió mang theo mùi đá nóng và tiếng ồn ào bất thường từ phía cung điện.', None, 'Z1', noi('Sa Lạc Thành Ốc Đảo', 'NODE_19')),
 LC('Z1', 'Tám Quốc Vương Ốc Đảo triệu họp. Họ hỏi ý kiến của người mạnh nhất. Bạn khuyên gì?', [
     ('Tiếp tục quy thuận để giữ nước', [da('khuyen_tiep_tuc_quy_thuan', 'bạn đã khuyên Sa Đà tiếp tục cống nạp người cho Tu Chân giới'), phe('theo_chi_thi'), qh(TL, 2), qh(HTMG, 3)], 'END'),
     ('Chống lệnh, chịu hậu quả', [da('khuyen_chong_lenh', ''), phe('phan_thien'), qh(TL, 1), qh(HTMG, 0, 3)], 'END'),
     ('Giả quy thuận, chờ thời cơ', [da('khuyen_gia_quy_thuan', ''), phe('trung_lap'), qh(TL, 1)], 'END')], QV, noi('Sa Lạc Thành Ốc Đảo', 'NODE_19')),
 S('END', 'ket_thuc', 'Nước vẫn chảy hoặc đã bắt đầu cạn; và trong các ốc đảo, người ta bắt đầu hỏi nhau: cái giá nào là quá đắt.', None),
]
chain('VT-C0-05-01', 'Nước đổi lấy người của Sa Hoàng Minh Chủ Phủ', 'chi_thanh_vien', [10, 15], 'chia_phe', 'Mạch nước ngầm đang cạn; Tu Chân giới đòi Sa Đà cống nạp người và khoáng để đổi nước và bảo hộ.', BASE, steps, [qh(TL, 1), vv('thuc_hai', 0.01), ch(8)],
      'Một số lựa chọn kéo theo mạng người.', 'Nối doc 17 (Sa Đà quy thuận Tu Chân giới: đổi dân và khoáng lấy nước và bảo hộ). Nội dung nặng nề; văn tả tiết chế.', 0.02)

# ==================================================================================================
# 02  HẠN HÁN Ở VÂN TUYỀN (bất kỳ, nấc 4-9, nhân văn / dân sinh)
# ==================================================================================================
steps = [
 NC('A1', 'Vân Tuyền Ốc Đảo cạn: giếng nào cũng chỉ còn một lớp bùn. Thủy Lệnh cho phát nước theo suất: mỗi nhà một gáo mỗi ngày. Nhiều người nhìn nhau với ánh mắt cảnh giác.', TLN, 'A2', noi('Vân Tuyền Ốc Đảo', 'PL-SD-T3-002')),
 NC('A2', 'Một người đàn bà lớn tuổi nhờ bạn: "Con gái tôi ốm nặng, cần nhiều nước hơn suất. Cậu có thể xin Thủy Lệnh đổi giúp được không?"', 'Dân Ốc Đảo', 'A3', noi('Vân Tuyền Ốc Đảo', 'PL-SD-T3-002')),
 LC('A3', 'Bạn làm gì?', [
     ('Xin Thủy Lệnh cho thêm suất', [da('xin_them_suat_nuoc', '')], 'B1'),
     ('Chia suất nước của bạn cho bà', [da('chia_suat_nuoc_cho_nguoi_om', ''), tru('the_luc', 0.3)], 'END'),
     ('Lấy nước từ kho riêng của một thương nhân giàu', [da('lay_nuoc_kho_thuong_nhan', '')], 'C1')], 'Dân Ốc Đảo', noi('Vân Tuyền Ốc Đảo', 'PL-SD-T3-002')),
 LC('B1', 'Thủy Lệnh nói thêm suất cho một người nghĩa là bớt cho hàng chục người khác. Ông hỏi bạn: nên bớt của ai?', [
     ('Bớt của những kẻ giàu', [da('bot_suat_nuoc_ke_giau', ''), qh(TL, 1)], 'END'),
     ('Bớt đều cho mọi người', [da('bot_suat_nuoc_deu', ''), qh(TL, 1)], 'END'),
     ('Không đổi suất, đây là lệ chung', [da('giu_le_suat_nuoc', ''), qh(TL, 0, 1)], 'END')], TLN, noi('Vân Tuyền Ốc Đảo', 'PL-SD-T3-002')),
 DV('C1', 'Tới kho nước riêng của thương nhân.', ra_ngoai(4, 'sa mạc'), 'C2'),
 CD('C2', 'Người canh kho cầm gậy chặn cửa.', 'vua', 'npc_truy_sat', 'C3'),
 LC('C3', 'Trong kho có đủ nước cho cả khu. Chủ kho cầu xin: "Đó là tài sản của tôi, tôi dành cho gia đình."', [
     ('Lấy đủ để cứu người ốm và trả giá', [da('lay_nuoc_va_tra_gia', ''), qh(TL, 1), bac(0.3)], 'END'),
     ('Lấy cả kho chia cho dân', [da('lay_ca_kho_nuoc_chia_dan', 'bạn đã lấy cả kho nước của một thương nhân'), qh(TL, 1), qh(CCT, 0, 1)], 'END'),
     ('Bỏ không lấy', [da('bo_kho_nuoc_thuong_nhan', '')], 'END')], None, ra_ngoai(4, 'sa mạc')),
 S('END', 'ket_thuc', 'Đêm ấy, ở Vân Tuyền, những ai còn nước lặng lẽ uống từng ngụm nhỏ; những người khác nhớ rất rõ ai đã chia cho mình.', None),
]
chain('VT-C0-05-02', 'Hạn hán ở Vân Tuyền của Sa Hoàng Minh Chủ Phủ', 'bat_ky', [4, 9], 'dan_sinh', 'Giếng ở Vân Tuyền Ốc Đảo cạn; nước chia theo suất và mỗi suất là một mạng người.', BASE, steps, [vv('tam_luc', 0.006), hoi('the_luc', 0.2)], '', 'Chuỗi nhân văn cấp thấp: nước là sinh mệnh ở Sa Đà.', 0.04)

# ==================================================================================================
# 03  HỘI KỴ MÃ VÀ ĐAO KHÁCH (thành viên, nấc 10-14)
# ==================================================================================================
steps = [
 NC('A1', 'Tổng Quản Thương Lộ gọi bạn tới Hắc Thạch Dịch Trạm: Hội Kỵ Mã Sa Mạc và Đao Khách Độc Hành, hai thế lực ngầm điều khiển Sa Đà, đang tranh quyền thu phí trên Con Đường Tơ Lụa. Nếu họ đánh nhau, thương lộ đứt.', TQ, 'A2', noi('Hắc Thạch Dịch Trạm', 'NODE_20')),
 NC('A2', 'Hội Trưởng Hội Kỵ Mã Sa Mạc nói thẳng: "Đao Khách chỉ biết giết, không biết giữ đường." Đao Khách Độc Hành lại cười: "Hội Kỵ Mã có ngựa, nhưng không có can đảm."', HKM, 'A3', noi('Hắc Thạch Dịch Trạm', 'NODE_20')),
 LC('A3', 'Bạn chọn vai trò nào?', [
     ('Đứng về Hội Kỵ Mã', [da('dung_ve_hoi_ky_ma', ''), qh(TL, 1)], 'B1'),
     ('Đứng về Đao Khách Độc Hành', [da('dung_ve_dao_khach', ''), qh(TL, 0, 1)], 'C1'),
     ('Làm trung gian chia phí', [da('trung_gian_thu_phi_thuong_lo', '')], 'D1')], TQ, noi('Hắc Thạch Dịch Trạm', 'NODE_20')),
 CD('B1', 'Đao Khách tập kích đoàn xe của Hội Kỵ Mã.', 'kho', 'npc_truy_sat', 'B2'),
 LC('B2', 'Bắt được một đao khách, hắn nói mình chỉ làm theo lệnh vì nợ nần. Bạn làm gì?', [
     ('Giao cho Hội Kỵ Mã xử', [da('giao_dao_khach_cho_hoi_ky_ma', ''), qh(TL, 1)], 'Z'),
     ('Thả, kèm lời cảnh cáo', [da('tha_dao_khach_ke_no', ''), qh(TL, 0, 0)], 'Z')]),
 CD('C1', 'Hội Kỵ Mã chặn đường đao khách, kỵ binh sa mạc tràn tới.', 'kho', 'npc_truy_sat', 'C2'),
 LC('C2', 'Giữa trận, Sa Sa Lục Đạo Khái Phỉ nhân cơ hội cướp đoàn hàng của cả hai bên. Bạn làm gì?', [
     ('Ngừng đánh nhau, liên thủ chống khái phỉ', [da('lien_thu_chong_khai_phi', ''), qh(SSL, 0, 3), qh(TL, 2)], 'Z'),
     ('Mặc kệ, tận dụng hỗn loạn', [da('tan_dung_hon_loan', ''), bac(1.0), qh(TL, 0, 1)], 'Z')]),
 NC('D1', 'Bạn đề nghị chia phí theo mùa: Hội Kỵ Mã thu mùa thuận, Đao Khách thu mùa nguy. Hai bên chưa đồng ý ngay.', None, 'D2', noi('Hắc Thạch Dịch Trạm', 'NODE_20')),
 LC('D2', 'Cửu Châu Thương Minh cử đại diện tới, đòi bảo đảm vốn của họ trước khi đồng ý.', [
     ('Bảo đảm vốn bằng danh dự của bạn', [da('bao_dam_von_cua_cuu_chau', ''), qh(CCT, 3), qh(TL, 1)], 'Z'),
     ('Từ chối, nói vốn tự lo', [da('tu_choi_bao_dam_von', ''), qh(CCT, 0, 1)], 'Z')], None, noi('Hắc Thạch Dịch Trạm', 'NODE_20')),
 NC('Z', 'Hắc Thạch Dịch Trạm có tiếng lạc đà kêu, tiếng người cãi vã. Sa Hoàng Minh Chủ nghe tin, cử người xuống xin ý kiến bạn.', SHM, 'Z1', noi('Sa Lạc Thành Ốc Đảo', 'NODE_19')),
 LC('Z1', 'Sa Hoàng Minh Chủ hỏi: nên để hai thế lực ngầm này tồn tại, thu hẹp một bên, hay buộc cả hai nộp quyền?', [
     ('Để cả hai tồn tại, chia quyền rõ ràng', [da('de_ca_hai_ton_tai_chia_quyen', ''), qh(TL, 2)], 'END'),
     ('Thu hẹp Đao Khách Độc Hành', [da('thu_hep_dao_khach', ''), qh(TL, 1)], 'END'),
     ('Buộc cả hai nộp quyền cho Sa Hoàng Minh Chủ Phủ', [da('buoc_ca_hai_nop_quyen', ''), qh(TL, 0, 2)], 'END')], SHM, noi('Sa Lạc Thành Ốc Đảo', 'NODE_19')),
 S('END', 'ket_thuc', 'Thương lộ có thể thông hoặc đứt; hai thế lực ngầm đã nhớ rõ bạn đứng ở đâu.', None),
]
chain('VT-C0-05-03', 'Hội Kỵ Mã và Đao Khách của Sa Hoàng Minh Chủ Phủ', 'chi_thanh_vien', [10, 14], 'chia_phe', 'Hai thế lực ngầm của Sa Đà tranh quyền thu phí trên Con Đường Tơ Lụa; nếu họ đánh nhau, thương lộ đứt.', BASE, steps, [qh(TL, 1), vv('thuc_hai', 0.008), bac(1.5)], '', 'Nối doc 01 (Hội Kỵ Mã Sa Mạc và Đao Khách Độc Hành thao túng ngầm; Con Đường Tơ Lụa).', 0.03)

# ==================================================================================================
# 04  THÁNH NỮ TRỐN KHỎI KIM LUÂN (người ngoài, nấc 10-15)
# ==================================================================================================
steps = [
 NC('A1', 'Quốc Vương Ốc Đảo gặp bạn lúc rạng sáng: Thánh Nữ của Kim Luân Đại Thừa Tự đã biến mất khỏi chùa. Minh Chủ Phủ cần tìm lại, vì nàng là con tin ngầm giữ chùa trung thành với Tu Chân giới.', QV, 'A2', noi('Sa Lạc Thành Ốc Đảo', 'NODE_19')),
 DV('A2', 'Lần theo dấu nàng ra sa mạc.', ra_ngoai(10, 'sa mạc'), 'A3'),
 NC('A3', 'Bạn tìm thấy nàng ở một hang đá nhỏ. Nàng không giận, chỉ mệt mỏi: "Ta nghe thấy giọng nói trong đầu, bảo ta dẫn cả Kim Luân quy thuận. Ta không muốn. Ta muốn tìm phe Phản Thiên."', None, 'A4', ra_ngoai(10, 'sa mạc')),
 LC('A4', 'Bạn làm gì?', [
     ('Đưa nàng đi tìm phe Phản Thiên', [phe('phan_thien'), da('giup_thanh_nu_tron', ''), qh(KLD, 3), qh(TL, 0, 2)], 'B1'),
     ('Đưa nàng về Minh Chủ Phủ theo lệnh', [da('dua_thanh_nu_ve_minh_chu_phu', 'bạn đã đưa Thánh Nữ trở về dù nàng không muốn'), qh(TL, 3), qh(KLD, 0, 2)], 'Z'),
     ('Để nàng tự quyết', [da('de_thanh_nu_tu_quyet', ''), qh(KLD, 1)], 'C1')], None, ra_ngoai(10, 'sa mạc')),
 DV('B1', 'Dẫn nàng qua sa mạc tới nơi an toàn.', ra_ngoai(12, 'sa mạc'), 'B2'),
 CD('B2', 'Người của Hắc Thiên Ma Giáo đuổi theo.', 'rat_kho', 'npc_truy_sat', 'Z'),
 NC('C1', 'Nàng nhìn bạn rất lâu: "Nếu ta trốn, Kim Luân sẽ bị trừng phạt thay ta. Nếu ta về, ta sẽ phải nghe lệnh." Nàng đề nghị một cách thứ ba: gặp riêng Sa Hoàng Minh Chủ để thương lượng.', None, 'C2', ra_ngoai(10, 'sa mạc')),
 DV('C2', 'Cùng nàng về Sa Lạc Thành, vào Minh Chủ Phủ bằng cửa sau.', noi('Sa Lạc Thành Ốc Đảo', 'NODE_19'), 'C3'),
 LC('C3', 'Sa Hoàng Minh Chủ nghe nàng nói, im lặng rất lâu. Rồi ông hỏi bạn: có nên nói thật cho Tu Chân giới biết chuyện này không?', [
     ('Nên giấu, bảo vệ nàng', [da('giau_chuyen_thanh_nu', ''), qh(KLD, 3), qh(TL, 1)], 'Z'),
     ('Nên báo, để tránh trừng phạt cả ốc đảo', [da('bao_chuyen_thanh_nu', 'bạn đã báo chuyện Thánh Nữ cho Tu Chân giới'), qh(TL, 2), qh(KLD, 0, 3)], 'Z')], SHM, noi('Sa Lạc Thành Ốc Đảo', 'NODE_19')),
 NC('Z', 'Cuối cùng, Thánh Nữ đã đi, hoặc đã trở về, hoặc ở lại trong một sự thỏa hiệp. Sa Mạc lại im lặng.', None, 'END', ra_ngoai(10, 'sa mạc')),
 S('END', 'ket_thuc', 'Kim Luân Đại Thừa Tự có thể sẽ thay đổi phe, hoặc đã mất đi người duy nhất đủ can đảm làm điều đó.', None),
]
chain('VT-C0-05-04', 'Thánh Nữ trốn khỏi Kim Luân của Sa Hoàng Minh Chủ Phủ', 'chi_ngoai', [10, 15], 'nho_va', 'Thánh Nữ của Kim Luân Đại Thừa Tự biến mất; Minh Chủ Phủ nhờ một người ngoài tìm lại.', BASE, steps, [qh(TL, 1), tin('Điều Thánh Nữ biết về đại kiếp'), nl('tai_dia_bao', 4, 1)], 'Hắc Thiên Ma Giáo săn tìm nàng.', 'Nối doc 17 (Kim Luân Đại Thừa Tự và Thánh Nữ có thể phản).', 0.03)

# ==================================================================================================
# 05  BÃO CÁT HẮC THỊ (bất kỳ, nấc 8-12): mảnh vỡ của "mệnh lệnh"
# ==================================================================================================
steps = [
 NC('A1', 'Ám Nhẫn Bão Cát Đội Trưởng tìm bạn: ở Sa Mạc Bão Cát Hắc Thị có kẻ đang bán những mảnh đá nhỏ, ai chạm vào cũng nghe thấy "giọng nói trong đầu". Đã có người phát điên.', AN, 'A2', noi('Sa Mạc Bão Cát Hắc Thị', 'NODE_23')),
 DV('A2', 'Vào Hắc Thị, giữa bão cát và các lều tối.', noi('Sa Mạc Bão Cát Hắc Thị', 'NODE_23'), 'A3'),
 NC('A3', 'Người bán mảnh đá cười méo: "Ta chỉ nhặt được ở một cổ thành bị chôn. Ai mua cũng được thứ họ muốn nghe." Hắn mời bạn thử một mảnh.', None, 'A4', noi('Sa Mạc Bão Cát Hắc Thị', 'NODE_23')),
 LC('A4', 'Bạn làm gì?', [
     ('Thử chạm vào mảnh đá', [da('cham_manh_da_hac_thi', ''), tt('bi_thuong'), tin('Điều giọng nói trong mảnh đá nói với bạn')], 'B1'),
     ('Bắt người bán', [da('bat_nguoi_ban_manh_da', '')], 'C1'),
     ('Mua toàn bộ để tiêu hủy', [da('mua_manh_da_de_tieu_huy', ''), mv('vua')], 'D1')], AN, noi('Sa Mạc Bão Cát Hắc Thị', 'NODE_23')),
 LC('B1', 'Giọng nói đòi bạn đi tới cổ thành bị chôn. Bạn làm gì?', [
     ('Nghe theo, đi tìm cổ thành', [da('nghe_theo_manh_da', 'bạn đã nghe theo giọng nói trong mảnh đá'), vv('thuc_hai', 0.01)], 'B2'),
     ('Từ chối, đập vỡ mảnh đá', [da('dap_vo_manh_da', ''), vv('tam_luc', 0.006)], 'Z')], None, noi('Sa Mạc Bão Cát Hắc Thị', 'NODE_23')),
 DV('B2', 'Đi tìm cổ thành dưới cát.', ra_ngoai(10, 'sa mạc'), 'B3'),
 CD('B3', 'Hộ vệ cổ thành đứng dậy từ cát.', 'rat_kho', 'khoi_loi', 'Z', ra_ngoai(10, 'sa mạc')),
 CD('C1', 'Người bán có đồng bọn ngầm bảo vệ.', 'kho', 'npc_truy_sat', 'C2', noi('Sa Mạc Bão Cát Hắc Thị', 'NODE_23')),
 LC('C2', 'Người bán khai nguồn: cổ thành ở sa mạc, và có người từ Tu Chân giới cũng đang tìm. Bạn làm gì?', [
     ('Báo Ám Nhẫn Bão Cát Đội Trưởng', [da('bao_dam_nhan_ve_manh_da', ''), qh(TL, 2)], 'Z'),
     ('Giữ kín, tự tìm', [da('tu_tim_co_thanh', ''), tin('Vị trí cổ thành chôn dưới cát')], 'Z')]),
 NC('D1', 'Mua mảnh đá khiến hết tiền, và những kẻ khác trong Hắc Thị bắt đầu để mắt tới bạn.', None, 'D2', noi('Sa Mạc Bão Cát Hắc Thị', 'NODE_23')),
 CD('D2', 'Kẻ cướp đuổi theo để lấy lại mảnh đá.', 'kho', 'npc_truy_sat', 'Z', noi('Sa Mạc Bão Cát Hắc Thị', 'NODE_23')),
 NC('Z', 'Gió trong Hắc Thị dần lặng. Dù bạn chọn đường nào, giọng nói trong mảnh đá vẫn còn vang trong đầu.', AN, 'END', noi('Sa Mạc Bão Cát Hắc Thị', 'NODE_23')),
 S('END', 'ket_thuc', 'Những mảnh đá nhỏ vẫn còn đâu đó trong cát, hoặc trong túi một ai đó mà chưa biết mình đang nghe gì.', None),
]
chain('VT-C0-05-05', 'Bão cát Hắc Thị của Sa Hoàng Minh Chủ Phủ', 'bat_ky', [8, 12], 'bi_an', 'Hắc Thị bán những mảnh đá khiến người nghe giọng nói trong đầu; có người đã phát điên.', BASE, steps, [qh(TL, 1), vv('thuc_hai', 0.006), nl('tai_dia_bao', 3, 1)], 'Mảnh đá có thể làm mất trí.', 'Nối hiện tượng "mệnh lệnh" xuyên nước (doc 15, 17; xem 50 §5): lần đầu có vật chất.', 0.03)

# ==================================================================================================
# 06  SA HOÀNG MINH CHỦ KHÔNG CÒN TỰ QUYẾT (thành viên, đỉnh cao, nấc 15-17)
# ==================================================================================================
steps = [
 NC('A1', 'Sa Hoàng Minh Chủ gọi bạn vào phòng kín. Ông trông như già đi mười tuổi: "Mỗi đêm ta nghe một giọng nói. Ta nói không, nhưng sáng hôm sau, những quyết định ta ký không giống ý ta."', SHM, 'A2', noi('Sa Lạc Thành Ốc Đảo', 'NODE_19')),
 NC('A2', 'Quốc Vương Ốc Đảo thì thầm: tám nước đã chia hai phe. Một phe muốn giữ Sa Hoàng Minh Chủ; phe kia muốn ông thoái vị, vì cho rằng ông đã không còn là chính mình.', QV, 'A3', noi('Sa Lạc Thành Ốc Đảo', 'NODE_19')),
 LC('A3', 'Bạn nghĩ gì về tình trạng của Sa Hoàng Minh Chủ?', [
     ('Ông bị khống chế bởi sứ giả Tu Chân giới', [da('tin_minh_chu_bi_khong_che', '')], 'B1'),
     ('Ông tự nguyện quy thuận, đang giả vờ bị ép', [da('nghi_minh_chu_tu_nguyen', '')], 'C1'),
     ('Chưa biết, cần điều tra', [da('dieu_tra_tinh_trang_minh_chu', '')], 'D1')], QV, noi('Sa Lạc Thành Ốc Đảo', 'NODE_19')),
 # B bị khống chế
 NC('B1', 'Bạn thấy những dấu vết lạ ở cổ ông: một vết hằn tím mờ, giống thứ Hắc Thiên Ma Giáo từng dùng. Ông nói: "Nếu ngươi có thể gỡ nó, hãy gỡ. Nhưng ta không chắc còn sống sau đó."', SHM, 'B2', noi('Sa Lạc Thành Ốc Đảo', 'NODE_19')),
 CD('B2', 'Sứ giả Tu Chân giới phát hiện kế hoạch và tập kích.', 'rat_kho', 'npc_truy_sat', 'B3', noi('Sa Lạc Thành Ốc Đảo', 'NODE_19')),
 LC('B3', 'Bạn có cơ hội gỡ dấu vết, nhưng có thể làm Sa Hoàng Minh Chủ chết.', [
     ('Gỡ dấu vết, chấp nhận rủi ro', [da('go_dau_vet_khong_che', ''), qh(TL, 2), tt('bi_thuong')], 'Z'),
     ('Không gỡ, tìm cách khác', [da('khong_go_dau_vet', ''), qh(TL, 0, 1)], 'Z')], None, noi('Sa Lạc Thành Ốc Đảo', 'NODE_19')),
 # C tự nguyện
 DV('C1', 'Theo dõi Sa Hoàng Minh Chủ ban đêm.', noi('Sa Lạc Thành Ốc Đảo - hậu cung', 'NODE_19'), 'C2'),
 LC('C2', 'Bạn thấy ông gặp riêng một người của Tu Chân giới và ký một giao ước. Ông không hề bị ép.', [
     ('Công bố cho tám Quốc Vương', [da('cong_bo_minh_chu_tu_nguyen', 'bạn đã công bố việc Sa Hoàng Minh Chủ tự nguyện quy thuận'), qh(TL, 0, 3)], 'Z'),
     ('Đối chất riêng ông', [da('doi_chat_rieng_minh_chu', ''), qh(TL, 1)], 'Z'),
     ('Giữ kín, tiếp tục theo dõi', [da('giu_kin_minh_chu_tu_nguyen', ''), tin('Giao ước giữa Sa Hoàng Minh Chủ và Tu Chân giới')], 'Z')], None, noi('Sa Lạc Thành Ốc Đảo - hậu cung', 'NODE_19')),
 # D điều tra
 NC('D1', 'Bạn hỏi từng Quốc Vương Ốc Đảo, mỗi người kể một khác: ba người nói Sa Hoàng Minh Chủ bị khống chế, hai người nói tự nguyện, ba người không nói.', None, 'D2', noi('Vân Tuyền Ốc Đảo', 'PL-SD-T3-002')),
 LC('D2', 'Bạn có hai manh mối: thư của một Quốc Vương, và lời khai của một người hầu. Bạn dùng gì?', [
     ('Dùng thư', [da('dung_thu_quoc_vuong', ''), qh(TL, 1)], 'Z'),
     ('Dùng lời khai người hầu', [da('dung_loi_khai_nguoi_hau', ''), qh(TL, 1)], 'Z')], None, noi('Vân Tuyền Ốc Đảo', 'PL-SD-T3-002')),
 NC('Z', 'Tin lan khắp Bát Quốc: hoặc Sa Hoàng Minh Chủ không còn tự quyết, hoặc ông chưa từng tự quyết. Các Quốc Vương họp khẩn.', QV, 'Z1', noi('Sa Lạc Thành Ốc Đảo', 'NODE_19')),
 LC('Z1', 'Tám nước đòi người mạnh nhất cho một quyết định cuối cùng.', [
     ('Giữ Sa Hoàng Minh Chủ, bảo vệ ông khỏi bị khống chế', [da('giu_minh_chu_bao_ve_ong', ''), qh(TL, 2), qh(HTMG, 0, 3)], 'END'),
     ('Buộc Sa Hoàng Minh Chủ thoái vị, chọn người khác', [da('buoc_minh_chu_thoai_vi', ''), ke_vi(SHM, 'bị buộc thoái vị'), qh(TL, 0, 2), qh(HTMG, 0, 2)], 'END'),
     ('Tách Bát Quốc thành tám thế lực độc lập', [{'loai': 'tach_the_luc', 'the_luc': TL, 'phan': 'tám ốc đảo độc lập'}, da('tach_bat_quoc', 'bạn đã chia Sa Đà Bát Quốc'), qh(TL, 0, 3)], 'END')], SHM, noi('Sa Lạc Thành Ốc Đảo', 'NODE_19')),
 S('END', 'ket_thuc', 'Gió sa mạc thổi qua Sa Lạc Thành. Sa Đà đã đứng thẳng trở lại, hoặc đã bắt đầu vỡ.', None),
]
chain('VT-C0-05-06', 'Sa Hoàng Minh Chủ không còn tự quyết', 'chi_thanh_vien', [15, 17], 'dinh_cao', 'Sa Hoàng Minh Chủ nghe một giọng nói mỗi đêm; những quyết định ông ký không còn giống ý ông.', BASE, steps, [qh(TL, 2), vv('thuc_hai', 0.015), {'loai': 'hoc_cong_thuc', 'id': 'CT-R051'}],
      'Quyết định có thể chia tách cả một nước.', 'Đỉnh cao; trần nấc 17 theo vùng (top 17). Nối "mệnh lệnh" xuyên nước (doc 50 §5).', 0.012)

lib.luu('C0-05')
