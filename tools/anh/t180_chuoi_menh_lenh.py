# -*- coding: utf-8 -*-
"""t180: CHUỖI XUYÊN NƯỚC "MỆNH LỆNH" (sự kiện THẾ GIỚI, co_dinh): gom 6 đầu mối ở 6 nước (46-53) thành một tuyến: "một cánh cửa, sáu then".
Điều kiện: nấc cao, đã có >= 3 trong 6 mạnh mối (dấu ấn lấy từ các chuỗi viết tay C0). Mỗi nước một chặng: nếu đã có mạnh mối thì gặp ngay người giữ then (chức vụ), nếu chưa thì đi tới tận nơi.
Mỗi then: củng cố / tháo / để yên (điểm dong, mo). Kết cục theo điểm, hoặc phá cửa, hoặc công bố. Không phải đại kết cục (F4): chỉ đổi trạng thái thế giới.
Ghi the_gioi/du_lieu/co_duyen_the_gioi.json. Dùng helper của t172lib_viet_tay."""
import json, os, re
import t172lib_viet_tay as lib
from t172lib_viet_tay import hoi, vv, buff, tru, nl, tt, mv, pk, da, bac, tin, ch, qh, phe, sinh_sat, thu_cuoi, nhan
DL = lib.DL
CH = json.load(open(DL + '/co_duyen_viet_tay_the_luc.json', encoding='utf-8'))['chuoi']
DA_ALL = set(re.findall(r'"ma": "([a-z0-9_]+)"', json.dumps(CH, ensure_ascii=False)))
def noi(ten, nut): return {'kieu': 'khu_con_cua_nut', 'ten': ten, 'nut': nut}
def ra(r, mt): return {'kieu': 'ngau_nhien_gan', 'ban_kinh_km': r, 'tranh': 'cong_trinh_co_san', 'moi_truong': mt, 'bien_mat_khi': 'xong_buoc'}
def doi_tg(k, v): return {'loai': 'doi_trang_thai_the_gioi', 'khoa': k, 'gia_tri': v}
def diem(**k): return {'loai': 'cong_diem_then', **k}
def S(i, loai, mo, tiep=None, npc=None, vi=None, yc=None, thuong=None, **kw):
    d = {'id': i, 'loai': loai, 'mo_ta': mo, 'npc': npc, 'vi_tri': vi, 'yeu_cau': yc, 'thuong_buoc': thuong or [], 'tiep': tiep}; d.update(kw); return d
def NC(i, mo, npc, tiep, vi=None, thuong=None): return S(i, 'noi_chuyen', mo, tiep, npc, vi, thuong=thuong)
def CD(i, mo, kho, loai, tiep, vi=None): return S(i, 'chien_dau', mo, tiep, None, vi, {'thuc_the_nhiem_vu': loai, 'do_kho': kho})
def DV(i, mo, vi, tiep): return S(i, 'den_vi_tri', mo, tiep, None, vi)
def LC(i, mo, opts, npc=None, vi=None): return S(i, 'lua_chon', mo, None, npc, vi, {'lua_chon': [{'nhan': n, 'thuong': t, 'tiep': tp} for n, t, tp in opts]})
def PN(i, mo, **kw): return S(i, 'phan_nhanh', mo, None, **kw)
def NPC(chuc_vu, the_luc): return {'chuc_vu': chuc_vu, 'the_luc': the_luc}
ESTRO = {'npc_khong_nhan_qua': 'NPK-34'}   # Ẩn sĩ xem sao (không nhân quả)

