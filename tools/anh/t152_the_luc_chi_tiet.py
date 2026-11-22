"""Đi sâu vào thế lực: (1) kĩ năng BẢN MÔN cho từng thế lực (có kĩ năng lai), (2) hồ sơ thế lực gồm phân bố phân đà theo vùng/nước, NPC cố ý tạo (thân phận), trần NPC tự do sinh theo phạm vi, tầm ảnh hưởng, mức bảo thủ bản môn (cừu hận).
Vào: the_luc, phan_da, pham_vi, chuc_vu_the_luc, ban_do, dai_chu_khu, khu_cac_nuoc, ky_nang_* (mẫu).  Ra: ky_nang_the_luc.json, ho_so_the_luc.json, 26-the-luc-chi-tiet.md, 26a-ky-nang-ban-mon.md.
Mọi con số là THAM KHẢO (đang bàn cơ chế)."""
import json, copy, collections, re
G = r'D:\Code\Game\the_gioi'; D = G + r'\du_lieu'
J = lambda n: json.load(open(f'{D}\\{n}.json', encoding='utf-8'))
TL = J('the_luc'); PDA = J('phan_da')['the_luc']; PV = J('pham_vi'); CV = J('chuc_vu_the_luc')['the_luc']; B = J('ban_do'); NODE = {n['id']: n for n in B['nut']}
KH = J('ky_nang_khung'); BASE = {s['id']: s for s in J('ky_nang_pho_bien')['kinh_nang']}
DC = J('dai_chu_khu'); KC = J('khu_cac_nuoc')['quoc_gia']
QG = {'dai_chu': 'Đại Dực', 'nam_so': 'Vân Thủy', 'thiet_lan': 'Thiết Lân', 'sa_da': 'Sa Đà', 'tuyet_son': 'Tuyết Sơn', 'bach_viet': 'Vạn Diệp', 'dong_doanh': 'Đông Doanh', 'vung_dem': 'Vùng đệm'}
K_OF = lambda s: 1.8 if s['id'].endswith('_2') else 1.0
STAT_OF_EL = {'hoa': 'thieu_dot', 'thuy': 'am_uot', 'loi': 'te_liet', 'am': 'mu_toi', 'quang': 'choi_sang', 'phong': 'chay_mau', 'bang': 'cham', 'tho': 'nut_giap', 'moc': 'nhiem_doc'}
TIER_K = {'C0': 3.4, 'C1': 3.6, 'C2': 3.0, 'C3': 2.0, 'C4': 1.6}; TIER_NAC = {'C0': (8, 18), 'C1': (9, 18), 'C2': (8, 16), 'C3': (5, 12), 'C4': (3, 9)}; TIER_N = {'C0': 3, 'C1': 3, 'C2': 3, 'C3': 2, 'C4': 1}
# trần NPC tự do sinh theo phạm vi (tham khảo) và sàn
CAP_FREE = {'C0': 300, 'C1': 200, 'C2': 120, 'C3': 60, 'C4': 30}; FLOOR_FREE = {'C0': 40, 'C1': 30, 'C2': 20, 'C3': 8, 'C4': 4}; RATIO = 1 / 200

