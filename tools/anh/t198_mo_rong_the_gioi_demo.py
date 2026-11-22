"""t198: mở rộng demo từ Đại Dực (56 khu) ra CẢ 7 NƯỚC (doc 69): thêm 36 nút gốc + 83 khu tự sinh của 6 nước còn lại, đường nối (kể cả xuyên nước),
thế lực hiện diện, môi trường theo bản đồ địa hình, sự kiện thế lực của các nước khác (bake seed 1) và thuật ngữ. Chạy SAU t191, TRƯỚC t186; chạy lại được
(dựng lại phần mở rộng: nút/đường/sự kiện có cờ mo_rong)."""
import json, re, math, os, sys, collections
import numpy as np
from PIL import Image

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import t169_tao_van_co_duyen as B

DL = r'D:\Code\Game\the_gioi\du_lieu'
OUT = r'D:\Code\Game\the_gioi\ban_do'
P = r'D:\Code\Game\demo\data.js'
ld = lambda f: json.load(open(f'{DL}\\{f}.json', encoding='utf8'))
data = json.loads(re.match(r'const DATA = (.*);\s*$', open(P, encoding='utf8').read(), re.S).group(1))

# ---- dọn phần mở rộng cũ ----
nodes = [n for n in data['ban_do']['nut'] if not n.get('mo_rong') and not n['id'].startswith(('VY-', 'KS-'))]
data['ban_do']['canh'] = [e for e in data['ban_do']['canh'] if not e.get('mo_rong') and e['a'] in {n['id'] for n in nodes} and e['b'] in {n['id'] for n in nodes}]
data['su_kien'] = [e for e in data['su_kien'] if not e.get('mo_rong')]
for n in nodes:
    n.setdefault('quoc_gia', 'dai_duc')
have = {n['id'] for n in nodes}

BD = ld('ban_do'); NGN = ld('nguong_nguy_hiem')['nut']; GOC = {x['id']: x for x in ld('nut_ban_do_goc_chua_phan_bo')}
TL = {t['id']: t for t in ld('the_luc')}; cvtl = ld('chuc_vu_the_luc')['the_luc']
dk = {x['khu']: x for x in ld('dia_diem_khu')['khu']}
kcn = ld('khu_cac_nuoc')['quoc_gia']
dpl = {d['id']: d for q in kcn.values() for d in q['the_luc_dia_phuong']}
BIO = [b['id'] for b in ld('dia_hinh')['sinh_thai']]
ids_mask = np.asarray(Image.open(OUT + r'\dia_hinh_id.png')); K = ids_mask.shape[0] / 100.0
MT_BIO = {'dong_bang': ['đồng bằng'], 'thao_nguyen': ['thảo nguyên', 'đồng bằng'], 'rung': ['rừng'], 'rung_ram': ['rừng', 'đầm lầy'], 'nui': ['núi'], 'nui_tuyet': ['núi', 'tuyết'],
          'bang_nguyen': ['băng', 'tuyết'], 'sa_mac': ['sa mạc'], 'hoang_mac': ['hoang mạc', 'chiến trường'], 'oc_dao': ['ốc đảo', 'sa mạc'], 'nui_lua': ['núi', 'núi lửa'],
          'dam_lay': ['đầm lầy', 'rừng'], 'ho': ['sông', 'hồ'], 'dao': ['đảo', 'bờ biển'], 'ven_bien': ['bờ biển'], 'hai': ['biển'], 'san_ho': ['bờ biển', 'đảo']}
EXTRA = {'T1': ['đô thị'], 'T2': ['đô thị'], 'T3': ['đường'], 'T4': ['làng'], 'KDB': ['hang']}
LOAI_TIER = {'T2': 'Thành Trì', 'T3': 'Trấn', 'T4': 'Thôn'}
TUONG_TAC = {'T2': 'Thành nhỏ ven đường lớn; chợ, nha môn và võ quán địa phương.', 'T3': 'Trấn buôn bán, chợ phiên, quan phủ địa phương.', 'T4': 'Làng nhỏ; quán, nhà trưởng thôn, ruộng và bãi quanh.'}
def mt_at(x, y, tier):
    b = BIO[ids_mask[min(ids_mask.shape[0] - 1, int(y * K)), min(ids_mask.shape[0] - 1, int(x * K))]]
    return list(dict.fromkeys(MT_BIO.get(b, ['đồng bằng']) + EXTRA.get(tier, [])))

tier_of = {}
for q, v in kcn.items():
    for k in v['khu']: tier_of[k['id']] = (q, k['dia_tang'], k)
for n in BD['nut']: pass
# nút gốc chưa có
new = []
for n in BD['nut']:
    if n['id'] in have: continue
    tier = (tier_of.get(n['id']) or (None, 'KDB', None))[1]
    g = NGN.get(n['id'], {})
    vp = [d['the_luc'] for d in dk[n['id']]['dia_diem'] if d['id'] == 'van_phong_the_luc'] if n['id'] in dk else []
    new.append({'id': n['id'], 'ten': n['ten'], 'loai': n['loai'], 'x': n['x'], 'y': n['y'], 'quoc_gia': n['quoc_gia'], 'tang': g.get('tang_chu'), 'chu_nut': g.get('chu_nut', []),
                'thu_linh': (g.get('nguoi') or {}).get('thu_linh'), 'moi_truong': mt_at(n['x'], n['y'], tier), 'the_luc': vp, 'tuong_tac': (GOC.get(n['id']) or {}).get('tuong_tac', ''),
                'tier': tier, 'mo_rong': True})
