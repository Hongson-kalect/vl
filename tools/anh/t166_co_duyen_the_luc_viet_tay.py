# -*- coding: utf-8 -*-
"""t166: 28 chuỗi 'người mạnh hơn cả vùng' viết tay cho thế lực nhỏ được CHỌN (7 kiểu x 4 thế lực, truyện riêng từng nơi).
Ghi the_gioi/du_lieu/co_duyen_the_luc_viet_tay.json. Dùng helper của t165."""
import json, os
import t165_co_duyen_the_luc_nho as T
H, CV, NG = T.H, T.CV, T.NG
DL = T.DL
hoi, vv, buff, tru, debuff, nlieu, tt, mv, pk, da, bac, tin, ch, qh, gia_nhap, chuc, thay_chu = (T.hoi, T.vv, T.buff, T.tru, T.debuff, T.nlieu, T.tt, T.mv, T.pk, T.da, T.bac, T.tin, T.ch, T.qh, T.gia_nhap, T.chuc, T.thay_chu)
OUT = []
def ld(k): return T.ten_nguoi(H[k]['thu_lanh'][0]) if H[k]['thu_lanh'] else T.pick(CV[k]['chuc_vu'], 1)
def cv(k, *caps): return T.pick(CV[k]['chuc_vu'], *caps)
def viet(k, kieu, ten, tv, mo_ta, steps, thuong, ghi='', canh='', k2=None):
    top = NG[k]['thu_linh']; lo = top + 1
    if lo > 17: raise ValueError(k)
    nac = [lo, min(18, top + (5 if H[k]['tang'] == 'C3' else 6))]
    OUT.append({'id': 'KD-V%03d' % (len(OUT) + 1), 'loai': 'khong_lap_lai', 'kieu_de_xuat': kieu, 'ten': ten, 'the_luc': k, 'ten_the_luc': H[k]['ten'], 'the_luc_phu': k2, 'tang': H[k]['tang'], 'quoc_gia': H[k]['quoc_gia'],
                'thanh_vien': tv, 'suc_manh_so_voi_vung': 'vuot_vung', 'nac': nac, 'xac_suat': 0.02, 'kich_hoat': 'vao_khu', 'khu': {'the_luc': k, 'noi': [n['id_noi'] for n in H[k]['phan_da']['noi'][:3]]},
                'mo_ta': mo_ta, 'buoc': T.build(steps, k, CV[k]['chuc_vu']), 'thuong_hoan_thanh': thuong, 'canh_bao': canh or None, 'ghi_chu': ghi,
                'che_do_gan': 'seed', 'the_luc_goi_y': k, 'xac_suat_kich_hoat_van': 0.75, 'ung_vien_the_luc': [], 'gioi_han_moi_the_luc_moi_van': 2,
                'dieu_kien_trang_thai': ['the_luc_con_ton_tai', 'thu_lanh_con_song'] + (['the_luc_phu_con_ton_tai'] if k2 else []) + (['hai_the_luc_chua_lien_minh'] if kieu == 'hoa_giai' else []),
                'ghi_gan': 'Truyện mang tên riêng nên chỉ chạy ở thế lực mặc định; seed quyết định ván nào kích hoạt (xac_suat_kich_hoat_van), tối đa 2 chuỗi viết tay mỗi thế lực mỗi ván.'})

# ====================== 1. THỬ LÒNG ======================
k = 'C3-08'; viet(k, 'thu_long', 'Hành khất bên cổng Nam Viên', 'chi_ngoai', 'Một lão hành khất ngồi chắn cổng Nam Viên Thiền Tự, không xin ăn mà chỉ nhìn người qua lại.',
    [('nc', 'Lão hành khất hỏi ngươi một câu chẳng liên quan gì: "Đã mạnh đến vậy, đi đường có thấy mệt không?"', None), ('dv', 'Theo lão tới gốc bồ đề sau chùa.', 3, 'núi'),
     ('lc', 'Một nhóm võ tăng giả làm kẻ cướp tới giật bát của lão. Bạn làm gì?', [('Ngăn lại không ra tay nặng', [da('thu_long_tu_bi', ''), qh(k, 3)]), ('Đánh bại hết', [da('thu_long_manh_tay', ''), qh(k, 1)]), ('Đứng nhìn', [da('thu_long_lanh_nhat', ''), qh(k, 0)])]),
     ('nc', 'Lão hành khất chính là %s; ông chắp tay: "Cửa chùa mở cho người xứng đáng."' % ld(k), cv(k, 1))],
    [qh(k, 3), vv('thuc_hai', 0.012), tin('Tàng Kinh Các có một quyển người ngoài hiếm khi được xem'), gia_nhap(k)], 'Thế lực thử người mạnh trước khi mời gia nhập.')
