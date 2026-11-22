# -*- coding: utf-8 -*-
"""t179: CHUỖI VIẾT TAY cho Huyền Phủ Võ Sĩ Đoàn (Phù Hải, C0-08): 6 chuỗi riêng, nhánh rẽ thật. Chư hầu võ sĩ đạo theo kẻ mạnh, Đảo Chủ Lãnh Chúa, Huyền Phủ thống nhất đảo và nhận chỉ thị Tu Chân,
hải tặc tự trị (Thất Tinh Hải Minh, Cửu Long) tách ra phản hoặc tự lập (doc 01, 17). Giọng văn: danh dự, lòng trung, biển, đảo, kiếm. Dùng t172lib_viet_tay; chức vụ, không tên người."""
import t172lib_viet_tay as lib
lib.TL = 'C0-08'
from t172lib_viet_tay import *
TL = 'C0-08'
CHAINS = lib.CHAINS
TSHM, CLHD, TSKD, TMTC, TTNH, NSO, DCH, TSON, SADA, TLAN, UMD = 'C1-10', 'C2-14', 'C3-36', 'C1-11', 'C3-37', 'C0-03', 'C0-02', 'C0-06', 'C0-05', 'C0-04', 'C2-15'
# Thất Tinh Hải Minh, Cửu Long Hải Đạo Đoàn, Tùng Sinh Kiếm Đạo Quán, Trấn Hải Bát Phương Tiêu Cục, Tứ Hải Ngân Hào, Vân Thủy, Đại Dực, Tuyết Sơn, Sa Đà, Thiết Lân, U Minh Đảo
CD_, GL, DCLC, TLVS, TVT, ANDL, VSTN, VSGT, TTG = 'Chinh Di Đại Tướng Quân', 'Gia Lão', 'Đảo Chủ Lãnh Chúa', 'Thống Lĩnh Võ Sĩ', 'Thị Vệ Trưởng', 'Ám Nhẫn Đầu Lĩnh', 'Võ Sĩ Tinh Nhuệ', 'Võ Sĩ', 'Tùy Tùng'
BASE = ['the_luc_con_ton_tai', 'chuc_vu_con_nguoi:' + CD_, 'chuc_vu_con_nguoi:' + GL, 'chuc_vu_con_nguoi:' + DCLC, 'chuc_vu_con_nguoi:' + TLVS]

