# -*- coding: utf-8 -*-
"""t174: CHUỖI VIẾT TAY cho Hội Tù Trưởng Vạn Diệp (C0-07): 6 chuỗi riêng, nhánh rẽ thật, địa điểm riêng (Thanh Diệp Trại, Sương Mù Trấn Thị, Linh Nhĩ Tộc Thụ Trang,
Vạn Độc Giáo Tổng Đàn, Đầm Lầy Tử Vong). Nội cục: bản tộc thân ngoại vs giáo phái bài ngoại (doc 17), chướng khí khép kín, Cổ Thần Minh giữ độc đạo.
Dùng t172lib_viet_tay; chức vụ, không tên người."""
import t172lib_viet_tay as lib
lib.TL = 'C0-07'
from t172lib_viet_tay import *
TL = 'C0-07'
CHAINS = lib.CHAINS
CTM, TVD, VDG, LNG, NSO, DCH = 'C1-09', 'C2-13', 'C3-34', 'C3-33', 'C0-03', 'C0-02'   # Cổ Thần Minh, Thú Vương Điện, Vạn Độc Giáo, Linh Nhĩ Thần Mộc Gia Tộc, Hội Đồng Thành Bang Vân Thủy, Triều Đình Đại Dực
def mo_cuong(): return {'loai': 'doi_trang_thai_the_luc', 'the_luc': TL, 'trang_thai': 'mo_chuong_khi'}
def giu_cuong(): return {'loai': 'doi_trang_thai_the_luc', 'the_luc': TL, 'trang_thai': 'cung_co_chuong_khi'}
BASE = ['the_luc_con_ton_tai', 'chuc_vu_con_nguoi:Đại Vu Sư', 'chuc_vu_con_nguoi:Độc Vương', 'chuc_vu_con_nguoi:Tù Trưởng Bản Tộc']
DVS, DV_, TTB, DTL, TVV, VYT = 'Đại Vu Sư', 'Độc Vương', 'Tù Trưởng Bản Tộc', 'Đại Trưởng Lão Linh Nhĩ', 'Thập Vạn Đại Sơn Thú Vương', 'Vu Y Trưởng'
def CHB(i, mo, nap, tiep): return S(i, 'chien_dau', mo, tiep, None, None, {'thuc_the_nhiem_vu': nap[1], 'do_kho': nap[0]})