k = 'C3-30'; viet(k, 'thu_long', 'Sư thái bị thương giữa tuyết', 'chi_ngoai', 'Trên đường lên Thiên Lôn Tuyết Lĩnh, một nữ tu áo mai trắng ngã giữa tuyết, kiếm gãy một nửa.',
    [('nc', 'Nữ tu kể mình bị người đuổi giết, xin bạn đưa tới bản doanh Hàn Mai Kiếm Tông.', None), ('dv', 'Dìu bà tới ngã ba tuyết.', 4, 'tuyết'), ('cd', 'Hai kẻ đuổi theo tự xưng là người của chính đạo.', 'kho', 'npc_truy_sat'),
     ('lc', 'Sau trận, bà bảo kẻ đuổi theo nói đúng một phần. Bạn tin ai?', [('Tin nữ tu', [da('tin_nguoi_yeu_the', ''), qh(k, 3)]), ('Tin kẻ đuổi theo, bắt nữ tu', [da('bat_nguoi_gia_yeu', ''), qh(k, 0, 2)]), ('Hỏi thẳng tên bà', [da('hoi_thang_than_phan', ''), qh(k, 2)])]),
     ('nc', 'Bà thú nhận mình là %s, thử lòng người trước khi chọn người kế vị thanh kiếm.' % ld(k), cv(k, 1))],
    [qh(k, 3), vv('hoi_tam', 0.012), nlieu('khoang', 4, 2)], 'Chỉ người ngoài mới bị thử.')
k = 'C3-17'; viet(k, 'thu_long', 'Con thú bị trói', 'chi_ngoai', 'Ngự Thú Các treo một con thú hiếm bị trói trước cổng, nói ai mang đi được thì lấy.',
    [('nc', 'Người giữ cổng nói con thú là của chủ nhân, nhưng "ai đủ tư cách thì cứ dẫn đi".', None), ('dv', 'Đến bãi đất nơi con thú bị trói.', 3, 'rừng'),
     ('lc', 'Con thú thều thào: nó bị bỏ đói đã nhiều ngày. Bạn làm gì?', [('Cho ăn và cởi trói', [da('cuu_thu_bi_trói', ''), qh(k, 3)]), ('Lấy thú đem đi', [da('tranh_thu_cua_nguoi', ''), qh(k, 0, 2)]), ('Hỏi chủ nhân trước khi quyết', [da('hoi_chu_truoc', ''), qh(k, 2)])]),
     ('nc', '%s hiện thân: con thú ấy là thử thách; kẻ tàn nhẫn thì không qua nổi cổng Các.' % ld(k), cv(k, 1))],
    [qh(k, 2), vv('toc_do', 0.008), gia_nhap(k)])
k = 'C3-11'; viet(k, 'thu_long', 'Cửa thử của Mặc Lũy', 'bat_ky', 'Mặc Môn Lũy đặt một cánh cửa khôi lỗi giữa đường, nói ai qua được thì thành khách quý.',
    [('nc', 'Người gác lũy giải thích: cửa chỉ mở bằng tâm, không bằng sức.', None), ('dv', 'Đến cánh cửa khôi lỗi.', 4, 'núi'), ('cd', 'Khôi lỗi hộ pháp không ngừng tấn công.', 'kho', 'khoi_loi'),
     ('lc', 'Cánh cửa mở ra nhưng bên trong có hai lối: một lối dẫn tới kho bảo vật, một lối dẫn tới xưởng.', [('Vào kho bảo vật', [da('tham_cua_cai', ''), qh(k, 0, 1), nlieu('khoang', 4, 2)]), ('Vào xưởng', [da('chon_nghe_hon_cua', ''), qh(k, 2), vv('thuc_hai', 0.008)])])],
    [qh(k, 1), tin('Bản vẽ một cơ quan hiếm')], 'Người ngoài và thành viên đều bị thử, kết quả khác nhau.')

# ====================== 2. KHÁCH KHANH / CHƯỞNG QUẢN ======================
k = 'C3-04'; viet(k, 'khach_khanh', 'Chưởng quản kho tạm của Khang Lạc', 'chi_thanh_vien', 'Tiền Vạn Hưng ốm nặng, trao tạm quyền chưởng quản ngân khố cho bạn, người mạnh nhất trong tiền trang.',
    [('nc', '%s giao bạn chìa khoá kho và dặn: "Đừng để ai biết ta ốm."' % ld(k), cv(k, 1)), ('dv', 'Đến kho bạc ở nơi cách Dực Kinh không xa.', 3, 'đường'), ('cd', 'Có kẻ định phá kho đêm đầu tiên.', 'kho', 'npc_truy_sat'),
     ('lc', 'Ba người xin vay lớn: một thương nhân trung thực nhưng khó khăn, một quan lại đòi nợ cũ, một kẻ đưa lễ vật. Bạn cho ai vay?', [('Thương nhân trung thực', [da('cho_vay_nguoi_ngay_that', ''), qh(k, 2)]), ('Quan lại', [da('cho_vay_vi_ap_luc', ''), qh(k, 1, 0), bac(0.5)]), ('Kẻ đưa lễ vật', [da('nhan_hoi_lo', 'bạn đã nhận hối lộ khi giữ quyền'), qh(k, 0, 2), bac(1.0)])])],
    [ch(10), qh(k, 2), chuc(k, cv(k, 3))], 'Thành viên mạnh vượt vùng được trao quyền tạm.', 'Nắm kho bạc không phải trò đùa.')
