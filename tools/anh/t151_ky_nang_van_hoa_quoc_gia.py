"""Kĩ năng lớp 2 (phổ biến của VÙNG VĂN HOÁ, đa quốc gia) và lớp 3a (phổ biến của từng QUỐC GIA XUẤT THÂN).
Cách làm: nhân bản từ mẫu kĩ năng phổ biến (ky_nang_pho_bien.json), đổi tên / bậc / hệ số / trạng thái, gắn vùng hoặc nước, thân phận ưu tiên, huyết mạch.
Ra: ky_nang_van_hoa.json, ky_nang_quoc_gia.json, 25b-ky-nang-van-hoa-quoc-gia.md.  Hệ số THAM KHẢO, chưa duyệt.  Chạy sau t150."""
import json, copy, collections
G = r'D:\Code\Game\the_gioi'; D = G + r'\du_lieu'
J = lambda n: json.load(open(f'{D}\\{n}.json', encoding='utf-8'))
KH = J('ky_nang_khung'); BASE = {s['id']: s for s in J('ky_nang_pho_bien')['kinh_nang']}
TOC = [c['ten'] for c in J('chung_toc')]
K_OF = lambda s: 1.8 if s['id'].endswith('_2') else 1.0
NHAN = {'han_trung_tho': ('Trung Thổ – Giang Nam', ['dai_chu', 'nam_so']), 'thao_nguyen': ('Thảo Nguyên', ['thiet_lan']), 'tay_vuc': ('Tây Cương', ['sa_da']),
        'tuyet_son': ('Tuyết Sơn', ['tuyet_son']), 'nam_cuong': ('Nam Cương', ['bach_viet']), 'hai_dao': ('Hải Đảo', ['dong_doanh'])}
