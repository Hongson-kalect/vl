# -*- coding: utf-8 -*-
"""t175: CHUỖI VIẾT TAY cho Hội Đồng Thành Bang Vân Thủy (C0-03): 6 chuỗi riêng, nhánh rẽ thật. Cộng hoà thương hội: hợp đồng, kho bạc, thương pháp, hải lộ, 12 thành bang;
trung lập kiếm lời trong đại kiếp (doc 17: đổi phe nếu thương lộ bị cắt hoặc có đại lợi nhuận). Dùng t172lib_viet_tay; chức vụ, không tên người."""
import t172lib_viet_tay as lib
lib.TL = 'C0-03'
from t172lib_viet_tay import *
TL = 'C0-03'
CHAINS = lib.CHAINS
CUUCHAU, TNC, HACDO, THATTINH, MACPHU, DCHU, SADA, TLAN = 'C1-05', 'C1-04', 'C2-06', 'C1-10', 'C0-08', 'C0-02', 'C0-05', 'C0-04'
# Cửu Châu Thương Minh, Thiên Nhĩ Các, Thủy Phỉ Hắc Đò Hội, Thất Tinh Hải Minh, Mạc Phủ Võ Sĩ Đoàn, Triều Đình Đại Dực, Sa Hoàng Minh Chủ Phủ, Vương Đình Đại Hãn
def doi_phe_the_luc(p): return {'loai': 'doi_trang_thai_the_luc', 'the_luc': TL, 'trang_thai': p}
HT, DTG, TC, TD, KB, PQ, HQ, DU = 'Hội Trưởng Hội Đồng Thành Bang', 'Đại Thương Gia Ủy Viên', 'Thành Chủ', 'Tổng Đốc Thủy Quân Thiết Hạm', 'Tổng Quản Kho Bạc', 'Pháp Quan Thương Pháp', 'Chưởng Hải Quan', 'Thủy Binh Đô Úy'
BASE = ['the_luc_con_ton_tai', 'chuc_vu_con_nguoi:' + HT, 'chuc_vu_con_nguoi:' + DTG, 'chuc_vu_con_nguoi:' + KB]

