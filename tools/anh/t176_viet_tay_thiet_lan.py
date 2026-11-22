# -*- coding: utf-8 -*-
"""t176: CHUỖI VIẾT TAY cho Vương Đình Đại Hãn (Thiết Lân, C0-04): 6 chuỗi riêng, nhánh rẽ thật. Liên minh bộ lạc bầu Đại Hãn, Hội Đồng Tù Trưởng, Lang Đồ Đằng Tế Ty;
toàn dân là chiến binh, thuần phản Tu Chân, nhưng thiếu lương thảo và dễ bị mua chuộc từng bộ lạc (doc 17); Khuyết Môn chiến sự mùa đông, Thiên Lang Minh nam hạ khi cạn lương (doc 01).
Dùng t172lib_viet_tay; chức vụ, không tên người."""
import t172lib_viet_tay as lib
lib.TL = 'C0-04'
from t172lib_viet_tay import *
TL = 'C0-04'
CHAINS = lib.CHAINS
TLM, TMH, MTD, KLH, HHK, DCH, CYV2, NSO, SADA, TSON = 'C1-06', 'C2-11', 'C2-12', 'C3-20', 'C3-19', 'C0-02', 'C0-01', 'C0-03', 'C0-05', 'C0-06'
# Thiên Lang Minh, Thiết Mộc Hãn Tộc, Ma Thần Trảo Điện, Khắc Liệt Huyết Lang Tộc, Hãn Hải Kỵ Đao Lũy, Triều Đình Đại Dực, Huyền Ảnh Vệ, Hội Đồng Thành Bang Vân Thủy, Sa Hoàng Minh Chủ Phủ, Viện Tăng Già Tuyết Sơn
DH, TH, HH, DTT, CT, TTT, DTK, HV, TPT, DSC = 'Đại Hãn', 'Tả Hiền Vương', 'Hữu Hiền Vương', 'Đại Tế Ty Lang Đồ Đằng', 'Chủ Tịch Hội Đồng Tù Trưởng', 'Tù Trưởng Thị Tộc', 'Đại Tướng Kỵ Binh', 'Hãn Vệ Thống Lĩnh', 'Thiên Phu Trưởng', 'Dũng Sĩ Cự Cốt'
BASE = ['the_luc_con_ton_tai', 'chuc_vu_con_nguoi:' + DH, 'chuc_vu_con_nguoi:' + TH, 'chuc_vu_con_nguoi:' + HH, 'chuc_vu_con_nguoi:' + DTT]