# mạnh mối: dấu ấn từ các chuỗi viết tay của từng nước (kiểm tồn tại)
MANH_MOI = {
 'dai_chu': ['nhan_mat_chieu_cua_hoang_de', 'dieu_tra_con_dau', 'dua_bang_chung_cho_do_doc', 'cong_bo_con_dau_cho_giang_ho', 'giu_bang_chung_con_dau', 'nho_loi_nhan_chung', 'cuu_nhan_chung_thien_lao', 'giu_an_tin_ba_ngay'],
 'bach_viet': ['nghe_giong_noi_chuong_khi', 'tu_choi_giong_noi_chuong_khi', 'nhan_quyen_nang_chuong_khi', 'nhan_giu_tran_chuong_khi', 'pha_tran_chuong_khi'],
 'thiet_lan': ['tin_lang_than_da_chon', 'nghi_loi_lang_than_mao_danh', 'hoi_thang_lang_than', 'pha_vat_la_trong_than_dien', 'mang_vat_la_di', 'bao_dai_te_ty_ve_vat_la', 'tu_choi_giong_noi_lang_than', 'hoi_giong_noi_la_ai', 'dong_y_giong_noi_lang_than'],
 'sa_da': ['cham_manh_da_hac_thi', 'nghe_theo_manh_da', 'dap_vo_manh_da', 'mua_manh_da_de_tieu_huy', 'bao_dam_nhan_ve_manh_da', 'tu_tim_co_thanh', 'tin_minh_chu_bi_khong_che', 'nghi_minh_chu_tu_nguyen', 'go_dau_vet_khong_che'],
 'tuyet_son': ['hoi_giong_noi_trong_bang', 'pha_khoi_bang_co_huyet', 'niem_phong_khoi_bang', 'mo_cua_theo_giong_noi', 'vao_tam_canh_hoat_phat', 'giup_hoat_phat_giu_cua', 'hoi_thu_sau_canh_cua'],
 'dong_doanh': ['bao_gia_lao_ve_kiem_co', 'bao_ve_dao_quan_giu_kiem', 'lay_kiem_di_giau', 'kiem_tro_ve_giu_cua', 'giao_kiem_cho_mac_phu', 'kiem_chi_minh_biet', 'giup_tuan_lenh_de_dong_doanh_yen', 'giup_khang_lenh', 'dua_su_that_toi_cac_nuoc']}