k = 'C3-37'; viet(k, 'khach_khanh', 'Bảo tiêu khách khanh Tứ Hải', 'chi_ngoai', 'Tứ Hải Ngân Hào mời bạn làm khách khanh hộ tống chuyến hàng ra biển: trả cao, nhưng có điều khoản.',
    [('nc', '%s đưa bản giao kèo: bạn không được hỏi hàng là gì.' % ld(k), cv(k, 1)), ('dv', 'Tới bến Bồng Lai nhận chuyến hàng.', 4, 'bờ biển'), ('cd', 'Hải đạo tập kích đoàn hàng.', 'kho', 'npc_truy_sat'),
     ('lc', 'Một hòm vỡ ra: bên trong là thứ không nên có trong chuyến hàng. Bạn làm gì?', [('Làm ngơ theo giao kèo', [da('lam_ngo_chuyen_hang_den', ''), qh(k, 3), bac(1.0)]), ('Báo quan phủ', [da('to_giac_chuyen_hang', ''), qh(k, 0, 3)]), ('Giữ thứ đó', [da('chiem_hang_cam', ''), qh(k, 0, 2), nlieu('tai_dia_bao', 4, 1)])])],
    [qh(k, 2), bac(1.0)], 'Người ngoài ký giao kèo; điều khoản đen.')
k = 'C3-03'; viet(k, 'khach_khanh', 'Đúc sư trưởng khách khanh', 'chi_ngoai', 'Lò Đúc Thẩm Gia mời bạn làm khách khanh đúc một thanh danh đao cho thọ yến, vì không ai trong lò đủ sức chịu nhiệt.',
    [('nc', '%s kể: lò ra thanh đao này sẽ được trao cho một đại nhân vật; cần bạn giúp giữ lửa.' % ld(k), cv(k, 1)), ('dv', 'Đến hầm lửa dưới lò đúc.', 3, 'núi'), ('cd', 'Hỏa linh trong hầm nổi loạn.', 'kho', 'yeu_thu'),
     ('lc', 'Thanh đao xong, %s hỏi: giữ lại cho lò hay trao cho người đặt đúc?' % ld(k), [('Trao đúng người đặt', [da('giu_dung_loi_hua_voi_khach', ''), qh(k, 3), ch(0)]), ('Xin giữ thanh đao', [da('doi_phan_thuong_qua_cao', ''), qh(k, 1)]), ('Đề nghị đúc thanh khác', [da('khong_tham', ''), qh(k, 2), vv('thuc_hai', 0.008)])])],
    [qh(k, 2), nlieu('khoang', 4, 2), chuc(k, 'Khách khanh Đúc sư')], 'Khách khanh nhận quyền hạn và ràng buộc.')
k = 'C3-23'; viet(k, 'khach_khanh', 'Dược Vương Hộ Vệ', 'chi_thanh_vien', 'Các chủ Kim Sa Dược Vương Các thăng bạn làm Dược Vương Hộ Vệ, chịu trách nhiệm an toàn một mẻ thuốc quý.',
    [('nc', '%s dặn: mẻ thuốc này cứu một thành, nhưng có kẻ muốn phá.' % ld(k), cv(k, 1)), ('dv', 'Tới vườn thuốc bí mật.', 4, 'sa mạc'), ('cd', 'Kẻ đột nhập định tráo thuốc.', 'kho', 'npc_truy_sat'),
     ('lc', 'Kẻ đột nhập là một Dược sư của chính thế lực. Hắn quỳ xin: "Tôi cần nó cho người nhà." Bạn làm gì?', [('Báo cáo %s' % ld(k), [da('bao_cao_dong_mon', ''), qh(k, 2), ch(8)]), ('Chia thuốc cho hắn', [da('chia_thuoc_vi_tinh', ''), qh(k, 0, 1), hoi('khi_huyet', 0.3)]), ('Bí mật trục xuất hắn', [da('xu_ly_riêng', ''), qh(k, 1)])])],
    [ch(10), qh(k, 2), chuc(k, 'Dược Vương Hộ Vệ')], '', 'Quyền hạn mới, trách nhiệm mới.')

