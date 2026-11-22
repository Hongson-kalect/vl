"""t200: SỰ KIỆN THEO VÙNG YÊU THÚ (doc 69): mỗi trong 23 vùng có dấu hiệu báo trước, săn chủ ổ, thợ săn lạc; vùng có cơ duyên có thêm di tích.
Gắn loại địa điểm (vung_ngoai, o_thu, vung_sau, di_tich) như 67. Ra: du_lieu/su_kien_vung_yeu_thu.json. Chạy lại được."""
import json, collections

DL = r'D:\Code\Game\the_gioi\du_lieu'
ld = lambda f: json.load(open(f'{DL}\\{f}.json', encoding='utf8'))
ZONES = ld('vung_yeu_thu_khu')['vung']
NAC_BAC = {int(k): v for k, v in ld('vung_yeu_thu_khu')['nac_theo_bac'].items()}

CT_MOI = {
    'cuu_tho_san_lac': ('nhan_hau', 'bạn vào vùng thú cứu một thợ săn bị lạc'), 'bo_mac_tho_san_lac': ('tan_nhan', 'bạn bỏ mặc thợ săn bị lạc trong vùng thú'),
    'ghi_nho_dau_hieu_vung_thu': ('phuc_tap', 'bạn hỏi kĩ dấu hiệu nguy hiểm của vùng thú'), 'pha_di_tich_lay_do': ('tan_nhan', 'bạn phá di tích cổ để lấy vật'),
    'giu_nguyen_di_tich': ('nhan_hau', 'bạn để nguyên di tích cổ sau khi xem'), 'lay_het_cua_chu_o': ('phuc_tap', 'bạn lấy hết nguyên liệu quý của chủ ổ'),
}
def B(i, loai, mo, tiep, npc=None, yc=None, **kw):
    d = {'id': i, 'loai': loai, 'mo_ta': mo, 'npc': npc, 'vi_tri': None, 'yeu_cau': yc, 'thuong_buoc': [], 'tiep': tiep}
    if loai == 'den_vi_tri': d['vi_tri'] = {'kieu': 'ngau_nhien_gan', 'ban_kinh_km': 4, 'tranh': 'cong_trinh_co_san', 'moi_truong': None, 'bien_mat_khi': 'xong_buoc'}
    d.update(kw); return d
da = lambda ma: {'loai': 'dau_an', 'ma': ma, 'mo_ta': CT_MOI[ma][1]}
tru = lambda he: {'loai': 'tru_bac', 'he_so': he}
bac = lambda he: {'loai': 'bac_theo_dai', 'he_so': he}
nlh = lambda nhom, dai, so: {'loai': 'nguyen_lieu', 'nhom': nhom, 'dai': dai, 'so': so}
hckv = lambda d: {'loai': 'hao_cam', 'doi_tuong': 'khu_vuc', 'diem': d}
tin = lambda s: {'loai': 'tiet_lo_tin', 'noi_dung': s}
def LC(*o): return {'lua_chon': list(o)}
def opt(n, th): return {'nhan': n, 'thuong': th}
def kv(n, p, thang, bai): return {'nhan': n, 'kiem_tra_khi_van': {'xac_suat_co_so': p, 'he_so_khi_van': 0.004}, 'neu_thang': thang, 'neu_bai': bai}
def do_kho(bac_):  # bậc thú -> độ khó trận trong demo
    return {0: 'de', 1: 'de', 2: 'vua', 3: 'kho', 4: 'kho', 5: 'rat_kho'}[bac_]
def nac_range(z):
    kn = z['rui_ro']['nac_khuyen_nghi']; return [max(1, kn - 4), min(18, kn + 3)]
def ev(zid, tpl, ten, mo_ta, dd_loai, buoc, thuong, nac, xs=0.05):
    return {'id': f'EVY-{zid}-{tpl}', 'mau': 'VY-' + tpl, 'kieu': tpl, 'nhom': 'vung_yeu_thu', 'the_luc': None, 'the_luc_phu': None, 'the_luc_cao': None, 'quoc_gia': None, 'tang': None,
            'thanh_vien': 'bat_ky', 'suc_manh_so_voi_vung': 'trong_vung', 'kieu_vuot': None, 'nac': nac, 'xac_suat': xs, 'khu': {'the_luc': None, 'noi': [zid]}, 'khu_demo': [zid], 'dd_loai': dd_loai,
            'ten': ten, 'mo_ta': mo_ta, 'buoc': buoc, 'thuong_hoan_thanh': thuong, 'canh_bao': None, 'trang_thai': 'san_sang', 'dieu_kien_trang_thai': [], 'nhom_loai_tru': [], 'tag_an_khi_xong': 'ky_uc:VY-' + tpl,
            'mo_phong': 'dung_o_lua_chon', 'vung_yeu_thu': zid}