# ==================================================================================================
# 01  HỢP ĐỒNG BÁN CHO CẢ HAI PHE (thành viên, nấc 8-14)
# ==================================================================================================
steps = [
 NC('A1', 'Đại Thương Gia Ủy Viên mời bạn dự một cuộc họp kín tại Vạn Bảo Thương Hội Tổng Đàn: một hợp đồng lớn chưa từng có. Hội Đồng sẽ bán vũ khí và lương thực cho cả hai phe đại kiếp, Phản Thiên và phe theo chỉ thị Tu Chân giới, cùng lúc. "Chúng ta là thương nhân. Chiến tranh là mùa gặt."', DTG, 'A2', noi('Vạn Bảo Thương Hội Tổng Đàn', 'NODE_10')),
 NC('A2', 'Tổng Quản Kho Bạc đưa bạn xem sổ: lợi nhuận gấp mười lần mọi mùa trước. Nhưng ông nói nhỏ: "Phe nào thắng thì ta cũng không biết. Nếu cả hai biết chuyện này thì Hội Đồng không còn đường lùi."', KB, 'A3', noi('Kho bạc Kim Lăng', 'NODE_08')),
 LC('A3', 'Hội Đồng giao bạn giám sát việc giao hàng cho phe Phản Thiên. Bạn làm gì?', [
     ('Giao hàng đúng hợp đồng, giữ bí mật', [da('giao_hang_dung_hop_dong', ''), qh(TL, 2), ch(8)], 'B1'),
     ('Tố cáo hợp đồng với một phe để họ có lợi thế', [da('to_cao_hop_dong_hai_phe', 'bạn đã tố cáo một hợp đồng bán cho hai phe'), qh(TL, 0, 3)], 'C1'),
     ('Phá hàng giao cho phe theo chỉ thị', [da('pha_hang_phe_theo_chi_thi', ''), qh(TL, 0, 1), phe('phan_thien')], 'D1'),
     ('Điều tra xem hàng ấy sẽ dùng vào việc gì', [da('dieu_tra_muc_dich_hang', '')], 'E1')], DTG, noi('Vạn Bảo Thương Hội Tổng Đàn', 'NODE_10')),
 # B giao đúng
 DV('B1', 'Hộ tống lô hàng đầu tiên tới điểm giao ở rìa lãnh thổ.', ra_ngoai(6, 'đường'), 'B2'),
 CD('B2', 'Cướp đường đánh hơi được giá trị lô hàng.', 'kho', 'npc_truy_sat', 'B3'),
 LC('B3', 'Khi bàn giao, người nhận nói lô hàng này sẽ đưa vào trận đánh một ngôi làng. Bạn làm gì?', [
     ('Vẫn giao, vì đó là hợp đồng', [da('van_giao_hang_cho_cuoc_tan_cong', 'bạn đã giao vũ khí cho một cuộc tấn công vào làng'), bac(1.5), qh(TL, 2)], 'Z'),
     ('Dừng giao, báo về Hội Đồng', [da('dung_giao_hang_bao_hoi_dong', ''), qh(TL, 1)], 'Z'),
     ('Giao nhưng báo trước cho làng', [da('giao_hang_bao_truoc_cho_lang', ''), qh(TL, 0, 1)], 'Z')], None, ra_ngoai(6, 'đường')),
 # C tố cáo
 NC('C1', 'Một đại diện của phe Phản Thiên nghe bạn kể xong thì im lặng: "Vân Thủy cũng bán cho cả hai bên? Ta sẽ nhớ điều đó."', None, 'C2', ra_ngoai(5, 'đô thị')),
 CD('C2', 'Hội Đồng cho người đuổi bắt kẻ tiết lộ.', 'kho', 'npc_truy_sat', 'Z'),
 # D phá hàng
 DV('D1', 'Tới kho hàng của phe theo chỉ thị.', ra_ngoai(5, 'bờ sông'), 'D2'),
 CD('D2', 'Lính canh kho phát hiện bạn.', 'kho', 'npc_truy_sat', 'Z'),
 # E điều tra
 NC('E1', 'Chưởng Hải Quan cho bạn xem sổ nhập: một phần hàng đi qua hải lộ tới Đông Doanh. Ông nói thêm: "Có cả hàng cấm trong đó."', HQ, 'E2', noi('Cảng Phù Dung', 'NODE_45')),
 LC('E2', 'Bạn biết hàng cấm, nhưng Hội Đồng đã duyệt. Bạn làm gì?', [
     ('Báo Pháp Quan Thương Pháp', [da('bao_phap_quan_hang_cam', ''), qh(TL, 1)], 'Z'),
     ('Giữ kín, theo dõi tiếp', [da('giu_kin_hang_cam', ''), tin('Đường đi của hàng cấm')], 'Z'),
     ('Bán tin cho Thiên Nhĩ Các', [da('ban_tin_hang_cam', 'bạn đã bán tin của Hội Đồng'), bac(1.5), qh(TNC, 2), qh(TL, 0, 2)], 'Z')], HQ, noi('Cảng Phù Dung', 'NODE_45')),
 NC('Z', 'Tin về hợp đồng lan nhanh: trong các thành bang, người ta bàn tán với ánh mắt rất khác nhau. Hội Trưởng cho gọi bạn.', HT, 'Z1', noi('Kim Lăng Đô Thành', 'NODE_08')),
 LC('Z1', 'Hội Trưởng hỏi bạn: Hội Đồng nên tiếp tục bán cho cả hai, chọn một phe, hay rút khỏi cuộc chơi?', [
     ('Tiếp tục bán cho cả hai (trung lập kiếm lời)', [doi_phe_the_luc('trung_lap_kiem_loi'), da('chon_trung_lap_kiem_loi', ''), qh(TL, 1)], 'END'),
     ('Chọn phe Phản Thiên', [doi_phe_the_luc('phan_thien'), phe('phan_thien'), da('chon_phan_thien_cho_nam_so', 'bạn đã đẩy Vân Thủy về phe Phản Thiên'), qh(TL, 0, 2), qh(DCHU, 2)], 'END'),
     ('Chọn phe theo chỉ thị', [doi_phe_the_luc('theo_chi_thi'), phe('theo_chi_thi'), da('chon_theo_chi_thi_cho_nam_so', 'bạn đã đẩy Vân Thủy về phe theo chỉ thị'), qh(TL, 0, 2), qh(SADA, 2)], 'END'),
     ('Rút khỏi cuộc chơi, bán tháo tài sản', [da('rut_khoi_cuoc_choi_dai_kiep', ''), qh(TL, 0, 1)], 'END')], HT, noi('Kim Lăng Đô Thành', 'NODE_08')),
 S('END', 'ket_thuc', 'Hợp đồng đã được ký hoặc huỷ. Vân Thủy vẫn buôn bán, nhưng người ta bắt đầu hỏi: bán cho ai, và vì sao.', None),
]
chain('VT-C0-03-01', 'Hợp đồng hai phe của Hội Đồng Thành Bang Vân Thủy', 'chi_thanh_vien', [8, 14], 'chia_phe', 'Hội Đồng Thành Bang Vân Thủy ký hợp đồng bán vũ khí và lương thực cho cả hai phe đại kiếp; một người như bạn nắm một mắt xích giao hàng.', BASE, steps, [qh(TL, 1), vv('thuc_hai', 0.008), bac(1.5)],
      'Bị lộ hợp đồng có thể làm Vân Thủy bị cả hai phe quay lưng.', 'Nối doc 17: Vân Thủy không quan tâm (thuần ngoài cuộc), đổi phe nếu thương lộ bị cắt hoặc có đại lợi nhuận.', 0.02)

