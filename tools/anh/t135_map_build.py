"""Dựng bản đồ đồ thị từ 39 nút gốc: kết nối hai chiều + 3 cạnh sửa lỗi Vạn Diệp, toạ độ (neo = 8 toạ độ gốc, phần còn lại bố trí lực đẩy-kéo), khoảng cách (km, tỉ lệ THAM KHẢO), phân bố thế lực lên nút, nút còn thiếu, SVG xem nhanh.
Ra: the_gioi/du_lieu/ban_do.json, phan_bo_the_luc.json, the_gioi/ban_do/ban_do.svg, the_gioi/05-ban-do.md. Chạy sau t131..t134.  Toạ độ/kỉ lục chỉ là bản nháp để duyệt."""
import os, re, json, math, collections
from html import escape
import numpy as np
G = r'D:\Code\Game\the_gioi'; RAW = G + r'\du_lieu_goc'; D = G + r'\du_lieu'; os.makedirs(G + r'\ban_do', exist_ok=True)
J = lambda p: json.load(open(p, encoding='utf-8')); V = lambda r: list(r.values())
KM_PER_UNIT = 30      # 100 đơn vị = 3.000 km (giả định, cần test với thời gian đi bộ/ngựa)
raw = J(RAW + r'\nut_ban_do_NODE.json'); clean = {n['id']: n for n in J(D + r'\nut_ban_do_goc_chua_phan_bo.json')}
QMAP = [('Đại Dực', 'dai_chu'), ('Vân Thủy', 'nam_so'), ('Thiết Lân', 'thiet_lan'), ('Sa Đà', 'sa_da'), ('Tuyết Sơn', 'tuyet_son'), ('Vạn Diệp', 'bach_viet'), ('Phù Hải', 'dong_doanh'), ('Vùng Đệm', 'vung_dem'), ('Cực Cảnh', 'vung_dem')]
def qc(t):
    for k, v in QMAP:
        if k in t: return v
    return 'vung_dem'
nodes = {}; adj = {}; anchor = {}
for r in raw:
    v = V(r); nid = v[0]; m = re.search(r'->\s*(.*)$', v[4]); ids = ['NODE_' + x if not x.startswith('NODE_') else x for x in re.findall(r'NODE_\d+|\b\d{2}\b', m.group(1))] if m else []
    xy = re.search(r'X:(\d+),\s*Y:(\d+)', v[4]);
    if xy: anchor[nid] = (int(xy.group(1)), int(xy.group(2)))
    nodes[nid] = {'id': nid, 'ten_goc': v[1], 'ten': clean[nid]['ten'], 'loai': v[2], 'quoc_gia': qc(v[3]), 'bien_do_vo_luc': v[5]}; adj[nid] = set(ids) & set(r2[0] if False else [] ) | set(i for i in ids)

# ---- nút bổ sung (đề xuất 2026-11-19, chờ duyệt): (id, tên, quốc gia, loại, (x,y) gợi ý, nối với) ----
EXTRA = [('NODE_40', 'Hạc Dương Cổ Thành', 'dai_chu', 'Thành Trì', (43, 52), ['NODE_01', 'NODE_06']),
         ('NODE_41', 'Hà Bình Lò Đúc Thẩm Gia', 'dai_chu', 'Lãnh Địa Thế Gia', (52, 55), ['NODE_01', 'NODE_40']),
         ('NODE_42', 'Thạch Hành Sơn Mặc Lũy', 'dai_chu', 'Sơn Môn Võ Phái', (46, 43), ['NODE_40', 'NODE_04', 'NODE_38']),
         ('NODE_43', 'Tùng Trung Sơn Môn', 'dai_chu', 'Sơn Môn Võ Phái', (44, 63), ['NODE_40', 'NODE_06', 'NODE_09']),
         ('NODE_44', 'Cô Lam – Bích Hồ', 'nam_so', 'Lãnh Địa Thế Gia', (70, 60), ['NODE_08', 'NODE_11']),
         ('NODE_45', 'Lĩnh Nam Phù Dung Cảng', 'nam_so', 'Thành Trì', (60, 88), ['NODE_09', 'NODE_10']),
         ('NODE_46', 'Thiên Lôn Tuyết Lĩnh', 'tuyet_son', 'Sơn Môn Võ Phái', (17, 42), ['NODE_24', 'NODE_25', 'NODE_22']),
         ('NODE_47', 'Cực Bắc Hàn Nguyên', 'tuyet_son', 'Căn Cứ Ngầm & Vùng Hoang Dã', (15, 8), ['NODE_28', 'NODE_27']),
         ('NODE_48', 'Tây Cương Hỏa Diệm Lũy', 'sa_da', 'Lãnh Địa Thế Gia', (28, 38), ['NODE_19', 'NODE_22'])]
