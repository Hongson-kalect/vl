"""t195: SỰ KIỆN ĐỊA PHƯƠNG (doc 68): sự kiện riêng cho khu sinh tự động (T2/T3/T4) và thế lực địa phương DP-*, mọi nước.
Mỗi khu: 3 sự kiện chung theo địa tầng + 1 sự kiện theo lĩnh vực thế lực địa phương (T2: 4 chung). Sự kiện gắn LOẠI địa điểm (dd_loai) như 67.
Ra: du_lieu/su_kien_dia_phuong.json (+ dấu ấn mới thêm vào cuc_tinh_dau_an.json). Chạy lại được, seed cố định.
Không có trẻ em; mô tả không dùng tên người thật."""
import json, random, collections

DL = r'D:\Code\Game\the_gioi\du_lieu'
ld = lambda f: json.load(open(f'{DL}\\{f}.json', encoding='utf8'))
NL = {x['ten']: x['id'] for x in ld('nguyen_lieu')['nguyen_lieu']}

# ---------------- dấu ấn mới ----------------
CT_MOI = {
    'giup_dan_nop_thue': ('nhan_hau', 'bạn đã nộp thuế giúp dân khó khăn'), 'xin_giam_thue_cho_dan': ('nhan_hau', 'bạn đã lên nha môn xin giảm thuế cho dân'),
    'khuyen_dan_nop_thue': ('phuc_tap', 'bạn khuyên dân cố nộp đủ thuế'), 'san_thu_pha_ruong': ('phuc_tap', 'bạn giết thú phá ruộng lấy da'),
    'cuu_nguoi_la': ('nhan_hau', 'bạn chữa giúp người lạ bị thương'), 'bao_quan_nguoi_la': ('phuc_tap', 'bạn báo quan về người lạ bị thương'),
    'bo_mac_nguoi_bi_thuong': ('tan_nhan', 'bạn bỏ mặc người lạ bị thương'), 'xu_cong_binh_tranh_ruong': ('nhan_hau', 'bạn xử công bằng vụ tranh ruộng'),
    'nhan_qua_xu_thien_vi': ('tan_nhan', 'bạn nhận quà rồi xử nghiêng về bên giàu'), 'dep_ke_nga_duong_cho_hao_toc': ('tan_nhan', 'bạn dẹp người nghèo cản đường hào tộc'),
    'tha_tho_mo_ngheo': ('nhan_hau', 'bạn tha cho người nghèo bị hào tộc coi là kẻ ngáng đường'), 'tha_thu_ve_rung': ('nhan_hau', 'bạn thả thú về rừng'),
    'dep_bang_thu_phi': ('phuc_tap', 'bạn đánh tan băng chặn đường thu phí'), 'ket_ban_lang_nhan': ('nhan_hau', 'bạn kết bạn với một lãng nhân'),
    'tra_phi_qua_duong': ('phuc_tap', 'bạn trả phí qua đường cho băng địa phương'),
}

# ---------------- mẫu bước ----------------
def B(i, loai, mo, tiep, npc=None, yc=None, **kw):
    d = {'id': i, 'loai': loai, 'mo_ta': mo, 'npc': npc, 'vi_tri': vt() if loai == 'den_vi_tri' else None, 'yeu_cau': yc, 'thuong_buoc': [], 'tiep': tiep}; d.update(kw); return d
