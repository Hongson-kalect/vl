"""Tìm ảnh trang phục trùng (outfit_lib/cut4): (1) trùng hoàn toàn (md5 pixel), (2) trùng dáng (cùng giới/dạng, tương quan ảnh xám cao) và có/không trùng màu.
In danh sách; không xoá. Dùng: python t106_dedupe.py"""
import os, hashlib, re, sys
import numpy as np
from PIL import Image
D = os.path.dirname(os.path.abspath(__file__)); C = D + '/outfit_lib/cut4'
fs = sorted(f for f in os.listdir(C) if re.search(r'__(nu|nam)(_[a-z]+)?\.png$', f) and not f.endswith('_skin.png'))
exact = {}; feats = {}
for f in fs:
    im = Image.open(f'{C}/{f}').convert('RGBA'); exact.setdefault(hashlib.md5(im.tobytes()).hexdigest(), []).append(f)
    t = im.resize((40, 60)); a = np.asarray(t).astype(float) / 255; g = (a[..., :3] @ np.array([.3, .59, .11])) * (a[..., 3] > 0.5); al = a[..., 3]
    m = a[..., 3] > 0.5; hue = a[..., :3][m].mean(0) if m.any() else np.zeros(3)
    feats[f] = (np.concatenate([g.ravel() - g.mean(), (al.ravel() - al.mean())]), hue)
print(len(fs), 'ảnh')
print('trùng hoàn toàn:', [v for v in exact.values() if len(v) > 1])
groups = {}
for f in fs: groups.setdefault(f.split('__')[2], []).append(f)
pairs = []
for g, L in groups.items():
    V = np.array([feats[f][0] for f in L]); V = V / (np.linalg.norm(V, axis=1, keepdims=True) + 1e-9); S = V @ V.T
    for i in range(len(L)):
        for j in range(i + 1, len(L)):
            if S[i, j] > 0.90 and L[i].split('__')[0] != L[j].split('__')[0]: pairs.append((S[i, j], np.abs(feats[L[i]][1] - feats[L[j]][1]).max(), L[i], L[j]))
pairs.sort(reverse=True); print('cặp gần giống dáng (khác kiểu), tương quan>0.90:', len(pairs))
for s, dc, a, b in pairs[:40]: print(f'{s:.3f} dMàu={dc:.2f} {a[:-4]} | {b[:-4]}')

# ---- quy tắc loại: dáng gần y hệt (tương quan >= SIM) VÀ màu gần (<= DCOL), khác kiểu, cùng giới/dạng; không loại ảnh cuối của một kiểu ----
SIM, DCOL = 0.965, 0.08
cnt = {}
for f in fs: cnt[(f.split('__')[0], f.split('__')[2])] = cnt.get((f.split('__')[0], f.split('__')[2]), 0) + 1
drop = []; gone = set()
for s, dc, a, b in pairs:
    if s < SIM or dc > DCOL or a in gone or b in gone: continue
    ka, kb = (a.split('__')[0], a.split('__')[2]), (b.split('__')[0], b.split('__')[2])
    cand = max([(cnt[ka], a, ka), (cnt[kb], b, kb)], key=lambda x: (x[0], x[1]))      # loại ảnh thuộc kiểu còn nhiều ảnh hơn
    if cnt[cand[2]] <= 1: continue
    cnt[cand[2]] -= 1; gone.add(cand[1]); drop.append((cand[1], a if cand[1] == b else b, round(float(s), 3)))
print('ĐỀ XUẤT LOẠI', len(drop), 'ảnh (trùng dáng + trùng màu):')
for d, keep, s in drop: print(f'  loại {d[:-4]}  (giữ {keep[:-4]}, tương quan {s})')
import json; json.dump([d[:-4] for d, _, _ in drop], open(D + '/outfit_lib/dup_drop.json', 'w'), indent=0)
