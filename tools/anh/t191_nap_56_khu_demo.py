"""t191: mở rộng demo Đại Dực từ 12 nút lên 56 khu (doc 66): thêm 44 khu sinh tự động (T2 2, T3 12, T4 30), đường nối, thế lực hiện diện, thuật ngữ.
Chạy SAU t182_xuat_demo.py và TRƯỚC t186_nap_dia_diem_demo.py; chạy lại được (giữ nguyên 12 nút gốc, dựng lại phần còn lại).
Cũng vá UI (TANG, nhãn bản đồ, tiêu đề) một lần."""
import json, re, math, collections

DL = r'D:\Code\Game\the_gioi\du_lieu'
P = r'D:\Code\Game\demo\data.js'
ld = lambda f: json.load(open(f'{DL}\\{f}.json', encoding='utf8'))
txt = open(P, encoding='utf8').read()
data = json.loads(re.match(r'const DATA = (.*);\s*$', txt, re.S).group(1))

dc = ld('dai_chu_khu')
TL = {t['id']: t for t in ld('the_luc')}
cvtl = ld('chuc_vu_the_luc')['the_luc']
dpl = {d['id']: d for d in dc['the_luc_dia_phuong']}
dk = {x['khu']: x for x in ld('dia_diem_khu')['khu']}

base = [n for n in data['ban_do']['nut'] if n['id'].startswith('NODE_')]
base_ids = {n['id'] for n in base}
khu = {k['id']: k for k in dc['khu']}
for n in base:
    n['tier'] = khu[n['id']]['dia_tang']
TERRAIN = {'T2': ['đô thị', 'đồng bằng'], 'T3': ['đồng bằng', 'đường'], 'T4': ['đồng bằng', 'rừng']}
LOAI = {'T2': 'Thành Trì', 'T3': 'Trấn', 'T4': 'Thôn'}
TUONG_TAC = {'T2': 'Thành nhỏ ven đường lớn; chợ, nha môn và võ quán địa phương.', 'T3': 'Trấn buôn bán, chợ phiên, quan phủ địa phương.', 'T4': 'Làng nhỏ; quán, nhà trưởng thôn, ruộng và bãi quanh.'}

new = []
for k in dc['khu']:
    if k['id'] in base_ids: continue
    t = k['dia_tang']
    vp = [d['the_luc'] for d in dk[k['id']]['dia_diem'] if d['id'] == 'van_phong_the_luc']
    chu = k.get('chu_khu')
    tl = ([chu] if chu in dpl else []) + vp
    new.append({'id': k['id'], 'ten': k['ten'], 'loai': LOAI[t], 'x': k['x'], 'y': k['y'], 'tang': 'C4', 'chu_nut': [dpl[chu]['ten']] if chu in dpl else [],
                'thu_linh': None, 'moi_truong': TERRAIN[t], 'the_luc': tl, 'tuong_tac': TUONG_TAC[t], 'tier': t})
nodes = base + new
pos = {n['id']: (n['x'], n['y']) for n in nodes}
dist = lambda a, b: math.dist(pos[a], pos[b])
edges = [e for e in data['ban_do']['canh'] if e['a'] in base_ids and e['b'] in base_ids]
adj = collections.defaultdict(set)
for e in edges: adj[e['a']].add(e['b']); adj[e['b']].add(e['a'])
add = lambda a, b: (edges.append({'a': a, 'b': b, 'km': max(30, int(dist(a, b) * 30))}), adj[a].add(b), adj[b].add(a))
for n in new:
    p = khu[n['id']].get('cha_khu')
    if p in pos: add(n['id'], p)
for n in new:   # đường tắt tới khu gần nhất chưa nối (T2/T3), tối đa 12 đơn vị (~360 km)
    if n['tier'] == 'T4': continue
    cand = sorted((m['id'] for m in nodes if m['id'] != n['id'] and m['id'] not in adj[n['id']]), key=lambda m: dist(n['id'], m))
    if cand and dist(n['id'], cand[0]) <= 12: add(n['id'], cand[0])
