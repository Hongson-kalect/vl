# -*- coding: utf-8 -*-
"""t168: BỘ MẪU THAM SỐ cơ duyên thế lực nhỏ (thay 236 chuỗi sinh sẵn + 28 chuỗi viết tay mang tên riêng).
Mỗi mẫu có chỗ trống ({the_luc}, {chuc_vu_*}, {su_vat}, ..., {slot}) và kho giá trị (slots). Tên nhiệm vụ CHỈ theo thế lực (không tên người).
Ghi the_gioi/du_lieu/co_duyen_mau_the_luc.json. Dùng t169 để 'tạo ván' (gán mẫu vào thế lực theo seed và điền chỗ trống)."""
import json, os
D = os.path.dirname(os.path.abspath(__file__)); DL = os.path.normpath(D + '/../../the_gioi/du_lieu')
# ---------- helper thưởng (dùng chỗ trống cho id thế lực) ----------
def hoi(cs, p): return {'loai': 'hoi', 'chi_so': cs, 'ti_le': p}
def vv(cs, p): return {'loai': 'tang_vinh_vien', 'chi_so': cs, 'ti_le': p}
def buff(cs, p, ng): return {'loai': 'buff', 'chi_so': cs, 'ti_le': p, 'ngay': ng}
def tru(cs, p): return {'loai': 'tru', 'chi_so': cs, 'ti_le': p}
def nl(nhom, so=1): return {'loai': 'nguyen_lieu', 'nhom': nhom, 'dai': 'auto', 'so': so}
def tt(b): return {'loai': 'thuong_tich', 'bac': b}
def pk(k): return {'loai': 'phuc_kich', 'do_kho': k}
def da(ma, mo=''): return {'loai': 'dau_an', 'ma': ma, 'mo_ta': mo}
def bac(h): return {'loai': 'bac_theo_dai', 'he_so': h}
def tin(x): return {'loai': 'tiet_lo_tin', 'noi_dung': x}
def ch(n): return {'loai': 'cong_hien', 'diem': n}
def qh(hc=0, th=0): return {'loai': 'doi_quan_he', 'the_luc': '{id}', 'hao_cam': hc, 'thu_han': th}
def qh2(hc=0, th=0): return {'loai': 'doi_quan_he', 'the_luc': '{id_phu}', 'hao_cam': hc, 'thu_han': th}
def gia_nhap(): return {'loai': 'gia_nhap', 'the_luc': '{id}'}
def chuc(ten): return {'loai': 'de_nghi_chuc_vu', 'the_luc': '{id}', 'chuc_vu': ten}
def ke_vi(ten): return {'loai': 'ke_vi', 'the_luc': '{id}', 'chuc_vu': ten}
def mo_cao(): return {'loai': 'mo_chuoi_cao', 'the_luc': '{id_cao}', 'chuoi': 'MAU-' + '{id_cao}'}

def vt(r, mt): return {'kieu': 'ngau_nhien_gan', 'ban_kinh_km': r, 'tranh': 'cong_trinh_co_san', 'moi_truong': mt, 'bien_mat_khi': 'xong_buoc'}
def build(steps):
    out = []
    for i, st in enumerate(steps):
        sid = 'S%d' % (i + 1); nxt = ('S%d' % (i + 2)) if i + 1 < len(steps) else None; k = st[0]
        base = {'id': sid, 'mo_ta': st[1], 'npc': None, 'vi_tri': None, 'yeu_cau': None, 'thuong_buoc': [], 'tiep': nxt}
        if k == 'nc': base.update(loai='noi_chuyen', npc={'chuc_vu': st[2], 'the_luc': '{id}'} if len(st) > 2 and st[2] else None)
        elif k == 'dv': base.update(loai='den_vi_tri', vi_tri=vt(st[2], st[3]))
        elif k == 'cd': base.update(loai='chien_dau', yeu_cau={'thuc_the_nhiem_vu': st[3], 'do_kho': st[2]})
        elif k == 'lc': base.update(loai='lua_chon', yeu_cau={'lua_chon': [{'nhan': n, 'thuong': t} for n, t in st[2]]})
        elif k == 'cho': base.update(loai='cho', thoi_gian_ngay=st[2])
        else: raise ValueError(k)
        out.append(base)
    return out