# ==================================================================================================
# 01  CHƯ HẦU THEO KẺ MẠNH (thành viên, nấc 10-15)
# ==================================================================================================
steps = [
 NC('A1', 'Thống Lĩnh Võ Sĩ triệu bạn vào Bồng Lai Thành Hải Cảng: Huyền Phủ đã nhận chỉ thị từ "trên cao" và đòi mọi Đảo Chủ Lãnh Chúa tuyên thệ quy thuận. Đa số đã cúi đầu, nhưng có ba đảo chủ từ chối. Ông giao bạn thuyết phục hoặc buộc họ.', TLVS, 'A2', noi('Bồng Lai Thành Hải Cảng', 'NODE_34')),
 NC('A2', 'Gia Lão nói nhỏ: "Nếu để họ kháng cự, các đảo khác sẽ học theo. Nhưng nếu dùng sức, Huyền Phủ sẽ mất một nửa lòng người." Ông không bảo bạn làm gì, chỉ bảo bạn nghĩ cho kỹ.', GL, 'A3', noi('Bồng Lai Thành Hải Cảng', 'NODE_34')),
 LC('A3', 'Bạn đi gặp đảo chủ nào trước?', [
     ('Đảo chủ già nhất, người có uy với các đảo khác', [da('gap_dao_chu_gia_truoc', '')], 'B1'),
     ('Đảo chủ trẻ nhất, người sôi nổi nhất', [da('gap_dao_chu_tre_truoc', '')], 'C1'),
     ('Đảo chủ giàu nhất, người nắm đường biển', [da('gap_dao_chu_giau_truoc', '')], 'D1')], TLVS, noi('Bồng Lai Thành Hải Cảng', 'NODE_34')),
 # B: đảo chủ già
 DV('B1', 'Ra đảo của vị đảo chủ già.', ra_ngoai(10, 'biển'), 'B2'),
 NC('B2', 'Ông tiếp bạn bằng trà và im lặng: "Ta phục vụ Huyền Phủ bốn mươi năm. Nhưng "trên cao" thì ta chưa từng thấy mặt. Ngươi có thấy không?"', DCLC, 'B3', ra_ngoai(10, 'biển')),
 LC('B3', 'Bạn nói gì với ông?', [
     ('Thành thật: tôi cũng chưa thấy, nhưng Huyền Phủ đã quyết', [da('thanh_that_voi_dao_chu_gia', ''), qh(TL, 1)], 'Z'),
     ('Nói rằng "trên cao" đã hứa bảo hộ', [da('noi_tren_cao_hua_bao_ho', ''), qh(TL, 1)], 'Z'),
     ('Khuyên ông giữ đảo, trung lập', [da('khuyen_dao_chu_trung_lap', ''), qh(TL, 0, 1)], 'Z')], DCLC, ra_ngoai(10, 'biển')),
 # C: đảo chủ trẻ
 DV('C1', 'Ra đảo của vị đảo chủ trẻ.', ra_ngoai(10, 'biển'), 'C2'),
 CD('C2', 'Võ sĩ trẻ của đảo chặn bạn, muốn thử sức.', 'kho', 'npc_truy_sat', 'C3'),
 LC('C3', 'Đảo chủ trẻ nói: "Nếu ngươi thắng một trận danh dự, ta sẽ nghe. Nếu thua, ngươi rời đảo." Bạn đã thắng. Bạn làm gì?', [
     ('Nhắc ông về lời hứa, đề nghị quy thuận', [da('nhac_loi_hua_dao_chu_tre', ''), qh(TL, 1)], 'Z'),
     ('Tha, không ép thêm', [da('tha_dao_chu_tre_khong_ep', ''), qh(TL, 0, 1)], 'Z'),
     ('Đòi ông hiến một con tin để bảo đảm', [da('doi_con_tin_dao_chu_tre', 'bạn đã đòi con tin từ một đảo chủ'), qh(TL, 2), qh(TSHM, 0, 1)], 'Z')], DCLC, ra_ngoai(10, 'biển')),
 # D: đảo chủ giàu
 NC('D1', 'Đảo chủ giàu nhất tiếp bạn bằng yến tiệc xa hoa: "Ta chẳng ngại tuyên thệ. Nhưng ta muốn một điều: độc quyền thuyền buôn qua hải lộ Đông."', DCLC, 'D2', noi('Hắc Phàm Cảng Tự Do', 'NODE_35')),
 LC('D2', 'Hải lộ Đông là mối quan hệ nhạy cảm với Vân Thủy. Bạn làm gì?', [
     ('Nhận lời độc quyền', [da('nhan_loi_doc_quyen_hai_lo', ''), qh(TL, 2), qh(NSO, 0, 2)], 'Z'),
     ('Từ chối, nói Huyền Phủ giữ quyền', [da('tu_choi_doc_quyen_hai_lo', ''), qh(TL, 1)], 'Z'),
     ('Chia quyền với Tứ Hải Ngân Hào của Vân Thủy', [da('chia_quyen_voi_tu_hai_ngan_hao', ''), qh(TTNH, 3), qh(TL, 1)], 'Z')], DCLC, noi('Hắc Phàm Cảng Tự Do', 'NODE_35')),
 NC('Z', 'Tin lan nhanh trên mặt biển: người của Huyền Phủ đã đi từng đảo. Chinh Di Đại Tướng Quân cho gọi bạn vào Thành.', CD_, 'Z1', noi('Bồng Lai Thành Hải Cảng', 'NODE_34')),
 LC('Z1', 'Ông hỏi bạn: ba đảo chủ ấy nên xử lý thế nào?', [
     ('Cho họ tuyên thệ có điều kiện, giữ quyền tự chủ', [da('cho_dao_chu_tuyen_the_co_dieu_kien', ''), qh(TL, 2)], 'END'),
     ('Dùng sức buộc họ quy thuận', [da('buoc_dao_chu_quy_thuan', 'bạn đã khuyên dùng sức ép các đảo chủ quy thuận'), qh(TL, 1), qh(TSHM, 0, 2)], 'END'),
     ('Để họ đứng ngoài, không ép', [da('de_dao_chu_dung_ngoai', ''), qh(TL, 0, 1)], 'END')], CD_, noi('Bồng Lai Thành Hải Cảng', 'NODE_34')),
 S('END', 'ket_thuc', 'Cờ Huyền Phủ tung bay trên nhiều đảo hơn, hoặc ít đi một lá; nhưng người trên biển đã bắt đầu hỏi: ai đang thật sự ra lệnh?', None),
]
chain('VT-C0-08-01', 'Chư hầu theo kẻ mạnh của Huyền Phủ Võ Sĩ Đoàn', 'chi_thanh_vien', [10, 15], 'chia_phe', 'Huyền Phủ nhận chỉ thị từ "trên cao" và đòi các Đảo Chủ Lãnh Chúa tuyên thệ quy thuận; ba đảo chủ từ chối.', BASE, steps, [qh(TL, 1), vv('thuc_hai', 0.01), ch(8)],
      'Dùng sức có thể kéo cả biển vào nội chiến.', 'Nối doc 17 (Phù Hải quy thuận Tu Chân, chư hầu võ sĩ đạo theo kẻ mạnh).', 0.02)