# kiểu bản môn theo lĩnh vực: (mẫu_id, hậu tố tên, nguyên tố lai | None, mô tả, trạng thái ghi đè | None); chỉ số 0 là kĩ năng "lõi"
ARCH = {
 'co_quan': [('vk_thuong_2', 'Cơ Quan Thương', None, 'thương liên hoàn gài cơ quan', ('nut_giap', .30)), ('cp_tho_2', 'Địa Hãm Ấn', None, 'ấn đất gài bẫy, nứt giáp', None), ('tp_vo_phong_ngu_2', 'Thiết Khôi Công', None, 'khôi lỗi hộ thể', None)],
 'dan_duoc': [('cp_moc_2', 'Bách Thảo Độc Thủ', None, 'tay độc dược thảo', ('nhiem_doc', .50)), ('tp_moc_phuc_hoi_1', 'Hồi Xuân Quyết', None, 'hồi sinh bằng thảo mộc, giải độc', None), ('tp_thuy_phuc_hoi_2', 'Cam Lộ Tâm Pháp', None, 'hồi tâm lực như cam lộ', None)],
 'dao_mon': [('cp_loi_2', 'Ngũ Lôi Chỉ', None, 'lôi pháp đạo môn', None), ('vk_kiem_2', 'Thanh Phong Kiếm Pháp', 'phong', 'kiếm đạo mang phong khí', None), ('tp_quang_hoi_tam_2', 'Thanh Tĩnh Tâm Kinh', None, 'tĩnh tâm hộ thần', None)],
 'det_may_am_khi': [('vk_kiem_2', 'Ngân Châm Kiếm', 'moc', 'kiếm mảnh như kim, tẩm độc', None), ('cp_am_2', 'Lụa Đen Ảnh Ấn', None, 'ấn bóng lụa đen', None), ('tp_am_an_than_1', 'Vô Ảnh Tâm Pháp', None, 'ẩn mình trong tơ', None)],
 'doc_co_vu': [('cp_moc_2', 'Vạn Cổ Chưởng', None, 'chưởng nuôi cổ độc', ('nhiem_doc', .55)), ('cp_am_2', 'Huyết Cổ Ấn', None, 'ấn cổ máu', ('hoang_so', .30)), ('tp_moc_phuc_hoi_1', 'Cổ Mẫu Tâm Pháp', None, 'nuôi cổ mẫu, hồi sinh lực', None)],
 'hai_tac_thuy_phi': [('vk_dao_2', 'Bá Hải Đao', 'thuy', 'đao hải tặc mang thuỷ khí', None), ('cp_thuy_2', 'Cuồng Lan Chưởng', None, 'chưởng sóng dữ', None), ('tp_thuy_phuc_hoi_1', 'Hải Thần Tâm Pháp', None, 'tâm pháp biển cả', None)],
 'hao_toc_khai_mo': [('vk_kiem_2', 'Gia Truyền Kiếm Quyết', None, 'kiếm quyết truyền gia', None), ('cp_tho_2', 'Gia Phả Chấn', None, 'chấn kình tổ truyền', None), ('tp_vo_the_chat_1', 'Tổ Truyền Dưỡng Khí', None, 'dưỡng khí tổ truyền', None)],
 'khat_cai_bang': [('vk_gay_2', 'Bổng Pháp', None, 'bổng pháp của bang', ('cham', .30)), ('cp_phong_2', 'Tiêu Dao Du', None, 'bước lang thang như gió', None), ('tp_vo_phuc_hoi_1', 'Nhẫn Cơ Tâm Pháp', None, 'nhẫn đói, giữ sức', None)],
 'kiem_dao_phai': [('vk_kiem_2', 'Kiếm Quyết', None, 'kiếm quyết bản môn', None), ('cp_phong_2', 'Kiếm Khí Ấn', None, 'kiếm khí gió sắc', None), ('tp_vo_hoi_tam_1', 'Kiếm Tâm Pháp', None, 'kiếm tâm, nâng hội tâm', None)],
 'lang_nhan': [],
 'linh_danh_thue': [('vk_dao_2', 'Hắc Đao Chém', None, 'đao thuê giết nhanh', ('chay_mau', .35)), ('tp_vo_phong_ngu_1', 'Thiết Y Quyết', None, 'áo sắt hộ thân', None)],
 'ma_giao_sat_thu': [('cp_am_2', 'Thôn Hồn Ấn', None, 'ấn nuốt hồn, hoảng sợ', ('hoang_so', .40)), ('vk_dao_2', 'Huyết Sát Đao', 'am', 'đao huyết kèm ám khí', None), ('tp_hoa_tang_cuong_1', 'Huyết Ma Công', None, 'tăng sức bằng huyết, hút máu', None)],
 'man_toc': [('vk_thuong_2', 'Chiến Thương', None, 'thương chiến bộ tộc', None), ('cp_tho_2', 'Man Lực Chấn', None, 'chấn kình man lực', ('choang', .25)), ('tp_vo_phong_ngu_1', 'Cốt Giáp Công', None, 'cứng thân như xương', None)],
 'ngoc_trai_hai_san': [('cp_thuy_2', 'Thủy Nguyệt Chưởng', None, 'chưởng nguyệt trên nước', None), ('tp_thuy_phuc_hoi_2', 'Trân Châu Tâm Pháp', None, 'hồi tâm lực nhờ ngọc trai', None)],
 'ngu_thu': [('vk_thuong_2', 'Săn Thú Thương', None, 'thương săn thú lớn', None), ('tp_phong_tang_toc_1', 'Lâm Hành Bộ', None, 'bộ pháp rừng', None), ('cp_moc_1', 'Thảo Mộc Chỉ', None, 'chỉ dây leo', None)],
 'phat_mon': [('vk_quyen_2', 'La Hán Quyền', None, 'quyền phật môn', None), ('cp_quang_2', 'Phật Quang Chưởng', None, 'chưởng ánh phật', None), ('tp_tho_phong_ngu_2', 'Kim Chung Tráo', None, 'chuông vàng hộ thể', None)],
 'quan_phu': [('vk_thuong_2', 'Quân Trận Thương', None, 'thương trận của quân', None), ('cp_quang_2', 'Chính Dương Chưởng', None, 'chưởng chính khí', None), ('tp_vo_phong_ngu_2', 'Thiết Giáp Công', None, 'công phu giáp binh', None)],
 'ren_binh_khi': [('vk_dao_2', 'Rèn Đao Pháp', 'hoa', 'đao luyện trong lò, mang hoả khí', None), ('cp_hoa_2', 'Lô Hỏa Chưởng', None, 'chưởng lửa lò rèn', None), ('tp_vo_phong_ngu_2', 'Thiết Bố Công', None, 'luyện thân như sắt', None)],
 'sat_thu_mat_dao': [('vk_kiem_2', 'Ám Sát Kiếm', 'am', 'kiếm ám sát', None), ('tp_am_an_than_1', 'Ẩn Sát Tâm Pháp', None, 'ẩn thân trước khi ra tay', None), ('cp_am_2', 'U Minh Chỉ', None, 'chỉ u minh', None)],
 'tho_phi': [('vk_dao_2', 'Sơn Tặc Đao', None, 'đao thổ phỉ hung hãn', ('chay_mau', .30)), ('tp_hoa_tang_cuong_1', 'Huyết Khí Quyết', None, 'tăng sức khi xông trận', None)],
 'thuong_tai_chinh': [('tp_vo_phuc_hoi_1', 'Tính Toán Tâm Pháp', None, 'giữ đầu óc tỉnh, hồi tâm lực', None), ('cp_vo_2', 'Kim Tiền Chỉ', None, 'chỉ lực không hệ', None)],
 'tieu_cuc': [('vk_thuong_2', 'Hộ Tiêu Thương', None, 'thương hộ tiêu', None), ('tp_vo_tang_toc_1', 'Đường Dài Bộ', None, 'bộ pháp đường dài', None)],
 'tinh_bao': [('tp_am_an_than_1', 'Thiên Nhĩ Tâm Pháp', None, 'nghe lén, ẩn hơi', None), ('cp_phong_2', 'Linh Phong Ấn', None, 'ấn gió truyền tin', None)],
 'tu_hanh': [('tp_vo_hoi_tam_1', 'Khổ Hạnh Tâm Pháp', None, 'khổ hạnh nâng thức hải', None), ('cp_quang_2', 'Ngộ Đạo Chỉ', None, 'chỉ ánh ngộ đạo', None), ('vk_gay_2', 'Tu Hành Côn', None, 'côn tu hành', None)],
 'van_tai_lac_da': [('tp_vo_phuc_hoi_1', 'Lạc Đà Tâm Pháp', None, 'chịu khát đường xa', None), ('vk_dao_2', 'Hộ Tuyến Đao', None, 'đao hộ tuyến', None)],
}
BAO_THU = {'ma_giao_sat_thu': 5, 'sat_thu_mat_dao': 5, 'kiem_dao_phai': 4, 'dao_mon': 4, 'quan_phu': 4, 'co_quan': 4, 'doc_co_vu': 4, 'hao_toc_khai_mo': 4, 'phat_mon': 3, 'dan_duoc': 3, 'ren_binh_khi': 3, 'man_toc': 3,
           'tho_phi': 3, 'hai_tac_thuy_phi': 3, 'tinh_bao': 3, 'det_may_am_khi': 3, 'thuong_tai_chinh': 2, 'tieu_cuc': 2, 'khat_cai_bang': 2, 'tu_hanh': 2, 'ngoc_trai_hai_san': 2, 'linh_danh_thue': 2, 'van_tai_lac_da': 1, 'ngu_thu': 1, 'lang_nhan': 0}