hc = lambda tl, h=0, t=0: {'loai': 'doi_quan_he', 'the_luc': tl, 'hao_cam': h, 'thu_han': t}
da = lambda ma: {'loai': 'dau_an', 'ma': ma, 'mo_ta': CT_MOI[ma][1]}
bac = lambda he: {'loai': 'bac_theo_dai', 'he_so': he}
tru = lambda he: {'loai': 'tru_bac', 'he_so': he}
nlh = lambda nhom, dai, so: {'loai': 'nguyen_lieu', 'nhom': nhom, 'dai': dai, 'so': so}
hckv = lambda d: {'loai': 'hao_cam', 'doi_tuong': 'khu_vuc', 'diem': d}
tin = lambda s: {'loai': 'tiet_lo_tin', 'noi_dung': s}
vt = lambda: {'kieu': 'ngau_nhien_gan', 'ban_kinh_km': 4, 'tranh': 'cong_trinh_co_san', 'moi_truong': None, 'bien_mat_khi': 'xong_buoc'}
def LC(*opts): return {'lua_chon': [dict(o) for o in opts]}
def opt(n, th): return {'nhan': n, 'thuong': th}
def kv(n, p, thang, bai): return {'nhan': n, 'kiem_tra_khi_van': {'xac_suat_co_so': p, 'he_so_khi_van': 0.004}, 'neu_thang': thang, 'neu_bai': bai}

# ---------------- mẫu chung ----------------
def g_thue(c):
    t = c['truong']; k = c['ten']; f = c['dp']
    return ('thue_mua', f'Thuế mùa nặng ở {k}', 'Dân kêu thuế mùa năm nay nặng, nhiều nhà không đủ nộp.', ['nha_truong_thon', 'nha_mon'],
            [B('S1', 'noi_chuyen', f'{t} kể: thuế mùa nặng, nhiều nhà sắp phải bán trâu bò mà vẫn thiếu.', 'S2', {'chuc_vu': t, 'the_luc': f}),
             B('S2', 'lua_chon', 'Bạn làm gì?', None, yc=LC(
                 opt('Bỏ bạc nộp giúp một phần', [tru(0.04), hc(f, 2), hckv(3), da('giup_dan_nop_thue')]),
                 kv('Cùng ' + t.lower() + ' lên nha môn xin giảm', 0.5, [hckv(4), hc(f, 2), da('xin_giam_thue_cho_dan')], [hc(f, 0, 1)]),
                 opt('Khuyên dân cố nộp đủ', [bac(0.03), da('khuyen_dan_nop_thue')])))],
            [hckv(2)], (1, 8))
def g_thu(c):
    f = c['dp']; k = c['ten']
    return ('thu_hoang', f'Thú hoang phá ruộng quanh {k}', 'Thú hoang từ rừng xuống phá ruộng đêm đêm.', ['bai_ngoai', 'diem_thu_thap'],
            [B('S1', 'noi_chuyen', 'Một nông dân chỉ ra dấu chân thú to bằng cái nong trên ruộng nát, xin bạn giúp.', 'S2', {'chuc_vu': 'Nông dân', 'the_luc': f}),
             B('S2', 'chien_dau', 'Chờ ở bờ ruộng đến khuya, thú xuất hiện.', 'S3', yc={'thuc_the_nhiem_vu': 'yeu_thu', 'do_kho': 'de'}),
             B('S3', 'lua_chon', 'Con thú đã ngã xuống hoặc bỏ chạy. Bạn làm gì?', None, yc=LC(
                 opt('Đuổi thú vào núi, dặn dân rào ruộng', [hc(f, 2), hckv(2)]),
                 opt('Lấy da và nanh làm nguyên liệu', [nlh('yeu_thu', 1, 2), da('san_thu_pha_ruong')]),
                 opt('Gọi thợ săn tới xử lý', [hc(f, 1), bac(0.04)])))],
            [hckv(2), nlh('duoc_lieu', 1, 2)], (1, 8))
def g_la(c):
    f = c['dp']; k = c['ten']
    return ('nguoi_la', f'Người lạ bị thương ở {k}', 'Một người lạ máu me gục ở quán, không ai dám nhận.', ['quan_tro', 'y_quan'],
            [B('S1', 'noi_chuyen', 'Chủ quán thì thầm: người lạ này bị đâm trên đường, quan sai vừa đi ngang, ai nhận thì dính họa.', 'S2', {'chuc_vu': 'Chủ quán', 'the_luc': f}),
             B('S2', 'lua_chon', 'Bạn làm gì?', None, yc=LC(
                 opt('Chữa giúp bằng thuốc của mình', [{'loai': 'mat_vat'}, da('cuu_nguoi_la'), tin('Người lạ bị truy sát vì một lá thư bí mật')]),
                 opt('Báo cho quan sai', [hckv(1), da('bao_quan_nguoi_la')]),
                 opt('Mặc kệ, đi ra', [da('bo_mac_nguoi_bi_thuong')])))],
            [hckv(1)], (1, 9))
