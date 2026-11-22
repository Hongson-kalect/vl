"""Thử inpaint TỪNG bộ phận riêng (mày / mắt / mũi / miệng), mỗi mặt 2 mẫu. Mặt gốc ở base_pick/. Ra feat_part1/, prompt ở feat_part1/prompts.json, bảng xem sheet_<bộ phận>.jpg."""
import os, sys, json
sys.path.insert(0, os.path.dirname(__file__))
import numpy as np
from PIL import Image
from scipy import ndimage as ndi
from comfy import inpaint
D = os.path.dirname(__file__); SRC = D + '/base_pick'; OUT = D + '/feat_part1'; os.makedirs(OUT, exist_ok=True)
S = json.load(open(SRC + '/slots.json'))
PREFIX = ('Front view face of a young woman, bold black ink brush outlines, dry brush, grey ink wash shading, ink wash painting on pale paper. '
          'Neutral calm relaxed expression, looking straight ahead. ')
# hộp vẽ: (y0, y1) theo tỉ lệ chiều cao đầu tính từ đỉnh đầu, nửa rộng theo bề rộng đầu
BOX = {'brows': (0.30, 0.47, 0.50), 'eyes': (0.40, 0.58, 0.50), 'nose': (0.50, 0.73, 0.30), 'mouth': (0.69, 0.90, 0.40)}
P = {
 'brows': ('Draw ONLY her two eyebrows, nothing else: no eyes, no nose, no mouth, the skin stays bare and smooth. Her eyebrows: ',
           ['thin arched willow-leaf eyebrows', 'thick straight sword-like eyebrows']),
 'eyes': ('Draw ONLY her two eyes, nothing else: no eyebrows, no nose, no mouth, the skin stays bare and smooth. Soft translucent colour wash on the irises. Her eyes: ',
          ['long narrow upturned phoenix eyes, amber golden irises', 'large round wide-open eyes, jade green irises']),
 'nose': ('Draw ONLY her nose with its bridge, nothing else: no eyes, no eyebrows, no mouth, the skin stays bare and smooth. Her nose: ',
          ['high straight slender nose', 'small button nose with soft round tip']),
 'mouth': ('Draw ONLY her lips, nothing else: no eyes, no eyebrows, no nose, the skin stays bare and smooth. Soft translucent colour wash on the lips. Her lips: ',
           ['thin lips, rose pink', 'full plump lips, crimson red']),
}
meta = json.load(open(OUT + '/prompts.json', encoding='utf8')) if os.path.exists(OUT + '/prompts.json') else {}
for fi, (face, v) in enumerate(S.items()):
    base = Image.open(f'{SRC}/{face}.png').convert('RGB'); W, H = base.size
    top, chin, cx, hw = v['head_top'], v['chin'], v['cx'], v['head_w']; hh = chin - top
    for pi, (part, (pre, styles)) in enumerate(P.items()):
        a0, a1, wf = BOX[part]
        y0, y1, x0, x1 = int(top + a0 * hh), int(top + a1 * hh), int(cx - wf * hw), int(cx + wf * hw)
        m = np.zeros((H, W)); m[y0:y1, x0:x1] = 1
        m = ndi.gaussian_filter(ndi.binary_erosion(m > 0, iterations=3).astype(float), 3)
        mimg = Image.fromarray((m * 255).astype(np.uint8))
        for si, st in enumerate(styles):
            name = f'{face}__{part}_{si + 1}'; fp = f'{OUT}/{name}.png'
            if os.path.exists(fp): continue
            seed = 300 + fi * 40 + pi * 4 + si; prompt = PREFIX + pre + st
            r = inpaint(base, mimg, prompt, seed, refmode=False)
            comp = (np.asarray(r).astype(float) * m[..., None] + np.asarray(base).astype(float) * (1 - m[..., None])).astype(np.uint8)
            Image.fromarray(comp).save(fp)
            meta[name] = {'face': face, 'part': part, 'sample': si + 1, 'seed': seed, 'prompt': prompt, 'box': [x0, y0, x1, y1], 'size': [W, H], 'steps': 4, 'expression': 'neutral'}
            json.dump(meta, open(OUT + '/prompts.json', 'w', encoding='utf8'), ensure_ascii=False, indent=1); print(name, flush=True)
# bảng xem: mỗi bộ phận một ảnh, hàng = mặt, cột = gốc | mẫu 1 | mẫu 2
for part in P:
    a0, a1, wf = BOX[part]; tiles = []
    for face, v in S.items():
        top, chin, cx, hw = v['head_top'], v['chin'], v['cx'], v['head_w']; hh = chin - top
        cw = int(0.70 * hw); y0 = int(top + (a0 - 0.06) * hh); y1 = int(top + (a1 + 0.06) * hh); x0 = int(cx - cw); x1 = int(cx + cw)
        row = [Image.open(f'{SRC}/{face}.png').convert('RGB').crop((x0, y0, x1, y1))]
        for si in (1, 2): row.append(Image.open(f'{OUT}/{face}__{part}_{si}.png').convert('RGB').crop((x0, y0, x1, y1)))
        tiles.append(row)
    w, h = tiles[0][0].size; w = max(t.size[0] for r in tiles for t in r); h = max(t.size[1] for r in tiles for t in r)
    sh = Image.new('RGB', (3 * w + 8, len(tiles) * (h + 4)), (255, 255, 255))
    for i, row in enumerate(tiles):
        for j, t in enumerate(row): sh.paste(t, (j * (w + 4), i * (h + 4)))
    sh.save(f'{OUT}/sheet_{part}.jpg', quality=90)
print('xong')