for nid, ten, q, lo, xy, _ in EXTRA:
    nodes[nid] = {'id': nid, 'ten_goc': ten, 'ten': ten, 'loai': lo, 'quoc_gia': q, 'bien_do_vo_luc': '', 'them_moi': True}; adj[nid] = set(); anchor_hint = None
ids = list(nodes); edges = set()
for nid, _, _, _, _, nb in EXTRA:
    for b in nb: edges.add(tuple(sorted((nid, b))))
for a, s in adj.items():
    for b in s:
        if b in nodes and a != b: edges.add(tuple(sorted((a, b))))
n_one_way = sum(1 for a, s in adj.items() for b in s if b in nodes and a not in adj[b])
FIX = [('NODE_30', 'NODE_09', 'Sương Mù Trấn ↔ Thủy Hương Phong Cầu: cửa duy nhất Vạn Diệp giao thương với Vân Thủy (tài liệu nói Bắc giáp Vân Thủy, đổi muối lấy độc thảo)'), ('NODE_33', 'NODE_13', 'Đầm Lầy Tử Vong ↔ Hắc Thủy Thủy Phỉ Trại: vùng đệm Hắc Thủy giữa Vân Thủy và Vạn Diệp (CĐ-02)'), ('NODE_30', 'NODE_20', 'Sương Mù Trấn ↔ Hắc Thạch Dịch Trạm: Sa Đà giáp Vạn Diệp (trao đổi độc dược, khoáng sản)')]
new_edges = [tuple(sorted((a, b))) for a, b, _ in FIX]; edges |= set(new_edges)
def comps(es):
    g = collections.defaultdict(set)
    for a, b in es: g[a].add(b); g[b].add(a)
    seen = set(); out = []
    for n in ids:
        if n in seen: continue
        st = [n]; c = set()
        while st:
            x = st.pop()
            if x in c: continue
            c.add(x); st += list(g[x] - c)
        seen |= c; out.append(sorted(c))
    return out
cc_before = comps(edges - set(new_edges)); cc_after = comps(edges)
# ---- bố trí ----
CEN = {'dai_chu': (50, 50), 'nam_so': (65, 65), 'thiet_lan': (45, 20), 'sa_da': (35, 45), 'tuyet_son': (20, 35), 'bach_viet': (30, 75), 'dong_doanh': (85, 50), 'vung_dem': (47, 33)}
rng = np.random.default_rng(7); pos = {}
for n in ids:
    if n in anchor: pos[n] = np.array(anchor[n], float)
    elif nodes[n].get('them_moi'): pos[n] = np.array(next(e[4] for e in EXTRA if e[0] == n), float)
    else: c = CEN[nodes[n]['quoc_gia']]; pos[n] = np.array(c, float) + rng.normal(0, 4, 2)
pos['NODE_38'] = np.array([47.0, 33.0]) if 'NODE_38' not in anchor else pos['NODE_38']; pos['NODE_39'] = np.array([50.0, 5.0])
fixed = set(anchor) | {'NODE_39'}
for it in range(900):
    disp = {n: np.zeros(2) for n in ids}
    for a in ids:
        for b in ids:
            if a >= b: continue
            d = pos[a] - pos[b]; L = max(np.linalg.norm(d), 0.5); f = 60.0 / (L * L) * d / L; disp[a] += f; disp[b] -= f
    for a, b in edges:
        d = pos[a] - pos[b]; L = max(np.linalg.norm(d), 0.5); f = (L - 9.0) * 0.12 * d / L; disp[a] -= f; disp[b] += f
    for n in ids:
        if n in fixed: continue
        c = np.array(CEN[nodes[n]['quoc_gia']], float); disp[n] += (c - pos[n]) * 0.04
        step = disp[n]; mag = np.linalg.norm(step); pos[n] += step * min(1.0, 2.0 / max(mag, 1e-6))
        pos[n] = np.clip(pos[n], 2, 98)
for n in ids: nodes[n]['x'] = round(float(pos[n][0]), 1); nodes[n]['y'] = round(float(pos[n][1]), 1); nodes[n]['co_toa_do_goc'] = n in anchor
E = []
for a, b in sorted(edges):
    d = float(np.linalg.norm(pos[a] - pos[b])) * KM_PER_UNIT; E.append({'a': a, 'b': b, 'km': round(d), 'nguon': 'sua_loi' if (a, b) in new_edges else 'goc', 'xuyen_quoc': nodes[a]['quoc_gia'] != nodes[b]['quoc_gia']})