# ==================================================================================================
# 02  PHIÊN TÒA THƯƠNG PHÁP (bất kỳ, nấc 5-10)
# ==================================================================================================
steps = [
 NC('A1', 'Pháp Quan Thương Pháp nhờ bạn làm chứng trong một phiên tòa về một hợp đồng bị cáo buộc lừa đảo. Một thương nhân nhỏ kiện một đại thương gia: ông ta nhận tiền đặt cọc rồi giao hàng kém.', PQ, 'A2', noi('Tòa Thương Pháp', 'NODE_08')),
 NC('A2', 'Bạn đã tình cờ thấy kho hàng của đại thương gia khi đi ngang. Một người của ông ta tìm tới trước phiên tòa: "Nói ít thôi. Hội Đồng sẽ nhớ ơn anh."', DTG, 'A3', noi('Phố thương nhân', 'NODE_08')),
 LC('A3', 'Phiên tòa bắt đầu. Bạn làm chứng thế nào?', [
     ('Nói đúng những gì bạn thấy', [da('lam_chung_dung_su_that', ''), qh(TL, 1), ch(0)], 'B1'),
     ('Nói giảm để giúp đại thương gia', [da('lam_chung_giam_nhe', 'bạn đã nói giảm để bảo vệ kẻ giàu'), bac(1.0), qh(TL, 1)], 'END'),
     ('Nói thêm để giúp thương nhân nhỏ thắng', [da('lam_chung_them_cho_ke_yeu', ''), qh(TL, 0, 1)], 'B1')], PQ, noi('Tòa Thương Pháp', 'NODE_08')),
 CD('B1', 'Ngay sau phiên tòa, một nhóm côn đồ chặn bạn ở cổng.', 'vua', 'npc_truy_sat', 'B2', noi('Tòa Thương Pháp', 'NODE_08')),
 LC('B2', 'Pháp Quan Thương Pháp mời bạn gặp riêng: ông nói phán quyết có thể đi theo hai hướng, và ông cần một lời bảo đảm từ bạn.', [
     ('Đồng ý ký xác nhận lời làm chứng', [da('ky_xac_nhan_loi_lam_chung', ''), qh(TL, 2)], 'END'),
     ('Từ chối, không muốn dính thêm', [da('tu_choi_ky_xac_nhan', '')], 'END')], PQ, noi('Tòa Thương Pháp', 'NODE_08')),
 S('END', 'ket_thuc', 'Phán quyết có thể công bằng, hoặc đã mua được. Ở Vân Thủy, người ta nói luật ở đây dài bằng túi tiền.', None),
]
chain('VT-C0-03-02', 'Phiên tòa Thương Pháp của Hội Đồng Thành Bang Vân Thủy', 'bat_ky', [5, 10], 'dan_sinh', 'Một thương nhân nhỏ kiện một đại thương gia về hợp đồng lừa đảo; bạn là nhân chứng tình cờ.', BASE, steps, [qh(TL, 1), vv('tam_luc', 0.005)], '', 'Chuỗi cấp thấp, phản ánh luật và tiền ở Vân Thủy.', 0.04)