# ==================================================================================================
# 01  ĐẠI HỘI BẦU ĐẠI HÃN (thành viên, nấc 10-16)
# ==================================================================================================
steps = [
 NC('A1', 'Đại Hãn đã già và yếu, không cưỡi ngựa nổi. Các bộ lạc về Long Thành Thảo Nguyên dự Đại Hội bầu người kế vị. Hãn Vệ Thống Lĩnh đón bạn ở cổng doanh trại: "Mỗi người cầm ngựa đến đây đều có tiếng nói. Nhưng người mạnh nhất thì có thêm tiếng nói của thanh đao."', HV, 'A2', noi('Long Thành Thảo Nguyên', 'NODE_14')),
 NC('A2', 'Ba ứng viên: Tả Hiền Vương, chủ chiến, muốn đánh xuống Khuyết Môn; Hữu Hiền Vương, thận trọng, muốn giữ lương thảo và lập liên minh; Đại Tế Ty Lang Đồ Đằng, kẻ cầm thần quyền, nói chỉ mình mới nghe được Lang Thần.', CT, 'A3', noi('Long Thành Thảo Nguyên', 'NODE_14')),
 LC('A3', 'Bạn chọn đi cùng ai trong những ngày Đại Hội?', [
     ('Đi cùng Tả Hiền Vương', [da('di_cung_ta_hien_vuong', '')], 'B1'),
     ('Đi cùng Hữu Hiền Vương', [da('di_cung_huu_hien_vuong', '')], 'C1'),
     ('Đi cùng Đại Tế Ty Lang Đồ Đằng', [da('di_cung_dai_te_ty', '')], 'D1'),
     ('Không theo ai, đi nghe từng bộ lạc', [da('nghe_tung_bo_lac_truoc_khi_chon', '')], 'E1')], CT, noi('Long Thành Thảo Nguyên', 'NODE_14')),
 # B: Tả Hiền Vương, chủ chiến
 NC('B1', 'Tả Hiền Vương nhờ bạn dẫn một đội dũng sĩ đi trước thăm dò Khuyết Môn: nếu thấy yếu, đó là lý do để Đại Hội chọn ông.', TH, 'B2', noi('Hắc Nham Trấn', 'NODE_15')),
 DV('B2', 'Tới ranh Khuyết Môn.', ra_ngoai(8, 'thảo nguyên'), 'B3'),
 CD('B3', 'Lính tuần biên giới Đại Dực và kỵ binh Thiết Lân chạm trán.', 'kho', 'npc_truy_sat', 'B4'),
 LC('B4', 'Bạn thấy biên giới Đại Dực thật sự đang yếu, nhưng một trận đánh lúc này sẽ kéo cả hai nước vào chiến tranh. Bạn báo lại thế nào?', [
     ('Báo đúng: biên giới đang yếu', [da('bao_dung_bien_gioi_yeu', ''), qh(TL, 1), qh(DCH, 0, 1)], 'Z'),
     ('Báo giảm: biên giới còn mạnh', [da('bao_giam_suc_manh_bien_gioi', ''), qh(TL, 0, 1)], 'Z'),
     ('Tự quyết không báo, giữ kín', [da('giu_kin_tinh_hinh_bien_gioi', '')], 'Z')], TH, ra_ngoai(8, 'thảo nguyên')),
 # C: Hữu Hiền Vương, chủ hòa
 NC('C1', 'Hữu Hiền Vương nhờ bạn đi gặp một đoàn thương nhân Vân Thủy trên đường về Hắc Nham Trấn để bàn mua lương thảo trước mùa đông.', HH, 'C2', noi('Hắc Nham Trấn', 'NODE_15')),
 DV('C2', 'Đón đoàn thương nhân ở rìa thảo nguyên.', ra_ngoai(6, 'thảo nguyên'), 'C3'),
 CD('C3', 'Mã tặc của một bộ lạc khác cướp đoàn thương nhân.', 'kho', 'npc_truy_sat', 'C4'),
 LC('C4', 'Thương nhân đòi một đảm bảo: Hội Đồng phải cam kết không cướp đường tơ lụa. Bạn làm gì?', [
     ('Thay mặt Hữu Hiền Vương cam kết', [da('cam_ket_khong_cuop_duong_to_lua', ''), qh(NSO, 3), qh(TL, 1)], 'Z'),
     ('Chỉ chuyển lời, không cam kết', [da('chi_chuyen_loi_thuong_nhan', ''), qh(NSO, 1)], 'Z'),
     ('Bắt thương nhân làm con tin để ép giá', [da('bat_thuong_nhan_lam_con_tin', 'bạn đã bắt thương nhân làm con tin'), qh(NSO, 0, 3), qh(TL, 0, 1)], 'Z')], HH, ra_ngoai(6, 'thảo nguyên')),
 # D: Đại Tế Ty
 NC('D1', 'Đại Tế Ty Lang Đồ Đằng đưa bạn vào Lang Đồ Đằng Thần Điện, nơi một con sói trắng được thờ suốt trăm năm. "Lang Thần đã chọn", ông nói. Nhưng bạn thấy bàn tay ông run.', DTT, 'D2', noi('Lang Đồ Đằng Thần Điện', 'NODE_17')),
 LC('D2', 'Bạn có tin lời "Lang Thần đã chọn" không?', [
     ('Tin, nhập vào nghi lễ', [da('tin_lang_than_da_chon', ''), qh(TL, 1)], 'D3'),
     ('Nghi ngờ, âm thầm điều tra', [da('nghi_ngo_lang_than', '')], 'D3')], DTT, noi('Lang Đồ Đằng Thần Điện', 'NODE_17')),
 CD('D3', 'Đêm làm lễ, một nhóm người bịt mặt xông vào thần điện.', 'kho', 'npc_truy_sat', 'D4', noi('Lang Đồ Đằng Thần Điện', 'NODE_17')),
 LC('D4', 'Kẻ bịt mặt khai: Đại Tế Ty đã nhận vàng từ một kẻ lạ ngoài thảo nguyên. Bạn làm gì?', [
     ('Báo Hãn Vệ Thống Lĩnh', [da('bao_dai_te_ty_nhan_vang', ''), qh(TL, 2), ke_vi(DTT, 'bị truy xét')], 'Z'),
     ('Giữ kín, dùng làm đòn bẩy', [da('giu_kin_dai_te_ty_nhan_vang', ''), tin('Đại Tế Ty nhận vàng từ người lạ')], 'Z'),
     ('Đối chất thẳng Đại Tế Ty', [da('doi_chat_dai_te_ty', ''), pk('kho')], 'Z')]),
 # E: nghe từng bộ lạc
 DV('E1', 'Đi qua các bộ lạc trên thảo nguyên.', ra_ngoai(10, 'thảo nguyên'), 'E2'),
 LC('E2', 'Một Tù Trưởng Thị Tộc nghèo xin bạn: "Chúng tôi sẽ bỏ phiếu cho ai cho chúng tôi lương thực qua mùa đông."', [
     ('Hứa giúp lương thực', [da('hua_luong_thuc_cho_bo_lac', ''), qh(TL, 1)], 'Z'),
     ('Nói bạn không mua phiếu', [da('khong_mua_phieu_bo_lac', ''), qh(TL, 2)], 'Z'),
     ('Dạy ông cách đòi cả ba phe cùng trả giá', [da('day_bo_lac_doi_gia_ca_ba_phe', ''), qh(TL, 0, 1)], 'Z')], TTT, ra_ngoai(10, 'thảo nguyên')),
 NC('Z', 'Đại Hội bước vào ngày cuối. Hàng ngàn kỵ binh dừng ngựa, nhìn về phía lều trung tâm.', None, 'Z1', noi('Long Thành Thảo Nguyên', 'NODE_14')),
 LC('Z1', 'Mỗi tiếng nói quan trọng, và tiếng nói của người mạnh nhất nặng nhất. Bạn ủng hộ ai làm Đại Hãn?', [
     ('Tả Hiền Vương', [da('ung_ho_ta_hien_vuong_lam_dai_han', ''), ke_vi(DH, 'Tả Hiền Vương lên'), phe('phan_thien'), qh(TL, 1), qh(DCH, 0, 2)], 'END'),
     ('Hữu Hiền Vương', [da('ung_ho_huu_hien_vuong_lam_dai_han', ''), ke_vi(DH, 'Hữu Hiền Vương lên'), qh(TL, 1), qh(NSO, 2)], 'END'),
     ('Đại Tế Ty Lang Đồ Đằng', [da('ung_ho_dai_te_ty_lam_dai_han', ''), ke_vi(DH, 'Đại Tế Ty lên'), qh(TL, 0, 1)], 'END'),
     ('Không ai: đề nghị Hội Đồng Tù Trưởng cầm quyền thay', [da('de_nghi_hoi_dong_cam_quyen', ''), ke_vi(DH, 'bỏ trống, Hội Đồng Tù Trưởng nhiếp'), qh(TL, 1)], 'END')], CT, noi('Long Thành Thảo Nguyên', 'NODE_14')),
 S('END', 'ket_thuc', 'Tiếng sừng trâu vang lên hết lượt này đến lượt khác. Thảo nguyên đã có một người nắm cờ, hoặc đang đợi một người khác.', None),
]
chain('VT-C0-04-01', 'Đại Hội bầu Đại Hãn của Vương Đình Thiết Lân', 'chi_thanh_vien', [10, 16], 'chia_phe', 'Đại Hãn già yếu; các bộ lạc về bầu người kế vị. Một người mạnh như bạn có tiếng nói nặng giữa ba ứng viên.', BASE, steps, [qh(TL, 1), vv('thuc_hai', 0.01), ch(8)],
      'Kế vị có thể kéo cả Thiết Lân vào chiến tranh hoặc hòa hoãn.', 'Nối doc 01 (bầu cử Đại Hãn, tranh giành kế vị Khả Hãn) và doc 17 (Khả Hãn quyết chống Tu Chân, dễ bị mua chuộc từng bộ lạc).', 0.02)

