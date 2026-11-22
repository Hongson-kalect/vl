"""t194: nạp vào demo (doc 68): (1) vùng yêu thú trong vùng Đại Chu thành khu loại VY (nối đường, địa điểm con, thú); (2) chỗ dự trữ khu do sự kiện (KS-*)
và khuôn thôn; (3) 178 sự kiện địa phương của Đại Chu + dấu ấn mới. Chạy SAU t191 và t186; chạy lại được (dựng lại phần VY/KS/sự kiện địa phương)."""
import json, re, math, collections

DL = r'D:\Code\Game\the_gioi\du_lieu'
P = r'D:\Code\Game\demo\data.js'
ld = lambda f: json.load(open(f'{DL}\\{f}.json', encoding='utf8'))
data = json.loads(re.match(r'const DATA = (.*);\s*$', open(P, encoding='utf8').read(), re.S).group(1))

# ---- dọn phần cũ ----
data['ban_do']['nut'] = [n for n in data['ban_do']['nut'] if not n['id'].startswith(('VY-', 'KS-'))]
base_ids = {n['id'] for n in data['ban_do']['nut']}
data['ban_do']['canh'] = [e for e in data['ban_do']['canh'] if e['a'] in base_ids and e['b'] in base_ids]
data['su_kien'] = [e for e in data['su_kien'] if e.get('nhom') != 'dia_phuong']

# ---- 1. vùng yêu thú (cả 23 vùng) ----
MT = {'hoang mạc': ['hoang mạc', 'chiến trường'], 'núi': ['núi', 'rừng'], 'thảo nguyên': ['đồng bằng', 'thảo nguyên'], 'đồng bằng': ['đồng bằng', 'rừng'], 'rừng': ['rừng', 'núi']}
zones = ld('vung_yeu_thu_khu')['vung']
nodes = data['ban_do']['nut']
pos = {n['id']: (n['x'], n['y']) for n in nodes}
vy_ids = []
for z in zones:
    n = {'id': z['id'], 'ten': z['ten'], 'loai': 'Vùng yêu thú', 'x': z['x'], 'y': z['y'], 'r': z['r'], 'tang': '—', 'chu_nut': [], 'thu_linh': None, 'moi_truong': MT.get(z['sinh_thai'], ['rừng', 'núi']),
         'the_luc': [], 'tuong_tac': '; '.join(s['dac_tinh'] for s in z['thu'])[:240], 'tier': 'VY', 'vy': z['id'], 'bac': z['bac_max'], 'nac_khuyen_nghi': z['rui_ro']['nac_khuyen_nghi'],
         'loai_thu': [{'ten': s['ten'], 'bac': s['bac'], 'nac': s['nac'], 'nguyen_lieu': s['nguyen_lieu'], 'canh_bao': s['canh_bao']} for s in z['thu']], 'co_duyen': z.get('co_duyen'),
         'quoc_gia': z.get('quoc_gia') or 'vo_chu', 'loai_vung': z['loai']}
    nodes.append(n); pos[n['id']] = (n['x'], n['y']); vy_ids.append(n['id'])
    near = sorted((m for m in nodes if m['id'] != n['id'] and m.get('tier') != 'VY'), key=lambda m: math.dist(pos[m['id']], pos[n['id']]))[:2]
    for m in near:
        data['ban_do']['canh'].append({'a': n['id'], 'b': m['id'], 'km': max(60, int(math.dist(pos[m['id']], pos[n['id']]) * 30))})
    data['dia_diem'][n['id']] = {'khuon': 'vung_yeu_thu', 'canh': [{'a': c['a'], 'b': c['b'], 'gio': c['gio']} for c in z['canh']],
                                 'dia_diem': [{'id': d['id'], 'ten': d['ten'], 'nhom': d['nhom'], 'chuc_nang': d['chuc_nang'], 'quyen_vao': d['quyen_vao'], 'hien': d['hien_thi_ban_dau'], 'gio': d['gio_tu_hub']} for d in z['dia_diem']]}
data['dd_ten_khuon']['vung_yeu_thu'] = 'Vùng yêu thú (không phe, không bị thôn tính)'
data['ten_tier']['VY'] = 'Vùng yêu thú'

# ---- 1b. chuỗi chung có bước mo_khu (KD-N11): lấy bản đã chuyển sang cách mới từ co_duyen.json ----
cd = {e['id']: e for e in ld('co_duyen')['khong_lap_lai']}
for e in data['chuoi_chung']:
    src = cd.get(e['id'])
    if src and any(b['loai'] == 'mo_khu' for b in src['buoc']):
        e['ten'] = src['ten']; e['buoc'] = src['buoc']; e['ghi_chu'] = src['ghi_chu']

# ---- 2. khu do sự kiện sinh + khuôn thôn ----
data['khu_do_su_kien'] = ld('khu_do_su_kien')['khu']
t4 = next(n['id'] for n in nodes if n.get('tier') == 'T4')
data['khuon_thon'] = [e for e in data['dia_diem'][t4]['dia_diem'] if not e['id'].startswith('vp:')]

# ---- 3. sự kiện địa phương Đại Chu + dấu ấn mới ----
loc = ld('su_kien_dia_phuong')
node_ids = {n['id'] for n in nodes}
evs = [e for e in loc['su_kien'] if e['khu_demo'][0] in node_ids]   # mọi nước có khu trong demo
data['su_kien'].extend(evs)
for ma, cuc in loc['dau_an_moi'].items(): data['cuc_tinh'][ma] = cuc
# ---- 4. sự kiện theo vùng yêu thú ----
vyev = ld('su_kien_vung_yeu_thu')
data['su_kien'] = [e for e in data['su_kien'] if e.get('nhom') != 'vung_yeu_thu']
vev = [e for e in vyev['su_kien'] if e['khu_demo'][0] in node_ids]
data['su_kien'].extend(vev)
for ma, cuc in vyev['dau_an_moi'].items(): data['cuc_tinh'][ma] = cuc
open(P, 'w', encoding='utf8').write('const DATA = ' + json.dumps(data, ensure_ascii=False, separators=(',', ':')) + ';\n')
print('vùng yêu thú trong demo:', vy_ids, '| sự kiện địa phương nạp:', len(evs), '| ô hợp lệ cho khu do sự kiện:', len(data['khu_do_su_kien'][0]['o_hop_le_dai_chu']), '| khuôn thôn:', len(data['khuon_thon']), 'địa điểm', '| sự kiện vùng yêu thú:', len(vev))