# ==================================================================================================
# 03  HẢI LỘ ĐÔNG BỊ CẮT (người ngoài, nấc 10-15)
# ==================================================================================================
steps = [
 NC('A1', 'Chưởng Hải Quan gặp bạn ở Cảng Phù Dung: hải lộ Đông giữa Vân Thủy và Đông Doanh bị cướp liên tục. Hội Đồng không muốn dùng Thủy Quân vì sợ gây chiến với Đông Doanh, nên muốn thuê một người ngoài hộ tống đoàn thuyền.', HQ, 'A2', noi('Cảng Phù Dung', 'NODE_45')),
 NC('A2', 'Tổng Đốc Thủy Quân Thiết Hạm nhìn bạn từ xa, chẳng nói gì. Sau này bạn biết: ông không đồng ý với kế hoạch này, và có thể ngầm cản.', TD, 'A3', noi('Thủy Quân Thiết Hạm', 'NODE_12')),
 LC('A3', 'Bạn nhận nhiệm vụ không?', [
     ('Nhận, hộ tống đúng như thỏa thuận', [da('ho_tong_doan_thuyen_dung', ''), qh(TL, 1)], 'B1'),
     ('Nhận, nhưng lén chở thêm hàng riêng', [da('lan_cho_hang_rieng', ''), qh(TL, 0, 1)], 'B1'),
     ('Nhận, rồi bán lộ trình cho hải tặc', [da('ban_lo_trinh_cho_hai_tac', 'bạn đã bán lộ trình đoàn thuyền cho hải tặc'), qh(THATTINH, 3), qh(TL, 0, 3)], 'C1'),
     ('Từ chối', [da('tu_choi_ho_tong_hai_lo', '')], 'END')], HQ, noi('Cảng Phù Dung', 'NODE_45')),
 DV('B1', 'Dẫn đoàn thuyền ra khơi.', ra_ngoai(8, 'biển'), 'B2'),
 CD('B2', 'Hải tặc tấn công giữa hải lộ.', 'kho', 'npc_truy_sat', 'B3', ra_ngoai(8, 'biển')),
 LC('B3', 'Thủy Binh Đô Úy của Thủy Quân xuất hiện bất ngờ trên mặt nước, đòi kiểm hàng.', [
     ('Cho kiểm hàng', [da('cho_kiem_hang_thuy_quan', ''), qh(TL, 1)], 'B4'),
     ('Từ chối, nói đã có giấy của Chưởng Hải Quan', [da('tu_choi_kiem_hang_thuy_quan', ''), qh(TL, 0, 1)], 'B4')], DU, ra_ngoai(8, 'biển')),
 DV('B4', 'Tới đảo giữa hải lộ để tiếp tế.', ra_ngoai(6, 'đảo'), 'Z'),
 DV('C1', 'Theo lộ trình đã bán, chờ hải tặc ở đảo nhỏ.', ra_ngoai(6, 'đảo'), 'C2'),
 CD('C2', 'Đoàn thuyền chống cự, hải tặc tấn công.', 'kho', 'npc_truy_sat', 'Z'),
 NC('Z', 'Chuyến hải lộ có thể suôn sẻ hay đẫm máu. Ở cuối cùng, người nhận hàng bên Đông Doanh nhìn bạn, rồi nhìn đoàn thuyền.', None, 'Z1', ra_ngoai(8, 'biển')),
 LC('Z1', 'Người nhận nói: "Mạc Phủ đã biết có người hộ tống. Nếu anh cho tôi tên người thuê, anh sẽ có chỗ đứng ở Đông Doanh."', [
     ('Nói tên Chưởng Hải Quan', [da('ban_ten_nguoi_thue_cho_dong_doanh', 'bạn đã bán tên người thuê cho Mạc Phủ'), qh(MACPHU, 3), qh(TL, 0, 3)], 'END'),
     ('Từ chối', [da('tu_choi_ban_ten_nguoi_thue', ''), qh(TL, 2)], 'END'),
     ('Bịa một cái tên giả', [da('bia_ten_gia_cho_dong_doanh', ''), qh(TL, 0, 1)], 'END')], None, ra_ngoai(8, 'biển')),
 S('END', 'ket_thuc', 'Hải lộ Đông vẫn chưa yên, nhưng trên mặt biển, người ta đã bắt đầu nhắc tới một cái tên.', None),
]
chain('VT-C0-03-03', 'Hải lộ Đông của Hội Đồng Thành Bang Vân Thủy', 'chi_ngoai', [10, 15], 'nho_va', 'Hải lộ giữa Vân Thủy và Đông Doanh bị cướp; Hội Đồng không dám dùng Thủy Quân nên thuê người ngoài hộ tống.', BASE, steps, [qh(TL, 1), bac(2.0), tin('Một bí mật hải lộ')], 'Mạc Phủ và hải tặc đều để mắt tới đoàn thuyền.', 'Nối căng thẳng Vân Thủy và Đông Doanh (doc 01).', 0.03)