# ==================================================================================================
# 01  CỬA VÀO VẠN DIỆP (người ngoài, nấc 10-15): vượt chướng khí, chọn người dẫn đường
# ==================================================================================================
steps = [
 NC('A1', 'Sương Mù Trấn Thị là nơi cuối cùng người ngoài còn được vào. Quá đó là chướng khí, và chỉ có một "độc đạo" do Cổ Thần Minh giữ. Một Tù Trưởng Bản Tộc đi ngang, nhìn bạn: "Ngươi muốn vào, phải có người dẫn đường và phải trả giá."', TTB, 'A2', noi('Sương Mù Trấn Thị', 'NODE_30')),
 LC('A2', 'Hai người nhận dẫn bạn: một người của bản tộc thân thiện với ngoại nhân, và một người của giáo phái bài ngoại. Bạn chọn ai?', [
     ('Người dẫn đường của bản tộc thân ngoại', [da('chon_nguoi_dan_ban_toc', ''), phe('phan_thien')], 'B1'),
     ('Người dẫn đường của giáo phái bài ngoại', [da('chon_nguoi_dan_giao_phai', ''), phe('theo_chi_thi')], 'C1'),
     ('Tự tìm đường, không nhờ ai', [da('tu_tim_doc_dao', ''), pk('kho')], 'D1')], TTB, noi('Sương Mù Trấn Thị', 'NODE_30')),
 # B: bản tộc
 NC('B1', 'Người dẫn đường của bản tộc nói chuyện thân thiện, kể về những lễ hội và bản làng phía trong. Nhưng khi tới ranh chướng khí, anh nói thẳng: người ngoài muốn vào phải mang theo một loại thuốc giải do người bản địa pha.', None, 'B2', ra_ngoai(5, 'rừng')),
 DV('B2', 'Đi tới bản nhỏ nơi có người pha thuốc giải chướng khí.', ra_ngoai(5, 'rừng'), 'B3'),
 LC('B3', 'Người pha thuốc đòi một thứ đổi: một nhúm Thảo dược hiếm của bạn, hoặc một lời thề giữ bí mật độc đạo.', [
     ('Đưa thảo dược', [da('doi_thuoc_bang_thao_duoc', ''), qh(TL, 1)], 'Z'),
     ('Thề giữ bí mật độc đạo', [da('the_giu_bi_mat_doc_dao', 'bạn đã thề giữ bí mật độc đạo của Vạn Diệp'), qh(TL, 2)], 'Z'),
     ('Ăn cắp thuốc giải', [da('an_cap_thuoc_giai', ''), qh(TL, 0, 2), pk('vua')], 'Z')], None, ra_ngoai(5, 'rừng')),
 # C: giáo phái
 NC('C1', 'Người dẫn đường của giáo phái nói ít, chỉ nhìn bạn từ đầu tới chân như kiểm hàng. "Người ngoài mang theo thứ của người ngoài sẽ khiến chướng khí nổi giận. Giao hết đồ cho ta giữ."', None, 'C2', ra_ngoai(5, 'rừng')),
 LC('C2', 'Giao hết đồ cho một người bài ngoại giữ là điều nguy hiểm, nhưng từ chối thì họ không dẫn. Bạn làm gì?', [
     ('Giao hết', [da('giao_het_do_cho_giao_phai', ''), mv('vua'), qh(TL, 1)], 'Z'),
     ('Giao một phần, giấu phần quý', [da('giao_mot_phan_do', ''), qh(TL, 0, 1)], 'Z'),
     ('Từ chối, đổi người dẫn', [da('tu_choi_giao_phai', ''), qh(TL, 0, 1)], 'B1')]),
 # D: tự đi
 CD('D1', 'Chướng khí và độc thú trong rừng không tha người ngoài tự ý bước vào.', 'rat_kho', 'yeu_thu', 'D2', ra_ngoai(6, 'rừng')),
 LC('D2', 'Bạn sống sót nhưng kiệt sức; một nhóm Dũng Sĩ Dạ Hành đã theo dõi từ lâu.', [
     ('Xin họ dẫn nốt đường', [da('xin_dung_si_da_hanh_dan', ''), qh(TL, 1)], 'Z'),
     ('Tự đi nốt, từ chối giúp đỡ', [da('tu_di_het_doc_dao', ''), tt('bi_thuong'), qh(TL, 0, 1)], 'Z')]),
 NC('Z', 'Cuối độc đạo là Thanh Diệp Trại: những căn nhà sàn treo đèn, tiếng trống đồng vọng lên từ xa. Một Tù Trưởng Bản Tộc ra đón, không cười cũng không giận.', TTB, 'Z1', noi('Thanh Diệp Trại Bản Doanh', 'NODE_29')),
 LC('Z1', 'Ông hỏi bạn tới Vạn Diệp vì điều gì. Một câu trả lời sai có thể đổi thái độ của cả bản.', [
     ('Nói thật: tìm thuốc và bí quyết', [da('noi_that_muc_dich_vao_bach_viet', ''), qh(TL, 2)], 'END'),
     ('Nói thật: chạy trốn kẻ truy sát', [da('noi_that_chay_tron', ''), qh(TL, 1), pk('vua')], 'END'),
     ('Nói dối: đến buôn bán', [da('noi_doi_muc_dich_vao_bach_viet', ''), qh(TL, 0, 1)], 'END'),
     ('Im lặng', [da('im_lang_truoc_toc_truong', '')], 'END')], TTB, noi('Thanh Diệp Trại Bản Doanh', 'NODE_29')),
 S('END', 'ket_thuc', 'Tiếng trống đồng dứt. Bạn đã vào, hoặc đã bị giữ ngoài ranh, và cánh cửa chướng khí đã nhớ mặt bạn.', None),
]
chain('VT-C0-07-01', 'Cửa vào Hội Tù Trưởng Vạn Diệp', 'chi_ngoai', [10, 15], 'cua_vao', 'Vạn Diệp khép kín sau chướng khí. Một người ngoài muốn vào phải qua độc đạo và chọn người dẫn đường, mỗi người dẫn mang theo một phe.', BASE, steps, [qh(TL, 1), vv('thuc_hai', 0.008), nl('duoc_lieu', 4, 2)],
      'Chướng khí và độc thú không tha người tự ý bước vào.', 'Chỉ cho người ngoài; mô phỏng nội chiến thân ngoại vs bài ngoại (doc 17); Cổ Thần Minh giữ độc đạo.', 0.03)