TYPE_WORDS = {'Môn', 'Phái', 'Tự', 'Bang', 'Minh', 'Các', 'Lâu', 'Cung', 'Trại', 'Tông', 'Giáo', 'Hội', 'Đường', 'Viện', 'Gia', 'Thị', 'Cục', 'Đoàn', 'Đảo', 'Điện', 'Trang', 'Lũy', 'Binh', 'Hiệu', 'Quán', 'Tộc', 'Phủ'}

def stem(name):
    n = name.split(' &')[0].split(' (')[0].strip(); w = n.split()
    while len(w) > 2 and w[-1] in TYPE_WORDS: w.pop()
    return ' '.join(w[-3:]) if len(w) > 3 else ' '.join(w)

def clone(bid, ten, note, tt, lai, fid, tier, idx, nac, secrecy):
    b = copy.deepcopy(BASE[bid]); kb = K_OF(b); kt = TIER_K[tier]; r = kt / kb; dr = (1 + 0.4 * (kt - 1)) / (1 + 0.4 * (kb - 1))
    s = {'id': f'tl_{fid}_{idx:02d}', 'ten': ten, 'loai': b['loai'], 'pham_vi': 'the_luc', 'pham_cap': 'cuc' if secrecy == 'bi_truyen' else ('trung' if tier == 'C4' else 'thuong'), 'do_hiem': 'ban_mon', 'nguyen_to': b['nguyen_to'], 'nac_bat_dau': nac[0], 'nac_toi_da': nac[1], 'so_tang': b['so_tang'], 'tu_chat_can': b['tu_chat_can'],
         'chi_so_bi_dong': {a: round(v * r, 2) for a, v in b['chi_so_bi_dong'].items()}, 'hinh_thuc_tu_luyen': b['hinh_thuc_tu_luyen'], 'rieng': copy.deepcopy(b['rieng']), 'mau_goc': bid, 'the_luc': fid, 'ban_mon': True, 'do_kin': secrecy}
    effs = []
    for e in b['hieu_ung_chu_dong']:
        e = copy.deepcopy(e); e['ten'] = ten; e['mo_ta'] = note
        if 'he_so_sat_thuong' in e: e['he_so_sat_thuong'] = round(e['he_so_sat_thuong'] * dr, 2)
        if e.get('xuyen_giap'): e['xuyen_giap'] = round(e['xuyen_giap'] * r, 2)
        e['tieu_hao'] = {a: round(v * r) for a, v in e['tieu_hao'].items()}
        if tt: e['trang_thai_xau'] = [{'trang_thai': tt[0], 'xac_suat': tt[1], 'tang': 1}]
        if lai:   # KĨ NĂNG LAI: sát thương vật lý theo võ kĩ + phần nguyên tố phụ (trạng thái, một phần sát thương), tốn thêm nội công
            s['rieng']['nguyen_to_phu'] = lai; st = STAT_OF_EL.get(lai)
            if st and st not in [t['trang_thai'] for t in e.get('trang_thai_xau', [])]: e.setdefault('trang_thai_xau', []).append({'trang_thai': st, 'xac_suat': 0.25, 'tang': 1})
            e['ti_le_sat_thuong_nguyen_to'] = 0.25; e['tieu_hao']['noi_cong'] = e['tieu_hao'].get('noi_cong', 0) + round(3 * kt)
        effs.append(e)
    s['hieu_ung_chu_dong'] = effs; s['lai'] = bool(lai); s['ghi_chu'] = 'khung mẫu, hệ số tham khảo'; return s