# ==================================================================================================
# 04  KHO BẠC THIẾU MỘT NGĂN (thành viên, nấc 8-12)
# ==================================================================================================
steps = [
 NC('A1', 'Tổng Quản Kho Bạc phát hiện quỹ dự trữ đại kiếp hụt một ngăn lớn. Ông không dám báo Hội Trưởng vì nghi người trong Hội Đồng. Ông nhờ bạn lần xem.', KB, 'A2', noi('Kho bạc Kim Lăng', 'NODE_08')),
 NC('A2', 'Một Pháp Quan Thương Pháp cho bạn xem một chuỗi giao dịch lạ. Dấu vết dẫn tới một công ty bình phong của một Đại Thương Gia Ủy Viên.', PQ, 'A3', noi('Tòa Thương Pháp', 'NODE_08')),
 LC('A3', 'Bạn làm gì tiếp?', [
     ('Báo Tổng Quản Kho Bạc, theo con đường chính thức', [da('bao_kho_bac_theo_duong_chinh_thuc', '')], 'B1'),
     ('Tự đối chất Đại Thương Gia Ủy Viên', [da('doi_chat_dai_thuong_gia', '')], 'C1'),
     ('Dùng chuyện này tống tiền', [da('tong_tien_dai_thuong_gia', 'bạn đã tống tiền một vị ủy viên')], 'D1')], PQ, noi('Tòa Thương Pháp', 'NODE_08')),
 NC('B1', 'Tổng Quản Kho Bạc lặng đi: Đại Thương Gia Ủy Viên đó có quyền lực lớn; ông không chắc Hội Trưởng sẽ đứng về phía ông.', KB, 'B2', noi('Kho bạc Kim Lăng', 'NODE_08')),
 LC('B2', 'Hội Trưởng triệu tập họp kín. Bạn làm chứng thế nào?', [
     ('Làm chứng đầy đủ', [da('lam_chung_dung_ve_kho_bac', ''), qh(TL, 2), ke_vi(DTG, 'bị bãi')], 'END'),
     ('Làm chứng nhưng giấu bớt chi tiết liên quan đến người ủng hộ ông', [da('giau_bot_chi_tiet_kho_bac', ''), qh(TL, 1)], 'END')], HT, noi('Kim Lăng Đô Thành', 'NODE_08')),
 DV('C1', 'Tới nhà riêng của Đại Thương Gia Ủy Viên.', ra_ngoai(4, 'đô thị'), 'C2'),
 CD('C2', 'Thân binh của ông bảo vệ nhà.', 'kho', 'npc_truy_sat', 'C3'),
 LC('C3', 'Ông thú nhận mình lấy tiền để mua lương thực dự trữ riêng vì sợ đại kiếp. Bạn làm gì?', [
     ('Báo Hội Trưởng', [da('bao_hoi_truong_ve_tham_o', ''), qh(TL, 2)], 'END'),
     ('Giữ kín với điều kiện ông trả lại', [da('giu_kin_neu_tra_lai', ''), qh(TL, 1)], 'END'),
     ('Cùng ông chia lương thực', [da('chia_luong_thuc_tham_o', 'bạn đã cùng chia phần quỹ đại kiếp bị tham'), qh(TL, 0, 2), nl('duoc_lieu', 3, 2)], 'END')], None, ra_ngoai(4, 'đô thị')),
 DV('D1', 'Hẹn gặp Đại Thương Gia Ủy Viên ở nơi kín.', ra_ngoai(4, 'đô thị'), 'D2'),
 LC('D2', 'Ông ta đồng ý trả, nhưng đòi bạn giữ im vĩnh viễn.', [
     ('Nhận tiền và giữ im', [da('nhan_tien_giu_im', ''), bac(2.0), qh(TL, 0, 2)], 'END'),
     ('Từ chối giữa chừng, quay sang báo', [da('quay_sang_bao_sau_khi_tong_tien', ''), qh(TL, 1)], 'END')], None, ra_ngoai(4, 'đô thị')),
 S('END', 'ket_thuc', 'Quỹ dự trữ đại kiếp có thể được lấp lại, hoặc đã trôi theo những cái tên mà cả thành chỉ dám nói nhỏ.', None),
]
chain('VT-C0-03-04', 'Kho bạc thiếu một ngăn của Hội Đồng Thành Bang Vân Thủy', 'chi_thanh_vien', [8, 12], 'thanh_tru', 'Quỹ dự trữ đại kiếp hụt một ngăn lớn; dấu vết dẫn tới người trong Hội Đồng.', BASE, steps, [qh(TL, 1), vv('thuc_hai', 0.006)], '', 'Chuỗi nội bộ cấp giữa: tham ô trong hội đồng thương gia.', 0.03)