# ==================================================================================================
# 02  LỜI THỀ CỦA GIA THẦN (thành viên, nấc 8-12)
# ==================================================================================================
steps = [
 NC('A1', 'Thị Vệ Trưởng thông báo: một Đảo Chủ Lãnh Chúa vừa bị Huyền Phủ phế vì chống lệnh. Những Võ Sĩ (gia thần) cũ của ông được gọi về Bồng Lai Thành, và buộc phải tuyên thệ lại. Bạn được giao giám sát buổi tuyên thệ.', TVT, 'A2', noi('Bồng Lai Thành Hải Cảng', 'NODE_34')),
 NC('A2', 'Trong hàng võ sĩ, bạn thấy một người đứng riêng, tay nắm chặt chuôi kiếm, mắt không rời cửa lớn. Anh là gia thần thân cận nhất của vị đảo chủ bị phế.', VSGT, 'A3', noi('Bồng Lai Thành Hải Cảng', 'NODE_34')),
 LC('A3', 'Võ sĩ ấy tiến tới nói nhỏ: "Tôi không thể tuyên thệ với kẻ đã phế chủ cũ. Nhưng nếu không tuyên thệ, gia đình tôi sẽ bị đuổi khỏi đảo."', [
     ('Khuyên anh tuyên thệ để giữ gia đình', [da('khuyen_tuyen_the_giu_gia_dinh', ''), qh(TL, 1)], 'B1'),
     ('Khuyên anh giữ lời thề với chủ cũ', [da('khuyen_giu_loi_the_chu_cu', ''), qh(TL, 0, 1)], 'C1'),
     ('Lén giúp gia đình anh rời đảo', [da('len_giup_gia_dinh_roi_dao', ''), qh(TL, 0, 2)], 'D1')], VSGT, noi('Bồng Lai Thành Hải Cảng', 'NODE_34')),
 NC('B1', 'Võ sĩ gật đầu rất chậm, mắt hoe đỏ. Anh tuyên thệ, nhưng bạn thấy anh không còn như trước.', VSGT, 'B2', noi('Bồng Lai Thành Hải Cảng', 'NODE_34')),
 LC('B2', 'Sau buổi lễ, Gia Lão hỏi bạn về thái độ của anh.', [
     ('Báo đúng: anh tuyên thệ vì gia đình, không vì lòng trung', [da('bao_dung_ve_tuyen_the_vi_gia_dinh', ''), qh(TL, 1)], 'END'),
     ('Báo anh trung thành', [da('bao_sai_vo_si_trung_thanh', ''), qh(TL, 0, 1)], 'END')], GL, noi('Bồng Lai Thành Hải Cảng', 'NODE_34')),
 CD('C1', 'Võ sĩ từ chối tuyên thệ, các vệ binh tới bắt.', 'kho', 'npc_truy_sat', 'C2', noi('Bồng Lai Thành Hải Cảng', 'NODE_34')),
 LC('C2', 'Bạn có thể can thiệp trước khi anh bị xử.', [
     ('Xin Thị Vệ Trưởng tha, nhận bảo lãnh', [da('bao_lanh_vo_si_khong_tuyen_the', ''), qh(TL, 1)], 'END'),
     ('Để anh chịu hình phạt theo luật', [da('de_vo_si_chiu_phat', ''), qh(TL, 1)], 'END'),
     ('Giúp anh trốn', [da('giup_vo_si_tron', ''), qh(TL, 0, 3)], 'END')], TVT, noi('Bồng Lai Thành Hải Cảng', 'NODE_34')),
 DV('D1', 'Đưa gia đình võ sĩ xuống bến.', noi('Nguyệt Giản Cảng', 'PL-PH-T3-002'), 'D2'),
 CD('D2', 'Ám Nhẫn Đầu Lĩnh phát hiện và chặn đường.', 'kho', 'npc_truy_sat', 'END'),
 S('END', 'ket_thuc', 'Buổi tuyên thệ kết thúc, và có những cái tên không còn nằm trong sổ của Huyền Phủ.', None),
]
chain('VT-C0-08-02', 'Lời thề của gia thần ở Huyền Phủ Võ Sĩ Đoàn', 'chi_thanh_vien', [8, 12], 'dan_sinh', 'Một đảo chủ bị Huyền Phủ phế; các gia thần cũ phải tuyên thệ lại, và một người không thể.', BASE, steps, [qh(TL, 1), vv('tam_luc', 0.006)], '', 'Danh dự và lòng trung của võ sĩ đạo.', 0.03)