data['ban_do'] = {'nut': nodes, 'canh': edges}

# thế lực hiện diện: tên, tầng, lĩnh vực, chức vụ (để FACT, điều kiện lĩnh vực và sinh NPC có chức danh)
tt = data['thu_the_luc']; chv = data['chuc_vu']
for n in nodes:   # mọi thế lực hiện diện ở bất kỳ khu nào (không chỉ khu mới)
    for tid in n['the_luc']:
        if tid in tt: continue
        if tid in dpl:
            tt[tid] = {'ten': dpl[tid]['ten'], 'tang': 'C4', 'linh_vuc': dpl[tid]['linh_vuc']}
        elif tid in TL:
            tt[tid] = {'ten': TL[tid]['ten'], 'tang': TL[tid]['tang'], 'linh_vuc': TL[tid]['linh_vuc']}
        if tid in TL and tid not in chv:
            names = [c['ten'] for c in (cvtl.get(tid, {}).get('chuc_vu') or [])]
            if names: chv[tid] = names
data['ten_tier'] = {'T1': 'Trung tâm', 'T2': 'Thành', 'T3': 'Trấn', 'T4': 'Thôn', 'KDB': 'Khu đặc biệt'}
open(P, 'w', encoding='utf8').write('const DATA = ' + json.dumps(data, ensure_ascii=False, separators=(',', ':')) + ';\n')

# kiểm tra kết nối
seen, st = {nodes[0]['id']}, [nodes[0]['id']]
while st:
    u = st.pop()
    for v in adj[u]:
        if v not in seen: seen.add(v); st.append(v)
print('khu:', len(nodes), '| đường:', len(edges), '| liên thông:', len(seen) == len(nodes), '| tier:', dict(collections.Counter(n['tier'] for n in nodes)))
print('thế lực thêm vào thu_the_luc:', len(tt), '| chức vụ:', len(chv))

# ---- vá UI (một lần) ----
D = r'D:\Code\Game\demo'
js = open(D + r'\demo.js', encoding='utf8').read()
if "'Trấn': ['T3']" not in js:
    old = "const TANG = { 'Thành Trì': ['T1', 'T2'],"
    assert old in js
    js = js.replace(old, "const TANG = { 'Trấn': ['T3'], 'Thôn': ['T4'], 'Thành Trì': ['T1', 'T2'],", 1)
    old = '<text x="${sx(n.x) + 10}" y="${sy(n.y) + 3}">${n.ten.length > 16 ? n.ten.slice(0, 15) + \'…\' : n.ten}</text>'
    assert old in js
    js = js.replace(old, '${(n.tier === \'T4\' || n.tier === \'T3\') && !here && !adj ? \'\' : `<text x="${sx(n.x) + 10}" y="${sy(n.y) + 3}">${n.ten.length > 16 ? n.ten.slice(0, 15) + \'…\' : n.ten}</text>`}', 1)
    old = '<circle cx="${sx(n.x)}" cy="${sy(n.y)}" r="${here ? 9 : 7}"/>'
    assert old in js
    js = js.replace(old, '<circle cx="${sx(n.x)}" cy="${sy(n.y)}" r="${here ? 9 : n.tier === \'T4\' ? 3.5 : n.tier === \'T3\' ? 5 : 7}"/>', 1)
    open(D + r'\demo.js', 'w', encoding='utf8').write(js)
    print('đã vá demo.js (TANG, nhãn, cỡ nút)')
ih = open(D + r'\index.html', encoding='utf8').read()
if '(12 nút)' in ih:
    open(D + r'\index.html', 'w', encoding='utf8').write(ih.replace('Bản đồ Đại Dực (12 nút)', 'Bản đồ Đại Dực (56 khu)'))
    print('đã đổi tiêu đề bản đồ')