def g_cho(c):
    f = c['dp']; k = c['ten']
    return ('cho_phien', f'Chợ phiên đông ở {k}', 'Chợ phiên đông khách, hàng lạ từ xa mang tới.', ['phuong_thi'],
            [B('S1', 'cho', 'Dạo một vòng chợ phiên: hàng tơ, thuốc, đồ rèn từ nhiều nơi mang tới.', 'S2', {'chuc_vu': 'Người bán hàng rong', 'the_luc': f}, thoi_gian_ngay=1),
             B('S2', 'lua_chon', 'Bạn làm gì?', None, yc=LC(
                 opt('Mua hàng quý', [tru(0.03), nlh('duoc_lieu', 2, 2)]),
                 opt('Bán bớt nguyên liệu', [bac(0.07)]),
                 opt('Ngồi quán nghe ngóng', [hckv(1), tin('Chợ phiên đồn có đoàn tiêu sắp đi qua vùng này')])))],
            [hckv(1)], (2, 11))
def g_ruong(c):
    t = c['truong']; k = c['ten']; f = c['dp']
    return ('tranh_ruong', f'Tranh chấp ruộng ở {k}', 'Hai nhà tranh một mảnh ruộng bờ sông, xin người ngoài phân xử.', ['nha_truong_thon', 'nha_mon'],
            [B('S1', 'noi_chuyen', f'{t} kể hai nhà đã đánh nhau vì mảnh ruộng, nhờ bạn đứng ra phân xử vì không ai tin ai.', 'S2', {'chuc_vu': t, 'the_luc': f}),
             B('S2', 'noi_chuyen', 'Nhà giàu đưa văn tự cũ; nhà nghèo chỉ vào mộ tổ trên ruộng. Cả hai đều có lý.', 'S3', {'chuc_vu': 'Chủ ruộng', 'the_luc': f}),
             B('S3', 'lua_chon', 'Bạn phân xử thế nào?', None, yc=LC(
                 opt('Chia theo công canh tác và mộ tổ', [hc(f, 3), da('xu_cong_binh_tranh_ruong')]),
                 opt('Nghiêng về nhà giàu, nhận quà biếu', [bac(0.1), da('nhan_qua_xu_thien_vi'), hc(f, 0, 1)]),
                 opt('Từ chối can dự', [])))],
            [hckv(2)], (1, 8))
def g_hoi(c):
    k = c['ten']; f = c['dp']
    return ('le_hoi', f'Lễ mùa ở {k}', 'Cả vùng đang sửa soạn lễ mùa, cần người góp công, góp của.', ['phuong_thi', 'nha_mon'],
            [B('S1', 'noi_chuyen', 'Người coi lễ mời bạn góp một phần vào lễ mùa của vùng.', 'S2', {'chuc_vu': c['truong'], 'the_luc': f}),
             B('S2', 'lua_chon', 'Bạn làm gì?', None, yc=LC(
                 opt('Góp bạc làm lễ', [tru(0.03), hckv(3), {'loai': 'buff', 'chi_so': 'tan_cong', 'ti_le': 0.04, 'ngay': 3}]),
                 opt('Ngồi xem biểu diễn', [{'loai': 'hoi', 'chi_so': 'tam_luc', 'ti_le': 0.4}]),
                 opt('Giữ trật tự cho lễ', [hckv(2), hc(f, 1)])))],
            [hckv(2)], (2, 11))