VOCAB = {   # kho giá trị theo kiểu lĩnh vực (8 kiểu)
 'mon_phai': dict(lv=['kiem_dao_phai', 'phat_mon', 'tu_hanh'], su_vat=['bí kíp truyền thừa', 'thanh kiếm cũ của tổ sư', 'cuộn kinh thủ bút'], bi_mat=['một trang tâm pháp bị xé mất', 'tên người đã mang bí kíp ra ngoài'], ke_gay_roi=['nhóm đệ tử bất mãn', 'một nhóm kẻ lạ cải trang thành khách hành hương'], ke_manh=['một cao thủ ngoại đạo nấc cao', 'một tiền bối ẩn dật bị thù oán đẩy ra ngoài'], moi_truong=['núi', 'rừng'], nl=['khoang', 'tai_dia_bao']),
 'duoc': dict(lv=['dan_duoc'], su_vat=['mẻ thảo dược quý', 'mẻ đan chưa kịp xuất lò', 'bình thuốc gia truyền'], bi_mat=['công thức đan thất truyền', 'nơi trồng một loại thảo dược hiếm'], ke_gay_roi=['bọn trộm thuốc', 'đám thương nhân ép giá'], ke_manh=['một đan sư độc hành đem theo độc dược mạnh', 'một đại phu bị trục xuất mang theo hận cũ'], moi_truong=['rừng', 'đồng bằng'], nl=['duoc_lieu', 'tai_dia_bao']),
 'ma_sat': dict(lv=['ma_giao_sat_thu', 'sat_thu_mat_dao'], su_vat=['huyết lệnh', 'chiếc nhẫn tín vật', 'mảnh lệnh bài đen'], bi_mat=['sổ ghi tên các mục tiêu', 'nơi cất giấu một khoản tiền thuê giết'], ke_gay_roi=['kẻ phản bội trong hàng ngũ', 'nhóm sát thủ tự do giành việc'], ke_manh=['một sát thủ kỳ cựu đã lùi khỏi giang hồ', 'một kẻ săn thưởng nấc cao'], moi_truong=['hang', 'núi'], nl=['khoang', 'tai_dia_bao']),
 'tac': dict(lv=['tho_phi', 'hai_tac_thuy_phi'], su_vat=['kho chiến lợi phẩm', 'chiếc thuyền cướp được', 'chiếc rương chôn dưới đất'], bi_mat=['bản đồ tới một kho lớn hơn', 'tên kẻ chỉ điểm'], ke_gay_roi=['băng nhóm đối thủ', 'toán lính đánh thuê'], ke_manh=['một thủ lĩnh hải đạo nấc cao', 'một tướng lục lâm đã bị truy nã'], moi_truong=['bờ biển', 'núi'], nl=['khoang', 'tai_dia_bao']),
 'thuong': dict(lv=['thuong_tai_chinh', 'tieu_cuc', 'van_tai_lac_da'], su_vat=['chuyến hàng lớn', 'rương ngân phiếu', 'đoàn lạc đà chở hàng quý'], bi_mat=['một cuốn sổ ghi các khoản nợ không minh bạch', 'một hợp đồng ngầm với kẻ lạ'], ke_gay_roi=['đám cướp đường', 'tay thương nhân đối thủ thuê người'], ke_manh=['một thương nhân ngầm có hậu thuẫn mạnh', 'một tiêu sư kỳ cựu bị phản bội'], moi_truong=['đường', 'sa mạc'], nl=['khoang', 'duoc_lieu']),
 'tho': dict(lv=['ren_binh_khi', 'co_quan', 'det_may_am_khi'], su_vat=['mẻ thép đặc biệt', 'bản vẽ cơ quan', 'khối vải dệt hiếm'], bi_mat=['bản vẽ một cơ quan thất truyền', 'cách pha một loại thép hiếm'], ke_gay_roi=['kẻ cạnh tranh phá lò', 'đám trộm vặt'], ke_manh=['một cơ quan sư lạc lối với khôi lỗi nấc cao', 'một thợ rèn lão luyện đã bị ruồng bỏ'], moi_truong=['núi', 'bờ sông'], nl=['khoang', 'tai_dia_bao']),
 'thu_doc': dict(lv=['ngu_thu', 'doc_co_vu'], su_vat=['thú non quý', 'bình cổ trùng', 'hạt giống độc thảo'], bi_mat=['phương pháp thuần thú / nuôi cổ thất truyền', 'nơi một bầy thú hiếm sinh sản'], ke_gay_roi=['kẻ săn trộm', 'nhóm đối thủ tranh vùng nuôi'], ke_manh=['một cổ vương mất khống chế', 'một thú vương trốn khỏi chuồng'], moi_truong=['rừng', 'đầm'], nl=['duoc_lieu', 'tai_dia_bao']),
 'dan_nghe': dict(lv=['hao_toc_khai_mo', 'ngoc_trai_hai_san', 'lang_nhan', 'man_toc'], su_vat=['mạch khoáng', 'mẻ ngọc', 'mùa vụ cuối năm'], bi_mat=['một mạch lộ thiên chưa ai biết', 'nơi có mẻ ngọc quý'], ke_gay_roi=['toán người xâm chiếm', 'đám buôn lậu'], ke_manh=['một đội quân thám hiểm nấc cao', 'một tù trưởng bị mất đất'], moi_truong=['núi', 'bờ biển'], nl=['khoang', 'duoc_lieu']),
}
ALL_LV = sorted({l for v in VOCAB.values() for l in v['lv']})
TEMPLATES = []
def tm(ma, kieu, tv, sm, kv, lv, tang, ten, mo_ta, steps, thuong, slots=None, phu=None, ts=1.0, canh='', ghi=''):
    """phu: None | 'cung_nuoc' (cần thế lực láng giềng cùng nước) | 'cung_nut' (ưu tiên chung nút bản đồ). lv: 'archetype' (dùng VOCAB theo lĩnh vực của thế lực) | danh sách lĩnh vực | None (mọi lĩnh vực)."""
    TEMPLATES.append({'ma': ma, 'kieu': kieu, 'thanh_vien': tv, 'suc_manh_so_voi_vung': sm, 'kieu_vuot': kv, 'linh_vuc': lv, 'tang': tang, 'ten': ten, 'mo_ta': mo_ta, 'buoc': build(steps), 'thuong_hoan_thanh': thuong,
                      'slots': slots or {}, 'the_luc_phu': phu, 'trong_so': ts, 'canh_bao': canh or None, 'ghi_chu': ghi})