# ==================================================================================================
# 02  LƯƠNG THẢO MÙA ĐÔNG (bất kỳ, nấc 6-11)
# ==================================================================================================
steps = [
 NC('A1', 'Mùa đông đến sớm; cỏ trên thảo nguyên không đủ cho ngựa, lương thực không đủ cho người. Một Tù Trưởng Thị Tộc ở Hắc Nham Trấn cầu xin bạn: "Nếu không có lương, chúng tôi sẽ buộc phải cướp để sống."', TTT, 'A2', noi('Hắc Nham Trấn', 'NODE_15')),
 NC('A2', 'Hãn Vệ Thống Lĩnh cho biết Vương Đình cũng không còn nhiều dự trữ; và Thiên Lang Minh đang tập hợp nam hạ như mọi năm khi cạn lương.', HV, 'A3', noi('Long Thành Thảo Nguyên', 'NODE_14')),
 LC('A3', 'Bạn muốn lấy lương từ đâu?', [
     ('Mua từ thương nhân Vân Thủy', [da('mua_luong_van_thuy', ''), qh(NSO, 2)], 'B1'),
     ('Cướp kho lương gần Khuyết Môn của Đại Dực', [da('cuop_kho_luong_khuyet_mon', 'bạn đã cướp kho lương của dân Đại Dực'), qh(DCH, 0, 3)], 'C1'),
     ('Chia dự trữ từ những bộ lạc còn dư', [da('chia_du_tru_giua_bo_lac', ''), qh(TL, 1)], 'D1')], TTT, noi('Hắc Nham Trấn', 'NODE_15')),
 DV('B1', 'Đón đoàn thương nhân Vân Thủy ở ranh giới thảo nguyên.', ra_ngoai(6, 'thảo nguyên'), 'B2'),
 LC('B2', 'Thương nhân báo giá gấp ba lần thường lệ. Bạn mặc cả thế nào?', [
     ('Trả giá cao để kịp mùa đông', [da('tra_gia_cao_mua_luong', ''), bac(0.0)], 'Z'),
     ('Đe dọa để ép giá', [da('de_doa_thuong_nhan_ep_gia', ''), qh(NSO, 0, 2)], 'Z'),
     ('Bán lại tin tức để đổi lấy lương', [da('doi_tin_lay_luong', ''), tin('Tin tức đổi lấy lương thực')], 'Z')], None, ra_ngoai(6, 'thảo nguyên')),
 DV('C1', 'Tới kho lương gần Khuyết Môn.', ra_ngoai(8, 'đồng bằng'), 'C2'),
 CD('C2', 'Binh lính Đại Dực bảo vệ kho.', 'kho', 'npc_truy_sat', 'C3'),
 LC('C3', 'Trong kho có cả dân thường đang trú. Bạn làm gì?', [
     ('Lấy lương, để dân yên', [da('lay_luong_de_dan_yen', ''), qh(DCH, 0, 2)], 'Z'),
     ('Lấy cả lương lẫn đồ của dân', [da('cuop_ca_do_cua_dan', 'bạn đã cướp đồ của dân thường'), qh(DCH, 0, 4), bac(1.0)], 'Z'),
     ('Bỏ không lấy, đi tìm cách khác', [da('bo_kho_luong_vi_dan', ''), qh(TL, 0, 0)], 'B1')], None, ra_ngoai(8, 'đồng bằng')),
 NC('D1', 'Bạn đi từng lều, từng bộ lạc, xin họ chia bớt dự trữ. Nhiều người im lặng; có người nhìn bạn đầy giận.', TTT, 'D2', ra_ngoai(8, 'thảo nguyên')),
 LC('D2', 'Một bộ lạc giàu đồng ý chia nếu bạn bảo đảm họ không bị cướp lại.', [
     ('Bảo đảm bằng danh dự', [da('bao_dam_cho_bo_lac_giau', ''), qh(TL, 2)], 'Z'),
     ('Ép họ chia bằng vũ lực', [da('ep_chia_luong_bang_vu_luc', 'bạn đã ép một bộ lạc chia lương'), qh(TL, 0, 2)], 'Z')], TTT, ra_ngoai(8, 'thảo nguyên')),
 NC('Z', 'Đoàn xe lương về đến Hắc Nham Trấn khi tuyết bắt đầu rơi dày.', TTT, 'END', noi('Hắc Nham Trấn', 'NODE_15')),
 S('END', 'ket_thuc', 'Mùa đông sẽ dài, nhưng một số bộ lạc sẽ còn nhớ ai đã mang lương đến, theo cách nào.', None),
]
chain('VT-C0-04-02', 'Lương thảo mùa đông của Vương Đình Thiết Lân', 'bat_ky', [6, 11], 'dan_sinh', 'Mùa đông đến sớm; các bộ lạc đói. Mua, cướp hay chia dự trữ đều có giá.', BASE, steps, [qh(TL, 1), vv('khi_huyet', 0.006)], '', 'Nối doc 01 (Thiên Lang Minh nam hạ khi thảo nguyên cạn lương).', 0.04)

