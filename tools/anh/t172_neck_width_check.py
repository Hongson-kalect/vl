# -*- coding: utf-8 -*-
"""t172: đo bề rộng CỔ thật của trang phục (độ rộng alpha ở phần cổ trên cùng, quanh điểm cổ pts.top) khi ĐÃ GHÉP, đơn vị = bề rộng đầu; tách nam / nữ.
Bề rộng ghép = px x WAIST_K x dscale / (right-left). Đo ở 2 hàng: 50% và 100% độ sâu điểm cổ (pts.top.y). Ghi out/neck_width_check.json."""
import json, io, re, urllib.request, numpy as np, collections
from PIL import Image
B = 'http://127.0.0.1:8765'; WAIST_K = 1.45
det = json.load(urllib.request.urlopen(B + '/api/details'))
load = lambda p: Image.open(io.BytesIO(urllib.request.urlopen(B + '/files/' + p).read())).convert('RGBA')
def run(mask, y, x):
    if not mask[y, x]: return None
    l = x
    while l > 0 and mask[y, l - 1]: l -= 1
    r = x
    while r < mask.shape[1] - 1 and mask[y, r + 1]: r += 1
    return r - l + 1
res = collections.defaultdict(list)
for d in det:
    if d['face_location_type'] != 'outfit' or not d.get('pts'): continue
    g = 'nam' if '__nam__' in (d.get('core') or '') + d['name'] or ' nam' in d['name'] else 'nu'
    p = d['pts']; wid = p['right'][0] - p['left'][0]; ds = d.get('dscale') or 1; a = np.array(load(d['core']))[..., 3] > 200; x = int(p['top'][0]); o = []
    for f in (0.5, 1.0):
        y = max(1, min(a.shape[0] - 1, int(p['top'][1] * f))); w = None
        for dx in (0, -8, 8, -16, 16): w = run(a, y, x + dx) or w
        o.append(round(w * WAIST_K * ds / wid, 3) if w else None)
    res[g].append((d['id'], d['name'].split('·')[0].strip(), ds, o))
def pr(l, v):
    v = np.array([x for x in v if x]); print(f'  {l}: n={len(v)} trung vị {np.median(v):.3f} min {v.min():.3f} p10 {np.percentile(v,10):.3f} p90 {np.percentile(v,90):.3f} max {v.max():.3f} (max/min {v.max()/v.min():.2f}x, độ lệch {v.std()/v.mean()*100:.0f}%)')
for g in ('nam', 'nu'):
    L = res[g]; print(g.upper(), len(L), 'ảnh'); pr('hàng 50%', [r[3][0] for r in L]); pr('hàng 100%', [r[3][1] for r in L])
    med = np.median([r[3][1] for r in L if r[3][1]])
    print('  lệch nhất so với trung vị:'); [print('   ', r[0], r[1][:55], 'dscale', r[2], r[3]) for r in sorted(L, key=lambda r: -abs((r[3][1] or med) - med))[:6]]
json.dump(res, open('out/neck_width_check.json', 'w', encoding='utf-8'), ensure_ascii=False)