# ==================================================================================================
# 02  HỘI TÙ TRƯỞNG VỠ ĐÔI (thành viên, nấc 10-16): thân ngoại vs bài ngoại
# ==================================================================================================
steps = [
 NC('A1', 'Hội Tù Trưởng triệu tập tại Thanh Diệp Trại. Đại Vu Sư kêu gọi đóng chặt chướng khí: ngoại nhân mang theo tai họa, đại kiếp sắp tới, Vạn Diệp phải tự giữ mình. Nhiều tù trưởng bản tộc phản đối: họ cần thuốc, muối, sắt từ bên ngoài.', DVS, 'A2', noi('Thanh Diệp Trại Bản Doanh', 'NODE_29')),
 NC('A2', 'Một Tù Trưởng Bản Tộc kéo bạn ra ngoài, nói nhỏ: "Bản chúng tôi đã đói hai mùa. Nếu cắt đường ngoại nhân, chúng tôi chết trước khi đại kiếp tới."', TTB, 'A3', noi('Diệp Khê Bản', 'PL-BV-T4-001')),
 LC('A3', 'Hội đòi bạn bỏ phiếu bằng tiếng nói của người mạnh nhất. Bạn nghiêng về đâu?', [
     ('Về phía Đại Vu Sư: đóng chướng khí', [phe('theo_chi_thi'), da('ung_ho_dong_chuong_khi', '')], 'B1'),
     ('Về phía các tù trưởng bản tộc: mở đường ngoại nhân', [phe('phan_thien'), da('ung_ho_mo_duong_ngoai_nhan', '')], 'C1'),
     ('Đề nghị một "mùa lễ chung" để cả hai phe cùng ngồi lại', [phe('trung_lap'), da('de_nghi_mua_le_chung', '')], 'D1')], None, noi('Thanh Diệp Trại Bản Doanh', 'NODE_29')),
 # B: đóng chướng khí
 NC('B1', 'Đại Vu Sư nhờ bạn đi tới Vạn Độc Giáo Tổng Đàn để lấy lời ủng hộ của Vạn Độc Giáo, thế lực giữ nhiều độc đạo phía sau.', DVS, 'B2', noi('Thanh Diệp Trại Bản Doanh', 'NODE_29')),
 DV('B2', 'Tới Vạn Độc Giáo Tổng Đàn.', noi('Vạn Độc Giáo Tổng Đàn', 'NODE_32'), 'B3'),
 LC('B3', 'Vạn Độc Giáo đòi một điều kiện: Hội phải giao họ quyền cai quản một độc đạo. Bạn làm gì?', [
     ('Đồng ý', [da('giao_doc_dao_cho_van_doc_giao', ''), qh(VDG, 3), qh(TL, 1)], 'Z'),
     ('Từ chối, tự thuyết phục bằng cách khác', [da('khong_giao_doc_dao', ''), qh(VDG, 0, 1), pk('kho')], 'Z'),
     ('Giả đồng ý để lừa', [da('lua_van_doc_giao', 'bạn đã lừa Vạn Độc Giáo'), qh(VDG, 0, 3)], 'Z')], None, noi('Vạn Độc Giáo Tổng Đàn', 'NODE_32')),
 # C: mở đường
 NC('C1', 'Các tù trưởng bản tộc nhờ bạn đi tới Sương Mù Trấn Thị, nơi thương nhân ngoại duy nhất còn được cho vào, để thương lượng mở đường muối và sắt.', TTB, 'C2', noi('Sương Mù Trấn Thị', 'NODE_30')),
 DV('C2', 'Đón đoàn thương nhân ngoại ở rìa chướng khí.', ra_ngoai(6, 'rừng'), 'C3'),
 CD('C3', 'Giáo phái bài ngoại phục kích đoàn thương nhân.', 'kho', 'npc_truy_sat', 'C4'),
 LC('C4', 'Giữa lúc giáo phái bị đánh lui, thương nhân hỏi: "Chúng tôi giúp được, nhưng đòi mỏ khoáng của các anh làm đảm bảo."', [
     ('Đồng ý để thương nhân giữ mỏ khoáng', [da('giao_mo_cho_thuong_nhan', ''), qh(NSO, 3)], 'Z'),
     ('Từ chối, chỉ trả bằng sản vật', [da('tra_bang_san_vat', ''), qh(NSO, 1)], 'Z'),
     ('Nhân cơ hội, bắt thương nhân làm con tin', [da('bat_thuong_nhan_lam_con_tin', 'bạn đã bắt thương nhân làm con tin'), qh(NSO, 0, 3)], 'Z')], None, ra_ngoai(6, 'rừng')),
 # D: mùa lễ chung
 NC('D1', 'Bạn đề nghị cả hai phe cùng dự lễ "Mùa Tạ Rừng" ở Linh Nhĩ Tộc Thụ Trang, nơi truyền thống cấm đổ máu. Đại Vu Sư và Tù Trưởng Bản Tộc nhìn nhau rất lâu rồi đồng ý.', None, 'D2', noi('Linh Nhĩ Tộc Thụ Trang', 'NODE_31')),
 CD('D2', 'Một nhóm cực đoan của cả hai phe cố phá lễ.', 'rat_kho', 'npc_truy_sat', 'D3', noi('Linh Nhĩ Tộc Thụ Trang', 'NODE_31')),
 LC('D3', 'Lễ vẫn diễn ra. Giữa lúc ấy, Đại Vu Sư và Tù Trưởng Bản Tộc cùng hỏi bạn một điều: nếu phải chọn một người thôi, bạn chọn ai làm người cầm đầu Hội trong thời đại kiếp?', [
     ('Đại Vu Sư', [da('chon_dai_vu_su_cam_dau', ''), ke_vi(DVS, 'giữ vai trò chủ trì'), qh(TL, 1)], 'Z'),
     ('Một Tù Trưởng Bản Tộc', [da('chon_toc_truong_cam_dau', ''), ke_vi(TTB, 'được đề cử lên chủ trì'), qh(TL, 1)], 'Z'),
     ('Không chọn ai, giữ nguyên cân bằng', [da('giu_can_bang_hoi_tu_truong', ''), qh(TL, 2)], 'Z')], None, noi('Linh Nhĩ Tộc Thụ Trang', 'NODE_31')),
 # hội tụ
 NC('Z', 'Tiếng trống đồng gọi các tù trưởng về Thanh Diệp Trại. Quyết định của bạn đã lan khắp các bản; ai nhìn bạn cũng mang theo một ý nghĩa khác.', None, 'Z1', noi('Thanh Diệp Trại Bản Doanh', 'NODE_29')),
 LC('Z1', 'Hội bỏ phiếu lần cuối, và số phiếu chênh nhau rất ít. Một tiếng nói của bạn quyết định.', [
     ('Đóng chướng khí và tập trung phòng thủ', [giu_cuong(), da('quyet_dong_chuong_khi', 'bạn đã quyết đóng chặt chướng khí của Vạn Diệp'), qh(TL, 2), qh(NSO, 0, 2)], 'END'),
     ('Mở độc đạo cho ngoại nhân có điều kiện', [mo_cuong(), da('quyet_mo_doc_dao', 'bạn đã quyết mở độc đạo cho ngoại nhân'), qh(TL, 1), qh(NSO, 2), qh(CTM, 0, 1)], 'END'),
     ('Để Hội tách đôi, mỗi nửa một đường', [da('quyet_tach_doi_hoi', 'bạn đã khiến Hội Tù Trưởng tách đôi'), {'loai': 'tach_the_luc', 'the_luc': TL, 'phan': 'bản tộc thân ngoại'}, qh(TL, 0, 3)], 'END')], DVS, noi('Thanh Diệp Trại Bản Doanh', 'NODE_29')),
 S('END', 'ket_thuc', 'Tiếng trống đồng lặng. Chướng khí vẫn bao quanh Vạn Diệp, nhưng bên trong, mọi thứ đã đổi chiều.', None),
]
chain('VT-C0-07-02', 'Hội Tù Trưởng Vạn Diệp vỡ đôi', 'chi_thanh_vien', [10, 16], 'chia_phe', 'Hội Tù Trưởng chia hai: bản tộc cần ngoại nhân để sống, giáo phái muốn đóng chặt chướng khí; bạn là một tiếng nói mạnh.', BASE, steps, [qh(TL, 1), vv('thuc_hai', 0.01), ch(8)],
      'Quyết định có thể đóng hoặc mở cả một nước.', 'Nội chiến bản tộc chống giáo phái (doc 17, khác Đại Dực); thưởng mới doi_trang_thai_the_luc (chướng khí).', 0.02)