# ====================== 3. BỊ LỢI DỤNG ======================
k = 'C3-06'; viet(k, 'bi_loi_dung', 'Cờ nhờ của Hắc Hổ', 'bat_ky', 'Hắc Hổ Phái nhờ bạn "dẹp kẻ ngáng đường buôn bán" ở Hạc Dương, không nói rõ đó là Kim Đao Môn láng giềng.',
    [('nc', '%s nói nhẹ nhàng: có kẻ chiếm bến sông, bạn chỉ cần "nhắc nhở" họ.' % ld(k), cv(k, 4, 3)), ('dv', 'Tới bến sông mà Hắc Hổ chỉ.', 3, 'bờ sông'), ('cd', 'Đối đầu đệ tử Kim Đao Môn canh bến.', 'kho', 'npc_truy_sat'),
     ('lc', 'Trong số người bị đánh, một người kể: bến đó vốn thuộc Kim Đao Môn, Hắc Hổ chiếm trước. Bạn làm gì?', [('Giúp Hắc Hổ chiếm trọn', [da('thanh_ke_cuoc_cho_ke_manh', 'bạn đã giúp một thế lực thôn tính bến sông của láng giềng'), qh(k, 2, 0), qh('C3-07', 0, 4), bac(1.0)]), ('Rút tay, báo Kim Đao Môn', [da('rut_tay_bao_nguoi_bi_hai', ''), qh(k, 0, 3), qh('C3-07', 3, 0)]), ('Đòi hai bên hoà giải', [da('doi_hoa_giai', ''), qh(k, 0, 0), qh('C3-07', 1, 0)])])],
    [qh(k, 1), vv('thuc_hai', 0.006)], 'Có hệ quả muộn "Người sống sót tìm đến" (41 §12) nếu giúp thôn tính.', k2='C3-07')
k = 'C3-21'; viet(k, 'bi_loi_dung', 'Lệnh phong Thiết Cốt', 'chi_thanh_vien', 'Ô Thiết Sơn nhờ bạn dẫn đệ tử đi "thu thuế" ở một làng gần Thiết Mộc Gia Bảo; dân làng nói đã nộp rồi.',
    [('nc', '%s nói đây là quy tắc; các làng xung quanh đều phải nộp.' % ld(k), cv(k, 3, 4)), ('dv', 'Tới làng chịu thuế.', 3, 'thảo nguyên'), ('cd', 'Dân làng cầm cuốc, gậy chặn đường.', 'vua', 'npc_truy_sat'),
     ('lc', 'Bạn nhận ra làng thật sự không nợ gì; thuế đã bị người trong Thiết Cốt tham ô. Bạn làm gì?', [('Rút quân, báo thủ lĩnh', [da('bao_ve_lang_chong_the_luc_minh', ''), qh(k, 2), ch(6)]), ('Thu thuế như lệnh', [da('thu_thue_oan', 'bạn đã ép một làng nộp thuế oan'), ch(6), qh(k, 2)]), ('Hoàn lại cho dân', [da('hoan_thue_cho_dan', ''), qh(k, 0, 1), vv('thuc_hai', 0.008)])])],
    [ch(6)], '', '')
k = 'C3-31'; viet(k, 'bi_loi_dung', 'Thánh vật trong ngôi miếu cũ', 'bat_ky', 'Âm Quỷ Tông thuê bạn lấy lại "thánh vật bị trộm" từ một ngôi miếu làng.',
    [('nc', '%s nói thánh vật ấy cần cho nghi lễ của tông chủ.' % ld(k), cv(k, 3, 4)), ('dv', 'Tới ngôi miếu cũ ven núi.', 4, 'tuyết'), ('cd', 'Người giữ miếu chống cự.', 'vua', 'npc_truy_sat'),
     ('lc', 'Thánh vật hóa ra là bia mộ của vị tổ làng; Âm Quỷ Tông muốn dùng nó luyện công. Bạn làm gì?', [('Giao cho Âm Quỷ Tông', [da('nhan_thanh_vat_cua_lang', 'bạn đã lấy bia mộ tổ tiên của một làng'), qh(k, 3), bac(1.0)]), ('Trả lại làng', [da('tra_bia_cho_lang', ''), qh(k, 0, 3)]), ('Đập vỡ thánh vật', [da('pha_thanh_vat', ''), qh(k, 0, 2), vv('tam_luc', 0.006)])])],
    [qh(k, 1)], '', 'Ngôi miếu cũ lạnh gáy.')