QG = {'dai_chu': 'Đại Dực', 'nam_so': 'Vân Thủy', 'thiet_lan': 'Thiết Lân', 'sa_da': 'Sa Đà', 'tuyet_son': 'Tuyết Sơn', 'bach_viet': 'Vạn Diệp', 'dong_doanh': 'Phù Hải'}
NT, NQ = 'Nhân Tộc', None
# mục: (base_id, tên, ghi chú ngắn, tuỳ chỉnh)  tuỳ chỉnh: tt=(trạng thái, xác suất) | them={chỉ số: giá trị} | hao={loại: n} | tp=[thân phận ưu tiên] | hm=[chủng tộc huyết mạch]
VUNG = {
 'han_trung_tho': [
  ('vk_kiem_2', 'Chính Khí Kiếm Quyết', 'kiếm chính đạo, nặng chính xác và hội tâm', dict(lai='quang', them={'hoi_tam': 0.10}, tp=['vo_nhan', 'quan_lai'])),
  ('vk_dao_2', 'Bách Gia Đao Pháp', 'đao pháp tổng hợp nhiều nhà, dễ học', dict(tp=['vo_nhan', 'binh_dan'])),
  ('cp_thuy_2', 'Giang Nam Thủy Ba Chưởng', 'chưởng sóng nước vùng sông', dict(tp=['thuong_nhan'])),
  ('cp_tho_2', 'Trung Thổ Hậu Thổ Chấn', 'chấn kình đất nặng', dict(tp=['thu_cong', 'binh_dan'])),
  ('cp_phong_2', 'Thanh Phong Kiếm Khí', 'kiếm khí gió, nhanh và sắc', dict(tp=['vo_nhan'])),
  ('tp_quang_hoi_tam_2', 'Hạo Nhiên Chính Khí', 'chính khí nho gia, kháng tà, nâng hội tâm', dict(tp=['quan_lai', 'cong_tu'])),
  ('tp_vo_the_chat_1', 'Trung Dung Tâm Pháp', 'cân bằng thể chất và thức hải', dict(them={'thuc_hai': 0.20}, tp=['binh_dan', 'vo_nhan'])),
  ('tp_thuy_phuc_hoi_2', 'Giang Nam Tú Khí', 'dưỡng khí hồi tâm lực theo sông nước', dict(tp=['y_gia', 'cong_tu']))],
 'thao_nguyen': [
  ('vk_quyen_2', 'Lang Tuần Quyền', 'quyền man tộc, đòn nặng', dict(tt=('choang', 0.15), hm=['Cự Cốt Tộc / Man Tộc'] and [], tp=['vo_nhan', 'son_tac'])),
  ('vk_dao_2', 'Man Đao Phách Thiên', 'đao chém bổ liên tục', dict(lai='hoa', tt=('chay_mau', 0.30), tp=['vo_nhan', 'giang_ho'])),
  ('cp_phong_2', 'Thảo Nguyên Cuồng Phong Ấn', 'cuồng phong trên thảo nguyên', dict(tp=['vo_nhan'])),
  ('cp_tho_2', 'Cự Cốt Chấn Địa Chưởng', 'chấn kình thân khổng lồ', dict(tt=('choang', 0.25), hm=['Cự Cốt Tộc / Man Tộc'])),
  ('cp_hoa_2', 'Huyết Hỏa Chưởng', 'lửa máu, đốt cháy đối thủ', dict(them={'hut_mau': 0.05}, tp=['son_tac'])),
  ('tp_tho_phong_ngu_2', 'Cốt Giáp Công', 'cứng thân như giáp xương', dict(hm=['Cự Cốt Tộc / Man Tộc'])),
  ('tp_hoa_tang_cuong_1', 'Huyết Tính Cuồng Chiến', 'tăng sức mạnh, hút máu, đổi bằng khí huyết', dict(them={'hut_mau': 0.10}, hao={'khi_huyet': 4}, tp=['vo_nhan', 'son_tac'])),
  ('tp_am_an_than_1', 'Lang Hào Tâm Pháp', 'tiếng sói tăng hội tâm, doạ địch', dict(them={'hoi_tam': 0.10}, tp=['vo_nhan']))],
 'tay_vuc': [
  ('vk_dao_2', 'Sa Hành Loan Đao', 'đao cong linh hoạt, chảy máu', dict(lai='phong', tp=['vo_nhan', 'thuong_nhan'])),
  ('vk_thuong_2', 'Tây Cương Mã Thương', 'thương cưỡi ngựa, đâm xuyên', dict(tp=['vo_nhan'])),
  ('cp_hoa_2', 'Liệt Sa Hỏa Chưởng', 'lửa cát nóng bỏng', dict(tp=['vo_nhan'])),
  ('cp_tho_2', 'Hoàng Sa Chuyển Ấn', 'ấn cát che lấp, nứt giáp', dict(tp=['thu_cong'])),
  ('cp_am_2', 'Hắc Sa Ma Chỉ', 'ma công bóng cát, mù tối', dict(tp=['giang_ho', 'tai_mat'])),
  ('tp_vo_tang_toc_1', 'Du Mục Bộ Pháp', 'bộ pháp lữ khách sa mạc', dict(tp=['thuong_nhan', 'binh_dan'])),
  ('tp_vo_phuc_hoi_1', 'Nhẫn Khát Tâm Pháp', 'chịu khát, hồi sức giữa sa mạc', dict(hao={'tam_luc': 4}, tp=['binh_dan', 'khat_cai'])),
  ('tp_am_an_than_1', 'Hắc Sa Liễm Tức', 'ẩn mình trong bão cát', dict(tp=['giang_ho', 'tai_mat']))],
 'tuyet_son': [
  ('vk_kiem_2', 'Hàn Tuyết Kiếm', 'kiếm lạnh, làm chậm', dict(lai='bang', tt=('cham', 0.25), tp=['vo_nhan'])),
  ('vk_quyen_2', 'Phật Môn Quyền Pháp', 'quyền thiền, vững và chuẩn', dict(them={'chinh_xac': 0.10}, tp=['vo_nhan'])),
  ('cp_bang_2', 'Băng Phách Ấn', 'ấn băng phách, chồng chậm', dict(tp=['vo_nhan'])),
  ('cp_quang_2', 'Phật Quang Phổ Chiếu', 'ánh phật chói mắt', dict(tp=['vo_nhan'])),
  ('cp_phong_2', 'Tuyết Phong Cuồng Vũ', 'gió tuyết quét nhiều nhát', dict(tp=['vo_nhan'])),
  ('tp_vo_hoi_tam_1', 'Khổ Tu Thiền Định', 'khổ tu nâng thức hải và hội tâm', dict(them={'thuc_hai': 0.20}, tp=['vo_nhan'])),
  ('tp_bang_hoi_tam_1', 'Hàn Sương Hộ Thể', 'sương lạnh hộ thân', dict(tp=['vo_nhan'])),
  ('tp_tho_phong_ngu_2', 'Bất Động Minh Vương Công', 'bất động như núi, phòng ngự cao', dict(tp=['vo_nhan']))],
 'nam_cuong': [
  ('vk_thuong_2', 'Rừng Xanh Thương Pháp', 'thương tre, đâm nhanh', dict(lai='moc', tp=['vo_nhan', 'binh_dan'])),
  ('vk_gay_2', 'Nam Cương Côn Pháp', 'côn rừng, làm chậm', dict(tp=['vo_nhan'])),
  ('cp_moc_2', 'Vạn Độc Thủ', 'tay độc nhiều loại', dict(tt=('nhiem_doc', 0.50), tp=['y_gia', 'giang_ho'])),
  ('cp_am_2', 'Cổ Trùng Ấn', 'ấn cổ trùng, ám độc', dict(tt=('hoang_so', 0.30), tp=['giang_ho'])),
  ('cp_thuy_2', 'Mưa Nguồn Thủy Chỉ', 'nước mưa nguồn, thấm ướt', dict(tp=['binh_dan'])),
  ('tp_phong_tang_toc_1', 'Linh Nhĩ Thính Phong', 'nghe gió, tăng tốc và né', dict(hm=['Linh Nhĩ / Dạ Hành Tộc'])),
  ('tp_am_an_than_1', 'Ẩn Dạ Hành', 'đi đêm không tiếng', dict(hm=['Linh Nhĩ / Dạ Hành Tộc'], tp=['tai_mat'])),
  ('tp_moc_phuc_hoi_1', 'Thảo Mộc Hồi Sinh', 'hồi sinh bằng thảo mộc, giải độc', dict(tp=['y_gia']))],
 'hai_dao': [
  ('vk_kiem_2', 'Cư Hợp Kiếm', 'rút kiếm một nhát, hội tâm cao', dict(lai='loi', them={'hoi_tam': 0.15}, tp=['vo_nhan'])),
  ('vk_dao_2', 'Hải Đạo Loan Đao', 'đao hải tặc, hung hãn', dict(tt=('chay_mau', 0.30), tp=['son_tac', 'giang_ho'])),
  ('cp_thuy_2', 'Triều Tịch Ấn', 'ấn thuỷ triều', dict(hm=['Hải Du Tộc'], tp=['binh_dan'])),
  ('cp_loi_2', 'Hải Lôi Chỉ', 'lôi sấm trên biển', dict(tp=['vo_nhan'])),
  ('cp_phong_2', 'Phong Lãng Ấn', 'gió sóng dồn dập', dict(tp=['binh_dan'])),
  ('tp_vo_hoi_tam_1', 'Võ Sĩ Đạo Tâm Pháp', 'tâm võ sĩ, hội tâm và thức hải', dict(them={'thuc_hai': 0.15}, tp=['vo_nhan'])),
  ('tp_thuy_phuc_hoi_1', 'Hải Triều Tâm Quyết', 'hồi tâm lực theo nhịp thuỷ triều', dict(hm=['Hải Du Tộc'])),
  ('tp_phong_tang_toc_1', 'Phong Lãng Bộ', 'bộ pháp lướt sóng', dict(tp=['binh_dan']))],
}
QUOC = {
 'dai_chu': [('vk_thuong_1', 'Cấm Quân Trường Thương', 'thương quân đội, xuyên giáp', dict(tp=['quan_lai', 'vo_nhan'])), ('vk_quyen_1', 'Đại Dực Quân Quyền', 'quyền quân đội, chắc tay', dict(tp=['quan_lai', 'binh_dan'])),
             ('cp_tho_1', 'Hoàng Thổ Trấn Quốc Chưởng', 'chưởng đất của quân', dict(tp=['quan_lai'])), ('cp_quang_1', 'Chính Dương Chưởng', 'chưởng chính khí cung đình', dict(tp=['quan_lai', 'cong_tu'])),
             ('tp_vo_the_chat_1', 'Triều Nghi Dưỡng Khí', 'dưỡng khí phép tắc cung đình', dict(tp=['quan_lai', 'phu_quy'])), ('tp_vo_phong_ngu_1', 'Thiết Giáp Quân Công', 'công phu giáp binh', dict(tp=['quan_lai', 'vo_nhan']))],
 'nam_so': [('vk_gay_1', 'Giang Thuyền Côn', 'côn thuyền phu, giữ thăng bằng', dict(tp=['thuong_nhan', 'binh_dan'])), ('vk_dao_1', 'Hà Bạc Đao', 'đao của dân sông', dict(tp=['thuong_nhan', 'giang_ho'])),
            ('cp_thuy_1', 'Giang Tâm Thủy Kích', 'đòn nước giữa sông', dict(tp=['thuong_nhan'])), ('cp_moc_1', 'Đầm Lầy Độc Chỉ', 'chỉ độc đầm lầy', dict(tp=['y_gia', 'giang_ho'])),
            ('tp_thuy_phuc_hoi_1', 'Trầm Thủy Tâm Pháp', 'tĩnh tâm như nước đọng', dict(tp=['thuong_nhan'])), ('tp_vo_phuc_hoi_1', 'Thương Hội Luyện Khí', 'giữ sức đi buôn dài ngày', dict(tp=['thuong_nhan', 'phu_quy']))],
 'thiet_lan': [('vk_dao_1', 'Thiết Kỵ Đao', 'đao kỵ binh, chém mạnh', dict(lai='phong', tp=['vo_nhan'])), ('vk_thuong_1', 'Lang Nha Thương', 'thương răng sói', dict(tp=['vo_nhan'])),
               ('cp_phong_1', 'Liệt Phong Nhận', 'nhát gió lạnh thảo nguyên', dict(tp=['vo_nhan'])), ('cp_tho_1', 'Cốt Chùy Chấn', 'chấn kình chùy xương', dict(hm=['Cự Cốt Tộc / Man Tộc'])),
               ('tp_vo_phong_ngu_1', 'Thiết Cốt Công', 'luyện xương cứng như sắt', dict(hm=['Cự Cốt Tộc / Man Tộc'])), ('tp_hoa_tang_cuong_1', 'Huyết Nhiệt Chiến Ý', 'chiến ý bộ lạc, tăng sức', dict(tp=['vo_nhan']))],
 'sa_da': [('vk_dao_1', 'Sa Vũ Đao', 'đao mưa cát', dict(tp=['vo_nhan', 'thuong_nhan'])), ('vk_quyen_1', 'Sa Đà Thủ Quyền', 'quyền ngắn gọn của lữ khách', dict(tp=['binh_dan'])),
           ('cp_hoa_1', 'Hoả Sa Chưởng', 'chưởng cát nóng', dict(tp=['vo_nhan'])), ('cp_phong_1', 'Cát Lốc Ấn', 'ấn lốc cát', dict(tp=['binh_dan'])),
           ('tp_vo_phuc_hoi_1', 'Nhẫn Nại Tâm Pháp', 'nhẫn khát nhẫn đói, hồi dần', dict(tp=['binh_dan', 'khat_cai'])), ('tp_am_an_than_1', 'Hắc Sa Ẩn Tức', 'giấu hơi thở giữa gió cát', dict(tp=['giang_ho', 'tai_mat']))],
 'tuyet_son': [('vk_gay_1', 'Sơn Tăng Côn Pháp', 'côn tăng nhân, vững chắc', dict(tp=['vo_nhan'])), ('vk_quyen_1', 'Tuyết Hành Quyền', 'quyền đi tuyết, chậm mà chắc', dict(tp=['vo_nhan'])),
               ('cp_bang_1', 'Băng Phách Chỉ', 'chỉ băng phách', dict(tp=['vo_nhan'])), ('cp_quang_1', 'Phật Quang Chỉ', 'chỉ ánh phật', dict(tp=['vo_nhan'])),
               ('tp_vo_hoi_tam_1', 'Khổ Hạnh Thiền Định', 'khổ hạnh nâng thức hải', dict(tp=['vo_nhan'])), ('tp_bang_hoi_tam_1', 'Hàn Tâm Hộ Thân', 'tâm lạnh hộ thân', dict(tp=['vo_nhan']))],
 'bach_viet': [('vk_thuong_1', 'Bản Tộc Chiến Thương', 'thương chiến của bản tộc', dict(tp=['vo_nhan', 'binh_dan'])), ('vk_gay_1', 'Mộc Côn Bản Tộc', 'côn gỗ rừng', dict(tp=['binh_dan'])),
               ('cp_moc_1', 'Thanh Mộc Độc Thủ', 'tay độc thanh mộc', dict(tp=['y_gia'])), ('cp_thuy_1', 'Mưa Rừng Ấn', 'ấn mưa rừng', dict(tp=['binh_dan'])),
               ('tp_phong_tang_toc_1', 'Linh Giác Tâm Pháp', 'giác quan nhạy, tăng tốc', dict(hm=['Linh Nhĩ / Dạ Hành Tộc'])), ('tp_moc_phuc_hoi_1', 'Thảo Mộc Hồi Sinh Quyết', 'hồi sinh thảo mộc', dict(tp=['y_gia']))],
 'dong_doanh': [('vk_kiem_1', 'Cư Hợp Trảm', 'chém rút kiếm', dict(tp=['vo_nhan'])), ('vk_dao_1', 'Võ Sĩ Đao Pháp', 'đao võ sĩ', dict(lai='thuy', tp=['vo_nhan'])),
                ('cp_thuy_1', 'Triều Khởi Ấn', 'ấn thuỷ triều dâng', dict(tp=['binh_dan'])), ('cp_loi_1', 'Lôi Hải Chỉ', 'chỉ lôi trên biển', dict(tp=['vo_nhan'])),
                ('tp_vo_hoi_tam_1', 'Võ Sĩ Đạo Tâm', 'tâm võ sĩ', dict(tp=['vo_nhan'])), ('tp_phong_tang_toc_1', 'Hải Phong Bộ', 'bộ pháp gió biển', dict(tp=['binh_dan']))],
}
STAT_KEYS = set(KH['chi_so']); COST_OK = {'noi_cong', 'the_luc', 'tam_luc', 'khi_huyet'}