# ==================================================================================================
# 03  MÙA ĐÁNH CÁ Ở NGUYỆT GIẢN CẢNG (bất kỳ, nấc 3-8, nhân văn)
# ==================================================================================================
steps = [
 NC('A1', 'Mùa đánh cá cuối năm ở Nguyệt Giản Cảng. Thuế của Huyền Phủ tăng gấp đôi, nhiều thuyền nhỏ không đủ khả năng trả. Một ngư dân lớn tuổi vá lại tấm lưới đã mục, nhìn bạn: "Anh có thể giúp tôi mang cá ra chợ Hắc Phàm bán không? Ở cảng này, tôi không còn gì để nộp."', 'Ngư Dân', 'A2', noi('Nguyệt Giản Cảng', 'PL-PH-T3-002')),
 DV('A2', 'Cùng ông chất cá lên thuyền, đi ra chợ.', ra_ngoai(6, 'biển'), 'A3'),
 CD('A3', 'Một đội thuyền thu thuế của Huyền Phủ chặn đường.', 'vua', 'npc_truy_sat', 'A4', ra_ngoai(6, 'biển')),
 LC('A4', 'Họ đòi kiểm tra và tịch thu một nửa số cá làm thuế.', [
     ('Nộp thuế đủ, giữ phần còn lại cho ông', [da('nop_thue_du_cho_ngu_dan', ''), bac(0.0)], 'A5'),
     ('Nói dối: cá này là của một thương nhân', [da('noi_doi_ve_ca_cua_ngu_dan', ''), qh(TL, 0, 1)], 'A5'),
     ('Cho cá của ông trốn, tự chịu đòn', [da('che_cho_ca_cua_ngu_dan', ''), tru('khi_huyet', 0.15)], 'A5')], 'Võ Sĩ', ra_ngoai(6, 'biển')),
 NC('A5', 'Ra tới chợ Hắc Phàm, ngư dân bán được ít cá, nhưng đủ cho một bữa cơm. Ông gói một con cá nướng đặt vào tay bạn.', 'Ngư Dân', 'END', noi('Hắc Phàm Cảng Tự Do', 'NODE_35')),
 S('END', 'ket_thuc', 'Con cá nướng nóng hổi. Biển vẫn mặn, nhưng bữa cơm hôm ấy rất ngọt.', None),
]
chain('VT-C0-08-03', 'Mùa đánh cá ở Nguyệt Giản Cảng của Huyền Phủ Võ Sĩ Đoàn', 'bat_ky', [3, 8], 'nhan_van', 'Thuế của Huyền Phủ tăng gấp đôi; một ngư dân già nhờ bạn đưa cá ra chợ Hắc Phàm.', BASE, steps, [vv('tam_luc', 0.006), hoi('the_luc', 0.2)], '', 'Chuỗi nhân văn cấp thấp.', 0.04)