# ---------------- mẫu theo lĩnh vực thế lực địa phương ----------------
def f_hao_toc(c):
    f = c['dp']; n = c['dpten']
    return ('hao_toc', f'{n} nhờ dẹp kẻ ngáng đường', f'{n} nhờ bạn "dẹp kẻ ngáng đường buôn bán" nhưng không nói rõ là ai.', ['nha_truong_thon', 'phuong_thi'],
            [B('S1', 'noi_chuyen', f'Người của {n} nhờ bạn dẹp một kẻ ngáng đường, thưởng hậu.', 'S2', {'chuc_vu': 'Quản gia', 'the_luc': f}),
             B('S2', 'den_vi_tri', 'Tới nơi kẻ ngáng đường ở.', 'S3'),
             B('S3', 'chien_dau', 'Mấy người canh giữ lao ra cản.', 'S4', yc={'thuc_the_nhiem_vu': 'npc_truy_sat', 'do_kho': 'vua'}),
             B('S4', 'lua_chon', 'Hoá ra họ chỉ là thợ mỏ nghèo không chịu bán đất. Bạn làm gì?', None, yc=LC(
                 opt('Cứ làm theo lời thuê, dọn sạch', [bac(0.16), da('dep_ke_nga_duong_cho_hao_toc'), hc(f, 2)]),
                 opt('Tha cho họ và báo lại là đã dẹp xong', [da('tha_tho_mo_ngheo'), hc(f, 0, 2)]),
                 opt('Về hỏi lại gia chủ cho rõ', [tin('Hào tộc đang ép dân bán đất để mở mỏ')])))],
            [hckv(2)], (3, 10), {'vi_tri': True})
def f_ngu_thu(c):
    f = c['dp']; n = c['dpten']
    return ('ngu_thu', f'Thợ săn {n} nhờ bắt sống thú', f'Thợ săn của {n} nhờ bạn bắt sống một con thú lớn.', ['bai_ngoai', 'o_thu'],
            [B('S1', 'noi_chuyen', f'Thợ săn trưởng của {n} nhờ bạn bắt sống một con thú lớn mới lộ dấu trong rừng.', 'S2', {'chuc_vu': 'Thợ săn trưởng', 'the_luc': f}),
             B('S2', 'den_vi_tri', 'Lần theo dấu thú vào rừng.', 'S3'),
             B('S3', 'chien_dau', 'Con thú lộ diện.', 'S4', yc={'thuc_the_nhiem_vu': 'yeu_thu', 'do_kho': 'vua'}),
             B('S4', 'lua_chon', 'Thú đã yếu. Bạn làm gì?', None, yc=LC(
                 opt('Giao sống cho thợ săn', [bac(0.12), hc(f, 2)]),
                 opt('Lấy nguyên liệu rồi bỏ đi', [nlh('yeu_thu', 2, 2), hc(f, 0, 1)]),
                 opt('Thả về rừng', [da('tha_thu_ve_rung')])))],
            [hckv(2)], (2, 9), {'vi_tri': True})
def f_tho_phi(c):
    f = c['dp']; n = c['dpten']
    return ('tho_phi', f'{n} chặn đường thu phí', f'{n} dựng rào chặn đường thu phí qua lại.', ['nha_truong_thon', 'quan_tro'],
            [B('S1', 'noi_chuyen', f'Đầu lĩnh {n} nói: đi qua phải nộp phí, không thì ở lại.', 'S2', {'chuc_vu': 'Đầu lĩnh', 'the_luc': f}),
             B('S2', 'lua_chon', 'Bạn làm gì?', None, yc=LC(
                 opt('Trả phí qua đường', [tru(0.03), hc(f, 1), da('tra_phi_qua_duong')]),
                 kv('Ra tay dẹp rào', 0.55, [bac(0.1), hckv(3), da('dep_bang_thu_phi')], [{'loai': 'thuong_tich', 'bac': 'bi_thuong'}, hc(f, 0, 2)]),
                 kv('Thương lượng giảm phí', 0.5, [hc(f, 2)], [tru(0.04)])))],
            [hckv(2)], (2, 9))