# khu tự sinh của 6 nước
for q, v in kcn.items():
    for k in v['khu']:
        if k['id'] in have or not k['id'].startswith('PL-'): continue
        t = k['dia_tang']; chu = k.get('chu_khu')
        vp = [d['the_luc'] for d in dk[k['id']]['dia_diem'] if d['id'] == 'van_phong_the_luc']
        new.append({'id': k['id'], 'ten': k['ten'], 'loai': LOAI_TIER[t], 'x': k['x'], 'y': k['y'], 'quoc_gia': q, 'tang': 'C4', 'chu_nut': [dpl[chu]['ten']] if chu in dpl else [], 'thu_linh': None,
                    'moi_truong': mt_at(k['x'], k['y'], t), 'the_luc': ([chu] if chu in dpl else []) + vp, 'tuong_tac': TUONG_TAC[t], 'tier': t, 'mo_rong': True})
nodes += new
pos = {n['id']: (n['x'], n['y']) for n in nodes}
nid = {n['id'] for n in nodes}
edges = list(data['ban_do']['canh'])
ek = {(e['a'], e['b']) for e in edges} | {(e['b'], e['a']) for e in edges}
adj = collections.defaultdict(set)
for e in edges: adj[e['a']].add(e['b']); adj[e['b']].add(e['a'])
def add(a, b, km=None):
    if (a, b) in ek or a == b: return
    km = km or max(30, int(math.dist(pos[a], pos[b]) * 30))
    edges.append({'a': a, 'b': b, 'km': km, 'mo_rong': True}); ek.add((a, b)); ek.add((b, a)); adj[a].add(b); adj[b].add(a)
for e in BD['canh']:   # đường gốc giữa các nút (kể cả xuyên nước)
    if e['a'] in nid and e['b'] in nid: add(e['a'], e['b'], e['km'])
for n in new:
    if not n['id'].startswith('PL-'): continue
    p = tier_of[n['id']][2].get('cha_khu')
    if p in pos: add(n['id'], p)
for n in new:
    if not n['id'].startswith('PL-') or n['tier'] == 'T4': continue
    cand = sorted((m['id'] for m in nodes if m['id'] != n['id'] and m['quoc_gia'] == n['quoc_gia'] and m['id'] not in adj[n['id']] and m.get('tier') != 'VY'), key=lambda m: math.dist(pos[m], pos[n['id']]))
    if cand and math.dist(pos[cand[0]], pos[n['id']]) <= 12: add(n['id'], cand[0])
data['ban_do'] = {'nut': nodes, 'canh': edges}

# thế lực hiện diện: tên, tầng, lĩnh vực, chức vụ
tt = data['thu_the_luc']; chv = data['chuc_vu']
for n in nodes:
    for tid in n['the_luc']:
        if tid in tt: continue
        if tid in dpl: tt[tid] = {'ten': dpl[tid]['ten'], 'tang': 'C4', 'linh_vuc': dpl[tid]['linh_vuc']}
        elif tid in TL: tt[tid] = {'ten': TL[tid]['ten'], 'tang': TL[tid]['tang'], 'linh_vuc': TL[tid]['linh_vuc']}
        if tid in TL and tid not in chv:
            names = [c['ten'] for c in (cvtl.get(tid, {}).get('chuc_vu') or [])]
            if names: chv[tid] = names

# sự kiện thế lực của các nước khác (bake seed 1, như t182 nhưng không giới hạn Đại Dực)
host = collections.defaultdict(list)
for n in nodes:
    for tid in n['the_luc']: host[tid].append(n['id'])
have_ev = {e['id'] for e in data['su_kien']}
n_ev = 0
for e in B.bake_all(1):
    k = e.get('the_luc')
    if e['id'] in have_ev or e['nac'][0] > 14 or e.get('nhom') == 'the_gioi': continue
    kd = [i for i in ((e.get('khu') or {}).get('noi') or []) if i in nid] or [i for i in host.get(k, []) if i in nid]
    if not kd: continue
    e = dict(e); e['khu_demo'] = kd; e['mo_rong'] = True
    data['su_kien'].append(e); n_ev += 1
open(P, 'w', encoding='utf8').write('const DATA = ' + json.dumps(data, ensure_ascii=False, separators=(',', ':')) + ';\n')

# kiểm tra kết nối
seen, st = {nodes[0]['id']}, [nodes[0]['id']]
while st:
    u = st.pop()
    for v in adj[u]:
        if v not in seen: seen.add(v); st.append(v)
print('khu:', len(nodes), '| đường:', len(edges), '| liên thông:', len(seen) == len(nodes), '| không tới được:', [n['id'] for n in nodes if n['id'] not in seen][:5])
print('theo nước:', dict(collections.Counter(n['quoc_gia'] for n in nodes)), '| sự kiện thế lực mới:', n_ev, '| tổng sự kiện thế lực:', len(data['su_kien']))