for k, v in MANH_MOI.items(): assert all(x in DA_ALL for x in v), (k, [x for x in v if x not in DA_ALL])
# 6 chặng: nước -> (thế lực, người giữ then, địa điểm, tên then, nút)
CHANG = [
 ('dai_chu', 'C0-02', 'Hoàng Đế', 'Ngự Thư Phòng', 'NODE_01', 'con dấu và mật chiếu', 'Thủ Phụ Nội Các', 'Biện Kinh Hoàng Thành'),
 ('bach_viet', 'C0-07', 'Đại Vu Sư', 'Thanh Diệp Trại Bản Doanh', 'NODE_29', 'trận chướng khí', 'Độc Vương', 'Thanh Diệp Trại'),
 ('thiet_lan', 'C0-04', 'Đại Hãn', 'Lang Đồ Đằng Thần Điện', 'NODE_17', 'con sói trắng thờ trong thần điện', 'Đại Tế Ty Lang Đồ Đằng', 'Lang Đồ Đằng Thần Điện'),
 ('sa_da', 'C0-05', 'Sa Hoàng Minh Chủ', 'Sa Lạc Thành Ốc Đảo', 'NODE_19', 'những mảnh đá nghe được tiếng nói', 'Thủy Lệnh', 'Sa Lạc Thành'),
 ('tuyet_son', 'C0-06', 'Hoạt Phật Đệ Cửu Thế', 'Thánh Thành Bạch Đài', 'NODE_24', 'khối băng ở Băng Phong Cổ Huyệt', 'Kim Cương Hộ Pháp', 'Thánh Thành Bạch Đài'),
 ('dong_doanh', 'C0-08', 'Chinh Di Đại Tướng Quân', 'Bồng Lai Thành Hải Cảng', 'NODE_34', 'thanh kiếm cổ giữ cửa', 'Gia Lão', 'Bồng Lai Thành'),
]
steps = [
 NC('A1', 'Một ẩn sĩ già đứng chờ bạn bên đường, tay cầm một cuộn giấy sao, như người đã biết bạn sẽ tới. "Ta đã nhìn trời suốt năm mươi năm. Có sáu điểm đang cùng sáng lên, và dưới chân sáu điểm ấy là sáu nơi có người nghe thấy giọng nói."', ESTRO, 'A2', ra(6, 'núi')),
 NC('A2', 'Ông trải cuộn giấy ra: sáu đốm sáng xếp quanh một hình vuông còn trống. "Một cánh cửa. Nó chưa mở. Nhưng nó đang bị gõ từ bên kia, và sáu người giữ nó đang bị thúc giục từng đêm."', ESTRO, 'A3'),
 LC('A3', 'Ẩn sĩ hỏi bạn đã thấy gì trong những nơi bạn từng tới. Bạn kể thế nào?', [
     ('Kể hết, không giấu gì', [da('ke_het_cho_an_si_xem_sao', ''), tin('Điều ẩn sĩ biết thêm khi nghe bạn kể hết')], 'A4'),
     ('Kể một phần, giữ lại phần quan trọng', [da('ke_mot_phan_cho_an_si', '')], 'A4'),
     ('Không kể gì, chỉ nghe ông', [da('chi_nghe_an_si_noi', '')], 'A4')], ESTRO),
 NC('A4', '"Sáu nơi, sáu then. Mỗi then là một thứ giữ cánh cửa, và mỗi người giữ then là một người đang bị gọi. Ta không đủ sức đi hết. Nhưng ngươi có thể nhìn tận mắt từng nơi, rồi quyết then ấy nên cứng thêm, nên tháo bớt, hay để nguyên."', ESTRO, 'N1'),
]
for i, (qg, tl, giu, dd, nut, then, nguoi_phu, ten_ngan) in enumerate(CHANG):
    n = 'N%d' % (i + 1); nxt = ('N%d' % (i + 2)) if i + 1 < len(CHANG) else 'Y'
    steps.append(PN(n, 'Chặng %d: %s (%s).' % (i + 1, ten_ngan, qg), theo='manh_moi', nuoc=qg, co=n + 'a', chua=n + 'b', bo_qua_neu_the_luc_mat=tl, bo_qua_den=nxt))
    steps.append(NC(n + 'a', 'Bạn đã từng thấy dấu vết của nó. Người giữ then đã nghe tin bạn tới, chờ bạn ở %s.' % dd, NPC(giu, tl), n + 'c', noi(dd, nut)))
    steps.append(S(n + 'b', 'noi_chuyen', 'Bạn chưa thấy tận mắt. Bạn đi tới %s, nơi %s nằm, và người giữ then chưa chắc đã chịu nói.' % (ten_ngan, then), n + 'c', NPC(nguoi_phu, tl), noi(dd, nut)))
    steps.append(LC(n + 'c', 'Người giữ then đặt trước bạn một câu hỏi: %s nên thế nào?' % then, [
        ('Củng cố then này (giữ cánh cửa chắc hơn)', [diem(dong=1), da('cung_co_then_' + qg, ''), qh(tl, 2)], nxt),
        ('Tháo then này (để cánh cửa hé ra)', [diem(mo=1), da('thao_then_' + qg, 'bạn đã tháo một then giữ cánh cửa'), qh(tl, 0, 1)], nxt),
        ('Để nguyên, không động tới', [da('de_yen_then_' + qg, ''), qh(tl, 1)], nxt)], NPC(giu, tl), noi(dd, nut)))