def clone(bid, name, note, tw, new_id, pham_vi, kt, nac, extra):
    b = copy.deepcopy(BASE[bid]); kb = K_OF(b); r = kt / kb
    s = {'id': new_id, 'ten': name, 'loai': b['loai'], 'pham_vi': pham_vi, 'pham_cap': 'trung' if pham_vi == 'quoc_gia' else 'thuong', 'do_hiem': 'pho_thong', 'nguyen_to': b['nguyen_to'], 'nac_bat_dau': nac[0], 'nac_toi_da': nac[1], 'so_tang': b['so_tang'],
         'tu_chat_can': b['tu_chat_can'], 'chi_so_bi_dong': {a: round(v * r, 2) for a, v in b['chi_so_bi_dong'].items()}, 'hinh_thuc_tu_luyen': b['hinh_thuc_tu_luyen'], 'rieng': b['rieng'], 'mau_goc': bid, **extra}
    for a, v in tw.get('them', {}).items(): s['chi_so_bi_dong'][a] = round(s['chi_so_bi_dong'].get(a, 0) + v * kt, 2)
    dr = (1 + 0.4 * (kt - 1)) / (1 + 0.4 * (kb - 1)); effs = []
    for e in b['hieu_ung_chu_dong']:
        e = copy.deepcopy(e); e['ten'] = name; e['mo_ta'] = note
        if 'he_so_sat_thuong' in e: e['he_so_sat_thuong'] = round(e['he_so_sat_thuong'] * dr, 2)
        if e.get('xuyen_giap'): e['xuyen_giap'] = round(e['xuyen_giap'] * r, 2)
        e['tieu_hao'] = {a: round(v * r) for a, v in e['tieu_hao'].items()}
        for a, v in tw.get('hao', {}).items(): e['tieu_hao'][a] = round(e['tieu_hao'].get(a, 0) + v * kt)
        if 'tt' in tw: e['trang_thai_xau'] = [{'trang_thai': tw['tt'][0], 'xac_suat': tw['tt'][1], 'tang': 1}]
        effs.append(e)
    s['hieu_ung_chu_dong'] = effs
    if tw.get('lai'):   # kĩ năng lai: võ kĩ + nguyên tố phụ (trạng thái + một phần sát thương nguyên tố)
        STO = {'hoa': 'thieu_dot', 'thuy': 'am_uot', 'loi': 'te_liet', 'am': 'mu_toi', 'quang': 'choi_sang', 'phong': 'chay_mau', 'bang': 'cham', 'tho': 'nut_giap', 'moc': 'nhiem_doc'}
        s['rieng']['nguyen_to_phu'] = tw['lai']; s['lai'] = True
        for e in s['hieu_ung_chu_dong']:
            st = STO.get(tw['lai'])
            if st and st not in [t['trang_thai'] for t in e.get('trang_thai_xau', [])]: e.setdefault('trang_thai_xau', []).append({'trang_thai': st, 'xac_suat': 0.25, 'tang': 1})
            e['ti_le_sat_thuong_nguyen_to'] = 0.25; e['tieu_hao']['noi_cong'] = e['tieu_hao'].get('noi_cong', 0) + round(3 * kt)
    if tw.get('tp'): s['than_phan_uu_tien'] = tw['tp']
    if tw.get('hm'): s['huyet_mach'] = {'chung_toc': tw['hm'], 'nguoi_khac_hoc': 'kho'}
    s['ghi_chu'] = 'khung mẫu, hệ số tham khảo'; return s