# ==================================================================================================
# 03  TRO CỐT CHIẾN HỮU (bất kỳ, nấc 3-8, nhân văn)
# ==================================================================================================
steps = [
 NC('A1', 'Một Kỵ Binh Thiết Lân đã có tuổi ngồi cạnh đống lửa, trước mặt là một chiếc hộp gỗ nhỏ đựng tro: tro cốt người đồng đội cưỡi chung ngựa suốt hai mươi năm. Ông muốn đưa tro về thảo nguyên quê hương nhưng chân đã yếu.', 'Kỵ Binh Thiết Lân', 'A2', noi('Hắc Nham Trấn', 'NODE_15')),
 DV('A2', 'Cùng ông băng qua thảo nguyên, tới ngọn đồi nơi đồng đội muốn được rải tro.', ra_ngoai(6, 'thảo nguyên'), 'A3'),
 CD('A3', 'Một bầy sói đói xuất hiện giữa đường.', 'vua', 'yeu_thu', 'A4'),
 NC('A4', 'Trên đường, ông kể về người đồng đội: người đầu tiên dạy ông cưỡi ngựa, người từng cõng ông qua một trận đánh mùa đông.', 'Kỵ Binh Thiết Lân', 'A5', ra_ngoai(6, 'thảo nguyên')),
 LC('A5', 'Đến ngọn đồi, ông đưa bạn hộp gỗ: "Cậu rải giúp tôi nhé? Tay tôi không còn vững."', [
     ('Rải tro cùng ông', [da('rai_tro_cung_nguoi_gia', ''), hoi('tam_luc', 0.4)], 'A6'),
     ('Nhận hộp, để ông đứng nhìn', [da('rai_tro_thay_nguoi_gia', ''), buff('tam_luc', 0.06, 3)], 'A6'),
     ('Nói ông tự làm', [da('de_nguoi_gia_tu_rai_tro', '')], 'A6')], 'Kỵ Binh Thiết Lân', ra_ngoai(6, 'thảo nguyên')),
 NC('A6', 'Gió thảo nguyên cuốn tro bay xa. Người lính già chắp tay, nhìn theo rất lâu, rồi quay sang bạn: "Cảm ơn. Tôi có thể chết yên rồi."', 'Kỵ Binh Thiết Lân', 'END', ra_ngoai(6, 'thảo nguyên')),
 S('END', 'ket_thuc', 'Không phần thưởng nào lớn bằng tiếng gió trên đồi hôm ấy.', None),
]
chain('VT-C0-04-03', 'Tro cốt chiến hữu của Vương Đình Thiết Lân', 'bat_ky', [3, 8], 'nhan_van', 'Một kỵ binh già nhờ đưa tro cốt đồng đội về quê hương trên thảo nguyên.', BASE, steps, [vv('tam_luc', 0.006), hoi('the_luc', 0.2)], '', 'Chuỗi nhân văn cấp thấp; không có kẻ ác.', 0.04)