# ==================================================================================================
# 03  LỄ TẠ RỪNG SAU MÙA LŨ (bất kỳ, nấc 4-9, nhân văn)
# ==================================================================================================
steps = [
 NC('A1', 'Mùa lũ vừa qua, nhiều bản dọc khe nước bị cuốn trôi nhà. Ở Diệp Khê Bản, Vu Y Trưởng chuẩn bị lễ "Tạ Rừng" để tiễn những người đã mất, nhưng nhiều người không còn đủ sức dựng lại bàn thờ.', VYT, 'A2', noi('Diệp Khê Bản', 'PL-BV-T4-001')),
 NC('A2', 'Một Dân Bản lớn tuổi nhờ bạn: "Giúp chúng tôi lấy gỗ trầm từ cánh rừng bên kia, nơi thú dữ hay lui tới. Không có gỗ trầm thì lễ không đủ."', 'Dân Bản', 'A3', noi('Diệp Khê Bản', 'PL-BV-T4-001')),
 DV('A3', 'Vào rừng tìm gỗ trầm.', ra_ngoai(4, 'rừng'), 'A4'),
 CD('A4', 'Một bầy thú rừng canh gốc trầm.', 'vua', 'yeu_thu', 'A5'),
 LC('A5', 'Bạn thấy gốc trầm đã chết một nửa, chỉ còn một nhánh. Đốn hết thì cây chết hẳn; chỉ lấy một phần thì không đủ cho lễ.', [
     ('Đốn hết cho đủ lễ', [da('don_het_goc_tram_cho_le', ''), qh(TL, 2)], 'A6'),
     ('Lấy một phần, nói rõ với Vu Y Trưởng', [da('lay_mot_phan_tram', ''), qh(TL, 1)], 'A6'),
     ('Không lấy, mang về cây giống thay thế', [da('khong_don_cay_cuoi', 'bạn đã chọn không đốn cây cuối cùng'), qh(TL, 1), vv('tam_luc', 0.004)], 'A6')], VYT, ra_ngoai(4, 'rừng')),
 NC('A6', 'Đêm lễ: tiếng trống đồng, mùi gỗ trầm, những ngọn đèn nổi trên khe nước. Người già cúi đầu; có người không kìm được khóc.', None, 'A7', noi('Diệp Khê Bản', 'PL-BV-T4-001')),
 LC('A7', 'Vu Y Trưởng mời bạn đặt một ngọn đèn cho người của bạn đã mất.', [
     ('Đặt đèn và nói tên người đã mất', [da('dat_den_cho_nguoi_da_mat', ''), hoi('tam_luc', 0.4)], 'END'),
     ('Đặt đèn, lặng im', [da('dat_den_lang_im', ''), buff('tam_luc', 0.06, 3)], 'END'),
     ('Chỉ đứng nhìn', [da('dung_nhin_le_ta_rung', '')], 'END')], VYT, noi('Diệp Khê Bản', 'PL-BV-T4-001')),
 S('END', 'ket_thuc', 'Khe nước lặng đi, những ngọn đèn trôi xa. Người trong bản nhớ bạn, theo cách ấm áp nhất.', None),
]
chain('VT-C0-07-03', 'Lễ Tạ Rừng của Hội Tù Trưởng Vạn Diệp', 'bat_ky', [4, 9], 'nhan_van', 'Sau mùa lũ, một bản nhỏ của Vạn Diệp cần người giúp dựng lễ tiễn người đã khuất.', BASE, steps, [vv('tam_luc', 0.006), hoi('the_luc', 0.2)], '', 'Chuỗi nhân văn cấp thấp, không có kẻ ác.', 0.04)