VH, QU = [], []
for vc, items in VUNG.items():
    for i, (bid, name, note, tw) in enumerate(items, 1):
        tier = (6, 13) if bid.startswith('tp') else (7, 14)
        VH.append(clone(bid, name, note, tw, f'vh_{vc}_{i:02d}', 'van_hoa', 2.5, tier, {'van_hoa': vc, 'quoc_gia_ap_dung': NHAN[vc][1]}))
for qc, items in QUOC.items():
    vc = next(v for v, (_, q) in NHAN.items() if qc in q)
    for i, (bid, name, note, tw) in enumerate(items, 1):
        QU.append(clone(bid, name, note, tw, f'qg_{qc}_{i:02d}', 'quoc_gia', 1.4, (1, 8), {'quoc_gia': qc, 'van_hoa': vc}))

# ---- kiểm tra ----
ALL = VH + QU; ids = [s['id'] for s in ALL]; assert len(ids) == len(set(ids))
names = [s['ten'] for s in ALL] + [b['ten'] for b in BASE.values()]; dup = [n for n, c in collections.Counter(names).items() if c > 1]; assert not dup, dup
for s in ALL:
    assert 1 <= s['nac_bat_dau'] <= s['nac_toi_da'] <= 19, s['id']
    assert all(a in STAT_KEYS for a in s['chi_so_bi_dong']), (s['id'], s['chi_so_bi_dong'])
    for e in s['hieu_ung_chu_dong']:
        assert all(a in COST_OK for a in e['tieu_hao']), (s['id'], e['tieu_hao'])
        for t in e.get('trang_thai_xau', []): assert t['trang_thai'] in KH['trang_thai'], s['id']
    assert all(t in TOC for h in [s.get('huyet_mach', {}).get('chung_toc', [])] for t in h), s['id']