SK = []; BY = collections.defaultdict(list); used = set()
allnames = {b['ten'] for b in BASE.values()} | {s['ten'] for f in ('ky_nang_van_hoa', 'ky_nang_quoc_gia') for s in J(f)['kinh_nang']}
for d in TL:
    arch = ARCH.get(d['linh_vuc'], []); n = min(TIER_N[d['tang']], len(arch))
    if not arch: continue
    st = stem(d['ten']); bt = BAO_THU.get(d['linh_vuc'], 2)
    for i, (bid, suf, lai, note, tt) in enumerate(arch[:n], 1):
        ten = f'{st} {suf}'; k = 2
        while ten in allnames or ten in used: ten = f'{st} {suf} ({k})'; k += 1   # tránh trùng
        used.add(ten)
        secrecy = 'pho_truyen' if bt <= 1 else ('bi_truyen' if (i == 1 and d['tang'] in ('C0', 'C1', 'C2')) else 'ban_mon')
        s = clone(bid, ten, note, tt, lai, d['id'], d['tang'], i, TIER_NAC[d['tang']], secrecy); s['ban_cong_khai'] = bool(secrecy == 'pho_truyen' or (bt <= 2 and i >= 2)); SK.append(s); BY[d['id']].append(s)

# ---- kiểm tra kĩ năng ----
ids = [s['id'] for s in SK]; assert len(ids) == len(set(ids)); nm = [s['ten'] for s in SK]; assert len(nm) == len(set(nm))
for s in SK:
    assert 1 <= s['nac_bat_dau'] <= s['nac_toi_da'] <= 19; assert all(a in KH['chi_so'] for a in s['chi_so_bi_dong']), s['id']
    for e in s['hieu_ung_chu_dong']:
        assert all(a in ('noi_cong', 'the_luc', 'tam_luc', 'khi_huyet') for a in e['tieu_hao']), s['id']
        for t in e.get('trang_thai_xau', []): assert t['trang_thai'] in KH['trang_thai'], s['id']