# ==================================================================================================
# 05  MƯỜI HAI THÀNH BANG (thành viên, đỉnh cao, nấc 14-16)
# ==================================================================================================
steps = [
 NC('A1', 'Hội Trưởng triệu mười hai Thành Chủ tới Kim Lăng Đô Thành. Có người đề nghị chia lại lợi nhuận đại kiếp; có người muốn tách khỏi liên minh để tự bán cho phe thắng. Hội Trưởng gọi bạn, người mạnh nhất trong số có tiếng nói: "Ta cần ai đó khiến mười hai người này không giết nhau."', HT, 'A2', noi('Kim Lăng Đô Thành', 'NODE_08')),
 NC('A2', 'Tổng Đốc Thủy Quân Thiết Hạm nói riêng với bạn: Thủy Quân chỉ nghe lệnh Hội Trưởng, nhưng nếu liên minh vỡ, ông sẽ giữ thủy quân cho thành bang nào có lợi nhất.', TD, 'A3', noi('Thủy Quân Thiết Hạm', 'NODE_12')),
 LC('A3', 'Bạn chọn đứng ở đâu?', [
     ('Bảo vệ Hội Trưởng và liên minh', [phe('trung_lap'), da('bao_ve_lien_minh_thanh_bang', '')], 'B1'),
     ('Ủng hộ các Thành Chủ muốn tách', [da('ung_ho_thanh_chu_tach', '')], 'C1'),
     ('Ủng hộ Tổng Đốc Thủy Quân nắm quyền', [da('ung_ho_tong_doc_thuy_quan', '')], 'D1')], None, noi('Kim Lăng Đô Thành', 'NODE_08')),
 CD('B1', 'Một nhóm Thành Chủ cực đoan cho người ám sát Hội Trưởng.', 'rat_kho', 'npc_truy_sat', 'B2', noi('Kim Lăng Đô Thành', 'NODE_08')),
 LC('B2', 'Hội Trưởng sống sót, đề nghị bạn thay mặt ông thương lượng với từng Thành Chủ.', [
     ('Nhận, đi từng thành bang', [da('thuong_luong_tung_thanh_bang', ''), qh(TL, 2)], 'Z'),
     ('Từ chối, để Hội Trưởng tự lo', [da('tu_choi_thuong_luong', '')], 'Z')], HT, noi('Kim Lăng Đô Thành', 'NODE_08')),
 DV('C1', 'Dẫn các Thành Chủ tách ra tới một thành bang xa.', ra_ngoai(8, 'đô thị'), 'C2'),
 CD('C2', 'Thủy Quân chặn đường, không cho thành bang nào tách.', 'rat_kho', 'npc_truy_sat', 'Z'),
 NC('D1', 'Tổng Đốc Thủy Quân hứa nếu bạn ủng hộ ông, Vân Thủy sẽ có một đội thủy quân mạnh, nhưng Hội Đồng sẽ không còn là cộng hòa thương hội nữa.', TD, 'D2', noi('Thủy Quân Thiết Hạm', 'NODE_12')),
 LC('D2', 'Bạn làm gì?', [
     ('Ủng hộ đảo chính quân sự', [da('ung_ho_dao_chinh_quan_su', 'bạn đã ủng hộ thủy quân nắm quyền ở Vân Thủy'), ke_vi(HT, 'bị phế')], 'Z'),
     ('Rút lại lời ủng hộ', [da('rut_loi_ung_ho_dao_chinh', '')], 'Z')], TD, noi('Thủy Quân Thiết Hạm', 'NODE_12')),
 NC('Z', 'Tiếng chuông Kim Lăng vang lên giữa trưa, báo một phiên họp bất thường.', None, 'Z1', noi('Kim Lăng Đô Thành', 'NODE_08')),
 LC('Z1', 'Mười hai Thành Chủ chờ bạn nói. Kết cục nào?', [
     ('Giữ liên minh, tăng quyền Hội Trưởng', [da('giu_lien_minh_tang_quyen_hoi_truong', ''), ke_vi(HT, 'được tăng quyền'), qh(TL, 2)], 'END'),
     ('Cho phép các thành bang tách riêng', [{'loai': 'tach_the_luc', 'the_luc': TL, 'phan': 'các thành bang tự trị'}, da('cho_phep_thanh_bang_tach', 'bạn đã chia Vân Thủy thành các thành bang tự trị'), qh(TL, 0, 2)], 'END'),
     ('Để Tổng Đốc Thủy Quân thành người đứng đầu', [da('de_tong_doc_lam_chu', ''), ke_vi(HT, 'đổi người'), ke_vi(TD, 'lên đứng đầu'), qh(TL, 0, 1)], 'END')], HT, noi('Kim Lăng Đô Thành', 'NODE_08')),
 S('END', 'ket_thuc', 'Kim Lăng đã yên, hoặc chưa. Liên minh 12 thành bang có thể còn nguyên hoặc đã thành một mảnh gương vỡ.', None),
]
chain('VT-C0-03-05', 'Mười hai thành bang của Hội Đồng Thành Bang Vân Thủy', 'chi_thanh_vien', [14, 16], 'dinh_cao', 'Mười hai Thành Chủ tranh nhau chia lợi nhuận đại kiếp; liên minh sắp vỡ, và Thủy Quân giữ thế quyết định.', BASE, steps, [qh(TL, 2), vv('thuc_hai', 0.012), {'loai': 'hoc_cong_thuc', 'id': 'CT-R042'}],
      'Liên minh vỡ có thể kéo Vân Thủy vào nội chiến.', 'Đỉnh cao; thưởng tach_the_luc (Vân Thủy thành các thành bang tự trị).', 0.012)