AR = 'archetype'; C34 = ['C3', 'C4']; C4 = ['C4']; C3 = ['C3']
# ======================= 7 mẫu gốc (từ t165) =======================
tm('M01', 'noi_bo', 'chi_thanh_vien', 'trong_vung', None, AR, C34, 'Việc nội bộ của {the_luc}', '{chuc_vu_giao} giao riêng cho bạn một việc nhạy cảm của {the_luc}, không muốn người ngoài biết.',
   [('nc', '{chuc_vu_giao} dặn bạn đi tìm lại {su_vat} bị thất lạc, đừng để người ngoài đồn thổi.', '{chuc_vu_giao}'), ('dv', 'Đến nơi cuối cùng thấy {su_vat}.', 4, '{moi_truong}'), ('cd', 'Dọn {ke_gay_roi} đang canh giữ.', 'vua', 'npc_truy_sat'),
    ('lc', 'Bạn tìm lại được {su_vat} nhưng cũng thấy bằng chứng một người trong {the_luc} đã bán nó. Bạn làm gì?', [('Giao lại đúng cho {chuc_vu_giao}', [ch(5), qh(2), da('trung_thanh_voi_the_luc')]), ('Giữ bằng chứng, nói riêng với {chuc_vu_thu_linh}', [ch(3), qh(1), da('khong_che_giau_bang_chung'), tin('Bằng chứng về kẻ bán đứng nội bộ')]), ('Bí mật bán bằng chứng cho đối thủ', [qh(0, 2), bac(0.5), da('ban_dung_the_luc_minh', 'bạn đã phản bội thế lực của mình')])])],
   [ch(8), qh(2), vv('thuc_hai', 0.004), nl('{nl1}', 2)])