json.dump({'trang_thai': 'de_xuat_2026-11-19_chua_duyet', 'pham_vi': 'the_luc (lớp 3b: bản môn)', 'kinh_nang': SK}, open(D + r'\ky_nang_the_luc.json', 'w', encoding='utf-8'), ensure_ascii=False, indent=1)

# ---- hồ sơ thế lực ----
PL = {p['id']: p for p in DC['khu']}
for q, o in KC.items():
    for p in o['khu']: PL[p['id']] = p
def place_country(pid):
    if pid in NODE: return NODE[pid]['quoc_gia']
    return {'DC': 'dai_chu', 'NS': 'nam_so', 'TL': 'thiet_lan', 'SD': 'sa_da', 'TS': 'tuyet_son', 'BV': 'bach_viet', 'DD': 'dong_doanh'}[pid.split('-')[1]]
low = collections.defaultdict(list)
for b in DC['chi_da']: low[b['the_luc']].append(b)
for q, o in KC.items():
    for b in o['chi_da']: low[b['the_luc']].append(b)
HP = {}
for d in TL:
    fid = d['id']; br = []
    for q in PDA.get(fid, {}).get('phan_da', []):
        br.append({'noi': NODE[q['nut']]['ten'], 'id_noi': q['nut'], 'nuoc': NODE[q['nut']]['quoc_gia'], 'dia_tang': q['dia_tang'], 'hang': q['ten_hang'], 'nac_da_chu': q['nac_da_chu'], 'nguon': 'nut'})
    for q in low.get(fid, []):
        pl = PL[q['khu']]; br.append({'noi': pl['ten'], 'id_noi': q['khu'], 'nuoc': place_country(q['khu']), 'dia_tang': q['dia_tang'], 'hang': q['hang'], 'nac_da_chu': q['nac_da_chu'], 'nguon': 'khu_thap'})
    by_c = collections.Counter(b['nuoc'] for b in br); by_t = collections.Counter(b['dia_tang'] for b in br)
    cvf = CV.get(fid, {}); chuc = cvf.get('chuc_vu', [])
    cap_n = collections.defaultdict(lambda: [0, 0])
    for c in chuc:
        cap_n[c['cap']][0] += c.get('min', 0); cap_n[c['cap']][1] += c.get('max', 0)
    named = [sum(v[0] for v in cap_n.values()), sum(v[1] for v in cap_n.values())]
    qs = d.get('quan_so') or 0; free_cap = max(FLOOR_FREE[d['tang']], min(CAP_FREE[d['tang']], round(qs * RATIO)))
    pv = PV.get(fid, {}).get('nut', {}); lv = collections.Counter(pv.values()); ctr = {NODE[n]['quoc_gia'] for n in pv if n in NODE}
    reach = 'da_quoc_gia' if len(ctr) >= 3 else ('quoc_gia' if len(ctr) == 2 or lv.get(3, 0) >= 3 else ('vung' if len(pv) >= 3 else 'diem'))
    HP[fid] = {'ten': d['ten'], 'tang': d['tang'], 'quoc_gia': d['quoc_gia'], 'linh_vuc': d['linh_vuc'], 'quan_so': qs, 'nac_thu_lanh': d.get('nac_thu_lanh'), 'thu_lanh': d.get('thu_lanh'),
               'phan_da': {'tong': len(br), 'theo_nuoc': dict(by_c), 'theo_dia_tang': dict(by_t), 'noi': sorted(br, key=lambda b: (-b['nac_da_chu'], b['noi']))},
               'npc_co_y_tao': {'tong_min': named[0], 'tong_max': named[1], 'theo_cap': {str(k): v for k, v in sorted(cap_n.items())}, 'so_chuc_vu': len(chuc), 'ghi_chu': 'cấp 1-5: tạo có ý; thân phận: người đứng đầu, phó, trưởng lão, chấp pháp…'},
               'npc_tu_do_sinh_theo_pham_vi_toi_da': free_cap, 'tam_anh_huong': {'muc': reach, 'nut_chi_phoi': lv.get(3, 0), 'nut_hien_dien': len(pv), 'so_nuoc': len(ctr), 'nuoc': sorted(ctr)},
               'ban_mon': [s['id'] for s in BY.get(fid, [])], 'muc_bao_thu_ban_mon': BAO_THU.get(d['linh_vuc'], 2)}
