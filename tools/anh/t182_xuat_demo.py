# -*- coding: utf-8 -*-
"""t182: xuất dữ liệu cho DEMO lát cắt dọc (Đại Dực) -> demo/data.js. Dùng bản đồ 12 nút Đại Dực, sự kiện bake seed 1 (thế lực Đại Dực), cơ duyên chung, quy tắc, cực tính dấu ấn."""
import json, os, sys, collections, random
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import t169_tao_van_co_duyen as B
D = os.path.dirname(os.path.abspath(__file__)); DL = B.DL; OUT = os.path.normpath(D + '/../../demo')
os.makedirs(OUT, exist_ok=True)
L = lambda f: json.load(open(DL + '/' + f, encoding='utf-8'))
BD = L('ban_do.json'); NG = L('nguong_nguy_hiem.json'); H = B.H
nodes = [n for n in BD['nut'] if n['quoc_gia'] == 'dai_chu']; ids = {n['id'] for n in nodes}
TERRAIN = {'Thành Trì': ['đô thị', 'đồng bằng'], 'Sơn Môn Võ Phái': ['núi', 'rừng'], 'Căn Cứ Ngầm & Vùng Hoang Dã': ['rừng', 'núi', 'hang'], 'Lãnh Địa Thế Gia': ['đồng bằng', 'đô thị']}
host = collections.defaultdict(list)
for k, h in H.items():
    for n in h['phan_da']['noi']:
        if n['id_noi'] in ids: host[n['id_noi']].append(k)
M = []
for n in nodes:
    g = NG['nut'].get(n['id'], {})
    M.append({'id': n['id'], 'ten': n['ten'], 'loai': n['loai'], 'x': n['x'], 'y': n['y'], 'tang': g.get('tang_chu'), 'chu_nut': g.get('chu_nut', []), 'thu_linh': (g.get('nguoi') or {}).get('thu_linh'), 'linh_toi_da': (g.get('nguoi') or {}).get('linh_toi_da'),
              'moi_truong': TERRAIN.get(n['loai'], ['đồng bằng']), 'the_luc': sorted(host.get(n['id'], [])), 'tuong_tac': next((x['tuong_tac'] for x in L('nut_ban_do_goc_chua_phan_bo.json') if x['id'] == n['id']), '')})
edges = [{'a': e['a'], 'b': e['b'], 'km': e['km']} for e in BD['canh'] if e['a'] in ids and e['b'] in ids]
# kết nối thêm nếu rời rạc: nối nút lẻ với nút gần nhất
adj = collections.defaultdict(set)
for e in edges: adj[e['a']].add(e['b']); adj[e['b']].add(e['a'])
for n in nodes:
    if not adj[n['id']]:
        near = min((m for m in nodes if m['id'] != n['id']), key=lambda m: (m['x'] - n['x']) ** 2 + (m['y'] - n['y']) ** 2)
        km = int(((near['x'] - n['x']) ** 2 + (near['y'] - n['y']) ** 2) ** .5 * 30) or 100
        edges.append({'a': n['id'], 'b': near['id'], 'km': km}); adj[n['id']].add(near['id']); adj[near['id']].add(n['id'])
# ----- sự kiện (bake seed 1): thế lực có mặt ở Đại Dực + chuỗi viết tay Triều Đình / Huyền Ảnh Vệ -----
evs = B.bake_all(1)
dc = {k for k, h in H.items() if h['quoc_gia'] == 'dai_chu'}
sel = []
for e in evs:
    k = e.get('the_luc')
    if k in dc and e['nac'][0] <= 14 and e.get('nhom') != 'the_gioi':
        e = dict(e); e['khu_demo'] = [i for i in (e['khu'].get('noi') or []) if i in ids] or [i for i in ids if k in host.get(i, [])]
        if e['khu_demo']: sel.append(e)
RL = L('co_duyen.json')
rep = RL['lap_lai']; kn = [c for c in RL['khong_lap_lai'] if (not c['khu'].get('quoc_gia')) or 'dai_chu' in c['khu']['quoc_gia']]
NLJ = L('nguyen_lieu.json')['nguyen_lieu']; ten_nl = collections.defaultdict(list)
for x in NLJ: ten_nl[(x['nhom'], x['dai'])].append(x['ten'])
GIA = L('gia_tam.json'); CT = L('cuc_tinh_dau_an.json')['dau_an']
CTT = {k: v['cuc_tinh'] for k, v in CT.items()}
QT = L('quy_tac_su_kien.json')
data = {'nl_ten': {x['id']: x['ten'] for x in NLJ}, 'ban_do': {'nut': M, 'canh': edges}, 'su_kien': sel, 'lap_lai': rep, 'chuoi_chung': kn, 'nguyen_lieu': {'%s|%d' % k: v[:30] for k, v in ten_nl.items()}, 'gia_base': GIA['base_theo_dai'], 'cuc_tinh': CTT,
        'thu_the_luc': {k: {'ten': h['ten'], 'tang': B.NG[k]['tang'], 'linh_vuc': h['linh_vuc']} for k, h in H.items() if k in dc or k in ('C1-01', 'C1-03', 'C0-03')}, 'chuc_vu': {k: [c['ten'] for c in B.CV[k]['chuc_vu']] for k in dc if k in B.CV}}
open(OUT + '/data.js', 'w', encoding='utf-8').write('const DATA = ' + json.dumps(data, ensure_ascii=False, separators=(',', ':')) + ';\n')
print('nút', len(M), '| cạnh', len(edges), '| sự kiện thế lực', len(sel), '| lặp lại', len(rep), '| chuỗi chung', len(kn), '| bytes', os.path.getsize(OUT + '/data.js'))
print('sự kiện theo nút:', collections.Counter(i for e in sel for i in e['khu_demo']).most_common(12))
print('theo kiểu:', collections.Counter((e.get('mau')) for e in sel).most_common(10))