# ---- phân bố thế lực lên nút ----
TL = J(D + r'\the_luc.json')
KEYS = {n: [] for n in ids}
for n, v in nodes.items():
    words = v['ten_goc'].split(); KEYS[n] = [' '.join(words[:2])]
ALIAS = {'NODE_01': ['Dực Kinh'], 'NODE_02': ['Lạc Nhạn'], 'NODE_03': ['Ngân Hình Môn'], 'NODE_04': ['Tung Sơn'], 'NODE_05': ['Thiếu Thất', 'Thiếu Lâm'], 'NODE_06': ['Vô Ảnh Các'], 'NODE_07': ['Hắc Phong'], 'NODE_08': ['Vân Lăng'], 'NODE_09': ['Phong Cầu', 'Thủy Hương'], 'NODE_10': ['Vạn Bảo'], 'NODE_11': ['Giang Nam Kiếm'], 'NODE_12': ['Bích Ba'],
         'NODE_13': ['Hắc Thủy Thủy'], 'NODE_14': ['Long Thành'], 'NODE_15': ['Hắc Nham'], 'NODE_16': ['Thiết Mộc'], 'NODE_17': ['Lang Đồ Đằng', 'Lang Sơn'], 'NODE_18': ['Huyết Lang Ám'], 'NODE_19': ['Sa Lạc'], 'NODE_20': ['Hắc Thạch'], 'NODE_21': ['Kim Sa Gia', 'NODE_21'], 'NODE_22': ['Hỏa Ma'], 'NODE_23': ['Bão Cát Hắc Thị'], 'NODE_24': ['Luân Đôn'],
         'NODE_25': ['Băng Tuyền'], 'NODE_26': ['Băng Phách Cung'], 'NODE_27': ['Vạn Phật'], 'NODE_28': ['Băng Phong'], 'NODE_29': ['Thanh Diệp'], 'NODE_30': ['Sương Mù'], 'NODE_31': ['Linh Nhĩ Tộc Thụ', 'Thụ Trang'], 'NODE_32': ['Vạn Độc Giáo Tổng'], 'NODE_33': ['Đầm Lầy Tử Vong'], 'NODE_34': ['Bồng Lai'], 'NODE_35': ['Hắc Phàm'], 'NODE_36': ['Liễu Sinh Kiếm'], 'NODE_37': ['San Hô Thủy Trại'], 'NODE_38': ['Khuyết Môn'], 'NODE_39': ['Vân Tiêu'], 'NODE_40': ['Hạc Dương'], 'NODE_41': ['Hà Bình'], 'NODE_42': ['Thạch Hành'], 'NODE_43': ['Tùng Trung'], 'NODE_44': ['Cô Lam', 'Bích Hồ'], 'NODE_45': ['Lĩnh Nam', 'Phù Dung'], 'NODE_46': ['Thiên Lôn'], 'NODE_47': ['Cực Bắc'], 'NODE_48': ['Tây Cương']}
MANUAL = {'C1-04': 'NODE_09', 'C1-02': 'NODE_20', 'C0-02': 'NODE_01', 'C0-03': 'NODE_08', 'C0-04': 'NODE_14', 'C0-05': 'NODE_19', 'C0-06': 'NODE_24', 'C0-07': 'NODE_29', 'C0-08': 'NODE_34', 'C2-03': 'NODE_02', 'C2-07': 'NODE_48', 'C2-08': 'NODE_20', 'C3-08': 'NODE_02', 'C3-17': 'NODE_45', 'C3-09': 'NODE_43', 'C3-19': 'NODE_14', 'C3-20': 'NODE_18', 'C3-21': 'NODE_16', 'C3-35': 'NODE_34', 'C3-27': 'NODE_25', 'C3-30': 'NODE_46', 'C3-31': 'NODE_46', 'C4-03': 'NODE_02', 'C4-05': 'NODE_07', 'C4-11': 'NODE_15', 'C4-16': 'NODE_47', 'C4-18': 'NODE_25', 'C4-24': 'NODE_37'}
for n, al in ALIAS.items(): KEYS[n] = al + KEYS[n]
def loc_text(ma):
    if ma.startswith('TLN-'): r = next(x for x in J(RAW + r'\the_luc_nho_TLN.json') if V(x)[0] == ma); return V(r)[3]
    if ma.startswith('TGM-'): r = next(x for x in J(RAW + r'\the_gia_trung_TGM.json') if V(x)[0] == ma); return V(r)[3]
    if ma.startswith('FAC_'): r = next(x for x in J(RAW + r'\danh_mon_FAC.json') if V(x)[0] == ma); return V(r)[3]
    if ma.startswith('TCX-'): r = next(x for x in J(RAW + r'\to_chuc_xuyen_quoc_TCX.json') if V(x)[0] == ma); return V(r)[3]
    if ma.startswith('TL-'): r = next(x for x in J(RAW + r'\dai_the_luc_TL.json') if V(x)[1] == ma); return V(r)[4]
    return ''