json.dump({'trang_thai': 'de_xuat_2026-11-19_chua_duyet', 'ghi_chu': 'Hồ sơ 99 thế lực. Số liệu tham khảo. npc_tu_do_sinh_theo_pham_vi_toi_da = trần NPC cấp 6-7 sinh theo phạm vi (quân số/200, kẹp theo tầng).', 'the_luc': HP}, open(D + r'\ho_so_the_luc.json', 'w', encoding='utf-8'), ensure_ascii=False, indent=1)

# ---- tài liệu ----
nlai = sum(1 for s in SK if s['lai']); tk = collections.Counter(d['tang'] for d in TL)
L = ['# Thế lực chi tiết: phân đà, NPC thân phận, bản môn (sinh bởi t152_the_luc_chi_tiet.py)', '', '> **Khung mẫu, số liệu tham khảo, chưa duyệt.** Dữ liệu: `du_lieu/ho_so_the_luc.json` (99 thế lực), `du_lieu/ky_nang_the_luc.json` (' + str(len(SK)) + ' kĩ năng bản môn, ' + str(nlai) + ' kĩ năng lai). Bảng kĩ năng: `26a-ky-nang-ban-mon.md`. Quy tắc cừu hận bản môn và kĩ năng lai: xem mục 3–4 dưới.', '',
     '## 1. Hồ sơ mỗi thế lực gồm gì', '', '| Mục | Ý nghĩa |', '|---|---|', '| `phan_da` | các nơi có phân đà / chi đà / điểm liên lạc: tên nơi, nước, địa tầng, nấc đà chủ (gồm nút lớn và khu thấp T2–T4 đã sinh ở `14`, `14a`) |',
     '| `npc_co_y_tao` | NPC **cố ý tạo, có thân phận** (người đứng đầu, phó, trưởng lão, chấp pháp…): số tối thiểu và tối đa theo cấp 1–5, lấy từ khung chức vụ (`08`) |', '| `npc_tu_do_sinh_theo_pham_vi_toi_da` | **trần NPC tự do** (cấp 6–7) sinh theo phạm vi: quân số / 200, kẹp theo tầng (sàn–trần: C0 40–300, C1 30–200, C2 20–120, C3 8–60, C4 4–30) |',
     '| `tam_anh_huong` | **tầm ảnh hưởng** suy từ bản đồ phạm vi (`06`): số nút chi phối, số nút hiện diện, số nước; mức `diem` / `vung` / `quoc_gia` / `da_quoc_gia` |', '| `ban_mon` | danh sách kĩ năng bản môn |', '| `muc_bao_thu_ban_mon` | 0–5, mức thế lực giữ kín và truy cứu người ngoài dùng bản môn (mục 3) |', '',
     '**Cách mình hiểu "npc tự do":** là NPC sinh theo phạm vi ảnh hưởng (cấp 6–7, vô danh hoặc ít tên) đứng ngoài nhóm NPC cố ý tạo; bạn sửa nếu ý khác.', '',
     '## 2. Tổng quan theo tầng', '', '| Tầng | Số thế lực | Phân đà trung bình | NPC cố ý tạo (min–max, trung bình) | Trần NPC tự do (trung bình) | Bản môn (trung bình) |', '|---|---|---|---|---|---|']