evs = []
for z in ZONES:
    zid, ten = z['id'], z['ten'].split(' (')[0]; th = z['thu'][0]; b = z['bac_max']; nac = nac_range(z); dai = min(5, max(1, b)); kn = z['rui_ro']['nac_khuyen_nghi']
    canh = th['canh_bao']
    # 1. dấu hiệu báo trước (nguy hiểm công bằng)
    evs.append(ev(zid, 'dau_hieu', f'Dấu hiệu ở {ten}', f'Một thợ săn già kể về dấu hiệu nguy hiểm ở {ten}.', ['vung_ngoai', 'diem_thu_thap'],
                  [B('S1', 'noi_chuyen', f'Thợ săn già chỉ vào xương thú và vết vuốt trên đá: nơi này có {th["ten"]} (bậc {th["bac"]}). "Vào sâu mà chưa đủ sức là chết."', 'S2', {'chuc_vu': 'Thợ săn già', 'the_luc': None}),
                   B('S2', 'lua_chon', 'Bạn làm gì?', None, yc=LC(
                       opt('Hỏi kĩ dấu hiệu và cách tránh', [tin(f'{th["ten"]}: {canh}'), da('ghi_nho_dau_hieu_vung_thu'), hckv(1)]),
                       opt('Mua thêm tin về ổ của chúng', [tru(0.02), tin(f'Ổ {th["ten"]} nằm sâu trong {ten}; vùng sâu có thể nguy hiểm hơn nhiều'), hckv(1)]),
                       opt('Nghe qua rồi đi', [])))],
                  [hckv(1)], [max(1, kn - 6), min(18, kn + 2)], 0.06))
    # 2. săn chủ ổ
    kho = do_kho(b)
    evs.append(ev(zid, 'chu_o', f'Săn chủ ổ {th["ten"]}', f'Một thợ săn rủ bạn săn {th["ten"]} chủ ổ ở {ten}.', ['o_thu'],
                  [B('S1', 'noi_chuyen', f'Thợ săn nhóm đã theo dấu {th["ten"]} nhiều ngày, thấy ổ ở gần. Họ muốn thêm một tay mạnh.', 'S2', {'chuc_vu': 'Thợ săn trưởng', 'the_luc': None}),
                   B('S2', 'chien_dau', f'{th["ten"]} lao ra từ ổ. {canh}', 'S3', yc={'thuc_the_nhiem_vu': 'yeu_thu', 'do_kho': kho}),
                   B('S3', 'lua_chon', f'{th["ten"]} đã ngã hoặc rút chạy. Bạn làm gì?', None, yc=LC(
                       opt('Lấy nguyên liệu chính rồi rút', [nlh('yeu_thu', dai, 2), hckv(1)]),
                       opt('Lấy hết, kể cả phần quý của chủ ổ', [nlh('yeu_thu', dai, 3), nlh('khoang', dai, 1), da('lay_het_cua_chu_o')]),
                       opt('Rút lui giữ mạng, chữa thương', [{'loai': 'hoi', 'chi_so': 'khi_huyet', 'ti_le': 0.3}])))],
                  [hckv(2), nlh('yeu_thu', dai, 1)], [max(1, kn - 2), min(18, kn + 4)], 0.04))
    # 3. thợ săn lạc (chỉ vùng bậc <= 4)
    if b <= 4:
        evs.append(ev(zid, 'lac', f'Thợ săn lạc trong {ten}', f'Một thợ săn đi lạc vào {ten} chưa về.', ['vung_ngoai', 'vung_sau'],
                      [B('S1', 'noi_chuyen', f'Người nhà một thợ săn nhờ bạn vào {ten} tìm người; đã ba ngày chưa về.', 'S2', {'chuc_vu': 'Người nhà thợ săn', 'the_luc': None}),
                       B('S2', 'den_vi_tri', 'Theo dấu giày và vết máu vào vùng.', 'S3'),
                       B('S3', 'lua_chon', 'Bạn thấy thợ săn bị thương nằm gần ổ thú. Bạn làm gì?', None, yc=LC(
                           kv('Cõng ra ngoài giữa lúc thú vắng', 0.55, [hckv(3), da('cuu_tho_san_lac'), bac(0.04)], [{'loai': 'thuong_tich', 'bac': 'bi_thuong'}, hckv(1)]),
                           opt('Để thuốc rồi về báo người nhà', [tru(0.01), hckv(1)]),
                           opt('Bỏ đi, không liên quan', [da('bo_mac_tho_san_lac')])))],
                      [hckv(1)], [max(1, kn - 4), min(18, kn + 2)], 0.04))
    else:   # vùng bậc 5: người sống sót kể lại, nguy hiểm cực cao
        evs.append(ev(zid, 'song_sot', f'Người sống sót kể về {ten}', f'Một người thoát được khỏi {ten} kể lại chuyện đã qua.', ['vung_ngoai', 'diem_thu_thap'],
                      [B('S1', 'noi_chuyen', f'Người sống sót run rẩy kể: {th["ten"]} (bậc {th["bac"]}) giết cả nhóm họ trong chớp mắt; {canh}', 'S2', {'chuc_vu': 'Người sống sót', 'the_luc': None}),
                       B('S2', 'lua_chon', 'Bạn làm gì?', None, yc=LC(
                           opt('Lùi lại, quay về', [hckv(1)]),
                           opt('Ghi lại lời kể, đánh dấu nơi nguy hiểm', [tin(f'{ten}: {th["ten"]} cực nguy hiểm, chỉ đến khi đủ sức'), da('ghi_nho_dau_hieu_vung_thu')]),
                           kv('Liều đi theo dấu máu vào sâu', 0.3, [nlh('yeu_thu', dai, 3), {'loai': 'tang_vinh_vien', 'chi_so': 'thuc_hai', 'ti_le': 0.004}], [{'loai': 'thuong_tich', 'bac': 'trong_thuong'}, tru(0.03)])))],
                      [hckv(1)], [max(1, kn - 3), min(18, kn + 2)], 0.03))
    # 4. di tích (vùng có cơ duyên)
    if z.get('co_duyen'):
        evs.append(ev(zid, 'di_tich', f'Di tích cổ ở {ten}', f'Có tin đồn: {z["co_duyen"]}', ['di_tich', 'vung_sau'],
                      [B('S1', 'den_vi_tri', f'Theo lời đồn tìm di tích trong {ten}: {z["co_duyen"]}', 'S2'),
                       B('S2', 'chien_dau', f'Di tích có {th["ten"]} canh giữ.', 'S3', yc={'thuc_the_nhiem_vu': 'yeu_thu', 'do_kho': kho}),
                       B('S3', 'lua_chon', 'Trước mắt bạn là vật cổ còn nguyên. Bạn làm gì?', None, yc=LC(
                           opt('Mang vật cổ đi', [nlh('tai_dia_bao', dai, 1), {'loai': 'tang_vinh_vien', 'chi_so': 'thuc_hai', 'ti_le': 0.003}, da('pha_di_tich_lay_do')]),
                           opt('Chép lại, để nguyên di tích', [tin(f'Di tích ở {ten}: ' + z['co_duyen']), da('giu_nguyen_di_tich'), hckv(2)]),
                           opt('Bỏ qua, quay về', [])))],
                      [hckv(1)], [max(1, kn - 1), min(18, kn + 4)], 0.03))