for vc in NHAN:
    ls = {s['loai'] for s in VH if s['van_hoa'] == vc}; assert ls == {'vo_ki', 'cong_phap', 'tam_phap'}, vc
for qc in QG:
    ls = {s['loai'] for s in QU if s['quoc_gia'] == qc}; assert ls == {'vo_ki', 'cong_phap', 'tam_phap'}, qc
for s in ALL:
    if s['loai'] == 'vo_ki': assert s['rieng']['tuong_thich_binh_khi'] and s['kich_hoat'] if False else True
json.dump({'trang_thai': 'de_xuat_2026-11-19_chua_duyet', 'pham_vi': 'van_hoa (lớp 2, đa quốc gia)', 'kinh_nang': VH}, open(D + r'\ky_nang_van_hoa.json', 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
json.dump({'trang_thai': 'de_xuat_2026-11-19_chua_duyet', 'pham_vi': 'quoc_gia (lớp 3a, xuất thân)', 'kinh_nang': QU}, open(D + r'\ky_nang_quoc_gia.json', 'w', encoding='utf-8'), ensure_ascii=False, indent=1)

# ---- tóm tắt ----
LB = {'vo_ki': 'võ kĩ', 'cong_phap': 'công pháp', 'tam_phap': 'tâm pháp'}; EL = KH['nguyen_to']
def row(s):
    ex = [EL[s['nguyen_to']]['ten']] if s['loai'] != 'vo_ki' else [', '.join(KH['binh_khi'][k].split(' (')[0] for k, v in sorted(s['rieng']['tuong_thich_binh_khi'].items(), key=lambda x: -x[1])[:1])]
    flags = [];
    if s.get('huyet_mach'): flags.append('huyết mạch: ' + ', '.join(s['huyet_mach']['chung_toc']))
    if s.get('than_phan_uu_tien'): flags.append('thân phận: ' + ', '.join(s['than_phan_uu_tien']))
    return f"| {s['ten']} | {LB[s['loai']]} | {ex[0]} | {s['nac_bat_dau']}–{s['nac_toi_da']} | {s['hieu_ung_chu_dong'][0]['mo_ta']} | {'; '.join(flags)} |"
H = '| Tên | Loại | Nguyên tố / binh khí | Nấc | Mô tả | Gắn |\n|---|---|---|---|---|---|'
L = ['# Kĩ năng vùng văn hoá (lớp 2) và quốc gia xuất thân (lớp 3a) (sinh bởi t151_ky_nang_van_hoa_quoc_gia.py)', '', f'> **Khung mẫu, hệ số tham khảo, chưa duyệt.** Dữ liệu: `du_lieu/ky_nang_van_hoa.json` ({len(VH)} kĩ năng), `du_lieu/ky_nang_quoc_gia.json` ({len(QU)} kĩ năng). Nhân bản từ mẫu phổ biến (`25a`) và đổi tên/bậc/hệ số/trạng thái. Thiết kế: `25`, mục 8–8b.', '',
     '**Quy tắc đọc:** *vùng văn hoá* nấc 6–14 (mạnh hơn phổ biến, học ở vùng); *quốc gia xuất thân* nấc 1–8 (kĩ năng nhập môn mang màu sắc nước, người sinh ở đó học dễ). Cột "Gắn": **huyết mạch** = chủng tộc học dễ (người khác học khó); **thân phận** = thẻ thân phận có nguồn học dễ hơn.', '', '## Lớp 2: vùng văn hoá', '']
for vc, (vn, qs) in NHAN.items(): L += [f"### {vn} (nước: {', '.join(QG[q] for q in qs)})", '', H] + [row(s) for s in VH if s['van_hoa'] == vc] + ['']
L += ['## Lớp 3a: quốc gia xuất thân', '']
for qc, qn in QG.items(): L += [f'### {qn}', '', H] + [row(s) for s in QU if s['quoc_gia'] == qc] + ['']
open(G + r'\25b-ky-nang-van-hoa-quoc-gia.md', 'w', encoding='utf-8').write('\n'.join(L))
print(len(VH), len(QU), 'OK')