phanbo = []; unmatched = []
for d in TL:
    txt = ' '.join(loc_text(m) for m in d['hop_nhat_tu']); hits = []
    for n in ids:
        pos_ = [txt.find(k) for k in KEYS[n] if k in txt]
        if pos_: hits.append((min(pos_), n))
    for n in d['nut_nha']:
        if n not in [h[1] for h in hits]: hits.append((-1, n))
    hits.sort()
    if d['id'] in MANUAL: hits = [(-2, MANUAL[d['id']])] + [h for h in hits if h[1] != MANUAL[d['id']]]
    phanbo.append({'the_luc': d['id'], 'ten': d['ten'], 'tang': d['tang'], 'nut_chinh': hits[0][1] if hits else None, 'nut_phu': [h[1] for h in hits[1:]], 'quoc_gia': d['quoc_gia']})
    if not hits: unmatched.append(d)
json.dump(phanbo, open(D + r'\phan_bo_the_luc.json', 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
per_node = collections.defaultdict(list)
for p in phanbo:
    if p['nut_chinh']: per_node[p['nut_chinh']].append(p)
# địa điểm nhắc nhiều mà chưa là nút
PLACES = ['Hạc Dương', 'Cô Lam', 'Hà Bình', 'Thạch Hành', 'Tùng Trung', 'Phúc Kiến', 'Thái Hòa', 'Thái Sơn', 'Thiên Lôn', 'Thập Vạn Đại Sơn', 'Vạn Độc', 'Bích Hồ', 'Bắc Sơn', 'Hải Vực', 'Phù Dung', 'Lĩnh Nam', 'Cực Bắc', 'Nam Cương', 'Tây Cương']
alltxt = {d['id']: ' '.join(loc_text(m) for m in d['hop_nhat_tu']) for d in TL}; missing = []
for pl in PLACES:
    who = [i for i, t in alltxt.items() if pl in t]
    if who and not any(pl in ' '.join(KEYS[n]) for n in ids): missing.append((pl, len(who)))
missing.sort(key=lambda x: -x[1])
doc = {'ti_le_km_moi_100_don_vi': KM_PER_UNIT * 100, 'nut': list(nodes.values()), 'canh': E, 'lien_thong_truoc_sua': [len(c) for c in cc_before], 'lien_thong_sau_sua': [len(c) for c in cc_after], 'canh_mot_chieu_goc': n_one_way, 'canh_sua_loi': [{'a': a, 'b': b, 'ly_do': t} for a, b, t in FIX], 'dia_diem_thieu_nut': missing}
json.dump(doc, open(D + r'\ban_do.json', 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
# ---- SVG ----
COL = {'dai_chu': '#c0392b', 'nam_so': '#2980b9', 'thiet_lan': '#7f8c8d', 'sa_da': '#d4a017', 'tuyet_son': '#8e9aaf', 'bach_viet': '#27ae60', 'dong_doanh': '#8e44ad', 'vung_dem': '#34495e'}
SZ = {'Thành Trì': 7, 'Lãnh Địa Thế Gia': 6, 'Sơn Môn Võ Phái': 6, 'Căn Cứ Ngầm & Vùng Hoang Dã': 5}
W_ = 1000; sx = lambda x: 40 + x * (W_ - 80) / 100; sy = lambda y: 40 + y * (W_ - 80) / 100
S = [f'<svg xmlns="http://www.w3.org/2000/svg" style="width:100%;height:auto" viewBox="0 0 {W_} {W_}" font-family="sans-serif"><rect width="{W_}" height="{W_}" fill="#f4ecd8"/>']
for e in E: a, b = nodes[e['a']], nodes[e['b']]; S.append(f'<line x1="{sx(a["x"]):.0f}" y1="{sy(a["y"]):.0f}" x2="{sx(b["x"]):.0f}" y2="{sy(b["y"]):.0f}" stroke="{"#e74c3c" if e["nguon"] == "sua_loi" else "#9a8f7a"}" stroke-width="{2.5 if e["nguon"] == "sua_loi" else 1.2}" {chr(115)+"troke-dasharray=\"6,4\"" if e["nguon"] == "sua_loi" else ""}/>')
for n, v in nodes.items():
    r = SZ.get(v['loai'], 5) * 1.6; x, y = sx(v['x']), sy(v['y']); S.append(f'<circle cx="{x:.0f}" cy="{y:.0f}" r="{r:.0f}" fill="{COL[v["quoc_gia"]]}" stroke="#222" stroke-width="{2 if v["co_toa_do_goc"] else 0.8}"/><text x="{x + r + 3:.0f}" y="{y + 4:.0f}" font-size="11" fill="#222">{n[5:]} {escape(v["ten"][:14])}</text>')
lg = 0
for k, c in COL.items(): S.append(f'<rect x="20" y="{20 + lg * 18}" width="12" height="12" fill="{c}"/><text x="38" y="{31 + lg * 18}" font-size="12">{k}</text>'); lg += 1
S.append('</svg>'); open(G + r'\ban_do\ban_do.svg', 'w', encoding='utf-8').write('\n'.join(S))
# ---- md ----
byc = collections.Counter(v['quoc_gia'] for v in nodes.values())
L = ['# Bản đồ — bản nháp đồ thị (sinh tự động bởi t135_map_build.py)', '', f'Thứ tự đúng yêu cầu: thế lực đã duyệt trước, bản đồ sau. **Toạ độ chỉ là nháp** (8 nút neo lấy từ tài liệu gốc, còn lại bố trí tự động theo kết nối + vị trí nước); tỉ lệ {str(KM_PER_UNIT * 100)[:-3]}.000 km / 100 đơn vị là giả định, cần test với tốc độ đi bộ / ngựa. Xem hình: `ban_do/ban_do.svg`.', '',
     '## 1. Sửa đồ thị', '', f'- Gốc: 39 nút (+9 nút đề xuất thêm: 40–48; cạnh nối theo vị trí địa lý), {n_one_way} kết nối chỉ ghi một chiều (đã coi là hai chiều). Thành phần liên thông trước sửa: {[len(c) for c in cc_before]} (**Vạn Diệp tách rời**); sau sửa: {[len(c) for c in cc_after]}.', *[f'- Cạnh bổ sung: **{a} – {b}**: {t}' for a, b, t in FIX], '',
     '## 2. Nút theo quốc gia', '', '| Quốc gia | Số nút |', '|---|---|', *[f'| {k} | {v} |' for k, v in byc.most_common()], '', '## 3. Phân bố thế lực lên nút (theo văn bản vị trí, tự động)', '',
     f'- Gắn được nút chính: **{sum(1 for p in phanbo if p["nut_chinh"])}/{len(phanbo)}** thế lực; chưa gắn: **{len(unmatched)}**.',
     f'- Nút có thế lực nhà: {len(per_node)}/{len(ids)}; nút *không* có thế lực nào: ' + ', '.join(f'{n[5:]} {nodes[n]["ten"]}' for n in ids if n not in per_node) + '.', '', '### Số thế lực theo nút (nút 40–48 = đề xuất thêm, chờ duyệt)', '', '| Nút | Tên | Quốc gia | Thế lực (tầng) |', '|---|---|---|---|']
for n in ids:
    ps = per_node.get(n, []); L.append(f"| {n[5:]} | {nodes[n]['ten']} | {nodes[n]['quoc_gia']} | " + ', '.join(f"{p['ten']} ({p['tang']})" for p in ps) + ' |')
L += ['', '### Thế lực chưa gắn được nút (cần thêm nút hoặc gán tay)', '', *[f"- {d['id']} **{d['ten']}** ({d['quoc_gia']})" for d in unmatched], '', '## 4. Địa điểm được thế lực nhắc nhiều nhưng chưa có nút', '', '| Địa điểm | Số thế lực nhắc |', '|---|---|', *[f'| {p} | {c} |' for p, c in missing], '',
      'Nếu thêm nút cho các địa điểm trên (đặc biệt Hạc Dương, Cô Lam, Hà Bình, Thạch Hành, Tùng Trung), phần lớn thế lực chưa gắn sẽ có nhà. Đây là bước kế tiếp cần quyết (thêm nút hay đổi vị trí thế lực).', '']
open(G + r'\05-ban-do.md', 'w', encoding='utf-8').write('\n'.join(L)); print('nút', len(nodes), 'cạnh', len(E), '| liên thông trước', [len(c) for c in cc_before], 'sau', [len(c) for c in cc_after], '| một chiều', n_one_way)
print('thế lực gắn nút:', sum(1 for p in phanbo if p['nut_chinh']), '/', len(phanbo), '| nút không có thế lực:', len([n for n in ids if n not in per_node]), '| thiếu nút:', missing[:8])
print('cạnh dài nhất (km):', sorted(((e['km'], e['a'], e['b']) for e in E), reverse=True)[:5])
