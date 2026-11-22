"""Cắt lại mọi mẫu trong part_lib/ từ raw.png bằng pcut hiện tại; mẫu không qua cổng thì xoá thư mục (để t30_lib.py vẽ bù)."""
import os, sys, json, shutil, glob
sys.path.insert(0, os.path.dirname(__file__))
import numpy as np
from PIL import Image
import pcut
D = os.path.dirname(__file__); P = D + '/part_lib'; S = json.load(open(D + '/base_pick/slots.json')); bad = {}
for pj in sorted(glob.glob(P + '/*/info.json')):
    d = os.path.dirname(pj); n = os.path.basename(d); info = json.load(open(pj, encoding='utf8')); v = S[info['face']]
    o = np.asarray(Image.open(f"{D}/base_pick/{info['face']}.png").convert('RGB')).astype(float); i = np.asarray(Image.open(d + '/raw.png').convert('RGB')).astype(float)
    res, why = pcut.cut(info['part'], o, i, info['inpaint_box'], v)
    if res is None: bad[n] = why; shutil.rmtree(d); continue
    Image.fromarray(res['core'], 'RGBA').save(d + '/core.png'); Image.fromarray(res['shade'], 'RGBA').save(d + '/shade.png')
    info.update({k: res[k] for k in ('rect', 'anchor_abs', 'anchor', 'size', 'ink')}); json.dump(info, open(pj, 'w', encoding='utf8'), ensure_ascii=False, indent=1)
if os.path.exists(P + '/rejects.json'): os.remove(P + '/rejects.json')
print('loại', len(bad)); import collections; print(collections.Counter(bad.values()))