def f_lang_nhan(c):
    f = c['dp']; n = c['dpten']
    return ('lang_nhan', f'Lãng nhân {n} thử tay', f'Một lãng nhân của {n} muốn thử tay người lạ.', ['quan_tro'],
            [B('S1', 'noi_chuyen', 'Lãng nhân đặt chén rượu xuống, rủ bạn ra bãi vắng so vài chiêu.', 'S2', {'chuc_vu': 'Lãng nhân', 'the_luc': f}),
             B('S2', 'chien_dau', 'So chiêu ngoài bãi vắng.', 'S3', yc={'thuc_the_nhiem_vu': 'kiem_khach', 'do_kho': 'vua'}),
             B('S3', 'lua_chon', 'Lãng nhân bật cười chắp tay. Bạn làm gì?', None, yc=LC(
                 opt('Kết bạn, mời rượu', [hc(f, 3), da('ket_ban_lang_nhan')]),
                 opt('Xin chỉ điểm một chiêu', [{'loai': 'tang_vinh_vien', 'chi_so': 'hoi_tam', 'ti_le': 0.003}]),
                 opt('Cáo từ, lên đường', [])))],
            [hckv(1)], (2, 10))
def f_ren(c):
    f = c['dp']; n = c['dpten']; sat = NL['Sắt Thô']
    return ('ren', f'Lò {n} thiếu quặng', f'Lò rèn {n} hết quặng, chưa biết lấy ở đâu.', ['tiem_ren', 'lo_duc'],
            [B('S1', 'noi_chuyen', f'Thợ cả của {n} than hết quặng, nhờ bạn kiếm giúp một ít sắt thô.', 'S2', {'chuc_vu': 'Thợ cả', 'the_luc': f}),
             B('S2', 'nop_vat', 'Nộp sắt thô cho lò.', 'S3', {'chuc_vu': 'Thợ cả', 'the_luc': f}, yc={'vat_pham': sat, 'so': 3}),
             B('S3', 'noi_chuyen', 'Thợ cả rèn xong, mài lại vũ khí cho bạn và dặn cách giữ lửa.', None, {'chuc_vu': 'Thợ cả', 'the_luc': f}, thuong=[{'loai': 'tang_vinh_vien', 'chi_so': 'tan_cong', 'ti_le': 0.003}])],
            [hc(f, 2), hckv(1)], (2, 9))
def f_kiem(c):
    f = c['dp']; n = c['dpten']
    return ('kiem', f'Môn {n} tỉ thí', f'{n} mời bạn tỉ thí với đệ tử đầu môn.', ['luan_kiem_dai', 'vo_duong', 'dien_vo'],
            [B('S1', 'noi_chuyen', f'Đại sư huynh {n} mời bạn tỉ thí để học hỏi.', 'S2', {'chuc_vu': 'Đại sư huynh', 'the_luc': f}),
             B('S2', 'chien_dau', 'Tỉ thí trên sân luyện.', 'S3', yc={'thuc_the_nhiem_vu': 'kiem_khach', 'do_kho': 'vua'}),
             B('S3', 'lua_chon', 'Tỉ thí xong. Bạn làm gì?', None, yc=LC(
                 opt('Nhường nhịn giữ thể diện cho họ', [hc(f, 3)]),
                 opt('Thắng đường hoàng', [{'loai': 'tang_vinh_vien', 'chi_so': 'tan_cong', 'ti_le': 0.003}, hc(f, 1)]),
                 opt('Xin học một chiêu', [{'loai': 'buff', 'chi_so': 'hoi_tam', 'ti_le': 0.05, 'ngay': 3}])))],
            [hckv(1)], (3, 11))