# ==================================================================================================
# 04  HẢI TẶC PHẢN (người ngoài, nấc 10-15)
# ==================================================================================================
steps = [
 NC('A1', 'Ở Hắc Phàm Cảng Tự Do, một thuyền trưởng hải tặc của Thất Tinh Hải Minh tìm bạn: "Huyền Phủ đã nhận lệnh trên. Chúng tôi, hải tặc, không phục. Nhưng chúng tôi cần ai đó đàm phán, vì cả hai bên đều không tin nhau."', 'Thuyền Trưởng Hải Tặc', 'A2', noi('Hắc Phàm Cảng Tự Do', 'NODE_35')),
 NC('A2', 'Vân Thủy cũng cử người tới Hắc Phàm: họ muốn hải tặc đừng làm loạn hải lộ để thương mại không đứt. Một Tứ Hải Ngân Hào đại diện lặng lẽ đưa bạn một lời mời.', 'Đại Diện Ngân Hào', 'A3', noi('Hắc Phàm Cảng Tự Do', 'NODE_35')),
 LC('A3', 'Bạn đứng về phía nào trong cuộc đàm phán?', [
     ('Làm trung gian cho hải tặc với Huyền Phủ', [da('trung_gian_hai_tac_huyen_phu', '')], 'B1'),
     ('Làm trung gian cho hải tặc với Vân Thủy', [da('trung_gian_hai_tac_van_thuy', '')], 'C1'),
     ('Nhận việc của Huyền Phủ: lần ra hải tặc để trừng trị', [da('nhan_viec_huyen_phu_truy_hai_tac', '')], 'D1')], None, noi('Hắc Phàm Cảng Tự Do', 'NODE_35')),
 DV('B1', 'Đưa hải tặc tới Bồng Lai Thành Hải Cảng đàm phán.', noi('Bồng Lai Thành Hải Cảng', 'NODE_34'), 'B2'),
 CD('B2', 'Võ sĩ Huyền Phủ cảnh giác, đòi giải trừ vũ khí hải tặc trước khi vào.', 'kho', 'npc_truy_sat', 'B3', noi('Bồng Lai Thành Hải Cảng', 'NODE_34')),
 LC('B3', 'Gia Lão ngồi đối diện thuyền trưởng. Mỗi bên ra điều kiện. Bạn làm gì?', [
     ('Ép hải tặc quy thuận Huyền Phủ', [da('ep_hai_tac_quy_thuan_huyen_phu', ''), qh(TL, 2), qh(TSHM, 0, 2)], 'Z'),
     ('Ép Huyền Phủ cho hải tặc tự trị', [da('ep_huyen_phu_cho_hai_tac_tu_tri', ''), qh(TSHM, 2), qh(TL, 0, 1)], 'Z'),
     ('Đề nghị một thỏa thuận ba bên có Vân Thủy', [da('de_nghi_thoa_thuan_ba_ben', ''), qh(TL, 1), qh(TSHM, 1), qh(NSO, 2)], 'Z')], GL, noi('Bồng Lai Thành Hải Cảng', 'NODE_34')),
 NC('C1', 'Đại diện Vân Thủy đề nghị: nếu hải tặc ngừng cướp hải lộ, Vân Thủy sẽ cấp tiền và thuyền buôn bảo hộ. Hải tặc nghi ngờ: tiền có lấp đầy bụng, nhưng ai bảo vệ danh dự?', 'Đại Diện Ngân Hào', 'C2', noi('Hắc Phàm Cảng Tự Do', 'NODE_35')),
 LC('C2', 'Bạn khuyên thế nào?', [
     ('Khuyên nhận tiền, bỏ nghề cướp', [da('khuyen_hai_tac_nhan_tien_bo_nghe', ''), qh(NSO, 2), qh(TSHM, 0, 1)], 'Z'),
     ('Khuyên từ chối, giữ tự do', [da('khuyen_hai_tac_giu_tu_do', ''), qh(TSHM, 2), qh(NSO, 0, 1)], 'Z')], None, noi('Hắc Phàm Cảng Tự Do', 'NODE_35')),
 DV('D1', 'Lần theo dấu tàu hải tặc tới một vịnh kín.', ra_ngoai(10, 'biển'), 'D2'),
 CD('D2', 'Hải tặc phục kích ở vịnh.', 'kho', 'npc_truy_sat', 'D3', ra_ngoai(10, 'biển')),
 LC('D3', 'Thuyền trưởng gục xuống, gương mặt quen thuộc: anh từng là võ sĩ của Huyền Phủ, bỏ đi vì thấy điều không thể chấp nhận. Bạn làm gì?', [
     ('Bắt, giao cho Huyền Phủ', [da('giao_hai_tac_la_cuu_vo_si', 'bạn đã giao một võ sĩ phản bội cho Huyền Phủ'), qh(TL, 2), qh(TSHM, 0, 2)], 'Z'),
     ('Thả, kèm lời cảnh báo', [da('tha_hai_tac_la_cuu_vo_si', ''), qh(TSHM, 1)], 'Z'),
     ('Nghe anh kể lý do', [da('nghe_hai_tac_ke_ly_do', ''), tin('Điều khiến một võ sĩ rời Huyền Phủ')], 'Z')], None, ra_ngoai(10, 'biển')),
 NC('Z', 'Sóng ở Hắc Phàm vỗ ghềnh đá, mang theo mùi muối và mùi thuốc súng cũ. Hải tặc và Huyền Phủ đều biết tên bạn.', None, 'END', noi('Hắc Phàm Cảng Tự Do', 'NODE_35')),
 S('END', 'ket_thuc', 'Hải tặc có thể trở thành đồng minh, kẻ thù, hoặc một thế lực đứng một mình; còn bạn đã trở thành người biết nhiều hơn mức có thể an toàn.', None),
]
chain('VT-C0-08-04', 'Hải tặc phản của Huyền Phủ Võ Sĩ Đoàn', 'chi_ngoai', [10, 15], 'nho_va', 'Hải tặc không phục lệnh "trên cao"; một thuyền trưởng nhờ người ngoài làm trung gian giữa họ, Huyền Phủ và Vân Thủy.', BASE, steps, [qh(TL, 1), qh(TSHM, 1), bac(2.0)], 'Cả hai phe đều có thể quay lại với bạn.', 'Nối doc 17 (hải tặc tách ra phản hoặc tự lập) và chuỗi hải lộ Đông của Vân Thủy (49).', 0.03)