# ==================================================================================================
# 04  VÀNG CỦA KẺ LẠ (người ngoài, nấc 10-15)
# ==================================================================================================
steps = [
 NC('A1', 'Hãn Vệ Thống Lĩnh tìm một người ngoài đủ mạnh, không thuộc bộ lạc nào: có kẻ lạ đang đem vàng đến mua chuộc các Tù Trưởng Thị Tộc. Ông cần ai đó lần ra nguồn.', HV, 'A2', noi('Long Thành Thảo Nguyên', 'NODE_14')),
 DV('A2', 'Theo dấu người đưa vàng tới một lều lạ ở ranh thảo nguyên.', ra_ngoai(8, 'thảo nguyên'), 'A3'),
 CD('A3', 'Hộ vệ của kẻ đưa vàng chống cự.', 'kho', 'npc_truy_sat', 'A4'),
 LC('A4', 'Kẻ đưa vàng cho biết mình thuộc Ma Thần Trảo Điện, làm việc cho "những người đứng sau". Hắn đề nghị bạn nhận một phần vàng và làm ngơ. Bạn làm gì?', [
     ('Nhận vàng và làm ngơ', [da('nhan_vang_ma_than_trao_dien', 'bạn đã nhận vàng mua chuộc của Ma Thần Trảo Điện'), bac(3.0), qh(MTD, 3), qh(TL, 0, 3)], 'Z'),
     ('Từ chối và bắt hắn', [da('bat_ke_dua_vang', ''), qh(TL, 2), qh(MTD, 0, 2)], 'B1'),
     ('Giả nhận để theo hắn về tận nguồn', [da('gia_nhan_vang_de_lan_theo', ''), qh(MTD, 0, 0)], 'C1')], HV, ra_ngoai(8, 'thảo nguyên')),
 NC('B1', 'Kẻ bị bắt giữ im lặng; chỉ khi bạn dọa mới khai tên một Tù Trưởng Thị Tộc đã nhận vàng.', None, 'B2', ra_ngoai(8, 'thảo nguyên')),
 LC('B2', 'Tù Trưởng ấy đã nhận vàng vì bộ lạc ông sắp chết đói. Bạn làm gì?', [
     ('Báo Hãn Vệ Thống Lĩnh', [da('bao_tu_truong_nhan_vang', ''), qh(TL, 2)], 'Z'),
     ('Giữ kín, ép ông trả lại vàng và đổi lấy lương thực', [da('ep_tra_vang_doi_luong', ''), qh(TL, 1)], 'Z')], None, ra_ngoai(8, 'thảo nguyên')),
 DV('C1', 'Theo hắn tới cứ điểm của Ma Thần Trảo Điện ở ngoài ranh.', ra_ngoai(10, 'núi'), 'C2'),
 CD('C2', 'Cứ điểm có thủ lĩnh cao thủ canh gác.', 'rat_kho', 'npc_truy_sat', 'C3'),
 LC('C3', 'Bạn tìm thấy sổ ghi những người đã nhận vàng ở Thiết Lân. Bạn làm gì?', [
     ('Đem về giao Hãn Vệ Thống Lĩnh', [da('giao_so_nguoi_nhan_vang', ''), qh(TL, 3), qh(MTD, 0, 3)], 'Z'),
     ('Tiêu hủy sổ để cứu những người đã nhận', [da('tieu_huy_so_nguoi_nhan_vang', ''), qh(MTD, 0, 1), qh(TL, 0, 0)], 'Z'),
     ('Bán sổ lại cho Ma Thần Trảo Điện', [da('ban_so_cho_ma_than', 'bạn đã bán sổ nhận vàng'), bac(2.0), qh(MTD, 3), qh(TL, 0, 3)], 'Z')], None, ra_ngoai(10, 'núi')),
 NC('Z', 'Vương Đình biết rõ hơn ai đang cố đục khoét lòng trung thành của thảo nguyên.', HV, 'END', noi('Long Thành Thảo Nguyên', 'NODE_14')),
 S('END', 'ket_thuc', 'Vàng chảy vào thảo nguyên như nước vào cát, rồi thấm đi, hoặc bị chặn lại bởi một người chẳng thuộc bộ lạc nào.', None),
]
chain('VT-C0-04-04', 'Vàng của kẻ lạ trên thảo nguyên Thiết Lân', 'chi_ngoai', [10, 15], 'nho_va', 'Có kẻ đem vàng mua chuộc từng Tù Trưởng; Hãn Vệ Thống Lĩnh tìm một người ngoài lần ra nguồn.', BASE, steps, [qh(TL, 1), tin('Một mạng lưới mua chuộc'), nl('khoang', 4, 2)], 'Ma Thần Trảo Điện không dễ buông tha người cản đường.', 'Nối doc 17 (Thiết Lân thuần phản Tu Chân nhưng dễ bị mua chuộc từng bộ lạc); Ma Thần Trảo Điện là tay sai hắc đạo ở Thiết Lân.', 0.03)