# kiểm tra
EFF = {'doi_quan_he', 'dau_an', 'bac_theo_dai', 'tru_bac', 'nguyen_lieu', 'hao_cam', 'tiet_lo_tin', 'mat_vat', 'thuong_tich', 'buff', 'hoi', 'tang_vinh_vien', 'cong_hien'}
res = []
def chk(n, o, d=''): res.append((n, o, d))
bad = []
for e in evs:
    ids = {b['id'] for b in e['buoc']}
    for b in e['buoc']:
        if b['tiep'] is not None and b['tiep'] not in ids: bad.append((e['id'], b['id']))
    if e['buoc'][-1]['tiep'] is not None: bad.append((e['id'], 'cuoi'))
    effs = list(e['thuong_hoan_thanh'])
    for b in e['buoc']:
        effs += b['thuong_buoc']
        for o in ((b.get('yeu_cau') or {}).get('lua_chon') or []): effs += o.get('thuong', []) + o.get('neu_thang', []) + o.get('neu_bai', [])
    for x in effs:
        if x['loai'] not in EFF: bad.append((e['id'], x['loai']))
        if x['loai'] == 'dau_an' and x['ma'] not in CT_MOI: bad.append((e['id'], x['ma']))
chk('đồ thị bước và hiệu ứng hợp lệ', not bad, bad[:5])
chk('mỗi trong 23 vùng có ít nhất 3 sự kiện', all(sum(1 for e in evs if e['vung_yeu_thu'] == z['id']) >= 3 for z in ZONES), '')
chk('id duy nhất', len({e['id'] for e in evs}) == len(evs))
chk('vùng nguy hiểm công bằng: mọi vùng có sự kiện báo trước', all(any(e['kieu'] == 'dau_hieu' and e['vung_yeu_thu'] == z['id'] for e in evs) for z in ZONES))
ct = ld('cuc_tinh_dau_an')
for ma, (cuc, mo) in CT_MOI.items(): ct['dau_an'].setdefault(ma, {'cuc_tinh': cuc, 'mo_ta': mo})
json.dump(ct, open(f'{DL}\\cuc_tinh_dau_an.json', 'w', encoding='utf8'), ensure_ascii=False, indent=1)
json.dump({'trang_thai': 'DE XUAT 2026-11-21 chua duyet', 'ghi_chu': 'Sự kiện theo vùng yêu thú; gắn loại địa điểm (dd_loai); khu_demo = [mã vùng].', 'dau_an_moi': {k: v[0] for k, v in CT_MOI.items()}, 'su_kien': evs},
          open(f'{DL}\\su_kien_vung_yeu_thu.json', 'w', encoding='utf8'), ensure_ascii=False, indent=1)
for n, o, d in res: print('PASS' if o else 'FAIL', n, d if d else '')
print('tổng', len(evs), 'sự kiện /', len(ZONES), 'vùng;', dict(collections.Counter(e['kieu'] for e in evs)))