steps += [
 LC('Y', 'Sáu then đã được bạn thấy tận mắt. Cánh cửa chờ bạn quyết định. Mọi tiếng nói trên thế giới này đang chờ.', [
     ('Để các then đã chọn quyết định cánh cửa', [da('de_cac_then_quyet_dinh', '')], 'Y1'),
     ('Phá cửa hoàn toàn, bất kể hậu quả', [da('quyet_pha_canh_cua', 'bạn đã quyết phá cánh cửa'), phe('phan_thien')], 'X1'),
     ('Công bố tất cả cho các nước, để họ cùng quyết', [da('quyet_cong_bo_canh_cua', 'bạn đã công bố sự thật về cánh cửa cho cả thế giới')], 'G1')], ESTRO, ra(6, 'núi')),
 PN('Y1', 'Cánh cửa đáp lại những then bạn đã chọn.', theo='diem', dong_toi_thieu=4, ra_dong='F1', mo_toi_thieu=4, ra_mo='F2', ra_con_lai='F3'),
 # F1: cửa đóng vững
 NC('F1', 'Sáu then đã cứng thêm, và tiếng gõ từ bên kia chợt đổi giọng: từ thúc giục thành giận dữ. Ẩn sĩ cười khổ: "Nó biết. Nó sẽ không bỏ cuộc."', ESTRO, 'F1a', ra(6, 'núi')),
 CD('F1a', 'Một kẻ từ bên kia thử tìm kẽ hở cuối cùng: nó đứng trước cánh cửa, không phải người cũng không phải thú.', 'rat_kho', 'npc_truy_sat', 'F1b'),
 LC('F1b', 'Kẻ ấy ngã xuống, nói: "Cửa đóng thì ngươi cũng đóng cả mình lại với thế giới của chúng ta." Bạn làm gì?', [
     ('Niêm phong cánh cửa vĩnh viễn, chấp nhận cái giá', [doi_tg('canh_cua', 'dong_vinh_vien'), da('niem_phong_canh_cua_vinh_vien', 'bạn đã niêm phong cánh cửa vĩnh viễn'), vv('thuc_hai', 0.02), tt('trong_thuong')], 'END'),
     ('Chỉ đóng tạm, để dành đường thương lượng', [doi_tg('canh_cua', 'dong_tam'), da('dong_tam_canh_cua', ''), vv('thuc_hai', 0.012)], 'END'),
     ('Hỏi kẻ ấy muốn gì ở thế giới này', [da('hoi_ke_ben_kia_muon_gi', ''), tin('Điều kẻ bên kia muốn')], 'END')], ESTRO),
 # F2: cửa mở
 NC('F2', 'Sáu then đã lỏng. Cánh cửa mở hé như một cái miệng chưa kịp thở. Ẩn sĩ lùi lại: "Ngươi đã chọn. Giờ nó sẽ bước vào."', ESTRO, 'F2a', ra(6, 'núi')),
 CD('F2a', 'Từ cánh cửa bước ra những kẻ không thuộc thế giới này. Chúng không thù ghét, chỉ đo đạc.', 'rat_kho', 'npc_truy_sat', 'F2b'),
 LC('F2b', 'Người đứng đầu bọn chúng ngỏ lời: "Chúng ta không đến để hủy diệt. Chúng ta đến để thu hoạch. Hãy giúp chúng ta, và ngươi sẽ không bị thu hoạch." Bạn làm gì?', [
     ('Đồng ý giúp, để đổi lấy sự an toàn', [doi_tg('canh_cua', 'mo_hop_tac'), da('hop_tac_voi_ke_ben_kia', 'bạn đã hợp tác với kẻ từ bên kia cánh cửa'), phe('theo_chi_thi'), vv('noi_cong', 0.02)], 'END'),
     ('Từ chối, đánh đuổi chúng', [doi_tg('canh_cua', 'mo_khang_cu'), da('danh_duoi_ke_ben_kia', ''), phe('phan_thien'), tt('trong_thuong')], 'END'),
     ('Giả vờ đồng ý để dò xét', [doi_tg('canh_cua', 'mo_do_xet'), da('gia_hop_tac_do_xet', ''), tin('Bản chất việc thu hoạch')], 'END')], ESTRO),
 # F3: cửa hé
 NC('F3', 'Các then không đồng nhất: vài cái cứng, vài cái lỏng. Cánh cửa không mở cũng không đóng; nó rung rinh như người đang thở dốc. Ẩn sĩ lo lắng: "Thế này mới nguy hiểm nhất."', ESTRO, 'F3a', ra(6, 'núi')),
 CD('F3a', 'Từ kẽ hở, những bóng đen rỉ ra từng chút, đủ để phá làng mạc nhưng chưa đủ để lộ mặt.', 'rat_kho', 'npc_truy_sat', 'F3b'),
 LC('F3b', 'Bạn có thể vá kẽ hở, mở rộng nó, hoặc dùng nó như một công cụ.', [
     ('Vá kẽ hở bằng sức mình', [doi_tg('canh_cua', 'he_duoc_va'), da('va_ke_ho_canh_cua', ''), tt('bi_thuong'), vv('thuc_hai', 0.012)], 'END'),
     ('Mở rộng, để mọi thứ lộ ra', [doi_tg('canh_cua', 'he_mo_rong'), da('mo_rong_ke_ho_canh_cua', ''), vv('noi_cong', 0.015)], 'END'),
     ('Dùng kẽ hở để thu thập tin về bên kia', [doi_tg('canh_cua', 'he_dung_lam_cong_cu'), da('dung_ke_ho_thu_tin', ''), tin('Tin từ bên kia cánh cửa')], 'END')], ESTRO),
 # X: phá cửa
 NC('X1', 'Ẩn sĩ nhìn bạn rất lâu: "Phá cửa sẽ giải phóng mọi thứ nằm sau, cả bên này lẫn bên kia. Ta không thể ngăn ngươi. Chỉ xin ngươi nhớ: không ai làm điều này rồi quay lại như cũ."', ESTRO, 'X2', ra(6, 'núi')),
 CD('X2', 'Cánh cửa tự vệ: toàn bộ sáu then phản đòn cùng lúc, như sáu bàn tay cùng tát vào người bạn.', 'rat_kho', 'khoi_loi', 'X3'),
 LC('X3', 'Cánh cửa vỡ. Mọi thứ phía sau cuộn lên như triều, và bạn đứng ngay trước nó.', [
     ('Chặn triều bằng chính thân mình', [doi_tg('canh_cua', 'pha_nhung_bi_chan'), da('chan_trieu_bang_than', 'bạn đã chặn cơn triều sau cánh cửa bằng chính thân mình'), tt('trong_thuong'), vv('khi_huyet', 0.02)], 'END'),
     ('Lùi lại, để nó lan ra', [doi_tg('canh_cua', 'pha_lan_rong'), da('lui_de_trieu_lan', 'bạn đã để cơn triều sau cánh cửa lan ra thế giới')], 'END'),
     ('Dẫn dòng triều về phía một nơi hoang vắng', [doi_tg('canh_cua', 'pha_dan_huong'), da('dan_trieu_ve_noi_hoang', ''), pk('rat_kho')], 'END')], ESTRO),
 # G: công bố
 DV('G1', 'Đi tới từng nước, nói với những người nắm quyền nơi ấy, kể lại những gì bạn đã thấy.', ra(14, 'đường'), 'G2'),
 NC('G2', 'Nhiều nước không tin. Một số cho rằng bạn đang gieo hoang mang. Nhưng tin lan nhanh hơn bạn nghĩ, và những người đã nghe giọng nói trong đầu đều biết bạn không nói dối.', ESTRO, 'G3'),
 LC('G3', 'Sau cùng, một hội nghị bất thường giữa nhiều nước được triệu tập. Họ hỏi bạn đề xuất.', [
     ('Liên minh các nước cùng giữ cánh cửa', [doi_tg('canh_cua', 'lien_minh_giu_cua'), da('de_xuat_lien_minh_giu_cua', ''), qh('C0-02', 1), qh('C0-03', 1), qh('C0-04', 1), qh('C0-05', 1), qh('C0-06', 1), qh('C0-07', 1), qh('C0-08', 1)], 'END'),
     ('Mỗi nước tự lo then của mình', [doi_tg('canh_cua', 'tu_lo_then'), da('de_xuat_tu_lo_then', '')], 'END'),
     ('Không đề xuất gì, để họ tự quyết', [doi_tg('canh_cua', 'de_ho_tu_quyet'), da('khong_de_xuat_gi', '')], 'END')], ESTRO),
 S('END', 'ket_thuc', 'Tiếng gõ từ bên kia dịu đi, hoặc đã trở thành thứ khác. Thế giới vẫn tiếp tục, nhưng không còn ai trong số những người nghe được giọng nói tin rằng nó giống như trước.', None),
]
chuoi = {'id': 'KD-TG-01', 'loai': 'khong_lap_lai', 'che_do_gan': 'co_dinh', 'pham_vi': 'the_gioi', 'the_luc': None, 'ten': 'Mệnh lệnh', 'kieu': 'xuyen_nuoc', 'thanh_vien': 'bat_ky', 'suc_manh_so_voi_vung': 'khong_ap_dung',
         'nac': [14, 18], 'xac_suat': 0.05, 'kich_hoat': 'moi_ngay',
         'khu': {'nuoc': 'tat_ca', 'the_luc': [c[1] for c in CHANG]},
         'mo_ta': 'Một cánh cửa, sáu then, sáu người giữ then bị gọi từng đêm; người chơi đã nghe đủ để ghép chúng lại và quyết điều gì sẽ xảy ra.',
         'dieu_kien_kich_hoat': {'nac_toi_thieu': 14, 'manh_moi_toi_thieu': 3, 'manh_moi': MANH_MOI, 'pha_dai_kiep_tu': 'P2'},
         'dieu_kien_trang_thai': ['hai_the_luc_c0_tro_len_con_ton_tai:3'],
         'cach_tinh_diem': {'dong': 'mỗi then được củng cố', 'mo': 'mỗi then bị tháo', 'phan_nhanh_diem': 'dong >= 4 -> F1 (cửa đóng vững); mo >= 4 -> F2 (cửa mở); còn lại -> F3 (cửa hé)'},
         'buoc_dau': 'A1', 'buoc': steps, 'thuong_hoan_thanh': [vv('thuc_hai', 0.015), nl('tai_dia_bao', 5, 2)],
         'canh_bao': 'Mọi lựa chọn đều làm đổi trạng thái thế giới.',
         'ghi_chu': 'Không phải đại kết cục (30 F4): chỉ đổi trạng thái thế giới (khoa canh_cua), game tiếp tục. Dùng dấu ấn của 47 chuỗi viết tay C0 làm mạnh mối.'}