# ==================================================================================================
# 05  KỴ BINH XUỐNG NHẠN MÔN (thành viên, nấc 13-16)
# ==================================================================================================
steps = [
 NC('A1', 'Đại Tướng Kỵ Binh tập hợp hàng ngàn kỵ binh ở Long Thành. Khi cỏ cạn, họ xuống phía nam như mọi năm. Nhưng lần này có thêm tin đại kiếp, và người ta nói: nếu không cướp lương trước, thảo nguyên sẽ chết trước khi kẻ thù tới.', DTK, 'A2', noi('Long Thành Thảo Nguyên', 'NODE_14')),
 NC('A2', 'Ông giao bạn dẫn một cánh quân. "Không phải ai cũng hợp. Ngươi mạnh, nhưng điều ta cần là ngươi biết dừng đúng lúc."', DTK, 'A3', noi('Long Thành Thảo Nguyên', 'NODE_14')),
 DV('A3', 'Dẫn cánh quân tới ranh Khuyết Môn.', ra_ngoai(10, 'đồng bằng'), 'A4'),
 CD('A4', 'Biên quân Đại Dực đón đánh ở thung lũng.', 'rat_kho', 'npc_truy_sat', 'A5'),
 LC('A5', 'Thắng trận, các dũng sĩ muốn tràn vào làng gần đó để cướp lương và ngựa. Làng ấy không có lính.', [
     ('Cho cướp đồ quân, cấm đụng dân', [da('cuop_quan_nhu_khong_dung_dan', ''), qh(TL, 2), qh(DCH, 0, 2)], 'B1'),
     ('Cho cướp cả làng để thảo nguyên qua mùa đông', [da('cuop_ca_lang_khuyet_mon', 'bạn đã cho cướp cả một làng Đại Dực'), qh(TL, 3), qh(DCH, 0, 4), qh(CYV2, 0, 3)], 'B1'),
     ('Cấm cướp, rút quân', [da('cam_cuop_rut_quan', ''), qh(TL, 0, 2), qh(DCH, 1)], 'B1')], DTK, ra_ngoai(10, 'đồng bằng')),
 NC('B1', 'Đại Tướng Kỵ Binh gặp bạn riêng: "Ta chỉ hỏi một điều: ngươi có thấy những kẻ đứng sau trận đánh này không?"', DTK, 'B2', ra_ngoai(10, 'đồng bằng')),
 LC('B2', 'Bạn thấy dấu hiệu rằng một nhóm lạ đã dẫn kỵ binh Thiết Lân vào bẫy. Bạn làm gì?', [
     ('Báo Đại Tướng Kỵ Binh', [da('bao_dai_tuong_ve_bay', ''), qh(TL, 2)], 'Z'),
     ('Giữ kín, tự điều tra', [da('tu_dieu_tra_bay_khuyet_mon', ''), tin('Nhóm lạ dẫn kỵ binh vào bẫy')], 'Z')], DTK, ra_ngoai(10, 'đồng bằng')),
 NC('Z', 'Về đến Long Thành, tuyết đã phủ trắng thảo nguyên. Đại Hãn gọi từng người dẫn quân kể lại những gì họ đã làm.', DH, 'Z1', noi('Long Thành Thảo Nguyên', 'NODE_14')),
 LC('Z1', 'Đại Hãn hỏi bạn: Thiết Lân nên tiếp tục xuống Khuyết Môn mỗi năm, hay tìm đường khác?', [
     ('Tiếp tục như truyền thống', [da('chu_truong_tiep_tuc_xuong_khuyet_mon', ''), qh(TL, 1), qh(DCH, 0, 2)], 'END'),
     ('Giảm quân số, chỉ cướp quân nhu', [da('chu_truong_giam_cuop', ''), qh(TL, 1)], 'END'),
     ('Dừng hẳn, tìm đường buôn bán với Vân Thủy', [da('chu_truong_dung_cuop_buon_ban', ''), qh(TL, 0, 1), qh(NSO, 3)], 'END')], DH, noi('Long Thành Thảo Nguyên', 'NODE_14')),
 S('END', 'ket_thuc', 'Gió Khuyết Môn vẫn thổi, nhưng trong những lều trên thảo nguyên, chuyện mùa đông năm ấy đã thay đổi cách người ta nhìn kẻ thù.', None),
]
chain('VT-C0-04-05', 'Kỵ binh xuống Khuyết Môn của Vương Đình Thiết Lân', 'chi_thanh_vien', [13, 16], 'chien_tranh', 'Mùa đông, kỵ binh Thiết Lân xuống phía nam; bạn dẫn một cánh quân và phải quyết lúc nào dừng.', BASE, steps, [qh(TL, 1), vv('thuc_hai', 0.01), ch(8)],
      'Hành động có thể kéo hai nước vào chiến tranh.', 'Nối doc 01 (Khuyết Môn, thù địch Đại Dực - Thiết Lân).', 0.02)