for t in ('C0', 'C1', 'C2', 'C3', 'C4'):
    h = [v for k, v in HP.items() if v['tang'] == t]
    L.append(f"| {t} | {len(h)} | {sum(x['phan_da']['tong'] for x in h) / len(h):.1f} | {sum(x['npc_co_y_tao']['tong_min'] for x in h) / len(h):.0f}–{sum(x['npc_co_y_tao']['tong_max'] for x in h) / len(h):.0f} | {sum(x['npc_tu_do_sinh_theo_pham_vi_toi_da'] for x in h) / len(h):.0f} | {sum(len(x['ban_mon']) for x in h) / len(h):.1f} |")
L += ['', '### Đại Dực (chi tiết thử nghiệm, vì lớp thấp Đại Dực đã đầy đủ)', '', '| Thế lực | Tầng | Phân đà (nước) | NPC cố ý tạo | Trần NPC tự do | Tầm ảnh hưởng | Bản môn |', '|---|---|---|---|---|---|---|']
for fid, v in HP.items():
    if v['quoc_gia'] == 'dai_chu': L.append(f"| {v['ten']} | {v['tang']} | {v['phan_da']['tong']} ({', '.join(f'{QG[k]} {n}' for k, n in sorted(v['phan_da']['theo_nuoc'].items(), key=lambda x: -x[1])[:3])}) | {v['npc_co_y_tao']['tong_min']}–{v['npc_co_y_tao']['tong_max']} | {v['npc_tu_do_sinh_theo_pham_vi_toi_da']} | {v['tam_anh_huong']['muc']} | {len(v['ban_mon'])} |")