# ==================================================================================================
# 05  KIẾM CỔ GIỮ CỬA (bất kỳ, nấc 13-16)
# ==================================================================================================
steps = [
 NC('A1', 'Huyền Phủ ra lệnh: Tùng Sinh Kiếm Đạo Quán phải giao nộp thanh kiếm cổ đã được thờ ba trăm năm. Gia Lão nói với bạn rằng chỉ thị đến từ "trên cao", và không ai biết vì sao họ lại cần một thanh kiếm.', GL, 'A2', noi('Bồng Lai Thành Hải Cảng', 'NODE_34')),
 DV('A2', 'Tới Tùng Sinh Kiếm Đạo Quán.', noi('Tùng Sinh Kiếm Đạo Quán', 'NODE_36'), 'A3'),
 NC('A3', 'Đạo Quán chủ tiếp bạn trong sân đá. Ông nói: "Thanh kiếm này không phải vũ khí. Từ ngàn năm, nó cắm xuống một nơi để giữ một thứ không được mở. Nếu rút nó ra, thứ đó sẽ bước vào."', None, 'A4', noi('Tùng Sinh Kiếm Đạo Quán', 'NODE_36')),
 LC('A4', 'Bạn nghe được điều này từ chính người giữ kiếm. Bạn làm gì?', [
     ('Báo Gia Lão, đề nghị Huyền Phủ rút lệnh', [da('bao_gia_lao_ve_kiem_co', ''), qh(TL, 1), qh(TSKD, 2)], 'B1'),
     ('Bảo vệ Đạo Quán, ngăn Huyền Phủ lấy kiếm', [da('bao_ve_dao_quan_giu_kiem', ''), qh(TSKD, 3), qh(TL, 0, 2)], 'C1'),
     ('Lấy kiếm đi trước, giấu ở nơi khác', [da('lay_kiem_di_giau', 'bạn đã lấy thanh kiếm cổ đi giấu'), qh(TSKD, 0, 2), qh(TL, 0, 1)], 'D1')], None, noi('Tùng Sinh Kiếm Đạo Quán', 'NODE_36')),
 NC('B1', 'Gia Lão lặng người: "Nếu ngươi nói đúng, ta không thể rút lệnh. Chinh Di Đại Tướng Quân đã ký." Nhưng ông nhờ bạn đi xem tận mắt nơi thanh kiếm cắm xuống.', GL, 'B2', noi('Bồng Lai Thành Hải Cảng', 'NODE_34')),
 DV('B2', 'Tới nơi thanh kiếm đã cắm từ ngàn năm.', ra_ngoai(8, 'núi'), 'B3'),
 CD('B3', 'Vật canh giữ nơi ấy thức giấc khi bạn đến.', 'rat_kho', 'khoi_loi', 'Z', ra_ngoai(8, 'núi')),
 CD('C1', 'Võ sĩ Huyền Phủ đến lấy kiếm, đụng độ với võ sĩ của Đạo Quán.', 'rat_kho', 'npc_truy_sat', 'C2', noi('Tùng Sinh Kiếm Đạo Quán', 'NODE_36')),
 LC('C2', 'Trong trận, một võ sĩ Huyền Phủ quỳ xuống nói: "Tôi chỉ nghe lệnh. Xin đừng giết tôi." Bạn làm gì?', [
     ('Tha, để họ rút', [da('tha_vo_si_huyen_phu_nghe_lenh', ''), qh(TL, 0, 1)], 'Z'),
     ('Bắt giữ, làm con tin', [da('bat_vo_si_huyen_phu_lam_con_tin', ''), qh(TL, 0, 2)], 'Z'),
     ('Hạ gục hết', [da('ha_guc_vo_si_huyen_phu', 'bạn đã hạ gục những võ sĩ chỉ nghe lệnh'), qh(TL, 0, 3), sinh_sat('vo_si_huyen_phu')], 'Z')]),
 DV('D1', 'Mang kiếm đi, tới nơi ít ai biết.', ra_ngoai(10, 'biển'), 'D2'),
 CD('D2', 'Ám Nhẫn Đầu Lĩnh truy đuổi theo dấu kiếm.', 'rat_kho', 'npc_truy_sat', 'Z', ra_ngoai(10, 'biển')),
 NC('Z', 'Chuyện thanh kiếm cổ lan khắp các đảo. Đạo Quán chủ nhìn bạn từ xa, chắp tay, không nói gì.', None, 'Z1', noi('Tùng Sinh Kiếm Đạo Quán', 'NODE_36')),
 LC('Z1', 'Cuối cùng, thanh kiếm ở đâu?', [
     ('Trở về chỗ cũ, tiếp tục giữ cửa', [da('kiem_tro_ve_giu_cua', ''), qh(TSKD, 3), qh(TL, 0, 1)], 'END'),
     ('Giao Huyền Phủ theo lệnh', [da('giao_kiem_cho_huyen_phu', 'bạn đã giao thanh kiếm giữ cửa cho Huyền Phủ'), qh(TL, 3), qh(TSKD, 0, 3)], 'END'),
     ('Giấu ở nơi chỉ mình bạn biết', [da('kiem_chi_minh_biet', ''), tin('Nơi thanh kiếm giữ cửa được giấu')], 'END')], None, noi('Tùng Sinh Kiếm Đạo Quán', 'NODE_36')),
 S('END', 'ket_thuc', 'Một thanh kiếm cổ, ba trăm năm cắm xuống đất, có thể đã được rút lên, hoặc vẫn đứng giữa muôn sóng.', None),
]
chain('VT-C0-08-05', 'Kiếm cổ giữ cửa của Huyền Phủ Võ Sĩ Đoàn', 'bat_ky', [13, 16], 'bi_an', 'Huyền Phủ nhận chỉ thị đòi Tùng Sinh Kiếm Đạo Quán nộp thanh kiếm cổ; người giữ kiếm nói nó giữ một thứ không được mở.', BASE, steps, [qh(TL, 1), vv('thuc_hai', 0.01), nl('tai_dia_bao', 4, 1)], 'Nếu thanh kiếm rời khỏi chỗ cũ, thứ được giữ có thể thoát ra.', 'Nối tuyến "mệnh lệnh": "cánh cửa" ở nơi khác (52 chuỗi 05); lần đầu có vật cụ thể là một thanh kiếm giữ cửa.', 0.02)