k = 'C3-02'; viet(k, 'bi_loi_dung', 'Đơn đặt hàng máu của Huyết Đao', 'chi_thanh_vien', 'Huyết Đao Môn giao cho bạn một danh sách "người cần được dạy dỗ" trong một ngôi làng đang chống lại họ.',
    [('nc', '%s đưa danh sách: những kẻ chống lệnh thế lực.' % ld(k), cv(k, 4, 3)), ('dv', 'Tới làng đối kháng.', 3, 'đồng bằng'), ('cd', 'Dân làng liều chết bảo vệ người của họ.', 'vua', 'npc_truy_sat'),
     ('lc', 'Trong danh sách có tên một thầy thuốc từng cứu người của chính Huyết Đao Môn. Bạn làm gì?', [('Theo lệnh', [da('giet_nguoi_theo_danh_sach', 'bạn đã giết người theo lệnh thế lực'), ch(10), qh(k, 2)]), ('Cố tình bỏ sót', [da('lam_ngo_danh_sach', ''), ch(2)]), ('Phản đối công khai', [da('phan_doi_menh_lenh', ''), qh(k, 0, 3), pk('kho')])])],
    [ch(6)], '', 'Mệnh lệnh có thể phải trả giá bằng người vô tội.')

# ====================== 4. KẺ YẾU NHÌN NGƯỜI MẠNH ======================
k = 'C4-02'; viet(k, 'ke_yeu_nhin', 'Võ quán và vị khách lớn', 'bat_ky', 'Lạc Nhạn Võ Quán nghe bạn tới, ai cũng đổi giọng: có người tâng bốc, có người sợ, có người thì thầm hận.',
    [('nc', '%s kính cẩn xin bạn chỉ dạy các học viên (đều là người lớn).' % ld(k), cv(k, 1)), ('nc', 'Một học viên lớn tuổi nói nhỏ: thầy sợ bạn cướp danh tiếng quán.', cv(k, 5, 6)), ('dv', 'Giữ một buổi luyện ngoài sân.', 3, 'đồng bằng'),
     ('lc', 'Bạn muốn làm gì?', [('Chỉ dạy thật lòng', [da('day_het_long', ''), qh(k, 3), vv('thuc_hai', 0.006)]), ('Chỉ dạy nửa vời', [da('giu_bi_quyet', ''), qh(k, 1)]), ('Khoe sức mạnh', [da('khoe_manh_voi_ke_yeu', ''), qh(k, 0, 1)])])],
    [qh(k, 2)])
k = 'C4-06'; viet(k, 'ke_yeu_nhin', 'Phí che chở', 'bat_ky', 'Vân Cảng Ngô Đao Môn lén đưa bạn một túi tiền, mong bạn cho phép họ mượn danh khi gặp rắc rối.',
    [('nc', '%s thì thầm: có kẻ định thôn tính võ môn nhỏ này.' % ld(k), cv(k, 1)), ('dv', 'Tới nơi kẻ ép võ môn hay lui tới.', 3, 'đường'), ('cd', 'Kẻ ép võ môn rút đao.', 'vua', 'npc_truy_sat'),
     ('lc', 'Võ môn xin bạn cho mượn danh lâu dài. Bạn làm gì?', [('Đồng ý', [da('cho_muon_danh', ''), qh(k, 3)]), ('Từ chối', [da('khong_cho_muon_danh', ''), qh(k, 1)]), ('Nhận tiền rồi bỏ đi', [da('an_tien_ke_yeu', 'bạn đã nhận tiền của kẻ yếu rồi bỏ đi'), qh(k, 0, 2), bac(0.5)])])],
    [qh(k, 1)])
k = 'C4-04'; viet(k, 'ke_yeu_nhin', 'Trại tiêu tặc quỳ lạy', 'bat_ky', 'Tử Vong Hác Tiêu Tặc Trại cử người ra đường quỳ lạy khi bạn đi ngang, dâng đủ thứ.',
    [('nc', '%s run run xin bạn tha cho trại vì họ chỉ cướp để ăn.' % ld(k), cv(k, 1)), ('dv', 'Tới trại xem thực hư.', 3, 'núi'), ('cd', 'Một nhóm trong trại không chịu cúi đầu.', 'vua', 'npc_truy_sat'),
     ('lc', 'Bạn thấy trại nghèo đói và có nhiều người tàn tật. Bạn làm gì?', [('Tha và cho lương', [da('tha_ca_trai_cuop', ''), qh(k, 3)]), ('Giải tán trại', [da('giai_tan_trai_cuop', ''), qh(k, 0, 3)]), ('Nhận làm "chủ" của trại', [da('nhan_lam_chu_trai_cuop', ''), qh(k, 3), pk('de')])])],
    [qh(k, 1)])