def f_duoc(c):
    f = c['dp']; n = c['dpten']; nga = NL['Ngải Cứu']
    return ('duoc', f'Dược quán {n} thiếu thuốc', f'{n} thiếu thuốc chữa cho dân vùng này.', ['duoc_cac', 'y_quan'],
            [B('S1', 'noi_chuyen', f'Dược sư của {n} nhờ bạn kiếm ít ngải cứu để chữa cho dân.', 'S2', {'chuc_vu': 'Dược sư', 'the_luc': f}),
             B('S2', 'nop_vat', 'Nộp ngải cứu.', 'S3', {'chuc_vu': 'Dược sư', 'the_luc': f}, yc={'vat_pham': nga, 'so': 3}),
             B('S3', 'noi_chuyen', 'Dược sư tặng bạn một ít thuốc và cảm ơn.', None, {'chuc_vu': 'Dược sư', 'the_luc': f}, thuong=[nlh('duoc_lieu', 2, 2)])],
            [hc(f, 2), hckv(2)], (1, 9))
FORCE = {'hao_toc_khai_mo': f_hao_toc, 'ngu_thu': f_ngu_thu, 'tho_phi': f_tho_phi, 'lang_nhan': f_lang_nhan, 'ren_binh_khi': f_ren, 'kiem_dao_phai': f_kiem, 'dan_duoc': f_duoc}
CHUNG = {'T4': [g_thue, g_thu, g_la, g_ruong], 'T3': [g_thue, g_la, g_cho, g_hoi, g_ruong], 'T2': [g_la, g_cho, g_hoi, g_thue]}
TRUONG = {'T4': 'Trưởng thôn', 'T3': 'Lý trưởng', 'T2': 'Quan thành'}
NAC = {'T4': (1, 8), 'T3': (3, 11), 'T2': (6, 13)}

# ---------------- dữ liệu khu ----------------
khu_ds = []
dc = ld('dai_chu_khu'); dpl = {d['id']: d for d in dc['the_luc_dia_phuong']}
for k in dc['khu']: khu_ds.append(('dai_chu', k))
for q, v in ld('khu_cac_nuoc')['quoc_gia'].items():
    for d in v['the_luc_dia_phuong']: dpl[d['id']] = d
    for k in v['khu']: khu_ds.append((q, k))
rng = random.Random(195)
evs = []
for q, k in khu_ds:
    if not k['id'].startswith('PL-'): continue
    t = k['dia_tang']; dp = dpl.get(k.get('chu_khu'))
    ctx = {'ten': k['ten'], 'dp': dp['id'] if dp else None, 'dpten': dp['ten'] if dp else k['ten'], 'truong': TRUONG[t]}
    pool = list(CHUNG[t]); rng.shuffle(pool)
    chon = pool[:(4 if t == 'T2' else 3)]
    fl = FORCE.get(dp['linh_vuc']) if dp else None
    mau = [(fn(ctx), None) for fn in chon] + ([(fl(ctx), 'dp')] if fl else [])
    for (m, nguon) in mau:
        tpl, ten, mo_ta, dd_loai, buoc, thuong, nac, *rest = m
        lo, hi = nac
        elo, ehi = NAC[t]
        evs.append({
            'id': f"EDP-{k['id']}-{tpl}", 'mau': 'LC-' + tpl, 'kieu': tpl, 'nhom': 'dia_phuong', 'the_luc': ctx['dp'], 'the_luc_phu': None, 'the_luc_cao': None, 'quoc_gia': q, 'tang': 'C4',
            'thanh_vien': 'bat_ky', 'suc_manh_so_voi_vung': 'trong_vung', 'kieu_vuot': None, 'nac': [max(lo, elo), min(hi, max(ehi, lo))], 'xac_suat': 0.04 if t == 'T4' else 0.035,
            'khu': {'the_luc': ctx['dp'], 'noi': [k['id']]}, 'khu_demo': [k['id']], 'dd_loai': dd_loai, 'ten': ten, 'mo_ta': mo_ta, 'buoc': buoc, 'thuong_hoan_thanh': thuong,
            'canh_bao': None, 'trang_thai': 'san_sang', 'dieu_kien_trang_thai': ['the_luc_con_ton_tai'], 'nhom_loai_tru': [], 'tag_an_khi_xong': 'ky_uc:LC-' + tpl, 'mo_phong': 'dung_o_lua_chon',
            'dia_tang': t})