# ==================================================================================================
# 04  VU Y VÀ BỆNH LẠ (bất kỳ, nấc 8-12)
# ==================================================================================================
steps = [
 NC('A1', 'Ở Đào Đàm Phủ, một bệnh lạ lan trong các bản: người sốt, da nổi vằn tím. Vu Y Trưởng tuyên bố đó là "tiếng gọi của rừng" và muốn cúng, còn một số người cho rằng nên mua thuốc ngoại.', VYT, 'A2', noi('Đào Đàm Phủ', 'PL-BV-T2-001')),
 NC('A2', 'Một Tù Trưởng Bản Tộc nhờ bạn đi lấy thuốc ngoại; nếu thất bại, bản của ông chết sạch. Nhưng Đại Vu Sư đã ra lệnh: không ai được nhận thuốc của người ngoài.', TTB, 'A3', noi('Đào Đàm Phủ', 'PL-BV-T2-001')),
 LC('A3', 'Bạn chọn gì?', [
     ('Mang thuốc ngoại về bất chấp lệnh', [da('mang_thuoc_ngoai_bat_chap_lenh', ''), qh(TL, 0, 1)], 'B1'),
     ('Tìm cách chữa bằng vu thuật bản địa', [da('chua_bang_vu_thuat', '')], 'C1'),
     ('Tìm nguồn bệnh trước khi quyết', [da('tim_nguon_benh', '')], 'D1')], TTB, noi('Đào Đàm Phủ', 'PL-BV-T2-001')),
 DV('B1', 'Ra Sương Mù Trấn Thị để mua thuốc từ thương nhân ngoại.', noi('Sương Mù Trấn Thị', 'NODE_30'), 'B2'),
 CD('B2', 'Giáo phái bài ngoại chặn đường, cố tịch thu thuốc.', 'kho', 'npc_truy_sat', 'Z'),
 DV('C1', 'Tới Linh Nhĩ Tộc Thụ Trang tìm thầy cúng.', noi('Linh Nhĩ Tộc Thụ Trang', 'NODE_31'), 'C2'),
 LC('C2', 'Thầy cúng đòi một lễ vật lớn: hoặc một vật quý của bạn, hoặc việc bạn phải làm: đi vào Đầm Lầy Tử Vong lấy một loại cỏ.', [
     ('Đưa vật quý', [da('tra_vat_quy_cho_thay_cung', ''), mv('vua')], 'Z'),
     ('Vào Đầm Lầy Tử Vong lấy cỏ', [da('vao_dam_lay_tu_vong', ''), tt('bi_thuong')], 'C3'),
     ('Từ chối, chuyển sang tìm nguồn bệnh', [da('tu_choi_thay_cung', '')], 'D1')], None, noi('Linh Nhĩ Tộc Thụ Trang', 'NODE_31')),
 CD('C3', 'Thủy quái trong Đầm Lầy Tử Vong canh giữ loại cỏ.', 'rat_kho', 'yeu_thu', 'Z', noi('Đầm Lầy Tử Vong Cấm Địa', 'NODE_33')),
 DV('D1', 'Theo dòng nước tìm nguồn bệnh trong rừng.', ra_ngoai(5, 'rừng'), 'D2'),
 CD('D2', 'Nguồn bệnh là một ổ cổ trùng bị ai đó cố tình thả ra.', 'kho', 'yeu_thu', 'D3'),
 LC('D3', 'Có dấu vết người cố ý thả cổ trùng. Bạn làm gì với bằng chứng?', [
     ('Báo Độc Vương', [da('bao_doc_vuong_ve_co_trung', ''), qh(TL, 2)], 'Z'),
     ('Công bố trước các bản', [da('cong_bo_co_trung_cho_cac_ban', ''), qh(TL, 1)], 'Z'),
     ('Giữ kín làm lá bài', [da('giu_bang_chung_co_trung', ''), tin('Bằng chứng về kẻ thả cổ trùng')], 'Z')], None, ra_ngoai(5, 'rừng')),
 NC('Z', 'Bệnh lui dần, hoặc không. Trong các bản, người ta kể chuyện về cách bạn đã chọn.', VYT, 'END', noi('Đào Đàm Phủ', 'PL-BV-T2-001')),
 S('END', 'ket_thuc', 'Dịch bệnh có thể đã qua; ranh giới giữa vu thuật và thuốc ngoại thì vẫn còn đó.', None),
]
chain('VT-C0-07-04', 'Bệnh lạ ở Hội Tù Trưởng Vạn Diệp', 'bat_ky', [8, 12], 'dan_sinh', 'Một bệnh lạ lan trong các bản; vu thuật và thuốc ngoại là hai con đường mà Hội không chịu đi chung.', BASE, steps, [qh(TL, 1), hoi('khi_huyet', 0.3), nl('duoc_lieu', 3, 2)], '', 'Nối nội cục thân ngoại / bài ngoại ở cấp dân sinh.', 0.03)