k = 'C4-13'; viet(k, 'ke_yeu_nhin', 'Treo cờ dưới tên bạn', 'bat_ky', 'Hắc Thạch Lạc Đà Bang xin bạn đi đầu đoàn để cờ bạn che chở cả đoàn qua sa mạc.',
    [('nc', '%s hứa chia lợi nhuận; kể có nhiều cường hào đòi phí trên đường.' % ld(k), cv(k, 1)), ('dv', 'Tới điểm tập kết đoàn lạc đà.', 3, 'sa mạc'), ('cd', 'Cường hào chặn đường đòi phí.', 'vua', 'npc_truy_sat'),
     ('lc', 'Giữa đường, bạn phát hiện một thương nhân trong đoàn buôn hàng cấm. Bạn làm gì?', [('Tố giác với đoàn', [da('to_giac_hang_cam', ''), qh(k, 2)]), ('Làm ngơ', [da('lam_ngo_hang_cam', ''), qh(k, 1), bac(0.5)]), ('Buộc hắn bỏ hàng', [da('buoc_bo_hang_cam', ''), qh(k, 2), vv('thuc_hai', 0.006)])])],
    [qh(k, 2)])

# ====================== 5. HOÀ GIẢI ======================
def hoagiai(k, k2, ten, mo_ta, nguyen, ve1, ve2):
    viet(k, 'hoa_giai', ten, 'bat_ky', mo_ta,
         [('nc', '%s kể: %s' % (ld(k), ve1), cv(k, 1)), ('nc', '%s kể một khác: %s' % (ld(k2), ve2), cv(k2, 1)), ('dv', 'Tới nơi tranh chấp.', 4, 'đồng bằng'),
          ('lc', 'Cả hai đều có phần đúng. Bạn chọn thế nào?', [('Đứng về %s' % H[k]['ten'], [da('chon_ben_manh', ''), qh(k, 3), qh(k2, 0, 3)]), ('Đứng về %s' % H[k2]['ten'], [da('chon_ben_yeu', ''), qh(k, 0, 3), qh(k2, 3)]), ('Ép hai bên chia đôi', [da('chia_deu', ''), qh(k, 1), qh(k2, 1)]), ('Bỏ đi, mặc họ', [da('bo_mac_hai_ben', ''), qh(k, 0), qh(k2, 0)])])],
         [vv('thuc_hai', 0.008), nlieu('khoang', 4, 1)], k2=k2)
hoagiai('C3-07', 'C3-06', 'Hai môn phái Hạc Dương', 'Kim Đao Môn và Hắc Hổ Phái tranh nhau một bến buôn bán trên cùng con sông.', 'bến sông', 'Hắc Hổ chiếm bến trước, Kim Đao Môn buôn bán ở đó lâu đời.', 'Kim Đao Môn xả rác, lại bỏ tiền hối lộ quan phủ.')
hoagiai('C3-19', 'C3-20', 'Kỵ đao và huyết lang', 'Hãn Hải Kỵ Đao Lũy và Khắc Liệt Huyết Lang Tộc tranh một bãi cỏ mùa đông.', 'bãi cỏ', 'Huyết Lang Tộc lấn bãi cỏ mùa đông mà họ đã giữ ba năm.', 'Kỵ Đao Lũy chiếm giữ nguồn nước duy nhất.')
hoagiai('C3-24', 'C3-25', 'Huyết Kiếm và Kim Sa', 'Sa Lạc Huyết Kiếm Môn và Sa Đà Kim Sa Tộc tranh nhau con đường tới ốc đảo.', 'đường ốc đảo', 'Kim Sa Tộc thu phí đường quá cao.', 'Huyết Kiếm Môn cướp đoàn hàng của chúng ta.')
hoagiai('C4-03', 'C4-07', 'Hai bang thủy', 'Trường Hà Thủy Hầu Bang và Phong Cầu Ngư Bá Bang tranh khúc sông đánh cá.', 'khúc sông', 'Ngư Bá Bang đánh cá quá mức, cạn cả khúc sông.', 'Thủy Hầu Bang bắt thuyền lạ nộp phí vô lý.')

# ====================== 6. ÂN OÁN CŨ ======================
k = 'C3-14'; viet(k, 'an_oan_cu', 'Chiếc đàn của Yến Gia', 'bat_ky', 'Ở Cô Lam – Bích Hồ, bạn vô tình nhặt một chiếc đàn cũ; chủ cũ là người Yến Gia đã bị khai trừ.',
    [('nc', 'Một bà lão gia nhân kể chuyện cũ: con gái cả Yến Gia bỏ nhà, người nhà không tha thứ.', None), ('dv', 'Tới ngôi mộ nhỏ ven hồ.', 3, 'hồ'), ('cd', 'Người của Yến Gia phục kích vì tưởng bạn mang tin dữ.', 'vua', 'npc_truy_sat'),
     ('lc', '%s đứng trước mộ. Bạn làm gì với chiếc đàn?' % ld(k), [('Trả cho Yến Gia', [da('tra_dan', ''), qh(k, 3)]), ('Chôn cùng mộ', [da('chon_dan_cung_mo', ''), qh(k, 0, 0), buff('thuc_hai', 0.08, 5)]), ('Giữ lại', [da('giu_dan_nguoi_chet', ''), qh(k, 0, 2)])])],
    [qh(k, 1), vv('tam_luc', 0.008)], 'Ân oán gia đình chưa kết thúc.')