tm('M02', 'nho_va', 'chi_ngoai', 'trong_vung', None, AR, C34, 'Lời nhờ vả vượt khỏi bức tường {the_luc}', 'Một người của {the_luc} tìm tới bạn vì bạn không thuộc thế lực nào, nhờ làm điều người trong không tiện làm.',
   [('nc', 'Người đó nhờ bạn mang {su_vat} ra khỏi {the_luc} trước khi bị phát hiện.', '{chuc_vu_thieu_chu}'), ('dv', 'Tới điểm giao hẹn.', 4, '{moi_truong}'), ('cd', 'Có kẻ đã đánh hơi, dẫn {ke_gay_roi} tới chặn.', 'vua', 'npc_truy_sat'),
    ('lc', 'Người nhờ bạn đã chết hoặc bị bắt. Bạn xử lý {su_vat} ra sao?', [('Trả về cho {the_luc}', [qh(3), da('tra_do_cho_chu')]), ('Giữ lấy', [nl('{nl2}'), qh(0, 1), da('giu_do_nguoi_chet')]), ('Mang tới nơi người đó dặn', [qh(1), tin('Nơi người đó muốn giao tới'), da('giu_loi_hua_voi_nguoi_cu')])]),
    ('nc', '{chuc_vu_thu_linh} mời bạn gia nhập vì thấy bạn đáng tin.', '{chuc_vu_thu_linh}')], [qh(1), nl('{nl1}'), gia_nhap()])
tm('M03', 'bien_co', 'bat_ky', 'trong_vung', None, AR, C34, 'Biến cố ở {the_luc}', 'Chuyện ở {the_luc} vỡ ra: cả thành viên lẫn người ngoài đều có thể can dự.',
   [('nc', 'Một người của {the_luc} hớt hải kể: {su_vat} vừa bị cướp, kẻ cướp chạy về phía {moi_truong}.', '{chuc_vu_giao}'), ('dv', 'Lần theo dấu kẻ cướp.', 4, '{moi_truong}'), ('cd', 'Đánh với {ke_gay_roi}.', 'vua', 'npc_truy_sat'),
    ('lc', 'Lấy lại được, nhưng kẻ cướp xin tha vì còn gia đình. Bạn làm gì?', [('Giao nộp cho {the_luc}', [qh(2), ch(4)]), ('Tha', [da('tha_ke_cuop_vi_gia_dinh'), qh(0, 0)]), ('Giết', [da('giet_ke_cuop_xin_tha'), qh(1, 0)])])], [qh(1), ch(3), nl('{nl1}')])
tm('M04', 'vuot_A', 'bat_ky', 'vuot_vung', 'A', AR, C34, 'Kẻ vượt quá tầm của {the_luc}', '{the_luc} đang gặp rắc rối vượt xa khả năng của cả thế lực; bạn đủ mạnh để nhận ra điều đó.',
   [('nc', '{chuc_vu_thu_linh} thú nhận: {ke_manh} đã xuất hiện ở lãnh địa, đe dọa cả {the_luc}, họ không dám động tay.', '{chuc_vu_thu_linh}'), ('dv', 'Đến nơi hắn tạm trú.', 5, '{moi_truong}'), ('cd', 'Giao chiến với {ke_manh}.', 'rat_kho', 'yeu_thu'),
    ('lc', 'Hắn trước khi gục nói ra một bí mật. Bạn làm gì?', [('Nghe hết, ghi nhớ', [tin('Bí mật về một cơ duyên gần đó'), vv('thuc_hai', 0.01)]), ('Giữ vật hắn để lại', [nl('{nl2}', 2), da('lay_do_nguoi_chet')]), ('Báo cho {chuc_vu_thu_linh}', [qh(3), ch(10)])])],
   [vv('noi_cong', 0.01), nl('{nl2}'), qh(2)], canh='Một sức mạnh vượt xa vùng này đang ẩn nấp.')