# ==================================================================================================
# 06  CHINH DI ĐẠI TƯỚNG QUÂN NHẬN LỆNH (thành viên, đỉnh cao, nấc 15-17)
# ==================================================================================================
steps = [
 NC('A1', 'Chinh Di Đại Tướng Quân gọi bạn vào phòng kín trên tòa tháp cao nhất của Bồng Lai Thành Hải Cảng. Ông không còn dáng vẻ uy nghi thường ngày: "Ta nhận được lệnh. Nó nói ta sẽ mở cánh cửa. Nó nói ta không còn lựa chọn."', CD_, 'A2', noi('Bồng Lai Thành Hải Cảng', 'NODE_34')),
 NC('A2', 'Gia Lão đã ở đó, mắt đỏ ngầu: "Nếu Đại Tướng Quân không tuân lệnh, Phù Hải sẽ bị trừng phạt. Nếu tuân, ta không biết điều gì sẽ xảy ra. Có thể cả thế giới này." Thị Vệ Trưởng đứng sau lưng, không nói gì.', GL, 'A3', noi('Bồng Lai Thành Hải Cảng', 'NODE_34')),
 LC('A3', 'Hai người nhờ bạn, người mạnh nhất trong thành, giúp một việc. Bạn chọn gì?', [
     ('Giúp Đại Tướng Quân tuân lệnh để Phù Hải yên ổn', [da('giup_tuan_lenh_de_phu_hai_yen', ''), phe('theo_chi_thi')], 'B1'),
     ('Giúp Đại Tướng Quân kháng lệnh', [da('giup_khang_lenh', ''), phe('phan_thien')], 'C1'),
     ('Khuyên Đại Tướng Quân thoái vị để người khác gánh lệnh', [da('khuyen_thoai_vi', '')], 'D1'),
     ('Đưa sự thật tới các nước trước', [da('dua_su_that_toi_cac_nuoc', '')], 'E1')], CD_, noi('Bồng Lai Thành Hải Cảng', 'NODE_34')),
 # B tuân lệnh
 NC('B1', 'Đại Tướng Quân nói lệnh yêu cầu ông đến một nơi vào một đêm cụ thể. Ông muốn bạn đi cùng, đứng sau lưng ông, để nếu ông thay đổi ý, bạn có thể ngăn lại.', CD_, 'B2', noi('Bồng Lai Thành Hải Cảng', 'NODE_34')),
 DV('B2', 'Đi cùng ông tới nơi hẹn ngoài khơi.', ra_ngoai(12, 'biển'), 'B3'),
 CD('B3', 'Trên đường, kẻ lạ từ "trên cao" xuất hiện, đòi ông bước tiếp một mình.', 'rat_kho', 'npc_truy_sat', 'B4', ra_ngoai(12, 'biển')),
 LC('B4', 'Đại Tướng Quân do dự giữa biển đêm. Ông nhìn bạn.', [
     ('Để ông bước tiếp', [da('de_dai_tuong_quan_buoc_tiep', 'bạn đã để Chinh Di Đại Tướng Quân bước tới cánh cửa')], 'Z'),
     ('Ngăn ông lại', [da('ngan_dai_tuong_quan_buoc_tiep', ''), qh(TL, 1)], 'Z'),
     ('Thay ông bước tiếp', [da('thay_dai_tuong_quan_buoc_tiep', 'bạn đã nhận bước tới cánh cửa thay Chinh Di Đại Tướng Quân'), tt('trong_thuong')], 'Z')], CD_, ra_ngoai(12, 'biển')),
 # C kháng lệnh
 CD('C1', 'Đêm ấy, những kẻ từ "trên cao" tới Bồng Lai Thành, đòi dẫn ông đi.', 'rat_kho', 'npc_truy_sat', 'C2', noi('Bồng Lai Thành Hải Cảng', 'NODE_34')),
 LC('C2', 'Bạn cùng Đại Tướng Quân đánh lui chúng, nhưng thành đang cháy. Bạn làm gì?', [
     ('Ở lại cứu thành', [da('o_lai_cuu_bong_lai_thanh', ''), qh(TL, 2)], 'Z'),
     ('Đưa Đại Tướng Quân đi trốn', [da('dua_dai_tuong_quan_tron', ''), qh(TL, 1)], 'Z')], None, noi('Bồng Lai Thành Hải Cảng', 'NODE_34')),
 # D thoái vị
 NC('D1', 'Đại Tướng Quân im lặng rất lâu: "Ta có thể thoái vị. Nhưng người kế vị sẽ nhận cùng lệnh. Thứ ấy tìm người, không tìm chức vụ."', CD_, 'D2', noi('Bồng Lai Thành Hải Cảng', 'NODE_34')),
 LC('D2', 'Bạn có ý kiến gì?', [
     ('Để Gia Lão kế vị', [da('de_gia_lao_ke_vi', ''), ke_vi(CD_, 'Gia Lão lên')], 'Z'),
     ('Để Thống Lĩnh Võ Sĩ kế vị', [da('de_thong_linh_vo_si_ke_vi', ''), ke_vi(CD_, 'Thống Lĩnh Võ Sĩ lên')], 'Z'),
     ('Không ai kế vị, giải thể chức Chinh Di Đại Tướng Quân', [da('giai_the_chuc_chinh_di_dai_tuong_quan', 'bạn đã khuyên giải thể chức Chinh Di Đại Tướng Quân'), {'loai': 'tach_the_luc', 'the_luc': TL, 'phan': 'các đảo chủ tự trị'}], 'Z')], CD_, noi('Bồng Lai Thành Hải Cảng', 'NODE_34')),
 # E sự thật tới các nước
 DV('E1', 'Cưỡi thuyền nhanh ra khơi, tới nước láng giềng gần nhất.', ra_ngoai(14, 'biển'), 'E2'),
 LC('E2', 'Bạn gặp một sứ giả của Vân Thủy. Bạn kể gì?', [
     ('Kể tất cả: chỉ thị, cánh cửa, thanh kiếm', [da('ke_tat_ca_cho_van_thuy', ''), qh(NSO, 3), qh(TL, 0, 2)], 'Z'),
     ('Chỉ kể chuyện chỉ thị, không nhắc cánh cửa', [da('chi_ke_chi_thi_cho_van_thuy', ''), qh(NSO, 1)], 'Z'),
     ('Không kể gì', [da('khong_ke_gi_cho_van_thuy', '')], 'Z')], None, ra_ngoai(14, 'biển')),
 NC('Z', 'Gió biển nổi lên. Tin tức lan tới nhiều nơi hơn bạn tưởng: ở Đại Dực, ở Thiết Lân, ở những nơi chưa ai thấy.', None, 'Z1', noi('Bồng Lai Thành Hải Cảng', 'NODE_34')),
 LC('Z1', 'Cuối cùng, Phù Hải phải chọn. Bạn có tiếng nói quyết định.', [
     ('Quy thuận để giữ Phù Hải yên ổn', [{'loai': 'doi_trang_thai_the_luc', 'the_luc': TL, 'trang_thai': 'quy_thuan_tu_chan'}, phe('theo_chi_thi'), da('quyet_phu_hai_quy_thuan', 'bạn đã quyết cho Phù Hải quy thuận'), qh(TL, 2)], 'END'),
     ('Kháng cự, liên kết với các nước khác', [{'loai': 'doi_trang_thai_the_luc', 'the_luc': TL, 'trang_thai': 'khang_cu'}, phe('phan_thien'), da('quyet_phu_hai_khang_cu', ''), qh(TL, 1), qh(NSO, 2), qh(TSON, 1)], 'END'),
     ('Giữ bí mật, tự chuẩn bị', [da('quyet_phu_hai_giu_bi_mat', ''), qh(TL, 1)], 'END')], CD_, noi('Bồng Lai Thành Hải Cảng', 'NODE_34')),
 S('END', 'ket_thuc', 'Bồng Lai Thành đứng đó giữa sóng, như đã đứng từ trước. Nhưng ai nhìn thấy nó cũng cảm thấy một thứ gì đó đang chờ phía sau chân trời.', None),
]
chain('VT-C0-08-06', 'Chinh Di Đại Tướng Quân nhận lệnh ở Huyền Phủ Võ Sĩ Đoàn', 'chi_thanh_vien', [15, 17], 'dinh_cao', 'Chinh Di Đại Tướng Quân nhận một mệnh lệnh nói ông sẽ mở cánh cửa; Huyền Phủ bị giằng xé giữa tuân lệnh và kháng cự.', BASE, steps, [qh(TL, 2), vv('thuc_hai', 0.015), nl('tai_dia_bao', 5, 2)],
      'Tuân lệnh có thể mở cánh cửa; kháng cự có thể kéo Phù Hải vào chiến tranh.', 'Đỉnh cao; trần nấc 17 (top 15, vượt vùng cho phép). Gom tuyến "mệnh lệnh": nay đủ 6 nước (Đại Dực, Vạn Diệp, Thiết Lân, Sa Đà, Tuyết Sơn, Phù Hải).', 0.012)

lib.luu('C0-08')