k = 'C3-16'; viet(k, 'an_oan_cu', 'Hai thanh đao một lời thề', 'bat_ky', 'Phách Đao Môn có một lời thề cũ với một thế gia đã sụp đổ; hậu duệ còn lại tìm tới nhờ bạn.',
    [('nc', 'Hậu duệ nói Phách Đao Môn từng thề cứu nhà họ nhưng nuốt lời.', None), ('dv', 'Tới đình làng nơi đã lập lời thề.', 3, 'bờ sông'), ('cd', 'Người Phách Đao Môn xuất hiện chặn lại.', 'kho', 'npc_truy_sat'),
     ('lc', '%s nói lời thề ấy đã hết hiệu lực vì chủ cũ phản trước. Bạn tin ai?' % ld(k), [('Ủng hộ hậu duệ', [da('ung_ho_nguoi_bi_boi_uoc', ''), qh(k, 0, 3)]), ('Ủng hộ Phách Đao Môn', [da('ung_ho_the_luc_manh', ''), qh(k, 3)]), ('Đòi xem chứng cứ', [da('doi_chung_cu', ''), qh(k, 1)])])],
    [vv('thuc_hai', 0.01)])
k = 'C3-12'; viet(k, 'an_oan_cu', 'Chiếc áo vũ của người cũ', 'bat_ky', 'Tùng Trung Ám Vũ Môn giữ một chiếc áo thêu vũ y của một nữ tướng đã khuất; có người tới đòi.',
    [('nc', 'Một người lạ nói chiếc áo ấy là kỷ vật của mẹ ông, bị Ám Vũ Môn cướp từ năm nào.', None), ('dv', 'Tới tế đàn nơi chiếc áo được thờ.', 3, 'núi'), ('cd', 'Đệ tử Ám Vũ canh áo.', 'kho', 'npc_truy_sat'),
     ('lc', '%s kể một câu chuyện khác: áo được tặng, không phải cướp. Bạn làm gì?' % ld(k), [('Trả áo cho người lạ', [da('tra_vat_cho_nguoi_than', ''), qh(k, 0, 3)]), ('Để áo ở lại', [da('de_vat_o_lai', ''), qh(k, 3)]), ('Chia đôi: áo ở lại, bức thư theo người lạ', [da('chia_ky_vat', ''), qh(k, 1)])])],
    [vv('thuc_hai', 0.008)])
k = 'C3-35'; viet(k, 'an_oan_cu', 'Lời nguyền trên mai rùa', 'bat_ky', 'Bích Hải Thần Quy Môn có một mối thù với một đảo láng giềng đã kéo dài ba đời.',
    [('nc', 'Một ngư dân kể về trận chìm tàu đã chia hai nhà.', None), ('dv', 'Tới đảo nơi hai nhà từng chạm mặt.', 4, 'đảo'), ('cd', 'Hai nhóm cùng lúc xuất hiện.', 'kho', 'npc_truy_sat'),
     ('lc', '%s và người bên đảo cùng nhìn bạn chờ quyết định. Bạn làm gì?' % ld(k), [('Đứng về Thần Quy Môn', [da('chon_the_luc_biet_ro', ''), qh(k, 3)]), ('Đứng về đảo', [da('chon_dao', ''), qh(k, 0, 3)]), ('Kể lại sự thật cho cả hai', [da('noi_su_that_thu_oan', ''), qh(k, 2), vv('thuc_hai', 0.01)])])],
    [vv('tam_luc', 0.008)])

# ====================== 7. CẦU VIỆN ======================
k = 'C4-01'; viet(k, 'cau_vien', 'Dược Hiệu sắp đóng cửa', 'chi_ngoai', 'Bách Thảo Dược Hiệu nợ nần chồng chất, chủ hiệu tìm một người ngoài đủ mạnh để cầu cứu.',
    [('nc', '%s kể: một thương hội ép bán thuốc rẻ để thôn tính hiệu.' % ld(k), cv(k, 1)), ('dv', 'Tới kho thuốc đã bị phong toả.', 3, 'đồng bằng'), ('cd', 'Người thương hội chặn kho.', 'kho', 'npc_truy_sat'),
     ('lc', 'Cứu hiệu hay mặc kệ? Nếu cứu, bạn nhận gì?', [('Cứu và không nhận gì', [da('cuu_mien_phi', ''), qh(k, 3), vv('thuc_hai', 0.008)]), ('Cứu và nhận cổ phần', [da('cuu_lay_co_phan', ''), qh(k, 1), bac(1.0)]), ('Mặc kệ', [da('khong_cuu_the_luc_yeu', ''), qh(k, 0)])])],
    [qh(k, 1), tin('Công thức Dược Hiệu muốn trao nếu được cứu')], '', 'Quyết định của bạn có thể làm một thế lực biến mất.')