tm('M05a', 'vuot_B', 'chi_thanh_vien', 'vuot_vung', 'B', AR, C34, 'Phán quyết ở {the_luc}', '{chuc_vu_thu_linh} trao cho bạn, người mạnh nhất, quyền quyết một việc sinh sát của thế lực.',
   [('nc', 'Có kẻ bị bắt vì {bi_mat}: {chuc_vu_phan} và {chuc_vu_giao} trình bày hai phía khác nhau.', '{chuc_vu_thu_linh}'), ('dv', 'Tới nơi giam giữ.', 4, '{moi_truong}'),
    ('lc', 'Người bị bắt có vẻ vừa có tội vừa có lý. Bạn quyết định thế nào?', [('Xử tử', [da('quyet_dinh_tu', 'bạn đã quyết một cái chết'), qh(2, 1), ke_vi('{chuc_vu_phan}')]), ('Tha và đuổi khỏi thế lực', [da('tha_ke_pham_loi'), qh(1, 0)]), ('Giữ lại, giao điều kiện', [da('cho_co_hoi_thu_hai'), qh(2, 0)]), ('Trả quyền lại cho {chuc_vu_thu_linh}', [da('khong_nhan_quyen_sinh_sat'), qh(0, 0)])]), ('cho', 'Chờ ba ngày để xem hệ quả lan ra.', 3)],
   [qh(1), ch(6), vv('thuc_hai', 0.008)], canh='Quyết định của bạn không rút lại được.')
tm('M05b', 'vuot_B', 'chi_ngoai', 'vuot_vung', 'B', AR, C34, 'Phán quyết ở {the_luc}', '{the_luc} nhờ người mạnh nhất ngoài tầm họ quyết một việc sinh sát.',
   [('nc', 'Có kẻ bị bắt vì {bi_mat}: {chuc_vu_phan} và {chuc_vu_giao} trình bày hai phía khác nhau.', '{chuc_vu_thu_linh}'), ('dv', 'Tới nơi giam giữ.', 4, '{moi_truong}'),
    ('lc', 'Người bị bắt có vẻ vừa có tội vừa có lý. Bạn quyết định thế nào?', [('Xử tử', [da('quyet_dinh_tu', 'bạn đã quyết một cái chết'), qh(2, 1), ke_vi('{chuc_vu_phan}')]), ('Tha và đuổi khỏi thế lực', [da('tha_ke_pham_loi'), qh(1, 0)]), ('Giữ lại, giao điều kiện', [da('cho_co_hoi_thu_hai'), qh(2, 0)]), ('Trả quyền lại cho {chuc_vu_thu_linh}', [da('khong_nhan_quyen_sinh_sat'), qh(0, 0)])]), ('cho', 'Chờ ba ngày để xem hệ quả lan ra.', 3)],
   [qh(1), tin('Lời cảm tạ của thế lực'), vv('thuc_hai', 0.008)], canh='Quyết định của bạn không rút lại được.')
tm('M06', 'vuot_C', 'bat_ky', 'vuot_vung', 'C', AR, C34, 'Sợi chỉ nối tới {the_luc_cao}', 'Điều bạn thấy ở {the_luc} chỉ là một đầu của sợi chỉ dài hơn.',
   [('nc', '{chuc_vu_thu_linh} kể rằng gần đây có kẻ lạ ghé {the_luc} rồi để lại dấu của {the_luc_cao}.', '{chuc_vu_thu_linh}'), ('dv', 'Lần theo dấu xuống địa điểm gần đó.', 5, '{moi_truong}'), ('cd', 'Chặn đường {ke_gay_roi} của đối phương.', 'kho', 'npc_truy_sat'),
    ('lc', 'Trong thư của đối phương có dấu của {the_luc_cao}. Bạn làm gì?', [('Báo cho {the_luc}', [qh(3), ch(8)]), ('Giữ thư làm bằng chứng', [tin('Thư có dấu của {the_luc_cao}'), da('giu_bang_chung_ve_the_luc_cao')]), ('Đích thân tới {the_luc_cao} hỏi rõ', [pk('kho'), mo_cao()])]), ('nc', '{chuc_vu_thu_linh} nói thêm: điều này còn dẫn tới nơi xa hơn.', '{chuc_vu_thu_linh}')],
   [mo_cao(), vv('thuc_hai', 0.008), qh(2)], canh='Dấu vết dẫn tới nơi vượt tầm vùng này.')
TEMPLATES[-1]['can_the_luc_cao'] = True

exec(open(D + '/t168b_mau_hand.py', encoding='utf-8').read())