# ==================================================================================================
# 05  THÚ VƯƠNG NỔI GIẬN (thành viên, nấc 13-16)
# ==================================================================================================
steps = [
 NC('A1', 'Thập Vạn Đại Sơn Thú Vương, một thành viên của Hội, cho biết bầy thú của ông đang bị chọc giận: có người ngoài đã được Hội cho phép vào săn trong vùng thiêng, mà không ai báo cho ông.', TVV, 'A2', noi('Diệp Lâm Châu', 'PL-BV-T3-002')),
 NC('A2', 'Đại Vu Sư cho biết việc cho phép là một thỏa thuận vì lương thực; nhưng nếu Thú Vương nổi giận, hàng ngàn thú sẽ tràn xuống các bản.', DVS, 'A3', noi('Thanh Diệp Trại Bản Doanh', 'NODE_29')),
 LC('A3', 'Hai bên đều nhờ bạn làm trung gian. Bạn làm gì?', [
     ('Đưa người ngoài ra khỏi vùng thiêng', [da('duoi_nguoi_ngoai_khoi_vung_thieng', ''), qh(TVD, 3), qh(TL, 0, 1)], 'B1'),
     ('Thuyết phục Thú Vương nhường vùng săn', [da('thuyet_phuc_thu_vuong_nhuong', ''), qh(TL, 1), qh(TVD, 0, 1)], 'C1'),
     ('Cho Thú Vương tự quyết, đứng bên nhìn', [da('de_thu_vuong_tu_quyet', '')], 'D1')], TVV, noi('Diệp Lâm Châu', 'PL-BV-T3-002')),
 DV('B1', 'Dẫn đoàn người ngoài ra khỏi vùng thiêng.', ra_ngoai(6, 'rừng'), 'B2'),
 CD('B2', 'Đoàn người ngoài không chịu rút, họ có lính bảo vệ.', 'rat_kho', 'npc_truy_sat', 'Z'),
 NC('C1', 'Thú Vương hỏi: "Các ngươi lấy gì bù cho bầy của ta?" Ông muốn một vùng núi mới không ai được săn.', TVV, 'C2', noi('Diệp Lâm Châu', 'PL-BV-T3-002')),
 LC('C2', 'Hội phải đồng ý. Bạn đứng ra bảo đảm không?', [
     ('Bảo đảm bằng danh dự', [da('bao_dam_cho_thu_vuong', ''), qh(TL, 2), qh(TVD, 2)], 'Z'),
     ('Chỉ chuyển lời, không bảo đảm', [da('chi_chuyen_loi_thu_vuong', ''), qh(TVD, 1)], 'Z')]),
 DV('D1', 'Theo bầy thú tới ranh bản bị tấn công.', ra_ngoai(6, 'rừng'), 'D2'),
 CD('D2', 'Bầy thú tràn xuống bản gần nhất.', 'rat_kho', 'yeu_thu', 'D3'),
 LC('D3', 'Giữa trận, Thú Vương hiện thân, nhìn thẳng vào bạn. Bạn làm gì?', [
     ('Giết Thú Vương để cứu bản', [da('giet_thu_vuong', 'bạn đã giết một thành viên của Hội để cứu bản'), sinh_sat('thu_vuong'), ke_vi(TVV, 'bị giết'), qh(TVD, 0, 4), qh(TL, 1)], 'Z'),
     ('Đánh lui, không giết', [da('danh_lui_khong_giet_thu_vuong', ''), qh(TVD, 1), tt('bi_thuong')], 'Z'),
     ('Lùi lại, để bản tự lo', [da('bo_mac_ban_vi_thu_vuong', ''), qh(TL, 0, 2)], 'Z')]),
 NC('Z', 'Rừng yên rồi, hoặc chưa. Hội Tù Trưởng triệu bạn trình bày.', DVS, 'Z1', noi('Thanh Diệp Trại Bản Doanh', 'NODE_29')),
 LC('Z1', 'Đại Vu Sư hỏi bạn có nên rút lại thỏa thuận cho người ngoài săn trong vùng thiêng không.', [
     ('Rút lại hoàn toàn', [da('rut_lai_thoa_thuan_san', ''), qh(TL, 1), qh(TVD, 2)], 'END'),
     ('Giữ nhưng chỉ cho săn ngoài vùng thiêng', [da('giu_thoa_thuan_gioi_han', ''), qh(TL, 2)], 'END'),
     ('Không phát biểu', [da('khong_phat_bieu_ve_thoa_thuan', '')], 'END')], DVS, noi('Thanh Diệp Trại Bản Doanh', 'NODE_29')),
 S('END', 'ket_thuc', 'Rừng thiêng có thể yên, hoặc ngày càng bất an; còn Thú Vương thì sẽ nhớ bạn là ai.', None),
]
chain('VT-C0-07-05', 'Thú Vương nổi giận trong Hội Tù Trưởng Vạn Diệp', 'chi_thanh_vien', [13, 16], 'chia_phe', 'Một thành viên của Hội, Thập Vạn Đại Sơn Thú Vương, nổi giận vì người ngoài vào săn vùng thiêng; bầy thú đang tràn xuống các bản.', BASE, steps, [qh(TL, 1), vv('thuc_hai', 0.01), nl('tai_dia_bao', 4, 1)],
      'Có thể phải giết một thành viên của Hội.', 'Liên hệ Thập Vạn Đại Sơn Thú Vương Điện (C2-13).', 0.02)