k = 'C4-09'; viet(k, 'cau_vien', 'Dệt phường mất thợ', 'bat_ky', 'Tố Sa Dệt Phường mất hết thợ giỏi vì có người ép bỏ nghề; chủ phường tìm người mạnh nhờ giúp.',
    [('nc', '%s nói nếu không có bạn, phường sẽ bị giải thể.' % ld(k), cv(k, 1)), ('dv', 'Tới xưởng nơi thợ bị giữ.', 3, 'bờ sông'), ('cd', 'Kẻ ép thợ cầm gậy chặn cửa.', 'vua', 'npc_truy_sat'),
     ('lc', 'Thợ được cứu muốn đổi chủ phường; chủ phường xin bạn giữ họ lại. Bạn nói gì?', [('Giữ lời chủ phường', [da('ung_ho_chu', ''), qh(k, 2)]), ('Cho thợ chọn tự do', [da('tu_do_cho_tho', ''), qh(k, 1), vv('thuc_hai', 0.006)])])],
    [qh(k, 2)])
k = 'C4-24'; viet(k, 'cau_vien', 'San hô đang chết', 'bat_ky', 'Triều Tịch San Hô Phường báo san hô đang chết dần; có kẻ đang phá rạn để lấy ngọc.',
    [('nc', '%s nói chỉ có người đủ mạnh mới xuống được tận rạn sâu.' % ld(k), cv(k, 1)), ('dv', 'Tới rạn san hô.', 3, 'bờ biển'), ('cd', 'Kẻ phá rạn xuất hiện.', 'vua', 'npc_truy_sat'),
     ('lc', 'Kẻ phá rạn bị bắt, nói rằng hắn cần ngọc để cứu người. Bạn làm gì?', [('Tha và bảo vệ rạn', [da('tha_ke_pha_ran', ''), qh(k, 2)]), ('Giao cho phường xử', [da('giao_ke_pha_ran', ''), qh(k, 3)]), ('Giúp hắn lấy một viên', [da('lay_ngoc_cuu_nguoi', ''), qh(k, 0, 1)])])],
    [qh(k, 1), nlieu('tai_dia_bao', 3, 1)])
k = 'C4-18'; viet(k, 'cau_vien', 'Hội khổ hành lạc đường', 'bat_ky', 'Nguyệt Nha Khổ Hành Hội đi khổ hạnh qua núi tuyết thì mắc kẹt vì bão; trưởng hội nhờ bạn dẫn đường.',
    [('nc', '%s thú nhận: hội đi khổ hành hai năm, giờ không đủ sức ra khỏi núi.' % ld(k), cv(k, 1)), ('dv', 'Tìm đoàn người ở đèo cao.', 4, 'tuyết'), ('cd', 'Quái tuyết chặn đường.', 'vua', 'yeu_thu'),
     ('lc', 'Một người trong hội đã tắt thở. Bạn làm gì?', [('Mang xác về', [da('mang_xac_ve', ''), qh(k, 3), tru('the_luc', 0.3)]), ('Chôn tại chỗ', [da('chon_tai_cho', ''), qh(k, 2)]), ('Bỏ lại để cứu người sống', [da('bo_xac_cuu_nguoi_song', ''), qh(k, 2)])])],
    [qh(k, 2), vv('tam_luc', 0.008)])

out = {'trang_thai': 'de_xuat_2026-11-20_viet_tay_chua_duyet', 'ghi_chu': 'Bảy kiểu "người mạnh hơn cả vùng" viết tay cho thế lực nhỏ được chọn (doc 42 §3, §8). Mỗi chuỗi nhắc quan hệ thật với thế lực; thành viên / người ngoài theo trường thanh_vien.',
       'kieu': {'thu_long': 'thử lòng', 'khach_khanh': 'mời làm khách khanh / chưởng quản', 'bi_loi_dung': 'bị lợi dụng thôn tính', 'ke_yeu_nhin': 'kẻ yếu nhìn người mạnh', 'hoa_giai': 'hoà giải', 'an_oan_cu': 'ân oán cũ', 'cau_vien': 'thế lực cầu viện'}, 'chuoi': OUT}
json.dump(out, open(DL + '/co_duyen_the_luc_viet_tay.json', 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
import collections
print('viết tay', len(OUT), collections.Counter(c['kieu_de_xuat'] for c in OUT), collections.Counter(c['thanh_vien'] for c in OUT), 'thế lực', len({c['the_luc'] for c in OUT} | {c['the_luc_phu'] for c in OUT if c['the_luc_phu']}))