L += ['', '## 3. Cừu hận khi người ngoài dùng kĩ năng bản môn (đề xuất, chờ chốt)', '',
      '**Mình nghĩ nên có**, nhưng có điều kiện để không phạt oan người chơi và NPC học bằng cách chính đáng.', '',
      '| Khâu | Quy tắc đề xuất |', '|---|---|', '| Khi nào tính | người **không thuộc thế lực** và **không được phép** thi triển bản môn **trước mắt người thế lực biết nó** (nhận ra chiêu) |',
      '| Mức nặng | `do_kin` của kĩ năng × `muc_bao_thu` của thế lực. `pho_truyen` (mức 0–1) không gây cừu hận; `ban_mon` gây cừu hận; `bi_truyen` (kĩ năng lõi của C0–C2) gây cừu hận nặng, có thể bị truy sát |',
      '| Ai nhận ra | người thế lực có mặt, hoặc có bản môn cùng nhánh; xác suất nhận ra theo cấp và độ thuần thục của người dùng; **dùng nơi vắng thì không bị phát hiện** |',
      '| Lan truyền | **chỉ lan nếu nhân chứng còn sống và báo về** (đúng ý bạn); dùng mô hình thù hận lan truyền đã có (`11`): theo cấp, vai trò, phân đà, 0,6 mỗi bước |',
      '| Ngoại lệ (không cừu hận) | **thế lực bán công khai** (`ban_cong_khai`, bán thật chứ không bán chui; hiếm), được **truyền hợp lệ** (có thầy bảo lãnh, thành viên truyền), **xuất môn hợp lệ**, **tặng bởi chủ môn**, biến thể đã đổi chiêu (không còn là bản môn) |',
      '| Cơ duyên (nhặt bí tịch) | có **thời gian ân hạn**, người chơi chọn: **xin phép / trả giá / gia nhập / giấu không dùng nơi công cộng**; không phạt ngay |',
      '| Lựa chọn của người chơi | thu liễm (không dùng), xin truyền, trả nợ bằng nhiệm vụ, gia nhập; hoặc chấp nhận bị truy |', '',
      '**Lý do nên làm:** tạo nguy cơ thật cho việc "học lén", làm thế giới giang hồ có luật; tận dụng mô hình thù hận và thông tin đã có; mỗi thế lực khác nhau (bảo thủ khác nhau). **Rủi ro:** phạt người chơi nhặt bí tịch cơ duyên; tránh bằng ân hạn và ngoại lệ. Mức bảo thủ theo lĩnh vực: ma giáo, sát thủ 5; kiếm phái, đạo môn, quan phủ, cơ quan, độc cổ, hào tộc 4; phật môn, dược, rèn, man tộc, thổ phỉ, hải tặc, tình báo, dệt may 3; thương, tiêu cục, khất cái, tu hành, ngọc trai, thuê 2; vận tải, ngư thú 1; lãng nhân 0 (không có bản môn).', '',
      '## 4. Kĩ năng lai (đã chốt: có, phủ cả ba lớp, chủ yếu ở thế lực)', '', '- Một **võ kĩ có `nguyen_to_phu`**: sát thương vật lý theo võ kĩ, **thêm trạng thái xấu của nguyên tố** (xác suất tham khảo 25%) và **một phần sát thương nguyên tố** (`ti_le_sat_thuong_nguyen_to`, tham khảo 25%), tốn thêm nội công.', '- Khắc nguyên tố chỉ áp lên **phần nguyên tố** (không nhân cả đòn).', f'- Hiện có **{nlai}** kĩ năng lai ở lớp thế lực; thêm vài cái ở lớp vùng văn hoá và quốc gia (xem `25b`).', '']
open(G + r'\26-the-luc-chi-tiet.md', 'w', encoding='utf-8').write('\n'.join(L))
L2 = ['# Kĩ năng bản môn của thế lực (sinh bởi t152)', '', '> **Khung mẫu, hệ số tham khảo.** "Lai" = kĩ năng lai (võ kĩ kèm nguyên tố phụ). Độ kín: `bi_truyen` (lõi, C0–C2) / `ban_mon` / `pho_truyen` (không gây cừu hận). Thế lực không có bản môn: ' + ', '.join(d['ten'] for d in TL if not BY.get(d['id'])) + '.', '']
for t in ('C0', 'C1', 'C2', 'C3', 'C4'):
    L2 += [f'## {t}', '', '| Thế lực | Kĩ năng | Loại | Nấc | Lai | Độ kín |', '|---|---|---|---|---|---|']
    for d in TL:
        if d['tang'] == t:
            for s in BY.get(d['id'], []): L2.append(f"| {d['ten']} | {s['ten']} | {s['loai']} | {s['nac_bat_dau']}–{s['nac_toi_da']} | {'lai ' + KH['nguyen_to'][s['rieng']['nguyen_to_phu']]['ten'] if s['lai'] else ''} | {s['do_kin']} |")
    L2.append('')
open(G + r'\26a-ky-nang-ban-mon.md', 'w', encoding='utf-8').write('\n'.join(L2))
print(len(SK), 'bản môn;', nlai, 'lai;', sum(1 for d in TL if not BY.get(d['id'])), 'thế lực không bản môn;', 'OK')