# ==================================================================================================
# 06  NGƯỜI NẮM TRẬN CHƯỚNG KHÍ (thành viên, đỉnh cao, nấc 15-17)
# ==================================================================================================
steps = [
 NC('A1', 'Đại Vu Sư kéo bạn xuống tầng thấp nhất của Thanh Diệp Trại, nơi có một vòng trận khắc cổ ngữ: trận chướng khí đã giữ Vạn Diệp khép kín cả ngàn năm, và nó đang yếu đi. Chỉ người đủ mạnh mới giữ nổi nó thêm.', DVS, 'A2', noi('Thanh Diệp Trại Bản Doanh', 'NODE_29')),
 NC('A2', 'Độc Vương, người lâu năm giữ chướng khí bằng độc công, đã kiệt sức. Ông nói: "Ngươi là người duy nhất ta thấy đủ sức. Nhưng giữ trận nghĩa là bị trận giữ lại: ít ra ba mươi ngày, ngươi không rời được."', DV_, 'A3', noi('Thanh Diệp Trại Bản Doanh', 'NODE_29')),
 LC('A3', 'Bạn nhận giữ trận không?', [
     ('Nhận giữ trận', [da('nhan_giu_tran_chuong_khi', 'bạn đã nhận giữ trận chướng khí của Vạn Diệp')], 'B1'),
     ('Từ chối', [da('tu_choi_giu_tran', ''), qh(TL, 0, 1)], 'C1'),
     ('Đề nghị phá trận để Vạn Diệp mở cửa', [da('de_nghi_pha_tran', '')], 'D1')], DV_, noi('Thanh Diệp Trại Bản Doanh', 'NODE_29')),
 # B: giữ trận
 CD('B1', 'Trong ngày đầu, trận phản lại bạn; độc khí trào lên từ đáy.', 'rat_kho', 'yeu_thu', 'B2', noi('Đầm Lầy Tử Vong Cấm Địa', 'NODE_33')),
 LC('B2', 'Giữa trận, một giọng nói từ sâu trong chướng khí cất lên, hứa cho bạn quyền năng nếu để nó thoát ra.', [
     ('Từ chối giọng nói', [da('tu_choi_giong_noi_chuong_khi', ''), qh(TL, 2)], 'B3'),
     ('Nghe nó nói', [da('nghe_giong_noi_chuong_khi', ''), tin('Điều giọng nói chuong khí biết về đại kiếp')], 'B3'),
     ('Chấp nhận quyền năng', [da('nhan_quyen_nang_chuong_khi', 'bạn đã nhận quyền năng từ giọng nói trong chướng khí'), vv('noi_cong', 0.02), tt('trong_thuong')], 'B3')]),
 NC('B3', 'Ba mươi ngày trôi qua. Trận ổn định, nhưng bạn thay đổi theo cách riêng.', DVS, 'Z', noi('Thanh Diệp Trại Bản Doanh', 'NODE_29')),
 # C: từ chối
 NC('C1', 'Độc Vương cười khô: "Ta không trách ngươi." Rồi ông gục xuống, trận yếu đi thấy rõ. Ba bản ngoài rìa bắt đầu bị chướng khí nhạt, độc thú tràn vào.', DV_, 'C2', noi('Thanh Diệp Trại Bản Doanh', 'NODE_29')),
 CD('C2', 'Độc thú tràn vào các bản ngoài rìa.', 'rat_kho', 'yeu_thu', 'Z', ra_ngoai(6, 'rừng')),
 # D: phá trận
 NC('D1', 'Đại Vu Sư nhìn bạn như thấy người điên: "Ngươi biết nó là gì không? Nếu trận vỡ, Vạn Diệp hết đường lui." Độc Vương lại lặng im, rồi gật đầu từ từ: "Ta đã nghĩ vậy từ lâu."', DVS, 'D2', noi('Thanh Diệp Trại Bản Doanh', 'NODE_29')),
 CD('D2', 'Giáo phái bài ngoại đánh úp khi nghe tin bạn định phá trận.', 'rat_kho', 'npc_truy_sat', 'D3', noi('Thanh Diệp Trại Bản Doanh', 'NODE_29')),
 LC('D3', 'Bạn thắng, nhưng trận đã bị tổn hại. Bạn làm gì?', [
     ('Hoàn tất phá trận', [mo_cuong(), da('pha_tran_chuong_khi', 'bạn đã phá trận chướng khí của Vạn Diệp'), qh(TL, 0, 3), qh(CTM, 0, 3), qh(NSO, 3), qh(DCH, 2)], 'Z'),
     ('Giữ nửa trận, cho một số độc đạo', [da('giu_nua_tran', ''), qh(TL, 1)], 'Z')]),
 # Z
 NC('Z', 'Chướng khí quanh Vạn Diệp đã đổi sắc, theo hướng này hay hướng kia. Hội Tù Trưởng triệu họp: ai cũng muốn nghe bạn nói điều cuối.', DVS, 'Z1', noi('Thanh Diệp Trại Bản Doanh', 'NODE_29')),
 LC('Z1', 'Hội đề nghị gì đó cho bạn vì công của bạn. Bạn chọn gì?', [
     ('Được phong làm Người Nắm Trận (chức vụ mới)', [chuc('Người Nắm Trận'), da('nhan_chuc_nguoi_nam_tran', ''), qh(TL, 2)], 'END'),
     ('Xin Hội cho người ngoại nhân một đường sống', [da('xin_duong_song_cho_ngoai_nhan', ''), qh(TL, 1), qh(NSO, 2)], 'END'),
     ('Không nhận gì, chỉ xin được rời đi', [da('khong_nhan_gi_roi_di', '')], 'END')], DVS, noi('Thanh Diệp Trại Bản Doanh', 'NODE_29')),
 S('END', 'ket_thuc', 'Vạn Diệp vẫn còn đó, khép kín hoặc hé cửa; nhưng không còn ai trong Hội coi bạn là người ngoài.', None),
]
chain('VT-C0-07-06', 'Người nắm trận chướng khí của Hội Tù Trưởng Vạn Diệp', 'chi_thanh_vien', [15, 17], 'dinh_cao', 'Trận chướng khí giữ Vạn Diệp khép kín đang yếu đi; chỉ người mạnh nhất mới giữ nổi, nhưng giữ trận là bị trận giữ lại.', BASE, steps, [qh(TL, 2), vv('thuc_hai', 0.015), nl('tai_dia_bao', 5, 2)],
      'Giữ trận có thể phải trả giá bằng sức mạnh hoặc bản ngã.', 'Đỉnh cao; trần nấc 17 theo vùng (top 16, vượt vùng cho phép); loại thưởng mới doi_trang_thai_the_luc (đóng hoặc mở chướng khí).', 0.012)
def _fix_hc():
    pass
lib.luu('C0-07')