# ---------------- kiểm tra ----------------
EFF = {'doi_quan_he', 'dau_an', 'bac_theo_dai', 'tru_bac', 'nguyen_lieu', 'hao_cam', 'tiet_lo_tin', 'mat_vat', 'thuong_tich', 'buff', 'hoi', 'tang_vinh_vien', 'cong_hien'}
res = []
def chk(n, o, d=''): res.append((n, o, d))
bad = []
for e in evs:
    ids = {b['id'] for b in e['buoc']}
    for b in e['buoc']:
        if b['tiep'] is not None and b['tiep'] not in ids: bad.append((e['id'], b['id'], 'tiep'))
    if e['buoc'][-1]['tiep'] is not None: bad.append((e['id'], 'cuoi'))
    effs = []
    for b in e['buoc']:
        effs += b.get('thuong_buoc', [])
        for o in ((b.get('yeu_cau') or {}).get('lua_chon') or []):
            effs += o.get('thuong', []) + o.get('neu_thang', []) + o.get('neu_bai', [])
    effs += e['thuong_hoan_thanh']
    for x in effs:
        if x['loai'] not in EFF: bad.append((e['id'], x['loai']))
        if x['loai'] == 'dau_an' and x['ma'] not in CT_MOI: bad.append((e['id'], 'dau_an', x['ma']))
chk('đồ thị bước hợp lệ, hiệu ứng nằm trong danh sách demo, dấu ấn đã khai', not bad, bad[:6])
ids_ev = collections.Counter(e['id'] for e in evs)
chk('id sự kiện duy nhất', all(n == 1 for n in ids_ev.values()))
chk('mô tả không chứa từ về trẻ em', not any(w in json.dumps(e, ensure_ascii=False).lower() for e in evs for w in ('trẻ em', 'đứa trẻ', 'thiếu niên', 'bé gái', 'bé trai')))
per_khu = collections.Counter(e['khu']['noi'][0] for e in evs)
chk('mỗi khu tự sinh có từ 3 sự kiện địa phương trở lên', all(v >= 3 for v in per_khu.values()) and len(per_khu) == sum(1 for _, k in khu_ds if k['id'].startswith('PL-')), (len(per_khu), min(per_khu.values())))
# bổ sung dấu ấn mới vào cuc_tinh_dau_an.json
ct = ld('cuc_tinh_dau_an')
for ma, (cuc, mo) in CT_MOI.items(): ct['dau_an'].setdefault(ma, {'cuc_tinh': cuc, 'mo_ta': mo})
json.dump(ct, open(f'{DL}\\cuc_tinh_dau_an.json', 'w', encoding='utf8'), ensure_ascii=False, indent=1)
json.dump({'trang_thai': 'DE XUAT 2026-11-21 chua duyet', 'ghi_chu': 'Sự kiện địa phương cho khu tự sinh; gắn LOẠI địa điểm (dd_loai). Hiệu ứng tru_bac là hiệu ứng mới (trừ bạc theo giá nền); hệ số bạc nhỏ hơn thưởng các cơ duyên khác vì sự kiện địa phương là việc nhỏ.', 'dau_an_moi': {k: v[0] for k, v in CT_MOI.items()}, 'su_kien': evs},
          open(f'{DL}\\su_kien_dia_phuong.json', 'w', encoding='utf8'), ensure_ascii=False, indent=1)
for n, o, d in res: print('PASS' if o else 'FAIL', n, d if d else '')
print('tổng', len(evs), 'sự kiện /', len(per_khu), 'khu;', 'theo mẫu:', dict(collections.Counter(e['kieu'] for e in evs).most_common(14)))
print('Đại Chu:', sum(1 for e in evs if e['quoc_gia'] == 'dai_chu'), '| theo nước:', dict(collections.Counter(e['quoc_gia'] for e in evs)))