# ==================================================================================================
# 06  LANG THẦN LÊN TIẾNG (thành viên đỉnh cao, nấc 16-18)
# ==================================================================================================
steps = [
 NC('A1', 'Đại Tế Ty Lang Đồ Đằng gọi bạn tới Lang Đồ Đằng Thần Điện giữa đêm đông. Con sói trắng được thờ trăm năm đang tru không dứt, và trên vách đá, những dấu vết lạ xuất hiện. "Lang Thần đã nói điều chưa từng nói," ông thì thầm.', DTT, 'A2', noi('Lang Đồ Đằng Thần Điện', 'NODE_17')),
 NC('A2', 'Ông kể: lời của Lang Thần giống hệt "mệnh lệnh" mà các nước khác nghe thấy. Và lần này, nó đòi Thiết Lân quy thuận.', DTT, 'A3', noi('Lang Đồ Đằng Thần Điện', 'NODE_17')),
 LC('A3', 'Bạn nghĩ gì về lời "Lang Thần"?', [
     ('Tin, đó là Lang Thần thật', [da('tin_loi_lang_than_quy_thuan', '')], 'B1'),
     ('Nghi ngờ, đó là thứ khác mạo danh', [da('nghi_loi_lang_than_mao_danh', '')], 'C1'),
     ('Hỏi thẳng Lang Thần', [da('hoi_thang_lang_than', '')], 'D1')], DTT, noi('Lang Đồ Đằng Thần Điện', 'NODE_17')),
 # B tin
 NC('B1', 'Đại Hãn nghe tin, nét mặt cứng lại: "Nếu Lang Thần nói thật, thảo nguyên sẽ cúi đầu. Nhưng ta thà chết trên lưng ngựa."', DH, 'B2', noi('Long Thành Thảo Nguyên', 'NODE_14')),
 LC('B2', 'Đại Hãn hỏi bạn có đứng về phía ông nếu ông từ chối.', [
     ('Đứng cùng Đại Hãn', [da('dung_cung_dai_han_chong_lang_than', ''), phe('phan_thien'), qh(TL, 2)], 'Z'),
     ('Khuyên ông nghe Lang Thần', [da('khuyen_dai_han_nghe_lang_than', ''), phe('theo_chi_thi'), qh(TL, 0, 1)], 'Z')], DH, noi('Long Thành Thảo Nguyên', 'NODE_14')),
 # C nghi ngờ
 DV('C1', 'Tìm nguồn của những dấu vết lạ ở sâu trong thần điện.', noi('Lang Đồ Đằng Thần Điện - tầng ngầm', 'NODE_17'), 'C2'),
 CD('C2', 'Một thứ không phải sói đang canh giữ nguồn.', 'rat_kho', 'yeu_thu', 'C3', noi('Lang Đồ Đằng Thần Điện - tầng ngầm', 'NODE_17')),
 LC('C3', 'Nguồn của lời "Lang Thần" là một vật lạ, không thuộc thế giới này. Bạn làm gì?', [
     ('Phá hủy vật lạ', [da('pha_vat_la_trong_than_dien', 'bạn đã phá hủy vật lạ trong Lang Đồ Đằng Thần Điện'), qh(TL, 2), vv('thuc_hai', 0.01)], 'Z'),
     ('Mang đi khỏi thần điện, giấu kín', [da('mang_vat_la_di', ''), tin('Vật lạ trong Lang Đồ Đằng Thần Điện')], 'Z'),
     ('Để nguyên, báo Đại Tế Ty', [da('bao_dai_te_ty_ve_vat_la', ''), qh(TL, 1)], 'Z')]),
 # D hỏi thẳng
 NC('D1', 'Bạn đứng trước con sói trắng. Nó nhìn bạn, ánh mắt vừa như loài vật vừa như thứ gì xa xôi hơn. Giọng nói vang lên trong đầu: "Ngươi mạnh. Hãy giúp ta mở đường."', None, 'D2', noi('Lang Đồ Đằng Thần Điện', 'NODE_17')),
 LC('D2', 'Bạn trả lời thế nào?', [
     ('Từ chối', [da('tu_choi_giong_noi_lang_than', ''), tt('bi_thuong')], 'Z'),
     ('Hỏi nó là ai', [da('hoi_giong_noi_la_ai', ''), tin('Điều giọng nói tự xưng')], 'Z'),
     ('Đồng ý để biết thêm', [da('dong_y_giong_noi_lang_than', 'bạn đã đồng ý với giọng nói tự xưng Lang Thần'), vv('noi_cong', 0.02), tt('trong_thuong')], 'Z')], None, noi('Lang Đồ Đằng Thần Điện', 'NODE_17')),
 NC('Z', 'Chuyện Lang Thần lan khắp thảo nguyên. Các bộ lạc phân vân: nghe thần hay nghe Đại Hãn.', CT, 'Z1', noi('Long Thành Thảo Nguyên', 'NODE_14')),
 LC('Z1', 'Hội Đồng Tù Trưởng triệu bạn. Bạn nói gì để định hướng Thiết Lân?', [
     ('Thiết Lân không quy thuận ai', [da('thiet_lan_khong_quy_thuan', ''), qh(TL, 2), qh(TSON, 1)], 'END'),
     ('Quy thuận có điều kiện để lấy lương và thời gian', [da('quy_thuan_co_dieu_kien', 'bạn đã khuyên Thiết Lân quy thuận có điều kiện'), qh(TL, 0, 1)], 'END'),
     ('Giữ bí mật chuyện Lang Thần để tránh loạn', [da('giu_bi_mat_chuyen_lang_than', ''), qh(TL, 1)], 'END')], CT, noi('Long Thành Thảo Nguyên', 'NODE_14')),
 S('END', 'ket_thuc', 'Con sói trắng nằm im trong thần điện. Điều gì đã nói qua nó vẫn chưa ai dám nhắc tên.', None),
]
chain('VT-C0-04-06', 'Lang Thần lên tiếng ở Vương Đình Thiết Lân', 'chi_thanh_vien', [16, 18], 'dinh_cao', 'Lang Thần, vị thần của cả thảo nguyên, bỗng cất lời giống hệt "mệnh lệnh" các nước khác nghe thấy, đòi Thiết Lân quy thuận.', BASE, steps, [qh(TL, 2), vv('thuc_hai', 0.015), nl('tai_dia_bao', 5, 2)],
      'Bên trong thần điện có thứ không phải thần.', 'Đỉnh cao; trần nấc 18 (vượt vùng cho phép); nối doc 15/17 (đại kiếp, "mệnh lệnh").', 0.012)

lib.luu('C0-04')