# ---- kiểm đồ thị ----
ids = {s['id'] for s in steps}; err = []
def tgt(s):
    t = []
    if s['tiep']: t.append(s['tiep'])
    if s['yeu_cau'] and 'lua_chon' in s['yeu_cau']: t += [o['tiep'] for o in s['yeu_cau']['lua_chon']]
    if s['loai'] == 'phan_nhanh':
        t += [v for k, v in s.items() if k in ('co', 'chua', 'ra_dong', 'ra_mo', 'ra_con_lai', 'bo_qua_den')]
    return t
for s in steps:
    for t in tgt(s):
        if t not in ids: err.append((s['id'], t))
seen = set(); st = ['A1']
while st:
    x = st.pop()
    if x in seen: continue
    seen.add(x); st += tgt(next(b for b in steps if b['id'] == x))
print('bước', len(steps), '| lỗi tiep', err, '| không tới được', sorted(ids - seen), '| kết', [b['id'] for b in steps if b['loai'] == 'ket_thuc'])
out = {'trang_thai': 'de_xuat_2026-11-20_chua_duyet', 'ghi_chu': 'Chuỗi/sự kiện THẾ GIỚI (khác chuỗi từng thế lực). che_do_gan: co_dinh.', 'chuoi': [chuoi]}
json.dump(out, open(DL + '/co_duyen_the_gioi.json', 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
print('ok', len(DA_ALL), 'dấu ấn nguồn')