# ==================================================================================================
# 06  BỮA TIỆC CỦA ĐẠI THƯƠNG GIA (bất kỳ, nấc 4-8, nhân văn / giá trị)
# ==================================================================================================
steps = [
 NC('A1', 'Một Đại Thương Gia Ủy Viên mở tiệc từ thiện lớn nhất mùa ở Vạn Bảo Thương Hội Tổng Đàn để quyên bạc cứu đói. Bạn được mời vì một việc đã làm. Trong tiệc, một bồi bàn (người lớn) nhìn bạn, tay run run bưng khay.', DTG, 'A2', noi('Vạn Bảo Thương Hội Tổng Đàn', 'NODE_10')),
 NC('A2', 'Giữa tiệc, một chiếc vòng ngọc của một phu nhân biến mất. Mọi người chỉ vào bồi bàn: "Chỉ có anh ta đi lại đây."', None, 'A3', noi('Vạn Bảo Thương Hội Tổng Đàn', 'NODE_10')),
 LC('A3', 'Bạn thấy chiếc vòng rơi sau một chiếc bàn, nhưng không ai biết. Bạn làm gì?', [
     ('Lặng lẽ nhặt, đưa cho chủ tiệc để cứu bồi bàn', [da('nhat_vong_cuu_boi_ban', ''), qh(TL, 1)], 'B1'),
     ('Nói to chuyện tìm thấy, làm mất mặt người chủ tiệc', [da('noi_to_ve_vong_ngoc', ''), qh(TL, 0, 1)], 'B1'),
     ('Làm ngơ', [da('lam_ngo_boi_ban_bi_oan', 'bạn đã làm ngơ khi một bồi bàn bị oan')], 'END')], DTG, noi('Vạn Bảo Thương Hội Tổng Đàn', 'NODE_10')),
 NC('B1', 'Bồi bàn nhìn bạn rất lâu, mắt đỏ: "Nhà tôi có mẹ già đang ốm. Nếu mất việc này, tôi không biết làm sao." Ông chủ tiệc nhìn bạn khác đi.', None, 'B2', noi('Vạn Bảo Thương Hội Tổng Đàn', 'NODE_10')),
 LC('B2', 'Bạn có thể giúp bồi bàn thêm một việc nữa.', [
     ('Đưa ít bạc giúp mẹ ông', [da('giup_bac_cho_boi_ban', ''), hoi('tam_luc', 0.3)], 'END'),
     ('Xin chủ tiệc nhận ông làm việc lâu dài', [da('xin_viec_cho_boi_ban', ''), qh(TL, 1)], 'END'),
     ('Chỉ nhìn rồi rời đi', [da('nhin_boi_ban_roi_di', '')], 'END')], None, noi('Vạn Bảo Thương Hội Tổng Đàn', 'NODE_10')),
 S('END', 'ket_thuc', 'Bữa tiệc quyên được rất nhiều bạc. Nhưng sau đó bạn nhớ rõ nhất chỉ một ánh mắt của người bưng khay.', None),
]
chain('VT-C0-03-06', 'Bữa tiệc của Đại Thương Gia ở Hội Đồng Thành Bang Vân Thủy', 'bat_ky', [4, 8], 'nhan_van', 'Bữa tiệc từ thiện của giới thương gia; một bồi bàn bị đổ oan vì chiếc vòng biến mất.', BASE, steps, [vv('tam_luc', 0.005), hoi('the_luc', 0.2)], '', 'Chuỗi nhân văn cấp thấp phản ánh khoảng cách giàu nghèo ở Vân Thủy.', 0.04)

lib.luu('C0-03')
